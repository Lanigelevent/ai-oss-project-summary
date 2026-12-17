'use strict';
import { $, $$, esc } from '../core/dom.js';
import { api, toast, confirmDialog, fmtTime, statusTag } from '../core/api.js';
import { loadView } from '../core/router.js';
import { renderTasks } from './tasks.js';
import { pollRunning } from '../core/poll.js';
import { S } from '../core/state.js';

// ============ 执行日志 ============
async function renderLogs() {
  const status = $('#logStatusFilter').value;
  const logs = await api('/logs' + (status ? '?status=' + status : ''));
  if (!logs.length) {
    $('#logList').innerHTML = '<div class="empty"><div class="e-ico">≡</div><div class="e-text">暂无执行日志。<br>到「定时任务」点「立即执行」后，这里会记录完整轨迹。</div></div>';
    return;
  }
  $('#logList').innerHTML = logs.map(l => `<div class="log-item st-${esc(l.status || 'info')}" data-id="${l.id}">
    <div class="lh"><span class="name">${esc(l.taskName)}</span>${statusTag(l.status)}<span class="muted">${esc(l.trigger === 'schedule' ? '定时' : '手动')}</span></div>
    <div class="lm"><span>开始 ${fmtTime(l.startAt)}</span><span>采集 ${l.collected || 0}</span><span>归档 ${l.archived || 0}</span><span>跳过 ${l.skipped || 0}</span><span class="${l.failed ? 'tag fail' : ''}">失败 ${l.failed || 0}</span><span>${l.message ? esc(l.message.slice(0, 60)) : ''}</span></div>
  </div>`).join('');
  $$('#logList .log-item').forEach(el => el.addEventListener('click', () => openLogDrawer(el.dataset.id)));
}
$('#logStatusFilter').addEventListener('change', renderLogs);
$('#btnClearLogs').addEventListener('click', async () => {
  if (!await confirmDialog('清空后不可恢复，归档成果不受影响。', { title: '清空全部执行日志', okText: '清空', danger: true })) return;
  try { await api('/logs', { method: 'DELETE' }); toast('日志已清空', 'success'); renderLogs(); }
  catch (e) { toast('清空失败：' + e.message, 'error'); }
});

// 日志抽屉：详情渲染 + 运行中实时跟随 + 复制 / 下载 / 重新执行
let drawerLogId = null;
let drawerTimer = null;
let drawerData = null;

function logStatusText(s) {
  return ({ success: '成功', partial: '部分成功', failed: '失败', running: '运行中' })[s] || s || '—';
}
function logToText(l) {
  const lines = [];
  lines.push('任务：' + (l.taskName || '—'));
  lines.push('状态：' + logStatusText(l.status) + '　触发：' + (l.trigger === 'schedule' ? '定时' : '手动'));
  lines.push('开始：' + fmtTime(l.startAt) + '　结束：' + fmtTime(l.endAt));
  lines.push('采集 ' + (l.collected || 0) + ' · 归档 ' + (l.archived || 0) + ' · 更新 ' + (l.updated || 0) + ' · 跳过 ' + (l.skipped || 0) + ' · 失败 ' + (l.failed || 0));
  if (l.message) lines.push('说明：' + l.message);
  lines.push('');
  lines.push('执行轨迹（' + (l.steps || []).length + ' 条）：');
  for (const s of (l.steps || [])) lines.push('[' + fmtTime(s.t) + '] [' + (s.level || 'info') + '] ' + s.msg);
  return lines.join('\n');
}
function renderDrawer(l, keepScroll = true) {
  const body = $('#drawerBody');
  const prevTop = body.scrollTop;
  const atBottom = prevTop + body.clientHeight >= body.scrollHeight - 40;
  let html = `<div class="badge-stats"><span>状态 ${statusTag(l.status)}</span><span>触发 ${l.trigger === 'schedule' ? '定时' : '手动'}</span><span>开始 ${fmtTime(l.startAt)}</span><span>结束 ${fmtTime(l.endAt)}</span></div>
    <div class="badge-stats"><span>采集 <b>${l.collected || 0}</b></span><span>归档 <b>${l.archived || 0}</b></span><span>更新 <b>${l.updated || 0}</b></span><span>跳过 <b>${l.skipped || 0}</b></span><span>失败 <b>${l.failed || 0}</b></span></div>`;
  if (l.status === 'running' && l.progress) {
    const p = l.progress;
    html += `<div class="drawer-progress"><div class="tp-head"><span class="tp-text">${esc(p.text || '执行中…')}</span><span class="tp-pct">${Math.round(p.percent || 0)}%</span></div><div class="tp-track"><div class="tp-fill" style="width:${Math.max(2, Math.round(p.percent || 0))}%"></div></div></div>`;
  }
  if (l.message) html += `<div class="result-box ${l.status === 'failed' ? 'error' : ''}" style="margin-bottom:14px">${esc(l.message)}</div>`;
  const steps = l.steps || [];
  const lines = steps.map(s => `<div class="log-line ${esc(s.level || 'info')}"><span class="t">${fmtTime(s.t)}</span><span>${esc(s.msg)}</span></div>`).join('');
  html += `<h4 style="font-size:13px;margin:16px 0 8px">执行轨迹 <span class="muted">· ${steps.length} 条${l.status === 'running' ? ' · 实时更新中' : ''}</span></h4>` + (lines || '<div class="empty"><div class="e-ico">≡</div><div class="e-text">暂无轨迹</div></div>');
  body.innerHTML = html;
  if (keepScroll) body.scrollTop = atBottom ? body.scrollHeight : prevTop;
}
function stopDrawerPoll() { clearTimeout(drawerTimer); drawerTimer = null; }
function closeDrawer() {
  $('#drawerMask').hidden = true;
  stopDrawerPoll();
  drawerLogId = null;
}
async function pollDrawer() {
  stopDrawerPoll();
  if (!drawerLogId || $('#drawerMask').hidden) return;
  try {
    const l = await api('/logs/' + drawerLogId, { silent: true });
    if (!l || !drawerLogId) return;
    drawerData = l;
    renderDrawer(l, true);
    if (l.status === 'running') { drawerTimer = setTimeout(pollDrawer, 1200); return; }
    // 刚刚结束：刷新背后列表，让状态标签同步
    if (['logs', 'overview'].includes(S.currentView)) loadView(S.currentView, true);
  } catch (_) {
    drawerTimer = setTimeout(pollDrawer, 2500);
  }
}
async function openLogDrawer(id) {
  stopDrawerPoll();
  drawerLogId = id;
  const l = await api('/logs/' + id);
  if (!l) { drawerLogId = null; toast('日志不存在', 'error'); return; }
  drawerData = l;
  $('#drawerTitle').textContent = l.taskName + ' · 执行详情';
  renderDrawer(l, false);
  $('#drawerMask').hidden = false;
  const body = $('#drawerBody');
  if (l.status === 'running' && body.scrollHeight > body.clientHeight) body.scrollTop = body.scrollHeight;
  if (l.status === 'running') drawerTimer = setTimeout(pollDrawer, 1200);
}
$('#btnCloseDrawer').addEventListener('click', closeDrawer);
$('#drawerMask').addEventListener('click', e => { if (e.target.id === 'drawerMask') closeDrawer(); });
$('#btnCopyLog').addEventListener('click', async () => {
  if (!drawerData) return;
  const txt = logToText(drawerData);
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) await navigator.clipboard.writeText(txt);
    else throw new Error('clipboard unavailable');
    toast('已复制执行轨迹', 'success');
  } catch (_) {
    const ta = document.createElement('textarea');
    ta.value = txt; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    let ok = false; try { ok = document.execCommand('copy'); } catch (_) {}
    ta.remove();
    toast(ok ? '已复制执行轨迹' : '复制失败，请改用「下载」', ok ? 'success' : 'error');
  }
});
$('#btnDownLog').addEventListener('click', () => {
  if (!drawerData) return;
  const l = drawerData;
  const md = ['# 执行日志 · ' + (l.taskName || '任务'), '', logToText(l), ''].join('\n');
  const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
  const safeName = String(l.taskName || '任务').replace(/[\\/:*?"<>|]/g, '_').slice(0, 40);
  const stamp = String(l.startAt || '').replace(/[:T]/g, '-').slice(0, 16);
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `执行日志_${safeName}_${stamp}.md`;
  a.click(); URL.revokeObjectURL(a.href);
  toast('日志已下载为 Markdown 文件', 'success');
});
$('#btnRerunLog').addEventListener('click', async () => {
  if (!drawerData) return;
  try {
    await api('/tasks/' + drawerData.taskId + '/run', { method: 'POST' });
    toast('任务已重新启动，正在后台执行', 'success');
    closeDrawer();
    pollRunning();
    if (S.currentView === 'tasks') renderTasks();
    else if (S.currentView === 'logs') setTimeout(() => renderLogs(), 300);
    else if (S.currentView === 'overview') loadView('overview', true);
  } catch (e) { toast('重新执行失败：' + e.message, 'error'); }
});

export { renderLogs, drawerLogId, drawerTimer, drawerData, logStatusText, logToText, renderDrawer, stopDrawerPoll, closeDrawer, pollDrawer, openLogDrawer };
