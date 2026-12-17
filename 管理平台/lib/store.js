'use strict';
// 存储层（v2.0）：results / logs 固定走 SQLite（node:sqlite + WAL），config / sources / tasks / state / model-cache 保持 JSON。
// 首次启动自动把 1.x 的 results.json / logs.json 迁入 console.db（计数 + 摘要校验后旧文件改名只读保留）。
// 2.0 起不再提供 AI_CONSOLE_STORAGE=json 回退开关；运行时缺少 node:sqlite 时启动即报错。
const fs = require('fs');
const path = require('path');
const db = require('./db');

// 桌面版：由 Electron 主进程注入 AI_CONSOLE_DATA_DIR（userData，可写）；浏览器版仍用同级 data/
const DATA_DIR = process.env.AI_CONSOLE_DATA_DIR
  ? path.resolve(process.env.AI_CONSOLE_DATA_DIR)
  : path.join(__dirname, '..', 'data');
const LOCKS = new Map();
// 数据版本号：业务数据变化时递增，前端据此自动同步展示
// （state 仅记录调度心跳；model-cache 属缓存；logs 的频繁追加由运行中轮询与抽屉自带轮询负责，不触发整页刷新）
let rev = 1;
let logVersion = 0;   // 日志写入计数：纳入探针签名，保证计数缓存及时失效
const REV_FILES = new Set(['config', 'sources', 'tasks']);
const DB_TABLES = new Set(['results', 'logs']);
const JSON_SCHEMA_VERSION = 2;

let _initialized = false;
function file(name) { return path.join(DATA_DIR, name + '.json'); }

const DEFAULTS = {
  config: {
    llm: {
      baseUrl: 'https://api.openai.com/v1',
      apiKey: '',
      model: 'gpt-4o-mini',
      temperature: 0.3,
      maxTokens: 2048,
      timeoutMs: 60000,
      compat: 'openai',            // openai | dashscope | custom
      enabled: false
    },
    general: { pageSize: 30, logRetention: 500, resultRetention: 3000 },
    updatedAt: null
  },
  sources: [],
  tasks: [],
  state: { schedulerRunning: false, lastTick: null },
  'model-cache': {}
};

// ---------- JSON schema 迁移（表驱动）：缺省 _schemaVersion 视为 1 ----------
const JSON_MIGRATIONS = {
  config: v => {
    if (!v || typeof v !== 'object' || Array.isArray(v)) return v;
    v._schemaVersion = JSON_SCHEMA_VERSION;
    if (!v.general || typeof v.general !== 'object') v.general = { ...DEFAULTS.config.general };
    if (!v.llm || typeof v.llm !== 'object') v.llm = { ...DEFAULTS.config.llm };
    if (!v.llm.entries || typeof v.llm.entries !== 'object') v.llm.entries = {};
    return v;
  },
  state: v => {
    if (!v || typeof v !== 'object' || Array.isArray(v)) return v;
    v._schemaVersion = JSON_SCHEMA_VERSION;
    return v;
  }
};
function migrateJson(name, value) {
  const fn = JSON_MIGRATIONS[name];
  if (!fn || !value || typeof value !== 'object') return value;
  const ver = Number(value._schemaVersion || 1);
  if (ver >= JSON_SCHEMA_VERSION) return value;
  return fn(value);
}

// ---------- SQLite 初始化与首次迁移 ----------
function ensureInit() {
  if (_initialized) return;
  if (!db.isAvailable()) {
    throw new Error('当前运行时不可用 node:sqlite（需要 Node.js ≥ 22.13 或 Electron 内置 Node ≥ 22.13）');
  }
  db.open(path.join(DATA_DIR, 'console.db'));
  migrateFromJson();
  _initialized = true;
}
function migrateFromJson() {
  const ts = Date.now();
  for (const name of ['results', 'logs']) {
    const f = file(name);
    if (!fs.existsSync(f)) continue;
    let arr;
    try { arr = JSON.parse(fs.readFileSync(f, 'utf8')); } catch (_) { continue; }
    if (!Array.isArray(arr) || !arr.length) continue;
    if (db.count(name) > 0) continue; // 库中已有数据：不重复导入，旧文件保留
    const before = db.digestOfArr(name, arr);
    db.replaceAll(name, arr);
    const after = db.digest(name);
    if (db.count(name) !== arr.length || before !== after) {
      throw new Error(name + ' 迁移校验失败（计数或摘要不一致），已保留原 JSON 文件');
    }
    const bak = f + '.migrated-' + ts;
    fs.renameSync(f, bak);
    console.log(`[store] 已迁移 ${name}.json → console.db（${arr.length} 条，计数与摘要一致）；旧文件保留为 ${path.basename(bak)}`);
  }
}

// ---------- JSON 读写（小文件：config / sources / tasks / state / model-cache） ----------
function readJson(name) {
  const p = file(name);
  if (!fs.existsSync(p)) {
    const v = JSON.parse(JSON.stringify(DEFAULTS[name] ?? []));
    fs.mkdirSync(DATA_DIR, { recursive: true });
    fs.writeFileSync(p, JSON.stringify(v, null, 2), 'utf8');
    return v;
  }
  try {
    const v = JSON.parse(fs.readFileSync(p, 'utf8'));
    return migrateJson(name, v);
  } catch (e) {
    // 损坏文件不静默丢弃：备份后重建，避免数据丢失且服务可启动
    const bak = p + '.corrupt-' + Date.now();
    try { fs.copyFileSync(p, bak); } catch (_) { /* ignore */ }
    const v = JSON.parse(JSON.stringify(DEFAULTS[name] ?? []));
    fs.writeFileSync(p, JSON.stringify(v, null, 2), 'utf8');
    console.error(`[store] ${name}.json 解析失败，已备份至 ${bak} 并重建空数据`);
    return v;
  }
}
function writeJson(name, value) {
  const p = file(name);
  fs.mkdirSync(DATA_DIR, { recursive: true });
  const tmp = p + '.tmp-' + process.pid;
  fs.writeFileSync(tmp, JSON.stringify(value, null, 2), 'utf8');
  fs.renameSync(tmp, p);   // 原子替换，避免半写文件
  if (REV_FILES.has(name)) rev++;
  return value;
}

// ---------- 对外基础 API ----------
function read(name) {
  ensureInit();
  if (DB_TABLES.has(name)) return db.readAll(name);
  return readJson(name);
}

function write(name, value) {
  ensureInit();
  if (DB_TABLES.has(name)) {
    db.replaceAll(name, value);
    if (name === 'results') rev++;
    return value;
  }
  return writeJson(name, value);
}

// 异步写队列：DB 表直接事务写入；JSON 小文件用 fs.promises + 串行队列避免阻塞事件循环
let writeQueue = Promise.resolve();
function writeAsync(name, value) {
  ensureInit();
  if (DB_TABLES.has(name)) {
    write(name, value);
    return Promise.resolve(value);
  }
  const run = async () => {
    fs.mkdirSync(DATA_DIR, { recursive: true });
    const p = file(name);
    const tmp = p + '.tmp-' + process.pid;
    await fs.promises.writeFile(tmp, JSON.stringify(value, null, 2), 'utf8');
    await fs.promises.rename(tmp, p);
    if (REV_FILES.has(name)) rev++;
    return value;
  };
  const next = writeQueue.then(run, run);
  writeQueue = next.catch(() => {});
  return next;
}

function update(name, fn) {
  const cur = read(name);
  const next = fn(cur);
  write(name, next === undefined ? cur : next);
  return next === undefined ? cur : next;
}

// 串行化关键写操作（同一进程内）
function withLock(key, fn) {
  const prev = LOCKS.get(key) || Promise.resolve();
  let release;
  const gate = new Promise(r => { release = r; });
  const tail = prev.then(() => gate);
  LOCKS.set(key, tail);
  return prev.then(fn).finally(() => {
    release();
    if (LOCKS.get(key) === tail) LOCKS.delete(key);
  });
}

function appendLimited(name, item, limit) {
  ensureInit();
  const cap = limit || (name === 'logs' ? 500 : 3000);
  if (name === 'logs') {
    db.insertLog(item);
    db.trimLogs(cap);
    logVersion++;
    return [item];
  }
  return update(name, arr => {
    arr.unshift(item);
    if (arr.length > cap) arr.length = cap;
    return arr;
  });
}

// ---------- logs 专用 ----------
function countLogs() { ensureInit(); return db.count('logs'); }
function countResults() { ensureInit(); return db.count('results'); }
/** @param {{ taskId?: string, status?: string, limit?: number, detail?: boolean }} [opts] */
function listLogs({ taskId, status, limit = 200, detail = false } = {}) {
  ensureInit();
  return db.listLogs({ taskId, status, limit, detail });
}
function getLog(id) {
  ensureInit();
  return db.getLog(id);
}
function updateLog(id, patch) {
  ensureInit();
  logVersion++;
  return db.updateLog(id, patch);
}
function appendLogSteps(id, entries, maxSteps = 400) {
  ensureInit();
  logVersion++;
  return db.appendLogSteps(id, entries, maxSteps);
}
function trimLogs(cap) {
  ensureInit();
  logVersion++;
  return db.trimLogs(cap);
}
function clearLogs() {
  ensureInit();
  logVersion++;
  return db.clearLogs();
}
function logOverview() {
  ensureInit();
  return db.logOverview();
}
function searchLogs(q, limit = 200) {
  ensureInit();
  return db.searchLogs(q, limit);
}

// ---------- results 专用 ----------
/** @param {{ category?: string, taskId?: string, sourceId?: string, q?: string, page?: number, size?: number }} [opts] */
function listResults(opts = {}) {
  ensureInit();
  return db.listResults(opts);
}
function categoryCounts() {
  ensureInit();
  return db.categoryCounts();
}
function deleteResult(id) {
  ensureInit();
  return db.deleteResult(id);
}
function trimResults(cap) {
  ensureInit();
  return db.trimResults(cap);
}

// ---------- 探针 ----------
function counts() {
  ensureInit();
  return { sources: read('sources').length, tasks: read('tasks').length, results: countResults(), logs: countLogs() };
}
function statSig(name) {
  const p = name === '__db__' ? path.join(DATA_DIR, 'console.db') : file(name);
  const one = f => { try { const st = fs.statSync(f); return st.mtimeMs + ':' + st.size; } catch (_) { return '0'; } };
  if (name === '__db__') return one(p) + '+' + one(p + '-wal');
  return one(p);
}
function signature() {
  ensureInit();
  const parts = ['sources', 'tasks', 'config'].map(statSig);
  parts.push(statSig('__db__'));
  parts.push('lv:' + logVersion);
  return parts.join('|');
}

// 关闭底层数据库连接（进程退出 / 测试清理时释放文件句柄）
function close() {
  try { db.close(); } catch (_) { /* ignore */ }
  _initialized = false;
}

module.exports = {
  DATA_DIR, read, write, writeAsync, update, withLock, appendLimited, DEFAULTS,
  revision: () => rev, mode: () => 'sqlite', signature, counts, close,
  // logs
  countLogs, listLogs, getLog, updateLog, appendLogSteps, trimLogs, clearLogs, logOverview, searchLogs,
  // results
  countResults, listResults, categoryCounts, deleteResult, trimResults
};
