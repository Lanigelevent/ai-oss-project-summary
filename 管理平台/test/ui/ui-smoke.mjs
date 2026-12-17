#!/usr/bin/env node
// UI 回归（无头 Edge + CDP，零第三方依赖，Node 22 内置 WebSocket）
// 用法：node test/ui/ui-smoke.mjs    （可用 EDGE_PATH 指定 msedge 路径）
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'aioss-ui-'));
const DATA = path.join(TMP, 'data');
const EDGE_PROFILE = path.join(TMP, 'edge-profile');
fs.mkdirSync(DATA, { recursive: true });
fs.mkdirSync(EDGE_PROFILE, { recursive: true });
process.env.AI_CONSOLE_DATA_DIR = DATA;
process.env.AI_CONSOLE_ROOT = path.join(TMP, 'ws');
fs.mkdirSync(process.env.AI_CONSOLE_ROOT, { recursive: true });

const EDGE_CANDIDATES = [
  process.env.EDGE_PATH,
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
  '/usr/bin/microsoft-edge', '/usr/bin/google-chrome', '/usr/bin/chromium'
].filter(Boolean);
const EDGE = EDGE_CANDIDATES.find(p => fs.existsSync(p));
if (!EDGE) { console.log('⚠ 未找到 Edge/Chromium，跳过 UI 回归（可设置 EDGE_PATH）'); process.exit(0); }

// ---------- 种子数据 ----------
const results = Array.from({ length: 15 }, (_, i) => ({
  id: 'res_' + i, taskId: 'task_1', taskName: '演示任务', sourceId: 'src_1', sourceName: '本地知识库', sourceType: 'local',
  externalId: 'ext_' + i, title: `演示成果 ${i}：多 Agent 编排与 KV Cache 优化`, url: i % 5 === 0 ? 'javascript:alert(1)' : `https://example.com/${i}`,
  rawSummary: '原始摘要', meta: {}, createdAt: new Date(Date.now() - i * 1000).toISOString(), updatedAt: new Date().toISOString(),
  fingerprint: 'fp' + i, formatVersion: 2, processedBy: i % 2 ? 'llm' : 'collector', category: i % 2 ? 'Agent 编排' : 'KV Cache',
  summary: '归纳摘要内容', tags: ['Agent'], insight: '要点', llmModel: '', usage: null
}));
const logs = [{
  id: 'log_1', taskId: 'task_1', taskName: '演示任务', trigger: 'manual', startAt: new Date().toISOString(), endAt: new Date().toISOString(),
  status: 'success', collected: 15, archived: 15, updated: 0, skipped: 0, failed: 0, message: '成功', formatVersion: 2,
  steps: [{ t: new Date().toISOString(), level: 'info', msg: '步骤一' }, { t: new Date().toISOString(), level: 'info', msg: '步骤二' }], progress: null
}];
fs.writeFileSync(path.join(DATA, 'config.json'), JSON.stringify({ llm: { enabled: false }, general: { pageSize: 10, logRetention: 500, resultRetention: 3000 }, updatedAt: null }), 'utf8');
fs.writeFileSync(path.join(DATA, 'sources.json'), JSON.stringify([{ id: 'src_1', name: '本地知识库', type: 'local', config: { path: '.' }, enabled: true, description: '' }]), 'utf8');
fs.writeFileSync(path.join(DATA, 'tasks.json'), JSON.stringify([{ id: 'task_1', name: '演示任务', description: '', enabled: true, sourceIds: ['src_1'], schedule: { type: 'manual' }, rules: { categories: ['KV Cache', 'Agent 编排'] }, status: 'idle', runCount: 1, lastRunAt: new Date().toISOString(), lastStatus: 'success', createdAt: new Date().toISOString(), nextRunAt: null }]), 'utf8');
fs.writeFileSync(path.join(DATA, 'logs.json'), JSON.stringify(logs), 'utf8');
fs.writeFileSync(path.join(DATA, 'results.json'), JSON.stringify(results), 'utf8');

// ---------- 启动服务 ----------
const mod = await import(pathToFileURL(path.join(ROOT, 'server.js')).href);
const api = mod.default || mod;
const addr = await api.start(0, '127.0.0.1');
const APP = `http://127.0.0.1:${addr.port}/`;

// ---------- 启动无头 Edge ----------
const dbgPort = 9400 + Math.floor(Math.random() * 400);
const edge = spawn(EDGE, [
  '--headless=new', `--remote-debugging-port=${dbgPort}`, `--user-data-dir=${EDGE_PROFILE}`,
  '--no-first-run', '--no-default-browser-check', '--disable-gpu', '--disable-extensions',
  '--window-size=1440,900', 'about:blank'
], { stdio: 'ignore' });

const sleep = ms => new Promise(r => setTimeout(r, ms));
async function getJson(url) {
  const r = await fetch(url);
  if (!r.ok) throw new Error('HTTP ' + r.status);
  return r.json();
}
async function waitTarget(timeoutMs = 15000) {
  const t0 = Date.now();
  for (;;) {
    try {
      const list = await getJson(`http://127.0.0.1:${dbgPort}/json/list`);
      const page = list.find(t => t.type === 'page');
      if (page) return page;
    } catch (_) { /* 等待调试端口就绪 */ }
    if (Date.now() - t0 > timeoutMs) throw new Error('等待 Edge 调试端口超时');
    await sleep(150);
  }
}

const checks = [];
function ok(name) { checks.push({ name, pass: true }); console.log('  ✓ ' + name); }
function bad(name, detail) { checks.push({ name, pass: false, detail }); console.log('  ✗ ' + name + (detail ? '：' + detail : '')); }
function assert(cond, name, detail) { if (cond) ok(name); else bad(name, detail); }

let ws = null;
try {
  const target = await waitTarget();
  ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => { ws.onopen = resolve; ws.onerror = e => reject(new Error('CDP 连接失败')); });
  let seq = 0;
  const pending = new Map();
  const consoleErrors = [];
  ws.onmessage = ev => {
    const msg = JSON.parse(ev.data);
    if (msg.id && pending.has(msg.id)) { const { resolve, reject } = pending.get(msg.id); pending.delete(msg.id); msg.error ? reject(new Error(msg.error.message)) : resolve(msg.result); return; }
    if (msg.method === 'Runtime.exceptionThrown') consoleErrors.push('exception: ' + (msg.params.exceptionDetails.exception?.description || msg.params.exceptionDetails.text));
    if (msg.method === 'Runtime.consoleAPICalled' && msg.params.type === 'error') consoleErrors.push('console.error: ' + msg.params.args.map(a => a.value ?? a.description ?? '').join(' '));
    if (msg.method === 'Log.entryAdded' && msg.params.entry.level === 'error') consoleErrors.push('log: ' + msg.params.entry.text + ' ' + (msg.params.entry.url || ''));
  };
  const send = (method, params = {}) => new Promise((resolve, reject) => {
    const id = ++seq;
    pending.set(id, { resolve, reject });
    ws.send(JSON.stringify({ id, method, params }));
  });
  const evaluate = async expression => {
    const r = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
    if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text);
    return r.result.value;
  };
  const waitFor = async (expression, timeoutMs = 8000, desc = expression) => {
    const t0 = Date.now();
    for (;;) {
      try { if (await evaluate(expression)) return true; } catch (_) {}
      if (Date.now() - t0 > timeoutMs) throw new Error('等待超时：' + desc);
      await sleep(120);
    }
  };

  await send('Page.enable');
  await send('Runtime.enable');
  await send('Log.enable');
  await send('Page.navigate', { url: APP });
  await waitFor(`document.readyState === 'complete' && document.querySelectorAll('.nav-item').length === 7`, 10000, '页面加载完成');

  // 1. 首屏未加载研究库数据（懒加载）
  const lazyBefore = await evaluate(`typeof window.RESEARCH_PROJECTS_DB === 'undefined' && !document.querySelector('script[src="/research-projects-data.js"]')`);
  assert(lazyBefore, '首屏不加载 research-projects-data.js');

  // 2. 7 个视图可切换
  const views = await evaluate(`[...document.querySelectorAll('.nav-item')].map(b => b.dataset.view)`);
  assert(views.length === 7, '存在 7 个导航视图');
  const titles = {};
  for (const v of views) {
    await evaluate(`document.querySelector('.nav-item[data-view="${v}"]').click()`);
    await waitFor(`document.querySelector('.nav-item[data-view="${v}"]').classList.contains('active')`, 4000, '切换到 ' + v);
    titles[v] = await evaluate(`document.querySelector('#viewTitle')?.textContent || ''`);
    await sleep(150);
  }
  assert(Object.values(titles).every(t => t && t.length > 0), '7 个视图均可切换并显示标题', JSON.stringify(titles));

  // 3. 总览数字
  await evaluate(`document.querySelector('.nav-item[data-view="overview"]').click()`);
  await waitFor(`(document.querySelector('#healthText')?.textContent || '').includes('15')`, 6000, '总览健康数字');
  const health = await evaluate(`document.querySelector('#healthText').textContent`);
  assert(health.includes('15 条成果'), '总览/状态栏显示 15 条成果', health);

  // 4. 成果库分页与链接白名单
  await evaluate(`document.querySelector('.nav-item[data-view="results"]').click()`);
  await waitFor(`document.querySelectorAll('#resultList .res-card').length === 10`, 6000, '成果库第一页 10 条');
  const pager1 = await evaluate(`document.querySelector('#resultPager').textContent`);
  assert(/第\s*1\s*\/\s*2\s*页/.test(pager1), '成果库分页显示 第 1 / 2 页', pager1);
  const jsLinks = await evaluate(`[...document.querySelectorAll('#resultList a')].filter(a => /^javascript:/i.test(a.getAttribute('href') || '')).length`);
  assert(jsLinks === 0, '成果卡不渲染 javascript: 链接');
  await evaluate(`document.querySelector('#pgNext').click()`);
  await waitFor(`document.querySelectorAll('#resultList .res-card').length === 5`, 6000, '成果库第二页 5 条');
  const pager2 = await evaluate(`document.querySelector('#resultPager').textContent`);
  assert(/第\s*2\s*\/\s*2\s*页/.test(pager2), '成果库翻页到 第 2 / 2 页', pager2);

  // 5. 研究成果懒加载：进入 atlas 页签先占位后加载完成
  await evaluate(`document.querySelector('.nav-item[data-view="research"]').click()`);
  await waitFor(`document.querySelector('#researchTabs [data-tab="atlas"]') !== null`, 5000, '研究成果视图');
  await evaluate(`document.querySelector('#researchTabs [data-tab="atlas"]').click()`);
  await waitFor(`typeof window.RESEARCH_PROJECTS_DB !== 'undefined' && document.querySelectorAll('#atlasList .atlas-card').length > 0`, 15000, '研究库数据加载并渲染档案卡');
  const cardCount = await evaluate(`document.querySelectorAll('#atlasList .atlas-card').length`);
  assert(cardCount > 0, '研究库按需加载后渲染档案卡（' + cardCount + ' 张）');
  const scriptCount = await evaluate(`document.querySelectorAll('script[src="/research-projects-data.js"]').length`);
  assert(scriptCount === 1, '研究库脚本仅注入一次');

  // 6. 命令面板打开 / Esc 关闭
  await evaluate(`document.querySelector('#btnSearch').click()`);
  const opened = await evaluate(`document.querySelector('#searchMask').hidden === false && document.activeElement?.id === 'globalSearchInput'`);
  assert(opened, 'Ctrl+K 命令面板可打开并聚焦输入框');
  await send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27 });
  await send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27 });
  await waitFor(`document.querySelector('#searchMask').hidden === true`, 3000, 'Esc 关闭命令面板');
  ok('Esc 关闭命令面板');

  // 7. 深浅色主题（阶段 2.7 起存在切换按钮）
  const hasTheme = await evaluate(`!!document.querySelector('#btnTheme')`);
  if (hasTheme) {
    const before = await evaluate(`document.documentElement.dataset.theme || ''`);
    await evaluate(`document.querySelector('#btnTheme').click()`);
    await sleep(200);
    const after = await evaluate(`document.documentElement.dataset.theme || ''`);
    assert(before !== after, '主题切换按钮改变 data-theme（' + before + ' → ' + after + '）');
  }

  // 8. 控制台无 CSP / JS 错误
  await sleep(300);
  const realErrors = consoleErrors.filter(e => !/favicon\.ico/i.test(e));
  assert(realErrors.length === 0, '控制台无 CSP/JS 错误', realErrors.join(' | '));
} catch (e) {
  bad('UI 回归执行', e.message);
} finally {
  try { ws?.close(); } catch (_) {}
  try { edge.kill(); } catch (_) {}
  try { await api.stop(); } catch (_) {}
  await sleep(300);
  try { fs.rmSync(TMP, { recursive: true, force: true }); } catch (_) {}
}

const passed = checks.filter(c => c.pass).length;
const failed = checks.filter(c => !c.pass).length;
console.log(`\nUI 回归：${passed} 通过 / ${failed} 失败（共 ${checks.length} 项断言）`);
process.exit(failed ? 1 : 0);
