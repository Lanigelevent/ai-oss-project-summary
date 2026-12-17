'use strict';
import { $, $$, esc } from '../core/dom.js';
import { downloadFile } from './backups.js';
import { S } from '../core/state.js';
import { api, toast, fmtTime } from '../core/api.js';
import { researchState, mapView, saveResearchPrefs, renderMindmap, applyMapTransform, fitMap, zoomMap, selectDomain, renderDomainDetail, renderPicks } from './research.js';
import { openModal, closeModal } from '../core/ui.js';

// ============ 项目研究档案库（数据由 归档/research_db.py 生成并校验同步） ============
const ANALYSIS_LABELS = [
  ['positioning', '定位'], ['problem', '解决的问题'], ['mechanism', '机制 / 架构'],
  ['capabilities', '关键能力'], ['scenarios', '典型场景'], ['constraints', '约束与风险'],
  ['tradeoffs', '取舍与注意'], ['benchmarks', '评测与数据口径'], ['adoption', '落地与生态'], ['outlook', '演进与待验证']
];
const GAP_LABELS = Object.assign({}, Object.fromEntries(ANALYSIS_LABELS), { evidence: '证据链', relations: '关联关系' });
const REL_LABELS = {
  repo: '代表仓库', showcase: '代表方案', related: '相关', alternative: '替代 / 竞品',
  complement: '互补', 'depends-on': '依赖', extends: '扩展', replaces: '继任 / 替代',
  'benchmark-of': '评测对象', 'same-lineage': '同代际演进', 'same-domain': '同领域'
};
const SHOWCASE_TYPE_LABELS = {
  technique: '技术 / 方案', agent: 'Agent 系统', benchmark: '评测基准', protocol: '协议',
  governance: '安全治理', runtime: '运行时', interface: '界面与动作', harness: 'Harness', memory: '记忆', system: '系统'
};
const EVIDENCE_LABELS = {
  readme: 'README', file: '文件级证据', registry: '包注册表', api: 'API', doc: '研究文档',
  paper: '论文', benchmark: '评测', dataset: '数据集', repo: '仓库', other: '其他'
};
const atlasState = { q: '', kind: 'all', depth: '', domain: '', limit: 36, dbDigest: '', showcaseDigest: '', index: null, showcaseMap: null, searchTimer: null };

function projDb() {
  const D = window.RESEARCH_PROJECTS_DB;
  return D && D.meta && D.showcase && D.repos ? D : null;
}
// 研究库数据按需加载：首次需要时注入 <script>，后续复用同一 Promise；首屏不解析 11 MB 数据
let researchDbPromise = null;
function ensureResearchDb() {
  if (projDb()) return Promise.resolve(window.RESEARCH_PROJECTS_DB);
  if (researchDbPromise) return researchDbPromise;
  researchDbPromise = new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = '/research-projects-data.js';
    s.async = true;
    s.onload = () => { researchDbPromise = null; if (projDb()) resolve(window.RESEARCH_PROJECTS_DB); else reject(new Error('研究库数据格式异常')); };
    s.onerror = () => { researchDbPromise = null; if (s.parentNode) s.parentNode.removeChild(s); reject(new Error('脚本加载失败')); };
    document.head.appendChild(s);
  });
  return researchDbPromise;
}
function renderAtlasLoading() {
  const box = $('#atlasList'); if (!box) return;
  box.innerHTML = '<div class="empty"><div class="e-ico">◌</div><div class="e-text">研究库数据加载中…</div></div>';
  const metaEl = $('#atlasMeta'); if (metaEl) metaEl.textContent = '研究库数据加载中…';
  const statsEl = $('#atlasStats'); if (statsEl) statsEl.innerHTML = '';
  const countEl = $('#atlasCount'); if (countEl) countEl.textContent = '';
  const moreEl = $('#atlasMore'); if (moreEl) moreEl.hidden = true;
}
function safeHref(u) {
  const s = String(u || '');
  return /^https?:\/\//i.test(s) ? s : '';
}
// 轻量映射：仅 84 条方案键，供导图/详情卡片生成链接；不触发 1986 条完整档案索引。
function ensureShowcaseMap(D) {
  if (atlasState.showcaseMap && atlasState.showcaseDigest === D.meta.digest) return atlasState.showcaseMap;
  const smap = new Map();
  for (const [id, rec] of Object.entries(D.showcase || {})) {
    smap.set(String(rec.domain) + '\u0000' + String(rec.name), id);
  }
  atlasState.showcaseMap = smap;
  atlasState.showcaseDigest = D.meta.digest;
  return smap;
}
function ensureAtlasIndex() {
  const D = projDb(); if (!D) return null;
  if (atlasState.index && atlasState.dbDigest === D.meta.digest) return atlasState.index;
  const arr = [];
  const smap = ensureShowcaseMap(D);
  for (const [id, rec] of Object.entries(D.showcase || {})) {
    const text = [id, rec.name, rec.domain, rec.familyName, rec.type, rec.summary, (rec.tags || []).join(' '),
      Object.values(rec.analysis || {}).map(v => Array.isArray(v) ? v.join(' ') : v).join(' '),
      (rec.evidence || []).map(e => [e.note, e.quote].filter(Boolean).join(' ')).join(' ')].join(' ').toLowerCase();
    arr.push({ id, kind: 'showcase', rec, text, domain: rec.domain || '', level: (rec.depth || {}).level || 1, dir: '' });
  }
  for (const [id, rec] of Object.entries(D.repos || {})) {
    const rm = rec.repoMeta || {};
    const text = [id, rec.name, rm.repo, rm.key, rm.dir, rm.dest, rm.language, rm.license, (rm.codes || []).join(' '),
      (rm.topics || []).join(' '), rec.summary, (rec.tags || []).join(' '),
      Object.values(rec.analysis || {}).map(v => Array.isArray(v) ? v.join(' ') : v).join(' ')].join(' ').toLowerCase();
    arr.push({ id, kind: 'repo', rec, text, domain: rm.dir || '', level: (rec.depth || {}).level || 1, dir: rm.dir || '' });
  }
  arr.sort((a, b) => (a.kind === b.kind ? 0 : a.kind === 'showcase' ? -1 : 1)
    || (((b.rec.depth || {}).score || 0) - ((a.rec.depth || {}).score || 0))
    || String(a.rec.name).localeCompare(String(b.rec.name), 'zh-CN'));
  atlasState.index = arr; atlasState.showcaseMap = smap; atlasState.dbDigest = D.meta.digest;
  return arr;
}
function showcaseKeyOf(domain, name) {
  const D = projDb(); if (!D) return '';
  return ensureShowcaseMap(D).get(String(domain) + '\u0000' + String(name)) || '';
}
function depthBadge(d) {
  if (!d) return '';
  const lv = Math.min(4, Math.max(1, Number(d.level) || 1));
  return `<span class="depth-badge lv${lv}" title="研究深度评分 ${Number(d.score) || 0}/100">L${lv} ${esc(d.label || '')} · ${Number(d.score) || 0}</span>`;
}
function analysisFilled(rec) {
  return Object.values(rec.analysis || {}).filter(v => Array.isArray(v) ? v.length > 0 : String(v || '').trim().length > 0).length;
}

function renderProjectCard(R) {
  const box = $('#projectCard'); if (!box) return;
  const D = projDb();
  const sid = researchState.selectedProject;
  const rec = D && sid ? D.showcase[sid] : null;
  if (!rec || rec.domain !== researchState.selected) { box.hidden = true; box.innerHTML = ''; return; }
  const dm = (R.domains || []).find(x => x.d === rec.domain) || {};
  const a = rec.analysis || {};
  box.hidden = false;
  box.innerHTML = `
    <div class="panel-head pc-head">
      <h3><svg class="h-ico"><use href="#i-file"/></svg>项目档案</h3>
      <button type="button" class="btn tiny ghost" id="pcOpen" title="打开完整研究档案"><span>完整档案</span><svg><use href="#i-arrow-right"/></svg></button>
    </div>
    <div class="pc-title-row"><div class="pc-name">${esc(rec.name)}</div>${depthBadge(rec.depth)}</div>
    <div class="pc-sub">${esc(rec.domain)} · ${esc(dm.name || '')} · ${esc(SHOWCASE_TYPE_LABELS[rec.type] || rec.type || '')} · 更新 ${rec.updatedAt ? fmtTime(rec.updatedAt) : '—'}</div>
    <p class="pc-sum">${esc(String(rec.summary || '').slice(0, 220))}</p>
    ${a.mechanism ? `<div class="pc-block"><b>机制</b><span>${esc(a.mechanism.slice(0, 150))}${a.mechanism.length > 150 ? '…' : ''}</span></div>` : ''}
    ${(a.constraints || []).length ? `<div class="pc-block"><b>约束</b><span>${esc(a.constraints.slice(0, 2).join('；').slice(0, 150))}</span></div>` : ''}
    <div class="pc-meta"><span>分析 ${analysisFilled(rec)}/10</span><span>证据 ${(rec.evidence || []).length}</span><span>关联 ${(rec.relations || []).length}</span><span>深度分 ${(rec.depth || {}).score ?? '—'}</span></div>`;
  $('#pcOpen')?.addEventListener('click', () => openDossierModal(rec.id));
}

function populateAtlasDomainOptions(R, D, idx) {
  const sel = $('#atlasDomain'); if (!sel) return;
  const key = D.meta.digest + '|' + (R.meta.updated || '');
  if (sel.dataset.domKey === key) return;
  const cur = sel.value || atlasState.domain;
  const rOpts = (R.domains || []).map(d => `<option value="s:${esc(d.d)}">${esc(d.d)} · ${esc(d.name)}（方案）</option>`).join('');
  const dirs = {};
  for (const x of idx) {
    if (x.kind === 'repo') {
      const rm = x.rec.repoMeta || {};
      if (rm.dir) dirs[rm.dir] = rm.dest || rm.dir;
    }
  }
  const cOpts = Object.keys(dirs).sort().map(k => `<option value="r:${esc(k)}">${esc(dirs[k])}（仓库）</option>`).join('');
  sel.innerHTML = `<option value="">全部分类</option><optgroup label="研究方案 · 统一主题域">${rOpts}</optgroup><optgroup label="项目仓库 · 能力方向">${cOpts}</optgroup>`;
  if ([...sel.options].some(o => o.value === cur)) sel.value = cur; else { sel.value = ''; atlasState.domain = ''; }
  sel.dataset.domKey = key;
}

function atlasCardHtml(x, R) {
  const r = x.rec; const d = r.depth || {};
  const tags = (r.tags || []).slice(0, 4).map(t => `<span class="ac-tag">${esc(t)}</span>`).join('');
  let sub = '';
  if (x.kind === 'showcase') {
    const dm = (R.domains || []).find(q => q.d === r.domain) || {};
    sub = `${r.domain} · ${dm.name || r.familyName || ''}`;
  } else {
    const rm = r.repoMeta || {};
    sub = `${rm.dir || ''} · ${rm.repo || rm.key || ''}`;
  }
  const footTail = x.kind === 'repo' && r.repoMeta && r.repoMeta.language
    ? esc(r.repoMeta.language) + (r.repoMeta.license ? ' · ' + esc(r.repoMeta.license) : '')
    : (r.updatedAt ? '更新 ' + fmtTime(r.updatedAt) : '');
  return `<button type="button" class="atlas-card k-${x.kind}" data-proj="${esc(x.id)}" title="查看完整研究档案">
    <div class="ac-top"><span class="ac-kind k-${x.kind}">${x.kind === 'showcase' ? '研究方案' : '项目仓库'}</span><span class="ac-dom">${esc(sub)}</span>${depthBadge(d)}</div>
    <div class="ac-name">${esc(r.name)}</div>
    <div class="ac-sum">${esc(String(r.summary || '').slice(0, 150))}</div>
    <div class="ac-tags">${tags}</div>
    <div class="ac-foot"><span>分析 ${analysisFilled(r)}/10</span><span>证据 ${(r.evidence || []).length}</span><span>关联 ${(r.relations || []).length}</span><span>${footTail}</span></div>
  </button>`;
}

function renderAtlas(R, ql = '') {
  const box = $('#atlasList'); if (!box) return;
  const D = projDb();
  const metaEl = $('#atlasMeta'), statsEl = $('#atlasStats'), countEl = $('#atlasCount'), moreEl = $('#atlasMore');
  if (!D) {
    if (metaEl) metaEl.textContent = '研究库数据未加载（缺少 public/research-projects-data.js）';
    if (statsEl) statsEl.innerHTML = '';
    if (countEl) countEl.textContent = '';
    if (moreEl) moreEl.innerHTML = '';
    box.innerHTML = '<div class="empty"><div class="e-ico">▤</div><div class="e-text">尚未同步项目研究库数据。<br>请运行 <code>python 归档/research_db.py init</code> 生成并同步到界面。</div></div>';
    return;
  }
  if (!R) return;
  const idx = ensureAtlasIndex();
  populateAtlasDomainOptions(R, D, idx);
  const meta = D.meta || {};
  const atlasQ = String(atlasState.q || '').trim().toLowerCase();
  const heroQ = String(ql || '').trim().toLowerCase();
  const q = atlasQ || heroQ;
  const kind = atlasState.kind || 'all';
  const depth = atlasState.depth || '';
  const dom = atlasState.domain || '';
  const matched = idx.filter(x => {
    if (kind !== 'all' && x.kind !== kind) return false;
    if (depth === 'low') { if (Number(x.level) > 2) return false; }
    else if (depth && String(x.level) !== String(depth)) return false;
    if (dom) {
      if (dom.startsWith('s:') && (x.kind !== 'showcase' || x.rec.domain !== dom.slice(2))) return false;
      if (dom.startsWith('r:') && (x.kind !== 'repo' || (x.rec.repoMeta || {}).dir !== dom.slice(2))) return false;
    }
    if (q && !x.text.includes(q)) return false;
    return true;
  });
  const ds = meta.depthStats || { levels: {}, byKind: {}, avgScore: 0 };
  const lm = meta.lastMaintenance || {};
  const dsSum = Object.values(ds.levels || {}).reduce((a, b) => a + Number(b || 0), 0) || 1;
  if (metaEl) {
    metaEl.textContent = `研究库 v${meta.dbVersion} · 方案 ${meta.counts.showcase} + 仓库 ${meta.counts.repos} · 平均深度 ${ds.avgScore} · 更新 ${fmtTime(meta.updatedAt)} · 数据指纹 ${String(meta.digest || '').slice(0, 12)}…（已与界面校验一致）`;
    metaEl.title = `schema v${meta.schemaVersion} · digest ${meta.digest} · 下次深化请运行 python 归档/research_db.py next`;
  }
  if (statsEl) {
    const dist = [[4, 'L4 专家'], [3, 'L3 深入'], [2, 'L2 结构化'], [1, 'L1 基础']].map(([lv, lab]) => {
      const n = Number((ds.levels || {})[String(lv)] || 0);
      const pct = Math.round(n / dsSum * 100);
      return `<div class="depth-row"><span class="dl lv${lv}">${lab}</span><div class="depth-track"><div class="depth-fill lv${lv}" style="width:${pct}%"></div></div><span class="dn">${n} · ${pct}%</span></div>`;
    }).join('');
    const mcls = !lm.at ? '' : (lm.errors ? 'err' : (lm.warnings ? 'warn' : 'ok'));
    const mtext = !lm.at ? '未维护' : (lm.errors ? '有错误' : (lm.warnings ? `通过 · ${lm.warnings} 警告` : '通过'));
    const qual = meta.quality || {};
    const ndCount = Number(qual.nearDuplicatePairs || 0);
    const ndList = Array.isArray(qual.nearDuplicates) ? qual.nearDuplicates : [];
    const ndTip = ndList.length
      ? '；近似重复预览：' + ndList.slice(0, 5).map(p => `${p.a} ≈ ${p.b}（距离 ${p.distance}）`).join('、')
      : '';
    const evq = qual.evidence || {};
    const health = evq.total
      ? `<div class="atlas-health" title="证据链统计来自最近一次维护；深化时可在 next 提示词中优先补 evidence.quote"><span>证据链 <b>${evq.total}</b> 条</span><span>含摘录 <b>${evq.withQuote}</b>（${esc(String(evq.quoteCoveragePct ?? 0))}%）</span><span>无摘录档案 <b>${evq.recordsWithoutQuote ?? 0}</b></span><span>共享引文组 <b>${evq.sharedQuoteGroups ?? 0}</b></span><span>URL ${evq.urlCount ?? 0} · 归档引用 ${evq.archiveRefCount ?? 0}</span></div>`
      : '';
    statsEl.innerHTML = `<div class="atlas-kpis">
      <div class="ak"><div class="k">档案总数</div><div class="v">${idx.length}</div><div class="s">方案 ${meta.counts.showcase} · 仓库 ${meta.counts.repos}</div></div>
      <div class="ak"><div class="k">平均研究深度</div><div class="v">${esc(String(ds.avgScore ?? '—'))}</div><div class="s">满分 100 · L1–L4 四级</div></div>
      <div class="ak"><div class="k">关联关系</div><div class="v">${esc(String(meta.counts.relations || 0))}</div><div class="s">方案↔仓库互链 + 同代际 + 主题关联</div></div>
      <div class="ak" title="${esc('自动修复 ' + (lm.fixed ?? 0) + ' 项' + ndTip)}"><div class="k">最近维护</div><div class="v"><span class="maint-badge ${mcls}">${esc(mtext)}</span></div><div class="s">${lm.at ? fmtTime(lm.at) : '—'} · 自动修复 ${lm.fixed ?? 0} 项 · 近似重复 ${ndCount} 组</div></div>
    </div>
    <div class="depth-dist"><div class="depth-dist-title">研究深度分布</div>${dist}</div>${health}`;
  }
  const shown = matched.slice(0, atlasState.limit);
  if (countEl) countEl.textContent = `匹配 ${matched.length} / ${idx.length} 条` + (q ? ` · 检索「${q}」` : '');
  box.innerHTML = shown.length
    ? shown.map(x => atlasCardHtml(x, R)).join('')
    : `<div class="empty atlas-empty"><div class="e-ico">⌕</div><div class="e-text">没有匹配的研究档案。<br>可调整关键词、类型、深度或分类筛选。</div></div>`;
  if (moreEl) {
    moreEl.innerHTML = matched.length > shown.length
      ? `<button type="button" class="btn ghost sm" id="atlasMoreBtn">加载更多（已显示 ${shown.length} / ${matched.length}）</button>`
      : (matched.length ? `<span class="muted">已显示全部 ${matched.length} 条匹配档案</span>` : '');
  }
  $$('#atlasList .atlas-card').forEach(el => el.addEventListener('click', () => openDossierModal(el.dataset.proj)));
  $('#atlasMoreBtn')?.addEventListener('click', () => {
    atlasState.limit += 48;
    renderAtlas(window.RESEARCH_DATA, (researchState.q || '').trim().toLowerCase());
  });
}

function dossierHtml(rec, D, R) {
  const d = rec.depth || {};
  const isSh = rec.kind === 'showcase';
  let metaLine = '';
  if (isSh) {
    const dm = ((R && R.domains) || []).find(q => q.d === rec.domain) || {};
    metaLine = `${esc(rec.domain)} · ${esc(dm.name || '')} · ${esc(rec.familyName || '')} · 类型 ${esc(SHOWCASE_TYPE_LABELS[rec.type] || rec.type || '')}`;
  } else {
    const rm = rec.repoMeta || {};
    const href = safeHref(rm.url);
    const repoStr = href ? `<a href="${esc(href)}" target="_blank" rel="noopener">${esc(rm.repo || rm.url)}</a>` : esc(rm.repo || rm.key || '—');
    const st = rm.stars || {};
    const star = st.fresh != null ? st.fresh : st.recorded;
    metaLine = `${esc(rm.dir || '')} · ${esc(rm.dest || '')}${rm.section ? ' › ' + esc(String(rm.section).replace(/^#+\s*/, '')) : ''} · ${repoStr}<br>★ ${esc(String(star ?? '—'))} · ${esc(rm.language || '语言未标注')} · 许可 ${esc(rm.license || '未标注')} · 吸收路径 ${esc(rm.absorb || '—')}${rm.archived ? ' · <span class="tag fail">上游已归档</span>' : ''}${(rm.codes || []).length ? ' · 能力码 ' + rm.codes.map(c => `<span class="code-chip">${esc(c)}</span>`).join('') : ''}`;
  }
  const sections = ANALYSIS_LABELS.map(([k, label]) => {
    const v = (rec.analysis || {})[k];
    if (v === undefined || v === null || (Array.isArray(v) && !v.length) || (typeof v === 'string' && !v.trim())) return '';
    const body = Array.isArray(v)
      ? `<ul class="ds-list">${v.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`
      : `<p>${esc(v)}</p>`;
    return `<div class="ds-sec"><div class="ds-sec-h">${esc(label)}</div>${body}</div>`;
  }).join('');
  const evs = (rec.evidence || []).map(e => {
    const href = safeHref(e.source);
    const src = href ? `<a href="${esc(href)}" target="_blank" rel="noopener">${esc(href)}</a>` : `<span class="ds-ev-src">${esc(e.source)}</span>`;
    return `<div class="ds-ev"><div class="ds-ev-top"><span class="ds-ev-type">${esc(EVIDENCE_LABELS[e.type] || e.type)}</span>${src}${e.note ? `<span class="ds-ev-note">${esc(e.note)}</span>` : ''}</div>${e.quote ? `<blockquote>${esc(e.quote)}</blockquote>` : ''}</div>`;
  }).join('');
  // 关联关系按类型分组，便于在档案内快速跳转相关项目
  const relGroups = new Map();
  for (const r of (rec.relations || [])) {
    const t = r.type || 'related';
    if (!relGroups.has(t)) relGroups.set(t, []);
    relGroups.get(t).push(r);
  }
  const rels = [...relGroups.entries()].map(([t, list]) => `<div class="ds-rel-group"><div class="ds-rel-group-h">${esc(REL_LABELS[t] || t)}（${list.length}）</div><div class="ds-rels">${list.map(r => {
    const tgt = (D.repos || {})[r.target] || (D.showcase || {})[r.target];
    const nm = tgt ? tgt.name : r.target;
    return `<button type="button" class="ds-rel" data-target="${esc(r.target)}"><span class="ds-rel-name">${esc(nm)}</span>${r.note ? `<span class="ds-rel-note">${esc(r.note)}</span>` : ''}</button>`;
  }).join('')}</div></div>`).join('');
  const dims = d.dimensions || {};
  const dimRows = [['identity', '身份信息', 20], ['analysis', '内容分析', 45], ['evidence', '证据链', 25], ['relations', '关联关系', 10]].map(([k, lab, max]) => {
    const v = Number(dims[k] || 0);
    const pct = Math.min(100, Math.round(v / max * 100));
    return `<div class="ds-dim"><span>${lab}</span><div class="ds-dim-track"><div class="ds-dim-fill" style="width:${pct}%"></div></div><b>${v}/${max}</b></div>`;
  }).join('');
  const gaps = (d.gaps || []).map(g => `<span class="ds-gap">${esc(GAP_LABELS[g] || g)}</span>`).join('');
  const env = rec.repoMeta && rec.repoMeta.env ? rec.repoMeta.env : null;
  let envHtml = '';
  if (env) {
    const rows = [];
    if (env.toolchain) rows.push(['工具链', env.toolchain]);
    if (env.version) rows.push(['版本要求', env.version]);
    if ((env.platform || []).length) rows.push(['平台', env.platform.join(' / ')]);
    if (env.depsCount) rows.push(['依赖清单', `${env.depsCount} 项（归档取证）`]);
    if (env.deployCount) rows.push(['部署证据', `${env.deployCount} 条（README/配置）`]);
    if (env.versionFloor && Object.keys(env.versionFloor).length) rows.push(['运行环境下限', Object.entries(env.versionFloor).map(([k, v]) => k + ' ' + v).join(' · ')]);
    if (rows.length) envHtml = `<div class="ds-sec"><div class="ds-sec-h">运行环境证据</div><div class="ds-env">${rows.map(([k, v]) => `<div class="ds-env-row"><span>${esc(k)}</span><b>${esc(v)}</b></div>`).join('')}</div></div>`;
  }
  return `<div class="ds-top">
      <div class="ds-title-row"><span class="ac-kind k-${rec.kind}">${isSh ? '研究方案' : '项目仓库'}</span><h3>${esc(rec.name)}</h3>${depthBadge(d)}</div>
      <div class="ds-meta-line">${metaLine}</div>
      <p class="ds-summary">${esc(rec.summary || '')}</p>
      <div class="ds-idline">ID <code>${esc(rec.id)}</code> · 修订 r${esc(String(rec.revision || 1))} · 更新 ${esc(rec.updatedAt ? fmtTime(rec.updatedAt) : '—')}${rec.lastBatchId ? ` · 批次 ${esc(rec.lastBatchId)}` : ''}</div>
    </div>
    <div class="ds-depth"><div class="ds-depth-head"><b>研究深度 L${esc(String(d.level ?? 1))} ${esc(d.label || '')} · ${esc(String(d.score ?? 0))}/100</b><span class="ds-gaps">${gaps ? '待补缺口：' + gaps : '无深度缺口'}</span></div><div class="ds-dims">${dimRows}</div></div>
    ${sections}
    ${evs ? `<div class="ds-sec"><div class="ds-sec-h">证据链（${(rec.evidence || []).length}）</div><div class="ds-evs">${evs}</div></div>` : ''}
    ${rels ? `<div class="ds-sec"><div class="ds-sec-h">关联关系（${(rec.relations || []).length}）</div><div class="ds-rels">${rels}</div></div>` : ''}
    ${envHtml}`;
}

async function openDossierModal(id) {
  let D = projDb();
  if (!D) {
    try { await ensureResearchDb(); } catch (e) { toast('研究库数据加载失败：' + e.message, 'error'); return; }
    D = projDb();
  }
  if (!D) return;
  const rec = (D.showcase || {})[id] || (D.repos || {})[id];
  if (!rec) { toast('未找到研究档案：' + id, 'error'); return; }
  const R = window.RESEARCH_DATA;
  openModal('项目档案 · ' + rec.name, `<div class="dossier">${dossierHtml(rec, D, R)}<div class="ds-evidence-live" id="dsEvidenceLive"></div></div>`, [
    { text: '检索原文片段', cls: 'ghost', fn: () => showDossierEvidence(rec) },
    { text: '导出 Markdown', cls: 'ghost', fn: async () => {
      try {
        const r = await api('/research/export?id=' + encodeURIComponent(rec.id));
        downloadFile(r.markdown, (rec.name || '研究档案').replace(/[\\/:*?"<>|]+/g, '_') + '.md', 'text/markdown;charset=utf-8');
        toast('已导出档案 Markdown', 'success');
      } catch (e) { toast('导出失败：' + e.message, 'error'); }
    } },
    { text: '关闭', cls: 'primary', fn: closeModal }
  ]);
  $('#modal')?.classList.add('wide');
  $('#modalBody .ds-rel').forEach(btn => btn.addEventListener('click', () => openDossierModal(btn.dataset.target)));
}

// 档案内「检索原文片段」：调用 /api/research/search 展示证据片段（与 CLI rag search 同源 BM25）
async function showDossierEvidence(rec) {
  const box = $('#dsEvidenceLive'); if (!box) return;
  box.innerHTML = '<div class="ds-sec-h">检索原文片段</div><div class="ds-hit-empty">检索中…</div>';
  try {
    const r = await api('/research/search?q=' + encodeURIComponent(rec.name || rec.id) + '&top=6');
    const hits = (r && r.hits) || [];
    if (!hits.length) { box.innerHTML = '<div class="ds-sec-h">检索原文片段</div><div class="ds-hit-empty">未在语料中检索到相关片段</div>'; return; }
    box.innerHTML = `<div class="ds-sec-h">检索原文片段（${hits.length}）</div>` + hits.map(h =>
      `<div class="ds-hit"><div class="ds-hit-top"><span class="ds-hit-kind">${esc(h.kind)}</span><span class="ds-hit-src">${esc(h.source)}</span><span class="ds-hit-score">${Number(h.score).toFixed(2)}</span></div><div class="ds-hit-text">${esc(h.text)}</div></div>`).join('');
  } catch (e) {
    box.innerHTML = '<div class="ds-sec-h">检索原文片段</div><div class="ds-hit-empty">检索失败：' + esc(e.message) + '</div>';
  }
}

// 项目档案库筛选 / 检索
$('#atlasSearch')?.addEventListener('input', e => {
  clearTimeout(atlasState.searchTimer);
  atlasState.searchTimer = setTimeout(() => {
    atlasState.q = e.target.value.trim();
    atlasState.limit = 36;
    renderAtlas(window.RESEARCH_DATA, researchState.q.trim().toLowerCase());
  }, 180);
});
$('#atlasSearch')?.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    e.stopPropagation(); e.target.value = '';
    atlasState.q = ''; atlasState.limit = 36;
    renderAtlas(window.RESEARCH_DATA, researchState.q.trim().toLowerCase());
  }
});
$('#atlasKind')?.addEventListener('change', e => {
  atlasState.kind = e.target.value; atlasState.limit = 36;
  renderAtlas(window.RESEARCH_DATA, researchState.q.trim().toLowerCase());
});
$('#atlasDepth')?.addEventListener('change', e => {
  atlasState.depth = e.target.value; atlasState.limit = 36;
  renderAtlas(window.RESEARCH_DATA, researchState.q.trim().toLowerCase());
});
$('#atlasDomain')?.addEventListener('change', e => {
  atlasState.domain = e.target.value; atlasState.limit = 36;
  renderAtlas(window.RESEARCH_DATA, researchState.q.trim().toLowerCase());
});
$('#mindmapNodes')?.addEventListener('click', e => {
  const R = window.RESEARCH_DATA; if (!R) return;
  const ql = researchState.q.trim().toLowerCase();
  const tgl = e.target.closest('.mm-toggle');
  if (tgl) {
    e.stopPropagation();
    const d = tgl.dataset.d;
    if (researchState.expanded.has(d)) researchState.expanded.delete(d); else researchState.expanded.add(d);
    researchState.selected = d;
    researchState.needFit = true;
    renderMindmap(R, ql);
    renderDomainDetail(R);
    return;
  }
  const dom = e.target.closest('.mm-dom');
  if (dom) {
    const d = dom.dataset.d;
    if (researchState.expanded.has(d)) researchState.expanded.delete(d); else researchState.expanded.add(d);
    researchState.selected = d;
    if (researchState.selectedProject) {
      const D = projDb();
      const rec = D && D.showcase ? D.showcase[researchState.selectedProject] : null;
      if (!rec || rec.domain !== d) researchState.selectedProject = null;
    }
    researchState.needFit = true;
    renderMindmap(R, ql);
    renderDomainDetail(R, ql);
    renderProjectCard(R);
    return;
  }
  const item = e.target.closest('.mm-item');
  if (item) {
    researchState.selectedProject = item.dataset.skey || null;
    selectDomain(item.dataset.d, true);
    return;
  }
  const famEl = e.target.closest('.mm-fam');
  if (famEl) {
    const f = (R.families || []).find(x => x.id === famEl.dataset.fam); if (!f) return;
    const allExp = f.domains.every(id => researchState.expanded.has(id));
    f.domains.forEach(id => allExp ? researchState.expanded.delete(id) : researchState.expanded.add(id));
    researchState.needFit = true;
    renderMindmap(R, ql);
    return;
  }
  if (e.target.closest('.mm-root')) { researchState.needFit = true; renderMindmap(R, ql); }
});
$('#mapZoomIn')?.addEventListener('click', () => zoomMap(1.18));
$('#mapZoomOut')?.addEventListener('click', () => zoomMap(0.85));
$('#mapReset')?.addEventListener('click', () => { researchState.needFit = true; fitMap(); });
$('#mapExpandAll')?.addEventListener('click', () => {
  const R = window.RESEARCH_DATA; if (!R) return;
  if (researchState.expanded.size >= R.domains.length) researchState.expanded = new Set();
  else researchState.expanded = new Set(R.domains.map(d => d.d));
  researchState.needFit = true;
  renderMindmap(R, researchState.q.trim().toLowerCase());
  saveResearchPrefs();
});
$('#pickFamilyFilter')?.addEventListener('click', e => {
  const chip = e.target.closest('[data-pf]'); if (!chip) return;
  researchState.pickFamily = chip.dataset.pf;
  renderPicks(window.RESEARCH_DATA, researchState.q.trim().toLowerCase());
});
const mmVp = $('#mindmapViewport');
mmVp?.addEventListener('wheel', e => { e.preventDefault(); zoomMap(e.deltaY < 0 ? 1.12 : 0.89, e.clientX, e.clientY); }, { passive: false });
mmVp?.addEventListener('pointerdown', e => {
  if (e.button !== 0) return;
  if (e.target.closest('.mm-node') || e.target.closest('button')) return;
  S.mapDrag = { x: e.clientX, y: e.clientY, tx: mapView.tx, ty: mapView.ty };
  try { mmVp.setPointerCapture(e.pointerId); } catch (_) {}
  mmVp.classList.add('dragging');
});
mmVp?.addEventListener('pointermove', e => {
  if (!S.mapDrag) return;
  mapView.tx = S.mapDrag.tx + (e.clientX - S.mapDrag.x);
  mapView.ty = S.mapDrag.ty + (e.clientY - S.mapDrag.y);
  applyMapTransform();
});
const endMapDrag = () => { S.mapDrag = null; mmVp?.classList.remove('dragging'); };
mmVp?.addEventListener('pointerup', endMapDrag);
mmVp?.addEventListener('pointercancel', endMapDrag);

export { ANALYSIS_LABELS, GAP_LABELS, REL_LABELS, SHOWCASE_TYPE_LABELS, EVIDENCE_LABELS, atlasState, projDb, researchDbPromise, ensureResearchDb, renderAtlasLoading, safeHref, ensureShowcaseMap, ensureAtlasIndex, showcaseKeyOf, depthBadge, analysisFilled, renderProjectCard, populateAtlasDomainOptions, atlasCardHtml, renderAtlas, dossierHtml, openDossierModal, mmVp, endMapDrag, showDossierEvidence };
