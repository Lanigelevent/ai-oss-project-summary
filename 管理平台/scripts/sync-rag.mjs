#!/usr/bin/env node
// 同步 RAG 索引到管理平台数据目录并生成 digest 清单；--check 只校验不写入（CI / check-release 用）
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC = process.env.RESEARCH_RAG_INDEX || path.join(ROOT, '..', '归档', '项目研究库', 'rag_index.json');
const DST_DIR = path.join(ROOT, 'data', 'research');
const DST = path.join(DST_DIR, 'rag_index.json');
const MANIFEST = path.join(DST_DIR, 'manifest.json');
const sha256 = buf => crypto.createHash('sha256').update(buf).digest('hex');

if (!fs.existsSync(SRC)) { console.error('缺少 RAG 索引源：' + SRC); process.exit(1); }
const srcBuf = fs.readFileSync(SRC);
const srcHash = sha256(srcBuf);

if (process.argv.includes('--check')) {
  if (!fs.existsSync(DST)) { console.error('✗ 管理平台/data/research/rag_index.json 不存在，请运行 node scripts/sync-rag.mjs'); process.exit(1); }
  const dstHash = sha256(fs.readFileSync(DST));
  if (dstHash !== srcHash) { console.error('✗ RAG 索引与 归档/项目研究库/rag_index.json 不一致（digest ' + dstHash.slice(0, 12) + ' ≠ ' + srcHash.slice(0, 12) + '）'); process.exit(1); }
  console.log('✓ RAG 索引 digest 一致：' + srcHash.slice(0, 16));
  process.exit(0);
}

fs.mkdirSync(DST_DIR, { recursive: true });
const dstHash = fs.existsSync(DST) ? sha256(fs.readFileSync(DST)) : '';
if (dstHash !== srcHash) fs.writeFileSync(DST, srcBuf);
const data = JSON.parse(srcBuf.toString('utf8'));
const manifest = { source: '归档/项目研究库/rag_index.json', sha256: srcHash, schemaVersion: data.schemaVersion, builtAt: data.builtAt, counts: data.counts, chunks: (data.chunks || []).length, syncedAt: new Date().toISOString() };
fs.writeFileSync(MANIFEST, JSON.stringify(manifest, null, 2) + '\n', 'utf8');
console.log(`✓ RAG 索引已同步（${manifest.chunks} 片段，sha256 ${srcHash.slice(0, 16)}…）→ data/research/rag_index.json`);
