'use strict';
// 可选 rerank：用已配置的 LLM 对 BM25 top-N 重排。未启用模型、调用失败或解析失败时原样返回（检索不被阻塞）。
const llm = require('./llm');

const MAX_CANDIDATES = 20;

function buildPrompt(query, hits) {
  const list = hits.slice(0, MAX_CANDIDATES).map((h, i) => {
    const text = String(h.text || '').replace(/\s+/g, ' ').slice(0, 160);
    return (i + 1) + '. [' + (h.kind || '?') + '] ' + text;
  }).join('\n');
  return [
    { role: 'system', content: '你是检索重排器。只输出一个 JSON 对象，形如 {"order":[1,2,3]}，不要 markdown 代码块、不要解释。' },
    { role: 'user', content: '查询：' + query + '\n候选：\n' + list + '\n\n请给出全部候选的排序（1-based 序号）。' }
  ];
}

function normalizeOrder(arr, n) {
  if (!Array.isArray(arr)) return null;
  const seen = new Set();
  const out = [];
  for (const v of arr) {
    const i = Number(v) - 1;
    if (Number.isInteger(i) && i >= 0 && i < n && !seen.has(i)) { seen.add(i); out.push(i); }
  }
  for (let i = 0; i < n; i++) if (!seen.has(i)) out.push(i);
  return out;
}

/** 解析模型返回的 order；兼容对象/数组/纯数字序列，缺失项按原顺序补齐。 */
function parseOrder(text, n) {
  const raw = String(text || '').trim();
  if (!raw) return null;
  const cleaned = raw.replace(/```(?:json)?/gi, '').replace(/```/g, '').trim();
  const candidates = [];
  const obj = cleaned.match(/\{[\s\S]*\}/);
  if (obj) candidates.push(obj[0]);
  const arr = cleaned.match(/\[[\s\S]*\]/);
  if (arr) candidates.push(arr[0]);
  for (const c of candidates) {
    try {
      const v = JSON.parse(c);
      const got = normalizeOrder(Array.isArray(v) ? v : (v && (v.order || v.ranking || v.indices || v.result)), n);
      if (got) return got;
    } catch (_) { /* 尝试下一个候选 */ }
  }
  // 兜底：从纯文本中提取 1..n 的序号序列
  const nums = [...cleaned.matchAll(/\b([1-9]\d?)\b/g)].map((m) => Number(m[1]));
  if (nums.length >= Math.min(n, 3)) {
    const got = normalizeOrder(nums, n);
    if (got) return got;
  }
  return null;
}

/**
 * @param {{ query: string, hits: any[], cfg?: any, chatFn?: Function, topN?: number }} opts
 * @returns {Promise<{ hits: any[], reranked: boolean, reason?: string }>}
 */
async function rerank(opts) {
  const { query, hits, cfg, chatFn = llm.chat, topN = MAX_CANDIDATES } = opts || {};
  if (!Array.isArray(hits) || hits.length < 2) return { hits: hits || [], reranked: false, reason: 'too-few' };
  if (!cfg || !cfg.enabled || !cfg.apiKey) return { hits, reranked: false, reason: 'llm-disabled' };
  const n = Math.min(hits.length, Math.max(2, Number(topN) || MAX_CANDIDATES));
  try {
    // 不设置 max_tokens：推理型模型会先把预算用于 reasoning，固定上限可能返回空正文，交由后端模型决定
    const r = await chatFn({
      ...cfg,
      maxTokens: null,
      temperature: 0,
      reasoningEffort: 'off'
    }, buildPrompt(query, hits), { jsonMode: true, ignoreThinking: true });
    const content = String((r && r.content) || '').trim();
    if (!content) return { hits, reranked: false, reason: 'empty-response' };
    const order = parseOrder(content, n);
    if (!order) return { hits, reranked: false, reason: 'parse-failed' };
    return { hits: [...order.map(i => hits[i]), ...hits.slice(n)], reranked: true };
  } catch (e) {
    return { hits, reranked: false, reason: 'llm-error' };
  }
}

module.exports = { rerank, parseOrder, buildPrompt, MAX_CANDIDATES };
