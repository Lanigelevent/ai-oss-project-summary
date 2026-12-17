# Agent / Harness 全景扩展研究（三方向之外）

> **研究日期**：2026-12-14 ｜ **定位**：承接《底层架构三专题研究 v2》（KV Cache / 多 Agent 协作 / 无人值守自主任务），**向外扩展到 10 个相邻方向**，并做统一分类与去重。
> **摘要（60 字内）**：围绕 Agent/Harness 的十类相邻方向：运行时、上下文、记忆、协议、技能、安全、沙箱、可观测、持久执行、GUI 与多模态。
> **去重口径**：v2 报告已出现的 30 个仓库不再重复叙述；跨方向项目采用**主归类 + 交叉引用**（如 Letta 主归「长时记忆」，在「Harness」与「多 Agent」处只做关联说明）。

---

## 0. 分类总图与去重原则

### 0.1 十个方向的分层

```
                        ┌─ ④ 工具/协议层：MCP · A2A · AG-UI · ACP · Tool Search
                        ├─ ⑤ 能力封装层：Skills / SKILL.md · Rules · Plugin · 市场
   用户/界面 ─ ⑨ GUI·多模态 ─┤
                        ├─ ⑥ 安全治理层：提示注入 · allow/ask/deny · OPA/Cedar · 审计
                        │
   ① Harness 运行时 ← ② 上下文工程 ← ③ 长时记忆
        ↑                    ↑                 ↑
        └──────── ⑦ 沙箱工作区 ────────┘
        ↑
   ⑧ 可观测与评测（横切：测什么、好不好）  ⑩ AgentOps/持久执行（横切：崩了怎么办）
```

**一句话定位**：Harness＝操作系统；上下文工程＝内存/注意力调度；长时记忆＝磁盘与文件系统；协议＝接口标准；Skills＝能力包格式；安全治理＝权限与审计；沙箱＝执行边界；可观测＝仪表盘与测试；持久执行＝进程守护与恢复；GUI/多模态＝没有 API 时的手和眼。

### 0.2 与已列三方向的关系矩阵

| 新方向 | 与 KV Cache | 与多 Agent 协作 | 与无人值守自主任务 |
|---|---|---|---|
| ① Harness 运行时 | 间接：长会话放大 KV 价值 | 包含关系：编排是 Harness 的组件之一 | 决定 autonomy 上界 |
| ② 上下文工程 | 直接：prompt caching 与 KV 前缀复用互补 | 子代理隔离是多 Agent 有效性的主因 | 压缩/外置是长程前提 |
| ③ 长时记忆 | 间接：记忆最终须经上下文窗口 | 共享记忆块可作协调原语 | 跨会话连续性的基础 |
| ④ 工具/通信协议 | 无 | A2A 是跨边界互操作，编排是进程内控制流 | A2A 有 INPUT_REQUIRED 挂起点 |
| ⑤ Skills/插件 | 无 | 不决定谁调谁，被按需加载 | 流程知识外置可降漂移 |
| ⑥ 安全治理 | 无 | ASI07/ASI08 是编排层失效 | 权限门密度决定自治边界 |
| ⑦ 沙箱工作区 | 无（沙箱重启不保留 KV） | fork 沙箱支撑并行探索 | 限定副作用爆炸半径 |
| ⑧ 可观测评测 | 测 prompt cache 命中与成本 | 轨迹评测覆盖 handoff | 定义「什么叫完成」 |
| ⑨ GUI/多模态 | 视觉长上下文放大成本 | 可作为编排中的一个 worker | 最通用也最慢的动作通道 |
| ⑩ 持久执行 | 互补：复用已记录输出，KV 降低剩余调用成本 | 让 handoff 跨故障存活 | 让循环活过一次部署 |

### 0.3 去重说明

- **已在前三专题详述、本文仅交叉引用**：vLLM / SGLang / PagedAttention / Mooncake / LMCache / CacheGen / KVQuant / KIVI / H2O / SnapKV / StreamingLLM / FlashInfer / YaRN / Ring Attention / FlexGen / TRT-LLM / HiCache / MetaGPT / ChatDev / AutoGen / AgentScope / CAMEL / LangGraph / CrewAI / OpenAI Agents SDK / Magentic-One / Letta（部分）/ Microsoft Agent Framework（部分）/ Devin / SWE-agent / OpenHands / AutoGPT / Claude Code / Codex / Cline / Aider / OpenManus / Gemini CLI / OpenCode / Amp / Kiro / Cursor / 各评测基准。
- **本文主归类**：Letta（记忆）、MAF（Harness）、LangGraph checkpointer（持久执行）、MCP/A2A/AG-UI/ACP（协议）、SWE-agent ACI（GUI/执行通道的参照）、WebArena/OSWorld（在⑧中作为评测参照，不重复细节）。

---

<a id="1"></a>
## ① Agent Runtime 与 Harness Engineering

**定义**：`Agent = Model + Harness`——harness 是模型之外所有代码、配置与执行逻辑（LangChain）；UK AISI 称 scaffolding，负责工具使用、记忆、状态持久化、执行环境与反馈循环。**模型负责提出（propose），harness 负责处置（dispose）**。需区分四个近邻：模型（推理）、框架（LangChain/CrewAI，提供 building blocks）、运行时（LangGraph/Temporal，持久执行）、harness（已封装可直接运行的完整环境，如 Claude Code / Codex CLI / Deep Agents）。

**核心能力（九组件控制链）**：模型客户端（供应商无关、流式、结构化输出、前缀稳定）→ 指令与上下文构建器 → 工具注册与执行器 → 权限与策略引擎 → 状态存储与检查点 → 上下文/记忆管理器 → 沙箱与工作区 → 事件流与追踪 → 校验器/终结器。
两条硬原则：① **会话日志放在上下文窗口之外**，上下文只是日志的投影（失败进程可重启续跑，harness 是 cattle 不是 pet）；② **可信控制面在模型可支配计算之外**——凭证、审批记录、审计日志、最终提交权不进 prompt、不放模型可改的沙箱。

**成熟度阶梯（选型用）**：L0 纯问答 → L1 只读检索 → L2 草拟（不能提交）→ L3 审批门控执行 → L4 策略约束自治（严格范围/预算/审计）→ L5 跨会话长时目标工作者。**只有评测证明低级别不够才升级**——大多数「agent 失败」不是自治不足，而是 harness 边界薄弱（工具过宽、指令含糊、缺审批、工具结果非结构化、上下文卫生差、无评测）。

**典型场景**：代码生成流水线（规划/编码/审查/集成分工 + 受保护分支人工门）；客户运营自动化（政策引擎 + 状态机 + 升级人工）；科研长时任务（优雅检查点、资源治理、结果校验）；长任务恢复（区分「命令未执行 / 已执行但响应丢失 / 已执行但下游写失败」，先确认副作用再决定继续/查询/补偿/回滚）。

**代表项目**：Claude Code、Codex CLI/SDK、Cursor、Antigravity、DeepSeek Harness、Kimi/Qwen/GLM CLI；通用 harness：Deep Agents、Claude Agent SDK、Manus、MAF `HarnessAgent`（功能矩阵含迭代上限、每次模型调用后持久化、压缩、todo、plan/act、会话文件记忆、工具审批、OTel、skills）。研究前沿：**Harness²**（Google Research，模型权重固定下可编辑 8 个组件：系统提示/guardrails/记忆/工具指导/subagents/skills/scripts/plugins，Propose–Probe–Compose 循环）、Self-Harness（agent 自挖失败改 harness）、Harness-1（重设计软件环境提升检索）。命名区隔：inner harness（厂商随附 SDK/工具）vs outer harness（用户自组指令文件/MCP/skills）；guides（事前引导）vs sensors（事后观察自纠，可确定性如 linter/test 或推断式如 LLM-as-judge）。

**关键量化佐证**：仅更换 harness 就让 GPT-4 在 SWE-bench Lite 从 2.7% → 28.3%；SWE-bench 团队发现原始基准 68.3% 任务有问题——**不写 harness 的模型对比只比了一半系统**。

**来源**：LangChain《The Anatomy of an Agent Harness》· Wikipedia "Agent harness" · Microsoft Learn MAF harness · Anthropic《Effective harnesses for long-running agents》· Agent Harness Architecture 规范（15 组件 + 权威层级 + 事件模型）· Harness² / Self-Harness / Harness-1 研究。

**与三方向关联差异**：harness 是**执行基底**，多 Agent 编排是 harness 内的协调层；自主性是 harness 成熟度的函数而非模型属性；harness 不实现 KV 优化，但长会话使 KV 复用价值上升。

---

<a id="2"></a>
## ② Context Engineering

**定义**：Anthropic（2025-09-29）——context 是采样 LLM 时纳入的 token 集合；context engineering 是**在推理期间策展并维护最优 token 集合的策略集**。Karpathy：「the delicate art and science of filling the context window with just the right information for the next step」。与 prompt engineering 的差别：后者面向单次请求的离散写作，前者是长时程多轮中每次调用都要做的迭代策展。目标一句话：**找到能最大化目标结果概率的最小高信号 token 集合**。

**核心能力（六类操作）**：
1. **Reduce / Clear**：删过时信息、清历史 tool_result（clear_tool_uses_20250919、clear_thinking_20251015）。
2. **Compaction**：接近窗口上限时摘要重启。Claude Code 保留架构决策、未修 bug、实现细节，丢冗余工具输出，携带最近访问 5 个文件；先最大化 recall 再优化 precision；**细节丢失是预期内而非边角**，要写自定义摘要指令点名必留项。副作用：有损、有次数上限、/compact 后缓存重建。
3. **Offloading**：把中间结果/工具输出/待办写到文件系统 scratchpad、NOTES.md、知识库——**无损且跨 session**。实测：30 轮工单实验里 compaction 保住事实但只省约 10% 成本（摘要调用要读近全文且吃不到缓存）；入口处先落盘的 offload 省到约 1/5；入口配置改一次缓存命中保住 93%。
4. **Progressive disclosure**：只给轻量标识符（文件路径、存储查询、web 链接），运行时按需加载。MCP 工具定义占上下文 1%–5% 时改 `search_tools` 元工具；Anthropic Tool Search（`defer_loading: true`，regex/BM25 搜索，每请求最多 10,000 延迟工具，官方称 5 个 server 约 55k token 场景可减 85%+）；Code Execution with MCP（150K→2K token，−98.7%）；程序化工具调用把多次往返折进一个沙箱脚本。
5. **Sub-agent isolation**：独立干净窗口探索数万 token，只回传约 1,000–2,000 token 摘要。失败模式是**摘要边界丢失**——建议子代理直接写文件再回传轻量引用，避免传话游戏。
6. **Prompt caching**：稳定前缀放最前不变、变化任务放后；`cache_control` TTL 5 分钟/1 小时；**只降成本不减 token 数**；tool result clearing 会使前缀失效（`clear_at_least` 保证清得够多）；保留 thinking blocks 可命中。

**为什么必须做——Context Rot**：Anthropic 指出退化是**斜坡而非悬崖**；Chroma（2025-07-14，18 个模型）受控实验：所有模型随输入变长一致下降，单个 distractor 就降性能且多 distractor 叠加放大，连「重复单词」这类平凡任务也非均匀退化；LongMemEval 上聚焦 prompt（~300 token）全面优于完整 prompt（~113k token）。

**典型场景**：数十万 token 的代码迁移与深度研究；工具定义占满上下文的 MCP 主机；跨会话延续但不塞全历史；高并发成本敏感且有稳定系统前缀的 API 调用。生产故障清单：上下文投毒（检索内容中的注入指令被当政策）、干扰、耗尽、多 Agent 冲突、检索噪音、系统提示膨胀、压缩保真度损失。

**代表项目/工具**：Claude Code（`/compact` `/clear` `/context` `/autocompact 500k`）、Anthropic API context editing/compaction/memory tool/prompt caching、LangChain Middleware（summarization/memory/skills/delegation/guardrails/steering）、Deep Agents 虚拟文件系统、MCP progressive discovery、Manus 六技术栈（offload/reduce/compact/summarize/retrieve/isolate）、Pi / OpenCode Compaction Agent。

**来源**：Anthropic《Effective context engineering for AI agents》《How we built our multi-agent research system》《Code execution with MCP》《Equipping agents with agent skills》· Chroma《Context Rot》· Anthropic 平台文档（context editing / compaction / prompt caching）· MCP 客户端最佳实践。

**与三方向关联差异**：与多 Agent 的关系最紧——Anthropic 子代理架构本质是「用空间换质量」，token 用量解释 80% 性能差异；与 KV Cache 互补（prompt caching 降重复前缀费用，KV 复用降 prefill 计算）；自主任务离不了它——长程前提而非锦上添花。**本文与 v2 的 KV 专题不重复**：那边讲模型侧 KV 张量管理，这边讲上下文策略层。

---

<a id="3"></a>
## ③ 长时记忆系统

**定义**：LLM 无状态，agent 的记忆都是代码替它存下并在需要时放回 prompt 的东西。**CoALA 分类**（arXiv:2309.02427, TMLR 2024）：工作记忆（当前决策周期的活跃信息，是跨 LLM 调用持久的数据结构，prompt 只是其子集）+ 三类长期记忆：**情景**（轨迹、事件日志、对话片段）、**语义**（用户画像、领域知识、实体关系；RAG 是只读语义记忆）、**程序**（如何行动：权重中的隐式 + system prompt/tools/code/skills 中的显式）。工程常用切分：短期（in-context）vs 长期（cross-session，需显式写入与检索）。

**核心能力（记忆系统要回答的七个问题）**：写路径（何时写/写什么/去重与 ADD-UPDATE-DELETE）→ 表示（向量、时序知识图谱、分层块、多层语义图）→ 读路径（语义检索、图多跳、时间窗、混合检索、主动检索决策）→ 冲突/过期消解（`valid_from`/`valid_to`、派生结论级联失效）→ 遗忘与整合（剪枝、episodic 巩固为 semantic）→ 隔离与共享（user_id 分区 vs 全局事实）→ 成本/延迟。
四种写入控制权：Mem0「替你写」（开环 LLM 事实抽取）、Letta「自己写」（闭环 agent 自编辑块）、Zep/Graphiti「LLM 辅助写」（实体/边抽取 + 时间失效）、原生 SQL「不写，查询时才压缩」。CoALA 警告：让 agent 写**程序性记忆**比写情景/语义显著更风险，Voyager 用可执行可版本化代码 skill 库缓解。

**代表项目**：
- **Mem0**：向量+图混合、LLM 事实抽取；官方称压缩约 80% 记忆、省 90% token、p95 1.4s。注意：图记忆已移出开源 SDK 转付费平台；按 user_id 分区使跨用户共享/全局事实/过期管理弱；第三方复评称每次查询塞多达 200 条（约 7,000 token）。
- **Zep / Graphiti**（Apache 2.0）：时序知识图谱，每条边带 `valid_from`/`valid_to` 双时态，能答「某事实在特定时间窗口是否为真」；三层图（episode / semantic entity / community）。代价：写时图构建成本高（大型语料数小时、多次 LLM 调用；Mem0 团队称 Zep 记忆 60 万+ token/对话 vs Mem0 1,764）、刚入库可能要等后台处理。
- **Letta**（主归类，v2 已提及此处补全）：OS 虚拟内存隐喻，三层 core/recall/archival；agent 通过 `core_memory_append/replace`、`memory_rethink`、`archival_memory_search/insert` **自主决定存什么**；memory blocks 有 label/description/value/limit、可 read_only、**可多 agent 共享**（supervisor/worker 的 task_queue 块、交接上下文块），新版用云端 Git 仓库 + MemFS 共享文件与 skills；Sleeptime Agents 后台重组记忆。定位是「把 agent 当持久实体」——记忆即状态而非记忆即检索，写错的状态重启后照样错。
- **Cognee**：图-向量-关系三存储统一（SQLite + LanceDB + Ladybug，可换 Neo4j/Neptune）；ECL 管道（Extract→Cognify→Load，v1.0 主 API `remember`/`recall`/`improve`/`forget`）；**memify** 修剪陈旧节点、强化频繁连接、按使用信号重加权边；可选 RDF/OWL 本体校验（fuzzy match 0.80 cutoff）把「car manufacturer/automobile maker」归并规范节点；14 种检索模式（GRAPH_COMPLETION/CoT 图遍历/NL→Cypher/TEMPORAL）。
- **其他**：LangMem（与 LangGraph 强耦合）、Supermemory；区别于 GraphRAG/LightRAG——后者从静态语料单次批量构图，非从增量交互构图。

**基准与失败模式（2026 共识）**：LoCoMo、LongMemEval（500 题，含 knowledge-update/temporal/multi-session/abstention）、DMR、MemoryAgentBench、STALE、MemoryArena（arXiv:2602.16313）。
**读榜警告**：① 各厂商自测都显示自己赢，仅把 answerer 从 gpt-4o-mini 换成 gpt-4.1-mini 就能移动约 10 分；② 测量漂移可超过系统间差距（同配置 26 小时后 92.73%→90.52%，Δ−2.21，而前三名差 0.71）；③ LoCoMo 独立审计发现 6.4% 答案键错误、LLM 裁判接受多达 63% 故意错误答案；④ **「直接把对话贴进去」常赢过记忆层**（Mem0 论文全上下文基线约 72.9% 高于所有受测记忆系统；Letta filesystem agent 用基础文件操作在 LoCoMo 得 74%）；⑤ 静态检索 ≠ 在环利用：LoCoMo 90%+ 的系统在 MemoryArena 多会话决策上只有 40–60%。
**八类失败**：事实更新/过期（最强基线「当前状态」准确率仅 20.5%，显式 supersession 也只提升 1.8x）、冲突消解与级联失效（CEO 换了但「张三负责签字」没改；多跳冲突消解 ≤7%；**这不是检索失败——两个值都返回了，修法须在写路径与表示**）、错归属（同名参与者最难）、迟到、摘要边界丢失、写入时压缩根本缺陷（抽取时不知第 400 轮查什么）、检索噪音/跨用户分区、基准本身失效（LoCoMo/LongMemEval 设计于 32K 时代，平均仅约 4.7 次 fact-update）。

**来源**：CoALA arXiv:2309.02427 · MemGPT arXiv:2310.08560 · Generative Agents arXiv:2304.03442 · Voyager arXiv:2305.16291 · LongMemEval arXiv:2410.10813 · Zep arXiv:2501.13956 · Memory 综述 arXiv:2512.13564 · MemoryArena arXiv:2602.16313 · 各项目官方文档。

**与三方向关联差异**：记忆通过检索**进入**上下文工程（所有记忆必须经上下文窗口这个瓶颈才能影响行为）；Letta shared blocks 与 Cognee shared memory 把记忆当多 Agent 协调原语；跨会话连续性是 L5 自主性的前提。**v2 未重复 Letta 细节，此处为其主归类**。

---

<a id="4"></a>
## ④ 工具与 Agent 通信协议

**定义与分工**：解决「连接」问题——agent 怎么连工具（MCP）、连别的 agent（A2A）、连 UI（AG-UI）、进编辑器（ACP）。均不规定内部编排，也不替代 harness。

### MCP（Model Context Protocol）
Anthropic 2024-11 提出，现由 Agentic AI Foundation（Linux Foundation）治理。原语：`tools` / `resources` / `prompts`；JSON-RPC 2.0 over stdio 或 Streamable HTTP。**版本演进**：2025-03 Streamable HTTP + OAuth 2.1 + 工具注解 → 2025-06 去 batching + 结构化输出 → 2025-11 OIDC Discovery → **2026-07-28 最大修订**：协议层无状态（废 initialize 握手与 Session-Id，元数据随 `_meta`）、`Mcp-Method`/`Mcp-Name` 强制路由头、MRTR 取代长 SSE、列表带 `ttlMs`/`cacheScope`、Extensions 一等公民（MCP Apps/Tasks）、W3C Trace Context 标准化、授权加固（RFC 9207 `iss`、PKCE）。下一版目标 2027-03-30。场景：IDE 接日历/Notion/DB/Figma、企业跨库查询、本地 stdio 凭据、远程 HTTP 绑 127.0.0.1 校 Origin。来源：modelcontextprotocol.io · 规范版本历史 · 2026-07-28 RC 博文。

### A2A（Agent2Agent）
Google 提出捐赠 Linux Foundation，Apache 2.0。**Agent Card**（`/.well-known/agent-card.json`，可 JWS+JCS 签名）+ **Task**（8 状态：SUBMITTED/WORKING/INPUT_REQUIRED/AUTH_REQUIRED/COMPLETED/FAILED/CANCELED/REJECTED，终态不可重启，`contextId` 串会话）+ Message/Part/Artifact；三种绑定 JSON-RPC / gRPC / REST，流式 SSE，长任务 webhook（防 SSRF/重放）。**v1.0.0 于 2026-03-12、v1.0.1 于 2026-05-28**，破坏性变更含操作重命名、枚举 SCREAMING_SNAKE_CASE、`google.rpc.Status` 错误模型。场景：跨厂商发现与调用、agent 市场。**与编排差异**：A2A 是跨组织/进程互操作，编排是进程内控制流。来源：agent2agent.info · a2a-protocol.org What's New v1。

### AG-UI（Agent-User Interaction Protocol）
CopilotKit 主导，事件驱动标准化 agent 后端 ↔ UI 前端。SSE（也有 HTTP+Protobuf），**1.0 定义 31 种事件、8 家族**：运行生命周期、文本消息、工具调用、状态（STATE_SNAPSHOT/DELTA + RFC 6902）、推理、活动、子 agent、透传。支撑流式对话、生成式 UI（A2UI/MCP Apps/MCP-UI）、共享状态、前端工具、HITL interrupt/resume、多模态、用户实时 steering。1.0 有规范 + JSON Schema + TS/Python/.NET SDK，30+ 集成。**注意**：A2UI 是生成式 UI 描述规范，AG-UI 是运行时双向连接。来源：docs.ag-ui.com · AG-UI 1.0 博文。

### ACP（缩写歧义严重）
当前多指 **Zed 的 Agent Client Protocol**（Apache 2.0，2025-08 随 Gemini CLI 集成发布，JetBrains 2026-02 联合维护）：仿 LSP，JSON-RPC over stdio，共享 MCP content blocks，新增 diffs/plans/permission requests；客户端在 `session/new` 把自有 MCP servers 传给 agent。支持 Zed/JetBrains/VS Code/Neovim/Emacs；agents 含 Gemini CLI、Claude Code、Codex CLI、Cursor、Copilot、Cline、Goose 等。**与 A2A 差异**：ACP 是「程序驱动一个 agent 并参与每轮」，A2A 是「外包任务给另一 agent 自行完成」。**历史坑**：IBM/BeeAI 的 Agent Communication Protocol（同名）2025-08 归档并入 A2A；另有 AGNTCY Agent Connect Protocol（2026-04 归档）、Agentic Commerce Protocol、ERC-8183 也叫 ACP——旧文所说「ACP 的 REST 优于 A2A 的 JSON-RPC」指已消亡版本。来源：agentclientprotocol.com · zed.dev/acp。

### Tool Search / 渐进式工具发现
工具目录一大，全量 schema 烧 token 且降选择准确率。Anthropic Tool Search（2025-11-24）：`defer_loading: true` + `tool_search_tool_regex`/`bm25` + `tool_reference`；每请求最多 10,000 延迟工具，默认返回 5 个；官方称 5 个 server 约 55k token 场景减 85%+，典型只加载 3–5 个；Claude Code `ENABLE_TOOL_SEARCH`（默认延迟定义达上下文 10% 激活）。注意延迟工具不能带 `cache_control`（400）。启发式：工具 ≥10 个、定义 >10k token、多 MCP server 聚合时启用。配套 Code Execution with MCP、程序化工具调用、context editing、prompt caching。来源：Anthropic 工具搜索文档 · 管理-context 文档。

### MCP Gateway 与安全
Gateway 位于 agent 与多个 server 间：工具聚合/联邦、身份与凭据注入、访问控制、审计、限流、工具搜索、沙箱执行。**Registry ≠ Gateway**：registry 是「批准了什么」的目录，gateway 是「每次调用时执行」，官方 registry 只收公开元数据不审核。代表：Docker MCP Gateway（隔离容器）、agentgateway（Linux Foundation，Rust，MCP+A2A+LLM 统一代理，Cedar 策略/RBAC/JWT/OTel）、IBM ContextForge、Lasso（插件+脱敏）、Kong AI Gateway、AWS Bedrock AgentCore Gateway（Cedar）、Permit（信任滑块/ReBAC/指纹漂移检测）。威胁：工具投毒/遮蔽/rug pull（OWASP MCP03）、间接提示注入（CVE-2026-13341 Kong MCP server：User-Agent 埋指令→日志→助手读取时凭据被渲染成外链图片）、MCP Inspector CVE-2025-49596（CVSS 9.4）、Windsurf CVE-2026-30615、STDIO 设计缺陷（影响四语言 SDK，11 个 registry 中 9 个未审核接受恶意提交）。实测：12 框架×18 模型×45 场景 9,720 格，总体攻击成功率 22.9%，框架层无有意投毒防御，模型间 0.4%–49.7%。缓解：视为不可信输入总线、禁未签名 manifest、工具名加命名空间、mTLS 短证书、stdio 跑 gVisor `--net=none`、约束 sampling、按头 allow-list、全帧审计入 SIEM、限出站、钉版本。来源：OWASP MCP Top 10 · CSA 研究笔记 · Zero Trust for MCP。

**与三方向关联差异**：协议是层与层之间的接口标准，不规定 harness 内部循环；A2A 的 INPUT_REQUIRED/AUTH_REQUIRED 是无人值守流程的协议级挂起点；与 KV Cache 无直接关系。

---

<a id="5"></a>
## ⑤ Skills 与插件生态

**定义**：Anthropic 2025-10 随 Claude 推出，**2025-12 升格开放标准**（agentskills/agentskills，Apache 2.0）。一个 Skill 是文件夹：核心 `SKILL.md`（YAML frontmatter 必含 `name`/`description`）+ 可选 `scripts/`/`references/`/`assets/`。

**核心机制：Progressive Disclosure 三层加载**——L1 发现：启动仅预载所有 Skill 的 name+description（单个约 50 token，上百个也仅几千）；L2 激活：任务匹配后加载完整 SKILL.md 正文；L3 执行：按指引按需读脚本/参考文件。**`description` 是路由器**——agent 判断是否触发的唯一依据，需写清「Do X. Use when the user asks for Y or Z」；空泛会让 Skill 永不触发，甚至成为包装后的危险工具。

**与其他机制分工**：规则文件（CLAUDE.md / AGENTS.md / .cursor/rules/*.mdc / .clinerules）每次会话整份读、放始终适用的短约束（官方建议每份 ≤200 行，多步骤流程移入 Skill）；Skill 提供「一类活怎么做」的流程与参考；MCP 提供连接外部系统的工具面；Plugin 把 Skill/slash command/subagent/hook/MCP server 打成一包（`marketplace.json`）；Subagent 在独立上下文执行。**一句话**：MCP 让 agent 连上数据，Skill 教 agent 如何运用数据。

**跨工具支持与目录坑**：据 2026-03/04 社区统计 32–33+ 产品读同一份 SKILL.md（Claude Code/Codex/Cursor/Copilot/VS Code/Gemini CLI/Junie/Kiro/Goose/Cline/Zed/Amp/OpenCode 等）。**目录约定 2026 年变化**：厂商中立 `.agents/skills/` 被多数读取，但 Claude Code 只读 `.claude/skills/`，多工具团队可能需两份；同 Skill 放两处会使行为依赖目录顺序。`AGENTS.md` 正成为跨工具事实标准，Claude Code 用 CLAUDE.md 并可读 AGENTS.md。

**分发与市场**：四种路径——拷进仓库（你拥有）、插件市场（发布者拥有、可自动更新）、skills CLI（`npx skills add`）、经 MCP 以资源发布（MCP Skills 扩展 2026-09 定稿，FastMCP 4.2 已加 server 端 catalog）。主要市场：skills.sh（Vercel）、Claude 官方插件市场、Cursor Marketplace、CAPA（`capabilities.yaml` + `capabilities.lock` SHA 锁定，分发到 35+ agent）、SkillAgent（索引约 15,000 条，MCP 接口 search/get/install）。
**风险**：「Listing is not vetting」——主流注册表基本不审核内容，只验证域名/仓库归属；**Stage 3 的 `scripts/` 才是真正以你的权限运行的代码**，装第三方 Skill 前应审文件夹而非只看页面、锁版本；Claude Code 有 `allowed-tools` 预批准、需工作区信任才应用项目级 hook。

**来源**：agentskills/agentskills · agentskills.io · Anthropic《Equipping agents for the real world with agent skills》· SkillMD 指南 · Skillry / Ideart 对比 · CAPA · SkillAgent。

**与三方向关联差异**：Skills 是 harness 之上的能力内容与分发层，不决定「谁调谁」；progressive disclosure 与上下文工程同源（同一思想在流程知识上的应用）；被编排器/harness 按需加载；与 KV Cache 无直接关系。

---

<a id="6"></a>
## ⑥ Agent 安全、权限与治理

**威胁清单**：OWASP Top 10 for Agentic Applications（2025-12-09，2026 版）——ASI01 目标劫持 / ASI02 工具滥用 / ASI03 身份与特权滥用（confused deputy）/ ASI04 供应链 / ASI05 意外代码执行 / ASI06 记忆与上下文投毒 / ASI07 不安全的 agent 间通信 / ASI08 级联失败 / ASI09 人机信任利用 / ASI10 失控 agent。OWASP MCP Top 10（MCP1–10:2025）另列 token 管理、scope creep 提权、工具投毒、命令注入、上下文载荷注入、影子 server 等。LLM01:2026 把 **致命三要素**（私有数据访问 + 摄入不可信内容 + 对外通信）与 Meta **Rule of Two**（三者全占须逐次人工批准）写成预部署检查。权威机构：NIST AI 100-2 E2025、CISA/FBI/NSA/ACSC 五眼 2026-05 联合指引、NIST NCCoE 2026-02 草案（OAuth/OIDC/SPIFFE/SCIM 做 agent 身份）。

**权限模型 allow/ask/deny（Claude Code 为最完整公开实现）**：规则语法 `Tool` 或 `Tool(specifier)`（如 `Bash(git commit *)`、`Read(./.env)`、`mcp__github__get_*`）；**评估顺序固定 deny → ask → allow，首个匹配决定，特异性不改变顺序**（宽 deny 不能被更窄 allow 挖例外）；裸工具名 deny 会把工具从上下文移除；**Hooks 先运行**，allow 的 hook 不跳过 deny/ask；权限模式 default/acceptEdits/plan/auto（分类器审查 shell/网络）/dontAsk/bypassPermissions（仅容器 VM）；**规则由 harness 强制执行而非模型**——prompt/CLAUDE.md 说明不改变规则；托管设置不可覆盖；与沙箱协同（权限管「能用哪些工具/文件/域」，沙箱做 OS 级隔离）。Managed Agents 的 permission policy：`always_allow`/`always_ask`/`auto`，每事件带 `evaluated_permission` 与 `reason_code` 供审计；**只有 `user.message` 被当作用户意图**，工具结果/网页/MCP 响应/线程间消息都不是。

**Guardrails vs Policy Engine（关键区分）**：Guardrails 分布在输入/检索/工具/输出各阶段，擅**检测**（正则、分类器 20–50ms、宪法自检 500ms–2s 非确定性、运行时监控），本质是概率性的；Policy Engine（OPA/Rego 图灵完备、Cedar 非图灵完备可形式化验证子毫秒、Oso ReBAC、Casbin 嵌入式）对结构化请求 `(principal, action, resource, context)` 返回**确定性、可复现、可审计**的 permit/deny。核心论断：**guardrails 是好检测器但不是好裁决者，确定性策略引擎应拥有最终裁决权**。推荐分层：硬限制层（Casbin 亚毫秒）→ 结构授权层（OPA/Cedar 1–5ms）→ 语义分类层（仅高风险动作调 LLM，输出须过确定性阈值）→ 人审；PEP 只执行不裁决，PDP 与 PEP 分离；每次决策记 policy hash/rule id/reason_code；策略 git 版本化 + CI 单测 + decision delta。
**反模式**：把策略写进 prompt 让模型「遵守」；策略引擎只记日志不执行；各团队自写互不协调的 OPA 规则。

**审计轨迹**：不可变、签名、可溯源——记 agent 身份、委托用户、工具调用与参数、策略评估结果、上下文变更、人工批准/拒绝、最终副作用，进 SIEM。MCP 2026-07-28 已标准化 W3C Trace Context（`traceparent`/`tracestate`/`baggage`）可串单一 span 树；A2A 要求任务可审计；AG-UI 传 reasoning/tool 事件；Claude 以 `evaluated_permission`/`reason_code` 入审计。ASI10 建议签名行为清单 + 持续验证 + kill-switch + 凭据吊销。

**来源**：OWASP Agentic Top 10 · OWASP MCP Top 10 · LLM01:2026 · Anthropic/Claude Code 权限文档 · OPA · Cedar · CSA 研究笔记。

**与三方向关联差异**：安全治理是**横切层**，跨协议（OAuth/headers/签名 Agent Card/interrupt/permission request）、harness（本地 allow/ask/deny + 沙箱）、编排（跨 agent 授权传递、审计拼接、策略闸门）、gateway（网络层最终裁决）。ASI07 正是编排层信任链失效，ASI08 是编排放大效应；权限门密度决定 autonomy 上界。

---

<a id="7"></a>
## ⑦ 执行沙箱与工作区

**定义**：隔离、一次性、通常有状态的计算环境，agent 在其中运行生成代码/壳命令/改文件/控浏览器，副作用被限制在沙箱内而不落到宿主或生产系统。「工作区」变体额外提供跨步骤/跨会话存活的持久文件系统（仓库、依赖、草稿）。

**核心能力**：隔离强度分层（容器 namespaces 共享内核 / gVisor 用户态内核系统调用拦截 / Firecracker-Kata 微VM 独立内核硬件虚拟化 / WASM-V8 语言运行时隔离）→ 生命周期（创建/启停/暂停恢复保留内存与进程/快照/克隆 fork/空闲超时）→ 工作区操作（shell/PTY/文件读写/包管理/端口暴露与隧道）→ 网络与凭据（默认拒绝出站、白名单、**凭据经安全代理注入使秘密不进沙箱运行时**）→ 资源限制（CPU/内存/磁盘/时间/WASM fuel）→ 状态与检查点（文件系统快照、内存快照、从某点 fork、编码任务的 Git checkpoint）。

**代表项目**：E2B（Firecracker 微VM/会话，Apache-2.0 核心，暂停恢复、快照、Code Interpreter/Desktop SDK，厂商称已跑 30 亿+ 沙箱）、Daytona（微VM/容器/含 GPU，支持 pause 与 fork 运行中的 VM 做 branch-and-select）、Docker Sandboxes / Cloud Sandboxes（2026 推出，每会话微VM + 私有 Docker daemon，官方论点「容器不是为 agent 工作负载设计的」）、LangSmith Sandboxes（硬件虚拟化微VM，快照 + CoW fork、blueprints、Auth Proxy、WebSocket 持久会话）、Cloudflare Sandboxes（Containers 微VM + Dynamic Workers，边缘部署、快照热启、出口代理）、Modal（gVisor 容器/VM，serverless CPU/GPU）、Vercel Sandbox（Firecracker，停会话默认文件系统持久化）、gVisor（不需嵌套虚拟化，高密度打包，兼容缺口是主要代价；腾讯称日均数百万 gVisor 沙箱用于 Agentic-RL）、Firecracker（KVM 微VM，约 125ms 启动 + 快照恢复）、WASM（毫秒启动、亚 MB 内存，但无完整 OS/无 apt/无 shell，适合小工具调用而非开发环境）。
**文件即工作区与 Git checkpoint** 是独立子方向：browser-use 用 profile 文件存登录态；JuiceFS 描述「agent 一切状态都可表示为文件」、pod 重建而状态留在共享 FS；Git checkpoint 每次动作记录工作区状态以便 rewind/branch/bisect，有设计提出每动作一个「agent commit」并把动作记录与环境效果哈希放平行 Git 仓库；timefork（每工具调用 CoW 检查点，约 1s fork）、Redis Agent Filesystem。

**来源**：E2B / Daytona / Docker / LangSmith Sandboxes / Cloudflare Sandboxes 官方文档 · gVisor / Firecracker 项目文档 · LangChain《6 Best AI Agent Sandboxes》对比（四个选型问题：代码拿到什么权限、凭据与网络策略在哪、什么必须存活、谁管理基础设施）。

**与三方向关联差异**：沙箱不是推理优化（与 KV 无关，沙箱重启不保留 KV）；相对编排，它决定「在哪做、能影响什么」，fork 沙箱支撑并行探索但提供物理基底而非控制流；相对自主任务，它限定爆炸半径——**安全边界是沙箱，不是 prompt**。

---

<a id="8"></a>
## ⑧ Agent 可观测与评测

**定义**：可观测 = 把 agent 多步运行中的模型调用、工具调用、检索、决策、延迟、成本、错误记录为结构化 span/trace，使坏结果可回溯到致因步骤；评测 = 按 rubric/数据集/基准对行为（输出、轨迹、环境结果）打分，判断变更是改进还是退化。

**核心能力**：Tracing（span 树：嵌套 LLM 调用、execute_tool、检索、handoff、轮次，带输入输出/时长/成本；多轮归为 thread）→ 标准化（OTel GenAI semconv `gen_ai.*`：`invoke_agent`/`chat`/`execute_tool`/`plan`；OpenInference span kinds LLM/CHAIN/TOOL/RETRIEVER/EMBEDDING/AGENT；**截至 2026 末仍为 Development 状态**，已移到独立 `semantic-conventions-genai` 仓库，属性名跨版本变过——钉版本）→ Evaluation（离线数据集/回归套件、在线 LLM-as-judge + code evaluator + 人工标注；术语 task/trial/grader/transcript/outcome、pass@k vs pass^k）→ Monitoring（每步/每会话成本、p95 延迟、错误率、工具循环数、回退数、升级率、完成率、失败聚类）→ **Trajectory evaluation**（评工具调用序列与参数而非只看最终答案——agent 可能答案合理但路径错误/不安全/声称成功而系统状态未变）。
**Agent 专属指标**：reasoning depth（156 步说明任务过复杂或 thrashing）、backtracks（每会话 3 次正常、每会话都 3 次说明计划坏了）、per-tool error rate（常用工具 32% 严重）、loop count、failed subgoals、cost per span/conversation、groundedness、task completion（「返回消息」≠「完成目标」）。

**代表工具**：Langfuse（MIT 核心，自托管/云，tracing + prompt 管理 + 数据集 + eval + LLM-as-judge + 标注队列 + CI 实验门，OTel-native，ClickHouse 异步摄取）、LangSmith（商业，traces/eval/标注队列/部署/自动失败聚类 Engine，深集成 LangChain 但框架无关）、Arize Phoenix（开源，OTel/OpenInference-native，eval-first，RAG 检索分析强）、Braintrust（eval-first 商业）、AgentOps（SDK+SaaS，会话回放、时间旅行调试、成本跟踪，装饰器 span SESSION/AGENT/OPERATION/WORKFLOW/TOOL/GUARDRAIL）、Langtrace/Helicone/Opik/Laminar/Datadog（OTel/gateway/APM 路线；gateway 只看调用不看完整 agent 树）。**基准在 v2 已详述**（SWE-bench / Terminal-Bench / WebArena / OSWorld / τ-bench / GAIA / AgentBench / AndroidWorld），此处仅作评测参照，不重复。

**来源**：OpenTelemetry GenAI semconv · OpenInference · Anthropic《Demystifying evals for AI agents》· 各平台文档。

**与三方向关联差异**：多 Agent 的 handoff 靠轨迹评测覆盖（约定：每个 agent 自带 `gen_ai.agent.name`，且由**调用方**发出 `invoke_agent` span，才能重建调用图）；自主任务若无评测，与「听起来正确」无法区分——**评测是约束自治的反馈回路**；与 KV 的关系仅是测量 prompt cache 命中/成本/延迟，不实现优化。

---

<a id="9"></a>
## ⑨ AgentOps 与持久执行

**定义**：让 agent 运行能扛过进程崩溃、部署、重启与长时间等待的运维运行时，并提供检视/取消/暂停/恢复/fork 控制。**持久执行**把每步结果记入持久日志或事件存储；恢复时已完成步骤从记录重放，从第一个未完成步骤继续而不重做。相关概念：checkpoint/resume、fork、event sourcing、session persistence。

**核心能力**：步骤日志与确定性重放（每步模型/工具调用包成 durable step，重启复用记录结果而非再调模型；步骤外代码须确定性）→ 持久定时器、信号与 HITL（等数小时/数天审批不占计算，靠 signal 恢复）→ 重试、幂等键、并发与限流 → fork/rewind/branch（从检查点分叉测另一 prompt 或跑并行分支；LangGraph 用 checkpoint ID + `update_state` 做时间旅行）→ 会话/线程持久化 → OTel 导出。

**代表项目**：**Temporal**（事件历史由 Temporal Service 持有，workflow/activity/signal/timer，多语言 SDK，需自建服务与 DB，长流程编排最成熟）、**Restate**（journal + 单二进制内嵌 KV，durable functions/Virtual Objects/durable RPC，厂商称每 durable action P99 &lt;10ms，Replit Agent 迁移后跑数千 durable 步）、**DBOS**（checkpoint 存你自己的 Postgres，DB 即编排器无独立组件，集成 OpenAI Agents SDK/Pydantic AI/LlamaIndex/Google ADK/Vercel AI SDK）、Inngest/Trigger.dev/Hatchet/Vercel Workflow/Cloudflare Workflows（serverless/事件驱动变体）、LangGraph checkpointer + Store（每 thread 检查点 + 跨 thread KV，短期线程记忆与长期跨线程记忆）、AWS Lambda durable functions / Google Agent Executor（云托管）。

**来源**：Temporal / Restate / DBOS / LangGraph 持久化文档 · OpenAI Agents SDK 与 Pydantic AI 的 durable execution 集成。

**与三方向关联差异**：与 KV 互补——durable 重放复用**已记录的模型输出**不要求原 KV 常驻，KV 让剩余调用更便宜；与编排——编排是控制图，持久执行是其下的可靠性 runtime，不决定角色/拓扑/路由（LangGraph 把两者合在一层）；与自主任务——**短任务用 checkpoint，跑得比部署周期长的任务需要运行时级保证**；fork/resume 还支持对自主计划做反事实探索。

---

<a id="10"></a>
## ⑩ GUI / Computer-Use 与多模态 Agent

**定义**：通过屏幕（截图/DOM/无障碍树/视频/音频）感知并以图形界面（鼠标/键盘/触摸/浏览器 CDP）行动的 agent，替代或补充结构化 API。分支：浏览器 agent、computer-use（桌面 OS）、mobile agent、voice agent、广义多模态 agent。

**核心能力**：感知（截图/pixel grounding、DOM/无障碍树、OCR、ScreenSpot 视觉定位、摄像头/音频）→ 动作（点击/输入/滚动/缩放/拖拽、CDP、移动端 tap/swipe、批量动作）→ 规划与 grounding（长程分解、状态跟踪、循环与错误恢复）→ 安全（客户端在用户可控环境执行、域白名单、重大动作人工确认、截图提示注入分类器、沙箱桌面）→ 语音专属（流式 STT、轮次检测、barge-in、低延迟 TTS、全双工、通话中工具调用、电话集成）。

**代表项目**：浏览器——browser-use（MIT，Python/TS，约 78k–120k stars，1.0 架构=持久 Python REPL + 裸 CDP、模型写代码；云隐身浏览器）、Browser Harness（单工具裸 CDP）、Browserbase/Steel/Hyperbrowser/Cloudflare Browser Run。Computer-use 模型——Anthropic computer-use toolset（17 成员工具、客户端执行）、OpenAI Responses API computer-use、Google Gemini Computer Use；**三家都要求应用提供并执行环境，模型本身不跑桌面**。开源栈——UI-TARS（1.5-7B OSWorld 42.5%）、OpenCUA-72B（45.0%）、GUI-Owl / Mobile-Agent-v3（AndroidWorld 73.3%）、Agent S3（自报 72.6%，过 OSWorld 人类基线 72.36%）、UFO³、Holo3。移动端——Mobile-Agent-v3/v3.5（Android/Ubuntu/macOS/Windows）、AndroidWorld/MobileWorld 基准。语音——级联栈（STT→LLM→TTS）或 speech-to-speech；OpenAI Realtime、Gemini Live、Grok Voice；编排框架 Pipecat/LiveKit Agents/Vapi/Retell/ElevenLabs；Twilio/SIP 电话。前沿——StreamingVLM（MIT Han Lab+NVIDIA，注意力锚 + 16 秒视觉窗口 KV 缓存，单 H100 8fps 无限长流）、Apple StreamBridge、MiniCPM-o 4.5 Omni-Flow（视频流与音频流对齐同一时间轴）。
**典型场景**：无 API 的遗留门户、跨应用桌面工作流、登录后填表与抓取、移动端任务（预订/消息/设置）、客服与外呼语音、通话中让 agent 浏览网页。

**来源**：OSWorld / WebArena / AndroidWorld / ScreenSpot-Pro / Full-Duplex-Bench v3 / τ-Voice 项目与基准 · browser-use 文档 · 三家 computer-use 官方 API 文档 · 全模态交互调研。

**与三方向关联差异**：GUI agent 可成为编排图中的一个 worker（语音 agent 把浏览器任务委派给 browser-use），自身有独立 agent 循环；与自主任务——**最通用也最慢的动作通道，常见升级顺序：搜索 → API → 浏览器 → 完整 computer use**；与 KV——截图密集多轮使长视觉上下文的成本/延迟真实存在，语音 agent 的延迟预算更直接受 KV 与推理延迟影响。**OSWorld 2.0（2026-06，长时程多应用）把静态单应用接近饱和的分数打了回去——长程仍是短板。**

---

## 11. 跨方向选型速查

| 想解决什么 | 去哪个方向 | 首选工具/标准 |
|---|---|---|
| 把模型变成可运行 agent 的完整工作台 | ① Harness | Claude Agent SDK / Deep Agents / MAF HarnessAgent |
| 长对话/长任务上下文爆了 | ② 上下文工程 | compaction + offload + 子代理隔离 + prompt caching |
| 跨会话记住用户与事实 | ③ 长时记忆 | Letta（自编辑）/ Mem0（快速叠加）/ Graphiti（时序多跳）/ Cognee（本体） |
| 接外部工具 / 跨厂商 agent / 接 UI / 进 IDE | ④ 协议 | MCP / A2A / AG-UI / ACP（Zed）——注意 ACP 缩写歧义 |
| 工具太多占满上下文 | ④ Tool Search | `defer_loading` + regex/BM25 发现 + Code Execution with MCP |
| 教 agent 一类活怎么做并跨工具复用 | ⑤ Skills | SKILL.md + progressive disclosure（审 `scripts/`） |
| 规定绝不能做什么、每次调用前把关 | ⑥ 安全治理 | allow/ask/deny + OPA/Cedar + gateway + 审计轨迹 |
| 运行不可信代码、要 fork 与快照 | ⑦ 沙箱 | E2B / Daytona / LangSmith Sandboxes / gVisor / WASM |
| 搞不清 agent 为什么错了 | ⑧ 可观测 | Langfuse / Phoenix + OTel GenAI + 轨迹评测 |
| 任务跑得比部署周期还长 | ⑩ 持久执行 | Temporal / Restate / DBOS / LangGraph checkpointer |
| 没有 API，只能操作界面 | ⑨ GUI/多模态 | browser-use / computer-use / mobile agent / voice agent |

---

## 12. 证据口径与风险提示

1. **版本快变**：MCP 最新基线 2026-07-28（协议层无状态化），下一版目标 2027-03-30；A2A v1.0.1（2026-05-28）；AG-UI 1.0；ACP 指 Zed 版本。**落地前核对客户端支持矩阵**；ACP 有 5 个不同规范同名。
2. **OTel GenAI semconv 仍 Development**，属性名跨版本变过——钉 instrumentation 版本。
3. **厂商自报普遍**：E2B「30 亿沙箱」、Langfuse 延迟、各 benchmark 分数、Skill 支持数量多为自报或社区统计；采购前对照当前文档/第三方复现。
4. **记忆基准不可信到可作排名**：测量漂移可超过系统差距，LoCoMo 6.4% 答案键错误、裁判接受 63% 故意错误答案；优先用 LongMemEval knowledge-update + STALE + 自建集。
5. **Supply chain 是真实攻击面**：注册表不审核内容，Skill 的 `scripts/` 以用户权限运行；11 个 MCP registry 中 9 个未审核接受恶意提交。
6. **传统 APM 不够**：agent 失败多为语义失败（错答案、幻觉、声称完成），需轨迹评测与 pass^k 一致性指标。
7. **许可**：DBOS / Restate / Temporal 许可与运维足迹不同（MIT/BSL 等）需法务核对；Dify Apache 2.0 附竞争云服务限制。

---

## 13. 主要来源索引

**Harness / 上下文 / 记忆**：LangChain《Anatomy of an Agent Harness》· Wikipedia Agent harness · Microsoft Learn MAF · Anthropic《Effective context engineering》《Effective harnesses for long-running agents》《Demystifying evals》· Chroma《Context Rot》· CoALA arXiv:2309.02427 · MemGPT arXiv:2310.08560 · LongMemEval arXiv:2410.10813 · Zep arXiv:2501.13956 · MemoryArena arXiv:2602.16313 · 综述 arXiv:2512.13564

**协议 / Skills / 安全**：modelcontextprotocol.io 规范与 RC 博文 · agent2agent.info · docs.ag-ui.com · agentclientprotocol.com / zed.dev/acp · agentskills.io · OWASP Agentic Top 10 · OWASP MCP Top 10 · LLM01:2026 · OPA · Cedar · CSA MCP 研究笔记

**沙箱 / 可观测 / 持久执行 / GUI**：E2B / Daytona / Docker / LangSmith / Cloudflare Sandboxes 文档 · gVisor / Firecracker 项目文档 · OpenTelemetry GenAI semconv · OpenInference · Langfuse / LangSmith / Phoenix / AgentOps 文档 · Temporal / Restate / DBOS / LangGraph 持久化文档 · OSWorld / WebArena / AndroidWorld / ScreenSpot-Pro / Full-Duplex-Bench · browser-use 与三家 computer-use API 文档
