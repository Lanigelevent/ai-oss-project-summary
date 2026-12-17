'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const classify = require('../lib/classify.js');

test('classify: scoreCategory 英文按词边界、中文按二元切分', () => {
  assert.ok(classify.scoreCategory('KV Cache 压缩与分页注意力', 'KV Cache') >= 7);
  assert.equal(classify.scoreCategory('纯 RAG 检索系统', 'KV Cache'), 0);
  assert.ok(classify.scoreCategory('底层架构三专题：KV Cache 与多 Agent', '底层架构') >= 4);
  assert.equal(classify.scoreCategory('', 'Agent'), 0);
  assert.equal(classify.scoreCategory('Agent 系统', ''), 0);
});

test('classify: pickCategory 标题权重高于正文并支持回退', () => {
  const item = { title: 'vLLM PagedAttention：KV Cache 分页注意力', summary: '介绍推理引擎的显存管理', meta: {} };
  assert.equal(classify.pickCategory(item, ['KV Cache', 'Agent 编排', 'RAG 与知识库'], ''), 'KV Cache');
  assert.equal(classify.pickCategory(item, [], ''), '综合资料');
  assert.equal(classify.pickCategory(item, ['完全无关的类别名'], ''), '综合资料');
});

test('classify: deriveTags 合并主题、语言、关键词与类别', () => {
  const item = { title: 'vLLM KV Cache 推理引擎', summary: '面向生产环境的推理服务', meta: { topics: ['llm', 'serving'], language: 'Python' } };
  const tags = classify.deriveTags(item, '推理框架', 'github');
  assert.ok(tags.includes('llm'));
  assert.ok(tags.includes('Python'));
  assert.ok(tags.includes('KV Cache'));
  assert.ok(tags.includes('推理框架'));
  assert.ok(tags.length <= 6);
  const fallback = classify.deriveTags({ title: 'x', meta: {} }, '综合资料', 'local');
  assert.deepEqual(fallback, ['本地文档']);
});

test('classify: fallbackFields 支持 llm_error / 普通规则归档', () => {
  const item = { title: '多 Agent 协作框架', summary: '多 Agent 编排与工具调用', sourceName: '本地知识库', meta: {} };
  const err = classify.fallbackFields(item, { categories: ['Agent 编排'] }, { sourceType: 'local', reason: 'llm_error', error: '429 限流' });
  assert.equal(err.category, 'Agent 编排');
  assert.match(err.insight, /LLM 归纳失败/);
  assert.match(err.insight, /429/);
  const ok = classify.fallbackFields(item, { categories: ['Agent 编排'] }, { sourceType: 'local' });
  assert.match(ok.insight, /归入「Agent 编排」/);
  assert.ok(ok.summary.length <= 301);
  const partial = classify.fallbackFields(item, { categories: [] }, { sourceType: 'local', reason: 'llm_partial' });
  assert.match(partial.insight, /字段不完整/);
});

test('classify: normalizeLlmResult 规范化模型返回并补齐缺失字段', () => {
  const item = { title: 'RAG 知识库检索增强', summary: '原文摘要', raw: '原文', meta: {} };
  const rules = { categories: ['RAG 与知识库'] };
  const r1 = classify.normalizeLlmResult({ category: '未分类', summary: '', tags: [], insight: '', llmModel: 'm', usage: { total_tokens: 1 } }, item, rules, 'webpage');
  assert.equal(r1.category, 'RAG 与知识库');
  assert.equal(r1.summary, '原文摘要');
  assert.ok(r1.tags.length > 0);
  assert.match(r1.insight, /归入「RAG 与知识库」/);
  assert.equal(r1.llmModel, 'm');
  assert.deepEqual(r1.usage, { total_tokens: 1 });
  const r2 = classify.normalizeLlmResult({ category: '安全治理', summary: '模型摘要', tags: ['安全', '安全', ' 治理 '], insight: '要点' }, item, rules, 'webpage');
  assert.equal(r2.category, '安全治理');
  assert.deepEqual(r2.tags, ['安全', '治理']);
  assert.equal(r2.insight, '要点');
});

test('classify: fingerprintOf 显式指纹截断、缺省按标题+摘要+正文计算', () => {
  assert.equal(classify.fingerprintOf({ fingerprint: 'abc123', title: 't' }), 'abc123');
  assert.equal(classify.fingerprintOf({ fingerprint: 'x'.repeat(50) }).length, 32);
  const a = classify.fingerprintOf({ title: 'A', summary: 'B', raw: 'C' });
  const b = classify.fingerprintOf({ title: 'A', summary: 'B', raw: 'C' });
  const c = classify.fingerprintOf({ title: 'A', summary: 'B', raw: 'D' });
  assert.match(a, /^[0-9a-f]{16}$/);
  assert.equal(a, b);
  assert.notEqual(a, c);
});
