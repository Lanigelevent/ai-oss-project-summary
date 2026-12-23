'use strict';
// 大模型服务商注册表：内置国内外常用厂商、API 入口（含多入口隔离）、模型列表发现与能力补全
const { fetchWithTimeout, opencodeSessionId } = require('./util');

const LEVELS = ['off', 'minimal', 'low', 'medium', 'high', 'max'];
const LEVEL_LABELS = { off: '关闭', minimal: '最低', low: '低', medium: '中', high: '高', max: '最高' };
const ANTHROPIC_BUDGET = { minimal: 1024, low: 2048, medium: 4096, high: 8192, max: 16000 };

const CATEGORIES = [
  { id: 'all', name: '全部' },
  { id: 'domestic', name: '国内厂商' },
  { id: 'international', name: '国际厂商' },
  { id: 'aggregator', name: '聚合与云托管' },
  { id: 'local', name: '本地与自定义' }
];

// ---------- 服务商与入口定义 ----------
// OpenCode 文本模型预设：取自实时 /inference/v1/models 与 /inference/go/v1/models 中 type=chat 的全部模型（Console 会跨协议转换，Chat / Anthropic 入口共用同一列表）
const OPENCODE_MODEL_IDS = ["deepseek-v4.1-flash-fast","deepseek-v4.1-flash","deepseek-v4.1-flash-free","gpt-6.3-astra","muse-ember-1.1-free","deepseek-v4.1-flash-ultra-fast","subq-savant-1.4-free","flint-v1.1-free","amazon-ergo-1.0","gemini-4-neon","gpt-6.2-astra","gpt-6.2-sol","hy4-flash-free","gemini-4-hydrogen","gemini-4-carbon","claude-fable-5-2","muse-ember-1.0","iceman-free","kimi-k3.1-pro","nemotron-3.5-super-vl-free","gemini-4-argon","muse-wonder-1.0","claude-haiku-5-5","mistral-large-4","gpt-6.1-sol","claude-sonnet-5-5","claude-opus-5-5","gpt-6-luna","gpt-6-sol","mimo-v2.6-flash-free","grok-4.7","qwen3.8-omni-flash","gpt-6-astra","gemini-3.8-flash","muse-spark-1.3","claude-fable-5-1","glm-5.3-flash","qwen3.8-flash","glm-5.3","gemini-3.7-flash","grok-4.6","nemotron-3.5-lightning-free","muse-spark-1.2","qwen3.8-max","claude-opus-5","gemini-3.5-flash-lite","gemini-3.6-flash","kimi-k3","gpt-5.6-luna","gpt-5.6-sol","gpt-5.6-terra","grok-4.5","claude-sonnet-5","claude-fable-5","minimax-m3","claude-opus-4-8","gemini-3.5-flash","deepseek-v4-pro","gpt-5.5","gpt-5.5-pro","claude-opus-4-7","grok-build-0.1","qwen3.6-plus","minimax-m2.7","gpt-5.4-mini","gpt-5.4-nano","gpt-5.4","gpt-5.4-pro","claude-sonnet-4-6","qwen3.5-plus","minimax-m2.5","claude-opus-4-6","gpt-5.3-codex","gpt-5.3-codex-spark","gpt-5.2","gpt-5.2-codex","claude-opus-4-5","gpt-5.1","gpt-5.1-codex","gpt-5.1-codex-max","gpt-5.1-codex-mini","big-pickle","claude-haiku-4-5","gpt-5-codex","gpt-5"];
const OPENCODE_FREE_IDS = ["deepseek-v4.1-flash-free","muse-ember-1.1-free","subq-savant-1.4-free","flint-v1.1-free","hy4-flash-free","iceman-free","nemotron-3.5-super-vl-free","mimo-v2.6-flash-free","nemotron-3.5-lightning-free","big-pickle"];
const OPENCODE_GO_MODEL_IDS = ["deepseek-v4.1-flash","muse-ember-1.1-free","subq-savant-1.4-free","glm-5.4","minimax-m4","beam-contributor","step-5","hy4-flash","qwen4-max","hy4","longcat-2.5","iceman-contributor-free","kimi-k3.1-pro","minimax-m3.1-flash","gemini-4-argon","claude-haiku-5-5","gpt-6-luna","mimo-v2.6-flash","mimo-v2.6-pro","grok-4.7","muse-spark-1.3-contributor","glm-5.3-flash","qwen3.8-flash","glm-5.3","muse-spark-1.2-contributor","qwen3.8-max","kimi-k3","gpt-5.6-luna","qwen3.7-plus","minimax-m3","deepseek-v4-pro"];
const OPENCODE_GO_FREE_IDS = ["muse-ember-1.1-free","subq-savant-1.4-free","beam-contributor","iceman-contributor-free"];

const PROVIDERS = [
  // ===== 国内厂商 =====
  {
    id: 'deepseek', name: 'DeepSeek', en: 'DeepSeek', category: 'domestic', color: '#4d6bfe', initials: 'DS',
    sub: '深度求索 · OpenAI 兼容', docsUrl: 'https://api-docs.deepseek.com/', consoleUrl: 'https://platform.deepseek.com/',
    aliases: ['深度求索', 'ds'],
    entries: [{
      id: 'billing', name: '按量计费 API', badge: '按量计费', badgeTone: 'billing',
      baseUrl: 'https://api.deepseek.com/v1', protocol: 'openai', authStyle: 'bearer', discovery: 'openai', thinkingMode: 'effort',
      keyPrefix: 'sk-', note: 'DeepSeek 开放平台通用按量计费接口。V4 系列通过 reasoning_effort 调节思考等级；旧版 deepseek-reasoner 为固定思考模型，deepseek-chat 为非思考模型。',
      models: ['deepseek-v4-pro', 'deepseek-v4-flash', 'deepseek-flash', 'deepseek-v4-flash-vision-exp']
    }]
  },
  {
    id: 'dashscope', name: '阿里云百炼', en: 'Alibaba Model Studio / Qwen', category: 'domestic', color: '#ff6a00', initials: 'QW',
    sub: '通义千问与第三方模型', docsUrl: 'https://help.aliyun.com/zh/model-studio/', consoleUrl: 'https://bailian.console.aliyun.com/',
    aliases: ['百炼', '通义', '千问', 'qwen', 'dashscope', 'bailian'],
    entries: [
      {
        id: 'billing', name: '通用按量计费 API', badge: '按量计费', badgeTone: 'billing',
        baseUrl: 'https://dashscope.aliyuncs.com/compatible-mode/v1', protocol: 'openai', authStyle: 'bearer', discovery: 'openai', thinkingMode: 'qwen',
        keyPrefix: 'sk-', note: '百炼通用 OpenAI 兼容接口，按 Token 计费；使用百炼控制台「API-KEY」中 sk- 开头的按量计费密钥。',
        models: ['qwen4-max', 'qwen4-35b-a3b', 'qwen3.8-flash', 'glm-5.4', 'kimi-k3.1-pro', 'deepseek-v4.1-flash', 'MiniMax/MiniMax-M4']
      },
      {
        id: 'tokenplan', name: 'Token Plan / Coding Plan 专属 API', badge: 'Token Plan 订阅', badgeTone: 'plan',
        baseUrl: 'https://coding.dashscope.aliyuncs.com/v1', protocol: 'openai', authStyle: 'bearer', discovery: 'openai', thinkingMode: 'qwen',
        keyPrefix: 'sk-sp-', note: '面向编程工具的订阅套餐专属入口，按请求次数计入套餐配额，使用 sk-sp- 前缀的专属密钥；与按量计费入口的 URL / Key 不通用，混用会报错或触发按量扣费。',
        warning: '请勿把按量计费 Key（sk-）填入此入口，也不要把 sk-sp- 订阅 Key 用于通用入口；模型列表以该入口返回的套餐模型为准，获取失败时展示内置参考列表，也可手动填写模型 ID。',
        models: ['qwen3.7-plus', 'qwen3.6-plus', 'qwen3.5-plus', 'MiniMax-M2.5', 'glm-5', 'kimi-k2.5']
      },
      {
        id: 'intl', name: '国际站（新加坡）按量计费 API', badge: '国际站 · 按量计费', badgeTone: 'intl',
        baseUrl: 'https://dashscope-intl.aliyuncs.com/compatible-mode/v1', protocol: 'openai', authStyle: 'bearer', discovery: 'openai', thinkingMode: 'qwen',
        keyPrefix: 'sk-', note: '阿里云百炼国际站（新加坡区域）按量计费接口，API Key 按区域独立，需使用国际站控制台签发的密钥。',
        models: ['qwen4-max', 'qwen4-35b-a3b', 'qwen3.8-flash', 'qwen3.6-plus', 'glm-5.4', 'kimi-k3.1-pro']
      }
    ]
  },
  {
    id: 'zhipu', name: '智谱 AI · BigModel', en: 'Zhipu GLM', category: 'domestic', color: '#3b6cff', initials: 'ZP',
    sub: 'GLM 系列 · 通用与 Coding Plan 分离', docsUrl: 'https://docs.bigmodel.cn/', consoleUrl: 'https://open.bigmodel.cn/',
    aliases: ['智谱', 'glm', 'bigmodel', '清言'],
    entries: [
      {
        id: 'billing', name: '通用计费 API', badge: '按量计费', badgeTone: 'billing',
        baseUrl: 'https://open.bigmodel.cn/api/paas/v4', protocol: 'openai', authStyle: 'bearer', discovery: 'openai', thinkingMode: 'zhipu',
        keyPrefix: 'id.secret', note: 'BigModel 开放平台通用接口，按量计费；支持 GLM-4.5/4.6/5 等思考模型（通过 thinking.type 开关）。',
        models: ['glm-5.4', 'glm-5.3', 'glm-5.3-flash', 'glm-5.2', 'glm-5', 'glm-4.7-flash']
      },
      {
        id: 'coding', name: 'GLM Coding Plan 专属 API', badge: 'Coding Plan 订阅', badgeTone: 'plan',
        baseUrl: 'https://open.bigmodel.cn/api/coding/paas/v4', protocol: 'openai', authStyle: 'bearer', discovery: 'openai', thinkingMode: 'zhipu',
        keyPrefix: 'Coding Plan Key', note: 'GLM Coding Plan 订阅套餐专属入口，仅可使用套餐支持的模型（如 GLM-5.4 / GLM-5.3 / GLM-5.3-Flash 等）；必须使用 Coding Plan 专属 API Key。',
        warning: '若把通用 API 端点与 Coding Plan Key 混用，将无法识别套餐权益（可能报 1113 余额不足）或产生额外按量扣费；请确认 Base URL 含 /api/coding/paas/v4。',
        models: ['glm-5.4', 'glm-5.3', 'glm-5.3-flash']
      }
    ]
  },
  {
    id: 'moonshot', name: '月之暗面 Kimi', en: 'Moonshot AI / Kimi', category: 'domestic', color: '#8b5cf6', initials: 'KM',
    sub: 'Kimi 开放平台 · Kimi Code 订阅分离', docsUrl: 'https://platform.moonshot.cn/docs', consoleUrl: 'https://platform.moonshot.cn/',
    aliases: ['kimi', 'moonshot', '月之暗面'],
    entries: [
      {
        id: 'billing', name: '开放平台按量计费 API', badge: '按量计费', badgeTone: 'billing',
        baseUrl: 'https://api.moonshot.cn/v1', protocol: 'openai', authStyle: 'bearer', discovery: 'openai', thinkingMode: 'none',
        keyPrefix: 'sk-', note: 'Kimi 开放平台通用接口，按 Token 计费；适合服务端调用与批量任务。',
        models: ['kimi-k3.1-pro', 'kimi-k3.1-pro-highspeed', 'kimi-k3', 'kimi-k2.7-code', 'kimi-k2.6']
      },
      {
        id: 'coding', name: 'Kimi Code 会员订阅专属 API', badge: 'Kimi Code 订阅', badgeTone: 'plan',
        baseUrl: 'https://api.kimi.com/coding/v1', protocol: 'openai', authStyle: 'bearer', discovery: 'none', thinkingMode: 'none',
        keyPrefix: 'Kimi Code Key', note: 'Kimi Code 会员/订阅控制台签发的专属密钥与端点，与开放平台按量计费 Key 不通用；若控制台文档给出 api.kimi.ai/coding/v1，可在接口地址中直接改为该域名。',
        warning: '请勿把 Kimi 开放平台 Key 用于此入口，也不要将订阅 Key 填到开放平台入口；订阅配额在 Kimi Code 控制台查看。',
        models: ['k3.1-pro', 'k3.1-pro-highspeed', 'kimi-for-coding', 'kimi-for-coding-highspeed', 'k3', 'k3-256k']
      }
    ]
  },
  {
    id: 'volcengine', name: '火山方舟 · 豆包', en: 'Volcengine Ark', category: 'domestic', color: '#1664ff', initials: 'VK',
    sub: '字节跳动 · 在线推理与 Coding Plan 分离', docsUrl: 'https://www.volcengine.com/docs/82379', consoleUrl: 'https://console.volcengine.com/ark/',
    aliases: ['火山', '方舟', '豆包', 'ark', 'doubao', 'volcengine'],
    entries: [
      {
        id: 'billing', name: '在线推理 · 按量计费 API', badge: '按量计费', badgeTone: 'billing',
        baseUrl: 'https://ark.cn-beijing.volces.com/api/v3', protocol: 'openai', authStyle: 'bearer', discovery: 'openai', thinkingMode: 'ark',
        keyPrefix: '火山方舟 API Key', note: '火山方舟在线推理按量计费接口；模型可填模型 ID 或控制台创建的接入点 ID（ep- 开头）。',
        models: ['doubao-seed-2-1-pro-260915', 'doubao-seed-2-1-lite-260915', 'glm-5-4-261123', 'kimi-k3-1-pro-261024', 'deepseek-v4-1-flash-261017', 'deepseek-v4-pro-ga-260813']
      },
      {
        id: 'coding', name: 'Coding Plan 专属 API', badge: 'Coding Plan 订阅', badgeTone: 'plan',
        baseUrl: 'https://ark.cn-beijing.volces.com/api/coding/v3', protocol: 'openai', authStyle: 'bearer', discovery: 'none', thinkingMode: 'ark',
        keyPrefix: 'Coding Plan 专属 Key', note: '火山方舟 Coding Plan 订阅套餐专属入口（Base URL 含 /api/coding/v3），模型常用 ark-code-latest 等套餐模型。',
        warning: '与在线推理入口（/api/v3）的计费与模型配额独立，请勿混用 Base URL 与密钥；该入口不提供 /models 列表，请手动确认套餐模型 ID。',
        models: ['doubao-seed-2.1-pro', 'doubao-seed-2.1-lite', 'glm-5.4', 'kimi-k3.1-pro', 'deepseek-v4.1-flash', 'deepseek-v4-pro', 'glm-5.3', 'kimi-k3']
      }
    ]
  },
  {
    id: 'minimax', name: 'MiniMax 国内站', en: 'MiniMax China', category: 'domestic', color: '#ff4d6d', initials: 'MM',
    sub: '按量计费与 Token Plan 分离', docsUrl: 'https://platform.minimaxi.com/docs', consoleUrl: 'https://platform.minimaxi.com/',
    aliases: ['稀宇', 'minimax', '海螺'],
    entries: [
      {
        id: 'billing', name: '按量计费 API', badge: '按量计费', badgeTone: 'billing',
        baseUrl: 'https://api.minimax.cn/v1', protocol: 'openai', authStyle: 'bearer', discovery: 'openai', thinkingMode: 'none',
        keyPrefix: 'sk-api-', note: '国内站按量计费接口（当前官方主域名为 api.minimax.cn，旧域名 api.minimaxi.com 仍可路由）。使用按量计费 API Key（sk-api- 前缀），消耗账户余额。',
        models: ['MiniMax-M4', 'MiniMax-M4-Highspeed', 'MiniMax-M3.1-Flash', 'MiniMax-M3', 'MiniMax-M2.7', 'MiniMax-M2.7-highspeed']
      },
      {
        id: 'tokenplan', name: 'Token Plan / M Plan 订阅 API', badge: 'Token Plan 订阅', badgeTone: 'plan',
        baseUrl: 'https://api.minimax.cn/v1', protocol: 'openai', authStyle: 'bearer', discovery: 'openai', thinkingMode: 'none',
        keyPrefix: 'sk-cp-', note: 'Token Plan / M Plan 订阅套餐使用独立订阅密钥（sk-cp- 前缀），从控制台 Token Plan 页面获取；与按量计费密钥计费资源不同，请分别保存。',
        warning: '订阅 Key 与按量计费 Key 不通用（本应用按入口分别存储密钥，切换入口不会串用）；若订阅 Key 无可用席位或额度会调用失败。',
        models: ['MiniMax-M4', 'MiniMax-M3.1-Flash', 'MiniMax-M3.1-Flash-Preview', 'MiniMax-M3', 'MiniMax-M2.7-highspeed', 'MiniMax-M2.7', 'MiniMax-M2']
      }
    ]
  },
  {
    id: 'baidu', name: '百度智能云千帆', en: 'Baidu Qianfan / ERNIE', category: 'domestic', color: '#2b6cf6', initials: 'BD',
    sub: '文心 ERNIE 系列 · v2 兼容接口', docsUrl: 'https://cloud.baidu.com/doc/qianfan-api/', consoleUrl: 'https://console.bce.baidu.com/qianfan/',
    aliases: ['千帆', '文心', 'ernie', 'qianfan', 'baidu'],
    entries: [{
      id: 'billing', name: '千帆 v2 按量计费 API', badge: '按量计费', badgeTone: 'billing',
      baseUrl: 'https://qianfan.baidubce.com/v2', protocol: 'openai', authStyle: 'bearer', discovery: 'openai', thinkingMode: 'none',
      keyPrefix: 'bce-v3/ 或 API Key', note: '千帆 ModelBuilder v2 OpenAI 兼容接口；请在千帆控制台「API Key」中创建并使用对应密钥。',
      models: ['ernie-4.5-turbo-128k', 'ernie-4.5-21k-preview', 'ernie-x1-turbo-32k']
    }]
  },
  {
    id: 'hunyuan', name: '腾讯云混元', en: 'Tencent Hunyuan', category: 'domestic', color: '#00a4ff', initials: 'HY',
    sub: '混元大模型 · OpenAI 兼容接口', docsUrl: 'https://cloud.tencent.com/document/product/1729', consoleUrl: 'https://console.cloud.tencent.com/hunyuan',
    aliases: ['混元', 'hunyuan', '腾讯'],
    entries: [{
      id: 'billing', name: '混元按量计费 API', badge: '按量计费', badgeTone: 'billing',
      baseUrl: 'https://api.hunyuan.cloud.tencent.com/v1', protocol: 'openai', authStyle: 'bearer', discovery: 'openai', thinkingMode: 'effort',
      keyPrefix: '混元 API Key', note: '腾讯云混元 OpenAI 兼容接口；使用混元控制台创建的 API Key。',
      models: ['hunyuan-turbos-latest', 'hunyuan-t1-latest', 'hunyuan-a13b']
    }]
  },
  {
    id: 'spark', name: '科大讯飞星火', en: 'iFlytek Spark', category: 'domestic', color: '#0a84ff', initials: 'XF',
    sub: '星火认知大模型 · HTTP 兼容接口', docsUrl: 'https://www.xfyun.cn/doc/spark/', consoleUrl: 'https://console.xfyun.cn/',
    aliases: ['讯飞', '星火', 'spark', 'xfyun'],
    entries: [{
      id: 'billing', name: '星火 OpenAI 兼容 API', badge: '按量计费', badgeTone: 'billing',
      baseUrl: 'https://spark-api-open.xf-yun.com/v1', protocol: 'openai', authStyle: 'bearer', discovery: 'openai', thinkingMode: 'none',
      keyPrefix: 'APIPassword', note: '讯飞开放平台星火 HTTP 接口（OpenAI 兼容），使用控制台「APIPassword」作为密钥；不同版本模型需在控制台开通对应服务。',
      models: ['lite', 'generalv3.5', '4.0Ultra', 'x1']
    }]
  },
  {
    id: 'stepfun', name: '阶跃星辰 StepFun', en: 'StepFun', category: 'domestic', color: '#6c5ce7', initials: 'SF',
    sub: 'Step 系列多模态模型', docsUrl: 'https://platform.stepfun.com/docs', consoleUrl: 'https://platform.stepfun.com/',
    aliases: ['阶跃', 'stepfun', 'step'],
    entries: [{
      id: 'billing', name: 'StepFun 按量计费 API', badge: '按量计费', badgeTone: 'billing',
      baseUrl: 'https://api.stepfun.com/v1', protocol: 'openai', authStyle: 'bearer', discovery: 'openai', thinkingMode: 'effort',
      keyPrefix: 'sk-', note: '阶跃星辰开放平台 OpenAI 兼容接口。',
      models: ['step-5', 'step-5-preview', 'step-3.7-flash', 'step-3.5-flash', 'step-1o-turbo-vision']
    }]
  },
  {
    id: 'baichuan', name: '百川智能', en: 'Baichuan AI', category: 'domestic', color: '#ff8a3d', initials: 'BC',
    sub: 'Baichuan 系列模型', docsUrl: 'https://platform.baichuan-ai.com/docs', consoleUrl: 'https://platform.baichuan-ai.com/',
    aliases: ['百川', 'baichuan'],
    entries: [{
      id: 'billing', name: '百川开放平台 API', badge: '按量计费', badgeTone: 'billing',
      baseUrl: 'https://api.baichuan-ai.com/v1', protocol: 'openai', authStyle: 'bearer', discovery: 'openai', thinkingMode: 'none',
      keyPrefix: 'sk-', note: '百川智能开放平台 OpenAI 兼容接口。',
      models: ['Baichuan4', 'Baichuan3-Turbo', 'Baichuan3-Turbo-128k']
    }]
  },
  {
    id: 'sensenova', name: '商汤日日新', en: 'SenseTime SenseNova', category: 'domestic', color: '#e85d75', initials: 'SN',
    sub: 'SenseNova 兼容模式', docsUrl: 'https://platform.sensenova.cn/doc', consoleUrl: 'https://console.sensecore.cn/',
    aliases: ['商汤', '日日新', 'sensenova', 'sensechat'],
    entries: [{
      id: 'billing', name: '日日新兼容模式 API', badge: '按量计费', badgeTone: 'billing',
      baseUrl: 'https://api.sensenova.cn/compatible-mode/v1', protocol: 'openai', authStyle: 'bearer', discovery: 'openai', thinkingMode: 'none',
      keyPrefix: 'Access Key / API Key', note: '商汤日日新兼容模式接口；若使用 AK/SK 鉴权，请在控制台获取对应的 API Key 形式密钥。',
      models: ['SenseChat-5', 'SenseNova-V6-Pro', 'SenseNova-V6-Turbo']
    }]
  },
  {
    id: 'lingyi', name: '零一万物', en: '01.AI / Yi', category: 'domestic', color: '#22c55e', initials: '01',
    sub: 'Yi 系列大模型', docsUrl: 'https://platform.lingyiwanwu.com/docs', consoleUrl: 'https://platform.lingyiwanwu.com/',
    aliases: ['零一', 'yi', 'lingyi', '01ai'],
    entries: [{
      id: 'billing', name: '零一万物按量计费 API', badge: '按量计费', badgeTone: 'billing',
      baseUrl: 'https://api.lingyiwanwu.com/v1', protocol: 'openai', authStyle: 'bearer', discovery: 'openai', thinkingMode: 'none',
      keyPrefix: 'API Key', note: '零一万物开放平台 OpenAI 兼容接口。',
      models: ['yi-lightning', 'yi-large', 'yi-vision']
    }]
  },
  // ===== 国际厂商 =====
  {
    id: 'openai', name: 'OpenAI', en: 'OpenAI', category: 'international', color: '#10a37f', initials: 'OA',
    sub: 'GPT 与 o 系列推理模型', docsUrl: 'https://platform.openai.com/docs', consoleUrl: 'https://platform.openai.com/api-keys',
    aliases: ['gpt', 'chatgpt', 'o1', 'o3', 'gpt-5'],
    entries: [{
      id: 'billing', name: '官方 API（按量计费）', badge: '按量计费', badgeTone: 'billing',
      baseUrl: 'https://api.openai.com/v1', protocol: 'openai', authStyle: 'bearer', discovery: 'openai', thinkingMode: 'effort',
      keyPrefix: 'sk-', note: 'OpenAI 官方 API；GPT-5 / o 系列推理模型通过 reasoning_effort 设置思考等级，非推理模型会忽略该参数。',
      models: ['gpt-6.3-astra', 'gpt-6.2-sol', 'gpt-6.1-terra', 'gpt-6-luna', 'gpt-5.4-pro', 'gpt-5.4-mini', 'gpt-5.2', 'gpt-4.1']
    }]
  },
  {
    id: 'anthropic', name: 'Anthropic Claude', en: 'Anthropic', category: 'international', color: '#d97757', initials: 'AN',
    sub: 'Claude 系列 · Messages 原生协议', docsUrl: 'https://docs.anthropic.com/', consoleUrl: 'https://console.anthropic.com/',
    aliases: ['claude', 'anthropic'],
    entries: [{
      id: 'billing', name: 'Claude 官方 API（原生协议）', badge: '按量计费', badgeTone: 'billing',
      baseUrl: 'https://api.anthropic.com/v1', protocol: 'anthropic', authStyle: 'x-api-key', discovery: 'anthropic', thinkingMode: 'anthropic',
      keyPrefix: 'sk-ant-', note: 'Anthropic 原生 Messages API（非 OpenAI 兼容）：思考等级映射为 thinking.budget_tokens（关闭/低/中/高/最高），并自动满足 max_tokens > budget 约束。',
      models: ['claude-opus-5-5', 'claude-sonnet-5-5', 'claude-fable-5-2', 'claude-haiku-5-5', 'claude-opus-4-8', 'claude-sonnet-5']
    }]
  },
  {
    id: 'gemini', name: 'Google Gemini', en: 'Google AI Studio / Gemini', category: 'international', color: '#4285f4', initials: 'GM',
    sub: 'Gemini 系列 · OpenAI 兼容 + 原生模型发现', docsUrl: 'https://ai.google.dev/gemini-api/docs', consoleUrl: 'https://aistudio.google.com/apikey',
    aliases: ['谷歌', 'gemini', 'google', 'gemma'],
    entries: [{
      id: 'billing', name: 'Gemini API（AI Studio Key）', badge: '按量计费', badgeTone: 'billing',
      baseUrl: 'https://generativelanguage.googleapis.com/v1beta/openai', protocol: 'openai', authStyle: 'bearer', discovery: 'gemini', thinkingMode: 'effort',
      modelsUrl: 'https://generativelanguage.googleapis.com/v1beta/models',
      keyPrefix: 'AIza', note: '通过 Gemini 官方 OpenAI 兼容层调用；模型列表通过原生 v1beta/models 接口动态获取，并带官方上下文长度（inputTokenLimit）。',
      models: ['gemini-4-neon', 'gemini-4-hydrogen', 'gemini-4-carbon', 'gemini-4-argon', 'gemini-3.8-flash', 'gemini-flash-latest', 'gemini-2.5-pro']
    }]
  },
  {
    id: 'azure', name: 'Azure OpenAI', en: 'Microsoft Azure OpenAI', category: 'international', color: '#0078d4', initials: 'AZ',
    sub: '企业资源部署 · api-key 鉴权', docsUrl: 'https://learn.microsoft.com/azure/ai-foundry/openai/', consoleUrl: 'https://portal.azure.com/',
    aliases: ['azure', '微软', 'microsoft'],
    entries: [{
      id: 'billing', name: 'Azure 资源部署端点', badge: '按量计费', badgeTone: 'billing',
      baseUrl: 'https://your-resource.openai.azure.com/openai/v1', protocol: 'openai', authStyle: 'api-key', discovery: 'none', thinkingMode: 'effort',
      keyPrefix: 'Azure api-key', note: '把接口地址中的 your-resource 替换为你的 Azure OpenAI 资源名；模型填写部署名称（deployment name），鉴权使用 Azure 门户中的 API Key（api-key 请求头）。',
      warning: 'Azure 使用资源级部署名而非 OpenAI 官方模型名，且不提供 /models 列表；请在下方手动输入部署名称。',
      models: []
    }]
  },
  {
    id: 'xai', name: 'xAI Grok', en: 'xAI', category: 'international', color: '#94a3b8', initials: 'XA',
    sub: 'Grok 系列模型', docsUrl: 'https://docs.x.ai/', consoleUrl: 'https://console.x.ai/',
    aliases: ['grok', 'xai'],
    entries: [{
      id: 'billing', name: 'xAI 官方 API', badge: '按量计费', badgeTone: 'billing',
      baseUrl: 'https://api.x.ai/v1', protocol: 'openai', authStyle: 'bearer', discovery: 'openai', thinkingMode: 'effort',
      keyPrefix: 'xai-', note: 'xAI 官方 OpenAI 兼容接口；Grok 推理模型支持 reasoning_effort。',
      models: ['grok-4.7', 'grok-4.6', 'grok-4.5', 'grok-4.3', 'grok-4.20-0309-reasoning']
    }]
  },
  {
    id: 'mistral', name: 'Mistral AI', en: 'Mistral AI', category: 'international', color: '#ff7000', initials: 'MI',
    sub: 'Mistral / Magistral 系列', docsUrl: 'https://docs.mistral.ai/', consoleUrl: 'https://console.mistral.ai/',
    aliases: ['mistral', 'magistral'],
    entries: [{
      id: 'billing', name: 'Mistral 官方 API', badge: '按量计费', badgeTone: 'billing',
      baseUrl: 'https://api.mistral.ai/v1', protocol: 'openai', authStyle: 'bearer', discovery: 'openai', thinkingMode: 'effort',
      keyPrefix: 'API Key', note: 'Mistral 官方 OpenAI 兼容接口；Magistral 等推理模型支持思考等级参数。',
      models: ['mistral-large-latest', 'mistral-large-4', 'mistral-medium-latest', 'magistral-medium-latest', 'mistral-small-latest']
    }]
  },
  {
    id: 'cohere', name: 'Cohere', en: 'Cohere', category: 'international', color: '#39594d', initials: 'CO',
    sub: 'Command 系列 · 兼容接口', docsUrl: 'https://docs.cohere.com/', consoleUrl: 'https://dashboard.cohere.com/api-keys',
    aliases: ['command', 'cohere'],
    entries: [{
      id: 'billing', name: 'Cohere 兼容 API', badge: '按量计费', badgeTone: 'billing',
      baseUrl: 'https://api.cohere.ai/compatibility/v1', protocol: 'openai', authStyle: 'bearer', discovery: 'openai', thinkingMode: 'effort',
      keyPrefix: 'API Key', note: 'Cohere Compatibility API（OpenAI 兼容层）。',
      models: ['command-a-plus-05-2026', 'north-mini-code-1.0', 'command-a-03-2025', 'command-r-08-2024']
    }]
  },
  {
    id: 'perplexity', name: 'Perplexity', en: 'Perplexity', category: 'international', color: '#20b8cd', initials: 'PX',
    sub: 'Sonar 联网检索模型', docsUrl: 'https://docs.perplexity.ai/', consoleUrl: 'https://www.perplexity.ai/settings/api',
    aliases: ['sonar', 'pplx'],
    entries: [{
      id: 'billing', name: 'Sonar API（按量计费）', badge: '按量计费', badgeTone: 'billing',
      baseUrl: 'https://api.perplexity.ai', protocol: 'openai', authStyle: 'bearer', discovery: 'none', thinkingMode: 'none',
      keyPrefix: 'pplx-', note: 'Perplexity Sonar API（路径为 /chat/completions，无版本前缀）；不支持 /models 列表，请使用内置参考或手动输入。',
      models: ['sonar-deep-research', 'sonar-pro', 'sonar', 'sonar-reasoning-pro']
    }]
  },
  {
    id: 'zai', name: 'Z.ai 智谱国际', en: 'Z.ai', category: 'international', color: '#4f6ef7', initials: 'ZA',
    sub: 'GLM 国际站 · 通用与 Coding Plan 分离', docsUrl: 'https://docs.z.ai/', consoleUrl: 'https://z.ai/manage-apikey/apikey-list',
    aliases: ['z.ai', 'zai', 'glm国际'],
    entries: [
      {
        id: 'billing', name: '国际站通用计费 API', badge: '按量计费', badgeTone: 'billing',
        baseUrl: 'https://api.z.ai/api/paas/v4', protocol: 'openai', authStyle: 'bearer', discovery: 'openai', thinkingMode: 'zhipu',
        keyPrefix: 'API Key', note: 'Z.ai 国际站通用接口（api.z.ai/api/paas/v4）；国内 BigModel Key 与国际站 Key 不通用。',
        models: ['glm-5.4', 'glm-5.3', 'glm-5.2', 'glm-4.7-flash']
      },
      {
        id: 'coding', name: 'GLM Coding Plan 专属 API', badge: 'Coding Plan 订阅', badgeTone: 'plan',
        baseUrl: 'https://api.z.ai/api/coding/paas/v4', protocol: 'openai', authStyle: 'bearer', discovery: 'openai', thinkingMode: 'zhipu',
        keyPrefix: 'Coding Plan Key', note: 'Z.ai GLM Coding Plan 专属端点（/api/coding/paas/v4），仅套餐内模型可用；请使用 Coding Plan 订阅 Key。',
        warning: '通用端点与 Coding Plan 端点混用会导致无法识别套餐（1113 Insufficient Balance）或按量扣费。',
        models: ['glm-5.4', 'glm-5.3', 'glm-5.3-flash']
      }
    ]
  },
  // ===== 聚合与云托管 =====
  {
    id: 'openrouter', name: 'OpenRouter', en: 'OpenRouter', category: 'aggregator', color: '#6366f1', initials: 'OR',
    sub: '多厂商模型聚合 · 实时能力元数据', docsUrl: 'https://openrouter.ai/docs', consoleUrl: 'https://openrouter.ai/keys',
    aliases: ['or', 'router', '聚合'],
    entries: [{
      id: 'billing', name: 'OpenRouter 统一 API', badge: '按量计费', badgeTone: 'billing',
      baseUrl: 'https://openrouter.ai/api/v1', protocol: 'openai', authStyle: 'bearer', discovery: 'openai', thinkingMode: 'openrouter',
      keyPrefix: 'sk-or-', note: '聚合数百个模型；模型列表接口会返回官方上下文长度、最大输出与推理参数支持（supported_parameters），思考等级映射为 reasoning.effort。',
      models: ['openai/gpt-6.3-astra', 'deepseek/deepseek-v4.1-flash-1214', 'anthropic/claude-sonnet-5.5', 'google/gemini-4-neon', 'qwen/qwen4-35b-a3b', 'minimax/minimax-m4', 'meta/muse-ember-1.1:free', 'openrouter/free']
    }]
  },
  {
    id: 'siliconflow', name: '硅基流动', en: 'SiliconFlow', category: 'aggregator', color: '#7c3aed', initials: 'SF',
    sub: 'SiliconFlow · 国内模型聚合', docsUrl: 'https://docs.siliconflow.cn/', consoleUrl: 'https://cloud.siliconflow.cn/account/ak',
    aliases: ['硅基', 'siliconflow', 'sf'],
    entries: [{
      id: 'billing', name: '硅基流动按量计费 API', badge: '按量计费', badgeTone: 'billing',
      baseUrl: 'https://api.siliconflow.cn/v1', protocol: 'openai', authStyle: 'bearer', discovery: 'openai', thinkingMode: 'effort',
      keyPrefix: 'sk-', note: '硅基流动 OpenAI 兼容接口，聚合 DeepSeek / Qwen / GLM 等开源模型。',
      models: ['deepseek-ai/DeepSeek-V4.1-Flash', 'deepseek-ai/DeepSeek-V4-Pro', 'zai-org/GLM-5.3', 'zai-org/GLM-5.3-Flash', 'Qwen/Qwen3.8-27B', 'moonshotai/Kimi-K2.7-Code']
    }]
  },
  {
    id: 'groq', name: 'Groq', en: 'Groq Cloud', category: 'aggregator', color: '#f55036', initials: 'GQ',
    sub: '高速推理云 · 开源模型', docsUrl: 'https://console.groq.com/docs', consoleUrl: 'https://console.groq.com/keys',
    aliases: ['groq', 'lpU'],
    entries: [{
      id: 'billing', name: 'Groq Cloud API', badge: '按量计费', badgeTone: 'billing',
      baseUrl: 'https://api.groq.com/openai/v1', protocol: 'openai', authStyle: 'bearer', discovery: 'openai', thinkingMode: 'effort',
      keyPrefix: 'gsk_', note: 'Groq Cloud OpenAI 兼容接口，主打低延迟推理。',
      models: ['openai/gpt-oss-120b', 'openai/gpt-oss-20b', 'qwen/qwen3.8-27b', 'llama-3.3-70b-versatile', 'llama-3.1-8b-instant']
    }]
  },
  {
    id: 'together', name: 'Together AI', en: 'Together AI', category: 'aggregator', color: '#0ea5e9', initials: 'TG',
    sub: '开源模型托管与推理', docsUrl: 'https://docs.together.ai/', consoleUrl: 'https://api.together.ai/settings/api-keys',
    aliases: ['together'],
    entries: [{
      id: 'billing', name: 'Together API', badge: '按量计费', badgeTone: 'billing',
      baseUrl: 'https://api.together.xyz/v1', protocol: 'openai', authStyle: 'bearer', discovery: 'openai', thinkingMode: 'effort',
      keyPrefix: 'API Key', note: 'Together AI OpenAI 兼容接口。',
      models: ['moonshotai/Kimi-K3.1-Pro', 'deepseek-ai/DeepSeek-V4.1-Flash-1017', 'MiniMaxAI/MiniMax-M3.1-Flash', 'stepfun-ai/Step-5', 'tencent/Hy4', 'thinkingmachines/Inkling-2-Small']
    }]
  },
  {
    id: 'fireworks', name: 'Fireworks AI', en: 'Fireworks AI', category: 'aggregator', color: '#ef4444', initials: 'FW',
    sub: '高性能模型推理平台', docsUrl: 'https://docs.fireworks.ai/', consoleUrl: 'https://fireworks.ai/account/api-keys',
    aliases: ['fireworks'],
    entries: [{
      id: 'billing', name: 'Fireworks 推理 API', badge: '按量计费', badgeTone: 'billing',
      baseUrl: 'https://api.fireworks.ai/inference/v1', protocol: 'openai', authStyle: 'bearer', discovery: 'openai', thinkingMode: 'effort',
      keyPrefix: 'fw_', note: 'Fireworks AI 推理 API（OpenAI 兼容）。',
      models: ['accounts/fireworks/models/deepseek-v4p1-flash-1214', 'accounts/fireworks/models/qwen4-max', 'accounts/fireworks/models/hy4-flash', 'accounts/fireworks/routers/deepseek-v4p1-flash-1214-us']
    }]
  },
  {
    id: 'opencode', name: 'OpenCode', en: 'OpenCode (Zen / Models)', category: 'aggregator', color: '#f97316', initials: 'OC',
    sub: 'OpenCode 模型网关 · Chat / Messages 协议双入口', docsUrl: 'https://opencode.ai/v2/docs/console/models/', consoleUrl: 'https://opencode.ai/auth',
    aliases: ['open code', 'opencode', 'zen', 'opencode zen', 'opencode models', 'oc'],
    entries: [
      {
        id: 'chat', name: 'OpenCode 模型 · Chat Completions 入口', badge: '按量计费', badgeTone: 'billing',
        baseUrl: 'https://opencode.ai/inference/openai/v1', protocol: 'openai', authStyle: 'bearer', discovery: 'openai', thinkingMode: 'effort',
        modelsUrl: 'https://opencode.ai/inference/v1/models',
        keyPrefix: 'oc_sk_',
        note: 'Chat Completions 入口（/inference/openai/v1）：全部文本模型可用（Claude / GPT / Gemini / GLM / Kimi / 免费模型等，Console 自动转换协议）；oc_sk_ Key + Bearer，请求自动携带 x-opencode-session 与自定义 User-Agent。',
        warning: '两入口共用同一 OpenCode Key，仅请求 / 响应协议不同：通用聊天与归纳选本入口，需要 Anthropic Messages 格式的客户端选 Anthropic 入口；网关要求 x-opencode-session（本应用已自动携带）。',
        freeModels: OPENCODE_FREE_IDS,
        models: OPENCODE_MODEL_IDS
      },
      {
        id: 'anthropic', name: 'OpenCode 模型 · Anthropic 协议入口', badge: '按量计费', badgeTone: 'billing',
        baseUrl: 'https://opencode.ai/inference/anthropic/v1', protocol: 'anthropic', authStyle: 'bearer', discovery: 'openai', thinkingMode: 'anthropic',
        modelsUrl: 'https://opencode.ai/inference/v1/models',
        keyPrefix: 'oc_sk_',
        note: 'Anthropic Messages 入口（/inference/anthropic/v1）：全部文本模型可用（Claude / GPT / Gemini / Qwen / 免费模型等）；仍用 Authorization: Bearer oc_sk_（非 x-api-key），思考等级映射 thinking.budget_tokens。',
        warning: 'Console 将其他协议模型转换到 Messages 格式；两入口共用同一 OpenCode Key，密钥按入口独立保存，请求自动携带 x-opencode-session。',
        freeModels: OPENCODE_FREE_IDS,
        models: OPENCODE_MODEL_IDS
      }
    ]
  },
  {
    id: 'opencode-go', name: 'OpenCode Go', en: 'OpenCode Go', category: 'aggregator', color: '#22c55e', initials: 'GO',
    sub: 'OpenCode Go 订阅 · 模型网关', docsUrl: 'https://opencode.ai/v2/docs/console/go/', consoleUrl: 'https://opencode.ai/auth',
    aliases: ['opencode go', 'opencode-go', 'oc go', 'go 订阅', 'opencode go 订阅'],
    entries: [
      {
        id: 'chat', name: 'OpenCode Go · Chat Completions 入口', badge: 'Go 订阅', badgeTone: 'plan',
        baseUrl: 'https://opencode.ai/inference/go/openai/v1', protocol: 'openai', authStyle: 'bearer', discovery: 'openai', thinkingMode: 'effort',
        modelsUrl: 'https://opencode.ai/inference/go/v1/models',
        keyPrefix: 'oc_sk_',
        note: 'OpenCode Go 订阅的 Chat Completions 入口（/inference/go/openai/v1）：全部 Go 文本模型（DeepSeek / GLM / Kimi / MiniMax / GPT / Claude / Gemini / 免费模型等，Console 自动转换协议）；需 Go 订阅，oc_sk_ Key + Bearer。',
        warning: 'Go 订阅与按量额度可能分离，无权限时返回 401/403；网关要求 x-opencode-session 与自定义 User-Agent（本应用自动生成并持久化会话 ID，已自动携带）。',
        freeModels: OPENCODE_GO_FREE_IDS,
        models: OPENCODE_GO_MODEL_IDS
      },
      {
        id: 'anthropic', name: 'OpenCode Go · Anthropic 协议入口', badge: 'Go 订阅', badgeTone: 'plan',
        baseUrl: 'https://opencode.ai/inference/go/anthropic/v1', protocol: 'anthropic', authStyle: 'bearer', discovery: 'openai', thinkingMode: 'anthropic',
        modelsUrl: 'https://opencode.ai/inference/go/v1/models',
        keyPrefix: 'oc_sk_',
        note: 'OpenCode Go 的 Anthropic Messages 入口（/inference/go/anthropic/v1）：全部 Go 文本模型（Claude / Qwen / MiniMax / GPT / Gemini / 免费模型等）；oc_sk_ Key + Bearer，思考等级映射 thinking.budget_tokens。',
        warning: 'Go 订阅与按量额度可能分离，无权限时返回 401/403；请求自动携带 x-opencode-session 与自定义 User-Agent；两入口共用同一 OpenCode Key。',
        freeModels: OPENCODE_GO_FREE_IDS,
        models: OPENCODE_GO_MODEL_IDS
      }
    ]
  },
  // ===== 本地与自定义 =====
  {
    id: 'ollama', name: 'Ollama 本地', en: 'Ollama', category: 'local', color: '#94a3b8', initials: 'OL',
    sub: '本机运行开源模型 · 无需密钥', docsUrl: 'https://docs.ollama.com/', consoleUrl: 'https://ollama.com/',
    aliases: ['ollama', '本地'],
    entries: [{
      id: 'local', name: '本机 Ollama 服务', badge: '本地部署', badgeTone: 'local',
      baseUrl: 'http://127.0.0.1:11434/v1', protocol: 'openai', authStyle: 'bearer', discovery: 'openai', thinkingMode: 'effort', requiresKey: false,
      keyPrefix: '无需密钥', note: '连接本机 Ollama（默认端口 11434）；模型列表直接读取本地已拉取的模型，无需填写 API Key。',
      models: ['llama3.2', 'qwen2.5', 'deepseek-r1']
    }]
  },
  {
    id: 'lmstudio', name: 'LM Studio 本地', en: 'LM Studio', category: 'local', color: '#a78bfa', initials: 'LM',
    sub: '本机 GGUF 模型服务', docsUrl: 'https://lmstudio.ai/docs', consoleUrl: 'https://lmstudio.ai/',
    aliases: ['lmstudio', '本地'],
    entries: [{
      id: 'local', name: '本机 LM Studio 服务', badge: '本地部署', badgeTone: 'local',
      baseUrl: 'http://127.0.0.1:1234/v1', protocol: 'openai', authStyle: 'bearer', discovery: 'openai', thinkingMode: 'effort', requiresKey: false,
      keyPrefix: '无需密钥', note: '连接本机 LM Studio 本地服务（默认端口 1234），需在 LM Studio 中开启 Local Server。',
      models: []
    }]
  },
  {
    id: 'vllm', name: 'vLLM 自托管', en: 'vLLM', category: 'local', color: '#64748b', initials: 'VL',
    sub: '自建推理服务 · OpenAI 兼容', docsUrl: 'https://docs.vllm.ai/', consoleUrl: 'https://docs.vllm.ai/',
    aliases: ['vllm', '自托管'],
    entries: [{
      id: 'local', name: '自建 vLLM 服务', badge: '自托管', badgeTone: 'local',
      baseUrl: 'http://127.0.0.1:8000/v1', protocol: 'openai', authStyle: 'bearer', discovery: 'openai', thinkingMode: 'effort', requiresKey: false,
      keyPrefix: '按部署配置', note: '连接自建 vLLM OpenAI 兼容服务（默认端口 8000）；若服务端启用 --api-key 请填写对应密钥。',
      models: []
    }]
  },
  {
    id: 'custom', name: '自定义兼容服务', en: 'Custom OpenAI-Compatible', category: 'local', color: '#5b9dff', initials: '＋',
    sub: '任意 OpenAI 兼容接口 / 中转网关', docsUrl: '', consoleUrl: '',
    aliases: ['自定义', 'custom', '中转', 'proxy', 'oneapi', 'newapi'],
    entries: [{
      id: 'default', name: '自定义 OpenAI 兼容入口', badge: '自定义', badgeTone: 'custom',
      baseUrl: 'https://api.example.com/v1', protocol: 'openai', authStyle: 'bearer', discovery: 'openai', thinkingMode: 'effort',
      keyPrefix: '按服务要求', note: '适用于第三方中转、One API / New API 网关或企业内部网关；请填写完整 Base URL（通常以 /v1 结尾），并手动输入模型 ID。',
      models: []
    }]
  }
];

// ---------- 基础查询 ----------
function getProvider(id) { return PROVIDERS.find(p => p.id === id) || null; }
function getEntry(providerId, entryId) {
  const p = getProvider(providerId); if (!p) return null;
  return p.entries.find(e => e.id === entryId) || p.entries[0] || null;
}
function resolveEntryMeta(providerId, entryId) {
  const p = getProvider(providerId); if (!p) return null;
  const e = p.entries.find(x => x.id === entryId) || p.entries[0];
  if (!e) return null;
  return {
    providerId: p.id, entryId: e.id, baseUrl: e.baseUrl, protocol: e.protocol || 'openai', authStyle: e.authStyle || 'bearer',
    thinkingMode: e.thinkingMode || 'none', discovery: e.discovery || 'openai', requiresKey: e.requiresKey !== false,
    modelsUrl: e.modelsUrl || null, keyPrefix: e.keyPrefix || '', name: e.name, badge: e.badge
  };
}
function normalizeUrlLoose(u) {
  return String(u || '').trim().replace(/\/+$/, '').replace(/\/chat\/completions$/i, '').toLowerCase();
}
function inferEntry(baseUrl) {
  const b = normalizeUrlLoose(baseUrl);
  if (b) {
    for (const p of PROVIDERS) {
      for (const e of p.entries) {
        if (e.baseUrl && normalizeUrlLoose(e.baseUrl) === b) {
          return { providerId: p.id, entryId: e.id, protocol: e.protocol || 'openai', authStyle: e.authStyle || 'bearer', thinkingMode: e.thinkingMode || 'none' };
        }
      }
    }
    // 同域不同路径：按主机名+路径前缀做一次宽松匹配
    for (const p of PROVIDERS) {
      for (const e of p.entries) {
        if (e.baseUrl && b.startsWith(normalizeUrlLoose(e.baseUrl))) {
          return { providerId: p.id, entryId: e.id, protocol: e.protocol || 'openai', authStyle: e.authStyle || 'bearer', thinkingMode: e.thinkingMode || 'none' };
        }
      }
    }
  }
  return { providerId: 'custom', entryId: 'default', protocol: 'openai', authStyle: 'bearer', thinkingMode: 'effort' };
}
function publicCatalog() {
  return {
    levels: LEVELS.map(id => ({ id, label: LEVEL_LABELS[id] })),
    categories: CATEGORIES,
    providers: PROVIDERS.map(p => ({
      id: p.id, name: p.name, en: p.en, category: p.category, color: p.color, initials: p.initials, sub: p.sub,
      docsUrl: p.docsUrl || '', consoleUrl: p.consoleUrl || '', aliases: p.aliases || [],
      entries: p.entries.map(e => ({
        id: e.id, name: e.name, badge: e.badge, badgeTone: e.badgeTone || 'billing', baseUrl: e.baseUrl || '',
        protocol: e.protocol || 'openai', authStyle: e.authStyle || 'bearer', discovery: e.discovery || 'openai',
        thinkingMode: e.thinkingMode || 'none', requiresKey: e.requiresKey !== false, keyPrefix: e.keyPrefix || '',
        note: e.note || '', warning: e.warning || '', docsUrl: e.docsUrl || p.docsUrl || '', consoleUrl: e.consoleUrl || p.consoleUrl || '',
        models: (e.models || []).slice()
      }))
    }))
  };
}

// ---------- 模型能力推断与补全 ----------
function numOrNull(v) { const n = Number(v); return Number.isFinite(n) && n > 0 ? Math.round(n) : null; }

function coreId(modelId) {
  const id = String(modelId || '').toLowerCase();
  return id.includes('/') ? id.split('/').pop() : id;
}

function inferContextWindow(modelId) {
  const raw = String(modelId || '').toLowerCase();
  const km = raw.match(/(?:^|[-_/])(\d{2,4})k(?:\b|[-_])/);
  if (km) return Number(km[1]) * 1000;
  const id = coreId(raw);
  /** @type {[RegExp, number][]} */
  const rules = [
    [/gpt-4\.1/, 1047576], [/gpt-4o/, 128000], [/gpt-4-turbo/, 128000], [/gpt-5/, 400000], [/^(o1|o3|o4)(-|$)/, 200000],
    [/claude/, 200000], [/gemini-(2\.5|3|4)/, 1048576], [/gemini-1\.5/, 1048576],
    [/deepseek-(chat|reasoner|v3|r1)/, 128000], [/deepseek-v4/, 256000],
    [/^qwen-long/, 10000000], [/qwen3/, 131072], [/^qwen-(max|plus|turbo)/, 131072],
    [/glm-(4\.6|5)/, 204800], [/glm-4\.5/, 131072],
    [/kimi-(k2|k3|for-coding)/, 262144], [/moonshot-v1-128k/, 128000],
    [/doubao/, 262144], [/grok-4/, 256000], [/grok-3/, 131072],
    [/minimax-m3/, 512000], [/minimax-m2/, 204800],
    [/command-a/, 256000], [/command-r/, 128000], [/mistral-large/, 131072], [/magistral/, 131072],
    [/sonar/, 127000], [/llama-3\.3/, 131072], [/llama-3\.1/, 131072], [/llama-4/, 1048576],
    [/yi-lightning/, 16384]
  ];
  for (const [re, v] of rules) if (re.test(id)) return v;
  return null;
}

function inferMaxOutput(providerId, modelId) {
  const id = coreId(modelId);
  if (/gpt-4o/.test(id)) return 16384;
  if (/gpt-4\.1/.test(id)) return 32768;
  if (/gpt-5/.test(id)) return 128000;
  if (/^(o1|o3|o4)/.test(id)) return 100000;
  if (/claude/.test(id)) return 64000;
  if (/gemini-(2\.5|3)/.test(id)) return 65536;
  if (/deepseek-(chat|reasoner)/.test(id)) return 65536;
  if (/qwen3/.test(id)) return 32768;
  if (/glm-(4\.6|5)/.test(id)) return 131072;
  if (/kimi-(k2|k3)/.test(id)) return 32768;
  return null;
}

function mkThinking(supported, opts = {}) {
  const isOn = supported === true;
  return {
    supported: supported,
    fixed: !!opts.fixed,
    levels: opts.levels || (isOn ? ['off', 'low', 'medium', 'high'] : ['off']),
    defaultLevel: opts.defaultLevel || (isOn ? 'medium' : 'off'),
    levelLabels: opts.levelLabels || null,
    note: opts.note || ''
  };
}

/** 推理家族判定（providers 与 llm 共用）：o1/o3/o4/o5 与 gpt-5 / gpt-6 系列，容忍 openrouter 风格前缀 */
function isReasoningModel(model) {
  const id = String(model || '').trim().toLowerCase().replace(/^[a-z0-9._-]+\//, '');
  return /^o\d(-|$)/.test(id) || /^gpt-[56]([.-]|$)/.test(id);
}
function inferThinking(providerId, entry, modelId, raw) {
  const id = coreId(modelId);
  const mode = (entry && entry.thinkingMode) || 'none';
  const rawSupports = raw && raw.supportsThinking;
  const hasParams = raw && Array.isArray(raw.supportedParameters);
  const paramReasoning = hasParams && raw.supportedParameters.some(x => /reason|thinking/i.test(String(x)));
  const genericEffort = mkThinking(true, { levels: ['off', 'low', 'medium', 'high'], defaultLevel: 'medium', note: '未识别具体能力：选择后将按 OpenAI 兼容 reasoning_effort 传递，若接口报错请设为关闭' });
  const unknown = mkThinking(null, { levels: ['off', 'low', 'medium', 'high'], defaultLevel: 'off', note: '未识别该模型思考能力；可尝试选择等级（将按协议传递），若报错请设为关闭' });
  const noSupport = (note) => mkThinking(false, { note: note || '该模型不支持思考等级设置' });
  // 模型目录（或厂商实时元数据）给出的推理能力：作为厂商专属规则无法判定时的依据
  const catReason = raw && typeof raw.reasoning === 'boolean' ? raw.reasoning : null;

  if (providerId === 'openrouter' && hasParams) {
    if (paramReasoning) return mkThinking(true, { levels: ['off', 'low', 'medium', 'high'], defaultLevel: 'medium', note: '该模型在 OpenRouter 标注支持推理参数（reasoning.effort）' });
    return noSupport('该模型在 OpenRouter 的 supported_parameters 中未包含 reasoning');
  }
  if (providerId === 'openrouter') {
    if (catReason === true) return mkThinking(true, { levels: ['off', 'low', 'medium', 'high'], defaultLevel: 'medium', note: '模型目录标注该模型支持推理（reasoning.effort）' });
    if (catReason === false) return noSupport('该模型在 OpenRouter 的模型目录中未标注推理能力');
  }
  if (providerId === 'opencode' || providerId === 'opencode-go') {
    if (rawSupports === false) return noSupport('该模型在 OpenCode 模型目录中未标注推理能力');
    if (mode === 'anthropic') {
      return mkThinking(true, { levels: ['off', 'low', 'medium', 'high', 'max'], defaultLevel: 'medium', note: 'OpenCode Anthropic Messages 协议：思考等级映射为 thinking.budget_tokens（关闭时走普通对话）' });
    }
    return mkThinking(true, {
      levels: ['off', 'low', 'medium', 'high'], defaultLevel: 'medium',
      note: rawSupports === true ? 'OpenCode 网关标注该模型支持推理：按 reasoning_effort 传递思考等级，若接口拒绝会自动降级重试' : 'OpenCode 网关模型：按入口协议以 reasoning_effort 传递思考等级，若模型不支持会自动关闭重试'
    });
  }
  if (rawSupports === true) return genericEffort;
  if (rawSupports === false) return noSupport();

  if (providerId === 'openai' || providerId === 'azure') {
    if (isReasoningModel(id)) {
      if (catReason === false) return noSupport('模型目录标注该模型为非推理模型，无需设置思考等级');
      return mkThinking(true, { levels: ['minimal', 'low', 'medium', 'high'], defaultLevel: 'medium', note: 'OpenAI 推理模型：通过 reasoning_effort 控制（并自动省略 temperature / 使用 max_completion_tokens）' });
    }
    if (/^(gpt-4|chatgpt)/.test(id)) return noSupport('GPT-4 / 4o 系列为非推理模型，不支持思考等级');
    if (catReason === true) return mkThinking(true, { levels: ['minimal', 'low', 'medium', 'high'], defaultLevel: 'medium', note: 'OpenAI 推理模型：通过 reasoning_effort 控制（并自动省略 temperature / 使用 max_completion_tokens）' });
    if (catReason === false) return noSupport('该模型在官方模型目录中标注为非推理模型');
    return unknown;
  }
  if (providerId === 'anthropic') {
    if (/^claude/.test(id)) {
      return mkThinking(true, { levels: ['off', 'low', 'medium', 'high', 'max'], defaultLevel: 'medium', note: 'Anthropic 原生 Messages API：映射为 thinking.budget_tokens（低 2K / 中 4K / 高 8K / 最高 16K），关闭时走普通对话' });
    }
    if (catReason === false) return noSupport('该模型在 Anthropic 模型目录中标注为非推理模型');
    return unknown;
  }
  if (providerId === 'gemini') {
    if (/^gemini-(2\.5|3|4|5)/.test(id) || /^gemini-(flash|pro|flash-lite)(-latest)?$/.test(id) || catReason === true) {
      return mkThinking(true, { levels: ['off', 'low', 'medium', 'high'], defaultLevel: 'medium', note: 'Gemini 思考模型：通过 reasoning_effort 映射思考预算（Flash 可关闭，Pro 关闭可能仍会思考）' });
    }
    if (/^gemini-1\.5/.test(id)) return noSupport('Gemini 1.5 不支持思考等级');
    if (catReason === false) return noSupport('该模型在 Gemini 模型目录中标注为非思考模型');
    return unknown;
  }
  if (providerId === 'deepseek') {
    if (/reasoner|r1/.test(id)) return mkThinking(true, { fixed: true, levels: [], defaultLevel: 'medium', note: 'DeepSeek 思考模型固定为思考模式（由模型 ID 决定），无需额外参数' });
    if (/^deepseek-chat/.test(id)) return noSupport('deepseek-chat 为非思考模式；需要思考请选择 deepseek-reasoner 或 deepseek-v4 系列');
    if (catReason === true) return mkThinking(true, { levels: ['off', 'low', 'high', 'max'], defaultLevel: 'high', note: 'DeepSeek V4 系列：支持思考等级（reasoning_effort 低 / 高 / 最高；关闭时不传递思考参数）' });
    if (catReason === false) return noSupport('该模型在 DeepSeek 模型目录中标注为非思考模型');
    return unknown;
  }
  if (providerId === 'dashscope') {
    if (/qwen(3|4)|qwq|qwen-3/.test(id)) return mkThinking(true, { levels: ['off', 'low', 'medium', 'high'], defaultLevel: 'medium', note: '通义千问思考模型：通过 enable_thinking / thinking_budget 控制（仅 Qwen 模型生效）' });
    if (/^qwen/.test(id)) return noSupport('该通义千问模型为非思考模型（如 qwen-max/plus/turbo）');
    return noSupport('百炼入口仅对通义千问思考模型传递思考参数，第三方模型由其自身决定');
  }
  if (providerId === 'zhipu' || providerId === 'zai') {
    if (/^glm-(4\.5|4\.6|4\.7|5)/.test(id)) return mkThinking(true, { levels: ['off', 'high'], defaultLevel: 'high', levelLabels: { off: '关闭', high: '开启' }, note: 'GLM 思考模型通过 thinking.type 开启/关闭（该厂商不区分多档强度）' });
    if (/^glm-4/.test(id)) return noSupport('GLM-4 早期模型不支持思考模式');
    if (catReason === false) return noSupport('该模型在模型目录中标注为非思考模型');
    return unknown;
  }
  if (providerId === 'volcengine') {
    if (/seed|thinking|doubao/.test(id)) return mkThinking(true, { levels: ['off', 'high'], defaultLevel: 'high', levelLabels: { off: '关闭', high: '开启' }, note: '火山方舟通过 thinking.type 开启/关闭深度思考（该入口不区分多档强度）' });
    if (catReason === false) return noSupport('该模型在模型目录中标注为非思考模型');
    return noSupport('该入口仅对豆包 Seed 思考模型传递 thinking 参数，其余模型由自身决定');
  }
  if (providerId === 'moonshot') {
    if (/thinking/.test(id)) return mkThinking(true, { fixed: true, levels: [], defaultLevel: 'high', note: 'Kimi 思考模型固定为思考模式（由模型 ID 决定）' });
    return noSupport('该入口不额外传递思考参数，由模型自身决定');
  }
  if (mode === 'none') {
    return noSupport('该入口由模型自身决定思考行为，不传递思考等级参数');
  }
  if (catReason === true) return mkThinking(true, { levels: ['off', 'low', 'medium', 'high'], defaultLevel: 'medium', note: '模型目录标注该模型支持推理：按当前入口协议传递思考等级，若接口拒绝会自动降级重试' });
  if (catReason === false) return noSupport('该模型在模型目录中标注为非推理模型');
  // 其他聚合/自定义入口：按模型名称推断
  if (/reason|thinking|r1\b|qwq|qwen3|gpt-oss|magistral|grok-4|grok-3-mini|glm-(4\.5|4\.6|4\.7|5)|kimi-k2-thinking|deepseek-r1/.test(id)) return genericEffort;
  if (providerId === 'custom' || providerId === 'ollama' || providerId === 'lmstudio' || providerId === 'vllm' || providerId === 'openrouter') return unknown;
  return noSupport('未识别该模型为推理模型');
}

function enrichModel(providerId, entry, raw) {
  const item = typeof raw === 'string' ? { id: raw } : (raw || {});
  const id = String(item.id || '').trim();
  const entryPreset = (entry && entry.models || []).find(m => m === id);
  const contextWindow = numOrNull(item.contextWindow) || inferContextWindow(id);
  const maxOutput = numOrNull(item.maxOutput) || inferMaxOutput(providerId, id);
  const thinking = inferThinking(providerId, entry, id, item);
  const tags = [];
  if (thinking.supported === true) tags.push(thinking.fixed ? '固定思考' : '支持思考');
  if (item.free) tags.push('免费');
  if (item.created) tags.push('');
  return {
    id,
    name: item.name || '',
    contextWindow: contextWindow || null,
    maxOutput: maxOutput || null,
    thinking,
    tags: tags.filter(Boolean),
    live: !!item.live,
    preset: !!entryPreset
  };
}

// ---------- 公共模型参数目录补全（models.dev 快照 / 24h 刷新） ----------
const MAX_MODELS = 2000;
let _metaMod;
function catalogLookup(providerId, entryId, modelId) {
  if (_metaMod === undefined) {
    try { _metaMod = require('./modelmeta'); } catch (_) { _metaMod = null; }
  }
  if (!_metaMod) return null;
  try { return _metaMod.lookup(providerId, entryId, modelId); } catch (_) { return null; }
}
// 用目录补全厂商接口缺失的字段（厂商返回值优先；目录负责补齐上下文长度 / 最大输出 / 推理 / 免费 / 名称 / 发布时间）
function applyCatalogMeta(provider, entry, out) {
  const meta = catalogLookup(provider.id, entry.id, out.id);
  if (!meta) return null;
  if (meta.nc) { out._nonChat = true; return meta; }
  if (!out.name && meta.n) out.name = meta.n;
  if (!out.contextWindow && meta.c) out.contextWindow = meta.c;
  if (!out.maxOutput && meta.o) out.maxOutput = meta.o;
  if (typeof out.supportsThinking !== 'boolean' && typeof meta.r === 'boolean') out.reasoning = meta.r;
  if (meta.f && out.free !== true) {
    // 订阅套餐（Coding / Token Plan）在目录中价格 0 表示套餐配额，不代表免费；OpenCode Go 的 0 价即真实免费模型
    const planEntry = entry.badgeTone === 'plan' && provider.id !== 'opencode-go';
    if (!planEntry) out.free = true;
  }
  if (meta.d && !out.created) out._rel = meta.d;
  return meta;
}
function sortByNewest(list) {
  const ts = m => {
    const rel = Number(m._rel) || 0;
    if (rel > 0) return rel;
    const c = Number(m.created) || 0;
    return c ? (c < 1e12 ? c * 1000 : c) : 0;
  };
  if (!list.some(m => ts(m) > 0)) return list;
  return list.sort((a, b) => ts(b) - ts(a));
}
function applyOpenCodeHeaders(url, headers) {
  try {
    const u = new URL(url);
    if (/(^|\.)opencode\.ai$/i.test(u.hostname)) {
      headers['User-Agent'] = 'ai-oss-console/1.0';
      headers['x-opencode-session'] = opencodeSessionId();
    }
  } catch (_) {}
}

function fallbackModels(provider, entry) {
  const free = new Set(entry.freeModels || []);
  return (entry.models || []).map(id => {
    const raw = { id };
    if (free.has(id) || /(^|[-_])free($|[-_])/i.test(id)) raw.free = true;
    applyCatalogMeta(provider, entry, raw);
    return { ...enrichModel(provider.id, entry, raw), live: false };
  });
}

// ---------- 动态获取模型列表 ----------
function stripChatSuffix(b) { return String(b || '').trim().replace(/\/+$/, '').replace(/\/chat\/completions$/i, ''); }
function modelsUrlFor(base) {
  const baseClean = stripChatSuffix(base);
  try {
    const u = new URL(baseClean);
    const p = u.pathname.replace(/\/+$/, '');
    if (!p) return baseClean + '/v1/models';
  } catch (_) {}
  return baseClean + '/models';
}
function httpErrText(status, text) {
  const map = { 401: '密钥无效或缺失（401）', 403: '无权限访问（403）', 404: '接口或路径不存在（404）', 429: '调用频率或额度受限（429）' };
  let detail = String(text || '').slice(0, 220);
  try { const j = JSON.parse(text); detail = (j.error && (j.error.message || j.error)) || j.message || detail; } catch (_) {}
  const detailStr = typeof detail === 'string' ? detail : JSON.stringify(detail);
  return (map[status] || 'HTTP ' + status) + (detailStr ? '：' + detailStr : '');
}

/** @param {any} provider @param {any} entry @param {{ apiKey?: string, baseUrl?: string, timeoutMs?: number }} [opts] */
async function fetchModels(provider, entry, opts = {}) {
  const { apiKey, baseUrl, timeoutMs = 15000 } = opts;
  const discovery = entry.discovery || 'openai';
  if (discovery === 'none') {
    return { source: 'fallback', models: fallbackModels(provider, entry), warning: '该入口未提供官方模型列表接口，已展示内置参考列表，可手动输入模型 ID' };
  }
  if (entry.requiresKey !== false && !apiKey) throw new Error('请先填写该入口的 API Key，再获取官方模型列表');
  const base = String(baseUrl || entry.baseUrl || '').trim();

  if (discovery === 'gemini') {
    const listUrl = entry.modelsUrl || 'https://generativelanguage.googleapis.com/v1beta/models';
    const all = [];
    let pageToken = '';
    for (let page = 0; page < 10; page++) {
      const u = new URL(listUrl);
      u.searchParams.set('key', apiKey || '');
      u.searchParams.set('pageSize', '1000');
      if (pageToken) u.searchParams.set('pageToken', pageToken);
      const resp = await fetchWithTimeout(u.toString(), { headers: { Accept: 'application/json' } }, timeoutMs);
      const text = await resp.text();
      if (!resp.ok) throw new Error(httpErrText(resp.status, text));
      let json; try { json = JSON.parse(text); } catch (_) { throw new Error('模型列表返回的不是合法 JSON'); }
      const arr = Array.isArray(json.models) ? json.models : [];
      all.push(...arr);
      pageToken = json.nextPageToken || '';
      if (!pageToken || !arr.length) break;
    }
    const raw = [];
    for (const m of all) {
      if (!m) continue;
      if (Array.isArray(m.supportedGenerationMethods) && !m.supportedGenerationMethods.includes('generateContent')) continue;
      const id = String(m.name || '').replace(/^models\//, '').trim();
      if (!id || /embedding|aqa|imagen|veo|lyria|tts|native-audio/i.test(id) || /(^|[-_])image($|[-_])/i.test(id)) continue;
      const out = { id, name: m.displayName || '', contextWindow: m.inputTokenLimit || null, maxOutput: m.outputTokenLimit || null, live: true };
      if (typeof m.thinking === 'boolean') out.reasoning = m.thinking;
      applyCatalogMeta(provider, entry, out);
      if (out._nonChat) continue;
      raw.push(out);
    }
    if (!raw.length) throw new Error('官方接口未返回可用生成模型');
    sortByNewest(raw);
    return { source: 'live', models: raw.slice(0, MAX_MODELS).map(m => enrichModel(provider.id, entry, m)) };
  }

  if (discovery === 'anthropic') {
    const baseClean = stripChatSuffix(base);
    const pathPart = new URL(baseClean).pathname.replace(/\/+$/, '');
    const listBase = /\/v\d+$/i.test(pathPart) ? baseClean + '/models' : baseClean + '/v1/models';
    const headers = { 'Accept': 'application/json', 'anthropic-version': '2023-06-01' };
    if (apiKey) headers['x-api-key'] = apiKey;
    const all = [];
    let after = '';
    for (let page = 0; page < 10; page++) {
      const url = listBase + '?limit=1000' + (after ? '&after_id=' + encodeURIComponent(after) : '');
      const resp = await fetchWithTimeout(url, { headers }, timeoutMs);
      const text = await resp.text();
      if (!resp.ok) throw new Error(httpErrText(resp.status, text));
      let json; try { json = JSON.parse(text); } catch (_) { throw new Error('模型列表返回的不是合法 JSON'); }
      const arr = Array.isArray(json.data) ? json.data : [];
      all.push(...arr);
      if (!json.has_more || !json.last_id || !arr.length) break;
      after = json.last_id;
    }
    const raw = [];
    for (const m of all) {
      if (!m) continue;
      const id = String(m.id || '').trim();
      if (!id) continue;
      const out = {
        id, name: m.display_name || m.displayName || '',
        contextWindow: m.max_input_tokens || null, maxOutput: m.max_output_tokens || null, live: true
      };
      applyCatalogMeta(provider, entry, out);
      if (out._nonChat) continue;
      raw.push(out);
    }
    if (!raw.length) throw new Error('官方接口未返回可用模型');
    sortByNewest(raw);
    return { source: 'live', models: raw.slice(0, MAX_MODELS).map(m => enrichModel(provider.id, entry, m)) };
  }

  // 默认：OpenAI 兼容 /models（不按 400 截断，最多保留 2000 条）
  const listUrl = entry.modelsUrl || modelsUrlFor(base);
  const headers = { 'Accept': 'application/json' };
  applyOpenCodeHeaders(listUrl, headers);
  if (apiKey) {
    if (entry.authStyle === 'api-key') headers['api-key'] = apiKey;
    else headers['Authorization'] = 'Bearer ' + apiKey;
  }
  const resp = await fetchWithTimeout(listUrl, { headers }, timeoutMs);
  const text = await resp.text();
  if (!resp.ok) throw new Error(httpErrText(resp.status, text));
  let json;
  try { json = JSON.parse(text); } catch (_) { throw new Error('模型列表返回的不是合法 JSON'); }
  const arr = Array.isArray(json.data) ? json.data : (Array.isArray(json.models) ? json.models : (Array.isArray(json) ? json : []));
  const BAD = /(embed|embedding|whisper|tts|dall-e|gpt-image|moderation|rerank|transcribe|speech|audio|realtime|sora|video|image-generation|imagen|veo|lyria|guard|safeguard|ocr)/i;
  const raw = [];
  for (const item of arr) {
    if (!item) continue;
    const id = String(typeof item === 'string' ? item : (item.id || item.model || item.name || '')).trim();
    if (!id || BAD.test(id)) continue;
    const obj = typeof item === 'string' ? { id } : item;
    // 入口可按协议过滤模型目录（如 OpenCode 网关同一列表按 recommended_api 区分 chat-completions / messages / responses）
    if (Array.isArray(entry.apiFilter) && entry.apiFilter.length && obj.recommended_api && !entry.apiFilter.includes(obj.recommended_api)) continue;
    if (typeof obj.type === 'string' && /^(embedding|embeddings|image|images|video|videos|speech|audio|tts|transcription|moderation|rerank|interactions|live|realtime|systemone|decision|decisions)$/i.test(obj.type)) continue;
    const mods = obj.architecture && obj.architecture.output_modalities;
    if (Array.isArray(mods) && !mods.includes('text')) continue;
    const lim = obj.limit && typeof obj.limit === 'object' ? obj.limit : null;
    const out = {
      id,
      name: obj.display_name || obj.displayName || (typeof obj.name === 'string' ? obj.name : ''),
      contextWindow: numOrNull(obj.context_length ?? obj.contextWindow ?? obj.context_window ?? obj.max_context_length ?? obj.max_input_tokens ?? obj.inputTokenLimit ?? (lim && (lim.context ?? lim.input))),
      maxOutput: numOrNull(obj.top_provider && obj.top_provider.max_completion_tokens) || numOrNull(obj.max_output_tokens ?? obj.maxOutputTokens ?? obj.outputTokenLimit ?? obj.max_completion_tokens ?? (lim && lim.output)),
      live: true
    };
    if (Array.isArray(obj.supported_parameters)) out.supportedParameters = obj.supported_parameters;
    if (typeof obj.supports_thinking === 'boolean') out.supportsThinking = obj.supports_thinking;
    if (obj.capabilities && obj.capabilities.reasoning && typeof obj.capabilities.reasoning.supported === 'boolean') out.supportsThinking = obj.capabilities.reasoning.supported;
    if (obj.pricing) {
      const p = Number(obj.pricing.prompt ?? obj.pricing.input ?? NaN);
      if (p === 0) out.free = true;
    }
    if (obj.cost) {
      const inp = obj.cost.text && obj.cost.text.input;
      const price = inp && typeof inp === 'object' ? Number(inp.price) : Number(obj.cost.input ?? inp ?? NaN);
      if (price === 0) out.free = true;
    }
    if (obj.created) out.created = Number(obj.created) || 0;
    if (obj.release_date) out._rel = Date.parse(obj.release_date) || 0;
    applyCatalogMeta(provider, entry, out);
    if (out._nonChat) continue;
    raw.push(out);
  }
  if (!raw.length) throw new Error('官方接口返回了空的模型列表');
  sortByNewest(raw);
  const models = raw.slice(0, MAX_MODELS).map(m => enrichModel(provider.id, entry, m));
  return { source: 'live', models };
}

module.exports = {
  LEVELS, LEVEL_LABELS, ANTHROPIC_BUDGET, CATEGORIES, PROVIDERS,
  getProvider, getEntry, resolveEntryMeta, inferEntry, publicCatalog,
  inferContextWindow, inferMaxOutput, inferThinking, isReasoningModel, enrichModel, fallbackModels, fetchModels, modelsUrlFor
};
