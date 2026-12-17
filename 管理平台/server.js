'use strict';
const http = require('http');
const fs = require('fs');
const path = require('path');
const store = require('./lib/store');
const llm = require('./lib/llm');
const providers = require('./lib/providers');
const { testSource } = require('./lib/collector');
const engine = require('./lib/engine');
const backup = require('./lib/backup');
const secrets = require('./lib/secrets');
const researchSearch = require('./lib/research-search');
const { uid, now, maskKey } = require('./lib/util');

// 变更前自动留存一份配置快照；备份失败不得阻塞主操作
function autoBackup(reason) {
  try { backup.captureAuto(reason); } catch (e) { console.error('[backup]', e.message); }
}

const PORT = Number(process.env.PORT || 3000);
const HOST = process.env.HOST || '127.0.0.1';
const PUBLIC = path.join(__dirname, 'public');

const MIME = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon'
};
const SECURITY_HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'no-referrer',
  'X-Frame-Options': 'DENY'
};
const APP_CSP = "default-src 'self'; img-src 'self' data: https:; style-src 'self' 'unsafe-inline'; script-src 'self'; connect-src 'self'; font-src 'self' data:; object-src 'none'; base-uri 'self'; frame-ancestors 'none'";
// 研究分册为自包含单文件（内联样式与脚本），以响应头收敛来源；nonce 化留待后续
const RESEARCH_CSP = "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; object-src 'none'; base-uri 'self'";

function send(res, code, data, headers = {}) {
  const isText = typeof data === 'string';
  const body = isText ? data : JSON.stringify(data);
  const base = isText
    ? { 'Content-Type': 'text/plain; charset=utf-8' }
    : { 'Content-Type': 'application/json; charset=utf-8' };
  res.writeHead(code, { ...SECURITY_HEADERS, ...base, 'Cache-Control': 'no-store', ...headers });
  res.end(body);
}
function ok(res, data) { send(res, 200, { ok: true, data }); }
// 错误码：E_NOT_FOUND / E_VALIDATION / E_CONFLICT / E_BUSY / E_TOO_LARGE；error 字段保留兼容
function defaultCode(status) {
  if (status === 404) return 'E_NOT_FOUND';
  if (status === 409) return 'E_CONFLICT';
  if (status === 413) return 'E_TOO_LARGE';
  if (status >= 500) return 'E_INTERNAL';
  return 'E_VALIDATION';
}
function fail(res, code, msg, detail, errCode) {
  send(res, code, { ok: false, code: errCode || defaultCode(code), error: msg, detail });
}
/** @param {string} code @param {number} status @param {string} msg */
function httpError(code, status, msg) {
  const e = /** @type {any} */ (new Error(msg));
  e.code = code; e.status = status;
  return e;
}

// 仅接受回环地址 Host，阻断 DNS rebinding 访问本机 API；跨源写请求要求 Origin 与 Host 同源。
function isLocalHost(req) {
  const h = String(req.headers.host || '');
  return /^(?:127\.0\.0\.1|localhost|\[::1\])(?::\d+)?$/i.test(h);
}
function isSameOrigin(req) {
  const origin = req.headers.origin;
  if (!origin) return true; // 非浏览器客户端（curl / 自动化测试）不带 Origin
  try {
    const u = new URL(origin);
    const host = String(req.headers.host || '').toLowerCase();
    return u.host.toLowerCase() === host && (u.protocol === 'http:' || u.protocol === 'https:');
  } catch (_) { return false; }
}

function body(req) {
  return new Promise((resolve, reject) => {
    let buf = '';
    req.on('data', c => {
      buf += c;
      if (buf.length > 4 * 1024 * 1024) {
        const e = httpError('E_TOO_LARGE', 413, '请求体过大');
        reject(e);
        req.destroy();
      }
    });
    req.on('end', () => {
      if (!buf) return resolve({});
      try { resolve(JSON.parse(buf)); } catch (_) { reject(httpError('E_VALIDATION', 400, '请求体不是合法 JSON')); }
    });
    req.on('error', reject);
  });
}

// 业务数据版本号或存储签名变化时才重新统计高频探针所需计数；SQLite 模式走 COUNT(*) + 计数缓存，
// JSON 模式仍按文件 mtime/size 失效，保留对运行期外部修改的可见性。
let _revCounts = { rev: -1, sig: '', value: null };
function dataCounts() {
  const rev = store.revision();
  const sig = store.signature();
  if (_revCounts.rev !== rev || _revCounts.sig !== sig || !_revCounts.value) {
    const value = store.counts();
    // 首次统计可能创建缺失的 JSON 文件，签名需在统计之后重新获取，避免下一次探针误判失效
    _revCounts = { rev: store.revision(), sig: store.signature(), value };
  }
  return { ..._revCounts.value };
}

// ---------- 配置规范化 / 密钥隔离 ----------
function normalizeLlm(curLlm) {
  const l = { ...(curLlm || {}) };
  if (!l.providerId || !l.entryId || !providers.resolveEntryMeta(l.providerId, l.entryId)) {
    const guess = providers.inferEntry(l.baseUrl);
    l.providerId = guess.providerId;
    l.entryId = guess.entryId;
  }
  /** @type {any} */
  const meta = providers.resolveEntryMeta(l.providerId, l.entryId) || {};
  l.protocol = l.protocol || meta.protocol || 'openai';
  l.authStyle = l.authStyle || meta.authStyle || 'bearer';
  l.thinkingMode = l.thinkingMode || meta.thinkingMode || 'none';
  l.reasoningEffort = l.reasoningEffort || 'off';
  l.thinkingBudget = l.thinkingBudget ?? null;
  l.contextWindow = l.contextWindow ?? null;
  l.entries = l.entries && typeof l.entries === 'object' ? l.entries : {};
  return l;
}
function publicConfig() {
  const c = store.read('config');
  const l = normalizeLlm(c.llm);
  return { ...c, llm: { ...l, apiKey: l.apiKey ? maskKey(l.apiKey) : '', entries: secrets.maskEntries(l.entries) } };
}

// 模型列表缓存结构版本：列表过滤/解析逻辑变化时递增，旧缓存自动失效
const MODELS_CACHE_VERSION = 2;

// ---------- 路由 ----------
const routes = {
  'GET /api/health': async () => {
    const cfg = store.read('config');
    return {
      status: 'ok', time: now(), node: process.version, rev: store.revision(),
      storage: store.mode(),
      scheduler: store.read('state').schedulerRunning,
      running: engine.runningIds(),
      general: cfg.general,
      counts: dataCounts()
    };
  },

  'GET /api/config': async () => publicConfig(),
  'GET /api/providers': async () => providers.publicCatalog(),

  // 动态获取官方模型列表：优先实时拉取 → 24h 缓存 → 失败回退旧缓存 → 内置参考列表
  'POST /api/llm/models': async (req) => {
    const b = await body(req);
    const provider = providers.getProvider(b.providerId);
    if (!provider) throw new Error('未知服务商：' + b.providerId);
    const entry = provider.entries.find(e => e.id === b.entryId) || provider.entries[0];
    const cur = normalizeLlm(store.read('config').llm);
    const baseUrl = String(b.baseUrl || entry.baseUrl || '').trim();
    let apiKey = String(b.apiKey || '');
    if (apiKey.includes('****')) apiKey = '';
    if (!apiKey) apiKey = secrets.resolveStoredKey(cur, provider.id, entry.id, '');
    const cacheKey = provider.id + ':' + entry.id;
    const cacheAll = store.read('model-cache') || {};
    const rawCached = cacheAll[cacheKey];
    // 仅使用当前版本结构的缓存，旧版过滤逻辑产生的缓存（如 OpenCode 仅 17/23 条）自动失效
    const cached = rawCached && rawCached.version === MODELS_CACHE_VERSION ? rawCached : null;
    const sameBase = cached && cached.baseUrl === baseUrl;
    const TTL = 24 * 3600 * 1000;
    // 24h 内缓存优先（模型列表非敏感信息，无需再次要求密钥）
    if (!b.refresh && sameBase && cached && (Date.now() - Date.parse(cached.fetchedAt) < TTL)) {
      return { ...cached, source: 'cache', cached: true };
    }
    // 云端入口尚无密钥：直接返回内置参考列表，不发无效网络请求
    if (entry.requiresKey !== false && !apiKey) {
      return {
        providerId: provider.id, entryId: entry.id, baseUrl, fetchedAt: null, source: 'fallback',
        models: providers.fallbackModels(provider, entry), cached: false,
        warning: '填写该入口的 API Key 后可获取官方实时模型列表；当前展示内置参考列表，可手动输入模型 ID'
      };
    }
    try {
      const live = await providers.fetchModels(provider, entry, { apiKey, baseUrl });
      const result = { providerId: provider.id, entryId: entry.id, baseUrl, fetchedAt: now(), source: live.source || 'live', models: live.models, warning: live.warning || null, cached: false, version: MODELS_CACHE_VERSION };
      if (result.source === 'live') { cacheAll[cacheKey] = result; store.write('model-cache', cacheAll); }
      return result;
    } catch (e) {
      if (cached && sameBase) {
        return { ...cached, source: 'cache', cached: true, stale: true, warning: '实时获取失败（' + e.message + '），已展示上次缓存的模型列表' };
      }
      const fb = providers.fallbackModels(provider, entry);
      return {
        providerId: provider.id, entryId: entry.id, baseUrl, fetchedAt: null, source: 'fallback',
        models: fb, cached: false, error: e.message,
        warning: '实时获取失败：' + e.message + (fb.length ? '；已展示内置参考列表，仍可手动输入模型 ID' : '；请检查接口地址或手动输入模型 ID')
      };
    }
  },

  'POST /api/config': async (req) => {
    const b = await body(req);
    const curRaw = store.read('config');
    const cur = normalizeLlm(curRaw.llm);
    // 仅保存通用设置时 b.llm 缺省：保留现有模型参数（尤其是可空的上下文长度 / 思考预算），避免被重置为 null
    const hasLlm = !!(b.llm && typeof b.llm === 'object');
    const incoming = hasLlm ? b.llm : {};

    const provider = providers.getProvider(incoming.providerId || cur.providerId || 'custom');
    if (!provider) throw new Error('未知服务商：' + (incoming.providerId || cur.providerId));
    const entry = provider.entries.find(e => e.id === (incoming.entryId || cur.entryId)) || provider.entries[0];
    const meta = providers.resolveEntryMeta(provider.id, entry.id);
    const entryKey = provider.id + ':' + entry.id;

    const oldEntries = { ...(cur.entries || {}) };
    const oldEntry = oldEntries[entryKey];
    const incomingKey = typeof incoming.apiKey === 'string' ? incoming.apiKey : '';
    let apiKey;
    if (incomingKey && !incomingKey.includes('****')) apiKey = incomingKey;
    else if (oldEntry && oldEntry.apiKey) apiKey = oldEntry.apiKey;
    else if (cur.providerId === provider.id && cur.entryId === entry.id && cur.apiKey) apiKey = cur.apiKey;
    else apiKey = '';

    const baseUrl = llm.normalizeBase(incoming.baseUrl || ((cur.providerId === provider.id && cur.entryId === entry.id && cur.baseUrl) ? cur.baseUrl : entry.baseUrl) || cur.baseUrl);
    const numIn = (v, def, min, max, name) => {
      if (v === '' || v === null || v === undefined) return def;
      const n = Number(v);
      if (!Number.isFinite(n) || n < min || n > max) throw new Error(name + '需在 ' + min + '-' + max + ' 之间');
      return n;
    };
    const temperature = numIn(incoming.temperature, cur.temperature ?? 0.3, 0, 2, '温度');
    const maxTokens = Math.round(numIn(incoming.maxTokens, cur.maxTokens ?? 2048, 0, 200000, '最大 Token'));
    const timeoutMs = Math.round(numIn(incoming.timeoutMs, cur.timeoutMs ?? 60000, 1000, 600000, '超时'));
    const contextWindowIn = hasLlm ? incoming.contextWindow : cur.contextWindow;
    const thinkingBudgetIn = hasLlm ? incoming.thinkingBudget : cur.thinkingBudget;
    const contextWindow = contextWindowIn === '' || contextWindowIn == null ? null : (Math.round(numIn(contextWindowIn, 0, 0, 20000000, '上下文长度')) || null);
    const thinkingBudget = thinkingBudgetIn === '' || thinkingBudgetIn == null ? null : (Math.round(numIn(thinkingBudgetIn, 0, 0, 128000, '思考预算')) || null);
    const reasoningEffort = String(incoming.reasoningEffort || cur.reasoningEffort || 'off');
    if (!providers.LEVELS.includes(reasoningEffort)) throw new Error('思考等级不合法：' + reasoningEffort);
    const model = String(incoming.model ?? cur.model ?? '').trim();
    if (!model) throw new Error('模型名称不能为空');
    const enabled = incoming.enabled !== undefined ? !!incoming.enabled : !!cur.enabled;
    if (enabled && meta.requiresKey !== false && !apiKey) throw new Error('启用大模型归纳前请填写该入口的 API Key');
    const compat = String(incoming.compat || cur.compat || 'openai');

    const active = {
      providerId: provider.id, entryId: entry.id, baseUrl, apiKey, model, compat,
      protocol: meta.protocol, authStyle: meta.authStyle, thinkingMode: meta.thinkingMode,
      reasoningEffort, thinkingBudget, contextWindow, temperature, maxTokens, timeoutMs, enabled, updatedAt: now()
    };

    // 合并各入口草稿：掩码密钥保留旧值；每个入口独立保存，切换时不会串用
    const nextEntries = { ...oldEntries };
    if (incoming.entries && typeof incoming.entries === 'object') {
      for (const [k, v] of Object.entries(incoming.entries)) {
        if (!v || typeof v !== 'object') continue;
        const old = oldEntries[k] || {};
        const keyIn = typeof v.apiKey === 'string' ? v.apiKey : '';
        const keyOut = keyIn && !keyIn.includes('****') ? keyIn : (old.apiKey || '');
        let bUrl = old.baseUrl || '';
        if (v.baseUrl) { try { bUrl = llm.normalizeBase(v.baseUrl); } catch (_) { bUrl = String(v.baseUrl).trim(); } }
        nextEntries[k] = { ...old, ...v, apiKey: keyOut, baseUrl: bUrl };
      }
    }
    nextEntries[entryKey] = { ...(nextEntries[entryKey] || {}), ...active };

    const merged = { ...curRaw, llm: { ...active, entries: nextEntries, updatedAt: now() }, updatedAt: now() };
    if (b.general) {
      const g = { ...curRaw.general, ...b.general };
      const intIn = (v, min, max, name) => {
        const n = Number(v);
        if (!Number.isFinite(n) || n < min || n > max) throw new Error(name + '需在 ' + min + '-' + max + ' 之间');
        return Math.round(n);
      };
      g.logRetention = intIn(g.logRetention, 50, 2000, '日志保留条数');
      g.resultRetention = intIn(g.resultRetention, 100, 20000, '成果保留条数');
      g.pageSize = intIn(g.pageSize, 10, 100, '成果库每页条数');
      merged.general = g;
    }
    autoBackup('保存配置前');
    store.write('config', merged);
    // 保留条数调小后立即生效：裁剪多余的日志与成果
    if (b.general) {
      const g = merged.general;
      store.trimLogs(g.logRetention);
      store.trimResults(g.resultRetention);
    }
    return publicConfig();
  },

  'POST /api/config/test': async (req) => {
    const b = await body(req);
    const cur = normalizeLlm(store.read('config').llm);
    const inc = b.llm || {};
    const provider = providers.getProvider(inc.providerId || cur.providerId || 'custom');
    if (!provider) throw new Error('未知服务商：' + (inc.providerId || cur.providerId));
    const entry = provider.entries.find(e => e.id === (inc.entryId || cur.entryId)) || provider.entries[0];
    const meta = providers.resolveEntryMeta(provider.id, entry.id);
    const apiKey = secrets.resolveStoredKey(cur, provider.id, entry.id, inc.apiKey);
    const isActive = cur.providerId === provider.id && cur.entryId === entry.id;
    const cfg = {
      ...cur, ...inc, ...meta,
      providerId: provider.id, entryId: entry.id, apiKey,
      baseUrl: inc.baseUrl || (isActive && cur.baseUrl ? cur.baseUrl : meta.baseUrl) || cur.baseUrl,
      protocol: inc.protocol || meta.protocol,
      authStyle: meta.authStyle,
      thinkingMode: meta.thinkingMode
    };
    return llm.testConnection(cfg);
  },

  'GET /api/sources': async () => store.read('sources'),
  'POST /api/sources': async (req) => {
    const b = await body(req);
    if (!b.name || !b.type) throw new Error('名称与类型必填');
    const arr = store.read('sources');
    autoBackup('新建数据源前');
    const s = { id: uid('src'), name: String(b.name).slice(0, 80), type: b.type, config: b.config || {}, enabled: b.enabled !== false, createdAt: now(), description: b.description || '' };
    arr.unshift(s); store.write('sources', arr); return s;
  },
  'PUT /api/sources/:id': async (req, ctx) => {
    const b = await body(req);
    autoBackup('编辑数据源前');
    return store.update('sources', arr => {
      const i = arr.findIndex(x => x.id === ctx.id);
      if (i < 0) throw new Error('数据源不存在');
      const old = arr[i];
      // token 掩码保留
      if (b.config?.token && b.config.token.includes('****')) b.config.token = old.config?.token || '';
      Object.assign(old, { name: b.name ?? old.name, type: b.type ?? old.type, config: { ...old.config, ...(b.config || {}) }, enabled: b.enabled ?? old.enabled, description: b.description ?? old.description });
      return arr;
    });
  },
  'DELETE /api/sources/:id': async (req, ctx) => {
    autoBackup('删除数据源前');
    store.write('sources', store.read('sources').filter(x => x.id !== ctx.id));
    const tasks = store.read('tasks').map(t => ({ ...t, sourceIds: (t.sourceIds || []).filter(s => s !== ctx.id) }));
    store.write('tasks', tasks);
    return { deleted: ctx.id };
  },
  'POST /api/sources/:id/test': async (req, ctx) => {
    const s = store.read('sources').find(x => x.id === ctx.id);
    if (!s) throw new Error('数据源不存在');
    return testSource(s, store.DATA_DIR);
  },

  // ---------- 数据源配置备份与恢复 ----------
  'GET /api/backups': async () => backup.list(),
  'POST /api/backups': async (req) => {
    const b = await body(req);
    return backup.createManual(b.note);
  },
  'DELETE /api/backups/:id': async (req, ctx) => backup.remove(ctx.id),
  'POST /api/backups/:id/restore': async (req, ctx) => {
    if (engine.runningIds().length) throw httpError('E_BUSY', 409, '有任务正在运行，请等待任务结束后再恢复备份');
    return backup.restore(ctx.id);
  },
  'GET /api/backups/:id/export': async (req, ctx) => backup.exportPayload({
    snapshotId: ctx.id,
    includeSecrets: req.query.get('secrets') === '1',
    parts: String(req.query.get('parts') || '').split(',').map(s => s.trim()).filter(Boolean)
  }),
  'GET /api/backup/export': async (req) => backup.exportPayload({
    includeSecrets: req.query.get('secrets') === '1',
    parts: String(req.query.get('parts') || '').split(',').map(s => s.trim()).filter(Boolean)
  }),
  'POST /api/backup/import': async (req) => {
    if (engine.runningIds().length) throw httpError('E_BUSY', 409, '有任务正在运行，请等待任务结束后再导入备份');
    const b = await body(req);
    return backup.importPayload(b.payload || b.backup || b, { mode: b.mode || 'merge' });
  },

  // 数据同步探针：业务数据版本变化时前端自动刷新当前视图（总览 / 成果库 / 任务 / 日志 / 数据源）
  'GET /api/sync': async (req) => {
    const since = Number(req.query.get('since') || 0);
    const rev = store.revision();
    return {
      rev, changed: since !== rev, running: engine.runningIds(), serverTime: now(),
      counts: dataCounts()
    };
  },

  'GET /api/tasks': async () => {
    const tasks = store.read('tasks').map(t => ({ ...t, running: engine.isRunning(t.id), progress: engine.getProgress(t.id) }));
    return tasks;
  },
  'POST /api/tasks': async (req) => {
    const b = await body(req);
    if (!b.name) throw new Error('任务名称必填');
    if (!Array.isArray(b.sourceIds) || !b.sourceIds.length) throw new Error('至少选择一个数据源');
    const t = {
      id: uid('task'), name: String(b.name).slice(0, 80),
      description: b.description || '', enabled: b.enabled !== false,
      sourceIds: b.sourceIds, schedule: b.schedule || { type: 'manual' },
      rules: b.rules || {}, status: 'idle', runCount: 0, lastRunAt: null, lastStatus: null,
      createdAt: now(), nextRunAt: null
    };
    t.nextRunAt = t.schedule.type === 'manual' ? null : engine.scheduleNext(t);
    autoBackup('新建任务前');
    const arr = store.read('tasks'); arr.unshift(t); store.write('tasks', arr);
    return { ...t, running: false };
  },
  'PUT /api/tasks/:id': async (req, ctx) => {
    const b = await body(req);
    autoBackup('编辑任务前');
    const updated = store.update('tasks', arr => {
      const i = arr.findIndex(x => x.id === ctx.id);
      if (i < 0) throw new Error('任务不存在');
      const old = arr[i];
      Object.assign(old, {
        name: b.name ?? old.name, description: b.description ?? old.description,
        enabled: b.enabled ?? old.enabled, sourceIds: b.sourceIds ?? old.sourceIds,
        schedule: b.schedule ?? old.schedule, rules: b.rules ?? old.rules
      });
      if (old.enabled && old.schedule?.type !== 'manual') old.nextRunAt = engine.scheduleNext(old);
      else old.nextRunAt = null;
      return arr;
    });
    const t = updated.find(x => x.id === ctx.id);
    return { ...t, running: engine.isRunning(t.id) };
  },
  'DELETE /api/tasks/:id': async (req, ctx) => {
    autoBackup('删除任务前');
    store.write('tasks', store.read('tasks').filter(x => x.id !== ctx.id));
    return { deleted: ctx.id };
  },
  // 非阻塞：立即返回 { logId, status:'started' }，执行过程通过进度与日志查询
  'POST /api/tasks/:id/run': async (req, ctx) => engine.startTask(ctx.id, 'manual'),
  'POST /api/tasks/:id/toggle': async (req, ctx) => {
    autoBackup('切换任务状态前');
    return store.update('tasks', arr => {
      const t = arr.find(x => x.id === ctx.id);
      if (!t) throw new Error('任务不存在');
      t.enabled = !t.enabled;
      t.nextRunAt = (t.enabled && t.schedule?.type !== 'manual') ? engine.scheduleNext(t) : null;
      return arr;
    }).find(x => x.id === ctx.id);
  },

  // 默认不携带 steps（列表渲染不需要），仅返回 stepsCount 控制体积；?detail=1 返回完整轨迹（原语义）
  'GET /api/logs': async (req) => store.listLogs({
    taskId: req.query.get('taskId') || undefined,
    status: req.query.get('status') || undefined,
    limit: 200,
    detail: req.query.get('detail') === '1'
  }),
  // 运行中日志的实时进度保存在内存（见 lib/engine.js setProgress），返回详情时按 taskId 合并，抽屉轮询仍实时
  'GET /api/logs/:id': async (req, ctx) => {
    const l = store.getLog(ctx.id);
    if (!l) return null;
    if (l.status === 'running') {
      const p = engine.getProgress(l.taskId);
      if (p) return { ...l, progress: p };
    }
    return l;
  },
  'DELETE /api/logs': async () => { store.clearLogs(); return { cleared: true }; },

  'GET /api/results': async (req) => store.listResults({
    category: req.query.get('category') || undefined,
    taskId: req.query.get('taskId') || undefined,
    sourceId: req.query.get('sourceId') || undefined,
    q: req.query.get('q') || undefined,
    page: Math.max(1, Number(req.query.get('page') || 1)),
    size: Math.min(200, Math.max(1, Number(req.query.get('size') || 50)))
  }),
  'GET /api/results/categories': async () => store.categoryCounts(),
  'DELETE /api/results/:id': async (req, ctx) => {
    store.deleteResult(ctx.id);
    return { deleted: ctx.id };
  },

  'GET /api/overview': async () => {
    const results = store.read('results');
    const logOv = store.logOverview();
    const tasks = store.read('tasks');
    const sources = store.read('sources');
    const cfg = store.read('config');
    const cat = new Map();
    for (const r of results) cat.set(r.category || '未分类', (cat.get(r.category || '未分类') || 0) + 1);
    return {
      counts: {
        results: results.length, tasks: tasks.length, enabledTasks: tasks.filter(t => t.enabled).length,
        sources: sources.length, logs: logOv.count,
        llmConfigured: !!(cfg.llm.enabled && cfg.llm.apiKey)
      },
      categories: [...cat.entries()].map(([name, count]) => ({ name, count })).sort((a, b) => b.count - a.count).slice(0, 12),
      runsByDay: logOv.byDay.slice(-14),
      recentLogs: logOv.recent,
      running: engine.runningIds()
    };
  },

  // 全局搜索：跨任务 / 数据源 / 成果 / 日志；研究成果由前端合并检索
  'GET /api/search': async (req) => {
    const q = String(req.query.get('q') || '').trim().toLowerCase();
    if (!q) return { q: '', tasks: [], sources: [], results: { total: 0, items: [] }, logs: { total: 0, items: [] } };
    const has = s => String(s ?? '').toLowerCase().includes(q);
    const tasks = store.read('tasks')
      .filter(t => has(t.name) || has(t.description))
      .slice(0, 6)
      .map(t => ({ id: t.id, name: t.name, description: t.description || '', enabled: t.enabled !== false, schedule: t.schedule }));
    const sources = store.read('sources')
      .filter(s => {
        const c = s.config || {};
        return has(s.name) || has(s.description) || has(s.type) || has(c.query) || has(c.url) || has(c.urls) || has(c.path);
      })
      .slice(0, 6)
      .map(s => ({ id: s.id, name: s.name, type: s.type, description: s.description || '', enabled: s.enabled !== false }));
    const allResults = store.read('results').filter(r =>
      [r.title, r.summary, r.rawSummary, r.insight, r.category, r.sourceName, (r.tags || []).join(' ')].join(' ').toLowerCase().includes(q));
    const allLogs = store.searchLogs(q, 200);
    return {
      q,
      tasks,
      sources,
      results: {
        total: allResults.length,
        items: allResults.slice(0, 8).map(r => ({ id: r.id, title: r.title, summary: String(r.summary || r.rawSummary || '').slice(0, 120), category: r.category || '未分类', sourceName: r.sourceName || '', createdAt: r.createdAt }))
      },
      logs: {
        total: allLogs.length,
        items: allLogs.slice(0, 8).map(l => ({ id: l.id, taskId: l.taskId, taskName: l.taskName, status: l.status, startAt: l.startAt, message: l.message || '' }))
      }
    };
  },

  // ---------- 研究库检索与档案导出（BM25 JS 移植，与 CLI `rag search --json` 同形） ----------
  'GET /api/research/search': async (req) => {
    const q = String(req.query.get('q') || '').trim();
    if (!q) throw httpError('E_VALIDATION', 400, '检索关键词不能为空');
    const top = Math.max(1, Math.min(50, Number(req.query.get('top') || 5)));
    const kind = req.query.get('kind') || undefined;
    const r = researchSearch.search(q, { top, kind });
    return { query: r.query, target: null, hits: r.hits };
  },
  'GET /api/research/export': async (req) => {
    const id = String(req.query.get('id') || '').trim();
    if (!id) throw httpError('E_VALIDATION', 400, '档案 id 不能为空');
    const r = researchSearch.exportDossierMarkdown(id);
    if (!r) throw httpError('E_NOT_FOUND', 404, '未找到研究档案：' + id);
    return r;
  },

  'GET /api/export': async (req) => {
    const fmt = req.query.get('format') || 'md';
    const a = store.read('results');
    if (fmt === 'json') return { count: a.length, items: a };
    const lines = ['# 整理成果导出', '', '> 导出时间：' + now() + ' · 共 ' + a.length + ' 条', ''];
    const grouped = {};
    for (const r of a) { const c = r.category || '未分类'; (grouped[c] ||= []).push(r); }
    for (const [c, items] of Object.entries(grouped)) {
      lines.push('## ' + c + '（' + items.length + '）', '');
      for (const r of items) {
        lines.push('### ' + r.title);
        lines.push('');
        lines.push('- 来源：' + (r.sourceName || '-') + (r.url ? ' · [' + r.url + '](' + r.url + ')' : ''));
        lines.push('- 标签：' + (r.tags || []).join('、'));
        if (r.insight) lines.push('- 要点：' + r.insight);
        lines.push(''); lines.push(r.summary || r.rawSummary || ''); lines.push('');
      }
    }
    return { count: a.length, markdown: lines.join('\n') };
  }
};

function matchRoute(method, pathname) {
  for (const key of Object.keys(routes)) {
    const [m, p] = key.split(' ');
    if (m !== method) continue;
    const pn = p.split('/');
    const pa = pathname.split('/');
    if (pn.length !== pa.length) continue;
    const ctx = {};
    let good = true;
    for (let i = 0; i < pn.length; i++) {
      if (pn[i].startsWith(':')) ctx[pn[i].slice(1)] = decodeURIComponent(pa[i]);
      else if (pn[i] !== pa[i]) { good = false; break; }
    }
    if (good) return { handler: routes[key], ctx };
  }
  return null;
}

const server = http.createServer(async (req, res) => {
  let pathname = '';
  try {
    const u = new URL(req.url, 'http://localhost');
    pathname = u.pathname;
    if (!isLocalHost(req)) return fail(res, 403, '仅允许通过本机地址访问服务');
    if (!['GET', 'HEAD'].includes(req.method) && !isSameOrigin(req)) return fail(res, 403, '拒绝跨源写请求');
    if (pathname.startsWith('/api/')) {
      const hit = matchRoute(req.method, pathname);
      if (!hit) return fail(res, 404, '接口不存在：' + req.method + ' ' + pathname);
      // 把 query 挂到 req 上供 handler 使用
      /** @type {any} */ (req).query = u.searchParams;
      const data = await hit.handler(req, hit.ctx);
      return ok(res, data === undefined ? null : data);
    }
    // 静态资源
    let rel = pathname === '/' ? '/index.html' : pathname;
    rel = decodeURIComponent(rel);
    const idx = path.join(PUBLIC, 'index.html');
    const fp = path.join(PUBLIC, rel);
    if (!fp.startsWith(PUBLIC + path.sep) && fp !== idx) return fail(res, 403, '禁止访问');
    if (!fs.existsSync(fp) || !fs.statSync(fp).isFile()) {
      if (pathname.startsWith('/assets/')) return fail(res, 404, '资源不存在');
      if (!fs.existsSync(idx)) return send(res, 500, '前端入口缺失', { 'Content-Type': 'text/plain; charset=utf-8' });
      res.writeHead(200, { ...SECURITY_HEADERS, 'Content-Type': MIME['.html'], 'Cache-Control': 'no-store', 'Content-Security-Policy': APP_CSP });
      return res.end(fs.readFileSync(idx));
    }
    const ext = path.extname(fp).toLowerCase();
    const relNorm = rel.split(path.sep).join('/');
    const isResearchHtml = ext === '.html' && relNorm.startsWith('/research/');
    if (fp === idx || isResearchHtml) {
      // HTML 入口：入口页用严格 CSP，研究分册用收敛后的自包含 CSP；均不缓存
      res.writeHead(200, {
        ...SECURITY_HEADERS, 'Content-Type': MIME['.html'], 'Cache-Control': 'no-store',
        'Content-Security-Policy': fp === idx ? APP_CSP : RESEARCH_CSP
      });
      return res.end(fs.readFileSync(fp));
    }
    // 其余静态资源：ETag = "<mtimeMs>-<size>"，命中 If-None-Match 返回 304；Cache-Control: no-cache（可缓存但需校验）
    const st = fs.statSync(fp);
    const etag = '"' + Math.round(st.mtimeMs) + '-' + st.size + '"';
    const headers = {
      ...SECURITY_HEADERS, 'Content-Type': MIME[ext] || 'application/octet-stream',
      'Cache-Control': 'no-cache', 'ETag': etag
    };
    if (req.headers['if-none-match'] === etag) {
      res.writeHead(304, headers);
      return res.end();
    }
    res.writeHead(200, headers);
    res.end(fs.readFileSync(fp));
  } catch (e) {
    console.error('[HTTP]', req.method, pathname, e);
    const status = Number(e.status) || 400;
    fail(res, status, e.message || '服务器内部错误', process.env.DEBUG ? e.stack : undefined, e.code || defaultCode(status));
  }
});

// 供桌面版调用：显式启动，返回实际地址；浏览器版直接 node server.js 时自动启动
function start(port = PORT, host = HOST) {
  return new Promise((resolve, reject) => {
    if (server.listening) return resolve({ port: /** @type {any} */ (server.address()).port, host });
    server.once('error', reject);
    server.listen(port, host, () => {
      const actual = /** @type {any} */ (server.address()).port;
      console.log('====================================================');
      console.log(' AI 开源项目管理平台');
      console.log(' 访问地址：http://' + host + ':' + actual);
      console.log(' 数据目录：' + store.DATA_DIR);
      console.log('====================================================');
      engine.startScheduler();
      resolve({ port: actual, host });
    });
  });
}

function stop() {
  engine.stopScheduler();
  return new Promise(resolve => {
    if (!server.listening) { store.close(); return resolve(); }
    server.close(() => { store.close(); resolve(); });
  });
}

if (require.main === module) {
  start().catch(e => { console.error('服务启动失败：', e); process.exit(1); });
  process.on('SIGINT', async () => { await stop(); console.log('已安全退出'); process.exit(0); });
}
module.exports = { server, routes, start, stop, PORT, HOST };
