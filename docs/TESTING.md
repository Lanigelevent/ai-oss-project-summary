# 测试与质量门禁（TESTING）

> 测试分层、命令、通过判据与未覆盖项。实现细节见 [ARCHITECTURE.md](ARCHITECTURE.md) 第 4 节校验链。

## 1. 测试分层

| 层 | 位置 | 命令 | 判据 |
|---|---|---|---|
| 服务端单测与路由测试 | `管理平台/test/*.test.js` | `cd 管理平台 && npm test` | `node --test` 全绿（当前 69 例） |
| 契约测试 | `管理平台/test/contract.test.js` | 含在 `npm test` | `/api/*` 字段形状、错误码、备份往返、迁移幂等、不回写 JSON |
| UI 回归 | `管理平台/test/ui/ui-smoke.mjs` | `npm run ui`（含在 `npm test`） | 无头 Edge + CDP 13 项断言全过，控制台无 CSP/JS 错误 |
| 覆盖率门禁 | `管理平台/scripts/check-coverage.mjs` | `node scripts/check-coverage.mjs` | 整体行覆盖 ≥ 65%，10 个关键模块行覆盖 ≥ 70% |
| 性能基准 | `管理平台/scripts/bench.mjs` | `npm run bench` | 输出 `bench-report.json`；与 `bench-baseline.json` 比较，p95 退化 > 20% 告警 |
| 静态检查 | `管理平台/eslint.config.mjs`、`jsconfig.json` | `npm run lint`、`npm run typecheck` | ESLint 0 error 0 warning；项目源码 0 类型诊断 |
| 版本一致性 | `管理平台/scripts/check-release.mjs` | `npm run check:release` | package / lock / CHANGELOG 最新段一致；文档不写死版本号；使用说明同步 |
| 研究库自测 | `归档/_test_research_db*.py`、`归档/_test_rag_field_sweep.py` | 见下 | 五套全部通过（51 / 25 / 23 / 38 / 12） |
| 检索对齐 | `管理平台/scripts/align-rag.mjs` | `node scripts/align-rag.mjs` | 20 条固定查询 JS 与 Python top-5 一致 |
| RAG 索引校验 | `管理平台/scripts/sync-rag.mjs --check` | `node scripts/sync-rag.mjs --check` | 索引文件 sha256 与 `归档/项目研究库/rag_index.json` 一致 |
| 镜像脱敏扫描 | `管理平台/scripts/mirror-public.mjs` | `node scripts/mirror-public.mjs --dry-run` | 正则 9 类 + 高熵串 0 命中 |
| 文档校验 | 项目维护手册交付包 `verify_readmes.py` | 见 [INDEX.md](INDEX.md) §5 | README 结构 / 目录 / 双语 / 混排 / 链接 0 错误 |

## 2. 最短命令集

```bash
# 平台侧
cd 管理平台
npm ci
npm test
npm run lint
npm run typecheck
node scripts/check-coverage.mjs
npm run bench
node scripts/check-release.mjs
node scripts/sync-rag.mjs --check
node scripts/align-rag.mjs
node scripts/mirror-public.mjs --dry-run

# 研究库侧（仓库根）
python 归档/research_db.py verify --strict
python 归档/_test_research_db.py
python 归档/_test_research_db_quality.py
python 归档/_test_research_db_round2.py
python 归档/_test_research_db_rag.py
python 归档/_test_rag_field_sweep.py
```

## 3. 通过判据与已知边界

- **单测**：全部用例通过且无跳过（`node --test` 退出码 0）；UI 回归需要本机已安装 Microsoft Edge，缺失时该用例会失败而非跳过。
- **覆盖率**：关键模块为 `classify / secrets / db / store / research-search / backup / collector / github / rss / local`；参考项（`engine / llm / providers / server`）只打印不阻断。
- **基准**：p95 退化 > 20% 只告警（共享 runner 抖动），可用 `--strict` 升级为失败；当前基线 `sync.p95Ms=1.756`、`results.p95Ms=2.676`、`batch200.p99OpMs=0.83`。
- **类型检查**：`tsc --checkJs` 只覆盖 `lib/*.js` 与 `server.js`；`@types/node` 间接引入的第三方 JS 诊断被过滤并打印忽略条数，项目源码诊断必须为 0。
- **CI**：Gitea（`.gitea/workflows/ci.yml`）四个 job 全绿；GitHub（`.github/workflows/ci.yml`）单 job 全绿。排队/进行中不算通过，必须 `completed/success` 且绑定本次 `head_sha`。

## 4. 未覆盖项（如实声明）

| 项 | 原因 | 替代验证 |
|---|---|---|
| Electron 实机交互（托盘、窗口、更新提示） | 需要桌面会话与图形环境，无法在无头 CI 稳定运行 | 开发态人工点验；主进程逻辑单测覆盖更新检查与路径边界 |
| 便携版 exe 运行 | 构建产物约 106 MB，不进单测 | 发布脚本解 asar 核对清单 + 本机启动点验 |
| 真实 LLM 调用 | 依赖外部服务与密钥 | `lib/llm.js` 请求构造与错误映射单测；无密钥时规则降级路径测试 |
| GitHub / RSS 真实网络采集 | 外部依赖与限流 | 采集器用 `fetch` 桩测试；RSS 非法协议丢弃断言 |
| 公开镜像推送后的 GitHub Actions | 依赖远端网络 | 推送后按 `head_sha` 查询 check-runs 终态并留证 |
