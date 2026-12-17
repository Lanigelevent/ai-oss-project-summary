'use strict';
import { $, $$, esc } from '../core/dom.js';
import { api, toast, confirmDialog, fmtTime } from '../core/api.js';
import { renderBackups, openSourceModal } from './backups.js';
import { openModal, closeModal } from '../core/ui.js';
import { state } from '../core/state.js';

// ============ 数据源 ============
const SRC_TYPES = { github: 'GitHub 检索', rss: 'RSS / Atom', webpage: '网页 URL', local: '本地文档' };
async function renderSources() {
  const arr = await api('/sources');
  state.sources = arr;
  const sum = $('#sourceSummary');
  if (sum) {
    if (!arr.length) sum.textContent = '暂无数据源';
    else {
      const enabled = arr.filter(s => s.enabled !== false).length;
      const byType = {};
      for (const s of arr) byType[s.type] = (byType[s.type] || 0) + 1;
      const typeTxt = Object.entries(byType).map(([k, v]) => `${SRC_TYPES[k] || k} ${v}`).join(' / ');
      sum.textContent = `共 ${arr.length} 个数据源 · 启用 ${enabled} 个 · ${typeTxt}`;
    }
  }
  renderBackups();
  if (!arr.length) {
    $('#sourceList').innerHTML = '<div class="empty"><div class="e-ico">⊞</div><div class="e-text">还没有数据源。<br>添加 GitHub 检索、RSS、网页或本地文档作为采集来源。</div><button class="btn primary" id="emptyNewSource">+ 新建第一个数据源</button></div>';
    $('#emptyNewSource')?.addEventListener('click', () => openSourceModal());
    return;
  }
  $('#sourceList').innerHTML = `<table><thead><tr><th>名称</th><th>类型</th><th>配置摘要</th><th>状态</th><th>创建时间</th><th style="width:210px">操作</th></tr></thead><tbody>${arr.map(s => {
    const cfg = s.config || {};
    const brief = s.type === 'github' ? cfg.query : s.type === 'rss' ? cfg.url : s.type === 'webpage' ? (cfg.urls || '').split('\n').filter(Boolean).length + ' 个 URL' : cfg.path;
    return `<tr><td><strong class="src-name">${esc(s.name)}</strong>${s.description ? `<div class="src-desc muted">${esc(s.description)}</div>` : ''}</td><td><span class="src-type">${SRC_TYPES[s.type] || esc(s.type)}</span></td><td><span class="muted src-brief" title="${esc(brief)}">${esc(String(brief || '—').slice(0, 42))}</span></td><td>${s.enabled ? '<span class="tag ok">启用</span>' : '<span class="tag">停用</span>'}</td><td class="muted">${fmtTime(s.createdAt)}</td><td>
      <button class="btn tiny ghost act-test" data-id="${esc(s.id)}">测试</button>
      <button class="btn tiny ghost act-edit" data-id="${esc(s.id)}">编辑</button>
      <button class="btn tiny ghost danger act-del" data-id="${esc(s.id)}">删除</button></td></tr>`;
  }).join('')}</tbody></table>`;

  $$('.act-edit', $('#sourceList')).forEach(b => b.addEventListener('click', () => openSourceModal(arr.find(x => x.id === b.dataset.id))));
  $$('.act-del', $('#sourceList')).forEach(b => b.addEventListener('click', async () => {
    if (!await confirmDialog('删除后不可恢复，引用它的任务会自动移除该来源。', { title: '删除数据源', okText: '删除', danger: true })) return;
    try { await api('/sources/' + b.dataset.id, { method: 'DELETE' }); toast('已删除', 'success'); renderSources(); }
    catch (e) { toast('删除失败：' + e.message, 'error'); }
  }));
  $$('.act-test', $('#sourceList')).forEach(b => b.addEventListener('click', async () => {
    const src = arr.find(x => x.id === b.dataset.id);
    b.disabled = true; b.textContent = '测试中…';
    try {
      const r = await api('/sources/' + b.dataset.id + '/test', { method: 'POST' });
      // 结果用模态框展示：让用户看到实际采到什么，而不是只给一句 toast
      const head = r.ok
        ? `<div class="result-box success"><strong>✓ 采集成功</strong> · 共 ${r.count} 条 · 耗时 ${r.latencyMs} ms</div>`
        : `<div class="result-box error"><strong>✕ 采集失败</strong><br>${esc(r.error)}</div>`;
      const sample = (r.sample || []).length
        ? `<div class="form-row"><label>前 ${r.sample.length} 条样本</label>${r.sample.map((s, i) =>
            `<div class="sample-item"><span class="sample-idx">${i + 1}</span><div><div class="sample-title">${esc(s.title || '(无标题)')}</div>${s.url ? `<a class="sample-url" href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.url)}</a>` : ''}</div></div>`).join('')}</div>`
        : (r.ok ? '<div class="muted" style="margin-top:10px">未返回可展示的样本。</div>' : '');
      const log = (r.log || []).length
        ? `<div class="form-row"><label>执行轨迹</label><div class="sample-log">${r.log.map(l => `<div>${esc(l)}</div>`).join('')}</div></div>`
        : '';
      openModal('测试数据源：' + (src?.name || ''), head + sample + log, [{ text: '关闭', cls: 'primary', fn: closeModal }]);
    } catch (e) { toast('测试失败：' + e.message, 'error'); }
    finally { b.disabled = false; b.textContent = '测试'; }
  }));
}

export { SRC_TYPES, renderSources };
