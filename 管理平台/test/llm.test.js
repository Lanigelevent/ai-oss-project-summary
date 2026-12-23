'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
process.env.AI_CONSOLE_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), 'aioss-llm-test-'));
const llm = require('../lib/llm.js');

test('llm: normalizeBase 去尾斜杠、剥离 completions/messages 后缀、拒绝非法地址', () => {
  assert.equal(llm.normalizeBase('https://api.openai.com/v1/'), 'https://api.openai.com/v1');
  assert.equal(llm.normalizeBase('https://api.openai.com/v1/chat/completions'), 'https://api.openai.com/v1');
  assert.equal(llm.normalizeBase('https://api.anthropic.com/v1/messages/'), 'https://api.anthropic.com/v1');
  assert.throws(() => llm.normalizeBase(''), /接口地址不能为空/);
  assert.throws(() => llm.normalizeBase('ftp://x'), /必须以 http/);
});

test('llm: buildUrl / anthropicMessagesUrl 路径拼接', () => {
  assert.equal(llm.buildUrl({ baseUrl: 'https://api.openai.com/v1' }), 'https://api.openai.com/v1/chat/completions');
  assert.equal(llm.buildUrl({ baseUrl: 'https://api.openai.com' }), 'https://api.openai.com/v1/chat/completions');
  assert.equal(llm.buildUrl({ baseUrl: 'https://api.openai.com/v1/chat/completions' }), 'https://api.openai.com/v1/chat/completions');
  assert.equal(llm.buildUrl({ baseUrl: 'https://api.perplexity.ai/v1' }), 'https://api.perplexity.ai/chat/completions');
  assert.equal(llm.anthropicMessagesUrl('https://api.anthropic.com'), 'https://api.anthropic.com/v1/messages');
  assert.equal(llm.anthropicMessagesUrl('https://api.anthropic.com/v1'), 'https://api.anthropic.com/v1/messages');
  assert.equal(llm.anthropicMessagesUrl('https://gw.example/v2/'), 'https://gw.example/v2/messages');
});

test('llm: buildRequest OpenAI 协议（token 字段 / 温度 / jsonMode）', () => {
  const messages = [{ role: 'system', content: 's' }, { role: 'user', content: 'u' }];
  const b = llm.buildRequest({ providerId: 'custom', model: 'm1', maxTokens: 256, temperature: 0.2 }, messages, { jsonMode: true }, 'openai', { thinkingMode: 'none' });
  assert.equal(b.model, 'm1');
  assert.equal(b.max_tokens, 256);
  assert.equal(b.temperature, 0.2);
  assert.equal(b.stream, false);
  assert.deepEqual(b.response_format, { type: 'json_object' });
  const b2 = llm.buildRequest({ providerId: 'openai', model: 'gpt-4o', maxTokens: 100, temperature: 0.5 }, messages, {}, 'openai', { thinkingMode: 'none' });
  assert.equal(b2.max_completion_tokens, 100);
  assert.equal(b2.max_tokens, undefined);
  const b3 = llm.buildRequest({ providerId: 'openai', model: 'o3-mini', maxTokens: 100 }, messages, {}, 'openai', { thinkingMode: 'effort' });
  assert.equal(b3.temperature, undefined, '推理家族模型不发送 temperature');
  assert.equal(b3.max_completion_tokens, 100);
});

test('llm: buildRequest 显式 null 时省略 max_tokens', () => {
  const messages = [{ role: 'user', content: 'u' }];
  const b = llm.buildRequest({ providerId: 'custom', model: 'm', maxTokens: 256 }, messages, { maxTokens: null }, 'openai', { thinkingMode: 'none' });
  assert.equal(b.max_tokens, undefined);
  assert.equal(b.max_completion_tokens, undefined);
});

test('llm: buildRequest 思考参数（effort / openrouter / qwen / zhipu / ark / 忽略思考）', () => {
  const messages = [{ role: 'user', content: 'u' }];
  const effort = llm.buildRequest({ providerId: 'openai', model: 'gpt-5', reasoningEffort: 'high', maxTokens: 100 }, messages, {}, 'openai', { thinkingMode: 'effort' });
  assert.equal(effort.reasoning_effort, 'high');
  const ignored = llm.buildRequest({ providerId: 'openai', model: 'gpt-5', reasoningEffort: 'high', maxTokens: 100 }, messages, { ignoreThinking: true }, 'openai', { thinkingMode: 'effort' });
  assert.equal(ignored.reasoning_effort, undefined);
  const or = llm.buildRequest({ providerId: 'custom', model: 'x', reasoningEffort: 'max', maxTokens: 100 }, messages, {}, 'openai', { thinkingMode: 'openrouter' });
  assert.deepEqual(or.reasoning, { effort: 'high' });
  const qwenOn = llm.buildRequest({ providerId: 'custom', model: 'qwen3-max', reasoningEffort: 'medium', thinkingBudget: 2048, maxTokens: 100 }, messages, {}, 'openai', { thinkingMode: 'qwen' });
  assert.equal(qwenOn.enable_thinking, true);
  assert.equal(qwenOn.thinking_budget, 2048);
  const qwenOff = llm.buildRequest({ providerId: 'custom', model: 'qwen3-max', reasoningEffort: 'off', maxTokens: 100 }, messages, {}, 'openai', { thinkingMode: 'qwen' });
  assert.equal(qwenOff.enable_thinking, false);
  const zhipuOff = llm.buildRequest({ providerId: 'custom', model: 'glm-4.6', reasoningEffort: 'off', maxTokens: 100 }, messages, {}, 'openai', { thinkingMode: 'zhipu' });
  assert.deepEqual(zhipuOff.thinking, { type: 'disabled' });
  const arkOff = llm.buildRequest({ providerId: 'custom', model: 'doubao-seed-1.6', reasoningEffort: 'off', maxTokens: 100 }, messages, {}, 'openai', { thinkingMode: 'ark' });
  assert.deepEqual(arkOff.thinking, { type: 'disabled' });
});

test('llm: buildRequest Anthropic 协议（system 提取 / thinking 预算 / 关闭思考走温度）', () => {
  const messages = [{ role: 'system', content: '系统提示' }, { role: 'user', content: '问' }, { role: 'assistant', content: '答' }];
  const off = llm.buildRequest({ model: 'claude-x', maxTokens: 512, temperature: 0.4, reasoningEffort: 'off' }, messages, {}, 'anthropic', { thinkingMode: 'none' });
  assert.equal(off.system, '系统提示');
  assert.equal(off.messages.length, 2);
  assert.equal(off.max_tokens, 512);
  assert.equal(off.temperature, 0.4);
  assert.equal(off.thinking, undefined);
  const on = llm.buildRequest({ model: 'claude-x', maxTokens: 1024, reasoningEffort: 'medium' }, messages, {}, 'anthropic', { thinkingMode: 'none' });
  assert.deepEqual(on.thinking, { type: 'enabled', budget_tokens: 4096 });
  assert.ok(on.max_tokens > 4096, 'max_tokens 必须大于思考预算');
  assert.equal(on.temperature, undefined);
});

test('llm: stripOptional 剥离可选参数并回退 max_tokens', () => {
  assert.equal(llm.stripOptional({ model: 'm', messages: [] }), null);
  const s = llm.stripOptional({ model: 'm', messages: [], max_completion_tokens: 300, temperature: 0.1, response_format: { type: 'json_object' }, reasoning_effort: 'high' });
  assert.deepEqual(s, { model: 'm', messages: [], temperature: 0.1, max_tokens: 300 });
  const s2 = llm.stripOptional({ model: 'm', messages: [], max_tokens: 100, max_completion_tokens: 200, thinking: { type: 'enabled' } });
  assert.deepEqual(s2, { model: 'm', messages: [], max_tokens: 100 });
});

test('llm: mapHttpError 状态码映射与详情提取', () => {
  assert.match(llm.mapHttpError(401, '{"error":{"message":"invalid key"}}').message, /密钥无效或缺失（401）：invalid key/);
  assert.match(llm.mapHttpError(429, 'rate limited').message, /调用频率或额度受限（429）：rate limited/);
  assert.match(llm.mapHttpError(404, 'not found').message, /接口路径或模型名不存在（404）/);
  assert.match(llm.mapHttpError(418, 'teapot').message, /HTTP 418：teapot/);
  assert.match(llm.mapHttpError(503, '{"message":"busy"}').message, /服务暂不可用（503）：busy/);
});

test('llm: authHeaders 鉴权风格与 OpenCode 会话头', () => {
  const h1 = llm.authHeaders({ apiKey: 'sk-1' }, 'openai', { authStyle: 'bearer' });
  assert.equal(h1.Authorization, 'Bearer sk-1');
  const h2 = llm.authHeaders({ apiKey: 'sk-1' }, 'openai', { authStyle: 'api-key' });
  assert.equal(h2['api-key'], 'sk-1');
  assert.equal(h2.Authorization, undefined);
  const h3 = llm.authHeaders({ apiKey: 'sk-1' }, 'anthropic', { authStyle: 'x-api-key' });
  assert.equal(h3['x-api-key'], 'sk-1');
  assert.equal(h3['anthropic-version'], '2023-06-01');
  const h4 = llm.authHeaders({ apiKey: 'sk-1' }, 'anthropic', { authStyle: 'bearer' });
  assert.equal(h4.Authorization, 'Bearer sk-1');
  assert.equal(h4['x-api-key'], undefined);
  const h5 = llm.authHeaders({ apiKey: 'sk-1', providerId: 'opencode', baseUrl: 'https://opencode.ai/zen/v1' }, 'openai', { authStyle: 'bearer' });
  assert.ok(h5['x-opencode-session']);
  assert.equal(h5['User-Agent'], 'ai-oss-console/1.0');
  const h6 = llm.authHeaders({}, 'openai', { authStyle: 'bearer' });
  assert.equal(h6.Authorization, undefined);
});
