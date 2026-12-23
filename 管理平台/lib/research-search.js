'use strict';
// 研究库检索与档案导出（JS 移植，零依赖）：与 归档/research_rag.py 同算法（BM25，CJK 二元组 + ASCII 词项）
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const INDEX_CANDIDATES = [
  process.env.AI_CONSOLE_RAG_INDEX,
  path.join(ROOT, 'data', 'research', 'rag_index.json'),
  path.join(ROOT, '..', '归档', '项目研究库', 'rag_index.json')
].filter(Boolean);
const RESEARCH_UI_FILE = process.env.RESEARCH_UI_FILE || path.join(ROOT, 'public', 'research-projects-data.js');

const K1 = 1.5, B = 0.75;
const CJK_RE = /[\u4e00-\u9fff]+/g;
const WORD_RE = /[a-z0-9][a-z0-9_.+-]*/g;

function tokenize(text) {
  const t = String(text || '').toLowerCase().replace(/τ/g, 'tau');
  const toks = [];
  const words = t.match(WORD_RE) || [];
  for (const w of words) {
    if (w.length >= 2 || /^\d+$/.test(w)) toks.push(w);
  }
  const segs = t.match(CJK_RE) || [];
  for (const seg of segs) {
    if (seg.length === 1) toks.push(seg);
    else for (let i = 0; i < seg.length - 1; i++) toks.push(seg.slice(i, i + 2));
  }
  return toks;
}

function round3(n) { return Math.round(Number(n) * 1000) / 1000; }
function snippet(c, score) {
  return {
    kind: c.kind, source: c.source, doc: c.doc, anchor: c.anchor,
    score: round3(score), text: String(c.text || '').slice(0, 600)
  };
}

// 每片段词频缓存（同一进程多次查询复用），对应 Python RagIndex._tok
const _tokCache = new WeakMap();
function chunkTokens(c) {
  let cached = _tokCache.get(c);
  if (cached) return cached;
  const cnt = new Map();
  const all = tokenize(`${c.text || ''} ${c.anchor || ''} ${c.repo || ''}`);
  for (const t of all) cnt.set(t, (cnt.get(t) || 0) + 1);
  let len = 0;
  for (const v of cnt.values()) len += v;
  cached = { cnt, len: len || 1 };
  _tokCache.set(c, cached);
  return cached;
}

// 全库统计缓存：df / 各片段长度 / 平均长度，按索引对象缓存一次（kinds 过滤时回退逐次计算）
let _stats = null;
function corpusStats(chunks) {
  if (_stats && _stats.chunks === chunks) return _stats;
  const df = new Map();
  const lengths = new Map();
  let sumLen = 0;
  for (let i = 0; i < chunks.length; i++) {
    const { cnt, len } = chunkTokens(chunks[i]);
    lengths.set(i, len); sumLen += len;
    for (const t of cnt.keys()) df.set(t, (df.get(t) || 0) + 1);
  }
  _stats = { chunks, df, lengths, avgdl: (sumLen / (chunks.length || 1)) || 1, n: chunks.length };
  return _stats;
}

// 倒排索引：token → 片段下标。只对查询词命中的片段打分，避免每次全量扫描 5,576 个片段。
let _postings = null;
function postingsOf(chunks) {
  if (_postings && _postings.chunks === chunks) return _postings.map;
  const map = new Map();
  for (let i = 0; i < chunks.length; i++) {
    const { cnt } = chunkTokens(chunks[i]);
    for (const t of cnt.keys()) {
      const arr = map.get(t);
      if (arr) arr.push(i); else map.set(t, [i]);
    }
  }
  _postings = { chunks, map };
  return map;
}

// BM25 排序：与 research_rag.py rank_chunks 逐行对照
function rankChunks(chunks, query, top = 4, kinds = null, filter = null) {
  const seen = new Set();
  const qTokens = [];
  for (const t of tokenize(query)) { if (!seen.has(t)) { seen.add(t); qTokens.push(t); } }
  if (!qTokens.length || !chunks || !chunks.length) return [];
  let df; let lengths; let n; let avgdl;
  let candidates;
  if (!kinds) {
    const st = corpusStats(chunks);
    df = st.df; lengths = st.lengths; n = st.n; avgdl = st.avgdl;
    // 只用倒排命中的片段作为候选：BM25 对未命中词项得分为 0，原实现也会被 `s > 0` 过滤，结果集不变
    const post = postingsOf(chunks);
    candidates = new Set();
    for (const t of qTokens) {
      const arr = post.get(t);
      if (arr) for (const i of arr) { if (!filter || filter(chunks[i])) candidates.add(i); }
    }
  } else {
    const picked = [];
    for (let i = 0; i < chunks.length; i++) {
      if (kinds.includes(chunks[i].kind) && (!filter || filter(chunks[i]))) picked.push(i);
    }
    df = new Map(); lengths = new Map();
    for (const i of picked) {
      const { cnt, len } = chunkTokens(chunks[i]);
      lengths.set(i, len);
      for (const t of cnt.keys()) df.set(t, (df.get(t) || 0) + 1);
    }
    n = picked.length;
    let sumLen = 0;
    for (const v of lengths.values()) sumLen += v;
    avgdl = (sumLen / n) || 1;
    candidates = picked;
  }
  const candCount = candidates instanceof Set ? candidates.size : (candidates ? candidates.length : 0);
  if (!candCount) return [];
  const scored = [];
  for (const i of candidates) {
    const c = chunks[i];
    const { cnt } = chunkTokens(c);
    const dl = lengths.get(i);
    let s = 0;
    for (const t of qTokens) {
      const f = cnt.get(t) || 0;
      if (!f) continue;
      const idf = Math.log(1 + (n - (df.get(t) || 0) + 0.5) / ((df.get(t) || 0) + 0.5));
      s += idf * (f * (K1 + 1)) / (f + K1 * (1 - B + B * dl / avgdl));
    }
    if (s > 0) scored.push([s, i, c]);
  }
  scored.sort((a, b) => (b[0] - a[0]) || (a[1] - b[1]));
  return scored.slice(0, Math.max(0, top)).map(([s, , c]) => snippet(c, s));
}

// ---------- 索引懒加载（按文件 mtime 失效：sync-rag 更新索引后无需重启服务） ----------
let _index = null;
let _indexMeta = null;
let _indexPath = '';
let _indexMtime = 0;
function indexFile() {
  for (const p of INDEX_CANDIDATES) if (p && fs.existsSync(p)) return p;
  return null;
}
function loadIndex() {
  const f = indexFile();
  if (!f) {
    if (!_index || _indexPath) {
      _index = { chunks: [], meta: { missing: true } };
      _indexPath = ''; _indexMtime = 0; _stats = null; _postings = null;
    }
    return _index;
  }
  let mtime = 0;
  try { mtime = fs.statSync(f).mtimeMs; } catch (_) { mtime = 0; }
  if (_index && _indexPath === f && _indexMtime === mtime) return _index;
  const data = JSON.parse(fs.readFileSync(f, 'utf8'));
  _stats = null;
  _postings = null;
  const chunks = Array.isArray(data.chunks) ? data.chunks : [];
  _index = { chunks, meta: { schemaVersion: data.schemaVersion, builtAt: data.builtAt, generator: data.generator, corpus: data.corpus, counts: data.counts, chunks: chunks.length, file: path.basename(f) } };
  _indexPath = f; _indexMtime = mtime;
  return _index;
}
function indexMeta() { loadIndex(); return _index.meta; }
// 研究库节点数：优先读索引同目录的 manifest.json（<1KB），避免为读计数解析 13MB 前端数据包
function manifestNodes() {
  const f = indexFile();
  const dir = f ? path.dirname(f) : path.join(ROOT, 'data', 'research');
  try {
    const d = JSON.parse(fs.readFileSync(path.join(dir, 'manifest.json'), 'utf8'));
    if (d && d.nodes) return Number(d.nodes.repos || 0) + Number(d.nodes.showcase || 0);
    if (d && d.counts && (d.counts.repos !== undefined || d.counts.showcase !== undefined)) {
      return Number(d.counts.repos || 0) + Number(d.counts.showcase || 0);
    }
  } catch (_) { /* 无 manifest 时回退 */ }
  return null;
}
/** @param {string} query @param {{ top?: number, kind?: string, doc?: string, repo?: string, minScore?: number|string }} [opts] */
function search(query, { top = 5, kind, doc, repo, minScore } = {}) {
  const q = String(query || '').trim();
  if (!q) return { query: '', target: null, hits: [] };
  const idx = loadIndex();
  const kinds = kind ? String(kind).split(',').map(s => s.trim()).filter(Boolean) : null;
  const t = Math.max(1, Math.min(50, Number(top) || 5));
  const docPrefix = doc ? String(doc) : '';
  const repoPrefix = repo ? String(repo).toLowerCase() : '';
  const filter = (docPrefix || repoPrefix)
    ? (c) => (!docPrefix || String(c.doc || '').startsWith(docPrefix)) && (!repoPrefix || String(c.repo || '').toLowerCase().startsWith(repoPrefix))
    : null;
  let hits = rankChunks(idx.chunks, q, t, kinds, filter);
  if (minScore !== undefined && minScore !== null && minScore !== '') {
    const m = Number(minScore);
    if (Number.isFinite(m)) hits = hits.filter(h => h.score >= m);
  }
  return { query: q, target: null, hits };
}

// ---------- 档案读取（与前端 research-projects-data.js 同源） ----------
let _db = null;
let _dbMtime = 0;
function loadResearchDb() {
  if (!fs.existsSync(RESEARCH_UI_FILE)) return null;
  const st = fs.statSync(RESEARCH_UI_FILE);
  if (_db && _dbMtime === st.mtimeMs) return _db;
  const text = fs.readFileSync(RESEARCH_UI_FILE, 'utf8');
  const a = text.indexOf('{');
  const b = text.lastIndexOf('}');
  if (a < 0 || b <= a) return null;
  _db = JSON.parse(text.slice(a, b + 1));
  _dbMtime = st.mtimeMs;
  return _db;
}
function findRecord(id) {
  const D = loadResearchDb();
  if (!D) return null;
  return (D.showcase || {})[id] || (D.repos || {})[id] || null;
}

const ANALYSIS_LABELS = [
  ['positioning', '定位'], ['problem', '解决的问题'], ['mechanism', '机制 / 架构'],
  ['capabilities', '关键能力'], ['scenarios', '典型场景'], ['constraints', '约束与风险'],
  ['tradeoffs', '取舍与注意'], ['benchmarks', '评测与数据口径'], ['adoption', '落地与生态'], ['outlook', '演进与待验证']
];
const REL_LABELS = {
  repo: '代表仓库', showcase: '代表方案', related: '相关', alternative: '替代 / 竞品',
  complement: '互补', 'depends-on': '依赖', extends: '扩展', replaces: '继任 / 替代',
  'benchmark-of': '评测对象', 'same-lineage': '同代际演进', 'same-domain': '同领域'
};
const EVIDENCE_LABELS = {
  readme: 'README', file: '文件级证据', registry: '包注册表', api: 'API', doc: '研究文档',
  paper: '论文', benchmark: '评测', dataset: '数据集', repo: '仓库', other: '其他'
};

function exportDossierMarkdown(id) {
  const D = loadResearchDb();
  const rec = findRecord(id);
  if (!rec) return null;
  const d = rec.depth || {};
  const isSh = rec.kind === 'showcase' || rec.domain !== undefined;
  const lines = [];
  lines.push(`# ${rec.name}`, '');
  lines.push(`> 档案 ID：\`${rec.id}\` · 类型：${isSh ? '研究方案' : '项目仓库'} · 研究深度：L${d.level ?? 1} ${d.label || ''}（${d.score ?? 0}/100）· 更新：${rec.updatedAt || '—'}`, '');
  if (rec.summary) lines.push(rec.summary, '');
  const meta = [];
  if (isSh) {
    if (rec.domain) meta.push(`- 主题域：${rec.domain}${rec.familyName ? ' / ' + rec.familyName : ''}`);
    if (rec.type) meta.push(`- 类型：${rec.type}`);
  } else {
    const rm = rec.repoMeta || {};
    if (rm.repo) meta.push(`- 仓库：${rm.repo}`);
    if (rm.url) meta.push(`- 链接：${rm.url}`);
    if (rm.dir) meta.push(`- 能力方向：${rm.dir}${rm.dest ? ' · ' + rm.dest : ''}`);
    const st = rm.stars || {};
    const star = st.fresh != null ? st.fresh : st.recorded;
    meta.push(`- 星标：${star ?? '—'} · 语言：${rm.language || '未标注'} · 许可：${rm.license || '未标注'}${rm.archived ? ' · 上游已归档' : ''}`);
  }
  if ((rec.tags || []).length) meta.push(`- 标签：${rec.tags.join('、')}`);
  if (meta.length) lines.push(...meta, '');
  const analysis = rec.analysis || {};
  const filled = ANALYSIS_LABELS.filter(([k]) => {
    const v = analysis[k];
    return v !== undefined && v !== null && (Array.isArray(v) ? v.length > 0 : String(v).trim().length > 0);
  });
  if (filled.length) {
    lines.push('## 分析', '');
    for (const [k, label] of filled) {
      const v = analysis[k];
      lines.push(`### ${label}`, '');
      if (Array.isArray(v)) for (const x of v) lines.push(`- ${x}`);
      else lines.push(String(v));
      lines.push('');
    }
  }
  const evs = rec.evidence || [];
  if (evs.length) {
    lines.push(`## 证据链（${evs.length}）`, '');
    for (const e of evs) {
      lines.push(`- **${EVIDENCE_LABELS[e.type] || e.type || '证据'}**${e.source ? ' · ' + e.source : ''}${e.note ? '（' + e.note + '）' : ''}`);
      if (e.quote) lines.push(`  > ${String(e.quote).replace(/\n+/g, ' ')}`);
    }
    lines.push('');
  }
  const rels = rec.relations || [];
  if (rels.length) {
    lines.push(`## 关联关系（${rels.length}）`, '');
    for (const r of rels) {
      const tgt = (D.repos || {})[r.target] || (D.showcase || {})[r.target];
      const nm = tgt ? tgt.name : r.target;
      lines.push(`- ${REL_LABELS[r.type] || r.type}：${nm}${r.note ? ' — ' + r.note : ''}`);
    }
    lines.push('');
  }
  lines.push('---', `> 导出时间：${new Date().toISOString()} · 来源：项目研究档案库 v${(D.meta || {}).dbVersion ?? '—'}`);
  return { id: rec.id, markdown: lines.join('\n') + '\n' };
}

module.exports = { tokenize, rankChunks, search, loadIndex, indexMeta, manifestNodes, loadResearchDb, findRecord, exportDossierMarkdown, ANALYSIS_LABELS, REL_LABELS, EVIDENCE_LABELS };
