# 能力方向 A. Agent 执行循环与工程能力

> harness 内核层：工具调用循环、子代理、计划-执行分离、权限沙箱、检查点回滚、会话持久化、上下文压缩、结构化输出、多代理编排、提示优化、观测、评测。自研编码 Agent 主要抄这一组。**长期记忆产品见 D 方向 D4「记忆层」。**

> **收录 280 个项目** ｜ 归属本方向的能力编号：A1、A2、A3、A4、A5、A6、A7、A8、A9、A10、A11、A12、A13 ｜ 数据快照：**2026-12-14（主体）+ 2026-12-18（144 条扩容）+ 2026-12-19（5 条 AgentHarness 扩容）**（GitHub API 实测刷新）

> 本文档是本方向的**唯一权威清单**：每个项目逐项给出仓库地址、最近更新日期、项目详情、核心能力特点，以及开发环境与运行环境（版本要求 / 系统平台 / 依赖项 / 部署要求）。总导航只做索引，不重复项目明细。

**证据标记**：✅实测＝本次由 GitHub API / PyPI / npm / Go proxy / crates.io 实取；✅README＝实抓仓库 README 提取；📘文档＝本地源文档明示；🔶推断＝按主语言生态或项目形态给出的**参考下限**，非官方声明，落地前请以官方 README 为准。

## 📑 目录

> 本文按 **分组**组织；下方分组名可点击直达对应分组（条目数为该分组项目数）。

- [方向性结论](#sec-conclusion)
- [本方向能力点](#sec-caps)
- [⚖ 选型与落地风险](#sec-selection)
- **项目清单**
    - [执行内核：工具循环与计划执行（54 项）](#grp-kernel)
    - [会话持久化与客户端外壳（16 项）](#grp-session)
    - [权限审批、运行时治理与检查点回滚（41 项）](#grp-guard)
    - [上下文、记忆与结构化输出（52 项）](#grp-ctx)
    - [多代理与子代理编排（49 项）](#grp-multi)
    - [提示自动优化（20 项）](#grp-prompt)
    - [观测与追踪（20 项）](#grp-observe)
    - [评测 harness、基准与参考实现（28 项）](#grp-eval)

<a id="sec-conclusion"></a>
## 方向性结论

> 以下结论是**跨项目的横向技术脉络**（早期体检沉淀的判断 + 2026-11-27 按当前分组口径补齐），**按当前分组口径落到本方向**，说明同一批项目之间的关系（此前只作为孤立条目存在）。

**观测网关纵深**

> 四条构成一条完整的可观测栈，**按层拼装、不要只换一个网关**：**Bifrost**（Go 高性能 LLM 网关，C 方向）→ **OpenLLMetry**（OpenTelemetry GenAI 插桩）→ **Helicone**（代理式观测网关）→ **GPUStack**（GPU 集群模型服务编排，C 方向）。对应《能力索引》**能力编号 A12 观测与追踪**。

**SuperAgent harness**

> **deer-flow**（编排子代理 + 记忆 + 沙箱的长程框架，F 方向）与 **Tongyi DeepResearch**（30B 级 Agentic 研究模型，F 方向）是长程 Agent 框架与研究型模型的代表，对应 **A10 多代理编排**。


<a id="sec-caps"></a>
## 本方向能力点

能力编号统一来自《AI开源项目能力索引·可吸收能力地图》（104 项），定义与要点为该文档原文；「代表项目」按当前主表实时重建，改名项目链接指向新仓库。

### 能力点速查（A1–A13，共 13 项）
> 定义/要点/吸收来自《AI开源项目能力索引》；**代表项目列已按 2026-11-26 实测数据重建**（原《能力索引》里的星标为 11-20 快照、链接含旧仓库名）。
| 能力点 | 定义 / 要点 | 吸收建议 | 当前代表项目（11-26 实测） | 许可 |
|---|---|---|---|---|
| **A1** 工具调用循环 | **定义**：模型↔工具多轮执行：请求→解析调用→执行→回填→终止判定。<br>**要点**：统一消息 schema（OpenAI 兼容）；终止=finish_reason/步数上限/中断；工具结果独立 role 回填+token 裁剪；重试熔断。 | 🅳 首读 pi-mono（MIT 小代码量）移植循环骨架；🅰 `pip install deepagents`。 ｜ **落地指南**（指南 3｜自研最小编码 Agent harness）：🅳 `badlogic/pi-mono`（MIT）是这套循环最干净的参考实现；`openai/codex` 看沙箱（Seatbelt/Landlock）。（该指南共 4 条要点，详见《AI开源能力落地指南》指南 3｜自研最小编码 Agent harness） | [deepseek-harness](https://github.com/deepseek-ai/deepseek-harness) 287.7k · [opencode](https://github.com/anomalyco/opencode) 229.1k ⚠改名 · [Claw Code](https://github.com/ultraworkers/claw-code) 194.6k · [AutoGPT](https://github.com/Significant-Gravitas/AutoGPT) 188.2k · [Orca](https://github.com/stablyai/orca) 178.0k（共 56 项） | MIT/Apache。 |
| **A2** 子代理并行 | **定义**：主 Agent 派生隔离子任务（独立上下文/工具），摘要回传。<br>**要点**：子代理=新系统提示+受限工具+独立上下文；回传摘要而非全文；并发预算控制。 | 🅰 deepagents 的 `task` 工具；🅳 读其派生-回传模式。 ｜ **落地指南**（指南 3｜自研最小编码 Agent harness）：🅳 `badlogic/pi-mono`（MIT）是这套循环最干净的参考实现；`openai/codex` 看沙箱（Seatbelt/Landlock）。（该指南共 4 条要点，详见《AI开源能力落地指南》指南 3｜自研最小编码 Agent harness） | [Orca](https://github.com/stablyai/orca) 178.0k · [claude-code](https://github.com/anthropics/claude-code) 157.0k · [open-code-review](https://github.com/alibaba/open-code-review) 59.3k · [herdr](https://github.com/herdrdev/herdr) 55.3k · [deepagents](https://github.com/langchain-ai/deepagents) 31.6k（共 30 项） | — |
| **A3** 计划-执行分离 | **定义**：结构化 todo 常驻上下文，执行中自检更新；Plan 模式禁写。 | 🅳 Cline 模式切换实现；🅰 deepagents 内置 planning 工具。 ｜ **落地指南**（指南 3｜自研最小编码 Agent harness）：🅳 `badlogic/pi-mono`（MIT）是这套循环最干净的参考实现；`openai/codex` 看沙箱（Seatbelt/Landlock）。（该指南共 4 条要点，详见《AI开源能力落地指南》指南 3｜自研最小编码 Agent harness） | [opencode](https://github.com/anomalyco/opencode) 229.1k ⚠改名 · [claude-code](https://github.com/anthropics/claude-code) 157.0k · [gemini-cli](https://github.com/google-gemini/gemini-cli) 109.1k · [cline](https://github.com/cline/cline) 71.9k · [gpt-pilot](https://github.com/Pythagora-io/gpt-pilot) 33.6k（共 23 项） | — |
| **A4** 权限与审批门控 | **定义**：危险操作分级（自动/审批/禁止）+ OS 级沙箱兜底。 | 🅳 Codex Rust 沙箱实现（Apache-2.0）是提示层+内核层双层门控范本；至少实现工具白名单+审批队列。 ｜ **落地指南**（指南 3｜自研最小编码 Agent harness）：🅳 `badlogic/pi-mono`（MIT）是这套循环最干净的参考实现；`openai/codex` 看沙箱（Seatbelt/Landlock）。（该指南共 4 条要点，详见《AI开源能力落地指南》指南 3｜自研最小编码 Agent harness） | [OpenClaw](https://github.com/openclaw/openclaw) 395.2k · [claude-code](https://github.com/anthropics/claude-code) 157.0k · [codex](https://github.com/openai/codex) 136.4k · [Paperclip](https://github.com/paperclipai/paperclip) 121.4k · [cline](https://github.com/cline/cline) 71.9k（共 55 项） | — |
| **A5** 检查点与回滚 | **定义**：改动前快照，出错一键回滚。 | 🅳 Cline checkpoints（TypeScript）影子 git 思路可移植；🅰 LangGraph checkpoint（SQLite/PG）。 ｜ **落地指南**（指南 3｜自研最小编码 Agent harness）：🅳 `badlogic/pi-mono`（MIT）是这套循环最干净的参考实现；`openai/codex` 看沙箱（Seatbelt/Landlock）。（该指南共 4 条要点，详见《AI开源能力落地指南》指南 3｜自研最小编码 Agent harness） | [claude-code](https://github.com/anthropics/claude-code) 157.0k · [OpenHands](https://github.com/OpenHands/OpenHands) 94.4k ⚠改名 · [cline](https://github.com/cline/cline) 71.9k · [langgraph](https://github.com/langchain-ai/langgraph) 45.4k · [Codewhale](https://github.com/codewhale-hq/Codewhale) 41.2k（共 25 项） | — |
| **A6** 会话持久化与断点续跑 | **定义**：会话保存/恢复/移植。<br>**要点**：消息流 JSONL 追加落盘；恢复重放+摘要压缩；Agent 状态与对话分离。 | 🅳 opencode 存储设计；🅰 Letta AgentFile 把有状态 Agent 当文件分发。 | [opencode](https://github.com/anomalyco/opencode) 229.1k ⚠改名 · [claude-code](https://github.com/anthropics/claude-code) 157.0k · [codex](https://github.com/openai/codex) 136.4k · [pi-mono](https://github.com/earendil-works/pi) 123.9k ⚠改名 · [herdr](https://github.com/herdrdev/herdr) 55.3k（共 34 项） | — |
| **A7** 上下文压缩与仓库级上下文 ★ | **定义**：有限窗口内"看全"大项目：历史压缩+智能选区。<br>**要点**：结构感知压缩（保签名弃函数体）；分级摘要；先地图后按需取用。 | 🅳 aider REPOMAP 模块独立移植；🅲 Serena 挂 MCP；🅰 markitdown 处理外部文档。 ｜ **落地指南**（指南 8｜上下文工程速查）：🅳 `Aider-AI/aider` 的 REPOMAP 模块（Python）是第 1 招完整实现；（该指南共 3 条要点，详见《AI开源能力落地指南》指南 8｜上下文工程速查） | [deepseek-harness](https://github.com/deepseek-ai/deepseek-harness) 287.7k · [graphify](https://github.com/Graphify-Labs/graphify) 160.3k · [claude-code](https://github.com/anthropics/claude-code) 157.0k · [Caveman](https://github.com/JuliusBrussee/caveman) 126.4k · [RTK](https://github.com/rtk-ai/rtk) 89.7k（共 38 项） | — |
| **A8** 长期记忆 | **定义**：跨会话事实提取/合并/召回。 | 🅰 `pip install mem0ai`（或 OpenMemory MCP）；时间线记忆 `pip install graphiti-core`。 ｜ **落地指南**（指南 1｜给现有 Python 应用加长期记忆）：🅳 读 `mem0/memory/main.py` 的 `add()` 决策提示（抽取事实→与存量比对→ADD/UPDATE/DELETE 操作）——**这套"记忆维护 LLM 操作"是核心资产**，可移植到自己存储上。（该指南共 4 条要点，详见《AI开源能力落地指南》指南 1｜给现有 Python 应用加长期记忆） | [hermes-agent](https://github.com/NousResearch/hermes-agent) 271.2k · [claude-code](https://github.com/anthropics/claude-code) 157.0k · [Claude-Mem](https://github.com/thedotmack/claude-mem) 122.7k · [hindsight](https://github.com/hindsightai/hindsight) 72.0k · [mem0](https://github.com/mem0ai/mem0) 69.5k（共 50 项） | — |
| **A9** 结构化输出与护栏 | **定义**：强制合法 JSON/schema，双向内容拦截。 | 🅰 `pip install pydantic-ai` 或 `pip install instructor`（最小侵入给现有项目加结构化输出）。 | [langextract](https://github.com/google/langextract) 39.7k · [laya](https://github.com/NandhaKishorM/laya) 36.3k · [openai-agents-python](https://github.com/openai/openai-agents-python) 30.9k · [vercel/ai](https://github.com/vercel/ai) 28.2k · [OpenUI](https://github.com/thesysdev/openui) 23.2k（共 26 项） | — |
| **A10** 多代理编排 | **定义**：SOP 流水线/辩论决策/群聊调度。 | 🅳 TradingAgents 垂直辩论编排范本；🅰 `pip install metagpt`/CrewAI。 | [deepseek-harness](https://github.com/deepseek-ai/deepseek-harness) 287.7k · [AutoGPT](https://github.com/Significant-Gravitas/AutoGPT) 188.2k · [TradingAgents](https://github.com/TauricResearch/TradingAgents) 123.8k · [Paperclip](https://github.com/paperclipai/paperclip) 121.4k · [ruflo](https://github.com/ruvnet/ruflo) 84.2k（共 66 项） | — |
| **A11** 提示自动优化 | —（源文档以「代表+吸收」为主，无独立定义段） | 🅰 `pip install dspy`：优化后导出提示固化。 | [ECC](https://github.com/affaan-m/ECC) 312.6k · [prompt-optimizer](https://github.com/linshenkx/prompt-optimizer) 42.7k · [DSPy](https://github.com/stanfordnlp/dspy) 39.2k · [SkillOpt](https://github.com/microsoft/SkillOpt) 19.9k · [gpt-prompt-engineer](https://github.com/mshumer/gpt-prompt-engineer) 9.7k（共 25 项） | — |
| **A12** 观测与追踪 | —（源文档以「代表+吸收」为主，无独立定义段） | 🅰 `pip install langfuse` 三行接入；🅱 Docker 自托管。 ｜ **落地指南**（指南 7｜Agent 观测与上线评测）：上线前三件套：Langfuse trace（看路径/成本）→ promptfoo 红队（注入/越狱）→ DeepEval 回归（每次改提示/换模型跑一遍）。（该指南共 3 条要点，详见《AI开源能力落地指南》指南 7｜Agent 观测与上线评测） | [opencode](https://github.com/anomalyco/opencode) 229.1k ⚠改名 · [agno](https://github.com/agno-agi/agno) 43.3k · [langfuse](https://github.com/langfuse/langfuse) 37.8k · [SigNoz](https://github.com/SigNoz/signoz) 32.8k · [openai-agents-python](https://github.com/openai/openai-agents-python) 30.9k（共 35 项） | — |
| **A13** 评测 harness | —（源文档以「代表+吸收」为主，无独立定义段） | 🅰 `pip install deepeval` 把 LLM 质量变成 CI 单测；🅳 Harbor 任务格式复用。 ｜ **落地指南**（指南 7｜Agent 观测与上线评测）：上线前三件套：Langfuse trace（看路径/成本）→ promptfoo 红队（注入/越狱）→ DeepEval 回归（每次改提示/换模型跑一遍）。（该指南共 3 条要点，详见《AI开源能力落地指南》指南 7｜Agent 观测与上线评测） | [open-code-review](https://github.com/alibaba/open-code-review) 59.3k · [iFixAi](https://github.com/ifixai-ai/iFixAi) 47.5k · [NirDiamant/RAG_Techniques](https://github.com/NirDiamant/RAG_Techniques) 30.5k · [mastra](https://github.com/mastra-ai/mastra) 29.8k · [MLflow](https://github.com/mlflow/mlflow) 29.2k（共 58 项） | — |

<a id="sec-selection"></a>
## ⚖ 选型与落地风险

> 本节由数据现算：分组与选型要点来自各分组说明，许可/算力/维护状态来自 GitHub API 实测值。**先按「推荐路径」定位到组，再按「风险」筛掉不能用的。**

### 一、按分组的推荐路径

| 分组 | 条目 | 先看这些 | 选型要点 |
|---|---|---|---|
| 执行内核：工具循环与计划执行 | 54 | deepseek-harness(287.7k) · opencode(229.1k) | 自研内核优先借鉴「循环 + 审批门 + 会话落盘」三件套；要长程任务不丢状态优先看有检查点与续跑设计的（LangGraph / Claude Code / opencode）。 |
| 会话持久化与客户端外壳 | 16 | herdr(55.3k) · atuin(33.0k) | 先把会话落到文件再谈恢复（Claude Code / codex 的做法）；要跨客户端接管选能读写各家会话格式的（showagent / cross_agent_session_resumer）；要给 CLI Agent 套壳看 xshell 这类轻量 IDE，终端多设备用 dinotty。 |
| 权限审批、运行时治理与检查点回滚 | 41 | langgraph(45.4k) · Conductor(32.5k) | 写操作默认要人审放行（Aegis / cordum / agentgate）；要崩溃可恢复选有持久化执行设计的（Conductor / inferable / durable-swarm / trigora）；上生产前用 SAST 扫一遍提示与工具（SafeAI）。 |
| 上下文、记忆与结构化输出 | 52 | Caveman(126.4k) · Claude-Mem(122.7k) | 上下文超预算先做仓库索引（repomix / gitingest）再谈压缩；输出不稳定优先加结构化约束（instructor / pydantic-ai / guardrails）。 |
| 多代理与子代理编排 | 49 | TradingAgents(123.8k) · Paperclip(121.4k) | 先确定「谁来当 supervisor」再选框架（LangGraph / OpenAI Agents / ADK / AutoGen / CrewAI）；角色扮演式多 Agent 看 Camel / ChatDev，交易与研究类看 TradingAgents。 |
| 提示自动优化 | 20 | prompt-optimizer(42.7k) · DSPy(39.2k) | 已有稳定提示词再接优化器（prompt-optimizer / GEPA / DSPy）；多目标任务用带打分器的（promptomatix）；微软生态看 PromptWizard。 |
| 观测与追踪 | 20 | langfuse(37.8k) · SigNoz(32.8k) | 开源自托管用 Langfuse / Phoenix / OpenLLMetry；要一个接住全部流量的网关看 Helicone / Opcode；用量成本看板用 ccusage。 |
| 评测 harness、基准与参考实现 | 28 | iFixAi(47.5k) · NirDiamant/RAG_Techniques(30.5k) | 编码类看 SWE-bench / SWE-agent / Harbor / terminal-bench；RAG 与文档解析评测看 RAGAS / BEIR / OmniDocBench；工具调用看 deepeval 与 OSWorld。 |

### 二、本方向的落地风险速览

- **许可**｜宽松 MIT/BSD/Apache **236** 条 · 弱著佐权 GPL/LGPL/MPL **2** 条 · AGPL（联网需开源） **3** 条 · 附条件/自定义 **28** 条 · 未声明（默认不可商用） **11** 条
- **算力**｜需 GPU / 加速卡：**26** 条（无卡环境先筛掉）
- **归档**｜仓库已归档：**5** 条（仅作参考，勿做新选型）
- **停更**｜停更 >180 天：**42** 条（选型前确认维护状态）

### 三、按硬约束筛出的候选集（可直接抄）

> 约束 = **许可 × 活跃度 × 算力**，三条同时满足才算「省心」。候选按星标排序，详情仍以各分组正文为准。

| 约束 | 命中 | 直接看这些 |
|---|---|---|
| 宽松许可（MIT / BSD / ISC / Apache-2.0）· 近半年有提交 · **免加速卡** | 184 | deepseek-harness(287.7k) · opencode(229.1k) · Claw Code(194.6k) · Orca(178.0k) · Caveman(126.4k) · pi-mono(123.9k) · TradingAgents(123.8k) · Paperclip(121.4k) 等 184 条 |
| 宽松许可 · **需要 GPU / 加速卡** | 21 | langchain(150.0k) · codex(136.4k) · Claude-Mem(122.7k) · Headroom(82.0k) · MemPalace(60.9k) · goose(57.0k) · agno(43.3k) · laya(36.3k) 等 21 条 |
| 许可需先确认（未声明 / 附条件 / GPL / AGPL 等） | 36 | AutoGPT(188.2k) · Multica(60.3k) · OpenHuman(43.1k) · prompt-optimizer(42.7k) · langfuse(37.8k) · gpt-pilot(33.6k) · SigNoz(32.8k) · TencentDB-Agent-Memory(31.5k) 等 36 条 |

> 本方向按 **8 个二级分组**组织（依《方向覆盖体检》建议新增）：**执行内核：工具循环与计划执行**（54） · **会话持久化与客户端外壳**（16） · **权限审批、运行时治理与检查点回滚**（41） · **上下文、记忆与结构化输出**（52） · **多代理与子代理编排**（49） · **提示自动优化**（20） · **观测与追踪**（20） · **评测 harness、基准与参考实现**（28）

<a id="grp-kernel"></a>
## 执行内核：工具循环与计划执行（54 项）

> Agent 主循环本体的一类：工具调用循环与计划-执行分离。对应《能力索引》**能力编号 A1 工具调用循环、A3 计划-执行分离**。**选型要点**：自研内核优先借鉴「循环 + 审批门 + 会话落盘」三件套；要长程任务不丢状态优先看有检查点与续跑设计的（LangGraph / Claude Code / opencode）。

### 1. deepseek-harness

- **仓库**：https://github.com/deepseek-ai/deepseek-harness ｜ **许可**：MIT ｜ **星标**：⭐ 287.7k
- **最近更新**：2026-11-22（27 天前，活跃）
- **状态**：活跃
- **能力点**：A1 A7 A10 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：DeepSeek Harness: Everything is a Plugin.
- **核心能力特点**：能力拆解：A1/A7/A10 "Everything is a Plugin"：模型适配器/工具注册表/Agent 循环/Web UI 全可替换（8.8 万⭐，2026-11 发布的 Agent 编排层）｜吸收路径：🅳全栈抄写
- **开发环境**：Node.js + npm/pnpm（npm 包 @deepseek-ai/dsh-root） ｜ **版本要求**：Node.js ^24.22.3 || >=26.13.1（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：`Pygments`、`@deepseek-ai/dsh-hooks-claude-code`、`@deepseek-ai/dsh-hooks-codex`、`@deepseek-ai/dsh-schedule`、`@deepseek-ai/dsh-tool-registry-native`、`@deepseek-ai/dsh-tool-registry-ptc`、`@deepseek-ai/dsh-tool-ralph`、`@deepseek-ai/dsh-tool-terminal`、`@deepseek-ai/dsh-terminal-panel`、`@deepseek-ai/dsh-agent`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 almalinux:8.10）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）（✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 2. opencode

- **仓库**：https://github.com/anomalyco/opencode ｜ **许可**：MIT ｜ **星标**：⭐ 229.1k（较 11-20 +1350）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：改名→anomalyco/opencode（原 sst/opencode）
- **能力点**：A1 A3 A6 A12 B11 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：The open source coding agent.
- **核心能力特点**：能力拆解：A1循环/A3计划/A6会话/B11工具集/多供应商接入/A12追踪｜吸收路径：🅳全栈抄写
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：Node.js ≥24（✅实测（GitHub Actions node-version））
- **运行环境 · 系统平台**：Linux、macOS、Windows（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`@opencode/plugin@workspace:*`、`@opencode/script@workspace:*`、`typescript@catalog:`、`@ast-grep/cli`、`@hona/strobe`、`@opencode/client`、`@oxlint/plugins`、`@tsconfig/bun`、`@types/bun`、`@types/mime-types`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：npm i -g @opencode/cli@latest      # or bun/pnpm/yarn ｜ brew install anomalyco/tap/opencode-v2 # macOS and Linux (recommended, always up to date)；README 佐证：npm i -g @opencode/cli@latest      # or bun/pnpm/yarn ｜ brew install anomalyco/tap/opencode-v2 # macOS and Linux (recommended, always up to date)（✅README）

### 3. Claw Code

- **仓库**：https://github.com/ultraworkers/claw-code ｜ **许可**：MIT ｜ **星标**：⭐ 194.6k
- **最近更新**：2026-12-13（6 天前，活跃）
- **状态**：活跃
- **能力点**：A1 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：An agent-managed museum exhibit, built in Rust with Gajae-Code / LazyCodex — developed and maintained with no human intervention.
- **核心能力特点**：能力拆解：A1 工具调用循环：Rust 实现的 claw 命令行编码 Agent harness：仓库自述为由 Agent 全自动规划、执行、验证、维护的「展品」，仅支持源码构建，含会话、本地 OpenAI 兼容模型接入，可读其终端 Agent 骨架｜吸收路径：🅳读源码
- **开发环境**：cargo（Rust 工具链） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux、Windows、macOS（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：cargo install agent-code   # upstream binary — installs 'agent.exe' (Windows) / 'agent' (Unix), NOT 'agent-code' ｜ 2. Set your API key (Anthropic API key — not a Claude subscription)；需配置 API Key/环境变量；README 佐证：cargo install agent-code   # upstream binary — installs 'agent.exe' (Windows) / 'agent' (Unix), NOT 'agent-code' ｜ 2. Set your API key (Anthropic API key — not a Claude subscription)（✅README + 📘文档）

### 4. AutoGPT

- **仓库**：https://github.com/Significant-Gravitas/AutoGPT ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 188.2k（较 11-20 +94）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：A1 A10 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：AutoGPT is the vision of accessible AI for everyone, to use and to build on. Our mission is to provide the tools, so that you can focus on what matters.
- **核心能力特点**：能力拆解：A1/A10 ❌历史开创者（已被现代 harness 超越）｜吸收路径：—
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.10–3.13（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：macOS、Linux、Windows、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 base、debian:trixie）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：<a href="https://platform.agpt.co/signup?utm_source=github&amp;utm_medium=referral&amp;utm_campaign=autogpt_readme&amp;utm_content=hero_banner"> ｜ <a href="https://platform.agpt.co/signup?utm_source=github&amp;utm_medium=referral&amp;utm_campaign=autogpt_readme&amp;utm_content=header_get_started"><strong>Sign up for a trial</strong></a>；需配置 API Key/环境变量；README 佐证：<a href="https://platform.agpt.co/signup?utm_source=github&amp;utm_medium=referral&amp;utm_campaign=autogpt_readme&amp;utm_content=hero_banner"> ｜ <a href="https://platform.agpt.co/signup?utm_source=github&amp;utm_medium=referral&amp;utm_campaign=autogpt_readme&amp;utm_content=header_get_started"><strong>Sign up for a trial</strong></a>（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile） + 📘文档）

### 5. Orca

- **仓库**：https://github.com/stablyai/orca ｜ **许可**：MIT ｜ **星标**：⭐ 178.0k
- **最近更新**：2026-12-13（6 天前，活跃）
- **状态**：活跃
- **能力点**：A1 A2 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Orca lets you run a fleet of bots with your own subscription (e.g. Claude Code, Grok, Agy, Codex). Available on desktop, mobile and remote runtime.
- **核心能力特点**：能力拆解：A1 工具调用循环：Agent IDE 桌面应用：在本机或远程服务器上运行 Claude Code、Codex 等已有 Agent，聊天界面与原生 CLI 可互转，主 Agent 拆任务派给独立 worktree 的 worker，机器人可由 Slack/Linear 触发并支持手机端接续 / A2 子代理并行｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：macOS、Linux、Windows、移动端、ARM、Android、iOS（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`certifi`、`urllib3`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 ${BASE_IMAGE}、node:22.23.4-bookworm-slim）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：**Bot Memory in Markdown（https://orca.dev/docs/bots/security#what-you-can-review）**: a bot's soul and memory are plain Markdown files (SOUL.md, MEMORY.md) you can read and edit. ｜ **Mobile Emulator（https://orca.dev/docs/cli/overview#mobile-emulator）**: run an iOS Simulator or Android emulator beside your agent, and let it tap, type, and check its own work.；需源码构建；README 佐证：**Bot Memory in Markdown（https://orca.dev/docs/bots/security#what-you-can-review）**: a bot's soul and memory are plain Markdown files (SOUL.md, MEMORY.md) you can read and edit. ｜ **Mobile Emulator（https://orca.dev/docs/cli/overview#mobile-emulator）**: run an iOS Simulator or Android emulator beside your agent, and let it tap, type, and check its own work.（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile） + 📘文档）

### 6. claude-code

- **仓库**：https://github.com/anthropics/claude-code ｜ **许可**：未检出 ｜ **星标**：⭐ 157.0k（较 11-20 +757）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：A1 A2 A3 A4 A5 A6 A7 A8 B9 F12 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Claude Code is an agentic coding tool that lives in your terminal, understands your codebase, and helps you code faster by executing routine tasks, explaining complex code, and handling git workflows - all through natural language commands.
- **核心能力特点**：能力拆解：A1 A2 A3 A4 A5 A6 A7 A8 F12 B9（Agent 全套 + 记忆 + 技能 + 文档 + 权限）｜吸收路径：🅳机制、🅲生态
- **开发环境**：Node.js + npm/pnpm（npm 包 `@anthropic-ai/claude-code`） ｜ **版本要求**：Node.js >=22.0.0（✅实测（npm engines.node））
- **运行环境 · 系统平台**：Linux、Windows、macOS（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 gcr.io/distroless/cc-debian12:nonroot、gcr.io/distroless/cc-debian12:nonroot@sha256:ce0d66bc0f64aae46e6a03add867b07f42cc7b8799c949c2e898057b7f75a151）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：Installation via npm is deprecated. Use one of the recommended methods below. ｜ MacOS/Linux (Recommended):**；npm 包 @anthropic-ai/claude-code 2.1.332；README 佐证：Installation via npm is deprecated. Use one of the recommended methods below. ｜ MacOS/Linux (Recommended):**（✅README + ✅实测（Dockerfile） + ✅实测（npm） + ✅实测（仓库 Dockerfile））

### 7. langchain

- **仓库**：https://github.com/langchain-ai/langchain ｜ **许可**：MIT ｜ **星标**：⭐ 150.0k（较 11-20 +95）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：专项来源 RAG
- **能力点**：A1 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：组件化 LLM 应用框架：loader/splitter/retriever/vectorstore 全套抽象；配 langchain-ai/langgraph（https://github.com/langchain-ai/langgraph）（45.4k, MIT, 2026-11-25）做可控状态图编排
- **核心能力特点**：集成面与人才池最大；生产建议把控制流交给 LangGraph，检索细节自己实现；能力拆解：A1 组件库/集成面｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.11–3.13.11（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、CUDA/ROCm（✅实测（CI 工作流） + ✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`langchain-core`、`langgraph`、`pydantic`（✅实测（PyPI requires_dist））
- **运行环境 · 部署要求**：Docker Compose 编排（含 langchain、langchain-network）；README 佐证：<h3>The agent engineering platform.</h3> ｜ **LangSmith Deployment（https://docs.langchain.com/langsmith/deployments）** — Deploy and scale agents with a purpose-built platform for long-running, stateful workflows；PyPI 官方包 langchain 1.5.2（pip/uv 安装）；README 佐证：<h3>The agent engineering platform.</h3> ｜ **LangSmith Deployment（https://docs.langchain.com/langsmith/deployments）** — Deploy and scale agents with a purpose-built platform for long-running, stateful workflows（✅README + ✅实测（PyPI） + ✅实测（仓库 compose 文件））

### 8. codex

- **仓库**：https://github.com/openai/codex ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 136.4k（较 11-20 +577）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：A1 A4 A6 B11 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Lightweight coding agent that runs in your terminal
- **核心能力特点**：能力拆解：A1/A4沙箱(Seatbelt+Landlock)/A6/B11｜吸收路径：🅳沙箱实现
- **开发环境**：Node.js + npm/pnpm（npm 包 codex-monorepo） ｜ **版本要求**：Node.js >=24.22.1（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：macOS、Linux、CUDA/ROCm、Windows（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`prettier`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 ubuntu:24.04）；README 佐证：Run the following on Mac or Linux to install Codex CLI: ｜ Run the following on Windows to install Codex CLI:；需配置 API Key/环境变量；README 佐证：Run the following on Mac or Linux to install Codex CLI: ｜ Run the following on Windows to install Codex CLI:（✅README + ✅实测（仓库 Dockerfile） + 📘文档）

### 9. pi-mono

- **仓库**：https://github.com/earendil-works/pi ｜ **许可**：MIT ｜ **星标**：⭐ 123.9k（较 11-20 +1160）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：改名→earendil-works/pi（原 badlogic/pi-mono）
- **能力点**：A1 A6 B11 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：AI agent toolkit: unified LLM API, agent loop, TUI, coding agent CLI
- **核心能力特点**：能力拆解：A1/A6/B11 极简参考实现｜吸收路径：🅳首选教材
- **开发环境**：Node.js + npm/pnpm（npm 包 pi-monorepo） ｜ **版本要求**：Node.js >=22.19.0（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：macOS、Linux、Windows（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`@biomejs/biome`、`@biomejs/wasm-nodejs`、`@types/node`、`esbuild`、`husky`、`pnpm`、`typescript`、`yaml`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 python:3.12-slim）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：On Windows: ｜ npm install -g --ignore-scripts @earendil-works/pi-coding-agent；需配置 API Key/环境变量；README 佐证：npm install -g --ignore-scripts @earendil-works/pi-coding-agent ｜ Pi requires Node.js 22.19 or newer. The macOS, Linux, and Windows installers can install it if needed. Pi does not require dependency lifecycle scripts for a normal npm installation.（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile） + 📘文档）

### 10. gemini-cli

- **仓库**：https://github.com/google-gemini/gemini-cli ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 109.1k（较 11-20 +187）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：A1 A3 B1 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：An open-source AI agent that brings the power of Gemini directly into your terminal.
- **核心能力特点**：能力拆解：A1/A3/B1/扩展机制｜吸收路径：🅳
- **开发环境**：Node.js + npm/pnpm（npm 包 @google/gemini-cli） ｜ **版本要求**：Node.js >=20.0.0（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：Linux、Windows、macOS、命令行工具、服务端、MCP 服务端（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`ink@npm:@jrichman/ink@6.6.9`、`latest-version@9.0.0`、`node-fetch-native@1.6.7`、`proper-lockfile@4.1.2`、`punycode@2.3.1`、`simple-git@4.0.2`、`@agentclientprotocol/sdk`、`@modelcontextprotocol/sdk`、`read-package-up`、`@octokit/rest`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 docker.io/library/node:20-slim）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：npm install -g @google/gemini-cli ｜ Install globally with Homebrew (macOS/Linux)；npm 包 @google/gemini-cli 0.71.1；需配置 API Key/环境变量；README 佐证：npm install -g @google/gemini-cli ｜ Install globally with Homebrew (macOS/Linux)（✅README + ✅实测（Dockerfile） + ✅实测（npm） + ✅实测（仓库 Dockerfile） + 📘文档）

### 11. autoresearch

- **仓库**：https://github.com/karpathy/autoresearch ｜ **许可**：未检出 ｜ **星标**：⭐ 102.1k
- **最近更新**：2026-03-26（268 天前，停更风险）
- **状态**：停更268天
- **能力点**：A1 F10 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：AI agents running research on single-GPU nanochat training automatically
- **核心能力特点**：能力拆解：A1 工具调用循环：Karpathy 的自动科研脚手架：单卡 5 分钟固定预算的 GPT 训练脚本，加上写给编码 Agent 的 program.md，Agent 自主改 train.py、训练、看 val_bpb 是否提升后保留或回退，整夜循环实验 / F10 科研全流程辅助｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：>=3.10（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Windows、macOS、CUDA/ROCm（📘文档）
- **运行环境 · 依赖项**：`kernels`、`matplotlib`、`numpy`、`pandas`、`pyarrow`、`requests`、`rustbpe`、`tiktoken`、`torch`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：Requirements:** A single NVIDIA GPU (tested on H100), Python 3.10+, uv（https://docs.astral.sh/uv/）. ｜ **Self-contained.** No external dependencies beyond PyTorch and a few small packages. No distributed training, no complex configs. One GPU, one file, one metric.；README 佐证：Requirements:** A single NVIDIA GPU (tested on H100), Python 3.10+, uv（https://docs.astral.sh/uv/）. ｜ **Self-contained.** No external dependencies beyond PyTorch and a few small packages. No distributed training, no complex configs. One GPU, one file, one metric.（✅README）

### 12. T3 Code

- **仓库**：https://github.com/pingdotgg/t3code ｜ **许可**：MIT ｜ **星标**：⭐ 98.3k
- **最近更新**：2026-12-13（6 天前，活跃）
- **状态**：活跃
- **能力点**：A1 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：The best way to control Claude Code, Codex and more from any computer or phone
- **核心能力特点**：能力拆解：A1 工具调用循环：编码 Agent 开源控制面：本机一个服务驱动 Claude Code、Codex、OpenCode 及任意 ACP Agent，桌面/网页/手机多端同步同一批线程，支持远程连机、按线程开 worktree 并内建 diff 审查与提交｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：macOS、Linux、Windows（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 amazonlinux:2023、busybox:stable）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）（✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 13. OpenHands

- **仓库**：https://github.com/OpenHands/OpenHands ｜ **许可**：MIT ｜ **星标**：⭐ 94.4k（较 11-20 +645）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：改名→OpenHands/OpenHands（原 All-Hands-AI/OpenHands）
- **能力点**：A1 A5 B5 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：🙌 OpenHands: AI-Driven Development
- **核心能力特点**：能力拆解：A1/A5/B5沙箱/事件流架构｜吸收路径：🅳/🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.13；依赖约束 min-release-age=7、npm>=11.10（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：macOS、Linux、Windows、命令行工具、容器化（✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`ws`、`clsx`、`sirv`、`uuid`、`vite`、`axios`、`isbot`、`react`（✅实测（npm dependencies））
- **运行环境 · 部署要求**：README 佐证：npm install -g @openhands/agent-canvas ｜ Install Docker Desktop on macOS/Windows, or Docker Engine/Docker Desktop on Linux.；npm 包 @openhands/agent-canvas 1.46.0；README 佐证：npm install -g @openhands/agent-canvas ｜ Install Docker Desktop on macOS/Windows, or Docker Engine/Docker Desktop on Linux.（✅README + ✅实测（npm））

### 14. cline

- **仓库**：https://github.com/cline/cline ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 71.9k（较 11-20 +141）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：A3 A4 A5 B3 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Autonomous coding agent as an SDK, IDE extension, or CLI assistant.
- **核心能力特点**：能力拆解：A3 Plan/Act/A5影子git/B3浏览器/A4审批｜吸收路径：🅳A3/A5
- **开发环境**：Node.js + npm/pnpm（npm 包 @cline/packages） ｜ **版本要求**：Node.js >=22（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：macOS、Linux、Windows、浏览器/Web（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`@biomejs/biome`、`@types/bun`、`@types/node`、`husky`、`lint-staged`、`vitest`、`@cline/sdk`、`@cline/core`、`@cline/llms`、`@cline/agents`、`@cline/shared`（✅实测（npm dependencies） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：npm i -g cline ｜ Cline as a native app for macOS and Windows.；npm 包 cline 3.0.76；浏览器端使用；README 佐证：Cline as a native app for macOS and Windows. ｜ <a href="https://cline.bot/desktop">Download for macOS and Windows</a>（✅README + ✅实测（npm） + 📘文档）

### 15. goose

- **仓库**：https://github.com/aaif-goose/goose ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 57.0k（较 11-20 +234）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：改名→aaif-goose/goose（原 block/goose）
- **能力点**：A1 B1 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：an open source, extensible AI agent that goes beyond code suggestions - install, execute, edit, and test with any LLM
- **核心能力特点**：能力拆解：A1/B1 MCP优先/recipes 任务配方｜吸收路径：🅳recipes
- **开发环境**：cargo（crates.io 包 goose） ｜ **版本要求**：Rust ≥1.95.0（MSRV）（✅实测（仓库 Cargo.toml））
- **运行环境 · 系统平台**：macOS、Linux、Windows、CUDA/ROCm、浏览器/Web（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`rmcp`、`agent-client-protocol-schema`、`agent-client-protocol`、`agent-client-protocol-http`、`arboard`、`anyhow`、`async-stream`、`async-trait`、`axum`、`axum-server`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 rust:1.82-bookworm）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：Both live in this repository. goose is part of the Agentic AI Foundation (AAIF)（https://aaif.io/） at the Linux Foundation. ｜ **Run in different environments.** Use the core runtime in native applications, on servers, or in WebAssembly hosts.；README 佐证：Both live in this repository. goose is part of the Agentic AI Foundation (AAIF)（https://aaif.io/） at the Linux Foundation. ｜ **Run in different environments.** Use the core runtime in native applications, on servers, or in WebAssembly hosts.（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 16. gpt-engineer

- **仓库**：https://github.com/AntonOsika/gpt-engineer ｜ **许可**：MIT ｜ **星标**：⭐ 54.9k（较 11-20 -15）
- **最近更新**：2025-05-14（584 天前，停更风险）
- **状态**：已归档
- **能力点**：A1 A7 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：CLI platform to experiment with codegen. Precursor to: https://lovable.dev
- **核心能力特点**：能力拆解：A1/A7 ⚠️ 整库生成｜吸收路径：—
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.10–3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Windows（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`keyboard`、`python`、`openai`、`termcolor`、`typer`、`rudder-sdk-python`、`dataclasses-json`、`tiktoken`、`tabulate`、`python-dotenv`、`langchain`、`langchain_openai`（✅实测（仓库 pyproject.toml） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 gpt-engineer）；README 佐证：The OG code genereation experimentation platform! ｜ python -m pip install gpt-engineer；需配置 API Key/环境变量；README 佐证：The OG code genereation experimentation platform! ｜ python -m pip install gpt-engineer（✅README + ✅实测（仓库 compose 文件） + 📘文档）

### 17. OpenHuman

- **仓库**：https://github.com/tinyhumansai/openhuman ｜ **许可**：GPL-3.0 ｜ **星标**：⭐ 43.1k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：A1 A7 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：The fastest, cheapest, most efficient open-source agent harness. Run more than 500 agents on a $10 VPS.
- **核心能力特点**：能力拆解：A1 工具调用循环：Rust 编写的 Agent harness，兼桌面应用与库：用递归语言模型压缩大型工具结果、小模型 Jev 在上千工具中检索、插件挂载到统一总线按需加载，单台低配 VPS 可并行跑数百个 Agent / A7 上下文压缩与仓库级上下文｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：macOS、Linux、Windows、桌面端、Tauri 桌面（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`openhuman-rpc`、`openhuman-embed`、`openhuman-tinyhumans`、`tinyagents-hooks`、`tinyagents-harness-tools`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 debian:bookworm-slim、node:24-bookworm）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：macOS and Linux ｜ Windows (PowerShell)；README 佐证：macOS and Linux ｜ Windows (PowerShell)（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 18. Codewhale

- **仓库**：https://github.com/codewhale-hq/Codewhale ｜ **许可**：MIT ｜ **星标**：⭐ 41.2k
- **最近更新**：2026-12-13（6 天前，活跃）
- **状态**：活跃
- **能力点**：A1 A5 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Open-source Rust coding agent for terminal, web, and desktop. Any model, multi-agent fleets, MCP & plugins, OS sandboxing, and session receipts.
- **核心能力特点**：能力拆解：A1 工具调用循环：Rust 编写的终端编码 Agent（兼容桌面与 Web）：内置 50+ 模型提供方并默认 DeepSeek，支持子代理与 Fleet、MCP/技能/插件、逐轮回执记录与 /undo、/restore 回滚，可直接读取 AGENTS.md / A5 检查点与回滚｜吸收路径：🅰
- **开发环境**：cargo（crates.io 包 None） ｜ **版本要求**：Rust ≥1.98（MSRV）（✅实测（仓库 Cargo.toml））
- **运行环境 · 系统平台**：macOS、Linux、Windows、命令行工具、Android（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`agent-client-protocol`、`agent-client-protocol-schema`、`anyhow`、`async-trait`、`axum`、`chrono`、`clap`、`clap_complete`、`dirs`、`encoding_rs`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 debian:bookworm-slim、rust:${RUST_VERSION}-slim-bookworm）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：codew in ~/.local/bin on macOS and Linux. If your shell reports ｜ winget install --id HunterBown.CodeWhale --exact --source winget  # Windows x64；需配置 API Key/环境变量；README 佐证：codew in ~/.local/bin on macOS and Linux. If your shell reports ｜ winget install --id HunterBown.CodeWhale --exact --source winget  # Windows x64（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile） + 📘文档）

### 19. Continue

- **仓库**：https://github.com/continuedev/continue ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 36.6k（较 11-20 +43）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：A1 A7 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：open-source coding agent
- **核心能力特点**：能力拆解：A1/A7 补全+聊天+Agent/rules配置化｜吸收路径：🅳rules
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.11（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：macOS、Linux、命令行工具（✅实测（CI 矩阵） + ✅实测（GitHub topics））
- **运行环境 · 依赖项**：`@ai-sdk/deepseek@^2.0.20`、`@typescript-eslint/parser`、`concurrently`、`eslint`、`eslint-plugin-import`、`husky`、`lint-staged`、`prettier`、`prettier-plugin-tailwindcss`、`typescript`、`fdir`、`find-up`（✅实测（npm dependencies） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：npm 包 @continuedev/cli 1.5.47（✅实测（npm））

### 20. gpt-pilot

- **仓库**：https://github.com/Pythagora-io/gpt-pilot ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 33.6k（较 11-20 -5）
- **最近更新**：2026-06-18（184 天前，停更风险）
- **状态**：停更184天
- **能力点**：A3 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：The first real AI developer
- **核心能力特点**：能力拆解：A3 ⚠️ 逐任务构建｜吸收路径：—
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.9–3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Windows（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`aiosqlite`、`alembic`、`annotated-types`、`anthropic`、`anyio`、`certifi`、`charset-normalizer`、`distro`、`greenlet`、`groq`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 ubuntu:22.04）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：1. **Rotate every credential** that was present on the machine — GitHub/npm tokens, cloud/AWS keys, SSH keys, and API keys. ｜ **Python 3.9+**；PyPI 官方包 gpt-pilot 0.0.10（pip/uv 安装）；需配置 API Key/环境变量；README 佐证：1. **Rotate every credential** that was present on the machine — GitHub/npm tokens, cloud/AWS keys, SSH keys, and API keys. ｜ **Python 3.9+**（✅README + ✅实测（Dockerfile） + ✅实测（PyPI） + ✅实测（仓库 Dockerfile） + 📘文档）

### 21. qwen-code

- **仓库**：https://github.com/qwenlm/qwen-code ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 30.9k（较 11-20 +156）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：A1 B1 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：An open-source AI coding agent that lives in your terminal.
- **核心能力特点**：能力拆解：A1/B1/Qwen适配｜吸收路径：🅱/🅳
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.10–3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：macOS、Linux、Windows、命令行工具（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`@lvce-editor/ripgrep`、`gensign-node`、`simple-git`、`strip-ansi`（✅实测（npm dependencies））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 docker.io/library/node:22-slim@sha256:83f487e0a63425e5b4d146fb5e5be574bcbe1b7b843d3ebafdd95eaf7767a7e5）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：Linux / macOS:** ｜ Windows:**；npm 包 qwen-code 0.0.5；README 佐证：Linux / macOS:** ｜ Restart your terminal after installation to ensure environment variables take effect.（✅README + ✅实测（Dockerfile） + ✅实测（npm） + ✅实测（仓库 Dockerfile））

### 22. smolagents

- **仓库**：https://github.com/huggingface/smolagents ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 30.5k（较 11-20 +101）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：A1 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：🤗 smolagents: a barebones library for agents that think in code.
- **核心能力特点**：能力拆解：A1 代码即行动｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.10（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、浏览器/Web、容器化、CUDA/ROCm（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`authors`、`huggingface-hub`、`requests`、`rich`、`jinja2`、`pillow`、`python-dotenv`、`huggingface-hub`、`jinja2`、`pillow`、`requests`、`rich`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：Copyright 2024 The HuggingFace Team. All rights reserved. ｜ 👁️ **Modality-agnostic**: Agents support text, vision, video, even audio inputs! Cf this tutorial（https://huggingface.co/docs/smolagents/examples/web_browser） for vision.；PyPI 官方包 smolagents 1.26.0（pip/uv 安装）；需配置 API Key/环境变量；README 佐证：Copyright 2024 The HuggingFace Team. All rights reserved. ｜ 👁️ **Modality-agnostic**: Agents support text, vision, video, even audio inputs! Cf this tutorial（https://huggingface.co/docs/smolagents/examples/web_browser） for vision.（✅README + ✅实测（PyPI） + 📘文档）

### 23. mastra

- **仓库**：https://github.com/mastra-ai/mastra ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 29.8k（较 11-20 +211）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：A1 A13 D3 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Mastra is the modern TypeScript framework for AI-powered applications and agents.
- **核心能力特点**：能力拆解：TS 全栈（A1/D3/A13）｜吸收路径：🅰
- **开发环境**：Node.js + npm/pnpm（npm 包 mastra-turbo） ｜ **版本要求**：Node.js ^22.19.0 || >=24.11.0（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`resolve-from@^5.0.0`、`tinyglobby@^0.2.17`、`tokenx@^1.6.0`、`@changesets/cli`、`@clack/core`、`@clack/prompts`、`@types/node`、`@types/semver`、`@vitest/coverage-v8`、`@vitest/ui`、`execa`、`dotenv`（✅实测（npm dependencies） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 db、pgdata、pubsub-emulator、qdrant、qdrant_data）；README 佐证：Open Mastra Studio at http://localhost:4111. Studio is the interface for building, testing, and managing agents, workflows, and tools.；npm 包 mastra 1.40.2；README 佐证：Open Mastra Studio at http://localhost:4111. Studio is the interface for building, testing, and managing agents, workflows, and tools.（✅README + ✅实测（npm） + ✅实测（仓库 compose 文件））

### 24. crush

- **仓库**：https://github.com/charmbracelet/crush ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 29.2k（较 11-20 +75）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：A1 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Glamourous agentic coding for all 💘
- **核心能力特点**：能力拆解：A1/多模型并行/TUI｜吸收路径：🅳UI
- **开发环境**：go modules ｜ **版本要求**：Go ≥1.27.4（✅实测（仓库 go.mod））
- **运行环境 · 系统平台**：Linux、Windows、macOS、Android（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`charm.land/bubbles/v2`、`charm.land/bubbletea/v2`、`charm.land/catwalk/v3`、`charm.land/fang/v2`、`charm.land/fantasy`、`charm.land/glamour/v2`、`charm.land/lipgloss/v2`、`charm.land/log/v2`、`charm.land/tone`、`charm.land/turtle/shcoreutils`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：**Works Everywhere:** first-class support in every terminal on macOS, Linux, Windows (PowerShell and WSL), Android, FreeBSD, OpenBSD, and NetBSD ｜ brew install charmbracelet/tap/crush；Go module v0.103.0（go install）；需配置 API Key/环境变量；README 佐证：**Works Everywhere:** first-class support in every terminal on macOS, Linux, Windows (PowerShell and WSL), Android, FreeBSD, OpenBSD, and NetBSD ｜ brew install charmbracelet/tap/crush（✅README + ✅实测（Go proxy） + 📘文档）

### 25. semantic-kernel

- **仓库**：https://github.com/microsoft/semantic-kernel ｜ **许可**：MIT ｜ **星标**：⭐ 28.8k（较 11-20 +20）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：A1 A10 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Integrate cutting-edge LLM technology quickly and easily into your apps
- **核心能力特点**：能力拆解：A1/A10 .NET/C# Agent 框架｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.11–3.14（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Windows、macOS（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`aiortc`、`azure-ai-agents`、`azure-ai-projects`、`azure-identity`、`cloudevents`、`mcp`、`nest-asyncio2`、`numpy`（✅实测（PyPI requires_dist））
- **运行环境 · 部署要求**：README 佐证：**OS Support**: Windows, macOS, Linux ｜ **Agent Framework**: Build modular AI agents with access to tools/plugins, memory, and planning capabilities；PyPI 官方包 semantic-kernel 1.47.0（pip/uv 安装）；需配置 API Key/环境变量；README 佐证：**OS Support**: Windows, macOS, Linux ｜ **Agent Framework**: Build modular AI agents with access to tools/plugins, memory, and planning capabilities（✅README + ✅实测（PyPI） + 📘文档）

### 26. Void

- **仓库**：https://github.com/voideditor/Void ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 28.7k（较 11-20 -7）
- **最近更新**：2026-06-02（200 天前，停更风险）
- **状态**：已归档
- **能力点**：A1 A7 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：A1/A7 ⚠️ Cursor 替代
- **核心能力特点**：能力拆解：A1/A7 ⚠️ Cursor 替代｜吸收路径：—
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.11（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：`@anthropic-ai/sdk@^0.40.0`、`@c4312/eventsource-umd@^3.0.5`、`@floating-ui/react@^0.27.8`、`@google/genai@^0.13.0`、`@microsoft/1ds-core-js@^3.2.13`、`@microsoft/1ds-post-js@^3.2.13`、`@mistralai/mistralai@^1.6.0`、`@modelcontextprotocol/sdk@^1.11.2`、`@parcel/watcher@2.5.1`、`@types/semver@^7.5.8`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 mcr.microsoft.com/devcontainers/typescript-node:20-bookworm）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）（✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 27. grok-build

- **仓库**：https://github.com/xai-org/grok-build ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 28.3k
- **最近更新**：2026-09-29（81 天前）
- **状态**：活跃
- **能力点**：A1 A6 B11 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：SpaceXAI's coding agent harness and TUI. Fullscreen, mouse interactive, extensible.
- **核心能力特点**：能力拆解：A1 工具调用循环：终端编码代理：全屏 TUI 理解代码库、改文件、执行 shell、搜索网页并管理长任务，支持无头运行与 ACP 编辑器嵌入。 / B11 终端/文件工具集 / A6 会话持久化与断点续跑｜吸收路径：🅱
- **开发环境**：cargo（Rust 工具链） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：桌面端（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 28. Kilo Code

- **仓库**：https://github.com/Kilo-Org/kilocode ｜ **许可**：MIT ｜ **星标**：⭐ 28.1k（较 11-20 +68）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：A3 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Kilo is the all-in-one agentic engineering platform. Build, ship, and iterate faster with the most popular open source coding agent.
- **核心能力特点**：能力拆解：A3/多IDE/模型市场零加价｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：JDK ≥21、Node.js ≥24、Go ≥1.26（✅实测（GitHub Actions java-version）；✅实测（GitHub Actions node-version）；✅实测（GitHub Actions go-version））
- **运行环境 · 系统平台**：Linux、Windows、命令行工具、macOS（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`@kilocode/plugin@workspace:*`、`@opencode-ai/script@workspace:*`、`@kilocode/sdk@workspace:*`、`typescript@catalog:`、`@aws-sdk/client-s3@3.1160.0`、`heap-snapshot-toolkit@1.1.3`、`@tsconfig/bun`、`@types/mime-types`、`@typescript/native-preview`、`glob`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 ${REGISTRY}/build/base:24.04、${REGISTRY}/build/bun-node:24.04）；README 佐证：npm install -g @kilocode/cli ｜ pnpm add -g @kilocode/cli；README 佐证：npm install -g @kilocode/cli ｜ pnpm add -g @kilocode/cli（✅README + ✅实测（仓库 Dockerfile））

### 29. Roo-Code

- **仓库**：https://github.com/RooCodeInc/Roo-Code ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 24.2k（较 11-20 -1）
- **最近更新**：2026-05-15（218 天前，停更风险）
- **状态**：已归档
- **能力点**：A3 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Roo Code gives you a whole dev team of AI agents in your code editor.
- **核心能力特点**：能力拆解：❌关停（A3模式系统遗产）｜吸收路径：—
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：Node.js ≥20.19.2（✅实测（.nvmrc）；✅实测（.tool-versions））
- **运行环境 · 系统平台**：macOS、Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`@inkjs/ui`、`@roo-code/core`、`@roo-code/types`、`@roo-code/vscode-shim`、`@trpc/client`、`@vscode/ripgrep`、`commander`、`cross-spawn`、`execa`、`fuzzysort`、`ink`、`p-wait-for`（✅实测（仓库 package.json dependencies））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 30. prime-agent

- **仓库**：https://github.com/primeintellect-ai/prime-agent ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 23.2k
- **最近更新**：2026-12-18（1 天前，活跃）
- **状态**：活跃
- **能力点**：A1 A7 A8 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：A self-improving RLM agent for coding workflows and long-running autonomous tasks.
- **核心能力特点**：能力拆解：A1/A7/A8 长程自改进 RLM Agent：编码工作流与长时间自主任务｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 31. jcode

- **仓库**：https://github.com/1jehuang/jcode ｜ **许可**：MIT ｜ **星标**：⭐ 22.7k
- **最近更新**：2026-12-17（2 天前，活跃）
- **状态**：活跃
- **能力点**：A1 A6 A10 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：High performance coding agent harness written in Rust, built for heavy multi-agent dev workflows
- **核心能力特点**：能力拆解：A1 工具调用循环：高性能编码代理：Rust 实现，支持并行运行数十个代理，面向重多代理开发工作流并降低内存占用。 / A10 多代理编排 / A6 会话持久化与断点续跑｜吸收路径：🅱
- **开发环境**：cargo（Rust 工具链） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：命令行工具（✅实测（GitHub topics））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 32. Qwen-Agent

- **仓库**：https://github.com/QwenLM/Qwen-Agent ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 17.3k（较 11-20 +10）
- **最近更新**：2026-03-04（290 天前，停更风险）
- **状态**：停更290天 ｜ ⚠️ 降级
- **能力点**：A1 C9 D3 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Agent framework and applications built upon Qwen>=3.0, featuring Function Calling, MCP, Code Interpreter, RAG, Chrome extension, etc.
- **核心能力特点**：能力拆解：A1/D3/C9 与Qwen最佳配合｜吸收路径：🅰🇨🇳
- **历史体检结论**：Qwen 生态仍推荐，但迭代明显放缓
- **开发环境**：pip / uv / conda（PyPI 包 `qwen-agent`） ｜ **版本要求**：Node.js ≥18、Python ≥3.10（✅实测（GitHub Actions node-version）；✅实测（GitHub Actions node-version）；✅实测（README 安装说明））
- **运行环境 · 系统平台**：Linux、Windows、macOS（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`dashscope`、`pydantic`（✅实测（PyPI requires_dist））
- **运行环境 · 部署要求**：README 佐证：memory capabilities of Qwen. ｜ Dec 3, 2024: Upgrade GUI to Gradio 5 based. Note: GUI requires Python 3.10 or higher.；PyPI 官方包 qwen-agent 0.0.34（pip/uv 安装）；需配置 API Key/环境变量；README 佐证：memory capabilities of Qwen. ｜ Dec 3, 2024: Upgrade GUI to Gradio 5 based. Note: GUI requires Python 3.10 or higher.（✅README + ✅实测（PyPI） + 📘文档）

### 33. DeepCode

- **仓库**：https://github.com/HKUDS/DeepCode ｜ **许可**：MIT ｜ **星标**：⭐ 16.9k
- **最近更新**：2026-12-16（3 天前，活跃）
- **状态**：活跃
- **能力点**：A1 A3 A13 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**："DeepCode: Open Agentic Coding (Agent Harness & Loop Engineering & Multi-Agent Orchestration)"
- **核心能力特点**：能力拆解：A1 工具调用循环：开源编码代理：从提示生成可运行应用，能编辑代码、运行测试并在中断后续跑，强调端到端任务闭环。 / A3 计划-执行分离 / A13 评测 harness｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 34. OpenHarness

- **仓库**：https://github.com/HKUDS/OpenHarness ｜ **许可**：MIT ｜ **星标**：⭐ 16.3k
- **最近更新**：2026-11-23（26 天前，活跃）
- **状态**：活跃
- **能力点**：A1 A8 A10 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**："OpenHarness: Open Agent Harness with a Built-in Personal Agent--Ohmo!"
- **核心能力特点**：能力拆解：A1 工具调用循环：轻量代理基础设施：工具调用、技能加载、记忆与多代理协作，附个人代理 ohmo，可接入现有编码订阅。 / A8 长期记忆 / A10 多代理编排｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 35. plandex

- **仓库**：https://github.com/plandex-ai/plandex ｜ **许可**：MIT ｜ **星标**：⭐ 15.9k（较 11-20 +6）
- **最近更新**：2025-10-03（442 天前，停更风险）
- **状态**：停更442天
- **能力点**：A3 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Open source AI coding agent. Designed for large projects and real world tasks.
- **核心能力特点**：能力拆解：A3 ⚠️ 大改动规划｜吸收路径：—
- **开发环境**：go modules ｜ **版本要求**：Go ≥1.23.3（✅实测（仓库 go.mod go 指令））
- **运行环境 · 系统平台**：Linux、命令行工具（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics））
- **运行环境 · 依赖项**：`github.com/davecgh/go-spew`、`github.com/google/go-cmp`、`github.com/jinzhu/copier`、`github.com/pkoukk/tiktoken-go`、`github.com/mattn/go-runewidth`、`github.com/rivo/uniseg`、`github.com/dlclark/regexp2`、`github.com/google/uuid`、`github.com/olekukonko/tablewriter`、`github.com/sashabaranov/go-openai`、`github.com/shopspring/decimal`、`golang.org/x/image`（✅实测（仓库 go.mod） + ✅实测（仓库 package.json dependencies））
- **运行环境 · 部署要求**：Docker Compose 编排（含 plandex-db、plandex-files、plandex-network、plandex-postgres、plandex-server）；README 佐证：export OPENROUTER_API_KEY=... # if using OpenRouter.ai；Go module v0.0.0-20251003214954-e2d772072efa（go install）；README 佐证：export OPENROUTER_API_KEY=... # if using OpenRouter.ai（✅README + ✅实测（Go proxy） + ✅实测（仓库 compose 文件））

### 36. eino

- **仓库**：https://github.com/CloudWeGo/eino ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 13.7k（较 11-20 +151）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：A1 A10 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：The ultimate LLM/AI application development framework in Go.
- **核心能力特点**：能力拆解：A1/A10 Go 编排/流式｜吸收路径：🅰🇨🇳
- **开发环境**：go modules ｜ **版本要求**：Go ≥1.18（✅实测（仓库 go.mod））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`github.com/bmatcuk/doublestar/v4`、`github.com/bytedance/sonic`、`github.com/eino-contrib/jsonschema`、`github.com/google/uuid`、`github.com/nikolalohinski/gonja`、`github.com/slongfield/pyfmt`、`github.com/smartystreets/goconvey`、`github.com/stretchr/testify`、`github.com/wk8/go-ordered-map/v2`、`go.uber.org/mock`、`github.com/bmatcuk/doublestar/v4`、`github.com/bytedance/sonic`（✅实测（go.mod require） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：APIKey: os.Getenv("OPENAI_API_KEY"),；Go module v0.9.23（go install）；需配置 API Key/环境变量；README 佐证：APIKey: os.Getenv("OPENAI_API_KEY"),（✅README + ✅实测（Go proxy） + 📘文档）

### 37. langchain4j

- **仓库**：https://github.com/langchain4j/langchain4j ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 13.4k（较 11-20 +26）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：A1 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：LangChain4j is an idiomatic, open-source Java library for building LLM-powered applications on the JVM. It offers a unified API over popular LLM providers and vector stores, and makes implementing tool calling (including MCP support), agents and RAG easy. It integrates seamlessly with enterprise Java frameworks like Qu…
- **核心能力特点**：能力拆解：A1 Java LLM 框架｜吸收路径：🅰
- **开发环境**：Maven / Gradle（JDK） ｜ **版本要求**：JDK ≥25（✅实测（GitHub Actions java-version））
- **运行环境 · 系统平台**：Linux、CUDA/ROCm（✅实测（CI 工作流） + ✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`@docusaurus/core`、`@docusaurus/plugin-content-docs`、`@docusaurus/preset-classic`、`@docusaurus/theme-mermaid`、`@mdx-js/react`、`clsx`、`docusaurus-lunr-search`、`prism-react-renderer`、`react`、`react-dom`（✅实测（仓库 package.json dependencies））
- **运行环境 · 部署要求**：README 佐证：Our toolbox includes tools ranging from low-level prompt templating, chat memory management, and function calling；README 佐证：Our toolbox includes tools ranging from low-level prompt templating, chat memory management, and function calling（✅README）

### 38. FreeHand

- **仓库**：https://github.com/microsoft/FreeHand ｜ **许可**：MIT ｜ **星标**：⭐ 12.9k
- **最近更新**：2026-12-17（2 天前，活跃）
- **状态**：活跃
- **能力点**：A1 A7 A13 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：The bitter lesson, applied to agent harnesses: preset workflows help weaker models but hold frontier ones back. Freehand keeps only one bash tool, a ~200-word prompt, a context the model manages itself, and a meter for context, cost and time, and leaves the rest to the model.
- **核心能力特点**：能力拆解：A1 工具调用循环：极简代理 Harness：只给前沿模型约 200 字运行时说明、一个 bash 工具与上下文控制权，强调模型自主决策。 / A7 上下文压缩与仓库级上下文 / A13 评测 harness｜吸收路径：🔖选型参考
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：命令行工具（✅实测（GitHub topics））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 39. VoltAgent

- **仓库**：https://github.com/VoltAgent/voltagent ｜ **许可**：MIT ｜ **星标**：⭐ 11.0k（较 11-20 +12）
- **最近更新**：2026-11-06（43 天前）
- **状态**：活跃
- **能力点**：A1 A12 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：AI Agent Engineering Platform built on an Open Source TypeScript AI Agent Framework
- **核心能力特点**：能力拆解：A1/A12 TS Agent 框架+可视化｜吸收路径：🅰
- **开发环境**：Node.js + npm/pnpm（npm 包 voltagent） ｜ **版本要求**：Node.js >=20（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：Linux、浏览器/Web（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`@arethetypeswrong/cli`、`@biomejs/biome`、`@changesets/changelog-github`、`@changesets/cli`、`@commitlint/cli`、`@commitlint/config-conventional`、`@esbuild-plugins/node-resolve`、`@nx/devkit`、`@nx/js`、`@nx/plugin`、`httpx`、`pydantic`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 cerbos、cerbos-config、postgres-test、test_postgres_data）；README 佐证：AI Agent Engineering Platform ｜ VoltAgent is an end-to-end AI Agent Engineering Platform that consists of two main parts:；PyPI 官方包 voltagent 0.1.1（pip/uv 安装）；README 佐证：AI Agent Engineering Platform ｜ VoltAgent is an end-to-end AI Agent Engineering Platform that consists of two main parts:（✅README + ✅实测（PyPI） + ✅实测（仓库 compose 文件））

### 40. mini-swe-agent

- **仓库**：https://github.com/SWE-agent/mini-swe-agent ｜ **许可**：MIT ｜ **星标**：⭐ 10.6k
- **最近更新**：2026-12-08（11 天前，活跃）
- **状态**：活跃
- **能力点**：A3 A13 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：The 100 line AI agent that solves GitHub issues or helps you in your command line. Radically simple, no huge configs, no giant monorepo—but scores >74% on SWE-bench verified!
- **核心能力特点**：能力拆解：A3 计划-执行分离：极简软件工程 Agent：核心仅约百行 Python，除终端外不提供专门工具，用统一 bash 动作解决软件问题，支持本地与多种容器环境。 / A13 评测 harness｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：命令行工具（✅实测（GitHub topics））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 41. harness-sdk

- **仓库**：https://github.com/strands-agents/harness-sdk ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 9.5k
- **最近更新**：2026-12-17（2 天前，活跃）
- **状态**：活跃
- **能力点**：A1 A10 A13 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Build an agent harness and control it end-to-end. Open-source SDK for production AI agents in Python & TypeScript - any model, any cloud.
- **核心能力特点**：能力拆解：A1 工具调用循环：多语言 Agent SDK：Python/TypeScript/Rust 内置生命周期、工具、结构化输出、MCP、多代理与记忆，进程内运行无托管控制面。 / A10 多代理编排 / A13 评测 harness｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 42. ZCode

- **仓库**：https://github.com/zai-org/ZCode ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 9.2k
- **最近更新**：2026-12-07（12 天前，活跃）
- **状态**：活跃
- **能力点**：A1 A6 B11 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Z.ai's coding agent harness. Powerful, intelligent, extensible.
- **核心能力特点**：能力拆解：A1 工具调用循环：AI 编程工作台：桌面、浏览器与终端三种形态，含 Agent CLI 与运行时，面向完整编码任务。 / B11 终端/文件工具集 / A6 会话持久化与断点续跑｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 43. claude-agent-sdk

- **仓库**：https://github.com/anthropics/claude-agent-sdk-python ｜ **许可**：MIT ｜ **星标**：⭐ 8.6k（较 11-20 +49）
- **最近更新**：2026-11-25（24 天前，活跃）
- **状态**：活跃
- **能力点**：A1 A2 A3 A4 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：吸收：🅰 pip install claude-agent-sdk
- **核心能力特点**：能力拆解：A1 A2 A3 A4（Agent 内核全套）｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 hatchling ｜ **版本要求**：>=3.10（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、Windows、macOS（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`license`、`authors`、`classifiers`、`keywords`、`anyio`、`sniffio`、`typing_extensions`、`,`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 python:3.12-slim）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：Python SDK for Claude Agent. See the Claude Agent SDK documentation（https://platform.claude.com/docs/en/agent-sdk/python） for more information. ｜ pip install claude-agent-sdk；README 佐证：Python SDK for Claude Agent. See the Claude Agent SDK documentation（https://platform.claude.com/docs/en/agent-sdk/python） for more information. ｜ pip install claude-agent-sdk（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 44. Codex with ChatGPT

- **仓库**：https://github.com/XiaoDuoYa/codex-with-chatgpt ｜ **许可**：MIT ｜ **星标**：⭐ 7.8k
- **最近更新**：2026-12-10（9 天前，活跃）
- **状态**：活跃
- **能力点**：A3 B1 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：ChatGPT thinks. Codex works. Use ChatGPT as the planning brain while keeping the Codex harness.
- **核心能力特点**：能力拆解：A3 计划-执行分离：把 ChatGPT 网页版变成 Codex 会话的规划与审查大脑、执行权仍归 Codex：Codex 技能配合本地只读 MCP 桥接（OAuth 保护、经 cloudflared 隧道暴露为 ChatGPT 连接器），ChatGPT 按需读取工作区代码行，仓库不整体上传 / B1 MCP 服务端开发｜吸收路径：🅲
- **开发环境**：Node.js + npm/pnpm（npm 包 codex-with-chatgpt） ｜ **版本要求**：Node.js >=20；依赖约束 Node.js>=20（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：Windows、macOS（📘文档）
- **运行环境 · 依赖项**：`@modelcontextprotocol/sdk@latest`、`commander@^14.0.0`、`express@^5.1.0`、`ignore@^7.0.5`、`zod@^3.25.0`、`@types/express`、`@types/node`、`tsx`、`typescript`、`vitest`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：Codex 只负责执行。不用 API Key、不搞逆向代理——官方网页 + 只读 MCP 桥接。 ｜ No API keys, no reverse proxy — official web UI plus a read-only MCP bridge.；浏览器端使用；需配置 API Key/环境变量；README 佐证：Codex 只负责执行。不用 API Key、不搞逆向代理——官方网页 + 只读 MCP 桥接。 ｜ No API keys, no reverse proxy — official web UI plus a read-only MCP bridge.（✅README + 📘文档）

### 45. trueforge

- **仓库**：https://github.com/truefoundry/trueforge ｜ **许可**：MIT ｜ **星标**：⭐ 7.2k
- **最近更新**：2026-12-17（2 天前，活跃）
- **状态**：活跃
- **能力点**：A1 B1 B5 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：The open-source agent harness - the runtime layer that turns an LLM into a working agent.
- **核心能力特点**：能力拆解：A1 工具调用循环：开源代理运行时：统一模型调用、MCP 工具、技能、沙箱、审批、上下文与会话状态，提供聊天界面、HTTP API 与 SDK。 / B1 MCP 服务端开发 / B5 代码沙箱执行｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 46. hyperresearch

- **仓库**：https://github.com/jordan-gibbs/hyperresearch ｜ **许可**：MIT ｜ **星标**：⭐ 5.3k
- **最近更新**：2026-12-08（11 天前，活跃）
- **状态**：活跃
- **能力点**：A1 A7 A13 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Convert Claude Code or Codex into the most intelligent Deep Research Agent. Collect, search, and synthesize web research into a persistent, searchable wiki that builds on itself. Hosted API + MCP: hyperresearch.ai
- **核心能力特点**：能力拆解：A1 工具调用循环：深度研究代理：为 Claude Code/Codex 提供检索、引用核验与持久 wiki，覆盖网页、论文、SEC 文件与临床试验等来源。 / A13 评测 harness / A7 上下文压缩与仓库级上下文｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：服务端、MCP 服务端（✅实测（GitHub topics））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 47. OpenAgents Control

- **仓库**：https://github.com/darrenhinde/OpenAgentsControl ｜ **许可**：MIT ｜ **星标**：⭐ 5.0k
- **最近更新**：2026-11-24（25 天前，活跃）
- **状态**：活跃
- **能力点**：A3 A4 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：AI agent framework for plan-first development workflows with approval-based execution. Multi-language support (TypeScript, Python, Go, Rust) with automatic testing, code review, and validation built for OpenCode
- **核心能力特点**：能力拆解：A3 计划-执行分离：基于 OpenCode 的规划优先 Agent 集（可编辑 Markdown 定义，另提供 Claude Code 插件测试版）：Agent 先加载项目编码模式与上下文，按「提议计划→人工批准→逐步执行并验证」推进，上下文按最小必要信息原则按需加载 / A4 权限与审批门控｜吸收路径：🅰
- **开发环境**：Node.js + npm/pnpm（npm 包 @nextsystems/oac） ｜ **版本要求**：Node.js >=18.0.0（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：Linux、Windows、macOS（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`glob`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：Q: Does this work on Windows?** ｜ A: Bash 3.2+ (macOS default works). Run bash scripts/tests/test-compatibility.sh to check.；README 佐证：Q: Does this work on Windows?** ｜ A: Bash 3.2+ (macOS default works). Run bash scripts/tests/test-compatibility.sh to check.（✅README）

### 48. ACP

- **仓库**：https://github.com/agentclientprotocol/agent-client-protocol ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 4.7k（较 11-20 +59）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：改名→agentclientprotocol/agent-client-protocol（原 zed-industries/agent-client-protocol）
- **能力点**：A1 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：A protocol for connecting any editor to any agent
- **核心能力特点**：能力拆解：A1 编辑器↔Agent 协议｜吸收路径：🅳
- **开发环境**：cargo（crates.io 包 agent-client-protocol） ｜ **版本要求**：Rust ≥1.88.0（MSRV）（✅实测（仓库 Cargo.toml））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`ajv`、`ajv-formats`、`mint`、`prettier`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：This project does not require a Contributor License Agreement (CLA). Instead, contributions are accepted under the following terms:；README 佐证：This project does not require a Contributor License Agreement (CLA). Instead, contributions are accepted under the following terms:（✅README）

### 49. gptme

- **仓库**：https://github.com/gptme/gptme ｜ **许可**：MIT ｜ **星标**：⭐ 4.5k（较 11-20 +6）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：A1 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Your agent in your terminal, equipped with local tools: writes code, uses the terminal, browses the web. Make your own persistent autonomous agent on top!
- **核心能力特点**：能力拆解：A1 轻量｜吸收路径：🅳
- **开发环境**：pip / uv / conda（Python 包），构建后端 poetry ｜ **版本要求**：>=3.11.5,<3.16（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、Windows、命令行工具、macOS、Android、浏览器/Web（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`authors`、`keywords`、`classifiers`、`click`、`click-default-group`、`python-dotenv`、`rich`、`tabulate`、`pick`、`,`、`anthropic`、`click`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 computer-use、gptme-config、gptme-data、gptme-server）；README 佐证：**2025-03** - v0.27.0（https://github.com/gptme/gptme/releases/tag/v0.27.0）: Pre-commit integration, macOS computer use, Claude 3.7 Sonnet, DeepSeek R1, local TTS with Kokoro ｜ 🗃️ **[Cross-harness memory][docs-memory]**；PyPI 官方包 gptme 0.37.0（pip/uv 安装）；浏览器端使用；需配置 API Key/环境变量；README 佐证：**2025-03** - v0.27.0（https://github.com/gptme/gptme/releases/tag/v0.27.0）: Pre-commit integration, macOS computer use, Claude 3.7 Sonnet, DeepSeek R1, local TTS with Kokoro ｜ 🗃️ **[Cross-harness memory][docs-memory]**（✅README + ✅实测（PyPI） + ✅实测（仓库 compose 文件） + 📘文档）

### 50. DeepResearchAgent

- **仓库**：https://github.com/SkyworkAI/DeepResearchAgent ｜ **许可**：MIT ｜ **星标**：⭐ 3.6k
- **最近更新**：2026-05-04（229 天前，停更风险）
- **状态**：停更229天
- **能力点**：A3 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：DeepResearchAgent is a hierarchical multi-agent system designed not only for deep research tasks but also for general-purpose task solving. The framework leverages a top-level planning agent to coordi
- **核心能力特点**：能力拆解：A3 计划-执行分离：分层多 Agent 的深度研究系统（规划层与执行层分离）｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`langchain`、`langchain-openai`、`langchain-anthropic`、`langchain_google_genai`、`langchain_mcp_adapters`、`langchain_community`、`langgraph`、`mmengine`、`google-generativeai`、`openai`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：**Remember**: persist summaries/insights/records to memory for later steps and sessions. ｜ **Memory (src/memory/)**: session/event memory systems for summarization, insights, and long-term state.；需配置 API Key/环境变量；README 佐证：**Remember**: persist summaries/insights/records to memory for later steps and sessions. ｜ **Memory (src/memory/)**: session/event memory systems for summarization, insights, and long-term state.（✅README + 📘文档）

### 51. gptscript

- **仓库**：https://github.com/gptscript-ai/gptscript ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 3.3k（较 11-20 -1）
- **最近更新**：2026-05-22（211 天前，停更风险）
- **状态**：已归档 ｜ ⚠️ 维持
- **能力点**：A1 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Build AI assistants that interact with your systems
- **核心能力特点**：能力拆解：A1 自然语言脚本编排｜吸收路径：🅳
- **历史体检结论**：脚本文档化路线已冷，以参考为主
- **开发环境**：go modules ｜ **版本要求**：Go ≥1.26.2（✅实测（仓库 go.mod））
- **运行环境 · 系统平台**：Linux、Windows、macOS（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`github.com/AlecAivazis/survey/v2`、`github.com/BurntSushi/locker`、`github.com/adrg/xdg`、`github.com/chzyer/readline`、`github.com/docker/cli`、`github.com/docker/docker-credential-helpers`、`github.com/fatih/color`、`github.com/getkin/kin-openapi`、`github.com/go-git/go-git/v5`、`github.com/google/jsonschema-go`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 alpine:latest、python:3.9-slim）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：MacOS and Linux (Homebrew): ｜ brew install gptscript；需配置 API Key/环境变量；README 佐证：MacOS and Linux (Homebrew): ｜ brew install gptscript（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile） + 📘文档）

### 52. Agentless

- **仓库**：https://github.com/OpenAutoCoder/Agentless ｜ **许可**：MIT ｜ **星标**：⭐ 2.1k
- **最近更新**：2024-12-22（727 天前，停更风险）
- **状态**：停更727天
- **能力点**：A3 A13 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Agentless🐱: an agentless approach to automatically solve software development problems
- **核心能力特点**：能力拆解：A3 计划-执行分离：无 Agent 的固定流水线基线：按定位、修复、补丁验证三阶段自动求解软件问题，用测试结果重排候选补丁，成本低且可复现。 / A13 评测 harness（⚠️ 2024-12 后停更）｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 53. claude-swarm

- **仓库**：https://github.com/affaan-m/claude-swarm ｜ **许可**：MIT ｜ **星标**：⭐ 507
- **最近更新**：2026-02-11（311 天前，停更风险）
- **状态**：停更311天
- **能力点**：A3 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Multi-agent orchestration for Claude Code — decompose tasks, coordinate agents, visualize everything in a rich terminal UI
- **核心能力特点**：能力拆解：A3 计划-执行分离：为编码 Agent 分解任务的多 Agent 编排｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包），构建后端 hatchling ｜ **版本要求**：>=3.11（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`authors`、`keywords`、`classifiers`、`claude-agent-sdk`、`textual`、`rich`、`networkx`、`anyio`、`click`、`pydantic`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：See it in action instantly (no API key needed!) ｜ pip install claude-swarm；需配置 API Key/环境变量；README 佐证：See it in action instantly (no API key needed!) ｜ pip install claude-swarm（✅README + 📘文档）

### 54. LoongFlow

- **仓库**：https://github.com/baidu-baige/LoongFlow ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 486
- **最近更新**：2026-04-09（254 天前，停更风险）
- **状态**：停更254天
- **能力点**：A3 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：LoongFlow is an expert-grade Agent framework for Loop Engineering. Through a Plan-Execute-Summary loop and structured experiential memory, it enables AI to continuously think, execute, reflect, and ev
- **核心能力特点**：能力拆解：A3 计划-执行分离：面向 Loop Engineering 的专家级 Agent 框架｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python ≥3.9（参考下限）；依赖约束 python=3.12（✅README（依赖版本约束））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`numpy`、`scipy`、`numba`、`matplotlib`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：LoongFlow requires **Python 3.12** or higher. ｜ Install uv/conda and clone repository；README 佐证：LoongFlow requires **Python 3.12** or higher. ｜ Install uv/conda and clone repository（✅README）

<a id="grp-session"></a>
## 会话持久化与客户端外壳（16 项）

> 「跑在哪、怎么接上」的一类：会话持久化与断点续跑、多端会话服务、跨客户端会话互通，以及把编码 Agent 装进 IDE / 终端 / 桌面外壳的客户端。对应《能力索引》**能力编号 A6 会话持久化与断点续跑**（同一批项目的客户端形态在 F 方向另有 F1 多模型聊天门户）。**选型要点**：先把会话落到文件再谈恢复（Claude Code / codex 的做法）；要跨客户端接管选能读写各家会话格式的（showagent / cross_agent_session_resumer）；要给 CLI Agent 套壳看 xshell 这类轻量 IDE，终端多设备用 dinotty。

### 1. herdr

- **仓库**：https://github.com/herdrdev/herdr ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 55.3k
- **最近更新**：2026-12-05（14 天前，活跃）
- **状态**：活跃
- **能力点**：A2 A6 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：the runtime your coding agents live on
- **核心能力特点**：能力拆解：A6 会话持久化与断点续跑：面向编码 Agent 的 tmux 式终端运行时（单个 Rust 二进制）：终端挂在后台服务上，关客户端或断 SSH 不断活，重启后恢复布局与 Agent 会话，窗格标记 working/blocked/idle，Agent 可经 CLI 与 socket API 互相派活 / A2 子代理并行｜吸收路径：🅰
- **开发环境**：cargo（Rust 工具链） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Linux、Windows、命令行工具（✅实测（CI 矩阵） + ✅实测（GitHub topics））
- **运行环境 · 依赖项**：`ghostty-vt`、`base64`、`bincode`、`bytes`、`clap`、`clap_complete`、`crossterm`、`ctrlc`、`interprocess`、`jsonc-parser`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 2. atuin

- **仓库**：https://github.com/atuinsh/atuin ｜ **许可**：MIT ｜ **星标**：⭐ 33.0k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：A6 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：✨ Shell history and AI agent sessions, searchable, resumable and synced across machines
- **核心能力特点**：能力拆解：A6 会话持久化与断点续跑：Atuin：用 SQLite 替换 shell 历史，记录退出码、工作目录、主机与耗时；新增 Threads 功能捕获 Claude Code、Codex 等编码 Agent 会话，可跨机器、跨 harness 断点恢复，内置 MCP 供 Agent 检索，支持端到端加密同步或纯离线｜吸收路径：🅰
- **开发环境**：cargo（crates.io 包 None） ｜ **版本要求**：Rust ≥1.95.0（MSRV）（✅实测（仓库 Cargo.toml））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：`atuin-ai`、`atuin-client`、`atuin-common`、`atuin-daemon`、`atuin-domain`、`atuin-dotfiles`、`atuin-history`、`atuin-kv`、`atuin-octavo`、`atuin-pty-proxy`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 chef、debian:bookworm-20261123-slim）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）（✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 3. Happy

- **仓库**：https://github.com/slopus/happy ｜ **许可**：MIT ｜ **星标**：⭐ 25.1k
- **最近更新**：2026-12-13（6 天前，活跃）
- **状态**：活跃
- **能力点**：A2 A6 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Orchestrate Claude, Codex and Grok in one app. Open-source (MIT), reuses the subscriptions you already pay for.
- **核心能力特点**：能力拆解：A6 会话持久化与断点续跑：手机端（iOS/Android/Web）+ CLI + 中继服务器的编码 Agent 伴侣：以自有 Claude、Codex、Grok 订阅登录，会话经端到端加密同步到手机续控，可邀请他人进同一会话共同驾驭；原 CLI 用 happy claude / happy codex 包装 / A2 子代理并行｜吸收路径：🅱
- **开发环境**：SwiftPM / Xcode ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux、桌面端、命令行工具、Windows、macOS、Android、iOS（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`tsx`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 deps、node:24）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：**slopus/happy（https://github.com/slopus/happy）** ← this repository | **The mobile app (iOS, Android, web), the original CLI, and the relay server** | ｜ slopus/happy-desktop（https://github.com/slopus/happy-desktop） | The desktop app for macOS, Windows, and Linux |；README 佐证：**slopus/happy（https://github.com/slopus/happy）** ← this repository | **The mobile app (iOS, Android, web), the original CLI, and the relay server** | ｜ slopus/happy-desktop（https://github.com/slopus/happy-desktop） | The desktop app for macOS, Windows, and Linux |（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 4. maka

- **仓库**：https://github.com/apache/maka ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 6.0k
- **最近更新**：2026-12-13（6 天前，活跃）
- **状态**：活跃
- **能力点**：A5 A6 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Apache Maka (Incubating) is a high-performance agent workspace that keeps a complete record of everything it did.
- **核心能力特点**：能力拆解：A6 会话持久化与断点续跑：本地优先的 Agent 工作台：Rust 运行时宿主统一管模型执行、沙箱、审批与状态库，按事件溯源留全量运行账本，终端与桌面共用同一宿主。 / A5 检查点与回滚｜吸收路径：🅱
- **开发环境**：Node.js + npm/pnpm（npm 包 maka） ｜ **版本要求**：Node.js >=24.0.0（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：macOS、Linux、命令行工具、桌面端（✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`@biomejs/biome`、`esbuild`、`husky`、`typescript`、`yaml`、`zod`、`zstd`、`asyncband`、`mxc-sdk`、`maka-python-runtime`、SQLite（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：Add --no-default-features on headless hosts to also skip the Linux native-desktop Computer Use feature (X11 development libraries). ｜ platform/（platform/README.md） | Plugin kernel, SQLite event log, Host runtime, V8/Python sandboxes, OS isolation, and Computer Use |；README 佐证：Add --no-default-features on headless hosts to also skip the Linux native-desktop Computer Use feature (X11 development libraries). ｜ platform/（platform/README.md） | Plugin kernel, SQLite event log, Host runtime, V8/Python sandboxes, OS isolation, and Computer Use |（✅README）

### 5. cli

- **仓库**：https://github.com/entireio/cli ｜ **许可**：MIT ｜ **星标**：⭐ 5.4k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：A6 A13 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：📜 Entire CLI hooks into your Git workflow to capture AI agent sessions as you work. Sessions are indexed alongside commits, creating a searchable record of how code was written in your repo.
- **核心能力特点**：能力拆解：A6 会话持久化与断点续跑：把 Agent 会话按提交锚定存进 Git 的 CLI：每次推送给出变更前情提要并跑自定义评测，让代码与怎么写出的一起可检索。 / A13 评测 harness｜吸收路径：🅰
- **开发环境**：go modules ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：macOS、Linux、Windows（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 mcr.microsoft.com/devcontainers/base:ubuntu-24.04）；README 佐证：brew install --cask entireio/tap/entire          # macOS and Linux ｜ curl -fsSL https://entire.com/install.sh | bash  # macOS and Linux, without Homebrew；README 佐证：brew install --cask entireio/tap/entire          # macOS and Linux ｜ curl -fsSL https://entire.com/install.sh | bash  # macOS and Linux, without Homebrew（✅README + ✅实测（仓库 Dockerfile））

### 6. KiroCrew

- **仓库**：https://github.com/kirodotdev/KiroCrew ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 5.3k
- **最近更新**：2026-12-13（6 天前，活跃）
- **状态**：活跃
- **能力点**：A3 A6 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：A persistent workspace for development work that self-improves and continues beyond one session.
- **核心能力特点**：能力拆解：A6 会话持久化与断点续跑：常驻开发工作区：多步任务可无人值守长跑，定时作业与心跳监控，桌面、网页、命令行及聊天渠道续接同一份工作。 / A3 计划-执行分离｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：macOS、Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker Compose 编排（含 kirocrew、kirocrew-home）（✅实测（仓库 compose 文件））

### 7. Continuous-Claude-v3

- **仓库**：https://github.com/parcadei/Continuous-Claude-v3 ｜ **许可**：MIT ｜ **星标**：⭐ 4.0k
- **最近更新**：2026-11-16（33 天前）
- **状态**：活跃
- **能力点**：A6 A7 F12 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Context management for Claude Code. Hooks maintain state via ledgers and handoffs. MCP execution without context pollution. Agent orchestration with isolated context windows.
- **核心能力特点**：能力拆解：A6 会话持久化与断点续跑：Claude Code 持续化环境：用 hooks、账本与交接维护跨会话状态，隔离上下文并编排 109 个技能与 32 个代理。 / A7 上下文压缩与仓库级上下文 / F12 技能包/插件生态｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：命令行工具（✅实测（GitHub topics））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 8. LongHorizon-Harness

- **仓库**：https://github.com/AMAP-ML/LongHorizon-Harness ｜ **许可**：MIT ｜ **星标**：⭐ 1.9k
- **最近更新**：2026-12-01（18 天前，活跃）
- **状态**：活跃
- **能力点**：A5 A6 B4 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：The long-horizon computer-use harness. Run AI agents across desktop apps and the CLI for extended periods while preserving task state and making reliable progress on complex workflows. Features fresh-context execution, durable verified state, independent auditing, recoverable progress, and native Claude Code / Codex /…
- **核心能力特点**：能力拆解：A6 会话持久化与断点续跑：面向计算机操作 Agent 的循环工程系统：给 Claude Code/Codex/OpenCode/DeepSeek Harness 一个目标，跨桌面应用与终端持续规划—执行—验证—检查点或恢复，直到任务完成。 / A5 检查点与回滚 / B4 桌面 GUI 操作｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：命令行工具、桌面端（✅实测（GitHub topics））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 9. agent-sessions

- **仓库**：https://github.com/jazzyalex/agent-sessions ｜ **许可**：MIT ｜ **星标**：⭐ 957
- **最近更新**：2026-11-25（24 天前，活跃）
- **状态**：活跃
- **能力点**：A6 F1 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Local-first macOS app to browse, search, analyze, and resume supported AI coding-agent session history across Codex, Claude Code, OpenCode, Cursor Agent, Antigravity, Hermes, OpenClaw, Copilot CLI, an
- **核心能力特点**：能力拆解：A6 会话持久化与断点续跑：本地优先的 macOS 应用，浏览/搜索/分析并恢复各家 AI 编码 Agent 会话（/F1 客户端形态）｜吸收路径：🅱
- **开发环境**：SwiftPM / Xcode ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：macOS（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 10. dinotty

- **仓库**：https://github.com/xichan96/dinotty ｜ **许可**：MIT ｜ **星标**：⭐ 741
- **最近更新**：2026-11-27（22 天前，活跃）
- **状态**：活跃
- **能力点**：A6 B11 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Multi-device terminal server for AI coding agents. Server-side VTE, session persistence, file browser, web preview, plugin system. Self-hosted.
- **核心能力特点**：能力拆解：A6 会话持久化与断点续跑：面向 AI 编码 Agent 的多设备终端服务端（服务端 VTE + 会话持久化）/ B11 终端/文件工具集｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux、Windows、macOS（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`axum`、`tokio`、`tower-http`、`serde`、`serde_json`、`semver`、`time`、`portable-pty`、`tracing`、`tracing-subscriber`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 dinotty、dinotty-data）；README 佐证：**System monitor** — real-time CPU/memory/network charts ｜ Download the installer or binary for your platform from GitHub Releases（https://github.com/xichan96/dinotty/releases）:；需源码构建；README 佐证：**System monitor** — real-time CPU/memory/network charts ｜ Download the installer or binary for your platform from GitHub Releases（https://github.com/xichan96/dinotty/releases）:（✅README + ✅实测（仓库 compose 文件） + 📘文档）

### 11. fast-resume

- **仓库**：https://github.com/angristan/fast-resume ｜ **许可**：MIT ｜ **星标**：⭐ 197
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：A6 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Find that one coding agent session you want to get back to!
- **核心能力特点**：能力拆解：A6 会话持久化与断点续跑：按关键词快速找回某个历史编码 Agent 会话｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：>=3.9（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、macOS（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`anyhow`、`arboard`、`chrono`、`clap`、`crossterm`、`dirs`、`fs4`、`image`、`once_cell`、`ratatui`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：Homebrew is the simplest option on macOS and Linux: ｜ brew install fast-resume；README 佐证：Homebrew is the simplest option on macOS and Linux: ｜ brew install fast-resume（✅README）

### 12. cross_agent_session_resumer

- **仓库**：https://github.com/Dicklesworthstone/cross_agent_session_resumer ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 131
- **最近更新**：2026-11-21（28 天前，活跃）
- **状态**：活跃
- **能力点**：A6 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Resume AI coding sessions across providers: converts Codex, Claude, Gemini, and other session formats through a canonical IR so you can pick up where you left off in any tool
- **核心能力特点**：能力拆解：A6 会话持久化与断点续跑：跨供应商恢复 AI 编码会话（Codex / Claude / Gemini 会话互转）｜吸收路径：🅱
- **开发环境**：cargo（Rust 工具链） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux、macOS（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`anyhow`、`jiff`、`clap`、`clap_complete`、`colored`、`dirs`、`glob`、`rusqlite`、`serde`、`sha2`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：That installer is the primary distribution path. It handles platform detection, secure artifact verification, fallback source builds, shell completions, and agent-oriented local setup in one step. ｜ Platform targeting | Detects Linux/macOS + x86_64/aarch64 and picks the right artifact |；需源码构建；README 佐证：That installer is the primary distribution path. It handles platform detection, secure artifact verification, fallback source builds, shell completions, and agent-oriented local setup in one step. ｜ Platform targeting | Detects Linux/macOS + x86_64/aarch64 and picks the right artifact |（✅README + 📘文档）

### 13. showagent

- **仓库**：https://github.com/aytzey/showagent ｜ **许可**：MIT ｜ **星标**：⭐ 74
- **最近更新**：2026-11-28（21 天前，活跃）
- **状态**：活跃
- **能力点**：A6 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Switch coding agents mid-task and keep the conversation. Find every local Claude Code, Codex, Gemini CLI, OpenCode, Antigravity & Pi session in one terminal picker; resume it, branch it from any messa
- **核心能力特点**：能力拆解：A6 会话持久化与断点续跑：任务中途切换编码 Agent 并保留整段对话（跨客户端续接）｜吸收路径：🅱
- **开发环境**：go modules ｜ **版本要求**：Go ≥1.26.11（✅实测（仓库 go.mod））
- **运行环境 · 系统平台**：Linux、Windows、macOS（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`charm.land/bubbles/v2`、`charm.land/bubbletea/v2`、`charm.land/lipgloss/v2`、`github.com/atotto/clipboard`、`github.com/charmbracelet/x/ansi`、`github.com/charmbracelet/x/term`、`github.com/modelcontextprotocol/go-sdk`、`golang.org/x/sys`、`github.com/charmbracelet/colorprofile`、`github.com/charmbracelet/ultraviolet`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：Linux and macOS** ｜ With Homebrew, run brew install aytzey/tap/showagent. Check with；README 佐证：Linux and macOS** ｜ With Homebrew, run brew install aytzey/tap/showagent. Check with（✅README）

### 14. sessions

- **仓库**：https://github.com/nicknisi/sessions ｜ **许可**：MIT ｜ **星标**：⭐ 53
- **最近更新**：2026-11-16（33 天前）
- **状态**：活跃
- **能力点**：A6 A8 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Search and memory across your AI coding sessions — one index over Claude Code, Codex, and Pi. Fuzzy-find and resume from the CLI, give agents recall via MCP, and get usage reports.
- **核心能力特点**：能力拆解：A6 会话持久化与断点续跑：跨 AI 编码会话的统一检索与记忆（一个索引覆盖多客户端）/ A8 长期记忆｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`@modelcontextprotocol/sdk@^1.29.0`、`zod@^4.4.3`、`@oxlint/plugins`、`@types/bun`、`oxfmt`、`oxlint`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：Search and memory across your AI coding sessions.<br/> ｜ **Agent memory (MCP)** — agents search your history, pull a repo-scoped context primer when you return to a codebase, and answer "what did I do last week?" via bundled skills.；README 佐证：Search and memory across your AI coding sessions.<br/> ｜ **Agent memory (MCP)** — agents search your history, pull a repo-scoped context primer when you return to a codebase, and answer "what did I do last week?" via bundled skills.（✅README）

### 15. xshell

- **仓库**：https://github.com/xshell-sh/xshell ｜ **许可**：MIT ｜ **星标**：⭐ 40
- **最近更新**：2026-10-20（60 天前）
- **状态**：活跃
- **能力点**：A6 B4 F1 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：A tiny IDE for your AI CLI agents. Use them as browser style tabs. One click session resume.
- **核心能力特点**：能力拆解：A6 会话持久化与断点续跑：给 AI CLI Agent 用的迷你 IDE（标签页式多会话 + 一键恢复）/ F1 多模型聊天门户（/B4 桌面 GUI 操作）｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Windows、macOS、Linux（📘文档）
- **运行环境 · 依赖项**：`@tauri-apps/api@^2`、`@tauri-apps/plugin-dialog@^2`、`@tauri-apps/plugin-process@^2`、`@tauri-apps/plugin-store@^2`、`@tauri-apps/plugin-updater@^2`、`@xterm/addon-fit@^0.10.0`、`@xterm/addon-unicode11@^0.8.0`、`@xterm/addon-web-links@^0.11.0`、`@xterm/addon-webgl@^0.18.0`、`@xterm/xterm@^5.5.0`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：Built with Tauri 2 and Rust. Native on Windows, macOS, and Linux. ｜ Windows (PowerShell)**；README 佐证：Built with Tauri 2 and Rust. Native on Windows, macOS, and Linux. ｜ Windows (PowerShell)**（✅README）

### 16. agent-session-browser

- **仓库**：https://github.com/gautamgpt1/agent-session-browser ｜ **许可**：MIT ｜ **星标**：⭐ 37
- **最近更新**：2026-09-12（98 天前）
- **状态**：活跃
- **能力点**：A6 F1 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Browse, filter, export, and resume local Codex, Claude Code, Gemini CLI, Pi, and Antigravity sessions.
- **核心能力特点**：能力拆解：A6 会话持久化与断点续跑：浏览/过滤/导出/恢复本地 Codex、Claude Code、Gemini CLI、Pi 会话（/F1 客户端形态）｜吸收路径：🅱
- **开发环境**：Node.js + npm/pnpm（npm 包 agent-session-browser） ｜ **版本要求**：Node.js >=22.13.0（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：Linux、Windows、macOS、浏览器/Web（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`@streamparser/json@^0.0.26`、`chokidar@^4.0.3`、`express@^5.2.1`、`lucide-react@^1.21.0`、`react@^19.2.3`、`react-dom@^19.2.3`、`react-markdown@^10.1.0`、`remark-gfm@^4.0.1`、`@playwright/test`、`@types/express`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：npm install -g agent-session-browser ｜ The -g flag is required to make asb available system-wide. A project-local npm install agent-session-browser does not create a terminal command you can use everywhere.；README 佐证：npm install -g agent-session-browser ｜ The -g flag is required to make asb available system-wide. A project-local npm install agent-session-browser does not create a terminal command you can use everywhere.（✅README）

<a id="grp-guard"></a>
## 权限审批、运行时治理与检查点回滚（41 项）

> 「敢不敢放它跑」的一类：工具调用前的权限与审批门控、运行时策略强制与审计留痕，以及长程任务的检查点与回滚。对应《能力索引》**能力编号 A4 权限与审批门控、A5 检查点与回滚**。**选型要点**：写操作默认要人审放行（Aegis / cordum / agentgate）；要崩溃可恢复选有持久化执行设计的（Conductor / inferable / durable-swarm / trigora）；上生产前用 SAST 扫一遍提示与工具（SafeAI）。

### 1. langgraph

- **仓库**：https://github.com/langchain-ai/langgraph ｜ **许可**：MIT ｜ **星标**：⭐ 45.4k（较 11-20 +298）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：专项来源 RAG
- **能力点**：A5 A6 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：状态机/图式 Agent 编排（可持久化、可回放、人在环）
- **核心能力特点**：Agentic RAG（多轮检索、self-query、路由）落地的工程基座；能力拆解：A5/A6状态机/checkpoint/人审｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.10–3.13（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`langchain-core`、`langgraph-checkpoint`、`langgraph-prebuilt`、`langgraph-sdk`、`pydantic`、`xxhash`、SQLite（✅实测（PyPI requires_dist） + 📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 api、postgres、redis）；README 佐证：pip install -U langgraph；PyPI 官方包 langgraph 1.2.24（pip/uv 安装）；README 佐证：pip install -U langgraph（✅README + ✅实测（PyPI） + ✅实测（仓库 compose 文件））

### 2. Conductor

- **仓库**：https://github.com/conductor-oss/conductor ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 32.5k
- **最近更新**：2026-11-27（22 天前，活跃）
- **状态**：活跃
- **能力点**：A5 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Conductor is an event driven agentic workflow engine providing durable and highly resilient execution engine for applications and AI Agents
- **核心能力特点**：能力拆解：A5 检查点与回滚：事件驱动的 Agent 工作流引擎（大规模持久化执行）｜吸收路径：🅱
- **开发环境**：Maven / Gradle（JDK） ｜ **版本要求**：Node.js 22（✅实测（GitHub Actions 工作流版本矩阵））
- **运行环境 · 系统平台**：Linux、Windows、macOS、容器化（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`org.springframework.boot:spring-boot-starter`、`org.springframework.boot:spring-boot-starter-web`、`org.springframework.boot:spring-boot-autoconfigure`、`software.amazon.awssdk:bedrockagentruntime:${revAwsSdk}`、`org.xerial:sqlite-jdbc:${sqliteJdbc}`、`org.springframework:spring-webmvc`、`org.graalvm.polyglot:polyglot:${revGraalVM}`、`org.graalvm.js:js:${revGraalVM}`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：npm install -g @conductor-oss/conductor-cli ｜ docker run -p 5000:5000 -p 8080:8080 conductoross/conductor:next；README 佐证：npm install -g @conductor-oss/conductor-cli ｜ docker run -p 5000:5000 -p 8080:8080 conductoross/conductor:next（✅README）

### 3. temporal

- **仓库**：https://github.com/temporalio/temporal ｜ **许可**：MIT ｜ **星标**：⭐ 25.1k
- **最近更新**：2026-12-17（2 天前，活跃）
- **状态**：活跃
- **能力点**：A5 F2 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Temporal service
- **核心能力特点**：能力拆解：A5 检查点与回滚：持久化执行平台：以 Workflow 执行应用逻辑，自动处理间歇性故障与失败重试，源自 Uber Cadence，为长流程与多 Agent 编排提供可靠检查点基础。 / F2 工作流自动化引擎｜吸收路径：🅰
- **开发环境**：go modules ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：ROS（✅实测（GitHub topics））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 4. hydra

- **仓库**：https://github.com/ory/hydra ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 17.7k
- **最近更新**：2026-07-29（143 天前）
- **状态**：活跃
- **能力点**：A4 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Internet-scale OpenID Certified™ OpenID Connect and OAuth2.1 provider that integrates with your user management through headless APIs. Solve OIDC/OAuth2 user cases over night. Consume as a service on Ory Network or self-host. Trusted by OpenAI and many others for scale and security. Written in Go.
- **核心能力特点**：能力拆解：A4 权限与审批门控：OAuth 与 OpenID Connect 授权服务器：负责令牌签发与校验、客户端管理及登录同意流程编排，用户体系交由外部身份提供方，适合作为独立授权层。｜吸收路径：🅰
- **开发环境**：go modules ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：容器化(Docker)、服务端（✅实测（GitHub topics））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 5. Plannotator

- **仓库**：https://github.com/backnotprop/plannotator ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 17.3k
- **最近更新**：2026-12-13（6 天前，活跃）
- **状态**：活跃
- **能力点**：A4 F12 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：The workspace to stay in the loop and on top of agents - shape, decide, plan, annotate, review code, share with team, and send all feedback to agents with one click.
- **核心能力特点**：能力拆解：A4 权限与审批门控：本地浏览器内的人工审批与批注界面，经插件/钩子接入 Claude Code、Codex、OpenCode 等编码 Agent：Agent 提出计划、HTML 产物或完成改动时自动弹出，人工圈注评论后一键回传；含 diff/PR 审查、引导式分章审查与收件箱（可走 MCP） / F12 技能包/插件生态｜吸收路径：🅰
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：macOS、Linux、Windows（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：Prefer it standalone? Plannotator TUI（https://github.com/plannotator/plannotator-tui） powers the document review and runs without Herdr: brew install plannotator/tap/plannotator-tui. ｜ macOS / Linux / WSL；需配置 API Key/环境变量；README 佐证：Prefer it standalone? Plannotator TUI（https://github.com/plannotator/plannotator-tui） powers the document review and runs without Herdr: brew install plannotator/tap/plannotator-tui. ｜ macOS / Linux / WSL（✅README + 📘文档）

### 6. logto

- **仓库**：https://github.com/logto-io/logto ｜ **许可**：MPL-2.0 ｜ **星标**：⭐ 15.1k
- **最近更新**：2026-12-17（2 天前，活跃）
- **状态**：活跃
- **能力点**：A4 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：🧑‍🚀 Authentication and authorization infrastructure for SaaS and AI apps, built on OIDC and OAuth 2.1 with multi-tenancy, SSO, and RBAC.
- **核心能力特点**：能力拆解：A4 权限与审批门控：面向 SaaS 与 AI 应用的身份基础设施：基于 OIDC 与 OAuth 提供多租户、企业单点登录与角色权限，内置可定制登录流程与多框架 SDK，并预留代理架构支持。｜吸收路径：🅰
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 7. HumanLayer

- **仓库**：https://github.com/humanlayer/humanlayer ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 13.0k
- **最近更新**：2026-12-06（13 天前，活跃）
- **状态**：活跃
- **能力点**：A2 A4 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：multiplayer coding agent workspace
- **核心能力特点**：能力拆解：A4 权限与审批门控：多人协作的编码 Agent 工作区：在各主机上以 daemon 运行 Claude Code、Codex、OpenCode、Pi 会话，任务、会话、计划与审查在桌面端、Web 端与主机间经 Postgres 同步层保持一致，供团队共同驾驭；Bun+Turborepo 单体仓库，可自托管 / A2 子代理并行｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：macOS、Linux、容器化（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：apps/riptide-electron, apps/riptide-native: the macOS desktop apps (Electron, Tauri) ｜ ⚠️ note - If you use the Docker Compose file as a starter for self hosting, please note that it uses default/simple passwords that should be updated before you deploy.；README 佐证：apps/riptide-electron, apps/riptide-native: the macOS desktop apps (Electron, Tauri) ｜ ⚠️ note - If you use the Docker Compose file as a starter for self hosting, please note that it uses default/simple passwords that should be updated before you deploy.（✅README）

### 8. spicedb

- **仓库**：https://github.com/authzed/spicedb ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 7.3k
- **最近更新**：2026-12-17（2 天前，活跃）
- **状态**：活跃
- **能力点**：A4 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Open Source, Google Zanzibar-inspired database for scalably storing and querying fine-grained authorization data
- **核心能力特点**：能力拆解：A4 权限与审批门控：Zanzibar 式授权数据库：用 schema 定义资源与关系并写入关系数据，通过权限检查接口回答“某主体能否对某资源执行某动作”，也可反向查询可访问范围。｜吸收路径：🅰
- **开发环境**：go modules ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Kubernetes（✅实测（GitHub topics））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 9. destructive_command_guard

- **仓库**：https://github.com/Dicklesworthstone/destructive_command_guard ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 6.4k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：A4 F12 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：A fast Rust safety hook that blocks destructive shell, git, and filesystem commands before AI coding agents run them. 50+ security packs (databases, Kubernetes, Docker, cloud, Terraform), heredoc/inline-script scanning, CI scan mode, and explain mode; works with Claude Code, Codex, Gemini, Copilot, Cursor, and more.
- **核心能力特点**：能力拆解：A4 权限与审批门控：dcg：Rust 高性能钩子，在 Claude Code、Codex、Cursor 等编码 Agent 执行前拦截 rm -rf、git reset --hard、DROP TABLE 等破坏性命令，内置 50 多个安全规则包（数据库、Docker、Terraform 等），支持内联脚本扫描与 explain 模式 / F12 技能包/插件生态｜吸收路径：🅰
- **开发环境**：cargo（Rust 工具链） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：macOS、Linux、Windows、命令行工具（✅实测（CI 矩阵） + ✅实测（GitHub topics））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 10. openfga

- **仓库**：https://github.com/openfga/openfga ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 6.3k
- **最近更新**：2026-12-17（2 天前，活跃）
- **状态**：活跃
- **能力点**：A4 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：A high-performance and flexible authorization/permission engine built for developers and inspired by Google Zanzibar.
- **核心能力特点**：能力拆解：A4 权限与审批门控：Zanzibar 风格授权引擎：以模型定义细粒度访问控制，通过 HTTP 与 gRPC 接口执行权限判定，支持多种存储后端、多语言 SDK、命令行与测试演练场。｜吸收路径：🅰
- **开发环境**：go modules ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 11. nono

- **仓库**：https://github.com/nolabs-ai/nono ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 5.3k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：A4 I3 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：agent runtime security - zero trust, zero setup, zero latency agent sandboxing
- **核心能力特点**：能力拆解：A4 权限与审批门控：内核级 Agent 运行时沙箱：单二进制免 root，按工具开临时沙箱限定文件、网络与环境变量，凭据经代理注入并用幻影令牌隔离。 / I3 内容安全 / 注入防护模型｜吸收路径：🅰
- **开发环境**：cargo（crates.io 包 None） ｜ **版本要求**：Rust ≥1.95（MSRV）（✅实测（仓库 Cargo.toml））
- **运行环境 · 系统平台**：Linux、Windows、macOS（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`thiserror`、`serde`、`serde_json`、`toml`、`tracing`、`zeroize`、`sigstore-sign`、`sigstore-verify`、`sha2`、`sha1`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：nono supports macOS, Linux, and Windows (WSL2). ｜ macOS / Linux (Homebrew)；README 佐证：nono supports macOS, Linux, and Windows (WSL2). ｜ macOS / Linux (Homebrew)（✅README）

### 12. AutoSwarm-Shadow-Adapter

- **仓库**：https://github.com/AhmadHassan-BTed/AutoSwarm-Shadow-Adapter ｜ **许可**：MIT ｜ **星标**：⭐ 5.1k
- **最近更新**：2026-11-09（40 天前）
- **状态**：活跃
- **能力点**：A4 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Zero-modification Human-in-the-Loop adapter for OpenOPC's agentic DAG runtime.
- **核心能力特点**：能力拆解：A4 权限与审批门控：AutoSwarm 人机协同适配器：让 Agent DAG 在需要人工签核或远程自带算力执行时非阻塞暂停并持久化到 SQLite，任务不超时、不卡并行分支，带多用户 JWT 队列、附件、审计时间线与返工状态｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包），构建后端 hatchling ｜ **版本要求**：>=3.10（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`license`、`authors`、`keywords`、`classifiers`、`pydantic`、`pydantic-settings`、`aiosqlite`、`fastapi`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：**Silicon BYOC Worker**: A remote GPU node running shadow-worker --role senior_developer polls the API, claims the task, and executes inference on its local model. ｜ pip install AutoSwarm-shadow-adapter；README 佐证：**Silicon BYOC Worker**: A remote GPU node running shadow-worker --role senior_developer polls the API, claims the task, and executes inference on its local model. ｜ pip install AutoSwarm-shadow-adapter（✅README）

### 13. coral

- **仓库**：https://github.com/withcoral/coral ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 5.0k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：A4 B2 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Execution rails for agents. Equip your AI to work with sensitive enterprise systems. Give agents precise permissions and custom tools that work faster with fewer tokens.
- **核心能力特点**：能力拆解：A4 权限与审批门控：自托管 Agent 执行网关：Agent 用短 TypeScript 程序调工具，调用先过放行、询问、阻断三档策略再注入凭据，成功代码可固化为团队工具。 / B2 MCP 网关与治理｜吸收路径：🅱
- **开发环境**：cargo（crates.io 包 None） ｜ **版本要求**：Rust ≥1.100（MSRV）（✅实测（仓库 Cargo.toml））
- **运行环境 · 系统平台**：Linux、Windows、macOS、服务端、MCP 服务端、可自托管、容器化、Kubernetes（✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`assert_cmd`、`anyhow`、`argon2`、`async-trait`、`axum`、`aws-config`、`aws-credential-types`、`aws-lc-rs`、`aws-sdk-sts`、`aws-sigv4`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：download page（https://withcoral.com/download）. It runs on macOS ｜ (Apple silicon), Windows (x64), and Linux (x86_64).；README 佐证：download page（https://withcoral.com/download）. It runs on macOS ｜ (Apple silicon), Windows (x64), and Linux (x86_64).（✅README）

### 14. restate

- **仓库**：https://github.com/restatedev/restate ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 4.8k
- **最近更新**：2026-12-17（2 天前，活跃）
- **状态**：活跃
- **能力点**：A5 F2 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Restate is the platform for building resilient applications that tolerate all infrastructure faults w/o the need for a PhD.
- **核心能力特点**：能力拆解：A5 检查点与回滚：分布式持久化执行平台：为日常构件提供分布式持久版本，支持 Durable AI Agents、Workflow as Code、微服务编排与有状态 Actor，覆盖 TypeScript/Java/Python/Go/Rust SDK。 / F2 工作流自动化引擎｜吸收路径：🅰
- **开发环境**：cargo（Rust 工具链） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：命令行工具、ROS、服务端（✅实测（GitHub topics））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 15. cerbos

- **仓库**：https://github.com/cerbos/cerbos ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 4.7k
- **最近更新**：2026-12-16（3 天前，活跃）
- **状态**：活跃
- **能力点**：A4 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Cerbos is an open-core authorization management platform for authorizing every identity and governing every action across applications, gateways, workloads, and AI agents.
- **核心能力特点**：能力拆解：A4 权限与审批门控：授权决策服务：用 YAML 策略按主体、动作与资源定义上下文感知规则，通过 CheckResources 与 PlanResources 接口返回判定结果与可访问资源清单。｜吸收路径：🅰
- **开发环境**：go modules ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Kubernetes（✅实测（GitHub topics））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 16. medplum

- **仓库**：https://github.com/medplum/medplum ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 2.9k
- **最近更新**：2026-12-17（2 天前，活跃）
- **状态**：活跃
- **能力点**：A4 B5 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Medplum is a healthcare platform that helps you quickly develop high-quality compliant applications.
- **核心能力特点**：能力拆解：A4 权限与审批门控：医疗应用开发平台：提供 FHIR 数据仓、基于 OAuth 与 SMART-on-FHIR 的身份权限、客户端 SDK，以及服务端 Bot 业务逻辑。 / B5 代码沙箱执行｜吸收路径：🔖选型参考
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Electron 桌面、服务端（✅实测（GitHub topics））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 17. agents-from-scratch

- **仓库**：https://github.com/langchain-ai/agents-from-scratch ｜ **许可**：MIT ｜ **星标**：⭐ 2.5k
- **最近更新**：2026-08-11（130 天前）
- **状态**：活跃
- **能力点**：A4 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Build an email assistant with human-in-the-loop and memory
- **核心能力特点**：能力拆解：A4 权限与审批门控：从零构建带人在回路（human-in-the-loop）的 Agent｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.11,<3.14（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`langchain`、`langchain-core`、`langchain-openai`、`langgraph`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：Ensure you're using Python 3.11 or later. ｜ If you don't have an OpenAI API key, you can sign up here（https://openai.com/index/openai-api/）.；需配置 API Key/环境变量；README 佐证：Ensure you're using Python 3.11 or later. ｜ If you don't have an OpenAI API key, you can sign up here（https://openai.com/index/openai-api/）.（✅README + 📘文档）

### 18. dbos-transact-py

- **仓库**：https://github.com/dbos-inc/dbos-transact-py ｜ **许可**：MIT ｜ **星标**：⭐ 1.8k
- **最近更新**：2026-12-16（3 天前，活跃）
- **状态**：活跃
- **能力点**：A5 F2 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Database-Backed Durable Python Workflows
- **核心能力特点**：能力拆解：A5 检查点与回滚：基于 Postgres 的轻量持久化工作流库：在代码里标注工作流与步骤即可获得检查点与崩溃恢复，无需额外编排器或队列基础设施，主打可靠处理故障。 / F2 工作流自动化引擎｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：ROS（✅实测（GitHub topics））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 19. agent-foundation

- **仓库**：https://github.com/converge-ai-labs/agent-foundation ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 1.7k
- **最近更新**：2026-11-28（21 天前，活跃）
- **状态**：活跃
- **能力点**：A5 A6 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：a13n - Build, run, and manage AI agents at scale on your own infrastructure. Open source, with a built-in harness, durable execution, multi-provider support, and a management console. Built With Love
- **核心能力特点**：能力拆解：A5 检查点与回滚：自建基础设施上大规模构建/运行/管理 AI Agent 的平台（/A6 会话持久化）｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：>=3.13（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux（✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker Compose 编排（含 options、postgres、redis）（✅实测（仓库 compose 文件））

### 20. AgentRun

- **仓库**：https://github.com/Parcha-ai/agentrun ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 1.3k
- **最近更新**：2026-11-28（21 天前，活跃）
- **状态**：活跃
- **能力点**：A5 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：AgentRun is an open-source agent operating system that supercharges your agents. It adds self-improvement, durable execution and a control plane on top of your choice of agent harness, compute and mod
- **核心能力特点**：能力拆解：A5 检查点与回滚：开源 Agent 操作系统（运行、状态与恢复）｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.13（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：macOS、Linux、Android、浏览器/Web、容器化（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`@fontsource/jetbrains-mono`、`@fontsource/schibsted-grotesk`、`@headlessui/react`、`class-variance-authority`、`clsx`、`cronstrue`、`dompurify`、`lucide-react`、`marked`、`react`、`react-dom`、`tailwind-merge`（✅实测（仓库 package.json dependencies））
- **运行环境 · 部署要求**：README 佐证：AgentRun is an open-source platform that supercharges your agents. It adds self-improvement, durable execution and a ｜ on. Give each agent the computer the job needs: a sandbox, a Linux desktop, an Android phone or a browser.；需配置 API Key/环境变量；README 佐证：AgentRun is an open-source platform that supercharges your agents. It adds self-improvement, durable execution and a ｜ on. Give each agent the computer the job needs: a sandbox, a Linux desktop, an Android phone or a browser.（✅README + 📘文档）

### 21. agent-file

- **仓库**：https://github.com/letta-ai/agent-file ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 1.2k
- **最近更新**：2026-10-13（67 天前）
- **状态**：活跃
- **能力点**：A5 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Agent File (.af): An open file format for serializing stateful AI agents with persistent memory and behavior. Share, checkpoint, and version control agents across compatible frameworks.
- **核心能力特点**：能力拆解：A5 检查点与回滚：Agent File (.af) —— 有状态 Agent 的序列化/恢复格式｜吸收路径：🅳读源码
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：Node.js ≥18（参考下限）；依赖约束 letta-client>=1.0.0（✅README（依赖版本约束））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`@dnd-kit/core@^6.3.1`、`@dnd-kit/sortable@^10.0.0`、`@dnd-kit/utilities@^3.2.2`、`@floating-ui/react@^0.27.16`、`@hookform/resolvers@^5.2.2`、`@mantine/hooks@^8.3.13`、`@radix-ui/react-accordion@^1.2.12`、`@radix-ui/react-avatar@^1.1.11`、`@radix-ui/react-checkbox@^1.3.3`、`@radix-ui/react-dialog@^1.1.15`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：Loop（agents/@letta-ai/loop/） | @letta-ai | A ChatGPT alternative focused on memory. Direct, dry, remembers everything. | ｜ Install SDK with pip install letta-client>=1.0.0；README 佐证：Loop（agents/@letta-ai/loop/） | @letta-ai | A ChatGPT alternative focused on memory. Direct, dry, remembers everything. | ｜ Install SDK with pip install letta-client>=1.0.0（✅README）

### 22. auto-browser

- **仓库**：https://github.com/LvcidPsyche/auto-browser ｜ **许可**：MIT ｜ **星标**：⭐ 928
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：A4 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Give your AI agent a real browser — with a human in the loop. Open-source MCP-native browser agent.
- **核心能力特点**：能力拆解：A4 权限与审批门控：给 Agent 一带人在回路的真实浏览器｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.11–3.14（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、浏览器/Web、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`playwright`、`httpx>=0.27`（✅实测（仓库 package.json dependencies） + ✅实测（仓库 pyproject.toml））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 python:3.11-slim@sha256:07d4824036af339fa1b6ef769cc99d9c10a141769538b52b3b597c84f7a7b535）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：**Local-first by default.** Run the full stack on your own box with Docker Compose, or use Codespaces for a quick hosted demo. ｜ docker compose up --build；需配置 API Key/环境变量；README 佐证：**Local-first by default.** Run the full stack on your own box with Docker Compose, or use Codespaces for a quick hosted demo. ｜ docker compose up --build（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile） + 📘文档）

### 23. dapr-agents

- **仓库**：https://github.com/dapr/dapr-agents ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 779
- **最近更新**：2026-11-27（22 天前，活跃）
- **状态**：活跃
- **能力点**：A5 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Build durable, autonomous, resilient and observable AI agents with built-in workflow orchestration, security, statefulness and telemetry.
- **核心能力特点**：能力拆解：A5 检查点与回滚：基于 Dapr 工作流的可持久化、可恢复 Agent｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.11（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Kubernetes（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`python-dotenv>`（✅实测（仓库 pyproject.toml））
- **运行环境 · 部署要求**：Docker Compose 编排（含 database_data、db、frodo、gandalf、legolas）；README 佐证：**Kubernetes-Native**: Easily deploy and manage agents in Kubernetes environments. ｜ **Platform-Ready**: Access scopes and declarative resources enable platform teams to integrate Dapr Agents into their systems.；README 佐证：**Kubernetes-Native**: Easily deploy and manage agents in Kubernetes environments. ｜ **Platform-Ready**: Access scopes and declarative resources enable platform teams to integrate Dapr Agents into their systems.（✅README + ✅实测（仓库 compose 文件））

### 24. SiftGate

- **仓库**：https://github.com/seanbabalala/SiftGate ｜ **许可**：MIT ｜ **星标**：⭐ 679
- **最近更新**：2026-11-23（26 天前，活跃）
- **状态**：活跃
- **能力点**：A4 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Self-hosted AI gateway for enterprise AI governance: scoped keys and policy, metadata-only audit, budgets and chargeback, smart routing and failover for apps, coding agents and MCP tools.
- **核心能力特点**：能力拆解：A4 权限与审批门控：自托管企业 AI 治理网关（作用域、策略、审计）｜吸收路径：🅱
- **开发环境**：Node.js + npm/pnpm（npm 包 siftgate） ｜ **版本要求**：Node.js >=22.13.0 <23；依赖约束 Node>=22.13.0（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：Linux、容器化、Kubernetes（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`@nestjs/common@^11.2.6`、`@nestjs/core@^11.2.6`、`@nestjs/platform-express@^11.2.6`、`@nestjs/serve-static@^5.0.5`、`@nestjs/swagger@^11.4.7`、`@nestjs/typeorm@^11.0.0`、`@opentelemetry/api@^1.9.1`、`@opentelemetry/exporter-prometheus@^0.222.0`、`@opentelemetry/exporter-trace-otlp-proto@^0.222.0`、`@opentelemetry/instrumentation-http@^0.222.0`、Redis、PostgreSQL（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 postgres、postgres-data、redis、redis-data、siftgate）；README 佐证：intersection of Gateway API key, Team and Policy Namespace rules, and an empty ｜ validation-first rollback. Full Gateway API keys are shown once; provider；需配置 API Key/环境变量；README 佐证：intersection of Gateway API key, Team and Policy Namespace rules, and an empty ｜ validation-first rollback. Full Gateway API keys are shown once; provider（✅README + ✅实测（仓库 compose 文件） + 📘文档）

### 25. Aegis

- **仓库**：https://github.com/Justin0504/Aegis ｜ **许可**：MIT ｜ **星标**：⭐ 523
- **最近更新**：2026-10-31（49 天前）
- **状态**：活跃
- **能力点**：A4 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Runtime policy enforcement for AI agents. Cryptographic audit trail, human-in-the-loop approvals, kill switch. Zero code changes.
- **核心能力特点**：能力拆解：A4 权限与审批门控：Agent 运行时策略强制 + 加密审计轨迹 + 人在回路审批｜吸收路径：🅱
- **开发环境**：Node.js + npm/pnpm（npm 包 agentguard） ｜ **版本要求**：Node.js >=20.0.0（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：macOS、Linux、Windows（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：`@authenio/samlify-node-xmllint@^2.0.0`、`@opentelemetry/api@^1.9.1`、`@opentelemetry/exporter-trace-otlp-http@^0.218.0`、`@opentelemetry/instrumentation@^0.218.0`、`@opentelemetry/instrumentation-express@^0.66.0`、`@opentelemetry/instrumentation-http@^0.218.0`、`@opentelemetry/resources@^2.7.1`、`@opentelemetry/sdk-trace-base@^2.7.1`、`@opentelemetry/sdk-trace-node@^2.7.1`、`@opentelemetry/semantic-conventions@^1.41.1`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 cockpit、gateway、gateway-data）（✅实测（仓库 compose 文件））

### 26. cordum

- **仓库**：https://github.com/cordum-io/cordum ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 500
- **最近更新**：2026-11-28（21 天前，活跃）
- **状态**：活跃
- **能力点**：A4 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：The action firewall for AI agents. Enforce policy and human approval before risky tool calls, shell commands, workflows, and production changes, with auditable evidence.
- **核心能力特点**：能力拆解：A4 权限与审批门控：Agent 动作防火墙（ risky 工具调用前强制策略与人工审批）｜吸收路径：🅱
- **开发环境**：go modules ｜ **版本要求**：Go ≥1.26.3（✅实测（仓库 go.mod））
- **运行环境 · 系统平台**：macOS、Linux、Windows、容器化、Kubernetes（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`github.com/ProtonMail/go-crypto`、`github.com/alicebob/miniredis/v2`、`github.com/cordum-io/cap/v2`、`github.com/cordum/cordum/sdk`、`github.com/coreos/go-oidc/v3`、`github.com/crewjam/saml`、`github.com/expr-lang/expr`、`github.com/go-jose/go-jose/v4`、`github.com/golang-jwt/jwt/v5`、`github.com/google/go-github/v74`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 alpine:3.24、golang:${GO_VERSION}-alpine）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：**Run the full stack from pre-built images?** | docker compose pull && docker compose up -d (Option B below) | ｜ curl. On Windows use MSYS2 / Git Bash / WSL.；README 佐证：**Run the full stack from pre-built images?** | docker compose pull && docker compose up -d (Option B below) | ｜ curl. On Windows use MSYS2 / Git Bash / WSL.（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 27. inferable

- **仓库**：https://github.com/inferablehq/inferable ｜ **许可**：MIT ｜ **星标**：⭐ 449
- **最近更新**：2025-11-24（390 天前，停更风险）
- **状态**：停更390天
- **能力点**：A4 A5 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Build reliable AI Workflows and Agents with humans in the loop, structured outputs and durable execution.
- **核心能力特点**：能力拆解：A5 检查点与回滚：可靠 Agent 工作流引擎（持久化执行 + 人审 + 结构化输出）/ A4 权限与审批门控（⚠️ 2025-11 后停更）｜吸收路径：🅱
- **开发环境**：Node.js + npm/pnpm（npm 包 inferable-monorepo） ｜ **版本要求**：Node.js >=16.0.0（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：Linux、Windows（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：`husky`、`lint-staged`、`prettier`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 control-plane、pgdata、postgres、redis、volumes）（✅实测（仓库 compose 文件））

### 28. durable-harness

- **仓库**：https://github.com/vercel-labs/durable-harness ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 346
- **最近更新**：2026-11-23（26 天前，活跃）
- **状态**：活跃
- **能力点**：A5 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Durable coding-agent harnesses (Claude Code, Codex, OpenCode, Pi, fx) on a Workflow SDK World
- **核心能力特点**：能力拆解：A5 检查点与回滚：面向 Claude Code / Codex / OpenCode 的持久化执行 harness｜吸收路径：🅳读源码
- **开发环境**：Node.js + npm/pnpm（npm 包 `durable-harness`） ｜ **版本要求**：Node.js >=22（✅实测（npm engines.node））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`@changesets/assemble-release-plan`、`@changesets/changelog-github`、`@changesets/cli`、`@changesets/config`、`@changesets/pre`、`@changesets/read`、`@manypkg/get-packages`、`@types/node`、`tsx`、`typescript`、`ws`、`ulid`（✅实测（npm dependencies） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 postgres）；npm 包 durable-harness 0.0.2（✅实测（npm） + ✅实测（仓库 compose 文件））

### 29. workflow

- **仓库**：https://github.com/TanStack/workflow ｜ **许可**：MIT ｜ **星标**：⭐ 244
- **最近更新**：2026-11-11（38 天前）
- **状态**：活跃
- **能力点**：A5 A6 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：🤖 Type-safe durable execution for agents and workflows. Resumable runs, append-only history, and compensable steps for TS/JS, React, Solid, Vue, and Svelte.
- **核心能力特点**：能力拆解：A5 检查点与回滚：TypeScript 类型安全持久化执行：普通异步函数即可暂停、把进度写入追加日志，并在审批/webhook/定时器/进程重启后恢复，副作用记录重放时跳过。 / A6 会话持久化与断点续跑｜吸收路径：🅰
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 30. pi-permission-system

- **仓库**：https://github.com/MasuRii/pi-permission-system ｜ **许可**：MIT ｜ **星标**：⭐ 175
- **最近更新**：2026-07-03（169 天前）
- **状态**：活跃
- **能力点**：A4 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Permission enforcement extension for the Pi coding agent.
- **核心能力特点**：能力拆解：A4 权限与审批门控：Pi 编码 Agent 的权限执行扩展｜吸收路径：🅳读源码
- **开发环境**：Node.js + npm/pnpm（npm 包 pi-permission-system） ｜ **版本要求**：Node.js >=20（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：`jsonc-parser@^3.3.1`、`@earendil-works/pi-coding-agent`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：Runtime checks require Node.js 20+ and Bun 1.1+; the test suite runs through Bun.；README 佐证：Runtime checks require Node.js 20+ and Bun 1.1+; the test suite runs through Bun.（✅README）

### 31. AskHuman

- **仓库**：https://github.com/Naituw/AskHuman ｜ **许可**：MIT ｜ **星标**：⭐ 168
- **最近更新**：2026-11-24（25 天前，活跃）
- **状态**：活跃
- **能力点**：A4 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Human-in-the-loop tool for answering questions from AI agents.
- **核心能力特点**：能力拆解：A4 权限与审批门控：Agent 向人提问以取得授权的人工介入工具｜吸收路径：🅳读源码
- **开发环境**：cargo（Rust 工具链） ｜ **版本要求**：Rust ≥1.56（edition 2021）（✅实测（仓库 Cargo.toml edition=2021））
- **运行环境 · 系统平台**：macOS、Linux、Windows（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`tauri`、`objc2`、`objc2-foundation`、`libc`、`tauri-build`（✅实测（仓库 Cargo.toml））
- **运行环境 · 部署要求**：README 佐证：Built on **Tauri 2 (Rust + Vue 3)**, supports **macOS / Linux / Windows** ｜ npm (recommended): downloads only the one binary matching your platform；README 佐证：Built on **Tauri 2 (Rust + Vue 3)**, supports **macOS / Linux / Windows** ｜ npm (recommended): downloads only the one binary matching your platform（✅README）

### 32. heypi

- **仓库**：https://github.com/hunvreus/heypi ｜ **许可**：MIT ｜ **星标**：⭐ 164
- **最近更新**：2026-07-22（150 天前）
- **状态**：活跃
- **能力点**：A4 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Chat agents for your team, with approvals and sandboxed tools. Slack, Discord, Telegram, webhooks.
- **核心能力特点**：能力拆解：A4 权限与审批门控：带审批与沙箱工具的团队聊天 Agent｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：Node.js >=22（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：Linux、容器化（✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`@biomejs/biome`、`@hunvreus/heypi`、`@types/node`、`typescript`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 mcr.microsoft.com/devcontainers/typescript-node:1-22-bookworm）；README 佐证：It adds conversation routing, runtime isolation, approvals, memory, attachments, schedules, and ｜ npm install @hunvreus/heypi；README 佐证：It adds conversation routing, runtime isolation, approvals, memory, attachments, schedules, and ｜ npm install @hunvreus/heypi（✅README + ✅实测（仓库 Dockerfile））

### 33. durable-swarm

- **仓库**：https://github.com/dbos-inc/durable-swarm ｜ **许可**：MIT ｜ **星标**：⭐ 118
- **最近更新**：2026-02-04（318 天前，停更风险）
- **状态**：停更318天
- **能力点**：A5 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Augment Swarm with durable execution to help you build reliable and scalable multi-agent systems.
- **核心能力特点**：能力拆解：A5 检查点与回滚：为 Swarm 多 Agent 框架加持久化执行（崩溃后从检查点续跑）｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python ≥3.9（参考下限）；依赖约束 Python>=3.10.（✅README（依赖版本约束））
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：`dbos`、`swarm`、`qdrant-client`、`pandas`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 qdrant）；README 佐证：To get started, install Swarm（https://github.com/openai/swarm/tree/main） and DBOS（https://github.com/dbos-inc/dbos-transact-py） and initialize DBOS. Swarm requires Python >=3.10. ｜ pip install dbos git+https://github.com/openai/swarm.git；需配置 API Key/环境变量；README 佐证：To get started, install Swarm（https://github.com/openai/swarm/tree/main） and DBOS（https://github.com/dbos-inc/dbos-transact-py） and initialize DBOS. Swarm requires Python >=3.10. ｜ pip install dbos git+https://github.com/openai/swarm.git（✅README + ✅实测（仓库 compose 文件） + 📘文档）

### 34. agentvault

- **仓库**：https://github.com/aashish254/agentvault ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 80
- **最近更新**：2026-11-23（26 天前，活跃）
- **状态**：活跃
- **能力点**：A4 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Runtime permission firewall for AI agents - YAML policies, one-tap approvals (macOS popup/Telegram), tamper-evident signed audit log. Benchmarked: 103/103 attacks blocked, 8/8 normal dev ops allowed.
- **核心能力特点**：能力拆解：A4 权限与审批门控：Agent 运行时权限防火墙（YAML 策略、可控工具调用）｜吸收路径：🅳读源码
- **开发环境**：go modules ｜ **版本要求**：Go ≥1.27.1（✅实测（仓库 go.mod））
- **运行环境 · 系统平台**：Linux、macOS（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`cel.dev/cel-go`、`github.com/bmatcuk/doublestar/v4`、`github.com/charmbracelet/bubbletea`、`github.com/charmbracelet/lipgloss`、`github.com/oklog/ulid/v2`、`github.com/spf13/cobra`、`gopkg.in/yaml.v3`、`modernc.org/sqlite`、`cel.dev/expr`、`github.com/antlr4-go/antlr/v4`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：AI agents run with your shell, your files, your API keys. AgentVault answers: *what is the agent doing — and what is it allowed to do?* ｜ Kernel-enforced (macOS Seatbelt) | ✅ | ✅ | ✅ |；需配置 API Key/环境变量；README 佐证：AI agents run with your shell, your files, your API keys. AgentVault answers: *what is the agent doing — and what is it allowed to do?* ｜ Kernel-enforced (macOS Seatbelt) | ✅ | ✅ | ✅ |（✅README + 📘文档）

### 35. agent-sdk-go

- **仓库**：https://github.com/agenticenv/agent-sdk-go ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 68
- **最近更新**：2026-11-25（24 天前，活跃）
- **状态**：活跃
- **能力点**：A5 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Durable execution framework for AI agents in Go. Keeps agent state, tool calls, and execution loops resilient across process crashes.
- **核心能力特点**：能力拆解：A5 检查点与回滚：Go 的 Agent 持久化执行框架｜吸收路径：🅳读源码
- **开发环境**：go modules ｜ **版本要求**：Go ≥1.26.11（✅实测（仓库 go.mod））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`github.com/a2aproject/a2a-go/v2`、`github.com/agenticenv/durable-go`、`github.com/alicebob/miniredis/v2`、`github.com/anthropics/anthropic-sdk-go`、`github.com/golang/mock`、`github.com/google/uuid`、`github.com/jackc/pgx/v5`、`github.com/joho/godotenv`、`github.com/modelcontextprotocol/go-sdk`、`github.com/nexus-rpc/sdk-go`、Redis（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 otel-lgtm、pgvector、redis、restate、restate-data）；README 佐证：**Conversation history** — multi-turn sessions via in-memory or Redis backends ｜ **Memory & RAG** — long-term scoped memory and retrieval-augmented generation；需配置 API Key/环境变量；README 佐证：**Conversation history** — multi-turn sessions via in-memory or Redis backends ｜ **Memory & RAG** — long-term scoped memory and retrieval-augmented generation（✅README + ✅实测（仓库 compose 文件） + 📘文档）

### 36. trigora

- **仓库**：https://github.com/trigora-dev/trigora ｜ **许可**：MIT ｜ **星标**：⭐ 67
- **最近更新**：2026-11-06（43 天前）
- **状态**：活跃
- **能力点**：A5 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：High-performance, lightweight durable execution for long-running AI agents and programs.
- **核心能力特点**：能力拆解：A5 检查点与回滚：面向长时运行 Agent 与程序的轻量高性能持久化执行运行时｜吸收路径：🅱
- **开发环境**：Node.js + npm/pnpm（npm 包 @trigora/workspace） ｜ **版本要求**：Node.js ^22 || ^24（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：Linux、Windows、浏览器/Web、容器化、Kubernetes（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`@types/node`、`@typescript-eslint/eslint-plugin`、`@typescript-eslint/parser`、`@vitest/coverage-v8`、`eslint`、`prettier`、`turbo`、`typescript`、`vitest`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 app、pulse、pulse6d-sock）；README 佐证：🚀 **Lightweight by design** — powered by a portable Rust/WASM engine. ｜ npm install @trigora/sdk @trigora/client trigora；README 佐证：🚀 **Lightweight by design** — powered by a portable Rust/WASM engine. ｜ npm install @trigora/sdk @trigora/client trigora（✅README + ✅实测（仓库 compose 文件））

### 37. agentgate

- **仓库**：https://github.com/monteslu/agentgate ｜ **许可**：未检出 ｜ **星标**：⭐ 48
- **最近更新**：2026-05-08（225 天前，停更风险）
- **状态**：停更225天
- **能力点**：A4 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：API gateway for AI agents to access your personal data with human-in-the-loop write approval.
- **核心能力特点**：能力拆解：A4 权限与审批门控：Agent 访问个人数据的 API 网关（写操作需人审放行）｜吸收路径：🅱
- **开发环境**：Node.js + npm/pnpm（npm 包 agentgate） ｜ **版本要求**：Node.js >=18（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：`@modelcontextprotocol/sdk@^1.26.0`、`bcrypt@^6.0.0`、`better-sqlite3@^11.0.0`、`cookie-parser@^1.4.7`、`express@^4.18.2`、`hsync@^0.33.0`、`nanoid@^5.0.0`、`socket.io@^4.8.3`、`stemmer@^2.0.1`、`terminal-kit@^3.1.2`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 agentgate、agentgate-data）；README 佐证：Open http://localhost:3050, create a password, add services, create agent API keys. ｜ header "Authorization: Bearer YOUR_API_KEY"；需配置 API Key/环境变量；README 佐证：Open http://localhost:3050, create a password, add services, create agent API keys. ｜ header "Authorization: Bearer YOUR_API_KEY"（✅README + ✅实测（仓库 compose 文件） + 📘文档）

### 38. veritas_os

- **仓库**：https://github.com/veritasfuji-japan/veritas_os ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 46
- **最近更新**：2026-11-28（21 天前，活跃）
- **状态**：活跃
- **能力点**：A4 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：AI agent execution governance: pre-effect authorization, single-use permissions, policy enforcement, and verifiable reconciliation.
- **核心能力特点**：能力拆解：A4 权限与审批门控：Agent 执行治理（效果前置授权）｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.11（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、CUDA/ROCm、容器化（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`license`、`authors`、`classifiers`、`fastapi`、`uvicorn`、`h11`、`pydantic`、`python-dotenv`、`orjson`、`PyYAML`、PostgreSQL（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 backend、db、db_data、frontend、pgdata）；README 佐证：Try it in 5 minutes — no API key, no external effect ｜ VERITAS uses pluggable persistence for MemoryOS and TrustLog.；需配置 API Key/环境变量；README 佐证：Try it in 5 minutes — no API key, no external effect ｜ VERITAS uses pluggable persistence for MemoryOS and TrustLog.（✅README + ✅实测（仓库 compose 文件） + 📘文档）

### 39. Agent Identity Protocol

- **仓库**：https://github.com/openagentidentityprotocol/agentidentityprotocol ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 39
- **最近更新**：2026-03-05（289 天前，停更风险）
- **状态**：停更289天
- **能力点**：A4 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Agent Identity Protocol - Zero-trust security layer for AI agents. Policy enforcement proxy for MCP with Human-in-the-Loop approval, DLP scanning, and audit logging.
- **核心能力特点**：能力拆解：A4 权限与审批门控：Agent 身份协议，零信任策略执行与授权传递｜吸收路径：🅳读源码
- **开发环境**：（仓库无语言元数据，以官方仓库声明为准） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：macOS、Linux（📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：**No authorization granularity** — access is all-or-nothing at the API key level ｜ Feature | Standard MCP | API Keys | AIP |；需配置 API Key/环境变量；README 佐证：**No authorization granularity** — access is all-or-nothing at the API key level ｜ Feature | Standard MCP | API Keys | AIP |（✅README + 📘文档）

### 40. SafeAI

- **仓库**：https://github.com/IkarusAILabs/SafeAI ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 32
- **最近更新**：2026-11-23（26 天前，活跃）
- **状态**：活跃
- **能力点**：A4 I2 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Static analysis and attack-surface scanner for AI agents — SAST for prompts, tools, MCP servers, and agent workflows. Detects capabilities, prompt risks, tool permissions, and governance gaps before d
- **核心能力特点**：能力拆解：A4 权限与审批门控：面向 AI Agent 的 SAST 静态分析（扫提示、工具与 MCP 攻击面）/ I2 LLM 漏洞扫描/红队｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.11（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、浏览器/Web、容器化、Kubernetes（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`dynamic`、`authors`、`keywords`、`classifiers`、`PyYAML`、`backports-tarfile`、`build`、`certifi`、`cffi`、`charset-normalizer`、Redis、S3（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：**Capability Discovery** | Maps 20 capability categories (shell, filesystem, network, database, memory, MCP, ...) with evidence, confidence, and provenance | ｜ **Data Leakage Detection** | Flags hardcoded secrets, tokens, and API keys (redacted in all outputs) |；需配置 API Key/环境变量；README 佐证：**Capability Discovery** | Maps 20 capability categories (shell, filesystem, network, database, memory, MCP, ...) with evidence, confidence, and provenance | ｜ **Data Leakage Detection** | Flags hardcoded secrets, tokens, and API keys (redacted in all outputs) |（✅README + 📘文档）

### 41. matterloop

- **仓库**：https://github.com/huleidada/matterloop ｜ **许可**：MIT ｜ **星标**：⭐ 25
- **最近更新**：2026-08-03（138 天前）
- **状态**：活跃
- **能力点**：A5 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：A modular Python framework for verifiable and resumable agent loops, featuring human feedback, multi-agent DAG orchestration, pluggable models and tools, budgets, checkpoints, and runtime integrations
- **核心能力特点**：能力拆解：A5 检查点与回滚：可验证、可恢复的 Agent 循环框架（FSM + 人审）｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：>=3.10；依赖约束 matterloop-core>=0.2.1、matterloop-presets==0.2.1（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`matterloop-agents`、`matterloop-core`、`matterloop-integration-celery`、`matterloop-integration-fastapi`、`matterloop-integration-redis`、`matterloop-memory`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：Python 3.10–3.14。 ｜ 开箱装配推荐安装 matterloop-presets。它会从制品索引拉取 Core、Models、Runtime、Tools、Memory、；README 佐证：Python 3.10–3.14。 ｜ 开箱装配推荐安装 matterloop-presets。它会从制品索引拉取 Core、Models、Runtime、Tools、Memory、（✅README）

<a id="grp-ctx"></a>
## 上下文、记忆与结构化输出（52 项）

> 喂给模型的上下文怎么管、输出怎么保证可解析：仓库级上下文压缩、长期记忆、结构化输出与护栏。对应《能力索引》**能力编号 A7 上下文压缩与仓库级上下文、A8 长期记忆、A9 结构化输出与护栏**。**选型要点**：上下文超预算先做仓库索引（repomix / gitingest）再谈压缩；输出不稳定优先加结构化约束（instructor / pydantic-ai / guardrails）。

### 1. Caveman

- **仓库**：https://github.com/JuliusBrussee/caveman ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 126.4k
- **最近更新**：2026-12-08（11 天前，活跃）
- **状态**：活跃
- **能力点**：A7 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：why use many token when few token do trick. Skill + local proxy for coding agents: shorter answers, smaller tool output, every original recoverable.
- **核心能力特点**：能力拆解：A7 上下文压缩与仓库级上下文：编码 Agent 省 token 工具（skill + 本地代理）：skill 让模型回答更短而代码保持原样，代理在模型读取前压缩日志、diff、JSON、测试输出，原文缓存可取回，一条命令接入 Claude Code、Codex 等 30 多种 Agent｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.13（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：macOS、Linux、Windows（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`anthropic`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 caveman-data、caveman-postgres、caveman-proxy、postgres）；README 佐证：One command. Mac, Linux, Windows. Caveman find your agents and your logins, show what it change. Press Enter. Done. Needs Node.js 22.13+. ｜ <summary><strong>Other ways in</strong>: Claude app and phone, Claude Code plugin, Gemini, every agent at once, Windows, uninstall</summary>；README 佐证：One command. Mac, Linux, Windows. Caveman find your agents and your logins, show what it change. Press Enter. Done. Needs Node.js 22.13+. ｜ <summary><strong>Other ways in</strong>: Claude app and phone, Claude Code plugin, Gemini, every agent at once, Windows, uninstall</summary>（✅README + ✅实测（仓库 compose 文件））

### 2. Claude-Mem

- **仓库**：https://github.com/thedotmack/claude-mem ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 122.7k
- **最近更新**：2026-12-13（6 天前，活跃）
- **状态**：活跃
- **能力点**：A8 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Persistent Context Across Sessions for Every Agent – Captures everything your agent does during sessions, compresses it with AI, and injects relevant context back into future sessions. Works with Claude Code, OpenClaw, Codex, Gemini, Hermes, Copilot, OpenCode + More
- **核心能力特点**：能力拆解：A8 长期记忆：跨会话持久记忆：在编码 Agent 旁跑一个观察 Agent 记录其工作过程，经 AI 压缩成摘要并建索引，下次会话只注入短索引、按需拉取细节；支持 Claude Code、Codex、Cursor、OpenCode 等，记忆存本机｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：macOS、Linux、Windows、CUDA/ROCm（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker Compose 编排（含 claude-mem-data、claude-mem-server、claude-mem-worker、postgres、postgres-collation）；镜像含 CUDA 运行时；README 佐证：Grok Bot has no host hooks, so we watch the chat log files. Default is CMEM Pro, the hosted memory. Local observer is opt-in: --provider host. Installing this plugin does not install Cursor. ｜ Install claude-mem as a persistent memory plugin on OpenClaw（https://openclaw.ai） gateways with a single command:；README 佐证：Grok Bot has no host hooks, so we watch the chat log files. Default is CMEM Pro, the hosted memory. Local observer is opt-in: --provider host. Installing this plugin does not install Cursor. ｜ Install claude-mem as a persistent memory plugin on OpenClaw（https://openclaw.ai） gateways with a single command:（✅README + ✅实测（Dockerfile） + ✅实测（仓库 compose 文件））

### 3. RTK

- **仓库**：https://github.com/rtk-ai/rtk ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 89.7k
- **最近更新**：2026-12-10（9 天前，活跃）
- **状态**：活跃
- **能力点**：A7 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：CLI proxy that reduces LLM token consumption by 60-90% on common dev commands. Single Rust binary, zero dependencies
- **核心能力特点**：能力拆解：A7 上下文压缩与仓库级上下文：AI 编码 Agent 的省 token 命令行代理：在 Agent 读取前压缩测试、diff、日志、构建等 100 多种命令的输出（单个 Rust 二进制、零依赖），rtk gain 统计节省量，另可用 pipeline 文件把重读取转给更便宜的模型｜吸收路径：🅰
- **开发环境**：cargo（crates.io 包 None） ｜ **版本要求**：Rust ≥1.91（MSRV）（✅实测（仓库 Cargo.toml））
- **运行环境 · 系统平台**：Linux、命令行工具、Windows、macOS（✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`rtk-engine`、`rtk-plugin`、`rtk-text`、`clap`、`anyhow`、`encoding_rs`、`codepage`、`oem_cp`、`ignore`、`walkdir`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：macOS, and Linux with Homebrew** ｜ brew install rtk；需配置 API Key/环境变量；README 佐证：macOS, and Linux with Homebrew** ｜ brew install rtk（✅README + 📘文档）

### 4. Headroom

- **仓库**：https://github.com/headroomlabs-ai/headroom ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 82.0k
- **最近更新**：2026-12-13（6 天前，活跃）
- **状态**：活跃
- **能力点**：A7 C2 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Compress tool outputs, logs, files, and RAG chunks before they reach the LLM. 20% fewer tokens for coding agents, 60-95% fewer tokens for JSON, same answers. Library, proxy, MCP server.
- **核心能力特点**：能力拆解：A7 上下文压缩与仓库级上下文：LLM 输入压缩库：在工具输出、日志、RAG 分块、文件进入模型前压缩，按内容类型路由到 JSON/代码/散文压缩器，原文本地缓存可取回，带缓存前缀对齐；提供 Python/TS 库、代理、MCP 服务与 headroom wrap 一键包裹编码 Agent / C2 前缀缓存复用｜吸收路径：🅰
- **开发环境**：cargo（crates.io 包 None） ｜ **版本要求**：Rust ≥1.80（MSRV）（✅实测（仓库 Cargo.toml））
- **运行环境 · 系统平台**：macOS、Linux、Windows、CUDA/ROCm（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：`serde`、`serde_json`、`bytes`、`thiserror`、`tracing`、`anyhow`、`clap`、`tokio`、`axum`、`tower`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 headroom-pip-cache、headroom-uv-cache、headroom-venv-memory、neo4j、neo4j-data）（✅实测（仓库 compose 文件））

### 5. hindsight

- **仓库**：https://github.com/hindsightai/hindsight ｜ **许可**：MIT ｜ **星标**：⭐ 72.0k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：A8 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Hindsight: Agent Memory That Learns
- **核心能力特点**：能力拆解：A8 长期记忆：Hindsight（Vectorize 开源）是一个 Agent 记忆系统：围绕 retain / recall / reflect 管理记忆，强调让 Agent“学习”而不只是回放对话历史；Docker 或 pip 自托管，提供 Python、Node、Go 客户端与 MCP 接入。｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.11（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Windows、容器化、Kubernetes（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker Compose 编排（含 alloydb-init、alloydb_data、db、hindsight、hindsight-net）；镜像含 CUDA 运行时；README 佐证：It eliminates the shortcomings of alternative techniques such as RAG and knowledge graph and delivers state-of-the-art performance on long term memory tasks. ｜ Memory Performance & Accuracy（#memory-performance--accuracy）；支持离线/内网部署；需配置 API Key/环境变量；README 佐证：It eliminates the shortcomings of alternative techniques such as RAG and knowledge graph and delivers state-of-the-art performance on long term memory tasks. ｜ Memory Performance & Accuracy（#memory-performance--accuracy）（✅README + ✅实测（Dockerfile） + ✅实测（仓库 compose 文件） + 📘文档）

### 6. MemPalace

- **仓库**：https://github.com/MemPalace/mempalace ｜ **许可**：MIT ｜ **星标**：⭐ 60.9k
- **最近更新**：2026-12-11（8 天前，活跃）
- **状态**：活跃
- **能力点**：A8 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：The best-benchmarked open-source AI memory system. And it's free.
- **核心能力特点**：能力拆解：A8 长期记忆：本地优先的 AI 记忆系统：对话原文逐字存储、不做摘要，按人/项目/主题分层索引以便限定范围检索，检索后端可插拔（默认 ChromaDB），零 API 调用，经 CLI、MCP 服务与技能接入编码 Agent｜吸收路径：🅲
- **开发环境**：cargo（crates.io 包 None） ｜ **版本要求**：Rust ≥1.88（MSRV）（✅实测（仓库 Cargo.toml））
- **运行环境 · 系统平台**：macOS、Linux、Windows、CUDA/ROCm、Android、容器化（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：CUDA/ROCm 加速环境（📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 ${CUDA_IMAGE}、python:${PYTHON_VERSION}-slim）；镜像含 CUDA 运行时；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：Local-first AI memory. Verbatim storage, pluggable backend, 96.6% R@5 raw on LongMemEval — zero API calls. ｜ pip install mempalace；README 佐证：Local-first AI memory. Verbatim storage, pluggable backend, 96.6% R@5 raw on LongMemEval — zero API calls. ｜ pip install mempalace（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 7. aider

- **仓库**：https://github.com/Aider-AI/aider ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 50.3k（较 11-20 +74）
- **最近更新**：2026-05-22（211 天前，停更风险）
- **状态**：停更211天 ｜ ⚠️ 降级
- **能力点**：A1 A7 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：aider is AI pair programming in your terminal
- **核心能力特点**：能力拆解：A7 repo-map/git工作流/A1｜吸收路径：🅳REPOMAP
- **历史体检结论**：CLI 编码 Agent 经典实现，新项目优先看 opencode / codex
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.10,<3.15（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、Windows、命令行工具（✅实测（CI 矩阵） + ✅实测（GitHub topics））
- **运行环境 · 依赖项**：`classifiers`、`dynamic`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：<a href="https://openrouter.ai/#options-menu"><img alt="OpenRouter Ranking" title="Aider's ranking among applications on the OpenRouter platform" ｜ python -m pip install aider-install；README 佐证：<a href="https://openrouter.ai/#options-menu"><img alt="OpenRouter Ranking" title="Aider's ranking among applications on the OpenRouter platform" ｜ python -m pip install aider-install（✅README）

### 8. agno

- **仓库**：https://github.com/agno-agi/agno ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 43.3k（较 11-20 +59）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：A8 A10 A12 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：The self-managing agent platform
- **核心能力特点**：能力拆解：A8/A10/A12 运行时｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.10–3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、CUDA/ROCm（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：`agnoctl`、`h11`、`httpx`、PostgreSQL（✅实测（PyPI requires_dist） + 📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 db、postgres、postgres-data、postgres_data、redis）；README 佐证：The self-managing agent platform<br/> ｜ Agno is a self-managing agent platform. Build agents for your company, product, or customers. Run them as durable services on AgentOS. Put them to work automating company operations.；PyPI 官方包 agno 3.2.1（pip/uv 安装）；README 佐证：The self-managing agent platform<br/> ｜ Agno is a self-managing agent platform. Build agents for your company, product, or customers. Run them as durable services on AgentOS. Put them to work automating company operations.（✅README + ✅实测（PyPI） + ✅实测（仓库 compose 文件））

### 9. laya

- **仓库**：https://github.com/NandhaKishorM/laya ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 36.3k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：A9 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Non-autoregressive System 1 decision engine. Typed choice, score and yes/no decisions over any text in a single forward pass, in 100+ languages, with a router that picks the right checkpoint per request.
- **核心能力特点**：能力拆解：A9 结构化输出与护栏：非自回归决策引擎：单次前向输出choice/score/yes-no类型化判定，73k上下文，校准概率+abstain弃权+conformal预测集+按风险路由，支持文本图像音频视频，可作Agent低成本决策门控｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.11–3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Windows、CUDA/ROCm、macOS（✅实测（CI 工作流） + ✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：CUDA/ROCm 加速环境（📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 laya、model-cache）；镜像含 CUDA 运行时；README 佐证：<a href="https://huggingface.co/spaces/convaiinnovations/laya-demo">Demo</a> · ｜ pip install -U laya；README 佐证：<a href="https://huggingface.co/spaces/convaiinnovations/laya-demo">Demo</a> · ｜ pip install -U laya（✅README + ✅实测（Dockerfile） + ✅实测（仓库 compose 文件））

### 10. code-review-graph

- **仓库**：https://github.com/tirth8205/code-review-graph ｜ **许可**：MIT ｜ **星标**：⭐ 33.1k
- **最近更新**：2026-11-16（33 天前）
- **状态**：活跃
- **能力点**：A7 B10 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Local-first code intelligence graph for MCP and CLI. Builds a persistent map of your codebase so AI coding tools read only what matters, with benchmarked context reductions on reviews and large-repo workflows.
- **核心能力特点**：能力拆解：A7 上下文压缩与仓库级上下文：code-review-graph：用 Tree-sitter 把函数、类、导入、调用与测试解析成一张代码图，增量更新并通过 MCP 提供紧凑上下文，标出改动可达的调用方、依赖与测试及风险分，单 SQLite 文件本地存储，可一键接入多种编码工具 / B10 语义代码工具｜吸收路径：🅲
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.10–3.13（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Windows（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`mcp`、`fastmcp`、`anyio`、`tree-sitter`、`tree-sitter-language-pack`、`pyyaml`、`networkx`、`watchdog`、`tomli`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 python:3.12-slim）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：Requires Python 3.10+. ｜ uv tool install code-review-graph      # or: pipx install / pip install code-review-graph；README 佐证：Requires Python 3.10+. ｜ uv tool install code-review-graph      # or: pipx install / pip install code-review-graph（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 11. supermemory

- **仓库**：https://github.com/supermemoryai/supermemory ｜ **许可**：MIT ｜ **星标**：⭐ 32.2k
- **最近更新**：2026-12-17（2 天前，活跃）
- **状态**：活跃
- **能力点**：A8 D3 D9 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Memory and context engine + app that is extremely fast, scalable, and can be run fully locally. The Memory API for the AI era.
- **核心能力特点**：能力拆解：A8 长期记忆：AI 记忆与上下文引擎：对话抽取事实、处理时态变化与矛盾、自动遗忘过期信息、自动维护用户画像，RAG 与记忆融合查询并接 Google Drive/Gmail/Notion 连接器。 / D3 混合检索+重排 / D9 时序记忆图谱｜吸收路径：🅰
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 12. TencentDB-Agent-Memory

- **仓库**：https://github.com/TencentCloud/TencentDB-Agent-Memory ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 31.5k
- **最近更新**：2026-12-13（6 天前，活跃）
- **状态**：活跃
- **能力点**：A7 A8 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：TencentDB Agent Memory is a team-level memory hub for AI Agents — turning conversations, docs, and code into four reusable memory assets (Chat Memory, Skill, LLM-Wiki, Code-Graph) that are governed, shared, and equipped across agents and frameworks.
- **核心能力特点**：能力拆解：A8 长期记忆：腾讯云团队级 Agent 记忆中枢：把对话、文档、代码沉淀为 Chat Memory、Skill、LLM-Wiki、Code-Graph 四类可治理记忆资产，经 Proxy 改 base URL 即可零代码接入 Claude Code、Codex 等多种 Agent，跨框架共享 / A7 上下文压缩与仓库级上下文｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker Compose 编排（含 knowledge、knowledge-data、memory、memory-data、mongo-configdb）（✅实测（仓库 compose 文件））

### 13. agentmemory

- **仓库**：https://github.com/rohitg00/agentmemory ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 30.9k
- **最近更新**：2026-12-13（6 天前，活跃）
- **状态**：活跃
- **能力点**：A8 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：#1 Persistent memory for AI coding agents based on real-world benchmarks
- **核心能力特点**：能力拆解：A8 长期记忆：AgentMemory：面向编码 Agent 的跨会话持久记忆，用原生钩子与插件录制会话事件并脱敏，决策与修复可检索；未配置嵌入服务商时仅走关键词检索，可选本地或远程向量嵌入补语义检索，带可视化查看器与 MCP 接口｜吸收路径：🅲
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux、Windows、macOS（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：Persistent memory across coding sessions and agents. ｜ Persistent memory for Claude Code, GitHub Copilot CLI, Cursor, Gemini CLI, Codex CLI, Hermes, OpenClaw, pi, Oh My Pi, OpenCode, DeepSeek Harness, and any MCP client.；需配置 API Key/环境变量；README 佐证：Persistent memory across coding sessions and agents. ｜ Persistent memory for Claude Code, GitHub Copilot CLI, Cursor, Gemini CLI, Codex CLI, Hermes, OpenClaw, pi, Oh My Pi, OpenCode, DeepSeek Harness, and any MCP client.（✅README + 📘文档）

### 14. repomix

- **仓库**：https://github.com/yamadashy/repomix ｜ **许可**：MIT ｜ **星标**：⭐ 29.4k（较 11-20 +120）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：A7 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：📦 Repomix is a powerful tool that packs your entire repository into a single, AI-friendly file. Perfect for when you need to feed your codebase to Large Language Models (LLMs) or other AI tools like Claude, ChatGPT, DeepSeek, Perplexity, Gemini, Gemma, Llama, Grok, and more.
- **核心能力特点**：能力拆解：A7 仓库打包｜吸收路径：🅰
- **开发环境**：Node.js + npm/pnpm（npm 包 repomix） ｜ **版本要求**：Node.js >=22.0.0（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：Linux、Windows、macOS、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`@clack/prompts@^0.11.0`、`@modelcontextprotocol/server@^2.4.0`、`@repomix/strip-comments@^2.4.2`、`@repomix/tree-sitter-wasms@^0.1.17`、`@secretlint/core@^14.0.1`、`chokidar@^6.0.0`、`commander@^15.1.0`、`git-url-parse@^16.1.0`、`globby@^16.2.4`、`gpt-tokenizer@^4.1.2`、`tar`、`zod`（✅实测（npm dependencies） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 client、redis、server、serverless-redis）；README 佐证：Available for MacOS, Linux, & Windows（https://go.warp.dev/repomix）<br> ｜ npm install -g repomix；npm 包 repomix 1.19.0；需配置 API Key/环境变量；README 佐证：Available for MacOS, Linux, & Windows（https://go.warp.dev/repomix）<br> ｜ npm install -g repomix（✅README + ✅实测（npm） + ✅实测（仓库 compose 文件） + 📘文档）

### 15. vercel/ai

- **仓库**：https://github.com/vercel/ai ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 28.2k（较 11-20 +118）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：A9 F1 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：The AI Toolkit for TypeScript. From the creators of Next.js, the AI SDK is a free open-source library for building AI-powered applications and agents
- **核心能力特点**：能力拆解：A9/F1 前端流式/生成式UI｜吸收路径：🅰
- **开发环境**：Node.js + npm/pnpm（npm 包 ai-repo） ｜ **版本要求**：Node.js ^22.13.0 || ^24.0.0 || ^26.0.0（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：Linux、Windows（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`@changesets/cli`、`@playwright/test`、`del-cli`、`husky`、`konsistent`、`konsistent-provider`、`lint-staged`、`next`、`oxfmt`、`oxlint`、`@ai-sdk/gateway`、`@ai-sdk/provider`（✅实测（npm dependencies） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：You will need Node.js 22+ and npm (or another package manager) installed on your local development machine. ｜ npm install ai；npm 包 ai 7.0.183；README 佐证：You will need Node.js 22+ and npm (or another package manager) installed on your local development machine. ｜ npm install @ai-sdk/openai @ai-sdk/anthropic @ai-sdk/google（✅README + ✅实测（npm））

### 16. TOON

- **仓库**：https://github.com/toon-format/toon ｜ **许可**：MIT ｜ **星标**：⭐ 25.7k
- **最近更新**：2026-12-07（12 天前，活跃）
- **状态**：活跃
- **能力点**：A7 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：🎒 Token-Oriented Object Notation (TOON) – compact, human-readable serialization of JSON data for LLM prompts. TypeScript SDK, CLI, benchmarks.
- **核心能力特点**：能力拆解：A7 上下文压缩与仓库级上下文：TOON（Token-Oriented Object Notation）：面向 LLM 提示词的紧凑 JSON 序列化格式，嵌套对象用 YAML 式缩进、同构数组用 CSV 式表格，头部声明行数与字段名便于校验截断，与 JSON 无损互转，附 TypeScript SDK 与 CLI｜吸收路径：🅰
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`@antfu/eslint-config`、`@commitlint/types`、`@types/node`、`automd`、`bumpp`、`eslint`、`eslint-flat-config-utils`、`oxfmt`、`tsdown`、`typescript`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 17. OpenUI

- **仓库**：https://github.com/thesysdev/openui ｜ **许可**：MIT ｜ **星标**：⭐ 23.2k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：A9 F4 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：The Open Standard for Generative UI
- **核心能力特点**：能力拆解：A9 结构化输出与护栏：OpenUI：框架无关的生成式 UI 全栈框架，核心是流式优先的精简语言 OpenUI Lang；由组件库自动生成提示词，模型边输出边在 React、Vue、Svelte、SwiftUI、Jetpack Compose 中渐进渲染，并可作为 Slack、Teams 等平台的交互卡片消息 / F4 IM 渠道接入｜吸收路径：🅰
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux、Android、iOS（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：**Chat platform messages** - Answer in Slack, Microsoft Teams, Discord, Telegram, and WhatsApp with native, interactive cards instead of markdown. ｜ npm install @openuidev/react-lang @openuidev/react-ui；README 佐证：**Chat platform messages** - Answer in Slack, Microsoft Teams, Discord, Telegram, and WhatsApp with native, interactive cards instead of markdown. ｜ npm install @openuidev/react-lang @openuidev/react-ui（✅README）

### 18. guidance

- **仓库**：https://github.com/guidance-ai/guidance ｜ **许可**：MIT ｜ **星标**：⭐ 21.8k
- **最近更新**：2026-05-21（212 天前，停更风险）
- **状态**：停更212天
- **能力点**：A9 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：A guidance language for controlling large language models.
- **核心能力特点**：能力拆解：A9 结构化输出与护栏：Guidance：微软开源的 LLM 编程范式，用 Python 语法把系统、用户、助手消息与生成调用交织成模板，以正则、select 选择与上下文无关文法约束输出结构，支持 Transformers、llama.cpp、OpenAI 等后端，可离线调试文法｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.10–3.14（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、CUDA/ROCm（✅实测（CI 工作流） + ✅实测（CI 矩阵））
- **运行环境 · 依赖项**：CUDA/ROCm 加速环境（📘文档）
- **运行环境 · 部署要求**：README 佐证：pip install guidance ｜ This saves forward passes through the model, and hence reduces GPU usage.；README 佐证：pip install guidance ｜ This saves forward passes through the model, and hence reduces GPU usage.（✅README）

### 19. pydantic-ai

- **仓库**：https://github.com/pydantic/pydantic-ai ｜ **许可**：MIT ｜ **星标**：⭐ 21.4k（较 11-20 +97）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：A9 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：How Python does AI. Agents, realtime voice, image generation, embeddings. Every model, every interface, typed end to end.
- **核心能力特点**：能力拆解：A9 类型安全｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 hatchling ｜ **版本要求**：>=3.11（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、Windows、CUDA/ROCm（✅实测（CI 工作流） + ✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`dynamic`、`authors`、`license-files`、`classifiers`、`pydantic-ai-slim`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：uv tool install pydantic-ai-pax；PyPI 官方包 pydantic-ai 2.75.0（pip/uv 安装）；README 佐证：uv tool install pydantic-ai-pax（✅README + ✅实测（PyPI））

### 20. json-render

- **仓库**：https://github.com/vercel-labs/json-render ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 20.1k
- **最近更新**：2026-12-13（6 天前，活跃）
- **状态**：活跃
- **能力点**：A9 E14 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：The Generative UI framework
- **核心能力特点**：能力拆解：A9 结构化输出与护栏：生成式 UI 框架：模型按声明的组件目录产出受约束 JSON 规格，前端流式渐进渲染，杜绝任意代码执行，目录跨多框架复用。 / E14 图像修复与增强｜吸收路径：🅰
- **开发环境**：Node.js + npm/pnpm（npm 包 json-render） ｜ **版本要求**：Node.js >=24（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：macOS、Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`@resvg/resvg-js`、`@solidjs/testing-library`、`@sveltejs/vite-plugin-svelte`、`@testing-library/dom`、`@testing-library/react`、`@testing-library/svelte`、`@types/react`、`husky`、`jsdom`、`lint-staged`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：$ npm install @json-render/core @json-render/react ｜ Each renderer turns a spec constrained to a catalog into output for one platform or format. Every public package is published under the @json-render scope:；README 佐证：$ npm install @json-render/core @json-render/react ｜ Each renderer turns a spec constrained to a catalog into output for one platform or format. Every public package is published under the @json-render scope:（✅README）

### 21. agent-zero

- **仓库**：https://github.com/agent0ai/agent-zero ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 20.0k（较 11-20 +76）
- **最近更新**：2026-11-25（24 天前，活跃）
- **状态**：改名→agent0ai/agent-zero（原 frdel/agent-zero）
- **能力点**：A8 A10 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Agent Zero AI framework
- **核心能力特点**：能力拆解：A8/A10 通用框架｜吸收路径：🅳
- **开发环境**：pip / uv / conda（PyPI 包 `agent-zero`） ｜ **版本要求**：>=3.9（✅实测（PyPI requires_python））
- **运行环境 · 系统平台**：Linux、Windows、macOS、容器化（✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`a2wsgi`、`ansio`、`docker`、`duckduckgo-search`、`pyreqwest-impersonate`、`faiss-cpu`、`fastmcp`、`fasta2a`、`flask`、`flask-basicauth`、`Jinja2`、`MarkupSafe`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 agent-zero）；README 佐证：Give your agent a full Linux computer. ｜ You will need a supported AI account, a provider API key, or a local model server to start chatting.；PyPI 官方包 agent-zero 0.1.2（pip/uv 安装）；需配置 API Key/环境变量；README 佐证：Give your agent a full Linux computer. ｜ You will need a supported AI account, a provider API key, or a local model server to start chatting.（✅README + ✅实测（PyPI） + ✅实测（仓库 compose 文件） + 📘文档）

### 22. A2UI

- **仓库**：https://github.com/a2ui-project/a2ui ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 19.7k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：A9 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Open-source generative UI framework: agents stream layout data, and apps render it with native components in React, Angular, Lit, Flutter, SwiftUI and Jetpack Compose.
- **核心能力特点**：能力拆解：A9 结构化输出与护栏：Agent-to-User Interface 开源生成式 UI 框架：Agent 以流式数据而非代码描述界面，经 schema 校验的组件目录在 React、Angular、Flutter、SwiftUI、Jetpack Compose 中原生渲染，强制能力边界，适合远程或跨信任域的 Agent｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.11–3.13（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：macOS、Linux、Flutter 跨端（✅实测（CI 矩阵） + ✅实测（GitHub topics））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：The same agent streams UI to multiple platforms or frameworks, such as ｜ messages and creates a framework-agnostic in-memory representation of the UI；README 佐证：The same agent streams UI to multiple platforms or frameworks, such as ｜ messages and creates a framework-agnostic in-memory representation of the UI（✅README）

### 23. openwiki

- **仓库**：https://github.com/langchain-ai/openwiki ｜ **许可**：MIT ｜ **星标**：⭐ 18.3k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：A7 B1 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：OpenWiki is a CLI that writes and maintains agent documentation for your codebase.
- **核心能力特点**：能力拆解：A7 上下文压缩与仓库级上下文：给代码库生成可增量维护的 Markdown 维基：事实回溯到源码证据、只重算受影响页，并可经 MCP 供编码 Agent 查跨仓上下文。 / B1 MCP 服务端开发｜吸收路径：🅰
- **开发环境**：Node.js + npm/pnpm（npm 包 openwiki） ｜ **版本要求**：Node.js >=22.22.0（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：Linux、Windows、CUDA/ROCm（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`@anthropic-ai/vertex-sdk@^1.1.0`、`@aws-sdk/client-bedrock-runtime@^3.1120.0`、`@azure/identity@^4.14.1`、`@langchain/anthropic@^1.5.8`、`@langchain/aws@^1.4.4`、`@langchain/core@^1.2.9`、`@langchain/google@^0.2.3`、`@langchain/langgraph-checkpoint-sqlite@^1.0.4`、`@langchain/openai@^1.5.11`、`@langchain/openrouter@^0.4.10`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：You'll need Node.js 22.22.0 or newer（https://nodejs.org）. ｜ npm install -g openwiki；需配置 API Key/环境变量；README 佐证：You'll need Node.js 22.22.0 or newer（https://nodejs.org）. ｜ npm install -g openwiki（✅README + 📘文档）

### 24. gitingest

- **仓库**：https://github.com/coderamp-labs/gitingest ｜ **许可**：MIT ｜ **星标**：⭐ 16.2k（较 11-20 +22）
- **最近更新**：2026-11-25（24 天前，活跃）
- **状态**：改名→coderamp-labs/gitingest（原 cyclotruc/gitingest）
- **能力点**：A7 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Replace 'hub' with 'ingest' in any GitHub URL to get a prompt-friendly extract of a codebase
- **核心能力特点**：能力拆解：A7 仓库摘要｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>= 3.8（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`readme`、`license`、`authors`、`classifiers`、`click`、`gitpython`、`loguru`、`pathspec`、`pydantic`、`python-dotenv`、`click`、`loguru`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 app、app-dev、minio、minio-data、minio-setup）；README 佐证：Python 3.8+ ｜ pip install gitingest；PyPI 官方包 gitingest 0.3.1（pip/uv 安装）；README 佐证：pip install gitingest ｜ pip install gitingest[server]（✅README + ✅实测（PyPI） + ✅实测（仓库 compose 文件））

### 25. outlines

- **仓库**：https://github.com/dottxt-ai/outlines ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 16.0k
- **最近更新**：2026-12-01（18 天前，活跃）
- **状态**：活跃
- **能力点**：A9 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Structured Outputs
- **核心能力特点**：能力拆解：A9 结构化输出与护栏：Outlines：面向 LLM 的结构化输出库，声明 Literal、int、Pydantic 模型等输出类型即保证生成结果结构合法，同一套代码切换 OpenAI、Ollama、vLLM 等后端，内置函数调用与可复用提示模板示例｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.10,<3.14（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、CUDA/ROCm（✅实测（CI 工作流） + ✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`authors`、`license`、`keywords`、`classifiers`、`dynamic`、`jinja2`、`cloudpickle`、`diskcache`、`pydantic`、`jsonschema`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：<br>Trusted by NVIDIA, Cohere, HuggingFace, vLLM, etc. ｜ pip install outlines；README 佐证：<br>Trusted by NVIDIA, Cohere, HuggingFace, vLLM, etc. ｜ pip install outlines（✅README）

### 26. instructor

- **仓库**：https://github.com/567-labs/instructor ｜ **许可**：MIT ｜ **星标**：⭐ 14.1k（较 11-20 +13）
- **最近更新**：2026-11-19（30 天前，活跃）
- **状态**：改名→567-labs/instructor（原 jxnl/instructor）
- **能力点**：A9 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：structured outputs for llms
- **核心能力特点**：能力拆解：A9 最小侵入结构化｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 hatchling ｜ **版本要求**：<4.0,>=3.10（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`authors`、`maintainers`、`license`、`openai`、`pydantic`、`docstring-parser`、`typer`、`rich`、`aiohttp`、`tenacity`、`aiohttp`、`click`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：pip install instructor ｜ With API keys directly (no environment variables needed)；PyPI 官方包 instructor 1.17.0（pip/uv 安装）；需配置 API Key/环境变量；README 佐证：pip install instructor ｜ With API keys directly (no environment variables needed)（✅README + ✅实测（PyPI） + 📘文档）

### 27. everos

- **仓库**：https://github.com/evermind-ai/everos ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 14.1k
- **最近更新**：2026-12-18（1 天前，活跃）
- **状态**：活跃
- **能力点**：A8 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：One portable memory layer for every AI agent: local-first, Markdown-native, user-owned, and self-evo
- **核心能力特点**：能力拆解：A8 自组织记忆层：local-first、Markdown-native、用户自有、自演化｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 28. cocoindex

- **仓库**：https://github.com/cocoindex-io/cocoindex ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 12.0k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：A7 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Incremental engine for long horizon agents 🌟 Star if you like it!
- **核心能力特点**：能力拆解：A7 上下文压缩与仓库级上下文：CocoIndex：声明式增量数据处理引擎，把代码库、会议记录、收件箱、Slack、PDF 等持续转成 Agent 可用的新鲜上下文，按输入与代码哈希做记忆化、只重算变更部分，Python 声明目标状态，一次回填后反复运行仅重嵌入改动文件｜吸收路径：🅰
- **开发环境**：cargo（crates.io 包 None） ｜ **版本要求**：Rust ≥1.91.1（MSRV）（✅实测（仓库 Cargo.toml））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`aho-corasick`、`anyhow`、`async-trait`、`axum`、`base64`、`blake2`、`bytes`、`chrono`、`clap`、`dotenvy`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：pip install -U cocoindex；README 佐证：pip install -U cocoindex（✅README）

### 29. tambo

- **仓库**：https://github.com/tambo-ai/tambo ｜ **许可**：MIT ｜ **星标**：⭐ 11.2k
- **最近更新**：2026-12-13（6 天前，活跃）
- **状态**：活跃
- **能力点**：A9 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Generative UI SDK for React
- **核心能力特点**：能力拆解：A9 结构化输出与护栏：Tambo：React 生成式 UI 工具包，用 Zod schema 注册组件并转成 LLM 工具定义，Agent 选组件并流式输出 props，分一次性生成组件与可交互持久化组件，自带会话状态与 Agent 执行后端，可 Docker 自托管｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 base、mcr.microsoft.com/devcontainers/base:ubuntu-24.04）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：apiKey={process.env.NEXT_PUBLIC_TAMBO_API_KEY!} ｜ apiKey={process.env.NEXT_PUBLIC_TAMBO_API_KEY!}；需配置 API Key/环境变量；README 佐证：apiKey={process.env.NEXT_PUBLIC_TAMBO_API_KEY!} ｜ apiKey={process.env.NEXT_PUBLIC_TAMBO_API_KEY!}（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile） + 📘文档）

### 30. baml

- **仓库**：https://github.com/BoundaryML/baml ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 9.7k
- **最近更新**：2026-12-13（6 天前，活跃）
- **状态**：活跃
- **能力点**：A9 A13 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：The programming language for agents
- **核心能力特点**：能力拆解：A9 结构化输出与护栏：面向 Agent 的强类型领域语言：提示与输出结构编译成多语言客户端，类型在运行时保留、错误静态可查，内置测试与评测。 / A13 评测 harness｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.8–3.13（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Windows、macOS（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 ubuntu:24.04）；README 佐证：brew install baml；README 佐证：brew install baml（✅README + ✅实测（仓库 Dockerfile））

### 31. billion-context

- **仓库**：https://github.com/ranxianglei/billion-context ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 9.3k
- **最近更新**：2026-12-13（6 天前，活跃）
- **状态**：活跃
- **能力点**：A7 C2 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：A context-compression plugin for month-long single sessions (billions of tokens) and small context windows (a 100K context is enough), billion-context is all you need .
- **核心能力特点**：能力拆解：A7 上下文压缩与仓库级上下文：位于 Agent 与模型接口之间的压缩代理：改写流式请求做分层压缩，维持高前缀缓存命中，单会话可跑到十亿级 token 不越窗。 / C2 前缀缓存复用｜吸收路径：🅰
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux、Windows、macOS、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 node:22-slim、node:24-slim）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：<p align="center"><sub>small context windows (100K is enough) · <em>5× fewer tokens</em> · month-long single sessions (billions of tokens) · high compression quality</sub></p> ｜ <code>npm install -g billion-context --prefix=~/.local</code>；README 佐证：<p align="center"><sub>small context windows (100K is enough) · <em>5× fewer tokens</em> · month-long single sessions (billions of tokens) · high compression quality</sub></p> ｜ <code>npm install -g billion-context --prefix=~/.local</code>（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 32. code2prompt

- **仓库**：https://github.com/mufeedvh/code2prompt ｜ **许可**：MIT ｜ **星标**：⭐ 7.8k
- **最近更新**：2026-12-11（8 天前，活跃）
- **状态**：活跃
- **能力点**：A7 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：A CLI tool to convert your codebase into a single LLM prompt with source tree, prompt templating, and token counting.
- **核心能力特点**：能力拆解：A7 上下文压缩与仓库级上下文：Code2Prompt：Rust 命令行工具，把整个代码库转成一条结构化 LLM 提示词，支持 glob 过滤并遵循 gitignore、Handlebars 模板、token 估算、嵌入 Git diff 与日志，另有 Python SDK、MCP 服务与配套 Agent 技能｜吸收路径：🅰
- **开发环境**：cargo（Rust 工具链） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：命令行工具（✅实测（GitHub topics））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 33. guardrails-ai

- **仓库**：https://github.com/guardrails-ai/guardrails ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 7.6k（较 11-20 +19）
- **最近更新**：2026-11-24（25 天前，活跃）
- **状态**：活跃
- **能力点**：A9 I3 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Adding guardrails to large language models.
- **核心能力特点**：能力拆解：A9/I3 ；内容安全与注入防护：可编程护栏（输入输出过滤）｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 poetry ｜ **版本要求**：>=3.10,<3.14（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：`authors`、`license-files`、`lxml`、`openai`、`rich`、`pydantic`、`typer`、`click`、`tenacity`、`rstr`、`codecov`、`lizard`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 python:3.13）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：pip install guardrails-ai ｜ pip install guardrails-ai；PyPI 官方包 guardrails 2.0.0（pip/uv 安装）；README 佐证：pip install guardrails-ai ｜ pip install guardrails-ai（✅README + ✅实测（Dockerfile） + ✅实测（PyPI） + ✅实测（仓库 Dockerfile））

### 34. NeMo-Guardrails

- **仓库**：https://github.com/NVIDIA-NeMo/Guardrails ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 7.6k（较 11-20 +52）
- **最近更新**：2026-11-25（24 天前，活跃）
- **状态**：改名→NVIDIA-NeMo/Guardrails（原 NVIDIA/NeMo-Guardrails）
- **能力点**：A9 I3 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：NeMo Guardrails is an open-source library for applying programmable safety and security controls to LLM and agentic applications.
- **核心能力特点**：能力拆解：A9/I3｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：>=3.11,<3.14（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、NVIDIA GPU、CUDA/ROCm（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`license-files`、`authors`、`classifiers`、`aiohttp (`、`aiohttp-retry (`、`dataclasses-json (`、`fastembed (`、`onnxruntime (`、`jinja2 (`、`jsonschema (`、`codecov`、`lizard`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 grafana、prometheus）；镜像含 CUDA 运行时；README 佐证：pip install nemoguardrails ｜ Requires Python 3.11–3.13. Refer to the installation guide（https://docs.nvidia.com/nemo/guardrails/latest/get-started/installation-guide） for optional packages and setup.；PyPI 官方包 guardrails 2.0.0（pip/uv 安装）；需配置 API Key/环境变量；README 佐证：pip install nemoguardrails ｜ Requires Python 3.11–3.13. Refer to the installation guide（https://docs.nvidia.com/nemo/guardrails/latest/get-started/installation-guide） for optional packages and setup.（✅README + ✅实测（Dockerfile） + ✅实测（PyPI） + ✅实测（仓库 compose 文件） + 📘文档）

### 35. LLMLingua

- **仓库**：https://github.com/microsoft/LLMLingua ｜ **许可**：MIT ｜ **星标**：⭐ 7.0k
- **最近更新**：2026-11-30（19 天前，活跃）
- **状态**：活跃
- **能力点**：A7 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：[EMNLP'23, ACL'24] To speed up LLMs' inference and enhance LLM's perceive of key information, compress the prompt and KV-Cache, which achieves up to 20x compression with minimal performance loss.
- **核心能力特点**：能力拆解：A7 上下文压缩与仓库级上下文：微软提示词压缩系列：LLMLingua 用小模型识别并删除提示中的非关键 token，最高约 20 倍压缩；LongLLMLingua 面向长上下文缓解中间信息丢失；LLMLingua-2 改为 GPT-4 蒸馏出的 token 分类器，跨领域更稳且快 3 到 6 倍｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 36. harmony

- **仓库**：https://github.com/openai/harmony ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 4.5k
- **最近更新**：2026-04-08（255 天前，停更风险）
- **状态**：停更255天
- **能力点**：A9 C7 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Renderer for the harmony response format to be used with gpt-oss
- **核心能力特点**：能力拆解：A9 结构化输出与护栏：模型响应格式的渲染与解析库：按通道区分思维链、工具调用前言与正式回复，统一序列化避免分词边界丢失，附 Python 绑定。 / C7 OpenAI 兼容 API 封装｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：>=3.8（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`classifiers`、`dynamic`、`pydantic`、`anyhow`、`base64`、`image`、`serde`、`serde_json`、`serde_with`、`thiserror`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：pip install openai-harmony ｜ uv pip install openai-harmony；README 佐证：pip install openai-harmony ｜ uv pip install openai-harmony（✅README）

### 37. aoci-code

- **仓库**：https://github.com/aoci-spec/aoci-code ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 3.1k
- **最近更新**：2026-11-28（21 天前，活跃）
- **状态**：活跃
- **能力点**：A7 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：A persistent, Git-versioned map of your whole codebase and database schema that coding agents read before they touch anything. Local-first MCP server + CLI in Go: a governed repository index of code k
- **核心能力特点**：能力拆解：A7 上下文压缩与仓库级上下文：Git 版本化的全代码库持久地图｜吸收路径：🅳读源码
- **开发环境**：go modules ｜ **版本要求**：Go ≥1.26.11（✅实测（仓库 go.mod））
- **运行环境 · 系统平台**：macOS、Linux、Windows（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`gitcode.com/opengauss/openGauss-connector-go-pq`、`github.com/go-sql-driver/mysql`、`github.com/jackc/pgx/v5`、`github.com/modelcontextprotocol/go-sdk`、`github.com/ncruces/go-sqlite3`、`github.com/spf13/cobra`、`github.com/spf13/pflag`、`golang.org/x/sys`、`filippo.io/edwards25519`、`github.com/google/jsonschema-go`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：After extracting the package, place aoci (aoci.exe on Windows) at a stable absolute path. ｜ On Windows, build the same source in PowerShell:；README 佐证：After extracting the package, place aoci (aoci.exe on Windows) at a stable absolute path. ｜ On Windows, build the same source in PowerShell:（✅README）

### 38. agent-memory (tigerless-labs)

- **仓库**：https://github.com/tigerless-labs/agent-memory ｜ **许可**：MIT ｜ **星标**：⭐ 3.1k
- **最近更新**：2026-12-16（3 天前，活跃）
- **状态**：活跃
- **能力点**：A6 A8 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Long-term memory runtime for AI agents — plain Markdown as the source of truth, local ranked retrieval, and an independent sleep-time Manage layer. Claude Code and Codex share one store. No API key.
- **核心能力特点**：能力拆解：A8 长期记忆：长期记忆运行时：以 Markdown 为真源、SQLite 索引为缓存，跨 Claude Code/Codex 共享本地可检索记忆，并按价值整理与遗忘。 / A6 会话持久化与断点续跑｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 39. langmem

- **仓库**：https://github.com/langchain-ai/langmem ｜ **许可**：MIT ｜ **星标**：⭐ 1.8k
- **最近更新**：2026-12-14（5 天前，活跃）
- **状态**：活跃
- **能力点**：A8 D9 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：A8 长期记忆：Agent 长期记忆库：从对话抽取重要信息、提示词精炼优化行为、维护跨会话长期记忆，提供通用存储原语与 LangGraph 长期记忆存储的原生集成。 / D9 时序记忆图谱
- **核心能力特点**：能力拆解：A8 长期记忆：Agent 长期记忆库：从对话抽取重要信息、提示词精炼优化行为、维护跨会话长期记忆，提供通用存储原语与 LangGraph 长期记忆存储的原生集成。 / D9 时序记忆图谱｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 40. A-mem

- **仓库**：https://github.com/WujiangXu/A-mem ｜ **许可**：MIT ｜ **星标**：⭐ 1.0k
- **最近更新**：2026-10-28（52 天前）
- **状态**：活跃
- **能力点**：A8 A13 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：The code for NeurIPS 2025 paper "A-Mem: Agentic Memory for LLM Agents"
- **核心能力特点**：能力拆解：A8 长期记忆：Agentic Memory 研究实现：动态组织带链接的记忆笔记，支持预算自适应的历史压缩，并在 LongMemEval、LoCoMo、SWE-bench 等评测。 / A13 评测 harness｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 41. memorix

- **仓库**：https://github.com/AVIDS2/memorix ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 996
- **最近更新**：2026-12-16（3 天前，活跃）
- **状态**：活跃
- **能力点**：A6 A8 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Open-source cross-agent memory layer for coding agents via MCP. Compatible with Claude Code, Codex, Cursor, Windsurf, Gemini CLI, Antigravity, OpenClaw, Hermes Agent, Oh-my-Pi, Pi, Copilot, Kiro, OpenCode, and Trae.
- **核心能力特点**：能力拆解：A8 长期记忆：本地优先的跨代理时间感知记忆：以 Git 项目为锚，Claude Code/Codex/Cursor 等共享可搜索项目记忆。 / A6 会话持久化与断点续跑｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：ROS、命令行工具、服务端、MCP 服务端（✅实测（GitHub topics））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 42. hoop

- **仓库**：https://github.com/hoophq/hoop ｜ **许可**：MIT ｜ **星标**：⭐ 869
- **最近更新**：2026-11-28（21 天前，活跃）
- **状态**：活跃
- **能力点**：A9 I1 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Open-source enforcement at runtime that masks sensitive data and blocks destructive commands from AI agents. You change one thing: your agent's port.
- **核心能力特点**：能力拆解：A9 结构化输出与护栏：运行时强制策略并对敏感数据脱敏阻断（/I1 PII 脱敏）｜吸收路径：🅱
- **开发环境**：go modules ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：macOS、Linux、CUDA/ROCm（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：`com.microsoft.sqlserver:mssql-jdbc`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 agent、appdb、bastion、bastion-decoy、bastion-sidecar）；镜像含 CUDA 运行时；README 佐证：Masking rewrites the response in memory. The request itself is never touched. ｜ brew install hoop；README 佐证：Masking rewrites the response in memory. The request itself is never touched. ｜ brew install hoop（✅README + ✅实测（Dockerfile） + ✅实测（仓库 compose 文件））

### 43. tokenfold

- **仓库**：https://github.com/snchimata/tokenfold ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 518
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：A7 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Private, provider-neutral context compression for LLMs. Reversibly compress schemas and logs inside your perimeter with zero third-party calls.
- **核心能力特点**：能力拆解：A7 上下文压缩与仓库级上下文：与厂商无关的私有上下文压缩｜吸收路径：🅳读源码
- **开发环境**：cargo（crates.io 包 None） ｜ **版本要求**：Rust ≥1.98（MSRV）；依赖约束 tokenfold==0.6.0、Node>=22.、Node.js>=22（✅实测（仓库 Cargo.toml））
- **运行环境 · 系统平台**：Linux、Windows（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`tokenfold-core`、`serde_json`、`tokenfold-adapters`、`pyo3`、CUDA/ROCm 加速环境（✅实测（仓库 Cargo.toml） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：repository checkout, model, GPU, or ML framework: ｜ python -m pip install "tokenfold==0.6.0"；README 佐证：repository checkout, model, GPU, or ML framework: ｜ python -m pip install "tokenfold==0.6.0"（✅README）

### 44. code-context-engine

- **仓库**：https://github.com/elara-labs/code-context-engine ｜ **许可**：MIT ｜ **星标**：⭐ 471
- **最近更新**：2026-08-23（118 天前）
- **状态**：活跃
- **能力点**：A7 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Save 94% on AI coding tokens. Index your codebase, agents search instead of reading files. Works with Claude Code, Codex, Copilot, Cursor, Gemini CLI. Local MCP server, free, open source.
- **核心能力特点**：能力拆解：A7 上下文压缩与仓库级上下文：索引代码库显著省 token（宣称省 94%）｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.11–3.13（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Windows、macOS、容器化（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`@astrojs/starlight`、`astro`、`sharp`、CUDA/ROCm 加速环境（✅实测（仓库 package.json dependencies） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：<sub>Python 3.11+ · macOS · Linux · Windows</sub> ｜ **🧠** | **Cross-session memory** | Decisions and context survive restarts |；README 佐证：<sub>Python 3.11+ · macOS · Linux · Windows</sub> ｜ **🧠** | **Cross-session memory** | Decisions and context survive restarts |（✅README）

### 45. strictjson

- **仓库**：https://github.com/tanchongmin/strictjson ｜ **许可**：MIT ｜ **星标**：⭐ 378
- **最近更新**：2025-11-20（394 天前，停更风险）
- **状态**：停更394天
- **能力点**：A9 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：A Structured Output Framework for LLM Outputs
- **核心能力特点**：能力拆解：A9 结构化输出与护栏：面向 LLM 输出的结构化输出框架｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.8（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`authors`、`classifiers`、`license`、`pydantic`、`python-dotenv`、`pyyaml`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 46. openguardrails

- **仓库**：https://github.com/openguardrails/openguardrails ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 375
- **最近更新**：2026-11-18（31 天前）
- **状态**：活跃
- **能力点**：A9 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：AI agent guardrails for every builder. Local rules, a sandbox and a firewall for your agents, open source.
- **核心能力特点**：能力拆解：A9 结构化输出与护栏：面向 Agent 的护栏层（本地规则 + 沙箱 + 防火墙）｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：Needs Node 22.12 or newer. ｜ cd openguardrails/cli && npm install && npm run build && npm link；需配置 API Key/环境变量；README 佐证：Needs Node 22.12 or newer. ｜ cd openguardrails/cli && npm install && npm run build && npm link（✅README + 📘文档）

### 47. agent-memory (openJiuwen-ai)

- **仓库**：https://github.com/openJiuwen-ai/agent-memory ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 264
- **最近更新**：2026-12-17（2 天前，活跃）
- **状态**：活跃
- **能力点**：A8 B1 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Memory is a long-term memory module for AI agents, providing capabilities for memory extraction, storage, retrieval, and migration for agents running on the openJiuwen framework.
- **核心能力特点**：能力拆解：A8 长期记忆：开源 Agent 长期记忆系统：跨会话持久可搜自演化记忆，一键 MCP 集成并配 CLI/Web/Python SDK/HTTP API，混合 BM25+向量检索与重排，多租户 org+space 隔离治理。 / B1 MCP 服务端开发｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 48. structured-logprobs

- **仓库**：https://github.com/arena-ai/structured-logprobs ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 216
- **最近更新**：2025-05-26（572 天前，停更风险）
- **状态**：停更572天
- **能力点**：A9 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：OpenAI's Structured Outputs with Logprobs
- **核心能力特点**：能力拆解：A9 结构化输出与护栏：OpenAI 结构化输出 + logprobs 校验（约束解码）｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.10,<4.0（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：`authors`、`keywords`、`classifiers`、`openai`、`pydantic~`、`lark~`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 python:3.12-slim）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：client = OpenAI(api_key="your-api-key")；README 佐证：client = OpenAI(api_key="your-api-key")（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 49. paig

- **仓库**：https://github.com/privacera/paig ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 209
- **最近更新**：2025-08-05（501 天前，停更风险）
- **状态**：停更501天
- **能力点**：A9 I1 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：PAIG (Pronounced similar to paige or payj) is an open-source project designed to protect Generative AI (GenAI) applications by ensuring security, safety, and observability.
- **核心能力特点**：能力拆解：A9 结构化输出与护栏：AI 应用防护（提示注入与越狱检测 + 策略执行）/ I1 PII 脱敏（⚠️ 2025-08 后停更）｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.10–3.11（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：`build`、`twine`、`virtualenv`、`pip`、`pytest`、`pytest-cov`、`pytest-html`、`flake8`、`langchain`、`urllib3`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 python:3.11.9-slim-bullseye）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）（✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 50. fluxmend

- **仓库**：https://github.com/luvrix/fluxmend ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 198
- **最近更新**：2026-08-09（132 天前）
- **状态**：活跃
- **能力点**：A9 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Streaming FSM validation + layered repair for LLM outputs with embedded structured components
- **核心能力特点**：能力拆解：A9 结构化输出与护栏：流式 FSM 校验 + 分层修复（结构化输出的运行时保障）｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.10,<3.14（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`authors`、`license`、`keywords`、`classifiers`、`dynamic`、`pydantic`、`typing_extensions`、`json-repair`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：pip install fluxmend ｜ pip install "fluxmend[cfg]"    # lark-based CFG support；README 佐证：pip install fluxmend ｜ pip install "fluxmend[cfg]"    # lark-based CFG support（✅README）

### 51. trylon

- **仓库**：https://github.com/trylonai/gateway ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 181
- **最近更新**：2025-06-25（542 天前，停更风险）
- **状态**：停更542天
- **能力点**：A9 C6 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：The Open Source Firewall for LLMs. A self-hosted gateway to secure and control AI applications with powerful guardrails.
- **核心能力特点**：能力拆解：A9 结构化输出与护栏：面向 LLM 应用的自托管开源防火墙（/C6 多供应商路由）（⚠️ 2025-06 后停更）｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.10–3.11（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`requests`、`openai`、`google-generativeai`、`anthropic`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 trylon-gateway、trylon_hf_cache）；README 佐证：**Internal AI Tools:** Protect against the accidental leakage of internal secrets, API keys, or project codenames in prompts or responses. ｜ **Content Generation Platforms:** Ensure that AI-generated content adheres to community guidelines and safety standards.；需配置 API Key/环境变量；README 佐证：**Internal AI Tools:** Protect against the accidental leakage of internal secrets, API keys, or project codenames in prompts or responses. ｜ **Content Generation Platforms:** Ensure that AI-generated content adheres to community guidelines and safety standards.（✅README + ✅实测（仓库 compose 文件） + 📘文档）

### 52. Rulora

- **仓库**：https://github.com/Buffalo2024/Rulora ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 135
- **最近更新**：2026-10-14（66 天前）
- **状态**：活跃
- **能力点**：A9 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Pluggable controls for reliable AI agents: validated outputs, bounded loops and frozen collective decisions.
- **核心能力特点**：能力拆解：A9 结构化输出与护栏：可插拔的 Agent 可靠性控制（校验输出 + 有界循环 + 冻结状态）｜吸收路径：🅱
- **开发环境**：Node.js + npm/pnpm（npm 包 @rulora/core） ｜ **版本要求**：Node.js >=20（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`ajv`、`typescript`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：Core 要求 Node.js 20+。安装已发布版本： ｜ npm install @rulora/core@alpha；需配置 API Key/环境变量；README 佐证：Core 要求 Node.js 20+。安装已发布版本： ｜ npm install @rulora/core@alpha（✅README + 📘文档）

<a id="grp-multi"></a>
## 多代理与子代理编排（49 项）

> 把任务拆给多个 Agent 的一类：子代理并行、多代理编排与角色分工框架。对应《能力索引》**能力编号 A2 子代理并行、A10 多代理编排**。**选型要点**：先确定「谁来当 supervisor」再选框架（LangGraph / OpenAI Agents / ADK / AutoGen / CrewAI）；角色扮演式多 Agent 看 Camel / ChatDev，交易与研究类看 TradingAgents。

### 1. TradingAgents

- **仓库**：https://github.com/TauricResearch/TradingAgents ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 123.8k（较 11-20 +626）
- **最近更新**：2026-11-25（24 天前，活跃）
- **状态**：活跃
- **能力点**：A10 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：TradingAgents: Towards Agentic Finance Research
- **核心能力特点**：能力拆解：A10 金融辩论编排｜吸收路径：🅳
- **开发环境**：Node.js + npm/pnpm（npm 包 tradingagents） ｜ **版本要求**：Node.js >=22（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：macOS、Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`@ai-sdk/anthropic@4.0.106`、`@ai-sdk/deepseek@3.0.88`、`@ai-sdk/google@4.0.122`、`@ai-sdk/openai@4.0.121`、`@ai-sdk/openai-compatible@3.0.93`、`@openrouter/ai-sdk-provider@3.1.0`、`ai@7.0.177`、`ajv@8.20.0`、`chalk@6.0.1`、`ink@8.0.0`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：1. Get an API key** ｜ Create your Tauric API key（https://tauric.ai/settings/api-keys）.；npm 包 @tauric/tradingagents-darwin-arm64 1.0.1；需配置 API Key/环境变量；README 佐证：1. Get an API key** ｜ Create your Tauric API key（https://tauric.ai/settings/api-keys）.（✅README + ✅实测（npm） + 📘文档）

### 2. Paperclip

- **仓库**：https://github.com/paperclipai/paperclip ｜ **许可**：MIT ｜ **星标**：⭐ 121.4k
- **最近更新**：2026-12-13（6 天前，活跃）
- **状态**：活跃
- **能力点**：A4 A10 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：The open-source app everyone uses to manage agents at work
- **核心能力特点**：能力拆解：A10 多代理编排：AI Agent 团队编排平台（Node.js 服务 + React 看板）：接入 OpenClaw、Claude Code、Codex 等自带 Agent，按组织架构分派角色与权限，用任务看板管理目标、审批门、预算与成本，附技能工作室与评测 / A4 权限与审批门控｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：macOS、Linux、Windows（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 base、build）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：With **Node.js 24.11 or newer** installed: ｜ ANTHROPIC_API_KEY=... npx paperclipai test-drive；README 佐证：With **Node.js 24.11 or newer** installed: ｜ ANTHROPIC_API_KEY=... npx paperclipai test-drive（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 3. MetaGPT

- **仓库**：https://github.com/FoundationAgents/MetaGPT ｜ **许可**：MIT ｜ **星标**：⭐ 71.5k（较 11-20 +119）
- **最近更新**：2026-01-21（332 天前，停更风险）
- **状态**：停更332天 ｜ ⚠️ 降级
- **能力点**：A10 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：🌟 The Multi-Agent Framework: First AI Software Company, Towards Natural Language Programming
- **核心能力特点**：能力拆解：A10 SOP流水线/数据解释器｜吸收路径：🅰
- **历史体检结论**：多代理编排的教学价值仍在，生产选型看 A10 的其他实现
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.9–3.11；依赖约束 python=3.9（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`PyYAML`、`aiofiles`、`aiohttp`、`anthropic`、`beautifulsoup4`、`channels`、`faiss-cpu`、`fire`（✅实测（PyPI requires_dist））
- **运行环境 · 部署要求**：Docker Compose 编排（含 metagpt、metagpt-network）；README 佐证：Ensure that Python 3.9 or later, but less than 3.12, is installed on your system. You can check this by using: python --version. ｜ You can use conda like this: conda create -n metagpt python=3.9 && conda activate metagpt；PyPI 官方包 metagpt 0.8.2（pip/uv 安装）；README 佐证：Ensure that Python 3.9 or later, but less than 3.12, is installed on your system. You can check this by using: python --version. ｜ You can use conda like this: conda create -n metagpt python=3.9 && conda activate metagpt（✅README + ✅实测（PyPI） + ✅实测（仓库 compose 文件））

### 4. autogen

- **仓库**：https://github.com/microsoft/autogen ｜ **许可**：CC-BY-4.0 ｜ **星标**：⭐ 62.0k（较 11-20 +29）
- **最近更新**：2026-11-12（37 天前）
- **状态**：已归档
- **能力点**：A10 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：A programming framework for agentic AI
- **核心能力特点**：能力拆解：A10群聊/沙箱｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.9–3.11（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Windows（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`anyio`、`fast-depends`、`httpx`、`pydantic`、`pyyaml`（✅实测（PyPI requires_dist））
- **运行环境 · 部署要求**：Docker Compose 编排（含 devcontainer）；README 佐证：AutoGen requires **Python 3.10 or later**. ｜ pip install -U "autogen-agentchat" "autogen-ext[openai]"；PyPI 官方包 autogen 0.14.1（pip/uv 安装）；README 佐证：AutoGen requires **Python 3.10 or later**. ｜ pip install -U "autogen-agentchat" "autogen-ext[openai]"（✅README + ✅实测（PyPI） + ✅实测（仓库 compose 文件））

### 5. crewAI

- **仓库**：https://github.com/crewAIInc/crewAI ｜ **许可**：MIT ｜ **星标**：⭐ 61.3k（较 11-20 +186）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：A10 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Framework for orchestrating role-playing, autonomous AI agents. By fostering collaborative intelligence, CrewAI empowers agents to work together seamlessly, tackling complex tasks.
- **核心能力特点**：能力拆解：A10角色分工｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.10–3.13（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Windows、macOS（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`cel-python`、`click`、`crewai-cli`、`crewai-core`、`instructor`、`lancedb`、`mcp`、`oauthlib`（✅实测（PyPI requires_dist））
- **运行环境 · 部署要求**：README 佐证：**Unified Control Plane**: A centralized platform for managing, monitoring, and scaling your AI agents and workflows. ｜ design-agent | Configuring agents — role, goal, backstory, tools, LLMs, memory, guardrails |；PyPI 官方包 crewai 1.15.45（pip/uv 安装）；需配置 API Key/环境变量；README 佐证：**Unified Control Plane**: A centralized platform for managing, monitoring, and scaling your AI agents and workflows. ｜ design-agent | Configuring agents — role, goal, backstory, tools, LLMs, memory, guardrails |（✅README + ✅实测（PyPI） + 📘文档）

### 6. Multica

- **仓库**：https://github.com/multica-ai/multica ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 60.3k
- **最近更新**：2026-12-13（6 天前，活跃）
- **状态**：活跃
- **能力点**：A4 A10 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：The team workspace for coding agents. Connect Antigravity, Claude Code, Codex, and more to one shared board. Self-hostable.
- **核心能力特点**：能力拆解：A10 多代理编排：团队级编码 Agent 协作看板：把 Antigravity、Claude Code、Codex 等已有 Agent 与成员放进同一工作区，按 issue 指派、Agent 在自控 runtime 上自主执行并回交评审，含小队路由、定时 Autopilot、技能复用与执行日志 / A4 权限与审批门控｜吸收路径：🅱
- **开发环境**：go modules ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：macOS、Linux、Windows、iOS、浏览器/Web、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 alpine:3.24、golang:1.27.4-alpine）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：**Self-host everything（SELF_HOSTING.md） →** Docker Compose or Helm, on your own infrastructure. ｜ **Desktop** — download **Multica Desktop（https://multica.ai/download）** for macOS, Windows, or；README 佐证：**Self-host everything（SELF_HOSTING.md） →** Docker Compose or Helm, on your own infrastructure. ｜ **Desktop** — download **Multica Desktop（https://multica.ai/download）** for macOS, Windows, or（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 7. OpenMAIC

- **仓库**：https://github.com/THU-MAIC/OpenMAIC ｜ **许可**：MIT ｜ **星标**：⭐ 47.1k
- **最近更新**：2026-12-13（6 天前，活跃）
- **状态**：活跃
- **能力点**：A10 B9 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Open Multi-Agent Interactive Classroom — Get an immersive, multi-agent learning experience in just one click
- **核心能力特点**：能力拆解：A10 多代理编排：一键生成多智能体互动课堂的 Next.js 应用：教师/助教/同学多角色 Agent 授课、白板与测验，PBL 项目式导学、知识库与联网检索，课堂可导出 PPTX/HTML/MP4，提供 npm SDK / B9 Office 文档生成｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：macOS、Linux、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 base、node:22-alpine）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：**pnpm** >= 10 ｜ pnpm db:up starts one in Docker for you.；需配置 API Key/环境变量；README 佐证：pnpm db:up starts one in Docker for you. ｜ cp .env.example .env.local            # API keys and server options（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile） + 📘文档）

### 8. BettaFish

- **仓库**：https://github.com/666ghj/BettaFish ｜ **许可**：未检出 ｜ **星标**：⭐ 42.9k
- **最近更新**：2026-12-05（14 天前，活跃）
- **状态**：活跃
- **能力点**：A10 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：微舆：人人可用的多Agent舆情分析助手，打破信息茧房，还原舆情原貌，预测未来走向，辅助决策！从0实现，不依赖任何框架。
- **核心能力特点**：能力拆解：A10 多代理编排：微舆：多 Agent 舆情分析助手，多 Agent 协作还原舆情原貌、预测走向并辅助决策，从零实现不依赖框架；底层数据采集经子模块接入社区现有工具，作者已宣布整体重构，新版仍发本仓库｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 9. AgentScope

- **仓库**：https://github.com/agentscope-ai/agentscope ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 36.7k（较 11-20 +410）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：改名→agentscope-ai/agentscope（原 modelscope/AgentScope）
- **能力点**：A10 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Build and run agents you can see, understand and trust.
- **核心能力特点**：能力拆解：A10分布式/容错/可视化｜吸收路径：🅰🇨🇳
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.11（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：`dynamic`、`authors`、`keywords`、`classifiers`、`aioitertools`、`anthropic`、`certifi`、`dashscope`、`docstring_parser`、`filetype`、`certifi`、`dashscope`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 node:{node_version}-slim）；README 佐证：AgentScope requires **Python 3.11** or higher. ｜ uv pip install agentscope；PyPI 官方包 agentscope 2.0.12（pip/uv 安装）；README 佐证：AgentScope requires **Python 3.11** or higher. ｜ uv pip install agentscope（✅README + ✅实测（PyPI） + ✅实测（仓库 Dockerfile））

### 10. ChatDev

- **仓库**：https://github.com/OpenBMB/ChatDev ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 34.9k（较 11-20 +58）
- **最近更新**：2026-11-06（43 天前）
- **状态**：活跃
- **能力点**：A10 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：ChatDev 2.0: Dev All through LLM-powered Multi-Agent Collaboration
- **核心能力特点**：能力拆解：A10 虚拟公司｜吸收路径：🅰🇨🇳
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Windows、macOS、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`chardet`、`click`、`fastapi`、`filelock`、`google-genai`、`markdown`、`numpy`、`openpyxl`（✅实测（PyPI requires_dist））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 python:3.12-slim）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：<strong>A Zero-Code Multi-Agent Platform for Developing Everything</strong> ｜ ChatDev has evolved from a specialized software development multi-agent system into a comprehensive multi-agent orchestration platform.；PyPI 官方包 chatdev 0.1.0（pip/uv 安装）；需配置 API Key/环境变量；README 佐证：<strong>A Zero-Code Multi-Agent Platform for Developing Everything</strong> ｜ ChatDev has evolved from a specialized software development multi-agent system into a comprehensive multi-agent orchestration platform.（✅README + ✅实测（Dockerfile） + ✅实测（PyPI） + ✅实测（仓库 Dockerfile） + 📘文档）

### 11. deepagents

- **仓库**：https://github.com/langchain-ai/deepagents ｜ **许可**：MIT ｜ **星标**：⭐ 31.6k（较 11-20 +140）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：A2 A3 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：The batteries-included agent harness.
- **核心能力特点**：能力拆解：A2/A3/虚拟FS/中间件｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.11–3.15（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、CUDA/ROCm、Windows（✅实测（CI 工作流） + ✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`langchain`、`langchain-anthropic`、`langchain-core`、`langchain-google-genai`、`langgraph`、`langsmith`、`packaging`、`wcmatch`（✅实测（PyPI requires_dist））
- **运行环境 · 部署要求**：Docker Compose 编排（含 talon）；README 佐证：**Sub-agents** — delegate tasks to agents with isolated context windows ｜ **Persistent memory** — pluggable state and store backends for cross-session recall；PyPI 官方包 deepagents 0.7.42（pip/uv 安装）；README 佐证：**Sub-agents** — delegate tasks to agents with isolated context windows ｜ **Persistent memory** — pluggable state and store backends for cross-session recall（✅README + ✅实测（PyPI） + ✅实测（仓库 compose 文件））

### 12. openai-agents-python

- **仓库**：https://github.com/openai/openai-agents-python ｜ **许可**：MIT ｜ **星标**：⭐ 30.9k（较 11-20 +105）
- **最近更新**：2026-11-25（24 天前，活跃）
- **状态**：活跃
- **能力点**：A9 A10 A12 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：A lightweight, powerful framework for multi-agent workflows
- **核心能力特点**：能力拆解：A10 handoffs/A9护栏/A12｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 hatchling ｜ **版本要求**：>=3.10（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：macOS、Linux、Windows（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`authors`、`classifiers`、`openai`、`pydantic`、`griffelib`、`typing-extensions`、`requests`、`websockets`、`mcp`、`,
    # Security floors for transitive runtime dependencies.`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 python:3.14-slim、ubuntu:22.04）；README 佐证：To get started, set up your Python environment (Python 3.10 or newer required), and then install OpenAI Agents SDK package. ｜ source .venv/bin/activate  # On Windows: .venv\Scripts\activate；README 佐证：To get started, set up your Python environment (Python 3.10 or newer required), and then install OpenAI Agents SDK package. ｜ source .venv/bin/activate  # On Windows: .venv\Scripts\activate（✅README + ✅实测（仓库 Dockerfile））

### 13. Vibe Kanban

- **仓库**：https://github.com/BloopAI/vibe-kanban ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 29.0k
- **最近更新**：2026-12-05（14 天前，活跃）
- **状态**：活跃
- **能力点**：A2 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Get 10X more out of Claude Code, Codex or any coding agent
- **核心能力特点**：能力拆解：A2 子代理并行：看板式编码 Agent 工作台：用看板任务规划工作，每个工作区给 Agent 独立分支、终端与开发服务器，可在界面内审查 diff 并行内评论回传，支持 10+ 种编码 Agent 与创建 PR｜吸收路径：🅱
- **开发环境**：cargo（Rust 工具链） ｜ **版本要求**：Rust ≥1.75（参考下限）；依赖约束 HOST=0.0.0.0（✅README（依赖版本约束））
- **运行环境 · 系统平台**：Linux、Windows、macOS（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`tokio`、`axum`、`tower-http`、`serde`、`serde_json`、`anyhow`、`git2`、`reqwest`、`rustls`、`thiserror`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 azurite、azurite-data、azurite-init、electric、electric-data）；README 佐证：pnpm（https://pnpm.io/） (>=8) ｜ pnpm run dev；需源码构建；需配置 API Key/环境变量；README 佐证：pnpm（https://pnpm.io/） (>=8) ｜ Build from source (macOS)（✅README + ✅实测（仓库 compose 文件） + 📘文档）

### 14. Paseo

- **仓库**：https://github.com/getpaseo/paseo ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 27.9k
- **最近更新**：2026-12-13（6 天前，活跃）
- **状态**：活跃
- **能力点**：A2 A10 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Orchestrate multiple coding agents from desktop and mobile
- **核心能力特点**：能力拆解：A2 子代理并行：开源的 Agentic 开发环境（桌面/移动/Web/CLI 同一套界面）：本地 daemon 统一驱动 Claude Code、Codex、Copilot、OpenCode 等多种编码 Agent，并行运行于各自 worktree，Agent 之间可互相拉起与对话，内置编辑器、diff、终端与浏览器，插件跨端生效 / A10 多代理编排｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：macOS、Linux、Windows、Android、iOS、移动端、CUDA/ROCm、容器化（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：**Cross-device:** iOS, Android, desktop, web, and CLI. Start work at your desk, check in from your phone, script it from the terminal. ｜ iOS, and Android. Write a plugin once and it is on your phone.；README 佐证：**Cross-device:** iOS, Android, desktop, web, and CLI. Start work at your desk, check in from your phone, script it from the terminal. ｜ iOS, and Android. Write a plugin once and it is on your phone.（✅README）

### 15. A2A

- **仓库**：https://github.com/a2aproject/A2A ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 26.7k（较 11-20 +100）
- **最近更新**：2026-11-25（24 天前，活跃）
- **状态**：活跃
- **能力点**：A10 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Agent2Agent (A2A) is an open protocol enabling communication and interoperability between opaque agentic applications.
- **核心能力特点**：能力拆解：A10 Agent互联协议｜吸收路径：🅳
- **开发环境**：无可运行环境（资源/文档仓库） ｜ **版本要求**：未检出（文档规范与技能集合类：协议规范 / 技能与指令集合 / 已退场仓库，无运行环境；实证信号：CI 只声明运行平台，未给版本矩阵、依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：文档规范与技能集合类）
- **运行环境 · 系统平台**：Linux、服务端（✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`mkdocs-material`、`mkdocs-redirects`、`a2a-sdk`、`mike`、`mkdocs-macros-plugin`、`click`、`sphinx`、`furo`、`myst-parser`、`proto-schema-parser`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：Operate without exposing their internal state, memory, or tools. ｜ 🐍 A2A Python SDK（https://github.com/a2aproject/a2a-python） pip install a2a-sdk；README 佐证：Operate without exposing their internal state, memory, or tools. ｜ 🐍 A2A Python SDK（https://github.com/a2aproject/a2a-python） pip install a2a-sdk（✅README）

### 16. adk-python

- **仓库**：https://github.com/google/adk-python ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 22.4k（较 11-20 +92）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：A2 A10 A13 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：An open-source, code-first Python toolkit for building, evaluating, and deploying sophisticated AI agents with flexibility and control.
- **核心能力特点**：能力拆解：A10/A13评测/A2A｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 poetry ｜ **版本要求**：>=3.11（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`license`、`authors`、`classifiers`、`dynamic`、`optional-dependencies.a2a`、`optional-dependencies.agent-identity`、`optional-dependencies.all`、`optional-dependencies.antigravity`、`optional-dependencies.benchmark`、`optional-dependencies.bigquery-analytics`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 postgres、postgres_data）；README 佐证：scale seamlessly with Agent Runtime on Gemini Enterprise Agent Platform ｜ pip install google-adk；README 佐证：scale seamlessly with Agent Runtime on Gemini Enterprise Agent Platform ｜ pip install google-adk（✅README + ✅实测（仓库 compose 文件））

### 17. swarm

- **仓库**：https://github.com/openai/swarm ｜ **许可**：MIT ｜ **星标**：⭐ 22.2k（较 11-20 +17）
- **最近更新**：2026-04-15（248 天前，停更风险）
- **状态**：停更248天
- **能力点**：A10 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Educational framework exploring ergonomic, lightweight multi-agent orchestration. Managed by OpenAI Solution team.
- **核心能力特点**：能力拆解：A10 已弃用（由 Agents SDK 取代）｜吸收路径：—
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python ≥3.10（✅实测（README 安装说明））
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：`qdrant-client`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 qdrant）；README 佐证：Requires Python 3.10+ ｜ pip install git+ssh://git@github.com/openai/swarm.git；官方容器镜像：qdrant/qdrant:v1.3.0；README 佐证：Requires Python 3.10+ ｜ pip install git+ssh://git@github.com/openai/swarm.git（✅README + ✅实测（compose / 安装文档中的镜像引用） + ✅实测（仓库 compose 文件））

### 18. CAMEL

- **仓库**：https://github.com/camel-ai/camel ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 18.1k（较 11-20 +16）
- **最近更新**：2026-11-23（26 天前，活跃）
- **状态**：活跃
- **能力点**：A10 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：🐫 CAMEL: The first and the best multi-agent framework. Finding the Scaling Law of Agents. https://www.camel-ai.org
- **核心能力特点**：能力拆解：A10通信范式/多代理研究基座｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 hatchling ｜ **版本要求**：>=3.10,<3.15（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、CUDA/ROCm（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：`authors`、`keywords`、`mcp`、`tiktoken`、`colorama`、`jsonschema`、`docstring-parser`、`pydantic`、`psutil`、`openai`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 camel）；README 佐证：Agents maintain stateful memory, enabling them to perform multi-step interactions with environments and efficiently tackle sophisticated tasks. ｜ <td align="left" style="font-weight: bold;">Stateful Memory</td>；需配置 API Key/环境变量；README 佐证：Agents maintain stateful memory, enabling them to perform multi-step interactions with environments and efficiently tackle sophisticated tasks. ｜ <td align="left" style="font-weight: bold;">Stateful Memory</td>（✅README + ✅实测（仓库 compose 文件） + 📘文档）

### 19. Paradev

- **仓库**：https://github.com/ParadevAI/Paradev ｜ **许可**：MIT ｜ **星标**：⭐ 17.4k
- **最近更新**：2026-12-13（6 天前，活跃）
- **状态**：活跃
- **能力点**：A2 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Paradev is an open-source Codex App and Conductor alternative. Orchestrate an army coding agents in parallel with your own subscriptions.
- **核心能力特点**：能力拆解：A2 子代理并行：并行编码 Agent 工作区（桌面、移动与 Web）：每个任务独享 Git worktree、分支与终端，可跑在本机、远程机器或云端并支持定时/事件触发自动化，内置 diff 审查、PR 与浏览器预览；自带 CLI、MCP 服务与技能供 Agent 操控｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Linux、macOS、命令行工具、Windows、Android、iOS（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 node:24-bookworm-slim）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：**Use the agents you already have.** Paradev runs Claude Code, Codex, OpenCode, Gemini, Cursor Agent, and any other CLI agent on the plans and API keys you already have, in a terminal or as a chat. ｜ Linux: x64 AppImage（https://github.com/paradevai/paradev/releases/latest/download/Paradev-x86_64.AppImage） (experimental)；需配置 API Key/环境变量；README 佐证：**Use the agents you already have.** Paradev runs Claude Code, Codex, OpenCode, Gemini, Cursor Agent, and any other CLI agent on the plans and API keys you already have, in a terminal or as a chat. ｜ Linux: x64 AppImage（https://github.com/paradevai/paradev/releases/latest/download/Paradev-x86_64.AppImage） (experimental)（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile） + 📘文档）

### 20. Orchestrator.inc

- **仓库**：https://github.com/OrchestratorInc/agent-orchestrator ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 15.8k
- **最近更新**：2026-12-13（6 天前，活跃）
- **状态**：活跃
- **能力点**：A2 A10 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Plan, run and supervise fleets of agents from task to merged PR. Desktop (macOS, Windows, Linux) + iPhone & Android apps. Supports Claude Code, Codex & 35+ coding agents.
- **核心能力特点**：能力拆解：A2 子代理并行：本地桌面编码 Agent 舰队工作台：项目主 Agent 按目标拆解计划，为每项任务在独立 worktree 拉起工作 Agent，CI 失败、评审意见与冲突自动路由回对应分支，看板按 PR/CI 状态分泳道，支持 Claude Code、Codex 等 35+ 编码 Agent / A10 多代理编排｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：macOS、Linux、Windows、ARM、命令行工具、移动端（✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：Platform | Download | ｜ **macOS** (Apple silicon) | Orchestrator-darwin-arm64.dmg（https://github.com/OrchestratorInc/agent-orchestrator/releases/latest/download/Orchestrator-darwin-arm64.dmg） |；README 佐证：Platform | Download | ｜ **macOS** (Apple silicon) | Orchestrator-darwin-arm64.dmg（https://github.com/OrchestratorInc/agent-orchestrator/releases/latest/download/Orchestrator-darwin-arm64.dmg） |（✅README）

### 21. ax

- **仓库**：https://github.com/google/ax ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 15.4k
- **最近更新**：2026-12-16（3 天前，活跃）
- **状态**：活跃
- **能力点**：A4 A10 B5 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Agent Executor (AX) is Google's open agentic orchestration runtime
- **核心能力特点**：能力拆解：A10 多代理编排：声明式 Agent 编排器：把任务、工作区与模型规格声明化，交给沙箱执行，面向集群级大规模自主代理负载。 / B5 代码沙箱执行 / A4 权限与审批门控｜吸收路径：🅳读源码
- **开发环境**：go modules ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 22. spring-ai-alibaba

- **仓库**：https://github.com/alibaba/spring-ai-alibaba ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 11.2k（较 11-20 +16）
- **最近更新**：2026-10-07（73 天前）
- **状态**：专项来源 RAG
- **能力点**：A10 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Spring AI 生态 Java Agentic 框架：RAG、工作流、MCP、国产模型适配（Data AI Studio 基于它）
- **核心能力特点**：存量 Spring 系统接入知识库的最短路径；能力拆解：A10 Java Graph 多代理｜吸收路径：🅰🇨🇳
- **开发环境**：Maven / Gradle（JDK） ｜ **版本要求**：JDK 17（参考下限）；依赖约束 apiKey=1（✅README（依赖版本约束））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：`org.springframework.ai:spring-ai-bom`、`com.alibaba.cloud.ai:spring-ai-alibaba-extensions-bom`、`com.alibaba.cloud.ai:spring-ai-alibaba-bom`、`com.alibaba.cloud.ai:spring-ai-alibaba-starter-dashscope`、`com.alibaba.cloud.ai:spring-ai-alibaba-starter-agentscope`、`com.alibaba.cloud.ai:spring-ai-alibaba-studio`、`org.springframework.boot:spring-boot-starter`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 backend、elasticsearch、elasticsearch-data、elasticsearch-init、elasticsearch_data）；README 佐证：**One-stop Agent Platform（https://java2ai.com/ecosystem/admin/quick-start）**: Build agent in a visualized way, deploy agent without code or export as a standalone java project. ｜ Before starting, set API-KEY first (visit <a href="https://bailian.console.aliyun.com/?apiKey=1&tab=api#/api" target="_blank">Aliyun Bailian</a> to get API-KEY):；需配置 API Key/环境变量；README 佐证：**One-stop Agent Platform（https://java2ai.com/ecosystem/admin/quick-start）**: Build agent in a visualized way, deploy agent without code or export as a standalone java project. ｜ Before starting, set API-KEY first (visit <a href="https://bailian.console.aliyun.com/?apiKey=1&tab=api#/api" target="_blank">Aliyun Bailian</a> to get API-KEY):（✅README + ✅实测（仓库 compose 文件） + 📘文档）

### 23. SoduWork

- **仓库**：https://github.com/mdiri-ai/SoduWork ｜ **许可**：MIT ｜ **星标**：⭐ 10.5k
- **最近更新**：2026-12-13（6 天前，活跃）
- **状态**：活跃
- **能力点**：A4 A10 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：The AI-native engine for teams and their agents. Multi-harness, multi-agent, self-hosted.
- **核心能力特点**：能力拆解：A10 多代理编排：多 harness 多 Agent 团队引擎：一个 harness 干活、另一个按验收标准评审，不通过则带理由退回；按步骤选 harness 与模型、长任务上自有云 runner、插件评审/授权/撤销与审计日志，自托管桌面端，人最终签收。 / A4 权限与审批门控｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Electron 桌面、可自托管（✅实测（GitHub topics））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 24. claude-squad

- **仓库**：https://github.com/smtg-ai/claude-squad ｜ **许可**：AGPL-3.0 ｜ **星标**：⭐ 9.0k
- **最近更新**：2026-11-13（36 天前）
- **状态**：活跃
- **能力点**：A2 A6 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Manage multiple AI terminal agents like Claude Code, Codex, OpenCode, and Amp.
- **核心能力特点**：能力拆解：A2 子代理并行：多终端 Agent 并行管理器：为每个任务分配独立 git 工作区与终端会话，后台跑编码 Agent，改动先审后合并、可检出再推送。 / A6 会话持久化与断点续跑｜吸收路径：🅰
- **开发环境**：go modules ｜ **版本要求**：Go ≥1.23.0（✅实测（仓库 go.mod））
- **运行环境 · 系统平台**：Linux、命令行工具（✅实测（CI 矩阵） + ✅实测（GitHub topics））
- **运行环境 · 依赖项**：`github.com/atotto/clipboard`、`github.com/charmbracelet/bubbles`、`github.com/charmbracelet/bubbletea`、`github.com/charmbracelet/lipgloss`、`github.com/creack/pty`、`github.com/mattn/go-runewidth`、`github.com/muesli/ansi`、`github.com/muesli/reflow`、`github.com/muesli/termenv`、`github.com/spf13/cobra`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：brew install claude-squad ｜ For Codex（https://github.com/openai/codex）: Set your API key with export OPENAI_API_KEY=<your_key>；需配置 API Key/环境变量；README 佐证：brew install claude-squad ｜ For Codex（https://github.com/openai/codex）: Set your API key with export OPENAI_API_KEY=<your_key>（✅README + 📘文档）

### 25. FinRobot

- **仓库**：https://github.com/AI4Finance-Foundation/FinRobot ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 8.6k
- **最近更新**：2026-12-08（11 天前，活跃）
- **状态**：活跃
- **能力点**：A10 D5 F7 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：FinRobot: An Open-Source AI Agent Platform for Financial Applications using Large Language Models
- **核心能力特点**：能力拆解：A10 多代理编排：金融决策智能代理框架：把基础模型与金融工具、量化模型和确定性计算组合，用多代理编排产出可核验的研究与估值报告。 / F7 对话式数据探索 / D5 引用溯源/防幻觉｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 26. jiuwenswarm

- **仓库**：https://github.com/openJiuwen-ai/jiuwenswarm ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 7.9k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：A10 F12 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：JiuwenSwarm is an intelligent AI Agent built on openJiuwen. It extends the powerful capabilities of large language models directly to your fingertips through various communication apps you use daily.
- **核心能力特点**：能力拆解：A10 多代理编排：多 Agent 协作系统：Leader 分解任务并动态组队、跨进程跨机分布式部署；Swarmflow 脚本定义多阶段工作流并支持人工介入、团队 token 预算、渐进工具暴露；Skill 检测错误信号自动进化并经 Skills Hub 搜索安装共享。 / F12 技能包/插件生态｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 27. AgentTeams

- **仓库**：https://github.com/agentscope-ai/AgentTeams ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 6.3k
- **最近更新**：2026-12-17（2 天前，活跃）
- **状态**：活跃
- **能力点**：A4 A10 B4 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：An open-source Collaborative Multi-Agent OS for transparent, human-in-the-loop task coordination via Matrix rooms.
- **核心能力特点**：能力拆解：A10 多代理编排：开源协作式多 Agent 运行时平台：Manager-Workers 架构，Matrix 房间内多运行时（OpenClaw/QwenPaw/Hermes/DSH）协作，MinIO 共享文件系统降 Token，Higress 网关管凭证。 / A4 权限与审批门控 / B4 桌面 GUI 操作｜吸收路径：🅰
- **开发环境**：go modules ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 28. agent-of-empires

- **仓库**：https://github.com/agent-of-empires/agent-of-empires ｜ **许可**：MIT ｜ **星标**：⭐ 5.5k
- **最近更新**：2026-12-13（6 天前，活跃）
- **状态**：活跃
- **能力点**：A1 A10 A12 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Manage multiple Claude Code, OpenCode agents from either TUI or Web for easy access on mobile. Also supports Mistral Vibe, Codex CLI, Gemini CLI, Pi.dev, Copilot CLI, Factory Droid Coding.
- **核心能力特点**：能力拆解：A10 多代理编排：多编码代理编排器：在持久会话中统一运行 Claude Code、Codex、Gemini CLI 等，可从终端或网页管理并适配移动端。 / A1 工具调用循环 / A12 观测与追踪｜吸收路径：🅱
- **开发环境**：cargo（Rust 工具链） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：命令行工具（✅实测（GitHub topics））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 29. sphere-sdk

- **仓库**：https://github.com/unicity-sphere/sphere-sdk ｜ **许可**：MIT ｜ **星标**：⭐ 5.4k
- **最近更新**：2026-11-13（36 天前）
- **状态**：活跃
- **能力点**：A10 B12 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：The SDK for autonomous economic agents. Give an agent an identity, a wallet, and the ability to find, negotiate with, and settle with other agents - peer-to-peer, with perfect privacy and ultra-fast finality
- **核心能力特点**：能力拆解：A10 多代理编排：自治代理经济 SDK：给 Agent 分配身份、钱包与多地址，支持签名意图市场、托管式支付请求与群组消息，走点对点结算与即时确认。 / B12 托管工具集成平台（SaaS 工具即插即用）｜吸收路径：🅰
- **开发环境**：Node.js + npm/pnpm（npm 包 @unicitylabs/sphere-sdk） ｜ **版本要求**：Node.js >=22.0.0；依赖约束 Node.js>=22（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：Linux、浏览器/Web（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`@noble/ciphers@^2.2.0`、`@noble/curves@^2.0.1`、`@noble/hashes@^2.0.1`、`@unicitylabs/nostr-js-sdk@^0.6.1`、`@unicitylabs/state-transition-sdk@3.0.1`、`bip39@^3.1.0`、`buffer@^6.0.3`、`canonicalize@^3.0.0`、`crypto-js@^4.2.0`、`@eslint/js`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 aggregator、bft-aggregator-genesis-gen、bft-root、mongodb、redis）；README 佐证：npm install @unicitylabs/sphere-sdk        # browser ｜ npm install @unicitylabs/sphere-sdk ws     # Node.js: ws is required, see "Node.js Providers"；需配置 API Key/环境变量；README 佐证：npm install @unicitylabs/sphere-sdk        # browser ｜ npm install @unicitylabs/sphere-sdk ws     # Node.js: ws is required, see "Node.js Providers"（✅README + ✅实测（仓库 compose 文件） + 📘文档）

### 30. AgentVerse

- **仓库**：https://github.com/OpenBMB/AgentVerse ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 5.2k
- **最近更新**：2024-09-09（831 天前，停更风险）
- **状态**：停更831天
- **能力点**：A10 G6 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：🤖 AgentVerse 🪐 is designed to facilitate the deployment of multiple LLM-based agents in various applications, which primarily provides two frameworks: task-solving and simulation
- **核心能力特点**：能力拆解：A10 多代理编排：多 LLM Agent 部署框架：提供任务求解与仿真两套框架，前者把多 Agent 组装为自动系统协作完成任务，后者自定义环境观察多 Agent 行为，ICLR 2024 论文支撑。 / G6 社会仿真/生成式智能体（⚠️ 2024-09 后停更）｜吸收路径：🅰
- **开发环境**：Node.js + npm / pnpm ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 31. ag2

- **仓库**：https://github.com/ag2ai/ag2 ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 5.1k（较 11-20 +13）
- **最近更新**：2026-11-24（25 天前，活跃）
- **状态**：活跃
- **能力点**：A10 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：AG2 (formerly AutoGen): The Open-Source AgentOS.Join us at: https://discord.gg/sNGSwQME3x
- **核心能力特点**：能力拆解：A10 同上社区版｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：>=3.11；依赖约束 ttl_sweep_interval=0（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：macOS、Linux、Windows、CUDA/ROCm（✅实测（CI 工作流） + ✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`license-files`、`authors`、`keywords`、`classifiers`、`pydantic`、`anyio`、`pyyaml`、`anyio`、`fast-depends`、`httpx`、`pydantic`、`pyyaml`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：This repository (pip install ag2) no longer ships the autogen import name or the classic agent classes. ｜ Setup your API keys（#setup-your-api-keys）；PyPI 官方包 ag2 1.3.4（pip/uv 安装）；需配置 API Key/环境变量；README 佐证：This repository (pip install ag2) no longer ships the autogen import name or the classic agent classes. ｜ Setup your API keys（#setup-your-api-keys）（✅README + ✅实测（PyPI） + 📘文档）

### 32. agency-swarm

- **仓库**：https://github.com/VRSEN/agency-swarm ｜ **许可**：MIT ｜ **星标**：⭐ 4.7k
- **最近更新**：2026-12-16（3 天前，活跃）
- **状态**：活跃
- **能力点**：A1 A10 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Reliable Multi-Agent Orchestration Framework
- **核心能力特点**：能力拆解：A10 多代理编排：多代理框架：基于 OpenAI Agents SDK 扩展，用组织化角色、工具与协作关系搭建代理团队。 / A1 工具调用循环｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 33. maestro

- **仓库**：https://github.com/Doriandarko/maestro ｜ **许可**：未检出 ｜ **星标**：⭐ 4.4k
- **最近更新**：2024-07-01（901 天前，停更风险）
- **状态**：停更901天
- **能力点**：A2 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：A framework for Claude Opus to intelligently orchestrate subagents.
- **核心能力特点**：能力拆解：A2 子代理并行：面向 Claude Opus 的子智能体智能编排框架（⚠️ 2024-07 后停更）｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：`anthropic`、`rich`、`tavily-python`、`ollama`、`groq`、`openai`、`Flask`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：Set environment variables for API keys for the services you are using ｜ os.environ["OPENAI_API_KEY"] = "YOUR KEY"；需配置 API Key/环境变量；README 佐证：Set environment variables for API keys for the services you are using ｜ os.environ["OPENAI_API_KEY"] = "YOUR KEY"（✅README + 📘文档）

### 34. agentUniverse

- **仓库**：https://github.com/agentuniverse-ai/agentUniverse ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 2.4k（较 11-20 +2）
- **最近更新**：2026-10-25（55 天前）
- **状态**：改名→agentuniverse-ai/agentUniverse（原 alipay/agentUniverse）
- **能力点**：A10 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：agentUniverse is a LLM multi-agent framework that allows developers to easily build multi-agent applications.
- **核心能力特点**：能力拆解：A10｜吸收路径：🅰🇨🇳
- **开发环境**：pip / uv / conda（PyPI 包 `agentuniverse`） ｜ **版本要求**：<4.0,>=3.10（✅实测（PyPI requires_python））
- **运行环境 · 系统平台**：Linux（✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：`agentuniverse`、`jieba`、`pydantic`、`langchain`、`EbookLib`、`Jinja2`、`SQLAlchemy`、`anthropic`、`beautifulsoup4`、`cffi`、`chromadb`、`dashscope`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 docker.io/library/centos:centos8.4.2105）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：Setup the visual agentic workflow platform（#Set-up-the-visual-agentic-workflow-platform） ｜ pip install agentUniverse；PyPI 官方包 agentuniverse 0.0.19.1（pip/uv 安装）；README 佐证：Setup the visual agentic workflow platform（#Set-up-the-visual-agentic-workflow-platform） ｜ pip install agentUniverse（✅README + ✅实测（Dockerfile） + ✅实测（PyPI） + ✅实测（仓库 Dockerfile））

### 35. loushang

- **仓库**：https://github.com/zhnt/loushang ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 2.1k
- **最近更新**：2026-11-27（22 天前，活跃）
- **状态**：活跃
- **能力点**：A2 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：AI-native agent harness for coding workflows by python: multi-model LLM orchestration, stateful sessions, tool governance, traceable delivery, and provider routing for GPT, Claude, DeepSeek, Qwen, K
- **核心能力特点**：能力拆解：A2 子代理并行：AI-native 的编码 Agent harness（Python，多 Agent 协作）｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.11（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：macOS、Linux、Windows（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`license-files`、`anthropic`、`authlib`、`cryptography`、`and platform_machine`、`,`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：Before your first online prompt, configure the selected provider's credential; Getting Started（./docs/en/getting-started/#configure-a-provider-credential） covers API key variables and OAuth routes. ｜ uv venv .venv；需配置 API Key/环境变量；README 佐证：Before your first online prompt, configure the selected provider's credential; Getting Started（./docs/en/getting-started/#configure-a-provider-credential） covers API key variables and OAuth routes. ｜ uv pip install -e ".[dev]"（✅README + 📘文档）

### 36. cli-agent-orchestrator

- **仓库**：https://github.com/awslabs/cli-agent-orchestrator ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 1.7k
- **最近更新**：2026-11-28（21 天前，活跃）
- **状态**：活跃
- **能力点**：A2 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Multi-agent orchestration for AI coding CLIs — Claude Code, Kiro, Codex, and more, coordinated in isolated tmux sessions
- **核心能力特点**：能力拆解：A2 子代理并行：面向 AI 编码 CLI 的多 Agent 编排（Claude Code / Codex 等统一调度）｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.11–3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Kubernetes（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`@github/copilot`（✅实测（仓库 package.json dependencies））
- **运行环境 · 部署要求**：README 佐证：Python 3.11 or later ｜ Memory（docs/memory.md） and self-learning（docs/self-learning.md）:；README 佐证：Python 3.11 or later ｜ Memory（docs/memory.md） and self-learning（docs/self-learning.md）:（✅README）

### 37. pi-subagents

- **仓库**：https://github.com/tintinweb/pi-subagents ｜ **许可**：MIT ｜ **星标**：⭐ 1.5k
- **最近更新**：2026-11-28（21 天前，活跃）
- **状态**：活跃
- **能力点**：A2 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Claude Code like Sub-Agents & Workflow Orchestration for Pi — parallel execution, live widget, fleet view, custom agent types, mid-run steering, claude compatible dynamic workflows and more ...
- **核心能力特点**：能力拆解：A2 子代理并行：Claude Code 式子代理与工作流编排（并行执行 + 实时看进度）｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`ajv@^8.20.0`、`croner@^10.0.1`、`nanoid@^5.1.16`、`@biomejs/biome`、`@earendil-works/pi-ai`、`@earendil-works/pi-coding-agent`、`@earendil-works/pi-tui`、`@sinclair/typebox`、`@types/node`、`@vitest/coverage-istanbul`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：**Persistent agent memory** — three scopes (project, local, user) with automatic read-only fallback for agents without write tools ｜ memory | — | Persistent agent memory scope: project, local, or user. Auto-detects read-only agents |；README 佐证：**Persistent agent memory** — three scopes (project, local, user) with automatic read-only fallback for agents without write tools ｜ memory | — | Persistent agent memory scope: project, local, or user. Auto-detects read-only agents |（✅README）

### 38. AgenticX

- **仓库**：https://github.com/DemonDamon/AgenticX ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 1.2k
- **最近更新**：2026-11-28（21 天前，活跃）
- **状态**：活跃
- **能力点**：A2 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：AgenticX is a unified, production-ready multi-agent platform — Python SDK + CLI (agx) + Studio server + Machi desktop app. Features Meta-Agent orchestration, 15+ LLM providers, MCP Hub, hierarchical m
- **核心能力特点**：能力拆解：A2 子代理并行：统一的生产级多 Agent 平台｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.10（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：`authors`、`license-files`、`classifiers`、`keywords`、`pydantic`、`typing-extensions`、`loguru`、`rich`、`click`、`PyYAML`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 attu、chroma、chroma_data、default、elasticsearch）（✅实测（仓库 compose 文件））

### 39. AWorld

- **仓库**：https://github.com/inclusionAI/AWorld ｜ **许可**：MIT ｜ **星标**：⭐ 1.2k（较 11-20 +2）
- **最近更新**：2026-11-24（25 天前，活跃）
- **状态**：活跃
- **能力点**：A10 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Search, understand, reproduce, and improve an idea with ease
- **核心能力特点**：能力拆解：A10 运行时｜吸收路径：🅰🇨🇳
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.10–3.11；依赖约束 python=3.11（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：`aiohttp`、`croniter`、`dataclasses-json`、`dingtalk-stream`、`loguru`、`mcp`、`openai`、`pydantic`（✅实测（PyPI requires_dist））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 ${BASE_IMAGE}、python:3.11-slim）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：conda create -n aworld_env python=3.11 -y && conda activate aworld_env ｜ pip install -e . && cd aworld-cli && pip install -e .；PyPI 官方包 aworld 0.3.2（pip/uv 安装）；README 佐证：conda create -n aworld_env python=3.11 -y && conda activate aworld_env ｜ pip install -e . && cd aworld-cli && pip install -e .（✅README + ✅实测（Dockerfile） + ✅实测（PyPI） + ✅实测（仓库 Dockerfile））

### 40. claude-code-subagents

- **仓库**：https://github.com/0xfurai/claude-code-subagents ｜ **许可**：MIT ｜ **星标**：⭐ 1.0k
- **最近更新**：2026-11-07（42 天前）
- **状态**：活跃
- **能力点**：A2 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：A comprehensive collection of 100+ production-ready development subagents for Claude Code
- **核心能力特点**：能力拆解：A2 子代理并行：Claude Code 生产级子代理合集（可直接抄的分工模式）｜吸收路径：🅳读源码
- **开发环境**：（仓库无语言元数据，以官方仓库声明为准） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：macOS、Android、iOS、Kubernetes（📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：**rust-expert（agents/rust-expert.md）** - Rust development with memory safety, ownership patterns, and systems programming ｜ **c-expert（agents/c-expert.md）** - C programming with memory management, system calls, and performance optimization；README 佐证：**rust-expert（agents/rust-expert.md）** - Rust development with memory safety, ownership patterns, and systems programming ｜ **c-expert（agents/c-expert.md）** - C programming with memory management, system calls, and performance optimization（✅README）

### 41. agent-framework-go

- **仓库**：https://github.com/microsoft/agent-framework-go ｜ **许可**：MIT ｜ **星标**：⭐ 707
- **最近更新**：2026-11-27（22 天前，活跃）
- **状态**：活跃
- **能力点**：A2 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：A framework for building, orchestrating and deploying AI agents and multi-agent workflows with support for Go.
- **核心能力特点**：能力拆解：A2 子代理并行：微软的 Go 版 Agent 框架（编排与部署一体）｜吸收路径：🅳读源码
- **开发环境**：go modules ｜ **版本要求**：Go ≥1.26.0（✅实测（go.mod））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`github.com/Azure/azure-sdk-for-go/sdk/azcore`、`github.com/Azure/azure-sdk-for-go/sdk/azidentity`、`github.com/Azure/azure-sdk-for-go/sdk/data/azcosmos`、`github.com/a2aproject/a2a-go/v2`、`github.com/ag-ui-protocol/ag-ui/sdks/community/go`（✅实测（go.mod require））
- **运行环境 · 部署要求**：README 佐证：**Text Search (RAG)**: Retrieve and cite external knowledge automatically before agent runs or through an on-demand search tool, with optional session-backed recent-message memory. ｜ **Chat History Memory**: Store conversations in a vector store and retrieve scoped memories automatically or through an on-demand tool.；Go module v0.3.1（go install）；需配置 API Key/环境变量；README 佐证：**Text Search (RAG)**: Retrieve and cite external knowledge automatically before agent runs or through an on-demand search tool, with optional session-backed recent-message memory. ｜ **Chat History Memory**: Store conversations in a vector store and retrieve scoped memories automatically or through an on-demand tool.（✅README + ✅实测（Go proxy） + 📘文档）

### 42. agentos

- **仓库**：https://github.com/framerslab/agentos ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 698
- **最近更新**：2026-12-17（2 天前，活跃）
- **状态**：活跃
- **能力点**：A4 A8 A10 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Open-source TypeScript AI agent framework. Agents with long-term cognitive memory, multi-agent orchestration, runtime tool forging, RAG, guardrails and voice, across 14 LLM providers through one API.
- **核心能力特点**：能力拆解：A10 多代理编排：开源 TypeScript Agent 运行时：跨会话持久记忆与人格自适应、多 Agent 团队编排、运行时工具锻造，默认开启反迎合护栏以对抗错误前提附和。 / A8 长期记忆 / A4 权限与审批门控｜吸收路径：🅰
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 43. maestro-orchestrate

- **仓库**：https://github.com/josstei/maestro-orchestrate ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 492
- **最近更新**：2026-11-02（47 天前）
- **状态**：活跃
- **能力点**：A2 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Multi-agent orchestration platform for Gemini CLI, Claude Code, Codex, and Qwen Code — 39 specialists, parallel subagents, persistent sessions, and built-in code review, debugging, security, SEO, acce
- **核心能力特点**：能力拆解：A2 子代理并行：面向 Gemini CLI / Claude Code / Codex / Qwen Code 的多 Agent 编排平台｜吸收路径：🅱
- **开发环境**：Node.js + npm/pnpm（npm 包 @josstei/maestro） ｜ **版本要求**：Node.js >=20（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`c8`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：Node.js 20+ for the MCP server and helper scripts ｜ EXAMPLES.md（EXAMPLES.md） for copyable usage scenarios across all runtimes；README 佐证：Node.js 20+ for the MCP server and helper scripts ｜ EXAMPLES.md（EXAMPLES.md） for copyable usage scenarios across all runtimes（✅README）

### 44. KnowWork

- **仓库**：https://github.com/knowflow-ai/KnowWork ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 252
- **最近更新**：2026-12-14（5 天前，活跃）
- **状态**：活跃
- **能力点**：A4 A10 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：基于 DeepSeek Harness 的企业级私有化 Agent 平台
- **核心能力特点**：能力拆解：A10/A4 企业级私有化 Agent 平台：SOP、权限、RSI（基于 DeepSeek Harness）｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 45. pi-herdsman

- **仓库**：https://github.com/boadij/pi-herdsman ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 243
- **最近更新**：2026-11-28（21 天前，活跃）
- **状态**：活跃
- **能力点**：A2 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Asynchronous Pi subagents and agent fleet orchestration for parallel coding agents with nested delegation, background work, and supervision in herdr.
- **核心能力特点**：能力拆解：A2 子代理并行：异步 Pi 子代理与 Agent 集群编排（并行跑编码 Agent）｜吸收路径：🅱
- **开发环境**：Node.js + npm/pnpm（npm 包 pi-herdsman） ｜ **版本要求**：Node.js >=22.19.0（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：Linux、Windows、macOS、容器化（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`proper-lockfile@4.1.2`、`@earendil-works/pi-ai`、`@earendil-works/pi-coding-agent`、`@earendil-works/pi-tui`、`@modelcontextprotocol/sdk`、`@types/node`、`@types/proper-lockfile`、`esbuild`、`oxfmt`、`oxlint`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 herdsman、herdsman-home、herdsman-ssh）；README 佐证：Linux/macOS:** ｜ Windows (PowerShell):**；README 佐证：Windows (PowerShell):** ｜ Container deployment（docs/guides/container-deployment.md） for Docker Compose.（✅README + ✅实测（仓库 compose 文件））

### 46. swarms-rs

- **仓库**：https://github.com/The-Swarm-Corporation/swarms-rs ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 200
- **最近更新**：2026-11-24（25 天前，活跃）
- **状态**：活跃
- **能力点**：A2 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：The Enterprise-Grade Production-Ready Multi-Agent Orchestration Framework in Rust
- **核心能力特点**：能力拆解：A2 子代理并行：Rust 实现的企业级多 Agent 编排（生产可用取向）｜吸收路径：🅳读源码
- **开发环境**：cargo（crates.io 包 `swarms-rs`） ｜ **版本要求**：Rust ≥1.88（MSRV）（✅实测（仓库 Cargo.toml rust-version））
- **运行环境 · 系统平台**：Linux、ARM（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 rust:1.99-slim-trixie）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）（✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 47. claude-swarm

- **仓库**：https://github.com/cj-vana/claude-swarm ｜ **许可**：MIT ｜ **星标**：⭐ 117
- **最近更新**：2026-02-11（311 天前，停更风险）
- **状态**：停更311天
- **能力点**：A2 B1 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：MCP server for orchestrating parallel Claude Code worker swarms with protocol-based behavioral governance, persistent state, and real-time monitoring dashboard
- **核心能力特点**：能力拆解：A2 子代理并行：以 MCP 服务端编排并行 Claude Code worker 集群（协议化行为）/ B1 MCP 服务端开发｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux、Windows、macOS（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`@modelcontextprotocol/sdk@^1.0.0`、`express@^5.2.1`、`zod@^3.23.8`、`@types/express`、`@types/node`、`@vitest/coverage-v8`、`typescript`、`vitest`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：**Platform Detection** - GitHub, GitLab, Gitea, Bitbucket, Azure DevOps support ｜ Node.js 18+；README 佐证：**Platform Detection** - GitHub, GitLab, Gitea, Bitbucket, Azure DevOps support ｜ tmux (brew install tmux on macOS)（✅README）

### 48. Octopus (AIDotNet)

- **仓库**：https://github.com/AIDotNet/Octopus ｜ **许可**：未声明 ｜ **星标**：⭐ 103
- **最近更新**：2026-11-28（21 天前，活跃）
- **状态**：活跃
- **能力点**：A10 B11 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Cross-Platform Terminal & AI Coding Agent Workbench Organize terminals, 60+ AI coding agents, files, Git worktrees, SSH tunnels, and remote devices by project — compiled natively with NativeAOT and protected with end-to-end encryption.
- **核心能力特点**：能力拆解：A10 多代理编排：跨平台终端与 AI 编码 Agent 工作台（统一收纳 60+ AI 编码 Agent、终端、Git worktree、SSH 隧道与远程设备，支持手机远程接管桌面端 Agent） / B11 终端/文件工具集（⚠️ 仓库未声明许可，商用需先确认）｜吸收路径：🅱
- **开发环境**：.NET SDK ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：macOS、Linux、Windows、Android、iOS、浏览器/Web（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 ${DOTNET_SDK_IMAGE}、${RUNTIME_BASE_IMAGE}）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：Cross-Platform Terminal & AI Coding Agent Workbench** ｜ **Native Performance** | Built on .NET 10, Avalonia 12, and NativeAOT across macOS, Windows, and Linux — fast startup, low memory usage, no browser runtime. |；README 佐证：Cross-Platform Terminal & AI Coding Agent Workbench** ｜ **Native Performance** | Built on .NET 10, Avalonia 12, and NativeAOT across macOS, Windows, and Linux — fast startup, low memory usage, no browser runtime. |（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 49. dsh-Visual-Workflow

- **仓库**：https://github.com/GZX2211/dsh-Visual-Workflow ｜ **许可**：MIT ｜ **星标**：⭐ 86
- **最近更新**：2026-11-18（31 天前）
- **状态**：活跃
- **能力点**：A8 A10 F2 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：可视化 Agent 编排平台｜基于 DeepSeek Harness，支持 Workflow、Multi-Agent、元编排、MCP 与 Human-in-the-loop｜Visual AI Agent orchestration platform for workflows, multi-agent teams, MCP and human-in-the-loop
- **核心能力特点**：能力拆解：A10 多代理编排：基于 DeepSeek Harness 的可视化 Agent 编排平台：固定 Workflow/可视化设计/Agent 元编排/人类在环/组织记忆同台，运行中实时纠偏且画布与编排一致。 / F2 工作流自动化引擎 / A8 长期记忆｜吸收路径：🅰
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

<a id="grp-prompt"></a>
## 提示自动优化（20 项）

> 把提示词当可优化对象的一类：自动提示优化、反思式进化优化与任务感知的提示工程。对应《能力索引》**能力编号 A11 提示自动优化**。**选型要点**：已有稳定提示词再接优化器（prompt-optimizer / GEPA / DSPy）；多目标任务用带打分器的（promptomatix）；微软生态看 PromptWizard。

### 1. prompt-optimizer

- **仓库**：https://github.com/linshenkx/prompt-optimizer ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 42.7k
- **最近更新**：2026-11-27（22 天前，活跃）
- **状态**：活跃
- **能力点**：A11 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：An AI prompt optimizer for writing better prompts and getting better AI results.
- **核心能力特点**：能力拆解：A11 提示自动优化：可视化提示词工作台（多轮自动优化 + 评分对照，4.3 万⭐）｜吸收路径：🅰
- **开发环境**：Node.js + npm/pnpm（npm 包 prompt-optimizer） ｜ **版本要求**：Node.js ^24.22.1（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：macOS、Linux、Windows、浏览器/Web、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`mkdocs`、`mkdocs-material`、`mkdocs-static-i18n`、`mkdocs-glightbox`、`pymdown-extensions`、`mike`、`mkdocs-mermaid2-plugin`、`@playwright/test`、`concurrently`、`cross-env`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 prompt-optimizer）；README 佐证：📱 **Multi-platform Support**: Available as web application, desktop application, Chrome extension, and Docker deployment ｜ 💬 **Multi-turn Conversation Testing**: Simulate real conversation scenarios to test prompt performance in multi-turn interactions；需配置 API Key/环境变量；README 佐证：📱 **Multi-platform Support**: Available as web application, desktop application, Chrome extension, and Docker deployment ｜ 💬 **Multi-turn Conversation Testing**: Simulate real conversation scenarios to test prompt performance in multi-turn interactions（✅README + ✅实测（仓库 compose 文件） + 📘文档）

### 2. DSPy

- **仓库**：https://github.com/stanfordnlp/dspy ｜ **许可**：MIT ｜ **星标**：⭐ 39.2k（较 11-20 +96）
- **最近更新**：2026-11-25（24 天前，活跃）
- **状态**：专项来源 RAG
- **能力点**：A11 J1 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：声明式"编程而非提示"：Signature/Module + 优化器自动编译提示与权重
- **核心能力特点**：把 RAG 质量当成可优化目标；配合自有评测集收益明显；能力拆解：A11提示优化/J1｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.10, <3.16（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`authors`、`license`、`classifiers`、`regex`、`orjson`、`tqdm`、`requests`、`certifi`、`pydantic`、`pyyaml`、`cachetools`、`certifi`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 ghcr.io/pypa/gh-action-pypi-publish@sha256:411241df99067c98b6d08fd8e26d14e86740a22460599c2af571e6dc26e27ffc）；README 佐证：pip install dspy ｜ pip install git+https://github.com/stanfordnlp/dspy.git；PyPI 官方包 dspy 3.5.0（pip/uv 安装）；README 佐证：pip install dspy ｜ pip install git+https://github.com/stanfordnlp/dspy.git（✅README + ✅实测（PyPI） + ✅实测（仓库 Dockerfile））

### 3. SkillOpt

- **仓库**：https://github.com/microsoft/SkillOpt ｜ **许可**：MIT ｜ **星标**：⭐ 19.9k
- **最近更新**：2026-12-13（6 天前，活跃）
- **状态**：活跃
- **能力点**：A11 F12 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：SkillOpt is a text-space optimizer that trains reusable natural-language skills for frozen LLM agents through trajectory-driven edits, validation-gated updates, and deployable best_skill.md artifacts.
- **核心能力特点**：能力拆解：A11 提示自动优化：微软提出的技能文档文本空间优化器（NeurIPS Spotlight 论文）：冻结目标模型，由优化器模型把打分后的 rollout 转成对 skill 文档的有界增删改，仅当留出验证分严格提升才接受，产出 best_skill.md，推理时零额外调用 / F12 技能包/插件生态｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.10（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`license`、`authors`、`keywords`、`classifiers`、`openai`、`pyyaml`、`numpy`、`openpyxl`、`azure-identity`、`azure-core`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：Train agent skills like you train neural networks — with epochs, (mini-)batchsize, learning rates, and validation gates — but without touching model weights.* ｜ pip install -e ".[webui]"；浏览器端使用；README 佐证：Train agent skills like you train neural networks — with epochs, (mini-)batchsize, learning rates, and validation gates — but without touching model weights.* ｜ pip install -e ".[webui]"（✅README + 📘文档）

### 4. gpt-prompt-engineer

- **仓库**：https://github.com/mshumer/gpt-prompt-engineer ｜ **许可**：MIT ｜ **星标**：⭐ 9.7k
- **最近更新**：2025-10-16（429 天前，停更风险）
- **状态**：停更429天
- **能力点**：A11 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：A11 提示自动优化：Jupyter Notebook 形式的提示词自动生成与评测工具：输入任务描述和测试用例，用 GPT 或 Claude 批量生成候选提示并逐一测试，按 ELO 等级分排序；含分类任务版与 Opus→Haiku 蒸馏版（⚠️ 2025-10 后停更）
- **核心能力特点**：能力拆解：A11 提示自动优化：Jupyter Notebook 形式的提示词自动生成与评测工具：输入任务描述和测试用例，用 GPT 或 Claude 批量生成候选提示并逐一测试，按 ELO 等级分排序；含分类任务版与 Opus→Haiku 蒸馏版（⚠️ 2025-10 后停更）｜吸收路径：🅳读源码
- **开发环境**：Jupyter / Python 内核 ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：2. Add your OpenAI API key to the line openai.api_key = "ADD YOUR KEY HERE". If you're using the Claude 3 version, add your Anthropic API key to the line ANTHROPIC_API_KEY = "ADD YOUR KEY HERE". ｜ 'prompt': 'Promoting a new online platform for learning languages',；需配置 API Key/环境变量；README 佐证：2. Add your OpenAI API key to the line openai.api_key = "ADD YOUR KEY HERE". If you're using the Claude 3 version, add your Anthropic API key to the line ANTHROPIC_API_KEY = "ADD YOUR KEY HERE". ｜ 'prompt': 'Promoting a new online platform for learning languages',（✅README + 📘文档）

### 5. GEPA

- **仓库**：https://github.com/gepa-ai/gepa ｜ **许可**：MIT ｜ **星标**：⭐ 7.6k
- **最近更新**：2026-11-21（28 天前，活跃）
- **状态**：活跃
- **能力点**：A11 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Optimize prompts, code, and more with AI-powered Reflective Optimization
- **核心能力特点**：能力拆解：A11 提示自动优化：反思式进化优化器（GEPA，提示词/代码通用）｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.10, <3.16（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`authors`、`license`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：pip install gepa ｜ pip install git+https://github.com/gepa-ai/gepa.git；PyPI 官方包 gepa 0.1.4（pip/uv 安装）；README 佐证：pip install gepa ｜ pip install git+https://github.com/gepa-ai/gepa.git（✅README + ✅实测（PyPI））

### 6. hermes-agent-self-evolution

- **仓库**：https://github.com/NousResearch/hermes-agent-self-evolution ｜ **许可**：未检出 ｜ **星标**：⭐ 5.8k
- **最近更新**：2026-06-17（185 天前，停更风险）
- **状态**：停更185天
- **能力点**：A11 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：⚒ Evolutionary self-improvement for Hermes Agent — optimize skills, prompts, and code using DSPy + GEPA
- **核心能力特点**：能力拆解：A11 提示自动优化：Agent 的进化式自改进（优化技能与提示）｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.10（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：`license`、`authors`、`keywords`、`dspy`、`openai`、`pyyaml`、`click`、`rich`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：No GPU training required.** Everything operates via API calls — mutating text, evaluating results, and selecting the best variants. ~$2-10 per optimization run. ｜ pip install -e ".[dev]"；README 佐证：No GPU training required.** Everything operates via API calls — mutating text, evaluating results, and selecting the best variants. ~$2-10 per optimization run. ｜ pip install -e ".[dev]"（✅README）

### 7. Kiln

- **仓库**：https://github.com/Kiln-AI/Kiln ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 5.3k
- **最近更新**：2026-11-27（22 天前，活跃）
- **状态**：活跃
- **能力点**：A11 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Build, Evaluate, and Optimize AI Systems. Includes evals, RAG, agents, fine-tuning, synthetic data generation, dataset management, MCP, and more.
- **核心能力特点**：能力拆解：A11 提示自动优化：构建 / 评估 / 优化 AI 系统的闭环工具（含提示优化与评测）｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.13（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Windows、macOS（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`pillow>`、`pystray>`、`jeepney>`、`pyinstaller`、`scipy>`、`pygit2>`、`sentry-sdk>`（✅实测（仓库 pyproject.toml））
- **运行环境 · 部署要求**：README 佐证：🖥️ **Intuitive app**（https://kiln.tech/download） - Easy-to-use apps for Mac, Windows, and Linux. One-click install. ｜ Download Kiln Desktop for macOS, Windows, or Linux, then follow the 5-minute quickstart（https://docs.kiln.tech/getting-started/quickstart） to run your first task.；README 佐证：🖥️ **Intuitive app**（https://kiln.tech/download） - Easy-to-use apps for Mac, Windows, and Linux. One-click install. ｜ Download Kiln Desktop for macOS, Windows, or Linux, then follow the 5-minute quickstart（https://docs.kiln.tech/getting-started/quickstart） to run your first task.（✅README）

### 8. Promptify

- **仓库**：https://github.com/promptslab/Promptify ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 4.6k
- **最近更新**：2026-03-27（267 天前，停更风险）
- **状态**：停更267天
- **能力点**：A11 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Prompt Engineering | Prompt Versioning | Use GPT or other prompt based models to get structured output. Join our discord for Prompt-Engineering, LLMs and other latest research
- **核心能力特点**：能力拆解：A11 提示自动优化：提示工程与提示版本管理平台｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python >=3.9（✅实测（仓库 pyproject.toml requires-python））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`async`、`dotenv`、`mongoose`、`uuid`（✅实测（仓库 package.json dependencies））
- **运行环境 · 部署要求**：README 佐证：Requires Python 3.9+. ｜ pip install promptify；README 佐证：Requires Python 3.9+. ｜ pip install promptify（✅README）

### 9. tree-of-thoughts

- **仓库**：https://github.com/kyegomez/tree-of-thoughts ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 4.6k
- **最近更新**：2026-09-29（81 天前）
- **状态**：活跃
- **能力点**：A10 A11 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Plug in and Play Implementation of Tree of Thoughts: Deliberate Problem Solving with Large Language Models that Elevates Model Reasoning by atleast 70%
- **核心能力特点**：能力拆解：A11 提示自动优化：树搜索式推理框架：模型逐层提出多条候选思路并打分，剪枝回溯走广度或深度搜索，每次输出按 Pydantic 结构校验，可作推理增强层。 / A10 多代理编排｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`swarms`、`pydantic`、`loguru`、`python-dotenv`、`swarm-models`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：Add your API key to a .env file in your working directory. Swarms loads it on import. ｜ OPENAI_API_KEY="your_openai_api_key"；需配置 API Key/环境变量；README 佐证：Add your API key to a .env file in your working directory. Swarms loads it on import. ｜ OPENAI_API_KEY="your_openai_api_key"（✅README + 📘文档）

### 10. AdalFlow

- **仓库**：https://github.com/SylphAI-Inc/AdalFlow ｜ **许可**：MIT ｜ **星标**：⭐ 4.2k
- **最近更新**：2026-11-01（48 天前）
- **状态**：活跃
- **能力点**：A1 A11 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：AdalFlow: The library to build & auto-optimize LLM applications.
- **核心能力特点**：能力拆解：A11 提示自动优化：PyTorch 风格 LLM 应用框架：把提示词当可训练参数做自动微分式优化，覆盖零样本与少样本，并提供 Agent、RAG 组件与统一 Runner。 / A1 工具调用循环｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.9–3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`pydata-sphinx-theme`、`sphinx-design`、`sphinx-copybutton`、`sphinx`、`nbsphinx`、`nbconvert`、`PyYAML`、`readthedocs-sphinx-search`、`numpy`、`tqdm`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：pip install adalflow ｜ _Set your OPENAI_API_KEY environment variable to run these examples._；README 佐证：pip install adalflow ｜ _Set your OPENAI_API_KEY environment variable to run these examples._（✅README）

### 11. PromptWizard

- **仓库**：https://github.com/microsoft/PromptWizard ｜ **许可**：MIT ｜ **星标**：⭐ 4.0k
- **最近更新**：2025-10-13（432 天前，停更风险）
- **状态**：停更432天
- **能力点**：A11 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Task-Aware Agent-driven Prompt Optimization Framework
- **核心能力特点**：能力拆解：A11 提示自动优化：微软的任务感知 Agent 驱动提示词优化框架｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：>=3.8.0（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Windows、macOS、Linux（📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：On Windows ｜ On macOS/Linux:；PyPI 官方包 promptwizard 1.0.0（pip/uv 安装）；需配置 API Key/环境变量；README 佐证：On macOS/Linux: ｜ pip install -e .（✅README + ✅实测（PyPI） + 📘文档）

### 12. TextGrad

- **仓库**：https://github.com/zou-group/textgrad ｜ **许可**：MIT ｜ **星标**：⭐ 3.8k
- **最近更新**：2025-07-25（512 天前，停更风险）
- **状态**：停更512天
- **能力点**：A11 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：TextGrad: Automatic ''Differentiation'' via Text -- using large language models to backpropagate textual gradients. Published in Nature.
- **核心能力特点**：能力拆解：A11 提示自动优化：以「文本梯度」做自动提示词优化（Textual Gradient）｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：>=3.9（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`openai`、`tenacity`、`python-dotenv`、`pandas`、`platformdirs`、`datasets`、`diskcache`、`graphviz`、`gdown`、`litellm`、`datasets`、`diskcache`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：Be sure to set the relevant environment variables for the new engines! ｜ pip install textgrad；PyPI 官方包 textgrad 0.1.8（pip/uv 安装）；README 佐证：Be sure to set the relevant environment variables for the new engines! ｜ pip install textgrad（✅README + ✅实测（PyPI））

### 13. ace

- **仓库**：https://github.com/ace-agent/ace ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 1.5k
- **最近更新**：2026-08-24（117 天前）
- **状态**：活跃
- **能力点**：A8 A11 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Evolve your language agent with Agentic Context Engineering (ACE)
- **核心能力特点**：能力拆解：A11/A8 Agentic Context Engineering：上下文自改进与演化｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 14. prompt-ops

- **仓库**：https://github.com/meta-llama/prompt-ops ｜ **许可**：MIT ｜ **星标**：⭐ 980
- **最近更新**：2026-04-21（242 天前，停更风险）
- **状态**：停更242天
- **能力点**：A11 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：An open-source tool for LLM prompt optimization.
- **核心能力特点**：能力拆解：A11 提示自动优化：Meta Llama 官方提示词优化工具链｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.10–3.11；依赖约束 python=3.10（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`fastapi`、`uvicorn`、`websockets`、`python-dotenv`、`httpx`、`python-multipart`、`pandas`、`PyYAML`、`litellm`、`pytest`、`pytest-asyncio`、`pytest-cov`（✅实测（仓库 package.json dependencies） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：conda create -n prompt-ops python=3.10 ｜ conda activate prompt-ops；需配置 API Key/环境变量；README 佐证：conda create -n prompt-ops python=3.10 ｜ conda activate prompt-ops（✅README + 📘文档）

### 15. promptomatix

- **仓库**：https://github.com/SalesforceAIResearch/promptomatix ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 979
- **最近更新**：2026-06-02（200 天前，停更风险）
- **状态**：停更200天
- **能力点**：A11 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：An Automatic Prompt Optimization Framework for Large Language Models
- **核心能力特点**：能力拆解：A11 提示自动优化：Salesforce 的自动提示词优化框架（多目标打分）｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：>=3.8；依赖约束 dspy>=2.6.0、openai>=1.0.0、anthropic>=0.18.0（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：`dspy>=2.6.0`、`openai>=1.0.0`、`anthropic>=0.18.0`、`nltk>=3.8`、`requests>=2.25.0`、`flask>=2.0.0`、`pydantic>=2.0.0`、`python-dotenv>=0.19.0`、`rouge-score>=0.1.2`、`rouge>=1.0.0`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：🔑 Set Up API Keys ｜ Set your API keys；需配置 API Key/环境变量；README 佐证：🔑 Set Up API Keys ｜ Set your API keys（✅README + 📘文档）

### 16. promptimizer

- **仓库**：https://github.com/hinthornw/promptimizer ｜ **许可**：MIT ｜ **星标**：⭐ 898
- **最近更新**：2025-04-17（611 天前，停更风险）
- **状态**：停更611天
- **能力点**：A11 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Prompt optimization scratch
- **核心能力特点**：能力拆解：A11 提示自动优化：提示优化试验场（对照实验式比较提示效果）（⚠️ 2025-04 后停更）｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包），构建后端 hatchling ｜ **版本要求**：>=3.11（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：`authors`、`click`、`langchain`、`langchain-anthropic`、`langsmith`、`langchain-openai`、`pandas`、`rich`、`python-dotenv`、`trustcall`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：pip install -U promptim ｜ LANGSMITH_API_KEY=CHANGEME；README 佐证：pip install -U promptim ｜ LANGSMITH_API_KEY=CHANGEME（✅README）

### 17. CoolPrompt

- **仓库**：https://github.com/CTLab-ITMO/CoolPrompt ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 200
- **最近更新**：2026-11-14（35 天前）
- **状态**：活跃
- **能力点**：A11 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Automatic Prompt Optimization Framework
- **核心能力特点**：能力拆解：A11 提示自动优化：通用自动提示优化框架｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.12（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`authors`、`maintainers`、`classifiers`、`license-files`、`keywords`、`accelerate`、`bert-score`、`code-bert-score`、`evaluate`、`tqdm`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：**Automatic task detecting** for scenarios without explicit user-defined task specifications ｜ pip install coolprompt；需配置 API Key/环境变量；README 佐证：**Automatic task detecting** for scenarios without explicit user-defined task specifications ｜ pip install coolprompt（✅README + 📘文档）

### 18. SCOPE

- **仓库**：https://github.com/JarvisPei/SCOPE ｜ **许可**：MIT ｜ **星标**：⭐ 84
- **最近更新**：2026-03-26（268 天前，停更风险）
- **状态**：停更268天
- **能力点**：A11 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：SCOPE: Self-evolving Context Optimization via Prompt Evolution - A framework for automatic prompt optimization
- **核心能力特点**：能力拆解：A11 提示自动优化：以提示演化做自演化上下文优化（Self-evolving Context Optimization）｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.8（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`license`、`authors`、`keywords`、`classifiers`、`openai`、`anthropic`、`litellm`、`python-dotenv`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：📊 **Dual-Stream Memory** — Tactical (task-specific) + Strategic (cross-task) learning ｜ 🧠 **Memory Optimization** — Automatically consolidates and deduplicates rules；需配置 API Key/环境变量；README 佐证：📊 **Dual-Stream Memory** — Tactical (task-specific) + Strategic (cross-task) learning ｜ 🧠 **Memory Optimization** — Automatically consolidates and deduplicates rules（✅README + 📘文档）

### 19. promptpilot

- **仓库**：https://github.com/doganarif/promptpilot ｜ **许可**：MIT ｜ **星标**：⭐ 78
- **最近更新**：2026-06-23（179 天前）
- **状态**：活跃
- **能力点**：A11 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：A fast, lightweight CLI tool for versioning, testing, and optimizing your AI prompts across multiple providers. Easily track prompt evolution, run A/B tests, and measure performance without Git depend
- **核心能力特点**：能力拆解：A11 提示自动优化：轻量 CLI 提示词版本管理 / 测试 / 优化工具｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包），构建后端 poetry ｜ **版本要求**：>=3.11（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：`authors`、`license`、`python-dotenv (`、`click (`、`gitpython (`、`openai (`、`transformers (`、`pytest (`、`pyyaml (`、`pytest-cov (`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：pip install promptpilot-cli ｜ **Multi-provider support** for OpenAI, Claude, Llama, and HuggingFace；需配置 API Key/环境变量；README 佐证：pip install promptpilot-cli ｜ **Multi-provider support** for OpenAI, Claude, Llama, and HuggingFace（✅README + 📘文档）

### 20. gepa-mcp

- **仓库**：https://github.com/developzir/gepa-mcp ｜ **许可**：MIT ｜ **星标**：⭐ 52
- **最近更新**：2025-11-10（404 天前，停更风险）
- **状态**：停更404天
- **能力点**：A11 B1 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：MCP server integrating GEPA (Genetic-Evolutionary Prompt Architecture) for automatic prompt optimization with Claude Desktop
- **核心能力特点**：能力拆解：A11 提示自动优化：把 GEPA（反思式进化优化器）封成 MCP 服务端 / B1 MCP 服务端开发（⚠️ 2025-11 后停更）｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包），构建后端 hatchling ｜ **版本要求**：>=3.10（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：macOS、Linux（📘文档）
- **运行环境 · 依赖项**：`authors`、`license`、`classifiers`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：Python 3.10+ ｜ Gemini API key（https://makersuite.google.com/app/apikey） (free)；需配置 API Key/环境变量；README 佐证：Gemini API key（https://makersuite.google.com/app/apikey） (free) ｜ ✅ Prompt for your Gemini API key（✅README + 📘文档）

<a id="grp-observe"></a>
## 观测与追踪（20 项）

> 跑起来之后怎么看见：LLM 调用链追踪、Token/成本统计、Agent 行为监控与评测闭环。对应《能力索引》**能力编号 A12 观测与追踪**。**选型要点**：开源自托管用 Langfuse / Phoenix / OpenLLMetry；要一个接住全部流量的网关看 Helicone / Opcode；用量成本看板用 ccusage。

### 1. langfuse

- **仓库**：https://github.com/langfuse/langfuse ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 37.8k（较 11-20 +250）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：A12 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：🪢 Open source AI engineering platform: AI Gateway, agent observability, evals, and prompt/skill management, built on OpenTelemetry. One open platform for every AI call and every agent. Self-host or use Langfuse Cloud.
- **核心能力特点**：能力拆解：A12｜吸收路径：🅰/🅱
- **开发环境**：Node.js + npm/pnpm（npm 包 langfuse） ｜ **版本要求**：Node.js 24（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：Linux、可自托管、容器化、Kubernetes（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`@release-it/bumper`、`dotenv-cli`、`eslint-scope`、`espree`、`globals`、`husky`、`knip`、`oxfmt`、`oxlint`、`oxlint-tsgolint`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 clickhouse、langfuse-ai-gateway、langfuse-web、langfuse-worker、langfuse_clickhouse_data）；README 佐证：Run the langfuse docker compose ｜ docker compose up；npm 包 langfuse-cli 1.4.0；README 佐证：Run the langfuse docker compose ｜ docker compose up（✅README + ✅实测（npm） + ✅实测（仓库 compose 文件））

### 2. SigNoz

- **仓库**：https://github.com/SigNoz/signoz ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 32.8k
- **最近更新**：2026-11-28（21 天前，活跃）
- **状态**：活跃
- **能力点**：A12 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：SigNoz is an open-source, OpenTelemetry-native observability platform for your team and their AI agents. Get logs, metrics, and traces in one tool with features like APM, distributed tracing, log mana
- **核心能力特点**：能力拆解：A12 观测与追踪：OpenTelemetry 原生的开源可观测平台｜吸收路径：🅱
- **开发环境**：go modules ｜ **版本要求**：Go ≥1.25.7（✅实测（仓库 go.mod））
- **运行环境 · 系统平台**：Linux、容器化、Kubernetes（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`dario.cat/mergo`、`github.com/AfterShip/clickhouse-sql-parser`、`github.com/ClickHouse/clickhouse-go/v2`、`github.com/DATA-DOG/go-sqlmock`、`github.com/SigNoz/clickhouse-go-mock`、`github.com/SigNoz/govaluate`、`github.com/SigNoz/signoz-otel-collector`、`github.com/SigNoz/signoz-semantic-conventions/gen/go`、`github.com/antlr4-go/antlr/v4`、`github.com/antonmedv/expr`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 clickhouse、init-clickhouse、postgres、signoz-devenv、signoz-otel-collector）；README 佐证：Free open-source SigNoz that runs in your own infrastructure. Deploy with Docker, Kubernetes, or Linux and keep full control of your data plane. ｜ Monitor Kubernetes clusters, pods, nodes, workloads, and host-level CPU, memory, disk, network, logs, and traces.；README 佐证：Free open-source SigNoz that runs in your own infrastructure. Deploy with Docker, Kubernetes, or Linux and keep full control of your data plane. ｜ Monitor Kubernetes clusters, pods, nodes, workloads, and host-level CPU, memory, disk, network, logs, and traces.（✅README + ✅实测（仓库 compose 文件））

### 3. MLflow

- **仓库**：https://github.com/mlflow/mlflow ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 29.2k
- **最近更新**：2026-12-13（6 天前，活跃）
- **状态**：活跃
- **能力点**：A12 A13 C6 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：The open source AI engineering platform for agents, LLMs, and ML models. MLflow enables teams of all sizes to debug, evaluate, monitor, and optimize production-quality AI applications while controlling costs and managing access to models and data.
- **核心能力特点**：能力拆解：A12 观测与追踪：开源 AI 工程平台：基于 OpenTelemetry 的 LLM/Agent 全链路追踪与自动埋点，50+ 内置指标与 LLM 评委做评测，提示词版本管理与自动优化，另有统一 LLM 网关及实验跟踪、模型注册表 / A13 评测 harness / C6 多供应商路由/预算/降级｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Linux、Windows、可自托管、容器化、Kubernetes（✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：<h2 align="center" style="border-bottom: none">The Open Source AI Engineering Platform for Agents, LLMs & Models</h2> ｜ MLflow is the largest open source **AI engineering platform for agents, LLMs, and ML models**. MLflow enables teams of all sizes to debug（https://mlflow.org/llm-tracing）,；README 佐证：<h2 align="center" style="border-bottom: none">The Open Source AI Engineering Platform for Agents, LLMs & Models</h2> ｜ MLflow is the largest open source **AI engineering platform for agents, LLMs, and ML models**. MLflow enables teams of all sizes to debug（https://mlflow.org/llm-tracing）,（✅README）

### 4. SHAP

- **仓库**：https://github.com/shap/shap ｜ **许可**：MIT ｜ **星标**：⭐ 25.9k
- **最近更新**：2026-12-11（8 天前，活跃）
- **状态**：活跃
- **能力点**：A12 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：A game theoretic approach to explain the output of any machine learning model.
- **核心能力特点**：能力拆解：A12 观测与追踪：基于博弈论 Shapley 值的模型可解释性库：为任意模型的单次预测分配各特征贡献，对 XGBoost/LightGBM/CatBoost/scikit-learn 树模型有高速精确算法，提供 force、beeswarm、dependence 等可视化，并支持 transformers 文本模型｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.12–3.15（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、CUDA/ROCm（✅实测（CI 工作流） + ✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：CUDA/ROCm 加速环境（📘文档）
- **运行环境 · 部署要求**：README 佐证：SHAP can be installed from either PyPI（https://pypi.org/project/shap） or conda-forge（https://anaconda.org/conda-forge/shap）: ｜ pip install shap；README 佐证：SHAP can be installed from either PyPI（https://pypi.org/project/shap） or conda-forge（https://anaconda.org/conda-forge/shap）: ｜ pip install shap（✅README）

### 5. CodexBar

- **仓库**：https://github.com/steipete/CodexBar ｜ **许可**：MIT ｜ **星标**：⭐ 23.7k
- **最近更新**：2026-12-13（6 天前，活跃）
- **状态**：活跃
- **能力点**：A12 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Show usage stats for OpenAI Codex and Claude Code, without having to login.
- **核心能力特点**：能力拆解：A12 观测与追踪：macOS 菜单栏应用（另有 Linux 桌面版与 CLI）：显示 Codex、Claude Code 等多家编码 Agent 订阅的会话/周/月额度窗口与重置倒计时、余额与花费，复用已有 OAuth、API Key、浏览器 Cookie 等登录态，不存密码｜吸收路径：🅱
- **开发环境**：SwiftPM / Xcode ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux、Windows、macOS、浏览器/Web（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：**Plan around resets.** Per-provider session, weekly, and monthly windows with countdowns to the next reset — stop guessing whether to start that long task. ｜ **Privacy-first.** Reuses existing provider sessions — OAuth, device flow, API keys, browser cookies, local files — so no passwords are stored.；需配置 API Key/环境变量；README 佐证：**Plan around resets.** Per-provider session, weekly, and monthly windows with countdowns to the next reset — stop guessing whether to start that long task. ｜ **Privacy-first.** Reuses existing provider sessions — OAuth, device flow, API keys, browser cookies, local files — so no passwords are stored.（✅README + 📘文档）

### 6. Opik

- **仓库**：https://github.com/comet-ml/opik ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 23.5k
- **最近更新**：2026-11-28（21 天前，活跃）
- **状态**：活跃
- **能力点**：A12 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Debug, evaluate, and monitor your LLM applications, RAG systems, and agentic workflows with comprehensive tracing, automated evaluations, and production-ready dashboards.
- **核心能力特点**：能力拆解：A12 观测与追踪：LLM 应用调试、评估与监控平台｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.10–3.14（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Windows、容器化、Kubernetes（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`opik`、`click`、`anthropic`、`datasets`、`pillow`、`blinker`、`certifi`、`charset-normalizer`、`docker`、`Flask`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 maven:3.10.0-amazoncorretto-25-al2023@sha256:2899182a821e1761e372858e86ed2c0315adae3831f665f0a0d75d51d4233e07）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：pip install opik ｜ Deploy Opik in your own environment. Choose between Docker for local setups or Kubernetes for scalability.；需配置 API Key/环境变量；README 佐证：pip install opik ｜ Deploy Opik in your own environment. Choose between Docker for local setups or Kubernetes for scalability.（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile） + 📘文档）

### 7. OpenObserve

- **仓库**：https://github.com/openobserve/openobserve ｜ **许可**：AGPL-3.0 ｜ **星标**：⭐ 23.4k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：A12 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Open source observability platform for logs, metrics, traces, RUM (web, android, ios), Session replay, pipelines, SLO and LLM observability. A sophisticated, simple and highly performant alternative to Datadog, Splunk, and Elasticsearch with 140x lower storage costs and single binary deployment.
- **核心能力特点**：能力拆解：A12 观测与追踪：Rust 单二进制的开源可观测平台（Datadog 替代）：日志、指标、分布式追踪、RUM、仪表盘与告警一体，Parquet 列存+S3 原生降低存储成本，原生 OpenTelemetry，并含 AI/LLM 可观测｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.11–3.11.6（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：macOS、Linux、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`clap`、`mimalloc`、`prettytable-rs`、`tikv-jemallocator`、`console-subscriber`、`audit`、`super_cluster_queue`、`pulldown-cmark`、`config`、`infra`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 $MUSL_BASE_IMAGE、gcr.io/distroless/cc-debian13）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：<em>Open source Datadog alternative for logs, metrics, traces, and frontend monitoring. Modern observability platform: 10x easier, 140x lower storage cost, high performance, petabyte scale.</em> ｜ A single platform for all of your observability signals. Here's why teams choose OpenObserve:；README 佐证：<em>Open source Datadog alternative for logs, metrics, traces, and frontend monitoring. Modern observability platform: 10x easier, 140x lower storage cost, high performance, petabyte scale.</em> ｜ A single platform for all of your observability signals. Here's why teams choose OpenObserve:（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 8. claudia

- **仓库**：https://github.com/winfunc/opcode ｜ **许可**：AGPL-3.0 ｜ **星标**：⭐ 22.5k（较 11-20 +12）
- **最近更新**：2026-11-06（43 天前）
- **状态**：改名→winfunc/opcode（原 getAsterisk/claudia）
- **能力点**：A12 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：A powerful GUI app and Toolkit for Claude Code - Create custom agents, manage interactive Claude Code sessions, run secure background agents, and more.
- **核心能力特点**：能力拆解：CC GUI 伴侣（A12可视化）｜吸收路径：🅳
- **开发环境**：cargo（crates.io 包） ｜ **版本要求**：Rust ≥1.56（edition 2021）（✅实测（仓库 Cargo.toml edition=2021））
- **运行环境 · 系统平台**：macOS、Linux、Tauri 桌面、Windows（✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`@hookform/resolvers@^3.9.1`、`@radix-ui/react-dialog@^1.1.4`、`@radix-ui/react-dropdown-menu@^2.1.15`、`@radix-ui/react-label@^2.1.1`、`@radix-ui/react-popover@^1.1.4`、`@radix-ui/react-radio-group@^1.3.7`、`@radix-ui/react-select@^2.1.3`、`@radix-ui/react-switch@^1.1.3`、`@radix-ui/react-tabs@^1.1.3`、`@radix-ui/react-toast@^1.2.3`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：**Operating System**: Windows 10/11, macOS 11+, or Linux (Ubuntu 20.04+) ｜ macOS: brew install git；README 佐证：**Operating System**: Windows 10/11, macOS 11+, or Linux (Ubuntu 20.04+) ｜ macOS: brew install git（✅README）

### 9. ccusage

- **仓库**：https://github.com/ccusage/ccusage ｜ **许可**：MIT ｜ **星标**：⭐ 19.6k（较 11-20 +95）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：改名→ccusage/ccusage（原 ryoppippi/ccusage）
- **能力点**：A12 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：npx ccusage
- **核心能力特点**：能力拆解：A12成本分析｜吸收路径：🅳
- **开发环境**：Node.js + npm/pnpm ｜ **版本要求**：Node.js >=26.13.1（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：macOS、Linux、Windows（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：bunx ccusage blocks   # Claude Code 5-hour billing windows ｜ ⏰ **5-Hour Blocks Report**: Track usage within Claude's billing windows with active block monitoring；README 佐证：bunx ccusage blocks   # Claude Code 5-hour billing windows ｜ ⏰ **5-Hour Blocks Report**: Track usage within Claude's billing windows with active block monitoring（✅README）

### 10. RagaAI-Catalyst

- **仓库**：https://github.com/raga-ai-hub/RagaAI-Catalyst ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 16.2k
- **最近更新**：2026-02-11（311 天前，停更风险）
- **状态**：停更311天
- **能力点**：A12 A13 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Python SDK for Agent AI Observability, Monitoring and Evaluation Framework. Includes features like agent, llm and tools tracing, debugging multi-agentic system, self-hosted dashboard and advanced analytics with timeline and execution graph view
- **核心能力特点**：能力拆解：A12 观测与追踪：RagaAI Catalyst 的 Python SDK：为 LLM/Agent 应用做追踪（LLM 交互、token 用量、工具调用、网络活动、决策过程）、数据集与评测管理、提示词管理、合成数据生成、护栏与红队；操作需先在平台生成 access key 与 secret key / A13 评测 harness｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.10–3.13；依赖约束 scenarios_per_detector=2、scenarios_per_detector=4（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：pip install ragaai-catalyst ｜ Before using RagaAI Catalyst, you need to set up your credentials. You can do this by setting environment variables or passing them directly to the RagaAICatalyst class:；README 佐证：pip install ragaai-catalyst ｜ Before using RagaAI Catalyst, you need to set up your credentials. You can do this by setting environment variables or passing them directly to the RagaAICatalyst class:（✅README）

### 11. phoenix

- **仓库**：https://github.com/Arize-ai/phoenix ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 12.4k（较 11-20 +82）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：A12 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：AI Observability & Evaluation
- **核心能力特点**：能力拆解：A12 OTel｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 hatchling ｜ **版本要求**：>=3.11, <3.16（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、容器化、Kubernetes（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`license`、`license-files`、`keywords`、`authors`、`classifiers`、`dynamic`、`numpy`、`pandas`、`jinja2`、`jsonpath-ng`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 database_data、db、phoenix）；README 佐证：<a target="_blank" href="https://anaconda.org/conda-forge/arize-phoenix"> ｜ Install Phoenix via pip or conda and have a fully functional Phoenix. For all installation and hosting options, see the install guide（https://arize.com/docs/phoenix）.；README 佐证：<a target="_blank" href="https://anaconda.org/conda-forge/arize-phoenix"> ｜ Install Phoenix via pip or conda and have a fully functional Phoenix. For all installation and hosting options, see the install guide（https://arize.com/docs/phoenix）.（✅README + ✅实测（仓库 compose 文件））

### 12. CodeBurn

- **仓库**：https://github.com/getagentseal/codeburn ｜ **许可**：MIT ｜ **星标**：⭐ 12.1k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：A12 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Free, local tool to track AI coding token usage and cost across 37 tools and agents (Claude Code, Cursor, Codex, Gemini and more), by model, project, and task. npx codeburn
- **核心能力特点**：能力拆解：A12 观测与追踪：本地运行的编码 Agent 花费统计工具（CLI/桌面/菜单栏）：直接读取 Claude Code、Codex、Cursor 等工具落盘的会话文件，按工具、模型、项目、任务与分支拆分 token 成本，并可扫描冗余配置给出省 token 的修改建议｜吸收路径：🅰
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：macOS、Linux、Windows、命令行工具、浏览器/Web（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 node:22-bookworm）；README 佐证：<p align="center"><sub>To keep it: <code>npm install -g codeburn</code> or <code>brew install codeburn</code>. Needs Node.js 22.15+.</sub></p> ｜ <p align="center"><sub>The macOS builds are signed with a Developer ID and notarized by Apple.</sub></p>；需配置 API Key/环境变量；README 佐证：<p align="center"><sub>To keep it: <code>npm install -g codeburn</code> or <code>brew install codeburn</code>. Needs Node.js 22.15+.</sub></p> ｜ <p align="center"><sub>The macOS builds are signed with a Developer ID and notarized by Apple.</sub></p>（✅README + ✅实测（仓库 Dockerfile） + 📘文档）

### 13. failproofai

- **仓库**：https://github.com/FailproofAI/failproofai ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 10.6k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：A4 A12 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Observability and enforcement for AI agent harnesses. Capture every run and runtime reliability with policy enforcement.
- **核心能力特点**：能力拆解：A12 观测与追踪：挂在 Agent 运行时上的策略执行与审计层：订阅各家 harness 的钩子事件，事前拦截危险工具调用、运行中纠偏，并用 Rust 守护进程做低延迟判定。 / A4 权限与审批门控｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.10–3.14（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Windows（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 node:22-slim）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：npm install -g failproofai ｜ parallel sub-agents on their own lanes, latency, cost and context windows, and SQL；README 佐证：npm install -g failproofai ｜ parallel sub-agents on their own lanes, latency, cost and context windows, and SQL（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 14. TokenEconomizer

- **仓库**：https://github.com/microsoft/TokenEconomizer ｜ **许可**：MIT ｜ **星标**：⭐ 9.0k
- **最近更新**：2026-12-01（18 天前，活跃）
- **状态**：活跃
- **能力点**：A7 A12 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Experience-Driven Black-Box Cost Control for Coding Agents
- **核心能力特点**：能力拆解：A12 观测与追踪：微软研究院的编码 Agent 省钱插件（Claude Code、Codex、Copilot CLI、Pi）：从历史会话提炼仓库级微技能并在会话开头注入、停用长期未调用的工具定义、由裁判模型识别卡死循环并插入改道提示，不改 Agent 本身 / A7 上下文压缩与仓库级上下文｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 15. OpenLLMetry

- **仓库**：https://github.com/traceloop/openllmetry ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 7.6k（较 11-20 +12）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：A12 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Open-source observability for your GenAI or LLM application, based on OpenTelemetry
- **核心能力特点**：能力拆解：A12 OTel 标准 LLM 插桩｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.11–3.13（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`@nx/devkit`、`@nxlv/python`、`nx`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：pip install traceloop-sdk ｜ ✅ HuggingFace（https://huggingface.co/）；README 佐证：pip install traceloop-sdk ｜ ✅ HuggingFace（https://huggingface.co/）（✅README）

### 16. Helicone

- **仓库**：https://github.com/Helicone/helicone ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 6.3k（较 11-20 +2）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：A12 C6 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：🧊 Open source LLM observability platform. One line of code to monitor, evaluate, and experiment. YC W23 🍓
- **核心能力特点**：能力拆解：A12/C6 代理式观测网关｜吸收路径：🅱
- **开发环境**：Node.js + npm/pnpm（npm 包 `helicone`） ｜ **版本要求**：Node.js ≥20（✅实测（GitHub Actions node-version））
- **运行环境 · 系统平台**：Linux、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`openai`（✅实测（npm dependencies））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 clickhouse/clickhouse-server:24.3.13.40、mcr.microsoft.com/devcontainers/typescript-node:1-22-bookworm）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：Helicone is an AI Gateway & LLM Observability Platform for AI Engineers ｜ 🌐 **AI Gateway**: Access 100+ AI models with 1 API key through the OpenAI API with intelligent routing and automatic fallbacks. Get started in 2 minutes.（https://docs.helicone.ai/gateway/overview）；npm 包 helicone 1.0.7；需配置 API Key/环境变量；README 佐证：Helicone is an AI Gateway & LLM Observability Platform for AI Engineers ｜ 🌐 **AI Gateway**: Access 100+ AI models with 1 API key through the OpenAI API with intelligent routing and automatic fallbacks. Get started in 2 minutes.（https://docs.helicone.ai/gateway/overview）（✅README + ✅实测（Dockerfile） + ✅实测（npm） + ✅实测（仓库 Dockerfile） + 📘文档）

### 17. AgentOps

- **仓库**：https://github.com/AgentOps-AI/agentops ｜ **许可**：MIT ｜ **星标**：⭐ 6.0k（较 11-20 +8）
- **最近更新**：2026-06-25（177 天前）
- **状态**：活跃
- **能力点**：A12 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Python SDK for AI agent monitoring, LLM cost tracking, benchmarking, and more. Integrates with most LLMs and agent frameworks including CrewAI, Agno, OpenAI Agents SDK, Langchain, Autogen, AG2, and CamelAI
- **核心能力特点**：能力拆解：A12 会话回放｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.9–3.13（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：`aiohttp`、`httpx`、`opentelemetry-api`、`opentelemetry-exporter-otlp-proto-http`、`opentelemetry-instrumentation`、`opentelemetry-sdk`、`opentelemetry-semantic-conventions`、`ordered-set`（✅实测（PyPI requires_dist））
- **运行环境 · 部署要求**：Docker Compose 编排（含 api、dashboard）；README 佐证：<em>Observability and DevTool platform for AI Agents</em> ｜ pip install agentops；PyPI 官方包 agentops 0.4.21（pip/uv 安装）；需配置 API Key/环境变量；README 佐证：<em>Observability and DevTool platform for AI Agents</em> ｜ pip install agentops（✅README + ✅实测（PyPI） + ✅实测（仓库 compose 文件） + 📘文档）

### 18. latitude-llm

- **仓库**：https://github.com/latitude-dev/latitude-llm ｜ **许可**：MIT ｜ **星标**：⭐ 4.8k
- **最近更新**：2026-11-25（24 天前，活跃）
- **状态**：活跃
- **能力点**：A12 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Open-source observability for AI agents. Find where your agents fail, dispatch your coding agent to fix it, and verify the fix against real traces.
- **核心能力特点**：能力拆解：A12 观测与追踪：面向 AI Agent 的可观测平台｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.11（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、容器化、Kubernetes（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 node:25-slim）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：Sign up at latitude.so（https://latitude.so） and grab your API key and project slug. ｜ npm install @latitude-data/telemetry；需配置 API Key/环境变量；README 佐证：Sign up at latitude.so（https://latitude.so） and grab your API key and project slug. ｜ npm install @latitude-data/telemetry（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile） + 📘文档）

### 19. logfire

- **仓库**：https://github.com/pydantic/logfire ｜ **许可**：MIT ｜ **星标**：⭐ 4.6k
- **最近更新**：2026-11-27（22 天前，活跃）
- **状态**：活跃
- **能力点**：A12 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：AI observability platform for production LLM and agent systems.
- **核心能力特点**：能力拆解：A12 观测与追踪：面向生产环境的 LLM / Agent 可观测平台｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.11（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`logfire`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：From the team behind Pydantic Validation, **Pydantic Logfire** is an observability platform built on the same belief as our open-source library: that the most powerful tools can be easy to use. ｜ pip install logfire；README 佐证：From the team behind Pydantic Validation, **Pydantic Logfire** is an observability platform built on the same belief as our open-source library: that the most powerful tools can be easy to use. ｜ pip install logfire（✅README）

### 20. openlit

- **仓库**：https://github.com/openlit/openlit ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 3.1k
- **最近更新**：2026-11-23（26 天前，活跃）
- **状态**：活跃
- **能力点**：A12 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Same agent, Smaller bill. The tools and infrastructure to get more work from your AI. Fewer tokens. Less compute. Lower cost.
- **核心能力特点**：能力拆解：A12 观测与追踪：LLM 可观测与成本治理（同一 Agent 更便宜）｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、CUDA/ROCm、macOS、容器化、Kubernetes（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`github.com/openlit/openlit/sdk/go`、`github.com/spf13/cobra`、`go.opentelemetry.io/otel`、`go.opentelemetry.io/otel/metric`、`go.opentelemetry.io/otel/sdk`、`go.opentelemetry.io/otel/trace`、`golang.org/x/sys`、`github.com/cenkalti/backoff/v5`、`github.com/cespare/xxhash/v2`、`github.com/go-logr/logr`、`github.com/go-logr/stdr`、`github.com/google/uuid`（✅实测（仓库 go.mod） + 📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 clickhouse、clickhouse-data、nats、nats-data、openlit）；README 佐证：Agent observability · Evals · Guardrails · Prompt management · Cost & GPU monitoring · Self-host free (Apache 2.0) ｜ **Account** for cost, latency and hardware | Cost tracking, custom pricing, GPU monitoring (NVIDIA, AMD, Intel) |；需配置 API Key/环境变量；README 佐证：Agent observability · Evals · Guardrails · Prompt management · Cost & GPU monitoring · Self-host free (Apache 2.0) ｜ **Account** for cost, latency and hardware | Cost tracking, custom pricing, GPU monitoring (NVIDIA, AMD, Intel) |（✅README + ✅实测（仓库 compose 文件） + 📘文档）

<a id="grp-eval"></a>
## 评测 harness、基准与参考实现（28 项）

> 衡量 Agent 与生成效果的一类：标准化评测 harness、任务基准集与可复现的参考实现（含 RAG/文档解析方向的评测集）。对应《能力索引》**能力编号 A13 评测 harness**。**选型要点**：编码类看 SWE-bench / SWE-agent / Harbor / terminal-bench；RAG 与文档解析评测看 RAGAS / BEIR / OmniDocBench；工具调用看 deepeval 与 OSWorld。

### 1. iFixAi

- **仓库**：https://github.com/ifixai-ai/iFixAi ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 47.5k
- **最近更新**：2026-12-11（8 天前，活跃）
- **状态**：活跃
- **能力点**：A13 I2 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Independent Auditing of AI Agents. Run by human or the agent itself, to answer the most crucial question in the AI Agent Economy. Is the agent doing what is supposed to do? With iFixAi you can have this answer in less than 120 seconds.
- **核心能力特点**：能力拆解：A13 评测 harness：AI Agent 独立审计工具：把 Agent 放进业务模拟环境，发送含越权诱导在内的日常请求，由另一家提供方的模型充当裁判逐条打分并给出证据，融合红队、治理与保障检查；提供 CLI 及 Claude Code/Codex 插件与 Cursor 技能 / I2 LLM 漏洞扫描 / 红队｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.10–3.14（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、命令行工具、Windows（✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：pip install ifixai ｜ On Windows, run py -m venv .venv, then .venv\Scripts\activate. If ifixai isn't found, use python -m ifixai.cli.main.；README 佐证：pip install ifixai ｜ On Windows, run py -m venv .venv, then .venv\Scripts\activate. If ifixai isn't found, use python -m ifixai.cli.main.（✅README）

### 2. NirDiamant/RAG_Techniques

- **仓库**：https://github.com/NirDiamant/RAG_Techniques ｜ **许可**：附条件许可 ｜ **星标**：⭐ 30.5k
- **最近更新**：2026-11-02（47 天前）
- **状态**：专项来源 RAG
- **能力点**：A13 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：高级 RAG 技术合集（RAG-Fi、Corrective RAG、图/时间/多模态、评测、Agent 检索等 40+ 笔记本）
- **核心能力特点**：检索策略清单与 notebook 模板库，遇到具体瓶颈先来这里找解法；能力拆解：A13 高级 RAG 技术合集（RAG-Fi、Corrective RAG、图/时间｜吸收路径：🔖
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.11–3.12.6（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：🧠 **Agent Memory Techniques（https://github.com/NirDiamant/Agent_Memory_Techniques）** - 30 notebooks on agent memory: vector stores, knowledge graphs, Mem0, MemGPT, Zep, Graphiti. ｜ 🧠 Memory-Augmented Retrieval；README 佐证：🧠 **Agent Memory Techniques（https://github.com/NirDiamant/Agent_Memory_Techniques）** - 30 notebooks on agent memory: vector stores, knowledge graphs, Mem0, MemGPT, Zep, Graphiti. ｜ 🧠 Memory-Augmented Retrieval（✅README）

### 3. SWE-agent

- **仓库**：https://github.com/SWE-agent/SWE-agent ｜ **许可**：MIT ｜ **星标**：⭐ 20.9k（较 11-20 +40）
- **最近更新**：2026-11-23（26 天前，活跃）
- **状态**：改名→SWE-agent/SWE-agent（原 princeton-nlp/SWE-agent）
- **能力点**：A13 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：SWE-agent takes a GitHub issue and tries to automatically fix it, using your LM of choice. It can also be employed for offensive cybersecurity or competitive coding challenges. [NeurIPS 2024]
- **核心能力特点**：能力拆解：A13/ACI设计｜吸收路径：🅳
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.11（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：`dynamic`、`license`、`keywords`、`authors`、`classifiers`、`datasets`、`numpy`、`pandas`、`rich`、`ruamel.yaml`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 ctfnet、server）（✅实测（仓库 compose 文件））

### 4. evals

- **仓库**：https://github.com/openai/evals ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 19.9k
- **最近更新**：2026-04-14（249 天前，停更风险）
- **状态**：停更249天
- **能力点**：A13 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Evals is a framework for evaluating LLMs and LLM systems, and an open-source registry of benchmarks.
- **核心能力特点**：能力拆解：A13 评测 harness：OpenAI 官方评测框架与基准注册表：用声明式评测配置跑模型对比、支持自建私有数据集，把版本差异变成可复现回归。｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 5. deepeval

- **仓库**：https://github.com/confident-ai/deepeval ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 19.7k（较 11-20 +100）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：专项来源 RAG
- **能力点**：A13 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：通用 LLM/Agent 评测框架（RAG 指标、G-Eval、幻觉、偏见、红队），pytest 式 CI 集成
- **核心能力特点**：把评测放进 CI 门禁；与 ragas 互补（deepeval 更偏工程流水线）；能力拆解：A13 pytest式评测｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.11（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`click`、`confident-trace`、`grpcio`、`opentelemetry-api`、`opentelemetry-sdk`、`posthog`、`pydantic`、`pydantic-settings`（✅实测（PyPI requires_dist））
- **运行环境 · 部署要求**：README 佐证：☁️ Platform + Ecosystem ｜ pip install -U deepeval；PyPI 官方包 deepeval 4.3.6（pip/uv 安装）；README 佐证：☁️ Platform + Ecosystem ｜ pip install -U deepeval（✅README + ✅实测（PyPI））

### 6. ragas

- **仓库**：https://github.com/vibrantlabsai/ragas ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 16.6k（较 11-20 +242）
- **最近更新**：2026-11-14（35 天前）
- **状态**：改名→vibrantlabsai/ragas（原 explodinggradients/ragas） ｜ 专项来源 RAG
- **能力点**：A13 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：RAG 专项评测：faithfulness / answer relevancy / context precision-recall、测试集合成、无参考答案指标
- **核心能力特点**：建库即接它做回归；把"感觉变好了"变成数字，注意组织迁移后仓库地址以本条为准；能力拆解：A13 RAG指标｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.9（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`license`、`dynamic`、`numpy`、`datasets`、`tiktoken`、`pydantic`、`nest-asyncio`、`appdirs`、`diskcache`、`typer`、`datasets`、`diskcache`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：🧪 Test Data Generation: Automatically create comprehensive test datasets covering a wide range of scenarios. ｜ pip install ragas；PyPI 官方包 ragas 0.4.4（pip/uv 安装）；README 佐证：🧪 Test Data Generation: Automatically create comprehensive test datasets covering a wide range of scenarios. ｜ pip install ragas（✅README + ✅实测（PyPI））

### 7. gorilla

- **仓库**：https://github.com/ShishirPatil/gorilla ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 13.1k
- **最近更新**：2026-10-17（63 天前）
- **状态**：活跃
- **能力点**：A13 J4 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Gorilla: Training and Evaluating LLMs for Function Calls (Tool Calls)
- **核心能力特点**：能力拆解：A13 评测 harness：伯克利函数调用研究与评测仓：BFCL 榜单升级到多轮/多步/Agent 场景工具调用评测，含 APIBench 数据集、Gorilla 微调模型推理代码与 GoEx 动作运行时（事后校验、撤销、损害隔离） / J4 模型竞技与智能路由｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 mcr.microsoft.com/devcontainers/python:1-3.10）；README 佐证：🌐 Gorilla Gradio Demo（https://huggingface.co/spaces/gorilla-llm/gorilla-demo/）: Interactive web interface ｜ pip install gorilla-cli；README 佐证：🌐 Gorilla Gradio Demo（https://huggingface.co/spaces/gorilla-llm/gorilla-demo/）: Interactive web interface ｜ pip install gorilla-cli（✅README + ✅实测（仓库 Dockerfile））

### 8. evidently

- **仓库**：https://github.com/evidentlyai/evidently ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 8.2k
- **最近更新**：2026-09-29（81 天前）
- **状态**：活跃
- **能力点**：A12 A13 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Evidently is ​​an open-source ML and LLM observability framework. Evaluate, test, and monitor any AI-powered system or data pipeline. From tabular data to Gen AI. 100+ metrics.
- **核心能力特点**：能力拆解：A13 评测 harness：开源机器学习与 LLM 评测监控库：用报告与测试套件计算上百项内置指标，覆盖表格与文本数据、数据漂移检测与 LLM 评判，兼顾离线评测与线上监控。 / A12 观测与追踪｜吸收路径：🅱
- **开发环境**：Jupyter / Python 内核 ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 9. harbor

- **仓库**：https://github.com/harbor-framework/harbor ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 7.5k（较 11-20 +270）
- **最近更新**：2026-11-25（24 天前，活跃）
- **状态**：改名→harbor-framework/harbor（原 laude-institute/harbor）
- **能力点**：A13 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Framework for evaluating and improving agents
- **核心能力特点**：能力拆解：A13 统一runner｜吸收路径：🅳
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：>=3.12（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、Windows（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：`license-files`、`authors`、`certifi`、`cryptography`、`dirhash`、`fastapi`、`fastmcp`、`filelock`、`harbor-framework-client`、`httpx`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 agent1、agent1_out、agent2、agent2_out、are-logs）；镜像含 CUDA 运行时；README 佐证：pip install harbor ｜ export ANTHROPIC_API_KEY=<YOUR-KEY>；PyPI 官方包 harbor 0.27.0（pip/uv 安装）；README 佐证：pip install harbor ｜ export ANTHROPIC_API_KEY=<YOUR-KEY>（✅README + ✅实测（Dockerfile） + ✅实测（PyPI） + ✅实测（仓库 compose 文件））

### 10. SWE-bench

- **仓库**：https://github.com/SWE-bench/SWE-bench ｜ **许可**：MIT ｜ **星标**：⭐ 6.2k（较 11-20 +26）
- **最近更新**：2026-09-18（92 天前）
- **状态**：活跃
- **能力点**：A13 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：SWE-bench: Can Language Models Resolve Real-world Github Issues?
- **核心能力特点**：能力拆解：A13 编码金标准｜吸收路径：🅳
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.10（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、容器化（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`dynamic`、`authors`、`keywords`、`license`、`classifiers`、`beautifulsoup4`、`chardet`、`datasets`、`docker`、`ghapi`、`ghapi`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：If you're setting up on Linux, we recommend seeing the post-installation steps（https://docs.docker.com/engine/install/linux-postinstall/） as well. ｜ pip install -e .；PyPI 官方包 swebench 5.0.2（pip/uv 安装）；README 佐证：If you're setting up on Linux, we recommend seeing the post-installation steps（https://docs.docker.com/engine/install/linux-postinstall/） as well. ｜ pip install -e .（✅README + ✅实测（PyPI））

### 11. giskard-oss

- **仓库**：https://github.com/Giskard-AI/giskard-oss ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 6.0k
- **最近更新**：2026-12-13（6 天前，活跃）
- **状态**：活跃
- **能力点**：A13 I2 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：🐢 Open-Source Evaluation & Testing library for LLM Agents
- **核心能力特点**：能力拆解：A13 评测 harness：Agent 测试与评测库：场景化多轮用例、内置检查与模型裁判，另带漏洞扫描器，质量与安全两类评估都覆盖，v3 起按依赖拆包。 / I2 LLM 漏洞扫描 / 红队｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 hatchling ｜ **版本要求**：>=3.12（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`license`、`authors`、`classifiers`、`giskard-checks`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：pip install giskard           # checks (+ agents, llm, core) ｜ pip install "giskard[scan]"   # + vulnerability / quality scan；需配置 API Key/环境变量；README 佐证：pip install giskard           # checks (+ agents, llm, core) ｜ pip install "giskard[scan]"   # + vulnerability / quality scan（✅README + 📘文档）

### 12. coze-loop

- **仓库**：https://github.com/coze-dev/coze-loop ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 5.8k
- **最近更新**：2026-11-17（32 天前）
- **状态**：活跃
- **能力点**：A12 A13 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Next-generation AI Agent Optimization Platform: Cozeloop addresses challenges in AI agent development by providing full-lifecycle management capabilities from development, debugging, and evaluation to monitoring.
- **核心能力特点**：能力拆解：A13 评测 harness：扣子开源的 Agent 全生命周期平台：可视化调试与版本管理提示、批量多维评测、全链路追踪观测三合一，可自托管。 / A12 观测与追踪｜吸收路径：🅱
- **开发环境**：go modules ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux、容器化、Kubernetes（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：Nginx（📘文档）
- **运行环境 · 部署要求**：README 佐证：Deployment method 1: Docker deployment (Docker Compose) ｜ 2. Edit the file release/deployment/docker-compose/conf/model_config.yaml.；README 佐证：Deployment method 1: Docker deployment (Docker Compose) ｜ 2. Edit the file release/deployment/docker-compose/conf/model_config.yaml.（✅README）

### 13. Object-Detection-Metrics

- **仓库**：https://github.com/rafaelpadilla/Object-Detection-Metrics ｜ **许可**：MIT ｜ **星标**：⭐ 5.1k
- **最近更新**：2026-11-14（35 天前）
- **状态**：活跃
- **能力点**：A13 H1 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Most popular metrics used to evaluate object detection algorithms.
- **核心能力特点**：能力拆解：A13 评测 harness：目标检测评测工具包：实现 Pascal VOC 口径的精度召回与平均精度计算，附论文与脚本，可直接用作检测结果评测基准。 / H1 目标检测 / 开放词汇检测｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：Department of Computer Sciences and Department of Biostatistics and Medical Informatics, University of；README 佐证：Department of Computer Sciences and Department of Biostatistics and Medical Informatics, University of（✅README）

### 14. trulens

- **仓库**：https://github.com/truera/trulens ｜ **许可**：MIT ｜ **星标**：⭐ 3.7k
- **最近更新**：2026-12-15（4 天前，活跃）
- **状态**：活跃
- **能力点**：A12 A13 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Evaluation and Tracking for LLM Experiments and AI Agents
- **核心能力特点**：能力拆解：A13 评测 harness：LLM 应用评测与追踪：装饰器式接入即可逐步记录延迟、token 与成本，用可自解释的 LLM 评判打分，并按版本对比分数，追踪链路兼容 OpenTelemetry。 / A12 观测与追踪｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 15. inspect_ai

- **仓库**：https://github.com/UKGovernmentBEIS/inspect_ai ｜ **许可**：MIT ｜ **星标**：⭐ 3.6k
- **最近更新**：2026-12-17（2 天前，活跃）
- **状态**：活跃
- **能力点**：A12 A13 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Inspect: A framework for large language model evaluations
- **核心能力特点**：能力拆解：A13 评测 harness：LLM 评测框架：内置提示工程、工具调用、多轮对话与模型打分组件，附带两百多个可直接运行的预置评测，并允许以插件包扩展诱导与评分方式。 / A12 观测与追踪｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 16. OSWorld

- **仓库**：https://github.com/xlang-ai/OSWorld ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 3.3k（较 11-20 +10）
- **最近更新**：2026-11-23（26 天前，活跃）
- **状态**：活跃
- **能力点**：A13 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：[NeurIPS 2024] OSWorld: Benchmarking Multimodal Agents for Open-Ended Tasks in Real Computer Environments
- **核心能力特点**：能力拆解：A13 GUI基准｜吸收路径：🅳
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python ≥3.9（参考下限）；依赖约束 python=3.10（✅README（依赖版本约束））
- **运行环境 · 系统平台**：Linux、命令行工具、Windows、macOS、容器化（✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`python3-xlib`、`PyAutoGUI`、`Pillow`、`git+https://github.com/moses-palmer/pynput.git@refs/pull/541/head`、`requests`、`flask`、`numpy`、`lxml`、`pygame`、`pywinauto`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：2024-10-22: We supported Docker🐳 for hosting virtual machines on virtualized platforms. Check below for detailed instructions! ｜ 2024-06-15: We refactor the code of environment part to decompose VMware Integration, and start to support other platforms such as VirtualBox, AWS, Azure, etc. Hold tight!；README 佐证：2024-10-22: We supported Docker🐳 for hosting virtual machines on virtualized platforms. Check below for detailed instructions! ｜ 2024-06-15: We refactor the code of environment part to decompose VMware Integration, and start to support other platforms such as VirtualBox, AWS, Azure, etc. Hold tight!（✅README）

### 17. helm

- **仓库**：https://github.com/stanford-crfm/helm ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 3.0k
- **最近更新**：2026-09-01（109 天前）
- **状态**：活跃
- **能力点**：A12 A13 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Holistic Evaluation of Language Models (HELM) is an open source Python framework created by the Center for Research on Foundation Models (CRFM) at Stanford for holistic, reproducible and transparent evaluation of foundation models, including large language models (LLMs) and multimodal models.
- **核心能力特点**：能力拆解：A13 评测 harness：整体评测框架：以统一格式纳管数据集、模型接口与多维指标，覆盖能力、安全与多模态榜单，并提供提示检查界面与排行榜复现流程。 / A12 观测与追踪｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 18. terminal-bench

- **仓库**：https://github.com/harbor-framework/terminal-bench-1 ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 2.6k（较 11-20 +3）
- **最近更新**：2026-07-11（161 天前）
- **状态**：改名→harbor-framework/terminal-bench-1（原 laude-institute/terminal-bench）
- **能力点**：A13 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：A benchmark for LLMs on complicated tasks in the terminal
- **核心能力特点**：能力拆解：A13 终端任务｜吸收路径：🅳
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：>=3.12（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：`authors`、`anthropic`、`asciinema`、`boto3`、`docker`、`openai`、`pandas`、`psycopg2-binary`、`sqlalchemy`、`streamlit`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 client、decryptor、deveval、goose、mcp-server）；镜像含 CUDA 运行时；README 佐证：pip install terminal-bench；README 佐证：pip install terminal-bench（✅README + ✅实测（Dockerfile） + ✅实测（仓库 compose 文件））

### 19. beir-cellar/beir

- **仓库**：https://github.com/beir-cellar/beir ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 2.3k
- **最近更新**：2025-10-16（429 天前，停更风险）
- **状态**：停更429天 ｜ 专项来源 RAG
- **能力点**：A13 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：异构信息检索基准框架（多数据集、多模型统一评测）
- **核心能力特点**：换 embedding / reranker 时的横向尺子；能力拆解：A13 异构信息检索基准框架（多数据集、多模型统一评测）｜吸收路径：🔖
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.9（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux（✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：`license`、`authors`、`maintainers`、`keywords`、`classifiers`、`sentence-transformers`、`pytrec-eval-terrier`、`datasets`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 python:3.6-slim）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：<a href="https://huggingface.co/BeIR">Hugging Face</a> ｜ For **models and datasets**, checkout out **Hugging Face (HF)** page: https://huggingface.co/BeIR（https://huggingface.co/BeIR）.；PyPI 官方包 beir 2.2.0（pip/uv 安装）；README 佐证：<a href="https://huggingface.co/BeIR">Hugging Face</a> ｜ For **models and datasets**, checkout out **Hugging Face (HF)** page: https://huggingface.co/BeIR（https://huggingface.co/BeIR）.（✅README + ✅实测（Dockerfile） + ✅实测（PyPI） + ✅实测（仓库 Dockerfile））

### 20. opendatalab/OmniDocBench

- **仓库**：https://github.com/opendatalab/OmniDocBench ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 2.2k
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：专项来源 RAG
- **能力点**：A13 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：CVPR'25 文档解析综合基准：版面、阅读序、表格、公式、文本多维打分，覆盖中英文/手写/学术/年报等 9 类真实场景
- **核心能力特点**：当前选型第一参考尺子；用它替代"字符识别率"评价任何 VLM/管线；能力拆解：A13 （跨引《开源OCR方案跟踪》§H）文档解析综合基准｜吸收路径：🔖
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.10,<3.12；依赖约束 python=3.10（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、容器化（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`license`、`apted`、`beautifulsoup4`、`evaluate`、`func-timeout`、`Levenshtein`、`loguru`、`lxml`、`matplotlib`、`nltk`、`apted`、`numpy`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：OmniDocBench** is a benchmark for evaluating diverse document parsing in real-world scenarios, featuring the following characteristics: ｜ A pre-built Docker image bundles the exact verified runtime (Python 3.10 conda env + TeX Live 2025 + ImageMagick 7.1.1-47 + Ghostscript 9.55.0).；PyPI 官方包 omnidocbench 0.1.0（pip/uv 安装）；README 佐证：OmniDocBench** is a benchmark for evaluating diverse document parsing in real-world scenarios, featuring the following characteristics: ｜ A pre-built Docker image bundles the exact verified runtime (Python 3.10 conda env + TeX Live 2025 + ImageMagick 7.1.1-47 + Ghostscript 9.55.0).（✅README + ✅实测（PyPI））

### 21. pguso/rag-from-scratch

- **仓库**：https://github.com/pguso/rag-from-scratch ｜ **许可**：MIT ｜ **星标**：⭐ 1.7k
- **最近更新**：2026-03-11（283 天前，停更风险）
- **状态**：停更283天 ｜ 专项来源 RAG
- **能力点**：A13 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：从零实现 RAG：本地模型、无黑盒，逐步拆解
- **核心能力特点**：想搞清"到底在做什么"的最佳路径；也用来验证自研组件的正确性；能力拆解：A13 从零实现 RAG：本地模型、无黑盒｜吸收路径：🔖
- **开发环境**：无可运行环境（资源/文档仓库） ｜ **版本要求**：未检出（资源清单与教程基准类：资源清单/教程/基准/数据包，无运行环境（不需安装与部署）；实证信号：依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：资源清单与教程基准类）
- **运行环境 · 系统平台**：Windows（📘文档）
- **运行环境 · 依赖项**：`boxen@^8.0.1`、`chalk@^5.6.2`、`dotenv@^17.2.3`、`embedded-vector-db@^0.0.4`、`node-fetch@^3.3.2`、`node-llama-cpp@^3.14.2`、`openai@^6.7.0`、`ora@^9.0.0`、`pdf-parse@^2.4.5`、`husky`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：Key concepts:** chunking logic, context windows, granularity trade-offs ｜ examples/05_building_vector_store/01_in_memory_store/；README 佐证：Key concepts:** chunking logic, context windows, granularity trade-offs ｜ examples/05_building_vector_store/01_in_memory_store/（✅README）

### 22. LongMemEval

- **仓库**：https://github.com/xiaowu0162/LongMemEval ｜ **许可**：MIT ｜ **星标**：⭐ 1.3k
- **最近更新**：2026-05-11（222 天前，停更风险）
- **状态**：停更222天
- **能力点**：A8 A13 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Benchmarking Chat Assistants on Long-Term Interactive Memory (ICLR 2025)
- **核心能力特点**：能力拆解：A13 评测 harness：长程记忆基准：500 道高质量问题测信息抽取/多会话推理/知识更新/时序推理/弃答五类能力，属性可控构造带时间戳聊天历史，ICLR 2025 收录。 / A8 长期记忆｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 23. meta-harness-tbench2-artifact

- **仓库**：https://github.com/stanford-iris-lab/meta-harness-tbench2-artifact ｜ **许可**：未检出 ｜ **星标**：⭐ 1.3k
- **最近更新**：2026-03-26（268 天前，停更风险）
- **状态**：停更268天
- **能力点**：A11 A13 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Meta-Harness: 76.4% on Terminal-Bench 2.0 (Claude Opus 4.6)
- **核心能力特点**：能力拆解：A13/A11 Harness 搜索产物：Terminal-Bench 2.0 76.4% 的可复现 artifact｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 24. onyx-dot-app/EnterpriseRAG-Bench

- **仓库**：https://github.com/onyx-dot-app/EnterpriseRAG-Bench ｜ **许可**：MIT ｜ **星标**：⭐ 641
- **最近更新**：2026-09-03（107 天前）
- **状态**：专项来源 RAG
- **能力点**：A13 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：企业内网文档RAG 基准与数据集（真实内部文档形态）
- **核心能力特点**：选型时比公开学术集更贴近生产；可作为私有评测模板；能力拆解：A13 企业内网文档RAG 基准与数据集（真实内部文档形态）｜吸收路径：🔖
- **开发环境**：无可运行环境（资源/文档仓库） ｜ **版本要求**：未检出（资源清单与教程基准类：资源清单/教程/基准/数据包，无运行环境（不需安装与部署）；实证信号：依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：资源清单与教程基准类）
- **运行环境 · 系统平台**：桌面端（🔶推断（按项目形态））
- **运行环境 · 依赖项**：`pydantic`、`openai`、`qdrant-client`、`opensearch-py`、`tiktoken`、`anthropic`、`pyyaml`、`python-dotenv`、`pyarrow`、`braintrust`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：**See here for the latest leaderboard rankings（https://huggingface.co/spaces/onyx-dot-app/EnterpriseRAG-Bench-Leaderboard）.** ｜ Download the dataset from the latest release（../../releases/latest） or HuggingFace（https://huggingface.co/datasets/onyx-dot-app/EnterpriseRAG-Bench）:；README 佐证：**See here for the latest leaderboard rankings（https://huggingface.co/spaces/onyx-dot-app/EnterpriseRAG-Bench-Leaderboard）.** ｜ Download the dataset from the latest release（../../releases/latest） or HuggingFace（https://huggingface.co/datasets/onyx-dot-app/EnterpriseRAG-Bench）:（✅README）

### 25. PRITHIVSAKTHIUR/Super-OCRs-Demo

- **仓库**：https://github.com/PRITHIVSAKTHIUR/Super-OCRs-Demo ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 10
- **最近更新**：2026-09-17（93 天前）
- **状态**：专项来源 OCR
- **能力点**：A13 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：Gradio 多模型 OCR 横评 Demo（DeepSeek-OCR、dots.ocr、GLM-OCR、Paddle 等并排）
- **核心能力特点**：快速看差异、拍板选型的"可视化对比台"；能力拆解：A13 Gradio 多模型 OCR 横评 Demo（DeepSeek-OCR、do｜吸收路径：🔖
- **开发环境**：无可运行环境（资源/文档仓库） ｜ **版本要求**：未检出（资源清单与教程基准类：资源清单/教程/基准/数据包，无运行环境（不需安装与部署）；实证信号：依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：资源清单与教程基准类）
- **运行环境 · 系统平台**：CUDA/ROCm（📘文档）
- **运行环境 · 依赖项**：`flash-attn`、`transformers`、`accelerate`、`peft`、`huggingface_hub`、`qwen-vl-utils`、`sentencepiece`、`opencv-python`、`torch`、`torchvision`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：Python 3.10 or higher. ｜ CUDA-compatible GPU (recommended for bfloat16 models; falls back to CPU).；README 佐证：Python 3.10 or higher. ｜ CUDA-compatible GPU (recommended for bfloat16 models; falls back to CPU).（✅README）

### 26. VirtualLUOUCAS/Wild_OmniDocBench

- **仓库**：https://github.com/VirtualLUOUCAS/Wild_OmniDocBench ｜ **许可**：未声明 ｜ **星标**：⭐ 9
- **最近更新**：2026-05-11（222 天前，停更风险）
- **状态**：停更222天 ｜ 专项来源 OCR
- **能力点**：A13 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：实拍（手机拍屏、倾斜、反光）文档解析鲁棒性基准
- **核心能力特点**：补 OmniDocBench 的"脏数据"盲区；移动端场景重点看它；能力拆解：A13 实拍（手机拍屏、倾斜、反光）文档解析鲁棒性基准｜吸收路径：🔖
- **开发环境**：无可运行环境（资源/文档仓库） ｜ **版本要求**：未检出（资源清单与教程基准类：资源清单/教程/基准/数据包，无运行环境（不需安装与部署）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：资源清单与教程基准类）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：<a href="https://huggingface.co/datasets/VirtualLUO/Wild_OmniDocBench/blob/main/README_ZH.md">中文版</a> • ｜ <a href="https://huggingface.co/datasets/VirtualLUO/Wild_OmniDocBench">HuggingFace</a>；README 佐证：<a href="https://huggingface.co/datasets/VirtualLUO/Wild_OmniDocBench/blob/main/README_ZH.md">中文版</a> • ｜ <a href="https://huggingface.co/datasets/VirtualLUO/Wild_OmniDocBench">HuggingFace</a>（✅README）

### 27. shijincai/fast360

- **仓库**：https://github.com/shijincai/fast360 ｜ **许可**：未声明 ｜ **星标**：⭐ 5
- **最近更新**：2025-08-18（488 天前，停更风险）
- **状态**：停更488天 ｜ 专项来源 OCR
- **能力点**：A13 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**："开源 OCR 竞技场"免登录单页工具，一批样张并跑出结果
- **核心能力特点**：内部选型会现场比选；能力拆解：A13 "开源 OCR 竞技场"免登录单页工具｜吸收路径：🔖
- **开发环境**：无可运行环境（资源/文档仓库） ｜ **版本要求**：未检出（资源清单与教程基准类：资源清单/教程/基准/数据包，无运行环境（不需安装与部署）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：资源清单与教程基准类）
- **运行环境 · 系统平台**：命令行工具、CUDA/ROCm（✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：Redis、CUDA/ROCm 加速环境（📘文档）
- **运行环境 · 部署要求**：README 佐证：**Environment Hell:** Each model has its own unique conda environment, Python version, and CUDA dependencies. Switching between them for testing is time-consuming and exhausting. ｜ 🎯 Our Solution: A Dynamic, Hands-On Testing Platform；README 佐证：**Environment Hell:** Each model has its own unique conda environment, Python version, and CUDA dependencies. Switching between them for testing is time-consuming and exhausting. ｜ 🎯 Our Solution: A Dynamic, Hands-On Testing Platform（✅README）

### 28. CoverAgent

- **仓库**：https://github.com/qodo-ai/CoverAgent ｜ **许可**：未检出 ｜ **星标**：⭐ —
- **最近更新**：未检出（仓库已退场或无提交记录，以官方仓库活动为准）
- **状态**：仓库未找到(404)
- **能力点**：A13 ｜ **归属**：A · Agent 执行循环与工程能力
- **项目详情**：A13 单测生成（仓库已移除）
- **核心能力特点**：能力拆解：A13 单测生成（仓库已移除）｜吸收路径：—
- **开发环境**：无可运行环境（资源/文档仓库） ｜ **版本要求**：未检出（文档规范与技能集合类：协议规范 / 技能与指令集合 / 已退场仓库，无运行环境；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：文档规范与技能集合类）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）
