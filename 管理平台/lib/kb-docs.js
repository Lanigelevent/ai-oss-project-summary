'use strict';
// 应用知识库底层文档：总导航 + 能力方向 Markdown 即事实源。
// 采集/导入后自动追加条目、更新计数；搜索与后续工作解析这些文档。
const fs = require('fs');
const path = require('path');
const store = require('./store');

// 多租户：目录按 store.DATA_DIR 实时解析（不能在建模块时快照）
function kbDir() { return path.join(store.DATA_DIR, 'knowledge-base'); }
function navFile() { return path.join(kbDir(), '总导航.md'); }
function metaFile() { return path.join(kbDir(), 'meta.json'); }
const AUTO_SECTION = '## 🧩 应用自动收录';
const { DIRECTIONS, DOMAIN_LABELS, directionOf } = require('./kb-taxonomy');
const STATUS_LABEL = { ok: '正常', partial: '部分', low: '低质量' };

function ensureDir() { fs.mkdirSync(kbDir(), { recursive: true }); }
function atomicWrite(file, data) {
  ensureDir();
  const tmp = file + '.tmp-' + process.pid + '-' + Date.now();
  fs.writeFileSync(tmp, data, 'utf8');
  fs.renameSync(tmp, file);
}
function readMeta() { try { return JSON.parse(fs.readFileSync(metaFile(), 'utf8')); } catch (_) { return { schemaVersion: 1, lastSync: null, added: 0, total: 0, docs: {} }; } }
function writeMeta(m) { atomicWrite(metaFile(), JSON.stringify(m, null, 2) + '\n'); }
function esc(s) { return String(s ?? '').replace(/\|/g, '\\|').replace(/\r?\n/g, ' ').trim(); }
function plain(s) { return String(s ?? '').replace(/<[^>]+>/g, ' ').replace(/&[a-z]+;/gi, ' ').replace(/\s+/g, ' ').trim(); }
function dirFileName(letter) {
  try {
    const f = fs.readdirSync(kbDir()).find(x => new RegExp('^能力方向_' + letter + '_.+\\.md$').test(x));
    if (f) return path.join(kbDir(), f);
  } catch (_) {}
  return path.join(kbDir(), `能力方向_${letter}_${DIRECTIONS[letter].name.replace(/\s+/g, '')}.md`);
}
function formatStars(n) {
  const v = Number(n); if (!Number.isFinite(v) || v <= 0) return '—';
  return v >= 10000 ? (v / 10000).toFixed(1) + ' 万' : v.toLocaleString('en-US');
}
function codeList(text) { return [...new Set(String(text || '').match(/\b[A-M]\d{1,2}\b/g) || [])].slice(0, 6); }
function repoUrlFrom(text) {
  const m = String(text || '').match(/https?:\/\/github\.com\/[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+/);
  return m ? m[0] : '';
}

/* ---------- 解析现有文档 ---------- */
function parseEntries(md, letter) {
  const entries = [];
  const re = /^#{3,4}\s+(\d+)\.\s+(.+)$/gm;
  const ms = [...md.matchAll(re)];
  for (let i = 0; i < ms.length; i++) {
    const m = ms[i];
    const start = m.index + m[0].length;
    const end = i + 1 < ms.length ? ms[i + 1].index : md.length;
    const body = md.slice(start, end);
    const fields = {};
    for (const fm of body.matchAll(/^- \*\*(.+?)\*\*：(.+)$/gm)) fields[fm[1].trim()] = fm[2].trim();
    if (!Object.keys(fields).length) continue;
    const repoField = fields['仓库'] || '';
    const url = repoUrlFrom(repoField);
    entries.push({
      n: Number(m[1]), title: plain(m[2]), letter, fields, url,
      summary: plain(fields['项目详情'] || ''),
      status: plain(fields['状态'] || ''),
      codes: codeList(fields['能力点'] || ''),
      text: body
    });
  }
  return entries;
}
function keyOf(e) {
  // 只有 GitHub 仓库 URL 才可作为跨文档去重键；本地文档的 file:// / 应用内 URL
  // 不参与 parseEntries 的仓库字段，统一回退到标题，避免每次同步重复追加。
  const u = String(e.url || '').trim();
  if (/^https?:\/\/github\.com\//i.test(u)) return u.toLowerCase();
  return 't:' + String(e.title || '').toLowerCase().trim();
}
function countEntries(md, letter) { return parseEntries(md, letter).length; }
function docTitle(md, letter) {
  const h = String(md).match(/^#\s+(.+)$/m);
  return h ? plain(h[1]) : `能力方向 ${letter}`;
}

/* ---------- 生成条目 ---------- */
function keyPoints(asset) {
  const lists = [], paras = [];
  for (const b of asset.blocks || []) {
    if (b.type === 'list') for (const it of b.items || []) lists.push(plain(it.html));
    else if (b.type === 'paragraph' || b.type === 'quote') paras.push(plain(b.html));
  }
  const out = [...new Set((lists.length ? lists : paras).filter(Boolean))];
  return (out.length ? out.slice(0, 3) : (asset.tags || [])).map(s => String(s).slice(0, 80)).join('；') || '—';
}
function normalizeResult(r) {
  const text = [r.title, r.summary, r.rawSummary, r.insight, r.category, (r.tags || []).join(' ')].join(' ');
  /** @type {[string, RegExp][]} */
  const rules = [
    ['harness', /harness|scaffold|agent loop|工具调用|上下文工程|runtime/i],
    ['agent', /agent|智能体|多智能体|multi-agent|subagent/i],
    ['rag', /rag|检索|知识库|embedding|向量|rerank/i],
    ['eval', /评测|benchmark|基准|eval/i],
    ['memory', /记忆|memory|mem0/i],
    ['cache', /缓存|cache|kv cache/i],
    ['protocol', /mcp|a2a|协议|protocol/i],
    ['security', /安全|权限|治理|security|guardrail/i],
    ['model', /模型|推理|inference|llm|量化/i]
  ];
  let domain = 'general', score = 0;
  for (const [d, re] of rules) { const n = (text.match(re) || []).length; if (n > score) { score = n; domain = d; } }
  const isGh = /^https?:\/\/github\.com\//i.test(r.url || '');
  return {
    origin: 'result',
    title: r.title || r.url || '采集成果',
    domain,
    kind: isGh ? '项目仓库' : '采集成果',
    summary: String(r.summary || r.rawSummary || r.insight || '—').replace(/\s+/g, ' ').trim(),
    insight: r.insight || '',
    tags: Array.isArray(r.tags) ? r.tags : [],
    url: r.url || '',
    stars: r.meta?.stars,
    language: r.meta?.language,
    updatedAt: r.meta?.updatedAt || r.createdAt || r.updatedAt || '',
    sourceName: r.sourceName || r.taskName || '采集成果',
    sourceType: r.sourceType || 'collect',
    importedAt: r.createdAt || r.updatedAt || ''
  };
}
function fieldsFor(item) {
  const isRes = item.origin === 'result';
  const codes = isRes ? codeList([item.title, item.summary, item.insight, (item.tags || []).join(' ')].join(' ')) : codeList((item.blocks || []).map(b => plain(b.text || b.html || '')).join(' '));
  const d = DIRECTIONS[directionOf(item.domain)];
  const repo = isRes ? (item.url || '') : repoUrlFrom((item.blocks || []).map(b => plain(b.text || b.html || '')).join(' '));
  const date = String(isRes ? (item.updatedAt || item.importedAt) : item.importedAt || item.date || '').slice(0, 10);
  return {
    '来源': `${item.sourceName || item.source?.name || '—'}（${item.sourceType || item.source?.format || '—'}，${isRes ? '采集' : '导入'} ${date || '—'}）`,
    '仓库': isRes ? `${repo || '—'} ｜ **星标**：${formatStars(item.stars)} ｜ **语言**：${item.language || '—'}` : (repo || '—（非代码仓库）'),
    '最近更新': date || '—',
    '状态': isRes ? `采集成果（${item.sourceType || 'collect'}）` : `已导入（${item.source?.format || '—'}，转换 ${STATUS_LABEL[item.conversion?.status] || item.conversion?.status || '正常'}）`,
    '能力点': `${codes.length ? codes.join(' / ') : '—'} ｜ **归属**：${directionOf(item.domain)} · ${d.name}`,
    '类型 / 领域': `${item.kindLabel || item.kind || '资料'} · ${item.domainLabel || DOMAIN_LABELS[item.domain] || item.domain || '通用'}`, 
    '项目详情': item.summary || '—',
    '核心能力特点': isRes ? (item.insight || item.summary || '—') : keyPoints(item),
    '开发环境': isRes ? '—（采集字段未提供）' : `知识文档（原件 ${item.source?.format || '—'}；转换 ${STATUS_LABEL[item.conversion?.status] || item.conversion?.status || '正常'}）`,
    '运行环境 · 系统平台': '—',
    '运行环境 · 依赖项': '—',
    '运行环境 · 部署要求': '—'
  };
}
function entryMarkdown(item, n) {
  const f = fieldsFor(item), lines = [`### ${n}. ${esc(item.title)}`, ''];
  for (const [k, v] of Object.entries(f)) lines.push(`- **${k}**：${esc(v)}`);
  lines.push('');
  return lines.join('\n');
}

/* ---------- 初始化与同步 ---------- */
function seedDirs() {
  const out = [];
  if (process.env.AI_CONSOLE_KB_SEED) out.push(process.env.AI_CONSOLE_KB_SEED);
  out.push(path.join(__dirname, '..', 'data', 'seed', 'knowledge-base'));
  out.push(path.resolve(__dirname, '..', '..', '知识库'));
  return out.filter(d => { try { return fs.existsSync(d); } catch (_) { return false; } });
}
function createEmpty() {
  ensureDir();
  const rows = [];
  for (const [l, d] of Object.entries(DIRECTIONS)) {
    const name = `能力方向_${l}_${d.name.replace(/\s+/g, '')}.md`;
    const md = `# 能力方向 ${l}. ${d.name}\n\n> ${d.desc}。\n\n> **收录 0 个项目** ｜ 归属本方向的能力编号：— ｜ 数据快照：应用知识库（自动更新）\n\n${AUTO_SECTION}\n\n> 由应用在采集/导入后自动追加；重复条目按仓库/标题去重。\n\n`;
    atomicWrite(path.join(kbDir(), name), md);
    rows.push(`| [${name}](${name}) | ${d.name} | 0 | — | ${d.desc} |`);
  }
  const nav = `# 应用知识库 · 总导航\n\n> 本文件由应用自动维护：采集/导入后更新方向文档与计数。\n\n> 数据快照：应用知识库（自动更新） ｜ 覆盖 **0 个项目条目** ｜ 12 个功能方向\n\n## 📂 文档地图\n\n| 文档 | 方向 | 条目数 | 覆盖能力编号 | 该方向解决什么 |\n|---|---|---|---|---|\n${rows.join('\n')}\n\n`;
  atomicWrite(navFile(), nav);
}
function ensure() {
  ensureDir();
  if (fs.existsSync(navFile())) return;
  for (const dir of seedDirs()) {
    const nav = path.join(dir, '总导航_README.md');
    if (!fs.existsSync(nav)) continue;
    try {
      fs.copyFileSync(nav, navFile());
      for (const f of fs.readdirSync(dir)) {
        if (!/^能力方向_[A-M]_.+\.md$/.test(f)) continue;
        fs.copyFileSync(path.join(dir, f), path.join(kbDir(), f));
      }
      writeMeta({ schemaVersion: 1, seededFrom: dir, lastSync: null, added: 0, total: 0, docs: {} });
      return;
    } catch (_) { /* 尝试下一个种子 */ }
  }
  createEmpty();
  writeMeta({ schemaVersion: 1, seededFrom: 'empty', lastSync: null, added: 0, total: 0, docs: {} });
}
function directionDocs() {
  ensure();
  const out = {};
  for (const l of Object.keys(DIRECTIONS)) {
    const p = dirFileName(l);
    if (!fs.existsSync(p)) continue;
    const md = fs.readFileSync(p, 'utf8');
    out[l] = { letter: l, path: p, name: path.basename(p), title: docTitle(md, l), markdown: md, count: countEntries(md, l) };
  }
  return out;
}
function updateDocMeta(md, count) {
  return md.replace(/> \*\*收录 \d+ (个项目|条)\*\*/g, `> **收录 ${count} 个项目**`);
}
function updateNav(nav, docs, lastSync, totalAdded) {
  let out = nav;
  for (const d of Object.values(docs)) {
    const name = d.name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const re = new RegExp(`(\\| \\[${name}\\]\\(${name}\\) \\| [^|]+ \\| )(\\d+)( \\|)`);
    out = out.replace(re, `$1${d.count}$3`);
  }
  const total = Object.values(docs).reduce((n, d) => n + d.count, 0);
  out = out.replace(/覆盖 \*\*\d+ 个项目条目\*\*/g, `覆盖 **${total} 个项目条目**`);
  const block = `${AUTO_SECTION}（自动更新）\n\n> 最近同步：${lastSync || '—'} ｜ 本次新增：${totalAdded || 0} 条 ｜ 当前条目：${total} 条 ｜ 文档：${Object.keys(docs).length} 个方向 + 总导航\n\n`;
  const idx = out.indexOf(AUTO_SECTION);
  if (idx >= 0) {
    const next = out.indexOf('\n## ', idx + AUTO_SECTION.length);
    out = out.slice(0, idx) + block + (next >= 0 ? out.slice(next + 1) : '');
  } else {
    out = out.trimEnd() + '\n\n' + block;
  }
  return out;
}
function appendItems(items) {
  ensure();
  const groups = {};
  for (const it of items) {
    const l = directionOf(it.domain);
    (groups[l] = groups[l] || []).push(it);
  }
  const docs = directionDocs();
  let added = 0, skipped = 0;
  for (const [l, arr] of Object.entries(groups)) {
    const d = docs[l];
    if (!d) continue;
    const existing = parseEntries(d.markdown, l);
    const keys = new Set(existing.map(keyOf));
    let maxN = existing.length;
    const fresh = [];
    for (const it of arr) {
      const k = keyOf({ url: it.url || '', title: it.title });
      if (keys.has(k)) { skipped++; continue; }
      keys.add(k); fresh.push(it); added++;
    }
    if (!fresh.length) continue;
    let md = d.markdown;
    const body = fresh.map(it => entryMarkdown(it, ++maxN)).join('\n');
    const idx = md.indexOf(AUTO_SECTION);
    if (idx >= 0) {
      const start = idx + AUTO_SECTION.length;
      const next = md.indexOf('\n## ', start);
      const insertAt = next >= 0 ? next : md.length;
      const before = md.slice(0, insertAt).replace(/\s+$/, '');
      const after = next >= 0 ? md.slice(next) : '';
      md = before + '\n\n' + body + (after ? '\n' + after.replace(/^\n+/, '') : '\n');
    } else {
      md = md.trimEnd() + '\n\n' + AUTO_SECTION + '\n\n> 由应用在采集/导入后自动追加；重复条目按仓库/标题去重。\n\n' + body;
    }
    const count = parseEntries(md, l).length;
    md = updateDocMeta(md, count);
    atomicWrite(d.path, md);
    d.markdown = md; d.count = count;
  }
  if (added || skipped) {
    const nav = fs.existsSync(navFile()) ? fs.readFileSync(navFile(), 'utf8') : '';
    const lastSync = new Date().toISOString();
    atomicWrite(navFile(), updateNav(nav, docs, lastSync, added));
    const meta = readMeta();
    meta.lastSync = lastSync; meta.added = added; meta.total = Object.values(docs).reduce((n, x) => n + x.count, 0);
    meta.docs = Object.fromEntries(Object.entries(docs).map(([l, x]) => [l, x.count]));
    writeMeta(meta);
  }
  return { added, skipped, total: Object.values(docs).reduce((n, x) => n + x.count, 0), docs: Object.fromEntries(Object.entries(docs).map(([l, x]) => [l, x.count])) };
}

/* ---------- 对外接口 ---------- */
function removeAsset(asset) {
  if (!asset) return { removed: 0 };
  const l = directionOf(asset.domain);
  const p = dirFileName(l);
  if (!fs.existsSync(p)) return { removed: 0 };
  let md = fs.readFileSync(p, 'utf8');
  const sourceName = String((asset.source && asset.source.name) || '').trim();
  const title = plain(asset.title || '');
  if (!sourceName || !title) return { removed: 0 };
  const autoIdx = md.indexOf(AUTO_SECTION);
  if (autoIdx < 0) return { removed: 0 };
  const target = parseEntries(md, l).find(e =>
    e.title === title && String(e.fields['来源'] || '').includes(sourceName));
  if (!target) return { removed: 0 };
  const hm = new RegExp('^### ' + target.n + '\\. .*$', 'm').exec(md);
  if (!hm || hm.index < autoIdx) return { removed: 0 };
  const rest = md.slice(hm.index + hm[0].length);
  const nextRel = rest.search(/\n#{2,4}\s+/);
  const end = nextRel >= 0 ? hm.index + hm[0].length + nextRel + 1 : md.length;
  md = md.slice(0, hm.index) + md.slice(end);
  // 只重排自动收录段编号，保留既有种子文档的历史编号
  const head = md.slice(0, autoIdx);
  let tail = md.slice(autoIdx);
  let n = parseEntries(head, l).length;
  tail = tail.replace(/^### \d+\.\s+/gm, () => '### ' + (++n) + '. ');
  md = head + tail;
  const count = parseEntries(md, l).length;
  md = updateDocMeta(md, count);
  atomicWrite(p, md);

  const docs = directionDocs();
  const nav = fs.existsSync(navFile()) ? fs.readFileSync(navFile(), 'utf8') : '';
  const lastSync = new Date().toISOString();
  atomicWrite(navFile(), updateNav(nav, docs, lastSync, 0));
  const meta = readMeta();
  meta.lastSync = lastSync;
  meta.removed = (meta.removed || 0) + 1;
  meta.total = Object.values(docs).reduce((m, x) => m + x.count, 0);
  meta.docs = Object.fromEntries(Object.entries(docs).map(([k, x]) => [k, x.count]));
  writeMeta(meta);
  return { removed: 1, total: meta.total, docs: meta.docs };
}

function listDocs() {
  const docs = directionDocs();
  return {
    schemaVersion: 1,
    nav: fs.existsSync(navFile()) ? fs.readFileSync(navFile(), 'utf8') : '',
    meta: readMeta(),
    total: Object.values(docs).reduce((n, d) => n + d.count, 0),
    docs: Object.values(docs).map(d => ({ letter: d.letter, name: d.name, title: d.title, count: d.count }))
  };
}
function getDoc(letter) {
  const l = String(letter || '').toUpperCase();
  if (!DIRECTIONS[l]) return null;
  ensure();
  const p = dirFileName(l);
  if (!fs.existsSync(p)) return null;
  const markdown = fs.readFileSync(p, 'utf8');
  return { letter: l, title: docTitle(markdown, l), markdown, count: countEntries(markdown, l) };
}
function getNav() { ensure(); return fs.existsSync(navFile()) ? fs.readFileSync(navFile(), 'utf8') : ''; }
function search(q, top = 20) {
  const ql = String(q || '').trim().toLowerCase();
  if (!ql) return { query: '', hits: [] };
  const docs = directionDocs();
  const hits = [];
  for (const [l, d] of Object.entries(docs)) {
    for (const e of parseEntries(d.markdown, l)) {
      const hay = `${e.title} ${e.summary} ${e.fields['能力点'] || ''} ${e.fields['核心能力特点'] || ''}`.toLowerCase();
      if (!hay.includes(ql)) continue;
      let score = 1;
      if (e.title.toLowerCase().includes(ql)) score += 8;
      if ((e.url || '').toLowerCase().includes(ql)) score += 5;
      if ((e.fields['能力点'] || '').toLowerCase().includes(ql)) score += 4;
      hits.push({ letter: l, title: e.title, summary: e.summary, url: e.url, status: e.status, codes: e.codes, score });
    }
  }
  hits.sort((a, b) => b.score - a.score || a.title.localeCompare(b.title, 'zh'));
  return { query: q, hits: hits.slice(0, Math.max(1, Math.min(100, Number(top) || 20))) };
}
function syncResults(results) {
  const items = (Array.isArray(results) ? results : []).map(normalizeResult);
  return appendItems(items);
}
function syncAsset(asset) {
  if (!asset) return { added: 0, skipped: 0 };
  return appendItems([asset]);
}
function status() {
  const d = listDocs();
  return { dir: kbDir(), nav: navFile(), meta: d.meta, total: d.total, docs: d.docs };
}
module.exports = { ensure, listDocs, getDoc, getNav, search, syncResults, syncAsset, removeAsset, status, kbDir, navFile, DIRECTIONS, normalizeResult, parseEntries };
