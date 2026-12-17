'use strict';
// 研究成果结构化数据：来源《归档/研究成果总集成_2026-12-14.md》与三份分册。
// 随应用打包，离线可查；数字口径已同步至补录后（1902 / 1901 / 670 / 626）。
window.RESEARCH_DATA = {
  meta: {
    updated: '2026-12-14',
    totals: [
      ['项目库条目', 1902], ['映射总表行', 1901], ['规格条目', 670],
      ['NEW11 条目', 626], ['架构方案', 69], ['全景方向', 10], ['统一主题域', 13]
    ],
    note: '所有性能数字为来源方在特定条件下的报告值，不可直接横向比较。'
  },
  // 三大家族 → 13 个统一主题域的归属关系（用于思维导图 / 族谱 / 选型筛选）
  families: [
    { id: 'kv', name: '底层架构族', sub: 'KV Cache 五层优化', color: '#4f9cff', domains: ['A', 'B', 'C', 'D', 'E'], boards: ['kv'] },
    { id: 'agent', name: 'Agent 系统族', sub: '协作 · 自主 · 评测', color: '#a78bfa', domains: ['F', 'G', 'H'], boards: ['multi', 'autonomy'] },
    { id: 'harness', name: 'Harness 治理族', sub: '上下文 · 记忆 · 治理 · 运维 · 界面', color: '#2dd4bf', domains: ['I', 'J', 'K', 'L', 'M'], boards: ['protocol'] }
  ],
  // 13 个统一主题域
  domains: [
    { d: 'A', name: 'KV 模型结构', from: 'v2', items: ['MLA', 'GQA', 'YOCO', 'CLA', 'MLKV'], note: '预训练期决定架构' },
    { d: 'B', name: 'KV 位置与内核', from: 'v2', items: ['YaRN', 'FlashAttention', 'FlashDecoding', 'FlashInfer'], note: '位置编码与算子底座' },
    { d: 'C', name: 'KV 调度', from: 'v2', items: ['Chunked Prefill', '投机解码'], note: '吞吐与尾延迟权衡' },
    { d: 'D', name: 'KV 量化与驱逐', from: 'v2', items: ['KVQuant', 'KIVI', 'H2O', 'SnapKV', 'StreamingLLM'], note: '装得下≠用得好，须单变量 A/B' },
    { d: 'E', name: 'KV 存储与分布式', from: 'v2', items: ['PagedAttention', 'RadixAttention', 'vLLM 前缀缓存', 'DistServe', 'TRT-LLM', 'HiCache', 'LMCache', 'Mooncake', 'CacheGen', 'FlexGen', 'Ring Attention'], note: '跨层复用与分布式长序列' },
    { d: 'F', name: '多 Agent 协作', from: 'v2', items: ['角色流水线', '对话事件', '图状态机', '任务委派', '账本驱动', 'MetaGPT', 'LangGraph', 'MAF'], note: '谁决定下一步、状态落在哪' },
    { d: 'G', name: '自主任务系统', from: 'v2', items: ['Devin', 'SWE-agent', 'OpenHands', 'Agentless', 'mini-SWE-agent', 'Claude Code', 'Codex', 'Cline', 'Aider', 'OpenManus'], note: '可靠性是系统属性' },
    { d: 'H', name: '评测基准', from: 'v2', items: ['SWE-bench 系', 'GAIA', 'WebArena', 'OSWorld', 'τ-bench', 'BFCL', 'AgentBench', 'METR'], note: '榜单非能力真值' },
    { d: 'I', name: 'Harness 与上下文', from: '全景', items: ['Harness 运行时', 'Context Engineering', 'MAF', 'Claude Agent SDK', 'Deep Agents'], note: '执行基底与上下文策展' },
    { d: 'J', name: '记忆与协议', from: '全景', items: ['Letta', 'Mem0', 'Graphiti', 'Cognee', 'MCP', 'A2A', 'AG-UI', 'ACP', 'Tool Search', 'Gateway'], note: '长时记忆与互操作协议' },
    { d: 'K', name: '能力与治理', from: '全景', items: ['Skills / Plugin / Rules', 'OPA', 'Cedar', '审计'], note: '确定性把关，guardrails 不作裁决者' },
    { d: 'L', name: '执行与运维', from: '全景', items: ['沙箱工作区', '可观测评测', 'AgentOps 持久执行', 'Temporal', 'Restate', 'DBOS'], note: '让循环活过部署' },
    { d: 'M', name: '界面与动作', from: '全景', items: ['GUI / Computer-use', '移动 Agent', '语音栈', '多模态', 'browser-use', 'UI-TARS'], note: '搜索→API→浏览器→computer use' }
  ],
  // 技术族谱：按「代际」组织的演进关系（用于族谱图 Tab）
  lineages: [
    {
      id: 'kv', color: '#4f9cff', badge: '族谱 01',
      title: 'KV Cache 优化族谱',
      subtitle: '从预训练结构、位置算子、调度复用、量化驱逐到跨层存储的五代正交优化',
      caveat: '四类优化正交可叠加；DistServe 有 v1（4.48×/10.2×）与 v3（7.4×/12.6×）两版数字；Mooncake 以 FAST 2025 正式版（59%–498%）为准；KV 压缩/驱逐收益须在自身负载做单变量 A/B。',
      generations: [
        { label: '预训练结构', hint: '改结构一劳永逸，但需重训 / uptraining', nodes: [
          { name: 'MHA', tag: '起点', note: '标准多头注意力，KV 随序列线性增长' },
          { name: 'GQA', tag: '分组共享', note: '分组共享 KV，约 5% 算力 uptraining' },
          { name: 'MLA', tag: '低秩压缩', note: 'DeepSeek-V2 联合低秩压缩 KV' },
          { name: 'YOCO', tag: '跨层复用', note: '单层 KV 供多层复用，压缩显存' },
          { name: 'CLA / MLKV', tag: '跨层共享', note: '跨层 KV 共享与压缩变体' }
        ] },
        { label: '位置与算子', hint: '决定长上下文外推能力与 kernel 效率', nodes: [
          { name: 'YaRN', tag: '位置外推', note: 'RoPE 插值外推，百万级长序列' },
          { name: 'FlashAttention', tag: 'IO 感知', note: '分块计算降低 HBM 读写' },
          { name: 'FlashDecoding', tag: '解码并行', note: '解码期沿 KV 维度并行' },
          { name: 'FlashInfer', tag: '算子底座', note: '统一 serving kernel 库' }
        ] },
        { label: '调度与复用', hint: '不改模型即可提升吞吐与尾延迟', nodes: [
          { name: 'PagedAttention', tag: '分页', note: '分页 KV 显存管理，降低碎片' },
          { name: 'vLLM 前缀缓存', tag: '复用', note: '按哈希复用公共前缀 KV' },
          { name: 'RadixAttention', tag: '自动复用', note: 'SGLang 基数树自动前缀复用' },
          { name: 'Chunked Prefill', tag: '分块预填充', note: '预填充分块，平滑 TTFT/TPOT' },
          { name: '投机解码', tag: '加速', note: '小模型草稿 + 大模型验证' }
        ] },
        { label: '量化与驱逐', hint: '装得下 ≠ 用得好，必须单变量 A/B', nodes: [
          { name: 'KVQuant', tag: '低比特', note: 'KV 低比特量化压缩显存' },
          { name: 'KIVI', tag: '2-bit', note: '逐通道键 2-bit 量化' },
          { name: 'H2O', tag: '驱逐', note: '保留重击者 token 的 KV' },
          { name: 'SnapKV', tag: '压缩', note: '基于注意力聚类的 KV 压缩' },
          { name: 'StreamingLLM', tag: '注意力汇', note: '不扩展窗口，无长期记忆' }
        ] },
        { label: '存储与分布式', hint: '跨层复用、PD 分离与集群前缀池', nodes: [
          { name: 'DistServe', tag: 'PD 分离', note: '预填充/解码分离，按 SLO 扩容' },
          { name: 'LMCache', tag: '跨实例', note: '跨实例/跨层 KV 缓存复用' },
          { name: 'HiCache', tag: 'L3 前缀', note: '集群级前缀缓存分层' },
          { name: 'Mooncake', tag: 'KV 池', note: '以 KVCache 为中心的分离式架构' },
          { name: 'CacheGen', tag: '流式传输', note: 'KV 流式压缩与传输' },
          { name: 'FlexGen', tag: '离线批量', note: '延迟换吞吐的离线推理' },
          { name: 'TRT-LLM', tag: '生产引擎', note: 'NVIDIA 生产级推理优化' },
          { name: 'Ring Attention', tag: '序列并行', note: '环状通信支撑长序列训练' }
        ] }
      ]
    },
    {
      id: 'multi', color: '#a78bfa', badge: '族谱 02',
      title: '多 Agent 协作范式族谱',
      subtitle: '从角色流水线到账本自适应，再到工程化框架的六代演化',
      caveat: 'AutoGen 已归档（2026-11）→ MAF / AG2 是不同后继；OpenAI Swarm 已归档仅教学；Flowise 2026-08 EOL；Dify Apache 2.0 附竞争云限制。',
      generations: [
        { label: '角色流水线', hint: '把 SOP 写进角色分工', nodes: [
          { name: 'MetaGPT', tag: 'SOP 流水线', note: '产品/架构/开发角色分工协作' },
          { name: 'ChatDev', tag: '软件公司', note: '模拟软件公司多角色对话' }
        ] },
        { label: '对话事件', hint: '消息驱动，灵活但状态分散', nodes: [
          { name: 'AutoGen', tag: '已归档', note: '多 Agent 对话框架，后继为 MAF / AG2' },
          { name: 'AgentScope', tag: '对话', note: '面向多 Agent 的消息传递框架' },
          { name: 'CAMEL', tag: '角色扮演', note: '双 Agent 角色扮演协作' }
        ] },
        { label: '图状态机', hint: '显式状态与边，可控性最强', nodes: [
          { name: 'LangGraph', tag: '状态图', note: '图结构编排 + checkpointer 持久化' },
          { name: 'MAF', tag: 'AutoGen 后继', note: 'Microsoft Agent Framework' }
        ] },
        { label: '任务委派', hint: '管理者分派 + handoff 交接', nodes: [
          { name: 'CrewAI', tag: '角色团队', note: '角色化团队与任务 handoff' },
          { name: 'OpenAI Agents SDK', tag: 'Swarm 后继', note: '轻量 Agent 与 handoff 原语' }
        ] },
        { label: '账本自适应', hint: '共享任务账本，动态决定下一步', nodes: [
          { name: 'Magentic-One', tag: '账本驱动', note: '独立仓 404，已并入 autogen' }
        ] },
        { label: '工程化框架', hint: '类型、轻量与生态并重', nodes: [
          { name: 'smolagents', tag: '极简', note: '代码即动作的轻量框架' },
          { name: 'PydanticAI', tag: '类型安全', note: 'Pydantic 风格的类型化 Agent' },
          { name: 'Agno', tag: '高性能', note: '多模态 Agent 工程框架' },
          { name: 'Mastra', tag: 'TS 生态', note: 'TypeScript Agent 框架' },
          { name: 'Deep Agents', tag: '长任务', note: '面向长程任务的 Agent 脚手架' },
          { name: 'Dify / Flowise', tag: '低代码', note: '可视化编排（注意许可与 EOL）' }
        ] }
      ]
    },
    {
      id: 'autonomy', color: '#f5b942', badge: '族谱 03',
      title: '长程 Agent 可靠性族谱',
      subtitle: '从能力基准、极简基线、编码 Agent 到 Harness 工程与安全治理',
      caveat: '可靠性是系统属性：checkpoint + 沙箱 + Stop hook + 确定性自验证；SWE-bench Verified 已被 OpenAI 停报（≥59.4% 测试缺陷 + 污染），优先 Terminal-Bench（审计配置 + 公开轨迹）+ 自建私有集。',
      generations: [
        { label: '能力基准', hint: '衡量真实任务完成度，而非榜单分数', nodes: [
          { name: 'SWE-bench 系', tag: '已停报 Verified', note: 'Verified ≥59.4% 测试缺陷 + 污染' },
          { name: 'Terminal-Bench', tag: '推荐', note: '审计配置 + 公开轨迹' },
          { name: 'GAIA / OSWorld', tag: '通用/桌面', note: '通用助理与计算机操作评测' },
          { name: 'WebArena / τ-bench', tag: 'Web/工具', note: '网页任务与工具调用评测' },
          { name: 'BFCL / AgentBench', tag: '函数/综合', note: '函数调用与综合 Agent 评测' },
          { name: 'METR', tag: '长程', note: '长程任务能力评估' }
        ] },
        { label: '极简基线', hint: '约百行代码，公平起点', nodes: [
          { name: 'Agentless', tag: '不探索', note: '定位 → 修复的固定流水线' },
          { name: 'mini-SWE-agent', tag: '约 100 行', note: '最小可行 SWE Agent 基线' }
        ] },
        { label: '编码 Agent', hint: '可控长程的工程实践', nodes: [
          { name: 'SWE-agent', tag: '研究原型', note: 'Agent-Computer Interface 设计' },
          { name: 'OpenHands', tag: '开源平台', note: '开源自主编码 Agent 平台' },
          { name: 'Claude Code', tag: '可控', note: 'checkpoint + 沙箱 + Stop hook' },
          { name: 'Codex', tag: '编码', note: '编码 Agent 产品' },
          { name: 'Cline / Aider', tag: 'IDE/CLI', note: 'IDE 内与终端内编码助手' },
          { name: 'OpenManus', tag: '开源', note: '通用自主 Agent 框架' }
        ] },
        { label: 'Harness 工程', hint: '让循环活过部署、可验证可回滚', nodes: [
          { name: '沙箱工作区', tag: '隔离', note: 'E2B / Daytona / gVisor / WASM' },
          { name: '检查点与持久执行', tag: '恢复', note: 'LangGraph checkpointer / Temporal / Restate / DBOS' },
          { name: '上下文工程', tag: '策展', note: '压缩、检索与上下文预算' },
          { name: '可观测评测', tag: '轨迹', note: 'Langfuse / Phoenix + OTel' }
        ] },
        { label: '安全与治理', hint: '确定性把关，guardrails 不作裁决者', nodes: [
          { name: '权限规则', tag: 'allow/ask/deny', note: '调用前确定性裁决' },
          { name: 'OPA / Cedar', tag: '策略', note: '策略即代码的访问控制' },
          { name: '审计', tag: '留痕', note: '完整调用与决策轨迹' },
          { name: 'Skills / Rules', tag: '渐进披露', note: '安装前审查 scripts/' }
        ] }
      ]
    },
    {
      id: 'protocol', color: '#2dd4bf', badge: '族谱 04',
      title: '记忆、协议与界面族谱',
      subtitle: '长时记忆、工具与互操作协议、界面动作与执行运维的五代拼图',
      caveat: 'MCP 2026-07-28 无状态化；A2A v1.0.1；AG-UI 1.0；ACP 有 5 个同名规范；DBOS / Restate / Temporal 许可需法务核对；Skill 注册表不审核，scripts/ 以用户权限运行。',
      generations: [
        { label: '长时记忆', hint: '跨会话画像与知识沉淀', nodes: [
          { name: 'Letta', tag: 'MemGPT', note: '有状态 Agent 与分层记忆' },
          { name: 'Mem0', tag: '记忆层', note: '可插拔长期记忆服务' },
          { name: 'Graphiti', tag: '时序图谱', note: '时序感知知识图谱记忆' },
          { name: 'Cognee', tag: '知识图谱', note: '记忆与知识图谱管线' }
        ] },
        { label: '工具与上下文协议', hint: '标准化工具接入与发现', nodes: [
          { name: 'MCP', tag: '2026-07-28', note: '无状态化工具协议' },
          { name: 'Tool Search', tag: '按需加载', note: '工具过多时按需检索，节省上下文' },
          { name: 'Gateway', tag: '统一入口', note: '工具/模型统一网关与治理' }
        ] },
        { label: 'Agent 互操作', hint: '跨厂商 Agent 通信与前端事件', nodes: [
          { name: 'A2A', tag: 'v1.0.1', note: 'Agent 间协作协议' },
          { name: 'AG-UI', tag: '1.0', note: 'Agent 与前端界面事件协议' },
          { name: 'ACP', tag: '歧义', note: '存在 5 个同名规范，需核对' }
        ] },
        { label: '界面与动作', hint: '搜索 → API → 浏览器 → computer use', nodes: [
          { name: 'browser-use', tag: '浏览器', note: '浏览器自动化 Agent' },
          { name: 'GUI / Computer-use', tag: '桌面', note: '直接操作图形界面' },
          { name: 'UI-TARS', tag: '端到端', note: '端到端 GUI Agent 模型' },
          { name: '移动 / 语音 / 多模态', tag: '扩展', note: '移动端、语音栈与多模态交互' }
        ] },
        { label: '执行与运维', hint: '可观测、可持久、可恢复', nodes: [
          { name: 'AgentOps 持久执行', tag: '长任务', note: '让任务跑得比部署周期长' },
          { name: 'Temporal / Restate / DBOS', tag: '持久执行', note: '工作流持久化与恢复' },
          { name: 'Langfuse / Phoenix', tag: '可观测', note: '轨迹追踪与评测平台' }
        ] }
      ]
    }
  ],
  // 补录 10 项
  added: {
    total: 18, stored: 5, excluded: 3, added: 10,
    items: ['CacheGen', 'SnapKV', 'H2O', 'streaming-llm', 'DeepSeek-V2', 'KIVI', 'sarathi-serve', 'ringattention', 'Agentless', 'mini-SWE-agent'],
    already: ['letta', 'agent-framework', 'smolagents', 'agno', 'pydantic-ai'],
    excludedDetail: [
      ['Devin', '闭源，原报告注明作选型参考'],
      ['Magentic-One', '独立仓 404，已并入 microsoft/autogen'],
      ['FlexGen', '改名 FlexLLMGen 后归档，按归档闸不新增']
    ],
    quality: '复核 12 仓（2 处改名）→ README 10/10 → 规格 670/670 → NEW11 626 → 四项门禁全绿'
  },
  // 三批研究成果
  reports: [
    { name: '总集成（唯一入口）', scale: '13 域 / 10 Tab', status: '去重、关系、选型、口径与补录', file: '/research/总入口.html' },
    { name: '专题 v2（权威）', scale: '69 方案 / 72 卡片 / 254 来源', status: '全文搜索、筛选、矩阵、时间线', file: '/research/专题v2.html' },
    { name: '全景扩展（权威）', scale: '10 方向 / 30 卡片', status: 'Harness/上下文/记忆/协议/安全等', file: '/research/全景扩展.html' },
    { name: '专题 v1（历史）', scale: '30 方案', status: '已被 v2 覆盖，仅归档溯源', file: '/research/专题v1.html' }
  ],
  // 选型总表
  picks: [
    ['从头训练长上下文模型', 'A', 'MLA / YOCO / CLA + GQA', '预训练期决定架构'],
    ['改造既有 MHA 模型', 'A', 'GQA uptraining / TransMLA', '5% 算力，小损质量'],
    ['通用在线 serving', 'E', 'PagedAttention + 前缀缓存 + Chunked Prefill', 'FlashInfer 作 kernel 底座'],
    ['TTFT/TPOT 双 SLO 严格', 'E', 'PD 分离 + LMCache / HiCache', '不提总吞吐'],
    ['显存不足', 'D', 'KIVI / KVQuant + H2O / SnapKV', '必须单变量 A/B'],
    ['集群前缀复用', 'E', 'HiCache L3 / Mooncake + CacheGen', 'RDMA / 网络后端'],
    ['百万级长序列', 'B/E', 'YaRN + Ring Attention + YOCO', '序列并行集群'],
    ['离线批量超大模型', 'E', 'FlexGen + 4-bit', '延迟换吞吐'],
    ['严格可控多 Agent', 'F', 'LangGraph / MAF', '学习曲线'],
    ['快速角色团队', 'F', 'CrewAI', 'handoff 靠提示'],
    ['跨会话画像', 'J', 'Letta / Mem0 / Graphiti', '记忆腐化、基准漂移'],
    ['接工具 / 跨厂商 / 进 IDE', 'J', 'MCP / A2A / AG-UI / ACP', '版本快变、ACP 歧义'],
    ['工具太多占上下文', 'J', 'Tool Search + Code Execution with MCP', '不兼容 cache_control'],
    ['流程知识跨工具复用', 'K', 'SKILL.md + progressive disclosure', '审 scripts/ 再装'],
    ['每次调用前确定性把关', 'K', 'allow/ask/deny + OPA/Cedar + gateway', 'guardrails 不作裁决者'],
    ['运行不可信代码', 'L', 'E2B / Daytona / gVisor / WASM', '沙箱重启不保留 KV'],
    ['长程编码（可控）', 'G', 'Claude Code / Cline / Codex', 'checkpoint + 沙箱 + Stop hook'],
    ['公平基线 / 研究起点', 'G', 'mini-SWE-agent / Agentless', '约 100 行 / 不探索'],
    ['搞不清为何错了', 'L/H', 'Langfuse / Phoenix + OTel + 轨迹评测', 'semconv 仍 Development'],
    ['任务跑得比部署周期长', 'L', 'Temporal / Restate / DBOS', '许可需法务核对'],
    ['没有 API 只能操作界面', 'M', 'browser-use / computer-use / mobile / voice', 'OSWorld 2.0 长程仍短板'],
    ['判断模型/脚手架好坏', 'H', '自建集 + Terminal-Bench + METR', '榜单分数非能力真值']
  ],
  // 口径风险
  risks: [
    ['数字版本差异', 'DistServe v1（4.48×/10.2×）与 v3（7.4×/12.6×）；Mooncake 以 FAST 2025 正式版（59%–498%）为准'],
    ['项目状态', 'AutoGen 已归档（→ MAF/AG2）；Swarm 归档仅教学；Flowise 2026-08 EOL；AutoGPT Platform 为 PolyForm Shield'],
    ['协议版本', 'MCP 2026-07-28 无状态化；A2A v1.0.1；AG-UI 1.0；ACP 有 5 个同名规范'],
    ['评测污染', 'SWE-bench Verified 停报（≥59.4% 缺陷+污染），Pro 约 30% 缺陷；榜单非能力真值'],
    ['供应链', 'Skill 注册表不审核，scripts/ 以用户权限运行；11 个 MCP registry 中 9 个未审核接受恶意提交'],
    ['精度与安全', 'KV 压缩须单变量 A/B；生产把确定性验证、deny 规则、OS 沙箱、预算时限作为硬配置'],
    ['许可', 'DBOS/Restate/Temporal 许可需法务核对；Dify Apache 2.0 附竞争云限制；Devin/Manus/Amp 闭源']
  ]
};
