'use strict';
import { $, $$, esc } from '../core/dom.js';
import { api, toast, confirmDialog, fmtTime, statusTag } from '../core/api.js';
import { switchView } from '../core/router.js';
import { openLogDrawer } from './logs.js';
import { openModal, closeModal } from '../core/ui.js';
import { pollRunning } from '../core/poll.js';
import { state } from '../core/state.js';

// ============ 定时任务 ============
function schedText(s) {
  if (!s) return '手动';
  if (s.type === 'interval') return '每 ' + s.minutes + ' 分钟';
  if (s.type === 'daily') return '每天 ' + s.time;
  if (s.type === 'weekly') return '每周' + ['日', '一', '二', '三', '四', '五', '六'][s.weekday ?? 1] + ' ' + s.time;
  return '手动触发';
}
async function renderTasks() {
  const [tasks, sources] = await Promise.all([api('/tasks'), api('/sources')]);
  state.tasks = tasks; state.sources = sources;
  if (!tasks.length) {
    $('#taskList').innerHTML = '<div class="empty"><div class="e-ico">◷</div><div class="e-text">还没有定时任务。<br>创建后即可按周期自动采集、归纳并归档。</div><button class="btn primary" id="emptyNewTask">+ 新建第一个任务</button></div>';
    $('#emptyNewTask')?.addEventListener('click', () => openTaskModal());
    return;
  }
  $('#taskList').innerHTML = tasks.map(t => {
    const srcNames = (t.sourceIds || []).map(id => sources.find(s => s.id === id)?.name).filter(Boolean);
    const prog = t.running ? (t.progress || { percent: 0, text: '执行中…' }) : null;
    const pct = prog ? Math.max(2, Math.min(100, Math.round(prog.percent || 0))) : 0;
    return `<div class="task-card ${t.enabled ? '' : 'disabled'}">
      <div class="th"><strong>${esc(t.name)}</strong>${t.running ? statusTag('running') : (t.lastStatus ? statusTag(t.lastStatus) : '<span class="tag">待运行</span>')}</div>
      <div class="desc">${esc(t.description || '无说明')}</div>
      ${prog ? `<div class="task-progress" data-progress-for="${t.id}">
        <div class="tp-head"><span class="tp-text">${esc(prog.text || '执行中…')}</span><span class="tp-pct">${Math.round(prog.percent || 0)}%</span></div>
        <div class="tp-track"><div class="tp-fill" style="width:${pct}%"></div></div>
      </div>` : ''}
      <div class="task-meta"><span>◷ ${schedText(t.schedule)}</span><span>⊞ ${srcNames.length} 个数据源</span><span>▤ ${(t.rules?.categories || []).length} 个分类</span><span>已运行 ${t.runCount || 0} 次</span></div>
      <div class="task-meta"><span>下次：${t.schedule?.type === 'manual' || !t.nextRunAt ? '手动触发' : fmtTime(t.nextRunAt)}</span><span>上次：${fmtTime(t.lastRunAt)}</span></div>
      <div class="task-foot">
        <button class="btn tiny primary act-run" data-id="${t.id}" ${t.running ? 'disabled' : ''}>▶ 立即执行</button>
        <button class="btn tiny ghost act-toggle" data-id="${t.id}">${t.enabled ? '暂停' : '启用'}</button>
        <button class="btn tiny ghost act-edit" data-id="${t.id}">编辑</button>
        <button class="btn tiny ghost act-logs" data-id="${t.id}">日志</button>
        <button class="btn tiny ghost danger act-del" data-id="${t.id}">删除</button>
      </div></div>`;
  }).join('');

  $$('.act-run', $('#taskList')).forEach(b => b.addEventListener('click', async () => {
    b.disabled = true; b.textContent = '启动中…';
    try {
      // 后端已改为非阻塞启动：请求立即返回，随后由进度轮询刷新卡片
      await api('/tasks/' + b.dataset.id + '/run', { method: 'POST' });
      toast('任务已启动，正在实时显示进度', 'success');
      pollRunning();
      setTimeout(() => renderTasks(), 350);
    }
    catch (e) { toast('启动失败：' + e.message, 'error'); b.disabled = false; b.textContent = '▶ 立即执行'; }
  }));
  $$('.act-toggle', $('#taskList')).forEach(b => b.addEventListener('click', async () => {
    try { const t = await api('/tasks/' + b.dataset.id + '/toggle', { method: 'POST' }); toast(t.enabled ? '已启用' : '已暂停', 'success'); renderTasks(); }
    catch (e) { toast('操作失败：' + e.message, 'error'); }
  }));
  $$('.act-edit', $('#taskList')).forEach(b => b.addEventListener('click', () => openTaskModal(tasks.find(x => x.id === b.dataset.id))));
  $$('.act-logs', $('#taskList')).forEach(b => b.addEventListener('click', async () => {
    const logs = await api('/logs?taskId=' + b.dataset.id);
    switchView('logs');
    if (logs[0]) openLogDrawer(logs[0].id);
  }));
  $$('.act-del', $('#taskList')).forEach(b => b.addEventListener('click', async () => {
    if (!await confirmDialog('删除后不可恢复；历史成果与执行日志会保留。', { title: '删除定时任务', okText: '删除', danger: true })) return;
    try { await api('/tasks/' + b.dataset.id, { method: 'DELETE' }); toast('已删除', 'success'); renderTasks(); }
    catch (e) { toast('删除失败：' + e.message, 'error'); }
  }));
}

$('#btnNewTask').addEventListener('click', () => openTaskModal());

async function openTaskModal(t) {
  const isEdit = !!t;
  // 从总览「+ 新建任务」直接打开时 state.sources 可能尚未加载：按需拉取，避免误报「暂无数据源」
  if (!state.sources.length) {
    try { state.sources = await api('/sources'); } catch (_) {}
  }
  const sources = state.sources.length ? state.sources : [];
  const sch = t?.schedule || { type: 'interval', minutes: 120, time: '09:00', weekday: 1 };
  const rules = t?.rules || {};
  openModal(isEdit ? '编辑定时任务' : '新建定时任务', `
    <div class="form-row"><label>任务名称 <span class="req">*</span></label><input id="tName" value="${esc(t?.name || '')}" placeholder="例如：每日 AI Agent 项目搜集"></div>
    <div class="form-row"><label>说明</label><input id="tDesc" value="${esc(t?.description || '')}" placeholder="可选"></div>
    <div class="form-row"><label>采集范围（数据源）<span class="req">*</span></label>
      <div id="tSources" style="display:flex;flex-wrap:wrap;gap:10px;padding:8px 0">${sources.length ? sources.map(s => `<label class="switch" style="font-size:12px"><input type="checkbox" class="src-chk" value="${s.id}" ${(t?.sourceIds || []).includes(s.id) ? 'checked' : ''}><span></span>${esc(s.name)}</label>`).join('') : '<span class="muted">暂无数据源，请先创建</span>'}</div>
    </div>
    <div class="form-row"><label>执行周期</label>
      <select id="tSchType"><option value="manual" ${sch.type === 'manual' ? 'selected' : ''}>仅手动触发</option><option value="interval" ${sch.type === 'interval' ? 'selected' : ''}>固定间隔</option><option value="daily" ${sch.type === 'daily' ? 'selected' : ''}>每天定时</option><option value="weekly" ${sch.type === 'weekly' ? 'selected' : ''}>每周定时</option></select>
    </div>
    <div id="tSchCfg" class="form-row two">
      <div><label>间隔（分钟）</label><input id="tMinutes" type="number" value="${sch.minutes || 120}" min="1"></div>
      <div><label>时间 / 星期</label><input id="tTime" value="${sch.time || '09:00'}" placeholder="HH:MM"><select id="tWeekday" style="margin-top:6px">${['日', '一', '二', '三', '四', '五', '六'].map((d, i) => `<option value="${i}" ${(sch.weekday ?? 1) === i ? 'selected' : ''}>周${d}</option>`).join('')}</select></div>
    </div>
    <div class="form-row"><label>分类类别（每行一个）</label><textarea id="tCats" rows="4" placeholder="KV Cache&#10;多 Agent 协作&#10;无人值守任务&#10;RAG 与知识">${esc((rules.categories || []).join('\n'))}</textarea></div>
    <div class="form-row"><label>分类整理规则（提示词）</label><textarea id="tPrompt" rows="3" placeholder="按主题归类，摘要保留关键事实…">${esc(rules.prompt || '')}</textarea></div>
    <div class="form-row two"><div><label>单次最多处理条数</label><input id="tMax" type="number" value="${rules.maxItems || 30}" min="1" max="200"></div><div><label>是否启用</label><select id="tEnabled"><option value="1" ${t?.enabled !== false ? 'selected' : ''}>启用</option><option value="0" ${t?.enabled === false ? 'selected' : ''}>暂停</option></select></div></div>
    <div class="form-row switch-row"><label class="switch"><input type="checkbox" id="tCreateAnother" ${isEdit ? '' : ''}><span></span>保存后继续新建</label></div>
  `, [
    { text: '取消', cls: 'ghost', fn: closeModal },
    { text: isEdit ? '保存' : '创建任务', cls: 'primary', fn: async () => {
      const sourceIds = $$('.src-chk:checked').map(x => x.value);
      if (!$('#tName').value.trim()) { toast('任务名称必填', 'error'); return; }
      if (!sourceIds.length) { toast('至少选择一个数据源', 'error'); return; }
      const type = $('#tSchType').value;
      const schedule = { type };
      if (type === 'interval') schedule.minutes = Number($('#tMinutes').value) || 60;
      if (type === 'daily' || type === 'weekly') { schedule.time = $('#tTime').value || '09:00'; schedule.weekday = Number($('#tWeekday').value); }
      const payload = {
        name: $('#tName').value.trim(), description: $('#tDesc').value.trim(), enabled: $('#tEnabled').value === '1',
        sourceIds, schedule,
        rules: {
          categories: $('#tCats').value.split('\n').map(s => s.trim()).filter(Boolean),
          prompt: $('#tPrompt').value.trim(), maxItems: Number($('#tMax').value) || 30
        }
      };
      try {
        if (isEdit) await api('/tasks/' + t.id, { method: 'PUT', body: payload });
        else await api('/tasks', { method: 'POST', body: payload });
        toast(isEdit ? '已保存' : '任务已创建', 'success'); closeModal(); renderTasks();
      } catch (e) { toast('操作失败：' + e.message, 'error'); }
    } }
  ]);
  const syncSch = () => {
    const v = $('#tSchType').value;
    $('#tSchCfg').style.display = v === 'manual' ? 'none' : 'grid';
    $('#tMinutes').parentElement.style.display = v === 'interval' ? '' : 'none';
    $('#tTime').parentElement.style.display = (v === 'daily' || v === 'weekly') ? '' : 'none';
  };
  $('#tSchType').addEventListener('change', syncSch); syncSch();
}

export { schedText, renderTasks, openTaskModal };
