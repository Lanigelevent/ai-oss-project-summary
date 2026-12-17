'use strict';
// 服务端基础回归：零新增依赖，使用 Node 内置 test runner（npm test）。
const test = require('node:test');
const assert = require('node:assert/strict');
const http = require('node:http');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'aioss-console-test-'));
process.env.AI_CONSOLE_DATA_DIR = path.join(TMP, 'data');
process.env.AI_CONSOLE_ROOT = path.join(TMP, 'ws');
fs.mkdirSync(process.env.AI_CONSOLE_DATA_DIR, { recursive: true });
fs.mkdirSync(process.env.AI_CONSOLE_ROOT, { recursive: true });

const api = require('../server.js');
const { collect } = require('../lib/collector.js');

function raw(port, { method = 'GET', path: p = '/', headers = {}, body = '' } = {}) {
  return new Promise((resolve, reject) => {
    const req = http.request({ host: '127.0.0.1', port, method, path: p, headers }, r => {
      let data = '';
      r.setEncoding('utf8');
      r.on('data', c => data += c);
      r.on('end', () => resolve({ status: r.statusCode, headers: r.headers, text: data }));
    });
    req.on('error', reject);
    if (body) req.write(body);
    req.end();
  });
}

test('服务端回归：安全边界、计数缓存、版本同步与本地源约束', async t => {
  const addr = await api.start(0, '127.0.0.1');
  const port = addr.port;
  const base = `http://127.0.0.1:${port}`;
  const json = async (p, opts = {}) => {
    const r = await fetch(base + p, opts);
    return { status: r.status, body: await r.json() };
  };

  try {
    await t.test('入口具备 CSP 与基础安全响应头', async () => {
      const r = await fetch(base + '/');
      assert.equal(r.status, 200);
      assert.equal(r.headers.get('x-content-type-options'), 'nosniff');
      assert.equal(r.headers.get('x-frame-options'), 'DENY');
      assert.match(r.headers.get('content-security-policy') || '', /default-src 'self'/);
      assert.match(await r.text(), /pulse-banner/);
    });

    await t.test('拒绝非本机 Host 请求', async () => {
      const r = await raw(port, { path: '/api/health', headers: { Host: 'evil.example' } });
      assert.equal(r.status, 403);
      assert.match(r.text, /仅允许通过本机地址访问/);
    });

    await t.test('拒绝跨源写请求，同源写请求正常', async () => {
      const before = await json('/api/sync');
      const cross = await raw(port, {
        method: 'POST', path: '/api/sources',
        headers: { 'Content-Type': 'application/json', Origin: 'http://evil.example', Host: `127.0.0.1:${port}` },
        body: JSON.stringify({ name: 'x', type: 'local' })
      });
      assert.equal(cross.status, 403);
      assert.equal((await json('/api/sources')).body.data.length, 0);

      const same = await raw(port, {
        method: 'POST', path: '/api/sources',
        headers: { 'Content-Type': 'application/json', Origin: base, Host: `127.0.0.1:${port}` },
        body: JSON.stringify({ name: '同源测试源', type: 'local', config: { path: '.' } })
      });
      assert.equal(same.status, 200);
      assert.equal(JSON.parse(same.text).ok, true);

      const after = await json('/api/sync');
      assert.ok(after.body.data.rev > before.body.data.rev);
      assert.equal(after.body.data.counts.sources, 1);
    });

    await t.test('计数缓存随 rev 更新，健康与总览数据一致', async () => {
      const s = await json('/api/sync');
      const h = await json('/api/health');
      const o = await json('/api/overview');
      assert.equal(h.body.data.counts.sources, s.body.data.counts.sources);
      assert.equal(o.body.data.counts.sources, 1);
      assert.equal(o.body.data.counts.tasks, 0);
      assert.equal(o.body.data.counts.results, 0);
    });

    await t.test('静态资源路径穿越被拒绝', async () => {
      const r = await raw(port, { path: '/..%2f..%2fserver.js' });
      assert.equal(r.status, 403);
    });

    await t.test('研究分册页面带收敛 CSP，入口页不含同步研究库脚本', async () => {
      const r = await fetch(base + '/research/' + encodeURIComponent('总入口.html'));
      assert.equal(r.status, 200);
      const csp = r.headers.get('content-security-policy') || '';
      assert.match(csp, /script-src 'self' 'unsafe-inline'/);
      assert.match(csp, /object-src 'none'/);
      const idx = await (await fetch(base + '/')).text();
      assert.ok(!/src="\/research-projects-data\.js"/.test(idx), '入口页不应同步加载 11 MB 研究库数据');
      assert.match(idx, /ensureResearchDb|按需加载/);
    });

    await t.test('静态资源返回 ETag，命中 If-None-Match 返回 304', async () => {
      const r1 = await fetch(base + '/style.css');
      assert.equal(r1.status, 200);
      const etag = r1.headers.get('etag');
      assert.ok(etag && /^"\d+-\d+"$/.test(etag), 'ETag 形如 "<mtimeMs>-<size>"');
      assert.equal(r1.headers.get('cache-control'), 'no-cache');
      const r2 = await fetch(base + '/style.css', { headers: { 'If-None-Match': etag } });
      assert.equal(r2.status, 304);
      const r3 = await fetch(base + '/style.css', { headers: { 'If-None-Match': '"0-0"' } });
      assert.equal(r3.status, 200);
    });

    await t.test('日志计数缓存：写入日志后 /api/sync 立即反映，缓存命中不重复统计', async () => {
      const store = require('../lib/store.js');
      const sample = [
        { id: 'log_a', taskId: 'task_x', taskName: '测试任务', trigger: 'manual', startAt: new Date().toISOString(), endAt: null, status: 'running', collected: 0, archived: 0, updated: 0, skipped: 0, failed: 0, message: '', formatVersion: 2, steps: [{ t: new Date().toISOString(), level: 'info', msg: 'step1' }, { t: new Date().toISOString(), level: 'info', msg: 'step2' }], progress: null },
        { id: 'log_b', taskId: 'task_y', taskName: '测试任务2', trigger: 'schedule', startAt: new Date().toISOString(), endAt: new Date().toISOString(), status: 'success', collected: 1, archived: 1, updated: 0, skipped: 0, failed: 0, message: 'ok', formatVersion: 2, steps: [], progress: null }
      ];
      store.write('logs', sample);
      const s1 = await json('/api/sync');
      assert.equal(s1.body.data.counts.logs, 2);
      // 缓存命中后的探针：不应重新执行计数（store.counts 不被调用）
      const origCounts = store.counts;
      let countsCalls = 0;
      store.counts = () => { countsCalls++; return origCounts(); };
      try {
        const s2 = await json('/api/sync');
        const s3 = await json('/api/sync');
        assert.equal(s2.body.data.counts.logs, 2);
        assert.equal(s3.body.data.counts.logs, 2);
        assert.equal(countsCalls, 0, '缓存命中时 /api/sync 不应重新统计');
      } finally { store.counts = origCounts; }
      // 再追加一条：签名变化后计数立即更新
      store.appendLimited('logs', { id: 'log_c', taskId: 'task_z', taskName: '测试任务3', trigger: 'manual', startAt: new Date().toISOString(), endAt: null, status: 'success', steps: [], progress: null }, 500);
      const s4 = await json('/api/sync');
      assert.equal(s4.body.data.counts.logs, 3);
    });

    await t.test('进度只存内存：日志存储不重写，GET /api/logs/:id 合并最新 progress', async () => {
      const engine = require('../lib/engine.js');
      const store = require('../lib/store.js');
      const before = store.getLog('log_a');
      engine.setProgress('task_x', 'log_a', { percent: 42, text: '处理中' });
      const after = store.getLog('log_a');
      assert.deepEqual(after, before, 'setProgress 不应改写日志存储');
      assert.equal(after.progress, null);
      const detail = await json('/api/logs/log_a');
      assert.equal(detail.status, 200);
      assert.equal(detail.body.data.progress.percent, 42);
      assert.equal(detail.body.data.progress.text, '处理中');
    });

    await t.test('日志列表默认裁剪 steps，?detail=1 返回完整轨迹', async () => {
      const list = await json('/api/logs');
      const row = list.body.data.find(x => x.id === 'log_a');
      assert.deepEqual(row.steps, []);
      assert.equal(row.stepsCount, 2);
      const full = await json('/api/logs?detail=1');
      const fullRow = full.body.data.find(x => x.id === 'log_a');
      assert.equal(fullRow.steps.length, 2);
    });

    await t.test('错误响应带错误码（E_NOT_FOUND / E_VALIDATION / E_BUSY）', async () => {
      const nf = await json('/api/not-exist');
      assert.equal(nf.status, 404);
      assert.equal(nf.body.ok, false);
      assert.equal(nf.body.code, 'E_NOT_FOUND');
      assert.ok(nf.body.error);
      const bad = await fetch(base + '/api/sources', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{"name":' });
      const bj = await bad.json();
      assert.equal(bad.status, 400);
      assert.equal(bj.code, 'E_VALIDATION');
      const empty = await json('/api/research/search?q=');
      assert.equal(empty.status, 400);
      assert.equal(empty.body.code, 'E_VALIDATION');
    });

    await t.test('研究库检索 API 与档案导出', async () => {
      const r = await json('/api/research/search?q=' + encodeURIComponent('KV Cache 压缩 分页注意力') + '&top=5');
      assert.equal(r.status, 200);
      assert.equal(r.body.data.query, 'KV Cache 压缩 分页注意力');
      assert.equal(r.body.data.hits.length, 5);
      for (const h of r.body.data.hits) {
        assert.ok(h.kind && h.source && h.anchor && typeof h.score === 'number' && h.text);
      }
      const docOnly = await json('/api/research/search?q=Agent&top=3&kind=doc');
      assert.ok(docOnly.body.data.hits.every(h => h.kind === 'doc'));
      const exp = await json('/api/research/export?id=' + encodeURIComponent('showcase:a-mla'));
      assert.equal(exp.status, 200);
      assert.match(exp.body.data.markdown, /^# /);
      assert.match(exp.body.data.markdown, /档案 ID/);
      const nf = await json('/api/research/export?id=' + encodeURIComponent('showcase:not-exist'));
      assert.equal(nf.status, 404);
      assert.equal(nf.body.code, 'E_NOT_FOUND');
    });

    await t.test('本地数据源路径与符号链接不越界', async () => {
      await assert.rejects(() => collect({ type: 'local', config: { path: '../outside' } }, () => {}, process.env.AI_CONSOLE_DATA_DIR), /安全限制/);
      const inside = path.join(process.env.AI_CONSOLE_ROOT, 'inside.md');
      fs.writeFileSync(inside, '# 标题\n\n测试内容。\n', 'utf8');
      let linked = false;
      try {
        fs.symlinkSync(inside, path.join(process.env.AI_CONSOLE_ROOT, 'link.md'));
        linked = true;
      } catch (_) { /* Windows 未启用开发者模式时跳过符号链接样本 */ }
      const items = await collect({ type: 'local', config: { path: '.', exts: '.md' } }, () => {}, process.env.AI_CONSOLE_DATA_DIR);
      assert.equal(items.length, 1);
      assert.equal(items[0].title, '标题');
      if (linked) assert.ok(items.every(x => !String(x.externalId).includes('link.md')));
    });
  } finally {
    await api.stop();
    fs.rmSync(TMP, { recursive: true, force: true });
  }
});
