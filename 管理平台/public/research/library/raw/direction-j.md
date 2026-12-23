# 能力方向 J. 数据与训练基建

> 合成/蒸馏数据、预训练数据管线、深度学习框架与算子、模型竞技场与智能路由。

> **收录 96 个项目** ｜ 归属本方向的能力编号：J1、J2、J3、J4 ｜ 数据快照：**2026-12-14（主体）+ 2026-12-18（144 条扩容）+ 2026-12-19（5 条 AgentHarness 扩容）**（GitHub API 实测刷新）

> 本文档是本方向的**唯一权威清单**：每个项目逐项给出仓库地址、最近更新日期、项目详情、核心能力特点，以及开发环境与运行环境（版本要求 / 系统平台 / 依赖项 / 部署要求）。总导航只做索引，不重复项目明细。

**证据标记**：✅实测＝本次由 GitHub API / PyPI / npm / Go proxy / crates.io 实取；✅README＝实抓仓库 README 提取；📘文档＝本地源文档明示；🔶推断＝按主语言生态或项目形态给出的**参考下限**，非官方声明，落地前请以官方 README 为准。

## 📑 目录

> 本文按 **分组**组织；下方分组名可点击直达对应分组（条目数为该分组项目数）。

- [方向性结论](#sec-conclusion)
- [本方向能力点](#sec-caps)
- [⚖ 选型与落地风险](#sec-selection)
- **项目清单**
    - [数据标注与合成（21 项）](#grp-annot)
    - [数据管线与版本管理（26 项）](#grp-pipeline)
    - [训练框架与微调工具链（35 项）](#grp-train)
    - [模型竞技与智能路由（14 项）](#grp-serve)

<a id="sec-conclusion"></a>
## 方向性结论

> 以下结论是**跨项目的横向技术脉络**（早期体检沉淀的判断 + 2026-11-27 按当前分组口径补齐），**按当前分组口径落到本方向**，说明同一批项目之间的关系（此前只作为孤立条目存在）。

**训练数据的两条路线：合成与清洗**

> 数据侧的两条主线常被混谈，但工具完全不同：**合成/蒸馏**（distilabel / SDG / fg-data-synthetic，能力编号 J1）——用模型造训练信号，收益快、风险是分布塌缩；**清洗与去重**（NeuScraper / data_io 一类管线，J2）——收益慢但决定上限，ACL 2024 的 Cleaner Pretraining 即属此类。**选型要点**：先补数据多样性（合成），再补数据质量（清洗），顺序反了会放大噪声。

**训练与推理后端的分层：框架、编译、算子**

> J3 深度学习框架、J4 模型竞技与智能路由、C10 解码加速其实是**同一栈的三层**：**框架层**（PyTorch / JAX / 训练框架）→ **编译与算子层**（TensorRT-LLM / FlashInfer / llm-compressor，对应 C10 与 C4）→ **服务与路由层**（OpenCompass / lm-evaluation-harness 评，llm-d / TokenRouter 分发，J4）。**选型要点**：先定后端与硬件，再谈框架；评测与路由建议与业务服务解耦，避免路由逻辑污染推理服务。

**数据栈的四层流水线与版本管理的优先级**

> J 的四个能力码其实是**一条流水线**：**J1 标注与合成**（CVAT / X-AnyLabeling / doccano 标注，synthetic-data-kit / magpie 合成）→ **J2 管线与版本**（datatrove / dolma 清洗，DVC / lakeFS / smallpond 版本与流转）→ **J3 训练与微调**（PEFT / LLaMA-Factory / ms-swift 做 SFT，DeepSpeed / Megatron / picotron 做并行，verl / OpenRLHF / rllm 做 RL）→ **J4 评测与路由**（lm-evaluation-harness / OpenCompass 评，llm-d / TokenRouter 分发）。**选型要点**：数据来源不确定时**先做 J2 的版本管理**，否则后面无法归因效果来自哪次数据变更。

**RL 训练框架的分化：通用 RLHF 与 Agentic RL**

> J3 里最近变化最大的是 RL 训练：**通用 RLHF/RLVR**（OpenRLHF / rllm / TTRL：SFT 后做可验证奖励的对齐）与**Agentic RL**（Agent-R1 / labs-molt / verl-omni：把多轮工具调用与环境反馈纳入奖励）。前者生态成熟、奖励好定义；后者难在**奖励与环境要自己搭**，但上限更高。**选型要点**：先用通用 RL 把单轮能力拉起来，再上 Agentic RL；Agentic RL 的工程成本主要在 rollout 与沙箱，不在算法。


<a id="sec-caps"></a>
## 本方向能力点

能力编号统一来自《AI开源项目能力索引·可吸收能力地图》（104 项），定义与要点为该文档原文；「代表项目」按当前主表实时重建，改名项目链接指向新仓库。

### 能力点速查（J1–J4，共 4 项）
> 定义/要点/吸收来自《AI开源项目能力索引》；**代表项目列已按 2026-11-26 实测数据重建**（原《能力索引》里的星标为 11-20 快照、链接含旧仓库名）。
| 能力点 | 定义 / 要点 | 吸收建议 | 当前代表项目（11-26 实测） | 许可 |
|---|---|---|---|---|
| **J1** 合成数据 / 蒸馏数据生成 | —（源文档以「代表+吸收」为主，无独立定义段） | 🅰 `pip install distilabel`。 | [DSPy](https://github.com/stanfordnlp/dspy) 39.2k · [label-studio](https://github.com/HumanSignal/label-studio) 28.9k · [verl](https://github.com/verl-project/verl) 24.6k · [trl](https://github.com/huggingface/trl) 19.8k · [CVAT](https://github.com/cvat-ai/cvat) 17.2k（共 26 项） | — |
| **J2** 预训练数据管线 | —（源文档以「代表+吸收」为主，无独立定义段） | 🅰 训练自家模型时 `pip install datatrove`。 | [MiniMind](https://github.com/jingyaogong/minimind) 70.9k · [airbyte](https://github.com/airbytehq/airbyte) 22.5k · [datasets](https://github.com/huggingface/datasets) 22.2k · [tiktoken](https://github.com/openai/tiktoken) 19.8k · [DVC](https://github.com/treeverse/dvc) 16.0k（共 28 项） | — |
| **J3** 深度学习基础框架 / 算子 | —（源文档以「代表+吸收」为主，无独立定义段） | 🅰 依赖即可；自研算子读 FlashAttention 论文+实现。 | [tensorflow](https://github.com/tensorflow/tensorflow) 201.3k · [transformers](https://github.com/huggingface/transformers) 169.3k · [PyTorch](https://github.com/pytorch/pytorch) 105.7k · [Unsloth](https://github.com/unslothai/unsloth) 80.2k · [models](https://github.com/tensorflow/models) 77.6k（共 52 项） | — |
| **J4** 模型竞技与智能路由 | —（源文档以「代表+吸收」为主，无独立定义段） | 🅳 RouteLLM 的"成本-质量权衡路由器"思路可自研简化版（小模型分类→路由）。 | [FastChat](https://github.com/lm-sys/FastChat) 39.5k · [claude-code-router](https://github.com/musistudio/claude-code-router) 38.4k · [lm-evaluation-harness](https://github.com/EleutherAI/lm-evaluation-harness) 14.5k · [gorilla](https://github.com/ShishirPatil/gorilla) 13.1k · [OpenCompass](https://github.com/open-compass/OpenCompass) 7.6k（共 18 项） | — |

<a id="sec-selection"></a>
## ⚖ 选型与落地风险

> 本节由数据现算：分组与选型要点来自各分组说明，许可/算力/维护状态来自 GitHub API 实测值。**先按「推荐路径」定位到组，再按「风险」筛掉不能用的。**

### 一、按分组的推荐路径

| 分组 | 条目 | 先看这些 | 选型要点 |
|---|---|---|---|
| 数据标注与合成 | 21 | label-studio(28.9k) · trl(19.8k) | 标注选 CVAT / X-AnyLabeling / doccano（按模态与协作需求）；合成选 synthetic-data-kit / magpie（对齐数据）/ GraphGen（图谱增强 SFT）。 |
| 数据管线与版本管理 | 26 | MiniMind(70.9k) · airbyte(22.5k) | 清洗用 datatrove / dolma / NeuScraper；版本与复现用 DVC / lakeFS / smallpond；实验追踪用 Aim / Guild。 |
| 训练框架与微调工具链 | 35 | tensorflow(201.3k) · transformers(169.3k) | SFT/PEFT 用 TRL / PEFT / LLaMA-Factory / ms-swift；分布式看 DeepSpeed / Megatron / picotron；RL 框架看 verl / OpenRLHF / rllm / labs-molt。 |
| 模型竞技与智能路由 | 14 | FastChat(39.5k) · ClawRouter(6.7k) | 评测用统一 harness（lm-evaluation-harness / OpenCompass）与竞技场（FastChat）；路由看 llm-d / TokenRouter；**路由策略要独立于推理服务**，否则服务升级会被拖住。 |

### 二、本方向的落地风险速览

- **许可**｜宽松 MIT/BSD/Apache **81** 条 · 弱著佐权 GPL/LGPL/MPL **3** 条 · 附条件/自定义 **9** 条 · 未声明（默认不可商用） **3** 条
- **算力**｜需 GPU / 加速卡：**34** 条（无卡环境先筛掉）
- **停更**｜停更 >180 天：**22** 条（选型前确认维护状态）

### 三、按硬约束筛出的候选集（可直接抄）

> 约束 = **许可 × 活跃度 × 算力**，三条同时满足才算「省心」。候选按星标排序，详情仍以各分组正文为准。

| 约束 | 命中 | 直接看这些 |
|---|---|---|
| 宽松许可（MIT / BSD / ISC / Apache-2.0）· 近半年有提交 · **免加速卡** | 36 | scikit-learn(68.5k) · ColossalAI(41.4k) · jax(36.8k) · label-studio(28.9k) · verl(24.6k) · datasets(22.2k) · tiktoken(19.8k) · CVAT(17.2k) 等 36 条 |
| 宽松许可 · **需要 GPU / 加速卡** | 30 | tensorflow(201.3k) · transformers(169.3k) · Unsloth(80.2k) · LLaMA-Factory(76.3k) · MiniMind(70.9k) · keras(64.5k) · nanochat(61.3k) · DeepSpeed(43.4k) 等 30 条 |
| 许可需先确认（未声明 / 附条件 / GPL / AGPL 等） | 12 | PyTorch(105.7k) · airbyte(22.5k) · Megatron-LM(18.5k) · labelme(16.4k) · X-AnyLabeling(11.0k) · lakeFS(5.6k) · AugLy(5.1k) · SDV(3.6k) 等 12 条 |

> 本方向按 **4 个二级分组**组织（依《方向覆盖体检》建议新增）：**数据标注与合成**（21） · **数据管线与版本管理**（26） · **训练框架与微调工具链**（35） · **模型竞技与智能路由**（14）

<a id="grp-annot"></a>
## 数据标注与合成（21 项）

> 「把数据造出来、标出来」的一类：标注平台与合成数据生成器。对应《能力索引》**能力编号 J1 合成数据 / 蒸馏数据生成**。**选型要点**：标注选 CVAT / X-AnyLabeling / doccano（按模态与协作需求）；合成选 synthetic-data-kit / magpie（对齐数据）/ GraphGen（图谱增强 SFT）。

### 1. label-studio

- **仓库**：https://github.com/HumanSignal/label-studio ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 28.9k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：J1 ｜ **归属**：J · 数据与训练基建
- **项目详情**：Label Studio is a multi-type data labeling and annotation tool with standardized output format
- **核心能力特点**：能力拆解：J1 合成数据 / 蒸馏数据生成：多类型数据标注平台：文本/图像/音频/视频/时序标注模板与标准化导出格式，Docker 一键部署（含 Nginx+PostgreSQL 生产栈、可加 MinIO），可接 ML 后端做模型预标注｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.14；依赖约束 Python>=3.10（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Windows、容器化（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`jira`、`PyGithub`、`requests`、MinIO（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 app、db、minio、minio-data、nginx）；README 佐证：Install locally with Anaconda（#install-locally-with-anaconda） ｜ docker run -it -p 8080:8080 -v $(pwd)/mydata:/label-studio/data heartexlabs/label-studio:latest；README 佐证：Install locally with Anaconda（#install-locally-with-anaconda） ｜ docker run -it -p 8080:8080 -v $(pwd)/mydata:/label-studio/data heartexlabs/label-studio:latest（✅README + ✅实测（仓库 compose 文件））

### 2. trl

- **仓库**：https://github.com/huggingface/trl ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 19.8k（较 11-20 +62）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：J1 J3 ｜ **归属**：J · 数据与训练基建
- **项目详情**：Train transformer language models with reinforcement learning.
- **核心能力特点**：能力拆解：J1/J3 RLHF/DPO｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.11（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、CUDA/ROCm（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：`authors`、`readme`、`license-files`、`keywords`、`classifiers`、`dynamic`、`accelerate`、`datasets`、`use_json`、`huggingface_hub`、`accelerate`、`datasets`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 nvidia/cuda:13.0.3-devel-ubuntu24.04）；镜像含 CUDA 运行时；README 佐证：<source media="(prefers-color-scheme: light)" srcset="https://huggingface.co/datasets/trl-lib/documentation-images/resolve/main/trl_banner_light.png"> ｜ Full integration with 🤗 PEFT（https://github.com/huggingface/peft） enables training on large models with modest hardware via quantization and LoRA/QLoRA.；PyPI 官方包 trl 1.19.0（pip/uv 安装）；README 佐证：<source media="(prefers-color-scheme: light)" srcset="https://huggingface.co/datasets/trl-lib/documentation-images/resolve/main/trl_banner_light.png"> ｜ Full integration with 🤗 PEFT（https://github.com/huggingface/peft） enables training on large models with modest hardware via quantization and LoRA/QLoRA.（✅README + ✅实测（Dockerfile） + ✅实测（PyPI） + ✅实测（仓库 Dockerfile））

### 3. CVAT

- **仓库**：https://github.com/cvat-ai/cvat ｜ **许可**：MIT ｜ **星标**：⭐ 17.2k
- **最近更新**：2026-11-27（22 天前，活跃）
- **状态**：活跃
- **能力点**：J1 ｜ **归属**：J · 数据与训练基建
- **项目详情**：CVAT is a leading data annotation platform for image, video, audio, and 3D datasets. It offers open-source, cloud, and enterprise products, as well as labeling services, with AI-assisted labeling, qua
- **核心能力特点**：能力拆解：J1 合成数据：领先的数据标注平台（图像/视频/3D 与自动标注）｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux、容器化、Kubernetes（✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`bandit`、`black`、`isort`、`pylint-django`、`pylint-plugin-utils`、`pylint`、`typos`、`gitpython`、`inflection`、`packaging`、PostgreSQL（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 cvat_server、cvat_worker_annotation、nuclio）；README 佐证：the most widely used platforms for image, video, audio, and 3D annotation. ｜ The platform serves as the foundation of；README 佐证：the most widely used platforms for image, video, audio, and 3D annotation. ｜ The platform serves as the foundation of（✅README + ✅实测（仓库 compose 文件））

### 4. labelme

- **仓库**：https://github.com/wkentaro/labelme ｜ **许可**：GPL-3.0 ｜ **星标**：⭐ 16.4k
- **最近更新**：2026-12-06（13 天前，活跃）
- **状态**：活跃
- **能力点**：J1 ｜ **归属**：J · 数据与训练基建
- **项目详情**：Image annotation with Python. Supports polygon, rectangle, circle, line, point, and AI-assisted annotation.
- **核心能力特点**：能力拆解：J1 合成数据 / 蒸馏数据生成：Qt 图形图像标注工具：多边形/矩形/圆/线/点标注，导出 VOC 与 COCO 格式数据集，支持视频标注及 SAM、YOLO-world 模型辅助的 AI 预标注，21 种语言界面，pip 或独立安装包｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.12–3.14；依赖约束 labelme<7（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Windows、macOS（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：pip install labelme ｜ pip install git+https://github.com/wkentaro/labelme.git；README 佐证：pip install labelme ｜ pip install git+https://github.com/wkentaro/labelme.git（✅README）

### 5. cleanlab

- **仓库**：https://github.com/cleanlab/cleanlab ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 11.8k
- **最近更新**：2026-01-13（340 天前，停更风险）
- **状态**：停更340天
- **能力点**：J1 ｜ **归属**：J · 数据与训练基建
- **项目详情**：Cleanlab's open-source library is the standard data-centric AI package for data quality and machine learning with messy, real-world data and labels.
- **核心能力特点**：能力拆解：J1 合成数据 / 蒸馏数据生成：数据中心 AI 库：用现有模型的预测概率与特征向量自动找出标签错误、离群点、重复与多标注者分歧，支持分类/分割/检测/回归，并给出主动学习重标注建议，不改建模代码即可提效｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.10（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、Windows、macOS（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`authors`、`classifiers`、`keywords`、`license`、`dynamic`、`numpy`、`scikit-learn`、`tqdm`、`pandas`、`termcolor`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：This cleanlab package runs on Python 3.10+ and supports Linux, macOS, as well as Windows. ｜ Get started here（https://docs.cleanlab.ai/）! Install via uv, pip, or conda.；README 佐证：This cleanlab package runs on Python 3.10+ and supports Linux, macOS, as well as Windows. ｜ Get started here（https://docs.cleanlab.ai/）! Install via uv, pip, or conda.（✅README）

### 6. fiftyone

- **仓库**：https://github.com/voxel51/fiftyone ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 11.4k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：J1 ｜ **归属**：J · 数据与训练基建
- **项目详情**：Refine high-quality datasets and visual AI models
- **核心能力特点**：能力拆解：J1 合成数据 / 蒸馏数据生成：视觉数据集构建与模型评估工具 FiftyOne：数据可视化、标注、数据质量诊断与模型错误分析，支撑数据中心 AI 迭代闭环，pip 安装即用｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.13（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、CUDA/ROCm（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 ${BUILD_TYPE}、python:${PYTHON_VERSION}）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：pip install fiftyone ｜ FiftyOne supports Python 3.10 - 3.13.；README 佐证：pip install fiftyone ｜ FiftyOne supports Python 3.10 - 3.13.（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 7. X-AnyLabeling

- **仓库**：https://github.com/CVHub520/X-AnyLabeling ｜ **许可**：GPL-3.0 ｜ **星标**：⭐ 11.0k
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：J1 ｜ **归属**：J · 数据与训练基建
- **项目详情**：X-AnyLabeling: A lightweight, efficient, and unified cross-platform desktop application for annotating text, image, video, point cloud and multimodal data, combining versatile built-in tools with stat
- **核心能力特点**：能力拆解：J1 合成数据：跨平台高效标注工具（集成多种自动标注模型）｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.11（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、CUDA/ROCm、Windows、macOS（✅实测（CI 工作流） + ✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`dynamic`、`license-files`、`keywords`、`authors`、`maintainers`、`classifiers`、`natsort`、`pillow`、`pillow-heif`、`opencv-contrib-python-headless`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：Runs on Windows, Linux, and macOS, with interfaces available in English, Simplified Chinese, Japanese, and Korean. ｜ Supports custom model integration, flexible extension, and secondary development.；README 佐证：Runs on Windows, Linux, and macOS, with interfaces available in English, Simplified Chinese, Japanese, and Korean. ｜ Supports custom model integration, flexible extension, and secondary development.（✅README）

### 8. doccano

- **仓库**：https://github.com/doccano/doccano ｜ **许可**：MIT ｜ **星标**：⭐ 10.8k
- **最近更新**：2026-04-14（249 天前，停更风险）
- **状态**：停更249天
- **能力点**：J1 ｜ **归属**：J · 数据与训练基建
- **项目详情**：Open source annotation tool for machine learning practitioners.
- **核心能力特点**：能力拆解：J1 合成数据：面向 NLP 任务的开源标注工具｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.10–3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`Django`、`SQLAlchemy`、`auto-labeling-pipeline`、`celery`、`chardet`、`dj-database-url`、`dj-rest-auth`、`django-allauth`、PostgreSQL（✅实测（PyPI requires_dist） + 📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 backend、celery、flower、media、network-backend）；README 佐证：pip (Python 3.8+) ｜ Docker Compose；PyPI 官方包 doccano 1.8.4（pip/uv 安装）；README 佐证：pip (Python 3.8+) ｜ pip install doccano（✅README + ✅实测（PyPI） + ✅实测（仓库 compose 文件））

### 9. imbalanced-learn

- **仓库**：https://github.com/scikit-learn-contrib/imbalanced-learn ｜ **许可**：MIT ｜ **星标**：⭐ 7.1k
- **最近更新**：2026-06-29（173 天前）
- **状态**：活跃
- **能力点**：J1 ｜ **归属**：J · 数据与训练基建
- **项目详情**：A Python Package to Tackle the Curse of Imbalanced Datasets in Machine Learning
- **核心能力特点**：能力拆解：J1 合成数据 / 蒸馏数据生成：经典机器学习类不平衡重采样工具箱：过采样、欠采样、SMOTE 等算法，兼容 scikit-learn 接口，pip 直装用于分类前样本合成与均衡｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.10（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`dynamic`、`authors`、`classifiers`、`numpy`、`scipy`、`scikit-learn`、`sklearn-compat`、`joblib`、`threadpoolctl`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：From PyPi or conda-forge repositories ｜ pip install -U imbalanced-learn；README 佐证：From PyPi or conda-forge repositories ｜ pip install -U imbalanced-learn（✅README）

### 10. argilla

- **仓库**：https://github.com/argilla-io/argilla ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 5.2k
- **最近更新**：2026-11-23（26 天前，活跃）
- **状态**：活跃
- **能力点**：J1 ｜ **归属**：J · 数据与训练基建
- **项目详情**：Argilla is a collaboration tool for AI engineers and domain experts to build high-quality datasets
- **核心能力特点**：能力拆解：J1 合成数据 / 蒸馏数据生成：AI 训练数据协作标注平台：工程师与领域专家共建高质量数据集，支持 AI 反馈建议、语义搜索与过滤筛选，可部署在 Hugging Face Spaces，适合偏好调优与 RAG 数据构建｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.9–3.13（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 python:3.10）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：<a href="https://huggingface.co/new-space?template=argilla/argilla-template-space"> ｜ <a href="https://huggingface.co/spaces/argilla/argilla-template-space" title="Redirect to homepage">；需配置 API Key/环境变量；README 佐证：<a href="https://huggingface.co/new-space?template=argilla/argilla-template-space"> ｜ <a href="https://huggingface.co/spaces/argilla/argilla-template-space" title="Redirect to homepage">（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile） + 📘文档）

### 11. AugLy

- **仓库**：https://github.com/facebookresearch/AugLy ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 5.1k
- **最近更新**：2026-12-09（10 天前，活跃）
- **状态**：活跃
- **能力点**：J1 ｜ **归属**：J · 数据与训练基建
- **项目详情**：A data augmentations library for audio, image, text, and video.
- **核心能力特点**：能力拆解：J1 合成数据 / 蒸馏数据生成：数据增强库：覆盖音频、图像、文本与视频的百余种增强，用于提升鲁棒性或构造评测缺口。｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.9（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：The library is Python-based and requires at least Python 3.6, as we use dataclasses. ｜ AugLy is a Python 3.6+ library. It can be installed with:；README 佐证：The library is Python-based and requires at least Python 3.6, as we use dataclasses. ｜ AugLy is a Python 3.6+ library. It can be installed with:（✅README）

### 12. SDV

- **仓库**：https://github.com/sdv-dev/SDV ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 3.6k
- **最近更新**：2026-12-14（5 天前，活跃）
- **状态**：活跃
- **能力点**：J1 ｜ **归属**：J · 数据与训练基建
- **项目详情**：Synthetic data generation for tabular data
- **核心能力特点**：能力拆解：J1 合成数据 / 蒸馏数据生成：表格合成数据生成库：从真实表格学习分布并采样，覆盖单表、多表关联与序列数据，可选统计方法或深度生成模型，并附质量评估报告。｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 13. distilabel

- **仓库**：https://github.com/argilla-io/distilabel ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 3.5k（较 11-20 +5）
- **最近更新**：2026-11-23（26 天前，活跃）
- **状态**：活跃
- **能力点**：J1 ｜ **归属**：J · 数据与训练基建
- **项目详情**：Distilabel is a framework for synthetic data and AI feedback for engineers who need fast, reliable and scalable pipelines based on verified research papers.
- **核心能力特点**：能力拆解：J1 合成数据｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 hatchling ｜ **版本要求**：>=3.9（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`keywords`、`authors`、`classifiers`、`dynamic`、`datasets`、`importlib-resources`、`,`、`datasets`、`httpx`、`importlib-resources`、`jinja2`、`multiprocess`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：The Argilla community uses distilabel to create amazing datasets（https://huggingface.co/datasets?other=distilabel） and models（https://huggingface.co/models?other=distilabel）. ｜ pip install distilabel --upgrade；PyPI 官方包 distilabel 1.5.3（pip/uv 安装）；README 佐证：The Argilla community uses distilabel to create amazing datasets（https://huggingface.co/datasets?other=distilabel） and models（https://huggingface.co/models?other=distilabel）. ｜ pip install distilabel --upgrade（✅README + ✅实测（PyPI））

### 14. SDG

- **仓库**：https://github.com/hitsz-ids/synthetic-data-generator ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 2.4k
- **最近更新**：2026-11-16（33 天前）
- **状态**：活跃
- **能力点**：J1 ｜ **归属**：J · 数据与训练基建
- **项目详情**：SDG is a specialized framework designed to generate high-quality structured tabular data.
- **核心能力特点**：能力拆解：J1 合成数据：面向高质量结构化/文本数据生成的框架｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 hatchling ｜ **版本要求**：>=3.9（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：`keywords`、`dynamic`、`classifiers`、`pandas`、`numpy`、`scipy`、`pyyaml`、`scikit-learn`、`Faker`、`matplotlib`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 python:3.10.12-slim-bookworm）；镜像含 CUDA 运行时；README 佐证：Optimized for big data, effectively reducing memory consumption; ｜ pip install sdgx；README 佐证：Optimized for big data, effectively reducing memory consumption; ｜ pip install sdgx（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 15. fg-data-synthetic

- **仓库**：https://github.com/Data-Centric-AI-Community/fg-data-synthetic ｜ **许可**：MIT ｜ **星标**：⭐ 1.7k
- **最近更新**：2026-09-03（107 天前）
- **状态**：活跃
- **能力点**：J1 ｜ **归属**：J · 数据与训练基建
- **项目详情**：Synthetic data generators for tabular and time-series data
- **核心能力特点**：能力拆解：J1 合成数据：表格与时序数据的合成生成器集合｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.10–3.11（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`easydict`、`matplotlib`、`numpy`、`pandas`、`pmlb`、`pytest`、`requests`、`scikit-learn`、CUDA/ROCm 加速环境（✅实测（PyPI requires_dist） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：- A new fast synthetic data generation model based on Gaussian Mixture. So you can quickstart in the world of synthetic data generation without the need for a GPU. ｜ pip install fg-data-synthetic；PyPI 官方包 fg-data-synthetic 2.1.0（pip/uv 安装）；README 佐证：- A new fast synthetic data generation model based on Gaussian Mixture. So you can quickstart in the world of synthetic data generation without the need for a GPU. ｜ pip install fg-data-synthetic（✅README + ✅实测（PyPI））

### 16. synthetic-data-kit

- **仓库**：https://github.com/meta-llama/synthetic-data-kit ｜ **许可**：MIT ｜ **星标**：⭐ 1.7k
- **最近更新**：2025-10-28（417 天前，停更风险）
- **状态**：停更417天
- **能力点**：J1 ｜ **归属**：J · 数据与训练基建
- **项目详情**：Tool for generating high quality Synthetic datasets
- **核心能力特点**：能力拆解：J1 合成数据：Meta 的高质量合成数据集生成工具｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包），构建后端 hatchling ｜ **版本要求**：>=3.8；依赖约束 python=3.10（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、CUDA/ROCm（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`license`、`authors`、`maintainers`、`keywords`、`classifiers`、`datasets`、`pdfminer-six`、`pydantic`、`python-docx`、`python-pptx`、`beautifulsoup4`、`bootstrap-flask`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：conda create -n synthetic-data python=3.10 ｜ conda activate synthetic-data；PyPI 官方包 synthetic-data-kit 0.0.5（pip/uv 安装）；README 佐证：conda create -n synthetic-data python=3.10 ｜ conda activate synthetic-data（✅README + ✅实测（PyPI））

### 17. xtreme1

- **仓库**：https://github.com/xtreme1-io/xtreme1 ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 1.4k
- **最近更新**：2026-09-29（81 天前）
- **状态**：活跃
- **能力点**：J1 ｜ **归属**：J · 数据与训练基建
- **项目详情**：Xtreme1 is an all-in-one data labeling and annotation platform for multimodal data training and supports 3D LiDAR point cloud, image, and LLM.
- **核心能力特点**：能力拆解：J1 合成数据：一体化数据标注与标注管理平台｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux、Windows、容器化、CUDA/ROCm（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`com.google.guava:guava`、`org.projectlombok:lombok`、`mysql:mysql-connector-java`、`org.apache.commons:commons-pool2`、`cn.hutool:hutool-all`、`javax.xml.bind:jaxb-api`、`io.jsonwebtoken:jjwt`、`org.springframework:spring-context-support`、`org.springframework.boot:spring-boot-starter-web`、`org.springframework.boot:spring-boot-starter-security`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 backend、frontend、image-object-detection、image-vect-visualization、minio）；README 佐证：Xtreme1 is an all-in-one open-source platform for multimodal training data. ｜ Check the Enterprise Version here 🎉 Request Demo for Free（https://www.basic.ai/request-platform-demo）.；README 佐证：Xtreme1 is an all-in-one open-source platform for multimodal training data. ｜ Check the Enterprise Version here 🎉 Request Demo for Free（https://www.basic.ai/request-platform-demo）.（✅README + ✅实测（仓库 compose 文件））

### 18. GraphGen

- **仓库**：https://github.com/InternScience/GraphGen ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 1.2k
- **最近更新**：2026-11-24（25 天前，活跃）
- **状态**：活跃
- **能力点**：J1 ｜ **归属**：J · 数据与训练基建
- **项目详情**：GraphGen: Enhancing Supervised Fine-Tuning for LLMs with Knowledge-Driven Synthetic Data Generation
- **核心能力特点**：能力拆解：J1 合成数据：用合成知识图谱增强 SFT 数据（GraphRAG 路线）｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.10–3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：`pytest`、`tqdm`、`openai`、`python-dotenv`、`numpy`、`networkx`、`graspologic`、`tiktoken`、`pyecharts`、`wikipedia`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 python:3.10-slim）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：**2026.02.04**: We support HuggingFace Datasets as input data source for data generation now. ｜ **2025.09.29**: We auto-update gradio demo on Hugging Face（https://huggingface.co/spaces/chenzihong/GraphGen） and ModelScope（https://modelscope.cn/studios/chenzihong/GraphGen）.；PyPI 官方包 graphgen 0.0.7（pip/uv 安装）；README 佐证：**2026.02.04**: We support HuggingFace Datasets as input data source for data generation now. ｜ **2025.09.29**: We auto-update gradio demo on Hugging Face（https://huggingface.co/spaces/chenzihong/GraphGen） and ModelScope（https://modelscope.cn/studios/chenzihong/GraphGen）.（✅README + ✅实测（Dockerfile） + ✅实测（PyPI） + ✅实测（仓库 Dockerfile））

### 19. magpie

- **仓库**：https://github.com/magpie-align/magpie ｜ **许可**：MIT ｜ **星标**：⭐ 906
- **最近更新**：2025-03-17（642 天前，停更风险）
- **状态**：停更642天
- **能力点**：J1 ｜ **归属**：J · 数据与训练基建
- **项目详情**：[ICLR 2025] Alignment Data Synthesis from Scratch by Prompting Aligned LLMs with Nothing. Your efficient and high-quality synthetic data generation pipeline!
- **核心能力特点**：能力拆解：J1 合成数据：从零合成对齐数据（ICLR 2025）｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python ≥3.9（参考下限）；依赖约束 python=3.10（✅README（依赖版本约束））
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：`vllm`、`transformers`、`sentence-transformers`、`sentencepiece`、`trl`、`peft`、`datasets`、`accelerate`、`bitsandbytes`、`autoawq`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：🤗 **Huggingface (Models and Datasets)**（https://huggingface.co/Magpie-Align） ｜ 🤗 **Magpie Demo**（https://huggingface.co/spaces/davanstrien/magpie） (Thanks a lot for the implementation from @davanstrien!)；README 佐证：🤗 **Huggingface (Models and Datasets)**（https://huggingface.co/Magpie-Align） ｜ 🤗 **Magpie Demo**（https://huggingface.co/spaces/davanstrien/magpie） (Thanks a lot for the implementation from @davanstrien!)（✅README）

### 20. synthetic-data-generator

- **仓库**：https://github.com/argilla-io/synthetic-data-generator ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 591
- **最近更新**：2025-09-19（456 天前，停更风险）
- **状态**：停更456天
- **能力点**：J1 ｜ **归属**：J · 数据与训练基建
- **项目详情**：Build datasets using natural language
- **核心能力特点**：能力拆解：J1 合成数据：用自然语言构建合成数据集｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：<3.13,>=3.10（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、容器化（✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`authors`、`keywords`、`license`、`argilla`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 app、app-network、argilla、argilla_data、elasticsearch）；README 佐证：https://github.com/huggingface/aisheets ｜ !Synthetic Data Generator（https://huggingface.co/spaces/argilla/synthetic-data-generator/resolve/main/assets/ui-full.png）；需配置 API Key/环境变量；README 佐证：https://github.com/huggingface/aisheets ｜ !Synthetic Data Generator（https://huggingface.co/spaces/argilla/synthetic-data-generator/resolve/main/assets/ui-full.png）（✅README + ✅实测（仓库 compose 文件） + 📘文档）

### 21. dbldatagen

- **仓库**：https://github.com/databrickslabs/dbldatagen ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 507
- **最近更新**：2026-10-26（54 天前）
- **状态**：活跃
- **能力点**：J1 ｜ **归属**：J · 数据与训练基建
- **项目详情**：Generate relevant synthetic data quickly for your projects. The Databricks Labs synthetic data generator (aka dbldatagen) may be used to generate large simulated / synthetic data sets for test, POC
- **核心能力特点**：能力拆解：J1 合成数据：Databricks 的快速合成数据生成｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包），构建后端 hatchling ｜ **版本要求**：>=3.10（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：`dynamic`、`authors`、`maintainers`、`license`、`classifiers`、`databricks-sdk~`、`jmespath`、`pyparsing`、`certifi~`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：merge and join scenarios with consistency between primary and foreign keys ｜ Use pip install dbldatagen to install the PyPi package.；PyPI 官方包 dbldatagen 0.4.0.post1（pip/uv 安装）；README 佐证：merge and join scenarios with consistency between primary and foreign keys ｜ Use pip install dbldatagen to install the PyPi package.（✅README + ✅实测（PyPI））

<a id="grp-pipeline"></a>
## 数据管线与版本管理（26 项）

> 「数据怎么流、怎么存、怎么复现」的一类：数据清洗管线、数据版本控制与实验追踪。对应《能力索引》**能力编号 J2 预训练数据管线**。**选型要点**：清洗用 datatrove / dolma / NeuScraper；版本与复现用 DVC / lakeFS / smallpond；实验追踪用 Aim / Guild。

### 1. MiniMind

- **仓库**：https://github.com/jingyaogong/minimind ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 70.9k（较 11-20 +4389）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：J2 K2 ｜ **归属**：J · 数据与训练基建
- **项目详情**：🧠 两小时从 0 训出你的 64M 大模型。Train your own 64M LLM from scratch in 2 hours.
- **核心能力特点**：能力拆解：J2/K2 从零训练教学｜吸收路径：🅳🇨🇳
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python ≥3.9（参考下限）；依赖约束 python>=3.10（✅README（依赖版本约束））
- **运行环境 · 系统平台**：CUDA/ROCm（📘文档）
- **运行环境 · 依赖项**：`datasets`、`datasketch`、`Flask`、`Flask_Cors`、`jieba`、`jsonlines`、`marshmallow`、`ngrok`、`nltk`、`numpy`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：MiniMind 系列极其轻量，主线最小版本体积约为 GPT-3 的 $\frac{1}{2700}$，力求让普通个人 GPU 也能快速完成训练与复现。 ｜ 注：本项目基于 Apache 2.0 协议开源，完全免费。“2 小时” 指 SFT 阶段在单张 NVIDIA 3090 上跑完 1 epoch 的实测耗时，“3 块钱” 指对应时段的 GPU 租用成本。；README 佐证：MiniMind 系列极其轻量，主线最小版本体积约为 GPT-3 的 $\frac{1}{2700}$，力求让普通个人 GPU 也能快速完成训练与复现。 ｜ 注：本项目基于 Apache 2.0 协议开源，完全免费。“2 小时” 指 SFT 阶段在单张 NVIDIA 3090 上跑完 1 epoch 的实测耗时，“3 块钱” 指对应时段的 GPU 租用成本。（✅README）

### 2. airbyte

- **仓库**：https://github.com/airbytehq/airbyte ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 22.5k
- **最近更新**：2026-12-13（6 天前，活跃）
- **状态**：活跃
- **能力点**：B1 J2 ｜ **归属**：J · 数据与训练基建
- **项目详情**：Open-source data movement for ELT pipelines and AI agents — from APIs, databases & files to warehouses, lakes, and AI applications. Both self-hosted and Cloud.
- **核心能力特点**：能力拆解：J2 预训练数据管线：开源 ELT 数据集成平台：700+ 连接器把 API、数据库、文件搬进数仓与数据湖，低代码 Connector Builder 自建连接器，并提供 MCP 让编码 Agent 直接构建和管理同步管道 / B1 MCP 服务端开发｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.11–3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、可自托管（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics））
- **运行环境 · 依赖项**：`org.jetbrains.kotlin:kotlin-stdlib`、`io.mockk:mockk:1.14.11`、`com.fasterxml.jackson.core:jackson-annotations`、`com.fasterxml.jackson.core:jackson-databind`、`com.fasterxml.jackson.datatype:jackson-datatype-jsr310`、`com.kjetland:mbknor-jackson-jsonschema_2.13:1.0.39`、`org.scala-lang:scala-library:2.13.9`、`io.github.classgraph:classgraph:4.8.112`、`io.airbyte.airbyte-protocol:protocol-models:0.19.0`、`io.github.oshai:kotlin-logging-jvm:7.0.0`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 linuxkit/sshd:v1.0.0、ubuntu:18.04）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：For more details on contribution requirements, please see our contribution workflow documentation（https://docs.airbyte.com/platform/contributing-to-airbyte#standard-contribution-workflow）. ｜ See the LICENSE（docs/LICENSE） file for licensing information, and our FAQ（https://docs.airbyte.com/platform/developer-guides/licenses/license-faq） for any questions you may have on that topic.；README 佐证：For more details on contribution requirements, please see our contribution workflow documentation（https://docs.airbyte.com/platform/contributing-to-airbyte#standard-contribution-workflow）. ｜ See the LICENSE（docs/LICENSE） file for licensing information, and our FAQ（https://docs.airbyte.com/platform/developer-guides/licenses/license-faq） for any questions you may have on that topic.（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 3. datasets

- **仓库**：https://github.com/huggingface/datasets ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 22.2k
- **最近更新**：2026-12-10（9 天前，活跃）
- **状态**：活跃
- **能力点**：J2 ｜ **归属**：J · 数据与训练基建
- **项目详情**：🤗 The largest hub of ready-to-use datasets for AI models with fast, easy-to-use and efficient data manipulation tools
- **核心能力特点**：能力拆解：J2 预训练数据管线：Hugging Face 数据集库：一行加载 Hub 公共数据集，Arrow 零拷贝内存映射摆脱 RAM 限制，streaming 流式迭代、map 多进程预处理，原生支持文本/音频/图像/视频/PDF 及 Agent 轨迹｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：>=3.10.0（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、跨平台（OS Independent）（✅实测（CI 矩阵） + ✅实测（仓库 pyproject.toml 平台分类器））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：<source media="(prefers-color-scheme: dark)" srcset="https://huggingface.co/datasets/huggingface/documentation-images/raw/main/datasets-logo-dark.svg"> ｜ <source media="(prefers-color-scheme: light)" srcset="https://huggingface.co/datasets/huggingface/documentation-images/raw/main/datasets-logo-light.svg">；README 佐证：<source media="(prefers-color-scheme: dark)" srcset="https://huggingface.co/datasets/huggingface/documentation-images/raw/main/datasets-logo-dark.svg"> ｜ <source media="(prefers-color-scheme: light)" srcset="https://huggingface.co/datasets/huggingface/documentation-images/raw/main/datasets-logo-light.svg">（✅README）

### 4. tiktoken

- **仓库**：https://github.com/openai/tiktoken ｜ **许可**：MIT ｜ **星标**：⭐ 19.8k
- **最近更新**：2026-11-08（41 天前）
- **状态**：活跃
- **能力点**：J2 ｜ **归属**：J · 数据与训练基建
- **项目详情**：tiktoken is a fast BPE tokeniser for use with OpenAI's models.
- **核心能力特点**：能力拆解：J2 预训练数据管线：OpenAI 官方快速 BPE 分词器：比同类开源分词快 3-6 倍，支持 o200k_base 等编码、按模型名查编码，可经 tiktoken_ext 插件注册自定义 Encoding，用于 token 计数与文本切分｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.9（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`license-files`、`authors`、`regex`、`requests`、`pyo3`、`fancy-regex`、`rustc-hash`、`bstr`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：pip install tiktoken ｜ Then simply pip install ./my_tiktoken_extension and you should be able to use your；README 佐证：pip install tiktoken ｜ Then simply pip install ./my_tiktoken_extension and you should be able to use your（✅README）

### 5. DVC

- **仓库**：https://github.com/treeverse/dvc ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 16.0k
- **最近更新**：2026-11-24（25 天前，活跃）
- **状态**：活跃
- **能力点**：J2 ｜ **归属**：J · 数据与训练基建
- **项目详情**：🦉 Data Versioning and ML Experiments
- **核心能力特点**：能力拆解：J2 预训练数据管线：数据版本管理（把数据当代码管）｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.9（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、Windows（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`keywords`、`license-files`、`maintainers`、`authors`、`classifiers`、`dynamic`、`attrs`、`celery`、`colorama`、`configobj`、`attrs`、`colorama`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 git-server）；README 佐证：PyPI| |PyPI Downloads| |Packages| |Brew| |Conda| |Choco| |Snap| ｜ does and how it can fit your scenarios.；PyPI 官方包 dvc 3.67.1（pip/uv 安装）；README 佐证：PyPI| |PyPI Downloads| |Packages| |Brew| |Conda| |Choco| |Snap| ｜ does and how it can fit your scenarios.（✅README + ✅实测（PyPI） + ✅实测（仓库 compose 文件））

### 6. fg-data-profiling

- **仓库**：https://github.com/Data-Centric-AI-Community/fg-data-profiling ｜ **许可**：MIT ｜ **星标**：⭐ 13.8k
- **最近更新**：2026-11-16（33 天前）
- **状态**：活跃
- **能力点**：J2 ｜ **归属**：J · 数据与训练基建
- **项目详情**：1 Line of code data quality profiling & exploratory data analysis for Pandas and Spark DataFrames.
- **核心能力特点**：能力拆解：J2 预训练数据管线：一行生成 DataFrame 数据画像报告：类型推断、缺失/偏斜/高相关告警、单变量与多变量统计、时间序列自相关、文本与图像分析，可导出 HTML/JSON，系 ydata-profiling 更名版｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.11–3.13（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 mcr.microsoft.com/vscode/devcontainers/python:0-${VARIANT}）；README 佐证：pip install fg-data-profiling ｜ pip install fg-data-profiling；README 佐证：pip install fg-data-profiling ｜ pip install fg-data-profiling（✅README + ✅实测（仓库 Dockerfile））

### 7. sentencepiece

- **仓库**：https://github.com/google/sentencepiece ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 12.2k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：C5 J2 ｜ **归属**：J · 数据与训练基建
- **项目详情**：Unsupervised text tokenizer for Neural Network-based text generation.
- **核心能力特点**：能力拆解：J2 预训练数据管线：子词分词器：从原始文本直接训练词表，字节对编码与一元语言模型皆备，分词可逆且与语言无关。 / C5 端侧推理｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.11–3.15；依赖约束 only~6MB.（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 alpine:3.24）；README 佐证：pip install sentencepiece ｜ **Performance**: Written in highly optimized C++. Segmentation speed is around 50,000 sentences per second, with a memory footprint of only ~6MB.；README 佐证：pip install sentencepiece ｜ **Performance**: Written in highly optimized C++. Segmentation speed is around 50,000 sentences per second, with a memory footprint of only ~6MB.（✅README + ✅实测（仓库 Dockerfile））

### 8. great_expectations

- **仓库**：https://github.com/fivetran/great_expectations ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 12.0k
- **最近更新**：2026-12-15（4 天前，活跃）
- **状态**：活跃
- **能力点**：J2 ｜ **归属**：J · 数据与训练基建
- **项目详情**：Always know what to expect from your data.
- **核心能力特点**：能力拆解：J2 预训练数据管线：数据质量校验框架：用可扩展的 Expectation 把数据检查写成单元测试，批量校验后自动生成结果文档，可作为数据管线的质量门禁。｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 9. nlp_chinese_corpus

- **仓库**：https://github.com/brightmart/nlp_chinese_corpus ｜ **许可**：MIT ｜ **星标**：⭐ 9.9k
- **最近更新**：2026-02-06（316 天前，停更风险）
- **状态**：停更316天
- **能力点**：J2 ｜ **归属**：J · 数据与训练基建
- **项目详情**：大规模中文自然语言处理语料 Large Scale Chinese Corpus for NLP
- **核心能力特点**：能力拆解：J2 预训练数据管线：大规模中文语料发布仓：维基百科、新闻、百科问答、社区问答、中英翻译对等百万至千万级数据集，含字段结构与网盘下载方式，可作预训练语料、词向量与问答训练数据｜吸收路径：🔖选型参考
- **开发环境**：（仓库无语言元数据，以官方仓库声明为准） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 10. modelscope

- **仓库**：https://github.com/modelscope/modelscope ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 9.2k（较 11-20 +12）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：J2 ｜ **归属**：J · 数据与训练基建
- **项目详情**：ModelScope: bring the notion of Model-as-a-Service to life.
- **核心能力特点**：能力拆解：J2 模型平台库｜吸收路径：🅰🇨🇳
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.10；依赖约束 python=3.8（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、CUDA/ROCm、Windows、容器化（✅实测（CI 工作流） + ✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`dynamic`、`readme`、`license-files`、`authors`、`keywords`、`classifiers`、`modelscope-hub`、`requests`、`tqdm`、`urllib3`、CUDA/ROCm 加速环境（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 $BASE_IMAGE、${BUILD_BASE_IMAGE}）；镜像含 CUDA 运行时；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：GPU docker image ｜ One can also set up local ModelScope environment using pip and conda.  ModelScope supports python3.7 and above.；PyPI 官方包 modelscope 1.40.3（pip/uv 安装）；README 佐证：GPU docker image ｜ One can also set up local ModelScope environment using pip and conda.  ModelScope supports python3.7 and above.（✅README + ✅实测（Dockerfile） + ✅实测（PyPI） + ✅实测（仓库 Dockerfile））

### 11. lance

- **仓库**：https://github.com/lance-format/lance ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 7.4k
- **最近更新**：2026-12-13（6 天前，活跃）
- **状态**：活跃
- **能力点**：D3 J2 ｜ **归属**：J · 数据与训练基建
- **项目详情**：Open Lakehouse Format for Multimodal AI. Convert from Parquet in 2 lines of code for 100x faster random access, vector index, and data versioning. Compatible with Pandas, DuckDB, Polars, Pyarrow, and PyTorch with more integrations coming..
- **核心能力特点**：能力拆解：J2 预训练数据管线：面向多模态 AI 的开放湖仓格式：文件/表/目录三层规范，随机访问比 Parquet 快 100 倍，向量+全文 BM25+SQL 混合检索，零拷贝版本管理与 ACID 事务，兼容 Pandas/DuckDB/PyTorch / D3 混合检索+重排｜吸收路径：🅰
- **开发环境**：cargo（Rust 工具链） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 12. data-juicer

- **仓库**：https://github.com/datajuicer/data-juicer ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 7.3k
- **最近更新**：2026-12-17（2 天前，活跃）
- **状态**：活跃
- **能力点**：J2 ｜ **归属**：J · 数据与训练基建
- **项目详情**：Data processing for and with foundation models! 🍎 🍋 🌽 ➡️ ➡️🍸 🍹 🍷
- **核心能力特点**：能力拆解：J2 预训练数据管线：多模态数据处理系统：用可组合算子与 YAML 配方清洗、合成与分析文本、图像、音频、视频数据，覆盖去重、过滤与 RAG 语料准备。｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：桌面端（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 13. pachyderm

- **仓库**：https://github.com/pachyderm/pachyderm ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 6.3k
- **最近更新**：2025-02-03（684 天前，停更风险）
- **状态**：停更684天
- **能力点**：J2 ｜ **归属**：J · 数据与训练基建
- **项目详情**：Data-Centric Pipelines and Data Versioning
- **核心能力特点**：能力拆解：J2 预训练数据管线：以数据为中心的数据流水线与版本化｜吸收路径：🅱
- **开发环境**：go modules ｜ **版本要求**：Go ≥1.15（✅实测（go.mod））
- **运行环境 · 系统平台**：Linux、容器化(Docker)、Kubernetes（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`cloud.google.com/go/storage`、`github.com/Azure/azure-sdk-for-go`、`github.com/OneOfOne/xxhash`、`github.com/aws/aws-lambda-go`、`github.com/aws/aws-sdk-go`（✅实测（go.mod require））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 alpine:3.10、debian:bullseye）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：Autoscaling and parallel processing built on Kubernetes for resource orchestration.；Go module v1.13.4（go install）；README 佐证：Autoscaling and parallel processing built on Kubernetes for resource orchestration.（✅README + ✅实测（Dockerfile） + ✅实测（Go proxy） + ✅实测（仓库 Dockerfile））

### 14. Aim

- **仓库**：https://github.com/aimhubio/aim ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 6.3k
- **最近更新**：2026-11-07（42 天前）
- **状态**：活跃
- **能力点**：J2 ｜ **归属**：J · 数据与训练基建
- **项目详情**：Aim 💫 — An easy-to-use & supercharged open-source experiment tracker.
- **核心能力特点**：能力拆解：J2 预训练数据管线：开源实验追踪与可视化｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.7–3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Kubernetes（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`@aksel/structjs`、`@material-ui/core`、`@material-ui/icons`、`@material-ui/lab`、`@monaco-editor/react`、`@radix-ui/primitive`、`@radix-ui/react-checkbox`、`@radix-ui/react-dialog`、`@radix-ui/react-popover`、`@radix-ui/react-radio-group`、`@radix-ui/react-separator`、`@radix-ui/react-slider`（✅实测（仓库 package.json dependencies））
- **运行环境 · 部署要求**：README 佐证：These migrations cover the most common usage scenarios. ｜ In case of custom and complex scenarios you can use Aim SDK to implement your own conversion script.；README 佐证：These migrations cover the most common usage scenarios. ｜ In case of custom and complex scenarios you can use Aim SDK to implement your own conversion script.（✅README）

### 15. lakeFS

- **仓库**：https://github.com/treeverse/lakeFS ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 5.6k
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：J2 ｜ **归属**：J · 数据与训练基建
- **项目详情**：lakeFS - Data version control for your data lake | Git for data
- **核心能力特点**：能力拆解：J2 预训练数据管线：数据湖的 Git 式版本控制｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.10（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、容器化（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`com.amazonaws:aws-java-sdk-bundle`、`org.assertj:assertj-core`、`io.lakefs:sdk`、`org.apache.hadoop:hadoop-common`、`org.immutables:value`、`org.apache.hadoop:hadoop-aws`、`org.apache.commons:commons-lang3`、`javax.xml.bind:jaxb-api`、`org.apache.httpcomponents:httpclient`、`junit:junit`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 --platform=$BUILDPLATFORM）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：pip install lakefs ｜ docker run --pull always \；README 佐证：pip install lakefs ｜ docker run --pull always \（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 16. smallpond

- **仓库**：https://github.com/deepseek-ai/smallpond ｜ **许可**：MIT ｜ **星标**：⭐ 5.0k
- **最近更新**：2025-03-05（654 天前，停更风险）
- **状态**：停更654天
- **能力点**：J2 ｜ **归属**：J · 数据与训练基建
- **项目详情**：A lightweight data processing framework built on DuckDB and 3FS.
- **核心能力特点**：能力拆解：J2 预训练数据管线：DeepSeek 的轻量数据处理框架（基于 DuckDB 与对象存储）｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.8（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：`authors`、`urls`、`keywords`、`duckdb`、`pyarrow ~`、`polars ~`、`pandas`、`plotly`、`lxml`、`cloudpickle`、`GPUtil`、`cloudpickle`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：Python 3.8 to 3.12 is supported. ｜ pip install smallpond；PyPI 官方包 smallpond 0.15.0（pip/uv 安装）；README 佐证：Python 3.8 to 3.12 is supported. ｜ pip install smallpond（✅README + ✅实测（PyPI））

### 17. towhee

- **仓库**：https://github.com/towhee-io/towhee ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 3.4k
- **最近更新**：2024-10-18（792 天前，停更风险）
- **状态**：停更792天
- **能力点**：J2 ｜ **归属**：J · 数据与训练基建
- **项目详情**：Towhee is a framework that is dedicated to making neural data processing pipelines simple and fast.
- **核心能力特点**：能力拆解：J2 预训练数据管线：神经网络驱动的数据流水线框架｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（PyPI 包 `towhee`） ｜ **版本要求**：Python 3.7–3.9；Python 3.8（✅实测（GitHub Actions 工作流版本矩阵））
- **运行环境 · 系统平台**：Linux、CUDA/ROCm（✅实测（CI 工作流） + ✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`requests`、`tqdm`、`tabulate`、`numpy`、`twine`、`tenacity`、`contextvars`、`pydantic`、`requests`、`tqdm`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 ${BASE_IMAGE}）；镜像含 CUDA 运行时；README 佐证：Towhee requires Python 3.7+. You can install Towhee via pip: ｜ pip install towhee towhee.models；PyPI 官方包 towhee 1.1.3（pip/uv 安装）；README 佐证：Towhee requires Python 3.7+. You can install Towhee via pip: ｜ pip install towhee towhee.models（✅README + ✅实测（Dockerfile） + ✅实测（PyPI） + ✅实测（仓库 Dockerfile））

### 18. datatrove

- **仓库**：https://github.com/huggingface/datatrove ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 3.4k（较 11-20 +11）
- **最近更新**：2026-11-24（25 天前，活跃）
- **状态**：活跃
- **能力点**：J2 ｜ **归属**：J · 数据与训练基建
- **项目详情**：Freeing data processing from scripting madness by providing a set of platform-agnostic customizable pipeline processing blocks.
- **核心能力特点**：能力拆解：J2 数据管线｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.11（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、CUDA/ROCm（✅实测（CI 工作流） + ✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`authors`、`license`、`classifiers`、`keywords`、`dill`、`fsspec`、`huggingface-hub`、`humanize`、`loguru`、`multiprocess`、`dill`、`fsspec`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：Requires Python 3.11+. ｜ io dependencies to read warc/arc/wet files and arrow/parquet/Optimized-parquet（https://huggingface.co/docs/hub/en/datasets-libraries#optimized-parquet-files） formats: uv sync --extra io；PyPI 官方包 datatrove 0.10.1（pip/uv 安装）；README 佐证：Requires Python 3.11+. ｜ io dependencies to read warc/arc/wet files and arrow/parquet/Optimized-parquet（https://huggingface.co/docs/hub/en/datasets-libraries#optimized-parquet-files） formats: uv sync --extra io（✅README + ✅实测（PyPI））

### 19. datachain

- **仓库**：https://github.com/datachain-ai/datachain ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 2.8k
- **最近更新**：2026-11-28（21 天前，活跃）
- **状态**：活跃
- **能力点**：J2 ｜ **归属**：J · 数据与训练基建
- **项目详情**：The Context Layer for unstructured data: typed, versioned datasets over S3, GCS, Azure
- **核心能力特点**：能力拆解：J2 预训练数据管线：非结构化数据的类型化/版本化上下文层｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.11–3.13；依赖约束 duration=10（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、CUDA/ROCm、Windows（✅实测（CI 工作流） + ✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`Pillow`、`adlfs`、`attrs`、`azure-storage-blob`、`datamodel-code-generator`、`dateparser`、`dvc-data`、`dvc-objects`、CUDA/ROCm 加速环境（✅实测（PyPI requires_dist） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：LeRobot episodes, MCAP time windows and WebDataset samples use the same Python API. ｜ pip install 'datachain[video]'；PyPI 官方包 datachain 0.62.9（pip/uv 安装）；README 佐证：LeRobot episodes, MCAP time windows and WebDataset samples use the same Python API. ｜ pip install 'datachain[video]'（✅README + ✅实测（PyPI））

### 20. Curator

- **仓库**：https://github.com/NVIDIA-NeMo/Curator ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 1.9k
- **最近更新**：2026-12-17（2 天前，活跃）
- **状态**：活跃
- **能力点**：J1 J2 ｜ **归属**：J · 数据与训练基建
- **项目详情**：Scalable data pre processing and curation toolkit for LLMs
- **核心能力特点**：能力拆解：J2 预训练数据管线：GPU 加速的数据整理管线：面向文本、图像、视频与音频构建可复用的加载、过滤、去重与转换流程，同一管线可跑在笔记本或多节点 Ray 集群。 / J1 合成数据 / 蒸馏数据生成｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 21. dolma

- **仓库**：https://github.com/allenai/dolma ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 1.6k（较 11-20 +1）
- **最近更新**：2026-08-24（117 天前）
- **状态**：活跃
- **能力点**：J2 ｜ **归属**：J · 数据与训练基建
- **项目详情**：Data and tools for generating and inspecting OLMo pre-training data.
- **核心能力特点**：能力拆解：J2｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.10,<3.13（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：macOS、Linux、Windows（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：`license`、`classifiers`、`anyascii`、`blingfire`、`boto3`、`cached-path`、`fasttext`、`fasttext-wheel`、`fsspec`、`jsonpath-ng`、`anyascii`、`blingfire`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 mcr.microsoft.com/devcontainers/python:3.11-bullseye）；README 佐证：To install, simply type pip install dolma in your terminal.；PyPI 官方包 dolma 1.2.1（pip/uv 安装）；README 佐证：To install, simply type pip install dolma in your terminal.（✅README + ✅实测（PyPI） + ✅实测（仓库 Dockerfile））

### 22. guildai

- **仓库**：https://github.com/guildai/guildai ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 909
- **最近更新**：2025-04-29（599 天前，停更风险）
- **状态**：停更599天
- **能力点**：J2 ｜ **归属**：J · 数据与训练基建
- **项目详情**：Experiment tracking, ML developer tools
- **核心能力特点**：能力拆解：J2 预训练数据管线：实验追踪与 ML 开发者工具｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（PyPI 包 `guildai`） ｜ **版本要求**：Python 3.8（✅实测（GitHub Actions 工作流版本矩阵））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`Pillow`、`PyYAML`、`Werkzeug`、`chardet`、`click`、`daemonize`、`filelock`、`jinja2`（✅实测（PyPI requires_dist））
- **运行环境 · 部署要求**：PyPI 官方包 guildai 0.9.0（pip/uv 安装）（✅实测（PyPI））

### 23. giga-datasets

- **仓库**：https://github.com/open-gigaai/giga-datasets ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 646
- **最近更新**：2026-08-25（116 天前）
- **状态**：活跃
- **能力点**：J2 ｜ **归属**：J · 数据与训练基建
- **项目详情**：GigaDatasets: A Unified and Lightweight Framework for Data Processing, Curation, and Visualization
- **核心能力特点**：能力拆解：J2 预训练数据管线：统一轻量的数据集处理框架｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.11；依赖约束 python=3.11.10（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：跨平台（OS Independent）（✅实测（仓库 pyproject.toml 平台分类器））
- **运行环境 · 依赖项**：`beautifulsoup4`、`decord`、`ftfy`、`imageio`、`lerobot`、`lmdb`、`lpips`、`opencv-python`、`pytorch-fid`、`scikit-image`、`lerobot`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：🚀 **Efficient Processing**: Optimized for speed and memory, suitable for large-scale data processing needs. ｜ GigaDatasets can be installed from PyPi and has to be installed in a virtual environment (venv or conda for instance)；PyPI 官方包 giga-datasets 1.1.0（pip/uv 安装）；README 佐证：🚀 **Efficient Processing**: Optimized for speed and memory, suitable for large-scale data processing needs. ｜ GigaDatasets can be installed from PyPi and has to be installed in a virtual environment (venv or conda for instance)（✅README + ✅实测（PyPI））

### 24. NeuScraper

- **仓库**：https://github.com/OpenMatch/NeuScraper ｜ **许可**：MIT ｜ **星标**：⭐ 229
- **最近更新**：2024-08-28（843 天前，停更风险）
- **状态**：停更843天
- **能力点**：J2 ｜ **归属**：J · 数据与训练基建
- **项目详情**：[ACL 2024] This is the code repo for our ACL’24 paper "Cleaner Pretraining Corpus Curation with Neural Web Scraping".
- **核心能力特点**：能力拆解：J2 预训练数据管线：面向预训练语料的清洗与去重管线（ACL 2024）｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python ≥3.9（参考下限）；依赖约束 torch==1.9.1、torchvision==0.10.1、torchaudio==0.9.1（✅README（依赖版本约束））
- **运行环境 · 系统平台**：CUDA/ROCm（📘文档）
- **运行环境 · 依赖项**：`prettytable`、`pandas`、`protobuf`、`scikit-learn`、`transformers`、`beautifulsoup4`、`sentencepiece`、`pyparsing`、`tensorboardx`、`pytorch-warmup`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：pip install torch==1.9.1+cu111 torchvision==0.10.1+cu111 torchaudio==0.9.1 -f https://download.pytorch.org/whl/torch_stable.html ｜ pip install -r requirements.txt；README 佐证：pip install torch==1.9.1+cu111 torchvision==0.10.1+cu111 torchaudio==0.9.1 -f https://download.pytorch.org/whl/torch_stable.html ｜ pip install -r requirements.txt（✅README）

### 25. PretrainRL-pipeline

- **仓库**：https://github.com/SalesforceAIResearch/PretrainRL-pipeline ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 79
- **最近更新**：2026-06-02（200 天前，停更风险）
- **状态**：停更200天
- **能力点**：J2 ｜ **归属**：J · 数据与训练基建
- **项目详情**：An automated data pipeline scaling RL to pretraining levels
- **核心能力特点**：能力拆解：J2 预训练数据管线：把 RL 规模扩展到预训练级别的数据管线｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：`openai`、`datasets`、`pandas`、`tqdm`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：Python 3.8 or higher ｜ OpenAI API key；需配置 API Key/环境变量；README 佐证：Python 3.8 or higher ｜ pip install -r requirements.txt（✅README + 📘文档）

### 26. data_io

- **仓库**：https://github.com/sapientinc/data_io ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 73
- **最近更新**：2026-09-23（87 天前）
- **状态**：活跃
- **能力点**：J2 ｜ **归属**：J · 数据与训练基建
- **项目详情**：Data pipeline for HRM-Text pretraining
- **核心能力特点**：能力拆解：J2 预训练数据管线：文本模型预训练的数据读写管线｜吸收路径：🅳读源码
- **开发环境**：cargo（crates.io 包） ｜ **版本要求**：Rust ≥1.85（edition 2024）（✅实测（仓库 Cargo.toml edition=2024））
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：`datasets`、`huggingface_hub`、`numpy`、`omegaconf`、`orjson`、`pandas`、`polars`、`protobuf`、`pyarrow`、`pydantic`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：pip install -r requirements.txt ｜ On each node that is about to launch training**, create balanced training datasets from tokenized dataset with stratified sampling in memory (/dev/shm):；README 佐证：pip install -r requirements.txt ｜ On each node that is about to launch training**, create balanced training datasets from tokenized dataset with stratified sampling in memory (/dev/shm):（✅README）

<a id="grp-train"></a>
## 训练框架与微调工具链（35 项）

> 「怎么训」的一类：参数高效微调、分布式并行训练，以及面向 LLM 的强化学习（RLHF/RLVR）框架。对应《能力索引》**能力编号 J3 深度学习基础框架 / 算子**。**选型要点**：SFT/PEFT 用 TRL / PEFT / LLaMA-Factory / ms-swift；分布式看 DeepSpeed / Megatron / picotron；RL 框架看 verl / OpenRLHF / rllm / labs-molt。

### 1. tensorflow

- **仓库**：https://github.com/tensorflow/tensorflow ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 201.3k
- **最近更新**：2026-12-13（6 天前，活跃）
- **状态**：活跃
- **能力点**：J3 ｜ **归属**：J · 数据与训练基建
- **项目详情**：An Open Source Machine Learning Framework for Everyone
- **核心能力特点**：能力拆解：J3 深度学习基础框架 / 算子：端到端开源机器学习平台：提供稳定的 Python 与 C++ API，其他语言 API 不保证向后兼容；pip 即装，另有 CPU 精简包，可经设备插件支持 DirectX、Metal 等设备；源自 Google Brain 团队，配套 TensorBoard 与官方教程、模型等生态资源。｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.10–3.11（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Windows、CUDA/ROCm、macOS、Android（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`google-adk`、`google-genai`、`requests`、`python-dotenv`、`pylint`、`absl-py`、`astor`、`astunparse`、`auditwheel`、`certifi`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 $BASE_IMAGE、mcr.microsoft.com/windows/servercore:ltsc2019）；镜像含 CUDA 运行时；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：TensorFlow（https://www.tensorflow.org/） is an end-to-end open source platform ｜ enable GPU support（https://www.tensorflow.org/install/gpu）, use a；README 佐证：TensorFlow（https://www.tensorflow.org/） is an end-to-end open source platform ｜ enable GPU support（https://www.tensorflow.org/install/gpu）, use a（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 2. transformers

- **仓库**：https://github.com/huggingface/transformers ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 169.3k（较 11-20 +61）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：J3 ｜ **归属**：J · 数据与训练基建
- **项目详情**：🤗 Transformers: the model-definition framework for state-of-the-art machine learning models in text, vision, audio, and multimodal models, for both inference and training.
- **核心能力特点**：能力拆解：J3 模型底座｜吸收路径：🅰
- **开发环境**：pip / uv / conda（PyPI 包 `transformers`） ｜ **版本要求**：>=3.11.0（✅实测（PyPI requires_python））
- **运行环境 · 系统平台**：Linux、跨平台（OS Independent）、CUDA/ROCm（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（仓库 pyproject.toml 平台分类器））
- **运行环境 · 依赖项**：`huggingface-hub`、`huggingface-hub`、`numpy`、`packaging`、`pyyaml`、`regex`、`safetensors`、`tokenizers`、`tqdm`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 intel/deep-learning-essentials:2026.0.0-devel-ubuntu24.04、intel/deep-learning-essentials:2026.1.2-devel-ubuntu24.04）；镜像含 CUDA 运行时；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：Copyright 2020 The HuggingFace Team. All rights reserved. ｜ <source media="(prefers-color-scheme: dark)" srcset="https://huggingface.co/datasets/huggingface/documentation-images/raw/main/transformers-logo-dark.svg">；PyPI 官方包 transformers 5.24.1（pip/uv 安装）；README 佐证：Copyright 2020 The HuggingFace Team. All rights reserved. ｜ <source media="(prefers-color-scheme: dark)" srcset="https://huggingface.co/datasets/huggingface/documentation-images/raw/main/transformers-logo-dark.svg">（✅README + ✅实测（Dockerfile） + ✅实测（PyPI） + ✅实测（仓库 Dockerfile））

### 3. PyTorch

- **仓库**：https://github.com/pytorch/pytorch ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 105.7k（较 11-20 +38）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：J3 ｜ **归属**：J · 数据与训练基建
- **项目详情**：Tensors and Dynamic neural networks in Python with strong GPU acceleration
- **核心能力特点**：能力拆解：J3｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.11–3.15（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：macOS、Linux、Windows、GPU 加速、CUDA/ROCm（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`build`、`expecttest`、`filelock`、`fsspec`、`hypothesis`、`jinja2`、`lintrunner`、`networkx`、`optree`、`psutil`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 ${BASE_IMAGE}）；镜像含 CUDA 运行时；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：Tensor computation (like NumPy) with strong GPU acceleration ｜ A GPU-Ready Tensor Library（#a-gpu-ready-tensor-library）；README 佐证：Tensor computation (like NumPy) with strong GPU acceleration ｜ A GPU-Ready Tensor Library（#a-gpu-ready-tensor-library）（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 4. Unsloth

- **仓库**：https://github.com/unslothai/unsloth ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 80.2k（较 11-20 +497）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：J3 ｜ **归属**：J · 数据与训练基建
- **项目详情**：Local UI to run and train LLMs and diffusion models. Supports GGUF, MLX, Qwen3.8, DeepSeek-V4.1, MiniMax-H3, Gemma 4, FLUX and more.
- **核心能力特点**：能力拆解：J3 微调提速｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.9,<3.15（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：macOS、Linux、Windows、可自托管、CUDA/ROCm（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`dynamic`、`keywords`、`authors`、`maintainers`、`classifiers`、`s
    # .pyd open on Windows while the Studio requirements re-pin pydantic, and the swap fails.`、`,`、`,
    # CLI commands import studio.backend.*, which imports structlog at module level.`、`,
    # unsloth_cli imports click via commands/start.py; typer stopped supplying it in 0.27.`、`,
    # CA trust store floor: 2026.10.19 removes the distrusted emSign ECC Root CA - G3, and an
    # existing older certifi is upgraded in place by pip install unsloth.`、`accelerate`、`bitsandbytes`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 ${BASE_IMAGE}、nvidia/cuda:${CUDA_VERSION}-cudnn-devel-ubuntu${UBUNTU_VERSION}）；镜像含 CUDA 运行时；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：<td><b>Platform</b></td> ｜ <td><b>Windows (x64 and ARM64)</b></td>；PyPI 官方包 unsloth 2026.11.12（pip/uv 安装）；README 佐证：<td><b>Platform</b></td> ｜ <td><b>Windows (x64 and ARM64)</b></td>（✅README + ✅实测（Dockerfile） + ✅实测（PyPI） + ✅实测（仓库 Dockerfile））

### 5. LLaMA-Factory

- **仓库**：https://github.com/hiyouga/LlamaFactory ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 76.3k（较 11-20 +189）
- **最近更新**：2026-11-25（24 天前，活跃）
- **状态**：改名→hiyouga/LlamaFactory（原 hiyouga/LLaMA-Factory）
- **能力点**：J3 ｜ **归属**：J · 数据与训练基建
- **项目详情**：Unified Efficient Fine-Tuning of 100+ LLMs & VLMs (ACL 2024)
- **核心能力特点**：能力拆解：J3 微调一站式｜吸收路径：🅱🇨🇳
- **开发环境**：pip / uv / conda（Python 包），构建后端 hatchling ｜ **版本要求**：>=3.11.0（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、CUDA/ROCm（✅实测（CI 工作流） + ✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`dynamic`、`authors`、`keywords`、`classifiers`、`torch`、`torchvision`、`torchaudio`、`transformers`、`datasets`、`accelerate`、`accelerate`、`av`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 devices、llamafactory、llamafactory-950-openeuler、llamafactory-950-ubuntu、llamafactory-a2-openeuler）；镜像含 CUDA 运行时；README 佐证：**AMD GPU Cloud (free credits)**: https://github.com/AMD-AIM/AMD_Developers_Notebooks/blob/main/en/AMD_developer_LLaMAFactory_note_en.md ｜ **Documentation (AMD GPU)**: https://rocm.docs.amd.com/projects/ai-developer-hub/en/latest/notebooks/fine_tune/llama_factory_llama3.html；PyPI 官方包 llamafactory 0.9.5（pip/uv 安装）；README 佐证：**AMD GPU Cloud (free credits)**: https://github.com/AMD-AIM/AMD_Developers_Notebooks/blob/main/en/AMD_developer_LLaMAFactory_note_en.md ｜ **Documentation (AMD GPU)**: https://rocm.docs.amd.com/projects/ai-developer-hub/en/latest/notebooks/fine_tune/llama_factory_llama3.html（✅README + ✅实测（Dockerfile） + ✅实测（PyPI） + ✅实测（仓库 compose 文件））

### 6. scikit-learn

- **仓库**：https://github.com/scikit-learn/scikit-learn ｜ **许可**：BSD-3-Clause ｜ **星标**：⭐ 68.5k
- **最近更新**：2026-12-11（8 天前，活跃）
- **状态**：活跃
- **能力点**：J3 ｜ **归属**：J · 数据与训练基建
- **项目详情**：scikit-learn: machine learning in Python
- **核心能力特点**：能力拆解：J3 深度学习基础框架 / 算子：Python 机器学习库，构建在 SciPy 之上，BSD 3-Clause 许可：2007 年作为 Google Summer of Code 项目起步，现由社区维护；依赖 NumPy、SciPy、joblib 等，可用 pip 或 conda 安装，自带测试套件。｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：>=3.12（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：`dynamic`、`maintainers`、`license-files`、`classifiers`、`numpy`、`scipy`、`joblib`、`narwhals`、`threadpoolctl`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：pip install -U scikit-learn ｜ or conda::；README 佐证：pip install -U scikit-learn ｜ conda install -c conda-forge scikit-learn（✅README）

### 7. nanoGPT

- **仓库**：https://github.com/karpathy/nanoGPT ｜ **许可**：MIT ｜ **星标**：⭐ 65.5k
- **最近更新**：2025-11-12（402 天前，停更风险）
- **状态**：停更402天
- **能力点**：J3 ｜ **归属**：J · 数据与训练基建
- **项目详情**：The simplest, fastest repository for training/finetuning medium-sized GPTs.
- **核心能力特点**：能力拆解：J3 深度学习基础框架 / 算子：极简的 GPT 训练/微调代码库（minGPT 的重写，README 自述已显陈旧并被 nanochat 取代）：train.py 在单节点 8 卡上约 4 天复现 GPT-2 124M，也可几分钟内从零训练字符级小模型或微调预训练权重（⚠️ 2025-11 后停更）。｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python ≥3.9（参考下限）；依赖约束 transformers<3、datasets<3、nproc_per_node=8（✅README（依赖版本约束））
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：CUDA/ROCm 加速环境（📘文档）
- **运行环境 · 部署要求**：README 佐证：pip install torch numpy transformers datasets tiktoken wandb tqdm ｜ transformers for huggingface transformers <3 (to load GPT-2 checkpoints)；README 佐证：pip install torch numpy transformers datasets tiktoken wandb tqdm ｜ transformers for huggingface transformers <3 (to load GPT-2 checkpoints)（✅README）

### 8. keras

- **仓库**：https://github.com/keras-team/keras ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 64.5k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：J3 ｜ **归属**：J · 数据与训练基建
- **项目详情**：Deep Learning for humans
- **核心能力特点**：能力拆解：J3 深度学习基础框架 / 算子：多后端深度学习框架：同一套高层 API 可切换 JAX、TensorFlow、PyTorch 后端（OpenVINO 后端仅用于推理），可按模型架构选用更快的后端；支持从笔记本扩展到 GPU/TPU 集群训练，在 TensorFlow 后端下可作为 tf.keras 的直接替代。｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.11；依赖约束 python=3.10（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、CUDA/ROCm、Windows、macOS、纯 CPU 可跑（✅实测（CI 工作流） + ✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`authors`、`license`、`dynamic`、`classifiers`、`absl-py`、`numpy`、`rich`、`namex`、`h5py`、`optree`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：**Datacenter-scale training**: Scale confidently from your laptop to large clusters of GPUs or TPUs. ｜ pip install keras --upgrade；README 佐证：**Datacenter-scale training**: Scale confidently from your laptop to large clusters of GPUs or TPUs. ｜ pip install keras --upgrade（✅README）

### 9. nanochat

- **仓库**：https://github.com/karpathy/nanochat ｜ **许可**：MIT ｜ **星标**：⭐ 61.3k
- **最近更新**：2026-09-07（103 天前）
- **状态**：活跃
- **能力点**：J3 ｜ **归属**：J · 数据与训练基建
- **项目详情**：The best ChatGPT that $100 can buy.
- **核心能力特点**：能力拆解：J3 深度学习基础框架 / 算子：面向单 GPU 节点的极简 LLM 训练实验框架：代码精简易改，覆盖分词、预训练、微调、评测、推理全流程；单个 speedrun 脚本可在 8 卡节点上约 1.5 小时训出 GPT-2 级模型并用 CLI 对话，并维护“达到 GPT-2 水平所需时长”的榜单。｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.10；依赖约束 OMP_NUM_THREADS=1、nproc_per_node=8（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：macOS、CUDA/ROCm（📘文档）
- **运行环境 · 依赖项**：`filelock`、`kernels`、`numpy`、`psutil`、`pyarrow`、`rustbpe`、`tiktoken`、`torch`、`wandb`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：uv sync --extra gpu    # Use for CUDA (A100/H100/etc.) ｜ uv sync --extra gpu --group dev；README 佐证：uv sync --extra gpu    # Use for CUDA (A100/H100/etc.) ｜ uv sync --extra gpu --group dev（✅README）

### 10. DeepSpeed

- **仓库**：https://github.com/deepspeedai/DeepSpeed ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 43.4k（较 11-20 +16）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：C3 J3 ｜ **归属**：J · 数据与训练基建
- **项目详情**：DeepSpeed is a deep learning optimization library that makes distributed training and inference easy, efficient, and effective.
- **核心能力特点**：能力拆解：J3/C3 分布式训练｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：macOS、Linux、GPU 加速、CUDA/ROCm（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`packaging`、`pydantic`、`torch`、CUDA/ROCm 加速环境（✅实测（PyPI requires_dist） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：The meeting is hosted on Zoom and can be joined here（https://zoom-lfx.platform.linuxfoundation.org/meeting/93902569995?password=7d9c4fc9-3efa-4715-88f0-df8a6deb008b）. ｜ <li>[2025/03] <a href="https://github.com/deepspeedai/DeepSpeed/blob/master/blogs/huggingface-tp/README.md">DeepSpeed AutoTP: Automatic Tensor Parallel Training of Hugging Face models</a></li>；PyPI 官方包 deepspeed 0.20.1（pip/uv 安装）；README 佐证：The meeting is hosted on Zoom and can be joined here（https://zoom-lfx.platform.linuxfoundation.org/meeting/93902569995?password=7d9c4fc9-3efa-4715-88f0-df8a6deb008b）. ｜ <li>[2025/03] <a href="https://github.com/deepspeedai/DeepSpeed/blob/master/blogs/huggingface-tp/README.md">DeepSpeed AutoTP: Automatic Tensor Parallel Training of Hugging Face models</a></li>（✅README + ✅实测（PyPI））

### 11. ColossalAI

- **仓库**：https://github.com/hpcaitech/ColossalAI ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 41.4k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：J3 ｜ **归属**：J · 数据与训练基建
- **项目详情**：Making large AI models cheaper, faster and more accessible
- **核心能力特点**：能力拆解：J3 深度学习基础框架 / 算子：面向大模型的分布式训练与推理加速库：官方基准在 Llama 类模型上组合零冗余数据并行与张量、流水线并行，覆盖 70 亿与 700 亿参数级模型；配套 8 位浮点混合精度训练、Colossal-Inference 推理加速与 Open-Sora 视频生成方案。｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 12. jax

- **仓库**：https://github.com/jax-ml/jax ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 36.8k
- **最近更新**：2026-12-17（2 天前，活跃）
- **状态**：活跃
- **能力点**：J3 ｜ **归属**：J · 数据与训练基建
- **项目详情**：Composable transformations of Python+NumPy programs: differentiate, vectorize, JIT to GPU/TPU, and more
- **核心能力特点**：能力拆解：J3 深度学习基础框架 / 算子：可组合变换的数值计算库：提供自动微分、即时编译与自动向量化等函数变换，并借编译器把 NumPy 程序扩展到 TPU、GPU 等加速器。｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 13. flash-attention

- **仓库**：https://github.com/Dao-AILab/flash-attention ｜ **许可**：BSD-3-Clause ｜ **星标**：⭐ 25.3k（较 11-20 +25）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：研究档案型（权重在 HF/官方服务迭代，非退场）
- **能力点**：J3 ｜ **归属**：J · 数据与训练基建
- **项目详情**：Fast and memory-efficient exact attention
- **核心能力特点**：能力拆解：J3 算子｜吸收路径：🅰
- **历史体检结论**：版本迭代在 release，本仓长期无提交属正常
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.10–3.13；依赖约束 CUDA>=12.3.、MAX_JOBS=4（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、CUDA/ROCm（✅实测（CI 工作流） + ✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：CUDA/ROCm 加速环境（📘文档）
- **运行环境 · 部署要求**：README 佐证：FlashAttention: Fast and Memory-Efficient Exact Attention with IO-Awareness** ｜ FlashAttention-3 is optimized for Hopper GPUs (e.g. H100).；README 佐证：FlashAttention: Fast and Memory-Efficient Exact Attention with IO-Awareness** ｜ FlashAttention-3 is optimized for Hopper GPUs (e.g. H100).（✅README）

### 14. verl

- **仓库**：https://github.com/verl-project/verl ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 24.6k
- **最近更新**：2026-12-17（2 天前，活跃）
- **状态**：活跃
- **能力点**：C3 J1 J3 ｜ **归属**：J · 数据与训练基建
- **项目详情**：verl/HybridFlow: A Flexible and Efficient RL Post-Training Framework
- **核心能力特点**：能力拆解：J3 深度学习基础框架 / 算子：强化学习后训练框架：以混合控制器编程模型表达 GRPO、PPO 等训练数据流，把计算与数据依赖解耦，可对接现有训练与推理框架并支持灵活的设备映射。 / C3 PD 分离与分布式推理 / J1 合成数据 / 蒸馏数据生成｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 15. peft

- **仓库**：https://github.com/huggingface/peft ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 21.9k（较 11-20 +12）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：J3 ｜ **归属**：J · 数据与训练基建
- **项目详情**：🤗 PEFT: State-of-the-art Parameter-Efficient Fine-Tuning.
- **核心能力特点**：能力拆解：J3 LoRA 系｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：>=3.11.0；依赖约束 numpy>=1.17、packaging>=20.0、torch>=2.6.0（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：macOS、Linux、跨平台（OS Independent）、CUDA/ROCm（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（仓库 pyproject.toml 平台分类器））
- **运行环境 · 依赖项**：`numpy>=1.17`、`packaging>=20.0`、`psutil`、`pyyaml`、`torch>=2.6.0`、`transformers>=5.6.0`、`tqdm`、`accelerate>=0.21.0`、`safetensors`、`huggingface_hub>=0.25.0`、`accelerate`、`huggingface_hub`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 continuumio/miniconda3:latest、nvcr.io/nvidia/pytorch:26.01-py3）；镜像含 CUDA 运行时；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：Copyright 2023 The HuggingFace Team. All rights reserved. ｜ pip install peft；PyPI 官方包 peft 0.22.0（pip/uv 安装）；README 佐证：Copyright 2023 The HuggingFace Team. All rights reserved. ｜ pip install peft（✅README + ✅实测（Dockerfile） + ✅实测（PyPI） + ✅实测（仓库 Dockerfile））

### 16. Megatron-LM

- **仓库**：https://github.com/NVIDIA/Megatron-LM ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 18.5k（较 11-20 +38）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：J3 ｜ **归属**：J · 数据与训练基建
- **项目详情**：Ongoing research training transformer models at scale
- **核心能力特点**：能力拆解：J3 大规模预训练｜吸收路径：🅳
- **开发环境**：pip / uv / conda（Python 包），构建后端 hatchling ｜ **版本要求**：>=3.12；依赖约束 MAX_JOBS=4（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、CUDA/ROCm（✅实测（CI 工作流） + ✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`dynamic`、`license`、`authors`、`maintainers`、`keywords`、`classifiers`、`torch`、`numpy`、`packaging`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 $FROM_IMAGE_NAME、${FROM_IMAGE_NAME}）；镜像含 CUDA 运行时；README 佐证：<h4>GPU-optimized library for training transformer models at scale</h4> ｜ uv pip install megatron-core；README 佐证：<h4>GPU-optimized library for training transformer models at scale</h4> ｜ uv pip install megatron-core（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 17. ms-swift

- **仓库**：https://github.com/modelscope/ms-swift ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 16.2k（较 11-20 +43）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：J3 ｜ **归属**：J · 数据与训练基建
- **项目详情**：Use PEFT or Full-parameter to CPT/SFT/DPO/GRPO 600+ LLMs (Qwen3.8, DeepSeek-V4, GLM-5.1, InternLM3, Llama4, ...) and 300+ MLLMs (Qwen3-VL, Qwen3-Omni, InternVL3.5, Ovis2.5, GLM5.3, Gemma4, Llava, Phi4, ...) (AAAI 2025).
- **核心能力特点**：能力拆解：J3 微调（魔搭）｜吸收路径：🅰🇨🇳
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：>=3.9.0；依赖约束 NPROC_PER_NODE=8、NPROC_PER_NODE=2、CUDA_VISIBLE_DEVICES=0（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、跨平台（OS Independent）、CUDA/ROCm（✅实测（CI 矩阵） + ✅实测（仓库 pyproject.toml 平台分类器） + 📘文档）
- **运行环境 · 依赖项**：`PyYAML`、`datasets`、`modelscope`、`peft`、`simplejson`、`sortedcontainers`、`transformers`、`trl`、CUDA/ROCm 加速环境（✅实测（PyPI requires_dist） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：pip install ms-swift -U ｜ pip install uv；PyPI 官方包 ms-swift 4.6.1（pip/uv 安装）；README 佐证：pip install ms-swift -U ｜ uv pip install ms-swift -U --torch-backend=auto（✅README + ✅实测（PyPI））

### 18. kubeflow

- **仓库**：https://github.com/kubeflow/kubeflow ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 16.0k
- **最近更新**：2026-09-30（80 天前）
- **状态**：活跃
- **能力点**：J3 ｜ **归属**：J · 数据与训练基建
- **项目详情**：The Cloud Native AI Platform
- **核心能力特点**：能力拆解：J3 深度学习基础框架 / 算子：Kubernetes 原生 AI 平台：由多个模块化子项目组成，覆盖数据与训练等负载，本仓库本身主要作为子项目入口与共享项目元数据。｜吸收路径：🔖选型参考
- **开发环境**：（仓库无语言元数据，以官方仓库声明为准） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Kubernetes（✅实测（GitHub topics））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 19. axolotl

- **仓库**：https://github.com/axolotl-ai-cloud/axolotl ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 12.8k（较 11-20 +13）
- **最近更新**：2026-11-25（24 天前，活跃）
- **状态**：活跃
- **能力点**：J3 ｜ **归属**：J · 数据与训练基建
- **项目详情**：Go ahead and axolotl questions
- **核心能力特点**：能力拆解：J3 YAML 微调｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.12；依赖约束 torch==2.14.0、templateId=311（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、CUDA/ROCm、容器化（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`dynamic`、`torch`、`packaging`、`huggingface_hub`、`peft`、`tokenizers`、`transformers`、`accelerate`、`datasets`、`trl`、`PyYAML`、`accelerate`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 axolotl）；镜像含 CUDA 运行时；README 佐证：**Flexible Dataset Handling**: Load from local, HuggingFace, and cloud (S3, Azure, GCP, OCI) datasets. ｜ **Cloud Ready**: We ship Docker images（https://hub.docker.com/u/axolotlai） and also PyPI packages（https://pypi.org/project/axolotl/） for use on cloud platforms and local hardware.；PyPI 官方包 axolotl 0.21.1（pip/uv 安装）；README 佐证：**Flexible Dataset Handling**: Load from local, HuggingFace, and cloud (S3, Azure, GCP, OCI) datasets. ｜ **Cloud Ready**: We ship Docker images（https://hub.docker.com/u/axolotlai） and also PyPI packages（https://pypi.org/project/axolotl/） for use on cloud platforms and local hardware.（✅README + ✅实测（Dockerfile） + ✅实测（PyPI） + ✅实测（仓库 compose 文件））

### 20. OpenRLHF

- **仓库**：https://github.com/OpenRLHF/OpenRLHF ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 10.2k
- **最近更新**：2026-11-27（22 天前，活跃）
- **状态**：活跃
- **能力点**：J3 ｜ **归属**：J · 数据与训练基建
- **项目详情**：An Easy-to-use, Scalable and High-performance Agentic RL Framework based on Ray (PPO & DAPO & REINFORCE++ & VLM & TIS & vLLM & Ray & Async RL)
- **核心能力特点**：能力拆解：J3 深度学习框架：易用可扩展的高性能 Agentic RL 训练框架｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.11（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、CUDA/ROCm、容器化（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`accelerate`、`aiohttp`、`bitsandbytes`、`datasets`、`deepspeed`、`einops`、`grpcio`、`huggingface_hub`、`isort`、`jsonlines`、`deepspeed`、`grpcio`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 nvidia/cuda:13.0.2-cudnn-devel-ubuntu24.04）；镜像含 CUDA 运行时；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：OpenRLHF is **the first RLHF framework** built on Ray + vLLM distributed architecture, orchestrating multiple components across GPUs efficiently: ｜ Hybrid Engine Scheduling**: All models and vLLM engines can share GPU resources—minimizing idle time and maximizing GPU utilization. This allows running full RLHF pipelines on limited hardware.；PyPI 官方包 openrlhf 0.12.0（pip/uv 安装）；README 佐证：OpenRLHF is **the first RLHF framework** built on Ray + vLLM distributed architecture, orchestrating multiple components across GPUs efficiently: ｜ Hybrid Engine Scheduling**: All models and vLLM engines can share GPU resources—minimizing idle time and maximizing GPU utilization. This allows running full RLHF pipelines on limited hardware.（✅README + ✅实测（Dockerfile） + ✅实测（PyPI） + ✅实测（仓库 Dockerfile））

### 21. interpret

- **仓库**：https://github.com/interpretml/interpret ｜ **许可**：MIT ｜ **星标**：⭐ 7.0k
- **最近更新**：2026-12-07（12 天前，活跃）
- **状态**：活跃
- **能力点**：J3 ｜ **归属**：J · 数据与训练基建
- **项目详情**：Fit interpretable models. Explain blackbox machine learning.
- **核心能力特点**：能力拆解：J3 深度学习基础框架 / 算子：可解释机器学习库 InterpretML：训练玻璃箱模型 EBM（广义可加模型 + 梯度提升 + 自动交互检测），对黑箱模型做 SHAP、LIME 等全局/局部解释，另有差分隐私版 EBM，服务模型调试与合规场景｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.10–3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、CUDA/ROCm、Windows（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`accessible-pygments`、`alabaster`、`asttokens`、`attrs`、`babel`、`beautifulsoup4`、`certifi`、`charset-normalizer`、`click`、`comm`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 python:3.10-slim-bookworm）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：Python 3.10+ | Linux, Mac, Windows ｜ pip install interpret；README 佐证：Python 3.10+ | Linux, Mac, Windows ｜ pip install interpret（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 22. rllm

- **仓库**：https://github.com/rllm-org/rllm ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 5.9k
- **最近更新**：2026-11-25（24 天前，活跃）
- **状态**：活跃
- **能力点**：J3 ｜ **归属**：J · 数据与训练基建
- **项目详情**：Democratizing Reinforcement Learning for LLMs
- **核心能力特点**：能力拆解：J3 深度学习框架：面向 LLM 的强化学习框架（Ray 后端）｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.10（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`authors`、`classifiers`、`license`、`rllm-model-gateway`、`click`、`rich`、`simple-term-menu`、`pydantic`、`PyYAML`、`openai`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 verlai/verl:vllm011.latest）；镜像含 CUDA 运行时；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：**Multiple training backends, one API.** verl (distributed multi-GPU), tinker (single-machine), fireworks (Fireworks platform). Switch with one flag. ｜ uv pip install "rllm @ git+https://github.com/rllm-org/rllm.git"；README 佐证：**Multiple training backends, one API.** verl (distributed multi-GPU), tinker (single-machine), fireworks (Fireworks platform). Switch with one flag. ｜ uv pip install "rllm @ git+https://github.com/rllm-org/rllm.git"（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 23. torchtune

- **仓库**：https://github.com/meta-pytorch/torchtune ｜ **许可**：BSD-3-Clause ｜ **星标**：⭐ 5.8k（较 11-20 +6）
- **最近更新**：2026-11-19（30 天前，活跃）
- **状态**：改名→meta-pytorch/torchtune（原 pytorch/torchtune）
- **能力点**：J3 ｜ **归属**：J · 数据与训练基建
- **项目详情**：PyTorch native post-training library
- **核心能力特点**：能力拆解：J3 原生微调｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.9（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、CUDA/ROCm（✅实测（CI 工作流） + ✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`license`、`authors`、`keywords`、`dynamic`、`torchdata`、`datasets`、`Pillow`、`blobfile`、`huggingface_hub`、`torchdata`、CUDA/ROCm 加速环境（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：!Integration Tests（https://github.com/pytorch/torchtune/actions/workflows/gpu_test.yaml/badge.svg） ｜ Best-in-class memory efficiency, performance improvements, and scaling, utilizing the latest PyTorch APIs；PyPI 官方包 torchtune 0.6.1（pip/uv 安装）；README 佐证：!Integration Tests（https://github.com/pytorch/torchtune/actions/workflows/gpu_test.yaml/badge.svg） ｜ Best-in-class memory efficiency, performance improvements, and scaling, utilizing the latest PyTorch APIs（✅README + ✅实测（PyPI））

### 24. xtuner

- **仓库**：https://github.com/InternLM/xtuner ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 5.2k（较 11-20 -2）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：J3 ｜ **归属**：J · 数据与训练基建
- **项目详情**：A Next-Generation Training Engine Built for Ultra-Large MoE Models
- **核心能力特点**：能力拆解：J3 微调｜吸收路径：🅰🇨🇳
- **开发环境**：pip / uv / conda（Python 包），构建后端 hatchling ｜ **版本要求**：>=3.10（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、CUDA/ROCm（✅实测（CI 工作流） + ✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`dynamic`、`license`、`authors`、`keywords`、`classifiers`、`astor`、`bitsandbytes`、`datasets`、`einops`、`loguru`、`bitsandbytes`、`datasets`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 ${BASE_IMAGE}）；镜像含 CUDA 运行时；README 佐证：**Memory-efficient design:** Train 200B MoE models on 64k sequence lengths without sequence parallelism through advanced memory optimization techniques ｜ Model    |  GPU(FP8) | GPU(BF16)| NPU(BF16) |；PyPI 官方包 xtuner 0.2.0（pip/uv 安装）；README 佐证：**Memory-efficient design:** Train 200B MoE models on 64k sequence lengths without sequence parallelism through advanced memory optimization techniques ｜ Model    |  GPU(FP8) | GPU(BF16)| NPU(BF16) |（✅README + ✅实测（Dockerfile） + ✅实测（PyPI） + ✅实测（仓库 Dockerfile））

### 25. FedML

- **仓库**：https://github.com/FedML-AI/FedML ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 4.1k
- **最近更新**：2026-11-12（37 天前）
- **状态**：活跃
- **能力点**：I1 J3 ｜ **归属**：J · 数据与训练基建
- **项目详情**：FEDML - The unified and scalable ML library for large-scale distributed training, model serving, and federated learning. FEDML Launch, a cross-cloud scheduler, further enables running any AI jobs on any GPU cloud or on-premise cluster. Built on this library, TensorOpera AI (https://TensorOpera.ai) is your generative AI…
- **核心能力特点**：能力拆解：J3 深度学习基础框架 / 算子：分布式与联邦学习库：把训练、部署与跨机构协同训练统一到一套接口，支持跨云与边缘调度。 / I1 PII 脱敏 / 敏感信息过滤｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.6–3.9（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`junit:junit:4.13.2`、`androidx.appcompat:appcompat:1.5.0`、`androidx.constraintlayout:constraintlayout:2.1.4`、`com.google.code.gson:gson:2.9.0`、`androidx.legacy:legacy-support-v4:1.0.0`、`com.google.android.material:material:1.6.1`、`androidx.cardview:cardview:1.0.0`、`com.squareup.okhttp3:okhttp:4.11.0`、`com.squareup.retrofit2:retrofit:2.9.0`、`com.squareup.retrofit2:converter-gson:2.9.0`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：Backed by TensorOpera AI: Your Generative AI Platform at Scale (https://TensorOpera.ai) ｜ **TensorOpera® Deploy** is a model serving platform for high scalability and low latency.；README 佐证：Backed by TensorOpera AI: Your Generative AI Platform at Scale (https://TensorOpera.ai) ｜ **TensorOpera® Deploy** is a model serving platform for high scalability and low latency.（✅README）

### 26. big_vision

- **仓库**：https://github.com/google-research/big_vision ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 3.6k
- **最近更新**：2026-12-03（16 天前，活跃）
- **状态**：活跃
- **能力点**：J3 ｜ **归属**：J · 数据与训练基建
- **项目详情**：Official codebase used to develop Vision Transformer, SigLIP, MLP-Mixer, LiT and more.
- **核心能力特点**：能力拆解：J3 深度学习基础框架 / 算子：大规模视觉模型训练代码库：基于 JAX 与 Flax 及 tf.data 输入管线，可从单核扩展到多核 TPU 集群，承载 ViT、SigLIP、MLP-Mixer 等研究项目。｜吸收路径：🅳读源码
- **开发环境**：Jupyter / Python 内核 ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 27. PARL

- **仓库**：https://github.com/PaddlePaddle/PARL ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 3.5k
- **最近更新**：2026-11-02（47 天前）
- **状态**：活跃
- **能力点**：J3 ｜ **归属**：J · 数据与训练基建
- **项目详情**：A high-performance distributed training framework for Reinforcement Learning
- **核心能力特点**：能力拆解：J3 深度学习框架：高性能分布式强化学习训练框架｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.8–3.9；依赖约束 termcolor>=1.1.0（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、跨平台（OS Independent）（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（仓库 pyproject.toml 平台分类器））
- **运行环境 · 依赖项**：`termcolor>=1.1.0`、`pyzmq==18.1.1; python_version<`、`,
        `、`3.9`、`3`、`cloudpickle`、`flask`、`grpcio`、`protobuf`、`psutil`、`pyzmq`、`scipy`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 nvidia/cuda:9.2-cudnn7-devel-ubuntu16.04、parl/parl-test:2.1-cuda10.1-v0.2）；镜像含 CUDA 运行时；PyPI 官方包 parl 2.2.1（pip/uv 安装）（✅实测（Dockerfile） + ✅实测（PyPI） + ✅实测（仓库 Dockerfile））

### 28. reflexion

- **仓库**：https://github.com/noahshinn/reflexion ｜ **许可**：MIT ｜ **星标**：⭐ 3.4k
- **最近更新**：2025-01-14（704 天前，停更风险）
- **状态**：停更704天
- **能力点**：J3 ｜ **归属**：J · 数据与训练基建
- **项目详情**：[NeurIPS 2023] Reflexion: Language Agents with Verbal Reinforcement Learning
- **核心能力特点**：能力拆解：J3 深度学习框架：Reflexion 论文官方实现（语言反馈强化）｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：`jsonlines`、`openai`、`datasets`、`tenacity`、`astunparse`、`torch`、`xformers`、`transformers`、`accelerate`、`tqdm`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：pip install -r requirements.txt ｜ 3. Set OPENAI_API_KEY environment variable to your OpenAI API key:；需配置 API Key/环境变量；README 佐证：pip install -r requirements.txt ｜ 3. Set OPENAI_API_KEY environment variable to your OpenAI API key:（✅README + 📘文档）

### 29. picotron

- **仓库**：https://github.com/huggingface/picotron ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 2.4k
- **最近更新**：2025-08-26（480 天前，停更风险）
- **状态**：停更480天
- **能力点**：J3 ｜ **归属**：J · 数据与训练基建
- **项目详情**：Minimalistic 4D-parallelism distributed training framework for education purpose
- **核心能力特点**：能力拆解：J3 深度学习框架：极简 4D 并行分布式训练框架｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：`torch`、`triton`、`numpy`、`datasets`、`transformers`、`flash-attn`、`wandb`、`huggingface_hub`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：Picotron tutorial (codebase)（https://github.com/huggingface/picotron_tutorial） 👷🏻‍♂️ ｜ pip install -e .；README 佐证：Picotron tutorial (codebase)（https://github.com/huggingface/picotron_tutorial） 👷🏻‍♂️ ｜ pip install -e .（✅README）

### 30. Agent-R1

- **仓库**：https://github.com/AgentR1/Agent-R1 ｜ **许可**：MIT ｜ **星标**：⭐ 1.7k
- **最近更新**：2026-11-23（26 天前，活跃）
- **状态**：活跃
- **能力点**：J3 ｜ **归属**：J · 数据与训练基建
- **项目详情**：Agent-R1: Training Powerful LLM Agents with End-to-End Reinforcement Learning
- **核心能力特点**：能力拆解：J3 深度学习框架：端到端强化学习训练 LLM Agent｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.11（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`mkdocs`、`mkdocs-material`、`pymdown-extensions`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：pip install modelscope；README 佐证：pip install modelscope（✅README）

### 31. verl-omni

- **仓库**：https://github.com/verl-project/verl-omni ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 1.6k
- **最近更新**：2026-11-28（21 天前，活跃）
- **状态**：活跃
- **能力点**：J3 ｜ **归属**：J · 数据与训练基建
- **项目详情**：Multimodal RL training framework for diffusion & omni models
- **核心能力特点**：能力拆解：J3 深度学习框架：多模态与扩散模型的 RL 训练框架｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.11（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、CUDA/ROCm（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：`dynamic`、`license`、`readme`、`accelerate`、`cachetools`、`codetiming`、`datasets`、`diffusers`、`dill`、`hydra-core`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 ${BASE_IMAGE}、nvidia/cuda:13.0.2-cudnn-devel-ubuntu${UBUNTU_VERSION}）；镜像含 CUDA 运行时；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）（✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 32. ReCall

- **仓库**：https://github.com/Agent-RL/ReCall ｜ **许可**：MIT ｜ **星标**：⭐ 1.4k
- **最近更新**：2025-05-16（582 天前，停更风险）
- **状态**：停更582天
- **能力点**：J3 ｜ **归属**：J · 数据与训练基建
- **项目详情**：ReSearch: Learning to Reason with Search for LLMs via Reinforcement Learning & ReCall: Learning to Reason with Tool Call for LLMs via Reinforcement Learning
- **核心能力特点**：能力拆解：J3 深度学习框架：强化学习 + 搜索的学习范式｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：CUDA/ROCm（📘文档）
- **运行环境 · 依赖项**：`accelerate`、`codetiming`、`datasets`、`dill`、`hydra-core`、`numpy`、`pandas`、`peft`、`pyarrow>=15.0.0`、`pybind11`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：**[2025-03-27]** 🤗 We release our trained *ReSearch* models on Hugging Face（https://huggingface.co/collections/agentrl/research-67e506a0311bea06dc54878b）, please check it out! ｜ We recommend using conda to manage the environment. First create a conda environment and activate it.；README 佐证：**[2025-03-27]** 🤗 We release our trained *ReSearch* models on Hugging Face（https://huggingface.co/collections/agentrl/research-67e506a0311bea06dc54878b）, please check it out! ｜ We recommend using conda to manage the environment. First create a conda environment and activate it.（✅README）

### 33. labs-molt

- **仓库**：https://github.com/NVIDIA-NeMo/labs-molt ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 1.4k
- **最近更新**：2026-11-27（22 天前，活跃）
- **状态**：活跃
- **能力点**：J3 ｜ **归属**：J · 数据与训练基建
- **项目详情**：A scalable, agentic-first, and HuggingFace-native RL framework for research (9k lines).
- **核心能力特点**：能力拆解：J3 深度学习框架：可扩展、Agent 优先的 RL 训练框架（NeMo）｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.10；依赖约束 torch==2.14.0、nproc_per_node=8、SKIP_BUILD=1（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、CUDA/ROCm、容器化（✅实测（CI 工作流） + ✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`accelerate`、`aiohttp`、`datasets`、`dion`、`einops`、`grpcio`、`huggingface_hub`、`jsonlines`、`optree`、`packaging`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 ${BASE_IMAGE}）；镜像含 CUDA 运行时；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：dockerfile/Dockerfile bakes the whole CUDA 13 stack (torch 2.14, vLLM, TransformerEngine, flash-attn, ｜ docker build -f dockerfile/Dockerfile -t hijkzzz/molt:latest .  # to change the CUDA / vLLM / AutoModel pins；README 佐证：dockerfile/Dockerfile bakes the whole CUDA 13 stack (torch 2.14, vLLM, TransformerEngine, flash-attn, ｜ docker build -f dockerfile/Dockerfile -t hijkzzz/molt:latest .  # to change the CUDA / vLLM / AutoModel pins（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 34. halo

- **仓库**：https://github.com/whitecircle/halo ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 1.3k
- **最近更新**：2026-11-27（22 天前，活跃）
- **状态**：活跃
- **能力点**：J3 ｜ **归属**：J · 数据与训练基建
- **项目详情**：Halo is an open-source framework built by White Circle for training large language and multimodal models
- **核心能力特点**：能力拆解：J3 深度学习框架：开源训练框架（并行 + 稳定性）｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包），构建后端 hatchling ｜ **版本要求**：>=3.12,<3.13；依赖约束 nproc_per_node=8（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、CUDA/ROCm、容器化（✅实测（CI 工作流） + ✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`license-files`、`authors`、`classifiers`、`accelerate`、`backoff`、`bitsandbytes`、`boto3`、`causal-conv1d`、`clearml`、`click`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 ${BASE_IMAGE}、lmsysorg/sglang:v${SGLANG_VERSION}）；镜像含 CUDA 运行时；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：**2026-08-20 — Halo 1.0.0.** First public release: EP / CP / TP / ETP on native HuggingFace models, 15 MoE ｜ docker run line that starts the container.；README 佐证：**2026-08-20 — Halo 1.0.0.** First public release: EP / CP / TP / ETP on native HuggingFace models, 15 MoE ｜ docker run line that starts the container.（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 35. TTRL

- **仓库**：https://github.com/PRIME-RL/TTRL ｜ **许可**：MIT ｜ **星标**：⭐ 1.1k
- **最近更新**：2026-04-15（248 天前，停更风险）
- **状态**：停更248天
- **能力点**：J3 ｜ **归属**：J · 数据与训练基建
- **项目详情**：[NeurIPS 2025] TTRL: Test-Time Reinforcement Learning
- **核心能力特点**：能力拆解：J3 深度学习框架：测试时强化学习（TTRL）｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python ≥3.9（参考下限）；依赖约束 python==3.10（✅README（依赖版本约束））
- **运行环境 · 系统平台**：Linux、CUDA/ROCm（✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`recommonmark`、`myst_parser`、`sphinx-markdown-tables`、`sphinx-rtd-theme`、`tokenizers`、CUDA/ROCm 加速环境（✅实测（仓库开发依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 763104351884.dkr.ecr.us-east-1.amazonaws.com/huggingface-pytorch-training:2.1.0-transformers4.36.0-gpu-py310-cu121-ubuntu20.04、docker.io/haibinlin/verl:v0.0.5-th2.4.0-cu124-base）；镜像含 CUDA 运行时；README 佐证：conda create -n ttrl python==3.10 ｜ conda activate ttrl；README 佐证：conda create -n ttrl python==3.10 ｜ conda activate ttrl（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

<a id="grp-serve"></a>
## 模型竞技与智能路由（14 项）

> 「选谁来做」的一类：评测竞技场、幻觉与 Agent 排行榜，以及按任务路由模型的网关。对应《能力索引》**能力编号 J4 模型竞技与智能路由**。**选型要点**：评测用统一 harness（lm-evaluation-harness / OpenCompass）与竞技场（FastChat）；路由看 llm-d / TokenRouter；**路由策略要独立于推理服务**，否则服务升级会被拖住。

### 1. FastChat

- **仓库**：https://github.com/lm-sys/FastChat ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 39.5k（较 11-20 +1）
- **最近更新**：2026-05-01（232 天前，停更风险）
- **状态**：停更232天 ｜ ⚠️ 维持
- **能力点**：J4 ｜ **归属**：J · 数据与训练基建
- **项目详情**：An open platform for training, serving, and evaluating large language models. Release repo for Vicuna and Chatbot Arena.
- **核心能力特点**：能力拆解：J4 竞技平台引擎/多模型服务｜吸收路径：🅱
- **历史体检结论**：**Arena 平台的引擎地位已被接管**，评测位让给 OpenCompass / lm-evaluation-harness
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.8（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：`classifiers`、`aiohttp`、`fastapi`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 fastchat-api-server、fastchat-controller、fastchat-model-worker、huggingface）；镜像含 CUDA 运行时；README 佐证：FastChat is an open platform for training, serving, and evaluating large language model based chatbots. ｜ Model Weights（#model-weights）；README 佐证：FastChat is an open platform for training, serving, and evaluating large language model based chatbots. ｜ Model Weights（#model-weights）（✅README + ✅实测（Dockerfile） + ✅实测（仓库 compose 文件））

### 2. ClawRouter

- **仓库**：https://github.com/BlockRunAI/ClawRouter ｜ **许可**：MIT ｜ **星标**：⭐ 6.7k
- **最近更新**：2026-11-28（21 天前，活跃）
- **状态**：活跃
- **能力点**：J4 ｜ **归属**：J · 数据与训练基建
- **项目详情**：The agent-native LLM router for autonomous agents. Every frontier model behind one wallet, <1ms local routing, USDC payments on Base & Solana via x402.
- **核心能力特点**：能力拆解：J4 模型竞技与智能路由：面向自治 Agent 的按任务计费路由｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：pnpm 11.3.0（✅实测（仓库 package.json packageManager））
- **运行环境 · 系统平台**：macOS、Linux（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`@noble/curves`、`@noble/hashes`、`@scure/bip39`、`react`、`react-dom`、`yaml`（✅实测（仓库 package.json dependencies））
- **运行环境 · 部署要求**：README 佐证：<em>Pay however you like: <strong>credit card</strong> — sign up at <a href="https://user.blockrun.ai"><strong>user.blockrun.ai</strong></a>, top up, mint an API key<br> ｜ Every other LLM router was built for **human developers** — create an account, get an API key, pick a model from a dashboard, pay with a credit card.；需配置 API Key/环境变量；README 佐证：<em>Pay however you like: <strong>credit card</strong> — sign up at <a href="https://user.blockrun.ai"><strong>user.blockrun.ai</strong></a>, top up, mint an API key<br> ｜ Every other LLM router was built for **human developers** — create an account, get an API key, pick a model from a dashboard, pay with a credit card.（✅README + 📘文档）

### 3. chinese-llm-benchmark

- **仓库**：https://github.com/jeinlee1991/chinese-llm-benchmark ｜ **许可**：未检出 ｜ **星标**：⭐ 6.5k
- **最近更新**：2026-12-08（11 天前，活跃）
- **状态**：活跃
- **能力点**：J4 ｜ **归属**：J · 数据与训练基建
- **项目详情**：非线智能 NoneLinear - ReLE评测：中文AI大模型能力评测（持续更新）：目前已囊括374个大模型，覆盖chatgpt、gpt-5.4、谷歌gemini-3.1-pro、Claude-4.6、文心ERNIE-X1.1、ERNIE-5.0、qwen3.6-max、qwen3.6-plus、百川、讯飞星火、商汤senseChat等商用模型， 以及step3.5-flash、kimi-k2.6、ernie4.5、MiniMax-M2.7、deepseek-v4、Qwen3.6、llama4、智谱GLM-5.1、MiMo-V2、LongCat、gemma4、mistral等开源大模型。不仅提供排行榜，也提供规模超200万的大模型…
- **核心能力特点**：能力拆解：J4 模型竞技与智能路由：中文大模型能力评测榜单 ReLE：覆盖 400+ 商用与开源模型，按教育、医疗、金融、法律、推理、指令遵从、Agent 工具调用等约 300 个细分维度打分，附 200 万条缺陷库用于选型与短板分析｜吸收路径：🔖选型参考
- **开发环境**：（仓库无语言元数据，以官方仓库声明为准） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：api_key = "<your api key>" # 获取https://nonelinear.com/static/apikey.html ｜ client = OpenAI(api_key=api_key, base_url=base_url)；需配置 API Key/环境变量；README 佐证：api_key = "<your api key>" # 获取https://nonelinear.com/static/apikey.html ｜ client = OpenAI(api_key=api_key, base_url=base_url)（✅README + 📘文档）

### 4. RouteLLM

- **仓库**：https://github.com/lm-sys/RouteLLM ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 5.7k（较 11-20 +23）
- **最近更新**：2024-08-10（861 天前，停更风险）
- **状态**：停更861天
- **能力点**：J4 ｜ **归属**：J · 数据与训练基建
- **项目详情**：A framework for serving and evaluating LLM routers - save LLM costs without compromising quality
- **核心能力特点**：能力拆解：J4 成本-质量路由｜吸收路径：🅳
- **开发环境**：pip / uv / conda（PyPI 包 `routellm`） ｜ **版本要求**：Python 3.x（✅实测（GitHub Actions 工作流版本矩阵））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`classifiers`、`importlib-metadata; python_version`、`,`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：pip install "routellm[serve,eval]" ｜ pip install -e .[serve,eval]；PyPI 官方包 routellm 0.2.0（pip/uv 安装）；需配置 API Key/环境变量；README 佐证：pip install "routellm[serve,eval]" ｜ pip install -e .[serve,eval]（✅README + ✅实测（PyPI） + 📘文档）

### 5. all-agentic-architectures

- **仓库**：https://github.com/FareedKhan-dev/all-agentic-architectures ｜ **许可**：MIT ｜ **星标**：⭐ 4.8k
- **最近更新**：2026-11-16（33 天前）
- **状态**：活跃
- **能力点**：J4 ｜ **归属**：J · 数据与训练基建
- **项目详情**：35 production-grade agentic AI architectures (Reflexion, LATS, GraphRAG, MemGPT, Voyager, BrowserAgent, ...) — a Python library and runnable textbook with multi-provider LLM support and a 17-task benc
- **核心能力特点**：能力拆解：J4 模型竞技与智能路由：35 种生产级 Agent 架构对照集｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包），构建后端 hatchling ｜ **版本要求**：>=3.10（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、Windows、macOS（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`license`、`keywords`、`authors`、`classifiers`、`langchain-core`、`langchain`、`langgraph`、`langsmith`、`pydantic`、`pydantic-settings`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 aa_net、app、neo4j、neo4j_data、neo4j_logs）；README 佐证：pip install "agentic-architectures[nebius,mcp]" ｜ .venv\Scripts\activate              # Windows；需配置 API Key/环境变量；README 佐证：pip install "agentic-architectures[nebius,mcp]" ｜ .venv\Scripts\activate              # Windows（✅README + ✅实测（仓库 compose 文件） + 📘文档）

### 6. mteb

- **仓库**：https://github.com/embeddings-benchmark/mteb ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 3.5k
- **最近更新**：2026-12-13（6 天前，活跃）
- **状态**：活跃
- **能力点**：A13 J4 ｜ **归属**：J · 数据与训练基建
- **项目详情**：MTEB: State-of-the-art evaluation of embeddings across languages and modalities
- **核心能力特点**：能力拆解：J4 模型竞技与智能路由：嵌入检索评测套件：统一跑多语言多任务的检索、分类与聚类基准，附榜单与命令行，便于横向比模型。 / A13 评测 harness｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.11–3.15（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 base、data）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：<a href="https://huggingface.co/spaces/mteb/leaderboard">Leaderboard</a> | ｜ pip install mteb；README 佐证：<a href="https://huggingface.co/spaces/mteb/leaderboard">Leaderboard</a> | ｜ pip install mteb（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 7. hallucination-leaderboard

- **仓库**：https://github.com/vectara/hallucination-leaderboard ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 3.3k
- **最近更新**：2026-11-24（25 天前，活跃）
- **状态**：活跃
- **能力点**：J4 ｜ **归属**：J · 数据与训练基建
- **项目详情**：Leaderboard Comparing LLM Performance at Producing Hallucinations when Summarizing Short Documents
- **核心能力特点**：能力拆解：J4 模型竞技与智能路由：模型幻觉率排行榜｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python ≥3.9（参考下限）；依赖约束 obId=30000023（✅README（依赖版本约束））
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：Feel free to check out the interactive hallucination leaderboard（https://huggingface.co/spaces/vectara/leaderboard） on Hugging Face. ｜ In loving memory of <a href="https://www.ivinsfuneralhome.com/obituaries/Simon-Mark-Hughes?obId=30000023">Simon Mark Hughes</a>...；README 佐证：Feel free to check out the interactive hallucination leaderboard（https://huggingface.co/spaces/vectara/leaderboard） on Hugging Face. ｜ In loving memory of <a href="https://www.ivinsfuneralhome.com/obituaries/Simon-Mark-Hughes?obId=30000023">Simon Mark Hughes</a>...（✅README）

### 8. evaluation-guidebook

- **仓库**：https://github.com/huggingface/evaluation-guidebook ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 2.2k
- **最近更新**：2025-12-03（381 天前，停更风险）
- **状态**：停更381天
- **能力点**：J4 ｜ **归属**：J · 数据与训练基建
- **项目详情**：Sharing both practical insights and theoretical knowledge about LLM evaluation that we gathered while managing the Open LLM Leaderboard and designing lighteval!
- **核心能力特点**：能力拆解：J4 模型竞技与智能路由：HuggingFace 模型评测实践指南｜吸收路径：🅳读源码
- **开发环境**：Jupyter / Python 内核 ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：桌面端（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：!! THIS GUIDEBOOK IS NO LONGER MAINTAINED. THE LATEST AND MOST UP TO DATE VERSION (as of Dec 2025) OF IT LIVES HERE: https://huggingface.co/spaces/OpenEvals/evaluation-guidebook ｜ If you want an intro on the topic, you can read this blog（https://huggingface.co/blog/clefourrier/llm-evaluation） on how and why we do evaluation!；README 佐证：!! THIS GUIDEBOOK IS NO LONGER MAINTAINED. THE LATEST AND MOST UP TO DATE VERSION (as of Dec 2025) OF IT LIVES HERE: https://huggingface.co/spaces/OpenEvals/evaluation-guidebook ｜ If you want an intro on the topic, you can read this blog（https://huggingface.co/blog/clefourrier/llm-evaluation） on how and why we do evaluation!（✅README）

### 9. Multi-Modality-Arena

- **仓库**：https://github.com/OpenGVLab/Multi-Modality-Arena ｜ **许可**：未检出 ｜ **星标**：⭐ 566
- **最近更新**：2024-04-21（972 天前，停更风险）
- **状态**：停更972天
- **能力点**：J4 ｜ **归属**：J · 数据与训练基建
- **项目详情**：Chatbot Arena meets multi-modality! Multi-Modality Arena allows you to benchmark vision-language models side-by-side while providing images as inputs. Supports MiniGPT-4, LLaMA-Adapter V2, LLaVA, BLIP
- **核心能力特点**：能力拆解：J4 模型竞技与智能路由：多模态竞技场（人类偏好投票）｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：`torch`、`torchvision`、`fairscale`、`sentencepiece`、`Pillow`、`opencv-python`、`gradio`、`tqdm`、`salesforce-lavis`、`transformers`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 10. llm-d-router

- **仓库**：https://github.com/llm-d/llm-d-router ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 489
- **最近更新**：2026-11-27（22 天前，活跃）
- **状态**：活跃
- **能力点**：J4 ｜ **归属**：J · 数据与训练基建
- **项目详情**：llm-d Router: The intelligent entry point for inference requests
- **核心能力特点**：能力拆解：J4 模型竞技与智能路由：推理请求的智能入口路由｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.10（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Kubernetes（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`cloud.google.com/go/aiplatform`、`github.com/alicebob/miniredis/v2`、`github.com/cespare/xxhash/v2`、`github.com/dgraph-io/ristretto/v2`、`github.com/dustin/go-humanize`（✅实测（go.mod require））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 --platform=${BUILDPLATFORM}、golang:1.27.4）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：The llm-d Router supports two primary deployment modes as specified in the [Kubernetes Gateway API Inference Extensions]:；Go module v1.0.0（go install）；README 佐证：The llm-d Router supports two primary deployment modes as specified in the [Kubernetes Gateway API Inference Extensions]:（✅README + ✅实测（Dockerfile） + ✅实测（Go proxy） + ✅实测（仓库 Dockerfile））

### 11. TokenRouter

- **仓库**：https://github.com/TokenFlux/TokenRouter ｜ **许可**：LGPL-3.0 ｜ **星标**：⭐ 451
- **最近更新**：2026-11-27（22 天前，活跃）
- **状态**：活跃
- **能力点**：J4 ｜ **归属**：J · 数据与训练基建
- **项目详情**：tokenrouter is the next generation llm gateway
- **核心能力特点**：能力拆解：J4 模型竞技与智能路由：新一代 LLM 网关与路由｜吸收路径：🅱
- **开发环境**：Node.js + npm/pnpm ｜ **版本要求**：Node.js 26.12.1（.nvmrc）（✅实测（仓库 .nvmrc））
- **运行环境 · 系统平台**：macOS、Linux、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`google-genai`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 postgres、postgres_data、redis、redis_data、tokenrouter）；README 佐证：Upstream platforms | Connect Anthropic, OpenAI, Gemini, Antigravity, Grok, Qoder, Kimi, Zhipu, and DeepSeek through OAuth accounts, API keys, AWS Bedrock, or Vertex AI | ｜ The upstream provider capability matrix (Chinese)（docs/interfaces/upstream_provider_matrix.md） lists which upstream platforms serve each endpoint.；需配置 API Key/环境变量；README 佐证：Upstream platforms | Connect Anthropic, OpenAI, Gemini, Antigravity, Grok, Qoder, Kimi, Zhipu, and DeepSeek through OAuth accounts, API keys, AWS Bedrock, or Vertex AI | ｜ The upstream provider capability matrix (Chinese)（docs/interfaces/upstream_provider_matrix.md） lists which upstream platforms serve each endpoint.（✅README + ✅实测（仓库 compose 文件） + 📘文档）

### 12. llm-router

- **仓库**：https://github.com/NVIDIA-AI-Blueprints/llm-router ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 362
- **最近更新**：2026-11-03（46 天前）
- **状态**：活跃
- **能力点**：J4 ｜ **归属**：J · 数据与训练基建
- **项目详情**：Route LLM requests to the best model for the task at hand.
- **核心能力特点**：能力拆解：J4 模型竞技与智能路由：按任务选最优模型的路由蓝图｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：==3.12.*（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、CUDA/ROCm、macOS、容器化（✅实测（CI 工作流） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`dynamic`、`keywords`、`classifiers`、`nvidia-nat`、`langgraph-prebuilt`、`langchain-openai`、`torch`、`transformers`、`numpy`、`scikit-learn`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 clip-server、demo-app、qwen-router、router-backend、router-network）；镜像含 CUDA 运行时；README 佐证：Linux operating systems (Ubuntu 22.04 or later recommended) or macOS ｜ Docker Compose（https://docs.docker.com/compose/install/）；PyPI 官方包 llm-router 0.1.1（pip/uv 安装）；需配置 API Key/环境变量；README 佐证：Linux operating systems (Ubuntu 22.04 or later recommended) or macOS ｜ Docker Compose（https://docs.docker.com/compose/install/）（✅README + ✅实测（Dockerfile） + ✅实测（PyPI） + ✅实测（仓库 compose 文件） + 📘文档）

### 13. WorldArena

- **仓库**：https://github.com/tsinghua-fib-lab/WorldArena ｜ **许可**：未检出 ｜ **星标**：⭐ 274
- **最近更新**：2026-07-22（150 天前）
- **状态**：活跃
- **能力点**：J4 ｜ **归属**：J · 数据与训练基建
- **项目详情**：WorldArena: A Unified Benchmark for Evaluating Perception and Functional Utility of Embodied World Models
- **核心能力特点**：能力拆解：J4 模型竞技与智能路由：感知与推理统一评测基准｜吸收路径：🅳读源码
- **开发环境**：Jupyter / Python 内核 ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：`torch`、`torchvision`、`torchaudio`、`torchmetrics`、`xformers`、`triton`、`huggingface_hub`、`accelerate`、`sentencepiece`、`openai-clip`、`adal`、`addict`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：<a href="https://huggingface.co/spaces/WorldArena/WorldArena"> ｜ <a href="https://huggingface.co/datasets/WorldArena/WorldArena_Robotwin2.0">；README 佐证：<a href="https://huggingface.co/spaces/WorldArena/WorldArena"> ｜ <a href="https://huggingface.co/datasets/WorldArena/WorldArena_Robotwin2.0">（✅README）

### 14. agent-leaderboard

- **仓库**：https://github.com/rungalileo/agent-leaderboard ｜ **许可**：MIT ｜ **星标**：⭐ 224
- **最近更新**：2026-05-21（212 天前，停更风险）
- **状态**：停更212天
- **能力点**：J4 ｜ **归属**：J · 数据与训练基建
- **项目详情**：Ranking LLMs on agentic tasks
- **核心能力特点**：能力拆解：J4 模型竞技与智能路由：Agent 任务排行｜吸收路径：🅳读源码
- **开发环境**：Jupyter / Python 内核 ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：`langgraph`、`langchain-community`、`langchain-openai`、`promptquality`、`galileo`、`langchain`、`langchain_anthropic`、`langchain_baseten`、`langchain_openai`、`langchain_mistralai`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：An evaluation framework for AI agents across real-world business scenarios. ｜ Each domain features 100 synthetic scenarios crafted to reflect the ambiguity, context-dependence, and unpredictability of real-world conversations. Every scenario includes:；README 佐证：An evaluation framework for AI agents across real-world business scenarios. ｜ Each domain features 100 synthetic scenarios crafted to reflect the ambiguity, context-dependence, and unpredictability of real-world conversations. Every scenario includes:（✅README）
