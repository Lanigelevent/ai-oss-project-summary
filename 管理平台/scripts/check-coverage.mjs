#!/usr/bin/env node
// 覆盖率门禁：解析 node --test --experimental-test-coverage 输出，关键模块行覆盖率 < 70% 失败（整体 < 65% 失败）
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const KEY_MODULES = ['classify.js', 'secrets.js', 'db.js', 'store.js', 'research-search.js', 'backup.js', 'collector.js', 'github.js', 'rss.js', 'local.js'];
const KEY_MIN = Number(process.env.COVERAGE_KEY_MIN || 70);
const ALL_MIN = Number(process.env.COVERAGE_ALL_MIN || 65);

let out = '';
try {
  out = execFileSync(process.execPath, ['--test', '--test-reporter=tap', '--experimental-test-coverage'], { cwd: ROOT, encoding: 'utf8', maxBuffer: 32 * 1024 * 1024 });
} catch (e) {
  out = (e.stdout || '') + (e.stderr || '');
  if (!/all files\s*\|/.test(out)) { console.error('✗ 测试未通过或无覆盖率输出'); console.error(out.slice(-2000)); process.exit(1); }
}
const rows = {};
for (const line of out.split('\n')) {
  const m = line.match(/^(?:#|ℹ)\s+(.+?)\s*\|\s*([\d.]+)\s*\|\s*([\d.]+)\s*\|\s*([\d.]+)\s*\|/);
  if (!m) continue;
  const name = m[1].trim();
  rows[name] = { lines: Number(m[2]), branches: Number(m[3]), funcs: Number(m[4]) };
}
const all = rows['all files'];
if (!all) { console.error('✗ 未解析到 all files 覆盖率行'); process.exit(1); }
let failed = 0;
console.log(`整体行覆盖率：${all.lines}%（门禁 ≥ ${ALL_MIN}%）`);
if (all.lines < ALL_MIN) { console.error('✗ 整体覆盖率低于门禁'); failed++; }
for (const mod of KEY_MODULES) {
  const row = rows[mod];
  if (!row) { console.log(`  - ${mod}: 未在覆盖率报告中出现（可能未被测试加载）`); continue; }
  const ok = row.lines >= KEY_MIN;
  console.log(`  ${ok ? '✓' : '✗'} ${mod}: 行 ${row.lines}% / 分支 ${row.branches}% / 函数 ${row.funcs}%（门禁 ≥ ${KEY_MIN}%）`);
  if (!ok) failed++;
}
const watch = ['engine.js', 'llm.js', 'providers.js', 'server.js'];
for (const mod of watch) if (rows[mod]) console.log(`  · 参考 ${mod}: 行 ${rows[mod].lines}%`);
if (failed) { console.error(`✗ 覆盖率门禁未通过（${failed} 项）`); process.exit(1); }
console.log('✓ 覆盖率门禁通过');
