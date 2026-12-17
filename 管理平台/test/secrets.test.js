'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const secrets = require('../lib/secrets.js');

test('secrets: isMasked / resolveStoredKey', () => {
  assert.equal(secrets.isMasked('sk-1234****abcd'), true);
  assert.equal(secrets.isMasked('sk-plain'), false);
  const cur = { providerId: 'openai', entryId: 'billing', apiKey: 'sk-active', entries: { 'openai:billing': { apiKey: 'sk-entry' }, 'deepseek:billing': { apiKey: 'sk-ds' } } };
  assert.equal(secrets.resolveStoredKey(cur, 'openai', 'billing', 'sk-new'), 'sk-new');
  assert.equal(secrets.resolveStoredKey(cur, 'openai', 'billing', 'sk-12****abcd'), 'sk-entry');
  assert.equal(secrets.resolveStoredKey(cur, 'deepseek', 'billing', ''), 'sk-ds');
  assert.equal(secrets.resolveStoredKey(cur, 'openai', 'billing', ''), 'sk-entry');
  assert.equal(secrets.resolveStoredKey({ providerId: 'x', entryId: 'y', apiKey: 'sk-fallback', entries: {} }, 'x', 'y', ''), 'sk-fallback');
  assert.equal(secrets.resolveStoredKey({}, 'a', 'b', ''), '');
});

test('secrets: maskConfig / maskSources 不泄露明文且不修改入参', () => {
  const cfg = { llm: { apiKey: 'sk-1234567890abcdef', entries: { 'a:b': { apiKey: 'sk-entry-123456' }, 'c:d': { apiKey: '' } } }, general: { pageSize: 30 } };
  const masked = secrets.maskConfig(cfg);
  assert.ok(!masked.llm.apiKey.includes('1234567890'));
  assert.ok(masked.llm.apiKey.includes('****'));
  assert.ok(masked.llm.entries['a:b'].apiKey.includes('****'));
  assert.equal(masked.llm.entries['c:d'].apiKey, '');
  assert.equal(cfg.llm.apiKey, 'sk-1234567890abcdef', '入参不应被修改');
  const src = secrets.maskSources([{ id: 's1', config: { token: 'ghp_secret_token', path: '.' } }, { id: 's2', config: { apiKey: 'key123456789', path: 'x' } }]);
  assert.ok(src[0].config.token.includes('****'));
  assert.ok(src[1].config.apiKey.includes('****'));
  assert.equal(src[0].config.path, '.');
  assert.equal(secrets.maskSources(undefined).length, 0);
});

test('secrets: preserveConfigSecrets 六种组合', () => {
  const oldLlm = {
    providerId: 'openai', entryId: 'billing', apiKey: 'sk-old-active',
    entries: { 'openai:billing': { apiKey: 'sk-old-entry' }, 'deepseek:billing': { apiKey: 'sk-ds-old' } }
  };
  const old = { llm: oldLlm };
  // 1. 掩码输入沿用旧值（同 active 优先取 active 旧密钥）
  const a = secrets.preserveConfigSecrets({ llm: { providerId: 'openai', entryId: 'billing', apiKey: 'sk-o****tive', entries: {} } }, old);
  assert.equal(a.llm.apiKey, 'sk-old-active');
  // 2. 明文输入使用新值
  const b = secrets.preserveConfigSecrets({ llm: { providerId: 'openai', entryId: 'billing', apiKey: 'sk-new', entries: {} } }, old);
  assert.equal(b.llm.apiKey, 'sk-new');
  // 3. 切换到另一入口：沿用该入口旧密钥
  const c = secrets.preserveConfigSecrets({ llm: { providerId: 'deepseek', entryId: 'billing', apiKey: '', entries: {} } }, old);
  assert.equal(c.llm.apiKey, 'sk-ds-old');
  // 4. entries 掩码沿用旧值
  const d = secrets.preserveConfigSecrets({ llm: { providerId: 'openai', entryId: 'billing', apiKey: '', entries: { 'deepseek:billing': { apiKey: 'sk-d****-old' } } } }, old);
  assert.equal(d.llm.entries['deepseek:billing'].apiKey, 'sk-ds-old');
  // 5. entries 明文覆盖
  const e = secrets.preserveConfigSecrets({ llm: { providerId: 'openai', entryId: 'billing', apiKey: '', entries: { 'deepseek:billing': { apiKey: 'sk-ds-new' } } } }, old);
  assert.equal(e.llm.entries['deepseek:billing'].apiKey, 'sk-ds-new');
  // 6. 本机无旧值 → 掩码清空
  const f = secrets.preserveConfigSecrets({ llm: { providerId: 'zhipu', entryId: 'billing', apiKey: 'sk-z****mask', entries: { 'zhipu:billing': { apiKey: 'sk-z****mask' } } } }, old);
  assert.equal(f.llm.apiKey, '');
  assert.equal(f.llm.entries['zhipu:billing'].apiKey, '');
});

test('secrets: preserveSourceSecrets 按 id 或名称+类型沿用真值', () => {
  const old = [
    { id: 's1', name: 'GitHub 源', type: 'github', config: { token: 'ghp_real', query: 'x' } },
    { id: 's2', name: '本地文档', type: 'local', config: { path: '.', token: 'tok-old' } }
  ];
  const inc = [
    { id: 's1', name: 'GitHub 源', type: 'github', config: { token: 'ghp_****real' } },
    { id: 's9', name: '本地文档', type: 'local', config: { token: '' } },
    { id: 's3', name: '新源', type: 'rss', config: { token: 'tok-****xxxx' } },
    { id: 's4', name: '新源2', type: 'rss', config: { token: 'tok-new' } }
  ];
  const out = secrets.preserveSourceSecrets(inc, old);
  assert.equal(out[0].config.token, 'ghp_real');
  assert.equal(out[1].config.token, 'tok-old');
  assert.equal(out[2].config.token, 'tok-****xxxx', '无旧值时不改动，由 stripMaskedSourceSecrets 清空');
  assert.equal(out[3].config.token, 'tok-new');
  assert.equal(secrets.stripMaskedSourceSecrets({ config: { token: 'tok-****xxxx' } }).config.token, '');
});
