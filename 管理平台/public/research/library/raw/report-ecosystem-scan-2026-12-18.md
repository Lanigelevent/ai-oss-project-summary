# AI 软件栈与应用生态扩容（2026-12-18）

> 这一轮不再只补 Agent 单点，而是沿“模型服务 → 网关 → 检索/数据 → 协议与身份 → 评测 → 训练数据 → 安全 → 浏览器/沙箱 → 文档/媒体/语音 → 机器人与科学 → 视觉 → 移动/车载 → 应用平台”的完整栈逐层补缺。共新增 **111 条**，主库从 1963 增至 **2074 条**；新增项目覆盖 **44 个不同主能力码**，不是把同一类项目换个名字重复计数。

## 规模与覆盖

| 指标 | 扩容前 | 扩容后 |
|---|---:|---:|
| 主库条目 | 1963 | **2074** |
| GitHub 仓库键 | 1959 | **2070** |
| 映射总表 | 1962 | **2073** |
| NEW11 新增池 | 687 | **802** |
| 研究库档案 | 2047 | **2158**（84 方案 + 2074 仓库） |
| 研究库版本 | v498 | **v527** |
| 关系 | 4945 | **5214** |
| 证据链 | 15528 | **16869** |
| 全库 L4 | 2047 | **2158** |
| 能力码覆盖 | 104/104 | **104/104** |

新增条目按方向：A 11、B 26、C 14、D 13、E 6、F 14、G 8、H 3、I 2、J 8、K 4、M 2。

## 逐层补缺

| 层 | 新增代表 | 补的是什么 |
|---|---|---|
| 推理服务 | Triton Inference Server、KServe、BentoML、Seldon Core、vLLM-Omni、ExLlamaV2、DS4、Magnitude、stable-diffusion.cpp | 多框架服务、Kubernetes 推理、模型打包、消费级显卡/跨 GPU-RAM-SSD 本地推理、扩散模型 C++ 推理 |
| 网关与路由 | CLIProxyAPI、opencodex、Apache APISIX、OpenLLM、Osmantic ODS | 把多家编码代理/模型包成兼容 API、AI 网关、OpenAI 兼容服务、本地 AI 一体机 |
| 检索与分块 | Chunkr、SemChunk、text-splitter、Chonkie、Supabase、Superduper | 版面感知文档切分、语义分块、Postgres 向量底座、端到端 AI 应用数据层 |
| 数据目录与 BI | OpenMetadata、DataHub、dbt | 数据与 AI 上下文层、元数据目录、语义转换与数据建模 |
| 协议与身份 | MCP 规范、SpiceDB、OpenFGA、Cerbos、Ory Hydra、Logto | 工具协议、Zanzibar 式授权、细粒度权限、OIDC/OAuth、Agent 可接入的身份基础设施 |
| Agent 支付与商业 | AP2、Stripe AI、Coinbase AgentKit、Bindu | Agent 支付协议、支付工具包、Agent 钱包、身份/通信/支付层 |
| 评测与观测 | Ragas、HELM、Inspect AI、TruLens、Evidently | RAG 评测、整体语言模型评测、评测框架、实验追踪、ML/LLM 监控 |
| 训练与数据 | Data-Juicer、NeMo Curator、JAX、verl、LlamaFactory、Kubeflow、Great Expectations、SDV | 数据清洗与策展、可组合数值计算、RL 后训练、统一微调、云原生 AI 平台、数据质量、合成表格数据 |
| 工作流与编排 | Prefect、Dagster、Metaflow、ZenML、Inngest | 数据/ML 工作流、资产编排、AI 系统生命周期、事件驱动持久工作流 |
| 安全与隐私 | Presidio、OpenDP、Opacus、Flower、PurpleLlama | PII 脱敏、差分隐私、DP 训练、联邦学习、Llama Guard/Prompt Guard/Code Shield |
| 浏览器与桌面 | Midscene、BrowserOS、Steel Browser、OpenBrowser、LaVague、Screenpipe、MobileRun | 视觉驱动 UI 自动化、Agent 浏览器、浏览器沙箱 API、Web Agent、本地屏幕工作记忆、移动自动化 |
| 沙箱 | Firecracker、Wasmer、Wasmtime、WasmEdge、workerd、Microsandbox | microVM、WASM 运行时、边缘 JS/WASM、本地 microVM 沙箱 |
| 文档与 Office | Pandoc、Showdown、Turndown、OmniParse、Univer、python-docx、python-pptx、docx、excelize、poi-tl、DocuSeal | 通用标记转换、HTML/Markdown 互转、多格式摄取、在线表格/文档 SDK、Word/PPT/Excel 生成、电子签署 |
| 图像/视频/3D | ComfyUI、Sana、VAR、Stable Audio Tools | 节点式扩散工作流、高效生成模型与训练/推理引擎、视觉自回归生成、条件音频生成 |
| 语音与数字人 | CosyVoice、CSM、Moshi、ESPnet、NeMo Speech、TEN、Ultravox、Vocode、SadTalker、LivePortrait | 多语种 TTS、对话语音生成、全双工语音对话、端到端语音工具包、实时语音 Agent、 talking head、人像驱动 |
| 机器人与科学 | Genesis、Webots、Gazebo、Boltz、Chai-1、RFdiffusion、MatterGen、MACE、WeatherNext、NeuralGCM | 机器人仿真、分子结构预测、蛋白骨架设计、无机材料生成、原子间势、天气/气旋预报、混合物理大气模型 |
| 视觉 | RF-DETR、Big Vision、OpenPose、Human | 实时检测/分割、JAX 视觉训练代码库、人体关键点、人脸/姿态/手势 |
| 移动与车载 | Apollo、Autoware Universe、MobileRun | 自动驾驶平台、ROS 2 自动驾驶栈、Android/iOS 移动自动化 |
| 应用与工作流 | MetaGPT、Prefect、Dagster、Metaflow、ZenML、Inngest、NocoDB、Appsmith、Baserow、Supabase | 多代理软件公司、数据/ML 编排、低代码内部工具、Postgres AI 应用底座 |
| 垂直应用 | Twenty（CRM）、Chatwoot（客服）、Cal.com（预约）、Medplum/OpenMRS（医疗）、FinRobot（金融） | 把 Agent 能力落到具体业务系统，而不是停留在通用聊天 |
| 知识库 | Logseq、Outline、Docmost、Linkwarden、Karakeep、Apache Answer | 双链笔记、团队 wiki、文档协作、书签/阅读归档、问答社区 |
| 学习资源 | LLM Cookbook、Happy-LLM、AI Cookbook、E2B Cookbook | 中文 LLM 课程、从零构建大模型、AI 系统示例、沙箱示例 |

## 架构观察

1. **服务层在“专用化”**：Triton/KServe/BentoML/Seldon 继续覆盖企业多框架部署；DS4、Magnitude、ExLlamaV2、stable-diffusion.cpp 则把“单机/消费级硬件上的专用推理”做深。两者不是替代关系，而是同一模型在不同部署边界上的两套工程。
2. **Agent 基础设施开始补“身份、权限、支付”**：SpiceDB/OpenFGA/Cerbos 解决“谁能对什么资源做什么”；Hydra/Logto 解决 Agent 作为 OAuth 客户端的身份；AP2/Stripe AI/AgentKit/Bindu 解决“Agent 如何持有钱包、发起支付、被审计”。这是从“能调用工具”走向“能代表用户行动”的分水岭。
3. **RAG 的竞争点回到数据工程**：Chunkr/SemChunk/Chonkie/text-splitter 说明“怎么切”仍直接影响召回；DataHub/OpenMetadata/dbt 说明企业 RAG 的难点在数据上下文和语义层，而不是再套一个向量库。
4. **评测与观测分化为两条产品线**：Ragas/HELM/Inspect AI 面向“离线可复现评测”，TruLens/Evidently 面向“在线实验追踪与监控”。前者回答“能不能上线”，后者回答“上线后有没有变坏”。
5. **沙箱从容器走向 microVM/WASM 双路线**：Firecracker/Microsandbox 提供强隔离，Wasmer/Wasmtime/WasmEdge/workerd 提供轻量、可嵌入、跨语言的执行边界；Agent 代码执行不再只有 Docker 一种答案。
6. **语音 Agent 的栈已经完整**：CosyVoice/CSM/Moshi 提供生成模型，ESPnet/NeMo Speech 提供训练与工具链，TEN/Ultravox/Vocode 提供实时编排；缺口从“模型”转向“低延迟全双工、打断、工具调用”。
7. **科学与机器人层仍是“模型 + 仿真 + 数据”三件套**：Boltz/Chai-1/RFdiffusion/MatterGen/MACE 是模型，Genesis/Webots/Gazebo 是仿真，WeatherNext/NeuralGCM 是把物理约束和 ML 混合。单看模型会低估落地成本。
8. **应用生态不是“再加一个聊天框”**：CRM、客服、预约、医疗、金融、知识库、低代码平台被补进来，说明 Agent 的下一阶段是嵌入既有业务系统，而不是另起一个通用入口。

## 门禁与可复现性

- 规格硬校验：**862/862** 条完全通过；新增 127 条规格逐条检查主码、附码、描述长度、吸收路径与 README 逐字证据。
- 主库重建：映射总表 **2073 行**可从 11-20 备份逐行重建，逐行完全一致 **True**。
- 三方一致性：主表 2074 / 映射 repo 键 2070；A–E 全 0；**104/104** 能力码有代表项目。
- 落位：NEW11 **802** 条、未落位 **0**、跨文档双收录 **0**。
- 幂等：25 份生成产物连续重建 **0 变化**。
- 研究库：新增 **111** 条档案；v527 · 2158/2158 档案 L4 · 关系 5214 · 证据 16869 · `verify --strict` 通过。

## 深度补强与展示层

- 深度补强：对 12 条最低分 L4 档案做定向 benchmarks 补深，`aipoch/open-science`、`ananddtyagi/cc-marketplace`、`facebookresearch/audiocraft` 三条补到可核对 benchmark，平均深度 94.7→94.8，benchmarks 缺口 1595→1592。
- 成果展示：新增 `AI全栈生态全景_2026-12-18.html`，用 20 个技术层、104 能力码热力、111 条新增筛选、四个架构判断、研究深度与报告入口重组展示；单文件、零外部资源，已做 1440px 首屏/整页/底部截图检查。
- benchmarks 专项报告更新：`归档/项目研究库/reports/benchmarks_gap_2026-12-18.md`（缺口 1592 / 候选 1058 / 仍缺 534）。

## 边界与未完成

- 本轮 4 条被标记为 `gray`/`nonai` 的项目未入库：CloakBrowser（绕过人机验证）、Payload（无 AI 能力的 CMS）、OpenMRS（无 AI 描述）、Firefly III（README 明示 No AI）。这不是遗漏，是保留边界。
- 19 条是库内仓库改名后的 canonical 名（MetaGPT、ComfyUI、CosyVoice、LivePortrait、LlamaFactory、Droidrun、TEN、NeMo Speech、WeatherNext、Presidio 等），按改名处理，不重复计数。
- `directus/directus`、`dagster-io/dagster` 因仓库过大、codeload 在截止时间内未读到 README，本轮未写规格；保留为下一轮候选。
- `benchmarks` 仍有 **1592** 个缺口；本地证据没有可核对的基准数据时不补造，这是库的硬约束。
- 本轮改动尚未提交或推送；桌面仍只有一个权威文件夹。
