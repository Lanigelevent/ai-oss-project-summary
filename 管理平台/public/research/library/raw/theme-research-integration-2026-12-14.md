# AI 开源项目汇总 · 研究成果总集成（2026-12-14）

> **性质**：第十八轮数据成果 + 三批架构研究的**单一权威入口**。后续引用请以本文为准；v1/v2/全景三份专题报告作为分册保留，不再作为独立权威源。
> **摘要（60 字内）**：1902 条项目库 + 三专题 69 方案 + 十方向全景 + 桌面 exe，统一去重分类与选型索引。
> **数据基线**：项目库 **1902 条**（映射总表 1901 行）｜规格条目 **670 条全绿**｜NEW11 **626 条**｜四项验收全通过｜环境四字段实证 **49%**。
> **当日新增**：三专题建议补录 10 项已入库（详见第 10 节）；管理平台已打包为可点击 exe（详见第 11 节）。

---

## 目录

- [1. 成果全景与版本关系](#1)
- [2. 数据基线（第十八轮）](#2)
- [3. 统一分类：13 个主题域](#3)
- [4. 三专题：底层架构（69 方案）](#4)
- [5. 全景扩展：10 个相邻方向](#5)
- [6. 跨主题关系与去重规则](#6)
- [7. 选型总表](#7)
- [8. 版本口径与风险提示](#8)
- [9. 来源总索引](#9)
- [10. 建议补录：18 项收敛为 10 项入库](#10)
- [11. 桌面管理平台：可点击 exe](#11)

---

<a id="1"></a>
## 1. 成果全景与版本关系

### 1.1 四批成果

| 批次 | 日期 | 内容 | 规模 | 状态 |
|---|---|---|---|---|
| **A. 数据主库** | 2026-12-13~14 | 第十八轮广搜入库（+616）+ 三专题建议补录（+10） | 1276→**1902** 条；映射总表 **1901** 行 | 权威数据 |
| **B. 专题 v1** | 2026-12-14 | KV Cache / 多 Agent / 自主任务首轮研究 | 30 方案 | 已被 v2 覆盖，归档分册 |
| **C. 专题 v2** | 2026-12-14 | 三专题扩充（含模型结构、协议、评测等） | **69 方案**，41 arXiv | 权威分册 |
| **D. 全景扩展** | 2026-12-14 | 三方向之外的 10 个相邻方向 | 10 方向，30 卡片 | 权威分册 |
| **F. 建议补录** | 2026-12-14 | 三专题 18 项建议收敛后实际入库 10 项 | 规格 660→**670**、NEW11 616→**626** | 已并入 A |
| **G. 桌面管理平台** | 2026-12-14 | 本地平台打包为可点击便携 exe | 105 MB 单文件、6 视图交互面板 | 工具产物 |
| **E. 本文** | 2026-12-14 | 统一入口：去重、分类、关系、选型 | 13 主题域 | **当前权威入口** |

### 1.2 文件清单

**主库（12+1 份文档）**：`总导航_README.md`、`按约束索引.md`、`能力方向_A~M_*.md`（12 份）
**研究分册**：
- `归档/主题研究_底层架构三专题_2026-12-14.md`（v1，历史）
- `归档/主题研究_底层架构三专题_扩充版_2026-12-14.md`（v2）
- `归档/主题研究_Agent与Harness全景扩展_2026-12-14.md`（全景）
- 同名 HTML 三份（单文件、零外部资源，可直接打开）
**数据源与验收**：`归档/_projects_dump.json`、`_env_final.json`、`_repo_files.json`、`_research11/spec_*.json`、`_verify_w3.py`、`_deep_audit.py`、`_verify_rebuild.py`、`_verify_idempotent.py`
**留档**：`归档/_快照_第18轮前_2026-12-13/`、7 份 `*_before_w3*.bak`

---

<a id="2"></a>
## 2. 数据基线（第十八轮）

### 2.1 核心数字

| 指标 | 上一轮 | 本轮 |
|---|---:|---:|
| 文档条目总数 | 1892 | **1902（+10 补录）** |
| 映射总表行数 | 1891 | **1901** |
| 规格条目 | 660 | **670（全绿）** |
| 版本要求有实证 | 51% | **69%** |
| 系统平台有实证 | 63% | **79%** |
| 依赖项有实证 | 56% | **70%** |
| 部署要求有实证 | 63% | **90%** |
| 四字段全实证 | 40% | **49%** |
| 无代表项目的能力码 | 0 / 104 | **0 / 104** |
| 文件级取证 | — | 587 候选 / **582 成功** |

### 2.2 四项验收（全绿，作为整合后仍需保持的门禁）

1. `_deep_audit.py`：A 主表↔映射总表缺漏 0 / B 能力码不一致 0 / C 反向 0 / D 空码 0 / E RAG 133 行与 OCR 143 行全一致
2. `_verify_rebuild.py`：从 11-20 备份重建，**逐行完全一致 True**（1901 行；新增行落入含专项并入行的分节时须先跑 `_resync_snapshot.py` 同步基准）
3. `_verify_idempotent.py`：完整链路连跑两次，**18 份产物 MD5 全不变**
4. `_verify_w3.py`：1902 条、NEW11 626 条全部落位、结构问题 0

### 2.3 数据流水线（改动必走，禁止直接编辑方向文档）

`检索(_gap_hunt11)` → `复核(_gap_verify11)` → `README/文件取证(_fetch_readme/_sweep_repo_files)` → `研究包(_gap_pack11)` → `规格(_research11/spec_*)` → `硬校验(_gap_spec_check11)` → `生成 NEW11(_gen_new11)` → `应用(_apply_additions)` → `重建(_restructure/_render_specials/_dump_projects/_build_env/_gen_docs/_gen_nav/_gen_constraints)` → 四项验收。

**两个已修根因**：① 改名后并入行快照不同步（修 `_append_specials.py` 落新址 + `_resync_snapshot.py` canonical 判重）；② 专项源旧链接致跨表对账失败（修 `_render_specials.py` 输出 canonical + 源文件同步）。

---

<a id="3"></a>
## 3. 统一分类：13 个主题域

把三专题 69 方案与全景 10 方向合并为**互不重叠的 13 域**，每域指定唯一主归类：

| 域 | 主题 | 来源 | 主归类内容 |
|---|---|---|---|
| A | KV 模型结构 | v2 | MLA / GQA / YOCO / CLA / MLKV |
| B | KV 位置与内核 | v2 | YaRN / FlashAttention / FlashDecoding / FlashInfer |
| C | KV 调度 | v2 | Chunked Prefill / 投机解码 |
| D | KV 量化与驱逐 | v2 | KVQuant / KIVI / H2O / SnapKV / StreamingLLM |
| E | KV 存储与分布式 | v2 | PagedAttention / RadixAttention / vLLM 前缀缓存 / DistServe / TRT-LLM / HiCache / LMCache / Mooncake / CacheGen / FlexGen / Ring Attention |
| F | 多 Agent 协作 | v2 | 角色流水线 / 对话事件 / 图状态机 / 任务委派 / 账本驱动（MetaGPT 等 9 框架） |
| G | 自主任务系统 | v2 | Devin / SWE-agent / OpenHands / Agentless / mini-SWE-agent / Claude Code / Codex / Cline / Aider / OpenManus 等 |
| H | 评测基准 | v2 | SWE-bench / Verified / Pro / Multimodal / GAIA / WebArena / OSWorld / τ-bench / BFCL / AgentBench / METR |
| I | Harness 与上下文 | 全景 | Harness 运行时 / Context Engineering |
| J | 记忆与协议 | 全景 | 长时记忆（Letta/Mem0/Graphiti/Cognee）/ MCP·A2A·AG-UI·ACP·Tool Search·Gateway |
| K | 能力与治理 | 全景 | Skills/Plugin/Rules / 安全权限 OPA·Cedar / 审计 |
| L | 执行与运维 | 全景 | 沙箱工作区 / 可观测评测 / AgentOps 持久执行 |
| M | 界面与动作 | 全景 | GUI / Computer-use / 移动 / 语音 / 多模态 |

**去重规则**：
1. 一项目只在一域详述，其余域用「见域 X」交叉引用。
2. Letta 主归 J（记忆），在 I（Harness）与 F（多 Agent）只提关系。
3. Microsoft Agent Framework 主归 I（Harness），在 F 只作为 AutoGen 继任者标注。
4. LangGraph checkpointer 主归 L（持久执行），LangGraph 编排主归 F。
5. WebArena/OSWorld 主归 H（评测），在 M（GUI）只作为基准参照。
6. MCP/A2A/AG-UI/ACP 主归 J（协议），在 F/K/L 只作为接口挂起点。

---

<a id="4"></a>
## 4. 三专题：底层架构（69 方案）

### 4.1 KV Cache（30 方案，域 A–E）

**核心结论**：KV Cache 是**六层技术栈**，且各层正交可叠加：

```
模型结构(MLA/GQA/YOCO/CLA) → 位置编码(YaRN/NTK)
  → 内核调度(Flash/Chunked Prefill/投机解码) → 量化驱逐(KIVI/KVQuant/H2O/SnapKV/StreamingLLM)
  → 存储分层(PagedAttention/TRT-LLM/HiCache/LMCache/Mooncake/CacheGen)
  → 分布式长序列(Ring/Striped Attention)
```

| 层 | 关键方案 | 最重要的数字 | 主要代价 |
|---|---|---|---|
| 模型结构 | MLA | KV −93.3%、吞吐 5.76× | 需预训练期决定 |
| 模型结构 | GQA uptraining | KV 4×，仅 5% 预训练算力 | 略损表达力 |
| 模型结构 | YOCO | 65B KV −80×，1M prefill 71.8× | 需重训 |
| 内核调度 | FlashDecoding | 512→64k 解码最高 8× | num_splits 调参 |
| 内核调度 | Chunked Prefill | 容量 2.6–5.6×，TBT P99 0.68→0.14s | chunk 过小反降效 |
| 量化 | KIVI | 内存 −2.6×、吞吐 2.35–3.47× | 2-bit 精度风险 |
| 驱逐 | SnapKV | 生成 3.6×、内存 8.2× | 不加速 prefill |
| 流式 | StreamingLLM | 4M token 稳定、快 22.2× | 无长期记忆 |
| 显存 | PagedAttention | 请求速率 1.7–2.7× | 算子慢 20–26% |
| 复用 | RadixAttention | 吞吐 6.4× | 前缀不稳则失效 |
| 分离 | DistServe | 4.48×/10.2×（v1）、7.4×/12.6×（v3） | 不提总吞吐 |
| 分层 | LMCache | 吞吐 15×、TTFT −1.53~1.84× | 远程加载可能慢于 prefill |
| 分布式 | Mooncake | 容量 +59%~498% | 依赖 RDMA |
| 传输 | CacheGen | 体积 −3.7~4.3×、TTFT 3.1–4.7× | 需离线预编码 |
| 离线 | FlexGen | 吞吐 >40×（4-bit 约 100×） | 以延迟换吞吐 |

**易踩的坑**：Dynamic RoPE scaling 必须缓存 pre-RoPE KV；投机解码 EAGLE-3 上 91.6–96.3% 验证 KV 被丢弃；前缀复用需优先级与租户隔离；KV 量化与投机草稿精度冲突。

### 4.2 多 Agent 协作（19 框架，域 F）

**五种架构族**：角色流水线（MetaGPT/ChatDev）/ 对话事件（AutoGen/AgentScope/CAMEL）/ 图状态机（LangGraph/MAF）/ 任务委派（CrewAI/OpenAI Agents SDK）/ 账本驱动（Magentic-One）。
**状态**：AutoGen 2026-11 归档（→ MAF / AG2），Swarm 归档仅教学，Flowise 2026-08 EOL。
**选型**：严格可控→LangGraph；角色团队→CrewAI；企业图式→MAF；最小抽象→smolagents；跨会话记忆→Letta；OpenAI 生态→Agents SDK。

### 4.3 自主任务（20 项，域 G+H）

**核心判断**：可靠性是系统属性（harness engineering 六要素：沙箱权限/检查点/确定性自验证/上下文压缩/预算时限/可观测），不是模型属性。
**「简单派」回归**：Agentless（固定三阶段，Lite 40.7%/Verified 50.8%）、mini-SWE-agent（约 100 行，官方统一 harness，Claude 4.5 Opus 76.8%/$0.75）。
**评测换轨**：OpenAI 停报 SWE-bench Verified（≥59.4% 测试缺陷 + 污染）；读榜三原则——看 harness 审计与公开轨迹、同模型换脚手架可差 10–20 分、自建私有集。

---

<a id="5"></a>
## 5. 全景扩展：10 个相邻方向（域 I–M）

| 方向 | 定义一句话 | 核心能力 | 典型场景 | 代表项目 | 与三专题的差异 |
|---|---|---|---|---|---|
| I-① Harness | 模型之外所有代码/配置/执行逻辑；模型提出、harness 处置 | 九组件控制链、成熟度 L0–L5、可信控制面外置 | 代码流水线、运营自动化、长时科研 | Claude Agent SDK、Deep Agents、MAF、Harness² | 是执行基底；编排是其内组件；换 harness 可使 GPT-4 SWE-bench Lite 2.7%→28.3% |
| I-② 上下文工程 | 策展并维护最优 token 集合 | reduce/clear、compaction、offload、progressive、子代理隔离、prompt caching | 超长会话、MCP 主机、跨会话延续 | Claude Code compaction、Tool Search、LangChain Middleware | 与多 Agent 关系最紧（token 解释 80% 差异）；与 KV 互补但不同层 |
| J-③ 长时记忆 | 代码替无状态模型存下并按需放回 prompt 的东西 | CoALA 四记忆、七问题、四种写入权 | 跨会话画像、事实更新、多跳问答 | Letta、Mem0、Graphiti、Cognee | 经检索进入上下文；共享块可作多 Agent 协调原语 |
| J-④ 协议 | 连接标准：工具/agent/UI/IDE | MCP 无状态化、A2A Task 8 状态、AG-UI 31 事件、ACP、Tool Search、Gateway | 接外部工具、跨厂商协作、IDE 助手 | MCP/A2A/AG-UI/ACP、agentgateway | 接口标准，不规定内部编排；A2A 有 INPUT_REQUIRED 挂起点 |
| K-⑤ Skills | 把「怎么做一类任务」打包为可移植按需加载单元 | SKILL.md、三层渐进披露、description 路由、市场分发 | 跨工具复用流程知识 | agentskills.io、skills.sh、CAPA | harness 之上的内容层；不决定谁调谁 |
| K-⑥ 安全治理 | 谁授权、何时问人、拿什么审计 | ASI01–10、allow/ask/deny、guardrails vs OPA/Cedar、审计轨迹 | 工具投毒防御、权限门控、合规 | OWASP、OPA、Cedar、Claude 权限 | 横切层；ASI07/08 是编排层失效 |
| L-⑦ 沙箱 | 隔离一次性有状态执行环境 | 四层隔离、生命周期、凭据代理注入、资源限制、Git checkpoint | 运行不可信代码、并行探索 | E2B、Daytona、gVisor、Firecracker、WASM | 不是推理优化；限定自主任务爆炸半径；沙箱是安全边界不是 prompt |
| L-⑧ 可观测 | 把多步行为记为 trace 并打分 | OTel GenAI semconv、轨迹评测、agent 专属指标 | 生产排障、CI 回归门 | Langfuse、LangSmith、Phoenix、AgentOps | 定义「什么叫完成」；传统 APM 抓不到语义失败 |
| L-⑨ 持久执行 | 让运行扛过崩溃/部署/长等待 | 步骤日志确定性重放、持久定时器、fork/rewind | 长程编码、审批流、定时 agent | Temporal、Restate、DBOS、LangGraph checkpointer | 与 KV 互补；让 handoff 跨故障存活 |
| M-⑩ GUI/多模态 | 无 API 时靠屏幕感知与图形动作 | 感知/动作/grounding/安全、语音全双工 | 遗留门户、跨应用、移动、外呼 | browser-use、computer-use、UI-TARS、Pipecat/LiveKit | 最通用最慢的通道；升级顺序 搜索→API→浏览器→computer use |

---

<a id="6"></a>
## 6. 跨主题关系与去重规则

### 6.1 四层关系图

```
[用户/界面 M] ── 协议 J ── [能力封装 K] ── 安全治理 K(横切)
                      │
[Harness I] ←→ [上下文 I] ←→ [记忆 J]
      │              │              │
      └──── 沙箱 L ───┴──── 可观测 L ─┘
                      ↑
            持久执行 L（横切）
```

### 6.2 与三专题的接口

- **KV Cache（域 A–E）** 只在长会话/视觉上下文/语音延迟场景下与 I/M 发生成本关联；不改变 agent 能做什么。
- **多 Agent（域 F）** 与 I（harness）是包含关系，与 J（协议）是跨边界互操作，与 K（安全）是信任链失效面，与 L（持久执行）是可靠性下层。
- **自主任务（域 G/H）** 与所有相邻方向相关：harness 定上界、上下文/记忆定长程能力、沙箱定边界、可观测定成功、持久执行定存活、GUI 定动作通道。

### 6.3 去重执行清单（写新内容时遵守）

1. 新增项目先查 `归档/_projects_dump.json` 与本报告域表，确认主归类。
2. 同一项目跨主题只写一次详述，其余用「见域 X」。
3. 报告之间不复制整段；分册只写本域独有的深度内容。
4. 数字引用必须带版本与来源方（DistServe v1/v3、Mooncake FAST 版、AutoGen 归档状态）。

---

<a id="7"></a>
## 7. 选型总表（13 域合并）

| 想解决什么 | 域 | 首选 | 关键约束 |
|---|---|---|---|
| 从头训练长上下文模型 | A | MLA / YOCO / CLA + GQA | 预训练期决定架构 |
| 改造既有 MHA 模型 | A | GQA uptraining / TransMLA | 5% 算力，小损质量 |
| 通用在线 serving | E | PagedAttention + 前缀缓存 + Chunked Prefill | FlashInfer 作 kernel 底座 |
| TTFT/TPOT 双 SLO 严格 | E | PD 分离 + LMCache / HiCache | 不提总吞吐 |
| 显存不足 | D | KIVI / KVQuant + H2O / SnapKV | 必须单变量 A/B |
| 集群前缀复用 | E | HiCache L3 / Mooncake + CacheGen | RDMA / 网络后端 |
| 百万级长序列 | B/E | YaRN + Ring Attention + YOCO | 序列并行集群 |
| 离线批量超大模型 | E | FlexGen + 4-bit | 延迟换吞吐 |
| 严格可控多 Agent | F | LangGraph / MAF | 学习曲线 |
| 快速角色团队 | F | CrewAI | handoff 靠提示 |
| 跨会话画像 | J | Letta / Mem0 / Graphiti | 记忆腐化、基准漂移 |
| 接工具 / 跨厂商 / 进 IDE | J | MCP / A2A / AG-UI / ACP | 版本快变、ACP 歧义 |
| 工具太多占上下文 | J | Tool Search + Code Execution with MCP | defer_loading 不兼容 cache_control |
| 流程知识跨工具复用 | K | SKILL.md + progressive disclosure | 审 scripts/ 再装 |
| 每次调用前确定性把关 | K | allow/ask/deny + OPA/Cedar + gateway | guardrails 不作裁决者 |
| 运行不可信代码 | L | E2B / Daytona / gVisor / WASM | 沙箱重启不保留 KV |
| 长程编码（可控） | G | Claude Code / Cline / Codex | checkpoint + 沙箱 + Stop hook |
| 公平基线 / 研究起点 | G | mini-SWE-agent / Agentless | 约 100 行 / 不探索 |
| 搞不清为何错了 | L/H | Langfuse / Phoenix + OTel + 轨迹评测 | semconv 仍 Development |
| 任务跑得比部署周期长 | L | Temporal / Restate / DBOS | 许可需法务核对 |
| 没有 API 只能操作界面 | M | browser-use / computer-use / mobile / voice | OSWorld 2.0 长程仍短板 |
| 判断模型/脚手架好坏 | H | 自建集 + Terminal-Bench + METR | 榜单分数非能力真值 |

---

<a id="8"></a>
## 8. 版本口径与风险提示

1. **数字版本差异**：DistServe v1（4.48×/10.2×）与 v3（7.4×/12.6×）；Mooncake 以 FAST 2025 正式版（59%–498%）为准，非 arXiv v1 的 525%/75%；vLLM 前缀缓存 V0 默认关、V1 默认开。
2. **项目状态**：AutoGen 已归档（→ MAF / AG2 不同项目）；Swarm 归档仅教学；Flowise 2026-08 EOL；SK 进入维护荐 AF；AutoGPT Classic 不支持、Platform 为 PolyForm Shield。
3. **协议版本**：MCP 最新基线 2026-07-28（无状态化），下一版 2027-03-30；A2A v1.0.1（2026-05-28）；AG-UI 1.0；ACP 有 5 个同名规范（当前指 Zed）。
4. **OTel GenAI semconv 仍 Development**，属性名跨版本变过——钉 instrumentation 版本。
5. **评测污染**：SWE-bench Verified 已停报、Pro 约 30% 缺陷；记忆基准漂移超过系统差距（LoCoMo 6.4% 答案键错误）；榜单非能力真值。
6. **供应链**：Skill 注册表不审核，scripts/ 以用户权限运行；11 个 MCP registry 中 9 个未审核接受恶意提交。
7. **精度与安全**：KV 压缩须单变量 A/B；生产把确定性验证、deny 规则、OS 沙箱、预算时限作为硬配置，不依赖模型自觉。
8. **许可**：DBOS/Restate/Temporal 许可与运维足迹不同需法务核对；Dify Apache 2.0 附竞争云服务限制；Devin/Manus/Amp 闭源。

---

<a id="9"></a>
## 9. 来源总索引

**KV（域 A–E）**：arXiv 2205.14135 / 2307.08691 / 2303.06865 / 2305.13245 / 2308.16369 / 2403.02310 / 2309.00071 / 2309.06180 / 2309.17453 / 2310.01889 / 2311.09431 / 2310.07240 / 2312.07104 / 2401.09670 / 2401.18079 / 2402.02750 / 2404.14469 / 2405.04434 / 2405.05254 / 2405.12981 / 2406.09297 / 2407.00079 / 2501.01005 / 2502.07864 / 2510.09665

**多 Agent / 自主任务（域 F–H）**：arXiv 2303.17760 / 2307.07924 / 2308.00352 / 2308.08155 / 2310.08560 / 2402.14034 / 2411.04468 / 2504.13171 / 2210.03629 / 2303.11366 / 2304.03442 / 2307.03172 / 2310.06770 / 2402.01030 / 2405.15793 / 2407.01489 / 2407.16741 / 2410.03859 / 2412.21139 / 2503.14499 / 2504.21798；综述 2501.06322 / 2502.14321 / 2512.13564 / 2602.16313

**全景（域 I–M）**：
- 运行时/上下文/记忆：LangChain《Anatomy of an Agent Harness》· Wikipedia Agent harness · Microsoft Learn MAF · Anthropic《Effective context engineering》《Effective harnesses》《Demystifying evals》· Chroma《Context Rot》· CoALA arXiv:2309.02427 · LongMemEval arXiv:2410.10813 · Zep arXiv:2501.13956
- 协议/Skills/安全：modelcontextprotocol.io 规范与 RC 博文 · agent2agent.info · docs.ag-ui.com · agentclientprotocol.com / zed.dev/acp · agentskills.io · OWASP Agentic Top 10 · OWASP MCP Top 10 · LLM01:2026 · OPA · Cedar · CSA 研究笔记
- 沙箱/可观测/持久执行/GUI：E2B / Daytona / Docker / LangSmith / Cloudflare Sandboxes 文档 · gVisor / Firecracker 项目文档 · OpenTelemetry GenAI semconv · OpenInference · Langfuse / LangSmith / Phoenix / AgentOps 文档 · Temporal / Restate / DBOS / LangGraph 持久化文档 · OSWorld / WebArena / AndroidWorld / ScreenSpot-Pro / Full-Duplex-Bench · browser-use 与三家 computer-use API 文档

**主库验收**：`归档/_verify_w3.py` · `_deep_audit.py` · `_verify_rebuild.py` · `_verify_idempotent.py` · `归档/_归档说明.md` 第 24 节

---

<a id="10"></a>
## 10. 建议补录：18 项收敛为 10 项入库

### 10.1 清单分流

三专题研究 v1 列 6 项、v2 列 12 项，合计 **18 项建议**。逐项核对 canonical 名与在库状态后分流：

| 处置 | 数量 | 项目 / 依据 |
|---|---:|---|
| 已在库，不重复收录 | 5 | `letta-ai/letta`、`microsoft/agent-framework`、`huggingface/smolagents`、`agno-agi/agno`、`pydantic/pydantic-ai` |
| 闭源 / 无独立仓 | 1 | `Cognition/Devin`——原报告已注明作选型参考，不伪造仓库条目 |
| 仓库下线 / 已并入在库项目 | 1 | `microsoft/Magentic-One`——404；现为 `microsoft/autogen` 内的 AgentChat 团队 |
| 改名后已归档 | 1 | `FMInference/FlexGen` → `FMInference/FlexLLMGen`（archived），按流水线归档闸不新增 |
| **实际新增** | **10** | `UChi-JCL/CacheGen`、`FasterDecoding/SnapKV`、`FMInference/H2O`、`mit-han-lab/streaming-llm`、`deepseek-ai/DeepSeek-V2`、`jy-yuan/KIVI`、`microsoft/sarathi-serve`、`haoliuhl/ringattention`、`OpenAutoCoder/Agentless`、`SWE-agent/mini-swe-agent` |

### 10.2 流水线与质量门禁

1. **复核**：`_gap_verify11.py --repos-file _gap_hunt11_selected_supp.json`——search 命中 9、core 兜底 3，命中 2 处改名。
2. **取证**：`_fetch_readme11.py --repos-file _repos_supp2.json`——README **10/10** 取到。
3. **研究**：`_gap_pack11.py --tag supp` 生成 `pack_supp_01.json`；逐条写 `spec_supp_01.json`，evidence 均可在 README 原文逐字命中。
4. **硬校验**：`_gap_spec_check11.py`——**670/670 通过**（原 660 + 新 10）。
5. **生成与落位**：`_gen_new11.py` 重建 NEW11 616→**626**；`_apply_additions.py` 增量应用，映射总表 1891→**1901 行**；随后全链路重建。
6. **快照推进**：数据基准由 2026-12-13 推至 **2026-12-14**（`_build_env.py` NOW / `_gen_docs.py` SNAPSHOT / `_gen_nav.py` 三处同步）。
7. **根因修复（非绕过）**：8 个新仓落在「五、模型 / 推理 / 量化」分节，使 `_map_appended.json` 的 before 基准滞后，`_verify_rebuild.py` 一度报 10 行位置偏移；执行 `_resync_snapshot.py` 重同步后恢复 True。
8. **验收**：四项门禁复跑全绿——深审计 A–E 全 0 / 可重建 True / 幂等 18 产物 MD5 全不变 / 条目落位 1902、626 条未落位 0、结构问题 0。

**留档**：`归档/_快照_补录前_2026-12-14/`；`归档/_归档说明.md` 第 25 节；`归档/_research11/spec_supp_01.json`。

---

<a id="11"></a>
## 11. 桌面管理平台：可点击 exe

### 11.1 为什么要本地常驻

三条硬约束决定必须在本地跑服务端：① 用户自带 API 密钥需服务端持有；② 定时任务需后台常驻；③ 跨站调用需服务端代理规避 CORS。云服务免密钥 LLM 不接受自定义 endpoint/key，也无 cron，故本地常驻是唯一解。

### 11.2 交付物与交互

| 产物 | 说明 |
|---|---|
| `管理平台/dist/AI开源项目管理平台-便携版.exe` | **105 MB 单文件**，双击即用，无需安装、无需 Node |
| `管理平台/dist/使用说明.txt` | 启动、托盘、数据位置、快捷键与排障 |
| `管理平台/dist/win-unpacked/` | 解包目录，便于调试与二次打包 |

**六视图图形面板**：总览 / 模型配置 / 数据源 / 定时任务 / 执行日志 / 成果库；深色主题、响应式表格与卡片、模态框、日志抽屉。

**交互增强**：系统托盘（关闭窗口隐藏后台、双击唤回、右键菜单）、数字键 1–6 切视图、Esc 关弹窗、数据目录快捷按钮、本地目录可视化选择、任务完成提示；单实例锁、外部链接交系统浏览器、配置损坏自动备份重建、随机端口不与 3000 冲突。

### 11.3 数据与验收

- 配置 / 数据源 / 任务 / 日志 / 成果落在 `~/.ai-oss-console/`（`data/` + `workspace/`），与 exe 分离，升级替换 exe 不丢数据；密钥仅存本地、界面掩码显示。
- 本地文档数据源仅允许读取 `workspace/` 内的文件（安全限制）。
- **实机验收**：最终 exe 启动后原生窗口标题正确、内嵌服务 `/api/health` 正常、动态端口（实测 9982）、桌面 UI 资源生效；创建数据源写入 `~/.ai-oss-console/data/sources.json` 验证持久化通过（验证数据已清理）。
- **构建要点**：宿主注入 `ELECTRON_RUN_AS_NODE=1` 会使 Electron 被当纯 Node 运行，构建与测试须先移除该变量与 `NODE_OPTIONS`；签名资源从国内镜像预置到 `%LOCALAPPDATA%/electron-builder/Cache/winCodeSign-2.6.0/` 后以 `ELECTRON_BUILDER_OFFLINE=true` 离线构建。
- **备份**：改造前代码存于 `管理平台/_backup_before_desktop/`。
