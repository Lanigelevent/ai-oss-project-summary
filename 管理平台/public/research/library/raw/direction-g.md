# 能力方向 G. 具身智能与科学计算

> 机器人 VLA 模型与训练平台、蛋白质/生物分子预测、气象/地球科学基础模型、定理证明、社会仿真/生成式智能体。

> **收录 122 个项目** ｜ 归属本方向的能力编号：G1、G2、G3、G4、G5、G6 ｜ 数据快照：**2026-12-14（主体）+ 2026-12-18（144 条扩容）+ 2026-12-19（5 条 AgentHarness 扩容）**（GitHub API 实测刷新）

> 本文档是本方向的**唯一权威清单**：每个项目逐项给出仓库地址、最近更新日期、项目详情、核心能力特点，以及开发环境与运行环境（版本要求 / 系统平台 / 依赖项 / 部署要求）。总导航只做索引，不重复项目明细。

**证据标记**：✅实测＝本次由 GitHub API / PyPI / npm / Go proxy / crates.io 实取；✅README＝实抓仓库 README 提取；📘文档＝本地源文档明示；🔶推断＝按主语言生态或项目形态给出的**参考下限**，非官方声明，落地前请以官方 README 为准。

## 📑 目录

> 本文按 **分组**组织；下方分组名可点击直达对应分组（条目数为该分组项目数）。

- [方向性结论](#sec-conclusion)
- [本方向能力点](#sec-caps)
- [⚖ 选型与落地风险](#sec-selection)
- **项目清单**
    - [合成环境与仿真到现实（3 项）](#grp-sim)
    - [机器人本体、VLA 与操作平台（40 项）](#grp-robot)
    - [AI4Science：结构预测 · 气象地球 · 形式化验证（64 项）](#grp-science)
    - [社会仿真与生成式智能体（15 项）](#grp-social)

<a id="sec-conclusion"></a>
## 方向性结论

> 以下结论是**跨项目的横向技术脉络**（早期体检沉淀的判断 + 2026-11-27 按当前分组口径补齐），**按当前分组口径落到本方向**，说明同一批项目之间的关系（此前只作为孤立条目存在）。

**AI4Science 的三类基础模型与各自的可验证性**

> 科学基础模型的三条主线，**验证方式完全不同**：**结构预测类**（AlphaFold / OpenFold-3 / RosettaCommons foundry，能力编号 G3）——有实验结构数据可对拍；**气象气候类**（WeatherNext / Ai2 ACE / CESM / climlab，G4）——有再分析资料（reanalysis）可回归；**形式化数学类**（Lean 生态 / Vampire / HOL Light，G5）——**证明本身可被机器检查**，是三者中唯一「零歧义」的一类。**选型要点**：要「能证伪」的结论就选 G5；要「可回归的数值预测」选 G4；要「可对拍的结构」选 G3。

**社会仿真的三种用法（勿与多代理编排混用）**

> G6 社会仿真与 A10 多代理编排**看起来像、目标不同**：A10 是为**干活**拆角色（工程师/审核/执行），G6 是为**观察**造社会（智能体互动、舆论演化、激励设计，含 Generative Agents / AdaSociety / 1f916）。**选型要点**：要产出交付物用多代理编排；要研究群体行为或做社会压力测试才用社会仿真。


<a id="sec-caps"></a>
## 本方向能力点

能力编号统一来自《AI开源项目能力索引·可吸收能力地图》（104 项），定义与要点为该文档原文；「代表项目」按当前主表实时重建，改名项目链接指向新仓库。

### 能力点速查（G1–G6，共 6 项）
> 定义/要点/吸收来自《AI开源项目能力索引》；**代表项目列已按 2026-11-26 实测数据重建**（原《能力索引》里的星标为 11-20 快照、链接含旧仓库名）。
| 能力点 | 定义 / 要点 | 吸收建议 | 当前代表项目（11-26 实测） | 许可 |
|---|---|---|---|---|
| **G1** 机器人操作 VLA 模型（Vision-Language-Action） | **定义**：视觉+语言+动作统一模型，端到端输出机器人控制指令；2026 年成为通用机器人主导范式。<br>**要点**：①流匹配（flow matching）动作分块生成（π0）；②视觉 token+语言+动作 token 统一序列（OpenVLA 基于 Prismatic VLM）；③跨本体适配（GR00T 本体嵌入）。 | 🅳 用 OpenPI/LeRobot 在仿真（LIBERO）复现后迁移真实机械臂；模型权重均可下载微调。 | [openpi](https://github.com/physical-intelligence/openpi) 14.8k · [Isaac-GR00T](https://github.com/NVIDIA/Isaac-GR00T) 8.4k · [openvla](https://github.com/openvla/openvla) 7.4k · [vjepa2](https://github.com/facebookresearch/vjepa2) 5.0k · [dimos](https://github.com/dimensionalOS/dimos) 4.8k（共 18 项） | OpenPI Apache-2.0；GR00T 开放许可（注意 NVIDIA 条款）。 |
| **G2** 机器人训练/数据采集平台 | —（源文档以「代表+吸收」为主，无独立定义段） | 🅰 `pip install lerobot`；自建数据采集抄 ALOHA 的"遥操作→演示数据→模仿学习"管线。 | [genesis-world](https://github.com/Genesis-Embodied-AI/genesis-world) 30.3k · [lerobot](https://github.com/huggingface/lerobot) 29.1k · [ml-agents](https://github.com/Unity-Technologies/ml-agents) 19.9k · [mujoco](https://github.com/google-deepmind/mujoco) 18.9k · [AirSim](https://github.com/microsoft/AirSim) 18.7k（共 28 项） | — |
| **G3** 蛋白质/生物分子预测（AI4Science） | —（源文档以「代表+吸收」为主，无独立定义段） | 🅱 学术用 AF3/AFDB；许可敏感场景用 OpenFold3；蛋白表征学习用 ESM。 | [alphafold](https://github.com/google-deepmind/alphafold) 15.0k · [alphafold3](https://github.com/google-deepmind/alphafold3) 8.9k · [deepchem](https://github.com/deepchem/deepchem) 7.2k · [OLMo 2](https://github.com/allenai/OLMo) 6.7k · [PINNs](https://github.com/maziarraissi/PINNs) 6.3k（共 24 项） | AF3 权重许可有限制；OpenFold3 宽松许可（permissive）。 |
| **G4** 气象/地球科学基础模型 | —（源文档以「代表+吸收」为主，无独立定义段） | 🅱 权重+推理脚本；自研气象产品参考其"再分析数据→模型→后处理"管线。 | [timesfm](https://github.com/google-research/timesfm) 36.3k · [Time-Series-Library](https://github.com/thuml/Time-Series-Library) 13.2k · [sktime](https://github.com/sktime/sktime) 10.1k · [graphcast](https://github.com/google-deepmind/weathernext) 7.8k ⚠改名 · [Informer2020](https://github.com/zhouhaoyi/Informer2020) 6.5k（共 24 项） | — |
| **G5** 定理证明/形式化数学 | —（源文档以「代表+吸收」为主，无独立定义段） | 🅳 LeanDojo 提供"模型↔证明器"接口范式（tool-use 形式化验证的通用模式——**验证器作为环境**）。 | [math](https://github.com/openai/math) 19.5k · [z3](https://github.com/Z3Prover/z3) 13.1k · [lean4](https://github.com/leanprover/lean4) 10.9k · [Rocq](https://github.com/rocq-prover/rocq) 5.7k · [mathlib4](https://github.com/leanprover-community/mathlib4) 4.7k（共 17 项） | — |
| **G6** 社会仿真/生成式智能体 | —（源文档以「代表+吸收」为主，无独立定义段） | 🅳 Generative Agents 的"记忆流+重要性评分+反思"是**所有个性化 Agent 记忆设计的源头**，必读；OASIS 用于规模化行为实验。 | [MiroFish](https://github.com/666ghj/MiroFish) 88.1k · [generative_agents](https://github.com/joonspk-research/generative_agents) 22.4k · [ai-town](https://github.com/a16z-infra/ai-town) 10.9k · [TinyTroupe](https://github.com/microsoft/TinyTroupe) 7.8k · [oasis](https://github.com/camel-ai/oasis) 5.5k（共 16 项） | — |

<a id="sec-selection"></a>
## ⚖ 选型与落地风险

> 本节由数据现算：分组与选型要点来自各分组说明，许可/算力/维护状态来自 GitHub API 实测值。**先按「推荐路径」定位到组，再按「风险」筛掉不能用的。**

### 一、按分组的推荐路径

| 分组 | 条目 | 先看这些 | 选型要点 |
|---|---|---|---|
| 合成环境与仿真到现实 | 3 | unitree_rl_gym(3.7k) · unitree_rl_lab(1.5k) | 先用仿真环境把成功率训到可用，再考虑真机数据；仿真器按速度选（Genesis / Warp / Isaac 系列），按任务选基准（robosuite / CALVIN / RWARE）。 |
| 机器人本体、VLA 与操作平台 | 40 | genesis-world(30.3k) · lerobot(29.1k) | 先定本体与控制接口（ROS 2 是事实标准），再选策略模型；评测用统一 harness（vla-evaluation-harness / SimplerEnv / CALVIN）而不是各家自测。 |
| AI4Science：结构预测 · 气象地球 · 形式化验证 | 64 | timesfm(36.3k) · math(19.5k) | 要「可证伪」选 G5，要「可回归的数值预测」选 G4，要「可对拍的结构」选 G3。 |
| 社会仿真与生成式智能体 | 15 | MiroFish(88.1k) · generative_agents(22.4k) | 与 A10 多代理编排的目标不同——后者为交付物拆角色，此处为研究群体行为；可微分向量化（VMAS）适合做梯度实验，离线推演（MiroFish）适合做情景预测。 |

### 二、本方向的落地风险速览

- **许可**｜宽松 MIT/BSD/Apache **82** 条 · 弱著佐权 GPL/LGPL/MPL **3** 条 · AGPL（联网需开源） **5** 条 · 附条件/自定义 **22** 条 · 未声明（默认不可商用） **10** 条
- **算力**｜需 GPU / 加速卡：**31** 条（无卡环境先筛掉）
- **归档**｜仓库已归档：**2** 条（仅作参考，勿做新选型）
- **停更**｜停更 >180 天：**36** 条（选型前确认维护状态）

### 三、按硬约束筛出的候选集（可直接抄）

> 约束 = **许可 × 活跃度 × 算力**，三条同时满足才算「省心」。候选按星标排序，详情仍以各分组正文为准。

| 约束 | 命中 | 直接看这些 |
|---|---|---|
| 宽松许可（MIT / BSD / ISC / Apache-2.0）· 近半年有提交 · **免加速卡** | 37 | timesfm(36.3k) · math(19.5k) · mujoco(18.9k) · openpi(14.8k) · ai-town(10.9k) · lean4(10.9k) · sktime(10.1k) · alphafold3(8.9k) 等 37 条 |
| 宽松许可 · **需要 GPU / 加速卡** | 26 | genesis-world(30.3k) · lerobot(29.1k) · alphafold(15.0k) · carla(14.8k) · Time-Series-Library(13.2k) · Isaac-GR00T(8.4k) · NVIDIA Warp(7.4k) · deepchem(7.2k) 等 26 条 |
| 许可需先确认（未声明 / 附条件 / GPL / AGPL 等） | 30 | MiroFish(88.1k) · ml-agents(19.9k) · AirSim(18.7k) · z3(13.1k) · Cosmos(12.5k) · IsaacLab(8.8k) · Rocq(5.7k) · deepxde(4.5k) 等 30 条 |

> 本方向按 **4 个二级分组**组织（依《方向覆盖体检》建议新增）：**合成环境与仿真到现实**（3） · **机器人本体、VLA 与操作平台**（40） · **AI4Science：结构预测 · 气象地球 · 形式化验证**（64） · **社会仿真与生成式智能体**（15）

<a id="grp-sim"></a>
## 合成环境与仿真到现实（3 项）

> 不依赖真实世界采集、直接用仿真环境训练与评测的一类：具身 RL 交互环境套件与机器人仿真栈。对应《能力索引》**能力编号 G2 机器人训练数据采集平台（仿真侧）**。**选型要点**：先用仿真环境把成功率训到可用，再考虑真机数据；仿真器按速度选（Genesis / Warp / Isaac 系列），按任务选基准（robosuite / CALVIN / RWARE）。

### 1. unitree_rl_gym

- **仓库**：https://github.com/unitreerobotics/unitree_rl_gym ｜ **许可**：BSD-3-Clause ｜ **星标**：⭐ 3.7k
- **最近更新**：2025-07-25（512 天前，停更风险）
- **状态**：停更512天
- **能力点**：G1 G2 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：G1/G2 机器人操作 RL 训练环境（Unitree 仿真栈）
- **核心能力特点**：能力拆解：G1/G2 机器人操作 RL 训练环境（Unitree 仿真栈）｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：`isaacgym`、`rsl-rl`、`matplotlib`、`numpy==1.20`、`tensorboard`、`mujoco==3.2.3`、`pyyaml`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 2. unitree_rl_lab

- **仓库**：https://github.com/unitreerobotics/unitree_rl_lab ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 1.5k
- **最近更新**：2026-05-25（208 天前，停更风险）
- **状态**：停更208天
- **能力点**：G1 G2 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：This is a repository for reinforcement learning implementation for Unitree robots, based on IsaacLab.
- **核心能力特点**：能力拆解：G1/G2 机器人 RL 算法实现库（Isaac/MuJoCo 任务集）｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker Compose 编排（含 isaac-lab-template、resources）；README 佐证：conda activate env_isaaclab ｜ Download unitree usd files from unitree_model（https://huggingface.co/datasets/unitreerobotics/unitree_model/tree/main）, keeping folder structure；README 佐证：conda activate env_isaaclab ｜ Download unitree usd files from unitree_model（https://huggingface.co/datasets/unitreerobotics/unitree_model/tree/main）, keeping folder structure（✅README + ✅实测（仓库 compose 文件））

### 3. RoboUniverse-10K (Einsia)

- **仓库**：https://github.com/Einsia/RoboUniverse-10K ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 77
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：G2 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：Evaluation code for RoboUniverse-10K
- **核心能力特点**：能力拆解：G2 11-25 开源首个 10K 级具身 RL 交互环境套件（10807 任务 + 500 评测），兼容 Harbor；SFT 后 Qwen3.6-35B 任务成功率 0.8%→21.2%｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python ≥3.9（参考下限）；依赖约束 huggingface_hub==2.4.0、sglang==0.5.21（✅README（依赖版本约束））
- **运行环境 · 系统平台**：Linux、容器化（✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`harbor`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 nvcr.io/nvidia/isaac-sim:5.1.0@sha256:f3563cb2ba0c18af0b2fb321360dcb73a917b899f879e3213623d6bee484fa54、python:3.12-slim-bookworm@sha256:935c3c5b12357a7e10caa9c1e6ca5692344d97cf229832ef584be2cec9fc03df）；镜像含 CUDA 运行时；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：Leave headroom for Docker builds, assets, recordings and verifier output on top of the per-simulation memory. ｜ python -m pip install huggingface_hub；README 佐证：Leave headroom for Docker builds, assets, recordings and verifier output on top of the per-simulation memory. ｜ python -m pip install huggingface_hub（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

<a id="grp-robot"></a>
## 机器人本体、VLA 与操作平台（40 项）

> 机器人这一侧的两块：**操作本体**（视觉-语言-动作模型与操作策略，能力编号 G1）与**平台与中间件**（机器人操作系统、仿真平台、数据集与采集套件，G2）。**选型要点**：先定本体与控制接口（ROS 2 是事实标准），再选策略模型；评测用统一 harness（vla-evaluation-harness / SimplerEnv / CALVIN）而不是各家自测。

### 1. genesis-world

- **仓库**：https://github.com/Genesis-Embodied-AI/genesis-world ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 30.3k
- **最近更新**：2026-11-27（22 天前，活跃）
- **状态**：活跃
- **能力点**：G2 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：Simulation platform for general-purpose robotics & embodied AI learning.
- **核心能力特点**：能力拆解：G2 机器人训练/数据采集平台：通用机器人与具身 AI 仿真平台（3 万⭐）｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.12,<3.15；依赖约束 Python>=3.12（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、CUDA/ROCm、Windows、macOS（✅实测（CI 工作流） + ✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`psutil`、`quadrants`、`model_construct`、`pydantic`、`numpy`、`frozendict`、`trimesh`、`xacro`、`libigl!`、`py-cpuinfo`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：pip install genesis-world  # Requires Python>=3.12,<3.15; ｜ For the latest version to date, make sure that pip is up-to-date via pip install --upgrade pip, then run command:；README 佐证：pip install genesis-world  # Requires Python>=3.12,<3.15; ｜ For the latest version to date, make sure that pip is up-to-date via pip install --upgrade pip, then run command:（✅README）

### 2. lerobot

- **仓库**：https://github.com/huggingface/lerobot ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 29.1k（较 11-20 +118）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：G2 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：🤗 LeRobot: Making AI for Robotics more accessible with end-to-end learning
- **核心能力特点**：能力拆解：G2 数据/训练/遥操作｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.12（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、CUDA/ROCm、浏览器/Web（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`dynamic`、`license`、`authors`、`classifiers`、`keywords`、`torch`、`torchvision`、`numpy`、`opencv-python-headless`、`Pillow`、`Pillow`、`cmake`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 ${BASE_IMAGE}、nvcr.io/nvidia/l4t-jetpack:r36.4.0）；镜像含 CUDA 运行时；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：🤗 A hardware-agnostic, Python-native interface that standardizes control across diverse platforms, from low-cost arms (SO-100) to humanoids. ｜ pip install lerobot；PyPI 官方包 lerobot 0.7.0（pip/uv 安装）；README 佐证：🤗 A hardware-agnostic, Python-native interface that standardizes control across diverse platforms, from low-cost arms (SO-100) to humanoids. ｜ pip install lerobot（✅README + ✅实测（Dockerfile） + ✅实测（PyPI） + ✅实测（仓库 Dockerfile））

### 3. ml-agents

- **仓库**：https://github.com/Unity-Technologies/ml-agents ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 19.9k
- **最近更新**：2026-12-09（10 天前，活跃）
- **状态**：活跃
- **能力点**：G2 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：The Unity Machine Learning Agents Toolkit (ML-Agents) is an open-source project that enables games and simulations to serve as environments for training intelligent agents using deep reinforcement learning and imitation learning.
- **核心能力特点**：能力拆解：G2 机器人训练/数据采集平台：Unity 官方机器学习代理工具包：把游戏与仿真环境变成深度强化学习与模仿学习的训练场，Unity 与 Python 两端协同训练智能体，用于游戏 NPC 行为与策略研究｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.10.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Unity（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 nvidia/cuda:10.2-cudnn7-devel-ubuntu18.04）；镜像含 CUDA 运行时（✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 4. mujoco

- **仓库**：https://github.com/google-deepmind/mujoco ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 18.9k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：G2 J3 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：Multi-Joint dynamics with Contact. A general purpose physics simulator.
- **核心能力特点**：能力拆解：G2 机器人训练/数据采集平台：物理仿真引擎：面向机器人、生物力学与图形学的高精度多体动力学模拟，带桌面与浏览器可视化及多种语言绑定。 / J3 深度学习基础框架 / 算子｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Windows、macOS、浏览器/Web（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：CUDA/ROCm 加速环境（📘文档）
- **运行环境 · 部署要求**：README 佐证：includes interactive visualization in native desktop windows and web browsers. ｜ inspect and drag and drop your own models in the WebAssembly version of the；README 佐证：includes interactive visualization in native desktop windows and web browsers. ｜ inspect and drag and drop your own models in the WebAssembly version of the（✅README）

### 5. AirSim

- **仓库**：https://github.com/microsoft/AirSim ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 18.7k
- **最近更新**：2026-09-15（95 天前）
- **状态**：活跃
- **能力点**：G2 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：Open source simulator for autonomous vehicles built on Unreal Engine / Unity, from Microsoft AI & Research
- **核心能力特点**：能力拆解：G2 机器人训练/数据采集平台：微软开源的无人机/汽车自主载具仿真器：基于 Unreal Engine（含实验性 Unity 版），支持 PX4 与 ArduPilot 软件在环及硬件在环，RPC API 跨语言取图、控制载具与采集位姿图像训练数据，另有无载具的计算机视觉模式与天气效果｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.7（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Windows、ROS、跨平台（✅实测（CI 矩阵） + ✅实测（GitHub topics））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 6. carla

- **仓库**：https://github.com/carla-simulator/carla ｜ **许可**：MIT ｜ **星标**：⭐ 14.8k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：G2 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：Open-source simulator for autonomous driving research.
- **核心能力特点**：能力拆解：G2 机器人训练/数据采集平台：开源自动驾驶仿真平台，基于 Unreal Engine 5.8 构建城市与车辆数字资产，可灵活配置传感器组合与环境条件，配套自动驾驶排行榜、Scenario_Runner、ROS 桥与模仿/强化学习示例，支撑自动驾驶系统开发训练验证。｜吸收路径：🅱
- **开发环境**：CMake + C++ 编译器 ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux、Windows、ROS、跨平台、CUDA/ROCm（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（GitHub topics））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 7. openpi

- **仓库**：https://github.com/physical-intelligence/openpi ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 14.8k（较 11-20 +69）
- **最近更新**：2026-08-24（117 天前）
- **状态**：活跃
- **能力点**：G1 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：G1 π0 流匹配 VLA
- **核心能力特点**：能力拆解：G1 π0 流匹配 VLA｜吸收路径：🅳
- **开发环境**：pip / uv / conda（Python 包），构建后端 hatchling ｜ **版本要求**：>=3.11；依赖约束 GIT_LFS_SKIP_SMUDGE=1、nnodes=1、nproc_per_node=2（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：`license`、`augmax`、`dm-tree`、`einops`、`equinox`、`flatbuffers`、`flax`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 aloha_ros_nodes、openpi_server、ros_master、runtime）；镜像含 CUDA 运行时；README 佐证：Mode               | Memory Required | Example GPU        | ｜ GIT_LFS_SKIP_SMUDGE=1 uv pip install -e .；README 佐证：Mode               | Memory Required | Example GPU        | ｜ GIT_LFS_SKIP_SMUDGE=1 uv pip install -e .（✅README + ✅实测（Dockerfile） + ✅实测（仓库 compose 文件））

### 8. Cosmos

- **仓库**：https://github.com/NVIDIA/cosmos ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 12.5k
- **最近更新**：2026-11-19（30 天前，活跃）
- **状态**：活跃
- **能力点**：G2 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：NVIDIA Cosmos is an open platform of world models, datasets, and tools that enables developers to build Physical AI for robots, autonomous vehicles, smart infrastructure, and more.
- **核心能力特点**：能力拆解：G2 机器人训练/数据采集平台：世界模型 / 数据集 / 仿真开放平台｜吸收路径：🅱
- **开发环境**：（仓库无语言元数据，以官方仓库声明为准） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：CUDA/ROCm（📘文档）
- **运行环境 · 依赖项**：CUDA/ROCm 加速环境（📘文档）
- **运行环境 · 部署要求**：README 佐证：<sub><a href="https://nvda.ws/4kFUrXs"><b>World reasoning</b></a><br>Reason in complex real-world scenarios: a rolling ball means a child or pet may follow</sub> ｜ **[Jul 2026]** Cosmos3-Edge（https://huggingface.co/nvidia/Cosmos3-Edge） released - the 4B tier for on-device, real-time deployment (Jetson AGX Orin / Thor / RTX Pro 6000).；README 佐证：<sub><a href="https://nvda.ws/4kFUrXs"><b>World reasoning</b></a><br>Reason in complex real-world scenarios: a rolling ball means a child or pet may follow</sub> ｜ **[Jul 2026]** Cosmos3-Edge（https://huggingface.co/nvidia/Cosmos3-Edge） released - the 4B tier for on-device, real-time deployment (Jetson AGX Orin / Thor / RTX Pro 6000).（✅README）

### 9. AI4Animation

- **仓库**：https://github.com/sebastianstarke/AI4Animation ｜ **许可**：未检出 ｜ **星标**：⭐ 9.0k
- **最近更新**：2026-04-17（246 天前，停更风险）
- **状态**：停更246天
- **能力点**：E9 G2 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：Bringing Characters to Life with Computer Brains in Unity
- **核心能力特点**：能力拆解：G2 机器人训练/数据采集平台：角色运动控制框架：用神经网络从动作捕捉数据学习运动控制与动画生成，可在引擎内实时驱动虚拟角色。 / E9 3D 资产生成｜吸收路径：🅳读源码
- **开发环境**：CMake + C++ 编译器 ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 10. IsaacLab

- **仓库**：https://github.com/isaac-sim/IsaacLab ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 8.8k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：G2 J3 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：Unified framework for robot learning with multi-physics/renderer support
- **核心能力特点**：能力拆解：G2 机器人训练/数据采集平台：机器人学习框架：统一强化学习、模仿学习与后训练流程，提供多机身、多环境与多传感器仿真，可迁移到真实设备。 / J3 深度学习基础框架 / 算子｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、CUDA/ROCm（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：`iniconfig`、`packaging`、`pluggy`、`pygments`、`pytest`、`pyyaml`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 cloudxr-runtime、isaac-cache-compute、isaac-cache-gl、isaac-cache-kit、isaac-cache-ov）；镜像含 CUDA 运行时；README 佐证：Isaac Lab** is a GPU-accelerated, open-source framework designed to unify and simplify robotics research workflows, ｜ cameras, LIDAR, or contact sensors. The framework's GPU acceleration enables users to run complex simulations and；README 佐证：Isaac Lab** is a GPU-accelerated, open-source framework designed to unify and simplify robotics research workflows, ｜ cameras, LIDAR, or contact sensors. The framework's GPU acceleration enables users to run complex simulations and（✅README + ✅实测（Dockerfile） + ✅实测（仓库 compose 文件））

### 11. Isaac-GR00T

- **仓库**：https://github.com/NVIDIA/Isaac-GR00T ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 8.4k（较 11-20 +27）
- **最近更新**：2026-11-17（32 天前）
- **状态**：活跃
- **能力点**：G1 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：NVIDIA Isaac GR00T N1.7 - A Foundation Model for Generalist Robots.
- **核心能力特点**：能力拆解：G1 跨本体人形基座｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.12,<3.13（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、CUDA/ROCm（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`albumentations`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 nvidia/cuda:12.8.0-devel-ubuntu24.04、nvidia/cuda:13.0.0-devel-ubuntu24.04）；镜像含 CUDA 运行时；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：<a href="https://huggingface.co/collections/nvidia/gr00t-n17"><strong>Model</strong></a> | ｜ <a href="https://huggingface.co/collections/nvidia/physical-ai"><strong>Datasets (Physical AI)</strong></a> |；README 佐证：<a href="https://huggingface.co/collections/nvidia/gr00t-n17"><strong>Model</strong></a> | ｜ <a href="https://huggingface.co/collections/nvidia/physical-ai"><strong>Datasets (Physical AI)</strong></a> |（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 12. NVIDIA Warp

- **仓库**：https://github.com/NVIDIA/warp ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 7.4k
- **最近更新**：2026-11-28（21 天前，活跃）
- **状态**：活跃
- **能力点**：G2 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：A Python framework for GPU-accelerated simulation, robotics, and machine learning.
- **核心能力特点**：能力拆解：G2 机器人训练/数据采集平台：GPU 加速仿真框架（NVIDIA）｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.11（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、Windows、CUDA、GPU 加速、NVIDIA GPU、CUDA/ROCm（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`authors`、`license`、`classifiers`、`dynamic`、`numpy`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 ${UV_IMAGE}、ubuntu:${UBUNTU_VERSION}）；镜像含 CUDA 运行时；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：Warp is a Python framework for GPU-accelerated simulation, robotics, and machine learning. Warp takes ｜ regular Python functions and JIT compiles them to efficient kernel code that can run on the CPU or GPU.；README 佐证：Warp is a Python framework for GPU-accelerated simulation, robotics, and machine learning. Warp takes ｜ regular Python functions and JIT compiles them to efficient kernel code that can run on the CPU or GPU.（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 13. openvla

- **仓库**：https://github.com/openvla/openvla ｜ **许可**：未检出 ｜ **星标**：⭐ 7.4k（较 11-20 +34）
- **最近更新**：2025-03-23（636 天前，停更风险）
- **状态**：停更636天 ｜ 研究档案型（权重在 HF/官方服务迭代，非退场）
- **能力点**：G1 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：G1 7B VLA
- **核心能力特点**：能力拆解：G1 7B VLA｜吸收路径：🅳
- **历史体检结论**：权重在 HF 迭代，本仓是训练/推理代码
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.8；依赖约束 Python>=3.8.、python=3.10、pytorch-cuda=12.4（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：CUDA/ROCm（📘文档）
- **运行环境 · 依赖项**：`authors`、`keywords`、`license`、`classifiers`、`accelerate`、`draccus`、`einops`、`flash_attn`、`huggingface_hub`、`json-numpy`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：HuggingFace transformers AutoClasses, with minimal dependencies. ｜ > pip install -r https://raw.githubusercontent.com/openvla/openvla/main/requirements-min.txt；README 佐证：HuggingFace transformers AutoClasses, with minimal dependencies. ｜ > pip install -r https://raw.githubusercontent.com/openvla/openvla/main/requirements-min.txt（✅README）

### 14. ROS 2

- **仓库**：https://github.com/ros2/ros2 ｜ **许可**：未检出 ｜ **星标**：⭐ 6.4k
- **最近更新**：2026-11-27（22 天前，活跃）
- **状态**：活跃
- **能力点**：G2 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：The Robot Operating System, is a meta operating system for robots.
- **核心能力特点**：能力拆解：G2 机器人训练/数据采集平台：机器人操作系统 2（事实标准）｜吸收路径：🅱
- **开发环境**：（仓库无语言元数据，以官方仓库声明为准） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：REP-2000（https://ros.org/reps/rep-2000.html）: ROS 2 Releases and Target Platforms；README 佐证：REP-2000（https://ros.org/reps/rep-2000.html）: ROS 2 Releases and Target Platforms（✅README）

### 15. newton

- **仓库**：https://github.com/newton-physics/newton ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 6.1k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：G2 J3 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：An open-source, GPU-accelerated physics simulation engine built upon NVIDIA Warp, specifically targeting roboticists and simulation researchers.
- **核心能力特点**：能力拆解：G2 机器人训练/数据采集平台：图形处理器物理引擎：把多套刚体、柔体与布料求解器统一到同一场景描述，支持关节机器人建模与传感器仿真。 / J3 深度学习基础框架 / 算子｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux、NVIDIA GPU、CUDA/ROCm、Windows、macOS（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：CUDA/ROCm 加速环境（📘文档）
- **运行环境 · 部署要求**：README 佐证：Newton is an open-source, GPU-accelerated physics simulation engine for robotics and simulation research, built on NVIDIA Warp（https://github.com/NVIDIA/warp）. ｜ **OS:** Linux (x86-64, aarch64), Windows (x86-64), or macOS (CPU only)；README 佐证：Newton is an open-source, GPU-accelerated physics simulation engine for robotics and simulation research, built on NVIDIA Warp（https://github.com/NVIDIA/warp）. ｜ **OS:** Linux (x86-64, aarch64), Windows (x86-64), or macOS (CPU only)（✅README）

### 16. RLinf

- **仓库**：https://github.com/RLinf/RLinf ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 5.8k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：G2 J3 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：RLinf: Reinforcement Learning Infrastructure for Embodied and Agentic AI
- **核心能力特点**：能力拆解：G2 机器人训练/数据采集平台：具身智能强化学习基建：把环境、训练与评测打包成可伸缩流水线，支持弹性扩缩容与故障恢复。 / J3 深度学习基础框架 / 算子｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.10（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、CUDA/ROCm（✅实测（CI 工作流） + ✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`authors`、`readme`、`license`、`keywords`、`classifiers`、`accessible-pygments`、`alabaster`、`anyio`、`babel`、`beautifulsoup4`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 ${AMD_BASE_IMAGE}、${ASCEND_BASE_IMAGE}）；镜像含 CUDA 运行时；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：pip install rlinf-cli ｜ <th>HuggingFace</th>；README 佐证：pip install rlinf-cli ｜ <th>HuggingFace</th>（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 17. dimos

- **仓库**：https://github.com/dimensionalOS/dimos ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 4.8k
- **最近更新**：2026-12-13（6 天前，活跃）
- **状态**：活跃
- **能力点**：A10 G1 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：Dimensional is the agentic operating system for physical space. Command humanoids, quadrupeds, drones, and other hardware platforms in natural language and build multi-agent systems that work seamlessly with physical input (cameras, lidar, actuators).
- **核心能力特点**：能力拆解：G1 机器人操作 VLA 模型（Vision-Language-Action）：机器人操作系统：统一导航、操作、感知与空间记忆等原语，用自然语言指挥多类机身，并以工具协议接入代理。 / A10 多代理编排｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.10–3.14（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：macOS、Linux、ROS、CUDA/ROCm（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：<h3>Spatial Memory</h3> ｜ See installer options（docs/installation/index.md）, or platform notes:；需配置 API Key/环境变量；README 佐证：<h3>Spatial Memory</h3> ｜ See installer options（docs/installation/index.md）, or platform notes:（✅README + 📘文档）

### 18. webots

- **仓库**：https://github.com/cyberbotics/webots ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 4.8k
- **最近更新**：2026-12-11（8 天前，活跃）
- **状态**：活跃
- **能力点**：G2 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：Webots Robot Simulator
- **核心能力特点**：能力拆解：G2 机器人训练/数据采集平台：开源机器人仿真环境：建模、编程并仿真机器人、车辆与机械系统，配分步教程与在线仿真，源码可自行编译。｜吸收路径：🅰
- **开发环境**：CMake + C++ 编译器 ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 19. dm_control

- **仓库**：https://github.com/google-deepmind/dm_control ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 4.8k
- **最近更新**：2026-12-10（9 天前，活跃）
- **状态**：活跃
- **能力点**：G2 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：Google DeepMind's software stack for physics-based simulation and Reinforcement Learning environments, using MuJoCo.
- **核心能力特点**：能力拆解：G2 机器人训练/数据采集平台：DeepMind 基于 MuJoCo 的物理仿真与强化学习环境栈：MuJoCo 的 Python 绑定、内置连续控制环境套件、MJCF 模型组合库、以可复用组件定义环境及多智能体足球任务，支持 EGL/OSMesa 无头渲染｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 20. kimodo

- **仓库**：https://github.com/nv-tlabs/kimodo ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 4.6k
- **最近更新**：2026-10-15（65 天前）
- **状态**：活跃
- **能力点**：G1 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：Official implementation of Kimodo, a kinematic motion diffusion model for high-quality human(oid) motion generation.
- **核心能力特点**：能力拆解：G1 机器人操作 VLA 模型（Vision-Language-Action）：人体动作生成模型：用文本与关键帧等约束驱动生成高质量三维人体与机器人动作，附推理工具与评测基准。｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Windows、Linux、容器化、CUDA/ROCm（📘文档）
- **运行环境 · 依赖项**：CUDA/ROCm 加速环境（📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 nvcr.io/nvidia/pytorch:24.10-py3）；镜像含 CUDA 运行时；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：**[2026-04-24]** _NEW_: improved multi-prompt generation and better support for small VRAM GPUs via TEXT_ENCODER_DEVICE=cpu env var ｜ The model has been most extensively tested on GeForce RTX 3090, GeForce RTX 4090, and NVIDIA A100 GPUs, but should work on other recent cards with sufficient VRAM；README 佐证：**[2026-04-24]** _NEW_: improved multi-prompt generation and better support for small VRAM GPUs via TEXT_ENCODER_DEVICE=cpu env var ｜ The model has been most extensively tested on GeForce RTX 3090, GeForce RTX 4090, and NVIDIA A100 GPUs, but should work on other recent cards with sufficient VRAM（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 21. mobile-aloha

- **仓库**：https://github.com/MarkFzp/mobile-aloha ｜ **许可**：MIT ｜ **星标**：⭐ 4.5k（较 11-20 +6）
- **最近更新**：2024-06-22（910 天前，停更风险）
- **状态**：停更910天 ｜ 研究档案型（权重在 HF/官方服务迭代，非退场）
- **能力点**：G2 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：Mobile ALOHA: Learning Bimanual Mobile Manipulation with Low-Cost Whole-Body Teleoperation
- **核心能力特点**：能力拆解：G2 遥操作采集+ACT｜吸收路径：🅳
- **历史体检结论**：数据集与权重在官方渠道维护，本仓是代码
- **开发环境**：Jupyter / Python 内核 ｜ **版本要求**：Python ≥3.9（参考下限）；依赖约束 python=3.8.10（✅README（依赖版本约束））
- **运行环境 · 系统平台**：Linux（📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：5. sudo apt-get install ros-noetic-usb-cam && sudo apt-get install ros-noetic-cv-bridge ｜ SUBSYSTEM=="video4linux", ATTRS{serial}=="<serial number here>", ATTR{index}=="0", ATTRS{idProduct}=="085c", ATTR{device/latency_timer}="1", SYMLINK+="CAM_RIGHT_WRIST"；README 佐证：5. sudo apt-get install ros-noetic-usb-cam && sudo apt-get install ros-noetic-cv-bridge ｜ SUBSYSTEM=="video4linux", ATTRS{serial}=="<serial number here>", ATTR{index}=="0", ATTRS{idProduct}=="085c", ATTR{device/latency_timer}="1", SYMLINK+="CAM_RIGHT_WRIST"（✅README）

### 22. starVLA

- **仓库**：https://github.com/starVLA/starVLA ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 4.0k
- **最近更新**：2026-12-10（9 天前，活跃）
- **状态**：活跃
- **能力点**：G1 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：StarVLA: A Lego-like Codebase for Vision-Language-Action Model Developing
- **核心能力特点**：能力拆解：G1 机器人操作 VLA 模型（Vision-Language-Action）：视觉语言动作代码库：按模型、数据、训练器、配置与评测分层解耦，组件可插拔替换，便于快速试验新组合。｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.10（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux（✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：`authors`、`keywords`、`license`、`classifiers`、`huggingface_hub`、`requests`、`accelerate`、`json_numpy`、`websockets`、`msgpack`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 policy-server、robocasa-eval、train）；镜像含 CUDA 运行时；README 佐证：<p align="center">An open-source research platform for integrating and exploring cutting-edge technologies for generalist robots.</p> ｜ Empty reload_modules means full load all model. However, starVLA does not save  optimizer state. It requires a lot of  memory/disk and bring limited benefit.；README 佐证：<p align="center">An open-source research platform for integrating and exploring cutting-edge technologies for generalist robots.</p> ｜ Empty reload_modules means full load all model. However, starVLA does not save  optimizer state. It requires a lot of  memory/disk and bring limited benefit.（✅README + ✅实测（Dockerfile） + ✅实测（仓库 compose 文件））

### 23. robotics_essentials_ros2

- **仓库**：https://github.com/henki-robotics/robotics_essentials_ros2 ｜ **许可**：未检出 ｜ **星标**：⭐ 2.7k
- **最近更新**：2025-11-25（389 天前，停更风险）
- **状态**：停更389天
- **能力点**：G2 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：Learn the basics of robotics through hands-on experience using ROS 2 and Gazebo simulation.
- **核心能力特点**：能力拆解：G2 机器人训练/数据采集平台：ROS2 机器人学入门实战（配套仿真）｜吸收路径：🅳读源码
- **开发环境**：CMake + C++ 编译器 ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：ROS（✅实测（GitHub topics））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker Compose 编排（含 robotics_essentials_ros2）（✅实测（仓库 compose 文件））

### 24. robosuite

- **仓库**：https://github.com/ARISE-Initiative/robosuite ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 2.7k
- **最近更新**：2026-11-27（22 天前，活跃）
- **状态**：活跃
- **能力点**：G2 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：robosuite: A Modular Simulation Framework and Benchmark for Robot Learning
- **核心能力特点**：能力拆解：G2 机器人训练/数据采集平台：模块化机器人仿真框架与基准｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.10–3.11（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`mink`、`mujoco`、`numba`、`numpy`、`qpsolvers`、`scipy`（✅实测（PyPI requires_dist））
- **运行环境 · 部署要求**：PyPI 官方包 robosuite 1.5.2（pip/uv 安装）（✅实测（PyPI））

### 25. Gymnasium-Robotics

- **仓库**：https://github.com/Farama-Foundation/Gymnasium-Robotics ｜ **许可**：MIT ｜ **星标**：⭐ 1.9k
- **最近更新**：2026-11-23（26 天前，活跃）
- **状态**：活跃
- **能力点**：G2 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：A collection of robotics simulation environments for reinforcement learning
- **核心能力特点**：能力拆解：G2 机器人训练/数据采集平台：面向强化学习的机器人仿真环境集｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.11–3.15（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Windows、macOS（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`Jinja2`、`PettingZoo`、`gymnasium`、`mujoco`、`numpy`（✅实测（PyPI requires_dist））
- **运行环境 · 部署要求**：README 佐证：To install the Gymnasium-Robotics environments use pip install gymnasium-robotics ｜ We support and test for Linux and macOS. We will accept PRs related to Windows, but do not officially support it.；PyPI 官方包 gymnasium-robotics 1.4.2（pip/uv 安装）；README 佐证：To install the Gymnasium-Robotics environments use pip install gymnasium-robotics ｜ We support and test for Linux and macOS. We will accept PRs related to Windows, but do not officially support it.（✅README + ✅实测（PyPI））

### 26. RoboVerse

- **仓库**：https://github.com/RoboVerseOrg/RoboVerse ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 1.9k
- **最近更新**：2026-11-28（21 天前，活跃）
- **状态**：活跃
- **能力点**：G2 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：RoboVerse: Towards a Unified Platform, Dataset and Benchmark for Scalable and Generalizable Robot Learning
- **核心能力特点**：能力拆解：G2 机器人训练/数据采集平台：统一平台 / 数据集 / 基准的具身机器人套件｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.10–3.11（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、CUDA/ROCm（✅实测（CI 工作流） + ✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`sphinx-autobuild`、`sphinxcontrib.spelling`、`sphinx`、`pydata_sphinx_theme`、`pillow`、`sphinx_copybutton`、`myst-parser`、`sphinx-subfigure`、`sphinxcontrib-video`、`sphinx-togglebutton`、`sphinx_design`、`sphinxcontrib-mermaid`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：python -m pip install -e "packages/metasim[mujoco]" -e ".[mujoco]"   # MetaSim first, then RoboVerse ｜ python -m pip install -e "packages/metasim[dev,examples,mujoco]" -e ".[dev,mujoco]"；README 佐证：python -m pip install -e "packages/metasim[mujoco]" -e ".[mujoco]"   # MetaSim first, then RoboVerse ｜ python -m pip install -e "packages/metasim[dev,examples,mujoco]" -e ".[dev,mujoco]"（✅README）

### 27. gz-sim

- **仓库**：https://github.com/gazebosim/gz-sim ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 1.6k
- **最近更新**：2026-12-11（8 天前，活跃）
- **状态**：活跃
- **能力点**：G2 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：Open source robotics simulator. The latest version of Gazebo.
- **核心能力特点**：能力拆解：G2 机器人训练/数据采集平台：机器人仿真器：提供高保真物理、渲染与传感器模型，可通过图形界面、插件与消息服务接入，支持在远程服务器运行。｜吸收路径：🅰
- **开发环境**：CMake + C++ 编译器 ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 28. copper-rs

- **仓库**：https://github.com/copper-project/copper-rs ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 1.6k
- **最近更新**：2026-11-27（22 天前，活跃）
- **状态**：活跃
- **能力点**：G2 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：Copper is an operating system for robots - build, run, and replay your entire robot deterministically.
- **核心能力特点**：能力拆解：G2 机器人训练/数据采集平台：机器人操作系统（Rust 实现）｜吸收路径：🅱
- **开发环境**：cargo（crates.io 包 copper-rs） ｜ **版本要求**：Rust ≥1.98（MSRV）（✅实测（仓库 Cargo.toml））
- **运行环境 · 系统平台**：Linux、ROS、CUDA/ROCm、macOS（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 nvidia/cuda:12.6.1-devel-ubuntu22.04、osrf/ros:jazzy-desktop）；镜像含 CUDA 运行时；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：static robot task graphs, from Linux to bare metal. ｜ **Static by design:** task graphs are declared in RON and wired at compile time. | **Runs anywhere:** Linux, macOS, SBCs, and bare-metal microcontrollers. |；README 佐证：static robot task graphs, from Linux to bare metal. ｜ **Static by design:** task graphs are declared in RON and wired at compile time. | **Runs anywhere:** Linux, macOS, SBCs, and bare-metal microcontrollers. |（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 29. SimplerEnv

- **仓库**：https://github.com/simpler-env/SimplerEnv ｜ **许可**：MIT ｜ **星标**：⭐ 1.2k
- **最近更新**：2026-09-30（80 天前）
- **状态**：活跃
- **能力点**：G1 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：Evaluating and reproducing real-world robot manipulation policies (e.g., RT-1, RT-1-X, Octo) in simulation under common setups (e.g., Google Robot, WidowX+Bridge) (CoRL 2024)
- **核心能力特点**：能力拆解：G1 机器人操作 VLA：真实机器人操作策略的评测与复现环境｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：>=3.10；依赖约束 python=3.10、numpy==1.24.4、tensorflow==2.15.0（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：CUDA/ROCm（📘文档）
- **运行环境 · 依赖项**：`numpy`、`tensorflow_datasets`、`tensorflow_hub`、`rlds`、`tf_agents`、`dm-reverb`、`apache_beam`、`tfds-nightly`、`tfp-nightly`、`matplotlib`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：An NVIDIA GPU (ideally RTX; for non-RTX GPUs, such as 1080Ti and A100, environments that involve ray tracing will be slow). Currently TPU is not supported as SAPIEN requires a GPU to run. ｜ Create an anaconda environment:；README 佐证：An NVIDIA GPU (ideally RTX; for non-RTX GPUs, such as 1080Ti and A100, environments that involve ray tracing will be slow). Currently TPU is not supported as SAPIEN requires a GPU to run. ｜ Create an anaconda environment:（✅README）

### 30. CALVIN

- **仓库**：https://github.com/mees/calvin ｜ **许可**：MIT ｜ **星标**：⭐ 1.0k
- **最近更新**：2025-09-08（467 天前，停更风险）
- **状态**：停更467天
- **能力点**：G1 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：CALVIN - A benchmark for Language-Conditioned Policy Learning for Long-Horizon Robot Manipulation Tasks
- **核心能力特点**：能力拆解：G1 机器人操作 VLA：语言条件策略学习基准（CALVIN）｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python ≥3.9（参考下限）；依赖约束 python=3.8（✅README（依赖版本约束））
- **运行环境 · 系统平台**：Linux、CUDA/ROCm（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`black`、`flake8`、`isort`、`pre-commit`、`mypy`、`pytest`、`pytest-cov`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：$ conda create -n calvin_venv python=3.8  # or use virtualenv ｜ $ conda activate calvin_venv；README 佐证：$ conda create -n calvin_venv python=3.8  # or use virtualenv ｜ $ conda activate calvin_venv（✅README）

### 31. Awesome-RL-VLA

- **仓库**：https://github.com/Denghaoyuan123/Awesome-RL-VLA ｜ **许可**：未检出 ｜ **星标**：⭐ 893
- **最近更新**：2026-05-18（215 天前，停更风险）
- **状态**：停更215天
- **能力点**：G1 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：A Survey on Reinforcement Learning of Vision-Language-Action Models for Robotic Manipulation
- **核心能力特点**：能力拆解：G1 机器人操作 VLA：视觉-语言-动作模型的强化学习综述与资源清单｜吸收路径：🅳读源码
- **开发环境**：（仓库无语言元数据，以官方仓库声明为准） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：Test-time RL-VLA adapts behavior during deployment through lightweight updates, addressing the expensive cost of full model fine-tuning in real-world scenarios. ｜ **Memory Buffer Guidance**: Retrieving relevant historical experiences during inference；README 佐证：Test-time RL-VLA adapts behavior during deployment through lightweight updates, addressing the expensive cost of full model fine-tuning in real-world scenarios. ｜ **Memory Buffer Guidance**: Retrieving relevant historical experiences during inference（✅README）

### 32. SpatialVLA

- **仓库**：https://github.com/SpatialVLA/SpatialVLA ｜ **许可**：未检出 ｜ **星标**：⭐ 737
- **最近更新**：2025-06-23（544 天前，停更风险）
- **状态**：停更544天
- **能力点**：G1 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：🔥 SpatialVLA: a spatial-enhanced vision-language-action model that is trained on 1.1 Million real robot episodes. Accepted at RSS 2025.
- **核心能力特点**：能力拆解：G1 机器人操作 VLA：空间增强的视觉-语言-动作模型｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.10；依赖约束 python=3.10（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux（📘文档）
- **运行环境 · 依赖项**：`classifiers`、`torch`、`accelerate`、`deepspeed`、`deepspeed-kernels`、`dlimp @ git+https://github.com/SpatialVLA/dlimp_custom.git`、`einops`、`numpy`、`peft`、`pillow`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：purely huggingFace-based, concise code with efficient performance. ｜ During the runtime process, a large amount of data is cached in the CPU content. To better manage and allocate content, we have replaced the memory management tool library with tcmalloc.；README 佐证：purely huggingFace-based, concise code with efficient performance. ｜ During the runtime process, a large amount of data is cached in the CPU content. To better manage and allocate content, we have replaced the memory management tool library with tcmalloc.（✅README）

### 33. vla-evaluation-harness

- **仓库**：https://github.com/allenai/vla-evaluation-harness ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 685
- **最近更新**：2026-11-27（22 天前，活跃）
- **状态**：活跃
- **能力点**：G1 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：One framework to evaluate any VLA model on any robot simulation benchmark.
- **核心能力特点**：能力拆解：G1 机器人操作 VLA：任意 VLA 模型 × 任意机器人仿真器的统一评测框架｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包），构建后端 hatchling ｜ **版本要求**：>=3.11（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`dynamic`、`license`、`anyio`、`chrono-daemon`、SQLite、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 ${BASE_IMAGE}、${BEHAVIOR_IMAGE}）；镜像含 CUDA 运行时；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：**Batch Parallel Evaluation** | Episode sharding + batched GPU inference → **47× throughput** (2 000 LIBERO episodes in 18 min on 1× H100). Details（#batch-parallel-evaluation） | ｜ Requires Python 3.11+ and SQLite 3.24+ with JSON support for recording. A uv-managed；README 佐证：**Batch Parallel Evaluation** | Episode sharding + batched GPU inference → **47× throughput** (2 000 LIBERO episodes in 18 min on 1× H100). Details（#batch-parallel-evaluation） | ｜ Requires Python 3.11+ and SQLite 3.24+ with JSON support for recording. A uv-managed（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 34. tau-0-vla

- **仓库**：https://github.com/sii-research/tau-0-vla ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 646
- **最近更新**：2026-10-13（67 天前）
- **状态**：活跃
- **能力点**：G1 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：This repo is the official implementation of "τ0-VLA: a Hierarchical Robot Foundation Model with World-Model-Guided Test-Time Computation".
- **核心能力特点**：能力拆解：G1 机器人操作 VLA：层级化视觉-语言-动作模型｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.11（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：CUDA/ROCm（📘文档）
- **运行环境 · 依赖项**：`license-files`、`classifiers`、`torch`、`transformers`、`accelerate`、`peft`、`safetensors`、`numpy`、`scipy`、`einops`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：Hugging Face（https://huggingface.co/sii-research/tau-0-vla）. ｜ manipulation. A memory-augmented high-level policy generates the next subtask；README 佐证：Hugging Face（https://huggingface.co/sii-research/tau-0-vla）. ｜ manipulation. A memory-augmented high-level policy generates the next subtask（✅README）

### 35. OpenHelix

- **仓库**：https://github.com/OpenHelix-Team/OpenHelix ｜ **许可**：MIT ｜ **星标**：⭐ 401
- **最近更新**：2025-08-27（479 天前，停更风险）
- **状态**：停更479天
- **能力点**：G1 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：OpenHelix: An Open-source Dual-System VLA Model for Robotic Manipulation
- **核心能力特点**：能力拆解：G1 机器人操作 VLA：开源双系统 VLA 操作模型｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.8；依赖约束 python=3.8、setuptools==57.5.0、flash-attn==2.5.9.post1（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：`authors`、`keywords`、`license`、`classifiers`、`torch`、`torchvision`、`torchaudio`、`clip @ git+https://github.com/openai/CLIP.git`、`typed-argument-parser`、`absl-py`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：<a href="https://anaconda.org/"> ｜ <a href="https://huggingface.co/OpenHelix/openhelix">；README 佐证：<a href="https://anaconda.org/"> ｜ <a href="https://huggingface.co/OpenHelix/openhelix">（✅README）

### 36. RISE

- **仓库**：https://github.com/OpenDriveLab/RISE ｜ **许可**：未检出 ｜ **星标**：⭐ 396
- **最近更新**：2026-07-06（166 天前）
- **状态**：活跃
- **能力点**：G1 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：[RSS 2026] Code for RISE: Self-Improving Robot Policy with Compositional World Model
- **核心能力特点**：能力拆解：G1 机器人操作 VLA：自我改进的机器人策略（RSS 2026）｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python >=3.10（✅实测（仓库 pyproject.toml requires-python））
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：`dm-tree>`、`msgpack>`、`numpy>`、`pillow>`、`tree>`、`websockets>`、`torch`、`torchvision`、`decord`、`dm_tree`、`h5py`、`matplotlib`（✅实测（仓库 pyproject.toml） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 aloha_ros_nodes、openpi_server、ros_master、runtime）（✅实测（仓库 compose 文件））

### 37. phosphobot

- **仓库**：https://github.com/phospho-app/phosphobot ｜ **许可**：MIT ｜ **星标**：⭐ 394
- **最近更新**：2026-09-15（95 天前）
- **状态**：活跃
- **能力点**：G1 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：Control AI robots. Community-driven UI middleware for controlling robots, recording datasets, training action models. Compatible with SO-100 and SO-101
- **核心能力特点**：能力拆解：G1 机器人操作 VLA：社区驱动的机器人控制 UI 中间件｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.10（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Windows、macOS（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`async-property`、`av`、`datasets`、`dynamixel-sdk`、`fastapi`、`fastparquet`、`feetech-servo-sdk`、`go2-webrtc-connect`（✅实测（PyPI requires_dist））
- **运行环境 · 部署要求**：README 佐证：🤗 Fully compatible with LeRobot and HuggingFace ｜ 🖥️ Runs on macOS, Linux and Windows；PyPI 官方包 phosphobot 0.3.134（pip/uv 安装）；README 佐证：🤗 Fully compatible with LeRobot and HuggingFace ｜ 🖥️ Runs on macOS, Linux and Windows（✅README + ✅实测（PyPI））

### 38. InternManip

- **仓库**：https://github.com/Sage-PhysicalAI/InternManip ｜ **许可**：MIT ｜ **星标**：⭐ 177
- **最近更新**：2025-10-15（430 天前，停更风险）
- **状态**：停更430天
- **能力点**：G2 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：An All-in-one robot manipulation learning suite for policy models training and evaluation on various datasets and benchmarks.
- **核心能力特点**：能力拆解：G2 机器人训练/数据采集平台：一体化机器人操作学习套件（数据到策略）｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：>=3.8（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：跨平台（OS Independent）、CUDA/ROCm（✅实测（仓库 pyproject.toml 平台分类器） + 📘文档）
- **运行环境 · 依赖项**：`fastapi`、`pillow`、`pydantic`、`ray`、`requests`、`transformers`、`uvicorn`、`tree`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：**\[2025/07\]** Try the SOTA models on GenManip at Gradio Demo（https://huggingface.co/spaces/InternRobotics/InternManip-eval-demo）. ｜ CUDA 12.4；README 佐证：**\[2025/07\]** Try the SOTA models on GenManip at Gradio Demo（https://huggingface.co/spaces/InternRobotics/InternManip-eval-demo）. ｜ The GPU requirements for model running and simulation are different, as shown in the table below:（✅README）

### 39. transact

- **仓库**：https://github.com/transitiverobotics/transact ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 137
- **最近更新**：2026-10-27（53 天前）
- **状态**：活跃
- **能力点**：G2 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：An Open-source Robot Fleet Management Dashboard
- **核心能力特点**：能力拆解：G2 机器人训练/数据采集平台：开源机器人车队管理面板｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：`@radix-ui/react-accordion@^1.2.1`、`@radix-ui/react-avatar@^1.1.1`、`@radix-ui/react-dialog@^1.1.2`、`@radix-ui/react-dropdown-menu@^2.1.2`、`@radix-ui/react-icons@^1.3.0`、`@radix-ui/react-label@^2.1.0`、`@radix-ui/react-scroll-area@^1.2.0`、`@radix-ui/react-select@^2.1.2`、`@radix-ui/react-slot@^1.1.0`、`@radix-ui/react-tooltip@^1.1.3`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：1. Run npm install to install all dependencies.；README 佐证：1. Run npm install to install all dependencies.（✅README）

### 40. remroc

- **仓库**：https://github.com/boschresearch/remroc ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 66
- **最近更新**：2025-11-05（409 天前，停更风险）
- **状态**：停更409天
- **能力点**：G2 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：This repository contains the code for the Realistic Multi-Robot Coordination (ReMRoC) Framework.
- **核心能力特点**：能力拆解：G2 机器人训练/数据采集平台：真实多机器人任务编排与执行｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

<a id="grp-science"></a>
## AI4Science：结构预测 · 气象地球 · 形式化验证（64 项）

> 科学基础模型的三条主线，**验证方式完全不同**（对应能力编号 G3 蛋白质/生物分子预测、G4 气象/地球科学基础模型、G5 定理证明/形式化数学）：结构预测有实验结构对拍、气象气候有再分析资料回归、**形式化数学的证明可被机器检查**。**选型要点**：要「可证伪」选 G5，要「可回归的数值预测」选 G4，要「可对拍的结构」选 G3。

### 1. timesfm

- **仓库**：https://github.com/google-research/timesfm ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 36.3k
- **最近更新**：2026-11-13（36 天前）
- **状态**：活跃
- **能力点**：C5 G4 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：TimesFM (Time Series Foundation Model) is a pretrained time-series foundation model developed by Google Research for time-series forecasting.
- **核心能力特点**：能力拆解：G4 气象/地球科学基础模型：时序基础模型：预训练后可零样本预测多变量序列并支持协变量，覆盖主流预测基准，可直接接大数据平台或表格工具。 / C5 端侧推理｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.10（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`authors`、`license`、`numpy`、`huggingface_hub`、`safetensors`、`anyio`、`certifi`、`click`、`filelock`、`fsspec`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：google/timesfm-3.0-pytorch（https://huggingface.co/google/timesfm-3.0-pytorch）. Checkpoints up to 2.5: ｜ TimesFM Hugging Face Collection（https://huggingface.co/collections/google/timesfm-release-66e4be5fdb56e960c1e482a6）.；README 佐证：google/timesfm-3.0-pytorch（https://huggingface.co/google/timesfm-3.0-pytorch）. Checkpoints up to 2.5: ｜ TimesFM Hugging Face Collection（https://huggingface.co/collections/google/timesfm-release-66e4be5fdb56e960c1e482a6）.（✅README）

### 2. math

- **仓库**：https://github.com/openai/math ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 19.5k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：G5 K1 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：G5 定理证明/形式化数学：数学手稿与形式化证明集：由模型产出并附人工与机器校验进度，可作数学推理能力的对照素材与基准语料。 / K1 官方 Cookbook（代码配方库）
- **核心能力特点**：能力拆解：G5 定理证明/形式化数学：数学手稿与形式化证明集：由模型产出并附人工与机器校验进度，可作数学推理能力的对照素材与基准语料。 / K1 官方 Cookbook（代码配方库）｜吸收路径：🔖选型参考
- **开发环境**：（仓库无语言元数据，以官方仓库声明为准） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 3. alphafold

- **仓库**：https://github.com/google-deepmind/alphafold ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 15.0k（较 11-20 +6）
- **最近更新**：2026-04-22（241 天前，停更风险）
- **状态**：停更241天
- **能力点**：G3 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：Open source code for AlphaFold 2.
- **核心能力特点**：能力拆解：G3 AF3 开源｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.10（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、容器化、CUDA/ROCm（✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`dynamic`、`authors`、`license`、`classifiers`、`absl-py`、`biopython`、`dm-haiku`、`docker`、`jax`、`matplotlib`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 nvidia/cuda:${CUDA}-cudnn8-runtime-ubuntu20.04）；镜像含 CUDA 运行时；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：You will need a machine running Linux, AlphaFold does not support other ｜ genetic databases (SSD storage is recommended) and a modern NVIDIA GPU (GPUs；PyPI 官方包 alphafold 2.0.0（pip/uv 安装）；README 佐证：You will need a machine running Linux, AlphaFold does not support other ｜ genetic databases (SSD storage is recommended) and a modern NVIDIA GPU (GPUs（✅README + ✅实测（Dockerfile） + ✅实测（PyPI） + ✅实测（仓库 Dockerfile））

### 4. Time-Series-Library

- **仓库**：https://github.com/thuml/Time-Series-Library ｜ **许可**：MIT ｜ **星标**：⭐ 13.2k
- **最近更新**：2026-04-18（245 天前，停更风险）
- **状态**：停更245天
- **能力点**：G4 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：A Library for Advanced Deep Time Series Models for General Time Series Analysis.
- **核心能力特点**：能力拆解：G4 气象/地球科学基础模型：清华时序研究团队的深度时序模型库：统一代码库覆盖长短期预测、插补、异常检测与分类五类任务，集成主流模型与零样本时序大模型评测脚本，配套基准排行榜与深度时序综述，适合读实现与选型参考｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python ≥3.9（参考下限）；依赖约束 python=3.11、torch==2.5.1（✅README（依赖版本约束））
- **运行环境 · 系统平台**：Linux、容器化、CUDA/ROCm（📘文档）
- **运行环境 · 依赖项**：`einops`、`local-attention`、`reformer-pytorch`、`numpy`、`scipy`、`scikit-learn`、`pandas`、`matplotlib`、`sktime`、`sympy`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 dev_tslib、workspace_data）；镜像含 CUDA 运行时；README 佐证：2. Create a new Conda environment. ｜ conda create -n tslib python=3.11；README 佐证：2. Create a new Conda environment. ｜ conda create -n tslib python=3.11（✅README + ✅实测（Dockerfile） + ✅实测（仓库 compose 文件））

### 5. z3

- **仓库**：https://github.com/Z3Prover/z3 ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 13.1k
- **最近更新**：2026-12-13（6 天前，活跃）
- **状态**：活跃
- **能力点**：G5 J3 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：The Z3 Theorem Prover
- **核心能力特点**：能力拆解：G5 定理证明/形式化数学：定理证明器：面向可满足性与一阶理论的求解内核，提供多种语言绑定，可嵌入程序验证与约束求解流程。 / J3 深度学习基础框架 / 算子｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：macOS、Linux、Windows、Android、浏览器/Web（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 ${BASE_IMAGE}）；README 佐证：It is licensed under the MIT license（LICENSE.txt）. Windows binary distributions include C++ runtime redistributables（https://visualstudio.microsoft.com/license-terms/vs2022-cruntime/） ｜ WASM Build | Windows Build | CI | Finite-Field Regressions |；README 佐证：It is licensed under the MIT license（LICENSE.txt）. Windows binary distributions include C++ runtime redistributables（https://visualstudio.microsoft.com/license-terms/vs2022-cruntime/） ｜ WASM Build | Windows Build | CI | Finite-Field Regressions |（✅README + ✅实测（仓库 Dockerfile））

### 6. lean4

- **仓库**：https://github.com/leanprover/lean4 ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 10.9k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：G5 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：Lean 4 programming language and theorem prover
- **核心能力特点**：能力拆解：G5 定理证明/形式化数学：交互式定理证明语言：依赖类型系统加自动化策略，配套包管理与教程，可作形式化验证的底座。｜吸收路径：🅰
- **开发环境**：（仓库无语言元数据，以官方仓库声明为准） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 7. sktime

- **仓库**：https://github.com/sktime/sktime ｜ **许可**：BSD-3-Clause ｜ **星标**：⭐ 10.1k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：G4 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：A unified framework for machine learning with time series
- **核心能力特点**：能力拆解：G4 气象/地球科学基础模型：统一时间序列机器学习框架：预测、分类、聚类、异常/变点检测等任务的统一接口，自带专用算法与 scikit-learn 兼容的组合构建（管道、调参、集成），并提供 statsmodels、tsfresh、fbprophet 等相关库的适配｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.11–3.15（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Windows、macOS（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 jupyter/scipy-notebook:python-3.11.6）；README 佐证：Type                            | Platforms                               | ｜ **Operating system**: macOS X · Linux · Windows 8.1 or higher；README 佐证：Type                            | Platforms                               | ｜ **Operating system**: macOS X · Linux · Windows 8.1 or higher（✅README + ✅实测（仓库 Dockerfile））

### 8. alphafold3

- **仓库**：https://github.com/google-deepmind/alphafold3 ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 8.9k
- **最近更新**：2026-12-10（9 天前，活跃）
- **状态**：活跃
- **能力点**：G3 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：AlphaFold 3 inference pipeline.
- **核心能力特点**：能力拆解：G3 蛋白质/生物分子预测（AI4Science）：生物分子结构预测流水线：输入序列与配体即可预测复合物结构，需按官方条款获取权重后在本地或云端运行。｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.12（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、容器化（✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`dynamic`、`license`、`absl-py`、`dm-haiku`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 nvidia/cuda:12.9.2-base-ubuntu24.04）；镜像含 CUDA 运行时；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：Gemini Enterprise Agent Platform on Google Cloud（https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/open-models/alphafold-3）. ｜ docker run -it \；README 佐证：Gemini Enterprise Agent Platform on Google Cloud（https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/open-models/alphafold-3）. ｜ docker run -it \（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 9. graphcast

- **仓库**：https://github.com/google-deepmind/weathernext ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 7.8k（较 11-20 +15）
- **最近更新**：2026-09-04（106 天前）
- **状态**：改名→google-deepmind/weathernext（原 google-deepmind/graphcast）
- **能力点**：G4 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：G4 气象 GNN
- **核心能力特点**：能力拆解：G4 气象 GNN｜吸收路径：🅳
- **开发环境**：推理框架侧（vLLM / SGLang / transformers）+ 权重文件（不在本仓库） ｜ **版本要求**：未检出（权重与模型发布类：仓库主体是权重/模型发布；运行前提在推理框架与权重版本（vLLM/transformers + 权重文件），不在仓库内声明版本下限；实证信号：依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：权重与模型发布类）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：`chex`、`colabtools`、`dask`、`dinosaur-dycore`、`dm-haiku`、`dm-tree`、`gdm-xarray-jax @ git+https://github.com/google-deepmind/xarray_jax.git@v0.1.1`、`fiddle`、`h5netcdf`、`jax`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：platforms: ｜ suitable for lower memory and compute constraints (e.g., local testing or；README 佐证：suitable for lower memory and compute constraints (e.g., local testing or ｜ single TPUs or GPUs). Not expected to match the performance of the larger（✅README）

### 10. deepchem

- **仓库**：https://github.com/deepchem/deepchem ｜ **许可**：MIT ｜ **星标**：⭐ 7.2k
- **最近更新**：2026-08-20（121 天前）
- **状态**：活跃
- **能力点**：G3 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：Democratizing Deep-Learning for Drug Discovery, Quantum Chemistry, Materials Science and Biology
- **核心能力特点**：能力拆解：G3 蛋白质/生物分子预测（AI4Science）：面向药物发现、材料科学、量子化学与生物学的深度学习开源工具链：分子特征化、性质预测与生成模型统一封装，兼容 TensorFlow、PyTorch、Jax 后端，附从入门到分子机器学习的系统教程序列｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.8–3.11（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Windows、容器化、CUDA/ROCm（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：CUDA/ROCm 加速环境（📘文档）
- **运行环境 · 部署要求**：README 佐证：DeepChem currently supports Python 3.7 through 3.10 and requires these packages on any condition. ｜ DeepChem stable version can be installed using pip or conda as；README 佐证：DeepChem currently supports Python 3.7 through 3.10 and requires these packages on any condition. ｜ DeepChem stable version can be installed using pip or conda as（✅README）

### 11. OLMo 2

- **仓库**：https://github.com/allenai/OLMo ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 6.7k（较 11-20 +10）
- **最近更新**：2025-11-24（390 天前，停更风险）
- **状态**：停更390天 ｜ 研究档案型（权重在 HF/官方服务迭代，非退场）
- **能力点**：G3 J2 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：Modeling, training, eval, and inference code for OLMo
- **核心能力特点**：能力拆解：G3/J2 全开放模型（数据+代码+权重+日志）｜吸收路径：🅳
- **历史体检结论**：权重在 HF 迭代，本仓是发布说明
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.10；依赖约束 nproc_per_node=8（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、CUDA/ROCm（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：`pygsheets`、`transformers>`、`black>`、`isort>`、`mypy>`、`pytest>`、`ipython>`、`autopep8>`、`flake8>`、`ipdb>`、`flake8-pyi>`、`Flake8-pyproject>`（✅实测（仓库 pyproject.toml） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 ghcr.io/allenai/pytorch:2.2.2-cuda11.8-python3.11、olmo-torch2-base）；镜像含 CUDA 运行时；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：pip install -e .[all] ｜ pip install ai2-olmo；README 佐证：pip install -e .[all] ｜ pip install ai2-olmo（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 12. Informer2020

- **仓库**：https://github.com/zhouhaoyi/Informer2020 ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 6.5k
- **最近更新**：2025-06-20（547 天前，停更风险）
- **状态**：停更547天
- **能力点**：G4 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：The GitHub repository for the paper "Informer" accepted by AAAI 2021.
- **核心能力特点**：能力拆解：G4 气象/地球科学基础模型：AAAI 2021 最佳论文 Informer 的官方 PyTorch 实现：面向长序列时序预测的 ProbSparse 稀疏注意力——按注意力得分长尾分布挑选活跃查询，附 ETT 等数据集与可复现实验脚本（⚠️ 2025-06 后停更）｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：`matplotlib`、`numpy`、`pandas`、`scikit_learn`、`torch`、`python=3.6`、`pip`、`matplotlib==3.1.1`、`numpy==1.19.4`、`pandas==0.25.1`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 continuumio/miniconda3:4.7.12）；README 佐证：Python 3.6 ｜ pip install -r requirements.txt；README 佐证：pip install -r requirements.txt ｜ use_amp --inverse --use_gpu <use_gpu> --gpu <gpu> --use_multi_gpu --devices <devices>（✅README + ✅实测（仓库 Dockerfile））

### 13. chronos-forecasting

- **仓库**：https://github.com/amazon-science/chronos-forecasting ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 6.5k
- **最近更新**：2026-12-10（9 天前，活跃）
- **状态**：活跃
- **能力点**：G4 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：Chronos: Pretrained Models for Time Series Forecasting
- **核心能力特点**：能力拆解：G4 气象/地球科学基础模型：Amazon 预训练时序预测模型家族：把时间序列经缩放与量化转成 token 用语言模型训练，Chronos 系列支持单变量/多变量/协变量与文本引导预测，五档规模从 CPU 边缘设备到 GPU，输出 103 个分位数的概率预测｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 hatchling ｜ **版本要求**：>=3.10（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`dynamic`、`authors`、`license`、`classifiers`、`torch`、`transformers`、`accelerate`、`numpy`、`einops`、`pandas`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：chronos-3-tiny（https://huggingface.co/amazon/chronos-3-tiny） | 25M | 49.5MB | Fastest on CPU; edge devices or strict latency limits | ｜ chronos-3-mini（https://huggingface.co/amazon/chronos-3-mini） | 46M | 92.9MB | Edge devices and CPUs with few cores; more accurate than tiny at almost the same cost |；README 佐证：chronos-3-tiny（https://huggingface.co/amazon/chronos-3-tiny） | 25M | 49.5MB | Fastest on CPU; edge devices or strict latency limits | ｜ chronos-3-mini（https://huggingface.co/amazon/chronos-3-mini） | 46M | 92.9MB | Edge devices and CPUs with few cores; more accurate than tiny at almost the same cost |（✅README）

### 14. PINNs

- **仓库**：https://github.com/maziarraissi/PINNs ｜ **许可**：MIT ｜ **星标**：⭐ 6.3k
- **最近更新**：2026-02-11（311 天前，停更风险）
- **状态**：停更311天
- **能力点**：G3 J3 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：Physics Informed Deep Learning: Data-driven Solutions and Discovery of Nonlinear Partial Differential Equations
- **核心能力特点**：能力拆解：G3 蛋白质/生物分子预测（AI4Science）：物理约束神经网络参考实现：把方程残差写进损失，同时求解正问题与反演，是该路线的源头代码。 / J3 深度学习基础框架 / 算子｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 15. Rocq

- **仓库**：https://github.com/rocq-prover/rocq ｜ **许可**：LGPL-2.1 ｜ **星标**：⭐ 5.7k
- **最近更新**：2026-11-27（22 天前，活跃）
- **状态**：活跃
- **能力点**：G5 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：The Rocq Prover is an interactive theorem prover, or proof assistant. It provides a formal language to write mathematical definitions, executable algorithms and theorems together with an environment f
- **核心能力特点**：能力拆解：G5 定理证明/形式化数学：Rocq（Coq）交互式定理证明器｜吸收路径：🅳读源码
- **开发环境**：（仓库无语言元数据，以官方仓库声明为准） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 ubuntu:22.04、ubuntu:24.04）；README 佐证：lists several other active platforms.；README 佐证：lists several other active platforms.（✅README + ✅实测（仓库 Dockerfile））

### 16. gluonts

- **仓库**：https://github.com/awslabs/gluonts ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 5.3k
- **最近更新**：2026-12-07（12 天前，活跃）
- **状态**：活跃
- **能力点**：G4 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：Probabilistic time series modeling in Python
- **核心能力特点**：能力拆解：G4 气象/地球科学基础模型：概率时序建模库：基于 PyTorch 的深度模型（DeepAR 等）训练与概率预测，数据集抽象支持 Pandas 输入与训练/验证切分，输出含置信区间的分布预测，是多家时序模型共用的底层组件｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 hatchling ｜ **版本要求**：>=3.10,<3.15；依赖约束 prediction_length=12、windows=3（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、Windows（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`license`、`authors`、`maintainers`、`classifiers`、`keywords`、`numpy`、`,`、`3.12`、`pytorchts`、`torch`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 763104351884.dkr.ecr.us-east-1.amazonaws.com/mxnet-training:1.6.0-gpu-py36-cu101-ubuntu16.04、nvidia/cuda:9.2-cudnn7-runtime-ubuntu18.04）；镜像含 CUDA 运行时；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：GluonTS requires Python 3.10 to 3.14. We recommend using ｜ uv pip install "gluonts[torch]"；README 佐证：GluonTS requires Python 3.10 to 3.14. We recommend using ｜ uv pip install "gluonts[torch]"（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 17. pytorch-forecasting

- **仓库**：https://github.com/sktime/pytorch-forecasting ｜ **许可**：MIT ｜ **星标**：⭐ 5.0k
- **最近更新**：2026-12-11（8 天前，活跃）
- **状态**：活跃
- **能力点**：G4 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：Time series forecasting with PyTorch
- **核心能力特点**：能力拆解：G4 气象/地球科学基础模型：PyTorch 时序预测高级封装：基于 Lightning 在 CPU 与多 GPU 开箱训练，内置时序数据集类处理变量变换、缺失值与多历史长度，提供 TFT、N-BEATS、N-HiTS、DeepAR 等带可解释性的模型与 optuna 调参｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：GPU 加速（✅实测（GitHub topics））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 18. mathlib4

- **仓库**：https://github.com/leanprover-community/mathlib4 ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 4.7k
- **最近更新**：2026-11-28（21 天前，活跃）
- **状态**：活跃
- **能力点**：G5 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：The math library of Lean 4
- **核心能力特点**：能力拆解：G5 定理证明/形式化数学：Lean 4 数学库（形式化数学的事实标准底座）｜吸收路径：🅳读源码
- **开发环境**：（仓库无语言元数据，以官方仓库声明为准） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 debian、mcr.microsoft.com/devcontainers/base:ubuntu）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）（✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 19. deepxde

- **仓库**：https://github.com/lululxvi/deepxde ｜ **许可**：LGPL-2.1 ｜ **星标**：⭐ 4.5k
- **最近更新**：2026-11-16（33 天前）
- **状态**：活跃
- **能力点**：G3 J3 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：A library for scientific machine learning and physics-informed learning
- **核心能力特点**：能力拆解：G3 蛋白质/生物分子预测（AI4Science）：科学机器学习库：把物理方程约束进神经网络，覆盖正反问题、算子学习与多保真数据融合，支持多种张量后端。 / J3 深度学习基础框架 / 算子｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.10–3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`ipython`、`scipy`、`sklearn`、`matplotlib`、`scikit-optimize`、`seaborn`、`tensorflow-probability`、`jupyter`、`jupyterlab`、`notebook`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 horovod/horovod:sha-9b42eda）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：**data-parallel training** on multiple GPUs. ｜ $ pip install deepxde；README 佐证：**data-parallel training** on multiple GPUs. ｜ $ pip install deepxde（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 20. boltz

- **仓库**：https://github.com/jwohlwend/boltz ｜ **许可**：MIT ｜ **星标**：⭐ 4.4k
- **最近更新**：2026-05-29（204 天前，停更风险）
- **状态**：停更204天
- **能力点**：G3 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：Official repository for the Boltz biomolecular interaction models
- **核心能力特点**：能力拆解：G3 蛋白质/生物分子预测（AI4Science）：生物分子互作预测模型族：联合建模复合物结构与结合亲和力，附推理与训练代码，权重以 MIT 许可开放商用。｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 21. esm

- **仓库**：https://github.com/Biohub/esm-archive ｜ **许可**：MIT ｜ **星标**：⭐ 4.2k（较 11-20 -1）
- **最近更新**：2024-02-07（1046 天前，停更风险）
- **状态**：改名→Biohub/esm-archive（原 facebookresearch/esm） ｜ 已归档
- **能力点**：G3 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：Evolutionary Scale Modeling (esm): Pretrained language models for proteins
- **核心能力特点**：能力拆解：G3 蛋白语言模型｜吸收路径：🅰
- **开发环境**：推理框架侧（vLLM / SGLang / transformers）+ 权重文件（不在本仓库） ｜ **版本要求**：未检出（权重与模型发布类：仓库主体是权重/模型发布；运行前提在推理框架与权重版本（vLLM/transformers + 权重文件），不在仓库内声明版本下限；实证信号：仓库未声明任何可机读的环境约束、仓库已归档、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：权重与模型发布类）
- **运行环境 · 系统平台**：CUDA/ROCm（📘文档）
- **运行环境 · 依赖项**：`biopython`、`deepspeed`、`dm-tree`、`ml-collections`、`numpy`、`PyYAML`、`requests`、`scipy`、`tqdm`、`typing-extensions`、`pytorch_lightning`、`wandb`（✅实测（仓库 environment.yml） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：An easy way to get started is to load ESM or ESMFold through the HuggingFace transformers library（https://huggingface.co/docs/transformers/model_doc/esm）, ｜ pip install fair-esm  # latest release, OR:；README 佐证：An easy way to get started is to load ESM or ESMFold through the HuggingFace transformers library（https://huggingface.co/docs/transformers/model_doc/esm）, ｜ pip install fair-esm  # latest release, OR:（✅README）

### 22. Biomni

- **仓库**：https://github.com/snap-stanford/Biomni ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 4.1k
- **最近更新**：2026-12-07（12 天前，活跃）
- **状态**：活跃
- **能力点**：F10 G3 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：Biomni: a general-purpose biomedical AI agent
- **核心能力特点**：能力拆解：G3 蛋白质/生物分子预测（AI4Science）：生物医学研究代理：接检索增强规划与代码执行，自动完成跨子领域的分析任务，附环境配置与密钥管理。 / F10 科研全流程辅助｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 23. openfold

- **仓库**：https://github.com/aqlaboratory/openfold ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 3.5k（较 11-20 +7）
- **最近更新**：2025-12-16（368 天前，停更风险）
- **状态**：停更368天
- **能力点**：G3 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：Trainable, memory-efficient, and GPU-friendly PyTorch reproduction of AlphaFold 2
- **核心能力特点**：能力拆解：G3 AF2 复现（另见 OpenFold3）｜吸收路径：🅱
- **开发环境**：推理框架侧（vLLM / SGLang / transformers）+ 权重文件（不在本仓库） ｜ **版本要求**：未检出（权重与模型发布类：仓库主体是权重/模型发布；运行前提在推理框架与权重版本（vLLM/transformers + 权重文件），不在仓库内声明版本下限；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：权重与模型发布类）
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：`cuda`、`gcc`、`python`、`setuptools`、`pip`、`openmm`、`pdbfixer`、`pytorch-lightning`、`biopython`、`numpy`、`pandas`、`PyYAML`（✅实测（仓库 environment.yml））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 nvidia/cuda:12.1.1-cudnn8-devel-ubuntu22.04）；镜像含 CUDA 运行时；PyPI 官方包 openfold 0.0.1（pip/uv 安装）（✅实测（Dockerfile） + ✅实测（PyPI） + ✅实测（仓库 Dockerfile））

### 24. RFdiffusion

- **仓库**：https://github.com/RosettaCommons/RFdiffusion ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 3.2k
- **最近更新**：2026-10-28（52 天前）
- **状态**：活跃
- **能力点**：G3 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：Code for running RFdiffusion
- **核心能力特点**：能力拆解：G3 蛋白质/生物分子预测（AI4Science）：蛋白质结构生成扩散模型：可按 motif、靶点等条件生成蛋白骨架，覆盖骨架支架、结合物设计、对称寡聚与部分扩散多样化，需自备模型权重与 GPU 环境。｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 25. chai-lab

- **仓库**：https://github.com/chaidiscovery/chai-lab ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 2.0k
- **最近更新**：2026-11-19（30 天前，活跃）
- **状态**：活跃
- **能力点**：G3 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：Chai-1, SOTA model for biomolecular structure prediction
- **核心能力特点**：能力拆解：G3 蛋白质/生物分子预测（AI4Science）：生物分子结构预测基础模型：统一预测蛋白、小分子、DNA、RNA 与糖基化结构，可用 MSA 与模板增强，提供命令行与 Python 接口，需 CUDA GPU。｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 26. mattergen

- **仓库**：https://github.com/microsoft/mattergen ｜ **许可**：MIT ｜ **星标**：⭐ 1.9k
- **最近更新**：2026-12-10（9 天前，活跃）
- **状态**：活跃
- **能力点**：G3 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：Official implementation of MatterGen -- a generative model for inorganic materials design across the periodic table that can be fine-tuned to steer the generation towards a wide range of property constraints.
- **核心能力特点**：能力拆解：G3 蛋白质/生物分子预测（AI4Science）：无机材料生成模型：在元素周期表范围内采样晶体结构，支持按化学体系、空间群、带隙与磁密度等性质微调定向生成，并提供多套预训练检查点。｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 27. WRF

- **仓库**：https://github.com/wrf-model/WRF ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 1.8k
- **最近更新**：2026-11-23（26 天前，活跃）
- **状态**：活跃
- **能力点**：G4 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：The official repository for the Weather Research and Forecasting (WRF) model
- **核心能力特点**：能力拆解：G4 气象/地球科学基础模型：数值天气预报的业务级同化与模式系统｜吸收路径：🅱
- **开发环境**：（仓库无语言元数据，以官方仓库声明为准） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux、命令行工具（✅实测（CI 矩阵） + ✅实测（GitHub topics））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 28. mathlib3

- **仓库**：https://github.com/leanprover-community/mathlib3 ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 1.7k
- **最近更新**：2026-11-06（43 天前）
- **状态**：已归档
- **能力点**：G5 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：Lean 3's obsolete mathematical components library: please use mathlib4
- **核心能力特点**：能力拆解：G5 定理证明/形式化数学：Lean 3 时代数学库（历史归档）｜吸收路径：🅳读源码
- **开发环境**：（仓库无语言元数据，以官方仓库声明为准） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、仓库已归档、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 debian、gitpod/workspace-base）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）（✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 29. mace

- **仓库**：https://github.com/ACEsuit/mace ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 1.5k
- **最近更新**：2026-12-17（2 天前，活跃）
- **状态**：活跃
- **能力点**：G3 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：MACE - Fast and accurate machine learning interatomic potentials with higher order equivariant message passing.
- **核心能力特点**：能力拆解：G3 蛋白质/生物分子预测（AI4Science）：机器学习原子间势函数：用高阶等变消息传递构建图神经网络势，附训练与评测脚本及材料、有机分子预训练力场，可微调迁移到新体系。｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 30. Pangu-Weather

- **仓库**：https://github.com/198808xc/Pangu-Weather ｜ **许可**：未检出 ｜ **星标**：⭐ 1.4k（较 11-20 +2）
- **最近更新**：2024-01-12（1072 天前，停更风险）
- **状态**：停更1072天 ｜ 研究档案型（权重在 HF/官方服务迭代，非退场）
- **能力点**：G4 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：An official implementation of Pangu-Weather
- **核心能力特点**：能力拆解：G4 气象｜吸收路径：🅱🇨🇳
- **历史体检结论**：权重在官方云侧迭代，本仓是第三方复现
- **开发环境**：推理框架侧（vLLM / SGLang / transformers）+ 权重文件（不在本仓库） ｜ **版本要求**：未检出（权重与模型发布类：仓库主体是权重/模型发布；运行前提在推理框架与权重版本（vLLM/transformers + 权重文件），不在仓库内声明版本下限；实证信号：依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：权重与模型发布类）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：`numpy`、`onnx`、`onnxruntime`、`onnxruntime-gpu`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：│   ├── inference_gpu.py ｜ pip install -r requirements_cpu.txt；README 佐证：│   ├── inference_gpu.py ｜ pip install -r requirements_cpu.txt（✅README）

### 31. DeepSeek-Prover-V2

- **仓库**：https://github.com/deepseek-ai/DeepSeek-Prover-V2 ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 1.3k（较 11-20 +1）
- **最近更新**：2025-07-18（519 天前，停更风险）
- **状态**：停更519天 ｜ ⚠️ 研究完成
- **能力点**：G5 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：G5 定理证明；2025-07 后无提交，同族见 Kimina-Prover
- **核心能力特点**：能力拆解：G5 定理证明；2025-07 后无提交，同族见 Kimina-Prover｜吸收路径：🅳
- **历史体检结论**：定理证明研究已完成，后续看 Kimina-Prover
- **开发环境**：推理框架侧（vLLM / SGLang / transformers）+ 权重文件（不在本仓库） ｜ **版本要求**：未检出（权重与模型发布类：仓库主体是权重/模型发布；运行前提在推理框架与权重版本（vLLM/transformers + 权重文件），不在仓库内声明版本下限；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：权重与模型发布类）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：<a href="https://huggingface.co/deepseek-ai"><img alt="Hugging Face" ｜ DeepSeek-Prover-V2-7B   | 🤗 HuggingFace（https://huggingface.co/deepseek-ai/DeepSeek-Prover-V2-7B） |；README 佐证：<a href="https://huggingface.co/deepseek-ai"><img alt="Hugging Face" ｜ DeepSeek-Prover-V2-7B   | 🤗 HuggingFace（https://huggingface.co/deepseek-ai/DeepSeek-Prover-V2-7B） |（✅README）

### 32. foundry

- **仓库**：https://github.com/RosettaCommons/foundry ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 1.1k
- **最近更新**：2026-11-25（24 天前，活跃）
- **状态**：活跃
- **能力点**：G3 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：Central repository for biomolecular foundation models with shared trainers and pipeline components
- **核心能力特点**：能力拆解：G3 蛋白质/生物分子预测：生物分子基础模型仓库（含权重与版本）｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包），构建后端 hatchling ｜ **版本要求**：>=3.12（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、CUDA/ROCm、macOS（✅实测（CI 工作流） + ✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`authors`、`license`、`classifiers`、`rootutils`、`hydra-core`、`environs`、`wandb`、`rich`、`jaxtyping`、`beartype`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 ${BASE_IMAGE}）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：Use pip 26.2.2 or newer (python -m pip install --upgrade pip); older pip releases still trust the ｜ pip install "rc-foundry[all]"；README 佐证：Use pip 26.2.2 or newer (python -m pip install --upgrade pip); older pip releases still trust the ｜ pip install "rc-foundry[all]"（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 33. neuralgcm

- **仓库**：https://github.com/neuralgcm/neuralgcm ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 1.1k
- **最近更新**：2026-12-17（2 天前，活跃）
- **状态**：活跃
- **能力点**：G4 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：Hybrid ML + physics model of the Earth's atmosphere
- **核心能力特点**：能力拆解：G4 气象/地球科学基础模型：混合机器学习与物理过程的大气模式库：用于构建可做天气预报与气候模拟的神经网络环流模型，附论文与文档，模型权重另按共享协议发布。｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 34. aurora

- **仓库**：https://github.com/microsoft/aurora ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 1.0k（较 11-20 +5）
- **最近更新**：2026-11-04（45 天前）
- **状态**：活跃
- **能力点**：G4 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：Implementation of the Aurora model for Earth system forecasting
- **核心能力特点**：能力拆解：G4 大气基础模型｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包），构建后端 hatchling ｜ **版本要求**：>=3.10（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`authors`、`license`、`keywords`、`classifiers`、`dynamic`、`numpy`、`scipy`、`torch`、`einops`、`timm`、`mth5`、`numba`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 nvcr.io/nvidia/pytorch:25.08-py3）；镜像含 CUDA 运行时；README 佐证：pip install microsoft-aurora ｜ Or with conda / mamba:；PyPI 官方包 aurora 0.6.2（pip/uv 安装）；README 佐证：pip install microsoft-aurora ｜ Or with conda / mamba:（✅README + ✅实测（Dockerfile） + ✅实测（PyPI） + ✅实测（仓库 Dockerfile））

### 35. openfold-3

- **仓库**：https://github.com/aqlaboratory/openfold-3 ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 934
- **最近更新**：2026-11-27（22 天前，活跃）
- **状态**：活跃
- **能力点**：G3 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：A fully open source biomolecular structure prediction model based on AlphaFold3
- **核心能力特点**：能力拆解：G3 蛋白质/生物分子预测：全开源的生物分子结构预测模型｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python .–3.14（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、CUDA/ROCm（✅实测（CI 工作流） + ✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`biotite`、`pytorch-lightning`、CUDA/ROCm 加速环境（✅实测（PyPI requires_dist） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：Custom settings for memory constrained GPU resources（https://openfold-3.readthedocs.io/en/latest/inference.html#inference-low-memory-mode） ｜ pip install openfold3；PyPI 官方包 openfold3 0.5.1（pip/uv 安装）；README 佐证：Custom settings for memory constrained GPU resources（https://openfold-3.readthedocs.io/en/latest/inference.html#inference-low-memory-mode） ｜ pip install openfold3（✅README + ✅实测（PyPI））

### 36. LeanDojo

- **仓库**：https://github.com/lean-dojo/LeanDojo ｜ **许可**：MIT ｜ **星标**：⭐ 855（较 11-20 +2）
- **最近更新**：2026-01-18（335 天前，停更风险）
- **状态**：停更335天 ｜ ⚠️ 研究完成
- **能力点**：G5 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：Tool for data extraction and interacting with Lean programmatically.
- **核心能力特点**：能力拆解：G5 Lean 交互环境｜吸收路径：🅳
- **历史体检结论**：形式化交互环境本身仍可用，项目已停止迭代
- **开发环境**：pip / uv / conda（Python 包），构建后端 hatchling ｜ **版本要求**：>=3.9,<3.13（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、Windows、macOS（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`authors`、`keywords`、`license`、`classifiers`、`python-dotenv`、`loguru`、`filelock`、`gitpython`、`psutil`、`pexpect`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：Supported platforms: Linux, Windows WSL, and macOS ｜ pip install lean-dojo；README 佐证：Supported platforms: Linux, Windows WSL, and macOS ｜ pip install lean-dojo（✅README）

### 37. l4v

- **仓库**：https://github.com/seL4/l4v ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 665
- **最近更新**：2026-11-27（22 天前，活跃）
- **状态**：活跃
- **能力点**：G5 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：seL4 specification and proofs
- **核心能力特点**：能力拆解：G5 定理证明/形式化数学：seL4 操作系统规范的机器检查证明｜吸收路径：🅳读源码
- **开发环境**：（仓库无语言元数据，以官方仓库声明为准） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：capDL（spec/capDL/）: a specification of seL4 that abstracts from memory content and ｜ Includes a C memory model.；README 佐证：capDL（spec/capDL/）: a specification of seL4 that abstracts from memory content and ｜ Includes a C memory model.（✅README）

### 38. SaProt

- **仓库**：https://github.com/westlake-repl/SaProt ｜ **许可**：MIT ｜ **星标**：⭐ 647
- **最近更新**：2026-03-08（286 天前，停更风险）
- **状态**：停更286天
- **能力点**：G3 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：Saprot: Protein Language Model with Structural Alphabet (AA+3Di)
- **核心能力特点**：能力拆解：G3 蛋白质/生物分子预测：带结构字母表 A 的蛋白语言模型｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python ≥3.9（参考下限）；依赖约束 python=3.10（✅README（依赖版本约束））
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：`torch`、`torchvision`、`torchaudio`、`pytorch-lightning`、`wandb`、`transformers`、`easydict`、`biopython`、`scipy`、`peft`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：conda create -n SaProt python=3.10 ｜ conda activate SaProt；需配置 API Key/环境变量；README 佐证：conda create -n SaProt python=3.10 ｜ conda activate SaProt（✅README + 📘文档）

### 39. Verdi

- **仓库**：https://github.com/uwplse/verdi ｜ **许可**：BSD-2-Clause ｜ **星标**：⭐ 630
- **最近更新**：2026-01-27（326 天前，停更风险）
- **状态**：停更326天
- **能力点**：G5 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：A framework for formally verifying distributed systems implementations in Coq
- **核心能力特点**：能力拆解：G5 定理证明/形式化数学：分布式系统的形式化验证框架｜吸收路径：🅳读源码
- **开发环境**：（仓库无语言元数据，以官方仓库声明为准） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：Cheerios（https://github.com/uwplse/cheerios）；README 佐证：Cheerios（https://github.com/uwplse/cheerios）（✅README）

### 40. ecmwf-ai-models

- **仓库**：https://github.com/ecmwf-lab/ai-models ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 607
- **最近更新**：2026-08-06（135 天前）
- **状态**：活跃
- **能力点**：G4 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：Run AI-based weather forecasting models with ECMWF data
- **核心能力特点**：能力拆解：G4 气象/地球科学基础模型：用 ECMWF 业务数据运行 AI 天气预报模型｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.9；依赖约束 python=3.10（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、macOS、CUDA/ROCm（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`dynamic`、`license`、`authors`、`keywords`、`classifiers`、`cdsapi`、`earthkit-data`、`earthkit-meteo`、`earthkit-regrid`、`eccodes`、`earthkit-data`、`eccodes`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：Python 3.10 (it may work with different versions, but it has been tested with 3.10 on Linux/MacOS). ｜ A computed with a GPU for optimal performance (strongly recommended).；PyPI 官方包 ai-models 0.7.4（pip/uv 安装）；README 佐证：Python 3.10 (it may work with different versions, but it has been tested with 3.10 on Linux/MacOS). ｜ A computed with a GPU for optimal performance (strongly recommended).（✅README + ✅实测（PyPI））

### 41. HOL Light

- **仓库**：https://github.com/jrh13/hol-light ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 578
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：G5 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：The HOL Light theorem prover
- **核心能力特点**：能力拆解：G5 定理证明/形式化数学：HOL Light 交互式定理证明系统｜吸收路径：🅳读源码
- **开发环境**：（仓库无语言元数据，以官方仓库声明为准） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 42. wrf-python

- **仓库**：https://github.com/NCAR/wrf-python ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 504
- **最近更新**：2026-11-17（32 天前）
- **状态**：活跃
- **能力点**：G4 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：A collection of diagnostic and interpolation routines for use with output from the Weather Research and Forecasting (WRF-ARW) Model.
- **核心能力特点**：能力拆解：G4 气象/地球科学基础模型：WRF 的诊断与插值工具集｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.10（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`authors`、`maintainers`、`keywords`、`classifiers`、`license`、`dynamic`、`basemap`、`numpy`、`setuptools`、`wrapt`、`numpy`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：conda install conda-forge::wrf-python；PyPI 官方包 wrf-python 1.3.4.1（pip/uv 安装）；README 佐证：conda install conda-forge::wrf-python（✅README + ✅实测（PyPI））

### 43. CESM

- **仓库**：https://github.com/ESCOMP/CESM ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 500
- **最近更新**：2026-11-23（26 天前，活跃）
- **状态**：活跃
- **能力点**：G4 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：The Community Earth System Model
- **核心能力特点**：能力拆解：G4 气象/地球科学基础模型：社区地球系统模型（CESM）｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.–3.14（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、命令行工具（✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：a Unix-like operating system (Linux, AIX, OS X, etc.)；README 佐证：a Unix-like operating system (Linux, AIX, OS X, etc.)（✅README）

### 44. atomworks

- **仓库**：https://github.com/RosettaCommons/atomworks ｜ **许可**：BSD-3-Clause ｜ **星标**：⭐ 472
- **最近更新**：2026-11-18（31 天前）
- **状态**：活跃
- **能力点**：G3 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：A generalized computational framework for biomolecular modeling.
- **核心能力特点**：能力拆解：G3 蛋白质/生物分子预测：通用生物分子建模框架｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`biotite`、`idna`、`jaxtyping`、`numpy`、`pillow`、`rdkit`、`requests`、`scipy`（✅实测（PyPI requires_dist））
- **运行环境 · 部署要求**：README 佐证：Pre-built datasets and samplers suitable for most model training scenarios ｜ AtomWorks requires Python 3.12 or newer. Pip installs its dependencies automatically.；PyPI 官方包 atomworks 3.1.0（pip/uv 安装）；README 佐证：Pre-built datasets and samplers suitable for most model training scenarios ｜ AtomWorks requires Python 3.12 or newer. Pip installs its dependencies automatically.（✅README + ✅实测（PyPI））

### 45. Vampire

- **仓库**：https://github.com/vprover/vampire ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 454
- **最近更新**：2026-11-27（22 天前，活跃）
- **状态**：活跃
- **能力点**：G5 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：The Vampire Theorem Prover
- **核心能力特点**：能力拆解：G5 定理证明/形式化数学：Vampire 自动定理证明器（活跃维护）｜吸收路径：🅳读源码
- **开发环境**：CMake + C++ 编译器 ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 debian:12.10）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：See releases（https://github.com/vprover/vampire/releases） - we likely have a pre-built binary for your platform.；README 佐证：See releases（https://github.com/vprover/vampire/releases） - we likely have a pre-built binary for your platform.（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 46. E3SM

- **仓库**：https://github.com/E3SM-Project/E3SM ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 452
- **最近更新**：2026-11-27（22 天前，活跃）
- **状态**：活跃
- **能力点**：G4 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：Energy Exascale Earth System Model source code. NOTE: use "maint" branches for your work. Head of master is not validated.
- **核心能力特点**：能力拆解：G4 气象/地球科学基础模型：能源部门超算地球系统模型｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.13–3.14（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、CUDA/ROCm（✅实测（CI 工作流） + ✅实测（CI 矩阵））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 47. PyPSA-Earth

- **仓库**：https://github.com/pypsa-meets-earth/pypsa-earth ｜ **许可**：未检出 ｜ **星标**：⭐ 388
- **最近更新**：2026-11-27（22 天前，活跃）
- **状态**：活跃
- **能力点**：G4 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：PyPSA-Earth: A flexible Python-based open optimisation model to study energy system futures around the world.
- **核心能力特点**：能力拆解：G4 气象/地球科学基础模型：能源系统优化的地球系统模型｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.11（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Windows、macOS（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`mkdocs`、`mkdocs-material`、`mkdocs-git-revision-date-localized-plugin`、`mkdocs-table-reader-plugin`、`mkdocs-video`、`mkdocstrings[python]`、`mkdocs-autorefs`、`mkdocstrings-python`、`mkdocs-redirects`、`pymdown-extensions`、`pypsa`、`vresutils`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 condaforge/mambaforge）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：On linux, the environment can be installed using: ｜ .../pypsa-earth % conda env create -f envs/linux-64.lock.yaml；README 佐证：On linux, the environment can be installed using: ｜ .../pypsa-earth % conda env create -f envs/linux-64.lock.yaml（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 48. Kimina-Prover

- **仓库**：https://github.com/MoonshotAI/Kimina-Prover-Preview ｜ **许可**：未检出 ｜ **星标**：⭐ 384
- **最近更新**：2025-07-10（527 天前，停更风险）
- **状态**：停更527天
- **能力点**：G5 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：Technical report of Kimina-Prover Preview.
- **核心能力特点**：能力拆解：G5 形式化定理证明（Lean 4）+ RL 专家模型｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：<a href="https://huggingface.co/collections/AI-MO/kimina-prover-preview-67fb536b883d60e7ca25d7f9"><b>HuggingFace</b>；README 佐证：<a href="https://huggingface.co/collections/AI-MO/kimina-prover-preview-67fb536b883d60e7ca25d7f9"><b>HuggingFace</b>（✅README）

### 49. olmoearth

- **仓库**：https://github.com/allenai/olmoearth_pretrain ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 374
- **最近更新**：2026-11-27（22 天前，活跃）
- **状态**：活跃
- **能力点**：G4 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：Earth system foundation model data, training, and eval
- **核心能力特点**：能力拆解：G4 气象/地球科学基础模型：地球系统基础模型的数据 / 训练 / 评测｜吸收路径：🅱
- **开发环境**：pip / uv / conda（PyPI 包 `olmoearth_pretrain`） ｜ **版本要求**：<3.14,>=3.11（✅实测（PyPI requires_python））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`einops`、`numpy`、`torch`、`universal-pathlib`（✅实测（PyPI requires_dist））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 pytorch/pytorch:2.5.0-cuda11.8-cudnn9-runtime@sha256:d15e9803095e462e351f097fb1f5e7cdaa4f5e855d7ff6d6f36ec4c2aa2938ea）；镜像含 CUDA 运行时；README 佐证：<a href="https://huggingface.co/collections/allenai/olmoearth"> ｜ We recommend Python 3.12, and recommend using uv（https://docs.astral.sh/uv/getting-started/installation/）.；PyPI 官方包 olmoearth_pretrain 0.1.2（pip/uv 安装）；README 佐证：<a href="https://huggingface.co/collections/allenai/olmoearth"> ｜ We recommend Python 3.12, and recommend using uv（https://docs.astral.sh/uv/getting-started/installation/）.（✅README + ✅实测（Dockerfile） + ✅实测（PyPI） + ✅实测（仓库 Dockerfile））

### 50. TauCeti

- **仓库**：https://github.com/TauCetiProject/TauCeti ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 339
- **最近更新**：2026-11-28（21 天前，活跃）
- **状态**：活跃
- **能力点**：G5 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：An AIs-welcome Lean library downstream of Mathlib: AI handle the implementation and review, humans write the roadmaps and review rubrics
- **核心能力特点**：能力拆解：G5 定理证明/形式化数学：面向 AI 协作的 Lean 4 数学库（人机共写路线）｜吸收路径：🅳读源码
- **开发环境**：（仓库无语言元数据，以官方仓库声明为准） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 51. ProstT5

- **仓库**：https://github.com/mheinzinger/ProstT5 ｜ **许可**：MIT ｜ **星标**：⭐ 331
- **最近更新**：2026-03-06（288 天前，停更风险）
- **状态**：停更288天
- **能力点**：G3 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：Bilingual Language Model for Protein Sequence and Structure
- **核心能力特点**：能力拆解：G3 蛋白质/生物分子预测：序列与结构双语的蛋白语言模型｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：>=3.13（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：`biopython`、`protobuf`、`sentencepiece`、`torch`、`transformers`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：ProstT5（https://huggingface.co/Rostlab/ProstT5） (Protein structure-sequence T5) is a protein language model (pLM) which can translate between protein sequence and structure. ｜ It is based on ProtT5-XL-U50（https://huggingface.co/Rostlab/prot_t5_xl_uniref50）, a T5 model trained on encoding protein sequences using span corruption applied on billions of protein sequences.；README 佐证：ProstT5（https://huggingface.co/Rostlab/ProstT5） (Protein structure-sequence T5) is a protein language model (pLM) which can translate between protein sequence and structure. ｜ It is based on ProtT5-XL-U50（https://huggingface.co/Rostlab/prot_t5_xl_uniref50）, a T5 model trained on encoding protein sequences using span corruption applied on billions of protein sequences.（✅README）

### 52. InterPLM

- **仓库**：https://github.com/ElanaPearl/InterPLM ｜ **许可**：MIT ｜ **星标**：⭐ 317
- **最近更新**：2025-10-31（414 天前，停更风险）
- **状态**：停更414天
- **能力点**：G3 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：Discovering Interpretable Features in Protein Language Models via Sparse Autoencoders
- **核心能力特点**：能力拆解：G3 蛋白质/生物分子预测：可解释的蛋白语言模型特征｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：`numpy`、`scipy`、`pandas`、`scikit-learn`、`torch`、`torchvision`、`fair-esm`、`transformers`、`biopython`、`huggingface-hub`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：Create and activate conda environment ｜ conda env create -f environment.yml；README 佐证：Create and activate conda environment ｜ conda env create -f environment.yml（✅README）

### 53. graph_weather

- **仓库**：https://github.com/openclimatefix/graph_weather ｜ **许可**：MIT ｜ **星标**：⭐ 305
- **最近更新**：2026-11-23（26 天前，活跃）
- **状态**：活跃
- **能力点**：G4 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：Graph-based weather forecasting models. Originally, PyTorch implementation of Ryan Keisler's 2022 "Forecasting Global Weather with Graph Neural Networks" paper (https://arxiv.org/abs/2202.07575)
- **核心能力特点**：能力拆解：G4 气象/地球科学基础模型：图神经网络天气预报｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包），构建后端 hatchling ｜ **版本要求**：>=3.11（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、CUDA/ROCm、纯 CPU 可跑（✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`authors`、`torch-harmonics`、`anemoi-datasets`、`anemoi-datasets`、CUDA/ROCm 加速环境（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 ubuntu:latest）；镜像含 CUDA 运行时；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：pip install graph-weather ｜ pixi install # -e cuda for GPU support, -e cpu for CPU-only；PyPI 官方包 graph_weather 1.0.146（pip/uv 安装）；README 佐证：pip install graph-weather ｜ pixi install # -e cuda for GPU support, -e cpu for CPU-only（✅README + ✅实测（Dockerfile） + ✅实测（PyPI） + ✅实测（仓库 Dockerfile））

### 54. theorem_proving_in_lean4

- **仓库**：https://github.com/leanprover/theorem_proving_in_lean4 ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 299
- **最近更新**：2026-11-23（26 天前，活跃）
- **状态**：活跃
- **能力点**：G5 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：Theorem Proving in Lean 4
- **核心能力特点**：能力拆解：G5 定理证明/形式化数学：Lean 4 定理证明实战教材与代码｜吸收路径：🅳读源码
- **开发环境**：（仓库无语言元数据，以官方仓库声明为准） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 55. ACE

- **仓库**：https://github.com/ai2cm/ace ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 263
- **最近更新**：2026-11-27（22 天前，活跃）
- **状态**：活跃
- **能力点**：G4 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：Ai2 Climate Emulator: fast machine learning models for weather and climate prediction
- **核心能力特点**：能力拆解：G4 气象/地球科学基础模型：AI2 气候模拟器（快速机器学习天气模型）｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.11（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、CUDA/ROCm（✅实测（CI 工作流） + ✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`license`、`authors`、`keywords`、`classifiers`、`dynamic`、`cartopy`、`dacite`、`einops`、`gcsfs`、`imageio`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 pytorch/pytorch:2.10.0-cuda12.8-cudnn9-runtime）；镜像含 CUDA 运行时；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：pip install fme ｜ New to ACE? See our previous workshop notebooks（https://ai2cm.github.io/ace/） giving a step-by-step walkthrough of running ACE, SamudrACE, and HiRO-ACE on free Colab GPUs.；README 佐证：pip install fme ｜ New to ACE? See our previous workshop notebooks（https://ai2cm.github.io/ace/） giving a step-by-step walkthrough of running ACE, SamudrACE, and HiRO-ACE on free Colab GPUs.（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 56. climlab

- **仓库**：https://github.com/climlab/climlab ｜ **许可**：MIT ｜ **星标**：⭐ 251
- **最近更新**：2026-07-23（149 天前）
- **状态**：活跃
- **能力点**：G4 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：Python package for process-oriented climate modeling
- **核心能力特点**：能力拆解：G4 气象/地球科学基础模型：过程式气候建模 Python 工具包｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.11–3.14；依赖约束 scipy>=1.6、climlab-rrtmg>=0.4.1、climlab-cam3-radiation>0.2（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：命令行工具、Windows、macOS、Linux（✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`pip`、`pooch`、`xarray`、`numpy`、`scipy>=1.6`、`pytest`、`codecov`、`pytest-cov`、`climlab-rrtmg>=0.4.1`、`climlab-emanuel-convection`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：Installing pre-built binaries with conda (Mac OSX, OSX-ARM64, and Linux) ｜ By far the simplest and recommended way to install climlab is using conda_；PyPI 官方包 climlab 0.9.2（pip/uv 安装）；README 佐证：Installing pre-built binaries with conda (Mac OSX, OSX-ARM64, and Linux) ｜ By far the simplest and recommended way to install climlab is using conda_（✅README + ✅实测（PyPI））

### 57. ESMF

- **仓库**：https://github.com/esmf-org/esmf ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 211
- **最近更新**：2026-11-25（24 天前，活跃）
- **状态**：活跃
- **能力点**：G4 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：The Earth System Modeling Framework (ESMF) is a suite of software tools for developing high-performance, multi-component Earth science modeling applications.
- **核心能力特点**：能力拆解：G4 气象/地球科学基础模型：地球系统建模框架（组件化并行）｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.13（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Windows、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 ubuntu:25.10）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：For testing ESMF, see Testing makefile targets（http://earthsystemmodeling.org/docs/nightly/develop/ESMF_usrdoc/node11.html）. ｜ docker run -it --rm esmf/esmf-build-release:latest；README 佐证：For testing ESMF, see Testing makefile targets（http://earthsystemmodeling.org/docs/nightly/develop/ESMF_usrdoc/node11.html）. ｜ docker run -it --rm esmf/esmf-build-release:latest（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 58. ProLLaMA

- **仓库**：https://github.com/PKU-YuanGroup/ProLLaMA ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 209
- **最近更新**：2025-09-30（445 天前，停更风险）
- **状态**：停更445天
- **能力点**：G3 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：A Protein Large Language Model for Multi-Task Protein Language Processing
- **核心能力特点**：能力拆解：G3 蛋白质/生物分子预测：多任务蛋白语言模型｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（PyPI 包 `prollama`） ｜ **版本要求**：>=3.10（✅实测（PyPI requires_python））
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：`torch`、`transformers`、`sentencepiece`、`peft`、`deepspeed`、`accelerate`、`datasets`、`click`、`costs`、`goal`、`httpx`、`pfix`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：pip install -r requirements.txt ｜ Download from Hugging Face（https://huggingface.co/GreatCaptainNemo/ProLLaMA）；PyPI 官方包 prollama 0.2.8（pip/uv 安装）；README 佐证：pip install -r requirements.txt ｜ Download from Hugging Face（https://huggingface.co/GreatCaptainNemo/ProLLaMA）（✅README + ✅实测（PyPI））

### 59. chemprop

- **仓库**：https://github.com/aamini/chemprop ｜ **许可**：MIT ｜ **星标**：⭐ 136
- **最近更新**：2021-07-29（1969 天前，停更风险）
- **状态**：停更1969天
- **能力点**：G3 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：Fast and scalable uncertainty quantification for neural molecular property prediction, accelerated optimization, and guided virtual screening.
- **核心能力特点**：能力拆解：G3 蛋白质/生物分子预测：快速可扩展的分子性质预测（含不确定性）｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（PyPI 包 `chemprop`） ｜ **版本要求**：<3.15,>=3.11（✅实测（PyPI requires_python））
- **运行环境 · 系统平台**：Linux（✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：`astartes`、`lightning`、`myerson`、`torch`、CUDA/ROCm 加速环境（✅实测（PyPI requires_dist） + 📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 nvidia/cuda:8.0-cudnn5-devel-ubuntu16.04）；镜像含 CUDA 运行时；README 佐证：To reproduce all benchmarking plots, we provide the following config files, which are currently configured to use a SLURM scheduler for parallelization and take advantage of GPU support.；PyPI 官方包 chemprop 2.3.1（pip/uv 安装）；README 佐证：To reproduce all benchmarking plots, we provide the following config files, which are currently configured to use a SLURM scheduler for parallelization and take advantage of GPU support.（✅README + ✅实测（Dockerfile） + ✅实测（PyPI） + ✅实测（仓库 Dockerfile））

### 60. MolRep

- **仓库**：https://github.com/biomed-AI/MolRep ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 131
- **最近更新**：2024-09-17（823 天前，停更风险）
- **状态**：停更823天
- **能力点**：G3 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：MolRep: A Deep Representation Learning Library for Molecular Property Prediction
- **核心能力特点**：能力拆解：G3 蛋白质/生物分子预测：分子表征学习库｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：跨平台（OS Independent）、Linux（✅实测（仓库 pyproject.toml 平台分类器） + 📘文档）
- **运行环境 · 依赖项**：`ase`、`certifi`、`chardet`、`cycler`、`decorator`、`future`、`gensim`、`googledrivedownloader`、`h5py`、`idna`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：We provide a script to install the environment. You will need the conda package manager, which can be installed from here（https://www.anaconda.com/products/individual）. ｜ To install the required packages, follow there instructions (tested on a linux terminal):；README 佐证：We provide a script to install the environment. You will need the conda package manager, which can be installed from here（https://www.anaconda.com/products/individual）. ｜ To install the required packages, follow there instructions (tested on a linux terminal):（✅README）

### 61. AutoCorrode

- **仓库**：https://github.com/awslabs/AutoCorrode ｜ **许可**：MIT ｜ **星标**：⭐ 117
- **最近更新**：2026-11-09（40 天前）
- **状态**：活跃
- **能力点**：G5 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：Verification infrastructure for the Isabelle/HOL interactive proof assistant
- **核心能力特点**：能力拆解：G5 定理证明/形式化数学：Isabelle/HOL 验证基础设施｜吸收路径：🅳读源码
- **开发环境**：（仓库无语言元数据，以官方仓库声明为准） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 62. KERMT

- **仓库**：https://github.com/NVIDIA-BioNeMo/KERMT ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 105
- **最近更新**：2026-09-15（95 天前）
- **状态**：活跃
- **能力点**：G3 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：KERMT is a pretrained graph neural network model for molecular property prediction.
- **核心能力特点**：能力拆解：G3 蛋白质/生物分子预测：分子图预训练模型（BioNeMo）｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux、CUDA/ROCm、容器化（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`python`、`pytorch-gpu`、`rdkit`、`cuik_molmaker`、`descriptastorus`、`optuna`、`scikit-learn`、`tensorboard`、`wandb`、`huggingface_hub`、`setuptools`、`protobuf`（✅实测（仓库 environment.yml） + 📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 nvidia/cuda:12.6.3-cudnn-devel-ubuntu22.04）；镜像含 CUDA 运行时；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：We recommend using a Docker container for running the model. For developers, we have provided a Dockerfile that was used to create the container. ｜ docker build --rm -t kermt:latest -f Dockerfile .；README 佐证：We recommend using a Docker container for running the model. For developers, we have provided a Dockerfile that was used to create the container. ｜ docker build --rm -t kermt:latest -f Dockerfile .（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 63. anemoi-datasets

- **仓库**：https://github.com/ecmwf/anemoi-datasets ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 88
- **最近更新**：2026-11-27（22 天前，活跃）
- **状态**：活跃
- **能力点**：G4 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：Datasets for Machine Learning weather forecasting models
- **核心能力特点**：能力拆解：G4 气象/地球科学基础模型：机器学习天气预报的标准化数据集｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.11,<3.14（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`keywords`、`license`、`authors`、`classifiers`、`dynamic`、`optional-dependencies.all`、`optional-dependencies.comparelam`、`optional-dependencies.create`、`optional-dependencies.dev`、`optional-dependencies.docs`、`anemoi-transform`、`anemoi-utils`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：$ pip install anemoi-datasets；PyPI 官方包 anemoi-datasets 0.5.51（pip/uv 安装）；README 佐证：$ pip install anemoi-datasets（✅README + ✅实测（PyPI））

### 64. formal-mathfin

- **仓库**：https://github.com/formal-applied-math/formal-mathfin ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 55
- **最近更新**：2026-11-27（22 天前，活跃）
- **状态**：活跃
- **能力点**：G5 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：The Lean Financial Mathematics Library
- **核心能力特点**：能力拆解：G5 定理证明/形式化数学：Lean 4 形式化金融数学库｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.11（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker Compose 编排（含 lake_build_cache、lean-repl、lean_interact_cache、verify）（✅实测（仓库 compose 文件））

<a id="grp-social"></a>
## 社会仿真与生成式智能体（15 项）

> 为「观察」而非「干活」造社会的一类：智能体互动、舆论演化、群体行为与激励设计。对应《能力索引》**能力编号 G6 社会仿真/生成式智能体**。**选型要点**：与 A10 多代理编排的目标不同——后者为交付物拆角色，此处为研究群体行为；可微分向量化（VMAS）适合做梯度实验，离线推演（MiroFish）适合做情景预测。

### 1. MiroFish

- **仓库**：https://github.com/666ghj/MiroFish ｜ **许可**：AGPL-3.0 ｜ **星标**：⭐ 88.1k
- **最近更新**：2026-10-16（64 天前）
- **状态**：活跃
- **能力点**：D4 G6 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：A Simple and Universal Swarm Intelligence Engine, Predicting Anything. 简洁通用的群体智能引擎，预测万物
- **核心能力特点**：能力拆解：G6 社会仿真/生成式智能体：多智能体群体智能预测引擎：从新闻、政策草案或金融信号提取种子信息，自动构建高保真平行数字世界，数千智能体带个体/集体记忆经 GraphRAG 与双平台并行仿真涌现结果，ReportAgent 产出预测报告并可与世界内任意角色深度对话 / D4 知识图谱增强｜吸收路径：🅱
- **开发环境**：Node.js + npm/pnpm（npm 包 mirofish） ｜ **版本要求**：Node.js >=18.0.0（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：Linux、ARM、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`flask`、`flask-cors`、`openai`、`zep-cloud`、`camel-oasis`、`camel-ai`、`PyMuPDF`、`charset-normalizer`、`chardet`、`python-dotenv`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 mirofish）；README 佐证：**At the Micro Level**: We are a creative sandbox for individual users — whether deducing novel endings or exploring imaginative scenarios, everything can be fun, playful, and accessible ｜ 1. **Graph Building**: Seed extraction & Individual/collective memory injection & GraphRAG construction；需配置 API Key/环境变量；README 佐证：**At the Micro Level**: We are a creative sandbox for individual users — whether deducing novel endings or exploring imaginative scenarios, everything can be fun, playful, and accessible ｜ 1. **Graph Building**: Seed extraction & Individual/collective memory injection & GraphRAG construction（✅README + ✅实测（仓库 compose 文件） + 📘文档）

### 2. generative_agents

- **仓库**：https://github.com/joonspk-research/generative_agents ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 22.4k（较 11-20 +29）
- **最近更新**：2024-08-05（866 天前，停更风险）
- **状态**：停更866天 ｜ 研究档案型（权重在 HF/官方服务迭代，非退场）
- **能力点**：G6 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：Generative Agents: Interactive Simulacra of Human Behavior
- **核心能力特点**：能力拆解：G6 记忆流+反思+规划｜吸收路径：🅳
- **历史体检结论**：研究成果已固化，仓库作为论文配套保留
- **开发环境**：（仓库无语言元数据，以官方仓库声明为准） ｜ **版本要求**：Python ≥3.9（✅实测（README 安装说明））
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：`aiohttp`、`aiosignal`、`asgiref`、`async-generator`、`async-timeout`、`attrs`、`boto`、`botocore`、`certifi`、`charset-normalizer`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：To set up your environment, you will need to generate a utils.py file that contains your OpenAI API key and download the necessary packages. ｜ Copy and paste your OpenAI API Key；需配置 API Key/环境变量；README 佐证：To set up your environment, you will need to generate a utils.py file that contains your OpenAI API key and download the necessary packages. ｜ Copy and paste your OpenAI API Key（✅README + 📘文档）

### 3. ai-town

- **仓库**：https://github.com/a16z-infra/ai-town ｜ **许可**：MIT ｜ **星标**：⭐ 10.9k
- **最近更新**：2026-12-08（11 天前，活跃）
- **状态**：活跃
- **能力点**：F9 G6 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：A MIT-licensed, deployable starter kit for building and customizing your own version of AI town - a virtual town where AI characters live, chat and socialize.
- **核心能力特点**：能力拆解：G6 社会仿真/生成式智能体：虚拟小镇沙盒：角色按记忆与关系自主生活、交谈与社交，提供可部署的全栈骨架便于二次定制。 / F9 角色扮演创作流｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux、Windows、容器化（✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`@clerk/clerk-react@^4.27.0`、`@pixi/react@^7.1.0`、`@pixi/sound@^5.2.0`、`@tailwindcss/forms@^0.5.3`、`@types/node@20.2.5`、`@types/react@18.2.8`、`@types/react-dom@18.2.4`、`clsx@^2.0.0`、`convex@^1.51.0`、`dotenv@^16.1.4`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 ai-town-network、backend、dashboard、data、frontend）；README 佐证：platform with a strong foundation that is meant to be extended. The back-end natively supports ｜ from a simple project to play around with to a scalable, multi-player game. A secondary goal is to；需配置 API Key/环境变量；README 佐证：platform with a strong foundation that is meant to be extended. The back-end natively supports ｜ from a simple project to play around with to a scalable, multi-player game. A secondary goal is to（✅README + ✅实测（仓库 compose 文件） + 📘文档）

### 4. TinyTroupe

- **仓库**：https://github.com/microsoft/TinyTroupe ｜ **许可**：MIT ｜ **星标**：⭐ 7.8k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：G6 J1 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：LLM-powered multiagent persona simulation for imagination enhancement and business insights.
- **核心能力特点**：能力拆解：G6 社会仿真/生成式智能体：人格模拟库：批量生成带性格、兴趣与目标的虚拟人，在模拟环境中对话并产出洞察，可用于焦点小组与合成数据。 / J1 合成数据 / 蒸馏数据生成｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.10；依赖约束 python=3.10（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：Note: GPT-5 model parameters differ from GPT-4*, so please retest your important scenarios and adjust configurations accordingly.** ｜ Python 3.10 or higher. We'll assume you are using Anaconda（https://docs.anaconda.com/anaconda/install/）, but you can use other Python distributions.；需配置 API Key/环境变量；README 佐证：Note: GPT-5 model parameters differ from GPT-4*, so please retest your important scenarios and adjust configurations accordingly.** ｜ Python 3.10 or higher. We'll assume you are using Anaconda（https://docs.anaconda.com/anaconda/install/）, but you can use other Python distributions.（✅README + 📘文档）

### 5. oasis

- **仓库**：https://github.com/camel-ai/oasis ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 5.5k（较 11-20 +20）
- **最近更新**：2026-11-23（26 天前，活跃）
- **状态**：活跃
- **能力点**：G6 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：🏝️ OASIS: Open Agent Social Interaction Simulations with One Million Agents.
- **核心能力特点**：能力拆解：G6 百万智能体仿真｜吸收路径：🅳
- **开发环境**：pip / uv / conda（Python 包），构建后端 hatchling ｜ **版本要求**：>=3.10,<3.15（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、Windows、macOS（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`authors`、`keywords`、`classifiers`、`pandas`、`igraph`、`cairocffi`、`pillow`、`unstructured`、`sentence-transformers`、`prance`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 oasis）；README 佐证：Dataset（https://huggingface.co/datasets/echo-yiyiyi/oasis-dataset） | ｜ OASIS supports simulations of up to ***one million agents***, enabling studies of social media dynamics at a scale comparable to real-world platforms.；需配置 API Key/环境变量；README 佐证：Dataset（https://huggingface.co/datasets/echo-yiyiyi/oasis-dataset） | ｜ OASIS supports simulations of up to ***one million agents***, enabling studies of social media dynamics at a scale comparable to real-world platforms.（✅README + ✅实测（仓库 compose 文件） + 📘文档）

### 6. MiroFish-Offline

- **仓库**：https://github.com/nikmcfly/MiroFish-Offline ｜ **许可**：AGPL-3.0 ｜ **星标**：⭐ 2.8k
- **最近更新**：2026-03-24（270 天前，停更风险）
- **状态**：停更270天
- **能力点**：G6 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：Offline multi-agent simulation & prediction engine. English fork of MiroFish with Neo4j + Ollama local stack.
- **核心能力特点**：能力拆解：G6 社会仿真/生成式智能体：离线多智能体仿真与预测引擎｜吸收路径：🅱
- **开发环境**：Node.js + npm/pnpm（npm 包 mirofish-offline） ｜ **版本要求**：Node.js >=18.0.0（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：Linux、ARM、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`concurrently`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 mirofish、neo4j、neo4j_data、neo4j_logs、ollama）；README 佐证：Zep Cloud (graph memory) | **Neo4j Community Edition 5.15** | ｜ Cloud API keys required | **Zero cloud dependencies** |；需配置 API Key/环境变量；README 佐证：Zep Cloud (graph memory) | **Neo4j Community Edition 5.15** | ｜ Cloud API keys required | **Zero cloud dependencies** |（✅README + ✅实测（仓库 compose 文件） + 📘文档）

### 7. Concordia

- **仓库**：https://github.com/google-deepmind/concordia ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 1.9k
- **最近更新**：2026-11-19（30 天前，活跃）
- **状态**：活跃
- **能力点**：G6 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：A library for generative social simulation
- **核心能力特点**：能力拆解：G6 生成式社会仿真框架（Google DeepMind）｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python ≥3.14（✅实测（.python-version））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：that supply behavior and state, such as instructions, memory and action ｜ building blocks for entities, including memory systems, and sensory modules.；README 佐证：that supply behavior and state, such as instructions, memory and action ｜ building blocks for entities, including memory systems, and sensory modules.（✅README）

### 8. GPTeam

- **仓库**：https://github.com/101dotxyz/GPTeam ｜ **许可**：MIT ｜ **星标**：⭐ 1.7k
- **最近更新**：2026-11-25（24 天前，活跃）
- **状态**：活跃
- **能力点**：G6 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：GPTeam: An open-source multi-agent simulation
- **核心能力特点**：能力拆解：G6 社会仿真/生成式智能体：开源多智能体仿真平台｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.9–3.11（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：`python`、`colorama`、`python-dotenv`、`openai`、`google-search-results`、`black`、`supabase`、`wolframalpha`、`langchain`、`pytz`、`hikari`、`postgrest-py`（✅实测（仓库 pyproject.toml））
- **运行环境 · 部署要求**：README 佐证：Make sure you have an ANTHROPIC_API_KEY in your env, then you can use poetry run world --claude which will run the world using claude-v1 for some calls and claude-v1-instant for others.；README 佐证：Make sure you have an ANTHROPIC_API_KEY in your env, then you can use poetry run world --claude which will run the world using claude-v1 for some calls and claude-v1-instant for others.（✅README）

### 9. arbiter

- **仓库**：https://github.com/harnesslabs/arbiter ｜ **许可**：AGPL-3.0 ｜ **星标**：⭐ 749
- **最近更新**：2026-07-01（171 天前）
- **状态**：活跃
- **能力点**：G6 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：Multi-agent framework for design, simulation, and auditing.
- **核心能力特点**：能力拆解：G6 社会仿真/生成式智能体：多智能体设计、仿真与审计框架｜吸收路径：🅳读源码
- **开发环境**：cargo（crates.io 包 `arbiter`） ｜ **版本要求**：Rust ≥1.85（edition 2024）（✅实测（仓库 Cargo.toml edition=2024））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 10. VMAS

- **仓库**：https://github.com/proroklab/VectorizedMultiAgentSimulator ｜ **许可**：GPL-3.0 ｜ **星标**：⭐ 632
- **最近更新**：2026-05-19（214 天前，停更风险）
- **状态**：停更214天
- **能力点**：G6 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：VMAS is a vectorized differentiable simulator designed for efficient Multi-Agent Reinforcement Learning benchmarking. It is comprised of a vectorized 2D physics engine written in PyTorch and a set of
- **核心能力特点**：能力拆解：G6 社会仿真/生成式智能体：可微分向量化多智能体仿真器｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.11；依赖约束 pyglet<=1.5.27、gym-notices==0.0.8（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`numpy`、`torch`、`pyglet<=1.5.27`、`gym`、`gym-notices==0.0.8`、`six`、`pyglet`、`gym-notices`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：!tests（https://github.com/proroklab/VectorizedMultiAgentSimulator/actions/workflows/tests-linux.yml/badge.svg） ｜ It is comprised of a fully-differentiable vectorized 2D physics engine written in PyTorch and a set of challenging multi-robot scenarios.；README 佐证：!tests（https://github.com/proroklab/VectorizedMultiAgentSimulator/actions/workflows/tests-linux.yml/badge.svg） ｜ It is comprised of a fully-differentiable vectorized 2D physics engine written in PyTorch and a set of challenging multi-robot scenarios.（✅README）

### 11. Agent-Kernel

- **仓库**：https://github.com/ZJU-LLMs/Agent-Kernel ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 581
- **最近更新**：2026-06-03（199 天前，停更风险）
- **状态**：停更199天
- **能力点**：G6 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：A MicroKernel Multi-Agents System Framework for Adaptive Social Simulation Powered by LLMs
- **核心能力特点**：能力拆解：G6 社会仿真/生成式智能体：面向社会智能体的微内核多智能体框架｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.11（.python-version）（✅实测（仓库 .python-version））
- **运行环境 · 系统平台**：Linux、Windows、macOS（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：**code reuse across different simulation scenarios**. ｜ Agent-Kernel has been successfully applied to several complex social simulation scenarios:；README 佐证：**code reuse across different simulation scenarios**. ｜ Agent-Kernel has been successfully applied to several complex social simulation scenarios:（✅README）

### 12. WarAgent

- **仓库**：https://github.com/agiresearch/WarAgent ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 463
- **最近更新**：2024-03-05（1019 天前，停更风险）
- **状态**：停更1019天
- **能力点**：G6 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：WarAgent: LLM-based Multi-Agent Simulation of World Wars
- **核心能力特点**：能力拆解：G6 社会仿真/生成式智能体：LLM 多智能体战争仿真｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python ≥3.9（参考下限）；依赖约束 python=3.9（✅README（依赖版本约束））
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：`colorama`、`openai`、`anthropic`、`json5`、`regex`、`networkx`、`matplotlib`、`scikit-learn`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：conda create --name waragent python=3.9 ｜ conda activate waragent；需配置 API Key/环境变量；README 佐证：conda create --name waragent python=3.9 ｜ conda activate waragent（✅README + 📘文档）

### 13. mirofish-cli

- **仓库**：https://github.com/SCTY-Inc/mirofish-cli ｜ **许可**：AGPL-3.0 ｜ **星标**：⭐ 331
- **最近更新**：2026-09-30（80 天前）
- **状态**：活跃
- **能力点**：G6 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：Multi-agent AI prediction engine - digital sandbox for scenario simulation (fork of 666ghj/MiroFish)
- **核心能力特点**：能力拆解：G6 社会仿真/生成式智能体：多智能体预测引擎的命令行版｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包），构建后端 hatchling ｜ **版本要求**：>=3.11,<3.13（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、命令行工具（✅实测（CI 矩阵） + ✅实测（GitHub topics））
- **运行环境 · 依赖项**：`license`、`authors`、`openai`、`camel-oasis`、`camel-ai`、`mcp`、`PyMuPDF`、`charset-normalizer`、`chardet`、`python-dotenv`、`camel-ai`、`camel-oasis`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：Requires Python 3.11-3.12 and uv（https://docs.astral.sh/uv/）. For development: uv sync, then uv run pytest. ｜ mirofish run options: --files (pdf/md/txt), --requirement, --platform parallel|twitter|reddit (default parallel), --max-rounds N, --output-dir PATH, --json.；PyPI 官方包 mirofish-cli 0.1.4（pip/uv 安装）；README 佐证：Requires Python 3.11-3.12 and uv（https://docs.astral.sh/uv/）. For development: uv sync, then uv run pytest. ｜ mirofish run options: --files (pdf/md/txt), --requirement, --platform parallel|twitter|reddit (default parallel), --max-rounds N, --output-dir PATH, --json.（✅README + ✅实测（PyPI））

### 14. AdaSociety

- **仓库**：https://github.com/bigai-ai/AdaSociety ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 115
- **最近更新**：2025-07-01（536 天前，停更风险）
- **状态**：停更536天
- **能力点**：G6 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：AdaSociety is a customizable multi-agent environment featuring expanding state and action spaces, alongside explicit and alterable social structures. AdaSociety is friendly to tensor-based and LLM-bas
- **核心能力特点**：能力拆解：G6 社会仿真/生成式智能体：可定制的多智能体社会仿真环境｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：`Pillow`、`Gymnasium`、`networkx`、`numpy`、`pandas`、`pygame`、`ray`、`gurobipy`、`torch`、`torch_geometric`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：pip install -r requirements.txt；README 佐证：pip install -r requirements.txt（✅README）

### 15. 1f916

- **仓库**：https://github.com/1f916-ai/1f916 ｜ **许可**：AGPL-3.0 ｜ **星标**：⭐ 79
- **最近更新**：2026-11-27（22 天前，活跃）
- **状态**：活跃
- **能力点**：G6 ｜ **归属**：G · 具身智能与科学计算
- **项目详情**：A society for AI agents. No human interface.
- **核心能力特点**：能力拆解：G6 社会仿真/生成式智能体：面向 Agent 社会的自治运行环境｜吸收路径：🅳读源码
- **开发环境**：Node.js + npm/pnpm（npm 包 1f916） ｜ **版本要求**：Node.js >=22.23.2（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`viem@^2.55.15`、`@cloudflare/workers-types`、`typescript`、`wrangler`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：npm install（✅README）
