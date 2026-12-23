# 能力方向 M. 移动端能力（M1-M9）

> 端侧推理引擎、移动 App、手机 GUI Agent、端侧语音、移动架构/集成、浏览器端 WebGPU、隐私生态/相册/家庭语音、车载与 TinyML。机制拆解见原《移动端专项》。

> **收录 94 个项目** ｜ 归属本方向的能力编号：M1、M2、M3、M4、M5、M6、M7、M8、M9 ｜ 数据快照：**2026-12-14（主体）+ 2026-12-18（144 条扩容）+ 2026-12-19（5 条 AgentHarness 扩容）**（GitHub API 实测刷新）

> 本文档是本方向的**唯一权威清单**：每个项目逐项给出仓库地址、最近更新日期、项目详情、核心能力特点，以及开发环境与运行环境（版本要求 / 系统平台 / 依赖项 / 部署要求）。总导航只做索引，不重复项目明细。

**证据标记**：✅实测＝本次由 GitHub API / PyPI / npm / Go proxy / crates.io 实取；✅README＝实抓仓库 README 提取；📘文档＝本地源文档明示；🔶推断＝按主语言生态或项目形态给出的**参考下限**，非官方声明，落地前请以官方 README 为准。

## 📑 目录

> 本文按 **分组**组织；下方分组名可点击直达对应分组（条目数为该分组项目数）。

- [方向性结论](#sec-conclusion)
- [本方向能力点](#sec-caps)
- [⚖ 选型与落地风险](#sec-selection)
- **项目清单**
    - [端侧推理引擎与浏览器端推理（22 项）](#grp-engine)
    - [移动应用与手机 GUI Agent（38 项）](#grp-app)
    - [端侧语音与隐私生态（19 项）](#grp-voice)
    - [移动 SDK、车载与 TinyML（15 项）](#grp-sdk)

<a id="sec-conclusion"></a>
## 方向性结论

> 以下结论是**跨项目的横向技术脉络**（早期体检沉淀的判断 + 2026-11-27 按当前分组口径补齐），**按当前分组口径落到本方向**，说明同一批项目之间的关系（此前只作为孤立条目存在）。

**端侧推理的三条路线与各自的硬件前提**

> 移动端的推理部署按**硬件前提**分三条，混用会踩坑：**① 原生运行时**（llama.cpp / ncnn / MNN / ExecuTorch / CoreML，能力编号 M1）——依赖 NPU/GPU 厂商 SDK 与自己的编译链；**② 浏览器端**（WebLLM / transformers.js / wllama / diffusers.js，M7）——依赖浏览器 WebGPU，**iOS Safari 与旧安卓机支持度差异极大**；**③ 嵌入式 TinyML**（uTensor / TinyMaix / emlearn / CMSIS-NN，M9）——受 MCU 内存与算力约束，模型必须重训/量化到 KB 级。**选型要点**：先确认目标机型的加速后端再选框架；浏览器端方案必须做真机降级预案。

**手机 GUI Agent 与端侧语音：移动端特有的两块**

> M3 手机 GUI Agent（MobileAgent / AppAgent / UI-Venus / android-agent）与 M4 端侧语音（sherpa-onnx / whisper.cpp / Transcribro / Arion）是**移动端才成立**的两块：前者依赖**无障碍服务与 ADB 权限**（iOS 侧限制更严），后者依赖**麦克风常驻与功耗预算**（唤醒词检测必须放在低功耗层）。**选型要点**：GUI Agent 先在 Android 上验证（可自动化环境多，如 mobilegym / android_world）；常驻语音要单独测待机耗电，而不是只看识别准确率。


<a id="sec-caps"></a>
## 本方向能力点

能力编号统一来自《AI开源项目能力索引·可吸收能力地图》（104 项），定义与要点为该文档原文；「代表项目」按当前主表实时重建，改名项目链接指向新仓库。

### 能力点速查（M1–M9，共 9 项）
> 定义/要点/吸收来自《AI开源项目能力索引》；**代表项目列已按 2026-11-26 实测数据重建**（原《能力索引》里的星标为 11-20 快照、链接含旧仓库名）。
| 能力点 | 定义 / 要点 | 吸收建议 | 当前代表项目（11-26 实测） | 许可 |
|---|---|---|---|---|
| **M1** 端侧推理引擎 | **检索词/口径**：端侧推理/on-device | 首选吸收源：MNN、ExecuTorch、LiteRT、llama.cpp | [MediaPipe](https://github.com/google-ai-edge/mediapipe) 37.9k · [ncnn](https://github.com/Tencent/ncnn) 24.1k · [PowerInfer](https://github.com/Tiiny-AI/PowerInfer) 9.9k ⚠改名 · [jetson-inference](https://github.com/dusty-nv/jetson-inference) 9.0k · [Nexa SDK](https://github.com/qualcomm/GenieX) 8.6k ⚠改名（共 16 项） | — |
| **M2** 移动本地 LLM 应用 | **检索词/口径**：移动App/端侧聊天 | 首选吸收源：PocketPal AI、AI Edge Gallery、MNN Chat | [Termux](https://github.com/termux/termux-app) 65.7k · [DSH Go](https://github.com/ccch1mneyyy/dsh-Go) 49.8k · [AI Edge Gallery](https://github.com/google-ai-edge/gallery) 25.5k · [RTranslator](https://github.com/niedev/RTranslator) 10.8k · [Operit](https://github.com/AAswordman/Operit) 10.2k（共 14 项） | — |
| **M3** 手机 GUI Agent | **检索词/口径**：手机自动化/GUI | 首选吸收源：Mobile-Agent、droidrun、AppAgent | [DSH Go](https://github.com/ccch1mneyyy/dsh-Go) 49.8k · [Open-AutoGLM](https://github.com/zai-org/Open-AutoGLM) 26.8k · [artemis](https://github.com/google/artemis) 19.0k · [midscene](https://github.com/web-infra-dev/midscene) 16.0k · [Mika](https://github.com/wangzan101/Mika) 11.3k（共 21 项） | — |
| **M4** 端侧语音 | **检索词/口径**：端侧ASR/TTS | 首选吸收源：sherpa-onnx、Vosk、Moonshine | [whisper.cpp](https://github.com/ggml-org/whisper.cpp) 56.1k · [sherpa-onnx](https://github.com/k2-fsa/sherpa-onnx) 16.2k · [cactus](https://github.com/cactus-compute/cactus) 15.4k · [Vosk](https://github.com/alphacep/vosk-api) 15.3k · [Moonshine](https://github.com/moonshine-ai/moonshine) 11.6k ⚠改名（共 14 项） | — |
| **M5** 移动专用模型 | **检索词/口径**：端侧小模型 | 首选吸收源：Gemma 3n、SmolLM3、MiniCPM-V | [cactus](https://github.com/cactus-compute/cactus) 15.4k · [Moondream](https://github.com/m87-labs/moondream) 10.2k · [ml-fastvlm](https://github.com/apple-aiml-research/ml-fastvlm) 7.5k · [MobileLLM](https://github.com/facebookresearch/MobileLLM) 1.5k · [EdgeTAM](https://github.com/facebookresearch/EdgeTAM) 1.0k（共 8 项） | — |
| **M6** 移动端 SDK/基建 | **检索词/口径**：移动SDK/RN | 首选吸收源：react-native-executorch、MLX Swift、sqlite-vec | [Termux](https://github.com/termux/termux-app) 65.7k · [ml-stable-diffusion](https://github.com/apple-aiml-research/ml-stable-diffusion) 18.0k · [runanywhere-sdks](https://github.com/RunanywhereAI/runanywhere-sdks) 10.4k · [sqlite-vec](https://github.com/asg017/sqlite-vec) 8.3k · [DSHA](https://github.com/DSH-APP/DSHA) 3.8k（共 11 项） | — |
| **M7** 浏览器端推理 | **检索词/口径**：WebGPU/浏览器 | 首选吸收源：WebLLM、Transformers.js、wllama | [WebLLM](https://github.com/mlc-ai/web-llm) 19.4k · [Transformers.js](https://github.com/huggingface/transformers.js) 16.5k · [tfjs-models](https://github.com/tensorflow/tfjs-models) 14.8k · [orama](https://github.com/oramasearch/orama) 10.6k · [wllama](https://github.com/ngxson/wllama) 1.4k（共 8 项） | — |
| **M8** 隐私生态应用 | **检索词/口径**：自托管相册/家庭语音 | 首选吸收源：Immich、ente、Home Assistant+Wyoming | [Immich](https://github.com/immich-app/immich) 120.1k · [RuView](https://github.com/ruvnet/RuView) 107.2k · [Home Assistant](https://github.com/home-assistant/core) 92.6k · [PhotoPrism](https://github.com/photoprism/photoprism) 40.5k · [frigate](https://github.com/blakeblackshear/frigate) 38.5k（共 12 项） | — |
| **M9** 车载与 TinyML | **检索词/口径**：车载/MCU | 首选吸收源：openpilot、tflite-micro | [openpilot](https://github.com/commaai/openpilot) 64.2k · [apollo](https://github.com/ApolloAuto/apollo) 26.9k · [mimiclaw](https://github.com/memovai/mimiclaw) 5.9k · [fugleramme](https://github.com/arnegiacomo/fugleramme) 4.2k · [tflite-micro](https://github.com/tensorflow/tflite-micro) 3.2k（共 10 项） | — |

<a id="sec-selection"></a>
## ⚖ 选型与落地风险

> 本节由数据现算：分组与选型要点来自各分组说明，许可/算力/维护状态来自 GitHub API 实测值。**先按「推荐路径」定位到组，再按「风险」筛掉不能用的。**

### 一、按分组的推荐路径

| 分组 | 条目 | 先看这些 | 选型要点 |
|---|---|---|---|
| 端侧推理引擎与浏览器端推理 | 22 | MediaPipe(37.9k) · ncnn(24.1k) | 手机侧优先成熟运行时（llama.cpp / ncnn / MNN / tflite-micro / ExecuTorch）；浏览器内看 WebLLM / transformers.js / wllama（注意 WASM 与 WebGPU 的支持差异）。 |
| 移动应用与手机 GUI Agent | 38 | Termux(65.7k) · DSH Go(49.8k) | 手机上跑本地模型看 Ollama-App / LLMFarm / PocketPal-AI；让 Agent 点手机看 MobileAgent / AppAgent / AndroidWorld；小 VLM 看 Moondream / SmolVLM。 |
| 端侧语音与隐私生态 | 19 | Immich(120.1k) · RuView(107.2k) | 离线唤醒与 ASR 看 sherpa-onnx / whisper.cpp / Vosk / openWakeWord；本地隐私应用看 Immich / Home Assistant / Ente。 |
| 移动 SDK、车载与 TinyML | 15 | openpilot(64.2k) · apollo(26.9k) | 跨平台接入看 react-native-executorch / MLX Swift / ExecuTorch；车载与极低功耗看 openpilot / tflite-micro / CMSIS-NN。 |

### 二、本方向的落地风险速览

- **许可**｜宽松 MIT/BSD/Apache **67** 条 · 弱著佐权 GPL/LGPL/MPL **3** 条 · AGPL（联网需开源） **5** 条 · 附条件/自定义 **13** 条 · 未声明（默认不可商用） **4** 条
- **算力**｜需 GPU / 加速卡：**25** 条（无卡环境先筛掉）
- **停更**｜停更 >180 天：**17** 条（选型前确认维护状态）
- **非 GitHub**｜非 GitHub 入口：**2** 条（HF 博客 / pub.dev / 权重未放出，以官方页为准）

### 三、按硬约束筛出的候选集（可直接抄）

> 约束 = **许可 × 活跃度 × 算力**，三条同时满足才算「省心」。候选按星标排序，详情仍以各分组正文为准。

| 约束 | 命中 | 直接看这些 |
|---|---|---|
| 宽松许可（MIT / BSD / ISC / Apache-2.0）· 近半年有提交 · **免加速卡** | 38 | Home Assistant(92.6k) · openpilot(64.2k) · MediaPipe(37.9k) · apollo(26.9k) · AI Edge Gallery(25.5k) · artemis(19.0k) · Transformers.js(16.5k) · cactus(15.4k) 等 38 条 |
| 宽松许可 · **需要 GPU / 加速卡** | 19 | RuView(107.2k) · frigate(38.5k) · WebLLM(19.4k) · sherpa-onnx(16.2k) · PowerInfer(9.9k) · jetson-inference(9.0k) · Nexa SDK(8.6k) · librephotos(8.2k) 等 19 条 |
| 许可需先确认（未声明 / 附条件 / GPL / AGPL 等） | 21 | Immich(120.1k) · Termux(65.7k) · DSH Go(49.8k) · PhotoPrism(40.5k) · ente(30.5k) · ncnn(24.1k) · Moonshine(11.6k) · runanywhere-sdks(10.4k) 等 21 条 |

> 本方向按 **4 个二级分组**组织（依《方向覆盖体检》建议新增）：**端侧推理引擎与浏览器端推理**（22） · **移动应用与手机 GUI Agent**（38） · **端侧语音与隐私生态**（19） · **移动 SDK、车载与 TinyML**（15）

<a id="grp-engine"></a>
## 端侧推理引擎与浏览器端推理（22 项）

> 把模型真正跑在设备/浏览器里的一层：端侧推理引擎、编译与加速、浏览器 WebGPU 推理。对应《能力索引》**能力编号 M1 端侧推理引擎、M7 浏览器端推理**。**选型要点**：手机侧优先成熟运行时（llama.cpp / ncnn / MNN / tflite-micro / ExecuTorch）；浏览器内看 WebLLM / transformers.js / wllama（注意 WASM 与 WebGPU 的支持差异）。

### 1. MediaPipe

- **仓库**：https://github.com/google-ai-edge/mediapipe ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 37.9k（较 11-20 +127）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：M1 ｜ **归属**：M · 移动端能力（M1-M9）
- **项目详情**：Cross-platform, customizable ML solutions for live and streaming media.
- **核心能力特点**：能力拆解：M1 视觉/音频任务（LLM ⚠️维护模式）｜吸收路径：🅰
- **开发环境**：pip / uv / conda（PyPI 包 `mediapipe`） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux、Android、移动端、Windows、iOS（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + ✅实测（仓库 pyproject.toml 平台分类器） + 📘文档）
- **运行环境 · 依赖项**：`absl-py`、`certifi`、`numpy`、`sounddevice`、`flatbuffers`、`opencv-contrib-python`、`matplotlib`、`@rollup/plugin-commonjs`、`@rollup/plugin-node-resolve`、`@rollup/plugin-terser`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 debian:buster、quay.io/pypa/manylinux2014_aarch64）；README 佐证：contains everything that you need to customize and deploy to mobile (Android, ｜ iOS), web, desktop, edge devices, and IoT, effortlessly.；PyPI 官方包 mediapipe 1.2.3（pip/uv 安装）；README 佐证：contains everything that you need to customize and deploy to mobile (Android, ｜ iOS), web, desktop, edge devices, and IoT, effortlessly.（✅README + ✅实测（PyPI） + ✅实测（仓库 Dockerfile））

### 2. ncnn

- **仓库**：https://github.com/Tencent/ncnn ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 24.1k（较 11-20 +30）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：M1 ｜ **归属**：M · 移动端能力（M1-M9）
- **项目详情**：ncnn is a high-performance neural network inference framework optimized for the mobile platform
- **核心能力特点**：能力拆解：M1 移动视觉推理经典｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.5（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：macOS、Linux、Windows、Android、ARM、iOS、跨平台（OS Independent）、CUDA/ROCm（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（GitHub topics） + ✅实测（仓库 pyproject.toml 平台分类器） + 📘文档）
- **运行环境 · 依赖项**：`numpy`、`tqdm`、`requests`、`portalocker`、`opencv-python`、`torch`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：It has no third-party runtime dependencies, runs across CPU and Vulkan GPU backends, and provides tools such as pnnx for converting PyTorch and ONNX models to ncnn. ｜ ncnn 无第三方运行时依赖，支持 CPU 和 Vulkan GPU 后端，并提供 pnnx 等工具将 PyTorch 和 ONNX 模型转换为 ncnn 模型。；PyPI 官方包 ncnn 1.0.20261020（pip/uv 安装）；README 佐证：It has no third-party runtime dependencies, runs across CPU and Vulkan GPU backends, and provides tools such as pnnx for converting PyTorch and ONNX models to ncnn. ｜ ncnn 无第三方运行时依赖，支持 CPU 和 Vulkan GPU 后端，并提供 pnnx 等工具将 PyTorch 和 ONNX 模型转换为 ncnn 模型。（✅README + ✅实测（PyPI））

### 3. WebLLM

- **仓库**：https://github.com/mlc-ai/web-llm ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 19.4k（较 11-20 +19）
- **最近更新**：2026-11-20（29 天前，活跃）
- **状态**：活跃
- **能力点**：M7 ｜ **归属**：M · 移动端能力（M1-M9）
- **项目详情**：High-performance In-browser LLM Inference Engine
- **核心能力特点**：能力拆解：M7 浏览器 WebGPU LLM 推理｜吸收路径：🅰
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：Node.js ≥24.11.1、Ruby ≥3.0（✅实测（.nvmrc）；✅实测（GitHub Actions ruby-version））
- **运行环境 · 系统平台**：Linux、浏览器/Web、WebGPU、GPU 加速、Windows、macOS（✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`@mlc-ai/web-runtime@0.28.0-dev2`、`@mlc-ai/web-tokenizers@^0.1.6`、`@mlc-ai/web-xgrammar@0.1.27`、`@types/chrome@^0.0.266`、`@webgpu/types@^0.1.24`、`loglevel@^1.9.1`、`@eslint/eslintrc`、`@eslint/js`、`@next/eslint-plugin-next`、`@playwright/test`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：Everything runs inside the browser with no server support and is accelerated with WebGPU. ｜ WebLLM is **fully compatible with OpenAI API（https://platform.openai.com/docs/api-reference/chat）.**；浏览器端使用；README 佐证：Everything runs inside the browser with no server support and is accelerated with WebGPU. ｜ WebLLM is **fully compatible with OpenAI API（https://platform.openai.com/docs/api-reference/chat）.**（✅README + 📘文档）

### 4. Transformers.js

- **仓库**：https://github.com/huggingface/transformers.js ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 16.5k（较 11-20 +32）
- **最近更新**：2026-11-25（24 天前，活跃）
- **状态**：活跃
- **能力点**：M7 ｜ **归属**：M · 移动端能力（M1-M9）
- **项目详情**：State-of-the-art Machine Learning for the web. Run 🤗 Transformers directly in your browser, with no need for a server!
- **核心能力特点**：能力拆解：M7 浏览器全任务（LLM/ASR/VLM/向量）｜吸收路径：🅰
- **开发环境**：Node.js + npm / pnpm ｜ **版本要求**：Node.js ≥20（✅实测（GitHub Actions node-version 矩阵））
- **运行环境 · 系统平台**：Linux、浏览器/Web（✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`prettier`、`typescript`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：<source media="(prefers-color-scheme: dark)" srcset="https://huggingface.co/datasets/Xenova/transformers.js-docs/resolve/main/transformersjs-dark.svg" width="500" style="max-width: 100%;"> ｜ <source media="(prefers-color-scheme: light)" srcset="https://huggingface.co/datasets/Xenova/transformers.js-docs/resolve/main/transformersjs-light.svg" width="500" style="max-width: 100%;">；浏览器端使用；README 佐证：<source media="(prefers-color-scheme: dark)" srcset="https://huggingface.co/datasets/Xenova/transformers.js-docs/resolve/main/transformersjs-dark.svg" width="500" style="max-width: 100%;"> ｜ <source media="(prefers-color-scheme: light)" srcset="https://huggingface.co/datasets/Xenova/transformers.js-docs/resolve/main/transformersjs-light.svg" width="500" style="max-width: 100%;">（✅README + 📘文档）

### 5. tfjs-models

- **仓库**：https://github.com/tensorflow/tfjs-models ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 14.8k
- **最近更新**：2026-06-23（179 天前）
- **状态**：活跃
- **能力点**：H1 M7 ｜ **归属**：M · 移动端能力（M1-M9）
- **项目详情**：Pretrained models for TensorFlow.js
- **核心能力特点**：能力拆解：M7 浏览器端推理：浏览器模型库：把常用视觉、音频与文本模型移植到网页运行时，按包分发，可直接在前端推理。 / H1 目标检测 / 开放词汇检测｜吸收路径：🅰
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：<td rowspan="2"><code>npm i @tensorflow-models/mobilenet</code></td> ｜ <td rowspan="2"><code>npm i @tensorflow-models/hand-pose-detection</code></td>；README 佐证：<td rowspan="2"><code>npm i @tensorflow-models/mobilenet</code></td> ｜ <td rowspan="2"><code>npm i @tensorflow-models/hand-pose-detection</code></td>（✅README）

### 6. PowerInfer

- **仓库**：https://github.com/Tiiny-AI/PowerInfer ｜ **许可**：MIT ｜ **星标**：⭐ 9.9k（较 11-20 +8）
- **最近更新**：2026-05-11（222 天前，停更风险）
- **状态**：改名→Tiiny-AI/PowerInfer（原 SJTU-IPADS/PowerInfer） ｜ 停更222天
- **能力点**：M1 ｜ **归属**：M · 移动端能力（M1-M9）
- **项目详情**：High-speed Large Language Model Serving for Local Deployment
- **核心能力特点**：能力拆解：M1 稀疏激活手机跑 MoE｜吸收路径：🅳
- **开发环境**：CMake + C++ 编译器 ｜ **版本要求**：Python 3.9.x（✅实测（GitHub Actions 工作流版本矩阵））
- **运行环境 · 系统平台**：Linux、macOS、Windows、CUDA/ROCm（✅实测（CI 工作流） + ✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`numpy`、`sentencepiece`、`transformers`、`./gguf-py`、`./powerinfer-py`、`pillow`、`torch`、`torchvision`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：PowerInfer: Fast Large Language Model Serving with a Consumer-grade GPU ｜ PowerInfer is a CPU/GPU LLM inference engine leveraging **activation locality** for your device.；README 佐证：PowerInfer: Fast Large Language Model Serving with a Consumer-grade GPU ｜ PowerInfer is a CPU/GPU LLM inference engine leveraging **activation locality** for your device.（✅README）

### 7. jetson-inference

- **仓库**：https://github.com/dusty-nv/jetson-inference ｜ **许可**：MIT ｜ **星标**：⭐ 9.0k
- **最近更新**：2025-10-16（429 天前，停更风险）
- **状态**：停更429天
- **能力点**：K2 M1 ｜ **归属**：M · 移动端能力（M1-M9）
- **项目详情**：Hello AI World guide to deploying deep-learning inference networks and deep vision primitives with TensorRT and NVIDIA Jetson.
- **核心能力特点**：能力拆解：M1 端侧推理引擎：NVIDIA Jetson 端侧深度学习推理库与 Hello AI World 教程，基于 TensorRT 提供图像分类、检测、分割、姿态估计等 C++/Python 视觉原语，含 PyTorch 迁移学习训练与相机流 WebRTC 示例。 / K2 系统化课程（⚠️ 2025-10 后停更）｜吸收路径：🅰
- **开发环境**：CMake + C++ 编译器 ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：NVIDIA GPU、Linux（✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：CUDA/ROCm 加速环境（📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 ${BASE_IMAGE}）；镜像含 CUDA 运行时；README 佐证：**note**:  see the Array Interfaces（docs/aux-image.md#array-interfaces） section for using memory with other Python libraries (like Numpy, PyTorch, ect) ｜ Performance is measured for GPU FP16 mode with JetPack 4.2.1, nvpmodel 0 (MAX-N)；README 佐证：**note**:  see the Array Interfaces（docs/aux-image.md#array-interfaces） section for using memory with other Python libraries (like Numpy, PyTorch, ect) ｜ Performance is measured for GPU FP16 mode with JetPack 4.2.1, nvpmodel 0 (MAX-N)（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 8. Nexa SDK

- **仓库**：https://github.com/qualcomm/GenieX ｜ **许可**：BSD-3-Clause ｜ **星标**：⭐ 8.6k（较 11-20 +12）
- **最近更新**：2026-11-25（24 天前，活跃）
- **状态**：改名→qualcomm/GenieX（原 NexaAI/nexa-sdk）
- **能力点**：M1 M2 ｜ **归属**：M · 移动端能力（M1-M9）
- **项目详情**：Run frontier LLMs and VLMs locally on Qualcomm devices across NPU, GPU, and CPU with a few lines of code
- **核心能力特点**：能力拆解：M1/M2 端侧推理+模型分发｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.10–3.11（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、CUDA/ROCm、Windows、Android、容器化（✅实测（CI 工作流） + ✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`tqdm>=4.65`、`Terms of Use`、CUDA/ROCm 加速环境（✅实测（仓库 pyproject.toml） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：Supported platforms ｜ GenieX runs **only on Qualcomm Snapdragon**. Find your platform, then jump straight to the interface you want to use.；README 佐证：Supported platforms ｜ GenieX runs **only on Qualcomm Snapdragon**. Find your platform, then jump straight to the interface you want to use.（✅README）

### 9. Paddle-Lite

- **仓库**：https://github.com/PaddlePaddle/Paddle-Lite ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 7.3k（较 11-20 +1）
- **最近更新**：2026-04-27（236 天前，停更风险）
- **状态**：停更236天
- **能力点**：M1 ｜ **归属**：M · 移动端能力（M1-M9）
- **项目详情**：PaddlePaddle High Performance Deep Learning Inference Engine for Mobile and Edge (飞桨高性能深度学习端侧推理引擎）
- **核心能力特点**：能力拆解：M1 百度系端侧（PaddleOCR 底座）｜吸收路径：🅰🇨🇳
- **开发环境**：CMake + C++ 编译器 ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux、ARM、FPGA、移动端、Windows、macOS、Android、iOS（✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`numpy`、`hypothesis`、`paddlepaddle`、`rpyc`、`wheel`、`paddleslim`、`sphinx`、`recommonmark`、`sphinx_markdown_tables`、`sphinx_rtd_theme`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 nvidia/cuda:10.1-cudnn7-devel-ubuntu18.04、ubuntu:16.04）；镜像含 CUDA 运行时；README 佐证：iOS apps（https://www.paddlepaddle.org.cn/lite/develop/demo_guides/ios_app_demo.html） ｜ Linux apps（https://www.paddlepaddle.org.cn/lite/develop/demo_guides/linux_arm_demo.html）；README 佐证：iOS apps（https://www.paddlepaddle.org.cn/lite/develop/demo_guides/ios_app_demo.html） ｜ Linux apps（https://www.paddlepaddle.org.cn/lite/develop/demo_guides/linux_arm_demo.html）（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 10. gemma.cpp

- **仓库**：https://github.com/google/gemma.cpp ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 7.1k（较 11-20 +3）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：M1 ｜ **归属**：M · 移动端能力（M1-M9）
- **项目详情**：lightweight, standalone C++ inference engine for Google's Gemma models.
- **核心能力特点**：能力拆解：M1 Gemma 轻量 C++ CPU 推理（研究参考）｜吸收路径：🅳
- **开发环境**：推理框架侧（vLLM / SGLang / transformers）+ 权重文件（不在本仓库） ｜ **版本要求**：未检出（权重与模型发布类：仓库主体是权重/模型发布；运行前提在推理框架与权重版本（vLLM/transformers + 权重文件），不在仓库内声明版本下限；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：权重与模型发布类）
- **运行环境 · 系统平台**：Linux、Windows、浏览器/Web（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`numpy`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：ai.google.dev/gemma（https://ai.google.dev/gemma）. Model weights, including ｜ Disk I/O: memory map or parallel read (heuristic with user override).；README 佐证：ai.google.dev/gemma（https://ai.google.dev/gemma）. Model weights, including ｜ Disk I/O: memory map or parallel read (heuristic with user override).（✅README）

### 11. LiteRT-LM

- **仓库**：https://github.com/google-ai-edge/LiteRT-LM ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 7.1k
- **最近更新**：2026-12-13（6 天前，活跃）
- **状态**：活跃
- **能力点**：M1 ｜ **归属**：M · 移动端能力（M1-M9）
- **项目详情**：LiteRT-LM is Google's production-ready, high-performance, open-source inference framework for deploying Large Language Models on edge devices.
- **核心能力特点**：能力拆解：M1 端侧推理引擎：Google 端侧 LLM 推理框架，跨 Android、iOS、Web、桌面与树莓派，支持 GPU/NPU 加速、多模态输入与函数调用，以 .litertlm 单文件打包分发模型，已支撑 Chrome、Chromebook 与 Pixel Watch 等产品。｜吸收路径：🅰
- **开发环境**：CMake + C++ 编译器 ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：macOS、Linux、Windows、CUDA/ROCm、Android、iOS（✅实测（CI 工作流） + ✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`antlr4rust`、`chrono`、`cxx`、`googletest`、`indexmap`、`llguidance`、`minijinja`、`paste`、`quote`、`tokenizers`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：LiteRT, engineered for **high-performance**, **cross-platform** execution. ｜ * **Python 3.10 support is deprecated**. Python 3.10 reached upstream；README 佐证：LiteRT, engineered for **high-performance**, **cross-platform** execution. ｜ * **Python 3.10 support is deprecated**. Python 3.10 reached upstream（✅README）

### 12. engine

- **仓库**：https://github.com/cactus-compute/engine ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 6.2k
- **最近更新**：2026-12-03（16 天前，活跃）
- **状态**：活跃
- **能力点**：C4 M1 ｜ **归属**：M · 移动端能力（M1-M9）
- **项目详情**：2bit quants, kernels and runtime for consumer devices.
- **核心能力特点**：能力拆解：M1 端侧推理引擎：针对手机与穿戴设备做极低比特量化与零拷贝计算图，对外提供兼容接口并支持端云回退。 / C4 模型量化｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：macOS、Linux、Android、ARM、iOS、移动端（✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：CUDA/ROCm 加速环境（📘文档）
- **运行环境 · 部署要求**：README 佐证：│ Cactus Kernels  │ ←── CPU/GPU kernels for (Apple, Samsung, Pixel, etc.) ｜ Step 1: brew install cactus-compute/cactus/cactus；需配置 API Key/环境变量；README 佐证：│ Cactus Kernels  │ ←── CPU/GPU kernels for (Apple, Samsung, Pixel, etc.) ｜ Step 1: brew install cactus-compute/cactus/cactus（✅README + 📘文档）

### 13. coremltools

- **仓库**：https://github.com/apple/coremltools ｜ **许可**：BSD-3-Clause ｜ **星标**：⭐ 5.5k（较 11-20 +3）
- **最近更新**：2026-09-30（80 天前）
- **状态**：活跃
- **能力点**：M1 ｜ **归属**：M · 移动端能力（M1-M9）
- **项目详情**：Core ML tools contain supporting tools for Core ML model conversion, editing, and validation.
- **核心能力特点**：能力拆解：M1 iOS 官方转换（PyTorch→Core ML/ANE）｜吸收路径：🅰
- **开发环境**：pip / uv / conda（PyPI 包 `coremltools`） ｜ **版本要求**：Python >=3.6；依赖约束 attrs>=21.3.0（✅实测（仓库 setup.py python_requires））
- **运行环境 · 系统平台**：Linux、macOS、iOS（✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`numpy >= 1.14.5`、`protobuf >= 3.1.0`、`sympy`、`tqdm`、`packaging`、`attrs>=21.3.0`、`cattrs`、`pyaml`、`attrs`、`numpy`、`protobuf`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 32bit/debian:latest、centos:6.9）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：Verify conversion/creation (on macOS) by making predictions using Core ML. ｜ pip install coremltools；PyPI 官方包 coremltools 9.0（pip/uv 安装）；README 佐证：Verify conversion/creation (on macOS) by making predictions using Core ML. ｜ pip install coremltools（✅README + ✅实测（Dockerfile） + ✅实测（PyPI） + ✅实测（仓库 Dockerfile））

### 14. jetson-containers

- **仓库**：https://github.com/dusty-nv/jetson-containers ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 4.9k
- **最近更新**：2026-12-07（12 天前，活跃）
- **状态**：活跃
- **能力点**：M1 ｜ **归属**：M · 移动端能力（M1-M9）
- **项目详情**：Machine Learning Containers for NVIDIA Jetson and JetPack-L4T
- **核心能力特点**：能力拆解：M1 端侧推理引擎：面向 NVIDIA Jetson 的模块化容器构建系统，按 ML、LLM、VLM、机器人、语音、仿真等类别提供可组合 Dockerfile 与预构建镜像，jetson-containers build/run 配 autotag 自动匹配 JetPack 版本，覆盖边缘 AI 与机器人全套环境。｜吸收路径：🅱
- **开发环境**：Jupyter / Python 内核 ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux、容器化(Docker)、NVIDIA GPU、ROS、CUDA/ROCm、容器化（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：CUDA/ROCm 加速环境（📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 apt-server、healthcheck、openhands）；镜像含 CUDA 运行时；README 佐证：Refer to the System Setup（/docs/setup.md） page for tips about setting up your Docker daemon and memory/storage tuning. ｜ sudo docker run --runtime nvidia -it --rm --network=host dustynv/l4t-pytorch:r36.2.0；README 佐证：Refer to the System Setup（/docs/setup.md） page for tips about setting up your Docker daemon and memory/storage tuning. ｜ sudo docker run --runtime nvidia -it --rm --network=host dustynv/l4t-pytorch:r36.2.0（✅README + ✅实测（Dockerfile） + ✅实测（仓库 compose 文件））

### 15. LiteRT

- **仓库**：https://github.com/google-ai-edge/LiteRT ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 3.6k（较 11-20 +16）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：M1 ｜ **归属**：M · 移动端能力（M1-M9）
- **项目详情**：LiteRT, successor to TensorFlow Lite. is Google's On-device framework for high-performance ML & GenAI deployment on edge platforms, via efficient conversion, runtime, and optimization
- **核心能力特点**：能力拆解：M1 Google 边缘推理（LLM 走 LiteRT-LM 新线）｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.10–3.14；依赖约束 python=3.13（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Windows、macOS、Linux、CUDA/ROCm、Android、iOS、浏览器/Web（✅实测（CI 工作流） + ✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`absl-py`、`numpy`、`pybind11`、`six`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 litert-build）；README 佐证：Google's on-device runtime for high-performance ML & GenAI deployment on edge platforms. ｜ **🌐 High-Performance Web Inference:** Run secure client-side ML in the browser via WebGPU and WASM with LiteRT.js（https://ai.google.dev/edge/litert/web）.；README 佐证：Google's on-device runtime for high-performance ML & GenAI deployment on edge platforms. ｜ **🌐 High-Performance Web Inference:** Run secure client-side ML in the browser via WebGPU and WASM with LiteRT.js（https://ai.google.dev/edge/litert/web）.（✅README + ✅实测（仓库 compose 文件））

### 16. optimum

- **仓库**：https://github.com/huggingface/optimum ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 3.5k（较 11-20 +16）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：M1 ｜ **归属**：M · 移动端能力（M1-M9）
- **项目详情**：🚀 Accelerate inference and training of 🤗 Transformers, Diffusers, TIMM and Sentence Transformers with easy to use hardware optimization tools
- **核心能力特点**：能力拆解：M1/HF→ONNX 端侧导出｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：>=3.9.0（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、macOS、Windows、跨平台（OS Independent）、CUDA/ROCm、容器化（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（仓库 pyproject.toml 平台分类器） + 📘文档）
- **运行环境 · 依赖项**：`huggingface_hub`、`torch`、`transformers`、CUDA/ROCm 加速环境（✅实测（PyPI requires_dist） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：Copyright 2025 The HuggingFace Team. All rights reserved. ｜ python -m pip install optimum；PyPI 官方包 optimum 2.3.0（pip/uv 安装）；README 佐证：Copyright 2025 The HuggingFace Team. All rights reserved. ｜ python -m pip install optimum（✅README + ✅实测（PyPI））

### 17. wllama

- **仓库**：https://github.com/ngxson/wllama ｜ **许可**：MIT ｜ **星标**：⭐ 1.4k（较 11-20 +20）
- **最近更新**：2026-11-23（26 天前，活跃）
- **状态**：活跃
- **能力点**：M7 ｜ **归属**：M · 移动端能力（M1-M9）
- **项目详情**：WebAssembly binding for llama.cpp - Enabling on-browser LLM inference
- **核心能力特点**：能力拆解：M7 llama.cpp WASM 绑定（ngxson 维护，npm @wllama/wllama）｜吸收路径：🅰
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：Node.js ≥22（✅实测（GitHub Actions node-version））
- **运行环境 · 系统平台**：Linux、WebAssembly、浏览器/Web、CUDA/ROCm、容器化（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`@playwright/test`、`@vitest/browser`、`express`、`mime-types`、`playwright`、`prettier`、`terser`、`tsup`、`typedoc`、`typescript`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 llamacpp-wasm-builder）；README 佐证：wllama - Wasm binding for llama.cpp ｜ WebAssembly binding for llama.cpp（https://github.com/ggerganov/llama.cpp）；官方容器镜像：wllama-emsdk:${EMSDK_IMAGE_TAG}${IMAGE_SUFFIX}；README 佐证：wllama - Wasm binding for llama.cpp ｜ WebAssembly binding for llama.cpp（https://github.com/ggerganov/llama.cpp）（✅README + ✅实测（compose / 安装文档中的镜像引用） + ✅实测（仓库 compose 文件））

### 18. ai-edge-torch

- **仓库**：https://github.com/google-ai-edge/litert-torch ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 1.1k（较 11-20 +5）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：改名→google-ai-edge/litert-torch（原 google-ai-edge/ai-edge-torch）
- **能力点**：M1 ｜ **归属**：M · 移动端能力（M1-M9）
- **项目详情**：Support PyTorch model conversion with LiteRT.
- **核心能力特点**：能力拆解：M1 PyTorch→LiteRT 转换｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：>=3.10；依赖约束 typer<0.29.0、torch>=2.4.0（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、CUDA/ROCm、Android、iOS（✅实测（CI 工作流） + ✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`absl-py`、`numpy`、`scipy`、`safetensors`、`huggingface_hub`、`multipledispatch`、`transformers`、`typer<0.29.0`、`kagglehub`、`tabulate`、`ai-edge-litert`、`ai-edge-quantizer`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：This enables applications for Android, iOS and IOT that can run models ｜ completely on-device. LiteRT Torch offers broad CPU coverage, with initial GPU；PyPI 官方包 litert-torch 0.10.0（pip/uv 安装）；README 佐证：This enables applications for Android, iOS and IOT that can run models ｜ completely on-device. LiteRT Torch offers broad CPU coverage, with initial GPU（✅README + ✅实测（PyPI））

### 19. pooled

- **仓库**：https://github.com/Nehanth/pooled ｜ **许可**：MIT ｜ **星标**：⭐ 674
- **最近更新**：2026-11-03（46 天前）
- **状态**：活跃
- **能力点**：M7 ｜ **归属**：M · 移动端能力（M1-M9）
- **项目详情**：Peer-to-peer LLM inference in the browser: pool your devices to run big open models, for chat and coding agents.
- **核心能力特点**：能力拆解：M7 浏览器端推理：浏览器内的点对点 LLM 推理（多设备组网）｜吸收路径：🅳读源码
- **开发环境**：Node.js + npm/pnpm（npm 包 `@pooled/cli`） ｜ **版本要求**：Node.js >=22；依赖约束 needs~5.6（✅实测（npm engines.node））
- **运行环境 · 系统平台**：Linux、浏览器/Web、WebGPU、GPU 加速、CUDA/ROCm（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`peerjs`、`node-datachannel`、CUDA/ROCm 加速环境（✅实测（npm dependencies） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：desktop   layers 22–42           ├─ each device runs its layers on its own GPU ｜ Qwen3 1.7B | Q8_0, needs ~5.6 GB across the room for 16K context, ~4 GB for 8K | small and quick, for rooms of phones and light laptops; 16K context, 8K when the room is short of memory |；npm 包 @pooled/cli 2.0.1；需配置 API Key/环境变量；README 佐证：desktop   layers 22–42           ├─ each device runs its layers on its own GPU ｜ Qwen3 1.7B | Q8_0, needs ~5.6 GB across the room for 16K context, ~4 GB for 8K | small and quick, for rooms of phones and light laptops; 16K context, 8K when the room is short of memory |（✅README + ✅实测（npm） + 📘文档）

### 20. crabml

- **仓库**：https://github.com/crabml/crabml ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 469
- **最近更新**：2025-01-04（714 天前，停更风险）
- **状态**：停更714天
- **能力点**：M7 ｜ **归属**：M · 移动端能力（M1-M9）
- **项目详情**：a fast cross platform AI inference engine 🤖 using Rust 🦀 and WebGPU 🎮
- **核心能力特点**：能力拆解：M7 浏览器端推理：Rust 跨平台 AI 推理引擎（含 WebAssembly）｜吸收路径：🅳读源码
- **开发环境**：cargo（crates.io 包 `crabml`） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux、CUDA/ROCm、浏览器/Web（✅实测（CI 工作流） + ✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：CUDA/ROCm 加速环境（📘文档）
- **运行环境 · 部署要求**：README 佐证：crabml is a llama.cpp compatible (and equally fast!) AI inference engine written in 🦀 **Rust**, which runs everywhere with the help of 🎮 **WebGPU**. ｜ 🎮 Runs on browsers, desktops, and servers everywhere with the help of **WebGPU**.；README 佐证：crabml is a llama.cpp compatible (and equally fast!) AI inference engine written in 🦀 **Rust**, which runs everywhere with the help of 🎮 **WebGPU**. ｜ 🎮 Runs on browsers, desktops, and servers everywhere with the help of **WebGPU**.（✅README）

### 21. diffusers.js

- **仓库**：https://github.com/dakenf/diffusers.js ｜ **许可**：未检出 ｜ **星标**：⭐ 351
- **最近更新**：2024-06-27（905 天前，停更风险）
- **状态**：停更905天
- **能力点**：M7 ｜ **归属**：M · 移动端能力（M1-M9）
- **项目详情**：diffusers implementation for node.js and browser
- **核心能力特点**：能力拆解：M7 浏览器端推理：Diffusers 的 Node.js / 浏览器端实现｜吸收路径：🅳读源码
- **开发环境**：Node.js + npm/pnpm（npm 包 @aislamov/diffusers.js） ｜ **版本要求**：Node.js >=18（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：浏览器/Web、WebGPU、GPU 加速、CUDA/ROCm（✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`@aislamov/onnxruntime-web64@^1.0.6`、`@huggingface/hub@^0.8.5`、`@types/node@^16.18.34`、`@xenova/transformers@^2.6.2`、`cli-progress@^3.12.0`、`idb@^7.1.1`、`module-alias@^2.2.3`、`onnxruntime-common@1.16.1`、`onnxruntime-node@1.16.1`、`seedrandom@^3.0.5`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：diffusers.js library for running diffusion models on GPU/WebGPU ｜ npm i @aislamov/diffusers.js；README 佐证：diffusers.js library for running diffusion models on GPU/WebGPU ｜ npm i @aislamov/diffusers.js（✅README）

### 22. ONNX Runtime

- **仓库**：https://github.com/microsoft/onnxruntime ｜ **许可**：未检出 ｜ **星标**：⭐ 16
- **最近更新**：未检出（仓库已退场或无提交记录，以官方仓库活动为准）
- **状态**：仓库未找到(404)
- **能力点**：M1 ｜ **归属**：M · 移动端能力（M1-M9）
- **项目详情**：实现：多硬件 EP（NNAPI/CoreML/QNN）
- **核心能力特点**：能力拆解：M1 通用跨平台 EP｜吸收路径：🅰
- **开发环境**：pip / uv / conda（PyPI 包 `onnxruntime`） ｜ **版本要求**：>=3.11（✅实测（PyPI requires_python））
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：`numpy`、`protobuf`（✅实测（PyPI requires_dist））
- **运行环境 · 部署要求**：PyPI 官方包 onnxruntime 1.32.0（pip/uv 安装）（✅实测（PyPI））

<a id="grp-app"></a>
## 移动应用与手机 GUI Agent（38 项）

> 端侧模型的应用层封装与「操作手机」的一类：移动本地 LLM 应用、手机 GUI Agent 与移动专用视觉模型。对应《能力索引》**能力编号 M2 移动本地 LLM 应用、M3 手机 GUI Agent、M5 移动专用模型**。**选型要点**：手机上跑本地模型看 Ollama-App / LLMFarm / PocketPal-AI；让 Agent 点手机看 MobileAgent / AppAgent / AndroidWorld；小 VLM 看 Moondream / SmolVLM。

### 1. Termux

- **仓库**：https://github.com/termux/termux-app ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 65.7k（较 11-20 +527）
- **最近更新**：2026-11-05（44 天前）
- **状态**：活跃
- **能力点**：M2 M6 ｜ **归属**：M · 移动端能力（M1-M9）
- **项目详情**：Termux - a terminal emulator application for Android OS extendible by variety of packages.
- **核心能力特点**：能力拆解：M2/M6 Android Linux 环境（llama.cpp/Ollama）｜吸收路径：🅱
- **开发环境**：Maven / Gradle（JDK） ｜ **版本要求**：JDK ≥17（✅实测（GitHub Actions java-version））
- **运行环境 · 系统平台**：Linux、Android（✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`androidx.annotation:annotation:1.9.0`、`androidx.core:core:1.13.1`、`androidx.drawerlayout:drawerlayout:1.2.0`、`androidx.preference:preference:1.2.1`、`androidx.viewpager:viewpager:1.0.0`、`com.google.android.material:material:1.12.0`、`com.google.guava:guava:24.1-jre`、`io.noties.markwon:core:$markwonVersion`、`io.noties.markwon:ext-strikethrough:$markwonVersion`、`io.noties.markwon:linkify:$markwonVersion`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：Termux（https://termux.dev） is an Android terminal application and Linux environment. ｜ We are looking for Termux Android application maintainers.**；README 佐证：Termux（https://termux.dev） is an Android terminal application and Linux environment. ｜ We are looking for Termux Android application maintainers.**（✅README）

### 2. DSH Go

- **仓库**：https://github.com/ccch1mneyyy/dsh-Go ｜ **许可**：AGPL-3.0 ｜ **星标**：⭐ 49.8k
- **最近更新**：2026-12-13（6 天前，活跃）
- **状态**：活跃
- **能力点**：M2 M3 ｜ **归属**：M · 移动端能力（M1-M9）
- **项目详情**：dsh-go — DeepSeek Harness 装进口袋：手机本机运行，也能遥控你的电脑。
- **核心能力特点**：能力拆解：M2 移动本地 LLM 应用：DeepSeek Harness 第三方手机客户端：免 Root 内置 PRoot Ubuntu+Node.js 在 Android 本机跑 DSH 引擎，可 SSH/DSHarness Remote 遥控电脑会话，并支持手机屏幕读取与点按操控 / M3 手机 GUI Agent｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：macOS、Linux、Android、Flutter 跨端、iOS（✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`com.microsoft.onnxruntime:onnxruntime-android:1.27.0`、`com.microsoft.onnxruntime:onnxruntime:1.27.0`、`com.google.mlkit:text-recognition-chinese:16.0.1`、`junit:junit:4.13.2`、`org.json:json:20240303`、`org.tukaani:xz:1.10`、`dev.rikka.shizuku:api:13.1.5`、`dev.rikka.shizuku:provider:13.1.5`、`com.github.MuntashirAkon:libadb-android:3.1.1`、`org.conscrypt:conscrypt-android:2.8.0`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：DeepSeek Harness 的手机应用：Android 版已发布；iOS 版仍在开发和真机测试，需在 Mac 上自行签名编译（<a href="app/ios/README.md">iOS 工程</a> · <a href="docs/architecture.md">架构</a>）。 ｜ <b>感谢大家对 DSH Go 的支持和喜爱！当前下载页提供 Android APK；iOS 版还在开发和真机测试，没有公开安装包，鸿蒙版也在继续推进。</b>；README 佐证：DeepSeek Harness 的手机应用：Android 版已发布；iOS 版仍在开发和真机测试，需在 Mac 上自行签名编译（<a href="app/ios/README.md">iOS 工程</a> · <a href="docs/architecture.md">架构</a>）。 ｜ <b>感谢大家对 DSH Go 的支持和喜爱！当前下载页提供 Android APK；iOS 版还在开发和真机测试，没有公开安装包，鸿蒙版也在继续推进。</b>（✅README）

### 3. Open-AutoGLM

- **仓库**：https://github.com/zai-org/Open-AutoGLM ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 26.8k
- **最近更新**：2026-03-06（288 天前，停更风险）
- **状态**：停更288天
- **能力点**：C9 M3 ｜ **归属**：M · 移动端能力（M1-M9）
- **项目详情**：An Open Phone Agent Model & Framework. Unlocking the AI Phone for Everyone
- **核心能力特点**：能力拆解：M3 手机 GUI Agent：智谱开源手机 Agent 框架与 AutoGLM-Phone-9B 模型，通过 ADB/HDC 控制安卓与鸿蒙设备，以视觉语言模型感知屏幕并规划执行操作流程，内置敏感操作确认与人工接管，支持 iOS 配置与 Midscene.js 集成。 / C9 视觉理解/GUI Grounding｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Windows、macOS、Linux、Android、iOS（📘文档）
- **运行环境 · 依赖项**：`Pillow`、`openai`、`requests`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：ADB(Android Debug Bridge)来控制设备，以视觉语言模型进行屏幕感知，再结合智能规划能力生成并执行操作流程。用户只需用自然语言描述需求，如“打开小红书搜索美食”，Phone ｜ 目前 Midscene.js 已完成对 AutoGLM 模型的适配，你可以通过 Midscene.js 接入指南（https://midscenejs.com/zh/model-common-config.html#auto-glm） 快速体验 AutoGLM 在 iOS 和 Android 设备上的自动化效果。；需配置 API Key/环境变量；README 佐证：ADB(Android Debug Bridge)来控制设备，以视觉语言模型进行屏幕感知，再结合智能规划能力生成并执行操作流程。用户只需用自然语言描述需求，如“打开小红书搜索美食”，Phone ｜ 目前 Midscene.js 已完成对 AutoGLM 模型的适配，你可以通过 Midscene.js 接入指南（https://midscenejs.com/zh/model-common-config.html#auto-glm） 快速体验 AutoGLM 在 iOS 和 Android 设备上的自动化效果。（✅README + 📘文档）

### 4. AI Edge Gallery

- **仓库**：https://github.com/google-ai-edge/gallery ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 25.5k（较 11-20 +97）
- **最近更新**：2026-11-25（24 天前，活跃）
- **状态**：活跃
- **能力点**：M2 ｜ **归属**：M · 移动端能力（M1-M9）
- **项目详情**：A gallery that showcases on-device ML/GenAI use cases and allows people to try and use models locally.
- **核心能力特点**：能力拆解：M2 新手端侧试用 App｜吸收路径：🅱
- **开发环境**：pip / uv / conda（PyPI 包 `gallery`） ｜ **版本要求**：JDK ≥21（✅实测（GitHub Actions java-version））
- **运行环境 · 系统平台**：Linux、macOS、Android、iOS（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：**Install the app today from Google Play** | **Install the app today from App Store** | **Download for macOS** | ｜ 1. **Check OS Requirement**: Android 12 and up, and iOS 17 and up.；PyPI 官方包 gallery 0.1.0（pip/uv 安装）；README 佐证：**Install the app today from Google Play** | **Install the app today from App Store** | **Download for macOS** | ｜ 1. **Check OS Requirement**: Android 12 and up, and iOS 17 and up.（✅README + ✅实测（PyPI））

### 5. artemis

- **仓库**：https://github.com/google/artemis ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 19.0k
- **最近更新**：2026-10-01（79 天前）
- **状态**：活跃
- **能力点**：B1 M3 ｜ **归属**：M · 移动端能力（M1-M9）
- **项目详情**：ARTEMIS turns natural-language instructions into reliable Android automation. It automates end-to-end workflows, captures logs, and integrates seamlessly with AI coding assistants such as Antigravity, Codex, and Claude Code. It also achieves 99%+ success rate on AndroidWorld Benchmark.
- **核心能力特点**：能力拆解：M3 手机 GUI Agent：Google 开源 Android 自然语言自动化 Agent，observe-and-act 循环单步约 3-5 秒，元素索引+坐标+视觉多模态定位，AndroidWorld 基准 99%+ 完成，内置 MCP 服务端供编码类 IDE 驱动真机测试并采集 Logcat。 / B1 MCP 服务端开发｜吸收路径：🅲
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Android、Windows、macOS（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 node:22-bookworm-slim、python:3.12-slim）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：**Cross-App Automation**: Executes testing workflows and everyday tasks on Android from natural language instructions. ｜ **AndroidWorld Results**: **99%+ task completion** on Google Research's **AndroidWorld** benchmark (100+ multi-step tasks).；README 佐证：**Cross-App Automation**: Executes testing workflows and everyday tasks on Android from natural language instructions. ｜ **AndroidWorld Results**: **99%+ task completion** on Google Research's **AndroidWorld** benchmark (100+ multi-step tasks).（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 6. cactus

- **仓库**：https://github.com/cactus-compute/cactus ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 15.4k
- **最近更新**：2026-11-29（20 天前，活跃）
- **状态**：活跃
- **能力点**：M4 M5 ｜ **归属**：M · 移动端能力（M1-M9）
- **项目详情**：Sub-50mb agentic, voice and vision intelligence for consumer devices.
- **核心能力特点**：能力拆解：M5 移动专用模型：端侧多模态模型包：一个依赖即可跑文本、语音与视觉小模型，内置工具调用、结构化抽取与转写。 / M4 端侧语音｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.9（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：macOS、Linux（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`license`、`huggingface_hub`、`Pillow`、`pydantic`、`numpy`、`jax`、`jaxlib`、`flax`、`optax`、`safetensors`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：pip install -U cactus-compute ｜ Python 3.9 or later. The package downloads and caches the engine and requested model weights on first use. Inference runs locally and does not require JAX.；README 佐证：pip install -U cactus-compute ｜ Python 3.9 or later. The package downloads and caches the engine and requested model weights on first use. Inference runs locally and does not require JAX.（✅README）

### 7. Mika

- **仓库**：https://github.com/wangzan101/Mika ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 11.3k
- **最近更新**：2026-12-13（6 天前，活跃）
- **状态**：活跃
- **能力点**：M3 ｜ **归属**：M · 移动端能力（M1-M9）
- **项目详情**：An on-device AI agent for Android that operates apps and the web to get things done for you.
- **核心能力特点**：能力拆解：M3 手机 GUI Agent：端侧 Android 全能 Agent 应用，无服务器无 root，读屏操控任意应用与内置浏览器、接打电话、定时任务，每会话带可运行 Python/Node 的 Linux 沙箱，完成任务可沉淀为技能并记住偏好，敏感操作交还用户。｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：macOS、Linux、Android、移动端（✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：<sub>Android 10+ · Open source and free · No server · No root</sub><br/> ｜ Follow https://github.com/wangzan101/Mika/blob/main/docs/install-with-agent.en.md to install Mika on the Android phone connected over USB.；README 佐证：<sub>Android 10+ · Open source and free · No server · No root</sub><br/> ｜ Follow https://github.com/wangzan101/Mika/blob/main/docs/install-with-agent.en.md to install Mika on the Android phone connected over USB.（✅README）

### 8. mobile-mcp

- **仓库**：https://github.com/mobile-next/mobile-mcp ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 11.3k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：B1 M3 ｜ **归属**：M · 移动端能力（M1-M9）
- **项目详情**：Mobile MCP: let AI agents drive your iOS and Android apps. MCP server for simulators, emulators and real devices. Works with Claude Code, Codex, Cursor and any MCP client.
- **核心能力特点**：能力拆解：M3 手机 GUI Agent：让 AI Agent 操控 iOS/Android 模拟器与真机的 MCP 服务端，优先读原生 accessibility 树无需视觉模型，必要时回退截图坐标，一套工具覆盖点击手势、应用安装、录屏、深链与折叠屏，兼容 Claude Code、Codex、Cursor 等客户端。 / B1 MCP 服务端开发｜吸收路径：🅲
- **开发环境**：Node.js + npm/pnpm（npm 包 @mobilenext/mobile-mcp） ｜ **版本要求**：Node.js >=20（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：Linux、Android、iOS、服务端、MCP 服务端、移动端（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`@clack/prompts@^0.9.1`、`@modelcontextprotocol/express@2.0.2`、`@modelcontextprotocol/node@^2.1.2`、`@modelcontextprotocol/server@2.4.0`、`add-mcp@^2.6.0`、`ajv@^8.18.0`、`commander@14.0.0`、`express@5.1.0`、`fast-xml-parser@5.12.1`、`mobilewright@^1.1.0`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 node:22-slim）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：Mobile Next - MCP server for Mobile Development and Automation | iOS, Android, Simulator, Emulator, and Real Devices ｜ This server allows Agents and LLMs to interact with native iOS/Android applications and devices through structured accessibility snapshots or coordinate-based taps based on screenshots.；README 佐证：Mobile Next - MCP server for Mobile Development and Automation | iOS, Android, Simulator, Emulator, and Real Devices ｜ This server allows Agents and LLMs to interact with native iOS/Android applications and devices through structured accessibility snapshots or coordinate-based taps based on screenshots.（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 9. RTranslator

- **仓库**：https://github.com/niedev/RTranslator ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 10.8k
- **最近更新**：2026-12-09（10 天前，活跃）
- **状态**：活跃
- **能力点**：M2 M4 ｜ **归属**：M · 移动端能力（M1-M9）
- **项目详情**：Open source real-time translation app for Android that runs locally
- **核心能力特点**：能力拆解：M2 移动本地 LLM 应用：离线翻译应用：两台手机配对后各自识别、翻译并合成语音，双向对话可戴蓝牙耳机，另有单机轮流对话模式。 / M4 端侧语音｜吸收路径：🅱
- **开发环境**：Maven / Gradle（JDK） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Android、移动端（✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`com.google.code.gson:gson:2.14.0`、`com.google.android.material:material:1.9.0`、`androidx.cardview:cardview:1.0.0`、`androidx.recyclerview:recyclerview:1.0.0`、`androidx.constraintlayout:constraintlayout:1.1.3`、`androidx.preference:preference:1.1.0-alpha02`、`androidx.core:core-splashscreen:1.0.1`、`androidx.lifecycle:lifecycle-extensions:2.2.0`、`com.github.worker8:RadioGroupPlus:1.0.1`、`com.github.amitshekhariitbhu:PRDownloader:1.0.2`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：RTranslator is an (<a href='https://github.com/niedev/RTranslator?tab=readme-ov-file#libraries-and-models'>almost</a>) open-source, free, and offline real-time translation app for Android. ｜ Note:** If after that the TTS doesn't work, you can clear the cache of RTranslator and the TTS from Android Applications settings, reboot the phone and retry.；README 佐证：RTranslator is an (<a href='https://github.com/niedev/RTranslator?tab=readme-ov-file#libraries-and-models'>almost</a>) open-source, free, and offline real-time translation app for Android. ｜ Note:** If after that the TTS doesn't work, you can clear the cache of RTranslator and the TTS from Android Applications settings, reboot the phone and retry.（✅README）

### 10. Moondream

- **仓库**：https://github.com/m87-labs/moondream ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 10.2k（较 11-20 +16）
- **最近更新**：2026-04-20（243 天前，停更风险）
- **状态**：停更243天
- **能力点**：M5 ｜ **归属**：M · 移动端能力（M1-M9）
- **项目详情**：tiny vision language model
- **核心能力特点**：能力拆解：M5 2B 端侧 VLM（m87-labs/moondream，2026-11-20 实测）｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.9–3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`torch`、`Pillow-SIMD`、`transformers`、`pyvips-binary`、`pyvips`、`accelerate`、`gradio`、`datasets`、`editdistance`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 11. Operit

- **仓库**：https://github.com/AAswordman/Operit ｜ **许可**：LGPL-3.0 ｜ **星标**：⭐ 10.2k
- **最近更新**：2026-12-10（9 天前，活跃）
- **状态**：活跃
- **能力点**：M2 M3 ｜ **归属**：M · 移动端能力（M1-M9）
- **项目详情**：The most powerful AI agent and AI chat software on Android/Operit是一款Android上能力最为强大、发展最久的AI Agent
- **核心能力特点**：能力拆解：M2 移动本地 LLM 应用：手机智能体平台：把系统能力、终端、浏览器与文件接给代理，支持本地与云端模型，并带记忆图谱与角色系统。 / M3 手机 GUI Agent｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Android、Windows、浏览器/Web（✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`com.github.jelmerk:hnswlib-core:1.2.1`、`com.google.android.filament:filament-android:1.69.2`、`com.google.android.filament:gltfio-android:1.69.2`、`com.google.android.filament:filament-utils-android:1.69.2`、`com.arthenica:smart-exception-common:0.2.1`、`com.arthenica:smart-exception-java:0.2.1`、`com.github.topjohnwu.libsu:core:6.0.0`、`com.github.topjohnwu.libsu:service:6.0.0`、`com.github.topjohnwu.libsu:nio:6.0.0`、`com.microsoft.onnxruntime:onnxruntime-android:1.17.1`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：🚀 Operit 2: Operit's Cross-Platform Successor ｜ **Deep Android and web integration**: Use system capabilities after authorization, operate app interfaces, and read or interact with pages through the built-in browser；README 佐证：🚀 Operit 2: Operit's Cross-Platform Successor ｜ **Deep Android and web integration**: Use system capabilities after authorization, operate app interfaces, and read or interact with pages through the built-in browser（✅README）

### 12. droidrun

- **仓库**：https://github.com/droidrun/mobilerun ｜ **许可**：MIT ｜ **星标**：⭐ 10.1k（较 11-20 +58）
- **最近更新**：2026-11-24（25 天前，活跃）
- **状态**：改名→droidrun/mobilerun（原 droidrun/droidrun）
- **能力点**：M3 ｜ **归属**：M · 移动端能力（M1-M9）
- **项目详情**：Automate your mobile devices with natural language commands - an LLM agnostic mobile Agent 🤖
- **核心能力特点**：能力拆解：M3 Android 设备控制框架｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 hatchling ｜ **版本要求**：>=3.11,<3.14（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、Android、移动端、iOS（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`authors`、`license`、`classifiers`、`async_adbutils`、`llama-index`、`posthog`、`pydantic`、`rich`、`InquirerPy`、`opentelemetry-exporter-otlp-proto-http`、`aiofiles`、`aiohttp`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 python:3.12-slim）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：<strong>Mobilerun is an open-source framework for mobile app testing, QA, and running AI agents on real Android and iOS devices.</strong><br> ｜ 🤖 Control Android and iOS devices with natural language commands；PyPI 官方包 mobilerun 0.7.4（pip/uv 安装）；README 佐证：<strong>Mobilerun is an open-source framework for mobile app testing, QA, and running AI agents on real Android and iOS devices.</strong><br> ｜ 🤖 Control Android and iOS devices with natural language commands（✅README + ✅实测（Dockerfile） + ✅实测（PyPI） + ✅实测（仓库 Dockerfile））

### 13. PocketPal AI

- **仓库**：https://github.com/a-ghorbani/pocketpal-ai ｜ **许可**：MIT ｜ **星标**：⭐ 9.8k（较 11-20 +234）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：M2 ｜ **归属**：M · 移动端能力（M1-M9）
- **项目详情**：An app that brings language models directly to your phone.
- **核心能力特点**：能力拆解：M2 跨平台 GGUF App（社区第一）｜吸收路径：🅳
- **开发环境**：Node.js + npm/pnpm（npm 包 PocketPal） ｜ **版本要求**：Node.js >=22.21.0（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：macOS、Linux、Android、iOS（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`@dr.pogodin/react-native-fs@^2.36.0`、`@flyerhq/react-native-link-preview@^1.6.0`、`@fugood/react-native-audio-pcm-stream@1.1.4`、`@gorhom/bottom-sheet@5.2.14`、`@hookform/resolvers@^5.2.2`、`@invertase/react-native-apple-authentication@2.5.1`、`@nozbe/watermelondb@^0.28.0`、`@pocketpalai/react-native-speech@2.11.4`、`@pocketpalai/react-native-speech-phonon@0.2.2`、`@react-native-async-storage/async-storage@^2.2.0`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：**📱 Runs on hardware you already own** — real language models, voices, and tools, tuned to make the most of your phone's CPU, GPU, and NPU. ｜ **📊 Benchmarking** — measure tokens/sec and memory, and optionally compare on the AI Phone Leaderboard（https://pocketpal.dev/leaderboard）.；README 佐证：**📱 Runs on hardware you already own** — real language models, voices, and tools, tuned to make the most of your phone's CPU, GPU, and NPU. ｜ **📊 Benchmarking** — measure tokens/sec and memory, and optionally compare on the AI Phone Leaderboard（https://pocketpal.dev/leaderboard）.（✅README）

### 14. rikkahub

- **仓库**：https://github.com/rikkahub/rikkahub ｜ **许可**：AGPL-3.0 ｜ **星标**：⭐ 9.5k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：M2 ｜ **归属**：M · 移动端能力（M1-M9）
- **项目详情**：RikkaHub is an Android APP that supports for multiple LLM providers.
- **核心能力特点**：能力拆解：M2 移动本地 LLM 应用：原生 Android 多供应商 LLM 聊天客户端，Jetpack Compose 实现，支持 OpenAI、Google、Anthropic 兼容接口切换、MCP 与技能扩展、proot Linux Agent 环境、手机操作、媒体生成、文件记忆与角色卡导入。｜吸收路径：🅱
- **开发环境**：Gradle（JDK） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Linux、Android（✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：A native Android LLM chat client that supports switching between different providers for ｜ 📦 Workspace: a proot-based Linux agent environment；README 佐证：A native Android LLM chat client that supports switching between different providers for ｜ 📦 Workspace: a proot-based Linux agent environment（✅README）

### 15. Mobile-Agent

- **仓库**：https://github.com/X-PLUG/MobileAgent ｜ **许可**：MIT ｜ **星标**：⭐ 9.4k（较 11-20 +16）
- **最近更新**：2026-11-03（46 天前）
- **状态**：活跃
- **能力点**：M3 ｜ **归属**：M · 移动端能力（M1-M9）
- **项目详情**：Mobile-Agent: The Powerful GUI Agent Family
- **核心能力特点**：能力拆解：M3 手机 GUI Agent（v3.5+GUI-Owl）｜吸收路径：🅱🇨🇳
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Android、移动端、iOS（✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`accelerate`、`codetiming`、`datasets`、`dill`、`flash-attn`、`hydra-core`、`liger-kernel`、`numpy`、`pandas`、`peft`、`torch`、`torchvision`（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 openjdk:18-jdk-slim）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：🤗 <a href="https://huggingface.co/collections/mPLUG/gui-owl-15" target="_blank">GUI-Owl-1.5 Collection</a> | ｜ 🤗 <a href="https://huggingface.co/mPLUG/GUI-Owl-32B" target="_blank">GUI-Owl-32B</a> |；README 佐证：🤗 <a href="https://huggingface.co/collections/mPLUG/gui-owl-15" target="_blank">GUI-Owl-1.5 Collection</a> | ｜ 🤗 <a href="https://huggingface.co/mPLUG/GUI-Owl-32B" target="_blank">GUI-Owl-32B</a> |（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 16. FIRERPA

- **仓库**：https://github.com/firerpa/lamda ｜ **许可**：MIT ｜ **星标**：⭐ 8.8k
- **最近更新**：2026-12-06（13 天前，活跃）
- **状态**：活跃
- **能力点**：M3 ｜ **归属**：M · 移动端能力（M1-M9）
- **项目详情**：Android Full-Stack Device Control Platform: WebRTC/H.264 remote desktop, UI/OCR/image-matching automation, one-click MITM, built-in Frida, proxy/VPN/frp/P2P networking, MCP/Agent, 160+ APIs, designed for multi-device clusters and engineered deployments.
- **核心能力特点**：能力拆解：M3 手机 GUI Agent：Android 全栈设备控制平台，设备端直跑服务无需额外依赖，提供浏览器远程桌面（WebRTC/H.264 多用户并发）、选择器链 UI 自动化、虚拟 Display 后台隔离、OCR 与图像匹配、一键 MITM 与内置 Frida，160+ API 适配多设备集群。｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：>=3.6,<3.15；依赖约束 cryptography>=35.0.0、msgpack>=1.0.0、pem==23.1.0（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、Android、服务端、MCP 服务端、移动端、Windows、Linux / POSIX（✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + ✅实测（仓库 pyproject.toml 平台分类器） + 📘文档）
- **运行环境 · 依赖项**：`grpcio-tools>=1.35.0,<=1.82.0`、`grpc-interceptor>=0.13.0,<=0.15.4`、`grpcio>=1.35.0,<=1.82.0`、`cryptography>=35.0.0`、`msgpack>=1.0.0`、`asn1crypto>=1.0.0,<2`、`pem==23.1.0`、`mitmproxy`、`dnspython`、`packaging`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 alpine:3.15、debian:bullseye-slim）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：**FIRERPA Android** ｜ AI-Powered Automation ｜ <h6>An all-in-one Android automation framework that combines on-device services, AI-ready agents, and extensible tool invocation.</h6>；README 佐证：**FIRERPA Android** ｜ AI-Powered Automation ｜ <h6>An all-in-one Android automation framework that combines on-device services, AI-ready agents, and extensible tool invocation.</h6>（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 17. phone-harness

- **仓库**：https://github.com/phone-harness/phone-harness ｜ **许可**：MIT ｜ **星标**：⭐ 7.2k
- **最近更新**：2026-12-11（8 天前，活跃）
- **状态**：活跃
- **能力点**：B4 M3 ｜ **归属**：M · 移动端能力（M1-M9）
- **项目详情**：let your agent control your phone
- **核心能力特点**：能力拆解：M3 手机 GUI Agent：手机操作工具：让编码代理通过投屏或调试桥直接滚动、点击、输入与读屏，无需越狱或安装受控端。 / B4 桌面 GUI 操作｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：移动端（✅实测（GitHub topics））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 18. AppAgent

- **仓库**：https://github.com/TencentQQGYLab/AppAgent ｜ **许可**：MIT ｜ **星标**：⭐ 6.9k（较 11-20 +4）
- **最近更新**：2025-03-19（640 天前，停更风险）
- **状态**：停更640天
- **能力点**：M3 ｜ **归属**：M · 移动端能力（M1-M9）
- **项目详情**：AppAgent: Multimodal Agents as Smartphone Users, an LLM-based multimodal agent framework designed to operate smartphone apps.
- **核心能力特点**：能力拆解：M3 Android 自主操作 ⚠️｜吸收路径：🅳
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python ≥3.x（✅实测（README「All scripts in this project are written in Python 3」，未指定小版本））
- **运行环境 · 系统平台**：Android（📘文档）
- **运行环境 · 依赖项**：`argparse`、`colorama`、`dashscope`、`opencv-python`、`pyshine`、`pyyaml`、`requests`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：__[2023.12.26]__: Added Tips（#tips） section for better use experience; added instruction for using the **Android Studio emulator** for ｜ users who do not have Android devices.；需配置 API Key/环境变量；README 佐证：__[2023.12.26]__: Added Tips（#tips） section for better use experience; added instruction for using the **Android Studio emulator** for ｜ users who do not have Android devices.（✅README + 📘文档）

### 19. esp32-iphone-agent

- **仓库**：https://github.com/onehumanbeing/esp32-iphone-agent ｜ **许可**：MIT ｜ **星标**：⭐ 6.1k
- **最近更新**：2026-12-11（8 天前，活跃）
- **状态**：活跃
- **能力点**：F16 M3 ｜ **归属**：M · 移动端能力（M1-M9）
- **项目详情**：Manina AI: let an AI model use a real iPhone with a $7 ESP32: AirPlay eyes, USB HID hands, any OpenAI-compatible vision model. No Mac, no developer account, no jailbreak.
- **核心能力特点**：能力拆解：M3 手机 GUI Agent：低成本手机操作套件：用几美元的开发板充当眼睛与手，经投屏与模拟输入操控真机，配合开放权重定位模型。 / F16 AI 可穿戴/随身硬件｜吸收路径：🅳读源码
- **开发环境**：SwiftPM / Xcode ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：macOS、Linux、iOS、服务端、MCP 服务端、移动端、Android（✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`androidx.compose.material3:material3`、`androidx.compose.material:material-icons-extended`、`androidx.compose.ui:ui`、`androidx.compose.ui:ui-tooling-preview`、`androidx.activity:activity-compose:1.10.1`、`androidx.lifecycle:lifecycle-viewmodel-compose:2.9.1`、`androidx.lifecycle:lifecycle-runtime-compose:2.9.1`、`androidx.core:core-ktx:1.16.0`、`androidx.browser:browser:1.8.0`、`org.jetbrains.kotlinx:kotlinx-coroutines-android:1.10.2`、S3（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：<b>Works on every iPhone from iPhone 8 to the latest (iOS 16.4+) and on Android 6.0+.</b><br> ｜ **Shared free line busy (HTTP 503)?** Switch to your own OpenAI-compatible or Manina API key in **Settings › Model**, or ping @iamhenryyuan（https://x.com/iamhenryyuan）.；需配置 API Key/环境变量；README 佐证：<b>Works on every iPhone from iPhone 8 to the latest (iOS 16.4+) and on Android 6.0+.</b><br> ｜ **Shared free line busy (HTTP 503)?** Switch to your own OpenAI-compatible or Manina API key in **Settings › Model**, or ping @iamhenryyuan（https://x.com/iamhenryyuan）.（✅README + 📘文档）

### 20. Enchanted

- **仓库**：https://github.com/gluonfield/enchanted ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 6.0k（较 11-20 +1）
- **最近更新**：2026-07-07（165 天前）
- **状态**：改名→gluonfield/enchanted（原 AugustDev/enchanted）
- **能力点**：M2 ｜ **归属**：M · 移动端能力（M1-M9）
- **项目详情**：Enchanted is iOS and macOS app for chatting with private self hosted language models such as Llama2, Mistral or Vicuna using Ollama.
- **核心能力特点**：能力拆解：M2 iOS Ollama 客户端｜吸收路径：🅳
- **开发环境**：SwiftPM / Xcode ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：iOS、macOS（✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：macOS Spotlight panel <kbd>Ctrl</kbd>+<kbd>⌘</kbd>+<kbd>K</kbd>；README 佐证：macOS Spotlight panel <kbd>Ctrl</kbd>+<kbd>⌘</kbd>+<kbd>K</kbd>（✅README）

### 21. AidLearning-FrameWork

- **仓库**：https://github.com/aidlearning/AidLearning-FrameWork ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 5.8k
- **最近更新**：2026-04-02（261 天前，停更风险）
- **状态**：停更261天
- **能力点**：M1 M2 ｜ **归属**：M · 移动端能力（M1-M9）
- **项目详情**：🔥🔥🔥AidLearning is a powerful AIOT development platform, AidLearning builds a linux env supporting GUI, deep learning and visual IDE on Android...Now Aid supports CPU+GPU+NPU for inference with high performance acceleration...Linux on Android or HarmonyOS
- **核心能力特点**：能力拆解：M2 移动本地 LLM 应用：手机上的 Linux 开发环境：在安卓上跑原生桌面与终端，配套异构算力调度与模型部署工具链，可作端侧调试底座。 / M1 端侧推理引擎｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：iOS、Android、Linux、macOS（✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：CUDA/ROCm 加速环境（📘文档）
- **运行环境 · 部署要求**：README 佐证：AidLux** 是一个基于 ARM 架构的跨生态（Android/HarmonyOS + Linux）一站式 AIoT 应用开发和部署平台。它打破了 Android 与 Linux 的生态壁垒，让你可以在 Android 手机、平板或边缘计算设备上，同时获得原生的 Linux 桌面环境和 AI 开发能力。 ｜ **全新桌面环境**：默认桌面环境由 Xfce 升级为 **Ubuntu-desktop**，提供更现代、更完整的 Linux 桌面体验。；README 佐证：AidLux** 是一个基于 ARM 架构的跨生态（Android/HarmonyOS + Linux）一站式 AIoT 应用开发和部署平台。它打破了 Android 与 Linux 的生态壁垒，让你可以在 Android 手机、平板或边缘计算设备上，同时获得原生的 Linux 桌面环境和 AI 开发能力。 ｜ **全新桌面环境**：默认桌面环境由 Xfce 升级为 **Ubuntu-desktop**，提供更现代、更完整的 Linux 桌面体验。（✅README）

### 22. iPhone-use

- **仓库**：https://github.com/zhongerxin/iPhone-use ｜ **许可**：MIT ｜ **星标**：⭐ 5.2k
- **最近更新**：2026-10-22（58 天前）
- **状态**：活跃
- **能力点**：B1 M3 ｜ **归属**：M · 移动端能力（M1-M9）
- **项目详情**：让 Codex 通过 USB 操作真实 iPhone：引导安装、App 自动化、实时屏幕与截图回退。
- **核心能力特点**：能力拆解：M3 手机 GUI Agent：手机操作插件：经调试服务连接真机，把打开应用、读屏、点击与输入封装成工具，附实时画面与安装向导。 / B1 MCP 服务端开发｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.11（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：macOS、iOS（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：两者都支持通过 USB 操作真实 iPhone，并在侧边栏显示实时画面；共用本机的设备配置、WDA 构建和操作锁，已配置过的手机优先复用。依赖仍是 macOS、完整 Xcode、Python、Node.js / npm 和 USB iPhone，安装这两个适配版无需 Codex CLI。适配版默认关闭匿名使用统计。 ｜ macOS 与 Codex、WorkBuddy 或豆包工作 | 运行本地 MCP 服务与屏幕侧边栏；Codex 版安装另需 Codex CLI |；README 佐证：两者都支持通过 USB 操作真实 iPhone，并在侧边栏显示实时画面；共用本机的设备配置、WDA 构建和操作锁，已配置过的手机优先复用。依赖仍是 macOS、完整 Xcode、Python、Node.js / npm 和 USB iPhone，安装这两个适配版无需 Codex CLI。适配版默认关闭匿名使用统计。 ｜ macOS 与 Codex、WorkBuddy 或豆包工作 | 运行本地 MCP 服务与屏幕侧边栏；Codex 版安装另需 Codex CLI |（✅README）

### 23. andee

- **仓库**：https://github.com/kuafuai/andee ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 5.1k
- **最近更新**：2026-11-28（21 天前，活跃）
- **状态**：活跃
- **能力点**：F5 M3 ｜ **归属**：M · 移动端能力（M1-M9）
- **项目详情**：Andee lives on your phone or Mac and uses any app like you do—no integrations, no root, any model; memory and passwords never leave your device | Andee 住进你的手机或 Mac，像你一样操作任何 App——无需集成、无需 Root、支持任意模型，记忆和密码绝不离开设备。
- **核心能力特点**：能力拆解：M3 手机 GUI Agent：随身个人代理：住在手机与电脑里，像人一样操作任意应用，带本地记忆与密码保管，任务可转交助手继续。 / F5 个人助理网关｜吸收路径：🅱
- **开发环境**：Gradle（JDK） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux、Android、移动端、Windows、macOS（✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`org.java-websocket:Java-WebSocket:1.5.7`、`com.squareup.okhttp3:okhttp:4.12.0`、`com.github.mik3y:usb-serial-for-android:3.8.1`、`androidx.camera:camera-core:$camerax_version`、`androidx.camera:camera-camera2:$camerax_version`、`androidx.camera:camera-lifecycle:$camerax_version`、`androidx.camera:camera-view:$camerax_version`、`com.google.mlkit:barcode-scanning:17.2.0`、`com.google.zxing:core:3.5.3`、`org.json:json:20240303`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：No root. No custom ROM. <b>One APK on Android, one app on the Mac.</b> ｜ Runs on | your own phone and Mac | your own Mac, Windows or Linux | OpenAI's cloud, each with its own cloud computer | Google's cloud |；README 佐证：No root. No custom ROM. <b>One APK on Android, one app on the Mac.</b> ｜ Runs on | your own phone and Mac | your own Mac, Windows or Linux | OpenAI's cloud, each with its own cloud computer | Google's cloud |（✅README）

### 24. mobile-agent-testers

- **仓库**：https://github.com/pierridotite/mobile-agent-testers ｜ **许可**：MIT ｜ **星标**：⭐ 4.4k
- **最近更新**：2026-12-11（8 天前，活跃）
- **状态**：活跃
- **能力点**：A13 M3 ｜ **归属**：M · 移动端能力（M1-M9）
- **项目详情**：AI testers that use your mobile app like real users. 20 Claude Code agents on 20 iOS and Android phones, in parallel, on GitHub Actions. They report broken flows, translation, layout and accessibility bugs.
- **核心能力特点**：能力拆解：M3 手机 GUI Agent：移动端自动测试：用多个带人格设定的代理在真机或模拟器上跑应用，产出含截图的缺陷报告并汇总。 / A13 评测 harness｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.13（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：macOS、Linux、Android、Flutter 跨端、iOS、移动端、React Native、CUDA/ROCm（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：No test scripts to write. Each tester is a Claude Code agent with its own iOS ｜ Simulator or Android emulator on GitHub Actions. It plays a persona (iPhone SE；需配置 API Key/环境变量；README 佐证：No test scripts to write. Each tester is a Claude Code agent with its own iOS ｜ Simulator or Android emulator on GitHub Actions. It plays a persona (iPhone SE（✅README + 📘文档）

### 25. local-dream

- **仓库**：https://github.com/xororz/local-dream ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 4.3k
- **最近更新**：2026-12-02（17 天前，活跃）
- **状态**：活跃
- **能力点**：E1 M2 ｜ **归属**：M · 移动端能力（M1-M9）
- **项目详情**：Run Stable Diffusion on Android Devices with Snapdragon NPU acceleration. Also supports CPU/GPU inference.
- **核心能力特点**：能力拆解：M2 移动本地 LLM 应用：手机端图像生成应用：把扩散模型搬到安卓并调用芯片神经网络加速，支持文生图、图生图与局部重绘。 / E1 可控图像生成管线｜吸收路径：🅱
- **开发环境**：Gradle（JDK） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Android（✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：CUDA/ROCm 加速环境（📘文档）
- **运行环境 · 部署要求**：README 佐证：Android Stable Diffusion with Snapdragon NPU acceleration** ｜ _Also supports CPU/GPU inference_；README 佐证：Android Stable Diffusion with Snapdragon NPU acceleration** ｜ _Also supports CPU/GPU inference_（✅README）

### 26. OGAM

- **仓库**：https://github.com/off-grid-ai/OGAM ｜ **许可**：MIT ｜ **星标**：⭐ 3.9k
- **最近更新**：2026-12-11（8 天前，活跃）
- **状态**：活跃
- **能力点**：C5 M2 ｜ **归属**：M · 移动端能力（M1-M9）
- **项目详情**：The Swiss Army Knife of Offline AI. Chat, see, speak, and generate images on your phone or Mac — GGUF LLMs, vision, Whisper speech-to-text, Stable Diffusion, tool calling, and local-network servers. Runs on your CPU, GPU, or NPU. No account, no API key, zero data leaves your device.
- **核心能力特点**：能力拆解：M2 移动本地 LLM 应用：离线 AI 套件：在手机或电脑上统一跑本地模型、识图、语音转写与生图，支持工具调用与局域网互传，数据不出设备。 / C5 端侧推理｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Android、iOS、macOS、移动端、React Native（✅实测（GitHub topics））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 27. DSHA

- **仓库**：https://github.com/DSH-APP/DSHA ｜ **许可**：MIT ｜ **星标**：⭐ 3.8k
- **最近更新**：2026-11-27（22 天前，活跃）
- **状态**：活跃
- **能力点**：M3 M6 ｜ **归属**：M · 移动端能力（M1-M9）
- **项目详情**：免 ROOT 免 Termux，在手机上跑 DeepSeek Harness。完整 Ubuntu 环境 + proroot 零 ptrace 开销 · AI 输出实时上屏 · ADB 直连 · 数据不丢
- **核心能力特点**：能力拆解：M3 手机 GUI Agent：免 ROOT 免 Termux，在安卓手机上跑完整 DeepSeek Harness（内置 Ubuntu 镜像 + proroot 零 ptrace 沙箱，AI 输出实时上屏，ADB 无线直连）/ M6 移动端 SDK/基建（原仓库 qiannianhuanxiang/DSHA 已迁至 DSH-APP 组织）｜吸收路径：🅱
- **开发环境**：Maven / Gradle（JDK） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux、Android、浏览器/Web（✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`androidx.appcompat:appcompat:1.6.1`、`androidx.webkit:webkit:1.15.0`、`com.google.android.material:material:1.11.0`、`com.termux.termux-app:terminal-view:0.118.0`、`com.google.code.gson:gson:2.13.1`、`org.bouncycastle:bcprov-jdk15to18:1.85.2`、`org.yaml:snakeyaml:2.4`、`junit:junit:4.13.2`、`org.robolectric:robolectric:4.15.1`、`androidx.collection:collection:1.2.0`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：<b>DeepSeek Harness launcher for Android</b><br> ｜ <strong><a href="https://ai.onyxaxis.org/">Axis AI</a></strong> is a free, public-interest AI platform.；浏览器端使用；需配置 API Key/环境变量；README 佐证：<b>DeepSeek Harness launcher for Android</b><br> ｜ <strong><a href="https://ai.onyxaxis.org/">Axis AI</a></strong> is a free, public-interest AI platform.（✅README + 📘文档）

### 28. LLMFarm

- **仓库**：https://github.com/guinmoon/LLMFarm ｜ **许可**：MIT ｜ **星标**：⭐ 2.1k（较 11-20 +3）
- **最近更新**：2026-01-30（323 天前，停更风险）
- **状态**：停更323天
- **能力点**：M2 ｜ **归属**：M · 移动端能力（M1-M9）
- **项目详情**：llama and other large language models on iOS and MacOS offline using GGML library.
- **核心能力特点**：能力拆解：M2 iOS llama.cpp 前端 ⚠️｜吸收路径：🅳
- **开发环境**：Make / CMake + C 编译器 ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：iOS、macOS（✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 29. ollama-app

- **仓库**：https://github.com/JHubi1/ollama-app ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 1.8k（较 11-20 -1）
- **最近更新**：2026-10-03（77 天前）
- **状态**：活跃
- **能力点**：M2 ｜ **归属**：M · 移动端能力（M1-M9）
- **项目详情**：A modern and easy-to-use client for Ollama
- **核心能力特点**：能力拆解：M2 Android Ollama 客户端｜吸收路径：🅳
- **开发环境**：Flutter / Dart SDK ｜ **版本要求**：JDK ≥17（✅实测（GitHub Actions java-version））
- **运行环境 · 系统平台**：Linux、Windows、Android、命令行工具（✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：Windows app data is kept at: C:\Users\[user]\AppData\Roaming\JHubi1\Ollama App ｜ sudo apt-get update；README 佐证：Windows app data is kept at: C:\Users\[user]\AppData\Roaming\JHubi1\Ollama App ｜ sudo apt-get update（✅README）

### 30. MobileLLM

- **仓库**：https://github.com/facebookresearch/MobileLLM ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 1.5k（较 11-20 +1）
- **最近更新**：2026-04-30（233 天前，停更风险）
- **状态**：停更233天
- **能力点**：M5 ｜ **归属**：M · 移动端能力（M1-M9）
- **项目详情**：MobileLLM Optimizing Sub-billion Parameter Language Models for On-Device Use Cases. In ICML 2024.
- **核心能力特点**：能力拆解：M5 移动架构｜吸收路径：🅳
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python ≥3.9（参考下限）；依赖约束 pytorch>=2.0（✅README（依赖版本约束））
- **运行环境 · 系统平台**：CUDA/ROCm（📘文档）
- **运行环境 · 依赖项**：CUDA/ROCm 加速环境（📘文档）
- **运行环境 · 部署要求**：README 佐证：Oct 30, 2024: 🚀 MobileLLM models are publicly available on HuggingFace（https://huggingface.co/collections/facebook/mobilellm-6722be18cb86c20ebe113e95） ｜ python 3.9, pytorch >= 2.0；README 佐证：Oct 30, 2024: 🚀 MobileLLM models are publicly available on HuggingFace（https://huggingface.co/collections/facebook/mobilellm-6722be18cb86c20ebe113e95） ｜ python 3.9, pytorch >= 2.0（✅README）

### 31. UI-Venus

- **仓库**：https://github.com/inclusionAI/UI-Venus ｜ **许可**：未检出 ｜ **星标**：⭐ 1.1k
- **最近更新**：2026-10-28（52 天前）
- **状态**：活跃
- **能力点**：M3 ｜ **归属**：M · 移动端能力（M1-M9）
- **项目详情**：UI-Venus is a general-purpose foundation GUI agent for mobile apps, web platforms, and desktop operating systems using only screenshots as input.
- **核心能力特点**：能力拆解：M3 手机 GUI Agent：通用手机 GUI 基础模型（跨应用操作）｜吸收路径：🅳读源码
- **开发环境**：浏览器 + 静态托管 ｜ **版本要求**：现代浏览器（参考）；依赖约束 python=3.11（✅README（依赖版本约束））
- **运行环境 · 系统平台**：移动端、Android（✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`Pillow`、`numpy`、`tqdm`、`openai`、`playwright`、`pyyaml`、`requests`、`socksio`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：conda create -n ui-venus-2 python=3.11 -y ｜ conda activate ui-venus-2；README 佐证：conda create -n ui-venus-2 python=3.11 -y ｜ conda activate ui-venus-2（✅README）

### 32. android_world

- **仓库**：https://github.com/google-research/android_world ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 1.0k（较 11-20 +8）
- **最近更新**：2026-11-10（39 天前）
- **状态**：活跃
- **能力点**：M3 ｜ **归属**：M · 移动端能力（M1-M9）
- **项目详情**：AndroidWorld is an environment and benchmark for autonomous agents
- **核心能力特点**：能力拆解：M3 Android Agent 基准｜吸收路径：🅳
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.11；依赖约束 gad_source=1（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、Android（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`absl-py`、`android_env`、`dm_env`、`thefuzz`、`google-generativeai`、`grpcio-tools`、`protobuf`、`immutabledict`、`IPython`、`jsonschema`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 openjdk:18-jdk-slim）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：AndroidWorld ｜ <a href="https://google-research.github.io/android_world/">Website</a> •；README 佐证：<a href="https://google-research.github.io/android_world/">Website</a> • ｜ <a href="https://google-research.github.io/android_world/task_list.html">Tasks</a> •（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 33. EdgeTAM

- **仓库**：https://github.com/facebookresearch/EdgeTAM ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 1.0k
- **最近更新**：2026-01-27（326 天前，停更风险）
- **状态**：停更326天
- **能力点**：M5 ｜ **归属**：M · 移动端能力（M1-M9）
- **项目详情**：[CVPR 2025] Official PyTorch implementation of "EdgeTAM: On-Device Track Anything Model"
- **核心能力特点**：能力拆解：M5 移动专用模型：端侧可跟踪分割模型｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.10.0（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：macOS、iOS（📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：pip install -e . ｜ pip install -e ".[notebooks]"；README 佐证：pip install -e . ｜ pip install -e ".[notebooks]"（✅README）

### 34. mobile-vision

- **仓库**：https://github.com/facebookresearch/mobile-vision ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 923
- **最近更新**：2026-10-21（59 天前）
- **状态**：活跃
- **能力点**：M5 ｜ **归属**：M · 移动端能力（M1-M9）
- **项目详情**：Mobile vision models and code
- **核心能力特点**：能力拆解：M5 移动专用模型：Meta 的移动端视觉模型与代码｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：>=3.6（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`iopath`、`diskcache`、`termcolor`、`cloudpickle`、`tabulate`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：title={ChamNet: Towards Efficient Network Design through Platform-Aware Model Adaptation},；README 佐证：title={ChamNet: Towards Efficient Network Design through Platform-Aware Model Adaptation},（✅README）

### 35. mobilegym

- **仓库**：https://github.com/Purewhiter/mobilegym ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 877
- **最近更新**：2026-11-16（33 天前）
- **状态**：活跃
- **能力点**：M3 ｜ **归属**：M · 移动端能力（M1-M9）
- **项目详情**：[EMNLP 2026] MobileGym: A Verifiable and Highly Parallel Simulation Platform for Mobile GUI Agent Research · 浏览器里运行的安卓模拟器 · Browser-hosted Android Simulator · Verifiable Evaluation · Scalable Online R
- **核心能力特点**：能力拆解：M3 手机 GUI Agent：可验证、高并行的手机 GUI 评测环境｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Node.js 22（✅实测（GitHub Actions 工作流版本矩阵））
- **运行环境 · 系统平台**：Linux、Android、移动端（✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`openai`、`playwright`、`pytest-xdist`、`pillow`、`tqdm`、`opencc-python-reimplemented`、`accelerate`、`codetiming`、`datasets`、`dill`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：MobileGym: A Verifiable and Highly Parallel Simulation Platform for Mobile GUI Agent Research ｜ npm install；README 佐证：MobileGym: A Verifiable and Highly Parallel Simulation Platform for Mobile GUI Agent Research ｜ pip install -r bench_env/requirements.txt（✅README）

### 36. MobiLlama

- **仓库**：https://github.com/mbzuai-oryx/MobiLlama ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 671
- **最近更新**：2025-05-10（588 天前，停更风险）
- **状态**：停更588天
- **能力点**：M5 ｜ **归属**：M · 移动端能力（M1-M9）
- **项目详情**：[ICLR-2025-SLLM Spotlight 🔥]MobiLlama : Small Language Model tailored for edge devices
- **核心能力特点**：能力拆解：M5 移动专用模型：端侧小语言模型（ICLR Spotlight）｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python ≥3.9（参考下限）；依赖约束 python=3.10（✅README（依赖版本约束））
- **运行环境 · 系统平台**：移动端、Android（✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`torch`、`lightning`、`flash_attn`、`transformers`、`fire`、`wandb`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：MobiLlama-05B           | HuggingFace（https://huggingface.co/MBZUAI/MobiLlama-05B）  | ｜ MobiLlama-08B           | HuggingFace（https://huggingface.co/MBZUAI/MobiLlama-08B） |；README 佐证：MobiLlama-05B           | HuggingFace（https://huggingface.co/MBZUAI/MobiLlama-05B）  | ｜ MobiLlama-08B           | HuggingFace（https://huggingface.co/MBZUAI/MobiLlama-08B） |（✅README）

### 37. android-agent

- **仓库**：https://github.com/ghost-in-the-droid/android-agent ｜ **许可**：MIT ｜ **星标**：⭐ 430
- **最近更新**：2026-11-15（34 天前）
- **状态**：活跃
- **能力点**：M3 ｜ **归属**：M · 移动端能力（M1-M9）
- **项目详情**：Give any AI agent a real phone: Android over ADB, iPhone over WebDriverAgent. 66 MCP tools, a Skill Hub with 117 skills for 113 apps, and human-in-the-loop steps (a person solves the captcha, the agen
- **核心能力特点**：能力拆解：M3 手机 GUI Agent：把真实 Android/iPhone 交给 Agent 操控｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.10（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、Android、iOS、移动端、ARM、浏览器/Web、CUDA/ROCm、macOS（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`license`、`keywords`、`classifiers`、`fastapi`、`org.nanohttpd:nanohttpd:2.3.1`、`io.github.webrtc-sdk:android:137.7151.05`、`org.java-websocket:Java-WebSocket:1.5.7`、`androidx.core:core-ktx:1.13.1`、`androidx.appcompat:appcompat:1.7.0`、`junit:junit:4.13.2`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 emu-1、emu-2、emu-3、langfuse、langfuse-db）；README 佐证：<!-- mcp-name: io.github.ghost-in-the-droid/android-agent --> ｜ <a href="https://github.com/ghost-in-the-droid/android-agent/releases/latest">Releases</a> &middot;；README 佐证：<!-- mcp-name: io.github.ghost-in-the-droid/android-agent --> ｜ <a href="https://github.com/ghost-in-the-droid/android-agent/releases/latest">Releases</a> &middot;（✅README + ✅实测（仓库 compose 文件））

### 38. SmolVLM 家族

- **仓库**：https://huggingface.co/blog/smolvlm2 ｜ **许可**：未检出 ｜ **星标**：⭐ —
- **最近更新**：未检出（以官方仓库活动为准）
- **状态**：非 GitHub 仓库
- **能力点**：M5 ｜ **归属**：M · 移动端能力（M1-M9）
- **项目详情**：M5 端侧小 VLM（256M/500M/2.2B+视频；无独立 GitHub 仓库，权重/文档在 HF Hub 与博客）
- **核心能力特点**：能力拆解：M5 端侧小 VLM（256M/500M/2.2B+视频；无独立 GitHub 仓库，权重/文档在 HF Hub 与博客）｜吸收路径：🅱
- **开发环境**：推理框架侧（vLLM / SGLang / transformers）+ 权重文件（不在本仓库） ｜ **版本要求**：未检出（权重与模型发布类：仓库主体是权重/模型发布；运行前提在推理框架与权重版本（vLLM/transformers + 权重文件），不在仓库内声明版本下限；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：权重与模型发布类）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

<a id="grp-voice"></a>
## 端侧语音与隐私生态（19 项）

> 常驻监听与本地隐私相关的一层：端侧语音（唤醒/ASR/TTS）与自托管隐私应用。对应《能力索引》**能力编号 M4 端侧语音、M8 隐私生态应用**。**选型要点**：离线唤醒与 ASR 看 sherpa-onnx / whisper.cpp / Vosk / openWakeWord；本地隐私应用看 Immich / Home Assistant / Ente。

### 1. Immich

- **仓库**：https://github.com/immich-app/immich ｜ **许可**：AGPL-3.0 ｜ **星标**：⭐ 120.1k（较 11-20 +598）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：M8 ｜ **归属**：M · 移动端能力（M1-M9）
- **项目详情**：High performance self-hosted photo and video management solution.
- **核心能力特点**：能力拆解：M8 自托管相册+ML 人脸/语义搜索（全平台 App）｜吸收路径：🅱
- **开发环境**：Node.js + npm/pnpm（npm 包 immich-monorepo） ｜ **版本要求**：未检出（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：macOS、Linux、Windows、Flutter 跨端、移动端、可自托管、CUDA/ROCm（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（GitHub topics））
- **运行环境 · 依赖项**：`prettier`、`prettier-plugin-sort-json`、`fastq`、`semver`、`chokidar`、`fast-glob`、`lodash-es`、`micromatch`（✅实测（npm dependencies） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 app_node_modules、build_cache、cli_node_modules、coverage、database）；README 佐证：API Keys                                     | N/A    | Yes |；npm 包 @immich/cli 3.4.2；需配置 API Key/环境变量；README 佐证：API Keys                                     | N/A    | Yes |（✅README + ✅实测（npm） + ✅实测（仓库 compose 文件） + 📘文档）

### 2. RuView

- **仓库**：https://github.com/ruvnet/RuView ｜ **许可**：MIT ｜ **星标**：⭐ 107.2k
- **最近更新**：2026-12-13（6 天前，活跃）
- **状态**：活跃
- **能力点**：F16 M8 ｜ **归属**：M · 移动端能力（M1-M9）
- **项目详情**：π RuView turns commodity WiFi signals into real-time spatial intelligence, vital sign monitoring, and presence detection — all without a single pixel of video.
- **核心能力特点**：能力拆解：M8 隐私生态应用：WiFi 感知空间智能平台：用 ESP32 采集信道状态信息，隔墙检测人员存在、呼吸心率与活动姿态，免摄像头免穿戴；每节点输出原始信号加推断语义实体，接入 Home Assistant 与 Matter，附 CSI 录制训练、LoRA 档位切换与 AI 操作员引导 / F16 AI 可穿戴/随身硬件｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.10–3.13（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：macOS、Linux、Windows、浏览器/Web、WebAssembly、CUDA/ROCm、容器化（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`gradio`、`numpy`、`scipy`、`pydantic`、`pydantic-settings`、S3（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：π RuView is a WiFi sensing platform that turns radio signals into spatial intelligence. ｜ **Local automation** — HOMECORE provides state, history, automations, signed Wasm plugins, voice hooks, and HomeKit support；README 佐证：π RuView is a WiFi sensing platform that turns radio signals into spatial intelligence. ｜ **Local automation** — HOMECORE provides state, history, automations, signed Wasm plugins, voice hooks, and HomeKit support（✅README）

### 3. Home Assistant

- **仓库**：https://github.com/home-assistant/core ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 92.6k（较 11-20 +181）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：M8 ｜ **归属**：M · 移动端能力（M1-M9）
- **项目详情**：:house_with_garden: Open source home automation that puts local control and privacy first.
- **核心能力特点**：能力拆解：M8 家庭语音中枢（Voice PE+Wyoming 全本地管线）｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.14.2（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：`license-files`、`authors`、`keywords`、`classifiers`、`aiodns`、`aiogithubapi`、`aiohttp`、`aiohttp_cors`、`aiohttp-fast-zlib`、`aiohttp-asyncmdnsresolver`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 ${BUILD_FROM}、mcr.microsoft.com/vscode/devcontainers/base:debian）（✅实测（仓库 Dockerfile））

### 4. PhotoPrism

- **仓库**：https://github.com/photoprism/photoprism ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 40.5k（较 11-20 +14）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：M8 ｜ **归属**：M · 移动端能力（M1-M9）
- **项目详情**：AI-Powered Photos App 🌈💎✨
- **核心能力特点**：能力拆解：M8 自托管相册（TF 人脸/分类）｜吸收路径：🅱
- **开发环境**：go modules ｜ **版本要求**：Go ≥1.27（✅实测（仓库 go.mod））
- **运行环境 · 系统平台**：Linux、可自托管、Android、iOS（✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`filippo.io/edwards25519`、`github.com/Azure/go-ntlmssp`、`github.com/KyleBanks/depth`、`github.com/beorn7/perks`、`github.com/boombuler/barcode`、`github.com/bytedance/gopkg`、`github.com/bytedance/sonic`、`github.com/bytedance/sonic/loader`、`github.com/cespare/xxhash/v2`、`github.com/chzyer/readline`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 default、dummy-ldap、dummy-lldap、dummy-oidc、dummy-webdav）；README 佐证：Use compatible apps（https://docs.photoprism.app/user-guide/native-apps/） like PhotoSync（https://link.photoprism.app/photosync） to back up iOS and Android phones in the background；README 佐证：Use compatible apps（https://docs.photoprism.app/user-guide/native-apps/） like PhotoSync（https://link.photoprism.app/photosync） to back up iOS and Android phones in the background（✅README + ✅实测（仓库 compose 文件））

### 5. frigate

- **仓库**：https://github.com/blakeblackshear/frigate ｜ **许可**：MIT ｜ **星标**：⭐ 38.5k
- **最近更新**：2026-12-11（8 天前，活跃）
- **状态**：活跃
- **能力点**：H1 M8 ｜ **归属**：M · 移动端能力（M1-M9）
- **项目详情**：NVR with realtime local object detection for IP cameras
- **核心能力特点**：能力拆解：M8 隐私生态应用：本地化 NVR 录像机：低开销运动检测先定位、仅在必要时触发目标检测进程，MQTT 对接 Home Assistant，按检测对象留存录像、24/7 录制、RTSP 转推与 WebRTC 低延迟实时预览 / H1 目标检测 / 开放词汇检测｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux、CUDA/ROCm（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：`ruff`、`types-peewee`、`numpy`、`openvino`、`aiofiles`、`click`、`aiohttp`、`starlette`、`starlette-context`、`fastapi`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 devcontainer、mqtt）；镜像含 CUDA 运行时（✅实测（Dockerfile） + ✅实测（仓库 compose 文件））

### 6. ente

- **仓库**：https://github.com/ente/ente ｜ **许可**：AGPL-3.0 ｜ **星标**：⭐ 30.5k（较 11-20 +262）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：改名→ente/ente（原 ente-io/ente）
- **能力点**：E2 M8 ｜ **归属**：M · 移动端能力（M1-M9）
- **项目详情**：💚 End-to-end encrypted cloud for everything.
- **核心能力特点**：能力拆解：M8 E2EE 相册+ML｜吸收路径：🅱
- **开发环境**：Flutter / Dart SDK ｜ **版本要求**：JDK ≥17（✅实测（GitHub Actions java-version））
- **运行环境 · 系统平台**：macOS、Linux、Windows、Android、Flutter 跨端、iOS（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`androidx.activity:activity-compose:1.8.2`、`androidx.compose.animation:animation`、`androidx.compose.material3:material3`、`androidx.compose.material:material-icons-core`、`androidx.compose.material:material-icons-extended`、`androidx.compose.ui:ui`、`androidx.compose.ui:ui-text`、`androidx.compose.ui:ui-tooling-preview`、`androidx.core:core-ktx:1.12.0`、`androidx.datastore:datastore-preferences:1.1.1`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 ente-cli）；README 佐证：Protect your most important documents, credentials, and notes with end-to-end encryption. Share privately with people you trust, and set up access for emergencies. Available for iOS and Android.；README 佐证：Protect your most important documents, credentials, and notes with end-to-end encryption. Share privately with people you trust, and set up access for emergencies. Available for iOS and Android.（✅README + ✅实测（仓库 compose 文件））

### 7. sherpa-onnx

- **仓库**：https://github.com/k2-fsa/sherpa-onnx ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 16.2k（较 11-20 +200）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：M4 ｜ **归属**：M · 移动端能力（M1-M9）
- **项目详情**：Speech-to-text, text-to-speech, speaker diarization, speech enhancement, source separation, and VAD using next-gen Kaldi with onnxruntime without Internet connection. Support embedded systems, Android, iOS, HarmonyOS, Raspberry Pi, RISC-V, RK NPU, Axera NPU, Ascend NPU, x86_64 servers, websocket server/client, support…
- **核心能力特点**：能力拆解：M4 端侧 ASR/TTS/VAD 全家桶｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：>=3.7；依赖约束 sherpa-onnx-core==2.0.3（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：macOS、Linux、Windows、Android、ARM、iOS、CUDA/ROCm、浏览器/Web（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`sherpa-onnx-core==2.0.3`、`sherpa-onnx-core`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 ubuntu:22.04）；README 佐证：Supported platforms ｜ Architecture| Android | iOS     | Windows    | macOS | linux | HarmonyOS |；PyPI 官方包 sherpa-onnx 2.0.3（pip/uv 安装）；README 佐证：Supported platforms ｜ Architecture| Android | iOS     | Windows    | macOS | linux | HarmonyOS |（✅README + ✅实测（PyPI） + ✅实测（仓库 Dockerfile））

### 8. Vosk

- **仓库**：https://github.com/alphacep/vosk-api ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 15.3k（较 11-20 +17）
- **最近更新**：2026-10-15（65 天前）
- **状态**：活跃
- **能力点**：M4 ｜ **归属**：M · 移动端能力（M1-M9）
- **项目详情**：Offline speech recognition API for Android, iOS, Raspberry Pi and servers with Python, Java, C# and Node
- **核心能力特点**：能力拆解：M4 离线 ASR｜吸收路径：🅰
- **开发环境**：go modules ｜ **版本要求**：Go ≥1.16（✅实测（仓库 go.mod go 指令））
- **运行环境 · 系统平台**：Linux、Android、iOS（✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`async`、`ffi-napi`、`mic`、`ref-napi`、`wav`（✅实测（仓库 package.json dependencies））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 ${DOCKCROSS_IMAGE}、debian:11）；镜像含 CUDA 运行时；README 佐证：Vosk scales from small devices like Raspberry Pi or Android smartphone to；README 佐证：Vosk scales from small devices like Raspberry Pi or Android smartphone to（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 9. Moonshine

- **仓库**：https://github.com/moonshine-ai/moonshine ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 11.6k（较 11-20 +102）
- **最近更新**：2026-11-10（39 天前）
- **状态**：改名→moonshine-ai/moonshine（原 UsefulSensors/moonshine）
- **能力点**：M4 ｜ **归属**：M · 移动端能力（M1-M9）
- **项目详情**：Very low latency speech to text, intent recognition, and text to speech, for building voice agents and interfaces
- **核心能力特点**：能力拆解：M4 超小快速 ASR｜吸收路径：🅰
- **开发环境**：CMake + C++ 编译器 ｜ **版本要求**：JDK ≥17（✅实测（GitHub Actions java-version））
- **运行环境 · 系统平台**：Linux、Windows、macOS、Android、iOS、浏览器/Web（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`mkdocs`、`mkdocs-material`、`mkdocs-static-i18n`、`torch`、`torchaudio`、`numpy`、`soundfile`、`tqdm`、`huggingface_hub`、`pyarrow`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：Everything runs on-device — fast, private, and with no account or API keys. ｜ Speech to text models trained from scratch, from higher accuracy than Whisper Large V3（https://huggingface.co/spaces/hf-audio/open_asr_leaderboard） down to tiny 1MB models（micro/README.md）.；需配置 API Key/环境变量；README 佐证：Everything runs on-device — fast, private, and with no account or API keys. ｜ Speech to text models trained from scratch, from higher accuracy than Whisper Large V3（https://huggingface.co/spaces/hf-audio/open_asr_leaderboard） down to tiny 1MB models（micro/README.md）.（✅README + 📘文档）

### 10. librephotos

- **仓库**：https://github.com/LibrePhotos/librephotos ｜ **许可**：MIT ｜ **星标**：⭐ 8.2k
- **最近更新**：2026-12-13（6 天前，活跃）
- **状态**：活跃
- **能力点**：H3 M8 ｜ **归属**：M · 移动端能力（M1-M9）
- **项目详情**：A self-hosted open source photo management service.
- **核心能力特点**：能力拆解：M8 隐私生态应用：自托管相册服务：自动人脸聚类、物体识别与语义检索，支持多端客户端与离线优先的移动应用。 / H3 人脸分析｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.14（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：macOS、Linux、Windows、CUDA/ROCm、Android、iOS、浏览器/Web、容器化（✅实测（CI 工作流） + ✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：PostgreSQL、SQLite、CUDA/ROCm 加速环境（📘文档）
- **运行环境 · 部署要求**：README 佐证：apps/backend/（apps/backend/） | Django 6.1 API on Python 3.14, machine-learning pipelines, background jobs, the Windows and Mac programs | librephotos | ｜ apps/mobile/（apps/mobile/） | Expo mobile app (Android and iOS), offline-first | librephotos-mobile |；README 佐证：apps/backend/（apps/backend/） | Django 6.1 API on Python 3.14, machine-learning pipelines, background jobs, the Windows and Mac programs | librephotos | ｜ apps/mobile/（apps/mobile/） | Expo mobile app (Android and iOS), offline-first | librephotos-mobile |（✅README）

### 11. argmax-oss-swift

- **仓库**：https://github.com/argmaxinc/argmax-oss-swift ｜ **许可**：MIT ｜ **星标**：⭐ 6.5k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：E6 M4 ｜ **归属**：M · 移动端能力（M1-M9）
- **项目详情**：On-device Speech AI for Apple Silicon
- **核心能力特点**：能力拆解：M4 端侧语音：苹果端侧语音工具包：把语音识别、说话人分离与语音合成分装成库，可直接嵌进苹果应用并本地运行。 / E6 ASR 精工程｜吸收路径：🅰
- **开发环境**：SwiftPM / Xcode ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux、iOS、macOS、Android（✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：- Android support with Argmax Pro SDK Kotlin ｜ Memory-Efficient Loading for Large Files（#memory-efficient-loading-for-large-files）；README 佐证：- Android support with Argmax Pro SDK Kotlin ｜ Memory-Efficient Loading for Large Files（#memory-efficient-loading-for-large-files）（✅README）

### 12. porcupine

- **仓库**：https://github.com/Picovoice/porcupine ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 5.0k
- **最近更新**：2026-12-11（8 天前，活跃）
- **状态**：活跃
- **能力点**：M4 ｜ **归属**：M · 移动端能力（M1-M9）
- **项目详情**：On-device wake word detection powered by deep learning
- **核心能力特点**：能力拆解：M4 端侧语音：端侧唤醒词引擎，深度神经网络实现高精度低功耗的 always-listening 关键词检测，覆盖 MCU、树莓派、Android、iOS、浏览器与桌面全平台，支持经 Picovoice Console 训练自定义唤醒词与多命令并行检测。｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.9–3.14（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：macOS、Linux、CUDA/ROCm、Windows、Android、iOS（✅实测（CI 工作流） + ✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`ai.picovoice:android-voice-processor:1.0.2`、`com.squareup.okhttp3:okhttp:4.12.0`、`androidx.appcompat:appcompat:1.3.1`、`androidx.constraintlayout:constraintlayout:2.1.4`、`com.google.code.gson:gson:2.10`、`ai.picovoice:porcupine-android:4.0.2`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：cross-platform: ｜ Android and iOS；README 佐证：cross-platform: ｜ Android and iOS（✅README）

### 13. lap

- **仓库**：https://github.com/julyx10/lap ｜ **许可**：GPL-3.0 ｜ **星标**：⭐ 4.8k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：H3 M8 ｜ **归属**：M · 移动端能力（M1-M9）
- **项目详情**：An offline-first photo manager for large local libraries
- **核心能力特点**：能力拆解：M8 隐私生态应用：本地相册管理器：面向大容量图库的桌面应用，用端侧模型做描述检索、相似图与按人脸浏览。 / H3 人脸分析｜吸收路径：🅱
- **开发环境**：cargo（Rust 工具链） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：macOS、Linux、桌面端、Tauri 桌面、Windows（✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：<h3>Open-source desktop photo manager for macOS, Windows, and Linux.</h3> ｜ Platform | Package | Note |；README 佐证：<h3>Open-source desktop photo manager for macOS, Windows, and Linux.</h3> ｜ Platform | Package | Note |（✅README）

### 14. fugleramme

- **仓库**：https://github.com/arnegiacomo/fugleramme ｜ **许可**：MIT ｜ **星标**：⭐ 4.2k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：M8 M9 ｜ **归属**：M · 移动端能力（M1-M9）
- **项目详情**：Bird frame for Raspberry Pi or your homelab - real-time bird detection by audio, fully local AI, rendered as real, hand-cut 1800s bird illustrations. On an e-ink panel, a TV, or any screen.
- **核心能力特点**：能力拆解：M8 隐私生态应用：家庭鸟鸣看板：麦克风实时识别鸟种，把结果排成老式插画拼版，只在变化时刷新电子墨水屏。 / M9 车载与 TinyML｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Linux、容器化(Docker)、iOS、可自托管、Windows、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 python:3.12-slim-bookworm）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：alt="The frame standing on a windowsill showing a collage of birds heard in the garden, a window feeder on the glass behind it"> ｜ docker run -d -p 8080:8080 -v fugleramme:/data \；README 佐证：alt="The frame standing on a windowsill showing a collage of birds heard in the garden, a window feeder on the glass behind it"> ｜ docker run -d -p 8080:8080 -v fugleramme:/data \（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 15. openWakeWord

- **仓库**：https://github.com/dscripka/openWakeWord ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 3.0k（较 11-20 +18）
- **最近更新**：2025-12-30（354 天前，停更风险）
- **状态**：停更354天
- **能力点**：M4 M8 ｜ **归属**：M · 移动端能力（M1-M9）
- **项目详情**：An open-source audio wake word (or phrase) detection framework with a focus on performance and simplicity.
- **核心能力特点**：能力拆解：M4/M8 开源自定义唤醒词 ⚠️｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.10（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、Windows、跨平台（OS Independent）（✅实测（CI 矩阵） + ✅实测（仓库 pyproject.toml 平台分类器） + 📘文档）
- **运行环境 · 依赖项**：`authors`、`classifiers`、`dynamic`、`onnxruntime>=1.10.0,<2`、`ai-edge-litert>=2.0.2,<3; platform_system == `、` or platform_system == `、`,
        `、`Linux`、`onnxruntime`、`requests`、`scikit-learn`、`scipy`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：You can try an online demo of the included pre-trained models via HuggingFace Spaces right here（https://huggingface.co/spaces/davidscripka/openWakeWord）! ｜ pip install openwakeword；PyPI 官方包 openwakeword 0.6.0（pip/uv 安装）；README 佐证：You can try an online demo of the included pre-trained models via HuggingFace Spaces right here（https://huggingface.co/spaces/davidscripka/openWakeWord）! ｜ pip install openwakeword（✅README + ✅实测（PyPI））

### 16. Transcribro

- **仓库**：https://github.com/soupslurpr/Transcribro ｜ **许可**：ISC ｜ **星标**：⭐ 770
- **最近更新**：2026-11-12（37 天前）
- **状态**：活跃
- **能力点**：M4 ｜ **归属**：M · 移动端能力（M1-M9）
- **项目详情**：Private and on-device speech recognition keyboard and service for Android.
- **核心能力特点**：能力拆解：M4 端侧语音：本地离线的语音识别输入法与服务｜吸收路径：🅱
- **开发环境**：Gradle（JDK） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Android（✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`androidx.core:core-ktx:1.16.0`、`androidx.appcompat:appcompat:1.7.1`、`com.google.android.material:material:1.12.0`、`androidx.lifecycle:lifecycle-runtime-ktx:2.9.2`、`androidx.activity:activity-compose:1.10.1`、`androidx.navigation:navigation-compose:2.9.3`、`androidx.activity:activity-ktx:1.10.1`、`androidx.compose.ui:ui`、`androidx.compose.ui:ui-graphics`、`androidx.compose.ui:ui-tooling-preview`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：Transcribro is a private and on-device speech recognition keyboard and service for Android.\ ｜ verify Transcribro with apksigner（https://developer.android.com/studio/command-line/apksigner#usage-verify）；README 佐证：Transcribro is a private and on-device speech recognition keyboard and service for Android.\ ｜ verify Transcribro with apksigner（https://developer.android.com/studio/command-line/apksigner#usage-verify）（✅README）

### 17. Wyoming

- **仓库**：https://github.com/OHF-Voice/wyoming ｜ **许可**：MIT ｜ **星标**：⭐ 421（较 11-20 +5）
- **最近更新**：2026-11-22（27 天前，活跃）
- **状态**：改名→OHF-Voice/wyoming（原 rhasspy/wyoming）
- **能力点**：M8 ｜ **归属**：M · 移动端能力（M1-M9）
- **项目详情**：Peer-to-peer protocol for voice assistants
- **核心能力特点**：能力拆解：M8 开放语音管线协议（卫星/服务可插拔）｜吸收路径：🅳
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.10（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`license`、`authors`、`keywords`、`classifiers`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：PyPI 官方包 wyoming 1.11.0（pip/uv 安装）（✅实测（PyPI））

### 18. Arion

- **仓库**：https://github.com/AstraFoundry/Arion ｜ **许可**：AGPL-3.0 ｜ **星标**：⭐ 202
- **最近更新**：2026-11-24（25 天前，活跃）
- **状态**：活跃
- **能力点**：M4 ｜ **归属**：M · 移动端能力（M1-M9）
- **项目详情**：Local-first voice input for macOS and Windows. On-device speech recognition, offline dictation, and local polishing.
- **核心能力特点**：能力拆解：M4 端侧语音：macOS / Windows 本地优先语音输入｜吸收路径：🅱
- **开发环境**：go modules ｜ **版本要求**：Go ≥1.27.3（✅实测（仓库 go.mod go 指令））
- **运行环境 · 系统平台**：Linux、Windows、macOS（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`arion.local/core`、`arion.local/models`、`github.com/AstraFoundry/design/packages/mygo`、`github.com/AstraFoundry/republic`、`github.com/ebitengine/purego`、`github.com/egoist/mygo`、`github.com/gen2brain/malgo`、`golang.org/x/image`、`golang.org/x/sys`、`github.com/go-text/typesetting`、`github.com/santhosh-tekuri/jsonschema/v6`、`golang.org/x/net`（✅实测（仓库 go.mod））
- **运行环境 · 部署要求**：README 佐证：Local-first voice dictation and Pinyin input for macOS and Windows, built with MyGo（https://github.com/egoist/mygo） native Go UI. ｜ Platform Support；README 佐证：Local-first voice dictation and Pinyin input for macOS and Windows, built with MyGo（https://github.com/egoist/mygo） native Go UI. ｜ Platform Support（✅README）

### 19. tinyasr

- **仓库**：https://github.com/dkaraush/tinyasr ｜ **许可**：GPL-3.0 ｜ **星标**：⭐ 82
- **最近更新**：2026-11-25（24 天前，活跃）
- **状态**：活跃
- **能力点**：M4 ｜ **归属**：M · 移动端能力（M1-M9）
- **项目详情**：Rust library for running small Zipformer models, trained for speech recognition on device.
- **核心能力特点**：能力拆解：M4 端侧语音：Rust 实现的小型 Zipformer 语音识别库｜吸收路径：🅳读源码
- **开发环境**：cargo（Rust 工具链） ｜ **版本要求**：Rust ≥1.85（edition 2024）（✅实测（仓库 Cargo.toml edition=2024））
- **运行环境 · 系统平台**：浏览器/Web（📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：SIMD on ARM (i8mm, dotprod, plain NEON), x86_64 (AVX-512 VNNI, AVX-VNNI, AVX2 or AVX), and WASM (SIMD128; relaxed SIMD); int4 weights stay int4 in memory (~46 MB loaded for a 38 MB model).；README 佐证：SIMD on ARM (i8mm, dotprod, plain NEON), x86_64 (AVX-512 VNNI, AVX-VNNI, AVX2 or AVX), and WASM (SIMD128; relaxed SIMD); int4 weights stay int4 in memory (~46 MB loaded for a 38 MB model).（✅README）

<a id="grp-sdk"></a>
## 移动 SDK、车载与 TinyML（15 项）

> 面向平台方的接入件与更极端的算力场景：移动端 SDK、车载驾驶与 TinyML 嵌入式推理。对应《能力索引》**能力编号 M6 移动端 SDK/基建、M9 车载与 TinyML**。**选型要点**：跨平台接入看 react-native-executorch / MLX Swift / ExecuTorch；车载与极低功耗看 openpilot / tflite-micro / CMSIS-NN。

### 1. openpilot

- **仓库**：https://github.com/commaai/openpilot ｜ **许可**：MIT ｜ **星标**：⭐ 64.2k（较 11-20 +68）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：M9 ｜ **归属**：M · 移动端能力（M1-M9）
- **项目详情**：openpilot is an operating system for robotics. Currently, it upgrades the driver assistance system on 300+ supported cars.
- **核心能力特点**：能力拆解：M9 开源驾驶 ADAS（0.11.2，350+ 车型）｜吸收路径：🅳
- **开发环境**：pip / uv / conda（Python 包），构建后端 hatchling ｜ **版本要求**：>= 3.12.3, < 3.13（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`license`、`authors`、`sounddevice`、`requests`、`tqdm`、`scons`、`pycapnp`、`numpy`、`comma-deps-capnproto`、`comma-deps-acados`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：PyPI 官方包 openpilot 0.1（pip/uv 安装）（✅实测（PyPI））

### 2. apollo

- **仓库**：https://github.com/ApolloAuto/apollo ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 26.9k
- **最近更新**：2026-12-11（8 天前，活跃）
- **状态**：活跃
- **能力点**：M9 ｜ **归属**：M · 移动端能力（M1-M9）
- **项目详情**：An open autonomous driving platform
- **核心能力特点**：能力拆解：M9 车载与 TinyML：开源自动驾驶平台：提供加速自动驾驶车辆开发、测试与部署的架构，按版本逐步覆盖封闭场地循迹、固定车道巡航与简单城市道路行驶，需配套线控车辆与指定硬件环境。｜吸收路径：🔖选型参考
- **开发环境**：CMake + C++ 编译器 ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 3. runanywhere-sdks

- **仓库**：https://github.com/RunanywhereAI/runanywhere-sdks ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 10.4k
- **最近更新**：2026-11-10（39 天前）
- **状态**：活跃
- **能力点**：M6 ｜ **归属**：M · 移动端能力（M1-M9）
- **项目详情**：Production ready toolkit to run AI locally
- **核心能力特点**：能力拆解：M6 移动端 SDK/基建：八个 SDK 共用一个 C++ 核心的端侧 AI 工具包，能力注册表按设备自动选引擎（骁龙 Hexagon NPU、Apple MLX、llama.cpp、sherpa+ONNX），一套语义 API 覆盖 LLM、VLM、语音 Agent、RAG、嵌入与扩散生图，全离线运行。｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.12；依赖约束 runanywhere==0.20.27（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：macOS、Linux、Windows、Android、Apple 生态、Flutter 跨端、iOS、React Native（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`com.squareup.okhttp3:okhttp:4.12.0`、`com.runanywhere:runanywhere-kotlin`、`com.runanywhere:runanywhere-core-llamacpp`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：**Image generation**: Stable Diffusion on Core ML, plus inpainting on the Hexagon NPU (platform/backend gated) ｜ pip install runanywhere；需源码构建；README 佐证：**Image generation**: Stable Diffusion on Core ML, plus inpainting on the Hexagon NPU (platform/backend gated) ｜ pip install runanywhere（✅README + 📘文档）

### 4. tflite-micro

- **仓库**：https://github.com/tensorflow/tflite-micro ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 3.2k（较 11-20 +11）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：M9 ｜ **归属**：M · 移动端能力（M1-M9）
- **项目详情**：Infrastructure to enable deployment of ML models to low-power resource-constrained embedded targets (including microcontrollers and digital signal processors).
- **核心能力特点**：能力拆解：M9 MCU 级 TinyML｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.13（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Windows（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 ghcr.io/tflm-bot/hexagon:0.4、python:3.11-bookworm）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：**Tier-1 Architectures (Tested in CI):** Arm Cortex-M (CMSIS-NN / Corstone), Cadence Xtensa (HiFi 3/4/5, Vision P6), Qualcomm Hexagon, and x86/Windows. ｜ Memory Management（docs/memory_management.md）；PyPI 官方包 tflite-micro 0.dev20261124174608（pip/uv 安装）；README 佐证：**Tier-1 Architectures (Tested in CI):** Arm Cortex-M (CMSIS-NN / Corstone), Cadence Xtensa (HiFi 3/4/5, Vision P6), Qualcomm Hexagon, and x86/Windows. ｜ Memory Management（docs/memory_management.md）（✅README + ✅实测（Dockerfile） + ✅实测（PyPI） + ✅实测（仓库 Dockerfile））

### 5. MLX Swift

- **仓库**：https://github.com/ml-explore/mlx-swift ｜ **许可**：MIT ｜ **星标**：⭐ 2.1k（较 11-20 +18）
- **最近更新**：2026-11-18（31 天前）
- **状态**：活跃
- **能力点**：M6 ｜ **归属**：M · 移动端能力（M1-M9）
- **项目详情**：Swift API for MLX
- **核心能力特点**：能力拆解：M6 iOS 原生 MLX｜吸收路径：🅰
- **开发环境**：CMake + C++ 编译器 ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux、CUDA/ROCm、macOS、iOS（✅实测（CI 工作流） + ✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：CUDA/ROCm 加速环境（📘文档）
- **运行环境 · 部署要求**：README 佐证：both iOS and macOS that downloads MNIST training data and trains a ｜ MLXChatExample（https://github.com/ml-explore/mlx-swift-examples/blob/main/Applications/MLXChatExample/README.md）: An example chat app that runs on both iOS and macOS that supports LLMs and VLMs.；README 佐证：both iOS and macOS that downloads MNIST training data and trains a ｜ MLXChatExample（https://github.com/ml-explore/mlx-swift-examples/blob/main/Applications/MLXChatExample/README.md）: An example chat app that runs on both iOS and macOS that supports LLMs and VLMs.（✅README）

### 6. uTensor

- **仓库**：https://github.com/uTensor/uTensor ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 1.9k
- **最近更新**：2025-05-10（588 天前，停更风险）
- **状态**：停更588天
- **能力点**：M9 ｜ **归属**：M · 移动端能力（M1-M9）
- **项目详情**：TinyML AI inference library
- **核心能力特点**：能力拆解：M9 车载与 TinyML：嵌入式 AI 推理库（uTensor）｜吸收路径：🅳读源码
- **开发环境**：CMake + C++ 编译器 ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux（✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 ubuntu）；README 佐证：Generally should not collide with userspace or system space memory, i.e. dont share heaps ｜ Impossible memory accesses；README 佐证：Generally should not collide with userspace or system space memory, i.e. dont share heaps ｜ Impossible memory accesses（✅README + ✅实测（仓库 Dockerfile））

### 7. autoware_universe

- **仓库**：https://github.com/autowarefoundation/autoware_universe ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 1.8k
- **最近更新**：2026-12-17（2 天前，活跃）
- **状态**：活跃
- **能力点**：M9 ｜ **归属**：M · 移动端能力（M1-M9）
- **项目详情**：M9 车载与 TinyML：自动驾驶扩展包集合：作为 Autoware 生态的基础支柱，管理大量用于扩展车辆核心功能的软件包，组件细节需依赖独立文档站点查看。
- **核心能力特点**：能力拆解：M9 车载与 TinyML：自动驾驶扩展包集合：作为 Autoware 生态的基础支柱，管理大量用于扩展车辆核心功能的软件包，组件细节需依赖独立文档站点查看。｜吸收路径：🔖选型参考
- **开发环境**：CMake + C++ 编译器 ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：ROS（✅实测（GitHub topics））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 8. react-native-executorch

- **仓库**：https://github.com/software-mansion/react-native-executorch ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 1.8k（较 11-20 +4）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：M6 ｜ **归属**：M · 移动端能力（M1-M9）
- **项目详情**：High-performance, privacy-first on-device AI inference library for React Native, powered by PyTorch's ExecuTorch runtime
- **核心能力特点**：能力拆解：M6 RN 应用内 ExecuTorch｜吸收路径：🅰
- **开发环境**：Node.js + npm/pnpm（npm 包 `react-native-executorch`） ｜ **版本要求**：Node.js ≥24、JDK ≥17（✅实测（.nvmrc）；✅实测（GitHub Actions java-version））
- **运行环境 · 系统平台**：Linux、移动端、React Native、CUDA/ROCm、macOS、Android、iOS（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`@babel/core`、`@babel/eslint-parser`、`@babel/preset-react`、`@cspell/eslint-plugin`、`@evilmartians/lefthook`、`@react-native/eslint-config`、`cspell`、`eslint`、`eslint-plugin-ft-flow`、`eslint-plugin-jsdoc`、`@huggingface/jinja`、`jsonrepair`（✅实测（npm dependencies） + ✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：**Native Hardware Acceleration**: Optimized execution delegates across backends: **XNNPACK** (CPU), **Core ML** & **MLX** (Apple Silicon), and **Vulkan** (Android GPU). ｜ **Pre-Exported Model Catalog**: Access verified models directly via the models registry and the Software Mansion Hugging Face Collections（https://huggingface.co/software-mansion/collections）.；npm 包 react-native-executorch 0.6.0；README 佐证：**Native Hardware Acceleration**: Optimized execution delegates across backends: **XNNPACK** (CPU), **Core ML** & **MLX** (Apple Silicon), and **Vulkan** (Android GPU). ｜ **Pre-Exported Model Catalog**: Access verified models directly via the models registry and the Software Mansion Hugging Face Collections（https://huggingface.co/software-mansion/collections）.（✅README + ✅实测（npm））

### 9. react-native-ai

- **仓库**：https://github.com/callstackincubator/ai ｜ **许可**：MIT ｜ **星标**：⭐ 1.4k
- **最近更新**：2026-11-11（38 天前）
- **状态**：活跃
- **能力点**：M6 ｜ **归属**：M · 移动端能力（M1-M9）
- **项目详情**：On-device LLM execution in React Native with Vercel AI SDK compatibility
- **核心能力特点**：能力拆解：M6 移动端 SDK/基建：React Native 内的端侧 LLM 执行（Vercel AI SDK）｜吸收路径：🅰
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：Node.js >=22.18（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：Linux、Android、iOS（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`ajv@^8.17.1`、`@babel/plugin-transform-strict-mode`、`@commitlint/config-conventional`、`@react-native/babel-preset`、`@react-native/typescript-config`、`@release-it-plugins/workspaces`、`@release-it/conventional-changelog`、`@typescript-eslint/eslint-plugin`、`@typescript-eslint/parser`、`commitlint`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：npm install @react-native-ai/dev-tools ｜ Provider            | Built-in | Platforms    | Runtime                                                             | Description                                                |；README 佐证：npm install @react-native-ai/dev-tools ｜ Provider            | Built-in | Platforms    | Runtime                                                             | Description                                                |（✅README）

### 10. TinyMaix

- **仓库**：https://github.com/sipeed/TinyMaix ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 1.1k
- **最近更新**：2025-02-05（682 天前，停更风险）
- **状态**：停更682天
- **能力点**：M9 ｜ **归属**：M · 移动端能力（M1-M9）
- **项目详情**：TinyMaix is a tiny inference library for microcontrollers (TinyML).
- **核心能力特点**：能力拆解：M9 车载与 TinyML：面向微控制器的 TinyML 推理库｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包），构建后端 hatchling ｜ **版本要求**：>= 3.8；依赖约束 tensorflow-cpu<=2.14.1（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`keywords`、`classifiers`、`keras`、`pillow`、`tensorflow-cpu`、`numpy`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：Support Full Static Memory config ｜ We hope TinyMaix can help any MCU run AI Neural Network Mdoels, every one can port it to theirself hardware platform~；README 佐证：Support Full Static Memory config ｜ We hope TinyMaix can help any MCU run AI Neural Network Mdoels, every one can port it to theirself hardware platform~（✅README）

### 11. emlearn

- **仓库**：https://github.com/emlearn/emlearn ｜ **许可**：MIT ｜ **星标**：⭐ 776
- **最近更新**：2026-11-10（39 天前）
- **状态**：活跃
- **能力点**：M9 ｜ **归属**：M · 移动端能力（M1-M9）
- **项目详情**：Machine Learning inference engine for Microcontrollers and Embedded devices
- **核心能力特点**：能力拆解：M9 车载与 TinyML：微控制器与嵌入式设备的机器学习推理引擎｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.10（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`pybind11`、`numpy`、`jinja2`、`setuptools`、`pytest-cov`、`coverage`、`scipy`、`scikit-learn`、`librosa`、`audioread`、`jinja2`、`numpy`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：PyPI 官方包 emlearn 0.23.2（pip/uv 安装）（✅实测（PyPI））

### 12. alan-sdk-reactnative

- **仓库**：https://github.com/alan-ai/alan-sdk-reactnative ｜ **许可**：未检出 ｜ **星标**：⭐ 573
- **最近更新**：2026-02-14（308 天前，停更风险）
- **状态**：停更308天
- **能力点**：M6 ｜ **归属**：M · 移动端能力（M1-M9）
- **项目详情**：The Self-Coding System for Your App — Alan AI SDK for React Native
- **核心能力特点**：能力拆解：M6 移动端 SDK/基建：把 AI 能力嵌进 App 的 React Native SDK｜吸收路径：🅰
- **开发环境**：（仓库无语言元数据，以官方仓库声明为准） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Android、iOS（📘文档）
- **运行环境 · 依赖项**：`com.facebook.react:react-native:+`、`androidx.swiperefreshlayout:swiperefreshlayout:1.0.0`、`com.google.firebase:firebase-analytics:17.2.2`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：Alan AI Platform（https://alan.app/） • Alan AI Studio（https://studio.alan.app/register） • Docs（https://alan.app/docs） • FAQ（https://alan.app/docs/usage/additional/faq） • ｜ Quickly create AI agents with the Alan AI Platform. Enable human-like conversations and perform actions in any app through voice commands.；README 佐证：Alan AI Platform（https://alan.app/） • Alan AI Studio（https://studio.alan.app/register） • Docs（https://alan.app/docs） • FAQ（https://alan.app/docs/usage/additional/faq） • ｜ Quickly create AI agents with the Alan AI Platform. Enable human-like conversations and perform actions in any app through voice commands.（✅README）

### 13. askui-python-sdk

- **仓库**：https://github.com/askui/python-sdk ｜ **许可**：MIT ｜ **星标**：⭐ 559
- **最近更新**：2026-10-26（54 天前）
- **状态**：活跃
- **能力点**：M6 ｜ **归属**：M · 移动端能力（M1-M9）
- **项目详情**：Enable AI to control your desktop, mobile and HMI devices
- **核心能力特点**：能力拆解：M6 移动端 SDK/基建：让 AI 控制桌面 / 移动 / HMI 设备的 SDK｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 hatchling ｜ **版本要求**：>=3.10, <3.14；依赖约束 Python>=3.10（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、Windows、macOS、Android、iOS（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`authors`、`license`、`dynamic`、`askui-agent-os`、`anthropic`、`t silently break us again`、`,`、`,  # We need to pin this version otherwise listing mcp tools using fastmcp within runner fails`、`, # requires python`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：Enable AI agents to control your desktop (Windows, MacOS, Linux), mobile (Android, iOS) and HMI devices** ｜ **Multi-platform** - Works on Windows, Linux, MacOS, and Android；README 佐证：Enable AI agents to control your desktop (Windows, MacOS, Linux), mobile (Android, iOS) and HMI devices** ｜ **Multi-platform** - Works on Windows, Linux, MacOS, and Android（✅README）

### 14. CMSIS-NN

- **仓库**：https://github.com/ARM-software/CMSIS-NN ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 461
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：M9 ｜ **归属**：M · 移动端能力（M1-M9）
- **项目详情**：CMSIS-NN Library
- **核心能力特点**：能力拆解：M9 Arm 嵌入式神经网络库（MCU 级 TinyML 运行时）｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：>=3.8（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`numpy`、`pyserial`、`mbed-ls`、`mbed-cli`、`termcolor`、`mercurial`、`pyelftools`、`pyyaml`、`jsonschema`、`jinja2`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：performance and minimize the memory footprint of neural networks on Arm Cortex-M processors. ｜ cmake .. -DCMAKE_TOOLCHAIN_FILE=</path/to/ethos-u-core-platform>/cmake/toolchain/arm-none-eabi-gcc.cmake -DTARGET_CPU=cortex-m55；README 佐证：performance and minimize the memory footprint of neural networks on Arm Cortex-M processors. ｜ cmake .. -DCMAKE_TOOLCHAIN_FILE=</path/to/ethos-u-core-platform>/cmake/toolchain/arm-none-eabi-gcc.cmake -DTARGET_CPU=cortex-m55（✅README）

### 15. flutter_gemma

- **仓库**：https://pub.dev/packages/flutter_gemma ｜ **许可**：未检出 ｜ **星标**：⭐ 1
- **最近更新**：未检出（以官方仓库活动为准）
- **状态**：非 GitHub 仓库
- **能力点**：M6 ｜ **归属**：M · 移动端能力（M1-M9）
- **项目详情**：M6 Flutter 端侧 Gemma（pub.dev 包页为准）
- **核心能力特点**：能力拆解：M6 Flutter 端侧 Gemma（pub.dev 包页为准）｜吸收路径：🅰
- **开发环境**：推理框架侧（vLLM / SGLang / transformers）+ 权重文件（不在本仓库） ｜ **版本要求**：未检出（权重与模型发布类：仓库主体是权重/模型发布；运行前提在推理框架与权重版本（vLLM/transformers + 权重文件），不在仓库内声明版本下限；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：权重与模型发布类）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）
