# 故障排查（TROUBLESHOOTING）

> 按现象 → 原因 → 处理 组织。运维操作见 [OPERATIONS.md](OPERATIONS.md)，用户操作见 [USAGE.md](USAGE.md)。

## 1. 启动与运行

| 现象 | 可能原因 | 处理 |
|---|---|---|
| 启动报 `当前运行时不可用 node:sqlite` | Node 版本 < 22.13，或 Electron 被当作纯 Node 运行 | 升级 Node；桌面开发态启动前移除 `ELECTRON_RUN_AS_NODE` 与 `NODE_OPTIONS` |
| 桌面开发态启动后只有终端没有窗口 | 宿主环境把 Electron 当作 Node 执行 | 使用 `env -u ELECTRON_RUN_AS_NODE -u NODE_OPTIONS npm start` |
| 端口 3000 被占用 | 已有服务实例在运行 | 关闭旧实例，或直接使用桌面版（随机空闲端口） |
| 浏览器打开页面空白 | 未通过 `http://127.0.0.1:<端口>` 访问，或 Host 校验拒绝 | 使用回环地址访问；服务只接受回环 Host |
| Windows 提示「未知发布者」 | 便携版未做代码签名 | 核对 `dist/RELEASE.md` 的 SHA256 后继续运行 |

## 2. 数据与迁移

| 现象 | 可能原因 | 处理 |
|---|---|---|
| 首次启动报 `results 迁移校验失败` | 旧 JSON 与写入库的内容计数/摘要不一致 | 服务会中止迁移并保留原文件；检查磁盘空间与 `results.json` 是否被手工改动，备份后重试 |
| 数据目录里出现 `results.json.migrated-<时间戳>` | 1.x 旧文件已迁移并只读保留 | 正常现象；不要删除，降级回 1.x 时使用 |
| 数据目录里出现 `*.corrupt-<时间戳>` | 某个 JSON 小文件解析失败，服务已备份并重建空数据 | 从备份快照恢复或手工修复该 JSON 后覆盖回去 |
| 导入/恢复返回 `E_BUSY` | 另一导入或恢复正在进行 | 等待当前操作结束再重试 |
| 快照里密钥是 `****` | 快照落盘前统一脱敏（设计内） | 恢复时会沿用本机当前密钥；需要明文迁移时使用显式导出 `?secrets=1` |
| 升级后界面没有数据 | 数据目录被改动或启动参数指定了其他目录 | 确认 `~/.ai-oss-console/data` 存在；检查 `AI_CONSOLE_DATA_DIR` 是否被设置 |

## 3. 采集、归纳与检索

| 现象 | 可能原因 | 处理 |
|---|---|---|
| 未配置密钥时成果只有规则摘要 | 规则降级路径（设计内） | 在设置页配置模型服务后重新运行任务 |
| 任务日志提示瞬时错误重试 | 模型服务限流 / 网络 / 5xx | 等待退避重试；连续失败会降级为规则整理 |
| GitHub 采集返回限流 | 未配置 token 或超出限额 | 在数据源配置中填写 token，或降低任务频率 |
| 本地文档数据源报路径越界 | 配置路径指向工作区之外或符号链接 | 把文件放在工作区内，或调整工作区目录配置 |
| 研究档案提示「加载中」长时间不消失 | `public/research-projects-data.js` 缺失或加载失败 | 确认文件存在；刷新页面重试；检查控制台 CSP 报错 |
| 检索接口返回 `E_VALIDATION` | 查询串 `q` 为空 | 传入非空 `q`，可配合 `top`、`kind` 参数 |
| 档案导出返回 `E_NOT_FOUND` | 档案 `id` 不存在 | 使用研究视图中的档案 id，或先检索确认 |

## 4. 开发与 CI

| 现象 | 可能原因 | 处理 |
|---|---|---|
| `npm run ui` 失败并提示找不到 Edge | 本机未安装 Microsoft Edge | 安装 Edge 后重跑；CI 的 windows runner 自带 Edge |
| `npm run typecheck` 报大量 `node_modules` 错误 | 旧脚本直接输出 tsc 全量诊断 | 使用现行 `scripts/typecheck.mjs`（只统计项目源码诊断并打印忽略条数） |
| 覆盖率脚本报「未解析到 all files 覆盖率行」 | Node 24 默认 spec 报表与旧解析不匹配 | 已修复：脚本强制 `--test-reporter=tap` 并兼容 `#` / `ℹ` 前缀 |
| `sync-rag --check` 报 digest 不一致 | `归档/项目研究库/rag_index.json` 更新后未同步 | 运行 `node scripts/sync-rag.mjs` 重新同步索引与清单 |
| `align-rag` 某条不一致 | JS 与 Python 检索实现或索引版本不一致 | 先 `sync-rag.mjs`，再检查 `lib/research-search.js` 与 `归档/research_rag.py` 的分词与 BM25 参数 |
| `mirror-public` 扫描命中 | 文件含疑似密钥/内网地址/本机路径 | 修正内容或从白名单移除；确属误报则在脚本 `ALLOW` 中逐条登记理由 |
| 发布脚本 asar 核对失败 | `build.files` 漏文件或混入开发残留 | 按提示补 `mustHave` / 清理 `mustNotHave` 项后重跑 `npm run release` |
| Gitea CI 在 runner 上红、本地绿 | 运行时版本差异（如 Node 24 spec 报表）或环境缺失 | 看 job 日志定位环境层；修正脚本兼容两种口径，不放宽阈值 |
