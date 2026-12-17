'use strict';
import { $ } from './dom.js';
import { api, toast } from './api.js';
import { loadView } from './router.js';
import { renderTasks } from '../views/tasks.js';
import { desktop } from '../app.js';
import { S, state } from './state.js';

// ============ 健康检查轮询（单一数据源） ============
let lastHealth = null;
let lastRunningIds = [];   // 上次观察到的运行中任务 ID（按 ID 而非仅数量，才能区分多任务）
async function notifyTaskFinish(finishedIds) {
  if (!desktop || !finishedIds.length) return;
  let tasks = [];
  try { tasks = await api('/tasks', { silent: true }); } catch (_) {}
  for (const id of finishedIds) {
    const t = tasks.find(x => x.id === id);
    const nm = String(t?.name || '');
    const name = nm ? `「${nm.length > 16 ? nm.slice(0, 16) + '…' : nm}」` : '任务';
    const status = t?.lastStatus;
    if (status === 'failed') toast(name + ' 执行失败，请查看执行日志', 'error');
    else if (status === 'partial') toast(name + ' 部分环节失败，请查看执行日志', 'warn');
    else toast(name + ' 已执行完成，可到执行日志查看结果', 'success');
  }
}
async function health() {
  try {
    const h = await api('/health', { silent: true });
    lastHealth = h;
    $('#healthText').textContent = '服务正常 · ' + h.counts.results + ' 条成果';
    $('#healthBox').querySelector('.dot').classList.remove('bad');
    if (h.general) state.general = h.general;
    const running = Array.isArray(h.running) ? h.running : [];
    // 导航徽标显示当前运行中任务数
    const badge = $('#navRunBadge');
    if (badge) { badge.hidden = running.length === 0; badge.textContent = running.length ? String(running.length) : ''; }
    // 任务完成提醒：复用同一次 health 结果，按 ID 比对，逐任务提示
    const finished = lastRunningIds.filter(id => !running.includes(id));
    if (finished.length) notifyTaskFinish(finished);
    lastRunningIds = running.slice();
  } catch (e) {
    $('#healthText').textContent = '服务连接失败';
    $('#healthBox').querySelector('.dot').classList.add('bad');
  }
}
setInterval(() => { $('#footTime').textContent = new Date().toLocaleTimeString('zh-CN', { hour12: false }); }, 1000);
setInterval(health, 10000);

// 自动刷新当前视图（看进度用）。必须不打断用户：弹窗打开、鼠标悬停、正在输入、页面隐藏时一律跳过
function isUserBusy() {
  if (document.hidden) return true;
  if (!$('#modalMask').hidden || !$('#drawerMask').hidden || !$('#confirmMask').hidden || !$('#searchMask').hidden) return true;
  const a = document.activeElement;
  if (a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)) return true;
  if (document.querySelector('.task-card:hover, .log-item:hover, .res-card:hover, .mini-item:hover')) return true;
  return false;
}
async function syncRefreshView() {
  // 配置页可能正在编辑，不做自动重载；其余数据驱动视图静默刷新并保持滚动位置
  const v = S.currentView;
  if (!['overview', 'results', 'tasks', 'logs', 'sources'].includes(v)) return true;
  if (isUserBusy()) return false;
  const vc = $('.view-container');
  const keepTop = vc ? vc.scrollTop : 0;
  try { await loadView(v, true); } catch (_) {}
  if (vc) vc.scrollTop = keepTop;
  return true;
}

// 数据版本自动同步：定时任务/数据源/通用设置变更后，总览·成果库·任务·日志·数据源 自动更新，无需手动刷新
let dataRev = 0;
let syncTimer = null;
async function pollSync() {
  clearTimeout(syncTimer);
  if (!document.hidden) {
    try {
      const r = await api('/sync?since=' + dataRev, { silent: true });
      if (dataRev === 0) dataRev = r.rev;
      else if (r.rev !== dataRev) {
        const handled = await syncRefreshView();
        if (handled) {
          dataRev = r.rev;
          const btn = $('#btnRefresh');
          if (btn) btn.title = '已自动同步 ' + new Date().toLocaleTimeString('zh-CN', { hour12: false });
        }
      }
      const badge = $('#navRunBadge');
      if (badge) { const n = (r.running || []).length; badge.hidden = n === 0; badge.textContent = n ? String(n) : ''; }
      // 定时调度启动任务时由同步探针唤醒进度轮询；已在轮询中则不重复触发
      if ((r.running || []).length && !pollRunningIds.length) pollRunning();
    } catch (_) {}
  }
  syncTimer = setTimeout(pollSync, 2500);
}

// ============ 运行中任务实时进度轮询 ============
// 空闲时低频（4s）探活；有任务运行时高频（1.2s）原地更新进度条，不整页重绘
let pollTimer = null;
let pollRunningIds = [];
function updateProgressDom(t) {
  const box = document.querySelector(`.task-progress[data-progress-for="${t.id}"]`);
  if (!box) return;
  const p = t.progress || { percent: 0, text: '执行中…' };
  const pct = Math.round(p.percent || 0);
  const textEl = $('.tp-text', box), pctEl = $('.tp-pct', box), fillEl = $('.tp-fill', box);
  if (textEl) textEl.textContent = p.text || '执行中…';
  if (pctEl) pctEl.textContent = pct + '%';
  if (fillEl) fillEl.style.width = Math.max(2, Math.min(100, pct)) + '%';
}
async function pollRunning() {
  clearTimeout(pollTimer);
  if (document.hidden) { pollTimer = setTimeout(pollRunning, 3000); return; }
  let tasks = null;
  try { tasks = await api('/tasks', { silent: true }); } catch (_) {}
  if (Array.isArray(tasks)) {
    const running = tasks.filter(t => t.running);
    const ids = running.map(t => t.id);
    for (const t of running) updateProgressDom(t);
    const started = ids.some(id => !pollRunningIds.includes(id));
    const ended = pollRunningIds.some(id => !ids.includes(id));
    if (started || ended) {
      state.tasks = tasks;
      if (!isUserBusy()) {
        if (S.currentView === 'tasks') await renderTasks();
        else if (S.currentView === 'overview') await loadView('overview', true);
        else if (ended && ['results', 'sources', 'logs'].includes(S.currentView)) await syncRefreshView();
      }
    }
    // 日志视图在任务运行时跟随刷新（抽屉打开时由抽屉自己轮询，避免双刷新）
    if (ids.length && S.currentView === 'logs' && !isUserBusy() && $('#drawerMask').hidden) {
      await loadView('logs', true);
    }
    pollRunningIds = ids;
  }
  // 空闲时显著降频；pollSync 探针会在检测到新任务运行时主动唤醒本循环
  pollTimer = setTimeout(pollRunning, pollRunningIds.length ? 1200 : 8000);
}

export { lastHealth, lastRunningIds, notifyTaskFinish, health, isUserBusy, syncRefreshView, dataRev, syncTimer, pollSync, pollTimer, pollRunningIds, updateProgressDom, pollRunning };
