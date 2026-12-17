# 文档索引（docs/INDEX.md）

> 本文件是项目文档的唯一导航入口：阅读路径、权威映射、核心术语中英对照、记录载体登记。文档编制规范与验收口径见 `项目维护手册`；本仓库日常文档按「合并版 8 份日常 + 引用台账 + 迁移记录」组织。

## 1. 阅读路径

| 你是 | 建议顺序 |
|---|---|
| 第一次接触项目 | [../README.md](../README.md) → [USAGE.md](USAGE.md) → [ARCHITECTURE.md](ARCHITECTURE.md) |
| 使用者 | [USAGE.md](USAGE.md)（操作手册，同步为 `dist/使用说明.txt`）→ [TROUBLESHOOTING.md](TROUBLESHOOTING.md) |
| 贡献者 | [CONTRIBUTING.md](CONTRIBUTING.md)（仓库根）→ [ARCHITECTURE.md](ARCHITECTURE.md) → [TESTING.md](TESTING.md) → [DECISIONS.md](DECISIONS.md) |
| 维护者 / 发布负责人 | [OPERATIONS.md](OPERATIONS.md) → [TESTING.md](TESTING.md) → [release-notes.md](release-notes.md) → [../records/TODO.md](../records/TODO.md) |
| 合规 / 引用核对 | [THIRD-PARTY.md](THIRD-PARTY.md) → [../LICENSE](../LICENSE) → [MIGRATION.md](MIGRATION.md) |

## 2. 文档清单与权威映射

| 文档 | 内容 | 权威范围 |
|---|---|---|
| [../README.md](../README.md) / [../README.en.md](../README.en.md) | 项目简介、安装运行、测试、贡献、许可证（十一章双语） | 对外门面与事实入口 |
| [ARCHITECTURE.md](ARCHITECTURE.md) | 三层架构、数据流、存储模型、校验链、扩展点、安全边界 | 架构与数据流的权威说明 |
| [DECISIONS.md](DECISIONS.md) | 关键决策记录（ADR 索引与摘要） | 决策结论与理由 |
| [OPERATIONS.md](OPERATIONS.md) | 构建发布、备份恢复、内容保鲜、公开镜像、CI 运维 | 运维操作步骤 |
| [USAGE.md](USAGE.md) | 面向用户的功能操作与配置说明 | 用户手册（`dist/使用说明.txt` 的源） |
| [TESTING.md](TESTING.md) | 测试分层、命令、覆盖率/基准/契约门禁、未覆盖项 | 测试与验收口径 |
| [CONTRIBUTING.md](CONTRIBUTING.md) | 贡献流程的文档包登记入口（权威文件在仓库根） | 指向 [../CONTRIBUTING.md](../CONTRIBUTING.md) |
| [TROUBLESHOOTING.md](TROUBLESHOOTING.md) | 常见故障与排查步骤 | 排障速查 |
| [THIRD-PARTY.md](THIRD-PARTY.md) | 公开项目引用台账（来源/地址/引用部分/位置/许可证/依据） | 第三方引用与许可 |
| [MIGRATION.md](MIGRATION.md) | 文档结构迁移映射与回滚说明 | 旧→新路径对照 |
| [release-notes.md](release-notes.md) | 面向使用者的版本摘要与升级须知 | 版本导航（权威变更记录见 [../管理平台/CHANGELOG.md](../管理平台/CHANGELOG.md)） |
| [adr/0002-storage-sqlite.md](adr/0002-storage-sqlite.md) | 存储层选型决策原文 | 存储 ADR |
| [../records/TODO.md](../records/TODO.md) | 待办清单（记录双件之一，唯一事实源） | 当前未完成事项 |
| [../SECURITY.md](../SECURITY.md) / [../CODE_OF_CONDUCT.md](../CODE_OF_CONDUCT.md) | 安全披露与行为准则 | 社区规范 |

## 3. 记录双件（等价载体登记）

| 记录 | 路径 | 性质 | 纪律 |
|---|---|---|---|
| 开发日志（变更记录） | [../管理平台/CHANGELOG.md](../管理平台/CHANGELOG.md) | 唯一事实源 | Keep a Changelog 2.0；追加式，不重写历史版本段 |
| 待办清单 | [../records/TODO.md](../records/TODO.md) | 唯一事实源 | 每条含状态/优先级/完成判据/关联/日期；完成后回填证据并移入「已关闭」，不删除 |

## 4. 核心术语中英对照

| 中文 | English | 说明 |
|---|---|---|
| 数据源 | Data Source | 采集配置（GitHub 搜索 / RSS / 网页 / 本地文档） |
| 任务 | Task | 定时或手动执行的采集 + 归纳流程 |
| 成果 | Result | 经去重、归纳后归档的条目 |
| 日志 | Log | 一次任务执行的轨迹与统计 |
| 快照 | Snapshot | 数据源 / 任务 / 配置的备份（落盘前脱敏） |
| 归纳 | Summarize | 调用 LLM 或规则降级生成摘要、分类、标签、洞察 |
| 规则降级 | Rule Fallback | 未启用或调用失败时的关键词规则整理 |
| 研究档案 | Dossier | 研究库中的单个项目档案（定位 / 分析 / 证据链） |
| 证据链 | Evidence Chain | 档案结论对应的原文摘录与来源锚点 |
| 内容保鲜 | Freshness Refresh | 刷新仓库元数据并生成过期度报表 |
| 公开镜像 | Public Mirror | 经白名单与 secret 扫描后同步到 GitHub 的子集 |
| 最小种子 | Minimal Seed | 随包首次启动复制的最小演示数据（`data/seed/`） |
| 契约测试 | Contract Test | 锁定 `/api/*` 形状、备份往返、迁移幂等的测试 |
| 基准 | Benchmark | `/api/sync`、`/api/results` p95 与批处理阻塞测量 |

## 5. 常用取数命令

```bash
# 文档结构 / 链接 / 双语校验（需项目维护手册交付包脚本）
python <手册>/05-交付与验收/README标准化-2026-12-03/tools/verify_readmes.py --root . --project ai-oss-project-summary

# 版本 / CHANGELOG / 使用说明一致性
cd 管理平台 && node scripts/check-release.mjs

# 测试与覆盖率
cd 管理平台 && npm test && node scripts/check-coverage.mjs

# 研究库状态
python 归档/research_db.py status
```
