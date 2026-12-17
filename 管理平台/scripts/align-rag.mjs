#!/usr/bin/env node
// 检索对齐校验：20 条固定查询在 JS（lib/research-search.js）与 Python CLI（归档/research_db.py rag search --json）的 top-5 来源集合一致
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const REPO = path.resolve(ROOT, '..');
const rs = (await import(pathToFileURL(path.join(ROOT, 'lib', 'research-search.js')).href)).default;

const QUERIES = [
  'KV Cache 压缩 分页注意力', 'Agent 沙箱 权限', 'MCP 协议 工具调用', 'RAG 检索 重排', '多 Agent 编排 通信',
  '上下文 压缩 记忆', '推理 引擎 吞吐', '量化 低比特 校准', '微调 LoRA 适配器', '评测 基准 SWE',
  '工具调用 函数 参数', '工作流 编排 持久化', '安全 治理 审计', '可观测 追踪 日志', '知识库 向量 索引',
  '移动端 端侧 推理', '语音 识别 合成', '多模态 视觉 理解', '模型网关 路由 负载', 'Harness 执行 循环'
];

const top = 5;
let failed = 0;
for (const q of QUERIES) {
  const js = rs.search(q, { top });
  const jsKeys = new Set(js.hits.map(h => `${h.source}::${h.anchor}`));
  let pyHits = [];
  try {
    const out = execFileSync('python', [path.join(REPO, '归档', 'research_db.py'), 'rag', 'search', '--query', q, '--top', String(top), '--json'], { cwd: REPO, encoding: 'utf8', maxBuffer: 8 * 1024 * 1024, stdio: ['ignore', 'pipe', 'ignore'] });
    pyHits = JSON.parse(out).hits || [];
  } catch (e) {
    console.error('✗ Python CLI 调用失败：' + e.message);
    process.exit(2);
  }
  const pyKeys = new Set(pyHits.map(h => `${h.source}::${h.anchor}`));
  const same = jsKeys.size === pyKeys.size && [...jsKeys].every(k => pyKeys.has(k));
  const maxDiff = Math.max(0, ...js.hits.map((h, i) => Math.abs(h.score - (pyHits[i] ? pyHits[i].score : 0))));
  if (same && maxDiff <= 0.01) console.log(`✓ ${q}（top-5 来源一致，分数差 ≤ ${maxDiff.toFixed(3)}）`);
  else {
    failed++;
    console.error(`✗ ${q}：JS ${jsKeys.size} 条 / Py ${pyKeys.size} 条，分数差 ${maxDiff}`);
    const onlyJs = [...jsKeys].filter(k => !pyKeys.has(k));
    const onlyPy = [...pyKeys].filter(k => !jsKeys.has(k));
    if (onlyJs.length) console.error('  仅 JS：' + onlyJs.join(' | '));
    if (onlyPy.length) console.error('  仅 Py：' + onlyPy.join(' | '));
  }
}
console.log(`\n检索对齐：${QUERIES.length - failed}/${QUERIES.length} 通过`);
process.exit(failed ? 1 : 0);
