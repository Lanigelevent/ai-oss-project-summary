# AI 开源项目汇总

![License](https://img.shields.io/badge/license-Apache--2.0-blue) ![Platform](https://img.shields.io/badge/platform-Windows%2010%2F11-0078D4) ![Node](https://img.shields.io/badge/node-22.13%2B-339933) ![CI](https://github.com/Lanigelevent/ai-oss-project-summary/actions/workflows/ci.yml/badge.svg)

[简体中文](README.md) | [English](README.en.md)

## 项目简介

面向 AI Agent / Harness / RAG / 模型服务方向的离线知识库与 Electron 桌面管理平台：把采集、归纳、归档、检索串成可重复流程。

它由两部分组成：一份可离线查阅的研究成果集合（13 主题域、84 方案、1,900+ 仓库档案），以及一个零运行时依赖的本地桌面工具（Electron 壳 + 内置 Node HTTP 服务 + 原生 ESM 前端）。桌面工具把 GitHub / RSS / 网页 / 本地文档采集进来，经大模型或规则降级归纳后归档，支持本地 BM25 检索、档案导出、脱敏备份恢复与一键发布。

| 关键事实 | 值 |
|---|---|
| 当前形态 | Windows 便携版 exe（`管理平台/dist/`）+ 本地 HTTP 服务 + 研究库 Python 管线 |
| 运行时要求 | Node.js ≥ 22.13（内置 `node:sqlite` 与 `node --test`）；Python 3.10+ 仅研究库管线需要 |
| 数据位置 | 桌面版数据目录 `~/.ai-oss-console/data/`（`console.db` + 少量 JSON） |
| 许可证 | Apache-2.0（见 [LICENSE](LICENSE)） |
| 文档入口 | [docs/INDEX.md](docs/INDEX.md) |

| 总览（深色） | 总览（浅色） |
|---|---|
| ![总览 · 深色](docs/screenshots/dark-overview.png) | ![总览 · 浅色](docs/screenshots/light-overview.png) |

![成果库 · 浅色](docs/screenshots/light-results.png)

## 目录

- [项目简介](#项目简介)
- [适用场景](#适用场景)
- [核心功能](#核心功能)
- [安装与运行](#安装与运行)
- [配置说明](#配置说明)
- [使用示例](#使用示例)
- [目录结构](#目录结构)
- [测试](#测试)
- [贡献指南](#贡献指南)
- [许可证](#许可证)

## 适用场景

**适合**：

- 离线或弱网环境下查阅 AI 工程方向的技术选型资料与项目档案。
- 定期追踪 GitHub 生态仓库，按任务自动采集、去重、归纳并归档为可检索成果。
- 在本地对项目档案做 BM25 检索、证据片段回查与 Markdown 导出。
- 需要把配置、数据源、任务做脱敏快照与一键恢复的单机工作流。
- 希望以零运行时依赖、纯本地数据方式运行的个人或小团队。

**不适合**：

- 多用户协作的在线知识库或 SaaS 服务（本项目是单机本地工具，无账号体系）。
- 需要向量检索、在线问答或实时流式对话的场景（当前只提供本地 BM25 检索）。
- 期望自动生成完整调研报告或自动补齐所有缺失数据（内容缺口坚持证据可定位，不编造）。
- 非 Windows 桌面环境（便携版只构建 Windows 产物；服务端与前端可在其他系统用 Node 运行）。

## 核心功能

| 功能 | 说明 | 入口 |
|---|---|---|
| 多源采集 | GitHub 搜索、RSS、网页、本地文档四类数据源，插件注册表可扩展；统一 URL 白名单、路径边界与响应上限 | `管理平台/lib/collectors/`、`管理平台/lib/collector.js` |
| 归纳与去重 | 按指纹判断新增 / 更新 / 跳过；启用模型时并发归纳，未启用或失败时规则降级；支持分类、标签、摘要与一句话洞察 | `管理平台/lib/engine.js`、`管理平台/lib/classify.js`、`管理平台/lib/llm.js` |
| 成果库 | 分页、分类筛选、关键词搜索、删除、Markdown / JSON 导出 | `管理平台/server.js`、`管理平台/public/views/results.js` |
| 研究档案与检索 | 本地 BM25 检索（与 Python 管线 20 条固定查询对齐）；档案弹窗按关系类型分组、检索原文证据片段、导出 Markdown | `管理平台/lib/research-search.js`、`管理平台/public/views/atlas.js` |
| 备份与恢复 | 数据源 / 任务 / 配置变更前自动快照与手动快照，落盘前脱敏；导入支持 merge / replace；恢复沿用本机密钥 | `管理平台/lib/backup.js`、`管理平台/lib/secrets.js` |
| 存储 | 成果与日志使用 SQLite（WAL），旧 JSON 首次启动自动迁移并只读保留；配置等小文件保持可手改 JSON | `管理平台/lib/db.js`、`管理平台/lib/store.js` |
| 桌面壳 | 托盘、单实例锁、主题切换（深 / 浅）、命令面板、更新检查（仅提示不下载）、本地诊断导出 | `管理平台/desktop/main.js`、`管理平台/public/core/theme.js` |
| 内容保鲜 | 刷新仓库元数据并生成过期度报表（>90 天未刷新、已归档、star 显著下降、license 变化）；benchmarks 缺口与候选清单 | `归档/_refresh_meta.py`、`归档/_benchmarks_report.py` |
| 研究库管线 | 研究数据的校验、修订留痕、digest 链、RAG 索引生成与同步 | `归档/research_db.py`、`归档/research_rag.py` |

## 安装与运行

### 环境要求

| 项 | 要求 | 说明 |
|---|---|---|
| 操作系统 | Windows 10 / 11 | 便携版只提供 Windows 产物；服务端可用 Node 跨平台运行 |
| Node.js | ≥ 22.13 | 需要内置 `node:sqlite`、`node --test` 与 `--experimental-test-coverage` |
| Python | 3.10+ | 仅研究库管线与自测需要；打包版不依赖 |
| Microsoft Edge | 任意较新版本 | 仅无头 UI 回归脚本 `npm run ui` 需要 |

### 便携版（推荐）

1. 从 `管理平台/dist/` 取最新 `v*-便携版.exe`，SHA256 与体积见 `管理平台/dist/RELEASE.md`。
2. 双击运行；首次启动在 `~/.ai-oss-console/data/` 复制最小种子（1 演示源 / 1 演示任务 / 0 日志 / 空成果）。
3. 在「数据源」与「任务」页确认或新建配置，点击「立即执行」；到「成果库」与「研究成果」查看归档与档案。

### 源码方式

```bash
cd 管理平台
npm ci
env -u ELECTRON_RUN_AS_NODE -u NODE_OPTIONS npm start   # 桌面开发态
node server.js                                          # 仅浏览器：http://127.0.0.1:3000
```

成功标志：终端打印本地监听地址；浏览器打开后总览页显示计数与下一步引导；`GET /api/health` 返回 `{"ok":true,...}` 且 `storage` 为 `sqlite`。

### 构建便携版

```bash
cd 管理平台
env -u ELECTRON_RUN_AS_NODE -u NODE_OPTIONS ELECTRON_BUILDER_OFFLINE=true \
  node node_modules/electron-builder/out/cli/cli.js --win portable \
  -c.electronDist=node_modules/electron/dist -c.directories.output=dist_roundN
```

完整发布（版本校验 → 同步使用说明 → 打包 → 解 asar 核对 → SHA256 → 写 `RELEASE.md` → 打标签）使用 `npm run release`。

## 配置说明

### 数据落点

| 位置 | 内容 |
|---|---|
| `~/.ai-oss-console/data/console.db` | 成果（`results`）与日志（`logs`）的 SQLite 数据库（WAL 模式） |
| `~/.ai-oss-console/data/config.json` | 模型服务与通用设置（界面保存，文件可手改） |
| `~/.ai-oss-console/data/sources.json`、`tasks.json`、`state.json` | 数据源、任务与调度状态 |
| `~/.ai-oss-console/data/backups/` | 脱敏快照（格式 v2，`masked: true`） |
| `~/.ai-oss-console/data/research/rag_index.json` | 内置 BM25 索引与 digest 清单（随包复制） |

### 关键配置项

| 配置项 | 含义 | 默认值 |
|---|---|---|
| `llm.enabled` | 是否启用大模型归纳（关闭时走规则降级） | `false` |
| `llm.baseUrl` / `llm.apiKey` / `llm.model` | 模型服务地址、密钥、模型名 | OpenAI 兼容默认值，密钥为空 |
| `llm.compat` | 协议适配（`openai` / `dashscope` / `custom`） | `openai` |
| `llm.temperature` / `llm.maxTokens` / `llm.timeoutMs` | 采样温度、最大输出、超时 | `0.3` / `2048` / `60000` |
| `general.pageSize` | 成果与日志每页条数 | `30` |
| `general.logRetention` / `general.resultRetention` | 日志与成果保留上限 | `500` / `3000` |

### 密钥与环境变量

- 密钥只保存在本机数据目录与界面掩码后的配置中；快照落盘前统一脱敏，恢复时沿用本机当前密钥；导出含密钥需显式参数。
- `AI_CONSOLE_DATA_DIR`：覆盖数据目录（桌面版由主进程注入用户目录）。
- `AI_CONSOLE_ROOT`：工作区根目录（本地文档数据源与相对路径的基准）。
- `AI_CONSOLE_RAG_INDEX`：指定 RAG 索引文件路径（缺省用 `data/research/rag_index.json`）。
- `AI_CONSOLE_UPDATE_URL`：更新检查清单地址（只读提示，不自动下载）。
- `AI_CONSOLE_STORAGE`：v2.0.0 起已移除，存储固定为 SQLite。

## 使用示例

**1. 启动服务并检查健康状态**

```bash
cd 管理平台
node server.js
# 另开终端
curl -s http://127.0.0.1:3000/api/health
```

返回 `data.status`、`data.storage`、`data.counts` 等字段，可用于确认服务与存储状态。

**2. 检索研究档案**

```bash
curl -s "http://127.0.0.1:3000/api/research/search?q=KV%20Cache&top=5"
```

返回与命令行 `python 归档/research_rag.py search "KV Cache"` 同形的命中片段与分数；在「研究成果 → 项目档案」弹窗中可查看证据片段并导出 Markdown。

**3. 导出成果**

```bash
curl -s "http://127.0.0.1:3000/api/export?format=md" -o results.md
```

**4. 生成内容保鲜报表**

```bash
python 归档/_refresh_meta.py
```

报表写入 `归档/项目研究库/reports/refresh_meta_<日期>.md`；加 `--fetch` 可调用 GitHub API 刷新元数据（需 `GH_TOKEN`），加 `--apply` 经受控路径写回研究库。

**5. 检查公开镜像是否会泄露敏感信息**

```bash
cd 管理平台
node scripts/mirror-public.mjs --dry-run
```

列出白名单文件并执行正则与高熵串扫描；命中即失败退出，不写入任何文件。

## 目录结构

```text
.
├─ README.md / README.en.md            # 十一章双语门面
├─ CONTRIBUTING.md / SECURITY.md / CODE_OF_CONDUCT.md / LICENSE
├─ docs/                               # 文档包：INDEX / 架构 / 决策 / 运维 / 使用 / 测试 / 排障 / 引用台账
├─ records/TODO.md                     # 待办清单（记录双件之一）
├─ 总导航_README.md / 按约束索引.md      # 知识库总入口与索引
├─ 能力方向_*.md                        # 13 份能力方向长文
├─ 研究成果总入口_*.html                # 单文件离线总入口
├─ 管理平台/                            # Electron 桌面工具
│  ├─ server.js                        # 本地 HTTP 服务与 /api/*
│  ├─ lib/                             # 存储、采集插件、归纳引擎、LLM、密钥、备份、检索
│  ├─ desktop/                         # Electron 主进程与 preload
│  ├─ public/                          # 原生 ESM 前端（core / views / 样式 / 研究数据）
│  ├─ test/                            # node:test 单测与契约测试、无头 Edge UI 回归
│  ├─ scripts/                         # 基准、发布、版本校验、类型检查、覆盖率、镜像
│  └─ data/                            # 随包种子 data/seed 与研究索引 data/research
├─ 归档/                                # 研究库管线、研究数据、保鲜与缺口报表
├─ .gitea/workflows/                   # 内部 Gitea CI（四 job + 周定时保鲜）
└─ .github/workflows/                  # 公开 GitHub CI（单 job 门禁）
```

## 测试

| 层 | 命令 | 判据 |
|---|---|---|
| 服务端与契约测试 | `cd 管理平台 && npm test` | 69 例全过（含 API 形状、备份往返、迁移幂等） |
| UI 回归 | `cd 管理平台 && npm run ui` | 无头 Edge 13 项断言全过，控制台无 CSP / JS 错误 |
| 覆盖率门禁 | `cd 管理平台 && node scripts/check-coverage.mjs` | 整体 ≥ 65%，10 个关键模块 ≥ 70% |
| 静态检查 | `cd 管理平台 && npm run lint && npm run typecheck` | ESLint 0 error 0 warning；项目源码 0 类型诊断 |
| 性能基准 | `cd 管理平台 && npm run bench` | 对比 `bench-baseline.json`，p95 退化 > 20% 告警 |
| 版本一致性 | `cd 管理平台 && npm run check:release` | package / lock / CHANGELOG / 使用说明一致 |
| 研究库自测 | `python 归档/_test_research_db.py` 等五套 | 五套全过（51 / 25 / 23 / 38 / 12） |
| 检索对齐与索引 | `cd 管理平台 && node scripts/align-rag.mjs && node scripts/sync-rag.mjs --check` | 20/20 查询 top-5 一致；索引 digest 一致 |
| 公开镜像扫描 | `cd 管理平台 && node scripts/mirror-public.mjs --dry-run` | 正则 9 类与高熵串 0 命中 |

- 内部 Gitea CI（`.gitea/workflows/ci.yml`）在每次推送运行四类 job：测试与覆盖率/基准、lint 与类型检查、Python 五套自测与检索对齐、版本与镜像检查。
- 公开 GitHub CI（`.github/workflows/ci.yml`）在每次推送与 PR 运行测试、覆盖率、lint、类型检查与版本校验，顶部徽章指向该工作流。
- 测试分层、口径与未覆盖项见 [docs/TESTING.md](docs/TESTING.md)；故障排查见 [docs/TROUBLESHOOTING.md](docs/TROUBLESHOOTING.md)。

## 贡献指南

- 提问与反馈：使用 GitHub Issue 模板（缺陷报告 / 功能建议）；安全问题不要公开提交，按 [SECURITY.md](SECURITY.md) 私下报告。
- 接收 Pull Request：先开 Issue 对齐问题与方案，再按 [.github/PULL_REQUEST_TEMPLATE.md](.github/PULL_REQUEST_TEMPLATE.md) 清单提交；协作行为遵循 [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)。
- 提交纪律、代码与测试约定见 [CONTRIBUTING.md](CONTRIBUTING.md)；文档包结构与核心术语中英对照见 [docs/INDEX.md](docs/INDEX.md)。
- 提交前需通过：`npm test`、`npm run lint`、`npm run typecheck`、`node scripts/check-coverage.mjs`、`npm run check:release`。
- 公共契约变更（接口语义、数据结构、桌面桥接方法、数据目录）必须在 `管理平台/CHANGELOG.md` 说明并递增主版本。
- 公开仓为脱敏镜像：由白名单与 secret 扫描生成，不直接向公开仓推送内部文件；镜像流程见 [docs/OPERATIONS.md](docs/OPERATIONS.md)。

## 许可证

本项目采用 **Apache License 2.0**（SPDX：`Apache-2.0`），全文见 [LICENSE](LICENSE)。

- 第三方依赖与引用清单见 [docs/THIRD-PARTY.md](docs/THIRD-PARTY.md)；依赖按其自身许可证执行。
- 知识库正文引用的上游开源仓库仅使用公开元数据与 README 摘录，各仓库许可证以研究库记录为准，不复制源码。
- 便携版未做代码签名，Windows SmartScreen 可能提示未知发布者；请以 `管理平台/dist/RELEASE.md` 中的 SHA256 为准。
