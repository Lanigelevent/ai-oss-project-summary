'use strict';
// SQLite 存储层（node:sqlite，零新增运行时依赖）：results / logs 大表
// WAL + synchronous=NORMAL；user_version 管理 schema 版本；迁移校验使用内容摘要
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

let _DatabaseSync = null;
let _checked = false;
function isAvailable() {
  if (!_checked) {
    _checked = true;
    try { ({ DatabaseSync: _DatabaseSync } = require('node:sqlite')); } catch (_) { _DatabaseSync = null; }
  }
  return !!_DatabaseSync;
}

const SCHEMA_VERSION = 2;
let db = null;

function open(dbPath) {
  if (!isAvailable()) throw new Error('当前运行时不可用 node:sqlite');
  if (db) return db;
  fs.mkdirSync(path.dirname(dbPath), { recursive: true });
  db = new _DatabaseSync(dbPath);
  db.exec('PRAGMA journal_mode=WAL');
  db.exec('PRAGMA synchronous=NORMAL');
  db.exec('PRAGMA busy_timeout=5000');
  migrate(db);
  return db;
}
function close() {
  if (db) { try { db.close(); } catch (_) { /* ignore */ } db = null; }
}
function handle() { if (!db) throw new Error('数据库尚未打开'); return db; }

function migrate(h) {
  const v = Number((h.prepare('PRAGMA user_version').get() || {}).user_version || 0);
  if (v < 2) {
    h.exec(`
      CREATE TABLE IF NOT EXISTS results (
        id TEXT PRIMARY KEY, task_id TEXT, task_name TEXT, source_id TEXT, source_name TEXT, source_type TEXT,
        external_id TEXT, title TEXT, url TEXT, category TEXT, summary TEXT, raw_summary TEXT, insight TEXT,
        tags_json TEXT DEFAULT '[]', meta_json TEXT DEFAULT '{}', fingerprint TEXT, processed_by TEXT,
        format_version INTEGER, created_at TEXT, updated_at TEXT, llm_model TEXT, usage_json TEXT
      );
      CREATE INDEX IF NOT EXISTS idx_results_cat  ON results(category, created_at DESC);
      CREATE INDEX IF NOT EXISTS idx_results_task ON results(task_id, created_at DESC);
      CREATE INDEX IF NOT EXISTS idx_results_src  ON results(source_id);
      CREATE INDEX IF NOT EXISTS idx_results_key  ON results(source_id, external_id);
      CREATE TABLE IF NOT EXISTS logs (
        id TEXT PRIMARY KEY, task_id TEXT, task_name TEXT, trigger TEXT, status TEXT,
        start_at TEXT, end_at TEXT, message TEXT,
        collected INTEGER DEFAULT 0, archived INTEGER DEFAULT 0, updated INTEGER DEFAULT 0,
        skipped INTEGER DEFAULT 0, failed INTEGER DEFAULT 0,
        format_version INTEGER, steps_json TEXT DEFAULT '[]', progress_json TEXT
      );
      CREATE INDEX IF NOT EXISTS idx_logs_start ON logs(start_at DESC);
      CREATE INDEX IF NOT EXISTS idx_logs_task  ON logs(task_id, start_at DESC);
    `);
    h.exec('PRAGMA user_version=' + SCHEMA_VERSION);
  }
}
function userVersion() {
  return Number((handle().prepare('PRAGMA user_version').get() || {}).user_version || 0);
}

// ---------- 行 <-> 对象 ----------
const int = v => (Number.isFinite(Number(v)) ? Math.round(Number(v)) : 0);
function parseJson(s, def) {
  if (s == null || s === '') return def;
  try { return JSON.parse(s); } catch (_) { return def; }
}
const RESULT_COLS = [
  'id', 'task_id', 'task_name', 'source_id', 'source_name', 'source_type', 'external_id', 'title', 'url',
  'category', 'summary', 'raw_summary', 'insight', 'tags_json', 'meta_json', 'fingerprint', 'processed_by',
  'format_version', 'created_at', 'updated_at', 'llm_model', 'usage_json'
];
function resultToRow(r) {
  return [
    r.id ?? '', r.taskId ?? '', r.taskName ?? '', r.sourceId ?? '', r.sourceName ?? '', r.sourceType ?? '',
    r.externalId ?? '', r.title ?? '', r.url ?? '', r.category ?? '', r.summary ?? '', r.rawSummary ?? '',
    r.insight ?? '', JSON.stringify(r.tags ?? []), JSON.stringify(r.meta ?? {}), r.fingerprint ?? '',
    r.processedBy ?? '', Number.isFinite(Number(r.formatVersion)) ? Number(r.formatVersion) : 2,
    r.createdAt ?? '', r.updatedAt ?? '', r.llmModel ?? '', JSON.stringify(r.usage ?? null)
  ];
}
function rowToResult(row) {
  return {
    id: row.id, taskId: row.task_id, taskName: row.task_name, sourceId: row.source_id, sourceName: row.source_name,
    sourceType: row.source_type, externalId: row.external_id, title: row.title, url: row.url,
    rawSummary: row.raw_summary, meta: parseJson(row.meta_json, {}), createdAt: row.created_at, updatedAt: row.updated_at,
    fingerprint: row.fingerprint, formatVersion: row.format_version, processedBy: row.processed_by,
    category: row.category, summary: row.summary, tags: parseJson(row.tags_json, []), insight: row.insight,
    llmModel: row.llm_model || '', usage: parseJson(row.usage_json, null)
  };
}

const LOG_COLS = [
  'id', 'task_id', 'task_name', 'trigger', 'status', 'start_at', 'end_at', 'message',
  'collected', 'archived', 'updated', 'skipped', 'failed', 'format_version', 'steps_json', 'progress_json'
];
function logToRow(l) {
  return [
    l.id ?? '', l.taskId ?? '', l.taskName ?? '', l.trigger ?? '', l.status ?? '', l.startAt ?? '',
    l.endAt ?? null, l.message ?? '', int(l.collected), int(l.archived), int(l.updated), int(l.skipped),
    int(l.failed), Number.isFinite(Number(l.formatVersion)) ? Number(l.formatVersion) : 2,
    JSON.stringify(l.steps ?? []), l.progress ? JSON.stringify(l.progress) : null
  ];
}
function rowToLog(row) {
  return {
    id: row.id, taskId: row.task_id, taskName: row.task_name, trigger: row.trigger, startAt: row.start_at,
    endAt: row.end_at ?? null, status: row.status, collected: row.collected, archived: row.archived,
    updated: row.updated, skipped: row.skipped, failed: row.failed, message: row.message || '',
    formatVersion: row.format_version, steps: parseJson(row.steps_json, []), progress: parseJson(row.progress_json, null)
  };
}

// ---------- 通用 ----------
function count(table) {
  if (table !== 'results' && table !== 'logs') throw new Error('未知表：' + table);
  return Number((handle().prepare(`SELECT COUNT(*) AS c FROM ${table}`).get() || {}).c || 0);
}

function readAll(table) {
  const rows = handle().prepare(`SELECT * FROM ${table} ORDER BY rowid`).all();
  return table === 'results' ? rows.map(rowToResult) : rows.map(rowToLog);
}

function replaceAll(table, arr) {
  const h = handle();
  const cols = table === 'results' ? RESULT_COLS : LOG_COLS;
  const list = Array.isArray(arr) ? arr : [];
  h.exec('BEGIN IMMEDIATE');
  try {
    h.exec(`DELETE FROM ${table}`);
    const stmt = h.prepare(`INSERT OR REPLACE INTO ${table} (${cols.join(',')}) VALUES (${cols.map(() => '?').join(',')})`);
    for (const item of list) {
      stmt.run(...(table === 'results' ? resultToRow(item) : logToRow(item)));
    }
    h.exec('COMMIT');
  } catch (e) {
    try { h.exec('ROLLBACK'); } catch (_) { /* ignore */ }
    throw e;
  }
  return list;
}

// ---------- logs 专用 ----------
function insertLog(log) {
  const h = handle();
  h.prepare(`INSERT OR REPLACE INTO logs (${LOG_COLS.join(',')}) VALUES (${LOG_COLS.map(() => '?').join(',')})`).run(...logToRow(log));
}
function trimLogs(cap) {
  const n = Math.max(1, int(cap) || 500);
  handle().prepare('DELETE FROM logs WHERE id NOT IN (SELECT id FROM logs ORDER BY rowid DESC LIMIT ?)').run(n);
}
function clearLogs() { handle().exec('DELETE FROM logs'); }
function getLog(id) {
  const row = handle().prepare('SELECT * FROM logs WHERE id = ?').get(String(id || ''));
  return row ? rowToLog(row) : null;
}
/** @param {{ taskId?: string, status?: string, limit?: number, detail?: boolean }} [opts] */
function listLogs({ taskId, status, limit = 200, detail = false } = {}) {
  const h = handle();
  const where = [];
  const params = [];
  if (taskId) { where.push('task_id = ?'); params.push(String(taskId)); }
  if (status) { where.push('status = ?'); params.push(String(status)); }
  const w = where.length ? ' WHERE ' + where.join(' AND ') : '';
  const lim = Math.max(1, Math.min(1000, int(limit) || 200));
  if (detail) {
    const rows = h.prepare(`SELECT * FROM logs${w} ORDER BY rowid DESC LIMIT ?`).all(...params, lim);
    return rows.map(rowToLog);
  }
  // 列表不读取 steps_json 本体，仅取长度作为 stepsCount
  const rows = h.prepare(`SELECT id, task_id, task_name, trigger, status, start_at, end_at, message, collected, archived, updated, skipped, failed, format_version, progress_json, json_array_length(steps_json) AS steps_count FROM logs${w} ORDER BY rowid DESC LIMIT ?`).all(...params, lim);
  return rows.map(row => ({
    id: row.id, taskId: row.task_id, taskName: row.task_name, trigger: row.trigger, startAt: row.start_at,
    endAt: row.end_at ?? null, status: row.status, collected: row.collected, archived: row.archived,
    updated: row.updated, skipped: row.skipped, failed: row.failed, message: row.message || '',
    formatVersion: row.format_version, progress: parseJson(row.progress_json, null),
    steps: [], stepsCount: Number(row.steps_count) || 0
  }));
}
const LOG_PATCH_COLS = {
  status: 'status', endAt: 'end_at', message: 'message', collected: 'collected', archived: 'archived',
  updated: 'updated', skipped: 'skipped', failed: 'failed', progress: 'progress_json', steps: 'steps_json',
  formatVersion: 'format_version', taskName: 'task_name', trigger: 'trigger', startAt: 'start_at', taskId: 'task_id'
};
function updateLog(id, patch) {
  const h = handle();
  const sets = [];
  const params = [];
  for (const [k, col] of Object.entries(LOG_PATCH_COLS)) {
    if (!Object.prototype.hasOwnProperty.call(patch, k)) continue;
    sets.push(col + ' = ?');
    let v = patch[k];
    if (k === 'progress') v = v ? JSON.stringify(v) : null;
    else if (k === 'steps') v = JSON.stringify(Array.isArray(v) ? v : []);
    else if (['collected', 'archived', 'updated', 'skipped', 'failed', 'formatVersion'].includes(k)) v = int(v);
    else if (k === 'endAt') v = v ?? null;
    else v = v == null ? '' : String(v);
    params.push(v);
  }
  if (!sets.length) return getLog(id);
  params.push(String(id || ''));
  h.prepare(`UPDATE logs SET ${sets.join(', ')} WHERE id = ?`).run(...params);
  return getLog(id);
}
function appendLogSteps(id, entries, maxSteps = 400) {
  const h = handle();
  const row = h.prepare('SELECT steps_json FROM logs WHERE id = ?').get(String(id || ''));
  if (!row) return false;
  const steps = parseJson(row.steps_json, []);
  steps.push(...entries);
  if (steps.length > maxSteps) steps.splice(0, steps.length - maxSteps);
  h.prepare('UPDATE logs SET steps_json = ? WHERE id = ?').run(JSON.stringify(steps), String(id));
  return true;
}
function logOverview() {
  const h = handle();
  const total = count('logs');
  const byDay = h.prepare("SELECT substr(start_at, 1, 10) AS day, COUNT(*) AS c FROM logs WHERE start_at <> '' GROUP BY day ORDER BY day").all()
    .map(r => ({ day: r.day, count: Number(r.c) || 0 }));
  const recent = h.prepare('SELECT id, task_name, status, start_at, archived FROM logs ORDER BY rowid DESC LIMIT 6').all()
    .map(r => ({ id: r.id, taskName: r.task_name, status: r.status, startAt: r.start_at, archived: r.archived }));
  return { count: total, byDay, recent };
}
function searchLogs(q, limit = 200) {
  const h = handle();
  const like = '%' + String(q || '') + '%';
  const rows = h.prepare("SELECT id, task_id, task_name, status, start_at, message FROM logs WHERE lower(task_name) LIKE lower(?) OR lower(message) LIKE lower(?) OR lower(status) LIKE lower(?) OR lower(steps_json) LIKE lower(?) ORDER BY rowid DESC LIMIT ?").all(like, like, like, like, limit);
  return rows.map(r => ({ id: r.id, taskId: r.task_id, taskName: r.task_name, status: r.status, startAt: r.start_at, message: r.message || '' }));
}

// ---------- results 专用 ----------
function deleteResult(id) {
  handle().prepare('DELETE FROM results WHERE id = ?').run(String(id || ''));
}
/** @param {{ category?: string, taskId?: string, sourceId?: string, q?: string, page?: number, size?: number }} [opts] */
function listResults({ category, taskId, sourceId, q, page = 1, size = 50 } = {}) {
  const h = handle();
  const where = [];
  const params = [];
  if (category) { where.push('category = ?'); params.push(String(category)); }
  if (taskId) { where.push('task_id = ?'); params.push(String(taskId)); }
  if (sourceId) { where.push('source_id = ?'); params.push(String(sourceId)); }
  if (q) {
    where.push("(lower(title) LIKE lower(?) OR lower(summary) LIKE lower(?) OR lower(category) LIKE lower(?) OR lower(tags_json) LIKE lower(?) OR lower(source_name) LIKE lower(?) OR lower(raw_summary) LIKE lower(?) OR lower(insight) LIKE lower(?))");
    const like = '%' + String(q) + '%';
    params.push(like, like, like, like, like, like, like);
  }
  const w = where.length ? ' WHERE ' + where.join(' AND ') : '';
  const total = Number((h.prepare(`SELECT COUNT(*) AS c FROM results${w}`).get(...params) || {}).c || 0);
  const pg = Math.max(1, int(page) || 1);
  const sz = Math.max(1, Math.min(200, int(size) || 50));
  const rows = h.prepare(`SELECT * FROM results${w} ORDER BY rowid LIMIT ? OFFSET ?`).all(...params, sz, (pg - 1) * sz);
  return { total, page: pg, size: sz, items: rows.map(rowToResult) };
}
function categoryCounts() {
  return handle().prepare("SELECT COALESCE(category, '未分类') AS name, COUNT(*) AS count FROM results GROUP BY COALESCE(category, '未分类') ORDER BY count DESC").all()
    .map(r => ({ name: r.name, count: Number(r.count) || 0 }));
}
function trimResults(cap) {
  const n = Math.max(1, int(cap) || 3000);
  handle().prepare('DELETE FROM results WHERE rowid NOT IN (SELECT rowid FROM results ORDER BY rowid LIMIT ?)').run(n);
}

// ---------- 迁移校验摘要 ----------
function canonical(v) {
  if (Array.isArray(v)) return v.map(canonical);
  if (v && typeof v === 'object') {
    const o = {};
    for (const k of Object.keys(v).sort()) if (v[k] !== undefined) o[k] = canonical(v[k]);
    return o;
  }
  return v;
}
function stable(v) { return JSON.stringify(canonical(v)); }
function projection(table, o) {
  if (table === 'results') {
    return {
      id: o.id ?? '', taskId: o.taskId ?? '', sourceId: o.sourceId ?? '', externalId: o.externalId ?? '',
      title: o.title ?? '', url: o.url ?? '', category: o.category ?? '', summary: o.summary ?? '',
      rawSummary: o.rawSummary ?? '', insight: o.insight ?? '', tags: o.tags ?? [], fingerprint: o.fingerprint ?? '',
      processedBy: o.processedBy ?? '', createdAt: o.createdAt ?? '', updatedAt: o.updatedAt ?? '',
      formatVersion: Number.isFinite(Number(o.formatVersion)) ? Number(o.formatVersion) : 2
    };
  }
  return {
    id: o.id ?? '', taskId: o.taskId ?? '', taskName: o.taskName ?? '', trigger: o.trigger ?? '', status: o.status ?? '',
    startAt: o.startAt ?? '', endAt: o.endAt ?? null, message: o.message ?? '',
    collected: int(o.collected), archived: int(o.archived), updated: int(o.updated), skipped: int(o.skipped), failed: int(o.failed),
    formatVersion: Number.isFinite(Number(o.formatVersion)) ? Number(o.formatVersion) : 2,
    steps: Array.isArray(o.steps) ? o.steps : [], progress: o.progress ?? null
  };
}
function digestOfArr(table, arr) {
  return crypto.createHash('sha256').update(stable((arr || []).map(x => projection(table, x)))).digest('hex');
}
function digest(table) { return digestOfArr(table, readAll(table)); }

module.exports = {
  SCHEMA_VERSION, isAvailable, open, close, userVersion, migrate,
  count, readAll, replaceAll,
  insertLog, trimLogs, clearLogs, getLog, listLogs, updateLog, appendLogSteps, logOverview, searchLogs,
  deleteResult, listResults, categoryCounts, trimResults,
  digest, digestOfArr, projection
};
