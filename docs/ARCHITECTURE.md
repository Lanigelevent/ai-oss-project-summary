# 架构说明

> 面向贡献者与维护者：三层结构、数据流、存储模型、校验链与扩展点。用户操作见 [`USAGE.md`](USAGE.md)，存储决策背景见 [`adr/0002-storage-sqlite.md`](adr/0002-storage-sqlite.md)。

## 1. 总览（三层）

```
┌────────────────────────────────────────────────────────────────────────────┐
│ ① 桌面壳（Electron 主进程 · desktop/main.js）                              │
│    窗口 / 托盘 / 单实例锁 / 用户目录 ~/.ai-oss-console / 更新检查 / 诊断导出 │
│    sandbox: true + contextIsolation；只通过 preload 暴露 desktopAPI         │
├────────────────────────────────────────────────────────────────────────────┤
│ ② 渲染层（浏览器 / 渲染进程 · public/）                                    │
│    index.html + style.css（深浅主题 CSS 变量）                              │
│    app.js（入口 76 行）→ core/{dom,api,state,router,ui,search,poll,theme}  │
│                       → views/{overview,config,sources,backups,tasks,      │
│                                logs,results,research,atlas}                │
│    轮询 /api/sync 按 rev 增量刷新；研究数据 11 MB 进入研究视图时按需加载     │
├────────────────────────────────────────────────────────────────────────────┤
│ ③ 本地服务（Node HTTP · server.js）                                        │
│    回环 127.0.0.1 + Host 校验 + 同源写校验 + CSP + 静态 ETag/304            │
│    路由编排 → lib/：                                            │
│      store.js / db.js        存储（SQLite + JSON 小文件）                   │
│      collector.js + collectors/  采集插件注册表                             │
│      engine.js + classify.js     调度 / 去重 / 并发归纳 / 规则降级          │
│      llm.js / providers.js / modelmeta.js   模型协议与目录                  │
│      secrets.js              密钥掩码 / 脱敏 / 沿用                         │
│      backup.js               快照 / 导出 / 导入 / 恢复                      │
│      research-search.js      BM25 检索 + 档案导出 Markdown                  │
└────────────────────────────────────────────────────────────────────────────┘
        │ 数据目录 data/                        │ 外部（可选）
        ▼                                       ▼
  console.db（results / logs）           LLM API（OpenAI / Anthropic 兼容）
  config/sources/tasks/state/*.json      GitHub API / RSS / 网页 / 本地文档
  research/rag_index.json                研究库管线（归档/*.py，仅开发/维护期）
```

**研究库管线（仓库根 `归档/`）** 是离线数据生产侧：`research_db.py` 维护 `research_db.json`（档案、证据、修订、digest），`research_rag.py` 生成 `rag_index.json` 并做 BM25 检索；`_refresh_meta.py` 负责元数据保鲜，`_benchmarks_report.py` 产出缺口报表。它不随便携版分发，打包版只消费导出的 `data/research/rag_index.json`。

## 2. 数据流

### 2.1 采集 → 归纳 → 归档

```
定时/手动触发 → engine.startTask
  → collectors[type].collect(source, ctx)       # github / rss / webpage / local
  → classify.fingerprintOf + planDedup          # 新增 / 更新 / 跳过 / 待升级
  → LLM 归纳（并发，llm.js）或 classify.fallbackFields 规则降级
  → classify.normalizeLlmResult                 # 分类 / 标签 / 摘要 / 洞察
  → store.writeAsync('results', next)           # SQLite 事务替换
  → store.updateLog / appendLogSteps            # 日志步骤批量追加（≤400 条裁剪）
```

- 进度只保存在 `engine` 内存（`progressMap`），`GET /api/logs/:id` 对运行中日志合并最新进度；任务结束时随日志状态一次性落库。
- 定时调度 `scheduleNextFor(task, fromMs)` 支持 interval / daily / weekly，落盘 `state.json` 心跳。
- LLM 错误区分致命（鉴权 / 参数）与瞬时（限流 / 网络 / 5xx），瞬时错误按退避重试，连续失败降级为规则整理。

### 2.2 备份与恢复

- 自动快照（数据源 / 任务 / 配置变更前）与手动快照均由 `backup.writeSnapshot` 生成，落盘前经 `secrets.maskConfig / maskSources` 脱敏并标记 `masked: true`。
- 快照格式 `VERSION = 2`（兼容读取 v1）；导出 / 导入支持 `merge` 与 `replace` 两种模式，导入与恢复经 `store.withLock` 串行化并返回 `E_BUSY` 冲突码。
- 恢复时沿用本机当前密钥（`secrets.resolveStoredKey`），脱敏快照不会把密钥清空。

### 2.3 检索与档案

- `lib/research-search.js` 是 `归档/research_rag.py` 的 JS 移植（BM25：`K1=1.5, B=0.75`；ASCII 词项 + CJK 二元组/单字），索引文件 `data/research/rag_index.json`（4,891 片段，附 `manifest.json` digest）。
- `GET /api/research/search` 返回与 CLI `rag search --json` 同形结果；`GET /api/research/export?id=` 输出档案 Markdown（定位 / 分析 / 证据链 / 关联关系）。
- 索引加载顺序：`AI_CONSOLE_RAG_INDEX` 环境变量 → `data/research/rag_index.json` → `../归档/项目研究库/rag_index.json`；分块词项用 `WeakMap` 缓存。

## 3. 存储模型

| 数据 | 位置 | 形态 | 说明 |
|---|---|---|---|
| 成果 `results` | `data/console.db` 表 `results`（22 列） | SQLite | 按 `category / taskId / sourceId` 建索引；列表 / 分页 / 搜索 / 分类计数走 SQL |
| 日志 `logs` | `data/console.db` 表 `logs`（16 列） | SQLite | `steps_json` 仅在详情读取；列表用 `json_array_length(steps_json)` 取 `stepsCount` |
| 配置 / 数据源 / 任务 / 状态 | `data/*.json` | JSON（`_schemaVersion=2`） | 可手改；原子写（tmp + rename）；损坏时备份 `.corrupt-<ts>` 后重建 |
| 模型目录缓存 | `data/model-cache.json`、`data/model-meta-cache.json` | JSON | 可丢弃缓存 |
| 研究索引 | `data/research/rag_index.json` + `manifest.json` | JSON | 由 `scripts/sync-rag.mjs` 同步并校验 digest |
| 备份快照 | `data/backups/` | JSON | 脱敏（`masked: true`），v2 格式 |
| 种子 | `data/seed/`（随包） | JSON | 最小种子：1 演示源 / 1 演示任务 / 0 日志；首次启动复制到用户目录 |

- **连接参数**：`journal_mode=WAL`、`synchronous=NORMAL`、`busy_timeout=5000`、`PRAGMA user_version=2`。
- **迁移（1.x → 2.0）**：启动时若库内对应表为空且存在 `results.json` / `logs.json`，事务批量写入 → 比对 `COUNT(*)` 与规范化内容 SHA256 摘要（`db.digestOfArr` / `db.digest`）→ 一致才把旧文件改名为 `*.migrated-<时间戳>`；不一致则中止并保留原文件。库内已有数据时绝不覆盖。
- **v2.0 契约**：results / logs 固定写入 `console.db`，不再回写 `results.json` / `logs.json`，不再提供 `AI_CONSOLE_STORAGE=json` 回退开关。
- **探针缓存**：`store.signature()` 汇总 `sources / tasks / config` 的 mtime+size、`console.db`（含 `-wal`）的 mtime+size 与 `logVersion`；`/api/sync` 仅签名不变时命中 `store.counts()` 缓存。

## 4. 校验链（质量门禁）

```
研究库数据（归档/）
  research_db.py verify --strict        # 结构 / 证据 / digest / 重复组
        │
        ├─ _test_research_db*.py（5 套 Python 自测）
        ├─ _refresh_meta.py             # 元数据保鲜报表（>90 天未刷新 / 已归档 / star 降 / license 变）
        ├─ _benchmarks_report.py        # benchmarks 缺口与候选清单
        ▼
  scripts/sync-rag.mjs [--check]        # rag_index.json → 管理平台/data/research + digest 清单
  scripts/align-rag.mjs                 # 20 条固定查询：JS 与 Python top-5 完全一致
        │
        ▼
管理平台/
  npm test（node --test，68+ 例）       # 单测 + 路由 + 契约（API 形状 / 备份往返 / 迁移幂等 / 不回写 JSON）
  npm run lint（ESLint 9） / npm run typecheck（tsc --checkJs）
  scripts/check-coverage.mjs            # 关键模块行覆盖 ≥ 70%（node --experimental-test-coverage）
  scripts/bench.mjs                     # /api/sync、/api/results p95 与 200 条批处理阻塞；对比 bench-baseline.json（>20% 告警）
  test/ui/ui-smoke.mjs                  # 无头 Edge CDP：7 视图、懒加载、主题、命令面板、无 CSP/JS 错误
  scripts/check-release.mjs             # package.json == package-lock == CHANGELOG 最新段；文档不写死版本
        │
        ▼
  scripts/release.mjs                   # 校验 → 同步使用说明 → 打包 → 解 asar 核对清单 → SHA256 → RELEASE.md → tag
        │
        ▼
  scripts/mirror-public.mjs             # 白名单镜像 + 正则/高熵 secret 扫描（公开前最后一道闸）
```

CI（`.gitea/workflows/ci.yml`）在每次 push / PR 运行 Node 测试、lint/typecheck、Python 五套自测、版本与 RAG 校验、覆盖率与基准门禁；`refresh-meta.yml` 按周定时产出保鲜报表（需 `GH_TOKEN` secret，缺失时离线生成）。

## 5. 扩展点：数据源插件

`lib/collector.js` 只做分发，具体类型在 `lib/collectors/` 注册：

```js
// lib/collectors/example.js
const { register } = require('./index');
register('example', {
  async collect(source, ctx) { /* 返回 [{ externalId, title, url, rawSummary, meta }] */ },
  async test(source) { /* 返回 { ok, message } */ }
});
```

新增类型只需一个文件 + 在 `lib/collectors/index.js` 引入注册。约定与安全边界：

- `config` 字段由 `lib/collectors/<type>.js` 自行校验，非法配置抛 `Error`（路由层映射为 `E_VALIDATION`）。
- URL 仅允许 `http(s)`（`safeUrl(url, true)`），拒绝 `file:` / `javascript:` 等协议。
- 本地文件类型必须限制在工作区目录内，拒绝符号链接与路径越界。
- 响应体大小、超时、重定向次数由采集层统一上限控制；返回条目数量受任务 `rules.maxItems` 约束。
- 不引入第三方依赖；网络请求使用内置 `fetch`，便于测试注入桩。

## 6. 安全边界（摘要）

| 层 | 措施 |
|---|---|
| 网络 | 仅监听 `127.0.0.1`；校验 `Host`；写接口同源校验；静态资源 `ETag/304`，API `no-store` |
| 渲染 | `sandbox: true` + `contextIsolation`；CSP（应用页与 `/research/*.html`）；`safeHref()` 白名单；`textContent` 渲染 |
| 密钥 | 配置读取掩码；快照落盘脱敏；导出含密钥需显式参数；诊断导出只含日志环，不含密钥 |
| 文件 | 本地数据源路径边界与符号链接拒绝；JSON 原子写 + 损坏备份；迁移摘要校验 |
| 供应链 | 零运行时依赖；开发依赖锁定 `package-lock.json`；便携版发布附 SHA256 与 asar 核对 |

完整披露流程见仓库根 [`SECURITY.md`](../SECURITY.md)。
