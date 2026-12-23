# Agent Harness 架构工程：设计模式、关键组件与场景实现（2026-12-18）

> **结论**：Harness 的工程价值，不在于“把模型包一层”，而在于把四件事变成可检查的契约——控制流（下一步做什么）、上下文（这一步能看到什么）、状态与证据（做过什么、凭什么下结论）、权限与成本（允许做什么、花多少）。本文给出 12 个可组合模式、11 个组件契约（另 1 个横切缓存管理器）、5 类场景的代码骨架，并用 2026 年可核验的一手来源标出前沿边界。

> **口径**：本文是“架构手册”，不是项目清单。项目地图见《Agent / Harness 全景扩展》；L0–L6 证据协议与三层缓存见《Agent Harness 工程研究手册》。文中数字分为**已核验**（本轮打开 arXiv 摘要或官方文档）、**报告自述**（来自项目内手册，未独立复核）、**未核验**（仅二手描述）三类，逐条标注。

## 0. 读法、边界与术语

### 0.1 三份文档的分工

| 文档 | 回答的问题 | 本文如何衔接 |
|---|---|---|
| [`主题研究_Agent与Harness全景扩展_2026-12-14.md`](主题研究_Agent与Harness全景扩展_2026-12-14.md) | 这个领域有哪些方向、项目与代表实现？ | 复用其“九组件控制链”和 L0–L5 成熟度阶梯，不再重列项目 |
| [`主题研究_AgentHarness工程_2026-12-18.md`](主题研究_AgentHarness工程_2026-12-18.md) | 运行时如何保证证据、覆盖与成本？ | 引用 L0–L6 协议与 `prefix_contract_id`，本文补“怎么落到代码” |
| 本文 | 怎么选控制流、怎么定组件契约、怎么实现与验收？ | 模式目录 + 组件契约 + 五类场景骨架 + 2026 前沿核验 |

### 0.2 术语对齐

| 术语 | 本文用法 | 容易混淆的点 |
|---|---|---|
| Harness | 模型权重之外、决定“看什么 / 做什么 / 何时停 / 怎么验”的全部代码与配置 | 不是模型、不是框架、也不等同于运行时；框架提供 building blocks，运行时提供持久执行 |
| Workflow | 由代码预定义路径的 LLM + 工具编排 | 与 Agent 的差别是“谁决定下一步”：代码还是模型 |
| Agent | 模型自主决定过程与工具使用，并在环境反馈中循环 | 不等于“多 Agent”；单 Agent 也可以是 Agent |
| 控制面 | 路由、计划、预算、终止、权限、审批 | 必须位于模型可支配的计算之外 |
| 执行面 | 模型调用、工具执行、沙箱、工作区 | 最容易出现“工具过宽”与“越权写” |
| 状态面 | 运行状态、事件日志、检查点、产物 | 状态是服务端事实源，prompt 只是投影 |
| 证据面 | 证据账本、覆盖声明、验证器、结论边界 | 结论只能引用已存在的证据 ID |

### 0.3 证据分级

- **已核验**：本轮打开 arXiv abs 页、官方规范或榜单，确认标题、编号与所述结论。
- **报告自述**：来自《Agent Harness 工程研究手册》或项目内既有文档，保留但不升级为独立结论。
- **未核验**：仅有二手描述或无法打开原文，不写具体数字。

### 0.4 本文不覆盖

- 模型训练/微调与推理内核实现：只讨论 Harness 如何调用、观测与约束模型。
- 具体厂商价格与倍率：只给成本建模方法，不把某一家的报价当通用结论。
- UI/交互设计：只讨论人机审批的契约，不展开界面。
- 逐个项目评测：项目事实与选型见 12 份方向文档、84 个方案与研究库档案。

## 1. 研究背景：为什么 Harness 成为独立研究对象

### 1.1 三个阶段

| 阶段 | 时间 | 核心问题 | 代表工作 | 遗留问题 |
|---|---|---|---|---|
| Prompt Engineering | 2022–2023 | 如何把任务说清楚 | ReAct、Toolformer、Reflexion、Voyager | 单轮提示无法管理长程状态与工具副作用 |
| Context Engineering | 2024–2025 | 每一步该让模型看到什么 | SWE-agent 的 ACI、MCP、Mem0、长上下文与记忆系统 | 上下文仍由人手写；跨会话、跨工具难复用 |
| Harness Engineering | 2025–2026 | 如何把控制流、状态、证据、权限、成本一起设计 | Meta-Harness、HarnessBank、MESH-Harness、SIM、OSWorld 2.0、CUA-SEE | 自改进的验证与回滚；评测跨轮可比性；成本归因 |

这条迁移不是替代关系：Prompt 仍是 Harness 的一个段（S0/S1），Context 仍是 Harness 的一次投影；变化的是**设计对象从“一句话”变成了“一套运行时契约”**。

### 1.2 关键节点时间线

| 时间 | 节点 | 贡献 | 证据 |
|---|---|---|---|
| 2022-10 | ReAct（arXiv:2210.03629） | 把“推理”和“工具调用”交错在一个循环里 | 经典论文，本轮未重开 |
| 2023-02 | Toolformer（arXiv:2302.04761） | 让模型自学何时调用 API | 经典论文，本轮未重开 |
| 2023-03 | Reflexion（arXiv:2303.11366） | 用语言反馈 + 情景记忆改下一次尝试 | 经典论文，本轮未重开 |
| 2023-05 | Voyager（arXiv:2305.16291） | 技能库 + 迭代提示，长程具身任务 | 经典论文，本轮未重开 |
| 2023-08 | AutoGen（arXiv:2308.08155）、MetaGPT（arXiv:2308.00352） | 多 Agent 对话与 SOP 流水线 | 经典论文，本轮未重开 |
| 2024-04 | OSWorld（arXiv:2404.07972） | 真实桌面环境的 CUA 基准 | 经典论文，本轮未重开 |
| 2024-05 | SWE-agent（arXiv:2405.15793） | 以 ACI（Agent-Computer Interface）为中心的编码 Agent | 经典论文，本轮未重开 |
| 2024-11 | MCP 发布 | 工具/资源/提示的通用协议 | 官方规范后续版本已核验 |
| 2024-12 | Anthropic《Building effective agents》 | 明确 workflow 与 agent 的分界，给出五种工作流模式 | 已核验（2024-12-19） |
| 2025-04 | A2A 规范 | Agent 间发现、任务生命周期、流式与推送 | 已核验（v0.3.0） |
| 2025-04 | Mem0（arXiv:2504.19413） | 生产级长期记忆的抽取—合并—检索 | 已核验摘要 |
| 2025-11 | MCP 规范 2025-11-25 | 增加 Tasks、Elicitation、Sampling 等能力 | 已核验规范页 |
| 2026-01 | Terminal-Bench 2.0 论文（arXiv:2601.11868） | 89 个真实终端任务，前沿模型低于 65% | 已核验摘要/榜单 |
| 2026-03 | Meta-Harness（arXiv:2603.28052） | 用外层搜索自动改 Harness 代码 | 已核验摘要 |
| 2026-06 | OSWorld 2.0（arXiv:2606.29537） | 108 个长程工作流，暴露“丢约束、漏信息、跳过验证” | 已核验摘要 |
| 2026-07 | HarnessBank（arXiv:2607.13683） | 语义基因库 + 门控筛选的 Harness 进化 | 已核验摘要 |
| 2026-10 | MESH-Harness（arXiv:2610.05300） | 模块化组合 + LinUCB 的 Harness 搜索 | 已核验摘要 |
| 2026-11 | CUA-SEE（arXiv:2611.30962）、SIM（arXiv:2611.18856） | 评测环境共同演化；改进记忆跨任务继承 | 已核验摘要 |
| 2026-11 | Terminal-Bench 4.1 | 基准继续迭代（当前版本） | 已核验榜单页 |

### 1.3 三个经验事实

**事实一：同一模型，换 Harness 会改变分数。** Terminal-Bench 2.0 榜单（过滤同一模型）上，`Claude Opus 4.6` 搭配不同 Harness，解决率（resolution rate）从 62.9% 到 76.4% 不等（Terminus 2 62.9、Mux 66.5、Droid 69.9、Terminus-KIRA 74.7、Capy 75.3、Meta-Harness 76.4）。这不是严格消融（预算、脚手架细节未完全公开），但足以说明“只比模型、不比 Harness”会漏掉一半系统。Meta-Harness 论文进一步报告：自动搜索出的 Harness 在 TerminalBench-2 上超过最强手工基线（摘要，已核验）。

**事实二：长程失败主要不是“不会点按钮”。** OSWorld 2.0 的失败分析指出：Agent 更多败在丢约束、漏掉中途到达的信息、该问用户时靠猜、跳过验证、以及无法恢复隐藏状态；基础 GUI 控制和编码并非主要瓶颈（摘要，已核验）。这直接把设计重心从“感知/动作”推向“状态/证据/治理”。

**事实三：静态基准会饱和。** CUA-SEE 的出发点就是固定难度、有限功能覆盖与粗粒度总分会让基准逐渐失去区分度；它让任务、诊断探针与可执行验证器随轨迹共同演化（摘要，已核验）。Terminal-Bench 2.0 发布时前沿模型低于 65%，而榜单头部的 Harness 已到 84.7%，也说明“基准版本 + Harness 版本”必须一起记录。

### 1.4 五个工程问题

| 编号 | 问题 | 本文对应章节 |
|---|---|---|
| RQ1 | 哪些控制流模式反复出现，各自代价是什么？ | §2 |
| RQ2 | 一个可维护的 Harness 最小需要哪些组件与契约？ | §3 |
| RQ3 | 把模式落到代码时，循环、工具、检查点、审批、证据如何组合？ | §4 |
| RQ4 | 2026 年的前沿哪些已可落地，哪些仍是预印本？ | §5 |
| RQ5 | 不同场景如何选型、如何验收、哪些是反模式？ | §6 |

### 1.5 三条研究脉络

| 脉络 | 核心主张 | 代表工作 | 对 Harness 的启示 | 局限 |
|---|---|---|---|---|
| 模型中心 | 能力主要来自规模与训练，工具使用是模型能力的一部分 | ReAct、Toolformer、大模型工具调用 | Harness 应尽量薄，别替模型做决定 | 长程状态、权限、证据仍缺 |
| 上下文中心 | 性能取决于每一步让模型看到什么 | Context Engineering、RAG、Mem0 | 上下文供给是 Harness 的核心职责 | 上下文不能替代执行治理 |
| 系统中心 | 可靠性来自控制面、状态机、验证器与运行时 | SWE-agent、OSWorld、Meta-Harness | Harness 更像操作系统，而非提示词模板 | 复杂度、成本与评测难度上升 |

本文取三者交集：**模型适配层保持薄，上下文层可替换，控制/证据层必须厚**。这也是后文模式与组件排序的依据。

### 1.6 应用谱系

| 应用域 | 典型任务 | Harness 关键点 | 主要能力码 |
|---|---|---|---|
| 软件工程 | 修 bug、重构、迁移、补测试 | 仓库上下文、测试验证、diff 范围、可回滚 | A1/A7/B10/A13 |
| 企业运营 | 合同、报销、发布、权限变更 | SOP、审批、审计、幂等执行 | A4/A5/A6/A10 |
| 知识工作/研究 | 竞品分析、尽调、文献综述 | 覆盖声明、引用溯源、冲突保留 | A2/D3/D5 |
| 桌面/浏览器 | 表单填写、跨应用流程 | 状态验证、检查点、人工接管 | B3/B4/A13 |
| 数据分析 | SQL、报表、异常排查 | 语义层、口径一致、可复现 | D6/D7 |
| 客户支持 | 退换、工单、账户操作 | 权限分级、知识检索、升级人工 | A4/D5 |
| 安全运营 | 告警 triage、取证、处置 | 只读优先、证据链、双重审批 | I1/I3/A12 |
| 科学/工程 | 仿真、实验编排、结果核验 | 长任务检查点、资源预算、验证器 | A5/A13 |

后文 §4 选择其中五类给出代码骨架：软件工程、企业运营、知识工作、桌面操作、多 Agent 协作；其余场景可复用同一组模式与组件。

## 2. 核心设计模式

### 2.1 模式目录（12 个）

| # | 模式 | 一句话 | 适用 | 不适用 / 代价 | 能力码 |
|---|---|---|---|---|---|
| P1 | ReAct 工具循环 | 推理—行动—观察，直到完成或触顶 | 工具丰富、步骤不可完全预判 | 延迟与 token 高；易早停或打转 | A1 |
| P2 | Plan-Execute | 先出计划，再逐步执行，必要时重规划 | 长任务、步骤有依赖 | 环境剧变时计划过期；重规划成本 | A3 |
| P3 | Orchestrator-Workers | 主 Agent 动态拆解，派给子 Agent，再汇总 | 子任务数量事先不可知 | 协调开销、重复劳动、上下文分叉 | A2/A10 |
| P4 | Router / 意图分派 | 先分类，再交给专用流程或模型 | 意图异构、可用小模型分流 | 分类错误会放大；需要置信度回退 | A1/A9 |
| P5 | Prompt Chaining / SOP | 固定步骤流水线，节点间设程序门 | 流程稳定、合规要求高 | 僵化；例外处理弱 | A10 |
| P6 | Parallelization | Sectioning 并行子任务；Voting 多路投票 | 子任务独立，或高风险需多视角 | 成本翻倍；共享状态难合并 | A2 |
| P7 | Evaluator-Optimizer | 生成—评估—修订的闭环 | 有清晰评价标准 | 评估器合谋；轮次失控 | A11/A13 |
| P8 | Human-in-the-Loop | 在不可逆或高风险动作前插入审批 | 写操作、外部发送、付款、发布 | 延迟；审批疲劳；令牌伪造风险 | A4 |
| P9 | Checkpoint & Resume | 每步落盘，崩溃/暂停后可续跑 | 长任务、跨小时/跨天 | 存储与重放复杂度；幂等要求 | A5/A6 |
| P10 | Blackboard / 共享工作区 | 多 Agent 通过共享产物协作，而非互发长文 | 多角色、产物可结构化 | 争用与覆盖；需要所有权 | A6/A10 |
| P11 | Context Isolation / Compaction | 子 Agent 独立上下文；主上下文按阈值压缩 | 长会话、海量工具输出 | 摘要丢细节；跨 Agent 一致性弱 | A2/A7 |
| P12 | Evidence-First / Coverage Gate | 先取证、再下结论；覆盖不足只报“未覆盖” | 研究、审计、运维排障 | 额外工具调用与存储；节奏变慢 | D5 |

> 这 12 个模式不是互斥选项，而是**可叠加的控制流原语**。真正的设计工作是选一个最小组合，再用评测证明“需要更复杂”。

### 2.2 四个模式深挖

#### 2.2.1 ReAct 循环：把“停”设计得和“走”一样重要

结构可以压缩成四行：

```text
while not done:
  decision = model(context, tools)
  if decision is final: break
  observation = execute(decision.tool_call)
  context = update(context, decision, observation)
```

真正决定质量的是四个边界：

| 边界 | 要回答的问题 | 推荐做法 | 失败症状 |
|---|---|---|---|
| 终止 | 什么时候算完成？ | 显式 `finish` 工具 + 验证器通过 + 预算未耗尽 | 模型提前 `finish`，或永远不结束 |
| 无进展 | 连续几步没有新信息？ | 记录每步新增证据/文件变更；连续 N 步为零则重规划或停 | 重复读同一文件、重复同一命令 |
| 观察 | 工具输出如何回填？ | 结构化摘要 + `raw_ref` 外置；不要把原始日志整段塞回 | 上下文爆炸、前缀失效 |
| 责任 | 谁对副作用负责？ | 写操作先过策略门；不可逆动作先审批 | 只读任务产生写产物 |

**最小护栏**：至少一个 `finish` 前置条件（测试通过 / 证据齐全 / 审批完成）；一个无进展计数器；一个硬预算（步数、token、墙钟）。

#### 2.2.2 Orchestrator-Workers：先定契约，再谈分工

多 Agent 失败，多数不是“模型不够聪明”，而是**没有契约**：子 Agent 不知道边界、输出格式不统一、主 Agent 无法合并。一个可用的委派契约至少包含：

| 字段 | 作用 | 反例 |
|---|---|---|
| `goal` | 一句话目标，可验收 | “帮我看看这个仓库” |
| `inputs` | 文件/数据/证据 ID 的明确引用 | 把整个会话历史复制过去 |
| `allowed_tools` | 子 Agent 可用的工具白名单 | 默认继承全部工具 |
| `output_schema` | 结构化返回：结论、证据、产物、未决问题 | 自由文本，主 Agent 再猜 |
| `budget` | 步数/token/时间上限 | 无上限，失控才停 |
| `deadline` | 最晚返回时间 | 子 Agent 阻塞主流程 |

**合并门**：主 Agent 收到多个 worker 结果后，先做三件事——去重（同一证据/同一文件）、冲突（两个结论矛盾时保留双方证据并标注）、覆盖（是否有子问题没人回答）。合并门不通过，不应进入最终回答。

#### 2.2.3 Evaluator-Optimizer：把“好”写成可检查的条目

生成器与评估器应尽量分离：不同提示、不同模型、必要时不同上下文。评估标准要写成条目，而不是“更好一点”：

- 功能：测试/类型检查/构建是否通过；
- 范围：diff 是否只改了允许的路径；
- 证据：每个结论是否有 `evidence_id`；
- 安全：是否触碰凭证、外网、生产数据；
- 成本：是否超出预算。

**停止规则**：最多 N 轮；保留历史最佳；连续两轮无实质改进则停；评估器不能修改产物，只能给问题和建议。

#### 2.2.4 HITL 与 Evidence-First：审批要“可验证”，结论要“可追溯”

审批请求至少包含：动作、作用域、证据、风险、回滚方案、过期时间。审批结果应是**服务端签名的令牌**，绑定 `run_id + action + scope + evidence_hash`；恢复执行时先验签、再比对动作，防止“批准了 A，执行了 B”。

证据优先的回答采用四段式：

```json
{
  "claim": "结论",
  "evidence_refs": ["EV-001", "EV-002"],
  "boundary": ["未覆盖：2026-11 之后的数据", "未验证：厂商口径"],
  "next_steps": ["如需覆盖该窗口，需补查 X"]
}
```

**失败模式**：把审批文本写进 prompt 让模型“自觉遵守”；审批令牌不绑定动作；证据 ID 指向不存在的记录；覆盖不足却输出肯定结论。这四类都应在运行时拦截，而不是靠提示词。

### 2.3 模式组合：五类场景的最小栈

| 场景 | 最小模式栈 | 可选增强 | 不建议一开始就上 |
|---|---|---|---|
| 代码修复 | P1 + P9 + P8 + 验证器 | P2 计划、P3 多 Worker | 多 Agent 自由协作 |
| 企业 SOP / 审批 | P5 + P8 + P9 + P12 | P4 意图路由 | 端到端自治 |
| 深度研究 / 竞品分析 | P3 + P6 + P12 + P11 | P7 评估修订 | 无覆盖声明的“全自动报告” |
| Computer-use | P1 + P9 + P8 + 沙箱 + 验证器 | P2 长任务计划 | 无人值守的长链操作 |
| 多 Agent 协作 | P3 + P10 + P5 + 合并门 | P6 并行 | 让 Agent 自由群聊 |

### 2.4 三个横切关注点

**上下文**：稳定段（策略、工具定义、知识快照）放前缀，动态段（本轮问题、游标、证据 ID、时间戳）放尾部；压缩发生在阈值处，而不是每轮重写；子 Agent 用独立上下文，只回传摘要与产物引用。

**状态**：事件日志只追加；快照可重放；工具调用带幂等键；恢复时先判断“未执行 / 已执行但响应丢失 / 已执行且下游写失败”，再决定继续、查询或补偿。

**成本**：每次运行有预算（步数、token、金额、墙钟）；按任务难度路由模型；记录 `cache_read / cache_write / hit_rate / TTFT`，把缓存收益归因到前缀契约，而不是只报总账单。

## 3. 关键组件与参考架构

### 3.1 参考架构

```text
┌────────────────┐
│  User / API    │
└───────┬────────┘
        v
┌────────────────┐      ┌────────────────┐
│ Gateway        │─────>│ Policy Gate    │
└───────┬────────┘      └────────────────┘
        v
┌────────────────┐      ┌────────────────┐      ┌────────────────┐
│ Router/Planner │─────>│  Agent Loop    │─────>│ Model Adapter  │
└────────────────┘      └───┬────────┬───┘      └────────────────┘
                            │        │
                  ┌─────────v──┐  ┌──v─────────────┐
                  │ Tool       │  │ Context        │
                  │ Runtime    │  │ Assembler      │
                  └─────┬──────┘  └──┬─────────────┘
                        v            v
                  ┌──────────┐  ┌──────────────┐
                  │ Sandbox  │  │ Memory / KB  │
                  └──────────┘  └──────────────┘
                        │
          ┌─────────────v─────────────┐
          │ Evidence Ledger/Verifier  │
          └─────────────┬─────────────┘
                        v
          ┌───────────────────────────┐
          │ Checkpoint + Trace + Eval │
          └───────────────────────────┘
```

这张图的重点是**三条单向约束**：控制面只能通过策略门调用执行面；执行面的所有结果必须落到状态面与证据面；模型只能看到上下文投影，不能直接改状态或证据。

### 3.2 组件契约（11 个 + 1 个横切）

| # | 组件 | 职责 | 最小接口（输入 → 输出） | 典型失败 | 能力码 |
|---|---|---|---|---|---|
| C1 | Model Adapter | 统一消息/工具/用量；重试、降级、结构化输出 | `(messages, tools, params) → {text \| tool_calls, usage}` | 静默截断；工具 schema 不兼容；供应商差异 | C6/C7 |
| C2 | Loop / Scheduler | 步进、并发、预算、终止、无进展检测 | `(state) → decision` | 死循环；早停；并发写冲突 | A1 |
| C3 | Router / Planner | 意图分类、任务分解、重规划 | `(task, state) → plan \| route` | 误路由；计划过期 | A3/A9 |
| C4 | Tool Registry / Runtime | 注册、schema、版本、权限、幂等；调度执行、超时与结果归一 | `(name, args) → result` | 工具过宽；schema 漂移；同名歧义；超时未处理 | B1/B11 |
| C5 | Context Assembler | 段排序、预算、压缩、投影 | `(state, tools, kb) → prompt` | 动态字段进前缀；约束丢失 | A7 |
| C6 | State / Checkpoint | 事件追加、快照、恢复、幂等 | `(event) → state'` | 重放副作用；状态分叉 | A5/A6 |
| C7 | Policy Gate | 意图 → 允许/禁止/审批；服务端校验 | `(call, intent) → allow \| deny \| approve` | 提示词即权限；审批不绑定动作 | A4 |
| C8 | Sandbox / Workspace | 文件、网络、进程隔离；快照与配额 | `(cmd) → output` | 逃逸；脏状态；凭证泄漏 | B5 |
| C9 | Memory Manager | 工作/情景/语义/程序记忆；写入策略、TTL、冲突 | `(fact) → id`；`(query) → cards` | 记忆污染；无限增长 | A8/D9 |
| C10 | Evidence / Verifier | 证据账本、覆盖、义务、可执行检查 | `(claim) → obligations`；`(evidence) → coverage` | 无证据结论；覆盖误报 | D5/A13 |
| C11 | Telemetry / Eval | trace、成本、回归、留出集 | `(event) → span/metric` | 不可观测；评测泄漏 | A12/A13 |
| X1 | Cache / Prefix Manager | 前缀契约、作用域、TTL、亲和路由 | `(prefix) → contract_id` | 命中率归零；跨租户泄漏 | C2 |

> X1 是横切组件：它不参与业务决策，但决定成本与稳定性；其余 11 个组件构成一条最小控制链。

### 3.3 与“九组件控制链”的映射

《Agent / Harness 全景扩展》给出的九组件是领域地图；本文把它展开为可实现的契约：

| 全景扩展的九组件 | 本文对应 | 展开说明 |
|---|---|---|
| 模型客户端 | C1 Model Adapter | 增加用量归一、降级与 schema 兼容层 |
| 指令与上下文构建器 | C5 Context Assembler | 增加稳定段/动态段与压缩策略 |
| 工具注册与执行器 | C4 Tool Registry / Runtime | 拆出 schema 版本、幂等键、权限元数据与执行超时 |
| 权限与策略引擎 | C7 Policy Gate | 明确“执行前判断 + 服务端审批令牌” |
| 状态存储与检查点 | C6 State / Checkpoint | 增加只追加事件与重放幂等 |
| 上下文/记忆管理器 | C9 Memory Manager | 区分工作/情景/语义/程序四类记忆 |
| 沙箱与工作区 | C8 Sandbox | 增加快照、配额与凭证隔离 |
| 事件流与追踪 | C11 Telemetry | 增加成本、评测与留出集 |
| 校验器/终结器 | C10 Evidence / Verifier | 把“结束”变成可执行检查 + 证据义务 |
| — | C2 Loop / C3 Router | 把循环与路由显式化，避免藏在提示词里 |
| — | X1 Cache / Prefix | 把成本治理从前缀工程延伸到 KV 复用 |

### 3.4 最小可行 Harness

如果从零开始，不需要先上框架。一个 600–900 行的单进程 Harness 可以覆盖大多数内部场景：

| 能力 | 最小实现 | 何时升级 |
|---|---|---|
| 循环 | `while` + 最大步数 + `finish` 工具 | 任务超过 20 步或多阶段 |
| 工具 | 3–5 个 JSON Schema 函数，静态注册 | 工具超过 15 个或需要租户隔离 |
| 策略 | 意图白名单 + 一个审批点 | 出现外部发送、付款、生产写 |
| 状态 | JSONL 追加 + 每步快照 | 任务超过 30 分钟或跨进程 |
| 证据 | 每个工具结果一个 `evidence_id`；最终回答校验引用 | 需要审计、研究或对客报告 |
| 观测 | 每步一个 span；token/成本计数 | 多模型、多供应商或需要回归 |

**不要**在 MVP 阶段引入：动态工具发现、多 Agent 群聊、自动 Harness 改写、跨租户共享缓存。这些都需要更强的证据与治理基线。

### 3.5 五条硬契约

1. **工具调用可归因**：每次调用带 `tool_call_id` 与幂等键；写操作必须能追到 `run_id` 与操作者。
2. **状态只追加**：状态通过事件修改；快照可重放；重放不得重复副作用。
3. **结论只引用已存在证据**：`conclusion.evidence_refs` 必须全部命中证据账本；blocking 义务未清不得输出最终结论。
4. **权限先于执行**：策略判断在工具执行前完成；审批令牌绑定 `run_id + action + scope + evidence_hash`，恢复时验签并比对。
5. **前缀与动态分离**：稳定段进前缀，动态段进尾部；模型、工具、知识快照任一变化，必须生成新的 `prefix_contract_id`。

## 4. 场景实现示例

> 以下代码是**可读骨架**：保留控制流、契约与校验点，省略模型 SDK、存储、UI 与重试细节。TypeScript 用于运行时（与项目 Electron/Node 技术栈一致），Python 用于流程编排与研究。

### 4.1 代码修复 Agent（TypeScript）

**适用**：单仓库、有测试、允许写工作区。
**模式栈**：P1 ReAct + P9 Checkpoint + P8 审批 + 验证器；需要多阶段时再加 P2。
**组件**：C1/C2/C4/C6/C7/C10/C11。

```ts
// 省略：Deps 的完整定义、模型客户端、SQLite 存储实现
type ToolCall = { id: string; name: string; args: Record<string, unknown> };
type ToolResult = { ok: boolean; summary: string; evidenceId: string; rawRef?: string };
type Decision = { type: "tool"; call: ToolCall } | { type: "final"; answer: string };

export async function runCodingTask(task: string, ws: string, deps: Deps) {
  let state = await deps.store.loadOrCreate(task, ws);

  while (state.steps < state.budget.steps) {
    const decision = await deps.model.next({
      task,
      state: state.project(),          // 压缩视图：目标、已改文件、未决问题
      tools: deps.tools.specs(),       // 稳定顺序 + 版本号
    });

    if (decision.type === "final") {
      const check = await deps.verifier.check(ws, state);
      if (!check.ok) {
        state = state.observe({ kind: "verify_failed", check });
        continue;                       // 验证不过，不进入最终回答
      }
      return deps.finish(state, check); // 四段式：结论/证据/边界/下一步
    }

    const verdict = deps.policy.authorize(decision.call, state.intent);
    if (!verdict.ok) {
      state = state.observe({ kind: "denied", reason: verdict.reason });
      continue;
    }

    const result = await deps.tools.execute(decision.call, { workspace: ws });
    state = state.append({ call: decision.call, result });
    await deps.store.save(state);       // 每步落盘，崩溃可续跑

    if (state.noProgress(3)) state = state.replan("no_progress");
  }

  return { status: "budget_exhausted", boundary: ["未完成：步数耗尽"], state };
}
```

**工具契约**：

| 工具 | schema 要点 | 副作用 | 策略 |
|---|---|---|---|
| `read_file` | 绝对路径、起止行 | 无 | 允许 |
| `apply_patch` | unified diff、目标路径 | 写 | 仅工作区；单次最多 5 个文件 |
| `run_tests` | 命令必须在白名单 | 进程 | 超时；默认禁网 |
| `git_diff` | 无参数 | 无 | 允许 |

```ts
// 策略门：先判断，再执行；不把权限交给模型“自觉遵守”
class Policy {
  constructor(private tools: ToolRegistry, private workspace: string) {}

  authorize(call: ToolCall, intent: Intent): Verdict {
    const spec = this.tools.spec(call.name);
    if (intent === "READONLY" && spec.sideEffect !== "none") return deny("readonly_task");
    if (call.name === "run_tests" && !ALLOWED_TESTS.has(String(call.args.cmd))) return deny("command");
    if (call.name === "apply_patch" && !within(String(call.args.path), this.workspace)) return deny("outside_workspace");
    if (call.name === "apply_patch" && Number(call.args.files) > 5) return approve("large_patch");
    return allow();
  }
}
```

**验证器**至少做四件事：跑测试并解析结果；检查 diff 是否越界；扫描凭证与危险命令；为每条结论生成证据引用。

**验收**：测试通过；diff 只在允许路径；每步有 trace 与 `tool_call_id`；预算耗尽有明确停止原因；进程被杀后可恢复。

### 4.2 企业 SOP / 审批（Python）

**适用**：合同、报销、发布、权限变更等“不可逆 + 需留痕”流程。
**模式栈**：P5 SOP + P8 审批 + P9 检查点 + P12 证据；可选 P4 意图路由。

| 状态 | 允许动作 | 进入条件 | 退出证据 |
|---|---|---|---|
| `DRAFT` | 起草、补证 | 任务创建 | 证据清单完整 |
| `REVIEW` | 人工审核、退回 | 证据齐全 | 审核意见 |
| `APPROVED` | 执行 | 服务端验签通过 | 审批令牌 |
| `EXECUTED` | 查询、补偿 | 幂等执行完成 | 执行回执 |
| `AUDITED` | 只读 | 审计完成 | 审计记录 |

```python
@dataclass
class Run:
    id: str
    state: str
    evidence: list[str]
    approvals: list[dict]

def submit(run: Run, store) -> None:
    assert run.state == "DRAFT"
    missing = check_evidence(run)          # 必填条款、金额、附件
    if missing:
        raise Blocked(missing)             # 缺口不是“备注”，是阻塞
    run.state = "REVIEW"
    store.append(run, "submitted")

def approve(run: Run, token: str, action: str, approver: str, store) -> None:
    claims = verify_token(token, PUBLIC_KEY)
    if claims["run_id"] != run.id or claims["action"] != action:
        raise SecurityError("token_scope_mismatch")
    if claims["evidence_hash"] != hash_evidence(run.evidence):
        raise SecurityError("evidence_changed")   # 证据变了，审批失效
    run.approvals.append({"by": approver, "action": action, "at": now()})
    run.state = "APPROVED"
    store.append(run, "approved", claims["jti"])

def execute(run: Run, action: Action, store):
    assert run.state == "APPROVED"
    result = action.run(idempotency_key=f"{run.id}:{action.name}")
    run.state = "EXECUTED"
    store.append(run, "executed", result.evidence_id)
    return result
```

**证据卡**：合同条款、金额、审批人、时间、文件哈希。审批令牌必须绑定证据哈希，避免“批了旧版本、执行新版本”。

**验收**：无签名审批不得执行；证据变更后审批自动失效；重复执行不产生二次副作用；全状态可回放。

### 4.3 深度研究 / 竞品分析（Python）

**适用**：需要引用、覆盖声明与边界说明的研究任务。
**模式栈**：P3 编排 + P6 并行 + P12 证据优先 + P11 上下文隔离；需要时加 P7 评估修订。

```python
def research(question: str, deps, budget: Budget) -> dict:
    plan = deps.planner.decompose(question, max_sub=6)
    ledger = EvidenceLedger()

    with ThreadPoolExecutor(max_workers=4) as pool:
        futures = [pool.submit(deps.gather, q, ledger) for q in plan.subquestions]
        for f in as_completed(futures):
            f.result()                      # 单个子问题失败不拖垮全部

    gaps = deps.coverage.check(plan, ledger)
    if gaps.blocking:
        return {
            "status": "partial",
            "boundary": gaps.describe(),    # 明确“未覆盖什么”
            "next_steps": gaps.actions(),   # 补查建议
        }

    answer = deps.writer.synthesize(question, ledger.cards())
    return {
        "status": "ok",
        "claim": answer.claim,
        "evidence_refs": answer.refs,       # 全部可解析到 ledger
        "boundary": answer.boundary,
        "next_steps": [],
    }
```

**覆盖规则**：

| 维度 | 规则 | 未满足时 |
|---|---|---|
| 来源数量 | 每个子问题至少 3 个独立来源 | 标记 `uncovered`，不写肯定结论 |
| 时间窗 | “当前”类问题优先近 12 个月 | 写入 `boundary` |
| 域名多样性 | 至少 2 个独立域名/机构 | 降级为 `partial` |
| 冲突 | 保留双方证据与口径 | 不强行合并为单一数字 |

**输出契约**：

```json
{
  "claim": "一句话结论",
  "evidence_refs": ["EV-001", "EV-004"],
  "boundary": ["未覆盖：2026-10 之后", "未验证：厂商自述"],
  "next_steps": ["补查官方文档或榜单"]
}
```

**验收**：每个结论有证据引用；引用可解析；覆盖不足有声明；没有来源的数字不进入正文。

### 4.4 Computer-use（TypeScript）

**适用**：桌面/浏览器操作，任务可被状态检查验证。
**模式栈**：P1 循环 + P9 检查点 + P8 审批 + 沙箱 + 验证器。

```ts
for (let step = 0; step < budget.steps; step++) {
  const shot = await desktop.screenshot();
  const action = await model.ground({ goal, shot, history: history.compact() });

  if (action.type === "ask_user") return { status: "needs_input", question: action.question };

  const verdict = policy.check(action, goal);
  if (verdict.risk === "high") await approvals.request(action, verdict);

  await checkpoint.save({ step, shotHash: hash(shot), action });
  await desktop.act(action);

  const state = await verifier.assert(goal, await desktop.snapshot());
  if (state.done) return state;
  if (state.blocked) return { status: "blocked", boundary: [state.reason] };
}
```

**护栏**：

| 风险 | 规则 |
|---|---|
| 凭证输入 | 禁止模型直接填密码；需要用户接管 |
| 外发数据 | 上传/发送前必须审批 |
| 破坏性操作 | 删除、覆盖、提交前审批并留快照 |
| 迷路 | 连续 N 步状态无变化则回退到上一个检查点 |
| 验证 | 每步后用可执行断言检查目标状态，而不是只看截图 |

**验收**：任务状态可验证；无越权操作；崩溃后可从检查点恢复；歧义时主动问用户而不是猜（对应 OSWorld 2.0 的失败模式）。

### 4.5 多 Agent 协作（设计表）

多 Agent 的价值在“并行 + 专业分工”，不在“让多个模型聊天”。最小可用配置是 1 个编排者 + 2–3 个有契约的 Worker：

| 角色 | 输入 | 输出 | 权限 |
|---|---|---|---|
| Orchestrator | 目标、预算、全局证据 | 计划、委派、合并结论 | 不直接写产物 |
| Planner | 目标、约束 | 子问题/任务 DAG | 只读 |
| Coder | 任务、工作区、接口 | patch + 测试结果 | 写工作区 |
| Reviewer | patch、验收标准 | 问题清单 + 结论 | 只读 |
| Tester | patch、测试命令 | 通过/失败 + 证据 | 执行沙箱 |

**四条规则**：

1. 一个产物只有一个写者；其他人只能读或提交建议。
2. Worker 返回“摘要 + 产物引用 + 证据 ID”，不返回整段对话。
3. 合并门 = 测试通过 + 评审通过 + 无冲突；任一不满足不合并。
4. Worker 数量不超过 3；每个 Worker 有独立预算与截止时间。

**反模式**：自由群聊、没有所有权、重复写同一文件、只回传摘要不留产物引用、编排者既当裁判又当运动员。

## 5. 前沿进展（2026）

> 本节只写本轮能打开摘要/规范/榜单的结论；未能核验的条目留在“报告自述”，不进入数字结论。

### 5.1 Harness 自搜索与改进

| 工作 | 机制 | 已核验结果 | 状态与边界 |
|---|---|---|---|
| Meta-Harness（arXiv:2603.28052） | 外层 Agent 通过文件系统读取全部候选的源码、分数与执行轨迹，搜索 Harness 代码 | 在线文本分类比 SOTA 上下文管理高 **7.7 分**、上下文 token 少 **4 倍**；检索增强数学在 200 道 IMO 级题目上平均 **+4.7 分**（5 个留出模型）；编码任务超过最强手工基线（TerminalBench-2） | 预印本（2026-03）；具体榜单数字随版本变化 |
| HarnessBank（arXiv:2607.13683） | 任务 Agent + 进化 Agent；语义“基因库”存不同坐标的 Harness；门控筛选降低评估成本 | 7 个 Agent 基准一致提升 **5.1%–15.4%**；跨模型实验表明提升来自“模型特定的进化过程”，不存在通用最优 Harness | 预印本（2026-07）；代码待接收后公开 |
| MESH-Harness（arXiv:2610.05300） | 把 Harness 拆成有显式接口的功能模块；共享模块表示 + 全协方差 LinUCB 评分；混合起点坐标上升 | 在文本、检索数学、代码、交互科学四类任务上分别比 Meta-Harness 高 **5.70 / 7.01 / 2.00 / 5.00 分**；测试时成本低 **44.2%**，含搜索总成本低 **14.6%** | 预印本（2026-10）；依赖模块边界预定义 |
| SIM（arXiv:2611.18856） | 为 Harness 优化器建立“改进记忆”：按问题分组，记录理由、预测/实际结果与评估上下文 | 编码任务 10 次独立源运行的配对续跑，最终分平均 **+2.36**，**p=0.003** | 预印本（2026-11）；跨数据集/跨模型继续优化仍需留出集 |
| ACE（arXiv:2510.04618） | 把上下文当“进化中的 playbook”：生成—反思—整理，增量更新避免上下文坍缩 | Agent 任务 **+10.6%**，金融任务 **+8.6%**；AppWorld 上与头部生产 Agent 平均持平、在更难 split 上超过 | **ICLR 2026**，证据强度高于预印本 |

**判断**：这些工作共同把“自我改进”从“让模型重写自己”收缩为**受限搜索 + 门控验证 + 可回滚版本**。真正可落地的顺序是：先有评测与留出集，再有搜索；先能回滚，再谈自动改写。

### 5.2 评测：从静态题库到共同演化

| 基准 | 规模/设定 | 已核验结果 | 对设计的含义 |
|---|---|---|---|
| Terminal-Bench 2.0（arXiv:2601.11868） | 89 个真实终端任务，每任务独立环境、人工解与测试 | 发布时前沿模型/Agent **低于 65%** | 终端任务仍未饱和；必须记录 Harness 与预算 |
| Terminal-Bench 榜单（2026-12 快照，过滤 `Claude Opus 4.6`） | 同一模型搭配不同 Harness | 62.9%–76.4%；Meta-Harness **76.4% ± 2.4**；榜首 GPT-5.5 + NexAU-AHE **84.7% ± 2.1** | 同模型换 Harness 差异显著；跨模型比较需固定 Harness |
| OSWorld 2.0（arXiv:2606.29537） | 108 个长程工作流；中位人类完成时间约 **1.6 小时**；平均 **318 次工具调用**（Claude Opus 4.7，最大思考） | Claude Opus 4.8 在 500 步二元完成率 **20.6%**、部分完成分 **54.8%** | 长程 CUA 远未专业级；失败集中在丢约束、漏信息、猜而不问、跳过验证 |
| CUA-SEE（arXiv:2611.30962） | 任务、诊断探针、可执行验证器随轨迹共同演化 | 三项演化分别扩展覆盖、提高诊断分辨率、提升验证精度 | 静态基准会失去区分度；评测要保留过程证据 |

**使用建议**：报告分数时同时写清“基准版本 + Harness 版本 + 步数/预算 + 模型”。只写模型名，等于把系统的一半藏起来。

### 5.3 记忆：结构化、可失效、可审计

- **Mem0（arXiv:2504.19413，已核验摘要）**：从对话中抽取、合并、检索显著信息；LOCOMO 上相对 OpenAI 记忆方案 **26% 相对提升**；图记忆变体再高约 **2%**；p95 延迟比全上下文低 **91%**，token 成本节省 **90% 以上**。
- **EverMemOS → EverOS（报告自述 + 仓库核验）**：MemCell → MemScene → 重构式召回；报告称在 LoCoMo/LongMemEval 上 SOTA，本轮未复核具体分数；仓库已改名 `EverMind-AI/EverOS`，定位“可移植记忆层”。
- **设计含义**：记忆不是“把历史都存起来”，而是四类分开——工作记忆（当前任务）、情景记忆（发生过什么）、语义记忆（事实/偏好）、程序记忆（怎么做）。每类都要有写入策略、冲突检测、TTL 与检索预算。

### 5.4 协议与可观测

- **MCP（规范 2025-11-25，已核验）**：服务器暴露 Prompts（用户控制）、Resources（应用控制）、Tools（模型控制）；新增 Tasks、Elicitation、Sampling 等能力；规范明确安全最佳实践与输入校验错误应作为工具执行错误返回，便于模型自我纠正。
- **A2A（v0.3.0，已核验）**：以 Agent Card 描述身份/能力/认证；Task 有状态生命周期；支持 SSE 流式与 Push 通知；强调“opaque execution”——协作方不需要共享内部状态、记忆或工具实现。
- **OpenTelemetry GenAI（已核验官方博客/规范页）**：span 覆盖 `invoke_agent`、`execute_tool`、`invoke_workflow`、`retrieval` 等；GenAI 语义约定仍标注为 Development，接入时应锁定 semconv 版本，并接受字段重命名。

**判断**：协议解决“怎么连”，不解决“怎么编排”。把 MCP 当成工具总线、把 A2A 当成跨组织委派，把编排留给 Harness，是更清晰的边界。

### 5.5 成本：从前缀工程到 KV 复用

- **前缀契约**：`prefix_contract_id` 绑定模型、工具集、策略、知识快照、作用域与 TTL；任一变化即换契约。稳定段 S0–S3 放前缀，动态任务 T 放尾部。
- **推理层**：vLLM APC 按 token 块哈希复用 KV；SGLang RadixAttention 用基数树管理共享前缀；HiCache 做 GPU/主机/外部存储分层；路由层用 `prefix_contract_id + prefix_hash` 生成 `kv_affinity_key`，把请求落到有热缓存的引擎组。
- **成本模型**：设缓存写入倍率 `w`、读取倍率 `r`、复用次数 `k`，缓存成本约为 `w + (k−1)×r`，无缓存为 `k`。这是**建模公式**，不是厂商报价；实际倍率以所用平台文档为准。
- **工程规则**：时间戳、request ID、session ID、用户 ID、原始日志、动态游标不得进入前缀；工具数组与 JSON key 顺序保持稳定；兄弟 Agent 并发时采用 leader-first 预热，避免同时冷写。

### 5.6 趋势与风险

| 趋势 | 证据强度 | 落地判断 |
|---|---|---|
| 从 Prompt 到 Harness | 高（论文 + 榜单 + 官方模式） | 先把循环、工具、状态、证据做成契约 |
| 从静态评测到共同演化 | 中高（OSWorld 2.0、CUA-SEE） | 内部回归也应版本化任务与验证器 |
| 从全量记忆到结构化记忆 | 中高（Mem0 等） | 先做写入策略与冲突检测，再谈“记忆 OS” |
| 从单 Agent 到最小编排 | 中（工程经验为主） | 只有权限/并行理由才拆 Agent |
| 从 API 缓存到 KV 感知调度 | 中（官方文档 + 论文） | 前缀契约先行，路由优化后置 |
| 从手写 Harness 到 Harness 搜索 | 中（预印本为主） | 先有留出集、回滚与审计，再开自动改写 |

**主要风险**：

1. **过拟合与奖励套利**：Harness 搜索对评测集过拟合，分数涨、真实任务不涨；需要留出集与跨模型验证。
2. **记忆污染**：错误事实被写入并反复召回；需要来源、时效、冲突与撤销机制。
3. **缓存泄漏**：跨租户/跨用户复用前缀；作用域必须强制隔离并审计。
4. **评测不可比**：基准版本、Harness、预算不一致；报告必须四要素齐全。
5. **多 Agent 复杂度**：沟通成本、重复劳动、权限扩散；默认单 Agent，确有理由再拆。
6. **预印本结论外推**：2026 年大量结果尚未同行评审；引用时标注状态，不把单次运行当稳定结论。

## 6. 选型、落地与验收

### 6.1 按约束选型

| 约束 | 首选 | 理由 | 先不要做 |
|---|---|---|---|
| 单人、两周内上线 | 单循环 + 3 个工具 + JSONL 日志 + 预算 | 最小可观测闭环，改起来快 | 多 Agent、动态工具发现 |
| 合规/审计 | SOP + 审批门 + 证据账本 + 检查点 | 不可逆动作必须可追责 | 端到端自治 |
| 任务超过 30 分钟 | 检查点 + 恢复 + 压缩 + 预算 | 崩溃与上下文溢出是常态 | 只靠长上下文硬撑 |
| 高并发、低成本 | 小模型路由 + 稳定前缀 + 严格工具集 | 成本主要在重复前缀与无效工具 | 所有请求上大模型 |
| 多团队/多租户 | 策略门 + 作用域隔离 + 按租户工具 | 权限与缓存都不能跨租户 | 共享缓存与共享凭证 |
| 研究/对客报告 | 编排 + 并行取证 + 覆盖声明 | 结论必须可追溯 | 无来源的“全自动报告” |

### 6.2 三阶段落地路线

| 阶段 | 时间 | 目标 | 交付 | 通过门槛 |
|---|---|---|---|---|
| S0 定义 | 第 0 周 | 把“好”写成可检查条目 | 任务集、验收标准、预算、失败样例 | 至少 20 条代表性任务；人工基线可复现 |
| S1 闭环 | 1–2 周 | 跑通单循环与工具 | Loop、3–5 工具、JSONL trace、沙箱、成本计数 | 80% 任务能完成；每步可追；无越权写 |
| S2 治理 | 3–6 周 | 把证据、审批、恢复补齐 | Policy Gate、Checkpoint、Evidence Ledger、HITL、回归集 | 结论有证据；审批可验签；崩溃可恢复 |
| S3 优化 | 一个季度 | 降本与受控改进 | 前缀契约、缓存、模型路由、离线 Harness 搜索 | 成本下降可归因；留出集不退化；可回滚 |

**升级原则**：只有当前阶段的门槛全部通过，才进入下一阶段；不要用“更复杂的架构”掩盖“没有验收标准”。

### 6.3 反模式

| 反模式 | 症状 | 修法 |
|---|---|---|
| 把权限写在提示词里 | 模型“承诺”不越权，实际仍调用写工具 | 执行前策略门 + 工具白名单 |
| 所有历史都塞上下文 | 越聊越慢、越聊越贵、前缀失效 | 稳定段/动态段分离；摘要 + 检索 |
| 多 Agent 自由群聊 | 重复劳动、结论互相矛盾、无人负责 | 契约 + 单一写者 + 合并门 |
| 只测最终答案 | 分数好看，过程不可审计 | 过程证据 + 可执行检查点 |
| 无覆盖声明就下结论 | 没查到就说“没有” | `uncovered` 语义 + 覆盖门 |
| 动态字段进前缀 | 命中率突然归零 | 时间戳/ID/游标移到尾部 |
| 自改进无留出集 | 训练集涨、真实任务跌 | 留出集 + 跨模型验证 + 回滚 |
| 原始日志整段回填 | 上下文爆炸、注入风险 | `raw_ref` 外置 + 结构化摘要 |
| 审批不绑定动作 | 批了 A 执行 B | 令牌绑定 `run_id + action + scope + evidence_hash` |
| 工具 schema 无版本 | 升级后模型调用失败 | schema 版本化 + 兼容层 |

### 6.4 验收清单（12 项）

- [ ] 每个任务有明确的完成定义与预算（步数/token/金额/墙钟）。
- [ ] 每次工具调用有 `tool_call_id`、幂等键与 trace。
- [ ] 所有写操作在执行前经过策略门；高风险动作有审批。
- [ ] 审批令牌绑定动作、作用域与证据哈希，可验签。
- [ ] 状态只追加；崩溃后可从最近检查点恢复。
- [ ] 结论只引用已存在的 `evidence_id`；引用可解析。
- [ ] 覆盖不足时输出“未覆盖/无法判定”，不输出肯定结论。
- [ ] 预算耗尽有明确停止原因，不伪装成成功。
- [ ] 稳定前缀与动态尾部分离；模型/工具/知识变化会换契约。
- [ ] 评测集有留出部分；报告写清基准、Harness、预算、模型。
- [ ] 多租户数据与缓存作用域隔离；凭证不进 prompt/沙箱。
- [ ] 成本可按任务归因（模型、缓存、工具、重试）。

## 7. 与本库的接口

### 7.1 能力码映射

| 本文内容 | 能力码 | 项目内载体 |
|---|---|---|
| P1 循环、P9 检查点、P8 审批 | A1 / A5 / A6 / A4 | `能力方向_A_Agent执行循环与工程能力.md` |
| P3 编排、P10 黑板、P5 SOP | A2 / A10 | `能力方向_A_...`；`主题研究_底层架构三专题_扩充版_2026-12-14.md` 多 Agent 六族 |
| P11 上下文隔离、压缩 | A7 | `能力方向_A_...`；全景扩展 ② Context Engineering |
| P12 证据优先、覆盖门 | D5 | `能力方向_D_RAG与知识能力.md`；手册 §6 |
| 记忆四层 | A8 / D9 | `能力方向_A_...`、`能力方向_D_...`；手册 §6.3 |
| 工具契约、语义代码工具 | B1 / B10 / B11 | `能力方向_B_工具接入能力.md`；方案 `showcase:g-swe-agent`、`showcase:j-tool-search` |
| 沙箱与工作区 | B5 | `能力方向_B_...` |
| 缓存与推理复用 | C2 / C3 | `能力方向_C_模型服务能力.md`；方案 `showcase:e-vllm`、`showcase:e-radixattention`、`showcase:e-hicache`；手册 §7 |
| 可观测与评测 | A12 / A13 | `能力方向_A_...`；方案 `showcase:l-agentops`；OTel/Phoenix |
| 上下文工程 | A7 | 方案 `showcase:i-context-engineering` |
| 内置 Harness | A1/A2/A7 | 方案 `showcase:i-deep-agents` |

### 7.2 怎么用这份文档

| 场景 | 先看 | 产出 |
|---|---|---|
| 架构评审 | §3.2 组件契约 + §3.5 五条硬契约 | 逐项标注“有/无/部分”，列出失败模式与补法 |
| 技术选型 | §2.3 场景最小栈 + §6.1 按约束选型 | 一页选型说明：模式栈、组件、预算、验收 |
| 开始实现 | §4 对应场景的代码骨架 | MVP 任务清单与接口草案 |
| 评估前沿方案 | §5 证据表 + §8 来源 | 区分“已核验/预印本/报告自述”，再决定是否试点 |
| 写评审意见 | §6.3 反模式 + §6.4 清单 | 可直接勾选的验收表 |

### 7.3 引用方式

- 引用本文：`据《Agent Harness 架构工程：设计模式、关键组件与场景实现》（2026-12-18）§X`。
- 引用数字：必须带“已核验 / 报告自述”标签；不要把预印本单次结果写成稳定结论。
- 引用项目：优先给 `repo:` / `showcase:` 档案 ID，再给仓库名，避免同名项目歧义。

## 8. 来源与复核状态

### A. 本轮已核验（打开摘要/规范/榜单）

1. Anthropic Engineering, *Building effective agents*, 2024-12-19. https://www.anthropic.com/engineering/building-effective-agents
2. Merrill et al., *Terminal-Bench: Benchmarking Agents on Hard, Realistic Tasks in Command Line Interfaces*, arXiv:2601.11868（89 任务；发布时前沿低于 65%）.
3. Terminal-Bench 2.0 Leaderboard（2026-12 快照；同模型不同 Harness 62.9%–76.4%，Meta-Harness 76.4% ± 2.4）. https://www.tbench.ai/leaderboard/terminal-bench/2.0
4. Lee et al., *Meta-Harness: End-to-End Optimization of Model Harnesses*, arXiv:2603.28052（+7.7 分、4× token 更少、IMO +4.7、TerminalBench-2 超手工基线）.
5. Luo et al., *HarnessBank: Semantic Gene-Bank Search with Gated Verification for Agent-Harness Self-Evolution*, arXiv:2607.13683（7 基准 +5.1%–15.4%）.
6. Shang et al., *MESH-Harness: Self-Improving Agent Harnesses via Bandit-Guided Compositional Evolution*, arXiv:2610.05300（+5.70/7.01/2.00/5.00；成本 −44.2%/−14.6%）.
7. Yu et al., *Self-Improvement Memory Enables Continual Recursive Self-Improvement*, arXiv:2611.18856（+2.36，p=0.003）.
8. Zhang et al., *Agentic Context Engineering: Evolving Contexts for Self-Improving Language Models*, arXiv:2510.04618（ICLR 2026；+10.6%/+8.6%）.
9. Yuan et al., *OSWorld 2.0: Benchmarking Computer Use Agents on Long-Horizon Real-World Tasks*, arXiv:2606.29537（108 工作流；20.6% 二元完成）.
10. Wang et al., *Self-Evolving Evaluation Environments for Computer-Use Agents*, arXiv:2611.30962（CUA-SEE）.
11. Chhikara et al., *Mem0: Building Production-Ready AI Agents with Scalable Long-Term Memory*, arXiv:2504.19413（LOCOMO；26% 相对提升；p95 −91%；token −90% 以上）.
12. Model Context Protocol, Specification 2025-11-25（Prompts/Resources/Tools；Tasks/Elicitation/Sampling）. https://modelcontextprotocol.io/specification/2025-11-25
13. Agent2Agent (A2A) Protocol, v0.3.0（Agent Card、Task 生命周期、SSE/Push、opaque execution）. https://a2a-protocol.org/v0.3.0/specification/
14. OpenTelemetry, *Building an Agent Harness for OTel Instrumentation with GenAI Semantic Conventions and Weaver*, 2026-11-12（`invoke_agent`、`execute_tool` 等 span）. https://opentelemetry.io/blog/2026/agent-harness-genai-instrumentation/

### B. 背景论文（编号为公开 arXiv ID，本轮未逐篇重开）

15. ReAct, arXiv:2210.03629
16. Toolformer, arXiv:2302.04761
17. Reflexion, arXiv:2303.11366
18. Voyager, arXiv:2305.16291
19. AutoGen, arXiv:2308.08155
20. MetaGPT, arXiv:2308.00352
21. SWE-agent, arXiv:2405.15793
22. OSWorld, arXiv:2404.07972
23. SGLang / RadixAttention, arXiv:2312.07104

### C. 项目内文档

24. [`主题研究_Agent与Harness全景扩展_2026-12-14.md`](主题研究_Agent与Harness全景扩展_2026-12-14.md)：九组件控制链、L0–L5 成熟度阶梯、多 Agent 六族。
25. [`主题研究_AgentHarness工程_2026-12-18.md`](主题研究_AgentHarness工程_2026-12-18.md)：L0–L6 证据协议、三层缓存、项目图谱。
26. [`主题研究_底层架构三专题_扩充版_2026-12-14.md`](主题研究_底层架构三专题_扩充版_2026-12-14.md)：多 Agent 协作框架与 KV Cache 专题。

### D. 官方文档（机制引用，本轮未逐页核验）

27. vLLM Automatic Prefix Caching 文档：https://docs.vllm.ai/
28. SGLang RadixAttention / HiCache 文档：https://docs.sglang.ai/
29. OpenTelemetry GenAI 语义约定：https://opentelemetry.io/docs/specs/semconv/gen-ai/

> 复核说明：A 组为本轮实际打开的页面；B 组只用于思想归属，不复述具体实验数字；C 组为项目内既有研究；D 组用于机制名称与产品能力，具体倍率/命中率以实际版本为准。若后续把本文数字写入研究档案的 `benchmarks` 字段，必须重新打开原始论文或官方页面核对，不得直接引用本文。
