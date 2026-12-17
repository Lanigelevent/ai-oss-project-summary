'use strict';
// 模型参数目录（models.dev 公共目录）：用于补全厂商 /models 仅返回 ID 时的上下文长度、最大输出、推理能力、免费标记等
// 策略：内置精简快照（lib/model-meta.json）保证离线可用；超过 24h 在后台刷新并写入 data/model-meta-cache.json
const fs = require('fs');
const path = require('path');
const { fetchWithTimeout } = require('./util');
const { DATA_DIR } = require('./store');

const CATALOG_URL = 'https://models.dev/api.json';
const TTL = 24 * 3600 * 1000;
const SNAPSHOT_FILE = path.join(__dirname, 'model-meta.json');
const CACHE_FILE = path.join(DATA_DIR, 'model-meta-cache.json');

// 本应用 providerId:entryId → models.dev 服务商 key（按优先级；也可回退 providerId:billing）
const SOURCE_KEYS = {
  'deepseek:billing': ['deepseek'],
  'dashscope:billing': ['alibaba-cn', 'alibaba'],
  'dashscope:tokenplan': ['alibaba-coding-plan-cn', 'alibaba-coding-plan', 'alibaba-token-plan-cn', 'alibaba-cn'],
  'dashscope:intl': ['alibaba', 'alibaba-cn'],
  'zhipu:billing': ['zhipuai'],
  'zhipu:coding': ['zhipuai-coding-plan', 'zhipuai'],
  'moonshot:billing': ['moonshotai-cn', 'moonshotai'],
  'moonshot:coding': ['kimi-code-plan-cn', 'kimi-code-plan-global', 'moonshotai-cn'],
  'volcengine:billing': ['volcengine'],
  'volcengine:coding': ['volcengine-coding-plan', 'volcengine'],
  'minimax:billing': ['minimax-cn', 'minimax'],
  'minimax:tokenplan': ['minimax-cn-coding-plan', 'minimax-cn'],
  'stepfun:billing': ['stepfun', 'stepfun-ai'],
  'sensenova:billing': ['sensenova'],
  'openai:billing': ['openai'],
  'anthropic:billing': ['anthropic'],
  'gemini:billing': ['google'],
  'azure:billing': ['openai'],
  'xai:billing': ['xai'],
  'mistral:billing': ['mistral'],
  'cohere:billing': ['cohere'],
  'perplexity:billing': ['perplexity'],
  'zai:billing': ['zai'],
  'zai:coding': ['zai-coding-plan', 'zai'],
  'openrouter:billing': ['openrouter'],
  'siliconflow:billing': ['siliconflow-cn', 'siliconflow'],
  'groq:billing': ['groq'],
  'together:billing': ['togetherai'],
  'fireworks:billing': ['fireworks-ai'],
  'opencode:chat': ['opencode'],
  'opencode:anthropic': ['opencode'],
  'opencode-go:chat': ['opencode-go'],
  'opencode-go:anthropic': ['opencode-go']
};
const NEEDED_KEYS = new Set(Object.values(SOURCE_KEYS).flat());

function slimModel(m) {
  if (!m || typeof m !== 'object') return null;
  const outMods = m.modalities && Array.isArray(m.modalities.output) ? m.modalities.output : null;
  const type = typeof m.type === 'string' ? m.type : null;
  const nonChat = (!!type && type !== 'chat' && type !== 'language') || (!!outMods && !outMods.includes('text'));
  const cost = m.cost && typeof m.cost === 'object' ? m.cost : null;
  const free = !!cost && Object.keys(cost).length > 0 && Number(cost.input) === 0 && Number(cost.output) === 0;
  const meta = {
    n: m.name || '',
    c: m.limit && Number(m.limit.context) || null,
    o: m.limit && Number(m.limit.output) || null,
    r: typeof m.reasoning === 'boolean' ? m.reasoning : null,
    t: type,
    d: m.release_date ? (Date.parse(m.release_date) || 0) : 0
  };
  if (nonChat) meta.nc = true;
  if (free) meta.f = true;
  return meta;
}

function slimCatalog(raw) {
  const providers = {};
  for (const key of NEEDED_KEYS) {
    const p = raw && raw[key];
    if (!p || !p.models || typeof p.models !== 'object') continue;
    const models = {};
    for (const [id, m] of Object.entries(p.models)) {
      const s = slimModel(m);
      if (s) models[id] = s;
    }
    providers[key] = { n: p.name || key, models };
  }
  return { source: CATALOG_URL, fetchedAt: Date.now(), providers };
}

function readJson(file) {
  try { return JSON.parse(fs.readFileSync(file, 'utf8')); } catch (_) { return null; }
}

let state = null;
let index = null;
let refreshing = null;
let lastError = '';

function prepare(st) {
  const map = new Map();
  for (const [key, p] of Object.entries(st.providers || {})) {
    const exact = new Map();
    const lower = new Map();
    for (const [id, meta] of Object.entries((p && p.models) || {})) {
      exact.set(id, meta);
      const low = id.toLowerCase();
      if (!lower.has(low)) lower.set(low, meta);
    }
    map.set(key, { exact, lower });
  }
  return map;
}

function ensureLoaded() {
  if (state) return state;
  const disk = readJson(CACHE_FILE);
  const snap = readJson(SNAPSHOT_FILE);
  const diskFresh = disk && disk.providers && (Date.now() - Number(disk.fetchedAt || 0) < TTL);
  if (diskFresh) {
    state = disk;
  } else {
    const cands = [disk, snap].filter(x => x && x.providers && typeof x.providers === 'object');
    cands.sort((a, b) => Number(b.fetchedAt || 0) - Number(a.fetchedAt || 0));
    state = cands[0] || { source: CATALOG_URL, fetchedAt: 0, providers: {} };
    if (Date.now() - Number(state.fetchedAt || 0) >= TTL) refreshCatalog().catch(() => {});
  }
  index = prepare(state);
  return state;
}

async function refreshCatalog() {
  if (refreshing) return refreshing;
  refreshing = (async () => {
    const resp = await fetchWithTimeout(CATALOG_URL, { headers: { Accept: 'application/json', 'User-Agent': 'ai-oss-console' } }, 15000);
    if (!resp.ok) throw new Error('HTTP ' + resp.status);
    const raw = JSON.parse(await resp.text());
    const next = slimCatalog(raw);
    state = next;
    index = prepare(next);
    try {
      fs.mkdirSync(DATA_DIR, { recursive: true });
      const tmp = CACHE_FILE + '.tmp-' + process.pid;
      fs.writeFileSync(tmp, JSON.stringify(next), 'utf8');
      fs.renameSync(tmp, CACHE_FILE);
    } catch (_) {}
    return next;
  })().then(v => { lastError = ''; return v; }, e => {
    lastError = e && e.message ? e.message : String(e);
    throw e;
  }).finally(() => { refreshing = null; });
  return refreshing;
}

function lookup(providerId, entryId, modelId) {
  ensureLoaded();
  const keys = SOURCE_KEYS[providerId + ':' + entryId] || SOURCE_KEYS[providerId + ':billing'] || [];
  if (!keys.length) return null;
  const raw = String(modelId || '').trim();
  if (!raw) return null;
  const cands = [raw, raw.toLowerCase()];
  if (raw.includes(':')) {
    const base = raw.split(':')[0];
    cands.push(base, base.toLowerCase());
  }
  for (const key of keys) {
    const ix = index && index.get(key);
    if (!ix) continue;
    for (const c of cands) {
      const meta = ix.exact.get(c) || ix.lower.get(c);
      if (meta) return meta;
    }
  }
  return null;
}

function status() {
  const st = state || null;
  return {
    loaded: !!st,
    fetchedAt: st ? st.fetchedAt || 0 : 0,
    providers: st ? Object.keys(st.providers || {}).length : 0,
    refreshing: !!refreshing,
    lastError
  };
}

module.exports = { lookup, refreshCatalog, slimCatalog, status, SOURCE_KEYS, CATALOG_URL, TTL };
