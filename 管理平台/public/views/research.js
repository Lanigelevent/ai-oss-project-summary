'use strict';
import { $, $$, esc } from '../core/dom.js';
import { S } from '../core/state.js';
import { toast } from '../core/api.js';
import { projDb, ensureResearchDb, renderAtlasLoading, showcaseKeyOf, renderProjectCard, renderAtlas } from './atlas.js';

// ============ 研究成果：全景导图 / 技术族谱 / 选型指南 / 分册与口径 / 项目档案 ============
const researchState = { tab: 'map', selected: 'A', expanded: new Set(), pickFamily: 'all', q: '', needFit: true, selectedProject: null };
let mapView = { scale: 1, tx: 0, ty: 0, w: 1000, h: 500 };
const RESEARCH_TABS = ['map', 'lineage', 'picks', 'library', 'atlas'];
const RESEARCH_PREF_KEY = 'aioss.research.v1';

function loadResearchPrefs() {
  try {
    const p = JSON.parse(localStorage.getItem(RESEARCH_PREF_KEY) || 'null');
    const R = window.RESEARCH_DATA; if (!p || !R) return;
    if (RESEARCH_TABS.includes(p.tab)) researchState.tab = p.tab;
    if (R.domains.some(d => d.d === p.selected)) researchState.selected = p.selected;
    if (Array.isArray(p.expanded)) researchState.expanded = new Set(p.expanded.filter(id => R.domains.some(d => d.d === id)));
  } catch (_) {}
}
function saveResearchPrefs() {
  try {
    localStorage.setItem(RESEARCH_PREF_KEY, JSON.stringify({
      tab: researchState.tab, selected: researchState.selected, expanded: [...researchState.expanded]
    }));
  } catch (_) {}
}
function applyResearchRoute(tab, dom) {
  const R = window.RESEARCH_DATA; if (!R) return;
  if (RESEARCH_TABS.includes(tab)) researchState.tab = tab;
  if (dom && (R.domains || []).some(d => d.d === dom)) {
    researchState.selected = dom;
    researchState.expanded.add(dom);
  }
}
function syncResearchHash() {
  if (S.currentView !== 'research') return;
  const target = '#research/' + researchState.tab + '/' + researchState.selected;
  if (location.hash !== target) {
    try { history.replaceState(null, '', target); } catch (_) { location.hash = target; }
  }
}
function researchStats(R) {
  const fams = (R.families || []).length;
  const doms = (R.domains || []).length;
  const items = (R.domains || []).reduce((a, d) => a + (d.items || []).length, 0);
  return { fams, doms, items };
}

function researchFamilyOf(R, d) {
  return (R.families || []).find(f => f.domains.includes(d)) || { id: 'all', name: '其他', sub: '', color: '#5b9dff', domains: [], boards: [] };
}
function domainMatches(d, ql) {
  if (!ql) return true;
  return (d.d + ' ' + d.name + ' ' + d.note + ' ' + d.from + ' ' + d.items.join(' ')).toLowerCase().includes(ql);
}
function itemMatches(it, ql) { return !ql || String(it).toLowerCase().includes(ql); }
function copyText(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) return navigator.clipboard.writeText(text);
  return new Promise((resolve, reject) => {
    try {
      const ta = document.createElement('textarea');
      ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      const ok = document.execCommand('copy');
      ta.remove();
      ok ? resolve() : reject(new Error('复制失败'));
    } catch (e) { reject(e); }
  });
}

function renderResearch() {
  const R = window.RESEARCH_DATA;
  if (!R) { toast('研究数据未加载', 'error'); return; }
  const q = (($('#resDomainSearch')?.value) || '').trim();
  researchState.q = q;
  const ql = q.toLowerCase();
  const st = researchStats(R);
  const pdb = projDb();
  $('#researchUpdated').textContent = '数据更新 ' + R.meta.updated + (pdb ? ' · 研究库 v' + pdb.meta.dbVersion : '');
  $('#researchNote').textContent = R.meta.note;
  const clearBtn = $('#resDomainSearchClear'); if (clearBtn) clearBtn.hidden = !q;
  $('#researchKpis').innerHTML = R.meta.totals.map(([k, v]) =>
    `<div class="kpi"><div class="k">${esc(k)}</div><div class="v">${esc(v)}</div></div>`).join('');
  $$('#researchTabs .seg-tab').forEach(b => b.classList.toggle('active', b.dataset.tab === researchState.tab));
  $$('.research-pane').forEach(p => p.classList.toggle('active', p.dataset.pane === researchState.tab));
  const sub = $('#mapSub');
  if (sub) sub.textContent = `${st.fams} 大族 · ${st.doms} 主题域 · ${st.items} 项目节点 · 点击域节点展开，滚轮缩放、拖拽平移`;

  // 检索时若当前选中域未命中，自动聚焦到第一个命中的主题域
  if (ql) {
    const hitDoms = R.domains.filter(d => domainMatches(d, ql));
    if (hitDoms.length && !hitDoms.some(d => d.d === researchState.selected)) {
      researchState.selected = hitDoms[0].d;
      researchState.expanded.add(researchState.selected);
    }
  }

  renderMindmap(R, ql);
  renderDomainDetail(R, ql);
  renderLineage(R, ql);
  renderPicks(R, ql);
  renderLibrary(R, ql);
  renderProjectCard(R);
  // 项目档案库索引与卡片渲染较重，仅在其面板激活时按需计算；数据未加载时先展示占位并触发懒加载
  if (researchState.tab === 'atlas') {
    if (projDb()) renderAtlas(R, ql);
    else {
      renderAtlasLoading();
      ensureResearchDb().then(() => {
        if (S.currentView === 'research' && researchState.tab === 'atlas') renderResearch();
      }).catch(e => toast('研究库数据加载失败：' + e.message, 'error'));
    }
  }
  saveResearchPrefs();
  syncResearchHash();
}

function setResearchTab(tab) {
  if (!RESEARCH_TABS.includes(tab)) tab = 'map';
  researchState.tab = tab;
  $$('#researchTabs .seg-tab').forEach(b => b.classList.toggle('active', b.dataset.tab === tab));
  $$('.research-pane').forEach(p => p.classList.toggle('active', p.dataset.pane === tab));
  saveResearchPrefs();
  syncResearchHash();
  if (tab === 'map') requestAnimationFrame(() => fitMap());
  if (tab === 'atlas' && window.RESEARCH_DATA) {
    if (projDb()) renderAtlas(window.RESEARCH_DATA, researchState.q.trim().toLowerCase());
    else renderResearch();
  }
}

// ---------- 思维导图：布局计算 ----------
function computeMapLayout(R, ql) {
  const X = { root: 14, fam: 244, dom: 470, item: 728 };
  const W = { root: 210, fam: 204, dom: 236, item: 182 };
  const H = { root: 64, fam: 54, dom: 38, item: 28 };
  const GAP_DOM = 8, GAP_ITEM = 5, GAP_FAM = 20, PAD = 18;
  const nodes = [], links = [], index = {};
  const famList = [];
  let y = PAD;
  for (const fam of (R.families || [])) {
    const famStart = y;
    const doms = fam.domains.map(id => R.domains.find(d => d.d === id)).filter(Boolean);
    const domList = [];
    for (const d of doms) {
      const dm = domainMatches(d, ql);
      const isExpanded = researchState.expanded.has(d.d) || (!!ql && dm);
      const items = isExpanded ? d.items : [];
      const h = items.length ? Math.max(H.dom, items.length * H.item + (items.length - 1) * GAP_ITEM) : H.dom;
      domList.push({ d, dm, isExpanded, items, y, h });
      y += h + GAP_DOM;
    }
    const famH = Math.max(H.fam, y - GAP_DOM - famStart);
    famList.push({ fam, y: famStart, h: famH, domList });
    y += GAP_FAM;
  }
  const totalH = Math.max(440, y - GAP_FAM + PAD);
  const famNodes = [];
  for (const fl of famList) {
    const famCenter = fl.y + fl.h / 2;
    const fn = { id: 'f_' + fl.fam.id, kind: 'fam', fam: fl.fam, x: X.fam, y: famCenter - H.fam / 2, w: W.fam, h: H.fam };
    nodes.push(fn); index[fn.id] = fn; famNodes.push(fn);
    for (const dl of fl.domList) {
      const dc = dl.y + dl.h / 2;
      const dn = { id: 'd_' + dl.d.d, kind: 'dom', d: dl.d, fam: fl.fam, x: X.dom, y: dc - H.dom / 2, w: W.dom, h: H.dom, dm: dl.dm, expanded: dl.isExpanded };
      nodes.push(dn); index[dn.id] = dn;
      links.push({ from: fn.id, to: dn.id, color: fl.fam.color, active: dl.d.d === researchState.selected, dim: !dl.dm });
      dl.items.forEach((it, idx) => {
        const iy = dl.y + idx * (H.item + GAP_ITEM);
        const inn = { id: 'i_' + dl.d.d + '_' + idx, kind: 'item', d: dl.d, fam: fl.fam, text: it, x: X.item, y: iy, w: W.item, h: H.item };
        nodes.push(inn); index[inn.id] = inn;
        links.push({ from: dn.id, to: inn.id, color: fl.fam.color, active: dl.d.d === researchState.selected, dim: !dl.dm });
      });
    }
  }
  const rootNode = { id: 'root', kind: 'root', x: X.root, y: Math.max(PAD, PAD + (totalH - 2 * PAD) / 2 - H.root / 2), w: W.root, h: H.root };
  nodes.push(rootNode); index.root = rootNode;
  for (const fn of famNodes) links.push({ from: 'root', to: fn.id, color: fn.fam.color, active: false, dim: false });
  return { nodes, links, index, width: X.item + W.item + PAD, height: totalH };
}
function linkPath(p, c) {
  const x1 = p.x + p.w, y1 = p.y + p.h / 2, x2 = c.x, y2 = c.y + c.h / 2;
  const mx = x1 + (x2 - x1) * 0.5;
  return `M${x1} ${y1} C${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}`;
}
function renderMindmap(R, ql) {
  const stage = $('#mindmapStage'); if (!stage) return;
  const layout = computeMapLayout(R, ql || '');
  mapView.w = layout.width; mapView.h = layout.height;
  stage.style.width = layout.width + 'px';
  stage.style.height = layout.height + 'px';
  const linkSvg = $('#mindmapLinks');
  linkSvg.setAttribute('viewBox', `0 0 ${layout.width} ${layout.height}`);
  linkSvg.setAttribute('width', layout.width);
  linkSvg.setAttribute('height', layout.height);
  linkSvg.innerHTML = layout.links.map(l => {
    const p = layout.index[l.from], c = layout.index[l.to]; if (!p || !c) return '';
    return `<path class="mm-link ${l.active ? 'active' : ''} ${l.dim ? 'dim' : ''}" d="${linkPath(p, c)}" stroke="${l.color}"/>`;
  }).join('');

  const q = researchState.q || '';
  const qlow = q.toLowerCase();
  const st = researchStats(R);
  $('#mindmapNodes').innerHTML = layout.nodes.map(n => {
    const style = `left:${n.x}px;top:${n.y}px;width:${n.w}px;height:${n.h}px;--fc:${n.fam ? n.fam.color : '#5b9dff'}`;
    if (n.kind === 'root') {
      return `<div class="mm-node mm-root" data-id="root" style="${style}" title="点击重置导图视图">
        <span class="mm-root-icon"><svg><use href="#i-sparkles"/></svg></span>
        <div><div class="mm-root-title">AI Agent 与 Harness</div><div class="mm-root-sub">${st.fams} 族 · ${st.doms} 域 · ${st.items} 项目</div></div></div>`;
    }
    if (n.kind === 'fam') {
      const count = n.fam.domains.length;
      const items = n.fam.domains.reduce((a, id) => a + ((R.domains.find(d => d.d === id) || {}).items || []).length, 0);
      return `<div class="mm-node mm-fam" data-fam="${n.fam.id}" style="${style}" title="点击展开 / 收起该族全部项目">
        <span class="mm-fam-bar"></span>
        <div class="mm-fam-main"><div class="mm-fam-name">${esc(n.fam.name)}</div><div class="mm-fam-sub">${esc(n.fam.sub)}</div></div>
        <span class="mm-count">${count} 域 · ${items}</span></div>`;
    }
    if (n.kind === 'dom') {
      const d = n.d;
      const cls = `mm-dom ${d.d === researchState.selected ? 'selected' : ''} ${n.dm ? '' : 'mm-dim'}`;
      return `<div class="mm-node ${cls}" data-d="${d.d}" style="${style}" title="${esc(d.name + ' · ' + d.note)}">
        <span class="mm-letter">${esc(d.d)}</span>
        <div class="mm-dom-main"><div class="mm-dom-name">${esc(d.name)}</div></div>
        <span class="mm-count">${d.items.length}</span>
        <button class="mm-toggle" data-d="${d.d}" title="${n.expanded ? '收起项目' : '展开项目'}">${n.expanded ? '−' : '+'}</button></div>`;
    }
    const domainHit = !!ql && (n.d.d + ' ' + n.d.name + ' ' + n.d.note).toLowerCase().includes(qlow);
    const hit = !!ql && (domainHit || itemMatches(n.text, qlow));
    const dim = !!ql && !hit;
    const skey = showcaseKeyOf(n.d.d, n.text);
    const selItem = !!skey && researchState.selectedProject === skey;
    return `<div class="mm-node mm-item ${hit ? 'hit' : ''} ${dim ? 'mm-dim' : ''} ${selItem ? 'selected-item' : ''}" data-d="${n.d.d}"${skey ? ` data-skey="${esc(skey)}"` : ''} style="${style}" title="${esc(n.text)}${skey ? ' · 点击查看项目档案' : ''}">${esc(n.text)}</div>`;
  }).join('');

  let hitNote = '';
  if (ql) {
    const textHit = R.domains.filter(d => domainMatches(d, ql)).length;
    const itemHit = R.domains.reduce((a, d) => a + (d.items || []).filter(it => itemMatches(it, ql)).length, 0);
    hitNote = `<span class="legend-item legend-hit"><span class="legend-hit-dot"></span>检索「${esc(q)}」：命中 ${textHit} 域 · ${itemHit} 项目</span>`;
  } else hitNote = '';
  $('#mapLegend').innerHTML = (R.families || []).map(f => {
    const doms = f.domains.length;
    const items = f.domains.reduce((a, id) => a + ((R.domains.find(d => d.d === id) || {}).items || []).length, 0);
    return `<span class="legend-item" style="--fc:${f.color}"><span class="legend-dot"></span>${esc(f.name)} · ${doms} 域 / ${items} 项</span>`;
  }).join('') + hitNote;
  const btn = $('#mapExpandAll');
  if (btn) btn.textContent = researchState.expanded.size >= R.domains.length ? '收起全部' : '展开全部';
  applyMapTransform();
  if (researchState.needFit) requestAnimationFrame(() => fitMap());
}
function applyMapTransform() {
  const stage = $('#mindmapStage'); if (!stage) return;
  stage.style.transform = `translate(${mapView.tx.toFixed(1)}px,${mapView.ty.toFixed(1)}px) scale(${mapView.scale.toFixed(3)})`;
  const lab = $('#mapZoomLabel'); if (lab) lab.textContent = Math.round(mapView.scale * 100) + '%';
}
function fitMap() {
  const vp = $('#mindmapViewport'); if (!vp) return;
  if (vp.clientWidth < 60 || vp.clientHeight < 60) { researchState.needFit = true; return; }
  const w = mapView.w, h = mapView.h;
  const sW = (vp.clientWidth - 28) / w;
  const sH = (vp.clientHeight - 28) / h;
  let s = Math.min(sW, sH, 1.02);
  if (s < 0.52) s = Math.min(sW, 0.86);   // 内容过高时按宽度适配，纵向滚动由拖拽完成
  s = Math.max(0.3, s);
  mapView.scale = s;
  mapView.tx = Math.max(10, (vp.clientWidth - w * s) / 2);
  mapView.ty = h * s <= vp.clientHeight - 24 ? (vp.clientHeight - h * s) / 2 : 10;
  researchState.needFit = false;
  applyMapTransform();
}
function zoomMap(factor, clientX, clientY) {
  const vp = $('#mindmapViewport'); if (!vp) return;
  const rect = vp.getBoundingClientRect();
  const px = clientX == null ? rect.width / 2 : clientX - rect.left;
  const py = clientY == null ? rect.height / 2 : clientY - rect.top;
  const old = mapView.scale;
  const next = Math.max(0.3, Math.min(1.9, old * factor));
  const k = next / old;
  mapView.tx = px - (px - mapView.tx) * k;
  mapView.ty = py - (py - mapView.ty) * k;
  mapView.scale = next;
  applyMapTransform();
}
function selectDomain(d, expand = true) {
  const R = window.RESEARCH_DATA; if (!R) return;
  const D = projDb();
  if (researchState.selectedProject) {
    const rec = D && D.showcase ? D.showcase[researchState.selectedProject] : null;
    if (!rec || rec.domain !== d) researchState.selectedProject = null;
  }
  researchState.selected = d;
  if (expand) researchState.expanded.add(d);
  renderMindmap(R, researchState.q.trim().toLowerCase());
  renderDomainDetail(R, researchState.q.trim().toLowerCase());
  renderProjectCard(R);
  saveResearchPrefs();
  syncResearchHash();
}
// 从选型总表跳回思维导图：清空检索、选中并展开目标域、重新适配视图
function jumpToDomain(d) {
  const R = window.RESEARCH_DATA;
  if (!R || !(R.domains || []).some(x => x.d === d)) return;
  const inp = $('#resDomainSearch'); if (inp) inp.value = '';
  researchState.q = '';
  researchState.selected = d;
  researchState.expanded.add(d);
  researchState.needFit = true;
  setResearchTab('map');
  renderResearch();
  requestAnimationFrame(() => fitMap());
}

function renderDomainDetail(R, ql = '') {
  const d = R.domains.find(x => x.d === researchState.selected) || R.domains[0];
  const fam = researchFamilyOf(R, d.d);
  const same = R.domains.filter(x => fam.domains.includes(x.d));
  const picks = (R.picks || []).filter(p => String(p[1]).split('/').map(s => s.trim()).includes(d.d));
  const boards = Array.isArray(fam.boards) && fam.boards.length ? fam.boards : [];
  const hitItems = ql ? d.items.filter(it => itemMatches(it, ql)).length : 0;
  $('#domainDetail').innerHTML = `
    <div class="sd-head" style="--fc:${fam.color}">
      <span class="sd-letter">${esc(d.d)}</span>
      <div><div class="sd-eyebrow">域 ${esc(d.d)} · ${esc(fam.name)} · 来源 ${esc(d.from)}</div><h3 class="sd-title">${esc(d.name)}</h3></div>
    </div>
    <p class="sd-note">${esc(d.note)}</p>
    <div class="sd-actions">
      ${boards.length ? `<button type="button" class="btn tiny ghost" id="sdJumpLineage" title="在技术族谱中查看同族板块"><svg><use href="#i-research"/></svg><span>在技术族谱中定位</span></button>` : ''}
      <button type="button" class="btn tiny ghost" id="sdCopy" title="复制本主题域摘要为 Markdown"><svg><use href="#i-copy"/></svg><span>复制摘要</span></button>
    </div>
    <div class="sd-label">代表项目 / 方案<span>${d.items.length} 项${hitItems ? ` · 命中 ${hitItems}` : ''}</span></div>
    <div class="chips">${d.items.map(i => {
      const skey = showcaseKeyOf(d.d, i);
      const cls = `chip ${ql && itemMatches(i, ql) ? 'chip-hit' : ''} ${skey ? 'chip-link' : ''} ${skey && researchState.selectedProject === skey ? 'chip-active' : ''}`;
      return `<span class="${cls}"${skey ? ` data-skey="${esc(skey)}" title="查看项目研究档案"` : ''}>${esc(i)}</span>`;
    }).join('')}</div>
    <div class="sd-label">同族主题域<span>${same.length} 个</span></div>
    <div class="sibling-list">${same.map(s => `<span class="sibling ${s.d === d.d ? 'active' : ''}" data-sibling="${s.d}" style="--fc:${fam.color}">${s.d} · ${esc(s.name)}</span>`).join('')}</div>
    <div class="sd-meta">所属族：${esc(fam.name)}（${esc(fam.sub)}）· 族内 ${same.length} 个主题域${boards.length ? ' · 族谱板块 ' + boards.length + ' 个' : ''}</div>`;
  $('#domainPicks').innerHTML = `<div class="panel-head"><h3><svg class="h-ico"><use href="#i-zap"/></svg>相关选型</h3><span class="muted">${esc(fam.name)}</span></div>` +
    (picks.length
      ? picks.map(p => `<div class="pick-mini"><div class="pm-scene">${esc(p[0])}</div><div class="pm-choice">${esc(p[2])}</div><div class="pm-note">约束：${esc(p[3])}</div></div>`).join('')
      : '<div class="muted" style="line-height:1.7">该主题域暂无独立选型条目，可切换到「技术族谱」查看它的代际位置。</div>');
  $$('#domainDetail .sibling').forEach(el => el.addEventListener('click', () => selectDomain(el.dataset.sibling, true)));
  $$('#domainDetail .chip-link').forEach(el => el.addEventListener('click', () => {
    researchState.selectedProject = el.dataset.skey;
    renderMindmap(R, researchState.q.trim().toLowerCase());
    renderDomainDetail(R, researchState.q.trim().toLowerCase());
    renderProjectCard(R);
  }));
  $('#sdJumpLineage')?.addEventListener('click', () => {
    setResearchTab('lineage');
    requestAnimationFrame(() => {
      const first = document.querySelector(`#lineageBoards [data-lineage="${boards[0]}"]`);
      if (first) first.scrollIntoView({ behavior: 'smooth', block: 'start' });
      for (const id of boards) {
        const b = document.querySelector(`#lineageBoards [data-lineage="${id}"]`);
        if (!b) continue;
        b.classList.remove('flash'); void b.offsetWidth; b.classList.add('flash');
      }
    });
  });
  $('#sdCopy')?.addEventListener('click', () => {
    const md = `## ${d.d} · ${d.name}\n\n- 所属族：${fam.name}（${fam.sub}）\n- 来源分册：${d.from}\n- 说明：${d.note}\n- 代表项目 / 方案（${d.items.length}）：${d.items.join('、')}\n`;
    copyText(md).then(() => toast('已复制主题域摘要（Markdown）', 'success')).catch(() => toast('复制失败，请检查剪贴板权限', 'error'));
  });
}

// ---------- 技术族谱 ----------
function renderLineage(R, ql) {
  const L = R.lineages || [];
  const legend = $('#lineageLegend');
  if (legend) legend.innerHTML = L.map(l => {
    let hit = 0;
    if (ql) hit = l.generations.reduce((a, g) => a + g.nodes.filter(n => (n.name + ' ' + (n.tag || '') + ' ' + (n.note || '')).toLowerCase().includes(ql)).length, 0);
    return `<button type="button" class="chip lineage-jump ${ql && !hit ? 'dim' : ''}" data-board="${l.id}" style="--fc:${l.color}" title="跳转到「${esc(l.title)}」"><span class="legend-dot" style="--fc:${l.color};display:inline-block;margin-right:6px;vertical-align:1px"></span>${esc(l.title)}${ql ? ` · ${hit}` : ''}</button>`;
  }).join('');
  $('#lineageBoards').innerHTML = L.length ? L.map(l => {
    const total = l.generations.reduce((a, g) => a + g.nodes.length, 0);
    const gens = l.generations.map((g, gi) => {
      const nodeHit = n => !ql || (n.name + ' ' + (n.tag || '') + ' ' + (n.note || '')).toLowerCase().includes(ql);
      const genHit = !ql || (g.label + ' ' + (g.hint || '')).toLowerCase().includes(ql) || g.nodes.some(nodeHit);
      return `<div class="lineage-gen ${ql && !genHit ? 'mm-dim' : ''}">
        <div class="gen-head"><div class="gen-idx">GEN ${String(gi + 1).padStart(2, '0')}</div><div class="gen-name">${esc(g.label)}</div>${g.hint ? `<div class="gen-hint">${esc(g.hint)}</div>` : ''}</div>
        <div class="gen-nodes">${g.nodes.map(n => {
          const hit = nodeHit(n);
          return `<div class="gen-node ${ql && !hit ? 'mm-dim' : ''}"><div class="gn-top"><span class="gn-name">${esc(n.name)}</span>${n.tag ? `<span class="gn-tag">${esc(n.tag)}</span>` : ''}</div>${n.note ? `<div class="gn-note">${esc(n.note)}</div>` : ''}</div>`;
        }).join('')}</div></div>`;
    }).join('');
    return `<div class="lineage-board panel" style="--fc:${l.color}" data-lineage="${l.id}">
      <div class="lineage-head">
        <div><span class="lineage-badge">${esc(l.badge)}</span><h3 class="lineage-title">${esc(l.title)}</h3><div class="lineage-sub">${esc(l.subtitle)}</div></div>
        <span class="lineage-count">${l.generations.length} 代 · ${total} 个节点</span>
      </div>
      <div class="lineage-scroll"><div class="lineage-gens">${gens}</div></div>
      <div class="lineage-foot"><svg><use href="#i-alert"/></svg><span><b>口径提示：</b>${esc(l.caveat)}</span></div>
    </div>`;
  }).join('') : '<div class="empty"><div class="e-ico">◈</div><div class="e-text">暂无族谱数据</div></div>';
}

// ---------- 选型指南 ----------
function renderPicks(R, ql) {
  const fams = R.families || [];
  const fam = fams.find(f => f.id === researchState.pickFamily);
  const filter = $('#pickFamilyFilter');
  if (filter) {
    const opts = [['all', '全部族', R.picks.length]].concat(fams.map(f => {
      const count = R.picks.filter(p => String(p[1]).split('/').some(x => f.domains.includes(x.trim()))).length;
      return [f.id, f.name, count];
    }));
    filter.innerHTML = opts.map(([id, name, cnt]) => `<span class="chip ${researchState.pickFamily === id ? 'active' : ''}" data-pf="${id}">${esc(name)} (${cnt})</span>`).join('');
  }
  const rows = R.picks.filter(p => {
    const okFam = !fam || String(p[1]).split('/').some(x => fam.domains.includes(x.trim()));
    const okQ = !ql || p.join(' ').toLowerCase().includes(ql);
    return okFam && okQ;
  });
  const cntEl = $('#pickCount'); if (cntEl) cntEl.textContent = `显示 ${rows.length} / ${R.picks.length} 条`;
  $('#researchPicks').innerHTML = `<table><thead><tr><th style="width:26%">想解决什么</th><th style="width:9%">域</th><th style="width:34%">首选方案</th><th>关键约束</th></tr></thead><tbody>` +
    (rows.length ? rows.map(p => {
      const first = String(p[1]).split('/')[0].trim();
      const f = fams.find(x => x.domains.includes(first)) || { color: '#5b9dff' };
      return `<tr class="${researchState.selected && String(p[1]).split('/').map(s => s.trim()).includes(researchState.selected) ? 'pick-row-hi' : ''}"><td class="pick-scene">${esc(p[0])}</td><td><button type="button" class="pick-dom" data-pd="${esc(first)}" style="--fc:${f.color}" title="在思维导图中定位主题域 ${esc(p[1])}"><svg><use href="#i-tree"/></svg>${esc(p[1])}</button></td><td class="pick-choice">${esc(p[2])}</td><td class="muted">${esc(p[3])}</td></tr>`;
    }).join('') : '<tr><td colspan="4"><div class="empty"><div class="e-ico">⌕</div><div class="e-text">没有匹配的选型条目</div></div></td></tr>') + '</tbody></table>';
  $$('#researchPicks .pick-dom').forEach(btn => btn.addEventListener('click', () => jumpToDomain(btn.dataset.pd)));
}

// ---------- 分册与口径 ----------
function renderLibrary(R, ql) {
  const reports = R.reports.filter(r => !ql || (r.name + ' ' + r.scale + ' ' + r.status).toLowerCase().includes(ql));
  $('#researchReports').innerHTML = (reports.length ? reports : R.reports).map(r => `<div class="report-card" data-file="${esc(r.file)}" title="在应用内新窗口打开">
      <div class="rc-top"><span class="rc-name">${esc(r.name)}</span><svg><use href="#i-external"/></svg></div>
      <div class="rc-scale">${esc(r.scale)}</div><div class="rc-status">${esc(r.status)}</div></div>`).join('');
  $$('#researchReports .report-card').forEach(c => c.addEventListener('click', () => {
    const w = window.open(c.dataset.file, '_blank');
    if (!w) toast('无法打开，请允许弹出窗口', 'error');
  }));
  const A = R.added;
  $('#researchAdded').innerHTML = `
    <div class="added-eq">
      <div class="eq-item"><div class="n">${A.total}</div><div class="l">建议总数</div></div>
      <div class="eq-item"><div class="n">${A.stored}</div><div class="l">已在库</div></div>
      <div class="eq-item"><div class="n">${A.excluded}</div><div class="l">不入库</div></div>
      <div class="eq-item hi"><div class="n">+${A.added}</div><div class="l">实际新增</div></div>
    </div>
    <div class="added-tags">${A.items.map(i => `<span class="chip">${esc(i)}</span>`).join('')}</div>
    <div class="added-block"><b>不入库：</b>${A.excludedDetail.map(([n, r]) => esc(n) + '（' + esc(r) + '）').join('；')}</div>
    <div class="added-block"><b>质量门禁：</b>${esc(A.quality)}</div>`;
  const risks = R.risks.filter(r => !ql || r.join(' ').toLowerCase().includes(ql));
  $('#researchRisks').innerHTML = risks.length
    ? risks.map((r, i) => `<div class="risk-item"><span class="risk-idx">${String(i + 1).padStart(2, '0')}</span><div><div class="risk-title">${esc(r[0])}</div><div class="risk-text">${esc(r[1])}</div></div></div>`).join('')
    : '<div class="empty"><div class="e-ico">⌕</div><div class="e-text">没有匹配的口径条目</div></div>';
}

// ---------- 研究成果交互绑定（一次性委托） ----------
$('#researchTabs')?.addEventListener('click', e => {
  const btn = e.target.closest('.seg-tab'); if (!btn) return;
  setResearchTab(btn.dataset.tab);
});
let researchSearchTimer = null;
$('#resDomainSearch')?.addEventListener('input', () => {
  clearTimeout(researchSearchTimer);
  researchSearchTimer = setTimeout(() => { if (S.currentView === 'research') renderResearch(); }, 120);
});
$('#resDomainSearch')?.addEventListener('keydown', e => {
  if (e.key === 'Escape') { e.stopPropagation(); clearTimeout(researchSearchTimer); e.target.value = ''; if (S.currentView === 'research') renderResearch(); }
});
$('#resDomainSearchClear')?.addEventListener('click', () => {
  clearTimeout(researchSearchTimer);
  const inp = $('#resDomainSearch'); if (inp) { inp.value = ''; inp.focus(); }
  if (S.currentView === 'research') renderResearch();
});
$('#lineageLegend')?.addEventListener('click', e => {
  const chip = e.target.closest('[data-board]'); if (!chip) return;
  const board = document.querySelector(`#lineageBoards [data-lineage="${chip.dataset.board}"]`);
  if (!board) return;
  board.scrollIntoView({ behavior: 'smooth', block: 'start' });
  board.classList.remove('flash'); void board.offsetWidth; board.classList.add('flash');
});

export { researchState, mapView, RESEARCH_TABS, RESEARCH_PREF_KEY, loadResearchPrefs, saveResearchPrefs, applyResearchRoute, syncResearchHash, researchStats, researchFamilyOf, domainMatches, itemMatches, copyText, renderResearch, setResearchTab, computeMapLayout, linkPath, renderMindmap, applyMapTransform, fitMap, zoomMap, selectDomain, jumpToDomain, renderDomainDetail, renderLineage, renderPicks, renderLibrary, researchSearchTimer };
