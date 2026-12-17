# 运维手册（OPERATIONS）

> 面向维护者与发布负责人：构建发布、备份恢复、内容保鲜、公开镜像与 CI 运维。用户操作见 [USAGE.md](USAGE.md)，架构与校验链见 [ARCHITECTURE.md](ARCHITECTURE.md)。

## 1. 环境与入口

| 项 | 要求 / 命令 |
|---|---|
| Node.js | ≥ 22.13（`node:sqlite`、`node --test`、`--experimental-test-coverage`）；桌面版随 Electron 44 内置 Node 24 |
| Python | 3.10+，仅研究库管线与自测需要（打包版不依赖） |
| 安装依赖 | `cd 管理平台 && npm ci` |
| 本地启动（桌面） | `env -u ELECTRON_RUN_AS_NODE -u NODE_OPTIONS npm start` |
| 仅浏览器 | `cd 管理平台 && node server.js` → `http://127.0.0.1:3000` |

## 2. 发布流程（一键）

```bash
cd 管理平台
npm test && npm run lint && npm run typecheck
node scripts/check-coverage.mjs
node scripts/check-release.mjs
npm run release        # 校验版本 → 同步使用说明 → RAG digest → 打包 → asar 核对 → SHA256 → RELEASE.md → 打 tag
```

- 版本号只改 `管理平台/package.json`（`npm version x.y.z --no-git-tag-version` 同步 lock），并补 `CHANGELOG.md` 版本段；`check-release.mjs` 会校验三者一致。
- 离线构建要点：移除宿主注入的 `ELECTRON_RUN_AS_NODE` / `NODE_OPTIONS`，设置 `ELECTRON_BUILDER_OFFLINE=true`，`-c.electronDist=node_modules/electron/dist`。
- 产物：`管理平台/dist/AI开源项目管理平台-v<版本>-便携版.exe`、`dist/RELEASE.md`（SHA256 与 asar 核对结果）、`dist/使用说明.txt`（由 [USAGE.md](USAGE.md) 生成）。
- `scripts/release.mjs` 解 asar 核对：版本一致、必需文件（`server.js`、`lib/*`、`lib/collectors/*`、`public/*`、`data/seed/*`、`data/research/rag_index.json`）齐全、不含 `test/ scripts/ docs/ node_modules/` 与运行数据。
- 旧 exe 自动归档到仓库外的 `AI开源项目汇总_归档备份/old-exes/`，`dist/` 保留最近两个版本。

## 3. 数据与备份恢复

| 数据 | 位置（数据目录 `~/.ai-oss-console/data`） | 备份方式 |
|---|---|---|
| 成果 / 日志 | `console.db`（WAL，含 `-wal` / `-shm`） | 随快照/整体目录复制；导出接口 `GET /api/export` |
| 配置 / 数据源 / 任务 / 状态 | `config.json`、`sources.json`、`tasks.json`、`state.json` | 自动快照（变更前）+ 手动快照；`GET /api/backup/export` |
| 备份快照 | `backups/`（v2 格式，`masked: true`） | 界面备份页 / `POST /api/backups` |

- 恢复：界面备份页或 `POST /api/backups/:id/restore`；导入 `POST /api/backup/import?mode=merge|replace`。导入/恢复串行化，冲突返回 `E_BUSY`。
- 脱敏快照恢复时沿用本机当前密钥，不会清空 LLM apiKey 或数据源 token；明文导出需显式 `?secrets=1`。
- 迁移：1.x 的 `results.json` / `logs.json` 首次启动迁入 `console.db`（计数 + 摘要校验）后改名 `*.migrated-<时间戳>` 只读保留；不一致则中止并保留原文件。**不要手工删除 `*.migrated-*`**，它们是降级回 1.x 的依据。
- 最小种子：`data/seed/` 仅在用户数据目录为空时复制（1 演示源 / 1 演示任务 / 0 日志 / 空成果）；开发态 `data/*.json` 不随包分发。

## 4. 内容保鲜（周度）

```bash
python 归档/_refresh_meta.py                      # 离线：基于本地研究库 + 缓存生成过期度报表
python 归档/_refresh_meta.py --fetch --limit 300  # 调 GitHub API 刷新（需 GH_TOKEN，5000/h）
python 归档/_refresh_meta.py --apply              # 经受控路径写回研究库（备份 + 维护 + 留痕 + UI 同步 + 校验）
```

- 报表输出到 `归档/项目研究库/reports/refresh_meta_<日期>.md`，四类清单：>90 天未刷新、已归档、star 显著下降、license 变化。
- 定时：Gitea 工作流 `.gitea/workflows/refresh-meta.yml`（每周一 02:00 UTC，默认只出报表；写回需手动触发且 `apply=true`，需仓库 secret `GH_TOKEN`）。
- benchmarks 缺口：`python 归档/_benchmarks_report.py` 生成 `reports/benchmarks_gap_<日期>.md` 与 `inbox/benchmarks_candidates_<日期>.json`；补齐须人工审校公开来源后走 `research_db.py update`，不补造。

## 5. 公开镜像与双端同步

```bash
cd 管理平台
node scripts/mirror-public.mjs --dry-run   # 演练：白名单清单 + secret 扫描（正则 9 类 + 高熵串）
node scripts/mirror-public.mjs             # 生成到仓库外 ../AI开源项目汇总_公开镜像（含 .mirror-manifest.json）
```

- 白名单与排除规则在 `scripts/mirror-public.mjs` 顶部；`.workbuddy/`、`.zwork/`、`_backup*/`、`dist*/`、运行数据、会话与密钥一律排除；扫描命中即中止，不写入任何文件。
- 双仓定位：Gitea `zcx/ai-oss-project-summary` 为内部权威仓（完整历史）；GitHub `Lanigelevent/ai-oss-project-summary` 为脱敏公开镜像（独立历史，clean-slate，不做跨源 merge）。
- 同步步骤：内部仓提交并推送 Gitea → 等 Gitea CI 按 `head_sha` 终态 `success` → 重新生成镜像 → 在镜像目录 `git init -b main`、`git add -A`、提交（noreply 邮箱）→ 推送 GitHub `main` → 核对远端树与 `.mirror-manifest.json` 一致 → 等 GitHub Actions 终态 `success`。
- 已知误报在脚本 `ALLOW` 中逐条登记理由（文件 + 规则），禁止通配。

## 6. CI 运维

| 平台 | 工作流 | 内容 |
|---|---|---|
| Gitea | `.gitea/workflows/ci.yml` | node（测试 + 覆盖率 + 基准）、lint（ESLint + 类型检查，阻断）、python（五套自测 + 检索对齐）、checks（版本一致性 + RAG digest + 镜像扫描） |
| Gitea | `.gitea/workflows/refresh-meta.yml` | 周定时保鲜报表（缺 `GH_TOKEN` 时跳过抓取，仍出离线报表） |
| GitHub | `.github/workflows/ci.yml` | windows-latest：`npm ci` → `npm test` → 覆盖率 → ESLint → 类型检查 → 版本一致性；`permissions: contents: read`、`concurrency` 防踩踏 |

- 失败排查：先看 job 步骤层，再看日志层（`::error::`、退出码），最后看环境层（runner 的 Node / Python 版本、Edge 是否安装）。
- 覆盖率口径：`scripts/check-coverage.mjs` 强制 `--test-reporter=tap` 并同时兼容 TAP（`#`）与 spec（`ℹ`）输出，避免本地 Node 22 与 runner Node 24 的报表格式差异。
- 类型检查：`scripts/typecheck.mjs` 只统计项目源码诊断，过滤 `@types/node` 间接引入的 `node_modules` 第三方 JS 诊断并打印忽略条数。
- 本地与 CI 口径不一致时：用改动前提交在 `git worktree` 同法复测证伪，不改阈值、不放宽门禁。

## 7. 诊断与排障入口

- 桌面托盘「导出诊断日志（本地，可选）」：导出内存日志环到本地文件，不含密钥。
- 更新检查：启动时读取 `AI_CONSOLE_UPDATE_URL` 或 `update-source.json` 指向的清单，仅提示不下载、不执行。
- 常见故障见 [TROUBLESHOOTING.md](TROUBLESHOOTING.md)。
