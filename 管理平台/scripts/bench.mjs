#!/usr/bin/env node
// 性能基准：研究数据解析、/api/sync p95、/api/logs 体积、/api/results 读 p95、200 条批处理事件循环阻塞
// 结果写入 管理平台/bench-report.json（gitignore）；可用 --baseline 与 bench-baseline.json 对比（退化 > 20% 告警）
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { performance, monitorEventLoopDelay } from 'node:perf_hooks';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'aioss-bench-'));
const DATA = path.join(TMP, 'data');
process.env.AI_CONSOLE_DATA_DIR = DATA;
process.env.AI_CONSOLE_ROOT = path.join(TMP, 'ws');
fs.mkdirSync(DATA, { recursive: true });
fs.mkdirSync(process.env.AI_CONSOLE_ROOT, { recursive: true });

const pct = (arr, p) => { const a = [...arr].sort((x, y) => x - y); return a[Math.min(a.length - 1, Math.ceil(p / 100 * a.length) - 1)] || 0; };
const round = (n, d = 3) => Number(Number(n).toFixed(d));

// ---------- 1. 研究数据解析（11 MB） ----------
let research = { bytes: 0, parseMs: 0, heapMB: 0 };
{
  const f = path.join(ROOT, 'public', 'research-projects-data.js');
  if (fs.existsSync(f)) {
    const text = fs.readFileSync(f, 'utf8');
    const a = text.indexOf('{');
    const b = text.lastIndexOf('}');
    const body = text.slice(a, b + 1);
    if (global.gc) global.gc();
    const h0 = process.memoryUsage().heapUsed;
    const t0 = performance.now();
    JSON.parse(body);
    const t1 = performance.now();
    const h1 = process.memoryUsage().heapUsed;
    research = { bytes: text.length, parseMs: round(t1 - t0, 1), heapMB: round((h1 - h0) / 1048576, 1) };
  }
}

// ---------- 2. 构造大数据样本（logs ~2.5 MB / results 3000 条） ----------
const bigSteps = n => Array.from({ length: n }, (_, i) => ({ t: new Date().toISOString(), level: 'info', msg: `步骤 ${i} 采集数据源并归纳条目，记录执行细节与耗时信息用于体积与延迟测试，包含来源、状态与处理数量等细节 `.repeat(3) }));
const logs = Array.from({ length: 70 }, (_, i) => ({
  id: 'log_' + i, taskId: 'task_1', taskName: '基准任务', trigger: 'manual',
  startAt: new Date(Date.now() - i * 60000).toISOString(), endAt: new Date(Date.now() - i * 60000 + 5000).toISOString(),
  status: 'success', collected: 10, archived: 10, updated: 0, skipped: 0, failed: 0, message: '成功',
  formatVersion: 2, steps: bigSteps(60), progress: null
}));
const results = Array.from({ length: 3000 }, (_, i) => ({
  id: 'res_' + i, taskId: 'task_1', taskName: '基准任务', sourceId: 'src_1', sourceName: '本地知识库', sourceType: 'local',
  externalId: 'ext_' + i, title: `基准成果条目 ${i}：多 Agent 编排与 KV Cache 推理优化`, url: `https://example.com/item/${i}`,
  rawSummary: '原始摘要内容，用于测试成果分页与检索性能。'.repeat(6), meta: { file: `docs/${i}.md` },
  createdAt: new Date(Date.now() - i * 1000).toISOString(), updatedAt: new Date(Date.now() - i * 1000).toISOString(),
  fingerprint: 'fp' + i, formatVersion: 2, processedBy: 'collector', category: ['KV Cache', 'Agent 编排', 'RAG 与知识库'][i % 3],
  summary: '归纳摘要：' + '内容要点与选型参考。'.repeat(8), tags: ['Agent', 'RAG'], insight: '一句话要点', llmModel: '', usage: null
}));
fs.writeFileSync(path.join(DATA, 'logs.json'), JSON.stringify(logs), 'utf8');
fs.writeFileSync(path.join(DATA, 'results.json'), JSON.stringify(results), 'utf8');
fs.writeFileSync(path.join(DATA, 'config.json'), JSON.stringify({ llm: { enabled: false }, general: { pageSize: 30, logRetention: 500, resultRetention: 3000 }, updatedAt: null }), 'utf8');
fs.writeFileSync(path.join(DATA, 'sources.json'), JSON.stringify([{ id: 'src_1', name: '本地知识库', type: 'local', config: { path: '.' }, enabled: true }]), 'utf8');
fs.writeFileSync(path.join(DATA, 'tasks.json'), JSON.stringify([{ id: 'task_1', name: '基准任务', enabled: true, sourceIds: ['src_1'], schedule: { type: 'manual' }, rules: { maxItems: 200 } }]), 'utf8');
const logsBytes = fs.statSync(path.join(DATA, 'logs.json')).size;

// ---------- 3. 启动服务并测量 ----------
const mod = await import(pathToFileURL(path.join(ROOT, 'server.js')).href);
const api = mod.default || mod;
const addr = await api.start(0, '127.0.0.1');
const base = `http://127.0.0.1:${addr.port}`;

async function timed(fn, n) {
  const arr = [];
  for (let i = 0; i < n; i++) {
    const t0 = performance.now();
    await fn(i);
    arr.push(performance.now() - t0);
  }
  return arr;
}

const report = { generatedAt: new Date().toISOString(), node: process.version, storage: 'sqlite', research };
try {
  // 预热一次缓存
  await fetch(base + '/api/sync');
  const syncArr = await timed(() => fetch(base + '/api/sync').then(r => r.text()), 100);
  report.sync = { logsBytes, p50Ms: round(pct(syncArr, 50)), p95Ms: round(pct(syncArr, 95)), maxMs: round(Math.max(...syncArr)) };

  const logsResp = await (await fetch(base + '/api/logs')).text();
  report.logsList = { bytes: Buffer.byteLength(logsResp), kb: round(Buffer.byteLength(logsResp) / 1024, 1) };

  const resArr = await timed(() => fetch(base + '/api/results?page=1&size=50').then(r => r.text()), 200);
  report.results = { p50Ms: round(pct(resArr, 50)), p95Ms: round(pct(resArr, 95)) };

  // 批处理写入模拟：直接调用存储层，观察事件循环延迟（200 条）
  const store = (await import(pathToFileURL(path.join(ROOT, 'lib', 'store.js')).href)).default;
  const h = monitorEventLoopDelay({ resolution: 1 });
  h.enable();
  const opMs = [];
  let totalMs = 0;
  for (let i = 0; i < 200; i++) {
    const item = {
      id: 'b_' + i, taskId: 'task_1', taskName: '批处理', trigger: 'manual', startAt: new Date().toISOString(), endAt: null,
      status: 'success', collected: 1, archived: 1, updated: 0, skipped: 0, failed: 0, message: '', formatVersion: 2, steps: [], progress: null
    };
    const t0 = performance.now();
    store.appendLimited('logs', item, 500);
    const dt = performance.now() - t0;
    opMs.push(dt); totalMs += dt;
    await new Promise(r => setImmediate(r));
  }
  h.disable();
  report.batch200 = {
    totalMs: round(totalMs, 1), maxOpMs: round(Math.max(...opMs), 2), p99OpMs: round(pct(opMs, 99), 2),
    loopP99Ms: round(h.percentile(99) / 1e6, 2), loopMaxMs: round(h.max / 1e6, 2)
  };

  // 研究检索（若索引可用）
  try {
    const rs = await import(pathToFileURL(path.join(ROOT, 'lib', 'research-search.js')).href);
    const mod2 = rs.default || rs;
    const t0 = performance.now();
    const r = mod2.search('KV Cache 压缩 分页注意力', { top: 5 });
    report.researchSearch = { ms: round(performance.now() - t0, 1), hits: (r.hits || []).length };
  } catch (_) { /* 尚未实现时跳过 */ }
} finally {
  await api.stop();
  try { fs.rmSync(TMP, { recursive: true, force: true }); } catch (_) {}
}

const out = path.join(ROOT, 'bench-report.json');
fs.writeFileSync(out, JSON.stringify(report, null, 2), 'utf8');
console.log(JSON.stringify(report, null, 2));

// 基线对比：p95 退化 > 20% 告警（默认仅告警，--strict 时失败）
const baselineFile = path.join(ROOT, 'bench-baseline.json');
if (fs.existsSync(baselineFile)) {
  const baseRep = JSON.parse(fs.readFileSync(baselineFile, 'utf8'));
  const checks = [['sync.p95Ms', baseRep?.sync?.p95Ms, report.sync.p95Ms], ['results.p95Ms', baseRep?.results?.p95Ms, report.results.p95Ms]];
  let regressed = false;
  for (const [name, b, cur] of checks) {
    if (typeof b === 'number' && b > 0 && cur > b * 1.2) { console.warn(`⚠ 基准退化：${name} ${b} → ${cur}（> +20%）`); regressed = true; }
  }
  if (regressed && process.argv.includes('--strict')) process.exit(1);
}
