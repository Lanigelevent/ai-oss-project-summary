'use strict';
import { $, $$, esc } from './dom.js';
import { api, toast, fmtTime } from './api.js';
import { viewMeta, switchView } from './router.js';
import { SRC_TYPES } from '../views/sources.js';
import { openTaskModal } from '../views/tasks.js';
import { openLogDrawer } from '../views/logs.js';
import { researchState } from '../views/research.js';
import { state } from './state.js';

// ============ 全局搜索 / 命令面板（Ctrl+K） ============
let searchItems = [];
let searchActive = -1;
let searchSeq = 0;
let searchDebounce = null;

function hl(text, q) {
  const s = String(text ?? '');
  if (!q) return esc(s);
  const i = s.toLowerCase().indexOf(q.toLowerCase());
  if (i < 0) return esc(s);
  return esc(s.slice(0, i)) + '<mark>' + esc(s.slice(i, i + q.length)) + '</mark>' + esc(s.slice(i + q.length));
}
function setSearchActive(idx, scroll = true) {
  searchActive = idx;
  $$('#searchResults .search-item').forEach(el => el.classList.toggle('active', Number(el.dataset.idx) === idx));
  if (scroll && idx >= 0) {
    const el = $(`#searchResults .search-item[data-idx="${idx}"]`);
    if (el) el.scrollIntoView({ block: 'nearest' });
  }
}
function searchItemHtml(it, idx) {
  return `<div class="search-item" data-idx="${idx}"><span class="si-ico">${it.icon}</span><div class="si-main"><div class="si-title">${it.title}</div>${it.sub ? `<div class="si-sub">${it.sub}</div>` : ''}</div>${it.meta ? `<span class="si-meta">${it.meta}</span>` : ''}</div>`;
}
function bindSearchItems() {
  $$('#searchResults .search-item').forEach(el => {
    const idx = Number(el.dataset.idx);
    el.addEventListener('click', () => { const it = searchItems[idx]; if (it) it.run(); });
    el.addEventListener('mousemove', () => { if (searchActive !== idx) setSearchActive(idx, false); });
  });
}
function renderSearchGroups(groups, q, loading) {
  const items = [];
  let html = '';
  for (const g of groups) {
    if (!g.items.length) continue;
    const cnt = g.countLabel || g.items.length;
    html += `<div class="search-group">${g.label}${cnt ? `<span class="sg-count">${cnt}</span>` : ''}</div>`;
    for (const it of g.items) { html += searchItemHtml(it, items.length); items.push(it); }
  }
  searchItems = items;
  searchActive = items.length ? 0 : -1;
  if (!items.length) {
    html = loading
      ? '<div class="search-loading">正在检索任务 / 数据源 / 成果 / 日志…</div>'
      : `<div class="search-empty"><div class="e-ico">⌕</div><div>没有找到与「${esc(q)}」相关的内容</div><div class="muted">试试项目名、分类名、任务名或日志关键词</div></div>`;
  } else if (loading) {
    html += '<div class="search-loading">正在检索任务 / 数据源 / 成果 / 日志…</div>';
  }
  $('#searchResults').innerHTML = html;
  bindSearchItems();
  setSearchActive(searchActive, false);
}
function renderSearchEmpty() {
  const quick = ['overview', 'results', 'research', 'tasks', 'logs'];
  const items = quick.map(v => ({ icon: '→', title: esc(viewMeta[v][0]), sub: esc(viewMeta[v][1]), meta: '视图', run: () => { closeSearch(); switchView(v); } }));
  searchItems = items;
  searchActive = 0;
  $('#searchResults').innerHTML = '<div class="search-hint">输入关键词，跨视图检索任务、数据源、成果、日志与研究成果；↑↓ 选择，Enter 打开</div><div class="search-group">快速前往</div>' + items.map((it, idx) => searchItemHtml(it, idx)).join('');
  bindSearchItems();
  setSearchActive(0, false);
}
function buildLocalSearch(q) {
  const ql = q.toLowerCase();
  const R = window.RESEARCH_DATA || { domains: [], picks: [], reports: [] };
  const views = Object.entries(viewMeta)
    .filter(([, v]) => (v[0] + ' ' + v[1]).toLowerCase().includes(ql))
    .map(([k, v]) => ({ icon: '→', title: hl(v[0], q), sub: hl(v[1], q), meta: '视图', run: () => { closeSearch(); switchView(k); } }));
  const domains = (R.domains || [])
    .filter(d => (d.d + ' ' + d.name + ' ' + d.items.join(' ') + ' ' + d.note).toLowerCase().includes(ql))
    .map(d => ({ icon: '◈', title: hl('域 ' + d.d + ' · ' + d.name, q), sub: hl(d.items.join(' / '), q), meta: '主题域', run: () => { closeSearch(); researchState.selected = d.d; researchState.expanded.add(d.d); researchState.tab = 'map'; switchView('research'); } }));
  const picks = (R.picks || [])
    .filter(p => p.join(' ').toLowerCase().includes(ql))
    .slice(0, 8)
    .map(p => ({ icon: '★', title: hl(p[0] + ' → ' + p[2], q), sub: hl('域 ' + p[1] + ' · ' + p[3], q), meta: '选型', run: () => { closeSearch(); researchState.tab = 'picks'; switchView('research'); setTimeout(() => { const el = $('#researchPicks'); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' }); }, 120); } }));
  const reports = (R.reports || [])
    .filter(r => (r.name + ' ' + r.scale + ' ' + r.status).toLowerCase().includes(ql))
    .map(r => ({ icon: '↗', title: hl(r.name, q), sub: hl(r.scale + ' · ' + r.status, q), meta: '分册', run: () => { closeSearch(); const w = window.open(r.file, '_blank'); if (!w) toast('无法打开，请允许弹出窗口', 'error'); } }));
  return { views, domains, picks, reports };
}
async function runSearch(q) {
  const seq = ++searchSeq;
  const local = buildLocalSearch(q);
  const groups = remote => {
    const out = [
      { label: '视图', items: local.views },
      { label: '研究成果 · 主题域', items: local.domains },
      { label: '研究成果 · 选型', items: local.picks },
      { label: '研究成果 · 分册', items: local.reports }
    ];
    if (remote) {
      out.push({ label: '定时任务', items: remote.tasks.map(t => ({ icon: '◷', title: hl(t.name, q), sub: hl(t.description || '', q), meta: t.enabled ? '启用' : '暂停', run: () => { closeSearch(); switchView('tasks'); openTaskModal(t); } })) });
      out.push({ label: '数据源', items: remote.sources.map(s => ({ icon: '⊞', title: hl(s.name, q), sub: hl((SRC_TYPES[s.type] || s.type) + (s.description ? ' · ' + s.description : ''), q), meta: s.enabled ? '启用' : '停用', run: () => { closeSearch(); switchView('sources'); } })) });
      out.push({ label: '成果', countLabel: remote.results.total > remote.results.items.length ? remote.results.total + ' 条' : '', items: remote.results.items.map(r => ({ icon: '▤', title: hl(r.title, q), sub: hl(r.summary || '', q), meta: r.category, run: () => { closeSearch(); state.resCategory = ''; state.resQ = q; state.resPage = 1; const inp = $('#resSearch'); if (inp) inp.value = q; switchView('results'); } })) });
      out.push({ label: '执行日志', countLabel: remote.logs.total > remote.logs.items.length ? remote.logs.total + ' 条' : '', items: remote.logs.items.map(l => ({ icon: '≡', title: hl(l.taskName, q), sub: hl((l.message || '').slice(0, 80), q), meta: fmtTime(l.startAt), run: () => { closeSearch(); switchView('logs'); openLogDrawer(l.id); } })) });
    }
    return out;
  };
  renderSearchGroups(groups(null), q, true);
  let remote = null;
  try { remote = await api('/search?q=' + encodeURIComponent(q), { silent: true }); } catch (_) {}
  if (seq !== searchSeq) return;
  renderSearchGroups(groups(remote || { tasks: [], sources: [], results: { total: 0, items: [] }, logs: { total: 0, items: [] } }), q, false);
}
function openSearch() {
  $('#searchMask').hidden = false;
  const inp = $('#globalSearchInput');
  setTimeout(() => { inp.focus(); inp.select(); }, 0);
  const q = inp.value.trim();
  if (q) runSearch(q); else renderSearchEmpty();
}
function closeSearch() {
  clearTimeout(searchDebounce);
  searchSeq++;
  $('#searchMask').hidden = true;
}
$('#btnSearch').addEventListener('click', openSearch);
$('#searchMask').addEventListener('click', e => { if (e.target.id === 'searchMask') closeSearch(); });
$('#globalSearchInput').addEventListener('input', e => {
  clearTimeout(searchDebounce);
  const q = e.target.value.trim();
  if (!q) { searchSeq++; renderSearchEmpty(); return; }
  searchDebounce = setTimeout(() => runSearch(q), 220);
});
$('#globalSearchInput').addEventListener('keydown', e => {
  if (e.key === 'ArrowDown') { e.preventDefault(); if (searchItems.length) setSearchActive(Math.min(searchItems.length - 1, searchActive + 1)); }
  else if (e.key === 'ArrowUp') { e.preventDefault(); if (searchItems.length) setSearchActive(Math.max(0, searchActive - 1)); }
  else if (e.key === 'Enter') { e.preventDefault(); const it = searchItems[searchActive]; if (it) it.run(); }
  else if (e.key === 'Escape') { e.stopPropagation(); closeSearch(); }
});

export { searchItems, searchActive, searchSeq, searchDebounce, hl, setSearchActive, searchItemHtml, bindSearchItems, renderSearchGroups, renderSearchEmpty, buildLocalSearch, runSearch, openSearch, closeSearch };
