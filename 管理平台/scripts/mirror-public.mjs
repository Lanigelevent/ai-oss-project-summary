#!/usr/bin/env node
// 公开镜像：按白名单复制仓库文件到仓库外目录，并在写入前做 secret 扫描（正则 + 高熵串）。
// 用法：
//   node scripts/mirror-public.mjs --dry-run      # 演练：列清单 + 扫描，不写文件
//   node scripts/mirror-public.mjs                # 生成镜像到 ../AI开源项目汇总_公开镜像
//   node scripts/mirror-public.mjs --out <dir>    # 指定输出目录（必须在仓库之外）
//   node scripts/mirror-public.mjs --list         # 额外打印完整文件清单
// 退出码：0 成功；1 扫描命中 / 输出目录非法 / 写入失败。
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const REPO = path.resolve(ROOT, '..');
const DEFAULT_OUT = path.resolve(REPO, '..', 'AI开源项目汇总_公开镜像');
const args = process.argv.slice(2);
const dryRun = args.includes('--dry-run');
const listAll = args.includes('--list');
const outIdx = args.indexOf('--out');
const OUT = path.resolve(outIdx >= 0 && args[outIdx + 1] ? args[outIdx + 1] : DEFAULT_OUT);

// ---------- 白名单（相对仓库根）：只复制明确列出的内容，新增路径需评审 ----------
const WHITELIST = [
  // 根文档与许可证
  'README.md', 'README.en.md', 'LICENSE', 'CONTRIBUTING.md', 'SECURITY.md', 'CODE_OF_CONDUCT.md',
  'docs', 'records',
  // 知识库内容（离线可看的成果）
  '总导航_README.md', '按约束索引.md',
  '研究成果总入口_2026-12-14.html',
  '底层架构专题研究_2026-12-14.html', '底层架构专题研究_扩充版_2026-12-14.html',
  'Agent与Harness全景扩展_2026-12-14.html',
  '能力方向_*.md',
  // 管理平台源码与文档
  '管理平台/README.md', '管理平台/CHANGELOG.md',
  '管理平台/package.json', '管理平台/package-lock.json',
  '管理平台/jsconfig.json', '管理平台/eslint.config.mjs', '管理平台/server.js',
  '管理平台/bench-baseline.json',
  '管理平台/desktop', '管理平台/lib', '管理平台/public', '管理平台/scripts',
  '管理平台/test', '管理平台/build/icon.ico',
  // 随包种子与研究索引（运行所需的最小数据）
  '管理平台/data/seed', '管理平台/data/seed_workspace', '管理平台/data/research',
  // 研究库管线脚本（不含研究库数据本体、备份、报告与中间产物）
  '归档/research_db.py', '归档/research_rag.py',
  '归档/_refresh_meta.py', '归档/_benchmarks_report.py',
  '归档/_test_research_db.py', '归档/_test_research_db_quality.py', '归档/_test_research_db_round2.py',
  '归档/_test_research_db_rag.py', '归档/_test_rag_field_sweep.py',
  // CI 与协作模板
  '.gitignore', '.gitea', '.github'
];

// ---------- 排除规则（路径段 / 文件名）：命中即跳过，双保险 ----------
const EXCLUDE_SEGMENTS = [
  /^\.git$/, /^\.workbuddy$/, /^\.zwork$/, /^_backup/, /^_归档备份$/,
  /^node_modules$/, /^dist([_-].*)?$/, /^coverage$/, /^__pycache__$/, /^\.venv$/, /^venv$/
];
const EXCLUDE_FILE = [
  /^opencode-session/, /\.log$/, /\.exe$/, /\.migrated-/, /\.tmp$/, /\.bak$/,
  /^\.env/, /\.db$/, /\.db-wal$/, /\.db-shm$/, /^bench-report\.json$/,
  /^model-meta-cache\.json$/, /\.corrupt-/, /\.pyc$/, /^_backup/
];

// ---------- secret 扫描规则 ----------
const SECRET_RULES = [
  ['private-key', /-----BEGIN [A-Z ]*PRIVATE KEY-----/],
  ['openai-key', /\bsk-(?:proj-|ant-)?[A-Za-z0-9_-]{20,}/],
  ['github-token', /\b(?:gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{40,})/],
  ['aws-akid', /\bAKIA[0-9A-Z]{16}\b/],
  ['slack-token', /\bxox[baprs]-[A-Za-z0-9-]{10,}/],
  ['bearer-token', /\bBearer\s+[A-Za-z0-9._~+/-]{20,}/],
  ['api-key-assign', /\b(?:api[_-]?key|apikey|secret|token)\b\s*[:=]\s*["'][A-Za-z0-9_\-.]{16,}["']/i],
  ['internal-ip', /\b(?:192\.168|10\.\d{1,3}|172\.(?:1[6-9]|2\d|3[01]))\.\d{1,3}\.\d{1,3}\b/],
  ['local-user-path', /(?:[A-Za-z]:\\Users\\[^\\\s"'`<[*]+|\/Users\/[A-Za-z0-9._-]+\/|\/home\/[A-Za-z0-9._-]+\/)/]
];
// 高熵串：长度 ≥ 32、字符集混合、香农熵 ≥ 4.5（hex 摘要与 npm integrity 不参与）
const ENTROPY_RE = /[A-Za-z0-9+/=_-]{32,}/g;
const ENTROPY_MIN = 4.5;
const ENTROPY_SKIP_FILE = new Set(['管理平台/package-lock.json']);

// 已知误报（文件 + 规则名 + 理由）：逐条评审后添加，禁止通配
const ALLOW = [
  { file: '能力方向_B_工具接入能力.md', rule: 'local-user-path', reason: '知识库引用的外部项目 Docker 示例挂载路径（vane 数据卷），非本机路径' },
  { file: '能力方向_C_模型服务能力.md', rule: 'local-user-path', reason: '知识库引用的外部项目 Docker 示例挂载路径（one-api 数据卷），非本机路径' },
  { file: '管理平台/data/seed_workspace/能力方向_B_工具接入能力.md', rule: 'local-user-path', reason: '同 能力方向_B 的工作区种子副本' },
  { file: '管理平台/data/seed_workspace/能力方向_C_模型服务能力.md', rule: 'local-user-path', reason: '同 能力方向_C 的工作区种子副本' },
  { file: '管理平台/test/backup.test.js', rule: 'openai-key', reason: '单测夹具中的假密钥（sk-real-secret-key-…），非真实凭据' },
  { file: '管理平台/test/backup.test.js', rule: 'api-key-assign', reason: '单测夹具中的假密钥（sk-temporary-other / sk-legacy-plain）' },
  { file: '管理平台/test/contract.test.js', rule: 'api-key-assign', reason: '单测夹具中的假密钥（sk-roundtrip-secret / tok-secret-123456）' },
  { file: '管理平台/test/secrets.test.js', rule: 'api-key-assign', reason: '单测夹具中的假密钥（sk-1234567890abcdef / ghp_secret_token）' }
];

const shannon = s => {
  const m = new Map();
  for (const ch of s) m.set(ch, (m.get(ch) || 0) + 1);
  let h = 0;
  for (const n of m.values()) { const p = n / s.length; h -= p * Math.log2(p); }
  return h;
};
const mask = s => (s.length <= 10 ? s.slice(0, 2) + '***' : s.slice(0, 6) + '…' + s.slice(-4));
const isBinaryName = f => /\.(png|jpe?g|gif|ico|webp|woff2?|ttf|otf|exe|zip|gz|7z|pdf)$/i.test(f);

function walk(dirRel, acc) {
  const abs = path.join(REPO, dirRel);
  if (!fs.existsSync(abs)) return;
  const st = fs.statSync(abs);
  if (st.isFile()) { acc.push(dirRel); return; }
  for (const ent of fs.readdirSync(abs, { withFileTypes: true })) {
    const rel = path.posix.join(dirRel, ent.name);
    if (ent.isDirectory()) {
      if (EXCLUDE_SEGMENTS.some(re => re.test(ent.name))) continue;
      walk(rel, acc);
    } else if (ent.isFile()) {
      if (EXCLUDE_FILE.some(re => re.test(ent.name))) continue;
      acc.push(rel);
    }
  }
}

function collect() {
  const out = [];
  for (const item of WHITELIST) {
    if (item.includes('*')) {
      const dir = path.posix.dirname(item);
      const re = new RegExp('^' + path.posix.basename(item).replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*') + '$');
      const absDir = path.join(REPO, dir === '.' ? '' : dir);
      if (!fs.existsSync(absDir)) continue;
      for (const name of fs.readdirSync(absDir)) {
        if (re.test(name) && fs.statSync(path.join(absDir, name)).isFile()) out.push(dir === '.' ? name : path.posix.join(dir, name));
      }
    } else {
      const abs = path.join(REPO, item);
      if (!fs.existsSync(abs)) continue;
      walk(item, out);
    }
  }
  // 去重 + 再过滤一次排除规则（防止白名单目录里混入排除项）
  const seen = new Set();
  return out.filter(rel => {
    if (seen.has(rel)) return false;
    seen.add(rel);
    const segs = rel.split('/');
    if (segs.some(s => EXCLUDE_SEGMENTS.some(re => re.test(s)))) return false;
    if (EXCLUDE_FILE.some(re => re.test(segs[segs.length - 1]))) return false;
    return true;
  }).sort();
}

function scanText(rel, text) {
  const findings = [];
  const lines = text.split(/\r?\n/);
  const allow = (rule) => ALLOW.some(a => a.file === rel && a.rule === rule);
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (line.length > 4000) continue; // 压缩/单行数据不逐行扫
    for (const [rule, re] of SECRET_RULES) {
      if (allow(rule)) continue;
      const m = line.match(re);
      if (m) findings.push({ file: rel, line: i + 1, rule, excerpt: mask(m[0]) });
    }
    if (!ENTROPY_SKIP_FILE.has(rel) && !allow('high-entropy') && !/integrity|sha512-|sha256[:=]/i.test(line)) {
      // URL 里的长 slug（GitHub 仓库名 / HuggingFace 链接）会误判为高熵串，先剔除 URL 再扫
      const noUrl = line.replace(/https?:\/\/\S+/g, ' ');
      for (const m of noUrl.matchAll(ENTROPY_RE)) {
        const tok = m[0];
        if (tok.length < 32 || !/[0-9]/.test(tok) || !/[A-Za-z]/.test(tok)) continue;
        if (/^[0-9a-fA-F]+$/.test(tok)) continue;          // 纯 hex（sha256 等）
        if ((tok.match(/\//g) || []).length >= 2) continue; // 多级路径 / 名称列表，非密钥形态
        if (shannon(tok) >= ENTROPY_MIN) {
          findings.push({ file: rel, line: i + 1, rule: 'high-entropy', excerpt: mask(tok) });
          break;
        }
      }
    }
  }
  return findings;
}

// ---------- 主流程 ----------
const repoReal = fs.realpathSync(REPO);
const outResolved = path.resolve(OUT);
const isInsideRepo = (p) => {
  let real = p;
  try { real = fs.existsSync(p) ? fs.realpathSync(p) : p; } catch (_) { /* ignore */ }
  const rel = path.relative(repoReal, real);
  return rel === '' || (!rel.startsWith('..') && !path.isAbsolute(rel));
};
if (isInsideRepo(outResolved)) {
  console.error(`✗ 输出目录必须在仓库之外：${outResolved}`);
  process.exit(1);
}
const hasMarker = fs.existsSync(path.join(outResolved, '.mirror-manifest.json'));

const files = collect();
const findings = [];
const manifest = { generatedAt: new Date().toISOString(), source: 'AI开源项目汇总', fileCount: 0, totalBytes: 0, files: [] };
let scanned = 0;
for (const rel of files) {
  const abs = path.join(REPO, rel);
  const buf = fs.readFileSync(abs);
  const sha256 = crypto.createHash('sha256').update(buf).digest('hex');
  manifest.files.push({ path: rel, bytes: buf.length, sha256 });
  manifest.totalBytes += buf.length;
  if (isBinaryName(rel) || buf.includes(0)) continue;
  scanned++;
  findings.push(...scanText(rel, buf.toString('utf8')));
}
manifest.fileCount = manifest.files.length;

const byTop = new Map();
for (const f of manifest.files) {
  const top = f.path.split('/')[0];
  byTop.set(top, (byTop.get(top) || 0) + 1);
}

console.log(`公开镜像${dryRun ? '（演练，不写文件）' : ''}`);
console.log(`· 仓库：${REPO}`);
console.log(`· 输出：${outResolved}`);
console.log(`· 文件：${manifest.fileCount} 个 / ${(manifest.totalBytes / 1048576).toFixed(1)} MB；文本扫描 ${scanned} 个`);
console.log('· 分布：' + [...byTop.entries()].sort((a, b) => b[1] - a[1]).map(([k, v]) => `${k}(${v})`).join('  '));
if (listAll) for (const f of manifest.files) console.log(`  + ${f.path}`);

if (findings.length) {
  console.error(`\n✗ secret 扫描命中 ${findings.length} 处，已中止镜像（不会写入任何文件）：`);
  for (const f of findings.slice(0, 50)) console.error(`  [${f.rule}] ${f.file}:${f.line}  ${f.excerpt}`);
  if (findings.length > 50) console.error(`  …其余 ${findings.length - 50} 处省略`);
  console.error('\n处理方式：从白名单移除该文件、修正内容，或经评审后在脚本 ALLOW 中逐条登记理由。');
  process.exit(1);
}
console.log('✓ secret 扫描通过（正则 9 类 + 高熵串，0 命中）');

if (dryRun) {
  console.log('\n演练完成；去掉 --dry-run 即写入镜像目录。');
  process.exit(0);
}

if (fs.existsSync(outResolved) && !hasMarker) {
  console.error(`✗ 输出目录已存在且不是镜像目录（缺少 .mirror-manifest.json），拒绝覆盖：${outResolved}`);
  process.exit(1);
}
fs.rmSync(outResolved, { recursive: true, force: true });
for (const f of manifest.files) {
  const dst = path.join(outResolved, f.path);
  fs.mkdirSync(path.dirname(dst), { recursive: true });
  fs.copyFileSync(path.join(REPO, f.path), dst);
}
fs.writeFileSync(path.join(outResolved, '.mirror-manifest.json'), JSON.stringify(manifest, null, 2), 'utf8');
console.log(`✓ 已写入公开镜像：${outResolved}`);
console.log('下一步：');
console.log(`  cd "${outResolved}" && git init && git add -A && git commit -m "chore: 公开镜像 v${JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8')).version}"`);
console.log('  git remote add public <公开仓地址> && git push -u public main');
