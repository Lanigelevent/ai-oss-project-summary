'use strict';
import { $, $$, esc } from '../core/dom.js';
import { api, fmtTime, statusTag } from '../core/api.js';
import { switchView } from '../core/router.js';
import { openLogDrawer } from './logs.js';
import { state } from '../core/state.js';

// ============ 总览 ============
function fmtShort(iso) {
  if (!iso) return '—';
  const d = new Date(iso);
  if (isNaN(d)) return '—';
  const now = new Date();
  return d.toDateString() === now.toDateString()
    ? d.toLocaleTimeString('zh-CN', { hour12: false, hour: '2-digit', minute: '2-digit' })
    : d.toLocaleDateString('zh-CN', { month: '2-digit', day: '2-digit' });
}
function overviewNextAction() {
  const o = state.overview, c = o?.counts || {};
  if (!c.llmConfigured) return { view: 'config', label: '完善模型配置' };
  if (!c.sources) return { view: 'sources', label: '添加数据源' };
  if (!c.tasks) return { view: 'tasks', label: '创建定时任务' };
  if (o?.running?.length) return { view: 'logs', label: '查看执行进度' };
  return { view: 'results', label: '浏览成果库' };
}
async function renderOverview() {
  const o = await api('/overview');
  state.overview = o;
  const c = o.counts;
  const running = o.running || [];
  const last = o.recentLogs?.[0];
  const next = overviewNextAction();

  // 工作区脉冲：用一句可执行的状态摘要替代重复的流程说明
  $('#pulseTitle').textContent = running.length
    ? `正在执行 ${running.length} 个任务`
    : (c.llmConfigured ? '工作区运行平稳' : '知识库流水线已就绪，模型归纳待启用');
  $('#pulseText').textContent = running.length
    ? '任务正在后台运行，进度会实时回写到定时任务卡片。'
    : (c.results
      ? `已归档 ${c.results} 条成果，来自 ${c.sources} 个数据源；${c.enabledTasks} 个定时任务已启用。`
      : '从配置模型、添加数据源开始，逐步建立你的自动化知识流水线。');
  $('#pulseActionText').textContent = next.label;

  const lastStatus = last ? ({ success: '成功', partial: '部分成功', failed: '失败', running: '运行中' }[last.status] || last.status) : '';
  const lastTone = !last ? 'blue' : (last.status === 'failed' ? 'rose' : last.status === 'partial' ? 'amber' : last.status === 'running' ? 'blue' : 'green');
  const stats = [
    ['归档成果', c.results, `来自 ${c.sources} 个数据源`, 'i-results', 'blue'],
    ['定时任务', c.tasks, `${c.enabledTasks} 个已启用`, 'i-clock', 'violet'],
    ['数据源', c.sources, '可用采集来源', 'i-database', 'teal'],
    ['大模型', c.llmConfigured ? '已就绪' : '未配置', c.llmConfigured ? '执行时自动归纳' : '待完成配置', 'i-cpu', c.llmConfigured ? 'green' : 'amber', !c.llmConfigured],
    ['最近执行', last ? fmtShort(last.startAt) : '暂无', last ? `${last.taskName || '任务'} · ${lastStatus}` : '尚未执行任务', 'i-activity', lastTone]
  ];
  $('#statGrid').innerHTML = stats.map(([k, v, s, icon, tone, w]) => `<div class="stat tone-${tone} ${w ? 'warn' : ''}">
    <div class="stat-top"><span class="stat-ico"><svg><use href="#${icon}"/></svg></span><span class="k">${k}</span></div>
    <div class="v">${esc(v)}</div><div class="s" title="${esc(s)}">${esc(s)}</div></div>`).join('');

  const catTotal = o.categories.reduce((n, x) => n + x.count, 0);
  const max = Math.max(1, ...o.categories.map(x => x.count));
  const distMeta = $('#catDistMeta');
  if (distMeta) distMeta.textContent = o.categories.length ? `${o.categories.length} 个分类 · 共 ${catTotal} 条` : '暂无归档成果';
  $('#catChart').innerHTML = o.categories.length
    ? o.categories.map(x => `<div class="bar-row" title="${esc(x.name)}：${x.count} 条（${Math.round(x.count / Math.max(1, catTotal) * 100)}%）"><span class="name">${esc(x.name)}</span><div class="bar-track"><div class="bar-fill" style="width:${Math.round(x.count / max * 100)}%"></div></div><span class="num">${x.count}</span></div>`).join('')
    : '<div class="empty"><div class="e-ico">▤</div><div class="e-text">执行任务并归档后，这里会按类别统计成果分布。</div></div>';

  $('#recentLogs').innerHTML = o.recentLogs.length
    ? o.recentLogs.map(l => `<div class="mini-item" data-id="${esc(l.id)}"><span class="t">${esc(l.taskName)}</span>${statusTag(l.status)}<span class="time">${fmtTime(l.startAt)}</span></div>`).join('')
    : '<div class="empty"><div class="e-ico">≡</div><div class="e-text">还没有执行记录。<br>到「定时任务」点「立即执行」即可生成。</div></div>';
  $$('#recentLogs .mini-item').forEach(el => el.addEventListener('click', () => openLogDrawer(el.dataset.id)));

  const allSteps = [
    { key: 'config', view: 'config', title: '配置大模型', desc: '填写 API 地址、密钥与模型，并测试连接', icon: 'i-cpu' },
    { key: 'sources', view: 'sources', title: '添加数据源', desc: '选择 GitHub / RSS / 网页 / 本地文档作为采集来源', icon: 'i-database' },
    { key: 'tasks', view: 'tasks', title: '创建定时任务', desc: '设置采集范围、执行周期与分类整理规则', icon: 'i-clock' },
    { key: 'results', view: 'results', title: '查看成果', desc: '任务按周期自动采集、归纳并归档，在此浏览', icon: 'i-results' }
  ];
  const done = { config: !!c.llmConfigured, sources: c.sources > 0, tasks: c.tasks > 0, results: c.results > 0 };
  const pending = allSteps.filter(s => !done[s.key]);
  const doneCount = allSteps.length - pending.length;
  const qTitle = $('#quickTitle'), qSub = $('#quickSub');
  if (pending.length) {
    if (qTitle) qTitle.textContent = '下一步';
    if (qSub) qSub.textContent = `已完成 ${doneCount} / ${allSteps.length} · 点击待办直接前往`;
    $('#quickSteps').innerHTML = pending.map(s => {
      const n = allSteps.indexOf(s) + 1;
      return `<button type="button" class="step" data-go="${s.view}"><div class="n">STEP 0${n}</div><div class="st">${s.title}</div><div class="sd">${s.desc}</div><svg class="step-arrow"><use href="#i-arrow-right"/></svg></button>`;
    }).join('');
  } else {
    if (qTitle) qTitle.textContent = '日常操作';
    if (qSub) qSub.textContent = '基础流程已就绪，可直接执行任务或查看最新成果';
    $('#quickSteps').innerHTML = [
      { view: 'tasks', title: '执行知识库任务', desc: '检查计划或手动立即执行一次同步', icon: 'i-clock' },
      { view: 'results', title: '浏览最新成果', desc: '按分类筛选、搜索或导出归档内容', icon: 'i-results' }
    ].map(s => `<button type="button" class="step" data-go="${s.view}"><div class="n">READY</div><div class="st">${s.title}</div><div class="sd">${s.desc}</div><svg class="step-arrow"><use href="#i-arrow-right"/></svg></button>`).join('');
  }
  $$('#quickSteps .step').forEach(el => el.addEventListener('click', () => switchView(el.dataset.go)));
}

export { fmtShort, overviewNextAction, renderOverview };
