#!/usr/bin/env node
// 版本一致性校验：package.json == package-lock.json == CHANGELOG 最新发布段；文档不写死便携版版本号
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const REPO = path.resolve(ROOT, '..');
const read = p => fs.readFileSync(p, 'utf8');
const errors = [];
const notes = [];

const pkg = JSON.parse(read(path.join(ROOT, 'package.json')));
const lock = JSON.parse(read(path.join(ROOT, 'package-lock.json')));
const changelog = read(path.join(ROOT, 'CHANGELOG.md'));

const version = String(pkg.version || '');
if (!/^\d+\.\d+\.\d+$/.test(version)) errors.push(`package.json version 非法：${version}`);
if (lock.version !== version) errors.push(`package-lock.json version(${lock.version}) ≠ package.json(${version})`);
if (lock.packages && lock.packages[''] && lock.packages[''].version !== version) {
  errors.push(`package-lock.json packages[""].version(${lock.packages[''].version}) ≠ package.json(${version})`);
}

const released = [...changelog.matchAll(/^## \[(\d+\.\d+\.\d+)\]/gm)].map(m => m[1]);
if (!released.length) errors.push('CHANGELOG.md 未找到已发布版本段');
else if (released[0] !== version) errors.push(`CHANGELOG 最新版本段(${released[0]}) ≠ package.json(${version})`);

const un = changelog.match(/^## \[Unreleased\]\s*\n([\s\S]*?)(?=\n## \[|\s*$)/m);
if (un) {
  const body = un[1].replace(/_暂无_/g, '').trim();
  if (body) notes.push('CHANGELOG [Unreleased] 存在未归档条目（发布前请并入版本段或保留说明）');
} else notes.push('CHANGELOG 缺少 [Unreleased] 段');

for (const doc of [path.join(REPO, '总导航_README.md'), path.join(REPO, 'README.md')]) {
  if (!fs.existsSync(doc)) continue;
  const text = read(doc);
  const hard = text.match(/AI开源项目管理平台-v\d+\.\d+\.\d+-便携版/g);
  if (hard) errors.push(`${path.basename(doc)} 写死了便携版版本号：${[...new Set(hard)].join(', ')}`);
}

const guide = path.join(ROOT, '..', 'docs', 'USAGE.md');
const distGuide = path.join(ROOT, 'dist', '使用说明.txt');
if (fs.existsSync(guide) && fs.existsSync(distGuide)) {
  const md = read(guide).replace(/\r\n/g, '\n');
  const expected = md
    .replace(/^# (.+)$/gm, (_, t) => `${t}\n========================================`)
    .replace(/^## (.+)$/gm, (_, t) => `【${t.replace(/^【|】$/g, '')}】`)
    .replace(/^### (.+)$/gm, (_, t) => `· ${t}`)
    .replace(/^#### (.+)$/gm, (_, t) => `  - ${t}`)
    .replace(/^```[^\n]*\n([\s\S]*?)```/gm, (_, code) => code.replace(/\n$/, ''))
    .replace(/\n{3,}/g, '\n\n')
    .trim();
  const d = read(distGuide).replace(/\r\n/g, '\n').trim();
  if (expected !== d) notes.push('dist/使用说明.txt 与 docs/USAGE.md 不一致（发布脚本会同步）');
}

console.log(`版本：${version} | CHANGELOG 最新段：${released[0] || '—'} | lock：${lock.version}`);
for (const n of notes) console.log(`提示：${n}`);
if (errors.length) {
  for (const e of errors) console.error(`✗ ${e}`);
  process.exit(1);
}
console.log('✓ 版本 / CHANGELOG / 文档一致性校验通过');
