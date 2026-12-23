# 能力方向 B. 工具接入能力

> 给 Agent 装上手脚：MCP 服务端/网关、浏览器与桌面 GUI 自动化、代码沙箱、网页抓取→LLM、隐私元搜索、文件→Markdown、Office 文档生成、语义代码工具、SaaS 托管工具平台。

> **收录 232 个项目** ｜ 归属本方向的能力编号：B1、B2、B3、B4、B5、B6、B7、B8、B9、B10、B11、B12 ｜ 数据快照：**2026-12-14（主体）+ 2026-12-18（144 条扩容）+ 2026-12-19（5 条 AgentHarness 扩容）**（GitHub API 实测刷新）

> 本文档是本方向的**唯一权威清单**：每个项目逐项给出仓库地址、最近更新日期、项目详情、核心能力特点，以及开发环境与运行环境（版本要求 / 系统平台 / 依赖项 / 部署要求）。总导航只做索引，不重复项目明细。

**证据标记**：✅实测＝本次由 GitHub API / PyPI / npm / Go proxy / crates.io 实取；✅README＝实抓仓库 README 提取；📘文档＝本地源文档明示；🔶推断＝按主语言生态或项目形态给出的**参考下限**，非官方声明，落地前请以官方 README 为准。

## 📑 目录

> 本文按 **分组**组织；下方分组名可点击直达对应分组（条目数为该分组项目数）。

- [方向性结论](#sec-conclusion)
- [本方向能力点](#sec-caps)
- [⚖ 选型与落地风险](#sec-selection)
- **项目清单**
    - [MCP 服务端开发与框架（32 项）](#grp-mcpserver)
    - [MCP 网关、注册表与托管集成（42 项）](#grp-mcpinfra)
    - [浏览器与桌面操作（41 项）](#grp-ui)
    - [沙箱执行与网页数据获取（49 项）](#grp-sandbox)
    - [文档转换、代码语义与终端工具（68 项）](#grp-doc)

<a id="sec-conclusion"></a>
## 方向性结论

> 以下结论是**跨项目的横向技术脉络**（早期体检沉淀的判断 + 2026-11-27 按当前分组口径补齐），**按当前分组口径落到本方向**，说明同一批项目之间的关系（此前只作为孤立条目存在）。

**中文信息采集**

> 两条「信息入口」路线：**MediaCrawler**（中文社媒采集，**仅供学习，注意平台合规**）与 **Folo**（RSS + AI 聚合，F 方向）；区别是社媒 vs RSS，前者务必先看合规提示。

**端侧工具补档**

> **Sim**（模拟环境，F 方向）· **Agent-S**（通用 Agent 脚手架）· **mcp-scan / snyk-agent-scan**（I 方向）——其中 **mcp-scan 是接入任何 MCP 服务前的必扫项**，对应 **I2 LLM 漏洞扫描 / 红队**。


<a id="sec-caps"></a>
## 本方向能力点

能力编号统一来自《AI开源项目能力索引·可吸收能力地图》（104 项），定义与要点为该文档原文；「代表项目」按当前主表实时重建，改名项目链接指向新仓库。

### 能力点速查（B1–B12，共 12 项）
> 定义/要点/吸收来自《AI开源项目能力索引》；**代表项目列已按 2026-11-26 实测数据重建**（原《能力索引》里的星标为 11-20 快照、链接含旧仓库名）。
| 能力点 | 定义 / 要点 | 吸收建议 | 当前代表项目（11-26 实测） | 许可 |
|---|---|---|---|---|
| **B1** MCP 服务端开发 | **要点**：装饰器声明 tool/resource/prompt；stdio/Streamable HTTP；2026-07-28 规范鉴权。 | 🅰 `pip install fastmcp`——自有项目加"Agent 可用工具"最短路径。 ｜ **落地指南**（指南 2｜给 Agent 接工具：FastMCP 服务器 + 客户端）：工具描述就是"提示工程"：写清参数含义/返回结构/副作用（是否写操作）。（该指南共 4 条要点，详见《AI开源能力落地指南》指南 2｜给 Agent 接工具：FastMCP 服务器 + 客户端） | [Scrapling](https://github.com/D4Vinci/Scrapling) 109.2k · [gemini-cli](https://github.com/google-gemini/gemini-cli) 109.1k · [awesome-mcp-servers](https://github.com/punkpeye/awesome-mcp-servers) 98.5k · [World Monitor](https://github.com/koala73/worldmonitor) 93.6k · [mcp servers](https://github.com/modelcontextprotocol/servers) 92.2k（共 73 项） | — |
| **B2** MCP 网关与治理 | —（源文档以「代表+吸收」为主，无独立定义段） | 🅱 Higress Docker 统一暴露企业 MCP。 | [zed](https://github.com/zed-industries/zed) 95.7k · [kong](https://github.com/Kong/kong) 44.5k · [Nacos](https://github.com/alibaba/nacos) 33.6k · [Casdoor](https://github.com/casdoor/casdoor) 15.1k · [Portkey Gateway](https://github.com/Portkey-AI/gateway) 13.5k（共 27 项） | — |
| **B3** 浏览器自动化 | **要点**：accessibility tree 优于 raw HTML；选择器失败重定位；Cookie 持久化。 | 🅰 `pip install browser-use`；🅲 Playwright/chrome-devtools MCP；Stagehand npm（AGPL 注意）。 | [browser-use](https://github.com/browser-use/browser-use) 122.0k · [cline](https://github.com/cline/cline) 71.9k · [chrome-devtools-mcp](https://github.com/ChromeDevTools/chrome-devtools-mcp) 59.3k · [agent-browser](https://github.com/vercel-labs/agent-browser) 56.2k · [browser](https://github.com/lightpanda-io/browser) 43.1k（共 25 项） | — |
| **B4** 桌面 GUI 操作 | —（源文档以「代表+吸收」为主，无独立定义段） | 🅱 UI-TARS Desktop 直接用；🅳 cua 沙箱设计；模型侧 UI-TARS/Qwen3-VL 自建。 | [UI-TARS-desktop](https://github.com/bytedance/UI-TARS-desktop) 39.6k · [trycua/cua](https://github.com/trycua/cua) 32.9k · [OpenMausBot](https://github.com/milind-soni/OpenMausBot) 32.1k · [agent-desktop](https://github.com/vercel-labs/agent-desktop) 27.2k · [OmniParser](https://github.com/microsoft/OmniParser) 25.7k（共 31 项） | — |
| **B5** 代码沙箱执行 | —（源文档以「代表+吸收」为主，无独立定义段） | 🅰 `pip install e2b-code-interpreter`；🅱 自托管 E2B 核心。 | [OpenHands](https://github.com/OpenHands/OpenHands) 94.4k ⚠改名 · [daytona](https://github.com/daytonaio/daytona) 71.3k · [OpenInterpreter](https://github.com/openinterpreter/openinterpreter) 69.0k ⚠改名 · [firecracker](https://github.com/firecracker-microvm/firecracker) 38.5k · [NemoClaw](https://github.com/NVIDIA/NemoClaw) 23.2k（共 31 项） | — |
| **B6** 网页抓取→LLM 数据 | —（源文档以「代表+吸收」为主，无独立定义段） | 🅰 `pip install crawl4ai`；省事用 Firecrawl 云。 | [firecrawl](https://github.com/firecrawl/firecrawl) 209.8k ⚠改名 · [Agent Reach](https://github.com/Panniantong/Agent-Reach) 119.9k · [Scrapling](https://github.com/D4Vinci/Scrapling) 109.2k · [crawl4ai](https://github.com/unclecode/crawl4ai) 87.9k · [MediaCrawler](https://github.com/NanmiCoder/MediaCrawler) 71.8k（共 25 项） | — |
| **B7** 隐私元搜索 | —（源文档以「代表+吸收」为主，无独立定义段） | 🅱 Docker SearXNG→给 Agent 一个 `web_search` 工具。 | [searxng](https://github.com/searxng/searxng) 39.9k · [Perplexica](https://github.com/ItzCrazyKns/Vane) 38.3k ⚠改名 · [searx](https://github.com/searx/searx) 13.6k · [Crucix](https://github.com/calesthio/Crucix) 12.3k · [Whoogle](https://github.com/benbusby/whoogle-search) 11.6k（共 12 项） | — |
| **B8** 文件→Markdown | —（源文档以「代表+吸收」为主，无独立定义段） | 🅰 `pip install markitdown` / `pip install docling` 替换自研解析。 | [markitdown](https://github.com/microsoft/markitdown) 198.4k · [pandoc](https://github.com/jgm/pandoc) 47.3k · [anydoc](https://github.com/firecrawl/anydoc) 24.0k · [showdown](https://github.com/showdownjs/showdown) 14.9k · [reader](https://github.com/jina-ai/reader) 12.3k（共 16 项） | — |
| **B9** Office 文档生成 | **要点**：python-pptx/openpyxl 直接操作 OOXML；模板+占位符优于自由生成。 | 🅳 拷技能文件夹进自家 harness；🅱 presenton Docker。 | [anthropics/skills](https://github.com/anthropics/skills) 200.4k · [claude-code](https://github.com/anthropics/claude-code) 157.0k · [pandoc](https://github.com/jgm/pandoc) 47.3k · [OpenMAIC](https://github.com/THU-MAIC/OpenMAIC) 47.1k · [next-ai-draw-io](https://github.com/DayuanJiang/next-ai-draw-io) 37.5k（共 25 项） | — |
| **B10** 语义代码工具 | —（源文档以「代表+吸收」为主，无独立定义段） | 🅲 uvx 起 Serena 挂到 harness；工具粒度设计可抄。 | [rea](https://github.com/morluto/rea) 497.6k · [graphify](https://github.com/Graphify-Labs/graphify) 160.3k · [CodeGraph](https://github.com/colbymchenry/codegraph) 80.1k · [codebase-memory-mcp](https://github.com/DeusData/codebase-memory-mcp) 49.2k · [GitNexus](https://github.com/abhigyanpatwari/GitNexus) 48.9k（共 24 项） | — |
| **B11** 终端/文件工具集 | **要点**：Edit 唯一匹配+原子替换；命令白名单+超时+截断；diff 审批。 | 🅳 读 opencode/packages 工具实现（MIT）。 | [opencode](https://github.com/anomalyco/opencode) 229.1k ⚠改名 · [codex](https://github.com/openai/codex) 136.4k · [pi-mono](https://github.com/earendil-works/pi) 123.9k ⚠改名 · [CLI-Anything](https://github.com/HKUDS/CLI-Anything) 73.0k · [warp](https://github.com/warpdotdev/warp) 66.3k（共 29 项） | — |
| **B12** 托管工具集成平台（SaaS 工具即插即用）🆕 | **定义**：不自己写 OAuth/连接器，直接给 Agent 接入成千上万的 SaaS 工具（GitHub/Slack/Notion/Gmail…），统一鉴权与执行日志。<br>**要点**：①托管 OAuth/密钥（对 Agent 隐藏凭据）；②工具=受管 action（可审计）；③MCP 化桥接（把托管工具暴露成 MCP server）。 | 🅰 `pip install composio-core` 或 🅲 其 MCP 端点；想给非开发者"装配自动化"用 Activepieces。 | [n8n](https://github.com/n8n-io/n8n) 212.1k · [appsmith](https://github.com/appsmithorg/appsmith) 41.4k · [github-mcp-server](https://github.com/github/github-mcp-server) 35.2k · [Composio](https://github.com/ComposioHQ/composio) 31.3k · [Activepieces](https://github.com/activepieces/activepieces) 25.7k（共 25 项） | Composio核心 Apache-2.0（企业版另计）；Activepieces MIT 核心+EE。 |

<a id="sec-selection"></a>
## ⚖ 选型与落地风险

> 本节由数据现算：分组与选型要点来自各分组说明，许可/算力/维护状态来自 GitHub API 实测值。**先按「推荐路径」定位到组，再按「风险」筛掉不能用的。**

### 一、按分组的推荐路径

| 分组 | 条目 | 先看这些 | 选型要点 |
|---|---|---|---|
| MCP 服务端开发与框架 | 32 | awesome-mcp-servers(98.5k) · World Monitor(93.6k) | Python 用官方 SDK 与 FastMCP，TypeScript 用官方 SDK 与 nitrostack；要框架自带安全能力看 mcpfusion 与 mcp-ts-core；C++ 生态用 gopher-mcp。 |
| MCP 网关、注册表与托管集成 | 42 | zed(95.7k) · kong(44.5k) | 统一鉴权限流走网关（docker/mcp-gateway / Higress / archestra）；发现与分发看官方 MCP Registry 与各客户端内置市场；要 600+ 现成工具直接接用看 Composio 与 ACI。 |
| 浏览器与桌面操作 | 41 | browser-use(122.0k) · chrome-devtools-mcp(59.3k) | 浏览器场景先看 Playwright MCP / browser-use / stagehand；桌面与 GUI 理解看 UI-TARS-desktop / cua / Agent-S / Skyvern。 |
| 沙箱执行与网页数据获取 | 49 | firecrawl(209.8k) · Agent Reach(119.9k) | 隔离执行选 E2B / Daytona / OpenInterpreter；抓取选 crawl4ai / firecrawl / scrapy；隐私优先的搜索看 searxng / Whoogle。 |
| 文档转换、代码语义与终端工具 | 68 | anthropics/skills(200.4k) · markitdown(198.4k) | 通用文档抽取看 markitdown / univer；代码理解用 AST 结构化检索（ast-grep / GritQL / GitNexus）与语义级 LSP（Serena）。 |

### 二、本方向的落地风险速览

- **许可**｜宽松 MIT/BSD/Apache **179** 条 · 弱著佐权 GPL/LGPL/MPL **3** 条 · AGPL（联网需开源） **17** 条 · 附条件/自定义 **28** 条 · 未声明（默认不可商用） **5** 条
- **算力**｜需 GPU / 加速卡：**13** 条（无卡环境先筛掉）
- **归档**｜仓库已归档：**3** 条（仅作参考，勿做新选型）
- **停更**｜停更 >180 天：**21** 条（选型前确认维护状态）

### 三、按硬约束筛出的候选集（可直接抄）

> 约束 = **许可 × 活跃度 × 算力**，三条同时满足才算「省心」。候选按星标排序，详情仍以各分组正文为准。

| 约束 | 命中 | 直接看这些 |
|---|---|---|
| 宽松许可（MIT / BSD / ISC / Apache-2.0）· 近半年有提交 · **免加速卡** | 155 | markitdown(198.4k) · browser-use(122.0k) · Agent Reach(119.9k) · Scrapling(109.2k) · awesome-mcp-servers(98.5k) · crawl4ai(87.9k) · CodeGraph(80.1k) · CLI-Anything(73.0k) 等 155 条 |
| 宽松许可 · **需要 GPU / 加速卡** | 9 | trycua/cua(32.9k) · editor(26.2k) · NemoClaw(23.2k) · OpenShell(22.4k) · BiliNote(7.9k) · OpenCursor(6.1k) · agent-device(5.5k) · computer_use_ootb(2.0k) 等 9 条 |
| 许可需先确认（未声明 / 附条件 / GPL / AGPL 等） | 48 | firecrawl(209.8k) · zed(95.7k) · World Monitor(93.6k) · mcp servers(92.2k) · MediaCrawler(71.8k) · warp(66.3k) · GitNexus(48.9k) · pandoc(47.3k) 等 48 条 |

> 本方向按 **5 个二级分组**组织（依《方向覆盖体检》建议新增）：**MCP 服务端开发与框架**（32） · **MCP 网关、注册表与托管集成**（42） · **浏览器与桌面操作**（41） · **沙箱执行与网页数据获取**（49） · **文档转换、代码语义与终端工具**（68）

<a id="grp-mcpserver"></a>
## MCP 服务端开发与框架（32 项）

> 把工具封成 MCP 服务端的一类：官方与第三方 SDK、服务端框架与协议实现。对应《能力索引》**能力编号 B1 MCP 服务端开发**。**选型要点**：Python 用官方 SDK 与 FastMCP，TypeScript 用官方 SDK 与 nitrostack；要框架自带安全能力看 mcpfusion 与 mcp-ts-core；C++ 生态用 gopher-mcp。

### 1. awesome-mcp-servers

- **仓库**：https://github.com/punkpeye/awesome-mcp-servers ｜ **许可**：MIT ｜ **星标**：⭐ 98.5k（较 11-20 +272）
- **最近更新**：2026-11-25（24 天前，活跃）
- **状态**：活跃
- **能力点**：B1 K4 ｜ **归属**：B · 工具接入能力
- **项目详情**：A collection of MCP servers.
- **核心能力特点**：能力拆解：B1/K4 MCP 生态最大目录｜吸收路径：—
- **开发环境**：无可运行环境（资源/文档仓库） ｜ **版本要求**：未检出（资源清单与教程基准类：资源清单/教程/基准/数据包，无运行环境（不需安装与部署）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：资源清单与教程基准类）
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 2. World Monitor

- **仓库**：https://github.com/koala73/worldmonitor ｜ **许可**：AGPL-3.0 ｜ **星标**：⭐ 93.6k
- **最近更新**：2026-12-13（6 天前，活跃）
- **状态**：活跃
- **能力点**：B1 ｜ **归属**：B · 工具接入能力
- **项目详情**：Open-source real-time global intelligence dashboard, REST API, and MCP server — live geopolitics, conflicts, shipping chokepoints, markets, and country risk.
- **核心能力特点**：能力拆解：B1 MCP 服务端开发：实时全球情报看板（Web/桌面/终端）+ REST API + MCP 服务：聚合新闻并用 AI 生成简报，覆盖地缘冲突、航运咽喉、市场行情与 31 国不稳定指数，多流信号关联，可用 Ollama 本地模型，支持 Docker 自托管｜吸收路径：🅲
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.12–3.13（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Windows、命令行工具、服务端、MCP 服务端、CUDA/ROCm、macOS（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 node:22-alpine@sha256:4e5e4d771c83a7427bf92fa7706b43a3bb0e0374ff2583319a4af2e46e05e694、node:24-alpine@sha256:c20202e30389495313c0525dea9595a486ff2b09dda6bdf40bf95706e2498a54）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：**Desktop app** (Tauri) | Windows, macOS and Linux downloads above | Desktop App（https://www.worldmonitor.app/docs/desktop-app） | ｜ **CLI** | npm install -g worldmonitor or brew install worldmonitor | Command-Line Client（https://www.worldmonitor.app/docs/cli） |；需配置 API Key/环境变量；README 佐证：**Desktop app** (Tauri) | Windows, macOS and Linux downloads above | Desktop App（https://www.worldmonitor.app/docs/desktop-app） | ｜ **CLI** | npm install -g worldmonitor or brew install worldmonitor | Command-Line Client（https://www.worldmonitor.app/docs/cli） |（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile） + 📘文档）

### 3. mcp servers

- **仓库**：https://github.com/modelcontextprotocol/servers ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 92.2k（较 11-20 +141）
- **最近更新**：2026-11-25（24 天前，活跃）
- **状态**：活跃
- **能力点**：B1 ｜ **归属**：B · 工具接入能力
- **项目详情**：Model Context Protocol Reference Servers
- **核心能力特点**：能力拆解：B1 规范+参考实现｜吸收路径：🅲
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：Node.js ≥24（✅实测（GitHub Actions node-version 矩阵））
- **运行环境 · 系统平台**：Linux、Windows、浏览器/Web（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`@modelcontextprotocol/server-everything@*`、`@modelcontextprotocol/server-filesystem@*`、`@modelcontextprotocol/server-memory@*`、`@modelcontextprotocol/server-sequential-thinking@*`、`@changesets/changelog-github`、`@changesets/cli`、`@eslint/js`、`@modelcontextprotocol/client`、`eslint`、`globals`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 ghcr.io/astral-sh/uv:python3.12-bookworm-slim、node:24-alpine）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：**Memory（src/memory）** - Knowledge graph-based persistent memory system. ｜ For example, this will start the Memory（src/memory） server:；浏览器端使用；README 佐证：**Memory（src/memory）** - Knowledge graph-based persistent memory system. ｜ For example, this will start the Memory（src/memory） server:（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile） + 📘文档）

### 4. context7

- **仓库**：https://github.com/upstash/context7 ｜ **许可**：MIT ｜ **星标**：⭐ 66.3k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：A7 B1 ｜ **归属**：B · 工具接入能力
- **项目详情**：Context7 Platform -- Up-to-date docs for AI agents
- **核心能力特点**：能力拆解：B1 MCP 服务端开发：Upstash 开源的文档检索工具：把最新的、版本匹配的库文档与代码示例按需注入编码 Agent 的上下文，减少过时或臆造的 API；以 MCP 服务端形式提供 resolve-library-id 与 query-docs 两个工具，也支持 CLI + 技能模式（无需 MCP）。 / A7 上下文压缩与仓库级上下文｜吸收路径：🅲
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux、服务端、MCP 服务端（✅实测（CI 矩阵） + ✅实测（GitHub topics））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：**API Key Recommended**: Get a free API key at context7.com/dashboard（https://context7.com/dashboard?tab=settings） for higher rate limits. ｜ Set up Context7 for your coding agents with a single command. The ctx7 CLI requires Node.js 22.13 or newer.；需配置 API Key/环境变量；README 佐证：**API Key Recommended**: Get a free API key at context7.com/dashboard（https://context7.com/dashboard?tab=settings） for higher rate limits. ｜ Set up Context7 for your coding agents with a single command. The ctx7 CLI requires Node.js 22.13 or newer.（✅README + 📘文档）

### 5. mcp-for-blender

- **仓库**：https://github.com/ahujasid/mcp-for-blender ｜ **许可**：GPL-3.0 ｜ **星标**：⭐ 38.6k
- **最近更新**：2026-12-08（11 天前，活跃）
- **状态**：活跃
- **能力点**：B1 ｜ **归属**：B · 工具接入能力
- **项目详情**：Community plugin to control Blender 3D with any LLM of your choice. Not affiliated with the official Blender Foundation.
- **核心能力特点**：能力拆解：B1 MCP 服务端开发：MCP for Blender（原 blender-mcp）：通过 MCP 服务让 Claude Desktop、Claude Code、Codex、Cursor 等 LLM 客户端操控 Blender，做提示词辅助的建模、场景创建与调整；一条命令自动配置 MCP 客户端并装好 Blender 插件｜吸收路径：🅲
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.10（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Windows、macOS、Linux（📘文档）
- **运行环境 · 依赖项**：`authors`、`license-files`、`classifiers`、`mcp`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 ghcr.io/astral-sh/uv:python3.12-bookworm-slim）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：macOS / Linux** ｜ Windows** (PowerShell)；README 佐证：macOS / Linux** ｜ Windows** (PowerShell)（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 6. github-mcp-server

- **仓库**：https://github.com/github/github-mcp-server ｜ **许可**：MIT ｜ **星标**：⭐ 35.2k
- **最近更新**：2026-12-11（8 天前，活跃）
- **状态**：活跃
- **能力点**：B1 B12 ｜ **归属**：B · 工具接入能力
- **项目详情**：GitHub's official MCP Server
- **核心能力特点**：能力拆解：B1 MCP 服务端开发：GitHub 官方 MCP 服务端：把仓库读写、议题与合并请求、Actions、代码与依赖告警暴露成工具，Agent 用自然语言完成研发协作。 / B12 托管工具集成平台（SaaS 工具即插即用）｜吸收路径：🅲
- **开发环境**：go modules ｜ **版本要求**：Go ≥1.27.4（✅实测（仓库 go.mod））
- **运行环境 · 系统平台**：Linux、服务端、MCP 服务端、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`github.com/go-chi/chi/v5`、`github.com/go-viper/mapstructure/v2`、`github.com/google/go-github/v92`、`github.com/google/jsonschema-go`、`github.com/josephburnett/jd/v2`、`github.com/lithammer/fuzzysearch`、`github.com/microcosm-cc/bluemonday`、`github.com/modelcontextprotocol/go-sdk`、`github.com/muesli/cache2go`、`github.com/segmentio/encoding`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 gcr.io/distroless/base-debian12@sha256:fabbf1c0c357a3d42550111351daed089b20a2c954df13ee2fcff60602515e84、golang:1.27.4-alpine@sha256:70bd7ddea8b6cbe5d6943cde279d6b67feb10cc924fb9100d1d8757c1575b280）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：Environment Variables (Recommended) ｜ 1. **Store your PAT in environment variables**；README 佐证：Environment Variables (Recommended) ｜ 1. **Store your PAT in environment variables**（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 7. fastmcp

- **仓库**：https://github.com/PrefectHQ/fastmcp ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 28.8k（较 11-20 +104）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：改名→PrefectHQ/fastmcp（原 jlowin/fastmcp）
- **能力点**：B1 ｜ **归属**：B · 工具接入能力
- **项目详情**：🚀 The fast, Pythonic way to build MCP servers and clients.
- **核心能力特点**：能力拆解：B1 Python 标准框架｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.11–3.15（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Windows、命令行工具、服务端、MCP 服务端（✅实测（CI 矩阵） + ✅实测（GitHub topics））
- **运行环境 · 依赖项**：`fastmcp-slim`（✅实测（PyPI requires_dist））
- **运行环境 · 部署要求**：PyPI 官方包 fastmcp 4.2.6（pip/uv 安装）（✅实测（PyPI））

### 8. editor

- **仓库**：https://github.com/pascalorg/editor ｜ **许可**：MIT ｜ **星标**：⭐ 26.2k
- **最近更新**：2026-12-13（6 天前，活跃）
- **状态**：活跃
- **能力点**：B1 E9 ｜ **归属**：B · 工具接入能力
- **项目详情**：Open-source 3D architecture software for AECO, scan-to-BIM. Agent-friendly, browser-first, MCP, CLI.
- **核心能力特点**：能力拆解：B1 MCP 服务端开发：开源 3D 建筑编辑器（AECO/BIM）：浏览器端 React Three Fiber 加 WebGPU 建模墙体楼板，扫描点云叠建 BIM 构件，本地 MCP 服务让代理检查、编辑、校验并保存建筑场景 / E9 3D 资产生成｜吸收路径：🅲
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：macOS、Linux、命令行工具、服务端、MCP 服务端、浏览器/Web、WebGPU、GPU 加速（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：CUDA/ROCm 加速环境（📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 node:22.23.4-alpine、oven/bun:1.4.4-alpine）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：the same scenes. Built with React Three Fiber and WebGPU. ｜ No Pascal account or API key is needed.；需配置 API Key/环境变量；README 佐证：the same scenes. Built with React Three Fiber and WebGPU. ｜ No Pascal account or API key is needed.（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile） + 📘文档）

### 9. python-sdk

- **仓库**：https://github.com/modelcontextprotocol/python-sdk ｜ **许可**：MIT ｜ **星标**：⭐ 25.0k（较 11-20 +60）
- **最近更新**：2026-11-17（32 天前）
- **状态**：活跃
- **能力点**：B1 ｜ **归属**：B · 工具接入能力
- **项目详情**：The official Python SDK for Model Context Protocol servers and clients
- **核心能力特点**：能力拆解：B1｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 hatchling ｜ **版本要求**：>=3.11（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、命令行工具、服务端、MCP 服务端（✅实测（CI 矩阵） + ✅实测（GitHub topics））
- **运行环境 · 依赖项**：`dynamic`、`authors`、`maintainers`、`keywords`、`license`、`classifiers`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：Python 3.11+. ｜ uv add "mcp[cli]"      # or: pip install "mcp[cli]"；README 佐证：uv add "mcp[cli]"      # or: pip install "mcp[cli]"（✅README）

### 10. n8n-mcp

- **仓库**：https://github.com/czlonkowski/n8n-mcp ｜ **许可**：MIT ｜ **星标**：⭐ 23.4k
- **最近更新**：2026-12-11（8 天前，活跃）
- **状态**：活跃
- **能力点**：B1 ｜ **归属**：B · 工具接入能力
- **项目详情**：MCP server that lets Claude, ChatGPT, Cursor and other AI assistants operate n8n: debug, edit, validate, test and build workflows on any n8n instance
- **核心能力特点**：能力拆解：B1 MCP 服务端开发：n8n-MCP：开源 MCP 服务，让 Claude、ChatGPT、Cursor 等助手通过 n8n Public API 读取失败执行、就地修改工作流节点、校验并自动修复、经触发器试跑，内置四千余节点与两千余模板知识，可管凭据、跑安全审计、连多实例｜吸收路径：🅲
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux、服务端、MCP 服务端、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：SQLite（📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 node:22.23.5-alpine@sha256:1314fb30ec37592d5845e5a160d522c0e680972aa534549940b8d73bde88481a）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：Workflow access | Most operations need the workflow's "Available in MCP" setting, which is off by default | Every workflow the API key can reach | ｜ OAuth sign-in for claude.ai and ChatGPT, API keys for IDEs and other MCP clients；需配置 API Key/环境变量；README 佐证：Workflow access | Most operations need the workflow's "Available in MCP" setting, which is off by default | Every workflow the API key can reach | ｜ OAuth sign-in for claude.ai and ChatGPT, API keys for IDEs and other MCP clients（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile） + 📘文档）

### 11. langbot-app/LangBot

- **仓库**：https://github.com/langbot-app/LangBot ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 19.2k
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：专项来源 RAG
- **能力点**：B1 D8 F3 ｜ **归属**：B · 工具接入能力
- **项目详情**：多平台 IM 智能机器人（QQ/钉钉/飞书/Discord…）：知识库/RAG、工具、MCP
- **核心能力特点**：把知识库直接送到 IM 的一线入口；本身不主打检索质量；能力拆解：B1/F3/D8 多平台 IM 智能机器人（QQ/钉钉/飞书/Discord…）：知识库/RA｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.11–3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Windows、macOS、容器化（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`aiocqhttp`、`aiofiles`、`aiohttp`、`aioshutil`、`aiosqlite`、`alembic`、`anthropic`、`argon2-cffi`、CUDA/ROCm 加速环境（✅实测（PyPI requires_dist） + 📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 langbot、langbot_box、langbot_network、langbot_plugin_runtime）；README 佐证：<h3>Production-grade platform for building agentic IM bots.</h3> ｜ **Universal IM Platform Support** — One codebase for Discord, Telegram, Slack, LINE, QQ, WeChat, WeCom, Lark, DingTalk, KOOK.；PyPI 官方包 langbot 4.11.9（pip/uv 安装）；README 佐证：<h3>Production-grade platform for building agentic IM bots.</h3> ｜ **Universal IM Platform Support** — One codebase for Discord, Telegram, Slack, LINE, QQ, WeChat, WeCom, Lark, DingTalk, KOOK.（✅README + ✅实测（PyPI） + ✅实测（仓库 compose 文件））

### 12. mcp-toolbox

- **仓库**：https://github.com/googleapis/mcp-toolbox ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 17.2k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：B1 D7 ｜ **归属**：B · 工具接入能力
- **项目详情**：MCP Toolbox for Databases is an open source MCP server for databases.
- **核心能力特点**：能力拆解：B1 MCP 服务端开发：谷歌开源的数据库 MCP Toolbox：预构建工具让 Gemini CLI、Claude Code、Codex 等直连数据库查数据、看 schema、自然语言转 SQL；另有自定义工具框架，把结构化查询与语义搜索包成受控 AI 工具，内置连接池、IAM 鉴权与 OpenTelemetry / D7 Text-to-SQL｜吸收路径：🅲
- **开发环境**：go modules ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：命令行工具、服务端（✅实测（GitHub topics））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 13. Figma-Context-MCP

- **仓库**：https://github.com/GLips/Figma-Context-MCP ｜ **许可**：MIT ｜ **星标**：⭐ 16.5k
- **最近更新**：2026-12-08（11 天前，活跃）
- **状态**：活跃
- **能力点**：B1 F12 ｜ **归属**：B · 工具接入能力
- **项目详情**：MCP server to provide Figma layout information to AI coding agents like Cursor
- **核心能力特点**：能力拆解：B1 MCP 服务端开发：Figma MCP 服务：把设计文件、画板与分组元数据简化后提供给编码代理，支持一次性还原设计。 / F12 技能包/插件生态｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 14. typescript-sdk

- **仓库**：https://github.com/modelcontextprotocol/typescript-sdk ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 13.8k（较 11-20 +33）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：B1 ｜ **归属**：B · 工具接入能力
- **项目详情**：The official TypeScript SDK for Model Context Protocol servers and clients
- **核心能力特点**：能力拆解：B1｜吸收路径：🅰
- **开发环境**：Node.js + npm/pnpm（npm 包 @modelcontextprotocol/sdk） ｜ **版本要求**：Node.js >=20（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：Linux、命令行工具、服务端、MCP 服务端（✅实测（CI 矩阵） + ✅实测（GitHub topics））
- **运行环境 · 依赖项**：`@cfworker/json-schema`、`@changesets/changelog-github`、`@changesets/cli`、`@eslint/js`、`@modelcontextprotocol/client`、`@modelcontextprotocol/node`、`@modelcontextprotocol/server`、`@types/content-type`、`@types/cors`、`@types/cross-spawn`、`ajv`、`zod`（✅实测（npm dependencies） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：npm install @modelcontextprotocol/server ｜ npm install @modelcontextprotocol/client；npm 包 @modelcontextprotocol/sdk 1.32.2；README 佐证：npm install @modelcontextprotocol/server ｜ npm install @modelcontextprotocol/client（✅README + ✅实测（npm））

### 15. InsForge

- **仓库**：https://github.com/InsForge/InsForge ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 13.4k
- **最近更新**：2026-12-09（10 天前，活跃）
- **状态**：活跃
- **能力点**：B1 ｜ **归属**：B · 工具接入能力
- **项目详情**：The all-in-one, open-source backend platform for agentic coding. InsForge gives your coding agent database, auth, storage, compute, hosting, and AI gateway to ship full-stack apps end-to-end.
- **核心能力特点**：能力拆解：B1 MCP 服务端开发：insforge：面向编码 Agent 的一体化开源后端平台，内置认证、Postgres 数据库、S3 兼容存储、多供应商模型网关、边缘函数与站点部署；Agent 通过 MCP 服务或命令行加技能两种接口读取后端上下文（文档、表结构、日志等）并直接执行迁移、建桶、部署函数、配置认证等操作，让智能体像后端工程师一样搭起并验证全栈应用。｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux、浏览器/Web、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker Compose 编排（含 backend_node_modules、deno、deno_cache、frontend_node_modules、insforge）；README 佐证：The all-in-one, open-source backend platform for agentic coding.<br /> ｜ The all-in-one, open-source backend platform for agentic coding. InsForge gives your coding agent database, auth, storage, compute, hosting, and AI gateway to ship full-stack apps end-to-end.；README 佐证：The all-in-one, open-source backend platform for agentic coding.<br /> ｜ The all-in-one, open-source backend platform for agentic coding. InsForge gives your coding agent database, auth, storage, compute, hosting, and AI gateway to ship full-stack apps end-to-end.（✅README + ✅实测（仓库 compose 文件））

### 16. mcp-chrome

- **仓库**：https://github.com/hangwin/mcp-chrome ｜ **许可**：MIT ｜ **星标**：⭐ 12.6k
- **最近更新**：2026-01-06（347 天前，停更风险）
- **状态**：停更347天
- **能力点**：B1 B3 ｜ **归属**：B · 工具接入能力
- **项目详情**：Chrome MCP Server is a Chrome extension-based Model Context Protocol (MCP) server that exposes your Chrome browser functionality to AI assistants like Claude, enabling complex browser automation, content analysis, and semantic search.
- **核心能力特点**：能力拆解：B1 MCP 服务端开发：Chrome MCP 服务：以浏览器扩展暴露日常 Chrome 的功能，支持浏览器自动化、内容分析与语义搜索。 / B3 浏览器自动化｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 17. pal-mcp-server

- **仓库**：https://github.com/BeehiveInnovations/pal-mcp-server ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 11.9k
- **最近更新**：2026-11-23（26 天前，活跃）
- **状态**：活跃
- **能力点**：B1 C6 ｜ **归属**：B · 工具接入能力
- **项目详情**：The power of Claude Code / GeminiCLI / CodexCLI + [Gemini / OpenAI / OpenRouter / Azure / Grok / Ollama / Custom Model / All Of The Above] working as one.
- **核心能力特点**：能力拆解：B1 MCP 服务端开发：多模型 MCP 工作流：把 Claude Code、Gemini CLI、Codex 等接入同一上下文，并在单次提示中调用多家模型。 / C6 多供应商路由/预算/降级｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：服务端（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 18. inspector

- **仓库**：https://github.com/modelcontextprotocol/inspector ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 11.4k（较 11-20 +22）
- **最近更新**：2026-11-25（24 天前，活跃）
- **状态**：活跃
- **能力点**：B1 ｜ **归属**：B · 工具接入能力
- **项目详情**：Deterministic testing tools for MCP servers
- **核心能力特点**：能力拆解：B1 调试器｜吸收路径：🅱
- **开发环境**：Node.js + npm/pnpm（npm 包 @modelcontextprotocol/inspector） ｜ **版本要求**：Node.js ^22.23.4 || ^24.22.1 || >=26.12.1（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：Linux、Windows、命令行工具、浏览器/Web（✅实测（CI 矩阵） + ✅实测（GitHub topics））
- **运行环境 · 依赖项**：`@hono/node-server@^2.0.12`、`@modelcontextprotocol/client@2.4.0`、`@modelcontextprotocol/core@2.4.0`、`@modelcontextprotocol/ext-apps@^2.0.0`、`@modelcontextprotocol/ext-tasks@^0.2.2`、`@modelcontextprotocol/server@2.4.0`、`@napi-rs/keyring@^2.1.1`、`@vitejs/plugin-react@^6.0.0`、`ajv@^8.17.1`、`atomically@^2.1.1`、`ajv`、`ink`（✅实测（npm dependencies） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 ${NODE_IMAGE}）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：npm install          # at the repo root; postinstall cascades into every client；npm 包 @modelcontextprotocol/inspector 2.17.0；README 佐证：npm install          # at the repo root; postinstall cascades into every client（✅README + ✅实测（Dockerfile） + ✅实测（npm） + ✅实测（仓库 Dockerfile））

### 19. modelcontextprotocol

- **仓库**：https://github.com/modelcontextprotocol/modelcontextprotocol ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 9.9k
- **最近更新**：2026-12-17（2 天前，活跃）
- **状态**：活跃
- **能力点**：B1 ｜ **归属**：B · 工具接入能力
- **项目详情**：Specification and documentation for the Model Context Protocol
- **核心能力特点**：能力拆解：B1 MCP 服务端开发：模型上下文协议规范仓库：收录协议规范、以 TypeScript 定义的协议模式与官方文档，模式另以 JSON Schema 形式发布，便于多语言实现对齐。｜吸收路径：🅲
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 20. xerrors/Yuxi

- **仓库**：https://github.com/xerrors/Yuxi ｜ **许可**：MIT ｜ **星标**：⭐ 7.7k
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：专项来源 RAG
- **能力点**：A10 B1 D8 F3 ｜ **归属**：B · 工具接入能力
- **项目详情**：可私有部署的多租户企业智能体基座：统一 RAG、知识图谱、多智能体、MCP/Skills、沙盒与权限
- **核心能力特点**：MIT 许可 + 多租户 + 图谱同时具备，治理面比多数国产项目完整；能力拆解：B1/F3/D8/A10 可私有部署的多租户企业智能体基座：统一 RAG、知识图谱、多智能体、MCP/｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、容器化(Docker)、可自托管、Windows、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`fastapi>`、`uvicorn[standard]>`、`arq>`、`croniter>`、`cubesandbox`、`aiofiles>`、`aiohttp>`、`argon2-cffi>`、`asyncpg>`、`dashscope>`、`deepagents>`、`docling-slim[format-office,format-pdf-pypdfium2]`（✅实测（仓库 pyproject.toml））
- **运行环境 · 部署要求**：Docker Compose 编排（含 abridge、abridge-data、api、app-init、app-network）；README 佐证：请先安装 Docker（含 Compose v2），并获取初始化用的 SiliconFlow API Key（https://cloud.siliconflow.cn/i/Eo5yTHGJ）。 ｜ docker compose --profile container up --build -d；需配置 API Key/环境变量；README 佐证：请先安装 Docker（含 Compose v2），并获取初始化用的 SiliconFlow API Key（https://cloud.siliconflow.cn/i/Eo5yTHGJ）。 ｜ docker compose --profile container up --build -d（✅README + ✅实测（仓库 compose 文件） + 📘文档）

### 21. MCP Registry

- **仓库**：https://github.com/modelcontextprotocol/registry ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 7.5k
- **最近更新**：2026-11-28（21 天前，活跃）
- **状态**：活跃
- **能力点**：B1 B2 ｜ **归属**：B · 工具接入能力
- **项目详情**：A community driven registry service for Model Context Protocol (MCP) servers.
- **核心能力特点**：能力拆解：B1 MCP 服务端开发：官方 MCP 服务器注册表服务（社区驱动的发布与发现）/ B2 MCP 网关与治理｜吸收路径：🅱
- **开发环境**：go modules ｜ **版本要求**：Go ≥1.26.0（✅实测（仓库 go.mod））
- **运行环境 · 系统平台**：Linux、容器化（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`cloud.google.com/go/auth`、`cloud.google.com/go/kms`、`github.com/Azure/azure-sdk-for-go/sdk/azidentity`、`github.com/Azure/azure-sdk-for-go/sdk/security/keyvault/azkeys`、`github.com/caarlos0/env/v11`、`github.com/coreos/go-oidc/v3`、`github.com/danielgtaylor/huma/v2`、`github.com/golang-jwt/jwt/v5`、`github.com/google/go-containerregistry`、`github.com/jackc/pgx/v5`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 postgres、registry）；README 佐证：The setup can be configured with environment variables in docker-compose.yml（./docker-compose.yml） - see .env.example（./.env.example） for a reference. ｜ docker run -p 8080:8080 ghcr.io/modelcontextprotocol/registry:latest；README 佐证：The setup can be configured with environment variables in docker-compose.yml（./docker-compose.yml） - see .env.example（./.env.example） for a reference. ｜ docker run -p 8080:8080 ghcr.io/modelcontextprotocol/registry:latest（✅README + ✅实测（仓库 compose 文件））

### 22. nageoffer/ragent

- **仓库**：https://github.com/nageoffer/ragent ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 4.5k
- **最近更新**：2026-11-25（24 天前，活跃）
- **状态**：专项来源 RAG
- **能力点**：B1 D8 F3 ｜ **归属**：B · 工具接入能力
- **项目详情**：企业级 Agentic RAG：文档解析、多路检索、意图识别、问题改写、会话记忆、MCP 工具调用、深度思考
- **核心能力特点**：真实业务链路（含并发/幂等/降级）工程示范价值高；Java 侧参考；能力拆解：B1/F3/D8 企业级 Agentic RAG：文档解析、多路检索、意图识别、问题改写、会话｜吸收路径：🅱
- **开发环境**：Maven / Gradle（JDK） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：`org.springframework.boot:spring-boot-dependencies`、`com.squareup.okhttp3:okhttp-bom`、`org.apache.tika:tika-bom`、`io.opentelemetry:opentelemetry-bom`、`io.milvus:milvus-sdk-java`、`cn.hutool:hutool-all`、`com.baomidou:mybatis-plus-spring-boot4-starter`、`com.baomidou:mybatis-plus-jsqlparser`、`com.baomidou:mybatis-plus-extension`、`software.amazon.awssdk:s3`、Redis（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：**流量保护**：Redis 公平排队与分布式并发控制，避免突发请求压垮模型服务。 ｜ **流量保护** | Redis ZSET 公平排队，结合 Lua 原子抢占、过期信号量和 Pub/Sub 唤醒                 |；README 佐证：**流量保护**：Redis 公平排队与分布式并发控制，避免突发请求压垮模型服务。 ｜ **流量保护** | Redis ZSET 公平排队，结合 Lua 原子抢占、过期信号量和 Pub/Sub 唤醒                 |（✅README）

### 23. nitrostack

- **仓库**：https://github.com/nitrocloudofficial/nitrostack ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 2.6k
- **最近更新**：2026-11-23（26 天前，活跃）
- **状态**：活跃
- **能力点**：B1 ｜ **归属**：B · 工具接入能力
- **项目详情**：The full-stack TypeScript framework to build, test, and deploy production-ready MCP servers and AI-native apps.
- **核心能力特点**：能力拆解：B1 MCP 服务端开发：构建、测试与部署生产级 MCP 服务器的全栈 TypeScript 框架｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux、容器化（✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 node:20-alpine、python:3.12-slim）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：npm install ｜ **Auth built in** — JWT, OAuth 2.1, and API key authentication out of the box；需配置 API Key/环境变量；README 佐证：**Auth built in** — JWT, OAuth 2.1, and API key authentication out of the box ｜ @UseGuards(ApiKeyGuard)（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile） + 📘文档）

### 24. moyangzhan/langchain4j-aideepin

- **仓库**：https://github.com/moyangzhan/langchain4j-aideepin ｜ **许可**：MIT ｜ **星标**：⭐ 1.4k
- **最近更新**：2026-11-25（24 天前，活跃）
- **状态**：专项来源 RAG
- **能力点**：B1 D8 F3 ｜ **归属**：B · 工具接入能力
- **项目详情**：AI 应用平台：聊天、绘画、知识库、工作流、MCP 市场、语音 I/O、长期记忆
- **核心能力特点**：MIT 可自由改造；功能密度高，中小厂商友好；能力拆解：B1/F3/D8 AI 应用平台：聊天、绘画、知识库、工作流、MCP 市场、语音 I/O、长期｜吸收路径：🅱
- **开发环境**：Node.js + npm/pnpm ｜ **版本要求**：Node.js >=16（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：`medium-zoom`、`vitepress`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 aideepin-admin-web、aideepin-api、aideepin-user-web、nginx、redis）；README 佐证：LangChain4j-AIDeepIn — AI application platform.** ｜ Integrates AI chat, knowledge base (RAG), workflow orchestration, long/short-term memory, MCP tools, and more — for rapidly building intelligent business assistants.；需配置 API Key/环境变量；README 佐证：LangChain4j-AIDeepIn — AI application platform.** ｜ Integrates AI chat, knowledge base (RAG), workflow orchestration, long/short-term memory, MCP tools, and more — for rapidly building intelligent business assistants.（✅README + ✅实测（仓库 compose 文件） + 📘文档）

### 25. LangChat/langchat

- **仓库**：https://github.com/LangChat/langchat ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 1.4k
- **最近更新**：2026-09-27（83 天前）
- **状态**：专项来源 RAG
- **能力点**：B1 D8 F3 ｜ **归属**：B · 工具接入能力
- **项目详情**：Java（LangChain4j 生态）AI Agent 应用平台：多模型、Agent、知识库 RAG、Skills、MCP、智能体市场
- **核心能力特点**：Java 团队要"平台 + 知识库"时的直接选项；能力拆解：B1/F3/D8 Java（LangChain4j 生态）AI Agent 应用平台：多模型、｜吸收路径：🅱
- **开发环境**：Node.js + npm（前端构建） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux、容器化（✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`software.amazon.awssdk:bom`、`cn.langchat:langchat-common-bom`、`cn.langchat:langchat-common-core`、`cn.langchat:langchat-common-auth`、`org.springframework.boot:spring-boot-starter-web`、`org.springframework.boot:spring-boot-starter-validation`、`cn.dev33:sa-token-spring-boot3-starter`、`com.baomidou:mybatis-plus-spring-boot3-starter`、`org.projectlombok:lombok`、`cn.langchat:langchat-monitor`、MySQL（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 langchat、langchat-logs、langchat-mysql-data、langchat-net、langchat-pgvector-data）；README 佐证：工程 | Maven 多模块、pnpm workspace、SSE、OpenAI-compatible API | ｜ Node.js 22.22+；需配置 API Key/环境变量；README 佐证：工程 | Maven 多模块、pnpm workspace、SSE、OpenAI-compatible API | ｜ pnpm --dir langchat-ui --filter @vben/web-naive dev（✅README + ✅实测（仓库 compose 文件） + 📘文档）

### 26. mcp (IBM)

- **仓库**：https://github.com/IBM/mcp ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 421
- **最近更新**：2026-10-01（79 天前）
- **状态**：活跃
- **能力点**：B1 ｜ **归属**：B · 工具接入能力
- **项目详情**：A collection of Model Context Protocol (MCP) servers, clients and developer tools by IBM.
- **核心能力特点**：能力拆解：B1 MCP 服务端开发：IBM 的 MCP 服务器、客户端与开发工具合集｜吸收路径：🅱
- **开发环境**：（仓库无语言元数据，以官方仓库声明为准） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 27. vulnerable-mcp-servers-lab

- **仓库**：https://github.com/appsecco/vulnerable-mcp-servers-lab ｜ **许可**：MIT ｜ **星标**：⭐ 287
- **最近更新**：2025-12-18（366 天前，停更风险）
- **状态**：停更366天
- **能力点**：B1 I2 ｜ **归属**：B · 工具接入能力
- **项目详情**：A collection of servers which are deliberately vulnerable to learn Pentesting MCP Servers.
- **核心能力特点**：能力拆解：B1 MCP 服务端开发：故意留漏洞的 MCP 服务器集合（用于渗透教学）/ I2 LLM 漏洞扫描/红队（⚠️ 2025-12 后停更）｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：服务端（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 28. mcpfusion

- **仓库**：https://github.com/vinkius-labs/mcpfusion ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 256
- **最近更新**：2026-11-23（26 天前，活跃）
- **状态**：活跃
- **能力点**：B1 ｜ **归属**：B · 工具接入能力
- **项目详情**：MCP Fusion - The TypeScript framework for secure MCP servers.
- **核心能力特点**：能力拆解：B1 MCP 服务端开发：面向安全 MCP 服务器的 TypeScript 框架｜吸收路径：🅱
- **开发环境**：Node.js + npm/pnpm（npm 包 @mcpfusion/dev） ｜ **版本要求**：Node.js >=20.0.0（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`@eslint/js`、`@vitest/coverage-v8`、`eslint`、`fast-json-stringify`、`typedoc`、`typedoc-plugin-markdown`、`typedoc-vitepress-theme`、`typescript`、`typescript-eslint`、`vitepress`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：@mcpfusion/testing（https://mcpfusion.vinkius.com/testing） | In-memory MVA pipeline testing | ｜ @mcpfusion/api-key（https://mcpfusion.vinkius.com/api-key） | API key validation with timing-safe comparison |；需配置 API Key/环境变量；README 佐证：@mcpfusion/testing（https://mcpfusion.vinkius.com/testing） | In-memory MVA pipeline testing | ｜ @mcpfusion/api-key（https://mcpfusion.vinkius.com/api-key） | API key validation with timing-safe comparison |（✅README + 📘文档）

### 29. litemcp

- **仓库**：https://github.com/wong2/litemcp ｜ **许可**：MIT ｜ **星标**：⭐ 184
- **最近更新**：2025-04-27（601 天前，停更风险）
- **状态**：停更601天
- **能力点**：B1 ｜ **归属**：B · 工具接入能力
- **项目详情**：A TypeScript framework for building MCP servers elegantly
- **核心能力特点**：能力拆解：B1 MCP 服务端开发：优雅构建 MCP 服务器的 TypeScript 框架（⚠️ 2025-04 后停更）｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：`@modelcontextprotocol/sdk@^1.3.2`、`citty@^0.1.6`、`execa@^9.5.2`、`mcp-proxy@^2.4.0`、`zod-to-json-schema@^3.24.1`、`@tsconfig/node22`、`@types/node`、`tsup`、`type-fest`、`typescript`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：npm install litemcp zod；README 佐证：npm install litemcp zod（✅README）

### 30. gopher-mcp

- **仓库**：https://github.com/GopherSecurity/gopher-mcp ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 157
- **最近更新**：2026-11-23（26 天前，活跃）
- **状态**：活跃
- **能力点**：B1 ｜ **归属**：B · 工具接入能力
- **项目详情**：C++ MCP SDK - build Model Context Protocol (MCP) servers and clients in C++ / CPP. Enterprise-grade security, observability, connectivity. Stdio, HTTP+SSE, Streamable HTTP, WebSocket, TCP transports.
- **核心能力特点**：能力拆解：B1 MCP 服务端开发：C++ 的 MCP SDK（构建 MCP 服务器与客户端）｜吸收路径：🅱
- **开发环境**：CMake + C++ 编译器 ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux、Windows（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`org.junit.jupiter:junit-jupiter-api`、`org.junit.jupiter:junit-jupiter-engine`、`org.junit.platform:junit-platform-launcher`、`com.gopher.mcp:gopher-mcp`、`ch.qos.logback:logback-classic`、`io.modelcontextprotocol.sdk:mcp`、`net.java.dev.jna:jna`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 busybox:latest、gcc:11-bullseye）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：Windows (Cygwin + MinGW) ｜ Building on Windows requires Cygwin with MinGW-w64 toolchain:；README 佐证：Windows (Cygwin + MinGW) ｜ Building on Windows requires Cygwin with MinGW-w64 toolchain:（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 31. mcp-ts-core

- **仓库**：https://github.com/cyanheads/mcp-ts-core ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 155
- **最近更新**：2026-11-27（22 天前，活跃）
- **状态**：活跃
- **能力点**：B1 ｜ **归属**：B · 工具接入能力
- **项目详情**：Agent-native TypeScript framework for building MCP servers.
- **核心能力特点**：能力拆解：B1 MCP 服务端开发：Agent 原生的 TypeScript MCP 框架｜吸收路径：🅱
- **开发环境**：Node.js + npm/pnpm（npm 包 @cyanheads/mcp-ts-core） ｜ **版本要求**：Node.js >=24.0.0（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：`@hono/node-server@^2.1.11`、`@modelcontextprotocol/server@^2.4.0`、`@opentelemetry/api@~1.10.0`、`hono@^4.13.22`、`jose@^6.2.18`、`pino@^10.4.0`、`zod@^4.6.7`、`@biomejs/biome`、`@cloudflare/vitest-plugin`、`@cloudflare/workers-types`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 oven/bun:1.4.3、oven/bun:1.4.4）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：Servers run on Bun, Node.js 24+, or Cloudflare Workers. ｜ Core config comes from environment variables, validated with Zod. Server-specific variables get their own schema, parsed lazily so Workers can inject env at request time.；需配置 API Key/环境变量；README 佐证：Servers run on Bun, Node.js 24+, or Cloudflare Workers. ｜ Core config comes from environment variables, validated with Zod. Server-specific variables get their own schema, parsed lazily so Workers can inject env at request time.（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile） + 📘文档）

### 32. claude-oracle-mcp

- **仓库**：https://github.com/Vvkmnn/claude-oracle-mcp ｜ **许可**：MIT ｜ **星标**：⭐ 3
- **最近更新**：2026-03-16（278 天前，停更风险）
- **状态**：停更278天
- **能力点**：B1 ｜ **归属**：B · 工具接入能力
- **项目详情**：🔮 An MCP server for discovering skills, plugins, and MCP servers in Claude Code
- **核心能力特点**：能力拆解：B1 MCP 服务端开发：发现 Claude Code 内已装技能、插件与 MCP 服务器的 MCP 服务端｜吸收路径：🅳读源码
- **开发环境**：Node.js + npm/pnpm（npm 包 claude-oracle-mcp） ｜ **版本要求**：Node.js >=20.0.0（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`@modelcontextprotocol/sdk@^1.27.0`、`fast-xml-parser@^4.5.0`、`zod@^3.25.76`、`@eslint/js`、`@semantic-release/changelog`、`@semantic-release/git`、`@types/node`、`eslint`、`husky`、`lint-staged`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证："SKILLSMP_API_KEY": "optional-for-semantic-search", ｜ There is **no npm install required** -- no external dependencies or local databases, only search algorithms.；需配置 API Key/环境变量；README 佐证："SKILLSMP_API_KEY": "optional-for-semantic-search", ｜ There is **no npm install required** -- no external dependencies or local databases, only search algorithms.（✅README + 📘文档）

<a id="grp-mcpinfra"></a>
## MCP 网关、注册表与托管集成（42 项）

> 把一批 MCP 服务端收编起来的一层：网关与治理、服务器注册表与市场，以及托管式工具平台。对应《能力索引》**能力编号 B2 MCP 网关与治理、B12 托管工具集成平台**。**选型要点**：统一鉴权限流走网关（docker/mcp-gateway / Higress / archestra）；发现与分发看官方 MCP Registry 与各客户端内置市场；要 600+ 现成工具直接接用看 Composio 与 ACI。

### 1. zed

- **仓库**：https://github.com/zed-industries/zed ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 95.7k（较 11-20 +444）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：B2 ｜ **归属**：B · 工具接入能力
- **项目详情**：Code at the speed of thought – Zed is a high-performance, multiplayer code editor from the creators of Atom and Tree-sitter.
- **核心能力特点**：能力拆解：编辑器+ACP协议(B2相关)+MCP｜吸收路径：🅳ACP
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Windows、GPU 加速、CUDA/ROCm、macOS（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`acp_thread`、`acp_tools`、`action_log`、`activity_indicator`、`agent`、`agent_servers`、`agent_settings`、`agent_skills`、`agent_ui`、`ai_onboarding`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 blob_store、livekit_server）；README 佐证：Other platforms are not yet available: ｜ Building Zed for macOS（./docs/src/development/macos.md）；README 佐证：Other platforms are not yet available: ｜ Building Zed for macOS（./docs/src/development/macos.md）（✅README + ✅实测（仓库 compose 文件））

### 2. kong

- **仓库**：https://github.com/Kong/kong ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 44.5k
- **最近更新**：2026-11-23（26 天前，活跃）
- **状态**：活跃
- **能力点**：B2 C6 ｜ **归属**：B · 工具接入能力
- **项目详情**：🦍 The API and AI Gateway
- **核心能力特点**：能力拆解：B2 MCP 网关与治理：云原生API网关Kong：插件化路由/认证/限流，AI网关提供多LLM统一路由、语义安全、MCP流量治理与由REST API自动生成MCP，Kubernetes原生部署 / C6 多供应商路由/预算/降级｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.11（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Kubernetes、ROS、服务端、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`lief`、`globmatch`、`pyelftools`、`looseversion`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 ad-server、db、db_postgres、grpcbin、kong）；README 佐证：Kong runs natively on Kubernetes thanks to its official Kubernetes Ingress Controller（https://github.com/Kong/kubernetes-ingress-controller）. ｜ $ KONG_DATABASE=postgres docker-compose --profile database up；README 佐证：Kong runs natively on Kubernetes thanks to its official Kubernetes Ingress Controller（https://github.com/Kong/kubernetes-ingress-controller）. ｜ $ KONG_DATABASE=postgres docker-compose --profile database up（✅README + ✅实测（仓库 compose 文件））

### 3. Nacos

- **仓库**：https://github.com/alibaba/nacos ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 33.6k
- **最近更新**：2026-12-11（8 天前，活跃）
- **状态**：活跃
- **能力点**：B2 ｜ **归属**：B · 工具接入能力
- **项目详情**：an easy-to-use dynamic service discovery, configuration and service management platform for building AI cloud native applications.
- **核心能力特点**：能力拆解：B2 MCP 网关与治理：nacos：阿里巴巴的动态服务发现、配置管理与服务管理平台，是微服务基础设施底座；仓库定位转向 AI 云原生应用，可充当 MCP 服务与 Agent 的注册中心，统一登记与发现模型服务和智能体元数据；另提供 DNS/HTTP 接口发现、权重路由、健康检查和多语言 Web 控制台。｜吸收路径：🅱
- **开发环境**：Maven / Gradle（JDK） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux、Kubernetes、ROS、Windows（✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`${project.groupId}:nacos-naming`、`org.springframework:spring-test`、`com.alibaba.nacos:nacos-ai`、`commons-codec:commons-codec`、`com.apicatalog:titanium-json-ld`、`org.eclipse.parsson:parsson`、`org.springframework.boot:spring-boot-test-autoconfigure`、`com.networknt:json-schema-validator`、`org.yaml:snakeyaml`、`com.alibaba.nacos:nacos-common`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：Nacos provides an easy-to-use service dashboard to help you manage your services metadata, configuration, kubernetes DNS, service health and metrics statistics. ｜ On the **Linux/Unix/Mac** platform, run the following command to start server with standalone mode:；README 佐证：Nacos provides an easy-to-use service dashboard to help you manage your services metadata, configuration, kubernetes DNS, service health and metrics statistics. ｜ On the **Linux/Unix/Mac** platform, run the following command to start server with standalone mode:（✅README）

### 4. Composio

- **仓库**：https://github.com/ComposioHQ/composio ｜ **许可**：MIT ｜ **星标**：⭐ 31.3k（较 11-20 +116）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：B12 ｜ **归属**：B · 工具接入能力
- **项目详情**：Composio powers 1000+ toolkits, tool search, context management, authentication, and a sandboxed workbench to help you build AI agents that turn intent into action.
- **核心能力特点**：能力拆解：B12 20000+托管工具/OAuth｜吸收路径：🅰/🅲
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.12–3.15（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Windows、服务端、MCP 服务端（✅实测（CI 矩阵） + ✅实测（GitHub topics））
- **运行环境 · 依赖项**：`openai`、`semver`、`undici`、`pusher-js`、`picocolors`、`@composio/client`、`@types/json-schema`、`zod-to-json-schema`（✅实测（npm dependencies））
- **运行环境 · 部署要求**：README 佐证：Create a session for a user, hand its tools to your agent, and let the agent take action across 1000+ apps. Grab a COMPOSIO_API_KEY from the dashboard（https://dashboard.composio.dev/settings） first. ｜ npm install @composio/core @composio/openai-agents @openai/agents；npm 包 @composio/core 0.32.0；README 佐证：Create a session for a user, hand its tools to your agent, and let the agent take action across 1000+ apps. Grab a COMPOSIO_API_KEY from the dashboard（https://dashboard.composio.dev/settings） first. ｜ npm install @composio/core @composio/openai-agents @openai/agents（✅README + ✅实测（npm））

### 5. Activepieces

- **仓库**：https://github.com/activepieces/activepieces ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 25.7k（较 11-20 +105）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：B12 F2 ｜ **归属**：B · 工具接入能力
- **项目详情**：AI Agents & MCPs & AI Workflow Automation • (~400 MCP servers for AI agents) • AI Automation / AI Agent with MCPs • AI Workflows & AI Agents • MCPs for AI Agents
- **核心能力特点**：能力拆解：B12/F2 开源 Zapier｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：Node.js ≥24.22.1（✅实测（.nvmrc）；✅实测（Dockerfile 基础镜像）；✅实测（Dockerfile.worker 基础镜像））
- **运行环境 · 系统平台**：Linux、服务端、MCP 服务端（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics））
- **运行环境 · 依赖项**：`jsonwebtoken@9.0.1`、`@commitlint/cli`、`@commitlint/config-conventional`、`@crowdin/crowdin-api-client`、`@playwright/test`、`@types/node`、`@types/semver`、`@typescript-eslint/eslint-plugin`、`@typescript-eslint/parser`、`@typescript-eslint/utils`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 activepieces、app、postgres、postgres_data、redis）；README 佐证：**🧠 Human in the Loop**: Delay execution for a period of time or require approval. These are just pieces built on top of the piece framework, and you can build many pieces like that. 🎨；官方容器镜像：${WORKER_IMAGE:-ap-worker:local}、activepieces-benchmark:local、axllent/mailpit:v1.32.0@sha256:0790692be935ea4420d085694f7985b1f692ca6a8771ab0e0bd8ba75ac180498；README 佐证：**🧠 Human in the Loop**: Delay execution for a period of time or require approval. These are just pieces built on top of the piece framework, and you can build many pieces like that. 🎨（✅README + ✅实测（compose / 安装文档中的镜像引用） + ✅实测（仓库 compose 文件））

### 6. Corsair

- **仓库**：https://github.com/corsairdev/corsair ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 15.6k
- **最近更新**：2026-12-13（6 天前，活跃）
- **状态**：活跃
- **能力点**：B12 ｜ **归属**：B · 工具接入能力
- **项目详情**：Connect your users to their apps
- **核心能力特点**：能力拆解：B12 托管工具集成平台（SaaS 工具即插即用）：corsair：面向产品的第三方应用集成平台，由官方维护各 SaaS 适配器，Agent、后端服务与多租户面板用同一套语法调用各类第三方应用；底层基于 REST 而非仅 MCP，可自托管保管用户令牌与数据，也可用其托管 Hub 处理 OAuth 令牌刷新与 Webhook。｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：macOS、Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 7. Casdoor

- **仓库**：https://github.com/casdoor/casdoor ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 15.1k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：B2 ｜ **归属**：B · 工具接入能力
- **项目详情**：An open-source Agent-first Identity and Access Management (IAM) /LLM MCP & agent gateway and auth server with web UI supporting OpenClaw, MCP, OAuth, OIDC, SAML, CAS, LDAP, SCIM, WebAuthn, TOTP, MFA, Face ID, Google Workspace, Azure AD
- **核心能力特点**：能力拆解：B2 MCP 网关与治理：casdoor：自托管身份与访问管理平台，单点登录认证服务器，支持 OAuth 2.0、OIDC、SAML、CAS、LDAP、SCIM、WebAuthn、TOTP 多因子与 MCP 协议，可对接各类第三方身份源；同一用户目录服务多种协议，策略授权基于 Casbin，可作为 Agent 与 MCP 服务器的鉴权/身份底座。｜吸收路径：🅱
- **开发环境**：go modules ｜ **版本要求**：Go ≥1.26.0（✅实测（仓库 go.mod））
- **运行环境 · 系统平台**：Linux、浏览器/Web、Android、iOS、容器化、Kubernetes（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`github.com/Masterminds/squirrel`、`github.com/NdoleStudio/lemonsqueezy-go`、`github.com/PaddleHQ/paddle-go-sdk`、`github.com/adyen/adyen-go-api-library/v11`、`github.com/alexedwards/argon2id`、`github.com/alibabacloud-go/cloudauth-20190307/v3`、`github.com/alibabacloud-go/darabonba-openapi/v2`、`github.com/alibabacloud-go/facebody-20191230/v5`、`github.com/alibabacloud-go/openapi-util`、`github.com/alibabacloud-go/tea`、MySQL（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 casdoor、db）；README 佐证：<h3>An open-source, self-hosted identity and access management platform</h3> ｜ docker run -p 8000:8000 casbin/casdoor-all-in-one；README 佐证：<h3>An open-source, self-hosted identity and access management platform</h3> ｜ docker run -p 8000:8000 casbin/casdoor-all-in-one（✅README + ✅实测（仓库 compose 文件））

### 8. automatisch

- **仓库**：https://github.com/automatisch/automatisch ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 14.0k
- **最近更新**：2026-02-11（311 天前，停更风险）
- **状态**：停更311天
- **能力点**：B12 ｜ **归属**：B · 工具接入能力
- **项目详情**：The open source Zapier alternative. Build workflow automation without spending time and money.
- **核心能力特点**：能力拆解：B12 托管工具集成平台：开源 Zapier 替代（应用连接与自动化流程）｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm ｜ **版本要求**：Node.js 22.15.0（.nvmrc）（✅实测（仓库 .nvmrc））
- **运行环境 · 系统平台**：Linux、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`@bull-board/express`、`@casl/ability`、`@faker-js/faker`、`@langchain/anthropic`、`@langchain/core`、`@langchain/langgraph`、`@langchain/openai`、`@modelcontextprotocol/sdk`、`@node-saml/passport-saml`、`@rudderstack/rudder-sdk-node`、`@sentry/node`、`@sentry/tracing`（✅实测（仓库 package.json dependencies））
- **运行环境 · 部署要求**：Docker Compose 编排（含 app、automatisch_storage、keycloak、main、postgres）；README 佐证：docker compose up；README 佐证：docker compose up（✅README + ✅实测（仓库 compose 文件））

### 9. Nango

- **仓库**：https://github.com/NangoHQ/nango ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 13.3k
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：B12 ｜ **归属**：B · 工具接入能力
- **项目详情**：Connect your agents & product to 1,000 APIs.
- **核心能力特点**：能力拆解：B12 托管工具平台：把 Agent 接到 1000+ SaaS API（OAuth 与连接器托管）｜吸收路径：🅱
- **开发环境**：Node.js + npm/pnpm（npm 包 `nango`） ｜ **版本要求**：Node.js >=22.22.2（✅实测（npm engines.node））
- **运行环境 · 系统平台**：Linux、命令行工具（✅实测（CI 矩阵） + ✅实测（GitHub topics））
- **运行环境 · 依赖项**：`ajv`、`ejs`、`ora`、`zod`、`conf`、`glob`、`tsup`、`axios`（✅实测（npm dependencies））
- **运行环境 · 部署要求**：Docker Compose 编排（含 ）；README 佐证：Managed OAuth, API keys, and token refresh for 1,300+ APIs. Embed a white-label auth flow in your app. Nango handles credentials, token storage, and multi-tenant connection management. ｜ **Actions**（https://nango.dev/docs/guides/platform/functions/action-functions） | Write data and execute operations on behalf of your users |；官方容器镜像：apache/activemq-classic:5.18.3、clickhouse/clickhouse-server:26.3.3、elasticsearch:8.13.0；npm 包 nango 0.72.6；需配置 API Key/环境变量；README 佐证：Managed OAuth, API keys, and token refresh for 1,300+ APIs. Embed a white-label auth flow in your app. Nango handles credentials, token storage, and multi-tenant connection management. ｜ **Actions**（https://nango.dev/docs/guides/platform/functions/action-functions） | Write data and execute operations on behalf of your users |（✅README + ✅实测（compose / 安装文档中的镜像引用） + ✅实测（npm） + ✅实测（仓库 compose 文件） + 📘文档）

### 10. Pipedream

- **仓库**：https://github.com/PipedreamHQ/pipedream ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 11.8k
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：B12 ｜ **归属**：B · 工具接入能力
- **项目详情**：Connect APIs, remarkably fast. Free for developers.
- **核心能力特点**：能力拆解：B12 托管工具平台：API 连接与任务编排（自托管可用）｜吸收路径：🅱
- **开发环境**：Node.js + npm/pnpm（npm 包 `pipedream`） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：命令行工具（✅实测（GitHub topics））
- **运行环境 · 依赖项**：`@google-cloud/pubsub`、`@octokit/webhooks-definitions`、`@pipedreamhq/platform`、`@sendgrid/eventwebhook`、`@slack/web-api`、`async-retry`、`aws-sdk`、`axios`（✅实测（npm dependencies））
- **运行环境 · 部署要求**：npm 包 pipedream 0.2.2（✅实测（npm））

### 11. Bindu

- **仓库**：https://github.com/GetBindu/Bindu ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 9.9k
- **最近更新**：2026-12-04（15 天前，活跃）
- **状态**：活跃
- **能力点**：A4 B12 ｜ **归属**：B · 工具接入能力
- **项目详情**：Bindu: The identity, communication, and payments layer for AI agents.
- **核心能力特点**：能力拆解：B12 托管工具集成平台（SaaS 工具即插即用）：代理身份与支付层：包装处理函数即可让代理获得 DID 身份、按代理间协议通信，并在执行前收取稳定币，默认叠加双向 TLS、令牌校验与请求签名校验。 / A4 权限与审批门控｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 12. Higress

- **仓库**：https://github.com/higress-group/higress ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 9.9k（较 11-20 +73）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：改名→higress-group/higress（原 alibaba/higress）
- **能力点**：B2 C6 ｜ **归属**：B · 工具接入能力
- **项目详情**：🤖 AI Gateway | AI Native API Gateway
- **核心能力特点**：能力拆解：B2/C6 企业网关｜吸收路径：🅱🇨🇳
- **开发环境**：go modules ｜ **版本要求**：Go ≥1.26.0（✅实测（仓库 go.mod））
- **运行环境 · 系统平台**：macOS、Linux、浏览器/Web、容器化、Kubernetes（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`github.com/agiledragon/gomonkey/v2`、`github.com/alibaba/higress/hgctl`、`github.com/avast/retry-go/v4`、`github.com/caddyserver/certmagic`、`github.com/dubbogo/go-zookeeper`、`github.com/dubbogo/gost`、`github.com/envoyproxy/go-control-plane/envoy`、`github.com/go-errors/errors`、`github.com/gogo/protobuf`、`github.com/golang/protobuf`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 envoy、httpbin、wasmtest）；README 佐证：&nbsp; **Wasm Plugin Hub**（https://higress.cn/en/plugin/） &nbsp; | ｜ !Higress MCP Server Platform（https://img.alicdn.com/imgextra/i2/O1CN01nmVa0a1aChgpyyWOX_!!6000000003294-0-tps-3430-1742.jpg）；README 佐证：&nbsp; **Wasm Plugin Hub**（https://higress.cn/en/plugin/） &nbsp; | ｜ !Higress MCP Server Platform（https://img.alicdn.com/imgextra/i2/O1CN01nmVa0a1aChgpyyWOX_!!6000000003294-0-tps-3430-1742.jpg）（✅README + ✅实测（仓库 compose 文件））

### 13. treg

- **仓库**：https://github.com/superdesigndev/treg ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 9.9k
- **最近更新**：2026-11-28（21 天前，活跃）
- **状态**：活跃
- **能力点**：B2 ｜ **归属**：B · 工具接入能力
- **项目详情**：OpenRouter for agent tools. Join community here: https://discord.gg/6mQYYfFMAn
- **核心能力特点**：能力拆解：B2 MCP 网关与治理：Agent 工具的「OpenRouter」（按任务路由到合适工具）｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包），构建后端 hatchling ｜ **版本要求**：>=3.12,<3.14（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`license`、`authors`、`maintainers`、`keywords`、`classifiers`、`posthog`、`questionary`、`toon-format`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：sh -s -- --skills lead-signals,recruit (or --skills all; the opt-in jev-memory and rea-growth are never in that set). In Claude Code each one is ｜ treg catalog                                    # every platform, busiest first；需配置 API Key/环境变量；README 佐证：sh -s -- --skills lead-signals,recruit (or --skills all; the opt-in jev-memory and rea-growth are never in that set). In Claude Code each one is ｜ treg catalog                                    # every platform, busiest first（✅README + 📘文档）

### 14. Ryze MCP

- **仓库**：https://github.com/irinabuht12-oss/google-ads-meta-ads-mcp ｜ **许可**：MIT ｜ **星标**：⭐ 9.0k
- **最近更新**：2026-10-27（53 天前）
- **状态**：活跃
- **能力点**：B12 ｜ **归属**：B · 工具接入能力
- **项目详情**：Google Ads MCP server + Meta Ads MCP (Facebook Ads MCP) + Google Analytics MCP (GA4) + Search Console in one hosted remote MCP for Claude, ChatGPT, Cursor & n8n: OAuth login, no API keys, approval-gated writes, 7-day free trial. By Ryze AI.
- **核心能力特点**：能力拆解：B12 托管工具集成平台（SaaS 工具即插即用）：Ryze 广告投放 MCP：托管远程 MCP 连接器，把 Google Ads、Meta 广告、Google Analytics 与 Search Console 接口封装成 250 余个工具，Claude、ChatGPT、Cursor、n8n 经 OAuth 登录即可读写投放数据，写操作先过审批；商业托管服务，按月订阅。｜吸收路径：🅲
- **开发环境**：（仓库无语言元数据，以官方仓库声明为准） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：服务端、MCP 服务端（✅实测（GitHub topics））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：Platforms | Google Ads only | Meta ads only (Facebook, Instagram) | Google Ads + Meta Ads + GA4 + Search Console, plus TikTok, LinkedIn and Microsoft Ads through the same connector | ｜ Do I need a Google Ads developer token or a Meta app?** No. Login is OAuth through Ryze; there is nothing to install and no API key to manage.；需配置 API Key/环境变量；README 佐证：Platforms | Google Ads only | Meta ads only (Facebook, Instagram) | Google Ads + Meta Ads + GA4 + Search Console, plus TikTok, LinkedIn and Microsoft Ads through the same connector | ｜ Do I need a Google Ads developer token or a Meta app?** No. Login is OAuth through Ryze; there is nothing to install and no API key to manage.（✅README + 📘文档）

### 15. x402

- **仓库**：https://github.com/x402-foundation/x402 ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 6.8k
- **最近更新**：2026-11-27（22 天前，活跃）
- **状态**：活跃
- **能力点**：B12 ｜ **归属**：B · 工具接入能力
- **项目详情**：A payments protocol for the internet. Built on HTTP.
- **核心能力特点**：能力拆解：B12 托管工具集成平台：面向互联网的支付协议（Agent 按次付费）｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.10（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：npm install @x402/core \ ｜ @x402/axios @x402/fastify @x402/fetch @x402/express @x402/hono @x402/next @x402/paywall @x402/extensions @x402/mcp；README 佐证：npm install @x402/core \ ｜ @x402/axios @x402/fastify @x402/fetch @x402/express @x402/hono @x402/next @x402/paywall @x402/extensions @x402/mcp（✅README）

### 16. agentgateway

- **仓库**：https://github.com/agentgateway/agentgateway ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 6.8k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：B2 C6 ｜ **归属**：B · 工具接入能力
- **项目详情**：Next Generation Agentic Proxy for AI Agents and MCP servers
- **核心能力特点**：能力拆解：B2 MCP 网关与治理：面向 Agent 的连接代理：统一模型、工具与会话三向流量，内置预算与故障转移、内容护栏、策略鉴权与全链路遥测，可独立或按集群网关部署。 / C6 多供应商路由/预算/降级｜吸收路径：🅱
- **开发环境**：cargo（Rust 工具链） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux、Windows、Kubernetes（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`agent-core`、`agent-celx`、`agent-hbone`、`agent-http`、`agent-llm`、`agent-policy`、`agent-policy-cors`、`agent-pool`、`agent-xds`、`agentgateway`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 ${BUILDER}-builder、cgr.dev/chainguard/glibc-dynamic）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：Intelligent routing to self-hosted models using Kubernetes Inference Gateway extensions, with decisions based on GPU utilization, KV cache, LoRA adapters, and queue depth. ｜ Auth (JWT, API keys, OAuth), fine-grained RBAC with CEL policy engine, rate limiting, TLS, and OpenTelemetry metrics/logs/tracing.；需配置 API Key/环境变量；README 佐证：Intelligent routing to self-hosted models using Kubernetes Inference Gateway extensions, with decisions based on GPU utilization, KV cache, LoRA adapters, and queue depth. ｜ Auth (JWT, API keys, OAuth), fine-grained RBAC with CEL policy engine, rate limiting, TLS, and OpenTelemetry metrics/logs/tracing.（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile） + 📘文档）

### 17. open-connector

- **仓库**：https://github.com/oomol-lab/open-connector ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 6.4k
- **最近更新**：2026-12-13（6 天前，活跃）
- **状态**：活跃
- **能力点**：B1 B12 ｜ **归属**：B · 工具接入能力
- **项目详情**：Open-source auth gateway connecting 1700+ SaaS providers to AI agents through SDK, CLI, MCP, HTTP, and OpenAPI.
- **核心能力特点**：能力拆解：B12 托管工具集成平台（SaaS 工具即插即用）：开源 SaaS 连接器网关：一次性托管上千家服务的鉴权与动作目录，统一经 SDK、命令行、MCP、HTTP 与 OpenAPI 暴露给 Agent，凭据与策略留在可审计运行时内。 / B1 MCP 服务端开发｜吸收路径：🅱
- **开发环境**：Node.js + npm/pnpm（npm 包 @oomol-lab/open-connector） ｜ **版本要求**：Node.js ^22.23.4 || ^24.22.1 || >=26.12.1（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：Linux、命令行工具、可自托管、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`@aws-sdk/client-s3@^3.1151.0`、`@cfworker/json-schema@^4.1.1`、`@cloudflare/workers-oauth-provider@^1.2.3`、`@hono/node-server@^2.1.5`、`@modelcontextprotocol/client@^2.3.1`、`@modelcontextprotocol/server@^2.3.1`、`@noble/hashes@^2.4.0`、`@scalar/hono-api-reference@^0.12.12`、`ali-oss@^6.23.0`、`busboy@^1.6.0`、S3（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 connector、connector-data）；README 佐证：<td width="33.33%" align="center"><a href="docs/deployment-options/"><strong>More platforms</strong></a></td> ｜ Credential handling for API keys, OAuth2, custom credentials, and no-auth providers.；需配置 API Key/环境变量；README 佐证：<td width="33.33%" align="center"><a href="docs/deployment-options/"><strong>More platforms</strong></a></td> ｜ Credential handling for API keys, OAuth2, custom credentials, and no-auth providers.（✅README + ✅实测（仓库 compose 文件） + 📘文档）

### 18. vapi-network

- **仓库**：https://github.com/vAPI-Network/vapi-network ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 5.9k
- **最近更新**：2026-11-27（22 天前，活跃）
- **状态**：活跃
- **能力点**：B12 ｜ **归属**：B · 工具接入能力
- **项目详情**：Buyer-controlled client for x402 API payments in USDC on Base.
- **核心能力特点**：能力拆解：B12 托管工具集成平台：买方自控的 x402 API 支付客户端｜吸收路径：🅱
- **开发环境**：Node.js + npm/pnpm（npm 包 vapi-network-workspace） ｜ **版本要求**：Node.js >=22（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：macOS、Linux、Windows（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`@eslint/js`、`@types/node`、`eslint`、`esbuild`、`prettier`、`typescript`、`typescript-eslint`、`vitest`、`@vapi-network/core`、`@vapi-network/sources`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：The client needs Node.js 22 or newer. ｜ npm i -g vapi-network；README 佐证：The client needs Node.js 22 or newer. ｜ npm i -g vapi-network（✅README）

### 19. kgateway

- **仓库**：https://github.com/kgateway-dev/kgateway ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 5.8k
- **最近更新**：2026-12-11（8 天前，活跃）
- **状态**：活跃
- **能力点**：B2 C6 ｜ **归属**：B · 工具接入能力
- **项目详情**：The Cloud-Native API Gateway and AI Gateway
- **核心能力特点**：能力拆解：B2 MCP 网关与治理：云原生网关控制面：用 Gateway API 为 Envoy 下发路由与鉴权、限流策略，支持灰度迁移与多租户委派，AI 网关部分已迁往同族项目。 / C6 多供应商路由/预算/降级｜吸收路径：🅱
- **开发环境**：go modules ｜ **版本要求**：Go ≥1.27.5（✅实测（仓库 go.mod））
- **运行环境 · 系统平台**：Linux、Kubernetes、ROS、服务端（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`cel.dev/expr`、`github.com/KimMachineGun/automemlimit`、`github.com/Masterminds/semver/v3`、`github.com/PuerkitoBio/goquery`、`github.com/avast/retry-go/v4`、`github.com/aws/aws-sdk-go-v2`、`github.com/aws/aws-sdk-go-v2/config`、`github.com/aws/aws-sdk-go-v2/credentials`、`github.com/aws/aws-sdk-go-v2/service/ec2`、`github.com/aws/aws-sdk-go-v2/service/sts`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 $BASE_IMAGE、$ENVOY_IMAGE）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：The most widely deployed gateway in Kubernetes for microservices ｜ New to kgateway? Head over to the kgateway documentation（https://kgateway.dev/docs） to install kgateway on a Kubernetes cluster and route your first request.；README 佐证：The most widely deployed gateway in Kubernetes for microservices ｜ New to kgateway? Head over to the kgateway documentation（https://kgateway.dev/docs） to install kgateway on a Kubernetes cluster and route your first request.（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 20. ACI

- **仓库**：https://github.com/aipotheosis-labs/aci ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 4.9k
- **最近更新**：2026-11-01（48 天前）
- **状态**：活跃
- **能力点**：B12 ｜ **归属**：B · 工具接入能力
- **项目详情**：ACI.dev is the open source tool-calling platform that hooks up 600+ tools into any agentic IDE or custom AI agent through direct function calling or a unified MCP server. The birthplace of VibeOps.
- **核心能力特点**：能力拆解：B12 托管工具集成平台：把 600+ 工具接进任意 Agent 的开源工具调用平台｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Windows（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker Compose 编排（含 aws、db、propelauth_mock、runner、server）；README 佐证：This repo is for the ACI.dev platform. If you're looking for the **Unified MCP** server built with ACI.dev, see aci-mcp（https://github.com/aipotheosis-labs/aci-mcp）. ｜ **Discovery Without Overload**: Find and use the right tools without overwhelming LLM context windows.；README 佐证：This repo is for the ACI.dev platform. If you're looking for the **Unified MCP** server built with ACI.dev, see aci-mcp（https://github.com/aipotheosis-labs/aci-mcp）. ｜ **Discovery Without Overload**: Find and use the right tools without overwhelming LLM context windows.（✅README + ✅实测（仓库 compose 文件））

### 21. MCP Context Forge

- **仓库**：https://github.com/IBM/mcp-context-forge ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 4.9k
- **最近更新**：2026-11-27（22 天前，活跃）
- **状态**：活跃
- **能力点**：A2 B2 ｜ **归属**：B · 工具接入能力
- **项目详情**：An AI Gateway, registry, and proxy that sits in front of any MCP, A2A, or REST/gRPC APIs, exposing a unified endpoint with centralized discovery, guardrails and management. Optimizes Agent & Tool call
- **核心能力特点**：能力拆解：B2 MCP 网关与治理：MCP 的 AI 网关 + 注册表 + 代理（可前置到任意 MCP/A2A/REST API）｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.12,<3.15（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、Windows、容器化、Kubernetes（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`keywords`、`classifiers`、`license-files`、`maintainers`、`alembic`、`anyio`、`argon2-cffi`、`base58`、`brotli`、`certifi`、Redis（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 a2a_echo_agent、a2a_echo_agent_v0_3_0、benchmark_server、cadvisor、cert_init）；README 佐证：It runs as a fully compliant MCP server, deployable via PyPI or Docker, and scales to multi-cluster environments on Kubernetes with Redis-backed federation and caching. ｜ PLATFORM_ADMIN_EMAIL=admin@example.com \；README 佐证：It runs as a fully compliant MCP server, deployable via PyPI or Docker, and scales to multi-cluster environments on Kubernetes with Redis-backed federation and caching. ｜ PLATFORM_ADMIN_EMAIL=admin@example.com \（✅README + ✅实测（仓库 compose 文件））

### 22. archestra

- **仓库**：https://github.com/archestra-ai/archestra ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 4.5k
- **最近更新**：2026-11-28（21 天前，活跃）
- **状态**：活跃
- **能力点**：B2 ｜ **归属**：B · 工具接入能力
- **项目详情**：Enterprise AI Platform with guardrails, MCP registry, gateway & orchestrator
- **核心能力特点**：能力拆解：B2 MCP 网关与治理：企业 AI 平台（护栏 + MCP 注册表 + 网关 + 编排一体）｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：macOS、Linux、Windows、容器化、Kubernetes（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker Compose 编排（含 bench-dagger、bench-dagger-data、bench-postgres）；README 佐证：Secure AI Platform** ｜ virtual API keys（https://archestra.ai/docs/llm-proxy/authentication）,；需配置 API Key/环境变量；README 佐证：Secure AI Platform** ｜ virtual API keys（https://archestra.ai/docs/llm-proxy/authentication）,（✅README + ✅实测（仓库 compose 文件） + 📘文档）

### 23. mcpo

- **仓库**：https://github.com/open-webui/mcpo ｜ **许可**：MIT ｜ **星标**：⭐ 4.4k
- **最近更新**：2026-11-29（20 天前，活跃）
- **状态**：活跃
- **能力点**：B1 B2 ｜ **归属**：B · 工具接入能力
- **项目详情**：A simple, secure MCP-to-OpenAPI proxy server
- **核心能力特点**：能力拆解：B2 MCP 网关与治理：把标准输入输出的工具服务转成带 OpenAPI 文档的 HTTP 端点：每个工具独立路径与参数结构，附接口密钥鉴权，让只会说 REST 的客户端也能用。 / B1 MCP 服务端开发｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 hatchling ｜ **版本要求**：>=3.11（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、服务端、MCP 服务端、浏览器/Web、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`authors`、`click`、`fastapi`、`mcp`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 python:3.12-slim-bookworm）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：Or install and run with pip (Python 3.11+) ｜ pip install mcpo；浏览器端使用；需配置 API Key/环境变量；README 佐证：Or install and run with pip (Python 3.11+) ｜ pip install mcpo（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile） + 📘文档）

### 24. jarvis-registry

- **仓库**：https://github.com/ascending-llc/jarvis-registry ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 4.4k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：A12 B2 ｜ **归属**：B · 工具接入能力
- **项目详情**：Connect any AI copilot or autonomous agent to your enterprise tools — through a single, secure MCP/Agent gateway with built-in identity, access control, and full observability.
- **核心能力特点**：能力拆解：B2 MCP 网关与治理：企业级工具网关：为各类 Copilot 与自治 Agent 提供统一入口，集成身份、角色范围与审计遥测，并按技能语义检索在运行时发现服务。 / A12 观测与追踪｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`annotated-doc`、`annotated-types`、`anthropic`、`anyio`、`boto3`、`botocore`、`certifi`、`charset-normalizer`、`click`、`colorama`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 auth-server、currenttime-server、grafana、grafana-data、mongodb-config）；镜像含 CUDA 运行时；README 佐证：docker compose --profile full up -d ｜ **Docker Compose** — Full local stack in under 5 minutes；README 佐证：docker compose --profile full up -d ｜ **Docker Compose** — Full local stack in under 5 minutes（✅README + ✅实测（Dockerfile） + ✅实测（仓库 compose 文件））

### 25. AP2

- **仓库**：https://github.com/google-agentic-commerce/AP2 ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 3.3k
- **最近更新**：2026-06-17（185 天前，停更风险）
- **状态**：停更185天
- **能力点**：B12 ｜ **归属**：B · 工具接入能力
- **项目详情**：Building a Secure and Interoperable Future for AI-Driven Payments.
- **核心能力特点**：能力拆解：B12 托管工具集成平台（SaaS 工具即插即用）：代理支付协议示例仓库：包含协议规范与 Python 版 SDK，并提供按场景组织的多语言参考实现，演示购物代理完成银行卡支付的完整流程。｜吸收路径：🅲
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 26. mcphub

- **仓库**：https://github.com/samanhappy/mcphub ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 2.8k
- **最近更新**：2026-11-28（21 天前，活跃）
- **状态**：活跃
- **能力点**：B2 ｜ **归属**：B · 工具接入能力
- **项目详情**：Self-hosted MCP gateway and control plane for connecting, controlling, and operating MCP servers.
- **核心能力特点**：能力拆解：B2 MCP 网关与治理：自托管 MCP 网关与控制平面（连接、管控、运维 MCP 服务）｜吸收路径：🅱
- **开发环境**：Node.js + npm/pnpm（npm 包 @samanhappy/mcphub） ｜ **版本要求**：Node.js >=22.0.0（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：Linux、Windows、容器化、Kubernetes（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`@apidevtools/swagger-parser@^12.1.0`、`@google/genai@^1.44.0`、`@huggingface/tokenizers@^0.2.0`、`@jitl/quickjs-ng-wasmfile-release-sync@^0.32.0`、`@modelcontextprotocol/client@2.1.0`、`@modelcontextprotocol/node@^2.1.0`、`@modelcontextprotocol/server@^2.1.0`、`@modelcontextprotocol/server-legacy@^2.1.0`、`@node-oauth/oauth2-server@^5.2.1`、`@simplewebauthn/server@^14.0.3`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 depends_on、healthcheck、hub-a、hub-b、mcphub）；README 佐证：**Node.js** >=22.0.0 and **pnpm** 10.12.4 — only needed to run from source or develop locally (see Local Development（#local-development）) ｜ docker run -p 3000:3000 -v ./data:/app/data samanhappy/mcphub；README 佐证：**Node.js** >=22.0.0 and **pnpm** 10.12.4 — only needed to run from source or develop locally (see Local Development（#local-development）) ｜ docker run -p 3000:3000 -v ./data:/app/data samanhappy/mcphub（✅README + ✅实测（仓库 compose 文件））

### 27. ai

- **仓库**：https://github.com/stripe/ai ｜ **许可**：MIT ｜ **星标**：⭐ 2.1k
- **最近更新**：2026-12-16（3 天前，活跃）
- **状态**：活跃
- **能力点**：B12 F12 ｜ **归属**：B · 工具接入能力
- **项目详情**：One-stop shop for building AI-powered products and businesses with Stripe.
- **核心能力特点**：能力拆解：B12 托管工具集成平台（SaaS 工具即插即用）：支付平台代理集成包：提供官方技能与插件、托管 MCP 服务与构建基准，多处旧版包已弃用，建议改用托管服务或插件方式接入。 / F12 技能包/插件生态｜吸收路径：🅰
- **开发环境**：Node.js + npm / pnpm ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：命令行工具（✅实测（GitHub topics））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 28. pay

- **仓库**：https://github.com/solana-foundation/pay ｜ **许可**：MIT ｜ **星标**：⭐ 1.8k
- **最近更新**：2026-11-09（40 天前）
- **状态**：活跃
- **能力点**：B12 ｜ **归属**：B · 工具接入能力
- **项目详情**：CLI for Agentic payments (x402, MPP, AP2).
- **核心能力特点**：能力拆解：B12 托管工具集成平台：Agent 支付命令行工具（x402 / MPP / AP2）｜吸收路径：🅱
- **开发环境**：cargo（Rust 工具链） ｜ **版本要求**：Node.js 20（✅实测（GitHub Actions 工作流版本矩阵））
- **运行环境 · 系统平台**：Linux、Windows、macOS（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 rust:bookworm）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：pay setup    # Touch ID on macOS, Windows Hello on Windows, GNOME Keyring on Linux, or choose 1Password ｜ brew install pay；README 佐证：pay setup    # Touch ID on macOS, Windows Hello on Windows, GNOME Keyring on Linux, or choose 1Password ｜ brew install pay（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 29. docker/mcp-gateway

- **仓库**：https://github.com/docker/mcp-gateway ｜ **许可**：MIT ｜ **星标**：⭐ 1.6k
- **最近更新**：2026-11-19（30 天前，活跃）
- **状态**：活跃
- **能力点**：B2 ｜ **归属**：B · 工具接入能力
- **项目详情**：docker mcp CLI plugin / MCP Gateway
- **核心能力特点**：能力拆解：B2 MCP 网关与治理：docker mcp CLI 插件 / 统一 MCP 网关｜吸收路径：🅱
- **开发环境**：go modules ｜ **版本要求**：Go ≥1.26.10（✅实测（go.mod））
- **运行环境 · 系统平台**：Linux、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`github.com/Microsoft/go-winio`、`github.com/PaesslerAG/jsonpath`、`github.com/containerd/errdefs`、`github.com/distribution/reference`、`github.com/docker/cli`（✅实测（go.mod require））
- **运行环境 · 部署要求**：Docker Compose 编排（含 client、gateway、interceptor、mcp-duckduckgo、mcp-fetch）；README 佐证：**Handling authentication and security** Keep secrets out of environment variables using Docker Desktop's secrets management. ｜ 🔐 **Secrets Management**: Secure handling of API keys and credentials via Docker Desktop.；Go module v0.44.3（go install）；需配置 API Key/环境变量；README 佐证：**Handling authentication and security** Keep secrets out of environment variables using Docker Desktop's secrets management. ｜ 🔐 **Secrets Management**: Secure handling of API keys and credentials via Docker Desktop.（✅README + ✅实测（Go proxy） + ✅实测（仓库 compose 文件） + 📘文档）

### 30. agentkit

- **仓库**：https://github.com/coinbase/agentkit ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 1.4k
- **最近更新**：2026-12-07（12 天前，活跃）
- **状态**：活跃
- **能力点**：B12 ｜ **归属**：B · 工具接入能力
- **项目详情**：Every AI Agent deserves a wallet.
- **核心能力特点**：能力拆解：B12 托管工具集成平台（SaaS 工具即插即用）：链上钱包工具包：为代理接入加密钱包与链上动作提供方，且不绑定具体框架与钱包；README 明确其不内置转账人工审批、消费上限与地址白名单。｜吸收路径：🅰
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 31. bytechef

- **仓库**：https://github.com/bytechefhq/bytechef ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 1.1k
- **最近更新**：2026-11-28（21 天前，活跃）
- **状态**：活跃
- **能力点**：B12 ｜ **归属**：B · 工具接入能力
- **项目详情**：Open-source AI agents and workflow automation. Self-host or embed in your SaaS. Apache 2.0 alternative to n8n and Zapier.
- **核心能力特点**：能力拆解：B12 托管工具集成平台：开源 AI Agent 与工作流自动化（可自托管）｜吸收路径：🅱
- **开发环境**：Maven / Gradle（JDK） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux、Windows、容器化、Kubernetes（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`org.junit.jupiter:junit-jupiter`、`org.jspecify:jspecify`、`org.springframework.boot:spring-boot-starter-test`、`com.diffplug.spotless:spotless-plugin-gradle:${libs.plugins.spotless.get().version}`、`com.github.spotbugs.snom:spotbugs-gradle-plugin:${libs.plugins.spotbugs.get().version}`、`com.gorylenko.gradle-git-properties:gradle-git-properties:${libs.plugins.gradle.git.properties.get().version}`、`org.springframework.boot:spring-boot-gradle-plugin:${libs.versions.spring.boot.get()}`、`com.fasterxml.jackson.module:jackson-module-kotlin:${libs.versions.jackson.get()}`、PostgreSQL、pgvector（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 ${BASE_IMAGE}）；README 佐证：Autonomy and precision in one platform. Self-host it, or embed it in your SaaS. ｜ docker run --name bytechef -it -p 8080:8080 \；README 佐证：Autonomy and precision in one platform. Self-host it, or embed it in your SaaS. ｜ docker run --name bytechef -it -p 8080:8080 \（✅README + ✅实测（仓库 Dockerfile））

### 32. mcp-gateway-registry

- **仓库**：https://github.com/agentic-community/mcp-gateway-registry ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 1.1k
- **最近更新**：2026-11-24（25 天前，活跃）
- **状态**：活跃
- **能力点**：B2 ｜ **归属**：B · 工具接入能力
- **项目详情**：Enterprise-ready MCP Gateway & Registry that centralizes AI development tools with secure OAuth authentication, dynamic tool discovery, and unified access for both autonomous AI agents and AI coding a
- **核心能力特点**：能力拆解：B2 MCP 网关与治理：企业级 MCP 网关 + 注册表（统一鉴权、审计与路由）｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.14（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、服务端、MCP 服务端、macOS（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`certifi>`、`fastapi>`、`uvicorn[standard]>`、`strands-agents[a2a]>`、`pydantic>`、`python-dotenv>`、`aiohttp>`、`pyjwt[crypto]>`、`bedrock-agentcore-starter-toolkit>`（✅实测（仓库 pyproject.toml））
- **运行环境 · 部署要求**：Docker Compose 编排（含 default、flight-booking-agent、flight_booking_data、travel-assistant-agent、travel_assistant_data）；README 佐证：open http://localhost        # macOS  (Linux: xdg-open http://localhost) ｜ **Just want to try it on macOS?**: use the macOS setup skill（.claude/skills/macos-setup/SKILL.md） to get it running on your MacBook end to end.；README 佐证：open http://localhost        # macOS  (Linux: xdg-open http://localhost) ｜ **Just want to try it on macOS?**: use the macOS setup skill（.claude/skills/macos-setup/SKILL.md） to get it running on your MacBook end to end.（✅README + ✅实测（仓库 compose 文件））

### 33. mcp-gateway

- **仓库**：https://github.com/microsoft/mcp-gateway ｜ **许可**：MIT ｜ **星标**：⭐ 926（较 11-20 +4）
- **最近更新**：2026-11-21（28 天前，活跃）
- **状态**：活跃
- **能力点**：B2 ｜ **归属**：B · 工具接入能力
- **项目详情**：MCP Gateway is a reverse proxy and management layer for MCP servers, enabling scalable, session-aware stateful routing and lifecycle management of MCP servers in Kubernetes environments.
- **核心能力特点**：能力拆解：B2｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、ARM、容器化(Docker)、Kubernetes、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`beautifulsoup4`、`mcp`、`requests`、Redis（✅实测（PyPI requires_dist） + 📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 python:3.12-slim）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：subgraph Cluster["Kubernetes Cluster"] ｜ Stateless reverse proxy without MCP transport-session storage. Resource metadata remains in Redis (local Kubernetes) or Cosmos DB (cloud).；PyPI 官方包 mcp-gateway 1.2.1（pip/uv 安装）；README 佐证：subgraph Cluster["Kubernetes Cluster"] ｜ Stateless reverse proxy without MCP transport-session storage. Resource metadata remains in Redis (local Kubernetes) or Cosmos DB (cloud).（✅README + ✅实测（Dockerfile） + ✅实测（PyPI） + ✅实测（仓库 Dockerfile））

### 34. anythingmcp

- **仓库**：https://github.com/HelpCode-ai/anythingmcp ｜ **许可**：AGPL-3.0 ｜ **星标**：⭐ 849
- **最近更新**：2026-11-28（21 天前，活跃）
- **状态**：活跃
- **能力点**：B2 ｜ **归属**：B · 工具接入能力
- **项目详情**：Enterprise Agent Harness & MCP Gateway: connect APIs, databases, file servers and 600+ connectors (SAP, Odoo, Etsy…) to Claude, ChatGPT, Microsoft Copilot and your agents. Memory, skills, knowledge gr
- **核心能力特点**：能力拆解：B2 MCP 网关与治理：企业 Agent Harness 与 MCP 网关（接 API/数据库/文件服务）｜吸收路径：🅱
- **开发环境**：Node.js + npm/pnpm（npm 包 anythingmcp） ｜ **版本要求**：Node.js >=22.15（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：Linux、macOS、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`annotated-doc`、`annotated-types`、`anyio`、`beautifulsoup4`、`cffi`、`charset-normalizer`、`click`、`colorclass`、`compressed-rtf`、`cryptography`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 app、backend-blue、backend-green、caddy、caddy_config）；README 佐证：On top of the gateway it keeps your company brain: a knowledge graph of how your systems connect, AI skills and company memory, shared by every AI client and limited by each user's role.<br/> ｜ 959 ready connectors with 12,000+ tools, among them SAP, Odoo, weclapp and Amazon Seller; 52 need no API key.；需配置 API Key/环境变量；README 佐证：On top of the gateway it keeps your company brain: a knowledge graph of how your systems connect, AI skills and company memory, shared by every AI client and limited by each user's role.<br/> ｜ 959 ready connectors with 12,000+ tools, among them SAP, Odoo, weclapp and Amazon Seller; 52 need no API key.（✅README + ✅实测（仓库 compose 文件） + 📘文档）

### 35. mcp-proxy

- **仓库**：https://github.com/tbxark/mcp-proxy ｜ **许可**：MIT ｜ **星标**：⭐ 747
- **最近更新**：2026-11-23（26 天前，活跃）
- **状态**：活跃
- **能力点**：B2 ｜ **归属**：B · 工具接入能力
- **项目详情**：An MCP proxy server that aggregates and serves multiple MCP resource servers through a single HTTP server.
- **核心能力特点**：能力拆解：B2 MCP 网关与治理：MCP 代理（聚合多服务端、Streamable HTTP / SSE）｜吸收路径：🅱
- **开发环境**：go modules ｜ **版本要求**：Go ≥1.26.8（✅实测（仓库 go.mod））
- **运行环境 · 系统平台**：Linux、命令行工具、服务端、MCP 服务端、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`github.com/go-sphere/confstore`、`github.com/mark3labs/mcp-go`、`github.com/tbxark/optional-go`、`golang.org/x/sync`、`github.com/google/jsonschema-go`、`github.com/google/uuid`、`github.com/santhosh-tekuri/jsonschema/v6`、`github.com/spf13/cast`、`github.com/yosida95/uritemplate/v3`、`golang.org/x/text`、`github.com/go-sphere/confstore`、`github.com/mark3labs/mcp-go`（✅实测（go.mod require） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 app）；README 佐证：docker run -d -p 9090:9090 -v /path/to/config.json:/config/config.json ghcr.io/tbxark/mcp-proxy:latest ｜ docker run -d -p 9090:9090 ghcr.io/tbxark/mcp-proxy:latest --config https://example.com/config.json；Go module v1.6.0（go install）；README 佐证：docker run -d -p 9090:9090 -v /path/to/config.json:/config/config.json ghcr.io/tbxark/mcp-proxy:latest ｜ docker run -d -p 9090:9090 ghcr.io/tbxark/mcp-proxy:latest --config https://example.com/config.json（✅README + ✅实测（Go proxy） + ✅实测（仓库 compose 文件））

### 36. geiger

- **仓库**：https://github.com/atomburstofficial/geiger ｜ **许可**：MIT ｜ **星标**：⭐ 174
- **最近更新**：2026-09-21（89 天前）
- **状态**：活跃
- **能力点**：B2 I2 ｜ **归属**：B · 工具接入能力
- **项目详情**：A Geiger counter for AI agents — one read-only command that inventories every agent, MCP server, plugin, and AI extension on a machine
- **核心能力特点**：能力拆解：B2 MCP 网关与治理：一条只读命令盘点本机全部 Agent / MCP / 技能资产（/I2 LLM 漏洞扫描）｜吸收路径：🅱
- **开发环境**：Node.js + npm/pnpm（npm 包 geiger-scan） ｜ **版本要求**：Node.js >=18（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：Linux、Windows、macOS（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：credential: "API_KEY" — opaque value under a credential-named key · ~/.claude.json ｜ **Claude Code** | global + per-project MCP servers, hooks, plugins, skills, subagents, apiKeyHelper |；需配置 API Key/环境变量；README 佐证：credential: "API_KEY" — opaque value under a credential-named key · ~/.claude.json ｜ **Claude Code** | global + per-project MCP servers, hooks, plugins, skills, subagents, apiKeyHelper |（✅README + 📘文档）

### 37. mcp-gateway (Kuadrant)

- **仓库**：https://github.com/Kuadrant/mcp-gateway ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 112
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：B2 ｜ **归属**：B · 工具接入能力
- **项目详情**：An envoy-based MCP Gateway that integrates with Istio and policy attachment mechanisms for authN, authZ, rate limiting and more.
- **核心能力特点**：能力拆解：B2 MCP 网关与治理：Envoy 架构的 MCP 网关（可接 Istio / 策略）｜吸收路径：🅱
- **开发环境**：go modules ｜ **版本要求**：Go ≥1.27.3（✅实测（仓库 go.mod））
- **运行环境 · 系统平台**：Linux、Kubernetes（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`github.com/Masterminds/semver/v3`、`github.com/alicebob/miniredis/v2`、`github.com/caitlinelfring/go-env-default`、`github.com/envoyproxy/go-control-plane/envoy`、`github.com/fsnotify/fsnotify`、`github.com/go-logr/logr`、`github.com/golang-jwt/jwt/v5`、`github.com/golang/protobuf`、`github.com/google/uuid`、`github.com/modelcontextprotocol/go-sdk`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 ${KIND_NODE_IMAGE}、golang:1.24-alpine）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：If you already have a Kubernetes cluster with Gateway API（https://gateway-api.sigs.k8s.io/guides/） installed, install just the MCP Gateway components: ｜ kubectl apply -f https://github.com/kubernetes-sigs/gateway-api/releases/download/v1.4.1/standard-install.yaml；README 佐证：If you already have a Kubernetes cluster with Gateway API（https://gateway-api.sigs.k8s.io/guides/） installed, install just the MCP Gateway components: ｜ kubectl apply -f https://github.com/kubernetes-sigs/gateway-api/releases/download/v1.4.1/standard-install.yaml（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 38. deploystack

- **仓库**：https://github.com/deploystackio/deploystack ｜ **许可**：AGPL-3.0 ｜ **星标**：⭐ 64
- **最近更新**：2026-07-13（159 天前）
- **状态**：活跃
- **能力点**：B12 ｜ **归属**：B · 工具接入能力
- **项目详情**：Open source MCP hosting - deploy MCP servers to HTTP endpoints for n8n, Dify, Voiceflow, and any MCP client.
- **核心能力特点**：能力拆解：B12 托管工具集成平台：开源 MCP 托管（把 MCP 服务器一键部署成 HTTP 端点）｜吸收路径：🅱
- **开发环境**：Node.js + npm/pnpm（npm 包 deploystack） ｜ **版本要求**：Node.js >=24.0.0 <25.0.0（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：Linux、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`@octokit/auth-app@^8.2.0`、`markdownlint-cli2`、`webpack`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 backend、deploystack-network、deploystack_backend_persistent、deploystack_postgres_data、frontend）；README 佐证：DeployStack - Open Source MCP Hosting Platform ｜ Most MCP servers are **stdio-only**. But workflow automation platforms need **HTTP endpoints**.；需配置 API Key/环境变量；README 佐证：DeployStack - Open Source MCP Hosting Platform ｜ Most MCP servers are **stdio-only**. But workflow automation platforms need **HTTP endpoints**.（✅README + ✅实测（仓库 compose 文件） + 📘文档）

### 39. toolhive-registry-server

- **仓库**：https://github.com/stacklok/toolhive-registry-server ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 32
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：B2 ｜ **归属**：B · 工具接入能力
- **项目详情**：Discover, govern and control access to MCP servers and agent skills across your organization
- **核心能力特点**：能力拆解：B2 MCP 网关与治理：跨组织发现、治理与管控 MCP 服务与 Agent 技能访问｜吸收路径：🅳读源码
- **开发环境**：go modules ｜ **版本要求**：Go ≥1.27.0（✅实测（仓库 go.mod））
- **运行环境 · 系统平台**：Linux（✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：`github.com/Masterminds/semver/v3`、`github.com/aws/smithy-go`、`github.com/fergusstrange/embedded-postgres/v2`、`github.com/go-chi/chi/v5`、`github.com/go-git/go-billy/v5`、`github.com/go-git/go-git/v5`、`github.com/go-logr/logr`、`github.com/gobwas/glob`、`github.com/golang-jwt/jwt/v5`、`github.com/golang-migrate/migrate/v4`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 postgres、postgres_data、registry-api、registry-network、registry_data）（✅实测（仓库 compose 文件））

### 40. unified-gateway-mcp

- **仓库**：https://github.com/mcp360/unified-gateway-mcp ｜ **许可**：未检出 ｜ **星标**：⭐ 23
- **最近更新**：2026-06-17（185 天前，停更风险）
- **状态**：停更185天
- **能力点**：B2 F12 ｜ **归属**：B · 工具接入能力
- **项目详情**：Unified MCP Gateway Platform, Marketplace & Custom MCPs
- **核心能力特点**：能力拆解：B2 MCP 网关与治理：统一 MCP 网关平台（内置市场与自定义 MCP）/ F12 技能包/插件生态｜吸收路径：🅳读源码
- **开发环境**：Node.js + npm/pnpm（npm 包 @mcp360ai/unified-gateway） ｜ **版本要求**：Node.js >=18.0.0（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：Windows、macOS、Linux（📘文档）
- **运行环境 · 依赖项**：`@modelcontextprotocol/sdk@^1.0.4`、`zod@^3.23.8`、`zod-to-json-schema@^3.23.5`、`@types/node`、`tsx`、`typescript`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：<sub>API key authentication with secure token handling</sub> ｜ Step 1: Get Your API Key；需配置 API Key/环境变量；README 佐证：<sub>API key authentication with secure token handling</sub> ｜ Step 1: Get Your API Key（✅README + 📘文档）

### 41. agent-discover

- **仓库**：https://github.com/keshrath/agent-discover ｜ **许可**：MIT ｜ **星标**：⭐ 8
- **最近更新**：2026-11-28（21 天前，活跃）
- **状态**：活跃
- **能力点**：B2 ｜ **归属**：B · 工具接入能力
- **项目详情**：MCP server registry and marketplace — discover, install, activate, and manage MCP tools on demand
- **核心能力特点**：能力拆解：B2 MCP 网关与治理：MCP 注册表与市场（发现、安装、激活与管理一步到位）｜吸收路径：🅳读源码
- **开发环境**：Node.js + npm/pnpm（npm 包 agent-discover） ｜ **版本要求**：Node.js >=22（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`@modelcontextprotocol/client@^2.2.0`、`@modelcontextprotocol/core@^2.2.0`、`@modelcontextprotocol/node@^2.1.0`、`@modelcontextprotocol/server@^2.2.0`、`better-sqlite3@12.8.0`、`zod@^4.6.5`、`@eslint/js`、`@modelcontextprotocol/ext-apps`、`@opentelemetry/sdk-metrics`、`@opentelemetry/sdk-trace-base`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：npm install ｜ The e5 row needs npm install @huggingface/transformers by hand (about 130 MB model, about 3 minutes to index 1674 tools on one thread) and is not run in CI.；README 佐证：The e5 row needs npm install @huggingface/transformers by hand (about 130 MB model, about 3 minutes to index 1674 tools on one thread) and is not run in CI. ｜ Environment variables（✅README）

### 42. daytona/integrations

- **仓库**：https://github.com/daytona/integrations ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 7
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：B12 ｜ **归属**：B · 工具接入能力
- **项目详情**：Integrations, plugins, and tools for connecting Daytona to your favorite tools, agents, and platforms.
- **核心能力特点**：能力拆解：B12 托管工具集成平台：Daytona 的集成、插件与工具包（把 Agent 接进云端开发环境）｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：`dify_plugin`、`daytona`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 node:22-alpine）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）（✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

<a id="grp-ui"></a>
## 浏览器与桌面操作（41 项）

> 让 Agent 去「看屏幕并操作」的一类：浏览器自动化、桌面 GUI 操作与可访问性驱动的操作。对应《能力索引》**能力编号 B3 浏览器自动化、B4 桌面 GUI 操作**。**选型要点**：浏览器场景先看 Playwright MCP / browser-use / stagehand；桌面与 GUI 理解看 UI-TARS-desktop / cua / Agent-S / Skyvern。

### 1. browser-use

- **仓库**：https://github.com/browser-use/browser-use ｜ **许可**：MIT ｜ **星标**：⭐ 122.0k（较 11-20 +643）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：B3 ｜ **归属**：B · 工具接入能力
- **项目详情**：Open-source Python library for AI browser agents, plus Browser Use Cloud: stealth browsers and a hosted agent API.
- **核心能力特点**：能力拆解：B3 DOM+视觉双通道｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 hatchling ｜ **版本要求**：>=3.11,<4.0；依赖约束 browser-use==1.0.9（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、浏览器/Web、Windows、macOS（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`authors`、`classifiers`、`browser-harness`、`pydantic`、`browser-harness`、`genai-prices`、`google-genai`、`idna`、`mcp`、`pillow`、`pydantic`、`pydantic-ai-slim`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 python:3.12-slim@sha256:5e2bdb1b0d542d5039cffb8181c65930093949194a65c365dfb1b0fe13a4fa5b）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：Python 3.11 or newer. Get an API key at Browser Use Cloud（https://cloud.browser-use.com/new-api-key?utm_source=github&utm_medium=readme-quickstart-api-key）, then install with uv, or pip in a venv: ｜ uv init --python 3.12 my-agent && cd my-agent；PyPI 官方包 browser-use 1.0.8（pip/uv 安装）；浏览器端使用；README 佐证：Python 3.11 or newer. Get an API key at Browser Use Cloud（https://cloud.browser-use.com/new-api-key?utm_source=github&utm_medium=readme-quickstart-api-key）, then install with uv, or pip in a venv: ｜ uv init --python 3.12 my-agent && cd my-agent（✅README + ✅实测（Dockerfile） + ✅实测（PyPI） + ✅实测（仓库 Dockerfile） + 📘文档）

### 2. chrome-devtools-mcp

- **仓库**：https://github.com/ChromeDevTools/chrome-devtools-mcp ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 59.3k（较 11-20 +1132）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：B3 ｜ **归属**：B · 工具接入能力
- **项目详情**：Chrome DevTools for coding agents
- **核心能力特点**：能力拆解：B3 调试/性能｜吸收路径：🅲
- **开发环境**：Node.js + npm/pnpm（npm 包 chrome-devtools-mcp） ｜ **版本要求**：Node.js ^20.19.0 || ^22.12.0 || >=23（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：Linux、服务端、MCP 服务端（✅实测（CI 矩阵） + ✅实测（GitHub topics））
- **运行环境 · 依赖项**：`@blackwell-systems/gcf`、`@google/genai`、`@modelcontextprotocol/client`、`@modelcontextprotocol/core`、`@modelcontextprotocol/server`、`@stylistic/eslint-plugin`、`@toon-format/toon`、`@types/node`、`@types/semver`、`@types/sinon`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：You can disable these update checks by setting the CHROME_DEVTOOLS_MCP_NO_UPDATE_CHECKS environment variable. ｜ npm i chrome-devtools-mcp@latest -g；npm 包 chrome-devtools-mcp 1.14.0；README 佐证：You can disable these update checks by setting the CHROME_DEVTOOLS_MCP_NO_UPDATE_CHECKS environment variable. ｜ npm i chrome-devtools-mcp@latest -g（✅README + ✅实测（npm））

### 3. agent-browser

- **仓库**：https://github.com/vercel-labs/agent-browser ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 56.2k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：B1 B3 ｜ **归属**：B · 工具接入能力
- **项目详情**：Browser automation CLI for AI agents
- **核心能力特点**：能力拆解：B3 浏览器自动化：Rust 实现的浏览器自动化 CLI：snapshot 把页面输出为带元素 ref 的精简可访问性树，Agent 按 ref 操作后再读页面核对结果；命令交给后台守护进程，经 Chrome DevTools Protocol 控制浏览器，每个会话独占守护进程与浏览器，另可经 stdio 启动 MCP 服务端。 / B1 MCP 服务端开发｜吸收路径：🅰
- **开发环境**：cargo（Rust 工具链） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux、Windows、macOS、浏览器/Web（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：npm install -g agent-browser ｜ **Homebrew:** brew install agent-browser, then agent-browser install.；README 佐证：npm install -g agent-browser ｜ **Homebrew:** brew install agent-browser, then agent-browser install.（✅README）

### 4. browser

- **仓库**：https://github.com/lightpanda-io/browser ｜ **许可**：AGPL-3.0 ｜ **星标**：⭐ 43.1k
- **最近更新**：2026-12-13（6 天前，活跃）
- **状态**：活跃
- **能力点**：B1 B3 B6 ｜ **归属**：B · 工具接入能力
- **项目详情**：Lightpanda: the headless browser designed for AI and automation
- **核心能力特点**：能力拆解：B3 浏览器自动化：Zig 从零编写的无头浏览器，面向 AI Agent 与自动化：fetch 命令可直接导出 HTML、Markdown、PNG、PDF 等内容，serve 命令启动 CDP 服务供 Puppeteer、Playwright 等客户端连接，并提供 MCP 接口，以二进制或 Docker 分发。 / B6 网页抓取→LLM 数据 / B1 MCP 服务端开发｜吸收路径：🅱
- **开发环境**：（仓库无语言元数据，以官方仓库声明为准） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux、macOS、Windows、浏览器/Web、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 debian:stable-slim）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：Memory (peak, 100 pages) | 123MB | 2GB | ~16x less | ｜ brew install lightpanda-io/browser/lightpanda；README 佐证：Memory (peak, 100 pages) | 123MB | 2GB | ~16x less | ｜ brew install lightpanda-io/browser/lightpanda（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 5. Obscura

- **仓库**：https://github.com/h4ckf0r0day/obscura ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 40.8k
- **最近更新**：2026-12-10（9 天前，活跃）
- **状态**：活跃
- **能力点**：B3 B6 ｜ **归属**：B · 工具接入能力
- **项目详情**：The headless browser for AI agents and web scraping
- **核心能力特点**：能力拆解：B3 浏览器自动化：obscura：Rust 编写的无头浏览器引擎，内置 V8 执行 JavaScript，不依赖 Chromium 进程即可原生渲染，暴露 CDP 端点供 Puppeteer、Playwright 直接连接；可截图、录屏、导出 PDF，提供抓取与并行 scrape 命令，另有 stealth 传输构建用于规避反爬检测。 / B6 网页抓取→LLM 数据｜吸收路径：🅰
- **开发环境**：cargo（Rust 工具链） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux、Windows、macOS（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`obscura-dom`、`obscura-ssrf`、`obscura-net`、`obscura-browser`、`obscura-cdp`、`obscura-js`、`obscura-mcp`、`obscura-render`、`html5ever`、`markup5ever`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 gcr.io/distroless/cc-debian12:nonroot、rust:1-slim-bookworm）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：Linux x86_64 ｜ curl -LO https://github.com/h4ckf0r0day/obscura/releases/latest/download/obscura-x86_64-linux.tar.gz；README 佐证：curl -LO https://github.com/h4ckf0r0day/obscura/releases/latest/download/obscura-x86_64-linux.tar.gz ｜ tar xzf obscura-x86_64-linux.tar.gz（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 6. playwright-mcp

- **仓库**：https://github.com/microsoft/playwright-mcp ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 40.1k（较 11-20 +238）
- **最近更新**：2026-11-18（31 天前）
- **状态**：活跃
- **能力点**：B3 ｜ **归属**：B · 工具接入能力
- **项目详情**：Playwright MCP server
- **核心能力特点**：能力拆解：B3 可访问性树驱动｜吸收路径：🅲
- **开发环境**：Node.js + npm/pnpm（npm 包 @playwright/mcp） ｜ **版本要求**：Node.js >=20（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：Linux、浏览器/Web、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`playwright@1.66.0-alpha-2026-11-18`、`playwright-core@1.66.0-alpha-2026-11-18`、`@modelcontextprotocol/sdk`、`@playwright/test`、`@types/node`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 ${ACR_CACHE_PREFIX}ubuntu:noble）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：Node.js 20 or newer ｜ --isolated | keep the browser profile in memory, do not save it to disk.<br>*env* PLAYWRIGHT_MCP_ISOLATED |；README 佐证：Node.js 20 or newer ｜ --isolated | keep the browser profile in memory, do not save it to disk.<br>*env* PLAYWRIGHT_MCP_ISOLATED |（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 7. UI-TARS-desktop

- **仓库**：https://github.com/bytedance/UI-TARS-desktop ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 39.6k（较 11-20 -14）
- **最近更新**：2026-10-09（71 天前）
- **状态**：已归档
- **能力点**：B4 C9 ｜ **归属**：B · 工具接入能力
- **项目详情**：The Open-Source Multimodal AI Agent Stack: Connecting Cutting-Edge AI Models and Agent Infra
- **核心能力特点**：能力拆解：B4视觉GUI/C9｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：Node.js ≥18（参考下限）；依赖约束 Node.js>=22（✅README（依赖版本约束））
- **运行环境 · 系统平台**：macOS、Linux、Windows、服务端、MCP 服务端、浏览器/Web（✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：**\[2025-02-20\]** - 📦 Introduced UI TARS SDK（./docs/sdk.md）, is a powerful cross-platform toolkit for building GUI automation agents. ｜ Install globally, required Node.js >= 22；浏览器端使用；需配置 API Key/环境变量；README 佐证：**\[2025-02-20\]** - 📦 Introduced UI TARS SDK（./docs/sdk.md）, is a powerful cross-platform toolkit for building GUI automation agents. ｜ Install globally, required Node.js >= 22（✅README + 📘文档）

### 8. OpenCLI

- **仓库**：https://github.com/jackwener/OpenCLI ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 33.3k
- **最近更新**：2026-12-09（10 天前，活跃）
- **状态**：活跃
- **能力点**：B3 B6 F12 ｜ **归属**：B · 工具接入能力
- **项目详情**：Make Any Website your CLI & automate your logged-in Chrome for AI agents (Claude Code, Cursor, MCP). 170+ built-in site adapters + general browser primitives.
- **核心能力特点**：能力拆解：B3 浏览器自动化：opencli：把任意网站变成命令行的浏览器自动化工具，通过浏览器桥接扩展加本地守护进程驱动用户已登录的 Chrome，零 Cookie 导出、不消耗模型 Token；内置 170 多个站点适配器（B 站、知乎、小红书、Reddit、X 等），命令默认返回 JSON，并附带给编码 Agent 用的浏览器操作与适配器编写技能。 / B6 网页抓取→LLM 数据 / F12 技能包…｜吸收路径：🅰
- **开发环境**：Node.js + npm / pnpm ｜ **版本要求**：Node.js ≥18（参考下限）；依赖约束 Node.js>=20.18.1（✅README（依赖版本约束））
- **运行环境 · 系统平台**：macOS、Linux、Windows、命令行工具、浏览器/Web（✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：Option A — OpenCLIApp (open source in app/（./app）, recommended for macOS / Windows):** ｜ OpenCLI requires **Node.js >= 20.18.1** when installed through npm.；README 佐证：Option A — OpenCLIApp (open source in app/（./app）, recommended for macOS / Windows):** ｜ OpenCLI requires **Node.js >= 20.18.1** when installed through npm.（✅README）

### 9. trycua/cua

- **仓库**：https://github.com/trycua/cua ｜ **许可**：MIT ｜ **星标**：⭐ 32.9k（较 11-20 +251）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：B4 ｜ **归属**：B · 工具接入能力
- **项目详情**：Scale computer-use 2.0 with open-source drivers, cross-OS sandboxes, and benchmarks for training, evaluation, and data generation.
- **核心能力特点**：能力拆解：B4沙箱化 computer use｜吸收路径：🅳/🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：<3.14,>=3.12（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：macOS、Linux、Windows、Apple 生态、桌面端、CUDA/ROCm、容器化（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`authors`、`license`、`openai`、`anthropic`、`prettier`、`cua-cli`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：Install on macOS 26 or later** ｜ macOS / Linux**；PyPI 官方包 cua 0.31.0（pip/uv 安装）；需配置 API Key/环境变量；README 佐证：Install on macOS 26 or later** ｜ macOS / Linux**（✅README + ✅实测（PyPI） + 📘文档）

### 10. Page Agent

- **仓库**：https://github.com/alibaba/page-agent ｜ **许可**：MIT ｜ **星标**：⭐ 29.8k
- **最近更新**：2026-12-10（9 天前，活跃）
- **状态**：活跃
- **能力点**：B3 ｜ **归属**：B · 工具接入能力
- **项目详情**：JavaScript in-page GUI agent. Control web interfaces with natural language.
- **核心能力特点**：能力拆解：B3 浏览器自动化：page-agent：阿里开源的网页内 GUI Agent，在页面里引一段 JavaScript 就能让当前网页自带自然语言操控能力，不需要浏览器扩展、Python 或无头浏览器；不截图、不用多模态模型，基于文本化 DOM 解析定位与操作元素，可自带任意大模型；典型用法是给 SaaS 后台加智能副驾，可选 Chrome 扩展做跨页任务。｜吸收路径：🅰
- **开发环境**：Node.js + npm/pnpm（npm 包 root） ｜ **版本要求**：Node.js ^22.22.1 || ^24.0.0 || >=26（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：Linux、浏览器/Web（✅实测（CI 矩阵） + ✅实测（GitHub topics））
- **运行环境 · 依赖项**：`@commitlint/cli`、`@commitlint/config-conventional`、`@eslint-react/eslint-plugin`、`@eslint/js`、`@microsoft/api-extractor`、`@tailwindcss/vite`、`@trivago/prettier-plugin-sort-imports`、`@types/node`、`@vitejs/plugin-react`、`chalk`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：NPM Installation ｜ npm install page-agent；需配置 API Key/环境变量；README 佐证：NPM Installation ｜ npm install page-agent（✅README + 📘文档）

### 11. ego lite

- **仓库**：https://github.com/citrolabs/ego-lite ｜ **许可**：MIT ｜ **星标**：⭐ 27.6k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：B3 ｜ **归属**：B · 工具接入能力
- **项目详情**：The fastest browser for AI agents to run browser automation, built for sharing your logged-in browser state with your AI agents, like Codex or Claude Code, without disturbing you. Zero cost, zero config.
- **核心能力特点**：能力拆解：B3 浏览器自动化：ego lite：面向 Agent 的浏览器，人与多个 Agent 在同一浏览器里并行工作，每个 Agent 在独立的 Space 中执行任务而不抢占用户标签页；能力以 JavaScript 函数形式暴露给 Agent，用写代码代替逐步命令调用，配合浏览器引擎内定制的页面快照把网页转成结构化文本，自动给本机各 Agent 安装配套技能。｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux、Windows、macOS（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：ego lite runs on macOS and Windows, and Linux is on the roadmap（https://lite.ego.app/roadmap）.；README 佐证：ego lite runs on macOS and Windows, and Linux is on the roadmap（https://lite.ego.app/roadmap）.（✅README）

### 12. agent-desktop

- **仓库**：https://github.com/vercel-labs/agent-desktop ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 27.2k
- **最近更新**：2026-11-28（21 天前，活跃）
- **状态**：活跃
- **能力点**：B4 ｜ **归属**：B · 工具接入能力
- **项目详情**：Computer use CLI for AI agents
- **核心能力特点**：能力拆解：B4 桌面 GUI 操作：面向 AI Agent 的 computer use CLI（给 Agent 用的桌面操作层）｜吸收路径：🅱
- **开发环境**：cargo（crates.io 包 None） ｜ **版本要求**：Rust ≥1.89（MSRV）（✅实测（仓库 Cargo.toml））
- **运行环境 · 系统平台**：macOS、Linux、Windows、浏览器/Web（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`clap`、`serde`、`serde_json`、`thiserror`、`tracing`、`tracing-subscriber`、`base64`、`rustc-hash`、`libc`、`smallvec`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：Computer use for AI agents: see and operate desktop apps on macOS, Windows, and Linux through the OS accessibility tree. ｜ npm install -g agent-desktop；README 佐证：Computer use for AI agents: see and operate desktop apps on macOS, Windows, and Linux through the OS accessibility tree. ｜ npm install -g agent-desktop（✅README）

### 13. stagehand

- **仓库**：https://github.com/browserbase/stagehand ｜ **许可**：MIT ｜ **星标**：⭐ 26.1k（较 11-20 +53）
- **最近更新**：2026-11-25（24 天前，活跃）
- **状态**：活跃
- **能力点**：B3 ｜ **归属**：B · 工具接入能力
- **项目详情**：The SDK to extract data and interact with any site on the web. Get started with Claude Code, Codex, Eve, Mastra, and more.
- **核心能力特点**：能力拆解：B3 自愈原语｜吸收路径：🅰
- **开发环境**：Node.js + npm/pnpm（npm 包 stagehand-workspace） ｜ **版本要求**：Node.js >=22.18.0（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：Linux、浏览器/Web（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`@ast-grep/lang-python`、`@ast-grep/napi`、`@changesets/apply-release-plan`、`@changesets/assemble-release-plan`、`@changesets/changelog-github`、`@changesets/cli`、`@changesets/config`、`@changesets/parse`、`@changesets/read`、`@manypkg/get-packages`、`zod`、`@browserbasehq/sdk`（✅实测（npm dependencies） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 node:24.22.1-slim）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：model: { modelName: "openai/gpt-5.4-mini", apiKey: process.env.OPENAI_API_KEY }, ｜ model_api_key=os.environ["OPENAI_API_KEY"],；npm 包 @browserbasehq/stagehand 4.5.0；浏览器端使用；README 佐证：model: { modelName: "openai/gpt-5.4-mini", apiKey: process.env.OPENAI_API_KEY }, ｜ model_api_key=os.environ["OPENAI_API_KEY"],（✅README + ✅实测（Dockerfile） + ✅实测（npm） + ✅实测（仓库 Dockerfile） + 📘文档）

### 14. Moli

- **仓库**：https://github.com/lexmount/moli ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 25.1k
- **最近更新**：2026-12-13（6 天前，活跃）
- **状态**：活跃
- **能力点**：B3 B6 ｜ **归属**：B · 工具接入能力
- **项目详情**：Best headless browser for AI agents. Lite, Fast, High-Compatibility. Built in Rust
- **核心能力特点**：能力拆解：B3 浏览器自动化：moli：Rust 实现的面向 Agent 的无头浏览器，按需布局与渲染以压低资源占用，同时具备完整浏览器运行时；同一端点提供 CDP、WebDriver Classic 与 WebDriver BiDi 三种协议，Playwright 可直接接入；命令行一条指令即可抓取页面并输出 Markdown、模型友好的语义树、截图或 PDF。 / B6 网页抓取→LLM 数据｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：macOS、Linux、Windows、浏览器/Web（✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`anyrender`、`anyrender_vello_cpu`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：Moli supports Linux, macOS, and Windows. ｜ On Linux or macOS:；README 佐证：Moli supports Linux, macOS, and Windows. ｜ On Linux or macOS:（✅README）

### 15. MaaAssistantArknights

- **仓库**：https://github.com/MaaAssistantArknights/MaaAssistantArknights ｜ **许可**：AGPL-3.0 ｜ **星标**：⭐ 25.1k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：B4 ｜ **归属**：B · 工具接入能力
- **项目详情**：《明日方舟》小助手，全日常一键长草！| A one-click tool for the daily tasks of Arknights, supporting all clients.
- **核心能力特点**：能力拆解：B4 桌面 GUI 操作：MaaAssistantArknights：明日方舟游戏小助手，基于图像识别一键完成理智作战、基建换班、公开招募等日常任务；核心是截图识别加 OCR 与模板匹配的自动化流水线，依赖 OpenCV、PaddleOCR 与 onnxruntime，提供多语言接口和命令行，底层框架为 MaaFramework。｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.11（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：macOS、Linux、Windows、CUDA/ROCm（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 mcr.microsoft.com/devcontainers/base:ubuntu24.04）；README 佐证：MAA 支持命令行界面（CLI）操作，支持 Linux，macOS 和 Windows，可用于自动化脚本或在无图形界面的服务器上使用。请参阅 CLI 使用指南（https://docs.maa.plus/zh-cn/manual/cli/）；README 佐证：MAA 支持命令行界面（CLI）操作，支持 Linux，macOS 和 Windows，可用于自动化脚本或在无图形界面的服务器上使用。请参阅 CLI 使用指南（https://docs.maa.plus/zh-cn/manual/cli/）（✅README + ✅实测（仓库 Dockerfile））

### 16. Jev Ultrafast

- **仓库**：https://github.com/browser-use/jev-ultrafast ｜ **许可**：MIT ｜ **星标**：⭐ 25.0k
- **最近更新**：2026-11-30（19 天前，活跃）
- **状态**：活跃
- **能力点**：B3 ｜ **归属**：B · 工具接入能力
- **项目详情**：Fastest and cheapest web agent
- **核心能力特点**：能力拆解：B3 浏览器自动化：jev-ultrafast：Browser Use 与 TypeSafe 合作的实验性网页 Agent，已被并入 browser-use 的 ultrafast 模式，本仓库保留作原始实现；思路是把每一步观察转成带编号的元素表，动作空间限定为点击、输入等几种操作，并对目标元素做投机式预判，一次网络往返同时决定操作与目标，以降低延迟与成本。｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包），构建后端 hatchling ｜ **版本要求**：>=3.12（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：浏览器/Web（📘文档）
- **运行环境 · 依赖项**：`browser-harness`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：Python: pip install browser-use, then Agent(task, mode='ultrafast') (already the default on the bu-fast and bu-ultrafast models). Hosted: the bu-ultrafast model in Browser Use Cloud. ｜ Add TYPESAFE_API_KEY and TEXT_MODEL_API_KEY.；README 佐证：Python: pip install browser-use, then Agent(task, mode='ultrafast') (already the default on the bu-fast and bu-ultrafast models). Hosted: the bu-ultrafast model in Browser Use Cloud. ｜ Add TYPESAFE_API_KEY and TEXT_MODEL_API_KEY.（✅README）

### 17. Skyvern

- **仓库**：https://github.com/Skyvern-AI/skyvern ｜ **许可**：AGPL-3.0 ｜ **星标**：⭐ 23.6k（较 11-20 +78）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：B3 ｜ **归属**：B · 工具接入能力
- **项目详情**：Automate browser based workflows with AI
- **核心能力特点**：能力拆解：B3 视觉+工作流混合自动化｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包），构建后端 hatchling ｜ **版本要求**：>=3.11.5,<3.15；依赖约束 skyvern==1.0.31（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、Windows、浏览器/Web、容器化（✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`authors`、`python-dotenv`、`pydantic`、`pydantic-settings`、`cachetools`、`orjson`、`structlog`、`typer`、`click`、SQLite（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 postgres、skyvern、skyvern-ui）；README 佐证：### Option A: pip install (Recommended for Python-managed local setup) ｜ Python 3.11, 3.12, or 3.13（https://www.python.org/downloads/）；浏览器端使用；需配置 API Key/环境变量；README 佐证：### Option A: pip install (Recommended for Python-managed local setup) ｜ Python 3.11, 3.12, or 3.13（https://www.python.org/downloads/）（✅README + ✅实测（仓库 compose 文件） + 📘文档）

### 18. screenpipe

- **仓库**：https://github.com/screenpipe/screenpipe ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 22.8k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：A8 B4 F2 ｜ **归属**：B · 工具接入能力
- **项目详情**：YC (S26) | Screenpipe finds the work worth automating | Continuously record computer work locally, discover recurring workflows, and hand the result to any agent you already use.
- **核心能力特点**：能力拆解：B4 桌面 GUI 操作：本地桌面工作记忆层：持续录制屏幕、音频与操作轨迹，用自然语言检索历史，并把重复流程整理成可审阅、可交给外部代理执行的自动化。 / A8 长期记忆 / F2 工作流自动化引擎｜吸收路径：🅱
- **开发环境**：cargo（Rust 工具链） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 19. Browser Harness

- **仓库**：https://github.com/browser-use/browser-harness ｜ **许可**：MIT ｜ **星标**：⭐ 19.5k
- **最近更新**：2026-12-11（8 天前，活跃）
- **状态**：活跃
- **能力点**：B3 F12 ｜ **归属**：B · 工具接入能力
- **项目详情**：Let Claude Code, Codex or Cursor use your real Chrome, logged in as you. One prompt to set up. Open source, MIT.
- **核心能力特点**：能力拆解：B3 浏览器自动化：browser-harness：让 Claude Code、Codex、Cursor 等编码 Agent 通过 Chrome DevTools Protocol 接管用户正在使用且已登录的真实 Chrome；现已成为 browser-use 的内置引擎，同一命令行还提供登录与 MCP 服务； / F12 技能包/插件生态｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.11（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、浏览器/Web（✅实测（CI 矩阵） + ✅实测（GitHub topics））
- **运行环境 · 依赖项**：`license-files`、`keywords`、`classifiers`、`cdp-use`、`fetch-use`、`pillow`、`websockets`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 20. midscene

- **仓库**：https://github.com/web-infra-dev/midscene ｜ **许可**：MIT ｜ **星标**：⭐ 16.0k
- **最近更新**：2026-12-17（2 天前，活跃）
- **状态**：活跃
- **能力点**：B3 C9 M3 ｜ **归属**：B · 工具接入能力
- **项目详情**：Use the UI like a user. E2E testing in natural language.
- **核心能力特点**：能力拆解：B3 浏览器自动化：视觉驱动的界面自动化与端到端测试：按屏幕截图由模型定位并操作元素，直接断言渲染结果，覆盖网页、桌面与移动端，可嵌入 Playwright 等测试框架。 / C9 视觉理解/GUI Grounding / M3 手机 GUI Agent｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 21. BrowserOS

- **仓库**：https://github.com/browseros-ai/BrowserOS ｜ **许可**：AGPL-3.0 ｜ **星标**：⭐ 14.7k
- **最近更新**：2026-12-11（8 天前，活跃）
- **状态**：活跃
- **能力点**：B3 ｜ **归属**：B · 工具接入能力
- **项目详情**：🌐 The browser built for your agents!
- **核心能力特点**：能力拆解：B3 浏览器自动化：面向代理的浏览器：Chromium 分支可导入本机登录态，通过 MCP 接入现有编码代理，以纯文本而非截图读页以省 token，会话与历史保留在本地。｜吸收路径：🔖选型参考
- **开发环境**：cargo（Rust 工具链） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：ROS、Linux、macOS（✅实测（GitHub topics））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 22. Agent-S

- **仓库**：https://github.com/simular-ai/Agent-S ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 13.0k（较 11-20 +46）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：B4 ｜ **归属**：B · 工具接入能力
- **项目详情**：Agent S: the state-of-the-art open source computer use agents
- **核心能力特点**：能力拆解：B4 计算机操作（OSWorld 开源领先）｜吸收路径：🅳
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：>=3.9, <3.13（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、Windows、macOS（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`numpy`、`backoff`、`pandas`、`openai`、`anthropic`、`fastapi`、`uvicorn`、`paddleocr`、`paddlepaddle`、`together`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：<a href="https://github.com/simular-ai/Agent-S/releases/download/v0.3.6/Agent-S-macOS-0.3.6-arm64.dmg"> ｜ Apple Silicon · macOS 14 or later；README 佐证：<a href="https://github.com/simular-ai/Agent-S/releases/download/v0.3.6/Agent-S-macOS-0.3.6-arm64.dmg"> ｜ Apple Silicon · macOS 14 or later（✅README）

### 23. Windows-MCP

- **仓库**：https://github.com/CursorTouch/Windows-MCP ｜ **许可**：MIT ｜ **星标**：⭐ 12.8k
- **最近更新**：2026-12-10（9 天前，活跃）
- **状态**：活跃
- **能力点**：B1 B4 ｜ **归属**：B · 工具接入能力
- **项目详情**：MCP Server for Computer Use in Windows
- **核心能力特点**：能力拆解：B4 桌面 GUI 操作：面向 Windows 的计算机操作服务：以系统原生无障碍接口操控窗口与应用，不依赖视觉模型，可直接接任意支持工具协议的大模型。 / B1 MCP 服务端开发｜吸收路径：🅲
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.14（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、Windows、桌面端（✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`authors`、`license`、`keywords`、`classifiers`、`click`、`comtypes`、`dxcam`、`fastmcp`、`fuzzywuzzy`、`markdownify`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：<h1>🪟 Windows-MCP</h1> ｜ <a href="https://github.com/CursorTouch/Windows-MCP/blob/main/LICENSE.md">；README 佐证：<h1>🪟 Windows-MCP</h1> ｜ <a href="https://github.com/CursorTouch/Windows-MCP/blob/main/LICENSE.md">（✅README）

### 24. self-operating-computer

- **仓库**：https://github.com/OthersideAI/self-operating-computer ｜ **许可**：MIT ｜ **星标**：⭐ 10.3k（较 11-20 -1）
- **最近更新**：2026-10-19（61 天前）
- **状态**：活跃
- **能力点**：B4 ｜ **归属**：B · 工具接入能力
- **项目详情**：A framework to enable a multimodal model to operate a computer.
- **核心能力特点**：能力拆解：B4｜吸收路径：🅳
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.8（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Windows、macOS（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`whisper-mic`、`annotated-types`、`anyio`、`certifi`、`charset-normalizer`、`colorama`、`contourpy`、`cycler`、`distro`、`EasyProcess`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：pip install self-operating-computer ｜ Note: Ollama currently only supports MacOS and Linux. Windows now in Preview*；README 佐证：pip install self-operating-computer ｜ Note: Ollama currently only supports MacOS and Linux. Windows now in Preview*（✅README）

### 25. UFO

- **仓库**：https://github.com/microsoft/UFO ｜ **许可**：MIT ｜ **星标**：⭐ 10.3k
- **最近更新**：2026-10-30（50 天前）
- **状态**：活跃
- **能力点**：A10 B4 ｜ **归属**：B · 工具接入能力
- **项目详情**：UFO³: Weaving the Digital Agent Galaxy
- **核心能力特点**：能力拆解：B4 桌面 GUI 操作：微软 Windows 智能体框架：把任务拆成可执行有向无环图并动态改写，混合界面操作与接口调用，支持跨设备协作与统一通信协议。 / A10 多代理编排｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.9（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Windows、Android（✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：🌍 Heterogeneous platform integration ｜ 💻 Single Windows automation；README 佐证：🌍 Heterogeneous platform integration ｜ 💻 Single Windows automation（✅README）

### 26. openbrowser

- **仓库**：https://github.com/ntegrals/openbrowser ｜ **许可**：MIT ｜ **星标**：⭐ 9.6k
- **最近更新**：2026-04-02（261 天前，停更风险）
- **状态**：停更261天
- **能力点**：B3 B5 ｜ **归属**：B · 工具接入能力
- **项目详情**：Let AI agents browse the web. An autonomous toolkit for browser-based AI agents.
- **核心能力特点**：能力拆解：B3 浏览器自动化：TypeScript 自主浏览框架：用自然语言描述任务，代理在 Playwright 上点击、输入、滚动并抽取数据，附带限资源沙箱、成本统计、会话管理与回放。 / B5 代码沙箱执行｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 27. page-assist

- **仓库**：https://github.com/n4ze3m/page-assist ｜ **许可**：MIT ｜ **星标**：⭐ 8.4k（较 11-20 +12）
- **最近更新**：2026-11-22（27 天前，活跃）
- **状态**：活跃
- **能力点**：B3 F1 ｜ **归属**：B · 工具接入能力
- **项目详情**：Use your locally running AI models to assist you in your web browsing
- **核心能力特点**：能力拆解：B3/F1 浏览器扩展｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：浏览器/Web（📘文档）
- **运行环境 · 依赖项**：`@cfworker/json-schema@^4.1.1`、`@ant-design/cssinjs@^1.18.4`、`@headlessui/react@^1.7.18`、`@heroicons/react@^2.1.1`、`@langchain/community@^1.1.22`、`@langchain/core@^1.1.31`、`@langchain/openai@^1.2.12`、`@mantine/form@^7.5.0`、`@mantine/hooks@^7.5.3`、`@modelcontextprotocol/sdk@^1.27.1`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：浏览器端使用（📘文档）

### 28. steel-browser

- **仓库**：https://github.com/steel-dev/steel-browser ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 8.1k
- **最近更新**：2026-12-11（8 天前，活跃）
- **状态**：活跃
- **能力点**：B3 B5 B6 ｜ **归属**：B · 工具接入能力
- **项目详情**：🔥 Open Source Browser API for AI Agents & Apps. Steel Browser is a batteries-included browser sandbox that lets you automate the web without worrying about infrastructure.
- **核心能力特点**：能力拆解：B3 浏览器自动化：浏览器沙箱 API：统一管理会话、页面与浏览器进程，可用 Puppeteer、Playwright 或 Selenium 接入，并提供代理链、隐身插件与页面转 Markdown、截图等工具。 / B5 代码沙箱执行 / B6 网页抓取→LLM 数据｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 29. LaVague

- **仓库**：https://github.com/lavague-ai/LaVague ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 6.4k
- **最近更新**：2025-01-21（697 天前，停更风险）
- **状态**：停更697天
- **能力点**：A1 A13 B3 ｜ **归属**：B · 工具接入能力
- **项目详情**：Large Action Model framework to develop AI Web Agents
- **核心能力特点**：能力拆解：B3 浏览器自动化：网页代理框架：World Model 依据目标与当前页面状态生成指令，Action Engine 把指令编译为 Selenium 或 Playwright 动作执行，另含测试跑分与调试工具。 / A1 工具调用循环 / A13 评测 harness（⚠️ 2025-01 后停更）｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 30. LobsterAI

- **仓库**：https://github.com/netease-youdao/LobsterAI ｜ **许可**：MIT ｜ **星标**：⭐ 6.2k
- **最近更新**：2026-11-28（21 天前，活跃）
- **状态**：活跃
- **能力点**：B4 F1 ｜ **归属**：B · 工具接入能力
- **项目详情**：Open-source, desktop-grade AI agent that gets real work done — data analysis, slides, docs, video & web research. Built on OpenClaw; runs tools on your real desktop and takes commands from your phone
- **核心能力特点**：能力拆解：B4 桌面 GUI 操作：桌面级 AI Agent（数据分析、幻灯片、办公全流程）/ F1 多模型聊天门户｜吸收路径：🅱
- **开发环境**：Node.js + npm/pnpm（npm 包 lobsterai） ｜ **版本要求**：Node.js >=24.15.0 <25（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：macOS、Linux、Windows（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`@modelcontextprotocol/sdk@^1.27.1`、`better-sqlite3@^13.0.3`、`bufferutil@^4.1.0`、`cheerio@^1.2.0`、`koffi@^3.3.2`、`npm@^11.11.0`、`playwright-core@1.65.1`、`pptx-preview@^1.0.7`、`protobufjs@^7.2.6`、`react@^18.2.0`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：**Computer use** | Desktop GUI automation so the agent can operate native apps on Windows x64 and macOS 13 or later. | ｜ **IM channels** | WeChat, WeCom, DingTalk, Feishu/Lark, QQ, Telegram, and Discord via LobsterAI's bundled DSH channels driver. Multi-instance platforms can route each bot to a different agent. |；需配置 API Key/环境变量；README 佐证：**Computer use** | Desktop GUI automation so the agent can operate native apps on Windows x64 and macOS 13 or later. | ｜ **IM channels** | WeChat, WeCom, DingTalk, Feishu/Lark, QQ, Telegram, and Discord via LobsterAI's bundled DSH channels driver. Multi-instance platforms can route each bot to a different agent. |（✅README + 📘文档）

### 31. CUAWright

- **仓库**：https://github.com/microsoft/CUAWright ｜ **许可**：MIT ｜ **星标**：⭐ 6.1k
- **最近更新**：2026-10-27（53 天前）
- **状态**：活跃
- **能力点**：B3 B4 ｜ **归属**：B · 工具接入能力
- **项目详情**：A simple SWE-style browser+desktop agent framework that achieves SOTA results on long-horizon CUA tasks
- **核心能力特点**：能力拆解：B4 桌面 GUI 操作：把编码模型变成浏览器与桌面代理的最小接口框架：用终端驱动操作并每次落成可复用脚本技能，同一套接口可复现桌面基准。 / B3 浏览器自动化｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、浏览器/Web（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：If you want a minimal, easy-to-debug starting point for browser-using agents instead of another heavyweight platform, this is it. ｜ Python 3.10+；需配置 API Key/环境变量；README 佐证：If you want a minimal, easy-to-debug starting point for browser-using agents instead of another heavyweight platform, this is it. ｜ An API key for your chosen backend (OpenAI, Anthropic, or OpenRouter)（✅README + 📘文档）

### 32. Peekaboo

- **仓库**：https://github.com/openclaw/Peekaboo ｜ **许可**：MIT ｜ **星标**：⭐ 5.6k
- **最近更新**：2026-12-13（6 天前，活跃）
- **状态**：活跃
- **能力点**：B1 B4 ｜ **归属**：B · 工具接入能力
- **项目详情**：Peekaboo is a macOS CLI & optional MCP server that enables AI agents to capture screenshots of applications, or the entire system, with optional visual question answering through local or remote AI models.
- **核心能力特点**：能力拆解：B4 桌面 GUI 操作：macOS 截屏与界面自动化命令行工具：可导出结构化控件树供代理定位元素，也能把同一套工具经协议暴露给外部客户端。 / B1 MCP 服务端开发｜吸收路径：🅰
- **开发环境**：SwiftPM / Xcode ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：macOS、Linux（✅实测（CI 矩阵） + ✅实测（GitHub topics））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 33. agent-device

- **仓库**：https://github.com/callstack/agent-device ｜ **许可**：MIT ｜ **星标**：⭐ 5.5k
- **最近更新**：2026-11-28（21 天前，活跃）
- **状态**：活跃
- **能力点**：B4 B11 ｜ **归属**：B · 工具接入能力
- **项目详情**：Open source device layer for AI coding agents: a CLI, MCP server, and typed Node.js API to control mobile, web, TV, and desktop apps on devices and simulators, locally or in the cloud.
- **核心能力特点**：能力拆解：B4 桌面 GUI 操作：面向编码 Agent 的设备层（CLI + MCP 服务端 + 类型化 API）/ B11 终端/文件工具集｜吸收路径：🅱
- **开发环境**：Node.js + npm/pnpm（npm 包 agent-device） ｜ **版本要求**：Node.js >=22.12（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：Linux、macOS、CUDA/ROCm、Android、iOS（✅实测（CI 工作流） + ✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`@agent-device/ad-replay`、`@agent-device/ad-script`、`@agent-device/apple-runner`、`@agent-device/capture-kit`、`@agent-device/client`、`@agent-device/command-output`、`@agent-device/command-registry`、`@agent-device/command-runtime`、`@agent-device/command-surface`、`@agent-device/contracts`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：Install the CLI and check setup. It requires Node.js 22.12 or newer; web automation requires Node.js 24 or newer. See Installation（https://agent-device.dev/docs/installation） for target requirements. ｜ npm install -g agent-device@latest；README 佐证：Install the CLI and check setup. It requires Node.js 22.12 or newer; web automation requires Node.js 24 or newer. See Installation（https://agent-device.dev/docs/installation） for target requirements. ｜ npm install -g agent-device@latest（✅README）

### 34. astron-rpa

- **仓库**：https://github.com/iflytek/astron-rpa ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 5.3k
- **最近更新**：2026-12-11（8 天前，活跃）
- **状态**：活跃
- **能力点**：B4 F2 ｜ **归属**：B · 工具接入能力
- **项目详情**：Agent-ready RPA suite with out-of-the-box automation tools. Built for individuals and enterprises.
- **核心能力特点**：能力拆解：B4 桌面 GUI 操作：企业级 RPA 桌面应用：可视化低代码编排桌面与网页流程，内置三百余个原子能力，并可与 Agent 平台互相调用工作流节点。 / F2 工作流自动化引擎｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.13（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Windows、可私有化、可自托管、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`com.alibaba:fastjson`、`org.springframework.boot:spring-boot-starter`、`org.springframework.boot:spring-boot-starter-test`、`org.springframework.boot:spring-boot-starter-web`、`software.amazon.awssdk:s3`、`commons-net:commons-net`、`mysql:mysql-connector-java`、`com.alibaba:druid-spring-boot-starter`、`com.baomidou:mybatis-plus-spring-boot3-starter`、`org.projectlombok:lombok`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 ai-service、atlas、casdoor、integration-monitoring、minio）；README 佐证：💻 **Client Operating System**: Windows 10/11 (primary support) ｜ docker compose up -d mysql casdoor；README 佐证：💻 **Client Operating System**: Windows 10/11 (primary support) ｜ docker compose up -d mysql casdoor（✅README + ✅实测（仓库 compose 文件））

### 35. MaaEnd

- **仓库**：https://github.com/MaaEnd/MaaEnd ｜ **许可**：AGPL-3.0 ｜ **星标**：⭐ 4.7k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：B4 ｜ **归属**：B · 工具接入能力
- **项目详情**：MaaEnd 终末地小助手：基于视觉 AI 的「明日方舟：终末地」自动化工具
- **核心能力特点**：能力拆解：B4 桌面 GUI 操作：MaaEnd：明日方舟终末地小助手，基于视觉识别自动完成日常、剧情跳过、辅助战斗、采集、据点经营、基建等大量重复操作；提供全套日常、实时辅助等场景预设，支持 Windows、安卓（ADB）、Linux、macOS 多端控制器；基于 MaaFramework 的图像识别加任务流水线，可作游戏图形界面自动化与实时画面识别辅助的参考实现。｜吸收路径：🅱
- **开发环境**：CMake + C++ 编译器 ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 36. claude-code.nvim

- **仓库**：https://github.com/greggh/claude-code.nvim ｜ **许可**：MIT ｜ **星标**：⭐ 2.1k
- **最近更新**：2026-02-04（318 天前，停更风险）
- **状态**：停更318天
- **能力点**：B4 F1 ｜ **归属**：B · 工具接入能力
- **项目详情**：Seamless integration between Claude Code AI assistant and Neovim
- **核心能力特点**：能力拆解：B4 桌面 GUI 操作：Claude Code 的 Neovim 无缝集成（编辑器即客户端）/ F1 多模型聊天门户｜吸收路径：🅱
- **开发环境**：（仓库无语言元数据，以官方仓库声明为准） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux、Windows（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：📱 Customizable window position and size (including floating windows) ｜ Complete installation instructions for all platforms in DEVELOPMENT.md（DEVELOPMENT.md）；README 佐证：📱 Customizable window position and size (including floating windows) ｜ Complete installation instructions for all platforms in DEVELOPMENT.md（DEVELOPMENT.md）（✅README）

### 37. computer_use_ootb

- **仓库**：https://github.com/showlab/computer_use_ootb ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 2.0k
- **最近更新**：2025-05-21（577 天前，停更风险）
- **状态**：停更577天
- **能力点**：B4 ｜ **归属**：B · 工具接入能力
- **项目详情**：Out-of-the-box (OOTB) GUI Agent for Windows and macOS
- **核心能力特点**：能力拆解：B4 桌面 GUI 操作：开箱即用的 GUI Agent（Windows / macOS 直接跑）（⚠️ 2025-05 后停更）｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Windows、macOS、Linux、容器化、CUDA/ROCm（📘文档）
- **运行环境 · 依赖项**：`ruff`、`pre-commit`、`pytest`、`pytest-asyncio`、`pyautogui`、`streamlit`、`anthropic`、`jsonschema`、`boto3`、`google-auth`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：No Docker** is required, and it supports both **Windows** and **macOS**. OOTB provides a user-friendly interface based on Gradio.🎨 ｜ **[2024/11/11]** Now both **Windows** and **macOS** platforms are supported 🎉!；需配置 API Key/环境变量；README 佐证：No Docker** is required, and it supports both **Windows** and **macOS**. OOTB provides a user-friendly interface based on Gradio.🎨 ｜ **[2024/11/11]** Now both **Windows** and **macOS** platforms are supported 🎉!（✅README + 📘文档）

### 38. OpenCUA

- **仓库**：https://github.com/xlang-ai/OpenCUA ｜ **许可**：MIT ｜ **星标**：⭐ 877
- **最近更新**：2026-05-25（208 天前，停更风险）
- **状态**：停更208天
- **能力点**：B4 ｜ **归属**：B · 工具接入能力
- **项目详情**：[NeurIPS 2025 Spotlight] OpenCUA: Open Foundations for Computer-Use Agents
- **核心能力特点**：能力拆解：B4 桌面 GUI 操作：面向计算机使用 Agent 的开放基础模型（NeurIPS 2025 Spotlight）｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python ≥3.9（参考下限）；依赖约束 python=3.10（✅README（依赖版本约束））
- **运行环境 · 系统平台**：Windows、macOS、Linux（📘文档）
- **运行环境 · 依赖项**：`opencv-python`、`Pillow`、`pydantic`、`tqdm`、`orjson`、`pybase64`、`numpy`、`pyautogui`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：2025-10-12:  <span style="font-weight:bold">OpenCUA-7B-exl2（https://huggingface.co/sujitvasanth/OpenCUA-7B-exl2） is now live!</span> ⚡️ ｜ Thanks to Sujit Vasanth（https://huggingface.co/sujitvasanth） for producing a quantized **exllamav2** version of OpenCUA-7B — enabling much faster inference with lower VRAM usage.；README 佐证：2025-10-12:  <span style="font-weight:bold">OpenCUA-7B-exl2（https://huggingface.co/sujitvasanth/OpenCUA-7B-exl2） is now live!</span> ⚡️ ｜ Thanks to Sujit Vasanth（https://huggingface.co/sujitvasanth） for producing a quantized **exllamav2** version of OpenCUA-7B — enabling much faster inference with lower VRAM usage.（✅README）

### 39. computer-agent

- **仓库**：https://github.com/suitedaces/computer-agent ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 715
- **最近更新**：2026-08-13（128 天前）
- **状态**：活跃
- **能力点**：B4 ｜ **归属**：B · 工具接入能力
- **项目详情**：Desktop app to control your computer with AI using your terminal, browser, mouse & keyboard
- **核心能力特点**：能力拆解：B4 桌面 GUI 操作：用终端驱动整台电脑的桌面 Agent｜吸收路径：🅱
- **开发环境**：cargo（Rust 工具链） ｜ **版本要求**：Rust ≥1.56（edition 2021）（✅实测（仓库 Cargo.toml edition=2021））
- **运行环境 · 系统平台**：macOS（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`@tauri-apps/api@^2`、`@tauri-apps/plugin-shell@^2`、`framer-motion@^11`、`lucide-react@^0.468`、`react@^19.2.3`、`react-dom@^19.2.3`、`simplex-noise@^4.0.3`、`streamdown@^1.6.10`、`three@^0.182.0`、`zustand@^5`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：Anthropic API key ｜ npm install；需配置 API Key/环境变量；README 佐证：Anthropic API key ｜ add your api key（✅README + 📘文档）

### 40. pi-desktop

- **仓库**：https://github.com/FaqFirebase/pi-desktop ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 444
- **最近更新**：2026-11-27（22 天前，活跃）
- **状态**：活跃
- **能力点**：B4 ｜ **归属**：B · 工具接入能力
- **项目详情**：Pi Desktop: a free, open source desktop GUI for the Pi coding agent and oh-my-pi. Chat, edit files, run a terminal, and review diffs in one window. Linux, macOS, and Windows.
- **核心能力特点**：能力拆解：B4 桌面 GUI 操作：Pi 编码 Agent 的开源桌面 GUI｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux、桌面端、Electron 桌面、Windows、macOS（✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`i18next@^26.4.2`、`node-pty@^1.1.0`、`yaml@^2.9.0`、`@codemirror/lang-cpp`、`@codemirror/lang-css`、`@codemirror/lang-go`、`@codemirror/lang-html`、`@codemirror/lang-java`、`@codemirror/lang-javascript`、`@codemirror/lang-json`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：TypeSafe Jev（#typesafe-jev）: save your TypeSafe API key once and install the Jev skill for Pi and OMP (opt-in) ｜ If ~/.pi/.env exists, its variables (provider API keys, for example) are passed to every Pi or OMP process and to the terminal. A variable already set in the environment wins.；需配置 API Key/环境变量；README 佐证：TypeSafe Jev（#typesafe-jev）: save your TypeSafe API key once and install the Jev skill for Pi and OMP (opt-in) ｜ If ~/.pi/.env exists, its variables (provider API keys, for example) are passed to every Pi or OMP process and to the terminal. A variable already set in the environment wins.（✅README + 📘文档）

### 41. agent-workspace-linux

- **仓库**：https://github.com/agent-sh/agent-workspace-linux ｜ **许可**：MIT ｜ **星标**：⭐ 232
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：B4 ｜ **归属**：B · 工具接入能力
- **项目详情**：Isolated Linux desktop workspaces for AI agents — a hidden, agent-owned desktop and browser over MCP, so an agent can do GUI and web work without touching your real desktop.
- **核心能力特点**：能力拆解：B4 桌面 GUI 操作：为 Agent 提供的隔离式 Linux 桌面工作区｜吸收路径：🅱
- **开发环境**：cargo（Rust 工具链） ｜ **版本要求**：Rust ≥1.56（edition 2021）（✅实测（仓库 Cargo.toml edition=2021））
- **运行环境 · 系统平台**：Linux、桌面端、CUDA/ROCm、浏览器/Web（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`mimalloc`、`anyhow`、`bitflags`、`raw-window-handle`、`gpui`、`gpui_platform`、`image`、`rmcp`、`schemars`、`serde`、`serde_json`、`sha2`（✅实测（仓库 Cargo.toml））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 ubuntu@sha256:534baea6a22c03a63003dbc8dbe78fe34bc0d7e595d9a9dc9834884ff530eb55）；README 佐证：<h1 align="center">agent-workspace-linux</h1> ｜ <p align="center"><b>A hidden Linux desktop that an AI agent controls over MCP.</b><br>Your mouse, keyboard, focus and browser stay yours.</p>；README 佐证：<h1 align="center">agent-workspace-linux</h1> ｜ <p align="center"><b>A hidden Linux desktop that an AI agent controls over MCP.</b><br>Your mouse, keyboard, focus and browser stay yours.</p>（✅README + ✅实测（仓库 Dockerfile））

<a id="grp-sandbox"></a>
## 沙箱执行与网页数据获取（49 项）

> 给 Agent 一块安全跑代码的场地，并把网页变成结构化数据。对应《能力索引》**能力编号 B5 代码沙箱执行、B6 网页抓取→LLM 数据、B7 隐私元搜索**。**选型要点**：隔离执行选 E2B / Daytona / OpenInterpreter；抓取选 crawl4ai / firecrawl / scrapy；隐私优先的搜索看 searxng / Whoogle。

### 1. firecrawl

- **仓库**：https://github.com/firecrawl/firecrawl ｜ **许可**：AGPL-3.0 ｜ **星标**：⭐ 209.8k（较 11-20 +6794）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：改名→firecrawl/firecrawl（原 mendableai/firecrawl）
- **能力点**：B6 ｜ **归属**：B · 工具接入能力
- **项目详情**：Knowledge infrastructure to make your agents smarter. Search, scrape and access 550+ data providers through one API.
- **核心能力特点**：能力拆解：B6 爬取→LLM数据｜吸收路径：🅱(AGPL)
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、浏览器/Web（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics））
- **运行环境 · 依赖项**：`zod`、`axios`、`zod-to-json-schema`（✅实测（npm dependencies））
- **运行环境 · 部署要求**：Docker Compose 编排（含 html-to-markdown）；README 佐证：serve answers the Firecrawl v2 API on port 3002, so code written for Firecrawl runs against it unchanged and local routes need no API key. ｜ app = Firecrawl(api_key="fc-YOUR_API_KEY")；npm 包 firecrawl 4.57.0；需配置 API Key/环境变量；README 佐证：serve answers the Firecrawl v2 API on port 3002, so code written for Firecrawl runs against it unchanged and local routes need no API key. ｜ app = Firecrawl(api_key="fc-YOUR_API_KEY")（✅README + ✅实测（npm） + ✅实测（仓库 compose 文件） + 📘文档）

### 2. Agent Reach

- **仓库**：https://github.com/Panniantong/Agent-Reach ｜ **许可**：MIT ｜ **星标**：⭐ 119.9k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：B6 ｜ **归属**：B · 工具接入能力
- **项目详情**：Give your AI agent eyes to see the entire internet. Read & search Twitter, Reddit, YouTube, GitHub, Bilibili, XiaoHongShu — one CLI, zero API fees.
- **核心能力特点**：能力拆解：B6 网页抓取→LLM 数据：给 Agent 联网读搜能力的 CLI 工具集：一条命令装好 B站、小红书、X、Reddit、YouTube、GitHub 等平台背后的抓取与转写工具，每个动作按「首选+备选」顺序降级，按链接自动选渠道，默认渠道无需登录与 API 费用｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 hatchling ｜ **版本要求**：>=3.10（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、Windows、命令行工具、浏览器/Web（✅实测（CI 矩阵） + ✅实测（GitHub topics））
- **运行环境 · 依赖项**：`license`、`authors`、`keywords`、`classifiers`、`requests`、`loguru`、`pyyaml`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 3. Scrapling

- **仓库**：https://github.com/D4Vinci/Scrapling ｜ **许可**：BSD-3-Clause ｜ **星标**：⭐ 109.2k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：B1 B6 ｜ **归属**：B · 工具接入能力
- **项目详情**：🕷️ The BEST Web Scraping framework that handles everything from a single request to a full-scale crawl! Don't be shy, join here: https://discord.gg/EMgGbDceNQ and follow here for daily tips and tricks: https://x.com/Scrapling_dev
- **核心能力特点**：能力拆解：B6 网页抓取→LLM 数据：Python 网页抓取框架：快速 HTTP、隐身浏览器渲染与交互、CSS/XPath/正则解析、自适应元素追踪，爬虫支持代理轮换、自动重试、断点续爬与多格式导出，可整站输出干净 Markdown，并自带 MCP 服务与 Agent Skill / B1 MCP 服务端开发｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.10–3.14（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、服务端、MCP 服务端、浏览器/Web（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 python:3.12-slim-trixie）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：🔋 **Memory Efficient**: Optimized data structures and lazy loading for a minimal memory footprint. ｜ Scrapling requires Python 3.10 or higher:；README 佐证：🔋 **Memory Efficient**: Optimized data structures and lazy loading for a minimal memory footprint. ｜ Scrapling requires Python 3.10 or higher:（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 4. crawl4ai

- **仓库**：https://github.com/unclecode/crawl4ai ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 87.9k（较 11-20 +316）
- **最近更新**：2026-11-23（26 天前，活跃）
- **状态**：活跃
- **能力点**：B6 ｜ **归属**：B · 工具接入能力
- **项目详情**：Official Crawl4AI Cloud: a hosted web scraping, extraction, and search API for AI agents. Free API key, 1,000 credits a month, no card. Fully open source: this repo is the Apache-2.0 crawler that powers it, and you can self-host it.
- **核心能力特点**：能力拆解：B6 开源自托管｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.10；依赖约束 shm-size=1g（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、浏览器/Web、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`dynamic`、`authors`、`classifiers`、`aiofiles`、`aiohttp`、`aiosqlite~`、`anyio`、`lxml`、`unclecode-litellm`、`numpy`、`PyYAML`、`aiofiles`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 cap_drop、crawl4ai、deploy、env_file、environment）；镜像含 CUDA 运行时；README 佐证：Get a free API key（https://crawl4ai.com/signin/?ref=readme）** · 1,000 free credits every month. No credit card required. ｜ Set CRAWL4AI_KEY to your API key, then scrape a page as Markdown:；PyPI 官方包 crawl4ai 0.9.6（pip/uv 安装）；需配置 API Key/环境变量；README 佐证：Get a free API key（https://crawl4ai.com/signin/?ref=readme）** · 1,000 free credits every month. No credit card required. ｜ Set CRAWL4AI_KEY to your API key, then scrape a page as Markdown:（✅README + ✅实测（Dockerfile） + ✅实测（PyPI） + ✅实测（仓库 compose 文件） + 📘文档）

### 5. MediaCrawler

- **仓库**：https://github.com/NanmiCoder/MediaCrawler ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 71.8k（较 11-20 +399）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：B6 ｜ **归属**：B · 工具接入能力
- **项目详情**：小红书笔记 | 评论爬虫、抖音视频 | 评论爬虫、快手视频 | 评论爬虫、B 站视频 ｜ 评论爬虫、微博帖子 ｜ 评论爬虫、百度贴吧帖子 ｜ 百度贴吧评论回复爬虫 | 知乎问答文章｜评论爬虫
- **核心能力特点**：能力拆解：B6 中文社媒采集（小红书/抖音/B站，合规注意）｜吸收路径：🅳
- **提示**：⚠️ 合规提示：仅供学习研究使用，须遵守目标平台服务条款与 robots 协议
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：>=3.11（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、Windows、macOS（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`aiofiles~`、`aiomysql`、`aiosqlite`、`alembic`、`asyncmy`、`cryptography`、`fastapi`、`jieba`、`matplotlib`、`motor`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：运行与依赖 | 依赖 Playwright / 本地 Chrome | **去除 Playwright 依赖**，支持完整 Linux 环境学习与运行 | ｜ uv run main.py --platform xhs --lt qrcode --type search；README 佐证：运行与依赖 | 依赖 Playwright / 本地 Chrome | **去除 Playwright 依赖**，支持完整 Linux 环境学习与运行 | ｜ uv run main.py --platform xhs --lt qrcode --type search（✅README）

### 6. daytona

- **仓库**：https://github.com/daytonaio/daytona ｜ **许可**：未检出 ｜ **星标**：⭐ 71.3k（较 11-20 -31）
- **最近更新**：2026-07-24（148 天前）
- **状态**：已归档
- **能力点**：B5 ｜ **归属**：B · 工具接入能力
- **项目详情**：Daytona is a Secure and Elastic Infrastructure for Running AI-Generated Code
- **核心能力特点**：能力拆解：B5 ⚠️｜吸收路径：—
- **开发环境**：pip / uv / conda（PyPI 包 `daytona`） ｜ **版本要求**：>=3.10（✅实测（PyPI requires_python））
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：`anyio`、`httpx`、`pydantic`、`typing-extensions`、`websockets`（✅实测（PyPI requires_dist））
- **运行环境 · 部署要求**：README 佐证：**Platform**: governance and operational controls for organizations standardizing on Daytona ｜ **System tools**: platform-level hooks and controls for lifecycle events and network access；PyPI 官方包 daytona 2.3.0（pip/uv 安装）；需配置 API Key/环境变量；README 佐证：**Platform**: governance and operational controls for organizations standardizing on Daytona ｜ **System tools**: platform-level hooks and controls for lifecycle events and network access（✅README + ✅实测（PyPI） + 📘文档）

### 7. OpenInterpreter

- **仓库**：https://github.com/openinterpreter/openinterpreter ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 69.0k（较 11-20 +56）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：改名→openinterpreter/openinterpreter（原 OpenInterpreter/open-interpreter）
- **能力点**：B5 ｜ **归属**：B · 工具接入能力
- **项目详情**：A coding agent for open models like Kimi K3.1 and GLM 5.3
- **核心能力特点**：能力拆解：B5 本地执行（⚠️先驱）｜吸收路径：—
- **开发环境**：Node.js + npm/pnpm（npm 包 codex-monorepo） ｜ **版本要求**：Node.js >=22（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：macOS、Linux、Windows（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`prettier`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 ubuntu:24.04）；README 佐证：macOS and Linux: ｜ Runs commands inside native sandboxing on macOS, Linux, and Windows.；README 佐证：macOS and Linux: ｜ Runs commands inside native sandboxing on macOS, Linux, and Windows.（✅README + ✅实测（仓库 Dockerfile））

### 8. Scrapy

- **仓库**：https://github.com/scrapy/scrapy ｜ **许可**：BSD-3-Clause ｜ **星标**：⭐ 65.7k
- **最近更新**：2026-11-25（24 天前，活跃）
- **状态**：活跃
- **能力点**：B6 ｜ **归属**：B · 工具接入能力
- **项目详情**：Scrapy, a fast high-level web crawling & scraping framework for Python.
- **核心能力特点**：能力拆解：B6 网页抓取→LLM：Python 爬虫框架（大规模抓取底座）｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 hatchling ｜ **版本要求**：>=3.11（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：macOS、Linux、Windows、浏览器/Web（✅实测（CI 矩阵） + ✅实测（GitHub topics））
- **运行环境 · 依赖项**：`dynamic`、`classifiers`、`license-files`、`authors`、`maintainers`、`PyDispatcher`、`Twisted`、`aiodns`、`aioftp`、`aiohttp`、`aiodns`、`aioftp`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：version| |python_version| |tests| |coverage| |conda| |deepwiki| ｜ .. |conda| image:: https://anaconda.org/conda-forge/scrapy/badges/version.svg；PyPI 官方包 scrapy 2.20.0（pip/uv 安装）；README 佐证：version| |python_version| |tests| |coverage| |conda| |deepwiki| ｜ .. |conda| image:: https://anaconda.org/conda-forge/scrapy/badges/version.svg（✅README + ✅实测（PyPI））

### 9. searxng

- **仓库**：https://github.com/searxng/searxng ｜ **许可**：AGPL-3.0 ｜ **星标**：⭐ 39.9k（较 11-20 +187）
- **最近更新**：2026-11-23（26 天前，活跃）
- **状态**：活跃
- **能力点**：B7 ｜ **归属**：B · 工具接入能力
- **项目详情**：SearXNG is a free internet metasearch engine which aggregates results from various search services and databases. Users are neither tracked nor profiled.
- **核心能力特点**：能力拆解：B7 元搜索｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：>=3.10（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`mock`、`nose2`、`cov-core`、`black`、`pylint`、`splinter`、`selenium`、`Sphinx`、`sphinx-issues`、`sphinx-jinja`、`httpx2`、`mcp`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 core、core-data、valkey、valkey-data）；PyPI 官方包 searxng 0.1.2（pip/uv 安装）（✅实测（PyPI） + ✅实测（仓库 compose 文件））

### 10. firecracker

- **仓库**：https://github.com/firecracker-microvm/firecracker ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 38.5k
- **最近更新**：2026-12-10（9 天前，活跃）
- **状态**：活跃
- **能力点**：B5 ｜ **归属**：B · 工具接入能力
- **项目详情**：Secure and fast microVMs for serverless computing.
- **核心能力特点**：能力拆解：B5 代码沙箱执行：轻量 microVM 沙箱：基于 KVM 的极简虚拟机监视器，裁减多余设备与 guest 功能以缩小内存占用和攻击面，支撑安全的多租户容器与函数负载。｜吸收路径：🅰
- **开发环境**：cargo（Rust 工具链） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：服务端（✅实测（GitHub topics））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 11. Perplexica

- **仓库**：https://github.com/ItzCrazyKns/Vane ｜ **许可**：MIT ｜ **星标**：⭐ 38.3k（较 11-20 +66）
- **最近更新**：2026-09-01（109 天前）
- **状态**：改名→ItzCrazyKns/Vane（原 ItzCrazyKns/Perplexica）
- **能力点**：B7 F1 ｜ **归属**：B · 工具接入能力
- **项目详情**：Vane is an AI-powered answering engine.
- **核心能力特点**：能力拆解：B7/F1 AI搜索门户｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Linux、可自托管、Windows、浏览器/Web、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`@google/genai@^1.34.0`、`@headlessui/react@^2.2.0`、`@headlessui/tailwindcss@^0.2.2`、`@huggingface/transformers@^3.8.1`、`@icons-pack/react-simple-icons@^12.3.0`、`@mozilla/readability@^0.6.0`、`@phosphor-icons/react@^2.1.10`、`@radix-ui/react-tooltip@^1.2.8`、`@tailwindcss/typography@^0.5.12`、`@toolsycc/json-repair@^0.1.22`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 node:24.5.0-slim）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：docker run -d -p 3000:3000 -v vane-data:/home/vane/data --name vane itzcrazykns1337/vane:latest ｜ docker run -d -p 3000:3000 -e SEARXNG_API_URL=http://your-searxng-url:8080 -v vane-data:/home/vane/data --name vane itzcrazykns1337/vane:slim-latest；需配置 API Key/环境变量；README 佐证：docker run -d -p 3000:3000 -v vane-data:/home/vane/data --name vane itzcrazykns1337/vane:latest ｜ docker run -d -p 3000:3000 -e SEARXNG_API_URL=http://your-searxng-url:8080 -v vane-data:/home/vane/data --name vane itzcrazykns1337/vane:slim-latest（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile） + 📘文档）

### 12. Scrapegraph-ai

- **仓库**：https://github.com/ScrapeGraphAI/Scrapegraph-ai ｜ **许可**：MIT ｜ **星标**：⭐ 33.1k
- **最近更新**：2026-10-06（74 天前）
- **状态**：活跃
- **能力点**：B6 ｜ **归属**：B · 工具接入能力
- **项目详情**：Python scraper based on AI
- **核心能力特点**：能力拆解：B6 网页抓取→LLM 数据：LLM 驱动的图式爬虫库：SmartScraperGraph 等多条抓取管线按提示抽取单页/多页信息，可生成抓取脚本与音频，支持 Ollama 本地模型与 OpenAI 兼容端点｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 hatchling ｜ **版本要求**：>=3.12,<4.0（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、浏览器/Web（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics））
- **运行环境 · 依赖项**：`authors`、`keywords`、`classifiers`、`langchain`、`langchain-classic`、`langchain-openai`、`langchain-mistralai`、`langchain_community`、`langchain-aws`、`langchain-ollama`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 ollama、ollama_volume）；README 佐证：pip install scrapegraphai ｜ "api_key": "YOUR_OPENAI_API_KEY",；需配置 API Key/环境变量；README 佐证：pip install scrapegraphai ｜ "api_key": "YOUR_OPENAI_API_KEY",（✅README + ✅实测（仓库 compose 文件） + 📘文档）

### 13. crawlee

- **仓库**：https://github.com/apify/crawlee ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 26.8k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：B6 ｜ **归属**：B · 工具接入能力
- **项目详情**：Crawlee—A web scraping and browser automation library for Node.js to build reliable crawlers. In JavaScript and TypeScript. Extract data for AI, LLMs, RAG, or GPTs. Download HTML, PDF, JPG, PNG, and other files from websites. Works with Puppeteer, Playwright, Cheerio, JSDOM, and raw HTTP. Both headful and headless mode…
- **核心能力特点**：能力拆解：B6 网页抓取→LLM 数据：Node.js 可靠爬虫与浏览器自动化库：统一 HTTP 与无头浏览器抓取接口，持久 URL 队列、代理轮换、会话管理、类人指纹与 TLS 指纹复刻，数据落盘供 LLM/RAG 使用｜吸收路径：🅰
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux、浏览器/Web、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`@apify/log`、`@apify/oxlint-config`、`@apify/tsconfig`、`@crawlee/basic`、`@crawlee/cheerio`、`@crawlee/core`、`@crawlee/fs-storage`、`@crawlee/http-client`、`@crawlee/impit-client`、`@crawlee/otel`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 apify/actor-node-playwright-camoufox:24-1.60.0、apify/actor-node-playwright-camoufox:24-1.60.0-beta）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：Crawlee requires **Node.js 22.15 or higher**. ｜ npm install crawlee playwright；README 佐证：Crawlee requires **Node.js 22.15 or higher**. ｜ npm install crawlee playwright（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 14. NemoClaw

- **仓库**：https://github.com/NVIDIA/NemoClaw ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 23.2k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：B5 ｜ **归属**：B · 工具接入能力
- **项目详情**：Run agents like Hermes, LangChain Deep Agents, and OpenClaw more securely inside NVIDIA OpenShell with managed inference
- **核心能力特点**：能力拆解：B5 代码沙箱执行：nemoclaw：NVIDIA 的沙箱化 Agent 部署工具，用一份 YAML 声明要运行的 Agent（如 OpenClaw、Hermes）、模型、技能与 MCP 服务及网络策略，先预览再下发；每个 Agent 运行在独立的 OpenShell 沙箱中，模型可接托管端点或托管的 vLLM、Ollama、llama.cpp 服务。｜吸收路径：🅰
- **开发环境**：cargo（crates.io 包 None） ｜ **版本要求**：Rust ≥1.98（MSRV）（✅实测（仓库 Cargo.toml））
- **运行环境 · 系统平台**：macOS、Linux、Windows、NVIDIA GPU、CUDA/ROCm（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`quick-junit`、`thiserror`、`async-trait`、`serde`、`serde_json`、`tokio`、`tf-provider`、`tempfile`、`terminal_size`、`serde-saphyr`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：On Windows ARM64, which has no native bundle, onboard from source in WSL2（https://docs.nvidia.com/nemoclaw/v1/from-source）. ｜ Support depends on the selected agent, image, model, and platform.；README 佐证：On Windows ARM64, which has no native bundle, onboard from source in WSL2（https://docs.nvidia.com/nemoclaw/v1/from-source）. ｜ Support depends on the selected agent, image, model, and platform.（✅README）

### 15. OpenShell

- **仓库**：https://github.com/ai-openshell/openshell ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 22.4k
- **最近更新**：2026-12-13（6 天前，活跃）
- **状态**：活跃
- **能力点**：A4 B5 ｜ **归属**：B · 工具接入能力
- **项目详情**：OpenShell is the safe, private runtime for autonomous AI agents.
- **核心能力特点**：能力拆解：B5 代码沙箱执行：openshell：面向自治 Agent 集群的安全运行时：每个 Agent 跑在隔离沙箱里，在内核层对文件访问、系统调用与网络连接逐项执行策略，Agent 看不到真实凭据，由网关只在获批端点的请求中注入；策略变更先经形式化验证评估新增风险再交人工审批；提供 CLI、多语言 SDK、Helm 部署与 Agent 技能。 / A4 权限与审批门控｜吸收路径：🅱
- **开发环境**：cargo（crates.io 包 None） ｜ **版本要求**：Rust ≥1.95（MSRV）（✅实测（仓库 Cargo.toml））
- **运行环境 · 系统平台**：macOS、Linux、CUDA/ROCm、Windows、Kubernetes（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`openshell-crypto`、`tokio`、`tonic`、`tonic-types`、`tonic-reflection`、`tonic-prost`、`tonic-prost-build`、`prost`、`prost-types`、`prost-reflect`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 devtools、docker.io/library/ubuntu:24.04@sha256:562111b88caa79c71391c0c4d3c2114a7d5c35915c20561fd893cb1e07929e6b）；镜像含 CUDA 运行时；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：For native Windows support through Microsoft MXC, see the Windows build and runtime guide（https://github.com/ai-openshell/openshell/blob/windows/WINDOWS.md） for setup and current limitations. ｜ Sandboxes（https://docs.nvidia.com/openshell/latest/how-it-works/sandboxes/overview）: images, runtimes, GPUs, and lifecycle.；README 佐证：For native Windows support through Microsoft MXC, see the Windows build and runtime guide（https://github.com/ai-openshell/openshell/blob/windows/WINDOWS.md） for setup and current limitations. ｜ Sandboxes（https://docs.nvidia.com/openshell/latest/how-it-works/sandboxes/overview）: images, runtimes, GPUs, and lifecycle.（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 16. gpt-crawler

- **仓库**：https://github.com/BuilderIO/gpt-crawler ｜ **许可**：ISC ｜ **星标**：⭐ 22.4k
- **最近更新**：2025-07-07（530 天前，停更风险）
- **状态**：停更530天
- **能力点**：B6 ｜ **归属**：B · 工具接入能力
- **项目详情**：Crawl a site to generate knowledge files to create your own custom GPT from a URL
- **核心能力特点**：能力拆解：B6 网页抓取→LLM 数据：站点爬取生成知识文件工具：配置 URL 匹配与选择器抓取整站文本输出 JSON，上传 OpenAI 制作自定义 GPT/助手，支持 Docker 与 Express API 方式运行（⚠️ 2025-07 后停更）｜吸收路径：🅰
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：Node.js ≥18（参考下限）；依赖约束 Node.js>=16（✅README（依赖版本约束））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：`commander@^11.1.0`、`cors@^2.8.5`、`crawlee@^3.0.0`、`cross-env@^7.0.3`、`dotenv@^16.3.1`、`express@^4.18.2`、`express-fileupload@^1.4.3`、`glob@^10.3.10`、`gpt-tokenizer@^2.1.2`、`inquirer@^9.2.12`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 apify/actor-node-playwright-chrome:18、ubuntu:jammy）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：Be sure you have Node.js >= 16 installed. ｜ To run the app as an API server you will need to do an npm install to install the dependencies. The server is written in Express JS.；README 佐证：Be sure you have Node.js >= 16 installed. ｜ To run the app as an API server you will need to do an npm install to install the dependencies. The server is written in Express JS.（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 17. ai-goofish-monitor

- **仓库**：https://github.com/Usagi-org/ai-goofish-monitor ｜ **许可**：MIT ｜ **星标**：⭐ 22.2k
- **最近更新**：2026-12-05（14 天前，活跃）
- **状态**：活跃
- **能力点**：B6 ｜ **归属**：B · 工具接入能力
- **项目详情**：基于 Playwright 和AI实现的闲鱼多任务实时/定时监控与智能分析系统，配备了功能完善的后台管理UI。帮助用户从闲鱼海量商品中，找到心仪产品。
- **核心能力特点**：能力拆解：B6 网页抓取→LLM 数据：Playwright+多模态模型的闲鱼商品监控系统：自然语言创建任务、AI 研判商品、多账号与代理池轮换、Cron 调度、多渠道通知，Web 管理界面与 Docker 一键部署｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux、Windows、浏览器/Web、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`python-dotenv`、`playwright`、`requests`、`openai`、`fastapi`、`uvicorn`、`pydantic-settings`、`jinja2`、`aiofiles`、`python-socks`、SQLite（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 app）；README 佐证：docker compose up -d ｜ docker compose logs -f app；浏览器端使用；需配置 API Key/环境变量；README 佐证：docker compose up -d ｜ docker compose logs -f app（✅README + ✅实测（仓库 compose 文件） + 📘文档）

### 18. wasmer

- **仓库**：https://github.com/wasmerio/wasmer ｜ **许可**：MIT ｜ **星标**：⭐ 21.3k
- **最近更新**：2026-12-04（15 天前，活跃）
- **状态**：活跃
- **能力点**：B5 ｜ **归属**：B · 工具接入能力
- **项目详情**：🚀 Fast and lightweight sandboxes for your apps and AI agents
- **核心能力特点**：能力拆解：B5 代码沙箱执行：WebAssembly 沙箱运行时：在本地、云端或浏览器内隔离运行应用与代理代码，可控制文件、网络与环境访问，并提供多语言 SDK 供嵌入。｜吸收路径：🅰
- **开发环境**：cargo（Rust 工具链） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Linux、macOS、WebAssembly、浏览器/Web、Windows（✅实测（GitHub topics））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 19. apify-mcp-server

- **仓库**：https://github.com/apify/apify-mcp-server ｜ **许可**：MIT ｜ **星标**：⭐ 20.5k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：B1 B6 ｜ **归属**：B · 工具接入能力
- **项目详情**：The Apify MCP server enables your AI agents to extract data from social media, search engines, maps, e-commerce sites, or any other website using thousands of ready-made scrapers, crawlers, and automation tools available on the Apify Store.
- **核心能力特点**：能力拆解：B6 网页抓取→LLM 数据：Apify 官方 MCP 服务端：一次接入让 Agent 调用 Apify Store 数千个抓取/爬虫 Actor，按任务动态加载工具，支持托管 OAuth 或本地 stdio 运行 / B1 MCP 服务端开发｜吸收路径：🅲
- **开发环境**：Node.js + npm/pnpm（npm 包 @apify/actors-mcp-server） ｜ **版本要求**：Node.js >=22.0.0（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：Linux、服务端、MCP 服务端（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics））
- **运行环境 · 依赖项**：`@apify/utilities@^2.25.1`、`@modelcontextprotocol/ext-apps@^1.1.2`、`@modelcontextprotocol/node@2.1.2`、`@modelcontextprotocol/sdk@1.32.1`、`@modelcontextprotocol/server@2.3.1`、`@segment/analytics-node@^2.3.0`、`@sentry/node@^10.78.0`、`ajv@^8.17.1`、`algoliasearch@^5.31.0`、`apify-client@^2.25.0`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 node:24.24.0-alpine）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：Requires Node.js 22 or later. ｜ Authentication | OAuth or Bearer token | APIFY_TOKEN environment variable or Apify CLI login |；README 佐证：Requires Node.js 22 or later. ｜ Authentication | OAuth or Bearer token | APIFY_TOKEN environment variable or Apify CLI login |（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 20. wasmtime

- **仓库**：https://github.com/bytecodealliance/wasmtime ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 19.0k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：B5 ｜ **归属**：B · 工具接入能力
- **项目详情**：A lightweight WebAssembly runtime that is fast, secure, and standards-compliant
- **核心能力特点**：能力拆解：B5 代码沙箱执行：WebAssembly 运行时：以 Cranelift 编译器生成机器码，支持即时与提前编译、WASI 主机接口及大量并发实例，强调正确性与安全加固。｜吸收路径：🅰
- **开发环境**：cargo（Rust 工具链） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：WebAssembly、浏览器/Web（✅实测（GitHub topics））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 21. OpenSandbox

- **仓库**：https://github.com/opensandbox-group/OpenSandbox ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 18.4k
- **最近更新**：2026-12-13（6 天前，活跃）
- **状态**：活跃
- **能力点**：B5 ｜ **归属**：B · 工具接入能力
- **项目详情**：Secure, Fast, and Extensible Sandbox runtime for AI agents.
- **核心能力特点**：能力拆解：B5 代码沙箱执行：opensandbox：智能体沙箱运行时，让 AI 应用在自有设施上获得隔离环境来执行代码、操作浏览器或桌面；本地用 Docker 起步，Kubernetes 上可切到 Firecracker 加 OverlayBD 的高密度快速沙箱（创建约 65 毫秒）；统一生命周期接口带预热池、快照与空闲自动暂停，提供多语言 SDK 与 MCP。｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.10–3.12；依赖约束 opensandbox-mcp==1.3.0（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Kubernetes（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 debian:bookworm-slim、golang:1.26.11-bookworm）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：Python 3.10+ and uv（https://docs.astral.sh/uv/） (for zero-setup uvx / uv run execution) ｜ Start the local server. Because example.config.toml leaves server.api_key unset,；README 佐证：Python 3.10+ and uv（https://docs.astral.sh/uv/） (for zero-setup uvx / uv run execution) ｜ Start the local server. Because example.config.toml leaves server.api_key unset,（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 22. E2B

- **仓库**：https://github.com/e2b-dev/E2B ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 15.0k（较 11-20 +80）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：B5 ｜ **归属**：B · 工具接入能力
- **项目详情**：Open-source, secure environment with real-world tools for enterprise-grade agents.
- **核心能力特点**：能力拆解：B5 microVM 沙箱｜吸收路径：🅰/🅱
- **开发环境**：Node.js + npm/pnpm（npm 包 e2b） ｜ **版本要求**：未检出（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`@changesets/read@^0.6.2`、`@changesets/cli`、`@cloudflare/vitest-plugin`、`@types/node`、`dotenv`、`oxlint`、`prettier`、`tsdown`、`typescript`、`vitest`、`attrs`、`connectrpc`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 、alpine:3.5）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：npm i e2b ｜ pip install e2b；PyPI 官方包 e2b 2.65.0（pip/uv 安装）；需配置 API Key/环境变量；README 佐证：pip install e2b ｜ 2. Get your E2B API key（✅README + ✅实测（Dockerfile） + ✅实测（PyPI） + ✅实测（仓库 Dockerfile） + 📘文档）

### 23. CubeSandbox

- **仓库**：https://github.com/TencentCloud/CubeSandbox ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 13.6k
- **最近更新**：2026-12-13（6 天前，活跃）
- **状态**：活跃
- **能力点**：B5 ｜ **归属**：B · 工具接入能力
- **项目详情**：Instant, Concurrent, Secure & Lightweight Sandbox for AI Agents.
- **核心能力特点**：能力拆解：B5 代码沙箱执行：cubesandbox：腾讯云开源的高性能沙箱服务，基于 RustVMM 与 KVM 的硬件级隔离，60 毫秒内创建沙箱且内存开销不足 5MB，兼容主流开源沙箱 SDK，单节点可平滑扩到多节点集群；带有写时复制快照引擎（毫秒级快照、克隆与回滚）、跨节点暂停恢复、空闲自动暂停，可经 Terraform 或 Kubernetes 部署。｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.11（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：`anyio`、`playwright`、`attrs`、`bracex`、`certifi`、`dockerfile-parse`、`e2b`、`e2b-code-interpreter`、`h11`、`idna`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 alpine:3.21、base）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）（✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 24. searx

- **仓库**：https://github.com/searx/searx ｜ **许可**：AGPL-3.0 ｜ **星标**：⭐ 13.6k
- **最近更新**：2026-05-14（219 天前，停更风险）
- **状态**：停更219天
- **能力点**：B7 ｜ **归属**：B · 工具接入能力
- **项目详情**：Privacy-respecting metasearch engine
- **核心能力特点**：能力拆解：B7 隐私元搜索：隐私元搜索引擎：聚合第三方搜索结果而不追踪用户，可自托管给 Agent 提供 web_search 工具；已被 SearXNG 分叉超越，原仓停止维护｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.7–3.10（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：`mock`、`nose2`、`cov-core`、`pycodestyle`、`pylint`、`splinter`、`transifex-client`、`selenium`、`twine`、`Pallets-Sphinx-Themes`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 alpine:3.15）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：There is no persistent memory of what you have already read or found useful；README 佐证：There is no persistent memory of what you have already read or found useful（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 25. reader

- **仓库**：https://github.com/jina-ai/reader ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 12.3k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：B6 B8 ｜ **归属**：B · 工具接入能力
- **项目详情**：Convert any URL to an LLM-friendly input with a simple prefix https://r.jina.ai/
- **核心能力特点**：能力拆解：B6 网页抓取→LLM 数据：URL 转 LLM 友好输入的 Reader：r.jina.ai 前缀抓取网页/PDF/Office/图片转 Markdown，s.jina.ai 搜索并逐页抽取，无头 Chrome 渲染，开源分支支持 S3 兼容桶缓存自托管 / B8 文件→Markdown｜吸收路径：🅱
- **开发环境**：Node.js + npm/pnpm（npm 包 reader） ｜ **版本要求**：Node.js >=22.15（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：Linux、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`@esm2cjs/normalize-url@^8.0.0`、`@koa/bodyparser@^6.1.0`、`@mozilla/readability@^0.6.0`、`@napi-rs/canvas@^0.1.68`、`@nomagick/mathml-to-latex@^1.5.3`、`@nomagick/node-libcurl-impersonate@^5.0.4`、`civkit@^0.10.0-ca17c8a`、`dayjs@^1.11.9`、`franc@^6.2.0`、`generic-pool@^3.9.0`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 minio、minio-data）；README 佐证：docker run --rm -p 3000:8081 ghcr.io/jina-ai/reader:oss ｜ docker run --rm -p 3000:8080 -p 3001:8081 ghcr.io/jina-ai/reader:oss；README 佐证：docker run --rm -p 3000:8081 ghcr.io/jina-ai/reader:oss ｜ docker run --rm -p 3000:8080 -p 3001:8081 ghcr.io/jina-ai/reader:oss（✅README + ✅实测（仓库 compose 文件））

### 26. Whoogle

- **仓库**：https://github.com/benbusby/whoogle-search ｜ **许可**：MIT ｜ **星标**：⭐ 11.6k
- **最近更新**：2026-08-14（127 天前）
- **状态**：已归档
- **能力点**：B7 ｜ **归属**：B · 工具接入能力
- **项目详情**：A self-hosted, ad-free, privacy-respecting metasearch engine
- **核心能力特点**：能力拆解：B7 无追踪元搜索前端（自托管）｜吸收路径：🅱
- **开发环境**：pip / uv / conda（PyPI 包 `whoogle-search`） ｜ **版本要求**：Python 3.9（✅实测（GitHub Actions 工作流版本矩阵））
- **运行环境 · 系统平台**：Linux、容器化(Docker)、macOS、容器化、Kubernetes（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`attrs`、`beautifulsoup4`、`brotli`、`certifi`、`cffi`、`click`、`cryptography`、`cssutils`、`defusedxml`、`Flask`、`httpx`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 traefik、whoogle-search）；README 佐证：1. Arch/AUR（#arch-linux--arch-based-distributions） ｜ 1. Helm/Kubernetes（#helm-chart-for-kubernetes）；PyPI 官方包 whoogle-search 1.2.4（pip/uv 安装）；README 佐证：1. Arch/AUR（#arch-linux--arch-based-distributions） ｜ 1. Helm/Kubernetes（#helm-chart-for-kubernetes）（✅README + ✅实测（PyPI） + ✅实测（仓库 compose 文件））

### 27. WasmEdge

- **仓库**：https://github.com/WasmEdge/WasmEdge ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 10.9k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：B5 C5 ｜ **归属**：B · 工具接入能力
- **项目详情**：WasmEdge is a lightweight, high-performance, and extensible WebAssembly runtime for cloud native, edge, and decentralized applications. It powers serverless apps, embedded functions, microservices, smart contracts, and IoT devices.
- **核心能力特点**：能力拆解：B5 代码沙箱执行：WebAssembly 运行时：为字节码程序提供执行沙箱，隔离文件、套接字、环境变量与内存等系统资源，面向边缘微服务、Serverless 与智能设备。 / C5 端侧推理｜吸收路径：🅰
- **开发环境**：CMake + C++ 编译器 ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：容器化(Docker)、WebAssembly、Kubernetes、服务端（✅实测（GitHub topics））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 28. astrid

- **仓库**：https://github.com/astrid-runtime/astrid ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 10.3k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：A4 B5 ｜ **归属**：B · 工具接入能力
- **项目详情**：Astrid is a portable, capability-secure operating system for composable software.
- **核心能力特点**：能力拆解：B5 代码沙箱执行：WASM 胶囊化能力安全运行时：ed25519 签名能力授权、无环境权限沙箱、按主体隔离存储与签名审计链，为 Agent 提供内核级权限边界设计范本 / A4 权限与审批门控｜吸收路径：🅳读源码
- **开发环境**：cargo（crates.io 包 None） ｜ **版本要求**：Rust ≥1.95（MSRV）（✅实测（仓库 Cargo.toml））
- **运行环境 · 系统平台**：macOS、Linux、WebAssembly、浏览器/Web、Windows（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`astrid-approval`、`astrid-audit`、`astrid-capabilities`、`astrid-build`、`astrid-capsule`、`astrid-capsule-install`、`astrid-capsule-types`、`astrid-config`、`astrid-daemon`、`astrid-core`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 docker.io/library/ubuntu@sha256:52df9b1ee71626e0088f7d400d5c6b5f7bb916f8f0c82b474289a4ece6cf3faf、docker.io/library/ubuntu@sha256:7f622ca8766bccb22f04242ecb6f19f770b2f08827dc4b8c707de5e78a6da7ab）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：Astrid is an operating-system project for software built from WebAssembly ｜ capsules**. Today it runs as a portable user-space runtime on macOS and Linux;；README 佐证：Astrid is an operating-system project for software built from WebAssembly ｜ capsules**. Today it runs as a portable user-space runtime on macOS and Linux;（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 29. computer

- **仓库**：https://github.com/cloudflare/computer ｜ **许可**：MIT ｜ **星标**：⭐ 10.0k
- **最近更新**：2026-12-10（9 天前，活跃）
- **状态**：活跃
- **能力点**：A5 B5 ｜ **归属**：B · 工具接入能力
- **项目详情**：Give your agent a computer 👾
- **核心能力特点**：能力拆解：B5 代码沙箱执行：把虚拟文件系统放进持久对象的执行底座：状态以 SQLite 为准，可在容器、隔离进程或模块三种执行后端间切换，统一一个入口跑命令或脚本。 / A5 检查点与回滚｜吸收路径：🅰
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`@changesets/changelog-github`、`@changesets/cli`、`@types/node`、`esbuild`、`oxfmt`、`oxlint`、`oxlint-tsgolint`、`pkg-pr-new`、`postject`、`sherif`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 debian:stable-slim、debian:trixie-slim）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：Full Linux userland, real binaries, real network. ｜ surface against a container the platform schedules and sizes from the；README 佐证：Full Linux userland, real binaries, real network. ｜ surface against a container the platform schedules and sizes from the（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 30. workerd

- **仓库**：https://github.com/cloudflare/workerd ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 9.8k
- **最近更新**：2026-12-11（8 天前，活跃）
- **状态**：活跃
- **能力点**：B5 ｜ **归属**：B · 工具接入能力
- **项目详情**：The JavaScript / Wasm runtime that powers Cloudflare Workers
- **核心能力特点**：能力拆解：B5 代码沙箱执行：JavaScript 与 WebAssembly 运行时：Cloudflare Workers 的开源执行引擎，可自托管 Workers 与 Durable Objects，每个对象持有独立 SQLite 状态。｜吸收路径：🅳读源码
- **开发环境**：CMake + C++ 编译器 ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 31. crawlee-python

- **仓库**：https://github.com/apify/crawlee-python ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 9.7k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：B6 ｜ **归属**：B · 工具接入能力
- **项目详情**：Crawlee—A web scraping and browser automation library for Python to build reliable crawlers. Extract structured data with LLMs via Pydantic AI, or control the browser in natural language with Stagehand. Works with BeautifulSoup, Parsel, Playwright, and raw HTTP. Download HTML, PDF, images, and other files. Proxy rotati…
- **核心能力特点**：能力拆解：B6 网页抓取→LLM 数据：Crawlee 的 Python 版：BeautifulSoup/Playwright 双爬虫统一接口，持久存储与代理轮换，可经 Pydantic AI 抽取结构化数据或用 Stagehand 自然语言控浏览器｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.10（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、浏览器/Web（✅实测（CI 矩阵） + ✅实测（GitHub topics））
- **运行环境 · 依赖项**：`authors`、`license-files`、`classifiers`、`keywords`、`async-timeout`、`cachetools`、`colorama`、`impit`、`more-itertools`、`proclimits`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 {{）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：python -m pip install 'crawlee[all]' ｜ Running on the Apify platform；README 佐证：python -m pip install 'crawlee[all]' ｜ Running on the Apify platform（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 32. Sandcastle

- **仓库**：https://github.com/mattpocock/sandcastle ｜ **许可**：MIT ｜ **星标**：⭐ 9.5k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：A2 B5 ｜ **归属**：B · 工具接入能力
- **项目详情**：Orchestrate sandboxed coding agents in TypeScript with sandcastle.run()
- **核心能力特点**：能力拆解：B5 代码沙箱执行：TypeScript 库，用 sandcastle.run() 把编码 Agent 放进沙箱无人值守运行：沙箱提供方可插拔（Docker、Podman、bubblewrap、Seatbelt、Modal、Daytona、Cloudflare 等），支持创建 worktree、循环、任务超时、会话与结构化输出 / A2 子代理并行｜吸收路径：🅰
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：macOS、Linux、Windows（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：`@clack/prompts@^1.1.0`、`@standard-schema/spec@^1.1.0`、`@biomejs/biome`、`@changesets/cli`、`@cloudflare/sandbox`、`@cloudflare/workers-types`、`@daytona/sdk`、`@effect/cli`、`@effect/language-service`、`@effect/platform`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 ${SANDBOX_TOOLS_IMAGE}、node:22-bookworm）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：npm install（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 33. microsandbox

- **仓库**：https://github.com/superradcompany/microsandbox ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 9.4k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：B5 ｜ **归属**：B · 工具接入能力
- **项目详情**：🧱 easy, fast, programmable and local-first microVM runtime and library
- **核心能力特点**：能力拆解：B5 代码沙箱执行：本地 microVM 沙箱运行时：硬件级隔离、亚百毫秒启动、fork 与快照恢复、OCI 镜像兼容、Sandboxfile 声明网络白名单，SDK 可在代码内直接拉起 VM 跑 Agent 生成的代码｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.10–3.13；依赖约束 memory=512（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、容器化(Docker)、macOS、可自托管、Windows（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`microsandbox`、`microsandbox-agent-client`、`microsandbox-control-client`、`microsandbox-protocol-client`、`microsandbox-db`、`microsandbox-filesystem`、`microsandbox-image`、`microsandbox-metrics`、`microsandbox-types-macros`、`microsandbox-types`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 rust:alpine、scratch）；README 佐证：curl -fsSL https://install.microsandbox.dev | sh        # 🍎 macOS / 🐧 Linux ｜ irm https://install.microsandbox.dev/windows | iex      # 🪟 Windows；README 佐证：curl -fsSL https://install.microsandbox.dev | sh        # 🍎 macOS / 🐧 Linux ｜ irm https://install.microsandbox.dev/windows | iex      # 🪟 Windows（✅README + ✅实测（仓库 Dockerfile））

### 34. morphic

- **仓库**：https://github.com/miurla/morphic ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 9.4k
- **最近更新**：2026-12-11（8 天前，活跃）
- **状态**：活跃
- **能力点**：B7 ｜ **归属**：B · 工具接入能力
- **项目详情**：An AI-powered search engine with a generative UI
- **核心能力特点**：能力拆解：B7 隐私元搜索：生成式 UI 的 AI 搜索引擎：流式 JSON 规格渲染富组件答案，多搜索后端（Tavily/SearXNG/Brave/Exa）与多模型供应商自动检测，Docker Compose 自带 SearXNG 一键部署｜吸收路径：🅱
- **开发环境**：Node.js + npm/pnpm（npm 包 morphic） ｜ **版本要求**：Node.js 22.x（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：Linux、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`@ai-sdk/anthropic@^4.0.87`、`@ai-sdk/gateway@^4.0.125`、`@ai-sdk/google@^4.0.104`、`@ai-sdk/openai@^4.0.101`、`@ai-sdk/openai-compatible@^3.0.77`、`@ai-sdk/react@^4.0.156`、`@aws-sdk/client-s3@3.859.0`、`@aws-sdk/s3-request-presigner@3.859.0`、`@json-render/core@0.21.2`、`@json-render/react@0.21.2`、Redis、PostgreSQL（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 morphic、postgres、postgres_data、redis、redis_data）；README 佐证：Then set up with Docker Compose: ｜ 2. Edit .env.local and set at least one AI provider API key:；需配置 API Key/环境变量；README 佐证：Then set up with Docker Compose: ｜ 2. Edit .env.local and set at least one AI provider API key:（✅README + ✅实测（仓库 compose 文件） + 📘文档）

### 35. monty

- **仓库**：https://github.com/pydantic/monty ｜ **许可**：MIT ｜ **星标**：⭐ 9.3k
- **最近更新**：2026-12-11（8 天前，活跃）
- **状态**：活跃
- **能力点**：B5 ｜ **归属**：B · 工具接入能力
- **项目详情**：A secure Python sandbox, written in Rust, for code written by AI.
- **核心能力特点**：能力拆解：B5 代码沙箱执行：Rust 实现的 AI 代码安全沙箱：毫秒级启动替代容器方案，沙箱内无文件系统/环境变量/网络，仅经传入函数与挂载访问宿主，支撑 Pydantic AI 的 Code Mode｜吸收路径：🅰
- **开发环境**：cargo（Rust 工具链） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 36. MindSearch

- **仓库**：https://github.com/InternLM/MindSearch ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 6.9k
- **最近更新**：2025-07-04（533 天前，停更风险）
- **状态**：停更533天
- **能力点**：A10 B7 ｜ **归属**：B · 工具接入能力
- **项目详情**：🔍 An LLM-based Multi-agent Framework of Web Search Engine (like Perplexity.ai Pro and SearchGPT)
- **核心能力特点**：能力拆解：B7 隐私元搜索：多智能体深度搜索框架：把问题拆解为子问题图并由 WebPlanner 多轮求解，模拟人类逐步搜索，后端可切换五种搜索 API，基于 Lagent 重构支持并发异步 Agent / A10 多代理编排（⚠️ 2025-07 后停更）｜吸收路径：🅳读源码
- **开发环境**：Node.js + npm / pnpm ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：浏览器/Web、Windows（✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`duckduckgo_search`、`einops`、`fastapi`、`gradio`、`janus`、`lagent`、`matplotlib`、`pydantic`、`python-dotenv`、`pyvis`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 backend、frontend）；README 佐证：pip install -r requirements.txt ｜ Step2: Setup Environment Variables；README 佐证：pip install -r requirements.txt ｜ Step2: Setup Environment Variables（✅README + ✅实测（仓库 compose 文件））

### 37. sandstorm

- **仓库**：https://github.com/deeplethe/sandstorm ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 6.1k
- **最近更新**：2026-12-16（3 天前，活跃）
- **状态**：活跃
- **能力点**：A4 B5 ｜ **归属**：B · 工具接入能力
- **项目详情**：Run thousands of AI agent sandboxes on the cheapest machines.
- **核心能力特点**：能力拆解：B5 代码沙箱执行：高密度 Agent 沙箱：暂停空闲沙箱并快照到磁盘，按需快速恢复，支持 gVisor 容器与 Firecracker microVM 两种后端。 / A4 权限与审批门控｜吸收路径：🅱
- **开发环境**：cargo（Rust 工具链） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：可自托管（✅实测（GitHub topics））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 38. agent-sandbox

- **仓库**：https://github.com/kubernetes-sigs/agent-sandbox ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 4.9k
- **最近更新**：2026-12-17（2 天前，活跃）
- **状态**：活跃
- **能力点**：A4 B5 ｜ **归属**：B · 工具接入能力
- **项目详情**：agent-sandbox enables easy management of isolated, stateful, singleton workloads, ideal for use cases like AI agent runtimes and reinforcement learning (RL).
- **核心能力特点**：能力拆解：B5 代码沙箱执行：Kubernetes 原生 Agent 沙箱：以 Sandbox CRD 和控制器管理有状态、单例、长运行的工作负载，底层交给 gVisor/Kata 等安全运行时。 / A4 权限与审批门控｜吸收路径：🅱
- **开发环境**：go modules ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Kubernetes（✅实测（GitHub topics））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 39. yacy_search_server

- **仓库**：https://github.com/yacy/yacy_search_server ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 4.1k
- **最近更新**：2026-12-11（8 天前，活跃）
- **状态**：活跃
- **能力点**：B6 B7 ｜ **归属**：B · 工具接入能力
- **项目详情**：Distributed Peer-to-Peer Web Search Engine and Intranet Search Appliance
- **核心能力特点**：能力拆解：B7 隐私元搜索：去中心化搜索服务器：自带索引、网页爬虫与站内搜索门户，节点间可交换索引组成点对点检索网络，也支持只查本地索引的隐私模式。 / B6 网页抓取→LLM 数据｜吸收路径：🅱
- **开发环境**：Maven / Gradle（JDK） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux、浏览器/Web、Windows（✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：sudo apt-get install openjdk-17-jdk-headless ant ｜ Build the Windows installer；README 佐证：sudo apt-get install openjdk-17-jdk-headless ant ｜ Build the Windows installer（✅README）

### 40. gondolin

- **仓库**：https://github.com/earendil-works/gondolin ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 2.6k
- **最近更新**：2026-12-09（10 天前，活跃）
- **状态**：活跃
- **能力点**：A4 B5 ｜ **归属**：B · 工具接入能力
- **项目详情**：Experimental Linux microvm setup with a TypeScript Control Plane as Agent Sandbox
- **核心能力特点**：能力拆解：B5 代码沙箱执行：本地 Linux microVM 沙箱：用 libkrun/QEMU 隔离代理生成的代码，并通过宿主侧策略控制网络与文件访问。 / A4 权限与审批门控｜吸收路径：🅱
- **开发环境**：cargo（Rust 工具链） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 41. sandbox-sdk

- **仓库**：https://github.com/cloudflare/sandbox-sdk ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 1.2k
- **最近更新**：2026-11-10（39 天前）
- **状态**：活跃
- **能力点**：B5 ｜ **归属**：B · 工具接入能力
- **项目详情**：Run sandboxed code environments on Cloudflare's edge network
- **核心能力特点**：能力拆解：B5 代码沙箱执行：Cloudflare 边缘网络上的沙箱 SDK｜吸收路径：🅱
- **开发环境**：Node.js + npm/pnpm（npm 包 sandbox-sdk） ｜ **版本要求**：Node.js >=24.11.0（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：`@changesets/changelog-github`、`@changesets/cli`、`@changesets/read`、`@cloudflare/workers-types`、`@types/node`、`knip`、`typescript`、`vite-plus`、`wrangler`、`zod`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 ${SANDBOX_TOOLS_IMAGE}、${UBUNTU_IMAGE}）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）（✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 42. crawly

- **仓库**：https://github.com/elixir-crawly/crawly ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 1.1k
- **最近更新**：2026-11-20（29 天前，活跃）
- **状态**：活跃
- **能力点**：B6 ｜ **归属**：B · 工具接入能力
- **项目详情**：Crawly, a high-level web crawling & scraping framework for Elixir.
- **核心能力特点**：能力拆解：B6 网页抓取→LLM 数据：Elixir 的高并发爬取框架｜吸收路径：🅱
- **开发环境**：（仓库无语言元数据，以官方仓库声明为准） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux、浏览器/Web、Windows、macOS（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker Compose 编排（含 books）；README 佐证：2. Works on GNU/Linux, Windows, macOS X, and BSD.；README 佐证：2. Works on GNU/Linux, Windows, macOS X, and BSD.（✅README + ✅实测（仓库 compose 文件））

### 43. coderunner

- **仓库**：https://github.com/instavm/coderunner ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 903
- **最近更新**：2026-11-27（22 天前，活跃）
- **状态**：活跃
- **能力点**：B5 ｜ **归属**：B · 工具接入能力
- **项目详情**：A local sandbox for your AI agents
- **核心能力特点**：能力拆解：B5 代码沙箱执行：本地 Agent 代码运行沙箱｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.13（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Apple 生态、命令行工具、macOS（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`fastmcp`、`openai-agents`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 coderunner、uploads）；README 佐证：Prerequisites:** Mac with macOS and Apple Silicon (M1/M2/M3/M4), Python 3.10+ ｜ CPU and memory limits can be set with installer options or the CODERUNNER_CPUS and CODERUNNER_MEMORY environment variables:；PyPI 官方包 coderunner 1.0（pip/uv 安装）；需配置 API Key/环境变量；README 佐证：Prerequisites:** Mac with macOS and Apple Silicon (M1/M2/M3/M4), Python 3.10+ ｜ CPU and memory limits can be set with installer options or the CODERUNNER_CPUS and CODERUNNER_MEMORY environment variables:（✅README + ✅实测（PyPI） + ✅实测（仓库 compose 文件） + 📘文档）

### 44. Craw4LLM

- **仓库**：https://github.com/cxcscmu/Craw4LLM ｜ **许可**：MIT ｜ **星标**：⭐ 668
- **最近更新**：2025-02-24（663 天前，停更风险）
- **状态**：停更663天
- **能力点**：B6 ｜ **归属**：B · 工具接入能力
- **项目详情**：Official repository for "Craw4LLM: Efficient Web Crawling for LLM Pretraining"
- **核心能力特点**：能力拆解：B6 网页抓取→LLM 数据：面向 LLM 语料的高效爬取（论文官方实现）｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：浏览器/Web（✅实测（GitHub topics））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：3. Download the DCLM fastText classifier（https://huggingface.co/mlfoundations/fasttext-oh-eli5/tree/main） to fasttext_scorers/.；README 佐证：3. Download the DCLM fastText classifier（https://huggingface.co/mlfoundations/fasttext-oh-eli5/tree/main） to fasttext_scorers/.（✅README）

### 45. markdown-crawler

- **仓库**：https://github.com/paulpierre/markdown-crawler ｜ **许可**：MIT ｜ **星标**：⭐ 481
- **最近更新**：2026-06-26（176 天前）
- **状态**：活跃
- **能力点**：B6 ｜ **归属**：B · 工具接入能力
- **项目详情**：A multithreaded 🕸️ web crawler that recursively crawls a website and creates a 🔽 markdown file for each page, designed for LLM RAG
- **核心能力特点**：能力拆解：B6 网页抓取→LLM 数据：多线程递归爬取并直接产出 Markdown｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.8（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：浏览器/Web（✅实测（GitHub topics））
- **运行环境 · 依赖项**：`authors`、`classifiers`、`beautifulsoup4`、`markdownify`、`requests`、`beautifulsoup4`、`markdownify`、`requests`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：pip install markdown-crawler ｜ pip install .；PyPI 官方包 markdown-crawler 0.0.9（pip/uv 安装）；README 佐证：pip install markdown-crawler（✅README + ✅实测（PyPI））

### 46. artadosearch

- **仓库**：https://github.com/Artado-Project/artadosearch ｜ **许可**：AGPL-3.0 ｜ **星标**：⭐ 198
- **最近更新**：2025-05-06（592 天前，停更风险）
- **状态**：停更592天
- **能力点**：B7 ｜ **归属**：B · 工具接入能力
- **项目详情**：Artado Search is open source, private and highly customizable search engine
- **核心能力特点**：能力拆解：B7 隐私元搜索：开源、可高度定制的私有搜索前端｜吸收路径：🅱
- **开发环境**：.NET SDK ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Android（📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：!Artado Search Logo（https://www.artadosearch.com/images/android-chrome-192x192.png） ｜ Support the ongoing development and maintenance of Artado by making a donation. Every contribution helps us stay independent and continue improving the platform.；README 佐证：!Artado Search Logo（https://www.artadosearch.com/images/android-chrome-192x192.png） ｜ Support the ongoing development and maintenance of Artado by making a donation. Every contribution helps us stay independent and continue improving the platform.（✅README）

### 47. code-interpreter

- **仓库**：https://github.com/LibreChat-AI/code-interpreter ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 167
- **最近更新**：2026-11-21（28 天前，活跃）
- **状态**：活跃
- **能力点**：B5 ｜ **归属**：B · 工具接入能力
- **项目详情**：Sandboxed code execution API for AI agents: powers LibreChat's Code Interpreter
- **核心能力特点**：能力拆解：B5 代码沙箱执行：LibreChat 的沙箱代码执行 API（Agent 取用）｜吸收路径：🅱
- **开发环境**：cargo（crates.io 包） ｜ **版本要求**：Rust ≥1.56（edition 2021）（✅实测（仓库 Cargo.toml edition=2021））
- **运行环境 · 系统平台**：macOS、Linux、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`prettier`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 api、file_server、minio、minio_data、redis）；README 佐证：**NsJail mode** (kvmEnabled: false): Direct NsJail sandboxing with Linux namespaces and cgroups ｜ The Images workflow（.github/workflows/images.yml） builds one linux/amd64；README 佐证：**NsJail mode** (kvmEnabled: false): Direct NsJail sandboxing with Linux namespaces and cgroups ｜ The Images workflow（.github/workflows/images.yml） builds one linux/amd64（✅README + ✅实测（仓库 compose 文件））

### 48. metasearch

- **仓库**：https://github.com/tiagozip/metasearch ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 120
- **最近更新**：2026-11-22（27 天前，活跃）
- **状态**：活跃
- **能力点**：B7 ｜ **归属**：B · 工具接入能力
- **项目详情**：search the web without slop. a pretty, fast, privacy-friendly metasearch engine.
- **核心能力特点**：能力拆解：B7 隐私元搜索：主打隐私与速度的元搜索引擎（无追踪）｜吸收路径：🅱
- **开发环境**：pip / uv / conda（PyPI 包 `metasearch`） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：`@brave-intl/challenge-bypass-ristretto-wasm@2.0.4`、`acorn@^8.15.0`、`elysia@^1.4.29`、`jose@^6.1.3`、`takumi-js@^1.8.7`、`@biomejs/biome`、`wrangler`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：PyPI 官方包 metasearch 5.1（pip/uv 安装）（✅实测（PyPI））

### 49. SearchWala

- **仓库**：https://github.com/SandeepAi369/SearchWala ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 52
- **最近更新**：2026-11-25（24 天前，活跃）
- **状态**：活跃
- **能力点**：B7 ｜ **归属**：B · 工具接入能力
- **项目详情**：Private meta-search, web scraper, and zero-dependency MCP server in Rust: 19 engines, consensus ranking, domain controls, full-page extraction, and cited AI answers. One binary, runs locally.
- **核心能力特点**：能力拆解：B7 隐私元搜索：私有元搜索 + 抓取 + 零依赖 MCP 服务｜吸收路径：🅱
- **开发环境**：cargo（crates.io 包 `searchwala`） ｜ **版本要求**：Rust ≥1.98（MSRV）（✅实测（仓库 Cargo.toml rust-version））
- **运行环境 · 系统平台**：Linux、命令行工具、服务端、MCP 服务端、可自托管、浏览器/Web、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`tokio`、`axum`、`tower-http`、`reqwest`、`wreq`、`wreq-util`、`serde`、`serde_json`、`scraper`、`encoding_rs`、`rs-trafilatura`、`dom_smoothie`（✅实测（仓库 Cargo.toml））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 rust:1-slim-trixie@sha256:3b199fd6db7d709274df56565b8f4003f9e30d7bfcff9d53148c86053b7855e2）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：and search needs no API key. Your LLM key stays in your browser. ｜ Chats, memory and voice；需配置 API Key/环境变量；README 佐证：and search needs no API key. Your LLM key stays in your browser. ｜ Chats, memory and voice（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile） + 📘文档）

<a id="grp-doc"></a>
## 文档转换、代码语义与终端工具（68 项）

> 「读文件」与「读代码」的一类：文件转 Markdown、Office 文档生成、AST 级语义代码工具与终端/文件工具集。对应《能力索引》**能力编号 B8 文件→Markdown、B9 Office 文档生成、B10 语义代码工具、B11 终端/文件工具集**。**选型要点**：通用文档抽取看 markitdown / univer；代码理解用 AST 结构化检索（ast-grep / GritQL / GitNexus）与语义级 LSP（Serena）。

### 1. anthropics/skills

- **仓库**：https://github.com/anthropics/skills ｜ **许可**：未检出 ｜ **星标**：⭐ 200.4k（较 11-20 +2832）
- **最近更新**：2026-11-16（33 天前）
- **状态**：活跃
- **能力点**：B9 F12 ｜ **归属**：B · 工具接入能力
- **项目详情**：Public repository for Agent Skills
- **核心能力特点**：能力拆解：B9/F12 官方Office技能｜吸收路径：🅳
- **开发环境**：无可运行环境（资源/文档仓库） ｜ **版本要求**：未检出（文档规范与技能集合类：协议规范 / 技能与指令集合 / 已退场仓库，无运行环境；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：文档规范与技能集合类）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：`anthropic`、`mcp`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：The frontmatter requires only two fields:；README 佐证：The frontmatter requires only two fields:（✅README）

### 2. markitdown

- **仓库**：https://github.com/microsoft/markitdown ｜ **许可**：MIT ｜ **星标**：⭐ 198.4k（较 11-20 +1504）
- **最近更新**：2026-11-07（42 天前）
- **状态**：专项来源 OCR
- **能力点**：B8 ｜ **归属**：B · 工具接入能力
- **项目详情**：任意 Office/PDF/图片/音频/网页 → Markdown 的统一转换器（LLM-friendly），插件化，可接 Azure Document Intelligence 做 OCR
- **核心能力特点**：接入成本最低（一个函数），生态覆盖最广；纯扫描件需外接 OCR，结构化版面能力弱于 docling/marker；能力拆解：B8 万能转Markdown｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.10–3.14；依赖约束 python=3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、ROS（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics））
- **运行环境 · 依赖项**：`certifi`、`magika`（✅实测（PyPI requires_dist））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 python:3.13-slim-trixie）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：MarkItDown requires Python 3.10 through 3.14. It is recommended to use a virtual environment to avoid dependency conflicts. ｜ uv venv --python=3.12 .venv；PyPI 官方包 markitdown 0.1.9（pip/uv 安装）；需配置 API Key/环境变量；README 佐证：MarkItDown requires Python 3.10 through 3.14. It is recommended to use a virtual environment to avoid dependency conflicts. ｜ uv venv --python=3.12 .venv（✅README + ✅实测（Dockerfile） + ✅实测（PyPI） + ✅实测（仓库 Dockerfile） + 📘文档）

### 3. CodeGraph

- **仓库**：https://github.com/colbymchenry/codegraph ｜ **许可**：MIT ｜ **星标**：⭐ 80.1k
- **最近更新**：2026-12-13（6 天前，活跃）
- **状态**：活跃
- **能力点**：A7 B10 ｜ **归属**：B · 工具接入能力
- **项目详情**：Pre-indexed code knowledge graph, auto syncs on code changes, for Claude Code, Codex, Gemini, Cursor, OpenCode, AntiGravity, Kiro, CoPilot, and Hermes Agent — fewer tokens, fewer tool calls, 100% local
- **核心能力特点**：能力拆解：B10 语义代码工具：本地代码知识图谱：Rust 内核预先索引全仓并在文件变更时自动增量同步，以 MCP 服务接入 Claude Code、Codex、Cursor 等 Agent，按需取「外科式」上下文以减少 token 与工具调用，全流程不出本机 / A7 上下文压缩与仓库级上下文｜吸收路径：🅲
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux、Windows、macOS、iOS（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：SQLite（📘文档）
- **运行环境 · 部署要求**：README 佐证：The CodeGraph platform is coming** — for every PR, know exactly what to test, what could break, which flows are affected, and whether business logic is compromised. ｜ Mixed iOS / React Native / Expo bridging（#mixed-ios--react-native--expo-bridging）；需配置 API Key/环境变量；README 佐证：The CodeGraph platform is coming** — for every PR, know exactly what to test, what could break, which flows are affected, and whether business logic is compromised. ｜ Mixed iOS / React Native / Expo bridging（#mixed-ios--react-native--expo-bridging）（✅README + 📘文档）

### 4. CLI-Anything

- **仓库**：https://github.com/HKUDS/CLI-Anything ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 73.0k
- **最近更新**：2026-11-20（29 天前，活跃）
- **状态**：活跃
- **能力点**：B11 F12 ｜ **归属**：B · 工具接入能力
- **项目详情**："CLI-Anything: Making ALL Software Agent-Native" -- CLI-Hub: https://clianything.cc/
- **核心能力特点**：能力拆解：B11 终端/文件工具集：把各类软件改造成 Agent 可用命令行工具的 CLI harness 集合与注册中心：覆盖 Obsidian、Joplin、Calibre、LibreOffice、n8n 等，配 SKILL.md 技能供编码 Agent 安装，cli-hub 统一浏览、安装、管理社区构建的 CLI / F12 技能包/插件生态｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.10–3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Windows（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：CUDA/ROCm 加速环境（📘文档）
- **运行环境 · 部署要求**：README 佐证：**2026-05-23** 📝 **Obsidian Agent CLI** was proposed for the public registry (#307), bringing a PyPI-installed Obsidian automation CLI with persistent agent memory workflows and a pinned skill link. ｜ **2026-03-25** 🎮 **RenderDoc CLI** merged for GPU frame capture analysis. FreeCAD updated for v1.1. Blender EEVEE engine name corrected. Zoom token permissions hardened.；README 佐证：**2026-05-23** 📝 **Obsidian Agent CLI** was proposed for the public registry (#307), bringing a PyPI-installed Obsidian automation CLI with persistent agent memory workflows and a pinned skill link. ｜ **2026-03-25** 🎮 **RenderDoc CLI** merged for GPU frame capture analysis. FreeCAD updated for v1.1. Blender EEVEE engine name corrected. Zoom token permissions hardened.（✅README）

### 5. warp

- **仓库**：https://github.com/warpdotdev/warp ｜ **许可**：AGPL-3.0 ｜ **星标**：⭐ 66.3k
- **最近更新**：2026-12-13（6 天前，活跃）
- **状态**：活跃
- **能力点**：A1 A10 B11 ｜ **归属**：B · 工具接入能力
- **项目详情**：Warp is an agentic development environment, born out of the terminal.
- **核心能力特点**：能力拆解：B11 终端/文件工具集：Rust 编写、从终端起家的 Agent 化开发环境：自带编码 Agent，也可接入 Claude Code、Codex、Gemini CLI 等 CLI Agent；客户端代码以 AGPL v3 开源，并提供 Warp Factories——用代码定义、可部署在任意模型或 harness 上的云端软件工厂。 / A1 工具调用循环 / A10 多代理编排｜吸收路径：🅱
- **开发环境**：cargo（Rust 工具链） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：macOS、Linux、WebAssembly、CUDA/ROCm（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（GitHub topics））
- **运行环境 · 依赖项**：`ai`、`ai_types`、`app-installation-detection`、`asset_cache`、`asset_macro`、`build_cache`、`channel_versions`、`command`、`cloud_objects`、`cloud_object_client`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 archlinux:base-devel）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：You can download Warp（https://www.warp.dev/download） and read our docs（https://docs.warp.dev/） for platform-specific instructions. ｜ ./script/bootstrap   # platform-specific setup；README 佐证：You can download Warp（https://www.warp.dev/download） and read our docs（https://docs.warp.dev/） for platform-specific instructions. ｜ ./script/bootstrap   # platform-specific setup（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 6. codebase-memory-mcp

- **仓库**：https://github.com/DeusData/codebase-memory-mcp ｜ **许可**：MIT ｜ **星标**：⭐ 49.2k
- **最近更新**：2026-11-27（22 天前，活跃）
- **状态**：活跃
- **能力点**：B10 B11 ｜ **归属**：B · 工具接入能力
- **项目详情**：Local code intelligence for developers and AI agents. Connect code, docs and infrastructure in a persistent graph, with CBM Lens, MCP tools, agent integrations and change-aware test selection.
- **核心能力特点**：能力拆解：B10/B11 本地代码图谱 + MCP：给 Agent 的代码结构记忆与语义检索（4.9 万⭐）｜吸收路径：🅲
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：macOS、Linux、Windows、命令行工具、服务端、MCP 服务端、容器化、Kubernetes（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`build`、`certifi`、`cffi`、`charset-normalizer`、`cryptography`、`docutils`、`id`、`idna`、`jaraco-classes`、`jaraco-context`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 debian:bookworm-slim、ubuntu:noble@sha256:4fbb8e6a8395de5a7550b33509421a2bafbc0aab6c06ba2cef9ebffbc7092d90）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：codebase-memory-mcp: local code intelligence for AI agents via MCP ｜ Why codebase-memory-mcp；PyPI 官方包 codebase-memory-mcp 0.12.1（pip/uv 安装）；README 佐证：codebase-memory-mcp: local code intelligence for AI agents via MCP ｜ Why codebase-memory-mcp（✅README + ✅实测（Dockerfile） + ✅实测（PyPI） + ✅实测（仓库 Dockerfile））

### 7. GitNexus

- **仓库**：https://github.com/abhigyanpatwari/GitNexus ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 48.9k
- **最近更新**：2026-11-27（22 天前，活跃）
- **状态**：活跃
- **能力点**：B10 ｜ **归属**：B · 工具接入能力
- **项目详情**：GitNexus: The Zero-Server Code Intelligence Engine
- **核心能力特点**：能力拆解：B10 零服务端代码智能引擎：仓库结构索引 + 语义检索（4.9 万⭐）｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.12–3.13（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Windows、浏览器/Web（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`@ladybugdb/core`、`@modelcontextprotocol/sdk`、`@scarf/scarf`、`busboy`、`chokidar`、`cli-progress`、`commander`、`cors`（✅实测（npm dependencies））
- **运行环境 · 部署要求**：Docker Compose 编排（含 gitnexus-data、gitnexus-server、gitnexus-web）；README 佐证：Requires **Node.js 22.18+ on 22.x, or 24.11+**. See platform requirements（gitnexus/README.md#requirements） ｜ for Linux and Windows native dependencies.；npm 包 gitnexus 1.6.12；README 佐证：Requires **Node.js 22.18+ on 22.x, or 24.11+**. See platform requirements（gitnexus/README.md#requirements） ｜ for Linux and Windows native dependencies.（✅README + ✅实测（npm） + ✅实测（仓库 compose 文件））

### 8. pandoc

- **仓库**：https://github.com/jgm/pandoc ｜ **许可**：GPL-2.0 ｜ **星标**：⭐ 47.3k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：B8 B9 ｜ **归属**：B · 工具接入能力
- **项目详情**：Universal markup converter
- **核心能力特点**：能力拆解：B8 文件→Markdown：通用标记转换器：Haskell 库兼命令行工具，可在多种标记与文档格式之间互转，覆盖 Markdown、DOCX、EPUB、LaTeX 与幻灯片等。 / B9 Office 文档生成｜吸收路径：🅰
- **开发环境**：（仓库无语言元数据，以官方仓库声明为准） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 9. next-ai-draw-io

- **仓库**：https://github.com/DayuanJiang/next-ai-draw-io ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 37.5k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：B9 ｜ **归属**：B · 工具接入能力
- **项目详情**：Draw and edit draw.io diagrams by chatting with an AI. Web app, desktop app, and an MCP server for Claude Code, Cursor, Codex and VS Code.
- **核心能力特点**：能力拆解：B9 Office 文档生成：对话式 draw.io 图表生成：一句话/截图/PDF/代码生成架构图、流程图、时序图，内置 AWS/Azure/GCP/Kubernetes 图标库，每次 AI 修改成版本卡可对比回滚，并发布 MCP 服务端供编码 Agent 调用｜吸收路径：🅲
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux、Windows、Electron 桌面、命令行工具、服务端、MCP 服务端、macOS、浏览器/Web（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`@ai-sdk/amazon-bedrock@^4.0.191`、`@ai-sdk/anthropic@^3.0.127`、`@ai-sdk/azure@^3.0.133`、`@ai-sdk/deepseek@^2.0.71`、`@ai-sdk/google@^3.0.130`、`@ai-sdk/google-vertex@^4.0.210`、`@ai-sdk/openai@^3.0.124`、`@ai-sdk/openai-compatible@^2.0.81`、`@ai-sdk/react@^3.0.303`、`@aihubmix/ai-sdk-provider@^2.2.1`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 next-ai-draw-io）；README 佐证：Available as a web app, a desktop app for Windows, macOS and Linux, and an MCP server for AI agents such as Claude Code, Cursor and VS Code. ｜ Architecture diagrams, flowcharts, sequence diagrams and more from one sentence, with built-in AWS, Azure, GCP and Kubernetes icon libraries；需配置 API Key/环境变量；README 佐证：Available as a web app, a desktop app for Windows, macOS and Linux, and an MCP server for AI agents such as Claude Code, Cursor and VS Code. ｜ Architecture diagrams, flowcharts, sequence diagrams and more from one sentence, with built-in AWS, Azure, GCP and Kubernetes icon libraries（✅README + ✅实测（仓库 compose 文件） + 📘文档）

### 10. OfficeCLI (iOfficeAI)

- **仓库**：https://github.com/iOfficeAI/OfficeCLI ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 34.0k
- **最近更新**：2026-12-08（11 天前，活跃）
- **状态**：活跃
- **能力点**：B9 F12 ｜ **归属**：B · 工具接入能力
- **项目详情**：OfficeCLI is the first and best Office suite purpose-built for AI agents to read, edit, and automate Word, Excel, and PowerPoint files. Free, open-source, single binary, no Office installation required.
- **核心能力特点**：能力拆解：B9 Office 文档生成：面向 AI Agent 的 Office 命令行套件：单二进制免装 Office 读写 Word/Excel/PowerPoint，路径式元素级增删改，内置渲染引擎让 Agent 看到渲染结果形成修复闭环，自动装 skill 到各编码 Agent / F12 技能包/插件生态｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、命令行工具、Windows、macOS（✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 mcr.microsoft.com/dotnet/sdk:10.0）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：Option B — CLI:** Download the binary for your platform from GitHub Releases（https://github.com/iOfficeAI/OfficeCLI/releases）, then run: ｜ 1. Install (macOS / Linux) — or: brew install officecli / npm install -g @officecli/officecli；README 佐证：Option B — CLI:** Download the binary for your platform from GitHub Releases（https://github.com/iOfficeAI/OfficeCLI/releases）, then run: ｜ 1. Install (macOS / Linux) — or: brew install officecli / npm install -g @officecli/officecli（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 11. Univer

- **仓库**：https://github.com/dream-num/univer ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 31.8k（较 11-20 +1431）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：B9 ｜ **归属**：B · 工具接入能力
- **项目详情**：Build your own AI office with Univer Office SDK. Bring editing, calculation, collaboration, and file processing into your product for people and AI agents. Built on an extensible open-source core.
- **核心能力特点**：能力拆解：B9 办公内核+AI｜吸收路径：🅰🇨🇳
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.15（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`@amamo/verso`、`@antfu/eslint-config`、`@commitlint/cli`、`@commitlint/config-conventional`、`@eslint-react/eslint-plugin`、`@eslint/compat`、`@types/node`、`@types/react`、`@types/react-dom`、`@univerjs-infra/shared`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：pnpm add @univerjs/presets @univerjs/preset-sheets-core ｜ pnpm add @univerjs/core @univerjs/design @univerjs/docs @univerjs/docs-ui \；npm 包 @univerjs/icons 1.50.3；README 佐证：pnpm add @univerjs/presets @univerjs/preset-sheets-core ｜ pnpm add @univerjs/core @univerjs/design @univerjs/docs @univerjs/docs-ui \（✅README + ✅实测（npm））

### 12. serena

- **仓库**：https://github.com/oraios/serena ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 31.7k（较 11-20 +191）
- **最近更新**：2026-11-24（25 天前，活跃）
- **状态**：活跃
- **能力点**：A7 B10 ｜ **归属**：B · 工具接入能力
- **项目详情**：A powerful MCP toolkit for coding, providing semantic retrieval and editing capabilities - the IDE for your agent
- **核心能力特点**：能力拆解：B10/A7 LSP语义工具｜吸收路径：🅲
- **开发环境**：pip / uv / conda（Python 包），构建后端 hatchling ｜ **版本要求**：>=3.11, <3.15（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、服务端、MCP 服务端、Android（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`authors`、`license-files`、`classifiers`、`requests`、`overrides`、`python-dotenv`、`mcp`、`click`、`flask`、`sensai-utils`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 serena）；README 佐证：Learn more（https://oraios.github.io/serena/01-about/035_tools.html#serena-s-repl-code-execution-based-interface） ｜ about the new interface and how to configure it（https://oraios.github.io/serena/02-usage/050_configuration.html#agent-interfaces）.；README 佐证：Learn more（https://oraios.github.io/serena/01-about/035_tools.html#serena-s-repl-code-execution-based-interface） ｜ about the new interface and how to configure it（https://oraios.github.io/serena/02-usage/050_configuration.html#agent-interfaces）.（✅README + ✅实测（仓库 compose 文件））

### 13. Resume-Matcher

- **仓库**：https://github.com/srbhr/Resume-Matcher ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 29.6k
- **最近更新**：2026-12-11（8 天前，活跃）
- **状态**：活跃
- **能力点**：B9 ｜ **归属**：B · 工具接入能力
- **项目详情**：The #1 AI Harness for Building Resumes, PDFs, Cover Letters & more, locally with 100+ LLMs support.
- **核心能力特点**：能力拆解：B9 Office 文档生成：本地自托管 AI 简历定制工具：上传主简历与职位描述生成定制内容与求职信，ATS 评分为纯代码不调用大模型，pdfminer 模拟 ATS 解析，支持多模型供应商与 MCP 服务端｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux、Windows、macOS、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`fastapi`、`uvicorn`、`python-multipart`、`pydantic`、`pydantic-settings`、`tinydb`、`sqlalchemy`、`aiosqlite`、`psycopg`、`cryptography`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 node:26.13.1-bookworm、python:3.14-slim-bookworm）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：**You choose the model.** Bring an API key for OpenAI, Anthropic, Gemini, DeepSeek, OpenRouter or Groq, or run a local model with Ollama so your resume never leaves the machine. ｜ Platform  | Link                                   |；需配置 API Key/环境变量；README 佐证：**You choose the model.** Bring an API key for OpenAI, Anthropic, Gemini, DeepSeek, OpenRouter or Groq, or run a local model with Ollama so your resume never leaves the machine. ｜ Platform  | Link                                   |（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile） + 📘文档）

### 14. cmux

- **仓库**：https://github.com/manaflow-ai/cmux ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 29.2k
- **最近更新**：2026-12-13（6 天前，活跃）
- **状态**：活跃
- **能力点**：B11 ｜ **归属**：B · 工具接入能力
- **项目详情**：Open source Ghostty-based macOS terminal with vertical tabs and notifications for AI coding agents. Built for multitasking, organization, and programmability.
- **核心能力特点**：能力拆解：B11 终端/文件工具集：cmux：基于 Ghostty 的 macOS 原生终端，面向并行跑编码 Agent：纵向标签页，Agent 需要介入时窗格亮蓝环并汇总通知，侧栏显示 Git 分支与 PR 状态，提供 CLI 与 socket API 可脚本化，一条命令拉起 Claude Code 团队模式｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.9–3.12.8（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、命令行工具、macOS（✅实测（CI 矩阵） + ✅实测（GitHub topics））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 15. anydoc

- **仓库**：https://github.com/firecrawl/anydoc ｜ **许可**：MIT ｜ **星标**：⭐ 24.0k
- **最近更新**：2026-11-18（31 天前）
- **状态**：活跃
- **能力点**：B8 F12 ｜ **归属**：B · 工具接入能力
- **项目详情**：Convert Word, PowerPoint, Excel, OpenDocument, RTF, EPUB, CSV, and PDF to clean Markdown. Built in Rust, with Node.js and Python bindings.
- **核心能力特点**：能力拆解：B8 文件→Markdown：Rust 文档转 Markdown 库：办公文档、电子书与 PDF 统一转成洁净标记文本，毫秒级完成，另带 Python、Node 与浏览器绑定及代理技能。 / F12 技能包/插件生态｜吸收路径：🅰
- **开发环境**：cargo（crates.io 包 None） ｜ **版本要求**：Rust ≥1.88（MSRV）（✅实测（仓库 Cargo.toml））
- **运行环境 · 系统平台**：Linux、浏览器/Web（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`docling`、`unstructured`、`markitdown`、`pymupdf`、`requests`、`markdownify`、`insta`、`sha2`、`cfb`、`csv`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：Try it in your browser（https://firecrawl.github.io/anydoc/）**: the demo page runs the library as WebAssembly, so files are converted locally and never leave your machine. ｜ npx downloads the prebuilt binary for your platform on first run. For a permanent anydoc command, install globally with npm install -g @firecrawl/anydoc. Run anydoc --help for all options.；需配置 API Key/环境变量；README 佐证：Try it in your browser（https://firecrawl.github.io/anydoc/）**: the demo page runs the library as WebAssembly, so files are converted locally and never leave your machine. ｜ npx downloads the prebuilt binary for your platform on first run. For a permanent anydoc command, install globally with npm install -g @firecrawl/anydoc. Run anydoc --help for all options.（✅README + 📘文档）

### 16. waveterm

- **仓库**：https://github.com/wavetermdev/waveterm ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 22.8k
- **最近更新**：2026-12-11（8 天前，活跃）
- **状态**：活跃
- **能力点**：B11 F5 ｜ **归属**：B · 工具接入能力
- **项目详情**：An open-source, AI-integrated, cross-platform terminal for seamless workflows
- **核心能力特点**：能力拆解：B11 终端/文件工具集：AI 集成的跨平台终端：终端块、编辑器与预览可拖拽编排，SSH 会话断线自愈，内置助手读终端输出并执行文件操作。 / F5 个人助理网关｜吸收路径：🅱
- **开发环境**：go modules ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Linux、Windows、macOS（✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：Secure secret storage using native system backends - store API keys and credentials locally, access them across SSH sessions ｜ **BYOK Support**: Bring your own API keys for OpenAI, Claude, Gemini, Azure, and other providers；需配置 API Key/环境变量；README 佐证：Secure secret storage using native system backends - store API keys and credentials locally, access them across SSH sessions ｜ **BYOK Support**: Bring your own API keys for OpenAI, Claude, Gemini, Azure, and other providers（✅README + 📘文档）

### 17. excelize

- **仓库**：https://github.com/qax-os/excelize ｜ **许可**：BSD-3-Clause ｜ **星标**：⭐ 21.2k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：B9 ｜ **归属**：B · 工具接入能力
- **项目详情**：Go language library for reading and writing Microsoft Excel™ (XLAM / XLSM / XLSX / XLTM / XLTX) spreadsheets
- **核心能力特点**：能力拆解：B9 Office 文档生成：Go 语言 Excel 库：纯 Go 实现，可读写 XLSM、XLSX 等电子表格文件，支持图表与图片等复杂组件，适合服务端程序化生成与解析表格。｜吸收路径：🅰
- **开发环境**：go modules ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：ROS（✅实测（GitHub topics））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 18. gitdiagram

- **仓库**：https://github.com/ahmedkhaleel2004/gitdiagram ｜ **许可**：MIT ｜ **星标**：⭐ 19.9k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：B1 B10 ｜ **归属**：B · 工具接入能力
- **项目详情**：Visualize any GitHub codebase: free interactive architecture diagrams and one-minute explainer videos. Replace 'hub' with 'diagram' in any GitHub URL.
- **核心能力特点**：能力拆解：B10 语义代码工具：GitDiagram：输入 GitHub 仓库即生成可交互架构图与流式讲解，点击组件跳转源码，可导出 PNG 或 Mermaid；把 URL 里的 hub 换成 diagram 即可用，另提供远程 MCP 与图表 Markdown 版供 Agent 读取，新增约一分钟解说视频 / B1 MCP 服务端开发｜吸收路径：🅲
- **开发环境**：Node.js + npm/pnpm（npm 包 gitdiagram） ｜ **版本要求**：Node.js 22.x（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：Linux、命令行工具（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics））
- **运行环境 · 依赖项**：`@anthropic-ai/sdk@^1.17.0`、`@aws-sdk/client-s3@^3.1185.0`、`@aws-sdk/s3-request-presigner@^3.1185.0`、`@modelcontextprotocol/ext-apps@2.0.4`、`@modelcontextprotocol/server@^2.4.0`、`@radix-ui/react-dialog@^1.3.3`、`@radix-ui/react-tooltip@^1.4.3`、`@smithy/fetch-http-handler@5.8.1`、`clsx@^2.1.1`、`dompurify@^3.5.1`、Redis（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 node:22-bookworm-slim、oven/bun:1.3.14-slim）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：Requires Bun（https://bun.sh/）, Cloudflare R2, a Redis-compatible HTTP endpoint, and an OpenAI or OpenRouter API key. See the setup guide（docs/dev-setup.md） for prerequisites and configuration.；需配置 API Key/环境变量；README 佐证：Requires Bun（https://bun.sh/）, Cloudflare R2, a Redis-compatible HTTP endpoint, and an OpenAI or OpenRouter API key. See the setup guide（docs/dev-setup.md） for prerequisites and configuration.（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile） + 📘文档）

### 19. docuseal

- **仓库**：https://github.com/docusealco/docuseal ｜ **许可**：AGPL-3.0 ｜ **星标**：⭐ 19.4k
- **最近更新**：2026-12-14（5 天前，活跃）
- **状态**：活跃
- **能力点**：B9 ｜ **归属**：B · 工具接入能力
- **项目详情**：Open source DocuSign alternative. Create, fill, and sign digital documents ✍️
- **核心能力特点**：能力拆解：B9 Office 文档生成：开源电子签署平台：用所见即所得编辑器为 PDF 建立表单字段，支持多签署方在线填写与签名，并含签名校验、邮件通知与 API、Webhook 集成。｜吸收路径：🅲
- **开发环境**：（仓库无语言元数据，以官方仓库声明为准） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：可自托管、浏览器/Web（✅实测（GitHub topics））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 20. deepwiki-open

- **仓库**：https://github.com/AsyncFuncAI/deepwiki-open ｜ **许可**：MIT ｜ **星标**：⭐ 18.6k
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：B10 ｜ **归属**：B · 工具接入能力
- **项目详情**：Open Source DeepWiki: AI-Powered Wiki Generator for GitHub/Gitlab/Bitbucket Repositories. Join the discord: https://discord.gg/gMwThUMeme
- **核心能力特点**：能力拆解：B10 语义代码工具：DeepWiki-Open：开源 DeepWiki 替代品，输入 GitHub、GitLab、BitBucket 仓库名即自动分析结构、生成文档与可视化图表，并整理成可导航 wiki，附代码导览图；需自备模型服务商密钥，提供 Docker 与 Helm 部署｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：命令行工具、可自托管（✅实测（GitHub topics））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 21. ast-grep

- **仓库**：https://github.com/ast-grep/ast-grep ｜ **许可**：MIT ｜ **星标**：⭐ 16.7k
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：B10 B11 ｜ **归属**：B · 工具接入能力
- **项目详情**：⚡A CLI tool for code structural search, lint and rewriting. Written in Rust
- **核心能力特点**：能力拆解：B10/B11 基于 AST 的结构化代码搜索/重构（正则的替代）｜吸收路径：🅳读源码
- **开发环境**：cargo（crates.io 包 ast-grep） ｜ **版本要求**：Rust ≥1.90.0（MSRV）（✅实测（仓库 Cargo.toml））
- **运行环境 · 系统平台**：macOS、Linux、Windows（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`authors`、`maintainers`、`license`、`keywords`、`classifiers`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：Installing from npm requires Node.js 20 or later. ｜ npm install --global @ast-grep/cli；README 佐证：Installing from npm requires Node.js 20 or later. ｜ npm install --global @ast-grep/cli（✅README）

### 22. banana-slides

- **仓库**：https://github.com/Anionex/banana-slides ｜ **许可**：AGPL-3.0 ｜ **星标**：⭐ 16.2k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：B9 ｜ **归属**：B · 工具接入能力
- **项目详情**：一站式原生AI PPT生成应用，几分钟内生成一套幻灯片; 支持上传任意模板图片，上传任意素材&智能解析，一句话/大纲/页面描述自动生成PPT，口头修改指定区域、一键导出可编辑ppt、视频等 - An AI-native slides generator based on nano banana/gpt-image🏞️
- **核心能力特点**：能力拆解：B9 Office 文档生成：图像生成模型驱动的原生 AI PPT 应用：一句话/大纲/素材解析生成幻灯片，逐页模板绑定、框选修改指定区域、导出可编辑 PPTX 与讲解视频，支持多家生图供应商｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.10–3.12；依赖约束 aff=17EC（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Windows、macOS、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 ${DOCKER_REGISTRY:-}node:18-alpine、${DOCKER_REGISTRY:-}python:3.10-slim）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：<p>感谢 <a href="https://aihubmix.com/?aff=17EC">AIHubMix</a> 赞助本项目！AIHubMix 是稳定、高并发的 AI 大模型 API 聚合平台，一个 API Key 即可接入 Claude、GPT、Gemini、DeepSeek 等主流模型，兼容多种协议。</p> ｜ **[2026-07-11]**：0.9.0 候选版本 2 发布，包含 RC1 的全部能力，并修复 Windows 桌面端可编辑 PPTX 的 MinerU 目录不一致、讲解视频 FFprobe 路径错误；一键下载并安装（https://github.com/Anionex/banana-slides/releases/tag/v0.9.0-rc.2）；需配置 API Key/环境变量；README 佐证：<p>感谢 <a href="https://aihubmix.com/?aff=17EC">AIHubMix</a> 赞助本项目！AIHubMix 是稳定、高并发的 AI 大模型 API 聚合平台，一个 API Key 即可接入 Claude、GPT、Gemini、DeepSeek 等主流模型，兼容多种协议。</p> ｜ **[2026-07-11]**：0.9.0 候选版本 2 发布，包含 RC1 的全部能力，并修复 Windows 桌面端可编辑 PPTX 的 MinerU 目录不一致、讲解视频 FFprobe 路径错误；一键下载并安装（https://github.com/Anionex/banana-slides/releases/tag/v0.9.0-rc.2）（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile） + 📘文档）

### 23. showdown

- **仓库**：https://github.com/showdownjs/showdown ｜ **许可**：MIT ｜ **星标**：⭐ 14.9k
- **最近更新**：2026-11-16（33 天前）
- **状态**：活跃
- **能力点**：B8 ｜ **归属**：B · 工具接入能力
- **项目详情**：A bidirectional Markdown to HTML to Markdown converter written in Javascript
- **核心能力特点**：能力拆解：B8 文件→Markdown：Markdown 与 HTML 双向转换库：可在浏览器端或 Node.js 服务端运行，既能把 Markdown 转成 HTML，也能把 HTML 转回 Markdown。｜吸收路径：🅰
- **开发环境**：Node.js + npm / pnpm ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 24. genoffice

- **仓库**：https://github.com/genspark-ai/genoffice ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 14.6k
- **最近更新**：2026-12-13（6 天前，活跃）
- **状态**：活跃
- **能力点**：B9 F12 ｜ **归属**：B · 工具接入能力
- **项目详情**：Free, open-source AI Office suite: Docs, Sheets, Slides, PDF, Markdown and HTML editors with a built-in AI agent, plus a genoffice CLI and agent skill so Claude Code, Codex and Cursor can create and edit real .docx/.xlsx/.pptx files locally. Bring your own key. macOS, Windows & Linux.
- **核心能力特点**：能力拆解：B9 Office 文档生成：开源 AI Office 套件：编辑真实 docx/xlsx/pptx 且只重写改动字节保留其余，AI 编辑以修订与 diff 呈现可一键回滚，附 genoffice CLI 与 skill 供编码 Agent 本地读写 Office 文件 / F12 技能包/插件生态｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux、命令行工具、ROS、Windows、macOS（✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：GenOffice is a free, open-source alternative to Microsoft Office for macOS, ｜ Windows and Linux. It opens and saves native .docx, .xlsx and .pptx；README 佐证：GenOffice is a free, open-source alternative to Microsoft Office for macOS, ｜ Windows and Linux. It opens and saves native .docx, .xlsx and .pptx（✅README）

### 25. worktrunk

- **仓库**：https://github.com/max-sixty/worktrunk ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 13.0k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：B11 ｜ **归属**：B · 工具接入能力
- **项目详情**：Worktrunk is a CLI for Git worktree management, designed for parallel AI agent workflows
- **核心能力特点**：能力拆解：B11 终端/文件工具集：Worktrunk（命令 wt）：面向并行跑编码 Agent 的 Git worktree 管理命令行，switch、remove、list 三个核心命令让 worktree 像分支一样好用；带创建与合并钩子、合并清理一步到位、写时复制共享构建缓存、按 diff 生成提交信息｜吸收路径：🅰
- **开发环境**：cargo（crates.io 包 None） ｜ **版本要求**：Rust ≥1.99（MSRV）（✅实测（仓库 Cargo.toml））
- **运行环境 · 系统平台**：Linux、Windows、macOS（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`anyhow`、`anstream`、`anstyle`、`ansi-str`、`color-print`、`askama`、`chrono`、`clap`、`clap_complete`、`crossbeam-channel`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：Homebrew (macOS & Linux):** ｜ brew install worktrunk && wt config shell install；README 佐证：Homebrew (macOS & Linux):** ｜ brew install worktrunk && wt config shell install（✅README）

### 26. LLM

- **仓库**：https://github.com/simonw/llm ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 13.0k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：A9 B11 ｜ **归属**：B · 工具接入能力
- **项目详情**：Access large language models from the command-line
- **核心能力特点**：能力拆解：B11 终端/文件工具集：llm：命令行与 Python 库统一调用几十家云端模型和本地模型，每次提示与回复自动写入 SQLite 便于检索回放；支持模板与片段、向量嵌入、按 schema 抽取结构化数据、工具调用，可用插件扩展供应商与功能。 / A9 结构化输出与护栏｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.11（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`readme`、`authors`、`classifiers`、`click`、`condense-json`、`openai`、`click-default-group`、`sqlite-utils`、`pydantic`、`typing-extensions`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：pip install llm ｜ brew install llm；需配置 API Key/环境变量；README 佐证：pip install llm ｜ brew install llm（✅README + 📘文档）

### 27. claude-context

- **仓库**：https://github.com/zilliztech/claude-context ｜ **许可**：MIT ｜ **星标**：⭐ 12.8k
- **最近更新**：2026-11-24（25 天前，活跃）
- **状态**：活跃
- **能力点**：A7 B10 ｜ **归属**：B · 工具接入能力
- **项目详情**：Code search MCP for Claude Code. Make entire codebase the context for any coding agent.
- **核心能力特点**：能力拆解：B10 语义代码工具：Claude Context：Zilliz 出品的代码语义检索 MCP 插件，把整库代码经 OpenAI 嵌入存入 Milvus 向量库，Claude Code、Codex、Cursor 等按需检索相关片段进上下文，免去多轮目录探索，适合大型代码库省 token / A7 上下文压缩与仓库级上下文｜吸收路径：🅲
- **开发环境**：Node.js + npm/pnpm（npm 包 claude-context） ｜ **版本要求**：Node.js >=20.0.0；依赖约束 utm_campaign=2507-codecontext-readme、Node.js>=20.0.0（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：Linux、命令行工具（✅实测（CI 矩阵） + ✅实测（GitHub topics））
- **运行环境 · 依赖项**：`@types/node`、`@typescript-eslint/eslint-plugin`、`@typescript-eslint/parser`、`assert`、`browserify-zlib`、`eslint`、`os-browserify`、`rimraf`、`stream-http`、`tree-sitter-cli`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：Claude Context needs a vector database. You can sign up（https://cloud.zilliz.com/signup?utm_source=github&utm_medium=referral&utm_campaign=2507-codecontext-readme） on Zilliz Cloud to get an API key. ｜ !（assets/signup_and_get_apikey.png）；需配置 API Key/环境变量；README 佐证：Claude Context needs a vector database. You can sign up（https://cloud.zilliz.com/signup?utm_source=github&utm_medium=referral&utm_campaign=2507-codecontext-readme） on Zilliz Cloud to get an API key. ｜ !（assets/signup_and_get_apikey.png）（✅README + 📘文档）

### 28. shell_gpt

- **仓库**：https://github.com/TheR1D/shell_gpt ｜ **许可**：MIT ｜ **星标**：⭐ 12.3k（较 11-20 +12）
- **最近更新**：2026-07-02（170 天前）
- **状态**：活跃
- **能力点**：B11 ｜ **归属**：B · 工具接入能力
- **项目详情**：A command-line productivity tool powered by AI large language models like GPT-5, will help you accomplish your tasks faster and more efficiently.
- **核心能力特点**：能力拆解：B11 终端命令助手｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 hatchling ｜ **版本要求**：>=3.10（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、命令行工具、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`keywords`、`authors`、`dynamic`、`classifiers`、`openai`、`typer`、`click`、`rich`、`distro`、`pyreadline3`、`distro`、`openai`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 python:3-slim）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：pip install shell-gpt ｜ Error Detected: Memory allocation failed at line 12.；PyPI 官方包 shell_gpt 1.5.1（pip/uv 安装）；需配置 API Key/环境变量；README 佐证：pip install shell-gpt ｜ Error Detected: Memory allocation failed at line 12.（✅README + ✅实测（Dockerfile） + ✅实测（PyPI） + ✅实测（仓库 Dockerfile） + 📘文档）

### 29. presenton

- **仓库**：https://github.com/presenton/presenton ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 12.1k（较 11-20 +75）
- **最近更新**：2026-11-23（26 天前，活跃）
- **状态**：活跃
- **能力点**：B9 ｜ **归属**：B · 工具接入能力
- **项目详情**：Open-Source AI Presentation Generator and API (Gamma, Canva, Beautiful AI, Decktopus, Presentations AI Alternative)
- **核心能力特点**：能力拆解：B9 PPT生成 API｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.11（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Windows、macOS、浏览器/Web、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`@llamaindex/liteparse@^1.5.2`、`sharp@^0.35.5`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 development、development-gpu、presenton_document_extraction_liteparse、presenton_presentation_export、presenton_root_node_modules）；README 佐证：Or Download Desktop App（https://presenton.ai/download） (Mac, Windows & Linux) ｜ <b>Modern Pitch Deck Template</b> — contemporary slides for startups, products, and portfolios；npm 包 presenton 0.1.4；需配置 API Key/环境变量；README 佐证：Or Download Desktop App（https://presenton.ai/download） (Mac, Windows & Linux) ｜ <b>Modern Pitch Deck Template</b> — contemporary slides for startups, products, and portfolios（✅README + ✅实测（npm） + ✅实测（仓库 compose 文件） + 📘文档）

### 30. turndown

- **仓库**：https://github.com/mixmark-io/turndown ｜ **许可**：MIT ｜ **星标**：⭐ 11.5k
- **最近更新**：2026-12-06（13 天前，活跃）
- **状态**：活跃
- **能力点**：B8 ｜ **归属**：B · 工具接入能力
- **项目详情**：🛏 An HTML to Markdown converter written in JavaScript
- **核心能力特点**：能力拆解：B8 文件→Markdown：HTML 转 Markdown 的 JavaScript 库：接受 HTML 字符串或 DOM 节点，可用自定义规则增删与保留元素，在 Node 与浏览器中均可运行。｜吸收路径：🅰
- **开发环境**：Node.js + npm / pnpm ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 31. aichat

- **仓库**：https://github.com/sigoden/aichat ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 10.6k
- **最近更新**：2026-02-23（299 天前，停更风险）
- **状态**：停更299天
- **能力点**：A1 B11 F5 ｜ **归属**：B · 工具接入能力
- **项目详情**：All-in-one LLM CLI tool featuring Shell Assistant, Chat-REPL, RAG, AI Tools & Agents, with access to OpenAI, Claude, Gemini, Ollama, Groq, and more.
- **核心能力特点**：能力拆解：B11 终端/文件工具集：全能 LLM CLI（Shell 助手 + Chat-REPL + RAG + 工具 + Agent）/ F5 个人助理网关（/A1 工具调用循环）｜吸收路径：🅱
- **开发环境**：cargo（Rust 工具链） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux、Windows、macOS、Android（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`anyhow`、`bytes`、`clap`、`dirs`、`futures-util`、`inquire`、`is-terminal`、`reedline`、`serde`、`serde_json`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：**Homebrew/Linuxbrew Users:** brew install aichat ｜ **Windows Scoop Users:** scoop install aichat；README 佐证：**Homebrew/Linuxbrew Users:** brew install aichat ｜ **Windows Scoop Users:** scoop install aichat（✅README）

### 32. DesktopCommanderMCP

- **仓库**：https://github.com/wonderwhy-er/DesktopCommanderMCP ｜ **许可**：MIT ｜ **星标**：⭐ 10.6k
- **最近更新**：2026-12-11（8 天前，活跃）
- **状态**：活跃
- **能力点**：B1 B11 ｜ **归属**：B · 工具接入能力
- **项目详情**：This is MCP server for Claude that gives it terminal control, file system search and diff file editing capabilities
- **核心能力特点**：能力拆解：B11 终端/文件工具集：给 Agent 补终端与文件能力的 MCP 服务：长命令与进程可交互控制、支持差异式改文件、内存里跑代码，另带表格与文档读写。 / B1 MCP 服务端开发｜吸收路径：🅲
- **开发环境**：Node.js + npm / pnpm ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux、命令行工具（✅实测（CI 矩阵） + ✅实测（GitHub topics））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 33. aicommits

- **仓库**：https://github.com/Nutlope/aicommits ｜ **许可**：MIT ｜ **星标**：⭐ 9.1k
- **最近更新**：2026-10-27（53 天前）
- **状态**：活跃
- **能力点**：B11 ｜ **归属**：B · 工具接入能力
- **项目详情**：A CLI that writes your git commit messages for you with AI
- **核心能力特点**：能力拆解：B11 commit 生成｜吸收路径：🅰
- **开发环境**：Node.js + npm/pnpm（npm 包 `aicommits`） ｜ **版本要求**：Node.js ≥22.14.0（✅实测（.nvmrc））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`@ai-sdk/anthropic`、`@ai-sdk/openai`、`@ai-sdk/openai-compatible`、`@ai-sdk/togetherai`、`@anthropic-ai/claude-agent-sdk`、`@clack/prompts`、`@openai/codex-sdk`、`@semantic-release/commit-analyzer`、`@semantic-release/github`、`@semantic-release/npm`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：**Use the subscription you already have.** Generate commit messages with your Claude plan, your ChatGPT plan through Codex, or your OpenCode Go plan. No API key needed. ｜ npm install -g aicommits；npm 包 aicommits 5.0.1；需配置 API Key/环境变量；README 佐证：**Use the subscription you already have.** Generate commit messages with your Claude plan, your ChatGPT plan through Codex, or your OpenCode Go plan. No API key needed. ｜ npm install -g aicommits（✅README + ✅实测（npm） + 📘文档）

### 34. k8sgpt

- **仓库**：https://github.com/k8sgpt-ai/k8sgpt ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 8.4k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：B1 B11 ｜ **归属**：B · 工具接入能力
- **项目详情**：Giving Kubernetes Superpowers to everyone
- **核心能力特点**：能力拆解：B11 终端/文件工具集：k8sgpt：扫描 Kubernetes 集群，由内置分析器（把站点可靠性工程经验固化成规则）提取故障信号，再交给大模型生成英文诊断与处置建议；支持多家云端与本地模型，可用 Operator 做持续监控并对接 Prometheus 告警，另提供 MCP 服务模式供桌面 Agent 调用。 / B1 MCP 服务端开发｜吸收路径：🅰
- **开发环境**：go modules ｜ **版本要求**：Go ≥1.26.3（✅实测（仓库 go.mod））
- **运行环境 · 系统平台**：Linux、Kubernetes、Windows（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`github.com/fatih/color`、`github.com/kedacore/keda/v2`、`github.com/magiconair/properties`、`github.com/mittwald/go-helm-client`、`github.com/ollama/ollama`、`github.com/sashabaranov/go-openai`、`github.com/schollz/progressbar/v3`、`github.com/spf13/cobra`、`github.com/spf13/viper`、`github.com/stretchr/testify`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 gcr.io/distroless/static、golang:1.27-alpine3.23）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：k8sgpt is a tool for scanning your Kubernetes clusters, diagnosing, and triaging issues in simple English. ｜ **Sister project:** Check out sympozium（https://github.com/AlexsJones/sympozium/） for managing agents in Kubernetes.；需配置 API Key/环境变量；README 佐证：k8sgpt is a tool for scanning your Kubernetes clusters, diagnosing, and triaging issues in simple English. ｜ **Sister project:** Check out sympozium（https://github.com/AlexsJones/sympozium/） for managing agents in Kubernetes.（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile） + 📘文档）

### 35. open-codesign

- **仓库**：https://github.com/OpenCoworkAI/open-codesign ｜ **许可**：MIT ｜ **星标**：⭐ 8.3k
- **最近更新**：2026-12-08（11 天前，活跃）
- **状态**：活跃
- **能力点**：B9 ｜ **归属**：B · 工具接入能力
- **项目详情**：Open-source Claude Design alternative. One-click import your Claude Code / Codex API key. Prompt → prototype / slides / PDF. Multi-model (Claude, GPT, Gemini, Kimi, GLM, Ollama). BYOK, local-first, MIT.
- **核心能力特点**：能力拆解：B9 Office 文档生成：开源 Claude Design 替代：提示词生成原型、幻灯片与营销素材的本地优先桌面应用，BYOK 多模型（Claude/GPT/Gemini/Ollama），工作区会话+受限本地工具+DESIGN.md 设计系统约束｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：macOS、Linux、桌面端、Electron 桌面、Windows（✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：Requires:** one API key, ChatGPT subscription sign-in, or local Ollama ｜ Runs on:** macOS 12+ (Monterey or later, Apple Silicon), Windows 10+, Linux (glibc ≥ 2.31)；需配置 API Key/环境变量；README 佐证：Requires:** one API key, ChatGPT subscription sign-in, or local Ollama ｜ Runs on:** macOS 12+ (Monterey or later, Apple Silicon), Windows 10+, Linux (glibc ≥ 2.31)（✅README + 📘文档）

### 36. omniparse

- **仓库**：https://github.com/adithya-s-k/omniparse ｜ **许可**：GPL-3.0 ｜ **星标**：⭐ 7.9k
- **最近更新**：2025-12-12（372 天前，停更风险）
- **状态**：停更372天
- **能力点**：B8 D1 E6 ｜ **归属**：B · 工具接入能力
- **项目详情**：Ingest, parse, and optimize any data format ➡️ from documents to multimedia ➡️ for enhanced compatibility with GenAI frameworks
- **核心能力特点**：能力拆解：B8 文件→Markdown：数据摄取与解析平台：把文档、图片、音视频与网页转换为结构化 Markdown，支持表格与图像抽取、转录与页面爬取，可本地部署并提供 HTTP 接口。 / D1 文档解析管线 / E6 ASR 精工程（⚠️ 2025-12 后停更）｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：服务端、浏览器/Web（✅实测（GitHub topics））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 37. BiliNote

- **仓库**：https://github.com/JefferyHcool/BiliNote ｜ **许可**：MIT ｜ **星标**：⭐ 7.9k
- **最近更新**：2026-09-01（109 天前）
- **状态**：活跃
- **能力点**：B8 E6 ｜ **归属**：B · 工具接入能力
- **项目详情**：AI 视频笔记生成工具 让 AI 为你的视频做笔记
- **核心能力特点**：能力拆解：B8 文件→Markdown：AI 视频笔记生成器：B 站/YouTube/抖音链接自动下载转写（Fast-Whisper/MLX-Whisper 等）并经大模型生成结构化 Markdown 笔记，可插截图与原片跳转，带基于 RAG 的笔记问答 / E6 ASR 精工程｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.11（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Windows、macOS、容器化、CUDA/ROCm（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`aiohappyeyeballs`、`aiohttp`、`aiosignal`、`altgraph`、`amqp`、`annotated-types`、`anyio`、`async-timeout`、`attrs`、`av`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 ${BASE_REGISTRY}/library/nginx:1.25-alpine、${BASE_REGISTRY}/library/node:20-alpine）；镜像含 CUDA 运行时；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：本项目提供了 Windows 和 macOS 桌面客户端，可在 Releases（https://github.com/JefferyHcool/BiliNote/releases） 页面下载最新版本。 ｜ Windows 用户请注意：一定要在没有中文路径的环境下运行。；需配置 API Key/环境变量；README 佐证：本项目提供了 Windows 和 macOS 桌面客户端，可在 Releases（https://github.com/JefferyHcool/BiliNote/releases） 页面下载最新版本。 ｜ Windows 用户请注意：一定要在没有中文路径的环境下运行。（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile） + 📘文档）

### 38. kubectl-ai

- **仓库**：https://github.com/gke-labs/kubectl-ai ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 7.6k
- **最近更新**：2026-12-09（10 天前，活跃）
- **状态**：活跃
- **能力点**：B11 C6 ｜ **归属**：B · 工具接入能力
- **项目详情**：AI powered Kubernetes Assistant
- **核心能力特点**：能力拆解：B11 终端/文件工具集：把自然语言转成 Kubernetes 操作的命令行助手：复用本机上下文执行并解释结果，可接多家云模型或本地推理，也能作 MCP 两端。 / C6 多供应商路由/预算/降级｜吸收路径：🅰
- **开发环境**：go modules ｜ **版本要求**：Go ≥1.26.10（✅实测（仓库 go.mod））
- **运行环境 · 系统平台**：Linux、命令行工具、Kubernetes、Windows、macOS（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`github.com/GoogleCloudPlatform/kubectl-ai/gollm`、`github.com/MicahParks/keyfunc/v3`、`github.com/charmbracelet/bubbles`、`github.com/charmbracelet/bubbletea`、`github.com/charmbracelet/glamour`、`github.com/charmbracelet/lipgloss`、`github.com/chzyer/readline`、`github.com/golang-jwt/jwt/v5`、`github.com/google/uuid`、`github.com/mark3labs/mcp-go`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 ${BASE_IMAGE}、${BUILDER_IMAGE}）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：precise Kubernetes operations, making Kubernetes management more accessible and ｜ Quick Install (Linux & MacOS only)；需配置 API Key/环境变量；README 佐证：precise Kubernetes operations, making Kubernetes management more accessible and ｜ Quick Install (Linux & MacOS only)（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile） + 📘文档）

### 39. OpenCommit

- **仓库**：https://github.com/di-sukharev/opencommit ｜ **许可**：MIT ｜ **星标**：⭐ 7.6k
- **最近更新**：2026-12-11（8 天前，活跃）
- **状态**：活跃
- **能力点**：B11 ｜ **归属**：B · 工具接入能力
- **项目详情**：top #1 and most feature rich GPT wrapper for git — generate commit messages with an LLM in 1 sec — works with Claude, GPT and every other provider, supports local Ollama models too
- **核心能力特点**：能力拆解：B11 终端/文件工具集：opencommit：命令 oco 读取 git 暂存区改动，调用大模型数秒内生成提交信息并完成提交；可接 OpenAI 等各家云端供应商，也可经 Ollama 或 llama.cpp 切到本地模型并自定义接口地址，支持 GitMoji 表情、长描述等开关与配置项，API Key 仅存本机配置文件。｜吸收路径：🅰
- **开发环境**：Node.js + npm / pnpm ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：macOS、Linux、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`@anthropic-ai/sdk@^0.19.2`、`@azure/openai@^1.0.0-beta.12`、`@clack/prompts@^0.6.1`、`@dqbd/tiktoken@^1.0.2`、`@google/generative-ai@^0.24.1`、`@mistralai/mistralai@^1.3.5`、`axios@1.20.0`、`chalk@^5.2.0`、`cleye@^1.3.2`、`execa@^7.0.0`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 ubuntu:latest）；README 佐证：npm install -g opencommit ｜ oco config set OCO_API_KEY=<your_api_key>；需配置 API Key/环境变量；README 佐证：npm install -g opencommit ｜ oco config set OCO_API_KEY=<your_api_key>（✅README + ✅实测（仓库 Dockerfile） + 📘文档）

### 40. semble

- **仓库**：https://github.com/MinishLab/semble ｜ **许可**：MIT ｜ **星标**：⭐ 6.6k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：A7 B10 ｜ **归属**：B · 工具接入能力
- **项目详情**：Fast and Accurate Code Search for Agents. Uses 99% fewer tokens than grep+read
- **核心能力特点**：能力拆解：B10 语义代码工具：面向 Agent 的语义代码检索：整库索引与查询亚秒完成，按自然语言只回相关片段，比关键词检索加通读省约九成 token。 / A7 上下文压缩与仓库级上下文｜吸收路径：🅲
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.10（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、服务端、MCP 服务端（✅实测（CI 矩阵） + ✅实测（GitHub topics））
- **运行环境 · 依赖项**：`authors`、`readme`、`dynamic`、`license`、`keywords`、`classifiers`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：**Zero setup**: runs on CPU with no API keys, GPU, or external services required. ｜ Thanks to Greptile（https://greptile.com） for providing free access to their AI code review platform.；需配置 API Key/环境变量；README 佐证：**Zero setup**: runs on CPU with no API keys, GPU, or external services required. ｜ Thanks to Greptile（https://greptile.com） for providing free access to their AI code review platform.（✅README + 📘文档）

### 41. OpenCursor

- **仓库**：https://github.com/PawanOsman/OpenCursor ｜ **许可**：MIT ｜ **星标**：⭐ 6.1k
- **最近更新**：2026-10-26（54 天前）
- **状态**：活跃
- **能力点**：B10 F1 ｜ **归属**：B · 工具接入能力
- **项目详情**：Open-source Cursor-like AI coding agent for VS Code - agentic chat, multi-provider LLMs (OpenAI, Ollama, llama.cpp), semantic search, and MCP support
- **核心能力特点**：能力拆解：B10 语义代码工具：开源 Cursor 式 VS Code AI 编码 Agent（多模型 + 语义检索）/ F1 多模型聊天门户｜吸收路径：🅱
- **开发环境**：Node.js + npm/pnpm（npm 包 ocursor） ｜ **版本要求**：未检出（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：Linux、CUDA/ROCm、浏览器/Web（✅实测（CI 工作流） + ✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`@huggingface/hub@^2.13.2`、`@huggingface/transformers@^4.2.0`、`@lydell/node-pty@1.2.0-beta.15`、`@modelcontextprotocol/sdk@1.27.1`、`ajv@8.17.1`、`lucide-react@^1.21.0`、`marked@^18.0.5`、`onnxruntime-node@^1.27.0`、`pdf-parse@^2.4.5`、`playwright-core@1.63.0`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：**API providers** | OpenAI, Anthropic, Google Gemini, OpenRouter, xAI, DeepSeek, Moonshot/Kimi, Z.ai, MiniMax, Qwen, Groq, Mistral, Together, and Fireworks | Add a provider and one or more API keys. | ｜ Conversations, drafts, indexes, and edit-recovery data are stored locally by the extension. API keys and account tokens use **VS Code SecretStorage**.；需配置 API Key/环境变量；README 佐证：**API providers** | OpenAI, Anthropic, Google Gemini, OpenRouter, xAI, DeepSeek, Moonshot/Kimi, Z.ai, MiniMax, Qwen, Groq, Mistral, Together, and Fireworks | Add a provider and one or more API keys. | ｜ Conversations, drafts, indexes, and edit-recovery data are stored locally by the extension. API keys and account tokens use **VS Code SecretStorage**.（✅README + 📘文档）

### 42. docx

- **仓库**：https://github.com/dolanmiu/docx ｜ **许可**：MIT ｜ **星标**：⭐ 6.0k
- **最近更新**：2026-12-05（14 天前，活跃）
- **状态**：活跃
- **能力点**：B9 ｜ **归属**：B · 工具接入能力
- **项目详情**：Easily generate and modify .docx files with JS/TS with a nice declarative API. Works for Node and on the Browser.
- **核心能力特点**：能力拆解：B9 Office 文档生成：JavaScript/TypeScript 生成 Word 文档的库：用声明式 API 构建段落、表格、图片、页眉页脚与图表，可在 Node 与浏览器运行，也能把 HTML 转为文档内容。｜吸收路径：🅰
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：ROS（✅实测（GitHub topics））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 43. dossier

- **仓库**：https://github.com/AienTech/dossier ｜ **许可**：AGPL-3.0 ｜ **星标**：⭐ 5.9k
- **最近更新**：2026-12-06（13 天前，活跃）
- **状态**：活跃
- **能力点**：B9 F5 ｜ **归属**：B · 工具接入能力
- **项目详情**：A self-hosted job search and resume builder app that writes tailored resumes and cover letters from your profile.
- **核心能力特点**：能力拆解：B9 Office 文档生成：自托管求职助手：以单份档案为源，读招聘启事生成定制简历与求职信，只用档案事实，支持本地模型与自带数据库，附桌面安装包。 / F5 个人助理网关｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Linux、容器化(Docker)、可自托管、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`@anthropic-ai/sdk@^1.8.0`、`@dnd-kit/core@^6.3.1`、`@dnd-kit/sortable@^10.0.0`、`@dnd-kit/utilities@^3.2.2`、`@modelcontextprotocol/server@^2.4.0`、`@prisma/adapter-better-sqlite3@^7.10.1`、`@prisma/adapter-pg@^7.10.1`、`@prisma/client@^7.10.1`、`fflate@^0.8.3`、`jose@^6.2.17`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 app、db、node_modules、ollama、pgdata）；README 佐证：docker run --rm -it ghcr.io/aientech/dossier hash-password ｜ docker compose up -d；README 佐证：docker run --rm -it ghcr.io/aientech/dossier hash-password ｜ docker compose up -d（✅README + ✅实测（仓库 compose 文件））

### 44. potpie

- **仓库**：https://github.com/potpie-ai/potpie ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 5.8k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：A7 B10 ｜ **归属**：B · 工具接入能力
- **项目详情**：Context Graph for AI Native SDLC
- **核心能力特点**：能力拆解：B10 语义代码工具：把代码、结构、决策与团队知识索引成上下文图的命令行工具：为编码 Agent 提供项目级问答与改动推理底座，装完即可在既有 harness 取用。 / A7 上下文压缩与仓库级上下文｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.12–3.14（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Windows（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：python3 -m pip install --user potpie；README 佐证：python3 -m pip install --user potpie（✅README）

### 45. python-docx

- **仓库**：https://github.com/python-openxml/python-docx ｜ **许可**：MIT ｜ **星标**：⭐ 5.8k
- **最近更新**：2026-08-01（140 天前）
- **状态**：活跃
- **能力点**：B9 ｜ **归属**：B · 工具接入能力
- **项目详情**：Create and modify Word documents with Python
- **核心能力特点**：能力拆解：B9 Office 文档生成：Python 读写 Word 文档的库：用于创建、读取与更新 Word 2007 及以上版本的 docx 文件，可新建文档、写入段落并保存后再次打开。｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 46. code-graph-rag

- **仓库**：https://github.com/vitali87/code-graph-rag ｜ **许可**：MIT ｜ **星标**：⭐ 5.5k
- **最近更新**：2026-12-13（6 天前，活跃）
- **状态**：活跃
- **能力点**：B10 D4 ｜ **归属**：B · 工具接入能力
- **项目详情**：The ultimate RAG for your monorepo. Query, understand, and edit multi-language codebases with the power of AI and knowledge graphs
- **核心能力特点**：能力拆解：B10 语义代码工具：多语言代码知识图谱检索：解析符号与调用关系存入免服务端的嵌入式图库，支持自然语言问答、按名取源码与经 Agent 改码。 / D4 知识图谱增强｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.12–3.13（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：macOS、Linux、Windows、服务端、MCP 服务端（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics））
- **运行环境 · 依赖项**：`altgraph`、`atheris`、`coverage`、`packaging`、`pyinstaller`、`pyinstaller-hooks-contrib`、`setuptools`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 lab、memgraph、memgraph_data、memgraph_log、qdrant）；镜像含 CUDA 运行时（✅实测（Dockerfile） + ✅实测（仓库 compose 文件））

### 47. poi-tl

- **仓库**：https://github.com/Sayi/poi-tl ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 5.2k
- **最近更新**：2026-10-13（67 天前）
- **状态**：活跃
- **能力点**：B9 ｜ **归属**：B · 工具接入能力
- **项目详情**：Generate awesome word(docx) with template
- **核心能力特点**：能力拆解：B9 Office 文档生成：Java Word 模板引擎：基于 Apache POI，用标签把文本、图片、表格、图表与循环条件渲染进 docx，并保留模板中的字体、颜色与版式。｜吸收路径：🅰
- **开发环境**：Maven / Gradle（JDK） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 48. Gemini API CLI

- **仓库**：https://github.com/google-gemini/gemini-api-cli ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 5.1k
- **最近更新**：2026-12-11（8 天前，活跃）
- **状态**：活跃
- **能力点**：B11 ｜ **归属**：B · 工具接入能力
- **项目详情**：An (experimental) CLI for the Gemini API
- **核心能力特点**：能力拆解：B11 终端/文件工具集：gemini-api-cli：官方出品的 Gemini API 无状态命令行工具，面向编码 Agent 的无界面调用：同一个二进制可调文本与推理模型、多模态文件分析、图像音频音乐视频生成和托管 Agent；命令自带参数 schema 与机器可读用法，支持试运行校验、JSON 输出与 jq 过滤，密钥存系统钥匙串。｜吸收路径：🅰
- **开发环境**：go modules ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：服务端（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 49. MROffice

- **仓库**：https://github.com/XinaTian/MROffice ｜ **许可**：AGPL-3.0 ｜ **星标**：⭐ 5.0k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：B1 B9 ｜ **归属**：B · 工具接入能力
- **项目详情**：MR Office is now part of MRNote → github.com/mrnote-ai/MRNote. The open-source editors closest to Microsoft Office (documents, spreadsheets, presentations, PDF, code) continue there with the MRNote AI workspace: notebooks, canvas, databases, calendar. Copilot edits real Word, Excel and PowerPoint files; MCP for Claude…
- **核心能力特点**：能力拆解：B9 Office 文档生成：最接近 Microsoft Office 的开源编辑器套件：浏览器内文档/表格/演示/PDF/代码编辑，Copilot 圈选即改真实 Word/Excel/PowerPoint 对象、确认后落盘可撤销，提供 MCP 与 npm SDK 嵌入 / B1 MCP 服务端开发｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux、服务端、MCP 服务端、ROS（✅实测（CI 矩阵） + ✅实测（GitHub topics））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：**Memory** — a memory graph keeps the people, projects and decisions that matter, so the AI does not start from zero in every conversation. ｜ npm install；README 佐证：**Memory** — a memory graph keeps the people, projects and decisions that matter, so the AI does not start from zero in every conversation.（✅README）

### 50. VibeTunnel

- **仓库**：https://github.com/amantus-ai/vibetunnel ｜ **许可**：MIT ｜ **星标**：⭐ 4.7k
- **最近更新**：2026-08-05（136 天前）
- **状态**：活跃
- **能力点**：B11 ｜ **归属**：B · 工具接入能力
- **项目详情**：Turn any browser into your terminal & command your agents on the go.
- **核心能力特点**：能力拆解：B11 终端/文件工具集：vibetunnel：把 Mac 上的终端会话代理到浏览器，手机或任意设备打开网页即可远程查看并接管正在运行的编码 Agent 与构建任务；提供菜单栏原生应用与 npm 两种安装，vt 包装命令转发任意终端输出，支持 Git 跟随模式、终端标题管理与访问鉴权，文档给出多种远程接入方案。｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 51. GritQL

- **仓库**：https://github.com/biomejs/gritql ｜ **许可**：MIT ｜ **星标**：⭐ 4.6k
- **最近更新**：2026-11-25（24 天前，活跃）
- **状态**：活跃
- **能力点**：B10 ｜ **归属**：B · 工具接入能力
- **项目详情**：GritQL is a query language for searching, linting, and modifying code.
- **核心能力特点**：能力拆解：B10 GritQL：Biome 的代码查询语言（结构化搜索 / 批量改写）｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.9–3.13（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：macOS、Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：PyPI 官方包 gritql 0.2.0（pip/uv 安装）（✅实测（PyPI））

### 52. CodeGraphContext

- **仓库**：https://github.com/CodeGraphContext/CodeGraphContext ｜ **许可**：MIT ｜ **星标**：⭐ 4.5k
- **最近更新**：2026-12-11（8 天前，活跃）
- **状态**：活跃
- **能力点**：B1 B10 ｜ **归属**：B · 工具接入能力
- **项目详情**：An MCP server plus a CLI tool that indexes local code into a graph database to provide context to AI assistants.
- **核心能力特点**：能力拆解：B10 语义代码工具：本地代码建图的 MCP 服务与命令行工具：把文件、符号、调用、导入、继承索成属性图，另带网关与可视化，Agent 可查调用链。 / B1 MCP 服务端开发｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.11–3.14；依赖约束 codegraphcontext>=0.6.14（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Windows、macOS、Android、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker Compose 编排（含 cgc-data、cgc-network、codegraphcontext、falkordb、falkordb-data）；README 佐证：Use **Python 3.10+**. Install in an active virtual environment: ｜ pip install --upgrade 'codegraphcontext>=0.6.14'；README 佐证：Use **Python 3.10+**. Install in an active virtual environment: ｜ pip install --upgrade 'codegraphcontext>=0.6.14'（✅README + ✅实测（仓库 compose 文件））

### 53. excel-mcp-server

- **仓库**：https://github.com/haris-musa/excel-mcp-server ｜ **许可**：MIT ｜ **星标**：⭐ 4.4k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：B1 B9 ｜ **归属**：B · 工具接入能力
- **项目详情**：Excel MCP server: let AI (Claude, Cursor, Codex) create and edit Excel files with charts, PivotTables, slicers and formulas. No Excel required.
- **核心能力特点**：能力拆解：B9 Office 文档生成：电子表格读写服务：不装办公软件即可生成图表、透视表、切片器与公式，内置公式计算引擎，供各类编码代理直接建表改表。 / B1 MCP 服务端开发｜吸收路径：🅲
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：>=3.11（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、服务端、MCP 服务端、Windows、macOS、容器化（✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`license-files`、`authors`、`keywords`、`classifiers`、`mcp`、`olefile`、`openpyxl`、`pillow`、`pydantic`、`starlette`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 ghcr.io/astral-sh/uv:python3.13-bookworm-slim）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：Excel**, and runs on Windows, macOS and Linux. ｜ bubble, with combos, secondary axes, trendlines and error bars；README 佐证：Excel**, and runs on Windows, macOS and Linux. ｜ bubble, with combos, secondary axes, trendlines and error bars（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 54. zvec-grep

- **仓库**：https://github.com/zvec-ai/zvec-grep ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 4.4k
- **最近更新**：2026-12-11（8 天前，活跃）
- **状态**：活跃
- **能力点**：B10 D3 ｜ **归属**：B · 工具接入能力
- **项目详情**：Local-first search across your workspace, built for humans and AI agents.
- **核心能力特点**：能力拆解：B10 语义代码工具：本地优先的混合检索命令行工具：关键词、BM25 与向量检索收在一个入口，按语义召回再用正则核对，索引与本地模型不出机器。 / D3 混合检索+重排｜吸收路径：🅰
- **开发环境**：cargo（Rust 工具链） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：命令行工具（✅实测（GitHub topics））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 55. JinaClip

- **仓库**：https://github.com/AhmadHassan-BTed/JinaClip ｜ **许可**：MIT ｜ **星标**：⭐ 4.1k
- **最近更新**：2026-11-09（40 天前）
- **状态**：活跃
- **能力点**：B6 B8 ｜ **归属**：B · 工具接入能力
- **项目详情**：Professional-grade, local-first browser extension that transforms any webpage into high-fidelity, LLM-friendly Markdown entirely within the browser's runtime. Zero-cloud, privacy-centric, and designed specifically for AI workflows.
- **核心能力特点**：能力拆解：B8 文件→Markdown：浏览器扩展：把任意网页在本地抽取正文并转成适合模型阅读的标记文本，靠正文密度启发式定位内容，全程不上传、不依赖云端接口。 / B6 网页抓取→LLM 数据｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Linux、命令行工具、浏览器/Web（✅实测（CI 矩阵） + ✅实测（GitHub topics））
- **运行环境 · 依赖项**：`fs-extra@^11.3.5`、`@jest/globals`、`eslint`、`globals`、`husky`、`jest`、`lint-staged`、`prettier`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：npm install（✅README）

### 56. python-pptx

- **仓库**：https://github.com/scanny/python-pptx ｜ **许可**：MIT ｜ **星标**：⭐ 3.6k
- **最近更新**：2024-08-07（864 天前，停更风险）
- **状态**：停更864天
- **能力点**：B9 ｜ **归属**：B · 工具接入能力
- **项目详情**：Create Open XML PowerPoint documents in Python
- **核心能力特点**：能力拆解：B9 Office 文档生成：Python 生成 PowerPoint 的库：可创建、读取与更新 pptx 文件，用数据库查询或 JSON 等动态数据生成演示文稿，也能从既有文件中抽取文本与图片。（⚠️ 2024-08 后停更）｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 57. tmuxai

- **仓库**：https://github.com/alvinunreal/tmuxai ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 2.0k
- **最近更新**：2026-11-27（22 天前，活跃）
- **状态**：活跃
- **能力点**：B11 F5 ｜ **归属**：B · 工具接入能力
- **项目详情**：AI-Powered, Non-Intrusive Terminal Assistant
- **核心能力特点**：能力拆解：B11 终端/文件工具集：非侵入式终端 AI 助手（复用 tmux 会话）/ F5 个人助理网关｜吸收路径：🅱
- **开发环境**：go modules ｜ **版本要求**：Go ≥1.26.0（✅实测（仓库 go.mod））
- **运行环境 · 系统平台**：Linux、macOS、容器化（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`github.com/JohannesKaufmann/html-to-markdown/v2`、`github.com/alecthomas/chroma`、`github.com/aws/aws-sdk-go-v2`、`github.com/aws/aws-sdk-go-v2/config`、`github.com/aws/aws-sdk-go-v2/service/bedrockruntime`、`github.com/briandowns/spinner`、`github.com/eiannone/keyboard`、`github.com/fatih/color`、`github.com/github/copilot-sdk/go`、`github.com/mackee/go-readability`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：Environment Variables（#environment-variables） ｜ TmuxAI requires only tmux to be installed on your system. It's designed to work on Unix-based operating systems including Linux and macOS.；需配置 API Key/环境变量；README 佐证：Environment Variables（#environment-variables） ｜ TmuxAI requires only tmux to be installed on your system. It's designed to work on Unix-based operating systems including Linux and macOS.（✅README + 📘文档）

### 58. awesome-cli-coding-agents

- **仓库**：https://github.com/bradAGI/awesome-cli-coding-agents ｜ **许可**：未检出 ｜ **星标**：⭐ 1.5k
- **最近更新**：2026-11-23（26 天前，活跃）
- **状态**：活跃
- **能力点**：B11 K4 ｜ **归属**：B · 工具接入能力
- **项目详情**：Curated directory of terminal-native AI coding agents and the harnesses that orchestrate them. Covers open-source tools (Pi, OpenCode, Aider, Goose), platform agents (Claude Code, Codex, Gemini CLI),
- **核心能力特点**：能力拆解：B11 终端/文件工具集：终端原生 AI 编码 Agent 与编排 harness 的精选目录（/K4 生态导航）｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、macOS、浏览器/Web（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：**Kilo Code CLI（https://github.com/Kilo-Org/kilocode）** ⭐ 28.1k — Agentic engineering platform with CLI; orchestrator mode, 100s of LLMs, skills, and checkpointing. ｜ **LettaBot（https://github.com/letta-ai/lettabot）** ⭐ 328 — Personal AI assistant with persistent unified memory across Telegram, Slack, Discord, WhatsApp, and Signal; built on the Letta platform.；README 佐证：**Kilo Code CLI（https://github.com/Kilo-Org/kilocode）** ⭐ 28.1k — Agentic engineering platform with CLI; orchestrator mode, 100s of LLMs, skills, and checkpointing. ｜ **LettaBot（https://github.com/letta-ai/lettabot）** ⭐ 328 — Personal AI assistant with persistent unified memory across Telegram, Slack, Discord, WhatsApp, and Signal; built on the Letta platform.（✅README）

### 59. SeaGOAT

- **仓库**：https://github.com/kantord/SeaGOAT ｜ **许可**：MIT ｜ **星标**：⭐ 1.3k
- **最近更新**：2026-11-23（26 天前，活跃）
- **状态**：活跃
- **能力点**：B10 ｜ **归属**：B · 工具接入能力
- **项目详情**：local-first semantic code search engine
- **核心能力特点**：能力拆解：B10 语义代码工具：本地优先的语义代码搜索引擎｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.13–3.14（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Windows、macOS（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`pyo3`、`sha2`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：Python 3.11 to 3.14 ｜ SeaGOAT is designed to work on Linux (*tested* ✅),；需配置 API Key/环境变量；README 佐证：Python 3.11 to 3.14 ｜ SeaGOAT is designed to work on Linux (*tested* ✅),（✅README + 📘文档）

### 60. axon

- **仓库**：https://github.com/harshkedia177/axon ｜ **许可**：未检出 ｜ **星标**：⭐ 820
- **最近更新**：2026-08-03（138 天前）
- **状态**：活跃
- **能力点**：B10 ｜ **归属**：B · 工具接入能力
- **项目详情**：Graph-powered code intelligence engine — indexes codebases into a knowledge graph, exposed via MCP tools for AI agents and a CLI for developers.
- **核心能力特点**：能力拆解：B10 语义代码工具：图谱驱动的代码智能引擎（把代码库索引成知识图谱）｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包），构建后端 hatchling ｜ **版本要求**：>=3.11（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`authors`、`keywords`、`classifiers`、`typer`、`rich`、`tree-sitter`、`tree-sitter-python`、`tree-sitter-javascript`、`tree-sitter-typescript`、`kuzu`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：Zero cloud dependencies.** Everything runs locally — parsing, graph storage, embeddings, search. No API keys, no data leaving your machine. ｜ pip install axoniq            # 1. Install；浏览器端使用；需配置 API Key/环境变量；README 佐证：Zero cloud dependencies.** Everything runs locally — parsing, graph storage, embeddings, search. No API keys, no data leaving your machine. ｜ pip install axoniq            # 1. Install（✅README + 📘文档）

### 61. Claude-ast-index-search

- **仓库**：https://github.com/defendend/Claude-ast-index-search ｜ **许可**：MIT ｜ **星标**：⭐ 603
- **最近更新**：2026-11-06（43 天前）
- **状态**：活跃
- **能力点**：B10 ｜ **归属**：B · 工具接入能力
- **项目详情**：Cli allows AST search, ~40-50% economy tokens. Claude/Codex/Cursor searches (suitable for any AI agent that can use Bash)
- **核心能力特点**：能力拆解：B10 AST 索引检索 CLI：按结构检索代码，显著省 token｜吸收路径：🅲
- **开发环境**：cargo（Rust 工具链） ｜ **版本要求**：Rust ≥1.56（edition 2021）（✅实测（仓库 Cargo.toml edition=2021））
- **运行环境 · 系统平台**：Linux、Windows、macOS、Android、iOS（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`anyhow`、`serde`、`serde_json`、`@ast-index/cli-darwin-arm64`、`@ast-index/cli-darwin-x64`、`@ast-index/cli-linux-x64`、`@ast-index/cli-linux-arm64`、`@ast-index/cli-win32-x64`（✅实测（仓库 Cargo.toml） + ✅实测（仓库 package.json dependencies））
- **运行环境 · 部署要求**：README 佐证：brew install ast-index ｜ Benchmarks on large Android project (~29k files, ~300k symbols):；README 佐证：brew install ast-index ｜ Benchmarks on large Android project (~29k files, ~300k symbols):（✅README）

### 62. marm-memory

- **仓库**：https://github.com/Lyellr88/marm-memory ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 438
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：A8 B10 ｜ **归属**：B · 工具接入能力
- **项目详情**：Local-first 3-in-1 AI memory layer & MCP server for Claude Code, Codex, Grok, Gemini, VS Code and Cursor. Fuses session history, codebase indexing & concept graphs in SQLite. Enables zero-cloud, priva
- **核心能力特点**：能力拆解：B10 语义代码工具：本地优先的 3 合 1 AI 记忆层 + MCP 服务端（/A8 长期记忆）｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.11（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：`mcp`、`fastapi`、`fastapi-mcp`、`uvicorn`、`pydantic`、`fastembed`、`numpy`、`python-multipart`、`apscheduler`、`psutil`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 default、marm-mcp-server、marm_data）；README 佐证：alt="marm-memory - persistent local memory server for AI agents (Model Context Protocol)" ｜ <h1 align="center">marm-memory v2.60.1 - Give your AI Agents a permanent memory in 60 seconds</h1>；README 佐证：alt="marm-memory - persistent local memory server for AI agents (Model Context Protocol)" ｜ <h1 align="center">marm-memory v2.60.1 - Give your AI Agents a permanent memory in 60 seconds</h1>（✅README + ✅实测（仓库 compose 文件））

### 63. dsh-remote

- **仓库**：https://github.com/flymysql/dsh-remote ｜ **许可**：MIT ｜ **星标**：⭐ 365
- **最近更新**：2026-11-28（21 天前，活跃）
- **状态**：活跃
- **能力点**：B11 ｜ **归属**：B · 工具接入能力
- **项目详情**：SSH remote workspaces for DeepSeek Harness: parallel projects across hosts, remote file browsing and editing, recursive search, terminals, Git diffs, and workspace-bound Agent tools to edit, build and
- **核心能力特点**：能力拆解：B11 终端/文件工具集：DeepSeek Harness 的 SSH 远程工作区（多主机并行项目与远程文件）｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：macOS、Linux、Windows（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`@deepseek-ai/schemastery@^3.19.0`、`iconv-lite@^0.7.3`、`ssh2@^1.16.0`、`yaml@^2.9.1`、`@deepseek-ai/cordis`、`@deepseek-ai/dsh-llm`、`@deepseek-ai/dsh-sandbox`、`@deepseek-ai/dsh-scope`、`@deepseek-ai/dsh-session`、`@deepseek-ai/dsh-skill`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：文件栏直接访问远端；镜像按需同步。草稿在当前页面内存，崩溃或强制退出仍可能丢失。；README 佐证：文件栏直接访问远端；镜像按需同步。草稿在当前页面内存，崩溃或强制退出仍可能丢失。（✅README）

### 64. office_oxide

- **仓库**：https://github.com/yfedoseev/office_oxide ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 178
- **最近更新**：2026-11-25（24 天前，活跃）
- **状态**：活跃
- **能力点**：B9 ｜ **归属**：B · 工具接入能力
- **项目详情**：The fastest Office document library for Python, Rust, Go, JS/TS, C# and WASM. DOCX, XLSX, PPTX, DOC, XLS, PPT. Up to 100× faster than python-docx/openpyxl/python-pptx. 100% pass rate on valid Office f
- **核心能力特点**：能力拆解：B9 Office 文档生成：多语言 Office 文档库（Python / Rust / Go / JS）｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：>=3.10（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：macOS、Linux、Windows、WebAssembly、浏览器/Web（✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`license`、`authors`、`keywords`、`classifiers`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：Node.js / browser (WASM) | office-oxide-wasm on npm | wasm-pkg/（wasm-pkg/） | wasm-pkg/README.md（wasm-pkg/README.md） | ｜ pip install office-oxide；README 佐证：Node.js / browser (WASM) | office-oxide-wasm on npm | wasm-pkg/（wasm-pkg/） | wasm-pkg/README.md（wasm-pkg/README.md） | ｜ pip install office-oxide（✅README）

### 65. office2pdf

- **仓库**：https://github.com/developer0hye/office2pdf ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 153
- **最近更新**：2026-11-23（26 天前，活跃）
- **状态**：活跃
- **能力点**：B9 ｜ **归属**：B · 工具接入能力
- **项目详情**：Pure-Rust library and CLI for converting DOCX, XLSX, and PPTX files to PDF. No LibreOffice, no Chromium, no Docker — just a single binary powered by Typst.
- **核心能力特点**：能力拆解：B9 Office 文档生成：纯 Rust 的 DOCX/XLSX/PPTX 转 PDF 工具｜吸收路径：🅰
- **开发环境**：cargo（crates.io 包 office2pdf） ｜ **版本要求**：Rust ≥1.92（MSRV）（✅实测（仓库 Cargo.toml））
- **运行环境 · 系统平台**：macOS、Linux、Windows、浏览器/Web（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：**macOS Office font auto-discovery** — PowerPoint/Word/Excel bundled fonts are searched automatically; mutable per-user Office cloud caches require an explicit font path ｜ **WASM** — runs in browsers and Node.js via WebAssembly, with optional caller-provided or feature-gated Simplified Chinese fonts；README 佐证：**macOS Office font auto-discovery** — PowerPoint/Word/Excel bundled fonts are searched automatically; mutable per-user Office cloud caches require an explicit font path ｜ **WASM** — runs in browsers and Node.js via WebAssembly, with optional caller-provided or feature-gated Simplified Chinese fonts（✅README）

### 66. entire-graph

- **仓库**：https://github.com/entireio/entire-graph ｜ **许可**：MIT ｜ **星标**：⭐ 145
- **最近更新**：2026-11-24（25 天前，活跃）
- **状态**：活跃
- **能力点**：A7 B10 ｜ **归属**：B · 工具接入能力
- **项目详情**：🪾 Make your agents more efficient with a precomputed map of your Git repository: ranked code search plus definitions, callers, types, routes, and change impact, each with file:line locations.
- **核心能力特点**：能力拆解：B10 语义代码工具：给 Agent 的预计算 Git 仓库地图（排序过的结构视图，省 token）/ A7 上下文压缩｜吸收路径：🅱
- **开发环境**：go modules ｜ **版本要求**：Go ≥1.27（✅实测（仓库 go.mod））
- **运行环境 · 系统平台**：Linux、macOS、Windows（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`charm.land/bubbles/v2`、`charm.land/bubbletea/v2`、`charm.land/lipgloss/v2`、`github.com/entireio/cli`、`github.com/pelletier/go-toml/v2`、`github.com/scip-code/scip/bindings/go/scip`、`github.com/smacker/go-tree-sitter`、`golang.org/x/sys`、`golang.org/x/text`、`google.golang.org/protobuf`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：Local analysis with no network requests, model calls, API keys, telemetry, or runtime grammar downloads. ｜ guide, which also covers Homebrew, Windows and；需配置 API Key/环境变量；README 佐证：Local analysis with no network requests, model calls, API keys, telemetry, or runtime grammar downloads. ｜ guide, which also covers Homebrew, Windows and（✅README + 📘文档）

### 67. officecli

- **仓库**：https://github.com/officecli/officecli ｜ **许可**：MIT ｜ **星标**：⭐ 115
- **最近更新**：2026-08-10（131 天前）
- **状态**：活跃
- **能力点**：B9 ｜ **归属**：B · 工具接入能力
- **项目详情**：OfficeCLI is AI document generation CLI for PPTX, DOCX, XLSX, Reports, and Images. Generate editable Office files from prompts with npm install, hosted trial, and optional agent skills.
- **核心能力特点**：能力拆解：B9 Office 文档生成：面向 AI 的 Office 文档生成 CLI（PPTX/DOCX/XLSX）｜吸收路径：🅰
- **开发环境**：Node.js + npm/pnpm（npm 包 `officecli`） ｜ **版本要求**：Node.js >=18（✅实测（npm engines.node））
- **运行环境 · 系统平台**：命令行工具（✅实测（GitHub topics））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：npm is the recommended install path for most users: ｜ npm install -g officecli；npm 包 officecli 0.2.121；需配置 API Key/环境变量；README 佐证：npm is the recommended install path for most users: ｜ npm install -g officecli（✅README + ✅实测（npm） + 📘文档）

### 68. indxr

- **仓库**：https://github.com/bahdotsh/indxr ｜ **许可**：MIT ｜ **星标**：⭐ 73
- **最近更新**：2026-04-07（256 天前，停更风险）
- **状态**：停更256天
- **能力点**：B10 ｜ **归属**：B · 工具接入能力
- **项目详情**：A fast codebase indexer and knowledge wiki for AI agents.
- **核心能力特点**：能力拆解：B10 语义代码工具：面向 AI Agent 的快速代码库索引器与知识 wiki｜吸收路径：🅱
- **开发环境**：cargo（crates.io 包 None） ｜ **版本要求**：Rust ≥1.85（MSRV）（✅实测（仓库 Cargo.toml））
- **运行环境 · 系统平台**：Linux、Windows（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`anyhow`、`bincode`、`chrono`、`clap`、`globset`、`ignore`、`rayon`、`regex`、`serde`、`serde_json`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：**Token-aware** — progressive truncation to fit context windows ｜ Triggers wiki page updates when source files change. Set ANTHROPIC_API_KEY, OPENAI_API_KEY, or use --exec for a custom LLM backend.；README 佐证：**Token-aware** — progressive truncation to fit context windows ｜ Triggers wiki page updates when source files change. Set ANTHROPIC_API_KEY, OPENAI_API_KEY, or use --exec for a custom LLM backend.（✅README）
