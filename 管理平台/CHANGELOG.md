# 变更日志

本文件遵循 **Keep a Changelog 2.0**；版本语义采用 **SemVer 2.0.0**。

- **版本号唯一来源**：`package.json` 的 `version` 字段。便携版文件名由构建模板注入该版本，界面版本号取自 Electron 的 `app.getVersion()`；文档不再复制数值。
- **公共契约**（决定 SemVer 递增位）：便携版启动方式与数据目录 `~/.ai-oss-console`；`desktopAPI` 暴露给渲染进程的方法；`data/*.json` 的结构与结果 `formatVersion=2`；`/api/*` 路由语义。破坏以上契约才升 MAJOR。
- `v` 前缀只用于标签与产物文件名，语义版本本身不带 `v`。

## [Unreleased]

_暂无_

## [2.1.4] - 2026-12-23

### Fixed
- **研究文库补齐《Agent 工程化研究 · 最终版》**：`build-research-library.mjs` 增加报告 ID 映射、显式摘要与正文全文收录；研究库由 54 资产 / 39 文档 / 15 报告增至 55 资产 / 40 文档 / 16 报告，报告可在研究文库中检索与阅读。
- **知识库资产摘要修正**：`kb-7b01b13576b8` 的摘要不再取「发版说明」段落，改为报告主结论（143 期清单、749 条记录、691 个项目、四条失效边界、29 条可证伪预测、MRA 与 f·L 治理阈值）。
- **成果库采集闭环**：报告源文件纳入 `归档/` 顶层采集范围，成果记录 `externalId` 对齐 `local_归档/Agent工程化研究-最终版.md`；每日「知识库每日同步与规则归档」任务可发现该文件并按指纹跳过/更新，不再是一次性手工记录。
- **知识库本地条目去重键修正**：`file://` 与 `/research/...` 等应用内 URL 不再作为唯一键，统一回退标题；清理重复追加条目，知识库由 2,192 条去重为 2,106 条（12 个方向），后续同步 `added=0 / skipped=32`。

### Changed
- `归档/Agent工程化研究-最终版.md` 作为研究库与采集源的统一副本；桌面端升级后研究文库显示 55 个资产。

## [2.1.3] - 2026-12-23

### Fixed
- **rerank 不再设置固定输出预算**：推理型模型会把 `max_tokens` 全部用于 reasoning，导致正文为空并回退 BM25。`llm.buildRequest` 现支持显式 `maxTokens: null`，OpenAI 兼容协议不再发送 `max_tokens` / `max_completion_tokens`，由后端模型自行决定输出长度；`rerank` 同时启用 `jsonMode` 与 `ignoreThinking`，并保留空响应、解析失败、调用失败的回退。
- **实机复验**：查询「Agent Harness 评测 基准 可靠性」返回 `{"requested":true,"applied":true,"reason":null}`；前 5 名由 BM25 的 `g-mini-swe-agent`、`3.2 纳入标准`、`4.3 自主任务`、`g-codex`、`g-openmanus` 重排为 `3.2 纳入标准`、`4.3 自主任务`、`h-swe-bench`、`g-claude-code`、`g-agentless`。

## [2.1.2] - 2026-12-22

### Fixed
- **LLM rerank 在推理模型上解析失败**：旧实现仅分配 256 输出 token，推理模型把预算全部用于推理，返回空内容。现将预算提升至 1,536（尊重更高显式配置）、固定 `temperature=0` 并关闭推理档位；兼容 `{"order":[...]}`、裸数组、代码围栏及 `ranking`/`indices`/`result` 形态；空响应、解析失败与调用失败分别标记原因。实机复验 `applied=true`。
- **研究成果深色横幅在浅色主题下不可读**：标题、说明、KPI 标签/数值及导图域节点、项目节点改用浅色文字；KPI 渐变只覆盖 `background-image`，保留 `background-clip:text`；浅色主题下选中节点保留深色文字，深色主题不受影响。

### Docs
- 新增《实机验证记录（2026-12-22）》：使用用户配置的远端模型与研究报告跑通导入、检索、采集、LLM 归纳、成果、导出、备份与 Vault；API 27/27、浏览器 UI 29/29、既有 UI 回归 67/67、单元测试 335/335 通过。

## [2.1.1] - 2026-12-22

### Fixed
- 重新打包客户端以包含最新研究文库：`refresh_meta_2026-12-22` 与 `benchmarks_gap_2026-12-22` 两份报表及 54 篇文库（2.1.0 产物内嵌 52 篇）。

### Changed
- 维护整理：审查报告与整改说明迁入 `records/过程文档/`；旧构建 1.4 GB 归档至 `归档/_builds_2026-12-22/`（含 MANIFEST）；清理 `__pycache__` 与 QA 空目录。
- 检查器与自测修正：`_verify_structure.py` 链接扫描忽略代码块；`_test_research_db_rag.py` 接受 project 命中。

> 无应用代码、接口或数据结构变更；升级仅需替换便携版 exe。

## [2.1.0] - 2026-12-22

### 2026-12-22 全维度审查整改

#### Security
- **出站请求安全网关**：新增 `lib/net-guard.js`，采集器与 Vault 远程同步统一经 `safeFetch`——协议白名单、DNS 解析后校验全部地址（拒私网/回环/链路本地/`::ffff:` 映射/NAT64/6to4）、逐跳重定向复检（≤3 跳，跨源剥离 Authorization/Cookie）、流式响应体上限（默认 16 MB，`AI_CONSOLE_MAX_RESPONSE_BYTES` 可调）与超时。访问本机/内网服务需显式 `AI_CONSOLE_ALLOW_PRIVATE_NET=1`。
- **密钥静态加密**：`config.json` / `sources.json` / `mp-session.json` 的密钥字段改为 AES-256-GCM（`enc:v1:` 前缀），密钥来自 `data/.secret-key`（0600）或 `AI_CONSOLE_SECRET_KEY`；读写对调用方透明，备份仍按脱敏口径导出。
- **本地源边界收口**：`local` 采集器默认根目录改为 `AI_CONSOLE_ROOT` 或 `DATA_DIR/workspace`，不再回落到仓库根；扩展名白名单由服务端固定为 `.md/.txt/.html/.htm`。
- **多用户写权限**：Phase A（共享数据目录）下数据源、模型列表、连接测试、Vault 远程同步仅 admin；Phase B（每租户独立目录）member 管理自己的数据。
- **会话与响应头**：会话增加 12 小时绝对寿命；非回环访问强制 `Secure` Cookie；未知用户执行等价 scrypt 抹平时序；新增 COOP / CORP / Permissions-Policy；写请求同时校验 `Sec-Fetch-Site`。
- **研究分册 CSP**：由 `unsafe-inline` 改为每响应注入 nonce。
- **镜像脱敏扫描**：`mirror-public.mjs` 对超长单行按 4000 字符窗口切片扫描，不再整体跳过（此前两个最大数据文件完全逃过门禁）。

#### Performance
- **检索**：BM25 增加 token→片段倒排，只对命中片段打分；`/api/vault/status` 改读 `manifest.json`（<1 KB），不再解析 13 MB 数据包。
- **存储**：SQLite 增加 `wal_autocheckpoint=1000`、16 MB 页缓存、周期 `wal_checkpoint(PASSIVE)`，关闭时 `TRUNCATE`。
- **静态资源**：文本资源按 `Accept-Encoding` 即时 gzip；Service Worker 不再缓存 `research-projects-data.js` 与研究文库分片，普通资源上限 2 MB。

#### Changed
- **RAG 索引以权威库为源**：`research_rag.py` 为 `research_db.json` 中未被覆盖的仓库/方案补档案级片段（project 266 → 2,163），长段落硬切改为句边界 + 150 字符重叠；索引重建为 7,671 片段，JS/Python 20/20 对齐。
- **新鲜度口径**：`_refresh_meta.py` 把 `pushedAt` 缺失单列「新鲜度未知」，不再静默跳过。
- **可读性与键盘可达**：浅色主题正文/副标题改为 AA 级色值；筛选 chip 改为 `<button aria-pressed>`；表单 label 自动关联控件；Tab 焦点陷阱覆盖抽屉/命令面板/确认框。
- **筛选持久化**：成果库分类与关键词刷新后保留（sessionStorage）。

#### Docs / Ops
- 文档数字改为以命令输出为准，新增 `npm run check:docs` 拦截过期硬编码；修正 README「无账号体系」、路由/测试/模块/断言/档案数；补 `E_SSRF_BLOCKED` 等错误码与 `/api/logs/:id` 404 语义。
- 新增 `lib/logger.js` 落盘日志（5 MB 轮转 / 保留 7 天）；`/api/health` 增加 WAL、磁盘余量与 `degraded` 状态；监控脚本读取桌面运行时端口并在服务不可达时补发 webhook。
- 发布增加 Authenticode 校验（未签名默认拒绝，`ALLOW_UNSIGNED=1` 仅本地验证）；补 `engines`、CI 对齐 Node 24、CI 构建对外便携版；新增 `check:coverage` / `check:docs` / `build:linux` / `build:mac` 脚本。

### 2026-12-22 续：剩余落后项推进

#### Added
- **插件 `write:notes` 权限桥**：脚本只返回 `result.__writes`（≤20 条、单篇 ≤256KB、仅 `.md`、路径必须落在 Vault 根内），由父进程校验后落盘；支持 `create`/`overwrite`/`append`，未声明权限返回 403 `E_PLUGIN_PERMISSION`；沙箱仍不向 vm 暴露任何宿主函数。新增 `test/vault-plugin-write.test.js`（4 项）。
- **检索过滤与可选 rerank**：`/api/research/search` 支持 `doc` / `repo` / `minScore` 过滤；`rerank=1` 时用已配置 LLM 对 top-20 重排（未启用、失败或解析失败自动回退 BM25，响应带 `rerank.reason`）。新增 `lib/research-rerank.js` 与 `test/research-rerank.test.js`（3 项）。
- **i18n 门禁**：`npm run check:i18n` 校验 `tw()` 文案英文覆盖；补齐移动端连接与公众号页面 28 条缺失翻译（tw 覆盖 66/66）。

#### Changed
- **CI 跨平台产物**：`npm run build:exe` 已在本机离线实跑通过（产出 112 MB 便携版）；CI 增加产物存在性与 SHA256 校验、上传 artifact；新增 `package-linux`（AppImage）与 `package-mac`（dmg）任务，仅在手动触发或打标签时运行。
- **RAG 索引库外片段归零**：`research_rag.py` 构建时剔除 `research_db.json` 之外的 project 片段；当前 2,163 条 project 片段全部可回溯到权威库。
- **归档去重评估**：全量比对 2,980 个跟踪文件，精确重复 286 组 / 420 份，可回收 36.9 MB；其中快照内可安全删除的仅 136 份 / 7.9 MB。收益有限且涉及备份目录，本轮未删除，结论记录在 `records/过程文档/整改说明_2026-12-22.md`。
#### Added
- **i18n DOM 层**：新增 `public/core/dom-i18n.js`，只翻译界面外壳（按钮 / 标签 / 表头 / 空状态 / 提示）且要求整串命中词典；`TEXT_EN` 扩到 230 条，`tw()` 覆盖 66/66，完整 UI 文案覆盖 154/485（31.8%）；UI 回归新增英文模式与切回还原断言（63 项）。
- **跨平台图标**：新增 `build/icon.png`（1024×1024，由 `build/make_icon.py` 程序化生成），Linux / macOS 构建使用。
- **可选嵌入检索（零新增依赖）**：新增 `lib/research-embed.js` / `lib/research-hybrid.js`——调用已配置的 OpenAI 兼容 `/embeddings`，int8 量化落盘到 `data/research/embeddings.json`，查询用 RRF 融合 BM25 与余弦；`GET /api/research/search?hybrid=1`，`GET /api/research/embeddings/status`，`POST /api/research/embeddings/build`。默认关闭，未启用/未建索引/索引过期时自动回退 BM25。
- **嵌入检索设置卡片**：配置页新增「嵌入检索」面板（开关 / 模型名 / 状态 / 刷新 / 一键构建），配置字段 `llm.embeddingsEnabled` 与 `llm.embeddingModel` 随配置保存；构建中禁用按钮，完成后回显模型、维度、向量数与过期提示。

#### Changed
- **仓库瘦身**：`git gc` 将松散对象 109.48 MiB 压到 0，`.git` 约 202 MB → 98 MB（未改写历史）。
- **归档去重结论**：140 份精确重复候选中 124 份被清单 / 文档引用，实际可安全删除仅 16 份 / 0.5 MB；未删除，`scripts/archive-dedupe.mjs` 保留为可选工具。
- **Linux 构建验证**：Windows 上 `--linux dir` 因复用 Windows 版 Electron 失败（预期），配置本身有效；由 CI ubuntu runner 验证。
- **覆盖率门禁与测试对齐**：`check-coverage` 增加 `--test-concurrency=1`，与 `npm test` 同口径，消除并发端口冲突导致的偶发失败。
- **离线启动健壮性**：Service Worker 安装时递归缓存 `app.js` 的静态模块图（≤80 个，失败回退 CORE），版本更新后断网首开不再缺模块。



### Security

- **P5-S5 前端输出转义（Batch 1，2026-12-20）**：新增 `public/core/sanitize.js`（危险标签/事件属性/脚本协议净化，UMD 供页面与 Node 测试共用）；搜索面板 `meta`/`icon` 转义；知识库页表格单元格与全部富文本块改走净化；数据源样本链接与公众号头像改用 `safeHref` 协议白名单（`core/dom.js`）并移除内联 `onerror`；新增 `test/frontend-sanitize.test.js`；核实后的前端待改进清单见 `records/过程文档/vault2-audit/frontend-todo-2026-12-20.md`。
- **P5-S1 安全边界收紧（2026-12-20）**：跨源放行改为显式清单（默认仅 Capacitor 移动壳 `https://localhost` / `capacitor://localhost`，其他来源需 `AI_CONSOLE_ALLOWED_ORIGINS`），不再放行任意回环端口；`GET /api/backup/export?secrets=1` 与 `GET /api/backups/:id/export?secrets=1` 改为「同源 + `X-AI-Console-Confirm: export-secrets` 确认头」，启用 `AI_CONSOLE_ALLOWED_HOSTS` 时默认拒绝（需 `AI_CONSOLE_ALLOW_SECRET_EXPORT=1`）；备份页导出明文密钥时自动带确认头；新增 `test/server-origin.test.js`。

### Changed

- **SW 缓存版本按内容摘要自动失效（2026-12-21）**：`sw.js` 的 `VERSION` 改为 `aioss-__SW_DIGEST__` 占位符；新增 `scripts/sw-version.mjs` 按 CORE 文件内容计算 8 位摘要；`release.mjs` 在打包前注入、`finally` 还原，`build-portable.mjs` 只改产物；`check:release` 拒绝提交带摘要的产物，`check:pwa` 校验版本格式。新增 `test/sw-version.test.js`（3 项）。
- **离线缓存覆盖研究快照（2026-12-21）**：`专题v1` / `专题v2` / `全景扩展` / `总入口` 纳入 SW CORE（17 个文件 / 478KB，上限 2MB）；修复导航请求离线时无条件回退 `index.html` 的问题——先精确匹配请求 URL，再回退 SPA 入口，研究分册可离线直开；`check:pwa` 增加 CORE 体积统计与 2MB 上限（`AI_CONSOLE_PWA_CORE_MAX_KB` 可调）。SW 版本升到 `aioss-v7`。
- **member 权限边界（2026-12-21）**：多用户模式下 `POST /api/config`、明文密钥导出（`?secrets=1`）与 script 插件运行仅 `admin` 可用，member 返回 403；单用户模式不变。
- **会话持久化（2026-12-21）**：会话写入 `<base>/sessions.json`（0600，仅存 token 的 SHA-256 与 CSRF），重启后按 30 分钟 TTL 恢复；`resetSessions()` 同步清理文件。
- **租户模式静态资源登录门（2026-12-21）**：未登录访问页面 302 到 `/login.html`（新增登录页与 `core/login.js`）；登录页本身放行。
- **插件运行配额（2026-12-21）**：每租户每插件默认 30 次/分钟（`AI_CONSOLE_PLUGIN_RATE` 可调），超限 429 `E_PLUGIN_QUOTA`。
- **调度器轮询抖动（2026-12-21）**：每租户定时器 5s + 0–500ms 抖动，避免多租户同刻触发。
- **覆盖率门禁（2026-12-21）**：`check-coverage` 显式校验子进程退出码；关键模块新增 auth / trust / plugin-sign / plugins / scheduler-watch / tenant-scheduler。
- **插件能力预取（2026-12-21）**：按 ADR-0008 §4.2 实现声明式能力通道——manifest 用 `entry.prefetch` 声明 `search` / `notes` / `http`，父进程按权限取数后以纯 JSON 注入 `input.__vault`，**不向 vm 暴露任何函数**（否则 `fn.constructor` 即可逃逸）；`net:http` 仅允许 https 且拒绝本机/私网地址，单条 ≤256KB、总量 ≤1MB、预取总时限 8s，单条失败只影响该 key；`write:notes` 仍未开放。新增 `test/vault-plugin-capabilities.test.js`（5 项）。
- **插件权限清单与随包吊销（2026-12-21）**：`plugins.validate` 归一化权限码（`read`/`search` → `read:notes`/`search:notes`，去重），脚本插件声明 `net:http` / `write:notes` 直接拒绝（权限桥未实现，避免误以为可用）；运行结果回显生效的 `permissions`。`trust.mergeSeed()` 在服务启动时合并 `data/seed/trust/revocations.json`（只增不减、损坏仅告警不阻塞启动），新增种子占位文件。新增 `test/vault-plugin-permissions.test.js`（5 项）与 `vault-trust.test.js` 的 mergeSeed 用例。
- **README 双语校验（2026-12-21）**：新增 `管理平台/scripts/verify_readmes.py`（仅标准库）与 `npm run check:readmes`——校验章节数、使用示例编号与命令行中英逐条一致、第 6 条签名示例必须包含 `--max-depth` 与 `plugin-sign-batch.sh`、相对链接存在、不写死便携版版本号；新增 `test/readmes.test.js`（2 项）在 `npm test` 内做同等回归，无 Python 的环境也能守住。
- **批量签名脚本（2026-12-21）**：新增 `scripts/plugin-sign-batch.sh` 与 `npm run plugin:sign:batch`——对目录/文件批量 `sign` 并逐份 `verify`，失败即非零退出并汇总清单；支持**递归扫描子目录**（默认全深度，`--max-depth N` 可限制层数；默认剪掉 `.git` / `node_modules` / `dist*`）、`--exclude` 额外排除、`--out` 按相对路径镜像、`--pattern`、`--dry-run`、带空格文件名与已签名文件跳过；新增 `test/plugin-sign-batch.test.js`（5 项，无 bash 环境自动跳过）；`--help` 增加用法示例（含 `--max-depth`），README 中英文「使用示例」补签名流程。需要 bash（Git Bash / WSL）。
- **信任库公钥规范化（2026-12-21）**：`data/trust/plugin-keys.json` 入库前统一转为 base64 SPKI——PEM 与 base64 指向同一把钥匙时幂等，不再因写法不同误报 `E_TRUST_CONFLICT`；读取时同样规范化（旧条目自动收敛），冲突判断改为比较公钥材料而非字符串。
- **插件信任门接入运行路径（2026-12-21，破坏性）**：`plugins.run()` 在参数校验后、执行前调用 `checkTrust()`——先判吊销（插件级 `403 E_PLUGIN_REVOKED`，对 recipe 同样生效；密钥级按不可信处理），再按类型验签（script 默认要求签名，recipe 不要求）；未签名 / 密钥不可信 / 摘要不符 / 信任库损坏一律 `403 E_PLUGIN_UNTRUSTED`（fail-closed，不静默放行）。本机开发可用 `AI_CONSOLE_ALLOW_UNSIGNED_PLUGINS=1` 放行未签名脚本，启用 `AI_CONSOLE_MULTIUSER` 时该开关强制失效。**未签名脚本的调用方（含现有 API 调用）需补签名或临时打开该开关。** `plugin-sign` 导出 `isKeyRevoked` / `isPluginRevoked`，`trust` 的吊销判定改为复用同一实现；新增 `test/vault-plugin-trust-gate.test.js`（8 项），`vault-plugins.test.js` 显式打开开关以继续只测沙箱行为。
- **P5-S2 归档改增量合并（2026-12-20）**：新增 `db.mergeResults` / `store.mergeResults`，引擎归档由「读快照 → 全表 DELETE + 重插」改为按 id（缺失时按 sourceId+externalId）增量 upsert + 裁剪；新行使用递减 rowid 保持「rowid 升序 = 新→旧」语义，多进程写同一数据目录不再互相覆盖；新增 `test/db-merge.test.js`。
- **P5-S3 发布门禁（2026-12-20）**：新增 `scripts/release-gates.mjs`（测试 / 覆盖率 / lint / 类型 / 安全 / API 文档 / PWA / 版本一致性），`scripts/release.mjs` 在打包前串联执行，任一失败即中止；`--skip-gates` 需同时设置 `AI_CONSOLE_RELEASE_UNSAFE=1`；新增 `test/release-gates.test.js`。
- **Phase 5-S6：推理家族判定统一（2026-12-20）**：`providers.isReasoningModel()` 成为唯一判定（`o1/o3/o4/o5` 与 `gpt-5/gpt-6` 系列，容忍 `openrouter` 风格前缀），`inferThinking` 与 `llm.buildRequest` 共用；修复 `gpt-6` 仍发送 `temperature` 的隐患。新增 `test/reasoning-family.test.js`（真值表 + `buildRequest` + `inferThinking`）。
- **Phase 5-S6：知识库分类表统一（2026-12-20）**：新增 `lib/kb-taxonomy.js`，`DIRECTIONS` / `DOMAIN_TO_DIRECTION` / `DOMAIN_LABELS` 成为单一事实源；`kb-docs`、`knowledge-export`、`knowledge` 三处各自的副本改为引用（`knowledge.DOMAIN_LABEL` 仍是同一对象）；顺带补上内容生成/应用形态/具身智能/视觉/数据/移动端六个领域的中文标签。新增 `test/kb-taxonomy.test.js`（同源引用、映射自洽、`directionOf` 回退）。
- **Phase 5-S6：`stripHtml` 实体解码与 `getDoc` 重复读（2026-12-20）**：`lib/util.js` 的 `stripHtml` 支持十进制/十六进制数字实体（`&#39;` `&#x27;` `&#8212;`）与常见命名实体，`<br>` 显式转空格，实体解码放在去标签之后（`&lt;script&gt;` 这类转义文本不会再被二次删除）；`lib/kb-docs.js` 的 `getDoc` 由三次 `readFileSync` 改为读一次复用。新增 `test/util-strip-html.test.js`（5 项）。
- **Phase 5-S6：engine 巨型函数拆分（2026-12-20）**：`executeTask`（220 行）拆为 `makeCtx` / `collectSources` / `planBatch` / `buildArtifact` / `processItem` / `enrichBatch` / `archiveBatch` / `buildFinishMessage` / `finalizeRun` 九个阶段函数，编排函数缩到约 20 行；`fatal` 等跨 worker 状态改由 `ctx` 显式承载，不再依赖闭包共享。拆分方案与边界见 `records/过程文档/vault2-audit/engine-split-plan-2026-12-20.md`；`engine.test.js` + `engine-task.test.js` 全绿。
- **P5-S5 Batch 5：research 共享模块（2026-12-20）**：新增 `public/core/shared-ui.js`（UMD：`esc` / `safeHref` / `fmtBytes` / `fmtNum` / `downloadText` / `copyText` / `mdToHtml`）与 `public/core/download.js`（ESM 包装）；知识库文档 / 知识库 / 研究缺口 三页改为加载共享模块并删除内联实现（转义、安全链接、格式化、下载、剪贴板、Markdown 渲染各一份）；视图侧下载/剪贴板（backups / results / logs / research）统一走 `downloadText` / `copyText`；新增 `test/frontend-shared-ui.test.js`。
- **P5-S5 Batch 5：CSS 变量合并与选择器收敛（2026-12-20）**：三处 `:root` 合并为一处（`--ease` / `--surface-*` 与主题变量上移），删除 `.sidebar` / `.topbar` / `.panel` / `.btn.tiny` / `.result-list` 的覆盖式追加（最终值折叠进原规则）；`a` / `button` / `svg` 全局选择器改为 `:where(#app)` 限定（零特异性，不改变层叠）。新增 `scripts/css-snapshot.mjs`（`npm run css:snapshot`，`--compare` 对比改前改后）：本次**计算样式零差异**，UI 56/56。
- **日志版本计数合并（2026-12-20）**：`db.logRev()`（日志写入序号）成为唯一计数器，`store.signature()` 直接读取它；移除 store 内并存的 `logVersion`，避免两个进程内计数器各自递增。
- **P5-S5 Batch 4：增量渲染（2026-12-20）**：新增 `core/render-cache.js`（数据签名跳过 DOM 重建）、`core/append-diff.js`（日志仅追加判定）与 `core/rev.js`（`/api/sync` 的 `rev + counts.logs + logRev` 指纹）；服务端新增日志写入序号 `logRev`（插入/更新/追加步骤/裁剪/清空都 +1，`/api/sync` 暴露），成果 / 任务 / 日志 / 总览全部在**发请求前**比对指纹与视图状态，命中即跳过；本地写操作（删除成果、任务启停/删除/保存、清空日志、任务开跑）自动 `invalidate`。基准：`results_100` 13.4 → **0 ms**、`tasks` 4.5 → **0 ms**、`logs` 17.1 → **0 ms**、`overview` 9.4 → **0 ms**（重复渲染）；新增 `test/frontend-render-cache.test.js`、`test/frontend-append-diff.test.js`、`test/frontend-rev.test.js`、`test/log-rev.test.js`。
- **P5-S5 Batch 4：列表事件委托（全视图，2026-12-20）**：`logs` / `results` / `tasks` / `sources` / `backups` / `atlas` / `research` 的列表与卡片均改为容器级委托（`core/dom.js` 新增 `delegate` / `delegateKeys` / `focusable`），条目与按钮不再逐次绑定；基准对比：`logs_listeners` **400 → 0**、`results_listeners` **105 → 0**、`tasks_listeners` **50 → 0**；渲染耗时基本不变（瓶颈在 DOM 构建而非监听器）；UI 56/56 无退化。
- **Batch 4 渲染基线（2026-12-20）**：新增 `scripts/bench-ui.mjs`（`npm run bench:ui`，无头 Edge + CDP，种子 600 成果 / 300 日志 / 10 任务）与 `?bench=1` 渲染钩子；记录全量重渲染（成果 30/60/100 条、任务、日志、总览）、单次渲染监听器重绑次数、atlas 加载/建索引/渲染耗时，写入 `ui-bench-report.json`，`--baseline` 另存 `ui-bench-baseline.json`；基线解读见 `records/过程文档/vault2-audit/render-baseline-2026-12-20.md`。基线：results_100 13.3ms/105 监听器、logs 15.6ms/400 监听器、atlas 加载 365ms/索引 31ms/渲染 6.3ms。
- **P5-S5 Batch 3 余项（2026-12-20）**：新增 `core/overlay-stack.js`，搜索/抽屉/模态/确认框按打开顺序入栈，Esc 只关闭最上层且输入框内也生效（FE-63）；`core/dom.js` 新增 `clickable`，日志项、最近执行、图鉴卡、研究选型与报告卡支持 Tab 聚焦 + Enter/Space 触发（FE-64）；`#healthText` / `#resSummary` / `#usageRange` 增加 `role=status` + `aria-live`（FE-66）；新增 `test/frontend-overlay.test.js`，UI 断言 49→52。
- **P5-S5 Batch 2 余项 + Batch 3 起步（2026-12-20）**：公众号扫码轮询在切走视图或页面隐藏时停止（FE-17），登出失败有提示（FE-28）；页面隐藏时暂停健康探针、同步探针降频到 15s，恢复可见立即补一次（FE-19）；任务页「日志」入口读取失败给出提示（FE-27）；总览用量面板读取失败显示占位（FE-30）；成果摘要改为先截断后转义（FE-50）；模态框补焦点管理（打开聚焦首个控件、Tab 在框内循环、关闭还原触发元素，FE-61/62），UI 断言 47→49。
- **P5-S5 Batch 2：请求超时与过期响应（2026-12-20）**：`core/api.js` 默认 120s 超时（`withTimeout` + AbortController；超时抛 `E_TIMEOUT`、外部取消抛 `E_ABORTED`，`timeout: 0` 可关闭，用于备份恢复/导入、数据源测试、模型连通性测试）；成果页与任务页引入 `createLatest` 渲染序号，慢请求不再覆盖新结果，并补请求失败的可重试空态；日志抽屉用同一序号令牌防「关闭后被旧回包重新打开」与「轮询串台」，轮询改为「仅 running 继续 + 总次数 300 / 连续失败 5 次上限」（`core/poll-budget.js`），耗尽后停止并提示；新增 `test/frontend-async.test.js` 与 UI 竞态断言（47 项）。
- **P5-S4 性能：静态流式 + SQL 聚合 + 增量写入（2026-12-20）**：静态资源改为异步 `stat` + `createReadStream` 流式输出（保留 `Content-Length`、ETag/304、HEAD 与入口/研究分册 CSP 分支），不再每请求同步整读；`GET /api/overview` 改用 `COUNT(*)` + `GROUP BY` 聚合（`store.countResults` / `store.categoryCounts`），不再全量读出成果表；`GET /api/search` 改用 SQL `LIKE` + `LIMIT` 并返回总数（`store.searchResults` / `store.searchLogsPage`），替代全表读出后 JS 过滤；`db.replaceAll` 改为增量写入（同集合同顺序只 UPDATE 变化行、纯前置追加只 INSERT 新行、集合或顺序变化才在事务内重建）；新增 `test/db-replace.test.js`、`test/overview-search.test.js`。

### Added

- **Service Worker 注册下沉（2026-12-21）**：新增 `public/core/sw-register.js`（`?nosw=1` 跳过、自动化 `navigator.webdriver` 默认跳过、`?sw=1` 强制），SPA 与研究分册（知识库 / 知识库文档 / 研究缺口 / 研究文库）共用；`app.js` 移除内联注册；`sw.js` 预缓存加入该脚本并升到 `aioss-v6`。研究分册首次在线访问后即可离线打开；Playwright 离线 spec 改为走共享注册路径（`?sw=1`）。
- **Playwright 离线回归（2026-12-21）**：新增 `test/ui/offline.playwright.mjs` 与 `npm run ui:offline`——真实 Chromium 下断网编辑 → 离线刷新（SW + IndexedDB）→ 重连合并；devDependency 增加 `playwright`（Chromium 通过 `npx playwright install chromium` 安装，未安装时用例自动跳过）；运行时依赖仍为 0。
- **离线回归（2026-12-21）**：`test/ui/ui-smoke.mjs` 新增断网场景——CDP `Network.emulateNetworkConditions` 模拟断网 → 编辑并保存（离线/待同步）→ 离线刷新（SW + IndexedDB 恢复）→ 重连回放并合并回磁盘；UI 断言 56→60。仓库保持零第三方依赖，未引入 Playwright，CDP 网络模拟与 `context.setOffline` 等价。
- **离线回放基准（2026-12-21）**：`bench.mjs` 增加 `offlineReplay`（100 条排队 op 一次性回放，实测 2.36ms / 0.024ms 每 op），写入 `bench-baseline.json`。
- **CRDT 规模压测（2026-12-21）**：新增 `test/vault-crdt-scale.test.js`——1 万 op 分批推送并压缩、100 并发订阅广播、2MB 上限拒绝；`bench.mjs` 增加 `crdtScale`（10k op 推送总耗时 / p50 / p95、100 订阅广播耗时），基线写入 `bench-baseline.json`。订阅上限 64→128（`AI_CONSOLE_CRDT_MAX_SUBS` 可调）。
- **外部编辑监听（2026-12-21）**：`lib/vault/crdt.js` 为打开的协同文档启动 `fs.watchFile`（默认 1s 轮询、300ms 防抖，`persistent:false`），磁盘被外部改写时自动 `resync`（磁盘优先），并用写入时间排除自身投影；`status()` 增加 `watching` / `externalEdits` / `lastExternalAt`。可用 `AI_CONSOLE_CRDT_WATCH=0` 关闭，`AI_CONSOLE_CRDT_WATCH_MS` / `_DEBOUNCE_MS` 调整间隔。新增 `test/vault-crdt-watch.test.js`。
- **监控指标端点（2026-12-21）**：新增 `GET /api/metrics`（多用户下仅 admin），Prometheus 文本输出成果/数据源/任务/日志总数与每租户调度器指标；路由 90→91。
- **ADR-0009（2026-12-21）**：插件能力通道固定为声明式预取、不做 RPC 桥；OS 级沙箱暂不引入，记录触发重新评估的条件。
- **登录页（2026-12-21）**：`public/login.html` + `public/core/login.js`，适配 `script-src 'self'` CSP。
- **调度器监控轮询（2026-12-21）**：新增 `lib/scheduler-watch.js`（纯函数判定）与 `npm run watch:scheduler`——轮询 `GET /api/scheduler/status`，`running=false` / 从未 tick / `lastTickAt` 超过阈值（默认 30s）即告警；同一告警按 `--repeat` 去重，恢复时发 recover；支持 `--once`（有告警退出码 1，便于 cron/CI）、`--webhook` 推送 JSON、多用户下 `--user/--password`（admin，会话失效自动重登）。新增 `test/scheduler-watch.test.js`（8 项）。
- **租户调度器状态 API（2026-12-21）**：新增 `GET /api/scheduler/status`（多用户模式下仅 admin），返回每个租户的 `running` / `lastTickAt` / `activeTasks` 与 `mode`；`engine.schedulerStatus()` 汇总定时器、上次 tick 与按租户前缀统计的活跃任务数。路由 89→90。
- **按租户的后台调度器（2026-12-21）**：新增 `lib/tenant-scheduler.js`，`engine` 改为多作用域调度——每个租户一个 5s 轮询定时器，定时器在 `store.runAs(userId)` 内创建与触发，**任务执行身份即该租户**（数据目录、日志、LLM 配置均取该租户）；`running` / `progressMap` 按「租户|taskId」隔离，避免同名任务互相阻塞；用户新增/删除时自动启停；租户模式由 `AI_CONSOLE_TENANT_MODE=1` 开启（Phase A 每实例模式不受影响）。新增 multitenant 调度器用例。
- **多租户 Phase B：进程内多租户（2026-12-21）**：`store` 增加 `runAs(userId)` / `currentUser()` / `tenantDir()`（`AsyncLocalStorage`），`DATA_DIR` 改为按上下文解析的 getter；`lib/db.js` 与 `lib/vault/db.js` 改为按路径多句柄（每租户独立 `console.db` / `vault-index.db`）；`kb-docs` / `knowledge` / `knowledge-export` / `modelmeta` / `mpsession` / `engine` 的模块级路径常量改为函数；CRDT 内存文档表按租户前缀隔离；用户表与插件信任库固定在基础数据目录（机器级）。新增 `scripts/multiuser.mjs tenant` 打印单进程多租户启动命令与 `test/multitenant.test.js`（2 项：store 层 + HTTP 层双租户隔离）。边界：租户模式下后台调度器不启动、静态资源共享、会话仍在内存。
- **多用户鉴权 Phase A（2026-12-21）**：新增 `lib/auth.js`（用户表 `users.json` + scrypt 口令 + 内存会话 + CSRF + 登录限流 5 次/5 分钟）与 `scripts/multiuser.mjs`（`init` / `add-user` / `list` / `env`，按用户生成独立数据目录与端口）；`AI_CONSOLE_MULTIUSER=1` 时 `/api/*` 需会话 cookie，写请求需 `X-AI-Console-CSRF`；新增 6 条 `/api/auth/*` 路由（83→89）与 `admin`/`member` 角色（Phase A 仅落实用户管理权限）。默认关闭，单用户回环模式行为不变。新增 `test/auth.test.js`（5 项）与 `test/auth-api.test.js`（1 项）。
- **Phase 6：迁移与回滚演练 + 客户端形态门禁（2026-12-20）**：`npm run drill:dr` 从 6 项扩展到 15 项断言——快照恢复之外，新增 results / logs 的关库重开（计数、内容、steps、`logRev` 单调）与「删除 `crdt_docs` / `crdt_ops` + `user_version=1` 回退 Vault 1.x」演练（重开自动重建空表、笔记索引不丢）；新增 `scripts/check-clients.mjs`（`npm run check:clients`，34 项断言）校验 Electron asar 清单、Capacitor `webDir` 内入口与共享模块、便携包复制目录与前端资产存在性，并作为第 9 项发布门禁接入 `release-gates.mjs`；`check:pwa` 增加 Service Worker 预缓存文件存在性校验。
- **Phase 6：发布手册（2026-12-20）**：新增 `docs/RELEASE.md`（版本与 CHANGELOG、9 项门禁、构建产物、代码签名、发布前清单、回滚与已知限制）；`check:release` 校验手册章节、声明的门禁数量与 `release-gates.mjs` 一致、签名脚本存在；`docs/INDEX.md` / `OPERATIONS.md` / `TESTING.md` / `STRUCTURE.md` / `CLIENTS.md` 同步。
- **FE-31 首屏加载失败提示（2026-12-20）**：新增 `public/core/boot-guard.js`（普通脚本，CSP `script-src 'self'` 下可用）：捕获 `SCRIPT` / `LINK` 加载失败并显示具体资源地址，8 秒内 `window.__appReady` 未置位时提示「界面未能启动」；`index.html` 增加 `#bootError` 容器，`app.js` 启动完成后置位；Service Worker 预缓存清单补入该脚本（`aioss-v5`）。新增 `test/frontend-boot.test.js`（4 项，含假 DOM 执行验证）。
- **P1-5 协同压缩回归（2026-12-20）**：新增 `test/vault-crdt-compact.test.js`：2000 条 op 推送后 `crdt_ops` 归零、`crdt_docs.snapshot` 与 `base_vector` 写入、落后副本改走快照且正文一致、已对齐副本无增量。
- **插件信任库与签名 CLI（2026-12-20）**：新增 `lib/vault/trust.js`（`data/trust/plugin-keys.json` 与 `revocations.json` 的读写）——原子写 + 0600、同 keyId 公钥冲突需显式 `replace`、`retire` 保留记录以验证历史签名、key / plugin 级吊销、`mergeRevocations` 只增不减、文件损坏抛 `E_TRUST_CORRUPT`（不静默当空库）；新增 `scripts/plugin-sign.mjs` 与 `npm run plugin:sign`（`keygen` / `pubkey` / `sign` / `verify` / `trust list|add|remove|retire` / `revoke key|plugin` / `status`），`plugin-sign.js` 导出 `parsePublicKey` 复用公钥解析；新增 `test/vault-trust.test.js`（6 项）与 `test/plugin-sign-cli.test.js`（4 项，含篡改与吊销后非零退出）。插件运行路径仍未接线。
- **插件签名校验模块（2026-12-20）**：新增 `lib/vault/plugin-sign.js`（ADR-0008 §3 的纯函数实现，无文件 IO）——规范化 manifest（键排序、permissions 去重排序、code 不进入）、代码哈希、`sha256(canonical + "\n" + codeHash)` 摘要、Ed25519 签名与验签；`verify()` 按「格式 → keyId 可信 → 未停用 → 未吊销（key / plugin）→ 摘要 → 验签」返回 `{ ok, code, reason }`，script 默认要求签名、recipe 默认放行。**运行路径未接线**（`plugins.run()` 不变）。新增 `test/vault-plugin-sign.test.js`（9 项：固定 JWK 私钥的黄金样例、键序/权限序无关性、篡改检测、信任与吊销、格式与公钥异常）。
- **ADR-0008 起草：插件签名与多用户鉴权（2026-12-20）**：新增 `docs/adr/0008-plugin-signing-and-multi-user-auth.md`（状态：提议中，未实现）——Ed25519 签名覆盖「规范化 manifest + 代码哈希」、本机信任库 `data/trust/plugin-keys.json`、key / plugin 级吊销清单、能力码（`read:notes` / `search:notes` / `list:notes` / `net:http`）与父进程权限桥、进程级多用户隔离与 `users/<id>/` 数据目录、scrypt 口令 + 会话 + CSRF 双提交、回滚与验收设计。`DECISIONS.md` 增 D-016 并补 D-017 标注 D-015「暂不引入 CRDT/强沙箱」已被 ADR-0005/0006 取代；`INDEX.md`、`OPERATIONS.md` §10.2/10.3、`ROADMAP` P6-5 同步引用。新增 `test/docs-adr.test.js`（4 项）校验 ADR 编号/状态行、INDEX 登记与 DECISIONS 链接可达。
- **类型事实源 `lib/types.js`（2026-12-20）**：`Result` / `LogEntry` / `Progress` / `Task` / `Source` / `Block` / `Asset` / `Direction` / `EngineCtx` 九个 JSDoc typedef，`db.rowToResult`、`db.rowToLog`、`engine.makeCtx`、`store.mergeResults` 已标注；文件锁定为纯声明（`test/types-doc.test.js` 防止混入运行时代码）。标注过程当场发现一处文档错误：`EngineCtx.fatal` 实际是 `e.message` 字符串而非 `Error` 对象，已按实现更正。
- **Vault 2.0 架构升级（2026-12-20）**：全项目只读审计落盘（后端 140 / 前端 99 / 质量 65 条发现，`records/过程文档/vault2-audit/`），产出 `docs/VAULT_2_0_ROADMAP.md`（Phase 0–6 步骤、依赖、风险与回滚、功能不退化回归矩阵）。新增零依赖 CRDT 内核 `public/core/vault-crdt.js`（RGA 文本 + LWW 映射，浏览器与 Node 同构）与协同服务端 `lib/vault/crdt.js`（文档注册表、append-only op 日志、SSE 广播、Markdown/Canvas 投影、>2000 op 压缩）；新增 7 条 `/api/vault/crdt/*` 路由（76→83）；插件脚本改为子进程 + `node:vm` 沙箱 `lib/vault/sandbox.js`（超时/内存/输出硬限、路径脱敏、审计缓冲）；新增 Canvas 编辑器 `public/core/canvas-editor.js`（模型与 DOM 分离、Obsidian 字段保真、撤销重做、分组、连线）与离线同步层 `public/core/vault-sync.js`（IndexedDB 副本 + 离线队列 + SSE/轮询）；知识库文档页接入笔记协同编辑器与 Canvas 编辑器（保留旧渲染与 `canvas/save` 回退）；`vault-index.db` schema 1→2（`crdt_docs` / `crdt_ops`，幂等迁移）；新增 ADR 0005 / 0006 / 0007。`npm test` 144→201，UI 断言 39→46（含「协同保存后 Markdown 投影回磁盘」端到端断言），`check:api` 83/83，lint / typecheck / security / pwa / release 门禁全绿。
- **Vault Core P0（2026-12-20）**：新增 `lib/vault/`（路径边界、frontmatter、wikilink、SQLite/BM25 索引、导入导出、重命名）与 8 个 `/api/vault/*` 路由（57→65）；现有 `knowledge-base` 作为首个 managed Vault，2,988 条条目虚拟化，研究库只做虚拟节点；新增 `scripts/vault-*.mjs`、`test/vault-api.test.js`、`test/vault-security.test.js`，知识库文档页增加 Vault 状态/反链/链接健康。`npm test` 137→139，UI 32→34。
- **Vault Core P1（2026-12-20）**：新增 `GET /api/vault/graph`、`POST /api/vault/query`、`POST /api/vault/canvas/{import,export}`；图谱合并 Vault 与研究库虚拟节点，查询 DSL 支持 type/vault/tag/direction/domain/repo/stars/text/sort/limit，Canvas 支持导入与导出；路由 65→69；UI 34→36。
- **Vault Core P2（2026-12-20）**：新增 `GET /api/vault/suggestions/:id`、`POST /api/vault/sync`、`POST /api/vault/plugins/run`（Recipe + 受限脚本）、`GET /api/vault/canvas/{list,read}`、`POST /api/vault/canvas/save`、`POST /api/vault/remote/sync`（WebDAV/HTTP 快照、冲突副本）；PWA 缓存知识库文档页与只读 Vault API；SiYuan `.sy`、JEX ZIP 导入；1,000 篇 fixture；路由 69→76；UI 36→39。
- **2026H2 路线图首批全量执行（2026-12-19）**：数据源 13→27 类（GitLab/Gitee/Codeberg、npm/PyPI/crates/Maven、Semantic Scholar/DBLP/Papers with Code、V2EX/Reddit/YouTube、sitemap）；新增任务-源级 `source-state` 游标/ETag/断点续跑，OpenAlex/Crossref/HN/HF/Bilibili/掘金分页；网页正文/JSON-LD/PDF 抽取与 GitHub README/Releases/Issues 可选深采；URL 规范化/0.94 标题近重复/来源评分与质量排序、清理 14 条旧本地路径重复（256→242，保留 HN 同名不同 URL）、查询扩展、全源每主机限流与 Retry-After；源健康指标进入总览；API 预算、PWA 静态验收、安全审计、恢复演练与 CI 便携包/APK 构建。`npm test` 121→137（UI 16→32），整体覆盖率 87.15%→86.95%，`server.js` 80.21%、`providers.js` 83.03%；bench RAG p95 17.4ms，恢复演练 RTO 53ms。
- **API 写入校验硬化（2026-12-19）**：`/api/sources` 校验已注册类型与 config 对象；`/api/tasks` 校验 sourceIds 存在/去重、调度类型与时间、rules 对象；新增 `engine.normalizeSchedule()`。`PUT /api/sources/:id` 改为返回更新后的对象，与创建/任务接口一致。新增 `test/server-validation.test.js`，`npm test` 117→121，整体覆盖率 86.34%→87.15%，`server.js` 70.78%→77.97%。
- **AgentHarness 5 仓库扩容入库（2026-12-19）**：KnowWork、meta-harness-tbench2-artifact、ace、prime-agent、everos 经 `_additions` → `_apply_additions` → `_dump_projects` → `_gen_docs` → `sync_new_repos` → L4 批次入库；研究库 v536→v538，仓库 2074→2079、档案 2158→2163、关系 5214→5224、证据 16901→16916、L4 2163/2163；5 条深度 97，`verify --strict` 通过。方向 A、总导航、约束索引、生态全景、研究文库与种子同步。
- **LLM 协议离线测试（2026-12-19）**：新增 `test/llm-chat.test.js` 6 条用例，覆盖 OpenAI/Anthropic 成功响应、数组 content、400 可选参数剥离重试、超时/5xx/非 JSON/缺 content、`testConnection` 与 `classifyItem`；`llm.js` 行覆盖率 54.48%→98.57%，整体 84.3%→86.34%。
- **Windows 客户端可运行与离线打包（2026-12-19）**：`npx electron .` 实测启动（服务 127.0.0.1:8498，调度与采集正常）；`electron-builder` 因联网下载 NSIS/winCodeSign 超时未能产出安装包，改为手工组装 `dist/portable-app`（约 390 MB），双击启动后 `/api/health` 返回 ok、首页 200。步骤写入 `docs/OPERATIONS.md` §9。
- **客户端连接设置（2026-12-19）**：新增 `core/connect-url.js`（地址归一化）与 `core/connect.js`（「连接服务」面板：测试连接、保存到 `localStorage('aioss.apiBase')` 并重载），手机端首次启动或连不上服务时自动弹出；Android 工程加 `usesCleartextTraffic` 以访问局域网 HTTP。实测：Windows 客户端源码启动正常（服务 8498，调度与采集通过）；Android `assembleDebug` 成功，APK 10.19 MB，含 `core/connect.js`、`research/scroll-anchor.js`、`views/mp.js`。`npm test` 104/104。
- **UI 回归覆盖知识库回退路径（2026-12-19）**：`ui-smoke` 新增两步——导入一份 30 节的测试报告，再滚到首节标题之上的位置（无锚点）触发 `focus` 软刷新，断言滚动位置原样保留（实测 100→100px）。UI 断言 14 → 16 项。
- **锚点逻辑抽成可单测模块（2026-12-19）**：新增 `public/research/scroll-anchor.js`（`pickAnchor` / `targetFor` 纯函数），知识库页改为调用它；新增 6 个单测，覆盖「有锚点」「无标题时回退绝对 scrollY」「非法条目/自定义阈值」「元素位置不可用回退」等分支。浏览器实测：y=100（无锚点）刷新后仍为 100；y=3000（锚点 s-32）刷新后偏移差 0.25px。`npm test` 102/102。
- **滚动恢复改为锚点式（2026-12-19）**：刷新前记录视口顶部所在标题的 `id` 与偏移，渲染后按「标题新位置 − 原偏移」回位，并在 rAF/150/400/800ms 四次校准；内容高度变化（如「已归档」↔「原件已删除」）时仍停在原段落。实测删除与恢复两个方向偏差均为 0.25px。
- **软刷新保留滚动位置（2026-12-19）**：知识库页焦点刷新前记录 `scrollY`，渲染完成后在 rAF / 150ms / 400ms 三次回填，避免长文阅读被打断。实测：滚动至 3000px 后外部删除原件，切回窗口仍停在 2983px 且状态更新为「0 份」；外部重传后切回停在 2986px 并恢复「1 份 / 已归档」。
- **知识库页焦点自动刷新（2026-12-19）**：窗口 `focus` 或标签页切回时重新拉取目录（1.2 秒去抖），解决多标签操作后页面停留旧状态的问题。实测：外部删除原件 → 切回窗口由「1 份 / 49.9 KB」变为「0 份 / 原件已删除」；外部重传 → 切回窗口恢复「1 份 / 49.9 KB / 已归档」。
- **批量清理归档原件入口（2026-12-19）**：知识库侧栏新增「清空已归档原件（N 份 / 大小）」按钮，二次确认后调用 `POST /api/knowledge/cleanup`，完成后提示清理份数与释放空间；无归档时自动隐藏。实测：1 份 / 61 B → 清理后提示「已清理 1 份，释放 61 B」并隐藏。
- **原件改为「先归档、用户决定删除」（2026-12-19）**：知识导入不再自动删原件，改为存入 `knowledge/archive/` 并在资产中记录归档状态；阅读页新增「删除原件」按钮，配套 `DELETE /api/knowledge/asset/:id/original` 与批量 `POST /api/knowledge/cleanup`。删除只影响原件，正文/摘要/目录/索引保留；重新上传同一文件可恢复归档。实测：导入 → 归档 88 B → 删除释放 88 B（资产 3 块保留）→ 重传恢复。`npm test` 96/96。
- **原件留存策略：分析后清理（2026-12-19）**：知识导入在完成转换、摘要、目录与索引后默认删除原件，只保留结构化资产；`AI_CONSOLE_KEEP_ORIGINALS=1` 可保留原件，`POST /api/knowledge/cleanup` 批量清理历史原件并返回释放字节数。资产保留原文件名、大小、SHA-256 与 `purgedAt/purgedBytes` 供审计；删除逻辑限定在 `originals/` 目录内。实测清理 1 份 51,073 字节原件，资产 108 块/38 节目录与导出均不受影响。`npm test` 96/96。
- **知识库纳入全局搜索（2026-12-19）**：`/api/search` 增加 `knowledge` 分组，Ctrl+K 可检索已导入的知识资产并直达「知识库」页；搜索占位符与空状态提示同步。实测导入 51 KB HTML 研究报告（8 章 / 20 小节 / 111 条引用）→ 识别为「报告 · Harness」、108 个内容块、39 节目录，导出生成总导航与方向文档，采集任务与检索均正常。
- **权威论文源扩展与跨源去重（2026-12-19）**：新增 OpenAlex（开放学术图谱，含引用数与开放获取链接）与 Crossref（DOI 元数据）两个免密钥采集源，数据源类型 11 → 13；按 DOI / arXiv 编号做跨源去重，同一篇论文从不同来源进来只保留一条。已有源补充可调参数：arXiv 分类与起始年份、GitHub 最低星标与语言、Hacker News 最低分数、Hugging Face 排序。实测 OpenAlex 5 条 / 1.3 s、Crossref 5 条 / 1.6 s。`npm test` 95/95。
- **应用内公众号扫码登录（2026-12-19）**：新增「公众号」页与 `lib/mpsession.js`，直接对接 `mp.weixin.qq.com` 扫码登录（startlogin → 二维码 → 状态轮询 → token/Cookie），会话保存在 `data/mp-session.json`（已忽略）；登录后可检索公众号、查看文章列表，并一键添加为数据源；新增采集类型 `公众号（扫码登录）`（`wechat_mp`）与 6 条 `/api/mp/*` 路由。二维码在应用内实测渲染成功，扫码后的登录与检索待用户账号验证。
- **公众号免费桥接入（2026-12-19）**：新增 `deploy/wewe-rss/`（MIT、基于微信读书，SQLite 单容器，仅监听 127.0.0.1:14000），与原有付费 `deploy/wechat2rss/` 并列；`docs/WECHAT.md` 改为「免费优先、付费备选」两条路线并给出对比与合规说明。实测：镜像可拉取并启动，首页返回 200；扫码登录与 Feed 输出待绑定微信账号后验证。
- **公众号桥接入方案（2026-12-19）**：选定「自建 wechat2rss」为主方案——新增 `deploy/wechat2rss/`（compose + `.env.example` + 部署说明，仅监听 127.0.0.1）、`docs/WECHAT.md`（通道对比、三条路线、步骤、合规与验证状态）与 `管理平台/scripts/check-feed.mjs`（`npm run check:feed`，校验任意 RSS 桥地址并预览条目）；数据源表单补充部署入口提示。实测：正常 Feed 10 条 / exit 0，不可达 exit 1，非 Feed exit 1，缺参 exit 2；容器实测可拉取镜像并启动（未配授权时以 `need license` 退出）。
- **国内权威源与限流治理（2026-12-19）**：新增 Bilibili 视频（官方 Web 搜索 + wbi 签名，无需登录，含播放量/时长/UP 主，支持排序、时长筛选与翻页）、掘金文章（官方搜索接口，含阅读/点赞/评论数）、公众号（无公开检索接口，按 RSS 桥接入，支持多 Feed）三类采集源，数据源类型 7 → 10；Hugging Face 增加端点回退（huggingface.co → hf-mirror.com，可自填镜像），实测镜像可用；arXiv 增加 ≥3 秒节流、429 按 Retry-After 指数退避、连续失败 10 分钟冷却与 10 分钟查询缓存，避免整条任务被限流拖住。实测 Bilibili 5 条 / 0.5 s、掘金 5 条 / 2.0 s、HF 镜像回退 3 条 / 1.8 s、arXiv 恢复后 3 条 / 1.0 s。另修复测试偶发失败：随机端口可能落到 fetch 规范禁用端口（undici bad port），改为在 20000–40000 区间内选端口并重试。
- **采集源扩展（2026-12-19）**：新增 arXiv（官方 Atom API，预印本论文）、Hacker News（官方搜索 API，社区热帖）、Hugging Face（模型/数据集/Spaces 公开 API）三个采集插件，数据源类型 4 → 7；数据源表单与类型标签同步，成果分类沿用规则推断；测试覆盖三者映射与关键词必填，`npm test` 84/84。
- **配置页文案 i18n（2026-12-19）**：服务商与入口、接口地址、思考等级/预算、最大输出、温度、超时、协议适配、测试连接接入中英切换。
- **跨源发布形态（2026-12-19）**：服务端对回环/白名单 Host 的 Origin 返回 CORS 头并处理 `OPTIONS` 预检（204），写请求按允许来源放行；CSP `connect-src` 支持 `AI_CONSOLE_CONNECT_SRC` 扩展；前端 API 基址支持 `window.__API_BASE__` / `?apiBase=` / `localStorage('aioss.apiBase')`。浏览器跨源实测：页面 `:3100` + API `:3000`，KPI 正常、无 CSP/CORS 错误。
- **Android 实测通过（2026-12-19）**：安装 Android SDK（cmdline-tools / platform-tools / platforms;android-35 / build-tools 35 / emulator / google_apis x86_64），创建 AVD，`npx cap add android` + `gradlew assembleDebug` 构建 APK（9.8 MB），模拟器安装启动后界面完整渲染（KPI 49/1/2、分类分布），无错误提示；Android 工程为生成物已忽略。
- **Host 白名单（2026-12-19）**：新增 `AI_CONSOLE_ALLOWED_HOSTS`（逗号分隔，默认空=仅回环），用于移动壳与局域网调试；`isLocalHost` 按白名单放行，DNS rebinding 防护仍默认生效。
- **检索相关性评测（种子标注，2026-12-19）**：新增 `归档/项目研究库/eval/relevance_labels.json`（12 条查询的主题术语期望）与 `scripts/eval-relevance.mjs`（`npm run eval:relevance`），输出 hit@5 / MRR / nDCG@5 并写入报告；标注状态为 `seed-draft`，指标为术语命中代理，正式 recall/nDCG 需人工逐条标注。
- **动态文案继续覆盖（2026-12-19）**：任务/数据源视图的空状态、首个创建按钮与数据源表头接入 `tw()`。
- **Service Worker 断网实测（2026-12-19）**：Playwright 实测缓存 `aioss-v1`（核心资源 + 按需模块），断网重载标题与界面正常渲染。
- **动态文案中英双语（2026-12-19）**：`core/i18n.js` 新增 `tw()`（按中文原文翻译，未收录自动回退），覆盖状态标签、总览统计与用量、成果/日志/研究库空状态；切换语言后重渲染当前视图。
- **Service Worker 离线缓存（2026-12-19）**：`public/sw.js` 缓存核心静态资源（按需回填），接口不缓存，导航网络优先且断网回退首页；版本号变更清理旧缓存；自动化测试与 `?nosw=1` 跳过注册。
- **原生壳配置（2026-12-19）**：新增 `capacitor.config.json` 与 `window.__API_BASE__` 注入（`core/api.js` 自动加前缀），为 iOS/Android 壳预留；原生包未构建。
- **检索评测与检索性能（2026-12-19）**：新增 `scripts/eval-search.mjs`（`npm run eval:search`），对 20 条固定查询输出空结果率、top-1 平均分、命中分布与 p50/p95 延迟，报告写入 `归档/项目研究库/reports/search_eval_<日期>.md`；全库 df/长度统计改为按索引缓存，p50 91.3 → 8.4 ms、p95 127.4 → 15.1 ms，top-1 分不变且与 Python 对齐 20/20。
- **中英双语（2026-12-19）**：新增 `public/core/i18n.js`（zh-CN / en-US 字典、localStorage 记忆、`i18n:change` 事件）；导航、视图标题/副标题、顶栏按钮支持切换，默认中文；动态业务文案暂不翻译（见文档）。
- **移动端 PWA（2026-12-19）**：`≤820px` 进入移动布局（侧栏抽屉、单列、触控 ≥44px、安全区）；新增 `manifest.webmanifest`、`theme-color`、`apple-mobile-web-app-*` 与 192/512 图标；新增 `docs/CLIENTS.md` 记录 PWA / Capacitor 方案与未完成项。
- **API 用量展示（2026-12-19）**：新增 `lib/usage.js` 按本地日期聚合请求数/错误数/耗时，`GET /api/usage?days=N` 返回总量、p50/p95、按日与按路由聚合；总览页新增「API 用量」面板（请求量、错误率、延迟分位、高频路由）；运行态写入 `data/usage.json`（已忽略）。
- **API 参考与行业对标（2026-12-19）**：新增 `docs/API.md`（48 个 `/api/*` 路由、参数、错误码、调用示例）与 `docs/LANDSCAPE.md`（与 Dify / Open WebUI 的已核实能力对比、6 项差距与取舍决策）；新增 `scripts/check-api-docs.mjs`，把「文档路由表 ⇄ server.js 路由集合」纳入 `npm run check:api` 与双端 CI；`403` 响应统一为 `E_FORBIDDEN`。
- **研究缺口看板（2026-12-18）**：新增 `public/research/研究缺口.html` 与 `library/gaps.json`（`build-research-library.mjs` 从研究库派生）：档案总数、benchmarks 缺口（1,577 / 2,158）、证据引用覆盖率、13 个方向缺口率、覆盖最弱能力码与下一批 30 个深化目标；研究文库与研究成果页加入口；契约测试校验计数自洽。
- **知识库资产导入（非标准格式 → 可读资产）**：新增 `lib/knowledge.js`（MD/TXT/HTML/CSV/TSV/JSON/DOCX/XLSX/PDF 解析，20MB 上限，ZIP/PDF 解压上限，原件保留与 SHA-256 去重）、`/api/knowledge/{catalog,asset,import}` 路由、`public/research/知识库.html` 上传/分类/阅读/删除界面；自动推断 kind/domain/tags、生成摘要/目录/转换说明。研究文库页新增入口，`research-data.js` 新增卡片；`test/knowledge.test.js` 与 `test/knowledge-api.test.js` 并入 `npm test`（82/82）。另新增 `lib/knowledge-export.js` 与 `POST /api/knowledge/export`：把导入资产汇总为 `总导航_知识库.md` + `知识库_<方向>.md`，结构对齐根目录 `总导航_README.md` 与 `能力方向_*.md`，支持预览/下载。进一步改为“文档即知识库”：`lib/kb-docs.js` 在采集完成与知识导入时自动追加条目、更新总导航计数并去重，`/api/kb/*` 直接解析 Markdown，新增 `public/research/知识库文档.html`；日常无需手动生成。
- **研究数据统一层（应用可读）**：新增 `管理平台/scripts/build-research-library.mjs`，从 `归档/` 的主题研究、专项报告、方向文档、索引、研究 HTML 与数据集生成 `public/research/library/{manifest,catalog}.json`、31 个文档 JSON、7 份报告索引与原文副本；新增 `public/research/研究文库.html` 阅读器（分类/检索/全文/大纲/数据集/深链接），并在研究成果「分册与口径」加入入口。44 个资产；源文件不移动；契约 `归档/项目研究库/schema/research-library.schema.json`，说明 `docs/RESEARCH_DATA.md`；新增 5 项契约测试，`npm test` 74/74。
- **Agent Harness 架构工程手册**：新增 `归档/主题研究_AgentHarness架构模式与工程实现_2026-12-18.md`（12 个设计模式、11 个组件契约 + 横切缓存管理器、5 类场景代码骨架、8 类应用谱系、2026 前沿核验；附证据分级与能力码映射）。核对 Meta-Harness / HarnessBank / MESH / SIM / ACE / OSWorld 2.0 / CUA-SEE / Terminal-Bench 2.0 / MCP / A2A / OTel 的一手摘要或规范；登记 `docs/INDEX.md` §3.1 与总导航；本地 RAG 重建 5,462 片段。
- **Agent Harness 工程研究手册入库**：把交付版报告（107,796 B，SHA-256 `8e196bc6…b49f`，13 章 / 21 图）归档为根 `AgentHarness工程研究手册_2026-12-18.html`，并逐章转成 `归档/主题研究_AgentHarness工程_2026-12-18.md`（13 表 / 5 个代码块 / 图注；逐段覆盖校验 0 缺失）。Markdown 附能力码接入映射（A4/A8/A9/A10/A12/A13、B5/B10、C1/C2/C3、D3/D5/D6）、10 个仓库复核（5 个在库、5 个经 GitHub API 确认存在但未收录）与引用边界。新增候选清单 `归档/项目研究库/inbox/agent_harness_repos_2026-12-18.json`；`docs/INDEX.md` §3.1 与总导航登记；本地 RAG 重建 5,398 片段。

### Changed

- **离线免安装版重建（2026-12-19）**：按新脚本重建 `dist/portable-app`（约 401 MB），含 `data/seed`、`data/seed_workspace`、`data/research`；包内服务 `/api/health` 与 `/api/research/search` 实测通过。
- **Android 调试包同步重建（2026-12-19）**：`npx cap copy android` + `gradlew assembleDebug` 成功，APK 13 MB；已核对包含最新 `core/connect.js`、`views/mp.js`、`research/scroll-anchor.js` 与 `index.html`。
- **实机联调修复（2026-12-19）**：`sources.js` 配置摘要列补齐 arXiv / Hacker News / Hugging Face（此前显示「—」）；数据源类型标签接入中英切换；分类增加数据源类型先验（arXiv→论文、HN→社区、GitHub→仓库、HF→模型），实测社区类从 0 → 27 条、综合资料不再吞掉全部条目；`fetchRetry` 对网络错误与 5xx 重试一次、超时不重试，arXiv 增加 3 秒请求节流与 429 后等待 5 秒重试，超时/限流提示改为可执行文案；任务日志新增「超出上限 N 条留待下次」，部分失败时消息仍保留新增/跳过/待下次计数；Service Worker 改为网络优先（`aioss-v2`），修复升级后仍加载旧前端代码的问题。
- **采集条数提升与分页（2026-12-19）**：新增 `lib/collectors/paging.js`（`normLimit` 归一化 + `pagedFetch` 分页）；数据源 `limit` 默认 20/30 → 50，上限 GitHub 1000（100 条/页分页，未配 token 时页间隔 1.2 秒）、arXiv 500、Hacker News 500、Hugging Face 200、RSS 500、本地 200；任务级「单次最多处理条数」默认 30 → 100、上限 200 → 500；日志输出各源「实际返回 N 条」。实测：arXiv 300 条 / 2.7 s、HN 200 条 / 2.0 s、GitHub 200 条 / 7.1 s（2 页，200 条去重后仍 200）。`npm test` 86/86（新增条数归一化与分页 2 例）。
- **研究深度补证与看板增强（2026-12-19）**：研究库 v535 → v536，按 NVIDIA Performance Overview 补 `repo:nvidia/tensorrt-llm` 的 benchmarks（每 GPU 输出 tokens/s：LLaMA 3.3 70B 1000/1000 时 B200 6,920、GB200 7,769、H200 2,587、H100 2,209；GPT-OSS 20B 53,812 / 55,823 / 13,858 / 11,557）并追加 2 条官方网页证据；含 benchmarks 582 → 583，该档案深度 94 → 97。研究缺口看板新增方向筛选与「复制批次骨架」（可直接生成 `research_db.py update` 的批次 JSON）。
- **研究深度补证（2026-12-18）**：研究库 v534 → v535。按 vLLM 官方发布博客补 `repo:vllm-project/vllm` 的 `analysis.benchmarks`（LLaMA-7B/A10G、LLaMA-13B/A100 40GB、ShareGPT 长度：单输出 vs HF 14–24 倍、vs TGI 2.2–2.5 倍；三路并行 8.5–15 倍 / 3.3–3.5 倍；PagedAttention 碎片浪费 60%–80% → 4% 以下）并追加 2 条可核对网页证据；含 benchmarks 档案 581 → 582，该档案深度分 97 → 100；`verify --strict` v535 通过。
- **目录结构与分类收口（2026-12-18）**：新增 `docs/STRUCTURE.md`（顶层布局、分类总表、命名规范、生成物重建、归档与清理规则）并在 `docs/INDEX.md` 登记；`管理平台/public/research/library/` 纳入 `.gitignore`（由 `build-research-library.mjs` 重建）；删除空目录 `管理平台/docs/`。盘点：根目录 7 个治理文件、`docs/` 18、`records/` 4、`知识库/` 14、`研究展示/` 73、`管理平台` 源码 148、`归档/` 373,947 文件。
- **根目录物理分层（2026-12-18）**：14 份知识库文档（总导航、按约束索引、12 份能力方向）迁入 `知识库/`，6 个研究 HTML 与 `dossiers/` 迁入 `研究展示/`，根目录只保留 7 个治理文件；导航内跨层链接改为 `../归档/`、`../研究展示/`，全景页报告链接改为 `../归档/`、`../知识库/`。生成器（`_gen_docs`、`_gen_nav`、`_gen_constraints`、`_gen_ecosystem_html`）、校验（`_verify_structure` 根白名单 7 个 + 按文件所在目录解析链接与锚点、`_verify_idempotent`、`_check_links`）、研究文库生成器、种子同步、镜像白名单、`check-release`、`kb-docs`、`data/sources.json` 同步到新路径；`build-research-library` 仍为 46 资产 / 31 文档 / 7 报告，`npm test` 82/82。
- **工程目录收束（2026-12-18）**：新增 `归档/README_归档索引.md` 统一说明归档分类；生态预览/QA 内容 16 项、`.bak` 10 个、知识库测试临时目录 2 个、旧构建 4 个目录 + 2.0.0 安装包 1 个、第十一轮中间产物 1 个目录分别移入 `_qa_2026-12-18/`、`_backup_2026-12-18/`、`_builds_2026-12-18/`、`_历史中间产物_2026-12-18/`；`管理平台/dist/` 保持唯一构建输出。新增 `管理平台/data/README.md`（种子/运行态/派生数据边界）与 `dossiers/README.md`（全景页分片说明）；`sync-kb-seed.mjs` 同时同步 `data/seed/knowledge-base` 与 `data/seed_workspace`。研究文库 ID 生成改为 ASCII 短横线并登记知识库两页，目录 46 资产 / 31 文档 / 7 报告；`research-search` 测试口径更新为 5,462 片段。根目录 29 文件，结构/幂等/研究库严格校验通过；`npm test` 82/82、ESLint 0、类型检查 0、`check-release` 通过。
- **剩余闭环推进**：benchmarks 24 个 readme+数字证据候选中补 15 条（1,592→1,577，库 v534）；v2.0.1 便携版用内部 CA `MonitorTool Internal Code Signing` 完成签名并验签；GitHub 镜像巡检 public / 0 open issues/PR / 最近 Actions success；当前镜像仓无需 `Administration:write`（新建仓才需要）；新增 `scripts/sign-windows.ps1` 与 `docs/OPERATIONS.md` §2.1。
- **结构门禁收口**：清理测试预览 HTML；根目录改为“14 核心文档 + 14 已知资产”白名单；生成器把 README 内嵌相对链接降级为纯文本，122 条内嵌断链与 16 条跨文件锚点失效清零；`_verify_structure` 全部通过。
- **应用与数据库对齐**：研究成果 KPI 与项目档案类型下拉改为从 `research_db.json` v527 动态取数（2074 仓库 / 2158 档案 / 84 方案）；更新路由描述、导航徽标、静态总入口历史快照提示；修复档案关联按钮 `$`→`$$` 导致的 `TypeError`。
- **AI 软件栈与应用生态扩容（111 条）**：按推理服务、网关、检索/分块、数据目录与 BI、协议/身份/支付、评测、训练数据、安全隐私、浏览器/沙箱、文档/Office、媒体、语音、机器人/科学、视觉、移动/车载、应用平台逐层补缺；主库 1963→2074、NEW11 687→802、映射 1962→2073、规格 862/862、104/104 能力码。研究库 v498→v527：仓库 2074、档案 2158、L4 2158/2158、关系 4945→5214、证据 15528→16869。新增专项报告 `归档/项目研究库/reports/ecosystem_scan_2026-12-18.md` 与展示页 `AI全栈生态全景_2026-12-18.html`（20 技术层 / 104 码热力 / 111 条新增筛选 / 四个判断）。对 12 条最低分 L4 档案做定向 benchmarks 补深，3 条补到可核对 benchmark。`directus`/`dagster` 因仓库过大未取到 README，保留下一轮。
- **成果展示优化（外部参考扫描）**：吸收 OSS Insight 的并列对比、Hugging Face/Pagefind 的 search/filter/sort、Langfuse 的档案详情、Obsidian 的反链、Grafana 的 URL 变量、Dify/Open WebUI 的引用、Zotero 的导出；新增 2158 条档案检索（2074 项目 + 84 方案）、2158 条档案版本化分片按需加载与相邻预取、2–3 项对比、JSON/Markdown 导出、筛选状态写 URL 与“参考与吸收”区。报告：`归档/项目研究库/reports/external_reference_scan_2026-12-18.md`。
- **研究深度收口**：30 个档案的 55 个非 `benchmarks` 缺口全部闭环（52 个批量 + 3 个收尾），1934 个仓库与 84 个方案共 2018 条档案全部 L4；证据链 15002→15165（含摘录 88.3%），平均深度 94.7。新增目标 README 一手证据注入，`flutter_gemma` 修正为已迁移 `flutter_edge_ai`，SmolVLM2 补官方模型卡 Video-MME/MLVU/MVBench 与视觉评测数据。
- **研究广度扩容**：先入库 7 条高价值项目（DDSP-SVC、diff-svc、ZerolanLiveRobot、Chinese-CLIP、VLM-R1、agent-of-empires、hyperresearch），再专项扩容 22 条 Agent/Harness/Skill 项目（Harness 8、记忆 3、编排 3、沙箱 3、Skill/MCP 5），全部 L4；`Wan2.1` 已由库内 `Wan2.2` 覆盖。研究库 v488→v498：仓库 1963、档案 2047、关系 4945、证据 15528；主库 1963 条、NEW11 687、104/104 能力码。
- 新增专项报告 `归档/项目研究库/reports/agent_stack_scan_2026-12-18.md`：逐条列出 22 条 Agent 底层架构/本地 Harness/实用 Skill 的主码、许可、定位与架构观察。
- 文档口径同步至研究库 v498：仓库 1963、方案 84、档案 2047、L4 2047、关系 4945、证据 15528；更新 `docs/USAGE.md`、`总导航_README.md` 与工作记忆中的旧计数（v488 / 1934 / 2018 / 1517）。
- 决策收口：混合检索暂不立项（`docs/adr/0003-retrieval-strategy.md`）；前端保持 JS + `checkJs`（`docs/adr/0004-frontend-typing.md`）。
- 桌面历史备份收束：`_归档备份` 与 `_公开镜像` 迁入权威仓库 `归档/_桌面收束_2026-12-17/`，桌面仅保留 `AI开源项目汇总` 一个项目目录；该本地归档不进入版本控制。

### Fixed

- **研究库环境匹配错配（2026-12-19）**：新增项目插入映射表中部后，`build_repos()` 的位置回退与名称回退把 `ace`/`knowwork` 等映射到同名旧仓库的环境（Rust/Swift、错误摘要）；改为 repo 精确匹配优先、仅非仓库条目用名称回退、位置回退校验 repo 一致，并以 `_repo_meta` 补全缺失元数据。重建后 5 条摘要/语言/许可/pushed 全部正确。
- **RAG 语料漏收知识库文档（2026-12-19）**：物理分层后 `research_rag.py` 仍只扫描根目录 `能力方向_*.md`，索引从 5462 掉到 1680 片段；补充 `知识库/` 12 方向 + 总导航/约束索引，重建 5576 片段并 20/20 对齐。
- **生态全景页 6 条相对链接失效（2026-12-19）**：生成器输出 `归档/...`/`总导航_README.md`，页面位于 `研究展示/` 不可达；改为 `../归档/`、`../知识库/`，`_verify_structure` 全部通过。
- **知识资产删除未回滚方向文档（2026-12-19）**：`kb-docs.removeAsset()` 按「标题+来源」删除自动收录段并重排编号，`knowledge.remove()` 调用；新增回归。
- **知识资产删除残留与路径边界（2026-12-19）**：`knowledge.remove()` 删除资产时未清理 `archive/` 下的归档原件（旧逻辑只认 `originals/`），长期使用会积累孤儿文件；改为统一走 `purgeOriginal()`。原件删除的目录判断由字符串前缀改为按路径段 `path.relative`，`archive-evil/` 不再被误认为 `archive/`。新增「删除后原件消失」「前缀相近目录不越界」两条回归。
- **定时任务非法 weekday（2026-12-19）**：`scheduleNext()` 对非数字/越界 `weekday` 会产生 `NaN`，任务 `nextRunAt` 永久失效；改为有限数字按 7 取模、非法值回退周一，并补单测。
- **离线免安装包缺运行数据（2026-12-19）**：`build-portable.mjs` 只复制 `data/seed`，缺 `data/seed_workspace` 与 `data/research`，便携版首次启动无知识库工作区、研究检索为空；补齐三份数据并在打包前后做关键入口自检，新增 `npm run build:portable` 与 `--check`。`dist/portable-app/` 纳入 `.gitignore`，避免约 390 MB 构建物误入库。
- **公众号扫码确认竞态（2026-12-19）**：并发轮询可能重复调用 `bizlogin?action=login`，第二次因 `pending=null` 抛错；按扫码会话 ID 复用同一个 finalize Promise，并在换取 token 前后校验会话仍有效。平台返回 HTML/非 JSON 时改为「登录可能已过期，请重新扫码」的可执行提示。新增 2 条 mock 回归。
- **研究检索索引不热更新（2026-12-19）**：`loadIndex()` 进程内永久缓存，`sync-rag` 覆盖 `rag_index.json` 后需重启服务；改为按文件路径 + mtime 失效，新增索引热更新测试。
- **新采集源标签与分类先验缺失（2026-12-19）**：`SOURCE_TYPE_LABELS` / `TYPE_CATEGORY_HINTS` 补齐 OpenAlex、Crossref、Bilibili、掘金、公众号（RSS/扫码），规则降级时不再统一落到「资料」/「综合资料」；补分类测试。
- **API 路由计数与文档漂移（2026-12-19）**：`README.md`（48）、`docs/API.md`（49）、`docs/INDEX.md`（48）与实际 57 条不一致，统一为 57，并在平台 README 标注完整路由入口。
- **中文界面区块标题误显英文（2026-12-19）**：`sec.*` 词条的中文值被误填为英文，导致中文模式下「成果分类分布」等标题显示英文；已修正为中文。
- **移动端抽屉被立即收起（2026-12-19）**：顶栏开关按钮被「点击侧栏外收起」监听误判为外部点击，导致抽屉点了就关；关闭条件已排除开关自身。
- **CI 首次检出缺少研究文库（2026-12-19）**：`public/research/library/` 已纳入 `.gitignore` 且从未入库，但 `research-library.test.js` 与 UI 冒烟直接读取它，CI 无构建步骤；新增 `pretest` 钩子，在 `npm test` 前自动重建研究文库，首次检出即可跑通。
- **工作区种子导航断链（2026-12-19）**：`sync-kb-seed.mjs` 把 `知识库/总导航_README.md` 写入扁平工作区时保留了 `../归档/` 跨层链接，工作区内不可达；改为写入前重写为 `归档/`（2 处，0 断链）。UI 冒烟新增研究缺口页检查（13 → 14 项断言）。
- **本机数据源根目录解析（2026-12-18）**：`lib/collectors/local.js` 的默认根由 `管理平台/` 改为仓库根（未设置 `AI_CONSOLE_ROOT` 时），修复相对路径数据源（`知识库`、`归档`）采集失败与安全边界错位；新增回归测试，`npm test` 83/83。运行态产物 `console.db*`、`*.migrated-*`、`data/knowledge-base/` 纳入 `.gitignore`。
- **镜像扫描盲区（2026-12-18）**：`归档/_repo_files.json` 中 `kaixindelele/chatpaper` 的 `env.deps` 被按 UTF-8 解码 UTF-16LE 文本，产生替换符与交错 NUL，导致 `能力方向_F` 及 3 个副本被镜像当作二进制整份跳过；修复该数组（24 → 22 条，包名还原为 `aiofiles`、`aiohttp` 等）后重跑流水线，`_env_final.json`、方向文档、seed、seed_workspace、library raw 五处 NUL 归零；镜像演练 331 文件 / 文本扫描 324 / 0 命中（`local-user-path` 逐条登记 12 条）。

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
