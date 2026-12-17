'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const providers = require('../lib/providers.js');

test('providers: 目录结构与常量', () => {
  assert.deepEqual(providers.LEVELS, ['off', 'minimal', 'low', 'medium', 'high', 'max']);
  assert.ok(providers.PROVIDERS.length >= 30);
  assert.ok(providers.CATEGORIES.length > 0);
  assert.equal(providers.ANTHROPIC_BUDGET.medium, 4096);
});

test('providers: getProvider / getEntry / resolveEntryMeta', () => {
  const p = providers.getProvider('openai');
  assert.ok(p && p.entries.length >= 1);
  assert.equal(providers.getProvider('not-exist'), null);
  assert.equal(providers.getEntry('openai', 'nope').id, p.entries[0].id, '未知入口回退到第一个入口');
  assert.equal(providers.getEntry('not-exist', 'x'), null);
  const meta = providers.resolveEntryMeta('openai', p.entries[0].id);
  assert.equal(meta.providerId, 'openai');
  assert.equal(meta.protocol, 'openai');
  assert.equal(meta.authStyle, 'bearer');
  assert.equal(providers.resolveEntryMeta('not-exist', 'x'), null);
});

test('providers: inferEntry 精确匹配 / 前缀宽松匹配 / 未知回退 custom', () => {
  assert.equal(providers.inferEntry('https://api.openai.com/v1/chat/completions').providerId, 'openai');
  assert.equal(providers.inferEntry('https://api.openai.com/v1').providerId, 'openai');
  assert.equal(providers.inferEntry('https://api.anthropic.com/v1').providerId, 'anthropic');
  const unk = providers.inferEntry('https://example.invalid/v1');
  assert.equal(unk.providerId, 'custom');
  assert.equal(unk.entryId, 'default');
  assert.equal(providers.inferEntry('').providerId, 'custom');
});

test('providers: publicCatalog 暴露入口元数据且不含密钥字段', () => {
  const cat = providers.publicCatalog();
  assert.equal(cat.levels.length, 6);
  assert.ok(Array.isArray(cat.categories));
  assert.ok(Array.isArray(cat.providers));
  const openai = cat.providers.find(p => p.id === 'openai');
  assert.ok(openai);
  assert.ok(openai.entries.length >= 1);
  for (const e of openai.entries) {
    assert.equal(e.apiKey, undefined);
    assert.equal(e.token, undefined);
    assert.ok('requiresKey' in e);
    assert.ok('protocol' in e);
  }
});

test('providers: fallbackModels 返回补全后的参考模型列表', () => {
  const p = providers.getProvider('openai');
  const list = providers.fallbackModels(p, p.entries[0]);
  assert.ok(list.length > 0);
  assert.ok(list.every(m => typeof m.id === 'string' && m.live === false));
  const top = list.find(m => m.id === 'gpt-6.3-astra');
  assert.ok(top, '目录内模型应存在');
  assert.equal(top.contextWindow, 1050000);
  assert.equal(top.maxOutput, 128000);
  assert.equal(top.thinking.supported, true);
  const empty = providers.fallbackModels({ id: 'x' }, { models: [] });
  assert.deepEqual(empty, []);
});

test('providers: enrichModel / 推理能力推断', () => {
  assert.ok(providers.inferContextWindow('gpt-4o') > 0);
  const p = providers.getProvider('openai');
  const m = providers.enrichModel('openai', p.entries[0], { id: 'gpt-4o-mini', created: 1700000000 });
  assert.equal(m.id, 'gpt-4o-mini');
  assert.ok(m.contextWindow > 0);
  assert.ok(m.maxOutput > 0);
  assert.ok(m.thinking && typeof m.thinking.supported === 'boolean');
});
