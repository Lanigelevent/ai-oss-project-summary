# 贡献指南

感谢愿意改进本项目。仓库采用「私有开发源 + 脱敏公开镜像」模式：日常开发在内部 Gitea 进行，公开镜像由 `管理平台/scripts/mirror-public.mjs` 从白名单生成（自动剔除运行数据、备份、会话与密钥）。外部贡献请先开 Issue 讨论，再提交 PR / 补丁。

## 1. 环境准备

- Node.js ≥ 22.13（需要内置 `node:sqlite` 与 `node --test`；桌面版随 Electron 44 自带 Node 24）
- Python 3.10+（仅研究库管线与自测需要，打包版不依赖）
- 无头 UI 回归需要本机安装 Microsoft Edge

```bash
cd 管理平台
npm ci                      # 安装开发依赖（eslint / typescript / electron / electron-builder）
npm test                    # 服务端单测与路由测试（约 5 秒）
npm run lint                # ESLint 9 flat config
npm run typecheck           # tsc --checkJs（lib/*.js 与 server.js）
npm run check:release       # 版本 / CHANGELOG / 文档一致性
node scripts/check-coverage.mjs   # 覆盖率门禁（关键模块行覆盖 ≥ 70%）
npm run bench               # 性能基准（与 bench-baseline.json 对比，退化 > 20% 告警）
npm run ui                  # 无头 Edge UI 回归（13 项断言）
```

## 2. 提交纪律

1. **显式路径 staging**：只 `git add <具体文件>`，不使用 `git add -A` / `git add .`，避免把运行数据、截图、临时产物带入提交。
2. **门禁全绿**：提交前跑通上面的测试、lint、typecheck、覆盖率与版本校验；涉及研究库的改动还需跑 Python 自测（见根 `README.md`）。
3. **提交信息**：`<type>(<scope>): <摘要>`，type 取 `feat / fix / docs / test / refactor / chore / perf / build / ci`；正文说明动机与影响面。
4. **版本号唯一来源**：`管理平台/package.json` 的 `version`；不要在其他文档写死版本号（`scripts/check-release.mjs` 会校验）。
5. **CHANGELOG 先行**：用户可见改动写入 `管理平台/CHANGELOG.md` 的 `[Unreleased]`，发布时并入版本段（Keep a Changelog 2.0）。
6. **契约变更升 MAJOR**：`/api/*` 路由语义、`data/*.json` 结构、`desktopAPI` 暴露面、便携版数据目录变更必须在 CHANGELOG 说明并递增主版本。
7. **生成物禁手改**：`归档/项目研究库/research_db.json`、`rag_index.json`、`管理平台/data/research/*`、`dist/使用说明.txt` 由管线 / 脚本生成，改源不改产物。

## 3. 代码约定

| 范围 | 模块格式 | 约定 |
|---|---|---|
| `管理平台/server.js`、`lib/**`、`desktop/**`、`test/**` | CommonJS | 2 空格缩进、单引号、分号；对外函数补 JSDoc 类型（供 `tsc --checkJs`） |
| `管理平台/scripts/**`、`public/**`、`test/ui/**` | ESM | 浏览器端只用原生 ESM，不引入打包器与运行时依赖 |
| `归档/**/*.py` | Python 3 | 标准库优先；研究库读写必须走 `research_db.py` 的受控函数 |

- **零运行时依赖**：`dependencies` 保持为空；新能力优先用 Node 内置模块（`node:sqlite`、`node:test`、`fetch`）。
- **纯函数优先**：可独立测试的逻辑放 `lib/classify.js`、`lib/secrets.js` 这类纯函数模块，`server.js` 只做编排。
- **安全边界**：新增路由默认走回环 Host 校验、同源写校验、`no-store`；渲染用户内容必须经 `safeHref()` 或 `textContent`；新数据源类型实现 `lib/collectors/` 的 `{ collect, test }` 接口并在 `index.js` 注册，遵守 URL 白名单、路径边界与响应大小上限。

## 4. 测试要求

- 新增或修改逻辑需附 `node:test` 用例；修复缺陷先写复现断言。
- 新增 `/api/*` 路由或改变响应字段，需同步更新 `管理平台/test/contract.test.js` 的形状快照。
- 关键模块（`classify / secrets / db / store / research-search / backup / collectors`）行覆盖率门禁 70%，由 `scripts/check-coverage.mjs` 强制。
- 性能敏感路径改动请运行 `npm run bench` 并与 `bench-baseline.json` 对比（p95 退化 > 20% 会在 CI 告警）。

## 5. 安全问题

请勿在公开 Issue 中披露漏洞细节，按 [`SECURITY.md`](SECURITY.md) 的私下渠道报告。

## 6. 公开镜像

维护者发布公开镜像：

```bash
cd 管理平台
node scripts/mirror-public.mjs --dry-run   # 先演练：列清单 + secret 扫描
node scripts/mirror-public.mjs             # 输出到仓库外的 公开镜像 目录（含 manifest）
```

镜像脚本按白名单复制文件，排除 `.workbuddy/`、`.zwork/`、`_backup*/`、`dist*/`、运行数据、会话与密钥；写入前执行正则 + 高熵串扫描，命中即失败退出。白名单与扫描规则的任何调整都需要在 PR 中说明理由。
