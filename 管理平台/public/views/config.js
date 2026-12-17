'use strict';
import { $, $$, esc } from '../core/dom.js';
import { api, toast, fmtTime } from '../core/api.js';
import { renderOverview } from './overview.js';
import { S, state } from '../core/state.js';

// ============ 模型配置（服务商 → 入口 → 密钥 → 模型；高级参数默认折叠） ============
let providerCatalog = null;
const CFG_LEVEL_LABELS = { off: '关闭', minimal: '最低', low: '低', medium: '中', high: '高', max: '最高' };
const CFG_BUDGET_MAP = { minimal: 1024, low: 2048, medium: 4096, high: 8192, max: 16000 };
const cfgState = {
  providerId: 'openai', entryId: 'billing', category: 'all', providerQuery: '',
  entries: {}, savedEntries: {}, models: {}, effort: 'off', modelSearch: '', dirty: false, touched: new Set()
};
const cfgEntryKey = (p, e) => p + ':' + e;
function cfgProvider() { return (providerCatalog?.providers || []).find(p => p.id === cfgState.providerId) || null; }
function cfgEntry() { const p = cfgProvider(); return p ? (p.entries.find(e => e.id === cfgState.entryId) || p.entries[0]) : null; }
function fmtTokens(n) {
  n = Number(n); if (!Number.isFinite(n) || n <= 0) return '—';
  if (n >= 1000000) return (n / 1000000).toFixed(1).replace(/\.0$/, '') + 'M';
  if (n >= 1000) return Math.round(n / 1000) + 'K';
  return String(n);
}
function hasStoredKey(key) { const v = cfgState.savedEntries[key]; return !!(v && v.apiKey); }

// ---------- 下拉浮层 ----------
function closePickers(keep) {
  const active = document.activeElement;
  const closeOne = (popSel, btnSel) => {
    const pop = $(popSel);
    if (!pop || pop.hidden) return;
    const hadFocus = !!active && pop.contains(active);
    pop.hidden = true;
    const btn = $(btnSel);
    if (btn) {
      btn.setAttribute('aria-expanded', 'false');
      if (hadFocus) btn.focus({ preventScroll: true });
    }
  };
  if (keep !== 'provider') closeOne('#providerPop', '#providerPickBtn');
  if (keep !== 'model') closeOne('#modelPop', '#modelPickBtn');
}
function openPicker(which) {
  closePickers(which);
  if (which === 'provider') {
    const pop = $('#providerPop'); if (!pop) return;
    pop.hidden = false; $('#providerPickBtn')?.setAttribute('aria-expanded', 'true');
    requestAnimationFrame(() => {
      const cur = $('#providerGrid .picker-opt.active'); if (cur) cur.scrollIntoView({ block: 'nearest' });
      if (window.innerWidth > 760) $('#providerSearch')?.focus();
    });
  } else {
    const pop = $('#modelPop'); if (!pop) return;
    pop.hidden = false; $('#modelPickBtn')?.setAttribute('aria-expanded', 'true');
    renderModelSection();
    requestAnimationFrame(() => {
      const cur = $('#modelList .model-item.selected'); if (cur) cur.scrollIntoView({ block: 'nearest' });
      if (window.innerWidth > 760) $('#modelSearch')?.focus();
    });
    const entry = cfgEntry();
    if (entry && !cfgState.models[cfgEntryKey(cfgState.providerId, entry.id)]) maybeAutoFetchModels();
  }
}

async function renderConfig() {
  const [cfg, catalog] = await Promise.all([api('/config'), providerCatalog ? Promise.resolve(providerCatalog) : api('/providers')]);
  providerCatalog = catalog;
  const llm = cfg.llm || {};
  const p = catalog.providers.find(x => x.id === llm.providerId) || catalog.providers.find(x => x.id === 'custom') || catalog.providers[0];
  const e = p.entries.find(x => x.id === llm.entryId) || p.entries[0];
  cfgState.providerId = p.id; cfgState.entryId = e.id;
  cfgState.category = 'all'; cfgState.providerQuery = '';
  const ps = $('#providerSearch'); if (ps) ps.value = '';
  const entries = {};
  for (const [k, v] of Object.entries(llm.entries || {})) entries[k] = { ...v };
  const activeKey = cfgEntryKey(p.id, e.id);
  const { entries: _drop, ...activeFields } = llm;
  entries[activeKey] = { ...(entries[activeKey] || {}), ...activeFields };
  cfgState.entries = entries;
  cfgState.savedEntries = JSON.parse(JSON.stringify(entries));
  cfgState.dirty = false;
  cfgState.touched = new Set();
  const ms = $('#modelSearch'); if (ms) ms.value = '';
  cfgState.modelSearch = '';
  const pc = $('#providerCountHint'); if (pc) pc.textContent = `内置 ${catalog.providers.length} 家服务商与聚合平台`;
  closePickers();
  renderProviderFilters();
  renderProviderPicker();
  renderProviderGrid();
  renderEntrySection();
  loadEntryToForm(activeKey);
  renderModelSection();
  renderThinkingAndCaps();
  renderSummary();
  $('#cfgUpdated').textContent = cfg.updatedAt ? '更新于 ' + fmtTime(cfg.updatedAt) : '尚未保存';
  $('#connResult').hidden = true;

  // 通用设置（保留策略）
  const g = cfg.general || {};
  state.general = { ...g };
  const gf = $('#genForm');
  if (gf) {
    gf.logRetention.value = g.logRetention ?? 500;
    gf.resultRetention.value = g.resultRetention ?? 3000;
    gf.pageSize.value = g.pageSize ?? 30;
  }
  maybeAutoFetchModels();
}

$('#genForm').addEventListener('submit', async e => {
  e.preventDefault();
  const f = $('#genForm');
  const g = { logRetention: Number(f.logRetention.value), resultRetention: Number(f.resultRetention.value), pageSize: Number(f.pageSize.value) };
  const errs = [];
  if (!Number.isFinite(g.logRetention) || g.logRetention < 50 || g.logRetention > 2000) errs.push('日志保留条数需在 50–2000 之间');
  if (!Number.isFinite(g.resultRetention) || g.resultRetention < 100 || g.resultRetention > 20000) errs.push('成果保留条数需在 100–20000 之间');
  if (!Number.isFinite(g.pageSize) || g.pageSize < 10 || g.pageSize > 100) errs.push('成果库每页条数需在 10–100 之间');
  if (errs.length) { toast(errs[0], 'error'); return; }
  const btn = $('button[type=submit]', f);
  btn.disabled = true; btn.textContent = '保存中…';
  try {
    const cfg = await api('/config', { method: 'POST', body: { general: g } });
    state.general = { ...cfg.general };
    f.logRetention.value = cfg.general.logRetention;
    f.resultRetention.value = cfg.general.resultRetention;
    f.pageSize.value = cfg.general.pageSize;
    toast('通用设置已保存', 'success');
  } catch (err) { toast('保存失败：' + err.message, 'error'); }
  finally { btn.disabled = false; btn.textContent = '保存通用设置'; }
});

// ---------- 服务商选择 ----------
function renderProviderFilters() {
  const cats = providerCatalog?.categories || [];
  const el = $('#providerFilters'); if (!el) return;
  el.innerHTML = cats.map(c => `<button type="button" class="chip ${cfgState.category === c.id ? 'active' : ''}" data-cat="${esc(c.id)}" aria-pressed="${cfgState.category === c.id}">${esc(c.name)}</button>`).join('');
  $$('#providerFilters .chip').forEach(ch => ch.addEventListener('click', () => {
    cfgState.category = ch.dataset.cat; renderProviderFilters(); renderProviderGrid();
  }));
}
function providerMatches(p, q) {
  if (!q) return true;
  return (p.name + ' ' + (p.en || '') + ' ' + p.sub + ' ' + (p.aliases || []).join(' ') + ' ' + p.entries.map(e => e.name + ' ' + e.badge).join(' ')).toLowerCase().includes(q);
}
function renderProviderPicker() {
  const p = cfgProvider(); if (!p) return;
  const logo = $('#providerPickLogo');
  if (logo) { logo.textContent = p.initials || 'AI'; logo.style.setProperty('--pc', p.color || '#5b9dff'); }
  const name = $('#providerPickName'); if (name) name.textContent = p.name;
  const sub = $('#providerPickSub'); if (sub) sub.textContent = p.sub;
  const side = $('#providerPickSide');
  if (side) {
    const entry = cfgEntry();
    const configured = p.entries.some(e => hasStoredKey(cfgEntryKey(p.id, e.id)));
    side.innerHTML = (entry ? `<span class="entry-badge ${esc(entry.badgeTone || 'billing')}">${esc(entry.badge)}</span>` : '')
      + (configured ? '<span class="po-dot" title="已配置密钥"></span>' : '');
  }
}
function renderProviderGrid() {
  const el = $('#providerGrid'); if (!el || !providerCatalog) return;
  const q = (cfgState.providerQuery || '').trim().toLowerCase();
  const filtered = providerCatalog.providers.filter(p => (cfgState.category === 'all' || p.category === cfgState.category) && providerMatches(p, q));
  if (!filtered.length) { el.innerHTML = '<div class="provider-empty">没有匹配的服务商，试试其他关键词或分类</div>'; return; }
  el.innerHTML = filtered.map(p => {
    const configured = p.entries.some(e => hasStoredKey(cfgEntryKey(p.id, e.id)));
    const active = p.id === cfgState.providerId;
    return `<button type="button" class="picker-opt ${active ? 'active' : ''}" data-pid="${esc(p.id)}" role="option" aria-selected="${active}">
      <span class="p-logo sm" style="--pc:${esc(p.color || '#5b9dff')}">${esc(p.initials || 'AI')}</span>
      <span class="picker-opt-main"><span class="po-name">${esc(p.name)}</span><span class="po-sub">${esc(p.sub)}</span></span>
      <span class="po-meta">${p.entries.length > 1 ? `<span class="po-tag">${p.entries.length} 个入口</span>` : ''}${configured ? '<span class="po-dot" title="已配置密钥"></span>' : ''}${active ? '<svg class="po-check"><use href="#i-check"/></svg>' : ''}</span>
    </button>`;
  }).join('');
  $$('#providerGrid .picker-opt').forEach(btn => btn.addEventListener('click', () => selectProvider(btn.dataset.pid)));
}
function selectProvider(pid) {
  const same = pid === cfgState.providerId;
  // 重置搜索与分类：下次打开显示完整列表
  cfgState.providerQuery = ''; cfgState.category = 'all';
  const psi = $('#providerSearch'); if (psi) psi.value = '';
  if (same) { closePickers(); renderProviderFilters(); renderProviderGrid(); return; }
  flushCurrentForm();
  const p = (providerCatalog?.providers || []).find(x => x.id === pid); if (!p) return;
  cfgState.providerId = pid;
  // 优先恢复该服务商下已配置过密钥/模型的入口
  const preferred = p.entries.find(e => { const v = cfgState.entries[cfgEntryKey(pid, e.id)]; return v && (v.apiKey || v.model); }) || p.entries[0];
  cfgState.entryId = preferred.id;
  cfgState.modelSearch = ''; const ms = $('#modelSearch'); if (ms) ms.value = '';
  closePickers();
  renderProviderFilters(); renderProviderPicker(); renderProviderGrid(); renderEntrySection();
  loadEntryToForm(cfgEntryKey(pid, preferred.id));
  renderModelSection(); renderThinkingAndCaps(); renderSummary(); updateDirty();
  maybeAutoFetchModels();
}

// ---------- API 入口（多入口隔离） ----------
function renderEntrySection() {
  const provider = cfgProvider(); if (!provider) return;
  const multi = provider.entries.length > 1;
  const seg = $('#entrySeg');
  if (seg) {
    seg.hidden = !multi;
    if (multi) {
      seg.innerHTML = provider.entries.map(e => {
        const key = cfgEntryKey(provider.id, e.id);
        const configured = !!(cfgState.savedEntries[key] && cfgState.savedEntries[key].apiKey);
        const active = e.id === cfgState.entryId;
        return `<button type="button" class="entry-pill ${active ? 'active' : ''}" data-eid="${esc(e.id)}" title="${esc(e.name)}" aria-pressed="${active}">
          <span>${esc(e.name)}</span><span class="entry-badge ${esc(e.badgeTone || 'billing')}">${esc(e.badge)}</span>${configured ? '<span class="ep-dot" title="已配置密钥"></span>' : ''}</button>`;
      }).join('');
      $$('#entrySeg .entry-pill').forEach(btn => btn.addEventListener('click', () => selectEntry(btn.dataset.eid)));
    }
  }
  const entry = cfgEntry(); const noteEl = $('#entryNote');
  if (noteEl && entry) {
    const warn = !!(entry.warning || (multi && entry.badgeTone === 'plan'));
    noteEl.hidden = false;
    noteEl.className = 'cfg-note' + (warn ? ' warn' : '');
    noteEl.innerHTML = `<svg><use href="#i-shield"/></svg><div>${multi ? '' : `<span class="entry-badge ${esc(entry.badgeTone || 'billing')}">${esc(entry.badge)}</span>`}${entry.warning ? `<b>注意：</b>${esc(entry.warning)} ` : ''}${esc(entry.note)}${multi ? '<span class="cn-sub">同一服务商的不同入口密钥相互独立，请确认 Key 与地址属于同一入口。</span>' : ''}</div>`;
  } else if (noteEl) noteEl.hidden = true;
}
function selectEntry(eid) {
  if (eid === cfgState.entryId) return;
  flushCurrentForm();
  cfgState.entryId = eid;
  cfgState.modelSearch = ''; const ms = $('#modelSearch'); if (ms) ms.value = '';
  renderProviderPicker(); renderEntrySection();
  loadEntryToForm(cfgEntryKey(cfgState.providerId, eid));
  renderModelSection(); renderThinkingAndCaps(); renderSummary(); updateDirty();
  maybeAutoFetchModels();
}
function loadEntryToForm(key) {
  const provider = cfgProvider(), entry = cfgEntry(), f = $('#cfgForm');
  if (!provider || !entry || !f) return;
  const saved = cfgState.entries[key] || {};
  f.baseUrl.value = saved.baseUrl || entry.baseUrl || '';
  f.apiKey.value = saved.apiKey || '';
  f.model.value = saved.model || '';
  $('#cfgModelInput').value = saved.model || '';
  f.compat.value = saved.compat || (entry.protocol === 'anthropic' ? 'anthropic' : 'openai');
  f.temperature.value = saved.temperature ?? 0.3;
  f.maxTokens.value = saved.maxTokens ?? 2048;
  f.timeoutMs.value = saved.timeoutMs ?? 60000;
  f.enabled.checked = !!saved.enabled;
  f.contextWindow.value = saved.contextWindow ?? '';
  f.thinkingBudget.value = saved.thinkingBudget ?? '';
  cfgState.effort = saved.reasoningEffort || 'off';
  $('#manualModelInput').value = saved.model || '';
  $('#connResult').hidden = true;
  updateKeyHint(); updateBaseHint(); syncEntryLinks();
}
function syncEntryLinks() {
  const entry = cfgEntry(), a = $('#entryDocsLink'); if (!a) return;
  const url = entry?.consoleUrl || entry?.docsUrl || '';
  if (!url) { a.hidden = true; return; }
  a.hidden = false; a.href = url;
  a.textContent = entry.consoleUrl ? '获取密钥 ↗' : '官方文档 ↗';
}

// ---------- 表单读写 / 脏状态 / 提示 ----------
function readCfgForm() {
  const f = $('#cfgForm');
  const numOrNull = v => (v === '' || v === null || v === undefined ? null : Number(v));
  return {
    providerId: cfgState.providerId, entryId: cfgState.entryId,
    baseUrl: f.baseUrl.value.trim(), apiKey: f.apiKey.value.trim(), model: f.model.value.trim(),
    compat: f.compat.value, temperature: Number(f.temperature.value), maxTokens: Number(f.maxTokens.value),
    timeoutMs: Number(f.timeoutMs.value), enabled: f.enabled.checked,
    reasoningEffort: cfgState.effort || 'off',
    thinkingBudget: numOrNull(f.thinkingBudget.value),
    contextWindow: numOrNull(f.contextWindow.value)
  };
}
function flushCurrentForm() {
  if (!cfgState.providerId || !cfgState.entryId) return;
  const key = cfgEntryKey(cfgState.providerId, cfgState.entryId);
  const c = readCfgForm();
  // 未保存过且用户未触碰的新入口不写入草稿，避免保存时夹带空配置
  if (!cfgState.savedEntries[key] && !cfgState.touched.has(key) && !c.apiKey) return;
  cfgState.entries[key] = { ...(cfgState.entries[key] || {}), ...c };
}
function normalizeForCompare(v) { return (v === null || v === undefined || v === '') ? '' : String(v); }
function computeDirty() {
  const key = cfgEntryKey(cfgState.providerId, cfgState.entryId);
  const saved = cfgState.savedEntries[key];
  if (!saved) {
    const cur0 = cfgState.entries[key] || {};
    const typedKey = cur0.apiKey && !String(cur0.apiKey).includes('****');
    cfgState.dirty = !!(cfgState.touched.has(key) || typedKey);
    const hint0 = $('#dirtyHint'); if (hint0) hint0.textContent = cfgState.dirty ? '● 有未保存修改' : '';
    return;
  }
  const cur = { ...(cfgState.entries[key] || {}) };
  const fields = ['baseUrl', 'model', 'compat', 'temperature', 'maxTokens', 'timeoutMs', 'enabled', 'reasoningEffort', 'thinkingBudget', 'contextWindow'];
  let dirty = false;
  for (const k of fields) if (normalizeForCompare(cur[k]) !== normalizeForCompare(saved[k])) { dirty = true; break; }
  const curKey = cur.apiKey || '', savedKey = saved.apiKey || '';
  if (!dirty && curKey && !curKey.includes('****') && curKey !== savedKey) dirty = true;
  if (!dirty && !curKey && savedKey) dirty = true;
  cfgState.dirty = dirty;
  const hint = $('#dirtyHint'); if (hint) hint.textContent = dirty ? '● 有未保存修改' : '';
}
function updateDirty() { flushCurrentForm(); computeDirty(); renderSummary(); }
function updateKeyHint() {
  const entry = cfgEntry(), f = $('#cfgForm'), val = f.apiKey.value.trim();
  const prefix = entry?.keyPrefix || '';
  const key = cfgEntryKey(cfgState.providerId, cfgState.entryId);
  const savedKey = (cfgState.savedEntries[key] && cfgState.savedEntries[key].apiKey) || '';
  let hint;
  if (entry && entry.requiresKey === false) hint = '该入口无需 API Key（本地 / 自托管服务），可留空';
  else if (val.includes('****')) hint = '已保存 ' + val + '；留空或保持掩码表示不修改';
  else if (val) hint = '已输入新密钥（尚未保存）' + (prefix ? ' · 该入口 Key 通常为 ' + prefix + ' 形式' : '');
  else if (savedKey) hint = '已保存 ' + savedKey + '；留空保存仍沿用该密钥，输入新值将覆盖';
  else hint = (prefix ? 'Key 通常为 ' + prefix + ' 形式' : '尚未填写密钥') + '；不同入口的密钥独立保存';
  $('#keyHint').textContent = hint;
}
function updateBaseHint() {
  const entry = cfgEntry(), f = $('#cfgForm'), cur = f.baseUrl.value.trim();
  const def = entry?.baseUrl || '';
  $('#baseHint').textContent = def && cur && cur !== def ? '已自定义 · 官方默认：' + def : '使用该入口官方默认地址';
}

// ---------- 模型列表与选择 ----------
function currentModelMeta() {
  const key = cfgEntryKey(cfgState.providerId, cfgState.entryId);
  const cache = cfgState.models[key];
  const id = ($('#cfgForm')?.model?.value || '').trim();
  const found = (cache?.models || []).find(m => m.id === id);
  if (found) return found;
  if (!id) return null;
  const entry = cfgEntry();
  const mode = entry?.thinkingMode || 'none';
  const levels = mode === 'none' ? ['off'] : (mode === 'anthropic' ? ['off', 'low', 'medium', 'high', 'max'] : ['off', 'low', 'medium', 'high']);
  return {
    id, name: '', contextWindow: null, maxOutput: null, custom: true,
    thinking: {
      supported: mode === 'none' ? false : null, fixed: false, levels, defaultLevel: 'off', levelLabels: null,
      note: mode === 'none' ? '该入口由模型自身决定思考行为，不传递思考等级参数' : '未在当前模型列表中（手动输入、旧模型或自定义 ID）：思考等级将按该入口协议传递，若接口报错请设为关闭'
    }
  };
}
function modelBadges(m) {
  const b = [];
  if (m.contextWindow) b.push(`<span class="mi-badge ctx">上下文 ${fmtTokens(m.contextWindow)}</span>`);
  const t = m.thinking || {};
  if (t.fixed) b.push('<span class="mi-badge fixed">固定思考</span>');
  else if (t.supported === true) b.push('<span class="mi-badge think">可调思考</span>');
  if ((m.tags || []).includes('免费')) b.push('<span class="mi-badge">免费</span>');
  return b.join('');
}
function renderModelButton() {
  const f = $('#cfgForm'); if (!f) return;
  const id = (f.model.value || '').trim();
  const idEl = $('#modelPickId'), metaEl = $('#modelPickMeta'), badgesEl = $('#modelPickBadges');
  if (!idEl || !metaEl) return;
  if (!id) {
    idEl.textContent = '选择模型'; idEl.classList.add('placeholder');
    metaEl.textContent = '从官方列表选择，或手动输入模型 ID';
    if (badgesEl) badgesEl.innerHTML = '';
    return;
  }
  idEl.textContent = id; idEl.classList.remove('placeholder');
  const cache = cfgState.models[cfgEntryKey(cfgState.providerId, cfgState.entryId)];
  const pendingList = !!(cache && cache.loading && !(cache.models && cache.models.length));
  if (pendingList) {
    metaEl.textContent = '正在获取模型列表…';
    if (badgesEl) badgesEl.innerHTML = '';
    return;
  }
  const meta = currentModelMeta();
  const mode = cfgEntry()?.thinkingMode || 'none';
  const t = meta?.thinking || {};
  const parts = [];
  if (meta?.name) parts.push(meta.name);
  if (mode === 'none') parts.push(t.fixed ? '固定思考模式' : '思考由模型自身决定');
  else if (t.fixed) parts.push('固定思考模式');
  else if (t.supported === true) parts.push('可调思考等级');
  else if (t.supported === false) parts.push('不支持思考参数');
  if (meta?.contextWindow) parts.push('上下文 ' + fmtTokens(meta.contextWindow));
  if (meta?.custom) parts.push('不在参考列表 / 自定义模型');
  metaEl.textContent = parts.join(' · ') || '已选择模型';
  if (badgesEl) badgesEl.innerHTML = meta?.custom ? '<span class="mi-badge">自定义</span>' : '';
}
function renderModelSection() {
  const provider = cfgProvider(), entry = cfgEntry(); if (!provider || !entry) return;
  const key = cfgEntryKey(provider.id, entry.id);
  const cache = cfgState.models[key];
  const curId = ($('#cfgForm').model.value || '').trim();
  const src = $('#modelSource');
  let warnHtml = '';
  if (cache && cache.loading && !(cache.models && cache.models.length)) {
    src.innerHTML = '<span class="src-badge cache">获取中…</span>';
  } else if (cache && cache.models && cache.models.length) {
    const loading = cache.loading ? ' <span class="src-badge cache">获取中…</span>' : '';
    if (cache.source === 'live') src.innerHTML = `<span class="src-badge live">官方实时</span>${loading}共 ${cache.models.length} 个模型`;
    else if (cache.source === 'cache') src.innerHTML = `<span class="src-badge ${cache.stale ? 'stale' : 'cache'}">${cache.stale ? '实时失败 · 缓存' : '官方缓存'}</span>${loading}共 ${cache.models.length} 个模型`;
    else src.innerHTML = `<span class="src-badge fallback">内置参考</span>${loading}共 ${cache.models.length} 个模型`;
    if (cache.warning) warnHtml = `<div class="mp-warn">${esc(cache.warning)}</div>`;
  } else {
    src.textContent = cache && cache.loading ? '获取中…' : '尚未获取模型列表';
  }
  const q = (cfgState.modelSearch || '').trim().toLowerCase();
  const all = (cache && cache.models) || [];
  const filtered = all.filter(m => !q || m.id.toLowerCase().includes(q) || (m.name || '').toLowerCase().includes(q));
  const MAX_SHOW = 150;
  const show = filtered.slice(0, MAX_SHOW);
  let html = warnHtml;
  if (cache && cache.loading && !all.length) {
    html += '<div class="model-empty">正在获取模型列表…</div>';
  } else if (!show.length) {
    html += `<div class="model-empty">${all.length ? '没有匹配「' + esc(q) + '」的模型，试试其他关键词' : '填写 API Key 后点击「刷新」，或在下方手动输入模型 ID'}</div>`;
  } else {
    if (curId && !all.some(m => m.id === curId)) {
      html += `<div class="model-empty" style="text-align:left;padding:9px 11px">当前模型 <code>${esc(curId)}</code> 不在列表中（可能已下线或为手动输入），可继续保留或重新选择。</div>`;
    }
    html += show.map(m => {
      const sel = m.id === curId;
      return `<button type="button" class="model-item ${sel ? 'selected' : ''}" data-mid="${esc(m.id)}" role="option" aria-selected="${sel}" title="${esc(m.id)}">
        <span class="mi-id">${esc(m.id)}</span>
        ${m.name ? `<span class="mi-name">${esc(m.name)}</span>` : ''}
        <span class="mi-badges">${modelBadges(m)}</span>
        ${sel ? '<svg class="mi-check"><use href="#i-check"/></svg>' : ''}
      </button>`;
    }).join('');
    if (filtered.length > MAX_SHOW) html += `<div class="model-empty" style="padding:8px">共 ${filtered.length} 个模型，仅显示前 ${MAX_SHOW} 个；输入关键词可缩小范围</div>`;
  }
  $('#modelList').innerHTML = html;
  $$('#modelList .model-item').forEach(btn => btn.addEventListener('click', () => { closePickers(); selectModel(btn.dataset.mid, true); }));
  renderModelButton();
}
function selectModel(id, fromList) {
  cfgState.touched.add(cfgEntryKey(cfgState.providerId, cfgState.entryId));
  // 选定后清空筛选：下次打开显示完整列表
  cfgState.modelSearch = ''; const ms = $('#modelSearch'); if (ms) ms.value = '';
  const f = $('#cfgForm');
  f.model.value = id; $('#cfgModelInput').value = id; $('#manualModelInput').value = id;
  const meta = currentModelMeta();
  const entry = cfgEntry();
  if (meta && meta.contextWindow) f.contextWindow.value = meta.contextWindow;
  else if (fromList) f.contextWindow.value = '';
  const t = meta?.thinking || {};
  if (!entry || entry.thinkingMode === 'none') cfgState.effort = 'off';
  else if (t.fixed) cfgState.effort = t.defaultLevel || 'high';
  else if (t.supported === false) cfgState.effort = 'off';
  else {
    const levels = t.levels || ['off', 'low', 'medium', 'high'];
    if (!levels.includes(cfgState.effort)) cfgState.effort = (t.defaultLevel && levels.includes(t.defaultLevel)) ? t.defaultLevel : 'off';
  }
  syncBudgetForEffort(true);
  flushCurrentForm();
  renderModelSection(); renderThinkingAndCaps(); updateDirty();
}
function syncBudgetForEffort(force) {
  const f = $('#cfgForm'), entry = cfgEntry();
  const mode = entry?.thinkingMode || 'none';
  const usesBudget = (mode === 'anthropic' || mode === 'qwen');
  const row = $('#thinkingBudgetRow');
  if (row) row.hidden = !(usesBudget && cfgState.effort !== 'off');
  if (!usesBudget) { if (force) f.thinkingBudget.value = ''; return; }
  if (cfgState.effort === 'off') { if (force) f.thinkingBudget.value = ''; return; }
  if (force || !f.thinkingBudget.value) {
    const b = CFG_BUDGET_MAP[cfgState.effort];
    if (b) f.thinkingBudget.value = b;
  }
}

// ---------- 思考等级与模型能力 ----------
function renderThinkingAndCaps() {
  const entry = cfgEntry(), f = $('#cfgForm');
  if (!entry || !f) return;
  const meta = currentModelMeta();
  const mode = entry.thinkingMode || 'none';
  const t = meta?.thinking || { supported: null, fixed: false, levels: ['off', 'low', 'medium', 'high'], defaultLevel: 'off', note: '' };
  const cache = cfgState.models[cfgEntryKey(cfgState.providerId, cfgState.entryId)];
  const pendingList = !!(cache && cache.loading && !(cache.models && cache.models.length));
  const field = $('#thinkingField'), box = $('#thinkingLevels');
  let showField = !!meta && !pendingList;
  let html = '';
  if (!meta || pendingList) {
    showField = false;
  } else if (mode === 'none' && !t.fixed) {
    showField = false;
    cfgState.effort = 'off';
  } else if (t.fixed) {
    html = '<span class="tl-fixed">固定思考模式（由模型 ID 决定，无需设置）</span>';
  } else if (t.supported === false) {
    showField = false;
    cfgState.effort = 'off';
  } else {
    const levels = t.levels && t.levels.length ? t.levels : ['off', 'low', 'medium', 'high'];
    if (!levels.includes(cfgState.effort)) cfgState.effort = levels.includes('off') ? 'off' : (t.defaultLevel || levels[0]);
    html = levels.map(lv => {
      const label = (t.levelLabels && t.levelLabels[lv]) || CFG_LEVEL_LABELS[lv] || lv;
      return `<button type="button" class="tl-btn ${cfgState.effort === lv ? 'active' : ''}" data-lv="${esc(lv)}" aria-pressed="${cfgState.effort === lv}">${esc(label)}</button>`;
    }).join('');
  }
  if (field) field.hidden = !showField;
  if (box) {
    box.innerHTML = html;
    $$('#thinkingLevels .tl-btn[data-lv]').forEach(btn => btn.addEventListener('click', () => {
      cfgState.touched.add(cfgEntryKey(cfgState.providerId, cfgState.entryId));
      cfgState.effort = btn.dataset.lv;
      syncBudgetForEffort(true);
      flushCurrentForm();
      renderThinkingAndCaps(); updateDirty();
    }));
  }
  const badge = $('#thinkingBadge');
  if (badge) badge.textContent = t.fixed ? '固定思考' : (meta && showField ? '按模型能力调节' : '');
  const hintEl = $('#thinkingHint');
  if (hintEl) hintEl.textContent = showField && meta ? (t.note || '') : '';
  syncBudgetForEffort(false);
  // 上下文提示
  const curCtx = f.contextWindow.value === '' ? null : Number(f.contextWindow.value);
  const refCtx = meta?.contextWindow || null;
  const ctxBadge = $('#ctxBadge');
  if (ctxBadge) ctxBadge.textContent = pendingList ? '' : (refCtx ? '参考 ' + fmtTokens(refCtx) : (meta ? '未标注' : ''));
  let ctxHint;
  if (pendingList) ctxHint = '正在获取官方模型列表，完成后显示上下文长度与最大输出参考';
  else if (!meta) ctxHint = '选择模型后显示其上下文长度与最大输出能力';
  else {
    const maxOut = meta.maxOutput ? '最大输出约 ' + fmtTokens(meta.maxOutput) + ' tokens' : '最大输出未标注';
    if (refCtx && curCtx && curCtx !== refCtx) ctxHint = `${maxOut}；当前已手动覆盖上下文长度（模型参考值 ${fmtTokens(refCtx)}）`;
    else if (refCtx) ctxHint = `${maxOut}；上下文长度 ${fmtTokens(refCtx)}，可手动修改并随配置保存`;
    else ctxHint = `${maxOut}；该模型未提供上下文长度参考，请按官方文档填写（可留空）`;
  }
  $('#ctxHint').textContent = ctxHint;
  $('#cfgModelInput').value = f.model.value.trim();
  renderModelButton();
}

// ---------- 头部状态摘要 ----------
function renderSummary() {
  const f = $('#cfgForm'); if (!f) return;
  const enabled = f.enabled.checked;
  const tag = $('#cfgEnabledTag');
  if (tag) { tag.textContent = enabled ? '已启用归纳' : '未启用归纳'; tag.className = 'tag' + (enabled ? ' ok' : ''); }
  const hint = $('#dirtyHint');
  if (hint) hint.textContent = cfgState.dirty ? '● 有未保存修改' : '';
}

// ---------- 模型列表获取 ----------
function maybeAutoFetchModels() {
  const provider = cfgProvider(), entry = cfgEntry(); if (!provider || !entry) return;
  const key = cfgEntryKey(provider.id, entry.id);
  if (cfgState.models[key] && !cfgState.models[key].error) { renderModelSection(); renderThinkingAndCaps(); return; }
  fetchModelsForEntry(false);
}
async function fetchModelsForEntry(force) {
  const provider = cfgProvider(), entry = cfgEntry(); if (!provider || !entry) return;
  const key = cfgEntryKey(provider.id, entry.id);
  const f = $('#cfgForm');
  const apiKeyRaw = f.apiKey.value.trim();
  const apiKey = apiKeyRaw.includes('****') ? '' : apiKeyRaw;
  const baseUrl = f.baseUrl.value.trim();
  const prev = cfgState.models[key] || {};
  cfgState.models[key] = { ...prev, loading: true, models: prev.models || [] };
  renderModelSection(); renderThinkingAndCaps();
  const btn = $('#btnFetchModels');
  if (btn) { btn.disabled = true; const sp = btn.querySelector('span'); if (sp) sp.textContent = '获取中…'; }
  try {
    const r = await api('/llm/models', { method: 'POST', body: { providerId: provider.id, entryId: entry.id, apiKey, baseUrl, refresh: !!force } });
    cfgState.models[key] = { ...r, loading: false };
    if (force) {
      if (r.source === 'live') toast(`已从官方接口获取 ${r.models.length} 个模型`, 'success');
      else if (r.source === 'cache') toast(r.stale ? '实时获取失败，已使用上次缓存' : '已加载官方模型缓存', r.stale ? 'warn' : 'success');
      else toast('已加载内置参考列表（' + r.models.length + ' 个）', 'info');
    }
  } catch (e) {
    cfgState.models[key] = { ...(cfgState.models[key] || {}), loading: false, source: 'fallback', models: (cfgState.models[key] && cfgState.models[key].models) || [], warning: '获取模型列表失败：' + e.message };
    if (force) toast('获取模型列表失败：' + e.message, 'error');
  } finally {
    const b2 = $('#btnFetchModels');
    if (b2) { b2.disabled = false; const sp = b2.querySelector('span'); if (sp) sp.textContent = '刷新'; }
    // 不自动替用户选中模型：保留空值，由用户明确选择或手动输入
    renderModelSection(); renderThinkingAndCaps(); updateDirty();
  }
}

// ---------- 事件绑定 ----------
$('#providerPickBtn')?.addEventListener('click', e => {
  e.stopPropagation();
  const pop = $('#providerPop');
  if (pop && pop.hidden) openPicker('provider'); else closePickers();
});
$('#modelPickBtn')?.addEventListener('click', e => {
  e.stopPropagation();
  const pop = $('#modelPop');
  if (pop && pop.hidden) openPicker('model'); else closePickers();
});
document.addEventListener('click', e => {
  if (!e.target || !e.target.closest || !e.target.closest('.picker')) closePickers();
});
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  const open = ($('#providerPop') && !$('#providerPop').hidden) || ($('#modelPop') && !$('#modelPop').hidden);
  if (open) { closePickers(); e.stopPropagation(); }
}, true);
$('#providerSearch')?.addEventListener('input', e => { cfgState.providerQuery = e.target.value; renderProviderGrid(); });
$('#providerSearch')?.addEventListener('keydown', e => {
  if (e.key !== 'Enter') return;
  e.preventDefault();
  const first = $('#providerGrid .picker-opt'); if (first) first.click();
});
$('#modelSearch')?.addEventListener('input', e => { cfgState.modelSearch = e.target.value; renderModelSection(); });
$('#modelSearch')?.addEventListener('keydown', e => {
  if (e.key !== 'Enter') return;
  e.preventDefault();
  const first = $('#modelList .model-item'); if (first) first.click();
});
$('#btnFetchModels')?.addEventListener('click', () => fetchModelsForEntry(true));
$('#btnUseManualModel')?.addEventListener('click', () => {
  const id = ($('#manualModelInput').value || '').trim();
  if (!id) { toast('请输入模型 ID', 'error'); return; }
  closePickers();
  selectModel(id, false);
  toast('已使用模型：' + id, 'success');
});
$('#manualModelInput')?.addEventListener('keydown', e => {
  if (e.key === 'Enter') { e.preventDefault(); $('#btnUseManualModel')?.click(); }
});
$('#btnResetBase')?.addEventListener('click', () => {
  const entry = cfgEntry(); if (!entry) return;
  cfgState.touched.add(cfgEntryKey(cfgState.providerId, cfgState.entryId));
  $('#cfgForm').baseUrl.value = entry.baseUrl || '';
  updateBaseHint(); flushCurrentForm(); computeDirty(); renderSummary();
});
$('#cfgForm')?.addEventListener('input', e => {
  const t = e.target;
  if (!t || !t.name) return;
  cfgState.touched.add(cfgEntryKey(cfgState.providerId, cfgState.entryId));
  if (t.name === 'apiKey') updateKeyHint();
  if (t.name === 'baseUrl') updateBaseHint();
  flushCurrentForm(); computeDirty();
  if (t.name === 'contextWindow') renderThinkingAndCaps();
  renderSummary();
});
$('#cfgForm')?.addEventListener('change', e => {
  const t = e.target;
  if (!t) return;
  if (t.name === 'compat') { flushCurrentForm(); computeDirty(); renderSummary(); }
});
$('#cfgForm')?.addEventListener('focusout', e => {
  const t = e.target;
  if (t && t.name === 'apiKey') {
    const v = t.value.trim();
    const key = cfgEntryKey(cfgState.providerId, cfgState.entryId);
    const cache = cfgState.models[key];
    if (v && !v.includes('****') && (!cache || cache.source !== 'live') && !cache?.loading) fetchModelsForEntry(false);
  }
});

$('#cfgForm').addEventListener('submit', async e => {
  e.preventDefault();
  flushCurrentForm();
  const c = readCfgForm();
  const provider = cfgProvider(), entry = cfgEntry();
  if (!provider || !entry) return;
  if (!c.baseUrl) return toast('接口地址不能为空', 'error');
  if (!/^https?:\/\//i.test(c.baseUrl)) return toast('接口地址须以 http:// 或 https:// 开头', 'error');
  if (!c.model) return toast('请选择或输入模型', 'error');
  const key = cfgEntryKey(provider.id, entry.id);
  const savedKeyVal = (cfgState.savedEntries[key] && cfgState.savedEntries[key].apiKey) || '';
  if (entry.requiresKey !== false && c.enabled && !c.apiKey && !savedKeyVal) return toast('启用大模型归纳前请填写该入口的 API Key', 'error');
  if (!Number.isFinite(c.timeoutMs) || c.timeoutMs < 1000) return toast('超时须 ≥ 1000 ms', 'error');
  if (c.contextWindow !== null && (!Number.isFinite(c.contextWindow) || c.contextWindow < 0)) return toast('上下文长度需为非负整数', 'error');
  const btn = $('button[type=submit]', $('#cfgForm'));
  btn.disabled = true; btn.textContent = '保存中…';
  try {
    const entries = {};
    for (const [k, v] of Object.entries(cfgState.entries)) {
      const isActive = k === key;
      if (!isActive && !cfgState.savedEntries[k] && !cfgState.touched.has(k) && !(v && v.apiKey)) continue;
      const { entries: _ignore, ...rest } = v || {};
      entries[k] = rest;
    }
    entries[key] = { ...(entries[key] || {}), ...c };
    await api('/config', { method: 'POST', body: { llm: { ...c, entries } } });
    toast('配置已保存', 'success');
    await renderConfig();
    await renderOverviewIfCurrent();
  } catch (err) { toast('保存失败：' + err.message, 'error'); }
  finally { btn.disabled = false; btn.textContent = '保存配置'; }
});

$('#btnEye').addEventListener('click', () => {
  const i = $('#cfgForm').apiKey;
  i.type = i.type === 'password' ? 'text' : 'password';
  $('#btnEye').textContent = i.type === 'password' ? '显示' : '隐藏';
});

$('#btnTestConn').addEventListener('click', async () => {
  flushCurrentForm();
  const c = readCfgForm();
  const entry = cfgEntry();
  if (!c.baseUrl) return toast('接口地址不能为空', 'error');
  if (!/^https?:\/\//i.test(c.baseUrl)) return toast('接口地址须以 http:// 或 https:// 开头', 'error');
  if (!c.model) return toast('请选择或输入模型', 'error');
  const key = cfgEntryKey(cfgState.providerId, cfgState.entryId);
  if (entry && entry.requiresKey !== false && !c.apiKey && !hasStoredKey(key)) return toast('请先填写该入口的 API Key', 'error');
  const btn = $('#btnTestConn');
  const sp = btn.querySelector('span');
  btn.disabled = true; if (sp) sp.textContent = '测试中…';
  const box = $('#connResult'); box.hidden = false; box.className = 'result-box'; box.textContent = '正在连接 ' + c.baseUrl + ' · 模型 ' + c.model + ' …';
  try {
    const r = await api('/config/test', { method: 'POST', body: { llm: c } });
    box.className = 'result-box success';
    box.innerHTML = `<strong>✓ 连接成功</strong> · ${esc(r.protocol === 'anthropic' ? 'Anthropic 原生协议' : 'OpenAI 兼容协议')}<br>延迟 ${r.latencyMs} ms · 模型 ${esc(r.model)}<br>测试回复：${esc(r.reply)}<br><span class="muted">连通性测试不启用思考等级；实际归纳时按当前思考等级设置生效。</span>`;
    toast('连接成功（' + r.latencyMs + 'ms）', 'success');
  } catch (e) {
    box.className = 'result-box error';
    box.innerHTML = `<strong>✕ 连接失败</strong><br>${esc(e.message)}<br><span class="muted">请检查接口地址、密钥归属、模型 ID 与网络可达性（注意：按量计费与 Token Plan / Coding Plan 的地址与密钥不可混用）</span>`;
    toast('连接失败：' + e.message, 'error');
  } finally { btn.disabled = false; if (sp) sp.textContent = '测试连接'; }
});

async function renderOverviewIfCurrent() { if (S.currentView === 'overview') await renderOverview(); }

export { providerCatalog, CFG_LEVEL_LABELS, CFG_BUDGET_MAP, cfgState, cfgEntryKey, cfgProvider, cfgEntry, fmtTokens, hasStoredKey, closePickers, openPicker, renderConfig, renderProviderFilters, providerMatches, renderProviderPicker, renderProviderGrid, selectProvider, renderEntrySection, selectEntry, loadEntryToForm, syncEntryLinks, readCfgForm, flushCurrentForm, normalizeForCompare, computeDirty, updateDirty, updateKeyHint, updateBaseHint, currentModelMeta, modelBadges, renderModelButton, renderModelSection, selectModel, syncBudgetForEffort, renderThinkingAndCaps, renderSummary, maybeAutoFetchModels, fetchModelsForEntry, renderOverviewIfCurrent };
