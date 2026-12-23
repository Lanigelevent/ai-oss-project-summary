# 研究库广度扫描与扩容执行记录（2026-12-17 ~ 2026-12-18）

> 本文件记录广度候选的发现、核验与受控入库结果。新增项目已走完 `映射总表 → 12 份方向文档 → _projects_dump.json → sync_new_repos.py → 深度深化` 全链路，不存在“研究库有、主库没有”的旁路数据。
> **后续扩容**：2026-12-18 又完成 Agent/Harness/Skill 专项 22 条，见 `agent_stack_scan_2026-12-18.md`；当前主库 1963 条、研究库 2047 条全 L4。

## 0. 执行结果（2026-12-18）

| 指标 | 扩容前 v488 | 扩容后 v493 |
|---|---:|---:|
| 仓库档案 | 1,934 | **1,941** |
| 研究方案 | 84 | 84 |
| 总档案 | 2,018 | **2,025** |
| L4 专家 | 2,018 | **2,025（100%）** |
| 关系 | 4,874 | **4,890** |
| 证据链 | 15,165 | **15,264** |
| 剩余字段缺口 | benchmarks 1,517 | benchmarks 1,519 |

- 实际新增 **7 条**：DDSP-SVC、diff-svc、ZerolanLiveRobot、Chinese-CLIP、VLM-R1、agent-of-empires、hyperresearch。
- `Wan2.1` 经改名表核对，已由库内 `Wan-Video/Wan2.2` 覆盖，**不重复收录**。
- 主库：1,941 条目 / 1,937 个 GitHub 仓库 / 4 个非 GitHub 入口；104/104 能力码全覆盖。
- 结构门禁：`_verify_rebuild.py` 逐行完全一致；`_deep_audit.py` A–E 全 0；`_verify_idempotent.py` 25 份产物 0 变化；`_verify_w3.py` NEW11 665 条、未落位 0。

## 1. 扩容前的覆盖基线

| 指标 | v488 实测 |
|---|---:|
| 仓库档案 | 1,934 |
| 研究方案 | 84 |
| 总档案 | 2,018 |
| L4 专家 | 2,018（100%） |
| 能力码覆盖 | 104 / 104 |
| 关系 | 4,874 |
| 证据链 | 15,165（含摘录 88.3%） |
| 剩余字段缺口 | benchmarks 1,517 |

能力码密度最低的 8 个方向（按仓库数）：

| 能力码 | 名称 | 扩容前 | 扩容后 |
|---|---|---:|---:|
| E5 | 变声/歌声转换 | 7 | **9** |
| F15 | AI Vtuber / 直播陪伴 | 7 | **8** |
| D5 | 引用溯源/防幻觉 | 8 | 8 |
| M5 | 移动专用模型 | 8 | 8 |
| M7 | 浏览器端推理 | 8 | 8 |
| M9 | 车载与 TinyML | 8 | 8 |
| C3 | PD 分离与分布式推理 | 9 | 9 |
| F8 | 响应式 Notebook | 9 | 9 |

## 2. 本轮入库明细

| # | 项目 | 主码 | 星标 | 许可 | 最近提交 | 执行状态 |
|---|---|---|---:|---|---|---|
| 1 | [yxlllc/DDSP-SVC](https://github.com/yxlllc/DDSP-SVC) | E5 | 2,736 | MIT | 2026-11-03 | **已入库 v489 → L4 97** |
| 2 | [prophesier/diff-svc](https://github.com/prophesier/diff-svc) | E5 | 2,711 | AGPL-3.0 | 2026-06-06 | **已入库 v489 → L4 87** |
| 3 | [AkagawaTsurunaki/ZerolanLiveRobot](https://github.com/AkagawaTsurunaki/ZerolanLiveRobot) | F15 | 841 | MIT | 2026-04-14 | **已入库 v489 → L4 87** |
| 4 | [OFA-Sys/Chinese-CLIP](https://github.com/OFA-Sys/Chinese-CLIP) | C8 | 6,065 | MIT | 2026-03-31 | **已入库 v489 → L4 90** |
| 5 | [om-ai-lab/VLM-R1](https://github.com/om-ai-lab/VLM-R1) | C9 | 6,046 | Apache-2.0 | 2026-07-07 | **已入库 v489 → L4 90** |
| 6 | [agent-of-empires/agent-of-empires](https://github.com/agent-of-empires/agent-of-empires) | A10 | 5,503 | MIT | 2026-12-13 | **已入库 v489 → L4 87** |
| 7 | [jordan-gibbs/hyperresearch](https://github.com/jordan-gibbs/hyperresearch) | A1 | 5,328 | MIT | 2026-12-08 | **已入库 v489 → L4 90** |
| 8 | [Wan-Video/Wan2.1](https://github.com/Wan-Video/Wan2.1) | E2 | 17,623 | Apache-2.0 | 2026-03-05 | 已由库内 `Wan2.2` 覆盖，不重复收录 |

> `diff-svc` 为 AGPL-3.0，条目已显式标注“学术交流、非生产环境、二次分发/公开发表需署名并联系作者”的许可边界。

## 3. 入库门禁（已实际执行）

```bash
python 归档/_gap_spec_check11.py          # 710/710 通过
python 归档/_gen_new11.py                 # NEW11 658→665
python 归档/_regen_map.py                 # 映射总表重建
python 归档/_apply_additions.py           # 新增 7 行
python 归档/_resync_snapshot.py
python 归档/_restructure.py
python 归档/_dump_projects.py             # 1,941 条
python 归档/_build_env.py
python 归档/_gen_docs.py
python 归档/_gen_nav.py
python 归档/_gen_constraints.py
python 归档/_verify_structure.py          # 既有 2 项偏差，零新增
python 归档/_verify_rebuild.py            # 逐行完全一致 True
python 归档/_deep_audit.py                # A–E 全 0
python 归档/_verify_idempotent.py         # 25 份产物 0 变化
python 归档/_verify_w3.py                 # 665 条 / 未落位 0
python 归档/sync_new_repos.py --batch-id sync-new-repos-20261218-01
python 归档/_rag_field_sweep.py ... --targets-file ...
python 归档/_rag_rel_sweep.py ... --targets-file ...
python 归档/research_db.py verify --strict
```

## 4. 结论与下一步

- 广度扩容已完成首轮：7 条高价值项目入库，E5 从 7→9、F15 从 7→8；所有新档案均 L4。
- 剩余广度空间：D5/M5/M7/M9/C3/F8 等窄生态仍各 8–9 条；下一轮优先按“与现有条目差异明显 + README 可回查”筛选，不追求数量。
- benchmarks 缺口从 1,517 增至 1,519（新增 7 条档案中 3 条无评测数据），继续坚持无证据不补造。
- diff-svc 的 AGPL-3.0 与学术交流声明需在后续引用/分发时保留。
