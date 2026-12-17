'use strict';
// SQLite 存储层：首次迁移、摘要校验、幂等、日志/成果读写与分页
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'aioss-db-test-'));
const DATA = path.join(TMP, 'data');
fs.mkdirSync(DATA, { recursive: true });
process.env.AI_CONSOLE_DATA_DIR = DATA;

const now = new Date().toISOString();
const seedResults = Array.from({ length: 25 }, (_, i) => ({
  id: 'r_' + i, taskId: i % 2 ? 't1' : 't2', taskName: '任务' + (i % 2), sourceId: 's1', sourceName: '源一', sourceType: 'local',
  externalId: 'e_' + i, title: `成果 ${i}：KV Cache 与 Agent`, url: `https://example.com/${i}`, rawSummary: '原始摘要 ' + i,
  meta: { file: `f${i}.md` }, createdAt: new Date(Date.now() - i * 1000).toISOString(), updatedAt: now,
  fingerprint: 'fp' + i, formatVersion: 2, processedBy: 'collector', category: i % 3 === 0 ? 'KV Cache' : (i % 3 === 1 ? 'Agent 编排' : 'RAG 与知识库'),
  summary: '摘要 ' + i, tags: ['tag' + (i % 4)], insight: '要点'
}));
const seedLogs = [
  { id: 'l_1', taskId: 't1', taskName: '任务1', trigger: 'manual', startAt: '2026-12-17T01:00:00.000Z', endAt: '2026-12-17T01:01:00.000Z', status: 'success', collected: 3, archived: 3, updated: 0, skipped: 0, failed: 0, message: 'ok', formatVersion: 2, steps: [{ t: now, level: 'info', msg: 'a' }, { t: now, level: 'info', msg: 'b' }], progress: null },
  { id: 'l_2', taskId: 't2', taskName: '任务2', trigger: 'schedule', startAt: '2026-12-16T01:00:00.000Z', endAt: null, status: 'running', collected: 0, archived: 0, updated: 0, skipped: 0, failed: 0, message: '', formatVersion: 2, steps: [], progress: null }
];
fs.writeFileSync(path.join(DATA, 'results.json'), JSON.stringify(seedResults, null, 2), 'utf8');
fs.writeFileSync(path.join(DATA, 'logs.json'), JSON.stringify(seedLogs, null, 2), 'utf8');

const store = require('../lib/store.js');
const db = require('../lib/db.js');

test('db: 首次启动迁移 JSON → SQLite，计数与摘要一致，旧文件改名只读保留', () => {
  assert.equal(store.mode(), 'sqlite');
  const counts = store.counts();
  assert.equal(counts.results, 25);
  assert.equal(counts.logs, 2);
  assert.ok(fs.existsSync(path.join(DATA, 'console.db')));
  assert.ok(!fs.existsSync(path.join(DATA, 'results.json')), '迁移后原 JSON 改名');
  const migrated = fs.readdirSync(DATA).filter(n => n.startsWith('results.json.migrated-'));
  assert.equal(migrated.length, 1);
  assert.equal(fs.readFileSync(path.join(DATA, migrated[0]), 'utf8'), JSON.stringify(seedResults, null, 2), '旧文件内容原样保留');
  // 摘要一致
  assert.equal(db.digestOfArr('results', store.read('results')), db.digestOfArr('results', seedResults));
  assert.equal(db.digestOfArr('logs', store.read('logs')), db.digestOfArr('logs', seedLogs));
  assert.equal(db.userVersion(), 2);
});

test('db: 迁移幂等（重新打开不重复导入、不覆盖库内数据）', () => {
  store.write('results', store.read('results').slice(0, 10));
  store.close();
  assert.equal(store.counts().results, 10, '重新打开后保持库内 10 条');
  const migrated = fs.readdirSync(DATA).filter(n => n.startsWith('results.json.migrated-'));
  assert.equal(migrated.length, 1, '不产生新的迁移文件');
  // 恢复为 25 条供后续测试
  store.write('results', seedResults);
  assert.equal(store.counts().results, 25);
});

test('db: results 列表筛选 / 分页 / 搜索 / 分类计数 / 删除', () => {
  const page1 = store.listResults({ page: 1, size: 10 });
  assert.equal(page1.total, 25);
  assert.equal(page1.items.length, 10);
  assert.equal(page1.items[0].id, 'r_0');
  const page3 = store.listResults({ page: 3, size: 10 });
  assert.equal(page3.items.length, 5);
  const cat = store.listResults({ category: 'KV Cache', page: 1, size: 50 });
  assert.ok(cat.total > 0 && cat.items.every(x => x.category === 'KV Cache'));
  const byTask = store.listResults({ taskId: 't1', page: 1, size: 50 });
  assert.ok(byTask.total === 12 && byTask.items.every(x => x.taskId === 't1'));
  const q = store.listResults({ q: 'agent', page: 1, size: 50 });
  assert.ok(q.total > 0);
  const qCn = store.listResults({ q: '知识库', page: 1, size: 50 });
  assert.ok(qCn.total > 0);
  const cats = store.categoryCounts();
  assert.equal(cats.reduce((a, c) => a + c.count, 0), 25);
  assert.equal(cats[0].count >= cats[cats.length - 1].count, true);
  store.deleteResult('r_24');
  assert.equal(store.counts().results, 24);
  store.write('results', seedResults);
});

test('db: logs 追加裁剪、步骤追加、更新与列表（默认不含 steps）', () => {
  // 按任务 / 状态筛选（种子数据）
  const running = store.listLogs({ status: 'running', detail: true });
  assert.equal(running.length, 1);
  assert.equal(running[0].id, 'l_2');
  const t1 = store.listLogs({ taskId: 't1', limit: 50 });
  assert.ok(t1.every(x => x.taskId === 't1'));

  for (let i = 0; i < 12; i++) {
    store.appendLimited('logs', { id: 'bulk_' + i, taskId: 't1', taskName: '批量', trigger: 'manual', startAt: now, endAt: null, status: 'success', collected: 1, archived: 1, updated: 0, skipped: 0, failed: 0, message: '', formatVersion: 2, steps: [], progress: null }, 100);
  }
  assert.equal(store.countLogs(), 14);
  const newest = store.listLogs({ limit: 10 });
  assert.equal(newest.length, 10);
  assert.equal(newest[0].id, 'bulk_11', '最新在最前');
  assert.deepEqual(newest[0].steps, []);
  assert.equal(typeof newest[0].stepsCount, 'number');
  const full = store.listLogs({ limit: 10, detail: true });
  assert.ok(Array.isArray(full[0].steps));

  // 追加按 cap 裁剪（保留最新 5 条）
  store.appendLimited('logs', { id: 'trim_one', taskId: 't1', taskName: '批量', trigger: 'manual', startAt: now, endAt: null, status: 'success', collected: 1, archived: 1, updated: 0, skipped: 0, failed: 0, message: '', formatVersion: 2, steps: [], progress: null }, 5);
  assert.equal(store.countLogs(), 5, 'appendLimited 按 cap 裁剪');
  assert.equal(store.listLogs({ limit: 10 })[0].id, 'trim_one');
  store.clearLogs();

  // 步骤追加 + 上限
  store.appendLimited('logs', { id: 'step_log', taskId: 't9', taskName: '步骤', trigger: 'manual', startAt: now, endAt: null, status: 'running', collected: 0, archived: 0, updated: 0, skipped: 0, failed: 0, message: '', formatVersion: 2, steps: [], progress: null }, 100);
  for (let i = 0; i < 5; i++) store.appendLogSteps('step_log', [{ t: now, level: 'info', msg: 'm' + i }], 3);
  const sl = store.getLog('step_log');
  assert.deepEqual(sl.steps.map(s => s.msg), ['m2', 'm3', 'm4'], '步骤上限裁剪保留最新');
  store.updateLog('step_log', { status: 'success', endAt: now, message: '完成', progress: null });
  const sl2 = store.getLog('step_log');
  assert.equal(sl2.status, 'success');
  assert.equal(sl2.message, '完成');
  assert.equal(sl2.endAt, now);

  // 总览聚合
  const ov = store.logOverview();
  assert.equal(ov.count, store.countLogs());
  assert.ok(ov.byDay.length >= 1);
  assert.equal(ov.recent.length <= 6, true);

  // 搜索（含步骤文本）
  const found = store.searchLogs('m4', 20);
  assert.ok(found.some(x => x.id === 'step_log'));

  store.clearLogs();
  assert.equal(store.countLogs(), 0);
});

test('db: 可用性与 schema 版本', () => {
  assert.equal(db.isAvailable(), true);
  assert.equal(db.SCHEMA_VERSION, 2);
  assert.ok(db.userVersion() >= 2);
  store.close();
  assert.equal(db.isAvailable(), true);
});
