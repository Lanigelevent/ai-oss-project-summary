'use strict';
// 检索增强：元数据过滤（doc / repo / minScore）与可选 LLM rerank。
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'aioss-rerank-'));
process.env.AI_CONSOLE_DATA_DIR = path.join(TMP, 'data');
fs.mkdirSync(process.env.AI_CONSOLE_DATA_DIR, { recursive: true });

const rs = require('../lib/research-search');
const { rerank, parseOrder } = require('../lib/research-rerank');

test('rerank: parseOrder 处理越界/重复/缺失项', () => {
  assert.deepEqual(parseOrder('{"order":[3,1,2]}', 3), [2, 0, 1]);
  assert.deepEqual(parseOrder('{"order":[2,2,9]}', 3), [1, 0, 2]);
  assert.equal(parseOrder('no json', 3), null);
  assert.deepEqual(parseOrder('[3,1,2]', 3), [2, 0, 1]);
  assert.deepEqual(parseOrder('3,1,2', 3), [2, 0, 1]);
  assert.equal(parseOrder('{"order":"x"}', 3), null);
});

test('rerank: 启用模型时按模型顺序重排，失败时原样返回', async () => {
  const hits = [
    { kind: 'doc', source: 'a', text: 'A' },
    { kind: 'doc', source: 'b', text: 'B' },
    { kind: 'doc', source: 'c', text: 'C' }
  ];
  const cfg = { enabled: true, apiKey: 'sk-test', model: 'm', baseUrl: 'https://example.com/v1' };
  const ok = await rerank({ query: 'q', hits, cfg, chatFn: async () => ({ content: '{"order":[3,1,2]}' }) });
  assert.equal(ok.reranked, true);
  assert.deepEqual(ok.hits.map(h => h.source), ['c', 'a', 'b']);

  const disabled = await rerank({ query: 'q', hits, cfg: { enabled: false } });
  assert.equal(disabled.reranked, false);
  assert.equal(disabled.reason, 'llm-disabled');
  assert.deepEqual(disabled.hits, hits);

  const empty = await rerank({ query: 'q', hits, cfg, chatFn: async () => ({ content: '' }) });
  assert.equal(empty.reason, 'empty-response');

  const failed = await rerank({ query: 'q', hits, cfg, chatFn: async () => { throw new Error('boom'); } });
  assert.equal(failed.reranked, false);
  assert.equal(failed.reason, 'llm-error');
  assert.deepEqual(failed.hits, hits);
});

test('rerank: 不设输出预算，交由后端模型决定', async () => {
  const hits = [{ kind: 'doc', source: 'a', text: 'A' }, { kind: 'doc', source: 'b', text: 'B' }];
  let seen = null;
  const cfg = { enabled: true, apiKey: 'sk-test', model: 'm', baseUrl: 'https://example.com/v1', maxTokens: 2048 };
  let seenOpts = null;
  const r = await rerank({ query: 'q', hits, cfg, chatFn: async (c, _m, o) => { seen = c; seenOpts = o; return { content: '{"order":[1,2]}' }; } });
  assert.equal(r.reranked, true);
  assert.equal(seen.maxTokens, null, '不设输出预算，交由后端模型决定');
  assert.equal(seen.temperature, 0);
  assert.equal(seen.reasoningEffort, 'off');
  assert.equal(seenOpts.jsonMode, true);
  assert.equal(seenOpts.ignoreThinking, true);
});

test('检索过滤：doc 前缀、repo 前缀与 minScore', () => {
  const all = rs.search('KV Cache', { top: 10 });
  assert.ok(all.hits.length > 0);
  const onlyArchive = rs.search('KV Cache', { top: 10, doc: '归档/' });
  assert.ok(onlyArchive.hits.every(h => String(h.source).startsWith('归档/') || String(h.doc || '').startsWith('归档/')));
  const repoHits = rs.search('推理', { top: 10, repo: 'turboderp' });
  assert.ok(repoHits.hits.length > 0);
  const high = rs.search('KV Cache', { top: 10, minScore: all.hits[0].score });
  assert.ok(high.hits.every(h => h.score >= all.hits[0].score));
});
