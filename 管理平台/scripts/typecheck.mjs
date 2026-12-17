#!/usr/bin/env node
// 类型检查：运行 tsc --checkJs（jsconfig.json），只统计项目自身源码的诊断。
// 背景：@types/node 的 process.d.ts 引用 "punycode" 会拉入 node_modules 里的第三方 JS；
// skipLibCheck 只跳过 .d.ts，不跳过这些 JS，因此在此过滤 node_modules 诊断（并打印忽略条数，避免静默失灵）。
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const tsc = path.join(ROOT, 'node_modules', 'typescript', 'bin', 'tsc');
const r = spawnSync(process.execPath, [tsc, '-p', 'jsconfig.json', '--pretty', 'false'], { cwd: ROOT, encoding: 'utf8', maxBuffer: 32 * 1024 * 1024 });
const out = `${r.stdout || ''}${r.stderr || ''}`;
const lines = out.split(/\r?\n/).filter(Boolean);
const ours = [];
let ignored = 0;
for (const line of lines) {
  if (/^\S+\(\d+,\d+\): error TS\d+:/.test(line)) {
    if (line.startsWith('node_modules/') || line.includes('node_modules/')) ignored++;
    else ours.push(line);
  } else if (/error TS\d+:/.test(line) && !/^\s/.test(line)) {
    // 全局诊断（无文件前缀，如配置错误）
    if (line.includes('node_modules')) ignored++;
    else ours.push(line);
  }
}
if (ours.length) {
  for (const l of ours) console.error(l);
  console.error(`✗ 类型检查未通过：项目源码 ${ours.length} 条诊断（另有 node_modules 第三方 JS ${ignored} 条已忽略）`);
  process.exit(1);
}
if (r.status !== 0 && ignored === 0) {
  console.error('✗ tsc 异常退出且无可解析诊断：');
  console.error(out.slice(-2000));
  process.exit(1);
}
console.log(`✓ 类型检查通过（项目源码 0 条诊断；忽略 node_modules 第三方 JS 诊断 ${ignored} 条）`);
