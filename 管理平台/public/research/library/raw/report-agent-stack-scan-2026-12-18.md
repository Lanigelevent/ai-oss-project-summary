# Agent 底层架构 · 本地 Harness · 实用 Skill 扩容报告（2026-12-18）

> 本轮专门围绕三条主线做“大范围收集”：**Agent 执行内核与底层架构、本地 Harness/编码代理编排、可落地的 Skill/MCP 生态**。22 条新增项目全部走完 `映射总表 → 12 份方向文档 → _projects_dump.json → sync_new_repos.py → 深度深化 → relations` 全链路，全部 L4。

## 0. 执行结果

| 指标 | 扩容前 v493 | 扩容后 v498 |
|---|---:|---:|
| 仓库档案 | 1,941 | **1,963** |
| 研究方案 | 84 | 84 |
| 总档案 | 2,025 | **2,047** |
| L4 专家 | 2,025 | **2,047（100%）** |
| 关系 | 4,890 | **4,945** |
| 证据链 | 15,264 | **15,528** |
| 剩余字段缺口 | benchmarks 1,519 | benchmarks 1,538 |

- 主库：**1,963 条目**（1,959 个 GitHub 仓库 + 4 个非 GitHub 入口）；`NEW11` 665→**687**；**104/104 能力码**。
- 新增主码分布：A1×8、A8×3、B5×3、B1×3、A10×2、F12×2、A6×1。
- 当前能力码覆盖量：A1=54、A6=34、A8=46、A10=64、B1=69、B5=22、F12=134。

## 1. Agent 执行内核与本地 Harness（8 条）

| 项目 | 主码 | 星标 | 许可 | 最近提交 | 定位 |
|---|---|---:|---|---|---|
| [xai-org/grok-build](https://github.com/xai-org/grok-build) | A1 | 28,317 | Apache-2.0 | 2026-09-29 | 终端编码代理：全屏 TUI、shell/网页/长任务、无头与 ACP 嵌入 |
| [1jehuang/jcode](https://github.com/1jehuang/jcode) | A1 | 22,668 | MIT | 2026-12-17 | Rust 高性能编码代理，面向数十个并行代理 |
| [HKUDS/DeepCode](https://github.com/HKUDS/DeepCode) | A1 | 16,936 | MIT | 2026-12-16 | 开源编码代理：改代码、跑测试、断点续跑 |
| [HKUDS/OpenHarness](https://github.com/HKUDS/OpenHarness) | A1 | 16,327 | MIT | 2026-11-23 | 工具调用、技能、记忆、多代理协作的轻量基础设施 |
| [microsoft/FreeHand](https://github.com/microsoft/FreeHand) | A1 | 12,903 | MIT | 2026-12-17 | 极简 Harness：约 200 字运行时说明 + 一个 bash 工具 |
| [zai-org/ZCode](https://github.com/zai-org/ZCode) | A1 | 9,214 | Apache-2.0 | 2026-12-07 | 桌面/浏览器/终端三形态的 AI 编程工作台 |
| [truefoundry/trueforge](https://github.com/truefoundry/trueforge) | A1 | 7,230 | MIT | 2026-12-17 | 代理运行时：模型、MCP、技能、沙箱、审批、会话状态 |
| [strands-agents/harness-sdk](https://github.com/strands-agents/harness-sdk) | A1 | 9,510 | Apache-2.0 | 2026-12-17 | Python/TS/Rust 的进程内 Agent SDK 与 Harness |

**架构观察**：这批项目把 Harness 的竞争点从“提示词”转向 **运行时契约**——工具循环、上下文控制、审批/沙箱、会话持久化、MCP 与多代理编排。`FreeHand` 代表“把决策权交还模型”的极简路线；`OpenHarness/trueforge/harness-sdk` 代表“平台化运行时”路线；`grok-build/jcode/ZCode/DeepCode` 代表终端编码代理的工程化路线。

## 2. Agent 记忆（3 条）

| 项目 | 主码 | 星标 | 许可 | 最近提交 | 定位 |
|---|---|---:|---|---|---|
| [tigerless-labs/agent-memory](https://github.com/tigerless-labs/agent-memory) | A8 | 3,068 | MIT | 2026-12-16 | Markdown 真源 + SQLite 可删索引的跨代理长期记忆 |
| [AVIDS2/memorix](https://github.com/AVIDS2/memorix) | A8 | 996 | Apache-2.0 | 2026-12-16 | Git 项目锚定的跨代理、时间感知记忆层 |
| [WujiangXu/A-mem](https://github.com/WujiangXu/A-mem) | A8 | 1,029 | MIT | 2026-10-28 | Agentic Memory 论文复现；FlexA-Mem 预算自适应历史压缩 |

**架构观察**：记忆层正在从“向量库检索”分化为 **可审计的本地文件/ Git 真源 + 索引缓存** 与 **研究型 agentic memory** 两条路线；前者更适合编码代理，后者提供 LongMemEval/LoCoMo/SWE-bench 等评测口径。

## 3. 多代理编排与沙箱（6 条）

| 项目 | 主码 | 星标 | 许可 | 最近提交 | 定位 |
|---|---|---:|---|---|---|
| [google/ax](https://github.com/google/ax) | A10 | 15,363 | Apache-2.0 | 2026-12-16 | 声明式集群级 Agent 编排器，基于 Agent Substrate 沙箱 |
| [VRSEN/agency-swarm](https://github.com/VRSEN/agency-swarm) | A10 | 4,656 | MIT | 2026-12-16 | 基于 OpenAI Agents SDK 的组织化多代理框架 |
| [parcadei/Continuous-Claude-v3](https://github.com/parcadei/Continuous-Claude-v3) | A6 | 3,966 | MIT | 2026-11-16 | Claude Code 持续化环境：hooks/账本/109 skills/32 agents |
| [kubernetes-sigs/agent-sandbox](https://github.com/kubernetes-sigs/agent-sandbox) | B5 | 4,943 | Apache-2.0 | 2026-12-17 | K8s Sandbox CRD/控制器，隔离交给 gVisor/Kata |
| [deeplethe/sandstorm](https://github.com/deeplethe/sandstorm) | B5 | 6,094 | Apache-2.0 | 2026-12-16 | 高密度沙箱：暂停/快照/恢复，gVisor + Firecracker |
| [earendil-works/gondolin](https://github.com/earendil-works/gondolin) | B5 | 2,561 | Apache-2.0 | 2026-12-09 | 本地 Linux microVM，宿主侧网络/文件策略 |

**架构观察**：编排层出现“**K8s 式声明式 + 集群级调度**”（AX、agent-sandbox）与“**单机/团队级多代理编排**”（agency-swarm、Continuous Claude）两条路线；沙箱从“代码执行”升级为 **有状态、可快照、可策略化** 的代理运行时。

## 4. 实用 Skill / MCP（5 条）

| 项目 | 主码 | 星标 | 许可 | 最近提交 | 定位 |
|---|---|---:|---|---|---|
| [kajisho5/ffmpeg-skill](https://github.com/kajisho5/ffmpeg-skill) | F12 | 17,418 | MIT | 2026-12-17 | 41 个本地 FFmpeg 工具 + MCP，给编码代理视频剪辑能力 |
| [PenglongHuang/chinese-novelist-skill](https://github.com/PenglongHuang/chinese-novelist-skill) | F12 | 6,482 | MIT | 2026-12-04 | 中文长篇小说技能：问答、记忆、续写、并行模式、校验 |
| [GLips/Figma-Context-MCP](https://github.com/GLips/Figma-Context-MCP) | B1 | 16,457 | MIT | 2026-12-08 | Figma 设计数据 MCP，支持一次性还原设计 |
| [hangwin/mcp-chrome](https://github.com/hangwin/mcp-chrome) | B1 | 12,600 | MIT | 2026-01-06 | Chrome 扩展式 MCP，直接复用日常浏览器 |
| [BeehiveInnovations/pal-mcp-server](https://github.com/BeehiveInnovations/pal-mcp-server) | B1 | 11,928 | NOASSERTION | 2026-11-23 | 多 CLI/多模型统一上下文与工作流 MCP |

**生态观察**：实用 Skill 的形态已经分化为 **本地能力包**（FFmpeg、中文小说）、**设计/浏览器数据桥**（Figma、Chrome MCP）与 **多模型工作流层**（PAL）。共同点是“把外部工具/数据变成代理可调用的结构化能力”，而不是再做一个聊天 UI。

## 5. 质量门禁

| 门禁 | 结果 |
|---|---|
| spec 硬校验 | **732/732** 通过 |
| 映射总表重建 | **逐行完全一致 True**（1,962 行） |
| 三方一致性 | A/B/C/D/E 全 0；104/104 能力码 |
| 结构 | 12 份方向文档 1,963 条；重复/缺失/字段缺失 0；既有 2 项偏差零新增 |
| 幂等 | 25 份产物 **0 变化** |
| 落位 | NEW11 **687** 条、未落位 0 |
| 研究库 | v498；1,963 repos + 84 showcase = **2,047 条全 L4**；relations 4,945；证据 15,528 |
| 严格校验 | `verify --strict` 通过；UI digest 一致 |
| 测试 | 研究库五套 **51/25/23/38/12** 全绿；平台 **69/69**；ESLint 0 error；类型检查 0 诊断 |

## 6. 边界与后续

- `benchmarks` 仍有 **1,538** 个缺口；本批 22 条中多数没有官方评测数据，未补造。候选 1,015、仍缺 523。
- `FreeHand` 的“五基准、三模型族”为 README 自报口径；`A-mem` 是论文复现仓库，生产应转向 A-mem-sys；`google/ax` 自述预稳定、可能破坏性变更；`pal-mcp-server` 许可为 NOASSERTION，商用需核对。
- 本地 Harness 的下一轮重点：**上下文压缩/恢复、权限与审批、MCP 工具治理、沙箱生命周期、跨代理记忆一致性**；不继续按“星标越高越好”堆量。
