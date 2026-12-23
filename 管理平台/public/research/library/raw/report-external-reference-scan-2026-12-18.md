# 外部参考扫描与成果展示优化（2026-12-18）

> 目标：横向研究同类开源项目/产品在“项目目录、静态搜索、研究档案、关系浏览、对比与导出”上的成熟做法，只吸收能落到当前“主页面单文件 + 本地分片、零后端”架构的部分。没有复制视觉皮肤，也没有引入外部运行时依赖。

## 参考对象与吸收点

| 参考 | 它的强项 | 本项目吸收 | 落地位置 |
|---|---|---|---|
| [OSS Insight](https://ossinsight.io/docs/about) | 仓库并列对比、集合/榜单、可分享分析、按 star/PR/issue 排序 | 2–3 项对比托盘、星标/名称排序、筛选状态写入 URL | `AI全栈生态全景_2026-12-18.html` 的「项目检索 / 对比」 |
| [Hugging Face Hub](https://huggingface.co/docs/hub/endpoints) | `search / filter / sort` 参数、标签分面、元数据卡 | 全库关键词 + 技术层/能力码/许可组三组 facet + 排序 | 检索工具条 |
| [Pagefind](https://pagefind.app/docs/api/) | 静态全文检索、过滤器、结果按需加载、零后端 | 单文件内嵌 2074 条索引，浏览器内即输即筛 | 检索区与 `filtered()` |
| [Langfuse](https://langfuse.com/docs/observability/overview) | trace/session 详情、评测分数、证据链 | 研究档案抽屉：摘要 + 10 维分析 + 证据 + 关联 + 深度评分 | 右侧 drawer |
| [Obsidian 关系图谱](https://obsidian.md/zh/help/核心插件/关系图谱) | 全局/局部关系图、反链、按搜索/标签过滤、节点大小表达连接度 | 关联项目反链列表 + 技术层/能力码筛选；不做重型图库 | 档案抽屉「关联项目」 |
| [Cytoscape.js layouts](https://blog.js.cytoscape.org/2020/05/11/layouts/) | 多种布局、子图、缩放/平移、节点交互 | 保留 20 层分组布局与关系反链；图库成本高于收益，暂不引入 | 技术层卡片 + 抽屉 |
| [Grafana variables](https://grafana.com/docs/grafana/latest/visualizations/dashboards/variables/add-template-variables/) | 变量、跨面板过滤、URL 变量、表格列过滤 | 过滤状态同步到 `#q=...&layer=...&code=...&lic=...`，可分享/刷新保留 | `syncHash()` / `readHash()` |
| [Dify 知识检索](https://dify.ai/zh/rag) | 知识检索节点、元数据过滤、引用与归因 | 证据引用卡、来源/类型/备注、能力码与层过滤 | 档案抽屉「证据链」 |
| [Open WebUI Knowledge](https://docs.openwebui.com/features/knowledge/) | 知识库、编号引用、检索结果可追溯 | 每条 quote 附 source，详情内可逐条核对 | 档案抽屉 |
| [Zotero Collections & Tags](https://www.zotero.org/support/collections_and_tags) | 集合/标签、元数据、导出与引用 | 多条件集合 + JSON/Markdown 导出 + 许可/标签字段 | 导出按钮 |

## 已落地的五项改动

1. **全库检索，不再只搜 111 条新增**
   - 可检索 2074 条（含 4 个非 GitHub 入口）。
   - 关键词覆盖名称、仓库、描述、主码、能力名、技术层、全部能力码。
   - 过滤维度：技术层、能力码、许可组（宽松/Copyleft/自定义）、只看本轮新增。
   - 排序：星标降序 / 名称 A→Z。

2. **研究档案抽屉**
   - 111 条本轮新增：摘要、定位、问题、机制、能力、场景、约束、取舍、评测、落地、演进、证据、关联、深度评分。
   - 存量条目：基础元数据 + 项目说明 + GitHub 入口，并说明完整档案在管理平台。
   - 摘要与机制重复时自动去重，避免“同一段话出现两次”。

3. **2–3 项并列对比**
   - 对比星标、许可、技术层、主能力码、一句话、深度、证据数、关联数。
   - 对比托盘固定在底部，最多 3 项，避免一次塞入过多列。

4. **导出与可分享状态**
   - 导出当前筛选结果为 JSON 或 Markdown 表格。
   - 筛选状态写入 URL，刷新/分享不丢。

5. **“参考与吸收”展示区**
   - 页面底部列出 10 个参考对象、它们的强项、本项目吸收了什么。
   - 明确“没有照搬”的边界：不引入图库、不做后端服务、不复制视觉皮肤。

## 验证

- HTML 内嵌 `DATA.projects=2074`、`newProjects=111`、`newDetails=111`、`sources=10`。
- 内联 JS `node --check` 通过；无 `{{}}` 占位符、无 `NaN`/`undefined`。
- 1440px 截图检查：
  - 首屏标题两行、统计卡对齐；
  - 全库检索区工具条/许可/层筛选/卡片/按钮无溢出；
  - 研究档案抽屉标题、关闭按钮、摘要、分析、证据、关联、深度完整；
  - 对比弹窗两列对齐、关闭按钮可见。
- 本地报告链接全部存在；外部参考链接为官方文档/项目页。

## 边界

- 对比最多 3 项，避免宽表在 1440px 下不可读。
- 2158 条档案（2074 项目 + 84 方案）改为 64 个版本化本地 JS 分片，抽屉打开时按需加载并预取相邻分片；主 HTML 只保留索引与摘要，避免膨胀到数十 MB。
- 未引入 Cytoscape.js/Obsidian 式全图，因为 2074 节点 + 5214 关系会带来性能和可读性问题；当前用“层分组 + 反链”替代。
- 所有数据仍来自 `_projects_dump.json` 与 `research_db.json`，页面不自行造数。
