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

// BM25 排序：与 research_rag.py rank_chunks 逐行对照
function rankChunks(chunks, query, top = 4, kinds = null) {
  const seen = new Set();
  const qTokens = [];
  for (const t of tokenize(query)) { if (!seen.has(t)) { seen.add(t); qTokens.push(t); } }
  if (!qTokens.length || !chunks || !chunks.length) return [];
  const picked = [];
  for (let i = 0; i < chunks.length; i++) {
    const c = chunks[i];
    if (kinds && !kinds.includes(c.kind)) continue;
    picked.push([i, c]);
  }
  if (!picked.length) return [];
  const df = new Map();
  const lengths = new Map();
  for (const [i, c] of picked) {
    const { cnt, len } = chunkTokens(c);
    lengths.set(i, len);
    for (const t of cnt.keys()) df.set(t, (df.get(t) || 0) + 1);
  }
  const n = picked.length;
  let sumLen = 0;
  for (const v of lengths.values()) sumLen += v;
  const avgdl = (sumLen / n) || 1;
  const scored = [];
  for (const [i, c] of picked) {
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

// ---------- 索引懒加载 ----------
let _index = null;
let _indexMeta = null;
function indexFile() {
  for (const p of INDEX_CANDIDATES) if (p && fs.existsSync(p)) return p;
  return null;
}
function loadIndex() {
  if (_index) return _index;
  const f = indexFile();
  if (!f) { _index = { chunks: [], meta: { missing: true } }; return _index; }
  const data = JSON.parse(fs.readFileSync(f, 'utf8'));
  const chunks = Array.isArray(data.chunks) ? data.chunks : [];
  _index = { chunks, meta: { schemaVersion: data.schemaVersion, builtAt: data.builtAt, generator: data.generator, corpus: data.corpus, counts: data.counts, chunks: chunks.length, file: path.basename(f) } };
  return _index;
}
function indexMeta() { loadIndex(); return _index.meta; }
/** @param {string} query @param {{ top?: number, kind?: string }} [opts] */
function search(query, { top = 5, kind } = {}) {
  const q = String(query || '').trim();
  if (!q) return { query: '', target: null, hits: [] };
  const idx = loadIndex();
  const kinds = kind ? String(kind).split(',').map(s => s.trim()).filter(Boolean) : null;
  const t = Math.max(1, Math.min(50, Number(top) || 5));
  return { query: q, target: null, hits: rankChunks(idx.chunks, q, t, kinds) };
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

module.exports = { tokenize, rankChunks, search, loadIndex, indexMeta, loadResearchDb, findRecord, exportDossierMarkdown, ANALYSIS_LABELS, REL_LABELS, EVIDENCE_LABELS };
