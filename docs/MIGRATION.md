# 文档迁移记录（MIGRATION）

> 记录本次文档结构标准化（v2.0.1，2026-12-17）的旧→新映射、变更理由与回滚方式。历史文档不重写；被替代的旧路径按本表指向新路径。

## 1. 变更摘要

- 文档根从 `管理平台/docs/` 收敛到仓库根 `docs/`，按项目维护手册合并版结构补齐 8 份日常文档 + `THIRD-PARTY.md` + 迁移记录 + 记录双件载体。
- 根 `README.md` 按 v4.1 规范重写为十一章中文版，并新增独立完整的英文版 `README.en.md`（H1 → 徽章 → 语言切换 → 目录 → 各章）。
- 许可证由 MIT 统一为 Apache-2.0（含专利授权，与项目维护手册 2026-12-03 裁定一致）；`LICENSE`、`package.json`、README 徽章与正文四处同值。
- 新增 GitHub 公开镜像工作流 `.github/workflows/ci.yml`；Gitea CI 的 lint/typecheck 由非阻断转为阻断。

## 2. 路径映射（旧 → 新）

| 旧路径 | 新路径 | 说明 |
|---|---|---|
| `管理平台/docs/user-guide.md` | `docs/USAGE.md` | 内容保留；`scripts/sync-guide.mjs`、`scripts/check-release.mjs`、`scripts/release.mjs` 已改为读取新路径 |
| `管理平台/docs/ARCHITECTURE.md` | `docs/ARCHITECTURE.md` | 内部相对链接更新（`USAGE.md`、`../SECURITY.md`） |
| `管理平台/docs/release-notes.md` | `docs/release-notes.md` | 指向 CHANGELOG 的链接改为 `../管理平台/CHANGELOG.md` |
| `管理平台/docs/adr/0002-storage-sqlite.md` | `docs/adr/0002-storage-sqlite.md` | 内容不变；由 `docs/DECISIONS.md` 索引 |
| `管理平台/docs/screenshots/*` | `docs/screenshots/*` | README 界面预览引用新路径 |
| `README.md`（旧：双产物导航 + 数据流） | `README.md`（十一章中文）+ `README.en.md`（十一章英文） | 旧内容要点并入「项目简介 / 核心功能 / 目录结构 / 配置说明」等章；旧「双产物导航」改为「核心功能」与「目录结构」 |
| `管理平台/README.md` | 保留（管理平台模块与 API 清单） | 文档链接改为 `../docs/*` |
| `管理平台/CHANGELOG.md` | 保留（记录双件之开发日志，等价载体） | 唯一事实源，登记于 `docs/INDEX.md` §3 |
| — | `docs/INDEX.md`、`docs/DECISIONS.md`、`docs/OPERATIONS.md`、`docs/TESTING.md`、`docs/CONTRIBUTING.md`、`docs/TROUBLESHOOTING.md`、`docs/THIRD-PARTY.md`、`docs/MIGRATION.md` | 本次新增的文档包成员 |
| — | `records/TODO.md` | 记录双件之待办清单（唯一事实源，登记于 `docs/INDEX.md` §3） |

## 3. 为什么改

1. 项目维护手册要求每个项目具备十一章双语 README 与合并版文档包；原仓库只有中文根 README 与 `管理平台/docs/` 三份文档，README 无英文版、无目录与语言切换。
2. `docs/` 放在仓库根后，README、镜像白名单、GitHub 公开仓的链接基准一致，避免「管理平台/docs 在打包目录内、根文档在打包目录外」的双基准。
3. 许可证按手册统一为 Apache-2.0，避免同一维护体系内多许可证并存。

## 4. 回滚方式

- 文档结构：`git revert <本次提交>` 即可恢复 `管理平台/docs/*` 与旧 README；无数据迁移、无接口变更。
- 许可证：`LICENSE` 与 `package.json` 的 `license` 字段同批回退；不影响运行时行为与数据。
- 脚本路径：`sync-guide.mjs` / `check-release.mjs` / `release.mjs` 与文档同批修改，回退文档时一并回退脚本。

## 5. 未迁移 / 保留说明

- `归档/` 下的过程性脚本、研究库数据与报告不进入日常文档包，属于数据与证据层；说明见 `归档/` 与 `docs/ARCHITECTURE.md`。
- 历史审查报告 `系统性审查评价报告_2026-12-17.md` 与计划 `升级规划_2026-12-17.md` 保留在仓库根作为过程留痕，不纳入公开镜像白名单。
