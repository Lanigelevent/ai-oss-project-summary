#!/usr/bin/env node
// 同步用户指南：docs/USAGE.md（Markdown，权威源）→ dist/使用说明.txt（纯文本，面向用户）
// 同时可从旧版 dist/使用说明.txt 反向生成 Markdown（--from-txt）
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const mdPath = path.join(ROOT, '..', 'docs', 'USAGE.md');
const txtPath = path.join(ROOT, 'dist', '使用说明.txt');

const mdToTxt = md => md
  .replace(/\r\n/g, '\n')
  .replace(/^# (.+)$/gm, (_, t) => `${t}\n========================================`)
  .replace(/^## (.+)$/gm, (_, t) => `【${t.replace(/^【|】$/g, '')}】`)
  .replace(/^### (.+)$/gm, (_, t) => `· ${t}`)
  .replace(/^#### (.+)$/gm, (_, t) => `  - ${t}`)
  .replace(/^```[^\n]*\n([\s\S]*?)```/gm, (_, code) => code.replace(/\n$/, ''))
  .replace(/^- /gm, '- ')
  .replace(/\n{3,}/g, '\n\n')
  .trim() + '\n';

const txtToMd = txt => txt
  .replace(/\r\n/g, '\n')
  .replace(/^(.+)\n=+\s*$/gm, (_, t) => `# ${t.trim()}`)
  .replace(/^【(.+?)】\s*$/gm, (_, t) => `## ${t}`)
  .replace(/^· (.+)$/gm, (_, t) => `### ${t}`)
  .replace(/\n{3,}/g, '\n\n')
  .trim() + '\n';

if (process.argv.includes('--from-txt')) {
  if (!fs.existsSync(txtPath)) { console.error('缺少 dist/使用说明.txt'); process.exit(1); }
  fs.mkdirSync(path.dirname(mdPath), { recursive: true });
  fs.writeFileSync(mdPath, txtToMd(fs.readFileSync(txtPath, 'utf8')), 'utf8');
  console.log('已从 dist/使用说明.txt 生成 docs/USAGE.md');
  process.exit(0);
}

if (!fs.existsSync(mdPath)) { console.error('缺少 docs/USAGE.md'); process.exit(1); }
const md = fs.readFileSync(mdPath, 'utf8');
fs.mkdirSync(path.dirname(txtPath), { recursive: true });
const next = mdToTxt(md);
const prev = fs.existsSync(txtPath) ? fs.readFileSync(txtPath, 'utf8') : '';
if (prev.replace(/\r\n/g, '\n') !== next) {
  fs.writeFileSync(txtPath, next, 'utf8');
  console.log('已同步 dist/使用说明.txt ← docs/USAGE.md');
} else {
  console.log('dist/使用说明.txt 已是最新');
}
