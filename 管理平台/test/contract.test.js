'use strict';
// 契约测试：/api/* 响应字段形状快照、错误形状、备份往返、JSON→DB 迁移幂等
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'aioss-contract-test-'));
process.env.AI_CONSOLE_DATA_DIR = path.join(TMP, 'data');
process.env.AI_CONSOLE_ROOT = path.join(TMP, 'ws');
fs.mkdirSync(process.env.AI_CONSOLE_DATA_DIR, { recursive: true });
fs.mkdirSync(process.env.AI_CONSOLE_ROOT, { recursive: true });

const api = require('../server.js');
const store = require('../lib/store.js');
const backup = require('../lib/backup.js');

test('contract: API 响应字段形状与错误形状', async () => {
  const addr = await api.start(0, '127.0.0.1');
  const base = `http://127.0.0.1:${addr.port}`;
  const get = async p => { const r = await fetch(base + p); return { status: r.status, body: await r.json() }; };
  try {
    const health = await get('/api/health');
    assert.equal(health.status, 200);
    assert.equal(health.body.ok, true);
    for (const k of ['status', 'time', 'node', 'rev', 'storage', 'scheduler', 'running', 'general', 'counts']) assert.ok(k in health.body.data, 'health.' + k);
    assert.deepEqual(Object.keys(health.body.data.counts).sort(), ['logs', 'results', 'sources', 'tasks']);
    assert.equal(health.body.data.storage, 'sqlite');

    const sync = await get('/api/sync?since=0');
    for (const k of ['rev', 'changed', 'running', 'serverTime', 'counts']) assert.ok(k in sync.body.data, 'sync.' + k);

    const cfg = await get('/api/config');
    for (const k of ['llm', 'general']) assert.ok(k in cfg.body.data);
    assert.ok('pageSize' in cfg.body.data.general && 'logRetention' in cfg.body.data.general && 'resultRetention' in cfg.body.data.general);

    const tasks = await get('/api/tasks');
    assert.ok(Array.isArray(tasks.body.data));

    const logs = await get('/api/logs');
    assert.ok(Array.isArray(logs.body.data));

    const results = await get('/api/results?page=1&size=10');
    assert.deepEqual(Object.keys(results.body.data).sort(), ['items', 'page', 'size', 'total']);
    assert.equal(results.body.data.page, 1);

    const cats = await get('/api/results/categories');
    assert.ok(Array.isArray(cats.body.data));

    const ov = await get('/api/overview');
    for (const k of ['counts', 'categories', 'runsByDay', 'recentLogs', 'running']) assert.ok(k in ov.body.data, 'overview.' + k);
    for (const k of ['results', 'tasks', 'enabledTasks', 'sources', 'logs', 'llmConfigured']) assert.ok(k in ov.body.data.counts, 'overview.counts.' + k);

    const search = await get('/api/search?q=demo');
    for (const k of ['q', 'tasks', 'sources', 'results', 'logs']) assert.ok(k in search.body.data);

    const rs = await get('/api/research/search?q=' + encodeURIComponent('KV Cache') + '&top=3');
    for (const k of ['query', 'target', 'hits']) assert.ok(k in rs.body.data, 'research.search.' + k);
    assert.equal(rs.body.data.hits.length, 3);
    assert.deepEqual(Object.keys(rs.body.data.hits[0]).sort(), ['anchor', 'doc', 'kind', 'score', 'source', 'text']);

    // 错误形状：{ ok:false, code, error }，error 字段保留兼容
    const nf = await get('/api/not-exist');
    assert.equal(nf.status, 404);
    assert.equal(nf.body.ok, false);
    assert.equal(nf.body.code, 'E_NOT_FOUND');
    assert.equal(typeof nf.body.error, 'string');
    const bad = await get('/api/research/search?q=');
    assert.equal(bad.status, 400);
    assert.equal(bad.body.code, 'E_VALIDATION');
  } finally {
    await api.stop();
  }
});

test('contract: 备份导出 → 导入（replace）→ 快照恢复 往返', async () => {
  store.write('sources', [{ id: 's1', name: '源一', type: 'local', config: { path: '.', token: 'tok-secret-123456' }, enabled: true, createdAt: new Date().toISOString(), description: '' }]);
  store.write('tasks', [{ id: 't1', name: '任务一', description: '', enabled: true, sourceIds: ['s1'], schedule: { type: 'manual' }, rules: {}, status: 'idle', runCount: 0, lastRunAt: null, lastStatus: null, createdAt: new Date().toISOString(), nextRunAt: null }]);
  store.write('config', { llm: { providerId: 'openai', entryId: 'billing', apiKey: 'sk-roundtrip-secret', model: 'gpt-6.3-astra', enabled: false, entries: { 'openai:billing': { apiKey: 'sk-roundtrip-secret' } } }, general: { pageSize: 30, logRetention: 500, resultRetention: 3000 }, updatedAt: null });

  const exported = backup.exportPayload({});
  assert.equal(exported.format, backup.FORMAT);
  assert.equal(exported.version, backup.VERSION);
  assert.equal(exported.masked, true);
  assert.ok(!JSON.stringify(exported).includes('sk-roundtrip-secret'));
  const plain = backup.exportPayload({ includeSecrets: true });
  assert.ok(JSON.stringify(plain).includes('sk-roundtrip-secret'));

  // 修改本地数据后用导出的脱敏备份 replace 恢复：数据条数一致，本机密钥沿用
  const src = store.read('sources')[0];
  store.write('sources', [{ ...src, name: '被改名的源', config: { ...src.config } }]);
  store.write('tasks', []);
  const r = await backup.importPayload(exported, { mode: 'replace' });
  assert.equal(r.summary.sourcesReplaced, 1);
  assert.equal(r.summary.tasksReplaced, 1);
  assert.equal(r.summary.configApplied, true);
  assert.equal(store.read('sources').length, 1);
  assert.equal(store.read('sources')[0].name, '源一');
  assert.equal(store.read('tasks').length, 1);
  assert.equal(store.read('config').llm.apiKey, 'sk-roundtrip-secret');
  assert.equal(store.read('sources')[0].config.token, 'tok-secret-123456');

  // 快照恢复：快照脱敏，恢复后本机真实密钥保留
  const snap = backup.captureAuto('契约测试');
  assert.equal(snap.snapshot.masked, true);
  const src2 = store.read('sources')[0];
  store.write('sources', [{ ...src2, name: '再次改名', config: { ...src2.config } }]);
  await backup.restore(snap.snapshot.id);
  assert.equal(store.read('sources').length, 1);
  assert.equal(store.read('sources')[0].name, '源一');
  assert.equal(store.read('sources')[0].config.token, 'tok-secret-123456');
});

test('contract: results / logs 字段在 DB 中完整往返（不丢字段）', () => {
  const r = {
    id: 'res_rt', taskId: 't1', taskName: '任务', sourceId: 's1', sourceName: '源', sourceType: 'github', externalId: 'e1',
    title: '标题', url: 'https://example.com', rawSummary: '原始摘要', meta: { stars: 5, topics: ['a', 'b'] },
    createdAt: '2026-12-17T00:00:00.000Z', updatedAt: '2026-12-17T00:00:00.000Z', fingerprint: 'fp', formatVersion: 2,
    processedBy: 'llm', category: 'KV Cache', summary: '摘要', tags: ['a', 'b'], insight: '要点', llmModel: 'm1', usage: { total_tokens: 12 }
  };
  store.write('results', [r]);
  const got = store.read('results')[0];
  assert.deepEqual(got, r);
  const log = {
    id: 'log_rt', taskId: 't1', taskName: '任务', trigger: 'manual', startAt: '2026-12-17T00:00:00.000Z', endAt: null, status: 'running',
    collected: 1, archived: 2, updated: 3, skipped: 4, failed: 5, message: '消息', formatVersion: 2,
    steps: [{ t: '2026-12-17T00:00:01.000Z', level: 'info', msg: '步骤' }], progress: { percent: 10, text: 'x' }
  };
  store.write('logs', [log]);
  const gotLog = store.getLog('log_rt');
  assert.deepEqual(gotLog, log);
  store.clearLogs();
  store.write('results', []);
});

test('contract: v2.0 固定 SQLite 存储，results/logs 不再回写 JSON 文件', () => {
  const dataDir = process.env.AI_CONSOLE_DATA_DIR;
  assert.equal(store.mode(), 'sqlite');
  store.write('results', [{ id: 'only_db', taskId: 't', title: '仅入库', category: '综合资料', createdAt: '2026-01-01T00:00:00.000Z', tags: [], formatVersion: 2 }]);
  store.appendLimited('logs', { id: 'log_only_db', taskId: 't', taskName: '任务', trigger: 'manual', startAt: '2026-01-01T00:00:00.000Z', endAt: null, status: 'success', steps: [], progress: null }, 10);
  assert.ok(!fs.existsSync(path.join(dataDir, 'results.json')), 'results.json 不应被重新创建');
  assert.ok(!fs.existsSync(path.join(dataDir, 'logs.json')), 'logs.json 不应被重新创建');
  assert.equal(store.countResults(), 1);
  assert.equal(store.countLogs(), 1);
  store.write('results', []);
  store.clearLogs();
});

test('contract: JSON → DB 迁移幂等（库内已有数据时不重复导入、不覆盖）', () => {
  const dataDir = process.env.AI_CONSOLE_DATA_DIR;
  store.write('results', [{ id: 'db_keep', taskId: 't', title: '库内成果', category: '综合资料', createdAt: '2026-01-01T00:00:00.000Z', tags: [], formatVersion: 2 }]);
  store.close();
  // 模拟磁盘上残留的旧 JSON（1.x 迁移前的遗留文件）：库内已有数据，不应覆盖
  fs.writeFileSync(path.join(dataDir, 'results.json'), JSON.stringify([{ id: 'legacy_1', taskId: 't', title: '旧成果', tags: [], formatVersion: 2 }]), 'utf8');
  assert.equal(store.countResults(), 1);
  assert.equal(store.read('results')[0].id, 'db_keep');
  assert.ok(fs.existsSync(path.join(dataDir, 'results.json')), '未迁移的旧 JSON 原样保留');
  store.close();
  assert.equal(store.countResults(), 1, '重复打开保持 1 条');
  store.close();
  fs.rmSync(TMP, { recursive: true, force: true });
});
