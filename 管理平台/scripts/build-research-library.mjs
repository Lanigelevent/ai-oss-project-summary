#!/usr/bin/env node
/**
 * 研究数据归一化生成器
 * 输入：归档/主题研究_*.md、归档/项目研究库/reports/*.md、知识库/能力方向_*.md、
 *      研究展示/*.html、管理平台/public/research/*.html、研究库数据集
 * 输出：管理平台/public/research/library/{manifest,catalog}.json
 *       documents/<id>.json（主题/报告全文；方向/索引为大纲）
 *       raw/<id>.md（原文副本，供阅读器“查看原文”）
 *       reports/index.json
 *
 * 设计原则：源文件不移动；应用只读生成物；所有路径相对仓库根；输出确定性。
 */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..', '..');
const PUBLIC = path.join(ROOT, '管理平台', 'public');
const OUT = path.join(PUBLIC, 'research', 'library');
const SCHEMA_VERSION = 1;
const LIBRARY_VERSION = '1.0.0';
const GENERATED_AT = new Date().toISOString();

const rel = (p) => path.relative(ROOT, p).split(path.sep).join('/');
const sha256 = (buf) => crypto.createHash('sha256').update(buf).digest('hex');
const readText = (p) => fs.readFileSync(p, 'utf8');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const stripMd = (s) => String(s)
  .replace(/<a\s+id="[^"]*"\s*><\/a>/gi, '')
  .replace(/<[^>]+>/g, '')
  .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
  .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
  .replace(/[*_`~]/g, '')
  .replace(/\s+/g, ' ')
  .trim();

const IDS = {
  '归档/主题研究_AgentHarness工程_2026-12-18.md': 'theme-agent-harness-engineering-2026-12-18',
  '归档/主题研究_AgentHarness架构模式与工程实现_2026-12-18.md': 'theme-agent-harness-architecture-2026-12-18',
  '归档/主题研究_Agent与Harness全景扩展_2026-12-14.md': 'theme-agent-harness-landscape-2026-12-14',
  '归档/主题研究_底层架构三专题_2026-12-14.md': 'theme-infra-three-topics-2026-12-14',
  '归档/主题研究_底层架构三专题_扩充版_2026-12-14.md': 'theme-infra-three-topics-extended-2026-12-14',
  '归档/研究成果总集成_2026-12-14.md': 'theme-research-integration-2026-12-14',
  '归档/Agent工程化研究-最终版.md': 'report-agent-engineering-final-2026-12-22',
  '归档/_wave3_themes.md': 'working-wave3-themes',
  '归档/_历史体检结论_2026-11-20.md': 'legacy-audit-2026-11-20',
  '归档/_历史体检结论_按当前分组口径重归_2026-11-27.md': 'legacy-audit-regrouped-2026-11-27',
  '归档/_归档说明.md': 'guide-archive-readme',
  '知识库/总导航_README.md': 'index-navigation',
  '知识库/按约束索引.md': 'index-constraints',
  '研究展示/AI全栈生态全景_2026-12-18.html': 'html-ai-stack-2026-12-18',
  '研究展示/AgentHarness工程研究手册_2026-12-18.html': 'html-agent-harness-handbook-2026-12-18',
  '管理平台/public/research/总入口.html': 'html-research-overview',
  '管理平台/public/research/全景扩展.html': 'html-harness-landscape',
  '管理平台/public/research/专题v2.html': 'html-infra-v2',
  '管理平台/public/research/专题v1.html': 'html-infra-v1',
  '管理平台/public/research/知识库.html': 'html-knowledge-assets',
  '管理平台/public/research/知识库文档.html': 'html-knowledge-docs'
};

const AGENT_ENGINEERING_SUMMARY = '以 2023-12 至 2026-12 的 143 期技术媒体清单（749 条记录、691 个项目、13 个门类）为样本，结合 bootstrap、Hill 估计与工程实测，归纳信息、动作、真值、回归四条失效边界，给出 29 条可证伪预测、MRA 落地蓝图与 f·L 治理阈值；核心结论：Agent 工程化是把不可判定判断外置到可判定系统组件。';

const ROOT_TO_APP = {
  '研究展示/底层架构专题研究_2026-12-14.html': '管理平台/public/research/专题v1.html',
  '研究展示/底层架构专题研究_扩充版_2026-12-14.html': '管理平台/public/research/专题v2.html',
  '研究展示/Agent与Harness全景扩展_2026-12-14.html': '管理平台/public/research/全景扩展.html',
  '研究展示/研究成果总入口_2026-12-14.html': '管理平台/public/research/总入口.html'
};
const APP_TO_ROOT = Object.fromEntries(Object.entries(ROOT_TO_APP).map(([k,v]) => [v,k]));

const LINK_IDS = Object.fromEntries(Object.entries(IDS).map(([p, id]) => [path.basename(p), id]));

const KIND_LABEL = {
  theme: '主题研究', report: '专项报告', direction: '方向文档', index: '索引',
  handbook: '工程手册', atlas: '研究分册', html: '展示页', dataset: '数据集',
  inbox: '候选队列', working: '工作底稿', legacy: '历史归档', guide: '归档说明'
};

const TAG_RULES = [
  ['Harness', /harness/i], ['Agent', /agent/i], ['架构', /架构|architecture/i],
  ['设计模式', /设计模式|pattern/i], ['实现', /实现|代码|示例|implementation/i],
  ['评测', /评测|benchmark|基准/i], ['记忆', /记忆|memory/i], ['缓存', /缓存|cache|kv/i],
  ['协议', /mcp|a2a|协议|protocol/i], ['治理', /治理|权限|审批|security|安全/i],
  ['RAG', /\brag\b|检索|知识库/i], ['上下文', /上下文|context/i],
  ['多 Agent', /多\s*agent|multi-agent|orchestr/i], ['成本', /成本|token|费用/i]
];

function ensureDir(p) { fs.mkdirSync(p, { recursive: true }); }
function writeJson(p, obj) { ensureDir(path.dirname(p)); fs.writeFileSync(p, JSON.stringify(obj, null, 2) + '\n', 'utf8'); }
function slugAscii(s) {
  return String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60);
}
function idFor(relPath, fallbackText) {
  if (IDS[relPath]) return IDS[relPath];
  const base = path.basename(relPath, path.extname(relPath));
  const m = base.match(/^能力方向_([A-M])_/);
  if (m) return 'direction-' + m[1].toLowerCase();
  if (relPath.includes('/reports/')) return 'report-' + (slugAscii(base.replace(/_/g, '-')) || sha256(relPath).slice(0, 8));
  if (relPath.endsWith('.html')) return 'html-' + (slugAscii(base.replace(/_\d{4}-\d{2}-\d{2}$/, '')) || sha256(relPath).slice(0, 8));
  return 'doc-' + sha256(relPath).slice(0, 8);
}
function dateFor(relPath, stat) {
  const m = relPath.match(/(20\d{2})-(\d{2})-(\d{2})/);
  if (m) return `${m[1]}-${m[2]}-${m[3]}`;
  return new Date(stat.mtimeMs).toISOString().slice(0, 10);
}
function tagsFor(relPath, title, text, kind) {
  const hay = `${title} ${relPath} ${String(text || '').slice(0, 4000)}`;
  const tags = [];
  for (const [tag, re] of TAG_RULES) if (re.test(hay)) tags.push(tag);
  return [...new Set(tags)].slice(0, 7);
}
function codesFor(text) {
  const found = String(text || '').match(/\b[A-M]\d{1,2}\b/g) || [];
  return [...new Set(found)].slice(0, 12);
}
function projectsFor(text) {
  const found = String(text || '').match(/repo:[a-z0-9_.-]+\/[a-z0-9_.-]+/gi) || [];
  return [...new Set(found.map(s => s.toLowerCase()))].slice(0, 8);
}
function firstHeading(text) {
  const m = String(text || '').match(/^#\s+(.+)$/m);
  return m ? stripMd(m[1]) : '';
}
function firstParagraph(text) {
  const lines = String(text || '').replace(/\r\n/g, '\n').split('\n');
  let inCode = false;
  for (const raw of lines) {
    const line = raw.trim();
    if (line.startsWith('```')) { inCode = !inCode; continue; }
    if (inCode || !line) continue;
    if (/^(#{1,6}\s|\||\s*([-*+]|\d+\.)\s+|<)/.test(line)) continue;
    const s = stripMd(line.replace(/^>\s?/, ''));
    if (/^(证据标记|读法|口径|说明|图例)[:：]/.test(s)) continue;
    if (s.length >= 8) return s.length > 180 ? s.slice(0, 178) + '…' : s;
  }
  return '';
}

/* ---------------- Markdown 解析 ---------------- */
function inline(s) {
  const src = String(s)
    .replace(/<br\s*\/?>/gi, '[[BR]]')
    .replace(/<a\s+id="[^"]*"\s*><\/a>/gi, '')
    .replace(/<img[^>]*alt="([^"]*)"[^>]*>/gi, '$1');
  const parts = src.split(/(`[^`]*`)/g);
  const joined = parts.map(p => {
    if (/^`[^`]*`$/.test(p)) return '<code>' + esc(p.slice(1, -1)) + '</code>';
    let x = esc(p);
    x = x.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    x = x.replace(/(^|[^*])\*([^*]+)\*/g, '$1<em>$2</em>');
    x = x.replace(/~~([^~]+)~~/g, '<del>$1</del>');
    return x;
  }).join('');
  return joined.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (m, t, u) => {
    if (/^(javascript|data|vbscript):/i.test(u)) return t;
    if (/^https?:/i.test(u)) return `<a href="${u}" target="_blank" rel="noopener">${t}</a>`;
    if (/^#/.test(u)) return `<a href="${u}">${t}</a>`;
    if (/\.md$/i.test(u)) {
      const id = LINK_IDS[u.split('/').pop()];
      return id ? `<a href="#doc=${id}">${t}</a>` : t;
    }
    return t;
  }).replace(/\[\[BR\]\]/g, '<br>');
}
function splitRow(line) {
  let s = line.trim();
  if (s.startsWith('|')) s = s.slice(1);
  if (s.endsWith('|')) s = s.slice(0, -1);
  const out = [];
  let cur = '';
  for (let i = 0; i < s.length; i++) {
    if (s[i] === '\\' && s[i + 1] === '|') { cur += '|'; i++; continue; }
    if (s[i] === '|') { out.push(cur); cur = ''; continue; }
    cur += s[i];
  }
  out.push(cur);
  return out.map(x => x.trim());
}
function parseTable(lines) {
  if (lines.length < 2) return null;
  if (!/^\|?[\s:|-]+\|?$/.test(lines[1].trim()) || !lines[1].includes('-')) return null;
  const head = splitRow(lines[0]).map(inline);
  const rows = lines.slice(2).filter(l => l.trim()).map(l => {
    const cells = splitRow(l).map(inline);
    while (cells.length < head.length) cells.push('');
    return cells.slice(0, head.length);
  });
  return { type: 'table', head, rows, cols: head.length };
}
function parseBlocks(text) {
  const src = String(text).replace(/\r\n/g, '\n').replace(/^<a id="[^"]*"><\/a>\s*$/gm, '');
  const lines = src.split('\n');
  const blocks = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) { i++; continue; }
    if (/^```/.test(line)) {
      const lang = line.slice(3).trim();
      const buf = []; i++;
      while (i < lines.length && !/^```/.test(lines[i])) buf.push(lines[i++]);
      if (i < lines.length) i++;
      blocks.push({ type: 'code', lang, text: buf.join('\n') });
      continue;
    }
    if (/^\|/.test(line)) {
      const buf = [];
      while (i < lines.length && /^\|/.test(lines[i])) buf.push(lines[i++]);
      const t = parseTable(buf);
      blocks.push(t || { type: 'paragraph', html: inline(buf.join(' ')) });
      continue;
    }
    const h = line.match(/^(#{1,6})\s+(.+?)\s*$/);
    if (h) {
      blocks.push({ type: 'heading', level: h[1].length, text: stripMd(h[2]), html: inline(h[2]), anchor: 's-' + (blocks.length + 1) });
      i++; continue;
    }
    if (/^(-{3,}|\*{3,}|_{3,})$/.test(line.trim())) { blocks.push({ type: 'hr' }); i++; continue; }
    if (/^>\s?/.test(line)) {
      const buf = [];
      while (i < lines.length && /^>\s?/.test(lines[i])) buf.push(lines[i++].replace(/^>\s?/, ''));
      blocks.push({ type: 'quote', html: inline(buf.join(' ')) });
      continue;
    }
    if (/^\s*([-*+]|\d+\.)\s+/.test(line)) {
      const items = []; let ordered = false;
      while (i < lines.length && /^\s*([-*+]|\d+\.)\s+/.test(lines[i])) {
        const m = lines[i].match(/^(\s*)([-*+]|\d+\.)\s+(.*)$/);
        if (!ordered && /^\d+\./.test(m[2])) ordered = true;
        const level = Math.min(3, Math.floor(m[1].length / 2));
        let t = m[3]; let checked = null;
        const cm = t.match(/^\[([ xX])\]\s+(.*)$/);
        if (cm) { checked = cm[1].toLowerCase() === 'x'; t = cm[2]; }
        items.push({ level, html: inline(t), checked });
        i++;
      }
      blocks.push({ type: 'list', ordered, items });
      continue;
    }
    if (/^<(details|table|div|section|figure)\b/i.test(line)) {
      const tag = line.match(/^<([a-z]+)/i)[1].toLowerCase();
      const buf = []; let depth = 0;
      while (i < lines.length) {
        const l = lines[i++]; buf.push(l);
        depth += (l.match(new RegExp('<' + tag + '\\b', 'gi')) || []).length;
        depth -= (l.match(new RegExp('</' + tag + '>', 'gi')) || []).length;
        if (depth <= 0) break;
      }
      blocks.push({ type: 'html', html: buf.join('\n') });
      continue;
    }
    const buf = [];
    while (i < lines.length && lines[i].trim() &&
      !/^(#{1,6}\s|```|\||>\s?|\s*([-*+]|\d+\.)\s+)/.test(lines[i])) {
      buf.push(lines[i++]);
    }
    if (!buf.length) buf.push(lines[i++]);
    blocks.push({ type: 'paragraph', html: inline(buf.join(' ')) });
  }
  return blocks;
}
function parseOutline(text) {
  const lines = String(text).replace(/\r\n/g, '\n').split('\n');
  const toc = []; let inCode = false;
  for (const l of lines) {
    if (/^```/.test(l)) { inCode = !inCode; continue; }
    if (inCode) continue;
    const m = l.match(/^(#{1,4})\s+(.+?)\s*$/);
    if (m) toc.push({ level: m[1].length, text: stripMd(m[2]), anchor: 's-' + (toc.length + 1) });
  }
  return toc;
}

/* ---------------- 资产构建 ---------------- */
const assets = [];
const documents = [];

function addTextAsset(file, kind, role, opts = {}) {
  const abs = path.join(ROOT, file);
  if (!fs.existsSync(abs)) return null;
  const buf = fs.readFileSync(abs);
  const text = buf.toString('utf8');
  const stat = fs.statSync(abs);
  const id = idFor(file, text);
  const title = firstHeading(text) || opts.title || path.basename(file, path.extname(file));
  const summary = opts.summary || firstParagraph(text) || `${KIND_LABEL[kind] || kind} · ${path.basename(file)}`;
  const fullText = opts.fullText !== false;
  let blocks = []; let toc = [];
  if (fullText) {
    blocks = parseBlocks(text);
    toc = blocks.filter(b => b.type === 'heading' && b.level >= 2 && b.level <= 4)
      .map(b => ({ level: b.level, text: b.text, anchor: b.anchor }));
  } else {
    toc = parseOutline(text);
  }
  const stats = {
    chars: text.length,
    sections: toc.length,
    tables: blocks.filter(b => b.type === 'table').length,
    codeBlocks: blocks.filter(b => b.type === 'code').length
  };
  const asset = {
    id, kind, role,
    title, summary,
    date: dateFor(file, stat),
    tags: tagsFor(file, title, text, kind),
    source: { path: file, format: path.extname(file).slice(1).toLowerCase(), bytes: buf.length, sha256: sha256(buf), mtime: stat.mtime.toISOString() },
    app: { available: true, fullText, document: `documents/${id}.json`, raw: `raw/${id}.md`, openUrl: null },
    stats,
    related: { codes: codesFor(text), projects: projectsFor(text) }
  };
  assets.push(asset);
  const doc = { schemaVersion: SCHEMA_VERSION, id, meta: { title, kind, role, date: asset.date, tags: asset.tags, source: asset.source, summary }, toc, blocks };
  documents.push({ id, doc });
  ensureDir(path.join(OUT, 'raw'));
  fs.writeFileSync(path.join(OUT, 'raw', `${id}.md`), text, 'utf8');
  return asset;
}
function addHtmlAsset(file, kind, role, appUrl = null) {
  const abs = path.join(ROOT, file);
  if (!fs.existsSync(abs)) return null;
  const buf = fs.readFileSync(abs); const html = buf.toString('utf8');
  const stat = fs.statSync(abs);
  const id = idFor(file, html);
  const tm = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  const hm = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
  const dm = html.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']*)["']/i);
  const title = stripMd((tm && tm[1]) || (hm && hm[1]) || path.basename(file, '.html')).slice(0, 120);
  const summary = stripMd((dm && dm[1]) || '').slice(0, 180) || `${KIND_LABEL[kind] || kind} · 单文件 HTML`;
  const h2 = (html.match(/<h2\b/gi) || []).length;
  const asset = {
    id, kind, role, title, summary,
    date: dateFor(file, stat),
    tags: tagsFor(file, title, html.slice(0, 6000), kind),
    source: { path: file, format: 'html', bytes: buf.length, sha256: sha256(buf), mtime: stat.mtime.toISOString() },
    app: { available: Boolean(appUrl), fullText: false, document: null, raw: null, openUrl: appUrl },
    stats: { chars: html.length, sections: h2, tables: (html.match(/<table\b/gi) || []).length, codeBlocks: (html.match(/<pre\b/gi) || []).length },
    related: { codes: codesFor(html.slice(0, 200000)), projects: projectsFor(html.slice(0, 200000)) }
  };
  if (!appUrl) asset.app.note = '研究展示/ 下的单文件；应用未打包该文件，阅读器仅展示元数据。';
  assets.push(asset);
  return asset;
}
function addDataset(file, id, title, summary, role, extra = {}) {
  const abs = path.join(ROOT, file);
  if (!fs.existsSync(abs)) return null;
  const buf = fs.readFileSync(abs); const stat = fs.statSync(abs);
  const asset = {
    id, kind: 'dataset', role, title, summary,
    date: dateFor(file, stat),
    tags: [...(extra.tags || [])],
    source: { path: file, format: path.extname(file).slice(1).toLowerCase(), bytes: buf.length, sha256: sha256(buf), mtime: stat.mtime.toISOString() },
    app: { available: false, fullText: false, document: null, raw: null, openUrl: null, note: extra.note || '由应用现有数据链路读取（research-projects-data.js / API）' },
    stats: { chars: buf.length, sections: 0, tables: 0, codeBlocks: 0 },
    related: { codes: extra.codes || [], projects: [] },
    dataset: extra.dataset || {}
  };
  assets.push(asset);
  return asset;
}

function addDatasetDir(dir, id, title, summary, role, extra = {}) {
  const abs = path.join(ROOT, dir);
  if (!fs.existsSync(abs) || !fs.statSync(abs).isDirectory()) return null;
  let bytes = 0, count = 0; const names = [];
  for (const f of fs.readdirSync(abs)) {
    const p = path.join(abs, f);
    if (!fs.statSync(p).isFile()) continue;
    const s = fs.statSync(p).size; bytes += s; count++; names.push(`${f}:${s}`);
  }
  const asset = {
    id, kind: 'dataset', role, title, summary,
    date: GENERATED_AT.slice(0, 10),
    tags: [...(extra.tags || [])],
    source: { path: dir, format: 'dir', bytes, sha256: sha256(names.sort().join('|')), mtime: '' },
    app: { available: false, fullText: false, document: null, raw: null, openUrl: null, note: extra.note || '构建期数据源，不直接展示。' },
    stats: { chars: bytes, sections: 0, tables: 0, codeBlocks: 0 },
    related: { codes: extra.codes || [], projects: [] },
    dataset: { ...(extra.dataset || {}), files: count }
  };
  assets.push(asset);
  return asset;
}

/* ---------------- 枚举与分类 ---------------- */
function filesIn(dir, re) {
  const abs = path.join(ROOT, dir);
  if (!fs.existsSync(abs)) return [];
  return fs.readdirSync(abs).filter(f => re.test(f) && fs.statSync(path.join(abs, f)).isFile()).sort()
    .map(f => path.join(dir, f).split(path.sep).join('/'));
}

// 主题研究 + 总集成
for (const f of filesIn('归档', /^主题研究_.+\.md$/)) addTextAsset(f, 'theme', 'display', { fullText: true });
addTextAsset('归档/研究成果总集成_2026-12-14.md', 'theme', 'display', { fullText: true });
// 工作底稿 / 历史 / 说明
addTextAsset('归档/_wave3_themes.md', 'working', 'working', { fullText: false });
addTextAsset('归档/_历史体检结论_2026-11-20.md', 'legacy', 'legacy', { fullText: false });
addTextAsset('归档/_历史体检结论_按当前分组口径重归_2026-11-27.md', 'legacy', 'legacy', { fullText: false });
addTextAsset('归档/_归档说明.md', 'guide', 'guide', { fullText: false });
// 专项报告
for (const f of filesIn('归档/项目研究库/reports', /\.md$/)) addTextAsset(f, 'report', 'display', { fullText: true });
addTextAsset('归档/Agent工程化研究-最终版.md', 'report', 'display', { fullText: true, summary: AGENT_ENGINEERING_SUMMARY });
// 方向文档（大纲）
for (const f of filesIn('知识库', /^能力方向_[A-M]_.+\.md$/)) addTextAsset(f, 'direction', 'display', { fullText: false });
// 索引（大纲）
addTextAsset('知识库/总导航_README.md', 'index', 'display', { fullText: false });
addTextAsset('知识库/按约束索引.md', 'index', 'display', { fullText: false });
// 研究展示 HTML（应用未打包，仅元数据）
for (const f of filesIn('研究展示', /\.html$/)) {
  if (ROOT_TO_APP[f]) continue;
  const kind = /工程研究手册/.test(f) ? 'handbook' : 'atlas';
  addHtmlAsset(f, kind, 'display', null);
}
// 应用内研究分册（可打开）
for (const f of filesIn('管理平台/public/research', /\.html$/)) {
  if (f.includes('研究文库') || f.includes('研究缺口')) continue;
  const asset = addHtmlAsset(f, 'html', 'display', '/research/' + encodeURIComponent(path.basename(f)));
  if (asset && APP_TO_ROOT[f]) asset.source.original = APP_TO_ROOT[f];
}

// 数据集
const dbPath = '归档/项目研究库/research_db.json';
if (fs.existsSync(path.join(ROOT, dbPath))) {
  const db = JSON.parse(readText(path.join(ROOT, dbPath)));
  addDataset(dbPath, 'dataset-research-db', '项目研究库（research_db.json）',
    `研究档案权威库 v${db.meta?.dbVersion ?? '?'}：${db.meta?.counts?.repos ?? 0} 仓库 + ${db.meta?.counts?.showcase ?? 0} 方案 = ${db.meta?.depthStats?.total ?? 0} 条档案。`,
    'canonical', {
      tags: ['研究库', '档案', 'SQLite/JSON'],
      dataset: { kind: 'research-db', dbVersion: db.meta?.dbVersion, counts: db.meta?.counts, depth: db.meta?.depthStats, updatedAt: db.meta?.updatedAt },
      note: '应用通过 research-projects-data.js 读取；服务端通过 /api/research/search 检索。'
    });
}
const ragPath = '归档/项目研究库/rag_index.json';
if (fs.existsSync(path.join(ROOT, ragPath))) {
  const rg = JSON.parse(readText(path.join(ROOT, ragPath)));
  addDataset(ragPath, 'dataset-rag-index', '本地 RAG 索引（rag_index.json）',
    `BM25 检索索引：${(rg.chunks || []).length} 片段（doc ${rg.counts?.doc ?? 0} / project ${rg.counts?.project ?? 0} / spec ${rg.counts?.spec ?? 0}）。`,
    'derived', {
      tags: ['检索', 'BM25', 'RAG'],
      dataset: { kind: 'rag-index', chunks: (rg.chunks || []).length, counts: rg.counts, builtAt: rg.builtAt },
      note: '服务端复制到 data/research/rag_index.json 后由 /api/research/search 使用。'
    });
}
const dumpPath = '归档/_projects_dump.json';
if (fs.existsSync(path.join(ROOT, dumpPath))) {
  const rows = JSON.parse(readText(path.join(ROOT, dumpPath)));
  addDataset(dumpPath, 'dataset-projects-dump', '项目索引快照（_projects_dump.json）',
    `12 方向项目索引：${Array.isArray(rows) ? rows.length : 0} 条；供方向文档生成器与研究库重建使用。`,
    'canonical', { tags: ['项目索引', '生成器'], dataset: { kind: 'projects-dump', rows: Array.isArray(rows) ? rows.length : 0 } });
}
const envPath = '归档/_env_final.json';
if (fs.existsSync(path.join(ROOT, envPath))) {
  const rows = JSON.parse(readText(path.join(ROOT, envPath)));
  addDataset(envPath, 'dataset-env-final', '运行环境快照（_env_final.json）',
    `项目运行环境与依赖数据：${Array.isArray(rows) ? rows.length : 0} 条。`,
    'canonical', { tags: ['环境', '依赖'], dataset: { kind: 'env', rows: Array.isArray(rows) ? rows.length : 0 } });
}
const specFiles = filesIn('归档/_research11', /^spec_.+\.json$/);
if (specFiles.length) {
  let entries = 0;
  for (const f of specFiles) {
    try { const d = JSON.parse(readText(path.join(ROOT, f))); entries += Array.isArray(d.entries) ? d.entries.length : 0; } catch (_) {}
  }
  addDatasetDir('归档/_research11', 'dataset-research-specs', '研究方案包（_research11/spec_*.json）',
    `方案规格文件 ${specFiles.length} 个，条目 ${entries} 条；供研究库构建与方案档案使用。`,
    'canonical', { tags: ['方案', '规格'], dataset: { kind: 'specs', entries } });
}
const revPath = '归档/项目研究库/revisions.jsonl';
if (fs.existsSync(path.join(ROOT, revPath))) {
  const lines = readText(path.join(ROOT, revPath)).split('\n').filter(Boolean).length;
  addDataset(revPath, 'dataset-revisions', '研究库变更留痕（revisions.jsonl）',
    `追加式变更记录：${lines} 条。`, 'canonical', { tags: ['审计', '变更'], dataset: { kind: 'revisions', lines } });
}

// 候选队列（聚合）
const inboxDir = path.join(ROOT, '归档', '项目研究库', 'inbox');
if (fs.existsSync(inboxDir)) {
  let count = 0, bytes = 0;
  const stack = [inboxDir];
  while (stack.length) {
    const d = stack.pop();
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      const p = path.join(d, e.name);
      if (e.isDirectory()) stack.push(p);
      else if (e.isFile()) { count++; bytes += fs.statSync(p).size; }
    }
  }
  assets.push({
    id: 'inbox-candidates', kind: 'inbox', role: 'working',
    title: '研究候选与待分类队列', summary: `inbox 下 ${count} 个文件（${(bytes / 1048576).toFixed(1)} MB）：候选、RAG 提示词、批量批次与修复记录；不进入展示，按需归档。`,
    date: GENERATED_AT.slice(0, 10), tags: ['候选', '待分类', '工作区'],
    source: { path: '归档/项目研究库/inbox', format: 'mixed', bytes, sha256: sha256('inbox|' + count + '|' + bytes), mtime: '' },
    app: { available: false, fullText: false, document: null, raw: null, openUrl: null, note: '工作队列，不直接展示；经审核后进入研究库或删除。' },
    stats: { chars: bytes, sections: 0, tables: 0, codeBlocks: 0 },
    related: { codes: [], projects: [] },
    dataset: { kind: 'inbox', files: count, bytes }
  });
}

/* ---------------- 写出 ---------------- */
ensureDir(OUT);
for (const { id, doc } of documents) writeJson(path.join(OUT, 'documents', `${id}.json`), doc);

const byKind = {};
for (const a of assets) byKind[a.kind] = (byKind[a.kind] || 0) + 1;
const catalog = {
  schemaVersion: SCHEMA_VERSION,
  libraryVersion: LIBRARY_VERSION,
  generatedAt: GENERATED_AT,
  counts: { total: assets.length, byKind, fullText: documents.filter(d => d.doc.blocks.length).length, documents: documents.length },
  assets: assets.sort((a, b) => (a.kind === b.kind ? a.date < b.date ? 1 : -1 : a.kind.localeCompare(b.kind)))
};
writeJson(path.join(OUT, 'catalog.json'), catalog);

const reports = assets.filter(a => a.kind === 'report').map(a => ({
  id: a.id, title: a.title, date: a.date, summary: a.summary,
  sourcePath: a.source.path, bytes: a.source.bytes, document: a.app.document
}));
writeJson(path.join(OUT, 'reports', 'index.json'), { schemaVersion: SCHEMA_VERSION, count: reports.length, items: reports });

/* ---------------- 研究缺口看板（深度 / benchmarks / 方向覆盖） ---------------- */
const gapsDbPath = '归档/项目研究库/research_db.json';
if (fs.existsSync(path.join(ROOT, gapsDbPath))) {
  const db = JSON.parse(readText(path.join(ROOT, gapsDbPath)));
  const all = [...Object.values(db.repos || {}), ...Object.values(db.showcase || {})];
  const hasBench = (r) => Boolean(r.analysis && r.analysis.benchmarks);
  const byDir = {};
  const codeCount = {};
  let withB = 0, missing = 0, scoreSum = 0;
  for (const r of all) {
    const m = r.repoMeta || {};
    const d = m.dir || r.domain || '?';
    const s = (r.depth && r.depth.score) || 0;
    byDir[d] = byDir[d] || { total: 0, missing: 0, scoreSum: 0 };
    byDir[d].total++; byDir[d].scoreSum += s; scoreSum += s;
    if (hasBench(r)) withB++; else { missing++; byDir[d].missing++; }
    for (const c of (m.codes || [])) codeCount[c] = (codeCount[c] || 0) + 1;
  }
  const nextTargets = all
    .filter(r => !hasBench(r))
    .map(r => ({
      id: r.id, name: r.name || r.id,
      dir: (r.repoMeta || {}).dir || r.domain || '?',
      score: (r.depth || {}).score || 0,
      stars: (((r.repoMeta || {}).stars || {}).fresh) || (((r.repoMeta || {}).stars || {}).recorded) || 0
    }))
    .sort((a, b) => b.stars - a.stars || a.score - b.score)
    .slice(0, 30);
  const gaps = {
    schemaVersion: SCHEMA_VERSION,
    generatedAt: GENERATED_AT,
    source: gapsDbPath,
    dbVersion: (db.meta || {}).dbVersion ?? null,
    totals: {
      records: all.length,
      repos: Object.keys(db.repos || {}).length,
      showcase: Object.keys(db.showcase || {}).length,
      withBenchmarks: withB,
      missingBenchmarks: missing,
      avgScore: all.length ? +(scoreSum / all.length).toFixed(1) : 0,
      evidence: (db.meta && db.meta.quality && db.meta.quality.evidence) || null
    },
    byDirection: Object.entries(byDir).map(([d, v]) => ({
      dir: d, total: v.total, missingBenchmarks: v.missing,
      missingPct: v.total ? +((v.missing * 100) / v.total).toFixed(1) : 0,
      avgScore: v.total ? +(v.scoreSum / v.total).toFixed(1) : 0
    })).sort((a, b) => a.dir.localeCompare(b.dir)),
    weakestCodes: Object.entries(codeCount).map(([code, count]) => ({ code, count }))
      .sort((a, b) => a.count - b.count || a.code.localeCompare(b.code)).slice(0, 12),
    nextTargets
  };
  writeJson(path.join(OUT, 'gaps.json'), gaps);
}

const manifest = {
  schemaVersion: SCHEMA_VERSION,
  libraryVersion: LIBRARY_VERSION,
  generatedAt: GENERATED_AT,
  generator: '管理平台/scripts/build-research-library.mjs',
  app: 'ai-oss-console',
  counts: catalog.counts,
  sources: {
    theme: '归档/主题研究_*.md + 归档/研究成果总集成_2026-12-14.md',
    reports: '归档/项目研究库/reports/*.md',
    directions: '知识库/能力方向_[A-M]_*.md（大纲）',
    indexes: '知识库/总导航_README.md / 知识库/按约束索引.md（大纲）',
    html: '研究展示/*.html + 管理平台/public/research/*.html',
    datasets: 'research_db.json / rag_index.json / _projects_dump.json / _env_final.json / _research11 / revisions.jsonl'
  },
  excluded: {
    note: '历史构建、测试沙箱、快照与外部分支不进入应用数据层；源文件保留在归档目录。',
    patterns: ['归档/_桌面收束_*', '归档/rdb*', '归档/_快照_*', '归档/_breadth_snapshot_*', '归档/_builds_*', '归档/_qa_*', '归档/_backup_*', '归档/_历史中间产物_*', '归档/*.bak*', '管理平台/dist*'],
    inventory: { files: 373871, bytes: 58925400000, measuredAt: '2026-12-18', scope: '仓库内除 node_modules/.git 外的全部文件' }
  },
  hashes: { catalog: sha256(fs.readFileSync(path.join(OUT, 'catalog.json'))) }
};
writeJson(path.join(OUT, 'manifest.json'), manifest);

console.log(`[library] ${assets.length} assets · ${documents.length} documents · ${reports.length} reports`);
console.log(`[library] byKind ${JSON.stringify(byKind)}`);
console.log(`[library] output ${rel(OUT)}`);
