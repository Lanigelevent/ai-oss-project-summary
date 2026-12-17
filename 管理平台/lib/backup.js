'use strict';
// 数据源 / 定时任务 / 模型配置 的备份与恢复
// - 自动快照：数据源、任务、配置每次变更前由 server.js 调用 captureAuto(reason)
// - 手动备份 / 列表 / 恢复 / 删除 / 导出（可选含密钥）/ 导入（合并或覆盖）
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const store = require('./store');
const { uid, now } = require('./util');
const {
  maskConfig, maskSources, preserveConfigSecrets, preserveSourceSecrets,
  stripMaskedSourceSecrets, isMasked
} = require('./secrets');

const FORMAT = 'ai-oss-console-backup';
const VERSION = 2;   // v2：快照脱敏落盘；读取兼容 v1
const MAX_SNAPSHOTS = 30;
const MAX_AUTO = 20;
const SOURCE_TYPES = ['github', 'rss', 'webpage', 'local'];
const PARTS = ['sources', 'tasks', 'config'];

function backupDir() { return path.join(store.DATA_DIR, 'backups'); }
function ensureDir() { fs.mkdirSync(backupDir(), { recursive: true }); }

function clone(v) { return JSON.parse(JSON.stringify(v)); }
function safeId(id) { return /^[A-Za-z0-9._-]{1,80}$/.test(String(id || '')); }
function stampId() {
  const d = new Date(), p = (n, l = 2) => String(n).padStart(l, '0');
  const base = `${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}-${p(d.getHours())}${p(d.getMinutes())}${p(d.getSeconds())}-${p(d.getMilliseconds(), 3)}`;
  ensureDir();
  let id = base, n = 1;
  while (fs.existsSync(path.join(backupDir(), id + '.json'))) id = base + '-' + (n++);
  return id;
}
function hashPayload(data) {
  return crypto.createHash('sha1').update(JSON.stringify(data)).digest('hex');
}
function currentData() {
  const cfg = store.read('config');
  return {
    sources: clone(store.read('sources')),
    tasks: clone(store.read('tasks')),
    config: clone(cfg)
  };
}
function countsOf(data) {
  const d = data || {};
  const llm = d.config && d.config.llm ? d.config.llm : {};
  return {
    sources: Array.isArray(d.sources) ? d.sources.length : 0,
    tasks: Array.isArray(d.tasks) ? d.tasks.length : 0,
    entries: llm.entries && typeof llm.entries === 'object' ? Object.keys(llm.entries).length : 0,
    hasConfig: !!d.config
  };
}

// ---------- 脱敏 / 保留已存密钥 统一由 lib/secrets.js 提供 ----------

// ---------- 校验 / 清洗 ----------
function str(v, max, def = '') { return typeof v === 'string' ? v.slice(0, max) : (v == null ? def : String(v).slice(0, max)); }
function cleanConfig(cfg) {
  const c = cfg && typeof cfg === 'object' && !Array.isArray(cfg) ? clone(cfg) : {};
  const g = c.general && typeof c.general === 'object' ? c.general : {};
  const int = (v, def, min, max) => {
    const n = Number(v);
    return Number.isFinite(n) ? Math.round(Math.min(max, Math.max(min, n))) : def;
  };
  c.general = {
    pageSize: int(g.pageSize, 30, 10, 100),
    logRetention: int(g.logRetention, 500, 50, 2000),
    resultRetention: int(g.resultRetention, 3000, 100, 20000)
  };
  if (!c.llm || typeof c.llm !== 'object' || Array.isArray(c.llm)) {
    c.llm = { baseUrl: 'https://api.openai.com/v1', apiKey: '', model: 'gpt-4o-mini', temperature: 0.3, maxTokens: 2048, timeoutMs: 60000, compat: 'openai', enabled: false, entries: {} };
  } else {
    if (!c.llm.entries || typeof c.llm.entries !== 'object' || Array.isArray(c.llm.entries)) c.llm.entries = {};
    if (typeof c.llm.model === 'string') c.llm.model = c.llm.model.slice(0, 120);
    if (c.llm.baseUrl != null) c.llm.baseUrl = String(c.llm.baseUrl).slice(0, 400);
    c.llm.enabled = !!c.llm.enabled;
  }
  return c;
}
/** @param {any} s @param {{ idOverride?: string }} [opts] */
function cleanSource(s, { idOverride } = {}) {
  if (!s || typeof s !== 'object') return null;
  const name = str(s.name, 80).trim();
  if (!name) return null;
  return {
    id: idOverride || (str(s.id, 64) || uid('src')),
    name,
    type: SOURCE_TYPES.includes(s.type) ? s.type : 'webpage',
    config: s.config && typeof s.config === 'object' && !Array.isArray(s.config) ? clone(s.config) : {},
    enabled: s.enabled !== false,
    createdAt: str(s.createdAt, 40) || now(),
    description: str(s.description, 400)
  };
}
function cleanSchedule(sc) {
  const s = sc && typeof sc === 'object' ? sc : {};
  if (s.type === 'interval') return { type: 'interval', minutes: Math.min(1440, Math.max(1, Math.round(Number(s.minutes) || 60))) };
  if (s.type === 'daily') return { type: 'daily', time: /^\d{2}:\d{2}$/.test(String(s.time)) ? String(s.time) : '09:00' };
  if (s.type === 'weekly') return { type: 'weekly', weekday: Math.min(6, Math.max(0, Math.round(Number(s.weekday) || 0))), time: /^\d{2}:\d{2}$/.test(String(s.time)) ? String(s.time) : '09:00' };
  return { type: 'manual' };
}
/** @param {any} t @param {{ idOverride?: string, validSourceIds?: Set<string> }} [opts] */
function cleanTask(t, { idOverride, validSourceIds } = {}) {
  if (!t || typeof t !== 'object') return null;
  const name = str(t.name, 80).trim();
  if (!name) return null;
  const ids = Array.isArray(t.sourceIds) ? t.sourceIds.map(x => str(x, 64)).filter(x => x && (!validSourceIds || validSourceIds.has(x))) : [];
  const rules = t.rules && typeof t.rules === 'object' && !Array.isArray(t.rules) ? clone(t.rules) : {};
  if (Array.isArray(rules.categories)) rules.categories = rules.categories.map(x => str(x, 40)).filter(Boolean).slice(0, 40);
  return {
    id: idOverride || (str(t.id, 64) || uid('task')),
    name,
    description: str(t.description, 400),
    enabled: t.enabled !== false,
    sourceIds: [...new Set(ids)],
    schedule: cleanSchedule(t.schedule),
    rules,
    status: 'idle',
    runCount: Number.isFinite(Number(t.runCount)) ? Math.max(0, Math.round(Number(t.runCount))) : 0,
    lastRunAt: str(t.lastRunAt, 40) || null,
    lastStatus: ['success', 'partial', 'failed'].includes(t.lastStatus) ? t.lastStatus : null,
    createdAt: str(t.createdAt, 40) || now(),
    nextRunAt: null
  };
}
function refreshNextRuns(tasks) {
  let engine = null;
  try { engine = require('./engine'); } catch (_) {}
  for (const t of tasks) {
    if (t.enabled && t.schedule && t.schedule.type !== 'manual' && engine && typeof engine.scheduleNext === 'function') {
      try { t.nextRunAt = engine.scheduleNext(t); } catch (_) { t.nextRunAt = null; }
    } else t.nextRunAt = null;
  }
  return tasks;
}

// ---------- 快照读写 ----------
function writeSnapshot({ reason, trigger, note = '', force = false }) {
  const raw = currentData();
  // 快照落盘前统一脱敏：任何快照文件都不含明文密钥；恢复/导入时由 preserve* 沿用本机真值
  const data = { sources: maskSources(raw.sources), tasks: raw.tasks, config: maskConfig(raw.config) };
  const hash = hashPayload(data);
  const existing = listSnapshots();
  const latest = existing[0];
  if (!force && latest && latest.hash === hash) return { deduped: true, snapshot: latest };
  const id = stampId();
  const snap = {
    format: FORMAT, version: VERSION, kind: 'snapshot',
    id, createdAt: now(), reason: str(reason, 80) || '手动备份', trigger: trigger === 'manual' ? 'manual' : 'auto',
    note: str(note, 160), masked: true, hash, counts: countsOf(data), data
  };
  const p = path.join(backupDir(), id + '.json');
  const tmp = p + '.tmp-' + process.pid;
  fs.writeFileSync(tmp, JSON.stringify(snap, null, 2), 'utf8');
  fs.renameSync(tmp, p);
  pruneSnapshots();
  return { deduped: false, snapshot: metaOf(snap, fs.statSync(p).size) };
}
function metaOf(snap, size) {
  return {
    id: snap.id, createdAt: snap.createdAt, reason: snap.reason || '', trigger: snap.trigger || 'auto',
    note: snap.note || '', masked: !!snap.masked, counts: snap.counts || countsOf(snap.data),
    hash: snap.hash || '', size: size || 0, kind: snap.kind || 'snapshot'
  };
}
function readSnapFile(id) {
  if (!safeId(id)) throw new Error('备份编号不合法');
  const p = path.join(backupDir(), id + '.json');
  if (!fs.existsSync(p)) throw new Error('备份不存在：' + id);
  let snap;
  try { snap = JSON.parse(fs.readFileSync(p, 'utf8')); } catch (_) { throw new Error('备份文件损坏，无法解析'); }
  if (!snap || snap.format !== FORMAT || !snap.data) throw new Error('不是有效的备份文件');
  return { snap, p, size: fs.statSync(p).size };
}
function listSnapshots() {
  const dir = backupDir();
  if (!fs.existsSync(dir)) return [];
  const out = [];
  for (const name of fs.readdirSync(dir)) {
    if (!name.endsWith('.json') || name.startsWith('.')) continue;
    const p = path.join(dir, name);
    try {
      const snap = JSON.parse(fs.readFileSync(p, 'utf8'));
      if (!snap || snap.format !== FORMAT || !snap.data) continue;
      out.push(metaOf(snap, fs.statSync(p).size));
    } catch (_) { /* 损坏文件忽略，不阻塞列表 */ }
  }
  return out.sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)) || String(b.id).localeCompare(String(a.id)));
}
function pruneSnapshots() {
  const dir = backupDir();
  if (!fs.existsSync(dir)) return;
  const metas = [];
  for (const name of fs.readdirSync(dir)) {
    if (!name.endsWith('.json') || name.startsWith('.')) continue;
    const p = path.join(dir, name);
    try {
      const snap = JSON.parse(fs.readFileSync(p, 'utf8'));
      if (!snap || snap.format !== FORMAT) continue;
      metas.push({ p, createdAt: String(snap.createdAt || ''), trigger: snap.trigger === 'manual' ? 'manual' : 'auto', id: String(snap.id || name) });
    } catch (_) { /* ignore */ }
  }
  metas.sort((a, b) => b.createdAt.localeCompare(a.createdAt) || b.id.localeCompare(a.id));
  const drop = new Set();
  let total = 0, autos = 0;
  for (const m of metas) {
    total++;
    if (m.trigger === 'auto') autos++;
    if (total > MAX_SNAPSHOTS || (m.trigger === 'auto' && autos > MAX_AUTO)) drop.add(m.p);
  }
  for (const p of drop) { try { fs.unlinkSync(p); } catch (_) {} }
}

// ---------- 对外操作 ----------
function captureAuto(reason) {
  try { return writeSnapshot({ reason, trigger: 'auto' }); }
  catch (e) { console.error('[backup] 自动备份失败：', e.message); return { error: e.message }; }
}
function createManual(note) {
  const r = writeSnapshot({ reason: note ? '手动备份：' + str(note, 60) : '手动备份', trigger: 'manual', note: str(note, 160), force: false });
  return { deduped: !!r.deduped, snapshot: r.snapshot, items: listSnapshots() };
}
function list() {
  const items = listSnapshots();
  return { items, limits: { total: MAX_SNAPSHOTS, auto: MAX_AUTO }, dir: 'backups' };
}
function remove(id) {
  if (!safeId(id)) throw new Error('备份编号不合法');
  const p = path.join(backupDir(), id + '.json');
  if (!fs.existsSync(p)) throw new Error('备份不存在');
  fs.unlinkSync(p);
  return { deleted: id };
}

function applyData(data, { mode, sourceLabel = '' }) {
  const curCfg = store.read('config');
  const curSources = store.read('sources');
  const curTasks = store.read('tasks');
  const has = k => Object.prototype.hasOwnProperty.call(data || {}, k);
  const summary = { mode, sourcesAdded: 0, sourcesSkipped: 0, sourcesReplaced: 0, tasksAdded: 0, tasksSkipped: 0, tasksReplaced: 0, configApplied: false };

  if (mode === 'merge') {
    const sources = clone(curSources);
    const knownIds = new Set(sources.map(s => s.id));
    const byPair = new Map(sources.map(s => [String(s.name) + '\u0000' + String(s.type), s]));
    const idMap = new Map();
    for (const raw of (Array.isArray(data.sources) ? data.sources : [])) {
      const clean = cleanSource(raw);
      if (!clean) { summary.sourcesSkipped++; continue; }
      const same = (clean.id && knownIds.has(clean.id) ? sources.find(s => s.id === clean.id) : null) || byPair.get(clean.name + '\u0000' + clean.type);
      if (same) {
        idMap.set(raw.id || clean.id, same.id);
        summary.sourcesSkipped++;
        continue;
      }
      if (!clean.id || knownIds.has(clean.id)) clean.id = uid('src');
      clean.id = clean.id.slice(0, 64);
      const hadMasked = !!(clean.config && Object.entries(clean.config).some(([k, v]) => /token|key|secret|password/i.test(k) && isMasked(v)));
      stripMaskedSourceSecrets(clean);
      if (hadMasked) summary.maskedKeysCleared = (summary.maskedKeysCleared || 0) + 1;
      sources.push(clean); knownIds.add(clean.id); byPair.set(clean.name + '\u0000' + clean.type, clean);
      idMap.set(raw.id || clean.id, clean.id);
      summary.sourcesAdded++;
    }
    const tasks = clone(curTasks);
    const taskIds = new Set(tasks.map(t => t.id));
    const taskNames = new Set(tasks.map(t => String(t.name)));
    const validIds = new Set(sources.map(s => s.id));
    for (const raw of (Array.isArray(data.tasks) ? data.tasks : [])) {
      if (!raw || typeof raw !== 'object') { summary.tasksSkipped++; continue; }
      if ((raw.id && taskIds.has(raw.id)) || taskNames.has(str(raw.name, 80).trim())) { summary.tasksSkipped++; continue; }
      const remapped = { ...raw, sourceIds: (Array.isArray(raw.sourceIds) ? raw.sourceIds : []).map(id => idMap.get(id) || id) };
      const clean = cleanTask(remapped, { validSourceIds: validIds });
      if (!clean || !clean.sourceIds.length) { summary.tasksSkipped++; continue; }
      if (taskIds.has(clean.id)) clean.id = uid('task');
      tasks.push(clean); taskIds.add(clean.id); taskNames.add(clean.name);
      summary.tasksAdded++;
    }
    if (summary.sourcesAdded) store.write('sources', sources);
    if (summary.tasksAdded) store.write('tasks', refreshNextRuns(tasks));
  } else if (mode === 'replace') {
    let sources = curSources, tasks = curTasks, config = curCfg;
    if (has('sources')) {
      const withSecrets = preserveSourceSecrets(Array.isArray(data.sources) ? data.sources : [], curSources);
      const seen = new Set();
      sources = [];
      for (const raw of withSecrets) {
        let clean = cleanSource(raw);
        if (!clean) continue;
        stripMaskedSourceSecrets(clean);
        if (seen.has(clean.id)) clean.id = uid('src');
        seen.add(clean.id);
        sources.push(clean);
      }
      store.write('sources', sources);
      summary.sourcesReplaced = sources.length;
    }
    if (has('tasks')) {
      const validIds = new Set(sources.map(s => s.id));
      const seen = new Set();
      tasks = [];
      for (const raw of (Array.isArray(data.tasks) ? data.tasks : [])) {
        let clean = cleanTask(raw, { validSourceIds: validIds });
        if (!clean) continue;
        // 覆盖/恢复保持快照原貌：源被删后遗留的 0 引用任务也原样恢复，交由用户决定编辑或删除
        if (seen.has(clean.id)) clean.id = uid('task');
        seen.add(clean.id);
        tasks.push(clean);
      }
      store.write('tasks', refreshNextRuns(tasks));
      summary.tasksReplaced = tasks.length;
    } else if (summary.sourcesReplaced !== undefined && has('sources')) {
      // 仅替换数据源时：裁剪现有任务中指向已不存在数据源的引用，避免悬空
      const validIds = new Set(sources.map(s => s.id));
      const adjusted = curTasks.map(t => {
        const ids = (t.sourceIds || []).filter(id => validIds.has(id));
        return ids.length === (t.sourceIds || []).length ? t : { ...t, sourceIds: ids };
      });
      const changed = adjusted.some((t, i) => t !== curTasks[i]);
      if (changed) { store.write('tasks', adjusted); summary.tasksAdjusted = adjusted.filter((t, i) => t !== curTasks[i]).length; }
      tasks = adjusted;
    }
    if (has('config')) {
      const merged = preserveConfigSecrets(data.config, curCfg);
      if (!merged.updatedAt) merged.updatedAt = now();
      config = cleanConfig(merged);
      store.write('config', config);
      summary.configApplied = true;
    }
    summary.sourcesAvailable = sources.length;
    summary.tasksAvailable = tasks.length;
  } else {
    throw new Error('未知导入模式：' + mode);
  }
  // 概览计数
  summary.counts = {
    sources: store.read('sources').length,
    tasks: store.read('tasks').length
  };
  return summary;
}

async function restore(id) {
  const { snap } = readSnapFile(id);
  // 恢复前自动留存当前状态（即使与最新一致也会跳过，避免重复）
  captureAuto('恢复备份前');
  const summary = await store.withLock('state-restore', async () => {
    return applyData(snap.data, { mode: 'replace', sourceLabel: 'restore' });
  });
  return { restoredFrom: { id: snap.id, createdAt: snap.createdAt, reason: snap.reason || '' }, summary };
}

/** @param {{ includeSecrets?: boolean, parts?: string[], snapshotId?: string }} [opts] */
function exportPayload(opts = {}) {
  const { includeSecrets = false, parts, snapshotId } = opts;
  let data, meta = { kind: 'export' };
  if (snapshotId) {
    const { snap } = readSnapFile(snapshotId);
    data = clone(snap.data);
    meta = { kind: 'snapshot-export', snapshotId: snap.id, snapshotAt: snap.createdAt, reason: snap.reason || '' };
  } else {
    const all = currentData();
    const filtered = Array.isArray(parts) ? parts.filter(p => PARTS.includes(p)) : [];
    const want = filtered.length ? filtered : PARTS.slice();
    data = {};
    for (const p of want) data[p] = all[p];
  }
  if (!includeSecrets) {
    if (data.config) data.config = maskConfig(data.config);
    if (data.sources) data.sources = maskSources(data.sources);
  }
  return {
    format: FORMAT, version: VERSION, ...meta,
    exportedAt: now(), masked: !includeSecrets,
    includes: Object.keys(data), counts: countsOf(data), data
  };
}

async function importPayload(payload, { mode = 'merge' } = {}) {
  if (!payload || typeof payload !== 'object') throw new Error('备份内容不是合法 JSON 对象');
  if (payload.format !== FORMAT) throw new Error('不是本应用导出的备份文件（缺少 format=' + FORMAT + '）');
  if (Number(payload.version) > VERSION) throw new Error('备份版本过高（v' + payload.version + '），请升级应用后再导入');
  const data = payload.data && typeof payload.data === 'object' ? payload.data : null;
  if (!data) throw new Error('备份缺少 data 字段');
  if (!PARTS.some(p => Object.prototype.hasOwnProperty.call(data, p))) throw new Error('备份中不包含数据源、定时任务或模型配置');
  if (!['merge', 'replace'].includes(mode)) throw new Error('未知导入模式：' + mode);
  captureAuto('导入备份前');
  const summary = await store.withLock('state-restore', async () => applyData(data, { mode }));
  return { mode, masked: !!payload.masked, exportedAt: payload.exportedAt || null, summary };
}

module.exports = {
  FORMAT, VERSION, MAX_SNAPSHOTS, MAX_AUTO, PARTS, backupDir,
  captureAuto, createManual, list, remove, restore, exportPayload, importPayload, writeSnapshot, applyData,
  // 供测试使用的纯函数
  maskConfig, maskSources, preserveConfigSecrets, preserveSourceSecrets, cleanTask, cleanSource, cleanConfig
};
