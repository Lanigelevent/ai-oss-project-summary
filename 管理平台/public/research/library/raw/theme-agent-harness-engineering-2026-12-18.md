# Agent Harness 工程研究手册（2026-12-18）· 知识库收录版

> **来源**：用户交付研究报告 `agent-harness-final-deliverable.html`，107,796 字节，SHA-256 `8e196bc64701bd72273b9a0b0f76ff7a578d9da3ba9ccb1b1dbb1f045e00b49f`；13 章 / 13 张表 / 21 张 inline SVG，原文自述“核验截止 2026-12-18”。
> **原文归档**：[`AgentHarness工程研究手册_2026-12-18.html`](../AgentHarness工程研究手册_2026-12-18.html)（仓库根目录，字节级保留，可直接双击打开）。
> **本文件定位**：原文的逐章 Markdown 全文（保留全部文字、表格、代码块与图注，略去 SVG 图形本身），供全文检索与本地 RAG 语料收录；正文之后附本库的接入映射与复核记录。
> **引用纪律**：正文数字与判断均为**报告自述**。除附录 B 的仓库存在性与基础元数据（2026-12-18 GitHub API 实测）外，本库未逐项独立复核；引用请写“据《Agent Harness 工程研究手册》（2026-12-18）”，不要写成“本库实测”。

**一句话读法**：报告的落点不是“更强的模型”，而是“更可验证的 Harness”——用 L0–L6 分层产出锚点、用证据义务强制回退、用 `prefix_contract_id` 串起三层缓存，并把自我改进限制在可回滚、有留出集的范围内。

## 章节目录

1. 研究导览与阅读路径
2. 执行摘要
3. 研究范围、筛选依据与证据分级
4. 五篇原文逐篇解析
5. 共同主题、差异与张力
6. L0–L6 渐进式读取协议设计
7. 三层缓存治理方案
8. 扩展研究：相似项目图谱
9. 公开项目仓库清单
10. 流程图图集（7 张）
11. 完整请求与切换时序（2 张）
12. 综合建议、趋势与风险
13. 主要信息来源

---

## 1　研究导览与阅读路径

本交付版整合 Agent Harness 工程的完整研究成果，按“结论 → 证据 → 设计 → 项目 → 图示 → 建议”的顺序组织，形成单一权威版本。

### 成果构成

- **原文解析**：五篇微信文章的核心观点、关键论据与证据强度评估。
- **体系研究**：共同主题、差异张力、横向比较与 A/B/C 来源分级。
- **运行时设计**：L0–L6 渐进式读取协议、状态对象、证据义务与运行时门禁。
- **成本治理**：三层缓存治理的前缀契约、TTL 经济性、预热门控与 KV 亲和路由。
- **项目图谱**：相似项目四簇分类与公开仓库映射。
- **图示体系**：21 张 inline SVG 图，覆盖结构、流程、时序与落地路线。

### 阅读路径

> 先读第 2 章执行摘要建立全局判断；按角色进入第 6、7 章设计细节；第 10、11 章可独立作为架构评审材料；第 13 章提供可核验来源。

## 2　执行摘要

1. **能力中心从模型转向 Harness**：上下文、工具、状态、权限、停止条件、验证器和改进记忆，已成为与模型权重同等重要的系统变量。
2. **五篇文章的共同主线**：让 Agent 每一步更可验证——先定环境，再查证据；先判覆盖，再下结论；先经程序门控，再执行动作。
3. **L0–L6 是运行时证据协议**：环境绑定、意图边界、知识地图、取数分页、覆盖判定、源码血缘、诚实回答构成闭环，并由证据义务引擎强制回退。
4. **缓存治理必须分三层**：应用层保证字节一致，API 层管理作用域与 TTL，推理层优化 KV 物理复用；三层通过 `prefix_contract_id` 串联。
5. **自我改进必须受约束**：当前最稳的是限定修改面、可回滚、可审计、有留出集验证的改进，而非开放式自主重写。

> 一句话结论：Agent 可靠性不再主要由“换更强模型”获得，而由可验证的 Harness、可迁移的改进记忆、程序化权限门、精细的运行时成本和持续演化的评测共同决定。

## 3　研究范围、筛选依据与证据分级

### 3.1 研究对象

五篇微信文章；L0–L6 协议设计；三层缓存治理方案；公开仓库清单；围绕 Harness 自改进、证据链、企业治理、缓存与自适应评测扩展检索到的相似项目。

### 3.2 纳入标准

| 标准 | 说明 |
| --- | --- |
| 目标相似 | 优化 Harness、沉淀改进经验、提升长程可靠性、降低 token 成本或改进评测 |
| 方法相似 | 执行轨迹、验证器、版本化状态、工具契约、检查点、缓存前缀、进化搜索、人工审批 |
| 场景相似 | coding agent、computer-use agent、企业流程、长上下文 Agent、多 Agent 系统 |
| 可核验性 | 优先论文、官方文档、公开仓库；二手资料仅作背景 |
| 时效性 | 重点覆盖 2024–2026 年，尤其 2026 年预印本与官方文档 |

### 3.3 证据等级

- **A**：论文、官方文档、公开仓库可直接核验。
- **B**：官方博客或可信二手来源。
- **C**：社区或媒体描述，仅作补充。

筛选流程遵循“目标相似 → 方法相似 → 可核验 → 分级 → 结构化”的漏斗，避免把低可信材料混入主结论。

*图 3A：研究与筛选漏斗——低可信材料只作背景，不进入主结论。*

> 多数 2026 年研究仍是预印本，未经完整同行评审；厂商发布说明与单案例复盘不等同于独立基准。

## 4　五篇原文逐篇解析

| 文章 | 核心观点 | 关键论据 | 核验判断 |
| --- | --- | --- | --- |
| DevAgent 渐进式读取 | 排障失败源于路由、环境、取数、覆盖、源码回溯和收尾断点；应建立 L0–L6 证据协议。 | 只读一页即结论、平台与沙箱日志混用、分页与覆盖契约、文件行号引用。 | 内部工程复盘，无公开基准；方向与工具契约/执行式验证一致。 |
| Google SIM | Harness 优化应继承“为什么改、预计修什么、实际结果、评估条件”，即 SIM；跨模型/数据继续优化即 CRSI。 | 10 组配对编码实验 9 组胜出，平均 +2.36 分，p=0.003；工作空间 68.41→84.75。 | 论文可核验但为预印本；多数条件单次运行，未拆分记忆贡献。 |
| KnowWork v0.1.9 | 企业智能体从回答问题转向把事做完，必须跨过流程、权限、上下文运营三道坎。 | SOP 两节点+分支、职责分离、人工确认、文件级权限、可逆自运营。 | 平台能力可核验；效果来自厂商说明和单案例。 |
| 多 Agent Prompt 成本 | Prompt Cache 不减少 token，只改变重复前缀计费；应按稳定到动态排序并管理作用域与时机。 | Hermes 源码可核验；Anthropic/DeepSeek 官方文档确认前缀匹配与 TTL。 | 机制可信；成本换算混用厂商倍率，只能作价格模型示例。 |
| CUA-SEE | 静态基准会饱和；评测应让任务、诊断探针和可执行验证器随轨迹共同演化。 | R1→R4 宏均分 60.6→47.5，覆盖 3.65×，验证器一致率 84.0%。 | 论文可核验；预印本，主实验仅 8 款核心应用。 |

五篇文章并非孤立主题，而是分别锚定 Agent Harness 工程的一个关键关切。

*图 4A：五篇文章分别锚定证据、记忆、治理、成本与评测五个关切。*

## 5　共同主题、差异与张力

### 5.1 共同主题

- **Harness 是控制面**：决定模型观察什么、调用什么、何时停止、如何验证。
- **证据契约替代模型自觉**：分页游标、覆盖声明、验收标准、可执行检查点由系统强制。
- **记忆成为工程资产**：保存过程证据而非只保留最终答案。
- **治理必须在模型之外**：权限、审批、回滚、审计和停止条件不能只靠提示词。
- **评测必须动态化**：静态基准饱和后，分数不再代表真实能力边界。

### 5.2 主要张力

| 张力 | 表现 | 当前研究的立场 |
| --- | --- | --- |
| 完整记忆 vs 上下文成本 | SIM 全量读取；Meta-Harness 文件系统选择性读取；缓存要求稳定短前缀 | 长期记忆应检索化、分层化，原始证据外部化 |
| 更多 Agent vs 最小编排 | KnowWork 默认主 Agent；外部项目更激进 | 分工需有权限或并行理由，并计入成本 |
| 自动改进 vs 可验证性 | HarnessBank 强调门控；SIM 强调经验继承；奖励套利风险 | 限定修改面、留出集、回滚、显著性检验 |
| 动态评测 vs 纵向可比性 | CUA-SEE 题目演化；跨轮分数需可比 | 谱系锚点 + 留出模型 + 版本化验证器 |

四类张力可以放在“自动化程度 × 证据严格度”的平面上观察：当前研究的目标区间是右上象限的受约束改进。

*图 5A：自动化程度与证据严格度构成的设计空间；右上象限是当前研究的目标区间。*

## 6　L0–L6 渐进式读取协议设计

### 6.1 设计原则

- 每层产出下一层锚点：环境、意图、地图、游标、覆盖、源码位置、结论边界。
- 完整证据写入外部 Evidence Ledger，提示词只引用证据 ID。
- 证据义务由运行时强制：未消费游标、覆盖缺口、域不匹配、无源码引用都必须触发回退。
- 回答只支持已证命题：结论、证据、边界、下一步四段式输出。

下图给出 L0–L6 的三面结构：控制面固定观察对象，证据面建立并消费证据，决策面形成可审计结论。

*图 6A：L0–L6 三面结构——控制面约束观察，证据面累积事实，决策面形成结论。*

### 6.2 运行时状态对象

状态对象是服务端持有的“一次运行的唯一事实源”。左侧是各阶段的写入权，中间是四组状态字段，右侧连接证据账本、工具运行时、提示词投影与审计回放。

*图 6B：L0–L6 状态对象运行时架构——阶段写入权、状态字段分组与外部系统连接。*

```
{
  "env": null,
  "intent": null,
  "knowledge_map": null,
  "evidence": [],
  "obligations": [],
  "code_refs": [],
  "conclusion": null,
  "budget": { "steps": 0, "tokens": 0, "elapsed_ms": 0 }
}
```

#### 核心接口定义

状态对象由服务端持有，模型仅读取投影视图。各关键字段的契约如下。

```
interface EnvBinding {
  environment_id: string          // 实例标识，固定“我在哪个实例”
  scope: "platform" | "sandbox" | "workspace" | "tenant"
  clock: string                   // 服务端时钟，不由模型估算
  time_window: { start: string; end: string }
  audit: { enabled: boolean; dir: string; coverage_since: string; events: string[] }
  source: { root: string; read_only: boolean; commit: string }
  sandbox: { base_url: string; usable: boolean; boundary_note: string }
  tool_allowlist: string[]         // 防止平台工具与沙箱工具混用
}

interface IntentDecision {
  intent: "READONLY_OPS" | "WRITE_OPS" | "DESIGN_BUILD" | "UNKNOWN"
  route: "CONSULT" | "CONFIRM" | "BUILD" | "CLARIFY"
  allowed_tools: string[]; denied_tools: string[]
  confirmation_required: boolean
  response_contract: string[]; max_steps: number
  risk_level: "low" | "medium" | "high"
}

interface KnowledgeMap {
  domain: string
  data_sources: Array<{ name: string; tool: string; events?: string[]; coverage_field?: string }>
  field_semantics: Record<string, string>
  source_candidates: string[]
  fallback_used: boolean; domain_mismatch: boolean
}

interface EvidenceCard {
  evidence_id: string               // L6 回答唯一允许引用的证据标识
  source_type: "audit" | "log" | "knowledge" | "source" | "tool"
  tool: string; query_id: string
  returnedRows?: number; total?: number; hasMore?: boolean; nextOffset?: number
  coverage_status: "covered" | "uncovered" | "partial" | "unknown"
  trust_level: "high" | "medium" | "low"
  summary: string; raw_ref: string   // raw_ref 指向外部 Evidence Ledger
  created_at: string
}

interface EvidenceObligation {
  id: string
  type: "UNCONSUMED_CURSOR" | "COVERAGE_GAP" | "DOMAIN_MISMATCH"
      | "NO_SOURCE_REF" | "CONFLICTED_SOURCE" | "TOOL_FAILURE"
  severity: "blocking" | "advisory"
  reason: string; required_action: string; target_stage: "L2" | "L3" | "L4" | "L5"
  status: "open" | "satisfied" | "waived"
  satisfied_by?: string; waiver_reason?: string; created_at: string
}

interface CodeRef {
  symbol: string; file: string; startLine: number; endLine: number
  commit: string                    // 必须等于 env.source.commit
  source_root: string; finding: string; evidence_id: string
}

interface FinalAnswer {
  claim: string; evidence_refs: string[]; boundary: string[]; next_steps: string[]
  uncertainty: "none" | "partial" | "evidence_incomplete"
  status: "success" | "partial" | "failed"
}

interface StateEvent {
  event_id: string; stage: "L0"|"L1"|"L2"|"L3"|"L4"|"L5"|"L6"
  actor: "runtime" | "model" | "tool"
  action: string; tool_call_id?: string; delta_ref: string; hash: string; timestamp: string
}
```

#### 分层写入所有权

| 层 | 写入字段 | 禁止写入 |
| --- | --- | --- |
| L0 | `env` | 结论、证据 |
| L1 | `intent` | 数据源结果、源码引用 |
| L2 | `knowledge_map` | 最终结论 |
| L3 | `evidence[]`、部分义务 | `conclusion` |
| L4 | `coverage_status`、义务状态 | 新证据内容本身 |
| L5 | `code_refs[]` | 覆盖声明 |
| L6 | `conclusion` | 新证据、新义务 |

#### 核心不变量

1. `conclusion.evidence_refs` 中的每个 ID 必须存在于 `evidence[]`。
2. 存在未解决的 blocking 义务时，`conclusion` 必须为 `null`。
3. `code_refs[].commit` 必须等于 `env.source.commit`。
4. `intent=READONLY_OPS` 时，禁止调用写工具。
5. `hasMore=true` 时，不得声称已读完全部记录。
6. `coverage_status=uncovered` 时，只能表述为“未覆盖/无法判定”。
7. `trace` 只能追加，不能覆盖或删除。
8. 预算耗尽必须记录停止原因，不能当作正常完成。
9. 原始日志只存 `raw_ref`，不进入提示词前缀。
10. 回退时旧证据保留，不因重新取数而删除历史证据。

#### 提示词投影

运行时只向模型提供压缩视图，完整回执留在外部 Evidence Ledger，避免长日志破坏缓存前缀与上下文稳定性。

```
{
  "environment_id": "platform-prod-a",
  "intent": "READONLY_OPS",
  "open_obligations": ["OB-002: hasMore=true，需继续读取"],
  "evidence_ids": ["EV-001", "EV-002"],
  "code_ref_ids": ["CR-003"],
  "budget_left": { "steps": 9, "tokens": 12000 }
}
```

### 6.3 分层设计

| 层 | 要回答的问题 | 核心输出 | 门禁 |
| --- | --- | --- | --- |
| L0 环境绑定 | 我在哪个实例？ | 环境 ID、审计目录、覆盖起点、源码根、沙箱边界、工具白名单 | 缺字段禁止进入取数/源码层 |
| L1 意图与边界 | 这是只读、写入还是设计？ | 意图、允许/禁止工具、确认要求、响应契约 | 只读误入写流程直接拦截 |
| L2 知识地图 | 有哪些数据源与血缘候选？ | 数据源地图、字段口径、候选类、domain_mismatch | 无地图生成 NEED_MAP 义务 |
| L3 取数与分页 | 读到第几页？还有游标吗？ | returnedRows、total、hasMore、nextOffset、coverage | 未消费游标不得下结论 |
| L4 覆盖与证据 | 没查到是否等于没发生？ | PROVEN/UNCOVERED/UNVERIFIED/CONFLICTED | 覆盖不足只能说“未覆盖” |
| L5 源码血缘 | 数据由哪行代码写入？ | 文件、起止行号、commit、写入端解释 | 只读快照、路径穿越防护、读取预算 |
| L6 决策与边界 | 能下什么结论？ | 结论、证据、边界、下一步 | 阻塞义务未满足不得完成 |

L0–L4 的取数链路必须显式表达覆盖状态；覆盖不足时必须回补 L3，不得直接下结论。

*图 6C：L0–L4 证据读取主链路；回边表示覆盖缺口触发的补证动作。*

### 6.4 证据义务引擎

```
{
  "id": "OB-001",
  "type": "COVERAGE_GAP",
  "severity": "blocking",
  "reason": "query_start earlier than coverage.since",
  "required_action": "restrict_to_covered_window or declare_unknown",
  "target_stage": "L3",
  "satisfied_by": null,
  "waiver_reason": null
}
```

常见义务类型：UNCONSUMED_CURSOR、COVERAGE_GAP、DOMAIN_MISMATCH、NO_SOURCE_REF、CONFLICTED_SOURCE、TOOL_FAILURE。L6 前所有 blocking 义务必须被证据解决，或写明合法豁免。

义务引擎把“是否继续读取”变成可检查的门禁：阻塞义务触发回退补证，否则才放行到 L5/L6。

*图 6D：证据义务门禁——阻塞义务触发回退补证，否则放行到 L5/L6。*

### 6.5 验收指标与落地顺序

| 指标 | 目标 |
| --- | --- |
| 未消费游标率 | 0 |
| 无覆盖声明的空结果断言率 | 0 |
| 源码引用可解析率 | 100% |
| 只读任务误写产物率 | 0 |
| 跨域数据源混用率 | 0 |
| 证据齐全后才下结论比例 | 100% |

落地顺序：环境与工具契约 → 分页与覆盖 → 证据义务引擎 → 只读源码根 → 回答模板与失败语义。

## 7　三层缓存治理方案

三层缓存治理分别优化请求字节、缓存条目生命周期和 KV 物理复用，并由遥测回流形成闭环。

*图 7A：三层缓存治理架构——请求下行、遥测上行、契约贯穿。*

### 7.1 统一前缀契约

```
{
  "schema_version": "cache-contract-v1",
  "prefix_contract_id": "pc-9f3a2c",
  "model_id": "model-x",
  "config_hash": "cfg-88ac12",
  "policy_version": "policy-2026-12-18",
  "toolset_version": "tools-4.2.1",
  "knowledge_snapshot_id": "kb-2026-12-17",
  "scope_class": "workspace",
  "ttl_class": "5m"
}
```

模型、工具、策略、知识快照任一变化，必须生成新的 `prefix_contract_id`。动态字段不得进入前缀。

### 7.2 应用层：前缀工程

| 段 | 内容 | 规则 |
| --- | --- | --- |
| S0 | 稳定策略层 | 角色、行为规范、输出契约、安全规则 |
| S1 | 工具定义层 | 固定工具数组、参数 Schema、描述文本版本化 |
| S2 | 知识快照层 | 版本化知识摘要、制度条款、已验证文档片段 |
| S3 | 会话历史层 | 已确认对话历史、工具结果摘要、状态摘要 |
| T | 动态任务层 | 本轮问题、任务 ID、时间戳、用户 ID、证据 ID、游标 |

禁止进入前缀：时间戳、request ID、session ID、用户姓名/ID、原始日志全文、动态游标、随机采样参数、本机路径。

*图 7B：前缀五段分层与三个缓存断点；动态尾部不设断点。*

### 7.3 API 层：作用域、TTL 与经济性

| 作用域 | 适用内容 | 风险 |
| --- | --- | --- |
| public | 公共政策、通用工具说明 | 低 |
| tenant / workspace | 企业制度、项目知识 | 中 |
| user / session | 个人偏好、私有历史 | 高 |
| sibling | 同一父 Agent 的子 Agent | 高 |

经济公式：`缓存成本 = w + (k − 1) × r`，无缓存成本 `= k`。以 5 分钟档 w=1.25、r=0.1 为例，第 2 次读取后开始划算；1 小时档 w=2、r=0.1 时约第 3 次读取后划算。

兄弟 Agent 并发时采用 **leader-first 门控**：首个子 Agent 先发，其余等待首个响应开始后再发，避免同时冷写。

### 7.4 推理层：KV 物理复用

- vLLM APC：按 token 块及其前缀哈希复用 KV；仅降低 prefill，不降低 decode。
- SGLang RadixAttention / Unified Radix Cache：Radix Tree 管理共享前缀，支持 FULL / SWA / MAMBA 混合注意力的安全复用边界。
- HiCache：GPU L1、主机 L2、外部存储 L3；会话感知驱逐，共享前缀引用计数大于 0 时不得驱逐。
- 亲和路由：用 `prefix_contract_id + prefix_hash` 生成 `kv_affinity_key`，一致性哈希到固定引擎组。

### 7.5 失败模式与对策

| 失败模式 | 表现 | 对策 |
| --- | --- | --- |
| 动态字段进入前缀 | 命中率突然归零 | 时间戳、ID、游标全部移到尾部 |
| 工具数组重排 | 兄弟 Agent 不命中 | 固定工具顺序和 JSON key 顺序 |
| 原始证据塞入 prompt | 前缀过长、写入昂贵 | Evidence Ledger + evidence_id |
| 并发冷启动 | 多个兄弟同时 miss | leader-first 门控 |
| 跨租户共享 | 数据泄漏 | scope 强制隔离、审计告警 |
| 过期知识快照 | 复用旧制度回答 | 知识版本变更即换 prefix_contract_id |

## 8　扩展研究：相似项目图谱

扩展项目按目标与机制聚成四簇，分别补足当前研究在改进记忆、证据治理、企业编排与评测缓存上的空白。

*图 8A：相似项目四簇图谱——每簇补足当前研究的一个侧面。*

### 8.1 Harness 自改进与记忆

| 项目 | 核心思路/成果 | 优势与局限 | 可借鉴 |
| --- | --- | --- | --- |
| ACE | 上下文作为 evolving playbook；agent +10.6%，金融 +8.6% | 抗上下文坍缩；更新规则偏手工 | 条目化、去重、容量控制 |
| HarnessBank | 语义基因库 + 门控筛选；七基准 +5.1%–15.4% | 抗过拟合强；代码未公开 | 激活证据 + 显著性检验 |
| Meta-Harness | 文件系统保存全部历史，coding agent 选择性读取 | 原始诊断丰富；搜索成本高 | Evidence Ledger 外部化 |
| MESH-Harness | 模块化组合 + LinUCB；比 Meta-Harness 高 2–7 分 | 成本可控；模块边界需预定义 | L0–L6 可模块替换 |
| MoMHa | 准确率、安全、token 三目标；real-world 0.461 vs DSPy 0.377 | 多目标；代码待发布 | L6 纳入成本与安全 |
| Prime Agent | 持久 REPL + Continual Harness；ARC-AGI-3 30%→95.5% | 表达力强；非严格消融 | 长程状态分层 |
| EverMemOS | MemCell→MemScene→重构式召回；LoCoMo/LongMemEval SOTA | 结构化记忆；非 harness 记忆 | 时间有效性与冲突检测 |
| Agent S4 | 元 Agent 演化接口仓库；OSWorld V2 25.9% | 接口成为改进源；预印本 | 工具层演化 |

### 8.2 证据链、治理与编排

| 项目 | 核心机制 | 与当前研究的关系 |
| --- | --- | --- |
| OpenTelemetry GenAI | 标准 span：invoke_agent、chat、execute_tool | Evidence Ledger 底层 schema |
| Arize Phoenix | trace、eval、experiment、CI 回归 | L6 后的持续评测闭环 |
| LangGraph HITL | interrupt + checkpointer + thread_id + resume | SOP 审批点代码级实现 |
| CrewAI HITL | 邮件签名令牌、动态路由、不可变审计 | 审批身份与审计日志 |
| Dify / Camunda / Temporal / OpenAI Agents SDK | 低代码、BPMN、内控、持久执行、needsApproval | 业务易用性、内控表达、长时恢复、轻量审批 |

### 8.3 评测与缓存

| 项目 | 机制与成果 | 启示 |
| --- | --- | --- |
| OSWorld 2.0 | 108 个长程工作流；Claude Opus 4.8 二元完成 20.6% | 短任务已不能代表真实 CUA |
| vLLM APC | KV 块前缀复用，降低 prefill | 应用前缀排序决定引擎收益 |
| SGLang Unified Radix Cache | L3 命中率近 98% | 缓存下沉到 KV 调度层 |
| Gemini Implicit Caching | 4096 token 门槛，读取 95% 折扣 | 工具顺序与 thinking_level 影响缓存 |

## 9　公开项目仓库清单

仓库按来源分为“原文/源码项目”和“扩展项目”两组，分别承担基础能力验证与趋势参照。

*图 9A：仓库与主题映射——基础能力验证与扩展趋势参照。*

| 仓库 | 标记 | 角色 |
| --- | --- | --- |
| knowflow-ai/KnowWork | 原文企业 Agent | SOP、权限、RSI |
| deepseek-ai/deepseek-harness | 原文运行时 | 插件化 Harness、任务板、追加日志 |
| NousResearch/hermes-agent | 源码多 Agent | 委派、缓存作用域、前缀门控 |
| xlang-ai/OSWorld | 基准 | CUA 执行式评测 |
| stanford-iris-lab/meta-harness-tbench2-artifact | 扩展 | Harness 搜索产物 |
| ace-agent/ace | 扩展 | 上下文自改进 |
| PrimeIntellect-ai/prime-agent | 扩展 | 长程自改进 Harness |
| EverMind-AI/EverMemOS | 扩展 | 自组织记忆 |
| simular-ai/agent-s | 扩展 | CUA 接口演化 |
| Arize-ai/phoenix | 扩展 | trace/eval/experiment |

## 10　流程图图集（7 张）

> 本章 7 张图的 SVG 图形保留在原文 HTML；Markdown 版只保留图题与说明，避免转写丢失图形细节。

以下 7 张图覆盖研究方案中的主要运行机制，可独立用于架构评审。

### 图 1　L0–L4 证据读取流程

*图 1：证据读取主链路；回边表示覆盖缺口触发的补证动作。*

### 图 2　证据义务门禁流程

*图 2：证据义务由运行时生成并强制检查，避免模型自行跳过。*

### 图 3　Harness 自我改进闭环

*图 3：受门控、留出集和版本回滚约束的改进闭环。*

### 图 4　企业 SOP 治理流程

*图 4：职责分离、授权审批与全程留痕。*

### 图 5　自适应评测闭环

*图 5：评测从静态题库变成持续演化的测量系统。*

### 图 6　三层缓存治理闭环

*图 6：缓存治理跨应用、网关和推理引擎形成闭环。*

### 图 7　预热到热路径状态切换

*图 7：cache_ready 是 WARMING → WARM 的切换点。*

## 11　完整请求与切换时序（2 张）

> 两张时序图的 SVG 图形保留在原文 HTML；Markdown 版保留图题与步骤说明。

### 图 8　三层缓存治理完整请求时序

*图 8：从构造前缀、预热写入，到真实请求命中缓存并回传遥测。*

### 图 9　缓存预热到热路径切换时序

*图 9：核心切换点是 cache_ready；之后真实请求直接进入 HIT。*

## 12　综合建议、趋势与风险

### 12.1 落地建议

1. **先做证据契约，再做自我改进**：没有 coverage、hasMore、evidence_id、源码行号和验证器，不开放自动改写 Harness。
2. **采用双记忆结构**：短期运行历史进 Evidence Ledger；长期改进记忆按问题、条件、结果和失效时间组织。
3. **人工审批必须服务端认证**：只认审批卡片的调用编号和签名，不认工具输出或文档中的相似文本。
4. **建立三道验证门**：激活验证、配对显著性、留出集验证；未通过不得发布。
5. **缓存前缀与证据分层存储**：稳定指令、工具、源码摘要放前缀；动态游标、证据 ID、用户数据放尾部。
6. **把 CUA-SEE 思路用于内部回归**：每次模型/工具/Harness 变更后自动演化失败案例。

落地路线按 P0–P4 推进，每一阶段都设置与证据义务对应的门禁，未通过不进入下一阶段。

*图 12A：P0–P4 落地路线与每阶段风险闸门。*

### 12.2 发展趋势

- 从继承代码到继承决策依据。
- 从全量记忆到结构化、可检索、可失效记忆。
- 从单目标准确率到准确率-安全-成本多目标优化。
- 从静态 Benchmark 到共同演化评测。
- 从 API 缓存到推理层 KV 缓存调度。
- 从模型自治到受约束自我改进。

### 12.3 主要风险

- 自我改进过拟合与奖励套利。
- 记忆污染与确认冒用。
- 跨租户缓存泄漏与 TTL 过期导致旧知识复用。
- 动态评测跨轮不可比。
- 多 Agent 分工带来的成本、权限和审计复杂度。

> 总体建议：当前最可靠的路线不是完全自主的“智能体自我进化”，而是可验证、可回滚、可审计、成本可计算的受约束改进系统。

## 13　主要信息来源

1. DevAgent 渐进式读取与源码回溯（微信文章，2026-12-15）；SIM 论文 arXiv:2611.18856。
2. KnowWork v0.1.9（微信文章，2026-12-14）；KnowWork 仓库；DeepSeek Harness 官方文档与仓库。
3. 多 Agent Prompt 成本（微信文章）；Anthropic Prompt Caching 官方文档；DeepSeek KV Cache 官方文档；Hermes 相关源码。
4. CUA-SEE 论文 arXiv:2611.30962；OSWorld 官方页面与 OSWorld 2.0 论文 arXiv:2606.29537。
5. ACE arXiv:2510.04618；HarnessBank arXiv:2607.13683；Meta-Harness arXiv:2603.28052；MESH-Harness arXiv:2610.05300；MoMHa arXiv:2609.30967。
6. Prime Agent arXiv:2608.23552；EverMemOS arXiv:2601.02163；Agent S4 arXiv:2610.28601。
7. OpenTelemetry GenAI Semantic Conventions；Arize Phoenix 文档；LangGraph / CrewAI HITL 文档；Dify / Camunda / Temporal / OpenAI Agents SDK 官方文档。
8. vLLM APC、SGLang Unified Radix Cache、Gemini Context Caching 官方文档。
9. OWASP Excessive Agency / Agentic Applications Top 10；NIST AI RMF。
10. Evidence Tracing and Execution Provenance 综述 arXiv:2606.04990。

---

## 附录 A　与现有知识库的接入映射

报告讨论的是“运行时协议 + 成本治理 + 项目图谱”，本库已有对应能力码与分册。查报告时按此表跳到既有条目，避免另起一套术语。

| 报告主题 | 本库能力码 | 既有载体 |
| --- | --- | --- |
| L0 环境绑定、L1 意图边界 | A4 权限与审批门控、B5 代码沙箱执行、I3 内容安全 / 注入防护 | `能力方向_A_Agent执行循环与工程能力.md`、`能力方向_B_工具接入能力.md`、`能力方向_I_安全与合规能力.md` |
| L2 知识地图、L3 取数与分页 | D3 混合检索+重排、D6 语义层 / 指标治理、D7 Text-to-SQL | `能力方向_D_RAG与知识能力.md` |
| L4 覆盖与证据、L6 决策边界 | D5 引用溯源 / 防幻觉、A9 结构化输出与护栏 | `能力方向_D_RAG与知识能力.md`、`能力方向_A_Agent执行循环与工程能力.md` |
| L5 源码血缘（文件行号 + commit） | B10 语义代码工具 | `能力方向_B_工具接入能力.md` |
| 三层缓存治理 | C2 前缀缓存复用、C3 PD 分离与分布式推理、C1 高吞吐推理服务 | `能力方向_C_模型服务能力.md`；`底层架构专题研究_扩充版_2026-12-14.html`（KV Cache 30 方案） |
| 改进记忆（SIM / CRSI、ACE playbook） | A8 长期记忆、A11 提示自动优化 | `能力方向_A_Agent执行循环与工程能力.md` |
| 证据链与可观测 | A12 观测与追踪、A13 评测 harness | `Agent与Harness全景扩展_2026-12-14.html`（可观测、持久执行两节） |
| 企业 SOP 与审批 | A10 多代理编排、A5 检查点与回滚、A6 会话持久化与断点续跑 | `能力方向_A_Agent执行循环与工程能力.md`、`能力方向_F_应用形态能力.md` |
| Harness / 上下文 / 记忆 / 沙箱 / Skills 全景 | A1、A7、B11、B5 | `Agent与Harness全景扩展_2026-12-14.html` |

## 附录 B　仓库清单复核（2026-12-18）

报告第 9 章列出 10 个仓库。逐条对照本库 2074 条项目与 GitHub API 后：**5 个已在库，5 个未收录但仓库真实存在**。

| 仓库（报告写法） | 报告标记 | 本库状态 | 2026-12-18 复核要点 |
| --- | --- | --- | --- |
| `knowflow-ai/KnowWork` | 原文 · 企业 Agent | **未收录** | API 存在；Python；Apache-2.0；252★；最近 push 2026-12-14；创建 2026-10-21；仓库自述“基于 DeepSeek Harness 的企业级私有化 Agent 平台” |
| `deepseek-ai/deepseek-harness` | 原文 · 运行时 | 已收录 `repo:deepseek-ai/deepseek-harness`（L4 / 94 分） | 方向 A；能力码 A1/A7/A10 |
| `NousResearch/hermes-agent` | 源码 · 多 Agent | 已收录 `repo:nousresearch/hermes-agent`（L4 / 94 分） | 方向 F；能力码 F5；报告用它作缓存作用域与前缀门控的源码依据 |
| `xlang-ai/OSWorld` | 基准 | 已收录 `repo:xlang-ai/osworld`（L4 / 97 分） | 方向 A；能力码 A13 |
| `stanford-iris-lab/meta-harness-tbench2-artifact` | 扩展 | **未收录** | API 存在；Python；无 License；1,278★；最近 push 2026-03-26；仓库描述自述 Terminal-Bench 2.0 76.4%（Claude Opus 4.6） |
| `ace-agent/ace` | 扩展 | **未收录** | API 存在；Python；Apache-2.0；1,515★；最近 push 2026-08-24；仓库自述 Agentic Context Engineering |
| `PrimeIntellect-ai/prime-agent` | 扩展 | **未收录** | API 存在；Rust；许可 NOASSERTION；23,159★；最近 push 2026-12-18；仓库自述 self-improving RLM agent |
| `EverMind-AI/EverMemOS` | 扩展 | **未收录** | 已改名：API 返回 `EverMind-AI/EverOS`；Python；Apache-2.0；14,110★；最近 push 2026-12-18；定位“可移植记忆层” |
| `simular-ai/agent-s` | 扩展 | 已收录 `repo:simular-ai/agent-s`（L4 / 97 分） | 方向 B；能力码 B4；库内规范写法为 `simular-ai/Agent-S` |
| `Arize-ai/phoenix` | 扩展 | 已收录 `repo:arize-ai/phoenix`（L4 / 94 分） | 方向 A；能力码 A12 |

> 星标、许可、push 时间为 GitHub API 在 2026-12-18 的返回值，会随时间变化；`NOASSERTION` 与“无 License”表示仓库未给出可识别许可，不等于可自由使用。5 个未收录仓库已写入 `归档/项目研究库/inbox/agent_harness_repos_2026-12-18.json`，待下一轮扩容按 `_additions` → `_dump_projects` → `_gen_docs` 的受控流程入库，并同步研究库与分片。

## 附录 C　复核边界与引用纪律

**本轮实际做过的检查（可重复）**

1. 原文完整性：107,796 字节，SHA-256 与交付值一致；解析出 13 个 `<section>`、13 张表、21 个 `<figure>`。
2. 仓库存在性：第 9 章 10 个仓库逐一核对；5 个已在研究库，5 个经 GitHub API 确认存在并记录基础元数据（附录 B）。
3. 库内档案：5 个已收录仓库的档案 ID、深度等级与能力码，取自 `归档/项目研究库/research_db.json`（v534）与 `归档/_projects_dump.json`。

**未复核、不得当作本库结论的内容**

- 全部论文数字：Google SIM（`arXiv:2611.18856`）、CUA-SEE（`arXiv:2611.30962`）、OSWorld 2.0（`arXiv:2606.29537`）、ACE（`2510.04618`）、HarnessBank（`2607.13683`）、Meta-Harness（`2603.28052`）、MESH-Harness（`2610.05300`）、MoMHa（`2609.30967`）、Prime Agent（`2608.23552`）、EverMemOS（`2601.02163`）、Agent S4（`2610.28601`）、证据追踪综述（`2606.04990`）。这些编号与结论均按原文保留，未逐篇打开论文核对。
- 厂商文档数字：vLLM APC、SGLang Unified Radix Cache（“L3 命中率近 98%”）、Gemini Implicit Caching（“4096 token 门槛、读取 95% 折扣”）、Anthropic / DeepSeek 缓存 TTL 与倍率。
- 五篇微信文章原文（报告称 2026-12-14 / 2026-12-15 发布）：本库未取得原文，只保留报告转述。
- 报告自定的 A / B / C 证据分级是**报告作者的判断**，本库不因收录而将其升级为 A 级证据。

**写入研究档案时的规则**

- `benchmarks` 字段：只能写“据报告自述，未独立复核”的数字；没有可核验来源就留空，遵守本库“benchmarks 缺口不补造”的纪律。
- 引用格式：`据《Agent Harness 工程研究手册》（2026-12-18）第 X 章`；涉及仓库元数据时写“2026-12-18 GitHub API”。
- 不要把报告里的“核验截止 2026-12-18”改写成“本库已核验”，也不要把单次运行、厂商说明当独立基准。

## 附录 D　接入记录

| 动作 | 位置 | 说明 |
| --- | --- | --- |
| 原文归档 | `AgentHarness工程研究手册_2026-12-18.html`（仓库根） | 字节级保留，SHA-256 见文首 |
| 全文转换 | 本文件 | 13 章文字、13 张表、5 个 JSON / TypeScript 代码块（含 8 个接口定义）、图注；SVG 图形保留在原文 |
| 导航登记 | `总导航_README.md` §研究成果与工具产物 | 新增“专题研究手册”一行 |
| 文档索引 | `docs/INDEX.md` §3.1 研究报表 | 登记 HTML 与本 Markdown |
| RAG 语料 | `归档/*.md` 自动收录 | 运行 `python 归档/research_db.py rag build` 后可按“证据义务 / prefix_contract / L0-L6”检索 |
| 候选清单 | `归档/项目研究库/inbox/agent_harness_repos_2026-12-18.json` | 5 个未收录仓库 + API 元数据，待扩容批次 |
| 结构门禁 | `归档/_verify_structure.py` 的 `ALLOWED_EXTRA` | 放行新增 HTML，保持根目录白名单一致 |

**更新记录**

- 2026-12-18：首次收录。原文归档、全文转换、导航与索引登记、仓库复核、候选清单落地；研究库版本不变（v534），未写入任何未复核数字。
