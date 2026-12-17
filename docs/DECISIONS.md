# 决策记录（DECISIONS）

> 记录影响架构、契约、许可与协作方式的决策结论与理由。存储层详细论证见 [adr/0002-storage-sqlite.md](adr/0002-storage-sqlite.md)。新决策按「日期 / 结论 / 理由 / 影响」追加，不重写旧条目。

| 编号 | 日期 | 决策 | 理由 | 影响 |
|---|---|---|---|---|
| D-001 | 2026-12-17 | 版本语义采用 SemVer 2.0.0；版本号唯一来源为 `管理平台/package.json` | 便携版文件名由构建模板注入，文档不复制数值，避免漂移 | `scripts/check-release.mjs` 校验 package / lock / CHANGELOG 一致 |
| D-002 | 2026-12-17 | 零运行时依赖：仅用 Node 内置模块与原生前端，不引入打包器 | 便携版可离线构建、供应链面小；Electron 44 内置 Node 24 提供 `node:sqlite` | `dependencies` 为空；前端为原生 ESM |
| D-003 | 2026-12-17 | results / logs 使用 SQLite（`node:sqlite` + WAL），config / sources / tasks / state 保持 JSON | 列表/分页/计数/搜索走索引，消除全量 JSON 同步重写；小配置保留可手改 | 见 [adr/0002-storage-sqlite.md](adr/0002-storage-sqlite.md)；首次启动自动迁移并保留 `*.migrated-*` |
| D-004 | 2026-12-17 | 快照落盘前统一脱敏（`masked: true`），恢复时沿用本机当前密钥 | 备份文件可能被复制/分享，不能携带明文密钥；恢复不应清空本机配置 | 导出含密钥需显式 `?secrets=1` |
| D-005 | 2026-12-17 | 公开仓采用「脱敏镜像」架构：白名单复制 + 正则/高熵 secret 扫描 + 独立历史 | 内部仓保留全量文档、运维记录与脚本；公开仓只放可公开内容，两仓不做跨源 merge | `管理平台/scripts/mirror-public.mjs`；同步流程见 [OPERATIONS.md](OPERATIONS.md) |
| D-006 | 2026-12-17 | 决策门 D1 取「有限公开（B）」：公开知识库内容 + 脱敏平台源码，许可证统一 Apache-2.0 | 与项目维护手册 2026-12-03 许可裁定一致（含专利授权）；公开后可接受外部反馈但不做社区运营承诺 | `LICENSE` 为 Apache-2.0 全文；README 与 `package.json` 同值 |
| D-007 | 2026-12-17 | v2.0.0 起移除 `AI_CONSOLE_STORAGE=json` 回退开关，固定 SQLite 存储 | 兼容窗口结束，避免双存储路径长期分叉；1.x 旧 JSON 仍自动迁移并只读保留 | `lib/store.js` 仅保留 SQLite 路径；缺 `node:sqlite` 启动即报错 |
| D-008 | 2026-12-17 | 数据源采集改为插件注册表（`lib/collectors/`） | 新增类型只需一个文件 + 一行注册；统一 URL 白名单、路径边界与响应上限 | `lib/collector.js` 只做分发；接口约定见 [ARCHITECTURE.md](ARCHITECTURE.md) |
| D-009 | 2026-12-17 | 质量门禁进 CI：单测 + 契约 + 覆盖率（关键模块 ≥ 70%）+ 基准退化告警 + 检索对齐 + RAG digest + 镜像扫描 | 把规范变成可执行判据；基准只告警不阻断以避免共享 runner 抖动 | `.gitea/workflows/ci.yml`、`.github/workflows/ci.yml` |
| D-010 | 2026-12-17 | 内容保鲜与 benchmarks 缺口只产出报表与候选清单，证据不足不补造 | 研究内容要求 quote 可定位；自动写入必须经受控批次与 digest 留痕 | `归档/_refresh_meta.py`、`归档/_benchmarks_report.py` |
| D-011 | 2026-12-17 | 文档结构收敛到仓库根 `docs/`（合并版 8 份日常 + 引用台账 + 迁移记录） | 单一文档入口，避免 `管理平台/docs/` 与根文档双源 | 原 `管理平台/docs/*` 迁移映射见 [MIGRATION.md](MIGRATION.md) |
