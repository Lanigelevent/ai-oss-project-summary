# 待办清单（records/TODO.md）

> **唯一事实源**：本文件是项目待办事项的唯一载体（记录双件之一，登记于 [`docs/INDEX.md`](../docs/INDEX.md) §3）。路线图/计划文档只做历史留痕，冲突以本文件为准。
> 每条包含：事项、状态（待办 / 进行中 / 阻塞 / 已完成）、优先级、完成判据、关联与日期。完成后回填证据并移入「已关闭」，不删除。

## 待办

| 事项 | 状态 | 优先级 | 完成判据 | 关联 | 日期 |
|---|---|---|---|---|---|
| benchmarks 缺口补齐（1,490 缺口 / 候选 979 / 仍缺 511） | 待办 | 中 | 人工审校公开来源（论文/官方 README/榜单）后经 `research_db.py update` 受控批次合并，quote 可定位；缺口数下降并在专项报表更新 | `归档/_benchmarks_report.py`、`归档/项目研究库/inbox/benchmarks_candidates_2026-12-17.json` | 2026-12-17 |
| 公开镜像对外发布后的外部反馈跟进 | 待办 | 中 | GitHub 公开仓可见、CI 全绿；收到 issue/PR 后按 `CONTRIBUTING.md` 响应并记录 | GitHub `Lanigelevent/ai-oss-project-summary` | 2026-12-17 |
| 便携版代码签名 | 待办 | 低 | 购买证书并配置 `win.signtoolOptions` 后发布产物签名可验；否则 README 保持 SmartScreen 提示说明 | `管理平台/scripts/release.mjs`、`docs/OPERATIONS.md` | 2026-12-17 |
| 内容保鲜常态化复核 | 待办 | 中 | 每周查看 `归档/项目研究库/reports/refresh_meta_*.md`，对已归档 / star 显著下降 / license 变化清单人工复核并决定是否 `--apply` | `.gitea/workflows/refresh-meta.yml` | 2026-12-17 |
| 混合检索（BM25 + 向量）评估 | 待办 | 低 | 产出选型评估（零运行时依赖约束下）并决定是否立项；未立项则关闭并说明 | `管理平台/lib/research-search.js` | 2026-12-17 |
| 前端类型化（构建期类型检查或迁移 TS） | 待办 | 低 | 评估成本与收益并产出决策记录；未采纳则关闭 | `管理平台/public/`、`docs/DECISIONS.md` | 2026-12-17 |
| GitHub 细粒度 PAT 增加 `Administration: write` 或改为网页建仓 | 待办 | 低 | 新仓可由细粒度 PAT 创建，观察期后废弃 classic 备份令牌 | 本机凭据台账 §4 | 2026-12-17 |

## 已关闭

| 事项 | 状态 | 完成证据 | 日期 |
|---|---|---|---|
| 四阶段升级计划（v1.2.1 → v2.0.0）全量实施 | 已完成 | `管理平台/CHANGELOG.md` [1.2.1]/[1.3.0]/[1.4.0]/[2.0.0]；提交 `ad9d607`、`1ac78a9`、`1570761`、`202583e`；复审 8.50 | 2026-12-17 |
| Gitea CI 两项红修复（覆盖率报表格式、类型检查 node_modules 诊断） | 已完成 | `scripts/check-coverage.mjs` 强制 TAP 并兼容 `#`/`ℹ`；`scripts/typecheck.mjs` 过滤第三方 JS 并打印忽略条数；lint job 转阻断 | 2026-12-17 |
| README 十一章双语标准化与文档包迁移到 `docs/` | 已完成 | `verify_readmes.py --root . --project ai-oss-project-summary` 0 错误；`docs/INDEX.md`、`docs/MIGRATION.md` | 2026-12-17 |
| 许可证统一为 Apache-2.0 | 已完成 | `LICENSE` 全文、`package.json` `license` 字段、README 徽章与许可证节四处一致 | 2026-12-17 |
| 公开镜像推送 GitHub（`Lanigelevent/ai-oss-project-summary`） | 已完成 | 镜像扫描 0 命中；远端树与 manifest 一致；GitHub Actions 终态 success | 2026-12-17 |
