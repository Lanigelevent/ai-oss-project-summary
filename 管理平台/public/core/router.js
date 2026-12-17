'use strict';
import { $, $$ } from './dom.js';
import { S } from './state.js';
import { toast } from './api.js';
import { overviewNextAction, renderOverview } from '../views/overview.js';
import { renderConfig } from '../views/config.js';
import { renderSources } from '../views/sources.js';
import { renderTasks, openTaskModal } from '../views/tasks.js';
import { renderLogs } from '../views/logs.js';
import { researchState, applyResearchRoute, renderResearch } from '../views/research.js';
import { renderResults } from '../views/results.js';

// ============ 视图切换 ============
const viewMeta = {
  overview: ['总览', '平台运行状态与成果概览'],
  config: ['模型配置', '选择服务商与模型，填写密钥即可启用'],
  sources: ['数据源', '采集来源管理与连通性测试'],
  tasks: ['定时任务', '周期调度与分类整理规则'],
  logs: ['执行日志', '任务执行过程与状态追踪'],
  results: ['成果库', '分类、归纳与归档的内容'],
  research: ['研究成果', '13 主题域 · 84 方案 · 1902 仓档案 · 选型与口径']
};

function switchView(v, updateHash = true) {
  if (!viewMeta[v]) v = 'overview';
  const prevView = S.currentView;
  S.currentView = v;
  document.body.dataset.view = v;
  $$('.nav-item').forEach(a => {
    const active = a.dataset.view === v;
    a.classList.toggle('active', active);
    if (active) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  });
  $$('.view').forEach(s => s.classList.toggle('active', s.dataset.view === v));
  $('#viewTitle').textContent = viewMeta[v][0];
  $('#viewSub').textContent = viewMeta[v][1];
  if (updateHash && location.hash !== '#' + v) location.hash = v;
  const vc = $('#viewContainer');
  if (vc && (v !== prevView || updateHash)) vc.scrollTop = 0;
  loadView(v);
}
$$('.nav-item').forEach(a => a.addEventListener('click', () => switchView(a.dataset.view)));
// 深链接：#research 等直接定位视图；研究成果支持 #research/<tab>/<域> 精确定位
function parseHash() {
  let raw = location.hash.replace(/^#/, '');
  try { raw = decodeURIComponent(raw); } catch (_) {}
  const [view, tab, dom] = raw.split('/');
  return { view: view || '', tab: tab || '', dom: dom || '' };
}
window.addEventListener('hashchange', () => {
  const h = parseHash();
  if (h.view === 'research' && (h.tab || h.dom)) {
    applyResearchRoute(h.tab, h.dom);
    if (S.currentView === 'research') { renderResearch(); return; }
  }
  if (h.view && h.view !== S.currentView && viewMeta[h.view]) switchView(h.view, false);
});
$('#btnQuickTask').addEventListener('click', () => openTaskModal());
$('#btnRefresh').addEventListener('click', () => { loadView(S.currentView); toast('已刷新', 'success'); });
$('#ovViewResults')?.addEventListener('click', () => switchView('results'));
$('#ovViewLogs')?.addEventListener('click', () => switchView('logs'));
$('#pulseAction')?.addEventListener('click', () => {
  const a = overviewNextAction();
  switchView(a.view);
});

async function loadView(v, silent = false) {
  S.silentMode = silent;
  try {
    if (v === 'overview') await renderOverview();
    else if (v === 'config') await renderConfig();
    else if (v === 'sources') await renderSources();
    else if (v === 'tasks') await renderTasks();
    else if (v === 'logs') await renderLogs();
    else if (v === 'results') await renderResults();
    else if (v === 'research') { researchState.needFit = true; await renderResearch(); }
  } catch (e) {
    if (!silent) toast('加载失败：' + e.message, 'error');
  } finally {
    S.silentMode = false;
  }
}

export { viewMeta, switchView, parseHash, loadView };
