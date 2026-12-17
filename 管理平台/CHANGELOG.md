# 变更日志

本文件遵循 **Keep a Changelog 2.0**；版本语义采用 **SemVer 2.0.0**。

- **版本号唯一来源**：`package.json` 的 `version` 字段。便携版文件名由构建模板注入该版本，界面版本号取自 Electron 的 `app.getVersion()`；文档不再复制数值。
- **公共契约**（决定 SemVer 递增位）：便携版启动方式与数据目录 `~/.ai-oss-console`；`desktopAPI` 暴露给渲染进程的方法；`data/*.json` 的结构与结果 `formatVersion=2`；`/api/*` 路由语义。破坏以上契约才升 MAJOR。
- `v` 前缀只用于标签与产物文件名，语义版本本身不带 `v`。

## [Unreleased]

_暂无_

## [2.0.1] - 2026-12-17

### Added

- GitHub Actions 工作流 `.github/workflows/ci.yml`（windows-latest：`npm ci` → 测试 → 覆盖率 → ESLint → 类型检查 → 版本一致性；`permissions: contents: read`、`concurrency` 防踩踏）。
- 文档包补齐到仓库根 `docs/`：`INDEX.md`、`DECISIONS.md`、`OPERATIONS.md`、`TESTING.md`、`CONTRIBUTING.md`、`TROUBLESHOOTING.md`、`THIRD-PARTY.md`、`MIGRATION.md`；记录双件载体 `records/TODO.md` 与 `管理平台/CHANGELOG.md`。
- 根 `README.en.md`（十一章英文版，与中文版逐章对齐）；`README.md` 按维护手册 v4.1 重写为十一章（H1 → 徽章 → 语言切换 → 目录 → 各章）。
- 公开镜像白名单纳入根 `docs/`、`records/`、`README.en.md`。

### Changed

- 许可证统一为 **Apache-2.0**：`LICENSE` 替换为 Apache-2.0 全文，`package.json` 的 `license` 字段与 README 徽章 / 许可证节四处同值（与项目维护手册 2026-12-03 许可裁定一致）。
- 文档目录收敛：`管理平台/docs/{user-guide,ARCHITECTURE,release-notes,adr,screenshots}` 迁移到 `docs/{USAGE,ARCHITECTURE,release-notes,adr,screenshots}`；`scripts/sync-guide.mjs`、`scripts/check-release.mjs`、`scripts/release.mjs` 改读 `docs/USAGE.md`；映射见 `docs/MIGRATION.md`。
- Gitea CI 的 `lint` job（ESLint + 类型检查）由 `continue-on-error` 转为阻断。

### Fixed

- `scripts/typecheck.mjs`：只统计项目源码诊断，过滤 `@types/node` 间接引入的 `node_modules` 第三方 JS 诊断并打印忽略条数，修复 Gitea CI 类型检查红。
- `scripts/check-coverage.mjs`：强制 `--test-reporter=tap` 并兼容 TAP（`#`）与 spec（`ℹ`）前缀，修复 Node 24 runner 上「未解析到 all files 覆盖率行」。

## [2.0.0] - 2026-12-17

### Added

- **内容保鲜自动化**：`归档/_refresh_meta.py`（离线过期度报表 / `--fetch` 调 GitHub API 刷新 stars、archived、pushed_at、license / `--apply` 复用 `research_db.py` 受控路径写回并留痕）与 `.gitea/workflows/refresh-meta.yml`（每周定时 + 手动 `apply`）；首份报表 `归档/项目研究库/reports/refresh_meta_2026-12-17.md`（>90 天未刷新 557、已归档 24、star 显著下降 0、license 变化 0）。
- **benchmarks 缺口专项**：`归档/_benchmarks_report.py` 产出 `归档/项目研究库/reports/benchmarks_gap_2026-12-17.md` 与候选清单 `归档/项目研究库/inbox/benchmarks_candidates_2026-12-17.json`（缺口 1,490 / 候选 979 / 仍缺 511；证据不足不补造，本轮补齐 0）。
- **数据源插件化**：`lib/collectors/{index,github,rss,webpage,local}.js` 提供 `register(name, { collect, test })` 注册表，`lib/collector.js` 只做分发；新增类型只需一个文件 + 一行注册。
- **更新检查与诊断导出**：`desktop/main.js` 启动时静默比对更新清单（`AI_CONSOLE_UPDATE_URL` 或 `update-source.json`，仅提示不下载、不执行）；托盘「导出诊断日志（本地，可选）」导出内存日志环（不含密钥）。
- **最小种子打包**：新增 `data/seed/`（1 演示源 / 1 演示任务 / 0 日志 / 空成果），`seedDataIfNeeded` 优先读取 `data/seed`，`build.files` 不再打包开发态 `data/*.json`。
- **契约测试** `test/contract.test.js`：`/api/*` 响应字段形状快照、错误响应形状、备份导出/导入/恢复往返、JSON→DB 迁移幂等、「v2.0 固定 SQLite 且不回写 JSON」。
- **覆盖率与基准门禁**：`scripts/check-coverage.mjs`（`node --experimental-test-coverage` 解析，关键模块行覆盖 ≥ 70%、整体 ≥ 65%）、`bench-baseline.json` 基线（sync.p95Ms 1.756 / results.p95Ms 2.676 / batch200.p99OpMs 0.83）与 `scripts/bench.mjs` 的 p95 退化 > 20% 告警。
- **开源化材料**：仓库根 `CONTRIBUTING.md`、`SECURITY.md`、`CODE_OF_CONDUCT.md`、`.github/ISSUE_TEMPLATE/{bug_report,feature_request}.yml`、`.github/PULL_REQUEST_TEMPLATE.md`；`管理平台/docs/ARCHITECTURE.md`（三层图 / 数据流 / 存储 / 校验链 / 扩展点）；`管理平台/scripts/mirror-public.mjs`（白名单镜像 + 9 类正则与高熵串扫描，命中即中止）；`管理平台/docs/screenshots/` 深浅主题截图与 README「界面预览」。
- CI 增强：`.gitea/workflows/ci.yml` 增加覆盖率门禁、性能基准、检索对齐（`scripts/align-rag.mjs`）、RAG digest 校验（`scripts/sync-rag.mjs --check`）、公开镜像扫描（`mirror-public.mjs --dry-run`）；新增 `.gitea/workflows/refresh-meta.yml` 定时任务。

### Changed

- **公共契约变更**：`data/` 目录新增 `console.db` 为 results / logs 的唯一存储，运行期不再回写 `results.json` / `logs.json`；随包种子改为 `data/seed/` 最小种子（首次启动复制到用户目录）；`GET /api/health` 的 `storage` 固定为 `sqlite`。升级时 1.x 的旧 JSON 仍会自动迁移并改名 `*.migrated-<时间戳>` 只读保留。
- 存储层 `lib/store.js` 收敛为 SQLite-only：移除 `AI_CONSOLE_STORAGE=json` 回退开关与 results / logs 的 JSON 读写分支；运行时缺少 `node:sqlite` 时启动即报错并提示所需 Node 版本。
- `scripts/release.mjs` 的 asar 核对清单纳入 `lib/collectors/*` 与 `data/seed/*`；`bench.mjs` 的 `storage` 字段固定为 `sqlite`。
- 管理平台 `README.md`、`docs/user-guide.md`、`docs/release-notes.md`、`docs/adr/0002-storage-sqlite.md` 同步存储契约、开源化文档与公开镜像说明；根 `README.md` 增加界面预览与文档导航。

### Removed

- 环境变量 `AI_CONSOLE_STORAGE=json` 与 JSON 存储回退路径（含 `test/storage-json.test.js`）；需要 JSON 存储请使用 v1.4.0 便携版。

### Fixed

- 修正 `test/contract.test.js` 中未使用的辅助函数（ESLint 0 warning）。

## [1.4.0] - 2026-12-17

### Added

- **SQLite 存储层**：`results` 与 `logs` 迁移到 `node:sqlite`（WAL + `synchronous=NORMAL` + `busy_timeout`，`PRAGMA user_version=2`），零新增运行时依赖；`config / sources / tasks / state` 保持 JSON。首次启动自动迁移旧 JSON，校验 `COUNT(*)` 与内容摘要一致后把旧文件改名 `*.migrated-<时间戳>` 只读保留；支持 `AI_CONSOLE_STORAGE=json` 回滚开关与运行时不可用时自动回退。
- 存储层新增日志/成果专用查询：列表不读 `steps_json` 本体（`json_array_length` 取 `stepsCount`）、按任务/状态/分类/关键词筛选、分页、计数、裁剪与聚合均由 SQL 完成；JSON 侧写入改为 `fs.promises` 串行队列。
- **研究库 BM25 检索 JS 移植**（`lib/research-search.js`）：与 `归档/research_rag.py` 逐函数对照，内置索引（`data/research/rag_index.json`，4,891 片段，附 digest 清单），`scripts/sync-rag.mjs` 同步与校验；`scripts/align-rag.mjs` 20 条固定查询与 Python CLI 的 top-5 来源与分数完全一致。
- 新路由 `GET /api/research/search?q=&top=&kind=`（与 CLI `rag search --json` 同形）与 `GET /api/research/export?id=`（档案 Markdown）。
- 项目档案弹窗增强：关联关系按类型分组并支持跳转；「检索原文片段」展示 BM25 证据片段；「导出 Markdown」下载档案（定位 / 分析 / 证据链 / 关联关系）。
- **前端 ESM 模块化**：`public/app.js` 入口 76 行，拆分为 `public/core/{dom,api,state,router,ui,search,poll,theme}.js` 与 `public/views/{overview,config,sources,backups,tasks,logs,results,research,atlas}.js`；跨模块可变状态收敛到 `core/state.js` 的 `S`；ESLint 纳入前端模块。
- **浅色主题**：颜色收口到 CSS 变量（`--ink` / `--c-*` / 表面渐变变量等），`html[data-theme]` 手动切换 + `@media (prefers-color-scheme: light)` 跟随系统，顶栏「主题」按钮，localStorage 键 `aioss.theme`；`prefers-reduced-motion` 保留。
- 一键发布脚本 `scripts/release.mjs`：版本校验 → 同步使用说明 → RAG digest 校验 → electron-builder 打包 → 解 asar 核对清单 → SHA256 → 写 `dist/RELEASE.md` → 打 tag；`dist/使用说明.txt` 由 `docs/user-guide.md` 经 `scripts/sync-guide.mjs` 生成。
- 备份格式升级到 v2（`VERSION=2`，兼容读取 v1）；JSON 配置/状态文件写入 `_schemaVersion`，读取缺省视为 1 并按表驱动迁移。
- 接口错误响应新增 `code` 字段（`E_NOT_FOUND / E_VALIDATION / E_CONFLICT / E_BUSY / E_TOO_LARGE`），前端 `api()` 按错误码给出人话提示；`error` 字段保留兼容。
- 新增 `test/db.test.js`、`test/storage-json.test.js`、`test/research-search.test.js`（JS 测试 65+），`docs/adr/0002-storage-sqlite.md`。

### Changed

- 阶段 0 的日志计数/进度/列表止血补丁收敛进存储层：`/api/sync` 走 `store.signature()` 与 `COUNT(*)` 缓存，日志写入递增 `logVersion` 使缓存及时失效；进度仍只存内存，结束时随日志状态一次写入。
- `POST /api/config` 调小保留条数后通过存储层裁剪；`/api/overview` 的按日统计与最近日志由存储层聚合，不再全量读取日志步骤。
- `GET /api/health` 新增 `storage` 字段（`sqlite` / `json`）。
- `engine` 归档写入改用 `store.writeAsync`（SQLite 事务 / JSON 异步队列），日志步骤批量追加改为单行/单条更新。
- `lib/engine.js` 日志写入路径改用 `appendLogSteps / updateLog`，移除对整表 JSON 的重写。

### Fixed

- 研究库数据加载失败或缺失时给出明确占位与错误提示；档案检索/导出失败返回标准错误码。

## [1.3.0] - 2026-12-17

### Added

- 工程门禁：`.gitea/workflows/ci.yml`（Node 测试 + 五套 Python 自测 + 版本校验 + 非阻断 lint/typecheck）、`scripts/check-release.mjs` 版本一致性校验、ESLint 9 flat config、`tsconfig` 驱动的 `tsc --checkJs` 类型检查。
- 自动化测试从 7 例扩展到 50+：新增 `classify / secrets / backup / engine / llm / providers / collector` 七套单测，以及研究分册 CSP、静态 ETag/304、快照脱敏与恢复、RSS 非法协议丢弃等安全断言。
- 纯函数拆分：`lib/classify.js`（评分 / 分类 / 标签 / 降级字段 / 指纹 / `planDedup`）与 `lib/secrets.js`（掩码 / 沿用密钥 / 脱敏 / 恢复），`server.js`、`engine.js`、`backup.js` 统一引用。
- 研究库数据延迟加载：首屏不再同步加载 11 MB 的 `research-projects-data.js`，进入研究成果的档案页签时按需注入脚本并展示“加载中”占位。
- 静态资源支持 `ETag`（`"<mtimeMs>-<size>"`）与 `If-None-Match` → 304，`Cache-Control: no-cache`；API 维持 `no-store`。
- 新增 `scripts/bench.mjs`（研究数据解析、`/api/sync` p95、`/api/logs` 体积、`/api/results` 读 p95、200 条批处理事件循环阻塞，输出 `bench-report.json`）。
- 新增 `test/ui/ui-smoke.mjs`：基于无头 Edge + CDP 的 UI 回归（7 视图切换、总览数字、成果分页与链接白名单、研究库懒加载、命令面板、控制台无错误）。
- 文档：`docs/user-guide.md`（由使用说明转写，面向用户）、`docs/release-notes.md`、`scripts/sync-guide.mjs` 同步 `dist/使用说明.txt`。

### Changed

- `engine.scheduleNext` 支持传入锚点时间 `fromMs` 便于测试与跨日/跨周计算；`isTransientLLMError` 补充识别 `rate limit` 文案。
- `GET /api/logs` 的 `steps` 裁剪与进度内存化保持 v1.2.1 行为不变（本版本仅加固测试）。
- 清理 `lib/engine.js`、`lib/llm.js`、`lib/modelmeta.js` 的未使用变量，ESLint 0 error 0 warning，`tsc` 0 error。

### Security

- 自动 / 手动快照落盘前统一脱敏（`masked: true`），快照文件不再包含明文 LLM 密钥或数据源 token；恢复与导入时沿用本机已保存的真值。
- Electron 主窗口与研究分窗启用 `sandbox: true`。
- `/research/*.html` 响应统一附加收敛 CSP（`script-src 'self' 'unsafe-inline'; object-src 'none'; base-uri 'self'`）。
- 成果卡统一经 `safeHref()` 白名单渲染链接；RSS 采集丢弃非 `http(s)` 协议的条目。

## [1.2.1] - 2026-12-17

### Fixed

- `/api/sync` 不再每次全量解析 `logs.json`：日志文件的 mtime/size 纳入计数缓存签名，2.55 MB 日志样本下探针延迟降至 < 1 ms，且写入后计数立即可见。
- 任务进度更新不再逐条重写 `logs.json`：实时进度只保存在内存，`GET /api/logs/:id` 对运行中日志按任务合并最新 `progress`，消除批处理期间的同步阻塞与写放大。
- `GET /api/logs` 列表默认裁剪 `steps`（附 `stepsCount`），响应体积从数 MB 降至 KB 级；`?detail=1` 保持返回完整轨迹，日志抽屉与复制/下载不受影响。

### Added

- 仓库根 `LICENSE`（MIT）、根 `README.md` 与管理平台 `README.md`（定位、目录、数据流、API 清单、开发与构建命令）。
- 新增 3 条服务端回归断言：日志计数缓存与免重读、进度不落盘且详情合并、日志列表裁剪与 `detail=1`。

### Changed

- 总导航中便携版产物描述改为指向 `管理平台/dist/` 下最新 `v*-便携版.exe`，不再写死版本号与体积。
- 清理仓库内历史 `_backup_before_*` 目录（移出仓库归档）与临时构建目录。

## [1.2.0] - 2026-12-17

### Added

- 总览新增“工作区脉冲”状态摘要、动态“下一步”引导（仅展示未完成步骤，全部完成后切换为日常操作）、最近执行 KPI 与成果/日志直达入口。
- 新增 `npm test` 服务端回归测试（Node 内置 test runner，零新增依赖），覆盖安全边界、计数缓存、版本同步与本地源约束。
- 界面补齐可访问性语义：导航改为原生按钮并同步 `aria-current`，模态框/抽屉补充 dialog 语义，搜索与筛选控件补充 `aria-label`，完善 `:focus-visible` 与 `prefers-reduced-motion`。

### Changed

- 统一界面视觉：重做顶栏/侧边栏层次、总览状态横幅、成果库自适应双列卡片、数据源/任务/日志/配置与研究成果面板的间距、描边、状态色与动效。
- 成果卡自动隐藏与摘要重复的模板化“要点”句（仅保留有信息增量的 AI 要点），搜索/筛选与空态保持原有能力。
- 研究成果项目档案改为页签激活时按需构建索引；研究检索加入 120ms 防抖；空闲进度轮询降频并由同步探针按需唤醒。
- 服务端高频状态探针使用基于 rev 与文件 mtime/size 的计数缓存；总览一次读取所需数据，避免重复读盘。
- `package.json` 与 `package-lock.json` 版本统一为 `1.2.0`（修正 lockfile 落后于单一版本源的问题）。

### Fixed

- 修复桌面“数据目录”按钮成功打开时弹出空提示的问题。
- 修复导航切换不复位滚动位置、以及数据源描述为空时表格出现空行的问题。

### Security

- 服务端仅接受回环 Host，拒绝跨源写请求；响应补充 CSP、nosniff、Referrer-Policy、X-Frame-Options。
- 桌面 IPC 路径校验改用 `path.relative` 边界判断；主窗口导航限制在本地应用源，统一拒绝无必要的浏览器权限请求。
- 本地数据源扫描拒绝符号链接与越界真实路径，防止通过链接读取工作区外文件。

## [1.1.0] - 2026-12-16

### Added

- 模型配置页精简重构：单列聚焦布局、服务商/模型下拉选择器、多入口胶囊切换、高级设置折叠、底部操作条。
- OpenCode / OpenCode Go 预设与协议适配：4 个入口、按 `type=chat` 展示全部文本模型、自动携带 `x-opencode-session` 与自定义 User-Agent。
- 公共模型参数目录 `lib/model-meta.json`（37 家服务商 / 1245 模型）与 24 小时后台刷新；厂商返回值优先，目录补齐上下文、最大输出、推理能力、免费标记。
- 本机知识库接入：2 个数据源、1 个定时任务、21 份工作区文档；定时任务格式 v2、指纹增量更新、并发与重试、5 秒调度、前端 2.5 秒自动同步。
- 备份与恢复模块：备份/脱敏/merge|replace/恢复前留存。
- 研究库本地 RAG 检索与批量接地深化：84/84 方案 L4；新增 `归档/_rag_field_sweep.py` 与 12 项清洗自测，支持多目标合并、按 `(target, field)` 断点续跑、严格证据回查。
- Gitea 内部权威仓 `zcx/ai-oss-project-summary`：版本号单一来源、显式路径提交、四项推送自证；仅推 Gitea，不配置 GitHub remote。

### Changed

- 模型列表拉取取消 400 条截断（上限 2000），Gemini/Anthropic 自动分页；过滤图像、音频、音乐、向量等非对话模型；列表缓存加版本号，旧缓存自动失效。
- 模型名称与参数预设刷新到 2026-12 当前目录（GPT-6、Claude 5.5、Gemini 4、DeepSeek V4、Qwen4、GLM-5.4、Kimi K3.1、MiniMax M4 等）。
- 配置存储与保存接口语义保持不变；旧配置可直接沿用。
- 研究库字段扫描最终补齐 9172/10679 个字段、覆盖 1715 个仓库；数据库 v474，全库平均 94.7，L4 仓库 1899，证据 14824（含摘录 88.0%），`verify --strict` 通过。剩余 1507 个字段以 `benchmarks` 为主，本地证据无基准数据可核对，按不编造原则保留缺口。

### Fixed

- 清空密钥后保存被误拦、仅保存通用设置导致模型参数被清空、模型列表加载期显示不准确等配置页问题。
- 修复 `subq-savant-1.4-free` 等原生 Responses 模型被过滤的问题，以及 OpenCode Go 网关 `400 MissingSessionID` 连接失败。
- 修复 2 组近似重复摘要，使 `verify --strict` 恢复通过。
- 便携版打包排除运行时生成的 `data/opencode-session.txt`，避免把开发机会话 ID 固化进发布包；应用首次运行时仍会在用户数据目录重新生成。
- 清理遗留的 OpenCode 专属定时任务、数据源、分类标签与执行日志；原 10 条生态仓库成果按用途重分类为编程 Agent 3 / 模型网关 1 / 工具与插件 6，成果总数保持 31。
- 修复测试对数据状态敏感导致的假失败（无摘录档案清零后自足造样本）。

## [1.0.0] - 2026-12-14

### Added

- 首个便携版：Electron 桌面壳、7 个视图、数据源/定时任务/成果库/日志/模型配置/研究成果、本地 JSON 存储与静态资源。
