'use strict';
const crypto = require('crypto');

function uid(prefix = 'id') {
  return prefix + '_' + Date.now().toString(36) + '_' + crypto.randomBytes(4).toString('hex');
}
function now() { return new Date().toISOString(); }
function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }

function maskKey(k) {
  if (!k) return '';
  const s = String(k);
  if (s.length <= 10) return s.slice(0, 2) + '****';
  return s.slice(0, 6) + '****' + s.slice(-4);
}

function stripHtml(s) {
  return String(s || '')
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, ' ').trim();
}

function truncate(s, n = 240) {
  s = String(s || '');
  return s.length <= n ? s : s.slice(0, n) + '…';
}

function extractJson(text) {
  if (!text) return null;
  let t = String(text).trim();
  // 去掉 markdown 代码围栏
  t = t.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/, '').trim();
  try { return JSON.parse(t); } catch (_) {}
  // 截取第一个 { 到最后一个 }
  const a = t.indexOf('{'), b = t.lastIndexOf('}');
  if (a >= 0 && b > a) {
    try { return JSON.parse(t.slice(a, b + 1)); } catch (_) {}
  }
  // 数组
  const aa = t.indexOf('['), bb = t.lastIndexOf(']');
  if (aa >= 0 && bb > aa) {
    try { return JSON.parse(t.slice(aa, bb + 1)); } catch (_) {}
  }
  return null;
}

async function fetchWithTimeout(url, opts = {}, timeoutMs = 15000) {
  const ctl = new AbortController();
  const timer = setTimeout(() => ctl.abort(), timeoutMs);
  try {
    return await fetch(url, { ...opts, signal: ctl.signal });
  } finally {
    clearTimeout(timer);
  }
}

function safeUrl(u, allowHttp = false) {
  try {
    const x = new URL(u);
    if (x.protocol !== 'https:' && !(allowHttp && x.protocol === 'http:')) return null;
    return x;
  } catch (_) { return null; }
}

// OpenCode Go / Zen 会话标识：首次生成 UUID 并持久化到数据目录，其余请求复用（满足 x-opencode-session 路由要求）
let _ocSessionId = '';
function opencodeSessionId() {
  if (_ocSessionId) return _ocSessionId;
  const gen = () => (crypto.randomUUID ? crypto.randomUUID() : (Date.now().toString(36) + '-' + crypto.randomBytes(8).toString('hex')));
  let dir = '';
  try { dir = require('./store').DATA_DIR; } catch (_) {}
  if (dir) {
    try {
      const fsp = require('fs'); const p = require('path');
      const f = p.join(dir, 'opencode-session.txt');
      let s = '';
      try { s = String(fsp.readFileSync(f, 'utf8') || '').trim(); } catch (_) {}
      if (!s) {
        s = gen();
        try { fsp.mkdirSync(dir, { recursive: true }); fsp.writeFileSync(f, s, 'utf8'); } catch (_) {}
      }
      if (s) { _ocSessionId = s; return s; }
    } catch (_) {}
  }
  _ocSessionId = gen();
  return _ocSessionId;
}

module.exports = { uid, now, sleep, maskKey, stripHtml, truncate, extractJson, fetchWithTimeout, safeUrl, opencodeSessionId };
