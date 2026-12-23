# 能力方向 F. 应用形态能力

> 成品应用形态：多模型聊天门户、工作流自动化、低代码 Agent 平台、IM 渠道、个人助理网关、PR 评审、对话式数据探索、Notebook、角色扮演、科研辅助、企业知识搜索、技能包生态、实时语音 Agent、AI 邮件、Vtuber、可穿戴。

> **收录 392 个项目** ｜ 归属本方向的能力编号：F1、F2、F3、F4、F5、F6、F7、F8、F9、F10、F11、F12、F13、F14、F15、F16 ｜ 数据快照：**2026-12-14（主体）+ 2026-12-18（144 条扩容）+ 2026-12-19（5 条 AgentHarness 扩容）**（GitHub API 实测刷新）

> 本文档是本方向的**唯一权威清单**：每个项目逐项给出仓库地址、最近更新日期、项目详情、核心能力特点，以及开发环境与运行环境（版本要求 / 系统平台 / 依赖项 / 部署要求）。总导航只做索引，不重复项目明细。

**证据标记**：✅实测＝本次由 GitHub API / PyPI / npm / Go proxy / crates.io 实取；✅README＝实抓仓库 README 提取；📘文档＝本地源文档明示；🔶推断＝按主语言生态或项目形态给出的**参考下限**，非官方声明，落地前请以官方 README 为准。

## 📑 目录

> 本文按 **分组**组织；下方分组名可点击直达对应分组（条目数为该分组项目数）。

- [方向性结论](#sec-conclusion)
- [本方向能力点](#sec-caps)
- [⚖ 选型与落地风险](#sec-selection)
- **项目清单**
    - [多模型门户与个人助理（66 项）](#grp-portal)
    - [工作流、低代码与自托管平台（57 项）](#grp-flow)
    - [协作接入：IM 与 PR 评审（34 项）](#grp-collab)
    - [DeepSeek Harness 专属插件生态（14 项）](#grp-dsh)
    - [插件市场与技能注册表（17 项）](#grp-market)
    - [技能包与客户端扩展（64 项）](#grp-skill)
    - [数据探索、科研与实时语音交互（73 项）](#grp-data)
    - [创作、陪伴与随身硬件（40 项）](#grp-create)
    - [桌面 OCR 与截图取字工具（25 项）](#grp-ocr)
    - [其它本地工具（2 项）](#grp-misc)

<a id="sec-conclusion"></a>
## 方向性结论

> 以下结论是**跨项目的横向技术脉络**（早期体检沉淀的判断 + 2026-11-27 按当前分组口径补齐），**按当前分组口径落到本方向**，说明同一批项目之间的关系（此前只作为孤立条目存在）。

**SuperAgent harness**

> **deer-flow**（编排子代理 + 记忆 + 沙箱的长程框架）与 **Tongyi DeepResearch**（30B 级 Agentic 研究模型）是长程 Agent 框架与研究型模型的代表，完整说明见 A 方向同名结论。

**中文信息采集**

> **Folo**（RSS + AI 聚合）与 B 方向的 MediaCrawler（中文社媒采集）构成两条信息入口路线，完整说明见 B 方向同名结论。


<a id="sec-caps"></a>
## 本方向能力点

能力编号统一来自《AI开源项目能力索引·可吸收能力地图》（104 项），定义与要点为该文档原文；「代表项目」按当前主表实时重建，改名项目链接指向新仓库。

### 能力点速查（F1–F16，共 16 项）
> 定义/要点/吸收来自《AI开源项目能力索引》；**代表项目列已按 2026-11-26 实测数据重建**（原《能力索引》里的星标为 11-20 快照、链接含旧仓库名）。
| 能力点 | 定义 / 要点 | 吸收建议 | 当前代表项目（11-26 实测） | 许可 |
|---|---|---|---|---|
| **F1** 多模型聊天门户 | —（源文档以「代表+吸收」为主，无独立定义段） | 🅱 部署即用；🅳 借鉴其"管道/函数"中间件扩展模型。 | [Open WebUI](https://github.com/open-webui/open-webui) 159.5k · [NextChat](https://github.com/ChatGPTNextWeb/NextChat) 89.0k · [lobehub](https://github.com/lobehub/lobehub) 86.1k · [GPT4All](https://github.com/nomic-ai/gpt4all) 77.3k · [cherry-studio](https://github.com/CherryHQ/cherry-studio) 53.9k（共 44 项） | — |
| **F2** 工作流自动化引擎 | —（源文档以「代表+吸收」为主，无独立定义段） | 🅱 当胶水层；🅳 抄节点接口设计。 | [n8n](https://github.com/n8n-io/n8n) 212.1k · [pathway](https://github.com/pathwaycom/pathway) 61.9k · [cal.diy](https://github.com/calcom/cal.diy) 50.9k · [Airflow](https://github.com/apache/airflow) 47.7k · [postiz-app](https://github.com/gitroomhq/postiz-app) 43.7k（共 36 项） | — |
| **F3** 低代码 Agent 平台 | **要点**：Dify=生产可靠；Langflow=灵活/自托管 RAG；n8n=嵌入自动化。 | 🅱 部署选型；🅳 自研平台抄 Dify workflow DSL。 | [Dify](https://github.com/langgenius/dify) 161.9k · [langflow](https://github.com/langflow-ai/langflow) 156.9k · [Coolify](https://github.com/coollabsio/coolify) 66.5k · [nocodb](https://github.com/nocodb/nocodb) 65.7k · [twenty](https://github.com/twentyhq/twenty) 62.4k（共 42 项） | — |
| **F4** IM 渠道接入 | —（源文档以「代表+吸收」为主，无独立定义段） | 🅱 AstrBot 部署接自有模型；微信协议风控→生产走企微/公众号官方接口。 | [nanobot](https://github.com/HKUDS/nanobot) 50.7k · [chatgpt-on-wechat](https://github.com/zhayujie/CowAgent) 48.1k ⚠改名 · [AstrBot](https://github.com/AstrBotDevs/AstrBot) 47.5k · [chatwoot](https://github.com/chatwoot/chatwoot) 41.6k · [wechaty](https://github.com/wechaty/wechaty) 23.6k（共 27 项） | — |
| **F5** 个人助理网关 | —（源文档以「代表+吸收」为主，无独立定义段） | 🅳 该三层架构是个人助理产品完整蓝本（MIT）。 | [OpenClaw](https://github.com/openclaw/openclaw) 395.2k · [hermes-agent](https://github.com/NousResearch/hermes-agent) 271.2k · [deer-flow](https://github.com/bytedance/deer-flow) 85.8k · [OpenManus](https://github.com/FoundationAgents/OpenManus) 59.0k · [nanobot](https://github.com/HKUDS/nanobot) 50.7k（共 34 项） | — |
| **F6** PR 评审自动化 | —（源文档以「代表+吸收」为主，无独立定义段） | 🅱 GitHub Action/Docker；命令式交互（/review /improve）可抄。 | [open-code-review](https://github.com/alibaba/open-code-review) 59.3k · [PR-Agent](https://github.com/The-PR-Agent/pr-agent) 16.7k ⚠改名 · [claude-code-action](https://github.com/anthropics/claude-code-action) 10.3k · [hunk](https://github.com/modem-dev/hunk) 10.0k · [reviewdog](https://github.com/reviewdog/reviewdog) 9.8k（共 13 项） | — |
| **F7** 对话式数据探索 | —（源文档以「代表+吸收」为主，无独立定义段） | 🅰 `pip install pandasai`。 | [daily_stock_analysis](https://github.com/ZhuLinsen/daily_stock_analysis) 77.2k · [OpenBB](https://github.com/openbq-org/OpenBB) 75.8k · [TrendRadar](https://github.com/sansan0/TrendRadar) 64.3k · [MindsDB](https://github.com/mindsdb/mindshub) 39.9k ⚠改名 · [FinceptTerminal](https://github.com/Fincept-Corporation/FinceptTerminal) 34.7k（共 23 项） | — |
| **F8** 响应式 Notebook | —（源文档以「代表+吸收」为主，无独立定义段） | 🅰 `pip install marimo`；notebook 即 .py + 依赖图设计。 | [marimo](https://github.com/marimo-team/marimo) 23.7k · [livebook](https://github.com/livebook-dev/livebook) 6.0k · [Pluto.jl](https://github.com/JuliaPluto/Pluto.jl) 5.4k · [jupyter-ai](https://github.com/jupyterlab/jupyter-ai) 4.5k · [ipyflow](https://github.com/ipyflow/ipyflow) 1.3k（共 9 项） | — |
| **F9** 角色扮演创作流 | —（源文档以「代表+吸收」为主，无独立定义段） | 🅳 角色卡 PNG tEXt 内嵌 + 世界书关键词/向量双触发机制可移植。 | [airi](https://github.com/moeru-ai/airi) 51.8k · [SillyTavern](https://github.com/SillyTavern/SillyTavern) 36.1k · [WeClone](https://github.com/xming521/WeClone) 18.5k · [inkos](https://github.com/Narcooo/inkos) 11.7k · [ai-town](https://github.com/a16z-infra/ai-town) 10.9k（共 15 项） | — |
| **F10** 科研全流程辅助 | —（源文档以「代表+吸收」为主，无独立定义段） | 🅱 GPT Academic Docker；多窗口批量任务模式可复用。 | [autoresearch](https://github.com/karpathy/autoresearch) 102.1k · [deer-flow](https://github.com/bytedance/deer-flow) 85.8k · [GPT-Academic](https://github.com/binary-husky/gpt_academic) 71.7k · [DeepTutor](https://github.com/HKUDS/DeepTutor) 67.1k · [qlib](https://github.com/microsoft/qlib) 51.0k（共 27 项） | — |
| **F11** 企业知识搜索 | —（源文档以「代表+吸收」为主，无独立定义段） | 🅱 部署；自研必抄"权限随内容走"。 | [AppFlowy](https://github.com/AppFlowy-IO/AppFlowy) 79.5k · [AFFiNE](https://github.com/toeverything/AFFiNE) 78.4k · [paperless-ngx/paperless-ngx](https://github.com/paperless-ngx/paperless-ngx) 48.6k · [siyuan-note](https://github.com/siyuan-note/siyuan) 47.4k · [logseq](https://github.com/logseq/logseq) 45.9k（共 22 项） | — |
| **F12** 技能包/插件生态 | **要点**：SKILL.md 元数据常驻+正文按需加载（渐进披露）；确定性步骤交脚本、模糊决策交模型。 | 🅳 照抄 SKILL.md 开放规范给自研 Agent 加技能系统。 | [rea](https://github.com/morluto/rea) 497.6k · [OpenClaw](https://github.com/openclaw/openclaw) 395.2k · [skills](https://github.com/mattpocock/skills) 345.7k · [superpowers](https://github.com/obra/superpowers) 326.4k · [ECC](https://github.com/affaan-m/ECC) 312.6k（共 136 项） | — |
| **F13** 实时语音 Agent 框架 🆕 | **定义**：STT→LLM→TTS 全双工实时流水线：打断（barge-in）、VAD、延迟预算、电话/会议集成。<br>**要点**：Pipecat 传输无关+灵活；LiveKit=自带实时基础设施；TEN 能力强但许可有条件。 | 🅰 `pip install pipecat`（传输无关首选）；已有 LiveKit 部署→Agents；🅳 其打断与延迟预算设计值得借鉴。 ｜ **落地指南**（指南 5｜实时语音助手）：**打断是体验核心**：用户开口→立刻停 TTS 播放并清队列（Pipecat `allow_interruptions` 已内建）。（该指南共 5 条要点，详见《AI开源能力落地指南》指南 5｜实时语音助手） | [chatwoot](https://github.com/chatwoot/chatwoot) 41.6k · [livekit](https://github.com/livekit/livekit) 22.4k · [pipecat](https://github.com/pipecat-ai/pipecat) 17.4k · [livekit/agents](https://github.com/livekit/agents) 15.3k · [speech-to-speech](https://github.com/huggingface/speech-to-speech) 14.0k（共 24 项） | — |
| **F14** AI 邮件助手 🆕 | —（源文档以「代表+吸收」为主，无独立定义段） | 🅱 自托管；规则+LLM 混合分类策略可借鉴。 | [inbox-zero](https://github.com/elie222/inbox-zero) 13.1k · [Zero](https://github.com/Mail-0/Zero) 10.9k · [sellbird](https://github.com/ethanplusai/sellbird) 10.8k · [agentic-inbox](https://github.com/cloudflare/agentic-inbox) 9.0k · [thunderbird-mcp](https://github.com/TKasperczyk/thunderbird-mcp) 479（共 10 项） | — |
| **F15** AI Vtuber / 直播陪伴 🆕 | —（源文档以「代表+吸收」为主，无独立定义段） | 🅱 直接部署；弹幕事件驱动架构（弹幕→意图→回应→驱动形象）可复用。 | [airi](https://github.com/moeru-ai/airi) 51.8k · [Open-LLM-VTuber](https://github.com/Open-LLM-VTuber/Open-LLM-VTuber) 15.0k · [Fay](https://github.com/xszyou/Fay) 13.7k · [AI-Vtuber](https://github.com/Ikaros-521/AI-Vtuber) 4.7k · [AI-Waifu-Vtuber](https://github.com/ardha27/AI-Waifu-Vtuber) 1.1k（共 8 项） | — |
| **F16** AI 可穿戴/随身硬件 🆕 | —（源文档以「代表+吸收」为主，无独立定义段） | 🅳 软硬一体开源参考（硬件 BOM+固件+App+后端全套）。 | [RuView](https://github.com/ruvnet/RuView) 107.2k · [omi](https://github.com/BasedHardware/omi) 14.0k · [esp32-iphone-agent](https://github.com/onehumanbeing/esp32-iphone-agent) 6.1k · [mimiclaw](https://github.com/memovai/mimiclaw) 5.9k · [OpenGlass](https://github.com/BasedHardware/OpenGlass) 4.2k（共 13 项） | — |

<a id="sec-selection"></a>
## ⚖ 选型与落地风险

> 本节由数据现算：分组与选型要点来自各分组说明，许可/算力/维护状态来自 GitHub API 实测值。**先按「推荐路径」定位到组，再按「风险」筛掉不能用的。**

### 一、按分组的推荐路径

| 分组 | 条目 | 先看这些 | 选型要点 |
|---|---|---|---|
| 多模型门户与个人助理 | 66 | OpenClaw(395.2k) · hermes-agent(271.2k) | 面向内部员工先看门户（Open WebUI / LobeHub / NextChat）；要连企业内网知识再上 F11（Onyx / AppFlowy / AFFiNE）；Agent 能力优先看自带 harness 的门户（OpenClaw / OpenManus）。 |
| 工作流、低代码与自托管平台 | 57 | n8n(212.1k) · Dify(161.9k) | 确定性流程用工作流（n8n / Node-RED / Kestra / Windmill）；要快速给业务方交付界面用低代码（Dify / Langflow / Coze Studio）；部署与运维底座另选（Coolify / 1Panel）。 |
| 协作接入：IM 与 PR 评审 | 34 | open-code-review(59.3k) · chatgpt-on-wechat(48.1k) | IM 机器人按主平台选（AstrBot / NoneBot2 / WeChaty）；PR 评审优先带自托管与规则注释的（reviewdog / PR-Agent / kodus-ai）。 |
| DeepSeek Harness 专属插件生态 | 14 | awesome-dsh-plugin(25.8k) · dsh-market(13.7k) | 先从 awesome-dsh-plugin 与 awesome-deepseek-harness 找现成插件；要跨设备接着用看 ds-harness-remote；要把多 Agent 组队看 dsh-agent-teams。 |
| 插件市场与技能注册表 | 17 | skills(345.7k) · ruflo(84.2k) | Claude 系看 claude-plugins-community 与 buildwithclaude；跨客户端同步用 skillshare；企业内自建注册中心看 skillhub 与 AgenticResourceRegistry。 |
| 技能包与客户端扩展 | 64 | rea(497.6k) · superpowers(326.4k) | 工程通用技能看 addyosmani/agent-skills 与 ECC；省 token 看 context-mode 这类本地插件；装进既有软件看 claudian（Obsidian）、claude-code-plus（JetBrains）。 |
| 数据探索、科研与实时语音交互 | 73 | daily_stock_analysis(77.2k) · OpenBB(75.8k) | 数据分析用响应式 Notebook（marimo / Pluto / ipyflow）；深度研究类选带检索与引用的（gpt-researcher / storm / GPT-Academic）；实时语音按延迟预算选传输层（LiveKit / Pipecat）。 |
| 创作、陪伴与随身硬件 | 40 | airi(51.8k) · SillyTavern(36.1k) | 角色扮演看角色卡与世界书生态（SillyTavern / airi）；直播陪伴需 TTS + 数字人 + 驱动三件套（Open-LLM-VTuber / Fay）；硬件侧优先选有开放固件与 SDK 的（OpenGlass / MentraOS / open-wearables）。 |
| 桌面 OCR 与截图取字工具 | 25 | Umi-OCR(49.0k) · tisfeng/Easydict(15.4k) | 截图取字首选 Umi-OCR / Snipaste 系；批量文档解析仍应回到 D 方向的 D1 主线方案。 |
| 其它本地工具 | 2 | Reactive-Resume(46.1k) · languagetool(15.3k) | 既无能力码、也不属于上述任一场景的本地小工具（如语法检查、简历生成）。数量少，单独成组以免混入他组。 |

### 二、本方向的落地风险速览

- **许可**｜宽松 MIT/BSD/Apache **262** 条 · 弱著佐权 GPL/LGPL/MPL **29** 条 · AGPL（联网需开源） **27** 条 · 附条件/自定义 **55** 条 · 未声明（默认不可商用） **19** 条
- **算力**｜需 GPU / 加速卡：**36** 条（无卡环境先筛掉）
- **停更**｜停更 >180 天：**60** 条（选型前确认维护状态）

### 三、按硬约束筛出的候选集（可直接抄）

> 约束 = **许可 × 活跃度 × 算力**，三条同时满足才算「省心」。候选按星标排序，详情仍以各分组正文为准。

| 约束 | 命中 | 直接看这些 |
|---|---|---|
| 宽松许可（MIT / BSD / ISC / Apache-2.0）· 近半年有提交 · **免加速卡** | 200 | rea(497.6k) · skills(345.7k) · superpowers(326.4k) · ECC(312.6k) · ponytail(210.8k) · agency-agents(174.4k) · ui-ux-pro-max-skill(163.0k) · langflow(156.9k) 等 200 条 |
| 宽松许可 · **需要 GPU / 加速卡** | 25 | OpenClaw(395.2k) · ruflo(84.2k) · scientific-agent-skills(58.7k) · airi(51.8k) · agentic-awesome-skills(50.5k) · agents (wshobson)(43.0k) · QwenPaw(38.7k) · claude-code-templates(34.2k) 等 25 条 |
| 许可需先确认（未声明 / 附条件 / GPL / AGPL 等） | 112 | hermes-agent(271.2k) · n8n(212.1k) · Dify(161.9k) · Open WebUI(159.5k) · lobehub(86.1k) · AppFlowy(79.5k) · AFFiNE(78.4k) · OpenBB(75.8k) 等 112 条 |

> 本方向按 **10 个二级分组**组织（依《方向覆盖体检》建议新增）：**多模型门户与个人助理**（66） · **工作流、低代码与自托管平台**（57） · **协作接入：IM 与 PR 评审**（34） · **DeepSeek Harness 专属插件生态**（14） · **插件市场与技能注册表**（17） · **技能包与客户端扩展**（64） · **数据探索、科研与实时语音交互**（73） · **创作、陪伴与随身硬件**（40） · **桌面 OCR 与截图取字工具**（25） · **其它本地工具**（2）

<a id="grp-portal"></a>
## 多模型门户与个人助理（66 项）

> 「打开就能聊」的成品入口：多模型聊天门户、桌面客户端、个人助理网关与自带知识库的企业搜索前端。对应《能力索引》**能力编号 F1 多模型聊天门户、F5 个人助理网关、F11 企业知识搜索**。**选型要点**：面向内部员工先看门户（Open WebUI / LobeHub / NextChat）；要连企业内网知识再上 F11（Onyx / AppFlowy / AFFiNE）；Agent 能力优先看自带 harness 的门户（OpenClaw / OpenManus）。

### 1. OpenClaw

- **仓库**：https://github.com/openclaw/openclaw ｜ **许可**：MIT ｜ **星标**：⭐ 395.2k（较 11-20 +460）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：A4 F5 F12 ｜ **归属**：F · 应用形态能力
- **项目详情**：The AI that really does things. Any OS. Any Platform. The lobster way. 🦞
- **核心能力特点**：能力拆解：F5网关/F12技能/主动任务/A4风控｜吸收路径：🅳三层架构
- **开发环境**：Node.js + npm/pnpm（npm 包 openclaw） ｜ **版本要求**：Node.js >=24.16.0 <25 || >=26.1.0（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：Linux、macOS、Windows、CUDA/ROCm（✅实测（CI 工作流） + ✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`@agentclientprotocol/sdk@2.1.0`、`@anthropic-ai/sdk@0.137.0`、`@babel/generator@8.0.10`、`@babel/parser@8.0.10`、`@babel/traverse@8.0.10`、`@clack/core@1.5.1`、`@clack/prompts@1.8.1`、`@earendil-works/pi-tui@1.4.0`、`@google/genai@2.32.0`、`@grammyjs/transformer-throttler@1.2.1`、`pg`、`ws`（✅实测（npm dependencies） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 openclaw-cli、openclaw-gateway）；README 佐证：The installer supports macOS, Linux, and Windows. It provisions a supported Node.js runtime when needed. ｜ # macOS / Linux / WSL2；npm 包 openclaw 2026.11.10；README 佐证：The installer supports macOS, Linux, and Windows. It provisions a supported Node.js runtime when needed. ｜ # macOS / Linux / WSL2（✅README + ✅实测（npm） + ✅实测（仓库 compose 文件））

### 2. hermes-agent

- **仓库**：https://github.com/NousResearch/hermes-agent ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 271.2k
- **最近更新**：2026-12-13（6 天前，活跃）
- **状态**：活跃
- **能力点**：A8 F5 F12 ｜ **归属**：F · 应用形态能力
- **项目详情**：The agent that grows with you
- **核心能力特点**：能力拆解：F5 个人助理网关：Nous Research 的自改进个人 Agent：单一网关进程同时接入 Telegram、Discord、Slack、WhatsApp、Signal 与 CLI；内置学习闭环——自管记忆与跨会话检索、任务后自主生成并持续改进技能，支持隔离子代理并行与本地、Docker、SSH 等多种终端执行后端。 / A8 长期记忆 / F12 技能包/插件生态｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.11–3.14（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：macOS、Linux、Windows、CUDA/ROCm（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 debian:trixie-20261020@sha256:4c25275446ca371766b8b093c696782eabce06263fccacb8d5d813b3dc44b308、python_deps）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：Linux, macOS, WSL2 ｜ Windows (native, PowerShell)；需配置 API Key/环境变量；README 佐证：Linux, macOS, WSL2 ｜ Windows (native, PowerShell)（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile） + 📘文档）

### 3. Open WebUI

- **仓库**：https://github.com/open-webui/open-webui ｜ **许可**：附条件许可 ｜ **星标**：⭐ 159.5k（较 11-20 +511）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：专项来源 RAG
- **能力点**：F1 ｜ **归属**：F · 应用形态能力
- **项目详情**：自托管 AI 会话前端，内建 RAG（附件→向量检索）、工具/函数、知识库（Knowledge）对象、多后端模型（Ollama/OpenAI 兼容）
- **核心能力特点**：UI/社区规模最大，"聊天即知识库"落地快；RAG 是辅助层而非深工程，重检索质量需求要外接专业解析；许可含品牌限制；能力拆解：F1 管道/函数/RBAC｜吸收路径：🅱🇨🇳
- **开发环境**：pip / uv / conda（Python 包），构建后端 hatchling ｜ **版本要求**：>= 3.11, < 3.13.0a1（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、浏览器/Web、可自托管、CUDA/ROCm、Windows、macOS、容器化、Kubernetes（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`authors`、`license`、`dynamic`、`classifiers`、`fastapi`、`@azure/msal-browser@^4.5.0`、`@codemirror/lang-javascript@^6.2.2`、`@codemirror/lang-python@^6.1.6`、`@codemirror/language-data@^6.5.1`、`@codemirror/merge@^6.12.2`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 grafana、ollama、open-webui、playwright、stable-diffusion-webui）；镜像含 CUDA 运行时；README 佐证：With uv installed (macOS/Linux) ｜ DATA_DIR=~/.open-webui uvx --python 3.12 open-webui@latest serve；浏览器端使用；需配置 API Key/环境变量；README 佐证：With uv installed (macOS/Linux) ｜ DATA_DIR=~/.open-webui uvx --python 3.12 open-webui@latest serve（✅README + ✅实测（Dockerfile） + ✅实测（仓库 compose 文件） + 📘文档）

### 4. NextChat

- **仓库**：https://github.com/ChatGPTNextWeb/NextChat ｜ **许可**：MIT ｜ **星标**：⭐ 89.0k（较 11-20 +8）
- **最近更新**：2026-10-20（60 天前）
- **状态**：活跃
- **能力点**：F1 ｜ **归属**：F · 应用形态能力
- **项目详情**：✨ Zero-config AI chat assistant. No API key needed — sign up and instantly chat with GPT-5, Claude 4, Gemini 2.5, DeepSeek & 100+ top models. Pay-as-you-go saves you more. Available on Web, iOS, macOS, Android, Linux, Windows.
- **核心能力特点**：能力拆解：F1 ⚠️｜吸收路径：—
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：Node.js 18（✅实测（GitHub Actions 工作流版本矩阵））
- **运行环境 · 系统平台**：Linux、ROS、跨平台、桌面端、服务端、Tauri 桌面、浏览器/Web、Windows（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`@fortaine/fetch-event-source@^3.0.6`、`@hello-pangea/dnd@^16.5.0`、`@modelcontextprotocol/sdk@^1.0.4`、`@next/third-parties@^14.1.0`、`@svgr/webpack@^6.5.1`、`@vercel/analytics@^0.1.11`、`@vercel/speed-insights@^1.0.2`、`axios@^1.7.5`、`clsx@^2.1.1`、`emoji-picker-react@^4.9.2`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 chatgpt-next-web、chatgpt-next-web-proxy）；README 佐证：302.AI（https://302.ai/） is a pay-as-you-go AI application platform that offers the most comprehensive AI APIs and online applications available. ｜ 🥳 Cheer for NextChat iOS Version Online!；需配置 API Key/环境变量；README 佐证：302.AI（https://302.ai/） is a pay-as-you-go AI application platform that offers the most comprehensive AI APIs and online applications available. ｜ 🥳 Cheer for NextChat iOS Version Online!（✅README + ✅实测（仓库 compose 文件） + 📘文档）

### 5. lobehub

- **仓库**：https://github.com/lobehub/lobehub ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 86.1k（较 11-20 +363）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：F1 ｜ **归属**：F · 应用形态能力
- **项目详情**：🤯 LobeHub - Super-Agents on Your Team. Add super-agents to the chats your team already uses.They take on work by themselves and get better every week.
- **核心能力特点**：能力拆解：F1 Agent团队化｜吸收路径：🅳🇨🇳
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：Node.js ≥24.11.1（✅实测（CI 环境变量 NODE_VERSION））
- **运行环境 · 系统平台**：macOS、Linux、Windows、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`@aiden0z/pptx-renderer@^1.2.4`、`@anthropic-ai/sdk@^0.73.0`、`@atlaskit/pragmatic-drag-and-drop@^1.8.1`、`@atlaskit/pragmatic-drag-and-drop-hitbox@^1.2.0`、`@aws-sdk/client-bedrock-runtime@^3.1107.0`、`@aws-sdk/client-s3@~3.932.0`、`@aws-sdk/s3-request-presigner@~3.932.0`、`@azure-rest/ai-inference@1.0.0-beta.5`、`@azure/core-auth@^1.11.0`、`@better-auth/expo@1.7.16`、Redis、PostgreSQL（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 node:${NODEJS_VERSION}-slim、ubuntu:24.04）；镜像含 CUDA 运行时；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：A Docker Compose (recommended)（#a-docker-compose-recommended） ｜ Get LobeHub（https://lobehub.com/docs/usage/getting-started/get-lobehub）               | Web, macOS, Windows, Linux and mobile apps, and where work runs                              |；README 佐证：A Docker Compose (recommended)（#a-docker-compose-recommended） ｜ Get LobeHub（https://lobehub.com/docs/usage/getting-started/get-lobehub）               | Web, macOS, Windows, Linux and mobile apps, and where work runs                              |（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 6. deer-flow

- **仓库**：https://github.com/bytedance/deer-flow ｜ **许可**：MIT ｜ **星标**：⭐ 85.8k（较 11-20 +304）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：F5 F10 ｜ **归属**：F · 应用形态能力
- **项目详情**：An open-source long-horizon SuperAgent harness that researches, codes, and creates. With the help of sandboxes, memories, tools, skill, subagents and message gateway, it handles different levels of tasks that could take minutes to hours.
- **核心能力特点**：能力拆解：F5/F10 字节 SuperAgent（子代理+记忆+沙箱编排，2.0）｜吸收路径：🅳
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Windows（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`duckdb`、`openpyxl`、`pandas`、`xlrd`、`Pillow`、`pytest`、`python-pptx`、`PyYAML`、`requests`、`monocle_test_tools`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 deer-flow、frontend、gateway、nginx、provisioner）；README 佐证：make check          # verifies Node.js 22+, pnpm, uv, nginx ｜ The local commands use the pnpm version pinned in frontend/package.json. If a；需配置 API Key/环境变量；README 佐证：make check          # verifies Node.js 22+, pnpm, uv, nginx ｜ The local commands use the pnpm version pinned in frontend/package.json. If a（✅README + ✅实测（仓库 compose 文件） + 📘文档）

### 7. AppFlowy

- **仓库**：https://github.com/AppFlowy-IO/AppFlowy ｜ **许可**：AGPL-3.0 ｜ **星标**：⭐ 79.5k（较 11-20 +337）
- **最近更新**：2026-11-15（34 天前）
- **状态**：活跃
- **能力点**：F11 ｜ **归属**：F · 应用形态能力
- **项目详情**：Bring projects, wikis, and teams together with AI. AppFlowy is the AI collaborative workspace where you achieve more without losing control of your data. The leading open source Notion alternative.
- **核心能力特点**：能力拆解：F11 同上｜吸收路径：🅳🇨🇳
- **开发环境**：Flutter / Dart SDK ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：macOS、Linux、Flutter 跨端、Android（✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`org.jetbrains.kotlin:kotlin-stdlib-jdk7:$kotlin_version`、`com.android.support:multidex:2.0.1`、`androidx.core:core:1.5.0-rc01`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：Play Store（https://play.google.com/store/apps/details?id=io.appflowy.appflowy）: Android 10 or above; ARMv7 is ｜ To individuals, we would like to offer Notion's functionality, data security, and cross-platform native experience.；README 佐证：Play Store（https://play.google.com/store/apps/details?id=io.appflowy.appflowy）: Android 10 or above; ARMv7 is ｜ To individuals, we would like to offer Notion's functionality, data security, and cross-platform native experience.（✅README）

### 8. AFFiNE

- **仓库**：https://github.com/toeverything/AFFiNE ｜ **许可**：附条件许可 ｜ **星标**：⭐ 78.4k（较 11-20 +3716）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：专项来源 RAG
- **能力点**：F11 ｜ **归属**：F · 应用形态能力
- **项目详情**：Notion+Miro 形态的自托管知识工作空间（文档/白板/数据库）
- **核心能力特点**：团队知识资产载体，AI/RAG 通过其服务形态接入；许可含商业限制条款；能力拆解：F11 知识办公+AI｜吸收路径：🅳🇨🇳
- **开发环境**：Node.js + npm/pnpm（npm 包 @affine/monorepo） ｜ **版本要求**：Node.js >=22.12.0 <23.0.0（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：Linux、Electron 桌面（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics））
- **运行环境 · 依赖项**：`@affine-tools/cli`、`@capacitor/cli`、`@faker-js/faker`、`@istanbuljs/schema`、`@playwright/test`、`@taplo/cli`、`@toeverything/infra`、`@types/node`、`@typescript/native`、`@vanilla-extract/vite-plugin`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 affine、affine_migration、app、db、postgres）；README 佐证：One hyper-fused platform for wildly creative minds. ｜ We love the idea of local-first -- you always own your data on your disk, independent of the cloud. Furthermore, AFFiNE supports real-time sync and collaborations on web and cross-platform clients.；README 佐证：One hyper-fused platform for wildly creative minds. ｜ We love the idea of local-first -- you always own your data on your disk, independent of the cloud. Furthermore, AFFiNE supports real-time sync and collaborations on web and cross-platform clients.（✅README + ✅实测（仓库 compose 文件））

### 9. OpenManus

- **仓库**：https://github.com/FoundationAgents/OpenManus ｜ **许可**：MIT ｜ **星标**：⭐ 59.0k（较 11-20 +40）
- **最近更新**：2026-11-02（47 天前）
- **状态**：活跃
- **能力点**：F5 ｜ **归属**：F · 应用形态能力
- **项目详情**：No fortress, purely open ground. OpenManus is Coming.
- **核心能力特点**：能力拆解：F5 通用 Agent（Manus 开源复刻）｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：>=3.12；依赖约束 pydantic~=2.10.4、tenacity~=9.0.0、pyyaml~=6.0.2（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、跨平台（OS Independent）、Windows、macOS、浏览器/Web（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（仓库 pyproject.toml 平台分类器） + 📘文档）
- **运行环境 · 依赖项**：`pydantic~=2.10.4`、`openai>=1.58.1,<1.67.0`、`tenacity~=9.0.0`、`pyyaml~=6.0.2`、`loguru~=0.7.3`、`structlog>=24.1.0,<26.0.0`、`numpy`、`datasets>=3.2,<3.5`、`html2text~=2024.2.26`、`gymnasium>=1.0,<1.2`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 python:3.12-slim）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：Method 1: Using conda ｜ 1. Create a new conda environment:；浏览器端使用；需配置 API Key/环境变量；README 佐证：Method 1: Using conda ｜ 1. Create a new conda environment:（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile） + 📘文档）

### 10. cherry-studio

- **仓库**：https://github.com/CherryHQ/cherry-studio ｜ **许可**：AGPL-3.0 ｜ **星标**：⭐ 53.9k（较 11-20 +248）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：F1 ｜ **归属**：F · 应用形态能力
- **项目详情**：Your AI workspace for models, agents, and productivity.
- **核心能力特点**：能力拆解：F1 桌面工作台｜吸收路径：🅳🇨🇳
- **开发环境**：Node.js + npm/pnpm（npm 包 CherryStudio） ｜ **版本要求**：Node.js >=24.12.0（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：Linux、命令行工具、Windows、macOS、Android、iOS（✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`@anthropic-ai/claude-agent-sdk@0.3.311`、`@cherrystudio/agent-behavior@workspace:*`、`@cherrystudio/agent-runtime-claude-code@workspace:*`、`@cherrystudio/agent-runtime-pi@workspace:*`、`@cherrystudio/agent-runtime-pi-durable@workspace:*`、`@cherrystudio/mlx-asr@github:CherryHQ/mlx-node#ad3bf3ec3a141ec06fb8f73933685b1420ed09ac&path:distribution/asr`、`@cherrystudio/mlx-tts@github:CherryHQ/mlx-node#f4c21043f557965345b527bc04179ad26d08378f&path:distribution/tts`、`@cursor/sdk@1.5.0`、`@earendil-works/chord@1.7.0`、`@earendil-works/pi-ai@1.7.0`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：Cherry Studio is an AI workstation for Windows, macOS, and Linux. Chat with multiple models, work with agents, build knowledge bases, create images, and automate everyday tasks in one place. ｜ 📱 **Cherry Studio Mobile is now available for iOS and Android!** Download（https://cherryai.com/mobile） · GitHub repository（https://github.com/CherryHQ/cherry-studio-app）.；需配置 API Key/环境变量；README 佐证：Cherry Studio is an AI workstation for Windows, macOS, and Linux. Chat with multiple models, work with agents, build knowledge bases, create images, and automate everyday tasks in one place. ｜ 📱 **Cherry Studio Mobile is now available for iOS and Android!** Download（https://cherryai.com/mobile） · GitHub repository（https://github.com/CherryHQ/cherry-studio-app）.（✅README + 📘文档）

### 11. nanobot

- **仓库**：https://github.com/HKUDS/nanobot ｜ **许可**：MIT ｜ **星标**：⭐ 50.7k
- **最近更新**：2026-12-13（6 天前，活跃）
- **状态**：活跃
- **能力点**：F4 F5 ｜ **归属**：F · 应用形态能力
- **项目详情**：Your lightweight open-source personal agent.
- **核心能力特点**：能力拆解：F5 个人助理网关：轻量自托管个人 Agent：单个 Python 网关（约 149 MiB）承载 WebUI 四窗格并行会话与 TUI，支持流中排队、跨会话 @ 引用、15+ 聊天应用渠道、MCP 预设、记忆与定时任务、SSH 远程与后台网关，uv/pip 即装。 / F4 IM 渠道接入｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.11–3.14（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Windows、可自托管、浏览器/Web、macOS、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker Compose 编排（含 build、cap_add、cap_drop、environment、nanobot-cli）；README 佐证：Requires **Python 3.11+** and a cloud provider, OAuth subscription, or local model server（./docs/providers.md）. Packaged installs bundle both the WebUI and terminal UI—no frontend build step needed. ｜ macOS / Linux**；浏览器端使用；README 佐证：Requires **Python 3.11+** and a cloud provider, OAuth subscription, or local model server（./docs/providers.md）. Packaged installs bundle both the WebUI and terminal UI—no frontend build step needed. ｜ macOS / Linux**（✅README + ✅实测（仓库 compose 文件） + 📘文档）

### 12. textgen

- **仓库**：https://github.com/oobabooga/textgen ｜ **许可**：AGPL-3.0 ｜ **星标**：⭐ 47.8k
- **最近更新**：2026-08-17（124 天前）
- **状态**：活跃
- **能力点**：C7 F1 ｜ **归属**：F · 应用形态能力
- **项目详情**：Open-source desktop app for local LLMs. Text, vision, tool-calling, OpenAI/Anthropic-compatible API. 100% private.
- **核心能力特点**：能力拆解：F1 多模型聊天门户：本地大模型桌面应用，下载解压即用，便携版覆盖 CUDA、Vulkan、ROCm 与 CPU：可在 llama.cpp、Transformers、ExLlama 等后端间切换而无需重启，支持视觉、工具调用与 MCP 服务端接入，并提供 OpenAI/Anthropic 兼容 API，可离线微调 LoRA。 / C7 OpenAI 兼容 API 封装｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Linux、CUDA/ROCm、Windows、macOS、纯 CPU 可跑（✅实测（CI 工作流） + ✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：CUDA/ROCm 加速环境（📘文档）
- **运行环境 · 部署要求**：README 佐证：Portable builds for Linux, Windows, and macOS with CUDA, Vulkan, ROCm, and CPU-only options. All dependencies included. Compatible with GGUF (llama.cpp) models. ｜ 1. Download a GGUF model file from Hugging Face（https://huggingface.co/models?pipeline_tag=text-generation&sort=downloads&search=gguf）.；README 佐证：Portable builds for Linux, Windows, and macOS with CUDA, Vulkan, ROCm, and CPU-only options. All dependencies included. Compatible with GGUF (llama.cpp) models. ｜ 1. Download a GGUF model file from Hugging Face（https://huggingface.co/models?pipeline_tag=text-generation&sort=downloads&search=gguf）.（✅README）

### 13. LibreChat

- **仓库**：https://github.com/LibreChat-AI/LibreChat ｜ **许可**：MIT ｜ **星标**：⭐ 47.6k（较 11-20 +211）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：改名→LibreChat-AI/LibreChat（原 danny-avila/LibreChat）
- **能力点**：F1 ｜ **归属**：F · 应用形态能力
- **项目详情**：Enhanced ChatGPT Clone: Features Agents, MCP, Skills, DeepSeek, Anthropic, AWS, OpenAI, Responses API, Azure, Groq, o1, GPT-5, Mistral, OpenRouter, Vertex AI, Gemini, Artifacts, AI model switching, message search, Code Interpreter, langchain, DALL-E-3, OpenAPI Actions, Functions, Secure Multi-User Auth, Presets, open-s…
- **核心能力特点**：能力拆解：F1 企业网关｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：Node.js ≥24.22.3（✅实测（.nvmrc）；✅实测（Dockerfile 基础镜像）；✅实测（Dockerfile.multi 基础镜像））
- **运行环境 · 系统平台**：macOS、Linux、Windows、浏览器/Web、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`@antithesishq/bombadil`、`@axe-core/playwright`、`@eslint/compat`、`@eslint/eslintrc`、`@eslint/js`、`@playwright/test`、`@shadcn/lint`、`@stryker-mutator/api`、`@stryker-mutator/core`、`@stryker-mutator/instrumenter`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 app、meilisearch、mongodb）；README 佐证：Subagents（https://www.librechat.ai/docs/features/subagents）: Delegate focused work to isolated child agent runs with their own context windows ｜ Bundled with the Docker Compose stacks for one-command setup；README 佐证：Subagents（https://www.librechat.ai/docs/features/subagents）: Delegate focused work to isolated child agent runs with their own context windows ｜ Bundled with the Docker Compose stacks for one-command setup（✅README + ✅实测（仓库 compose 文件））

### 14. siyuan-note

- **仓库**：https://github.com/siyuan-note/siyuan ｜ **许可**：AGPL-3.0 ｜ **星标**：⭐ 47.4k（较 11-20 +99）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：F11 ｜ **归属**：F · 应用形态能力
- **项目详情**：An open-source, privacy-first, self-hosted knowledge workspace where humans and AI agents work together 开源、隐私优先、自托管的知识工作空间，让人与智能体在此协作
- **核心能力特点**：能力拆解：F11 双链笔记+AI｜吸收路径：🅳🇨🇳
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.11（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：macOS、Linux、Windows、可自托管、Android、iOS、容器化、Kubernetes（✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：SQLite（📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 --platform=$BUILDPLATFORM）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：Kubernetes Hosting（#kubernetes-hosting） ｜ Android/iOS/HarmonyOS App；README 佐证：Kubernetes Hosting（#kubernetes-hosting） ｜ Android/iOS/HarmonyOS App（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 15. chatbox

- **仓库**：https://github.com/chatboxai/chatbox ｜ **许可**：GPL-3.0 ｜ **星标**：⭐ 42.5k（较 11-20 +127）
- **最近更新**：2026-11-18（31 天前）
- **状态**：改名→chatboxai/chatbox（原 Bin-Huang/chatbox）
- **能力点**：F1 ｜ **归属**：F · 应用形态能力
- **项目详情**：Powerful AI Client
- **核心能力特点**：能力拆解：F1 全平台｜吸收路径：🅳🇨🇳
- **开发环境**：Node.js + npm/pnpm（npm 包 xyz.chatboxapp.ce） ｜ **版本要求**：Node.js >=22.13.0 <23.0.0（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：Windows、macOS、Linux、Android、iOS（📘文档）
- **运行环境 · 依赖项**：`@libsql/client@^0.15.6`、`@mastra/core@^0.13.2`、`@mastra/libsql@^0.13.2`、`@mastra/rag@^1.0.8`、`@modelcontextprotocol/sdk@^1.15.1`、`@mozilla/readability@^0.5.0`、`@sentry/node@^9.28.1`、`auto-launch@^5.0.6`、`chardet@^2.1.0`、`cohere-ai@^7.17.1`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 caddy:2.4.6）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：<em>Your Ultimate AI Copilot on the Desktop. <br />Chatbox is a desktop client for ChatGPT, Claude and other LLMs, available on Windows, Mac, Linux</em> ｜ <b>Windows</b>；README 佐证：<em>Your Ultimate AI Copilot on the Desktop. <br />Chatbox is a desktop client for ChatGPT, Claude and other LLMs, available on Windows, Mac, Linux</em> ｜ <a href='https://chatboxai.app/?c=download-windows'>（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 16. Folo

- **仓库**：https://github.com/RSSNext/Folo ｜ **许可**：AGPL-3.0 ｜ **星标**：⭐ 39.4k（较 11-20 +42）
- **最近更新**：2026-11-23（26 天前，活跃）
- **状态**：活跃
- **能力点**：F1 ｜ **归属**：F · 应用形态能力
- **项目详情**：🧡 Folo is the AI RSS Reader
- **核心能力特点**：能力拆解：F1 AI 信息聚合浏览器（RSS+AI）｜吸收路径：🅳
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：Node.js ≥22、JDK ≥17（✅实测（.nvmrc）；✅实测（GitHub Actions java-version））
- **运行环境 · 系统平台**：macOS、Linux、Windows、Android、iOS、浏览器/Web（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`@follow-app/client-sdk`、`commander`、`pathe`（✅实测（仓库 package.json dependencies））
- **运行环境 · 部署要求**：README 佐证：If you are using Nix, you can install the package folo（https://github.com/NixOS/nixpkgs/blob/master/pkgs/by-name/fo/folo/package.nix） that is maintained by iosmanthus（https://github.com/iosmanthus）. ｜ If you are using macOS with Homebrew（https://brew.sh）, you can install the cask folo（https://formulae.brew.sh/cask/folo） that is maintained by realSunyz（https://github.com/realSunyz）.；浏览器端使用；需配置 API Key/环境变量；README 佐证：If you are using Nix, you can install the package folo（https://github.com/NixOS/nixpkgs/blob/master/pkgs/by-name/fo/folo/package.nix） that is maintained by iosmanthus（https://github.com/iosmanthus）. ｜ If you are using macOS with Homebrew（https://brew.sh）, you can install the cask folo（https://formulae.brew.sh/cask/folo） that is maintained by realSunyz（https://github.com/realSunyz）.（✅README + 📘文档）

### 17. CopilotKit

- **仓库**：https://github.com/CopilotKit/CopilotKit ｜ **许可**：MIT ｜ **星标**：⭐ 39.0k（较 11-20 +178）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：F1 ｜ **归属**：F · 应用形态能力
- **项目详情**：The Frontend Stack for Agents & Generative UI. React, Angular, Mobile, Slack, and more. Makers of the AG-UI Protocol
- **核心能力特点**：能力拆解：F1 前端嵌入/AG-UI｜吸收路径：🅰
- **开发环境**：Node.js + npm/pnpm（npm 包 CopilotKit） ｜ **版本要求**：Node.js >=20（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：Linux、Kubernetes（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`@anthropic-ai/claude-code`、`@arethetypeswrong/cli`、`@commitlint/cli`、`@commitlint/config-conventional`、`@size-limit/file`、`@storybook/addon-docs`、`@storybook/addon-webpack5-compiler-swc`、`@storybook/react-webpack5`、`@types/jscodeshift`、`@types/node`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 agent、agentcore-network、aimock、app、bridge）；README 佐证：npm install @copilotkit/react-core @copilotkit/runtime ｜ OPENAI_API_KEY=your_openai_api_key；支持离线/内网部署；README 佐证：npm install @copilotkit/react-core @copilotkit/runtime ｜ OPENAI_API_KEY=your_openai_api_key（✅README + ✅实测（仓库 compose 文件） + 📘文档）

### 18. QwenPaw

- **仓库**：https://github.com/agentscope-ai/QwenPaw ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 38.7k
- **最近更新**：2026-12-11（8 天前，活跃）
- **状态**：活跃
- **能力点**：A8 F5 ｜ **归属**：F · 应用形态能力
- **项目详情**：Your Personal AI Assistant; easy to install, deploy on your own machine or on the cloud; supports multiple chat apps with easily extensible capabilities.
- **核心能力特点**：能力拆解：F5 个人助理网关：AgentScope 系个人 AI 助手：三层记忆（工作上下文/全量历史/ReMe 自进化知识库转 Markdown）、内核级沙箱与工具/文件守卫、子代理并行与 ACP 跨系统编排、Skills+插件市场+MCP 扩展，钉钉/飞书/微信/QQ 等全渠道触达。 / A8 长期记忆｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.11–3.13；依赖约束 Python>=3.11（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：macOS、Linux、Windows、可自托管、浏览器/Web、CUDA/ROCm（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：API Key（#api-key） ｜ Option 1: Pip Install；需配置 API Key/环境变量；README 佐证：API Key（#api-key） ｜ Option 1: Pip Install（✅README + 📘文档）

### 19. khoj

- **仓库**：https://github.com/khoj-ai/khoj ｜ **许可**：AGPL-3.0 ｜ **星标**：⭐ 38.2k（较 11-20 +68）
- **最近更新**：2026-08-02（139 天前）
- **状态**：专项来源 RAG
- **能力点**：D8 F1 ｜ **归属**：F · 应用形态能力
- **项目详情**："第二大脑"：本地/自托管，文档+笔记+网页问答、语义搜索、多模态、Agent 工具与定时研究、Obsidian/Emacs/浏览器端
- **核心能力特点**：个人知识体系 + 网页检索组合最完整；AGPL，闭源分发需谨慎；能力拆解：F1/D8 个人知识库｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包），构建后端 hatchling ｜ **版本要求**：>=3.10, <3.13（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、可自托管、CUDA/ROCm、浏览器/Web（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`authors`、`keywords`、`classifiers`、`dynamic`、`beautifulsoup4 ~`、`dateparser`、`defusedxml`、`fastapi`、`python-multipart`、`jinja2`、`anthropic`、`authlib`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 computer、database、khoj_computer、khoj_config、khoj_db）；镜像含 CUDA 运行时；README 佐证：Automate away repetitive research. Get personal newsletters and smart notifications delivered to your inbox.；PyPI 官方包 khoj 1.42.10（pip/uv 安装）；浏览器端使用；README 佐证：Automate away repetitive research. Get personal newsletters and smart notifications delivered to your inbox.（✅README + ✅实测（Dockerfile） + ✅实测（PyPI） + ✅实测（仓库 compose 文件） + 📘文档）

### 20. AionUi

- **仓库**：https://github.com/iOfficeAI/AionUi ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 34.6k
- **最近更新**：2026-11-05（44 天前）
- **状态**：活跃
- **能力点**：F1 F5 ｜ **归属**：F · 应用形态能力
- **项目详情**：Open-source 24/7 Cowork app for OpenClaw, Hermes, Claude Code, Codex, OpenCode and 20+ more CLI Agent | Customize your assistants | Team them up｜Star if you like it!
- **核心能力特点**：能力拆解：F1 多模型聊天门户：面向 OpenClaw / Hermes / Claude Code / Codex / OpenCode 等 20+ 编码 Agent 的 Cowork 工作台（/F5 个人助理网关）｜吸收路径：🅱
- **开发环境**：Node.js + npm/pnpm（npm 包 AionUi） ｜ **版本要求**：Node.js >=22 <25（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：`@agentclientprotocol/sdk@^0.18.2`、`@aionui/web-host@workspace:*`、`@anthropic-ai/sdk@^0.71.2`、`@arco-design/web-react@^2.66.1`、`@aws-sdk/client-bedrock@^3.987.0`、`@codemirror/commands@^6.8.1`、`@codemirror/lang-css@^6.3.1`、`@codemirror/lang-html@^6.4.11`、`@codemirror/lang-json@^6.0.2`、`@codemirror/lang-markdown@^6.5.0`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 node:20-slim、oven/bun:latest）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：<em>Built-in Agent | Zero Setup | Any API Key | Multi-Agents | Remote Access | Cross-Platform | 24/7 Automation</em> ｜ **No complex setup** — paste any API key to get started；需配置 API Key/环境变量；README 佐证：<em>Built-in Agent | Zero Setup | Any API Key | Multi-Agents | Remote Access | Cross-Platform | 24/7 Automation</em> ｜ **No complex setup** — paste any API key to get started（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile） + 📘文档）

### 21. zeroclaw

- **仓库**：https://github.com/zeroclaw-labs/zeroclaw ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 33.8k
- **最近更新**：2026-12-13（6 天前，活跃）
- **状态**：活跃
- **能力点**：A4 F5 ｜ **归属**：F · 应用形态能力
- **项目详情**：Fast, small, and fully autonomous AI personal assistant infrastructure, any OS, any platform — deploy anywhere, swap anything 🦀
- **核心能力特点**：能力拆解：F5 个人助理网关：Rust 单二进制 Agent 运行时：30+ 渠道入站统一进同一 Agent 循环，provider 可插拔带 fallback 链；默认 supervised 自主级、中风险需审批，Landlock/Bubblewrap/Seatbelt 沙箱与工具操作加密回执，附 SOP 引擎与 GPIO 硬件能力。 / A4 权限与审批门控｜吸收路径：🅰
- **开发环境**：cargo（crates.io 包 None） ｜ **版本要求**：Rust ≥1.96.0（MSRV）（✅实测（仓库 Cargo.toml））
- **运行环境 · 系统平台**：Linux、Windows、macOS、可自托管（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`chacha20poly1305`、`zeroclaw-api`、`zeroclaw-buildinfo`、`zeroclaw-infra`、`zeroclaw-i18n`、`zeroclaw-observability`、`zeroclaw-security`、`zeroclaw-service`、`zeroclaw-tunnel`、`zeroclaw-config`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 ${ZEROCLAW_BASE_ALPINE}、${ZEROCLAW_BASE_DEBIAN}）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：Windows (recommended) ｜ zeroclaw service install          # register as systemd/launchctl/Windows Service；需配置 API Key/环境变量；README 佐证：Windows (recommended) ｜ zeroclaw service install          # register as systemd/launchctl/Windows Service（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile） + 📘文档）

### 22. danswer/Onyx

- **仓库**：https://github.com/onyx-dot-app/onyx ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 33.6k（较 11-20 +94）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：改名→onyx-dot-app/onyx（原 danswer-ai/danswer）
- **能力点**：F11 ｜ **归属**：F · 应用形态能力
- **项目详情**：Open Source AI Platform - AI Chat with advanced features that works with every LLM
- **核心能力特点**：能力拆解：F11 连接器+ACL｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包），构建后端 hatchling ｜ **版本要求**：>=3.13（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：macOS、Linux、可自托管、容器化、Kubernetes（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`aiobotocore`、`cohere`、`fastapi`、`google-genai`、`huggingface-hub`、`@typescript/native-preview`、Redis、MinIO（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 ${BASE_IMAGE_REGISTRY}/library/python:3.13-slim@sha256:7249d5587b78209a006dc4a3b5340678f84ea729239193aa559962cd8c1fce50、${BASE_IMAGE_REGISTRY}/oven/bun:1@sha256:3aa040e5445efa09d75bb428a64ba50db13e2b3ac9b6b0c7f145615f62b2ee18）；镜像含 CUDA 运行时；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：Onyx supports deployments in Docker, Kubernetes, Helm/Terraform and provides guides for major cloud providers. ｜ Performance optimizations for large scale use via in memory cache (Redis) and blob store (MinIO).；README 佐证：Onyx supports deployments in Docker, Kubernetes, Helm/Terraform and provides guides for major cloud providers. ｜ Performance optimizations for large scale use via in memory cache (Redis) and blob store (MinIO).（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 23. chatbot-ui

- **仓库**：https://github.com/mckaywrigley/chatbot-ui ｜ **许可**：MIT ｜ **星标**：⭐ 33.3k（较 11-20 +5）
- **最近更新**：2024-08-03（868 天前，停更风险）
- **状态**：停更868天 ｜ ❌ 维持
- **能力点**：F1 ｜ **归属**：F · 应用形态能力
- **项目详情**：AI chat for any model.
- **核心能力特点**：能力拆解：F1 ⚠️ 前端参考｜吸收路径：—
- **历史体检结论**：同类已被 open-webui / lobehub 覆盖
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：Node.js ≥20.11.0（✅实测（.nvmrc））
- **运行环境 · 系统平台**：Windows、macOS、Linux（📘文档）
- **运行环境 · 依赖项**：`@anthropic-ai/sdk@^0.18.0`、`@apidevtools/json-schema-ref-parser@^11.1.0`、`@azure/openai@^1.0.0-beta.8`、`@google/generative-ai@^0.11.4`、`@hookform/resolvers@^3.3.2`、`@mistralai/mistralai@^0.0.8`、`@radix-ui/react-accordion@^1.1.2`、`@radix-ui/react-alert-dialog@^1.0.5`、`@radix-ui/react-aspect-ratio@^1.0.3`、`@radix-ui/react-avatar@^1.0.4`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：npm install ｜ MacOS/Linux**；需配置 API Key/环境变量；README 佐证：brew install supabase/tap/supabase ｜ 1. Environment Variables（✅README + 📘文档）

### 24. OpenMausBot

- **仓库**：https://github.com/milind-soni/OpenMausBot ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 32.1k
- **最近更新**：2026-12-13（6 天前，活跃）
- **状态**：活跃
- **能力点**：B4 F5 ｜ **归属**：F · 应用形态能力
- **项目详情**：Open-source Grok Bot alternative with a virtual machine that bots can use
- **核心能力特点**：能力拆解：F5 个人助理网关：开源 Grok Bot 替代：聊天应用式 bot 名册，每个 bot 背后跑本机 claude/codex CLI，配独立人格、模型、云桌面或本地 VM 与 Composio 500+ 应用，敏感操作出审批卡，转写与密钥存本地目录而非云端。 / B4 桌面 GUI 操作｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：macOS、Linux、Windows、容器化(Docker)、Electron 桌面、可自托管、CUDA/ROCm（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker Compose 编排（含 caddy、caddy_config、caddy_data、data、edge）；README 佐证：memory of its thread, model, computer, and apps) and rebuilds it open, local-first, and on the agents you ｜ **Agents with hands.** Each bot can use a cloud Linux desktop, an isolated Local VM, or—where the platform；需配置 API Key/环境变量；README 佐证：memory of its thread, model, computer, and apps) and rebuilds it open, local-first, and on the agents you ｜ **Agents with hands.** Each bot can use a cloud Linux desktop, an isolated Local VM, or—where the platform（✅README + ✅实测（仓库 compose 文件） + 📘文档）

### 25. nanoclaw

- **仓库**：https://github.com/nanocoai/nanoclaw ｜ **许可**：MIT ｜ **星标**：⭐ 31.3k
- **最近更新**：2026-12-11（8 天前，活跃）
- **状态**：活跃
- **能力点**：A4 F5 ｜ **归属**：F · 应用形态能力
- **项目详情**：Your own always-on AI assistant: self-hosted, open source, lightweight. Each agent runs in its own container on your machine, on the harness you choose (Claude Code, Codex, Cursor, OpenCode). Talk to it from Slack, WhatsApp, Telegram, Discord and more.
- **核心能力特点**：能力拆解：F5 个人助理网关：自托管常驻 AI 助手：每个 Agent 跑在独立 Linux 容器、文件系统隔离而非仅权限检查；可选 Claude Code/Codex/Cursor/OpenCode 作 harness，凭据网关托管模型凭据，Slack/Telegram/WhatsApp 等渠道配对即用，代码量刻意保持可读。 / A4 权限与审批门控｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Linux、容器化(Docker)、可自托管、Windows、macOS、容器化（✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：Spawn teammates from chat: every one gets its own bot identity, container, and memory, with shared rooms and canvases. ｜ installs or updates Node and pnpm, and installs Docker if missing；README 佐证：Spawn teammates from chat: every one gets its own bot identity, container, and memory, with shared rooms and canvases. ｜ installs or updates Node and pnpm, and installs Docker if missing（✅README）

### 26. agenticSeek

- **仓库**：https://github.com/Fosowl/agenticSeek ｜ **许可**：GPL-3.0 ｜ **星标**：⭐ 27.7k
- **最近更新**：2026-12-09（10 天前，活跃）
- **状态**：活跃
- **能力点**：B3 F5 ｜ **归属**：F · 应用形态能力
- **项目详情**：Fully Local Manus AI. No APIs, No $200 monthly bills. Enjoy an autonomous agent that thinks, browses the web, and code for the sole cost of electricity.
- **核心能力特点**：能力拆解：F5 个人助理网关：100% 本地的 Manus 替代：适配 Ollama/LM Studio 等本地推理模型，自主浏览网页（内置 SearXNG）、填写表单、写码调试与任务分解，多 Agent 自动选型，带语音交互，全部数据留在本机。 / B3 浏览器自动化｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Linux、Windows、macOS、容器化（✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`flask`、`ollama`、`gunicorn`、`llama-cpp-python`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 agent-runtime、agentic-seek-net、backend、chrome_profiles、frontend）；README 佐证：**Docker Engine & Docker Compose:** For running bundled services like SearxNG. ｜ OPENAI_API_KEY='optional'；需配置 API Key/环境变量；README 佐证：**Docker Engine & Docker Compose:** For running bundled services like SearxNG. ｜ OPENAI_API_KEY='optional'（✅README + ✅实测（仓库 compose 文件） + 📘文档）

### 27. openwork

- **仓库**：https://github.com/different-ai/openwork ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 24.8k
- **最近更新**：2026-12-13（6 天前，活跃）
- **状态**：活跃
- **能力点**：F5 F12 ｜ **归属**：F · 应用形态能力
- **项目详情**：The open-source alternative to Claude Cowork (powered by opencode)
- **核心能力特点**：能力拆解：F5 个人助理网关：Claude Cowork 开源替代（基于 OpenCode 的桌面应用）：任意模型自带 Key，技能、MCP 服务与连接可跨 Claude Code/Codex/Cursor 复用；远程 MCP 暴露能力检索与执行工具，Den 控制面管团队发布、访问与策略。 / F12 技能包/插件生态｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：macOS、Linux、Windows、桌面端、命令行工具、可自托管、浏览器/Web（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker Compose 编排（含 mysql、mysql-data、workspace）；README 佐证：**Runs on macOS, Windows, and Linux** as a desktop app. Organization admins can also manage their teams from a terminal with the OpenWork CLI（./packages/docs/cloud/cli.mdx）. ｜ **Everything outside ee/ is MIT** — the desktop app and core platform are open source, free for any use.；README 佐证：**Runs on macOS, Windows, and Linux** as a desktop app. Organization admins can also manage their teams from a terminal with the OpenWork CLI（./packages/docs/cloud/cli.mdx）. ｜ **Everything outside ee/ is MIT** — the desktop app and core platform are open source, free for any use.（✅README + ✅实测（仓库 compose 文件））

### 28. AG-UI

- **仓库**：https://github.com/ag-ui-protocol/ag-ui ｜ **许可**：MIT ｜ **星标**：⭐ 21.7k（较 11-20 +1126）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：F1 ｜ **归属**：F · 应用形态能力
- **项目详情**：AG-UI: the Agent-User Interaction Protocol. Bring Agents into Frontend Applications.
- **核心能力特点**：能力拆解：F1 Agent↔UI 事件协议｜吸收路径：🅳
- **开发环境**：Node.js + npm/pnpm（npm 包 ag-ui） ｜ **版本要求**：Node.js >=18（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：Linux、macOS、Windows（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`@eslint/js`、`@nx/js`、`eslint`、`nx`、`prettier`、`semver`、`tsx`、`typescript`、`typescript-eslint`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：export OPENAI_API_KEY="sk-..." ｜ An AG-UI agent is any HTTP endpoint that accepts a RunAgentInput and streams events back. No API keys needed for this one.；需配置 API Key/环境变量；README 佐证：export OPENAI_API_KEY="sk-..." ｜ An AG-UI agent is any HTTP endpoint that accepts a RunAgentInput and streams events back. No API keys needed for this one.（✅README + 📘文档）

### 29. chatbot

- **仓库**：https://github.com/vercel/chatbot ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 21.1k
- **最近更新**：2026-11-03（46 天前）
- **状态**：活跃
- **能力点**：F1 ｜ **归属**：F · 应用形态能力
- **项目详情**：A full-featured, hackable Next.js AI chatbot built by Vercel
- **核心能力特点**：能力拆解：F1 多模型聊天门户：Vercel 官方 Next.js 聊天应用模板：AI SDK 统一文本、结构化对象与工具调用，Neon Postgres 存会话、Blob 存文件、Auth.js 认证，经 AI Gateway 路由多家模型，可一键部署改造｜吸收路径：🅳读源码
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`@ai-sdk/otel@^1.0.15`、`@ai-sdk/provider@^4.0.2`、`@ai-sdk/react@4.0.16`、`@codemirror/lang-python@^6.2.1`、`@codemirror/state@^6.7.0`、`@codemirror/theme-one-dark@^6.1.3`、`@codemirror/view@^6.43.5`、`@opentelemetry/api@^1.9.1`、`@opentelemetry/api-logs@^0.200.0`、`@radix-ui/react-use-controllable-state@^1.2.3`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：For non-Vercel deployments**: You need to provide an AI Gateway API key by setting the AI_GATEWAY_API_KEY environment variable in your .env.local file. ｜ 1. Install Vercel CLI: npm i -g vercel；需配置 API Key/环境变量；README 佐证：For non-Vercel deployments**: You need to provide an AI Gateway API key by setting the AI_GATEWAY_API_KEY environment variable in your .env.local file. ｜ 1. Install Vercel CLI: npm i -g vercel（✅README + 📘文档）

### 30. voyager

- **仓库**：https://github.com/voyager-crew/voyager ｜ **许可**：GPL-3.0 ｜ **星标**：⭐ 20.9k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：F1 K3 ｜ **归属**：F · 应用形态能力
- **项目详情**：Enhancement suite for Gemini, AI Studio, Claude, ChatGPT & DeepSeek — plus a prompt manager for any website, DeepSeek Harness included. / 面向 Gemini、AI Studio、Claude、ChatGPT 与 DeepSeek 的增强套件；其中的提示词管理器可用于任意网站，如 DeepSeek Harness。
- **核心能力特点**：能力拆解：F1 多模型聊天门户：浏览器扩展：为 Gemini、ChatGPT、Claude、DeepSeek、Kimi 等官方聊天站统一加文件夹、时间线、导出、公式复制；站点适配用 JSON 插件声明、可跨站复用，提示词库跨站同步（Google Drive/iCloud）。 / K3 提示词库｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.13（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：macOS、Linux（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 node:22-bookworm-slim、oven/bun:1.3.12）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：bun run dev:safari   # Safari (requires macOS)；README 佐证：bun run dev:safari   # Safari (requires macOS)（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 31. Suna

- **仓库**：https://github.com/kortix-ai/CompanyOS ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 20.8k（较 11-20 +33）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：改名→kortix-ai/CompanyOS（原 Kortix-ai/suna）
- **能力点**：F5 ｜ **归属**：F · 应用形态能力
- **项目详情**：Kortix CompanyOS – the open-source operating system for the AI-native company. Connect every data source, orchestrate agents, and keep their skills, memory and connectors in one git repo you own. Any model, in our cloud or yours.
- **核心能力特点**：能力拆解：F5 通用数字员工｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：pnpm 9.15.4（✅实测（仓库 package.json packageManager））
- **运行环境 · 系统平台**：Linux、可自托管、容器化（✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`@modelcontextprotocol/sdk`、`deepsec`、`glob`、`minimatch`（✅实测（仓库 package.json dependencies））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 oven/bun:${BUN_VERSION}-slim）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：Connect every data source, orchestrate agents, and keep their skills, memory and connectors in one ｜ same skills and the same company memory. Your agents, skills, memory and connectors live in **one；README 佐证：Connect every data source, orchestrate agents, and keep their skills, memory and connectors in one ｜ same skills and the same company memory. Your agents, skills, memory and connectors live in **one（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 32. OWL

- **仓库**：https://github.com/camel-ai/owl ｜ **许可**：未检出 ｜ **星标**：⭐ 20.2k（较 11-20 -4）
- **最近更新**：2026-11-23（26 天前，活跃）
- **状态**：活跃
- **能力点**：A10 F5 ｜ **归属**：F · 应用形态能力
- **项目详情**：🦉 OWL: Optimized Workforce Learning for General Multi-Agent Assistance in Real-World Task Automation
- **核心能力特点**：能力拆解：F5/A10 多代理协作（CAMEL-AI，GAIA 前列）｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 hatchling ｜ **版本要求**：>=3.10,<3.13；依赖约束 python=3.10（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、浏览器/Web、Windows、macOS（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`authors`、`keywords`、`camel-ai`、`docx2markdown`、`gradio`、`mcp-simple-arxiv`、`mcp-server-fetch`、`xmltodict`、`firecrawl`、`crawl4ai`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 owl、pip-cache、playwright-cache）；README 佐证：Option 3: Using conda（#option-3-using-conda） ｜ **Setup Environment Variables**（#setup-environment-variables）；README 佐证：Option 3: Using conda（#option-3-using-conda） ｜ **Setup Environment Variables**（#setup-environment-variables）（✅README + ✅实测（仓库 compose 文件））

### 33. hermes-webui

- **仓库**：https://github.com/nesquena/hermes-webui ｜ **许可**：MIT ｜ **星标**：⭐ 19.8k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：F5 ｜ **归属**：F · 应用形态能力
- **项目详情**：Hermes WebUI: The best way to use Hermes Agent from the web or from your phone!
- **核心能力特点**：能力拆解：F5 个人助理网关：Hermes Agent 的 Web 界面：三栏布局（会话侧栏/对话/工作区文件浏览），与 CLI 全功能对齐，支持移动端访问、SSH 隧道安全接入、语音、控制中心与单命令 Docker/Nix 部署，纯 Python + 原生 JS 无构建步骤。｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.11–3.13；依赖约束 community-measured~330（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Windows、macOS、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 python:3.12-slim）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：**Persistent memory** — user profile, agent notes, and a skills system that saves reusable ｜ **10+ messaging platforms** — the same agent available in the terminal is reachable from your phone；浏览器端使用；README 佐证：**Persistent memory** — user profile, agent notes, and a skills system that saves reusable ｜ **10+ messaging platforms** — the same agent available in the terminal is reachable from your phone（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile） + 📘文档）

### 34. Leon

- **仓库**：https://github.com/leon-ai/leon ｜ **许可**：MIT ｜ **星标**：⭐ 17.7k
- **最近更新**：2026-11-27（22 天前，活跃）
- **状态**：活跃
- **能力点**：F5 ｜ **归属**：F · 应用形态能力
- **项目详情**：🧠 Leon is your open-source personal assistant.
- **核心能力特点**：能力拆解：F5 个人助理网关：开源自托管的个人助理（可自托管部署）｜吸收路径：🅱
- **开发环境**：Node.js + npm/pnpm（npm 包 leon） ｜ **版本要求**：Node.js >=24.0.0（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`@ai-sdk/anthropic@4.0.102`、`@ai-sdk/cerebras@3.0.90`、`@ai-sdk/deepseek@3.0.84`、`@ai-sdk/groq@4.0.81`、`@ai-sdk/minimax@3.0.79`、`@ai-sdk/moonshotai@3.0.90`、`@ai-sdk/open-responses@2.0.85`、`@ai-sdk/openai@4.0.125`、`@ai-sdk/openai-compatible@3.0.90`、`@ai-sdk/provider@4.0.39`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 35. cc-connect

- **仓库**：https://github.com/chenhg5/cc-connect ｜ **许可**：未检出 ｜ **星标**：⭐ 16.5k
- **最近更新**：2026-11-28（21 天前，活跃）
- **状态**：活跃
- **能力点**：F4 F5 ｜ **归属**：F · 应用形态能力
- **项目详情**：Bridge local AI coding agents (Claude Code, Cursor, Gemini CLI, Codex) to messaging platforms (Feishu/Lark, DingTalk, Slack, Telegram, Discord, LINE, WeChat Work). Chat with your AI dev assistant from
- **核心能力特点**：能力拆解：F5 个人助理网关：把本地编码 Agent（Claude Code / Cursor / Gemini CLI / Codex）桥接到 IM 平台 / F4 IM 渠道接入｜吸收路径：🅱
- **开发环境**：go modules ｜ **版本要求**：Go ≥1.25.0（✅实测（仓库 go.mod））
- **运行环境 · 系统平台**：Linux、Windows、macOS（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`cloud.google.com/go/pubsub/v2`、`github.com/BurntSushi/toml`、`github.com/bwmarrin/discordgo`、`github.com/charmbracelet/bubbles`、`github.com/charmbracelet/bubbletea`、`github.com/charmbracelet/lipgloss`、`github.com/creack/pty`、`github.com/go-telegram/bot`、`github.com/google/uuid`、`github.com/gorilla/websocket`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：cc-connect bridges AI agents running on your machine to the messaging platforms you already use.<br/> ｜ **Pi** — Attachments passed as @path refs (#1724); Windows build fix (#1738).；README 佐证：cc-connect bridges AI agents running on your machine to the messaging platforms you already use.<br/> ｜ **Pi** — Attachments passed as @path refs (#1724); Windows build fix (#1738).（✅README）

### 36. answer

- **仓库**：https://github.com/apache/answer ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 15.7k
- **最近更新**：2026-12-09（10 天前，活跃）
- **状态**：活跃
- **能力点**：F11 ｜ **归属**：F · 应用形态能力
- **项目详情**：A Q&A platform software for teams at any scales. Whether it's a community forum, help center, or knowledge management platform, you can always count on Apache Answer.
- **核心能力特点**：能力拆解：F11 企业知识搜索：问答社区平台：用于搭建论坛、帮助中心与知识管理站点，含插件体系、权限管理与个人访问令牌。｜吸收路径：🔖选型参考
- **开发环境**：go modules ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Unity（✅实测（GitHub topics））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 37. ChuanhuChatGPT

- **仓库**：https://github.com/GaiZhenbiao/ChuanhuChatGPT ｜ **许可**：GPL-3.0 ｜ **星标**：⭐ 15.2k
- **最近更新**：2026-09-16（94 天前）
- **状态**：活跃
- **能力点**：F1 ｜ **归属**：F · 应用形态能力
- **项目详情**：GUI for ChatGPT API and many LLMs. Supports agents, file-based QA, GPT finetuning and query with web search. All with a neat UI.
- **核心能力特点**：能力拆解：F1 多模型聊天门户：多模型 Web 聊天界面（Gradio）：聚合 OpenAI/Claude/Gemini/DeepSeek 与本地模型，附川虎助理自动任务、知识库问答、联网搜索、GPT 微调与多 api-key 负载均衡。｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Linux、Windows、macOS、Android、iOS（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`gradio`、`gradio_client`、`primp`、`pypinyin`、`tiktoken`、`socksio`、`tqdm`、`colorama`、`googlesearch-python`、`Pygments`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 python:3.10-slim-buster）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：<a href="https://huggingface.co/spaces/JohnSmith9982/ChuanhuChatGPT"><strong>在线体验</strong></a> ｜ <a href="https://huggingface.co/login?next=%2Fspaces%2FJohnSmith9982%2FChuanhuChatGPT%3Fduplicate%3Dtrue"><strong>一键部署</strong></a>；README 佐证：<a href="https://huggingface.co/spaces/JohnSmith9982/ChuanhuChatGPT"><strong>在线体验</strong></a> ｜ <a href="https://huggingface.co/login?next=%2Fspaces%2FJohnSmith9982%2FChuanhuChatGPT%3Fduplicate%3Dtrue"><strong>一键部署</strong></a>（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 38. assistant-ui

- **仓库**：https://github.com/assistant-ui/assistant-ui ｜ **许可**：MIT ｜ **星标**：⭐ 13.4k（较 11-20 +100）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：改名→assistant-ui/assistant-ui（原 Yonom/assistant-ui）
- **能力点**：F1 ｜ **归属**：F · 应用形态能力
- **项目详情**：Typescript/React Library for AI Chat 💬🚀
- **核心能力特点**：能力拆解：F1 React 聊天组件库｜吸收路径：🅰
- **开发环境**：Node.js + npm/pnpm（npm 包 @assistant-ui/monorepo） ｜ **版本要求**：Node.js >=24.11（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`@assistant-ui/x-changelog`、`@changesets/cli`、`@vitest/coverage-v8`、`knip`、`lint-staged`、`oxfmt`、`oxlint`、`pkg-pr-new`、`sharp`、`turbo`、`glob`、`chalk`（✅实测（npm dependencies） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：npm install @assistant-ui/react @assistant-ui/ai-sdk ai；npm 包 assistant-ui 0.0.137；README 佐证：npm install @assistant-ui/react @assistant-ui/ai-sdk ai（✅README + ✅实测（npm））

### 39. Octop

- **仓库**：https://github.com/TencentCloud/Octop ｜ **许可**：MIT ｜ **星标**：⭐ 13.4k
- **最近更新**：2026-12-11（8 天前，活跃）
- **状态**：活跃
- **能力点**：A8 F4 F5 ｜ **归属**：F · 应用形态能力
- **项目详情**：A smarter, self-hosted AI assistant — multi-user, multi-agent.
- **核心能力特点**：能力拆解：F5 个人助理网关：自托管多用户多代理个人助理平台：单进程集成 Web 仪表盘、飞书/微信/Telegram 等 IM 渠道与 cron，专家库按场景切换，Connectors 以 OAuth 与 MCP 扩展资源，可插拔工作区后端配可迁移记忆与 RAG 知识库，含工具审批与 PII 脱敏 / F4 IM 渠道接入 / A8 长期记忆｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Windows、macOS（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：🧠 | **Portable memory** | Powered by Octop Memory（https://github.com/TencentCloud/octop-memory）; memory migrates with the workspace | ｜ 🖥️ | **Remote desktop** | Live screen and input from the dashboard on Linux, Windows, and macOS — remote office work and GUI apps; one-click isolated desktop on headless Linux |；README 佐证：🧠 | **Portable memory** | Powered by Octop Memory（https://github.com/TencentCloud/octop-memory）; memory migrates with the workspace | ｜ 🖥️ | **Remote desktop** | Live screen and input from the dashboard on Linux, Windows, and macOS — remote office work and GUI apps; one-click isolated desktop on headless Linux |（✅README）

### 40. note-gen

- **仓库**：https://github.com/codexu/note-gen ｜ **许可**：GPL-3.0 ｜ **星标**：⭐ 13.1k
- **最近更新**：2026-12-13（6 天前，活跃）
- **状态**：活跃
- **能力点**：F11 ｜ **归属**：F · 应用形态能力
- **项目详情**：Capture first. Organize later. A local-first Markdown app that turns scattered records into clear notes with AI.
- **核心能力特点**：能力拆解：F11 企业知识搜索：本地优先的 Markdown 笔记应用：先碎片采集（文字/语音/截图/链接）后 AI 整理成结构化笔记，数据为普通 Markdown 文件可入 Git，支持自托管同步。｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Linux、Tauri 桌面、浏览器/Web、Windows、macOS、Android、iOS（✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`@antv/infographic@^0.2.7`、`@codemirror/commands@^6.7.1`、`@codemirror/lang-css@^6.3.1`、`@codemirror/lang-markdown@^6.5.2`、`@codemirror/language@^6.12.4`、`@codemirror/search@^6.7.1`、`@codemirror/state@^6.7.1`、`@codemirror/view@^6.43.8`、`@dnd-kit/core@^6.3.1`、`@dnd-kit/sortable@^10.0.0`、S3（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：**Other providers** include GitHub, GitLab, Gitee, Gitea, S3-compatible storage, WebDAV, and cloud folders. Available options vary by platform. Sync settings（https://notegen.top/en/docs/settings/sync） ｜ Platform | Status | Download |；README 佐证：**Other providers** include GitHub, GitLab, Gitee, Gitea, S3-compatible storage, WebDAV, and cloud folders. Available options vary by platform. Sync settings（https://notegen.top/en/docs/settings/sync） ｜ Platform | Status | Download |（✅README）

### 41. Crucix

- **仓库**：https://github.com/calesthio/Crucix ｜ **许可**：AGPL-3.0 ｜ **星标**：⭐ 12.3k
- **最近更新**：2026-05-20（213 天前，停更风险）
- **状态**：停更213天
- **能力点**：B7 F5 ｜ **归属**：F · 应用形态能力
- **项目详情**：Your personal intelligence agent. Watches the world from multiple data sources and pings you when something changes.
- **核心能力特点**：能力拆解：F5 个人助理网关：个人情报终端：并行抓取数十路公开数据源并定时扫描，把异动推送到聊天软件，接上模型后可下达简报与扫描指令。 / B7 隐私元搜索｜吸收路径：🅱
- **开发环境**：Node.js + npm/pnpm（npm 包 crucix） ｜ **版本要求**：Node.js >=22（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：Linux、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`express@^5.1.0`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 crucix）；README 佐证：npm install ｜ 3. Copy env template and add your API keys (see below)；需配置 API Key/环境变量；README 佐证：3. Copy env template and add your API keys (see below) ｜ Requirements:** Node.js 22+ (uses native fetch, top-level await, ESM)（✅README + ✅实测（仓库 compose 文件） + 📘文档）

### 42. ekko-studio

- **仓库**：https://github.com/EKKOLearnAI/ekko-studio ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 12.0k
- **最近更新**：2026-12-13（6 天前，活跃）
- **状态**：活跃
- **能力点**：A10 F1 ｜ **归属**：F · 应用形态能力
- **项目详情**：Ekko Studio is a local-first AI workspace for multi-agent chat, coding, and visual workflows, available on desktop and the web.
- **核心能力特点**：能力拆解：F1 多模型聊天门户：本地优先的多 Agent 工作台：桌面/Web/手机端统一接入 Claude Code、Codex、Hermes 等编码 Agent，支持群聊、可视化工作流、审批门、MCP 接入、插件目录与设备协同。 / A10 多代理编排｜吸收路径：🅱
- **开发环境**：Node.js + npm/pnpm（npm 包 ekko-studio） ｜ **版本要求**：Node.js >=23.0.0（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：Linux、Windows、浏览器/Web、可自托管、macOS、Android、iOS、容器化（✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`@audio/decode-mp3@^1.1.0`、`@audio/decode-wav@^1.2.0`、`@larksuiteoapi/node-sdk@^1.73.0`、`@modelcontextprotocol/client@^2.0.0`、`@trycua/cua-driver@0.35.4`、`@typesafe-ai/sdk@0.6.0`、`@vscode/markdown-it-katex@^1.1.2`、`@vue-flow/background@^1.3.2`、`@vue-flow/controls@^1.1.3`、`@vue-flow/core@^1.48.2`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 hermes-webui）；README 佐证：<a href="https://ekkostudio.xyz/#download">Download for iOS / Android</a> · ｜ The official download page lists the Android APK, Google Play, and App Store options under **App**. Download Ekko Studio for your phone（https://ekkostudio.xyz/#download）；README 佐证：<a href="https://ekkostudio.xyz/#download">Download for iOS / Android</a> · ｜ The official download page lists the Android APK, Google Play, and App Store options under **App**. Download Ekko Studio for your phone（https://ekkostudio.xyz/#download）（✅README + ✅实测（仓库 compose 文件））

### 43. rakazo

- **仓库**：https://github.com/elie222/rakazo ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 11.8k
- **最近更新**：2026-12-13（6 天前，活跃）
- **状态**：活跃
- **能力点**：A2 B5 F5 ｜ **归属**：F · 应用形态能力
- **项目详情**：Open-source Grok Bot alternative. Choose your own model and sandbox.
- **核心能力特点**：能力拆解：F5 个人助理网关：开源自托管多机器人助理平台：每个 Bot 拥有独立记忆、例程、应用与一台可观察可接管的电脑（浏览器+终端+桌面），沙箱支持 Docker 与多家云端，支持群聊协作、委派子代理、例程触发与可分享页面，任意模型自带 Key，集成上千应用与 MCP / B5 代码沙箱执行 / A2 子代理并行｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：容器化(Docker)、Electron 桌面、可自托管（✅实测（GitHub topics））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 44. chat-ui

- **仓库**：https://github.com/huggingface/chat-ui ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 11.1k
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：F1 ｜ **归属**：F · 应用形态能力
- **项目详情**：The open source codebase powering HuggingChat
- **核心能力特点**：能力拆解：F1 多模型聊天门户：HuggingChat 的开源代码库（多模型对话前端）｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Linux、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`@aws-sdk/credential-providers@^3.1017.0`、`@huggingface/hub@^2.2.0`、`@huggingface/inference@^4.13.21`、`@iconify-json/bi@^1.1.21`、`@modelcontextprotocol/client@^2.0.0`、`@modelcontextprotocol/core@^2.0.0`、`@modelcontextprotocol/node@^2.0.0`、`@modelcontextprotocol/server@^2.0.0`、`@polka/compression@^1.0.0-next.28`、`@resvg/resvg-js@^2.6.2`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 mongo、mongodb-data）；README 佐证：!Chat UI repository thumbnail（https://huggingface.co/datasets/huggingface/documentation-images/resolve/main/chat-ui/chat-ui-2026.png） ｜ A chat interface for LLMs. It is a SvelteKit app and it powers the HuggingChat app on hf.co/chat（https://huggingface.co/chat）.；README 佐证：!Chat UI repository thumbnail（https://huggingface.co/datasets/huggingface/documentation-images/resolve/main/chat-ui/chat-ui-2026.png） ｜ A chat interface for LLMs. It is a SvelteKit app and it powers the HuggingChat app on hf.co/chat（https://huggingface.co/chat）.（✅README + ✅实测（仓库 compose 文件））

### 45. chatGPTBox

- **仓库**：https://github.com/ChatGPTBox-dev/chatGPTBox ｜ **许可**：MIT ｜ **星标**：⭐ 10.8k
- **最近更新**：2026-12-09（10 天前，活跃）
- **状态**：活跃
- **能力点**：F1 ｜ **归属**：F · 应用形态能力
- **项目详情**：Integrating ChatGPT into your browser deeply, everything you need is here
- **核心能力特点**：能力拆解：F1 多模型聊天门户：浏览器扩展：在任意网页快捷唤起 AI 对话浮窗，接入官方 Web/自建/兼容端点等多种 API，深度集成搜索引擎与常用站点，提供划词翻译、总结、独立会话页与多分支对话。｜吸收路径：🅱
- **开发环境**：Node.js + npm/pnpm（npm 包 chatgptbox） ｜ **版本要求**：Node.js >=22（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：macOS、Linux、Windows（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`@babel/runtime@^7.24.7`、`@mozilla/readability@^0.6.0`、`@nem035/gpt-3-encoder@^1.1.7`、`@noble/hashes@^2.2.0`、`@picocss/pico@^1.5.13`、`@primer/octicons-react@^18.3.0`、`buffer@^6.0.3`、`countries-list@^2.6.1`、`file-saver@^2.0.5`、`github-markdown-css@^5.9.0`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：Search Engine Integration, Floating Windows, Conversation Branches**；README 佐证：Search Engine Integration, Floating Windows, Conversation Branches**（✅README）

### 46. NullClaw

- **仓库**：https://github.com/nullclaw/nullclaw ｜ **许可**：MIT ｜ **星标**：⭐ 8.2k
- **最近更新**：2026-10-08（72 天前）
- **状态**：活跃
- **能力点**：F5 ｜ **归属**：F · 应用形态能力
- **项目详情**：Fastest, smallest, and fully autonomous AI assistant infrastructure written in Zig
- **核心能力特点**：能力拆解：F5 个人助理网关：轻量、完全自治的个人 AI 助理基础设施｜吸收路径：🅱
- **开发环境**：（仓库无语言元数据，以官方仓库声明为准） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Windows、macOS、Linux、浏览器/Web、容器化（📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker Compose 编排（含 agent、args、gateway、init-data、nullclaw-data）；README 佐证：**Near-Zero Memory:** ~1 MB peak RSS. Runs comfortably on the cheapest ARM SBCs and microcontrollers. ｜ **Feature-Complete:** 50+ providers, 19 channels, 35+ tools, 10 memory engines, multi-layer sandbox, tunnels, hardware peripherals, MCP, subagents, streaming, voice — the full stack.；需配置 API Key/环境变量；README 佐证：**Near-Zero Memory:** ~1 MB peak RSS. Runs comfortably on the cheapest ARM SBCs and microcontrollers. ｜ **Feature-Complete:** 50+ providers, 19 channels, 35+ tools, 10 memory engines, multi-layer sandbox, tunnels, hardware peripherals, MCP, subagents, streaming, voice — the full stack.（✅README + ✅实测（仓库 compose 文件） + 📘文档）

### 47. openhanako

- **仓库**：https://github.com/liliMozi/openhanako ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 6.9k
- **最近更新**：2026-12-08（11 天前，活跃）
- **状态**：活跃
- **能力点**：F5 F9 ｜ **归属**：F · 应用形态能力
- **项目详情**：A personal AI agent with memory, personality, and autonomy.
- **核心能力特点**：能力拆解：F5 个人助理网关：桌面私人助理：带记忆与人格，可操作电脑、读写文件、执行命令、管理日程并主动做事，配图形界面与多代理协作。 / F9 角色扮演创作流｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Linux、Windows、macOS（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：macOS（Apple Silicon / Intel）**：从 Releases（https://github.com/liliMozi/openhanako/releases） 下载最新 .dmg。 ｜ 应用已通过 Apple Developer ID 签名和公证，macOS 应该可以直接打开。；README 佐证：macOS（Apple Silicon / Intel）**：从 Releases（https://github.com/liliMozi/openhanako/releases） 下载最新 .dmg。 ｜ 应用已通过 Apple Developer ID 签名和公证，macOS 应该可以直接打开。（✅README）

### 48. yn

- **仓库**：https://github.com/purocean/yn ｜ **许可**：AGPL-3.0 ｜ **星标**：⭐ 6.8k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：F11 ｜ **归属**：F · 应用形态能力
- **项目详情**：A highly extensible Markdown editor featuring version control, AI Copilot, document annotations, mind maps, document encryption, executable code snippets, chart embedding, HTML applets, plugins, and macro replacement. Its integrated sidebar terminal makes working with AI faster and more convenient.
- **核心能力特点**：能力拆解：F11 企业知识搜索：Yank Note：高扩展 Markdown 编辑器，内置 AI Copilot（补全/生成/画图，兼容多家端点与 OpenCode Agent）、可运行代码块、文档加密、版本控制、宏替换与侧栏终端。｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.9–3.11.5（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Electron 桌面（✅实测（CI 矩阵） + ✅实测（GitHub topics））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 49. nogon

- **仓库**：https://github.com/asciimoo/nogon ｜ **许可**：AGPL-3.0 ｜ **星标**：⭐ 6.4k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：B7 F11 ｜ **归属**：F · 应用形态能力
- **项目详情**：Your own search engine
- **核心能力特点**：能力拆解：F11 企业知识搜索：个人全文搜索引擎：索引访问过的网页与本地文件全文，浏览器扩展自动收录，支持字段过滤/短语/通配/语义检索与多用户，Web/TUI/MCP 客户端供 AI 助手调用 / B7 隐私元搜索｜吸收路径：🅱
- **开发环境**：go modules ｜ **版本要求**：Go ≥1.26.7（✅实测（仓库 go.mod））
- **运行环境 · 系统平台**：Linux、浏览器/Web、Windows、macOS、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`@types/node`、`fallow`、`prettier`、`prettier-plugin-svelte`、`prettier-plugin-tailwindcss`、`charm.land/bubbles/v2`、`charm.land/bubbletea/v2`、`charm.land/lipgloss/v2`、`codeberg.org/readeck/go-readability/v2`、`github.com/PuerkitoBio/goquery`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 hister、hister_data）；README 佐证：1. Download the binary for your platform from the latest release（https://github.com/asciimoo/nogon/releases/latest）, then rename it to nogon (nogon.exe on Windows). ｜ 2. On Linux or macOS, make it executable:；README 佐证：1. Download the binary for your platform from the latest release（https://github.com/asciimoo/nogon/releases/latest）, then rename it to nogon (nogon.exe on Windows). ｜ 2. On Linux or macOS, make it executable:（✅README + ✅实测（仓库 compose 文件））

### 50. agents-cli

- **仓库**：https://github.com/google/agents-cli ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 6.4k
- **最近更新**：2026-11-24（25 天前，活跃）
- **状态**：活跃
- **能力点**：A1 F5 ｜ **归属**：F · 应用形态能力
- **项目详情**：The CLI and skills that turn any coding assistant into an expert at creating, evaluating, and deploying AI agents on Google Cloud.
- **核心能力特点**：能力拆解：F5 个人助理网关：把任意编码助手升级为专家的 CLI 与技能包（/A1 工具调用循环）｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：>=3.11（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：`license-files`、`authors`、`classifiers`、`click`、`PyYAML`、`cookiecutter`、`jinja2`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 eclipse-temurin:17-jre、gcr.io/distroless/static-debian12）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：<p>The CLI and skills for building agents on Gemini platform.</p> ｜ Prerequisites:** Python 3.11+, uv（https://docs.astral.sh/uv/getting-started/installation/）, and Node.js（https://nodejs.org/en/download）.；README 佐证：<p>The CLI and skills for building agents on Gemini platform.</p> ｜ Prerequisites:** Python 3.11+, uv（https://docs.astral.sh/uv/getting-started/installation/）, and Node.js（https://nodejs.org/en/download）.（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 51. DeepChat

- **仓库**：https://github.com/ThinkInAIXYZ/deepchat ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 6.4k
- **最近更新**：2026-11-28（21 天前，活跃）
- **状态**：活跃
- **能力点**：F5 ｜ **归属**：F · 应用形态能力
- **项目详情**：🐬DeepChat - A smart assistant that connects powerful AI to your personal world
- **核心能力特点**：能力拆解：F5 个人助理网关：连接多种 AI 能力的桌面助理｜吸收路径：🅱
- **开发环境**：Node.js + npm/pnpm（npm 包 DeepChat） ｜ **版本要求**：Node.js >=24.22.1 <25（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：Linux、Windows、macOS（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`@agentclientprotocol/sdk@1.4.0`、`@arcships/light-ocr@0.5.7`、`@aws-sdk/client-bedrock@^3.1128.0`、`@aws-sdk/credential-providers@^3.1128.0`、`@duckdb/node-api@1.5.5-r.4`、`@electron-toolkit/utils@^4.0.0`、`@ff-labs/fff-node@^0.10.6`、`@jxa/run@^1.4.0`、`@larksuiteoapi/node-sdk@^1.73.3`、`@modelcontextprotocol/client@2.3.1`、S3、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 node:22-slim）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：**Strong MCP Support**: Support Resources, Prompts, Tools, multiple transports, inMemory services, and one-click installation ｜ Windows: .exe installation file；需配置 API Key/环境变量；README 佐证：**Strong MCP Support**: Support Resources, Prompts, Tools, multiple transports, inMemory services, and one-click installation ｜ Windows: .exe installation file（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile） + 📘文档）

### 52. Kun

- **仓库**：https://github.com/KunAgent/Kun ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 6.4k
- **最近更新**：2026-11-28（21 天前，活跃）
- **状态**：活跃
- **能力点**：F1 ｜ **归属**：F · 应用形态能力
- **项目详情**：Local-first AI agent workspace for coding, writing, design, research, and automation — one runtime for desktop GUI and TUI.
- **核心能力特点**：能力拆解：F1 多模型聊天门户：本地优先的 AI Agent 工作区（编码、写作、设计、研究与自动化一体）｜吸收路径：🅱
- **开发环境**：Node.js + npm/pnpm（npm 包 kun-gui） ｜ **版本要求**：Node.js >=22.19.0（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：macOS、Linux、Windows（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`@computer-use/nut-js@^4.2.0`、`@google/design.md@0.3.0`、`@kun/assistant-agent@file:vendor/kun-assistant/kun-assistant-agent-0.7.2.tgz`、`@kun/control-host@file:vendor/kun-control/kun-control-host-0.1.7.tgz`、`@kun/extension-api@1.5.0`、`@kun/provider-catalog@0.1.0`、`@kun/remote-protocol@file:vendor/kun-remote/kun-remote-protocol-0.44.0.tgz`、`@larksuiteoapi/node-sdk@^1.71.1`、`@modelcontextprotocol/sdk@^1.32.1`、`@napi-rs/canvas@^0.1.100`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 pull_request、windows-composer、workflow_dispatch）；README 佐证：2. **连接一个模型。** 首次启动的引导里填 API Key，或登录已有订阅。支持 OpenAI / Anthropic 兼容接口与本地模型，见 Provider 文档（docs/model-provider-presets.md）。 ｜ macOS | .dmg / .zip | Apple Silicon / Intel |；需配置 API Key/环境变量；README 佐证：2. **连接一个模型。** 首次启动的引导里填 API Key，或登录已有订阅。支持 OpenAI / Anthropic 兼容接口与本地模型，见 Provider 文档（docs/model-provider-presets.md）。 ｜ macOS | .dmg / .zip | Apple Silicon / Intel |（✅README + ✅实测（仓库 compose 文件） + 📘文档）

### 53. obsidian-smart-connections

- **仓库**：https://github.com/brianpetro/obsidian-smart-connections ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 5.6k
- **最近更新**：2026-11-30（19 天前，活跃）
- **状态**：活跃
- **能力点**：D3 F11 ｜ **归属**：F · 应用形态能力
- **项目详情**：Find related notes and excerpts while writing. Your link building copilot displays relevant content in graph + list view. A local embedding model powers semantic search. Zero setup. No API key.
- **核心能力特点**：能力拆解：F11 企业知识搜索：笔记软件插件：用本地嵌入模型为当前笔记找语义相关条目，图谱与列表双视图呈现，零配置、离线可用。 / D3 混合检索+重排｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：A local model starts creating embeddings right away. No extra apps, no CLI tools, and no API key required. ｜ The Obsidian community opened my eyes to user-aligned software. Smart Connections is built on a set of principles designed to keep power in the hands of individuals, not platforms.；需配置 API Key/环境变量；README 佐证：A local model starts creating embeddings right away. No extra apps, no CLI tools, and no API key required. ｜ The Obsidian community opened my eyes to user-aligned software. Smart Connections is built on a set of principles designed to keep power in the hands of individuals, not platforms.（✅README + 📘文档）

### 54. kelivo

- **仓库**：https://github.com/Chevey339/kelivo ｜ **许可**：AGPL-3.0 ｜ **星标**：⭐ 4.8k
- **最近更新**：2026-11-28（21 天前，活跃）
- **状态**：活跃
- **能力点**：F1 ｜ **归属**：F · 应用形态能力
- **项目详情**：A Flutter LLM Chat Client. Support Mobile & Desktop.
- **核心能力特点**：能力拆解：F1 多模型聊天门户：Flutter 全平台 LLM 聊天客户端（移动 + 桌面）｜吸收路径：🅱
- **开发环境**：Flutter / Dart SDK ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：macOS、Linux、Windows、Android、iOS（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`androidx.browser:browser:1.9.0`、`org.tukaani:xz:1.10`、`junit:junit:4.13.2`、`org.robolectric:robolectric:4.16.1`、`androidx.core:core-ktx:1.8.0`、`org.jetbrains.kotlin:kotlin-stdlib-jdk8:$kotlin_version`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：Platform | Get Kelivo | Package | Requirements | ｜ Android | GitHub Releases（https://github.com/Chevey339/kelivo/releases/latest） | APK (arm64-v8a, armeabi-v7a, x86_64) | Android 7.0 or later |；需配置 API Key/环境变量；README 佐证：Platform | Get Kelivo | Package | Requirements | ｜ Android | GitHub Releases（https://github.com/Chevey339/kelivo/releases/latest） | APK (arm64-v8a, armeabi-v7a, x86_64) | Android 7.0 or later |（✅README + 📘文档）

### 55. pipeshub-ai

- **仓库**：https://github.com/pipeshub-ai/pipeshub-ai ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 4.2k
- **最近更新**：2026-12-13（6 天前，活跃）
- **状态**：活跃
- **能力点**：D3 F11 ｜ **归属**：F · 应用形态能力
- **项目详情**：The open-source context layer for AI agents and enterprise AI search. Permission-aware search and cited answers across 30+ sources, including Slack, Drive, Jira, GitHub and Microsoft 365, for people and agents through MCP, SDKs and built-in agents. Self-hosted or Cloud.
- **核心能力特点**：能力拆解：F11 企业知识搜索：企业知识检索平台：接入数十个业务系统并按人员权限过滤，给出带引用的答案，同时把这些上下文经工具协议供给代理。 / D3 混合检索+重排｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：macOS、Linux、服务端、MCP 服务端、可自托管、CUDA/ROCm、容器化、Kubernetes（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`alembic`、`sqlalchemy`、`psycopg`、`PyYAML`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 ${PYTHON_DEPS_BASE}、${PYTHON_DEPS_IMAGE}）；镜像含 CUDA 运行时；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：<h3>An open-source context layer for AI agents and an enterprise search platform</h3> ｜ <strong>PipesHub（https://www.pipeshub.com/）</strong> is an open-source platform for connecting AI applications to the knowledge stored across your company's business systems.；README 佐证：<h3>An open-source context layer for AI agents and an enterprise search platform</h3> ｜ <strong>PipesHub（https://www.pipeshub.com/）</strong> is an open-source platform for connecting AI applications to the knowledge stored across your company's business systems.（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 56. Windrecorder

- **仓库**：https://github.com/yuka-friends/Windrecorder ｜ **许可**：GPL-2.0 ｜ **星标**：⭐ 4.0k
- **最近更新**：2026-09-25（85 天前）
- **状态**：活跃
- **能力点**：D1 F11 ｜ **归属**：F · 应用形态能力
- **项目详情**：Windrecorder is a memory search app by records everything on your screen in small size, to let you rewind what you have seen, query through OCR text or image description, and get activity statistics, like Microsoft's Windows Recall or Rewind.
- **核心能力特点**：能力拆解：F11 企业知识搜索：屏幕记忆检索工具：低占用持续录屏并只索引变化画面，可按文字或图像语义回查，附活动统计与时间线。 / D1 文档解析管线｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Windows（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：<h1 align="center"> 🦝 Windrecorder | Personal Memory Search Engine</h1> ｜ <p align="center"> An Open Source Mac App <a href="https://www.rewind.ai/">Rewind</a> / Copilot Recall alternative tool on Windows to help you retrieve memory cues.</p>；README 佐证：<h1 align="center"> 🦝 Windrecorder | Personal Memory Search Engine</h1> ｜ <p align="center"> An Open Source Mac App <a href="https://www.rewind.ai/">Rewind</a> / Copilot Recall alternative tool on Windows to help you retrieve memory cues.</p>（✅README）

### 57. surf

- **仓库**：https://github.com/deta/surf ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 3.7k
- **最近更新**：2026-08-24（117 天前）
- **状态**：活跃
- **能力点**：D8 F11 ｜ **归属**：F · 应用形态能力
- **项目详情**：Personal AI Notebooks. Organize files & webpages and generate notes from them. Open source, local & open data, open model choice (incl. local).
- **核心能力特点**：能力拆解：F11 企业知识搜索：本地优先的 AI 笔记本：把文件、网页与视频收进统一资料库，边读边问并生成笔记，数据以开放格式留在本机。 / D8 知识库平台｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Linux、Windows、macOS（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：It’s meant for simultaneous research and thinking that minimizes the grunt work: manually searching, opening windows & tabs, scrolling, copying and pasting into a document editor. ｜ Surf is primarily built in Svelte, TypeScript and Rust, runs on MacOS, Windows & Linux, stores data locally in open formats, and is open source.；README 佐证：It’s meant for simultaneous research and thinking that minimizes the grunt work: manually searching, opening windows & tabs, scrolling, copying and pasting into a document editor. ｜ Surf is primarily built in Svelte, TypeScript and Rust, runs on MacOS, Windows & Linux, stores data locally in open formats, and is open source.（✅README）

### 58. Pluely

- **仓库**：https://github.com/iamsrikanthnani/pluely ｜ **许可**：GPL-3.0 ｜ **星标**：⭐ 2.8k
- **最近更新**：2026-10-26（54 天前）
- **状态**：活跃
- **能力点**：F5 ｜ **归属**：F · 应用形态能力
- **项目详情**：Pluely is the AI assistant that stays on top of everything you do. Live transcription, instant answers, meeting recaps and screen understanding in one lightweight overlay for meetings, calls, coding a
- **核心能力特点**：能力拆解：F5 个人助理网关：常驻桌面之上的 AI 助理（多模型）｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Windows、macOS、Linux（📘文档）
- **运行环境 · 依赖项**：`@bany/curl-to-json@^1.2.8`、`@radix-ui/react-dialog@^1.1.15`、`@radix-ui/react-dropdown-menu@^2.1.16`、`@radix-ui/react-label@^2.1.7`、`@radix-ui/react-popover@^1.1.15`、`@radix-ui/react-scroll-area@^1.2.10`、`@radix-ui/react-select@^2.2.6`、`@radix-ui/react-slider@^1.3.6`、`@radix-ui/react-slot@^1.2.3`、`@radix-ui/react-switch@^1.2.6`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：Available formats:** .dmg (macOS) • .msi / .exe (Windows) • .deb / .rpm / .AppImage (Linux) ｜ **200+ hosted models** on Pro plans: GPT, Gemini, Claude, Llama and more, searchable and switchable mid-conversation, no API keys to manage.；需配置 API Key/环境变量；README 佐证：Available formats:** .dmg (macOS) • .msi / .exe (Windows) • .deb / .rpm / .AppImage (Linux) ｜ **200+ hosted models** on Pro plans: GPT, Gemini, Claude, Llama and more, searchable and switchable mid-conversation, no API keys to manage.（✅README + 📘文档）

### 59. Gerev

- **仓库**：https://github.com/GerevAI/gerev ｜ **许可**：MIT ｜ **星标**：⭐ 2.8k
- **最近更新**：2023-12-29（1086 天前，停更风险）
- **状态**：停更1086天
- **能力点**：F11 ｜ **归属**：F · 应用形态能力
- **项目详情**：🧠 AI-powered enterprise search engine 🔎
- **核心能力特点**：能力拆解：F11 企业知识搜索：AI 驱动的企业搜索引擎｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Linux、容器化、CUDA/ROCm（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`faiss-cpu`、`transformers`、`sentence_transformers`、`sqlalchemy`、`fastapi`、`uvicorn`、`rank_bm25`、`atlassian-python-api`、`beautifulsoup4`、`python-dotenv`、`slack_sdk`、`pydantic`（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 gerev）；README 佐证：1. Install *Nvidia for docker* (on host that runs the docker runtime) ｜ sudo apt-get update；README 佐证：1. Install *Nvidia for docker* (on host that runs the docker runtime) ｜ sudo apt-get update（✅README + ✅实测（仓库 compose 文件））

### 60. getspecstory

- **仓库**：https://github.com/specstoryai/getspecstory ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 1.4k
- **最近更新**：2026-11-27（22 天前，活跃）
- **状态**：活跃
- **能力点**：A6 F1 ｜ **归属**：F · 应用形态能力
- **项目详情**：Install our local first extensions for your favorite AI IDE or Terminal Agent. Process your histories into reusable skills with Lore. Sync your conversations to the cloud. File issues and requests.
- **核心能力特点**：能力拆解：F1 多模型聊天门户：面向主流 IDE 与终端 Agent 的本地优先扩展（把编码对话沉淀成知识）/ A6 会话持久化｜吸收路径：🅱
- **开发环境**：go modules ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Linux、Windows（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：AI Coding Tools              Local First                  Cloud Platform ｜ Love SpecStory? Help others discover their AI coding memory upgrade by leaving a review（https://marketplace.visualstudio.com/items?itemName=SpecStory.specstory-vscode&ssr=false#review-details）! 🧠；README 佐证：AI Coding Tools              Local First                  Cloud Platform ｜ Love SpecStory? Help others discover their AI coding memory upgrade by leaving a review（https://marketplace.visualstudio.com/items?itemName=SpecStory.specstory-vscode&ssr=false#review-details）! 🧠（✅README）

### 61. octo-web

- **仓库**：https://github.com/Mininglamp-OSS/octo-web ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 1.2k
- **最近更新**：2026-11-24（25 天前，活跃）
- **状态**：活跃
- **能力点**：F1 F5 ｜ **归属**：F · 应用形态能力
- **项目详情**：Web & desktop (Electron) client for the OCTO open workplace — one React + TypeScript codebase shipping browser and PC surfaces, with first-class AI agent UX.
- **核心能力特点**：能力拆解：F1 多模型聊天门户：OCTO 开放工作场所的 Web 与 Electron 客户端（/F5 个人助理网关）｜吸收路径：🅱
- **开发环境**：Node.js + npm/pnpm（npm 包 octo-web） ｜ **版本要求**：Node.js >=18.0.0（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：Linux、Windows、macOS、Android、iOS、浏览器/Web（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`@babel/plugin-proposal-private-property-in-object@^7.21.11`、`@types/react-syntax-highlighter@^15.5.13`、`katex@^0.16.45`、`lucide-react@^0.577.0`、`pinyin-pro@^3.28.0`、`react-syntax-highlighter@^15.6.6`、`rehype-katex@^7.0.1`、`remark-math@^5.1.1`、`zxcvbn@^4.4.2`、`@playwright/test`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 nginx:alpine、node:22.16.0-bookworm）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：**Web & PC (Electron) client** for the OCTO messaging platform — one React codebase, two shipped surfaces. ｜ **One codebase, two products.** Browser + PC (Electron) are built from the same src/ — no parallel React trees, no diverging UX. Branch switches happen at platform-capability boundaries only.；README 佐证：**Web & PC (Electron) client** for the OCTO messaging platform — one React codebase, two shipped surfaces. ｜ **One codebase, two products.** Browser + PC (Electron) are built from the same src/ — no parallel React trees, no diverging UX. Branch switches happen at platform-capability boundaries only.（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 62. chat-js

- **仓库**：https://github.com/FranciscoMoretti/chat-js ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 1.2k
- **最近更新**：2026-11-28（21 天前，活跃）
- **状态**：活跃
- **能力点**：F1 ｜ **归属**：F · 应用形态能力
- **项目详情**：The building blocks for your AI app.
- **核心能力特点**：能力拆解：F1 多模型聊天门户：AI 应用的聊天组件积木（流式渲染与富交互）｜吸收路径：🅱
- **开发环境**：Node.js + npm/pnpm（npm 包 chatjs-monorepo） ｜ **版本要求**：Node.js >=24（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`@changesets/changelog-github`、`@changesets/cli`、`@types/bun`、`@types/node`、`@uiverify/playwright`、`@uiverify/vitest`、`@vitest/browser-playwright`、`dotenv-cli`、`oxfmt`、`oxlint`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：For a fresh checkout, use Node.js 24+ and Bun from the repository root. ｜ Fill in the environment variables for the reference app.；README 佐证：For a fresh checkout, use Node.js 24+ and Bun from the repository root. ｜ Fill in the environment variables for the reference app.（✅README）

### 63. Fess

- **仓库**：https://github.com/codelibs/fess ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 1.2k
- **最近更新**：2026-11-28（21 天前，活跃）
- **状态**：活跃
- **能力点**：F11 ｜ **归属**：F · 应用形态能力
- **项目详情**：Open-source, self-hosted enterprise & site search server built on OpenSearch. Crawls web / file / DB / cloud sources, 20+ languages, REST API, and AI/RAG & semantic search. Apache-2.0.
- **核心能力特点**：能力拆解：F11 企业知识搜索：开源自托管的企业与站内搜索服务｜吸收路径：🅱
- **开发环境**：Maven / Gradle（JDK） ｜ **版本要求**：Node.js 22（✅实测（GitHub Actions 工作流版本矩阵））
- **运行环境 · 系统平台**：Linux、Windows（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`org.apache.ant:ant`、`org.lastaflute:lasta-di`、`org.lastaflute:lastaflute`、`org.lastaflute.html:lasta-taglib`、`org.dbflute:dbflute-runtime`、`jakarta.servlet.jsp.jstl:jakarta.servlet.jsp.jstl-api`、`org.glassfish.web:jakarta.servlet.jsp.jstl`、`jakarta.transaction:jakarta.transaction-api`、`org.slf4j:slf4j-api`、`org.apache.logging.log4j:log4j-api`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 64. yoda

- **仓库**：https://github.com/manparvesh/yoda ｜ **许可**：未检出 ｜ **星标**：⭐ 751
- **最近更新**：2025-07-19（518 天前，停更风险）
- **状态**：停更518天
- **能力点**：F5 ｜ **归属**：F · 应用形态能力
- **项目详情**：Wise and powerful personal assistant, available in your nearest terminal
- **核心能力特点**：能力拆解：F5 个人助理网关：跑在终端里的随身智能助理（⚠️ 2025-07 后停更）｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.9–3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`pytest`、`typer`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：pip install yodapa ｜ Set up your API key or database connection here；需配置 API Key/环境变量；README 佐证：pip install yodapa ｜ Set up your API key or database connection here（✅README + 📘文档）

### 65. Linkit

- **仓库**：https://github.com/blue-idea/linkit ｜ **许可**：MIT ｜ **星标**：⭐ 374
- **最近更新**：2026-11-20（29 天前，活跃）
- **状态**：活跃
- **能力点**：F11 ｜ **归属**：F · 应用形态能力
- **项目详情**：AI bookmark manager for desktop — local-first, offline, read-it-later and PKM tool with AI summaries, semantic search, knowledge graph, and free self-hosted sync. 100% free, no paywalls, no ads.
- **核心能力特点**：能力拆解：F11 企业知识搜索：本地优先离线的 AI 书签管理器｜吸收路径：🅳读源码
- **开发环境**：Node.js + npm / pnpm ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Windows、macOS、Linux（📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：**Platform** | Desktop app — macOS, Windows, Linux (Go + Wails + React) | ｜ 🍺 macOS — Homebrew (Recommended)；需配置 API Key/环境变量；README 佐证：**Platform** | Desktop app — macOS, Windows, Linux (Go + Wails + React) | ｜ 🍺 macOS — Homebrew (Recommended)（✅README + 📘文档）

### 66. SkyDot

- **仓库**：https://github.com/2SinceJuly/SkyDot ｜ **许可**：MIT ｜ **星标**：⭐ 363
- **最近更新**：2026-11-27（22 天前，活跃）
- **状态**：活跃
- **能力点**：F5 ｜ **归属**：F · 应用形态能力
- **项目详情**：SkyDot: self-hosted personal AI assistant and team workbench
- **核心能力特点**：能力拆解：F5 个人助理网关：自托管的个人 AI 助理与团队工作台｜吸收路径：🅱
- **开发环境**：Node.js + npm/pnpm（npm 包 skydot） ｜ **版本要求**：Node.js >=22.19.0（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：Linux、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`@earendil-works/chord@1.3.0`、`@earendil-works/pi-ai@1.3.0`、`@earendil-works/pi-coding-agent@0.84.2`、`@earendil-works/pi-durable@1.3.0`、`@hono/node-server@^2.0.12`、`@larksuiteoapi/node-sdk@^1.58.0`、`adm-zip@^0.6.0`、`baileys@^7.0.0-rc13`、`bcryptjs@^3.0.3`、`better-sqlite3@^12.10.0`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 node:24-slim）；镜像含 CUDA 运行时；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：一条消息从 Web、桌面端或 IM 进入 Node.js 主服务。主服务验证身份，找到对应的工作区和会话，再由队列把任务交给 Host 或 Docker Runner。Pi Agent 只获得这个 Dot 已启用的能力，执行进度和结果沿会话回到工作台。 ｜ 准备 **Node.js 22.19 或更高版本**和 npm。第一次可以直接使用本机 Runner，选择容器隔离时再安装 Docker。；README 佐证：一条消息从 Web、桌面端或 IM 进入 Node.js 主服务。主服务验证身份，找到对应的工作区和会话，再由队列把任务交给 Host 或 Docker Runner。Pi Agent 只获得这个 Dot 已启用的能力，执行进度和结果沿会话回到工作台。 ｜ 准备 **Node.js 22.19 或更高版本**和 npm。第一次可以直接使用本机 Runner，选择容器隔离时再安装 Docker。（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

<a id="grp-flow"></a>
## 工作流、低代码与自托管平台（57 项）

> 把 Agent 装进业务流程的一层：可视化工作流编排、低代码 Agent 平台与可自托管的应用底座。对应《能力索引》**能力编号 F2 工作流自动化引擎、F3 低代码 Agent 平台、B12 托管工具集成平台**。**选型要点**：确定性流程用工作流（n8n / Node-RED / Kestra / Windmill）；要快速给业务方交付界面用低代码（Dify / Langflow / Coze Studio）；部署与运维底座另选（Coolify / 1Panel）。

### 1. n8n

- **仓库**：https://github.com/n8n-io/n8n ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 212.1k（较 11-20 +1208）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：B12 F2 ｜ **归属**：F · 应用形态能力
- **项目详情**：Fair-code workflow automation platform with native AI capabilities. Combine visual building with custom code, self-host or cloud, 400+ integrations.
- **核心能力特点**：能力拆解：F2/B12｜吸收路径：🅱
- **开发环境**：Node.js + npm/pnpm（npm 包 n8n-monorepo） ｜ **版本要求**：Node.js >=24.0.0（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：Linux、Windows、命令行工具、服务端、MCP 服务端、可自托管、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`@biomejs/biome`、`@dotenvx/dotenvx`、`@n8n/eslint-config`、`@n8n/module-cli`、`@stryker-mutator/core`、`@stryker-mutator/vitest-runner`、`@types/node`、`@types/supertest`、`cross-env`、`eslint`、`ai`、`ms`（✅实测（npm dependencies） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 n8n、postgres、postgres-data）；README 佐证：n8n – The Platform for AI Agents and Workflow Automation ｜ **AI-Native Automation Platform**: Build and operationalize AI workflows and multi-step agents using your own data, models, and tools；npm 包 n8n 2.49.8；README 佐证：n8n – The Platform for AI Agents and Workflow Automation ｜ **AI-Native Automation Platform**: Build and operationalize AI workflows and multi-step agents using your own data, models, and tools（✅README + ✅实测（npm） + ✅实测（仓库 compose 文件））

### 2. Dify

- **仓库**：https://github.com/langgenius/dify ｜ **许可**：附条件许可 ｜ **星标**：⭐ 161.9k（较 11-20 +407）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：专项来源 RAG
- **能力点**：D8 F3 ｜ **归属**：F · 应用形态能力
- **项目详情**：自托管 LLMOps/App 平台：可视化工作流、RAG 知识库（分段/元数据/多路径检索+重排）、Agent、插件市场、可观测、API
- **核心能力特点**：平台化最完整、社区与插件生态最大；知识库深度依赖你带的解析层，重表格/扫描件建议外接 §OCR 文档栈；许可条款要逐条比对业务模式；能力拆解：F3/D8 DSL+供应商抽象｜吸收路径：🅱🇨🇳
- **开发环境**：Node.js + npm/pnpm（npm 包 dify） ｜ **版本要求**：Node.js ^24.22.3（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：Linux、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`@dify/tooling`、`@iconify-json/heroicons`、`@iconify-json/logos`、`@iconify-json/ri`、`@types/node`、`concurrently`、`eslint`、`knip`、`tsrs`、`typescript`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 mcr.microsoft.com/devcontainers/python:3.13-bookworm、python:3.13-slim-bookworm）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：<a href="https://insights.linuxfoundation.org/project/langgenius-dify" target="_blank"> ｜ <a href="https://insights.linuxfoundation.org/project/langgenius-dify" target="_blank">；README 佐证：<a href="https://insights.linuxfoundation.org/project/langgenius-dify" target="_blank"> ｜ <a href="https://insights.linuxfoundation.org/project/langgenius-dify" target="_blank">（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 3. langflow

- **仓库**：https://github.com/langflow-ai/langflow ｜ **许可**：MIT ｜ **星标**：⭐ 156.9k（较 11-20 +162）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：F3 ｜ **归属**：F · 应用形态能力
- **项目详情**：Langflow is a powerful tool for building and deploying AI-powered agents and workflows.
- **核心能力特点**：能力拆解：F3 Python原生节点｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.11–3.15（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Windows、macOS、容器化（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`@types/node`、`langflow-base`、`lfx-amazon`、`lfx-anthropic`、`lfx-azure`、`lfx-cohere`、`lfx-datastax`、`lfx-docling`、`lfx-google`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 alloy、app-db-data、backend、broker、celeryworker）；README 佐证：Available for Windows and macOS. ｜ Requires Python 3.10–3.14 and uv（https://docs.astral.sh/uv/getting-started/installation/） (recommended package manager).；PyPI 官方包 langflow 1.13.4（pip/uv 安装）；README 佐证：Available for Windows and macOS. ｜ Requires Python 3.10–3.14 and uv（https://docs.astral.sh/uv/getting-started/installation/） (recommended package manager).（✅README + ✅实测（PyPI） + ✅实测（仓库 compose 文件））

### 4. Coolify

- **仓库**：https://github.com/coollabsio/coolify ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 66.5k（较 11-20 +242）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：F3 ｜ **归属**：F · 应用形态能力
- **项目详情**：An open-source, self-hostable PaaS alternative to Vercel, Heroku & Netlify that lets you easily deploy static sites, databases, full-stack applications and 360+ one-click services on your own servers.
- **核心能力特点**：能力拆解：F3 开源PaaS（自托管AI应用）｜吸收路径：🅱
- **开发环境**：（仓库无语言元数据，以官方仓库声明为准） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Linux、容器化(Docker)、可自托管、服务端、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`@laravel/passkeys@^0.4.1`、`@tailwindcss/forms@0.5.11`、`@tailwindcss/typography@0.5.20`、`@tanstack/virtual-core@3.19.13`、`@xterm/addon-fit@0.11.0`、`@xterm/xterm@6.0.0`、`cobe@2.0.1`、`playwright@1.65.1`、`tw-animate-css@1.4.0`、`@sveltejs/vite-plugin-svelte`、`@xterm/addon-fit`、`@xterm/xterm`（✅实测（仓库 package.json dependencies） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 backups_data、coolify、coolify-db、coolify-helper、coolify-redis）；README 佐证：Coolify is an open-source, self-hostable platform for deploying **any application, database, or service** on your own servers. It is an alternative to Heroku, Netlify, and Vercel. ｜ <td align="left" colspan="2"><b>Server metrics: real-time CPU and memory monitoring</b></td>；README 佐证：Coolify is an open-source, self-hostable platform for deploying **any application, database, or service** on your own servers. It is an alternative to Heroku, Netlify, and Vercel. ｜ <td align="left" colspan="2"><b>Server metrics: real-time CPU and memory monitoring</b></td>（✅README + ✅实测（仓库 compose 文件））

### 5. nocodb

- **仓库**：https://github.com/nocodb/nocodb ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 65.7k
- **最近更新**：2026-12-17（2 天前，活跃）
- **状态**：活跃
- **能力点**：B1 F3 ｜ **归属**：F · 应用形态能力
- **项目详情**：🔥 🔥 🔥 A Free & Self-hostable Airtable Alternative
- **核心能力特点**：能力拆解：F3 低代码 Agent 平台：无代码数据库平台：在表格之上叠加内部应用与自动化流程，用自然语言让内置 AI 生成表结构与看板，并自带 MCP 服务端。 / B1 MCP 服务端开发｜吸收路径：🅰
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 6. twenty

- **仓库**：https://github.com/twentyhq/twenty ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 62.4k
- **最近更新**：2026-12-17（2 天前，活跃）
- **状态**：活跃
- **能力点**：F3 F12 ｜ **归属**：F · 应用形态能力
- **项目详情**：The open alternative to Salesforce, designed for AI.
- **核心能力特点**：能力拆解：F3 低代码 Agent 平台：可编程 CRM：以对象、视图、工作流与代理为积木，用代码定义并版本化管理，配命令行工具和面向编码代理的技能包。 / F12 技能包/插件生态｜吸收路径：🅰
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：浏览器/Web（✅实测（GitHub topics））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 7. pathway

- **仓库**：https://github.com/pathwaycom/pathway ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 61.9k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：D8 F2 ｜ **归属**：F · 应用形态能力
- **项目详情**：Python ETL framework for stream processing, real-time analytics, LLM pipelines, and RAG.
- **核心能力特点**：能力拆解：F2 工作流自动化引擎：Python 流处理 ETL 框架：底层 Rust 引擎基于 Differential Dataflow 做增量计算，批与流共用同一份代码，可处理乱序与迟到数据并支持持久化后重启；内置 LLM 封装、解析器、嵌入与切分等组件，附 Private RAG、Adaptive RAG、多模态 RAG 模板。 / D8 知识库平台｜吸收路径：🅰
- **开发环境**：cargo（crates.io 包 None） ｜ **版本要求**：Rust ≥1.100.1（MSRV）（✅实测（仓库 Cargo.toml））
- **运行环境 · 系统平台**：Linux、macOS、容器化、Kubernetes（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`assert_matches`、`eyre`、`mockall`、`apache-avro`、`arc-swap`、`arcstr`、`async-nats`、`async-trait`、`aws-config`、`aws-credential-types`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：All the pipeline is kept in memory and can be easily deployed with **Docker and Kubernetes**. ｜ pip install -U pathway；README 佐证：All the pipeline is kept in memory and can be easily deployed with **Docker and Kubernetes**. ｜ pip install -U pathway（✅README）

### 8. cal.diy

- **仓库**：https://github.com/calcom/cal.diy ｜ **许可**：MIT ｜ **星标**：⭐ 50.9k
- **最近更新**：2026-11-13（36 天前）
- **状态**：活跃
- **能力点**：F2 ｜ **归属**：F · 应用形态能力
- **项目详情**：Scheduling infrastructure for absolutely everyone.
- **核心能力特点**：能力拆解：F2 工作流自动化引擎：自托管预约调度平台：Cal.com 的社区开源分支，剥离企业版功能，按 MIT 许可自行部署，可用于个人日程预约与排期参考。｜吸收路径：🔖选型参考
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 9. jeecgboot/JeecgBoot

- **仓库**：https://github.com/jeecgboot/JeecgBoot ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 48.6k
- **最近更新**：2026-11-11（38 天前）
- **状态**：专项来源 RAG
- **能力点**：D8 F3 ｜ **归属**：F · 应用形态能力
- **项目详情**：低代码平台含 AI 知识库、权限、多租户、工作流、大屏
- **核心能力特点**：政企"业务系统 + AI 知识库"打包路线；知识库非深检索引擎，需外接；能力拆解：F3/D8 低代码平台含 AI 知识库、权限、多租户、工作流、大屏｜吸收路径：🅱
- **开发环境**：Maven / Gradle（JDK） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：命令行工具、Windows、macOS、Linux、iOS、容器化、Kubernetes（✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`org.springframework.boot:spring-boot-starter-test`、`org.junit.platform:junit-platform-launcher`、`org.projectlombok:lombok`、`com.alibaba:fastjson`、`org.pegdown:pegdown`、`org.commonmark:commonmark`、`org.springframework.cloud:spring-cloud-dependencies`、`com.alibaba.cloud:spring-cloud-alibaba-dependencies`、`org.jeecgframework.boot3:jeecg-system-biz`、`org.jeecgframework.boot3:jeecg-boot-common`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 jeecg-boot、jeecg-boot-demo、jeecg-boot-gateway、jeecg-boot-mysql、jeecg-boot-nacos）；README 佐证：操作系统：国产麒麟、银河麒麟等国产系统几乎都是基于 Linux 内核，因此它们具有良好的兼容性。 ｜ 需要预先安装 Docker、docker-compose、Maven、pnpm：；README 佐证：操作系统：国产麒麟、银河麒麟等国产系统几乎都是基于 Linux 内核，因此它们具有良好的兼容性。 ｜ 需要预先安装 Docker、docker-compose、Maven、pnpm：（✅README + ✅实测（仓库 compose 文件））

### 10. Airflow

- **仓库**：https://github.com/apache/airflow ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 47.7k
- **最近更新**：2026-11-28（21 天前，活跃）
- **状态**：活跃
- **能力点**：F2 ｜ **归属**：F · 应用形态能力
- **项目详情**：Apache Airflow - A platform to programmatically author, schedule, and monitor workflows
- **核心能力特点**：能力拆解：F2 工作流自动化引擎：以代码编排工作流的事实标准（调度 + DAG）｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包），构建后端 hatchling ｜ **版本要求**：>=3.11,!=3.15；依赖约束 apache-airflow==3.4.0（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、Windows、macOS、容器化、Kubernetes（✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`readme`、`license-files`、`authors`、`maintainers`、`keywords`、`classifiers`、`packages`、`apache-airflow-task-sdk`、`apache-airflow-core`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 airflow-apiserver、airflow-cli、airflow-dag-processor、airflow-init、airflow-scheduler）；README 佐证：Apache Airflow（https://airflow.apache.org/docs/apache-airflow/stable/） (or simply Airflow) is a platform to programmatically author, schedule, and monitor workflows. ｜ Support for Python and Kubernetes versions（#support-for-python-and-kubernetes-versions）；README 佐证：Apache Airflow（https://airflow.apache.org/docs/apache-airflow/stable/） (or simply Airflow) is a platform to programmatically author, schedule, and monitor workflows. ｜ Support for Python and Kubernetes versions（#support-for-python-and-kubernetes-versions）（✅README + ✅实测（仓库 compose 文件））

### 11. postiz-app

- **仓库**：https://github.com/gitroomhq/postiz-app ｜ **许可**：AGPL-3.0 ｜ **星标**：⭐ 43.7k
- **最近更新**：2026-12-11（8 天前，活跃）
- **状态**：活跃
- **能力点**：F2 ｜ **归属**：F · 应用形态能力
- **项目详情**：📨 The ultimate agentic social media scheduling tool 🤖
- **核心能力特点**：能力拆解：F2 工作流自动化引擎：开源社媒排程平台：多渠道发布、日历、分析、团队协作与 AI 辅助创作，提供 API/MCP 供 Agent 驱动，可 Docker 自托管（AGPL），自托管与云版功能一致、不锁功能。｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：命令行工具（✅实测（GitHub topics））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 12. ToolJet

- **仓库**：https://github.com/ToolJet/ToolJet ｜ **许可**：AGPL-3.0 ｜ **星标**：⭐ 41.4k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：B1 F3 ｜ **归属**：F · 应用形态能力
- **项目详情**：Open-source foundation of ToolJet AI - the enterprise app generation platform for internal tools, dashboards, business applications, workflows and AI agents. Build visually, from a prompt, or from Claude Code, Codex and Cursor over MCP 🚀
- **核心能力特点**：能力拆解：F3 低代码 Agent 平台：开源内部工具低代码平台：80+ 可视化组件、90+ 数据源、内置数据库与多人协作编辑；提供 MCP 服务端让 Claude Code/Codex/Cursor 按平台组件契约生成和修改应用，附 AI 查询生成与调试。 / B1 MCP 服务端开发｜吸收路径：🅱
- **开发环境**：浏览器 + 静态托管 ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Linux、容器化(Docker)、Kubernetes、可自托管、浏览器/Web、容器化（✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：ToolJet is an open-source platform for building internal tools: admin panels, dashboards, and operational apps that run on your existing databases, APIs, and SaaS systems. ｜ docker run \；README 佐证：ToolJet is an open-source platform for building internal tools: admin panels, dashboards, and operational apps that run on your existing databases, APIs, and SaaS systems. ｜ platform linux/amd64 \（✅README）

### 13. appsmith

- **仓库**：https://github.com/appsmithorg/appsmith ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 41.4k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：B12 F3 ｜ **归属**：F · 应用形态能力
- **项目详情**：Platform to build admin panels, internal tools, and dashboards. Integrates with 25+ databases and any API.
- **核心能力特点**：能力拆解：F3 低代码 Agent 平台：低代码内部工具平台：拖拽搭建管理面板与仪表盘，连接多种数据库与任意接口，另提供面向企业私有数据的代理式 AI 平台。 / B12 托管工具集成平台（SaaS 工具即插即用）｜吸收路径：🅰
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：桌面端（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 14. 1Panel

- **仓库**：https://github.com/1Panel-dev/1Panel ｜ **许可**：GPL-3.0 ｜ **星标**：⭐ 37.5k（较 11-20 +56）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：F3 ｜ **归属**：F · 应用形态能力
- **项目详情**：🔥 1Panel is a modern, open-source Linux server management panel and a lightweight AI management platform. 1Panel 是专门为 AI 服务器打造的管理面板。
- **核心能力特点**：能力拆解：F3 运维面板+AI应用商店｜吸收路径：🅱🇨🇳
- **开发环境**：go modules ｜ **版本要求**：Go ≥1.27.3（✅实测（仓库 go.mod go 指令））
- **运行环境 · 系统平台**：Linux、容器化(Docker)、浏览器/Web、容器化（✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`github.com/beevik/etree`、`github.com/coreos/go-oidc/v3`、`github.com/creack/pty`、`github.com/crewjam/saml`、`github.com/distribution/reference`、`github.com/fsnotify/fsnotify`、`github.com/gin-contrib/gzip`、`github.com/gin-gonic/gin`、`github.com/glebarez/sqlite`、`github.com/go-gormigrate/gormigrate/v2`、`github.com/go-jose/go-jose/v4`、`github.com/go-ldap/ldap/v3`（✅实测（仓库 go.mod） + ✅实测（仓库 package.json dependencies））
- **运行环境 · 部署要求**：Docker Compose 编排（含 1panel-network、mcp-server）；README 佐证：**Efficient Visual Operations**: Easily manage Linux servers through a web-based GUI, streamlining tasks such as host monitoring, file management, database management, and container management. ｜ Prepare your Linux server and run the following script:；README 佐证：**Efficient Visual Operations**: Easily manage Linux servers through a web-based GUI, streamlining tasks such as host monitoring, file management, database management, and container management. ｜ Prepare your Linux server and run the following script:（✅README + ✅实测（仓库 compose 文件））

### 15. Jobs_Applier_AI_Agent

- **仓库**：https://github.com/feder-cr/Jobs_Applier_AI_Agent ｜ **许可**：MIT ｜ **星标**：⭐ 32.8k
- **最近更新**：2026-12-10（9 天前，活跃）
- **状态**：活跃
- **能力点**：B3 F2 ｜ **归属**：F · 应用形态能力
- **项目详情**：AIHawk: AI job application bot, automated job search, job hunting, auto-apply to resume-matching jobs while you sleep.
- **核心能力特点**：能力拆解：F2 工作流自动化引擎：AI 求职投递机器人：简历生成检索条件、38 个公开职位源自动打分、人工挑选后浏览器自动填公司表单投递并截图留痕，本机运行，经 OrcaRouter Key 付模型调用费。 / B3 浏览器自动化｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包），构建后端 hatchling ｜ **版本要求**：>=3.11（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、Windows、macOS、浏览器/Web（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`keywords`、`classifiers`、`license-files`、`dynamic`、`click`、`cryptography`、`duckdb`、`invisible-playwright-mcp`、`mcp`、`openai`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：Windows, in PowerShell: ｜ Linux, and macOS (on a Mac AIHawk finds and scores the jobs, but cannot send applications yet: its browser has no Mac version):；README 佐证：Windows, in PowerShell: ｜ Linux, and macOS (on a Mac AIHawk finds and scores the jobs, but cannot send applications yet: its browser has no Mac version):（✅README）

### 16. Kestra

- **仓库**：https://github.com/kestra-io/kestra ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 30.4k
- **最近更新**：2026-11-27（22 天前，活跃）
- **状态**：活跃
- **能力点**：F2 ｜ **归属**：F · 应用形态能力
- **项目详情**：Orchestrate everything, everywhere. The open-source control plane for workflows across data, infrastructure, business processes and AI agents. Declarative YAML, event-driven, any language, Git-version
- **核心能力特点**：能力拆解：F2 声明式事件编排与数据流水线（YAML）｜吸收路径：🅱
- **开发环境**：Maven / Gradle（JDK） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Linux、Windows、容器化、Kubernetes（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`org.projectlombok:lombok`、`org.slf4j:slf4j-api`、`ch.qos.logback:logback-classic`、`org.codehaus.janino:janino`、`org.apache.logging.log4j:log4j-to-slf4j`、`org.slf4j:jul-to-slf4j`、`org.slf4j:jcl-over-slf4j`、`org.fusesource.jansi:jansi`、`io.opentelemetry:opentelemetry-exporter-otlp`、`com.fasterxml.jackson.core:jackson-core`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 ${BASE_IMAGE}、eclipse-temurin:${JRE_VERSION}-jre-noble）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：Open-source orchestration platform for data, AI, and infrastructure workflows ｜ docker run --pull=always --rm -it -p 8080:8080 --user=root \；README 佐证：Open-source orchestration platform for data, AI, and infrastructure workflows ｜ docker run --pull=always --rm -it -p 8080:8080 --user=root \（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 17. Sim

- **仓库**：https://github.com/simstudioai/sim ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 30.2k（较 11-20 +42）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：F3 ｜ **归属**：F · 应用形态能力
- **项目详情**：Sim is the collaborative workspace to build, deploy, and monitor AI agents and workflows. Used by 100,000+ builders.
- **核心能力特点**：能力拆解：F3 开源 Agent 工作流平台（新星）｜吸收路径：🅱
- **开发环境**：Node.js + npm/pnpm（npm 包 `sim`） ｜ **版本要求**：Node.js ^22.18.0 || >=24.11.0（✅实测（npm engines.node））
- **运行环境 · 系统平台**：macOS、Linux、容器化、Kubernetes（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`@babel/parser`、`@biomejs/biome`、`@mdx-js/mdx`、`@octokit/rest`、`@sim/utils`、`@types/mdast`、`@types/opentype.js`、`@typescript/native`、`@typescript/typescript6`、`@vercel/og`、`diff`、`chalk`（✅实测（npm dependencies） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：Desktop: macOS（https://sim.ai/api/desktop/update/download） ｜ macOS 12+, Apple Silicon and Intel. See the desktop docs（https://docs.sim.ai/desktop） to point it at a self-hosted deployment.；npm 包 sim 2.3.1；需配置 API Key/环境变量；README 佐证：Desktop: macOS（https://sim.ai/api/desktop/update/download） ｜ macOS 12+, Apple Silicon and Intel. See the desktop docs（https://docs.sim.ai/desktop） to point it at a self-hosted deployment.（✅README + ✅实测（npm） + 📘文档）

### 18. budibase

- **仓库**：https://github.com/Budibase/budibase ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 28.5k
- **最近更新**：2026-12-11（8 天前，活跃）
- **状态**：活跃
- **能力点**：F3 ｜ **归属**：F · 应用形态能力
- **项目详情**：AI agents, automations and apps that run your operations. Model agnostic.
- **核心能力特点**：能力拆解：F3 低代码 Agent 平台：开源业务运营平台：低代码构建内部应用、自动化工作流与 AI Agent，Agent 可跨系统创建记录、路由审批、更新应用、通知团队；支持 Docker/Kubernetes 自托管、RBAC、SMTP 与分组用户管理。｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Linux、容器化、Kubernetes（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 base、node:22.23.5-slim）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：Budibase is an open-source operations platform that saves engineers 100s of hours building Agents, Apps and Automations, securely. ｜ Run your operations on one platform；需配置 API Key/环境变量；README 佐证：Budibase is an open-source operations platform that saves engineers 100s of hours building Agents, Apps and Automations, securely. ｜ Run your operations on one platform（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile） + 📘文档）

### 19. onlook

- **仓库**：https://github.com/onlook-dev/onlook ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 27.9k（较 11-20 +676）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：F3 ｜ **归属**：F · 应用形态能力
- **项目详情**：The Developer Tool for Designers • An Open-Source AI-First Design tool • Visually build, style, and edit your code with AI • World's best, top-most agent recommended #1 Developer tool for Designers and Visual Engineers to design with Real Code.
- **核心能力特点**：能力拆解：F3 可视化编辑 React｜吸收路径：🅳
- **开发环境**：Node.js + npm/pnpm（npm 包 `@onlook/utils`） ｜ **版本要求**：Node.js ≥24（✅实测（.node-version））
- **运行环境 · 系统平台**：Linux、Windows、macOS（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`@anthropic-ai/sdk`、`@astryxdesign/cli`、`@changesets/cli`、`@playwright/test`、`@studio/events`、`@studio/fixtures`、`@studio/git-ui`、`@studio/onboarding-ui`、`@types/bun`、`@types/node`、`@babel/generator`、`@babel/parser`（✅实测（npm dependencies） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：macOS (Apple Silicon · Intel x64) → Download（https://www.onlook.com/install） ｜ Windows (x64) → Download（https://www.onlook.com/install）；npm 包 @onlook/utils 0.0.10；README 佐证：macOS (Apple Silicon · Intel x64) → Download（https://www.onlook.com/install） ｜ Windows (x64) → Download（https://www.onlook.com/install）（✅README + ✅实测（npm））

### 20. nocobase

- **仓库**：https://github.com/nocobase/nocobase ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 25.3k
- **最近更新**：2026-12-13（6 天前，活跃）
- **状态**：活跃
- **能力点**：F3 F12 ｜ **归属**：F · 应用形态能力
- **项目详情**：NocoBase is the open-source platform for building, running, and evolving business systems with AI. Agents write the code and do the work, NocoBase provides the foundation and governance, and people make the decisions.
- **核心能力特点**：能力拆解：F3 低代码 Agent 平台：面向 AI 开发的业务系统底座：30+ 预置模块（权限、认证、工作流、审批、文件存储）让编码 Agent 只写业务逻辑；随升级同步的 AGENTS.md 架构规则与版本化开发技能约束生成代码，附业务 Agent 编排与知识库。 / F12 技能包/插件生态｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Linux、Windows（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：PostgreSQL、MySQL、SQLite（📘文档）
- **运行环境 · 部署要求**：README 佐证：Looking for the NocoBase 2 no-code platform? See the 2.0 branch（https://github.com/nocobase/nocobase/tree/2.0） and nocode.nocobase.com（https://nocode.nocobase.com/）. ｜ Your business source code stays in your own Git repository, and released apps run independently with no platform lock-in.；需配置 API Key/环境变量；README 佐证：Looking for the NocoBase 2 no-code platform? See the 2.0 branch（https://github.com/nocobase/nocobase/tree/2.0） and nocode.nocobase.com（https://nocode.nocobase.com/）. ｜ Your business source code stays in your own Git repository, and released apps run independently with no platform lock-in.（✅README + 📘文档）

### 21. prefect

- **仓库**：https://github.com/PrefectHQ/prefect ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 24.3k
- **最近更新**：2026-12-17（2 天前，活跃）
- **状态**：活跃
- **能力点**：A12 F2 ｜ **归属**：F · 应用形态能力
- **项目详情**：Prefect is a workflow orchestration framework for building resilient data pipelines in Python.
- **核心能力特点**：能力拆解：F2 工作流自动化引擎：Python 数据流水线编排框架：用装饰器把脚本改造成可调度工作流，内置重试、缓存与事件触发，配自托管服务端与面板观测。 / A12 观测与追踪｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 22. Node-RED

- **仓库**：https://github.com/node-red/node-red ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 23.9k
- **最近更新**：2026-11-24（25 天前，活跃）
- **状态**：活跃
- **能力点**：F2 ｜ **归属**：F · 应用形态能力
- **项目详情**：Low-code programming for event-driven applications
- **核心能力特点**：能力拆解：F2 低代码流式编排（Node.js，可边缘部署）｜吸收路径：🅰
- **开发环境**：Node.js + npm/pnpm（npm 包 node-red） ｜ **版本要求**：Node.js >=22.9（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`acorn@8.19.0`、`acorn-walk@8.3.5`、`ajv@8.20.0`、`async-mutex@0.5.0`、`basic-auth@2.0.1`、`bcryptjs@3.0.3`、`body-parser@1.20.9`、`chalk@^4.1.2`、`cheerio@1.0.0-rc.10`、`clone@2.1.2`、`cors`、`nopt`（✅实测（npm dependencies） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：1. sudo npm install -g --unsafe-perm node-red；npm 包 node-red 5.0.10；README 佐证：1. sudo npm install -g --unsafe-perm node-red（✅README + ✅实测（npm））

### 23. openui

- **仓库**：https://github.com/wandb/openui ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 22.8k（较 11-20 +4）
- **最近更新**：2026-11-05（44 天前）
- **状态**：活跃
- **能力点**：F3 ｜ **归属**：F · 应用形态能力
- **项目详情**：OpenUI let's you describe UI using your imagination, then see it rendered live.
- **核心能力特点**：能力拆解：F3 组件生成｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：Node.js 20（✅实测（GitHub Actions 工作流版本矩阵））
- **运行环境 · 系统平台**：Linux、容器化（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 ghcr.io/astral-sh/uv:python3.12-bookworm-slim）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：**OpenAI** OPENAI_API_KEY ｜ **Groq** GROQ_API_KEY；需配置 API Key/环境变量；README 佐证：**OpenAI** OPENAI_API_KEY ｜ **Groq** GROQ_API_KEY（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile） + 📘文档）

### 24. dyad

- **仓库**：https://github.com/dyad-sh/dyad ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 22.6k
- **最近更新**：2026-12-10（9 天前，活跃）
- **状态**：活跃
- **能力点**：F3 ｜ **归属**：F · 应用形态能力
- **项目详情**：Local, open-source AI app builder for power users ✨ v0 / Lovable / Replit / Bolt alternative 🌟 Star if you like it!
- **核心能力特点**：能力拆解：F3 低代码 Agent 平台：本地开源 AI 应用生成器（v0/Lovable 替代）：Mac/Windows 桌面应用，自带 API Key、无锁定、无需注册，把提示转成可运行应用；src/pro 目录为 FSL 许可，其余 Apache 2.0。｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：macOS、Linux、Windows（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：🛠 **Bring your own keys**: Use your own AI API keys — no vendor lock-in. ｜ 🖥️ **Cross-platform**: Easy to run on Mac or Windows.；需配置 API Key/环境变量；README 佐证：🛠 **Bring your own keys**: Use your own AI API keys — no vendor lock-in. ｜ 🖥️ **Cross-platform**: Easy to run on Mac or Windows.（✅README + 📘文档）

### 25. Coze Studio

- **仓库**：https://github.com/coze-dev/coze-studio ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 21.8k（较 11-20 +7）
- **最近更新**：2026-07-29（143 天前）
- **状态**：活跃
- **能力点**：F3 ｜ **归属**：F · 应用形态能力
- **项目详情**：An AI agent development platform with all-in-one visual tools, simplifying agent creation, debugging, and deployment like never before. Coze your way to AI Agent creation.
- **核心能力特点**：能力拆解：F3 扣子开源版｜吸收路径：🅱🇨🇳
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：Go ≥1.21（✅实测（GitHub Actions go-version））
- **运行环境 · 系统平台**：Linux、Windows、macOS、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 golang:1.24-alpine）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：Pre-install Docker and Docker Compose, and start the Docker service. ｜ for macOS or Linux；官方容器镜像：arigaio/atlas:0.35.0-community-alpine、bitnamilegacy/elasticsearch:8.18.0、bitnamilegacy/etcd:3.5；README 佐证：Pre-install Docker and Docker Compose, and start the Docker service. ｜ for macOS or Linux（✅README + ✅实测（Dockerfile） + ✅实测（compose / 安装文档中的镜像引用） + ✅实测（仓库 Dockerfile））

### 26. bolt.diy

- **仓库**：https://github.com/stackblitz-labs/bolt.diy ｜ **许可**：未检出 ｜ **星标**：⭐ 20.1k（较 11-20 +32）
- **最近更新**：2026-11-21（28 天前，活跃）
- **状态**：活跃
- **能力点**：F3 ｜ **归属**：F · 应用形态能力
- **项目详情**：实现：WebContainer 浏览器内全栈生成运行+任意模型
- **核心能力特点**：能力拆解：F3 浏览器内全栈生成｜吸收路径：🅱
- **开发环境**：Node.js + npm/pnpm（npm 包 bolt） ｜ **版本要求**：Node.js >=22.12.0（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：Linux、Windows、macOS、浏览器/Web、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`@ai-sdk/amazon-bedrock@5.0.145`、`@ai-sdk/anthropic@4.0.106`、`@ai-sdk/cerebras@3.0.94`、`@ai-sdk/cohere@4.0.85`、`@ai-sdk/deepseek@3.0.88`、`@ai-sdk/fireworks@3.0.97`、`@ai-sdk/google@4.0.122`、`@ai-sdk/mcp@2.0.101`、`@ai-sdk/mistral@4.0.88`、`@ai-sdk/openai@4.0.121`、`@ai-sdk/amazon-bedrock`、`@ai-sdk/anthropic`（✅实测（npm dependencies） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 app-dev、app-prebuild、app-prod）；README 佐证：Configuring API Keys and Providers（#configuring-api-keys-and-providers） ｜ **pnpm** >= 9.15.9 (npm install -g pnpm)；npm 包 @digitalsupsystems/alphaweb-super-developer 0.4.2；需源码构建；浏览器端使用；README 佐证：Configuring API Keys and Providers（#configuring-api-keys-and-providers） ｜ **pnpm** >= 9.15.9 (npm install -g pnpm)（✅README + ✅实测（npm） + ✅实测（仓库 compose 文件） + 📘文档）

### 27. taipy

- **仓库**：https://github.com/Avaiga/taipy ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 19.5k
- **最近更新**：2026-08-10（131 天前）
- **状态**：活跃
- **能力点**：F2 F3 ｜ **归属**：F · 应用形态能力
- **项目详情**：Turns Data and AI algorithms into production-ready web applications in no time.
- **核心能力特点**：能力拆解：F2 工作流自动化引擎：数据应用框架：用纯 Python 把数据与算法包成可投产的网页应用，含场景对比、定时任务、权限与部署脚本。 / F3 低代码 Agent 平台｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.9,<3.13（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`license`、`authors`、`keywords`、`classifiers`、`dynamic`、`taipy`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：Data platform integration ｜ pip install taipy；README 佐证：Data platform integration ｜ pip install taipy（✅README）

### 28. Windmill

- **仓库**：https://github.com/windmill-labs/windmill ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 18.7k
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：F2 ｜ **归属**：F · 应用形态能力
- **项目详情**：Code-first platform for workflows, apps and AI agents, on the fastest self-hostable orchestrator (benchmarked against Airflow, Prefect and Temporal). Business teams build with AI, engineers control wh
- **核心能力特点**：能力拆解：F2 代码优先的工作流/应用平台（TypeScript/Python/Go 脚本）｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.11–3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Windows、Linux、CUDA/ROCm、容器化、Kubernetes（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`playwright`（✅实测（仓库 package.json dependencies））
- **运行环境 · 部署要求**：Docker Compose 编排（含 front、windmill）；README 佐证：Windmill - Code-first platform for workflows, apps and AI agents ｜ Docker compose（#docker-compose）；官方容器镜像：mcr.microsoft.com/vscode/devcontainers/typescript-node:16；PyPI 官方包 windmill 1.6（pip/uv 安装）；README 佐证：Windmill - Code-first platform for workflows, apps and AI agents ｜ Docker compose（#docker-compose）（✅README + ✅实测（PyPI） + ✅实测（compose / 安装文档中的镜像引用） + ✅实测（仓库 compose 文件））

### 29. Trigger.dev

- **仓库**：https://github.com/triggerdotdev/trigger.dev ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 16.8k
- **最近更新**：2026-11-27（22 天前，活跃）
- **状态**：活跃
- **能力点**：F2 ｜ **归属**：F · 应用形态能力
- **项目详情**：Trigger.dev – build and deploy durable AI agents and workflows
- **核心能力特点**：能力拆解：F2 工作流自动化引擎：构建并部署持久化 Agent 与工作流｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：Node.js 24.22.1（✅实测（GitHub Actions 工作流版本矩阵））
- **运行环境 · 系统平台**：Linux、容器化、Kubernetes（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`@changesets/cli@3.0.3`、`@remix-run/changelog-github@^0.0.5`、`agentcrumbs@^0.5.0`、`tsrs`、`@playwright/test`、`@trigger.dev/database`、`@types/node`、`@types/react`、`@vitest/coverage-v8`、`knip`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：Trigger.dev is the open-source platform for building AI workflows in TypeScript. Long-running tasks with retries, queues, LLM observability, and elastic scaling. ｜ The platform designed for building AI agents；README 佐证：Trigger.dev is the open-source platform for building AI workflows in TypeScript. Long-running tasks with retries, queues, LLM observability, and elastic scaling. ｜ The platform designed for building AI agents（✅README）

### 30. cc-haha

- **仓库**：https://github.com/NanmiCoder/cc-haha ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 15.6k
- **最近更新**：2026-11-27（22 天前，活跃）
- **状态**：活跃
- **能力点**：F3 ｜ **归属**：F · 应用形态能力
- **项目详情**：本地优先的跨平台 Claude Code / AI Agent 桌面工作台：多 Agent 协作、Git Worktree、代码 Diff、技能市场、多模型、Computer Use、桌面宠物；支持微信、飞书、钉钉及 H5 等远程访问。 | Local-first Claude Code / AI Agent desktop workspace: multi-agent teams, Git wo
- **核心能力特点**：能力拆解：F3 低代码 Agent 平台：本地优先的 Claude Code / AI Agent 桌面工作台（多 Agent 协作）｜吸收路径：🅱
- **开发环境**：cargo（crates.io 包） ｜ **版本要求**：Rust ≥1.56（edition 2021）（✅实测（仓库 Cargo.toml edition=2021））
- **运行环境 · 系统平台**：macOS、Linux、Windows、Android、浏览器/Web（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`@larksuiteoapi/node-sdk`、`@tencent-connect/qqbot-connector`、`@tencent-connect/qqbot-nodejs`、`@wecom/aibot-node-sdk`、`@whiskeysockets/baileys`、`dingtalk-stream`、`grammy`、`marked`、`proxy-agent`、`undici`、`ws`（✅实测（仓库 package.json dependencies））
- **运行环境 · 部署要求**：README 佐证：<br><sub><a href="docs/desktop/computer-use.md">Computer Use（macOS 示例）</a></sub> ｜ 1. 前往 Releases（https://github.com/NanmiCoder/cc-haha/releases） 下载 macOS / Windows / Linux 桌面端安装包。；浏览器端使用；需配置 API Key/环境变量；README 佐证：<br><sub><a href="docs/desktop/computer-use.md">Computer Use（macOS 示例）</a></sub> ｜ 1. 前往 Releases（https://github.com/NanmiCoder/cc-haha/releases） 下载 macOS / Windows / Linux 桌面端安装包。（✅README + 📘文档）

### 31. OpenBot

- **仓库**：https://github.com/CopilotKit/OpenBot ｜ **许可**：MIT ｜ **星标**：⭐ 15.6k
- **最近更新**：2026-12-13（6 天前，活跃）
- **状态**：活跃
- **能力点**：A4 F3 ｜ **归属**：F · 应用形态能力
- **项目详情**：The open, self-hostable alternative to closed AI bots. Production-ready, fully customizable, and plugs into every stack: any agent, any model, any tool.
- **核心能力特点**：能力拆解：F3 低代码 Agent 平台：自托管 AI 同事工作区（CopilotKit 出品）：任意模型、任意 Agent 经 AG-UI 接入、工具经 MCP 接入；企业治理含登录、角色、工具权限、审批卡与审计，桌面安装包与 Kubernetes 部署齐备，前端可白标。 / A4 权限与审批门控｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Windows、macOS、浏览器/Web、容器化、Kubernetes（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`anyio`、`certifi`、`colorama`、`h11`、`idna`、`iniconfig`、`packaging`、`pluggy`、`pygments`、`pytest`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 node:22.23.5-bookworm-slim@sha256:be979e5523c76fa4d5ca4ebd3099078f220aa47ec39c48ad5b5df9314debd6eb、python:3.12-slim@sha256:5b5fe805d367f8f5a359ded6ab2652b7f9a206453ee6ee789c0045ba6ec15016）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：open.bot（https://open.bot） · Docs（docs/README.md） · Deploy on Kubernetes（#deploy-on-kubernetes） · Run from source（#run-from-source） ｜ <a id="early-access-platforms"></a>；需配置 API Key/环境变量；README 佐证：open.bot（https://open.bot） · Docs（docs/README.md） · Deploy on Kubernetes（#deploy-on-kubernetes） · Run from source（#run-from-source） ｜ <a id="early-access-platforms"></a>（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile） + 📘文档）

### 32. self-hosted-ai-starter-kit

- **仓库**：https://github.com/n8n-io/self-hosted-ai-starter-kit ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 15.4k
- **最近更新**：2026-12-05（14 天前，活跃）
- **状态**：活跃
- **能力点**：F2 ｜ **归属**：F · 应用形态能力
- **项目详情**：The Self-hosted AI Starter Kit is an open-source template that quickly sets up a local AI environment. Curated by n8n, it provides essential tools for creating secure, self-hosted AI workflows.
- **核心能力特点**：能力拆解：F2 工作流自动化引擎：n8n 官方自托管 AI 入门模板：Docker Compose 一键拉起 n8n、Ollama、Qdrant、PostgreSQL，含 GPU/CPU 配置档，快速搭起本地低代码 AI 工作流环境。｜吸收路径：🅱
- **开发环境**：（仓库无语言元数据，以官方仓库声明为准） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：可自托管、Linux、容器化、CUDA/ROCm（✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：CUDA/ROCm 加速环境（📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 command、demo、env_file、environment、n8n）；README 佐证：Self-hosted AI Starter Kit** is an open-source Docker Compose template designed to swiftly initialize a comprehensive local AI and low-code development environment. ｜ platform with a curated list of compatible AI products and components to；README 佐证：Self-hosted AI Starter Kit** is an open-source Docker Compose template designed to swiftly initialize a comprehensive local AI and low-code development environment. ｜ platform with a curated list of compatible AI products and components to（✅README + ✅实测（仓库 compose 文件））

### 33. botpress

- **仓库**：https://github.com/botpress/botpress ｜ **许可**：MIT ｜ **星标**：⭐ 15.0k
- **最近更新**：2026-12-11（8 天前，活跃）
- **状态**：活跃
- **能力点**：F3 ｜ **归属**：F · 应用形态能力
- **项目详情**：The open-source hub to build & deploy GPT/LLM Agents ⚡️
- **核心能力特点**：能力拆解：F3 低代码 Agent 平台：Botpress 云平台开发仓：公共集成、CLI/SDK 开发工具与示例 bot，用 integration.definition.ts 声明集成并 bp deploy 发布到 Hub；平台本体为云端聊天机器人/助手构建服务，本仓是集成生态入口。｜吸收路径：🅰
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Linux、Windows（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：`@aws-sdk/client-dynamodb`、`@botpress/api`、`@botpress/cli`、`@botpress/client`、`@botpress/sdk`、`@bpinternal/depsynky`、`@bpinternal/readiness`、`@bpinternal/retry-cli`、`@linear/sdk`、`@types/node`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 base、node:${NODE_VERSION}-bookworm-slim）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）（✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 34. Encore

- **仓库**：https://github.com/encoredev/encore ｜ **许可**：MPL-2.0 ｜ **星标**：⭐ 12.8k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：F3 ｜ **归属**：F · 应用形态能力
- **项目详情**：Encore lets AI agents ship to production safely, at scale, in your own cloud.
- **核心能力特点**：能力拆解：F3 低代码 Agent 平台：encore：面向编码 Agent 的分布式系统开发平台，开源部分是多语言云 SDK 与命令行：在应用代码里直接声明 PostgreSQL、发布订阅、对象存储、Redis、定时任务与密钥，一条命令拉起真实本地依赖做测试或构建容器镜像；可选托管平台在你自己的 AWS 或 GCP 账号里自动开通资源并生成最小权限策略。｜吸收路径：🅰
- **开发环境**：cargo（Rust 工具链） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Linux、ROS、服务端、Windows、macOS、Kubernetes（✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`tokio-postgres`、`postgres-protocol`、`postgres-native-tls`、`postgres-rustls`、`matchit`、Redis（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 postgres）；README 佐证：<b>Encore: The agentic development platform for building distributed systems in your own cloud</b><br/><br/> ｜ **Redis** | Built-in local Redis | ElastiCache | Memorystore | |；README 佐证：<b>Encore: The agentic development platform for building distributed systems in your own cloud</b><br/><br/> ｜ **Redis** | Built-in local Redis | ElastiCache | Memorystore | |（✅README + ✅实测（仓库 compose 文件））

### 35. cloudflare-os

- **仓库**：https://github.com/cloudflare/cloudflare-os ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 12.0k
- **最近更新**：2026-12-13（6 天前，活跃）
- **状态**：活跃
- **能力点**：A4 F3 ｜ **归属**：F · 应用形态能力
- **项目详情**：Agent workspace built on Cloudflare Workers for creating documents, building apps, and running agents with your company’s context and systems.
- **核心能力特点**：能力拆解：F3 低代码 Agent 平台：面向企业的 AI 生产力环境：代理对话、受沙箱保护的内部小应用、以及统一护栏三件套打包，可整套复制改成自家版本。 / A4 权限与审批门控｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`@gadgets/api-cli`、`@gadgets/scripts`、`@types/node`、`typescript`、`vite`、`vite-plus`、`vitest`、`wrangler`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：To quickly run Cloudflare OS locally, install pnpm（https://pnpm.io/）, then do: ｜ pnpm run-local；README 佐证：To quickly run Cloudflare OS locally, install pnpm（https://pnpm.io/）, then do: ｜ To quickly run Cloudflare OS locally, install pnpm（https://pnpm.io/）, then do:（✅README）

### 36. holaOS

- **仓库**：https://github.com/holaboss-ai/holaOS ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 11.3k
- **最近更新**：2026-11-21（28 天前，活跃）
- **状态**：活跃
- **能力点**：B12 F3 ｜ **归属**：F · 应用形态能力
- **项目详情**：Open-source agentic workspace enterprises can make their own. Connect the systems you already run — 100+ integrations, MCP, chat tools, apps, browser, local files — with shared memory. Any agent (Claude Code, Codex), any model, or BYOK. Set up in clicks, not months. Local-first: your data never leaves your machines.
- **核心能力特点**：能力拆解：F3 低代码 Agent 平台：可组装的 Agent 工作区：HolaApps 把真实应用界面与 Agent 并排同屏、双向同步上下文；接入 Slack/飞书/钉钉等 IM，集成 Gmail/Notion 等 50+ 一键 OAuth 连接与任意 MCP 服务端，本地优先、数据不出机器。 / B12 托管工具集成平台（SaaS 工具即插即用）｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：macOS、Linux、Windows、Electron 桌面（✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：**Zero-setup default** — one account, every SOTA model, no API keys to manage. ｜ **No lock-in** — run Claude Code, Codex, or holaOS's own agent in the same workspace, over the same tools, files, and memory.；需配置 API Key/环境变量；README 佐证：**Zero-setup default** — one account, every SOTA model, no API keys to manage. ｜ **No lock-in** — run Claude Code, Codex, or holaOS's own agent in the same workspace, over the same tools, files, and memory.（✅README + 📘文档）

### 37. promptflow

- **仓库**：https://github.com/microsoft/promptflow ｜ **许可**：MIT ｜ **星标**：⭐ 11.3k
- **最近更新**：2026-11-22（27 天前，活跃）
- **状态**：活跃
- **能力点**：A13 F3 ｜ **归属**：F · 应用形态能力
- **项目详情**：Build high-quality LLM apps - from prototyping, testing to production deployment and monitoring.
- **核心能力特点**：能力拆解：F3 低代码 Agent 平台：LLM 应用开发工具套件：把 LLM、提示、Python 节点连成可执行 flow（flow.dag.yaml 描述 DAG），支持批量运行、数据集评估与 CI 集成、部署监控；官方宣布 2027 年退役并导向 Agent Framework。 / A13 评测 harness｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.9–3.11（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Windows（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：`promptflow`、`promptflow-tools`、`fastapi`、`uvicorn`、`aiohttp`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 fastapi-wait-service、my_network、pf-flex-async-service、pf-static-async-service、pf-static-sync-service）；README 佐证：Deploy your flow to the serving platform you choose or integrate into your app's code base easily. ｜ pip install promptflow promptflow-tools；需配置 API Key/环境变量；README 佐证：Deploy your flow to the serving platform you choose or integrate into your app's code base easily. ｜ pip install promptflow promptflow-tools（✅README + ✅实测（仓库 compose 文件） + 📘文档）

### 38. superplane

- **仓库**：https://github.com/superplanehq/superplane ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 10.4k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：F2 ｜ **归属**：F · 应用形态能力
- **项目详情**：Open Source automation engine for building your own software factory.
- **核心能力特点**：能力拆解：F2 工作流自动化引擎：自动化引擎：把编码 Agent、代码托管、CI 与评审工具编排成可复用的「软件工厂」流程，YAML 定义阶段、检查与审批点，检查失败自动回喂 Agent 重试，可自托管或用云版。｜吸收路径：🅱
- **开发环境**：go modules ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Linux、可自托管、容器化、Kubernetes（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker Compose 编排（含 app、blob-data、blobs、db、default）；README 佐证：Run the open source engine with Docker Compose on one Linux VM. ｜ Deploy SuperPlane Enterprise on Kubernetes in AWS, Azure or Google Cloud. This option requires an Enterprise license.；README 佐证：Run the open source engine with Docker Compose on one Linux VM. ｜ Deploy SuperPlane Enterprise on Kubernetes in AWS, Azure or Google Cloud. This option requires an Enterprise license.（✅README + ✅实测（仓库 compose 文件））

### 39. metaflow

- **仓库**：https://github.com/Netflix/metaflow ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 10.4k
- **最近更新**：2026-12-17（2 天前，活跃）
- **状态**：活跃
- **能力点**：A12 F2 ｜ **归属**：F · 应用形态能力
- **项目详情**：Build, Manage and Deploy AI/ML Systems
- **核心能力特点**：能力拆解：F2 工作流自动化引擎：机器学习工作流框架：统一代码、数据与算力，支持本地原型、云端横向扩展与一键部署到生产编排器，附实验追踪与版本化。 / A12 观测与追踪｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Kubernetes（✅实测（GitHub topics））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 40. AutoAgent

- **仓库**：https://github.com/HKUDS/AutoAgent ｜ **许可**：MIT ｜ **星标**：⭐ 9.8k（较 11-20 -4）
- **最近更新**：2025-10-16（429 天前，停更风险）
- **状态**：停更429天
- **能力点**：F3 ｜ **归属**：F · 应用形态能力
- **项目详情**："AutoAgent: Fully-Automated and Zero-Code LLM Agent Framework"
- **核心能力特点**：能力拆解：F3 零代码 Agent 构建｜吸收路径：🅱
- **开发环境**：pip / uv / conda（PyPI 包 `autoagent`） ｜ **版本要求**：>=3.4；依赖约束 openai>=1.52.0、litellm==1.55.0、browsergym==0.13.0（✅实测（PyPI requires_python））
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：`numpy`、`openai>=1.52.0`、`pytest`、`requests`、`tqdm`、`pre-commit`、`instructor`、`litellm==1.55.0`、`beautifulsoup4`、`browsergym==0.13.0`、`requests`、`uuid`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：<a href='#api-keys-setup'>API Keys Setup</a> ｜ pip install -e .；PyPI 官方包 autoagent 0.0.2（pip/uv 安装）；需配置 API Key/环境变量；README 佐证：<a href='#api-keys-setup'>API Keys Setup</a> ｜ pip install -e .（✅README + ✅实测（PyPI） + 📘文档）

### 41. mage-ai

- **仓库**：https://github.com/mage-ai/mage-ai ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 8.9k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：F2 ｜ **归属**：F · 应用形态能力
- **项目详情**：🧙 Build, run, and manage data pipelines for integrating and transforming data.
- **核心能力特点**：能力拆解：F2 工作流自动化引擎：模块化数据管道编排平台：notebook 式 UI 用 Python/SQL/R 分块搭建 ETL/ELT，预置数据库、API、云存储连接器，支持 cron 调度、dbt 集成、逐步执行调试与 Docker/pip 部署。｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.10–3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Windows、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker Compose 编排（含 app、app-network、app_spark、build、database）；README 佐证：When it’s time to scale, Mage Pro（https://mage.ai） — our core platform — unlocks enterprise orchestration, collaboration, and AI-powered workflows. ｜ Set up quickly with Docker, pip, or conda — no cloud account required；README 佐证：When it’s time to scale, Mage Pro（https://mage.ai） — our core platform — unlocks enterprise orchestration, collaboration, and AI-powered workflows. ｜ Set up quickly with Docker, pip, or conda — no cloud account required（✅README + ✅实测（仓库 compose 文件））

### 42. flowgram.ai

- **仓库**：https://github.com/bytedance/flowgram.ai ｜ **许可**：MIT ｜ **星标**：⭐ 8.6k
- **最近更新**：2026-11-16（33 天前）
- **状态**：活跃
- **能力点**：F2 F3 ｜ **归属**：F · 应用形态能力
- **项目详情**：FlowGram is an extensible workflow development framework with built-in canvas, form, variable, and materials that helps developers build AI workflow platforms faster and simpler.
- **核心能力特点**：能力拆解：F2 工作流自动化引擎：工作流平台开发框架：内置画布、节点配置表单、变量作用域链与现成节点物料，可直接拼出自家的可视化编排产品。 / F3 低代码 Agent 平台｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Windows、macOS（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 debian:bookworm-slim、rust:1-bookworm）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：Our goal is to help developers build AI workflow platforms **faster** and **simpler**. ｜ FlowGram Desktop is a native Agent workspace for macOS and Windows. Build, run, debug, and reuse workflows through conversation and a visual canvas.；README 佐证：Our goal is to help developers build AI workflow platforms **faster** and **simpler**. ｜ FlowGram Desktop is a native Agent workspace for macOS and Windows. Build, run, debug, and reuse workflows through conversation and a visual canvas.（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 43. hatchet

- **仓库**：https://github.com/hatchet-dev/hatchet ｜ **许可**：MIT ｜ **星标**：⭐ 8.4k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：A5 F2 ｜ **归属**：F · 应用形态能力
- **项目详情**：🪓 An orchestration engine for background tasks, AI agents, and durable workflows
- **核心能力特点**：能力拆解：F2 工作流自动化引擎：任务编排引擎：为后台任务、代理与长流程提供队列、重试、持久化与可观测性，支持多种语言 SDK 与自托管部署。 / A5 检查点与回滚｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.11–3.14（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：macOS、Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker Compose 编排（含 grafana、hatchet-admin、hatchet-api、hatchet-engine、hatchet-migrate）；README 佐证：<summary>Hatchet vs Durable Execution Platforms (Temporal, DBOS)</summary> ｜ <summary>Hatchet vs DAG-based platforms (Airflow, Prefect, Dagster)</summary>；README 佐证：<summary>Hatchet vs Durable Execution Platforms (Temporal, DBOS)</summary> ｜ <summary>Hatchet vs DAG-based platforms (Airflow, Prefect, Dagster)</summary>（✅README + ✅实测（仓库 compose 文件））

### 44. flyte

- **仓库**：https://github.com/flyteorg/flyte ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 7.8k
- **最近更新**：2026-12-11（8 天前，活跃）
- **状态**：活跃
- **能力点**：F2 ｜ **归属**：F · 应用形态能力
- **项目详情**：Type-safe, distributed orchestration of agents, ML pipelines, and real-time inference on your k8s — in pure Python with async/await, also other languages (rust, go and ts)
- **核心能力特点**：能力拆解：F2 工作流自动化引擎：Kubernetes 上的分布式编排引擎：纯 Python async/await 定义类型安全任务工作流，可编排 ML 管道、模型服务（FastAPI App 环境）与 Agent，Helm 自部署开源后端，TUI 本地开发体验。｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Kubernetes、CUDA/ROCm（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 ${BASE_IMAGE}、debian:bookworm-slim）；镜像含 CUDA 运行时；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：uv pip install flyte ｜ uv pip install flyte[tui]；README 佐证：uv pip install flyte ｜ uv pip install flyte[tui]（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 45. dataease/SQLBot

- **仓库**：https://github.com/dataease/SQLBot ｜ **许可**：附条件许可 ｜ **星标**：⭐ 7.2k
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：专项来源 RAG
- **能力点**：D8 F3 ｜ **归属**：F · 应用形态能力
- **项目详情**：基于 LLM + RAG 的智能问数（Text-to-SQL 知识库化）
- **核心能力特点**："数据资产"也能当知识库；BI 场景补充件；能力拆解：F3/D8 基于 LLM + RAG 的智能问数（Text-to-SQL 知识库化）｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.11（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、容器化（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`fastapi[standard]<0.116.0,>`、`python-multipart<1.0.0,>`、`argon2-cffi>`、`passlib[bcrypt]<2.0.0,>`、`tenacity<9.0.0,>`、`alembic<2.0.0,>`、`httpx<1.0.0,>`、`psycopg[binary]<4.0.0,>`、`sqlmodel<1.0.0,>`、`bcrypt`、`pydantic-settings<3.0.0,>`、`sentry-sdk[fastapi]<2.0.0,>`（✅实测（仓库 package.json dependencies） + ✅实测（仓库 pyproject.toml））
- **运行环境 · 部署要求**：Docker Compose 编排（含 sqlbot、sqlbot-network）；README 佐证：准备一台 Linux 服务器，安装好 Docker（https://docs.docker.com/get-docker/），执行以下一键安装脚本： ｜ docker run -d \；README 佐证：准备一台 Linux 服务器，安装好 Docker（https://docs.docker.com/get-docker/），执行以下一键安装脚本： ｜ docker run -d \（✅README + ✅实测（仓库 compose 文件））

### 46. baserow

- **仓库**：https://github.com/baserow/baserow ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 6.5k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：B1 F3 ｜ **归属**：F · 应用形态能力
- **项目详情**：Build databases, automations, apps & agents with AI — no code. Open source platform available on cloud and self-hosted. GDPR, HIPAA, SOC 2 compliant. Best Airtable alternative.
- **核心能力特点**：能力拆解：F3 低代码 Agent 平台：无代码数据平台：在共享数据库上叠加 AI 代理、自动化、应用与仪表盘，可自托管，并通过 OAuth 接入自带 MCP 服务端。 / B1 MCP 服务端开发｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 47. n8n-free-templates

- **仓库**：https://github.com/wassupjay/n8n-free-templates ｜ **许可**：未检出 ｜ **星标**：⭐ 6.3k
- **最近更新**：2025-08-01（505 天前，停更风险）
- **状态**：停更505天
- **能力点**：B12 F2 ｜ **归属**：F · 应用形态能力
- **项目详情**：A curated set of 200+ plug-and-play n8n workflows that fuse classic automation with today’s AI stack—vector DBs, embeddings, and LLMs. Import any JSON, add your creds, hit Activate, and you’re live. Built to demo, prototype, or drop straight into production.
- **核心能力特点**：能力拆解：F2 工作流自动化引擎：两百余个可直接导入的工作流模板：每个带上文档、护栏与错误告警，覆盖向量库、嵌入与模型调用，可作自动化与检索管线的选型起点。 / B12 托管工具集成平台（SaaS 工具即插即用）（⚠️ 2025-08 后停更）｜吸收路径：🔖选型参考
- **开发环境**：（仓库无语言元数据，以官方仓库声明为准） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：**Memory** | Zep Memory • Window Buffer |；README 佐证：**Memory** | Zep Memory • Window Buffer |（✅README）

### 48. inngest

- **仓库**：https://github.com/inngest/inngest ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 6.1k
- **最近更新**：2026-12-17（2 天前，活跃）
- **状态**：活跃
- **能力点**：A5 F2 ｜ **归属**：F · 应用形态能力
- **项目详情**：The leading workflow orchestration platform. Run stateful step functions and AI workflows on serverless, servers, or the edge.
- **核心能力特点**：能力拆解：F2 工作流自动化引擎：持久化工作流引擎：以触发器、流控与步骤组合成可运行数月并在失败后恢复的函数，替代队列、状态管理与调度，可部署在自有基础设施。 / A5 检查点与回滚｜吸收路径：🅱
- **开发环境**：go modules ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：命令行工具、服务端（✅实测（GitHub topics））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 49. ageerle/ruoyi-ai

- **仓库**：https://github.com/ageerle/ruoyi-ai ｜ **许可**：MIT ｜ **星标**：⭐ 5.8k
- **最近更新**：2026-11-19（30 天前，活跃）
- **状态**：专项来源 RAG
- **能力点**：D8 F3 ｜ **归属**：F · 应用形态能力
- **项目详情**：若依系企业 Agent 框架：多供应商 LLM 管理、知识库、权限
- **核心能力特点**：已有 RuoYi 后台的组织内接入成本最低；能力拆解：F3/D8 若依系企业 Agent 框架：多供应商 LLM 管理、知识库、权限｜吸收路径：🅱
- **开发环境**：Maven / Gradle（JDK） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Linux、Windows、macOS、容器化（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`org.springframework.boot:spring-boot-dependencies`、`io.grpc:grpc-bom`、`cn.hutool:hutool-bom`、`org.ruoyi:ruoyi-common-bom`、`org.springdoc:springdoc-openapi-starter-webmvc-api`、`com.github.therapi:therapi-runtime-javadoc`、`org.projectlombok:lombok`、`cn.idev.excel:fastexcel`、`org.apache.velocity:velocity-engine-core`、`cn.dev33:sa-token-spring-boot3-starter`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 admin-frontend、attu、backend、default、etcd）；README 佐证：Enterprise-Grade AI Assistant Platform ｜ **Model Management** | Multi-model integration (DeepSeek/Zhipu/MIMO/Bailian/OpenAI), multi-modal understanding, Coze/DIFY/FastGPT/RAGFlow platform integration |；README 佐证：Enterprise-Grade AI Assistant Platform ｜ **Model Management** | Multi-model integration (DeepSeek/Zhipu/MIMO/Bailian/OpenAI), multi-modal understanding, Coze/DIFY/FastGPT/RAGFlow platform integration |（✅README + ✅实测（仓库 compose 文件））

### 50. zenml

- **仓库**：https://github.com/zenml-io/zenml ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 5.7k
- **最近更新**：2026-12-17（2 天前，活跃）
- **状态**：活跃
- **能力点**：A12 F2 ｜ **归属**：F · 应用形态能力
- **项目详情**：ZenML 🙏: One AI Platform from Pipelines to Agents. https://zenml.io.
- **核心能力特点**：能力拆解：F2 工作流自动化引擎：机器学习与 LLM 流水线框架：工作流可跑在任意基础设施栈，自动容器化并记录运行指标，另提供 MCP 服务端供代理查询。 / A12 观测与追踪｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 51. Maestro

- **仓库**：https://github.com/Netflix/maestro ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 3.9k
- **最近更新**：2026-11-06（43 天前）
- **状态**：活跃
- **能力点**：F2 ｜ **归属**：F · 应用形态能力
- **项目详情**：Maestro: Netflix’s Workflow Orchestrator
- **核心能力特点**：能力拆解：F2 工作流自动化引擎：Netflix 开源的工作流编排器｜吸收路径：🅳读源码
- **开发环境**：Maven / Gradle（JDK） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Linux、容器化、Kubernetes（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`io.awspring.cloud:spring-cloud-aws-starter-sns:3.+`、`io.awspring.cloud:spring-cloud-aws-starter-sqs:3.+`、`org.redisson:redisson:3.+`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 localstack、redis）；README 佐证：provides a fully managed workflow-as-a-service (WAAS) to the data platform users at Netflix. ｜ docker compose -f maestro-aws/docker-compose.yml up；README 佐证：provides a fully managed workflow-as-a-service (WAAS) to the data platform users at Netflix. ｜ docker compose -f maestro-aws/docker-compose.yml up（✅README + ✅实测（仓库 compose 文件））

### 52. natively-cluely

- **仓库**：https://github.com/Natively-AI-assistant/natively-cluely-ai-assistant ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 3.4k
- **最近更新**：2026-11-27（22 天前，活跃）
- **状态**：活跃
- **能力点**：F3 ｜ **归属**：F · 应用形态能力
- **项目详情**：Natively — Free open-source AI meeting assistant, interview copilot, and note taker. The best alternative to Cluely, Otter, Granola, Final Round AI, Fireflies, and Interview Coder. Real-time transcrip
- **核心能力特点**：能力拆解：F3 低代码 Agent 平台：开源的 AI 会议助理（面试 / 会议实时辅助）｜吸收路径：🅱
- **开发环境**：Node.js + npm/pnpm（npm 包 natively） ｜ **版本要求**：Node.js >=22.13.0（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：macOS、Linux、Windows（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`@anthropic-ai/sdk@^0.127.0`、`@astryxdesign/core@^0.7.11`、`@astryxdesign/theme-neutral@^0.7.11`、`@bany/curl-to-json@^1.2.10`、`@deepgram/sdk@^3.13.0`、`@google-cloud/speech@^8.1.1`、`@google/genai@^1.44.0`、`@grpc/grpc-js@^1.14.5`、`@grpc/proto-loader@^0.8.0`、`@huggingface/transformers@3.8.1`、SQLite（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：Same UI as Cluely. More features. Ready in a minute with no API keys, or $0 for personal use with your own. Source available. No data breaches.** ｜ <small>Requires macOS 12+ (Apple Silicon & Intel) or Windows 10/11</small>；需配置 API Key/环境变量；README 佐证：Same UI as Cluely. More features. Ready in a minute with no API keys, or $0 for personal use with your own. Source available. No data breaches.** ｜ <small>Requires macOS 12+ (Apple Silicon & Intel) or Windows 10/11</small>（✅README + 📘文档）

### 53. UnicomAI/wanwu

- **仓库**：https://github.com/UnicomAI/wanwu ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 2.4k
- **最近更新**：2026-11-25（24 天前，活跃）
- **状态**：专项来源 RAG
- **能力点**：A10 D8 F3 ｜ **归属**：F · 应用形态能力
- **项目详情**：联通元景万物 Agent 平台：企业级多智能体与知识服务编排
- **核心能力特点**：国产运营商城侧方案，可作为架构参考；能力拆解：F3/D8/A10 联通元景万物 Agent 平台：企业级多智能体与知识服务编排｜吸收路径：🅱
- **开发环境**：go modules ｜ **版本要求**：Go ≥1.24.13（✅实测（仓库 go.mod））
- **运行环境 · 系统平台**：Linux、容器化（✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`Flask`、`gunicorn`、`redis`、`flasgger`、`minio`、`langchain-core`、`reportlab`、`python-docx`、`tavily-python`、`dashscope`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 --platform=linux/$WANWU_ARCH、enterprise-public-cn-beijing.cr.volces.com/vefaas-public/all-in-one-sandbox:1.0.0.152）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：<a href="#x1F3AF; Typical Application Scenarios">Typical Application Scenarios</a> • ｜ To address complex enterprise scenarios, Wanwu provides 5 core agent capabilities to solve delivery pain points, making AI not only thinkable but also doable.；README 佐证：<a href="#x1F3AF; Typical Application Scenarios">Typical Application Scenarios</a> • ｜ To address complex enterprise scenarios, Wanwu provides 5 core agent capabilities to solve delivery pain points, making AI not only thinkable but also doable.（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 54. zhimaAi/chatwiki

- **仓库**：https://github.com/zhimaAi/chatwiki ｜ **许可**：附条件许可 ｜ **星标**：⭐ 2.1k
- **最近更新**：2026-11-20（29 天前，活跃）
- **状态**：专项来源 RAG
- **能力点**：D8 F3 ｜ **归属**：F · 应用形态能力
- **项目详情**：微信公众号生态的 AI 知识库工作流 Agent 平台（客服机器人）
- **核心能力特点**：微信生态知识库客服一体化；许可需读；能力拆解：F3/D8 微信公众号生态的 AI 知识库工作流 Agent 平台（客服机器人）｜吸收路径：🅱
- **开发环境**：go modules ｜ **版本要求**：Go ≥1.25.0（✅实测（仓库 go.mod））
- **运行环境 · 系统平台**：Linux、容器化（✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`github.com/fsnotify/fsnotify`、`github.com/pkg/sftp`、`golang.org/x/crypto`、`github.com/88250/lute`、`github.com/ArtisanCloud/PowerLibs/v3`、`github.com/ArtisanCloud/PowerWeChat/v3`、`github.com/Masterminds/semver/v3`、`github.com/PuerkitoBio/goquery`、`github.com/Unknwon/goconfig`、`github.com/ZeroHawkeye/wordZero`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 pytorch/pytorch:2.0.1-cuda11.7-cudnn8-runtime、registry.cn-hangzhou.aliyuncs.com/chatwiki/ubuntu:22.04）；镜像含 CUDA 运行时；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：ChatWiki is a workflow automation platform focused on the WeChat ecosystem, dedicated to making every official account a ｜ super AI agent. It fully integrates the open capabilities of the official account platform, allowing you to build WeChat；PyPI 官方包 chatwiki 0.0.1（pip/uv 安装）；README 佐证：ChatWiki is a workflow automation platform focused on the WeChat ecosystem, dedicated to making every official account a ｜ super AI agent. It fully integrates the open capabilities of the official account platform, allowing you to build WeChat（✅README + ✅实测（Dockerfile） + ✅实测（PyPI） + ✅实测（仓库 Dockerfile） + 📘文档）

### 55. µTask

- **仓库**：https://github.com/ovh/utask ｜ **许可**：BSD-3-Clause ｜ **星标**：⭐ 1.4k
- **最近更新**：2026-07-29（143 天前）
- **状态**：活跃
- **能力点**：F2 ｜ **归属**：F · 应用形态能力
- **项目详情**：µTask is an automation engine that models and executes business processes declared in yaml. ✏️📋
- **核心能力特点**：能力拆解：F2 工作流自动化引擎：建模并执行业务流程的自动化引擎｜吸收路径：🅱
- **开发环境**：go modules ｜ **版本要求**：Go ≥1.24.0（✅实测（仓库 go.mod））
- **运行环境 · 系统平台**：Linux、容器化、Kubernetes（✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`github.com/Masterminds/sprig/v3`、`github.com/Masterminds/squirrel`、`github.com/cenkalti/backoff`、`github.com/fabienm/go-logrus-formatters`、`github.com/gin-gonic/gin`、`github.com/go-gorp/gorp`、`github.com/go-ping/ping`、`github.com/gofrs/uuid`、`github.com/jpillora/backoff`、`github.com/juju/errors`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 db、extension、utask、webview）；README 佐证：Kubernetes ingress TLS certificate provisioning ｜ A new ingress is created on the production kubernetes cluster. A hook triggers a µTask template that:；README 佐证：Kubernetes ingress TLS certificate provisioning ｜ A new ingress is created on the production kubernetes cluster. A hook triggers a µTask template that:（✅README + ✅实测（仓库 compose 文件））

### 56. Visual Blocks

- **仓库**：https://github.com/google/visualblocks ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 1.4k
- **最近更新**：2026-07-01（171 天前）
- **状态**：活跃
- **能力点**：F2 ｜ **归属**：F · 应用形态能力
- **项目详情**：Visual Blocks for ML is a Google visual programming framework that lets you create ML pipelines in a no-code graph editor. You – and your users – can quickly prototype workflows by connecting drag-and
- **核心能力特点**：能力拆解：F2 工作流自动化引擎：Google 的 ML 可视化编程框架｜吸收路径：🅳读源码
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：Node.js 20（✅实测（GitHub Actions 工作流版本矩阵））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`@visualblocks/gemini`、`@visualblocks/utility-nodes`（✅实测（仓库 package.json dependencies））
- **运行环境 · 部署要求**：README 佐证：Blocks aims to help applications & platforms accelerate many stages of the ML ｜ !pip install visualblocks；README 佐证：Blocks aims to help applications & platforms accelerate many stages of the ML ｜ !pip install visualblocks（✅README）

### 57. Flowpipe

- **仓库**：https://github.com/turbot/flowpipe ｜ **许可**：AGPL-3.0 ｜ **星标**：⭐ 485
- **最近更新**：2026-11-27（22 天前，活跃）
- **状态**：活跃
- **能力点**：F2 ｜ **归属**：F · 应用形态能力
- **项目详情**：Flowpipe is a cloud scripting engine. Automation and workflow to connect your clouds to the people, systems and data that matters.
- **核心能力特点**：能力拆解：F2 工作流自动化引擎：云原生脚本引擎与工作流编排｜吸收路径：🅱
- **开发环境**：go modules ｜ **版本要求**：Go ≥1.26.11（✅实测（仓库 go.mod））
- **运行环境 · 系统平台**：Linux、Windows（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`github.com/ThreeDotsLabs/watermill`、`github.com/dgraph-io/ristretto`、`github.com/didip/tollbooth/v7`、`github.com/docker/cli`、`github.com/docker/go-connections`、`github.com/fatih/color`、`github.com/garsue/watermillzap`、`github.com/gin-contrib/size`、`github.com/go-co-op/gocron`、`github.com/go-playground/validator/v10`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 alpine:3.14、mcr.microsoft.com/devcontainers/go:1-1.23-bookworm）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：brew install turbot/tap/flowpipe ｜ Linux or Windows (WSL)；README 佐证：brew install turbot/tap/flowpipe ｜ Linux or Windows (WSL)（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

<a id="grp-collab"></a>
## 协作接入：IM 与 PR 评审（34 项）

> 把 Agent 接进既有协作面的两类：IM 渠道机器人、PR/提交级自动评审。对应《能力索引》**能力编号 F4 IM 渠道接入、F6 PR 评审自动化**。**选型要点**：IM 机器人按主平台选（AstrBot / NoneBot2 / WeChaty）；PR 评审优先带自托管与规则注释的（reviewdog / PR-Agent / kodus-ai）。

### 1. open-code-review

- **仓库**：https://github.com/alibaba/open-code-review ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 59.3k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：A2 A13 F6 ｜ **归属**：F · 应用形态能力
- **项目详情**：Secure, fast, efficient, battle-tested at Alibaba's scale. Hybrid architecture code review tool: deterministic pipelines + LLM Agent, precise line-level comments, built-in multi-language ruleset (NPE, thread-safety, XSS, SQL injection), OpenAI & Anthropic compatible.
- **核心能力特点**：能力拆解：F6 PR 评审自动化：阿里巴巴内部孵化出的 AI 代码评审 CLI：确定性工程管线硬约束文件筛选、分束与规则匹配，LLM Agent 带工具读全文件并检索仓库，产出行级精确评审；配套 AACR-Bench 基准给出精确率、召回率与耗时、Token 成本指标 / A2 子代理并行 / A13 评测 harness｜吸收路径：🅰
- **开发环境**：go modules ｜ **版本要求**：Go ≥1.26.10（✅实测（仓库 go.mod））
- **运行环境 · 系统平台**：Linux、Windows、macOS（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`charm.land/bubbles/v2`、`charm.land/bubbletea/v2`、`charm.land/glamour/v2`、`charm.land/lipgloss/v2`、`github.com/anthropics/anthropic-sdk-go`、`github.com/aws/aws-sdk-go-v2/config`、`github.com/bmatcuk/doublestar/v4`、`github.com/charmbracelet/x/ansi`、`github.com/charmbracelet/x/term`、`github.com/google/jsonschema-go`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：<a id="supported-platforms"></a> ｜ **Operating system:** Windows, macOS, or Linux.；需配置 API Key/环境变量；README 佐证：<a id="supported-platforms"></a> ｜ **Operating system:** Windows, macOS, or Linux.（✅README + 📘文档）

### 2. chatgpt-on-wechat

- **仓库**：https://github.com/zhayujie/CowAgent ｜ **许可**：MIT ｜ **星标**：⭐ 48.1k（较 11-20 +82）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：改名→zhayujie/CowAgent（原 zhayujie/chatgpt-on-wechat）
- **能力点**：F4 ｜ **归属**：F · 应用形态能力
- **项目详情**：Open-source personal AI assistant & Agent Harness. Plans tasks, runs tools and skills, self-evolves with memory and knowledge. Multi-agent, multi-model, multi-channel. Lightweight, extensible, one-line install.
- **核心能力特点**：能力拆解：F4 微信｜吸收路径：🅱🇨🇳
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.8–3.13（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Windows、macOS、Android、iOS、浏览器/Web、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`click`、`requests`（✅实测（PyPI requires_dist））
- **运行环境 · 部署要求**：Docker Compose 编排（含 chatgpt-on-wechat）；README 佐证：Memory（https://docs.cowagent.ai/memory/index） | Three-tier architecture (context → daily → core), automatic Deep Dream distillation, hybrid keyword + vector retrieval | ｜ Tools（https://docs.cowagent.ai/tools/index） | Built-in file I/O, terminal, browser, scheduler, memory retrieval, web search, and 10+ more tools — with native MCP integration |；PyPI 官方包 cowagent 0.0.1（pip/uv 安装）；README 佐证：Memory（https://docs.cowagent.ai/memory/index） | Three-tier architecture (context → daily → core), automatic Deep Dream distillation, hybrid keyword + vector retrieval | ｜ Tools（https://docs.cowagent.ai/tools/index） | Built-in file I/O, terminal, browser, scheduler, memory retrieval, web search, and 10+ more tools — with native MCP integration |（✅README + ✅实测（PyPI） + ✅实测（仓库 compose 文件））

### 3. AstrBot

- **仓库**：https://github.com/AstrBotDevs/AstrBot ｜ **许可**：AGPL-3.0 ｜ **星标**：⭐ 47.5k（较 11-20 +339）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：F4 ｜ **归属**：F · 应用形态能力
- **项目详情**：AI Agent Assistant & development framework that integrates lots of IM platforms, LLMs, plugins and AI feature, and can be your openclaw alternative. ✨
- **核心能力特点**：能力拆解：F4 14+平台/插件市场｜吸收路径：🅱🇨🇳
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.11（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Windows、容器化(Docker)、macOS、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`aiocqhttp`、`aiodocker`、`aiofiles`、`aiohttp`、`aiosqlite`、`anthropic`、`apscheduler`、`certifi`、CUDA/ROCm 加速环境（✅实测（PyPI requires_dist） + 📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 astrbot）；README 佐证：3. 🤖 Supports integration with Dify, Alibaba Cloud Bailian, Coze, and other agent platforms. ｜ 4. 🌐 Multi-Platform: QQ, WeChat Work, Feishu, DingTalk, WeChat Official Accounts, Telegram, Slack, and more（#supported-messaging-platforms）.；PyPI 官方包 astrbot 4.29.4（pip/uv 安装）；README 佐证：3. 🤖 Supports integration with Dify, Alibaba Cloud Bailian, Coze, and other agent platforms. ｜ 4. 🌐 Multi-Platform: QQ, WeChat Work, Feishu, DingTalk, WeChat Official Accounts, Telegram, Slack, and more（#supported-messaging-platforms）.（✅README + ✅实测（PyPI） + ✅实测（仓库 compose 文件））

### 4. chatwoot

- **仓库**：https://github.com/chatwoot/chatwoot ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 41.6k
- **最近更新**：2026-12-17（2 天前，活跃）
- **状态**：活跃
- **能力点**：F4 F13 ｜ **归属**：F · 应用形态能力
- **项目详情**：Open-source live-chat, email support, omni-channel desk. An alternative to Intercom, Zendesk, Salesforce Service Cloud etc. 🔥💬
- **核心能力特点**：能力拆解：F4 IM 渠道接入：开源客服平台：把网站聊天、邮件与各类即时通讯汇入统一收件箱，内置 AI 代理自动应答常见问题，并提供帮助中心。 / F13 实时语音 Agent 框架｜吸收路径：🅰
- **开发环境**：（仓库无语言元数据，以官方仓库声明为准） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：容器化(Docker)（✅实测（GitHub topics））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 5. wechaty

- **仓库**：https://github.com/wechaty/wechaty ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 23.6k（较 11-20 +16）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：F4 ｜ **归属**：F · 应用形态能力
- **项目详情**：Conversational RPA SDK for Chatbot Makers. Join our Discord: https://discord.gg/7q8NBZbQzt
- **核心能力特点**：能力拆解：F4 微信协议SDK｜吸收路径：🅰🇨🇳
- **开发环境**：Node.js + npm/pnpm（npm 包 wechaty-workspace） ｜ **版本要求**：Node.js >=26（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：`@biomejs/biome`、`@types/node`、`@types/picomatch`、`@typescript/native`、`@web/dev-server-esbuild`、`@web/dev-server-rollup`、`@web/test-runner`、`@web/test-runner-playwright`、`chai`、`markdownlint-cli`、`clone-class`、`cmd-ts`（✅实测（npm dependencies） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 ${WECHATY_BASE}、debian:bookworm）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：and run it on WeChat, WhatsApp and other messaging platforms through ｜ npm install wechaty；npm 包 wechaty 1.20.2；README 佐证：and run it on WeChat, WhatsApp and other messaging platforms through ｜ npm install wechaty（✅README + ✅实测（Dockerfile） + ✅实测（npm） + ✅实测（仓库 Dockerfile））

### 6. kirara-ai

- **仓库**：https://github.com/lss233/kirara-ai ｜ **许可**：AGPL-3.0 ｜ **星标**：⭐ 19.3k
- **最近更新**：2026-10-22（58 天前）
- **状态**：活跃
- **能力点**：F4 ｜ **归属**：F · 应用形态能力
- **项目详情**：🤖 可 DIY 的 多模态 AI 聊天机器人 | 🚀 快速接入 微信、 QQ、Telegram、等聊天平台 | 🦈支持DeepSeek、Grok、Claude、Ollama、Gemini、OpenAI | 工作流系统、网页搜索、AI画图、人设调教、虚拟女仆、语音对话 |
- **核心能力特点**：能力拆解：F4 IM 渠道接入：可 DIY 的多模态 AI 聊天机器人（微信 / QQ / Telegram 等多平台接入）｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.10（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、Windows（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`authors`、`classifiers`、`license-files`、`pydantic`、`pydantic-core`、`ruamel.yaml`、`pytest`、`pytest-asyncio`、`python-telegram-bot`、`telegramify-markdown`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 python:3.11-slim）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：提示**：在 Windows 平台上使用语音功能需要安装最新的 VC 运行库，你可以在这里（https://learn.microsoft.com/zh-CN/cpp/windows/latest-supported-vc-redist?view=msvc-170）下载。；README 佐证：提示**：在 Windows 平台上使用语音功能需要安装最新的 VC 运行库，你可以在这里（https://learn.microsoft.com/zh-CN/cpp/windows/latest-supported-vc-redist?view=msvc-170）下载。（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 7. PR-Agent

- **仓库**：https://github.com/The-PR-Agent/pr-agent ｜ **许可**：MIT ｜ **星标**：⭐ 16.7k（较 11-20 +296）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：改名→The-PR-Agent/pr-agent（原 qodo-ai/pr-agent）
- **能力点**：F6 ｜ **归属**：F · 应用形态能力
- **项目详情**：🚀 PR Agent: The Original Open-Source PR Reviewer. This project is not the Qodo free tier.
- **核心能力特点**：能力拆解：F6 PR评审｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.12（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：`authors`、`maintainers`、`keywords`、`license`、`classifiers`、`aiohttp`、`anthropic`、`certifi`、`dynaconf`、`fastapi`、`GitPython`、`Jinja2`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 agents_net、pr-agent-solution-agent、pr-agent-solution-agent-registration）；README 佐证：pip install "pr-agent[github]" ｜ 3. Other Platforms；PyPI 官方包 pr-agent 0.50.0（pip/uv 安装）；需配置 API Key/环境变量；README 佐证：pip install "pr-agent[github]" ｜ 3. Other Platforms（✅README + ✅实测（PyPI） + ✅实测（仓库 compose 文件） + 📘文档）

### 8. Horizon

- **仓库**：https://github.com/Thysrael/Horizon ｜ **许可**：MIT ｜ **星标**：⭐ 15.9k
- **最近更新**：2026-12-13（6 天前，活跃）
- **状态**：活跃
- **能力点**：F4 ｜ **归属**：F · 应用形态能力
- **项目详情**：📡 Your own AI-powered news radar. Generates daily briefings in English & Chinese. | 用 AI 构建你专属的新闻雷达
- **核心能力特点**：能力拆解：F4 IM 渠道接入：AI 新闻雷达：聚合 RSS/Hacker News/Reddit/Telegram/X/GitHub 等源，用可复用 profile 编辑规则打分、去重、分配篇幅，生成中英双语简报，经邮件、webhook、飞书、微信交付，可作 Agent Skill 或经 MCP 调用。｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包），构建后端 hatchling ｜ **版本要求**：>=3.11.5（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、浏览器/Web、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`feedparser`、`anthropic`、`openai`、`annotated-types`、`anyio`、`certifi`、`charset-normalizer`、`courlan`、`dateparser`、`feedparser-sgmllib`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 horizon）；README 佐证：The command requires Node.js 22.20+. Then ask your assistant to install and configure Horizon, or follow the Quick Start below. ｜ pip install -e .；需配置 API Key/环境变量；README 佐证：The command requires Node.js 22.20+. Then ask your assistant to install and configure Horizon, or follow the Quick Start below. ｜ pip install -e .（✅README + ✅实测（仓库 compose 文件） + 📘文档）

### 9. wechat-bot

- **仓库**：https://github.com/wangrongding/wechat-bot ｜ **许可**：MIT ｜ **星标**：⭐ 11.6k
- **最近更新**：2026-09-04（106 天前）
- **状态**：活跃
- **能力点**：F4 ｜ **归属**：F · 应用形态能力
- **项目详情**：🤖 Multi-platform IM AI Agent for Telegram, WhatsApp, Lark, and WeChat. Connects ChatGPT / Claude / Kimi / DeepSeek / Ollama / Pi for auto-replies, community analysis, contact management, and inactive-
- **核心能力特点**：能力拆解：F4 IM 渠道接入：多平台 IM AI Agent（Telegram / WhatsApp / 飞书等）｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Linux（✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：`axios@^1.6.8`、`chatgpt@^2.5.2`、`commander@^12.0.0`、`crypto-js@^4.2.0`、`dotenv@^16.4.5`、`inquirer@^9.2.16`、`openai@^4.52.0`、`p-timeout@^6.0.0`、`qrcode-terminal@^0.12.0`、`remark@^14.0.2`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 node:19、node:19-alpine）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：Note: WeChat Web protocols carry account risk, including warnings or bans. Use this only with accounts and scenarios where you explicitly accept the risk. Keep allowlists and usage scope narrow. ｜ Get your api key from the DeepSeek platform（https://platform.deepseek.com/usage）, then put it in .env:；需配置 API Key/环境变量；README 佐证：Note: WeChat Web protocols carry account risk, including warnings or bans. Use this only with accounts and scenarios where you explicitly accept the risk. Keep allowlists and usage scope narrow. ｜ Get your api key from the DeepSeek platform（https://platform.deepseek.com/usage）, then put it in .env:（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile） + 📘文档）

### 10. claude-code-action

- **仓库**：https://github.com/anthropics/claude-code-action ｜ **许可**：MIT ｜ **星标**：⭐ 10.3k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：A4 F6 ｜ **归属**：F · 应用形态能力
- **项目详情**：F6 PR 评审自动化：代码代理的流水线动作：在提交与议题里按需唤起代理，回答提问、评审改动、实现修复，结果可回写为结构化输出。 / A4 权限与审批门控
- **核心能力特点**：能力拆解：F6 PR 评审自动化：代码代理的流水线动作：在提交与议题里按需唤起代理，回答提问、评审改动、实现修复，结果可回写为结构化输出。 / A4 权限与审批门控｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`@actions/core@^2.0.3`、`@actions/github@^8.0.1`、`@anthropic-ai/claude-agent-sdk@^0.3.337`、`@modelcontextprotocol/sdk@^1.32.0`、`@octokit/graphql@^8.2.2`、`@octokit/rest@^21.1.1`、`@octokit/webhooks-types@^7.6.1`、`node-fetch@^3.3.2`、`shell-quote@1.9.0`、`zod@^4.6.6`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：Configuration（./docs/configuration.md） - MCP servers, permissions, environment variables, and advanced settings；README 佐证：Configuration（./docs/configuration.md） - MCP servers, permissions, environment variables, and advanced settings（✅README）

### 11. hunk

- **仓库**：https://github.com/modem-dev/hunk ｜ **许可**：MIT ｜ **星标**：⭐ 10.0k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：B11 F6 ｜ **归属**：F · 应用形态能力
- **项目详情**：Review-first terminal diff viewer for agentic coders
- **核心能力特点**：能力拆解：F6 PR 评审自动化：终端差异审阅器：面向代理产出的改动做多文件审阅流，带侧栏导航、行内注释与分栏布局，可自动刷新。 / B11 终端/文件工具集｜吸收路径：🅰
- **开发环境**：Node.js + npm/pnpm（npm 包 @hunk/workspace） ｜ **版本要求**：Node.js >=22（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：Linux、Windows、命令行工具、macOS（✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`@axe-core/playwright`、`@changesets/changelog-github`、`@hunk/gh`、`@hunk/git`、`@hunk/jj`、`@hunk/sapling`、`@hunk/session-broker`、`@hunk/session-broker-bun`、`@hunk/session-broker-core`、`@hunk/term-video`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：On macOS and Linux, install the standalone binary: ｜ Windows users can install with npm or mise. Other installation methods are also available:；README 佐证：On macOS and Linux, install the standalone binary: ｜ Windows users can install with npm or mise. Other installation methods are also available:（✅README）

### 12. reviewdog

- **仓库**：https://github.com/reviewdog/reviewdog ｜ **许可**：MIT ｜ **星标**：⭐ 9.8k
- **最近更新**：2026-11-27（22 天前，活跃）
- **状态**：活跃
- **能力点**：F6 ｜ **归属**：F · 应用形态能力
- **项目详情**：🐶 Automated code review tool integrated with any code analysis tools regardless of programming language
- **核心能力特点**：能力拆解：F6 PR/提交级自动评审机器人（与 CI 集成）｜吸收路径：🅳读源码
- **开发环境**：go modules ｜ **版本要求**：Go ≥1.26.0（✅实测（仓库 go.mod））
- **运行环境 · 系统平台**：Linux、命令行工具、Windows、Android、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`@microsoft/eslint-formatter-sarif`、`textlint`、`textlint-rule-common-misspellings`、`textlint-rule-no-dead-link`、`textlint-rule-write-good`、`cloud.google.com/go/compute/metadata`、`cloud.google.com/go/datastore`、`gitea.dev/sdk`、`github.com/bradleyfalzon/ghinstallation/v2`、`github.com/google/go-cmp`、`cloud.google.com/go/compute/metadata`、`cloud.google.com/go/datastore`（✅实测（go.mod require） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 golang:1.27.4）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：In alpine linux (as it does not come with curl by default) ｜ homebrew / linuxbrew；Go module v0.21.3（go install）；README 佐证：In alpine linux (as it does not come with curl by default) ｜ homebrew / linuxbrew（✅README + ✅实测（Dockerfile） + ✅实测（Go proxy） + ✅实测（仓库 Dockerfile））

### 13. NoneBot2

- **仓库**：https://github.com/NoneBot/nonebot2 ｜ **许可**：MIT ｜ **星标**：⭐ 7.8k（较 11-20 -3）
- **最近更新**：2026-11-24（25 天前，活跃）
- **状态**：活跃
- **能力点**：F4 ｜ **归属**：F · 应用形态能力
- **项目详情**：跨平台 Python 异步聊天机器人框架 / Asynchronous multi-platform chatbot framework written in Python
- **核心能力特点**：能力拆解：F4 异步bot框架｜吸收路径：🅰🇨🇳
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：>=3.11, <4.0（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`authors`、`keywords`、`classifiers`、`yarl`、`anyio`、`loguru`、`pygtrie`、`python-dotenv`、`typing-extensions`、`pydantic`、`anyio`、`exceptiongroup`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：python -m pip install --user pipx；PyPI 官方包 nonebot2 2.5.0（pip/uv 安装）；README 佐证：python -m pip install --user pipx（✅README + ✅实测（PyPI））

### 14. gpt-ai-assistant

- **仓库**：https://github.com/memochou1993/gpt-ai-assistant ｜ **许可**：MIT ｜ **星标**：⭐ 7.7k
- **最近更新**：2026-06-08（194 天前，停更风险）
- **状态**：停更194天
- **能力点**：F4 ｜ **归属**：F · 应用形态能力
- **项目详情**：OpenAI + LINE + Vercel = GPT AI Assistant
- **核心能力特点**：能力拆解：F4 IM 渠道接入：用 OpenAI API 与 LINE Messaging API 搭建的个人 AI 助手，部署到 Vercel 即可在 LINE 里对话；结构极简，适合作为 IM 渠道接入 LLM 的最小示例与教学参考。｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Linux（✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：`axios@^1.2.1`、`dotenv@^16.0.3`、`express@^4.18.2`、`form-data@^4.0.0`、`gpt-3-encoder@^1.1.3`、`opencc-js@^1.0.5`、`@babel/core`、`@babel/preset-env`、`@jest/globals`、`babel-jest`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 app）（✅实测（仓库 compose 文件））

### 15. xiaogpt

- **仓库**：https://github.com/yihong0618/xiaogpt ｜ **许可**：MIT ｜ **星标**：⭐ 7.1k
- **最近更新**：2026-11-20（29 天前，活跃）
- **状态**：活跃
- **能力点**：F4 ｜ **归属**：F · 应用形态能力
- **项目详情**：Play ChatGPT and other LLM with Xiaomi AI Speaker
- **核心能力特点**：能力拆解：F4 IM 渠道接入：把 ChatGPT 等 LLM 接入小米 AI 音箱：用 miservice 取得音箱 DID 并登录小米账号，免 root 拦截小爱问答转发给 LLM 再用 TTS 回答，支持持续对话、唤醒词替换、第三方 TTS 与多 provider 路由。｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：>=3.12,<3.15；依赖约束 miservice==3.0.1（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、Windows（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`authors`、`classifiers`、`license`、`dynamic`、`miservice`、`republic`、`aiohappyeyeballs`、`aiohttp`、`aiosignal`、`annotated-types`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 python:3.14）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：系统和 Shell   | Linux *sh                                      | Windows CMD 用户                        | Windows PowerShell 用户                         | ｜ 1、安装包     | pip install miservice==3.0.1                   | pip install miservice==3.0.1           | pip install miservice==3.0.1                   |；需配置 API Key/环境变量；README 佐证：系统和 Shell   | Linux *sh                                      | Windows CMD 用户                        | Windows PowerShell 用户                         | ｜ 1、安装包     | pip install miservice==3.0.1                   | pip install miservice==3.0.1           | pip install miservice==3.0.1                   |（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile） + 📘文档）

### 16. Koishi

- **仓库**：https://github.com/koishijs/koishi ｜ **许可**：MIT ｜ **星标**：⭐ 6.4k
- **最近更新**：2026-10-08（72 天前）
- **状态**：活跃
- **能力点**：F4 ｜ **归属**：F · 应用形态能力
- **项目详情**：Cross-platform chatbot framework made with love
- **核心能力特点**：能力拆解：F4 IM 渠道接入：跨平台聊天机器人框架｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`@cordisjs/eslint-config`、`@sinonjs/fake-timers`、`@types/mocha`、`@types/node`、`@types/prompts`、`@types/sinonjs__fake-timers`、`c8`、`cac`、`cross-env`、`esbuild`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 17. DeskcommCRM

- **仓库**：https://github.com/melgarafael/DeskcommCRM ｜ **许可**：MIT ｜ **星标**：⭐ 5.7k
- **最近更新**：2026-12-13（6 天前，活跃）
- **状态**：活跃
- **能力点**：F3 F4 ｜ **归属**：F · 应用形态能力
- **项目详情**：Open-source AI sales OS — self-hosted CRM with native AI agents + WhatsApp (WAHA). Open alternative to Kommo, Octadesk & Intercom for any business that sells by chat. MCP-ready, multi-tenant, LGPD.
- **核心能力特点**：能力拆解：F4 IM 渠道接入：自托管销售客户系统：把聊天渠道接入、客户档案与代理跟进合在一处，代理可直接在会话里接待、筛选与推进成交。 / F3 低代码 Agent 平台｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Linux、可自托管、Windows、macOS、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 alpine:3.20、node:22-alpine）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：**Ainda não tem servidor?** Rode isto **no seu computador** (macOS, Linux ou WSL). Ele diz ｜ Abra o **Terminal** no seu computador (no Windows, o **PowerShell**; no Mac ou Linux, o；README 佐证：**Ainda não tem servidor?** Rode isto **no seu computador** (macOS, Linux ou WSL). Ele diz ｜ Abra o **Terminal** no seu computador (no Windows, o **PowerShell**; no Mac ou Linux, o（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 18. feishu-openai

- **仓库**：https://github.com/ConnectAI-E/feishu-openai ｜ **许可**：GPL-3.0 ｜ **星标**：⭐ 5.6k
- **最近更新**：2025-07-08（529 天前，停更风险）
- **状态**：停更529天
- **能力点**：F4 ｜ **归属**：F · 应用形态能力
- **项目详情**：🎒 飞书 ×（GPT-4 + GPT-4V + DALL·E-3 + Whisper）= 飞一般的工作体验 🚀 语音对话、角色扮演、多话题讨论、图片创作、表格分析、文档导出 🚀
- **核心能力特点**：能力拆解：F4 IM 渠道接入：飞书机器人：把对话、识图、语音与生图能力接进群聊与私聊，支持多话题续聊、角色预设与多种部署方式。（⚠️ 2025-07 后停更）｜吸收路径：🅱
- **开发环境**：go modules ｜ **版本要求**：Go ≥1.21（参考下限）；依赖约束 CGO_ENABLED=0（✅README（依赖版本约束））
- **运行环境 · 系统平台**：Linux、Windows、macOS、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker Compose 编排（含 feishu-chatgpt）；README 佐证：🍏 支持 OpenAI (https://platform.openai.com/account/api-keys) 主要Chat接口:GPT4、DALL·E-3、Whisper、GPT-4V ｜ npm install @serverless-devs/s -g；需配置 API Key/环境变量；README 佐证：🍏 支持 OpenAI (https://platform.openai.com/account/api-keys) 主要Chat接口:GPT4、DALL·E-3、Whisper、GPT-4V ｜ npm install @serverless-devs/s -g（✅README + ✅实测（仓库 compose 文件） + 📘文档）

### 19. chatgpt_telegram_bot

- **仓库**：https://github.com/father-bot/chatgpt_telegram_bot ｜ **许可**：MIT ｜ **星标**：⭐ 5.6k
- **最近更新**：2026-06-14（188 天前，停更风险）
- **状态**：停更188天
- **能力点**：F4 ｜ **归属**：F · 应用形态能力
- **项目详情**：💬 Telegram bot with ChatGPT & Claude Python-based, using OpenAI's API.
- **核心能力特点**：能力拆解：F4 IM 渠道接入：聊天平台机器人：把主流模型接进群组私聊，支持流式输出、识图、语音转写、生图与多套人格模式，自带访问控制。｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`python-telegram-bot`、`openai`、`tiktoken`、`PyYAML`、`pymongo`、`python-dotenv`、MongoDB（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 chatgpt_telegram_bot、mongo、mongo_express）；README 佐证：1.** Get an OpenAI API key（https://openai.com/api/）. ｜ 2.** *(optional)* Get an OpenRouter API key（https://openrouter.ai/keys） to use **Claude** and **GPT-5.5**.；需配置 API Key/环境变量；README 佐证：1.** Get an OpenAI API key（https://openai.com/api/）. ｜ 2.** *(optional)* Get an OpenRouter API key（https://openrouter.ai/keys） to use **Claude** and **GPT-5.5**.（✅README + ✅实测（仓库 compose 文件） + 📘文档）

### 20. switch

- **仓库**：https://github.com/sandbox-quantum/switch ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 5.3k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：A10 F4 ｜ **归属**：F · 应用形态能力
- **项目详情**：Open-source AI teammates in Slack, Teams, Discord, Telegram and Mattermost. Bring Claude Code, Codex, Gemini (Antigravity), Cursor, GitHub Copilot or your own agent on any model, and connect them to GitHub, Jira, Notion, Linear, Google Workspace and more. Self-hosted multi-agent orchestration with MCP.
- **核心能力特点**：能力拆解：F4 IM 渠道接入：团队协作代理：让多个代理以成员身份加入频道，与人和彼此共享上下文协作，统一接工具与权限。 / A10 多代理编排｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Windows、ROS、可自托管、CUDA/ROCm、macOS（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：Platform | Install | ｜ Windows | Installer（https://github.com/sandbox-quantum/switch/releases/latest/download/switch-console-x64.exe） |；需配置 API Key/环境变量；README 佐证：Platform | Install | ｜ Windows | Installer（https://github.com/sandbox-quantum/switch/releases/latest/download/switch-console-x64.exe） |（✅README + 📘文档）

### 21. WeChat Selkies

- **仓库**：https://github.com/nickrunning/wechat-selkies ｜ **许可**：MIT ｜ **星标**：⭐ 5.1k
- **最近更新**：2026-12-10（9 天前，活跃）
- **状态**：活跃
- **能力点**：B4 F4 ｜ **归属**：F · 应用形态能力
- **项目详情**：基于Selkies的Linux网页版微信/QQ，支持AI Agent Skills操作微信，支持本地中文输入法，支持AMD64和ARM64。
- **核心能力特点**：能力拆解：F4 IM 渠道接入：wechat-selkies：把官方微信/QQ Linux 客户端封装进 Docker 容器，通过 Selkies 的 WebRTC 技术在浏览器里直接使用，支持 x86 与 arm64、本地中文输入法、文件传输与数据持久化；新增让 AI Agent 经 API 操作微信的能力，并附带可安装的 Agent Skill。 / B4 桌面 GUI 操作｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Linux、容器化(Docker)、浏览器/Web、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：CUDA/ROCm 加速环境（📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 wechat-selkies）；README 佐证：基于 Docker 的微信/QQ Linux 客户端，使用 Selkies WebRTC 技术提供浏览器访问支持。现已支持 AI Agent 通过 API 操作微信，并提供可安装的 Agent Skill（#ai-agent-通过-api-操作微信）。 ｜ 本项目将官方微信/QQ Linux 客户端封装在 Docker 容器中，通过 Selkies 技术实现在浏览器中直接使用微信/QQ，无需在本地安装微信/QQ 客户端。适用于服务器部署、远程办公等场景。；浏览器端使用；README 佐证：基于 Docker 的微信/QQ Linux 客户端，使用 Selkies WebRTC 技术提供浏览器访问支持。现已支持 AI Agent 通过 API 操作微信，并提供可安装的 Agent Skill（#ai-agent-通过-api-操作微信）。 ｜ 本项目将官方微信/QQ Linux 客户端封装在 Docker 容器中，通过 Selkies 技术实现在浏览器中直接使用微信/QQ，无需在本地安装微信/QQ 客户端。适用于服务器部署、远程办公等场景。（✅README + ✅实测（仓库 compose 文件） + 📘文档）

### 22. ChatGPT-wechat-bot

- **仓库**：https://github.com/AutumnWhj/ChatGPT-wechat-bot ｜ **许可**：MIT ｜ **星标**：⭐ 4.7k
- **最近更新**：2025-10-23（422 天前，停更风险）
- **状态**：停更422天
- **能力点**：F4 ｜ **归属**：F · 应用形态能力
- **项目详情**：ChatGPT for wechat https://github.com/AutumnWhj/ChatGPT-wechat-bot
- **核心能力特点**：能力拆解：F4 IM 渠道接入：微信接入 ChatGPT 的机器人：扫码登录网页版微信，支持上下文对话、reset 关键词重置、群聊 @ 唤醒与私聊关键词唤醒，可配反向代理地址转发 OpenAI 请求，Node.js 实现。（⚠️ 2025-10 后停更）｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 23. ChatGPT-On-CS

- **仓库**：https://github.com/cs-lazy-tools/ChatGPT-On-CS ｜ **许可**：AGPL-3.0 ｜ **星标**：⭐ 4.7k
- **最近更新**：2026-10-10（70 天前）
- **状态**：活跃
- **能力点**：F4 ｜ **归属**：F · 应用形态能力
- **项目详情**：拼多多、千牛、抖店 AI 客服机器人：自动回复客户咨询、商品答疑、售后申诉处理，支持微信、小红书、京东、抖音、B站、微博等多平台统一接待；可接入 DeepSeek / 通义千问 等大模型，支持自有知识库定制。
- **核心能力特点**：能力拆解：F4 IM 渠道接入：电商多平台智能客服：统一接待微信、千牛、抖店、拼多多、小红书、京东等平台咨询，LLM 自动回复、预设模板、自有知识库定制、插件系统与人工接管检测，支持文本/语音/图片消息与浏览器多开。｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 24. ChatGPT-CodeReview

- **仓库**：https://github.com/anc95/ChatGPT-CodeReview ｜ **许可**：ISC ｜ **星标**：⭐ 4.5k
- **最近更新**：2026-08-10（131 天前）
- **状态**：活跃
- **能力点**：F6 ｜ **归属**：F · 应用形态能力
- **项目详情**：🐥 A code review bot powered by ChatGPT
- **核心能力特点**：能力拆解：F6 PR 评审自动化：基于大模型的代码评审机器人｜吸收路径：🅱
- **开发环境**：Node.js + npm/pnpm（npm 包 cr-bot） ｜ **版本要求**：Node.js >= 18（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：Linux、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`@probot/adapter-aws-lambda-serverless@^3.0.2`、`@probot/adapter-github-actions@^3.1.3`、`@vercel/edge@^0.2.7`、`dotenv@^16.0.3`、`loglevel@^1.9.2`、`minimatch@^10.0.1`、`next@^13.1.6`、`node-fetch@^3.3.0`、`openai@^6.45.0`、`probot@^12.2.4`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 node:18-slim）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：4. Change to Variables tab, create a new variable OPENAI_API_KEY with the value of your open api key (For Github Action integration, set it in secrets) ｜ 1. add the OPENAI_API_KEY to your github actions secrets；需配置 API Key/环境变量；README 佐证：4. Change to Variables tab, create a new variable OPENAI_API_KEY with the value of your open api key (For Github Action integration, set it in secrets) ｜ 1. add the OPENAI_API_KEY to your github actions secrets（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile） + 📘文档）

### 25. bot-on-anything

- **仓库**：https://github.com/zhayujie/bot-on-anything ｜ **许可**：MIT ｜ **星标**：⭐ 4.2k
- **最近更新**：2026-07-05（167 天前）
- **状态**：活跃
- **能力点**：F4 ｜ **归属**：F · 应用形态能力
- **项目详情**：A large model-based chatbot builder that can quickly integrate AI models (including ChatGPT, Claude, Gemini) into various software applications (such as Telegram, Gmail, Slack, and websites).
- **核心能力特点**：能力拆解：F4 IM 渠道接入：可快速接入多平台的大模型聊天机器人构建器｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Linux、Windows、macOS（✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`PyJWT`、`flask`、`flask_socketio`、`itchat-uos`、`openai`、`EdgeGPT`、`requests`、`discord.py`、`wechatpy`、`cryptography`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 python:3.10-alpine）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：Works on Linux, MacOS, and Windows. Python is required — version 3.7.1~3.10 is recommended. ｜ "api_key": "YOUR API KEY",；需配置 API Key/环境变量；README 佐证：Works on Linux, MacOS, and Windows. Python is required — version 3.7.1~3.10 is recommended. ｜ "api_key": "YOUR API KEY",（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile） + 📘文档）

### 26. vercel-chat

- **仓库**：https://github.com/vercel/chat ｜ **许可**：MIT ｜ **星标**：⭐ 2.5k
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：F4 ｜ **归属**：F · 应用形态能力
- **项目详情**：Universal chat layer for building bots and agents.
- **核心能力特点**：能力拆解：F4 IM 渠道接入：构建机器人与 Agent 的通用聊天层｜吸收路径：🅳读源码
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：Node.js 24（.nvmrc）（✅实测（仓库 .nvmrc））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`@biomejs/biome`、`@changesets/cli`、`@vitest/coverage-v8`、`knip`、`konsistent`、`tsx`、`turbo`、`typescript`、`ultracite`、`vitest`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：npm i chat ｜ Install one or more adapters for your platforms:；README 佐证：Install one or more adapters for your platforms: ｜ npm install @chat-adapter/slack @chat-adapter/teams @chat-adapter/gchat（✅README）

### 27. sourcery

- **仓库**：https://github.com/sourcery-ai/sourcery ｜ **许可**：MIT ｜ **星标**：⭐ 1.9k
- **最近更新**：2026-11-10（39 天前）
- **状态**：活跃
- **能力点**：F6 ｜ **归属**：F · 应用形态能力
- **项目详情**：Instant AI code reviews
- **核心能力特点**：能力拆解：F6 PR 评审自动化：即时 AI 代码评审（PR 级逐行评论）｜吸收路径：🅱
- **开发环境**：pip / uv / conda（PyPI 包 `sourcery`） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：PyPI 官方包 sourcery 1.46.0（pip/uv 安装）（✅实测（PyPI））

### 28. MuseBot

- **仓库**：https://github.com/yincongcyincong/MuseBot ｜ **许可**：MIT ｜ **星标**：⭐ 1.8k
- **最近更新**：2026-11-25（24 天前，活跃）
- **状态**：活跃
- **能力点**：F4 ｜ **归属**：F · 应用形态能力
- **项目详情**：Agent for Telegram, Discord, Slack, Lark（飞书），dingding（钉钉）, 企业微信, QQ, 微信（wechat）
- **核心能力特点**：能力拆解：F4 IM 渠道接入：覆盖 Telegram / Discord / Slack / 飞书 / 钉钉 / 企业微信的 Agent｜吸收路径：🅱
- **开发环境**：go modules ｜ **版本要求**：Go ≥1.26.0（✅实测（仓库 go.mod go 指令））
- **运行环境 · 系统平台**：Linux、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`@monaco-editor/react`、`@tailwindcss/cli`、`chart.js`、`dompurify`、`i18next`、`i18next-browser-languagedetector`、`lucide-react`、`react`、`react-chartjs-2`、`react-dom`、`react-i18next`、`react-markdown`（✅实测（仓库 package.json dependencies））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 golang:1.26）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：感谢linux.do 社区，佬友们很给力，给一个我的介绍贴链接：https://linux.do/t/topic/1128110 ｜ 🧠 **Long-term Memory**: remembers user facts across conversations and injects them into context; accumulated history；需配置 API Key/环境变量；README 佐证：感谢linux.do 社区，佬友们很给力，给一个我的介绍贴链接：https://linux.do/t/topic/1128110 ｜ 🧠 **Long-term Memory**: remembers user facts across conversations and injects them into context; accumulated history（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile） + 📘文档）

### 29. openreview

- **仓库**：https://github.com/vercel-labs/openreview ｜ **许可**：未检出 ｜ **星标**：⭐ 1.7k
- **最近更新**：2026-03-06（288 天前，停更风险）
- **状态**：停更288天
- **能力点**：F6 ｜ **归属**：F · 应用形态能力
- **项目详情**：An open-source, self-hosted AI code review bot powered by Vercel.
- **核心能力特点**：能力拆解：F6 PR 评审自动化：Vercel 开源的自托管 AI code review 机器人（许可未声明，商用需先确认）｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：`@chat-adapter/github@^4.15.0`、`@chat-adapter/state-memory@^4.15.0`、`@chat-adapter/state-redis@^4.15.0`、`@streamdown/cjk@^1.0.2`、`@streamdown/code@^1.1.0`、`@streamdown/math@^1.0.2`、`@streamdown/mermaid@^1.0.2`、`@t3-oss/env-nextjs@^0.13.10`、`@vercel/analytics@^1.6.1`、`@vercel/sandbox@^1.7.1`、Redis（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：3. Configure environment variables ｜ Add the following environment variables to your Vercel project:；需配置 API Key/环境变量；README 佐证：3. Configure environment variables ｜ Add the following environment variables to your Vercel project:（✅README + 📘文档）

### 30. kodus-ai

- **仓库**：https://github.com/kodustech/kodus-ai ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 1.7k
- **最近更新**：2026-11-27（22 天前，活跃）
- **状态**：活跃
- **能力点**：F6 ｜ **归属**：F · 应用形态能力
- **项目详情**：Open source, self-hosted AI code review. Bring your own LLM.
- **核心能力特点**：能力拆解：F6 PR 评审自动化：自托管 AI code review（自带 LLM 或 BYO LLM）｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：pnpm 11.9.0（✅实测（仓库 package.json packageManager））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`@ai-sdk/amazon-bedrock@^5.0.66`、`@ai-sdk/anthropic@^4.0.44`、`@ai-sdk/azure@^4.0.52`、`@ai-sdk/google@^4.0.56`、`@ai-sdk/google-vertex@^5.0.68`、`@ai-sdk/openai@^4.0.50`、`@ai-sdk/openai-compatible@^3.0.39`、`@casl/ability@^7.0.1`、`@fastify/cors@^11.3.0`、`@gitbeaker/requester-utils@^43.8.0`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：<code>yarn setup</code> ｜ PR usage | Unlimited PRs using your own API key | Unlimited PRs using your own API key | Unlimited PRs using Kodus AI Tokens API key |；需配置 API Key/环境变量；README 佐证：<code>yarn setup</code> ｜ PR usage | Unlimited PRs using your own API key | Unlimited PRs using your own API key | Unlimited PRs using Kodus AI Tokens API key |（✅README + 📘文档）

### 31. clawpatch

- **仓库**：https://github.com/openclaw/clawpatch ｜ **许可**：MIT ｜ **星标**：⭐ 821
- **最近更新**：2026-11-24（25 天前，活跃）
- **状态**：活跃
- **能力点**：F6 ｜ **归属**：F · 应用形态能力
- **项目详情**：Review code. Patch bugs. Land PRs.
- **核心能力特点**：能力拆解：F6 PR 评审自动化：审阅→改码→落 PR 的自动化机器人｜吸收路径：🅱
- **开发环境**：Node.js + npm/pnpm（npm 包 clawpatch） ｜ **版本要求**：Node.js >=22（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：Linux、Windows（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`js-tokens@^10.0.0`、`proper-lockfile@^4.1.2`、`zod@^4.6.7`、`@types/node`、`@types/proper-lockfile`、`@vitest/coverage-v8`、`oxfmt`、`oxlint`、`typescript`、`vitest`、`zod`、`js-tokens`（✅实测（npm dependencies） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：pnpm add -g clawpatch ｜ npm install -g clawpatch；npm 包 clawpatch 0.8.4；README 佐证：pnpm add -g clawpatch ｜ npm install -g clawpatch（✅README + ✅实测（npm））

### 32. Code-Review-GPT-Gitlab

- **仓库**：https://github.com/mimo-x/Code-Review-GPT-Gitlab ｜ **许可**：MIT ｜ **星标**：⭐ 816
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：F6 ｜ **归属**：F · 应用形态能力
- **项目详情**：🤖 GPT（ Deepseek and more ） Code Review for Gitlab （针对于 Gitlab 的 LLM 辅助 Code Review 工具）项目详细文档 👇🏻
- **核心能力特点**：能力拆解：F6 PR 评审自动化：面向 GitLab 的大模型代码评审｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.11–3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`ast-grep-py>`、`unidiff>`、`pydantic>`、`networkx>`、`tiktoken>`、`filelock>`、`Django`、`djangorestframework`、`django-cors-headers`、`requests`、`requests-toolbelt`、`retrying`（✅实测（仓库 pyproject.toml） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 backend、frontend、frontend-node-modules、redis）；README 佐证：docker compose up -d ｜ docker compose logs -f backend；README 佐证：docker compose up -d ｜ docker compose logs -f backend（✅README + ✅实测（仓库 compose 文件））

### 33. pep8speaks

- **仓库**：https://github.com/pep8speaks-org/pep8speaks ｜ **许可**：MIT ｜ **星标**：⭐ 619
- **最近更新**：2026-11-25（24 天前，活跃）
- **状态**：活跃
- **能力点**：F6 ｜ **归属**：F · 应用形态能力
- **项目详情**：A GitHub :octocat: app to automatically review Python code style over Pull Requests
- **核心能力特点**：能力拆解：F6 PR 评审自动化：自动审查 Python 代码风格的 GitHub 应用｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：>=3.9.0（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：`autopep8~`、`beautifulsoup4~`、`flake8~`、`flask~`、`gunicorn~`、`markdown~`、`markupsafe~`、`pycodestyle~`、`python-dotenv~`、`pyyaml~`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 pep8speaks）（✅实测（仓库 compose 文件））

### 34. ai-review

- **仓库**：https://github.com/Nikita-Filonov/ai-review ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 615
- **最近更新**：2026-11-21（28 天前，活跃）
- **状态**：活跃
- **能力点**：F6 ｜ **归属**：F · 应用形态能力
- **项目详情**：🚀 AI-powered code review tool for GitHub, GitLab, Bitbucket Cloud, Bitbucket Server, Azure DevOps and Gitea — built with LLMs like OpenAI, Claude, Gemini, Ollama, Bedrock, OpenRouter and Azure OpenAI
- **核心能力特点**：能力拆解：F6 PR 评审自动化：GitHub / GitLab / Bitbucket 多平台 AI 评审｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.11（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`readme`、`license`、`authors`、`keywords`、`maintainers`、`classifiers`、`typer`、`pyyaml`、`loguru`、`aiofiles`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 python:${PYTHON_VERSION}）；README 佐证：pip install xai-review ｜ docker run --rm -v $(pwd):/app nikitafilonov/ai-review:latest ai-review run-summary；README 佐证：pip install xai-review ｜ docker run --rm -v $(pwd):/app nikitafilonov/ai-review:latest ai-review run-summary（✅README + ✅实测（仓库 Dockerfile））

<a id="grp-dsh"></a>
## DeepSeek Harness 专属插件生态（14 项）

> 以 DSH（DeepSeek Harness）为中心的一类：插件精选列表、桌面客户端、多智能体协作插件与远程接入方案。对应《能力索引》**能力编号 F12 技能包/插件生态**（DSH 生态专用）。**选型要点**：先从 awesome-dsh-plugin 与 awesome-deepseek-harness 找现成插件；要跨设备接着用看 ds-harness-remote；要把多 Agent 组队看 dsh-agent-teams。

### 1. awesome-dsh-plugin

- **仓库**：https://github.com/awesome-dsh-plugin/awesome-dsh-plugin ｜ **许可**：CC0-1.0 ｜ **星标**：⭐ 25.8k
- **最近更新**：2026-11-28（21 天前，活跃）
- **状态**：活跃
- **能力点**：F12 K4 ｜ **归属**：F · 应用形态能力
- **项目详情**：A curated list of plugins for DeepSeek Harness (dsh) · DeepSeek Harness 插件精选列表
- **核心能力特点**：能力拆解：F12 技能包/插件生态：DeepSeek Harness（dsh）插件精选列表（/K4 生态导航）｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`@deepseek-ai/dsh-plugin-market-index`、`dsh-trust-check`、`js-yaml`、`marked`、`semver`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 2. dsh-market

- **仓库**：https://github.com/dsh-market/dsh-market ｜ **许可**：MIT ｜ **星标**：⭐ 13.7k
- **最近更新**：2026-11-28（21 天前，活跃）
- **状态**：活跃
- **能力点**：F12 ｜ **归属**：F · 应用形态能力
- **项目详情**：The plugin market inside DeepSeek Harness — browse, search, one-click install · DSH 可视化插件市场
- **核心能力特点**：能力拆解：F12 技能包/插件生态：DSH 的插件市场（设置页里搜索、安装与升级插件，并支持备份配置）｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`js-yaml@^4.3.2`、`undici@^7.30.2`、`@deepseek-ai/cordis`、`@deepseek-ai/dsh-client-runtime`、`@deepseek-ai/dsh-client-ui-primitives`、`@deepseek-ai/dsh-client-ui-settings-plugins`、`@deepseek-ai/dsh-invariants`、`@deepseek-ai/dsh-settings`、`@deepseek-ai/schemastery`、`@testing-library/react`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：makes pnpm ask before running the package's build scripts. The prebuilt ｜ **Missing tools set up for you** — if a component is missing (pnpm), the market detects it and offers a one-click automatic setup；README 佐证：makes pnpm ask before running the package's build scripts. The prebuilt ｜ **Missing tools set up for you** — if a component is missing (pnpm), the market detects it and offers a one-click automatic setup（✅README）

### 3. DeepSeek-Balance-Whale-Widget

- **仓库**：https://github.com/MeteorNOX/DeepSeek-Balance-Whale-Widget ｜ **许可**：MIT ｜ **星标**：⭐ 7.5k
- **最近更新**：2026-10-11（69 天前）
- **状态**：活跃
- **能力点**：F12 ｜ **归属**：F · 应用形态能力
- **项目详情**：DeepSeek Harness（DSH）一只住在 DSH 界面右下角的小鲸鱼娘，帮你盯着DeepSeek账户余额。QQ弹弹，支持拖拽吸附、左吸附翻转、数字滚动动画，随界面自动启用，建议直接喊来你的dsh安装
- **核心能力特点**：能力拆解：F12 技能包/插件生态：DSH 插件形态的余额挂件（界面右下角常驻显示余额、今日已用与峰谷时段，可拖动并吸附，点击后显示台词）｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Linux、Windows（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：🔑 **密钥不落配置**：密钥写入 DSH 官方凭据服务，配置文件里只存**凭据名**（如 OPENROUTER_API_KEY）；删除模型会连带清理该模型的额度模块与设置 ｜ 🧾 **订阅额度接口（kind:'quota' 模板）**：直接读厂商官方接口的「窗口已用% + 重置时间」，与上面按会话统计的额度互补。**支持一个接口返回多个窗口**（目前 OpenCode Go 为 5h / 周 / 月三窗口），逐窗口展示已用百分比与各自的紧凑重置倒计时；模板用 quota.json.windows 描述各窗口的字段路径；需配置 API Key/环境变量；README 佐证：🔑 **密钥不落配置**：密钥写入 DSH 官方凭据服务，配置文件里只存**凭据名**（如 OPENROUTER_API_KEY）；删除模型会连带清理该模型的额度模块与设置 ｜ 🧾 **订阅额度接口（kind:'quota' 模板）**：直接读厂商官方接口的「窗口已用% + 重置时间」，与上面按会话统计的额度互补。**支持一个接口返回多个窗口**（目前 OpenCode Go 为 5h / 周 / 月三窗口），逐窗口展示已用百分比与各自的紧凑重置倒计时；模板用 quota.json.windows 描述各窗口的字段路径（✅README + 📘文档）

### 4. dsh-context

- **仓库**：https://github.com/bowenliang123/dsh-context ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 5.6k
- **最近更新**：2026-11-29（20 天前，活跃）
- **状态**：活跃
- **能力点**：A12 F12 ｜ **归属**：F · 应用形态能力
- **项目详情**：DeepSeek Harness officially recommended - a context insight plugin, for context composition, evolution and Multi-Agent collaboration. DeepSeek Harness官方推荐的上下文洞察插件，透视上下文组成与演进，以及多Agent 协作与通讯。
- **核心能力特点**：能力拆解：F12 技能包/插件生态：DSH 插件形态的上下文体检（查看上下文由哪些部分构成、各占多少 Token、规则说明有没有真正发给模型，以及网页抓取返回的原文）/ A12 观测与追踪｜吸收路径：🅱
- **开发环境**：Node.js + npm/pnpm（npm 包 dsh-context） ｜ **版本要求**：Node.js ^22.19.0 || >=24.0.0（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`zod@^4.6.6`、`@deepseek-ai/cordis`、`@deepseek-ai/dsh-client-store`、`@deepseek-ai/dsh-client-ui-primitives`、`@deepseek-ai/dsh-session`、`@deepseek-ai/dsh-session-projection`、`@deepseek-ai/dsh-util-code-language`、`@deepseek-ai/dsh-util-workspace-path`、`@deepseek-ai/schemastery`、`@shikijs/langs`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 5. ds-harness-remote

- **仓库**：https://github.com/liguobao/ds-harness-remote ｜ **许可**：MIT ｜ **星标**：⭐ 4.0k
- **最近更新**：2026-11-29（20 天前，活跃）
- **状态**：活跃
- **能力点**：A6 F12 ｜ **归属**：F · 应用形态能力
- **项目详情**：基于 DeepSeek Harness 插件机制构建的远程访问方案，通过低延迟、端到端加密的 P2P 网络，支持使用 PC、移动端 和 Web 随时访问本地设备上的DSH 、CodeX、Cursor、Claude Code等工作区。 (Built on DeepSeek Harness plugins, this low-latency, end-to-end encrypted P2P solu
- **核心能力特点**：能力拆解：F12 技能包/插件生态：基于 DSH 插件机制的远程访问方案（低延迟端到端加密 P2P，PC / 移动端 / Web 随时访问本地 DSH）/ A6 会话持久化与断点续跑｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：macOS、Linux、Windows、Android、iOS（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`@deepseek-ai/schemastery@3.20.0-alpha.2`、`qrcode@^1.5.4`、`zod@^4.6.7`、`ws@^8.21.3`、`@deepseek-ai/cordis`、`@deepseek-ai/cordis-plugin-include`、`@deepseek-ai/cordis-plugin-loader`、`@deepseek-ai/dsh-api-gateway`、`@deepseek-ai/dsh-api-remote-access`、`@deepseek-ai/dsh-typert-registry`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 server、server-data）；README 佐证：Clients are available across Android, iOS, Web, and native DSH. ｜ Android | Native app | Supported | Download the APK from Releases（https://github.com/liguobao/ds-harness-remote/releases/latest）; see the Android guide（apps/android/README.md） |；README 佐证：Clients are available across Android, iOS, Web, and native DSH. ｜ Android | Native app | Supported | Download the APK from Releases（https://github.com/liguobao/ds-harness-remote/releases/latest）; see the Android guide（apps/android/README.md） |（✅README + ✅实测（仓库 compose 文件））

### 6. deepseek-harness-desktop (Tauri)

- **仓库**：https://github.com/dsh-tauri/deepseek-harness-desktop ｜ **许可**：MIT ｜ **星标**：⭐ 3.8k
- **最近更新**：2026-11-28（21 天前，活跃）
- **状态**：活跃
- **能力点**：F1 F12 ｜ **归属**：F · 应用形态能力
- **项目详情**：DSH Tauri 桌面版 | Better DSH desktop, zero environment setup, preset plugins, Windows / macOS / Linux.
- **核心能力特点**：能力拆解：F12 技能包/插件生态：DSH 的 Tauri 桌面版（零环境配置、预设插件）/ F1 多模型聊天门户｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：macOS、Linux、Windows、Android、iOS、容器化（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`@antfu/eslint-config`、`@deepseek-ai/cordis`、`@deepseek-ai/cordis-plugin-group`、`@deepseek-ai/cordis-plugin-include`、`@deepseek-ai/cordis-plugin-loader`、`@deepseek-ai/dsh-agent`、`@deepseek-ai/dsh-agent-default-model`、`@deepseek-ai/dsh-agent-loop`、`@deepseek-ai/dsh-agent-preset`、`@deepseek-ai/dsh-agent-preset-registry`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：无需手动安装 Node.js、pnpm 或 Docker；普通安装首次启动可能需要联网初始化。 ｜ 📱 **远程连接** — Android / iOS 移动端扫码连接电脑上的 DSH，支持局域网与 Cloudflare 公网隧道。；README 佐证：无需手动安装 Node.js、pnpm 或 Docker；普通安装首次启动可能需要联网初始化。 ｜ 📱 **远程连接** — Android / iOS 移动端扫码连接电脑上的 DSH，支持局域网与 Cloudflare 公网隧道。（✅README）

### 7. dsh-agent-teams

- **仓库**：https://github.com/NanmiCoder/dsh-agent-teams ｜ **许可**：MIT ｜ **星标**：⭐ 3.1k
- **最近更新**：2026-11-18（31 天前）
- **状态**：活跃
- **能力点**：A10 F12 ｜ **归属**：F · 应用形态能力
- **项目详情**：DeepSeek Harness 的 Agent Teams 多智能体协作插件，支持多个 AI Agent 组成团队，协同完成复杂任务，实现任务分配、并行执行、成员通信与团队协作。 AgentTeams plugin for DeepSeek Harness
- **核心能力特点**：能力拆解：F12 技能包/插件生态：DSH 的 Agent Teams 多智能体协作插件（组队、任务分配与并行执行）/ A10 多代理编排｜吸收路径：🅱
- **开发环境**：Node.js + npm/pnpm（npm 包 @nanmicoder/dsh-agent-teams） ｜ **版本要求**：Node.js ^22.19.0 || >=24（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：Linux、Windows（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：`@deepseek-ai/cordis`、`@deepseek-ai/dsh`、`@deepseek-ai/dsh-agent`、`@deepseek-ai/dsh-api-session-controller`、`@deepseek-ai/dsh-client-connection`、`@deepseek-ai/dsh-client-locale`、`@deepseek-ai/dsh-client-store`、`@deepseek-ai/dsh-client-ui-chat`、`@deepseek-ai/dsh-client-ui-conversation`、`@deepseek-ai/dsh-client-ui-layout`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 node:24-bookworm）；README 佐证：For an existing npm installation, open **Plugins**, check for updates, then select **0.1.31** and confirm **Update**. The desktop updater requests the selected exact plugin version. ｜ npm install --global @deepseek-ai/dsh；README 佐证：For an existing npm installation, open **Plugins**, check for updates, then select **0.1.31** and confirm **Update**. The desktop updater requests the selected exact plugin version. ｜ npm install --global @deepseek-ai/dsh（✅README + ✅实测（仓库 Dockerfile））

### 8. cc-safety-net

- **仓库**：https://github.com/kenryu42/cc-safety-net ｜ **许可**：MIT ｜ **星标**：⭐ 2.1k
- **最近更新**：2026-11-28（21 天前，活跃）
- **状态**：活跃
- **能力点**：A4 F12 ｜ **归属**：F · 应用形态能力
- **项目详情**：A pre-execution guard for AI coding agents. It blocks destructive Git and file system commands, plus common attempts to access sensitive files, before a tool call runs. Supports Amp Code, Antigravity
- **核心能力特点**：能力拆解：F12 技能包/插件生态：DSH 插件形态的危险命令守门人（执行前先解析这条命令实际要做什么，再拦截 git reset --hard、git push --force、rm -rf 以及读取 .env、SSH 私钥这类操作）/ A4 权限与审批门控｜吸收路径：🅱
- **开发环境**：Node.js + npm/pnpm（npm 包 cc-safety-net） ｜ **版本要求**：Node.js >=22（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：macOS、Linux、Windows、命令行工具（✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`@ampcode/plugin`、`@opencode-ai/plugin`、`@opencode/plugin`、`@opencode/schema`、`@types/bun`、`effect`、`jscpd`、`knip`、`lefthook`、`oxc-parser`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 oven/bun:1.4.4）；README 佐证：<sub><a href="https://ccsafetynet.com/go/deepsider?from=readme">GPT, Claude, Gemini and DeepSeek through one API key, via official channels, up to 71% off</a></sub> ｜ CC Safety Net supports these coding agent CLIs on Windows, macOS, and Linux.；需配置 API Key/环境变量；README 佐证：<sub><a href="https://ccsafetynet.com/go/deepsider?from=readme">GPT, Claude, Gemini and DeepSeek through one API key, via official channels, up to 71% off</a></sub> ｜ CC Safety Net supports these coding agent CLIs on Windows, macOS, and Linux.（✅README + ✅实测（仓库 Dockerfile） + 📘文档）

### 9. deepseek-design

- **仓库**：https://github.com/Devin-AXIS/deepseek-design ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 2.1k
- **最近更新**：2026-11-28（21 天前，活跃）
- **状态**：活跃
- **能力点**：E13 F12 ｜ **归属**：F · 应用形态能力
- **项目详情**：Independent native Design (including PPT) and Video plugins for DeepSeek Harness.
- **核心能力特点**：能力拆解：F12 技能包/插件生态：DSH 原生的 Design（含 PPT）与 Video 插件 / E13 身份保持生成｜吸收路径：🅱
- **开发环境**：Node.js + npm/pnpm（npm 包 deepseek-design-workspace） ｜ **版本要求**：Node.js >=24.9.0（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：macOS、Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`@base-ui/react`、`@daypicker/react`、`@deepseek-ai/cordis`、`@deepseek-ai/dsh-api-session-controller`、`@deepseek-ai/dsh-api-workspace-controller`、`@deepseek-ai/dsh-client-locale`、`@deepseek-ai/dsh-client-store`、`@deepseek-ai/dsh-client-ui-conversation`、`@deepseek-ai/dsh-client-ui-layout`、`@deepseek-ai/dsh-client-ui-plugin-manager`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：需要 Node.js 24.9+、npm、Bun 1.3.13，以及 DSH 0.2.2-rc.3。 ｜ Requires Node 24.9+, npm and Bun 1.3.13.；README 佐证：需要 Node.js 24.9+、npm、Bun 1.3.13，以及 DSH 0.2.2-rc.3。 ｜ Requires Node 24.9+, npm and Bun 1.3.13.（✅README）

### 10. awesome-deepseek-harness

- **仓库**：https://github.com/0xsline/awesome-deepseek-harness ｜ **许可**：CC0-1.0 ｜ **星标**：⭐ 1.4k
- **最近更新**：2026-11-06（43 天前）
- **状态**：活跃
- **能力点**：F12 K4 ｜ **归属**：F · 应用形态能力
- **项目详情**：DeepSeek Harness (DSH) ecosystem: curated plugins, tools, and infrastructure from dsh-external/hub and the public dsh-plugin topic.
- **核心能力特点**：能力拆解：F12 技能包/插件生态：DSH 生态全景（插件、工具与基建三块）/ K4 生态导航｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 11. deepseek-harness-desktop (Windows)

- **仓库**：https://github.com/ningbainb/deepseek-harness-desktop ｜ **许可**：BSD-3-Clause ｜ **星标**：⭐ 965
- **最近更新**：2026-11-28（21 天前，活跃）
- **状态**：活跃
- **能力点**：F1 F12 ｜ **归属**：F · 应用形态能力
- **项目详情**：Open-source Windows desktop client and GUI for DeepSeek Harness — zero-setup installer with Codex, plugins, skills, SSH, mobile remote access, and 11 skins.
- **核心能力特点**：能力拆解：F12 技能包/插件生态：DSH 的 Windows 桌面客户端与 GUI（零安装）/ F1 多模型聊天门户｜吸收路径：🅱
- **开发环境**：Node.js + npm/pnpm（npm 包 dsh-web-ui） ｜ **版本要求**：Node.js >=24.9.0（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：macOS、Linux、Windows（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`@deepseek-ai/dsh-error`、`lightningcss`、`playwright`、`tsdown`、`typescript`、`unrun`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：!Windows 会话主界面（website/assets/desktop-5.3.5-main.webp） ｜ **稳定性**。Windows 覆盖安装沿用原目录、会话和配置。；README 佐证：!Windows 会话主界面（website/assets/desktop-5.3.5-main.webp） ｜ **稳定性**。Windows 覆盖安装沿用原目录、会话和配置。（✅README）

### 12. dsh-union-search

- **仓库**：https://github.com/drscrewdriver/dsh-union-search ｜ **许可**：MIT ｜ **星标**：⭐ 14
- **最近更新**：2026-11-28（21 天前，活跃）
- **状态**：改名→drscrewdriver/dsh-union-search（原 drscrewdriver/dsh-free-search）
- **能力点**：F12 ｜ **归属**：F · 应用形态能力
- **项目详情**：Union web search plugin for DeepSeek Harness: free keyless engines + paid search APIs, smart routing, SearXNG multi-instance, advance_fetch DOM-to-Markdown (npm: @drscrewdriver/dsh-union-search)
- **核心能力特点**：能力拆解：F12 技能包/插件生态：DSH 插件形态的多引擎搜索（内置几十个搜索源，免费源开箱即用，某个引擎被限流时自动切换到下一个；原名 dsh-free-search）｜吸收路径：🅱
- **开发环境**：Node.js + npm/pnpm（npm 包 dsh-union-search） ｜ **版本要求**：Node.js >=20（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`@deepseek-ai/schemastery@^3.18.4`、`@joplin/turndown-plugin-gfm@^1.0.68`、`cheerio@^1.2.0`、`turndown@^7.2.4`、`@deepseek-ai/cordis`、`@deepseek-ai/dsh-settings`、`@deepseek-ai/dsh-tools`、`@types/node`、`@types/react`、`react`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：dsh 默认的搜索 provider 依赖 DeepSeek 官方 API key（DEEPSEEK_API_KEY）。如果你： ｜ **网页设置页** —— 引擎切换 + API key 配置（UI 中 key 脱敏显示"已配置"）+ 中英文切换；入口在左侧「插件」页的组件行配置（plugins.row.config，DSH 0.1.7-rc.1+）；需配置 API Key/环境变量；README 佐证：dsh 默认的搜索 provider 依赖 DeepSeek 官方 API key（DEEPSEEK_API_KEY）。如果你： ｜ **网页设置页** —— 引擎切换 + API key 配置（UI 中 key 脱敏显示"已配置"）+ 中英文切换；入口在左侧「插件」页的组件行配置（plugins.row.config，DSH 0.1.7-rc.1+）（✅README + 📘文档）

### 13. dsh-skills-manager

- **仓库**：https://github.com/BAIKAI23333/dsh-skills-manager ｜ **许可**：MIT ｜ **星标**：⭐ 5
- **最近更新**：2026-09-05（105 天前）
- **状态**：活跃
- **能力点**：F12 ｜ **归属**：F · 应用形态能力
- **项目详情**：一个方便管理skills的deepseekharness插件
- **核心能力特点**：能力拆解：F12 技能包/插件生态：DSH 插件形态的技能管家（导入与管理已有 Skill，支持按场景分组并一键切换，也能一键全关）｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：浏览器/Web（📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：pnpm exec vitest run packages/client/ui-skills-manage/tests/browser-plugin.client.spec.tsx；README 佐证：pnpm exec vitest run packages/client/ui-skills-manage/tests/browser-plugin.client.spec.tsx（✅README）

### 14. dsh-collab

- **仓库**：https://github.com/FuJackGao/dsh-collab ｜ **许可**：MIT ｜ **星标**：⭐ 4
- **最近更新**：2026-08-14（127 天前）
- **状态**：活跃
- **能力点**：A10 F12 ｜ **归属**：F · 应用形态能力
- **项目详情**：Bidirectional coding collaboration between Codex and DeepSeek Harness: Codex leads, DeepSeek writes code, Codex reviews. Includes a local marketplace plugin, an MCP server (stdio + Streamable HTTP), a
- **核心能力特点**：能力拆解：F12 技能包/插件生态：Codex 与 DeepSeek Harness 的双向编码协作（一方主导、另一方执行）/ A10 多代理编排｜吸收路径：🅳读源码
- **开发环境**：Node.js + npm / pnpm ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Windows（📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：1. 在 https://platform.openai.com/settings/organization/tunnels 创建隧道（需组织上下文），创建 Runtime API key； ｜ Codex Desktop Windows 本地市场技能注入 bug（见上，MCP 通道不受影响）；需配置 API Key/环境变量；README 佐证：1. 在 https://platform.openai.com/settings/organization/tunnels 创建隧道（需组织上下文），创建 Runtime API key； ｜ Codex Desktop Windows 本地市场技能注入 bug（见上，MCP 通道不受影响）（✅README + 📘文档）

<a id="grp-market"></a>
## 插件市场与技能注册表（17 项）

> 「去哪儿找插件、怎么分发」的一类：各客户端的官方与社区插件市场、技能注册表与跨客户端同步工具。对应《能力索引》**能力编号 F12 技能包/插件生态**（分发侧）。**选型要点**：Claude 系看 claude-plugins-community 与 buildwithclaude；跨客户端同步用 skillshare；企业内自建注册中心看 skillhub 与 AgenticResourceRegistry。

### 1. skills

- **仓库**：https://github.com/mattpocock/skills ｜ **许可**：MIT ｜ **星标**：⭐ 345.7k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：F12 ｜ **归属**：F · 应用形态能力
- **项目详情**：Skills for Real Engineers. Straight from my .agents directory.
- **核心能力特点**：能力拆解：F12 技能包/插件生态：Matt Pocock 的日常 Agent 技能集，面向真实工程而非 vibe coding：技能小而可组合、适配任意模型；以 /grill-me、/grill-with-docs 让 Agent 先追问、对齐需求再动手，可经插件市场或 npx skills 装进 Claude Code、Codex 等。｜吸收路径：🅰
- **开发环境**：POSIX shell / Bash ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`@changesets/changelog-github`、`@changesets/cli`、`yaml`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 2. ruflo

- **仓库**：https://github.com/ruvnet/ruflo ｜ **许可**：MIT ｜ **星标**：⭐ 84.2k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：A10 F12 ｜ **归属**：F · 应用形态能力
- **项目详情**：🌊 The original agent harness. Deploy intelligent multi-player swarms, coordinate autonomous workflows, and build conversational AI systems. Features adaptive memory, self-learning intelligence, federation, vector RAG integration, and native Claude Code / Codex / Hermes and many more Integrated
- **核心能力特点**：能力拆解：F12 技能包/插件生态：面向 Claude Code / Codex 的 Agent 元 harness 插件：npx init 把 98 个 Agent 定义、30 个技能、钩子、记忆与 MCP 服务装进项目，以 swarm 命令编排多 Agent 协作，也可经 Claude Code 插件市场安装 / A10 多代理编排｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.11（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、服务端、MCP 服务端、ARM、CUDA/ROCm、Windows、macOS（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：CUDA/ROCm 加速环境（📘文档）
- **运行环境 · 部署要求**：README 佐证：macOS / Linux / WSL / Git-Bash:** ｜ One-line install (POSIX shells only — see Windows note below)；需配置 API Key/环境变量；README 佐证：macOS / Linux / WSL / Git-Bash:** ｜ One-line install (POSIX shells only — see Windows note below)（✅README + 📘文档）

### 3. claude-plugins-official

- **仓库**：https://github.com/anthropics/claude-plugins-official ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 48.5k
- **最近更新**：2026-11-28（21 天前，活跃）
- **状态**：活跃
- **能力点**：F12 ｜ **归属**：F · 应用形态能力
- **项目详情**：Official, Anthropic-managed directory of high quality Claude Code Plugins.
- **核心能力特点**：能力拆解：F12 技能包/插件生态：Anthropic 官方维护的 Claude 插件目录｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`@modelcontextprotocol/sdk`、`discord.js`（✅实测（仓库 package.json dependencies））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 4. pm-skills

- **仓库**：https://github.com/phuryn/pm-skills ｜ **许可**：MIT ｜ **星标**：⭐ 28.4k
- **最近更新**：2026-11-08（41 天前）
- **状态**：活跃
- **能力点**：F12 ｜ **归属**：F · 应用形态能力
- **项目详情**：PM Skills Marketplace: 100+ agentic skills, commands, and plugins — from discovery to strategy, execution, launch, and growth.
- **核心能力特点**：能力拆解：F12 技能包/插件生态：产品经理向的 Agent 技能市场（100+ 技能 / 命令 / 插件）｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.11–3.13（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Windows（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：test-scenarios — Test scenarios: happy paths, edge cases, error handling ｜ /test-scenarios — Generate test scenarios from user stories；README 佐证：test-scenarios — Test scenarios: happy paths, edge cases, error handling ｜ /test-scenarios — Generate test scenarios from user stories（✅README）

### 5. clawhub

- **仓库**：https://github.com/openclaw/clawhub ｜ **许可**：MIT ｜ **星标**：⭐ 9.6k
- **最近更新**：2026-11-28（21 天前，活跃）
- **状态**：活跃
- **能力点**：B2 F12 ｜ **归属**：F · 应用形态能力
- **项目详情**：Skill + Plugin Registry for OpenClaw
- **核心能力特点**：能力拆解：F12 技能包/插件生态：OpenClaw 的 Skill + Plugin 注册表（客户端内置的市场）/ B2 MCP 网关与治理｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.12.16（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、CUDA/ROCm、macOS（✅实测（CI 工作流） + ✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`@auth/core@0.41.3`、`@convex-dev/auth@0.0.98`、`@convex-dev/migrations@0.3.8`、`@convex-dev/rate-limiter@0.4.3`、`@convex-dev/workpool@0.4.15`、`@fontsource-variable/instrument-sans@5.3.0`、`@fontsource/bricolage-grotesque@5.3.0`、`@fontsource/ibm-plex-mono@5.3.0`、`@fontsource/noto-sans-sc@5.3.1`、`@monaco-editor/react@4.7.0`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：OPENAI_API_KEY: embeddings for search + indexing. ｜ description: Capture and automate macOS UI with the Peekaboo CLI.；README 佐证：OPENAI_API_KEY: embeddings for search + indexing. ｜ description: Capture and automate macOS UI with the Peekaboo CLI.（✅README）

### 6. agent-skills (tech-leads)

- **仓库**：https://github.com/tech-leads-club/agent-skills ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 7.2k
- **最近更新**：2026-11-27（22 天前，活跃）
- **状态**：活跃
- **能力点**：F12 ｜ **归属**：F · 应用形态能力
- **项目详情**：The secure, validated skill registry for professional AI coding agents. Extend Antigravity, Claude Code, Cursor, Copilot and more with absolute confidence.
- **核心能力特点**：能力拆解：F12 技能包/插件生态：经过安全校验的专业 Agent 技能注册表｜吸收路径：🅱
- **开发环境**：Node.js + npm/pnpm（npm 包 @tech-leads-club/agent-skills-monorepo） ｜ **版本要求**：Node.js >=24（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`@eslint/js`、`@modelcontextprotocol/inspector`、`@nx/devkit`、`@nx/esbuild`、`@nx/eslint`、`@nx/eslint-plugin`、`@nx/jest`、`@nx/js`、`@nx/next`、`@nx/node`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 mcr.microsoft.com/playwright:v1.62.1-noble）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：npm install -g @tech-leads-club/agent-skills；README 佐证：npm install -g @tech-leads-club/agent-skills（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 7. claude-plugins-community

- **仓库**：https://github.com/anthropics/claude-plugins-community ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 5.0k
- **最近更新**：2026-11-23（26 天前，活跃）
- **状态**：活跃
- **能力点**：F12 ｜ **归属**：F · 应用形态能力
- **项目详情**：Community plugin marketplace for Claude Cowork and Claude Code. Read-only mirror — submit plugins at clau.de/plugin-directory-submission.
- **核心能力特点**：能力拆解：F12 技能包/插件生态：Claude Cowork 与 Claude Code 的社区插件市场（官方只读镜像）｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 8. AgenticResourceRegistry

- **仓库**：https://github.com/AgenticResourceRegistry/AgenticResourceRegistry ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 4.2k
- **最近更新**：2026-11-15（34 天前）
- **状态**：活跃
- **能力点**：F12 ｜ **归属**：F · 应用形态能力
- **项目详情**：Share and discover coding agent resources across your team. Self-hosted, Apache 2.0, works with Claude Code, Kiro, Cursor, Codex, Pi and more.
- **核心能力特点**：能力拆解：F12 技能包/插件生态：团队内共享与发现编码 Agent 资源（技能、命令与插件的统一目录）｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包），构建后端 hatchling ｜ **版本要求**：>=3.11（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：macOS、Linux、Windows、容器化、Kubernetes（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`keywords`、`classifiers`、`typer`、`click`、`rich`、`pyyaml`、`questionary`、`docker`、`asyncpg`、`packaging`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 apidata、chdata、grafanadata、observal-api、observal-clickhouse）；README 佐证：**Centralize resources into one platform:** Store Skills, MCP clients, hooks, prompts, agent files and sandboxes in one registry. ｜ macOS / Linux；README 佐证：**Centralize resources into one platform:** Store Skills, MCP clients, hooks, prompts, agent files and sandboxes in one registry. ｜ Windows (PowerShell)（✅README + ✅实测（仓库 compose 文件））

### 9. buildwithclaude

- **仓库**：https://github.com/davepoon/buildwithclaude ｜ **许可**：MIT ｜ **星标**：⭐ 3.8k
- **最近更新**：2026-11-28（21 天前，活跃）
- **状态**：活跃
- **能力点**：F12 ｜ **归属**：F · 应用形态能力
- **项目详情**：A single hub to find Claude Skills, Agents, Commands, Hooks, Plugins, and Marketplace collections to extend Claude Code, Claude Desktop, Agent SDK and OpenClaw
- **核心能力特点**：能力拆解：F12 技能包/插件生态：Claude 生态一站式目录（Skills / Agents / Commands / Hooks / Plugins / 市场）｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：`ajv@^8.17.1`、`ajv-formats@^3.0.1`、`chalk@^5.4.1`、`glob@^11.0.3`、`gray-matter@^4.0.3`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 base、node:20-alpine）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：The platform indexes plugins from the broader Claude Code ecosystem:；README 佐证：The platform indexes plugins from the broader Claude Code ecosystem:（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 10. agent-skills-platform

- **仓库**：https://github.com/FrancyJGLisboa/agent-skills-platform ｜ **许可**：MIT ｜ **星标**：⭐ 2.4k
- **最近更新**：2026-09-15（95 天前）
- **状态**：活跃
- **能力点**：F12 ｜ **归属**：F · 应用形态能力
- **项目详情**：Build tested agent skills and govern their lifecycle through a user-defined marketplace: evidence, discovery, updates, rollback, quarantine, and 17-platform distribution.
- **核心能力特点**：能力拆解：F12 技能包/插件生态：Agent 技能的构建与生命周期治理平台（可自定义市场）｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.10–3.14（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Windows（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`yfinance`、`pandas`、`numpy`、`ta-lib`、`matplotlib`、`plotly`、`pytest`、`pytest-cov`、`black`、`mypy`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：Agent Skills Platform ｜ Website（https://francyjglisboa.github.io/agent-skills-platform/） ·；README 佐证：Agent Skills Platform ｜ Website（https://francyjglisboa.github.io/agent-skills-platform/） ·（✅README）

### 11. superpowers-marketplace

- **仓库**：https://github.com/obra/superpowers-marketplace ｜ **许可**：MIT ｜ **星标**：⭐ 1.3k
- **最近更新**：2026-11-22（27 天前，活跃）
- **状态**：活跃
- **能力点**：F12 ｜ **归属**：F · 应用形态能力
- **项目详情**：Curated Claude Code plugin marketplace
- **核心能力特点**：能力拆解：F12 技能包/插件生态：Claude Code 的精选插件市场｜吸收路径：🅱
- **开发环境**：（仓库无语言元数据，以官方仓库声明为准） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：Categories:** Journaling, Memory, MCP；README 佐证：Categories:** Journaling, Memory, MCP（✅README）

### 12. gptaku_plugins

- **仓库**：https://github.com/fivetaku/gptaku_plugins ｜ **许可**：MIT ｜ **星标**：⭐ 1.3k
- **最近更新**：2026-11-23（26 天前，活跃）
- **状态**：活跃
- **能力点**：F12 ｜ **归属**：F · 应用形态能力
- **项目详情**：A Claude Code plugin marketplace for people who want to become AI Native
- **核心能力特点**：能力拆解：F12 技能包/插件生态：面向 Claude Code 的社区插件市场｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Windows、macOS、浏览器/Web（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：Hit a WAF, 403, CAPTCHA, or login wall? It escalates through public API readers, syndication gateways, TLS impersonation, and a real headless browser, trying each until one gets through. No API keys. ｜ <td>A blocked public page, empty HTML, or platform-specific web content</td>；需配置 API Key/环境变量；README 佐证：Hit a WAF, 403, CAPTCHA, or login wall? It escalates through public API readers, syndication gateways, TLS impersonation, and a real headless browser, trying each until one gets through. No API keys. ｜ <td>A blocked public page, empty HTML, or platform-specific web content</td>（✅README + 📘文档）

### 13. binance-skills-hub

- **仓库**：https://github.com/binance/binance-skills-hub ｜ **许可**：未检出 ｜ **星标**：⭐ 1.2k
- **最近更新**：2026-11-12（37 天前）
- **状态**：活跃
- **能力点**：F12 ｜ **归属**：F · 应用形态能力
- **项目详情**：Binance Skills Hub is an open skills marketplace that gives AI agents native access to crypto
- **核心能力特点**：能力拆解：F12 技能包/插件生态：开放技能市场（Skills Hub）｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：`requests`、`opencv-python`、`pyzbar`、`Pillow`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 14. power-platform-skills

- **仓库**：https://github.com/microsoft/power-platform-skills ｜ **许可**：MIT ｜ **星标**：⭐ 1.2k
- **最近更新**：2026-11-28（21 天前，活跃）
- **状态**：活跃
- **能力点**：F12 ｜ **归属**：F · 应用形态能力
- **项目详情**：A plugin marketplace for GitHub Copilot and other AI agents that provides Power Platform development plugins, including reusable skills, agents, and commands for building and deploying solutions.
- **核心能力特点**：能力拆解：F12 技能包/插件生态：面向 GitHub Copilot 与其他 Agent 的 Power Platform 插件市场｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Linux、Windows、macOS（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：Power Platform Skills ｜ Plugins from Microsoft that teach AI assistants, such as GitHub Copilot and Claude Code, to build on Power Platform.；README 佐证：Power Platform Skills ｜ Plugins from Microsoft that teach AI assistants, such as GitHub Copilot and Claude Code, to build on Power Platform.（✅README）

### 15. n-skills

- **仓库**：https://github.com/numman-ali/n-skills ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 1.1k
- **最近更新**：2026-09-12（98 天前）
- **状态**：活跃
- **能力点**：F12 ｜ **归属**：F · 应用形态能力
- **项目详情**：Curated plugin marketplace for AI agents - works with Claude Code, Codex, and openskills
- **核心能力特点**：能力拆解：F12 技能包/插件生态：兼容 Claude Code / Codex / 开放标准的插件市场｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`yaml`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：npm i -g openskills ｜ ├── cross-platform.md      # Multi-agent compatibility；README 佐证：npm i -g openskills ｜ ├── cross-platform.md      # Multi-agent compatibility（✅README）

### 16. mcp-marketplace (Cline)

- **仓库**：https://github.com/cline/mcp-marketplace ｜ **许可**：MIT ｜ **星标**：⭐ 801
- **最近更新**：2025-06-24（543 天前，停更风险）
- **状态**：停更543天
- **能力点**：B1 F12 ｜ **归属**：F · 应用形态能力
- **项目详情**：This is the official repository for submitting MCP servers to be included in Cline's MCP Marketplace. If you’ve built an MCP server and want it to be discoverable and easily installable by millions of
- **核心能力特点**：能力拆解：F12 技能包/插件生态：Cline 官方的 MCP 服务器提交仓库（客户端内置市场）/ B1 MCP 服务端开发（⚠️ 2025-06 后停更）｜吸收路径：🅱
- **开发环境**：（仓库无语言元数据，以官方仓库声明为准） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 17. cc-marketplace

- **仓库**：https://github.com/ananddtyagi/cc-marketplace ｜ **许可**：未检出 ｜ **星标**：⭐ 689
- **最近更新**：2026-01-18（335 天前，停更风险）
- **状态**：停更335天
- **能力点**：F12 ｜ **归属**：F · 应用形态能力
- **项目详情**：Marketplace repo for Claude Code Plugins
- **核心能力特点**：能力拆解：F12 技能包/插件生态：Claude Code 插件市场仓库（提交与分发机制）｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

<a id="grp-skill"></a>
## 技能包与客户端扩展（64 项）

> 「拿来就用」的一类：成套技能包、通用插件，以及把 Agent 装进 IDE / 桌面 / 笔记软件的扩展。对应《能力索引》**能力编号 F12 技能包/插件生态**（使用侧）。**选型要点**：工程通用技能看 addyosmani/agent-skills 与 ECC；省 token 看 context-mode 这类本地插件；装进既有软件看 claudian（Obsidian）、claude-code-plus（JetBrains）。

### 1. rea

- **仓库**：https://github.com/morluto/rea ｜ **许可**：MIT ｜ **星标**：⭐ 497.6k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：B10 F12 ｜ **归属**：F · 应用形态能力
- **项目详情**：Reverse engineer anything, Reimagine everything. RE anything from app behavior down to native binaries. Discord: https://discord.gg/reatools
- **核心能力特点**：能力拆解：F12 技能包/插件生态：逆向分析技能包：让编码代理检查原生程序、脚本应用与站点，解释功能实现并给出证据，再产出可用的复刻代码。 / B10 语义代码工具｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：macOS、Linux、Windows、Android、命令行工具（✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：Aegis: rebuild an Android app's login codes ｜ assemblies, Android apps, firmware, and recorded runtime and network activity.；README 佐证：Aegis: rebuild an Android app's login codes ｜ assemblies, Android apps, firmware, and recorded runtime and network activity.（✅README）

### 2. superpowers

- **仓库**：https://github.com/obra/superpowers ｜ **许可**：MIT ｜ **星标**：⭐ 326.4k（较 11-20 +4682）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：F12 ｜ **归属**：F · 应用形态能力
- **项目详情**：An agentic skills framework & software development methodology that works.
- **核心能力特点**：能力拆解：F12 成套开发工作流技能｜吸收路径：🅳/🅲
- **开发环境**：POSIX shell / Bash ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 3. ECC

- **仓库**：https://github.com/affaan-m/ECC ｜ **许可**：MIT ｜ **星标**：⭐ 312.6k
- **最近更新**：2026-11-23（26 天前，活跃）
- **状态**：活跃
- **能力点**：A11 F12 ｜ **归属**：F · 应用形态能力
- **项目详情**：The agent harness performance optimization system. Skills, instincts, memory, security, and research-first development for Claude Code, Codex, Opencode, Cursor and beyond.
- **核心能力特点**：能力拆解：F12 技能包/插件生态：Agent harness 性能优化系统（技能 + 本能 + 记忆 + 安全四件套）/ A11 提示自动优化｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.11–3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Windows（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：Hooks and memory |     Runtime | Enforcement, session summaries, continuous learning, instincts, and context controls | ｜ The universal package requires Node.js 18 or newer. Claude plugin setup also；需配置 API Key/环境变量；README 佐证：Hooks and memory |     Runtime | Enforcement, session summaries, continuous learning, instincts, and context controls | ｜ The universal package requires Node.js 18 or newer. Claude plugin setup also（✅README + 📘文档）

### 4. andrej-karpathy-skills

- **仓库**：https://github.com/multica-ai/andrej-karpathy-skills ｜ **许可**：未检出 ｜ **星标**：⭐ 240.7k
- **最近更新**：2026-04-20（243 天前，停更风险）
- **状态**：停更243天
- **能力点**：F12 ｜ **归属**：F · 应用形态能力
- **项目详情**：A single CLAUDE.md file to improve Claude Code behavior, derived from Andrej Karpathy's observations on LLM coding pitfalls.
- **核心能力特点**：能力拆解：F12 技能包/插件生态：单个 CLAUDE.md 规则文件：提炼 Karpathy 对 LLM 编码缺陷的四原则（先思考再写、最简实现、外科手术式修改、目标驱动验证），直接改进 Claude Code 行为。｜吸收路径：🅳读源码
- **开发环境**：（仓库无语言元数据，以官方仓库声明为准） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：Check out my new project Multica（https://github.com/multica-ai/multica） — an open-source platform for running and managing coding agents with reusable skills. ｜ No error handling for impossible scenarios；README 佐证：Check out my new project Multica（https://github.com/multica-ai/multica） — an open-source platform for running and managing coding agents with reusable skills. ｜ No error handling for impossible scenarios（✅README）

### 5. ponytail

- **仓库**：https://github.com/DietrichGebert/ponytail ｜ **许可**：MIT ｜ **星标**：⭐ 210.8k
- **最近更新**：2026-12-13（6 天前，活跃）
- **状态**：活跃
- **能力点**：F12 ｜ **归属**：F · 应用形态能力
- **项目详情**：Makes your AI agent think like the laziest senior dev in the room. The best code is the code you never wrote.
- **核心能力特点**：能力拆解：F12 技能包/插件生态：编码 Agent 技能：让模型按「最懒资深工程师」原则只写必要代码且不砍校验/安全/可访问性，附变更评审与全仓审计命令、任务成本与代码复用统计面板，有同仓对比基准。｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Windows（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 6. agency-agents

- **仓库**：https://github.com/msitarzewski/agency-agents ｜ **许可**：MIT ｜ **星标**：⭐ 174.4k
- **最近更新**：2026-12-03（16 天前，活跃）
- **状态**：活跃
- **能力点**：F12 K3 ｜ **归属**：F · 应用形态能力
- **项目详情**：A complete AI agency at your fingertips - From frontend wizards to Reddit community ninjas, from whimsy injectors to reality checkers. Each agent is a specialized expert with personality, processes, and proven deliverables.
- **核心能力特点**：能力拆解：F12 技能包/插件生态：AI Agent 人设库：按职能分类的专家角色 Markdown（含身份、工作流、交付物、成功指标），桌面 App 或脚本一键安装进 Claude Code、Cursor、Codex 等十余个编码工具。 / K3 提示词库｜吸收路径：🅳读源码
- **开发环境**：POSIX shell / Bash ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Linux、macOS、Android、iOS、浏览器/Web（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：brew install --cask msitarzewski/agency-agents/agency-agents ｜ 📱 Mobile App Builder（engineering/engineering-mobile-app-builder.md） | iOS/Android, React Native, Flutter | Native and cross-platform mobile applications |；README 佐证：brew install --cask msitarzewski/agency-agents/agency-agents ｜ 📱 Mobile App Builder（engineering/engineering-mobile-app-builder.md） | iOS/Android, React Native, Flutter | Native and cross-platform mobile applications |（✅README）

### 7. ui-ux-pro-max-skill

- **仓库**：https://github.com/nextlevelbuilder/ui-ux-pro-max-skill ｜ **许可**：MIT ｜ **星标**：⭐ 163.0k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：F12 ｜ **归属**：F · 应用形态能力
- **项目详情**：An AI skill that provides design intelligence for building professional UI/UX across multiple platforms.
- **核心能力特点**：能力拆解：F12 技能包/插件生态：设计智能技能包：为编码 Agent 生成设计系统，内含行业推理规则、UI 风格与配色/字体配对库、反模式清单，覆盖 React、Flutter、SwiftUI 等多种技术栈与仪表盘图表建议。｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：移动端（✅实测（GitHub topics））
- **运行环境 · 依赖项**：`pytest`、`pytest-cov`、`pytest-mock`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 8. taste-skill

- **仓库**：https://github.com/Leonxlnx/taste-skill ｜ **许可**：MIT ｜ **星标**：⭐ 122.7k
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：F12 ｜ **归属**：F · 应用形态能力
- **项目详情**：Agent skills that give coding agents taste: art direction, reference images and a browser check instead of generic AI pages
- **核心能力特点**：能力拆解：F12 技能包/插件生态：给编码 Agent 的「审美」技能（美术指导、参考图与浏览）｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：Everything is a plain Node 22+ script in the skill folder; none installs anything.；README 佐证：Everything is a plain Node 22+ script in the skill folder; none installs anything.（✅README）

### 9. agent-skills (addyosmani)

- **仓库**：https://github.com/addyosmani/agent-skills ｜ **许可**：MIT ｜ **星标**：⭐ 121.0k
- **最近更新**：2026-11-24（25 天前，活跃）
- **状态**：活跃
- **能力点**：F12 ｜ **归属**：F · 应用形态能力
- **项目详情**：Production-grade engineering skills for AI coding agents.
- **核心能力特点**：能力拆解：F12 技能包/插件生态：生产级工程技能集（面向真实项目交付的技能写法）｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 10. scientific-agent-skills

- **仓库**：https://github.com/K-Dense-AI/scientific-agent-skills ｜ **许可**：MIT ｜ **星标**：⭐ 58.7k
- **最近更新**：2026-11-23（26 天前，活跃）
- **状态**：活跃
- **能力点**：F12 ｜ **归属**：F · 应用形态能力
- **项目详情**：Turn any AI agent into an AI Scientist. The #1 Agent Skills library for science, used by 250,000+ scientists worldwide. 177 ready-to-use validated skills plus 100+ scientific databases covering biolog
- **核心能力特点**：能力拆解：F12 技能包/插件生态：把任意 AI Agent 变成 AI 科学家（科研技能包）｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：>=3.13（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、CUDA/ROCm、Windows、macOS（✅实测（CI 工作流） + ✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`cisco-ai-skill-scanner`、`pytest`、`python-dotenv`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：🧠 Healthcare AI & Biosignal Research - EHR and model research, physiological signal analysis, and retrospective validation—not patient-specific diagnosis, treatment, alarms, or deployment decisions ｜ 🧰 Agent Platforms & Infrastructure - Build on Pi with SDK, RPC, extensions, custom providers/models, packages, TUI components, and session tooling；README 佐证：🧠 Healthcare AI & Biosignal Research - EHR and model research, physiological signal analysis, and retrospective validation—not patient-specific diagnosis, treatment, alarms, or deployment decisions ｜ 🧰 Agent Platforms & Infrastructure - Build on Pi with SDK, RPC, extensions, custom providers/models, packages, TUI components, and session tooling（✅README）

### 11. agentic-awesome-skills

- **仓库**：https://github.com/sickn33/agentic-awesome-skills ｜ **许可**：MIT ｜ **星标**：⭐ 50.5k
- **最近更新**：2026-11-28（21 天前，活跃）
- **状态**：活跃
- **能力点**：F12 ｜ **归属**：F · 应用形态能力
- **项目详情**：3,000+ reusable AI agent skills for Claude Code, Codex, Cursor and Gemini CLI. AAS Core adds local catalog discovery, agent-owned selection and plan preview. CLI, MCP and plugins.
- **核心能力特点**：能力拆解：F12 技能包/插件生态：3000+ 可复用 Agent 技能（Claude Code / Codex / Cursor）｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.10–3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、CUDA/ROCm、Windows、macOS、Android、iOS（✅实测（CI 工作流） + ✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`@modelcontextprotocol/sdk`、CUDA/ROCm 加速环境（✅实测（仓库 package.json dependencies） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：AAS API Platform Builder | 10 | API design, OpenAPI contracts, auth, security, load tests, and observability. | ｜ Windows context and truncation recovery（docs/users/windows-truncation-recovery.md）；README 佐证：AAS API Platform Builder | 10 | API design, OpenAPI contracts, auth, security, load tests, and observability. | ｜ Windows context and truncation recovery（docs/users/windows-truncation-recovery.md）（✅README）

### 12. skills (vercel-labs)

- **仓库**：https://github.com/vercel-labs/skills ｜ **许可**：MIT ｜ **星标**：⭐ 44.0k
- **最近更新**：2026-12-17（2 天前，活跃）
- **状态**：活跃
- **能力点**：F12 K4 ｜ **归属**：F · 应用形态能力
- **项目详情**：The open agent skills tool - npx skills
- **核心能力特点**：能力拆解：F12 技能包/插件生态：开放 Agent Skills 生态的 CLI：从 skills.sh 发现并安装 Skill 到 Claude Code/Codex/Cursor/OpenCode 等 75+ Agent，支持查找/锁定安装/同步/更新/移除与初始化模板。 / K4 生态导航｜吸收路径：🅰
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 13. agents (wshobson)

- **仓库**：https://github.com/wshobson/agents ｜ **许可**：MIT ｜ **星标**：⭐ 43.0k
- **最近更新**：2026-11-24（25 天前，活跃）
- **状态**：活跃
- **能力点**：F12 ｜ **归属**：F · 应用形态能力
- **项目详情**：Plugins, agents, skills, and commands for Claude Code, Codex CLI, Cursor, OpenCode, Antigravity CLI, GitHub Copilot, and Pi, written once in Markdown and adapted to each tool by generators with valida
- **核心能力特点**：能力拆解：F12 技能包/插件生态：跨客户端的插件 / Agent / 技能 / 命令合集（Claude Code、Codex、Cursor、OpenCode 等）｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Linux、CUDA/ROCm（✅实测（CI 工作流） + ✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`defusedxml`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：External memory integration；README 佐证：External memory integration（✅README）

### 14. oh-my-claudecode

- **仓库**：https://github.com/Yeachan-Heo/oh-my-claudecode ｜ **许可**：MIT ｜ **星标**：⭐ 41.3k
- **最近更新**：2026-12-13（6 天前，活跃）
- **状态**：活跃
- **能力点**：A10 F12 ｜ **归属**：F · 应用形态能力
- **项目详情**：Teams-first Multi-agent orchestration for Claude Code
- **核心能力特点**：能力拆解：F12 技能包/插件生态：Claude Code 多代理编排插件（另有 npm CLI oh-my-claude-sisyphus）：/autopilot 按阶段配置档依次推进 ralplan、execution 并可接 ralph、qa 环节，自带技能与子代理，另有面向 Codex 的姊妹版 oh-my-codex / A10 多代理编排｜吸收路径：🅰
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Linux、Windows、macOS（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`swebench`、`anthropic`、`datasets`、`pytest`、`pytest-asyncio`、`pandas`、`numpy`、`matplotlib`、`seaborn`、`jsonlines`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 analysis、claude-config、swe-bench-net、swe-bench-runner）；README 佐证：npm i -g oh-my-claude-sisyphus@latest ｜ **Terminal CLI commands**: run omc ... from your shell after installing the npm/runtime path (npm i -g oh-my-claude-sisyphus@latest) or from a local checkout.；需配置 API Key/环境变量；README 佐证：npm i -g oh-my-claude-sisyphus@latest ｜ **Terminal CLI commands**: run omc ... from your shell after installing the npm/runtime path (npm i -g oh-my-claude-sisyphus@latest) or from a local checkout.（✅README + ✅实测（仓库 compose 文件） + 📘文档）

### 15. context-mode

- **仓库**：https://github.com/mksglu/context-mode ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 34.6k
- **最近更新**：2026-11-29（20 天前，活跃）
- **状态**：活跃
- **能力点**：A7 F12 ｜ **归属**：F · 应用形态能力
- **项目详情**：Free, local plugin that keeps tool output out of your coding agent's context window. Sandbox and SQLite FTS5 search, 99% fewer bytes in context. Works with Claude Code, Codex, Pi, OMP, OpenCode, Gemin
- **核心能力特点**：能力拆解：F12 技能包/插件生态：把工具输出挡在上下文窗口之外的本地插件（省 token 的通用做法）/ A7 上下文压缩与仓库级上下文｜吸收路径：🅱
- **开发环境**：Node.js + npm/pnpm（npm 包 context-mode） ｜ **版本要求**：Node.js >=24.15.0（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：Linux、Windows、macOS（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`@clack/prompts`、`@modelcontextprotocol/sdk`、`@modelcontextprotocol/server`、`@types/node`、`esbuild`、`htmlparser2`、`toml-eslint-parser`、`typescript`、`zod`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：The plugin needs Node 24.15.0 or later, from the engines field in package.json（package.json）. On Windows, add Git for Windows: the shell tools run in Git Bash, and doctor checks for it. ｜ npm i -g context-mode；README 佐证：The plugin needs Node 24.15.0 or later, from the engines field in package.json（package.json）. On Windows, add Git for Windows: the shell tools run in Git Bash, and doctor checks for it. ｜ npm i -g context-mode（✅README）

### 16. claude-code-templates

- **仓库**：https://github.com/davila7/claude-code-templates ｜ **许可**：MIT ｜ **星标**：⭐ 34.2k（较 11-20 +248）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：F12 K4 ｜ **归属**：F · 应用形态能力
- **项目详情**：Open-source registry and CLI for Claude Code components: agents, commands, skills, hooks, MCPs, settings and mods
- **核心能力特点**：能力拆解：F12/K4 CC 组件脚手架（agents/commands/MCP）｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.11–3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、命令行工具、CUDA/ROCm、浏览器/Web（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`@clack/core@^1.4.3`、`@clack/prompts@^1.5.1`、`boxen@^5.1.2`、`chalk@^4.1.2`、`chokidar@^3.5.3`、`commander@^11.1.0`、`express@^4.18.2`、`fs-extra@^11.1.1`、`gradient-string@^2.0.2`、`inquirer@^8.2.6`、PostgreSQL（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 node:22-alpine、node:22-bookworm）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：npx claude-code-templates@latest --mcp database/postgresql-integration ｜ **MCPs** | 119 | External service integrations | GitHub, PostgreSQL, Stripe, Supabase, Sentry |；README 佐证：npx claude-code-templates@latest --mcp database/postgresql-integration ｜ **MCPs** | 119 | External service integrations | GitHub, PostgreSQL, Stripe, Supabase, Sentry |（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 17. huashu-design

- **仓库**：https://github.com/alchaincyf/huashu-design ｜ **许可**：MIT ｜ **星标**：⭐ 32.4k
- **最近更新**：2026-12-10（9 天前，活跃）
- **状态**：活跃
- **能力点**：B9 E1 F12 ｜ **归属**：F · 应用形态能力
- **项目详情**：Huashu Design 3.4 · 在 agent 里打一句话，拿回能交付的设计：网页 / App 原型 / App Store 宣传图 / 小红书图文 / 可编辑 PPTX / 动画 / 信息图 · 六个候选挑三个方向 · 92 种带样张的风格库 · 该是图的地方放真图 · HTML-native design skill for Claude Code, Codex, Cursor & any agent
- **核心能力特点**：能力拆解：F12 技能包/插件生态：设计交付 Skill：一句话产出可交付的网页/App 原型/宣传图/PPTX/信息图，六候选挑三方向 + 92 种带样张风格库，跨 Claude Code/Cursor/Codex/OpenClaw。 / B9 Office 文档生成 / E1 可控图像生成管线｜吸收路径：🅰
- **开发环境**：浏览器 + 静态托管 ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 18. claude-skills (alirezarezvani)

- **仓库**：https://github.com/alirezarezvani/claude-skills ｜ **许可**：MIT ｜ **星标**：⭐ 30.6k
- **最近更新**：2026-11-27（22 天前，活跃）
- **状态**：活跃
- **能力点**：F12 ｜ **归属**：F · 应用形态能力
- **项目详情**：410 Claude Code skills & agent skills & plugins (120+ Agents, custom commands, 410+ skills, customizable references, scripts)for Claude Code, Codex, Gemini CLI, Cursor, and 8 more coding agents — engi
- **核心能力特点**：能力拆解：F12 技能包/插件生态：410 个 Claude Code 技能与插件（含 120+ 自定义 Agent）｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.11–3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 alpine:3.19、golang:1.22）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：Platform or AI engineer | engineering-advanced-skills | Agent design, RAG, MCP servers, CI/CD, observability, SLOs, evals | ｜ **Python tools** — 824 CLI scripts (all stdlib-only, zero pip installs)；README 佐证：Platform or AI engineer | engineering-advanced-skills | Agent design, RAG, MCP servers, CI/CD, observability, SLOs, evals | ｜ **Python tools** — 824 CLI scripts (all stdlib-only, zero pip installs)（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 19. claude-hud

- **仓库**：https://github.com/jarrodwatts/claude-hud ｜ **许可**：MIT ｜ **星标**：⭐ 29.3k
- **最近更新**：2026-11-23（26 天前，活跃）
- **状态**：活跃
- **能力点**：F12 ｜ **归属**：F · 应用形态能力
- **项目详情**：A Claude Code plugin that shows what's happening - context usage, active tools, running agents, and todo progress
- **核心能力特点**：能力拆解：F12 技能包/插件生态：把上下文占用与工具状态直接叠在终端上的 Claude Code 插件｜吸收路径：🅱
- **开发环境**：Node.js + npm/pnpm（npm 包 claude-hud） ｜ **版本要求**：Node.js >=22.18.0（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`@types/node`、`typescript`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：Node.js 22.18 or later (Bun can start the HUD, which then runs on Node)；README 佐证：Node.js 22.18 or later (Bun can start the HUD, which then runs on Node)（✅README）

### 20. text-to-cad

- **仓库**：https://github.com/earthtojake/text-to-cad ｜ **许可**：MIT ｜ **星标**：⭐ 28.6k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：E9 F12 ｜ **归属**：F · 应用形态能力
- **项目详情**：Design physical products with AI
- **核心能力特点**：能力拆解：F12 技能包/插件生态：给编码代理装 CAD 能力的插件：代理以 build123d/OpenCASCADE 脚本生成 STEP/STL/3MF 模型，附制造可行性检查、CalculiX 应力校核、KiCad 电路与工程图纸，适配 Claude Code、Codex、Cursor 等二十余款代理 / E9 3D 资产生成｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.11–3.14（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：macOS、Linux、Windows、CUDA/ROCm（✅实测（CI 工作流） + ✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：CUDA/ROCm 加速环境（📘文档）
- **运行环境 · 部署要求**：README 佐证：macOS and Linux: ｜ Windows, in PowerShell:；README 佐证：macOS and Linux: ｜ Windows, in PowerShell:（✅README）

### 21. agents.md

- **仓库**：https://github.com/agentsmd/agents.md ｜ **许可**：MIT ｜ **星标**：⭐ 25.7k（较 11-20 +127）
- **最近更新**：2026-09-10（100 天前）
- **状态**：改名→agentsmd/agents.md（原 openai/agents.md）
- **能力点**：F12 ｜ **归属**：F · 应用形态能力
- **项目详情**：AGENTS.md — a simple, open format for guiding coding agents
- **核心能力特点**：能力拆解：F12 项目指令标准｜吸收路径：🅳
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：pnpm 9.15.1（✅实测（仓库 package.json packageManager））
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：`@tailwindcss/postcss@4.1.11`、`@vercel/analytics@^1.5.0`、`next@16.1.0`、`react@19.2.3`、`react-dom@19.2.3`、`tailwindcss@4.1.11`、`@svgr/webpack`、`@types/node`、`@types/react`、`@types/react-dom`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：Use pnpm dlx turbo run where <project_name> to jump to a package instead of scanning with ls. ｜ Run pnpm install --filter <project_name> to add the package to your workspace so Vite, ESLint, and TypeScript can see it.；README 佐证：Use pnpm dlx turbo run where <project_name> to jump to a package instead of scanning with ls. ｜ Run pnpm install --filter <project_name> to add the package to your workspace so Vite, ESLint, and TypeScript can see it.（✅README）

### 22. stitch-skills

- **仓库**：https://github.com/google-labs-code/stitch-skills ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 18.3k
- **最近更新**：2026-12-16（3 天前，活跃）
- **状态**：活跃
- **能力点**：B1 F12 ｜ **归属**：F · 应用形态能力
- **项目详情**：A library of Agent Skills designed to work with the Stitch MCP server. Each skill follows the Agent Skills open standard, for compatibility with coding agents such as Antigravity, Gemini CLI, Claude Code, Cursor.
- **核心能力特点**：能力拆解：F12 技能包/插件生态：Google Stitch 的 Agent Skills/插件集，遵循 Agent Skills 开放标准，经 Stitch MCP 服务端驱动设计，兼容 Claude Code/Codex/Cursor/Copilot 等编码 Agent。 / B1 MCP 服务端开发｜吸收路径：🅰
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 23. ffmpeg-skill

- **仓库**：https://github.com/kajisho5/ffmpeg-skill ｜ **许可**：MIT ｜ **星标**：⭐ 17.4k
- **最近更新**：2026-12-17（2 天前，活跃）
- **状态**：活跃
- **能力点**：E12 F12 ｜ **归属**：F · 应用形态能力
- **项目详情**：Local video editor for coding agents: 41 FFmpeg tools with a machine-readable contract and an MCP server, for Claude Code, Cursor and Codex. Cut, captions, reframe, loudness, platform exports. No cloud, no API keys.
- **核心能力特点**：能力拆解：F12 技能包/插件生态：编码代理的视频剪辑技能：41 个本地 FFmpeg 工具、机器可读契约与 MCP 服务，支持剪辑、字幕、重构图与响度。 / E12 字幕工程｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：命令行工具、服务端、MCP 服务端（✅实测（GitHub topics））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 24. claudian

- **仓库**：https://github.com/YishenTu/claudian ｜ **许可**：MIT ｜ **星标**：⭐ 16.1k
- **最近更新**：2026-11-27（22 天前，活跃）
- **状态**：活跃
- **能力点**：F1 F12 ｜ **归属**：F · 应用形态能力
- **项目详情**：An Obsidian plugin that embeds Claude Code, Codex and other agents as an AI collaborator in your vault.
- **核心能力特点**：能力拆解：F12 技能包/插件生态：在 Obsidian 里嵌入 Claude Code / Codex 等 Agent 的插件 / F1 多模型聊天门户｜吸收路径：🅱
- **开发环境**：Node.js + npm/pnpm（npm 包 claudian） ｜ **版本要求**：Node.js >=24 <25（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：Linux、Windows、macOS（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`@anthropic-ai/claude-agent-sdk@0.3.322`、`@codemirror/commands@6.10.0`、`@codemirror/state@6.5.0`、`@codemirror/view@6.38.6`、`@lezer/markdown@1.7.2`、`@modelcontextprotocol/sdk@^1.32.1`、`cross-spawn@7.0.6`、`jsonc-parser@3.3.1`、`ws@8.21.2`、`yaml@2.9.0`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：Desktop only (macOS, Linux, Windows) ｜ npm install；README 佐证：Desktop only (macOS, Linux, Windows)（✅README）

### 25. context-engineering-intro

- **仓库**：https://github.com/coleam00/context-engineering-intro ｜ **许可**：MIT ｜ **星标**：⭐ 13.9k
- **最近更新**：2026-03-16（278 天前，停更风险）
- **状态**：停更278天
- **能力点**：A7 F12 ｜ **归属**：F · 应用形态能力
- **项目详情**：Context engineering is the new vibe coding - it's the way to actually make AI coding assistants work. Claude Code is the best for this so that's what this repo is centered around, but you can apply this strategy with any AI coding assistant!
- **核心能力特点**：能力拆解：F12 技能包/插件生态：Claude Code 上下文工程模板：CLAUDE.md 项目规则加 INITIAL.md 需求样例与 examples，经 /generate-prp 与 /execute-prp 两个斜杠命令生成并执行 PRP（产品需求提示词），把文档、示例、规则与验证回路一并喂给编码助手 / A7 上下文压缩与仓库级上下文｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 26. Skills (MengTo)

- **仓库**：https://github.com/MengTo/Skills ｜ **许可**：MIT ｜ **星标**：⭐ 8.5k
- **最近更新**：2026-11-28（21 天前，活跃）
- **状态**：活跃
- **能力点**：F12 ｜ **归属**：F · 应用形态能力
- **项目详情**：Agent skills for designers and builders using Codex, Claude, Cursor, and other AI coding agents
- **核心能力特点**：能力拆解：F12 技能包/插件生态：面向设计师与构建者的技能集（Codex / Claude / Cursor 通用）｜吸收路径：🅱
- **开发环境**：浏览器 + 静态托管 ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：performance-profiling - Apple platform profiling with Instruments, diagnostics, and MetricKit. ｜ illustration-isometric-mono - true isometric, green ramp, platform slab.；README 佐证：performance-profiling - Apple platform profiling with Instruments, diagnostics, and MetricKit. ｜ illustration-isometric-mono - true isometric, green ramp, platform slab.（✅README）

### 27. PI-Desktop (vastsa)

- **仓库**：https://github.com/vastsa/PI-Desktop ｜ **许可**：LGPL-3.0 ｜ **星标**：⭐ 8.3k
- **最近更新**：2026-11-28（21 天前，活跃）
- **状态**：活跃
- **能力点**：F1 F12 ｜ **归属**：F · 应用形态能力
- **项目详情**：Local-first AI coding agent desktop: Electron + Rust host core + pi Agent Harness + user-installable plugins
- **核心能力特点**：能力拆解：F12 技能包/插件生态：pi Agent Harness 的本地优先桌面端（Electron + Rust 内核）/ F1 多模型聊天门户｜吸收路径：🅱
- **开发环境**：Node.js + npm/pnpm（npm 包 pi-desktop） ｜ **版本要求**：Node.js >=22.19.0（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：Linux、Windows、macOS（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`@biomejs/biome`、`@pi-desktop/plugin-devkit`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：Local-first · Model-agnostic · Plugin-powered · macOS / Windows / Linux ｜ It is a desktop platform for agent workflows.；需配置 API Key/环境变量；README 佐证：Local-first · Model-agnostic · Plugin-powered · macOS / Windows / Linux ｜ It is a desktop platform for agent workflows.（✅README + 📘文档）

### 28. codex-ppt-skill

- **仓库**：https://github.com/ningzimu/codex-ppt-skill ｜ **许可**：MIT ｜ **星标**：⭐ 8.2k
- **最近更新**：2026-11-16（33 天前）
- **状态**：活跃
- **能力点**：E13 F12 ｜ **归属**：F · 应用形态能力
- **项目详情**：GPT-Image-2 PPT Generator Skill for Creating Image-Based PowerPoint Presentations in Codex and Other Skill-Compatible Agents
- **核心能力特点**：能力拆解：F12 技能包/插件生态：Codex 的图像化 PPT 生成技能 / E13 身份保持生成｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`python-pptx`、`Pillow`、`openai`、`filelock`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：更新后重启 agent 生效。API key 配置（~/.codex-ppt-skill/.env）和个人风格库（~/.codex-ppt-skill/references/）都在 skill 安装目录之外，更新或重装不会丢失。 ｜ - 如果你使用的是 Codex 内置图片生成能力，通常不需要额外配置 API key。；需配置 API Key/环境变量；README 佐证：更新后重启 agent 生效。API key 配置（~/.codex-ppt-skill/.env）和个人风格库（~/.codex-ppt-skill/references/）都在 skill 安装目录之外，更新或重装不会丢失。 ｜ - 如果你使用的是 Codex 内置图片生成能力，通常不需要额外配置 API key。（✅README + 📘文档）

### 29. openpencil

- **仓库**：https://github.com/ZSeven-W/openpencil ｜ **许可**：MIT ｜ **星标**：⭐ 7.6k
- **最近更新**：2026-12-17（2 天前，活跃）
- **状态**：活跃
- **能力点**：A10 B1 F12 ｜ **归属**：F · 应用形态能力
- **项目详情**：The world's first open-source AI-native vector design tool and the first to feature concurrent Agent Teams. Design-as-Code. Turn prompts into UI directly on the live canvas. A modern alternative to Pencil.
- **核心能力特点**：能力拆解：F12 技能包/插件生态：开源 AI 原生矢量设计工具：Prompt 转无限画布、并发 Agent Teams 分工、Design-as-Code（.op 为 JSON），内置 MCP Server 供编码 Agent 读写设计文件。 / A10 多代理编排 / B1 MCP 服务端开发｜吸收路径：🅰
- **开发环境**：cargo（Rust 工具链） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Flutter 跨端、React Native（✅实测（GitHub topics））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 30. chinese-novelist-skill

- **仓库**：https://github.com/PenglongHuang/chinese-novelist-skill ｜ **许可**：MIT ｜ **星标**：⭐ 6.5k
- **最近更新**：2026-12-04（15 天前，活跃）
- **状态**：活跃
- **能力点**：F12 ｜ **归属**：F · 应用形态能力
- **项目详情**：🎭 AI 写小说：从零生成 10-50 章完整中文小说，三层问答 · 创作记忆 · 悬念钩子 · 自动校验，长篇网文连载皆宜｜开源免费，适配主流 agent harness｜🤝 Infistar.cc 赞助 · 注册送 $5｜AI novel writing skill
- **核心能力特点**：能力拆解：F12 技能包/插件生态：中文长篇小说创作技能：三层问答、偏好记忆、断点续写、串行/子代理/Agent Teams 三种模式与自动校验。｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：浏览器/Web（✅实测（GitHub topics））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 31. skillhub

- **仓库**：https://github.com/iflytek/skillhub ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 5.5k
- **最近更新**：2026-11-28（21 天前，活跃）
- **状态**：活跃
- **能力点**：F12 ｜ **归属**：F · 应用形态能力
- **项目详情**：Self-hosted, open-source agent skill registry for enterprises. Publish & version skill packages, govern with RBAC and audit logs, deploy on-premise with Docker or Kubernetes.
- **核心能力特点**：能力拆解：F12 技能包/插件生态：企业级自托管 Agent 技能注册中心（发布、版本与审批）｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.11（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、容器化、Kubernetes（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker Compose 编排（含 business-logs、business-logs-collector、business_logs_demo_data、github-sync、minio）；README 佐证：SkillHub is a self-hosted platform that gives teams a private, ｜ **Self-hosting（docs/skillhub/en/guide/deployment.md）** — Docker Compose configuration and upgrades; Kubernetes（docs/skillhub/en/guide/kubernetes.md） for clusters；README 佐证：SkillHub is a self-hosted platform that gives teams a private, ｜ **Self-hosting（docs/skillhub/en/guide/deployment.md）** — Docker Compose configuration and upgrades; Kubernetes（docs/skillhub/en/guide/kubernetes.md） for clusters（✅README + ✅实测（仓库 compose 文件））

### 32. oil-ui

- **仓库**：https://github.com/oil-oil/oil-ui ｜ **许可**：MIT ｜ **星标**：⭐ 4.7k
- **最近更新**：2026-12-16（3 天前，活跃）
- **状态**：活跃
- **能力点**：C9 F12 ｜ **归属**：F · 应用形态能力
- **项目详情**：UI design skill for Claude Code, Codex and other AI agents: explore distinct directions, compare them side by side, refine against real screenshots. 给 AI Agent 用的 UI 设计 Skill。
- **核心能力特点**：能力拆解：F12 技能包/插件生态：全生命周期 UI/UX 设计 Skill：0 到 1 界面、按需三方向对比、截图复刻、隔离真实浏览器视觉评审、既有代码改造与 DESIGN.md 治理，跨主流编码 Agent。 / C9 视觉理解/GUI Grounding｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：桌面端（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 33. skills (NVIDIA)

- **仓库**：https://github.com/NVIDIA/skills ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 4.2k
- **最近更新**：2026-11-27（22 天前，活跃）
- **状态**：活跃
- **能力点**：F12 ｜ **归属**：F · 应用形态能力
- **项目详情**：Agent Skills and plugins for NVIDIA products — install into Claude Code, Codex, and other coding agents to run Physical AI, robotics, simulation, CUDA, and RAG workflows end to end.
- **核心能力特点**：能力拆解：F12 技能包/插件生态：NVIDIA 产品的 Agent 技能与插件（可装进 Claude Code 与 Codex）｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Linux、CUDA/ROCm（✅实测（CI 工作流） + ✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`pandas`、`numpy`、`nvidia-dali-cuda130`、`torch`、`cuequivariance`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：**cuOpt** | GPU-accelerated optimization — LP, MILP, QP, and VRP. | cuopt-multi-objective-exploration（skills/cuopt-multi-objective-exploration） | ｜ **DALI** | GPU-accelerated data loading and processing with NVIDIA DALI. | dali-dynamic-mode（skills/dali-dynamic-mode） |；README 佐证：**cuOpt** | GPU-accelerated optimization — LP, MILP, QP, and VRP. | cuopt-multi-objective-exploration（skills/cuopt-multi-objective-exploration） | ｜ **DALI** | GPU-accelerated data loading and processing with NVIDIA DALI. | dali-dynamic-mode（skills/dali-dynamic-mode） |（✅README）

### 34. cc-skills-golang

- **仓库**：https://github.com/samber/cc-skills-golang ｜ **许可**：MIT ｜ **星标**：⭐ 4.0k
- **最近更新**：2026-11-08（41 天前）
- **状态**：活跃
- **能力点**：F12 ｜ **归属**：F · 应用形态能力
- **项目详情**：🧑‍🎨 A collection of Golang agentic skills that works
- **核心能力特点**：能力拆解：F12 技能包/插件生态：Go 语言向的 agentic 技能集｜吸收路径：🅱
- **开发环境**：go modules ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：Go benchmarking, profiling, and performance measurement. pprof, trace, CPU/memory/block profiles, flame graphs, benchmark comparison (benchstat), continuous profiling. ｜ Go performance optimization. Allocation reduction, CPU efficiency, memory layout, GC tuning, pooling, caching, hot-path optimization. Review and hot-path modes.；README 佐证：Go benchmarking, profiling, and performance measurement. pprof, trace, CPU/memory/block profiles, flame graphs, benchmark comparison (benchstat), continuous profiling. ｜ Go performance optimization. Allocation reduction, CPU efficiency, memory layout, GC tuning, pooling, caching, hot-path optimization. Review and hot-path modes.（✅README）

### 35. skillshare

- **仓库**：https://github.com/runkids/skillshare ｜ **许可**：MIT ｜ **星标**：⭐ 3.4k
- **最近更新**：2026-11-29（20 天前，活跃）
- **状态**：活跃
- **能力点**：F12 ｜ **归属**：F · 应用形态能力
- **项目详情**：📚 Sync skills, agents, MCP, plugins to all AI CLI tools with one command and simplify team sharing.
- **核心能力特点**：能力拆解：F12 技能包/插件生态：一条命令把技能、Agent、MCP 与插件同步到所有 AI CLI 工具｜吸收路径：🅱
- **开发环境**：go modules ｜ **版本要求**：Go ≥1.26.10（✅实测（仓库 go.mod））
- **运行环境 · 系统平台**：Linux（✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：`github.com/charmbracelet/bubbles`、`github.com/charmbracelet/bubbletea`、`github.com/charmbracelet/glamour`、`github.com/charmbracelet/huh`、`github.com/charmbracelet/lipgloss`、`github.com/charmbracelet/x/ansi`、`github.com/gofrs/flock`、`github.com/klauspost/compress`、`github.com/mattn/go-runewidth`、`github.com/modelcontextprotocol/go-sdk`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 build、deploy、dev-home、environment、go-build-cache）（✅实测（仓库 compose 文件））

### 36. ux-ui-agent-skills

- **仓库**：https://github.com/plugin87/ux-ui-agent-skills ｜ **许可**：MIT ｜ **星标**：⭐ 3.3k
- **最近更新**：2026-11-18（31 天前）
- **状态**：活跃
- **能力点**：A13 F12 ｜ **归属**：F · 应用形态能力
- **项目详情**：Design-system skills for Claude Code, Codex, Cursor, Copilot and Gemini CLI: DTCG tokens, WCAG 2.2 AA to AAA, 2,144 design systems, 26 skills, any-framework code, and 52 gates that fail the build instead of taking the agent's word for it.
- **核心能力特点**：能力拆解：F12 技能包/插件生态：设计系统 Skill 集：设计令牌、26 个可运行 Skill 与 2,144 套设计系统，配 52 道门禁校验 Agent 产出而不只听其自述，纯指令知识层无运行时依赖。 / A13 评测 harness｜吸收路径：🅰
- **开发环境**：Node.js + npm / pnpm ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：桌面端（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 37. Qwen-MM-Plugins

- **仓库**：https://github.com/QwenLM/Qwen-MM-Plugins ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 3.2k
- **最近更新**：2026-11-10（39 天前）
- **状态**：活跃
- **能力点**：E6 F12 ｜ **归属**：F · 应用形态能力
- **项目详情**：Make any agent harness multimodal-native.
- **核心能力特点**：能力拆解：F12 技能包/插件生态：让任意 agent harness 原生具备多模态能力的插件层 / E6 ASR 精工程｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.10（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、Windows（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`dynamic`、`license-files`、`authors`、`keywords`、`classifiers`、`mcp`、`anyio`、`docstring-parser`、`pydantic`、`pillow`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：manual skill + MCP setup, dependencies, and Windows/WSL2, see the ｜ Local core tools need no API key in the default native-image mode. Text-only caption fallback,；需配置 API Key/环境变量；README 佐证：manual skill + MCP setup, dependencies, and Windows/WSL2, see the ｜ Local core tools need no API key in the default native-image mode. Text-only caption fallback,（✅README + 📘文档）

### 38. tons-of-skills-marketplace

- **仓库**：https://github.com/jeremylongshore/tons-of-skills-marketplace ｜ **许可**：MIT ｜ **星标**：⭐ 3.0k
- **最近更新**：2026-11-28（21 天前，活跃）
- **状态**：活跃
- **能力点**：F12 ｜ **归属**：F · 应用形态能力
- **项目详情**：Model-agnostic agent-skills platform with a harness-free canonical layer, verified adapters, and the ccpi package manager. Explore at tonsofskills.com.
- **核心能力特点**：能力拆解：F12 技能包/插件生态：与 harness 无关的模型中立技能平台（canonical 层 + 校验 + 版本）｜吸收路径：🅱
- **开发环境**：Node.js + npm/pnpm（npm 包 claude-code-plugins-monorepo） ｜ **版本要求**：Node.js >=22.12.0（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：Linux、Windows（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`@commitlint/cli`、`@commitlint/config-conventional`、`@eslint/js`、`@intentsolutions/audit-harness`、`@intentsolutions/core`、`@intentsolutions/jrig-cli`、`@types/node`、`ajv`、`ajv-formats`、`archiver`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：pnpm add -g @intentsolutionsio/ccpi ｜ and pnpm >=9.15.9. The tested Node version is recorded in .node-version.；README 佐证：pnpm add -g @intentsolutionsio/ccpi ｜ and pnpm >=9.15.9. The tested Node version is recorded in .node-version.（✅README）

### 39. open-cowork

- **仓库**：https://github.com/OpenCoworkAI/open-cowork ｜ **许可**：MIT ｜ **星标**：⭐ 2.3k
- **最近更新**：2026-10-20（60 天前）
- **状态**：活跃
- **能力点**：F1 F12 ｜ **归属**：F · 应用形态能力
- **项目详情**：Open-source AI agent desktop app for Windows & macOS. One-click install Claude Code, MCP tools, and Skills — with sandbox isolation, multi-model support, and Feishu/Slack integration.
- **核心能力特点**：能力拆解：F12 技能包/插件生态：开源 AI Agent 桌面应用（Windows / macOS，一键装 Claude Code 等客户端）/ F1 多模型聊天门户｜吸收路径：🅱
- **开发环境**：Node.js + npm/pnpm（npm 包 open-cowork） ｜ **版本要求**：Node.js >=22（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：macOS、Linux、Windows（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`@anthropic-ai/sdk@^0.39.0`、`@google/genai@^1.44.0`、`@larksuiteoapi/node-sdk@^1.59.0`、`@mariozechner/pi-ai@^0.60.0`、`@mariozechner/pi-coding-agent@^0.60.0`、`@modelcontextprotocol/client@^2.0.0`、`@modelcontextprotocol/server@^2.0.0`、`@slack/bolt@4.7.0`、`@slack/web-api@7.15.1`、`archiver@^7.0.1`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：Open Cowork** is an open-source implementation of **Claude Cowork**, with one-click installers for **Windows** and **macOS**—no coding required. ｜ **One-Click Install, Ready to Use**: Pre-built installers for Windows and macOS, no environment setup needed—just download and start using.；README 佐证：Open Cowork** is an open-source implementation of **Claude Cowork**, with one-click installers for **Windows** and **macOS**—no coding required. ｜ **One-Click Install, Ready to Use**: Pre-built installers for Windows and macOS, no environment setup needed—just download and start using.（✅README）

### 40. claude-remotion-skill

- **仓库**：https://github.com/haidrrrry/claude-remotion-skill ｜ **许可**：MIT ｜ **星标**：⭐ 1.9k
- **最近更新**：2026-12-08（11 天前，活跃）
- **状态**：活跃
- **能力点**：E11 F12 ｜ **归属**：F · 应用形态能力
- **项目详情**：Open-source Claude agent skill that teaches Claude Code, Claude Desktop & Claude AI to create and edit professional motion graphics videos with Remotion. AI video editing, B-roll, captions, sound design — from one prompt.
- **核心能力特点**：能力拆解：F12 技能包/插件生态：Remotion 動效视频 Skill：把 Claude 变成视频剪辑与动效编辑器，编码弹簧/错峰编排/调色/胶片颗粒/逐字同步字幕，强制渲染→逐帧检查→修复→重渲染闭环。 / E11 自动成片管线｜吸收路径：🅰
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 41. bub

- **仓库**：https://github.com/bubbuild/bub ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 1.7k
- **最近更新**：2026-11-27（22 天前，活跃）
- **状态**：活跃
- **能力点**：A1 F12 ｜ **归属**：F · 应用形态能力
- **项目详情**：Bub it. Build it. A tiny agent runtime, composable with plugins.
- **核心能力特点**：能力拆解：F12 技能包/插件生态：可组合插件的微型 Agent 运行时 / A1 工具调用循环｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包），构建后端 hatchling ｜ **版本要求**：>=3.12,<4.0（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、Windows、macOS（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`dynamic`、`authors`、`license`、`classifiers`、`republic`、`pydantic`、`loguru`、`typing-extensions`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 app）；README 佐证：In a Python 3.12+ project: ｜ Install on macOS or Linux:；README 佐证：In a Python 3.12+ project: ｜ Install on macOS or Linux:（✅README + ✅实测（仓库 compose 文件））

### 42. skills (Unity)

- **仓库**：https://github.com/Unity-Technologies/skills ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 1.3k
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：F12 ｜ **归属**：F · 应用形态能力
- **项目详情**：A collection of reusable skills for AI coding agents — prompts, slash commands, and tools built for Unity workflows
- **核心能力特点**：能力拆解：F12 技能包/插件生态：Unity 官方的 AI 编码 Agent 可复用技能集（提示、斜杠命令与配置）｜吸收路径：🅱
- **开发环境**：.NET SDK ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Linux、Android（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证："Install Unity 6000.0.47f1 with the Android module"；README 佐证："Install Unity 6000.0.47f1 with the Android module"（✅README）

### 43. RooFlow

- **仓库**：https://github.com/GreatScottyMac/RooFlow ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 1.3k
- **最近更新**：2025-06-18（549 天前，停更风险）
- **状态**：停更549天
- **能力点**：A8 F12 ｜ **归属**：F · 应用形态能力
- **项目详情**：RooFlow - Enhanced Memory Bank System with ☢️Footgun Power☢️ Next-gen Memory Bank system with five integrated modes and system-level customization. Uses Roo Code's experimental "Footgun" feature for
- **核心能力特点**：能力拆解：F12 技能包/插件生态：Roo Code 的增强记忆库系统（多 Agent 共享记忆）/ A8 长期记忆（⚠️ 2025-06 后停更）｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Windows、macOS、Linux（📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：Key Improvements over Roo Code Memory Bank: ｜ **Streamlined Real-time Updates:**  More efficient and targeted Memory Bank updates.；README 佐证：Key Improvements over Roo Code Memory Bank: ｜ **Streamlined Real-time Updates:**  More efficient and targeted Memory Bank updates.（✅README）

### 44. LightAgent

- **仓库**：https://github.com/wanxingai/LightAgent ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 1.3k
- **最近更新**：2026-11-15（34 天前）
- **状态**：活跃
- **能力点**：A1 F12 ｜ **归属**：F · 应用形态能力
- **项目详情**：LightAgent: Lightweight Python framework for OpenAI-compatible agents with tools, memory, guardrails, tracing, lifecycle hooks, multi-agent collaboration, and workflows.
- **核心能力特点**：能力拆解：F12 技能包/插件生态：轻量 Python Agent 框架（工具、插件与 OpenAI 兼容接入）/ A1 工具调用循环｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.10–3.13（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`jsonschema`、`openai`、`PyYAML`、SQLite（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 ${BASE_IMAGE}）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：<p>Start with a few lines of Python. Add tools, memory, and workflows when you need them.</p> ｜ **Runtime Hooks** 🧩: Ordered hooks=[...] middleware can observe, replace, or block run, model, tool, memory, and LightFlow step phases while recording hook decisions in trace events.；需配置 API Key/环境变量；README 佐证：<p>Start with a few lines of Python. Add tools, memory, and workflows when you need them.</p> ｜ **Runtime Hooks** 🧩: Ordered hooks=[...] middleware can observe, replace, or block run, model, tool, memory, and LightFlow step phases while recording hook decisions in trace events.（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile） + 📘文档）

### 45. superdesign-skill

- **仓库**：https://github.com/superdesigndev/superdesign-skill ｜ **许可**：MIT ｜ **星标**：⭐ 1.2k
- **最近更新**：2026-08-21（120 天前）
- **状态**：活跃
- **能力点**：A11 F12 ｜ **归属**：F · 应用形态能力
- **项目详情**：The design skill for Claude Code, Cursor and any coding agent. Stop shipping AI-slop UI: turn it into shippable, tasteful frontend. Install: npx skills add superdesigndev/superdesign-skill. Powered by superdesign.dev
- **核心能力特点**：能力拆解：F12 技能包/插件生态：给编码 Agent 设计判断力的 Skill：找设计方向、建设计系统、审演示大纲，在无限画布生成并迭代 UI/幻灯片/图形，覆盖 Claude Code/Cursor/Codex 等 70+ Agent。 / A11 提示自动优化｜吸收路径：🅰
- **开发环境**：Node.js + npm / pnpm ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 46. hol-guard

- **仓库**：https://github.com/hashgraph-online/hol-guard ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 1.1k
- **最近更新**：2026-11-29（20 天前，活跃）
- **状态**：活跃
- **能力点**：F12 I2 ｜ **归属**：F · 应用形态能力
- **项目详情**：Open-source antivirus and firewall for AI agents: block risky tools, secret access, prompt injection, malicious packages, MCP servers, plugins, and skills at runtime.
- **核心能力特点**：能力拆解：F12 技能包/插件生态：Agent 的防病毒与防火墙（阻断危险工具与密钥访问）/ I2 LLM 漏洞扫描/红队｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.10–3.14.7（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：macOS、Linux、Windows、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 gcr.io/oss-fuzz-base/base-builder-python@sha256:721650302bfda2f3832df73bb24aeacfa41c32e692f3d6e4dd06074e79c64ed7、node:22.23.4-bookworm-slim@sha256:de170b39439eb0e5a3444ad7d60b015614a381e10fecae2e30ec9e735122f38d）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：The baseline packages work without Cisco dependencies. To add Cisco skill scanning, use Python 3.11 through 3.14 and install the extra in an isolated environment: ｜ For Cisco MCP analysis, use the repository's Docker image（Dockerfile） or the cisco-mcp dependency group:；README 佐证：The baseline packages work without Cisco dependencies. To add Cisco skill scanning, use Python 3.11 through 3.14 and install the extra in an isolated environment: ｜ For Cisco MCP analysis, use the repository's Docker image（Dockerfile） or the cisco-mcp dependency group:（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 47. power-bi-agentic-development

- **仓库**：https://github.com/data-goblin/power-bi-agentic-development ｜ **许可**：GPL-3.0 ｜ **星标**：⭐ 1.1k
- **最近更新**：2026-11-25（24 天前，活跃）
- **状态**：活跃
- **能力点**：F12 ｜ **归属**：F · 应用形态能力
- **项目详情**：Power BI AI skills and Power BI agents for Claude Code and GitHub Copilot: a plugin marketplace of Power BI skills, subagents, and hooks for semantic models, DAX, TMDL, reports, and AI dashboards. Inc
- **核心能力特点**：能力拆解：F12 技能包/插件生态：Power BI 的技能与 Agent（Claude Code 与 Copilot 通用）｜吸收路径：🅱
- **开发环境**：.NET SDK ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Linux、Windows（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：<summary><strong>Windows long paths</strong></summary> ｜ <summary><strong>Uninstalling in Copilot CLI on Windows</strong></summary>；README 佐证：<summary><strong>Windows long paths</strong></summary> ｜ <summary><strong>Uninstalling in Copilot CLI on Windows</strong></summary>（✅README）

### 48. agent-plugin (ChatCut)

- **仓库**：https://github.com/ChatCut-Inc/agent-plugin ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 1.1k
- **最近更新**：2026-11-18（31 天前）
- **状态**：活跃
- **能力点**：E11 F12 ｜ **归属**：F · 应用形态能力
- **项目详情**：AI video editor for agents. ChatCut plugin and MCP server for Codex, ChatGPT, Claude Code, Cursor, Grok, Gemini CLI, WorkBuddy, Doubao Work and Qwen Work: edit your own footage by chatting, add captio
- **核心能力特点**：能力拆解：F12 技能包/插件生态：面向 Codex / Claude 的 AI 视频编辑器插件与 MCP 服务 / E11 自动成片管线｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Linux、Windows、macOS（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：To install Desktop yourself, run the official installer on the macOS or Windows computer. It needs a graphical desktop but not Node.js or npm, so a Linux or remote agent can't install Desktop there: ｜ macOS 13 or newer (Apple Silicon or Intel)；README 佐证：To install Desktop yourself, run the official installer on the macOS or Windows computer. It needs a graphical desktop but not Node.js or npm, so a Linux or remote agent can't install Desktop there: ｜ macOS 13 or newer (Apple Silicon or Intel)（✅README）

### 49. ClawKeeper

- **仓库**：https://github.com/SafeAI-Lab-X/ClawKeeper ｜ **许可**：未检出 ｜ **星标**：⭐ 1.0k
- **最近更新**：2026-11-27（22 天前，活跃）
- **状态**：活跃
- **能力点**：F12 I2 ｜ **归属**：F · 应用形态能力
- **项目详情**：ClawKeeper: Comprehensive Safety Protection for OpenClaw Agents Through Skills, Plugins, and Watchers (aka The Norton for OpenClaw)
- **核心能力特点**：能力拆解：F12 技能包/插件生态：OpenClaw Agent 的安全防护层（通过技能与插件实现）/ I2 LLM 漏洞扫描/红队｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包），构建后端 hatchling ｜ **版本要求**：>=3.11（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux（✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：`license`、`authors`、`keywords`、`classifiers`、`pydantic`、`fastapi`、`uvicorn`、`openai`、`typing-extensions`、`tree-sitter`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 ${BASE_IMAGE}、${OPENCLAW_NODE_BOOKWORM_IMAGE}）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：pip install -e ".[dev]" ｜ export CK_WATCHER_API_KEY="$OPENAI_API_KEY"；README 佐证：pip install -e ".[dev]" ｜ export CK_WATCHER_API_KEY="$OPENAI_API_KEY"（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 50. genjutsu

- **仓库**：https://github.com/AThevon/genjutsu ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 1.0k
- **最近更新**：2026-12-16（3 天前，活跃）
- **状态**：活跃
- **能力点**：A2 E1 F12 ｜ **归属**：F · 应用形态能力
- **项目详情**：Design skills for Claude Code and other AI agents: motion, visual identity, whole websites. Web, Jetpack Compose and SwiftUI. Anti-AI-slop.
- **核心能力特点**：能力拆解：F12 技能包/插件生态：三件套设计 Skill：cast 动效化界面、paint 定产品外观、bunshin 以多 Agent 团队建整站，覆盖 Web/Android/Jetpack Compose 等，装于 Claude Code/Codex/Cursor。 / A2 子代理并行 / E1 可控图像生成管线｜吸收路径：🅰
- **开发环境**：Node.js + npm / pnpm ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Android、iOS（✅实测（GitHub topics））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 51. agent-skills (HashiCorp)

- **仓库**：https://github.com/hashicorp/agent-skills ｜ **许可**：MPL-2.0 ｜ **星标**：⭐ 943
- **最近更新**：2026-11-04（45 天前）
- **状态**：活跃
- **能力点**：F12 ｜ **归属**：F · 应用形态能力
- **项目详情**：A collection of Agent skills and Claude Code plugins for HashiCorp products.
- **核心能力特点**：能力拆解：F12 技能包/插件生态：HashiCorp 官方产品的 Agent 技能与 Claude Code 插件｜吸收路径：🅱
- **开发环境**：（仓库无语言元数据，以官方仓库声明为准） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 52. gemini-cli security extension

- **仓库**：https://github.com/gemini-cli-extensions/security ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 795
- **最近更新**：2026-07-25（147 天前）
- **状态**：活跃
- **能力点**：F12 I2 ｜ **归属**：F · 应用形态能力
- **项目详情**：Google's Security extension for the Gemini CLI that finds vulnerabilities in your code changes and pull requests.
- **核心能力特点**：能力拆解：F12 技能包/插件生态：Google 官方 Gemini CLI 安全扩展（扫自身代码里的漏洞）/ I2 LLM 漏洞扫描/红队｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：**Hardcoded secrets**: Credentials such as API keys, private keys, passwords and connection strings, and symmetric encryption keys embedded directly in the source code ｜ **Logging of sensitive information**: Logging statements that might write passwords, PII, API keys, or session tokens to application or system logs；需配置 API Key/环境变量；README 佐证：**Hardcoded secrets**: Credentials such as API keys, private keys, passwords and connection strings, and symmetric encryption keys embedded directly in the source code ｜ **Logging of sensitive information**: Logging statements that might write passwords, PII, API keys, or session tokens to application or system logs（✅README + 📘文档）

### 53. self-improving-agent

- **仓库**：https://github.com/pskoett/self-improving-agent ｜ **许可**：未检出 ｜ **星标**：⭐ 795
- **最近更新**：2026-10-22（58 天前）
- **状态**：活跃
- **能力点**：A11 F12 ｜ **归属**：F · 应用形态能力
- **项目详情**：Self-improvement skill for OpenClaw. It captures learnings, errors, and feature requests to support continuous improvement across sessions. It is a agent knowledge skill made for the skill marketplace
- **核心能力特点**：能力拆解：F12 技能包/插件生态：OpenClaw 的自改进技能（自动沉淀学习与错误）/ A11 提示自动优化｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`@types/node`、`typescript`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：Or with the ClawHub CLI (npm i -g clawhub). Note this installs into；README 佐证：Or with the ClawHub CLI (npm i -g clawhub). Note this installs into（✅README）

### 54. claude-code-tresor

- **仓库**：https://github.com/alirezarezvani/claude-code-tresor ｜ **许可**：MIT ｜ **星标**：⭐ 790
- **最近更新**：2026-11-10（39 天前）
- **状态**：活跃
- **能力点**：F12 ｜ **归属**：F · 应用形态能力
- **项目详情**：A world-class collection of Claude Code utilities: autonomous skills, expert agents, slash commands, and prompts that supercharge your development workflow
- **核心能力特点**：能力拆解：F12 技能包/插件生态：Claude Code 工具箱（自主技能与专家 Agent 合集）｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.11（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：**secret-scanner** | Blocks commits with exposed secrets | Pre-commit, API keys in code | ｜ Ready-to-use prompts for common development scenarios:；需配置 API Key/环境变量；README 佐证：**secret-scanner** | Blocks commits with exposed secrets | Pre-commit, API keys in code | ｜ Ready-to-use prompts for common development scenarios:（✅README + 📘文档）

### 55. design.how

- **仓库**：https://github.com/arla6ka/design.how ｜ **许可**：MIT ｜ **星标**：⭐ 709
- **最近更新**：2026-11-18（31 天前）
- **状态**：活跃
- **能力点**：A13 F12 ｜ **归属**：F · 应用形态能力
- **项目详情**：Design systems, skills and visuals for coding agents
- **核心能力特点**：能力拆解：F12 技能包/插件生态：面向编码 Agent 的设计系统 Skill 集：design-system-boss 读应用选 playbook、按序执行各 Skill，产出设计系统与一个已迁移流程及 CI 检查，改动只落运行分支。 / A13 评测 harness｜吸收路径：🅰
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：浏览器/Web（✅实测（GitHub topics））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 56. ui-craft

- **仓库**：https://github.com/educlopez/ui-craft ｜ **许可**：MIT ｜ **星标**：⭐ 526
- **最近更新**：2026-12-13（6 天前，活跃）
- **状态**：活跃
- **能力点**：A11 F12 ｜ **归属**：F · 应用形态能力
- **项目详情**：Design engineering system for AI coding agents — ship UI with craft-level quality. Install as an agent skill.
- **核心能力特点**：能力拆解：F12 技能包/插件生态：设计工程系统：以 Skill 或 CLI 安装，让 Agent 默认产出设计师级 UI，本地质量工具处理项目文件并回传结论，不设留存输入的后端。 / A11 提示自动优化｜吸收路径：🅰
- **开发环境**：Node.js + npm / pnpm ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：桌面端（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 57. extract-design-system

- **仓库**：https://github.com/arvindrk/extract-design-system ｜ **许可**：MIT ｜ **星标**：⭐ 403
- **最近更新**：2026-09-05（105 天前）
- **状态**：活跃
- **能力点**：B6 F12 ｜ **归属**：F · 应用形态能力
- **项目详情**：Extract design tokens (colors, typography, spacing, border radius, shadows) from any public website. Generates JSON and CSS custom properties for local projects. Available as an AI agent skill (Claude, Cursor, Codex) and standalone CLI.
- **核心能力特点**：能力拆解：F12 技能包/插件生态：从任意公开网站逆向提取设计令牌（颜色/字体/间距/圆角/阴影）并生成 JSON 与 CSS 变量，既是可被 Claude/Cursor/Codex 调用的 Skill，也是独立 CLI。 / B6 网页抓取→LLM 数据｜吸收路径：🅰
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：命令行工具（✅实测（GitHub topics））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 58. designtaste

- **仓库**：https://github.com/ethanplusai/designtaste ｜ **许可**：MIT ｜ **星标**：⭐ 364
- **最近更新**：2026-12-17（2 天前，活跃）
- **状态**：活跃
- **能力点**：D10 F12 ｜ **归属**：F · 应用形态能力
- **项目详情**：Agent design skill, website design inspiration gallery, open zero-auth MCP server for AI agents, and shareable moodboard lists.
- **核心能力特点**：能力拆解：F12 技能包/插件生态：以真实网站而非模型默认审美驱动设计：design-taste Skill 配 274+ 精选站点灵感库与 MCP 服务，改版时并排对比三版预览再动手。 / D10 多模态检索（Vision RAG）｜吸收路径：🅰
- **开发环境**：Node.js + npm / pnpm ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：浏览器/Web（✅实测（GitHub topics））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 59. pi-desktop (DLYZZT)

- **仓库**：https://github.com/DLYZZT/pi-desktop ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 362
- **最近更新**：2026-11-28（21 天前，活跃）
- **状态**：活跃
- **能力点**：F1 F12 ｜ **归属**：F · 应用形态能力
- **项目详情**：A local-first, cross-platform Electron desktop workspace for Pi Coding Agent, with sessions, project files, browser tools, skills, plugins, and messaging integrations.
- **核心能力特点**：能力拆解：F12 技能包/插件生态：Pi Coding Agent 的本地优先桌面工作区（会话与终端一体）/ F1 多模型聊天门户｜吸收路径：🅱
- **开发环境**：Node.js + npm/pnpm（npm 包 @dlyzzt/pi-desktop） ｜ **版本要求**：Node.js >=22.19.0 <23（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：macOS、Linux、Windows（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`@earendil-works/pi-ai@1.6.1`、`@earendil-works/pi-coding-agent@1.6.1`、`@earendil-works/pi-mcp@1.6.1`、`@earendil-works/pi-telemetry@1.6.1`、`@larksuiteoapi/node-sdk@^1.71.1`、`@lobehub/icons@^5.6.0`、`@rc-component/qrcode@^2.0.0`、`@xterm/addon-fit@0.11.0`、`@xterm/xterm@6.0.0`、`electron-updater@6.8.9`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：macOS/Linux 使用 POSIX process group；Windows x64 使用经过完整性校验的 Rust helper 和 Job Object，helper、reaper 或 owner identity 未就绪时会 fail-closed ｜ 受管后台进程支持 macOS、Linux 和 Windows 11 x64；Windows ARM64、Windows Server 和 32 位 Windows 暂不支持。；需配置 API Key/环境变量；README 佐证：macOS/Linux 使用 POSIX process group；Windows x64 使用经过完整性校验的 Rust helper 和 Job Object，helper、reaper 或 owner identity 未就绪时会 fail-closed ｜ 受管后台进程支持 macOS、Linux 和 Windows 11 x64；Windows ARM64、Windows Server 和 32 位 Windows 暂不支持。（✅README + 📘文档）

### 60. Claude-skills-for-Computational-Designers

- **仓库**：https://github.com/Abhinavbwj/Claude-skills-for-Computational-Designers ｜ **许可**：MIT ｜ **星标**：⭐ 242
- **最近更新**：2026-03-26（268 天前，停更风险）
- **状态**：停更268天
- **能力点**：F12 J3 ｜ **归属**：F · 应用形态能力
- **项目详情**：Claude skills for Computational Designers
- **核心能力特点**：能力拆解：F12 技能包/插件生态：面向计算设计师的 18 个互联 Skill：计算几何/参数化建模/生成式设计/结构计算/环境仿真/幕墙工程/数字建造/BIM 脚本，附 7 个 Python 计算器与数值基准。 / J3 深度学习基础框架 / 算子｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 61. design-harness

- **仓库**：https://github.com/tigerless-labs/design-harness ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 237
- **最近更新**：2026-12-16（3 天前，活跃）
- **状态**：活跃
- **能力点**：A3 F12 ｜ **归属**：F · 应用形态能力
- **项目详情**：Feed your agent papers and half-formed ideas — it links them into a system design you can defend. Markdown keeps the record; a visual canvas makes it readable. An Agent Skill for Claude Code & any SKILL.md-compatible agent.
- **核心能力特点**：能力拆解：F12 技能包/插件生态：把零散阅读与半成品想法沉淀为可辩护设计的 Skill：归集并链接来源、记录思路演化、把证据装配成系统设计，Markdown 存记录、画布呈现每个决策缘由。 / A3 计划-执行分离｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 62. claude-design-skill

- **仓库**：https://github.com/jiji262/claude-design-skill ｜ **许可**：MIT ｜ **星标**：⭐ 233
- **最近更新**：2026-12-16（3 天前，活跃）
- **状态**：活跃
- **能力点**：E1 F12 ｜ **归属**：F · 应用形态能力
- **项目详情**：A portable Claude Skill that turns Claude into an expert designer for HTML artifacts — decks, landing pages, prototypes, animations, posters. Adapted from Claude.ai's internal Design system prompt.
- **核心能力特点**：能力拆解：F12 技能包/插件生态：可移植设计 Skill：把 Claude 变成 HTML 产物设计专家，覆盖落地页/幻灯片/交互原型/动效视频/海报/线框，渐进式披露 SKILL.md 加按需参考与样例。 / E1 可控图像生成管线｜吸收路径：🅰
- **开发环境**：浏览器 + 静态托管 ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 63. claude-code-plus

- **仓库**：https://github.com/touwaeriol/claude-code-plus ｜ **许可**：MIT ｜ **星标**：⭐ 141
- **最近更新**：2026-04-15（248 天前，停更风险）
- **状态**：停更248天
- **能力点**：F1 F12 ｜ **归属**：F · 应用形态能力
- **项目详情**：🖥️ GUI Plugin for Claude Code / Codex CLI / Gemini CLI in JetBrains IDEs - Run AI coding assistants with a beautiful visual interface
- **核心能力特点**：能力拆解：F12 技能包/插件生态：Claude Code / Codex / Gemini 在 JetBrains IDE 里的 GUI 插件 / F1 多模型聊天门户｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`org.jetbrains.kotlin:kotlin-stdlib`、`org.jetbrains.kotlinx:kotlinx-coroutines-core:1.7.3`、`org.jetbrains.kotlinx:kotlinx-serialization-json:1.6.3`、`org.junit.jupiter:junit-jupiter:5.10.2`、`com.google.protobuf:protobuf-java:$protobufVersion`、`com.google.protobuf:protobuf-kotlin:$protobufVersion`、`com.google.protobuf:protobuf-java-util:$protobufVersion`、`org.jetbrains.kotlinx:kotlinx-coroutines-core:${rootProject.extra[`、`io.modelcontextprotocol.sdk:mcp-core:0.17.2`、`io.modelcontextprotocol.sdk:mcp-json-jackson2:0.17.2`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：Using API Key (Alternative) ｜ If you prefer to use your own Anthropic API key instead of Claude Code subscription, you can use cc-switch（https://github.com/farion1231/cc-switch） to configure it:；需配置 API Key/环境变量；README 佐证：Using API Key (Alternative) ｜ If you prefer to use your own Anthropic API key instead of Claude Code subscription, you can use cc-switch（https://github.com/farion1231/cc-switch） to configure it:（✅README + 📘文档）

### 64. letta-obsidian

- **仓库**：https://github.com/letta-ai/letta-obsidian ｜ **许可**：MIT ｜ **星标**：⭐ 84
- **最近更新**：2026-02-11（311 天前，停更风险）
- **状态**：停更311天
- **能力点**：F1 F12 ｜ **归属**：F · 应用形态能力
- **项目详情**：A powerful Obsidian plugin that integrates with Letta to provide a stateful AI agent that knows your vault contents and remembers your conversations
- **核心能力特点**：能力拆解：F12 技能包/插件生态：在 Obsidian 里接入 Letta 有状态 Agent 的插件 / F1 多模型聊天门户｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`@letta-ai/letta-client@^1.7.8`、`@types/node`、`@typescript-eslint/eslint-plugin`、`@typescript-eslint/parser`、`builtin-modules`、`esbuild`、`obsidian`、`tslib`、`typescript`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：**Stateful AI Agent**: Uses Letta's persistent memory system for conversation continuity across sessions ｜ Memory Management；需配置 API Key/环境变量；README 佐证：**Stateful AI Agent**: Uses Letta's persistent memory system for conversation continuity across sessions ｜ Memory Management（✅README + 📘文档）

<a id="grp-data"></a>
## 数据探索、科研与实时语音交互（73 项）

> 面向分析与研究的成品形态，以及需要低延迟语音链路的实时交互框架。对应《能力索引》**能力编号 F7 对话式数据探索、F8 响应式 Notebook、F10 科研全流程辅助、F13 实时语音 Agent 框架**。**选型要点**：数据分析用响应式 Notebook（marimo / Pluto / ipyflow）；深度研究类选带检索与引用的（gpt-researcher / storm / GPT-Academic）；实时语音按延迟预算选传输层（LiveKit / Pipecat）。

### 1. daily_stock_analysis

- **仓库**：https://github.com/ZhuLinsen/daily_stock_analysis ｜ **许可**：MIT ｜ **星标**：⭐ 77.2k
- **最近更新**：2026-12-13（6 天前，活跃）
- **状态**：活跃
- **能力点**：F7 ｜ **归属**：F · 应用形态能力
- **项目详情**：LLM 驱动的多市场股票智能分析系统：多源行情、实时新闻、决策看板与自动推送，支持零成本定时运行。 LLM-powered multi-market stock analysis system with multi-source market data, real-time news, decision dashboard, automated notifications, and cost-free scheduled runs.
- **核心能力特点**：能力拆解：F7 对话式数据探索：LLM 驱动的多市场股票分析系统：聚合 A股/港股/美股等行情与新闻，生成含结论、评分、买卖点位与风险警报的决策看板，经企业微信/飞书/Telegram 等推送，支持 Agent 多轮策略问股，可经 GitHub Actions 定时零成本运行｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.11–3.12；依赖约束 reg=5433cf922395（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：macOS、Linux、Windows（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`flake8`、`pytest`、`pytest-timeout`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：默认先选一个模型服务商并填写 API Key；需要多模型、图片识别、本地模型或高级路由时，再参考 LLM 配置指南（docs/LLM_CONFIG_GUIDE.md）。 ｜ MODELFLARE_KEY | Modelflare（https://modelflare.dev/sign-up?utm_source=github&utm_campaign=daily_stock_analysis） API Key，单密钥直连全球热门大模型 | **推荐** |；需配置 API Key/环境变量；README 佐证：默认先选一个模型服务商并填写 API Key；需要多模型、图片识别、本地模型或高级路由时，再参考 LLM 配置指南（docs/LLM_CONFIG_GUIDE.md）。 ｜ MODELFLARE_KEY | Modelflare（https://modelflare.dev/sign-up?utm_source=github&utm_campaign=daily_stock_analysis） API Key，单密钥直连全球热门大模型 | **推荐** |（✅README + 📘文档）

### 2. OpenBB

- **仓库**：https://github.com/openbq-org/OpenBB ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 75.8k
- **最近更新**：2026-11-25（24 天前，活跃）
- **状态**：活跃
- **能力点**：F7 ｜ **归属**：F · 应用形态能力
- **项目详情**：Open Data Platform for analysts, quants and AI agents.
- **核心能力特点**：能力拆解：F7 对话式数据探索：面向分析师 / 量化与 AI Agent 的开放数据平台｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.11–3.13（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：macOS、Linux、Windows（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：Get started with: pip install openbb ｜ Integrating Open Data Platform to the OpenBB Workspace；README 佐证：Get started with: pip install openbb ｜ Integrating Open Data Platform to the OpenBB Workspace（✅README）

### 3. GPT-Academic

- **仓库**：https://github.com/binary-husky/gpt_academic ｜ **许可**：GPL-3.0 ｜ **星标**：⭐ 71.7k（较 11-20 +27）
- **最近更新**：2026-01-25（328 天前，停更风险）
- **状态**：停更328天 ｜ ⚠️ 降级
- **能力点**：F10 ｜ **归属**：F · 应用形态能力
- **项目详情**：为GPT/GLM等LLM大语言模型提供实用化交互接口，特别优化论文阅读/润色/写作体验，模块化设计，支持自定义快捷按钮&函数插件，支持Python和C++等项目剖析&自译解功能，PDF/LaTex论文翻译&总结功能，支持并行问询多种LLM模型，支持chatglm3等本地模型。接入通义千问, deepseekcoder, 讯飞星火, 文心一言, llama2, rwkv, claude2, moss等。
- **核心能力特点**：能力拆解：F10 批量润色/翻译/Latex｜吸收路径：🅱🇨🇳
- **历史体检结论**：科研场景仍无替代品，可用
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python ≥3.9（✅实测（README 安装说明「python 推荐版本 3.9 ~ 3.11」，取下限））
- **运行环境 · 系统平台**：Linux、Windows、macOS、容器化（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`fastapi`、`gradio-client`、`pypdf2`、`zhipuai`、`tiktoken`、`requests`、`pydantic`、`protobuf`、`transformers`、`scipdf_parser`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 gpt_academic_full_capability、gpt_academic_nolocalllms、gpt_academic_with_audio、gpt_academic_with_chatglm、gpt_academic_with_latex）；README 佐证：master主分支最新动态(2025.8.23): Dockerfile构建效率大幅优化<br/> ｜ 2024.1.17: 安装依赖时，请选择requirements.txt中**指定的版本**。 安装命令：pip install -r requirements.txt。<br/>；官方容器镜像：ghcr.io/binary-husky/gpt_academic_audio_assistant:master、ghcr.io/binary-husky/gpt_academic_chatglm_moss:master、ghcr.io/binary-husky/gpt_academic_jittorllms:master；需配置 API Key/环境变量；README 佐证：master主分支最新动态(2025.8.23): Dockerfile构建效率大幅优化<br/> ｜ 2024.1.17: 安装依赖时，请选择requirements.txt中**指定的版本**。 安装命令：pip install -r requirements.txt。<br/>（✅README + ✅实测（compose / 安装文档中的镜像引用） + ✅实测（仓库 compose 文件） + 📘文档）

### 4. DeepTutor

- **仓库**：https://github.com/HKUDS/DeepTutor ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 67.1k
- **最近更新**：2026-12-13（6 天前，活跃）
- **状态**：活跃
- **能力点**：D8 F10 ｜ **归属**：F · 应用形态能力
- **项目详情**：DeepTutor: Lifelong Personalized Tutoring. Open-Source Docs: https://deeptutor.info; Product for everyone: https://deeptutor.studio/.
- **核心能力特点**：能力拆解：F10 科研全流程辅助：开源 AI 辅导应用：把文档、视频等学习材料建成工作区知识库，提供掌握路径、测验练习、讲解视频与学习记录，模型/语音/解析供应商可插拔，提供桌面版与 CLI / D8 知识库平台｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.11–3.14（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：macOS、Linux、Windows、命令行工具、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 frontend-deps、frontend-source）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：**[2026.11.20]** v1.7.4（https://github.com/HKUDS/DeepTutor/releases/tag/v1.7.4） — Desktop security update for macOS and Windows. Install the new app to trust the replacement runtime signing key. ｜ **[2026.4.28]** v1.3.1（https://github.com/HKUDS/DeepTutor/releases/tag/v1.3.1） — Stability: safer RAG routing & embedding validation, Docker persistence, IME-safe input, Windows/GBK robustness.；需源码构建；README 佐证：**[2026.11.20]** v1.7.4（https://github.com/HKUDS/DeepTutor/releases/tag/v1.7.4） — Desktop security update for macOS and Windows. Install the new app to trust the replacement runtime signing key. ｜ **[2026.4.28]** v1.3.1（https://github.com/HKUDS/DeepTutor/releases/tag/v1.3.1） — Stability: safer RAG routing & embedding validation, Docker persistence, IME-safe input, Windows/GBK robustness.（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile） + 📘文档）

### 5. TrendRadar

- **仓库**：https://github.com/sansan0/TrendRadar ｜ **许可**：GPL-3.0 ｜ **星标**：⭐ 64.3k
- **最近更新**：2026-12-06（13 天前，活跃）
- **状态**：活跃
- **能力点**：F7 ｜ **归属**：F · 应用形态能力
- **项目详情**：⭐AI-driven public opinion & trend monitor with multi-platform aggregation, RSS, web search, MCP & smart alerts.🎯 告别信息过载，你的 AI 舆情监控助手与热点筛选工具！聚合多平台热点 + RSS 订阅 + 定时联网搜索，支持关键词与 AI 智能筛选。AI 翻译 + AI 分析简报直推手机，支持接入 MCP 架构，赋能 AI 自然语言对话分析、实时检索、情感洞察与趋势预测。支持 Docker，数据本地/云端自持。集成微信/飞书/钉钉/Telegram/邮件/ntfy/Bark/Slack 等渠道智能推送。
- **核心能力特点**：能力拆解：F7 对话式数据探索：多平台热点聚合与舆情监控工具：聚合热榜与 RSS、定时联网搜索、关键词与 AI 智能筛选，AI 翻译与分析简报直推手机，支持经 MCP 接入做自然语言对话分析、情感洞察与趋势预测，微信/飞书/钉钉/Telegram 等渠道推送，Docker 部署数据自持｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、容器化(Docker)、服务端、MCP 服务端、浏览器/Web、Windows、macOS、Android（✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：LinuxDo 社区（https://linux.do/） - 技术爱好者的聚集地 ｜ 支持多模型 AI 助手（含本地免密钥 Ollama）、外部 MCP、图片局部打码与 Obsidian 单向 Markdown 镜像（均默认关闭，按授权运行）；支持 Windows / macOS 局域网同步及安卓端互传。内置功能全部免费、无需账号（自配第三方在线服务按服务商计费）。；需配置 API Key/环境变量；README 佐证：LinuxDo 社区（https://linux.do/） - 技术爱好者的聚集地 ｜ 支持多模型 AI 助手（含本地免密钥 Ollama）、外部 MCP、图片局部打码与 Obsidian 单向 Markdown 镜像（均默认关闭，按授权运行）；支持 Windows / macOS 局域网同步及安卓端互传。内置功能全部免费、无需账号（自配第三方在线服务按服务商计费）。（✅README + 📘文档）

### 6. qlib

- **仓库**：https://github.com/microsoft/qlib ｜ **许可**：MIT ｜ **星标**：⭐ 51.0k
- **最近更新**：2026-12-09（10 天前，活跃）
- **状态**：活跃
- **能力点**：A10 F10 ｜ **归属**：F · 应用形态能力
- **项目详情**：Qlib is an AI-oriented Quant investment platform that aims to use AI tech to empower Quant Research, from exploring ideas to implementing productions. Qlib supports diverse ML modeling paradigms, including supervised learning, market dynamics modeling, and RL, and is now equipped with https://github.com/microsoft/RD-Ag…
- **核心能力特点**：能力拆解：F10 科研全流程辅助：微软开源的 AI 量化投研平台：提供 Point-in-Time 数据库、强化学习与元学习训练框架及 HIST、TRA 等多种预测模型，支持在线服务与模型自动滚动、基于规划的组合优化；可搭配 RD-Agent 多代理框架自动挖掘因子与优化模型。 / A10 多代理编排｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 7. MindsDB

- **仓库**：https://github.com/mindsdb/mindshub ｜ **许可**：未检出 ｜ **星标**：⭐ 39.9k
- **最近更新**：2026-11-25（24 天前，活跃）
- **状态**：改名→mindsdb/mindshub（原 mindsdb/mindsdb）
- **能力点**：D7 F7 ｜ **归属**：F · 应用形态能力
- **项目详情**：F7/D7 企业数据源接入 AI 的统一查询层（NL2SQL）
- **核心能力特点**：能力拆解：F7/D7 企业数据源接入 AI 的统一查询层（NL2SQL）｜吸收路径：🅱
- **开发环境**：（仓库无语言元数据，以官方仓库声明为准） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Linux、Windows、macOS（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker Compose 编排（含 api、cowork-data、web）；README 佐证：This repository is the **platform superproject**: it pulls together the desktop/web app, the agent backend, and the data engine so you can build and run the whole stack from source. ｜ **macOS.** Download the desktop app（https://downloads.mindsdb.com/mindshub-cowork/mac/mindshub-cowork-latest.pkg） (.pkg).；需源码构建；README 佐证：This repository is the **platform superproject**: it pulls together the desktop/web app, the agent backend, and the data engine so you can build and run the whole stack from source. ｜ **macOS.** Download the desktop app（https://downloads.mindsdb.com/mindshub-cowork/mac/mindshub-cowork-latest.pkg） (.pkg).（✅README + ✅实测（仓库 compose 文件） + 📘文档）

### 8. FinceptTerminal

- **仓库**：https://github.com/Fincept-Corporation/FinceptTerminal ｜ **许可**：AGPL-3.0 ｜ **星标**：⭐ 34.7k
- **最近更新**：2026-12-10（9 天前，活跃）
- **状态**：活跃
- **能力点**：F7 ｜ **归属**：F · 应用形态能力
- **项目详情**：FinceptTerminal is a modern finance application offering advanced market analytics, investment research, and economic data tools, designed for interactive exploration and data-driven decision-making in a user-friendly environment.
- **核心能力特点**：能力拆解：F7 对话式数据探索：开源金融研究终端：C++20 原生桌面，Qt6 界面内嵌 Python 分析，单二进制无 Electron；行情、股权研究、组合管理、回测、算法交易、衍生品与宏观等模块，AI 对话接自有 LLM Key，数据在本地从自有数据源抓取；另有闭源商业版同核双版｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.11（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：macOS、Linux、Windows、CUDA/ROCm、浏览器/Web（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`numpy`、`pandas`、`openpyxl`、`vectorbt`、`backtesting`、`zipline-reloaded`、`exchange-calendars`、`bt`、`ffn`、`yfinance`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 debian:trixie-slim）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：Markets · Backtests · Portfolios · Watchlists · Memory — 800+ primary data sources, running around the clock. ｜ State-of-the-art financial intelligence platform with institutional-grade financial analytics, AI automation, and unlimited data connectivity.；需配置 API Key/环境变量；README 佐证：Markets · Backtests · Portfolios · Watchlists · Memory — 800+ primary data sources, running around the clock. ｜ State-of-the-art financial intelligence platform with institutional-grade financial analytics, AI automation, and unlimited data connectivity.（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile） + 📘文档）

### 9. storm

- **仓库**：https://github.com/stanford-oval/storm ｜ **许可**：MIT ｜ **星标**：⭐ 32.0k（较 11-20 +42）
- **最近更新**：2025-09-30（445 天前，停更风险）
- **状态**：停更445天 ｜ ⚠️ 降级
- **能力点**：F10 ｜ **归属**：F · 应用形态能力
- **项目详情**：An LLM-powered knowledge curation system that researches a topic and generates a full-length report with citations.
- **核心能力特点**：能力拆解：F10 多视角报告｜吸收路径：🅰
- **历史体检结论**：**深度研究改用 deer-flow / gpt-researcher**
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：>=3.10；依赖约束 python=3.11（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、跨平台（OS Independent）（✅实测（CI 矩阵） + ✅实测（仓库 pyproject.toml 平台分类器））
- **运行环境 · 依赖项**：`dspy_ai`、`wikipedia`、`sentence-transformers`、`toml`、`langchain-text-splitters`、`trafilatura`、`langchain-huggingface`、`qdrant-client`、`langchain-qdrant`、`numpy`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：To install the knowledge storm library, use pip install knowledge-storm. ｜ conda create -n storm python=3.11；需配置 API Key/环境变量；README 佐证：To install the knowledge storm library, use pip install knowledge-storm. ｜ conda create -n storm python=3.11（✅README + 📘文档）

### 10. gpt-researcher

- **仓库**：https://github.com/assafelovic/gpt-researcher ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 30.9k（较 11-20 +123）
- **最近更新**：2026-11-23（26 天前，活跃）
- **状态**：活跃
- **能力点**：F10 ｜ **归属**：F · 应用形态能力
- **项目详情**：An autonomous agent that conducts deep research on any data using any LLM providers
- **核心能力特点**：能力拆解：F10 多代理调研｜吸收路径：🅱/🅳
- **开发环境**：pip / uv / conda（Python 包），构建后端 poetry ｜ **版本要求**：>=3.12（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、服务端、MCP 服务端、浏览器/Web、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`authors`、`license`、`aiofiles`、`aiohappyeyeballs`、`aiohttp`、`aiosignal`、`annotated-types`、`anyio`、`arxiv`、`attrs`、`aiofiles`、`aiohappyeyeballs`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 discord-bot、gpt-researcher、gpt-researcher-tests、gptr-nextjs）；README 佐证：🎯 Smart context filtering with Jev（#-smart-context-filtering-with-jev）, with no API key or embeddings required by default. ｜ 📂 Maintains memory and context throughout research.；PyPI 官方包 gpt-researcher 0.17.0（pip/uv 安装）；需配置 API Key/环境变量；README 佐证：🎯 Smart context filtering with Jev（#-smart-context-filtering-with-jev）, with no API key or embeddings required by default. ｜ 📂 Maintains memory and context throughout research.（✅README + ✅实测（PyPI） + ✅实测（仓库 compose 文件） + 📘文档）

### 11. Chat2DB

- **仓库**：https://github.com/OtterMind/Chat2DB ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 28.4k
- **最近更新**：2026-11-11（38 天前）
- **状态**：活跃
- **能力点**：F7 ｜ **归属**：F · 应用形态能力
- **项目详情**：Chat2DB is a free, cross-platform, local-first database client and SQL workspace for developers, DBAs, analysts, and data teams. Connect to 40+ databases, manage data, edit and run SQL, and use your o
- **核心能力特点**：能力拆解：F7 对话式数据探索：本地优先的数据库自然语言客户端｜吸收路径：🅱
- **开发环境**：Maven / Gradle（JDK） ｜ **版本要求**：Node.js 24（✅实测（GitHub Actions 工作流版本矩阵））
- **运行环境 · 系统平台**：Linux、Windows、macOS、容器化（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`org.projectlombok:lombok`、`org.projectlombok:lombok-mapstruct-binding`、`org.mongodb:bson`、`org.jetbrains:annotations`、`ai.chat2db:chat2db-community-bootstrap`、`ai.chat2db:chat2db-community-updater`、`ai.chat2db:chat2db-community-sqlx`、`net.java.dev.jna:jna-platform`、`org.springframework.boot:spring-boot-dependencies`、`org.springframework.ai:spring-ai-bom`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：**Chat2DB Community 5.4.0-beta.1 (early preview)（https://github.com/OtterMind/Chat2DB/releases/tag/v5.4.0-beta.1）** — installers for macOS, Windows and Linux. ｜ Download the installer for your platform from GitHub Releases（https://github.com/OtterMind/Chat2DB/releases）, install it, and start connecting to your databases. No further setup is required.；需配置 API Key/环境变量；README 佐证：**Chat2DB Community 5.4.0-beta.1 (early preview)（https://github.com/OtterMind/Chat2DB/releases/tag/v5.4.0-beta.1）** — installers for macOS, Windows and Linux. ｜ Download the installer for your platform from GitHub Releases（https://github.com/OtterMind/Chat2DB/releases）, install it, and start connecting to your databases. No further setup is required.（✅README + 📘文档）

### 12. dexter

- **仓库**：https://github.com/virattt/dexter ｜ **许可**：未检出 ｜ **星标**：⭐ 28.1k
- **最近更新**：2026-09-23（87 天前）
- **状态**：活跃
- **能力点**：A3 F10 ｜ **归属**：F · 应用形态能力
- **项目详情**：An autonomous agent for deep financial research
- **核心能力特点**：能力拆解：F10 科研全流程辅助：金融研究代理：把复杂问题拆成研究步骤，自主取数、自检与迭代，直到给出有数据支撑的结论，附评测与调试路径。 / A3 计划-执行分离｜吸收路径：🅰
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Linux、Windows、macOS（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`@langchain/anthropic@^1.5.11`、`@langchain/core@^1.2.12`、`@langchain/exa@^1.0.1`、`@langchain/google-genai@^2.1.26`、`@langchain/ollama@^1.2.6`、`@langchain/openai@^1.3.1`、`@langchain/tavily@^1.2.0`、`@mariozechner/pi-tui@^0.52.12`、`@mozilla/readability@^0.6.0`、`@whiskeysockets/baileys@7.0.0-rc.9`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：OpenAI API key (get here（https://platform.openai.com/api-keys）) ｜ Financial Datasets API key (get here（https://financialdatasets.ai）)；需配置 API Key/环境变量；README 佐证：OpenAI API key (get here（https://platform.openai.com/api-keys）) ｜ Financial Datasets API key (get here（https://financialdatasets.ai）)（✅README + 📘文档）

### 13. pandas-ai

- **仓库**：https://github.com/sinaptik-ai/pandas-ai ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 24.0k（较 11-20 +8）
- **最近更新**：2025-10-28（417 天前，停更风险）
- **状态**：停更417天 ｜ ⚠️ 维持
- **能力点**：F7 ｜ **归属**：F · 应用形态能力
- **项目详情**：Chat with your database or your datalake (SQL, CSV, parquet). PandasAI makes data analysis conversational using LLMs and RAG.
- **核心能力特点**：能力拆解：F7 ⚠️｜吸收路径：🅰
- **历史体检结论**：数据分析 Agent 已并入平台化路线
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.10–3.11（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、容器化（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`astor`、`duckdb`、`jinja2`、`matplotlib`、`numpy`、`openpyxl`、`pandas`、`pillow`（✅实测（PyPI requires_dist））
- **运行环境 · 部署要求**：Docker Compose 编排（含 client、pandabi-network、postgresql、server）；README 佐证：pip install pandasai ｜ pip install pandasai-litellm；PyPI 官方包 pandasai 3.0.0（pip/uv 安装）；README 佐证：pip install pandasai ｜ pip install pandasai-litellm（✅README + ✅实测（PyPI） + ✅实测（仓库 compose 文件））

### 14. marimo

- **仓库**：https://github.com/marimo-team/marimo ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 23.7k（较 11-20 +132）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：F8 ｜ **归属**：F · 应用形态能力
- **项目详情**：A reactive notebook for Python — run reproducible experiments, query with SQL, execute as a script, deploy as an app, and version with git. Stored as pure Python. All in a modern, AI-native editor.
- **核心能力特点**：能力拆解：F8 响应式/AI聊天｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：>=3.11（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：macOS、Linux、浏览器/Web（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics））
- **运行环境 · 依赖项**：`license-files`、`classifiers`、`click`、`,
    # code completion (upper bound applied temporarily for resolution)`、`,
    # compile markdown to html`、`,
    # add features to markdown
    # - 10.11.2 introduced the codeblock handling we rely on
    # - 10.21.2 stopped passing `filename`、`,
    # syntax highlighting of code in markdown`、`,
    # for reading, writing configs`、`,
    # for managing frontmatter headers in markdown`、`,
    # web server
    # - 0.23.0 fixed WebSocket schemes behind trusted proxies`、`click`、`docutils`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 python:3.13-slim）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：pip install marimo && marimo tutorial intro ｜ memory, eliminating hidden state.；PyPI 官方包 marimo 0.26.0（pip/uv 安装）；需配置 API Key/环境变量；README 佐证：pip install marimo && marimo tutorial intro ｜ memory, eliminating hidden state.（✅README + ✅实测（Dockerfile） + ✅实测（PyPI） + ✅实测（仓库 Dockerfile） + 📘文档）

### 15. livekit

- **仓库**：https://github.com/livekit/livekit ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 22.4k（较 11-20 +101）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：F13 ｜ **归属**：F · 应用形态能力
- **项目详情**：End-to-end realtime stack for connecting humans and AI
- **核心能力特点**：能力拆解：F13 WebRTC 基础设施｜吸收路径：🅱
- **开发环境**：go modules ｜ **版本要求**：Go ≥1.26.0（✅实测（仓库 go.mod））
- **运行环境 · 系统平台**：Linux、服务端、浏览器/Web、容器化、Kubernetes（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`github.com/bep/debounce`、`github.com/d5/tengo/v2`、`github.com/dennwc/iters`、`github.com/dustin/go-humanize`、`github.com/elliotchance/orderedmap/v3`、`github.com/florianl/go-tc`、`github.com/frostbyte73/core`、`github.com/gammazero/deque`、`github.com/gammazero/workerpool`、`github.com/golang-jwt/jwt/v5`、`github.com/bep/debounce`、`github.com/d5/tengo/v2`（✅实测（go.mod require） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 golang:1.26-bookworm、golang:1.27.3-alpine3.24@sha256:f2c872bcee949b7be9c490efd02b48a8a2fbf947cdf533f1c58525ec9d8170fd）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：LiveKit（https://livekit.com） is an open source platform for building voice, video, and physical AI agents. ｜ Easy to deploy: single binary, Docker or Kubernetes；Go module v1.13.11（go install）；需配置 API Key/环境变量；README 佐证：LiveKit（https://livekit.com） is an open source platform for building voice, video, and physical AI agents. ｜ Easy to deploy: single binary, Docker or Kubernetes（✅README + ✅实测（Dockerfile） + ✅实测（Go proxy） + ✅实测（仓库 Dockerfile） + 📘文档）

### 16. teable

- **仓库**：https://github.com/teableio/teable ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 22.1k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：F3 F7 ｜ **归属**：F · 应用形态能力
- **项目详情**：✨ AI Spreadsheet for Business
- **核心能力特点**：能力拆解：F7 对话式数据探索：表格数据库与应用平台：表面像电子表格、底层是真数据库，代理可在数据上建自动化与内部应用，支持自托管。 / F3 低代码 Agent 平台｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：PostgreSQL（📘文档）
- **运行环境 · 部署要求**：README 佐证：2. Deploying it yourself? Start from the Deployment guide（https://help.teable.ai/en/deploy/choose） — standalone in minutes, or the full AI platform on your own machines. ｜ Four platforms in one；README 佐证：2. Deploying it yourself? Start from the Deployment guide（https://help.teable.ai/en/deploy/choose） — standalone in minutes, or the full AI platform on your own machines. ｜ Four platforms in one（✅README）

### 17. FinGPT

- **仓库**：https://github.com/AI4Finance-Foundation/FinGPT ｜ **许可**：MIT ｜ **星标**：⭐ 21.7k（较 11-20 +122）
- **最近更新**：2026-11-18（31 天前）
- **状态**：活跃
- **能力点**：F10 ｜ **归属**：F · 应用形态能力
- **项目详情**：FinGPT: Open-Source Financial Large Language Models! Revolutionize 🔥 We release the trained model on HuggingFace.
- **核心能力特点**：能力拆解：F10 金融NLP｜吸收路径：🅰
- **开发环境**：pip / uv / conda（PyPI 包 `fingpt`） ｜ **版本要求**：>=3.6（✅实测（PyPI requires_python））
- **运行环境 · 系统平台**：Linux、CUDA/ROCm（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`setuptools`、`wheel`、CUDA/ROCm 加速环境（✅实测（PyPI requires_dist） + 📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 nvidia/cuda:11.8.0-runtime-ubuntu22.04）；镜像含 CUDA 运行时；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：<https://huggingface.co/FinGPT> ｜ pip install -r requirements.txt；PyPI 官方包 fingpt 0.0.1（pip/uv 安装）；README 佐证：<https://huggingface.co/FinGPT> ｜ pip install -r requirements.txt（✅README + ✅实测（Dockerfile） + ✅实测（PyPI） + ✅实测（仓库 Dockerfile））

### 18. Tongyi DeepResearch

- **仓库**：https://github.com/Alibaba-NLP/DeepResearch ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 20.2k（较 11-20 +28）
- **最近更新**：2026-02-27（295 天前，停更风险）
- **状态**：停更295天
- **能力点**：F10 ｜ **归属**：F · 应用形态能力
- **项目详情**：Tongyi Deep Research, the Leading Open-source Deep Research Agent
- **核心能力特点**：能力拆解：F10 通义深度研究模型+Agent｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python ≥3.9（参考下限）；依赖约束 python=3.10.0（✅README（依赖版本约束））
- **运行环境 · 系统平台**：浏览器/Web（✅实测（GitHub topics））
- **运行环境 · 依赖项**：`aiofiles`、`aiohappyeyeballs`、`aiohttp`、`aiosignal`、`alibabacloud-credentials`、`alibabacloud-credentials-api`、`alibabacloud-docmind-api20220711`、`alibabacloud_gateway_spi`、`alibabacloud-tea`、`alibabacloud-tea-openapi`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：🤗 <a href="https://huggingface.co/Alibaba-NLP/Tongyi-DeepResearch-30B-A3B" target="_blank">HuggingFace</a> ｜ ｜ It is strongly advised to create an isolated environment using conda or virtualenv.；需配置 API Key/环境变量；README 佐证：🤗 <a href="https://huggingface.co/Alibaba-NLP/Tongyi-DeepResearch-30B-A3B" target="_blank">HuggingFace</a> ｜ ｜ It is strongly advised to create an isolated environment using conda or virtualenv.（✅README + 📘文档）

### 19. ChatPaper

- **仓库**：https://github.com/kaixindelele/ChatPaper ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 20.1k
- **最近更新**：2026-03-02（292 天前，停更风险）
- **状态**：停更292天
- **能力点**：F10 ｜ **归属**：F · 应用形态能力
- **项目详情**：Use ChatGPT to summarize the arXiv papers. 全流程加速科研，利用chatgpt进行论文全文总结+专业翻译+润色+审稿+审稿回复
- **核心能力特点**：能力拆解：F10 科研全流程辅助：科研论文一站式工具：按关键词抓取 arXiv 最新论文并生成固定格式总结，附全文翻译、润色、审稿意见与审稿回复，支持本地 PDF 处理，用于论文初筛。｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Linux、Windows、容器化（✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`arxiv`、`PyMuPDF`、`requests`、`tiktoken`、`tenacity`、`pybase64`、`Pillow`、`openai`、`markdown`、`aiofiles`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 chatpaper、chatpaper_export、chatpaper_log、chatpaper_pdf_files、chatpaper_response_file）；README 佐证：**所有功能免费，代码开源，大家放心使用！** 关于API如何获取，首先你得有一个没有被封的ChatGPT账号，然后获取Api Key（https://chatgpt.cn.obiscr.com/blog/posts/2023/How-to-get-api-key/） ,填入即可！ ｜ 👷‍♂️HuggingFace在线部署（#HuggingFace在线部署）；需配置 API Key/环境变量；README 佐证：**所有功能免费，代码开源，大家放心使用！** 关于API如何获取，首先你得有一个没有被封的ChatGPT账号，然后获取Api Key（https://chatgpt.cn.obiscr.com/blog/posts/2023/How-to-get-api-key/） ,填入即可！ ｜ 👷‍♂️HuggingFace在线部署（#HuggingFace在线部署）（✅README + ✅实测（仓库 compose 文件） + 📘文档）

### 20. deep-research

- **仓库**：https://github.com/dzhng/deep-research ｜ **许可**：MIT ｜ **星标**：⭐ 19.9k
- **最近更新**：2026-04-11（252 天前，停更风险）
- **状态**：停更252天
- **能力点**：F10 ｜ **归属**：F · 应用形态能力
- **项目详情**：An AI-powered research assistant that performs iterative, deep research on any topic by combining search engines, web scraping, and large language models. The goal of this repo is to provide the simp
- **核心能力特点**：能力拆解：F10 科研全流程辅助：迭代式深度研究助手｜吸收路径：🅱
- **开发环境**：Node.js + npm/pnpm（npm 包 open-deep-research） ｜ **版本要求**：Node.js 22.x（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：Linux、容器化（✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`@ai-sdk/fireworks@^0.1.14`、`@ai-sdk/openai@^1.1.9`、`@mendable/firecrawl-js@^1.16.0`、`ai@^4.1.17`、`cors@^2.8.5`、`express@^4.18.3`、`js-tiktoken@^1.0.17`、`lodash-es@^4.17.21`、`p-limit@^6.2.0`、`uuid@^9.0.1`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 deep-research）；README 佐证：API keys for: ｜ npm install；需配置 API Key/环境变量；README 佐证：3. Set up environment variables in a .env.local file: ｜ 2. Rename .env.example to .env.local and set your API keys（✅README + ✅实测（仓库 compose 文件） + 📘文档）

### 21. Qbot

- **仓库**：https://github.com/UFund-Me/Qbot ｜ **许可**：MIT ｜ **星标**：⭐ 18.9k
- **最近更新**：2026-03-11（283 天前，停更风险）
- **状态**：停更283天
- **能力点**：F7 ｜ **归属**：F · 应用形态能力
- **项目详情**：[🔥updating ...] AI 自动量化交易机器人(完全本地部署) AI-powered Quantitative Investment Research Platform. 📃 online docs: https://ufund-me.github.io/Qbot ✨ :news: qbot-mini: https://github.com/Charmve/iQuant
- **核心能力特点**：能力拆解：F7 对话式数据探索：AI 智能量化投研平台：数据层/策略层/交易引擎分层抽象，支持股票、基金、期货、虚拟货币，内置经典与机器学习、强化学习策略库及自动化因子挖掘工作流，覆盖从回测、模拟交易到实盘的闭环，邮件/飞书/微信多路消息提示｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.8–3.10（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 gitlab/gitlab-runner-helper:${tag}）；README 佐证：pip install -r dev/requirements.txt ｜ qbot_pro | 股票、期货、基金、虚拟货币 | Win、Linux、Mac|；README 佐证：pip install -r dev/requirements.txt ｜ qbot_pro | 股票、期货、基金、虚拟货币 | Win、Linux、Mac|（✅README + ✅实测（仓库 Dockerfile））

### 22. DocsGPT

- **仓库**：https://github.com/arc53/DocsGPT ｜ **许可**：MIT ｜ **星标**：⭐ 18.4k
- **最近更新**：2026-11-28（21 天前，活跃）
- **状态**：活跃
- **能力点**：F10 ｜ **归属**：F · 应用形态能力
- **项目详情**：Private AI platform for agents, assistants and enterprise search. Built-in Agent Builder, Deep research, Document analysis, Multi-model support, and API connectivity for agents.
- **核心能力特点**：能力拆解：F10 科研全流程辅助：私有化的文档问答与 Agent 平台｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包），构建后端 hatchling ｜ **版本要求**：>=3.12（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、Windows、macOS、容器化、Kubernetes（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`dynamic`、`license-files`、`authors`、`keywords`、`classifiers`、`a2wsgi`、`alembic`、`anthropic`、`beautifulsoup4`、`boto3`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 backend、caddy、caddy_config、caddy_data、decider）；README 佐证：Self-host in one command. On macOS and Linux: ｜ On Windows (PowerShell): irm https://docs.ac/install.ps1 | iex；支持离线/内网部署；README 佐证：Self-host in one command. On macOS and Linux: ｜ On Windows (PowerShell): irm https://docs.ac/install.ps1 | iex（✅README + ✅实测（仓库 compose 文件） + 📘文档）

### 23. data-formulator

- **仓库**：https://github.com/microsoft/data-formulator ｜ **许可**：MIT ｜ **星标**：⭐ 17.7k（较 11-20 +10）
- **最近更新**：2026-11-25（24 天前，活跃）
- **状态**：活跃
- **能力点**：F7 ｜ **归属**：F · 应用形态能力
- **项目详情**：🪄 Data Formulator is an interactive AI-powered data analysis system makes it easy to connect, explore and visualize data.
- **核心能力特点**：能力拆解：F7 概念绑定可视化｜吸收路径：🅳
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.11；依赖约束 data_formulator==0.8.0b1（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、Windows、macOS、浏览器/Web、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`@azure/msal-browser@^5.6.3`、`@codemirror/lang-json@^6.0.2`、`@codemirror/lang-markdown@^6.5.1`、`@emotion/react@^11.14.0`、`@emotion/styled@^11.14.0`、`@fontsource/roboto@^4.5.5`、`@fontsource/roboto-mono@^5.3.0`、`@mui/icons-material@^7.1.1`、`@mui/lab@^7.0.1-beta.18`、`@mui/material@^7.1.1`、`PyJWT`、`flask-session`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 data-formulator、data_formulator_home）；README 佐证：sources and maintains a data memory to remember the relationships between them. ｜ **More data sources:** use files, local folders, databases, and platforms such as Databricks.；PyPI 官方包 data-formulator 0.7.0（pip/uv 安装）；README 佐证：sources and maintains a data memory to remember the relationships between them. ｜ **More data sources:** use files, local folders, databases, and platforms such as Databricks.（✅README + ✅实测（PyPI） + ✅实测（仓库 compose 文件））

### 24. pipecat

- **仓库**：https://github.com/pipecat-ai/pipecat ｜ **许可**：BSD-2-Clause ｜ **星标**：⭐ 17.4k（较 11-20 +98）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：F13 ｜ **归属**：F · 应用形态能力
- **项目详情**：Open Source framework for voice agents, multimodal apps, and realtime AI. Maintained by Daily and the community.
- **核心能力特点**：能力拆解：F13 传输无关流水线/打断｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.11（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`dynamic`、`license-files`、`keywords`、`classifiers`、`aiofiles`、`aiohttp`、`docstring_parser`、`loguru~`、`loudness`、`Markdown`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：Building client applications? You can connect to Pipecat from any platform using our official SDKs: ｜ **Using pip?** pip install pipecat-ai and pip install "pipecat-ai[option,...]" work too.；PyPI 官方包 pipecat 0.3.0（pip/uv 安装）；README 佐证：Building client applications? You can connect to Pipecat from any platform using our official SDKs: ｜ **Using pip?** pip install pipecat-ai and pip install "pipecat-ai[option,...]" work too.（✅README + ✅实测（PyPI））

### 25. livekit/agents

- **仓库**：https://github.com/livekit/agents ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 15.3k（较 11-20 +62）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：F13 ｜ **归属**：F · 应用形态能力
- **项目详情**：A framework for building realtime voice AI agents 🤖🎙️📹
- **核心能力特点**：能力拆解：F13 房间内 Agent 框架｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.10–3.13（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、CUDA/ROCm、iOS（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`livekit-agents>`、`livekit-plugins-lemonslice>`、`livekit-plugins-tavus>`、`livekit-plugins-silero>`、`livekit-plugins-turn-detector>`、`python-dotenv>`、`aiohttp>`、`numpy>`、`tzdata>`（✅实测（仓库 pyproject.toml））
- **运行环境 · 部署要求**：Docker Compose 编排（含 app、toxinet、toxiproxy）；README 佐证：**Extensive WebRTC clients**: Build client applications using LiveKit's open-source SDK ecosystem, supporting all major platforms. ｜ pip install "livekit-agents[openai,deepgram,cartesia]"；README 佐证：**Extensive WebRTC clients**: Build client applications using LiveKit's open-source SDK ecosystem, supporting all major platforms. ｜ pip install "livekit-agents[openai,deepgram,cartesia]"（✅README + ✅实测（仓库 compose 文件））

### 26. speech-to-speech

- **仓库**：https://github.com/huggingface/speech-to-speech ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 14.0k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：F13 ｜ **归属**：F · 应用形态能力
- **项目详情**：Build voice agents with open-source models
- **核心能力特点**：能力拆解：F13 实时语音 Agent 框架：全本地开源语音 Agent 流水线：Silero VAD、Parakeet 语音识别、Qwen 对话、TTS 各环节可替换，服务端实现 OpenAI Realtime 协议（WebSocket/WebRTC），一条命令本机跑通，已用于机器人对话后端。｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.11；依赖约束 Python<3.13（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、Windows、macOS（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`license-files`、`authors`、`keywords`、`classifiers`、`anyio`、`certifi`、`fastapi`、`huggingface-hub`、`jsonschema`、`nltk`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 llama、openwebui、openwebui-data、pipeline）；镜像含 CUDA 运行时；README 佐证：A low-latency voice agent built from open models that **runs entirely on your computer**. One command starts a conversation: no API key, no cloud service. ｜ This pipeline runs in production as the conversation backend for thousands of Reachy Mini（https://huggingface.co/blog/reachy-mini） robots.；需配置 API Key/环境变量；README 佐证：A low-latency voice agent built from open models that **runs entirely on your computer**. One command starts a conversation: no API key, no cloud service. ｜ This pipeline runs in production as the conversation backend for thousands of Reachy Mini（https://huggingface.co/blog/reachy-mini） robots.（✅README + ✅实测（Dockerfile） + ✅实测（仓库 compose 文件） + 📘文档）

### 27. nofx

- **仓库**：https://github.com/NoFxAiOS/nofx ｜ **许可**：AGPL-3.0 ｜ **星标**：⭐ 13.4k
- **最近更新**：2026-11-04（45 天前）
- **状态**：活跃
- **能力点**：A1 F7 ｜ **归属**：F · 应用形态能力
- **项目详情**：Your AI trading terminal assistant for US stocks, commodities, forex, and crypto.
- **核心能力特点**：能力拆解：F7 对话式数据探索：交易终端助手：在图表旁与代理讨论进场方案并逐单确认，另可让策略常驻托管，覆盖多家交易所与多类资产。 / A1 工具调用循环｜吸收路径：🅱
- **开发环境**：go modules ｜ **版本要求**：Go ≥1.26.10（✅实测（仓库 go.mod））
- **运行环境 · 系统平台**：Linux、Windows、macOS、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`requests`、`github.com/adshao/go-binance/v2`、`github.com/agiledragon/gomonkey/v2`、`github.com/antihax/optional`、`github.com/bybit-exchange/bybit.go.api`、`github.com/elliottech/lighter-go`、`github.com/ethereum/go-ethereum`、`github.com/gateio/gateapi-go/v6`、`github.com/gin-gonic/gin`、`github.com/golang-jwt/jwt/v5`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 nofx、nofx-frontend、nofx-network）；README 佐证：One-line install — Linux / macOS** ｜ curl -fsSL https://raw.githubusercontent.com/NoFxAiOS/nofx/main/install.sh | bash；README 佐证：One-line install — Linux / macOS** ｜ curl -fsSL https://raw.githubusercontent.com/NoFxAiOS/nofx/main/install.sh | bash（✅README + ✅实测（仓库 compose 文件））

### 28. personaplex

- **仓库**：https://github.com/NVIDIA/personaplex ｜ **许可**：MIT ｜ **星标**：⭐ 12.5k
- **最近更新**：2026-11-30（19 天前，活跃）
- **状态**：活跃
- **能力点**：E4 F13 ｜ **归属**：F · 应用形态能力
- **项目详情**：PersonaPlex code.
- **核心能力特点**：能力拆解：F13 实时语音 Agent 框架：全双工语音对话模型：以文字角色提示与音频音色条件控制人格，边说边听、低延迟，可本地起服务接入浏览器。 / E4 零样本语音克隆｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Linux、CUDA/ROCm、纯 CPU 可跑（✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：CUDA/ROCm 加速环境（📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 personaplex）；镜像含 CUDA 运行时；README 佐证：pip install moshi/. ｜ Extra step for Blackwell based GPUs as suggested in (See https://github.com/NVIDIA/personaplex/issues/2):；README 佐证：pip install moshi/. ｜ Extra step for Blackwell based GPUs as suggested in (See https://github.com/NVIDIA/personaplex/issues/2):（✅README + ✅实测（Dockerfile） + ✅实测（仓库 compose 文件））

### 29. moshi

- **仓库**：https://github.com/kyutai-labs/moshi ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 11.7k
- **最近更新**：2026-09-09（101 天前）
- **状态**：活跃
- **能力点**：E3 F13 ｜ **归属**：F · 应用形态能力
- **项目详情**：Moshi is a speech-text foundation model and full-duplex spoken dialogue framework. It uses Mimi, a state-of-the-art streaming neural audio codec.
- **核心能力特点**：能力拆解：F13 实时语音 Agent 框架：全双工语音对话框架：语音与文本双流联合建模，边说边听并生成内心独白文本，同时提供研究、苹果设备与生产三套推理栈。 / E3 流式低延迟 TTS｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 30. TEN-framework

- **仓库**：https://github.com/TEN-framework/TEN-framework ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 11.2k（较 11-20 +3）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：F13 ｜ **归属**：F · 应用形态能力
- **项目详情**：Open-source framework for conversational voice AI agents
- **核心能力特点**：能力拆解：F13 ⚠️许可限制端侧｜吸收路径：🅳
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.10（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：macOS、Linux、Windows、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`@hookform/resolvers`、`@radix-ui/react-avatar`、`@radix-ui/react-dialog`、`@radix-ui/react-icons`、`@radix-ui/react-label`、`@radix-ui/react-popover`、`@radix-ui/react-select`、`@radix-ui/react-slot`、`@radix-ui/react-tabs`、`@radix-ui/react-tooltip`、`@reduxjs/toolkit`、`agora-rtc-sdk-ng`（✅实测（仓库 go.mod） + ✅实测（仓库 package.json dependencies））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 ghcr.io/ten-framework/ten_agent_build:0.7.12、ghcr.io/ten-framework/ten_agent_build:0.7.14）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：**Keys** | • Agora [App ID][agora-app-id] and [App Certificate][agora-app-certificate]<br>• [OpenAI][openai-api] API key<br>• [Deepgram][deepgram] ASR <br>• [ElevenLabs][elevenlabs] TTS  | ｜ **Installation** | • [Docker][docker] / [Docker Compose][docker-compose]<br>• [Node.js (LTS) v18][nodejs] |；需配置 API Key/环境变量；README 佐证：**Keys** | • Agora [App ID][agora-app-id] and [App Certificate][agora-app-certificate]<br>• [OpenAI][openai-api] API key<br>• [Deepgram][deepgram] ASR <br>• [ElevenLabs][elevenlabs] TTS  | ｜ **Installation** | • [Docker][docker] / [Docker Compose][docker-compose]<br>• [Node.js (LTS) v18][nodejs] |（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile） + 📘文档）

### 31. RealtimeSTT

- **仓库**：https://github.com/KoljaB/RealtimeSTT ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 10.3k（较 11-20 +7）
- **最近更新**：2026-11-11（38 天前）
- **状态**：活跃
- **能力点**：F13 ｜ **归属**：F · 应用形态能力
- **项目详情**：A robust, efficient, low-latency speech-to-text library with advanced voice activity detection, wake word activation and instant transcription.
- **核心能力特点**：能力拆解：F13 本地实时转写｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：>=3.11,<3.13（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、跨平台（OS Independent）、macOS、CUDA/ROCm（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（仓库 pyproject.toml 平台分类器） + 📘文档）
- **运行环境 · 依赖项**：`torch`、`torchaudio`、`PyAudio`、`faster-whisper`、`pvporcupine`、`webrtcvad-wheels`、`halo`、`scipy`、`websockets`、`websocket-client`、`PyAudio`、`colorama`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 cache、nginx、rtstt）；镜像含 CUDA 运行时；README 佐证：Measured once on the Linux x86-64 production host, on a 12-second English ｜ provider, and the tested profile is the CPU Nemotron/Orukeet pair on Linux；PyPI 官方包 realtimestt 1.2.0（pip/uv 安装）；README 佐证：Measured once on the Linux x86-64 production host, on a 12-second English ｜ provider, and the tested profile is the CPU Nemotron/Orukeet pair on Linux（✅README + ✅实测（Dockerfile） + ✅实测（PyPI） + ✅实测（仓库 compose 文件））

### 32. feynman

- **仓库**：https://github.com/Companion-Inc/feynman ｜ **许可**：MIT ｜ **星标**：⭐ 10.2k
- **最近更新**：2026-12-10（9 天前，活跃）
- **状态**：活跃
- **能力点**：F10 ｜ **归属**：F · 应用形态能力
- **项目详情**：The open source AI research agent.
- **核心能力特点**：能力拆解：F10 科研全流程辅助：研究代理命令行工具：内置文献综述、深度调研、论文评审与复现计划等多条工作流，检索多家学术源并保留来源清单。｜吸收路径：🅰
- **开发环境**：Node.js + npm/pnpm（npm 包 @companion-ai/feynman） ｜ **版本要求**：Node.js >=22.22.0（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：Linux、Windows、命令行工具、macOS（✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`@clack/prompts@^1.8.1`、`@companion-ai/alpha-hub@0.1.7`、`@earendil-works/pi-codemode@1.9.0`、`@earendil-works/pi-mcp@1.9.0`、`@earendil-works/pi-schema@1.9.0`、`@earendil-works/pi-telemetry@1.9.0`、`fast-xml-parser@5.12.1`、`pi-btw@0.9.0`、`pi-docparser@4.0.0`、`pi-subagents@0.90.0`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：macOS / Linux: ｜ Windows (PowerShell):；README 佐证：Windows (PowerShell): ｜ Or with npm and Node.js 22.22 or newer: npm install -g @companion-ai/feynman.（✅README）

### 33. local-deep-research

- **仓库**：https://github.com/LearningCircuit/local-deep-research ｜ **许可**：MIT ｜ **星标**：⭐ 9.8k
- **最近更新**：2026-12-13（6 天前，活跃）
- **状态**：活跃
- **能力点**：F10 ｜ **归属**：F · 应用形态能力
- **项目详情**：~95% on SimpleQA (e.g. Qwen3.6-27B on a 3090). Supports all local and cloud LLMs (llama.cpp, Ollama, Google, ...). 10+ search engines - arXiv, PubMed, your private documents. Everything Local & Encrypted.
- **核心能力特点**：能力拆解：F10 科研全流程辅助：本地优先的深度研究助手：多 LLM 加多搜索引擎（arXiv、PubMed、私有文档）做代理式研究并输出带引用报告，数据 SQLCipher 加密，Docker 或 pip 自托管，单卡跑出高 SimpleQA 分。｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.12,<3.15；依赖约束 after~30（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、Windows、服务端、可自托管、CUDA/ROCm、容器化、纯 CPU 可跑（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`dynamic`、`license`、`authors`、`classifiers`、`langchain~`、`langchain-community~`、`langchain-core~`、`langchain-text-splitters~`、`langchain-ollama~`、`langchain-openai~`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 compose-up、elasticsearch、elasticsearch_data、ldr-network、ldr_data）；README 佐证：Option 1: Docker Run (Linux)** ｜ docker run -d -p 11434:11434 --name ollama ollama/ollama；README 佐证：Option 1: Docker Run (Linux)** ｜ docker run -d -p 11434:11434 --name ollama ollama/ollama（✅README + ✅实测（仓库 compose 文件））

### 34. local-deep-researcher

- **仓库**：https://github.com/langchain-ai/local-deep-researcher ｜ **许可**：MIT ｜ **星标**：⭐ 9.4k
- **最近更新**：2026-10-15（65 天前）
- **状态**：活跃
- **能力点**：A3 F10 ｜ **归属**：F · 应用形态能力
- **项目详情**：Fully local web research and report writing assistant
- **核心能力特点**：能力拆解：F10 科研全流程辅助：全本地深度研究助手：给定主题自动检索、总结、反思知识缺口并再检索，可指向本机推理服务，输出带引用的报告。 / A3 计划-执行分离｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.9（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`authors`、`license`、`langgraph`、`langchain-community`、`tavily-python`、`langchain-ollama`、`duckduckgo-search`、`langchain-openai`、`openai`、`langchain_openai`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 python:3.11-slim）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：TAVILY_API_KEY=xxx # the tavily API key to use ｜ PERPLEXITY_API_KEY=xxx # the perplexity API key to use；需配置 API Key/环境变量；README 佐证：TAVILY_API_KEY=xxx # the tavily API key to use ｜ PERPLEXITY_API_KEY=xxx # the perplexity API key to use（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile） + 📘文档）

### 35. OpenResearch

- **仓库**：https://github.com/alphaXiv/OpenResearch ｜ **许可**：MIT ｜ **星标**：⭐ 8.8k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：A6 F10 ｜ **归属**：F · 应用形态能力
- **项目详情**：Turn your coding agents into research agents
- **核心能力特点**：能力拆解：F10 科研全流程辅助：研究代理工作台：把编码代理接上文献检索与实验运行，记录每次实验与产物，支持多种本地或集群算力后端。 / A6 会话持久化与断点续跑｜吸收路径：🅱
- **开发环境**：cargo（Rust 工具链） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：macOS、Linux、Windows（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`tower`、`tokio`、`tokio-util`、`agent-client-protocol`、`reqwest`、`clap`、`serde`、`serde_json`、`toml`、`anyhow`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：<p><sub>macOS 11+ · Windows beta requires <a href="https://gitforwindows.org">Git for Windows</a> · <a href="https://openresearch.sh/docs/install">Linux</a> app needs glibc 2.35+</sub></p> ｜ We recommend using the OpenResearch desktop app.** Download it for your platform:；README 佐证：<p><sub>macOS 11+ · Windows beta requires <a href="https://gitforwindows.org">Git for Windows</a> · <a href="https://openresearch.sh/docs/install">Linux</a> app needs glibc 2.35+</sub></p> ｜ We recommend using the OpenResearch desktop app.** Download it for your platform:（✅README）

### 36. MiroThinker

- **仓库**：https://github.com/MiroMindAI/MiroThinker ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 8.5k
- **最近更新**：2026-11-30（19 天前，活跃）
- **状态**：活跃
- **能力点**：C5 F10 ｜ **归属**：F · 应用形态能力
- **项目详情**：MiroThinker is a deep research agent optimized for complex research and prediction tasks. Our latest models, MiroThinker-1.7, achieves 74.0 and 75.3 on the BrowseComp and BrowseComp Zh, respectively.
- **核心能力特点**：能力拆解：F10 科研全流程辅助：深度研究代理模型系列：面向复杂检索与预测任务训练，支持超长上下文与数百次工具调用，附基准评测脚本。 / C5 端侧推理｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`vllm`、`json-repair`、`regex`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：**\[2025-08-08\]** MiroThinker-v0.1（https://huggingface.co/collections/miromind-ai/mirothinker-v01-689301b6d0563321862d44a1） released. ｜ MiroThinker-1.7-mini  | 30B   |    256K     |      300       | 🤗 link（https://huggingface.co/miromind-ai/MiroThinker-1.7-mini） |；README 佐证：**\[2025-08-08\]** MiroThinker-v0.1（https://huggingface.co/collections/miromind-ai/mirothinker-v01-689301b6d0563321862d44a1） released. ｜ MiroThinker-1.7-mini  | 30B   |    256K     |      300       | 🤗 link（https://huggingface.co/miromind-ai/MiroThinker-1.7-mini） |（✅README）

### 37. deep-searcher

- **仓库**：https://github.com/zilliztech/deep-searcher ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 8.4k
- **最近更新**：2026-09-22（88 天前）
- **状态**：活跃
- **能力点**：D3 F10 ｜ **归属**：F · 应用形态能力
- **项目详情**：Open Source Deep Research Alternative to Reason and Search on Private Data. Written in Python.
- **核心能力特点**：能力拆解：F10 科研全流程辅助：私域数据深度研究 Agent（Zilliz 出品）：组合 DeepSeek/OpenAI/Qwen3 等 LLM 与 Milvus 等向量库，对企业内部文档做检索-评估-推理并产出带引用的报告，支持数据分区、多 embedding 与多供应商配置，pip 安装即用。 / D3 混合检索+重排｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 38. go-stock

- **仓库**：https://github.com/ArvinLovegood/go-stock ｜ **许可**：GPL-3.0 ｜ **星标**：⭐ 8.4k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：F7 ｜ **归属**：F · 应用形态能力
- **项目详情**：🦄🦄🦄AI赋能股票分析：AI加持的股票分析/选股工具。股票行情获取，AI热点资讯分析，AI资金/财务分析，涨跌报警推送。支持A股，港股，美股。支持市场整体/个股情绪分析，AI辅助选股等。数据全部保留在本地。支持DeepSeek，OpenAI， Ollama，LMStudio，AnythingLLM，硅基流动，火山方舟，阿里云百炼等平台或模型。
- **核心能力特点**：能力拆解：F7 对话式数据探索：基于 Wails 与 NaiveUI 的桌面 AI 股票分析工具：内置智能体（React/PlanExecute/DeepAgents 三模式）、百余个 AI 数据工具、技能系统与 MCP 扩展，覆盖 K线分析、资金流、龙虎榜、异动监控与复盘回测，本地 REST 与 MCP 双接口按三级授权暴露工具｜吸收路径：🅱
- **开发环境**：go modules ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Linux、Windows、macOS（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：开发环境主要基于Windows10+，其他平台未测试或功能受限。 ｜ 绿色版：go-stock-windows-amd64.exe（https://github.com/ArvinLovegood/go-stock/releases）；需配置 API Key/环境变量；README 佐证：开发环境主要基于Windows10+，其他平台未测试或功能受限。 ｜ 绿色版：go-stock-windows-amd64.exe（https://github.com/ArvinLovegood/go-stock/releases）（✅README + 📘文档）

### 39. Agents

- **仓库**：https://github.com/GetStream/Agents ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 8.2k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：A1 F13 ｜ **归属**：F · 应用形态能力
- **项目详情**：Quickly build text, voice and video agents. Fast, Go based Agent backend with SDKs for every language. Sensible defaults for search, knowledge, skills, telephony, sandboxes, memory and persistence. Sovereign AI. Take control of your AI.
- **核心能力特点**：能力拆解：F13 实时语音 Agent 框架：Go 语言 Agent 后端：用目录结构加 YAML 定义文本/语音/视频 Agent，内置守栏、知识库、路由、电话、沙箱与持久化，多语言客户端 SDK，主打高并发、边缘加速与可换模型。 / A1 工具调用循环｜吸收路径：🅱
- **开发环境**：go modules ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux、Android、iOS（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 debian:bookworm-slim、golang:1.27-bookworm）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：1. The combination of routing, persistence and memory makes it easy to switch the underlying models. ｜ const api = new Client({ apiKey: "your_api_key" });；需配置 API Key/环境变量；README 佐证：1. The combination of routing, persistence and memory makes it easy to switch the underlying models. ｜ const api = new Client({ apiKey: "your_api_key" });（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile） + 📘文档）

### 40. ChatLab

- **仓库**：https://github.com/ChatLab/ChatLab ｜ **许可**：AGPL-3.0 ｜ **星标**：⭐ 7.8k
- **最近更新**：2026-11-30（19 天前，活跃）
- **状态**：活跃
- **能力点**：F7 ｜ **归属**：F · 应用形态能力
- **项目详情**：Local-first chat history analyzer with AI. | 本地优先的 AI 聊天记录分析工具
- **核心能力特点**：能力拆解：F7 对话式数据探索：本地优先的聊天记录分析桌面应用：WhatsApp、LINE、QQ、Telegram、iMessage 等多平台导出格式归一化，流式解析支撑百万条消息规模，SQL 引擎加 AI Agent（24+ 工具的函数调用）做检索、摘要与洞察，趋势与互动频次可视化，数据不出本机｜吸收路径：🅱
- **开发环境**：Node.js + npm/pnpm（npm 包 ChatLab） ｜ **版本要求**：Node.js >=24 <25；依赖约束 Node.js>=24、pnpm>=11（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：macOS、Linux、Windows、浏览器/Web（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`@tanstack/vue-virtual@^3.13.18`、`@zumer/snapdom@^2.16.0`、`echarts@^6.0.0`、`echarts-wordcloud@^2.1.0`、`markdown-it@^14.1.0`、`pixi-viewport@^6.0.3`、`pixi.js@^8.19.0`、`three@^0.185.0`、`vue-i18n@^11.2.8`、`@electron-toolkit/tsconfig`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：🧩 **Cross-platform normalization**: Different export formats are mapped into a unified model so you can analyze them consistently. ｜ npm i chatlab-cli -g；README 佐证：🧩 **Cross-platform normalization**: Different export formats are mapped into a unified model so you can analyze them consistently. ｜ npm i chatlab-cli -g（✅README）

### 41. paper-orchestra

- **仓库**：https://github.com/google-research/paper-orchestra ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 7.6k
- **最近更新**：2026-12-09（10 天前，活跃）
- **状态**：活跃
- **能力点**：A10 F10 ｜ **归属**：F · 应用形态能力
- **项目详情**：PaperOrchestra is a multi-agent framework for automated AI research paper writing.
- **核心能力特点**：能力拆解：F10 科研全流程辅助：论文写作多代理框架：把大纲、文献综述、章节撰写、润色与绘图分给专职代理，输出符合会议模板的排版稿。 / A10 多代理编排｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python ≥3.9（参考下限）；依赖约束 python=3.11（✅README（依赖版本约束））
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：`google-genai`、`joblib`、`json_repair`、`matplotlib`、`numpy`、`openai`、`opencv-python`、`pydantic`、`PyMuPDF`、`pymupdf4llm`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：1.  **Environment Setup**: The project relies on a Conda environment named paper_orchestra. You can set up a similar environment with Python 3.11 and install the required dependencies. ｜ conda create -n paper_orchestra python=3.11；需配置 API Key/环境变量；README 佐证：1.  **Environment Setup**: The project relies on a Conda environment named paper_orchestra. You can set up a similar environment with Python 3.11 and install the required dependencies. ｜ conda create -n paper_orchestra python=3.11（✅README + 📘文档）

### 42. LLM-Trading-Lab

- **仓库**：https://github.com/LuckyOne7777/LLM-Trading-Lab ｜ **许可**：未检出 ｜ **星标**：⭐ 7.6k
- **最近更新**：2026-06-24（178 天前）
- **状态**：活跃
- **能力点**：A13 F7 ｜ **归属**：F · 应用形态能力
- **项目详情**：This repo powers my experiment where ChatGPT manages a real-money micro-cap stock portfolio.
- **核心能力特点**：能力拆解：F7 对话式数据探索：让 ChatGPT 真金白银管理微型股组合的实盘实验存档与可复用框架：前向决策、每日 CSV 仓位记账、自动止损、对标指数与 Sharpe 等指标分析，沉淀为评估 LLM 投资行为的基准框架，全量交易与决策日志可审计 / A13 评测 harness｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：`numpy`、`pandas`、`yfinance`、`matplotlib`、`pandas_market_calendars`、`pysentiment2`、`openai`、`python-dotenv`、`anthropic`、`git+https://github.com/LuckyOne7777/LLM-Investor-Behavior-Benchmark.git`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：This platform tests those claims using: ｜ Python 3.11+；README 佐证：This platform tests those claims using:（✅README）

### 43. zotero-gpt

- **仓库**：https://github.com/MuiseDestiny/zotero-gpt ｜ **许可**：AGPL-3.0 ｜ **星标**：⭐ 7.6k
- **最近更新**：2026-11-17（32 天前）
- **状态**：活跃
- **能力点**：F10 ｜ **归属**：F · 应用形态能力
- **项目详情**：GPT Meet Zotero.
- **核心能力特点**：能力拆解：F10 科研全流程辅助：Zotero 插件（Awesome GPT）：在文献管理器内结合全文、选中文本与笔记做问答、总结、翻译和整理，把 LLM 阅读辅助嵌入科研文献工作流。｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`@dqbd/tiktoken@^1.0.6`、`@iktakahiro/markdown-it-katex@^4.0.1`、`@pinecone-database/pinecone@^0.0.14`、`blueimp-md5@^2.19.0`、`chromadb@^1.3.1`、`compute-cosine-similarity@^1.0.0`、`crypto@^1.0.1`、`crypto-js@^4.1.1`、`dotenv@^16.0.3`、`gpt-3-encoder@^1.1.4`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 44. Luna-Translator

- **仓库**：https://github.com/VUILabsAI/Luna-Translator ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 7.3k
- **最近更新**：2026-12-11（8 天前，活跃）
- **状态**：活跃
- **能力点**：E12 F13 ｜ **归属**：F · 应用形态能力
- **项目详情**：The world's fastest real-time speech-to-speech simultaneous interpreting product & open-source solution — fastest, most accurate, most scenario-ready across Web, iOS, macOS & Android (Luna API, OpenAI Realtime, Gemini Live).
- **核心能力特点**：能力拆解：F13 实时语音 Agent 框架：实时语音同传开源方案：捕获桌面/会议系统音频做同声传译，输出双语字幕与实时译音 TTS，支持 Luna API、OpenAI Realtime、Gemini Live 多后端经 Go 中继统一 WebSocket 接口，覆盖 Web/iOS/macOS/Android 多端。 / E12 字幕工程｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：Node.js ≥18（参考下限）；依赖约束 for~10（✅README（依赖版本约束））
- **运行环境 · 系统平台**：macOS、Linux、Android、iOS、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`androidx.core:core-ktx:1.16.0`、`androidx.activity:activity-compose:1.10.1`、`androidx.compose.ui:ui:1.8.2`、`androidx.compose.material3:material3:1.3.2`、`org.jetbrains.kotlinx:kotlinx-coroutines-android:1.10.2`、`com.squareup.okhttp3:okhttp:4.12.0`、`junit:junit:4.13.2`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 backend、web、workspace-data）；README 佐证：29-second unsimulated Chinese → English live interpreting demo** (download MP4（docs/assets/official-ios-live-demo.mp4?raw=true）). ｜ **Want this exact live interpreting experience in 10 seconds (no Docker, no API keys)?**；浏览器端使用；需配置 API Key/环境变量；README 佐证：29-second unsimulated Chinese → English live interpreting demo** (download MP4（docs/assets/official-ios-live-demo.mp4?raw=true）). ｜ **Want this exact live interpreting experience in 10 seconds (no Docker, no API keys)?**（✅README + ✅实测（仓库 compose 文件） + 📘文档）

### 45. wukong-robot

- **仓库**：https://github.com/wzpan/wukong-robot ｜ **许可**：MIT ｜ **星标**：⭐ 7.1k
- **最近更新**：2026-11-25（24 天前，活跃）
- **状态**：活跃
- **能力点**：F13 ｜ **归属**：F · 应用形态能力
- **项目详情**：🤖 wukong-robot 是一个简单、灵活、优雅的中文语音对话机器人/智能音箱项目，支持ChatGPT多轮对话能力，还可能是首个支持脑机交互的开源智能音箱项目。
- **核心能力特点**：能力拆解：F13 实时语音 Agent 框架：中文语音对话机器人/智能音箱框架：ASR、NLU、技能插件、TTS 全链路模块化，集成多家中文语音服务与 VITS 声音克隆，支持 Porcupine/snowboy 离线唤醒、脑机唤醒与智能家居联动，附后台管理端。｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux、Windows（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 arm32v7/python:3.8-slim、python:3.8-slim）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：安装简单，支持更多平台。相比 dingdang-robot ，舍弃了 PocketSphinx 的离线唤醒方案，安装变得更加简单，代码量更少，更易于维护并且能在 Mac 以及更多 Linux 系统中运行。 ｜ Intel Edison with Ubilinux （Debian Wheezy 7.8）；README 佐证：安装简单，支持更多平台。相比 dingdang-robot ，舍弃了 PocketSphinx 的离线唤醒方案，安装变得更加简单，代码量更少，更易于维护并且能在 Mac 以及更多 Linux 系统中运行。 ｜ Intel Edison with Ubilinux （Debian Wheezy 7.8）（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 46. openai-realtime-agents

- **仓库**：https://github.com/openai/openai-realtime-agents ｜ **许可**：MIT ｜ **星标**：⭐ 7.0k
- **最近更新**：2026-01-07（346 天前，停更风险）
- **状态**：停更346天
- **能力点**：A10 F13 ｜ **归属**：F · 应用形态能力
- **项目详情**：This is a simple demonstration of more advanced, agentic patterns built on top of the Realtime API.
- **核心能力特点**：能力拆解：F13 实时语音 Agent 框架：OpenAI Realtime API 语音 Agent 官方示例：演示 Chat-Supervisor（实时对话加文本监督者执行工具调用）与 Sequential Handoff（按意图在专家 Agent 间转接）两种模式，Next.js 参考实现。 / A10 多代理编排｜吸收路径：🅳读源码
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：`@openai/agents@^0.0.5`、`@radix-ui/react-icons@^1.3.2`、`dotenv@^16.4.7`、`next@^15.3.1`、`openai@^4.77.3`、`react@^19.0.0`、`react-dom@^19.0.0`、`react-markdown@^9.0.3`、`uuid@^11.0.4`、`zod@^3.24.1`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：This is a Next.js typescript app. Install dependencies with npm i. ｜ Add your OPENAI_API_KEY to your env. Either add it to your .bash_profile or equivalent, or copy .env.sample to .env and add it there.；README 佐证：This is a Next.js typescript app. Install dependencies with npm i. ｜ Add your OPENAI_API_KEY to your env. Either add it to your .bash_profile or equivalent, or copy .env.sample to .env and add it there.（✅README）

### 47. PaperSpine

- **仓库**：https://github.com/WUBING2023/PaperSpine ｜ **许可**：MIT ｜ **星标**：⭐ 6.4k
- **最近更新**：2026-11-27（22 天前，活跃）
- **状态**：活跃
- **能力点**：F10 ｜ **归属**：F · 应用形态能力
- **项目详情**：Open-source AI for Science Skill for research agents. Review literature, run analyses, make scientific figures, and deliver editable papers from chat.
- **核心能力特点**：能力拆解：F10 科研全流程辅助：面向研究 Agent 的 AI for Science 技能（评审 → 写作）｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.10–3.13（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`numpy`、`Pillow`、`pandas`、`openpyxl`、`matplotlib`、`CairoSVG`、`requests`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 48. dograh

- **仓库**：https://github.com/dograh-hq/dograh ｜ **许可**：BSD-2-Clause ｜ **星标**：⭐ 6.4k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：F2 F13 ｜ **归属**：F · 应用形态能力
- **项目详情**：Open source voice AI platform. Self-hosted alternative to Vapi and Retell. On Prem, BYOK across Speech to Speech or LLM/STT/TTS, with a visual workflow builder, MCP native and telephony support.
- **核心能力特点**：能力拆解：F13 实时语音 Agent 框架：自托管语音代理平台：可视化编排通话流程，自带语音转语音或识别加合成两条链路，支持电话接入与工具协议。 / F2 工作流自动化引擎｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.13（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、可自托管、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker Compose 编排（含 dograh-ts-validator-node_modules、dograh-ui-node_modules、dograh-venv、workspace）；README 佐证：An honest comparison on the axes that matter most to teams evaluating voice AI platforms. ｜ If you wish to run the platform on a remote server instead, checkout our Documentation（https://docs.dograh.com/deployment/docker#option-2:-remote-server-deployment）；需配置 API Key/环境变量；README 佐证：An honest comparison on the axes that matter most to teams evaluating voice AI platforms. ｜ If you wish to run the platform on a remote server instead, checkout our Documentation（https://docs.dograh.com/deployment/docker#option-2:-remote-server-deployment）（✅README + ✅实测（仓库 compose 文件） + 📘文档）

### 49. RealChar

- **仓库**：https://github.com/Shaunwei/RealChar ｜ **许可**：MIT ｜ **星标**：⭐ 6.2k
- **最近更新**：2026-01-20（333 天前，停更风险）
- **状态**：停更333天
- **能力点**：F9 F13 ｜ **归属**：F · 应用形态能力
- **项目详情**：🎙️🤖Create, Customize and Talk to your AI Character/Companion in Realtime (All in One Codebase!). Have a natural seamless conversation with AI everywhere (mobile, web and terminal) using LLM OpenAI GPT3.5/4, Anthropic Claude2, Chroma Vector DB, Whisper Speech2Text, ElevenLabs Text2Speech🎙️🤖
- **核心能力特点**：能力拆解：F13 实时语音 Agent 框架：实时 AI 角色应用：自建人格、背景与音色，网页、终端与移动端都能实时对话，模块可按需替换。 / F9 角色扮演创作流｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Linux、iOS、容器化（✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`com.squareup.retrofit2:retrofit:2.9.0`、`com.squareup.retrofit2:converter-gson:2.9.0`、`com.jakewharton.retrofit:retrofit2-rxjava2-adapter:1.0.0`、`com.squareup.okhttp3:okhttp:4.10.0`、`io.reactivex.rxjava3:rxjava:3.1.0`、`io.reactivex.rxjava3:rxandroid:3.0.0`、`io.coil-kt:coil:2.4.0`、`io.coil-kt:coil-compose:2.4.0`、`com.google.android.gms:play-services-auth:20.6.0`、`androidx.core:core-ktx:1.10.1`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 backend、db、default、web）；README 佐证：Demo 3 - with AI Raiden about AI and "real" memory ｜ **Multi-Platform**: You can talk to your AI character on web, terminal and mobile(Yes. we open source our mobile app)；需配置 API Key/环境变量；README 佐证：Demo 3 - with AI Raiden about AI and "real" memory ｜ **Multi-Platform**: You can talk to your AI character on web, terminal and mobile(Yes. we open source our mobile app)（✅README + ✅实测（仓库 compose 文件） + 📘文档）

### 50. livebook

- **仓库**：https://github.com/livebook-dev/livebook ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 6.0k
- **最近更新**：2026-11-24（25 天前，活跃）
- **状态**：活跃
- **能力点**：F8 ｜ **归属**：F · 应用形态能力
- **项目详情**：Automate code & data workflows with interactive Elixir notebooks
- **核心能力特点**：能力拆解：F8 响应式 Notebook：Elixir 交互式笔记本（前端驱动响应流）｜吸收路径：🅰
- **开发环境**：（仓库无语言元数据，以官方仓库声明为准） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Linux、Windows、CUDA/ROCm、macOS、容器化（✅实测（CI 工作流） + ✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`@codemirror/autocomplete`、`@codemirror/commands`、`@codemirror/lang-css`、`@codemirror/lang-html`、`@codemirror/lang-javascript`、`@codemirror/lang-json`、`@codemirror/lang-markdown`、`@codemirror/lang-python`、`@codemirror/lang-sql`、`@codemirror/lang-xml`、`@codemirror/lang-yaml`、`@codemirror/language`（✅实测（仓库 package.json dependencies））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 ${BASE_IMAGE}）；镜像含 CUDA 运行时；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：macOS (arm64)（https://github.com/livebook-dev/livebook/releases/latest/download/Livebook-darwin-aarch64.dmg）, ｜ macOS (x64)（https://github.com/livebook-dev/livebook/releases/latest/download/Livebook-darwin-x64.dmg）,；README 佐证：macOS (arm64)（https://github.com/livebook-dev/livebook/releases/latest/download/Livebook-darwin-aarch64.dmg）, ｜ macOS (x64)（https://github.com/livebook-dev/livebook/releases/latest/download/Livebook-darwin-x64.dmg）,（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 51. ai-data-science-team

- **仓库**：https://github.com/business-science/ai-data-science-team ｜ **许可**：MIT ｜ **星标**：⭐ 5.5k
- **最近更新**：2026-01-28（325 天前，停更风险）
- **状态**：停更325天
- **能力点**：A10 F7 ｜ **归属**：F · 应用形态能力
- **项目详情**：An AI-powered data science team of agents to help you perform common data science tasks 10X faster.
- **核心能力特点**：能力拆解：F7 对话式数据探索：数据科学代理团队：把读取、清洗、可视化、建模与评测拆给专职代理，并提供可视化流水线工作台与可复现脚本。 / A10 多代理编排｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：`ai-data-science-team`、`streamlit`、`sqlalchemy`、`pandas`、`asyncio`、`langchain`、`langchain-openai`、`langgraph`、`openai`、`missingno`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：Python 3.10+ ｜ OpenAI API key (or Ollama for local models)；需配置 API Key/环境变量；README 佐证：OpenAI API key (or Ollama for local models) ｜ pip install -e .（✅README + 📘文档）

### 52. Pluto.jl

- **仓库**：https://github.com/JuliaPluto/Pluto.jl ｜ **许可**：MIT ｜ **星标**：⭐ 5.4k
- **最近更新**：2026-11-11（38 天前）
- **状态**：活跃
- **能力点**：F8 ｜ **归属**：F · 应用形态能力
- **项目详情**：🎈 Simple reactive notebooks for Julia
- **核心能力特点**：能力拆解：F8 响应式 Notebook：Julia 响应式笔记本（改动自动重算）｜吸收路径：🅰
- **开发环境**：Node.js + npm / pnpm ｜ **版本要求**：Node.js 22.x（✅实测（GitHub Actions 工作流版本矩阵））
- **运行环境 · 系统平台**：Linux、macOS（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`@parcel/config-default`、`mkdirp`、`parcel`、`parcel-reporter-bundle-manifest`、`parcel-resolver-like-a-browser`（✅实测（仓库 package.json dependencies））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 53. Paper2Code

- **仓库**：https://github.com/going-doer/Paper2Code ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 5.1k
- **最近更新**：2026-03-25（269 天前，停更风险）
- **状态**：停更269天
- **能力点**：A10 F10 ｜ **归属**：F · 应用形态能力
- **项目详情**：Paper2Code: Automating Code Generation from Scientific Papers in Machine Learning
- **核心能力特点**：能力拆解：F10 科研全流程辅助：ICLR 论文官方实现 PaperCoder：多 Agent 三阶段（规划-分析-代码生成）把机器学习论文转成可运行代码仓，附 PaperBench 评测，可借鉴论文到实现的流水线设计。 / A10 多代理编排｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 54. open-science

- **仓库**：https://github.com/aipoch/open-science ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 5.0k
- **最近更新**：2026-12-13（6 天前，活跃）
- **状态**：活跃
- **能力点**：F10 ｜ **归属**：F · 应用形态能力
- **项目详情**：The open-source AI research workbench for scientific research and agent workflows. Local-first, model-agnostic desktop app with extensible skills, MCP tools and connectors, Python/R execution and traceable artifacts for reproducible research on macOS, Windows and Linux.
- **核心能力特点**：能力拆解：F10 科研全流程辅助：本地优先的科研工作台桌面应用：模型后端可换，内置技能、MCP 工具、Python/R 执行与可追溯工件，研究记录可打包为 .science 包分享溯源，或导出带旁白的演示影片。｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：桌面端（✅实测（GitHub topics））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 55. deep-research (u14app)

- **仓库**：https://github.com/u14app/deep-research ｜ **许可**：MIT ｜ **星标**：⭐ 4.7k
- **最近更新**：2026-06-18（184 天前，停更风险）
- **状态**：停更184天
- **能力点**：B1 F10 ｜ **归属**：F · 应用形态能力
- **项目详情**：Use any LLMs (Large Language Models) for Deep Research. Support SSE API and MCP server.
- **核心能力特点**：能力拆解：F10 科研全流程辅助：深度研究报告生成器：思考模型与任务模型分工，接多 LLM 与多种搜索引擎，约两分钟产出报告并支持知识图谱；有本地知识库，可经 SSE API 或 MCP 服务对外提供。 / B1 MCP 服务端开发｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：服务端、MCP 服务端（✅实测（GitHub topics））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 56. fastrtc

- **仓库**：https://github.com/gradio-app/fastrtc ｜ **许可**：MIT ｜ **星标**：⭐ 4.6k
- **最近更新**：2026-10-21（59 天前）
- **状态**：活跃
- **能力点**：E3 F13 ｜ **归属**：F · 应用形态能力
- **项目详情**：The python library for real-time communication
- **核心能力特点**：能力拆解：F13 实时语音 Agent 框架：实时通信库：几行代码把任意函数变成音视频流，内置语音活动检测与轮次切换，可挂到网页框架或电话线路。 / E3 流式低延迟 TTS｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.10（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`fastrtc`、`twilio`、`python-dotenv`、`google-genai`、`huggingface_hub`、`openai`、`aiofiles`、`aiohappyeyeballs`、`aiohttp`、`aiohttp-retry`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：pip install fastrtc ｜ pip install "fastrtc[vad, tts]"；README 佐证：pip install fastrtc ｜ pip install "fastrtc[vad, tts]"（✅README）

### 57. ultravox

- **仓库**：https://github.com/fixie-ai/ultravox ｜ **许可**：MIT ｜ **星标**：⭐ 4.6k
- **最近更新**：2025-12-12（372 天前，停更风险）
- **状态**：停更372天
- **能力点**：E6 F13 ｜ **归属**：F · 应用形态能力
- **项目详情**：A fast multimodal LLM for real-time voice
- **核心能力特点**：能力拆解：F13 实时语音 Agent 框架：实时语音多模态模型：把语音直接接入开源大模型，省去独立语音识别环节，输出流式文本，适合搭建低延迟语音助手。 / E6 ASR 精工程（⚠️ 2025-12 后停更）｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 58. jupyter-ai

- **仓库**：https://github.com/jupyterlab/jupyter-ai ｜ **许可**：BSD-3-Clause ｜ **星标**：⭐ 4.5k（较 11-20 +3）
- **最近更新**：2026-11-24（25 天前，活跃）
- **状态**：活跃
- **能力点**：F8 ｜ **归属**：F · 应用形态能力
- **项目详情**：An open source extension that connects AI agents to computational notebooks in JupyterLab.
- **核心能力特点**：能力拆解：F8 Jupyter 扩展｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.11（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`license`、`dynamic`、`jupyter-ai-acp-client`、`jupyter-ai-chat-commands`、`jupyter-ai-persona-manager`、`jupyter-ai-router`、`jupyter-ai-tools`、`jupyter-live-content`、`jupyter-server-mcp`、`jupyterlab-chat`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：PyPI 官方包 jupyter-ai 3.2.0（pip/uv 安装）（✅实测（PyPI））

### 59. RealtimeTTS

- **仓库**：https://github.com/KoljaB/RealtimeTTS ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 4.1k
- **最近更新**：2026-11-18（31 天前）
- **状态**：活跃
- **能力点**：F13 ｜ **归属**：F · 应用形态能力
- **项目详情**：Converts text to speech in realtime
- **核心能力特点**：能力拆解：F13 实时语音 Agent 框架：实时文本转语音｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.10, <3.15（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、跨平台（OS Independent）、CUDA/ROCm、Windows、macOS（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（仓库 pyproject.toml 平台分类器） + 📘文档）
- **运行环境 · 依赖项**：`stream2sentence`、`azure-cognitiveservices-speech`、`cartesia`、`coqui_tts`、`elevenlabs`、`gtts`、`openai`、`requests`、`pyttsx3`、`edge-tts`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：Recommended Engine: Qwen (GPU and CPU) ｜ For supported Windows and Linux systems with an NVIDIA GPU, **QwenEngine is；README 佐证：Recommended Engine: Qwen (GPU and CPU) ｜ For supported Windows and Linux systems with an NVIDIA GPU, **QwenEngine is（✅README）

### 60. vocode-core

- **仓库**：https://github.com/vocodedev/vocode-core ｜ **许可**：MIT ｜ **星标**：⭐ 3.8k
- **最近更新**：2024-11-15（764 天前，停更风险）
- **状态**：停更764天
- **能力点**：F4 F13 ｜ **归属**：F · 应用形态能力
- **项目详情**：🤖 Build voice-based LLM agents. Modular + open source.
- **核心能力特点**：能力拆解：F13 实时语音 Agent 框架：语音应用库：以统一抽象接入转写、语言模型与语音合成服务，把实时流式对话部署到电话与会议渠道，含呼入呼出。 / F4 IM 渠道接入（⚠️ 2024-11 后停更）｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 61. whisper_streaming

- **仓库**：https://github.com/ufal/whisper_streaming ｜ **许可**：MIT ｜ **星标**：⭐ 3.7k
- **最近更新**：2025-11-12（402 天前，停更风险）
- **状态**：停更402天
- **能力点**：F13 ｜ **归属**：F · 应用形态能力
- **项目详情**：Whisper realtime streaming for long speech-to-text transcription and translation
- **核心能力特点**：能力拆解：F13 实时语音 Agent 框架：长语音的实时流式转写｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python ≥3.9（参考下限）；依赖约束 Python>=3.8（✅README（依赖版本约束））
- **运行环境 · 系统平台**：Windows（📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：1) pip install librosa soundfile -- audio processing library ｜ Alternative, less restrictive, but slower backend is whisper-timestamped（https://github.com/linto-ai/whisper-timestamped）: pip install git+https://github.com/linto-ai/whisper-timestamped；README 佐证：1) pip install librosa soundfile -- audio processing library ｜ Alternative, less restrictive, but slower backend is whisper-timestamped（https://github.com/linto-ai/whisper-timestamped）: pip install git+https://github.com/linto-ai/whisper-timestamped（✅README）

### 62. Dataherald

- **仓库**：https://github.com/Dataherald/dataherald ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 3.7k
- **最近更新**：2024-07-24（878 天前，停更风险）
- **状态**：停更878天
- **能力点**：D7 F7 ｜ **归属**：F · 应用形态能力
- **项目详情**：Interact with your SQL database, Natural Language to SQL using LLMs
- **核心能力特点**：能力拆解：F7/D7 开源 NL2SQL 引擎（带自训练）｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.11（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`anyio`、`distro`、`httpx`、`pydantic`、`typing-extensions`（✅实测（PyPI requires_dist））
- **运行环境 · 部署要求**：Docker Compose 编排（含 api、dataherald_network、engine、mongodb、next-app）；README 佐证：Each component in the /services directory has its own docker-compose.yml file. To set up the environment, follow these steps: ｜ 1. **Set Environment Variables**:；官方容器镜像：mongo:latest；PyPI 官方包 dataherald 0.20.0（pip/uv 安装）；README 佐证：Each component in the /services directory has its own docker-compose.yml file. To set up the environment, follow these steps: ｜ 1. **Set Environment Variables**:（✅README + ✅实测（PyPI） + ✅实测（compose / 安装文档中的镜像引用） + ✅实测（仓库 compose 文件））

### 63. HealthGPT

- **仓库**：https://github.com/StanfordBDHG/HealthGPT ｜ **许可**：MIT ｜ **星标**：⭐ 2.0k
- **最近更新**：2026-07-14（158 天前）
- **状态**：活跃
- **能力点**：F7 ｜ **归属**：F · 应用形态能力
- **项目详情**：Query your Apple Health data with natural language 💬 🩺
- **核心能力特点**：能力拆解：F7 对话式数据探索：用自然语言查询个人健康数据｜吸收路径：🅱
- **开发环境**：SwiftPM / Xcode ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Linux、macOS、iOS、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker Compose 编排（含 avahi、ollama、ollama_storage、traefik、web）；README 佐证：Do you want to try HealthGPT? You can download it to your iOS device using TestFlight（https://testflight.apple.com/join/1wYMt3em）! ｜ 3. Run the app (on an iOS device or in the iOS simulator) and play with HealthGPT on your own data 🚀；README 佐证：Do you want to try HealthGPT? You can download it to your iOS device using TestFlight（https://testflight.apple.com/join/1wYMt3em）! ｜ 3. Run the app (on an iOS device or in the iOS simulator) and play with HealthGPT on your own data 🚀（✅README + ✅实测（仓库 compose 文件））

### 64. voxtral.c

- **仓库**：https://github.com/antirez/voxtral.c ｜ **许可**：MIT ｜ **星标**：⭐ 1.8k
- **最近更新**：2026-02-15（307 天前，停更风险）
- **状态**：停更307天
- **能力点**：F13 ｜ **归属**：F · 应用形态能力
- **项目详情**：Pure C inference of Mistral Voxtral Realtime 4B speech to text model
- **核心能力特点**：能力拆解：F13 实时语音 Agent 框架：Mistral Voxtral Realtime 4B 的纯 C 推理｜吸收路径：🅳读源码
- **开发环境**：Make / CMake + C 编译器 ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：macOS、Linux（📘文档）
- **运行环境 · 依赖项**：CUDA/ROCm 加速环境（📘文档）
- **运行环境 · 部署要求**：README 佐证：or: make blas    # Intel Mac / Linux with OpenBLAS ｜ Live microphone transcription (macOS, Ctrl+C to stop)；README 佐证：or: make blas    # Intel Mac / Linux with OpenBLAS ｜ Live microphone transcription (macOS, Ctrl+C to stop)（✅README）

### 65. ipyflow

- **仓库**：https://github.com/ipyflow/ipyflow ｜ **许可**：BSD-3-Clause ｜ **星标**：⭐ 1.3k
- **最近更新**：2026-10-29（51 天前）
- **状态**：活跃
- **能力点**：F8 ｜ **归属**：F · 应用形态能力
- **项目详情**：A reactive Python kernel for Jupyter notebooks.
- **核心能力特点**：能力拆解：F8 响应式 Notebook：Jupyter 的响应式 Python 内核｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.7–3.14（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`ipyflow-core`、`jupyterlab`、CUDA/ROCm 加速环境（✅实测（PyPI requires_dist） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：1. pip install ipyflow ｜ pip install ipyflow；PyPI 官方包 ipyflow 0.0.231（pip/uv 安装）；README 佐证：1. pip install ipyflow ｜ pip install ipyflow（✅README + ✅实测（PyPI））

### 66. Observable Runtime

- **仓库**：https://github.com/observablehq/runtime ｜ **许可**：ISC ｜ **星标**：⭐ 1.1k
- **最近更新**：2026-11-19（30 天前，活跃）
- **状态**：活跃
- **能力点**：F8 ｜ **归属**：F · 应用形态能力
- **项目详情**：The reactive dataflow runtime that powers Observable Notebooks
- **核心能力特点**：能力拆解：F8 响应式 Notebook：Observable Notebooks 的响应式数据流运行时｜吸收路径：🅳读源码
- **开发环境**：Node.js + npm / pnpm ｜ **版本要求**：Node.js 24（✅实测（GitHub Actions 工作流版本矩阵））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`eslint`、`mocha`、`module-alias`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 67. Auto-Analyst

- **仓库**：https://github.com/FireBird-Technologies/Auto-Analyst ｜ **许可**：MIT ｜ **星标**：⭐ 710
- **最近更新**：2026-08-20（121 天前）
- **状态**：活跃
- **能力点**：F7 ｜ **归属**：F · 应用形态能力
- **项目详情**：Open-source AI-powered data science platform.
- **核心能力特点**：能力拆解：F7 对话式数据探索：开源的 AI 数据科学平台｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：Node.js 18（✅实测（GitHub Actions 工作流版本矩阵））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：`aiofiles`、`beautifulsoup4`、`chardet`、`dspy`、`litellm`、`email_validator`、`fastapi`、`fastapi-cli`、`FastAPI-SQLAlchemy`、`fastapi-sso`、`groq`、`gunicorn`（✅实测（仓库 package.json dependencies） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 python:3.12）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：!Auto-Analyst Platform（/auto-analyst-backend/images/Auto-analyst-poster.png） ｜ 💸 **Bring Your Own API Key**: No vendor lock-in; use your own keys, pay only what you use.；需配置 API Key/环境变量；README 佐证：!Auto-Analyst Platform（/auto-analyst-backend/images/Auto-analyst-poster.png） ｜ 💸 **Bring Your Own API Key**: No vendor lock-in; use your own keys, pay only what you use.（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile） + 📘文档）

### 68. Sayna

- **仓库**：https://github.com/SaynaAI/sayna ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 317
- **最近更新**：2026-05-31（202 天前，停更风险）
- **状态**：停更202天
- **能力点**：F13 ｜ **归属**：F · 应用形态能力
- **项目详情**：Sayna is a unified Voice Layer for AI Agents with a seemless integration to an existing agentic frameworks
- **核心能力特点**：能力拆解：F13 实时语音 Agent 框架：面向 AI Agent 的统一语音层（STT/TTS）｜吸收路径：🅱
- **开发环境**：cargo（Rust 工具链） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：macOS、Linux、Windows、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 rust:${RUST_VERSION}-slim-bookworm）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：**Audio-Disabled Mode**: Development mode without API keys ｜ docker run -d \；需配置 API Key/环境变量；README 佐证：**Audio-Disabled Mode**: Development mode without API keys ｜ docker run -d \（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile） + 📘文档）

### 69. apple-health-mcp-server

- **仓库**：https://github.com/the-momentum/apple-health-mcp-server ｜ **许可**：MIT ｜ **星标**：⭐ 288
- **最近更新**：2026-07-09（163 天前）
- **状态**：活跃
- **能力点**：F7 ｜ **归属**：F · 应用形态能力
- **项目详情**：MCP server for querying Apple Health data with natural language using DuckDB under the hood.
- **核心能力特点**：能力拆解：F7 对话式数据探索：以自然语言查询 Apple 健康数据的 MCP 服务｜吸收路径：🅲
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：>=3.13（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：`chdb`、`cryptography`、`duckdb`、`elasticsearch`、`fastmcp`、`greenlet`、`pandas`、`passlib`、`polars`、`pydantic`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 elasticsearch、mcp-server）；README 佐证：**🔧 Configuration（docs/configuration.md）** - Environment variables and settings；README 佐证：**🔧 Configuration（docs/configuration.md）** - Environment variables and settings（✅README + ✅实测（仓库 compose 文件））

### 70. dsh-data-agent

- **仓库**：https://github.com/omdsh-dev/dsh-data-agent ｜ **许可**：MIT ｜ **星标**：⭐ 227
- **最近更新**：2026-11-01（48 天前）
- **状态**：活跃
- **能力点**：F7 ｜ **归属**：F · 应用形态能力
- **项目详情**：Connect DSH to your database for conversational data analysis and actionable business insights.
- **核心能力特点**：能力拆解：F7 对话式数据探索：连数据库做对话式数据分析的 Agent｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：`@clickhouse/client@~1.23.1`、`@dsh-std/sdk@0.1.0-rc1`、`echarts@^6.1.0`、`fflate@0.8.3`、`js-yaml@4.3.1`、`schemastery@^3.18.0`、`zod@^4.4.3`、`@deepseek-ai/cordis`、`@deepseek-ai/dsh`、`@deepseek-ai/dsh-agent`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 71. Olive.jl

- **仓库**：https://github.com/ChifiSource/Olive.jl ｜ **许可**：MIT ｜ **星标**：⭐ 152
- **最近更新**：2026-08-18（123 天前）
- **状态**：活跃
- **能力点**：F8 ｜ **归属**：F · 应用形态能力
- **项目详情**：parametric julia notebooks
- **核心能力特点**：能力拆解：F8 响应式 Notebook：参数化的 Julia 笔记本｜吸收路径：🅳读源码
- **开发环境**：（仓库无语言元数据，以官方仓库声明为准） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 72. jute

- **仓库**：https://github.com/ekzhang/jute ｜ **许可**：MIT ｜ **星标**：⭐ 146
- **最近更新**：2025-02-03（684 天前，停更风险）
- **状态**：停更684天
- **能力点**：F8 ｜ **归属**：F · 应用形态能力
- **项目详情**：A native Jupyter notebook frontend with local + remote kernels, reactive cells, and IDE features, implemented in Rust
- **核心能力特点**：能力拆解：F8 响应式 Notebook：原生 Jupyter 前端（本地 / 远程内核）｜吸收路径：🅳读源码
- **开发环境**：cargo（Rust 工具链） ｜ **版本要求**：Rust ≥1.56（edition 2021）（✅实测（仓库 Cargo.toml edition=2021））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`@codemirror/autocomplete@^6.18.4`、`@codemirror/commands@^6.7.1`、`@codemirror/lang-markdown@^6.3.1`、`@codemirror/lang-python@^6.1.6`、`@codemirror/language@^6.10.8`、`@codemirror/lint@^6.8.4`、`@codemirror/state@^6.5.0`、`@codemirror/view@^6.36.1`、`@fontsource-variable/fira-code@^5.1.1`、`@tauri-apps/api@^2.1.1`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：GPUs). Enable reactivity for selected cells to speed up exploration. Collaborate ｜ How effortless? No fiddling around with pip install, slow load times, insecure；README 佐证：GPUs). Enable reactivity for selected cells to speed up exploration. Collaborate ｜ How effortless? No fiddling around with pip install, slow load times, insecure（✅README）

### 73. sabela

- **仓库**：https://github.com/DataHaskell/sabela ｜ **许可**：MIT ｜ **星标**：⭐ 119
- **最近更新**：2026-10-31（49 天前）
- **状态**：活跃
- **能力点**：F8 ｜ **归属**：F · 应用形态能力
- **项目详情**：A reactive notebook for Haskell
- **核心能力特点**：能力拆解：F8 响应式 Notebook：Haskell 的反应式笔记本｜吸收路径：🅳读源码
- **开发环境**：浏览器 + 静态托管 ｜ **版本要求**：Node.js 20（✅实测（GitHub Actions 工作流版本矩阵））
- **运行环境 · 系统平台**：Linux、Windows（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 debian:bookworm-slim、haskell:9.12.2-bookworm）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：, "| Memory | Low   |" ｜ bridge rather than shared memory. Export from Haskell:；README 佐证：, "| Memory | Low   |" ｜ bridge rather than shared memory. Export from Haskell:（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

<a id="grp-create"></a>
## 创作、陪伴与随身硬件（40 项）

> 面向个人情感与创作的形态：角色扮演/陪伴、Vtuber 与直播、邮件助理，以及随身 AI 硬件。对应《能力索引》**能力编号 F9 角色扮演创作流、F14 AI 邮件助手、F15 AI Vtuber / 直播陪伴、F16 AI 可穿戴/随身硬件**。**选型要点**：角色扮演看角色卡与世界书生态（SillyTavern / airi）；直播陪伴需 TTS + 数字人 + 驱动三件套（Open-LLM-VTuber / Fay）；硬件侧优先选有开放固件与 SDK 的（OpenGlass / MentraOS / open-wearables）。

### 1. airi

- **仓库**：https://github.com/moeru-ai/airi ｜ **许可**：MIT ｜ **星标**：⭐ 51.8k
- **最近更新**：2026-11-27（22 天前，活跃）
- **状态**：活跃
- **能力点**：F9 F15 ｜ **归属**：F · 应用形态能力
- **项目详情**：💖🧸 Self hosted, you-owned Grok Companion, a container of souls of waifu, cyber livings to bring them into our worlds, wishing to achieve Neuro-sama's altitude. Capable of realtime voice chat, Minecraf
- **核心能力特点**：能力拆解：F15/F9 自托管 AI 伴侣（本地 LLM + 语音 + 虚拟形象）｜吸收路径：🅱
- **开发环境**：Node.js + npm/pnpm（npm 包 `@proj-airi/server-sdk`） ｜ **版本要求**：Node.js ≥26.12.1、JDK ≥21（✅实测（.tool-versions）；✅实测（Dockerfile 基础镜像）；✅实测（GitHub Actions java-version））
- **运行环境 · 系统平台**：Linux、ROS、CUDA/ROCm、Windows、macOS（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`valibot`、`superjson`、`@moeru/std`、`@proj-airi/better-ws`、`@proj-airi/server-shared`（✅实测（npm dependencies））
- **运行环境 · 部署要求**：README 佐证：<!-- readme-section:release-binary-windows --> ｜ <a href="https://github.com/moeru-ai/airi/releases/download/v0.15.4/AIRI-0.15.4-windows-x64-setup.exe">；npm 包 @proj-airi/server-sdk 0.15.5；README 佐证：<!-- readme-section:release-binary-windows --> ｜ <a href="https://github.com/moeru-ai/airi/releases/download/v0.15.4/AIRI-0.15.4-windows-x64-setup.exe">（✅README + ✅实测（npm））

### 2. SillyTavern

- **仓库**：https://github.com/SillyTavern/SillyTavern ｜ **许可**：AGPL-3.0 ｜ **星标**：⭐ 36.1k（较 11-20 +243）
- **最近更新**：2026-11-22（27 天前，活跃）
- **状态**：活跃
- **能力点**：F9 ｜ **归属**：F · 应用形态能力
- **项目详情**：LLM Frontend for Power Users.
- **核心能力特点**：能力拆解：F9 角色卡/世界书/群聊｜吸收路径：🅳
- **开发环境**：Node.js + npm/pnpm（npm 包 sillytavern） ｜ **版本要求**：Node.js >= 20（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：Linux、Windows、macOS、Android（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`@adobe/css-tools@^4.4.4`、`@agnai/sentencepiece-js@^1.1.1`、`@agnai/web-tokenizers@^0.1.3`、`@iconfu/svg-inject@^1.2.3`、`@jimp/core@^1.6.0`、`@jimp/js-bmp@^1.6.0`、`@jimp/js-gif@^1.6.0`、`@jimp/js-tiff@^1.6.0`、`@jimp/plugin-blit@^1.6.0`、`@jimp/plugin-circle@^1.6.0`、`ws`、`crc`（✅实测（npm dependencies） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 sillytavern）；README 佐证：**Windows Installation Guide（https://docs.sillytavern.app/installation/windows/）** ｜ **MacOS/Linux Installation Guide（https://docs.sillytavern.app/installation/linuxmacos/）**；npm 包 sillytavern 1.19.0；README 佐证：**Windows Installation Guide（https://docs.sillytavern.app/installation/windows/）** ｜ **MacOS/Linux Installation Guide（https://docs.sillytavern.app/installation/linuxmacos/）**（✅README + ✅实测（npm） + ✅实测（仓库 compose 文件））

### 3. WeClone

- **仓库**：https://github.com/xming521/WeClone ｜ **许可**：AGPL-3.0 ｜ **星标**：⭐ 18.5k
- **最近更新**：2026-12-11（8 天前，活跃）
- **状态**：活跃
- **能力点**：A8 F9 ｜ **归属**：F · 应用形态能力
- **项目详情**：AI that feels more human. Clones that sound more like you. Assistants that know you better. 让 AI 更有活人感，让分身更像你，让助手更懂你
- **核心能力特点**：能力拆解：F9 角色扮演创作流：从聊天记录造数字分身：用微信/Telegram/WhatsApp 导出对话微调 LLM 得到像本人的克隆，并抽取按领域组织、可逐条审核、带隐私分级的「生命画像」，含 10 类 179 项说话风格特征；画像经 MCP 供 Claude Code 等个人助手读取，本地加密存储 / A8 长期记忆｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.12,<3.13；依赖约束 python=3.12（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、Windows（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`authors`、`cryptography`、`filelock`、`pandas`、`pyjson5`、`omegaconf`、`click`、`tqdm`、`rich`、`pydantic`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：Platform | Text | Images | Voice | Video | Animated Emojis/Stickers | Links (Sharing) | Quote | Forward | Location | Files | ｜ Python 3.12 is required. uv（https://docs.astral.sh/uv/） is recommended:；README 佐证：Platform | Text | Images | Voice | Video | Animated Emojis/Stickers | Links (Sharing) | Quote | Forward | Location | Files | ｜ Python 3.12 is required. uv（https://docs.astral.sh/uv/） is recommended:（✅README）

### 4. Open-LLM-VTuber

- **仓库**：https://github.com/Open-LLM-VTuber/Open-LLM-VTuber ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 15.0k
- **最近更新**：2026-05-15（218 天前，停更风险）
- **状态**：停更218天
- **能力点**：F15 ｜ **归属**：F · 应用形态能力
- **项目详情**：Talk to any LLM with hands-free voice interaction, voice interruption, and Live2D avatar running locally across platforms
- **核心能力特点**：能力拆解：F15 免手语音交互的开源 Vtuber（任意 LLM 驱动）｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：>=3.10,<3.13（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、浏览器/Web（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics））
- **运行环境 · 依赖项**：`anthropic`、`azure-cognitiveservices-speech`、`chardet`、`cartesia`、`edge-tts`、`elevenlabs`、`aiohappyeyeballs`、`aiohttp`、`aiosignal`、`annotated-doc`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 python:3.10-slim）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）（✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 5. omi

- **仓库**：https://github.com/BasedHardware/omi ｜ **许可**：MIT ｜ **星标**：⭐ 14.0k（较 11-20 +40）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：F16 ｜ **归属**：F · 应用形态能力
- **项目详情**：AI that sees your screen, listens to your conversations and tells you what to do
- **核心能力特点**：能力拆解：F16 可穿戴｜吸收路径：🅳
- **开发环境**：pip / uv / conda（PyPI 包 `omi`） ｜ **版本要求**：<3.13,>=3.9（✅实测（PyPI requires_python））
- **运行环境 · 系统平台**：Flutter 跨端、移动端、Windows、macOS、Android、iOS（✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`click`、`frictionless`、`jsonschema`、`oemetadata`、`pandas`、`python-dateutil`、`rdfLib`（✅实测（PyPI requires_dist））
- **运行环境 · 部署要求**：README 佐证：### macOS ｜ git clone https://github.com/BasedHardware/omi.git && cd omi/desktop/macos && ./run.sh --yolo；PyPI 官方包 omi 1.3.0（pip/uv 安装）；README 佐证：git clone https://github.com/BasedHardware/omi.git && cd omi/desktop/macos && ./run.sh --yolo ｜ Builds the macOS app, connects to the cloud backend, and launches. No env files, no credentials, no local backend.（✅README + ✅实测（PyPI））

### 6. Fay

- **仓库**：https://github.com/xszyou/Fay ｜ **许可**：GPL-3.0 ｜ **星标**：⭐ 13.7k（较 11-20 +16）
- **最近更新**：2026-09-21（89 天前）
- **状态**：活跃
- **能力点**：F15 ｜ **归属**：F · 应用形态能力
- **项目详情**：fay是一个帮助数字人（2.5d、3d、移动、pc、网页）或大语言模型（openai兼容、deepseek）连通业务系统的agent框架。
- **核心能力特点**：能力拆解：F15 数字助理/带货｜吸收路径：🅳🇨🇳
- **开发环境**：pip / uv / conda（PyPI 包 `fay`） ｜ **版本要求**：>=3.6（✅实测（PyPI requires_python））
- **运行环境 · 系统平台**：Android、Unity、Windows、macOS、Linux（✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`aliyun-python-sdk-core`、`langchain`、`tenacity`、CUDA/ROCm 加速环境（✅实测（PyPI requires_dist） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：Python 3.12 ｜ Windows、macos、ubuntu；PyPI 官方包 fay 0.0.2.5（pip/uv 安装）；README 佐证：Windows、macos、ubuntu ｜ pip install -r requirements.txt（✅README + ✅实测（PyPI））

### 7. inbox-zero

- **仓库**：https://github.com/elie222/inbox-zero ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 13.1k（较 11-20 +50）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：F14 ｜ **归属**：F · 应用形态能力
- **项目详情**：The world's best AI personal assistant for email. Open source app to help you reach inbox zero fast.
- **核心能力特点**：能力拆解：F14 邮件管家｜吸收路径：🅱
- **开发环境**：Node.js + npm/pnpm（npm 包 inbox-zero） ｜ **版本要求**：Node.js 24.x（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：Linux、Android、iOS（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`@biomejs/biome`、`@clack/prompts`、`@turbo/gen`、`commander`、`husky`、`konsistent`、`lint-staged`、`tsconfig-paths`、`tsx`、`turbo`、`@clack/prompts`、`commander`（✅实测（npm dependencies） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 cron、database-data、db、inbox-zero-network、redis）；README 佐证：**iOS:** a native Swift app, not open source yet. The App Store app（https://www.getinboxzero.com/app） can connect to your own server URL if you self-host. ｜ **Android:** an older React Native Android app（https://www.getinboxzero.com/android）.；npm 包 @samiethecoderorg/inbox-zero-cli 2.32.0；README 佐证：**iOS:** a native Swift app, not open source yet. The App Store app（https://www.getinboxzero.com/app） can connect to your own server URL if you self-host. ｜ **Android:** an older React Native Android app（https://www.getinboxzero.com/android）.（✅README + ✅实测（npm） + ✅实测（仓库 compose 文件））

### 8. inkos

- **仓库**：https://github.com/Narcooo/inkos ｜ **许可**：AGPL-3.0 ｜ **星标**：⭐ 11.7k
- **最近更新**：2026-11-30（19 天前，活跃）
- **状态**：活跃
- **能力点**：F9 F12 ｜ **归属**：F · 应用形态能力
- **项目详情**：Story Creation AI Agent for novel, scripts, translation, interactive games, and IP content
- **核心能力特点**：能力拆解：F9 角色扮演创作流：面向长篇小说、剧本、互动影游与多语言翻译的创作智能体：长篇上下文按受保护/可压缩分层，剧情多线推演生成隔离分支，20 个内置专业 Skills 各带 SKILL.md，故事记忆与材料库共用 SQLite 检索投影，章节工作区原子提交防半完成 / F12 技能包/插件生态｜吸收路径：🅰
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：SQLite（📘文档）
- **运行环境 · 部署要求**：README 佐证：需要 **Node.js 22.16 或更高版本**。 ｜ npm i -g @actalk/inkos；需配置 API Key/环境变量；README 佐证：需要 **Node.js 22.16 或更高版本**。 ｜ npm i -g @actalk/inkos（✅README + 📘文档）

### 9. Zero

- **仓库**：https://github.com/Mail-0/Zero ｜ **许可**：MIT ｜ **星标**：⭐ 10.9k
- **最近更新**：2026-11-15（34 天前）
- **状态**：活跃
- **能力点**：F14 ｜ **归属**：F · 应用形态能力
- **项目详情**：Experience email the way you want with Mail0 – the first open source email app that puts your privacy and safety first. Join the discord: https://mail0.link/discord
- **核心能力特点**：能力拆解：F14 AI 邮件助手：开源邮件客户端：可自托管并聚合多个邮箱服务商，内置代理读写、检索与起草回复，数据留在自己的库里。｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Linux、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 ubuntu:latest）；README 佐证：pnpm（https://pnpm.io） (v10 or higher) ｜ pnpm install；README 佐证：pnpm（https://pnpm.io） (v10 or higher) ｜ pnpm docker:db:up（✅README + ✅实测（仓库 Dockerfile））

### 10. sellbird

- **仓库**：https://github.com/ethanplusai/sellbird ｜ **许可**：AGPL-3.0 ｜ **星标**：⭐ 10.8k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：F14 ｜ **归属**：F · 应用形态能力
- **项目详情**：Sellbird (formerly Harvey): the open-source outreach platform that runs on your Claude or ChatGPT plan. Finds companies and decision makers, verifies emails, writes personal cold email, sends it and handles the replies.
- **核心能力特点**：能力拆解：F14 AI 邮件助手：开源外联（cold email）平台：找公司、识别决策人、验证邮箱、个性化撰写、经 Gmail/Microsoft 365/SMTP 按日限额发送并处理回复，跑在本机，默认外发前需人工批准。｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Linux、ROS、Windows、macOS、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker Compose 编排（含 sellbird）；README 佐证：<p align="center"><strong>The open-source outreach platform that lives inside your agent, on your Claude or ChatGPT plan.</strong></p> ｜ **Python 3.11 or newer.** macOS ships 3.9, so run brew install python@3.13 first if python3 --version says so.；README 佐证：<p align="center"><strong>The open-source outreach platform that lives inside your agent, on your Claude or ChatGPT plan.</strong></p> ｜ **Python 3.11 or newer.** macOS ships 3.9, so run brew install python@3.13 first if python3 --version says so.（✅README + ✅实测（仓库 compose 文件））

### 11. agentic-inbox

- **仓库**：https://github.com/cloudflare/agentic-inbox ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 9.0k
- **最近更新**：2026-04-23（240 天前，停更风险）
- **状态**：停更240天
- **能力点**：F14 ｜ **归属**：F · 应用形态能力
- **项目详情**：A self-hosted email client with an AI agent, running entirely on Cloudflare Workers
- **核心能力特点**：能力拆解：F14 AI 邮件助手：跑在边缘平台的邮件客户端：收信走路由规则，每账户独立存储，附件放对象存储，内置代理可读信、检索与起草回复。｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：`@cloudflare/ai-chat@^0.1.8`、`@cloudflare/kumo@^1.13.0`、`@phosphor-icons/react@^2.1.10`、`@tanstack/react-query@^5.99.0`、`@tiptap/extension-color@3.20.2`、`@tiptap/extension-highlight@3.20.2`、`@tiptap/extension-image@3.20.2`、`@tiptap/extension-link@3.20.2`、`@tiptap/extension-text-align@3.20.2`、`@tiptap/extension-text-style@3.20.2`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：npm install（✅README）

### 12. MaiBot

- **仓库**：https://github.com/Mai-with-u/MaiBot ｜ **许可**：GPL-3.0 ｜ **星标**：⭐ 7.2k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：F4 F9 ｜ **归属**：F · 应用形态能力
- **项目详情**：MaiSaka, an LLM-based intelligent agent, is a digital lifeform devoted to understanding you and interacting in the style of a real human. She does not pursue perfection, nor does she seek efficiency; instead, she values warmth, authenticity, and genuine connection.
- **核心能力特点**：能力拆解：F9 角色扮演创作流：群聊数字生命：以真人语气参与多人群聊，按人格设定积累对用户的了解，可装插件扩展能力。 / F4 IM 渠道接入｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.12–3.13（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Windows（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 base、ghcr.io/astral-sh/uv:0.13.13@sha256:b22461f453ec935bce4a4c3f81f6a0b108868936a28d19ba268187a561bb27af）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：**方便使用的麦麦启动器下载 (Windows/MAC)**：Maibot-OK（https://github.com/Mai-with-u/MaiBotOneKey/releases/）；README 佐证：**方便使用的麦麦启动器下载 (Windows/MAC)**：Maibot-OK（https://github.com/Mai-with-u/MaiBotOneKey/releases/）（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 13. mimiclaw

- **仓库**：https://github.com/memovai/mimiclaw ｜ **许可**：MIT ｜ **星标**：⭐ 5.9k
- **最近更新**：2026-12-04（15 天前，活跃）
- **状态**：活跃
- **能力点**：F16 M9 ｜ **归属**：F · 应用形态能力
- **项目详情**：MimiClaw: Personal Agent on a $5 chip. No OS(Linux). No Node.js. No Mac mini. No Raspberry Pi. No VPS. Hardware agents OS. On device Muse.
- **核心能力特点**：能力拆解：F16 AI 可穿戴/随身硬件：芯片级个人助理固件：在几美元的单片机上跑完整代理循环，经聊天软件接指令，会话与记忆保存在板载存储。 / M9 车载与 TinyML｜吸收路径：🅳读源码
- **开发环境**：Make / CMake + C 编译器 ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Linux、macOS（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：The world's first AI assistant(OpenClaw) on a $5 chip. No Linux. No Node.js. Just pure C** ｜ **Tiny** — No Linux, no Node.js, no bloat — just pure C；需配置 API Key/环境变量；README 佐证：The world's first AI assistant(OpenClaw) on a $5 chip. No Linux. No Node.js. Just pure C** ｜ **Tiny** — No Linux, no Node.js, no bloat — just pure C（✅README + 📘文档）

### 14. AI-Vtuber

- **仓库**：https://github.com/Ikaros-521/AI-Vtuber ｜ **许可**：未检出 ｜ **星标**：⭐ 4.7k（较 11-20 +21）
- **最近更新**：2026-11-08（41 天前）
- **状态**：活跃
- **能力点**：F15 ｜ **归属**：F · 应用形态能力
- **项目详情**：F15 弹幕互动
- **核心能力特点**：能力拆解：F15 弹幕互动｜吸收路径：🅱🇨🇳
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.10（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Windows（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`modelscope`、`huggingface`、`huggingface_hub`、`funasr`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 docker.io/library/python:3.10）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：npm install && npm run build    # 重新构建，产物在 dist/（带 hash 文件名，提交仓库） ｜ requirements/ 按功能分组，跑起来只需要核心组，其余按用到的功能加装：；README 佐证：npm install && npm run build    # 重新构建，产物在 dist/（带 hash 文件名，提交仓库） ｜ requirements/ 按功能分组，跑起来只需要核心组，其余按用到的功能加装：（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 15. OpenGlass

- **仓库**：https://github.com/BasedHardware/OpenGlass ｜ **许可**：MIT ｜ **星标**：⭐ 4.2k
- **最近更新**：2025-09-22（453 天前，停更风险）
- **状态**：停更453天
- **能力点**：F16 ｜ **归属**：F · 应用形态能力
- **项目详情**：Turn any glasses into AI-powered smart glasses
- **核心能力特点**：能力拆解：F16 可穿戴硬件：把普通眼镜改造成 AI 智能眼镜｜吸收路径：🅳读源码
- **开发环境**：Make / CMake + C 编译器 ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：`@expo/metro-runtime@^3.2.1`、`axios@^1.6.8`、`cli-progress@^3.12.0`、`expo@^51.0.8`、`expo-status-bar@^1.12.1`、`expo-system-ui@^3.0.4`、`ollama@^0.5.1`、`react@18.2.0`、`react-dom@18.2.0`、`react-native@^0.74.1`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：npm install ｜ You can also use **yarn** to install, by doing；README 佐证：You can also use **yarn** to install, by doing ｜ If using **yarn** start the application with（✅README）

### 16. ADeus

- **仓库**：https://github.com/adamcohenhillel/ADeus ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 3.4k
- **最近更新**：2024-04-22（971 天前，停更风险）
- **状态**：停更971天
- **能力点**：F16 ｜ **归属**：F · 应用形态能力
- **项目详情**：An open source AI wearable device that captures what you say and hear in the real world and then transcribes and stores it on your own server. You can then chat with Adeus using the app, and it will h
- **核心能力特点**：能力拆解：F16 可穿戴硬件：开源 AI 可穿戴设备（持续采集环境音，2024-04 后停更）｜吸收路径：🅳读源码
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`supabase`、`pyaudio`、`numpy`、`requests`、`@capacitor/android`、`@capacitor/core`、`@capacitor/ios`、`@capacitor/preferences`、`@radix-ui/react-dialog`、`@radix-ui/react-label`、`@radix-ui/react-popover`、`@radix-ui/react-slot`（✅实测（仓库 package.json dependencies） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 17. KouriChat

- **仓库**：https://github.com/KouriChat/KouriChat ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 3.3k
- **最近更新**：2026-10-06（74 天前）
- **状态**：活跃
- **能力点**：F9 ｜ **归属**：F · 应用形态能力
- **项目详情**：【禁止接入微信、QQ等腾讯系软件】接入第三方平台。基于LLM的更逼真的情感陪伴程序。More realistic emotional companionship program based LLM, meet the characters in your dream.
- **核心能力特点**：能力拆解：F9 角色扮演创作流：情感陪伴型角色扮演框架（多平台接入）｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包），构建后端 hatchling ｜ **版本要求**：>=3.14（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Windows、Linux（📘文档）
- **运行环境 · 依赖项**：`cordis-python`、`elixir`、`loguru`、`aiohttp`、`cryptography`、`websockets`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：最好有一台Windows Server服务器挂机，雨云服务器五折券（https://www.rainyun.com/kouri_） ｜ 获取DeepSeek API Key（https://cloud.siliconflow.cn/i/aQXU6eC5）；需配置 API Key/环境变量；README 佐证：最好有一台Windows Server服务器挂机，雨云服务器五折券（https://www.rainyun.com/kouri_） ｜ 获取DeepSeek API Key（https://cloud.siliconflow.cn/i/aQXU6eC5）（✅README + 📘文档）

### 18. open-wearables

- **仓库**：https://github.com/the-momentum/open-wearables ｜ **许可**：MIT ｜ **星标**：⭐ 2.8k
- **最近更新**：2026-11-27（22 天前，活跃）
- **状态**：活跃
- **能力点**：F16 ｜ **归属**：F · 应用形态能力
- **项目详情**：Self-hosted platform to unify wearable health data through one AI-ready API.
- **核心能力特点**：能力拆解：F16 可穿戴硬件：自托管可穿戴健康数据统一平台（AI 就绪 API + 多端 SDK）｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.13–3.14（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Apple 生态、ARM、可自托管、Android、iOS、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`cryptography>`、`pydantic-settings>`、`email-validator>`、`psycopg>`、`sqlalchemy>`、`fastapi>`、`fastapi-cli>`、`celery>`、`flower>`、`redis>`、`sentry-sdk[fastapi]>`、`python-multipart>`（✅实测（仓库 pyproject.toml））
- **运行环境 · 部署要求**：Docker Compose 编排（含 app、celery-beat、celery-worker、db、flower）；README 佐证：docker compose up -d ｜ **Developer portal:** http://localhost:3000. Create API keys and add provider credentials here.；需配置 API Key/环境变量；README 佐证：docker compose up -d ｜ **Developer portal:** http://localhost:3000. Create API keys and add provider credentials here.（✅README + ✅实测（仓库 compose 文件） + 📘文档）

### 19. VisionClaw

- **仓库**：https://github.com/Intent-Lab/VisionClaw ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 2.6k
- **最近更新**：2026-10-21（59 天前）
- **状态**：活跃
- **能力点**：F16 ｜ **归属**：F · 应用形态能力
- **项目详情**：Real-time AI assistant for Meta Ray-Ban smart glasses -- voice + vision + agentic actions via Gemini Live and OpenClaw
- **核心能力特点**：能力拆解：F16 可穿戴硬件：Meta Ray-Ban 眼镜上的实时 AI 助手（视觉 + 语音 + Agent）｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Linux、Android、iOS（✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`livekit-agents`、`livekit-plugins-openai`、`livekit-plugins-google`、`google-genai`、`Pillow`、`aiohttp`、`livekit-agents[images]`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 python:3.12-slim）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：Supported platforms:** iOS (iPhone) and Android (Pixel, Samsung, etc.) ｜ iOS / Android App (this project)；需配置 API Key/环境变量；README 佐证：Supported platforms:** iOS (iPhone) and Android (Pixel, Samsung, etc.) ｜ iOS / Android App (this project)（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile） + 📘文档）

### 20. MentraOS

- **仓库**：https://github.com/Mentra-Community/MentraOS ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 2.5k
- **最近更新**：2026-11-27（22 天前，活跃）
- **状态**：活跃
- **能力点**：F16 ｜ **归属**：F · 应用形态能力
- **项目详情**：MentraOS is the leading smart glasses OS. See live captions, stream your view, talk to AI, and capture photos hands-free on compatible glasses.
- **核心能力特点**：能力拆解：F16 可穿戴硬件：开源智能眼镜 OS（实时字幕 / 视觉流）｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、macOS、Android、iOS（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`@aws-sdk/client-s3`、`@aws-sdk/lib-storage`（✅实测（仓库 package.json dependencies））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 ${MENTRA_CLOUD_IMAGE}）；README 佐证：Manufacturers can integrate the Mentra Runtime into their own iOS and Android apps to unlock the Mentra ecosystem while preserving their brand, app, and customer relationship.；README 佐证：Manufacturers can integrate the Mentra Runtime into their own iOS and Android apps to unlock the Mentra ecosystem while preserving their brand, app, and customer relationship.（✅README + ✅实测（仓库 Dockerfile））

### 21. Risuai

- **仓库**：https://github.com/kwaroran/Risuai ｜ **许可**：GPL-3.0 ｜ **星标**：⭐ 1.9k
- **最近更新**：2026-11-28（21 天前，活跃）
- **状态**：活跃
- **能力点**：F9 ｜ **归属**：F · 应用形态能力
- **项目详情**：Make your own story. User-friendly software for LLM roleplaying
- **核心能力特点**：能力拆解：F9 角色扮演创作流：面向创作者的大模型角色扮演创作软件｜吸收路径：🅱
- **开发环境**：Node.js + npm/pnpm（npm 包 risuai） ｜ **版本要求**：Node.js >=22.13.0（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：Linux、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`@adobe/css-tools@4.4.4`、`@aws-crypto/sha256-js@^5.2.0`、`@breezystack/lamejs@^1.2.7`、`@browsermt/bergamot-translator@^0.4.9`、`@dqbd/tiktoken@^1.0.22`、`@huggingface/jinja@^0.2.2`、`@huggingface/transformers@^3.8.1`、`@lucide/svelte@^0.562.0`、`@mlc-ai/web-llm@^0.2.87`、`@mlc-ai/web-tokenizers@^0.1.6`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 risuai、risuai-save）；README 佐证：Risuai, or Risu for short, is a cross platform AI chatting software / web application with powerful features such as multiple API support, assets in the chat, regex functions and much more. ｜ **Lorebook**: Also known as world infos or memory book, which can make character memorize more.；README 佐证：Risuai, or Risu for short, is a cross platform AI chatting software / web application with powerful features such as multiple API support, assets in the chat, regex functions and much more. ｜ **Lorebook**: Also known as world infos or memory book, which can make character memorize more.（✅README + ✅实测（仓库 compose 文件））

### 22. Soul-of-Waifu

- **仓库**：https://github.com/jofizcd/Soul-of-Waifu ｜ **许可**：GPL-3.0 ｜ **星标**：⭐ 1.5k
- **最近更新**：2026-08-28（113 天前）
- **状态**：活跃
- **能力点**：F9 ｜ **归属**：F · 应用形态能力
- **项目详情**：🌌 Give a soul to your favorite characters. Soul of Waifu is a desktop roleplay & AI companion app featuring Live2D/VRM avatars, voice chat & local LLM. Evolve together across immersive chat, RPG adven
- **核心能力特点**：能力拆解：F9 角色扮演创作流：给角色注入「灵魂」的创作工具｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Windows、CUDA/ROCm（📘文档）
- **运行环境 · 依赖项**：`absl-py`、`accelerate`、`addict`、`aiohappyeyeballs`、`aiohttp`、`aiosignal`、`annotated-doc`、`annotated-types`、`antlr4-python3-runtime`、`anyascii`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：2. **Soul Memory Architecture** featuring long-term emotional evolution, a personal diary, and self-healing memory logs. ｜ 🧠 **Soul Memory** | An independent digital brain for every character - tracking mood, relationships, and lived history far beyond basic keyword fact-searching. |；需配置 API Key/环境变量；README 佐证：2. **Soul Memory Architecture** featuring long-term emotional evolution, a personal diary, and self-healing memory logs. ｜ 🧠 **Soul Memory** | An independent digital brain for every character - tracking mood, relationships, and lived history far beyond basic keyword fact-searching. |（✅README + 📘文档）

### 23. OpenSourceSmartGlasses

- **仓库**：https://github.com/Mentra-Community/OpenSourceSmartGlasses ｜ **许可**：未检出 ｜ **星标**：⭐ 1.3k
- **最近更新**：2024-11-27（752 天前，停更风险）
- **状态**：停更752天
- **能力点**：F16 ｜ **归属**：F · 应用形态能力
- **项目详情**：Open Source smart glasses designed to be 1. All day wearable 2. Immediately useful 3. Extendable for makers, startups, and everyone else.
- **核心能力特点**：能力拆解：F16 可穿戴硬件：开源智能眼镜整机方案（全天候佩戴取向）｜吸收路径：🅳读源码
- **开发环境**：浏览器 + 静态托管 ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 24. aituber-kit

- **仓库**：https://github.com/tegnike/aituber-kit ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 1.1k
- **最近更新**：2026-11-23（26 天前，活跃）
- **状态**：活跃
- **能力点**：F9 ｜ **归属**：F · 应用形态能力
- **项目详情**：A web application for chatting with AI characters that anyone can easily set up and deploy.
- **核心能力特点**：能力拆解：F9 角色扮演创作流：AI 角色聊天 Web 应用（人人可做角色）｜吸收路径：🅱
- **开发环境**：Node.js + npm/pnpm（npm 包 aituber-kit） ｜ **版本要求**：Node.js 24.x（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：Linux、Windows、macOS、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`@ai-sdk/anthropic@^3.0.142`、`@ai-sdk/azure@^3.0.154`、`@ai-sdk/cohere@^3.0.78`、`@ai-sdk/deepseek@^2.0.81`、`@ai-sdk/fireworks@^2.0.103`、`@ai-sdk/google@^3.0.146`、`@ai-sdk/mistral@^3.0.81`、`@ai-sdk/openai@^3.0.143`、`@ai-sdk/openai-compatible@^2.0.93`、`@ai-sdk/perplexity@^3.1.12`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 app）；README 佐证：npm install ｜ **Windows**: LAUNCH.bat をダブルクリック；README 佐证：**Windows**: LAUNCH.bat をダブルクリック ｜ **macOS**: LAUNCH.command をダブルクリック（実行権限がない場合は chmod +x LAUNCH.command を実行してください）（✅README + ✅实测（仓库 compose 文件））

### 25. AI-Waifu-Vtuber

- **仓库**：https://github.com/ardha27/AI-Waifu-Vtuber ｜ **许可**：未检出 ｜ **星标**：⭐ 1.1k
- **最近更新**：2026-05-31（202 天前，停更风险）
- **状态**：停更202天
- **能力点**：F15 ｜ **归属**：F · 应用形态能力
- **项目详情**：AI Vtuber for Streaming on Youtube/Twitch
- **核心能力特点**：能力拆解：F15 AI Vtuber：面向直播平台的 AI 角色直播方案｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：`alkana`、`emoji`、`googletrans`、`keyboard`、`mecab-python3`、`openai`、`pandas`、`PyAudio`、`pytchat`、`requests`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：Whisper OpenAI（https://platform.openai.com/account/api-keys） ｜ pip install -r requirements.txt；需配置 API Key/环境变量；README 佐证：Whisper OpenAI（https://platform.openai.com/account/api-keys） ｜ pip install -r requirements.txt（✅README + 📘文档）

### 26. AI-YinMei

- **仓库**：https://github.com/worm128/AI-YinMei ｜ **许可**：BSD-2-Clause ｜ **星标**：⭐ 1.0k
- **最近更新**：2026-11-27（22 天前，活跃）
- **状态**：活跃
- **能力点**：F15 ｜ **归属**：F · 应用形态能力
- **项目详情**：AI吟美-人工智能主播-Vtuber-桌宠-智能体
- **核心能力特点**：能力拆解：F15 AI Vtuber：AI 主播 / Vtuber / 桌宠一体（中文生态）｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：>=3.12,<3.13；依赖约束 pwd=6e74（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、容器化（📘文档）
- **运行环境 · 依赖项**：`flask`、`flask-apscheduler`、`apscheduler`、`aiohttp`、`yarl`、`brotli`、`websocket-client`、`requests`、`pysocks`、`obs-websocket-py`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：Docker版本（https://hub.docker.com/r/worm128/yinmei-core） | Window版本（https://pan.baidu.com/s/11kIws0H0YITmwVucqoCWrA?pwd=6e74） | Linux版本（https://pan.baidu.com/s/11kIws0H0YITmwVucqoCWrA?pwd=6e74）；README 佐证：Docker版本（https://hub.docker.com/r/worm128/yinmei-core） | Window版本（https://pan.baidu.com/s/11kIws0H0YITmwVucqoCWrA?pwd=6e74） | Linux版本（https://pan.baidu.com/s/11kIws0H0YITmwVucqoCWrA?pwd=6e74）（✅README）

### 27. ZerolanLiveRobot

- **仓库**：https://github.com/AkagawaTsurunaki/ZerolanLiveRobot ｜ **许可**：MIT ｜ **星标**：⭐ 841
- **最近更新**：2026-04-14（249 天前，停更风险）
- **状态**：停更249天
- **能力点**：B4 E7 F15 ｜ **归属**：F · 应用形态能力
- **项目详情**：AI VTuber with LLM, ASR, TTS, OCR, CV and more technologies to live stream or play Minecraft with you.
- **核心能力特点**：能力拆解：F15 AI Vtuber / 直播陪伴：AI 虚拟主播：整合 LLM、ASR、TTS、OCR、视觉与 Live2D，能读弹幕、语音对话、控制浏览器并玩 Minecraft。 / E7 对口型/数字人 / B4 桌面 GUI 操作｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 28. agnai

- **仓库**：https://github.com/agnaistic/agnai ｜ **许可**：AGPL-3.0 ｜ **星标**：⭐ 795
- **最近更新**：2026-11-25（24 天前，活跃）
- **状态**：活跃
- **能力点**：F9 ｜ **归属**：F · 应用形态能力
- **项目详情**：AI Agnostic (Multi-user and Multi-bot) Chat with Fictional Characters. Designed with scale in mind.
- **核心能力特点**：能力拆解：F9 角色扮演创作流：多用户 / 多机器人与虚构角色聊天｜吸收路径：🅱
- **开发环境**：Node.js + npm/pnpm（npm 包 `agnai`） ｜ **版本要求**：Node.js 18.4.0（✅实测（GitHub Actions 工作流版本矩阵））
- **运行环境 · 系统平台**：Linux、Windows、macOS、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`@agnai/sentencepiece-js@^1.1.1`、`@agnai/web-tokenizers@^0.1.3`、`@aws-sdk/client-s3@^3.309.0`、`@css-hooks/solid@^1.0.1`、`@dqbd/tiktoken@^1.0.21`、`@google/genai@^1.52.0`、`@thisbeyond/solid-dnd@^0.7.5`、`adm-zip@^0.5.10`、`bcryptjs@^2.4.3`、`chance@^1.1.11`、`@agnai/sentencepiece-js`、`@agnai/web-tokenizers`（✅实测（npm dependencies） + ✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 mongo、redis）；README 佐证：npm install agnai -g ｜ Linux: /home/sceuick/.agnai/<br>；npm 包 agnai 1.0.548；README 佐证：npm install agnai -g ｜ Linux: /home/sceuick/.agnai/<br>（✅README + ✅实测（npm） + ✅实测（仓库 compose 文件））

### 29. Owl (OwlAIProject)

- **仓库**：https://github.com/OwlAIProject/Owl ｜ **许可**：MIT ｜ **星标**：⭐ 666
- **最近更新**：2024-03-17（1007 天前，停更风险）
- **状态**：停更1007天
- **能力点**：F16 ｜ **归属**：F · 应用形态能力
- **项目详情**：A personal wearable AI that runs locally
- **核心能力特点**：能力拆解：F16 可穿戴硬件：本地运行的个人随身 AI 助理｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Linux、Windows、macOS、Android、iOS（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`androidx.camera:camera-camera2:$camerax_version`、`androidx.camera:camera-lifecycle:$camerax_version`、`androidx.camera:camera-view:1.0.0-alpha20`、`com.squareup.okhttp3:okhttp:4.9.0`、`org.jetbrains.kotlinx:kotlinx-coroutines-android:1.5.2`、`io.socket:socket.io-client:2.0.1`、`androidx.appcompat:appcompat:1.4.1`、`org.jetbrains.kotlinx:kotlinx-serialization-json:1.3.0`、`androidx.core:core-ktx:1.8.0`、`com.google.code.gson:gson:2.8.6`、`http-proxy`、`next`（✅实测（仓库 package.json dependencies） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 node:18-alpine、python:3.11-slim）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：🚶‍♂️ **Interactive AI on the Go:** Interact with your AI effortlessly through native iOS and web interfaces (Android support coming soon!). ｜ iOS and watchOS Application Build Instructions（#ios-and-watchos-application-build-instructions）；README 佐证：🚶‍♂️ **Interactive AI on the Go:** Interact with your AI effortlessly through native iOS and web interfaces (Android support coming soon!). ｜ iOS and watchOS Application Build Instructions（#ios-and-watchos-application-build-instructions）（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 30. Whomane

- **仓库**：https://github.com/BasedHardware/Whomane ｜ **许可**：GPL-3.0 ｜ **星标**：⭐ 627
- **最近更新**：2024-05-12（951 天前，停更风险）
- **状态**：停更951天
- **能力点**：F16 ｜ **归属**：F · 应用形态能力
- **项目详情**：An open source wearable with camera
- **核心能力特点**：能力拆解：F16 可穿戴硬件：开源可穿戴设备（带摄像头）｜吸收路径：🅳读源码
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：`@microlink/react`、`@radix-ui/react-slot`、`axios`、`class-variance-authority`、`firebase`、`firebase-admin`、`framer-motion`、`lucide-react`、`next`、`react`、`react-dom`、`react-tweet`（✅实测（仓库 package.json dependencies））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 31. meta-wearables-dat-ios

- **仓库**：https://github.com/meta/meta-wearables-dat-ios ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 598
- **最近更新**：2026-11-20（29 天前，活跃）
- **状态**：活跃
- **能力点**：F16 ｜ **归属**：F · 应用形态能力
- **项目详情**：Meta Wearables Device Access Toolkit for iOS
- **核心能力特点**：能力拆解：F16 可穿戴硬件：Meta 可穿戴设备接入工具包（iOS）｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：iOS（📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：Meta Wearables Device Access Toolkit for iOS ｜ For help, discussion about best practices or to suggest feature ideas visit our discussions forum（https://github.com/meta/meta-wearables-dat-ios/discussions）.；README 佐证：Meta Wearables Device Access Toolkit for iOS ｜ For help, discussion about best practices or to suggest feature ideas visit our discussions forum（https://github.com/meta/meta-wearables-dat-ios/discussions）.（✅README）

### 32. awesome-ai-vtubers

- **仓库**：https://github.com/proj-airi/awesome-ai-vtubers ｜ **许可**：MIT ｜ **星标**：⭐ 529
- **最近更新**：2026-04-15（248 天前，停更风险）
- **状态**：停更248天
- **能力点**：F15 ｜ **归属**：F · 应用形态能力
- **项目详情**：🧾🧸 A curated list of AI VTubers and their related projects
- **核心能力特点**：能力拆解：F15 AI Vtuber：AI Vtuber 项目与生态清单｜吸收路径：🅳读源码
- **开发环境**：（仓库无语言元数据，以官方仓库声明为准） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：KroMiose/nekro-agent（https://github.com/KroMiose/nekro-agent） ｜ Talk to any LLM with hands-free voice interaction, voice interruption, and Live2D taking face running locally across platforms. (MIT, Python, JavaScript)；README 佐证：KroMiose/nekro-agent（https://github.com/KroMiose/nekro-agent） ｜ Talk to any LLM with hands-free voice interaction, voice interruption, and Live2D taking face running locally across platforms. (MIT, Python, JavaScript)（✅README）

### 33. thunderbird-mcp

- **仓库**：https://github.com/TKasperczyk/thunderbird-mcp ｜ **许可**：MIT ｜ **星标**：⭐ 479
- **最近更新**：2026-10-23（57 天前）
- **状态**：活跃
- **能力点**：F14 ｜ **归属**：F · 应用形态能力
- **项目详情**：MCP server for Thunderbird - enables AI assistants to access email, contacts, and calendars
- **核心能力特点**：能力拆解：F14 邮件助手：Thunderbird 邮件 MCP 服务（AI 助手的收发入口）｜吸收路径：🅲
- **开发环境**：pip / uv / conda（PyPI 包 `thunderbird-mcp`） ｜ **版本要求**：>=3.10（✅实测（PyPI requires_python））
- **运行环境 · 系统平台**：Linux、Windows、macOS（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`defusedxml`、`fastembed`、`keyring`、`mcp`、`numpy`、`onnxruntime`、`pypdf`、`rapidfuzz`（✅实测（PyPI requires_dist））
- **运行环境 · 部署要求**：README 佐证：sendMail refuses zero effective recipients, counting parsed mailboxes and enabled identity automatic Cc/Bcc. Empty review windows remain allowed. ｜ 3. macOS fallback: /var/folders/*/*/T/thunderbird-mcp/connection.json owned by the current user；PyPI 官方包 thunderbird-mcp 0.5.0（pip/uv 安装）；README 佐证：sendMail refuses zero effective recipients, counting parsed mailboxes and enabled identity automatic Cc/Bcc. Empty review windows remain allowed. ｜ 3. macOS fallback: /var/folders/*/*/T/thunderbird-mcp/connection.json owned by the current user（✅README + ✅实测（PyPI））

### 34. PocketRisu

- **仓库**：https://github.com/PocketRisu/PocketRisu ｜ **许可**：GPL-3.0 ｜ **星标**：⭐ 465
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：F9 ｜ **归属**：F · 应用形态能力
- **项目详情**：Self-hosted AI roleplay chat platform you run on your PC or personal server, forked from Risuai
- **核心能力特点**：能力拆解：F9 角色扮演创作流：自托管的角色扮演聊天平台｜吸收路径：🅱
- **开发环境**：Node.js + npm/pnpm（npm 包 pocketrisu） ｜ **版本要求**：Node.js >=22.12.0（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：Linux、Android、浏览器/Web（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`@adobe/css-tools@4.4.4`、`@aws-crypto/sha256-js@^5.2.0`、`@breezystack/lamejs@^1.2.7`、`@browsermt/bergamot-translator@^0.4.9`、`@dqbd/tiktoken@^1.0.22`、`@huggingface/jinja@^0.2.2`、`@huggingface/transformers@^3.8.1`、`@lucide/svelte@^0.562.0`、`@mlc-ai/web-llm@^0.2.80`、`@mlc-ai/web-tokenizers@^0.1.6`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 node:24-slim）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：PocketRisu is a self-hosted AI roleplay chat platform you run on your PC or personal server and access from PC, tablet, and smartphone through a web browser. ｜ Termux installation guide (Android)（docs/en/termux.md）；README 佐证：PocketRisu is a self-hosted AI roleplay chat platform you run on your PC or personal server and access from PC, tablet, and smartphone through a web browser. ｜ Termux installation guide (Android)（docs/en/termux.md）（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 35. waidrin

- **仓库**：https://github.com/p-e-w/waidrin ｜ **许可**：AGPL-3.0 ｜ **星标**：⭐ 397
- **最近更新**：2026-02-19（303 天前，停更风险）
- **状态**：停更303天
- **能力点**：F9 ｜ **归属**：F · 应用形态能力
- **项目详情**：Next-generation AI roleplay system
- **核心能力特点**：能力拆解：F9 角色扮演创作流：新一代 AI roleplay 系统（角色卡 + 世界书）｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`@microlink/react-json-view@^1.26.2`、`@radix-ui/themes@^3.2.1`、`async-mutex@^0.5.0`、`fast-glob@^3.3.3`、`immer@^10.1.1`、`lodash@^4.17.21`、`next@^15.4.7`、`openai@^4.103.0`、`react@^19.0.0`、`react-dom@^19.0.0`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：npm install ｜ (Mistral Small 2506（https://huggingface.co/bartowski/mistralai_Mistral-Small-3.2-24B-Instruct-2506-GGUF）；README 佐证：(Mistral Small 2506（https://huggingface.co/bartowski/mistralai_Mistral-Small-3.2-24B-Instruct-2506-GGUF）（✅README）

### 36. DispatchMail

- **仓库**：https://github.com/dbish/DispatchMail ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 188
- **最近更新**：2025-09-26（449 天前，停更风险）
- **状态**：停更449天
- **能力点**：F14 ｜ **归属**：F · 应用形态能力
- **项目详情**：DispatchMail is an open source locally run (though currently using OpenAI for queries) AI-powered email assistant that helps you manage your inbox.
- **核心能力特点**：能力拆解：F14 邮件助手：本地运行的开源 AI 邮件助手｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：`aiohttp`、`aioimaplib`、`aiosignal`、`annotated-types`、`anyio`、`async-timeout`、`asyncio`、`attrs`、`blinker`、`cachetools`、`certifi`、`charset-normalizer`（✅实测（仓库 package.json dependencies） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：Python 3.8+ ｜ Node.js 16+ (for web interface)；需配置 API Key/环境变量；README 佐证：Node.js 16+ (for web interface) ｜ OpenAI API key (required for AI features)（✅README + 📘文档）

### 37. email-mcp

- **仓库**：https://github.com/codefuturist/email-mcp ｜ **许可**：LGPL-3.0 ｜ **星标**：⭐ 167
- **最近更新**：2026-11-16（33 天前）
- **状态**：活跃
- **能力点**：F14 ｜ **归属**：F · 应用形态能力
- **项目详情**：Email MCP server with full IMAP + SMTP support — read, search, send, manage, and organize email from any AI assistant via the Model Context Protocol
- **核心能力特点**：能力拆解：F14 邮件助手：IMAP + SMTP 全功能邮件 MCP 服务｜吸收路径：🅲
- **开发环境**：Node.js + npm/pnpm（npm 包 @codefuturist/email-mcp） ｜ **版本要求**：Node.js >=24.0.0（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：Linux、服务端、MCP 服务端、Windows、macOS（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`@clack/prompts@^1.8.1`、`@modelcontextprotocol/node@^2.1.1`、`@modelcontextprotocol/sdk@^1.32.1`、`@modelcontextprotocol/server@^2.3.1`、`imapflow@^2.3.0`、`libmime@^5.4.7`、`node-ical@^0.27.3`、`nodemailer@^10.0.16`、`smol-toml@^1.9.1`、`zod@^4.6.5`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 email-mcp、email-mcp-cache、email-mcp-http、email-mcp-http-cache、email-mcp-http-state）；README 佐证：pnpm dlx @codefuturist/email-mcp setup ｜ npm install -g @codefuturist/email-mcp；README 佐证：pnpm dlx @codefuturist/email-mcp setup ｜ npm install -g @codefuturist/email-mcp（✅README + ✅实测（仓库 compose 文件））

### 38. NeatMail

- **仓库**：https://github.com/Lakshay1509/NeatMail ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 147
- **最近更新**：2026-10-25（55 天前）
- **状态**：活跃
- **能力点**：F14 ｜ **归属**：F · 应用形态能力
- **项目详情**：AI email assistant for Gmail and Outlook that tracks every promise in your inbox and drafts the follow-up. Auto-labels mail and drafts replies in your voice. Source-available (ELv2), self-hostable.
- **核心能力特点**：能力拆解：F14 邮件助手：Gmail / Outlook 的 AI 邮件助手（追踪收件箱里的承诺事项）｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Linux、可自托管（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics））
- **运行环境 · 依赖项**：`@bull-board/api@^7.1.5`、`@bull-board/hono@^7.1.5`、`@clerk/nextjs@^6.39.3`、`@hono/node-server@^2.0.4`、`@hono/zod-validator@^0.7.6`、`@hookform/resolvers@^5.2.2`、`@microsoft/microsoft-graph-client@^3.0.7`、`@microsoft/microsoft-graph-types@^2.43.1`、`@prisma/adapter-pg@^7.2.0`、`@prisma/client@^7.7.0`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 node:22-alpine、oven/bun:1-alpine）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）（✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 39. mailogy

- **仓库**：https://github.com/granawkins/mailogy ｜ **许可**：MIT ｜ **星标**：⭐ 103
- **最近更新**：2024-01-15（1069 天前，停更风险）
- **状态**：停更1069天
- **能力点**：F14 ｜ **归属**：F · 应用形态能力
- **项目详情**：An open-source AI assistant for your email records.
- **核心能力特点**：能力拆解：F14 邮件助手：面向邮件记录的开源 AI 助手（2024-01 后停更，仅作参考）｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：`annotated-types`、`anyio`、`beautifulsoup4`、`certifi`、`distro`、`h11`、`idna`、`litellm`、`openai`、`pyyaml`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：**Note:** You will need an OpenAI API key to run this program. You can set it as an environmental variable, otherwise your will be prompted to enter your first time. ｜ pip install -r requirements.txt；需配置 API Key/环境变量；README 佐证：**Note:** You will need an OpenAI API key to run this program. You can set it as an environmental variable, otherwise your will be prompted to enter your first time. ｜ pip install -r requirements.txt（✅README + 📘文档）

### 40. open-perplexity-email-assistant

- **仓库**：https://github.com/composio-community/open-perplexity-email-assistant ｜ **许可**：未检出 ｜ **星标**：⭐ 68
- **最近更新**：2026-02-20（302 天前，停更风险）
- **状态**：停更302天
- **能力点**：F14 ｜ **归属**：F · 应用形态能力
- **项目详情**：F14 邮件助手：用 Perplexity 深度检索能力处理邮件的助手
- **核心能力特点**：能力拆解：F14 邮件助手：用 Perplexity 深度检索能力处理邮件的助手｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：>=3.12（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：`composio-langchain`、`langchain-openai`、`langgraph`、`langchain-mcp-adapters`、`fastapi`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：2. **Configure environment variables:** ｜ OPENAI_API_KEY=your_openai_key；README 佐证：2. **Configure environment variables:** ｜ OPENAI_API_KEY=your_openai_key（✅README）

<a id="grp-ocr"></a>
## 桌面 OCR 与截图取字工具（25 项）

> 本地跑、不上云的一类轻量 OCR/取字工具：截图取字、扫描件转文字、漫画/字幕提取与本地 OCR 服务。这批条目本体是文档解析能力（**能力编号 D1 文档解析管线**），因「装在桌面端、面向个人使用」而归到 F 方向。**选型要点**：截图取字首选 Umi-OCR / Snipaste 系；批量文档解析仍应回到 D 方向的 D1 主线方案。

### 1. Umi-OCR

- **仓库**：https://github.com/hiroi-sora/Umi-OCR ｜ **许可**：MIT ｜ **星标**：⭐ 49.0k（较 11-20 +188）
- **最近更新**：2025-11-20（394 天前，停更风险）
- **状态**：停更394天 ｜ 专项来源 OCR
- **能力点**：D1 ｜ **归属**：F · 应用形态能力
- **项目详情**：完全离线 OCR 工作台（Windows/Linux）：截屏/批量图片/PDF/视频字幕，排除水印页眉页脚、二维码、Excel 输出；内置 RapidOCR/PaddleOCR 引擎与多语言插件，可作 HTTP 服务调用
- **核心能力特点**：中文本地免费 OCR 桌面第一品牌；无网络风险、界面成熟、可脚本化调用；v2 为新一代架构；能力拆解：D1 OCR 桌面｜吸收路径：🅱🇨🇳
- **开发环境**：pip / uv / conda（PyPI 包 `umi-ocr`） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Windows、macOS、Linux（📘文档）
- **运行环境 · 依赖项**：CUDA/ROCm 加速环境（📘文档）
- **运行环境 · 部署要求**：README 佐证：<sub>适用于 Windows7 x64 、Linux x64 ｜ 构建项目（Windows、Linux）（#构建项目）；PyPI 官方包 umi-ocr 1.2.1（pip/uv 安装）；README 佐证：<sub>适用于 Windows7 x64 、Linux x64 ｜ 构建项目（Windows、Linux）（#构建项目）（✅README + ✅实测（PyPI））

### 2. tisfeng/Easydict

- **仓库**：https://github.com/tisfeng/Easydict ｜ **许可**：GPL-3.0 ｜ **星标**：⭐ 15.4k
- **最近更新**：2026-11-25（24 天前，活跃）
- **状态**：专项来源 OCR
- **能力点**：D1 ｜ **归属**：F · 应用形态能力
- **项目详情**：macOS 划词/截图（离线 OCR 走 Vision）+ 词典/LLM 翻译
- **核心能力特点**：Apple 原生识别引擎，速度快、离线；macOS 用户默认选择；能力拆解：D1 macOS 划词/截图（离线 OCR 走 Vision）+ 词典/LLM 翻｜吸收路径：🅱
- **开发环境**：SwiftPM / Xcode ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Linux、macOS（✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`Markdown`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：alt="macOS"></a> ｜ Easydict is a concise and easy-to-use translation dictionary macOS App that allows you to easily and elegantly look up words or translate text.；README 佐证：alt="macOS"></a> ｜ Easydict is a concise and easy-to-use translation dictionary macOS App that allows you to easily and elegantly look up words or translate text.（✅README）

### 3. ripperhe/Bob

- **仓库**：https://github.com/ripperhe/Bob ｜ **许可**：未声明 ｜ **星标**：⭐ 9.8k
- **最近更新**：2025-12-30（354 天前，停更风险）
- **状态**：停更354天 ｜ 专项来源 OCR
- **能力点**：D1 ｜ **归属**：F · 应用形态能力
- **项目详情**：macOS 翻译 + OCR 插件化软件（含兼容插件体系）
- **核心能力特点**：历史生态大；停更 + 无许可 ⇒ 新项目建议 Easydict；能力拆解：D1 macOS 翻译 + OCR 插件化软件（含兼容插件体系）｜吸收路径：🅱
- **开发环境**：（仓库无语言元数据，以官方仓库声明为准） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：macOS（✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：Bob 是一款 macOS 平台的 **翻译** 和 **OCR** 软件。 ｜ @奇客派：macOS 翻译工具 Bob 大更新：支持更多翻译服务，增强 OCR 功能（https://sspai.com/post/62721）；README 佐证：Bob 是一款 macOS 平台的 **翻译** 和 **OCR** 软件。 ｜ @奇客派：macOS 翻译工具 Bob 大更新：支持更多翻译服务，增强 OCR 功能（https://sspai.com/post/62721）（✅README）

### 4. STranslate/STranslate

- **仓库**：https://github.com/STranslate/STranslate ｜ **许可**：MIT ｜ **星标**：⭐ 8.7k
- **最近更新**：2026-11-21（28 天前，活跃）
- **状态**：专项来源 OCR
- **能力点**：D1 ｜ **归属**：F · 应用形态能力
- **项目详情**：WPF 划词/截图翻译 + OCR，支持各类离线在线服务并联
- **核心能力特点**：Windows 工作流即开即用，开发者友好（支持自定义服务）；能力拆解：D1 WPF 划词/截图翻译 + OCR｜吸收路径：🅱
- **开发环境**：cargo（crates.io 包） ｜ **版本要求**：Rust ≥1.85（edition 2024）（✅实测（仓库 Cargo.toml edition=2024））
- **运行环境 · 系统平台**：Windows（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`clap`、`zip`、`chrono`（✅实测（仓库 Cargo.toml））
- **运行环境 · 部署要求**：PyPI 官方包 stranslate 1.0.9（pip/uv 安装）（✅实测（PyPI））

### 5. xushengfeng/eSearch

- **仓库**：https://github.com/xushengfeng/eSearch ｜ **许可**：GPL-3.0 ｜ **星标**：⭐ 7.5k
- **最近更新**：2026-11-20（29 天前，活跃）
- **状态**：专项来源 OCR
- **能力点**：D1 ｜ **归属**：F · 应用形态能力
- **项目详情**：Electron 截屏 + 离线 OCR + 以图搜图 + 翻译 + 滚动截图 + 屏幕翻译（多语言模型）
- **核心能力特点**：跨平台"截屏全能"工具；插件化 OCR 后端；能力拆解：D1 Electron 截屏 + 离线 OCR + 以图搜图 + 翻译 + 滚动截｜吸收路径：🅱
- **开发环境**：Node.js + npm/pnpm（npm 包 `esearch-ocr`） ｜ **版本要求**：pnpm 10.17.0（✅实测（仓库 package.json packageManager））
- **运行环境 · 系统平台**：Linux、命令行工具、ROS、跨平台、Electron 桌面、macOS、Windows（✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`@erase2d/fabric@^1.2.1`、`@xushengfeng/fasttext_wasm@1.0.6`、`bmp-js@^0.1.0`、`chroma-js@^3.1.1`、`diff-match-patch@^1.0.5`、`diff-match-patch-line-and-word@^0.1.3`、`dkh-ui@^0.14.2`、`edge_det@^0.1.3`、`esearch-ocr@8.5.2`、`esearch-seg@1.1.9`、`onnxruntime-common`（✅实测（npm dependencies） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：linux.do（https://linux.do） ｜ 主要是想在 Linux 上(win 和 mac 上也能用)实现锤子大爆炸（https://www.smartisan.com/pr/videos/bigbang-introduction）或小米传送门（https://www.miui.com/zt/miui9/index.html）这样的**屏幕搜索**功能，当然也是一款方便的**截屏软件**。；npm 包 esearch-ocr 8.5.2；README 佐证：linux.do（https://linux.do） ｜ 主要是想在 Linux 上(win 和 mac 上也能用)实现锤子大爆炸（https://www.smartisan.com/pr/videos/bigbang-introduction）或小米传送门（https://www.miui.com/zt/miui9/index.html）这样的**屏幕搜索**功能，当然也是一款方便的**截屏软件**。（✅README + ✅实测（npm））

### 6. mg-chao/snow-shot

- **仓库**：https://github.com/mg-chao/snow-shot ｜ **许可**：附条件许可 ｜ **星标**：⭐ 7.5k
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：专项来源 OCR
- **能力点**：D1 ｜ **归属**：F · 应用形态能力
- **项目详情**：Windows 免费截图/录屏 + OCR（离线引擎内置）
- **核心能力特点**：截图工具里带 OCR，适合研发/客服流水线；能力拆解：D1 Windows 免费截图/录屏 + OCR（离线引擎内置）｜吸收路径：🅱
- **开发环境**：cargo（crates.io 包） ｜ **版本要求**：Rust ≥1.85（edition 2024）（✅实测（仓库 Cargo.toml edition=2024））
- **运行环境 · 系统平台**：macOS、Linux、Windows（✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：<p>A free, open-source screenshot and screen recording tool for Windows and macOS.</p> ｜ 📌 **Keep references close.** Pin images and clipboard content above other windows, then organize and restore your pins.；README 佐证：<p>A free, open-source screenshot and screen recording tool for Windows and macOS.</p> ｜ 📌 **Keep references close.** Pin images and clipboard content above other windows, then organize and restore your pins.（✅README）

### 7. TheJoeFin/Text-Grab

- **仓库**：https://github.com/TheJoeFin/Text-Grab ｜ **许可**：MIT ｜ **星标**：⭐ 5.1k
- **最近更新**：2026-11-25（24 天前，活跃）
- **状态**：专项来源 OCR
- **能力点**：D1 ｜ **归属**：F · 应用形态能力
- **项目详情**：Windows 通用 OCR（WinRT/Windows OCR 引擎）：截图取字、后台常驻自动识别、拖拽即读
- **核心能力特点**：极速、免装模型、系统集成好；英文/常用语效果好；能力拆解：D1 Windows 通用 OCR（WinRT/Windows OCR 引擎）：截｜吸收路径：🅱
- **开发环境**：.NET SDK ｜ **版本要求**：.NET ≥10.0（✅实测（README「Install the .NET 10 SDK」））
- **运行环境 · 系统平台**：Linux、Windows（✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：Use Text Grab on Windows to capture text with OCR, clean it up quickly, and move it into the next step of your workflow. ｜ You can use it all day without friction. Launch it quickly from the taskbar, open specific modes from the command line, or enable the background process so global hotkeys work anywhere in Windows.；README 佐证：Use Text Grab on Windows to capture text with OCR, clean it up quickly, and move it into the next step of your workflow. ｜ You can use it all day without friction. Launch it quickly from the taskbar, open specific modes from the command line, or enable the background process so global hotkeys work anywhere in Windows.（✅README）

### 8. InkTimeRecord/TTime

- **仓库**：https://github.com/InkTimeRecord/TTime ｜ **许可**：附条件许可 ｜ **星标**：⭐ 3.4k
- **最近更新**：2024-12-15（734 天前，停更风险）
- **状态**：停更734天 ｜ 专项来源 OCR
- **能力点**：D1 ｜ **归属**：F · 应用形态能力
- **项目详情**：截图、划词、OCR（百度/腾讯/自建）、AI 翻译一体
- **核心能力特点**：跨平台取字 + 翻译老牌工具，低活跃；能力拆解：D1 截图、划词、OCR（百度/腾讯/自建）、AI 翻译一体｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：macOS、Windows（✅实测（GitHub topics））
- **运行环境 · 依赖项**：`@alicloud/alimt20181012@^1.0.4`、`@electron-toolkit/preload@^1.0.2`、`@electron-toolkit/utils@^1.0.2`、`@fortaine/fetch-event-source@^3.0.6`、`@jitsi/robotjs@^0.6.11`、`@volcengine/openapi@^1.9.1`、`auto-launch@^5.0.5`、`axios@^1.3.1`、`electron-log@^4.4.8`、`electron-store@^8.1.0`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 9. hgmzhn/manga-translator-ui

- **仓库**：https://github.com/hgmzhn/manga-translator-ui ｜ **许可**：GPL-3.0 ｜ **星标**：⭐ 3.3k
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：专项来源 OCR
- **能力点**：D1 ｜ **归属**：F · 应用形态能力
- **项目详情**：漫画 OCR + 翻译 + 回填的桌面 UI（日/韩/英）
- **核心能力特点**：端到端图像翻译工作流；能力拆解：D1 漫画 OCR + 翻译 + 回填的桌面 UI（日/韩/英）｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.12,<3.13（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、Windows、CUDA/ROCm、macOS（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`aiofiles`、`aiohttp`、`aioshutil`、`albumentations`、`arabic-reshaper`、`backports.statistics`、`colorama`、`customtkinter`、`einops`、`fastapi`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 manga-translator-cpu、manga-translator-gpu）；镜像含 CUDA 运行时；README 佐证：🔑 **API Key 轮换与冷却** - 多 Key 自动切换，降低限流影响 ｜ ⚠️ **Windows 用户请先安装运行库**：Microsoft Visual C++ 运行库（https://aka.ms/vs/17/release/vc_redist.x64.exe）；需配置 API Key/环境变量；README 佐证：🔑 **API Key 轮换与冷却** - 多 Key 自动切换，降低限流影响 ｜ ⚠️ **Windows 用户请先安装运行库**：Microsoft Visual C++ 运行库（https://aka.ms/vs/17/release/vc_redist.x64.exe）（✅README + ✅实测（Dockerfile） + ✅实测（仓库 compose 文件） + 📘文档）

### 10. snapotter-hq/SnapOtter

- **仓库**：https://github.com/snapotter-hq/SnapOtter ｜ **许可**：AGPL-3.0 ｜ **星标**：⭐ 3.0k
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：专项来源 OCR
- **能力点**：D1 ｜ **归属**：F · 应用形态能力
- **项目详情**：本地文件工具箱（PDF/图片/视频/音频），含 OCR 与批量转换
- **核心能力特点**：个人/团队本地"全能文件处理 + OCR"，纯离线；能力拆解：D1 本地文件工具箱（PDF/图片/视频/音频）｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.11–3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、容器化(Docker)、可自托管、CUDA/ROCm、容器化（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`@fastify/busboy`、`@fastify/cookie`、`@fastify/cors`、`@fastify/http-proxy`、`@fastify/multipart`、`@fastify/proxy-addr`、`@fastify/rate-limit`、`@fastify/static`、`@neplex/vectorizer`、`@node-saml/node-saml`、`@opentelemetry/api`、`@opentelemetry/exporter-trace-otlp-http`（✅实测（仓库 package.json dependencies） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：docker run -d --name SnapOtter -p 1349:1349 -v SnapOtter-data:/data snapotter/snapotter:latest ｜ For the production Compose stack, NVIDIA GPU acceleration, and configuration, see Deployment（#deployment） below.；需配置 API Key/环境变量；README 佐证：docker run -d --name SnapOtter -p 1349:1349 -v SnapOtter-data:/data snapotter/snapotter:latest ｜ For the production Compose stack, NVIDIA GPU acceleration, and configuration, see Deployment（#deployment） below.（✅README + 📘文档）

### 11. kha-white/manga-ocr

- **仓库**：https://github.com/kha-white/manga-ocr ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 2.8k
- **最近更新**：2026-07-19（153 天前）
- **状态**：专项来源 OCR
- **能力点**：D1 ｜ **归属**：F · 应用形态能力
- **项目详情**：日文（漫画/竖排/振假名）专用 OCR，纯 Python 小模型
- **核心能力特点**：日语 OCR 最省事的专用件；与 manga-image-translator 系列配合；能力拆解：D1 日文（漫画/竖排/振假名）专用 OCR｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.9（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`authors`、`license`、`classifiers`、`dynamic`、`fire`、`fugashi`、`jaconv`、`loguru`、`numpy`、`Pillow`、`Pillow`、`torch`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：It uses a custom end-to-end model built with Transformers' Vision Encoder Decoder（https://huggingface.co/docs/transformers/model_doc/vision-encoder-decoder） framework. ｜ text recognition, robust against various scenarios specific to manga:；PyPI 官方包 manga-ocr 0.1.16（pip/uv 安装）；README 佐证：It uses a custom end-to-end model built with Transformers' Vision Encoder Decoder（https://huggingface.co/docs/transformers/model_doc/vision-encoder-decoder） framework. ｜ text recognition, robust against various scenarios specific to manga:（✅README + ✅实测（PyPI））

### 12. dynobo/normcap

- **仓库**：https://github.com/dynobo/normcap ｜ **许可**：附条件许可 ｜ **星标**：⭐ 2.8k
- **最近更新**：2026-10-31（49 天前）
- **状态**：专项来源 OCR
- **能力点**：D1 ｜ **归属**：F · 应用形态能力
- **项目详情**：跨平台"截屏即取字"（Tesseract + Windows/Mac 原生引擎 + Ollama/LM 可选）
- **核心能力特点**：键盘驱动的极简取字，隐私优先；能力拆解：D1 跨平台"截屏即取字"（Tesseract + Windows/Mac 原生引｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包），构建后端 hatchling ｜ **版本要求**：>=3.11（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、Windows、macOS（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`keywords`、`license-files`、`authors`、`classifiers`、`shiboken6`、`PySide6-Essentials`、`jeepney`、`zxing-cpp`、`jeepney`、`pyside6-essentials`、`shiboken6`、`zxing-cpp`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：_OCR powered screen-capture tool to capture information instead of images. For Linux, ｜ macOS and Windows._**；PyPI 官方包 normcap 0.6.0（pip/uv 安装）；README 佐证：_OCR powered screen-capture tool to capture information instead of images. For Linux, ｜ macOS and Windows._**（✅README + ✅实测（PyPI））

### 13. riddleling/iOS-OCR-Server

- **仓库**：https://github.com/riddleling/iOS-OCR-Server ｜ **许可**：MIT ｜ **星标**：⭐ 2.1k
- **最近更新**：2026-11-23（26 天前，活跃）
- **状态**：专项来源 OCR
- **能力点**：C5 D1 ｜ **归属**：F · 应用形态能力
- **项目详情**：用 Apple Vision 框架自建 iOS OCR HTTP 服务（含 Mac/iPad）
- **核心能力特点**：苹果生态本地 OCR API，识别质量稳定；能力拆解：D1/C5 用 Apple Vision 框架自建 iOS OCR HTTP 服务（含｜吸收路径：🅱
- **开发环境**：SwiftPM / Xcode ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：服务端、iOS、Windows（✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：5. To ensure the app runs continuously without interruption, please enable iOS Guided Access（https://support.apple.com/en-us/111795） mode and keep the screen on ｜ r"C:\Windows\Fonts\msyh.ttc",；README 佐证：5. To ensure the app runs continuously without interruption, please enable iOS Guided Access（https://support.apple.com/en-us/111795） mode and keep the screen on ｜ r"C:\Windows\Fonts\msyh.ttc",（✅README）

### 14. yjid/kensaku

- **仓库**：https://github.com/yjid/kensaku ｜ **许可**：MIT ｜ **星标**：⭐ 1.9k
- **最近更新**：2026-11-25（24 天前，活跃）
- **状态**：专项来源 OCR
- **能力点**：D1 ｜ **归属**：F · 应用形态能力
- **项目详情**：本地即时全文检索 documents/code/截图（OCR + 语义搜索，Rust，跨平台）
- **核心能力特点**："文档 + 截图"一起搜，本地零上传；知识库补充工具；能力拆解：D1 本地即时全文检索 documents/code/截图（OCR + 语｜吸收路径：🅱
- **开发环境**：pip / uv / conda（PyPI 包 `kensaku`） ｜ **版本要求**：>=3.7（✅实测（PyPI requires_python））
- **运行环境 · 系统平台**：Linux、Windows、桌面端、Tauri 桌面、macOS（✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`@fontsource-variable/inter@^5.3.0`、`@fontsource-variable/jetbrains-mono@^5.3.0`、`@fontsource/instrument-serif@^5.3.0`、`@tauri-apps/api@^2`、`@tauri-apps/plugin-dialog@^2.8.4`、`@tauri-apps/plugin-opener@^2`、`@tauri-apps/plugin-process@^2.4.0`、`@tauri-apps/plugin-updater@^2.14.1`、`i18next@^26.7.2`、`i18next-browser-languagedetector@^8.3.1`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：Kensaku runs on Windows, macOS, and Linux. It's free, open source (MIT), and nothing leaves your machine. ｜ Linux or macOS**；PyPI 官方包 kensaku 0.0.1.dev1（pip/uv 安装）；README 佐证：Kensaku runs on Windows, macOS, and Linux. It's free, open source (MIT), and nothing leaves your machine. ｜ Linux or macOS**（✅README + ✅实测（PyPI））

### 15. kmonkeyhead/MORT

- **仓库**：https://github.com/kmonkeyhead/MORT ｜ **许可**：MIT ｜ **星标**：⭐ 1.8k
- **最近更新**：2026-11-24（25 天前，活跃）
- **状态**：专项来源 OCR
- **能力点**：D1 ｜ **归属**：F · 应用形态能力
- **项目详情**：Windows 实时游戏翻译（窗口抓取 + OCR + 翻译）
- **核心能力特点**：游戏本地化玩家向实用工具；能力拆解：D1 Windows 实时游戏翻译（窗口抓取 + OCR + 翻译）｜吸收路径：🅱
- **开发环境**：.NET SDK ｜ **版本要求**：.NET ≥9.0（✅实测（README 运行时安装 .NET 9.0.4））
- **运行环境 · 系统平台**：Windows（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：OCR - Tesseract OCR, Windows OCR, Google Cloud Vision OCR, Snipping Tool OCR, EasyOCR ｜ Windows 10 or higer；README 佐证：OCR - Tesseract OCR, Windows OCR, Google Cloud Vision OCR, Snipping Tool OCR, EasyOCR ｜ Windows 10 or higer（✅README）

### 16. ciddwd/overlay-translator

- **仓库**：https://github.com/ciddwd/overlay-translator ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 1.4k
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：专项来源 OCR
- **能力点**：C5 D1 ｜ **归属**：F · 应用形态能力
- **项目详情**：Android 免 Root 屏幕实时翻译：端侧/云端 OCR + 本地 LLM + TTS 覆盖显示
- **核心能力特点**：手游/视觉小说场景端侧 OCR 参考架构；能力拆解：D1/C5 Android 免 Root 屏幕实时翻译：端侧/云端 OCR + 本地 L｜吸收路径：🅱
- **开发环境**：Gradle（JDK） ｜ **版本要求**：JDK ≥17（✅实测（GitHub Actions java-version））
- **运行环境 · 系统平台**：Linux、Android（✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`com.google.android.gms:play-services-mlkit-text-recognition-devanagari:16.0.1`、`com.google.mlkit:language-id:17.0.6`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：Android 屏幕与视频实时翻译 · 屏上文字叠加翻译 / 视频双语对照字幕 / 译文朗读** ｜ 无需 ROOT，最低支持 Android 8.0，单机可用**，支持视觉小说、漫画、游戏对话等任意屏上文字翻译，以及视频语音实时翻译与双语对照字幕（视频翻译需要 Android 10 或更高版本）。；需配置 API Key/环境变量；README 佐证：Android 屏幕与视频实时翻译 · 屏上文字叠加翻译 / 视频双语对照字幕 / 译文朗读** ｜ 无需 ROOT，最低支持 Android 8.0，单机可用**，支持视觉小说、漫画、游戏对话等任意屏上文字翻译，以及视频语音实时翻译与双语对照字幕（视频翻译需要 Android 10 或更高版本）。（✅README + 📘文档）

### 17. RajSolai/TextSnatcher

- **仓库**：https://github.com/RajSolai/TextSnatcher ｜ **许可**：GPL-3.0 ｜ **星标**：⭐ 1.4k
- **最近更新**：2024-03-20（1004 天前，停更风险）
- **状态**：停更1004天 ｜ 专项来源 OCR
- **能力点**：D1 ｜ **归属**：F · 应用形态能力
- **项目详情**：GNOME 下"复制文字而不是图片"（Tesseract + 快捷键）
- **核心能力特点**：Linux 桌面轻量取字；低活跃；能力拆解：D1 GNOME 下"复制文字而不是图片"（Tesseract + 快捷键）｜吸收路径：🅱
- **开发环境**：（仓库无语言元数据，以官方仓库声明为准） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Linux、macOS（✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：<h1>Thanks for all the Support shown by Stars, Issues and PRs 💌 ! Currently I'm Saving money for my Linux PC, Soon (next month) the project will be back with updates and fixes</h1> ｜ !TextSnatcher OCR App for Linux（https://raw.githubusercontent.com/RajSolai/TextSnatcher/master/data/screenshots/snap-default.png）；README 佐证：<h1>Thanks for all the Support shown by Stars, Issues and PRs 💌 ! Currently I'm Saving money for my Linux PC, Soon (next month) the project will be back with updates and fixes</h1> ｜ !TextSnatcher OCR App for Linux（https://raw.githubusercontent.com/RajSolai/TextSnatcher/master/data/screenshots/snap-default.png）（✅README）

### 18. adaptech-cz/Tesseract4Android

- **仓库**：https://github.com/adaptech-cz/Tesseract4Android ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 951
- **最近更新**：2026-02-05（317 天前，停更风险）
- **状态**：停更317天 ｜ 专项来源 OCR
- **能力点**：C5 D1 ｜ **归属**：F · 应用形态能力
- **项目详情**：现代 Tesseract 5/6 的 Android 封装（含 AAB 兼容）
- **核心能力特点**：端侧传统 OCR（ML Kit 之外的可定制路线）；能力拆解：D1/C5 现代 Tesseract 5/6 的 Android 封装（含 AAB 兼容｜吸收路径：🅱
- **开发环境**：Make / CMake + C 编译器 ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Android（✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`cz.adaptech.tesseract4android:tesseract4android:$tesseract4AndroidVersion`、`androidx.appcompat:appcompat:1.7.1`、`com.google.android.material:material:1.12.0`、`androidx.constraintlayout:constraintlayout:2.2.1`、`androidx.lifecycle:lifecycle-livedata:2.9.1`、`androidx.lifecycle:lifecycle-viewmodel:2.9.1`、`junit:junit:4.13.2`、`androidx.annotation:annotation:1.3.0`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 ）；README 佐证：Tesseract4Android ｜ Fork of tess-two rewritten from scratch to build with CMake and support latest Android Studio and Tesseract OCR.；README 佐证：Tesseract4Android ｜ Fork of tess-two rewritten from scratch to build with CMake and support latest Android Studio and Tesseract OCR.（✅README + ✅实测（仓库 compose 文件））

### 19. th1nhhdk/local_ai_ocr

- **仓库**：https://github.com/th1nhhdk/local_ai_ocr ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 893
- **最近更新**：2026-07-05（167 天前）
- **状态**：专项来源 OCR
- **能力点**：D1 ｜ **归属**：F · 应用形态能力
- **项目详情**：本地/离线 OCR：图片与 PDF 批处理，可挂本地大模型
- **核心能力特点**：单机 AI 化的批量批处理壳；能力拆解：D1 本地/离线 OCR：图片与 PDF 批处理｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Windows、Linux、CUDA/ROCm、纯 CPU 可跑（📘文档）
- **运行环境 · 依赖项**：`PySide6`、`huggingface-hub`、`hf_xet`、`transformers`、`tokenizers`、`img2pdf`、`einops`、`easydict`、`addict`、`numpy`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：**Hỗ trợ GPU (và CPU):** Tự động phát hiện và sử dụng GPU để tăng tốc, nếu không thể sử dụng GPU thì tự động chuyển sang CPU (CPU sẽ chậm hơn nhiều). ｜ **Lưu ý:** Bạn vẫn có thể chạy phần mềm này mặc dù không đạt yêu cầu hệ thống (**thậm chí không GPU vẫn chạy được**), nhưng tốc độ sẽ chậm hơn nhiều.；README 佐证：**Hỗ trợ GPU (và CPU):** Tự động phát hiện và sử dụng GPU để tăng tốc, nếu không thể sử dụng GPU thì tự động chuyển sang CPU (CPU sẽ chậm hơn nhiều). ｜ **Lưu ý:** Bạn vẫn có thể chạy phần mềm này mặc dù không đạt yêu cầu hệ thống (**thậm chí không GPU vẫn chạy được**), nhưng tốc độ sẽ chậm hơn nhiều.（✅README）

### 20. ankandrew/fast-plate-ocr

- **仓库**：https://github.com/ankandrew/fast-plate-ocr ｜ **许可**：MIT ｜ **星标**：⭐ 818
- **最近更新**：2026-11-17（32 天前）
- **状态**：专项来源 OCR
- **能力点**：D1 ｜ **归属**：F · 应用形态能力
- **项目详情**：轻量快速车牌 OCR 小模型
- **核心能力特点**：交通/停车场景可参考的端侧做法；能力拆解：D1 轻量快速车牌 OCR 小模型｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包），构建后端 hatchling ｜ **版本要求**：>=3.10（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、Windows、CUDA/ROCm（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`authors`、`keywords`、`classifiers`、`numpy`、`opencv-python-headless`、`pyyaml`、`rich`、`tqdm`、`pyyaml`、CUDA/ROCm 加速环境（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：🚀 Try the above models in Hugging Spaces（https://huggingface.co/spaces/ankandrew/fast-alpr）. ｜ - **Hardware**: NVIDIA RTX 3090 GPU；PyPI 官方包 fast-plate-ocr 1.1.0（pip/uv 安装）；README 佐证：🚀 Try the above models in Hugging Spaces（https://huggingface.co/spaces/ankandrew/fast-alpr）. ｜ - **Hardware**: NVIDIA RTX 3090 GPU（✅README + ✅实测（PyPI））

### 21. readur/readur

- **仓库**：https://github.com/readur/readur ｜ **许可**：MIT ｜ **星标**：⭐ 815
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：专项来源 OCR
- **能力点**：D1 ｜ **归属**：F · 应用形态能力
- **项目详情**：Rust+TS 平台化 OCR 应用（多引擎、批量、现代 UI）
- **核心能力特点**：现代 UI + 多引擎编排的自部署方案；能力拆解：D1 Rust+TS 平台化 OCR 应用（多引擎、批量、现代 UI）｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.15（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、容器化(Docker)、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`mkdocs`、`mkdocs-material`、`mkdocs-material-extensions`、`mkdocs-minify-plugin`、`mkdocs-git-revision-date-localized-plugin`、`mkdocs-redirects`、`mkdocs-rss-plugin`、`mkdocs-glightbox`、`pillow`、`cairosvg`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 backend、cargo_git、cargo_registry、dufs_webdav、frontend）；README 佐证：docker compose up --build -d ｜ docker compose exec readur cat /app/uploads/.readur/initial-admin-password；README 佐证：docker compose up --build -d ｜ docker compose exec readur cat /app/uploads/.readur/initial-admin-password（✅README + ✅实测（仓库 compose 文件））

### 22. nhjydywd/SubtitleOCR

- **仓库**：https://github.com/nhjydywd/SubtitleOCR ｜ **许可**：GPL-3.0 ｜ **星标**：⭐ 733
- **最近更新**：2025-12-30（354 天前，停更风险）
- **状态**：停更354天 ｜ 专项来源 OCR
- **能力点**：D1 ｜ **归属**：F · 应用形态能力
- **项目详情**：视频硬字幕提取（PaddleOCR 系），M1/RTX3060 即可 10× 速
- **核心能力特点**：字幕批量提取，速度调优做得好；另有 SWHL/RapidVideOCR（https://github.com/SWHL/RapidVideOCR）（0.5k）同域；能力拆解：D1 视频硬字幕提取（PaddleOCR 系）｜吸收路径：🅱
- **开发环境**：SwiftPM / Xcode ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Windows、macOS（📘文档）
- **运行环境 · 依赖项**：CUDA/ROCm 加速环境（📘文档）
- **运行环境 · 部署要求**：README 佐证：您只需一台具有普通M芯片的Mac，或者一台搭载3060级别显卡的Windows电脑，便能达到10倍速以上的硬字幕提取速度。 ｜ Windows用户：；README 佐证：您只需一台具有普通M芯片的Mac，或者一台搭载3060级别显卡的Windows电脑，便能达到10倍速以上的硬字幕提取速度。 ｜ 点此处下载Windows版APP（https://github.com/nhjydywd/SubtitleOCR/releases/tag/v3.1.2）（✅README）

### 23. jonathanpalma/react-native-tesseract-ocr

- **仓库**：https://github.com/jonathanpalma/react-native-tesseract-ocr ｜ **许可**：MIT ｜ **星标**：⭐ 594
- **最近更新**：2025-11-18（396 天前，停更风险）
- **状态**：停更396天 ｜ 专项来源 OCR
- **能力点**：D1 ｜ **归属**：F · 应用形态能力
- **项目详情**：RN 封装 Tesseract/MLKit
- **核心能力特点**：跨端 App 集成传统 OCR；能力拆解：D1 RN 封装 Tesseract/MLKit｜吸收路径：🅱
- **开发环境**：Node.js + npm/pnpm（npm 包 `react-native-tesseract-ocr`） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Android、React Native、iOS（✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`@commitlint/cli`、`@commitlint/config-conventional`、`cz-conventional-changelog`、`husky`、`react`、`react-native`、`standard-version`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：$ npm i react-native-tesseract-ocr --save ｜ <!-- - [Tesseract-OCR-iOS][url-tess-ios] - [MIT license][url-tess-ios-lsc] -->；npm 包 react-native-tesseract-ocr 2.0.3；README 佐证：$ npm i react-native-tesseract-ocr --save ｜ <!-- - [Tesseract-OCR-iOS][url-tess-ios] - [MIT license][url-tess-ios-lsc] -->（✅README + ✅实测（npm））

### 24. vorojar/Folio-OCR

- **仓库**：https://github.com/vorojar/Folio-OCR ｜ **许可**：MIT ｜ **星标**：⭐ 481
- **最近更新**：2026-06-18（184 天前，停更风险）
- **状态**：停更184天 ｜ 专项来源 OCR
- **能力点**：D1 ｜ **归属**：F · 应用形态能力
- **项目详情**：批量 OCR 工作台（定位 ABBYY FineReader 的开源替代）
- **核心能力特点**：档案/图书馆批量扫描数字化界面；能力拆解：D1 批量 OCR 工作台（定位 ABBYY FineReader 的开源替代）｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.10,<3.13；依赖约束 OLLAMA_NUM_CTX=16384（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、Windows、容器化、CUDA/ROCm（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`license-files`、`authors`、`keywords`、`classifiers`、`dynamic`、`fastapi`、`uvicorn`、`python-multipart`、`pymupdf`、`Pillow`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 app、app_db、app_uploads、hf_cache、ollama）；README 佐证：基于 GLM-OCR（https://huggingface.co/zai-org/GLM-OCR） + Ollama（https://ollama.com/） 的三栏文档 OCR 工作台，专为书籍和文档的日常批量识别设计。 ｜ 方式二：Docker Compose 一键部署；README 佐证：基于 GLM-OCR（https://huggingface.co/zai-org/GLM-OCR） + Ollama（https://ollama.com/） 的三栏文档 OCR 工作台，专为书籍和文档的日常批量识别设计。 ｜ 方式二：Docker Compose 一键部署（✅README + ✅实测（仓库 compose 文件））

### 25. konstantint/PassportEye

- **仓库**：https://github.com/konstantint/PassportEye ｜ **许可**：MIT ｜ **星标**：⭐ 472
- **最近更新**：2026-11-23（26 天前，活跃）
- **状态**：专项来源 OCR
- **能力点**：D1 ｜ **归属**：F · 应用形态能力
- **项目详情**：护照/签证 MRZ 机读区抽取（OpenCV + 定制 OCR）
- **核心能力特点**：垂直证件识别的模板级项目；能力拆解：D1 护照/签证 MRZ 机读区抽取（OpenCV + 定制 OCR）｜吸收路径：🅱
- **开发环境**：pip / uv / conda（PyPI 包 `passporteye`） ｜ **版本要求**：Python ≥3.6（✅实测（README 安装说明））
- **运行环境 · 系统平台**：Windows、Linux（📘文档）
- **运行环境 · 依赖项**：`numpy`、`scipy`、`scikit-image >= 0.19.0`、`imageio >= 2.22.0`、`scikit-learn`、`matplotlib`、`pytesseract >= 0.2.0`、`pdfminer.six >= 20191110`、`imageio`、`pdfminer.six`、`pytesseract`、`scikit-image`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：$ pip install PassportEye ｜ eng.traineddata file. Some installations ship it separately (e.g. as a tesseract-ocr-eng package on Linux distributions); tesseract --list-langs；PyPI 官方包 passporteye 2.3.1（pip/uv 安装）；README 佐证：$ pip install PassportEye ｜ eng.traineddata file. Some installations ship it separately (e.g. as a tesseract-ocr-eng package on Linux distributions); tesseract --list-langs（✅README + ✅实测（PyPI））

<a id="grp-misc"></a>
## 其它本地工具（2 项）

> 既无能力码、也不属于上述任一场景的本地小工具（如语法检查、简历生成）。数量少，单独成组以免混入他组。

### 1. Reactive-Resume

- **仓库**：https://github.com/reactive-resume/reactive-resume ｜ **许可**：MIT ｜ **星标**：⭐ 46.1k（较 11-20 +297）
- **最近更新**：2026-11-20（29 天前，活跃）
- **状态**：改名→reactive-resume/reactive-resume（原 AmruthPillai/Reactive-Resume）
- **能力点**：未标注 ｜ **归属**：F · 应用形态能力
- **项目详情**：A one-of-a-kind resume builder that keeps your privacy in mind. Completely secure, customizable, portable, open-source and free forever. Try it out today!
- **核心能力特点**：能力拆解：简历构建（104 项能力中无「简历构建」对应编号：结构化表单渲染，未单列能力点）｜吸收路径：🅱
- **开发环境**：Node.js + npm/pnpm（npm 包 reactive-resume） ｜ **版本要求**：Node.js 26.x（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：Linux、服务端、MCP 服务端、可自托管、容器化、Kubernetes（✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`@commitlint/cli`、`@commitlint/config-conventional`、`@dotenvx/dotenvx`、`@playwright/test`、`@reactive-resume/config`、`@reactive-resume/schema`、`@reactive-resume/utils`、`@shadcn/lint`、`@testing-library/jest-dom`、`@testing-library/react`、`byte-beacon-lui`、`byte-beam-dawi`（✅实测（npm dependencies） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 ghcr.io/pnpm/pnpm:${PNPM_VERSION}）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：Use the hosted app（https://rxresu.me） to start writing, or build this checkout locally with Docker and Docker Compose: ｜ docker compose up -d --build；npm 包 reactive-resume 2.6.3；README 佐证：Use the hosted app（https://rxresu.me） to start writing, or build this checkout locally with Docker and Docker Compose: ｜ docker compose up -d --build（✅README + ✅实测（Dockerfile） + ✅实测（npm） + ✅实测（仓库 Dockerfile））

### 2. languagetool

- **仓库**：https://github.com/languagetool-org/languagetool ｜ **许可**：LGPL-2.1 ｜ **星标**：⭐ 15.3k（较 11-20 +19）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：未标注 ｜ **归属**：F · 应用形态能力
- **项目详情**：Style and Grammar Checker for 25+ Languages
- **核心能力特点**：能力拆解：语法校对（104 项能力中无「语法校对」对应编号：文本校对属应用形态，未单列能力点）｜吸收路径：🅱
- **开发环境**：Maven / Gradle（JDK） ｜ **版本要求**：JDK ≥17（✅实测（README 安装说明））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`org.languagetool:language-all`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：arch -x86_64 brew install openjdk ｜ arch -x86_64 brew install maven；README 佐证：arch -x86_64 brew install openjdk ｜ arch -x86_64 brew install maven（✅README）
