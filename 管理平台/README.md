# AI 开源项目管理平台（桌面工具）

零运行时依赖的本地管理平台：Electron 桌面壳 + 内置 Node HTTP 服务 + 原生前端。采集数据源 → 规则 / LLM 归纳 → 归档成果 → 检索与备份。

## 模块划分

| 模块 | 路径 | 职责 |
|---|---|---|
| HTTP 服务 | `server.js` | 路由分发、安全边界（回环 Host / 同源写 / CSP）、静态资源 ETag/304 |
| 存储 | `lib/store.js`、`lib/db.js` | results / logs 走 SQLite（`node:sqlite` + WAL），config / sources / tasks / state 保持 JSON；v2.0 起固定 SQLite（无 JSON 回退开关） |
| 采集 | `lib/collector.js`、`lib/collectors/` | GitHub / RSS / 网页 / 本地文档采集；插件注册表 |
| 归纳 | `lib/engine.js`、`lib/classify.js` | 任务调度、去重、并发归纳、降级规则；纯函数（评分 / 标签 / 指纹）独立可测 |
| 模型接入 | `lib/llm.js`、`lib/providers.js`、`lib/modelmeta.js` | OpenAI / Anthropic 协议适配、思考参数、模型目录与拉取 |
| 密钥与脱敏 | `lib/secrets.js` | 掩码、沿用已存密钥、快照脱敏 |
| 备份 | `lib/backup.js` | 自动 / 手动快照、导出、导入（merge / replace）、恢复 |
| 研究检索 | `lib/research-search.js` | BM25 移植（与 `归档/research_rag.py` 同算法）、档案导出 Markdown |
| 桌面壳 | `desktop/main.js`、`desktop/preload.js` | 窗口 / 托盘 / IPC；`sandbox: true`；导航限制在本地源 |
| 前端 | `public/app.js`、`public/core/`、`public/views/` | ESM 模块化前端；深浅主题 |
| 脚本 | `scripts/bench.mjs`、`scripts/check-release.mjs`、`scripts/release.mjs`、`scripts/check-coverage.mjs`、`scripts/typecheck.mjs`、`scripts/mirror-public.mjs` | 性能基准、版本一致性、一键发布、覆盖率门禁、类型检查、公开镜像 |
| 测试 | `test/*.test.js`、`test/ui/ui-smoke.mjs` | node:test 单测 / 路由测试 + 无头 Edge UI 回归 |

## API 清单（`/api/*`）

| 方法 | 路径 | 说明 |
|---|---|---|
| GET | `/api/health` | 健康、版本 rev、调度状态、运行中任务、计数 |
| GET | `/api/sync?since=<rev>` | 数据版本探针与计数（缓存命中不读文件） |
| GET / POST | `/api/config` | 读取（密钥掩码）/ 保存配置与通用设置 |
| POST | `/api/config/test` | 测试模型连通性 |
| GET | `/api/providers` | 服务商与模型目录 |
| POST | `/api/llm/models` | 拉取 / 缓存官方模型列表 |
| GET / POST | `/api/sources` | 数据源列表 / 新建 |
| PUT / DELETE | `/api/sources/:id` | 编辑 / 删除数据源 |
| POST | `/api/sources/:id/test` | 试采集数据源 |
| GET / POST | `/api/backups` | 快照列表 / 手动备份 |
| DELETE | `/api/backups/:id` | 删除快照 |
| POST | `/api/backups/:id/restore` | 从快照恢复 |
| GET | `/api/backups/:id/export` | 导出指定快照（`?secrets=1` 含密钥） |
| GET | `/api/backup/export` | 导出当前数据源 / 任务 / 配置 |
| POST | `/api/backup/import` | 导入备份（`mode=merge\|replace`） |
| GET / POST | `/api/tasks` | 任务列表（含运行中进度）/ 新建 |
| PUT / DELETE | `/api/tasks/:id` | 编辑 / 删除任务 |
| POST | `/api/tasks/:id/run` | 立即执行（非阻塞，返回 `logId`） |
| POST | `/api/tasks/:id/toggle` | 启用 / 停用 |
| GET | `/api/logs` | 日志列表（默认不含 steps，附 `stepsCount`；`?detail=1` 返回完整） |
| GET | `/api/logs/:id` | 日志详情（运行中合并内存进度） |
| DELETE | `/api/logs` | 清空日志 |
| GET | `/api/results` | 成果分页 / 筛选 / 搜索 |
| GET | `/api/results/categories` | 分类计数 |
| DELETE | `/api/results/:id` | 删除成果 |
| GET | `/api/overview` | 总览聚合 |
| GET | `/api/search?q=` | 全局搜索（任务 / 数据源 / 成果 / 日志） |
| GET | `/api/export?format=md\|json` | 导出成果 |
| GET | `/api/research/search?q=&top=&kind=` | 研究库 BM25 检索（与 CLI `rag search --json` 同形） |
| GET | `/api/research/export?id=` | 导出项目档案 Markdown |

错误响应：`{ ok:false, code:"E_*", error:"人话消息", detail? }`；`error` 字段保留兼容。错误码：`E_NOT_FOUND`、`E_VALIDATION`、`E_CONFLICT`、`E_BUSY`、`E_TOO_LARGE`。

## 测试

```bash
npm test                 # 服务端单测与路由测试（node --test）
npm run lint             # ESLint（flat config）
npm run typecheck        # tsc --checkJs（lib/*.js 与 server.js，只统计项目源码诊断）
npm run bench            # 性能基准，写 bench-report.json
npm run ui               # 无头 Edge UI 回归
npm run check:release    # 版本 / CHANGELOG 一致性
node scripts/check-coverage.mjs   # 覆盖率门禁（关键模块 >= 70%）
```

## 打包与发布

```bash
# 离线便携版构建（输出到独立目录后替换 dist，避免锁文件）
env -u ELECTRON_RUN_AS_NODE -u NODE_OPTIONS ELECTRON_BUILDER_OFFLINE=true \
  node node_modules/electron-builder/out/cli/cli.js --win portable \
  -c.electronDist=node_modules/electron/dist -c.directories.output=dist_roundN

# 一条命令发布：校验版本 → 构建 → asar 核对 → SHA256 → 同步使用说明 → 打 tag
npm run release
```

构建要点：
- 宿主注入的 `ELECTRON_RUN_AS_NODE` / `NODE_OPTIONS` 必须移除，否则 Electron 被当作纯 Node 运行。
- 离线构建依赖 `%LOCALAPPDATA%/electron-builder/Cache/winCodeSign-2.6.0/` 与本地 `node_modules/electron/dist`。
- `files` 白名单只包含 `desktop/ lib/ public/ data/seed/ data/seed_workspace/ data/research/ server.js build/icon.ico package.json`，devDependencies 不会进 asar；打包前由 `scripts/release.mjs` 解 asar 核对清单。
- 数据目录：`~/.ai-oss-console/data`（用户目录，升级不丢数据）；首次启动复制随包种子数据 `data/seed/`。

## 文档

- 项目门面与双语 README：`../README.md`、`../README.en.md`
- 文档包入口：`../docs/INDEX.md`（架构 / 决策 / 运维 / 使用 / 测试 / 排障 / 引用台账）
- 使用说明：`../docs/USAGE.md`（同步为 `dist/使用说明.txt`）
- 许可证：Apache-2.0（`../LICENSE`）
