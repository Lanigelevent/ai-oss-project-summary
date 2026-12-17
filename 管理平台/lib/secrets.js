'use strict';
// 密钥掩码 / 沿用 / 脱敏 的统一实现（server / backup 共用）
const { maskKey } = require('./util');

function clone(v) { return JSON.parse(JSON.stringify(v)); }
const isMasked = v => typeof v === 'string' && v.includes('****');

// 从已存配置中找出某入口的真实密钥（忽略掩码输入）
function resolveStoredKey(cur, providerId, entryId, incomingKey) {
  const k = String(incomingKey || '');
  if (k && !isMasked(k)) return k;
  const c = cur || {};
  const ek = providerId + ':' + entryId;
  if (c.entries && c.entries[ek] && c.entries[ek].apiKey) return c.entries[ek].apiKey;
  if (c.providerId === providerId && c.entryId === entryId && c.apiKey) return c.apiKey;
  return '';
}

function maskEntries(entries) {
  const out = {};
  for (const [k, v] of Object.entries(entries || {})) {
    if (!v || typeof v !== 'object') continue;
    out[k] = { ...v, apiKey: v.apiKey ? maskKey(v.apiKey) : '' };
  }
  return out;
}

function maskConfig(cfg) {
  const c = clone(cfg || {});
  if (c.llm && typeof c.llm === 'object') {
    if (c.llm.apiKey) c.llm.apiKey = maskKey(c.llm.apiKey);
    if (c.llm.entries && typeof c.llm.entries === 'object') {
      for (const k of Object.keys(c.llm.entries)) {
        const e = c.llm.entries[k];
        if (e && e.apiKey) e.apiKey = maskKey(e.apiKey);
      }
    }
  }
  return c;
}

function maskSource(s) {
  const out = clone(s || {});
  if (out.config && typeof out.config === 'object') {
    for (const k of Object.keys(out.config)) {
      if (/token|key|secret|password/i.test(k) && typeof out.config[k] === 'string' && out.config[k]) {
        out.config[k] = maskKey(out.config[k]);
      }
    }
  }
  return out;
}
function maskSources(arr) { return (arr || []).map(maskSource); }

function mergeKey(incoming, oldKey) {
  if (typeof incoming === 'string' && incoming && !isMasked(incoming)) return incoming;
  return oldKey || '';
}

// 导入的脱敏密钥若本机没有旧值可沿用，不能把掩码串当真实密钥保存，统一清空
function stripMaskedSourceSecrets(s) {
  if (!s || !s.config || typeof s.config !== 'object') return s;
  for (const k of Object.keys(s.config)) {
    if (/token|key|secret|password/i.test(k) && isMasked(s.config[k])) s.config[k] = '';
  }
  return s;
}

function preserveConfigSecrets(incoming, oldCfg) {
  const inc = clone(incoming || {});
  const old = oldCfg || {};
  if (!inc.llm || typeof inc.llm !== 'object') return inc;
  const oldL = old.llm || {};
  const sameActive = inc.llm.providerId && inc.llm.providerId === oldL.providerId && inc.llm.entryId === oldL.entryId;
  const oldEntries = oldL.entries && typeof oldL.entries === 'object' ? oldL.entries : {};
  const ek = inc.llm.providerId && inc.llm.entryId ? inc.llm.providerId + ':' + inc.llm.entryId : '';
  let fallbackActive = '';
  if (sameActive) fallbackActive = oldL.apiKey || (ek && oldEntries[ek] && oldEntries[ek].apiKey) || '';
  else if (ek && oldEntries[ek] && oldEntries[ek].apiKey) fallbackActive = oldEntries[ek].apiKey;
  inc.llm.apiKey = mergeKey(inc.llm.apiKey, fallbackActive);
  if (inc.llm.entries && typeof inc.llm.entries === 'object') {
    for (const key of Object.keys(inc.llm.entries)) {
      const e = inc.llm.entries[key];
      if (!e || typeof e !== 'object') continue;
      const oldKey = (oldEntries[key] && oldEntries[key].apiKey) || '';
      e.apiKey = mergeKey(e.apiKey, oldKey);
    }
  }
  return inc;
}

function preserveSourceSecrets(incoming, oldSources) {
  const oldByPair = new Map();
  const oldById = new Map();
  for (const s of (oldSources || [])) {
    if (!s || typeof s !== 'object') continue;
    oldById.set(s.id, s);
    oldByPair.set(String(s.name || '') + '\u0000' + String(s.type || ''), s);
  }
  return (incoming || []).map(s => {
    const out = clone(s || {});
    if (!out.config || typeof out.config !== 'object') return out;
    const old = oldById.get(out.id) || oldByPair.get(String(out.name || '') + '\u0000' + String(out.type || ''));
    if (!old || !old.config || typeof old.config !== 'object') return out;
    for (const k of Object.keys(out.config)) {
      if (/token|key|secret|password/i.test(k) && (isMasked(out.config[k]) || out.config[k] === '' || out.config[k] == null)) {
        if (old.config[k]) out.config[k] = old.config[k];
      }
    }
    return out;
  });
}

module.exports = {
  isMasked, resolveStoredKey, maskEntries, maskConfig, maskSource, maskSources,
  mergeKey, stripMaskedSourceSecrets, preserveConfigSecrets, preserveSourceSecrets
};
