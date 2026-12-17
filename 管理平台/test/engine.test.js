'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
process.env.AI_CONSOLE_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), 'aioss-engine-test-'));
const engine = require('../lib/engine.js');
const { planDedup } = require('../lib/classify.js');

test('engine: scheduleNext interval 锚点推进与过期回退', () => {
  const now = Date.now();
  const next = engine.scheduleNext({ schedule: { type: 'interval', minutes: 15 } }, now);
  assert.equal(next, now + 15 * 60000);
  const stale = engine.scheduleNext({ schedule: { type: 'interval', minutes: 15 } }, now - 3600 * 1000);
  assert.ok(stale >= now + 15 * 60000 && stale <= Date.now() + 15 * 60000 + 50);
  const minOne = engine.scheduleNext({ schedule: { type: 'interval', minutes: 1 } }, now);
  assert.equal(minOne, now + 60000);
});

test('engine: scheduleNext daily 跨日不早于当前时间', () => {
  const now = Date.now();
  const next = engine.scheduleNext({ schedule: { type: 'daily', time: '09:00' } }, now);
  const d = new Date(next);
  assert.equal(d.getHours(), 9);
  assert.equal(d.getMinutes(), 0);
  assert.equal(d.getSeconds(), 0);
  assert.ok(next > now - 1000);
  assert.ok(next <= now + 25 * 3600 * 1000);
});

test('engine: scheduleNext weekly 命中目标星期并处理当日已过', () => {
  const now = Date.now();
  const today = new Date(now).getDay();
  const next = engine.scheduleNext({ schedule: { type: 'weekly', weekday: today, time: '09:30' } }, now);
  const d = new Date(next);
  assert.equal(d.getDay(), today);
  assert.equal(d.getHours(), 9);
  assert.equal(d.getMinutes(), 30);
  assert.ok(next > now, '同日 09:30 已过时应顺延到下周');
  const other = (today + 3) % 7;
  const n2 = engine.scheduleNext({ schedule: { type: 'weekly', weekday: other, time: '09:30' } }, now);
  assert.equal(new Date(n2).getDay(), other);
});

test('engine: isFatalLLMError / isTransientLLMError 分类表', () => {
  const fatal = ['密钥无效或缺失（401）', '无权限访问该模型（403）', '接口路径或模型名不存在（404）', '无法连接接口：ECONNREFUSED', '请求超时（60000ms）', 'ENOTFOUND'];
  const transient = ['调用频率或额度受限（429）', 'rate limit exceeded', '服务端错误（500）', '网关错误（502）', '服务暂不可用（503）', 'timeout', 'ECONNRESET'];
  for (const m of fatal) assert.equal(engine.isFatalLLMError(m), true, m + ' 应判为致命');
  for (const m of transient) {
    assert.equal(engine.isFatalLLMError(m), false, m + ' 不应判为致命');
    assert.equal(engine.isTransientLLMError(m), true, m + ' 应判为可重试');
  }
  assert.equal(engine.isFatalLLMError('模型返回格式异常'), false);
  assert.equal(engine.isTransientLLMError('模型返回格式异常'), false);
});

test('engine: planDedup 去重 / 更新 / LLM 升级 / URL 占用分支', () => {
  const existing = [
    { id: 'r1', sourceId: 's1', externalId: 'e1', fingerprint: 'fp1', processedBy: 'llm', url: 'https://a/1' },
    { id: 'r2', sourceId: 's1', externalId: 'e2', fingerprint: 'fp2', processedBy: 'collector', url: 'https://a/2' },
    { id: 'r3', sourceId: 's1', externalId: 'e3', fingerprint: 'fp3-old', processedBy: 'llm', url: 'https://a/3' },
    { id: 'r4', sourceId: 's2', externalId: 'e4', fingerprint: 'fp4', processedBy: 'llm', url: 'https://a/4' }
  ];
  const items = [
    { sourceId: 's1', externalId: 'e1', title: 't1', summary: 'same', fingerprint: 'fp1' },                 // 跳过
    { sourceId: 's1', externalId: 'e2', title: 't2', summary: 'same', fingerprint: 'fp2' },                 // LLM 升级
    { sourceId: 's1', externalId: 'e3', title: 't3', summary: 'changed', fingerprint: 'fp3-new' },          // 更新
    { sourceId: 's2', externalId: 'e5', title: 't5', url: 'https://a/4' },                                  // URL 占用跳过
    { sourceId: 's2', externalId: 'e6', title: 't6', url: 'https://a/6' }                                   // 新增
  ];
  const r = planDedup(items, existing, true);
  assert.equal(r.skipped, 2);
  assert.equal(r.plannedUpdates, 1);
  assert.equal(r.plannedUpgrades, 1);
  assert.equal(r.fresh.length, 3);
  assert.deepEqual(r.fresh.map(x => x.externalId), ['e2', 'e3', 'e6']);
  assert.equal(r.fresh[0]._oldId, 'r2');
  assert.equal(r.fresh[1]._oldId, 'r3');
  assert.equal(r.fresh[2]._oldId, undefined);
  assert.ok(r.fresh[2]._fp);
  // LLM 不可用：规则整理结果不再升级
  const noLlm = planDedup(items, existing, false);
  assert.equal(noLlm.plannedUpgrades, 0);
  assert.deepEqual(noLlm.fresh.map(x => x.externalId), ['e3', 'e6']);
  assert.equal(noLlm.skipped, 3);
  // 已有成果缺少 fingerprint：按未变更跳过
  const noFp = planDedup([{ sourceId: 's1', externalId: 'e9' }], [{ id: 'r9', sourceId: 's1', externalId: 'e9', fingerprint: '' }], true);
  assert.equal(noFp.fresh.length, 0);
  assert.equal(noFp.skipped, 1);
});
