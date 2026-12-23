'use strict';
const { fetchWithTimeout, extractJson, truncate, opencodeSessionId } = require('./util');
const providers = require('./providers');

function normalizeBase(base) {
  let b = String(base || '').trim().replace(/\/+$/, '');
  if (!b) throw new Error('接口地址不能为空');
  if (!/^https?:\/\//i.test(b)) throw new Error('接口地址必须以 http:// 或 https:// 开头');
  // 用户可能粘贴完整的 /chat/completions 或 /messages
  if (/\/chat\/completions$/i.test(b)) b = b.replace(/\/chat\/completions$/i, '');
  if (/\/messages$/i.test(b)) b = b.replace(/\/messages$/i, '');
  return b;
}

function buildUrl(cfg) {
  const raw = String(cfg.baseUrl || '').trim();
  if (/\/chat\/completions$/i.test(raw)) return raw;
  const base = normalizeBase(raw);
  let host = '';
  try { host = new URL(base).hostname; } catch (_) { throw new Error('接口地址格式不合法'); }
  if (host === 'api.perplexity.ai') return 'https://api.perplexity.ai/chat/completions';
  const u = new URL(base);
  const p = u.pathname.replace(/\/+$/, '');
  if (!p) return base + '/v1/chat/completions';
  return base + '/chat/completions';
}

function anthropicMessagesUrl(base) {
  const b = normalizeBase(base);
  const u = new URL(b);
  const p = u.pathname.replace(/\/+$/, '');
  if (/\/v\d+$/i.test(p)) return b + '/messages';
  return b + '/v1/messages';
}

function resolveMeta(cfg) {
  /** @type {any} */
  const meta = providers.resolveEntryMeta(cfg.providerId || '', cfg.entryId || '') || {};
  return {
    protocol: cfg.protocol || meta.protocol || 'openai',
    authStyle: cfg.authStyle || meta.authStyle || 'bearer',
    thinkingMode: cfg.thinkingMode || meta.thinkingMode || 'none',
    requiresKey: meta.requiresKey !== false
  };
}
function resolveProtocol(cfg, meta) {
  if (cfg.protocol === 'anthropic' || cfg.compat === 'anthropic') return 'anthropic';
  if (meta && meta.protocol === 'anthropic') return 'anthropic';
  return 'openai';
}

function isOpenCodeEndpoint(cfg) {
  if (!cfg) return false;
  if (cfg.providerId === 'opencode' || cfg.providerId === 'opencode-go') return true;
  try { return /(^|\.)opencode\.ai$/i.test(new URL(cfg.baseUrl || '').hostname); } catch (_) { return false; }
}
function authHeaders(cfg, protocol, meta) {
  const h = { 'Content-Type': 'application/json', 'Accept': 'application/json' };
  if (protocol === 'anthropic') {
    h['anthropic-version'] = cfg.anthropicVersion || '2023-06-01';
    if (cfg.apiKey) {
      // 兼容以 Bearer 鉴权的 Anthropic Messages 兼容网关（如 OpenCode 的 /inference/anthropic/v1）
      if (meta && meta.authStyle === 'bearer') h['Authorization'] = 'Bearer ' + cfg.apiKey;
      else h['x-api-key'] = cfg.apiKey;
    }
  } else if (cfg.apiKey) {
    if (meta && meta.authStyle === 'api-key') h['api-key'] = cfg.apiKey;
    else h['Authorization'] = 'Bearer ' + cfg.apiKey;
  }
  // OpenCode Go / Zen 要求客户端自报身份并按会话路由：缺失 x-opencode-session 会返回 400 MissingSessionID
  if (isOpenCodeEndpoint(cfg)) {
    h['User-Agent'] = 'ai-oss-console/1.0';
    h['x-opencode-session'] = opencodeSessionId();
  }
  return h;
}

function levelOf(cfg) {
  const lv = String(cfg.reasoningEffort || 'off');
  return providers.LEVELS.includes(lv) ? lv : 'off';
}

function buildRequest(cfg, messages, opts, protocol, meta) {
  const model = cfg.model;
  const level = opts.ignoreThinking ? 'off' : levelOf(cfg);
  const budgetMap = providers.ANTHROPIC_BUDGET;

  if (protocol === 'anthropic') {
    const system = messages.filter(m => m.role === 'system').map(m => String(m.content || '')).join('\n\n');
    const conv = messages.filter(m => m.role !== 'system').map(m => ({ role: m.role === 'assistant' ? 'assistant' : 'user', content: String(m.content ?? '') }));
    const body = { model, messages: conv, max_tokens: Math.max(1, Math.round(Number(opts.maxTokens ?? cfg.maxTokens ?? 2048))) };
    if (system) body.system = system;
    if (level !== 'off') {
      let budget = Number(cfg.thinkingBudget);
      if (!Number.isFinite(budget) || budget <= 0) budget = budgetMap[level] || 4096;
      budget = Math.max(1024, Math.round(budget));
      if (body.max_tokens <= budget) body.max_tokens = budget + 1024;
      body.thinking = { type: 'enabled', budget_tokens: budget };
    } else {
      body.temperature = opts.temperature ?? Number(cfg.temperature ?? 0.3);
    }
    return body;
  }

  const providerId = cfg.providerId || '';
  const body = { model, messages, stream: false };
  const reasoningFamily = ['openai', 'azure'].includes(providerId) && providers.isReasoningModel(model);
  if (!reasoningFamily) body.temperature = opts.temperature ?? Number(cfg.temperature ?? 0.3);
  // 显式 null 表示不设输出预算，由后端模型自行决定；undefined 仍沿用配置/默认值
  const mtRaw = opts.maxTokens !== undefined ? opts.maxTokens : cfg.maxTokens;
  if (mtRaw !== null && mtRaw !== '') {
    const mt = Math.round(Number(mtRaw ?? 2048));
    if (mt > 0) {
      if (providerId === 'openai' || providerId === 'azure') body.max_completion_tokens = mt;
      else body.max_tokens = mt;
    }
  }
  if (opts.jsonMode) body.response_format = { type: 'json_object' };

  const mode = (meta && meta.thinkingMode) || 'none';
  if (level !== 'off') {
    const eff = level === 'max' ? 'high' : level;
    if (mode === 'effort') body.reasoning_effort = eff;
    else if (mode === 'openrouter') body.reasoning = { effort: eff };
    else if (mode === 'qwen' && /qwen|qwq/i.test(model)) {
      body.enable_thinking = true;
      const b = Number(cfg.thinkingBudget);
      if (Number.isFinite(b) && b > 0) body.thinking_budget = Math.round(b);
      else if (budgetMap[level]) body.thinking_budget = budgetMap[level];
    } else if (mode === 'zhipu' && /glm/i.test(model)) body.thinking = { type: 'enabled' };
    else if (mode === 'ark' && /doubao|seed/i.test(model)) body.thinking = { type: 'enabled' };
  } else if (!opts.ignoreThinking) {
    if (mode === 'qwen' && /qwen3|qwq/i.test(model)) body.enable_thinking = false;
    else if (mode === 'zhipu' && /glm-(4\.5|4\.6|4\.7|5)/i.test(model)) body.thinking = { type: 'disabled' };
    else if (mode === 'ark' && /doubao|seed/i.test(model)) body.thinking = { type: 'disabled' };
  }
  if (opts.extraBody && typeof opts.extraBody === 'object') Object.assign(body, opts.extraBody);
  return body;
}

const OPTIONAL_KEYS = ['response_format', 'reasoning_effort', 'reasoning', 'enable_thinking', 'thinking_budget', 'thinking', 'max_completion_tokens'];
function stripOptional(body) {
  let changed = false;
  const next = { ...body };
  const hadMaxCompletion = 'max_completion_tokens' in body;
  for (const k of OPTIONAL_KEYS) {
    if (k in next) { delete next[k]; changed = true; }
  }
  if (hadMaxCompletion && !('max_tokens' in next)) next.max_tokens = body.max_completion_tokens;
  return changed ? next : null;
}

function mapHttpError(status, text) {
  let detail = String(text || '').slice(0, 300);
  try { const j = JSON.parse(text); detail = (j.error && (j.error.message || j.error)) || j.message || detail; } catch (_) {}
  const map = {
    400: '请求参数不被接口接受（400）', 401: '密钥无效或缺失（401）', 403: '无权限访问该模型（403）',
    404: '接口路径或模型名不存在（404）', 429: '调用频率或额度受限（429）',
    500: '服务端错误（500）', 502: '网关错误（502）', 503: '服务暂不可用（503）'
  };
  return new Error((map[status] || 'HTTP ' + status) + '：' + (typeof detail === 'string' ? detail : JSON.stringify(detail)));
}

async function chat(cfg, messages, opts = {}) {
  const meta = resolveMeta(cfg);
  const protocol = resolveProtocol(cfg, meta);
  const url = protocol === 'anthropic' ? anthropicMessagesUrl(cfg.baseUrl) : buildUrl(cfg);
  const headers = authHeaders(cfg, protocol, meta);
  let body = buildRequest(cfg, messages, opts, protocol, meta);
  const timeout = Number(cfg.timeoutMs || 60000);
  let resp = null, text = '';

  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      resp = await fetchWithTimeout(url, { method: 'POST', headers, body: JSON.stringify(body) }, timeout + 1000);
    } catch (e) {
      if (e.name === 'AbortError') throw new Error('请求超时（' + timeout + 'ms），请检查网络或增大超时');
      throw new Error('无法连接接口：' + e.message);
    }
    text = await resp.text();
    if (resp.ok) break;
    // 兼容性重试：部分厂商/模型不接受 response_format、思考参数或 max_completion_tokens，剥离可选参数重试一次
    if (attempt === 0 && resp.status === 400 && /response_format|json_object|reasoning_effort|reasoning|enable_thinking|thinking|max_completion_tokens|unsupported|not support|unrecognized|unknown field|invalid/i.test(text)) {
      const stripped = stripOptional(body);
      if (stripped) { body = stripped; continue; }
    }
    break;
  }
  if (!resp || !resp.ok) throw mapHttpError(resp ? resp.status : 502, text);

  let json;
  try { json = JSON.parse(text); } catch (_) { throw new Error('接口返回的不是合法 JSON：' + text.slice(0, 160)); }

  if (protocol === 'anthropic') {
    const blocks = Array.isArray(json.content) ? json.content : [];
    const textParts = blocks.filter(b => b && b.type === 'text').map(b => b.text || '');
    const thinkingParts = blocks.filter(b => b && b.type === 'thinking').map(b => b.thinking || '');
    const content = textParts.join('');
    if (!content) {
      if (thinkingParts.length) throw new Error('模型仅返回思考内容（可能 max_tokens 不足），请增大最大 Token 或降低思考预算');
      throw new Error('响应中未找到文本内容，请确认接口返回 Anthropic Messages 协议格式');
    }
    return {
      content: String(content), usage: json.usage || null, model: json.model || cfg.model,
      thinking: thinkingParts.length ? truncate(thinkingParts.join(''), 400) : undefined
    };
  }

  const choice = json.choices && json.choices[0];
  let content = choice && choice.message ? choice.message.content : (choice ? choice.text : undefined);
  if (Array.isArray(content)) content = content.map(x => typeof x === 'string' ? x : (x && x.text) || '').join('');
  if (content == null) throw new Error('响应中未找到内容字段，请确认接口兼容 OpenAI Chat Completions 协议');
  return { content: String(content), usage: json.usage || null, model: json.model || cfg.model };
}

async function testConnection(cfg) {
  normalizeBase(cfg.baseUrl);
  if (!cfg.model || !String(cfg.model).trim()) throw new Error('模型名称不能为空');
  const meta = resolveMeta(cfg);
  if (meta.requiresKey !== false && !cfg.apiKey) throw new Error('请先填写该入口的 API Key');
  const t0 = Date.now();
  // 连通性测试不启用思考等级，避免推理模型耗时过长或耗尽小额度
  const testCfg = { ...cfg, ...meta, reasoningEffort: 'off', thinkingBudget: null };
  const r = await chat(testCfg, [
    { role: 'system', content: '你是一个连通性测试助手。请严格按照用户要求回复。' },
    { role: 'user', content: '只回复两个字：正常' }
  ], { maxTokens: 1024, temperature: 0, ignoreThinking: true });
  return {
    ok: true,
    latencyMs: Date.now() - t0,
    model: r.model,
    reply: truncate(r.content, 120),
    usage: r.usage,
    protocol: meta.protocol
  };
}

function buildClassifyPrompt(categories, ruleText) {
  const cats = (categories || []).filter(Boolean);
  const list = cats.length ? cats.map((c, i) => `${i + 1}. ${c}`).join('\n') : '（未预设分类，请自行归纳 1-5 个恰当类别）';
  return `你是一个技术资料整理助手。请对给定内容进行分类、归纳与打标签。

【分类规则】
${ruleText || '按主题归类，摘要需保留关键事实与可操作信息。'}

【可选类别】
${list}

【输出要求】
只输出一个 JSON 对象，不要输出任何其他文字、解释或代码围栏。格式：
{"category":"从可选类别中选一个（或自归纳一个）","summary":"80-160字中文摘要，保留核心事实","tags":["标签1","标签2"],"insight":"一句话说明为何值得收录"}`;
}

async function classifyItem(cfg, item, categories, ruleText) {
  const content = [
    '标题：' + (item.title || ''),
    '来源：' + (item.url || item.sourceName || ''),
    '内容：' + truncate(item.summary || item.raw || '', 3000)
  ].join('\n');
  const r = await chat(cfg, [
    { role: 'system', content: buildClassifyPrompt(categories, ruleText) },
    { role: 'user', content: content }
  ], { jsonMode: true, maxTokens: 700, temperature: 0.2 });
  const parsed = extractJson(r.content);
  if (!parsed || typeof parsed !== 'object') {
    throw new Error('模型未返回可解析的 JSON：' + truncate(r.content, 120));
  }
  return {
    category: String(parsed.category || '未分类').slice(0, 60),
    summary: String(parsed.summary || item.summary || '').slice(0, 1200),
    tags: Array.isArray(parsed.tags) ? parsed.tags.slice(0, 8).map(x => String(x).slice(0, 30)) : [],
    insight: String(parsed.insight || '').slice(0, 300),
    llmModel: r.model,
    usage: r.usage
  };
}

module.exports = {
  chat, testConnection, classifyItem, buildClassifyPrompt,
  normalizeBase, buildUrl, anthropicMessagesUrl,
  // 供单元测试使用的内部纯函数
  buildRequest, stripOptional, mapHttpError, authHeaders, resolveMeta, resolveProtocol
};
