# ADR 0002：结果与日志迁移到 SQLite（node:sqlite + WAL）

- 状态：已采纳
- 日期：2026-12-17
- 阶段：v1.4.0（阶段 2）

## 背景

`results`（约 3,000 条）与 `logs`（约 500 条 × 200+ 步）此前以单个 JSON 文件保存，每次读取都需全量解析、每次写入都全量重写：

| 场景 | 现状（实测） |
|---|---|
| `/api/sync`（2.5 MB 日志） | 16.9 ms / 次（每次全量解析 `logs.json`） |
| 进度更新（每条目写 `logs.json`） | 17.7 ms 同步阻塞 / 次；200 条批处理 ≈ 3.5 s 阻塞、~780 MB 写放大 |
| `/api/results` 分页 / 筛选 | 每次请求读取并解析 2.72 MB `results.json` |
| `/api/logs` 列表 | 携带完整 `steps`，响应可达数 MB |

阶段 0/1 已用缓存与裁剪止血（日志计数入签名、进度只存内存、列表裁剪 `steps`），但根本问题是「大表 + 全量 JSON 读写」。

## 备选方案

1. **JSON 分片 + 内存索引**：无 schema 迁移风险，但分页、搜索、计数仍需自研，写入放大只缓解不根治；放弃。
2. **better-sqlite3**：需原生编译，违背「零运行时依赖」；放弃。
3. **`node:sqlite`（Electron 内置 Node 24 / 系统 Node 22.13+）**：零新增依赖，WAL 模式读写互不阻塞，FTS5 可用；采纳。

## 决定

- `results` 与 `logs` 迁移到 `node:sqlite` 数据库 `data/console.db`（WAL、`synchronous=NORMAL`、`busy_timeout`、`user_version` 版本管理）。
- `config / sources / tasks / state / model-cache` 保持 JSON：可手改、体积小、备份/导出逻辑（`lib/backup.js`）完全不动。
- 首次启动自动迁移：检测 `results.json` / `logs.json` 存在且库内为空 → 事务批量写入 → 校验 `COUNT(*)` 与内容摘要 → 旧文件改名 `*.migrated-<时间戳>` 只读保留（不删除）。
- **回滚开关（已在 v2.0.0 移除）**：1.4–1.x 曾提供 `AI_CONSOLE_STORAGE=json` 强制走 JSON 路径，作为跨一个版本的兼容窗口；2.0.0 起开关与 JSON 读写分支一并删除，results / logs 固定走 `console.db`。
- 阶段 0 的「进度只存内存」逻辑在 2.2 完成后保留在内存（不落盘），结束时随日志状态一次性写入；不再需要逐条 UPDATE。
- 2.0.0 起运行时缺少 `node:sqlite` 时启动即报错并提示所需 Node 版本（不再静默回退 JSON）。

## 后果

- 正面：分页 / 筛选 / 计数 / 列表裁剪变为索引查询；批处理写放大从 O(n²) 降为 O(n)；`/api/sync` 走 `SELECT COUNT(*)` 或内存计数缓存。
- 负面：`data/` 目录新增 `console.db`（含 `-wal` / `-shm`）；`CHANGELOG.md` 的公共契约条目需在 1.4.0 说明；备份/导出仅覆盖 `sources/tasks/config` 的语义不变。
- 回滚：v1.x 可设置 `AI_CONSOLE_STORAGE=json` 回到 JSON 读写（旧 JSON 文件仍保留）；v2.0.0 起该开关已移除，如需降级请安装 v1.4.0 便携版并保留 `*.migrated-*` 旧文件。

## 验证

- 迁移后 `COUNT(*)` 与内容摘要一致，旧文件保留只读；
- 200 条批处理期间事件循环延迟 p99 < 50 ms（`scripts/bench.mjs`）；
- `/api/sync` p95 < 1 ms；`/api/results` 分页 p95 < 10 ms；
- 迁移幂等：重复启动不重复导入；`test/db.test.js` 覆盖迁移与摘要校验，`test/contract.test.js` 覆盖迁移幂等与「不再回写 JSON」契约。
