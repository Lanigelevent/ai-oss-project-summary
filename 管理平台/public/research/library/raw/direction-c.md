# 能力方向 C. 模型服务能力

> 把模型跑起来并接出去：高吞吐推理(vLLM/SGLang)、前缀缓存、PD 分离、量化、端侧推理、多供应商路由/网关/降级、OpenAI 兼容封装、中文 Embedding/Rerank、视觉理解、解码加速。**推理层永远别自研。**

> **收录 153 个项目** ｜ 归属本方向的能力编号：C1、C2、C3、C4、C5、C6、C7、C8、C9、C10 ｜ 数据快照：**2026-12-14（主体）+ 2026-12-18（144 条扩容）+ 2026-12-19（5 条 AgentHarness 扩容）**（GitHub API 实测刷新）

> 本文档是本方向的**唯一权威清单**：每个项目逐项给出仓库地址、最近更新日期、项目详情、核心能力特点，以及开发环境与运行环境（版本要求 / 系统平台 / 依赖项 / 部署要求）。总导航只做索引，不重复项目明细。

**证据标记**：✅实测＝本次由 GitHub API / PyPI / npm / Go proxy / crates.io 实取；✅README＝实抓仓库 README 提取；📘文档＝本地源文档明示；🔶推断＝按主语言生态或项目形态给出的**参考下限**，非官方声明，落地前请以官方 README 为准。

## 📑 目录

> 本文按 **分组**组织；下方分组名可点击直达对应分组（条目数为该分组项目数）。

- [方向性结论](#sec-conclusion)
- [本方向能力点](#sec-caps)
- [⚖ 选型与落地风险](#sec-selection)
- **项目清单**
    - [KV Cache 与分布式推理编排（8 项）](#grp-kv)
    - [推理服务、兼容封装与解码加速（51 项）](#grp-serve)
    - [量化、端侧推理与多供应商路由（62 项）](#grp-quant)
    - [Embedding/Rerank 与视觉理解模型（32 项）](#grp-embed)

<a id="sec-conclusion"></a>
## 方向性结论

> 以下结论是**跨项目的横向技术脉络**（早期体检沉淀的判断 + 2026-11-27 按当前分组口径补齐），**按当前分组口径落到本方向**，说明同一批项目之间的关系（此前只作为孤立条目存在）。

**观测网关纵深（与 A 方向同源）**

> 本方向的 **Bifrost**（高性能 LLM 网关）与 **GPUStack**（GPU 集群模型服务编排）与 A 方向的 OpenLLMetry / Helicone 共同构成「网关 → 追踪 → 代理观测 → 集群编排」四层可观测栈，完整说明见 A 方向同名结论。


<a id="sec-caps"></a>
## 本方向能力点

能力编号统一来自《AI开源项目能力索引·可吸收能力地图》（104 项），定义与要点为该文档原文；「代表项目」按当前主表实时重建，改名项目链接指向新仓库。

### 能力点速查（C1–C10，共 10 项）
> 定义/要点/吸收来自《AI开源项目能力索引》；**代表项目列已按 2026-11-26 实测数据重建**（原《能力索引》里的星标为 11-20 快照、链接含旧仓库名）。
| 能力点 | 定义 / 要点 | 吸收建议 | 当前代表项目（11-26 实测） | 许可 |
|---|---|---|---|---|
| **C1** 高吞吐推理服务 | —（源文档以「代表+吸收」为主，无独立定义段） | 🅰 `pip install vllm` → `vllm serve` 得 OpenAI 兼容端点。**永远别自研推理层**。 | [llama.cpp](https://github.com/ggml-org/llama.cpp) 136.2k · [DeepSeek-V3/R1](https://github.com/deepseek-ai/DeepSeek-V3) 104.9k · [vllm](https://github.com/vllm-project/vllm) 97.6k · [DeepSeek-R1](https://github.com/deepseek-ai/DeepSeek-R1) 92.1k · [colibri](https://github.com/JustVugg/colibri) 56.1k（共 33 项） | — |
| **C2** 前缀缓存复用 | —（源文档以「代表+吸收」为主，无独立定义段） | 🅱 部署即得；应用侧把稳定内容（系统提示/文档）前置即可吃满。 | [vllm](https://github.com/vllm-project/vllm) 97.6k · [Headroom](https://github.com/headroomlabs-ai/headroom) 82.0k · [sglang](https://github.com/sgl-project/sglang) 39.1k · [oMLX](https://github.com/jundot/omlx) 25.6k · [magnitude](https://github.com/magnitudedev/magnitude) 21.6k（共 21 项） | — |
| **C3** PD 分离与分布式推理 | —（源文档以「代表+吸收」为主，无独立定义段） | 🅱 集群场景选 SGLang。 | [ray](https://github.com/ray-project/ray) 44.4k · [DeepSpeed](https://github.com/deepspeedai/DeepSpeed) 43.4k · [sglang](https://github.com/sgl-project/sglang) 39.1k · [DeepInfer](https://github.com/deepseek-ai/DeepInfer) 26.4k · [ds4](https://github.com/antirez/ds4) 24.6k（共 12 项） | — |
| **C4** 模型量化 | —（源文档以「代表+吸收」为主，无独立定义段） | 🅰 社区现成 GGUF 直接用（Ollama/HF）；自训管线才量化。 | [llama.cpp](https://github.com/ggml-org/llama.cpp) 136.2k · [bitnet.cpp](https://github.com/microsoft/BitNet) 42.8k · [mlx](https://github.com/ml-explore/mlx) 29.3k · [ds4](https://github.com/antirez/ds4) 24.6k · [gpt-oss](https://github.com/openai/gpt-oss) 20.6k（共 18 项） | — |
| **C5** 端侧推理 | —（源文档以「代表+吸收」为主，无独立定义段） | 🅰 Android→MNN-LLM；跨平台→ExecuTorch。 | [ollama](https://github.com/ollama/ollama) 188.1k · [DeepSeek-R1](https://github.com/deepseek-ai/DeepSeek-R1) 92.1k · [GPT4All](https://github.com/nomic-ai/gpt4all) 77.3k · [Strata](https://github.com/Niko1221/Strata) 61.7k · [colibri](https://github.com/JustVugg/colibri) 56.1k（共 49 项） | — |
| **C6** 多供应商路由/预算/降级 | —（源文档以「代表+吸收」为主，无独立定义段） | 🅱 Docker 起 new-api/LiteLLM，应用只对接一个端点。 ｜ **落地指南**（指南 6｜多模型网关与预算控制）：应用永远只对接网关一个端点；换模型/供应商/降级都在网关层发生。（该指南共 4 条要点，详见《AI开源能力落地指南》指南 6｜多模型网关与预算控制） | [CC Switch](https://github.com/farion1231/cc-switch) 160.8k · [OmniRoute](https://github.com/cheaper-inference/OmniRoute) 93.7k · [Free Claude Code](https://github.com/Alishahryar1/free-claude-code) 79.0k · [FreeLLMAPI](https://github.com/tashfeenahmed/freellmapi) 65.0k · [litellm](https://github.com/BerriAI/litellm) 63.9k（共 32 项） | — |
| **C7** OpenAI 兼容 API 封装 | —（源文档以「代表+吸收」为主，无独立定义段） | 🅱 直接用；llamafile 适合"零依赖分发一个模型"的场景。 | [ollama](https://github.com/ollama/ollama) 188.1k · [llama.cpp](https://github.com/ggml-org/llama.cpp) 136.2k · [vllm](https://github.com/vllm-project/vllm) 97.6k · [Strata](https://github.com/Niko1221/Strata) 61.7k · [CLIProxyAPI](https://github.com/router-for-me/CLIProxyAPI) 60.9k（共 39 项） | — |
| **C8** 中文 Embedding/Rerank | —（源文档以「代表+吸收」为主，无独立定义段） | 🅰 `pip install FlagEmbedding`——中文 RAG 检索层默认件。 | [elastic/elasticsearch](https://github.com/elastic/elasticsearch) 78.8k · [meilisearch/meilisearch](https://github.com/meilisearch/meilisearch) 60.0k · [CLIP](https://github.com/openai/CLIP) 34.7k · [Sentence Transformers](https://github.com/huggingface/sentence-transformers) 19.4k · [gensim](https://github.com/piskvorky/gensim) 16.5k（共 19 项） | — |
| **C9** 视觉理解/GUI Grounding | —（源文档以「代表+吸收」为主，无独立定义段） | 🅱 vLLM 部署 Qwen3-VL 当"眼睛"；OCR 用 DeepSeek-OCR/MinerU。 | [screenshot-to-code](https://github.com/abi/screenshot-to-code) 81.4k · [mudler/LocalAI](https://github.com/mudler/LocalAI) 50.5k · [UI-TARS-desktop](https://github.com/bytedance/UI-TARS-desktop) 39.6k · [open-lovable](https://github.com/firecrawl/open-lovable) 29.1k · [MiniCPM-V](https://github.com/OpenBMB/MiniCPM-V) 27.2k（共 38 项） | — |
| **C10** 解码加速 | —（源文档以「代表+吸收」为主，无独立定义段） | 🅱 服务端开关。 | [vllm](https://github.com/vllm-project/vllm) 97.6k · [DeepInfer](https://github.com/deepseek-ai/DeepInfer) 26.4k · [MNN](https://github.com/alibaba/MNN) 16.6k · [TensorRT-LLM](https://github.com/NVIDIA/TensorRT-LLM) 15.1k · [DeepSpec](https://github.com/deepseek-ai/DeepSpec) 7.3k（共 15 项） | — |

<a id="sec-selection"></a>
## ⚖ 选型与落地风险

> 本节由数据现算：分组与选型要点来自各分组说明，许可/算力/维护状态来自 GitHub API 实测值。**先按「推荐路径」定位到组，再按「风险」筛掉不能用的。**

### 一、按分组的推荐路径

| 分组 | 条目 | 先看这些 | 选型要点 |
|---|---|---|---|
| KV Cache 与分布式推理编排 | 8 | vllm(97.6k) · ray(44.4k) | 长上下文/多轮 Agent 场景先上 KV Cache 层（LMCache / Mooncake），再谈单卡吞吐；集群化时把编排层（Dynamo / Ray）与推理引擎分开评估。 |
| 推理服务、兼容封装与解码加速 | 51 | llama.cpp(136.2k) · DeepSeek-V3/R1(104.9k) | 自托管首选 vLLM / SGLang 一类连续批处理引擎；要零依赖分发单模型看 llamafile；解码加速看投机解码与编译优化（TensorRT-LLM / FlashInfer）。 |
| 量化、端侧推理与多供应商路由 | 62 | ollama(188.1k) · CC Switch(160.8k) | 应用永远只对接网关一个端点，换模型与降级都在网关层发生（LiteLLM / Higress）；量化先看 AWQ / GPTQ 的通用权重，边缘设备看 MNN / llama.cpp 的整包方案。 |
| Embedding/Rerank 与视觉理解模型 | 32 | screenshot-to-code(81.4k) · CLIP(34.7k) | 中文检索效果优先看 BGE / GTE 一族的召回与重排配对；GUI Agent 侧看 Qwen-VL / UI-TARS 一类能出坐标的模型。 |

### 二、本方向的落地风险速览

- **许可**｜宽松 MIT/BSD/Apache **123** 条 · 弱著佐权 GPL/LGPL/MPL **1** 条 · AGPL（联网需开源） **2** 条 · 附条件/自定义 **20** 条 · 未声明（默认不可商用） **7** 条
- **算力**｜需 GPU / 加速卡：**55** 条（无卡环境先筛掉）
- **归档**｜仓库已归档：**1** 条（仅作参考，勿做新选型）
- **停更**｜停更 >180 天：**42** 条（选型前确认维护状态）

### 三、按硬约束筛出的候选集（可直接抄）

> 约束 = **许可 × 活跃度 × 算力**，三条同时满足才算「省心」。候选按星标排序，详情仍以各分组正文为准。

| 约束 | 命中 | 直接看这些 |
|---|---|---|
| 宽松许可（MIT / BSD / ISC / Apache-2.0）· 近半年有提交 · **免加速卡** | 51 | CC Switch(160.8k) · screenshot-to-code(81.4k) · CLIProxyAPI(60.9k) · ray(44.4k) · airllm(44.2k) · bitnet.cpp(42.8k) · claude-code-router(38.4k) · 9Router(33.4k) 等 51 条 |
| 宽松许可 · **需要 GPU / 加速卡** | 46 | ollama(188.1k) · llama.cpp(136.2k) · vllm(97.6k) · OmniRoute(93.7k) · GPT4All(77.3k) · FreeLLMAPI(65.0k) · Strata(61.7k) · colibri(56.1k) 等 46 条 |
| 许可需先确认（未声明 / 附条件 / GPL / AGPL 等） | 24 | Free Claude Code(79.0k) · litellm(63.9k) · new-api(52.6k) · jan(46.1k) · Tabby(33.9k) · modular(30.3k) · llamafile(26.7k) · gensim(16.5k) 等 24 条 |

> 本方向按 **4 个二级分组**组织（依《方向覆盖体检》建议新增）：**KV Cache 与分布式推理编排**（8） · **推理服务、兼容封装与解码加速**（51） · **量化、端侧推理与多供应商路由**（62） · **Embedding/Rerank 与视觉理解模型**（32）

<a id="grp-kv"></a>
## KV Cache 与分布式推理编排（8 项）

> 把「上下文复用」与「多机/多卡协同」做成独立层的一类：前缀缓存与 KV Cache 分层存储（避免长上下文重复 prefill）、Prefill/Decode 分离部署、专家并行与跨节点缓存复用。对应《能力索引》**能力编号 C2 前缀缓存复用、C3 PD 分离与分布式推理**。**选型要点**：长上下文/多轮 Agent 场景先上 KV Cache 层（LMCache / Mooncake），再谈单卡吞吐；集群化时把编排层（Dynamo / Ray）与推理引擎分开评估。

### 1. vllm

- **仓库**：https://github.com/vllm-project/vllm ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 97.6k（较 11-20 +351）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：专项来源 RAG
- **能力点**：C1 C2 C7 C10 ｜ **归属**：C · 模型服务能力
- **项目详情**：高吞吐服务化（PagedAttention、连续批处理、多 LoRA、视觉、嵌入/重排服务）
- **核心能力特点**：生产并发；直接给知识库当模型端点，也是文档 VLM 的主力运行时；能力拆解：C1/C2/C7/C10｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.11,<3.15（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、CUDA、CUDA/ROCm（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`authors`、`license-files`、`classifiers`、`dynamic`、`aiohttp`、`certifi`、`fastapi`、`filelock`、`huggingface_hub`、`jsonschema`、`lark`、`llguidance`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 ${BASE_IMAGE}、${BUILD_BASE_IMAGE}）；镜像含 CUDA 运行时；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：Efficient management of attention key and value memory with **PagedAttention**（https://blog.vllm.ai/2023/06/20/vllm.html） ｜ uv pip install vllm；PyPI 官方包 vllm 0.34.0（pip/uv 安装）；README 佐证：Efficient management of attention key and value memory with **PagedAttention**（https://blog.vllm.ai/2023/06/20/vllm.html） ｜ uv pip install vllm（✅README + ✅实测（Dockerfile） + ✅实测（PyPI） + ✅实测（仓库 Dockerfile） + 📘文档）

### 2. ray

- **仓库**：https://github.com/ray-project/ray ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 44.4k（较 11-20 +42）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：C3 ｜ **归属**：C · 模型服务能力
- **项目详情**：Ray is an AI compute engine. Ray consists of a core distributed runtime and a set of AI Libraries for accelerating ML workloads.
- **核心能力特点**：能力拆解：C3 分布式计算底座｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：>=3.10（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、Kubernetes（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`click`、`msgpack`、`packaging`、`protobuf`（✅实测（PyPI requires_dist））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 $BASE_IMAGE）；README 佐证：Ray runs on any machine, cluster, cloud provider, and Kubernetes, and features a growing ｜ Install Ray with: pip install ray. For nightly wheels, see the；PyPI 官方包 ray 2.60.1（pip/uv 安装）；README 佐证：Ray runs on any machine, cluster, cloud provider, and Kubernetes, and features a growing ｜ Install Ray with: pip install ray. For nightly wheels, see the（✅README + ✅实测（PyPI） + ✅实测（仓库 Dockerfile））

### 3. sglang

- **仓库**：https://github.com/sgl-project/sglang ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 39.1k（较 11-20 +180）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：专项来源 RAG
- **能力点**：C2 C3 ｜ **归属**：C · 模型服务能力
- **项目详情**：结构化输出 + 高性能服务（RadixAttention 前缀复用）
- **核心能力特点**：长系统提示/大上下文的复用收益高，与 vLLM 互为备选；能力拆解：C2/C3｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.10–3.14（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：macOS、Linux、CUDA、CUDA/ROCm（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`anthropic`、`apache-tvm-ffi`、`av`、`blobfile`、`compressed-tensors`、`cuda-python`、`deepseek-recipe`、`flash-attn-4`、CUDA/ROCm 加速环境（✅实测（PyPI requires_dist） + 📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 sglang）；镜像含 CUDA 运行时；README 佐证：uv pip install --prerelease=allow sglang ｜ SGLang supports a wide range of GPUs, TPUs, NPUs, CPUs, and Apple Silicon platforms.；PyPI 官方包 sglang 0.5.23（pip/uv 安装）；README 佐证：uv pip install --prerelease=allow sglang ｜ SGLang supports a wide range of GPUs, TPUs, NPUs, CPUs, and Apple Silicon platforms.（✅README + ✅实测（Dockerfile） + ✅实测（PyPI） + ✅实测（仓库 compose 文件））

### 4. DeepInfer

- **仓库**：https://github.com/deepseek-ai/DeepInfer ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 26.4k
- **最近更新**：2026-11-19（30 天前，活跃）
- **状态**：活跃
- **能力点**：C1 C3 C10 ｜ **归属**：C · 模型服务能力
- **项目详情**：DeepInfer: High-performance, large-scale inference framework for DeepSeek models
- **核心能力特点**：能力拆解：C1/C3/C10 DeepSeek 官方推理引擎：Prefill/Decode 分离部署、Decode 专家并行、跨节点 KV Cache 复用（3FS）｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.12（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：CUDA/ROCm（📘文档）
- **运行环境 · 依赖项**：`license-files`、`authors`、`keywords`、`classifiers`、`dynamic`、`urls`、`torch`、`torch-npu`、`clang-format`、`execnet`、`einops`、`huggingface_hub`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：NVIDIA SM100 GPUs ｜ Python 3.12；PyPI 官方包 deepinfer 0.1.0（pip/uv 安装）；README 佐证：NVIDIA SM100 GPUs ｜ CUDA 13 (NVIDIA only)（✅README + ✅实测（PyPI））

### 5. TensorRT-LLM

- **仓库**：https://github.com/NVIDIA/TensorRT-LLM ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 15.1k（较 11-20 +29）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：C1 C3 C10 ｜ **归属**：C · 模型服务能力
- **项目详情**：TensorRT LLM provides users with an easy-to-use Python API to define Large Language Models (LLMs) and supports state-of-the-art optimizations to perform inference efficiently on NVIDIA GPUs. TensorRT LLM also contains components to create Python and C++ runtimes that orchestrate the inference execution in a performant…
- **核心能力特点**：能力拆解：C1/C3/C10 ；解码加速（TensorRT-LLM 编译优化 + 投机解码）｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.10–3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、CUDA、CUDA/ROCm（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`PyNvVideoCodec`、`accelerate`、`click`、`cuda-python`、`diffusers`、`h5py`、`mpmath`、`nccl4py`、CUDA/ROCm 加速环境（✅实测（PyPI requires_dist） + 📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 tensorrt_llm-dev）；README 佐证：✨ ➡️ link（https://nvidia.github.io/TensorRT-LLM/blogs/tech_blog/blog15_Optimizing_DeepSeek_V32_on_NVIDIA_Blackwell_GPUs） ｜ ✨ ➡️ link（https://nvidia.github.io/TensorRT-LLM/blogs/tech_blog/blog3_Optimizing_DeepSeek_R1_Throughput_on_NVIDIA_Blackwell_GPUs.html）；PyPI 官方包 tensorrt-llm 1.3.0（pip/uv 安装）；README 佐证：✨ ➡️ link（https://nvidia.github.io/TensorRT-LLM/blogs/tech_blog/blog15_Optimizing_DeepSeek_V32_on_NVIDIA_Blackwell_GPUs） ｜ ✨ ➡️ link（https://nvidia.github.io/TensorRT-LLM/blogs/tech_blog/blog3_Optimizing_DeepSeek_R1_Throughput_on_NVIDIA_Blackwell_GPUs.html）（✅README + ✅实测（PyPI） + ✅实测（仓库 compose 文件））

### 6. LMCache

- **仓库**：https://github.com/lmcache/lmcache ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 12.5k
- **最近更新**：2026-11-27（22 天前，活跃）
- **状态**：活跃
- **能力点**：C2 ｜ **归属**：C · 模型服务能力
- **项目详情**：LMCache: Supercharge Your LLM with the Fastest KV Cache Layer
- **核心能力特点**：能力拆解：C2 KV Cache 分层存储与复用中间层（把缓存从显存挪到 SSD/远端）｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.11–3.13（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、CUDA、CUDA/ROCm（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（GitHub topics））
- **运行环境 · 依赖项**：`grpcio`、`grpcio-observability`、`huggingface_hub`、`numpy`、`opentelemetry-api`、`opentelemetry-exporter-otlp`、`opentelemetry-exporter-prometheus`、`opentelemetry-sdk`（✅实测（PyPI requires_dist））
- **运行环境 · 部署要求**：Docker Compose 编排（含 etcd-server、grafana、grafana_data、nats-server、otel-collector）；镜像含 CUDA 运行时；README 佐证：pip install lmcache；官方容器镜像：bitnamilegacy/etcd:3.6.1、grafana/grafana:latest、grafana/tempo:2.7.2；PyPI 官方包 lmcache 0.5.8（pip/uv 安装）；README 佐证：pip install lmcache（✅README + ✅实测（Dockerfile） + ✅实测（PyPI） + ✅实测（compose / 安装文档中的镜像引用） + ✅实测（仓库 compose 文件））

### 7. Dynamo

- **仓库**：https://github.com/ai-dynamo/dynamo ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 8.6k
- **最近更新**：2026-11-27（22 天前，活跃）
- **状态**：活跃
- **能力点**：C2 C3 ｜ **归属**：C · 模型服务能力
- **项目详情**：A Datacenter Scale Distributed Inference Serving Framework
- **核心能力特点**：能力拆解：C2/C3 数据中心级分布式推理框架（KV Cache 分层 + 集群编排）｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.11–3.13（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Kubernetes、CUDA/ROCm、容器化（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`node-ical`、CUDA/ROCm 加速环境（✅实测（仓库 package.json dependencies） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：You're serving LLMs across **multiple GPUs or nodes** and need to coordinate them ｜ If you're running a single model on a single GPU, your inference engine alone is probably sufficient.；README 佐证：You're serving LLMs across **multiple GPUs or nodes** and need to coordinate them ｜ If you're running a single model on a single GPU, your inference engine alone is probably sufficient.（✅README）

### 8. Mooncake

- **仓库**：https://github.com/kvcache-ai/Mooncake ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 7.1k
- **最近更新**：2026-11-27（22 天前，活跃）
- **状态**：活跃
- **能力点**：C2 ｜ **归属**：C · 模型服务能力
- **项目详情**：Mooncake is the serving platform for Kimi, a leading LLM service provided by Moonshot AI.
- **核心能力特点**：能力拆解：C2 Mooncake：Kimi 的 KV Cache 中心化服务（毫秒级前缀复用）｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.9–3.14（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：macOS、Linux、CUDA/ROCm（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`numpy`、CUDA/ROCm 加速环境（✅实测（PyPI requires_dist） + 📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 ubuntu:22.04）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：The Dynamo entry describes SGLang HiCache shared-cache routing. NeMo RL's GDR path changes client-side tensor transfers; queued objects remain in Mooncake-managed host memory. ｜ pip install mooncake-transfer-engine；PyPI 官方包 mooncake 0.0.1（pip/uv 安装）；README 佐证：The Dynamo entry describes SGLang HiCache shared-cache routing. NeMo RL's GDR path changes client-side tensor transfers; queued objects remain in Mooncake-managed host memory. ｜ pip install mooncake-transfer-engine（✅README + ✅实测（Dockerfile） + ✅实测（PyPI） + ✅实测（仓库 Dockerfile））

<a id="grp-serve"></a>
## 推理服务、兼容封装与解码加速（51 项）

> 把模型跑成服务的一类：高吞吐推理引擎、OpenAI 兼容接口封装与服务端解码加速。对应《能力索引》**能力编号 C1 高吞吐推理服务、C7 OpenAI 兼容 API 封装、C10 解码加速**。**选型要点**：自托管首选 vLLM / SGLang 一类连续批处理引擎；要零依赖分发单模型看 llamafile；解码加速看投机解码与编译优化（TensorRT-LLM / FlashInfer）。

### 1. llama.cpp

- **仓库**：https://github.com/ggml-org/llama.cpp ｜ **许可**：MIT ｜ **星标**：⭐ 136.2k（较 11-20 +555）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：专项来源 RAG
- **能力点**：C1 C4 C7 ｜ **归属**：C · 模型服务能力
- **项目详情**：C/C++ 推理内核，量化（Q4~Q8/IQ）、多后端（CUDA/Metal/Vulkan/CPU）、OpenAI 兼容 server
- **核心能力特点**：硬件覆盖最广、成本最低；自研 RAG 引擎的底层首选；能力拆解：C1/C4/C7 GGUF；v1.0.0 稳定版（2026-11）：语义化版本管理、FP8 KV 缓存、MoE 专家缓存、OpenAI 兼容 TTS｜吸收路径：🅱/🅳
- **开发环境**：pip / uv / conda（Python 包），构建后端 poetry ｜ **版本要求**：>=3.10,<3.16（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、macOS、Windows、CUDA/ROCm、Android（✅实测（CI 工作流） + ✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`keywords`、`dynamic`、`authors`、`classifiers`、`numpy (`、`,`、`3.14`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：Build on Android（docs/android.md） ｜ Multi-GPU usage（docs/multi-gpu.md）；README 佐证：Build on Android（docs/android.md） ｜ Multi-GPU usage（docs/multi-gpu.md）（✅README）

### 2. DeepSeek-V3/R1

- **仓库**：https://github.com/deepseek-ai/DeepSeek-V3 ｜ **许可**：MIT ｜ **星标**：⭐ 104.9k（较 11-20 +42）
- **最近更新**：2025-08-28（478 天前，停更风险）
- **状态**：停更478天 ｜ 研究档案型（权重在 HF/官方服务迭代，非退场）
- **能力点**：C1 ｜ **归属**：C · 模型服务能力
- **项目详情**：生态位：完全 MIT 的 frontier 级基座
- **核心能力特点**：能力拆解：C1 自托管旗舰（MIT）；已被 DeepSeek-V4（2026-04，权重仅发 HF、无 GitHub 官方仓库）/V4.1 取代，本仓库 2025-08 后无提交｜吸收路径：🅱
- **历史体检结论**：权重在 HuggingFace 持续迭代（已到 V4/V4.1），本仓是技术报告载体
- **开发环境**：推理框架侧（vLLM / SGLang / transformers）+ 权重文件（不在本仓库） ｜ **版本要求**：未检出（权重与模型发布类：仓库主体是权重/模型发布；运行前提在推理框架与权重版本（vLLM/transformers + 权重文件），不在仓库内声明版本下限；实证信号：CI 只声明运行平台，未给版本矩阵、依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：权重与模型发布类）
- **运行环境 · 系统平台**：Linux、Windows（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`torch`、`triton`、`transformers`、`safetensors`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：<a href="https://huggingface.co/deepseek-ai"><img alt="Hugging Face" ｜ 5. Chat Website & API Platform（#5-chat-website--api-platform）；README 佐证：<a href="https://huggingface.co/deepseek-ai"><img alt="Hugging Face" ｜ 5. Chat Website & API Platform（#5-chat-website--api-platform）（✅README）

### 3. DeepSeek-R1

- **仓库**：https://github.com/deepseek-ai/DeepSeek-R1 ｜ **许可**：MIT ｜ **星标**：⭐ 92.1k
- **最近更新**：2025-06-27（540 天前，停更风险）
- **状态**：停更540天
- **能力点**：C1 C5 ｜ **归属**：C · 模型服务能力
- **项目详情**：C1 高吞吐推理服务：第一代推理模型权重与蒸馏系列：以大规模强化学习激发长链推理，附多档从 Llama 与 Qwen 蒸馏的稠密模型，可本地部署或微调。 / C5 端侧推理（⚠️ 2025-06 后停更）
- **核心能力特点**：能力拆解：C1 高吞吐推理服务：第一代推理模型权重与蒸馏系列：以大规模强化学习激发长链推理，附多档从 Llama 与 Qwen 蒸馏的稠密模型，可本地部署或微调。 / C5 端侧推理（⚠️ 2025-06 后停更）｜吸收路径：🅱
- **开发环境**：推理框架侧（vLLM / SGLang / transformers）+ 权重文件（不在本仓库） ｜ **版本要求**：未检出（权重与模型发布类：仓库主体是权重/模型发布；运行前提在推理框架与权重版本（vLLM/transformers + 权重文件），不在仓库内声明版本下限；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：权重与模型发布类）
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：<a href="https://huggingface.co/deepseek-ai" target="_blank"><img alt="Hugging Face" ｜ DeepSeek-R1-Zero | 671B | 37B | 128K   | 🤗 HuggingFace（https://huggingface.co/deepseek-ai/DeepSeek-R1-Zero）   |；README 佐证：<a href="https://huggingface.co/deepseek-ai" target="_blank"><img alt="Hugging Face" ｜ DeepSeek-R1-Zero | 671B | 37B | 128K   | 🤗 HuggingFace（https://huggingface.co/deepseek-ai/DeepSeek-R1-Zero）   |（✅README）

### 4. mudler/LocalAI

- **仓库**：https://github.com/mudler/LocalAI ｜ **许可**：MIT ｜ **星标**：⭐ 50.5k
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：专项来源 RAG
- **能力点**：C1 C5 C7 C9 ｜ **归属**：C · 模型服务能力
- **项目详情**：OpenAI 兼容本地引擎（文本/视觉/音频/嵌入/工具），可无 GPU，支持 P2P 与边缘
- **核心能力特点**：Kubernetes/边缘友好；保持完全离线的知识库后端；能力拆解：C1/C5/C7/C9 OpenAI 兼容本地引擎（文本/视觉/音频/嵌入/工具）｜吸收路径：🅱
- **开发环境**：go modules ｜ **版本要求**：Go ≥1.26.0（✅实测（仓库 go.mod））
- **运行环境 · 系统平台**：macOS、Linux、Windows、CUDA/ROCm、容器化、Kubernetes（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`dario.cat/mergo`、`github.com/Masterminds/sprig/v3`、`github.com/alecthomas/kong`、`github.com/anacrolix/generics`、`github.com/anacrolix/torrent`、`github.com/anthropics/anthropic-sdk-go`、`github.com/aws/aws-sdk-go-v2`、`github.com/aws/aws-sdk-go-v2/config`、`github.com/aws/aws-sdk-go-v2/credentials`、`github.com/aws/aws-sdk-go-v2/service/s3`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 api、backends、grafana、localai_workspace、models）；镜像含 CUDA 运行时；README 佐证：Script** (Linux, and macOS on Apple Silicon): it downloads the release binary for your machine and checks it against the release checksums. ｜ Container** (Docker Compose): the compose file keeps models, backends, settings and data in named volumes.；README 佐证：Script** (Linux, and macOS on Apple Silicon): it downloads the release binary for your machine and checks it against the release checksums. ｜ Container** (Docker Compose): the compose file keeps models, backends, settings and data in named volumes.（✅README + ✅实测（Dockerfile） + ✅实测（仓库 compose 文件））

### 5. jan

- **仓库**：https://github.com/janhq/jan ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 46.1k（较 11-20 +281）
- **最近更新**：2026-11-23（26 天前，活跃）
- **状态**：活跃
- **能力点**：C7 F1 ｜ **归属**：C · 模型服务能力
- **项目详情**：Jan is an open source alternative to ChatGPT that runs 100% offline on your computer.
- **核心能力特点**：能力拆解：C7/F1 离线｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.11–3.13（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：macOS、Linux、Windows、可自托管、Tauri 桌面、CUDA/ROCm（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`@tauri-apps/cli`、`@vitest/coverage-v8`、`cpx`、`cross-env`、`husky`、`jsdom`、`rimraf`、`run-script-os`、`tar`、`unzipper`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：<td><b>Platform</b></td> ｜ <td><b>Windows</b></td>；README 佐证：<td><b>Platform</b></td> ｜ <td><b>Windows</b></td>（✅README）

### 6. openai-python

- **仓库**：https://github.com/openai/openai-python ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 32.4k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：C7 ｜ **归属**：C · 模型服务能力
- **项目详情**：The official Python library for the OpenAI API
- **核心能力特点**：能力拆解：C7 OpenAI 兼容 API 封装：OpenAI官方Python SDK：由OpenAPI规范生成，全量类型定义与同步/异步客户端，Responses API为主入口，支持Kubernetes/Azure/GCP工作负载身份与mTLS短令牌认证｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 hatchling ｜ **版本要求**：>= 3.10（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、Kubernetes（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`dynamic`、`authors`、`classifiers`、`pydantic`、`typing-extensions`、`anyio`、`sniffio`、`jiter`、`pyright`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 mcr.microsoft.com/playwright/python@sha256:72bd171a9ffc2b4b59532aaa6210e21014d07093120dc25528870c0b840da1f0、mcr.microsoft.com/vscode/devcontainers/python:0-${VARIANT}）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：The OpenAI Python library provides convenient access to the OpenAI REST API from any Python 3.10+ ｜ The REST API documentation can be found on platform.openai.com（https://platform.openai.com/docs/api-reference）. The full API of this library can be found in api.md（api.md）.；需配置 API Key/环境变量；README 佐证：The OpenAI Python library provides convenient access to the OpenAI REST API from any Python 3.10+ ｜ The REST API documentation can be found on platform.openai.com（https://platform.openai.com/docs/api-reference）. The full API of this library can be found in api.md（api.md）.（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile） + 📘文档）

### 7. modular

- **仓库**：https://github.com/modular/modular ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 30.3k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：C1 J3 ｜ **归属**：C · 模型服务能力
- **项目详情**：The Modular Platform (includes MAX & Mojo)
- **核心能力特点**：能力拆解：C1 高吞吐推理服务：Modular 平台（MAX+Mojo）：Mojo 语言与 GPU 计算内核库、图编译器与运行时，MAX 推理服务提供 OpenAI 兼容端点；Mojo 编译器已开源，可作高性能算子层吸收 / J3 深度学习基础框架 / 算子｜吸收路径：🅰
- **开发环境**：（仓库无语言元数据，以官方仓库声明为准） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 8. llamafile

- **仓库**：https://github.com/mozilla-ai/llamafile ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 26.7k（较 11-20 +58）
- **最近更新**：2026-11-09（40 天前）
- **状态**：改名→mozilla-ai/llamafile（原 Mozilla-Ocho/llamafile）
- **能力点**：C7 ｜ **归属**：C · 模型服务能力
- **项目详情**：Distribute and run LLMs with a single file.
- **核心能力特点**：能力拆解：C7 单文件分发｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.11（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、ROS、跨平台、Windows、macOS（✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：CUDA/ROCm 加速环境（📘文档）
- **运行环境 · 部署要求**：README 佐证：curl -LO https://huggingface.co/mozilla-ai/llamafile_0.10/resolve/main/Qwen3.5-0.8B-Q8_0.llamafile ｜ Make it executable (macOS/Linux/BSD)；README 佐证：curl -LO https://huggingface.co/mozilla-ai/llamafile_0.10/resolve/main/Qwen3.5-0.8B-Q8_0.llamafile ｜ Make it executable (macOS/Linux/BSD)（✅README）

### 9. DeepSeek-Coder

- **仓库**：https://github.com/deepseek-ai/DeepSeek-Coder ｜ **许可**：MIT ｜ **星标**：⭐ 24.4k
- **最近更新**：2025-11-11（403 天前，停更风险）
- **状态**：停更403天
- **能力点**：C1 C5 ｜ **归属**：C · 模型服务能力
- **项目详情**：DeepSeek Coder: Let the Code Write Itself
- **核心能力特点**：能力拆解：C1 高吞吐推理服务：代码大模型权重系列：十亿至三百三十亿多档，按项目级语料从头训练，支持长窗口补全与中间填空，覆盖多种编程语言。 / C5 端侧推理（⚠️ 2025-11 后停更）｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 10. ktransformers

- **仓库**：https://github.com/kvcache-ai/ktransformers ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 19.8k
- **最近更新**：2026-12-10（9 天前，活跃）
- **状态**：活跃
- **能力点**：C1 J3 ｜ **归属**：C · 模型服务能力
- **项目详情**：A Flexible Framework for Experiencing Heterogeneous LLM Inference/Fine-tune Optimizations
- **核心能力特点**：能力拆解：C1 高吞吐推理服务：异构推理与微调框架：把专家层放 CPU、注意力留显卡，配合量化内核在消费级硬件上跑超大混合专家模型，并支持低秩微调。 / J3 深度学习基础框架 / 算子｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.11–3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、CUDA/ROCm、Windows（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`absl-py`、`aiohappyeyeballs`、`aiohttp`、`aiosignal`、`attrs`、`colorama`、`conda-pack`、`datasets`、`dill`、`einops`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 intel/oneapi-basekit:2025.0.1-0-devel-ubuntu22.04、pytorch/pytorch:2.5.1-cuda12.1-cudnn9-devel）；镜像含 CUDA 运行时；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：**Aug 26, 2026**: Added native support for **GLM-5.3-flash**, bringing 1M-token context and multimodal input to consumer GPUs. (Tutorial（./doc/en/kt-kernel/GLM-5.3-Flash-Tutorial.md）) ｜ **June 30, 2025**: Support 3-layer (GPU-CPU-Disk) prefix cache（./doc/en/prefix_cache.md） reuse.；README 佐证：**Aug 26, 2026**: Added native support for **GLM-5.3-flash**, bringing 1M-token context and multimodal input to consumer GPUs. (Tutorial（./doc/en/kt-kernel/GLM-5.3-Flash-Tutorial.md）) ｜ **June 30, 2025**: Support 3-layer (GPU-CPU-Disk) prefix cache（./doc/en/prefix_cache.md） reuse.（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 11. Nano-vLLM

- **仓库**：https://github.com/GeeeekExplorer/nano-vllm ｜ **许可**：MIT ｜ **星标**：⭐ 16.8k
- **最近更新**：2026-04-26（237 天前，停更风险）
- **状态**：停更237天
- **能力点**：C1 C2 ｜ **归属**：C · 模型服务能力
- **项目详情**：Nano vLLM
- **核心能力特点**：能力拆解：C1 高吞吐推理服务：从零实现的极简推理引擎：约1200行Python复刻vLLM核心，吞吐与vLLM相当，含前缀缓存、张量并行、CUDA Graph，适合读源码学推理调度 / C2 前缀缓存复用｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 12. OpenVINO

- **仓库**：https://github.com/openvinotoolkit/openvino ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 13.9k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：C1 ｜ **归属**：C · 模型服务能力
- **项目详情**：OpenVINO™ is an open source toolkit for optimizing and deploying AI inference
- **核心能力特点**：能力拆解：C1 高吞吐推理服务：Intel推理优化工具套件：PyTorch/TensorFlow/ONNX等模型转换部署，覆盖x86/ARM CPU、集成/独立GPU与NPU，含生成式AI管线API，边到云部署｜吸收路径：🅰
- **开发环境**：CMake + C++ 编译器 ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 13. TensorRT

- **仓库**：https://github.com/NVIDIA/TensorRT ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 13.5k
- **最近更新**：2026-12-11（8 天前，活跃）
- **状态**：活跃
- **能力点**：C1 C4 ｜ **归属**：C · 模型服务能力
- **项目详情**：NVIDIA® TensorRT™ is an SDK for high-performance deep learning inference on NVIDIA GPUs. This repository contains the open source components of TensorRT.
- **核心能力特点**：能力拆解：C1 高吞吐推理服务：NVIDIA GPU高性能深度学习推理SDK：ONNX/Torch等多条导入路径、显式量化、插件体系与强类型网络，附各模态模型支持矩阵与基准示例 / C4 模型量化｜吸收路径：🅰
- **开发环境**：CMake + C++ 编译器 ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：GPU 加速、NVIDIA GPU（✅实测（GitHub topics））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 14. OpenLLM

- **仓库**：https://github.com/bentoml/OpenLLM ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 12.6k
- **最近更新**：2026-12-14（5 天前，活跃）
- **状态**：活跃
- **能力点**：C1 C7 ｜ **归属**：C · 模型服务能力
- **项目详情**：Run any open-source LLMs, such as DeepSeek and Llama, as OpenAI compatible API endpoint in the cloud.
- **核心能力特点**：能力拆解：C7 OpenAI 兼容 API 封装：模型自托管服务：用一条命令把开源或自定义模型包装成兼容 OpenAI 的接口，内置聊天页面与多种推理后端，便于容器化部署上云。 / C1 高吞吐推理服务｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 15. koboldcpp

- **仓库**：https://github.com/LostRuins/koboldcpp ｜ **许可**：未检出 ｜ **星标**：⭐ 12.4k（较 11-20 +59）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：C7 ｜ **归属**：C · 模型服务能力
- **项目详情**：实现：llama.cpp 单文件分发行（GGUF 一键+KoboldAI API+SD 集成+TTS）
- **核心能力特点**：能力拆解：C7 单文件本地推理｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：macOS、Linux、Windows、CUDA/ROCm、Android、容器化（✅实测（CI 工作流） + ✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`numpy`、`sentencepiece`、`transformers`、`gguf`、`customtkinter`、`protobuf`、`psutil`、`darkdetect`、`jinja2`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：One executable file, no installation required. Ready-to-run downloads are available for Windows, Linux, and macOS. ｜ Need help launching? See the platform instructions（#download-and-run）.；README 佐证：One executable file, no installation required. Ready-to-run downloads are available for Windows, Linux, and macOS. ｜ Need help launching? See the platform instructions（#download-and-run）.（✅README）

### 16. openai-node

- **仓库**：https://github.com/openai/openai-node ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 11.3k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：C7 ｜ **归属**：C · 模型服务能力
- **项目详情**：Official JavaScript / TypeScript library for the OpenAI API
- **核心能力特点**：能力拆解：C7 OpenAI 兼容 API 封装：OpenAI官方TypeScript/JavaScript SDK：OpenAPI规范生成，Responses API与Agents API会话助手，多轮对话输出项规范化助手toResponseInputItems，支持工作负载身份认证与Deno导入｜吸收路径：🅰
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux、Windows、Kubernetes（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：To learn how to use the OpenAI API, check out our API Reference（https://platform.openai.com/docs/api-reference） and Documentation（https://platform.openai.com/docs）. ｜ npm install openai；需配置 API Key/环境变量；README 佐证：To learn how to use the OpenAI API, check out our API Reference（https://platform.openai.com/docs/api-reference） and Documentation（https://platform.openai.com/docs）. ｜ npm install openai（✅README + 📘文档）

### 17. server

- **仓库**：https://github.com/triton-inference-server/server ｜ **许可**：BSD-3-Clause ｜ **星标**：⭐ 11.2k
- **最近更新**：2026-12-17（2 天前，活跃）
- **状态**：活跃
- **能力点**：C1 ｜ **归属**：C · 模型服务能力
- **项目详情**：The Triton Inference Server provides an optimized cloud and edge inferencing solution.
- **核心能力特点**：能力拆解：C1 高吞吐推理服务：推理服务软件：统一部署 TensorRT、PyTorch、ONNX 等多框架模型，支持动态批处理、模型集成与并发执行，覆盖云、数据中心与边缘设备。｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：GPU 加速（✅实测（GitHub topics））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 18. TGI

- **仓库**：https://github.com/huggingface/text-generation-inference ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 10.9k（较 11-20 -1）
- **最近更新**：2026-03-21（273 天前，停更风险）
- **状态**：已归档
- **能力点**：C1 ｜ **归属**：C · 模型服务能力
- **项目详情**：Large Language Model Text Generation Inference
- **核心能力特点**：能力拆解：C1 ❌归档｜吸收路径：—
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.11（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、CUDA/ROCm（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`async-trait`、`base64`、`futures`、`grpc-metadata`、`prost`、`thiserror`、`tokio`、`tonic`、`tower`、`tracing`、`tonic-build`、`prost-build`（✅实测（仓库 Cargo.toml） + ✅实测（仓库 pyproject.toml） + ✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 alpine、lukemathwalker/cargo-chef:latest-rust-1.85.1）；镜像含 CUDA 运行时；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：<a href="https://github.com/huggingface/text-generation-inference"> ｜ <a href="https://huggingface.github.io/text-generation-inference">；README 佐证：<a href="https://github.com/huggingface/text-generation-inference"> ｜ <a href="https://huggingface.github.io/text-generation-inference">（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 19. Go OpenAI

- **仓库**：https://github.com/sashabaranov/go-openai ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 10.8k
- **最近更新**：2026-11-23（26 天前，活跃）
- **状态**：活跃
- **能力点**：C7 ｜ **归属**：C · 模型服务能力
- **项目详情**：OpenAI, GPT 6.1, GPT-Image-2, Whisper API clients for Go. Zero-dependency.
- **核心能力特点**：能力拆解：C7 OpenAI 兼容 API 封装：Go语言OpenAI客户端：零依赖，覆盖Responses与Chat Completions两代API及embeddings、图像、音频、微调、批处理、向量存储等接口，可自定义BaseURL接入兼容端点｜吸收路径：🅰
- **开发环境**：go modules ｜ **版本要求**：Go ≥1.18（✅实测（仓库 go.mod））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：Set an OpenAI API key（https://platform.openai.com/api-keys） in your environment: ｜ export OPENAI_API_KEY="<your key>"；需配置 API Key/环境变量；README 佐证：Set an OpenAI API key（https://platform.openai.com/api-keys） in your environment: ｜ export OPENAI_API_KEY="<your key>"（✅README + 📘文档）

### 20. Xinference

- **仓库**：https://github.com/xorbitsai/inference ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 9.7k（较 11-20 +4）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：专项来源 RAG
- **能力点**：C1 C7 ｜ **归属**：C · 模型服务能力
- **项目详情**：Xinference：语言/视觉/嵌入/重排统一本地推理平台，多硬件（含国产卡）
- **核心能力特点**：中文环境"模型仓库 + 推理 API"一体化，嵌入与重排同池管理；能力拆解：C1/C7 模型仓库｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.10（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、CUDA/ROCm、Kubernetes（✅实测（CI 工作流） + ✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`authors`、`maintainers`、`license-files`、`classifiers`、`dynamic`、`xoscar`、`psutil`、`torch`、`pillow`、`click`、`APScheduler`、`aiortc`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：!Xinference（assets/xinference-banner-platform-types.webp） ｜ Xinference (Xorbits Inference) is an open-source distributed inference platform.**；PyPI 官方包 inference 1.8.6（pip/uv 安装）；README 佐证：!Xinference（assets/xinference-banner-platform-types.webp） ｜ Xinference (Xorbits Inference) is an open-source distributed inference platform.**（✅README + ✅实测（PyPI））

### 21. Kimi-K3

- **仓库**：https://github.com/MoonshotAI/Kimi-K3 ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 9.1k
- **最近更新**：2026-08-06（135 天前）
- **状态**：活跃
- **能力点**：C1 C6 K3 ｜ **归属**：C · 模型服务能力
- **项目详情**：Open Frontier Intelligence
- **核心能力特点**：能力拆解：C1/C6 Kimi K3：长上下文 + Agent 定位，MuonClip 路线（开放权重，商用需核对授权）｜吸收路径：🅱
- **开发环境**：（仓库无语言元数据，以官方仓库声明为准） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：**Open Frontier Weights**: We release the full Kimi K3 model weights under the Kimi K3 License, making frontier intelligence openly available for research, deployment, and further innovation. ｜ Both the code repository and the model weights are released under the Kimi K3 License（LICENSE）.；README 佐证：**Open Frontier Weights**: We release the full Kimi K3 model weights under the Kimi K3 License, making frontier intelligence openly available for research, deployment, and further innovation. ｜ Both the code repository and the model weights are released under the Kimi K3 License（LICENSE）.（✅README）

### 22. BentoML

- **仓库**：https://github.com/bentoml/BentoML ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 9.0k
- **最近更新**：2026-12-10（9 天前，活跃）
- **状态**：活跃
- **能力点**：C1 ｜ **归属**：C · 模型服务能力
- **项目详情**：The easiest way to serve AI apps and models - Build Model Inference APIs, Job queues, LLM apps, Multi-model pipelines, and more!
- **核心能力特点**：能力拆解：C1 高吞吐推理服务：模型服务框架：用 Python 类型提示把推理脚本变成 REST API 服务，内置动态批处理与多模型编排，并自动生成 Docker 镜像以便本地调试与上线。｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 23. vllm-omni

- **仓库**：https://github.com/vllm-project/vllm-omni ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 8.4k
- **最近更新**：2026-12-17（2 天前，活跃）
- **状态**：活跃
- **能力点**：C1 C3 ｜ **归属**：C · 模型服务能力
- **项目详情**：A framework for efficient model inference with omni-modality models
- **核心能力特点**：能力拆解：C1 高吞吐推理服务：多模态推理服务框架：在 vLLM 之上扩展文本、图像、音频、视频与动作模型的统一部署，用流水线阶段重叠提升吞吐，并支持扩散类非自回归架构。 / C3 PD 分离与分布式推理｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 24. LMDeploy

- **仓库**：https://github.com/InternLM/LMDeploy ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 8.2k（较 11-20 +6）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：C1 ｜ **归属**：C · 模型服务能力
- **项目详情**：LMDeploy is a toolkit for compressing, deploying, and serving LLMs.
- **核心能力特点**：能力拆解：C1/W4A16｜吸收路径：🅱🇨🇳
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.10–3.12；依赖约束 python=3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Windows、CUDA、CUDA/ROCm（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`datasets`、`numpy`、`pandas`、`pyarrow`、`python-dateutil`、`ray`、`torch`、`torch-npu`、`torchvision`、`transformers`、`accelerate`、`apache-tvm-ffi`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 grafana、prometheus）；镜像含 CUDA 运行时；README 佐证：\[2026/04\] PyPI has expanded the storage quota for LMDeploy and wheel uploads have resumed. v0.12.3 is now available on PyPI, so you can install it directly via pip install lmdeploy. ｜ \[2026/02\] Support Qwen3.5（https://huggingface.co/collections/Qwen/qwen35）；PyPI 官方包 lmdeploy 0.18.0（pip/uv 安装）；README 佐证：\[2026/04\] PyPI has expanded the storage quota for LMDeploy and wheel uploads have resumed. v0.12.3 is now available on PyPI, so you can install it directly via pip install lmdeploy. ｜ \[2026/02\] Support Qwen3.5（https://huggingface.co/collections/Qwen/qwen35）（✅README + ✅实测（Dockerfile） + ✅实测（PyPI） + ✅实测（仓库 compose 文件））

### 25. DeepSpec

- **仓库**：https://github.com/deepseek-ai/DeepSpec ｜ **许可**：MIT ｜ **星标**：⭐ 7.3k
- **最近更新**：2026-07-09（163 天前）
- **状态**：活跃
- **能力点**：C10 ｜ **归属**：C · 模型服务能力
- **项目详情**：DeepSpec: a full-stack codebase for training and evaluating speculative decoding algorithms
- **核心能力特点**：能力拆解：C10 解码加速：投机解码的全栈训练与评测代码｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：CUDA/ROCm（📘文档）
- **运行环境 · 依赖项**：`torch`、`transformers`、`numpy`、`PyYAML`、`tqdm`、`tensorboard`、`matplotlib`、`triton`、`typing_extensions`、`sentencepiece`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：python -m pip install -r requirements.txt ｜ Hardware: the default configs and scripts assume a single node with 8 GPUs. For fewer GPUs, reduce CUDA_VISIBLE_DEVICES.；README 佐证：python -m pip install -r requirements.txt ｜ Hardware: the default configs and scripts assume a single node with 8 GPUs. For fewer GPUs, reduce CUDA_VISIBLE_DEVICES.（✅README）

### 26. streaming-llm

- **仓库**：https://github.com/mit-han-lab/streaming-llm ｜ **许可**：MIT ｜ **星标**：⭐ 7.3k
- **最近更新**：2024-07-11（891 天前，停更风险）
- **状态**：停更891天
- **能力点**：C2 C10 ｜ **归属**：C · 模型服务能力
- **项目详情**：[ICLR 2024] Efficient Streaming Language Models with Attention Sinks
- **核心能力特点**：能力拆解：C2 前缀缓存复用：流式无限生成方案：保留注意力汇聚点与最近 token 的键值缓存，避免缓存随轮次线性膨胀，但不扩展训练上下文窗口。 / C10 解码加速（⚠️ 2024-07 后停更）｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 27. FlashInfer

- **仓库**：https://github.com/flashinfer-ai/flashinfer ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 7.0k
- **最近更新**：2026-11-27（22 天前，活跃）
- **状态**：活跃
- **能力点**：C1 C10 ｜ **归属**：C · 模型服务能力
- **项目详情**：FlashInfer: Kernel Library for LLM Serving
- **核心能力特点**：能力拆解：C10/C1 LLM 服务端算子库：注意力/采样/GEMM 加速｜吸收路径：🅱
- **开发环境**：（仓库无语言元数据，以官方仓库声明为准） ｜ **版本要求**：Python ≥3.11（✅实测（.python-version））
- **运行环境 · 系统平台**：Linux、CUDA、GPU 加速、CUDA/ROCm（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`cupti-python`、`cxxfilt`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：High-Performance GPU Kernels for Inference ｜ **State-of-the-art Performance**: Optimized kernels for prefill, decode, and mixed batching scenarios；README 佐证：High-Performance GPU Kernels for Inference ｜ **State-of-the-art Performance**: Optimized kernels for prefill, decode, and mixed batching scenarios（✅README）

### 28. kserve

- **仓库**：https://github.com/kserve/kserve ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 6.3k
- **最近更新**：2026-12-17（2 天前，活跃）
- **状态**：活跃
- **能力点**：C1 C7 ｜ **归属**：C · 模型服务能力
- **项目详情**：Standardized Distributed Generative and Predictive AI Inference Platform for Scalable, Multi-Framework Deployment on Kubernetes
- **核心能力特点**：能力拆解：C1 高吞吐推理服务：Kubernetes 推理平台：统一生成式与预测式模型部署，提供模型缓存、KV 缓存卸载与按请求扩缩容，并给出兼容 OpenAI 的推理协议。 / C7 OpenAI 兼容 API 封装｜吸收路径：🅰
- **开发环境**：go modules ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Kubernetes（✅实测（GitHub topics））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 29. DFlash

- **仓库**：https://github.com/z-lab/dflash ｜ **许可**：MIT ｜ **星标**：⭐ 6.3k
- **最近更新**：2026-08-18（123 天前）
- **状态**：活跃
- **能力点**：C10 ｜ **归属**：C · 模型服务能力
- **项目详情**：DFlash: Block Diffusion for Flash Speculative Decoding
- **核心能力特点**：能力拆解：C10 解码加速：块扩散（Block Diffusion）投机解码｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.10（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`license-files`、`authors`、`keywords`、`classifiers`、`tqdm`、`datasets`、`requests`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：**Blog**（https://inco.ai/blog/dflash2/） | **Models**（https://huggingface.co/collections/z-lab/dflash-2） ｜ **Paper**（https://arxiv.org/abs/2602.06036） | **Blog**（https://z-lab.ai/projects/dflash/） | **Models**（https://huggingface.co/collections/z-lab/dflash）；README 佐证：**Blog**（https://inco.ai/blog/dflash2/） | **Models**（https://huggingface.co/collections/z-lab/dflash-2） ｜ **Paper**（https://arxiv.org/abs/2602.06036） | **Blog**（https://z-lab.ai/projects/dflash/） | **Models**（https://huggingface.co/collections/z-lab/dflash）（✅README）

### 30. GPUStack

- **仓库**：https://github.com/gpustack/gpustack ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 6.1k（较 11-20 +34）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：C1 C7 ｜ **归属**：C · 模型服务能力
- **项目详情**：A GPU cluster manager for high-performance AI model serving (vLLM, SGLang) and on-demand SSH-accessible GPU instances.
- **核心能力特点**：能力拆解：C1/C7 异构 GPU 集群模型服务编排｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包），构建后端 hatchling ｜ **版本要求**：>=3.11,<3.13（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、CUDA、CUDA/ROCm（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`authors`、`fastapi`、`sqlmodel`、`pydantic`、`pydantic-settings`、`setproctitle`、`inflection`、`openai`、`prometheus-client`、`colorama`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 gpustack-server、grafana、prometheus）；README 佐证：<a href="https://docs.gpustack.ai" target="_blank"> ｜ <a href="https://twitter.com/intent/follow?screen_name=gpustack_ai" target="_blank">；README 佐证：<a href="https://docs.gpustack.ai" target="_blank"> ｜ <a href="https://twitter.com/intent/follow?screen_name=gpustack_ai" target="_blank">（✅README + ✅实测（仓库 compose 文件））

### 31. client

- **仓库**：https://github.com/openai-php/client ｜ **许可**：MIT ｜ **星标**：⭐ 5.8k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：C7 ｜ **归属**：C · 模型服务能力
- **项目详情**：⚡️ OpenAI PHP is a supercharged community-maintained PHP API client that allows you to interact with OpenAI API.
- **核心能力特点**：能力拆解：C7 OpenAI 兼容 API 封装：PHP 生态的接口客户端：覆盖对话、响应、容器、向量库、文件与批处理等资源，流式与结构化输出齐备，可直接接入现有 PHP 服务。｜吸收路径：🅰
- **开发环境**：（仓库无语言元数据，以官方仓库声明为准） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：命令行工具（✅实测（GitHub topics））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 32. llm-d

- **仓库**：https://github.com/llm-d/llm-d ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 5.5k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：C2 C3 ｜ **归属**：C · 模型服务能力
- **项目详情**：State of the art inference performance with modern accelerators on Kubernetes
- **核心能力特点**：能力拆解：C3 PD 分离与分布式推理：集群上的分布式推理栈：按前缀缓存与负载感知路由，缓存分层卸载，预填充与解码分离并支持宽专家并行，面向多轮代理流量。 / C2 前缀缓存复用｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、GPU 加速、Kubernetes、服务端、CUDA/ROCm（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：CUDA/ROCm 加速环境（📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 ${BASE_IMAGE}、nvcr.io/nvidia/cuda:${CUDA_MAJOR}.${CUDA_MINOR}.${CUDA_PATCH}-devel-ubi9）；镜像含 CUDA 运行时；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：**40% reduction in TTFT and ITL** with predicted-latency scheduling vs heuristics on NVIDIA GPUs, Google (blog（https://llm-d.ai/blog/predicted-latency-based-scheduling-for-llms）) ｜ **50k tokens/sec** cluster throughput with Wide Expert-Parallelism on 16×16 NVIDIA B200, ~3.1k tok/s per GPU (blog（https://llm-d.ai/blog/llm-d-v0.5-sustaining-performance-at-scale）)；README 佐证：**40% reduction in TTFT and ITL** with predicted-latency scheduling vs heuristics on NVIDIA GPUs, Google (blog（https://llm-d.ai/blog/predicted-latency-based-scheduling-for-llms）) ｜ **50k tokens/sec** cluster throughput with Wide Expert-Parallelism on 16×16 NVIDIA B200, ~3.1k tok/s per GPU (blog（https://llm-d.ai/blog/llm-d-v0.5-sustaining-performance-at-scale）)（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 33. deepreasoning

- **仓库**：https://github.com/winfunc/deepreasoning ｜ **许可**：MIT ｜ **星标**：⭐ 5.3k
- **最近更新**：2025-10-07（438 天前，停更风险）
- **状态**：停更438天
- **能力点**：C6 C7 ｜ **归属**：C · 模型服务能力
- **项目详情**：A high-performance LLM inference API and Chat UI that integrates DeepSeek R1's CoT reasoning traces with Anthropic Claude models.
- **核心能力特点**：能力拆解：C7 OpenAI 兼容 API 封装：Rust 推理接口：把一条推理模型的思维链与另一家模型的生成串在同一流里，自带密钥管理与聊天界面，可自托管。 / C6 多供应商路由/预算/降级（⚠️ 2025-10 后停更）｜吸收路径：🅱
- **开发环境**：cargo（Rust 工具链） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux（✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：`axum`、`tower`、`tower-http`、`tokio`、`tokio-stream`、`futures`、`async-stream`、`serde`、`serde_json`、`reqwest`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 api、deepreasoning_network）；README 佐证：🔒 **Private & Secure** - End-to-end security with local API key management. Your data stays private ｜ 🔑 **Managed BYOK API** - Use your own API keys with our managed infrastructure for complete control；需配置 API Key/环境变量；README 佐证：🔒 **Private & Secure** - End-to-end security with local API key management. Your data stays private ｜ 🔑 **Managed BYOK API** - Use your own API keys with our managed infrastructure for complete control（✅README + ✅实测（仓库 compose 文件） + 📘文档）

### 34. DeepSeek-V2

- **仓库**：https://github.com/deepseek-ai/DeepSeek-V2 ｜ **许可**：MIT ｜ **星标**：⭐ 5.1k
- **最近更新**：2024-09-25（815 天前，停更风险）
- **状态**：停更815天
- **能力点**：C1 C2 ｜ **归属**：C · 模型服务能力
- **项目详情**：DeepSeek-V2: A Strong, Economical, and Efficient Mixture-of-Experts Language Model
- **核心能力特点**：能力拆解：C2 前缀缓存复用：模型级键值压缩代表：用低秩联合压缩的潜在注意力消除推理缓存瓶颈，配合稀疏专家结构降低推理成本。 / C1 高吞吐推理服务（⚠️ 2024-09 后停更）｜吸收路径：🅲
- **开发环境**：（仓库无语言元数据，以官方仓库声明为准） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 35. seldon-core

- **仓库**：https://github.com/SeldonIO/seldon-core ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 4.8k
- **最近更新**：2026-03-23（271 天前，停更风险）
- **状态**：停更271天
- **能力点**：C1 F2 ｜ **归属**：C · 模型服务能力
- **项目详情**：An MLOps framework to package, deploy, monitor and manage thousands of production machine learning models
- **核心能力特点**：能力拆解：C1 高吞吐推理服务：Kubernetes 模型服务框架：以标准化方式部署、管理并扩缩容模型与推理流水线，支持多模型共享推理服务器、超量部署与影子流量实验。 / F2 工作流自动化引擎｜吸收路径：🅰
- **开发环境**：go modules ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Kubernetes（✅实测（GitHub topics））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 36. exllamav2

- **仓库**：https://github.com/turboderp-org/exllamav2 ｜ **许可**：MIT ｜ **星标**：⭐ 4.7k
- **最近更新**：2026-03-04（290 天前，停更风险）
- **状态**：停更290天
- **能力点**：C1 C4 C10 ｜ **归属**：C · 模型服务能力
- **项目详情**：A fast inference library for running LLMs locally on modern consumer-class GPUs
- **核心能力特点**：能力拆解：C1 高吞吐推理服务：面向消费级显卡的本地推理库：加载低比特量化权重，配合分页注意力、动态批处理、提示缓存与投机解码提升单机生成速度。 / C4 模型量化 / C10 解码加速｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 37. Qwen3.8

- **仓库**：https://github.com/QwenLM/Qwen3.8 ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 4.5k
- **最近更新**：2026-08-17（124 天前）
- **状态**：改名→QwenLM/Qwen3.8（原 QwenLM/Qwen3.5）
- **能力点**：C1 C6 ｜ **归属**：C · 模型服务能力
- **项目详情**：Qwen3.8 is the large language model series developed by Qwen team, Alibaba Group.
- **核心能力特点**：能力拆解：C1/C6 Qwen3 代际新系列（2026-08 发布；Qwen3.5 已由本仓库取代，Qwen3-VL 同族随之演进）｜吸收路径：🅱🇨🇳
- **开发环境**：（仓库无语言元数据，以官方仓库声明为准） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：<a href="https://huggingface.co/Qwen">🤗 Hugging Face</a> | ｜ The official model weights are released on:；README 佐证：<a href="https://huggingface.co/Qwen">🤗 Hugging Face</a> | ｜ The official model weights are released on:（✅README）

### 38. mesh-llm

- **仓库**：https://github.com/Mesh-LLM/mesh-llm ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 4.4k
- **最近更新**：2026-12-13（6 天前，活跃）
- **状态**：活跃
- **能力点**：C3 C7 ｜ **归属**：C · 模型服务能力
- **项目详情**：Distributed AI/LLM for the people. Share compute privately or publicly to power your agents and chat.
- **核心能力特点**：能力拆解：C3 PD 分离与分布式推理：跨机共享算力的推理网格：把多台机器的显卡与内存汇成一个兼容接口，按模型大小决定本地跑、路由到对端或分片执行。 / C7 OpenAI 兼容 API 封装｜吸收路径：🅰
- **开发环境**：cargo（Rust 工具链） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：macOS、Linux、CUDA/ROCm、Windows（✅实测（CI 工作流） + ✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`ahash`、`anyhow`、`blake3`、`crossbeam-queue`、`clap`、`strsim`、`clap_complete`、`mesh-llm-analytics`、`mesh-llm-build-info`、`mesh-llm-release-footer`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：Mesh LLM pools GPUs and memory across machines and exposes the result as one ｜ On Windows, use PowerShell:；需源码构建；README 佐证：Mesh LLM pools GPUs and memory across machines and exposes the result as one ｜ On Windows, use PowerShell:（✅README + 📘文档）

### 39. python-genai

- **仓库**：https://github.com/googleapis/python-genai ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 4.1k
- **最近更新**：2026-12-11（8 天前，活跃）
- **状态**：活跃
- **能力点**：C7 ｜ **归属**：C · 模型服务能力
- **项目详情**：Google Gen AI Python SDK provides an interface for developers to integrate Google's generative models into their Python applications.
- **核心能力特点**：能力拆解：C7 OpenAI 兼容 API 封装：谷歌生成式模型官方 Python 客户端：统一开发者接口与云平台接口，覆盖流式、多轮状态、工具、结构化输出与多模态输入输出。｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.11–3.15（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`absl-py`、`autodoc_pydantic`、`furo`、`myst-parser`、`sphinx`、`sphinx-autodoc-typehints`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：Gemini platform（https://docs.cloud.google.com/gemini-enterprise-agent-platform） ｜ Gemini platform (formerly Vertex AI) clients are unaffected and still default to；需配置 API Key/环境变量；README 佐证：Gemini platform（https://docs.cloud.google.com/gemini-enterprise-agent-platform） ｜ Gemini platform (formerly Vertex AI) clients are unaffected and still default to（✅README + 📘文档）

### 40. openai-gemini

- **仓库**：https://github.com/PublicAffairs/openai-gemini ｜ **许可**：MIT ｜ **星标**：⭐ 3.7k
- **最近更新**：2026-03-17（277 天前，停更风险）
- **状态**：停更277天
- **能力点**：C6 C7 ｜ **归属**：C · 模型服务能力
- **项目详情**：✦ Gemini ➜ OpenAI API proxy. Serverless!
- **核心能力特点**：能力拆解：C7 OpenAI 兼容 API 封装：把某家免费额度模型包装成通用兼容接口的无服务代理：可一键部署到多家边缘平台或本地运行，让只认通用接口的工具直接可用。 / C6 多供应商路由/预算/降级｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux、服务端（✅实测（CI 矩阵） + ✅实测（GitHub topics））
- **运行环境 · 依赖项**：`@whatwg-node/server@0.9`、`nodemon`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：You will need a personal Google API key（https://aistudio.google.com/app/api-keys）. ｜ _Worker_ limits（https://developers.cloudflare.com/workers/platform/limits/#worker-limits）；需配置 API Key/环境变量；README 佐证：You will need a personal Google API key（https://aistudio.google.com/app/api-keys）. ｜ _Worker_ limits（https://developers.cloudflare.com/workers/platform/limits/#worker-limits）（✅README + 📘文档）

### 41. SpecForge

- **仓库**：https://github.com/sgl-project/SpecForge ｜ **许可**：MIT ｜ **星标**：⭐ 1.3k
- **最近更新**：2026-11-28（21 天前，活跃）
- **状态**：活跃
- **能力点**：C10 ｜ **归属**：C · 模型服务能力
- **项目详情**：Train speculative decoding models effortlessly and port them smoothly to SGLang serving.
- **核心能力特点**：能力拆解：C10 解码加速：零成本训练投机解码模型并移植到推理引擎｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.11（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、CUDA/ROCm（✅实测（CI 工作流） + ✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`echarts`、`vue-echarts`（✅实测（仓库 package.json dependencies））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 lmsysorg/sglang:dev）；README 佐证：🤗 Hugging Face Collection | Link（https://huggingface.co/collections/lmsys/specbundle） |；README 佐证：🤗 Hugging Face Collection | Link（https://huggingface.co/collections/lmsys/specbundle） |（✅README + ✅实测（仓库 Dockerfile））

### 42. Fast-dLLM

- **仓库**：https://github.com/NVlabs/Fast-dLLM ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 1.1k
- **最近更新**：2026-05-30（203 天前，停更风险）
- **状态**：停更203天
- **能力点**：C10 ｜ **归属**：C · 模型服务能力
- **项目详情**：Official implementation of "Fast-dLLM: Training-free Acceleration of Diffusion LLM by Enabling KV Cache and Parallel Decoding"
- **核心能力特点**：能力拆解：C10 解码加速：免训练的长上下文与投机解码加速｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux（✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：CUDA/ROCm 加速环境（📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 grafana、prometheus、sglang）；镜像含 CUDA 运行时；README 佐证：pip install -r requirements.txt ｜ pip install -e .；README 佐证：pip install -r requirements.txt ｜ pip install -e .（✅README + ✅实测（Dockerfile） + ✅实测（仓库 compose 文件））

### 43. ringattention

- **仓库**：https://github.com/haoliuhl/ringattention ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 778
- **最近更新**：2025-10-13（432 天前，停更风险）
- **状态**：停更432天
- **能力点**：C3 ｜ **归属**：C · 模型服务能力
- **项目详情**：Large Context Attention
- **核心能力特点**：能力拆解：C3 PD 分离与分布式推理：分布式长序列注意力：按设备环形传递查询与键值块，把注意力与前馈计算同通信重叠，支持近无限上下文训练与推理缓存复用。（⚠️ 2025-10 后停更）｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 44. sarathi-serve

- **仓库**：https://github.com/microsoft/sarathi-serve ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 542
- **最近更新**：2026-11-17（32 天前）
- **状态**：活跃
- **能力点**：C1 ｜ **归属**：C · 模型服务能力
- **项目详情**：A low-latency & high-throughput serving engine for LLMs
- **核心能力特点**：能力拆解：C1 高吞吐推理服务：分块预填充调度引擎：把长输入的预填充切块并与解码步骤混排，在维持高吞吐的同时压低尾延迟，附论文与逐图复现实验。｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 45. H2O

- **仓库**：https://github.com/FMInference/H2O ｜ **许可**：未检出 ｜ **星标**：⭐ 542
- **最近更新**：2024-08-01（870 天前，停更风险）
- **状态**：停更870天
- **能力点**：C2 C10 ｜ **归属**：C · 模型服务能力
- **项目详情**：[NeurIPS'23] H2O: Heavy-Hitter Oracle for Efficient Generative Inference of Large Language Models.
- **核心能力特点**：能力拆解：C2 前缀缓存复用：重击者驱逐策略：按累计注意力分数识别关键 token，动态保留重击者与最近 token，把缓存淘汰建模为动态子模问题并给出理论保证。 / C10 解码加速（⚠️ 2024-08 后停更）｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 46. KVQuant

- **仓库**：https://github.com/SqueezeAILab/KVQuant ｜ **许可**：未检出 ｜ **星标**：⭐ 439
- **最近更新**：2024-08-13（858 天前，停更风险）
- **状态**：停更858天
- **能力点**：C2 ｜ **归属**：C · 模型服务能力
- **项目详情**：[NeurIPS 2024] KVQuant: Towards 10 Million Context Length LLM Inference with KV Cache Quantization
- **核心能力特点**：能力拆解：C2 前缀缓存复用：KV 量化把上下文推到千万 token（长上下文省算力）｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python >=3.9（✅实测（仓库 pyproject.toml requires-python））
- **运行环境 · 系统平台**：Linux（✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：CUDA/ROCm 加速环境（📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 $BASE_DOCKER_IMAGE、google/cloud-sdk:slim）；镜像含 CUDA 运行时；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：KVQuant enables serving the **LLaMA-7B model with 1M context length on a single A100-80GB GPU**, or even the **LLaMA-7B model with 10M context length on an 8-GPU system** 🔥；README 佐证：KVQuant enables serving the **LLaMA-7B model with 1M context length on a single A100-80GB GPU**, or even the **LLaMA-7B model with 10M context length on an 8-GPU system** 🔥（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 47. SnapKV

- **仓库**：https://github.com/FasterDecoding/SnapKV ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 341
- **最近更新**：2025-07-10（527 天前，停更风险）
- **状态**：停更527天
- **能力点**：C2 C10 ｜ **归属**：C · 模型服务能力
- **项目详情**：C2 前缀缓存复用：提示词阶段压缩方案：用观测窗口内的注意力模式挑选重要 token，在生成前一次性压缩长提示的键值缓存，支持主流开源模型族。 / C10 解码加速（⚠️ 2025-07 后停更）
- **核心能力特点**：能力拆解：C2 前缀缓存复用：提示词阶段压缩方案：用观测窗口内的注意力模式挑选重要 token，在生成前一次性压缩长提示的键值缓存，支持主流开源模型族。 / C10 解码加速（⚠️ 2025-07 后停更）｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 48. ShadowKV

- **仓库**：https://github.com/ByteDance-Seed/ShadowKV ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 318
- **最近更新**：2025-05-01（597 天前，停更风险）
- **状态**：停更597天
- **能力点**：C2 ｜ **归属**：C · 模型服务能力
- **项目详情**：[ICML 2025 Spotlight] ShadowKV: KV Cache in Shadows for High-Throughput Long-Context LLM Inference
- **核心能力特点**：能力拆解：C2 前缀缓存复用：把 KV Cache 放进「影子」存储的高吞吐方案｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python ≥3.9（参考下限）；依赖约束 python=3.10（✅README（依赖版本约束））
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：`accelerate`、`datasets`、`gcsfs`、`matplotlib`、`numpy`、`pandas`、`safetensors`、`scikit_learn`、`scipy`、`sympy`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：To reproduce the results in the paper, you need to set up the environment as follows with a single A100 GPU: ｜ conda create -n ShadowKV python=3.10 -y；README 佐证：To reproduce the results in the paper, you need to set up the environment as follows with a single A100 GPU: ｜ conda create -n ShadowKV python=3.10 -y（✅README）

### 49. CacheGen

- **仓库**：https://github.com/UChi-JCL/CacheGen ｜ **许可**：未检出 ｜ **星标**：⭐ 177
- **最近更新**：2024-10-09（801 天前，停更风险）
- **状态**：停更801天
- **能力点**：C1 C2 ｜ **归属**：C · 模型服务能力
- **项目详情**：C2 前缀缓存复用：键值缓存流式传输压缩：把长上下文编码为紧凑表示按需加载，降低远程上下文获取延迟，代码已并入缓存复用项目。 / C1 高吞吐推理服务（⚠️ 2024-10 后停更）
- **核心能力特点**：能力拆解：C2 前缀缓存复用：键值缓存流式传输压缩：把长上下文编码为紧凑表示按需加载，降低远程上下文获取延迟，代码已并入缓存复用项目。 / C1 高吞吐推理服务（⚠️ 2024-10 后停更）｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 50. RetrievalAttention

- **仓库**：https://github.com/microsoft/RetrievalAttention ｜ **许可**：MIT ｜ **星标**：⭐ 158
- **最近更新**：2026-09-14（96 天前）
- **状态**：活跃
- **能力点**：C2 ｜ **归属**：C · 模型服务能力
- **项目详情**：[VLDB 26, NeurIPS 25] Scalable long-context LLM decoding that leverages sparsity—by treating the KV cache as a vector storage system.
- **核心能力特点**：能力拆解：C2 前缀缓存复用：可扩展的长上下文 LLM 解码（检索式注意力）｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python ≥3.9（参考下限）；依赖约束 python=3.10、pip==25.0、flash-attn==2.7.3（✅README（依赖版本约束））
- **运行环境 · 系统平台**：Linux、容器化、CUDA/ROCm（📘文档）
- **运行环境 · 依赖项**：`tqdm`、`ninja`、`argparse`、`termcolor`、`packaging`、`torch`、`vllm`、`transformers`、`pybind11`、`datasets`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：Highly-optimized CUDA kernels to support fast GPU–CPU data movement and sustain high throughput. ｜ The required dependency packages rely on CUDA 12.4, you can use the docker image nvidia/cuda:12.4.1-cudnn-devel-ubuntu22.04 if your system does not have CUDA 12.4 installed.；README 佐证：Highly-optimized CUDA kernels to support fast GPU–CPU data movement and sustain high throughput. ｜ The required dependency packages rely on CUDA 12.4, you can use the docker image nvidia/cuda:12.4.1-cudnn-devel-ubuntu22.04 if your system does not have CUDA 12.4 installed.（✅README）

### 51. Hy4 / Hy4 flash (腾讯混元)

- **仓库**：https://github.com/Tencent-Hunyuan/Hy4-flash ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 98
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：C1 C7 C9 ｜ **归属**：C · 模型服务能力
- **项目详情**：C1/C7/C9 11-20 全量开源的 770B MoE（49B 激活/1M 上下文，首含视觉理解与 Computer Use）；Hy4 flash 224B（激活 12B，11-18 开源，登顶 OpenRouter 日榜）。许可为自定义 Tencent Hy License
- **核心能力特点**：能力拆解：C1/C7/C9 11-20 全量开源的 770B MoE（49B 激活/1M 上下文，首含视觉理解与 Computer Use）；Hy4 flash 224B（激活 12B，11-18 开源，登顶 OpenRouter 日榜）。许可为自定义 Tencent Hy License｜吸收路径：🅱
- **开发环境**：推理框架侧（vLLM / SGLang / transformers）+ 权重文件（不在本仓库） ｜ **版本要求**：未检出（权重与模型发布类：仓库主体是权重/模型发布；运行前提在推理框架与权重版本（vLLM/transformers + 权重文件），不在仓库内声明版本下限；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：权重与模型发布类）
- **运行环境 · 系统平台**：容器化（📘文档）
- **运行环境 · 依赖项**：`torch`、`torchvision`、`torchaudio`、`tokenizers`、`accelerate`、`peft`、`deepspeed`、`sentencepiece`、`protobuf`、`ninja`、`flash-attn`、`tensorboard`（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：<a href="https://huggingface.co/AngelSlim/Hy4-flash-GGUF"><b>GGUF</b></a> ｜ Hy4 flash | Instruct model | Model（https://huggingface.co/tencent/Hy4-flash） | Model（https://modelscope.cn/models/Tencent-Hunyuan/Hy4-flash） | Model（https://ai.gitcode.com/tencent_hunyuan/Hy4-flash） |；README 佐证：<a href="https://huggingface.co/AngelSlim/Hy4-flash-GGUF"><b>GGUF</b></a> ｜ Hy4 flash | Instruct model | Model（https://huggingface.co/tencent/Hy4-flash） | Model（https://modelscope.cn/models/Tencent-Hunyuan/Hy4-flash） | Model（https://ai.gitcode.com/tencent_hunyuan/Hy4-flash） |（✅README）

<a id="grp-quant"></a>
## 量化、端侧推理与多供应商路由（62 项）

> 把模型「变小」与「变便宜」的一类：模型量化、端侧推理，以及多供应商路由、预算与故障降级。对应《能力索引》**能力编号 C4 模型量化、C5 端侧推理、C6 多供应商路由/预算/降级**。**选型要点**：应用永远只对接网关一个端点，换模型与降级都在网关层发生（LiteLLM / Higress）；量化先看 AWQ / GPTQ 的通用权重，边缘设备看 MNN / llama.cpp 的整包方案。

### 1. ollama

- **仓库**：https://github.com/ollama/ollama ｜ **许可**：MIT ｜ **星标**：⭐ 188.1k（较 11-20 +505）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：专项来源 RAG
- **能力点**：C5 C7 ｜ **归属**：C · 模型服务能力
- **项目详情**：一键本地模型运行（GGUF、Modelfile、库/HTTP API、嵌入与工具调用）
- **核心能力特点**：知识库对接本地模型的事实标准接口；内网可离线导入权重；能力拆解：C5/C7 本地入口/云混合｜吸收路径：🅱
- **开发环境**：go modules ｜ **版本要求**：Go ≥1.26.10（✅实测（仓库 go.mod））
- **运行环境 · 系统平台**：macOS、Linux、Windows、CUDA/ROCm、Android、iOS（✅实测（CI 工作流） + ✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`github.com/TheTitanrain/w32`、`github.com/containerd/console`、`github.com/gin-gonic/gin`、`github.com/google/go-cmp`、`github.com/google/uuid`、`github.com/ledongthuc/pdf`、`github.com/mattn/go-sqlite3`、`github.com/olekukonko/tablewriter`、`github.com/spf13/cobra`、`github.com/stretchr/testify`、`github.com/TheTitanrain/w32`、`github.com/containerd/console`（✅实测（go.mod require） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 scratch）；镜像含 CUDA 运行时；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：Manual install instructions（https://docs.ollama.com/linux#manual-install） ｜ pip install ollama；Go module v0.40.18（go install）；README 佐证：Manual install instructions（https://docs.ollama.com/linux#manual-install） ｜ pip install ollama（✅README + ✅实测（Dockerfile） + ✅实测（Go proxy） + ✅实测（仓库 Dockerfile） + 📘文档）

### 2. CC Switch

- **仓库**：https://github.com/farion1231/cc-switch ｜ **许可**：MIT ｜ **星标**：⭐ 160.8k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：C6 ｜ **归属**：C · 模型服务能力
- **项目详情**：A cross-platform desktop All-in-One assistant for Claude Code, Codex, OpenCode,DeepSeek Harness and more. Only official website: ccswitch.io
- **核心能力特点**：能力拆解：C6 多供应商路由/预算/降级：跨平台桌面管理器：一键切换 Claude Code、Codex、Gemini CLI、OpenCode 等工具的 API 供应商配置，集中管理 MCP、Skills 与提示词，免去手改 JSON/TOML/YAML｜吸收路径：🅱
- **开发环境**：cargo（Rust 工具链） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：macOS、Linux、Windows、桌面端、Tauri 桌面（✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：The platform also supports enterprise-grade concurrency, a dedicated admin console, formal contracts and invoices, and offers a two-way referral top-up bonus of up to $150.</td> ｜ **Cross-Platform** — Native desktop app for Windows, macOS, and Linux, built with Tauri 2；README 佐证：The platform also supports enterprise-grade concurrency, a dedicated admin console, formal contracts and invoices, and offers a two-way referral top-up bonus of up to $150.</td> ｜ **Cross-Platform** — Native desktop app for Windows, macOS, and Linux, built with Tauri 2（✅README）

### 3. OmniRoute

- **仓库**：https://github.com/cheaper-inference/OmniRoute ｜ **许可**：MIT ｜ **星标**：⭐ 93.7k
- **最近更新**：2026-12-13（6 天前，活跃）
- **状态**：活跃
- **能力点**：C6 ｜ **归属**：C · 模型服务能力
- **项目详情**：~11.8B free tokens a month. 423 providers, 66 with free access. 284 free models. One OpenAI-compatible endpoint. Smart routing, quota-aware fallback, caching, token compression, encrypted keys. Free and open source (MIT). Works with Claude Code, Codex, Cursor, Cline and Copilot.
- **核心能力特点**：能力拆解：C6 多供应商路由/预算/降级：开源 AI 网关：把 477 家提供商（75 家提供免费层）、自有付费 Key 与自定义 OpenAI 兼容端点统一到一个 /v1 接口，按请求智能路由、额度感知降级，跟踪各家配额，带缓存、token 压缩与密钥加密，适配 Claude Code、Codex、Cursor 等｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Windows、命令行工具、CUDA/ROCm（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（GitHub topics））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 4. Free Claude Code

- **仓库**：https://github.com/Alishahryar1/free-claude-code ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 79.0k
- **最近更新**：2026-12-13（6 天前，活跃）
- **状态**：活跃
- **能力点**：C6 ｜ **归属**：C · 模型服务能力
- **项目详情**：Use Claude Code, Codex, Antigravity, VSCode, Pi, and OpenCode (and 6 other harnesses) for free (1.3B+ free tokens) from your terminal, app, IDE, or phone, and now from the browser with native browser sessions (multi-harness + multi-model) like OpenClaw (voice supported + ToS friendly)
- **核心能力特点**：能力拆解：C6 多供应商路由/预算/降级：本地代理 FCC：把 Claude Code、Codex、Cline 等 12 种编码 harness 路由到 61 家提供商（免费层/付费/订阅/本地）的模型，兼容 Anthropic Messages、Chat Completions、Responses、Gemini 四种协议，带重试、限流、并发控制与多级降级｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包），构建后端 hatchling ｜ **版本要求**：==3.14.10（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：macOS、Linux、Windows、CUDA/ROCm（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`dynamic`、`license-files`、`packaging`、`anyio`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：Automatic multi-API key fallback. ｜ macOS/Linux:；需配置 API Key/环境变量；README 佐证：Automatic multi-API key fallback. ｜ Windows PowerShell:（✅README + 📘文档）

### 5. GPT4All

- **仓库**：https://github.com/nomic-ai/gpt4all ｜ **许可**：MIT ｜ **星标**：⭐ 77.3k（较 11-20 -2）
- **最近更新**：2025-05-27（571 天前，停更风险）
- **状态**：停更571天 ｜ ❌ 维持 ｜ 专项来源 RAG
- **能力点**：C5 F1 ｜ **归属**：C · 模型服务能力
- **项目详情**：桌面本地模型（本地嵌入 + 引用），离线模型目录
- **核心能力特点**：个人本地文件问答入门；提交频率已明显下降；能力拆解：C5/F1 ❌｜吸收路径：—
- **历史体检结论**：桌面本地模型客户端基本被 Ollama / LM Studio 取代
- **开发环境**：pip / uv / conda（PyPI 包 `gpt4all`） ｜ **版本要求**：>=3.8（✅实测（PyPI requires_python））
- **运行环境 · 系统平台**：Linux、Windows、macOS、CUDA/ROCm（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`typing-extensions`、CUDA/ROCm 加速环境（✅实测（PyPI requires_dist） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：No API calls or GPUs required - you can just download the application and <a href="https://docs.gpt4all.io/gpt4all_desktop/quickstart.html#quickstart">get started</a>. ｜ &mdash; <a href="https://gpt4all.io/installers/gpt4all-installer-linux.run">；PyPI 官方包 gpt4all 2.8.2（pip/uv 安装）；README 佐证：No API calls or GPUs required - you can just download the application and <a href="https://docs.gpt4all.io/gpt4all_desktop/quickstart.html#quickstart">get started</a>. ｜ &mdash; <a href="https://gpt4all.io/installers/gpt4all-installer-linux.run">（✅README + ✅实测（PyPI））

### 6. FreeLLMAPI

- **仓库**：https://github.com/tashfeenahmed/freellmapi ｜ **许可**：MIT ｜ **星标**：⭐ 65.0k
- **最近更新**：2026-12-11（8 天前，活跃）
- **状态**：活跃
- **能力点**：C6 ｜ **归属**：C · 模型服务能力
- **项目详情**：10.1 billion tokens per month. 87 free LLM providers. 1,313 free model endpoints. All behind one /v1 endpoint, plus any custom OpenAI-compatible endpoint. Smart routing, automatic failover, encrypted keys. Personal experimentation only.
- **核心能力特点**：能力拆解：C6 多供应商路由/预算/降级：聚合 87 家提供商免费层的本地网关：1,313 个免费模型端点接到一个 OpenAI 兼容 /v1，密钥加密存储，路由器按限额自动故障转移并统计每个 Key 的用量，模型目录由签名 feed 自动更新，另可挂自定义兼容端点｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.11（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Windows、CUDA/ROCm、macOS、容器化（✅实测（CI 工作流） + ✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：SQLite（📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 ${NODE_IMAGE}、deps）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：**Per-key rate tracking** — RPM/RPD/TPM/TPD counters per (platform, model, key) that learn providers' reported ceilings, so routing always stays under every cap. ｜ **Encrypted keys, one token out** — provider keys are AES-256-GCM encrypted in SQLite and decrypted in-memory per request; your apps only ever see a single unified freellmapi-… bearer token.；需配置 API Key/环境变量；README 佐证：**Per-key rate tracking** — RPM/RPD/TPM/TPD counters per (platform, model, key) that learn providers' reported ceilings, so routing always stays under every cap. ｜ **Encrypted keys, one token out** — provider keys are AES-256-GCM encrypted in SQLite and decrypted in-memory per request; your apps only ever see a single unified freellmapi-… bearer token.（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile） + 📘文档）

### 7. litellm

- **仓库**：https://github.com/BerriAI/litellm ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 63.9k（较 11-20 +360）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：C6 ｜ **归属**：C · 模型服务能力
- **项目详情**：The fastest, litest AI Gateway. Rust core with Python SDK. Call 100+ LLM APIs in OpenAI (or native) format with cost tracking, guardrails, load balancing, and logging [Bedrock, Azure, OpenAI, Anthropic, OpenAI, VertexAI, vLLM, Nvidia NIM]
- **核心能力特点**：能力拆解：C6 网关｜吸收路径：🅱/🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.10–3.15（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Windows、CUDA/ROCm、容器化（✅实测（CI 工作流） + ✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`aiohttp`、`anyio`、`async-timeout`、`boto3`、`certifi`、`click`、`fastuuid`、`filelock`、CUDA/ROCm 加速环境（✅实测（PyPI requires_dist） + 📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 db、liteadmin、liteadmin_state、litellm、postgres_data）；README 佐证：python -m pip install dist/core/litellm_core-*.whl ｜ os.environ["OPENAI_API_KEY"] = "your-openai-key"；PyPI 官方包 litellm 1.111.0（pip/uv 安装）；README 佐证：python -m pip install dist/core/litellm_core-*.whl ｜ os.environ["OPENAI_API_KEY"] = "your-openai-key"（✅README + ✅实测（PyPI） + ✅实测（仓库 compose 文件））

### 8. Strata

- **仓库**：https://github.com/Niko1221/Strata ｜ **许可**：MIT ｜ **星标**：⭐ 61.7k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：C5 C7 ｜ **归属**：C · 模型服务能力
- **项目详情**：Big AI models on any consumer hardware: one-click install for Windows / Linux / Mac. Strata inference engine supports all Intel, AMD, Nvidia and Apple hardware.
- **核心能力特点**：能力拆解：C5 端侧推理：一键安装的本地推理客户端：按显卡容量分档打包模型，覆盖多家芯片与系统，桌面与编码工具共用同一套推理引擎。 / C7 OpenAI 兼容 API 封装｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.11–3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：macOS、Linux、Windows、CUDA/ROCm（✅实测（CI 工作流） + ✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：CUDA/ROCm 加速环境（📘文档）
- **运行环境 · 部署要求**：README 佐证：Every pack starts on a 6 GiB graphics card or a Mac with 16 GiB, and runs faster with more memory. ｜ Strata packs on Hugging Face（https://huggingface.co/strata-engine/Qwen4-35B-A3B-Strata）；README 佐证：Every pack starts on a 6 GiB graphics card or a Mac with 16 GiB, and runs faster with more memory. ｜ Strata packs on Hugging Face（https://huggingface.co/strata-engine/Qwen4-35B-A3B-Strata）（✅README）

### 9. CLIProxyAPI

- **仓库**：https://github.com/router-for-me/CLIProxyAPI ｜ **许可**：MIT ｜ **星标**：⭐ 60.9k
- **最近更新**：2026-12-17（2 天前，活跃）
- **状态**：活跃
- **能力点**：C6 C7 ｜ **归属**：C · 模型服务能力
- **项目详情**：Wrap Antigravity, ChatGPT Codex, Claude Code, Grok Build, Muse Code, Devin as an OpenAI/Gemini/Claude/Codex compatible API service, allowing you to enjoy the free Gemini Series, GPT Series, Grok Series, Claude model through API
- **核心能力特点**：能力拆解：C6 多供应商路由/预算/降级：多供应商代理服务：把多家命令行编码工具的账号统一转成兼容接口，供各类兼容客户端或开发包在本机以多账号方式调用模型。 / C7 OpenAI 兼容 API 封装｜吸收路径：🅰
- **开发环境**：go modules ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：服务端（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 10. colibri

- **仓库**：https://github.com/JustVugg/colibri ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 56.1k
- **最近更新**：2026-12-11（8 天前，活跃）
- **状态**：活跃
- **能力点**：C1 C5 ｜ **归属**：C · 模型服务能力
- **项目详情**：A hierarchical inference engine for frontier MoE models: hot experts on the GPU (CUDA, Vulkan), warm ones in RAM, cold ones streamed from NVMe. Written in C, runs on the hardware you already own.
- **核心能力特点**：能力拆解：C5 端侧推理：分层专家推理引擎：把热专家放显存、温专家放内存、冷专家从固态盘按需流式读取，用纯 C 单文件实现跑数百亿参数混合专家模型。 / C1 高吞吐推理服务｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.12–3.13（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：macOS、Linux、Windows、CUDA/ROCm（✅实测（CI 工作流） + ✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：CUDA/ROCm 加速环境（📘文档）
- **运行环境 · 部署要求**：README 佐证：asks for them. Pure C, one file per model family, no GPU required. ｜ read as they are (GGUF（docs/gguf.md）), on the CPU, on any GPU through Vulkan；README 佐证：asks for them. Pure C, one file per model family, no GPU required. ｜ read as they are (GGUF（docs/gguf.md）), on the CPU, on any GPU through Vulkan（✅README）

### 11. new-api

- **仓库**：https://github.com/QuantumNous/new-api ｜ **许可**：AGPL-3.0 ｜ **星标**：⭐ 52.6k（较 11-20 +423）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：改名→QuantumNous/new-api（原 Calcium-Ion/new-api）
- **能力点**：C6 ｜ **归属**：C · 模型服务能力
- **项目详情**：Open-source AI gateway. Self-hosted LLM gateway with OpenAI-, Claude- and Gemini-compatible APIs, model routing, access control, usage tracking and cost accounting.
- **核心能力特点**：能力拆解：C6 国内网关｜吸收路径：🅱🇨🇳
- **开发环境**：go modules ｜ **版本要求**：Go ≥1.26.10（✅实测（仓库 go.mod））
- **运行环境 · 系统平台**：macOS、Linux、Windows、可自托管、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`github.com/Calcium-Ion/go-epay`、`github.com/abema/go-mp4`、`github.com/andybalholm/brotli`、`github.com/anknown/ahocorasick`、`github.com/aws/aws-sdk-go-v2`、`github.com/aws/aws-sdk-go-v2/credentials`、`github.com/aws/aws-sdk-go-v2/service/bedrockruntime`、`github.com/aws/smithy-go`、`github.com/bytedance/gopkg`、`github.com/casbin/casbin/v2`、Redis、PostgreSQL（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 dev-network、dev_data、dev_pg_data、new-api、new-api-network）；README 佐证：- Users must lawfully obtain upstream API keys, accounts, model services, and interface permissions, and must comply with upstream terms of service and applicable laws and regulations. ｜ Access control | Manage users, groups, fine-grained permissions, and API key restrictions; use OAuth/OIDC, passkeys, two-factor authentication, and login session management |；需配置 API Key/环境变量；README 佐证：- Users must lawfully obtain upstream API keys, accounts, model services, and interface permissions, and must comply with upstream terms of service and applicable laws and regulations. ｜ Access control | Manage users, groups, fine-grained permissions, and API key restrictions; use OAuth/OIDC, passkeys, two-factor authentication, and login session management |（✅README + ✅实测（仓库 compose 文件） + 📘文档）

### 12. airllm

- **仓库**：https://github.com/lyogavin/airllm ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 44.2k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：C5 ｜ **归属**：C · 模型服务能力
- **项目详情**：AirLLM 2.8T LLM inference with single 4GB GPU
- **核心能力特点**：能力拆解：C5 端侧推理：超低显存推理库：分层流式加载权重，70B模型单卡4GB可跑、不量化不蒸馏，支持MoE专家按需流式与FP8权重，另提供冻结权重+适配器的低显存训练｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.11（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、macOS（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：CUDA/ROCm 加速环境（📘文档）
- **运行环境 · 部署要求**：README 佐证：**MacOS**（#macos） | ｜ Run on MacOS（#macos）；README 佐证：**MacOS**（#macos） | ｜ Run on MacOS（#macos）（✅README）

### 13. bitnet.cpp

- **仓库**：https://github.com/microsoft/BitNet ｜ **许可**：MIT ｜ **星标**：⭐ 42.8k
- **最近更新**：2026-07-27（145 天前）
- **状态**：活跃
- **能力点**：C4 C5 ｜ **归属**：C · 模型服务能力
- **项目详情**：Official inference framework for 1-bit LLMs
- **核心能力特点**：能力拆解：C4 模型量化：1-bit大模型官方推理框架bitnet.cpp：1.58-bit三元权重CPU/GPU无损推理，x86/ARM内核优化、能耗最高降82%，附b1.58文本模型与1-bit embedding权重 / C5 端侧推理｜吸收路径：🅰
- **开发环境**：CMake + C++ 编译器 ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：`fire`、`sentencepiece`、`torch`、`xformers`、`tiktoken`、`blobfile`、`flask`、`einops`、`transformers`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：05/20/2025: 📣 Released BitNet Official GPU inference kernel（https://github.com/microsoft/BitNet/blob/main/gpu/README.md） — extending 1-bit inference beyond CPUs. ｜ 04/14/2025: 📣 Released BitNet Official 2B Parameter Model（https://huggingface.co/microsoft/BitNet-b1.58-2B-4T） on Hugging Face — the first official BitNet b1.58 model trained with 4T tokens.；README 佐证：05/20/2025: 📣 Released BitNet Official GPU inference kernel（https://github.com/microsoft/BitNet/blob/main/gpu/README.md） — extending 1-bit inference beyond CPUs. ｜ 04/14/2025: 📣 Released BitNet Official 2B Parameter Model（https://huggingface.co/microsoft/BitNet-b1.58-2B-4T） on Hugging Face — the first official BitNet b1.58 model trained with 4T tokens.（✅README）

### 14. llmfit

- **仓库**：https://github.com/AlexsJones/llmfit ｜ **许可**：MIT ｜ **星标**：⭐ 39.9k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：C5 ｜ **归属**：C · 模型服务能力
- **项目详情**：Hundreds of models & providers. One command to find what runs on your hardware.
- **核心能力特点**：能力拆解：C5 端侧推理：本地模型选型命令行工具：检测CPU/RAM/GPU/统一内存，按GGUF、AWQ、GPTQ、EXL2等量化格式估算显存与token速度，TUI交互+REST API，可对接Ollama、llama.cpp、MLX等运行时｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Windows、macOS、容器化、Kubernetes、CUDA/ROCm（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：CUDA/ROCm 加速环境（📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 debian:bookworm-slim、node:20-slim）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：**Hardware Auto-Detection**: Detects CPU cores, system RAM, available discrete/integrated GPUs, VRAM, and unified memory architecture (NVIDIA CUDA, Apple Silicon, AMD ROCm, Intel OneAPI). ｜ **Model Compatibility Engine**: Analyzes model parameter counts, context lengths, and quantization formats (GGUF, AWQ, GPTQ, EXL2) to project memory footprints and tokens-per-second performance.；README 佐证：**Hardware Auto-Detection**: Detects CPU cores, system RAM, available discrete/integrated GPUs, VRAM, and unified memory architecture (NVIDIA CUDA, Apple Silicon, AMD ROCm, Intel OneAPI). ｜ **Model Compatibility Engine**: Analyzes model parameter counts, context lengths, and quantization formats (GGUF, AWQ, GPTQ, EXL2) to project memory footprints and tokens-per-second performance.（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 15. claude-code-router

- **仓库**：https://github.com/musistudio/claude-code-router ｜ **许可**：MIT ｜ **星标**：⭐ 38.4k（较 11-20 +126）
- **最近更新**：2026-11-21（28 天前，活跃）
- **状态**：活跃
- **能力点**：C6 J4 ｜ **归属**：C · 模型服务能力
- **项目详情**：One local control plane for every AI agent: route across models, fuse new capabilities, orchestrate tools, and stay fully in control.
- **核心能力特点**：能力拆解：C6/J4 CC 换模型路由；模型竞技与智能路由（按任务智能选模型）｜吸收路径：🅳
- **开发环境**：Node.js + npm/pnpm（npm 包 claude-code-router-monorepo） ｜ **版本要求**：Node.js >=22（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：Linux、Windows、macOS、浏览器/Web（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`@the-next-ai/ai-gateway@^1.0.21`、`@the-next-ai/bot-gateway-sdk@^0.1.0`、`better-sqlite3@^12.11.1`、`electron-updater@^6.8.9`、`node-forge@^1.4.0`、`openai@^6.27.0`、`pm2@^7.0.3`、`undici@^7.29.0`、`@dnd-kit/core`、`@dnd-kit/sortable`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 ccr、ccr-data）；README 佐证：<summary><strong>Download Claude Code Router for macOS, Windows, or Linux, then launch the app.</strong></summary> ｜ <strong>Windows</strong>；需配置 API Key/环境变量；README 佐证：<summary><strong>Download Claude Code Router for macOS, Windows, or Linux, then launch the app.</strong></summary> ｜ <strong>Windows</strong>（✅README + ✅实测（仓库 compose 文件） + 📘文档）

### 16. one-api

- **仓库**：https://github.com/songquanpeng/one-api ｜ **许可**：MIT ｜ **星标**：⭐ 37.5k（较 11-20 +38）
- **最近更新**：2026-01-09（344 天前，停更风险）
- **状态**：停更344天 ｜ ⚠️ 维持
- **能力点**：C6 ｜ **归属**：C · 模型服务能力
- **项目详情**：LLM API 管理 & 分发系统，支持 OpenAI、Azure、Anthropic Claude、Google Gemini、DeepSeek、字节豆包、ChatGLM、文心一言、讯飞星火、通义千问、360 智脑、腾讯混元等主流模型，统一 API 适配，可用于 key 管理与二次分发。单可执行文件，提供 Docker 镜像，一键部署，开箱即用。LLM API management & key redistribution system, unifying multiple providers under a single API. Single binary, Docker-ready, with an English UI.
- **核心能力特点**：能力拆解：C6 ⚠️｜吸收路径：—
- **历史体检结论**：多模型网关的老牌实现，新项目看 new-api / litellm
- **开发环境**：go modules ｜ **版本要求**：Go ≥1.20（✅实测（仓库 go.mod））
- **运行环境 · 系统平台**：macOS、Linux、Windows、容器化（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`cloud.google.com/go/iam`、`github.com/aws/aws-sdk-go-v2`、`github.com/aws/aws-sdk-go-v2/credentials`、`github.com/aws/aws-sdk-go-v2/service/bedrockruntime`、`github.com/gin-contrib/cors`、`github.com/gin-contrib/gzip`、`github.com/gin-contrib/sessions`、`github.com/gin-contrib/static`、`github.com/gin-gonic/gin`、`github.com/go-playground/validator/v10`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 db、one-api、redis）；README 佐证：docker run --name one-api -d --restart always -p 3000:3000 -e TZ=Asia/Shanghai -v /home/ubuntu/data/one-api:/data justsong/one-api ｜ docker run --name one-api -d --restart always -p 3000:3000 -e SQL_DSN="root:123456@tcp(localhost:3306)/oneapi" -e TZ=Asia/Shanghai -v /home/ubuntu/data/one-api:/data justsong/one-api；需配置 API Key/环境变量；README 佐证：docker run --name one-api -d --restart always -p 3000:3000 -e TZ=Asia/Shanghai -v /home/ubuntu/data/one-api:/data justsong/one-api ｜ docker run --name one-api -d --restart always -p 3000:3000 -e SQL_DSN="root:123456@tcp(localhost:3306)/oneapi" -e TZ=Asia/Shanghai -v /home/ubuntu/data/one-api:/data justsong/one-api（✅README + ✅实测（仓库 compose 文件） + 📘文档）

### 17. Tabby

- **仓库**：https://github.com/TabbyML/tabby ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 33.9k（较 11-20 +4）
- **最近更新**：2026-06-30（172 天前）
- **状态**：活跃
- **能力点**：C5 ｜ **归属**：C · 模型服务能力
- **项目详情**：Self-hosted AI coding assistant
- **核心能力特点**：能力拆解：C5 自托管补全服务｜吸收路径：🅱
- **开发环境**：cargo（Rust 工具链） ｜ **版本要求**：Node.js 18（✅实测（GitHub Actions 工作流版本矩阵））
- **运行环境 · 系统平台**：Linux、CUDA/ROCm、macOS、容器化（✅实测（CI 工作流） + ✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`cached`、`lazy_static`、`serde`、`serde_json`、`serdeconv`、`tokio`、`tokio-retry`、`tokio-util`、`tracing`、`tokio-cron-scheduler`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 ${BASE_CUDA_DEV_CONTAINER}、${BASE_ROCM_DEV_CONTAINER}）；镜像含 CUDA 运行时；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：Supports consumer-grade GPUs. ｜ docker run -it \；支持离线/内网部署；README 佐证：Supports consumer-grade GPUs. ｜ docker run -it \（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile） + 📘文档）

### 18. 9Router

- **仓库**：https://github.com/decolua/9router ｜ **许可**：MIT ｜ **星标**：⭐ 33.4k
- **最近更新**：2026-12-11（8 天前，活跃）
- **状态**：活跃
- **能力点**：C6 ｜ **归属**：C · 模型服务能力
- **项目详情**：Unlimited FREE AI coding. Connect Claude Code, Codex, Cursor, Cline, Copilot, Antigravity to FREE Claude/GPT/Gemini via 40+ providers. Auto-fallback, RTK -40% tokens, never hit limits.
- **核心能力特点**：能力拆解：C6 多供应商路由/预算/降级：本地AI路由器9Router：把Claude Code、Codex、Cursor等CLI工具接入40+供应商100+模型，订阅→低价→免费自动降级与多账号轮询，RTK压缩工具输出省20-40% token｜吸收路径：🅰
- **开发环境**：Node.js + npm/pnpm（npm 包 9router-app） ｜ **版本要求**：Node.js >=20.18.1（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：macOS、Linux、命令行工具（✅实测（CI 矩阵） + ✅实测（GitHub topics））
- **运行环境 · 依赖项**：`@dnd-kit/core@^6.3.1`、`@dnd-kit/modifiers@^9.0.0`、`@dnd-kit/sortable@^10.0.0`、`@dnd-kit/utilities@^3.2.2`、`@monaco-editor/react@^4.7.0`、`@next/third-parties@^16.4.6`、`@node-saml/node-saml@^5.1.0`、`@xyflow/react@^12.10.1`、`bcryptjs@^3.0.3`、`chalk@^5.6.2`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 9router、9router-data、headroom）；README 佐证：npm install -g 9router ｜ API Key: [copy from dashboard]；需配置 API Key/环境变量；README 佐证：npm install -g 9router ｜ API Key: [copy from dashboard]（✅README + ✅实测（仓库 compose 文件） + 📘文档）

### 19. mlx

- **仓库**：https://github.com/ml-explore/mlx ｜ **许可**：MIT ｜ **星标**：⭐ 29.3k（较 11-20 +73）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：C4 C5 ｜ **归属**：C · 模型服务能力
- **项目详情**：MLX: An array framework for Apple silicon
- **核心能力特点**：能力拆解：C4/C5 Apple｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.10（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、CUDA/ROCm、macOS、纯 CPU 可跑（✅实测（CI 工作流） + ✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`mlx-metal`、CUDA/ROCm 加速环境（✅实测（PyPI requires_dist） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：(currently the CPU and the GPU). ｜ **Unified memory**: A notable difference from MLX and other frameworks；PyPI 官方包 mlx 0.32.5（pip/uv 安装）；README 佐证：(currently the CPU and the GPU). ｜ **Unified memory**: A notable difference from MLX and other frameworks（✅README + ✅实测（PyPI））

### 20. Qwen3/Qwen3.5

- **仓库**：https://github.com/QwenLM/Qwen3 ｜ **许可**：未检出 ｜ **星标**：⭐ 27.8k（较 11-20 +24）
- **最近更新**：2026-01-09（344 天前，停更风险）
- **状态**：停更344天 ｜ 研究档案型（权重在 HF/官方服务迭代，非退场）
- **能力点**：C5 C7 ｜ **归属**：C · 模型服务能力
- **项目详情**：Qwen3 is the large language model series developed by Qwen team, Alibaba Cloud.
- **核心能力特点**：能力拆解：C5/C7 全尺寸阶梯（Apache-2.0）；Qwen3.5 已由 Qwen3.8 取代（2026-08），本仓库为 Qwen3 代际主仓｜吸收路径：🅱
- **历史体检结论**：权重在 ModelScope/HF 迭代（已到 Qwen3.8），本仓是发布说明
- **开发环境**：推理框架侧（vLLM / SGLang / transformers）+ 权重文件（不在本仓库） ｜ **版本要求**：未检出（权重与模型发布类：仓库主体是权重/模型发布；运行前提在推理框架与权重版本（vLLM/transformers + 权重文件），不在仓库内声明版本下限；实证信号：CI 只声明运行平台，未给版本矩阵、依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：权重与模型发布类）
- **运行环境 · 系统平台**：Linux、Android、iOS（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`openai`、`packaging`、`numpy`、`tqdm`、`datasets`、`pyyaml`、`vllm`、`torch`、`modelscope`、`accelerate`、`furo`、`myst-parser`（✅实测（仓库依赖清单） + ✅实测（仓库开发依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 ${from}）；镜像含 CUDA 运行时；README 佐证：Run Locally: the instructions for running LLM locally on CPU and GPU, with frameworks like llama.cpp, Ollama, and LM Studio; ｜ 2025.07.31: Qwen3-30B-A3B-Thinking-2507 is released. Check out the modelcard（https://huggingface.co/Qwen/Qwen3-30B-A3B-Thinking-2507） for more details!；README 佐证：Run Locally: the instructions for running LLM locally on CPU and GPU, with frameworks like llama.cpp, Ollama, and LM Studio; ｜ 2025.07.31: Qwen3-30B-A3B-Thinking-2507 is released. Check out the modelcard（https://huggingface.co/Qwen/Qwen3-30B-A3B-Thinking-2507） for more details!（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 21. oMLX

- **仓库**：https://github.com/jundot/omlx ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 25.6k
- **最近更新**：2026-12-13（6 天前，活跃）
- **状态**：活跃
- **能力点**：C2 C5 ｜ **归属**：C · 模型服务能力
- **项目详情**：LLM inference server with continuous batching & SSD caching for Apple Silicon — managed from the macOS menu bar
- **核心能力特点**：能力拆解：C5 端侧推理：Apple Silicon本地推理服务oMLX：连续批处理+内存/SSD两级KV缓存跨请求复用，菜单栏App管理模型常驻与热切换，OpenAI兼容端点，含Metal自定义内核与MCP支持 / C2 前缀缓存复用｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.11–3.13（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：macOS、Linux、Apple 生态、服务端、CUDA/ROCm（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：CUDA/ROCm 加速环境（📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 nvidia/cuda:${CUDA}-cudnn-devel-ubuntu24.04、nvidia/cuda:${CUDA}-cudnn-runtime-ubuntu24.04）；镜像含 CUDA 运行时；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：macOS App ｜ brew install jundot/omlx/omlx --with-custom-kernel   # With native custom kernels (needs full Xcode)；需源码构建；README 佐证：brew install jundot/omlx/omlx --with-custom-kernel   # With native custom kernels (needs full Xcode) ｜ No full Xcode? brew install jundot/omlx/omlx installs without the kernels（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile） + 📘文档）

### 22. ds4

- **仓库**：https://github.com/antirez/ds4 ｜ **许可**：MIT ｜ **星标**：⭐ 24.6k
- **最近更新**：2026-12-16（3 天前，活跃）
- **状态**：活跃
- **能力点**：C3 C4 C5 ｜ **归属**：C · 模型服务能力
- **项目详情**：DeepSeek 4 Flash and PRO local inference engine for Metal, CUDA and ROCm
- **核心能力特点**：能力拆解：C5 端侧推理：消费级硬件本地推理引擎：只为少数几个大模型裁剪实现，用固态硬盘流式装载、稀疏专家量化与张量并行，在个人工作站上运行。 / C4 模型量化 / C3 PD 分离与分布式推理｜吸收路径：🅱
- **开发环境**：Make / CMake + C 编译器 ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 23. mlc-llm

- **仓库**：https://github.com/mlc-ai/mlc-llm ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 23.5k（较 11-20 +66）
- **最近更新**：2026-11-21（28 天前，活跃）
- **状态**：活跃
- **能力点**：C5 ｜ **归属**：C · 模型服务能力
- **项目详情**：Universal LLM Deployment Engine with ML Compilation
- **核心能力特点**：能力拆解：C5 ⚠️ TVM编译｜吸收路径：—
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：>=3.9；依赖约束 colspan=4、colspan=2（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、Windows、macOS、Android、iOS、浏览器/Web、CUDA/ROCm（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`authors`、`license`、`classifiers`、`keywords`、`apache-tvm-ffi`、`datasets`、`fastapi`、`flashinfer-python; sys_platform`、`,`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：<th style="width:20%">AMD GPU</th> ｜ <th style="width:20%">NVIDIA GPU</th>；浏览器端使用；README 佐证：<th style="width:20%">AMD GPU</th> ｜ <th style="width:20%">NVIDIA GPU</th>（✅README + 📘文档）

### 24. Qwen

- **仓库**：https://github.com/QwenLM/Qwen ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 22.2k
- **最近更新**：2026-03-05（289 天前，停更风险）
- **状态**：停更289天
- **能力点**：C5 ｜ **归属**：C · 模型服务能力
- **项目详情**：The official repo of Qwen (通义千问) chat & pretrained large language model proposed by Alibaba Cloud.
- **核心能力特点**：能力拆解：C5 端侧推理：通义千问初代官方仓：1.8B~72B 基座与对话模型权重发布，附量化、微调、部署教程与 OpenAI 风格 API 示例；已被 Qwen2 系列仓取代，本仓停止维护｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux、CUDA/ROCm（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：CUDA/ROCm 加速环境（📘文档）
- **运行环境 · 部署要求**：README 佐证：Statistics of inference performance, including speed and memory. ｜ python 3.8 and above；README 佐证：Statistics of inference performance, including speed and memory. ｜ python 3.8 and above（✅README）

### 25. magnitude

- **仓库**：https://github.com/magnitudedev/magnitude ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 21.6k
- **最近更新**：2026-12-17（2 天前，活跃）
- **状态**：活跃
- **能力点**：C2 C5 C7 ｜ **归属**：C · 模型服务能力
- **项目详情**：Open source inference engine that spreads models across your GPU, RAM, and SSD so they run on everyday Macs and PCs. Works on Apple Silicon, NVIDIA, AMD, Intel, or just a CPU.
- **核心能力特点**：能力拆解：C5 端侧推理：本地推理引擎：把大模型按专家分层放入显存、内存与固态硬盘流式加载，按芯片自动编译内核并共享前缀缓存，便于编码代理接入。 / C7 OpenAI 兼容 API 封装 / C2 前缀缓存复用｜吸收路径：🅱
- **开发环境**：cargo（Rust 工具链） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 26. gpt-oss

- **仓库**：https://github.com/openai/gpt-oss ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 20.6k（较 11-20 +18）
- **最近更新**：2026-10-29（51 天前）
- **状态**：活跃
- **能力点**：C4 ｜ **归属**：C · 模型服务能力
- **项目详情**：gpt-oss-120b and gpt-oss-20b are two open-weight language models by OpenAI
- **核心能力特点**：能力拆解：C4 MXFP4 原生｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.12；依赖约束 vllm==0.10.1、gpu_memory_utilization=0.95（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、Windows、macOS、CUDA/ROCm（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`openai-harmony`、`tiktoken`、`aiohttp`、`chz`、`docker`、`fastapi`、`html2text`、`lxml`、`pydantic`、`structlog`、`aiohttp`、`chz`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：<strong>Download <a href="https://huggingface.co/openai/gpt-oss-120b">gpt-oss-120b</a> and <a href="https://huggingface.co/openai/gpt-oss-20b">gpt-oss-20b</a> on Hugging Face</strong> ｜ gpt-oss-120b — for production, general purpose, high reasoning use cases that fit into a single 80GB GPU (like NVIDIA H100 or AMD MI300X) (117B parameters with 5.1B active parameters)；PyPI 官方包 gpt-oss 0.0.9（pip/uv 安装）；README 佐证：<strong>Download <a href="https://huggingface.co/openai/gpt-oss-120b">gpt-oss-120b</a> and <a href="https://huggingface.co/openai/gpt-oss-20b">gpt-oss-20b</a> on Hugging Face</strong> ｜ gpt-oss-120b — for production, general purpose, high reasoning use cases that fit into a single 80GB GPU (like NVIDIA H100 or AMD MI300X) (117B parameters with 5.1B active parameters)（✅README + ✅实测（PyPI））

### 27. opencodex

- **仓库**：https://github.com/lidge-jun/opencodex ｜ **许可**：MIT ｜ **星标**：⭐ 19.1k
- **最近更新**：2026-12-17（2 天前，活跃）
- **状态**：活跃
- **能力点**：C6 C7 ｜ **归属**：C · 模型服务能力
- **项目详情**：Universal provider proxy for OpenAI Codex & Claude Code — use any LLM (Claude, Gemini, Grok, DeepSeek, Ollama…) with Codex CLI, App, SDK, and Claude Code
- **核心能力特点**：能力拆解：C6 多供应商路由/预算/降级：本地编码工具网关：接收多种对话与消息接口的请求，翻译成各供应商的协议格式再转发，让已有编码客户端改用自选或本地模型。 / C7 OpenAI 兼容 API 封装｜吸收路径：🅰
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：命令行工具（✅实测（GitHub topics））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 28. Chinese-LLaMA-Alpaca

- **仓库**：https://github.com/ymcui/Chinese-LLaMA-Alpaca ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 18.9k
- **最近更新**：2026-04-19（244 天前，停更风险）
- **状态**：停更244天
- **能力点**：C5 J3 ｜ **归属**：C · 模型服务能力
- **项目详情**：中文LLaMA&Alpaca大语言模型+本地CPU/GPU训练部署 (Chinese LLaMA & Alpaca LLMs)
- **核心能力特点**：能力拆解：C5 端侧推理：中文LLaMA/Alpaca系列模型仓：扩充中文词表二次预训练+指令精调，开源全系列权重与LoRA合并流程、本地CPU/GPU量化部署及预训练精调脚本 / J3 深度学习基础框架 / 算子｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux、Windows（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：CUDA/ROCm 加速环境（📘文档）
- **运行环境 · 部署要求**：README 佐证：🚀 快速使用笔记本电脑（个人PC）的CPU/GPU本地量化和部署体验大模型 ｜ 可以在🤗Model Hub下载以上所有模型，并且使用transformers（https://github.com/huggingface/transformers）和PEFT（https://github.com/huggingface/peft）调用中文LLaMA或Alpaca LoRA模型。以下模型调用名称指的是使用.from_pretrained()中指定的模型名称。；README 佐证：🚀 快速使用笔记本电脑（个人PC）的CPU/GPU本地量化和部署体验大模型 ｜ 可以在🤗Model Hub下载以上所有模型，并且使用transformers（https://github.com/huggingface/transformers）和PEFT（https://github.com/huggingface/peft）调用中文LLaMA或Alpaca LoRA模型。以下模型调用名称指的是使用.from_pretrained()中指定的模型名称。（✅README）

### 29. FreeToken

- **仓库**：https://github.com/FlashML-org/FreeToken ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 18.0k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：C2 C5 ｜ **归属**：C · 模型服务能力
- **项目详情**：FreeToken brings datacenter-scale model serving to your desktop. Run massive models locally, fast and efficiently.
- **核心能力特点**：能力拆解：C5 端侧推理：边缘MoE推理引擎：CPU-GPU带宽自适应协同执行、全层双缓冲预填流式、全局专家LRU缓存与FTW快速权重格式，290B级开源MoE模型跑在消费级显卡上，语义感知缓存避免上下文重算 / C2 前缀缓存复用｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 30. apisix

- **仓库**：https://github.com/apache/apisix ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 17.4k
- **最近更新**：2026-12-17（2 天前，活跃）
- **状态**：活跃
- **能力点**：C6 ｜ **归属**：C · 模型服务能力
- **项目详情**：The Cloud-Native API Gateway and AI Gateway
- **核心能力特点**：能力拆解：C6 多供应商路由/预算/降级：云原生接口网关：基于插件体系提供 AI 网关能力，把请求按统一接口分发到多家模型供应商，并支持负载均衡、重试回退与按令牌限流。｜吸收路径：🔖选型参考
- **开发环境**：（仓库无语言元数据，以官方仓库声明为准） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Kubernetes、ROS、服务端（✅实测（GitHub topics））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 31. Qwen3-Coder

- **仓库**：https://github.com/QwenLM/Qwen3-Coder ｜ **许可**：未检出 ｜ **星标**：⭐ 16.9k（较 11-20 +17）
- **最近更新**：2026-03-24（270 天前，停更风险）
- **状态**：停更270天 ｜ 研究档案型（权重在 HF/官方服务迭代，非退场）
- **能力点**：C5 C7 ｜ **归属**：C · 模型服务能力
- **项目详情**：Qwen3-Coder is the code version of Qwen3, the large language model series developed by Qwen team.
- **核心能力特点**：能力拆解：C5/C7 编码特化｜吸收路径：🅱
- **历史体检结论**：权重随 Qwen3 代际迭代，本仓是发布说明
- **开发环境**：推理框架侧（vLLM / SGLang / transformers）+ 权重文件（不在本仓库） ｜ **版本要求**：未检出（权重与模型发布类：仓库主体是权重/模型发布；运行前提在推理框架与权重版本（vLLM/transformers + 权重文件），不在仓库内声明版本下限；实证信号：依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：权重与模型发布类）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：`torch`、`transformers`、`accelerate`、`safetensors`、`vllm`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：🛠 **Scaling Agentic Coding**: supporting most platforms such as **Qwen Code**, **CLINE**, **Claude Code**, featuring a specially designed function call format; ｜ 📚 **Long-context Capabilities**: with native support for **256K** tokens, extendable up to **1M** tokens using Yarn, optimized for repository-scale understanding.；README 佐证：🛠 **Scaling Agentic Coding**: supporting most platforms such as **Qwen Code**, **CLINE**, **Claude Code**, featuring a specially designed function call format; ｜ 📚 **Long-context Capabilities**: with native support for **256K** tokens, extendable up to **1M** tokens using Yarn, optimized for repository-scale understanding.（✅README）

### 32. MNN

- **仓库**：https://github.com/alibaba/MNN ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 16.6k（较 11-20 +53）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：C5 C10 ｜ **归属**：C · 模型服务能力
- **项目详情**：MNN: A blazing-fast, lightweight inference engine battle-tested by Alibaba, powering high-performance on-device LLMs and Edge AI.
- **核心能力特点**：能力拆解：C5/C10 端侧（移动端详见 §十八） C5/C10 端侧（移动端详见 §十八）｜吸收路径：🅰🇨🇳
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.8.10–3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：macOS、Linux、Windows、ARM、CUDA/ROCm、Android（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`flatbuffers`、CUDA/ROCm 加速环境（✅实测（仓库 Cargo.toml） + 📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 debian:9.6-slim、golang:1.11-stretch）；README 佐证：ModelScope（https://modelscope.cn/collections/MNN/MNN-Pocket-03B） | Hugging Face（https://huggingface.co/collections/taobao-mnn/mnn-pocket-03b） | Technical report（https://arxiv.org/pdf/2611.12311）；PyPI 官方包 mnn 3.6.2（pip/uv 安装）；README 佐证：ModelScope（https://modelscope.cn/collections/MNN/MNN-Pocket-03B） | Hugging Face（https://huggingface.co/collections/taobao-mnn/mnn-pocket-03b） | Technical report（https://arxiv.org/pdf/2611.12311）（✅README + ✅实测（PyPI） + ✅实测（仓库 Dockerfile））

### 33. RWKV

- **仓库**：https://github.com/BlinkDL/RWKV-LM ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 14.8k（较 11-20 +9）
- **最近更新**：2026-11-04（45 天前）
- **状态**：活跃
- **能力点**：C5 C7 ｜ **归属**：C · 模型服务能力
- **项目详情**：RWKV (pronounced RwaKuv) is an RNN with great LLM performance, which can also be directly trained like a GPT transformer (parallelizable). We are at RWKV-7 "Goose". So it's combining the best of RNN and transformer - great performance, linear time, constant space (no kv-cache), fast training, infinite ctx_len, and free…
- **核心能力特点**：能力拆解：C5/C7 非注意力架构｜吸收路径：🅳🇨🇳
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python ≥3.9（参考下限）；依赖约束 pytorch-lightning==1.9.5（✅README（依赖版本约束））
- **运行环境 · 系统平台**：Windows、Linux、浏览器/Web、CUDA/ROCm（📘文档）
- **运行环境 · 依赖项**：`torch`、`pytorch-lightning`、`deepspeed`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：RWKV is a Linux Foundation AI project（https://lfaidata.foundation/projects/rwkv/）, so totally free. RWKV runtime is already in Windows & Office（https://x.com/BlinkDL_AI/status/1831012419508019550）. ｜ Latest RWKV weights: https://huggingface.co/BlinkDL；README 佐证：RWKV is a Linux Foundation AI project（https://lfaidata.foundation/projects/rwkv/）, so totally free. RWKV runtime is already in Windows & Office（https://x.com/BlinkDL_AI/status/1831012419508019550）. ｜ Latest RWKV weights: https://huggingface.co/BlinkDL（✅README）

### 34. Portkey Gateway

- **仓库**：https://github.com/Portkey-AI/gateway ｜ **许可**：MIT ｜ **星标**：⭐ 13.5k
- **最近更新**：2026-11-20（29 天前，活跃）
- **状态**：活跃
- **能力点**：B2 C6 ｜ **归属**：C · 模型服务能力
- **项目详情**：A blazing fast AI Gateway with integrated guardrails. Route to 1,600+ LLMs, 50+ AI Guardrails with 1 fast & friendly API.
- **核心能力特点**：能力拆解：C6 多供应商路由/预算/降级：带内置护栏的 AI 网关（1600+ LLM、50+ 护栏）/ B2 MCP 网关与治理｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：`@aws-crypto/sha256-js@^5.2.0`、`@cfworker/json-schema@^4.0.3`、`@hono/node-server@^1.3.3`、`@hono/node-ws@^1.2.0`、`@portkey-ai/mustache@^2.1.3`、`@smithy/signature-v4@^2.1.1`、`@types/mustache@^4.2.5`、`async-retry@^1.3.3`、`avsc@^5.7.7`、`ioredis@^5.8.0`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 web）；README 佐证：pip install -qU portkey-ai ｜ Authorization="sk-***" # the provider API key；需配置 API Key/环境变量；README 佐证：pip install -qU portkey-ai ｜ Authorization="sk-***" # the provider API key（✅README + ✅实测（仓库 compose 文件） + 📘文档）

### 35. MiniCPM

- **仓库**：https://github.com/OpenBMB/MiniCPM ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 11.9k（较 11-20 +30）
- **最近更新**：2026-11-09（40 天前）
- **状态**：活跃
- **能力点**：C5 C9 ｜ **归属**：C · 模型服务能力
- **项目详情**：MiniCPM5: SOTA on-device LLMs, small yet powerful.
- **核心能力特点**：能力拆解：C5/C9 端侧多模态｜吸收路径：🅱🇨🇳
- **开发环境**：推理框架侧（vLLM / SGLang / transformers）+ 权重文件（不在本仓库） ｜ **版本要求**：未检出（权重与模型发布类：仓库主体是权重/模型发布；运行前提在推理框架与权重版本（vLLM/transformers + 权重文件），不在仓库内声明版本下限；实证信号：依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：权重与模型发布类）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：`torch`、`transformers`、`gradio`、`openai`、`tiktoken`、`loguru`、`sentence_transformers`、`sse_starlette`、`Pillow`、`timm`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：<a href="https://huggingface.co/spaces/openbmb/MiniCPM5-2B-Demo" target="_blank">Online Demo</a> ｜ HuggingFace | ModelScope |；README 佐证：<a href="https://huggingface.co/spaces/openbmb/MiniCPM5-2B-Demo" target="_blank">Online Demo</a> ｜ HuggingFace | ModelScope |（✅README）

### 36. Kimi-K2/K3

- **仓库**：https://github.com/MoonshotAI/Kimi-K2 ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 11.1k（较 11-20 +1）
- **最近更新**：2026-01-21（332 天前，停更风险）
- **状态**：停更332天 ｜ 研究档案型（权重在 HF/官方服务迭代，非退场）
- **能力点**：C5 C7 ｜ **归属**：C · 模型服务能力
- **项目详情**：Kimi K2 is the large language model series developed by Moonshot AI team
- **核心能力特点**：能力拆解：C5/C7 开源综合第一（~71.3，第三方榜单；官方称首个开放 3T 级模型）｜吸收路径：🅱
- **历史体检结论**：权重在 HF 迭代（已出 Kimi-K3），本仓是发布说明
- **开发环境**：推理框架侧（vLLM / SGLang / transformers）+ 权重文件（不在本仓库） ｜ **版本要求**：未检出（权重与模型发布类：仓库主体是权重/模型发布；运行前提在推理框架与权重版本（vLLM/transformers + 权重文件），不在仓库内声明版本下限；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：权重与模型发布类）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：You can access Kimi K2's API on https://platform.moonshot.ai , we provide an OpenAI/Anthropic-compatible API for you. ｜ Our model checkpoints are stored in block-fp8 format, you can find it on Huggingface（https://huggingface.co/moonshotai/Kimi-K2-Instruct）.；README 佐证：You can access Kimi K2's API on https://platform.moonshot.ai , we provide an OpenAI/Anthropic-compatible API for you. ｜ Our model checkpoints are stored in block-fp8 format, you can find it on Huggingface（https://huggingface.co/moonshotai/Kimi-K2-Instruct）.（✅README）

### 37. Bifrost

- **仓库**：https://github.com/maximhq/bifrost ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 10.0k（较 11-20 +254）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：C6 ｜ **归属**：C · 模型服务能力
- **项目详情**：Open-source, high-performance AI gateway that works as your LLM gateway, MCP gateway and agent gateway. One OpenAI-compatible API for 10,000+ models, with failover, load balancing, semantic caching, virtual keys, budgets and MCP Code Mode. Works with any SDK or agent and adds under 200µs of overhead at 5k RPS.
- **核心能力特点**：能力拆解：C6 高性能 LLM 网关（语义缓存/低延迟）｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.11–3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、容器化（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`golang.org/x/tools`、`golang.org/x/mod`、`golang.org/x/sync`、`csv-parse7`（✅实测（仓库 go.mod） + ✅实测（仓库 package.json dependencies））
- **运行环境 · 部署要求**：Docker Compose 编排（含 bifrost_network、postgres、postgres_data、qdrant、qdrant_data）；README 佐证：docker run -p 8080:8080 maximhq/bifrost ｜ **Load Balancing（https://docs.getbifrost.ai/features/retries-and-fallbacks）** - Intelligent request distribution across multiple API keys and providers；需配置 API Key/环境变量；README 佐证：docker run -p 8080:8080 maximhq/bifrost ｜ **Load Balancing（https://docs.getbifrost.ai/features/retries-and-fallbacks）** - Intelligent request distribution across multiple API keys and providers（✅README + ✅实测（仓库 compose 文件） + 📘文档）

### 38. bitsandbytes

- **仓库**：https://github.com/bitsandbytes-foundation/bitsandbytes ｜ **许可**：MIT ｜ **星标**：⭐ 8.6k（较 11-20 +5）
- **最近更新**：2026-11-25（24 天前，活跃）
- **状态**：活跃
- **能力点**：C4 ｜ **归属**：C · 模型服务能力
- **项目详情**：Accessible large language models via k-bit quantization for PyTorch.
- **核心能力特点**：能力拆解：C4｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.10；依赖约束 glibc>=2.24（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、CUDA/ROCm、Windows（✅实测（CI 工作流） + ✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`dynamic`、`authors`、`maintainers`、`license-files`、`keywords`、`classifiers`、`torch`、`numpy`、`packaging`、`numpy`、`packaging`、`torch`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：bitsandbytes enables accessible large language models via k-bit quantization for PyTorch. We provide three main features for dramatically reducing memory consumption for inference and training: ｜ 8-bit optimizers uses block-wise quantization to maintain 32-bit performance at a small fraction of the memory cost.；PyPI 官方包 bitsandbytes 0.50.2（pip/uv 安装）；README 佐证：bitsandbytes enables accessible large language models via k-bit quantization for PyTorch. We provide three main features for dramatically reducing memory consumption for inference and training: ｜ 8-bit optimizers uses block-wise quantization to maintain 32-bit performance at a small fraction of the memory cost.（✅README + ✅实测（PyPI））

### 39. stable-diffusion.cpp

- **仓库**：https://github.com/leejet/stable-diffusion.cpp ｜ **许可**：MIT ｜ **星标**：⭐ 8.4k
- **最近更新**：2026-12-17（2 天前，活跃）
- **状态**：活跃
- **能力点**：C4 C5 E1 ｜ **归属**：C · 模型服务能力
- **项目详情**：Diffusion model(SD,Flux,Wan,Qwen Image,Z-Image,Minimax H3,...) inference in pure C/C++
- **核心能力特点**：能力拆解：C5 端侧推理：纯 C/C++ 扩散模型推理引擎：基于 ggml 在中央处理器与多种显卡后端运行图像和视频生成模型，支持微调适配器、结构控制与量化权重。 / E1 可控图像生成管线 / C4 模型量化｜吸收路径：🅰
- **开发环境**：CMake + C++ 编译器 ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 40. ODS

- **仓库**：https://github.com/Osmantic/ODS ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 8.3k
- **最近更新**：2026-12-10（9 天前，活跃）
- **状态**：活跃
- **能力点**：C5 D8 F3 ｜ **归属**：C · 模型服务能力
- **项目详情**：Local AI on your own hardware: models, chat, agents, and workflows for Linux, Apple Silicon macOS, and Windows
- **核心能力特点**：能力拆解：C5 端侧推理：本地 AI 部署系统：一条命令探测显卡、挑选适配模型并拉起互通的推理、聊天、检索与工作流服务，让整套栈跑在自有硬件上。 / D8 知识库平台 / F3 低代码 Agent 平台｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：容器化(Docker)、NVIDIA GPU、浏览器/Web、可自托管（✅实测（GitHub topics））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 41. ERNIE

- **仓库**：https://github.com/PaddlePaddle/ERNIE ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 7.7k（较 11-20 +1）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：C5 C7 ｜ **归属**：C · 模型服务能力
- **项目详情**：The official repository for ERNIE 4.5 and ERNIEKit – its industrial-grade development toolkit based on PaddlePaddle.
- **核心能力特点**：能力拆解：C5/C7 文心开源（Apache-2.0）｜吸收路径：🅱🇨🇳
- **开发环境**：推理框架侧（vLLM / SGLang / transformers）+ 权重文件（不在本仓库） ｜ **版本要求**：未检出（权重与模型发布类：仓库主体是权重/模型发布；运行前提在推理框架与权重版本（vLLM/transformers + 权重文件），不在仓库内声明版本下限；实证信号：CI 只声明运行平台，未给版本矩阵、依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：权重与模型发布类）
- **运行环境 · 系统平台**：CUDA/ROCm（✅实测（CI 工作流））
- **运行环境 · 依赖项**：`paddleformers`、`setuptools`、`decord`、`moviepy`、`GPUtil`、`openai`、`gradio`、`opencv-python`、`imgaug`、`triton`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 ${BASE_IMAGE}）；镜像含 CUDA 运行时；README 佐证：ERNIE Bot（https://ernie.baidu.com/） |  🤗Hugging Face（https://huggingface.co/baidu） | AI Studio（https://aistudio.baidu.com/modelsoverview） ｜ Packing data within a batch into a sequence to avoid padding, thereby reducing GPU memory usage and accelerating training.；README 佐证：ERNIE Bot（https://ernie.baidu.com/） |  🤗Hugging Face（https://huggingface.co/baidu） | AI Studio（https://aistudio.baidu.com/modelsoverview） ｜ Packing data within a batch into a sequence to avoid padding, thereby reducing GPU memory usage and accelerating training.（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 42. llama-models

- **仓库**：https://github.com/meta-llama/llama-models ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 7.7k（较 11-20 +1）
- **最近更新**：2026-02-11（311 天前，停更风险）
- **状态**：停更311天 ｜ 研究档案型（权重在 HF/官方服务迭代，非退场）
- **能力点**：C5 C7 ｜ **归属**：C · 模型服务能力
- **项目详情**：Utilities intended for use with Llama models.
- **核心能力特点**：能力拆解：C5/C7 生态最大（社区许可）｜吸收路径：🅱
- **历史体检结论**：权重与元数据在 HF 迭代，本仓是索引仓
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.10；依赖约束 nnodes=1、nproc_per_node=8（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`authors`、`classifiers`、`PyYAML`、`jinja2`、`tiktoken`、`pydantic`、`Pillow`、`rich`、`termcolor`、`huggingface-hub`、`jinja2`、`pydantic`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：To download the model weights and tokenizer: ｜ 4. Install the Llama Models CLI: pip install llama-models. (**<-- Start Here if you have received an email already.**)；PyPI 官方包 llama-models 0.3.0（pip/uv 安装）；README 佐证：To download the model weights and tokenizer: ｜ 4. Install the Llama Models CLI: pip install llama-models. (**<-- Start Here if you have received an email already.**)（✅README + ✅实测（PyPI））

### 43. starcoder

- **仓库**：https://github.com/bigcode-project/starcoder ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 7.5k（较 11-20 +6）
- **最近更新**：2024-02-27（1026 天前，停更风险）
- **状态**：停更1026天 ｜ 研究档案型（权重在 HF/官方服务迭代，非退场）
- **能力点**：C5 C7 ｜ **归属**：C · 模型服务能力
- **项目详情**：Home of StarCoder: fine-tuning & inference!
- **核心能力特点**：能力拆解：C5/C7 编码模型研究基线｜吸收路径：🅳
- **历史体检结论**：权重在 HF 迭代，本仓是发布说明
- **开发环境**：pip / uv / conda（PyPI 包 `starcoder`） ｜ **版本要求**：依赖约束 pytorch==1.13.1、torchvision==0.14.1、torchaudio==0.13.1（✅README（依赖版本约束））
- **运行环境 · 系统平台**：CUDA/ROCm（📘文档）
- **运行环境 · 依赖项**：`tqdm`、`transformers`、`datasets`、`huggingface-hub`、`accelerate`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：huggingface-cli login ｜ Step by step installation with conda（#step-by-step-installation-with-conda）；PyPI 官方包 starcoder 0.0.2（pip/uv 安装）；README 佐证：huggingface-cli login ｜ Step by step installation with conda（#step-by-step-installation-with-conda）（✅README + ✅实测（PyPI））

### 44. GLM-5

- **仓库**：https://github.com/zai-org/GLM-5 ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 7.5k（较 11-20 +28）
- **最近更新**：2026-10-15（65 天前）
- **状态**：活跃
- **能力点**：C5 C7 ｜ **归属**：C · 模型服务能力
- **项目详情**：GLM-5: From Vibe Coding to Agentic Engineering
- **核心能力特点**：能力拆解：C5/C7 Agent 旗舰（MIT）｜吸收路径：🅱🇨🇳
- **开发环境**：推理框架侧（vLLM / SGLang / transformers）+ 权重文件（不在本仓库） ｜ **版本要求**：未检出（权重与模型发布类：仓库主体是权重/模型发布；运行前提在推理框架与权重版本（vLLM/transformers + 权重文件），不在仓库内声明版本下限；实证信号：依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：权重与模型发布类）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：`transformers`、`pre-commit`、`accelerate`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：📍 Use GLM-5.3 & GLM-5.3-Flash API services on <a href="https://docs.z.ai/guides/llm/glm-5.3">Z.ai API Platform. </a> ｜ GLM-5.3            | 🤗 Hugging Face（https://huggingface.co/zai-org/GLM-5.3）<br> 🤖 ModelScope（https://modelscope.cn/models/ZhipuAI/GLM-5.3）                       | 744B-A40B  | FP8       |；README 佐证：📍 Use GLM-5.3 & GLM-5.3-Flash API services on <a href="https://docs.z.ai/guides/llm/glm-5.3">Z.ai API Platform. </a> ｜ GLM-5.3            | 🤗 Hugging Face（https://huggingface.co/zai-org/GLM-5.3）<br> 🤖 ModelScope（https://modelscope.cn/models/ZhipuAI/GLM-5.3）                       | 744B-A40B  | FP8       |（✅README）

### 45. plano

- **仓库**：https://github.com/katanemo/plano ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 7.1k
- **最近更新**：2026-10-24（56 天前）
- **状态**：活跃
- **能力点**：C6 ｜ **归属**：C · 模型服务能力
- **项目详情**：Plano is an AI-native proxy server and data plane for agentic apps. Smart LLM routing, observability, agent orchestration, and guardrails so you stay focused on your agents core logic.
- **核心能力特点**：能力拆解：C6 多供应商路由/预算/降级：面向 agentic 应用的 AI 原生代理与数据面（智能路由与可观测）｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.10–3.14（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：macOS、Linux（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：`jinja2`、`pyyaml`、`jsonschema`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 anythingllm、grafana、jaeger、plano、prometheus）；README 佐证：**🛡️ Moderation & Memory Hooks:** Build jailbreak protection, add moderation policies and memory consistently via Filter Chains（https://docs.planoai.dev/concepts/filter_chain.html）. ｜ access_key: $OPENAI_API_KEY；README 佐证：**🛡️ Moderation & Memory Hooks:** Build jailbreak protection, add moderation policies and memory consistently via Filter Chains（https://docs.planoai.dev/concepts/filter_chain.html）. ｜ access_key: $OPENAI_API_KEY（✅README + ✅实测（仓库 compose 文件））

### 46. gemma

- **仓库**：https://github.com/google-deepmind/gemma ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 5.9k（较 11-20 +22）
- **最近更新**：2026-11-25（24 天前，活跃）
- **状态**：活跃
- **能力点**：C5 C7 ｜ **归属**：C · 模型服务能力
- **项目详情**：Gemma open-weight LLM library, from Google DeepMind
- **核心能力特点**：能力拆解：C5/C7 小模型梯队｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包），构建后端 poetry ｜ **版本要求**：>=3.12（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`license`、`authors`、`classifiers`、`keywords`、`dynamic`、`absl-py`、`bagz`、`dialog`、`dialog`、`etils`、CUDA/ROCm 加速环境（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：1.  Install JAX for CPU, GPU or TPU. Follow the instructions on ｜ pip install gemma；PyPI 官方包 gemma 4.0.1（pip/uv 安装）；README 佐证：1.  Install JAX for CPU, GPU or TPU. Follow the instructions on ｜ pip install gemma（✅README + ✅实测（PyPI））

### 47. Model-Optimizer

- **仓库**：https://github.com/NVIDIA/Model-Optimizer ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 5.8k
- **最近更新**：2026-12-13（6 天前，活跃）
- **状态**：活跃
- **能力点**：C4 C10 ｜ **归属**：C · 模型服务能力
- **项目详情**：A unified library of SOTA model optimization techniques like quantization, distillation, pruning, neural architecture search, speculative decoding, etc. It compresses deep learning models for downstream deployment frameworks like TensorRT-LLM, TensorRT, vLLM, etc. to optimize inference speed.
- **核心能力特点**：能力拆解：C4 模型量化：模型压缩工具库：量化、剪枝、蒸馏、神经架构搜索与投机解码统一接口，导出可直接喂给主流推理框架的量化检查点。 / C10 解码加速｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Windows、CUDA/ROCm、容器化（✅实测（CI 工作流） + ✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`torchvision`、`ltx-core`、`ltx-pipelines`、`ltx-trainer`、`omegaconf`、`diffusers`、`nemo_automodel`、`wandb`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：pip install -U nvidia-modelopt[all] ｜ pip install -e .[dev]；README 佐证：pip install -U nvidia-modelopt[all] ｜ pip install -e .[dev]（✅README）

### 48. executorch

- **仓库**：https://github.com/pytorch/executorch ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 5.2k（较 11-20 +13）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：C5 ｜ **归属**：C · 模型服务能力
- **项目详情**：On-device AI across mobile, embedded and edge for PyTorch
- **核心能力特点**：能力拆解：C5 NPU（移动端详见 §十八）｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.10（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、Windows、GPU 加速、移动端、CUDA/ROCm、macOS、Android、iOS（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`dynamic`、`authors`、`license`、`keywords`、`classifiers`、`expecttest`、`flatbuffers`、`hypothesis`、`mpmath`、`numpy`、`coremltools`、`hydra-core`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 ubuntu:${OS_VERSION}）；镜像含 CUDA 运行时；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：validate numerical accuracy, memory use, and performance on the target. For a ｜ CPU, GPU, NPU, or DSP backends while retaining portable CPU kernels for；PyPI 官方包 executorch 1.6.0（pip/uv 安装）；README 佐证：validate numerical accuracy, memory use, and performance on the target. For a ｜ CPU, GPU, NPU, or DSP backends while retaining portable CPU kernels for（✅README + ✅实测（Dockerfile） + ✅实测（PyPI） + ✅实测（仓库 Dockerfile） + 📘文档）

### 49. GLM-4.5

- **仓库**：https://github.com/zai-org/GLM-4.5 ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 4.4k（较 11-20 +6）
- **最近更新**：2026-02-01（321 天前，停更风险）
- **状态**：停更321天 ｜ 研究档案型（权重在 HF/官方服务迭代，非退场）
- **能力点**：C5 C7 ｜ **归属**：C · 模型服务能力
- **项目详情**：GLM-4.5: Agentic, Reasoning, and Coding (ARC) Foundation Models
- **核心能力特点**：能力拆解：C5/C7 同上；已被 GLM-5（2026-10）/GLM-5.3 取代，本仓库 2026-02 后无提交｜吸收路径：🅱
- **历史体检结论**：权重在 HF 迭代（已到 GLM-5/5.3），本仓是发布说明
- **开发环境**：推理框架侧（vLLM / SGLang / transformers）+ 权重文件（不在本仓库） ｜ **版本要求**：未检出（权重与模型发布类：仓库主体是权重/模型发布；运行前提在推理框架与权重版本（vLLM/transformers + 权重文件），不在仓库内声明版本下限；实证信号：依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：权重与模型发布类）
- **运行环境 · 系统平台**：CUDA/ROCm（📘文档）
- **运行环境 · 依赖项**：`transformers`、`pre-commit`、`accelerate`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：📍 Use GLM-4.7 API services on <a href="https://docs.z.ai/guides/llm/glm-4.7">Z.ai API Platform</a>. ｜ More general, one would also witness significant improvements in many other scenarios such as chat, creative writing, and role-play scenario.；README 佐证：📍 Use GLM-4.7 API services on <a href="https://docs.z.ai/guides/llm/glm-4.7">Z.ai API Platform</a>. ｜ More general, one would also witness significant improvements in many other scenarios such as chat, creative writing, and role-play scenario.（✅README）

### 50. SageAttention

- **仓库**：https://github.com/thu-ml/SageAttention ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 4.0k
- **最近更新**：2026-12-04（15 天前，活跃）
- **状态**：活跃
- **能力点**：C4 C10 ｜ **归属**：C · 模型服务能力
- **项目详情**：[ICLR2025, ICML2025, NeurIPS2025 Spotlight] Quantized Attention achieves speedup of 2-5x compared to FlashAttention, without losing end-to-end metrics across language, image, and video models.
- **核心能力特点**：能力拆解：C4 模型量化：量化注意力内核：把查询键乘积与值加权分别做八位与四位量化，配合平滑与两级累加，在不改模型的前提下给推理提速。 / C10 解码加速｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.10；依赖约束 sageattention==2.2.0（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、CUDA、CUDA/ROCm（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：CUDA/ROCm 加速环境（📘文档）
- **运行环境 · 部署要求**：README 佐证：Optmized kernels for **Ampere, Ada and Hopper GPUs.** ｜ Results for CogVideoX1.5-5B（https://huggingface.co/THUDM/CogVideoX1.5-5B） on NVIDIA H20 GPU*；README 佐证：Optmized kernels for **Ampere, Ada and Hopper GPUs.** ｜ Results for CogVideoX1.5-5B（https://huggingface.co/THUDM/CogVideoX1.5-5B） on NVIDIA H20 GPU*（✅README）

### 51. llm-compressor

- **仓库**：https://github.com/vllm-project/llm-compressor ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 4.0k
- **最近更新**：2026-11-27（22 天前，活跃）
- **状态**：活跃
- **能力点**：C4 ｜ **归属**：C · 模型服务能力
- **项目详情**：State-of-the-art LLM compression, built for production inference with vLLM
- **核心能力特点**：能力拆解：C4 模型量化：面向生产推理的 LLM 压缩与量化工具链｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.11（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、CUDA/ROCm（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`accelerate`、`auto-round`、`compressed-tensors`、`datasets`、`loguru`、`numpy`、`nvidia-ml-py`、`pillow`、CUDA/ROCm 加速环境（✅实测（PyPI requires_dist） + 📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 ubuntu:${UBUNTU_VER}）；README 佐证：RedHatAI/Qwen3.8-27B-MXFP4xFP8（https://huggingface.co/RedHatAI/Qwen3.8-27B-MXFP4xFP8） ｜ RedHatAI/GLM-5.3-MXFP4（https://huggingface.co/RedHatAI/GLM-5.3-MXFP4）；PyPI 官方包 llmcompressor 0.15.0（pip/uv 安装）；README 佐证：RedHatAI/Qwen3.8-27B-MXFP4xFP8（https://huggingface.co/RedHatAI/Qwen3.8-27B-MXFP4xFP8） ｜ RedHatAI/GLM-5.3-MXFP4（https://huggingface.co/RedHatAI/GLM-5.3-MXFP4）（✅README + ✅实测（PyPI） + ✅实测（仓库 Dockerfile））

### 52. nunchaku

- **仓库**：https://github.com/nunchux-ai/nunchaku ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 4.0k
- **最近更新**：2026-09-06（104 天前）
- **状态**：活跃
- **能力点**：C4 E1 ｜ **归属**：C · 模型服务能力
- **项目详情**：[ICLR2025 Spotlight] SVDQuant: Absorbing Outliers by Low-Rank Components for 4-Bit Diffusion Models
- **核心能力特点**：能力拆解：C4 模型量化：扩散模型四位推理引擎：用低秩分支吸收激活离群值，把主流图像与视频扩散模型压到四位并接入图形界面节点，显存占用显著下降。 / E1 可控图像生成管线｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.10（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、CUDA/ROCm（✅实测（CI 工作流） + ✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`classifiers`、`dynamic`、`optional-dependencies.ci`、`optional-dependencies.demo`、`optional-dependencies.dev`、`optional-dependencies.docs`、`optional-dependencies.full`、`accelerate`、`diffusers`、`einops`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：!teaser（https://huggingface.co/datasets/nunchaku-ai/cdn/resolve/main/nunchaku/assets/teaser.jpg）；README 佐证：!teaser（https://huggingface.co/datasets/nunchaku-ai/cdn/resolve/main/nunchaku/assets/teaser.jpg）（✅README）

### 53. smollm

- **仓库**：https://github.com/huggingface/smollm ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 4.0k（较 11-20 +12）
- **最近更新**：2026-10-06（74 天前）
- **状态**：活跃
- **能力点**：C5 ｜ **归属**：C · 模型服务能力
- **项目详情**：Everything about the SmolLM and SmolVLM family of models
- **核心能力特点**：能力拆解：C5 小模型；与 2026 新代际（Qwen3.8 / GLM-5 / DeepSeek-V4）存在代差，显存受限场景仍常用｜吸收路径：🅱
- **开发环境**：推理框架侧（vLLM / SGLang / transformers）+ 权重文件（不在本仓库） ｜ **版本要求**：未检出（权重与模型发布类：仓库主体是权重/模型发布；运行前提在推理框架与权重版本（vLLM/transformers + 权重文件），不在仓库内声明版本下限；实证信号：CI 只声明运行平台，未给版本矩阵、依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：权重与模型发布类）
- **运行环境 · 系统平台**：Linux、CUDA/ROCm（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`lighteval`、`fsspec`、`word2number`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 nvidia/cuda:12.1.1-cudnn8-runtime-ubuntu22.04）；镜像含 CUDA 运行时；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：SmolLM3-Base（https://hf.co/HuggingFaceTB/SmolLM3-3B-Base） ｜ SmolLM3（https://hf.co/HuggingFaceTB/SmolLM3-3B）；README 佐证：SmolLM3-Base（https://hf.co/HuggingFaceTB/SmolLM3-3B-Base） ｜ SmolLM3（https://hf.co/HuggingFaceTB/SmolLM3-3B）（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 54. llm-awq

- **仓库**：https://github.com/mit-han-lab/llm-awq ｜ **许可**：MIT ｜ **星标**：⭐ 3.7k
- **最近更新**：2025-07-17（520 天前，停更风险）
- **状态**：停更520天
- **能力点**：C4 ｜ **归属**：C · 模型服务能力
- **项目详情**：[MLSys 2024 Best Paper Award] AWQ: Activation-aware Weight Quantization for LLM Compression and Acceleration
- **核心能力特点**：能力拆解：C4 模型量化：AWQ 激活感知权重量化（MLSys 最佳论文）｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.8；依赖约束 python=3.10、python=3.8（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：CUDA/ROCm（📘文档）
- **运行环境 · 依赖项**：`classifiers`、`accelerate`、`sentencepiece`、`tokenizers`、`torch`、`torchvision`、`transformers`、`lm_eval`、`texttable`、`toml`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：Memory-efficient 4-bit Linear in PyTorch. ｜ LLM on the Edge（https://github.com/mit-han-lab/llm-awq/tree/nv_laptop?tab=readme-ov-file#install）: AWQ and TinyChat support edge GPUs such as NVIDIA Jetson Orin.；README 佐证：Memory-efficient 4-bit Linear in PyTorch. ｜ LLM on the Edge（https://github.com/mit-han-lab/llm-awq/tree/nv_laptop?tab=readme-ov-file#install）: AWQ and TinyChat support edge GPUs such as NVIDIA Jetson Orin.（✅README）

### 55. octopus (bestruirui)

- **仓库**：https://github.com/bestruirui/octopus ｜ **许可**：AGPL-3.0 ｜ **星标**：⭐ 2.8k
- **最近更新**：2026-11-23（26 天前，活跃）
- **状态**：活跃
- **能力点**：C6 C7 ｜ **归属**：C · 模型服务能力
- **项目详情**：One Hub All LLMs For You | 为个人打造的 LLM API 聚合网关
- **核心能力特点**：能力拆解：C6 多供应商路由/预算/降级：自托管 LLM API 聚合网关，多渠道聚合 + 故障自动切换 + 统一请求格式 + 用量统计 / C7 OpenAI 兼容 API 封装（⚠️ AGPL-3.0，商用前需确认传染条款）｜吸收路径：🅱
- **开发环境**：go modules ｜ **版本要求**：Go ≥1.26.10（✅实测（仓库 go.mod））
- **运行环境 · 系统平台**：Linux、命令行工具、桌面端、可自托管、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`github.com/cespare/xxhash/v2`、`github.com/charmbracelet/log`、`github.com/dlclark/regexp2`、`github.com/gin-contrib/cors`、`github.com/gin-contrib/sse`、`github.com/gin-gonic/gin`、`github.com/glebarez/sqlite`、`github.com/golang-jwt/jwt/v5`、`github.com/looplj/axonhub/llm`、`github.com/samber/lo`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 octopus）；README 佐证：docker run -d --name octopus -v /path/to/data:/app/data -p 8080:8080 bestrui/octopus ｜ Or use docker compose:；需配置 API Key/环境变量；README 佐证：docker run -d --name octopus -v /path/to/data:/app/data -p 8080:8080 bestrui/octopus ｜ Or use docker compose:（✅README + ✅实测（仓库 compose 文件） + 📘文档）

### 56. MiniMax-M2

- **仓库**：https://github.com/MiniMax-AI/MiniMax-M2 ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 2.6k（较 11-20 +1）
- **最近更新**：2026-10-26（54 天前）
- **状态**：活跃
- **能力点**：C5 C7 ｜ **归属**：C · 模型服务能力
- **项目详情**：MiniMax-M2, a model built for Max coding & agentic workflows.
- **核心能力特点**：能力拆解：C5/C7 Agent 模型｜吸收路径：🅱
- **开发环境**：推理框架侧（vLLM / SGLang / transformers）+ 权重文件（不在本仓库） ｜ **版本要求**：未检出（权重与模型发布类：仓库主体是权重/模型发布；运行前提在推理框架与权重版本（vLLM/transformers + 权重文件），不在仓库内声明版本下限；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：权重与模型发布类）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：<a href="https://platform.minimax.io/docs/guides/text-generation" target="_blank" style="display: inline-block; margin: 4px;"> ｜ <a href="https://huggingface.co/MiniMaxAI" target="_blank" style="margin: 2px;">；README 佐证：<a href="https://platform.minimax.io/docs/guides/text-generation" target="_blank" style="display: inline-block; margin: 4px;"> ｜ <a href="https://huggingface.co/MiniMaxAI" target="_blank" style="margin: 2px;">（✅README）

### 57. agent-router

- **仓库**：https://github.com/theagentrouter/agent-router ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 2.5k
- **最近更新**：2026-11-28（21 天前，活跃）
- **状态**：活跃
- **能力点**：C6 ｜ **归属**：C · 模型服务能力
- **项目详情**：Manages Unified Access to Generative AI Services built on Envoy Gateway
- **核心能力特点**：能力拆解：C6 多供应商路由/预算/降级：基于 Envoy Gateway 的生成式 AI 统一接入与管理｜吸收路径：🅱
- **开发环境**：go modules ｜ **版本要求**：Go ≥1.27.3（✅实测（仓库 go.mod））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：`github.com/Azure/azure-sdk-for-go/sdk/azcore`、`github.com/Azure/azure-sdk-for-go/sdk/azidentity`、`github.com/a8m/envsubst`、`github.com/alecthomas/kong`、`github.com/andybalholm/brotli`、`github.com/anthropics/anthropic-sdk-go`、`github.com/aws/aws-sdk-go-v2`、`github.com/aws/aws-sdk-go-v2/aws/protocol/eventstream`、`github.com/aws/aws-sdk-go-v2/config`、`github.com/aws/aws-sdk-go-v2/service/sts`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 aigw、chat-completion、completion、create-embeddings、embeddings）；README 佐证：OPENAI_API_KEY=sk-your-key aigw run；README 佐证：OPENAI_API_KEY=sk-your-key aigw run（✅README + ✅实测（仓库 compose 文件））

### 58. MiMo

- **仓库**：https://github.com/XiaomiMiMo/MiMo ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 2.4k（较 11-20 +5）
- **最近更新**：2026-10-29（51 天前）
- **状态**：活跃
- **能力点**：C5 ｜ **归属**：C · 模型服务能力
- **项目详情**：MiMo: Unlocking the Reasoning Potential of Language Model – From Pretraining to Posttraining
- **核心能力特点**：能力拆解：C5 推理小模型｜吸收路径：🅱🇨🇳
- **开发环境**：推理框架侧（vLLM / SGLang / transformers）+ 权重文件（不在本仓库） ｜ **版本要求**：未检出（权重与模型发布类：仓库主体是权重/模型发布；运行前提在推理框架与权重版本（vLLM/transformers + 权重文件），不在仓库内声明版本下限；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：权重与模型发布类）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：<a href="https://huggingface.co/XiaomiMiMo" target="_blank">🤗 HuggingFace</a> ｜ Models are available at https://huggingface.co/XiaomiMiMo（https://huggingface.co/XiaomiMiMo） and https://www.modelscope.cn/organization/XiaomiMiMo（https://www.modelscope.cn/organization/XiaomiMiMo）；README 佐证：<a href="https://huggingface.co/XiaomiMiMo" target="_blank">🤗 HuggingFace</a> ｜ Models are available at https://huggingface.co/XiaomiMiMo（https://huggingface.co/XiaomiMiMo） and https://www.modelscope.cn/organization/XiaomiMiMo（https://www.modelscope.cn/organization/XiaomiMiMo）（✅README）

### 59. GoModel

- **仓库**：https://github.com/ENTERPILOT/GoModel ｜ **许可**：MIT ｜ **星标**：⭐ 1.3k
- **最近更新**：2026-11-27（22 天前，活跃）
- **状态**：活跃
- **能力点**：C6 ｜ **归属**：C · 模型服务能力
- **项目详情**：AI gateway / AI control plane / AI proxy written in Go. Unified OpenAI-compatible and Anthropic-compatible API for OpenAI, Anthropic, Gemini, Groq, xAI, Ollama, vLLM and more. A LiteLLM alternative wi
- **核心能力特点**：能力拆解：C6 多供应商路由/预算/降级：Go 写的 AI 网关 / 控制平面（统一 OpenAI 兼容接口）｜吸收路径：🅱
- **开发环境**：go modules ｜ **版本要求**：Go ≥1.27.4（✅实测（仓库 go.mod））
- **运行环境 · 系统平台**：Linux、Windows、macOS、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`github.com/aws/aws-sdk-go-v2`、`github.com/aws/aws-sdk-go-v2/config`、`github.com/aws/aws-sdk-go-v2/credentials`、`github.com/aws/aws-sdk-go-v2/feature/ec2/imds`、`github.com/aws/aws-sdk-go-v2/service/bedrock`、`github.com/aws/aws-sdk-go-v2/service/bedrockruntime`、`github.com/aws/smithy-go`、`github.com/cespare/xxhash/v2`、`github.com/coder/websocket`、`github.com/goccy/go-json`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 adminer、gomodel、gomodel_data、mongodb、mongodb_data）；README 佐证：docker run --rm -p 8080:8080 \ ｜ macOS / Linux**；需配置 API Key/环境变量；README 佐证：docker run --rm -p 8080:8080 \ ｜ macOS / Linux**（✅README + ✅实测（仓库 compose 文件） + 📘文档）

### 60. GPTQModel

- **仓库**：https://github.com/ModelCloud/GPTQModel ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 1.3k（较 11-20 +7）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：C4 ｜ **归属**：C · 模型服务能力
- **项目详情**：LLM model quantization (compression) toolkit with HW acceleration support for Nvidia CUDA, AMD ROCm, Intel XPU, Tenstorrent, Huawei Ascent NPU, and Intel/AMD/Apple CPU via HF, vLLM, and SGLang.
- **核心能力特点**：能力拆解：C4｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.13（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、CUDA、CUDA/ROCm、Windows（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`accelerate`、`datasets`、`defuser`、`device-smi`、`filelock`、`jinja2`、`logbar`、`ninja`、CUDA/ROCm 加速环境（✅实测（PyPI requires_dist） + 📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 nvidia/cuda:13.2.1-devel-ubuntu24.04@sha256:0e1f7b8e96fa9ec5e36d4709a38c62df7b5665977446081811c12b8234d874bf）；镜像含 CUDA 运行时；README 佐证：<p align="center"><strong>An extensible platform for LLM quantization.</strong><br>Compress, evaluate, and run models across supported GPUs, accelerators, and CPUs.</p> ｜ <a href="https://huggingface.co/models?search=gptq">；PyPI 官方包 gptqmodel 7.12.2（pip/uv 安装）；README 佐证：<p align="center"><strong>An extensible platform for LLM quantization.</strong><br>Compress, evaluate, and run models across supported GPUs, accelerators, and CPUs.</p> ｜ <a href="https://huggingface.co/models?search=gptq">（✅README + ✅实测（Dockerfile） + ✅实测（PyPI） + ✅实测（仓库 Dockerfile））

### 61. KIVI

- **仓库**：https://github.com/jy-yuan/KIVI ｜ **许可**：MIT ｜ **星标**：⭐ 446
- **最近更新**：2025-11-20（394 天前，停更风险）
- **状态**：停更394天
- **能力点**：C2 C4 ｜ **归属**：C · 模型服务能力
- **项目详情**：[ICML 2024] KIVI: A Tuning-Free Asymmetric 2bit Quantization for KV Cache
- **核心能力特点**：能力拆解：C4 模型量化：免调优的非对称低位量化：对键和值采用不同粒度量化，在极低比特下保持长上下文质量，并兼容主流模型族与推理框架。 / C2 前缀缓存复用（⚠️ 2025-11 后停更）｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 62. awesome-ai-gateways

- **仓库**：https://github.com/ai-gateways/awesome-ai-gateways ｜ **许可**：CC0-1.0 ｜ **星标**：⭐ 48
- **最近更新**：2026-11-19（30 天前，活跃）
- **状态**：活跃
- **能力点**：A2 C6 K4 ｜ **归属**：C · 模型服务能力
- **项目详情**：Awesome AI gateways: open source and commercial LLM gateways, MCP gateways, agent (A2A) gateways, model routers, specs, and guides.
- **核心能力特点**：能力拆解：C6 多供应商路由/预算/降级：AI 网关生态目录（开源与商业网关、MCP 网关、A2A 网关）/ K4 生态导航｜吸收路径：🅱
- **开发环境**：（仓库无语言元数据，以官方仓库声明为准） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux、Kubernetes（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：Cloud and Platform AI Gateways（#cloud-and-platform-ai-gateways） ｜ Obot（https://github.com/obot-platform/obot） - Self-hosted AI governance platform with MCP and LLM gateways, MCP and skills registries, and isolated hosting for MCP servers (MIT, Go).；需配置 API Key/环境变量；README 佐证：Cloud and Platform AI Gateways（#cloud-and-platform-ai-gateways） ｜ Obot（https://github.com/obot-platform/obot） - Self-hosted AI governance platform with MCP and LLM gateways, MCP and skills registries, and isolated hosting for MCP servers (MIT, Go).（✅README + 📘文档）

<a id="grp-embed"></a>
## Embedding/Rerank 与视觉理解模型（32 项）

> 「把非文本变成可检索向量」的一类：中文 Embedding/Rerank 与视觉理解、GUI Grounding 模型。对应《能力索引》**能力编号 C8 中文 Embedding/Rerank、C9 视觉理解/GUI Grounding**。**选型要点**：中文检索效果优先看 BGE / GTE 一族的召回与重排配对；GUI Agent 侧看 Qwen-VL / UI-TARS 一类能出坐标的模型。

### 1. screenshot-to-code

- **仓库**：https://github.com/abi/screenshot-to-code ｜ **许可**：MIT ｜ **星标**：⭐ 81.4k（较 11-20 +149）
- **最近更新**：2026-11-15（34 天前）
- **状态**：活跃
- **能力点**：C9 ｜ **归属**：C · 模型服务能力
- **项目详情**：Drop in a screenshot and convert it to clean code (HTML/Tailwind/React/Vue)
- **核心能力特点**：能力拆解：C9 截图→代码｜吸收路径：🅱
- **开发环境**：Node.js + npm/pnpm ｜ **版本要求**：pnpm 10.32.1（✅实测（仓库 package.json packageManager））
- **运行环境 · 系统平台**：Linux、Windows、容器化（✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`python`、`fastapi`、`uvicorn`、`websockets`、`openai`、`python-dotenv`、`beautifulsoup4`、`httpx`、`pre-commit`、`anthropic`、`moviepy`、`pillow`（✅实测（仓库 package.json dependencies） + ✅实测（仓库 pyproject.toml））
- **运行环境 · 部署要求**：Docker Compose 编排（含 backend、frontend）；README 佐证：Running locally requires API keys and a backend/frontend setup. The app has a React/Vite frontend and a FastAPI backend. ｜ OPENAI_API_KEY | One of these three | GPT code-gen variants (GPT-5.5, GPT-5.4 Mini) |；需配置 API Key/环境变量；README 佐证：Running locally requires API keys and a backend/frontend setup. The app has a React/Vite frontend and a FastAPI backend. ｜ OPENAI_API_KEY | One of these three | GPT code-gen variants (GPT-5.5, GPT-5.4 Mini) |（✅README + ✅实测（仓库 compose 文件） + 📘文档）

### 2. CLIP

- **仓库**：https://github.com/openai/CLIP ｜ **许可**：MIT ｜ **星标**：⭐ 34.7k
- **最近更新**：2026-03-25（269 天前，停更风险）
- **状态**：停更269天
- **能力点**：C8 ｜ **归属**：C · 模型服务能力
- **项目详情**：CLIP (Contrastive Language-Image Pretraining), Predict the most relevant text snippet given an image
- **核心能力特点**：能力拆解：C8 中文 Embedding/Rerank：图文对比预训练模型CLIP官方仓：图像/文本双塔编码与余弦相似度零样本分类，encode_image/encode_text特征可直接用于跨模态检索与线性探针评估｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.8；依赖约束 pytorch=1.7.1、cudatoolkit=11.0（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、CUDA/ROCm（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`requirements.txt`、`#`、`ftfy`、`packaging`、`regex`、`tqdm`、`torch`、`torchvision`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：$ conda install --yes -c pytorch pytorch=1.7.1 torchvision cudatoolkit=11.0 ｜ $ pip install ftfy regex tqdm；README 佐证：$ conda install --yes -c pytorch pytorch=1.7.1 torchvision cudatoolkit=11.0 ｜ $ pip install ftfy regex tqdm（✅README）

### 3. open-lovable

- **仓库**：https://github.com/firecrawl/open-lovable ｜ **许可**：MIT ｜ **星标**：⭐ 29.1k
- **最近更新**：2026-10-09（71 天前）
- **状态**：活跃
- **能力点**：B6 C9 ｜ **归属**：C · 模型服务能力
- **项目详情**：🔥 Clone and recreate any website as a modern React app in seconds
- **核心能力特点**：能力拆解：C9 视觉理解/GUI Grounding：用对话生成前端应用的示例站：抓取目标站点的结构与样式，让模型产出可直接运行的 React 应用，附部署与密钥配置说明。 / B6 网页抓取→LLM 数据｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：`@ai-sdk/anthropic@^2.0.1`、`@ai-sdk/google@^2.0.4`、`@ai-sdk/groq@^2.0.0`、`@ai-sdk/openai@^2.0.4`、`@anthropic-ai/sdk@^0.57.0`、`@e2b/code-interpreter@^2.0.0`、`@mendable/firecrawl-js@^4.3.3`、`@radix-ui/react-accordion@^1.2.12`、`@radix-ui/react-alert-dialog@^1.1.15`、`@radix-ui/react-aspect-ratio@^1.1.7`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：pnpm install  # or npm install / yarn install ｜ FIRECRAWL_API_KEY=your_firecrawl_api_key    # https://firecrawl.dev；需配置 API Key/环境变量；README 佐证：pnpm install  # or npm install / yarn install ｜ FIRECRAWL_API_KEY=your_firecrawl_api_key    # https://firecrawl.dev（✅README + 📘文档）

### 4. MiniCPM-V

- **仓库**：https://github.com/OpenBMB/MiniCPM-V ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 27.2k
- **最近更新**：2026-11-09（40 天前）
- **状态**：活跃
- **能力点**：C9 ｜ **归属**：C · 模型服务能力
- **项目详情**：See, hear, and interact on your local devices.
- **核心能力特点**：能力拆解：C9 端侧 VLM 系列（看/听/交互，可端侧部署）｜吸收路径：🅱🇨🇳
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：`packaging`、`addict`、`editdistance`、`einops`、`fairscale`、`jsonlines`、`markdown2`、`matplotlib`、`more_itertools`、`nltk`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：Model Weights ｜ MiniCPM-V 4.7 is available in **35B-A3B and 1B** variants. Each row lists the model weights alongside its corresponding **DSpark speculative decoding heads**, available in **BF16 and GGUF**.；README 佐证：MiniCPM-V 4.7 is available in **35B-A3B and 1B** variants. Each row lists the model weights alongside its corresponding **DSpark speculative decoding heads**, available in **BF16 and GGUF**. ｜ The 1B int4 variant uses bitsandbytes; AWQ and GPTQ use W4A16 quantization. Quantized variants reduce memory usage; GGUF weights support CPU inference.（✅README）

### 5. OmniParser

- **仓库**：https://github.com/microsoft/OmniParser ｜ **许可**：CC-BY-4.0 ｜ **星标**：⭐ 25.7k
- **最近更新**：2026-11-25（24 天前，活跃）
- **状态**：活跃
- **能力点**：B4 C9 ｜ **归属**：C · 模型服务能力
- **项目详情**：A simple screen parsing tool towards pure vision based GUI agent
- **核心能力特点**：能力拆解：C9 视觉理解/GUI Grounding：屏幕解析工具：把界面截图拆成结构化控件与图标描述，供纯视觉代理精确定位点击区域，附带检测与描述模型权重。 / B4 桌面 GUI 操作｜吸收路径：🅰
- **开发环境**：Jupyter / Python 内核 ｜ **版本要求**：Python ≥3.9（参考下限）；依赖约束 python==3.12（✅README（依赖版本约束））
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：conda create -n "omni" python==3.12 ｜ conda activate omni；README 佐证：conda create -n "omni" python==3.12 ｜ conda activate omni（✅README）

### 6. DeepSeek-OCR

- **仓库**：https://github.com/deepseek-ai/DeepSeek-OCR ｜ **许可**：MIT ｜ **星标**：⭐ 24.2k（较 11-20 +14）
- **最近更新**：2026-01-27（326 天前，停更风险）
- **状态**：停更326天 ｜ 研究档案型（权重在 HF/官方服务迭代，非退场） ｜ 专项来源 OCR
- **能力点**：C9 D1 ｜ **归属**：C · 模型服务能力
- **项目详情**：上下文光学压缩（Context optical compression）：把版面重排为语义 Reading 顺序的视觉 token，高压缩比、低算力
- **核心能力特点**：学术 PDF/扫描语料大规模转文本（LLM 训练数据管线）性价比标杆；社区衍生（WebUI、Rust 引擎）多；能力拆解：C9/D1 压缩式OCR；OCR 线已出到 DeepSeek-OCR-2（2026-02），新项目优先用 -2｜吸收路径：🅱
- **历史体检结论**：权重在 HuggingFace 迭代（已出 -2），本仓是发布说明
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python ≥3.9（参考下限）；依赖约束 python=3.12.9、torch==2.6.0、torchvision==0.21.0（✅README（依赖版本约束））
- **运行环境 · 系统平台**：Linux（📘文档）
- **运行环境 · 依赖项**：`transformers`、`tokenizers`、`PyMuPDF`、`img2pdf`、`einops`、`easydict`、`addict`、`Pillow`、`numpy`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：<a href="https://huggingface.co/deepseek-ai/DeepSeek-OCR" target="_blank"> ｜ <a href="https://huggingface.co/deepseek-ai/DeepSeek-OCR"><b>📥 Model Download</b></a> |；README 佐证：<a href="https://huggingface.co/deepseek-ai/DeepSeek-OCR" target="_blank"> ｜ <a href="https://huggingface.co/deepseek-ai/DeepSeek-OCR"><b>📥 Model Download</b></a> |（✅README）

### 7. Qwen3-VL

- **仓库**：https://github.com/QwenLM/Qwen3-VL ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 20.3k（较 11-20 +23）
- **最近更新**：2026-01-30（323 天前，停更风险）
- **状态**：停更323天 ｜ 研究档案型（权重在 HF/官方服务迭代，非退场）
- **能力点**：C9 ｜ **归属**：C · 模型服务能力
- **项目详情**：Qwen3-VL is the multimodal large language model series developed by Qwen team, Alibaba Cloud.
- **核心能力特点**：能力拆解：C9 视觉；视觉线随 Qwen3.8 系列演进，本仓库 2026-01 后无提交｜吸收路径：🅱
- **历史体检结论**：视觉线随 Qwen3.8 系列演进，本仓是发布说明
- **开发环境**：Jupyter / Python 内核 ｜ **版本要求**：Python ≥3.9（参考下限）；依赖约束 transformers>=4.57.0、qwen-vl-utils==0.0.14（✅README（依赖版本约束））
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：`gradio`、`gradio_client`、`transformers-stream-generator`、`git+https://github.com/huggingface/transformers.git@7aa888b7fa477d13153ffbfe107dfbd6c696014a`、`torch`、`torchvision`、`accelerate`、`vllm`、`transformers`、`qwen_vl_utils`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 vllm/vllm-openai:v0.11.0）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：2025.01.28: We have released the Qwen2.5-VL series（https://huggingface.co/Qwen）. For more details, please check our blog（https://qwenlm.github.io/blog/qwen2.5-vl/）! ｜ pip install "transformers>=4.57.0"；README 佐证：2025.01.28: We have released the Qwen2.5-VL series（https://huggingface.co/Qwen）. For more details, please check our blog（https://qwenlm.github.io/blog/qwen2.5-vl/）! ｜ pip install "transformers>=4.57.0"（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 8. Sentence Transformers

- **仓库**：https://github.com/huggingface/sentence-transformers ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 19.4k
- **最近更新**：2026-12-11（8 天前，活跃）
- **状态**：活跃
- **能力点**：C8 D3 ｜ **归属**：C · 模型服务能力
- **项目详情**：State-of-the-Art Embeddings, Retrieval, and Reranking
- **核心能力特点**：能力拆解：C8 中文 Embedding/Rerank：Embedding/Rerank训练与推理框架：SentenceTransformer、CrossEncoder、SparseEncoder与ColBERT式多向量四类模型统一API，15000+预训练模型即取即用，支持微调与ONNX、OpenVINO导出 / D3 混合检索+重排｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.10–3.14（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：We recommend **Python 3.10+**, **PyTorch 2.2+（https://pytorch.org/get-started/locally/）**, and **transformers v5.0+（https://github.com/huggingface/transformers）**. ｜ pip install -U sentence-transformers；README 佐证：We recommend **Python 3.10+**, **PyTorch 2.2+（https://pytorch.org/get-started/locally/）**, and **transformers v5.0+（https://github.com/huggingface/transformers）**. ｜ pip install -U sentence-transformers（✅README）

### 9. Janus

- **仓库**：https://github.com/deepseek-ai/Janus ｜ **许可**：MIT ｜ **星标**：⭐ 17.8k（较 11-20 +5）
- **最近更新**：2025-02-01（686 天前，停更风险）
- **状态**：停更686天 ｜ 研究档案型（权重在 HF/官方服务迭代，非退场）
- **能力点**：C9 ｜ **归属**：C · 模型服务能力
- **项目详情**：Janus-Series: Unified Multimodal Understanding and Generation Models
- **核心能力特点**：能力拆解：C9 理解+生成统一多模态；Janus-Pro 无官方 GitHub 仓库（2026-11 实测 404），社区仅有 ComfyUI 节点等复现｜吸收路径：🅱
- **历史体检结论**：权重在 HF 迭代（Pro 版仅 ComfyUI 节点复现，无官方仓）
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.8（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：`authors`、`license`、`urls`、`torch`、`transformers`、`timm`、`accelerate`、`sentencepiece`、`attrdict`、`einops`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：<a href="https://huggingface.co/deepseek-ai" target="_blank"> ｜ Huggingface；PyPI 官方包 janus 2.1.1（pip/uv 安装）；README 佐证：<a href="https://huggingface.co/deepseek-ai" target="_blank"> ｜ Janus-1.3B | 4096            | 🤗 Hugging Face（https://huggingface.co/deepseek-ai/Janus-1.3B） |（✅README + ✅实测（PyPI））

### 10. gensim

- **仓库**：https://github.com/piskvorky/gensim ｜ **许可**：LGPL-2.1 ｜ **星标**：⭐ 16.5k
- **最近更新**：2025-11-01（413 天前，停更风险）
- **状态**：停更413天
- **能力点**：C8 ｜ **归属**：C · 模型服务能力
- **项目详情**：Topic Modelling for Humans
- **核心能力特点**：能力拆解：C8 中文 Embedding/Rerank：经典主题建模与词向量库：word2vec、LDA、LSA、HDP等算法流式-out-of-core训练，支持超内存语料主题模型、文档相似度检索与分布式计算，现处稳定维护模式仅修不加（⚠️ 2025-11 后停更）｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.9–3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：All algorithms are **memory-independent** w.r.t. the corpus size ｜ (e.g. by installing gensim on a platform which lacks NumPy .whl distribution)；README 佐证：All algorithms are **memory-independent** w.r.t. the corpus size ｜ (e.g. by installing gensim on a platform which lacks NumPy .whl distribution)（✅README）

### 11. OpenCLIP

- **仓库**：https://github.com/mlfoundations/open_clip ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 14.3k
- **最近更新**：2026-12-11（8 天前，活跃）
- **状态**：活跃
- **能力点**：C8 ｜ **归属**：C · 模型服务能力
- **项目详情**：An open source implementation of CLIP.
- **核心能力特点**：能力拆解：C8 中文 Embedding/Rerank：CLIP开源复现与训练库：涵盖SigLIP、SigLIP2、PE、CLAP音频文本等系列，附LAION-2B、DataComp-1B训练配方与零样本评测，可加载官方CLIP权重并自训对比模型｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.10（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：CUDA/ROCm 加速环境（📘文档）
- **运行环境 · 部署要求**：README 佐证：Model cards with additional model specific details can be found on the Hugging Face Hub under the OpenCLIP library tag: https://huggingface.co/models?library=open_clip. ｜ pip install open_clip_torch；README 佐证：Model cards with additional model specific details can be found on the Hugging Face Hub under the OpenCLIP library tag: https://huggingface.co/models?library=open_clip. ｜ pip install open_clip_torch（✅README）

### 12. dinov2

- **仓库**：https://github.com/facebookresearch/dinov2 ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 13.6k
- **最近更新**：2026-11-05（44 天前）
- **状态**：活跃
- **能力点**：C9 H2 ｜ **归属**：C · 模型服务能力
- **项目详情**：PyTorch code and models for the DINOv2 self-supervised learning method.
- **核心能力特点**：能力拆解：C9 视觉理解/GUI Grounding：自监督视觉骨干：无需标注即可产出通用视觉特征，线性分类头就能迁移到检测、分割与检索等任务。 / H2 图像分割｜吸收路径：🅰
- **开发环境**：Jupyter / Python 内核 ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`black`、`flake8`、`pylint`、`mmcv-full`、`mmsegmentation`、`torch`、`torchvision`、`omegaconf`、`torchmetrics`、`fvcore`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：Model weights are released under the FAIR Noncommercial Research License. See LICENSE_XRAY_DINO_MODEL for additional details. ｜ conda env create -f conda.yaml；README 佐证：Model weights are released under the FAIR Noncommercial Research License. See LICENSE_XRAY_DINO_MODEL for additional details. ｜ conda env create -f conda.yaml（✅README）

### 13. draw-a-ui

- **仓库**：https://github.com/SawyerHood/draw-a-ui ｜ **许可**：MIT ｜ **星标**：⭐ 13.6k
- **最近更新**：2025-07-26（511 天前，停更风险）
- **状态**：停更511天
- **能力点**：C9 ｜ **归属**：C · 模型服务能力
- **项目详情**：Draw a mockup and generate html for it
- **核心能力特点**：能力拆解：C9 视觉理解/GUI Grounding：tldraw 手绘线框图→画布 SVG 转 PNG→送 GPT-4 Vision 生成带 Tailwind 的单文件 HTML；手绘草图到可运行页面的最小管线示范，截图转代码思路可借鉴。（⚠️ 2025-07 后停更）｜吸收路径：🅳读源码
- **开发环境**：Node.js + npm/pnpm（npm 包 draw-a-ui） ｜ **版本要求**：Node.js >=18.0.0（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`@tldraw/tldraw@2.0.0-alpha.17`、`canvas-size@^1.2.6`、`next@^14.2.3`、`openai@^4.47.1`、`prismjs@^1.29.0`、`react@^18.3.1`、`react-dom@^18.3.1`、`@types/canvas-size`、`@types/node`、`@types/prismjs`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：This is a Next.js app. To get started run the following commands in the root directory of the project. You will need an OpenAI API key with access to the GPT-4 Vision API. ｜ echo "OPENAI_API_KEY=sk-your-key" > .env.local；需配置 API Key/环境变量；README 佐证：This is a Next.js app. To get started run the following commands in the root directory of the project. You will need an OpenAI API key with access to the GPT-4 Vision API. ｜ echo "OPENAI_API_KEY=sk-your-key" > .env.local（✅README + 📘文档）

### 14. vision_transformer

- **仓库**：https://github.com/google-research/vision_transformer ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 12.8k
- **最近更新**：2026-10-01（79 天前）
- **状态**：活跃
- **能力点**：C9 ｜ **归属**：C · 模型服务能力
- **项目详情**：C9 视觉理解/GUI Grounding：ViT 与 MLP-Mixer 官方实现：JAX/Flax 微调代码与 ImageNet、ImageNet-21k 预训练权重，配逐步讲解 Colab，timm 可直接加载其 5 万+检查点，视觉骨干模型选型与复现参考
- **核心能力特点**：能力拆解：C9 视觉理解/GUI Grounding：ViT 与 MLP-Mixer 官方实现：JAX/Flax 微调代码与 ImageNet、ImageNet-21k 预训练权重，配逐步讲解 Colab，timm 可直接加载其 5 万+检查点，视觉骨干模型选型与复现参考｜吸收路径：🅳读源码
- **开发环境**：Jupyter / Python 内核 ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 15. FlagEmbedding

- **仓库**：https://github.com/FlagOpen/FlagEmbedding ｜ **许可**：MIT ｜ **星标**：⭐ 12.4k（较 11-20 +11）
- **最近更新**：2026-10-27（53 天前）
- **状态**：专项来源 RAG
- **能力点**：C8 ｜ **归属**：C · 模型服务能力
- **项目详情**：BGE / BGE-M3（稠密+稀疏+多向量三合一）、bge-reranker 系列与训练脚本
- **核心能力特点**：中文检索默认起手式；自训/微调路径清晰，与任何向量库配合；能力拆解：C8 BGE｜吸收路径：🅰🇨🇳
- **开发环境**：pip / uv / conda（PyPI 包 `flagembedding`） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`torch>=1.6.0`、`transformers>=4.44.2,<6.0.0`、`datasets>=2.19.0`、`accelerate>=0.20.1`、`sentence_transformers`、`peft`、`ir-datasets`、`sentencepiece`、`protobuf`、`FlagEmbedding`、`accelerate`、`datasets`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：<a href="https://huggingface.co/collections/BAAI/bge-66797a74476eb1f085c7446d"> ｜ <a href="https://huggingface.co/C-MTEB">；PyPI 官方包 flagembedding 1.4.2（pip/uv 安装）；README 佐证：<a href="https://huggingface.co/collections/BAAI/bge-66797a74476eb1f085c7446d"> ｜ <a href="https://huggingface.co/C-MTEB">（✅README + ✅实测（PyPI））

### 16. dinov3

- **仓库**：https://github.com/facebookresearch/dinov3 ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 11.9k
- **最近更新**：2026-11-02（47 天前）
- **状态**：活跃
- **能力点**：C9 H2 ｜ **归属**：C · 模型服务能力
- **项目详情**：Reference PyTorch implementation and models for DINOv3
- **核心能力特点**：能力拆解：C9 视觉理解/GUI Grounding：新一代自监督视觉骨干：支持高分辨率密集特征与卫星、医学等专用变体，附蒸馏与线性探针代码。 / H2 图像分割｜吸收路径：🅰
- **开发环境**：Jupyter / Python 内核 ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：CUDA/ROCm 加速环境（📘文档）
- **运行环境 · 部署要求**：README 佐证：Pretrained backbones (via Hugging Face Transformers（https://huggingface.co/docs/transformers/）) ｜ url = "https://huggingface.co/datasets/huggingface/documentation-images/resolve/main/pipeline-cat-chonk.jpeg"；README 佐证：Pretrained backbones (via Hugging Face Transformers（https://huggingface.co/docs/transformers/）) ｜ url = "https://huggingface.co/datasets/huggingface/documentation-images/resolve/main/pipeline-cat-chonk.jpeg"（✅README）

### 17. Chinese-BERT-wwm

- **仓库**：https://github.com/ymcui/Chinese-BERT-wwm ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 10.2k
- **最近更新**：2026-04-19（244 天前，停更风险）
- **状态**：停更244天
- **能力点**：C8 ｜ **归属**：C · 模型服务能力
- **项目详情**：Pre-Training with Whole Word Masking for Chinese BERT（中文BERT-wwm系列模型）
- **核心能力特点**：能力拆解：C8 中文 Embedding/Rerank：中文全词Mask预训练模型系列：BERT-wwm、RoBERTa-wwm-ext、RBT3小模型等，附全词Mask样本构造方法与transformers快速加载，中文编码器基座权重｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python ≥3.9（参考下限）；依赖约束 pwd=5a57（✅README（依赖版本约束））
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：2021/1/27 所有模型已支持TensorFlow 2，请通过transformers库进行调用或下载。https://huggingface.co/hfl ｜ 2019/12/19 本目录发布的模型已接入Huggingface-Transformers（https://github.com/huggingface/transformers），查看快速加载（#快速加载）；README 佐证：2021/1/27 所有模型已支持TensorFlow 2，请通过transformers库进行调用或下载。https://huggingface.co/hfl ｜ 2019/12/19 本目录发布的模型已接入Huggingface-Transformers（https://github.com/huggingface/transformers），查看快速加载（#快速加载）（✅README）

### 18. InternVL

- **仓库**：https://github.com/OpenGVLab/InternVL ｜ **许可**：MIT ｜ **星标**：⭐ 10.2k（较 11-20 -1）
- **最近更新**：2025-09-22（453 天前，停更风险）
- **状态**：停更453天 ｜ 专项来源 OCR
- **能力点**：C9 ｜ **归属**：C · 模型服务能力
- **项目详情**：通用多模态大模型家族，OCR/文档解析为其一项能力（配合提示词与 grounding）
- **核心能力特点**："什么都要一点"的兜底方案：版面异常、需要解释性回答的文档；纯 OCR 精度不如专用模型；能力拆解：C9；2025-09 后无提交，视觉底座主力已转向 Qwen3.8-VL / MiniCPM-V 等更新线｜吸收路径：🅱🇨🇳
- **开发环境**：推理框架侧（vLLM / SGLang / transformers）+ 权重文件（不在本仓库） ｜ **版本要求**：未检出（权重与模型发布类：仓库主体是权重/模型发布；运行前提在推理框架与权重版本（vLLM/transformers + 权重文件），不在仓库内声明版本下限；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：权重与模型发布类）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：!image/jpg（https://huggingface.co/OpenGVLab/InternVL3_5-241B-A28B/resolve/main/images/performance.jpg） ｜ 2024/05/30: We release ShareGPT-4o（https://sharegpt4o.github.io/）, a large-scale dataset that we plan to open-source with 200K images, 10K videos, and 10K audios with detailed descriptions.；README 佐证：!image/jpg（https://huggingface.co/OpenGVLab/InternVL3_5-241B-A28B/resolve/main/images/performance.jpg） ｜ 2024/05/30: We release ShareGPT-4o（https://sharegpt4o.github.io/）, a large-scale dataset that we plan to open-source with 200K images, 10K videos, and 10K audios with detailed descriptions.（✅README）

### 19. ml-ferret

- **仓库**：https://github.com/apple-aiml-research/ml-ferret ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 8.6k
- **最近更新**：2026-09-11（99 天前）
- **状态**：活跃
- **能力点**：B4 C9 ｜ **归属**：C · 模型服务能力
- **项目详情**：C9 视觉理解/GUI Grounding：指代与定位多模态模型：用混合区域表示与空间感知采样器，支持任意粒度指代并输出对应区域，附指令微调数据集。 / B4 桌面 GUI 操作
- **核心能力特点**：能力拆解：C9 视觉理解/GUI Grounding：指代与定位多模态模型：用混合区域表示与空间感知采样器，支持任意粒度指代并输出对应区域，附指令微调数据集。 / B4 桌面 GUI 操作｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python ≥3.9（参考下限）；依赖约束 python=3.10、protobuf==3.20.0（✅README（依赖版本约束））
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：CUDA/ROCm 加速环境（📘文档）
- **运行环境 · 部署要求**：README 佐证：conda create -n ferret python=3.10 -y ｜ conda activate ferret；README 佐证：conda create -n ferret python=3.10 -y ｜ conda activate ferret（✅README）

### 20. sqlite-vec

- **仓库**：https://github.com/asg017/sqlite-vec ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 8.3k（较 11-20 +13）
- **最近更新**：2026-05-18（215 天前，停更风险）
- **状态**：停更215天
- **能力点**：C8 M6 ｜ **归属**：C · 模型服务能力
- **项目详情**：A vector search SQLite extension that runs anywhere!
- **核心能力特点**：能力拆解：C8/M6 SQLite 向量检索｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：macOS、Linux、Windows、Android、iOS、浏览器/Web（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`annotated-types`、`anyio`、`asgiref`、`attrs`、`backoff`、`bcrypt`、`build`、`cachetools`、`certifi`、`charset-normalizer`、`chroma-hnswlib`、`chromadb`（✅实测（仓库 Cargo.toml） + ✅实测（仓库 go.mod） + ✅实测（仓库 package.json dependencies） + ✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：(Linux/MacOS/Windows, in the browser with WASM, Raspberry Pis, etc.)；README 佐证：(Linux/MacOS/Windows, in the browser with WASM, Raspberry Pis, etc.)（✅README）

### 21. GOT-OCR2.0

- **仓库**：https://github.com/Ucas-HaoranWei/GOT-OCR2.0 ｜ **许可**：未声明 ｜ **星标**：⭐ 8.2k（较 11-20 -3）
- **最近更新**：2025-02-10（677 天前，停更风险）
- **状态**：停更677天 ｜ 研究档案型（权重在 HF/官方服务迭代，非退场） ｜ 专项来源 OCR
- **能力点**：C9 ｜ **归属**：C · 模型服务能力
- **项目详情**："通用 OCR 理论 2.0"开创者：360M 单模型端到端输出文本+公式+表格+乐谱+图示，支持 LLM 指令式排版/识别
- **核心能力特点**：论文复现与轻量端到端识别的经典基线，社区微调极多；无 License，商用需自证合规；能力拆解：C9｜吸收路径：🅱🇨🇳
- **历史体检结论**：权重在 HF 迭代，本仓是发布说明
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python ≥3.9（参考下限）；依赖约束 python=3.10、NPROC_PER_NODE=4（✅README（依赖版本约束））
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：`requests", "sentencepiece", "tokenizers>`、`shortuuid", "httpx`、`deepspeed`、`peft`、`tiktoken`、`accelerate`、`transformers`、`bitsandbytes`、`scikit-learn`、`sentencepiece`、`einops`（✅实测（仓库 pyproject.toml））
- **运行环境 · 部署要求**：README 佐证：Online demo（https://huggingface.co/spaces/Tonic/GOT-OCR） ~ contributor: @Joseph Pollack（https://huggingface.co/Tonic） ｜ conda create -n got python=3.10 -y；README 佐证：Online demo（https://huggingface.co/spaces/Tonic/GOT-OCR） ~ contributor: @Joseph Pollack（https://huggingface.co/Tonic） ｜ conda create -n got python=3.10 -y（✅README）

### 22. BERTopic

- **仓库**：https://github.com/MaartenGr/BERTopic ｜ **许可**：MIT ｜ **星标**：⭐ 8.0k
- **最近更新**：2026-12-06（13 天前，活跃）
- **状态**：活跃
- **能力点**：C8 ｜ **归属**：C · 模型服务能力
- **项目详情**：Leveraging BERT and c-TF-IDF to create easily interpretable topics.
- **核心能力特点**：能力拆解：C8 中文 Embedding/Rerank：BERT主题建模库：句向量聚类+c-TF-IDF类主题表示，支持引导/监督/半监督/层级/动态/增量/多模态与LLM精炼主题等变体，embedding后端可换，主题可解释性好｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.10–3.14（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Windows（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：pip install bertopic ｜ pip install bertopic[flair,gensim,spacy,use]；README 佐证：pip install bertopic ｜ pip install bertopic[flair,gensim,spacy,use]（✅README）

### 23. ml-fastvlm

- **仓库**：https://github.com/apple-aiml-research/ml-fastvlm ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 7.5k
- **最近更新**：2026-09-11（99 天前）
- **状态**：活跃
- **能力点**：C9 M5 ｜ **归属**：C · 模型服务能力
- **项目详情**：This repository contains the official implementation of "FastVLM: Efficient Vision Encoding for Vision Language Models" - CVPR 2025
- **核心能力特点**：能力拆解：C9 视觉理解/GUI Grounding：高效视觉编码器：用混合卷积结构显著减少视觉 token 与首字延迟，小档模型可在移动端实时运行。 / M5 移动专用模型｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python ≥3.9（参考下限）；依赖约束 python=3.10（✅README（依赖版本约束））
- **运行环境 · 系统平台**：iOS（📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：Demo iOS app to demonstrate the performance of our model on a mobile device. ｜ conda create -n fastvlm python=3.10；README 佐证：Demo iOS app to demonstrate the performance of our model on a mobile device. ｜ conda create -n fastvlm python=3.10（✅README）

### 24. GloVe

- **仓库**：https://github.com/stanfordnlp/GloVe ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 7.2k
- **最近更新**：2025-07-27（510 天前，停更风险）
- **状态**：停更510天
- **能力点**：C8 ｜ **归属**：C · 模型服务能力
- **项目详情**：Software in C and data files for the popular GloVe model for distributed word representations, a.k.a. word vectors or embeddings
- **核心能力特点**：能力拆解：C8 中文 Embedding/Rerank：GloVe词向量官方实现与预训练向量：共现统计+全局向量目标的C语言训练代码，提供CommonCrawl、Wikipedia等2024新版向量与自训语料管线，经典静态词向量基线（⚠️ 2025-07 后停更）｜吸收路径：🅰
- **开发环境**：Make / CMake + C 编译器 ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 25. pytorch-metric-learning

- **仓库**：https://github.com/KevinMusgrave/pytorch-metric-learning ｜ **许可**：MIT ｜ **星标**：⭐ 6.3k
- **最近更新**：2026-12-04（15 天前，活跃）
- **状态**：活跃
- **能力点**：C8 J3 ｜ **归属**：C · 模型服务能力
- **项目详情**：Train and evaluate embeddings for similarity search with PyTorch. Includes contrastive losses, hard example mining, samplers, and retrieval metrics.
- **核心能力特点**：能力拆解：C8 中文 Embedding/Rerank：度量学习训练库：可组合的对比损失、难例挖掘器、距离/归约器与采样器，用于嵌入检索、聚类、识别训练，Faiss检索后端与NMI/AMI聚类指标可选装，组件文档附论文出处 / J3 深度学习基础框架 / 算子｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.12（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`license-files`、`authors`、`keywords`、`classifiers`、`numpy`、`torch`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：uv pip install pytorch-metric-learning ｜ pip install pytorch-metric-learning；README 佐证：uv pip install pytorch-metric-learning ｜ pip install pytorch-metric-learning（✅README）

### 26. fara

- **仓库**：https://github.com/microsoft/fara ｜ **许可**：MIT ｜ **星标**：⭐ 6.3k
- **最近更新**：2026-09-22（88 天前）
- **状态**：活跃
- **能力点**：B4 C9 ｜ **归属**：C · 模型服务能力
- **项目详情**：Fara1.5 – A family of frontier computer use agent models
- **核心能力特点**：能力拆解：C9 视觉理解/GUI Grounding：微软开源的计算机操作模型家族：四十亿到两百七十亿三档权重可下载并可托管，网页操作与长程任务评测刷新同参数量级成绩。 / B4 桌面 GUI 操作｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Windows、Linux（📘文档）
- **运行环境 · 依赖项**：CUDA/ROCm 加速环境（📘文档）
- **运行环境 · 部署要求**：README 佐证：microsoft/WebTailBench（https://huggingface.co/datasets/microsoft/WebTailBench） ｜ **2026-04-19** — Released **CUAVerifierBench（https://huggingface.co/datasets/microsoft/CUAVerifierBench）**,；需配置 API Key/环境变量；README 佐证：microsoft/WebTailBench（https://huggingface.co/datasets/microsoft/WebTailBench） ｜ **2026-04-19** — Released **CUAVerifierBench（https://huggingface.co/datasets/microsoft/CUAVerifierBench）**,（✅README + 📘文档）

### 27. Chinese-CLIP

- **仓库**：https://github.com/OFA-Sys/Chinese-CLIP ｜ **许可**：MIT ｜ **星标**：⭐ 6.1k
- **最近更新**：2026-03-31（263 天前，停更风险）
- **状态**：停更263天
- **能力点**：C8 D3 ｜ **归属**：C · 模型服务能力
- **项目详情**：Chinese version of CLIP which achieves Chinese cross-modal retrieval and representation generation.
- **核心能力特点**：能力拆解：C8 中文 Embedding/Rerank：中文 CLIP：用约两亿中文图文对训练，支持图文相似度、跨模态检索与零样本图像分类，并提供 ONNX/TensorRT 部署。 / D3 混合检索+重排｜吸收路径：🅱
- **开发环境**：Jupyter / Python 内核 ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：命令行工具（✅实测（GitHub topics））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 28. VLM-R1

- **仓库**：https://github.com/om-ai-lab/VLM-R1 ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 6.0k
- **最近更新**：2026-07-07（165 天前）
- **状态**：活跃
- **能力点**：C9 H1 ｜ **归属**：C · 模型服务能力
- **项目详情**：Solve Visual Understanding with Reinforced VLMs
- **核心能力特点**：能力拆解：C9 视觉理解/GUI Grounding：R1 风格视觉语言模型：用强化学习提升指代理解与开放词表检测，公开权重、数据与评测，强调稳定性和泛化。 / H1 目标检测 / 开放词汇检测｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 29. text-embeddings-inference

- **仓库**：https://github.com/huggingface/text-embeddings-inference ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 5.2k
- **最近更新**：2026-12-08（11 天前，活跃）
- **状态**：活跃
- **能力点**：C1 C8 ｜ **归属**：C · 模型服务能力
- **项目详情**：A blazing fast inference solution for text embeddings models
- **核心能力特点**：能力拆解：C8 中文 Embedding/Rerank：Rust 实现的文本 Embedding/Rerank 服务化工具箱：token 级动态 batching、FlashAttention 加速、Safetensors/ONNX 权重加载，支持 BGE、GTE、Qwen3-Embedding 等主流模型及 bge-reranker 重排，Docker 小镜像快速启动，带 Prometheu / C1 高…｜吸收路径：🅱
- **开发环境**：cargo（Rust 工具链） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 30. vjepa2

- **仓库**：https://github.com/facebookresearch/vjepa2 ｜ **许可**：MIT ｜ **星标**：⭐ 5.0k
- **最近更新**：2026-10-29（51 天前）
- **状态**：活跃
- **能力点**：C9 G1 ｜ **归属**：C · 模型服务能力
- **项目详情**：PyTorch code and models for VJEPA2 self-supervised learning from video.
- **核心能力特点**：能力拆解：C9 视觉理解/GUI Grounding：Meta FAIR 自监督视频表征模型 V-JEPA 2 系列（ViT-L/H/g，最大 1B）：掩码潜在特征预测预训练，动作理解与预测达 SOTA；AC 版本经少量机器人数据后训练成动作条件世界模型，可从图像目标规划机械臂抓取，含权重与预训练代码。 / G1 机器人操作 VLA 模型（Vision-Language-Action）｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 31. agent-vision-toolkit

- **仓库**：https://github.com/Anionex/agent-vision-toolkit ｜ **许可**：MIT ｜ **星标**：⭐ 1.3k
- **最近更新**：2026-12-17（2 天前，活跃）
- **状态**：活跃
- **能力点**：B8 C9 F12 ｜ **归属**：C · 模型服务能力
- **项目详情**：为纯文本模型"看图“设计更好的视觉工具箱和技能，支持多图理解，图片问答，前端UI还原、GUI 自动化等，并可选无缝接入多个主流agent，直接识别粘贴图片｜ A vision toolkit and skill designed for text-only llms — image Q&A, long-screenshot OCR, frontend UI restoration, and GUI automation, with optional seamless integration for Codex, Claude Code, Pi, Oh My Pi, and OpenCode
- **核心能力特点**：能力拆解：C9 视觉理解/GUI Grounding：给纯文本模型补视觉能力的工具箱+Skill：图片问答、长截图 OCR、前端 UI 还原、GUI 自动化，含本地透明代理与单文件插件接入 Codex/Claude Code/OpenCode。 / F12 技能包/插件生态 / B8 文件→Markdown｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 32. Molmo

- **仓库**：https://github.com/allenai/molmo ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 947（较 11-20 +1）
- **最近更新**：2024-12-12（737 天前，停更风险）
- **状态**：停更737天 ｜ 研究档案型（权重在 HF/官方服务迭代，非退场）
- **能力点**：C9 ｜ **归属**：C · 模型服务能力
- **项目详情**：Code for the Molmo Vision-Language Model
- **核心能力特点**：能力拆解：C9 开放数据 VLM（PixMo 数据集）｜吸收路径：🅳
- **历史体检结论**：权重在 HF 迭代，本仓是发布说明
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.10（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：`dynamic`、`authors`、`license`、`absl-py`、`cached_property`、`fiddle`、`numpy`、`torch`、`torchvision`、`omegaconf`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：<a href="https://huggingface.co/collections/allenai/molmo-66f379e6fe3b8ef090a8ca19"> ｜ <a href="https://huggingface.co/collections/allenai/pixmo-674746ea613028006285687b">；README 佐证：<a href="https://huggingface.co/collections/allenai/molmo-66f379e6fe3b8ef090a8ca19"> ｜ <a href="https://huggingface.co/collections/allenai/pixmo-674746ea613028006285687b">（✅README）
