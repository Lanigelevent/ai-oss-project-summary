# 贡献指南（文档包登记入口）

> 权威规则文件在仓库根 [`../CONTRIBUTING.md`](../CONTRIBUTING.md)；本文件是文档包内的登记入口，补充文档类贡献与评审要点，不复制根文件全文。

## 1. 权威文件

| 主题 | 文件 |
|---|---|
| 开发环境、提交纪律、代码与测试约定、公开镜像流程 | [../CONTRIBUTING.md](../CONTRIBUTING.md) |
| 行为准则 | [../CODE_OF_CONDUCT.md](../CODE_OF_CONDUCT.md) |
| 安全披露渠道与安全模型 | [../SECURITY.md](../SECURITY.md) |
| 架构与扩展点 | [ARCHITECTURE.md](ARCHITECTURE.md) |
| 测试与门禁 | [TESTING.md](TESTING.md) |

## 2. 提问与提交

- **Issue**：使用仓库 `.github/ISSUE_TEMPLATE/` 的缺陷报告 / 功能建议模板；安全问题不要公开提交，按 `SECURITY.md` 私下报告。
- **PR**：接收 Pull Request，使用 `.github/PULL_REQUEST_TEMPLATE.md` 清单；先开 Issue 对齐问题与方案，再提交改动。
- **分支与提交**：`<type>(<scope>): <摘要>`，type 取 `feat / fix / docs / test / refactor / chore / perf / build / ci`；显式路径 staging，不使用 `git add -A`。

## 3. 文档贡献要点

- 文档结构以仓库根 `docs/` 为准（见 [INDEX.md](INDEX.md)）；新增文档须在 `docs/INDEX.md` 登记，并说明权威范围。
- README 为十一章双语（[../README.md](../README.md) 与 [../README.en.md](../README.en.md)），结构变更需两版同步、目录同步，并在 [MIGRATION.md](MIGRATION.md) 登记。
- 事实类内容（命令、配置、许可证）随代码同批更新；易漂移数字写取数命令而非快照。
- 提交前跑文档校验（`verify_readmes.py --root . --project ai-oss-project-summary`）与平台门禁（见 [TESTING.md](TESTING.md)）。

## 4. 评审要点

- 公共契约变更（`/api/*` 语义、`data/*.json` 结构、`desktopAPI`、数据目录）必须在 `管理平台/CHANGELOG.md` 说明并递增主版本。
- 新逻辑附测试；新 API 更新 `test/contract.test.js`；关键模块覆盖率不低于 70%。
- 不提交密钥、token、会话、运行数据与 `.workbuddy/` 等私有目录。
