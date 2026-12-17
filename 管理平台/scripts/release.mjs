#!/usr/bin/env node
// 一键发布：校验版本/CHANGELOG → 同步使用说明与 RAG 校验 → electron-builder 打包 → asar 核对 → SHA256 → RELEASE.md → git tag
// 用法：node scripts/release.mjs [--skip-build] [--no-tag]
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const REPO = path.resolve(ROOT, '..');
const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));
const version = pkg.version;
const exeName = `AI开源项目管理平台-v${version}-便携版.exe`;
const DIST = path.join(ROOT, 'dist');
const OUT_DIR = path.join(ROOT, `dist_round_${version}`);
const skipBuild = process.argv.includes('--skip-build');
const noTag = process.argv.includes('--no-tag');

const run = (cmd, args, opts = {}) => execFileSync(cmd, args, { cwd: ROOT, stdio: 'inherit', ...opts });
const node = (script, args = []) => run(process.execPath, [path.join(ROOT, 'scripts', script), ...args]);

console.log(`\n== 发布 v${version} ==\n`);

// 1. 版本 / CHANGELOG / 文档一致性
node('check-release.mjs');

// 2. 同步用户指南与 RAG 索引校验
node('sync-guide.mjs');
if (fs.existsSync(path.join(ROOT, 'data', 'research', 'rag_index.json'))) node('sync-rag.mjs', ['--check']);

// 3. 打包（移除宿主注入的 ELECTRON_RUN_AS_NODE / NODE_OPTIONS，离线优先）
if (!skipBuild) {
  const env = { ...process.env, ELECTRON_BUILDER_OFFLINE: 'true' };
  delete env.ELECTRON_RUN_AS_NODE;
  delete env.NODE_OPTIONS;
  const cli = path.join(ROOT, 'node_modules', 'electron-builder', 'out', 'cli', 'cli.js');
  console.log('· 构建便携版（约 2–3 分钟）…');
  run(process.execPath, [cli, '--win', 'portable', '-c.electronDist=node_modules/electron/dist', `-c.directories.output=${path.basename(OUT_DIR)}`], { env });
}

const builtExe = path.join(OUT_DIR, exeName);
if (!fs.existsSync(builtExe)) { console.error('✗ 未找到构建产物：' + builtExe); process.exit(1); }

// 4. 解 asar 核对清单
const asarPath = path.join(OUT_DIR, 'win-unpacked', 'resources', 'app.asar');
if (!fs.existsSync(asarPath)) { console.error('✗ 未找到 app.asar'); process.exit(1); }
const asar = (await import('@electron/asar')).default || (await import('@electron/asar'));
const list = asar.listPackage(asarPath).map(x => x.replace(/\\/g, '/'));
const asarPkg = JSON.parse(asar.extractFile(asarPath, 'package.json').toString('utf8'));
const mustHave = [
  '/server.js', '/lib/db.js', '/lib/store.js', '/lib/research-search.js', '/lib/classify.js', '/lib/secrets.js',
  '/lib/collectors/index.js', '/lib/collectors/github.js', '/lib/collectors/rss.js', '/lib/collectors/webpage.js', '/lib/collectors/local.js',
  '/public/app.js', '/public/core/theme.js', '/public/views/atlas.js', '/data/research/rag_index.json',
  '/data/seed/config.json', '/data/seed/sources.json', '/data/seed/tasks.json', '/data/seed/logs.json', '/data/seed/results.json'
];
const mustNotHave = ['opencode-session.txt', '/test/', '/scripts/', '/docs/', '/node_modules/', '/data/console.db', '/data/logs.json', '/data/results.json'];
const missing = mustHave.filter(x => !list.some(f => f === x || f.endsWith(x)));
const forbidden = mustNotHave.filter(x => list.some(f => f.includes(x)));
const checks = [
  ['package.json 版本一致', asarPkg.version === version],
  ['必需文件齐全', missing.length === 0],
  ['不含运行时/开发残留', forbidden.length === 0],
  ['asar 文件数', list.length > 0]
];
let failed = 0;
for (const [name, ok] of checks) {
  console.log(`${ok ? '  ✓' : '  ✗'} asar：${name}${ok ? '' : (name === '必需文件齐全' ? '（缺 ' + missing.join(', ') + '）' : name === '不含运行时/开发残留' ? '（含 ' + forbidden.join(', ') + '）' : '')}`);
  if (!ok) failed++;
}
if (failed) { console.error('✗ asar 核对未通过，终止发布'); process.exit(1); }

// 5. 复制到 dist、计算 SHA256、写 RELEASE.md、清理过旧产物
fs.mkdirSync(DIST, { recursive: true });
const dstExe = path.join(DIST, exeName);
fs.copyFileSync(builtExe, dstExe);
const buf = fs.readFileSync(dstExe);
const sha256 = crypto.createHash('sha256').update(buf).digest('hex');
const sizeMB = (buf.length / 1048576).toFixed(1);
const releaseMd = `# 发布信息 · v${version}

- 版本：${version}
- 构建时间：${new Date().toISOString()}
- 产物：\`${exeName}\`
- 体积：${sizeMB} MB（${buf.length} 字节）
- SHA256：\`${sha256}\`
- asar 文件数：${list.length}；核对通过：${checks.filter(c => c[1]).length}/${checks.length}
- 使用说明：\`使用说明.txt\`（由 docs/user-guide.md 同步）
- 完整变更：\`../CHANGELOG.md\` 的 [${version}] 段

> 便携版未签名，Windows SmartScreen 可能提示未知发布者，请以本文件的 SHA256 为准。
`;
fs.writeFileSync(path.join(DIST, 'RELEASE.md'), releaseMd, 'utf8');

// 保留当前与上一版本 exe，更早的移出 dist（保持 dist 体积可控）
const exes = fs.readdirSync(DIST).filter(n => /^AI开源项目管理平台-v.*-便携版\.exe$/.test(n))
  .map(n => ({ n, t: fs.statSync(path.join(DIST, n)).mtimeMs })).sort((a, b) => b.t - a.t);
const archiveDir = path.resolve(REPO, '..', 'AI开源项目汇总_归档备份', 'old-exes');
for (const e of exes.slice(2)) {
  try { fs.mkdirSync(archiveDir, { recursive: true }); fs.renameSync(path.join(DIST, e.n), path.join(archiveDir, e.n)); console.log('· 旧产物已归档：' + e.n); } catch (_) { /* ignore */ }
}

// 6. 打 tag（已存在则跳过）
if (!noTag) {
  try {
    const has = execFileSync('git', ['tag', '-l', `v${version}`], { cwd: REPO, encoding: 'utf8' }).trim();
    if (has) console.log(`· 标签 v${version} 已存在，跳过`);
    else { execFileSync('git', ['tag', `v${version}`], { cwd: REPO, stdio: 'inherit' }); console.log(`· 已打标签 v${version}`); }
  } catch (e) { console.warn('· 打标签失败（可手动执行 git tag）：' + e.message); }
}

console.log(`\n✓ v${version} 发布产物就绪：${dstExe}\n  SHA256 ${sha256}\n`);
