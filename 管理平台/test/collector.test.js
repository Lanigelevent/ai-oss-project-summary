'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'aioss-collector-test-'));
const WS = path.join(TMP, 'ws');
fs.mkdirSync(WS, { recursive: true });
process.env.AI_CONSOLE_ROOT = WS;
process.env.AI_CONSOLE_DATA_DIR = path.join(TMP, 'data');

const { parseRssItems, collect, testSource } = require('../lib/collector.js');

test('collector: parseRssItems 解析 RSS 2.0 与 Atom（含自闭合 link）', () => {
  const rss = `<rss><channel>
    <item><title>文章 A</title><link>https://example.com/a</link><guid>g-a</guid><description>摘要 A</description></item>
    <item><title>文章 B</title><link>http://example.com/b</link><description><![CDATA[<p>摘要 B</p>]]></description></item>
  </channel></rss>`;
  const items = parseRssItems(rss);
  assert.equal(items.length, 2);
  assert.equal(items[0].title, '文章 A');
  assert.equal(items[0].url, 'https://example.com/a');
  assert.equal(items[0].externalId, 'rss_g-a');
  assert.equal(items[1].url, 'http://example.com/b');

  const atom = `<feed><entry><title>Atom 条目</title><link rel="alternate" href="https://example.com/atom"/><id>urn:uuid:1</id><summary>摘要</summary></entry></feed>`;
  const a = parseRssItems(atom);
  assert.equal(a.length, 1);
  assert.equal(a[0].url, 'https://example.com/atom');
  assert.equal(a[0].title, 'Atom 条目');
});

test('collector: parseRssItems 丢弃非法协议与缺链接条目', () => {
  const xml = `<rss><channel>
    <item><title>恶意 JS</title><link>javascript:alert(1)</link></item>
    <item><title>数据 URI</title><link>data:text/html,<script>alert(1)</script></link></item>
    <item><title>无链接</title><description>没有链接</description></item>
    <item><title>合法</title><link>https://ok.example/x</link></item>
    <item><description>无标题</description><link>https://ok.example/y</link></item>
  </channel></rss>`;
  const items = parseRssItems(xml);
  assert.equal(items.length, 1);
  assert.equal(items[0].url, 'https://ok.example/x');
  assert.ok(items.every(i => /^https?:\/\//i.test(i.url)));
});

test('collector: 本地源深度限制与 exclude 排除项', async () => {
  const root = process.env.AI_CONSOLE_ROOT;
  fs.writeFileSync(path.join(root, 'root.md'), '# 根文档\n\n根内容\n', 'utf8');
  fs.mkdirSync(path.join(root, 'a', 'b', 'c'), { recursive: true });
  fs.writeFileSync(path.join(root, 'a', 'a1.md'), '# A1\n\n内容\n', 'utf8');
  fs.writeFileSync(path.join(root, 'a', 'b', 'b1.md'), '# B1\n\n内容\n', 'utf8');
  fs.writeFileSync(path.join(root, 'a', 'b', 'c', 'c1.md'), '# C1\n\n内容\n', 'utf8');
  fs.mkdirSync(path.join(root, 'skipme'), { recursive: true });
  fs.writeFileSync(path.join(root, 'skipme', 'skip.md'), '# 跳过\n\n内容\n', 'utf8');
  fs.writeFileSync(path.join(root, 'ignored.txt'), '纯文本不在扩展名内', 'utf8');

  const d0 = await collect({ type: 'local', config: { path: '.', exts: '.md', depth: 0 } }, () => {});
  assert.deepEqual(d0.map(x => x.title).sort(), ['根文档']);

  const d1 = await collect({ type: 'local', config: { path: '.', exts: '.md', depth: 1 } }, () => {});
  assert.ok(d1.some(x => x.title === 'A1'));
  assert.ok(!d1.some(x => x.title === 'B1'));

  const d2 = await collect({ type: 'local', config: { path: '.', exts: '.md', depth: 2 } }, () => {});
  assert.ok(d2.some(x => x.title === 'B1'));
  assert.ok(!d2.some(x => x.title === 'C1'));

  const all = await collect({ type: 'local', config: { path: '.', exts: '.md', depth: 4, exclude: 'skipme' } }, () => {});
  assert.ok(all.some(x => x.title === 'C1'));
  assert.ok(!all.some(x => x.title === '跳过'));
  assert.ok(all.every(x => x.externalId.startsWith('local_')));
  assert.ok(all.every(x => x.fingerprint && x.meta && x.meta.hash));
});

test('collector: github 采集（桩 fetch）解析仓库与鉴权头', async () => {
  const orig = global.fetch;
  let seenUrl = '', seenAuth = '';
  global.fetch = async (url, opts = {}) => {
    seenUrl = String(url); seenAuth = (opts.headers && opts.headers.Authorization) || '';
    return { ok: true, status: 200, text: async () => JSON.stringify({ items: [{ id: 7, full_name: 'acme/agent-kit', html_url: 'https://github.com/acme/agent-kit', description: 'Agent toolkit', stargazers_count: 42, language: 'TypeScript', updated_at: '2026-12-01T00:00:00Z', topics: ['agent', 'mcp'] }] }) };
  };
  try {
    const items = await collect({ type: 'github', config: { query: 'agent', token: 'ghp_tok', limit: 5 } }, () => {});
    assert.match(seenUrl, /api\.github\.com\/search\/repositories\?q=agent/);
    assert.equal(seenAuth, 'Bearer ghp_tok');
    assert.equal(items.length, 1);
    assert.equal(items[0].externalId, 'gh_7');
    assert.equal(items[0].title, 'acme/agent-kit');
    assert.equal(items[0].meta.stars, 42);
    assert.deepEqual(items[0].meta.topics, ['agent', 'mcp']);
  } finally { global.fetch = orig; }
  global.fetch = async () => ({ ok: false, status: 403, text: async () => JSON.stringify({ message: 'rate limited' }) });
  try {
    await assert.rejects(() => collect({ type: 'github', config: { query: 'agent' } }, () => {}), /GitHub API 403/);
    await assert.rejects(() => collect({ type: 'github', config: {} }, () => {}), /关键词不能为空/);
  } finally { global.fetch = orig; }
});

test('collector: 未知类型与非法 RSS 地址返回错误', async () => {
  await assert.rejects(() => collect({ type: 'unknown', config: {} }, () => {}), /未知数据源类型/);
  await assert.rejects(() => collect({ type: 'rss', config: { url: 'javascript:alert(1)' } }, () => {}), /RSS 地址不合法/);
  await assert.rejects(() => collect({ type: 'webpage', config: { urls: 'ftp://x' } }, () => {}), /URL 均不合法/);
  const r = await testSource({ type: 'rss', config: { url: 'not-a-url' } }, process.env.AI_CONSOLE_DATA_DIR);
  assert.equal(r.ok, false);
  assert.match(r.error, /不合法/);
});
