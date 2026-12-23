# 能力方向 I. 安全与合规能力

> PII 脱敏/敏感信息过滤、LLM 漏洞扫描/红队(garak/PyRIT)、内容安全与注入防护(Llama Guard/NeMo Guardrails)。

> **收录 56 个项目** ｜ 归属本方向的能力编号：I1、I2、I3 ｜ 数据快照：**2026-12-14（主体）+ 2026-12-18（144 条扩容）+ 2026-12-19（5 条 AgentHarness 扩容）**（GitHub API 实测刷新）

> 本文档是本方向的**唯一权威清单**：每个项目逐项给出仓库地址、最近更新日期、项目详情、核心能力特点，以及开发环境与运行环境（版本要求 / 系统平台 / 依赖项 / 部署要求）。总导航只做索引，不重复项目明细。

**证据标记**：✅实测＝本次由 GitHub API / PyPI / npm / Go proxy / crates.io 实取；✅README＝实抓仓库 README 提取；📘文档＝本地源文档明示；🔶推断＝按主语言生态或项目形态给出的**参考下限**，非官方声明，落地前请以官方 README 为准。

## 📑 目录

> 本文按 **分组**组织；下方分组名可点击直达对应分组（条目数为该分组项目数）。

- [方向性结论](#sec-conclusion)
- [本方向能力点](#sec-caps)
- [⚖ 选型与落地风险](#sec-selection)
- **项目清单**
    - [隐私计算与数据保护（17 项）](#grp-privacy)
    - [攻击面扫描与红队（21 项）](#grp-redteam)
    - [AI 治理、合规与许可审计（8 项）](#grp-govern)
    - [运行时防护与内容安全（10 项）](#grp-guard)

<a id="sec-conclusion"></a>
## 方向性结论

> 以下结论是**跨项目的横向技术脉络**（早期体检沉淀的判断 + 2026-11-27 按当前分组口径补齐），**按当前分组口径落到本方向**，说明同一批项目之间的关系（此前只作为孤立条目存在）。

**MCP 服务接入前的必检项**

> **mcp-scan（现 snyk/agent-scan）**——**接任何 MCP 服务前必扫**，对应《能力索引》**能力编号 I2 LLM 漏洞扫描 / 红队**。它已由 `invariantlabs-ai/mcp-scan` 迁移至 `snyk/agent-scan`（见主文档改名表）。

**隐私保护的三层落点：脱敏 → 训练 → 溯源**

> 隐私这件事的落点分三层，**顺序不能反**：**① 文本级脱敏**（presidio / NeMo Anonymizer / phileas / privacy-filter，能力编号 I1）——出网前把 PII 换掉，成本最低、覆盖最广；**② 训练侧隐私**（opacus 做 DP-SGD、FATE / SecretFlow / TensorFlow Federated 做数据不出域）——解决的是「模型本身会不会记住隐私」；**③ 生成侧溯源**（MarkLLM / AgentMark 水印，I3）——解决的是「这段内容是不是它生成的」。**选型要点**：绝大多数场景第 ① 层就能解决大部分风险，先做它再考虑训练侧改造。

**红队与防护是同一枚硬币的两面**

> I2（扫描/红队）与 I3（运行时防护）**必须一起评估**：没有红队就不知道防护挡不挡得住（garak / PyRIT / promptmap / AI-Infra-Guard 是测量仪），没有防护红队结论也无意义（arcjet / defender / safe-rlhf 是防线）。**选型要点**：上线前的最小闭环 = ① 用 agent-scan / promptmap 扫 MCP 与自定义工具；② 用 garak 或 PyRIT 跑一轮红队；③ 用 arcjet 这类运行时组件兜底；④ 凭证与供应链另用 trufflehog / ggshield / model-transparency 单独查。


<a id="sec-caps"></a>
## 本方向能力点

能力编号统一来自《AI开源项目能力索引·可吸收能力地图》（104 项），定义与要点为该文档原文；「代表项目」按当前主表实时重建，改名项目链接指向新仓库。

### 能力点速查（I1–I3，共 3 项）
> 定义/要点/吸收来自《AI开源项目能力索引》；**代表项目列已按 2026-11-26 实测数据重建**（原《能力索引》里的星标为 11-20 快照、链接含旧仓库名）。
| 能力点 | 定义 / 要点 | 吸收建议 | 当前代表项目（11-26 实测） | 许可 |
|---|---|---|---|---|
| **I1** PII 脱敏 / 敏感信息过滤 | **要点**：2026 成熟模式=**"PII Shield 代理"**：Presidio 作为应用与 LLM API 之间的代理，出站脱敏、入站还原。 | 🅰 `pip install presidio-analyzer presidio-anonymizer`；🅳 代理模式直接照抄。 | [presidio](https://github.com/data-privacy-stack/presidio) 12.1k ⚠改名 · [PySyft](https://github.com/OpenMined/PySyft) 10.1k · [flower](https://github.com/flwrlabs/flower) 7.2k · [superagent](https://github.com/superagent-ai/superagent) 6.9k · [openmed](https://github.com/maziyarpanahi/openmed) 6.2k（共 22 项） | — |
| **I2** LLM 漏洞扫描 / 红队 | **要点**：扫描器（garak/PyRIT）→运行时护栏（Presidio/LLM Guard/Guardrails）→攻击工作台。 | 🅰 `pip install garak` 对自家模型/端点定期扫描；上线前 CI 集成 promptfoo。 | [strix](https://github.com/usestrix/strix) 80.2k · [shannon](https://github.com/KeygraphHQ/shannon) 53.1k · [iFixAi](https://github.com/ifixai-ai/iFixAi) 47.5k · [ARTEX](https://github.com/BaaRai/ARTEX) 39.4k · [pentagi](https://github.com/vxcontrol/pentagi) 36.1k（共 38 项） | — |
| **I3** 内容安全 / 注入防护模型 | —（源文档以「代表+吸收」为主，无独立定义段） | 🅱 vLLM 部署 Llama Guard 当输入/输出分类器，串在网关（Higress）里做双层防护。 | [guardrails-ai](https://github.com/guardrails-ai/guardrails) 7.6k · [NeMo-Guardrails](https://github.com/NVIDIA-NeMo/Guardrails) 7.6k ⚠改名 · [nono](https://github.com/nolabs-ai/nono) 5.3k · [PurpleLlama](https://github.com/meta-llama/PurpleLlama) 4.5k · [llm-guard](https://github.com/protectai/llm-guard) 3.2k（共 14 项） | — |

<a id="sec-selection"></a>
## ⚖ 选型与落地风险

> 本节由数据现算：分组与选型要点来自各分组说明，许可/算力/维护状态来自 GitHub API 实测值。**先按「推荐路径」定位到组，再按「风险」筛掉不能用的。**

### 一、按分组的推荐路径

| 分组 | 条目 | 先看这些 | 选型要点 |
|---|---|---|---|
| 隐私计算与数据保护 | 17 | presidio(12.1k) · PySyft(10.1k) | 先做**文本级脱敏**（presidio / phileas / privacy-filter）再谈训练侧隐私；训练侧用 Opacus（DP-SGD）或 FATE / SecretFlow（数据不出域）。 |
| 攻击面扫描与红队 | 21 | shannon(53.1k) · ARTEX(39.4k) | **接入任何 MCP 服务前必扫**（mcp-scan / agent-scan）；红队看 garak / PyRIT / AI-Infra-Guard；凭证与供应链看 trufflehog / ggshield / model-transparency。 |
| AI 治理、合规与许可审计 | 8 | strix(80.2k) · varlock(5.4k) | 先定「谁来审批、留不留痕」再选网关（SiftGate / openlit）；许可与来源在数据入库前就卡（CorpusCustody / FOSSology / SecObserve），别等上线再补。 |
| 运行时防护与内容安全 | 10 | PurpleLlama(4.5k) · safe-rlhf(1.6k) | **训练侧**做安全对齐（safe-rlhf）、**运行时**做注入防护（arcjet / defender / promptmap）、**事后**做水印溯源（MarkLLM / AgentMark）——三层分开评估，别指望一处解决。 |

### 二、本方向的落地风险速览

- **许可**｜宽松 MIT/BSD/Apache **46** 条 · 弱著佐权 GPL/LGPL/MPL **2** 条 · AGPL（联网需开源） **3** 条 · 附条件/自定义 **4** 条 · 未声明（默认不可商用） **1** 条
- **算力**｜需 GPU / 加速卡：**11** 条（无卡环境先筛掉）
- **归档**｜仓库已归档：**1** 条（仅作参考，勿做新选型）
- **停更**｜停更 >180 天：**6** 条（选型前确认维护状态）

### 三、按硬约束筛出的候选集（可直接抄）

> 约束 = **许可 × 活跃度 × 算力**，三条同时满足才算「省心」。候选按星标排序，详情仍以各分组正文为准。

| 约束 | 命中 | 直接看这些 |
|---|---|---|
| 宽松许可（MIT / BSD / ISC / Apache-2.0）· 近半年有提交 · **免加速卡** | 33 | strix(80.2k) · pentagi(36.1k) · PentestGPT(16.6k) · codex-security(14.7k) · hexstrike-ai(14.4k) · PySyft(10.1k) · AI-Infra-Guard(7.8k) · flower(7.2k) 等 33 条 |
| 宽松许可 · **需要 GPU / 加速卡** | 10 | SkillSpector(29.6k) · presidio(12.1k) · garak(10.2k) · openmed(6.2k) · tensorflow-federated(2.5k) · Opacus(2.0k) · safe-rlhf(1.6k) · neocloud-in-a-box(216) 等 10 条 |
| 许可需先确认（未声明 / 附条件 / GPL / AGPL 等） | 9 | shannon(53.1k) · ARTEX(39.4k) · trufflehog(29.8k) · PurpleLlama(4.5k) · promptmap(1.3k) · FOSSology(1.1k) · verifywise(380) · SecObserve(343) 等 9 条 |

> 本方向按 **4 个二级分组**组织（依《方向覆盖体检》建议新增）：**隐私计算与数据保护**（17） · **攻击面扫描与红队**（21） · **AI 治理、合规与许可审计**（8） · **运行时防护与内容安全**（10）

<a id="grp-privacy"></a>
## 隐私计算与数据保护（17 项）

> 「数据不交出去也能用」的一类：差分隐私训练、联邦学习与隐私保护数据分析。对应《能力索引》**能力编号 I1 PII 脱敏 / 敏感信息过滤**（广义的隐私保护侧）。**选型要点**：先做**文本级脱敏**（presidio / phileas / privacy-filter）再谈训练侧隐私；训练侧用 Opacus（DP-SGD）或 FATE / SecretFlow（数据不出域）。

### 1. presidio

- **仓库**：https://github.com/data-privacy-stack/presidio ｜ **许可**：MIT ｜ **星标**：⭐ 12.1k（较 11-20 +113）
- **最近更新**：2026-11-24（25 天前，活跃）
- **状态**：改名→data-privacy-stack/presidio（原 microsoft/presidio） ｜ 专项来源 RAG
- **能力点**：I1 ｜ **归属**：I · 安全与合规能力
- **项目详情**：PII 检测/脱敏/匿名化（NER + 模式 + 校验 + 自定义识别器）
- **核心能力特点**：文档出内网/调用外部模型前的最后一道闸，与摄取链路前置串接；能力拆解：I1 PII 脱敏｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.11–3.14（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Windows、CUDA/ROCm、容器化、Kubernetes（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`presidio-analyzer`、`presidio-anonymizer`（✅实测（PyPI requires_dist））
- **运行环境 · 部署要求**：Docker Compose 编排（含 grafana、grafana-data、loki、ollama、ollama-data）；README 佐证：:thought_balloon: Demo（https://huggingface.co/spaces/presidio/presidio_demo） ｜ Facilitate both fully automated and semi-automated PII de-identification flows on multiple platforms.；PyPI 官方包 presidio 2.2.366（pip/uv 安装）；README 佐证：:thought_balloon: Demo（https://huggingface.co/spaces/presidio/presidio_demo） ｜ Facilitate both fully automated and semi-automated PII de-identification flows on multiple platforms.（✅README + ✅实测（PyPI） + ✅实测（仓库 compose 文件））

### 2. PySyft

- **仓库**：https://github.com/OpenMined/PySyft ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 10.1k
- **最近更新**：2026-12-11（8 天前，活跃）
- **状态**：活跃
- **能力点**：I1 ｜ **归属**：I · 安全与合规能力
- **项目详情**：Perform data science on data that remains in someone else's server
- **核心能力特点**：能力拆解：I1 PII 脱敏 / 敏感信息过滤：隐私保护远程数据科学：数据不出数据方服务器，外部分析师提交 Python 分析任务、数据方审批后在其环境执行，mock 数据预览 + 权限系统 + 结果回传，可组合成点对点数据站点网络｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.11；依赖约束 syft>=0.10.0、syft-rds>=0.6.0、syft-bg>=0.3.12（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：`dynamic`、`authors`、`license`、`keywords`、`classifiers`、`google-api-python-client`、`gemma`、`fastapi`、`uvicorn`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 ${BASE_IMAGE}、ubuntu:24.04）；镜像含 CUDA 运行时；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：uv pip install "syft>=0.10.0" "syft-rds>=0.6.0" ｜ uv pip install "syft>=0.10.0" "syft-rds>=0.6.0" "syft-bg>=0.3.12"；README 佐证：uv pip install "syft>=0.10.0" "syft-rds>=0.6.0" ｜ uv pip install "syft>=0.10.0" "syft-rds>=0.6.0" "syft-bg>=0.3.12"（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 3. flower

- **仓库**：https://github.com/flwrlabs/flower ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 7.2k
- **最近更新**：2026-12-11（8 天前，活跃）
- **状态**：活跃
- **能力点**：I1 ｜ **归属**：I · 安全与合规能力
- **项目详情**：Flower: A Friendly Federated AI Framework
- **核心能力特点**：能力拆解：I1 PII 脱敏 / 敏感信息过滤：联邦学习框架 Flower：框架无关（PyTorch、TensorFlow、JAX、Transformers 皆可接入），Strategy 抽象自定义聚合策略，附 Android/iOS 端快速上手与 20+ 联邦学习论文基线复现集合｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.10–3.13（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Windows、Android、iOS（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 ubuntu:22.04）；README 佐证：Quickstart (Hugging Face)（https://flower.ai/docs/framework/tutorial-quickstart-huggingface.html） ｜ Several code examples show different usage scenarios of Flower (in combination with popular machine learning frameworks such as PyTorch or TensorFlow).；README 佐证：Quickstart (Hugging Face)（https://flower.ai/docs/framework/tutorial-quickstart-huggingface.html） ｜ Several code examples show different usage scenarios of Flower (in combination with popular machine learning frameworks such as PyTorch or TensorFlow).（✅README + ✅实测（仓库 Dockerfile））

### 4. openmed

- **仓库**：https://github.com/maziyarpanahi/openmed ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 6.2k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：C5 I1 ｜ **归属**：I · 安全与合规能力
- **项目详情**：Local-first healthcare AI: clinical NER and HIPAA PII de-identification on hardware you control. 2,200+ medical models, 35 model-backed PII languages, and Python, MLX, Android and browser runtimes. Apache-2.0 SDK.
- **核心能力特点**：能力拆解：I1 PII 脱敏 / 敏感信息过滤：临床文本处理工具：在自有硬件上做实体抽取与去标识，覆盖数十种语言的隐私字段，附多端运行时。 / C5 端侧推理｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.11–3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：macOS、Linux、Android、命令行工具、iOS、可私有化、CUDA/ROCm、浏览器/Web（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`androidx.activity:activity-compose:1.7.2`、`androidx.compose.foundation:foundation`、`androidx.compose.material3:material3`、`androidx.compose.ui:ui`、`androidx.compose.ui:ui-tooling-preview`、`androidx.core:core-ktx:1.10.1`、`org.jetbrains.kotlinx:kotlinx-coroutines-android:1.8.1`、`junit:junit:4.13.2`、`androidx.camera:camera-camera2:1.4.2`、`androidx.camera:camera-core:1.4.2`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 app、hf-cache、mcp、openmed-cache）；README 佐证：<a href="https://www.python.org/downloads/">Python 3.11+</a> · ｜ <a href="https://huggingface.co/OpenMed">Model catalog</a> ·；README 佐证：<a href="https://www.python.org/downloads/">Python 3.11+</a> · ｜ <a href="https://huggingface.co/OpenMed">Model catalog</a> ·（✅README + ✅实测（仓库 compose 文件））

### 5. FATE

- **仓库**：https://github.com/FederatedAI/FATE ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 6.1k
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：I1 ｜ **归属**：I · 安全与合规能力
- **项目详情**：An Industrial Grade Federated Learning Framework
- **核心能力特点**：能力拆解：I1 隐私计算：工业级联邦学习框架（数据不出域的联合建模）｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.8–3.10（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、macOS、容器化、Kubernetes（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker Compose 编排（含 clustermanager、download_dir、fate-network、fate_flow_logs、fateboard）；README 佐证：Supporting various federated learning scenarios, FATE now provides a host of federated learning algorithms, including logistic regression, tree-based algorithms, deep learning and transfer learning. ｜ Docker-Compose deployment（./deploy/docker-compose）: Using docker-compose to deploy FATE.；README 佐证：Supporting various federated learning scenarios, FATE now provides a host of federated learning algorithms, including logistic regression, tree-based algorithms, deep learning and transfer learning. ｜ Docker-Compose deployment（./deploy/docker-compose）: Using docker-compose to deploy FATE.（✅README + ✅实测（仓库 compose 文件））

### 6. differential-privacy

- **仓库**：https://github.com/google/differential-privacy ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 3.4k
- **最近更新**：2026-11-25（24 天前，活跃）
- **状态**：活跃
- **能力点**：I1 ｜ **归属**：I · 安全与合规能力
- **项目详情**：Google's differential privacy libraries.
- **核心能力特点**：能力拆解：I1 隐私计算：Google 差分隐私库（含 DP-SGD 与隐私统计工具）｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.10（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`github.com/golang/glog`、`github.com/google/differential-privacy/go/v4`、`gonum.org/v1/gonum`（✅实测（仓库 go.mod））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 postgres:12）；Go module v4.1.0+incompatible（go install）（✅实测（Go proxy） + ✅实测（仓库 Dockerfile））

### 7. llm-guard

- **仓库**：https://github.com/protectai/llm-guard ｜ **许可**：MIT ｜ **星标**：⭐ 3.2k（较 11-20 +4）
- **最近更新**：2026-07-08（164 天前）
- **状态**：已归档
- **能力点**：I1 I3 ｜ **归属**：I · 安全与合规能力
- **项目详情**：The Security Toolkit for LLM Interactions
- **核心能力特点**：能力拆解：I1/I3 输入输出防护｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.10,<3.13（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：`authors`、`keywords`、`license`、`classifiers`、`bc-detect-secrets`、`faker`、`fuzzysearch`、`json-repair`、`nltk`、`presidio-analyzer`、`bc-detect-secrets`、`faker`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 llm_guard_api）；镜像含 CUDA 运行时；README 佐证：This project and its associated models on Hugging Face（https://huggingface.co/protectai） are no longer under active development or maintained. ｜ pip install llm-guard；PyPI 官方包 llm-guard 0.3.16（pip/uv 安装）；README 佐证：This project and its associated models on Hugging Face（https://huggingface.co/protectai） are no longer under active development or maintained. ｜ pip install llm-guard（✅README + ✅实测（Dockerfile） + ✅实测（PyPI） + ✅实测（仓库 compose 文件））

### 8. SecretFlow

- **仓库**：https://github.com/secretflow/secretflow ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 2.7k
- **最近更新**：2026-04-24（239 天前，停更风险）
- **状态**：停更239天
- **能力点**：I1 ｜ **归属**：I · 安全与合规能力
- **项目详情**：A unified framework for privacy-preserving data analysis and machine learning
- **核心能力特点**：能力拆解：I1 隐私计算：隐私保护数据分析与机器学习统一框架｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.10（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：`aiobotocore`、`aiohttp`、`duckdb`、`grpcio`、`jax`、`jaxlib`、`kuscia`、`multiprocess`（✅实测（PyPI requires_dist））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 secretflow/ubuntu-base-ci:20250228）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；PyPI 官方包 secretflow 1.14.0b0（pip/uv 安装）（✅实测（Dockerfile） + ✅实测（PyPI） + ✅实测（仓库 Dockerfile））

### 9. tensorflow-federated

- **仓库**：https://github.com/google-parfait/tensorflow-federated ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 2.5k
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：I1 ｜ **归属**：I · 安全与合规能力
- **项目详情**：An open-source framework for machine learning and other computations on decentralized data.
- **核心能力特点**：能力拆解：I1 隐私计算：TensorFlow 联邦学习框架（官方实现）｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.12,<3.14（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、CUDA/ROCm（✅实测（CI 工作流） + ✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`license`、`authors`、`keywords`、`classifiers`、`dynamic`、`absl-py`、`attrs~`、`cachetools~`、`dm-tree`、`dp-accounting`、`absl-py`、`dm-tree`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：PyPI 官方包 tensorflow-federated 0.87.0（pip/uv 安装）（✅实测（PyPI））

### 10. Opacus

- **仓库**：https://github.com/meta-pytorch/opacus ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 2.0k
- **最近更新**：2026-09-24（86 天前）
- **状态**：活跃
- **能力点**：I1 ｜ **归属**：I · 安全与合规能力
- **项目详情**：Training PyTorch models with differential privacy
- **核心能力特点**：能力拆解：I1 隐私计算：PyTorch 差分隐私训练（可直接给训练器加 DP）｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.9–3.10（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、CUDA/ROCm（✅实测（CI 工作流） + ✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`numpy`、`torch`、`scipy`、`opt-einsum`、`numpy`、`opt-einsum`、`scipy`、`torch`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：pip install opacus ｜ OR, alternatively, via conda:；PyPI 官方包 opacus 1.6.0（pip/uv 安装）；README 佐证：pip install opacus ｜ OR, alternatively, via conda:（✅README + ✅实测（PyPI））

### 11. rizzo-pii

- **仓库**：https://github.com/Rizzo-AI-Academy/rizzo-pii ｜ **许可**：MIT ｜ **星标**：⭐ 1.3k
- **最近更新**：2026-11-16（33 天前）
- **状态**：活跃
- **能力点**：I1 ｜ **归属**：I · 安全与合规能力
- **项目详情**：Local-first privacy guard: anonymize your documents before sharing with LLMs.
- **核心能力特点**：能力拆解：I1 PII 脱敏：本地优先隐私守卫（文档分享前自动匿名化）｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.11–3.14（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Windows、macOS、容器化、纯 CPU 可跑（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`torch`、`transformers`、`accelerate`、`numpy`、`pandas`、`huggingface_hub`、`wandb`、`python-dotenv`、`flask`、`pymupdf`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 rizzo-pii、rizzo-pii-home）；镜像含 CUDA 运行时；README 佐证：<sub>🪟 **Windows installer** · 🍎 **macOS** (Apple Silicon) · 🐧 **Linux AppImage** — all available now</sub> ｜ model (≈0.3B parameters, mmBERT（https://huggingface.co/jhu-clsp/mmBERT-base） / ModernBERT；需配置 API Key/环境变量；README 佐证：<sub>🪟 **Windows installer** · 🍎 **macOS** (Apple Silicon) · 🐧 **Linux AppImage** — all available now</sub> ｜ model (≈0.3B parameters, mmBERT（https://huggingface.co/jhu-clsp/mmBERT-base） / ModernBERT（✅README + ✅实测（Dockerfile） + ✅实测（仓库 compose 文件） + 📘文档）

### 12. diffprivlib

- **仓库**：https://github.com/IBM/differential-privacy-library ｜ **许可**：MIT ｜ **星标**：⭐ 921
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：I1 ｜ **归属**：I · 安全与合规能力
- **项目详情**：Diffprivlib: The IBM Differential Privacy Library
- **核心能力特点**：能力拆解：I1 隐私计算：IBM 差分隐私库（成分分析、机制与预算核算）｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：>=3.8（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`numpy >= 2.0.0`、`scikit-learn >= 1.4.0`、`scipy >= 1.13.0`、`joblib >= 0.16.0`、`setuptools >= 49.0.0`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：pip install diffprivlib ｜ To install diffprivlib, do the following in the project folder (alternatively, you can run python3 -m pip install .):；README 佐证：pip install diffprivlib ｜ To install diffprivlib, do the following in the project folder (alternatively, you can run python3 -m pip install .):（✅README）

### 13. opendp

- **仓库**：https://github.com/opendp/opendp ｜ **许可**：MIT ｜ **星标**：⭐ 457
- **最近更新**：2026-12-17（2 天前，活跃）
- **状态**：活跃
- **能力点**：I1 ｜ **归属**：I · 安全与合规能力
- **项目详情**：The core library of differential privacy algorithms powering the OpenDP Project.
- **核心能力特点**：能力拆解：I1 PII 脱敏 / 敏感信息过滤：差分隐私算法库：以 Rust 实现并提供 Python 与 R 绑定，把统计计算组合成带隐私预算的模块化管线，可用于构建隐私保护的数据分析应用。｜吸收路径：🅰
- **开发环境**：cargo（Rust 工具链） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 14. privacy-filter

- **仓库**：https://github.com/packyme/privacy-filter ｜ **许可**：MIT ｜ **星标**：⭐ 342
- **最近更新**：2026-06-09（193 天前，停更风险）
- **状态**：停更193天
- **能力点**：I1 ｜ **归属**：I · 安全与合规能力
- **项目详情**：LLM privacy gateway in Go — millisecond-latency PII and secret redaction. Used in production by PackyCode.
- **核心能力特点**：能力拆解：I1 PII 脱敏：Go 写的 LLM 隐私网关（毫秒级 PII / 密钥拦截）｜吸收路径：🅱
- **开发环境**：go modules ｜ **版本要求**：Go ≥1.25.0（✅实测（仓库 go.mod））
- **运行环境 · 系统平台**：Linux、服务端、容器化（✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`github.com/BurntSushi/toml`、`google.golang.org/grpc`、`google.golang.org/protobuf`、`golang.org/x/net`、`golang.org/x/sys`、`golang.org/x/text`、`google.golang.org/genproto/googleapis/rpc`、`github.com/BurntSushi/toml`、`google.golang.org/grpc`、`google.golang.org/protobuf`、CUDA/ROCm 加速环境（✅实测（go.mod require） + ✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 infrastructure、privacy-filter）；README 佐证：Pure Go, no model, no GPU, no CGO — a single static binary, millisecond latency on text of any length. ｜ Secrets / credentials | API keys, tokens, private keys, passwords written in prose, unknown high-entropy strings | gitleaks ruleset (keyword pre-filter) + contextual regex + Shannon-entropy fallback |；Go module v0.0.0-20260609060647-64b8de3c2060（go install）；需配置 API Key/环境变量；README 佐证：Pure Go, no model, no GPU, no CGO — a single static binary, millisecond latency on text of any length. ｜ Secrets / credentials | API keys, tokens, private keys, passwords written in prose, unknown high-entropy strings | gitleaks ruleset (keyword pre-filter) + contextual regex + Shannon-entropy fallback |（✅README + ✅实测（Go proxy） + ✅实测（仓库 compose 文件） + 📘文档）

### 15. neocloud-in-a-box

- **仓库**：https://github.com/Lore-Hex/token-exchange-neocloud-in-a-box ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 216
- **最近更新**：2026-11-24（25 天前，活跃）
- **状态**：活跃
- **能力点**：I1 ｜ **归属**：I · 安全与合规能力
- **项目详情**：Neocloud in a Box: Open-source confidential GPU inference cloud in a box: Intel TDX + NVIDIA confidential-computing nodes for DeepSeek-V4.1-Flash and GLM-5.3, verifiable and listed on TrustedRouter
- **核心能力特点**：能力拆解：I1 隐私计算：机密 GPU 推理的开放式云内网方案｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python >=3.11,<3.15（✅实测（仓库 pyproject.toml requires-python））
- **运行环境 · 系统平台**：Linux、CUDA/ROCm（✅实测（CI 工作流） + ✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`trustedrouter-provider-check==0.1.8`、CUDA/ROCm 加速环境（✅实测（仓库 pyproject.toml） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：Open-source software for running GPU inference and selling it through ｜ Real DeepSeek inference works on eight B300 GPUs.** The ordinary-TLS serving；README 佐证：Open-source software for running GPU inference and selling it through ｜ Real DeepSeek inference works on eight B300 GPUs.** The ordinary-TLS serving（✅README）

### 16. NeMo Anonymizer

- **仓库**：https://github.com/NVIDIA-NeMo/Anonymizer ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 139
- **最近更新**：2026-11-25（24 天前，活跃）
- **状态**：活跃
- **能力点**：I1 ｜ **归属**：I · 安全与合规能力
- **项目详情**：🕵️ NeMo Anonymizer: Detect and protect PII through context-aware replacement and rewriting
- **核心能力特点**：能力拆解：I1 PII 脱敏：NVIDIA NeMo Anonymizer，上下文感知的 PII 检测与替换｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 hatchling ｜ **版本要求**：>=3.11（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：macOS、Linux、NVIDIA GPU、CUDA/ROCm（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`dynamic`、`certifi`、`data-designer`、`pydantic`、`pydantic-settings`、`cyclopts`、`pygments`、`cryptography`、`tiktoken`、`regex`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：pip install nemo-anonymizer ｜ export OPENROUTER_API_KEY="your-openrouter-api-key"；需配置 API Key/环境变量；README 佐证：pip install nemo-anonymizer ｜ export OPENROUTER_API_KEY="your-openrouter-api-key"（✅README + 📘文档）

### 17. phileas

- **仓库**：https://github.com/philterd/phileas ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 114
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：I1 ｜ **归属**：I · 安全与合规能力
- **项目详情**：The open source PII and PHI redaction and de-identification engine
- **核心能力特点**：能力拆解：I1 PII 脱敏：开源 PII / PHI 脱敏与去标识引擎｜吸收路径：🅱
- **开发环境**：pip / uv / conda（PyPI 包 `phileas`） ｜ **版本要求**：<3.14,>=3.10（✅实测（PyPI requires_python））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`black`、`dacite`、`graphviz`、`jinja2`、`jupyterlab`、`matplotlib`、`numpy`、`pandas`（✅实测（PyPI requires_dist））
- **运行环境 · 部署要求**：README 佐证：import ai.philterd.phileas.services.disambiguation.vector.InMemoryVectorService; ｜ new InMemoryVectorService(),；PyPI 官方包 phileas 0.5（pip/uv 安装）；README 佐证：import ai.philterd.phileas.services.disambiguation.vector.InMemoryVectorService; ｜ new InMemoryVectorService(),（✅README + ✅实测（PyPI））

<a id="grp-redteam"></a>
## 攻击面扫描与红队（21 项）

> 「主动找问题」的一类：LLM 应用安全扫描、Agent 工作流扫描、凭证与供应链泄露检测、红队平台。对应《能力索引》**能力编号 I2 LLM 漏洞扫描 / 红队**。**选型要点**：**接入任何 MCP 服务前必扫**（mcp-scan / agent-scan）；红队看 garak / PyRIT / AI-Infra-Guard；凭证与供应链看 trufflehog / ggshield / model-transparency。

### 1. shannon

- **仓库**：https://github.com/KeygraphHQ/shannon ｜ **许可**：AGPL-3.0 ｜ **星标**：⭐ 53.1k
- **最近更新**：2026-12-02（17 天前，活跃）
- **状态**：活跃
- **能力点**：A1 I2 ｜ **归属**：I · 安全与合规能力
- **项目详情**：Shannon is an AI pentester for web applications and APIs. It analyzes your source code, identifies attack vectors, and executes real exploits to prove vulnerabilities before they reach production.
- **核心能力特点**：能力拆解：I2 LLM 漏洞扫描 / 红队：自动化渗透测试代理：先读源码找攻击路径，再在测试环境真实利用以证明漏洞，可接进流水线。 / A1 工具调用循环｜吸收路径：🅰
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux、容器化（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker Compose 编排（含 default、temporal、temporal-data）；README 佐证：**Node.js 22+**: required for the recommended npx workflow. ｜ For source builds, authenticated scans, provider-specific setup, and platform notes, see Documentation（#documentation）.；需源码构建；README 佐证：**Node.js 22+**: required for the recommended npx workflow. ｜ For source builds, authenticated scans, provider-specific setup, and platform notes, see Documentation（#documentation）.（✅README + ✅实测（仓库 compose 文件） + 📘文档）

### 2. ARTEX

- **仓库**：https://github.com/BaaRai/ARTEX ｜ **许可**：AGPL-3.0 ｜ **星标**：⭐ 39.4k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：A4 I2 ｜ **归属**：I · 安全与合规能力
- **项目详情**：ARTEX: AI autonomous penetration testing system. Self-hosted, model-agnostic, evidence-backed findings. Community continuation of Autumn-27/ARTEX, AGPL-3.0.
- **核心能力特点**：能力拆解：I2 LLM 漏洞扫描 / 红队：自托管 LLM 自主渗透测试平台：规划器拆解目标、worker 调真实工具执行并回写，资产图与探索图双图审计，MITM 代理把发现绑定到请求/响应证据，含审批门、范围规则与 token 预算控制 / A4 权限与审批门控｜吸收路径：🅱
- **开发环境**：go modules ｜ **版本要求**：Go ≥1.26.11（✅实测（仓库 go.mod））
- **运行环境 · 系统平台**：Linux、容器化(Docker)、Windows、macOS、浏览器/Web、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`github.com/Autumn-27/norma`、`github.com/andybalholm/brotli`、`github.com/aws/aws-sdk-go-v2`、`github.com/aws/aws-sdk-go-v2/aws/protocol/eventstream`、`github.com/aws/aws-sdk-go-v2/config`、`github.com/aws/aws-sdk-go-v2/credentials`、`github.com/aws/aws-sdk-go-v2/feature/s3/transfermanager`、`github.com/aws/aws-sdk-go-v2/service/s3`、`github.com/golang-jwt/jwt/v5`、`github.com/google/uuid`、PostgreSQL（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 artex、artex-bench、artex-egress-proxy、artex-runner、artex-worker）；README 佐证：ARTEX is a self-hosted, LLM-driven penetration testing platform. It is not a chat wrapper around ｜ docker compose build artex artex-runner；需配置 API Key/环境变量；README 佐证：ARTEX is a self-hosted, LLM-driven penetration testing platform. It is not a chat wrapper around ｜ docker compose build artex artex-runner（✅README + ✅实测（仓库 compose 文件） + 📘文档）

### 3. pentagi

- **仓库**：https://github.com/vxcontrol/pentagi ｜ **许可**：MIT ｜ **星标**：⭐ 36.1k
- **最近更新**：2026-12-08（11 天前，活跃）
- **状态**：活跃
- **能力点**：A8 A10 I2 ｜ **归属**：I · 安全与合规能力
- **项目详情**：Fully autonomous AI Agents system capable of performing complex penetration testing tasks
- **核心能力特点**：能力拆解：I2 LLM 漏洞扫描 / 红队：自托管多代理自主渗透测试系统：自然语言描述目标，专业化代理团队在隔离 Docker 沙箱调度 nmap、Metasploit、sqlmap 等 20+ 工具，pgvector 沉淀成功路径供后续复用，可选 Neo4j 知识图谱 / A10 多代理编排 / A8 长期记忆｜吸收路径：🅱
- **开发环境**：go modules ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Linux、可自托管（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker Compose 编排（含 cadvisor、clickhouse、clickhouse-data、clickstore、grafana）；镜像含 CUDA 运行时（✅实测（Dockerfile） + ✅实测（仓库 compose 文件））

### 4. trufflehog

- **仓库**：https://github.com/trufflesecurity/trufflehog ｜ **许可**：AGPL-3.0 ｜ **星标**：⭐ 29.8k
- **最近更新**：2026-11-25（24 天前，活跃）
- **状态**：活跃
- **能力点**：I2 ｜ **归属**：I · 安全与合规能力
- **项目详情**：Find, verify, and analyze leaked credentials
- **核心能力特点**：能力拆解：I2 漏洞扫描：凭证泄露扫描与验证（仓库、镜像、日志里的明文密钥）｜吸收路径：🅱
- **开发环境**：go modules ｜ **版本要求**：Go ≥1.26.0（✅实测（仓库 go.mod））
- **运行环境 · 系统平台**：Linux、Windows、macOS、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`cloud.google.com/go/secretmanager`、`cloud.google.com/go/storage`、`github.com/BobuSumisu/aho-corasick`、`github.com/TheZeroSlave/zapsentry`、`github.com/adrg/strutil`、`github.com/alecthomas/kingpin/v2`、`github.com/avast/apkparser`、`github.com/aws/aws-sdk-go-v2`、`github.com/aws/aws-sdk-go-v2/config`、`github.com/aws/aws-sdk-go-v2/credentials`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 --platform=${BUILDPLATFORM}、alpine:3.24）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：TruffleHog can look for secrets in many places including Git, chats, wikis, logs, API testing platforms, object stores, filesystems and more. ｜ docker run --rm -it -v "$PWD:/pwd" trufflesecurity/trufflehog:latest github --org=trufflesecurity；Go module v0.0.0-20220127183845-e9ac138996e7（go install）；需配置 API Key/环境变量；README 佐证：TruffleHog can look for secrets in many places including Git, chats, wikis, logs, API testing platforms, object stores, filesystems and more. ｜ docker run --rm -it -v "$PWD:/pwd" trufflesecurity/trufflehog:latest github --org=trufflesecurity（✅README + ✅实测（Dockerfile） + ✅实测（Go proxy） + ✅实测（仓库 Dockerfile） + 📘文档）

### 5. SkillSpector

- **仓库**：https://github.com/NVIDIA/SkillSpector ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 29.6k
- **最近更新**：2026-12-11（8 天前，活跃）
- **状态**：活跃
- **能力点**：F12 I2 ｜ **归属**：I · 安全与合规能力
- **项目详情**：Security scanner for AI agent skills. Detect vulnerabilities, malicious patterns, security risks, prompt injection, data exfiltration, and supply-chain risks in Claude Code, Codex, and MCP skills before you install them.
- **核心能力特点**：能力拆解：I2 LLM 漏洞扫描 / 红队：Agent 技能安全扫描器：71 类漏洞模式（提示注入、数据外传、供应链、工具滥用、MCP 最小权限等）静态分析 + LLM 语义评估两段式，查 OSV.dev 实时 CVE，输出 SARIF 报告与风险评分 / F12 技能包/插件生态｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 poetry ｜ **版本要求**：>=3.12,<3.16（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、CUDA/ROCm、Windows、容器化（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`keywords`、`classifiers`、`typer`、`rich`、`pywhatwgurl`、`regex`、`tree-sitter`、`tree-sitter-bash`、`tree-sitter-javascript`、`tree-sitter-typescript`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 python:3.12-slim-bookworm@sha256:8a7e7cc04fd3e2bd787f7f24e22d5d119aa590d429b50c95dfe12b3abe52f48b）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：Use **Python 3.12 or 3.13** for installation with prebuilt YARA wheels on supported ｜ platforms. The examples below select 3.13 explicitly; see the；README 佐证：Use **Python 3.12 or 3.13** for installation with prebuilt YARA wheels on supported ｜ platforms. The examples below select 3.13 explicitly; see the（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 6. PentestGPT

- **仓库**：https://github.com/GreyDGL/PentestGPT ｜ **许可**：MIT ｜ **星标**：⭐ 16.6k（较 11-20 +102）
- **最近更新**：2026-07-14（158 天前）
- **状态**：活跃
- **能力点**：I2 ｜ **归属**：I · 安全与合规能力
- **项目详情**：Automated Penetration Testing Agentic Framework Powered by Large Language Models
- **核心能力特点**：能力拆解：I2 安全渗透引导｜吸收路径：🅳
- **开发环境**：pip / uv / conda（Python 包），构建后端 hatchling ｜ **版本要求**：>=3.12,<4.0（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`authors`、`license`、`keywords`、`classifiers`、`pydantic`、`pydantic-settings`、`python-dotenv`、`langfuse`、`prompt-toolkit`、`rich`、`beautifulsoup4`、`playwright`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 ccr-config、claude-config、codex-config、pentestgpt）；README 佐证：**Python 3.12+** ｜ Set an API key for any provider you want to use (in your environment or .env — see；PyPI 官方包 pentestgpt 0.8.0（pip/uv 安装）；需配置 API Key/环境变量；README 佐证：**Python 3.12+** ｜ Set an API key for any provider you want to use (in your environment or .env — see（✅README + ✅实测（PyPI） + ✅实测（仓库 compose 文件） + 📘文档）

### 7. codex-security

- **仓库**：https://github.com/openai/codex-security ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 14.7k
- **最近更新**：2026-12-13（6 天前，活跃）
- **状态**：活跃
- **能力点**：I2 ｜ **归属**：I · 安全与合规能力
- **项目详情**：OpenAI's Codex Security CLI and TypeScript SDK for finding, validating, and fixing security vulnerabilities. npm: https://www.npmjs.com/package/@openai/codex-security
- **核心能力特点**：能力拆解：I2 LLM 漏洞扫描 / 红队：OpenAI 代码安全扫描 CLI 与 TypeScript SDK：扫描仓库/路径/Git diff 找漏洞，校验候选发现、生成补丁并验证既有修复，导出 SARIF/JSON、接入 Linear/Jira，支持 CI 与容器自动化扫描｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：macOS、Linux、Windows、命令行工具、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`backports.zstd`、`jsonschema`、`packaging`、`pytest`、`pytest-xdist`、`PyYAML`、`rfc3339-validator`、`rfc3986-validator`、`ruff`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 backstage、build、codex-security、index、intake）；README 佐证：Requires Node.js 22.13.0+ within 22.x, or Node.js 24.x or 26.x, and Python 3.10+. ｜ Python 3.10 also requires tomli.；需配置 API Key/环境变量；README 佐证：Requires Node.js 22.13.0+ within 22.x, or Node.js 24.x or 26.x, and Python 3.10+. ｜ Python 3.10 also requires tomli.（✅README + ✅实测（仓库 compose 文件） + 📘文档）

### 8. hexstrike-ai

- **仓库**：https://github.com/0x4m4/hexstrike-ai ｜ **许可**：MIT ｜ **星标**：⭐ 14.4k
- **最近更新**：2026-08-03（138 天前）
- **状态**：活跃
- **能力点**：B1 I2 ｜ **归属**：I · 安全与合规能力
- **项目详情**：HexStrike AI MCP Agents is an advanced MCP server that lets AI agents (Claude, GPT, Copilot, etc.) autonomously run 150+ cybersecurity tools for automated pentesting, vulnerability discovery, bug bounty automation, and security research. Seamlessly bridge LLMs with real-world offensive security capabilities.
- **核心能力特点**：能力拆解：I2 LLM 漏洞扫描 / 红队：把 150+ 安全工具（nmap、sqlmap、nuclei 等）封装成 MCP 服务端供 Claude 等代理自主调用的攻击面自动化平台：决策引擎按目标选策略，12+ 自主代理执行评估并产出可视化漏洞报告 / B1 MCP 服务端开发｜吸收路径：🅲
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Linux、服务端、MCP 服务端（✅实测（GitHub topics））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 9. garak

- **仓库**：https://github.com/NVIDIA/garak ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 10.2k（较 11-20 +78）
- **最近更新**：2026-11-25（24 天前，活跃）
- **状态**：活跃
- **能力点**：I2 ｜ **归属**：I · 安全与合规能力
- **项目详情**：the LLM vulnerability scanner
- **核心能力特点**：能力拆解：I2 漏洞扫描｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：>=3.11；依赖约束 python>=3.11（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：macOS、Linux、Windows、CUDA/ROCm（✅实测（CI 工作流） + ✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`authors`、`license-files`、`classifiers`、`mikeshardmind-base2048`、`transformers`、`datasets`、`colorama`、`tqdm`、`cohere`、`anthropic`、`accelerate`、`anthropic`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：hugging face hub（https://huggingface.co/models） generative models ｜ openai api（https://platform.openai.com/docs/introduction） chat & continuation models；PyPI 官方包 garak 0.17.1（pip/uv 安装）；需配置 API Key/环境变量；README 佐证：hugging face hub（https://huggingface.co/models） generative models ｜ openai api（https://platform.openai.com/docs/introduction） chat & continuation models（✅README + ✅实测（PyPI） + 📘文档）

### 10. AI-Infra-Guard

- **仓库**：https://github.com/Tencent/AI-Infra-Guard ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 7.8k
- **最近更新**：2026-11-27（22 天前，活跃）
- **状态**：活跃
- **能力点**：I2 ｜ **归属**：I · 安全与合规能力
- **项目详情**：A full-stack AI Red Teaming platform securing AI ecosystems via Agent Scan, Skills Scan, MCP scan, AI Infra scan and LLM jailbreak evaluation.
- **核心能力特点**：能力拆解：I2 漏洞扫描：腾讯开源的 AI 全栈红队平台（模型与应用侧）｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python >=3.12（✅实测（仓库 pyproject.toml requires-python））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：`aiohttp>`、`deepeval>`、`ecoji>`、`grpcio>`、`httpx>`、`jieba>`、`loguru>`、`openai>`、`openpyxl>`、`pandas>`、`pyahocorasick>`、`pyarrow>`（✅实测（仓库 pyproject.toml） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 python:3.12-slim）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）（✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 11. superagent

- **仓库**：https://github.com/superagent-ai/superagent ｜ **许可**：MIT ｜ **星标**：⭐ 6.9k
- **最近更新**：2026-08-25（116 天前）
- **状态**：活跃
- **能力点**：I1 I2 ｜ **归属**：I · 安全与合规能力
- **项目详情**：Superagent protects your AI applications against prompt injections, data leaks, and harmful outputs. Embed safety directly into your app and prove compliance to your customers.
- **核心能力特点**：能力拆解：I2 LLM 漏洞扫描 / 红队：AI 应用安全 SDK：运行时拦截提示注入、恶意指令与危险工具调用，自动脱敏 PII 与密钥，扫描仓库投毒攻击，Guard 支持开放权重模型本地部署（50-100ms 延迟），TS/Python 双 SDK 与 MCP 端点 / I1 PII 脱敏 / 敏感信息过滤｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：<a href="https://huggingface.co/superagent-ai">HuggingFace</a> ｜ An open-source SDK for AI agent safety. Block prompt injections, redact PII and secrets, scan repositories for threats, and run red team scenarios against your agent.；需配置 API Key/环境变量；README 佐证：<a href="https://huggingface.co/superagent-ai">HuggingFace</a> ｜ An open-source SDK for AI agent safety. Block prompt injections, redact PII and secrets, scan repositories for threats, and run red team scenarios against your agent.（✅README + 📘文档）

### 12. PyRIT

- **仓库**：https://github.com/microsoft/PyRIT ｜ **许可**：MIT ｜ **星标**：⭐ 5.1k（较 11-20 +121）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：I2 ｜ **归属**：I · 安全与合规能力
- **项目详情**：Open-source AI red teaming toolkit from Microsoft. Test generative AI systems with automated scans, adaptive multi-turn attacks, and a web UI.
- **核心能力特点**：能力拆解：I2 红队框架｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.11, <3.16（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：`authors`、`license-files`、`keywords`、`classifiers`、`aiofiles`、`aiohttp`、`aioodbc`、`aiosqlite`、`alembic`、`appdirs`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 devcontainer、node-modules、pip-cache、precommit-cache、pylance-cache）；README 佐证：Google Gemini, Google Vertex AI, AWS Bedrock, Hugging Face, Ollama, Groq, OpenRouter,；README 佐证：Google Gemini, Google Vertex AI, AWS Bedrock, Hugging Face, Ollama, Groq, OpenRouter,（✅README + ✅实测（仓库 compose 文件））

### 13. mcp-scan

- **仓库**：https://github.com/snyk/agent-scan ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 3.3k（较 11-20 +21）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：改名→snyk/agent-scan（原 invariantlabs-ai/mcp-scan）
- **能力点**：I2 ｜ **归属**：I · 安全与合规能力
- **项目详情**：Security scanner for AI agents, MCP servers and agent skills.
- **核心能力特点**：能力拆解：I2 MCP 工具投毒扫描｜吸收路径：🅰
- **提示**：⚠️ 安全提示：接入任何 MCP 服务前必扫（对应 I2 能力点）
- **开发环境**：pip / uv / conda（Python 包），构建后端 hatchling ｜ **版本要求**：>=3.10（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、Windows、macOS（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`license`、`classifiers`、`rich`、`pyjson5`、`pydantic`、`lark`、`psutil`、`pyyaml`、`aiohttp`、`rapidfuzz`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：2. **Set the token as an environment variable** before running any scan: ｜ Supported platforms:** standalone binaries are tested on the following versions, which are the minimum supported:；README 佐证：2. **Set the token as an environment variable** before running any scan: ｜ Supported platforms:** standalone binaries are tested on the following versions, which are the minimum supported:（✅README）

### 14. agentic_security

- **仓库**：https://github.com/msoedov/agentic_security ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 2.1k
- **最近更新**：2026-11-27（22 天前，活跃）
- **状态**：活跃
- **能力点**：I2 ｜ **归属**：I · 安全与合规能力
- **项目详情**：Agentic LLM Vulnerability Scanner / AI red teaming kit 🧪
- **核心能力特点**：能力拆解：I2 漏洞扫描：Agentic LLM 漏洞扫描器与红队工具包｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.15（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`cache-to-disk`、`colorama`、`datasets`、`fastapi`、`fire`、`gTTS`、`httpx`、`jinja2`（✅实测（PyPI requires_dist））
- **运行环境 · 部署要求**：README 佐证：<a href="#try-it-in-two-minutes-no-api-key">Try it (no API key)</a> · ｜ Try it in two minutes (no API key)；PyPI 官方包 agentic_security 1.0.0（pip/uv 安装）；需配置 API Key/环境变量；README 佐证：<a href="#try-it-in-two-minutes-no-api-key">Try it (no API key)</a> · ｜ Try it in two minutes (no API key)（✅README + ✅实测（PyPI） + 📘文档）

### 15. ggshield

- **仓库**：https://github.com/GitGuardian/ggshield ｜ **许可**：MIT ｜ **星标**：⭐ 2.0k
- **最近更新**：2026-11-27（22 天前，活跃）
- **状态**：活跃
- **能力点**：I2 ｜ **归属**：I · 安全与合规能力
- **项目详情**：Detect and validate 500+ types of hardcoded secrets with advanced checks. Use it as a pre-commit hook, GitHub Action, or CLI for proactive secret detection and security.
- **核心能力特点**：能力拆解：I2 漏洞扫描：硬编码密钥检测与校验（500+ 类型）｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 hatchling ｜ **版本要求**：>=3.9（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：macOS、Linux、Windows（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`dynamic`、`keywords`、`authors`、`maintainers`、`classifiers`、`license`、`platformdirs~`、`charset-normalizer~`、`click`、`configupdater`、`click`、`configupdater`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 $TEST_DOCKER_IMAGE、ghcr.io/astral-sh/uv:0.13.9@sha256:d3b601f0c7b118bc1753febf7c41cc80981df678445e0254284eecf84db79a7d）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：macOS（#macos） ｜ Linux（#linux）；PyPI 官方包 ggshield 1.57.0（pip/uv 安装）；README 佐证：Windows（#windows） ｜ Windows (PowerShell):（✅README + ✅实测（Dockerfile） + ✅实测（PyPI） + ✅实测（仓库 Dockerfile））

### 16. Awesome AI Security Tools

- **仓库**：https://github.com/scadastrangelove/awesome-ai-security-tools ｜ **许可**：CC0-1.0 ｜ **星标**：⭐ 1.8k
- **最近更新**：2026-11-24（25 天前，活跃）
- **状态**：活跃
- **能力点**：I2 K4 ｜ **归属**：I · 安全与合规能力
- **项目详情**：A curated list of public-source, research, and commercial tools for AI security and AI-assisted cybersecurity — autotriage, agent security, AI/ML supply chain, pentest agents, AI SAST, LLM-driven fuzzing, threat intelligence, SOC/SIEM triage, reverse engineering, LLM red-teaming, and more.
- **核心能力特点**：能力拆解：I2 LLM 漏洞扫描 / 红队：AI 安全与 AI 辅助网络安全工具清单（扫描器 / 沙箱 / 运行时防护 / 红队 / 提示注入防护，附许可与风险提示） / K4 生态导航｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 17. Open ReverseLab

- **仓库**：https://github.com/LING71671/open-reverselab ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 1.4k
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：B1 I2 ｜ **归属**：I · 安全与合规能力
- **项目详情**：Open-source AI reverse-engineering workspace with a desktop app, red / blue / both analysis, parallel Goals, a security knowledge base, and MCP tools for Ghidra, Frida, x64dbg and Rizin.
- **核心能力特点**：能力拆解：I2 LLM 漏洞扫描 / 红队：AI 逆向工程工作台（PE/APK 分析 + CTF，红/蓝双模，内置安全知识库） / B1 MCP 服务端开发（100+ 可供 MCP 调用的工具，串联 Ghidra/Frida/x64dbg 工具链，带桌面端）｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Windows、Android、服务端、MCP 服务端（✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：1. Install Python 3.11 or newer and make the python command available on PATH. Windows also needs the Microsoft Edge WebView2 runtime. ｜ Android / APK | APK knowledge（https://github.com/LING71671/open-reverselab-knowledge/blob/main/shared/apk-reverse/README.md） | android_app_baseline, android_crypto_unpack_recipe |；README 佐证：1. Install Python 3.11 or newer and make the python command available on PATH. Windows also needs the Microsoft Edge WebView2 runtime. ｜ Android / APK | APK knowledge（https://github.com/LING71671/open-reverselab-knowledge/blob/main/shared/apk-reverse/README.md） | android_app_baseline, android_crypto_unpack_recipe |（✅README）

### 18. promptmap

- **仓库**：https://github.com/utkusen/promptmap ｜ **许可**：GPL-3.0 ｜ **星标**：⭐ 1.3k
- **最近更新**：2025-12-01（383 天前，停更风险）
- **状态**：停更383天
- **能力点**：I2 ｜ **归属**：I · 安全与合规能力
- **项目详情**：a security scanner for custom LLM applications
- **核心能力特点**：能力拆解：I2 漏洞扫描：面向自建 LLM 应用的安全扫描器｜吸收路径：🅰
- **开发环境**：pip / uv / conda（PyPI 包 `promptmap`） ｜ **版本要求**：>=3.10（✅实测（PyPI requires_python））
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：`openai`、`anthropic`、`ollama`、`google-genai`、`requests`、`tiktoken`、`PyYAML`、`click`、`jinja2`、`litellm`、`mini-swe-agent`、`networkx`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：pip install -r requirements.txt ｜ Set the appropriate API key for your chosen provider.；PyPI 官方包 promptmap 0.9.9（pip/uv 安装）；需配置 API Key/环境变量；README 佐证：pip install -r requirements.txt ｜ Set the appropriate API key for your chosen provider.（✅README + ✅实测（PyPI） + 📘文档）

### 19. agentic-radar

- **仓库**：https://github.com/splx-ai/agentic-radar ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 1.1k
- **最近更新**：2026-11-13（36 天前）
- **状态**：活跃
- **能力点**：I2 ｜ **归属**：I · 安全与合规能力
- **项目详情**：A security scanner for your LLM agentic workflows
- **核心能力特点**：能力拆解：I2 漏洞扫描：Agent 工作流安全扫描器｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.–3.11（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、命令行工具、服务端、MCP 服务端（✅实测（CI 矩阵） + ✅实测（GitHub topics））
- **运行环境 · 依赖项**：`dotenv`、`importlib-resources`、`jinja2`、`openai`、`pydantic`、`pyyaml`、`rich`、`typer-slim`（✅实测（PyPI requires_dist））
- **运行环境 · 部署要求**：README 佐证：pip install agentic-radar ｜ pip install "agentic-radar[crewai]"；PyPI 官方包 agentic-radar 0.14.2（pip/uv 安装）；README 佐证：pip install agentic-radar ｜ pip install "agentic-radar[crewai]"（✅README + ✅实测（PyPI））

### 20. awesome-MLSecOps

- **仓库**：https://github.com/riccardobiosas/awesome-MLSecOps ｜ **许可**：MIT ｜ **星标**：⭐ 494
- **最近更新**：2026-11-23（26 天前，活跃）
- **状态**：活跃
- **能力点**：I2 ｜ **归属**：I · 安全与合规能力
- **项目详情**：A curated list of MLSecOps tools and resources
- **核心能力特点**：能力拆解：I2 漏洞扫描：MLSecOps 工具与资源清单（ securing the ML 供应链）｜吸收路径：🅳读源码
- **开发环境**：Node.js + npm/pnpm（npm 包 awesome-mlsecops-site） ｜ **版本要求**：Node.js >=22.12.0（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`@astrojs/rss@^4.0.19`、`@astrojs/sitemap@^3.7.3`、`@fontsource-variable/ibm-plex-sans@^5.3.0`、`@fontsource-variable/newsreader@^5.3.0`、`astro@^7.1.1`、`astro-og-canvas@^0.13.0`、`schema-dts@^2.0.0`、`zod@^4.3.6`、`@astrojs/check`、`@types/node`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：⭐ If this catalog is useful, star the repository（https://github.com/RiccardoBiosas/awesome-MLSecOps） or read the contribution guidelines（CONTRIBUTING.md） to suggest a resource. ｜ Safetensors（https://github.com/huggingface/safetensors） | Tensor storage format designed to avoid executable deserialization; it does not establish model provenance or behavioral safety |；README 佐证：⭐ If this catalog is useful, star the repository（https://github.com/RiccardoBiosas/awesome-MLSecOps） or read the contribution guidelines（CONTRIBUTING.md） to suggest a resource. ｜ Safetensors（https://github.com/huggingface/safetensors） | Tensor storage format designed to avoid executable deserialization; it does not establish model provenance or behavioral safety |（✅README）

### 21. model-transparency

- **仓库**：https://github.com/sigstore/model-transparency ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 250
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：I2 ｜ **归属**：I · 安全与合规能力
- **项目详情**：Supply chain security for ML
- **核心能力特点**：能力拆解：I2 漏洞扫描：机器学习模型供应链安全（签名与来源校验）｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包），构建后端 hatchling ｜ **版本要求**：>=3.11（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、容器化（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`dynamic`、`license-files`、`authors`、`classifiers`、`keywords`、`asn1crypto`、`blake3`、`certifi`、`click`、`cryptography`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：PKCS #11 enabled devices *(install with pip install model-signing[pkcs11] to enable this functionality)*. ｜ For automated signing using a workload identity, the following platforms；README 佐证：PKCS #11 enabled devices *(install with pip install model-signing[pkcs11] to enable this functionality)*. ｜ For automated signing using a workload identity, the following platforms（✅README）

<a id="grp-govern"></a>
## AI 治理、合规与许可审计（8 项）

> 「能不能上生产、能不能合规交付」的一类：企业 AI 治理网关与审批留痕、OSCAL 合规即代码、**开源许可证与训练数据来源（SBOM / provenance）审计**。对应《能力索引》**能力编号 I2（扫描/审计侧）与 A4（权限与审批门控）**。**选型要点**：先定「谁来审批、留不留痕」再选网关（SiftGate / openlit）；许可与来源在数据入库前就卡（CorpusCustody / FOSSology / SecObserve），别等上线再补。

### 1. strix

- **仓库**：https://github.com/usestrix/strix ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 80.2k
- **最近更新**：2026-12-13（6 天前，活跃）
- **状态**：活跃
- **能力点**：A10 I2 ｜ **归属**：I · 安全与合规能力
- **项目详情**：Open-source AI penetration testing tool to find and fix your app’s vulnerabilities.
- **核心能力特点**：能力拆解：I2 LLM 漏洞扫描 / 红队：开源 AI 渗透测试工具：自主 Agent 在 Docker 沙箱内动态运行目标代码，完成侦察、利用与验证，并以可复现的 PoC 佐证漏洞而非只报疑似；支持多 Agent 协作、自动生成修复补丁与合规报告，可接入 CI/CD，也可作为技能装进编码 Agent。 / A10 多代理编排｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 hatchling ｜ **版本要求**：>=3.12（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`authors`、`keywords`、`classifiers`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 kalilinux/kali-rolling:latest）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：An LLM API key from any supported provider（https://docs.strix.ai/llm-providers/overview） (OpenAI, Anthropic, Google, etc.) ｜ export LLM_API_KEY="your-api-key"；需配置 API Key/环境变量；README 佐证：An LLM API key from any supported provider（https://docs.strix.ai/llm-providers/overview） (OpenAI, Anthropic, Google, etc.) ｜ export LLM_API_KEY="your-api-key"（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile） + 📘文档）

### 2. varlock

- **仓库**：https://github.com/dmno-dev/varlock ｜ **许可**：MIT ｜ **星标**：⭐ 5.4k
- **最近更新**：2026-12-10（9 天前，活跃）
- **状态**：活跃
- **能力点**：A4 I1 ｜ **归属**：I · 安全与合规能力
- **项目详情**：AI-safe .env files: Schemas for agents, Secrets for humans.
- **核心能力特点**：能力拆解：I1 PII 脱敏 / 敏感信息过滤：环境变量治理工具：用带类型声明的模式文件做单一事实源，让代理只读结构、人类持有密值，并提供泄漏扫描与日志脱敏。 / A4 权限与审批门控｜吸收路径：🅰
- **开发环境**：Node.js + npm/pnpm（npm 包 root） ｜ **版本要求**：Node.js >=22（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：Linux、macOS、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`@arethetypeswrong/core`、`@cloudflare/vite-plugin`、`@eslint/js`、`@socketsecurity/bun-security-scanner`、`@stylistic/eslint-plugin`、`@types/node`、`@typescript-eslint/eslint-plugin`、`@typescript-eslint/parser`、`@varlock/bumpy`、`@varlock/tsconfig`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 alpine:3.19）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：sensitive api key, with extra validation ｜ OPENAI_API_KEY=；需配置 API Key/环境变量；README 佐证：sensitive api key, with extra validation ｜ OPENAI_API_KEY=（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile） + 📘文档）

### 3. FOSSology

- **仓库**：https://github.com/fossology/fossology ｜ **许可**：GPL-2.0 ｜ **星标**：⭐ 1.1k
- **最近更新**：2026-11-27（22 天前，活跃）
- **状态**：活跃
- **能力点**：I2 ｜ **归属**：I · 安全与合规能力
- **项目详情**：FOSSology is an open source license compliance software system and toolkit. As a toolkit you can run license, copyright and export control scans from the command line. As a system, a database and we
- **核心能力特点**：能力拆解：I2 漏洞扫描/红队：开源许可证合规扫描的事实标准｜吸收路径：🅱
- **开发环境**：浏览器 + 静态托管 ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：`osadl-matrix`、`psycopg2`、`PyYAML`、`spdx-tools`、`requests`、`packageurl-python`、`semantic-version`、`rdflib`、`pyshacl`、`debsbom`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 database、db、repository、scheduler、web）（✅实测（仓库 compose 文件））

### 4. cra-agent

- **仓库**：https://github.com/kulkarnirohit123/cra-agent ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 394
- **最近更新**：2026-08-15（126 天前）
- **状态**：活跃
- **能力点**：I2 ｜ **归属**：I · 安全与合规能力
- **项目详情**：Autonomous agentic AI for CRA (Cyber Resilience Act) compliance: scans repos, triages findings, opens Jira tickets, and auto-fixes vulnerabilities via PR.
- **核心能力特点**：能力拆解：I2 漏洞扫描/红队：自主 Agent 执行网络韧性法案（CRA）合规｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包），构建后端 hatchling ｜ **版本要求**：>=3.11（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`license`、`authors`、`langgraph`、`langchain`、`langchain-openai`、`langchain-anthropic`、`fastapi`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 agent、cra-network、dashboard、data、ngrok）；README 佐证：├── .env.example                # Environment variable template ｜ └── docker-compose.yml          # Local dev services；README 佐证：├── .env.example                # Environment variable template ｜ └── docker-compose.yml          # Local dev services（✅README + ✅实测（仓库 compose 文件））

### 5. verifywise

- **仓库**：https://github.com/verifywise-ai/verifywise ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 380
- **最近更新**：2026-11-28（21 天前，活跃）
- **状态**：活跃
- **能力点**：I2 ｜ **归属**：I · 安全与合规能力
- **项目详情**：Complete AI governance and LLM Evals platform with support for EU AI Act, ISO 42001, NIST AI RMF and 20+ more AI frameworks and regulations. Join our Discord channel: https://discord.com/invite/d3k3E4
- **核心能力特点**：能力拆解：I2 漏洞扫描/红队：AI 治理与 LLM 评测一体平台（合规留痕）｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.11–3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：`fastapi`、`uvicorn`、`python-dotenv`、`pydantic`、`pydantic-settings`、`redis`、`cryptography`、`boto3`、`sqlalchemy`、`asyncpg`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 node:26-alpine、python:3.12-slim）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）（✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 6. SecObserve

- **仓库**：https://github.com/SecObserve/SecObserve ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 343
- **最近更新**：2026-11-28（21 天前，活跃）
- **状态**：活跃
- **能力点**：I2 ｜ **归属**：I · 安全与合规能力
- **项目详情**：SecObserve is an open source vulnerability and license management system for software development teams and cloud environments. It supports a variety of open source vulnerability scanners and integrat
- **核心能力特点**：能力拆解：I2 漏洞扫描/红队：漏洞与许可证管理的开源平台（SBOM 视角）｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python >=3.12,<3.15（✅实测（仓库 pyproject.toml requires-python））
- **运行环境 · 系统平台**：Linux、容器化（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`gunicorn`、`django`、`django-environ`、`django-filter`、`django-picklefield`、`django-encrypted-model-fields`、`argon2-cffi`、`whitenoise`、`django-dirtyfields`、`djangorestframework`、`django-cors-headers`、`drf-spectacular`（✅实测（仓库 pyproject.toml））
- **运行环境 · 部署要求**：README 佐证：This starts SecObserve in development and testing mode with Docker Compose.；README 佐证：This starts SecObserve in development and testing mode with Docker Compose.（✅README）

### 7. compliance-trestle

- **仓库**：https://github.com/oscal-compass/compliance-trestle ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 293
- **最近更新**：2026-11-27（22 天前，活跃）
- **状态**：活跃
- **能力点**：I2 ｜ **归属**：I · 安全与合规能力
- **项目详情**：An opinionated tooling platform for managing compliance as code, using continuous integration and NIST's OSCAL standard.
- **核心能力特点**：能力拆解：I2 漏洞扫描/红队：合规即代码（OSCAL）的治理工具链｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包），构建后端 hatchling ｜ **版本要求**：>=3.11（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`dynamic`、`license-files`、`keywords`、`authors`、`classifiers`、`attrs`、`ilcli`、`cryptography`、`paramiko`、`ruamel.yaml`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：Trestle implicitly provides a core opinionated workflow driven by its pipeline to allow standardized interlocks with other compliance tooling platforms. ｜ To install run: pip install compliance-trestle\；README 佐证：Trestle implicitly provides a core opinionated workflow driven by its pipeline to allow standardized interlocks with other compliance tooling platforms. ｜ To install run: pip install compliance-trestle\（✅README）

### 8. CorpusCustody

- **仓库**：https://github.com/rishin-sharma/CorpusCustody ｜ **许可**：MIT ｜ **星标**：⭐ 29
- **最近更新**：2026-09-04（106 天前）
- **状态**：活跃
- **能力点**：I2 ｜ **归属**：I · 安全与合规能力
- **项目详情**：Training-data license and provenance gate: resolve SPDX obligations, check compatibility against a declared purpose, and gate corpus ingestion.
- **核心能力特点**：能力拆解：I2 漏洞扫描/红队：训练数据的许可与来源（provenance）门禁｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.11（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Windows（📘文档）
- **运行环境 · 依赖项**：`license`、`authors`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：Python 3.11, standard library only. No third-party dependencies and no network ｜ pip install -e .；README 佐证：Python 3.11, standard library only. No third-party dependencies and no network ｜ pip install -e .（✅README）

<a id="grp-guard"></a>
## 运行时防护与内容安全（10 项）

> 「上线后拦住它」的一类：对齐与安全约束训练、内容审核、提示注入防护、生成内容水印与溯源。对应《能力索引》**能力编号 I3 内容安全 / 注入防护模型**。**选型要点**：**训练侧**做安全对齐（safe-rlhf）、**运行时**做注入防护（arcjet / defender / promptmap）、**事后**做水印溯源（MarkLLM / AgentMark）——三层分开评估，别指望一处解决。

### 1. PurpleLlama

- **仓库**：https://github.com/meta-llama/PurpleLlama ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 4.5k
- **最近更新**：2026-12-08（11 天前，活跃）
- **状态**：活跃
- **能力点**：I2 I3 ｜ **归属**：I · 安全与合规能力
- **项目详情**：Set of tools to assess and improve LLM security.
- **核心能力特点**：能力拆解：I3 内容安全 / 注入防护模型：生成式 AI 安全工具集：把红队攻击与蓝队防御放在同一伞下，提供 Llama Guard 输入输出审核、Prompt Guard 注入防护、Code Shield 不安全代码过滤与 CyberSecEval 评测。 / I2 LLM 漏洞扫描 / 红队｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 2. safe-rlhf

- **仓库**：https://github.com/PKU-Alignment/safe-rlhf ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 1.6k
- **最近更新**：2025-11-24（390 天前，停更风险）
- **状态**：停更390天
- **能力点**：I3 ｜ **归属**：I · 安全与合规能力
- **项目详情**：Safe RLHF: Constrained Value Alignment via Safe Reinforcement Learning from Human Feedback
- **核心能力特点**：能力拆解：I3 内容安全/注入防护：Safe RLHF（价值对齐 + 安全约束的强化学习训练）｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>= 3.8（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、容器化、CUDA/ROCm（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`authors`、`license`、`keywords`、`classifiers`、`dynamic`、`torch`、`transformers`、`datasets`、`tokenizers`、`accelerate`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 nvidia/cuda:"${cuda_docker_tag}"）；镜像含 CUDA 运行时；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：The dataset is available on Hugging Face: PKU-Alignment/PKU-SafeRLHF（https://huggingface.co/datasets/PKU-Alignment/PKU-SafeRLHF）. ｜ You can find it on Hugging Face: PKU-Alignment/PKU-SafeRLHF-10K（https://huggingface.co/datasets/PKU-Alignment/PKU-SafeRLHF-10K）.；需配置 API Key/环境变量；README 佐证：The dataset is available on Hugging Face: PKU-Alignment/PKU-SafeRLHF（https://huggingface.co/datasets/PKU-Alignment/PKU-SafeRLHF）. ｜ You can find it on Hugging Face: PKU-Alignment/PKU-SafeRLHF-10K（https://huggingface.co/datasets/PKU-Alignment/PKU-SafeRLHF-10K）.（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile） + 📘文档）

### 3. MarkLLM

- **仓库**：https://github.com/THU-BPM/MarkLLM ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 1.1k
- **最近更新**：2026-11-23（26 天前，活跃）
- **状态**：活跃
- **能力点**：I3 ｜ **归属**：I · 安全与合规能力
- **项目详情**：[EMNLP 2024 Demo] MarkLLM: An Open-Source Toolkit for LLM Watermarking
- **核心能力特点**：能力拆解：I3 内容安全/注入防护：清华出品 LLM 水印工具箱（生成溯源与检测）｜吸收路径：🅱
- **开发环境**：pip / uv / conda（PyPI 包 `markllm`） ｜ **版本要求**：>=3.9（✅实测（PyPI requires_python））
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：`transformers`、`datasets`、`nltk`、`jieba`、`accelerate`、`SentencePiece`、`openai`、`matplotlib`、`Cython`、`Pillow`、`Pillow`、`openai`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：🎉 **(2024.08.01)** Released as a python package（https://pypi.org/project/markllm/）! Try pip install markllm. We provide a user example at the end of this file. ｜ TextSeal2 | Arxiv Preprint 2026 | [\[2610.40613\] TextSeal2: Distortion-Free LLM Watermarking with Copula Mixing and Memoryless Races |；PyPI 官方包 markllm 0.1.5（pip/uv 安装）；README 佐证：🎉 **(2024.08.01)** Released as a python package（https://pypi.org/project/markllm/）! Try pip install markllm. We provide a user example at the end of this file. ｜ TextSeal2 | Arxiv Preprint 2026 | [\[2610.40613\] TextSeal2: Distortion-Free LLM Watermarking with Copula Mixing and Memoryless Races |（✅README + ✅实测（PyPI））

### 4. arcjet-js

- **仓库**：https://github.com/arcjet/arcjet-js ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 703
- **最近更新**：2026-11-27（22 天前，活跃）
- **状态**：活跃
- **能力点**：I3 ｜ **归属**：I · 安全与合规能力
- **项目详情**：Runtime security for AI apps and agents: prompt injection detection, tool-call authorization, sensitive-data redaction, bot protection, and rate limiting. Drop it into your JS/TS code.
- **核心能力特点**：能力拆解：I3 内容安全/注入防护：AI 应用与 Agent 的运行时安全（提示注入检测）｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：Node.js >=22.21.0 <23 || >=24.5.0（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：When a platform-provided client IP is unavailable, Arcjet may use forwarding ｜ Next.js      | @arcjet/next                  | npm i @arcjet/next         |；README 佐证：When a platform-provided client IP is unavailable, Arcjet may use forwarding ｜ Next.js      | @arcjet/next                  | npm i @arcjet/next         |（✅README）

### 5. Awesome-LLM-Watermark

- **仓库**：https://github.com/hzy312/Awesome-LLM-Watermark ｜ **许可**：未检出 ｜ **星标**：⭐ 377
- **最近更新**：2024-12-12（737 天前，停更风险）
- **状态**：停更737天
- **能力点**：I3 ｜ **归属**：I · 安全与合规能力
- **项目详情**：UP-TO-DATE LLM Watermark paper. 🔥🔥🔥
- **核心能力特点**：能力拆解：I3 内容安全/注入防护：LLM 水印论文与实现清单｜吸收路径：🅳读源码
- **开发环境**：（仓库无语言元数据，以官方仓库声明为准） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 6. guardrail

- **仓库**：https://github.com/ruvnet/guardrail ｜ **许可**：MIT ｜ **星标**：⭐ 158
- **最近更新**：2026-09-10（100 天前）
- **状态**：活跃
- **能力点**：I3 ｜ **归属**：I · 安全与合规能力
- **项目详情**：GuardRail: Advanced tool for data analysis and AI content generation using OpenAI GPT models. Features sentiment analysis, content classification, trend analysis, and tailored GPT model usage. Ideal f
- **核心能力特点**：能力拆解：I3 内容安全/注入防护：内容生成与数据校验护栏工具｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`annotated-doc`、`annotated-types`、`anyio`、`boolean.py`、`CacheControl`、`certifi`、`charset-normalizer`、`click`、`cyclonedx-python-lib`、`defusedxml`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：Requires Node 24 and Python 3.12 for Guardrail. ｜ .venv/bin/pip install -r requirements.txt；PyPI 官方包 guardrail 0.1.1（pip/uv 安装）；README 佐证：Requires Node 24 and Python 3.12 for Guardrail. ｜ .venv/bin/pip install -r requirements.txt（✅README + ✅实测（PyPI））

### 7. defender

- **仓库**：https://github.com/StackOneHQ/defender ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 139
- **最近更新**：2026-11-18（31 天前）
- **状态**：活跃
- **能力点**：I3 ｜ **归属**：I · 安全与合规能力
- **项目详情**：Open source prompt injection protection for Agents calling tools (via MCP, CLI or direct function calling). Detect and defend against prompt injection attacks. 22MB, CPU-only, < 10ms latency.
- **核心能力特点**：能力拆解：I3 内容安全/注入防护：面向 Agent 调用的提示注入防护｜吸收路径：🅱
- **开发环境**：Node.js + npm/pnpm（npm 包 @stackone/defender） ｜ **版本要求**：Node.js >=22（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：Linux、浏览器/Web（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`nanoid@6.0.2`、`@biomejs/biome`、`@huggingface/transformers`、`fasttext.wasm`、`onnxruntime-node`、`rimraf`、`tsdown`、`typescript`、`vitest`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：Requires Node.js 22 or later. Install Defender with the dependencies for its local classifier: ｜ npm install @stackone/defender onnxruntime-node@1.21.0 @huggingface/transformers@3.8.1；需配置 API Key/环境变量；README 佐证：Requires Node.js 22 or later. Install Defender with the dependencies for its local classifier: ｜ npm install @stackone/defender onnxruntime-node@1.21.0 @huggingface/transformers@3.8.1（✅README + 📘文档）

### 8. AgentMark

- **仓库**：https://github.com/Tooooa/AgentMark ｜ **许可**：MIT ｜ **星标**：⭐ 102
- **最近更新**：2026-04-08（255 天前，停更风险）
- **状态**：停更255天
- **能力点**：I3 ｜ **归属**：I · 安全与合规能力
- **项目详情**：【ACL 2026 Main】AgentMark: Utility-Preserving Behavioral Watermarking for Agents
- **核心能力特点**：能力拆解：I3 内容安全/注入防护：Agent 行为水印（保效用溯源）｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（PyPI 包 `agentmark`） ｜ **版本要求**：>=3.11（✅实测（PyPI requires_python））
- **运行环境 · 系统平台**：Linux、容器化（✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`cryptography`（✅实测（PyPI requires_dist））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 python:3.9-slim）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：├── docker-compose.yml              # Docker Compose (开发) ｜ ├── docker-compose.prod.yml         # Docker Compose (生产/一键部署)；PyPI 官方包 agentmark 0.1.0（pip/uv 安装）；需配置 API Key/环境变量；README 佐证：├── docker-compose.yml              # Docker Compose (开发) ｜ ├── docker-compose.prod.yml         # Docker Compose (生产/一键部署)（✅README + ✅实测（Dockerfile） + ✅实测（PyPI） + ✅实测（仓库 Dockerfile） + 📘文档）

### 9. three_bricks

- **仓库**：https://github.com/facebookresearch/three_bricks ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 53
- **最近更新**：2026-09-02（108 天前）
- **状态**：活跃
- **能力点**：I3 ｜ **归属**：I · 安全与合规能力
- **项目详情**：Official Implementation of the paper "Three Bricks to Consolidate Watermarks for LLMs"
- **核心能力特点**：能力拆解：I3 内容安全/注入防护：Meta 的 LLM 版权保护方案（模型所有权证明）｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python ≥3.9（参考下限）；依赖约束 pytorch-cuda=11.7（✅README（依赖版本约束））
- **运行环境 · 系统平台**：CUDA/ROCm（📘文档）
- **运行环境 · 依赖项**：`scipy`、`pandas`、`peft`、`transformers`、`sentence-transformers`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：To install the main dependencies, we recommand using conda, and install the remaining dependencies with pip: ｜ conda install pytorch pytorch-cuda=11.7 -c pytorch -c nvidia；README 佐证：To install the main dependencies, we recommand using conda, and install the remaining dependencies with pip: ｜ conda install pytorch pytorch-cuda=11.7 -c pytorch -c nvidia（✅README）

### 10. awesome-mllm-guardrails

- **仓库**：https://github.com/ant-research/awesome-mllm-guardrails ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 42
- **最近更新**：2026-11-23（26 天前，活跃）
- **状态**：活跃
- **能力点**：I3 ｜ **归属**：I · 安全与合规能力
- **项目详情**：A curated list of LLM/MLLM guardrails, safety benchmarks, guard models, jailbreak attacks, moderation datasets, and evaluation tools.
- **核心能力特点**：能力拆解：I3 内容安全/注入防护：多模态大模型护栏与安全基准清单｜吸收路径：🅳读源码
- **开发环境**：（仓库无语言元数据，以官方仓库声明为准） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：CUDA/ROCm（📘文档）
- **运行环境 · 依赖项**：CUDA/ROCm 加速环境（📘文档）
- **运行环境 · 部署要求**：README 佐证：Evaluation Platforms（#evaluation-platforms） ｜ **Llama Guard 4** | - | Meta 2025 | [M] | Multimodal safety model for image and text moderation | HF（https://huggingface.co/meta-llama/Llama-Guard-4-12B） |；README 佐证：Evaluation Platforms（#evaluation-platforms） ｜ **Llama Guard 4** | - | Meta 2025 | [M] | Multimodal safety model for image and text moderation | HF（https://huggingface.co/meta-llama/Llama-Guard-4-12B） |（✅README）
