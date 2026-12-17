'use strict';
const fs = require('fs');
const path = require('path');
const { stripHtml, truncate } = require('../util');

function splitList(v) { return String(v || '').split(/[,，\n]/).map(s => s.trim()).filter(Boolean); }
function sha1Short(s) { return require('crypto').createHash('sha1').update(String(s || '')).digest('hex').slice(0, 16); }
// 将 Markdown/HTML 文档转为适合摘要与模型上下文的纯文本（去代码块、表格、标记与链接语法）
function mdToText(txt) {
  return String(txt || '')
    .replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/, '')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/<script[\s\S]*?<\/script>/gi, ' ').replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/^\s{0,3}#{1,6}\s+/gm, '')
    .replace(/^\s{0,3}>\s?/gm, '')
    .replace(/^\s{0,3}[-*+]\s+/gm, '')
    .replace(/^\s*\|.*\|\s*$/gm, ' ')
    .replace(/^\s*[-:| ]{4,}\s*$/gm, ' ')
    .replace(/[*_~`]/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function isInside(root, target) {
  const rel = path.relative(root, target);
  return rel === '' || (!!rel && !rel.startsWith('..') && !path.isAbsolute(rel));
}

function local(cfg, log, baseDir) {
  // 允许范围：项目根目录（平台目录的上一级）；桌面版可由 AI_CONSOLE_ROOT 指定数据工作区
  const root = path.resolve(process.env.AI_CONSOLE_ROOT || path.join(__dirname, '..', '..'));
  const realRoot = fs.existsSync(root) ? fs.realpathSync(root) : root;
  const rawPath = String(cfg.path || '.');
  const target = path.isAbsolute(rawPath) ? path.resolve(rawPath) : path.resolve(root, rawPath);
  if (!isInside(root, target)) throw new Error('安全限制：本地目录必须位于项目根目录内');
  if (!fs.existsSync(target)) throw new Error('本地路径不存在：' + target);
  const realTarget = fs.realpathSync(target);
  if (!isInside(realRoot, realTarget)) throw new Error('安全限制：本地目录必须位于项目根目录内');
  const exts = new Set(String(cfg.exts || '.md,.txt,.html').split(',').map(s => s.trim().toLowerCase()).filter(Boolean));
  // 扫描深度：0 仅当前目录，默认 4；exclude：排除的目录名或相对路径（逗号/换行分隔）
  const maxDepth = Number.isFinite(Number(cfg.depth)) && String(cfg.depth).trim() !== '' ? Math.max(0, Math.min(6, Math.floor(Number(cfg.depth)))) : 4;
  const excludes = splitList(cfg.exclude);
  const excluded = (rel, base) => excludes.some(ex => base === ex || rel === ex || rel.startsWith(ex + '/'));
  const files = [];
  const stTarget = fs.statSync(target);
  if (stTarget.isFile()) {
    const base = path.basename(target);
    if (exts.has(path.extname(base).toLowerCase()) && stTarget.size < 2 * 1024 * 1024) files.push({ p: target, mtimeMs: stTarget.mtimeMs });
  } else {
    const walk = (d, depth) => {
      if (depth > maxDepth || files.length >= 500) return;
      let names; try { names = fs.readdirSync(d).sort((a, b) => a.localeCompare(b, 'zh-CN')); } catch (_) { return; }
      for (const n of names) {
        if (files.length >= 500) break;
        const p = path.join(d, n);
        const rel = path.relative(target, p).split(path.sep).join('/');
        let st; try { st = fs.lstatSync(p); } catch (_) { continue; }
        if (st.isSymbolicLink()) continue; // 不跟随符号链接，避免越过工作区边界读取外部文件
        if (st.isDirectory()) {
          if (n.startsWith('.') || n === 'node_modules' || excluded(rel, n)) continue;
          walk(p, depth + 1);
        } else if (st.isFile() && exts.has(path.extname(n).toLowerCase()) && st.size < 2 * 1024 * 1024 && !excluded(rel, n)) {
          files.push({ p, mtimeMs: st.mtimeMs });
        }
      }
    };
    walk(target, 0);
  }
  // 新文件优先（同时间按路径稳定排序），再按数量上限切片
  files.sort((a, b) => (b.mtimeMs - a.mtimeMs) || path.relative(root, a.p).localeCompare(path.relative(root, b.p), 'zh-CN'));
  const chosen = files.slice(0, Math.max(1, Math.min(200, Number(cfg.limit) || 50)));
  log('扫描本地文件 ' + files.length + ' 个，选取 ' + chosen.length + ' 个（深度 ' + maxDepth + (excludes.length ? '，排除 ' + excludes.join('、') : '') + '）');
  return chosen.map(({ p, mtimeMs }) => {
    const buf = fs.readFileSync(p);
    const txt = buf.toString('utf8');
    const titleMatch = txt.match(/^#\s+(.+)$/m) || txt.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
    const relSlash = path.relative(root, p).split(path.sep).join('/');
    const hash = sha1Short(buf);
    const titleText = (titleMatch ? stripHtml(titleMatch[1]) : path.basename(p)).replace(/^#+\s*/, '').slice(0, 200);
    let plain = mdToText(txt);
    if (titleMatch && plain.startsWith(titleText)) plain = plain.slice(titleText.length).trim();
    return {
      externalId: 'local_' + relSlash,
      title: titleText,
      url: 'file://' + relSlash,
      summary: truncate(plain, 280),
      raw: plain.slice(0, 5000),
      fingerprint: hash,
      meta: { file: relSlash, size: buf.length, mtimeMs: Math.round(mtimeMs), hash }
    };
  });
}

module.exports = { collect: local, mdToText, isInside };
