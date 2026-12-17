'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'aioss-backup-test-'));
process.env.AI_CONSOLE_DATA_DIR = path.join(TMP, 'data');
fs.mkdirSync(process.env.AI_CONSOLE_DATA_DIR, { recursive: true });

const store = require('../lib/store.js');
const backup = require('../lib/backup.js');

const REAL_KEY = 'sk-real-secret-key-1234567890';
const REAL_TOKEN = 'ghp_realTokenValue1234567890';

function seed() {
  store.write('config', {
    llm: { providerId: 'openai', entryId: 'billing', baseUrl: 'https://api.openai.com/v1', apiKey: REAL_KEY, model: 'gpt-6.3-astra', enabled: false, entries: { 'openai:billing': { apiKey: REAL_KEY, model: 'gpt-6.3-astra' } } },
    general: { pageSize: 30, logRetention: 500, resultRetention: 3000 }, updatedAt: null
  });
  store.write('sources', [
    { id: 'src_1', name: 'GitHub 趋势', type: 'github', config: { query: 'agent', token: REAL_TOKEN }, enabled: true, createdAt: new Date().toISOString(), description: '' }
  ]);
  store.write('tasks', []);
}

test('backup: cleanConfig / cleanSource / cleanTask 清洗与钳制', () => {
  const c = backup.cleanConfig({ general: { pageSize: 9999, logRetention: 1, resultRetention: 'x' }, llm: { enabled: 1, model: 'm'.repeat(200) } });
  assert.equal(c.general.pageSize, 100);
  assert.equal(c.general.logRetention, 50);
  assert.equal(c.general.resultRetention, 3000);
  assert.equal(c.llm.enabled, true);
  assert.equal(c.llm.model.length, 120);
  assert.deepEqual(c.llm.entries, {});
  assert.equal(backup.cleanSource({ name: '' }, {}), null);
  const s = backup.cleanSource({ name: ' 源 ', type: 'weird', config: { a: 1 } });
  assert.equal(s.type, 'webpage');
  assert.equal(s.name, '源');
  assert.equal(s.enabled, true);
  const t = backup.cleanTask({ name: '任务', sourceIds: ['s1', 's2'], schedule: { type: 'interval', minutes: 99999 } }, { validSourceIds: new Set(['s1']) });
  assert.deepEqual(t.sourceIds, ['s1']);
  assert.equal(t.schedule.minutes, 1440);
  assert.equal(t.nextRunAt, null);
  const t2 = backup.cleanTask({ name: '任务2', schedule: { type: 'weekly', weekday: 9, time: 'bad' } });
  assert.equal(t2.schedule.weekday, 6);
  assert.equal(t2.schedule.time, '09:00');
  assert.equal(backup.cleanTask({ name: '' }), null);
});

test('backup: 自动快照落盘前脱敏（不含明文密钥）', () => {
  seed();
  const r = backup.captureAuto('脱敏测试');
  assert.ok(r.snapshot && r.snapshot.id);
  assert.equal(r.snapshot.masked, true);
  const p = path.join(backup.backupDir(), r.snapshot.id + '.json');
  const text = fs.readFileSync(p, 'utf8');
  assert.ok(!text.includes(REAL_KEY), '快照文件不应包含明文 LLM 密钥');
  assert.ok(!text.includes(REAL_TOKEN), '快照文件不应包含明文数据源 token');
  assert.match(text, /\*\*\*\*/);
  const snap = JSON.parse(text);
  assert.equal(snap.masked, true);
  assert.ok(snap.data.config.llm.apiKey.includes('****'));
  assert.ok(snap.data.sources[0].config.token.includes('****'));
});

test('backup: 从脱敏快照恢复后本机真实密钥保留', async () => {
  seed();
  const r = backup.captureAuto('恢复前');
  // 恢复时快照本身不含明文，本机当前真实密钥必须原样保留（不会被掩码串覆盖）
  await backup.restore(r.snapshot.id);
  const after = store.read('config');
  assert.equal(after.llm.apiKey, REAL_KEY);
  assert.equal(after.llm.entries['openai:billing'].apiKey, REAL_KEY);
  const src = store.read('sources').find(s => s.id === 'src_1');
  assert.equal(src.config.token, REAL_TOKEN);
  // 本机已改为新密钥后恢复旧快照：沿用本机当前密钥（不清空、不写回掩码串）
  const cfg = store.read('config');
  cfg.llm.apiKey = 'sk-temporary-other';
  store.write('config', cfg);
  await backup.restore(r.snapshot.id);
  const after2 = store.read('config');
  assert.equal(after2.llm.apiKey, 'sk-temporary-other');
  assert.ok(!after2.llm.apiKey.includes('****'));
});

test('backup: 导出默认脱敏，includeSecrets 才含明文；旧明文快照仍可恢复', async () => {
  seed();
  const masked = backup.exportPayload({});
  assert.equal(masked.masked, true);
  assert.ok(masked.data.config.llm.apiKey.includes('****'));
  assert.ok(masked.data.sources[0].config.token.includes('****'));
  const full = backup.exportPayload({ includeSecrets: true });
  assert.equal(full.masked, false);
  assert.equal(full.data.config.llm.apiKey, REAL_KEY);
  assert.equal(full.data.sources[0].config.token, REAL_TOKEN);
  // 旧版明文快照（masked:false）导入 replace：明文密钥直接生效
  const legacy = { format: backup.FORMAT, version: 1, exportedAt: new Date().toISOString(), masked: false, data: { config: { llm: { providerId: 'deepseek', entryId: 'billing', apiKey: 'sk-legacy-plain', model: 'deepseek-v4' }, general: { pageSize: 30, logRetention: 500, resultRetention: 3000 } }, sources: [{ id: 'src_old', name: '旧源', type: 'github', config: { query: 'x', token: 'ghp_legacy_plain' } }], tasks: [] } };
  const sum = await backup.importPayload(legacy, { mode: 'replace' });
  assert.equal(sum.summary.configApplied, true);
  assert.equal(store.read('config').llm.apiKey, 'sk-legacy-plain');
  assert.equal(store.read('sources')[0].config.token, 'ghp_legacy_plain');
  seed();
});

test('backup: 导入 merge 模式去重、掩码密钥清空、保留真实密钥', async () => {
  seed();
  const payload = {
    format: backup.FORMAT, version: 1, masked: true,
    data: {
      sources: [
        { id: 'src_1', name: 'GitHub 趋势', type: 'github', config: { query: 'agent', token: 'ghp_****7890' } }, // 已存在 → 跳过
        { id: 'src_new', name: '新订阅', type: 'rss', config: { url: 'https://example.com/rss', token: 'rss_****mask' } },
        { name: '新网页', type: 'webpage', config: { urls: 'https://example.com' } }
      ],
      tasks: [
        { name: '新任务', sourceIds: ['src_new'], schedule: { type: 'daily', time: '08:00' } },
        { name: '无效任务', sourceIds: ['missing'] }
      ]
    }
  };
  const r = await backup.importPayload(payload, { mode: 'merge' });
  assert.equal(r.summary.sourcesAdded, 2);
  assert.equal(r.summary.sourcesSkipped, 1);
  assert.equal(r.summary.maskedKeysCleared, 1);
  assert.equal(r.summary.tasksAdded, 1);
  assert.equal(r.summary.tasksSkipped, 1);
  const added = store.read('sources').find(s => s.name === '新订阅');
  assert.equal(added.config.token, '', '无本机旧值可沿用的掩码串应被清空');
  const existing = store.read('sources').find(s => s.id === 'src_1');
  assert.equal(existing.config.token, REAL_TOKEN, '已存在数据源的真实 token 不应被覆盖');
  const tasks = store.read('tasks');
  assert.equal(tasks.length, 1);
  assert.deepEqual(tasks[0].sourceIds, [added.id]);
});

test('backup: 手动备份、列表、删除与非法编号校验', () => {
  seed();
  const m = backup.createManual('手工备份');
  assert.equal(m.deduped, false);
  assert.ok(m.snapshot.id);
  assert.ok(backup.list().items.some(x => x.id === m.snapshot.id));
  assert.throws(() => backup.remove('../etc'), /编号不合法/);
  assert.throws(() => backup.remove('not-exist'), /备份不存在/);
  assert.deepEqual(backup.remove(m.snapshot.id), { deleted: m.snapshot.id });
  // 相同数据再次快照去重
  const a = backup.captureAuto('去重');
  const b = backup.captureAuto('去重');
  assert.equal(b.deduped, true);
  assert.equal(b.snapshot.id, a.snapshot.id);
});
