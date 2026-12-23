# 能力方向 D. RAG 与知识能力

> 文档解析→分块→混合检索+重排→知识图谱→引用溯源→语义层/GenBI→Text-to-SQL→知识库平台→时序记忆→视觉多模态检索。

> **收录 287 个项目** ｜ 归属本方向的能力编号：D1、D2、D3、D4、D5、D6、D7、D8、D9、D10 ｜ 数据快照：**2026-12-14（主体）+ 2026-12-18（144 条扩容）+ 2026-12-19（5 条 AgentHarness 扩容）**（GitHub API 实测刷新）

> 本文档是本方向的**唯一权威清单**：每个项目逐项给出仓库地址、最近更新日期、项目详情、核心能力特点，以及开发环境与运行环境（版本要求 / 系统平台 / 依赖项 / 部署要求）。总导航只做索引，不重复项目明细。

**证据标记**：✅实测＝本次由 GitHub API / PyPI / npm / Go proxy / crates.io 实取；✅README＝实抓仓库 README 提取；📘文档＝本地源文档明示；🔶推断＝按主语言生态或项目形态给出的**参考下限**，非官方声明，落地前请以官方 README 为准。

## 📑 目录

> 本文按 **分组**组织；下方分组名可点击直达对应分组（条目数为该分组项目数）。

- [方向性结论](#sec-conclusion)
- [本方向能力点](#sec-caps)
- [⚖ 选型与落地风险](#sec-selection)
- **项目清单**
  - [知识库产品（78 项）](#sub-k1)
    - [语义层与 Text-to-SQL 数据知识库（26 项）](#grp-k1a)
    - [知识库产品与企业级平台（45 项）](#grp-k1b)
    - [文档管理与溯源型知识库（7 项）](#grp-k1c)
  - [RAG 框架、编排与文档解析（126 项）](#sub-k2)
    - [RAG 开发框架与编排（26 项）](#grp-k2a)
    - [中文文本预处理与分词（5 项）](#grp-k2b)
    - [OCR 引擎与识别模型（26 项）](#grp-k2c)
    - [轻量与端侧 OCR 工具（18 项）](#grp-k2d)
    - [文档解析大模型：主线与轻量分支（24 项）](#grp-k2e)
    - [版面结构还原：表格与公式（14 项）](#grp-k2f)
    - [文档解析管线与服务化（13 项）](#grp-k2g)
  - [图谱与新型检索（24 项）](#sub-k3)
    - [GraphRAG、知识图谱与新型检索（24 项）](#grp-k3a)
  - [记忆层（Agent Memory）（25 项）](#sub-k4)
    - [Agent 记忆基础设施（21 项）](#grp-k4a)
    - [个人本地知识库与笔记型记忆（4 项）](#grp-k4b)
  - [向量库、混合检索与嵌入（34 项）](#sub-k5)
    - [向量数据库（24 项）](#grp-k5a)
    - [混合检索引擎与嵌入重排（10 项）](#grp-k5b)

<a id="sec-conclusion"></a>
## 方向性结论

> 以下结论是**跨项目的横向技术脉络**（早期体检沉淀的判断 + 2026-11-27 按当前分组口径补齐），**按当前分组口径落到本方向**，说明同一批项目之间的关系（此前只作为孤立条目存在）。

**记忆操作系统的三条路线**

> 三者代表三种**不同的记忆范式**，在「记忆层（Agent Memory）」分组内横向对比：**MemOS**（L1–L3 分层记忆 / 自进化 / 多模态，偏「记忆的生命周期」）、**cognee**（ECL 管线 Extract-Cognify-Load，偏「图谱化加工」）、**HippoRAG**（海马体索引 + PPR 多跳，偏「索引式多跳」）。


<a id="sec-caps"></a>
## 本方向能力点

能力编号统一来自《AI开源项目能力索引·可吸收能力地图》（104 项），定义与要点为该文档原文；「代表项目」按当前主表实时重建，改名项目链接指向新仓库。

### 能力点速查（D1–D10，共 10 项）
> 定义/要点/吸收来自《AI开源项目能力索引》；**代表项目列已按 2026-11-26 实测数据重建**（原《能力索引》里的星标为 11-20 快照、链接含旧仓库名）。
| 能力点 | 定义 / 要点 | 吸收建议 | 当前代表项目（11-26 实测） | 许可 |
|---|---|---|---|---|
| **D1** 文档解析管线 ★ | **要点**：版面检测→表格转结构化 HTML→公式转 LaTeX→阅读顺序重排。 | 🅰 `pip install mineru` / `pip install docling`；商用闭源选 Docling/PaddleOCR。 ｜ **落地指南**（指南 4｜中文文档知识库）：解析层**不要自研**：商用闭源选 Docling（MIT）；AGPL 可接受选 MinerU（版面/公式最强）。（该指南共 5 条要点，详见《AI开源能力落地指南》指南 4｜中文文档知识库） | [RAGFlow](https://github.com/infiniflow/ragflow) 94.7k · [PaddleOCR](https://github.com/PaddlePaddle/PaddleOCR) 93.2k · [MinerU](https://github.com/opendatalab/MinerU) 84.3k · [tesseract-ocr/tesseract](https://github.com/tesseract-ocr/tesseract) 77.7k · [Docling](https://github.com/docling-project/docling) 71.1k ⚠改名（共 140 项） | — |
| **D2** 模板化分块 | —（源文档以「代表+吸收」为主，无独立定义段） | 🅳 读 RAGFlow deepdoc/ 分块器，移植"按类型选模板"思想。 | [RAGFlow](https://github.com/infiniflow/ragflow) 94.7k · [FlowiseAI/Flowise](https://github.com/FlowiseAI/Flowise) 55.6k · [llama_index](https://github.com/run-llama/llama_index) 53.0k · [jieba](https://github.com/fxsjy/jieba) 35.3k · [spaCy](https://github.com/explosion/spaCy) 34.1k（共 19 项） | — |
| **D3** 混合检索+重排 | **要点**：dense+sparse+metadata 三路→RRF 融合→reranker 精排→查询改写。 | 🅰 BGE + 🅳 RAGFlow 融合策略；向量库 Qdrant 支持混合查询。 ｜ **落地指南**（指南 4｜中文文档知识库）：解析层**不要自研**：商用闭源选 Docling（MIT）；AGPL 可接受选 MinerU（版面/公式最强）。（该指南共 5 条要点，详见《AI开源能力落地指南》指南 4｜中文文档知识库） | [supabase](https://github.com/supabase/supabase) 115.9k · [RAGFlow](https://github.com/infiniflow/ragflow) 94.7k · [elastic/elasticsearch](https://github.com/elastic/elasticsearch) 78.8k · [meilisearch/meilisearch](https://github.com/meilisearch/meilisearch) 60.0k · [FlowiseAI/Flowise](https://github.com/FlowiseAI/Flowise) 55.6k（共 63 项） | — |
| **D4** 知识图谱增强 | —（源文档以「代表+吸收」为主，无独立定义段） | 🅰 `pip install lightrag-hku`；重型用 GraphRAG。 | [MiroFish](https://github.com/666ghj/MiroFish) 88.1k · [llama_index](https://github.com/run-llama/llama_index) 53.0k · [LightRAG](https://github.com/HKUDS/LightRAG) 40.9k · [VectifyAI/PageIndex](https://github.com/VectifyAI/PageIndex) 40.8k · [graphrag](https://github.com/microsoft/graphrag) 36.8k（共 33 项） | — |
| **D5** 引用溯源/防幻觉 | —（源文档以「代表+吸收」为主，无独立定义段） | 🅳 抄 RAGFlow 引用数据结构；生成强制 `[citation: id]`+后验校验。 | [RAGFlow](https://github.com/infiniflow/ragflow) 94.7k · [llama_index](https://github.com/run-llama/llama_index) 53.0k · [langextract](https://github.com/google/langextract) 39.7k · [MODSetter/SurfSense](https://github.com/MODSetter/SurfSense) 17.0k · [paper-qa](https://github.com/Future-House/paper-qa) 9.7k（共 9 项） | — |
| **D6** 语义层/指标治理（GenBI） | —（源文档以「代表+吸收」为主，无独立定义段） | 🅱 WrenAI Docker；自研先读其 MDL 设计。 | [superset](https://github.com/apache/superset) 75.7k · [metabase](https://github.com/metabase/metabase) 50.5k · [DataEase](https://github.com/dataease/dataease) 24.7k · [chartdb](https://github.com/chartdb/chartdb) 23.2k · [cube](https://github.com/cube-js/cube) 21.4k（共 16 项） | — |
| **D7** Text-to-SQL | —（源文档以「代表+吸收」为主，无独立定义段） | 🅰 `pip install vanna` 起步；治理要求高选 WrenAI。 | [MindsDB](https://github.com/mindsdb/mindshub) 39.9k ⚠改名 · [Vanna](https://github.com/vanna-ai/vanna) 23.8k · [DB-GPT](https://github.com/eosphoros-ai/DB-GPT) 20.3k · [WrenAI](https://github.com/Canner/WrenAI) 18.4k · [mcp-toolbox](https://github.com/googleapis/mcp-toolbox) 17.2k（共 16 项） | — |
| **D8** 知识库平台 | —（源文档以「代表+吸收」为主，无独立定义段） | 🅱 按场景 Docker 选型。 ｜ **落地指南**（指南 4｜中文文档知识库）：解析层**不要自研**：商用闭源选 Docling（MIT）；AGPL 可接受选 MinerU（版面/公式最强）。（该指南共 5 条要点，详见《AI开源能力落地指南》指南 4｜中文文档知识库） | [Dify](https://github.com/langgenius/dify) 161.9k · [AnythingLLM](https://github.com/Mintplex-Labs/anything-llm) 68.6k · [DeepTutor](https://github.com/HKUDS/DeepTutor) 67.1k · [pathway](https://github.com/pathwaycom/pathway) 61.9k · [pathwaycom/serviette](https://github.com/pathwaycom/serviette) 58.7k（共 67 项） | — |
| **D9** 时序记忆图谱 | —（源文档以「代表+吸收」为主，无独立定义段） | 🅰 `pip install graphiti-core`。 | [getzep/graphiti](https://github.com/getzep/graphiti) 33.1k · [supermemory](https://github.com/supermemoryai/supermemory) 32.2k · [zep](https://github.com/getzep/zep) 5.0k · [qhjqhj00/MemoRAG](https://github.com/qhjqhj00/MemoRAG) 2.3k · [langmem](https://github.com/langchain-ai/langmem) 1.8k（共 13 项） | — |
| **D10** 多模态检索（Vision RAG）🆕 | **定义**：不做 OCR，直接用"截图+查询"的视觉 embedding 检索文档页（版面/表格/图理解无损）。<br>**要点**：页面渲染为图像→ColBERT 式 late-interaction 匹配→返回页面区域。 | 🅳 对图表密集文档（财报/论文），ColPali 路线优于传统 OCR 管线；可与其 D1 管线互补。 | [RAG-Anything](https://github.com/HKUDS/RAG-Anything) 24.8k · [PixelRAG](https://github.com/StarTrail-org/PixelRAG) 11.5k · [ImageBind](https://github.com/facebookresearch/ImageBind) 9.1k · [Vespa](https://github.com/vespa-engine/vespa) 7.2k · [DigUp](https://github.com/ARahim3/DigUp) 6.9k（共 13 项） | Apache-2.0。 |

<a id="sec-selection"></a>
## ⚖ 选型与落地风险

> 本节由数据现算：分组与选型要点来自各分组说明，许可/算力/维护状态来自 GitHub API 实测值。**先按「推荐路径」定位到组，再按「风险」筛掉不能用的。**

### 一、按分组的推荐路径

| 分组 | 条目 | 先看这些 | 选型要点 |
|---|---|---|---|
| 知识库产品 › 语义层与 Text-to-SQL 数据知识库 | 26 | superset(75.7k) · metabase(50.5k) | 对应《能力索引》**能力编号 D6 语义层、D7 Text-to-SQL**。把"数据资产"当知识库：自然语言问数、指标语义层、数据血缘。**与向量检索是两套知识底座**，不要混用。 |
| 知识库产品 › 知识库产品与企业级平台 | 45 | RAGFlow(94.7k) · AnythingLLM(68.6k) | 对应《能力索引》**能力编号 D8 知识库平台、D5 引用溯源与防幻觉**。两类本体合并在此：① 自带摄取、检索、引用、权限的**开箱即用知识库**（对应《本地RAG知识库系统跟踪》§A）；② 多租户、权限、工作流、多渠道接入的**企业级平台**（FastGPT / MaxKB / bisheng，§B）。 |
| 知识库产品 › 文档管理与溯源型知识库 | 7 | paperless-ngx/paperless-ngx(48.6k) · clusterzx/paperless-ai(6.2k) | 以**文档库 + 全文检索 + 版本溯源**为主的一类（DMS + 溯源型问答），对应《开源OCR方案跟踪》§G。特点是"文档入库即可长期可检索"，与向量 RAG 互补。 |
| RAG 框架、编排与文档解析 › RAG 开发框架与编排 | 26 | graphify(160.3k) · FlowiseAI/Flowise(55.6k) | 自建 RAG 系统的框架层：管道化编排、索引结构、检索器封装、评测；对应《本地RAG知识库系统跟踪》§C。**不要自研框架，抄官方示例即可。** |
| RAG 框架、编排与文档解析 › 中文文本预处理与分词 | 5 | HanLP(36.5k) · jieba(35.3k) | 分块与检索的前置件：中文分词、纠错、标准化、简历/文档结构化。能力码 **D1 文档解析 / D2 分块** 的上游件，**中文场景漏掉这层会直接拉低召回**。 |
| RAG 框架、编排与文档解析 › OCR 引擎与识别模型 | 26 | PaddleOCR(93.2k) · tesseract-ocr/tesseract(77.7k) | 能训练、要精度走深度学习；只求便宜与离线跑走传统引擎。 |
| RAG 框架、编排与文档解析 › 轻量与端侧 OCR 工具 | 18 | sml2h3/ddddOCR(15.0k) · DayBreak-u/chineseocr_lite(12.4k) | 同一能力下的**工程化分支**（原「轻量/端侧/跨语言与专用 OCR」与「轻量/专用/工程化封装的视觉 OCR」合并）：ONNX/原生绑定的免依赖实现、极小参数量端侧模型、验证码/票据/竖排/小语种等专用引擎、桌面封装与 LLM 纠错后处理。**大批量或无 GPU 场景从这组选。** |
| RAG 框架、编排与文档解析 › 文档解析大模型：主线与轻量分支 | 24 | MinerU(84.3k) · baidu/Unlimited-OCR(32.8k) | 单模型直出 Markdown/LaTeX/结构化序列的**文档 VLM 主线**（对应《开源OCR方案跟踪》§C，当前精度天花板，需 GPU、用 vLLM/transformers 部署）与同能力下更小更快更专的**轻量分支**。**用满算力选主线，用边缘算力选轻量分支。** |
| RAG 框架、编排与文档解析 › 版面结构还原：表格与公式 | 14 | lukas-blecher/LaTeX-OCR(16.6k) · jsvine/pdfplumber(10.9k) | **电子 PDF 提表**（不走 OCR、零误差）、无线框线表、合并单元格与跨页表还原，以及**手写/印刷公式统一转 LaTeX**（UniMERNet/LaTeX-OCR/Texo）与配套版面工具（对应《开源OCR方案跟踪》§E）。 |
| RAG 框架、编排与文档解析 › 文档解析管线与服务化 | 13 | Docling(71.1k) · marker(41.1k) | **版面、阅读顺序、表格与公式的解析层**（对应《开源OCR方案跟踪》§D）与**把解析能力变成可被 Agent 直接调用的服务**（MCP/REST/gRPC 封装、批量 API、镜像化交付）。**决定 RAG 检索质量的关键在解析层；「解析层 → Agent 工具」的关键一跳在服务化。** |
| 图谱与新型检索 › GraphRAG、知识图谱与新型检索 | 24 | LightRAG(40.9k) · VectifyAI/PageIndex(40.8k) | 能力码 **D4 知识图谱增强**（对应《本地RAG知识库系统跟踪》§D）＋ **不建向量索引的检索范式**（目录层级推理式检索、端侧高压缩索引、事件驱动、不搬数据的联邦检索）。**前者解决多跳与全局性问题（索引成本高一个数量级），后者代表下一代表架构、值得跟踪其产品化速度。** |
| 记忆层（Agent Memory） › Agent 记忆基础设施 | 21 | mem0(69.5k) · volcengine/OpenViking(42.8k) | 能力码 **A8 长期记忆、D9 时序记忆图谱**。**知识库 = 事实来源，记忆 = 用户/任务状态**，两者职责不同、不要合并。 |
| 记忆层（Agent Memory） › 个人本地知识库与笔记型记忆 | 4 | TriliumNext/Trilium(39.1k) · Reor(8.5k) | 以笔记/知识网络为本体、附带本地 AI 检索与问答的个人知识库（对应《本地RAG知识库系统跟踪》§E 的笔记型部分）。 |
| 向量库、混合检索与嵌入 › 向量数据库 | 24 | supabase(115.9k) · milvus(46.7k) | 能力码 **D3 混合检索+重排** 的存储底座。**选型第一问：已有 PostgreSQL 就先看 pgvector**，亿级规模再上专用库。 |
| 向量库、混合检索与嵌入 › 混合检索引擎与嵌入重排 | 10 | elastic/elasticsearch(78.8k) · meilisearch/meilisearch(60.0k) | **全文（BM25）+ 向量 + 重排**的一体化引擎（自带分面/同义词/权限），与**嵌入/重排模型、多模态检索**（能力码 C8 中文 Embedding/Rerank、D10 多模态检索）合看。**已有 ES/OpenSearch 存量栈时优先复用；中文检索默认起手式是 BGE 系列，多模态检索走 ColPali/多模态索引路线。 |

### 二、本方向的落地风险速览

- **许可**｜宽松 MIT/BSD/Apache **203** 条 · 弱著佐权 GPL/LGPL/MPL **14** 条 · AGPL（联网需开源） **23** 条 · 附条件/自定义 **40** 条 · 未声明（默认不可商用） **7** 条
- **算力**｜需 GPU / 加速卡：**62** 条（无卡环境先筛掉）
- **归档**｜仓库已归档：**7** 条（仅作参考，勿做新选型）
- **停更**｜停更 >180 天：**67** 条（选型前确认维护状态）

### 三、按硬约束筛出的候选集（可直接抄）

> 约束 = **许可 × 活跃度 × 算力**，三条同时满足才算「省心」。候选按星标排序，详情仍以各分组正文为准。

| 约束 | 命中 | 直接看这些 |
|---|---|---|
| 宽松许可（MIT / BSD / ISC / Apache-2.0）· 近半年有提交 · **免加速卡** | 114 | graphify(160.3k) · supabase(115.9k) · RAGFlow(94.7k) · tesseract-ocr/tesseract(77.7k) · superset(75.7k) · mem0(69.5k) · AnythingLLM(68.6k) · zylon-ai/private-gpt(57.7k) 等 114 条 |
| 宽松许可 · **需要 GPU / 加速卡** | 49 | PaddleOCR(93.2k) · Docling(71.1k) · pathwaycom/serviette(58.7k) · milvus(46.7k) · faiss(41.9k) · marker(41.1k) · qdrant(35.7k) · spaCy(34.1k) 等 49 条 |
| 许可需先确认（未声明 / 附条件 / GPL / AGPL 等） | 81 | MinerU(84.3k) · elastic/elasticsearch(78.8k) · meilisearch/meilisearch(60.0k) · FlowiseAI/Flowise(55.6k) · metabase(50.5k) · paperless-ngx/paperless-ngx(48.6k) · logseq(45.9k) · volcengine/OpenViking(42.8k) 等 81 条 |

<a id="sub-k1"></a>
## 知识库产品（78 项）

> 开箱即用的知识库与问答平台。对应《能力索引》**能力编号 D8 知识库平台、D5 引用溯源与防幻觉、D6 语义层、D7 Text-to-SQL**（对数据提问的「数据知识库」）；对应《本地RAG知识库系统跟踪》§A/§B。

<a id="grp-k1a"></a>
### 语义层与 Text-to-SQL 数据知识库（26 项）

> 对应《能力索引》**能力编号 D6 语义层、D7 Text-to-SQL**。把"数据资产"当知识库：自然语言问数、指标语义层、数据血缘。**与向量检索是两套知识底座**，不要混用。

#### 1. superset

- **仓库**：https://github.com/apache/superset ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 75.7k（较 11-20 +123）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：D6 ｜ **归属**：D · 知识库产品
- **项目详情**：Apache Superset is a Data Visualization and Data Exploration Platform
- **核心能力特点**：能力拆解：D6 BI+MCP｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.11（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`dynamic`、`license`、`authors`、`classifiers`、`apache-superset-core`、`backoff`、`cachetools`、`celery`、`click`、`click-option-group`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 args、cache_from、db、db_home、nginx）；README 佐证：Superset in 2 Minutes using Docker Compose（https://superset.apache.org/admin-docs/installation/docker-compose）；PyPI 官方包 superset 0.30.1（pip/uv 安装）；README 佐证：Superset in 2 Minutes using Docker Compose（https://superset.apache.org/admin-docs/installation/docker-compose）（✅README + ✅实测（PyPI） + ✅实测（仓库 compose 文件））

#### 2. metabase

- **仓库**：https://github.com/metabase/metabase ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 50.5k（较 11-20 +132）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：D6 ｜ **归属**：D · 知识库产品
- **项目详情**：The easy-to-use open source Business Intelligence and Embedded Analytics tool that lets everyone work with data :bar_chart:
- **核心能力特点**：能力拆解：D6 BI｜吸收路径：🅱
- **开发环境**：Node.js + npm/pnpm（npm 包 metabase） ｜ **版本要求**：Node.js >=22（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：`@codemirror/autocomplete@^6.18.6`、`@codemirror/commands@^6.10.1`、`@codemirror/lang-html@^6.4.9`、`@codemirror/lang-javascript@^6.2.2`、`@codemirror/lang-json@^6.0.1`、`@codemirror/lang-markdown@^6.5.2`、`@codemirror/lang-python@^6.1.7`、`@codemirror/lang-sql@^6.8.0`、`@codemirror/language@^6.12.1`、`@codemirror/legacy-modes@^6.4.2`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 node:22-bullseye）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）（✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

#### 3. DataEase

- **仓库**：https://github.com/dataease/dataease ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 24.7k（较 11-20 +30）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：D6 ｜ **归属**：D · 知识库产品
- **项目详情**：🔥 人人可用的开源 BI 工具，数据可视化神器。An open-source BI tool alternative to Tableau.
- **核心能力特点**：能力拆解：D6 国产BI｜吸收路径：🅱🇨🇳
- **开发环境**：Maven / Gradle（JDK） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`com.alibaba.cloud:spring-cloud-alibaba-dependencies`、`org.springframework.cloud:spring-cloud-dependencies`、`com.fasterxml.jackson:jackson-bom`、`org.springframework.boot:spring-boot-dependencies`、`io.netty:netty-bom`、`org.springframework.boot:spring-boot-starter-websocket`、`org.apache.httpcomponents.core5:httpcore5`、`org.apache.httpcomponents.core5:httpcore5-h2`、`org.apache.httpcomponents.client5:httpclient5`、`org.mybatis:mybatis-spring`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 registry.cn-qingdao.aliyuncs.com/dataease/alpine-openjdk21-jre）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：准备一台 2 核 4G 以上的 Linux 服务器，并在 飞致云开源社区（https://community.fit2cloud.com/#/products/dataease/downloads） 上下载离线安装包。 ｜ 1Panel（https://github.com/1panel-dev/1panel/） - 现代化、开源的 Linux 服务器运维管理面板；README 佐证：准备一台 2 核 4G 以上的 Linux 服务器，并在 飞致云开源社区（https://community.fit2cloud.com/#/products/dataease/downloads） 上下载离线安装包。 ｜ 1Panel（https://github.com/1panel-dev/1panel/） - 现代化、开源的 Linux 服务器运维管理面板（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

#### 4. Vanna

- **仓库**：https://github.com/vanna-ai/vanna ｜ **许可**：MIT ｜ **星标**：⭐ 23.8k（较 11-20 -15）
- **最近更新**：2026-02-02（320 天前，停更风险）
- **状态**：已归档 ｜ ⚠️ 维持
- **能力点**：D7 F7 ｜ **归属**：D · 知识库产品
- **项目详情**：🤖 Chat with your SQL database 📊. Accurate Text-to-SQL Generation via LLMs using Agentic Retrieval 🔄.
- **核心能力特点**：能力拆解：D7/F7 RAG式；对话式数据探索（Text-to-SQL 语义层）｜吸收路径：🅰
- **历史体检结论**：Text-to-SQL 仍可用，注意与 MindsDB / Dataherald 对比
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：>=3.9（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`authors`、`classifiers`、`pydantic`、`click`、`pandas`、`PyYAML`、`plotly`、`tabulate`、`sqlparse`、`sqlalchemy`、`click`、`httpx`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：Context Enrichers** — Add RAG, memory, or documentation to enhance agent responses；PyPI 官方包 vanna 2.0.2（pip/uv 安装）；README 佐证：Context Enrichers** — Add RAG, memory, or documentation to enhance agent responses（✅README + ✅实测（PyPI））

#### 5. chartdb

- **仓库**：https://github.com/chartdb/chartdb ｜ **许可**：AGPL-3.0 ｜ **星标**：⭐ 23.2k（较 11-20 +35）
- **最近更新**：2026-11-01（48 天前）
- **状态**：活跃
- **能力点**：D6 ｜ **归属**：D · 知识库产品
- **项目详情**：Database diagrams editor that allows you to visualize and design your DB with a single query.
- **核心能力特点**：能力拆解：D6 库表可视化+AI｜吸收路径：🅳
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：Node.js ≥24（✅实测（.nvmrc）；✅实测（Dockerfile 基础镜像））
- **运行环境 · 系统平台**：Linux、浏览器/Web、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`@ai-sdk/openai@^2.0.72`、`@dbml/core@^3.14.1`、`@dbml/parse@^5.3.0`、`@dnd-kit/sortable@^8.0.0`、`@monaco-editor/react@^4.7.0`、`@radix-ui/react-accordion@^1.2.0`、`@radix-ui/react-alert-dialog@^1.1.1`、`@radix-ui/react-avatar@^1.1.0`、`@radix-ui/react-checkbox@^1.1.1`、`@radix-ui/react-collapsible@^1.1.0`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 node:24-alpine）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：npm install ｜ npm install；浏览器端使用；需配置 API Key/环境变量；README 佐证：VITE_OPENAI_API_KEY=<YOUR_OPEN_AI_KEY> npm run build ｜ docker run -e OPENAI_API_KEY=<YOUR_OPEN_AI_KEY> -p 8080:80 ghcr.io/chartdb/chartdb:latest（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile） + 📘文档）

#### 6. cube

- **仓库**：https://github.com/cube-js/cube ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 21.4k
- **最近更新**：2026-12-13（6 天前，活跃）
- **状态**：活跃
- **能力点**：D6 ｜ **归属**：D · 知识库产品
- **项目详情**：📊 Cube Core is open-source semantic layer for AI, BI and embedded analytics
- **核心能力特点**：能力拆解：D6 语义层/指标治理（GenBI）：开源语义层 Cube Core：把指标、维度、join 与访问规则集中定义一次，作为 BI、嵌入式分析与 AI/Agent 数据问答共用的语义源，含缓存与多数据源接入；GenBI/语义治理的自研基础件。｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.9–3.13（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、容器化（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：docker run -p 4000:4000 \ ｜ production. Using development mode in the Cube cloud platform is highly discouraged,；README 佐证：docker run -p 4000:4000 \ ｜ production. Using development mode in the Cube cloud platform is highly discouraged,（✅README）

#### 7. DB-GPT

- **仓库**：https://github.com/eosphoros-ai/DB-GPT ｜ **许可**：MIT ｜ **星标**：⭐ 20.3k（较 11-20 +21）
- **最近更新**：2026-11-25（24 天前，活跃）
- **状态**：活跃
- **能力点**：D7 ｜ **归属**：D · 知识库产品
- **项目详情**：Open-Source Product for Controlled Data Agents
- **核心能力特点**：能力拆解：D7 微调+工作流｜吸收路径：🅱🇨🇳
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.10–3.11（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、macOS（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`aiohttp`、`apscheduler`、`chardet`、`importlib-resources`、`pydantic`、`tomli`（✅实测（PyPI requires_dist））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 eosphorosai/dbgpt-full:latest）；镜像含 CUDA 运行时；README 佐证：**Secrets:** keep API keys, database passwords, and sensitive data out of commits, screenshots, and shared artifacts. ｜ Option 1: installer for macOS and Linux；PyPI 官方包 dbgpt 0.8.2（pip/uv 安装）；需配置 API Key/环境变量；README 佐证：**Secrets:** keep API keys, database passwords, and sensitive data out of commits, screenshots, and shared artifacts. ｜ Option 1: installer for macOS and Linux（✅README + ✅实测（Dockerfile） + ✅实测（PyPI） + ✅实测（仓库 Dockerfile） + 📘文档）

#### 8. auto-ontology

- **仓库**：https://github.com/NVIDIA/auto-ontology ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 20.0k
- **最近更新**：2026-12-10（9 天前，活跃）
- **状态**：活跃
- **能力点**：D4 D6 ｜ **归属**：D · 知识库产品
- **项目详情**：Auto Ontology is a Python framework for building semantic, graph-based reasoning layers over data. It enables deterministic query generation, better context retrieval, and more explainable AI for LLM and agent workflows.
- **核心能力特点**：能力拆解：D4 知识图谱增强：NVIDIA 本体自动构建框架：从 schema/元数据/查询历史起草业务本体、跨系统调和定义，经 MCP/CLI/API 服务给任意 Agent harness，让 Agent 获得指标/实体/关系的可信业务语义；带真实问题验证评估与专家认证修正回流闭环，Docker Compose 快速起步。 / D6 语义层/指标治理（GenBI）｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux、CUDA/ROCm、容器化、Kubernetes（✅实测（CI 工作流） + ✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：CUDA/ROCm 加速环境（📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 $BASE_IMG:$BASE_IMG_TAG）；镜像含 CUDA 运行时；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：This runs Auto Ontology with Docker Compose against Wide World Importers, ｜ uv（https://docs.astral.sh/uv/）, and an NVIDIA API key (nvapi-...) from；需配置 API Key/环境变量；README 佐证：This runs Auto Ontology with Docker Compose against Wide World Importers, ｜ uv（https://docs.astral.sh/uv/）, and an NVIDIA API key (nvapi-...) from（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile） + 📘文档）

#### 9. WrenAI

- **仓库**：https://github.com/Canner/WrenAI ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 18.4k（较 11-20 +59）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：D6 D7 ｜ **归属**：D · 知识库产品
- **项目详情**：GenBI (Generative BI) for AI agents, an open-source, governed text-to-SQL through an open context layer that turns natural-language questions into trusted dashboards, charts, and SQL across 20+ data sources, such as BigQuery, Snowflake, PostgreSQL, ClickHouse, Amazon Redshift, Databricks and more.
- **核心能力特点**：能力拆解：D6/D7 语义层｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.11–3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Windows、命令行工具、CUDA/ROCm、浏览器/Web（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`boto3`、`cryptography`、`duckdb`、`loguru`、`lxml`、`opendal`、`pandas`、`pyarrow`、LanceDB（✅实测（PyPI requires_dist） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：pip install wrenai ｜ Add connector extras as you need them, for example pip install "wrenai[postgres,memory]".；PyPI 官方包 wrenai 0.18.0（pip/uv 安装）；README 佐证：pip install wrenai ｜ Add connector extras as you need them, for example pip install "wrenai[postgres,memory]".（✅README + ✅实测（PyPI））

#### 10. OpenMetadata

- **仓库**：https://github.com/open-metadata/OpenMetadata ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 16.1k
- **最近更新**：2026-12-17（2 天前，活跃）
- **状态**：活跃
- **能力点**：D4 D6 ｜ **归属**：D · 知识库产品
- **项目详情**：The Open Context Layer for Data and AI , OpenMetadata is the open platform for building trusted data context and business semantics for humans, AI assistants, and agents.
- **核心能力特点**：能力拆解：D6 语义层/指标治理（GenBI）：数据目录与语义层平台：把技术元数据、血缘、质量信号、指标、术语与策略汇成统一知识图谱，为人和智能体提供可信数据上下文。 / D4 知识图谱增强｜吸收路径：🔖选型参考
- **开发环境**：Maven / Gradle（JDK） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：服务端、MCP 服务端（✅实测（GitHub topics））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

#### 11. semantica

- **仓库**：https://github.com/semantica-agi/semantica ｜ **许可**：MIT ｜ **星标**：⭐ 15.0k
- **最近更新**：2026-12-10（9 天前，活跃）
- **状态**：活跃
- **能力点**：D4 D6 ｜ **归属**：D · 知识库产品
- **项目详情**：Graph-Native Semantic Layer for Trustworthy Enterprise AI
- **核心能力特点**：能力拆解：D4 知识图谱增强：图原生企业语义层：摄取企业数据构建 Context Graph/知识图谱，图构建、推理与决策溯源全程确定性、不依赖 LLM，冲突事实标记与去重合并，支持 RDF/LPG 与 W3C 标准、多后端可换，面向金融/医疗等强合规场景提供可审计上下文。 / D6 语义层/指标治理（GenBI）｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.11–3.13（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Windows（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：Elasticsearch、Kafka（📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 explorer、explorer_node_modules、falkordb、falkordb_data、frontend）；README 佐证：*Developer-first, knowledge infrastructure for AI, alternative to expensive enterprise platforms.* ｜ pip install semantica；README 佐证：*Developer-first, knowledge infrastructure for AI, alternative to expensive enterprise platforms.* ｜ pip install semantica（✅README + ✅实测（仓库 compose 文件））

#### 12. dbt

- **仓库**：https://github.com/dbt-labs/dbt ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 14.3k
- **最近更新**：2026-12-17（2 天前，活跃）
- **状态**：活跃
- **能力点**：D6 F2 ｜ **归属**：D · 知识库产品
- **项目详情**：dbt enables data analysts and engineers to transform their data using the same practices that software engineers use to build applications.
- **核心能力特点**：能力拆解：D6 语义层/指标治理（GenBI）：数据变换框架：分析人员只写 select 语句描述模型，由框架编译成数仓中的表与视图，并负责模型依赖管理和数据测试。 / F2 工作流自动化引擎｜吸收路径：🔖选型参考
- **开发环境**：cargo（Rust 工具链） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

#### 13. datahub

- **仓库**：https://github.com/datahub-project/datahub ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 13.1k
- **最近更新**：2026-12-17（2 天前，活跃）
- **状态**：活跃
- **能力点**：B1 D4 D6 ｜ **归属**：D · 知识库产品
- **项目详情**：The Context Platform for your Data and AI Stack
- **核心能力特点**：能力拆解：D6 语义层/指标治理（GenBI）：数据上下文平台：汇聚多源元数据、血缘与使用情况形成上下文图谱，经人工审校后通过协议接口与开发包提供给智能体使用。 / D4 知识图谱增强 / B1 MCP 服务端开发｜吸收路径：🔖选型参考
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

#### 14. Yearning

- **仓库**：https://github.com/cookieY/Yearning ｜ **许可**：AGPL-3.0 ｜ **星标**：⭐ 9.0k
- **最近更新**：2026-12-03（16 天前，活跃）
- **状态**：活跃
- **能力点**：A4 D7 ｜ **归属**：D · 知识库产品
- **项目详情**：🤖 AI Agentic SQL Review & Database Change Governance Platform for MySQL, PostgreSQL, TiDB, OceanBase & PolarDB
- **核心能力特点**：能力拆解：D7 Text-to-SQL：数据库变更治理平台：把语句审核、多级审批、在线改表与回滚、只读查询脱敏收进一套工单流程，并带性能诊断助手。 / A4 权限与审批门控｜吸收路径：🅱
- **开发环境**：go modules ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux、Windows、容器化、Kubernetes（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：PostgreSQL（📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 gcr.io/distroless/static-debian12:nonroot@sha256:afa5c872c891853ca7fcf1f12c3edb23f7eeef36189728842dd51042ff57f7ab、golang:1.25.0@sha256:5502b0e56fca23feba76dbc5387ba59c593c02ccc2f0f7355871ea9a0852cebe）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：AI-Powered Database Change Governance & SQL Review Platform** ｜ A Docker Compose (Recommended)（#a-docker-compose-recommended）；README 佐证：AI-Powered Database Change Governance & SQL Review Platform** ｜ A Docker Compose (Recommended)（#a-docker-compose-recommended）（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

#### 15. JimuReport

- **仓库**：https://github.com/jeecgboot/JimuReport ｜ **许可**：GPL-3.0 ｜ **星标**：⭐ 8.6k（较 11-20 +10）
- **最近更新**：2026-11-11（38 天前）
- **状态**：活跃
- **能力点**：D6 ｜ **归属**：D · 知识库产品
- **项目详情**：积木报表：免费开源的报表与 BI 工具，可视化报表设计、数据大屏、仪表盘、打印设计、数据填报一站搞定；AI 一句话生成报表和大屏，Chat2BI 智能问数，类 Excel 在线设计，兼容国产信创数据源，是帆软、润乾报表的免费替代。
- **核心能力特点**：能力拆解：D6 国产报表｜吸收路径：🅱🇨🇳
- **开发环境**：Maven / Gradle（JDK） ｜ **版本要求**：JDK ≥8、Python ≥3.12（✅实测（README 安装说明）；✅实测（README 安装说明））
- **运行环境 · 系统平台**：Windows、macOS、Linux（📘文档）
- **运行环境 · 依赖项**：`org.projectlombok:lombok`、`org.springframework.boot:spring-boot-starter-test`、`org.jeecgframework.jimureport:jimureport-spring-boot4-starter`、`org.jeecgframework.jimureport:jimureport-nosql-starter3`、`org.jeecgframework.jimureport:jimureport-echarts-starter`、`org.jeecgframework.jimureport:jimubi-spring-boot4-starter`、`org.jeecgframework.jimureport:jimuchatbi-spring-boot4-starter`、`org.jeecgframework.boot3:minidao-spring-boot-starter-jsqlparser-4.9`、`com.github.jsqlparser:jsqlparser`、`org.springframework.boot:spring-boot-starter-webmvc`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 jimureport、jimureport-mysql、jimureport-network）；README 佐证：API Key（必填，留空则 AI 功能不可用） ｜ 国内镜像加速，一次装齐 Node.js、Python 3.12+、Git、Claude Code、JimuReport Skills，并接入 DeepSeek v4 模型后端（按 token 计费，需自备 API Key（https://platform.deepseek.com/api_keys）），跑完即可使用。；官方容器镜像：jimureport、jimureport-mysql；需配置 API Key/环境变量；README 佐证：API Key（必填，留空则 AI 功能不可用） ｜ 国内镜像加速，一次装齐 Node.js、Python 3.12+、Git、Claude Code、JimuReport Skills，并接入 DeepSeek v4 模型后端（按 token 计费，需自备 API Key（https://platform.deepseek.com/api_keys）），跑完即可使用。（✅README + ✅实测（compose / 安装文档中的镜像引用） + ✅实测（仓库 compose 文件） + 📘文档）

#### 16. lightdash

- **仓库**：https://github.com/lightdash/lightdash ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 6.3k
- **最近更新**：2026-12-13（6 天前，活跃）
- **状态**：活跃
- **能力点**：D6 D7 ｜ **归属**：D · 知识库产品
- **项目详情**：Agentic BI. Analytics at the speed of code ⚡️
- **核心能力特点**：能力拆解：D6 语义层/指标治理（GenBI）：面向数据团队的智能分析平台：把指标、连接、权限与业务逻辑收进一层语义定义，仪表盘、代理问答与数据应用共用同一口径。 / D7 Text-to-SQL｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、macOS、可自托管、容器化、Kubernetes（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker Compose 编排（含 ）；README 佐证：Self-host the core BI platform, contribute improvements, and run Lightdash in your own infrastructure. Enterprise deployments can add commercial features and support. ｜ Run Lightdash on your own infrastructure with Docker or Kubernetes.；README 佐证：Self-host the core BI platform, contribute improvements, and run Lightdash in your own infrastructure. Enterprise deployments can add commercial features and support. ｜ Run Lightdash on your own infrastructure with Docker or Kubernetes.（✅README + ✅实测（仓库 compose 文件））

#### 17. sqlchat

- **仓库**：https://github.com/sqlchat/sqlchat ｜ **许可**：MIT ｜ **星标**：⭐ 5.9k
- **最近更新**：2026-10-21（59 天前）
- **状态**：活跃
- **能力点**：D7 ｜ **归属**：D · 知识库产品
- **项目详情**：Chat-based SQL Client and Editor for the next decade
- **核心能力特点**：能力拆解：D7 轻量SQL客户端｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：Node.js 18（✅实测（GitHub Actions 工作流版本矩阵））
- **运行环境 · 系统平台**：Linux、命令行工具、服务端、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`@emotion/react@^11.10.6`、`@emotion/styled@^11.10.6`、`@headlessui/react@^1.7.14`、`@heroicons/react@^2.0.17`、`@mui/material@^5.11.14`、`@mui/styled-engine-sc@^5.11.11`、`@next-auth/prisma-adapter@^1.0.6`、`@prisma/client@4.13.0`、`@radix-ui/react-checkbox@^1.0.3`、`@radix-ui/react-dropdown-menu@^2.0.4`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 node:18-alpine）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：<a href="https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fsqlchat%2Fsqlchat&env=OPENAI_API_KEY"> ｜ OPENAI_API_KEY；需配置 API Key/环境变量；README 佐证：<a href="https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fsqlchat%2Fsqlchat&env=OPENAI_API_KEY"> ｜ OPENAI_API_KEY（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile） + 📘文档）

#### 18. supersonic

- **仓库**：https://github.com/tencentmusic/supersonic ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 5.2k（较 11-20 +6）
- **最近更新**：2026-11-06（43 天前）
- **状态**：活跃
- **能力点**：D6 ｜ **归属**：D · 知识库产品
- **项目详情**：SuperSonic is the next-generation AI+BI platform that unifies Chat BI (powered by LLM) and Headless BI (powered by semantic layer) paradigms.
- **核心能力特点**：能力拆解：D6 ChatBI｜吸收路径：🅱🇨🇳
- **开发环境**：Maven / Gradle（JDK） ｜ **版本要求**：JDK ≥21（✅实测（GitHub Actions java-version 矩阵））
- **运行环境 · 系统平台**：macOS、Linux、Windows、容器化（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`pysqlite3`、`PyJWT`、`PyYAML`、`sqlparse`、`nltk`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 supersonic_network、supersonic_postgres、supersonic_standalone）；README 佐证：Built-in rule-based semantic parser to improve efficiency in certain scenarios (e.g. demonstration, integration testing) ｜ **Semantic Parser:** understands user queries and generates semantic query statement. It consists of a combination of rule-based and LLM-based parsers, each of which deals with specific scenarios.；官方容器镜像：pgvector/pgvector:pg17、supersonicbi/supersonic:${SUPERSONIC_VERSION:-latest}；README 佐证：Built-in rule-based semantic parser to improve efficiency in certain scenarios (e.g. demonstration, integration testing) ｜ **Semantic Parser:** understands user queries and generates semantic query statement. It consists of a combination of rule-based and LLM-based parsers, each of which deals with specific scenarios.（✅README + ✅实测（compose / 安装文档中的镜像引用） + ✅实测（仓库 compose 文件））

#### 19. flint-chart

- **仓库**：https://github.com/microsoft/flint-chart ｜ **许可**：MIT ｜ **星标**：⭐ 4.6k
- **最近更新**：2026-12-13（6 天前，活跃）
- **状态**：活跃
- **能力点**：A9 D6 ｜ **归属**：D · 知识库产品
- **项目详情**：🪄 Flint is a visualization language that lets AI agents reliably create expressive, good-looking charts from simple, human-editable chart specs.
- **核心能力特点**：能力拆解：D6 语义层/指标治理（GenBI）：图表规格语言：代理只写简短声明式规格，编译器负责版式、主题与交互，覆盖五十余种图型与多个渲染后端，另带工具服务。 / A9 结构化输出与护栏｜吸收路径：🅰
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux、服务端、MCP 服务端（✅实测（CI 矩阵） + ✅实测（GitHub topics））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：npm install flint-chart；README 佐证：npm install flint-chart（✅README）

#### 20. sql-translator

- **仓库**：https://github.com/whoiskatrin/sql-translator ｜ **许可**：MIT ｜ **星标**：⭐ 4.3k
- **最近更新**：2025-07-06（531 天前，停更风险）
- **状态**：停更531天
- **能力点**：D7 ｜ **归属**：D · 知识库产品
- **项目详情**：SQL Translator is a tool for converting natural language queries into SQL code using artificial intelligence. This project is 100% free and open source.
- **核心能力特点**：能力拆解：D7 Text-to-SQL：双向转换网页工具：自然语言与数据库查询语句互译，附结构感知、语法高亮与历史记录，可本地或容器部署。（⚠️ 2025-07 后停更）｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux、容器化（✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`@fortawesome/fontawesome-svg-core@^6.3.0`、`@fortawesome/free-solid-svg-icons@^6.3.0`、`@fortawesome/react-fontawesome@^0.2.0`、`@headlessui/react@^1.7.7`、`@headlessui/tailwindcss@^0.1.2`、`@heroicons/react@^2.0.13`、`@tailwindcss/forms@^0.5.3`、`@tremor/react@^3.6.5`、`@vercel/analytics@^0.1.11`、`ajv@^8.12.0`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 sql-translator）；README 佐证：npm install ｜ 4. Input your OPENAI API key in the .env file, you can get your API key here（https://beta.openai.com/account/api-keys）:；需配置 API Key/环境变量；README 佐证：4. Input your OPENAI API key in the .env file, you can get your API key here（https://beta.openai.com/account/api-keys）: ｜ OPENAI_API_KEY=$YOUR_API_KEY（✅README + ✅实测（仓库 compose 文件） + 📘文档）

#### 21. chartbrew

- **仓库**：https://github.com/chartbrew/chartbrew ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 4.1k
- **最近更新**：2026-12-07（12 天前，活跃）
- **状态**：活跃
- **能力点**：D6 D7 ｜ **归属**：D · 知识库产品
- **项目详情**：Open-source reporting platform to build and share live dashboards from APIs, SQL and NoSQL databases, with powerful AI assistant, scheduling, and embeddable charts 📈📊
- **核心能力特点**：能力拆解：D6 语义层/指标治理（GenBI）：开源报表平台：直连数据库与接口建实时看板，带图表构建器、查询编辑器、团队协作与嵌入分享。 / D7 Text-to-SQL｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 node:22.23.4-slim）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：Node.js 22.23.4 (the version used in .nvmrc, CI, and Docker) ｜ The nvm commands select the version in .nvmrc. If you do not use nvm, install Node.js 22.23.4 before you run npm run setup.；README 佐证：Node.js 22.23.4 (the version used in .nvmrc, CI, and Docker) ｜ The nvm commands select the version in .nvmrc. If you do not use nvm, install Node.js 22.23.4 before you run npm run setup.（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

#### 22. sqlcoder

- **仓库**：https://github.com/defog-ai/sqlcoder ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 4.0k
- **最近更新**：2024-05-23（940 天前，停更风险）
- **状态**：停更940天
- **能力点**：D7 ｜ **归属**：D · 知识库产品
- **项目详情**：SoTA LLM for converting natural language questions to SQL queries
- **核心能力特点**：能力拆解：D7 Text-to-SQL：自然语言转 SQL 的专用模型（SoTA 行列级准确率）（⚠️ 2024-05 后停更）｜吸收路径：🅱
- **开发环境**：Jupyter / Python 内核 ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux、Windows、macOS、CUDA/ROCm（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`psycopg2-binary>=2.9.5`、`fastapi`、`uvicorn`、`defog`、`pandas`、`sqlparse`、`argparse`、`huggingface-hub`、`torch`、`transformers`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：If running on a device with an NVIDIA GPU with more than 16GB VRAM (best performance) ｜ pip install "sqlcoder[transformers]"；README 佐证：If running on a device with an NVIDIA GPU with more than 16GB VRAM (best performance) ｜ pip install "sqlcoder[transformers]"（✅README）

#### 23. Agentar-Scale-SQL

- **仓库**：https://github.com/antgroup/Agentar-Scale-SQL ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 480
- **最近更新**：2026-11-24（25 天前，活跃）
- **状态**：活跃
- **能力点**：D7 ｜ **归属**：D · 知识库产品
- **项目详情**：Agentar-Scale-SQL is a novel framework that leverages scalable computation to significantly improve Text-to-SQL performance.
- **核心能力特点**：能力拆解：D7 Text-to-SQL：蚂蚁的可扩展计算 Text-to-SQL 框架（规模化的精度与效率取舍）｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python ≥3.9（参考下限）；依赖约束 python=3.10、torch==2.5.1、torchvision==0.20.1（✅README（依赖版本约束））
- **运行环境 · 系统平台**：Linux、CUDA/ROCm（📘文档）
- **运行环境 · 依赖项**：`chromadb`、`func_timeout`、`langchain`、`langchain_core`、`langchain_openai`、`langfuse`、`langgraph`、`pandas`、`pydantic`、`python-dotenv`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：├── .env                          # Environment variable ｜ ├── .env.example                  # Environment variable template；README 佐证：├── .env                          # Environment variable ｜ ├── .env.example                  # Environment variable template（✅README）

#### 24. lumen

- **仓库**：https://github.com/holoviz/lumen ｜ **许可**：BSD-3-Clause ｜ **星标**：⭐ 373
- **最近更新**：2026-11-28（21 天前，活跃）
- **状态**：活跃
- **能力点**：D7 F7 ｜ **归属**：D · 知识库产品
- **项目详情**：Illuminate your data. Agent framework turning natural language into SQL, charts, dashboards and reports.
- **核心能力特点**：能力拆解：D7 Text-to-SQL：把自然语言变 SQL 的 Agent 框架（还能出图表与看板）/ F7 对话式数据探索｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包），构建后端 hatchling ｜ **版本要求**：>=3.11（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：macOS、Linux、Windows（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`dynamic`、`license`、`authors`、`maintainers`、`classifiers`、`bokeh`、`chardet`、`duckdb`、`lxml`、`griffe`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：Build Status | Linux/MacOS/Windows Build Status（https://github.com/holoviz/lumen/actions/workflows/test.yaml/badge.svg） ｜ conda install -c conda-forge lumen；README 佐证：Build Status | Linux/MacOS/Windows Build Status（https://github.com/holoviz/lumen/actions/workflows/test.yaml/badge.svg） ｜ conda install -c conda-forge lumen（✅README）

#### 25. text2sql-framework

- **仓库**：https://github.com/Text2SqlAgent/text2sql-framework ｜ **许可**：MIT ｜ **星标**：⭐ 164
- **最近更新**：2026-08-18（123 天前）
- **状态**：活跃
- **能力点**：D7 ｜ **归属**：D · 知识库产品
- **项目详情**：Agentic text-to-SQL SDK: hand the LLM one execute_sql tool and let it explore the schema, test queries, and self-correct — no RAG, no semantic layer. 20/20 on an 80-table Spider run. Built-in tracing
- **核心能力特点**：能力拆解：D7 Text-to-SQL：Agentic Text-to-SQL SDK（只给模型一个 execute_sql 工具，让它自己探索 schema）｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包），构建后端 hatchling ｜ **版本要求**：>=3.10（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：`authors`、`keywords`、`classifiers`、`sqlalchemy`、`click`、`rich`、`pydantic`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：pip install "text2sql-framework[anthropic]"   # or: "text2sql-framework[openai]" ｜ export ANTHROPIC_API_KEY=sk-ant-...    # or: export OPENAI_API_KEY=sk-... (uses openai:gpt-4o)；需配置 API Key/环境变量；README 佐证：pip install "text2sql-framework[anthropic]"   # or: "text2sql-framework[openai]" ｜ export ANTHROPIC_API_KEY=sk-ant-...    # or: export OPENAI_API_KEY=sk-... (uses openai:gpt-4o)（✅README + 📘文档）

#### 26. ReFoRCE

- **仓库**：https://github.com/Snowflake-Labs/ReFoRCE ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 143
- **最近更新**：2025-08-01（505 天前，停更风险）
- **状态**：停更505天
- **能力点**：D7 ｜ **归属**：D · 知识库产品
- **项目详情**：A Text-to-SQL Agent with Self-Refinement, Format Restriction, and Column Exploration
- **核心能力特点**：能力拆解：D7 Text-to-SQL：带自精炼与列探索的 Text-to-SQL Agent（⚠️ 2025-08 后停更）｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python ≥3.9（参考下限）；依赖约束 python=3.10（✅README（依赖版本约束））
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：`duckdb`、`func_timeout`、`gdown`、`google-cloud-bigquery`、`matplotlib`、`numpy`、`openai`、`pandas`、`snowflake`、`spacy`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：conda create -n reforce python=3.10 -y ｜ conda activate reforce；README 佐证：conda create -n reforce python=3.10 -y ｜ conda activate reforce（✅README）

<a id="grp-k1b"></a>
### 知识库产品与企业级平台（45 项）

> 对应《能力索引》**能力编号 D8 知识库平台、D5 引用溯源与防幻觉**。两类本体合并在此：① 自带摄取、检索、引用、权限的**开箱即用知识库**（对应《本地RAG知识库系统跟踪》§A）；② 多租户、权限、工作流、多渠道接入的**企业级平台**（FastGPT / MaxKB / bisheng，§B）。**与 F 方向「应用形态」的边界**：本体是平台归此处，纯门户/聊天前端归 F。

#### 1. RAGFlow

- **仓库**：https://github.com/infiniflow/ragflow ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 94.7k（较 11-20 +320）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：专项来源 RAG
- **能力点**：D1 D2 D3 D5 ｜ **归属**：D · 知识库产品
- **项目详情**：Docker 自托管，内置 DeepDoc 深度文档解析（版式/表格/版面）、模板化 chunk、混合检索+重排、GraphRAG 与 Agent、引用高亮溯源、REST API
- **核心能力特点**：中文脏文档治得最好的一体化方案；"解析即护城河"；Elasticsearch/Infinity 可选后端；离线部署成熟；能力拆解：D1/D2/D3/D5｜吸收路径：🅱🇨🇳
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.13,<3.14（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、Windows、macOS、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`cloud.google.com/go`、`cloud.google.com/go/bigquery`、`cloud.google.com/go/storage`、`github.com/AkmalOt/gomsg`、`github.com/Azure/azure-sdk-for-go/sdk/azcore`、`github.com/Azure/azure-sdk-for-go/sdk/storage/azblob`、`github.com/DATA-DOG/go-sqlmock`、`github.com/JohannesKaufmann/html-to-markdown`、`github.com/LuxorLabs/tenki-sdk-go/sandbox`、`github.com/PuerkitoBio/goquery`、`cloud.google.com/go`、`cloud.google.com/go/bigquery`（✅实测（go.mod require） + ✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 clickhouse、clickhouse_data、es01、esdata01、infinity）；README 佐证：Docker ≥ 24.0.0, Docker Compose ≥ v2.26.1. ｜ If you have not installed Docker on your local machine (Windows, macOS, or Linux), see Install Docker Engine（https://docs.docker.com/engine/install/）.；Go module v1.0.0（go install）；支持离线/内网部署；需配置 API Key/环境变量；README 佐证：Docker ≥ 24.0.0, Docker Compose ≥ v2.26.1. ｜ If you have not installed Docker on your local machine (Windows, macOS, or Linux), see Install Docker Engine（https://docs.docker.com/engine/install/）.（✅README + ✅实测（Go proxy） + ✅实测（仓库 compose 文件） + 📘文档）

#### 2. AnythingLLM

- **仓库**：https://github.com/Mintplex-Labs/anything-llm ｜ **许可**：MIT ｜ **星标**：⭐ 68.6k（较 11-20 +203）
- **最近更新**：2026-11-24（25 天前，活跃）
- **状态**：专项来源 RAG
- **能力点**：D8 ｜ **归属**：D · 知识库产品
- **项目详情**：桌面（Win/Mac/Linux）+ Docker；工作区（workspace）隔离知识、内置向量库 LanceDB 与本地模型（Ollama 等）、Agent/工具、多用户与 embed
- **核心能力特点**：MIT + 自带桌面端 = 私有化最省事；无需外部中间件，适合小团队与个人；解析能力需外接文档大模型补强；能力拆解：D8 桌面一体｜吸收路径：🅱
- **开发环境**：Node.js + npm/pnpm（npm 包 anything-llm） ｜ **版本要求**：Node.js >=18（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：Linux、可自托管、Windows、Android、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`concurrently`、`jest`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 anything-llm）；README 佐证：👉 AnythingLLM for desktop (Mac, Windows, & Linux)! <a href="https://anythingllm.com/download" target="_blank"> Download Now</a> ｜ 📱 AnythingLLM Mobile (Android) is open source! <a href="https://github.com/Mintplex-Labs/anythingllm-mobile" target="_blank">View the repo</a>；README 佐证：👉 AnythingLLM for desktop (Mac, Windows, & Linux)! <a href="https://anythingllm.com/download" target="_blank"> Download Now</a> ｜ 📱 AnythingLLM Mobile (Android) is open source! <a href="https://github.com/Mintplex-Labs/anythingllm-mobile" target="_blank">View the repo</a>（✅README + ✅实测（仓库 compose 文件））

#### 3. pathwaycom/serviette

- **仓库**：https://github.com/pathwaycom/serviette ｜ **许可**：MIT ｜ **星标**：⭐ 58.7k
- **最近更新**：2026-11-10（39 天前）
- **状态**：专项来源 RAG
- **能力点**：D8 ｜ **归属**：D · 知识库产品
- **项目详情**：无代码 RAG 服务器：文档持续索引，答案与文档保持同步，支持任意模型与本地部署
- **核心能力特点**：增量索引引擎成熟（Pathway 内核），适合"文档常变"的部门知识库；能力拆解：D8 无代码 RAG 服务器：文档持续索引｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.10（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、可自托管、容器化、CUDA/ROCm（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`license`、`authors`、`keywords`、`classifiers`、`duckdb`、`fastapi`、`google-api-core`、`google-cloud-pubsub`、`httpx`、`numba`、`openai`、`pathway`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 build、indexer、qdrant、server、volumes）；README 佐证：pip install serviette ｜ export OPENAI_API_KEY=sk-...；PyPI 官方包 serviette 0.1.8（pip/uv 安装）；需配置 API Key/环境变量；README 佐证：pip install serviette ｜ export OPENAI_API_KEY=sk-...（✅README + ✅实测（PyPI） + ✅实测（仓库 compose 文件） + 📘文档）

#### 4. zylon-ai/private-gpt

- **仓库**：https://github.com/zylon-ai/private-gpt ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 57.7k
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：专项来源 RAG
- **能力点**：D8 ｜ **归属**：D · 知识库产品
- **项目详情**：私域 API 层：本地模型上的 RAG、技能与工具编排，兼容 OpenAI 接口
- **核心能力特点**："只做后端 API"哲学，接入自有前端最快；Apache 许可干净；能力拆解：D8 私域 API 层：本地模型上的 RAG、技能与工具编排｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包），构建后端 hatchling ｜ **版本要求**：>=3.11,<3.12（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：macOS、Linux、可私有化、Windows、Kubernetes（✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`authors`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 ghcr.io/astral-sh/uv:0.11.25@sha256:1e3808aa9023d0980e7c15b1fa7c1ac16ff35925780cf5c459858b2d693f01a9）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：Production-tested: PrivateGPT powers Zylon（#privategpt-vs-zylon）, the on-premise AI platform providing Private AI to enterprises across the globe. ｜ brew install private-gpt；README 佐证：Production-tested: PrivateGPT powers Zylon（#privategpt-vs-zylon）, the on-premise AI platform providing Private AI to enterprises across the globe. ｜ brew install private-gpt（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

#### 5. logseq

- **仓库**：https://github.com/logseq/logseq ｜ **许可**：AGPL-3.0 ｜ **星标**：⭐ 45.9k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：D8 F11 ｜ **归属**：D · 知识库产品
- **项目详情**：A privacy-first, open-source platform for knowledge management and collaboration. Download link: http://github.com/logseq/logseq/releases. roadmap: https://logseq.io/p/NX4mc_ggEV
- **核心能力特点**：能力拆解：D8 知识库平台：本地优先的知识管理平台：以大纲、双向链接与 PDF 标注组织笔记，支持插件扩展与多人协作，新版改用数据库图谱存储。 / F11 企业知识搜索｜吸收路径：🔖选型参考
- **开发环境**：（仓库无语言元数据，以官方仓库声明为准） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

#### 6. outline

- **仓库**：https://github.com/outline/outline ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 41.5k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：D8 F11 ｜ **归属**：D · 知识库产品
- **项目详情**：The fastest knowledge base for growing teams. Beautiful, realtime collaborative, feature packed, and markdown compatible.
- **核心能力特点**：能力拆解：D8 知识库平台：团队知识库与文档协作：以 React 与 Node.js 构建，支持实时协同编辑与自托管部署，界面文案由社区翻译成多语言。 / F11 企业知识搜索｜吸收路径：🔖选型参考
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：容器化(Docker)（✅实测（GitHub topics））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

#### 7. langextract

- **仓库**：https://github.com/google/langextract ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 39.7k
- **最近更新**：2026-12-11（8 天前，活跃）
- **状态**：活跃
- **能力点**：A9 D5 ｜ **归属**：D · 知识库产品
- **项目详情**：A Python library for extracting structured information from unstructured text using LLMs with precise source grounding and interactive visualization.
- **核心能力特点**：能力拆解：D5 引用溯源/防幻觉：LLM 结构化信息抽取库：few-shot 示例定义任务与 schema，抽取结果逐字定位回源文本并生成可交互高亮的 HTML 审阅页，长文档用分块+并行+多遍提升召回，支持 Gemini/OpenAI 与 Ollama 本地模型，免微调适配任意领域。 / A9 结构化输出与护栏｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.10–3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Windows、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 python:3.10-slim）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：API Key Setup for Cloud Models（#api-key-setup-for-cloud-models） ｜ **Note:** Using cloud-hosted models like Gemini requires an API key. See the API Key Setup（#api-key-setup-for-cloud-models） section for instructions on how to get and configure your key.；需配置 API Key/环境变量；README 佐证：API Key Setup for Cloud Models（#api-key-setup-for-cloud-models） ｜ **Note:** Using cloud-hosted models like Gemini requires an API key. See the API Key Setup（#api-key-setup-for-cloud-models） section for instructions on how to get and configure your key.（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile） + 📘文档）

#### 8. The-Vibe-Company/quivr

- **仓库**：https://github.com/The-Vibe-Company/quivr ｜ **许可**：MIT ｜ **星标**：⭐ 39.7k
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：专项来源 RAG
- **能力点**：D8 ｜ **归属**：D · 知识库产品
- **项目详情**：已从"个人 RAG"转向：持续内容流 → 检索 + 监控引擎
- **核心能力特点**：产品定位大幅变化；若目标是本地个人文档问答，历史版本更接近，需重新评估；能力拆解：D8 已从"个人 RAG"转向：持续内容流 → 检索 + 监控引擎｜吸收路径：🅱
- **开发环境**：go modules ｜ **版本要求**：Go ≥1.27.4（✅实测（仓库 go.mod））
- **运行环境 · 系统平台**：Linux、容器化(Docker)、macOS、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`github.com/aws/aws-sdk-go-v2`、`github.com/aws/aws-sdk-go-v2/credentials`、`github.com/aws/aws-sdk-go-v2/service/s3`、`github.com/aws/smithy-go`、`github.com/jackc/pgx/v5`、`github.com/modelcontextprotocol/go-sdk`、`github.com/oapi-codegen/runtime`、`github.com/santhosh-tekuri/jsonschema/v6`、`github.com/stretchr/testify`、`github.com/weaviate/weaviate`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 data、inference、postgres、seaweed、seaweed-data）；README 佐证：Self-hosted processes accept credentials from dedicated environment variables or mounted ｜ You need Linux on x86_64 or a Mac with Apple Silicon, Docker with Compose v2, the Go；README 佐证：Self-hosted processes accept credentials from dedicated environment variables or mounted ｜ You need Linux on x86_64 or a Mac with Apple Silicon, Docker with Compose v2, the Go（✅README + ✅实测（仓库 compose 文件））

#### 9. chatchat-space/Langchain-Chatchat

- **仓库**：https://github.com/chatchat-space/Langchain-Chatchat ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 38.7k
- **最近更新**：2025-11-10（404 天前，停更风险）
- **状态**：停更404天 ｜ 专项来源 RAG
- **能力点**：D8 ｜ **归属**：D · 知识库产品
- **项目详情**：早期中文离线知识库问答标杆（原 langchain-chatglm）：本地 KB、多模型多向量库、WebUI、垂底微调
- **核心能力特点**：中文私有化"全套离线"教程价值高、可全离线；活跃度明显下降，新项目更推荐 RAGFlow/FastGPT；能力拆解：D8 早期中文离线知识库问答标杆（原 langchain-chatglm）：本地｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.8–3.11（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Windows、macOS、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`PyMuPDF`、`SQLAlchemy`、`faiss-cpu`、`fastapi`、`httpx`、`jieba`、`langchain`、`langchain-community`、CUDA/ROCm 加速环境（✅实测（PyPI requires_dist） + 📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 python:3.11）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：🌐 AutoDL 镜像（https://www.codewithgpu.com/i/chatchat-space/Langchain-Chatchat/Langchain-Chatchat） 中 0.3.0 ｜ 💡 软件方面，本项目已支持在 Python 3.8-3.11 环境中进行使用，并已在 Windows、macOS、Linux 操作系统中进行测试。；PyPI 官方包 langchain-chatchat 0.3.1.3（pip/uv 安装）；浏览器端使用；README 佐证：🌐 AutoDL 镜像（https://www.codewithgpu.com/i/chatchat-space/Langchain-Chatchat/Langchain-Chatchat） 中 0.3.0 ｜ 💡 软件方面，本项目已支持在 Python 3.8-3.11 环境中进行使用，并已在 Windows、macOS、Linux 操作系统中进行测试。（✅README + ✅实测（Dockerfile） + ✅实测（PyPI） + ✅实测（仓库 Dockerfile） + 📘文档）

#### 10. Tencent/WeKnora

- **仓库**：https://github.com/Tencent/WeKnora ｜ **许可**：附条件许可 ｜ **星标**：⭐ 38.2k
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：专项来源 RAG
- **能力点**：D1 D8 ｜ **归属**：D · 知识库产品
- **项目详情**：（亦见 §A）知识平台 + 推理/问答 API + 权限
- **核心能力特点**：企业侧把它当"知识库中台"用；能力拆解：D1/D8 微信开源：原始文档 → 可检索/可推理知识系统｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.10–3.13（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、容器化、Kubernetes（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`beautifulsoup4>`、`charset-normalizer>`、`ebooklib>`、`grpcio>`、`grpcio-health-checking>`、`grpcio-tools>`、`lxml>`、`markdownify>`、`markitdown[docx,pdf,xls,xlsx,pptx]>`、`numpy>`、`onnxruntime>`、`opencv-python-headless>`（✅实测（仓库 pyproject.toml））
- **运行环境 · 部署要求**：Docker Compose 编排（含 app、data-files、dex、docreader、docreader-tmp）；README 佐证：<b>WeChat Dialog Open Platform</b><br/> ｜ Manage knowledge bases online and connect Q&A to Official Accounts, Mini Programs and other WeChat scenarios.<br/><br/>；README 佐证：<b>WeChat Dialog Open Platform</b><br/> ｜ Manage knowledge bases online and connect Q&A to Official Accounts, Mini Programs and other WeChat scenarios.<br/><br/>（✅README + ✅实测（仓库 compose 文件））

#### 11. karakeep

- **仓库**：https://github.com/karakeep-app/karakeep ｜ **许可**：AGPL-3.0 ｜ **星标**：⭐ 31.2k
- **最近更新**：2026-12-06（13 天前，活跃）
- **状态**：活跃
- **能力点**：D8 F11 ｜ **归属**：D · 知识库产品
- **项目详情**：A self-hostable bookmark-everything app (links, notes and images) with AI-based automatic tagging and full text search
- **核心能力特点**：能力拆解：D8 知识库平台：自托管书签收藏平台：保存链接、笔记、图片与文档，自动抓取标题与封面，并提供全文与语义检索、自动打标签。 / F11 企业知识搜索｜吸收路径：🔖选型参考
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：React Native、可自托管（✅实测（GitHub topics））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

#### 12. FastGPT

- **仓库**：https://github.com/labring/FastGPT ｜ **许可**：附条件许可 ｜ **星标**：⭐ 30.1k（较 11-20 +28）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：专项来源 RAG
- **能力点**：D8 ｜ **归属**：D · 知识库产品
- **项目详情**：知识库 + Flow 编排 + 混合检索（向量/全文/重排）、多模型、多渠道（微信/飞书/钉钉）、OneAPI 统一模型入口
- **核心能力特点**：中文运营向场景（客服/内部助手）体验最顺；闭源/多租户分发前必读协议；依赖 MongoDB/PG，运维成本要预算；能力拆解：D8 工作流问答｜吸收路径：🅱🇨🇳
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.11（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：MongoDB（📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 aiproxy、app、codesandbox、data、fastgpt）；README 佐证：docker compose up -d；README 佐证：docker compose up -d（✅README + ✅实测（仓库 compose 文件））

#### 13. Cinnamon/kotaemon

- **仓库**：https://github.com/Cinnamon/kotaemon ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 25.9k
- **最近更新**：2026-07-14（158 天前）
- **状态**：专项来源 RAG
- **能力点**：D3 D8 ｜ **归属**：D · 知识库产品
- **项目详情**：Gradio/Compose UI 端到端 RAG：多格式摄取、页级 chunk 可视化、混合检索+重排、图像/多模态问答、支持 i18n 部署
- **核心能力特点**：研究友好的"白盒 RAG"，参数可看可调；适合内部分析与小项目原型；能力拆解：D3/D8 Gradio/Compose UI 端到端 RAG：多格式摄取、页级 chu｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.10–3.11；依赖约束 python=3.10（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 python:3.11-slim）；镜像含 CUDA 运行时；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：Live Demo #1（https://huggingface.co/spaces/cin-model/kotaemon） | ｜ Live Demo #2（https://huggingface.co/spaces/cin-model/kotaemon-demo） |；README 佐证：Live Demo #1（https://huggingface.co/spaces/cin-model/kotaemon） | ｜ Live Demo #2（https://huggingface.co/spaces/cin-model/kotaemon-demo） |（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

#### 14. MaxKB

- **仓库**：https://github.com/1Panel-dev/MaxKB ｜ **许可**：GPL-3.0 ｜ **星标**：⭐ 23.2k（较 11-20 +41）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：专项来源 RAG
- **能力点**：D8 ｜ **归属**：D · 知识库产品
- **项目详情**：企业级 Agent 平台（源自 jumpserver/1Panel 体系）：知识库问答、工作流、工具、多用户与权限、嵌入式 widget
- **核心能力特点**：与 1Panel/数据库生态一键部署；面向"给业务系统挂个知识库助手"最省事；GPL-3.0 分发约束；能力拆解：D8 企业问答｜吸收路径：🅱🇨🇳
- **开发环境**：pip / uv / conda（Python 包），构建后端 hatchling ｜ **版本要求**：~=3.11.0（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、服务端、MCP 服务端、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`authors`、`regex`、`django`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 node:24-trixie-slim、python:3.11-slim-bookworm）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：<h3 align="center">Open-source platform for building enterprise-grade agents</h3> ｜ **Agentic Workflow**: Equipped with a powerful workflow engine, function library and MCP tool-use, enabling the orchestration of AI processes to meet the needs of complex business scenarios.；README 佐证：<h3 align="center">Open-source platform for building enterprise-grade agents</h3> ｜ **Agentic Workflow**: Equipped with a powerful workflow engine, function library and MCP tool-use, enabling the orchestration of AI processes to meet the needs of complex business scenarios.（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

#### 15. docmost

- **仓库**：https://github.com/docmost/docmost ｜ **许可**：AGPL-3.0 ｜ **星标**：⭐ 22.6k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：D8 F11 ｜ **归属**：D · 知识库产品
- **项目详情**：Docmost is an open-source collaborative wiki and documentation software. It is an open-source alternative to Confluence and Notion.
- **核心能力特点**：能力拆解：D8 知识库平台：协作式 wiki 与文档平台：用空间、分组与权限组织嵌套页面，支持实时协作、评论与页面历史，AI 问答属付费版。 / F11 企业知识搜索｜吸收路径：🔖选型参考
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

#### 16. llm_wiki

- **仓库**：https://github.com/nashsu/llm_wiki ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 22.2k
- **最近更新**：2026-10-21（59 天前）
- **状态**：活跃
- **能力点**：D4 D8 ｜ **归属**：D · 知识库产品
- **项目详情**：LLM Wiki is a cross-platform desktop application that turns your documents into an organized, interlinked knowledge base — automatically. Instead of traditional RAG (retrieve-and-answer from scratch every time), the LLM incrementally builds and maintains a persistent wiki from your sources。
- **核心能力特点**：能力拆解：D8 知识库平台：桌面端自建知识库应用：LLM 增量构建并维护持久 Wiki 而非每次检索作答，两步摄入带来源溯源；四信号知识图谱+Louvain 社区发现挖掘关联与知识缺口，多格式与多模态图片摄入，内置本地 API 与 MCP 服务端供 Agent 混合检索、图谱遍历。 / D4 知识图谱增强｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux、Windows、macOS（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`@base-ui/react@^1.3.0`、`@fontsource-variable/geist@^5.2.8`、`@milkdown/kit@^7.20.0`、`@milkdown/plugin-math@^7.5.9`、`@milkdown/react@^7.20.0`、`@milkdown/theme-nord@^7.20.0`、`@react-sigma/core@^5.0.6`、`@tailwindcss/vite@^4.2.2`、`@tauri-apps/api@^2.11.0`、`@tauri-apps/plugin-autostart@^2.5.1`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：The original is an abstract pattern document designed to be copy-pasted to an LLM agent. We built it into a **full cross-platform desktop application** with: ｜ **Provider-specific configuration** — Tavily and SerpApi use independent API keys; SerpApi supports selectable engines, while SearXNG uses a configured instance URL and search categories；需配置 API Key/环境变量；README 佐证：The original is an abstract pattern document designed to be copy-pasted to an LLM agent. We built it into a **full cross-platform desktop application** with: ｜ **Provider-specific configuration** — Tavily and SerpApi use independent API keys; SerpApi supports selectable engines, while SearXNG uses a configured instance URL and search categories（✅README + 📘文档）

#### 17. localGPT

- **仓库**：https://github.com/PromtEngineer/localGPT ｜ **许可**：MIT ｜ **星标**：⭐ 22.2k
- **最近更新**：2026-08-26（115 天前）
- **状态**：活跃
- **能力点**：D3 D8 ｜ **归属**：D · 知识库产品
- **项目详情**：Chat with your documents on your local device using GPT models. No data leaves your device and 100% private.
- **核心能力特点**：能力拆解：D8 知识库平台：全本地隐私文档问答平台：稠密向量+LanceDB 全文检索经 RRF 融合、交叉编码器重排，每查询在 RAG 与直答间智能路由，含查询分解、上下文增强分块、语义缓存与 Docling 解析 OCR 兜底，CUDA/MPS/CPU 自适应，提供 REST API。 / D3 混合检索+重排｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Windows、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`requests`、`python-dotenv`、`PyMuPDF`、`Pillow`、`transformers`、`torch`、`torchvision`、`torchaudio`、`lancedb`、`sentencepiece`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 backend、frontend、ollama、ollama_data、rag-api）；README 佐证：LocalGPT - Private Document Intelligence Platform ｜ LocalGPT is a **fully private, on-premise Document Intelligence platform**. Ask questions, summarise, and uncover insights from your files with state-of-the-art AI—no data ever leaves your machine.；README 佐证：LocalGPT - Private Document Intelligence Platform ｜ LocalGPT is a **fully private, on-premise Document Intelligence platform**. Ask questions, summarise, and uncover insights from your files with state-of-the-art AI—no data ever leaves your machine.（✅README + ✅实测（仓库 compose 文件））

#### 18. linkwarden

- **仓库**：https://github.com/linkwarden/linkwarden ｜ **许可**：AGPL-3.0 ｜ **星标**：⭐ 20.7k
- **最近更新**：2026-12-17（2 天前，活跃）
- **状态**：活跃
- **能力点**：D8 F11 ｜ **归属**：D · 知识库产品
- **项目详情**：⚡️⚡️⚡️ Self-hosted collaborative bookmark manager to collect, read, annotate, and fully preserve what matters, all in one place.
- **核心能力特点**：能力拆解：D8 知识库平台：自托管协作书签管理器：收藏网页并自动保存截图与 PDF 副本以防止链接失效，支持阅读标注与本地模型自动打标签。 / F11 企业知识搜索｜吸收路径：🔖选型参考
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：React Native、可自托管（✅实测（GitHub topics））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

#### 19. MODSetter/SurfSense

- **仓库**：https://github.com/MODSetter/SurfSense ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 17.0k
- **最近更新**：2026-11-24（25 天前，活跃）
- **状态**：专项来源 RAG
- **能力点**：D3 D5 D8 ｜ **归属**：D · 知识库产品
- **项目详情**：开源 NotebookLM 替代，明确面向 air-gapped 私有 AI：多源文档、混合检索、引用与音频/播客生成、连接器
- **核心能力特点**：机密文档场景设计导向；离线模型链路完整；单机 Docker 可跑；能力拆解：D3/D5/D8 开源 NotebookLM 替代｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：macOS、Linux、Electron 桌面、服务端、MCP 服务端、可自托管、CUDA/ROCm、Windows（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`tabulate`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 frontend、frontend_node_modules、pnpm_store、surfsense、surfsense_data）；README 佐证：Platform | Download | ｜ **Docker** Linux, macOS | curl -fsSL https://raw.githubusercontent.com/MODSetter/SurfSense/main/docker/scripts/install.sh \| bash |；README 佐证：Platform | Download | ｜ **Docker** Linux, macOS | curl -fsSL https://raw.githubusercontent.com/MODSetter/SurfSense/main/docker/scripts/install.sh \| bash |（✅README + ✅实测（仓库 compose 文件））

#### 20. QAnything

- **仓库**：https://github.com/netease-youdao/QAnything ｜ **许可**：AGPL-3.0 ｜ **星标**：⭐ 14.2k（较 11-20 +12）
- **最近更新**：2026-09-23（87 天前）
- **状态**：专项来源 RAG
- **能力点**：D3 ｜ **归属**：D · 知识库产品
- **项目详情**：有道开源"Question and Answer based on Anything"：百页长文档问答、层级检索、中文优化、独立解析与可溯源输出
- **核心能力特点**：中文长文档 QA 效果好；最近提交 2026-09（仓库未标记 archived，但更新节奏与投入已明显放缓），新项目建议优先 RAGFlow/WeKnora；能力拆解：D3 两段召回｜吸收路径：🅱🇨🇳
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Docker ≥20.10.5、Docker Compose ≥2.23.3（✅实测（README 兼容性表「Docker version >= 20.10.5」）；✅实测（README 兼容性表「docker compose version >= 2.23.3」））
- **运行环境 · 系统平台**：Linux、Windows、容器化（✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker Compose 编排（含 elasticsearch、etcd、minio、mysql、qanything_local）；README 佐证：Hardware friendly, defaults to running in a pure CPU environment, and supports multiple platforms such as Windows, Mac, and Linux, with no dependencies other than Docker. ｜ ***2024-01-23***: **Enable rerank by default and fix various issues when starting on Windows.** - See More👉 v1.1.1（https://github.com/netease-youdao/QAnything/releases/tag/v1.1.1）；README 佐证：Hardware friendly, defaults to running in a pure CPU environment, and supports multiple platforms such as Windows, Mac, and Linux, with no dependencies other than Docker. ｜ ***2024-01-23***: **Enable rerank by default and fix various issues when starting on Windows.** - See More👉 v1.1.1（https://github.com/netease-youdao/QAnything/releases/tag/v1.1.1）（✅README + ✅实测（仓库 compose 文件））

#### 21. bisheng

- **仓库**：https://github.com/dataelement/bisheng ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 12.4k（较 11-20 +56）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：专项来源 RAG
- **能力点**：D8 ｜ **归属**：D · 知识库产品
- **项目详情**：企业 Agent 平台，主打文档解析 + 知识库 + 工作流（LLM 应用工厂），含私有化部署与评测
- **核心能力特点**：Apache-2.0 + 强解析的组合在国产方案里少见；金融/制造合规场景常见；组件较多需运维；能力拆解：D8 重文档｜吸收路径：🅱🇨🇳
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.11（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker Compose 编排（含 app-proxy、backend、backend_worker、bisheng-apps、bisheng-build）；README 佐证：!BISHENG 网页端、桌面端与手机端展示（docs/images/readme/bisheng-platform-overview.png） ｜ **API Key 权限边界**：管理员为服务账号签发密钥，配置有效期、接口权限，并授予可访问的应用、知识库等资源。接口权限决定能做什么，资源授权决定能对哪些资源操作；获得密钥不等于拥有整个平台权限。；PyPI 官方包 bisheng 0.10.0（pip/uv 安装）；需配置 API Key/环境变量；README 佐证：!BISHENG 网页端、桌面端与手机端展示（docs/images/readme/bisheng-platform-overview.png） ｜ **API Key 权限边界**：管理员为服务账号签发密钥，配置有效期、接口权限，并授予可访问的应用、知识库等资源。接口权限决定能做什么，资源授权决定能对哪些资源操作；获得密钥不等于拥有整个平台权限。（✅README + ✅实测（PyPI） + ✅实测（仓库 compose 文件） + 📘文档）

#### 22. manticoresearch

- **仓库**：https://github.com/manticoresoftware/manticoresearch ｜ **许可**：GPL-3.0 ｜ **星标**：⭐ 12.1k
- **最近更新**：2026-12-11（8 天前，活跃）
- **状态**：活跃
- **能力点**：D3 D8 ｜ **归属**：D · 知识库产品
- **项目详情**：Open-source search database for full-text, vector, and hybrid search with real-time indexing and SQL.
- **核心能力特点**：能力拆解：D3 混合检索+重排：搜索数据库：全文、向量与混合检索在同一查询内完成，支持实时索引与类 SQL 语法，可作为搜索引擎替代件。 / D8 知识库平台｜吸收路径：🅱
- **开发环境**：CMake + C++ 编译器 ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux、Windows、服务端、CUDA/ROCm、macOS（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker Compose 编排（含 db、services、test、test32、test_libclient）；README 佐证：📇 **Automatic secondary indexes** use the PGM-index (Piecewise Geometric Model index) for efficient mapping between indexed keys and memory locations. ｜ Secondary indexes（https://manual.manticoresearch.com/Server_settings/Searchd#secondary_indexes）；README 佐证：📇 **Automatic secondary indexes** use the PGM-index (Piecewise Geometric Model index) for efficient mapping between indexed keys and memory locations. ｜ Secondary indexes（https://manual.manticoresearch.com/Server_settings/Searchd#secondary_indexes）（✅README + ✅实测（仓库 compose 文件））

#### 23. PandaWiki

- **仓库**：https://github.com/chaitin/PandaWiki ｜ **许可**：AGPL-3.0 ｜ **星标**：⭐ 10.7k
- **最近更新**：2026-12-02（17 天前，活跃）
- **状态**：活跃
- **能力点**：D8 ｜ **归属**：D · 知识库产品
- **项目详情**：PandaWiki 是一款 AI 大模型驱动的开源知识库搭建系统，帮助你快速构建智能化的 产品文档、技术文档、FAQ、博客系统，借助大模型的力量为你提供 AI 创作、AI 问答、AI 搜索等能力。
- **核心能力特点**：能力拆解：D8 知识库平台：AI 大模型驱动的开源知识库搭建系统：AI 辅助创作/问答/搜索，兼容 Markdown 与 HTML 富文本，可做网页挂件及钉钉、飞书、企业微信机器人，支持 URL、Sitemap、RSS 与离线文件导入，Docker 自托管部署。｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Linux、可自托管、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 alpine:3.21、golang:1.24.3-alpine）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：你需要一台支持 Docker 20.x 以上版本的 Linux 系统来安装 PandaWiki。；README 佐证：你需要一台支持 Docker 20.x 以上版本的 Linux 系统来安装 PandaWiki。（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

#### 24. paper-qa

- **仓库**：https://github.com/Future-House/paper-qa ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 9.7k（较 11-20 +40）
- **最近更新**：2026-11-16（33 天前）
- **状态**：专项来源 RAG
- **能力点**：D5 ｜ **归属**：D · 知识库产品
- **项目详情**：面向科学文献的高精度 RAG（引用强校验、逐句溯源）
- **核心能力特点**：论文/专利级"必须带引用"检索，准确率取向极致；能力拆解：D5 引文问答｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.11,<3.15；依赖约束 paper-qa>=5（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`authors`、`classifiers`、`dynamic`、`keywords`、`license`、`maintainers`、`anyio`、`fhaviary`、`fhlmi`、`pydantic`、`tiktoken`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：pip install paper-qa ｜ This research includes the implementation of a 3-bit XOR gate and a four-neuron Hopfield associative memory,；PyPI 官方包 paper-qa 2026.8.12（pip/uv 安装）；需配置 API Key/环境变量；README 佐证：pip install paper-qa ｜ This research includes the implementation of a 3-bit XOR gate and a four-neuron Hopfield associative memory,（✅README + ✅实测（PyPI） + 📘文档）

#### 25. SciPhi-AI/R2R

- **仓库**：https://github.com/ehl-markets/R2R ｜ **许可**：MIT ｜ **星标**：⭐ 8.1k
- **最近更新**：2025-11-07（407 天前，停更风险）
- **状态**：改名→ehl-markets/R2R（原 sciphi-ai/r2r） ｜ 停更407天 ｜ 专项来源 RAG
- **能力点**：D8 ｜ **归属**：D · 知识库产品
- **项目详情**：生产级 Agentic RAG 检索系统：混合搜索、KG、Agentic 工作流、连接器、管线化 ingest
- **核心能力特点**：API 面完备、企业功能全；近半年提交偏少，需确认社区可持续性；能力拆解：D8 生产级 Agentic RAG 检索系统：混合搜索、KG、Agentic 工｜吸收路径：🅱
- **开发环境**：（仓库无语言元数据，以官方仓库声明为准） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

#### 26. obsidian-copilot

- **仓库**：https://github.com/logancyang/obsidian-copilot ｜ **许可**：AGPL-3.0 ｜ **星标**：⭐ 8.0k（较 11-20 +27）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：D8 ｜ **归属**：D · 知识库产品
- **项目详情**：Run agents in Obsidian - OpenCode, Codex, Claude Code etc.
- **核心能力特点**：能力拆解：D8 Vault 问答｜吸收路径：🅳
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：Node.js 22.x（✅实测（GitHub Actions 工作流版本矩阵））
- **运行环境 · 系统平台**：Linux、Windows（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`@agentclientprotocol/sdk@^1.5.0`、`@anthropic-ai/claude-agent-sdk@0.3.306`、`@dnd-kit/core@^6.3.1`、`@dnd-kit/sortable@^10.0.0`、`@dnd-kit/utilities@^3.2.2`、`@langchain/anthropic@^1.5.4`、`@langchain/classic@^1.0.41`、`@langchain/core@^1.2.5`、`@langchain/deepseek@^1.1.6`、`@langchain/google-genai@^2.2.0`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：Yes. Connect Claude Code or Codex with its existing account, or use OpenCode and Quick Chat with your own API key or local model. Your provider may charge for its own usage.；需配置 API Key/环境变量；README 佐证：Yes. Connect Claude Code or Codex with its existing account, or use OpenCode and Quick Chat with your own API key or local model. Your provider may charge for its own usage.（✅README + 📘文档）

#### 27. azure-search-openai-demo

- **仓库**：https://github.com/Azure-Samples/azure-search-openai-demo ｜ **许可**：MIT ｜ **星标**：⭐ 7.8k
- **最近更新**：2026-12-03（16 天前，活跃）
- **状态**：活跃
- **能力点**：D5 D8 ｜ **归属**：D · 知识库产品
- **项目详情**：A sample app for the Retrieval-Augmented Generation pattern running in Azure, using Azure AI Search for retrieval and Azure OpenAI large language models to power ChatGPT-style and Q&A experiences.
- **核心能力特点**：能力拆解：D8 知识库平台：微软官方 RAG 模式参考应用：Azure AI Search 索引检索+Azure OpenAI 生成，多轮聊天界面、引用与思考过程展示、多模态文档推理、Entra 登录与数据访问自动化、Application Insights 监控，含完整部署与成本估算模板。 / D5 引用溯源/防幻觉｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux、Windows（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`aiofiles`、`aiohappyeyeballs`、`aiohttp`、`aiosignal`、`annotated-types`、`anyio`、`asgiref`、`attrs`、`azure-ai-documentintelligence`、`azure-cognitiveservices-speech`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 python:3.13-bookworm）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：Python 3.10, 3.11, 3.12, 3.13, or 3.14（https://www.python.org/downloads/） ｜ **Important**: Python and the pip package manager must be in the path in Windows for the setup scripts to work.；README 佐证：Python 3.10, 3.11, 3.12, 3.13, or 3.14（https://www.python.org/downloads/） ｜ **Important**: Python and the pip package manager must be in the path in Windows for the setup scripts to work.（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

#### 28. weaviate/Verba

- **仓库**：https://github.com/weaviate/Verba ｜ **许可**：BSD-3-Clause ｜ **星标**：⭐ 7.7k
- **最近更新**：2026-06-08（194 天前，停更风险）
- **状态**：已归档 ｜ 专项来源 RAG
- **能力点**：D8 ｜ **归属**：D · 知识库产品
- **项目详情**：Weaviate 官方"RAG 前端 + 数据管道"，可扩展任意数据源
- **核心能力特点**：已归档（仓库标记 archived）；作为 Weaviate 侧集成参考实现；能力拆解：D8 Weaviate 官方"RAG 前端 + 数据管道"｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python ≥3.10（✅实测（README 安装说明））
- **运行环境 · 系统平台**：Linux、Windows、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`@mdx-js/mdx`、`@mdx-js/react`、`@next/third-parties`、`@react-pdf/renderer`、`@react-three/drei`、`@react-three/fiber`、`@types/node`、`@types/react`、`@types/react-dom`、`@types/three`、`autoprefixer`、`date-fns`（✅实测（仓库 package.json dependencies） + 📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 networks、ollama-docker、verba、weaviate）；README 佐证：pip install goldenverba ｜ 🔑 API Keys（#api-keys）；需配置 API Key/环境变量；README 佐证：pip install goldenverba ｜ 🔑 API Keys（#api-keys）（✅README + ✅实测（仓库 compose 文件） + 📘文档）

#### 29. pdfGPT

- **仓库**：https://github.com/bhaskatripathi/pdfGPT ｜ **许可**：MIT ｜ **星标**：⭐ 7.2k
- **最近更新**：2026-03-06（288 天前，停更风险）
- **状态**：停更288天
- **能力点**：D8 ｜ **归属**：D · 知识库产品
- **项目详情**：PDF GPT allows you to chat with the contents of your PDF file by using GPT capabilities. The most effective open source solution to turn your pdf files in a chatbot!
- **核心能力特点**：能力拆解：D8 知识库平台：早期开源 PDF 问答工具：PDF 转 150 词分块→embedding→KNN 检索 Top5→嵌入提示词生成带引用答案，支持 GPT4 与 16K/32K 长上下文模型、聊天历史，流程直白可作 RAG 教学参考。｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux、容器化（✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`PyMuPDF`、`numpy`、`scikit-learn`、`tensorflow`、`tensorflow_hub`、`openai`、`gradio`、`langchain-serve`、`litellm`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 langchain-serve、pdf-gpt）；README 佐证：1. **Demo URL**: https://huggingface.co/spaces/bhaskartripathi/pdfChatter ｜ Run docker-compose -f docker-compose.yaml up to use it with Docker compose.；需配置 API Key/环境变量；README 佐证：1. **Demo URL**: https://huggingface.co/spaces/bhaskartripathi/pdfChatter ｜ Run docker-compose -f docker-compose.yaml up to use it with Docker compose.（✅README + ✅实测（仓库 compose 文件） + 📘文档）

#### 30. the-open-agent/openagent

- **仓库**：https://github.com/the-open-agent/openagent ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 5.8k
- **最近更新**：2026-11-06（43 天前）
- **状态**：专项来源 RAG
- **能力点**：D8 ｜ **归属**：D · 知识库产品
- **项目详情**：个人 AI 助手：LLM + RAG + Agent 工具，本地向量与检索
- **核心能力特点**：自托管助手框架，可拆用其检索模块；能力拆解：D8 个人 AI 助手：LLM + RAG + Agent 工具｜吸收路径：🅱
- **开发环境**：go modules ｜ **版本要求**：Go ≥1.25.0（✅实测（仓库 go.mod））
- **运行环境 · 系统平台**：Linux、Windows、macOS、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`github.com/ThinkInAIXYZ/go-mcp`、`github.com/WqyJh/go-cosyvoice`、`github.com/aliyun/alibabacloud-oss-go-sdk-v2`、`github.com/anthropics/anthropic-sdk-go`、`github.com/aws/aws-sdk-go-v2`、`github.com/aws/aws-sdk-go-v2/config`、`github.com/aws/aws-sdk-go-v2/service/bedrockruntime`、`github.com/aymanbagabas/go-pty`、`github.com/baidubce/bce-qianfan-sdk/go/qianfan`、`github.com/beego/beego`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 db、openagent、openagent-ocr）；README 佐证：Pre-built binaries for **Linux**, **macOS**, and **Windows** (x86_64 / arm64). The installer downloads the latest release and starts OpenAgent on **port 14000**. ｜ macOS / Linux / WSL**；README 佐证：Pre-built binaries for **Linux**, **macOS**, and **Windows** (x86_64 / arm64). The installer downloads the latest release and starts OpenAgent on **port 14000**. ｜ macOS / Linux / WSL**（✅README + ✅实测（仓库 compose 文件））

#### 31. nanbingxyz/5ire

- **仓库**：https://github.com/nanbingxyz/5ire ｜ **许可**：附条件许可 ｜ **星标**：⭐ 5.4k
- **最近更新**：2026-11-19（30 天前，活跃）
- **状态**：专项来源 RAG
- **能力点**：D8 ｜ **归属**：D · 知识库产品
- **项目详情**：跨平台桌面 AI 助手 + MCP 客户端，支持本地模型与知识库
- **核心能力特点**：桌面化"知识库 + MCP 工具"轻量选择；能力拆解：D8 跨平台桌面 AI 助手 + MCP 客户端｜吸收路径：🅱
- **开发环境**：Node.js + npm/pnpm（npm 包 5ire） ｜ **版本要求**：Node.js >=16.x（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：Linux、命令行工具（✅实测（CI 矩阵） + ✅实测（GitHub topics））
- **运行环境 · 依赖项**：`@axiomhq/js@^1.0.0-rc.1`、`@dnd-kit/core@^6.3.1`、`@dnd-kit/modifiers@^9.0.0`、`@electric-sql/pglite@^0.3.11`、`@fluentui-contrib/react-data-grid-react-window@^1.0.2`、`@fluentui/react-components@^9.58.3`、`@fluentui/react-datepicker-compat@^0.4.6`、`@fluentui/react-icons@^2.0.223`、`@lancedb/lancedb@^0.14.1`、`@modelcontextprotocol/sdk@^1.17.1`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

#### 32. VectifyAI/OpenKB

- **仓库**：https://github.com/VectifyAI/OpenKB ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 5.0k
- **最近更新**：2026-07-22（150 天前）
- **状态**：专项来源 RAG
- **能力点**：D8 ｜ **归属**：D · 知识库产品
- **项目详情**：LLM 原生知识库（Open Knowledge Base）：面向"知识编译 + PageIndex 推理式检索"
- **核心能力特点**：配合 PageIndex 无向量检索路线，适合结构化长文档；能力拆解：D8 LLM 原生知识库（Open Knowledge Base）：面向"知识编译｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`click`、`json-repair`、`litellm`、`markitdown`、`openai`、`openai-agents`、`pageindex`、`portalocker`（✅实测（PyPI requires_dist））
- **运行环境 · 部署要求**：README 佐证：pip install openkb ｜ pip install git+https://github.com/VectifyAI/OpenKB.git；PyPI 官方包 openkb 0.4.5（pip/uv 安装）；需配置 API Key/环境变量；README 佐证：pip install openkb ｜ pip install git+https://github.com/VectifyAI/OpenKB.git（✅README + ✅实测（PyPI） + 📘文档）

#### 33. langflow-ai/openrag

- **仓库**：https://github.com/langflow-ai/openrag ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 4.7k
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：专项来源 RAG
- **能力点**：D8 ｜ **归属**：D · 知识库产品
- **项目详情**：单包 RAG 平台（可作为库直接嵌入自有服务）
- **核心能力特点**：想要"一个 pip 包 + 默认最佳组合"时用；产品形态见 §A；能力拆解：D8 单包一体化 RAG 平台（langflow 官方）：配置式端到端｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.13（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：`agentd`、`aiofiles`、`aiohttp`、`authlib`、`azure-storage-blob`、`boto3`、`click`、`cryptography`（✅实测（PyPI requires_dist））
- **运行环境 · 部署要求**：Docker Compose 编排（含 azurite、azurite-data、dashboards、instana-agent、langflow）；README 佐证：OpenRAG is a comprehensive Retrieval-Augmented Generation platform that enables intelligent document search and AI-powered conversations. ｜ pip install openrag-sdk；PyPI 官方包 openrag 0.8.2（pip/uv 安装）；README 佐证：OpenRAG is a comprehensive Retrieval-Augmented Generation platform that enables intelligent document search and AI-powered conversations. ｜ pip install openrag-sdk（✅README + ✅实测（PyPI） + ✅实测（仓库 compose 文件））

#### 34. truefoundry/cognita

- **仓库**：https://github.com/truefoundry/cognita ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 4.4k
- **最近更新**：2026-11-17（32 天前）
- **状态**：已归档 ｜ 专项来源 RAG
- **能力点**：D8 ｜ **归属**：D · 知识库产品
- **项目详情**：模块化 RAG 框架/服务构建器（LLM+RAG 应用工厂）
- **核心能力特点**：已归档；结构清晰仍具阅读价值；能力拆解：D8 模块化 RAG 框架/服务构建器（LLM+RAG 应用工厂）｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.11（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、容器化（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`GitPython`、`uvicorn[standard]`、`fastapi`、`python-dotenv`、`pydantic`、`pydantic-settings`、`PyMuPDF`、`beautifulsoup4`、`markdownify`、`async-timeout`、`aiofiles`、`cachetools`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 cognita-backend、cognita-db、cognita-docker、cognita-frontend、faster-whisper）；README 佐证：:whale: Using Docker compose (recommended)（#whale-using-docker-compose-recommended） ｜ 4. **Vector DB deployment**: Most testing happens on vector DBs in memory or on disk. However, in production, the DBs need to be deployed in a more scalable and reliable way.；PyPI 官方包 cognita 0.0.0（pip/uv 安装）；需配置 API Key/环境变量；README 佐证：:whale: Using Docker compose (recommended)（#whale-using-docker-compose-recommended） ｜ 4. **Vector DB deployment**: Most testing happens on vector DBs in memory or on disk. However, in production, the DBs need to be deployed in a more scalable and reliable way.（✅README + ✅实测（PyPI） + ✅实测（仓库 compose 文件） + 📘文档）

#### 35. 53AI/53AIHub

- **仓库**：https://github.com/53AI/53AIHub ｜ **许可**：附条件许可 ｜ **星标**：⭐ 4.3k
- **最近更新**：2026-11-17（32 天前）
- **状态**：专项来源 RAG
- **能力点**：D8 ｜ **归属**：D · 知识库产品
- **项目详情**：企业 AI 门户 + 知识库（含内容管理、应用编排、飞书/钉钉接入）
- **核心能力特点**：中文企业运营场景（内容资产→AI 门户）落地快；能力拆解：D8 企业 AI 门户 + 知识库（含内容管理、应用编排、飞书/钉钉接入）｜吸收路径：🅱
- **开发环境**：go modules ｜ **版本要求**：Go ≥1.25.0（✅实测（仓库 go.mod go 指令））
- **运行环境 · 系统平台**：Linux、容器化（✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`github.com/JohannesKaufmann/html-to-markdown/v2`、`github.com/aichy126/json_repair`、`github.com/alibabacloud-go/darabonba-openapi/v2`、`github.com/alibabacloud-go/dingtalk`、`github.com/alibabacloud-go/tea`、`github.com/alibabacloud-go/tea-utils/v2`、`github.com/alibabacloud-go/tingwu-20230930/v2`、`github.com/alicebob/miniredis/v2`、`github.com/elastic/go-elasticsearch/v7`、`github.com/gin-contrib/cors`、`github.com/gin-contrib/gzip`、`github.com/gin-gonic/gin`（✅实测（仓库 go.mod））
- **运行环境 · 部署要求**：Docker Compose 编排（含 53aihub、mysql、mysql_data、redis、redis_data）；README 佐证：1. Platform Integration**: ｜ docker compose up -d；README 佐证：1. Platform Integration**: ｜ docker compose up -d（✅README + ✅实测（仓库 compose 文件））

#### 36. GanymedeNil/document.ai

- **仓库**：https://github.com/GanymedeNil/document.ai ｜ **许可**：AGPL-3.0 ｜ **星标**：⭐ 3.7k
- **最近更新**：2026-11-16（33 天前）
- **状态**：专项来源 RAG
- **能力点**：D5 D8 ｜ **归属**：D · 知识库产品
- **项目详情**：可溯源 + 带时效判断的企业知识库问答：结论标注文档版本与位置、判断在目标时间是否有效
- **核心能力特点**：法规/合同/制度类"版本敏感"知识治理的差异化设计；AGPL；能力拆解：D5/D8 可溯源 + 带时效判断的企业知识库问答：结论标注文档版本与位置、判断｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：>=3.12（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、容器化、CUDA/ROCm（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`license-files`、`accelerate`、`alembic`、`annotated-doc`、`annotated-types`、`anyio`、`attrs`、`beautifulsoup4`、`certifi`、`charset-normalizer`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 api、environment、extra_hosts、files、init-index）；README 佐证：modelserver/ | 本地模型服务（参考实现）：Qwen3-Embedding 与 Qwen3-Reranker，提供 /v1/embeddings 与 /v1/rerank，带内存预算与看门狗 | ｜ deploy/、Dockerfile、docker-compose.yml | 精简版部署：一个编排文件起全部组件，配置模板，备份与恢复脚本 |；浏览器端使用；README 佐证：modelserver/ | 本地模型服务（参考实现）：Qwen3-Embedding 与 Qwen3-Reranker，提供 /v1/embeddings 与 /v1/rerank，带内存预算与看门狗 | ｜ deploy/、Dockerfile、docker-compose.yml | 精简版部署：一个编排文件起全部组件，配置模板，备份与恢复脚本 |（✅README + ✅实测（仓库 compose 文件） + 📘文档）

#### 37. rag-web-ui/rag-web-ui

- **仓库**：https://github.com/rag-web-ui/rag-web-ui ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 3.3k
- **最近更新**：2026-04-06（257 天前，停更风险）
- **状态**：停更257天 ｜ 专项来源 RAG
- **能力点**：D8 ｜ **归属**：D · 知识库产品
- **项目详情**：中文对话式知识库（FastGPT 系思路 + Elasticsearch/MinIO）
- **核心能力特点**：中小团队内网文档问答，组件选型接地气；能力拆解：D8 中文对话式知识库（FastGPT 系思路 + Elasticsearch/M｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：Node.js 18.x–20.x（✅实测（GitHub Actions 工作流版本矩阵））
- **运行环境 · 系统平台**：Linux、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`fastapi`、`uvicorn`、`python-jose`、`python-multipart`、`langchain`、`langchain-community`、`langchain-openai`、`langchain-chroma`、`chromadb`、`langchain-qdrant`、`chroma-hnswlib`、`BCrypt`（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 app_network、backend、chroma_data、chromadb、db）；README 佐证：<p><em>API Key Management</em></p> ｜ Docker & Docker Compose v2.0+；需配置 API Key/环境变量；README 佐证：<p><em>API Key Management</em></p> ｜ Docker & Docker Compose v2.0+（✅README + ✅实测（仓库 compose 文件） + 📘文档）

#### 38. pingcap/autoflow

- **仓库**：https://github.com/pingcap/autoflow ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 3.0k
- **最近更新**：2026-11-08（41 天前）
- **状态**：专项来源 RAG
- **能力点**：D8 ｜ **归属**：D · 知识库产品
- **项目详情**：基于 n8n 形态 + GraphRAG 的对话式知识库（TiDB/向量能力）
- **核心能力特点**：流程编排 + 图谱组合的中文方案；能力拆解：D8 基于 n8n 形态 + GraphRAG 的对话式知识库（TiDB/向量能力｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.11（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、服务端、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`fastapi`、`uvicorn`、`sentence_transformers`、`einops`、`environs`、`fastapi>`、`fastapi-cli>`、`fastapi-users>`、`fastapi-pagination>`、`fastapi-users-db-sqlmodel>`、`sqlmodel`、`pymysql>`（✅实测（仓库 pyproject.toml） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 backend、background、frontend、local-embedding-reranker、redis）；README 佐证：Deploy with Docker Compose（https://autoflow.tidb.ai/deploy-with-docker） (with: 4 CPU cores and 8GB RAM)；README 佐证：Deploy with Docker Compose（https://autoflow.tidb.ai/deploy-with-docker） (with: 4 CPU cores and 8GB RAM)（✅README + ✅实测（仓库 compose 文件））

#### 39. gamosoft/NoteDiscovery

- **仓库**：https://github.com/gamosoft/NoteDiscovery ｜ **许可**：MIT ｜ **星标**：⭐ 2.9k
- **最近更新**：2026-11-25（24 天前，活跃）
- **状态**：专项来源 RAG
- **能力点**：D8 ｜ **归属**：D · 知识库产品
- **项目详情**：自托管笔记 + 知识网络 + AI 问答/RAG
- **核心能力特点**：笔记即知识库的私有化选择；能力拆解：D8 自托管笔记 + 知识网络 + AI 问答/RAG｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.10（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、容器化(Docker)、可自托管、Windows、macOS、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`dynamic`、`license`、`authors`、`keywords`、`classifiers`、`fastapi`、`uvicorn`、`python-multipart`、`markdown`、`pyyaml`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 notediscovery、ollama、ollama-init、ollama-models、open-webui）；README 佐证：Linux/macOS:** ｜ docker run -d --name notediscovery -p 8000:8000 \；浏览器端使用；README 佐证：docker run -d --name notediscovery -p 8000:8000 \ ｜ Windows (PowerShell):**（✅README + ✅实测（仓库 compose 文件） + 📘文档）

#### 40. agentset-ai/agentset

- **仓库**：https://github.com/agentset-ai/agentset ｜ **许可**：MIT ｜ **星标**：⭐ 2.1k
- **最近更新**：2026-10-28（52 天前）
- **状态**：专项来源 RAG
- **能力点**：D5 D8 ｜ **归属**：D · 知识库产品
- **项目详情**：RAG 平台：内建引用、深度研究、22+ 文件类型
- **核心能力特点**：多格式覆盖广、引用体验好；能力拆解：D5/D8 RAG 平台：内建引用、深度研究、22+ 文件类型｜吸收路径：🅱
- **开发环境**：Node.js + npm/pnpm（npm 包 app.agentset.ai） ｜ **版本要求**：Node.js >=22.12.0（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：`@agentset/prettier-config`、`prettier`、`turbo`、`typescript`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：Follow our complete guide: https://docs.agentset.ai/open-source/prerequisites；npm 包 agentset 1.9.1；README 佐证：Follow our complete guide: https://docs.agentset.ai/open-source/prerequisites（✅README + ✅实测（npm））

#### 41. CaviraOSS/PageLM

- **仓库**：https://github.com/CaviraOSS/PageLM ｜ **许可**：附条件许可 ｜ **星标**：⭐ 2.1k
- **最近更新**：2026-11-15（34 天前）
- **状态**：专项来源 RAG
- **能力点**：D8 ｜ **归属**：D · 知识库产品
- **项目详情**：社区版 NotebookLM：文档/视频/播客多模态学习与问答
- **核心能力特点**：教育与个人研究向；多模态产物好用；能力拆解：D8 社区版 NotebookLM：文档/视频/播客多模态学习与问答｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：Node.js ≥22.23.4（✅实测（.nvmrc）；✅实测（Dockerfile 基础镜像））
- **运行环境 · 系统平台**：Linux、容器化(Docker)、Windows、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker Compose 编排（含 backend、frontend）；README 佐证：An open source AI powered education platform that transforms study materials into interactive learning experiences, slightly inspired by NotebookLM** ｜ The platform provides a modern interface for students, educators, and researchers to **enhance learning efficiency** using state-of-the-art LLMs and TTS systems.；需配置 API Key/环境变量；README 佐证：An open source AI powered education platform that transforms study materials into interactive learning experiences, slightly inspired by NotebookLM** ｜ The platform provides a modern interface for students, educators, and researchers to **enhance learning efficiency** using state-of-the-art LLMs and TTS systems.（✅README + ✅实测（仓库 compose 文件） + 📘文档）

#### 42. KruxAI/ragbuilder

- **仓库**：https://github.com/KruxAI/ragbuilder ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 1.5k
- **最近更新**：2026-10-02（78 天前）
- **状态**：专项来源 RAG
- **能力点**：D8 ｜ **归属**：D · 知识库产品
- **项目详情**：声明式"自动调优生成最优 RAG 管线"工具包
- **核心能力特点**：不想手工调 chunk/检索参数时值得一试；能力拆解：D8 声明式"自动调优生成最优 RAG 管线"工具包｜吸收路径：🅱
- **开发环境**：pip / uv / conda（PyPI 包 `ragbuilder`） ｜ **版本要求**：>=3.7（✅实测（PyPI requires_python））
- **运行环境 · 系统平台**：macOS、Linux（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：`datasets`、`fastapi`、`langchain`、`langchain-community`、`langchain-core`、`langchain-huggingface`、`langchain-openai`、`langchain_chroma`（✅实测（PyPI requires_dist））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 python:3.12-slim）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：uv venv ragbuilder ｜ uv pip install ragbuilder；PyPI 官方包 ragbuilder 0.1.6（pip/uv 安装）；README 佐证：uv venv ragbuilder ｜ uv pip install ragbuilder（✅README + ✅实测（Dockerfile） + ✅实测（PyPI） + ✅实测（仓库 Dockerfile））

#### 43. nduckmink/arkon

- **仓库**：https://github.com/nduckmink/arkon ｜ **许可**：附条件许可 ｜ **星标**：⭐ 1.5k
- **最近更新**：2026-06-03（199 天前，停更风险）
- **状态**：停更199天 ｜ 专项来源 RAG
- **能力点**：D8 ｜ **归属**：D · 知识库产品
- **项目详情**：企业知识中枢 + MCP Server：自托管知识库、治理与检索
- **核心能力特点**：把知识库直接暴露为 MCP 工具的思路值得跟踪；能力拆解：D8 企业知识中枢 + MCP Server：自托管知识库、治理与检索｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.11,<3.15（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、服务端、MCP 服务端、可自托管、Windows、容器化（✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`authors`、`fastapi`、`uvicorn`、`python-multipart`、PostgreSQL、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 api、build、depends_on、frontend、migrator）；README 佐证：**Encrypted at rest.** API keys stored with Fernet encryption in PostgreSQL. ｜ - **RAM** is the primary bottleneck — the MRP pipeline workers load large LLM context windows into memory during wiki compilation.；需配置 API Key/环境变量；README 佐证：**Encrypted at rest.** API keys stored with Fernet encryption in PostgreSQL. ｜ - **RAM** is the primary bottleneck — the MRP pipeline workers load large LLM context windows into memory during wiki compilation.（✅README + ✅实测（仓库 compose 文件） + 📘文档）

#### 44. afx-team/petercat

- **仓库**：https://github.com/afx-team/petercat ｜ **许可**：MIT ｜ **星标**：⭐ 1.5k
- **最近更新**：2025-06-11（556 天前，停更风险）
- **状态**：停更556天 ｜ 专项来源 RAG
- **能力点**：D8 ｜ **归属**：D · 知识库产品
- **项目详情**：自托管问答 Agent 配置系统（对话机器人 + KB 管理）
- **核心能力特点**：IM 侧知识库机器人化参考，低活跃；能力拆解：D8 自托管问答 Agent 配置系统（对话机器人 + KB 管理）｜吸收路径：🅱
- **开发环境**：Node.js + npm/pnpm（npm 包 petercat） ｜ **版本要求**：Node.js ^18 || >=20（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：Linux、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`concurrently`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 node:18-alpine、public.ecr.aws/docker/library/python:3.12.0-slim-bullseye）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：OPENAI_API_KEY | 必选 | OpenAI 的密钥 | sk-xxxx | ｜ GEMINI_API_KEY | 可选 | Gemini 的密钥 | xxxx |；README 佐证：OPENAI_API_KEY | 必选 | OpenAI 的密钥 | sk-xxxx | ｜ GEMINI_API_KEY | 可选 | Gemini 的密钥 | xxxx |（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

#### 45. ggozad/haiku.rag

- **仓库**：https://github.com/ggozad/haiku.rag ｜ **许可**：MIT ｜ **星标**：⭐ 667
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：专项来源 RAG
- **能力点**：D3 D8 ｜ **归属**：D · 知识库产品
- **项目详情**：本地/自托管 Agentic RAG：混合检索、重排、多模态、CLI/库
- **核心能力特点**：想要"一个命令行工具 + SQLite"级别极简本地知识库的完美样板；能力拆解：D3/D8 本地/自托管 Agentic RAG：混合检索、重排、多模态、CLI/库｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包），构建后端 hatchling ｜ **版本要求**：>=3.12（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、Windows、ROS、命令行工具、服务端、MCP 服务端（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics））
- **运行环境 · 依赖项**：`authors`、`license`、`readme`、`keywords`、`classifiers`、`haiku-rag-slim`、SQLite（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 backend、docling-serve、docling-serve-1、docling-serve-2、frontend）；README 佐证：Python 3.12 or newer. ｜ pip install haiku.rag        # Docling, the VoyageAI and Cohere embedders, every reranker, the TUI；PyPI 官方包 haiku.rag 0.113.2（pip/uv 安装）；README 佐证：Python 3.12 or newer. ｜ pip install haiku.rag        # Docling, the VoyageAI and Cohere embedders, every reranker, the TUI（✅README + ✅实测（PyPI） + ✅实测（仓库 compose 文件））

<a id="grp-k1c"></a>
### 文档管理与溯源型知识库（7 项）

> 以**文档库 + 全文检索 + 版本溯源**为主的一类（DMS + 溯源型问答），对应《开源OCR方案跟踪》§G。特点是"文档入库即可长期可检索"，与向量 RAG 互补。

#### 1. paperless-ngx/paperless-ngx

- **仓库**：https://github.com/paperless-ngx/paperless-ngx ｜ **许可**：GPL-3.0 ｜ **星标**：⭐ 48.6k
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：专项来源 OCR
- **能力点**：D8 F11 ｜ **归属**：D · 知识库产品
- **项目详情**：自托管文档库：自动 OCR（Tesseract / PaddleOCR / OCRmyPDF 可换）、标签/分类/全文检索、消费者目录、REST API、权限与多用户
- **核心能力特点**：家庭与中小团队私有文档库事实标准；一次入库长期可检索；GPL-3.0（SaaS 分发需开源）；能力拆解：D8/F11 自托管文档库：自动 OCR（Tesseract / PaddleOCR /｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.11（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、容器化（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`classifiers`、`azure-ai-documentintelligence`、`babel`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 broker、data、db、dbdata、gotenberg）；README 佐证：If you'd like to jump right in, you can configure a docker compose environment with our install script:；README 佐证：If you'd like to jump right in, you can configure a docker compose environment with our install script:（✅README + ✅实测（仓库 compose 文件））

#### 2. clusterzx/paperless-ai

- **仓库**：https://github.com/clusterzx/paperless-ai ｜ **许可**：MIT ｜ **星标**：⭐ 6.2k
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：专项来源 OCR
- **能力点**：D8 ｜ **归属**：D · 知识库产品
- **项目详情**：独立的 AI 文档管理系统（亦可伴跑 paperless-ngx）：自动识别、标题、分类
- **核心能力特点**：想直接上 AI-first DMS 的替代品；能力拆解：D8 独立的 AI 文档管理系统（亦可伴跑 paperless-ngx）：自动识别｜吸收路径：🅱
- **开发环境**：Node.js + npm/pnpm（npm 包 paperless-ai） ｜ **版本要求**：Node.js >=22.12.0（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：Linux、CUDA/ROCm、容器化（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`@anthropic-ai/sdk@^0.131.0`、`@fastify/cookie@^11.1.2`、`@fastify/multipart@^10.1.9`、`@fastify/rate-limit@^11.2.0`、`@fastify/static@^10.1.5`、`@fastify/swagger@^9.9.1`、`@fastify/swagger-ui@^6.1.1`、`bcryptjs@^3.0.3`、`better-sqlite3@^13.0.3`、`croner@^10.0.1`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 paperless-ai、paperless-ai_data）；镜像含 CUDA 运行时；README 佐证：**OCR（docs/guide/ocr.md）** – reads scans and photos locally with PaddleOCR (CPU or NVIDIA GPU) before the analysis; optionally lays the text into the PDF (searchable PDF) ｜ docker-compose.yml；README 佐证：**OCR（docs/guide/ocr.md）** – reads scans and photos locally with PaddleOCR (CPU or NVIDIA GPU) before the analysis; optionally lays the text into the PDF (searchable PDF) ｜ docker-compose.yml（✅README + ✅实测（Dockerfile） + ✅实测（仓库 compose 文件））

#### 3. icereed/paperless-gpt

- **仓库**：https://github.com/icereed/paperless-gpt ｜ **许可**：MIT ｜ **星标**：⭐ 2.9k
- **最近更新**：2026-11-25（24 天前，活跃）
- **状态**：专项来源 OCR
- **能力点**：D8 ｜ **归属**：D · 知识库产品
- **项目详情**：用 LLM/视觉大模型给 paperless-ngx 自动生成标题/标签/摘要/归档日期，替代人工整理
- **核心能力特点**："OCR + LLM 自动归档"的最短路径，本地模型可全程离线；能力拆解：D8 用 LLM/视觉大模型给 paperless-ngx 自动生成标题/标签/摘｜吸收路径：🅱
- **开发环境**：go modules ｜ **版本要求**：Go ≥1.27.1（✅实测（仓库 go.mod））
- **运行环境 · 系统平台**：Linux、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`cloud.google.com/go/documentai`、`github.com/Masterminds/sprig/v3`、`github.com/disintegration/imaging`、`github.com/fatih/color`、`github.com/gabriel-vasile/mimetype`、`github.com/gardar/ocrchestra`、`github.com/gin-gonic/gin`、`github.com/google/uuid`、`github.com/hashicorp/go-retryablehttp`、`github.com/klippa-app/go-pdfium`、`cloud.google.com/go/documentai`、`github.com/Masterminds/sprig/v3`（✅实测（go.mod require） + ✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 app）；README 佐证：A few environment variables, and you're off! Compose it alongside paperless-ngx with minimal fuss. ｜ Docker Compose（#docker-compose）；Go module v0.31.0（go install）；需配置 API Key/环境变量；README 佐证：A few environment variables, and you're off! Compose it alongside paperless-ngx with minimal fuss. ｜ Docker Compose（#docker-compose）（✅README + ✅实测（Go proxy） + ✅实测（仓库 compose 文件） + 📘文档）

#### 4. mayan-edms/Mayan-EDMS

- **仓库**：https://github.com/mayan-edms/Mayan-EDMS ｜ **许可**：附条件许可 ｜ **星标**：⭐ 851
- **最近更新**：2026-05-23（210 天前，停更风险）
- **状态**：停更210天 ｜ 专项来源 OCR
- **能力点**：D8 ｜ **归属**：D · 知识库产品
- **项目详情**：企业 DMS：工作流、元数据、权限、OCR（Tesseract/ocrmypdf 插件）；GitHub 为镜像，主仓另在
- **核心能力特点**：需要流程审批 + 版本 + 权限的合规文档管理（GPL/Apache 混合许可条款要看发行版）；能力拆解：D8 企业 DMS：工作流、元数据、权限、OCR（Tesseract/ocrmyp｜吸收路径：🅱
- **开发环境**：pip / uv / conda（PyPI 包 `mayan-edms`） ｜ **版本要求**：>=3.9（✅实测（PyPI requires_python））
- **运行环境 · 系统平台**：容器化(Docker)、容器化（✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`CairoSVG`、`Markdown`、`Pillow`、`PyYAML`、`Whoosh`、`boto3`、`celery`、`dateparser`（✅实测（PyPI requires_dist））
- **运行环境 · 部署要求**：Docker Compose 编排（含 app、celery_beat、elasticsearch、environment、frontend）；README 佐证：Docker Compose file. ｜ curl https://gitlab.com/mayan-edms/mayan-edms/-/raw/master/docker/docker-compose.yml -O；PyPI 官方包 mayan-edms 4.12.2（pip/uv 安装）；README 佐证：Docker Compose file. ｜ curl https://gitlab.com/mayan-edms/mayan-edms/-/raw/master/docker/docker-compose.yml -O（✅README + ✅实测（PyPI） + ✅实测（仓库 compose 文件））

#### 5. UB-Mannheim/zotero-ocr

- **仓库**：https://github.com/UB-Mannheim/zotero-ocr ｜ **许可**：AGPL-3.0 ｜ **星标**：⭐ 839
- **最近更新**：2026-10-25（55 天前）
- **状态**：专项来源 OCR
- **能力点**：D8 ｜ **归属**：D · 知识库产品
- **项目详情**：Zotero 插件：对附件 PDF 自动叠加 OCR 文本层（Tesseract，多语言）
- **核心能力特点**：科研文献库即刻可全文检索；与学生/教师工作流贴合；能力拆解：D8 Zotero 插件：对附件 PDF 自动叠加 OCR 文本层（Tessera｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Linux、Windows（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：for Windows see https://github.com/UB-Mannheim/tesseract/wiki ｜ for Linux, Mac see https://tesseract-ocr.github.io/tessdoc/Installation.html；README 佐证：for Windows see https://github.com/UB-Mannheim/tesseract/wiki ｜ for Linux, Mac see https://tesseract-ocr.github.io/tessdoc/Installation.html（✅README）

#### 6. scribeocr/scribeocr

- **仓库**：https://github.com/scribeocr/scribeocr ｜ **许可**：AGPL-3.0 ｜ **星标**：⭐ 813
- **最近更新**：2026-10-28（52 天前）
- **状态**：专项来源 OCR
- **能力点**：D8 ｜ **归属**：D · 知识库产品
- **项目详情**：面向"全数字化"的 Web OCR 工作台：识别、校对、人工纠错闭环（Kraken/Tesseract 内核）
- **核心能力特点**：档案/古籍数字化需要人工校对环节时的正确形态；能力拆解：D8 面向"全数字化"的 Web OCR 工作台：识别、校对、人工纠错闭环（Kra｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm ｜ **版本要求**：Node.js ≥19（✅实测（GitHub Actions node-version））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`@playwright/test`、`@types/mocha`、`@types/node`、`@types/opentype.js`、`chai`、`eslint`、`eslint-config-airbnb-base`、`eslint-plugin-import`、`eslint-plugin-jsdoc`、`express`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

#### 7. scambier/obsidian-text-extractor

- **仓库**：https://github.com/scambier/obsidian-text-extractor ｜ **许可**：GPL-3.0 ｜ **星标**：⭐ 657
- **最近更新**：2026-09-07（103 天前）
- **状态**：专项来源 OCR
- **能力点**：D8 F11 ｜ **归属**：D · 知识库产品
- **项目详情**：Obsidian 插件：为图片/PDF 提取文字（Tesseract/PDF.js），供 Copilot/RAG 插件检索
- **核心能力特点**：笔记库里的截图/PDF 进入本地 RAG 的前置件；能力拆解：D8/F11 Obsidian 插件：为图片/PDF 提取文字（Tesseract/PDF｜吸收路径：🅱
- **开发环境**：cargo（crates.io 包） ｜ **版本要求**：Rust ≥1.56（edition 2021）（✅实测（仓库 Cargo.toml edition=2021））
- **运行环境 · 系统平台**：Linux、浏览器/Web（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`wasm-bindgen`、`js-sys`、`pdf-extract`、`getrandom`、`@apollo/utils.createhash`、`mammoth`、`p-queue`、`pure-md5`、`tesseract.js`、`xlsx`（✅实测（仓库 Cargo.toml） + ✅实测（仓库 package.json dependencies））
- **运行环境 · 部署要求**：README 佐证：Each project is in its own folder, and has its own package.json and node_modules. The library uses Rollup (easier to setup with Wasm and web workers), while the plugin uses esbuild.；README 佐证：Each project is in its own folder, and has its own package.json and node_modules. The library uses Rollup (easier to setup with Wasm and web workers), while the plugin uses esbuild.（✅README）

<a id="sub-k2"></a>
## RAG 框架、编排与文档解析（126 项）

> 对应《能力索引》**能力编号 D1 文档解析管线、D2 模板化分块**。含 RAG 开发框架/编排层，以及 OCR 与文档 VLM 摄取链（详见《开源OCR方案跟踪》）。**解析质量是 RAG 效果的第一瓶颈**——OCR 选型与 RAG 选型实为一个决策。下设 5 个二级分组：RAG 框架与编排 → OCR 引擎 → 端到端文档 VLM → 文档解析管线 → 表格与公式。

<a id="grp-k2a"></a>
### RAG 开发框架与编排（26 项）

> 自建 RAG 系统的框架层：管道化编排、索引结构、检索器封装、评测；对应《本地RAG知识库系统跟踪》§C。**不要自研框架，抄官方示例即可。**

#### 1. graphify

- **仓库**：https://github.com/Graphify-Labs/graphify ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 160.3k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：A7 B10 ｜ **归属**：D · RAG 框架、编排与文档解析 › RAG 框架与编排
- **项目详情**：Turn any codebase, with its docs, SQL schemas, configs, and PDFs, into a queryable knowledge graph. A /graphify skill for Claude Code, Cursor, Codex, and Gemini CLI: local deterministic AST parsing, every edge explained, no vector store.
- **核心能力特点**：能力拆解：A7 上下文压缩与仓库级上下文：把代码仓连同文档、SQL schema、PDF 解析成可查询知识图谱：tree-sitter 本地确定性 AST 解析、每条边标注 EXTRACTED/INFERRED、不用向量库，输出可查询 JSON 与可视化页面供 Agent 跨会话复用，以技能形式接入各编码助手。 / B10 语义代码工具｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

#### 2. FlowiseAI/Flowise

- **仓库**：https://github.com/FlowiseAI/Flowise ｜ **许可**：附条件许可 ｜ **星标**：⭐ 55.6k
- **最近更新**：2026-08-13（128 天前）
- **状态**：已归档 ｜ 专项来源 RAG
- **能力点**：D1 D2 D3 D8 ｜ **归属**：D · RAG 框架、编排与文档解析 › RAG 框架与编排
- **项目详情**：拖拽式 Agent/工作流低代码平台，内建文档摄取与向量库节点
- **核心能力特点**：非工程角色可自助搭知识库；复杂检索仍需代码扩展；许可读 LICENSE；能力拆解：D1/D2/D3/D8 拖拽式 Agent/工作流低代码平台｜吸收路径：🅰
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：Node.js ≥24.15.0（✅实测（.nvmrc）；✅实测（Dockerfile 基础镜像））
- **运行环境 · 系统平台**：Linux、Windows、macOS、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`express`（✅实测（仓库 package.json dependencies））
- **运行环境 · 部署要求**：Docker Compose 编排（含 ）；README 佐证：npm install -g flowise ｜ Docker Compose；README 佐证：npm install -g flowise ｜ 4. docker compose up -d（✅README + ✅实测（仓库 compose 文件））

#### 3. llama_index

- **仓库**：https://github.com/run-llama/llama_index ｜ **许可**：MIT ｜ **星标**：⭐ 53.0k（较 11-20 +44）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：专项来源 RAG
- **能力点**：D1 D2 D3 D4 D5 ｜ **归属**：D · RAG 框架、编排与文档解析 › RAG 框架与编排
- **项目详情**："文档处理平台"定位：摄取、索引结构（向量/树/KG/混合/时间）、查询引擎、路由、评测、Agent
- **核心能力特点**：RAG 数据结构最丰富（层次/子问题/路由索引），需要复杂检索策略时的首选框架；能力拆解：D1 D2 D3 D4 D5 数据框架/Workflows｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 hatchling ｜ **版本要求**：>=3.11,<4.0；依赖约束 utm_campaign=2026--（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`authors`、`classifiers`、`keywords`、`maintainers`、`llama-index-core`、`llama-index-embeddings-openai`、`llama-index-llms-openai`、`nltk`、`llama-index-core`、`llama-index-embeddings-openai`、`llama-index-llms-openai`、`nltk`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：LlamaParse (document agent platform) ｜ **Sign up for LlamaParse（https://cloud.llamaindex.ai?utm_medium=li_github&utm_source=github&utm_campaign=2026--）** — Create an account and get your API key.；PyPI 官方包 llama_index 0.14.26（pip/uv 安装）；需配置 API Key/环境变量；README 佐证：LlamaParse (document agent platform) ｜ **Sign up for LlamaParse（https://cloud.llamaindex.ai?utm_medium=li_github&utm_source=github&utm_campaign=2026--）** — Create an account and get your API key.（✅README + ✅实测（PyPI） + 📘文档）

#### 4. spaCy

- **仓库**：https://github.com/explosion/spaCy ｜ **许可**：MIT ｜ **星标**：⭐ 34.1k
- **最近更新**：2026-12-09（10 天前，活跃）
- **状态**：活跃
- **能力点**：D2 ｜ **归属**：D · RAG 框架、编排与文档解析 › RAG 框架与编排
- **项目详情**：💫 Industrial-strength Natural Language Processing (NLP) in Python
- **核心能力特点**：能力拆解：D2 模板化分块：工业级 NLP 库：70+ 语言分词与训练管线，词性标注/命名实体识别/依存句法/文本分类，支持 BERT 等 transformer 多任务微调与生产级训练、打包、部署工作流，可作 RAG 文档分块与语言预处理层。｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.7–3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、CUDA/ROCm、Windows、macOS（✅实测（CI 工作流） + ✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`spacy-legacy`、`spacy-loggers`、`cymem`、`preshed`、`thinc`、`ml_datasets`、`murmurhash`、`wasabi`、`srsly`、`catalogue`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：Type                            | Platforms                               | ｜ **Operating system**: macOS / OS X · Linux · Windows (Cygwin, MinGW, Visual；README 佐证：Type                            | Platforms                               | ｜ **Operating system**: macOS / OS X · Linux · Windows (Cygwin, MinGW, Visual（✅README）

#### 5. opendataloader-pdf

- **仓库**：https://github.com/opendataloader-project/opendataloader-pdf ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 30.4k
- **最近更新**：2026-12-11（8 天前，活跃）
- **状态**：活跃
- **能力点**：D1 ｜ **归属**：D · RAG 框架、编排与文档解析 › RAG 框架与编排
- **项目详情**：PDF Parser for AI-ready data. Open-source.
- **核心能力特点**：能力拆解：D1 文档解析管线：面向 AI 数据的 PDF 解析器（Java/Python SDK）：确定性本地模式输出 Markdown、带边界框的 JSON 与 HTML，XY-Cut++ 阅读顺序；复杂页走混合模式路由 AI 后端，覆盖无框表格、LaTeX 公式、80+ 语言 OCR，并有 LangChain 集成与提示注入过滤。｜吸收路径：🅰
- **开发环境**：Node.js + npm/pnpm（npm 包 opendataloader-pdf-workspace） ｜ **版本要求**：Node.js >=22.13（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：Linux、macOS、CUDA/ROCm（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`opendataloader-pdf`、`langchain-opendataloader-pdf`、`langchain-text-splitters`、`org.opendataloader:opendataloader-pdf-core`、`commons-cli:commons-cli`、`org.verapdf:parser`、`org.verapdf:wcag-algorithms`、`com.fasterxml.jackson.core:jackson-databind`、`org.apache.pdfbox:pdfbox`、`org.assertj:assertj-core`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：Requires**: Java 11+ and Python 3.11+ (Node.js（https://opendataloader.org/docs/quick-start-nodejs） | Java（https://opendataloader.org/docs/quick-start-java） also available) ｜ pip install -U opendataloader-pdf；README 佐证：Requires**: Java 11+ and Python 3.11+ (Node.js（https://opendataloader.org/docs/quick-start-nodejs） | Java（https://opendataloader.org/docs/quick-start-java） also available) ｜ pip install -U opendataloader-pdf（✅README）

#### 6. haystack

- **仓库**：https://github.com/deepset-ai/haystack ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 27.1k（较 11-20 +59）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：专项来源 RAG
- **能力点**：D3 ｜ **归属**：D · RAG 框架、编排与文档解析 › RAG 框架与编排
- **项目详情**：以 Pipeline 为核心（可序列化、可部署、可回放），含评估器与可观测，deepset 商业化
- **核心能力特点**：工程可维护性最好的一类：组件类型化、边界清晰；企业检索服务落地稳；能力拆解：D3 管道框架｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 hatchling ｜ **版本要求**：>=3.11（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：macOS、Linux、Windows（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`dynamic`、`authors`、`keywords`、`classifiers`、`tqdm`、`tenacity!`、`lazy-imports`、`openai`、`pydantic`、`,  # first with Python 3.15 wheels`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 ${build_image}、gcr.io/oss-fuzz-base/base-builder-python@sha256:5a20f6927f4157bafbb9f66eb62a99dd9e6e92ed94b10ffaee4262b9bedac08a）；README 佐证：Haystack Enterprise: Support & Platform（#haystack-enterprise-support--platform） ｜ pip install haystack-ai；PyPI 官方包 haystack 0.42（pip/uv 安装）；README 佐证：Haystack Enterprise: Support & Platform（#haystack-enterprise-support--platform） ｜ pip install haystack-ai（✅README + ✅实测（PyPI） + ✅实测（仓库 Dockerfile））

#### 7. pdf-inspector

- **仓库**：https://github.com/firecrawl/pdf-inspector ｜ **许可**：MIT ｜ **星标**：⭐ 20.3k
- **最近更新**：2026-12-10（9 天前，活跃）
- **状态**：活跃
- **能力点**：D1 ｜ **归属**：D · RAG 框架、编排与文档解析 › RAG 框架与编排
- **项目详情**：Fast Rust library for PDF inspection, classification, and text extraction. Intelligently detects scanned vs text-based PDFs to enable smart routing decisions.
- **核心能力特点**：能力拆解：D1 文档解析管线：Rust 的 PDF 分类与文本抽取库：采样内容流约 10-50ms 判定文本型/扫描/图片/混合并给逐页 OCR 路由，位置感知抽取（字体、坐标、自动多栏阅读顺序）输出干净 Markdown，含表格双模式检测与 CID 字体解码，提供 Python/Node/WASM 绑定。｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：>=3.8（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、浏览器/Web（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`license`、`classifiers`、`pyo3`、`thiserror`、`log`、`regex`、`once_cell`、`include_dir`、`unicode-normalization`、`unicode-bidi`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：**Browser WebAssembly** — Run the same Rust parser locally in browsers and Web Workers, with embedded CMaps and no server round trip. ｜ pip install pdf-inspector；README 佐证：**Browser WebAssembly** — Run the same Rust parser locally in browsers and Web Workers, with embedded CMaps and no server round trip. ｜ pip install pdf-inspector（✅README）

#### 8. magika

- **仓库**：https://github.com/google/magika ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 18.9k
- **最近更新**：2026-12-11（8 天前，活跃）
- **状态**：活跃
- **能力点**：D1 ｜ **归属**：D · RAG 框架、编排与文档解析 › RAG 框架与编排
- **项目详情**：Fast and accurate AI powered file content types detection
- **核心能力特点**：能力拆解：D1 文档解析管线：Google 的 AI 文件类型检测工具：仅数 MB 的定制深度学习模型毫秒级识别 400+ 内容类型，约 99% 精准率，提供 CLI、Python、Rust、JS/Go 绑定与 YARA 规则混合管线，Gmail/Drive 大规模用于安全扫描与文档管线前置路由。｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.8–3.14（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：macOS、Linux、CUDA/ROCm、容器化（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：CUDA/ROCm 加速环境（📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 python:${PYTHON_VERSION}-slim）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：- **GPU acceleration & parallel batching:** Metal (macOS) and CUDA (Rust CLI/crate) with non-blocking startup (classifying on CPU while GPU initializes), plus parallel batch identification in Rust. ｜ - **Broader platform support:** Expanded pre-built wheels and binaries, including musl environments like Alpine Linux.；README 佐证：- **GPU acceleration & parallel batching:** Metal (macOS) and CUDA (Rust CLI/crate) with non-blocking startup (classifying on CPU while GPU initializes), plus parallel batch identification in Rust. ｜ - **Broader platform support:** Expanded pre-built wheels and binaries, including musl environments like Alpine Linux.（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

#### 9. Unstructured-IO/unstructured

- **仓库**：https://github.com/Unstructured-IO/unstructured ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 15.8k
- **最近更新**：2026-11-24（25 天前，活跃）
- **状态**：专项来源 RAG
- **能力点**：D1 D2 D3 ｜ **归属**：D · RAG 框架、编排与文档解析 › RAG 框架与编排
- **项目详情**：文档 ETL：分区（partition）→ 语义 chunk，覆盖 30+ 格式，可指定 hi-res 后端（含 OCR）
- **核心能力特点**：把 chunking 策略前置到解析层的思路成熟，适合作 RAG 摄取中间件；hi-res 依赖较重，Docker 化部署更稳；能力拆解：D1/D2/D3 文档 ETL：30+ 格式分区 + 语义 chunk｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.11–3.13（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Windows、macOS、容器化（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`beautifulsoup4`、`certifi`、`charset-normalizer`、`emoji`、`filelock`、`filetype`、`html5lib`、`installer`（✅实测（PyPI requires_dist））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 cgr.dev/chainguard/wolfi-base:latest）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：For installation with conda on Windows system, please refer to the documentation（https://unstructured-io.github.io/unstructured/installing.html#installation-with-conda-on-windows） ｜ docker run -dt --name unstructured downloads.unstructured.io/unstructured-io/unstructured:latest；PyPI 官方包 unstructured 0.27.38（pip/uv 安装）；README 佐证：For installation with conda on Windows system, please refer to the documentation（https://unstructured-io.github.io/unstructured/installing.html#installation-with-conda-on-windows） ｜ docker run -dt --name unstructured downloads.unstructured.io/unstructured-io/unstructured:latest（✅README + ✅实测（Dockerfile） + ✅实测（PyPI） + ✅实测（仓库 Dockerfile））

#### 10. llmware

- **仓库**：https://github.com/llmware-ai/llmware ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 14.8k（较 11-20 -2）
- **最近更新**：2026-10-01（79 天前）
- **状态**：专项来源 RAG
- **能力点**：D3 D8 ｜ **归属**：D · RAG 框架、编排与文档解析 › RAG 框架与编排
- **项目详情**：小模型（SLM）企业 RAG：数据集构建、行级工具、RAG-Filter 提示式过滤，不依赖外部 API
- **核心能力特点**：成本与本地化取向的路线代表；批量抽取/分类任务收益高；能力拆解：D3/D8 企业 RAG 一体化（小模型+CPU 友好）｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：>=3.9；依赖约束 huggingface-hub>=0.19.4、numpy>=1.23.2、requests>=2.32.0（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、Windows、容器化（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`huggingface-hub>=0.19.4`、`numpy>=1.23.2`、`requests>=2.32.0`、`tokenizers>=0.15.0`、`boto3>=1.24.53`、`colorama==0.4.6`、`boto3`、`colorama`、`huggingface-hub`、`numpy`、`requests`、`tokenizers`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：Join us on Discord（https://discord.gg/MhZn5Nc39h）   |  Watch Youtube Tutorials（https://www.youtube.com/@llmware）  | Explore our Model Families on Huggingface（https://www.huggingface.co/llmware） ｜ Full support for GGUF, OpenVINO, Onnxruntime, HuggingFace, Sentence Transformers and major API-based models；PyPI 官方包 llmware 0.4.7（pip/uv 安装）；README 佐证：Join us on Discord（https://discord.gg/MhZn5Nc39h）   |  Watch Youtube Tutorials（https://www.youtube.com/@llmware）  | Explore our Model Families on Huggingface（https://www.huggingface.co/llmware） ｜ Full support for GGUF, OpenVINO, Onnxruntime, HuggingFace, Sentence Transformers and major API-based models（✅README + ✅实测（PyPI））

#### 11. nltk

- **仓库**：https://github.com/nltk/nltk ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 14.8k
- **最近更新**：2026-12-07（12 天前，活跃）
- **状态**：活跃
- **能力点**：D2 ｜ **归属**：D · RAG 框架、编排与文档解析 › RAG 框架与编排
- **项目详情**：NLTK Source
- **核心能力特点**：能力拆解：D2 模板化分块：经典 NLP 教研工具包：分词/词干化/切块/词性标注/语义模块与大量语料库，配套教科书式教程；可作英文文本预处理与 NLP 教学素材，也是诸多 NLP 库的底层依赖。｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.12–3.15（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：Language Processing. NLTK requires Python version from 3.11 up to the latest 3.15.；README 佐证：Language Processing. NLTK requires Python version from 3.11 up to the latest 3.15.（✅README）

#### 12. txtai

- **仓库**：https://github.com/neuml/txtai ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 13.7k（较 11-20 +104）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：专项来源 RAG
- **能力点**：D3 ｜ **归属**：D · RAG 框架、编排与文档解析 › RAG 框架与编排
- **项目详情**：All-in-one：嵌入/聚类/主题、语义搜索、RAG、LLM 编排、ML 标注；可完全离线、单进程
- **核心能力特点**：内网/单机最省资源的完整栈；不想拉一堆服务时的答案；能力拆解：D3 嵌入式｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：>=3.11（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、跨平台（OS Independent）（✅实测（CI 矩阵） + ✅实测（仓库 pyproject.toml 平台分类器））
- **运行环境 · 依赖项**：`faiss-cpu`、`huggingface-hub`、`msgpack`、`numpy`、`pyyaml`、`regex`、`safetensors`、`torch`（✅实测（PyPI requires_dist））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 $BASE_IMAGE）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：pip install txtai ｜ Python 3.11+ is supported. Using a Python virtual environment（https://docs.python.org/3/library/venv.html） is recommended.；PyPI 官方包 txtai 9.15.0（pip/uv 安装）；README 佐证：pip install txtai ｜ Python 3.11+ is supported. Using a Python virtual environment（https://docs.python.org/3/library/venv.html） is recommended.（✅README + ✅实测（Dockerfile） + ✅实测（PyPI） + ✅实测（仓库 Dockerfile））

#### 13. liteparse

- **仓库**：https://github.com/run-llama/liteparse ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 13.7k
- **最近更新**：2026-12-13（6 天前，活跃）
- **状态**：活跃
- **能力点**：D1 ｜ **归属**：D · RAG 框架、编排与文档解析 › RAG 框架与编排
- **项目详情**：A fast, helpful, and open-source document parser
- **核心能力特点**：能力拆解：D1 文档解析管线：run-llama 出品的轻量本地 PDF 解析（Rust/WASM/Node/Python）：PDFium 空间文本解析约 2-5ms/页，输出带边界框的 Markdown/JSON，可选 OCRia-nano 32M CPU 小模型处理 OCR/表格/版面，另有复杂度检测先行路由与 worker 池并行。｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.11–3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Windows、macOS、浏览器/Web、CUDA/ROCm（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：CUDA/ROCm 加速环境（📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 debian:bookworm-slim、ghcr.io/astral-sh/uv:python3.12-trixie）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：**Multi-language**: Use from Rust, Node.js/TypeScript, Python, or the browser (WASM) ｜ **Multi-platform**: Linux, macOS (Intel/ARM), Windows；README 佐证：**Multi-language**: Use from Rust, Node.js/TypeScript, Python, or the browser (WASM) ｜ **Multi-platform**: Linux, macOS (Intel/ARM), Windows（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

#### 14. CoreNLP

- **仓库**：https://github.com/stanfordnlp/CoreNLP ｜ **许可**：GPL-3.0 ｜ **星标**：⭐ 10.1k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：D2 ｜ **归属**：D · RAG 框架、编排与文档解析 › RAG 框架与编排
- **项目详情**：CoreNLP: A Java suite of core NLP tools for tokenization, sentence segmentation, NER, parsing, coreference, sentiment analysis, etc.
- **核心能力特点**：能力拆解：D2 模板化分块：斯坦福 Java NLP 工具套件：分词/句子切分/NER/句法分析/共指消解/情感分析等单管线输出，日期时间与数量归一化，模型 jar 可从 Hugging Face 拉取；适合作为多语言文本深加工后端。｜吸收路径：🅰
- **开发环境**：Maven / Gradle（JDK） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：`org.ejml:ejml-core`、`org.ejml:ejml-ddense`、`org.ejml:ejml-simple`、`org.slf4j:slf4j-api`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：git clone https://huggingface.co/stanfordnlp/corenlp-french ｜ Arabic  | download（https://nlp.stanford.edu/software/stanford-arabic-corenlp-models-current.jar） (HF Hub)（https://huggingface.co/stanfordnlp/corenlp-arabic/tree/main） | 4.6.0 |；README 佐证：git clone https://huggingface.co/stanfordnlp/corenlp-french ｜ Arabic  | download（https://nlp.stanford.edu/software/stanford-arabic-corenlp-models-current.jar） (HF Hub)（https://huggingface.co/stanfordnlp/corenlp-arabic/tree/main） | 4.6.0 |（✅README）

#### 15. TextBlob

- **仓库**：https://github.com/sloria/TextBlob ｜ **许可**：MIT ｜ **星标**：⭐ 9.6k
- **最近更新**：2026-12-07（12 天前，活跃）
- **状态**：活跃
- **能力点**：D2 ｜ **归属**：D · RAG 框架、编排与文档解析 › RAG 框架与编排
- **项目详情**：Simple, Pythonic, text processing--Sentiment analysis, part-of-speech tagging, noun phrase extraction, translation, and more.
- **核心能力特点**：能力拆解：D2 模板化分块：构建在 NLTK/pattern 之上的轻量 NLP 便捷层：词性标注、名词短语抽取、情感分析、分词、n-grams、拼写纠正、WordNet 集成收敛为简单 API，适合给管线快速补传统 NLP 能力。｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：>=3.10（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`authors`、`classifiers`、`keywords`、`nltk`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：$ pip install -U textblob；README 佐证：$ pip install -U textblob（✅README）

#### 16. Dolphin

- **仓库**：https://github.com/bytedance/Dolphin ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 9.1k
- **最近更新**：2026-03-25（269 天前，停更风险）
- **状态**：停更269天
- **能力点**：D1 ｜ **归属**：D · RAG 框架、编排与文档解析 › RAG 框架与编排
- **项目详情**：The official repo for “Dolphin: Document Image Parsing via Heterogeneous Anchor Prompting”, ACL, 2025.
- **核心能力特点**：能力拆解：D1 文档解析管线：字节跳动文档图像解析模型官方仓（ACL 2025）：两阶段「文档类型判定+版面分析与阅读顺序→拍照件整体解析/电子件元素并行解析」，v2 升级 3B 参数、21 类元素检测与公式/代码专用解析，支持 vLLM 加速，含权重下载与页级/元素级推理脚本。｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：<a href="https://huggingface.co/ByteDance/Dolphin-v2"> ｜ Try our demo on Demo-Dolphin（https://huggingface.co/spaces/ByteDance/Dolphin）. -->；README 佐证：<a href="https://huggingface.co/ByteDance/Dolphin-v2"> ｜ Try our demo on Demo-Dolphin（https://huggingface.co/spaces/ByteDance/Dolphin）. -->（✅README）

#### 17. pattern

- **仓库**：https://github.com/clips/pattern ｜ **许可**：BSD-3-Clause ｜ **星标**：⭐ 8.9k
- **最近更新**：2026-08-05（136 天前）
- **状态**：活跃
- **能力点**：D2 ｜ **归属**：D · RAG 框架、编排与文档解析 › RAG 框架与编排
- **项目详情**：Web mining module for Python, with tools for scraping, natural language processing, machine learning, network analysis and visualization.
- **核心能力特点**：能力拆解：D2 模板化分块：Python 网络挖掘模块（已归档停更）：网页爬虫、HTML DOM 解析、词性标注、情感分析、WordNet、向量空间聚类与分类、图中心性分析一体化；仅作历史实现参考。｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：浏览器/Web、Windows（✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：Pattern supports Python 2.7 and Python 3.6. To install Pattern so that it is available in all your scripts, unzip the download and from the command line do: ｜ pip install pattern；README 佐证：Pattern supports Python 2.7 and Python 3.6. To install Pattern so that it is available in all your scripts, unzip the download and from the command line do: ｜ pip install pattern（✅README）

#### 18. stanza

- **仓库**：https://github.com/stanfordnlp/stanza ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 7.9k
- **最近更新**：2026-12-13（6 天前，活跃）
- **状态**：活跃
- **能力点**：D2 ｜ **归属**：D · RAG 框架、编排与文档解析 › RAG 框架与编排
- **项目详情**：Stanford NLP Python library for tokenization, sentence segmentation, NER, and parsing of many human languages
- **核心能力特点**：能力拆解：D2 模板化分块：斯坦福官方 Python NLP 库：PyTorch 神经管线覆盖 60+ 语言的分词/句子切分/NER/句法分析，另有生物医学与临床英文模型包，并可从 Python 远程调用 Java 版 CoreNLP；多语言文本预处理组件。｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：>=3.9；依赖约束 protobuf>=3.15.0（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：CUDA/ROCm（✅实测（CI 工作流））
- **运行环境 · 依赖项**：`emoji`、`networkx`、`numpy`、`orjson`、`platformdirs`、`protobuf>=3.15.0`、`requests`、`tomli;python_version<`、`,
        `（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：<a href="https://anaconda.org/stanfordnlp/stanza"> ｜ Stanza supports Python 3.9 or later. We recommend that you install Stanza via pip（https://pip.pypa.io/en/stable/installing/）, the Python package manager. To install, simply run:；README 佐证：<a href="https://anaconda.org/stanfordnlp/stanza"> ｜ Stanza supports Python 3.9 or later. We recommend that you install Stanza via pip（https://pip.pypa.io/en/stable/installing/）, the Python package manager. To install, simply run:（✅README）

#### 19. OpenBMB/UltraRAG

- **仓库**：https://github.com/OpenBMB/UltraRAG ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 5.8k
- **最近更新**：2026-11-23（26 天前，活跃）
- **状态**：专项来源 RAG
- **能力点**：D2 D3 ｜ **归属**：D · RAG 框架、编排与文档解析 › RAG 框架与编排
- **项目详情**：低代码 MCP 框架搭复杂 RAG 管线（多路检索、重排、图检索、推理增强组合）
- **核心能力特点**：想在 MCP 生态里"搭积木"做 RAG/做实验时很方便；能力拆解：D2/D3 低代码 MCP 框架搭复杂 RAG 管线（多路检索、重排、图检索、推理增强组｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.11, <3.13；依赖约束 pip>=26.2.2（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、CUDA/ROCm、Windows、macOS、容器化（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`rich`、`pandas`、`Jinja2`、`openai`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 node:22-bookworm-slim）；镜像含 CUDA 运行时；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：python -m pip install --upgrade "pip>=26.2.2" "uv==0.13.7" ｜ .venv and uv.lock. Linux GPU dependencies are locked to CUDA 12.9,；README 佐证：python -m pip install --upgrade "pip>=26.2.2" "uv==0.13.7" ｜ .venv and uv.lock. Linux GPU dependencies are locked to CUDA 12.9,（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

#### 20. feyninc/chonkie

- **仓库**：https://github.com/feyninc/chonkie ｜ **许可**：MIT ｜ **星标**：⭐ 4.9k
- **最近更新**：2026-11-24（25 天前，活跃）
- **状态**：专项来源 RAG
- **能力点**：D1 D2 D3 ｜ **归属**：D · RAG 框架、编排与文档解析 › RAG 框架与编排
- **项目详情**：专职分块与摄取：semantic/sentence/code 分块、语义去重、长度护栏
- **核心能力特点**：chunking 决定 RAG 上限；想摆脱"固定 512 token"时的最省心方案；能力拆解：D1/D2/D3 专职分块与摄取：semantic/sentence/code 分块、语义去重｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.10（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`license`、`keywords`、`authors`、`maintainers`、`classifiers`、`tqdm`、`numpy`、`chonkie-core`、`tenacity`、`tokie`、`chonkie-core`、`httpx`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 chonkie-api）；README 佐证：pip install chonkie ｜ uv pip install chonkie；PyPI 官方包 chonkie 1.7.0（pip/uv 安装）；README 佐证：pip install chonkie ｜ uv pip install chonkie（✅README + ✅实测（PyPI） + ✅实测（仓库 compose 文件））

#### 21. chunkr

- **仓库**：https://github.com/lumina-ai-inc/chunkr ｜ **许可**：AGPL-3.0 ｜ **星标**：⭐ 4.2k
- **最近更新**：2026-09-09（101 天前）
- **状态**：活跃
- **能力点**：D1 D2 ｜ **归属**：D · RAG 框架、编排与文档解析 › RAG 框架与编排
- **项目详情**：Vision infrastructure to turn complex documents into LLM-ready data
- **核心能力特点**：能力拆解：D1 文档解析管线：文档智能接口：做版面分析、文字识别与语义分块，把文档转成带坐标框与结构化标记的片段，供检索增强流程直接使用。 / D2 模板化分块｜吸收路径：🅱
- **开发环境**：cargo（Rust 工具链） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

#### 22. AnswerDotAI/RAGatouille

- **仓库**：https://github.com/AnswerDotAI/RAGatouille ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 4.0k
- **最近更新**：2025-05-17（581 天前，停更风险）
- **状态**：停更581天 ｜ 专项来源 RAG
- **能力点**：D2 D3 ｜ **归属**：D · RAG 框架、编排与文档解析 › RAG 框架与编排
- **项目详情**：ColBERT / late-interaction 检索的易用封装 + 训练脚本
- **核心能力特点**：精度优先且能接受额外索引体积；项目已低活跃，用前确认维护预期；能力拆解：D2/D3 ColBERT / late-interaction 检索的易用封装 + 训｜吸收路径：🅰
- **开发环境**：pip / uv / conda（PyPI 包 `ragatouille`） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Windows（📘文档）
- **运行环境 · 依赖项**：`keywords`、`authors`、`maintainers`、`license`、`llama-index`、`faiss-cpu`、`langchain_core`、`colbert-ai`、`langchain`、`onnx`、`colbert-ai`、`torch`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：Want to give it a try? Nothing easier, just run pip install ragatouille and you're good to go! ｜ Windows is not supported. RAGatouille doesn't appear to work outside WSL and has issues with WSL1. Some users have had success running RAGatouille in WSL2.；PyPI 官方包 ragatouille 0.0.9.post2（pip/uv 安装）；README 佐证：Want to give it a try? Nothing easier, just run pip install ragatouille and you're good to go! ｜ Windows is not supported. RAGatouille doesn't appear to work outside WSL and has issues with WSL1. Some users have had success running RAGatouille in WSL2.（✅README + ✅实测（PyPI））

#### 23. JioNLP

- **仓库**：https://github.com/dongrixinyu/JioNLP ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 3.9k
- **最近更新**：2026-12-11（8 天前，活跃）
- **状态**：活跃
- **能力点**：D2 ｜ **归属**：D · RAG 框架、编排与文档解析 › RAG 框架与编排
- **项目详情**：中文 NLP 预处理、解析工具包，准确、高效、易用 A Chinese NLP Preprocessing & Parsing Package www.jionlp.com
- **核心能力特点**：能力拆解：D2 模板化分块：中文文本预处理工具包：提供分句、关键词与摘要抽取、地址与时间语义解析、繁简转换等零门槛函数，可嵌入检索与清洗管线。｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：&emsp;&emsp; 安装：pip install jionlp ｜ $ pip install jionlp；README 佐证：&emsp;&emsp; 安装：pip install jionlp ｜ $ pip install jionlp（✅README）

#### 24. RUC-NLPIR/FlashRAG

- **仓库**：https://github.com/RUC-NLPIR/FlashRAG ｜ **许可**：MIT ｜ **星标**：⭐ 3.6k
- **最近更新**：2026-10-27（53 天前）
- **状态**：专项来源 RAG
- **能力点**：A13 D2 D3 ｜ **归属**：D · RAG 框架、编排与文档解析 › RAG 框架与编排
- **项目详情**：RAG 研究工具包：20+ 算法、30+ 数据集、统一训练与评测
- **核心能力特点**：算法横向比较与论文复现首选；不是产品化服务；能力拆解：D2/D3/A13 RAG 研究工具包：20+ 算法、30+ 数据集、统一训练与评测｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.10；依赖约束 vllm>=0.4.1、faiss-cpu=1.8.0、faiss-gpu=1.8.0（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Windows、macOS、CUDA/ROCm、纯 CPU 可跑（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`datasets`、`base58`、`nltk`、`numpy`、`langid`、`openai`、`peft`、`PyYAML`、`rank_bm25`、`rouge`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：pip install flashrag-dev --pre ｜ Or you can clone it from Github and install (requires Python 3.10+):；README 佐证：pip install flashrag-dev --pre ｜ Or you can clone it from Github and install (requires Python 3.10+):（✅README）

#### 25. semchunk

- **仓库**：https://github.com/isaacus-dev/semchunk ｜ **许可**：MIT ｜ **星标**：⭐ 673
- **最近更新**：2026-06-13（189 天前，停更风险）
- **状态**：停更189天
- **能力点**：D2 ｜ **归属**：D · RAG 框架、编排与文档解析 › RAG 框架与编排
- **项目详情**：A fast, lightweight and easy-to-use Python library for splitting text into semantically meaningful chunks.
- **核心能力特点**：能力拆解：D2 模板化分块：文本分块库：按任意分词器计量块长，用层级算法尽量保留局部语义，支持块重叠与偏移，也可接入模型做增强分块。｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

#### 26. text-splitter

- **仓库**：https://github.com/benbrandt/text-splitter ｜ **许可**：MIT ｜ **星标**：⭐ 646
- **最近更新**：2026-12-17（2 天前，活跃）
- **状态**：活跃
- **能力点**：D2 ｜ **归属**：D · RAG 框架、编排与文档解析 › RAG 框架与编排
- **项目详情**：Split text into semantic chunks, up to a desired chunk size. Supports calculating length by characters and tokens, and is callable from Rust and Python.
- **核心能力特点**：能力拆解：D2 模板化分块：文本切分库：以字符数或分词器计数控制块大小，尽量在语义合理处断开，支持长度区间与 Markdown 结构，并提供 Python 绑定。｜吸收路径：🅰
- **开发环境**：cargo（Rust 工具链） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

<a id="grp-k2b"></a>
### 中文文本预处理与分词（5 项）

> 分块与检索的前置件：中文分词、纠错、标准化、简历/文档结构化。能力码 **D1 文档解析 / D2 分块** 的上游件，**中文场景漏掉这层会直接拉低召回**。

#### 1. HanLP

- **仓库**：https://github.com/hankcs/HanLP ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 36.5k（较 11-20 +8）
- **最近更新**：2026-11-07（42 天前）
- **状态**：活跃
- **能力点**：D1 ｜ **归属**：D · RAG 框架、编排与文档解析 › RAG 框架与编排
- **项目详情**：中文分词 词性标注 命名实体识别 依存句法分析 成分句法分析 语义依存分析 语义角色标注 指代消解 风格转换 语义相似度 新词发现 关键词短语提取 自动摘要 文本分类聚类 拼音简繁转换 自然语言处理
- **核心能力特点**：能力拆解：D1 中文NLP｜吸收路径：🅰🇨🇳
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：>=3.6；依赖约束 toposort==1.5、transformers>=4.1.1、sentencepiece>=0.1.91（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、跨平台（OS Independent）、Windows、macOS（✅实测（CI 矩阵） + ✅实测（仓库 pyproject.toml 平台分类器） + 📘文档）
- **运行环境 · 依赖项**：`termcolor`、`nvidia-ml-py`、`toposort==1.5`、`transformers>=4.1.1`、`sentencepiece>=0.1.91`、`torch>=1.6.0`、`hanlp-common>=0.0.24`、`hanlp-trie>=0.0.4`、`hanlp-downloader`、`hanlp-common`、`hanlp-trie`、`sentencepiece`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：仅数KB，适合敏捷开发、移动APP等场景。简单易用，无需GPU配环境，秒速安装。语料更多、模型更大、精度更高，**强烈推荐**。服务器GPU算力有限，匿名用户配额较少，建议申请**免费公益**API秘钥auth（https://bbs.hanlp.com/t/hanlp2-1-restful-api/53）。 ｜ pip install hanlp_restful；PyPI 官方包 hanlp 2.1.7（pip/uv 安装）；README 佐证：仅数KB，适合敏捷开发、移动APP等场景。简单易用，无需GPU配环境，秒速安装。语料更多、模型更大、精度更高，**强烈推荐**。服务器GPU算力有限，匿名用户配额较少，建议申请**免费公益**API秘钥auth（https://bbs.hanlp.com/t/hanlp2-1-restful-api/53）。 ｜ pip install hanlp_restful（✅README + ✅实测（PyPI））

#### 2. jieba

- **仓库**：https://github.com/fxsjy/jieba ｜ **许可**：MIT ｜ **星标**：⭐ 35.3k（较 11-20 +12）
- **最近更新**：2024-08-21（850 天前，停更风险）
- **状态**：停更850天 ｜ ⚠️ 事实标准停更
- **能力点**：D2 ｜ **归属**：D · RAG 框架、编排与文档解析 › RAG 框架与编排
- **项目详情**：结巴中文分词
- **核心能力特点**：能力拆解：D2 中文分词｜吸收路径：🅰🇨🇳
- **历史体检结论**：中文分词的事实标准，已无活跃迭代；替代看 HanLP / 结巴
- **开发环境**：pip / uv / conda（PyPI 包 `jieba`） ｜ **版本要求**：依赖约束 paddlepaddle-tiny==1.6.1（✅README（依赖版本约束））
- **运行环境 · 系统平台**：跨平台（OS Independent）、Windows、Linux、Android、iOS（✅实测（仓库 pyproject.toml 平台分类器） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：全自动安装：easy_install jieba 或者 pip install jieba / pip3 install jieba ｜ 如果需要使用paddle模式下的分词和词性标注功能，请先安装paddlepaddle-tiny，pip install paddlepaddle-tiny==1.6.1。；PyPI 官方包 jieba 0.42.1（pip/uv 安装）；README 佐证：全自动安装：easy_install jieba 或者 pip install jieba / pip3 install jieba ｜ 如果需要使用paddle模式下的分词和词性标注功能，请先安装paddlepaddle-tiny，pip install paddlepaddle-tiny==1.6.1。（✅README + ✅实测（PyPI））

#### 3. PaddleNLP

- **仓库**：https://github.com/PaddlePaddle/PaddleNLP ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 13.0k（较 11-20 +1）
- **最近更新**：2026-05-23（210 天前，停更风险）
- **状态**：停更210天 ｜ ⚠️ 维持
- **能力点**：D1 ｜ **归属**：D · RAG 框架、编排与文档解析 › RAG 框架与编排
- **项目详情**：Easy-to-use and powerful LLM and SLM library with awesome model zoo.
- **核心能力特点**：能力拆解：D1 中文任务/信息抽取｜吸收路径：🅰🇨🇳
- **历史体检结论**：中文 NLP 工具箱仍可用，主干已随 Paddle 迁移
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.10；依赖约束 paddlenlp==3.0.0b4（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、CUDA/ROCm（✅实测（CI 工作流） + ✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`aistudio-sdk`、`datasets`、`dill`、`huggingface-hub`、`multiprocess`、`onnx`、`protobuf`、CUDA/ROCm 加速环境（✅实测（PyPI requires_dist） + 📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 registry.baidubce.com/paddlepaddle/fastdeploy:llm-base-gcc12.3-cuda11.8-cudnn8-nccl2.15.5、registry.baidubce.com/paddlepaddle/fastdeploy:llm-base-gcc12.3-cuda12.4-cudnn9-nccl2.15.5）；镜像含 CUDA 运行时；README 佐证：支持英伟达 GPU、昆仑 XPU、昇腾 NPU、燧原 GCU 和海光 DCU 等多个硬件的大模型和自然语言理解模型训练和推理，套件接口支持硬件快速切换，大幅降低硬件切换研发成本。 ｜ pip install --upgrade paddlenlp==3.0.0b4；PyPI 官方包 paddlenlp 2.8.1（pip/uv 安装）；README 佐证：支持英伟达 GPU、昆仑 XPU、昇腾 NPU、燧原 GCU 和海光 DCU 等多个硬件的大模型和自然语言理解模型训练和推理，套件接口支持硬件快速切换，大幅降低硬件切换研发成本。 ｜ pip install --upgrade paddlenlp==3.0.0b4（✅README + ✅实测（Dockerfile） + ✅实测（PyPI） + ✅实测（仓库 Dockerfile））

#### 4. open-resume

- **仓库**：https://github.com/xitanggg/open-resume ｜ **许可**：AGPL-3.0 ｜ **星标**：⭐ 9.0k（较 11-20 +5）
- **最近更新**：2024-10-29（781 天前，停更风险）
- **状态**：停更781天 ｜ ❌ 维持
- **能力点**：B8 D1 ｜ **归属**：D · RAG 框架、编排与文档解析 › RAG 框架与编排
- **项目详情**：OpenResume is a powerful open-source resume builder and resume parser. https://open-resume.com/
- **核心能力特点**：能力拆解：D1/B8 ❌ 简历解析｜吸收路径：—
- **历史体检结论**：简历构建场景，可换用任意前端方案
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Linux、容器化（✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`@heroicons/react@^2.0.18`、`@react-pdf/renderer@^3.1.10`、`@reduxjs/toolkit@^1.9.5`、`@types/node@20.2.5`、`@types/react@18.2.7`、`@types/react-dom@18.2.4`、`@vercel/analytics@^1.0.1`、`autoprefixer@10.4.14`、`eslint@8.41.0`、`eslint-config-next@13.4.4`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 node:18-alpine）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：3. Install the dependency npm install ｜ 4. Start the container docker run -p 3000:3000 open-resume；README 佐证：3. Install the dependency npm install ｜ 4. Start the container docker run -p 3000:3000 open-resume（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

#### 5. pycorrector

- **仓库**：https://github.com/shibing624/pycorrector ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 6.5k（较 11-20 +3）
- **最近更新**：2026-07-25（147 天前）
- **状态**：活跃
- **能力点**：D1 ｜ **归属**：D · RAG 框架、编排与文档解析 › RAG 框架与编排
- **项目详情**：pycorrector is a toolkit for text error correction. 文本纠错，实现了Kenlm，T5，MacBERT，ChatGLM3，Qwen2.5等模型应用在纠错场景，开箱即用。
- **核心能力特点**：能力拆解：D1 中文纠错｜吸收路径：🅰🇨🇳
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：>=3.6；依赖约束 modelscope==1.16.0、fairseq==0.12.2（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、Windows、跨平台（OS Independent）、容器化（✅实测（CI 矩阵） + ✅实测（仓库 pyproject.toml 平台分类器） + 📘文档）
- **运行环境 · 依赖项**：`jieba`、`pypinyin`、`transformers`、`datasets`、`numpy`、`pandas`、`six`、`loguru`、`pyahocorasick`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 nikolaik/python-nodejs:python3.8-nodejs20）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：HuggingFace demo: https://huggingface.co/spaces/shibing624/pycorrector ｜ GPU：Tesla V100，显存 32 GB；PyPI 官方包 pycorrector 1.1.4（pip/uv 安装）；README 佐证：HuggingFace demo: https://huggingface.co/spaces/shibing624/pycorrector ｜ GPU：Tesla V100，显存 32 GB（✅README + ✅实测（Dockerfile） + ✅实测（PyPI） + ✅实测（仓库 Dockerfile））

<a id="grp-k2c"></a>
### OCR 引擎与识别模型（26 项）

> 两条 OCR 路线合看：**传统引擎与 Tesseract 生态**（内存小、免 GPU、可离线训练定制，对应《开源OCR方案跟踪》§A）＋ **深度学习工具箱**（DB/PSE 检测 + 方向分类 + CRNN/SVTR/ABINet 识别，可训练流水线，§B；中文/东亚场景主力，也是自研 OCR 的训练起点）。**选型要点**：能训练、要精度走深度学习；只求便宜与离线跑走传统引擎。

#### 1. PaddleOCR

- **仓库**：https://github.com/PaddlePaddle/PaddleOCR ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 93.2k（较 11-20 +299）
- **最近更新**：2026-09-16（94 天前）
- **状态**：专项来源 OCR
- **能力点**：D1 ｜ **归属**：D · RAG 框架、编排与文档解析 › OCR 引擎与识别模型
- **项目详情**：版面 + 表格结构 + 单元格 OCR → HTML/Markdown/Excel，支持无线表、跨页表
- **核心能力特点**：中文报表/公文场景表格还原最省心的开源项；能力拆解：D1/H 系 OCR｜吸收路径：🅰🇨🇳
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.8–3.13（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、CUDA/ROCm、Windows（✅实测（CI 工作流） + ✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`PyYAML`、`aiohttp`、`paddlex`、`typing-extensions`、CUDA/ROCm 加速环境（✅实测（PyPI requires_dist） + 📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 paddleocr-vl-api、paddleocr-vl-pipeline、paddleocr-vlm-server）；镜像含 CUDA 运行时；README 佐证：**One-Click Deployment**: Supports various hardware backends (NVIDIA GPU, Intel CPU, Kunlunxin XPU, and diverse AI Accelerators). ｜ **Specialized scenarios**: Major improvements in digital displays, dot-matrix characters, tire prints, and industrial text recognition.；PyPI 官方包 paddleocr 3.7.0（pip/uv 安装）；README 佐证：**One-Click Deployment**: Supports various hardware backends (NVIDIA GPU, Intel CPU, Kunlunxin XPU, and diverse AI Accelerators). ｜ **Specialized scenarios**: Major improvements in digital displays, dot-matrix characters, tire prints, and industrial text recognition.（✅README + ✅实测（Dockerfile） + ✅实测（PyPI） + ✅实测（仓库 compose 文件））

#### 2. tesseract-ocr/tesseract

- **仓库**：https://github.com/tesseract-ocr/tesseract ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 77.7k
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：专项来源 OCR
- **能力点**：D1 ｜ **归属**：D · RAG 框架、编排与文档解析 › OCR 引擎与识别模型
- **项目详情**：C++ 引擎，LSTM（--oem 1）+ legacy；hOCR/TXT/TSV/PDF 输出；100+ 语言包；PSM 版面假设可配
- **核心能力特点**：生态最成熟、跨平台、内存约 250MB，嵌入式与批处理首选；中文默认参数需调（--psm 6 + 预处理）约 5-8 个点提升；能力拆解：D1 C++ 引擎，LSTM（--oem 1）+ legacy｜吸收路径：🅰
- **开发环境**：CMake + C++ 编译器 ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux、Windows（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

#### 3. naptha/tesseract.js

- **仓库**：https://github.com/naptha/tesseract.js ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 38.9k
- **最近更新**：2026-05-17（216 天前，停更风险）
- **状态**：停更216天 ｜ 专项来源 OCR
- **能力点**：D1 ｜ **归属**：D · RAG 框架、编排与文档解析 › OCR 引擎与识别模型
- **项目详情**：WASM 版 Tesseract，浏览器/Node 直接跑，无需服务端
- **核心能力特点**：纯前端离线识别、隐私友好；适合小工具、网页取字；大图吞吐不如原生；能力拆解：D1 WASM 版 Tesseract｜吸收路径：🅰
- **开发环境**：Node.js + npm/pnpm（npm 包 `tesseract.js`） ｜ **版本要求**：Node.js ≥14（✅实测（README 安装说明））
- **运行环境 · 系统平台**：Linux、浏览器/Web、WebAssembly（✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`bmp-js@^0.1.0`、`idb-keyval@^6.2.0`、`is-url@^1.2.4`、`node-fetch@^2.6.9`、`opencollective-postinstall@^2.0.3`、`tesseract.js-core@^7.0.0`、`wasm-feature-detect@^1.8.0`、`zlibjs@^0.3.1`、`@babel/core`、`@babel/eslint-parser`、`bmp-js`、`idb-keyval`（✅实测（npm dependencies） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：Tesseract.js works with a <script> tag via local copy or CDN, with webpack via npm and on Node.js with npm/yarn. ｜ npm install tesseract.js；npm 包 tesseract.js 7.0.0；浏览器端使用；README 佐证：Tesseract.js works with a <script> tag via local copy or CDN, with webpack via npm and on Node.js with npm/yarn. ｜ npm install tesseract.js（✅README + ✅实测（npm） + 📘文档）

#### 4. ocrmypdf/OCRmyPDF

- **仓库**：https://github.com/ocrmypdf/OCRmyPDF ｜ **许可**：MPL-2.0 ｜ **星标**：⭐ 35.4k
- **最近更新**：2026-11-25（24 天前，活跃）
- **状态**：专项来源 OCR
- **能力点**：D1 ｜ **归属**：D · RAG 框架、编排与文档解析 › OCR 引擎与识别模型
- **项目详情**：CLI/Python 库；给扫描 PDF 叠加不可见文字层，内置旋转矫正、去噪、降采样、并行、线性化
- **核心能力特点**：扫描件可检索化事实标准；不改变原视觉内容、体积小；配合 Tesseract/其他引擎，归档/法务/图书馆场景默认方案；能力拆解：D1 CLI/Python 库｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 hatchling ｜ **版本要求**：>=3.11（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、Windows、macOS、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`authors`、`classifiers`、`keywords`、`fpdf2`、`img2pdf`、`packaging`、`pdfminer.six`、`fpdf2`、`img2pdf`、`packaging`、`pdfminer-six`、`pikepdf`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 ocrmypdf）；README 佐证：Linux, Windows, macOS and FreeBSD are supported. Docker images are also available, for both x64 and ARM. ｜ Windows Subsystem for Linux   | apt install ocrmypdf      |；PyPI 官方包 ocrmypdf 17.14.2（pip/uv 安装）；README 佐证：Linux, Windows, macOS and FreeBSD are supported. Docker images are also available, for both x64 and ARM. ｜ Windows Subsystem for Linux   | apt install ocrmypdf      |（✅README + ✅实测（PyPI） + ✅实测（仓库 compose 文件））

#### 5. JaidedAI/EasyOCR

- **仓库**：https://github.com/JaidedAI/EasyOCR ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 30.2k
- **最近更新**：2026-11-13（36 天前）
- **状态**：专项来源 OCR
- **能力点**：D1 ｜ **归属**：D · RAG 框架、编排与文档解析 › OCR 引擎与识别模型
- **项目详情**：PyTorch CRNN(CRAFT 检测 + recognition)，80+ 语言/几乎所有主流文字体系，paragraph=True 直出段落
- **核心能力特点**：上手最快（两行代码）、小语种覆盖广，适合 Demo 与多语种书籍扫描；CPU 上又慢又吃内存（1.2GB+），中文整行易串字，生产批量不如 Paddle/Rapid；能力拆解：D1 PyTorch CRNN(CRAFT 检测 + recognition)｜吸收路径：🅰
- **开发环境**：pip / uv / conda（PyPI 包 `easyocr`） ｜ **版本要求**：依赖约束 detail=1（✅README（依赖版本约束））
- **运行环境 · 系统平台**：容器化、纯 CPU 可跑（📘文档）
- **运行环境 · 依赖项**：`torch`、`torchvision`、`opencv-python-headless`、`scipy`、`numpy`、`Pillow`、`scikit-image`、`python-bidi`、`PyYAML`、`Shapely`、`torchvision`、CUDA/ROCm 加速环境（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 docker.io/pytorch/pytorch）；README 佐证：pip install easyocr ｜ pip install git+https://github.com/JaidedAI/EasyOCR.git；PyPI 官方包 easyocr 1.7.2（pip/uv 安装）；README 佐证：pip install easyocr ｜ pip install git+https://github.com/JaidedAI/EasyOCR.git（✅README + ✅实测（PyPI） + ✅实测（仓库 Dockerfile））

#### 6. surya

- **仓库**：https://github.com/datalab-to/surya ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 21.6k（较 11-20 +15）
- **最近更新**：2026-11-13（36 天前）
- **状态**：专项来源 OCR
- **能力点**：C9 D1 ｜ **归属**：D · RAG 框架、编排与文档解析 › OCR 引擎与识别模型
- **项目详情**：表格检测、结构识别、阅读次序，含 HTML 输出
- **核心能力特点**：复杂表头、合并单元格、跨页拼表的现代替代；能力拆解：D1/C9 OCR 行模型｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 hatchling ｜ **版本要求**：>=3.10,<4；依赖约束 mlx-vlm==0.7.10（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、CUDA/ROCm、macOS（✅实测（CI 工作流） + ✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`license`、`authors`、`keywords`、`pydantic`、`pydantic-settings`、`python-dotenv`、`pillow`、`pypdfium2`、`filetype`、`click`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：Try Datalab's Managed Platform ｜ Our managed platform uses Surya, our highest accuracy model Chandra（https://github.com/datalab-to/chandra）, and other models.；需配置 API Key/环境变量；README 佐证：Try Datalab's Managed Platform ｜ Our managed platform uses Surya, our highest accuracy model Chandra（https://github.com/datalab-to/chandra）, and other models.（✅README + 📘文档）

#### 7. tesseract-ocr/tessdata

- **仓库**：https://github.com/tesseract-ocr/tessdata ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 7.7k
- **最近更新**：2024-03-09（1015 天前，停更风险）
- **状态**：停更1015天 ｜ 专项来源 OCR
- **能力点**：D1 ｜ **归属**：D · RAG 框架、编排与文档解析 › OCR 引擎与识别模型
- **项目详情**："best" LSTM + legacy 官方语言包合集（另有 tessdata_fast / tessdata_best 两个仓库）
- **核心能力特点**：精度/速度取舍时按需选包；中文需自行放置 chi_sim.traineddata 并设 TESSDATA_PREFIX；能力拆解：D1 "best" LSTM + legacy 官方语言包合集（另有 tessda｜吸收路径：🅰
- **开发环境**：无可运行环境（资源/文档仓库） ｜ **版本要求**：未检出（资源清单与教程基准类：资源清单/教程/基准/数据包，无运行环境（不需安装与部署）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：资源清单与教程基准类）
- **运行环境 · 系统平台**：Linux（📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：tessdata_fast files are the ones packaged for Debian and Ubuntu.；README 佐证：tessdata_fast files are the ones packaged for Debian and Ubuntu.（✅README）

#### 8. mindee/doctr

- **仓库**：https://github.com/mindee/doctr ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 6.4k
- **最近更新**：2026-11-24（25 天前，活跃）
- **状态**：专项来源 OCR
- **能力点**：D1 ｜ **归属**：D · RAG 框架、编排与文档解析 › OCR 引擎与识别模型
- **项目详情**：检测/识别解耦（DBNet/SAN/…），直出带坐标结构化 JSON，官方文档化训练流程，纯 PyTorch/TF
- **核心能力特点**：做 KIE（关键信息抽取）预处理的干净抽象；工程 API 清晰、测试充分；语言以拉丁/西里尔等为主，中文生态弱于 PP-OCR；能力拆解：D1 检测/识别解耦（DBNet/SAN/…）｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.11.0,<4（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、容器化、CUDA/ROCm（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`authors`、`maintainers`、`license-files`、`keywords`、`classifiers`、`dynamic`、`torch`、`torchvision`、`onnx`、`numpy`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 web）；镜像含 CUDA 运行时；README 佐证：Python 3.11 (or higher) and pip（https://pip.pypa.io/en/stable/） are required to install docTR. ｜ pip install python-doctr；README 佐证：Python 3.11 (or higher) and pip（https://pip.pypa.io/en/stable/） are required to install docTR. ｜ pip install python-doctr（✅README + ✅实测（Dockerfile） + ✅实测（仓库 compose 文件））

#### 9. madmaze/pytesseract

- **仓库**：https://github.com/madmaze/pytesseract ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 6.4k
- **最近更新**：2026-11-02（47 天前）
- **状态**：专项来源 OCR
- **能力点**：D1 ｜ **归属**：D · RAG 框架、编排与文档解析 › OCR 引擎与识别模型
- **项目详情**：Python 封装，image_to_data/box/strings/json
- **核心能力特点**：最省事的 Tesseract 入口，进程内调用避免 CLI 开销；能力拆解：D1 Python 封装｜吸收路径：🅰
- **开发环境**：pip / uv / conda（PyPI 包 `pytesseract`） ｜ **版本要求**：>=3.8（✅实测（PyPI requires_python））
- **运行环境 · 系统平台**：Linux、Windows、macOS（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`pre-commit`、`pytest`、`Pillow`、`packaging`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：:target: https://anaconda.org/conda-forge/pytesseract ｜ :alt: Conda release；PyPI 官方包 pytesseract 0.3.13（pip/uv 安装）；README 佐证：:target: https://anaconda.org/conda-forge/pytesseract ｜ :alt: Conda release（✅README + ✅实测（PyPI））

#### 10. PaddlePaddle/PaddleX

- **仓库**：https://github.com/PaddlePaddle/PaddleX ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 6.3k
- **最近更新**：2026-11-25（24 天前，活跃）
- **状态**：专项来源 OCR
- **能力点**：D1 ｜ **归属**：D · RAG 框架、编排与文档解析 › OCR 引擎与识别模型
- **项目详情**：低代码全流程训练/压缩/部署套件，OCR（检测、识别、版面、表格）为其一条产线，可导出 ONNX 并一键 serving
- **核心能力特点**：想把 OCR 变成"自己数据上能训的东西"时的配套底座；比直接改 PaddleOCR 源码可维护；能力拆解：D1 低代码全流程训练/压缩/部署套件｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.8；依赖约束 paddlepaddle==3.3.0、paddlepaddle-gpu==3.3.0（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、CUDA/ROCm、Windows（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`PyYAML`、`aistudio-sdk`、`modelscope`、`numpy`、`pandas`、`pydantic`、CUDA/ROCm 加速环境（✅实测（PyPI requires_dist） + 📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 nvcr.io/nvidia/cuda@sha256:03681bbd11fea044ff3e3a5d65e190a6f935af30c56e03e740b27e4563f61e0f、python:3.10）；镜像含 CUDA 运行时；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：🔧 **主流硬件高效支持**：支持英伟达 GPU、昆仑芯、昇腾和寒武纪等**多种主流硬件**的无缝切换，确保高效运行。 ｜ **高性能推理支持 CUDA 12，可使用 Paddle Inference、ONNX Runtime 后端推理。**；PyPI 官方包 paddlex 3.7.2（pip/uv 安装）；README 佐证：🔧 **主流硬件高效支持**：支持英伟达 GPU、昆仑芯、昇腾和寒武纪等**多种主流硬件**的无缝切换，确保高效运行。 ｜ **高性能推理支持 CUDA 12，可使用 Paddle Inference、ONNX Runtime 后端推理。**（✅README + ✅实测（Dockerfile） + ✅实测（PyPI） + ✅实测（仓库 Dockerfile））

#### 11. open-mmlab/mmocr

- **仓库**：https://github.com/open-mmlab/mmocr ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 4.7k
- **最近更新**：2024-11-27（752 天前，停更风险）
- **状态**：停更752天 ｜ 专项来源 OCR
- **能力点**：D1 ｜ **归属**：D · RAG 框架、编排与文档解析 › OCR 引擎与识别模型
- **项目详情**：OpenMMLab 文字detector/recognizer/表格/SOD 全家桶（含 ABCNet、TextFlow、OCRMask-RCNN 等）
- **核心能力特点**：研究/复现算法的最佳脚手架；已进入维护期，新项目建议用 PaddleOCR/Ultralytics 系；能力拆解：D1 OpenMMLab 文字detector/recognizer/表格/SOD｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.7–3.9；依赖约束 python=3.8、pytorch=1.10、cudatoolkit=11.3（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Windows、跨平台（OS Independent）、CUDA/ROCm（✅实测（CI 矩阵） + ✅实测（仓库 pyproject.toml 平台分类器） + 📘文档）
- **运行环境 · 依赖项**：`albumentations`、`numpy`、`pyclipper`、`torch`、`docutils`、`markdown`、`myst-parser`、`sphinx`、`sphinx-tabs`、`sphinx_copybutton`、`opencv-python`、`rapidfuzz`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 pytorch/pytorch:${PYTORCH}-cuda${CUDA}-cudnn${CUDNN}-devel）；镜像含 CUDA 运行时；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：<b><font size="5">OpenMMLab platform</font></b> ｜ <a href="https://platform.openmmlab.com">；PyPI 官方包 mmocr 1.0.1（pip/uv 安装）；README 佐证：<b><font size="5">OpenMMLab platform</font></b> ｜ <a href="https://platform.openmmlab.com">（✅README + ✅实测（Dockerfile） + ✅实测（PyPI） + ✅实测（仓库 Dockerfile））

#### 12. clovaai/CRAFT-pytorch

- **仓库**：https://github.com/clovaai/CRAFT-pytorch ｜ **许可**：MIT ｜ **星标**：⭐ 3.4k
- **最近更新**：2024-07-16（886 天前，停更风险）
- **状态**：停更886天 ｜ 专项来源 OCR
- **能力点**：D1 ｜ **归属**：D · RAG 框架、编排与文档解析 › OCR 引擎与识别模型
- **项目详情**：字符级区域敏感度图文本检测（多方向、手写友好）
- **核心能力特点**：常作自研流水线的检测前端（EasyOCR/keras-ocr 都内置）；官方仓库仅作论文实现，已停更；能力拆解：D1 字符级区域敏感度图文本检测（多方向、手写友好）｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：`torch`、`torchvision`、`opencv-python`、`scikit-image`、`scipy`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：pip install -r requirements.txt ｜  (with python 3.7)；README 佐证：pip install -r requirements.txt ｜ (with python 3.7)（✅README）

#### 13. deepdoctection/deepdoctection

- **仓库**：https://github.com/deepdoctection/deepdoctection ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 3.3k
- **最近更新**：2026-11-14（35 天前）
- **状态**：专项来源 OCR
- **能力点**：D1 ｜ **归属**：D · RAG 框架、编排与文档解析 › OCR 引擎与识别模型
- **项目详情**：文档 AI 流水线编排：可插组合布局分析（LayoutLMv3/DETR）、OCR（Tesseract/doctr/Paddle）、表格、图像抽取，模型注册表
- **核心能力特点**：做"复杂文档结构化"的胶水层很成熟（银行单据、发票）；配置式上手门槛偏高；能力拆解：D1 文档 AI 流水线编排：可插组合布局分析（LayoutLMv3/DETR）、｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.10（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、CUDA/ROCm、Windows（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`dd-core`、`huggingface_hub`、CUDA/ROCm 加速环境（✅实测（PyPI requires_dist） + 📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 dd-gpu）；镜像含 CUDA 运行时；README 佐证：Support for many more fine-tuned models from the Huggingface Hub (Bert, RobertA, LayoutLM, LiLT, ...) ｜ **Transformers**（https://github.com/huggingface/transformers）,；PyPI 官方包 deepdoctection 1.4.0（pip/uv 安装）；README 佐证：Support for many more fine-tuned models from the Huggingface Hub (Bert, RobertA, LayoutLM, LiLT, ...) ｜ **Transformers**（https://github.com/huggingface/transformers）,（✅README + ✅实测（Dockerfile） + ✅实测（PyPI） + ✅实测（仓库 compose 文件））

#### 14. otiai10/gosseract

- **仓库**：https://github.com/otiai10/gosseract ｜ **许可**：MIT ｜ **星标**：⭐ 3.1k
- **最近更新**：2026-01-16（337 天前，停更风险）
- **状态**：停更337天 ｜ 专项来源 OCR
- **能力点**：D1 ｜ **归属**：D · RAG 框架、编排与文档解析 › OCR 引擎与识别模型
- **项目详情**：Go binding，Docker 化部署成熟
- **核心能力特点**：给 Go 微服务加 OCR 能力的主流选择；能力拆解：D1 Go binding｜吸收路径：🅰
- **开发环境**：go modules ｜ **版本要求**：Go ≥1.21（✅实测（仓库 go.mod））
- **运行环境 · 系统平台**：Linux、Windows、服务端、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`github.com/otiai10/mint`（✅实测（仓库 go.mod））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 golang:latest）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：brew install tesseract ｜ Linux (Debian/Ubuntu)；README 佐证：brew install tesseract ｜ Linux (Debian/Ubuntu)（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

#### 15. sirfz/tesserocr

- **仓库**：https://github.com/sirfz/tesserocr ｜ **许可**：MIT ｜ **星标**：⭐ 2.2k
- **最近更新**：2026-11-12（37 天前）
- **状态**：专项来源 OCR
- **能力点**：D1 ｜ **归属**：D · RAG 框架、编排与文档解析 › OCR 引擎与识别模型
- **项目详情**：Cython 直连 Tesseract API，含 PyTesseract 兼容层
- **核心能力特点**：高频批量调用时比 subprocess 快数倍；需自行编译依赖；能力拆解：D1 Cython 直连 Tesseract API｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.10（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、Windows、Linux / POSIX、macOS（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（仓库 pyproject.toml 平台分类器） + 📘文档）
- **运行环境 · 依赖项**：`setuptools`、`Pillow`、`Cython`、`wheel`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 python:3.6.5-stretch）；README 佐证：Python 3.10+** is required. tesserocr no longer supports Python 2. ｜ $ apt-get install tesseract-ocr libtesseract-dev libleptonica-dev pkg-config；PyPI 官方包 tesserocr 2.13.0（pip/uv 安装）；需源码构建；README 佐证：Python 3.10+** is required. tesserocr no longer supports Python 2. ｜ $ apt-get install tesseract-ocr libtesseract-dev libleptonica-dev pkg-config（✅README + ✅实测（PyPI） + ✅实测（仓库 Dockerfile） + 📘文档）

#### 16. manisandro/gImageReader

- **仓库**：https://github.com/manisandro/gImageReader ｜ **许可**：GPL-3.0 ｜ **星标**：⭐ 2.0k
- **最近更新**：2026-11-15（34 天前）
- **状态**：专项来源 OCR
- **能力点**：D1 ｜ **归属**：D · RAG 框架、编排与文档解析 › OCR 引擎与识别模型
- **项目详情**：（亦见 §A）Tesseract 图形前端，批量页面校对
- **核心能力特点**：人工校对台位；能力拆解：D1 Qt/GTK 图形前端｜吸收路径：🅰
- **开发环境**：CMake + C++ 编译器 ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux、Windows（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 fedora:rawhide）；README 佐证：!Windows（https://raw.githubusercontent.com/manisandro/gImageReader/gh-pages/icons/windows.png） **Windows**: Download from the releases page（https://github.com/manisandro/gImageReader/releases）；README 佐证：!Windows（https://raw.githubusercontent.com/manisandro/gImageReader/gh-pages/icons/windows.png） **Windows**: Download from the releases page（https://github.com/manisandro/gImageReader/releases）（✅README + ✅实测（仓库 Dockerfile））

#### 17. robertknight/ocrs

- **仓库**：https://github.com/robertknight/ocrs ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 1.9k
- **最近更新**：2026-11-08（41 天前）
- **状态**：专项来源 OCR
- **能力点**：D1 ｜ **归属**：D · RAG 框架、编排与文档解析 › OCR 引擎与识别模型
- **项目详情**：纯 Rust OCR 库+CLI（自带模型），无外部 C/C++ 依赖
- **核心能力特点**：需要单二进制、无 GIL、内存安全的场景；体积与速度友好，精度弱于 Paddle 系；能力拆解：D1 纯 Rust OCR 库+CLI（自带模型）｜吸收路径：🅰
- **开发环境**：cargo（crates.io 包 `ocrs`） ｜ **版本要求**：Rust ≥1.56（edition 2021）（✅实测（仓库 Cargo.toml edition=2021））
- **运行环境 · 系统平台**：浏览器/Web（📘文档）
- **运行环境 · 依赖项**：`commander`、`sharp`（✅实测（仓库 package.json dependencies））
- **运行环境 · 部署要求**：README 佐证：Is easy to compile and run across a variety of platforms, including ｜ WebAssembly；README 佐证：Is easy to compile and run across a variety of platforms, including（✅README）

#### 18. Topdu/OpenOCR

- **仓库**：https://github.com/Topdu/OpenOCR ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 1.5k
- **最近更新**：2026-09-21（89 天前）
- **状态**：专项来源 OCR
- **能力点**：D1 ｜ **归属**：D · RAG 框架、编排与文档解析 › OCR 引擎与识别模型
- **项目详情**：DLP 论文驱动工具包，聚焦"General OCR 研究"：端到端（E2E）、版面、公式、KIE 多任务
- **核心能力特点**：学术 baseline 与新算法来源；工业侧更多用作数据集/评测参照；能力拆解：D1 DLP 论文驱动工具包｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.8（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：`license`、`authors`、`maintainers`、`keywords`、`classifiers`、`numpy`、`opencv-python`、`Pillow`、`pyyaml`、`tqdm`、`Pillow`、`opencv-python`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：Trained from scratch on UniRec40M（https://huggingface.co/datasets/topdu/UniRec40M） data without pre-training. ｜ Surpasses Attention-based Encoder-Decoder Methods across challenging scenarios in terms of accuracy and speed；PyPI 官方包 openocr 0.1.0（pip/uv 安装）；README 佐证：Trained from scratch on UniRec40M（https://huggingface.co/datasets/topdu/UniRec40M） data without pre-training. ｜ Surpasses Attention-based Encoder-Decoder Methods across challenging scenarios in terms of accuracy and speed（✅README + ✅实测（PyPI））

#### 19. faustomorales/keras-ocr

- **仓库**：https://github.com/faustomorales/keras-ocr ｜ **许可**：MIT ｜ **星标**：⭐ 1.5k
- **最近更新**：2025-09-22（453 天前，停更风险）
- **状态**：停更453天 ｜ 专项来源 OCR
- **能力点**：D1 ｜ **归属**：D · RAG 框架、编排与文档解析 › OCR 引擎与识别模型
- **项目详情**：打包好的 CRAFT 检测 + Keras CRNN-EffNet 识别，开箱预训练，支持自定义语料迁移
- **核心能力特点**：想自训又嫌 Paddle 重的团队；文档讲清了"数据准备"这条路；能力拆解：D1 打包好的 CRAFT 检测 + Keras CRNN-EffNet 识别｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.8（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：`efficientnet`（✅实测（PyPI requires_dist））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 python:3.7）；README 佐证：pip install git+https://github.com/faustomorales/keras-ocr.git#egg=keras-ocr ｜ pip install keras-ocr；PyPI 官方包 keras-ocr 0.9.3（pip/uv 安装）；README 佐证：pip install git+https://github.com/faustomorales/keras-ocr.git#egg=keras-ocr ｜ pip install keras-ocr（✅README + ✅实测（PyPI） + ✅实测（仓库 Dockerfile））

#### 20. Calamari-OCR/calamari

- **仓库**：https://github.com/Calamari-OCR/calamari ｜ **许可**：GPL-3.0 ｜ **星标**：⭐ 1.2k
- **最近更新**：2026-06-23（179 天前）
- **状态**：专项来源 OCR
- **能力点**：D1 ｜ **归属**：D · RAG 框架、编排与文档解析 › OCR 引擎与识别模型
- **项目详情**：行级 ATR（CNN+BLSTM+CTC）引擎，配套 Kraken/eces 训练生态
- **核心能力特点**：与 Kraken 组成 HTR 组合；已识别行的转写精度高，适合分阶段人工介入；能力拆解：D1 行级 ATR（CNN+BLSTM+CTC）引擎｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.7（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`authors`、`license`、`keywords`、`classifiers`、`dynamic`、`edit_distance`、`h5py`、`importlib_resources`、`lxml`、`python-bidi`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：pip install calamari-ocr；README 佐证：pip install calamari-ocr（✅README）

#### 21. mittagessen/kraken

- **仓库**：https://github.com/mittagessen/kraken ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 1.1k
- **最近更新**：2026-11-21（28 天前，活跃）
- **状态**：专项来源 OCR
- **能力点**：D1 ｜ **归属**：D · RAG 框架、编排与文档解析 › OCR 引擎与识别模型
- **项目详情**：面向历史文献/非拉丁字系的完整工具链：版面分割（binseg）、基线识别（VGSL）、VLBA 混合脚本、训练框架与模型仓库
- **核心能力特点**：古籍、手写、混合文字体系（含藏文/叙利亚文等）最强开源方案；文档化好、可训私有模型；能力拆解：D1 面向历史文献/非拉丁字系的完整工具链：版面分割（binseg）、基线识别（V｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 hatchling ｜ **版本要求**：>=3.10,<3.15（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、macOS（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`dynamic`、`readme`、`authors`、`keywords`、`classifiers`、`jsonschema`、`lxml`、`requests`、`click`、`numpy`、`click`、`htrmopo`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：Kraken can be run on Linux or Mac OS X (both x64 and ARM). Installation is ｜ kraken works both on Linux and Mac OS X and with any python interpreter between；PyPI 官方包 kraken 7.2（pip/uv 安装）；README 佐证：Kraken can be run on Linux or Mac OS X (both x64 and ARM). Installation is ｜ kraken works both on Linux and Mac OS X and with any python interpreter between（✅README + ✅实测（PyPI））

#### 22. otiai10/ocrserver

- **仓库**：https://github.com/otiai10/ocrserver ｜ **许可**：MIT ｜ **星标**：⭐ 771
- **最近更新**：2021-08-05（1962 天前，停更风险）
- **状态**：停更1962天 ｜ 专项来源 OCR
- **能力点**：D1 ｜ **归属**：D · RAG 框架、编排与文档解析 › OCR 引擎与识别模型
- **项目详情**：极简 OCR HTTP API 服务（Tesseract + Docker）
- **核心能力特点**：老的"把 Tesseract 变成 REST"参考实现；已低活跃，仅作参考模板；能力拆解：D1 极简 OCR HTTP API 服务（Tesseract + Docker）｜吸收路径：🅰
- **开发环境**：go modules ｜ **版本要求**：Go ≥1.12（✅实测（仓库 go.mod））
- **运行环境 · 系统平台**：macOS、Linux、服务端、容器化(Docker)、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`github.com/otiai10/gosseract/v2`、`github.com/otiai10/marmoset`、`github.com/otiai10/mint`、`golang.org/x/crypto`、`golang.org/x/net`、`github.com/otiai10/gosseract/v2`、`github.com/otiai10/marmoset`、`github.com/otiai10/mint`（✅实测（go.mod require） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 web）；README 佐证：% docker run -p 8080:8080 otiai10/ocrserver ｜ % docker-compose up；Go module v0.0.0-20210529085133-e41110606c8d（go install）；README 佐证：% docker run -p 8080:8080 otiai10/ocrserver ｜ % docker-compose up（✅README + ✅实测（Go proxy） + ✅实测（仓库 compose 文件））

#### 23. baudm/parseq

- **仓库**：https://github.com/baudm/parseq ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 749
- **最近更新**：2024-05-29（934 天前，停更风险）
- **状态**：停更934天 ｜ 专项来源 OCR
- **能力点**：D1 ｜ **归属**：D · RAG 框架、编排与文档解析 › OCR 引擎与识别模型
- **项目详情**：ECCV'22 Permuted Autoregressive Sequence 场景文字识别，精度/速度 SOTA 之一，官方训练脚本
- **核心能力特点**：不规则/低质场景文本条识别（路牌、工业铭牌、街景）；单行 STR 精度显著优于 CRNN；能力拆解：D1 ECCV'22 Permuted Autoregressive Sequen｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.9；依赖约束 Python>=3.9、PyTorch>=2.0.、trainer.max_epochs=20（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：CUDA/ROCm（📘文档）
- **运行环境 · 依赖项**：`authors`、`dynamic`、`antlr4-python3-runtime`、`fvcore`、`hydra-core`、`iopath`、`numpy`、`omegaconf`、`packaging`、`pillow`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：An interactive Gradio demo（https://huggingface.co/spaces/baudm/PARSeq-OCR） hosted at Hugging Face is available. The pretrained weights released here are used for the demo. ｜ Requires Python >= 3.9 and PyTorch >= 2.0. The default requirements files will install the latest versions of the dependencies (as of February 22, 2024).；README 佐证：An interactive Gradio demo（https://huggingface.co/spaces/baudm/PARSeq-OCR） hosted at Hugging Face is available. The pretrained weights released here are used for the demo. ｜ Requires Python >= 3.9 and PyTorch >= 2.0. The default requirements files will install the latest versions of the dependencies (as of February 22, 2024).（✅README）

#### 24. tesseract-ocr/tesstrain

- **仓库**：https://github.com/tesseract-ocr/tesstrain ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 723
- **最近更新**：2025-04-18（610 天前，停更风险）
- **状态**：停更610天 ｜ 专项来源 OCR
- **能力点**：D1 ｜ **归属**：D · RAG 框架、编排与文档解析 › OCR 引擎与识别模型
- **项目详情**：官方 LSTM 微调训练管线（Makefile + textimg/wordlist 合成数据）
- **核心能力特点**：定制行业字体、票据版式的正确姿势；比自研 CRNN 成本低得多；能力拆解：D1 官方 LSTM 微调训练管线（Makefile + textimg/word｜吸收路径：🅰
- **开发环境**：pip / uv / conda（PyPI 包 `tesstrain`） ｜ **版本要求**：<4,>=3.9（✅实测（PyPI requires_python））
- **运行环境 · 系统平台**：Windows（📘文档）
- **运行环境 · 依赖项**：`Pillow`、`python-bidi`、`matplotlib`、`pandas`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：Windows（#windows） ｜ 4. Install winget/Windows Package Manager（https://github.com/microsoft/winget-cli/releases/） and then run winget install ezwinports.make and winget install wget to install missing tools.；PyPI 官方包 tesstrain 0.2.0（pip/uv 安装）；README 佐证：Windows（#windows） ｜ 4. Install winget/Windows Package Manager（https://github.com/microsoft/winget-cli/releases/） and then run winget install ezwinports.make and winget install wget to install missing tools.（✅README + ✅实测（PyPI））

#### 25. privatenumber/mac-ocr

- **仓库**：https://github.com/privatenumber/mac-ocr ｜ **许可**：MIT ｜ **星标**：⭐ 556
- **最近更新**：2026-10-17（63 天前）
- **状态**：专项来源 OCR
- **能力点**：D1 ｜ **归属**：D · RAG 框架、编排与文档解析 › OCR 引擎与识别模型
- **项目详情**：调用 Apple Vision 框架的 macOS CLI，图片→文本、生成可检索 PDF
- **核心能力特点**：系统级识别引擎，零模型下载、极快；macOS 归档脚本首选；能力拆解：D1 调用 Apple Vision 框架的 macOS CLI｜吸收路径：🅰
- **开发环境**：Node.js + npm/pnpm（npm 包 mac-ocr） ｜ **版本要求**：Node.js >=22（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：macOS、Apple 生态、命令行工具（✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`@types/node`、`clean-pkg-json`、`fs-fixture`、`lintroll`、`manten`、`pkgroll`、`skills-npm`、`typescript`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：A macOS command-line tool that reads text from images and PDFs, and creates searchable PDFs.<br> ｜ npm install -g mac-ocr；npm 包 mac-ocr 1.2.1；README 佐证：A macOS command-line tool that reads text from images and PDFs, and creates searchable PDFs.<br> ｜ npm install -g mac-ocr（✅README + ✅实测（npm））

#### 26. UB-Mannheim/escriptorium

- **仓库**：https://github.com/UB-Mannheim/escriptorium ｜ **许可**：附条件许可 ｜ **星标**：⭐ 50
- **最近更新**：2026-11-17（32 天前）
- **状态**：专项来源 OCR
- **能力点**：D1 ｜ **归属**：D · RAG 框架、编排与文档解析 › OCR 引擎与识别模型
- **项目详情**：手写文本识别（HTR）平台镜像仓库，主库在 GitLab scripta/escriptorium
- **核心能力特点**：图书馆/档案馆端到端 HTR：标注-训练-转写-检索；GitHub 仅镜像，改动请回主仓；能力拆解：D1 手写文本识别（HTR）平台镜像仓库｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：macOS、Linux、CUDA/ROCm、Windows（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`albumentations`、`beautifulsoup4`、`bleach`、`celery`、`channels`、`channels-redis`、`daphne`、`dfine-kraken`、`Django`、`django-cleanup`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 docker.io/library/node:12-alpine、elsdoerfer/exim-sender）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：eScriptorium needs either Linux, macOS or Windows (with WSL).；README 佐证：eScriptorium needs either Linux, macOS or Windows (with WSL).（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

<a id="grp-k2d"></a>
### 轻量与端侧 OCR 工具（18 项）

> 同一能力下的**工程化分支**（原「轻量/端侧/跨语言与专用 OCR」与「轻量/专用/工程化封装的视觉 OCR」合并）：ONNX/原生绑定的免依赖实现、极小参数量端侧模型、验证码/票据/竖排/小语种等专用引擎、桌面封装与 LLM 纠错后处理。**大批量或无 GPU 场景从这组选。**

#### 1. sml2h3/ddddOCR

- **仓库**：https://github.com/sml2h3/ddddocr ｜ **许可**：MIT ｜ **星标**：⭐ 15.0k
- **最近更新**：2026-03-10（284 天前，停更风险）
- **状态**：停更284天 ｜ 专项来源 OCR
- **能力点**：D1 ｜ **归属**：D · RAG 框架、编排与文档解析 › OCR 引擎与识别模型
- **项目详情**："带带弟弟"：通用验证码/短文本 OCR（含算式、滑块、点选），自带训练与批量微调，pip 即装
- **核心能力特点**：版式固定的短字符串识别性价比极高；配合白名单/字符集约束能压到极低误识率；能力拆解：D1 "带带弟弟"：通用验证码/短文本 OCR（含算式、滑块、点选）｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.10；依赖约束 device_id=0（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、Windows、macOS、CUDA/ROCm（✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`license`、`authors`、`classifiers`、`numpy`、`onnxruntime`、`Pillow`、`opencv-python; sys_platform`、`or sys_platform`、`,`、`linux`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 ddddocr-api）；README 佐证：GPU加速（#gpu加速） ｜ 内存占用过高（#内存占用过高）；PyPI 官方包 ddddocr 1.6.1（pip/uv 安装）；README 佐证：内存占用过高（#内存占用过高） ｜ 系统 | CPU | GPU | 最大支持Python版本 | 备注 |（✅README + ✅实测（PyPI） + ✅实测（仓库 compose 文件））

#### 2. DayBreak-u/chineseocr_lite

- **仓库**：https://github.com/DayBreak-u/chineseocr_lite ｜ **许可**：GPL-2.0 ｜ **星标**：⭐ 12.4k
- **最近更新**：2026-05-18（215 天前，停更风险）
- **状态**：停更215天 ｜ 专项来源 OCR
- **能力点**：C5 D1 ｜ **归属**：D · RAG 框架、编排与文档解析 › OCR 引擎与识别模型
- **项目详情**：超轻量中文 OCR：DBNet 1.8M + CRNN 2.5M + AngleNet 378KB ≈ 4.1M 总参数，ncnn/mnn/tnn 端侧推理，支持竖排、身份证、二维码
- **核心能力特点**：手机/POS/摄像头等无 GPU 设备的经典选择；GPL-2.0 + 商用需授权，分发时要评估；能力拆解：D1/C5 超轻量中文 OCR：DBNet 1.8M + CRNN 2.5M + Ang｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.6（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、Windows、macOS、Android（✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`license`、`tornado`、`numpy`、`opencv-python`、`onnxruntime`、`Shapely`、`pyclipper`、`Pillow`、`opencv_python`、`org.jetbrains.kotlin:kotlin-stdlib`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 centos:7.2.1511）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：<a href="#多端-demo">Multi-platform Demo</a> ｜ 轻量级中文 OCR 项目，当前分支以 ONNX Runtime 推理为主，包含 Web 服务、Python 推理代码，以及 C++、JVM、Android、.NET 等多端 Demo。；README 佐证：<a href="#多端-demo">Multi-platform Demo</a> ｜ 轻量级中文 OCR 项目，当前分支以 ONNX Runtime 推理为主，包含 Web 服务、Python 推理代码，以及 C++、JVM、Android、.NET 等多端 Demo。（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

#### 3. RapidOCR

- **仓库**：https://github.com/RapidAI/RapidOCR ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 8.6k（较 11-20 +50）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：专项来源 OCR
- **能力点**：C5 D1 ｜ **归属**：D · RAG 框架、编排与文档解析 › OCR 引擎与识别模型
- **项目详情**：PP-OCR 权重转 ONNX/OpenVINO/PyTorch 的多语言推理套件（Python/C++/Java/C#/JS），无 PaddlePaddle 依赖
- **核心能力特点**：企业落地最省事的中文本地 OCR：一个 wheel/一份 onnx 就跑；跨语言 SDK、可嵌移动端；识别能力跟随 PP-OCR 版本；能力拆解：D1/C5 OCR ONNX｜吸收路径：🅰🇨🇳
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.10（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`Shapely`、`numpy`、`omegaconf`、`opencv-python-headless`、`pyclipper`、`six`、CUDA/ROCm 加速环境（✅实测（PyPI requires_dist） + 📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 mnn、models、onnxruntime-cpu、onnxruntime-gpu、openvino）；镜像含 CUDA 运行时；README 佐证：pip install rapidocr onnxruntime ｜ Or use any engine: onnxruntime-gpu, tensorrt, paddle, openvino, pytorch, mnn；PyPI 官方包 rapidocr 3.10.0（pip/uv 安装）；README 佐证：pip install rapidocr onnxruntime ｜ Or use any engine: onnxruntime-gpu, tensorrt, paddle, openvino, pytorch, mnn（✅README + ✅实测（Dockerfile） + ✅实测（PyPI） + ✅实测（仓库 compose 文件））

#### 4. NMAC427/SwiftOCR

- **仓库**：https://github.com/NMAC427/SwiftOCR ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 4.6k
- **最近更新**：2020-12-13（2197 天前，停更风险）
- **状态**：停更2197天 ｜ 专项来源 OCR
- **能力点**：D1 ｜ **归属**：D · RAG 框架、编排与文档解析 › OCR 引擎与识别模型
- **项目详情**：Swift 早期 OCR 库（CLM 特征 + CNN）
- **核心能力特点**：已长期停更，iOS 侧现在应优先 Vision 框架（mac-ocr / iOS-OCR-Server）；能力拆解：D1 Swift 早期 OCR 库（CLM 特征 + CNN）｜吸收路径：🅰
- **开发环境**：SwiftPM / Xcode ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：iOS、macOS（✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：CUDA/ROCm 加速环境（📘文档）
- **运行环境 · 部署要求**：README 佐证：As of now, SwiftOCR is optimized for recognizing short, one line long alphanumeric codes (e.g. DI4C9CM). We currently support iOS and OS X. ｜ Memory   | 45 MB     | 73 MB     |；README 佐证：As of now, SwiftOCR is optimized for recognizing short, one line long alphanumeric codes (e.g. DI4C9CM). We currently support iOS and OS X. ｜ Memory   | 45 MB     | 73 MB     |（✅README）

#### 5. breezedeus/CnOCR

- **仓库**：https://github.com/breezedeus/CnOCR ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 3.8k
- **最近更新**：2026-07-05（167 天前）
- **状态**：专项来源 OCR
- **能力点**：D1 ｜ **归属**：D · RAG 框架、编排与文档解析 › OCR 引擎与识别模型
- **项目详情**：纯 Python 中英文识别工具包（DNN 模型 + 词典/语言模型后处理），竖排、繁简、单字/行级模型，cnocr --image_dir CLI
- **核心能力特点**：中文小样本、需要"文本级后处理修正"的脚本场景；与 CnSTD（检测/公式检测）配合可组完整流水线；能力拆解：D1 纯 Python 中英文识别工具包（DNN 模型 + 词典/语言模型后处理）｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：>=3.8（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：跨平台（OS Independent）、Windows（✅实测（仓库 pyproject.toml 平台分类器） + 📘文档）
- **运行环境 · 依赖项**：`aiohappyeyeballs`、`aiohttp`、`aiosignal`、`albumentations`、`antlr4-python3-runtime`、`async-timeout`、`attrs`、`certifi`、`charset-normalizer`、`click`、`cnstd`、`pillow`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 --platform=linux/amd64）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：🛀🏻 在线Demo（https://huggingface.co/spaces/breezedeus/CnOCR-Demo） | ｜ 修改读文件实现方式，支持 Windows 的中文路径；PyPI 官方包 cnocr 2.3.3（pip/uv 安装）；README 佐证：🛀🏻 在线Demo（https://huggingface.co/spaces/breezedeus/CnOCR-Demo） | ｜ 修改读文件实现方式，支持 Windows 的中文路径（✅README + ✅实测（Dockerfile） + ✅实测（PyPI） + ✅实测（仓库 Dockerfile））

#### 6. AnyListen/tools-ocr

- **仓库**：https://github.com/AnyListen/tools-ocr ｜ **许可**：LGPL-3.0 ｜ **星标**：⭐ 3.1k
- **最近更新**：2024-05-16（947 天前，停更风险）
- **状态**：停更947天 ｜ 专项来源 OCR
- **能力点**：D1 ｜ **归属**：D · RAG 框架、编排与文档解析 › OCR 引擎与识别模型
- **项目详情**：树洞 OCR：跨平台 Qt 客户端，批量图片/PDF，自研引擎与 Tesseract 双路
- **核心能力特点**：桌面批量处理老牌工具，已低活跃，适合做二次开发起点；能力拆解：D1 树洞 OCR：跨平台 Qt 客户端｜吸收路径：🅰
- **开发环境**：Maven / Gradle（JDK） ｜ **版本要求**：JDK ≥8（✅实测（README「基于 java 1.8 + JavaFX 开发」））
- **运行环境 · 系统平台**：Linux、ROS、跨平台、Windows、macOS（✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`com.1stleg:jnativehook`、`cn.hutool:hutool-all`、`org.imgscalr:imgscalr-lib`、`org.apache.pdfbox:pdfbox`、`org.projectlombok:lombok`、`ch.qos.logback:logback-classic`、`io.github.mymonstercat:rapidocr`、`io.github.mymonstercat:rapidocr-onnx-platform`、`junit:junit`、`org.openjfx:javafx-controls`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：Cross-platform compatibility: Developed with Java 1.8 and JavaFX, it supports operation on different operating systems, including Mac OS X 12.6 and above.；README 佐证：Cross-platform compatibility: Developed with Java 1.8 and JavaFX, it supports operation on different operating systems, including Mac OS X 12.6 and above.（✅README）

#### 7. xiaofengShi/CHINESE-OCR

- **仓库**：https://github.com/xiaofengShi/CHINESE-OCR ｜ **许可**：未声明 ｜ **星标**：⭐ 3.0k
- **最近更新**：2026-08-21（120 天前）
- **状态**：专项来源 OCR
- **能力点**：D1 ｜ **归属**：D · RAG 框架、编排与文档解析 › OCR 引擎与识别模型
- **项目详情**：CTPN+CRNN+CTC 端到端中文场景文字检测识别（含 PyQt 界面、Flask 服务）
- **核心能力特点**：学习/魔改中文流水线的好教材；无 License ⇒ 不可商用；能力拆解：D1 CTPN+CRNN+CTC 端到端中文场景文字检测识别（含 PyQt 界面、｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python ≥3.9（参考下限）；依赖约束 base_size=16（✅README（依赖版本约束））
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：CUDA/ROCm 加速环境（📘文档）
- **运行环境 · 部署要求**：README 佐证：**维护状态：历史项目 / maintenance only。** 本仓库基于 Python 3.6、 ｜ Hugging Face（https://huggingface.co/XiaofengAlg）；README 佐证：**维护状态：历史项目 / maintenance only。** 本仓库基于 Python 3.6、 ｜ Hugging Face（https://huggingface.co/XiaofengAlg）（✅README）

#### 8. alisen39/TrWebOCR

- **仓库**：https://github.com/alisen39/TrWebOCR ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 2.9k
- **最近更新**：2023-06-14（1284 天前，停更风险）
- **状态**：停更1284天 ｜ 专项来源 OCR
- **能力点**：D1 ｜ **归属**：D · RAG 框架、编排与文档解析 › OCR 引擎与识别模型
- **项目详情**：中文离线 OCR 的 Web 页面 + HTTP 接口封装（早期基于商业蒸馏模型）
- **核心能力特点**：给业务系统"一个网页+一个接口"的老牌内部工具；模型来源需自行合规确认，项目已低活跃；能力拆解：D1 中文离线 OCR 的 Web 页面 + HTTP 接口封装（早期基于商业蒸馏｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python ≥3.9（参考下限）；依赖约束 port=8089、open_gpu=0（✅README（依赖版本约束））
- **运行环境 · 系统平台**：Linux、容器化(Docker)、浏览器/Web、Windows、macOS、容器化（✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`libtorch`、`numpy`、`opencv-python`、`Pillow`、`tornado`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 python:3.7-slim）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：✔ Python 3.6+ ｜ Windows和MacOS系统下可通过构建Docker镜像来使用，暂不支持直接部署使用；README 佐证：Windows和MacOS系统下可通过构建Docker镜像来使用，暂不支持直接部署使用 ｜ 其他Linux平台暂未测试，可自行安装测试（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

#### 9. jingsongliujing/OnnxOCR

- **仓库**：https://github.com/jingsongliujing/OnnxOCR ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 1.9k
- **最近更新**：2026-06-11（191 天前，停更风险）
- **状态**：停更191天 ｜ 专项来源 OCR
- **能力点**：D1 ｜ **归属**：D · RAG 框架、编排与文档解析 › OCR 引擎与识别模型
- **项目详情**：由 PaddleOCR 重构、脱离 PaddlePaddle 的轻量推理，纯 ONNXRuntime
- **核心能力特点**：想在 .NET/Python 侧零依赖跑 PP-OCR 时的参考实现；能力拆解：D1 由 PaddleOCR 重构、脱离 PaddlePaddle 的轻量推理｜吸收路径：🅰
- **开发环境**：pip / uv / conda（PyPI 包 `onnxocr`） ｜ **版本要求**：>=3.11；依赖约束 gpu_id=0（✅实测（PyPI requires_python））
- **运行环境 · 系统平台**：Linux、容器化（✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`flask`、`gunicorn`、`opencv-python-headless`、`opencv-contrib-python-headless`、`onnxruntime`、`requests`、`shapely`、`pyclipper`、`scikit-image`、`imgaug`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 python:3.10-slim）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：6. **Hardware adaptation friendly**: downstream vendors can adapt GPU/NPU providers by modifying the unified inference engine. ｜ pip install -i https://pypi.tuna.tsinghua.edu.cn/simple -r requirements.txt；PyPI 官方包 onnxocr 4.0.0（pip/uv 安装）；README 佐证：6. **Hardware adaptation friendly**: downstream vendors can adapt GPU/NPU providers by modifying the unified inference engine. ｜ pip install -i https://pypi.tuna.tsinghua.edu.cn/simple -r requirements.txt（✅README + ✅实测（Dockerfile） + ✅实测（PyPI） + ✅实测（仓库 Dockerfile））

#### 10. hiroi-sora/PaddleOCR-json

- **仓库**：https://github.com/hiroi-sora/PaddleOCR-json ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 1.6k
- **最近更新**：2025-04-07（621 天前，停更风险）
- **状态**：停更621天 ｜ 专项来源 OCR
- **能力点**：D1 ｜ **归属**：D · RAG 框架、编排与文档解析 › OCR 引擎与识别模型
- **项目详情**：PaddleOCR 的 C++ 编译产物，命令行 JSON 输出，易被任意语言/宿主进程调用
- **核心能力特点**：Umi-OCR 的引擎底座；跨语言集成的低成本方案；能力拆解：D1 PaddleOCR 的 C++ 编译产物｜吸收路径：🅰
- **开发环境**：CMake + C++ 编译器 ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux、Windows、容器化（✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：CUDA/ROCm 加速环境（📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 debian:stable）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：建议预留内存     | 2000MB                                          | 800MB 👍              | ｜ 支持： **Win7 x64**、**Linux x64**、Docker（cpp/README-docker.md）；README 佐证：建议预留内存     | 2000MB                                          | 800MB 👍              | ｜ 支持： **Win7 x64**、**Linux x64**、Docker（cpp/README-docker.md）（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

#### 11. myhub/tr

- **仓库**：https://github.com/myhub/tr ｜ **许可**：未声明 ｜ **星标**：⭐ 1.4k
- **最近更新**：2026-10-11（69 天前）
- **状态**：专项来源 OCR
- **能力点**：D1 ｜ **归属**：D · RAG 框架、编排与文档解析 › OCR 引擎与识别模型
- **项目详情**：C++ 离线中文检测+识别 SDK，极小体积
- **核心能力特点**：移动端/嵌入式旧项目常见；无 License ⇒ 谨慎；能力拆解：D1 C++ 离线中文检测+识别 SDK｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Windows、Linux、容器化、CUDA/ROCm（📘文档）
- **运行环境 · 依赖项**：CUDA/ROCm 加速环境（📘文档）
- **运行环境 · 部署要求**：README 佐证：本软件存在风险，包括但不限于闪退、内存泄漏，所有风险由用户承担 ｜ <!-- + 支持GPU -->；README 佐证：本软件存在风险，包括但不限于闪退、内存泄漏，所有风险由用户承担 ｜ <!-- + 支持GPU -->（✅README）

#### 12. frotms/PaddleOCR2Pytorch

- **仓库**：https://github.com/frotms/PaddleOCR2Pytorch ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 1.2k
- **最近更新**：2026-07-10（162 天前）
- **状态**：专项来源 OCR
- **能力点**：D1 ｜ **归属**：D · RAG 框架、编排与文档解析 › OCR 引擎与识别模型
- **项目详情**：PP-OCR 全套预训练权重的 PyTorch 转换推理版
- **核心能力特点**：PyTorch 技术栈团队接入 PP-OCR 的最短路径；能力拆解：D1 PP-OCR 全套预训练权重的 PyTorch 转换推理版｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：CUDA/ROCm 加速环境（📘文档）
- **运行环境 · 部署要求**：README 佐证：4. 🎯 相比PP-OCRv5_server，检测精度**提升4.6%**，识别精度**提升5.1%**，GPU推理速度**提升2.37倍**；README 佐证：4. 🎯 相比PP-OCRv5_server，检测精度**提升4.6%**，识别精度**提升5.1%**，GPU推理速度**提升2.37倍**（✅README）

#### 13. aiptimizer/TurboOCR

- **仓库**：https://github.com/aiptimizer/TurboOCR ｜ **许可**：MIT ｜ **星标**：⭐ 1.2k
- **最近更新**：2026-09-27（83 天前）
- **状态**：专项来源 OCR
- **能力点**：D1 ｜ **归属**：D · RAG 框架、编排与文档解析 › OCR 引擎与识别模型
- **项目详情**：TensorRT FP16 加速 PP-OCRv6，>200 img/s（OmniDocBench 口径），HTTP + gRPC 服务
- **核心能力特点**：大批量扫描件吞吐优先；GPU 服务化即开即用；能力拆解：D1 TensorRT FP16 加速 PP-OCRv6｜吸收路径：🅰
- **开发环境**：pip / uv / conda（PyPI 包 `turboocr`） ｜ **版本要求**：>=3.12；依赖约束 TRT_OPT_LEVEL=3（✅实测（PyPI requires_python））
- **运行环境 · 系统平台**：Linux、GPU 加速、服务端、NVIDIA GPU、CUDA/ROCm、容器化（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`httpx`、`pydantic`、`pypdf`、`reportlab`、`rich`、`typer`、CUDA/ROCm 加速环境（✅实测（PyPI requires_dist） + 📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 ocr、ocr-grpc）；镜像含 CUDA 运行时；README 佐证：<strong>The fastest GPU document parser — OCR · layout · tables · formulas → Markdown, at 200–559 images/s on one GPU.</strong><br> ｜ C++ / CUDA / TensorRT / PP-OCRv6 &mdash; Linux + NVIDIA GPU；PyPI 官方包 turboocr 0.3.0（pip/uv 安装）；README 佐证：<strong>The fastest GPU document parser — OCR · layout · tables · formulas → Markdown, at 200–559 images/s on one GPU.</strong><br> ｜ C++ / CUDA / TensorRT / PP-OCRv6 &mdash; Linux + NVIDIA GPU（✅README + ✅实测（Dockerfile） + ✅实测（PyPI） + ✅实测（仓库 compose 文件））

#### 14. pbcquoc/vietocr

- **仓库**：https://github.com/pbcquoc/vietocr ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 835
- **最近更新**：2026-11-25（24 天前，活跃）
- **状态**：专项来源 OCR
- **能力点**：D1 ｜ **归属**：D · RAG 框架、编排与文档解析 › OCR 引擎与识别模型
- **项目详情**：Transformer 系越南语/拉丁语 OCR（VnConv 系 backbone），检测+识别一体
- **核心能力特点**：越南语/带声调拉丁文的专项优化，本地语料可训；能力拆解：D1 Transformer 系越南语/拉丁语 OCR（VnConv 系 back｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：>=3.6；依赖约束 einops>=0.2.0、gdown>=4.4.0、albumentations>=1.4.2（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：跨平台（OS Independent）（✅实测（仓库 pyproject.toml 平台分类器））
- **运行环境 · 依赖项**：`einops>=0.2.0`、`gdown>=4.4.0`、`albumentations>=1.4.2`、`lmdb>=1.0.0`、`scikit-image>=0.21.0`、`pillow>=10.2.0`、`albumentations`、`einops`、`gdown`、`imgaug`、`lmdb`、`pillow`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：DORI（https://dorify.net/vi） là end-to-end OCR platform, hỗ trợ các bạn đánh nhãn, huấn luyện, deploy mô hình dễ dàng.** ｜ pip install vietocr；PyPI 官方包 vietocr 0.3.13（pip/uv 安装）；README 佐证：DORI（https://dorify.net/vi） là end-to-end OCR platform, hỗ trợ các bạn đánh nhãn, huấn luyện, deploy mô hình dễ dàng.** ｜ pip install vietocr（✅README + ✅实测（PyPI））

#### 15. hikopensource/DAVAR-Lab-OCR

- **仓库**：https://github.com/hikopensource/DAVAR-Lab-OCR ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 760
- **最近更新**：2026-06-29（173 天前）
- **状态**：专项来源 OCR
- **能力点**：D1 ｜ **归属**：D · RAG 框架、编排与文档解析 › OCR 引擎与识别模型
- **项目详情**：海康研究院开源的 OCR 全流程工具箱（检测/识别/KIE/布局，MMToolKit 风格）
- **核心能力特点**：工业/安防类文档场景的算法池；社区小、文档偏内部风格；能力拆解：D1 海康研究院开源的 OCR 全流程工具箱（检测/识别/KIE/布局｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：跨平台（OS Independent）（✅实测（仓库 pyproject.toml 平台分类器））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：The recommended environment requirements can be found in mmdetection（https://github.com/open-mmlab/mmdetection/）. Follows are the lowest compatible environment. ｜ cudnn       | 7.6.3+  |；README 佐证：The recommended environment requirements can be found in mmdetection（https://github.com/open-mmlab/mmdetection/）. Follows are the lowest compatible environment. ｜ cudnn       | 7.6.3+  |（✅README）

#### 16. arcships/light-ocr

- **仓库**：https://github.com/arcships/light-ocr ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 663
- **最近更新**：2026-10-08（72 天前）
- **状态**：专项来源 OCR
- **能力点**：D1 ｜ **归属**：D · RAG 框架、编排与文档解析 › OCR 引擎与识别模型
- **项目详情**：Node.js / C++ 离线 OCR，PP-OCRv6 Tiny/Small/Medium + Core ML / WebGPU 加速
- **核心能力特点**：桌面 Electron、浏览器 WebGPU、Apple Silicon 本地取字；能力拆解：D1 Node.js / C++ 离线 OCR｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.11–3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Apple 生态、NVIDIA GPU、浏览器/Web、WebGPU、GPU 加速、CUDA/ROCm、Windows（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`@types/node`、`typescript`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 light-ocr-server）；README 佐证：PDFium, a Chinese fallback font, and prebuilt components for macOS, Linux, and ｜ Windows—without postinstall or first-run downloads.；浏览器端使用；README 佐证：PDFium, a Chinese fallback font, and prebuilt components for macOS, Linux, and ｜ Windows—without postinstall or first-run downloads.（✅README + ✅实测（仓库 compose 文件） + 📘文档）

#### 17. sdcb/SimdPaddleOCR

- **仓库**：https://github.com/sdcb/SimdPaddleOCR ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 560
- **最近更新**：2026-11-18（31 天前）
- **状态**：专项来源 OCR
- **能力点**：D1 ｜ **归属**：D · RAG 框架、编排与文档解析 › OCR 引擎与识别模型
- **项目详情**：纯 C# 手写 Kernel/GEMM 的 PP-OCRv6 推理 + 托管 ONNX 解释器，不依赖 Paddle/ONNXRuntime 原生库
- **核心能力特点**：.NET 生态唯一"无原生依赖"路线，内存占用极低；国产化/信创 Windows 场景常用；能力拆解：D1 纯 C# 手写 Kernel/GEMM 的 PP-OCRv6 推理 + 托管｜吸收路径：🅰
- **开发环境**：.NET SDK ｜ **版本要求**：.NET 8（参考下限）；依赖约束 GpuCtcIntraOpThreads=4（✅README（依赖版本约束））
- **运行环境 · 系统平台**：macOS、Linux、Windows、CUDA/ROCm、容器化、纯 CPU 可跑（✅实测（CI 工作流） + ✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：CUDA/ROCm 加速环境（📘文档）
- **运行环境 · 部署要求**：README 佐证：纯 C# PP-OCRv6 推理库：多平台手写 Kernel / GEMM 等算子、超高性能、低内存需求、超高准确率。 ｜ GPU 支持 Vulkan 与 Metal（macOS），仅 .NET 10；同样纯 C#、不内嵌任何原生二进制。；需配置 API Key/环境变量；README 佐证：纯 C# PP-OCRv6 推理库：多平台手写 Kernel / GEMM 等算子、超高性能、低内存需求、超高准确率。 ｜ GPU 支持 Vulkan 与 Metal（macOS），仅 .NET 10；同样纯 C#、不内嵌任何原生二进制。（✅README + 📘文档）

#### 18. lets-mica/mica-ppocr

- **仓库**：https://github.com/lets-mica/mica-ppocr ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 122
- **最近更新**：2026-11-23（26 天前，活跃）
- **状态**：专项来源 OCR
- **能力点**：D1 ｜ **归属**：D · RAG 框架、编排与文档解析 › OCR 引擎与识别模型
- **项目详情**：PP-OCRv6 检测+识别 Java 移植，纯 ONNX Runtime、零 Paddle、JDK8 兼容，内置身份证等场景
- **核心能力特点**：银行/政企 Java 系统的本地 OCR 首选之一；能力拆解：D1 PP-OCRv6 检测+识别 Java 移植｜吸收路径：🅰
- **开发环境**：Maven / Gradle（JDK） ｜ **版本要求**：JDK ≥8（✅实测（GitHub Actions java-version 矩阵））
- **运行环境 · 系统平台**：Linux、Windows、macOS、容器化（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`org.springframework.boot:spring-boot-dependencies`、`org.noear:solon`、`org.noear:solon-configuration-processor`、`org.noear:solon-test`、`com.microsoft.onnxruntime:onnxruntime`、`org.openpnp:opencv`、`org.apache.pdfbox:pdfbox`、`org.slf4j:slf4j-api`、`org.slf4j:slf4j-simple`、`net.dreamlu:mica-ppocr-core`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：零 Paddle 依赖 | 纯 ONNX Runtime 推理，Java 8 兼容，Windows / Linux / macOS 原生库随 Maven 引入 | ｜ OpenCV       | 4.9.0-0 | 含 Windows/Linux/macOS 原生库 |；README 佐证：零 Paddle 依赖 | 纯 ONNX Runtime 推理，Java 8 兼容，Windows / Linux / macOS 原生库随 Maven 引入 | ｜ OpenCV       | 4.9.0-0 | 含 Windows/Linux/macOS 原生库 |（✅README）

<a id="grp-k2e"></a>
### 文档解析大模型：主线与轻量分支（24 项）

> 单模型直出 Markdown/LaTeX/结构化序列的**文档 VLM 主线**（对应《开源OCR方案跟踪》§C，当前精度天花板，需 GPU、用 vLLM/transformers 部署）与同能力下更小更快更专的**轻量分支**。**用满算力选主线，用边缘算力选轻量分支。**

#### 1. MinerU

- **仓库**：https://github.com/opendatalab/MinerU ｜ **许可**：附条件许可 ｜ **星标**：⭐ 84.3k（较 11-20 +381）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：专项来源 OCR
- **能力点**：D1 ｜ **归属**：D · RAG 框架、编排与文档解析 › 文档解析大模型：主线与轻量分支
- **项目详情**：PDF/图片/Office → Markdown/JSON：版面模型（PDF-Extract-Kit 系）+ MinerU2.x 小尺寸 VLM 解析引擎，表格/公式/多图/阅读序/去页眉页脚，Pipeline 与 VLM 双后端，支持纯 CPU 模式、命令行+API+离线批处理
- **核心能力特点**：中文复杂文档转 Markdown 综合第一梯队（OmniDocBench 长期霸榜）；对 RAG/语料清洗极友好；许可证是最大坎，商业闭源集成需评估；能力拆解：D1 解析管线｜吸收路径：🅰🇨🇳
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.11–3.14；依赖约束 mineru>=4.0（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、CUDA/ROCm、Windows、macOS、容器化、纯 CPU 可跑（✅实测（CI 工作流） + ✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`PyYAML`、`aiosqlite`、`beautifulsoup4`、`click`、`docvortex`、`fastapi-offline`、`filelock`、`ftfy`、CUDA/ROCm 加速环境（✅实测（PyPI requires_dist） + 📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 mineru-api、mineru-openai-server、mineru-router、mineru-webui）；镜像含 CUDA 运行时；README 佐证：pip install uv ｜ uv venv .mineru --python 3.12；PyPI 官方包 mineru 4.2.3（pip/uv 安装）；README 佐证：uv venv .mineru --python 3.12 ｜ Windows (PowerShell)（✅README + ✅实测（Dockerfile） + ✅实测（PyPI） + ✅实测（仓库 compose 文件））

#### 2. baidu/Unlimited-OCR

- **仓库**：https://github.com/baidu/Unlimited-OCR ｜ **许可**：MIT ｜ **星标**：⭐ 32.8k
- **最近更新**：2026-11-16（33 天前）
- **状态**：专项来源 OCR
- **能力点**：D1 ｜ **归属**：D · RAG 框架、编排与文档解析 › 文档解析大模型：主线与轻量分支
- **项目详情**：百度开源的"one-shot 长程解析"文档 VLM：单次前向吃下数十页/长上下文文档，输出排版保持的 Markdown；含 6.7B 权重与推理脚本
- **核心能力特点**：长合同/长论文一次成型，避免逐页拼接导致的表格/公式跨页断裂；MIT 许可友好；显存需求高；能力拆解：D1 百度开源的"one-shot 长程解析"文档 VLM：单次前向吃下数十页/长｜吸收路径：🅳
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python ≥3.9（参考下限）；依赖约束 torch==2.13.0、transformers==4.52.1、huggingface-hub==0.36.0（✅README（依赖版本约束））
- **运行环境 · 系统平台**：CUDA/ROCm（📘文档）
- **运行环境 · 依赖项**：CUDA/ROCm 加速环境（📘文档）
- **运行环境 · 部署要求**：README 佐证：<a href="https://huggingface.co/baidu/Unlimited-OCR"> ｜ <a href="https://huggingface.co/baidu/Unlimited-OCR-2">；README 佐证：<a href="https://huggingface.co/baidu/Unlimited-OCR"> ｜ <a href="https://huggingface.co/baidu/Unlimited-OCR-2">（✅README）

#### 3. microsoft/unilm

- **仓库**：https://github.com/microsoft/unilm ｜ **许可**：MIT ｜ **星标**：⭐ 22.3k
- **最近更新**：2026-09-21（89 天前）
- **状态**：专项来源 OCR
- **能力点**：D1 ｜ **归属**：D · RAG 框架、编排与文档解析 › 文档解析大模型：主线与轻量分支
- **项目详情**：含 TrOCR（手写/印刷 Transformer OCR）与 LayoutLM(v2/v3)/LayoutXLM（版面语言模型）全套代码与权重
- **核心能力特点**：手写识别、多语种版面对齐(KIE)研究与微调最常引用的开源件；仓库大、按子目录取用；能力拆解：D1 含 TrOCR（手写/印刷 Transformer OCR）与 La｜吸收路径：🅳
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux（✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：`torch`、`transformers`、`tqdm`、`beir`、`mteb`、`torchvision`、`timm`、`Pillow`、`blobfile`、`mypy`、`vllm`、`datasets`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 nvidia/cuda:11.8.0-devel-ubuntu22.04）；镜像含 CUDA 运行时；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：August 2021: **BEiT**（https://huggingface.co/transformers/master/model_doc/beit.html） is on HuggingFace（https://github.com/huggingface/transformers） ｜ Portions of the source code are based on the transformers（https://github.com/huggingface/transformers） project.；README 佐证：August 2021: **BEiT**（https://huggingface.co/transformers/master/model_doc/beit.html） is on HuggingFace（https://github.com/huggingface/transformers） ｜ Portions of the source code are based on the transformers（https://github.com/huggingface/transformers） project.（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

#### 4. olmocr

- **仓库**：https://github.com/allenai/olmocr ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 19.9k（较 11-20 +17）
- **最近更新**：2026-03-25（269 天前，停更风险）
- **状态**：停更269天 ｜ 专项来源 OCR
- **能力点**：D1 ｜ **归属**：D · RAG 框架、编排与文档解析 › 文档解析大模型：主线与轻量分支
- **项目详情**：难页（多栏、脚注、扫描件、复杂表格）评测集 + 打分脚本，配套 S2-Docker/olmerr 误差检测
- **核心能力特点**：大规模语料加工时用它的"难页"子集做回归；能力拆解：D1 VLM｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.11；依赖约束 python=3.11（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、CUDA/ROCm、容器化（✅实测（CI 工作流） + ✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`dynamic`、`classifiers`、`authors`、`license`、`cached-path`、`smart_open`、`pypdf`、`pypdfium2`、`cryptography`、`lingua-language-detector`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 --platform=linux/amd64、alleninstituteforai/olmocr:latest）；镜像含 CUDA 运行时；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：(Based on a 7B parameter VLM, so it requires a GPU) ｜ October 21, 2025 - v0.4.0 - New model release（https://huggingface.co/allenai/olmOCR-2-7B-1025-FP8）, boosts olmOCR-bench score by ~4 points using synthetic data and introduces RL training.；PyPI 官方包 olmocr 0.4.27（pip/uv 安装）；README 佐证：(Based on a 7B parameter VLM, so it requires a GPU) ｜ October 21, 2025 - v0.4.0 - New model release（https://huggingface.co/allenai/olmOCR-2-7B-1025-FP8）, boosts olmOCR-bench score by ~4 points using synthetic data and introduces RL training.（✅README + ✅实测（Dockerfile） + ✅实测（PyPI） + ✅实测（仓库 Dockerfile））

#### 5. datalab-to/chandra

- **仓库**：https://github.com/datalab-to/chandra ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 12.8k
- **最近更新**：2026-11-16（33 天前）
- **状态**：专项来源 OCR
- **能力点**：D1 ｜ **归属**：D · RAG 框架、编排与文档解析 › 文档解析大模型：主线与轻量分支
- **项目详情**：表格检测、结构识别、阅读次序，含 HTML 输出
- **核心能力特点**：复杂表头、合并单元格、跨页拼表的现代替代；能力拆解：D1 复杂表格、表单、手写与版面全保真 OCR 模型｜吸收路径：🅳
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.10（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、CUDA/ROCm（✅实测（CI 工作流） + ✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`license`、`authors`、`keywords`、`beautifulsoup4`、`click`、`filetype`、`markdownify`、`openai`、`pillow`、`pydantic`、`argcomplete`、`colorama`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：Our managed platform uses an improved Chandra and other models, with higher accuracy than the open weights, opt-in zero data retention, SOC 2 Type 2, and custom BAAs. ｜ Two inference modes: local (HuggingFace) and remote (vLLM server)；PyPI 官方包 chandra 0.4.0（pip/uv 安装）；需配置 API Key/环境变量；README 佐证：Our managed platform uses an improved Chandra and other models, with higher accuracy than the open weights, opt-in zero data retention, SOC 2 Type 2, and custom BAAs. ｜ Two inference modes: local (HuggingFace) and remote (vLLM server)（✅README + ✅实测（PyPI） + 📘文档）

#### 6. getomni-ai/zerox

- **仓库**：https://github.com/getomni-ai/zerox ｜ **许可**：MIT ｜ **星标**：⭐ 12.2k
- **最近更新**：2025-05-20（578 天前，停更风险）
- **状态**：停更578天 ｜ 专项来源 OCR
- **能力点**：C9 D1 ｜ **归属**：D · RAG 框架、编排与文档解析 › 文档解析大模型：主线与轻量分支
- **项目详情**：用一个（任意 OpenAI 兼容）视觉模型做 OCR 与文档抽取的编排库，逐页并行、输出 Markdown
- **核心能力特点**：接入最快的"LLM Vision = OCR"方案，Node/TS 友好；成本与隐私取决于所选模型端点；能力拆解：D1/C9 用一个（任意 OpenAI 兼容）视觉模型做 OCR 与文档抽取的编排库｜吸收路径：🅳
- **开发环境**：Node.js + npm/pnpm（npm 包 `zerox`） ｜ **版本要求**：Python 3.x（✅实测（GitHub Actions 工作流版本矩阵））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`@aws-sdk/client-bedrock-runtime@^3.734.0`、`@google/genai@^0.9.0`、`axios@^1.7.2`、`child_process@^1.0.2`、`file-type@^16.5.4`、`fs-extra@^11.2.0`、`heic-convert@^2.1.0`、`libreoffice-convert@^1.6.0`、`mime-types@^2.1.35`、`openai@^4.82.0`、`@aws-sdk/client-bedrock-runtime`、`@google/genai`（✅实测（npm dependencies） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：npm install zerox ｜ On linux use:；npm 包 zerox 1.1.20；需配置 API Key/环境变量；README 佐证：npm install zerox ｜ sudo apt-get update（✅README + ✅实测（npm） + 📘文档）

#### 7. facebookresearch/nougat

- **仓库**：https://github.com/facebookresearch/nougat ｜ **许可**：MIT ｜ **星标**：⭐ 10.1k
- **最近更新**：2025-02-21（666 天前，停更风险）
- **状态**：停更666天 ｜ 专项来源 OCR
- **能力点**：D1 ｜ **归属**：D · RAG 框架、编排与文档解析 › 文档解析大模型：主线与轻量分支
- **项目详情**：学术论文页面→Markdown（含 LaTeX 公式）端到端
- **核心能力特点**：科研文献批量转 Markdown 的开山之作；表格与新式版面已落后当前 SOTA（可用 MinerU/marker 替代）；能力拆解：D1 学术论文页面→Markdown（含 LaTeX 公式）端到端｜吸收路径：🅳
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：>=3.7；依赖约束 timm==0.5.4（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、Windows（✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`transformers>=4.25.1,<=4.38.2`、`timm==0.5.4`、`orjson`、`opencv-python-headless`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 nvidia/cuda:11.8.0-cudnn8-devel-ubuntu22.04）；镜像含 CUDA 运行时；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：pip install nougat-ocr ｜ pip install git+https://github.com/facebookresearch/nougat；README 佐证：pip install nougat-ocr ｜ pip install git+https://github.com/facebookresearch/nougat（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

#### 8. studio-dots-ai/dots.ocr

- **仓库**：https://github.com/studio-dots-ai/dots.ocr ｜ **许可**：MIT ｜ **星标**：⭐ 9.2k
- **最近更新**：2026-03-24（270 天前，停更风险）
- **状态**：停更270天 ｜ 专项来源 OCR
- **能力点**：C9 D1 ｜ **归属**：D · RAG 框架、编排与文档解析 › 文档解析大模型：主线与轻量分支
- **项目详情**：小红书 HiLab 系单模型版式解析：文本/表格/公式/图注 + 像素级定位（grounding），多语言
- **核心能力特点**：需要"带坐标的结构化解析"（票据定位、版面回溯）时最实用；MIT；能力拆解：D1/C9 小红书 HiLab 系单模型版式解析：文本/表格/公式/图注 + 像素级定位｜吸收路径：🅳
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：>=3.10；依赖约束 python=3.12、torch==2.7.0、torchvision==0.22.0（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：CUDA/ROCm（📘文档）
- **运行环境 · 依赖项**：`gradio`、`gradio_image_annotation`、`PyMuPDF`、`openai`、`qwen_vl_utils`、`transformers`、`huggingface_hub`、`modelscope`、`accelerate`、`cairosvg`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 dots-ocr-server）；README 佐证：2025.07.30  🚀 We release dots.ocr（https://huggingface.co/rednote-hilab/dots.ocr）, — a multilingual documents parsing model based on 1.7b llm, with SOTA performance. ｜ conda create -n dots_mocr python=3.12；README 佐证：2025.07.30  🚀 We release dots.ocr（https://huggingface.co/rednote-hilab/dots.ocr）, — a multilingual documents parsing model based on 1.7b llm, with SOTA performance. ｜ conda create -n dots_mocr python=3.12（✅README + ✅实测（仓库 compose 文件））

#### 9. zai-org/GLM-OCR

- **仓库**：https://github.com/zai-org/GLM-OCR ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 7.6k
- **最近更新**：2026-10-14（66 天前）
- **状态**：专项来源 OCR
- **能力点**：D1 ｜ **归属**：D · RAG 框架、编排与文档解析 › 文档解析大模型：主线与轻量分支
- **项目详情**：智谱"精度×速度×覆盖"三合一 OCR 模型：中英多语、表格公式版面一体化输出，主打高吞吐服务化
- **核心能力特点**：许可友好 + 精度靠前 + 可商用的少数组合之一；适合替换商业 OCR API；能力拆解：D1 智谱"精度×速度×覆盖"三合一 OCR 模型：中英多语、表格公式版面一体化输｜吸收路径：🅳
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.12；依赖约束 vllm>=0.19.0、transformers>=5.3.0（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：`PyYAML`、`numpy`、`pillow`、`portalocker`、`pydantic`、`pymupdf`、`python-dotenv`、`requests`、CUDA/ROCm 加速环境（✅实测（PyPI requires_dist） + 📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 node:lts-alpine、python:3.12-slim）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：GLM-OCR | 🤗 Hugging Face（https://huggingface.co/zai-org/GLM-OCR）<br> 🤖 ModelScope（https://modelscope.cn/models/ZhipuAI/GLM-OCR） | BF16      | ｜ pip install glmocr；PyPI 官方包 glmocr 0.1.5（pip/uv 安装）；需配置 API Key/环境变量；README 佐证：GLM-OCR | 🤗 Hugging Face（https://huggingface.co/zai-org/GLM-OCR）<br> 🤖 ModelScope（https://modelscope.cn/models/ZhipuAI/GLM-OCR） | BF16      | ｜ pip install glmocr（✅README + ✅实测（Dockerfile） + ✅实测（PyPI） + ✅实测（仓库 Dockerfile） + 📘文档）

#### 10. clovaai/donut

- **仓库**：https://github.com/clovaai/donut ｜ **许可**：MIT ｜ **星标**：⭐ 6.9k
- **最近更新**：2024-07-11（891 天前，停更风险）
- **状态**：停更891天 ｜ 专项来源 OCR
- **能力点**：D1 ｜ **归属**：D · RAG 框架、编排与文档解析 › 文档解析大模型：主线与轻量分支
- **项目详情**：OCR-free Document Understanding Transformer（SyncAR）。含 Omni-parser 权重：文档→结构化 JSON
- **核心能力特点**：票据/表单 KIE 论文的通用基线，数据集（CORD）生态好；已停更，作研究参照；能力拆解：D1 OCR-free Document Understanding Transf｜吸收路径：🅳
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：>=3.7；依赖约束 transformers>=4.11.3（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：`transformers>=4.11.3`、`timm`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：Sample images are available at ./misc and more receipt images are available at CORD dataset link（https://huggingface.co/datasets/naver-clova-ix/cord-v2）. ｜ synthdog-en（https://huggingface.co/datasets/naver-clova-ix/synthdog-en）: English, 0.5M.；README 佐证：Sample images are available at ./misc and more receipt images are available at CORD dataset link（https://huggingface.co/datasets/naver-clova-ix/cord-v2）. ｜ synthdog-en（https://huggingface.co/datasets/naver-clova-ix/synthdog-en）: English, 0.5M.（✅README）

#### 11. Yuliang-Liu/MonkeyOCR

- **仓库**：https://github.com/Yuliang-Liu/MonkeyOCR ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 6.7k
- **最近更新**：2026-11-17（32 天前）
- **状态**：专项来源 OCR
- **能力点**：D1 ｜ **归属**：D · RAG 框架、编排与文档解析 › 文档解析大模型：主线与轻量分支
- **项目详情**：港理工系轻量文档解析 LMM：中文、复杂版面、扫描件
- **核心能力特点**：中文长文档轻量部署与二次训练友好；能力拆解：D1 港理工系轻量文档解析 LMM：中文、复杂版面、扫描件｜吸收路径：🅳
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：>=3.9（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、容器化、CUDA/ROCm（✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`boto3`、`Brotli`、`click`、`fast-langdetect`、`loguru`、`numpy`、`pydantic`、`PyMuPDF`、`pdfminer.six`、`pycocotools`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 deploy、environment、model_data、monkeyocr、monkeyocr-api）；镜像含 CUDA 运行时；README 佐证：2025.06.12  🚀 The model’s trending on Hugging Face（https://huggingface.co/models?sort=trending） #2. ｜ 2025.06.05  🚀 We release MonkeyOCR（https://huggingface.co/echo840/MonkeyOCR）, an English and Chinese documents parsing model.；README 佐证：2025.06.12  🚀 The model’s trending on Hugging Face（https://huggingface.co/models?sort=trending） #2. ｜ 2025.06.05  🚀 We release MonkeyOCR（https://huggingface.co/echo840/MonkeyOCR）, an English and Chinese documents parsing model.（✅README + ✅实测（Dockerfile） + ✅实测（仓库 compose 文件））

#### 12. liustack/modlens

- **仓库**：https://github.com/liustack/modlens ｜ **许可**：MIT ｜ **星标**：⭐ 5.1k
- **最近更新**：2026-11-25（24 天前，活跃）
- **状态**：专项来源 OCR
- **能力点**：C9 D1 ｜ **归属**：D · RAG 框架、编排与文档解析 › 文档解析大模型：主线与轻量分支
- **项目详情**：给纯文本模型（含 DeepSeek）补视觉的"视觉桥"，OCR/看图能力插件化
- **核心能力特点**：只想让本地文本模型"能读截图/文档"而不换模型时最省事；能力拆解：D1/C9 给纯文本模型（含 DeepSeek）补视觉的"视觉桥"｜吸收路径：🅳
- **开发环境**：Node.js + npm/pnpm（npm 包 @liustack/modlens） ｜ **版本要求**：Node.js >=22.19（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`commander@^13.1.0`、`undici@^8.10.0`、`@biomejs/biome`、`@types/node`、`@vitest/coverage-v8`、`typescript`、`vite`、`vitest`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：gemini-api | a free Gemini API key (3 minutes, no card（https://aistudio.google.com）) | 5-10s | the recommended default | ｜ anthropic | an Anthropic API key | 5-10s | machines already holding one |；需配置 API Key/环境变量；README 佐证：gemini-api | a free Gemini API key (3 minutes, no card（https://aistudio.google.com）) | 5-10s | the recommended default | ｜ anthropic | an Anthropic API key | 5-10s | machines already holding one |（✅README + 📘文档）

#### 13. deepseek-ai/DeepSeek-OCR-2

- **仓库**：https://github.com/deepseek-ai/DeepSeek-OCR-2 ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 3.6k
- **最近更新**：2026-02-03（319 天前，停更风险）
- **状态**：停更319天 ｜ 专项来源 OCR
- **能力点**：C9 D1 ｜ **归属**：D · RAG 框架、编排与文档解析 › 文档解析大模型：主线与轻量分支
- **项目详情**：引入"视觉因果流（Visual Causal Flow）"，按人类阅读逻辑重排像素顺序，复杂版面与表格指标提升
- **核心能力特点**：需要更强版面推理且许可更宽松（Apache-2.0）时选它；能力拆解：D1/C9 引入"视觉因果流（Visual Causal Flow）"｜吸收路径：🅳
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python ≥3.9（参考下限）；依赖约束 python=3.12.9、torch==2.6.0、torchvision==0.21.0（✅README（依赖版本约束））
- **运行环境 · 系统平台**：Linux（📘文档）
- **运行环境 · 依赖项**：`transformers`、`tokenizers`、`PyMuPDF`、`img2pdf`、`einops`、`easydict`、`addict`、`Pillow`、`numpy`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：<a href="https://huggingface.co/deepseek-ai/DeepSeek-OCR-2" target="_blank"> ｜ <a href="https://huggingface.co/deepseek-ai/DeepSeek-OCR-2"><b>📥 Model Download</b></a> |；README 佐证：<a href="https://huggingface.co/deepseek-ai/DeepSeek-OCR-2" target="_blank"> ｜ <a href="https://huggingface.co/deepseek-ai/DeepSeek-OCR-2"><b>📥 Model Download</b></a> |（✅README）

#### 14. Dicklesworthstone/llm_aided_ocr

- **仓库**：https://github.com/Dicklesworthstone/llm_aided_ocr ｜ **许可**：附条件许可 ｜ **星标**：⭐ 3.0k
- **最近更新**：2026-11-23（26 天前，活跃）
- **状态**：专项来源 OCR
- **能力点**：D1 ｜ **归属**：D · RAG 框架、编排与文档解析 › 文档解析大模型：主线与轻量分支
- **项目详情**：用本地/API LLM 纠错 Tesseract 等开源 OCR 输出，含智能分块与排版重建
- **核心能力特点**："开源引擎 + LLM 后纠正" 的成本最优组合，历史书名/扫描件重印效果好；能力拆解：D1 用本地/API LLM 纠错 Tesseract 等开源 OCR 输出｜吸收路径：🅳
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python ≥3.12（✅实测（.python-version））
- **运行环境 · 系统平台**：Linux、Windows、macOS（✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`anthropic`、`filelock`、`llama-cpp-python`、`numpy`、`openai`、`opencv-python-headless`、`pdf2image`、`pillow`、`pytesseract`、`pytest`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 bridge_network、llm_aided_ocr）；镜像含 CUDA 运行时；README 佐证：GPU acceleration for local LLM inference ｜ Configurable through environment variables；README 佐证：GPU acceleration for local LLM inference ｜ Configurable through environment variables（✅README + ✅实测（Dockerfile） + ✅实测（仓库 compose 文件））

#### 15. TimmyOVO/deepseek-ocr.rs

- **仓库**：https://github.com/TimmyOVO/deepseek-ocr.rs ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 2.2k
- **最近更新**：2026-02-21（301 天前，停更风险）
- **状态**：停更301天 ｜ 专项来源 OCR
- **能力点**：D1 ｜ **归属**：D · RAG 框架、编排与文档解析 › 文档解析大模型：主线与轻量分支
- **项目详情**：Rust 多后端 OCR/VLM 引擎（DeepSeek-OCR 1/2、PaddleOCR-VL、dots.ocr），DSQ 量化
- **核心能力特点**：生产级 Rust 服务、量化推理、单二进制部署；能力拆解：D1 Rust 多后端 OCR/VLM 引擎（DeepSeek-OCR 1/2、P｜吸收路径：🅳
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.12（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、Windows、CUDA/ROCm、macOS（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`authors`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 docker.io/nvidia/cuda:${CUDA_VERSION}-devel-ubuntu${UBUNTU_VERSION}、rust:1.90-alpine3.20）；镜像含 CUDA 运行时；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：Model | Memory footprint* | Best on | When to pick it | ｜ Smaller deployable artifacts with zero Python runtime or conda baggage.；README 佐证：Model | Memory footprint* | Best on | When to pick it | ｜ Smaller deployable artifacts with zero Python runtime or conda baggage.（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

#### 16. Tencent-Hunyuan/HunyuanOCR

- **仓库**：https://github.com/Tencent-Hunyuan/HunyuanOCR ｜ **许可**：附条件许可 ｜ **星标**：⭐ 2.1k
- **最近更新**：2026-09-24（86 天前）
- **状态**：专项来源 OCR
- **能力点**：D1 ｜ **归属**：D · RAG 框架、编排与文档解析 › 文档解析大模型：主线与轻量分支
- **项目详情**：HunyuanOCR / 1.5：轻量 OCR VLM，主打"更小更快更好"，长文档、表格、多语种、手写；Prompt 式任务指定
- **核心能力特点**：需要单卡甚至消费级显卡跑高难 OCR；License 附加条件需逐项确认；能力拆解：D1 HunyuanOCR / 1.5：轻量 OCR VLM｜吸收路径：🅳
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python ≥3.9（参考下限）；依赖约束 vllm>=0.25.1、flash-attn==2.8.3（✅README（依赖版本约束））
- **运行环境 · 系统平台**：CUDA/ROCm（📘文档）
- **运行环境 · 依赖项**：`torch`、`transformers`、`accelerate`、`deepspeed`、`safetensors`、`datasets`、`sentencepiece`、`tokenizers`、`Pillow`、`opencv-python`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：<a href="https://huggingface.co/tencent/HunyuanOCR"><b>🤗 HF Model</b></a> | ｜ **[2025/11/25]** 📝 Inference code and model weights publicly available.；README 佐证：<a href="https://huggingface.co/tencent/HunyuanOCR"><b>🤗 HF Model</b></a> | ｜ **[2025/11/25]** 📝 Inference code and model weights publicly available.（✅README）

#### 17. datalab-to/indra

- **仓库**：https://github.com/datalab-to/indra ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 2.0k
- **最近更新**：2026-11-24（25 天前，活跃）
- **状态**：专项来源 OCR
- **能力点**：D1 ｜ **归属**：D · RAG 框架、编排与文档解析 › 文档解析大模型：主线与轻量分支
- **项目详情**：约 1M 参数的极小 OCR 模型，CPU 推理声称比 Tesseract 快约 15× 而精度接近 1B+ 模型
- **核心能力特点**：边缘/IoT/无 GPU 大批量取字；把"VLM 级精度"拉进 CPU 世界；能力拆解：D1 约 1M 参数的极小 OCR 模型｜吸收路径：🅳
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.10（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、Windows、macOS（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`license-files`、`numpy`、`opencv-python-headless`、`onnxruntime`、`pypdfium2`、`huggingface_hub`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：**CPU-first** - ONNX Runtime, no PyTorch or GPU required. Use multiple processes for batch conversion. ｜ **Small** - ONNX Runtime, no PyTorch, no GPU；README 佐证：**CPU-first** - ONNX Runtime, no PyTorch or GPU required. Use multiple processes for batch conversion. ｜ **Small** - ONNX Runtime, no PyTorch, no GPU（✅README）

#### 18. rdumasia303/deepseek_ocr_app

- **仓库**：https://github.com/rdumasia303/deepseek_ocr_app ｜ **许可**：MIT ｜ **星标**：⭐ 1.9k
- **最近更新**：2026-03-31（263 天前，停更风险）
- **状态**：停更263天 ｜ 专项来源 OCR
- **能力点**：D1 ｜ **归属**：D · RAG 框架、编排与文档解析 › 文档解析大模型：主线与轻量分支
- **项目详情**：DeepSeek-OCR 本地桌面/服务 App 封装（批量、PDF）
- **核心能力特点**：不想写代码时直接跑 VLM OCR；能力拆解：D1 DeepSeek-OCR 本地桌面/服务 App 封装（批量、PDF）｜吸收路径：🅳
- **开发环境**：Node.js + npm / pnpm ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux、容器化、CUDA/ROCm（✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`fastapi`、`uvicorn`、`python-multipart`、`transformers`、`tokenizers`、`accelerate`、`einops`、`addict`、`easydict`、`pillow`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 backend、frontend、ocr-network）；镜像含 CUDA 运行时；README 佐证：Copy and customize environment variables ｜ docker compose up --build；README 佐证：Copy and customize environment variables ｜ docker compose up --build（✅README + ✅实测（Dockerfile） + ✅实测（仓库 compose 文件））

#### 19. Yuliang-Liu/MonkeyOCRv2

- **仓库**：https://github.com/Yuliang-Liu/MonkeyOCRv2 ｜ **许可**：附条件许可 ｜ **星标**：⭐ 1.7k
- **最近更新**：2026-11-17（32 天前）
- **状态**：专项来源 OCR
- **能力点**：C9 D1 ｜ **归属**：D · RAG 框架、编排与文档解析 › 文档解析大模型：主线与轻量分支
- **项目详情**：文档原生视觉 backbone（MonkeyOCRv2 视觉编码器），针对小字/密集版面提升视觉 token 质量
- **核心能力特点**：自研文档 VLM 时的视觉编码器选项；能力拆解：D1/C9 文档原生视觉 backbone（MonkeyOCRv2 视觉编码器）｜吸收路径：🅳
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.11；依赖约束 python=3.11、torch==2.8.0、torchvision==0.21.0（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`torch`、`torchvision`、`numpy`、`transformers`、`safetensors`、`omegaconf`、`PyYAML`、`timm`、`fairscale`、`iopath`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：2026.07.24 ⚡ We released MonkeyOCRv2-B-Parsing-DFlash（https://huggingface.co/zenosai/MonkeyOCRv2-B-Parsing-DFlash）, enabling vLLM serving with DFlash for up to 2× faster inference. ｜ pip install modelscope；README 佐证：2026.07.24 ⚡ We released MonkeyOCRv2-B-Parsing-DFlash（https://huggingface.co/zenosai/MonkeyOCRv2-B-Parsing-DFlash）, enabling vLLM serving with DFlash for up to 2× faster inference. ｜ pip install modelscope（✅README）

#### 20. OpenBMB/MiniCPM-OCR

- **仓库**：https://github.com/OpenBMB/MiniCPM-OCR ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 1.0k
- **最近更新**：2026-11-19（30 天前，活跃）
- **状态**：专项来源 OCR
- **能力点**：D1 ｜ **归属**：D · RAG 框架、编排与文档解析 › 文档解析大模型：主线与轻量分支
- **项目详情**：带"正确性自评（correctness assessment）"的快速精准 OCR：输出置信/可校验字段，端侧友好
- **核心能力特点**：需要"知道自己哪里不确定"的流水线（低置信自动转人工/转大模型）；能力拆解：D1 带"正确性自评（correctness assessment）"的快速精准｜吸收路径：🅳
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Android、iOS、容器化、CUDA/ROCm（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`Pillow`、`PyYAML`、`numpy`、`pydantic`、`requests`、CUDA/ROCm 加速环境（✅实测（PyPI requires_dist） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：Demo (<a href="https://platform.modelbest.cn/console/playground/document-parse">CN</a> / <a href="https://platform.modelbest.ai/console/playground/document-parse">Global</a>) ｜ <a href="https://platform.modelbest.ai/console/docs/api/document-parse">Free API</a> &nbsp;·&nbsp;；PyPI 官方包 minicpm-ocr 1.0.5（pip/uv 安装）；README 佐证：Demo (<a href="https://platform.modelbest.cn/console/playground/document-parse">CN</a> / <a href="https://platform.modelbest.ai/console/playground/document-parse">Global</a>) ｜ <a href="https://platform.modelbest.ai/console/docs/api/document-parse">Free API</a> &nbsp;·&nbsp;（✅README + ✅实测（PyPI））

#### 21. yigitkonur/api-llm-ocr

- **仓库**：https://github.com/yigitkonur/api-llm-ocr ｜ **许可**：附条件许可 ｜ **星标**：⭐ 900
- **最近更新**：2026-02-21（301 天前，停更风险）
- **状态**：停更301天 ｜ 专项来源 OCR
- **能力点**：C9 D1 ｜ **归属**：D · RAG 框架、编排与文档解析 › 文档解析大模型：主线与轻量分支
- **项目详情**：以视觉 LLM（Gemini 系）做 PDF→Markdown 的高速服务
- **核心能力特点**：大批量、版面复杂但可上云的语料加工；能力拆解：D1/C9 以视觉 LLM（Gemini 系）做 PDF→Markdown 的高速服务｜吸收路径：🅳
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.8（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：服务端（🔶推断（按项目形态））
- **运行环境 · 依赖项**：`license`、`authors`、`maintainers`、`keywords`、`classifiers`、`fastapi`、`uvicorn`、`python-multipart`、`pydantic`、`pydantic-settings`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：pip install -r requirements.txt ｜ OPENAI_API_KEY=your_api_key；需配置 API Key/环境变量；README 佐证：pip install -r requirements.txt ｜ OPENAI_API_KEY=your_api_key（✅README + 📘文档）

#### 22. opendatalab/MinerU-Diffusion

- **仓库**：https://github.com/opendatalab/MinerU-Diffusion ｜ **许可**：MIT ｜ **星标**：⭐ 622
- **最近更新**：2026-06-18（184 天前，停更风险）
- **状态**：停更184天 ｜ 专项来源 OCR
- **能力点**：D1 ｜ **归属**：D · RAG 框架、编排与文档解析 › 文档解析大模型：主线与轻量分支
- **项目详情**：ECCV'26：用扩散解码替代自回归解码做文档 OCR
- **核心能力特点**：论文级实验场：关注长文档幻觉/漏行问题的新架构走向；能力拆解：D1 ECCV'26：用扩散解码替代自回归解码做文档 OCR｜吸收路径：🅳
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python ≥3.9（参考下限）；依赖约束 python=3.12、torch==2.8.0、torchvision==0.23.0（✅README（依赖版本约束））
- **运行环境 · 系统平台**：Linux、CUDA/ROCm（📘文档）
- **运行环境 · 依赖项**：`accelerate`、`einops`、`flash-attn`、`liger-kernel`、`numpy`、`pillow`、`qwen-vl-utils`、`safetensors`、`sentencepiece`、`termcolor`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：<a href="https://huggingface.co/papers/2603.22458"> ｜ ✅ Complete the Nano-vLLM（https://github.com/GeeeekExplorer/nano-vllm） adaptation used by our nano_dvlm engine for single-GPU inference.；README 佐证：<a href="https://huggingface.co/papers/2603.22458"> ｜ ✅ Complete the Nano-vLLM（https://github.com/GeeeekExplorer/nano-vllm） adaptation used by our nano_dvlm engine for single-GPU inference.（✅README）

#### 23. studio-dots-ai/dots.mocr

- **仓库**：https://github.com/studio-dots-ai/dots.mocr ｜ **许可**：MIT ｜ **星标**：⭐ 421
- **最近更新**：2026-03-20（274 天前，停更风险）
- **状态**：停更274天 ｜ 专项来源 OCR
- **能力点**：D1 ｜ **归属**：D · RAG 框架、编排与文档解析 › 文档解析大模型：主线与轻量分支
- **项目详情**：多模态版"Parse Anything from Documents"：图表、化学结构、乐谱、几何图等非常规元素统一解析
- **核心能力特点**：图、表、公式、专业符号都要入库的场景（科研/工程图纸）；能力拆解：D1 多模态版"Parse Anything from Documents"：图表｜吸收路径：🅳
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：>=3.10；依赖约束 python=3.12、torch==2.7.0、torchvision==0.22.0（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：CUDA/ROCm（📘文档）
- **运行环境 · 依赖项**：`gradio`、`PyMuPDF`、`openai`、`qwen_vl_utils`、`transformers`、`huggingface_hub`、`modelscope`、`accelerate`、`cairosvg`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：conda create -n dots_mocr python=3.12 ｜ conda activate dots_mocr；README 佐证：conda create -n dots_mocr python=3.12 ｜ conda activate dots_mocr（✅README）

#### 24. Dicklesworthstone/franken_ocr

- **仓库**：https://github.com/Dicklesworthstone/franken_ocr ｜ **许可**：附条件许可 ｜ **星标**：⭐ 350
- **最近更新**：2026-11-09（40 天前）
- **状态**：专项来源 OCR
- **能力点**：D1 ｜ **归属**：D · RAG 框架、编排与文档解析 › 文档解析大模型：主线与轻量分支
- **项目详情**：纯 Rust、仅 CPU 的 OCR 引擎（Unlimited-OCR / DeepSeek-OCR 系派生）
- **核心能力特点**：边缘/无 GPU 环境复刻 VLM 级解析的尝试；能力拆解：D1 纯 Rust、仅 CPU 的 OCR 引擎（Unlimited-OCR /｜吸收路径：🅳
- **开发环境**：cargo（crates.io 包 `franken_ocr`） ｜ **版本要求**：Rust ≥1.85（edition 2024）（✅实测（仓库 Cargo.toml edition=2024））
- **运行环境 · 系统平台**：Windows、macOS、Linux、CUDA/ROCm（📘文档）
- **运行环境 · 依赖项**：`clap`、`serde`、`serde_json`、`thiserror`、`anyhow`、`asupersync`、`ctrlc`、`num_cpus`、`ft-kernel-cpu`、`ft-core`、`half`、`fsqlite`（✅实测（仓库 Cargo.toml） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：Windows (native, PowerShell): ｜ **One portable binary** | No Python, no CUDA, no FFI at inference, no GPU. Current release assets are about 13 to 17 MB; portable to hosts where ort/CUDA cannot build. |；README 佐证：Windows (native, PowerShell): ｜ **One portable binary** | No Python, no CUDA, no FFI at inference, no GPU. Current release assets are about 13 to 17 MB; portable to hosts where ort/CUDA cannot build. |（✅README）

<a id="grp-k2f"></a>
### 版面结构还原：表格与公式（14 项）

> **电子 PDF 提表**（不走 OCR、零误差）、无线框线表、合并单元格与跨页表还原，以及**手写/印刷公式统一转 LaTeX**（UniMERNet/LaTeX-OCR/Texo）与配套版面工具（对应《开源OCR方案跟踪》§E）。

#### 1. lukas-blecher/LaTeX-OCR

- **仓库**：https://github.com/lukas-blecher/LaTeX-OCR ｜ **许可**：MIT ｜ **星标**：⭐ 16.6k
- **最近更新**：2025-01-18（700 天前，停更风险）
- **状态**：停更700天 ｜ 专项来源 OCR
- **能力点**：D1 ｜ **归属**：D · RAG 框架、编排与文档解析 › 版面结构还原：表格与公式
- **项目详情**：ViT+Transformer 公式图 → LaTeX，含托盘 GUI、API、键盘公式渲染
- **核心能力特点**：拍题/截图转 LaTeX 最成熟的老牌；单公式，不支持整页；能力拆解：D1 ViT+Transformer 公式图 → LaTeX｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python ≥3.7（✅实测（README 安装说明））
- **运行环境 · 系统平台**：容器化（📘文档）
- **运行环境 · 依赖项**：`tqdm>=4.47.0`、`munch>=2.5.0`、`torch>=1.7.1`、`opencv_python_headless>=4.1.1.26`、`requests>=2.22.0`、`einops>=0.3.0`、`x_transformers==0.15.0`、`transformers>=4.18.0`、`tokenizers>=0.13.0`、`numpy>=1.19.5`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：To run the model you need Python 3.7+ ｜ pip install "pix2tex[gui]"；README 佐证：To run the model you need Python 3.7+ ｜ pip install "pix2tex[gui]"（✅README）

#### 2. jsvine/pdfplumber

- **仓库**：https://github.com/jsvine/pdfplumber ｜ **许可**：MIT ｜ **星标**：⭐ 10.9k
- **最近更新**：2026-11-21（28 天前，活跃）
- **状态**：专项来源 OCR
- **能力点**：D1 ｜ **归属**：D · RAG 框架、编排与文档解析 › 版面结构还原：表格与公式
- **项目详情**：电子 PDF 字符级"探查"（坐标、线、矩形、页面可视化调试），配合 extract_table
- **核心能力特点**：电子表格型 PDF 的无损提表首选（不走 OCR，零误差）；扫描 PDF 需先叠 OCR 层；能力拆解：D1 电子 PDF 字符级"探查"（坐标、线、矩形、页面可视化调试）｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：>=3.8（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、跨平台（OS Independent）（✅实测（CI 矩阵） + ✅实测（仓库 pyproject.toml 平台分类器））
- **运行环境 · 依赖项**：`black`、`flake8`、`isort`、`jupyterlab`、`mypy`、`nbexec`、`pandas-stubs`、`pandas`、`py`、`pytest-cov`、`Pillow`、`pdfminer.six`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：Currently tested（tests/） on Python 3.10, 3.11, 3.12, 3.13, 3.14（.github/workflows/tests.yml）. ｜ pip install pdfplumber；PyPI 官方包 pdfplumber 0.11.11（pip/uv 安装）；README 佐证：Currently tested（tests/） on Python 3.10, 3.11, 3.12, 3.13, 3.14（.github/workflows/tests.yml）. ｜ pip install pdfplumber（✅README + ✅实测（PyPI））

#### 3. Layout-Parser/layout-parser

- **仓库**：https://github.com/Layout-Parser/layout-parser ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 5.8k
- **最近更新**：2024-08-15（856 天前，停更风险）
- **状态**：停更856天 ｜ 专项来源 OCR
- **能力点**：D1 ｜ **归属**：D · RAG 框架、编排与文档解析 › 版面结构还原：表格与公式
- **项目详情**：文档图像分析统一工具包（模型无关的版面推理/可视化/评测/坐标处理）
- **核心能力特点**：自研版面模型的"底座 + 调试器"；已低活跃，思路仍值得复用；能力拆解：D1 文档图像分析统一工具包（模型无关的版面推理/可视化/评测/坐标处理）｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.7–3.8（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`pyyaml`（✅实测（PyPI requires_dist））
- **运行环境 · 部署要求**：README 佐证：LayoutParser is also a open platform that enables the sharing of layout detection models and DIA pipelines among the community. ｜ <summary><a href="https://layout-parser.github.io/platform/">Check</a> the LayoutParser open platform</summary>；PyPI 官方包 layoutparser 0.3.4（pip/uv 安装）；README 佐证：LayoutParser is also a open platform that enables the sharing of layout detection models and DIA pipelines among the community. ｜ <summary><a href="https://layout-parser.github.io/platform/">Check</a> the LayoutParser open platform</summary>（✅README + ✅实测（PyPI））

#### 4. atlanhq/camelot

- **仓库**：https://github.com/atlanhq/camelot ｜ **许可**：附条件许可 ｜ **星标**：⭐ 3.7k
- **最近更新**：2023-01-05（1444 天前，停更风险）
- **状态**：已归档 ｜ 专项来源 OCR
- **能力点**：D1 ｜ **归属**：D · RAG 框架、编排与文档解析 › 版面结构还原：表格与公式
- **项目详情**：lattice/stream 两种表格识别，基于 Ghostscript 描线，输出 DataFrame/CSV
- **核心能力特点**：经典方案但停更；新项目优先 pdfplumber / img2table / PP-Structure；能力拆解：D1 lattice/stream 两种表格识别｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：依赖清单不带版本约束、仓库已归档、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：`click`、`matplotlib`、`numpy`、`opencv-python`、`openpyxl`、`pandas`、`pdfminer.six`、`PyPDF2`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：Using conda ｜ $ conda install -c conda-forge camelot-py；README 佐证：$ conda install -c conda-forge camelot-py ｜ $ pip install camelot-py[cv]（✅README）

#### 5. WZBSocialScienceCenter/pdftabextract

- **仓库**：https://github.com/WZBSocialScienceCenter/pdftabextract ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 2.2k
- **最近更新**：2022-06-24（1639 天前，停更风险）
- **状态**：停更1639天 ｜ 专项来源 OCR
- **能力点**：D1 ｜ **归属**：D · RAG 框架、编排与文档解析 › 版面结构还原：表格与公式
- **项目详情**：无框线/坐标法 PDF 表格抽取（OCR 结果坐标 + 版式匹配）
- **核心能力特点**：统计年鉴类"无框线表"的经典解题法；能力拆解：D1 无框线/坐标法 PDF 表格抽取（OCR 结果坐标 + 版式匹配）｜吸收路径：🅰
- **开发环境**：pip / uv / conda（PyPI 包 `pdftabextract`） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：跨平台（OS Independent）、Linux（✅实测（仓库 pyproject.toml 平台分类器） + 📘文档）
- **运行环境 · 依赖项**：`numpy`、`opencv-python`、`scipy`、`hypothesis`、`pandas`、`pytest`、`backcall`、`cycler`、`decorator`、`et-xmlfile`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：This package is available on PyPI（https://pypi.python.org/pypi/pdftabextract/） and can be installed via pip: pip install pdftabextract ｜ You need to convert your PDFs using the **poppler-utils**, a package which is part of most Linux distributions；PyPI 官方包 pdftabextract 0.3.0（pip/uv 安装）；README 佐证：This package is available on PyPI（https://pypi.python.org/pypi/pdftabextract/） and can be installed via pip: pip install pdftabextract ｜ You need to convert your PDFs using the **poppler-utils**, a package which is part of most Linux distributions（✅README + ✅实测（PyPI））

#### 6. tabulapdf/tabula-java

- **仓库**：https://github.com/tabulapdf/tabula-java ｜ **许可**：MIT ｜ **星标**：⭐ 2.0k
- **最近更新**：2025-03-19（640 天前，停更风险）
- **状态**：停更640天 ｜ 专项来源 OCR
- **能力点**：D1 ｜ **归属**：D · RAG 框架、编排与文档解析 › 版面结构还原：表格与公式
- **项目详情**：Java 提表内核 + 桌面版，另有 chezou/tabula-py（https://github.com/chezou/tabula-py）（2.3k, MIT, 2026-11-24）封装
- **核心能力特点**：JVM 生态提表标准件；只对电子 PDF 有效；能力拆解：D1 Java 提表内核 + 桌面版｜吸收路径：🅰
- **开发环境**：Maven / Gradle（JDK） ｜ **版本要求**：JDK ≥11（✅实测（GitHub Actions java-version））
- **运行环境 · 系统平台**：Linux、Windows（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`org.locationtech.jts:jts-core`、`org.slf4j:slf4j-api`、`org.slf4j:slf4j-simple`、`org.apache.pdfbox:pdfbox`、`org.bouncycastle:bcprov-jdk18on`、`org.bouncycastle:bcmail-jdk18on`、`junit:junit`、`commons-cli:commons-cli`、`org.apache.commons:commons-csv`、`com.google.code.gson:gson`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：Download a version of the tabula-java's jar, with all dependencies included, that works on Mac, Windows and Linux from our releases page（../../releases）.；README 佐证：Download a version of the tabula-java's jar, with all dependencies included, that works on Mac, Windows and Linux from our releases page（../../releases）.（✅README）

#### 7. RQLuo/MixTeX-Latex-OCR

- **仓库**：https://github.com/RQLuo/MixTeX-Latex-OCR ｜ **许可**：AGPL-3.0 ｜ **星标**：⭐ 1.6k
- **最近更新**：2025-04-24（604 天前，停更风险）
- **状态**：停更604天 ｜ 专项来源 OCR
- **能力点**：D1 ｜ **归属**：D · RAG 框架、编排与文档解析 › 版面结构还原：表格与公式
- **项目详情**：中英混排 + 公式 + 表格的多模态 LaTeX 识别，纯 CPU 推理
- **核心能力特点**：教学/试卷类混合版面；AGPL 需隔离；能力拆解：D1 中英混排 + 公式 + 表格的多模态 LaTeX 识别｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python ≥3.9（参考下限）；依赖约束 python=3.10.14（✅README（依赖版本约束））
- **运行环境 · 系统平台**：Windows（📘文档）
- **运行环境 · 依赖项**：`altgraph`、`certifi`、`charset-normalizer`、`colorama`、`coloredlogs`、`filelock`、`flatbuffers`、`fsspec`、`huggingface-hub`、`humanfriendly`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：2. Create a new Conda environment: conda create -n mixtex python=3.10.14 ｜ 3. Activate the environment: conda activate mixtex；README 佐证：2. Create a new Conda environment: conda create -n mixtex python=3.10.14 ｜ 3. Activate the environment: conda activate mixtex（✅README）

#### 8. VikParuchuri/texify

- **仓库**：https://github.com/VikParuchuri/texify ｜ **许可**：GPL-3.0 ｜ **星标**：⭐ 1.1k
- **最近更新**：2025-01-29（689 天前，停更风险）
- **状态**：已归档 ｜ 专项来源 OCR
- **能力点**：D1 ｜ **归属**：D · RAG 框架、编排与文档解析 › 版面结构还原：表格与公式
- **项目详情**：Windows 托盘"截图→LaTeX"，作者后续走 surya/zerotex 路线
- **核心能力特点**：老 Windows 用户仍常用；停更，仅作参照；能力拆解：D1 Windows 托盘"截图→LaTeX"｜吸收路径：🅰
- **开发环境**：pip / uv / conda（PyPI 包 `texify`） ｜ **版本要求**：<4.0,>=3.10（✅实测（PyPI requires_python））
- **运行环境 · 系统平台**：Linux、Windows（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`Pillow`、`ftfy`、`pydantic`、`pydantic-settings`、`pypdfium2`、`python-dotenv`、`torch`、`transformers`、CUDA/ROCm 加速环境（✅实测（PyPI requires_dist） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：Texify is an OCR model that converts images or pdfs containing math into markdown and LaTeX that can be rendered by MathJax ($$ and $ are delimiters).  It can run on CPU, GPU, or MPS. ｜ pip install texify；PyPI 官方包 texify 0.2.1（pip/uv 安装）；README 佐证：Texify is an OCR model that converts images or pdfs containing math into markdown and LaTeX that can be rendered by MathJax ($$ and $ are delimiters).  It can run on CPU, GPU, or MPS. ｜ pip install texify（✅README + ✅实测（PyPI））

#### 9. alephpi/Texo

- **仓库**：https://github.com/alephpi/Texo ｜ **许可**：AGPL-3.0 ｜ **星标**：⭐ 920
- **最近更新**：2026-09-18（92 天前）
- **状态**：专项来源 OCR
- **能力点**：D1 ｜ **归属**：D · RAG 框架、编排与文档解析 › 版面结构还原：表格与公式
- **项目详情**：约 20M 参数的极简 LaTeX OCR，浏览器内可跑，支持整页多行
- **核心能力特点**：端侧/网页公式识别；体积小；能力拆解：D1 约 20M 参数的极简 LaTeX OCR｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 hatchling ｜ **版本要求**：>=3.11（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：macOS、浏览器/Web（📘文档）
- **运行环境 · 依赖项**：`albumentations`、`datasets`、`evaluate`、`ftfy`、`lightning`、`onnxruntime-gpu`、`opencv-python`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：Trainable on consumer's-level GPU. ｜ Mine: 50G CPU memory, A40/L40S 46G.；PyPI 官方包 texo 0.0.4（pip/uv 安装）；浏览器端使用；README 佐证：Trainable on consumer's-level GPU. ｜ Mine: 50G CPU memory, A40/L40S 46G.（✅README + ✅实测（PyPI） + 📘文档）

#### 10. xavctn/img2table

- **仓库**：https://github.com/xavctn/img2table ｜ **许可**：MIT ｜ **星标**：⭐ 904
- **最近更新**：2026-11-12（37 天前）
- **状态**：专项来源 OCR
- **能力点**：D1 ｜ **归属**：D · RAG 框架、编排与文档解析 › 版面结构还原：表格与公式
- **项目详情**：图像/PDF 表格定位与结构还原，可插 8 种 OCR 引擎（Tesseract、PaddleOCR、EasyOCR、docTR、PatchTable…）
- **核心能力特点**："先找表再识别"的独立提表组件，合并单元格处理比裸 OCR 好；能力拆解：D1 图像/PDF 表格定位与结构还原｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.10, <3.15；依赖约束 timeout=15（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、Windows（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`dynamic`、`authors`、`classifiers`、`numpy`、`pypdfium2`、`opencv-contrib-python`、`beautifulsoup4`、`xlsxwriter`、`opencv-contrib-python`、`pypdfium2`、`xlsxwriter`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：pip install img2table           | Standard installation, supporting Tesseract | ｜ pip install img2table[paddle]   | For usage with Paddle OCR                   |；PyPI 官方包 img2table 2.0.0（pip/uv 安装）；需配置 API Key/环境变量；README 佐证：pip install img2table           | Standard installation, supporting Tesseract | ｜ pip install img2table[paddle]   | For usage with Paddle OCR                   |（✅README + ✅实测（PyPI） + 📘文档）

#### 11. breezedeus/CnSTD

- **仓库**：https://github.com/breezedeus/CnSTD ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 794
- **最近更新**：2026-07-05（167 天前）
- **状态**：专项来源 OCR
- **能力点**：D1 ｜ **归属**：D · RAG 框架、编排与文档解析 › 版面结构还原：表格与公式
- **项目详情**：中文/英文场景文字检测 + 数学公式检测（MFD），与 CnOCR/Pix2Text 同系
- **核心能力特点**：自组"版面 MFD+MFR"管线时的检测前端；能力拆解：D1 中文/英文场景文字检测 + 数学公式检测（MFD）｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：>=3.8（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：跨平台（OS Independent）、Windows、Linux、CUDA/ROCm（✅实测（仓库 pyproject.toml 平台分类器） + 📘文档）
- **运行环境 · 依赖项**：`aiohappyeyeballs`、`aiohttp`、`aiosignal`、`antlr4-python3-runtime`、`async-timeout`、`attrs`、`certifi`、`charset-normalizer`、`click`、`coloredlogs`、`opencv-python`、`pillow`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：pip install cnstd ｜ pip install cnstd[ort-cpu]；PyPI 官方包 cnstd 1.2.8（pip/uv 安装）；README 佐证：pip install cnstd ｜ pip install cnstd[ort-cpu]（✅README + ✅实测（PyPI））

#### 12. opendatalab/UniMERNet

- **仓库**：https://github.com/opendatalab/UniMERNet ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 513
- **最近更新**：2025-09-28（447 天前，停更风险）
- **状态**：停更447天 ｜ 专项来源 OCR
- **能力点**：D1 ｜ **归属**：D · RAG 框架、编排与文档解析 › 版面结构还原：表格与公式
- **项目详情**：真实世界数学公式识别（UniMER-1M 数据集 + 多 backbone）
- **核心能力特点**：手写/印刷/拍照公式统一识别；与版面管线（公式检测→识别）配合；能力拆解：D1 真实世界数学公式识别（UniMER-1M 数据集 + 多 backbone）｜吸收路径：🅰
- **开发环境**：pip / uv / conda（PyPI 包 `unimernet`） ｜ **版本要求**：>=3.10；依赖约束 python=3.10（✅实测（PyPI requires_python））
- **运行环境 · 系统平台**：Linux（✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：`albumentations`、`evaluate`、`fairscale`、`ftfy`、`iopath`、`matplotlib`、`omegaconf`、`opencv-python`（✅实测（PyPI requires_dist））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 python:3.8）；README 佐证：Welcome to the official repository of UniMERNet, a solution that converts images of mathematical expressions into LaTeX, suitable for a wide range of real-world scenarios. ｜ git clone https://huggingface.co/wanderkid/unimernet_base  # 1.3GB；PyPI 官方包 unimernet 0.2.3（pip/uv 安装）；README 佐证：Welcome to the official repository of UniMERNet, a solution that converts images of mathematical expressions into LaTeX, suitable for a wide range of real-world scenarios. ｜ git clone https://huggingface.co/wanderkid/unimernet_base  # 1.3GB（✅README + ✅实测（PyPI） + ✅实测（仓库 Dockerfile））

#### 13. RapidAI/RapidTable

- **仓库**：https://github.com/RapidAI/RapidTable ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 439
- **最近更新**：2026-04-23（240 天前，停更风险）
- **状态**：停更240天 ｜ 专项来源 OCR
- **能力点**：D1 ｜ **归属**：D · RAG 框架、编排与文档解析 › 版面结构还原：表格与公式
- **项目详情**：PP-Structure / TableMaster / LoST 等序列表格识别模型的 ONNX 推理库，跨语言
- **核心能力特点**：无 Paddle 依赖的表格结构还原；和 RapidOCR 天然配套；能力拆解：D1 PP-Structure / TableMaster / LoST 等序列表｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：>=3.6,<4（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、CUDA/ROCm（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`onnxruntime`、`opencv_python`、`numpy`、`Pillow`、`requests`、`colorlog`、`omegaconf`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：unitable是来源unitable的transformer模型，精度最高，暂仅支持pytorch推理，支持gpu推理加速,训练权重来源于 OhMyTable项目（https://github.com/Sanster/OhMyTable） ｜ 2024.11.24 update：支持gpu推理，适配 rapidOCR 单字识别匹配,支持逻辑坐标返回及可视化 \；README 佐证：unitable是来源unitable的transformer模型，精度最高，暂仅支持pytorch推理，支持gpu推理加速,训练权重来源于 OhMyTable项目（https://github.com/Sanster/OhMyTable） ｜ 2024.11.24 update：支持gpu推理，适配 rapidOCR 单字识别匹配,支持逻辑坐标返回及可视化 \（✅README）

#### 14. JhuoW/OpenMathpix

- **仓库**：https://github.com/JhuoW/OpenMathpix ｜ **许可**：AGPL-3.0 ｜ **星标**：⭐ 184
- **最近更新**：2026-11-14（35 天前）
- **状态**：专项来源 OCR
- **能力点**：D1 ｜ **归属**：D · RAG 框架、编排与文档解析 › 版面结构还原：表格与公式
- **项目详情**：Mathpix Snip 的开源替代：截图即出 LaTeX/Markdown
- **核心能力特点**：个人科研提效工具；能力拆解：D1 Mathpix Snip 的开源替代：截图即出 LaTeX/Markdown｜吸收路径：🅰
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：Node.js ≥22（✅实测（README 安装说明））
- **运行环境 · 系统平台**：Linux、Windows（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`axios@^1.7.0`、`electron-store@^8.2.0`、`katex@^0.16.0`、`onnxruntime-node@1.31.1`、`react@^18.3.0`、`react-dom@^18.3.0`、`react-markdown@^10.0.0`、`rehype-katex@^7.0.0`、`remark-math@^6.0.0`、`sharp@0.35.5`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：**Stays out of your way.** Lives in the system tray and starts with Windows. Optionally copies in ｜ latest release（https://github.com/JhuoW/OpenMathpix/releases/latest） (Windows 10 or 11, x64).；README 佐证：**Stays out of your way.** Lives in the system tray and starts with Windows. Optionally copies in ｜ latest release（https://github.com/JhuoW/OpenMathpix/releases/latest） (Windows 10 or 11, x64).（✅README）

<a id="grp-k2g"></a>
### 文档解析管线与服务化（13 项）

> **版面、阅读顺序、表格与公式的解析层**（对应《开源OCR方案跟踪》§D）与**把解析能力变成可被 Agent 直接调用的服务**（MCP/REST/gRPC 封装、批量 API、镜像化交付）。**决定 RAG 检索质量的关键在解析层；「解析层 → Agent 工具」的关键一跳在服务化。**

#### 1. Docling

- **仓库**：https://github.com/docling-project/docling ｜ **许可**：MIT ｜ **星标**：⭐ 71.1k（较 11-20 +301）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：改名→docling-project/docling（原 DS4SD/Docling） ｜ 专项来源 OCR
- **能力点**：D1 ｜ **归属**：D · RAG 框架、编排与文档解析 › 文档解析管线与服务化
- **项目详情**：IBM 开源：PDF/DOCX/PPTX/XLSX/HTML/图片/音频统一 → DoclingDocument（带版面模型 SmolDocling/GraniteVision、表格、公式、阅读序），导出 Markdown/JSON，与 LangChain/LlamaIndex 原生对接
- **核心能力特点**：企业级"文档→数据"最完整的 MIT 方案，schema 严谨、可扩展自定义格式，几乎是为 GenAI/RAG 设计的；能力拆解：D1｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 hatchling ｜ **版本要求**：>=3.10,<4.0（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：macOS、Linux、Windows、CUDA/ROCm（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`keywords`、`classifiers`、`authors`、`pydantic`、`docling-core`、`pydantic-settings`、`filetype`、`requests`、`certifi`、`pluggy`、`docling-slim`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 node:20-slim、python:3.11-slim-bookworm）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：👓 Support for several Visual Language Models, such as (GraniteDocling（https://huggingface.co/ibm-granite/granite-docling-258M）) ｜ pip install docling；PyPI 官方包 docling 2.153.0（pip/uv 安装）；README 佐证：👓 Support for several Visual Language Models, such as (GraniteDocling（https://huggingface.co/ibm-granite/granite-docling-258M）) ｜ pip install docling（✅README + ✅实测（Dockerfile） + ✅实测（PyPI） + ✅实测（仓库 Dockerfile））

#### 2. marker

- **仓库**：https://github.com/datalab-to/marker ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 41.1k（较 11-20 +96）
- **最近更新**：2026-11-20（29 天前，活跃）
- **状态**：专项来源 OCR
- **能力点**：D1 ｜ **归属**：D · RAG 框架、编排与文档解析 › 文档解析管线与服务化
- **项目详情**：高准确率 PDF/EPUB/MOBI/IPNB → Markdown/HTML/LaTeX/JSON，OCR 模式 + 版面（surya）+ 公式 + 图片描述（可选），WebUI、批量 API
- **核心能力特点**：长文献批量转 Markdown 的工程首选；输出可裁剪（分章节/页范围），速度/精度平衡好；能力拆解：D1｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 hatchling ｜ **版本要求**：>=3.10,<4（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、CUDA/ROCm、macOS、容器化、纯 CPU 可跑（✅实测（CI 工作流） + ✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`license`、`authors`、`keywords`、`pillow`、`pydantic`、`pydantic-settings`、`python-dotenv`、`psutil`、`tqdm`、`ftfy`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：Works on GPU, CPU, or MPS ｜ Try Datalab's Managed Platform；README 佐证：Works on GPU, CPU, or MPS ｜ Try Datalab's Managed Platform（✅README）

#### 3. pymupdf/PyMuPDF

- **仓库**：https://github.com/pymupdf/PyMuPDF ｜ **许可**：AGPL-3.0 ｜ **星标**：⭐ 11.2k
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：专项来源 OCR
- **能力点**：D1 ｜ **归属**：D · RAG 框架、编排与文档解析 › 文档解析管线与服务化
- **项目详情**：布局感知的 PDF 引擎：文本/图片/向量/表格结构抽取、重渲染、OCR 集成（tessdata/ocrmypdf）
- **核心能力特点**：所有 Python PDF 方案的地基；电子 PDF 优先走它（无需真 OCR）；商用需商业许可或隔离；能力拆解：D1 布局感知的 PDF 引擎：文本/图片/向量/表格结构抽取、重渲染、OCR 集｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Windows、macOS（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`pymupdf-layout`、`pymupdf4llm`、`pymupdf_layout`、CUDA/ROCm 加速环境（✅实测（PyPI requires_dist） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：pip install --upgrade pymupdf ｜ pip install --force-reinstall --no-cache-dir pymupdf；PyPI 官方包 pymupdf 2.2（pip/uv 安装）；README 佐证：pip install --upgrade pymupdf ｜ pip install --force-reinstall --no-cache-dir pymupdf（✅README + ✅实测（PyPI））

#### 4. opendatalab/PDF-Extract-Kit

- **仓库**：https://github.com/opendatalab/PDF-Extract-Kit ｜ **许可**：AGPL-3.0 ｜ **星标**：⭐ 10.1k
- **最近更新**：2025-01-03（715 天前，停更风险）
- **状态**：停更715天 ｜ 专项来源 OCR
- **能力点**：D1 ｜ **归属**：D · RAG 框架、编排与文档解析 › 文档解析管线与服务化
- **项目详情**：高质量 PDF 抽取套件（公式检测/识别、版面、表格、OCR 组合管线），MinerU 的前身式组件库
- **核心能力特点**：想自组解析管线时的算法弹药库；AGPL-3.0 + 已低活跃，新项目更建议直接用 MinerU；能力拆解：D1 高质量 PDF 抽取套件（公式检测/识别、版面、表格、OCR 组合管线）｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.10；依赖约束 python=3.10（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：`authors`、`license`、`PyPDF2`、`matplotlib`、`pyyaml`、`frontend`、`pymupdf`、`^4.6.0`、`omegaconf`、`ultralytics`、`doclayout-yolo`、`opencv-python`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：conda create -n pdf-extract-kit-1.0 python=3.10 ｜ conda activate pdf-extract-kit-1.0；PyPI 官方包 pdf-extract-kit 0.1.0（pip/uv 安装）；README 佐证：conda create -n pdf-extract-kit-1.0 python=3.10 ｜ conda activate pdf-extract-kit-1.0（✅README + ✅实测（PyPI））

#### 5. oomol-lab/pdf-craft

- **仓库**：https://github.com/oomol-lab/pdf-craft ｜ **许可**：MIT ｜ **星标**：⭐ 6.8k
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：专项来源 OCR
- **能力点**：B8 D1 ｜ **归属**：D · RAG 框架、编排与文档解析 › 文档解析管线与服务化
- **项目详情**：PDF 转多格式（重点 Markdown），支持版面并行、表格、公式、扫描件识别，中文文档优化
- **核心能力特点**：中文 PDF 转 Markdown 的"开箱可用"桌面/服务方案；对论文、公文友好；能力拆解：D1/B8 PDF 转多格式（重点 Markdown）｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包），构建后端 poetry ｜ **版本要求**：>=3.11,<3.14（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、CUDA/ROCm（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`license`、`authors`、`maintainers`、`keywords`、`classifiers`、`pdf2image`、`pypdf`、`tiktoken`、`openai`、`json-repair`、`doc-page-extractor`、`epub-generator`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：<td width="33.33%" valign="top">No GPU or model setup required. Convert scanned PDFs to EPUB or Markdown and translate whole books online with pay-as-you-go credits.</td> ｜ <td width="33.33%" valign="top">Run locally on your own hardware or remote OCR endpoint with <code>pip install pdf-craft</code>. Full control over models, providers, and files.</td>；PyPI 官方包 pdf-craft 2.6.7（pip/uv 安装）；需配置 API Key/环境变量；README 佐证：<td width="33.33%" valign="top">No GPU or model setup required. Convert scanned PDFs to EPUB or Markdown and translate whole books online with pay-as-you-go credits.</td> ｜ <td width="33.33%" valign="top">Run locally on your own hardware or remote OCR endpoint with <code>pip install pdf-craft</code>. Full control over models, providers, and files.</td>（✅README + ✅实测（PyPI） + 📘文档）

#### 6. breezedeus/Pix2Text

- **仓库**：https://github.com/breezedeus/Pix2Text ｜ **许可**：MIT ｜ **星标**：⭐ 3.3k
- **最近更新**：2026-08-23（118 天前）
- **状态**：专项来源 OCR
- **能力点**：B8 D1 ｜ **归属**：D · RAG 框架、编排与文档解析 › 文档解析管线与服务化
- **项目详情**：小模型版面+表格+公式+文本一体识别，输出 Markdown/LaTeX/HTML，纯 CPU 也可跑，本地训练脚本齐全
- **核心能力特点**：想"轻量本地方案 + 自己微调"的团队；中文文档效果好，权重体积小；能力拆解：D1/B8 小模型版面+表格+公式+文本一体识别｜吸收路径：🅱
- **开发环境**：pip / uv / conda（PyPI 包 `pix2text`） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：跨平台（OS Independent）、macOS（✅实测（仓库 pyproject.toml 平台分类器） + 📘文档）
- **运行环境 · 依赖项**：`aiohttp`、`aiosignal`、`albucore`、`albumentations`、`annotated-types`、`antlr4-python3-runtime`、`appdirs`、`async-timeout`、`attrs`、`certifi`、`cnocr`、`cnstd`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：👨🏻‍💻 Demo（https://huggingface.co/spaces/breezedeus/Pix2Text-Demo） | ｜ **Layout Analysis Model**: breezedeus/pix2text-layout（https://huggingface.co/breezedeus/pix2text-layout） (Mirror（https://hf-mirror.com/breezedeus/pix2text-layout）).；PyPI 官方包 pix2text 1.1.7（pip/uv 安装）；README 佐证：👨🏻‍💻 Demo（https://huggingface.co/spaces/breezedeus/Pix2Text-Demo） | ｜ **Layout Analysis Model**: breezedeus/pix2text-layout（https://huggingface.co/breezedeus/pix2text-layout） (Mirror（https://hf-mirror.com/breezedeus/pix2text-layout）).（✅README + ✅实测（PyPI））

#### 7. CatchTheTornado/text-extract-api

- **仓库**：https://github.com/CatchTheTornado/text-extract-api ｜ **许可**：MIT ｜ **星标**：⭐ 3.2k
- **最近更新**：2025-12-08（376 天前，停更风险）
- **状态**：停更376天 ｜ 专项来源 OCR
- **能力点**：D1 ｜ **归属**：D · RAG 框架、编排与文档解析 › 文档解析管线与服务化
- **项目详情**：Docker 一体化 OCR/抽取 API：MinerU/Textract/GPT 等后端可选，统一 REST/批量接口
- **核心能力特点**：团队要"一个内部 OCR 网关"时的参考实现，选型可切换；能力拆解：D1 Docker 一体化 OCR/抽取 API：MinerU/Textract/｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.8（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、容器化（✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`authors`、`fastapi`、`easyocr`、`celery`、`redis`、`opencv-python-headless`、`pdf2image`、`ollama`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 celery_worker、fastapi_app、ollama、redis）；README 佐证：**No Cloud/external dependencies** all you need: PyTorch based OCR (EasyOCR) + Ollama are shipped and configured via docker-compose no data is sent outside your dev/server environment, ｜ You might want to run the app directly on your machine for development purposes OR to use for example Apple GPUs (which are not supported by Docker at the moment).；README 佐证：**No Cloud/external dependencies** all you need: PyTorch based OCR (EasyOCR) + Ollama are shipped and configured via docker-compose no data is sent outside your dev/server environment, ｜ You might want to run the app directly on your machine for development purposes OR to use for example Apple GPUs (which are not supported by Docker at the moment).（✅README + ✅实测（仓库 compose 文件））

#### 8. NanoNets/docext

- **仓库**：https://github.com/NanoNets/docext ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 2.1k
- **最近更新**：2026-03-17（277 天前，停更风险）
- **状态**：停更277天 ｜ 专项来源 OCR
- **能力点**：B8 D1 ｜ **归属**：D · RAG 框架、编排与文档解析 › 文档解析管线与服务化
- **项目详情**：On-prem 的 OCR-free 非结构化抽取 + Markdown 转换 + 抽取基准评测 API
- **核心能力特点**：私有化文档抽取服务与"自家评测"配套（前身 paper-convert 系）；能力拆解：D1/B8 On-prem 的 OCR-free 非结构化抽取 + Markdown 转｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：>=3.11（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、跨平台（OS Independent）、macOS（✅实测（CI 矩阵） + ✅实测（仓库 pyproject.toml 平台分类器） + 📘文档）
- **运行环境 · 依赖项**：`accelerate`、`gradio`、`json-repair`、`litellm`、`loguru`、`mdpd`、`numpy`、`pandas`、`pdf2image`、`PyMuPDF`、`gradio`、`python-levenshtein`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 vllm/vllm-openai:v0.8.2）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：📢 Read the full announcement（https://nanonets.com/research/nanonets-ocr-s） | 🤗 Hugging Face model（https://huggingface.co/nanonets/Nanonets-OCR-s） ｜ **On-premises deployment**: Run entirely on your own infrastructure (Linux, MacOS)；PyPI 官方包 docext 0.1.14（pip/uv 安装）；README 佐证：📢 Read the full announcement（https://nanonets.com/research/nanonets-ocr-s） | 🤗 Hugging Face model（https://huggingface.co/nanonets/Nanonets-OCR-s） ｜ **On-premises deployment**: Run entirely on your own infrastructure (Linux, MacOS)（✅README + ✅实测（Dockerfile） + ✅实测（PyPI） + ✅实测（仓库 Dockerfile））

#### 9. docling-project/docling-serve

- **仓库**：https://github.com/docling-project/docling-serve ｜ **许可**：MIT ｜ **星标**：⭐ 1.9k
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：专项来源 OCR
- **能力点**：D1 ｜ **归属**：D · RAG 框架、编排与文档解析 › 文档解析管线与服务化
- **项目详情**：把 docling 做成可扩展 REST/gRPC 服务（任务队列、格式转换、图像产物）
- **核心能力特点**：docling 团队官方服务化路径，K8s 友好；能力拆解：D1 把 docling 做成可扩展 REST/gRPC 服务（任务队列、格式转换｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.10（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、容器化、Kubernetes（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`license`、`authors`、`maintainers`、`classifiers`、`docling-core`、`docling-jobkit`、`docling-mcp`、`docling-slim`、`fastapi`、`opentelemetry-api`、`opentelemetry-exporter-otlp`、`opentelemetry-exporter-prometheus`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 docling-otel、docling-serve、docling-worker、grafana、grafana-data）；README 佐证：pip install docling-serve ｜ For deployment using Docker Compose, see docs/deployment.md（docs/deployment.md）.；PyPI 官方包 docling-serve 1.40.0（pip/uv 安装）；README 佐证：pip install docling-serve ｜ For deployment using Docker Compose, see docs/deployment.md（docs/deployment.md）.（✅README + ✅实测（PyPI） + ✅实测（仓库 compose 文件））

#### 10. drmingler/docling-api

- **仓库**：https://github.com/drmingler/docling-api ｜ **许可**：MIT ｜ **星标**：⭐ 1.5k
- **最近更新**：2026-08-04（137 天前）
- **状态**：专项来源 OCR
- **能力点**：B8 D1 ｜ **归属**：D · RAG 框架、编排与文档解析 › 文档解析管线与服务化
- **项目详情**：易部署可扩展的 docling 后端服务，多格式 → Markdown/JSON
- **核心能力特点**：想用 docling 但不想自己写服务的团队；能力拆解：D1/B8 易部署可扩展的 docling 后端服务｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python ≥3.9（参考下限）；依赖约束 celery_worker=1、celery_worker=3（✅README（依赖版本约束））
- **运行环境 · 系统平台**：Linux、macOS、容器化（✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`python`、`fastapi`、`uvicorn`、`docling`、`python-multipart`、`celery`、`flower`、`redis`、`gunicorn`、CUDA/ROCm 加速环境（✅实测（仓库 pyproject.toml） + 📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 app、celery_worker、flower、model_cache、redis）；镜像含 CUDA 运行时；README 佐证：GPU-accelerated processing for improved performance ｜ Python 3.12 or higher；README 佐证：GPU-accelerated processing for improved performance ｜ Python 3.12 or higher（✅README + ✅实测（Dockerfile） + ✅实测（仓库 compose 文件））

#### 11. SylphxAI/anymd

- **仓库**：https://github.com/SylphxAI/anymd ｜ **许可**：MIT ｜ **星标**：⭐ 1.1k
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：专项来源 OCR
- **能力点**：B8 D1 ｜ **归属**：D · RAG 框架、编排与文档解析 › 文档解析管线与服务化
- **项目详情**：任意文件（PDF/Word/PPT/Excel/EPUB/HTML/网页）→ 干净 Markdown，为 Agent 上下文优化
- **核心能力特点**：面向 Agent/LLM 的轻量摄取器，依赖少；能力拆解：D1/B8 任意文件（PDF/Word/PPT/Excel/EPUB/HTML/网页）→｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.10–3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、命令行工具、Windows、macOS、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`@biomejs/biome`、`@types/bun`、`@types/node`、`@types/pngjs`、`markdown-it`、`pngjs`、`typescript`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 debian:bookworm-slim、rust:1.100.0-bookworm）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：PDF, Word, PowerPoint, Excel, EPUB, HTML and web pages, images (OCR), audio and video (metadata, subtitles, transcripts). A fast Rust MCP server and CLI that runs on your machine. No API key. ｜ From PyPI（https://pypi.org/project/anymd/）: pip install anymd to install the CLI and Python API, or uvx anymd to run the CLI without a separate install.；需配置 API Key/环境变量；README 佐证：PDF, Word, PowerPoint, Excel, EPUB, HTML and web pages, images (OCR), audio and video (metadata, subtitles, transcripts). A fast Rust MCP server and CLI that runs on your machine. No API key. ｜ From PyPI（https://pypi.org/project/anymd/）: pip install anymd to install the CLI and Python API, or uvx anymd to run the CLI without a separate install.（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile） + 📘文档）

#### 12. adithya-s-k/marker-api

- **仓库**：https://github.com/adithya-s-k/marker-api ｜ **许可**：GPL-3.0 ｜ **星标**：⭐ 979
- **最近更新**：2024-10-15（795 天前，停更风险）
- **状态**：停更795天 ｜ 专项来源 OCR
- **能力点**：D1 ｜ **归属**：D · RAG 框架、编排与文档解析 › 文档解析管线与服务化
- **项目详情**：marker 的 FastAPI 封装（异步、批量、并发）
- **核心能力特点**：快速给 marker 加 HTTP 接口；GPL-3.0 注意隔离部署；能力拆解：D1 marker 的 FastAPI 封装（异步、批量、并发）｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python ≥3.9（✅实测（README 安装说明））
- **运行环境 · 系统平台**：Linux、容器化、Kubernetes（✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`python`、`requests`、`tqdm`、`aiohttp`、`asyncio`、CUDA/ROCm 加速环境（✅实测（仓库 pyproject.toml） + 📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 app、celery_worker、flower、redis）；镜像含 CUDA 运行时；README 佐证：**GPU/CPU Support** 💻⚡: Supports both CPU and GPU for intensive processing. ｜ **Docker and Kubernetes Support** 🐳🛠️: Full Docker support for both CPU and GPU setups, and Kubernetes (coming soon).；官方容器镜像：marker-api-cpu-image、marker-api-gpu-image、redis:7.2.4-alpine；README 佐证：**GPU/CPU Support** 💻⚡: Supports both CPU and GPU for intensive processing. ｜ **Docker and Kubernetes Support** 🐳🛠️: Full Docker support for both CPU and GPU setups, and Kubernetes (coming soon).（✅README + ✅实测（Dockerfile） + ✅实测（compose / 安装文档中的镜像引用） + ✅实测（仓库 compose 文件））

#### 13. docling-project/docling-mcp

- **仓库**：https://github.com/docling-project/docling-mcp ｜ **许可**：MIT ｜ **星标**：⭐ 804
- **最近更新**：2026-11-23（26 天前，活跃）
- **状态**：专项来源 OCR
- **能力点**：D1 ｜ **归属**：D · RAG 框架、编排与文档解析 › 文档解析管线与服务化
- **项目详情**：Docling 的 MCP Server：让 Agent 直接调文档解析
- **核心能力特点**：Agent 化文档工作流的现成桥；能力拆解：D1 Docling 的 MCP Server：让 Agent 直接调文档解析｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包），构建后端 hatchling ｜ **版本要求**：>=3.10；依赖约束 docling-mcp<3.0.0（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`license-files`、`authors`、`maintainers`、`keywords`、`classifiers`、`docling-core`、`docling-slim`、`mcp`、`python-dotenv`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：pip install "docling-mcp<3.0.0" ｜ pip install docling-mcp；PyPI 官方包 docling-mcp 3.5.1（pip/uv 安装）；需配置 API Key/环境变量；README 佐证：pip install "docling-mcp<3.0.0" ｜ pip install docling-mcp（✅README + ✅实测（PyPI） + 📘文档）

<a id="sub-k3"></a>
## 图谱与新型检索（24 项）

> 对应《能力索引》**能力编号 D4 知识图谱增强**。GraphRAG / 知识图谱 / 无向量推理式检索 / 联邦检索 / 端侧索引；对应《本地RAG知识库系统跟踪》§D。

<a id="grp-k3a"></a>
### GraphRAG、知识图谱与新型检索（24 项）

> 能力码 **D4 知识图谱增强**（对应《本地RAG知识库系统跟踪》§D）＋ **不建向量索引的检索范式**（目录层级推理式检索、端侧高压缩索引、事件驱动、不搬数据的联邦检索）。**前者解决多跳与全局性问题（索引成本高一个数量级），后者代表下一代表架构、值得跟踪其产品化速度。**

#### 1. LightRAG

- **仓库**：https://github.com/HKUDS/LightRAG ｜ **许可**：MIT ｜ **星标**：⭐ 40.9k（较 11-20 +88）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：专项来源 RAG
- **能力点**：D4 ｜ **归属**：D · 图谱与新型检索
- **项目详情**：EMNLP'25：图结构 + 双层检索（low-level 实体/high-level 主题），增量更新友好，可接 neo4j/Milvus/PG
- **核心能力特点**：性价比最优的 GraphRAG：比微软版省一个数量级算力，落地速度最快，中文社区资料多；能力拆解：D4 轻量图谱｜吸收路径：🅰🇨🇳
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.11（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、Windows、命令行工具、macOS、容器化（✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`dynamic`、`authors`、`license`、`classifiers`、`aiohttp`、`configparser`、`google-api-core`、`google-genai`、`json_repair`、`nano-vectordb`、Milvus（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 lightrag、milvus、milvus-etcd、milvus-etcd_data、milvus-minio）；README 佐证：source .venv/bin/activate  # Windows: .venv\Scripts\activate ｜ pip install "lightrag-hku[api]"；需配置 API Key/环境变量；README 佐证：source .venv/bin/activate  # Windows: .venv\Scripts\activate ｜ pip install "lightrag-hku[api]"（✅README + ✅实测（仓库 compose 文件） + 📘文档）

#### 2. VectifyAI/PageIndex

- **仓库**：https://github.com/VectifyAI/PageIndex ｜ **许可**：MIT ｜ **星标**：⭐ 40.8k
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：专项来源 RAG
- **能力点**：D4 ｜ **归属**：D · 图谱与新型检索
- **项目详情**："无向量"推理式 RAG：像人查手册一样按目录层级（Tree Index）逐层定位长文档
- **核心能力特点**：长且结构清晰的文档（财报、手册、法规）；避免嵌入检索丢结构，检索过程可解释；能力拆解：D4 "无向量"推理式 RAG：像人查手册一样按目录层级（Tree Index）逐｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.10–3.13（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`Pillow`、`PyPDF2`、`litellm`、`mcp`、`openai`、`openai-agents`、`pypdfium2`、`python-dotenv`（✅实测（PyPI requires_dist））
- **运行环境 · 部署要求**：README 佐证：pip install -U pageindex ｜ os.environ["OPENAI_API_KEY"] = "your-openai-key"；PyPI 官方包 pageindex 0.7.5（pip/uv 安装）；需配置 API Key/环境变量；README 佐证：pip install -U pageindex ｜ os.environ["OPENAI_API_KEY"] = "your-openai-key"（✅README + ✅实测（PyPI） + 📘文档）

#### 3. graphrag

- **仓库**：https://github.com/microsoft/graphrag ｜ **许可**：MIT ｜ **星标**：⭐ 36.8k（较 11-20 +67）
- **最近更新**：2026-11-25（24 天前，活跃）
- **状态**：专项来源 RAG
- **能力点**：D4 ｜ **归属**：D · 图谱与新型检索
- **项目详情**：LLM 抽取实体/关系 → 分层社区摘要 → 全局/局部检索；索引与查询解耦，配置驱动
- **核心能力特点**："全局性/摘要性"问题（跨千份文档的主题、归因）最强范式；索引成本高（Token 与算力）需预算；能力拆解：D4 社区摘要｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：>=3.11,<3.14（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：`classifiers`、`authors`、`graphrag-cache`、`graphrag-chunking`、`graphrag-common`、`graphrag-input`、`graphrag-llm`、`graphrag-storage`、`graphrag-vectors`、`graspologic-native`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 mcr.microsoft.com/oryx/python:3.11）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；PyPI 官方包 graphrag 3.3.0（pip/uv 安装）（✅实测（Dockerfile） + ✅实测（PyPI） + ✅实测（仓库 Dockerfile））

#### 4. cognee

- **仓库**：https://github.com/topoteretes/cognee ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 33.6k（较 11-20 +196）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：专项来源 RAG
- **能力点**：A8 D4 ｜ **归属**：D · 图谱与新型检索
- **项目详情**：AI 记忆/知识平台：数据 → 知识图谱 + 向量 + 关系约束的统一记忆层，多后端、可自托管
- **核心能力特点**："要图谱又要向量"的统一底座，工程化与许可比 GraphRAG 系友好；能力拆解：A8/D4 记忆→知识图谱管线（ECL）｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 hatchling ｜ **版本要求**：>=3.10,<3.15（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：macOS、Linux、Windows（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`authors`、`classifiers`、`openai`、`python-dotenv`、`pydantic`、`pydantic-settings`、`typing_extensions`、`numpy`、`sqlalchemy`、`aiosqlite`、`aiofiles`、`aiohttp`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 cognee、cognee-mcp、cognee-network、cognee_data、cognee_system）；README 佐证：<p>Cognee - The Free Open-Source AI Memory Platform for Agents</p> ｜ <a href="https://www.reddit.com/r/AIMemory/">Join r/AIMemory</a>；PyPI 官方包 cognee 1.6.10（pip/uv 安装）；需配置 API Key/环境变量；README 佐证：<p>Cognee - The Free Open-Source AI Memory Platform for Agents</p> ｜ <a href="https://www.reddit.com/r/AIMemory/">Join r/AIMemory</a>（✅README + ✅实测（PyPI） + ✅实测（仓库 compose 文件） + 📘文档）

#### 5. RAG-Anything

- **仓库**：https://github.com/HKUDS/RAG-Anything ｜ **许可**：MIT ｜ **星标**：⭐ 24.8k
- **最近更新**：2026-11-23（26 天前，活跃）
- **状态**：专项来源 RAG
- **能力点**：D10 ｜ **归属**：D · 图谱与新型检索
- **项目详情**："All-in-One RAG"：图文表混合模态、自动结构化（与 MinerU 生态联动）
- **核心能力特点**：多模态文档知识库一体化，与解析层衔接最紧；能力拆解：D10 多模态RAG｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.10（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、跨平台（OS Independent）、Windows、macOS（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（仓库 pyproject.toml 平台分类器） + 📘文档）
- **运行环境 · 依赖项**：`dynamic`、`authors`、`license`、`classifiers`、`huggingface_hub`、`lightrag-hku`、`3.14`、`mineru`、`tqdm`、`lightrag-hku`、`mineru`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 raganything、raganything-cache、raganything-data、raganything-output）；README 佐证：pip install raganything ｜ pip install 'raganything[all]'              # All optional features (Docling not included)；PyPI 官方包 raganything 1.4.4（pip/uv 安装）；README 佐证：pip install raganything ｜ pip install 'raganything[all]'              # All optional features (Docling not included)（✅README + ✅实测（PyPI） + ✅实测（仓库 compose 文件））

#### 6. StarTrail-org/LEANN

- **仓库**：https://github.com/StarTrail-org/LEANN ｜ **许可**：MIT ｜ **星标**：⭐ 13.8k
- **最近更新**：2026-11-24（25 天前，活跃）
- **状态**：专项来源 RAG
- **能力点**：D3 D4 ｜ **归属**：D · 图谱与新型检索
- **项目详情**：MLsys'26 最佳论文：面向"任何设备"的端侧 RAG，高压缩、低内存检索
- **核心能力特点**：移动端/边缘知识库落地路线；关注其能否被产品化吸收；能力拆解：D3/D4 MLsys'26 最佳论文：面向"任何设备"的端侧 RAG｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.10（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、CUDA/ROCm、Windows、macOS、纯 CPU 可跑（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`leann-core`、`leann-backend-hnsw`、`typer`、`numpy`、`torch`、`tqdm`、`datasets`、`evaluate`、`colorama`、`boto3`、`leann-backend-diskann`、`leann-backend-hnsw`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 openclaw-test）；README 佐证：<b>GPU Acceleration</b> or <b>More Integrations</b> next.<br> ｜ 🪶 **Lightweight:** Graph-based recomputation eliminates heavy embedding storage, while smart graph pruning and CSR format minimize graph storage overhead. Always less storage, less memory usage!；PyPI 官方包 leann 0.3.9（pip/uv 安装）；README 佐证：<b>GPU Acceleration</b> or <b>More Integrations</b> next.<br> ｜ 🪶 **Lightweight:** Graph-based recomputation eliminates heavy embedding storage, while smart graph pruning and CSR format minimize graph storage overhead. Always less storage, less memory usage!（✅README + ✅实测（PyPI） + ✅实测（仓库 compose 文件））

#### 7. FalkorDB

- **仓库**：https://github.com/FalkorDB/FalkorDB ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 10.6k
- **最近更新**：2026-12-13（6 天前，活跃）
- **状态**：活跃
- **能力点**：D3 D4 ｜ **归属**：D · 图谱与新型检索
- **项目详情**：A super fast Graph Database uses GraphBLAS under the hood for its sparse adjacency matrix graph representation. Our goal is to provide the best Knowledge Graph for LLM (GraphRAG).
- **核心能力特点**：能力拆解：D4 知识图谱增强：图数据库：以稀疏矩阵与线性代数做查询，兼容图查询语言，面向检索增强与代理记忆场景提供低延迟多跳遍历。 / D3 混合检索+重排｜吸收路径：🅱
- **开发环境**：cargo（Rust 工具链） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：macOS、Linux、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`thiserror`、`arcstr`、`crossfire`、`graph`、`libc`、`parking_lot`、`valkey-module`、`roaring`、`rustc-hash`、`ryu`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 $BUILD_IMAGE、${C_IMAGE}）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：<h3>Powering Generative AI, Agent Memory, Cloud Security, and Fraud Detection</h3> ｜ docker run -p 6379:6379 -p 3000:3000 -it --rm -v ./data:/var/lib/falkordb/data falkordb/falkordb；README 佐证：<h3>Powering Generative AI, Agent Memory, Cloud Security, and Fraud Detection</h3> ｜ docker run -p 6379:6379 -p 3000:3000 -it --rm -v ./data:/var/lib/falkordb/data falkordb/falkordb（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

#### 8. KAG

- **仓库**：https://github.com/OpenSPG/KAG ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 9.2k（较 11-20 +13）
- **最近更新**：2026-11-19（30 天前，活跃）
- **状态**：活跃
- **能力点**：D4 ｜ **归属**：D · 图谱与新型检索
- **项目详情**：KAG is a logical form-guided reasoning and retrieval framework based on OpenSPG engine and LLMs. It is used to build logical reasoning and factual Q&A solutions for professional domain knowledge bases. It can effectively overcome the shortcomings of the traditional RAG vector similarity calculation model.
- **核心能力特点**：能力拆解：D4 逻辑推理+知识对齐｜吸收路径：🅳🇨🇳
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：>=3.8；依赖约束 python=3.10（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、Windows、macOS、容器化（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`requirements.txt`、`r`、`#`、`wget`、`pytest`、`json5`、`retrying`、`tabulate`、`jieba`、`nltk`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：macOS User：macOS Monterey 12.6 or later ｜ Linux User：CentOS 7 / Ubuntu 20.04 or later；README 佐证：macOS User：macOS Monterey 12.6 or later ｜ Linux User：CentOS 7 / Ubuntu 20.04 or later（✅README）

#### 9. neo4j-labs/llm-graph-builder

- **仓库**：https://github.com/neo4j-labs/llm-graph-builder ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 5.3k
- **最近更新**：2026-11-01（48 天前）
- **状态**：专项来源 RAG
- **能力点**：D4 ｜ **归属**：D · 图谱与新型检索
- **项目详情**：从非结构化文档自动构建知识图谱的可视化产品（含 API/批处理）
- **核心能力特点**："文档→图谱"流水线带 UI，适合做治理演示与冷启动；能力拆解：D4 从非结构化文档自动构建知识图谱的可视化产品（含 API/批处理）｜吸收路径：🅰
- **开发环境**：Jupyter / Python 内核 ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux、Windows、容器化（✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`torch`、`torchvision`、`torchaudio`、`asyncio`、`boto3`、`botocore`、`certifi`、`fastapi`、`fastapi-health`、`fireworks-ai`、`google-api-core`、`google-auth`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 backend、frontend、net）；README 佐证：**Python 3.12 or higher** (for local/separate backend deployment) ｜ If using **Neo4j Desktop**, you will need to deploy the backend and frontend separately (docker-compose is not supported).；README 佐证：**Python 3.12 or higher** (for local/separate backend deployment) ｜ If using **Neo4j Desktop**, you will need to deploy the backend and frontend separately (docker-compose is not supported).（✅README + ✅实测（仓库 compose 文件））

#### 10. KnowledgeGraphData

- **仓库**：https://github.com/ownthink/KnowledgeGraphData ｜ **许可**：未检出 ｜ **星标**：⭐ 5.2k
- **最近更新**：2026-11-10（39 天前）
- **状态**：活跃
- **能力点**：D4 ｜ **归属**：D · 图谱与新型检索
- **项目详情**：史上最大规模1.4亿中文知识图谱开源下载
- **核心能力特点**：能力拆解：D4 知识图谱增强：中文知识图谱数据集：一亿四千万条实体属性与实体关系三元组，按表格形式组织，可作图谱构建与问答的底料。｜吸收路径：🔖选型参考
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

#### 11. memgraph

- **仓库**：https://github.com/memgraph/memgraph ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 4.7k
- **最近更新**：2026-12-11（8 天前，活跃）
- **状态**：活跃
- **能力点**：D3 D4 ｜ **归属**：D · 图谱与新型检索
- **项目详情**：High-performance open-source in-memory graph database for GraphRAG, AI memory, agentic AI, and real-time graph analytics. Cypher-compatible, built in C++.
- **核心能力特点**：能力拆解：D4 知识图谱增强：内存图数据库：内置向量与文本索引，把图遍历与相似检索放进同一条查询，附图算法库与代理工具集成。 / D3 混合检索+重排｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.11（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、CUDA/ROCm、Windows、macOS、Kubernetes（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`conan`、`cryptography`、`PyJWT`、`requests`、`ldap3`、`pyyaml`、`python3-saml`、`lxml`、`xmlsec`、`gssapi`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 ${BASE_IMAGE}、base）；镜像含 CUDA 运行时；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：Memgraph is a high-performance, in-memory graph database that powers real-time ｜ for GraphRAG pipelines, AI memory systems, and agentic workflows — delivering；README 佐证：Memgraph is a high-performance, in-memory graph database that powers real-time ｜ for GraphRAG pipelines, AI memory systems, and agentic workflows — delivering（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

#### 12. DeepKE

- **仓库**：https://github.com/zjunlp/DeepKE ｜ **许可**：MIT ｜ **星标**：⭐ 4.5k
- **最近更新**：2026-07-13（159 天前）
- **状态**：活跃
- **能力点**：D4 J1 ｜ **归属**：D · 图谱与新型检索
- **项目详情**：[EMNLP 2022] An Open Toolkit for Knowledge Graph Extraction and Construction
- **核心能力特点**：能力拆解：D4 知识图谱增强：知识抽取工具包：覆盖实体、关系、属性与事件抽取，支持低资源、文档级与多模态场景，附在线演示与预训练模型。 / J1 合成数据 / 蒸馏数据生成｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python ≥3.9（参考下限）；依赖约束 python=3.9、python=3.8（✅README（依赖版本约束））
- **运行环境 · 系统平台**：Linux、Windows、容器化（✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 ubuntu:18.04）；README 佐证：We recommend using Linux; if using Windows, please use \\ in file paths; ｜ If HuggingFace is inaccessible, please consider using wisemodel or modescape.；README 佐证：We recommend using Linux; if using Windows, please use \\ in file paths; ｜ If HuggingFace is inaccessible, please consider using wisemodel or modescape.（✅README + ✅实测（仓库 Dockerfile））

#### 13. Hyper-Extract

- **仓库**：https://github.com/yifanfeng97/Hyper-Extract ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 4.4k
- **最近更新**：2026-12-06（13 天前，活跃）
- **状态**：活跃
- **能力点**：D1 D4 ｜ **归属**：D · 图谱与新型检索
- **项目详情**：Hypergraph is more powerful. Transform unstructured text into structured knowledge with LLMs. Graphs, hypergraphs, and spatio-temporal extractions — with one command.
- **核心能力特点**：能力拆解：D4 知识图谱增强：文档转知识结构命令行工具：一条命令把非结构化文本抽成图、超图或时空结构，并可查询与可视化。 / D1 文档解析管线｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 hatchling ｜ **版本要求**：>=3.11（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、命令行工具（✅实测（CI 矩阵） + ✅实测（GitHub topics））
- **运行环境 · 依赖项**：`keywords`、`authors`、`license`、`classifiers`、`faiss-cpu`、`langchain`、`langchain-community`、`langchain-openai`、`structlog`、`ontomem`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：he config init -p openai -k YOUR_OPENAI_API_KEY ｜ he config llm -p deepseek -k YOUR_DEEPSEEK_API_KEY；README 佐证：he config init -p openai -k YOUR_OPENAI_API_KEY ｜ he config llm -p deepseek -k YOUR_DEEPSEEK_API_KEY（✅README）

#### 14. knowledge_graph

- **仓库**：https://github.com/rahulnyk/knowledge_graph ｜ **许可**：MIT ｜ **星标**：⭐ 4.2k
- **最近更新**：2026-08-15（126 天前）
- **状态**：活跃
- **能力点**：D4 ｜ **归属**：D · 图谱与新型检索
- **项目详情**：Convert any text to a graph of knowledge. This can be used for Graph Augmented Generation or Knowledge Graph based QnA
- **核心能力特点**：能力拆解：D4 知识图谱增强：文本转知识图谱的教学工程：从清洗、实体与关系抽取到建图与查询逐步演示，可直接作为图谱检索方案的骨架。｜吸收路径：🅳读源码
- **开发环境**：Jupyter / Python 内核 ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux、容器化（✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 python:3.11-slim）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：docker run -p 8888:8888 knowledge-graph ｜ I am using the Mistral 7B Openorca（https://huggingface.co/Open-Orca/Mistral-7B-OpenOrca） for extracting concepts out of text chunks. It can follow the system prompt instructions very well.；README 佐证：docker run -p 8888:8888 knowledge-graph ｜ I am using the Mistral 7B Openorca（https://huggingface.co/Open-Orca/Mistral-7B-OpenOrca） for extracting concepts out of text chunks. It can follow the system prompt instructions very well.（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

#### 15. HippoRAG

- **仓库**：https://github.com/OSU-NLP-Group/HippoRAG ｜ **许可**：MIT ｜ **星标**：⭐ 4.1k（较 11-20 +6）
- **最近更新**：2026-10-06（74 天前）
- **状态**：专项来源 RAG
- **能力点**：A8 D4 ｜ **归属**：D · 图谱与新型检索
- **项目详情**：NeurIPS'24 海马体索引理论：KG + Personalized PageRank 多跳检索，支持增量索引
- **核心能力特点**：多跳问题（"A 与 B 的关系链"）单轮检索即可命中，成本远低于 GraphRAG 重建；能力拆解：D4/A8 PPR 图检索（海马体启发，多跳问答）｜吸收路径：🅳
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.10；依赖约束 torch==2.5.1、transformers==4.45.2、litellm==1.73.1（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：`torch`、`transformers`、`openai`、`litellm`、`networkx`、`python_igraph`、`tiktoken`、`pydantic`、`tenacity`、`einops`、`gritlm`、`litellm`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：<h1 align="center">HippoRAG 2: From RAG to Memory</h1> ｜ HippoRAG 2 is a memory framework for LLMs that recognizes and uses connections in new knowledge, mirroring a key function of human long-term memory.；PyPI 官方包 hipporag 2.0.0a4（pip/uv 安装）；需配置 API Key/环境变量；README 佐证：<h1 align="center">HippoRAG 2: From RAG to Memory</h1> ｜ HippoRAG 2 is a memory framework for LLMs that recognizes and uses connections in new knowledge, mirroring a key function of human long-term memory.（✅README + ✅实测（PyPI） + 📘文档）

#### 16. gusye1234/nano-graphrag

- **仓库**：https://github.com/gusye1234/nano-graphrag ｜ **许可**：MIT ｜ **星标**：⭐ 4.0k
- **最近更新**：2026-01-27（326 天前，停更风险）
- **状态**：停更326天 ｜ 专项来源 RAG
- **能力点**：D4 ｜ **归属**：D · 图谱与新型检索
- **项目详情**：GraphRAG 的精简可读实现（早期参考基座，含增量思路）
- **核心能力特点**：想读懂/魔改 GraphRAG 内部机制的最佳教材；生产建议选 LightRAG；能力拆解：D4 GraphRAG 的精简可读实现（早期参考基座｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：>=3.9（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：跨平台（OS Independent）、Windows（✅实测（仓库 pyproject.toml 平台分类器） + 📘文档）
- **运行环境 · 依赖项**：`flake8`、`pytest`、`future`、`pytest-asyncio`、`pytest-cov`、`python-dotenv`、`openai`、`tiktoken`、`networkx`、`graspologic`、`future`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：If you're looking for a multi-user RAG solution for long-term user memory, have a look at this project: memobase（https://github.com/memodb-io/memobase） :) ｜ pip install -e .；PyPI 官方包 nano-graphrag 0.0.8.2（pip/uv 安装）；需配置 API Key/环境变量；README 佐证：If you're looking for a multi-user RAG solution for long-term user memory, have a look at this project: memobase（https://github.com/memodb-io/memobase） :) ｜ pip install -e .（✅README + ✅实测（PyPI） + 📘文档）

#### 17. Zleap-AI/SAG

- **仓库**：https://github.com/Zleap-AI/SAG ｜ **许可**：MIT ｜ **星标**：⭐ 3.0k
- **最近更新**：2026-11-13（36 天前）
- **状态**：专项来源 RAG
- **能力点**：D3 D4 ｜ **归属**：D · 图谱与新型检索
- **项目详情**：事件驱动检索架构（自称 RAG 新 SOTA）+ 轻量知识库 SAG-Wiki
- **核心能力特点**：主张"不搬数据、就地检索"；值得作为下一代表架构跟踪；能力拆解：D3/D4 事件驱动检索架构（自称 RAG 新 SOTA）+ 轻量知识库 SAG-Wik｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.11–3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：macOS、Linux、Windows、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`fastapi>`、`uvicorn[standard]>`、`sqlalchemy[asyncio]>`、`aiosqlite>`、`pydantic>`、`pydantic-settings>`、`pyjwt>`、`bcrypt>`、`python-multipart>`、`sse-starlette>`、`httpx>`、`cryptography>`（✅实测（仓库 pyproject.toml））
- **运行环境 · 部署要求**：Docker Compose 编排（含 api、sagdata、web）；README 佐证：Platform | Download | Update behavior | ｜ macOS 15+, Apple Silicon | SAG-*-mac-arm64.dmg | Signed and notarized; in-app updates require separate download and install confirmation |；需配置 API Key/环境变量；README 佐证：Platform | Download | Update behavior | ｜ macOS 15+, Apple Silicon | SAG-*-mac-arm64.dmg | Signed and notarized; in-app updates require separate download and install confirmation |（✅README + ✅实测（仓库 compose 文件） + 📘文档）

#### 18. DEEP-PolyU/Awesome-GraphRAG

- **仓库**：https://github.com/DEEP-PolyU/Awesome-GraphRAG ｜ **许可**：MIT ｜ **星标**：⭐ 2.7k
- **最近更新**：2026-06-02（200 天前，停更风险）
- **状态**：停更200天 ｜ 专项来源 RAG
- **能力点**：D4 ｜ **归属**：D · 图谱与新型检索
- **项目详情**：GraphRAG 论文/基准/工具系统清单
- **核心能力特点**：该方向跟踪入口；能力拆解：D4 GraphRAG 论文/基准/工具系统清单｜吸收路径：🅰
- **开发环境**：无可运行环境（资源/文档仓库） ｜ **版本要求**：未检出（资源清单与教程基准类：资源清单/教程/基准/数据包，无运行环境（不需安装与部署）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：资源清单与教程基准类）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：**[2026-05-17]** Our **MemGraphRAG（https://github.com/XMUDeepLIT/MemGraphRAG）** for memory-enhanced RAG is accepted by KDD'26. ｜ **[2025-05-14]** We release the GraphRAG Benchmark dataset（https://huggingface.co/datasets/GraphRAG-Bench/GraphRAG-Bench）.；README 佐证：**[2026-05-17]** Our **MemGraphRAG（https://github.com/XMUDeepLIT/MemGraphRAG）** for memory-enhanced RAG is accepted by KDD'26. ｜ **[2025-05-14]** We release the GraphRAG Benchmark dataset（https://huggingface.co/datasets/GraphRAG-Bench/GraphRAG-Bench）.（✅README）

#### 19. raphaelmansuy/edgequake

- **仓库**：https://github.com/raphaelmansuy/edgequake ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 2.3k
- **最近更新**：2026-11-24（25 天前，活跃）
- **状态**：专项来源 RAG
- **能力点**：D4 ｜ **归属**：D · 图谱与新型检索
- **项目详情**：Rust 实现的 GraphRAG（LightRAG 思路），主打高吞吐低成本
- **核心能力特点**：需要性能与单二进制的检索后端；生态较小；能力拆解：D4 Rust 实现的 GraphRAG（LightRAG 思路）｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.11–3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`axum`、`tokio`、`serde`、`serde_json`、`tracing`（✅实测（仓库 Cargo.toml））
- **运行环境 · 部署要求**：README 佐证：EdgeQuake is not tied to one vendor. Configure a **Connection** (URL + key, encrypted at rest) in **Settings → Connections**, or by environment variable. ｜ **Multi-arch images.** linux/amd64 + linux/arm64 on GHCR, every release.；README 佐证：EdgeQuake is not tied to one vendor. Configure a **Connection** (URL + key, encrypted at rest) in **Settings → Connections**, or by environment variable. ｜ **Multi-arch images.** linux/amd64 + linux/arm64 on GHCR, every release.（✅README）

#### 20. HKUDS/MiniRAG

- **仓库**：https://github.com/HKUDS/MiniRAG ｜ **许可**：MIT ｜ **星标**：⭐ 2.0k
- **最近更新**：2025-10-16（429 天前，停更风险）
- **状态**：停更429天 ｜ 专项来源 RAG
- **能力点**：D3 D4 ｜ **归属**：D · 图谱与新型检索
- **项目详情**：ACL'26：让小模型（0.5B-7B）也能做图检索 RAG
- **核心能力特点**：显存受限但要图谱能力时的方案；能力拆解：D3/D4 ACL'26：让小模型（0.5B-7B）也能做图检索 RAG｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.9（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、跨平台（OS Independent）（✅实测（Docker 基础镜像） + ✅实测（仓库 pyproject.toml 平台分类器））
- **运行环境 · 依赖项**：`authors`、`classifiers`、`accelerate`、`aiofiles`、`aiohttp`、`configparser`、`graspologic`、`json_repair`、`networkx`、`nltk`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 lightrag、lightrag_net）；README 佐证：pip install -e . ｜ pip install lightrag-hku；README 佐证：pip install -e . ｜ pip install lightrag-hku（✅README + ✅实测（仓库 compose 文件））

#### 21. neo4j/neo4j-graphrag-python

- **仓库**：https://github.com/neo4j/neo4j-graphrag-python ｜ **许可**：附条件许可 ｜ **星标**：⭐ 1.3k
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：专项来源 RAG
- **能力点**：D3 D4 ｜ **归属**：D · 图谱与新型检索
- **项目详情**：Neo4J 官方：向量索引 + KG 检索 + 检索器/构建器组件（Retriever、GraphSchema 等）
- **核心能力特点**：已有 Neo4j 资产的组织可直接在其内做 RAG，避免双存储；能力拆解：D3/D4 Neo4J 官方：向量索引 + KG 检索 + 检索器/构建器组件（Retr｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 hatchling ｜ **版本要求**：>=3.10.0,<3.15（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、CUDA/ROCm、Windows、macOS、容器化（✅实测（CI 工作流） + ✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`authors`、`license`、`neo4j`、`pydantic`、`fsspec`、`pypdf`、`json-repair`、`pyyaml`、`types-pyyaml`、`numpy`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 neo4j、pinecone-local、qdrant、t2v-transformers、weaviate）；README 佐证：pip install neo4j-graphrag ｜ The package is also available from conda-forge（https://anaconda.org/conda-forge/neo4j-graphrag）.；README 佐证：pip install neo4j-graphrag ｜ The package is also available from conda-forge（https://anaconda.org/conda-forge/neo4j-graphrag）.（✅README + ✅实测（仓库 compose 文件））

#### 22. TencentCloudADP/youtu-graphrag

- **仓库**：https://github.com/TencentCloudADP/youtu-graphrag ｜ **许可**：附条件许可 ｜ **星标**：⭐ 1.3k
- **最近更新**：2026-02-26（296 天前，停更风险）
- **状态**：停更296天 ｜ 专项来源 RAG
- **能力点**：D3 D4 ｜ **归属**：D · 图谱与新型检索
- **项目详情**：ICLR'26：垂直化 Agent 做图检索（抽取/路由/推理分工）
- **核心能力特点**：腾讯云 ADP 路线的论文实现；许可条款需读；能力拆解：D3/D4 ICLR'26：垂直化 Agent 做图检索（抽取/路由/推理分工）｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python ≥3.10（✅实测（README 安装说明））
- **运行环境 · 系统平台**：Linux、容器化（✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`fastapi`、`uvicorn`、`python-multipart`、`websockets`、`torch`、`torchvision`、`torchaudio`、`transformers`、`sentence-transformers`、`faiss-cpu`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 python:3.10）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：🔖 中文版（README-CN.md） • 🔖 日本語（README-JA.md） • ⭐ Contributions（#contributions） • 📊 Benchmarks（https://huggingface.co/datasets/Youtu-Graph/AnonyRAG） • 🚀 Getting Started（#quickstart） ｜ **[2026-02]** 🎉 Our Enterprise Edition GraphRAG has been launched on **Tencent Cloud's ADP Platform**（https://cloud.tencent.com/product/adp）.；README 佐证：🔖 中文版（README-CN.md） • 🔖 日本語（README-JA.md） • ⭐ Contributions（#contributions） • 📊 Benchmarks（https://huggingface.co/datasets/Youtu-Graph/AnonyRAG） • 🚀 Getting Started（#quickstart） ｜ **[2026-02]** 🎉 Our Enterprise Edition GraphRAG has been launched on **Tencent Cloud's ADP Platform**（https://cloud.tencent.com/product/adp）.（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

#### 23. automataIA/graphrag-rs

- **仓库**：https://github.com/automataIA/graphrag-rs ｜ **许可**：MIT ｜ **星标**：⭐ 540
- **最近更新**：2026-11-16（33 天前）
- **状态**：专项来源 RAG
- **能力点**：D4 ｜ **归属**：D · 图谱与新型检索
- **项目详情**：Rust 版 GraphRAG 实现
- **核心能力特点**：语言栈偏好/资源受限场景的替代；能力拆解：D4 Rust 版 GraphRAG 实现｜吸收路径：🅰
- **开发环境**：cargo（crates.io 包 None） ｜ **版本要求**：Rust ≥1.89（MSRV）（✅实测（仓库 Cargo.toml））
- **运行环境 · 系统平台**：Linux、浏览器/Web（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`graphrag-core`、`graphrag-cli`、`tokio`、`color-eyre`、`gguf`、`numpy`、`safetensors`、`tokenizers`、`torch`、`transformers`、`protobuf`、`sentencepiece`（✅实测（仓库 Cargo.toml） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 qdrant、qdrant_storage）；README 佐证：The local core, the facade crate, memory storage, and the index/ask CLI path ｜ their external services. WASM builds are checked, while browser integration and；README 佐证：The local core, the facade crate, memory storage, and the index/ask CLI path ｜ their external services. WASM builds are checked, while browser integration and（✅README + ✅实测（仓库 compose 文件））

#### 24. LeDat98/NexusRAG

- **仓库**：https://github.com/LeDat98/NexusRAG ｜ **许可**：未声明 ｜ **星标**：⭐ 533
- **最近更新**：2026-04-20（243 天前，停更风险）
- **状态**：停更243天 ｜ 专项来源 RAG
- **能力点**：D3 D4 ｜ **归属**：D · 图谱与新型检索
- **项目详情**：向量检索 + LightRAG 图谱 + cross-encoder 混合系统
- **核心能力特点**：混合检索"参考实现"，无许可⇒仅学习用；能力拆解：D3/D4 向量检索 + LightRAG 图谱 + cross-encoder 混合系｜吸收路径：🅰
- **开发环境**：Node.js + npm/pnpm ｜ **版本要求**：Node.js 22（.nvmrc）（✅实测（仓库 .nvmrc））
- **运行环境 · 系统平台**：Linux、命令行工具、容器化（✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`fastapi`、`uvicorn[standard]`、`python-multipart`、`sqlalchemy[asyncio]`、`asyncpg`、`alembic`、`chromadb`、`sentence-transformers`、`docling`、`marker-pdf[full]`、`langchain-text-splitters`、`google-genai`（✅实测（仓库 package.json dependencies） + ✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 backend、chromadb、frontend、mcp-server、nexusrag_chroma_data）；README 佐证：**GPU footprint** | ~18-20GB VRAM (formula enrichment) | ~2-4GB VRAM | ｜ Switch between cloud and local models with a single environment variable:；需配置 API Key/环境变量；README 佐证：**GPU footprint** | ~18-20GB VRAM (formula enrichment) | ~2-4GB VRAM | ｜ Switch between cloud and local models with a single environment variable:（✅README + ✅实测（仓库 compose 文件） + 📘文档）

<a id="sub-k4"></a>
## 记忆层（Agent Memory）（25 项）

> 对应《能力索引》**能力编号 D9 时序记忆图谱**。长期记忆与个人知识记忆：**知识库 = 事实来源，记忆 = 用户/任务状态**；对应《本地RAG知识库系统跟踪》§E。

<a id="grp-k4a"></a>
### Agent 记忆基础设施（21 项）

> 能力码 **A8 长期记忆、D9 时序记忆图谱**。**知识库 = 事实来源，记忆 = 用户/任务状态**，两者职责不同、不要合并。

#### 1. mem0

- **仓库**：https://github.com/mem0ai/mem0 ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 69.5k（较 11-20 +277）
- **最近更新**：2026-11-25（24 天前，活跃）
- **状态**：专项来源 RAG
- **能力点**：A8 ｜ **归属**：D · 记忆层（Agent Memory）
- **项目详情**：面向 Agent/应用的记忆层：抽取-巩固-召回，支持图记忆与多后端向量库，SDK + 自托管
- **核心能力特点**：生态最广的"即插记忆"；与知识库分工：mem0 存用户/任务状态，KB 存事实文档；能力拆解：A8 记忆管线｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 hatchling ｜ **版本要求**：>=3.10,<4.0（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、容器化（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`authors`、`license-files`、`qdrant-client`、`pydantic`、`openai`、`posthog`、`pytz`、`sqlalchemy`、`protobuf`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：<a href="https://mem0.ai/research"><strong>📄 Benchmarking Mem0's token-efficient memory algorithm →</strong></a> ｜ New Memory Algorithm (April 2026)；需配置 API Key/环境变量；README 佐证：<a href="https://mem0.ai/research"><strong>📄 Benchmarking Mem0's token-efficient memory algorithm →</strong></a> ｜ New Memory Algorithm (April 2026)（✅README + 📘文档）

#### 2. volcengine/OpenViking

- **仓库**：https://github.com/volcengine/OpenViking ｜ **许可**：AGPL-3.0 ｜ **星标**：⭐ 42.8k
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：专项来源 RAG
- **能力点**：A8 ｜ **归属**：D · 记忆层（Agent Memory）
- **项目详情**：自演化上下文数据库：统一 Agent 记忆、知识与技能（字节火山引擎开源）
- **核心能力特点**："上下文即数据资产"路线；AGPL 需注意分发约束；能力拆解：A8 自演化上下文数据库：统一 Agent 记忆、知识与技能（字节火山引擎开源）｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.8–3.14（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Windows、macOS、CUDA/ROCm（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`aiohttp`、`apscheduler`、`async-timeout`、`cairosvg`、`charset-normalizer`、`defusedxml`、`fastapi`、`feedparser`、CUDA/ROCm 加速环境（✅实测（PyPI requires_dist） + 📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 caddy、clickhouse、langfuse-web、langfuse-worker、langfuse_clickhouse_data）；镜像含 CUDA 运行时；README 佐证：OpenViking is an open-source context database for AI agents — one filesystem for everything an agent knows: knowledge, memory, and skills. ｜ **L1 (Overview)**: core information and usage scenarios for planning.；PyPI 官方包 openviking 0.5.6（pip/uv 安装）；需配置 API Key/环境变量；README 佐证：OpenViking is an open-source context database for AI agents — one filesystem for everything an agent knows: knowledge, memory, and skills. ｜ **L1 (Overview)**: core information and usage scenarios for planning.（✅README + ✅实测（Dockerfile） + ✅实测（PyPI） + ✅实测（仓库 compose 文件） + 📘文档）

#### 3. getzep/graphiti

- **仓库**：https://github.com/getzep/graphiti ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 33.1k
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：专项来源 RAG
- **能力点**：D3 D4 D9 ｜ **归属**：D · 记忆层（Agent Memory）
- **项目详情**：面向 Agent 的实时知识图谱：双时序（事件时间/入库时间）边、增量构建、混合检索，无需 LLM 全图重建
- **核心能力特点**：Agent 长期记忆 + 事实演化（"截至某日有效"）最贴合的工程方案；适合与知识库并置；能力拆解：D3/D4/D9 面向 Agent 的实时知识图谱：双时序（事件时间/入库时间）边、增量构建、｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 hatchling ｜ **版本要求**：>=3.10,<4（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、Windows、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`authors`、`pydantic`、`neo4j`、`openai`、`tenacity`、`numpy`、`python-dotenv`、`posthog`、`certifi`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 falkordb、falkordb_data、graph、graph-falkordb、graphiti-falkordb）；README 佐证：**Facts / Relationships** (edges) | Triplets (Entity → Relationship → Entity) with temporal validity windows | ｜ inside Zep. Konig（https://www.getzep.com/platform/context-graph-engine/）, Zep's graph database service, stores and；需配置 API Key/环境变量；README 佐证：**Facts / Relationships** (edges) | Triplets (Entity → Relationship → Entity) with temporal validity windows | ｜ inside Zep. Konig（https://www.getzep.com/platform/context-graph-engine/）, Zep's graph database service, stores and（✅README + ✅实测（仓库 compose 文件） + 📘文档）

#### 4. letta

- **仓库**：https://github.com/letta-ai/letta ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 25.5k（较 11-20 +63）
- **最近更新**：2026-10-18（62 天前）
- **状态**：专项来源 RAG
- **能力点**：A6 A8 ｜ **归属**：D · 记忆层（Agent Memory）
- **项目详情**：有状态 Agent 平台（MemGPT 延续）：分层记忆、自编辑记忆、持久化人格与知识
- **核心能力特点**：长寿命 Agent + 记忆治理；自带 archival memory 可当迷你知识库；能力拆解：A6/A8 分页记忆/AgentFile｜吸收路径：🅰
- **开发环境**：pip / uv / conda（PyPI 包 `letta`） ｜ **版本要求**：>=3.9（✅实测（PyPI requires_python））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：Build stateful agents with memory that can learn and improve over time. ｜ npm install -g @letta-ai/letta-code；PyPI 官方包 letta 0.34.12（pip/uv 安装）；README 佐证：Build stateful agents with memory that can learn and improve over time. ｜ npm install -g @letta-ai/letta-code（✅README + ✅实测（PyPI））

#### 5. memvid/memvid

- **仓库**：https://github.com/memvid/memvid ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 17.4k
- **最近更新**：2026-07-14（158 天前）
- **状态**：专项来源 RAG
- **能力点**：A8 ｜ **归属**：D · 记忆层（Agent Memory）
- **项目详情**：用视频容器编码知识：免向量库、免数据库的"无服务器"记忆层
- **核心能力特点**：极端简化部署链路的尝试；体积/延迟需实测；能力拆解：A8 用视频容器编码知识：免向量库、免数据库的"无服务器"记忆层｜吸收路径：🅰
- **开发环境**：cargo（crates.io 包 memvid） ｜ **版本要求**：Rust ≥1.85.0（MSRV）（✅实测（仓库 Cargo.toml））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：`Pillow`、`PyPDF2`、`faiss-cpu`、`numpy`、`opencv-contrib-python`、`opencv-python`、`python-dotenv`、`qrcode`（✅实测（PyPI requires_dist））
- **运行环境 · 部署要求**：Docker Compose 编排（含 build、cargo-cache、dev、target-cache、test）；README 佐证：<strong>Memvid is a single-file memory layer for AI agents with instant retrieval and long-term memory.</strong><br/> ｜ Persistent, versioned, and portable memory, without databases.；PyPI 官方包 memvid 0.1.3（pip/uv 安装）；README 佐证：<strong>Memvid is a single-file memory layer for AI agents with instant retrieval and long-term memory.</strong><br/> ｜ Persistent, versioned, and portable memory, without databases.（✅README + ✅实测（PyPI） + ✅实测（仓库 compose 文件））

#### 6. MemOS

- **仓库**：https://github.com/MemTensor/MemOS ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 12.5k（较 11-20 +55）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：专项来源 RAG
- **能力点**：A8 ｜ **归属**：D · 记忆层（Agent Memory）
- **项目详情**："记忆操作系统"：超持久记忆、记忆调度与检索、多模态记忆（源自 MemoryOS 论文）
- **核心能力特点**：记忆分层/生命周期有工程方案，值得跟踪其对 RAG 的替代论；能力拆解：A8 记忆操作系统（分层/自进化/多模态）｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 poetry ｜ **版本要求**：>=3.10（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`license`、`authors`、`keywords`、`classifiers`、`openai (`、`ollama (`、`transformers (`、`tenacity (`、`annotated-types`、`anyio`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 e2e-tests、memos、memos_network、neo4j、neo4j_data）；README 佐证：<strong>Give your Agent persistent memory and the ability to grow.</strong><br/> ｜ Add automatic recall, background capture, hybrid retrieval, and a local Memory Viewer to DeepSeek Harness—powered by the same MemOS core used across agent ecosystems.；npm 包 @memtensor/memos-cloud-openclaw-plugin 0.2.0；需配置 API Key/环境变量；README 佐证：<strong>Give your Agent persistent memory and the ability to grow.</strong><br/> ｜ Add automatic recall, background capture, hybrid retrieval, and a local Memory Viewer to DeepSeek Harness—powered by the same MemOS core used across agent ecosystems.（✅README + ✅实测（npm） + ✅实测（仓库 compose 文件） + 📘文档）

#### 7. zep

- **仓库**：https://github.com/getzep/zep ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 5.0k（较 11-20 +12）
- **最近更新**：2026-11-17（32 天前）
- **状态**：活跃
- **能力点**：A8 D9 ｜ **归属**：D · 记忆层（Agent Memory）
- **项目详情**：Zep | Examples, Integrations, & More
- **核心能力特点**：能力拆解：D9/A8 时序图谱｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：>=3.12（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`alfworld`、`httpx`、`zep-cloud`（✅实测（仓库 pyproject.toml））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 shivakrishnareddyma225/enterpriseops-gym-mcp-itsm@sha256:a234ae3fb7cee196ba25e6b9957969dea829919b6e8271dddae128f065aaf39f、shivakrishnareddyma225/enterpriseops-gym-mcp-teams@sha256:602655e46f6501885540c36dc9b12114cb173c75063d7f25c17ed0652695fa78）；README 佐证：**Python**: pip install zep-cloud ｜ **TypeScript/JavaScript**: npm install @getzep/zep-cloud；README 佐证：**Python**: pip install zep-cloud ｜ **TypeScript/JavaScript**: npm install @getzep/zep-cloud（✅README + ✅实测（仓库 Dockerfile））

#### 8. agentscope-ai/ReMe

- **仓库**：https://github.com/agentscope-ai/ReMe ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 3.8k
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：专项来源 RAG
- **能力点**：A8 ｜ **归属**：D · 记忆层（Agent Memory）
- **项目详情**：Agent 记忆管理套件（记与复用）：经验抽取、检索、压缩
- **核心能力特点**：阿里 AgentScope 生态配套，中文文档友好；能力拆解：A8 Agent 记忆管理套件（记与复用）：经验抽取、检索、压缩｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.11–3.14（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Windows（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker Compose 编排（含 reme、reme-state）；README 佐证：MemoryScope（https://github.com/agentscope-ai/ReMe/tree/memoryscope_branch） ｜ 🧠 ReMe turns conversations and resources into readable, editable, searchable, and interconnected Markdown memory. Agents；README 佐证：MemoryScope（https://github.com/agentscope-ai/ReMe/tree/memoryscope_branch） ｜ 🧠 ReMe turns conversations and resources into readable, editable, searchable, and interconnected Markdown memory. Agents（✅README + ✅实测（仓库 compose 文件））

#### 9. memodb-io/memobase

- **仓库**：https://github.com/memodb-io/memobase ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 3.0k
- **最近更新**：2026-01-11（342 天前，停更风险）
- **状态**：停更342天 ｜ 专项来源 RAG
- **能力点**：A8 ｜ **归属**：D · 记忆层（Agent Memory）
- **项目详情**：用户画像式（结构化 profile）长期记忆，面向聊天应用
- **核心能力特点**：客服/伴侣类应用的状态记忆；比向量方案更可控；能力拆解：A8 用户画像式（结构化 profile）长期记忆｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：>=3.11（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、跨平台（OS Independent）、容器化（✅实测（CI 矩阵） + ✅实测（仓库 pyproject.toml 平台分类器） + 📘文档）
- **运行环境 · 依赖项**：`pydantic`、`openai`、Redis（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：Memobase is building with FastAPI, Postgres and Redis, supporting request caching, authing, telemetry... Fully dockerized（./src/server/readme.md）. ｜ A project url. (local: http://localhost:8019 , cloud https://api.memobase.dev)；PyPI 官方包 memobase 0.0.27（pip/uv 安装）；README 佐证：Memobase is building with FastAPI, Postgres and Redis, supporting request caching, authing, telemetry... Fully dockerized（./src/server/readme.md）. ｜ A project url. (local: http://localhost:8019 , cloud https://api.memobase.dev)（✅README + ✅实测（PyPI））

#### 10. qhjqhj00/MemoRAG

- **仓库**：https://github.com/qhjqhj00/MemoRAG ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 2.3k
- **最近更新**：2025-09-11（464 天前，停更风险）
- **状态**：停更464天 ｜ 专项来源 RAG
- **能力点**：D3 D4 D9 ｜ **归属**：D · 记忆层（Agent Memory）
- **项目详情**：用"记忆结构"替代传统检索层，把索引变成可学习的记忆模块
- **核心能力特点**：研究性强，适合作为架构灵感来源；能力拆解：D3/D4/D9 用"记忆结构"替代传统检索层｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：>=3.10；依赖约束 torch==2.3.1、faiss-gpu=1.8.0（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：跨平台（OS Independent）、CUDA/ROCm（✅实测（仓库 pyproject.toml 平台分类器） + 📘文档）
- **运行环境 · 依赖项**：`transformers`、`deepspeed`、`minference`、`triton`、`accelerate`、`datasets`、`rouge`、`fuzzywuzzy`、`jieba`、`python-Levenshtein`、`deepspeed`、`minference`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：<div align="center">MemoRAG: Moving Towards Next-Gen RAG Via Memory-Inspired Knowledge Discovery<div> ｜ <p><strong>Empowering RAG with a memory-based data interface for all-purpose applications!</strong></p>；PyPI 官方包 memorag 0.1.5（pip/uv 安装）；README 佐证：<div align="center">MemoRAG: Moving Towards Next-Gen RAG Via Memory-Inspired Knowledge Discovery<div> ｜ <p><strong>Empowering RAG with a memory-based data interface for all-purpose applications!</strong></p>（✅README + ✅实测（PyPI））

#### 11. axoviq-ai/synthadoc

- **仓库**：https://github.com/axoviq-ai/synthadoc ｜ **许可**：AGPL-3.0 ｜ **星标**：⭐ 2.0k
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：专项来源 RAG
- **能力点**：A8 ｜ **归属**：D · 记忆层（Agent Memory）
- **项目详情**：LLM 知识编译引擎：原始文档 → 结构化可查询知识
- **核心能力特点**：与 5ire/OpenKB 组合可覆盖"采集-编译-问答"闭环；能力拆解：A8 LLM 知识编译引擎：原始文档 → 结构化可查询知识｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 hatchling ｜ **版本要求**：>=3.11（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、命令行工具、Windows、macOS、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`dynamic`、`keywords`、`classifiers`、`typer`、`rich`、`fastapi`、`uvicorn`、`aiosqlite`、`anthropic`、`openai`、`aiosqlite`、`anthropic`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 python:3.12-slim）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：Synthadoc scales from a single researcher to a company-wide knowledge platform: ｜ **Host requirements** | Python 3.11+ | A container runtime only, with **no Python or pip on the host** |；PyPI 官方包 synthadoc 1.5.4（pip/uv 安装）；需配置 API Key/环境变量；README 佐证：Synthadoc scales from a single researcher to a company-wide knowledge platform: ｜ **Host requirements** | Python 3.11+ | A container runtime only, with **no Python or pip on the host** |（✅README + ✅实测（Dockerfile） + ✅实测（PyPI） + ✅实测（仓库 Dockerfile） + 📘文档）

#### 12. import-ai/omnibox

- **仓库**：https://github.com/import-ai/omnibox ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 1.6k
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：专项来源 RAG
- **能力点**：A8 ｜ **归属**：D · 记忆层（Agent Memory）
- **项目详情**："任何地方的任何东西 → 记忆 → 任何地方的任何东西"
- **核心能力特点**：跨源上下文归集工具，作为摄取前置；能力拆解：A8 "任何地方的任何东西 → 记忆 → 任何地方的任何东西"｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Linux、iOS（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker Compose 编排（含 backend、web、wizard、wizard-worker）；README 佐证：OmniBox (小黑) is a simple, cross-platform, all-in-one AI knowledge hub. All you need to do is collect, then ask. ｜ 5. **Flash**: Quick capture of fleeting ideas on iOS with support for voice recordings and text notes.；README 佐证：OmniBox (小黑) is a simple, cross-platform, all-in-one AI knowledge hub. All you need to do is collect, then ask. ｜ 5. **Flash**: Quick capture of fleeting ideas on iOS with support for voice recordings and text notes.（✅README + ✅实测（仓库 compose 文件））

#### 13. Dataojitori/nocturne_memory

- **仓库**：https://github.com/Dataojitori/nocturne_memory ｜ **许可**：MIT ｜ **星标**：⭐ 1.4k
- **最近更新**：2026-11-03（46 天前）
- **状态**：专项来源 RAG
- **能力点**：A8 ｜ **归属**：D · 记忆层（Agent Memory）
- **项目详情**：轻量、可回滚、可视化的长期记忆服务
- **核心能力特点**：记忆版本化思路（可回滚）少见，值得吸收；能力拆解：A8 轻量、可回滚、可视化的长期记忆服务｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.10–3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、命令行工具、服务端、MCP 服务端（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics））
- **运行环境 · 依赖项**：`alembic`、`asyncpg`、`croniter`、`fastapi`、`httpx`、`pgvector`、`pydantic`、`pydantic-settings`（✅实测（PyPI requires_dist））
- **运行环境 · 部署要求**：Docker Compose 编排（含 backend、backups_data、nginx、postgres、postgres_data）；README 佐证：Nocturne Memory: Long-Term Memory Server for MCP Agents ｜ ### 🆕 我们开发了 Nocturne Memory 的升级版：Horon（https://github.com/Dataojitori/horon）；PyPI 官方包 nocturne_memory 0.1.115（pip/uv 安装）；README 佐证：Nocturne Memory: Long-Term Memory Server for MCP Agents ｜ ### 🆕 我们开发了 Nocturne Memory 的升级版：Horon（https://github.com/Dataojitori/horon）（✅README + ✅实测（PyPI） + ✅实测（仓库 compose 文件））

#### 14. memoripy

- **仓库**：https://github.com/caspianmoon/memoripy ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 693
- **最近更新**：2026-08-17（124 天前）
- **状态**：活跃
- **能力点**：A8 D9 ｜ **归属**：D · 记忆层（Agent Memory）
- **项目详情**：Evidence-first local memory for AI agents with temporal versions, admission policies, citations, explainable recall, MCP, and audit tooling.
- **核心能力特点**：能力拆解：D9 时序记忆图谱：证据优先的本地 Agent 记忆（带时序版本与准入策略）/ A8 长期记忆｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.10（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：`authors`、`keywords`、`classifiers`、pgvector（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 memoripy、memoripy-data）；README 佐证：Agent memory with receipts ｜ Memoripy is an evidence-first, local memory runtime for AI agents. It decides what deserves durable memory, preserves how facts change, and explains why every recalled result was selected.；README 佐证：Agent memory with receipts ｜ Memoripy is an evidence-first, local memory runtime for AI agents. It decides what deserves durable memory, preserves how facts change, and explains why every recalled result was selected.（✅README + ✅实测（仓库 compose 文件））

#### 15. graph-memory

- **仓库**：https://github.com/adoresever/graph-memory ｜ **许可**：MIT ｜ **星标**：⭐ 681
- **最近更新**：2026-10-01（79 天前）
- **状态**：活跃
- **能力点**：D9 ｜ **归属**：D · 记忆层（Agent Memory）
- **项目详情**：Deepseek Harness、Openclaw知识图谱记忆插件。2026年4月受邀发布在清华大学讨论会。Knowledge Graph + Memory；Knowledge Graph Context Engine for OpenClaw — extracts structured triples from conversations, compresses context 75%, ena
- **核心能力特点**：能力拆解：D9 时序记忆图谱：给编码 Agent 用的知识图谱记忆插件｜吸收路径：🅳读源码
- **开发环境**：Node.js + npm/pnpm（npm 包 graph-memory） ｜ **版本要求**：Node.js >=22.13.0（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`@sinclair/typebox@^0.34.48`、`@deepseek-ai/cordis`、`@deepseek-ai/dsh-session-format-v3-to-v4`、`@deepseek-ai/dsh-typert-protocol`、`@types/node`、`typescript`、`vitest`、SQLite（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：Graph Memory ｜ <strong>Bound the context. Keep the memory.</strong><br>；README 佐证：<strong>Bound the context. Keep the memory.</strong><br> ｜ A native DeepSeek Harness memory plugin that keeps recent conversation turns, archives older history, and recalls exact source-backed knowledge when it matters.（✅README）

#### 16. agent-memory

- **仓库**：https://github.com/neo4j-labs/agent-memory ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 617
- **最近更新**：2026-11-24（25 天前，活跃）
- **状态**：活跃
- **能力点**：D9 ｜ **归属**：D · 记忆层（Agent Memory）
- **项目详情**：A graph-native memory system for AI agents and context graphs. Store conversations, build knowledge graphs, and let your agents learn from their own reasoning — all backed by Neo4j.
- **核心能力特点**：能力拆解：D9 时序记忆图谱：图原生记忆系统（Neo4j 上的上下文图谱）｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包），构建后端 hatchling ｜ **版本要求**：>=3.11；依赖约束 neo4j-agent-memory==0.8.0（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：`license`、`authors`、`keywords`、`classifiers`、`neo4j`、`pydantic`、`pydantic-settings`、`typing-extensions`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 neo4j、neo4j_test_data、neo4j_test_logs）；README 佐证：Neo4j Agent Memory ｜ A graph-native memory system for AI agents. Store conversations, build knowledge graphs, and record and retrieve application-supplied reasoning -- all backed by Neo4j.；README 佐证：Neo4j Agent Memory ｜ A graph-native memory system for AI agents. Store conversations, build knowledge graphs, and record and retrieve application-supplied reasoning -- all backed by Neo4j.（✅README + ✅实测（仓库 compose 文件））

#### 17. memtrace

- **仓库**：https://github.com/syncable-dev/memtrace-public ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 517
- **最近更新**：2026-11-27（22 天前，活跃）
- **状态**：活跃
- **能力点**：A8 D9 ｜ **归属**：D · 记忆层（Agent Memory）
- **项目详情**：Structural memory for AI coding agents. Bi-temporal graph, MCP-native, zero LLM calls. Cursor · Claude Code · Codex · DeepSeek Harness · Hermes · VS Code · Windsurf.
- **核心能力特点**：能力拆解：D9 时序记忆图谱：双时序图谱的结构化记忆（原生 MCP，零 LLM 调用）/ A8 长期记忆｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：`pandas`、`pyarrow`、`numpy`、`requests`、`tiktoken`、`anthropic`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：<h1 align="center">Your agents deserve <i>structural memory</i>.</h1> ｜ <b>Get your fleet on shared structural memory in under 90 seconds.</b>；README 佐证：<h1 align="center">Your agents deserve <i>structural memory</i>.</h1> ｜ <b>Get your fleet on shared structural memory in under 90 seconds.</b>（✅README）

#### 18. memory-graph

- **仓库**：https://github.com/memory-graph/memory-graph ｜ **许可**：MIT ｜ **星标**：⭐ 260
- **最近更新**：2026-09-16（94 天前）
- **状态**：活跃
- **能力点**：D9 ｜ **归属**：D · 记忆层（Agent Memory）
- **项目详情**：A graph DB-based MCP memory server for coding agents with intelligent relationship tracking
- **核心能力特点**：能力拆解：D9 时序记忆图谱：基于图数据库的 MCP 记忆服务｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：Node.js >=20（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：`falkordb`、`falkordblite`、`neo4j-driver`、`zod`（✅实测（仓库 package.json dependencies））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 oven/bun:1.1、oven/bun:1.1-slim）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：<h1 align="center">MemoryGraph</h1> ｜ <strong>Graph-based Memory CLI for AI Coding Agents</strong>；README 佐证：<h1 align="center">MemoryGraph</h1> ｜ <strong>Graph-based Memory CLI for AI Coding Agents</strong>（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

#### 19. TiMEM

- **仓库**：https://github.com/TiMEM-AI/TiMEM ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 192
- **最近更新**：2026-11-01（48 天前）
- **状态**：活跃
- **能力点**：A8 D9 ｜ **归属**：D · 记忆层（Agent Memory）
- **项目详情**：Temporal-Hierarchical Memory Consolidation for Long-Horizon Conversational Agents
- **核心能力特点**：能力拆解：D9 时序记忆图谱：长时程对话 Agent 的时序-分层记忆固化 / A8 长期记忆｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.9（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、Windows（✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`license`、`authors`、`keywords`、`classifiers`、`huggingface-hub`、`tiktoken`、`langchain`、`langchain-core`、`langchain-openai`、`langchain-anthropic`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 postgres、postgres_longmemeval_s_data、qdrant、qdrant_longmemeval_s_data、timem_longmemeval_s_network）；README 佐证：**Predictive Cognitive Regulation**: Proactively anticipates agent needs and user intent via temporal-hierarchical memory ｜ **5-Level Temporal Memory Tree (TMT)**: Explicit temporal ordering from fine-grained evidence to stable persona；需配置 API Key/环境变量；README 佐证：**Predictive Cognitive Regulation**: Proactively anticipates agent needs and user intent via temporal-hierarchical memory ｜ **5-Level Temporal Memory Tree (TMT)**: Explicit temporal ordering from fine-grained evidence to stable persona（✅README + ✅实测（仓库 compose 文件） + 📘文档）

#### 20. engraphis

- **仓库**：https://github.com/Coding-Dev-Tools/engraphis ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 184
- **最近更新**：2026-11-28（21 天前，活跃）
- **状态**：活跃
- **能力点**：A6 D9 ｜ **归属**：D · 记忆层（Agent Memory）
- **项目详情**：Local-first, inspectable memory for coding agents: durable context across sessions and repositories, code-aware recall, bi-temporal history, MCP, and a self-hosted WebUI.
- **核心能力特点**：能力拆解：D9 时序记忆图谱：本地优先、可检视的编码 Agent 记忆（跨会话持久上下文）/ A6 会话持久化｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.9（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：`license-files`、`authors`、`keywords`、`classifiers`、`numpy`、`fastapi`、`starlette`、`uvicorn`、`python-multipart`、`pydantic`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 engraphis、engraphis-data）；镜像含 CUDA 运行时；README 佐证：Your coding agent forgets decisions between sessions. Engraphis gives MCP-capable coding agents one local memory store with receipts.** ｜ The MCP server and [all] extras need Python 3.10 or newer. The NumPy-only core still supports Python 3.9+.；README 佐证：Your coding agent forgets decisions between sessions. Engraphis gives MCP-capable coding agents one local memory store with receipts.** ｜ The MCP server and [all] extras need Python 3.10 or newer. The NumPy-only core still supports Python 3.9+.（✅README + ✅实测（Dockerfile） + ✅实测（仓库 compose 文件））

#### 21. aura-memory

- **仓库**：https://github.com/teolex2020/aura-memory ｜ **许可**：MIT ｜ **星标**：⭐ 85
- **最近更新**：2026-10-25（55 天前）
- **状态**：活跃
- **能力点**：D9 ｜ **归属**：D · 记忆层（Agent Memory）
- **项目详情**：Local cognitive memory runtime for AI agents — durable recall, temporal versioning, provenance, contradiction governance, and portable encrypted storage. Pure Rust, offline-first, with no required LLM
- **核心能力特点**：能力拆解：D9 时序记忆图谱：本地认知记忆运行时（持久召回 + 时序版本 + 可证伪）｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：>=3.9（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、Windows（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`authors`、`license`、`keywords`、`classifiers`、`serde`、`serde_json`、`bincode`、`roaring`、`bitvec`、`dashmap`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：<h1 align="center">Aura Memory</h1> ｜ <p align="center"><strong>Aura turns fragile prompt-only agents into auditable, memory-aware, production-ready systems</strong></p>；需配置 API Key/环境变量；README 佐证：<h1 align="center">Aura Memory</h1> ｜ <p align="center"><strong>Aura turns fragile prompt-only agents into auditable, memory-aware, production-ready systems</strong></p>（✅README + 📘文档）

<a id="grp-k4b"></a>
### 个人本地知识库与笔记型记忆（4 项）

> 以笔记/知识网络为本体、附带本地 AI 检索与问答的个人知识库（对应《本地RAG知识库系统跟踪》§E 的笔记型部分）。

#### 1. TriliumNext/Trilium

- **仓库**：https://github.com/TriliumNext/Trilium ｜ **许可**：AGPL-3.0 ｜ **星标**：⭐ 39.1k
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：专项来源 RAG
- **能力点**：A8 ｜ **归属**：D · 记忆层（Agent Memory）
- **项目详情**：自托管层次化个人知识库（笔记/脚本/关系图），社区续命活跃
- **核心能力特点**：笔记本体 + 可插 AI 检索；结构化程度高；能力拆解：A8 自托管层次化个人知识库（笔记/脚本/关系图）｜吸收路径：🅰
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：Node.js ≥24.22.3（✅实测（.nvmrc））
- **运行环境 · 系统平台**：macOS、Linux、Electron 桌面、可自托管、Windows、Android、iOS（✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`@triliumnext/core`、`@triliumnext/server`（✅实测（仓库 package.json dependencies））
- **运行环境 · 部署要求**：README 佐证：Trilium Notes is a free and open-source, cross-platform hierarchical note taking application with focus on building large personal knowledge bases. ｜ Windows / MacOS；README 佐证：Trilium Notes is a free and open-source, cross-platform hierarchical note taking application with focus on building large personal knowledge bases. ｜ Windows / MacOS（✅README）

#### 2. Reor

- **仓库**：https://github.com/reorproject/reor ｜ **许可**：AGPL-3.0 ｜ **星标**：⭐ 8.5k（较 11-20 -5）
- **最近更新**：2025-05-13（585 天前，停更风险）
- **状态**：已归档 ｜ ❌ 维持 ｜ 专项来源 RAG
- **能力点**：D8 ｜ **归属**：D · 记忆层（Agent Memory）
- **项目详情**：本地 AI 个人知识管理：Markdown 库 + 自动语义索引 + 本地 LLM 问答
- **核心能力特点**：曾为"完全本地 + 隐私优先"的样板，停更后仅作设计参考；能力拆解：D8 ⚠️ 本地AI笔记｜吸收路径：—
- **历史体检结论**：仓库已归档，个人本地知识库改看 Trilium / atomic
- **开发环境**：Node.js + npm/pnpm（npm 包 reor-project） ｜ **版本要求**：Node.js ^14.18.0 || >=16.0.0（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：Linux、Windows（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`@ai-sdk/anthropic@^0.0.47`、`@ai-sdk/openai@^0.0.53`、`@anthropic-ai/sdk@0.27.0`、`@emotion/react@^11.14.0`、`@emotion/styled@^11.11.0`、`@floating-ui/react@^0.27.4`、`@headlessui/react@^1.7.19`、`@heroicons/react@^2.1.4`、`@huggingface/hub@^0.12.0`、`@mantine/core@^6.0.22`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：1. Download from reorproject.org（https://reorproject.org） or releases（https://github.com/reorproject/reor/releases）. Mac, Linux & Windows are all supported. ｜ npm install；README 佐证：1. Download from reorproject.org（https://reorproject.org） or releases（https://github.com/reorproject/reor/releases）. Mac, Linux & Windows are all supported.（✅README）

#### 3. SamurAIGPT/llm-wiki-agent

- **仓库**：https://github.com/SamurAIGPT/llm-wiki-agent ｜ **许可**：MIT ｜ **星标**：⭐ 3.7k
- **最近更新**：2026-11-23（26 天前，活跃）
- **状态**：专项来源 RAG
- **能力点**：A8 ｜ **归属**：D · 记忆层（Agent Memory）
- **项目详情**：自我维护的个人 wiki：投入源资料 → 自动编译知识网络
- **核心能力特点**："知识编译"而非"检索堆料"的代表，适合个人文档整理；能力拆解：A8 自我维护的个人 wiki：投入源资料 → 自动编译知识网络｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 poetry ｜ **版本要求**：>=3.10,<3.14（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`authors`、`litellm`、`networkx`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：Open in your agent — no API key or Python setup needed: ｜ markitdown（https://github.com/microsoft/markitdown） | pip install markitdown | Auto-conversion of non-.md files (required for multi-format ingest) |；PyPI 官方包 llm-wiki-agent 0.1.1（pip/uv 安装）；需配置 API Key/环境变量；README 佐证：Open in your agent — no API key or Python setup needed: ｜ markitdown（https://github.com/microsoft/markitdown） | pip install markitdown | Auto-conversion of non-.md files (required for multi-format ingest) |（✅README + ✅实测（PyPI） + 📘文档）

#### 4. kenforthewin/atomic

- **仓库**：https://github.com/kenforthewin/atomic ｜ **许可**：MIT ｜ **星标**：⭐ 2.0k
- **最近更新**：2026-09-29（81 天前）
- **状态**：专项来源 RAG
- **能力点**：A8 ｜ **归属**：D · 记忆层（Agent Memory）
- **项目详情**：自托管语义互联个人知识库（双链 + 语义搜索）
- **核心能力特点**：轻量、可完全离线的笔记 + RAG 组合；能力拆解：A8 自托管语义互联个人知识库（双链 + 语义搜索）｜吸收路径：🅰
- **开发环境**：cargo（Rust 工具链） ｜ **版本要求**：Node.js ≥24（✅实测（GitHub Actions node-version））
- **运行环境 · 系统平台**：Linux、Windows、macOS、iOS、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`@atomic-editor/editor@^0.6.2`、`@capacitor/android@^8.3.1`、`@capacitor/core@^8.3.0`、`@capacitor/ios@^8.3.0`、`@codemirror/autocomplete@^6.20.0`、`@codemirror/commands@^6.10.0`、`@codemirror/lang-cpp@^6.0.3`、`@codemirror/lang-css@^6.3.1`、`@codemirror/lang-go@^6.0.1`、`@codemirror/lang-html@^6.4.11`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 alloy-data、atomic-cloud、atomic-data、atomic-dev-data、atomic-discord）；README 佐证：**iOS App** — Native SwiftUI client for reading and writing atoms on mobile (App Store（https://apps.apple.com/us/app/atomic-kb/id6759266634）) ｜ Download the latest release for your platform from GitHub Releases（https://github.com/kenforthewin/atomic/releases） (macOS, Linux, Windows).；官方容器镜像：${ATOMIC_CLOUD_IMAGE:-ghcr.io/kenforthewin/atomic-cloud:latest}、atomic-discord:latest、ghcr.io/kenforthewin/atomic-server:latest；需配置 API Key/环境变量；README 佐证：**iOS App** — Native SwiftUI client for reading and writing atoms on mobile (App Store（https://apps.apple.com/us/app/atomic-kb/id6759266634）) ｜ Download the latest release for your platform from GitHub Releases（https://github.com/kenforthewin/atomic/releases） (macOS, Linux, Windows).（✅README + ✅实测（compose / 安装文档中的镜像引用） + ✅实测（仓库 compose 文件） + 📘文档）

<a id="sub-k5"></a>
## 向量库、混合检索与嵌入（34 项）

> 对应《能力索引》**能力编号 D3 混合检索+重排、D10 多模态检索**。向量库 / 搜索引擎型检索 / 嵌入与重排模型；对应《本地RAG知识库系统跟踪》§F。

<a id="grp-k5a"></a>
### 向量数据库（24 项）

> 能力码 **D3 混合检索+重排** 的存储底座。**选型第一问：已有 PostgreSQL 就先看 pgvector**，亿级规模再上专用库。

#### 1. supabase

- **仓库**：https://github.com/supabase/supabase ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 115.9k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：D3 ｜ **归属**：D · 向量库、混合检索与嵌入
- **项目详情**：The Postgres development platform. Supabase gives you a dedicated Postgres database to build your web, mobile, and AI applications.
- **核心能力特点**：能力拆解：D3 混合检索+重排：以 Postgres 为核心的开发平台：在同一处提供鉴权、自动生成接口、实时订阅、文件存储与向量嵌入工具，支持托管与自建部署。｜吸收路径：🔖选型参考
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

#### 2. milvus

- **仓库**：https://github.com/milvus-io/milvus ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 46.7k（较 11-20 +53）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：专项来源 RAG
- **能力点**：D3 ｜ **归属**：D · 向量库、混合检索与嵌入
- **项目详情**：云原生分布式向量库（存算分离、多副本、标量过滤、全文+向量混合、GPU 索引）；另有 Milvus Lite 单机模式
- **核心能力特点**：亿级向量、多租户、高可用；RAGFlow/FastGPT 等产品的常见后端；能力拆解：D3 向量库（分布式）｜吸收路径：🅱🇨🇳
- **开发环境**：go modules ｜ **版本要求**：Go ≥1.26.11（✅实测（仓库 go.mod））
- **运行环境 · 系统平台**：macOS、Linux、CUDA/ROCm（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`github.com/Azure/azure-sdk-for-go/sdk/azcore`、`github.com/Azure/azure-sdk-for-go/sdk/azidentity`、`github.com/Azure/azure-sdk-for-go/sdk/storage/azblob`、`github.com/aliyun/credentials-go`、`github.com/bits-and-blooms/bloom/v3`、`github.com/blang/semver/v4`、`github.com/casbin/casbin/v2`、`github.com/casbin/json-adapter/v2`、`github.com/cockroachdb/errors`、`github.com/gin-gonic/gin`、Milvus、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 azurite、builder、default、etcd、gcpnative）；镜像含 CUDA 运行时；README 佐证：$ pip install -U pymilvus ｜ token="<username_and_password_or_zilliz_cloud_api_key>")；Go module v1.1.1（go install）；README 佐证：$ pip install -U pymilvus ｜ token="<username_and_password_or_zilliz_cloud_api_key>")（✅README + ✅实测（Dockerfile） + ✅实测（Go proxy） + ✅实测（仓库 compose 文件））

#### 3. faiss

- **仓库**：https://github.com/facebookresearch/faiss ｜ **许可**：MIT ｜ **星标**：⭐ 41.9k（较 11-20 +123）
- **最近更新**：2026-11-25（24 天前，活跃）
- **状态**：专项来源 RAG
- **能力点**：D3 ｜ **归属**：D · 向量库、混合检索与嵌入
- **项目详情**：相似检索内核库（IVF/PQ/HNSW/GPU），非服务
- **核心能力特点**：自建检索服务与离线批处理的基础件；需自行处理增删与元数据；能力拆解：D3 向量检索库｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：>=3.10（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、macOS、Windows、CUDA/ROCm（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：`dynamic`、`license-files`、`authors`、`keywords`、`classifiers`、`numpy`、`packaging`、Milvus、Qdrant、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 ubuntu:22.04）；README 佐证：memory used per index vector ｜ Jeff Johnson（https://github.com/wickedfoo） implemented all of the GPU Faiss；PyPI 官方包 faiss 1.5.3（pip/uv 安装）；README 佐证：memory used per index vector ｜ Jeff Johnson（https://github.com/wickedfoo） implemented all of the GPU Faiss（✅README + ✅实测（PyPI） + ✅实测（仓库 Dockerfile））

#### 4. qdrant

- **仓库**：https://github.com/qdrant/qdrant ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 35.7k（较 11-20 +71）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：专项来源 RAG
- **能力点**：D3 ｜ **归属**：D · 向量库、混合检索与嵌入
- **项目详情**：Rust 向量库 + Vector Store 能力（多向量、稀疏向量混合、payload 过滤、量化、分布式）
- **核心能力特点**：单机到集群平滑、资源效率好；混合检索 + 严格元数据过滤体验最顺；能力拆解：D3 向量库｜吸收路径：🅱
- **开发环境**：cargo（crates.io 包 qdrant） ｜ **版本要求**：Rust ≥1.98（MSRV）（✅实测（仓库 Cargo.toml））
- **运行环境 · 系统平台**：macOS、Linux、Windows、CUDA/ROCm、容器化（✅实测（CI 工作流） + ✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`parking_lot`、`fs-err`、`thiserror`、`log`、`colored`、`serde`、`serde_json`、`serde_with`、`chrono`、`rand`、`schemars`、`itertools`（✅实测（仓库 Cargo.toml） + 📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 --platform=${BUILDPLATFORM:-linux/amd64}）；镜像含 CUDA 运行时；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：docker run -p 6333:6333 qdrant/qdrant ｜ Kotlin（https://github.com/NaCode-Studios/Kdrant）；README 佐证：docker run -p 6333:6333 qdrant/qdrant ｜ Kotlin（https://github.com/NaCode-Studios/Kdrant）（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

#### 5. chroma

- **仓库**：https://github.com/chroma-core/chroma ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 29.8k（较 11-20 +55）
- **最近更新**：2026-11-20（29 天前，活跃）
- **状态**：专项来源 RAG
- **能力点**：D3 ｜ **归属**：D · 向量库、混合检索与嵌入
- **项目详情**：面向 AI 应用的检索基础设施（嵌入式 → 服务端），API 极简
- **核心能力特点**：原型与中小规模最快落地；大规模治理不如 Milvus/Qdrant；能力拆解：D3 向量库｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.9（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Windows、Linux、macOS（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：`dynamic`、`authors`、`classifiers`、`build`、`pydantic`、`pydantic-settings`、`pybase64`、`bcrypt`、`graphlib_backport`、`grpcio`、Milvus、Qdrant（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 chroma-data、net、server）；README 佐证：pip install chromadb # python client ｜ for javascript, npm install chromadb!；README 佐证：pip install chromadb # python client ｜ for javascript, npm install chromadb!（✅README + ✅实测（仓库 compose 文件））

#### 6. xerj

- **仓库**：https://github.com/xerj-org/xerj ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 27.0k
- **最近更新**：2026-12-13（6 天前，活跃）
- **状态**：活跃
- **能力点**：B1 D3 ｜ **归属**：D · 向量库、混合检索与嵌入
- **项目详情**：AI search engine and MCP server for bots and agents. One Rust binary indexes code, docs, logs, JSONL/CSV and PDFs for BM25 full-text, vector and hybrid search, code search without grep, agent memory and RAG. Elasticsearch-compatible API; Corpus Hub serves hundreds of reference memory corpora.
- **核心能力特点**：能力拆解：D3 混合检索+重排：单二进制 AI 原生搜索引擎（Rust）：对代码/文档/日志/JSONL/CSV/PDF 建 BM25 全文+向量+混合检索与代码搜索，Elasticsearch 兼容 API；Query 系列模型把问题编译成对已存事实的查询程序，四核 CPU 离线运行，兼作 Agent 记忆并提供 MCP 接入。 / B1 MCP 服务端开发｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.12–3.13.5（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、命令行工具、服务端、MCP 服务端、Windows（✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：Elasticsearch、CUDA/ROCm 加速环境（📘文档）
- **运行环境 · 部署要求**：README 佐证：and no GPU. ｜ XERJ is research in the open. The model was trained on donated GPU time; if it is useful to；README 佐证：XERJ is research in the open. The model was trained on donated GPU time; if it is useful to ｜ memory, behind an Elasticsearch-compatible API. Works with Claude Code, Cursor and any MCP client.（✅README）

#### 7. pgvector

- **仓库**：https://github.com/pgvector/pgvector ｜ **许可**：附条件许可 ｜ **星标**：⭐ 23.8k（较 11-20 +89）
- **最近更新**：2026-11-24（25 天前，活跃）
- **状态**：专项来源 RAG
- **能力点**：D3 ｜ **归属**：D · 向量库、混合检索与嵌入
- **项目详情**：Postgres 扩展：HNSW/IVFFlat、半精度/二进制量化，与业务表同库同事务
- **核心能力特点**：已有 PG 就别单起向量库：权限/备份/事务全复用（千万级向量以内够用）；能力拆解：D3 向量库｜吸收路径：🅰
- **开发环境**：pip / uv / conda（PyPI 包 `pgvector`） ｜ **版本要求**：>=3.10；依赖约束 shm-size=1g（✅实测（PyPI requires_python））
- **运行环境 · 系统平台**：Linux、Windows、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：pgvector（📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 postgres:$PG_MAJOR-$DEBIAN_CODENAME）；README 佐证：Linux and Mac ｜ See the installation notes（#installation-notes---linux-and-mac） if you run into issues；PyPI 官方包 pgvector 0.5.1（pip/uv 安装）；README 佐证：See the installation notes（#installation-notes---linux-and-mac） if you run into issues ｜ See the installation notes（#installation-notes---windows） if you run into issues（✅README + ✅实测（PyPI） + ✅实测（仓库 Dockerfile））

#### 8. weaviate

- **仓库**：https://github.com/weaviate/weaviate ｜ **许可**：附条件许可 ｜ **星标**：⭐ 17.0k（较 11-20 +9）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：专项来源 RAG
- **能力点**：D3 ｜ **归属**：D · 向量库、混合检索与嵌入
- **项目详情**：向量 + BM25 混合、多租户、模块向量化、GraphQL API
- **核心能力特点**："自带向量化"的混合检索引擎，做企业知识库搜索一站式；能力拆解：D3 向量库｜吸收路径：🅱
- **开发环境**：go modules ｜ **版本要求**：Go ≥1.27（✅实测（仓库 go.mod））
- **运行环境 · 系统平台**：Linux、容器化、Kubernetes（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`cloud.google.com/go/compute/metadata`、`cloud.google.com/go/storage`、`connectrpc.com/vanguard`、`github.com/Azure/azure-sdk-for-go/sdk/azcore`、`github.com/Azure/azure-sdk-for-go/sdk/storage/azblob`、`github.com/KimMachineGun/automemlimit`、`github.com/alexedwards/argon2id`、`github.com/armon/go-metrics`、`github.com/aws/aws-sdk-go-v2`、`github.com/aws/aws-sdk-go-v2/config`、`cloud.google.com/go/compute/metadata`、`cloud.google.com/go/storage`（✅实测（go.mod require） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 backup-azure、backup-gcs、backup-s3、contextionary、grafana）；README 佐证：Kubernetes（https://docs.weaviate.io/deploy/installation-guides/k8s-installation） ｜ Create a docker-compose.yml file:；Go module v1.41.0（go install）；README 佐证：Kubernetes（https://docs.weaviate.io/deploy/installation-guides/k8s-installation） ｜ Create a docker-compose.yml file:（✅README + ✅实测（Go proxy） + ✅实测（仓库 compose 文件））

#### 9. zvec

- **仓库**：https://github.com/alibaba/zvec ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 16.3k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：C8 D3 ｜ **归属**：D · 向量库、混合检索与嵌入
- **项目详情**：A lightweight, lightning-fast, in-process vector database
- **核心能力特点**：能力拆解：D3 混合检索+重排：进程内向量数据库：直接嵌入应用，支持稠密与稀疏检索、过滤与磁盘索引，单机低延迟且无需独立服务。 / C8 中文 Embedding/Rerank｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.9（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：macOS、Linux、Windows、CUDA/ROCm、Android、iOS（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`dynamic`、`license`、`authors`、`maintainers`、`classifiers`、`keywords`、`numpy`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 ubuntu:18.10）；README 佐证：- **Broader platform support**: **RaBitQ** supports ARM64 on Linux, macOS, Android, and iOS, plus Intel Mac; **DiskANN** supports Intel Mac and Windows ARM64. ｜ - **Leaner, more accurate Chinese search**: Reduced **Jieba** initialization time and memory usage, and fixed false matches caused by whitespace tokens.；README 佐证：- **Broader platform support**: **RaBitQ** supports ARM64 on Linux, macOS, Android, and iOS, plus Intel Mac; **DiskANN** supports Intel Mac and Windows ARM64. ｜ - **Leaner, more accurate Chinese search**: Reduced **Jieba** initialization time and memory usage, and fixed false matches caused by whitespace tokens.（✅README + ✅实测（仓库 Dockerfile））

#### 10. lancedb

- **仓库**：https://github.com/lancedb/lancedb ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 12.0k（较 11-20 +39）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：专项来源 RAG
- **能力点**：D3 ｜ **归属**：D · 向量库、混合检索与嵌入
- **项目详情**：嵌入式（Lance 列式格式）多模态检索库，无服务器、支持数据版本与 SQL 式过滤
- **核心能力特点**：本地/桌面端知识库默认件（AnythingLLM 内置）；无需额外服务；能力拆解：D3 向量库（嵌入式）｜吸收路径：🅰
- **开发环境**：cargo（crates.io 包 lancedb） ｜ **版本要求**：Rust ≥1.98.0（MSRV）（✅实测（仓库 Cargo.toml））
- **运行环境 · 系统平台**：macOS、Linux、Windows、Android、iOS（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`mkdocs`、`mkdocs-jupyter`、`mkdocs-material`、`mkdocs-autorefs`、`mkdocstrings[python]`、`pymdown-extensions`、`mkdocs-render-swagger-plugin`、`pydantic`、`mkdocs-redirects`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 localstack）；README 佐证：The ultimate multimodal data platform for AI/ML applications.** ｜ **Advanced Features**: Zero-copy, automatic versioning, manage versions of your data without needing extra infrastructure. GPU support in building vector index.；README 佐证：The ultimate multimodal data platform for AI/ML applications.** ｜ **Advanced Features**: Zero-copy, automatic versioning, manage versions of your data without needing extra infrastructure. GPU support in building vector index.（✅README + ✅实测（仓库 compose 文件））

#### 11. PixelRAG

- **仓库**：https://github.com/StarTrail-org/PixelRAG ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 11.5k
- **最近更新**：2026-12-09（10 天前，活跃）
- **状态**：活跃
- **能力点**：D10 F12 ｜ **归属**：D · 向量库、混合检索与嵌入
- **项目详情**：https://arxiv.org/abs/2606.28344. The end of web parsing. The beginning of scalable pixel-native search. link: https://pixelrag.ai/
- **核心能力特点**：能力拆解：D10 多模态检索（Vision RAG）：像素原生视觉检索（Berkeley SkyLab 论文官方仓）：把网页/PDF 渲染成截图分块，用 LoRA 微调的视觉 embedding 模型做截图检索，表格/图表/版面免解析保真；附 pixelshot 渲染 CLI 与 Claude Code 的 pixelbrowse 技能插件（opencode 亦有插件）。 / F12 技能包/插件生态｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、macOS、CUDA/ROCm（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：CUDA/ROCm 加速环境（📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 python:3.12-slim-bookworm）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：pip install pixelrag ｜ pre-built index of **8.28M Wikipedia pages**. No setup, no API key. It even takes an image as the query；需配置 API Key/环境变量；README 佐证：pip install pixelrag ｜ pre-built index of **8.28M Wikipedia pages**. No setup, no API key. It even takes an image as the query（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile） + 📘文档）

#### 12. orama

- **仓库**：https://github.com/oramasearch/orama ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 10.6k
- **最近更新**：2026-10-18（62 天前）
- **状态**：活跃
- **能力点**：D3 M7 ｜ **归属**：D · 向量库、混合检索与嵌入
- **项目详情**：🌌 A complete search engine and RAG pipeline in your browser, server or edge network with support for full-text, vector, and hybrid search in less than 2kb.
- **核心能力特点**：能力拆解：D3 混合检索+重排：轻量搜索引擎：全文、向量与混合检索以及检索增强管线可在浏览器、服务端或边缘运行，包体极小、按需扩展插件。 / M7 浏览器端推理｜吸收路径：🅰
- **开发环境**：Node.js + npm/pnpm（npm 包 orama-monorepo） ｜ **版本要求**：Node.js >= 20.0.0（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：`@biomejs/biome`、`@swc/cli`、`@swc/core`、`@types/node`、`@types/tap`、`c8`、`commitizen`、`husky`、`lint-staged`、`semver`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 node:lts-alpine）；README 佐证：You can install Orama using npm, yarn, pnpm, bun: ｜ npm i @orama/orama；需配置 API Key/环境变量；README 佐证：You can install Orama using npm, yarn, pnpm, bun: ｜ npm i @orama/orama（✅README + ✅实测（仓库 Dockerfile） + 📘文档）

#### 13. gorse

- **仓库**：https://github.com/gorse-io/gorse ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 10.0k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：D3 ｜ **归属**：D · 向量库、混合检索与嵌入
- **项目详情**：AI powered open source recommender system engine supports classical/LLM rankers and multimodal content via embedding
- **核心能力特点**：能力拆解：D3 混合检索+重排：Go 实现的开源推荐系统引擎：导入物品/用户/交互数据后自动训练模型，多来源召回与协同过滤，支持经典推荐器、LLM reranker 与多模态 embedding 内容，带推荐管线 GUI 仪表盘与 RESTful API，Docker 一条命令起 playground。｜吸收路径：🅱
- **开发环境**：go modules ｜ **版本要求**：Go ≥1.27.0（✅实测（仓库 go.mod））
- **运行环境 · 系统平台**：macOS、Linux、Windows、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`cloud.google.com/go/storage`、`github.com/Azure/azure-sdk-for-go/sdk/azcore`、`github.com/Azure/azure-sdk-for-go/sdk/storage/azblob`、`github.com/XSAM/otelsql`、`github.com/araddon/dateparse`、`github.com/bits-and-blooms/bitset`、`github.com/c-bata/goptuna`、`github.com/chewxy/math32`、`github.com/coreos/go-oidc/v3`、`github.com/deckarep/golang-set/v2`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 azurite、blob_data、etcd、gorse_log、master）；镜像含 CUDA 运行时；README 佐证：docker run -p 8088:8088 zhenghaoz/gorse-in-one --playground ｜ { \"FeedbackType\": \"star\", \"UserId\": \"bob\", \"ItemId\": \"huggingface:transformers\", \"Value\": 1.0, \"Timestamp\": \"2022-02-25\" },；README 佐证：docker run -p 8088:8088 zhenghaoz/gorse-in-one --playground ｜ { \"FeedbackType\": \"star\", \"UserId\": \"bob\", \"ItemId\": \"huggingface:transformers\", \"Value\": 1.0, \"Timestamp\": \"2022-02-25\" },（✅README + ✅实测（Dockerfile） + ✅实测（仓库 compose 文件））

#### 14. deeplake

- **仓库**：https://github.com/activeloopai/deeplake ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 9.3k
- **最近更新**：2026-05-21（212 天前，停更风险）
- **状态**：停更212天
- **能力点**：D3 J2 ｜ **归属**：D · 向量库、混合检索与嵌入
- **项目详情**：Deeplake is AI Data Runtime for Agents. It provides serverless postgres with a multimodal datalake, enabling scalable retrieval and training.
- **核心能力特点**：能力拆解：D3 混合检索+重排：面向 AI 的数据湖/数据库：为深度学习优化的存储格式，同一 API 读写流式访问 S3/GCP/Azure/本地数据，多模态原生压缩数据与向量同库存取检索，带 PyTorch/TensorFlow dataloader、数据版本管理与 LangChain/LlamaIndex 向量存储集成。 / J2 预训练数据管线｜吸收路径：🅰
- **开发环境**：CMake + C++ 编译器 ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

#### 15. ImageBind

- **仓库**：https://github.com/facebookresearch/ImageBind ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 9.1k
- **最近更新**：2025-11-21（393 天前，停更风险）
- **状态**：停更393天
- **能力点**：C8 D10 ｜ **归属**：D · 向量库、混合检索与嵌入
- **项目详情**：ImageBind One Embedding Space to Bind Them All
- **核心能力特点**：能力拆解：D10 多模态检索（Vision RAG）：六模态联合嵌入模型：把图像、文本、音频、深度、热成像与惯性数据映射到同一空间，可做跨模态检索与模态算术组合。 / C8 中文 Embedding/Rerank（⚠️ 2025-11 后停更）｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python ≥3.9（参考下限）；依赖约束 python=3.10（✅README（依赖版本约束））
- **运行环境 · 系统平台**：Windows（📘文档）
- **运行环境 · 依赖项**：`torch`、`torchvision`、`torchaudio`、`pytorchvideo`、`timm`、`ftfy`、`regex`、`einops`、`iopath`、`numpy`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：conda create --name imagebind python=3.10 -y ｜ conda activate imagebind；README 佐证：conda create --name imagebind python=3.10 -y ｜ conda activate imagebind（✅README）

#### 16. Vespa

- **仓库**：https://github.com/vespa-engine/vespa ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 7.2k
- **最近更新**：2026-11-27（22 天前，活跃）
- **状态**：活跃
- **能力点**：D3 D10 ｜ **归属**：D · 向量库、混合检索与嵌入
- **项目详情**：The AI search platform
- **核心能力特点**：能力拆解：D3/D10 混合检索与排序平台（大规模向量 + 规则 + LLM 重排）｜吸收路径：🅱
- **开发环境**：Maven / Gradle（JDK） ｜ **版本要求**：Node.js ≥24、JDK ≥17（✅实测（GitHub Actions node-version）；✅实测（GitHub Actions java-version））
- **运行环境 · 系统平台**：macOS、Linux、服务端、容器化（✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`junit:junit`、`com.yahoo.vespa:vespajlib`、`com.yahoo.vespa:annotations`、`com.yahoo.vespa:security-utils`、`org.bouncycastle:bcpkix-jdk18on`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：parallel. Vespa is a platform that performs these operations for you with high availability and performance. ｜ C++ and Java building is supported on AlmaLinux 8.；README 佐证：parallel. Vespa is a platform that performs these operations for you with high availability and performance. ｜ C++ and Java building is supported on AlmaLinux 8.（✅README）

#### 17. DigUp

- **仓库**：https://github.com/ARahim3/DigUp ｜ **许可**：MIT ｜ **星标**：⭐ 6.9k
- **最近更新**：2026-10-26（54 天前）
- **状态**：活跃
- **能力点**：D10 M8 ｜ **归属**：D · 向量库、混合检索与嵌入
- **项目详情**：Search your computer by what's in your files: photos, PDFs, documents, recordings, videos and code. On-device on Mac, Windows and Linux, built on Google DeepMind's EmbeddingGemma 2.
- **核心能力特点**：能力拆解：D10 多模态检索（Vision RAG）：本地优先的桌面全文件语义搜索应用（Mac/Windows/Linux 菜单栏应用）：用 EmbeddingGemma 2 将文本、图片、音频、视频嵌入同一空间，跨 100+ 语言搜照片/PDF/录音/代码/截图，发票号等精确串也匹配，索引全程不上传、仅首次下载模型。 / M8 隐私生态应用｜吸收路径：🅱
- **开发环境**：SwiftPM / Xcode ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：macOS、Linux、Windows、Tauri 桌面、CUDA/ROCm（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：<a href="https://huggingface.co/google/embeddinggemma-2">EmbeddingGemma 2</a>.</p> ｜ <a href="https://github.com/ARahim3/DigUp/releases/tag/v0.7.0-beta.3"><b>Windows (beta)</b></a> ·；README 佐证：<a href="https://huggingface.co/google/embeddinggemma-2">EmbeddingGemma 2</a>.</p> ｜ <a href="https://github.com/ARahim3/DigUp/releases/tag/v0.7.0-beta.3"><b>Windows (beta)</b></a> ·（✅README）

#### 18. postgresml

- **仓库**：https://github.com/postgresml/postgresml ｜ **许可**：MIT ｜ **星标**：⭐ 6.8k
- **最近更新**：2025-07-01（536 天前，停更风险）
- **状态**：停更536天
- **能力点**：D3 ｜ **归属**：D · 向量库、混合检索与嵌入
- **项目详情**：Postgres with GPUs for ML/AI apps.
- **核心能力特点**：能力拆解：D3 混合检索+重排：把 ML/AI 推理搬进 PostgreSQL 的扩展：GPU 加速模型推理、内置 RAG 管线（分块/embedding/重排/转换）与 pgvector 向量搜索、47+ 分类回归算法、Hugging Face 模型直连，宣称推理比 HTTP 模型服务快 8-40 倍，Docker 自托管或用其云。（⚠️ 2025-07 后停更）｜吸收路径：🅱
- **开发环境**：cargo（Rust 工具链） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

#### 19. superduper

- **仓库**：https://github.com/superduper-io/superduper ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 5.3k
- **最近更新**：2025-09-01（474 天前，停更风险）
- **状态**：停更474天
- **能力点**：D3 ｜ **归属**：D · 向量库、混合检索与嵌入
- **项目详情**：Superduper: End-to-end framework for building custom AI applications and agents.
- **核心能力特点**：能力拆解：D3 混合检索+重排：数据库侧 AI 框架：用插件对接多种数据后端，在既有数据库上搭建模型推理与智能体应用，减少把数据搬到外部技术栈的工程量。（⚠️ 2025-09 后停更）｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

#### 20. trace.moe

- **仓库**：https://github.com/soruly/trace.moe ｜ **许可**：MIT ｜ **星标**：⭐ 5.1k
- **最近更新**：2026-09-23（87 天前）
- **状态**：活跃
- **能力点**：D10 ｜ **归属**：D · 向量库、混合检索与嵌入
- **项目详情**：Timestamp Retrieval for Anime Clips Everywhere
- **核心能力特点**：能力拆解：D10 多模态检索（Vision RAG）：动漫截图场景溯源搜索引擎：截图上传→图像特征向量→Milvus 向量检索，返回作品/集数/精确时间点；由 api/www/telegram-bot/MCP server 等多个组件构成，docker compose 自托管，可加载预哈希数据库。｜吸收路径：🅱
- **开发环境**：（仓库无语言元数据，以官方仓库声明为准） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Windows、Linux、容器化（📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker Compose 编排（含 adminer、api、etcd、milvus、minio）；README 佐证：You need docker compose for your OS. Windows is supported via WSL2. ｜ 5. Start the containers docker compose up -d；README 佐证：You need docker compose for your OS. Windows is supported via WSL2. ｜ 5. Start the containers docker compose up -d（✅README + ✅实测（仓库 compose 文件））

#### 21. sentrysearch

- **仓库**：https://github.com/ssrajadh/sentrysearch ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 4.6k
- **最近更新**：2026-11-22（27 天前，活跃）
- **状态**：活跃
- **能力点**：D3 D10 ｜ **归属**：D · 向量库、混合检索与嵌入
- **项目详情**：Semantic search over videos using Gemini Embedding 2 or Qwen3-VL.
- **核心能力特点**：能力拆解：D10 多模态检索（Vision RAG）：视频语义检索工具：把长视频切块后逐块嵌入存入本地向量库，输入一句话即返回命中片段并可直接剪辑导出。 / D3 混合检索+重排｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 hatchling ｜ **版本要求**：>=3.11,<3.13（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Windows、macOS、Linux、CUDA/ROCm（📘文档）
- **运行环境 · 依赖项**：`click`、`python-dotenv`、`chromadb`、`google-genai`、`imageio-ffmpeg`、`protobuf`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：New:** MLX backend for Apple Silicon（#mlx-backend-apple-silicon）: runs the local 2B model twice as fast in under half the memory, at the same accuracy ｜ Local Backend (no API key needed)（#local-backend-no-api-key-needed）；需配置 API Key/环境变量；README 佐证：New:** MLX backend for Apple Silicon（#mlx-backend-apple-silicon）: runs the local 2B model twice as fast in under half the memory, at the same accuracy ｜ Local Backend (no API key needed)（#local-backend-no-api-key-needed）（✅README + 📘文档）

#### 22. ViDoRAG

- **仓库**：https://github.com/Alibaba-NLP/ViDoRAG ｜ **许可**：未检出 ｜ **星标**：⭐ 670
- **最近更新**：2026-01-11（342 天前，停更风险）
- **状态**：停更342天
- **能力点**：D10 ｜ **归属**：D · 向量库、混合检索与嵌入
- **项目详情**：[EMNLP 2025] ViDoRAG: Visual Document Retrieval-Augmented Generation via Dynamic Iterative Reasoning Agents
- **核心能力特点**：能力拆解：D10 多模态检索：视觉文档检索增强生成（EMNLP 2025）｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.10；依赖约束 python=3.10（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：`colpali-engine`、`dashscope`、`datasets`、`einops`、`llama-index`、`llama-index-embeddings-huggingface`、`llama-index-embeddings-instructor`、`pdf2image`、`qwen-vl-utils`、`scikit-learn`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：conda create -n vidorag python=3.10 ｜ pip install -r requirements.txt；README 佐证：conda create -n vidorag python=3.10 ｜ pip install -r requirements.txt（✅README）

#### 23. Awesome-RAG-Vision

- **仓库**：https://github.com/zhengxuJosh/Awesome-RAG-Vision ｜ **许可**：未检出 ｜ **星标**：⭐ 340
- **最近更新**：2026-11-16（33 天前）
- **状态**：活跃
- **能力点**：D10 ｜ **归属**：D · 向量库、混合检索与嵌入
- **项目详情**：Awesome-RAG-Vision: a curated list of advanced retrieval augmented generation (RAG) for Computer Vision
- **核心能力特点**：能力拆解：D10 多模态检索：视觉 RAG 论文与实现清单（含 ColPali 系）｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：Embodied memory, navigation and driving（#embodied） | 12 | ｜ Embodied memory, navigation and driving；README 佐证：Embodied memory, navigation and driving（#embodied） | 12 | ｜ Embodied memory, navigation and driving（✅README）

#### 24. vidore-benchmark

- **仓库**：https://github.com/illuin-tech/vidore-benchmark ｜ **许可**：MIT ｜ **星标**：⭐ 278
- **最近更新**：2026-10-20（60 天前）
- **状态**：活跃
- **能力点**：D10 ｜ **归属**：D · 向量库、混合检索与嵌入
- **项目详情**：Vision Document Retrieval (ViDoRe): Benchmark. Evaluation code for the ColPali paper.
- **核心能力特点**：能力拆解：D10 多模态检索：ViDoRe 视觉文档检索评测基准｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包），构建后端 hatchling ｜ **版本要求**：>=3.9（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`dynamic`、`authors`、`maintainers`、`classifiers`、`datasets`、`GPUtil`、`mteb`、`pydantic`、`python-dotenv`、`sentence-transformers`、`datasets`、`gputil`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：pip install vidore-benchmark ｜ Cost tracking (e.g., API costs, GPU hours)；PyPI 官方包 vidore-benchmark 5.0.0（pip/uv 安装）；README 佐证：pip install vidore-benchmark ｜ Cost tracking (e.g., API costs, GPU hours)（✅README + ✅实测（PyPI））

<a id="grp-k5b"></a>
### 混合检索引擎与嵌入重排（10 项）

> **全文（BM25）+ 向量 + 重排**的一体化引擎（自带分面/同义词/权限），与**嵌入/重排模型、多模态检索**（能力码 C8 中文 Embedding/Rerank、D10 多模态检索）合看。**已有 ES/OpenSearch 存量栈时优先复用；中文检索默认起手式是 BGE 系列，多模态检索走 ColPali/多模态索引路线。**

#### 1. elastic/elasticsearch

- **仓库**：https://github.com/elastic/elasticsearch ｜ **许可**：附条件许可 ｜ **星标**：⭐ 78.8k
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：专项来源 RAG
- **能力点**：C8 D3 ｜ **归属**：D · 向量库、混合检索与嵌入
- **项目详情**：BM25 + kNN + 重排 + 摄取管线（含稀疏向量学习器）、成熟权限体系
- **核心能力特点**：多数企业存量搜索栈；RAGFlow 等可直接作全文后端；托管/SaaS 分发受许可限制；能力拆解：D3/C8 BM25 + kNN + 重排 + 摄取管线（含稀疏向量学习器）、成熟权限体｜吸收路径：🅰
- **开发环境**：pip / uv / conda（PyPI 包 `elasticsearch`） ｜ **版本要求**：>=3.10（✅实测（PyPI requires_python））
- **运行环境 · 系统平台**：Linux、Windows、容器化（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`elastic-transport`、Elasticsearch（✅实测（PyPI requires_dist） + 📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 grafana、grafana_dashboard_init、grafana_data、kibana、kibana_settings）；README 佐证：= Elasticsearch ｜ Use cases enabled by Elasticsearch include:；PyPI 官方包 elasticsearch 9.5.1（pip/uv 安装）；README 佐证：= Elasticsearch ｜ Use cases enabled by Elasticsearch include:（✅README + ✅实测（PyPI） + ✅实测（仓库 compose 文件））

#### 2. meilisearch/meilisearch

- **仓库**：https://github.com/meilisearch/meilisearch ｜ **许可**：未声明 ｜ **星标**：⭐ 60.0k
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：专项来源 RAG
- **能力点**：C8 D3 ｜ **归属**：D · 向量库、混合检索与嵌入
- **项目详情**：轻量极速全文检索 API（嵌入式向量与混合检索）
- **核心能力特点**：站点/内部搜索首选之一；中文分词需额外配置；能力拆解：D3/C8 轻量极速全文检索 API（嵌入式向量与混合检索）｜吸收路径：🅰
- **开发环境**：cargo（crates.io 包 `meilisearch`） ｜ **版本要求**：Node.js ≥20（✅实测（GitHub Actions node-version））
- **运行环境 · 系统平台**：Linux、CUDA/ROCm、容器化（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 rust:1.99-alpine3.22）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：docker run -it --rm \ ｜ H "Authorization: Bearer apiKey" \；需配置 API Key/环境变量；README 佐证：docker run -it --rm \ ｜ H "Authorization: Bearer apiKey" \（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile） + 📘文档）

#### 3. typesense/typesense

- **仓库**：https://github.com/typesense/typesense ｜ **许可**：GPL-3.0 ｜ **星标**：⭐ 27.2k
- **最近更新**：2026-11-24（25 天前，活跃）
- **状态**：专项来源 RAG
- **能力点**：D3 ｜ **归属**：D · 向量库、混合检索与嵌入
- **项目详情**：容错、分面、置顶/同义词的搜索引擎，含向量与混合检索
- **核心能力特点**：补齐"人类搜索体验"；GPL-3.0 分发注意；能力拆解：D3 容错、分面、置顶/同义词的搜索引擎｜吸收路径：🅰
- **开发环境**：pip / uv / conda（PyPI 包 `typesense`） ｜ **版本要求**：>=3.10（✅实测（PyPI requires_python））
- **运行环境 · 系统平台**：Linux、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`httpx`（✅实测（PyPI requires_dist））
- **运行环境 · 部署要求**：Docker Compose 编排（含 grafana、influxdb、k6）；README 佐证：Search 1M Git commit messages from the Linux Kernel: linux-commits-search.typesense.org（https://linux-commits-search.typesense.org/） ｜ **Scoped API Keys:** Generate API keys that only allow access to certain records, for multi-tenant applications.；PyPI 官方包 typesense 2.2.0（pip/uv 安装）；需配置 API Key/环境变量；README 佐证：Search 1M Git commit messages from the Linux Kernel: linux-commits-search.typesense.org（https://linux-commits-search.typesense.org/） ｜ **Scoped API Keys:** Generate API keys that only allow access to certain records, for multi-tenant applications.（✅README + ✅实测（PyPI） + ✅实测（仓库 compose 文件） + 📘文档）

#### 4. opensearch-project/OpenSearch

- **仓库**：https://github.com/opensearch-project/OpenSearch ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 14.1k
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：专项来源 RAG
- **能力点**：D3 ｜ **归属**：D · 向量库、混合检索与嵌入
- **项目详情**：ES 分叉：混合检索、聚合、神经搜索插件、权限与异常检测
- **核心能力特点**：要 Apache 许可 + 已有 ES 运维经验时的最稳路线；能力拆解：D3 ES 分叉：混合检索、聚合、神经搜索插件、权限与异常检测｜吸收路径：🅰
- **开发环境**：Maven / Gradle（JDK） ｜ **版本要求**：JDK ≥21（✅实测（GitHub Actions java-version 矩阵））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker Compose 编排（含 opensearch-1、opensearch-2）（✅实测（仓库 compose 文件））

#### 5. infiniflow/infinity

- **仓库**：https://github.com/infiniflow/infinity ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 4.8k
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：专项来源 RAG
- **能力点**：D3 ｜ **归属**：D · 向量库、混合检索与嵌入
- **项目详情**：AI 原生数据库：全文 + 向量 + 张量 + 列式，混合检索与排序一体（RAGFlow 同厂）
- **核心能力特点**：少拉一个 ES 就能把关键词与向量放同一个库；与 RAGFlow 联动最成熟；能力拆解：D3 AI 原生数据库：全文 + 向量 + 张量 + 列式｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.13,<3.16；依赖约束 nofile=500000、infinity-sdk==0.7.5（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：macOS、Linux、Windows、容器化（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`github.com/apache/thrift`、`@hookform/resolvers`、`@neondatabase/serverless`、`@radix-ui/react-alert-dialog`、`@radix-ui/react-collapsible`、`@radix-ui/react-context-menu`、`@radix-ui/react-dialog`、`@radix-ui/react-dropdown-menu`、`@radix-ui/react-icons`、`@radix-ui/react-label`、`@radix-ui/react-select`、`@radix-ui/react-slot`（✅实测（仓库 go.mod） + ✅实测（仓库 package.json dependencies））
- **运行环境 · 部署要求**：README 佐证：Linux with glibc 2.17+. ｜ Windows 10+ with WSL/WSL2.；README 佐证：Linux with glibc 2.17+. ｜ Windows 10+ with WSL/WSL2.（✅README）

#### 6. morphik-org/morphik-core

- **仓库**：https://github.com/morphik-org/morphik-core ｜ **许可**：附条件许可 ｜ **星标**：⭐ 3.7k
- **最近更新**：2026-11-24（25 天前，活跃）
- **状态**：专项来源 RAG
- **能力点**：D3 D10 ｜ **归属**：D · 向量库、混合检索与嵌入
- **项目详情**：多模态检索引擎：文档内图像/表格/文本联合索引与语义分块
- **核心能力特点**：图文混排知识库检索；单容器部署；能力拆解：D3/D10 多模态检索引擎：文档内图像/表格/文本联合索引与语义分块｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：>=3.11.5（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：`anthropic`、`arq`、`assemblyai`、`asyncpg`、`boto3`、`python-dotenv`、`fastapi`、`filetype`、`google-api-python-client`、`google-auth`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 backup、backup-s3、config-check、huggingface_cache、morphik）；README 佐证：as a standalone platform at dev.morphik.ai（https://dev.morphik.ai）.；README 佐证：as a standalone platform at dev.morphik.ai（https://dev.morphik.ai）.（✅README + ✅实测（仓库 compose 文件））

#### 7. qdrant/fastembed

- **仓库**：https://github.com/qdrant/fastembed ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 3.3k
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：专项来源 RAG
- **能力点**：C8 D3 ｜ **归属**：D · 向量库、混合检索与嵌入
- **项目详情**：极轻量、CPU 可跑的嵌入与重排库（ONNX 蒸馏模型）
- **核心能力特点**：内网无 GPU 的离线向量化；体积小、易批处理；能力拆解：D3/C8 极轻量、CPU 可跑的嵌入与重排库（ONNX 蒸馏模型）｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：>=3.11.0（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、CUDA/ROCm（✅实测（CI 工作流） + ✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`authors`、`license-files`、`keywords`、`classifiers`、`numpy`、`,`、`3.12`、`3.13`、`3.14`、`3.11`、`huggingface-hub`、`loguru`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：To install the FastEmbed library, pip works best. You can install it with or without GPU support: ｜ pip install fastembed；PyPI 官方包 fastembed 0.9.1（pip/uv 安装）；支持离线/内网部署；README 佐证：To install the FastEmbed library, pip works best. You can install it with or without GPU support: ｜ pip install fastembed（✅README + ✅实测（PyPI） + 📘文档）

#### 8. swirlai/swirl-search

- **仓库**：https://github.com/swirlai/swirl-search ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 3.0k
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：专项来源 RAG
- **能力点**：C8 D3 ｜ **归属**：D · 向量库、混合检索与嵌入
- **项目详情**：不搬数据的联邦式 AI 搜索/RAG：多源联合查询 + 重排 + 摘要
- **核心能力特点**：跨系统原地检索（ES/DB/API 各留原地）的稀缺路线；能力拆解：D3/C8 不搬数据的联邦式 AI 搜索/RAG：多源联合查询 + 重排 + 摘｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.13.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`aiohappyeyeballs`、`aiohttp`、`aiosignal`、`amqp`、`annotated-doc`、`annotated-types`、`anyio`、`asgiref`、`asn1crypto`、`attrs`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 app、redis）；README 佐证：curl https://raw.githubusercontent.com/swirlai/swirl-search/main/docker-compose.yaml -o docker-compose.yaml ｜ export OPENAI_API_KEY='<your-OpenAI-API-key>'；README 佐证：curl https://raw.githubusercontent.com/swirlai/swirl-search/main/docker-compose.yaml -o docker-compose.yaml ｜ export OPENAI_API_KEY='<your-OpenAI-API-key>'（✅README + ✅实测（仓库 compose 文件））

#### 9. colpali

- **仓库**：https://github.com/illuin-tech/colpali ｜ **许可**：MIT ｜ **星标**：⭐ 2.9k（较 11-20 +6）
- **最近更新**：2026-09-21（89 天前）
- **状态**：活跃
- **能力点**：D10 ｜ **归属**：D · 向量库、混合检索与嵌入
- **项目详情**：The code used to train and run inference with the ColVision models, e.g. ColPali, ColQwen2, and ColSmol.
- **核心能力特点**：能力拆解：D10 视觉检索｜吸收路径：🅳
- **开发环境**：pip / uv / conda（Python 包），构建后端 hatchling ｜ **版本要求**：>=3.10,<3.15；依赖约束 nodes=1、time=5（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`dynamic`、`authors`、`maintainers`、`classifiers`、`numpy`、`peft`、`pillow`、`requests`、`scipy`、`torch`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：pip install -U "sentence-transformers[image]>=6.0.0" ｜ pip install colpali-engine # from PyPI；README 佐证：pip install -U "sentence-transformers[image]>=6.0.0" ｜ pip install colpali-engine # from PyPI（✅README）

#### 10. devflowinc/trieve

- **仓库**：https://github.com/devflowinc/trieve ｜ **许可**：MIT ｜ **星标**：⭐ 2.7k
- **最近更新**：2026-01-25（328 天前，停更风险）
- **状态**：停更328天 ｜ 专项来源 RAG
- **能力点**：C8 D3 ｜ **归属**：D · 向量库、混合检索与嵌入
- **项目详情**：搜索/推荐/RAG 一体（混合检索、重排、RAG 端点、分析），Rust 内核
- **核心能力特点**：同时需要"人类搜索 + Agent 检索"两套 API 时的选项；能力拆解：D3/C8 搜索/推荐/RAG 一体（混合检索、重排、RAG 端点、分析）｜吸收路径：🅰
- **开发环境**：cargo（crates.io 包 `trieve`） ｜ **版本要求**：Node.js ≥20.9（✅实测（GitHub Actions node-version））
- **运行环境 · 系统平台**：Linux、浏览器/Web、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`utoipa-redoc`、`utoipa-actix-web`、`actix-web`、`bb8-redis`、`chm`、`clickhouse`、`dotenvy`、`lazy_static`、`openai_dive`、`redis`、`serde`、`serde_json`（✅实测（仓库 Cargo.toml） + 📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 app-network、chat、clickhouse-data、clickhouse-db、csv-jsonl-worker）；README 佐证：**🌟 Recommendations**: Find similar chunks (or files if using grouping) with the recommendation API. Very helpful if you have a platform where users' favorite, bookmark, or upvote content. ｜ **🔄 Hybrid Search with cross-encoder re-ranking**: For the best results, use hybrid search with BAAI/bge-reranker-large（https://huggingface.co/BAAI/bge-reranker-large） re-rank optimization.；官方容器镜像：apache/tika:2.9.1.0-full、ghcr.io/huggingface/text-embeddings-inference:cpu-1.2、ghcr.io/huggingface/text-embeddings-inference:cpu-1.4；需配置 API Key/环境变量；README 佐证：**🌟 Recommendations**: Find similar chunks (or files if using grouping) with the recommendation API. Very helpful if you have a platform where users' favorite, bookmark, or upvote content. ｜ **🔄 Hybrid Search with cross-encoder re-ranking**: For the best results, use hybrid search with BAAI/bge-reranker-large（https://huggingface.co/BAAI/bge-reranker-large） re-rank optimization.（✅README + ✅实测（compose / 安装文档中的镜像引用） + ✅实测（仓库 compose 文件） + 📘文档）

## 落地参考：私有化 RAG 与 OCR 的参考形态

以下三套形态来自《本地RAG知识库系统跟踪》§4 与《开源OCR方案跟踪》§4（原文保留），便于按预算与硬件条件直接选型。

### 形态 A · 私有化 RAG 知识库

##### 4. 落地组合建议（三条参考部署形态）

**形态 1 · 内网自助知识库（最小可控闭环，1 台 24GB GPU 起步）**
`RAGFlow`（平台 + DeepDoc 解析）＋ `FlagOpen/FlagEmbedding` BGE-M3（稠密+稀疏）＋ bge-reranker-v2 ＋ `infiniflow/infinity` 或 `qdrant`（混合检索后端）＋ `vllm` / `ollama` 跑 14B~32B 生成模型 ＋ `vibrantlabsai/ragas` 建回归集。
要点：先固定 20 篇最难文档做"金标准问答集"，再谈调参；解析层若不满意，把 RAGFlow 的解析换成 `opendatalab/MinerU` / `docling-project/docling` 服务（走《开源OCR方案跟踪》§D 的容器接口）。

**形态 2 · 存量 Java/企业系统接入（不重写权限体系）**
`alibaba/spring-ai-alibaba`（或 [onyx-dot-app/onyx](https://github.com/onyx-dot-app/onyx) 提供多源连接器）＋ `pgvector/pgvector`（与业务同库、权限复用）＋ `qdrant/fastembed`（CPU 嵌入）＋ `xorbitsai/inference` 统一模型端点 ＋ `data-privacy-stack/presidio` 做敏感字段脱敏 ＋ `confident-ai/deepeval` 做 CI 门禁。
要点：**向量库选已有的 PG，比新引入组件更容易通过运维与合规评审**；知识更新链路（增量摄取、失效标记）要有明确 owner。

**形态 3 · 多跳 / 强治理场景（图谱 + 记忆双轨）**
`HKUDS/LightRAG`（或 `microsoft/graphrag` 若需全局摘要）＋ `getzep/graphiti`（事实随时间演化的时序图谱）＋ `mem0ai/mem0` 或 `letta-ai/letta`（Agent 记忆）＋ `VectifyAI/PageIndex`（长文档结构化推理检索）＋ `Neo4j` 侧可用 `neo4j-labs/llm-graph-builder` 冷启动。
要点：图谱链路 Token 成本比向量高一个数量级，**先做向量兜底 + 图谱增强问题类型**（"关联"、"影响面"、"演进"），不要全量上图谱。

**共同注意事项**
- 许可：AGPL-3.0 系（khoj、document.ai、OpenViking、QAnything、reor、Trilium、synthadoc；解析侧 PyMuPDF、PDF-Extract-Kit）与 GPL-3.0（MaxKB、Typesense、chineseocr_lite）意味着分发/网络化提供需开源或做进程隔离；自定义/附条件（Dify、open-webui、FastGPT、WeKnora、Onyx、chatwiki、53AIHub、arkon、morphik-core、meilisearch）必须逐条读 `LICENSE` 再决定商业模式；已归档（GitHub API `archived=true`）项：cognita、Verba、Reor、pot-desktop、camelot、texify —— 不要作为新系统依赖。
- 数据链：`解析（OCR 文档 VLM）→ 结构化 chunk → 混合检索 → rerank → 生成 → 引用溯源 → 评测`。**任何一环换成开源件，都要重新跑同一套评测集**，否则无法归因。
- 本地化真难点不在模型，而在：① 目录/权限继承；② 增量与失效更新；③ 表格/扫描件解析质量；④ 中文分词与拼音/别名召回；⑤ 无 GPU 时的嵌入与重排吞吐。

### 形态 B · 开源 OCR 技术栈

##### 4. 落地组合建议（三条参考技术栈）

**栈 1 · 零成本中文扫描件批量（纯 CPU，数据不出内网）**
`chineseocr_lite / RapidOCR`（引擎）＋ OpenCV 预处理（300dpi 保证、灰度→OTSU 二值化→锐化→霍夫纠偏，+3~8 个点）＋ ProcessPoolExecutor 每 500 张重启 worker（规避长跑内存上涨）＋ `sml2h3/ddddocr` 或 `konstantint/PassportEye` 类固定版式后处理 ＋ `Dicklesworthstone/llm_aided_ocr` 用本地 LLM 做识别结果纠错。
适用：合同/单据归档、内部数字化。要点：**必须留置信度阈值路由**，不要把开源结果当最终值。

**栈 2 · 文档 → RAG 语料（GPU，追求结构与版面）**
`opendatalab/MinerU` 或 `docling-project/docling`（解析主干，含表格/公式/阅读序）＋ `datalab-to/surya`（版面与阅读序复核）＋ `datalab-to/chandra`（表格重灾区）＋ `pymupdf/PyMuPDF`（电子 PDF 走直通、不走 OCR，省 80% 算力）＋（AGPL 隔离说明）以独立服务容器暴露 → 输出统一 Markdown/JSON 交给知识库侧（见《本地RAG知识库系统跟踪》§5 摄取层）。
适用：知识库、企业文档中台、研报/论文加工。

**栈 3 · 交互式取字与轻量自动化（个人/前端）**
`hiroi-sora/Umi-OCR`（批处理 + HTTP 服务）＋ `TheJoeFin/Text-Grab` / `privatenumber/mac-ocr` / `riddleling/iOS-OCR-Server`（系统原生引擎截屏取字）＋ `yjid/kensaku`（把截图与文档一起进本地检索）＋ `getomni-ai/zerox`（需要视觉大模型时按需上云）。
适用：运营/研发日常、桌面自动化、MCP/Agent 工具链接入。

**共同注意事项**
- 许可红线：AGPL（PyMuPDF、PDF-Extract-Kit、paperless-ngx、khoj、camelot 之外的 MixTeX/Texo/OpenMathpix、SnapOtter）与未声明许可（GOT-OCR2.0、myhub/tr、CHINESE-OCR、Bob）不要在闭源产品里直接内联；用 HTTP 服务隔离 + 法务确认。
- 版本坑：PaddleOCR 2.x → 3.x CLI 与 API 不兼容；EasyOCR 模型需从 GitHub 下载（内网预置权重）；Tesseract 中文需自备 `chi_sim.traineddata`。
- 评测口径：用 **OmniDocBench** + 自家 20 张脏样张固定回归，不看厂商示例图。
