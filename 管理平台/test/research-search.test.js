'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const rs = require('../lib/research-search.js');

test('research-search: tokenize 与 Python 版一致（CJK 二元组、单字、ASCII 词项、τ→tau）', () => {
  assert.deepEqual(rs.tokenize('KV Cache 分页注意力'), ['kv', 'cache', '分页', '页注', '注意', '意力']);
  assert.deepEqual(rs.tokenize('中'), ['中']);
  assert.deepEqual(rs.tokenize('A 123 x_y a.b'), ['123', 'x_y', 'a.b']);
  assert.ok(rs.tokenize('τ-Attention').includes('tau-attention'));
  assert.deepEqual(rs.tokenize(''), []);
});

test('research-search: rankChunks BM25 排序、kinds 过滤与 snippet 形状', () => {
  const chunks = [
    { kind: 'doc', doc: 'd1.md', anchor: 'A', source: 'd1.md#A', text: 'KV Cache 压缩 分页注意力 是推理引擎的核心优化' },
    { kind: 'doc', doc: 'd2.md', anchor: 'B', source: 'd2.md#B', text: '多 Agent 编排与工具调用协议' },
    { kind: 'spec', doc: 's.json', anchor: 'repo', source: 's.json#repo', text: 'KV Cache 压缩 实现细节', repo: 'x/y' }
  ];
  const hits = rs.rankChunks(chunks, 'KV Cache 压缩', 5);
  assert.equal(hits.length, 2);
  assert.equal(hits[0].kind, 'spec');
  assert.ok(hits[0].score >= hits[1].score);
  assert.deepEqual(Object.keys(hits[0]).sort(), ['anchor', 'doc', 'kind', 'score', 'source', 'text']);
  assert.ok(hits[0].text.length <= 600);
  const docsOnly = rs.rankChunks(chunks, 'KV Cache', 5, ['doc']);
  assert.ok(docsOnly.every(h => h.kind === 'doc'));
  assert.deepEqual(rs.rankChunks(chunks, '', 5), []);
  assert.deepEqual(rs.rankChunks(chunks, '不存在的词xyz', 5), []);
});

test('research-search: 索引检索与 CLI 对齐（示例查询 top-5）', () => {
  const r = rs.search('KV Cache 压缩 分页注意力', { top: 5 });
  assert.equal(r.query, 'KV Cache 压缩 分页注意力');
  assert.equal(r.hits.length, 5);
  assert.equal(r.hits[0].kind, 'spec');
  assert.match(r.hits[0].source, /spec_w5_05/);
  const docHits = rs.search('KV Cache 压缩 分页注意力', { top: 5, kind: 'doc' });
  assert.equal(docHits.hits[0].kind, 'doc');
  assert.match(docHits.hits[0].source, /主题研究_底层架构三专题_扩充版/);
  assert.ok(docHits.hits[0].score > 0, '文档命中应带正分');
  const onlyDoc = rs.search('Agent 沙箱 权限', { top: 3, kind: 'doc' });
  assert.ok(onlyDoc.hits.every(h => h.kind === 'doc'));
  const meta = rs.indexMeta();
  assert.equal(meta.chunks, rs.loadIndex().chunks.length);
  assert.ok(meta.chunks >= 5000, '索引应包含知识库文档而非仅归档 Markdown');
  assert.ok(meta.file.endsWith('rag_index.json'));
});

test('research-search: 档案导出 Markdown（研究方案 / 项目仓库 / 不存在）', () => {
  const D = rs.loadResearchDb();
  const sid = Object.keys(D.showcase)[0];
  const r = rs.exportDossierMarkdown(sid);
  assert.equal(r.id, sid);
  assert.match(r.markdown, /^# /);
  assert.match(r.markdown, /档案 ID/);
  assert.match(r.markdown, /来源：项目研究档案库/);
  const rid = Object.keys(D.repos)[0];
  const rr = rs.exportDossierMarkdown(rid);
  assert.match(rr.markdown, /仓库：/);
  assert.equal(rs.exportDossierMarkdown('showcase:not-exist'), null);
});
