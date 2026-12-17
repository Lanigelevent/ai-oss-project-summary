'use strict';
import { $ } from './dom.js';
import { S } from './state.js';

// 错误码 → 人话提示（服务端已给出中文消息时优先保留，仅对通用码补充友好说明）
const ERROR_CODE_HINT = {
  E_NOT_FOUND: '目标不存在或已被删除',
  E_BUSY: '有任务正在运行，请稍后再试',
  E_TOO_LARGE: '请求内容过大，请精简后再试',
  E_CONFLICT: '数据状态冲突，请刷新后重试',
  E_VALIDATION: '请求参数不合法'
};

async function api(path, opts = {}) {
  // silent：后台轮询用，不触发顶部加载条，避免闪烁
  const silent = !!opts.silent || S.silentMode;
  if (!silent) loadingOn();
  try {
    const r = await fetch('/api' + path, {
      method: opts.method || 'GET',
      headers: opts.body ? { 'Content-Type': 'application/json' } : {},
      body: opts.body ? JSON.stringify(opts.body) : undefined
    });
    let j;
    try { j = await r.json(); } catch (_) {
      const e = new Error('服务返回异常（HTTP ' + r.status + '）');
      e.code = 'E_HTTP_' + r.status;
      throw e;
    }
    if (!j.ok) {
      const code = j.code || '';
      const msg = (code === 'E_BUSY' || code === 'E_TOO_LARGE') && !j.error ? ERROR_CODE_HINT[code] : (j.error || ERROR_CODE_HINT[code] || '请求失败');
      const e = new Error(msg);
      e.code = code; e.status = r.status;
      throw e;
    }
    return j.data;
  } finally {
    if (!silent) loadingOff();
  }
}

// 加载指示：同一时刻多个请求只显示一条
let loadingDepth = 0;
function loadingOn() { loadingDepth++; $('#loadingBar').hidden = false; }
function loadingOff() { loadingDepth = Math.max(0, loadingDepth - 1); if (!loadingDepth) $('#loadingBar').hidden = true; }

const TOAST_ICON = { info: 'ℹ', success: '✓', error: '✕', warn: '!' };
function toast(msg, type = 'info') {
  const el = document.createElement('div');
  el.className = 'toast ' + type;
  el.innerHTML = `<span class="t-ico">${TOAST_ICON[type] || 'ℹ'}</span><span class="t-msg"></span><button class="t-x" title="关闭">✕</button>`;
  $('.t-msg', el).textContent = msg;
  const close = () => { el.style.opacity = '0'; el.style.transition = '.3s'; setTimeout(() => el.remove(), 300); };
  $('.t-x', el).addEventListener('click', close);
  const wrap = $('#toasts');
  // 最多同时显示 5 条，避免刷屏遮挡内容
  while (wrap.children.length >= 5) wrap.firstElementChild.remove();
  wrap.appendChild(el);
  // 错误/警告停留更久，便于读完；成功提示不打断
  const ms = type === 'error' ? 8000 : type === 'warn' ? 6500 : 3600;
  setTimeout(close, ms);
}

// 应用内确认框（替代原生 confirm）：返回 Promise<boolean>
function confirmDialog(msg, opts = {}) {
  return new Promise(resolve => {
    $('#confirmTitle').textContent = opts.title || '请确认';
    $('#confirmMsg').textContent = msg;
    const foot = $('#confirmFoot');
    foot.innerHTML = '';
    const cancel = document.createElement('button');
    cancel.className = 'btn ghost'; cancel.textContent = opts.cancelText || '取消';
    const ok = document.createElement('button');
    ok.className = 'btn ' + (opts.danger ? 'danger' : 'primary');
    ok.textContent = opts.okText || '确认';
    const done = v => { $('#confirmMask').hidden = true; document.removeEventListener('keydown', onKey, true); resolve(v); };
    const onKey = e => {
      if (e.key === 'Escape') { e.stopPropagation(); done(false); }
      else if (e.key === 'Enter') { e.stopPropagation(); done(true); }
    };
    cancel.addEventListener('click', () => done(false));
    ok.addEventListener('click', () => done(true));
    foot.append(cancel, ok);
    $('#confirmMask').hidden = false;
    document.addEventListener('keydown', onKey, true);
    ok.focus();
  });
}

function fmtTime(iso) {
  if (!iso) return '—';
  const d = new Date(iso);
  return isNaN(d) ? '—' : d.toLocaleString('zh-CN', { hour12: false, month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' });
}
function statusTag(s) {
  const map = { success: ['成功', 'ok'], partial: ['部分', 'partial'], failed: ['失败', 'fail'], running: ['运行中', 'running'] };
  const [t, c] = map[s] || [s || '—', ''];
  return `<span class="tag ${c}">${s === 'running' ? '<span class="pulse"></span>' : ''}${t}</span>`;
}

export { api, loadingDepth, loadingOn, loadingOff, TOAST_ICON, toast, confirmDialog, fmtTime, statusTag };
