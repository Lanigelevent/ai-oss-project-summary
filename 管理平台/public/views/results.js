'use strict';
import { $, $$, esc } from '../core/dom.js';
import { api, toast, confirmDialog, fmtTime } from '../core/api.js';
import { switchView } from '../core/router.js';
import { safeHref } from './atlas.js';
import { state } from '../core/state.js';

// ============ 成果库 ============
// 仅展示有信息增量的要点：规则回退产生的模板句与摘要重复时直接省略，避免卡片重复啰嗦。
function displayInsight(r) {
  const raw = String(r.insight || '').trim();
  if (!raw) return '';
  let lead = raw.replace(/归入「[\s\S]*$/, '').trim().replace(/[。.!！?？…\s]+$/, '');
  if (/^来自.*按规则$/.test(lead)) return '';
  const sum = String(r.summary || r.rawSummary || '').trim().replace(/[。.!！?？…\s]+$/, '');
  if (!lead) return '';
  const nl = lead.toLowerCase(), ns = sum.toLowerCase();
  if (ns && (ns.startsWith(nl) || nl.startsWith(ns) || ns.includes(nl) || nl.includes(ns))) return '';
  return lead;
}
async function renderResults() {
  const pageSize = Math.max(10, Math.min(100, Number(state.general?.pageSize) || 30));
  const [cats, data] = await Promise.all([
    api('/results/categories'),
    api('/results?page=' + state.resPage + '&size=' + pageSize + (state.resCategory ? '&category=' + encodeURIComponent(state.resCategory) : '') + (state.resQ ? '&q=' + encodeURIComponent(state.resQ) : ''))
  ]);
  state.categories = cats;
  // 删除或调小每页条数后当前页可能越界：回到最后一个有效页
  if (!data.items.length && data.total > 0 && state.resPage > 1) {
    state.resPage = Math.max(1, Math.ceil(data.total / data.size));
    return renderResults();
  }
  // 「全部」显示全库总量：筛选状态下 data.total 是筛选后的数量，不能直接用
  const totalAll = cats.reduce((a, b) => a + b.count, 0);
  const sumEl = $('#resSummary');
  if (sumEl) sumEl.textContent = `共 ${totalAll} 条成果 · ${cats.length} 个分类` + (state.resCategory ? ' · 分类：' + state.resCategory : '') + (state.resQ ? ' · 关键词：' + state.resQ : '');
  $('#catFilter').innerHTML = `<span class="chip ${state.resCategory ? '' : 'active'}" data-cat="">全部 (${totalAll})</span>` +
    cats.map(c => `<span class="chip ${state.resCategory === c.name ? 'active' : ''}" data-cat="${esc(c.name)}">${esc(c.name)} (${c.count})</span>`).join('');
  $$('#catFilter .chip').forEach(el => el.addEventListener('click', () => { state.resCategory = el.dataset.cat; state.resPage = 1; renderResults(); }));

  if (!data.items.length) {
    const filtered = state.resCategory || state.resQ;
    $('#resultList').innerHTML = filtered
      ? '<div class="empty"><div class="e-ico">▤</div><div class="e-text">当前筛选条件下没有成果。</div><button class="btn ghost" id="emptyClearFilter">清除筛选</button></div>'
      : '<div class="empty"><div class="e-ico">▤</div><div class="e-text">还没有归档成果。<br>到「定时任务」执行一次任务后，结果会出现在这里。</div><button class="btn primary" id="emptyGoTasks">前往定时任务</button></div>';
    $('#emptyClearFilter')?.addEventListener('click', () => { state.resCategory = ''; state.resQ = ''; $('#resSearch').value = ''; renderResults(); });
    $('#emptyGoTasks')?.addEventListener('click', () => switchView('tasks'));
    $('#resultPager').innerHTML = '';
    return;
  }
  const TONES = { blue: '#5b9dff', violet: '#a78bfa', teal: '#2dd4bf', amber: '#f5b942', rose: '#fb7185' };
  const toneKeys = Object.keys(TONES);
  const toneOf = name => { let h = 0; for (const ch of String(name || '')) h = (h * 31 + ch.charCodeAt(0)) >>> 0; return toneKeys[h % toneKeys.length]; };
  $('#resultList').innerHTML = data.items.map(r => {
    const tone = toneOf(r.category || '未分类');
    const method = r.processedBy === 'llm' ? 'LLM 归纳' : r.processedBy === 'fallback' ? '降级归档' : '规则整理';
    const insight = displayInsight(r);
    const href = safeHref(r.url);
    return `<div class="res-card tone-${tone}" style="--cc:${TONES[tone]}">
      <div class="res-rail"></div>
      <div class="res-body">
        <div class="res-top"><span class="res-cat">${esc(r.category || '未分类')}</span>${r.sourceName ? `<span class="res-src">${esc(r.sourceName)}</span>` : ''}<span class="res-time">◷ ${fmtTime(r.createdAt || r.updatedAt)}</span><span class="res-method">${method}</span></div>
        <h4>${href ? `<a href="${esc(href)}" target="_blank" rel="noopener">${esc(r.title)}</a>` : esc(r.title)}</h4>
        <div class="sum">${esc(r.summary || r.rawSummary || '').slice(0, 400)}</div>
        ${insight ? `<div class="insight"><span class="ins-ico">✦</span><span>${esc(insight)}</span></div>` : ''}
        <div class="res-foot">
          <div class="res-tags">${(r.tags || []).map(t => `<span class="tag">${esc(t)}</span>`).join('')}</div>
          <button class="btn tiny ghost danger res-del" data-id="${esc(r.id)}" aria-label="删除成果 ${esc(r.title)}">删除</button>
        </div>
      </div>
    </div>`;
  }).join('');
  $$('.res-del', $('#resultList')).forEach(b => b.addEventListener('click', async () => {
    if (!await confirmDialog('删除后不可恢复。', { title: '删除这条成果', okText: '删除', danger: true })) return;
    try { await api('/results/' + b.dataset.id, { method: 'DELETE' }); toast('已删除', 'success'); renderResults(); }
    catch (e) { toast('删除失败：' + e.message, 'error'); }
  }));
  const pages = Math.ceil(data.total / data.size);
  $('#resultPager').innerHTML = `<button class="btn tiny ghost" id="pgPrev" ${state.resPage <= 1 ? 'disabled' : ''}>上一页</button><span>第 ${state.resPage} / ${pages} 页 · 共 ${data.total} 条</span><button class="btn tiny ghost" id="pgNext" ${state.resPage >= pages ? 'disabled' : ''}>下一页</button>`;
  $('#pgPrev')?.addEventListener('click', () => { state.resPage--; renderResults(); });
  $('#pgNext')?.addEventListener('click', () => { state.resPage++; renderResults(); });
}
let searchTimer;
$('#resSearch').addEventListener('input', e => {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(() => { state.resQ = e.target.value.trim(); state.resPage = 1; renderResults(); }, 350);
});
$('#btnExport').addEventListener('click', async () => {
  const fmt = $('#exportFmt')?.value || 'md';
  try {
    const r = await api('/export?format=' + fmt);
    const date = new Date().toISOString().slice(0, 10);
    let blob, name;
    if (fmt === 'json') {
      blob = new Blob([JSON.stringify(r.items, null, 2)], { type: 'application/json;charset=utf-8' });
      name = '整理成果_' + date + '.json';
    } else {
      blob = new Blob([r.markdown], { type: 'text/markdown;charset=utf-8' });
      name = '整理成果_' + date + '.md';
    }
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = name;
    a.click(); URL.revokeObjectURL(a.href);
    toast(`已导出 ${r.count} 条成果为 ${name}`, 'success');
  } catch (e) { toast('导出失败：' + e.message, 'error'); }
});

export { displayInsight, renderResults };
