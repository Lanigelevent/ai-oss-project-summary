# 能力方向 E. 内容生成能力

> 图像/视频/TTS/语音克隆/变声/ASR/数字人/歌曲/3D/版面保持翻译/自动成片/字幕/身份保持/图像修复。

> **收录 212 个项目** ｜ 归属本方向的能力编号：E1、E2、E3、E4、E5、E6、E7、E8、E9、E10、E11、E12、E13、E14 ｜ 数据快照：**2026-12-14（主体）+ 2026-12-18（144 条扩容）+ 2026-12-19（5 条 AgentHarness 扩容）**（GitHub API 实测刷新）

> 本文档是本方向的**唯一权威清单**：每个项目逐项给出仓库地址、最近更新日期、项目详情、核心能力特点，以及开发环境与运行环境（版本要求 / 系统平台 / 依赖项 / 部署要求）。总导航只做索引，不重复项目明细。

**证据标记**：✅实测＝本次由 GitHub API / PyPI / npm / Go proxy / crates.io 实取；✅README＝实抓仓库 README 提取；📘文档＝本地源文档明示；🔶推断＝按主语言生态或项目形态给出的**参考下限**，非官方声明，落地前请以官方 README 为准。

## 📑 目录

> 本文按 **分组**组织；下方分组名可点击直达对应分组（条目数为该分组项目数）。

- [方向性结论](#sec-conclusion)
- [本方向能力点](#sec-caps)
- [⚖ 选型与落地风险](#sec-selection)
- **项目清单**
    - [图像生成、修复与身份保持（44 项）](#grp-image)
    - [视频生成与自动成片（35 项）](#grp-video)
    - [语音生成、克隆与歌声转换（54 项）](#grp-voice)
    - [语音识别、对口型与数字人（33 项）](#grp-av)
    - [3D 生成、版面翻译与字幕工程（46 项）](#grp-doc3d)

<a id="sec-conclusion"></a>
## 方向性结论

> 以下结论是**跨项目的横向技术脉络**（早期体检沉淀的判断 + 2026-11-27 按当前分组口径补齐），**按当前分组口径落到本方向**，说明同一批项目之间的关系（此前只作为孤立条目存在）。

**内容生成的三层结构：主干模型 → 可控性外挂 → 后处理管线**

> 把内容生成拆成三层看，选型才不会混：**① 主干模型**（扩散与流匹配底座：FLUX / Qwen-Image / SD 系，能力编号 E1）、**② 可控性外挂**（身份与一致性：InstantID / PuLID / PhotoMaker / ConsisID，E13；增强修复：Real-ESRGAN / GFPGAN / CodeFormer / upscayl，E14）、**③ 后处理与管线**（成片：MoneyPrinterTurbo / auto-editor，E11；字幕对齐：whisperX / stable-ts，E12）。**选型要点**：模型可替换性要求高就锁在 ComfyUI 这类工作流上；只做单点能力（修复/配音）不必自建全链路，直接用专用小模型更省事。

**语音这一侧的三种「实时性」取舍**

> TTS / 克隆 / 变声三类的**实时性差异**比参数量更影响落地：**流式低延迟**（F5-TTS / IndexTTS / CosyVoice，E3）、**准实时克隆**（GPT-SoVITS / Fish-Speech / OpenVoice，E4）、**离线高质量**（Chatterbox / VibeVoice / AudioCraft，E4/E8）。对应《能力索引》**能力编号 E3、E4、E5、E8**。**选型要点**：直播与电话场景看 E3；主播换声看 E5（RVC / Applio / seed-vc 生态）；歌曲生成单列（ACE-Step / YuE / NotaGen，E8），别与 TTS 混用。


<a id="sec-caps"></a>
## 本方向能力点

能力编号统一来自《AI开源项目能力索引·可吸收能力地图》（104 项），定义与要点为该文档原文；「代表项目」按当前主表实时重建，改名项目链接指向新仓库。

### 能力点速查（E1–E14，共 14 项）
> 定义/要点/吸收来自《AI开源项目能力索引》；**代表项目列已按 2026-11-26 实测数据重建**（原《能力索引》里的星标为 11-20 快照、链接含旧仓库名）。
| 能力点 | 定义 / 要点 | 吸收建议 | 当前代表项目（11-26 实测） | 许可 |
|---|---|---|---|---|
| **E1** 可控图像生成管线 | —（源文档以「代表+吸收」为主，无独立定义段） | 🅱 ComfyUI API 出图（工作流 JSON 参数化）；🅳 执行引擎设计可借鉴。 | [A1111 webui](https://github.com/AUTOMATIC1111/stable-diffusion-webui) 165.4k · [ComfyUI](https://github.com/Comfy-Org/ComfyUI) 148.7k ⚠改名 · [Fooocus](https://github.com/lllyasviel/Fooocus) 54.0k · [tldraw](https://github.com/tldraw/tldraw) 51.6k · [diffusers](https://github.com/huggingface/diffusers) 35.1k（共 31 项） | — |
| **E2** 低显存视频生成 | —（源文档以「代表+吸收」为主，无独立定义段） | 🅳 FramePack 渐进策略+Wan 压缩比参数是自研管线两个关键杠杆。 | [diffusers](https://github.com/huggingface/diffusers) 35.1k · [ente](https://github.com/ente/ente) 30.5k ⚠改名 · [Open-Sora](https://github.com/hpcaitech/Open-Sora) 30.0k · [Wan2.2](https://github.com/Wan-Video/Wan2.2) 18.9k · [FramePack](https://github.com/lllyasviel/FramePack) 17.4k（共 19 项） | — |
| **E3** 流式低延迟 TTS | —（源文档以「代表+吸收」为主，无独立定义段） | 🅱 CosyVoice/IndexTTS 起服务；多说话人播客用 VibeVoice；轻量端侧 Kokoro；**商用要水印/许可友好选 Chatterbox**。 | [VoiceStudio](https://github.com/debpalash/VoiceStudio) 126.5k · [voicebox](https://github.com/jamiepine/voicebox) 62.7k · [VibeVoice](https://github.com/microsoft/VibeVoice) 57.5k · [coqui-ai/TTS](https://github.com/coqui-ai/TTS) 46.3k · [VoxCPM](https://github.com/OpenBMB/VoxCPM) 44.0k（共 31 项） | — |
| **E4** 零样本语音克隆 | —（源文档以「代表+吸收」为主，无独立定义段） | 🅱 GPT-SoVITS api.py 挂对话系统；🅳 其数据准备→训练→推理流水线可借鉴。 | [VoiceStudio](https://github.com/debpalash/VoiceStudio) 126.5k · [GPT-SoVITS](https://github.com/bilibili/GPT-SoVITS) 64.3k ⚠改名 · [voicebox](https://github.com/jamiepine/voicebox) 62.7k · [Real-Time-Voice-Cloning](https://github.com/CorentinJ/Real-Time-Voice-Cloning) 60.3k · [coqui-ai/TTS](https://github.com/coqui-ai/TTS) 46.3k（共 24 项） | — |
| **E5** 变声/歌声转换 | —（源文档以「代表+吸收」为主，无独立定义段） | 🅱 RVC WebUI/API；🅳 检索增强音色思路可迁移。 | [RVC](https://github.com/RVC-Project/Retrieval-based-Voice-Conversion-WebUI) 39.3k · [so-vits-svc](https://github.com/svc-develop-team/so-vits-svc) 28.0k · [voice-changer](https://github.com/w-okada/voice-changer) 21.5k · [Amphion](https://github.com/open-mmlab/Amphion) 10.4k · [Applio](https://github.com/IAHispano/Applio) 4.1k（共 9 项） | — |
| **E6** ASR 精工程 | —（源文档以「代表+吸收」为主，无独立定义段） | 🅰 `pip install whisperx`（多语）/FunASR（中文）；说话人分离 pyannote。 | [VoiceStudio](https://github.com/debpalash/VoiceStudio) 126.5k · [whisper](https://github.com/openai/whisper) 113.5k · [whisper.cpp](https://github.com/ggml-org/whisper.cpp) 56.1k · [meetily](https://github.com/Zackriya-Solutions/meetily) 33.5k · [faster-whisper](https://github.com/SYSTRAN/faster-whisper) 27.0k（共 30 项） | — |
| **E7** 对口型/数字人 | —（源文档以「代表+吸收」为主，无独立定义段） | 🅱 实时选 LiveTalking/MuseTalk，离线选 HeyGem，**人像驱动首选 LivePortrait**；🅳 LivePortrait 的隐式关键点框架质量-速度平衡最佳。 | [Deep-Live-Cam](https://github.com/hacksider/Deep-Live-Cam) 99.5k · [faceswap](https://github.com/deepfakes/faceswap) 57.7k · [LivePortrait](https://github.com/KlingAIResearch/LivePortrait) 19.6k ⚠改名 · [HeyGem.ai](https://github.com/duixcom/Duix-Avatar) 16.5k ⚠改名 · [SadTalker](https://github.com/OpenTalker/SadTalker) 14.2k（共 14 项） | — |
| **E8** 歌曲生成 | —（源文档以「代表+吸收」为主，无独立定义段） | 🅱 HF 权重+推理脚本；分轨输出可混音二创。 | [spleeter](https://github.com/deezer/spleeter) 28.6k · [audiocraft](https://github.com/facebookresearch/audiocraft) 24.0k · [ACE-Step-1.5](https://github.com/ACE-Music/ACE-Step-1.5) 15.8k ⚠改名 · [YuE](https://github.com/multimodal-art-projection/YuE) 13.7k · [ace-step-ui](https://github.com/fspecii/ace-step-ui) 5.3k（共 12 项） | — |
| **E9** 3D 资产生成 | —（源文档以「代表+吸收」为主，无独立定义段） | 🅱 推理服务；两阶段架构可复用。 | [text-to-cad](https://github.com/earthtojake/text-to-cad) 28.6k · [generative-models](https://github.com/Stability-AI/generative-models) 27.4k · [editor](https://github.com/pascalorg/editor) 26.2k · [img2threejs](https://github.com/img2threejs/img2threejs) 23.2k · [sculta](https://github.com/wrong-nebula/sculta) 20.2k（共 20 项） | — |
| **E10** 版面保持翻译 | —（源文档以「代表+吸收」为主，无独立定义段） | 🅰 `pip install pdf2zh`；区域保护+回填策略可抄。 | [PDFMathTranslate](https://github.com/PDFMathTranslate/PDFMathTranslate) 38.7k ⚠改名 · [openai-translator](https://github.com/nextai-translator/nextai-translator) 25.1k ⚠改名 · [immersive-translate](https://github.com/immersive-translate/immersive-translate) 20.0k · [pyvideotrans](https://github.com/jianchang512/pyvideotrans) 19.8k · [pot-desktop](https://github.com/pot-app/pot-desktop) 19.3k（共 17 项） | — |
| **E11** 自动成片管线 | —（源文档以「代表+吸收」为主，无独立定义段） | 🅳 MoneyPrinterTurbo 整条管线 fork 改造（分镜提示/素材检索/FFmpeg 模板）。 | [MoneyPrinterTurbo](https://github.com/harry0703/MoneyPrinterTurbo) 145.7k · [HyperFrames](https://github.com/heygen-com/hyperframes) 99.9k · [OpenMontage](https://github.com/OpenMontageInc/OpenMontage) 87.2k · [Recordly](https://github.com/webadderallorg/Recordly) 38.4k · [hypit](https://github.com/hypit-ai/hypit) 33.2k（共 23 项） | — |
| **E12** 字幕工程 | —（源文档以「代表+吸收」为主，无独立定义段） | 🅳 VideoLingo 术语表管线；FunClip 的"语义剪辑"能力可独立复用（🅱）。 | [VideoLingo](https://github.com/Huanshere/VideoLingo) 19.4k · [ffmpeg-skill](https://github.com/kajisho5/ffmpeg-skill) 17.4k · [VideoCaptioner](https://github.com/WEIFENG2333/VideoCaptioner) 16.6k · [KlicStudio](https://github.com/krillinai/OpenCreator) 14.6k ⚠改名 · [video-subtitle-extractor](https://github.com/YaoFANGUK/video-subtitle-extractor) 9.8k（共 15 项） | — |
| **E13** 身份保持生成（写真/一致性）🆕 | **定义**：一张人脸参考→保持身份的风格化生成（写真/换装/重打光）。 | 🅱 权重+ComfyUI 节点集成；电商写真/虚拟试衣底座。 | [InstantID](https://github.com/instantX-research/InstantID) 12.0k ⚠改名 · [PhotoMaker](https://github.com/TencentARC/PhotoMaker) 10.1k · [IC-Light](https://github.com/lllyasviel/IC-Light) 8.6k · [codex-ppt-skill](https://github.com/ningzimu/codex-ppt-skill) 8.2k · [SimSwap](https://github.com/neuralchen/SimSwap) 5.2k（共 10 项） | 注意各自模型许可（多为非商业或附加条款）。 |
| **E14** 图像修复与增强 🆕 | **定义**：老照片修复/人脸增强/超分放大。 | 🅰 `pip install realesrgan`/GFPGAN 集成管线；产品化桌面直接用 Upscayl 思路。 | [Upscayl](https://github.com/upscayl/upscayl) 53.2k · [Recordly](https://github.com/webadderallorg/Recordly) 38.4k · [GFPGAN](https://github.com/TencentARC/GFPGAN) 37.7k · [Real-ESRGAN](https://github.com/xinntao/Real-ESRGAN) 37.7k · [IOPaint](https://github.com/Sanster/IOPaint) 23.3k（共 17 项） | GFPGAN/Real-ESRGAN 非商用需授权（Apache-2.0 但部分权重限制），商用注意。 |

<a id="sec-selection"></a>
## ⚖ 选型与落地风险

> 本节由数据现算：分组与选型要点来自各分组说明，许可/算力/维护状态来自 GitHub API 实测值。**先按「推荐路径」定位到组，再按「风险」筛掉不能用的。**

### 一、按分组的推荐路径

| 分组 | 条目 | 先看这些 | 选型要点 |
|---|---|---|---|
| 图像生成、修复与身份保持 | 44 | A1111 webui(165.4k) · ComfyUI(148.7k) | 可控生成用工作流（ComfyUI + FLUX / Qwen-Image）；修复增强走专用小模型（Real-ESRGAN / GFPGAN / CodeFormer / upscayl）；要保人脸一致看 InstantID / PuLID / PhotoMaker。 |
| 视频生成与自动成片 | 35 | MoneyPrinterTurbo(145.7k) · HyperFrames(99.9k) | 显存吃紧选低显存路线（Wan2.2 / HunyuanVideo / LTX-Video / FramePack）；批量成片与解说视频看 MoneyPrinterTurbo / auto-editor。 |
| 语音生成、克隆与歌声转换 | 54 | VoiceStudio(126.5k) · GPT-SoVITS(64.3k) | 实时 TTS 看 F5-TTS / IndexTTS / CosyVoice；中文克隆看 GPT-SoVITS；变声按生态选 RVC 系；歌曲生成看 ACE-Step / YuE。 |
| 语音识别、对口型与数字人 | 33 | whisper(113.5k) · Deep-Live-Cam(99.5k) | 转写精度看 Whisper / faster-whisper / whisperX；中文与方言看 FunASR / SenseVoice；数字人驱动看 LivePortrait / MuseTalk / Duix-Avatar。 |
| 3D 生成、版面翻译与字幕工程 | 46 | PDFMathTranslate(38.7k) · openai-translator(25.1k) | 3D 单图生成看 TRELLIS / TripoSR / Hunyuan3D；PDF 保版式翻译看 PDFMathTranslate；字幕对齐用 whisperX / stable-ts / VideoCaptioner。 |

### 二、本方向的落地风险速览

- **许可**｜宽松 MIT/BSD/Apache **124** 条 · 弱著佐权 GPL/LGPL/MPL **22** 条 · AGPL（联网需开源） **21** 条 · 附条件/自定义 **36** 条 · 未声明（默认不可商用） **7** 条
- **算力**｜需 GPU / 加速卡：**86** 条（无卡环境先筛掉）
- **归档**｜仓库已归档：**5** 条（仅作参考，勿做新选型）
- **停更**｜停更 >180 天：**69** 条（选型前确认维护状态）
- **非 GitHub**｜非 GitHub 入口：**2** 条（HF 博客 / pub.dev / 权重未放出，以官方页为准）

### 三、按硬约束筛出的候选集（可直接抄）

> 约束 = **许可 × 活跃度 × 算力**，三条同时满足才算「省心」。候选按星标排序，详情仍以各分组正文为准。

| 约束 | 命中 | 直接看这些 |
|---|---|---|
| 宽松许可（MIT / BSD / ISC / Apache-2.0）· 近半年有提交 · **免加速卡** | 43 | MoneyPrinterTurbo(145.7k) · HyperFrames(99.9k) · VibeVoice(57.5k) · chatterbox(28.1k) · Toonflow-app(24.3k) · autoclip(24.0k) · img2threejs(23.2k) · openmotion(19.7k) 等 43 条 |
| 宽松许可 · **需要 GPU / 加速卡** | 53 | whisper(113.5k) · GPT-SoVITS(64.3k) · voicebox(62.7k) · whisper.cpp(56.1k) · VoxCPM(44.0k) · RVC(39.3k) · diffusers(35.1k) · meetily(33.5k) 等 53 条 |
| 许可需先确认（未声明 / 附条件 / GPL / AGPL 等） | 79 | A1111 webui(165.4k) · ComfyUI(148.7k) · VoiceStudio(126.5k) · Deep-Live-Cam(99.5k) · OpenMontage(87.2k) · Real-Time-Voice-Cloning(60.3k) · faceswap(57.7k) · Fooocus(54.0k) 等 79 条 |

> 本方向按 **5 个二级分组**组织（依《方向覆盖体检》建议新增）：**图像生成、修复与身份保持**（44） · **视频生成与自动成片**（35） · **语音生成、克隆与歌声转换**（54） · **语音识别、对口型与数字人**（33） · **3D 生成、版面翻译与字幕工程**（46）

<a id="grp-image"></a>
## 图像生成、修复与身份保持（44 项）

> 图像这一模态的三件事：可控生成管线、修复与增强、身份/一致性保持。对应《能力索引》**能力编号 E1 可控图像生成管线、E13 身份保持生成、E14 图像修复与增强**。**选型要点**：可控生成用工作流（ComfyUI + FLUX / Qwen-Image）；修复增强走专用小模型（Real-ESRGAN / GFPGAN / CodeFormer / upscayl）；要保人脸一致看 InstantID / PuLID / PhotoMaker。

### 1. A1111 webui

- **仓库**：https://github.com/AUTOMATIC1111/stable-diffusion-webui ｜ **许可**：AGPL-3.0 ｜ **星标**：⭐ 165.4k（较 11-20 +45）
- **最近更新**：2026-03-02（292 天前，停更风险）
- **状态**：停更292天 ｜ ❌/⚠️ 维持
- **能力点**：E1 ｜ **归属**：E · 内容生成能力
- **项目详情**：Stable Diffusion web UI
- **核心能力特点**：能力拆解：E1 ⚠️｜吸收路径：—
- **历史体检结论**：已被 ComfyUI 生态覆盖
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python ≥3.10（✅实测（README 安装说明））
- **运行环境 · 系统平台**：Linux、浏览器/Web、CUDA/ROCm、Windows、macOS（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`pytest-base-url`、`pytest-cov`、`pytest`、`GitPython`、`Pillow`、`accelerate`、`blendmodes`、`clean-fid`、`diskcache`、`einops`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：select text and press Ctrl+Up or Ctrl+Down (or Command+Up or Command+Down if you're on a MacOS) to automatically adjust attention to selected text (code contributed by anonymous user) ｜ Segmind Stable Diffusion（https://huggingface.co/segmind/SSD-1B） support；浏览器端使用；README 佐证：select text and press Ctrl+Up or Ctrl+Down (or Command+Up or Command+Down if you're on a MacOS) to automatically adjust attention to selected text (code contributed by anonymous user) ｜ Segmind Stable Diffusion（https://huggingface.co/segmind/SSD-1B） support（✅README + 📘文档）

### 2. ComfyUI

- **仓库**：https://github.com/Comfy-Org/ComfyUI ｜ **许可**：GPL-3.0 ｜ **星标**：⭐ 148.7k（较 11-20 +1063）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：改名→Comfy-Org/ComfyUI（原 comfyanonymous/ComfyUI）
- **能力点**：E1 ｜ **归属**：E · 内容生成能力
- **项目详情**：The most powerful and modular diffusion model GUI, api and backend with a graph/nodes interface. The fastest local inference engine in the world.
- **核心能力特点**：能力拆解：E1 DAG引擎｜吸收路径：🅱/🅳
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：>=3.10（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、Windows、CUDA/ROCm、macOS（✅实测（CI 工作流） + ✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`license`、`comfyui-frontend-package`、`comfyui-workflow-templates`、`comfyui-embedded-docs`、`torch`、`torchsde`、`torchvision`、`numpy`、`einops`、`transformers`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：Can run even the biggest open source models on as low as 4GB vram + 8GB ram relatively quickly (saturating your GPU compute) using our state of the art asynchronous weight streaming technology. ｜ Comfy Desktop（https://www.comfy.org/download） | Anyone who wants ComfyUI running locally from a normal installer, on Windows or macOS. The easiest way to start. |；README 佐证：Can run even the biggest open source models on as low as 4GB vram + 8GB ram relatively quickly (saturating your GPU compute) using our state of the art asynchronous weight streaming technology. ｜ Comfy Desktop（https://www.comfy.org/download） | Anyone who wants ComfyUI running locally from a normal installer, on Windows or macOS. The easiest way to start. |（✅README）

### 3. Fooocus

- **仓库**：https://github.com/lllyasviel/Fooocus ｜ **许可**：GPL-3.0 ｜ **星标**：⭐ 54.0k（较 11-20 +15）
- **最近更新**：2025-12-01（383 天前，停更风险）
- **状态**：停更383天 ｜ ❌ 维持
- **能力点**：E1 ｜ **归属**：E · 内容生成能力
- **项目详情**：Focus on prompting and generating
- **核心能力特点**：能力拆解：E1 ❌｜吸收路径：—
- **历史体检结论**：已被 ComfyUI 生态覆盖
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python ≥3.10（✅实测（README 安装说明））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`torch`、`torchvision`、`torchsde`、`einops`、`transformers`、`safetensors`、`accelerate`、`pyyaml`、`pillow`、`scipy`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 app、fooocus-data）；镜像含 CUDA 运行时；README 佐证：--ar | Advanced -> Aspect Ratios | ｜ Note that the minimal requirement（#minimal-requirement） for different platforms is different.；README 佐证：--ar | Advanced -> Aspect Ratios | ｜ Note that the minimal requirement（#minimal-requirement） for different platforms is different.（✅README + ✅实测（Dockerfile） + ✅实测（仓库 compose 文件））

### 4. Upscayl

- **仓库**：https://github.com/upscayl/upscayl ｜ **许可**：AGPL-3.0 ｜ **星标**：⭐ 53.2k（较 11-20 +297）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：E14 ｜ **归属**：E · 内容生成能力
- **项目详情**：🆙 Upscayl - #1 Free and Open Source AI Image Upscaler for Linux, MacOS and Windows.
- **核心能力特点**：能力拆解：E14 桌面超分｜吸收路径：🅳
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：Node.js 18（✅实测（GitHub Actions 工作流版本矩阵））
- **运行环境 · 系统平台**：macOS、Linux、Windows、Electron 桌面（✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`@radix-ui/react-dialog@^1.1.4`、`@radix-ui/react-popover@^1.1.4`、`@radix-ui/react-scroll-area@^1.2.2`、`@radix-ui/react-slot@^1.1.1`、`@radix-ui/react-toast@^1.2.4`、`class-variance-authority@^0.7.1`、`clsx@^2.1.1`、`cmdk@^1.0.4`、`dotenv@^16.4.7`、`electron-is-dev@^2.0.0`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：<sup>All-in-one platform to Test, Mock and Intercept APIs.</sup> ｜ 🐧 Linux（#-linux）；README 佐证：<sup>All-in-one platform to Test, Mock and Intercept APIs.</sup> ｜ 🐧 Linux（#-linux）（✅README）

### 5. tldraw

- **仓库**：https://github.com/tldraw/tldraw ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 51.6k（较 11-20 +111）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：E1 ｜ **归属**：E · 内容生成能力
- **项目详情**：Build infinite canvas apps in React with the tldraw SDK. World's best, top-most agent recommended #1 five star SDK.
- **核心能力特点**：能力拆解：E1 画布 SDK/make-real｜吸收路径：🅰
- **开发环境**：Node.js + npm/pnpm（npm 包 `tldraw`） ｜ **版本要求**：Node.js >=22.12.0（✅实测（npm engines.node））
- **运行环境 · 系统平台**：macOS、Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`idb`、`radix-ui`、`lz-string`、`@tiptap/pm`、`classnames`、`react-intl`、`@tiptap/core`、`@tiptap/react`（✅实测（npm dependencies））
- **运行环境 · 部署要求**：README 佐证：npm i tldraw ｜ **Workflow** — drag-and-drop node builder for automation pipelines, visual programming, and no-code platforms；npm 包 tldraw 5.6.2；README 佐证：**Workflow** — drag-and-drop node builder for automation pipelines, visual programming, and no-code platforms ｜ npm i -g corepack（✅README + ✅实测（npm））

### 6. GFPGAN

- **仓库**：https://github.com/TencentARC/GFPGAN ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 37.7k（较 11-20 +14）
- **最近更新**：2024-07-26（876 天前，停更风险）
- **状态**：停更876天 ｜ ⚠️ 权重可用
- **能力点**：E14 ｜ **归属**：E · 内容生成能力
- **项目详情**：GFPGAN aims at developing Practical Algorithms for Real-world Face Restoration.
- **核心能力特点**：能力拆解：E14 人脸修复｜吸收路径：🅰
- **历史体检结论**：停止迭代；人脸修复仍可用
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.8；依赖约束 Python>=3.7、nproc_per_node=4、master_port=22021（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、FPGA、跨平台（OS Independent）、Windows、CUDA/ROCm（✅实测（CI 矩阵） + ✅实测（GitHub topics） + ✅实测（仓库 pyproject.toml 平台分类器） + 📘文档）
- **运行环境 · 依赖项**：`basicsr`、`facexlib`、`lmdb`、`numpy`、`opencv-python`、`pyyaml`、`scipy`、`tb-nightly`、`torch`、`torchvision`、`basicsr`、`facexlib`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：4. Online demo: Baseten.co（https://app.baseten.co/applications/Q04Lz0d/operator_views/8qZG6Bg） (backed by GPU, returns the whole image) ｜ 5. We provide a *clean* version of GFPGAN, which can run without CUDA extensions. So that it can run in **Windows** or on **CPU mode**. -->；PyPI 官方包 gfpgan 1.3.8（pip/uv 安装）；README 佐证：4. Online demo: Baseten.co（https://app.baseten.co/applications/Q04Lz0d/operator_views/8qZG6Bg） (backed by GPU, returns the whole image) ｜ 5. We provide a *clean* version of GFPGAN, which can run without CUDA extensions. So that it can run in **Windows** or on **CPU mode**. -->（✅README + ✅实测（PyPI））

### 7. Real-ESRGAN

- **仓库**：https://github.com/xinntao/Real-ESRGAN ｜ **许可**：BSD-3-Clause ｜ **星标**：⭐ 37.7k（较 11-20 +82）
- **最近更新**：2024-08-06（865 天前，停更风险）
- **状态**：停更865天 ｜ ⚠️ 权重可用
- **能力点**：E14 ｜ **归属**：E · 内容生成能力
- **项目详情**：Real-ESRGAN aims at developing Practical Algorithms for General Image/Video Restoration.
- **核心能力特点**：能力拆解：E14 超分｜吸收路径：🅰
- **历史体检结论**：停止迭代；通用超分仍可用
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.8；依赖约束 Python>=3.7、default=0、default=1（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、跨平台（OS Independent）、Windows、Android（✅实测（CI 矩阵） + ✅实测（仓库 pyproject.toml 平台分类器） + 📘文档）
- **运行环境 · 依赖项**：`basicsr`、`facexlib`、`gfpgan`、`numpy`、`opencv-python`、`Pillow`、`torch`、`torchvision`、`tqdm`、`basicsr`、`facexlib`、`gfpgan`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：Python >= 3.7 (Recommend to use Anaconda（https://www.anaconda.com/download/#linux） or Miniconda（https://docs.conda.io/en/latest/miniconda.html）) ｜ pip install basicsr；PyPI 官方包 realesrgan 0.3.0（pip/uv 安装）；README 佐证：Python >= 3.7 (Recommend to use Anaconda（https://www.anaconda.com/download/#linux） or Miniconda（https://docs.conda.io/en/latest/miniconda.html）) ｜ pip install basicsr（✅README + ✅实测（PyPI））

### 8. diffusers

- **仓库**：https://github.com/huggingface/diffusers ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 35.1k
- **最近更新**：2026-12-11（8 天前，活跃）
- **状态**：活跃
- **能力点**：E1 E2 ｜ **归属**：E · 内容生成能力
- **项目详情**：🤗 Diffusers: State-of-the-art diffusion models for image, video, and audio generation in PyTorch.
- **核心能力特点**：能力拆解：E1 可控图像生成管线：Hugging Face 扩散模型官方库：pipeline、scheduler、模型三组件可插拔，数行代码完成图像/视频/音频生成推理或训练，支持 30000+ Hub checkpoint 加载与 Modular Diffusers 模块化组装，含推理优化与训练指南。 / E2 低显存视频生成｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.10–3.11（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：macOS、Linux、CUDA/ROCm（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`pandas`、`psutil`、`gpustat`、`torchprofile`、`bitsandbytes`、`psycopg2`、`accelerate`、`torchvision`、`transformers`、`ftfy`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 nvidia/cuda:12.1.0-runtime-ubuntu20.04、nvidia/cuda:12.9.1-runtime-ubuntu24.04）；镜像含 CUDA 运行时；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：Copyright 2022 - The HuggingFace Team. All rights reserved. ｜ State-of-the-art diffusion pipelines（https://huggingface.co/docs/diffusers/api/pipelines/overview） that can be run in inference with just a few lines of code.；README 佐证：Copyright 2022 - The HuggingFace Team. All rights reserved. ｜ State-of-the-art diffusion pipelines（https://huggingface.co/docs/diffusers/api/pipelines/overview） that can be run in inference with just a few lines of code.（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 9. InvokeAI

- **仓库**：https://github.com/invoke-ai/InvokeAI ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 29.3k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：E1 ｜ **归属**：E · 内容生成能力
- **项目详情**：Invoke is a leading creative engine that uses image and video generation models to empower professionals, artists, and enthusiasts to generate and create visual media using the latest AI-driven technologies. The solution offers an industry-leading application interface, and serves as the foundation for multiple commerc…
- **核心能力特点**：能力拆解：E1 可控图像生成管线：本地运行的 AI 创作引擎：分层画布集成局部重绘、扩图、区域提示与控制层，节点图工作流可装社区节点包，板库按项目管理图片视频，支持 FLUX、Qwen-Image、SDXL、Wan 等模型家族并标注最低显存，附 LoRA 训练。｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Windows、macOS、CUDA/ROCm（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：CUDA/ROCm 加速环境（📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 invokeai-cpu、invokeai-cuda、invokeai-rocm、services）；镜像含 CUDA 运行时；README 佐证：Windows · macOS · Linux &nbsp;·&nbsp; NVIDIA · AMD · Intel Arc · Apple Silicon &nbsp;·&nbsp; Apache 2.0 ｜ The Invoke Launcher installs, updates and launches Invoke. Pick your platform:；README 佐证：Windows · macOS · Linux &nbsp;·&nbsp; NVIDIA · AMD · Intel Arc · Apple Silicon &nbsp;·&nbsp; Apache 2.0 ｜ The Invoke Launcher installs, updates and launches Invoke. Pick your platform:（✅README + ✅实测（Dockerfile） + ✅实测（仓库 compose 文件））

### 10. generative-models

- **仓库**：https://github.com/Stability-AI/generative-models ｜ **许可**：MIT ｜ **星标**：⭐ 27.4k
- **最近更新**：2025-12-16（368 天前，停更风险）
- **状态**：停更368天
- **能力点**：E1 E9 ｜ **归属**：E · 内容生成能力
- **项目详情**：Generative Models by Stability AI
- **核心能力特点**：能力拆解：E1 可控图像生成管线：Stability AI 生成模型官方实现：SV4D 从单视频自回归生成 4D 资产（12 帧×4 视角交替推进），含低显存推理参数与前景分割建议，扩散模型训练与采样代码可用于研究复现。 / E9 3D 资产生成（⚠️ 2025-12 后停更）｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.8–3.10（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：Download the model from huggingface: huggingface-cli download stabilityai/sv4d2.0 sv4d2_8views.safetensors --local-dir checkpoints ｜ We are releasing **Stable Video 4D (SV4D)（https://huggingface.co/stabilityai/sv4d）**, a video-to-4D diffusion model for novel-view video synthesis. For research purposes:；README 佐证：Download the model from huggingface: huggingface-cli download stabilityai/sv4d2.0 sv4d2_8views.safetensors --local-dir checkpoints ｜ We are releasing **Stable Video 4D (SV4D)（https://huggingface.co/stabilityai/sv4d）**, a video-to-4D diffusion model for novel-view video synthesis. For research purposes:（✅README）

### 11. flux

- **仓库**：https://github.com/black-forest-labs/flux ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 26.1k（较 11-20 +13）
- **最近更新**：2025-07-31（506 天前，停更风险）
- **状态**：停更506天
- **能力点**：E1 ｜ **归属**：E · 内容生成能力
- **项目详情**：Official inference repo for FLUX.1 models
- **核心能力特点**：能力拆解：E1 旗舰权重｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.10（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、CUDA/ROCm（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`authors`、`license`、`dynamic`、`accelerate`、`einops`、`fire`、`huggingface-hub`、`safetensors`、`sentencepiece`、`transformers`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：pip install -e ".[all]" ｜ pip install -e ".[tensorrt]" --extra-index-url https://pypi.nvidia.com；需配置 API Key/环境变量；README 佐证：pip install -e ".[all]" ｜ pip install -e ".[tensorrt]" --extra-index-url https://pypi.nvidia.com（✅README + 📘文档）

### 12. pytorch-CycleGAN-and-pix2pix

- **仓库**：https://github.com/junyanz/pytorch-CycleGAN-and-pix2pix ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 25.3k
- **最近更新**：2025-08-06（500 天前，停更风险）
- **状态**：停更500天
- **能力点**：E1 ｜ **归属**：E · 内容生成能力
- **项目详情**：Image-to-Image Translation in PyTorch
- **核心能力特点**：能力拆解：E1 可控图像生成管线：CycleGAN 与 pix2pix 官方 PyTorch 实现：非配对/配对图像到图像翻译的经典代码，含自定义模型与数据集模板、训练测试技巧文档，已适配 PyTorch 2.4 与 DDP 多卡，循环一致损失设计可迁移。（⚠️ 2025-08 后停更）｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：macOS、Linux、容器化、CUDA/ROCm（📘文档）
- **运行环境 · 依赖项**：`python=3.11`、`pytorch=2.4.0`、`torchvision=0.19.0`、`pytorch-cuda=12.1`、`numpy=1.24.3`、`scikit-image`、`pip`、`dominate>=2.8.0`、`Pillow>=10.0.0`、`wandb>=0.16.0`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 nvidia/cuda:10.1-base）；镜像含 CUDA 运行时；README 佐证：Linux or macOS ｜ CPU or NVIDIA GPU + CUDA CuDNN；README 佐证：CPU or NVIDIA GPU + CUDA CuDNN ｜ Install PyTorch（http://pytorch.org） and other dependencies. For Conda users, you can create a new Conda environment by（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 13. IOPaint

- **仓库**：https://github.com/Sanster/IOPaint ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 23.3k（较 11-20 -5）
- **最近更新**：2025-04-29（599 天前，停更风险）
- **状态**：已归档 ｜ ❌/⚠️ 维持
- **能力点**：E14 ｜ **归属**：E · 内容生成能力
- **项目详情**：Image inpainting tool powered by SOTA AI Model. Remove any unwanted object, defect, people from your pictures or erase and replace(powered by stable diffusion) any thing on your pictures.
- **核心能力特点**：能力拆解：E14 ⚠️ 修补｜吸收路径：—
- **历史体检结论**：局部重绘仍有需求，注意 ComfyUI 替代路径
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：>=3.7（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：跨平台（OS Independent）、Windows、macOS、Linux、iOS、CUDA/ROCm（✅实测（仓库 pyproject.toml 平台分类器） + 📘文档）
- **运行环境 · 依赖项**：`wheel`、`twine`、`pytest-loguru`、`torch`、`opencv-python`、`diffusers`、`huggingface_hub`、`accelerate`、`peft`、`transformers`、`Pillow`、`controlnet-aux`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：<a href="https://huggingface.co/spaces/Sanster/iopaint-lama"> ｜ Completely free and open-source, fully self-hosted, support CPU & GPU & Apple Silicon；PyPI 官方包 iopaint 1.6.0（pip/uv 安装）；README 佐证：<a href="https://huggingface.co/spaces/Sanster/iopaint-lama"> ｜ Completely free and open-source, fully self-hosted, support CPU & GPU & Apple Silicon（✅README + ✅实测（PyPI））

### 14. video2x

- **仓库**：https://github.com/k4yt3x/video2x ｜ **许可**：AGPL-3.0 ｜ **星标**：⭐ 23.1k
- **最近更新**：2026-03-07（287 天前，停更风险）
- **状态**：停更287天
- **能力点**：E14 ｜ **归属**：E · 内容生成能力
- **项目详情**：A machine learning-based video super resolution and frame interpolation framework. Est. Hack the Valley II, 2018.
- **核心能力特点**：能力拆解：E14 图像修复与增强：视频超分与插帧框架：Real-ESRGAN、Real-CUGAN、RIFE 经 ncnn 与 Vulkan 推理，支持 Anime4K 着色器与自定义 GLSL，提供 GUI、容器镜像部署，处理过程零额外磁盘占用｜吸收路径：🅱
- **开发环境**：CMake + C++ 编译器 ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux、Windows（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：CUDA/ROCm 加速环境（📘文档）
- **运行环境 · 部署要求**：README 佐证：Cross-platform support for Windows and Linux. ｜ New GUI and installer for easy setup on Windows.；README 佐证：Cross-platform support for Windows and Linux. ｜ New GUI and installer for easy setup on Windows.（✅README）

### 15. CodeFormer

- **仓库**：https://github.com/sczhou/CodeFormer ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 18.3k（较 11-20 +9）
- **最近更新**：2025-11-18（396 天前，停更风险）
- **状态**：停更396天 ｜ ⚠️ 权重可用
- **能力点**：E14 ｜ **归属**：E · 内容生成能力
- **项目详情**：[NeurIPS 2022] Towards Robust Blind Face Restoration with Codebook Lookup Transformer
- **核心能力特点**：能力拆解：E14 盲脸修复｜吸收路径：🅰
- **历史体检结论**：停止迭代
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python ≥3.9（参考下限）；依赖约束 python=3.8（✅README（依赖版本约束））
- **运行环境 · 系统平台**：Windows（📘文档）
- **运行环境 · 依赖项**：`addict`、`future`、`lmdb`、`numpy`、`opencv-python`、`Pillow`、`pyyaml`、`requests`、`scikit-image`、`scipy`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：create new anaconda env ｜ conda create -n codeformer python=3.8 -y；README 佐证：create new anaconda env ｜ conda create -n codeformer python=3.8 -y（✅README）

### 16. ml-stable-diffusion

- **仓库**：https://github.com/apple-aiml-research/ml-stable-diffusion ｜ **许可**：MIT ｜ **星标**：⭐ 18.0k
- **最近更新**：2026-09-11（99 天前）
- **状态**：活跃
- **能力点**：E1 M6 ｜ **归属**：E · 内容生成能力
- **项目详情**：Stable Diffusion with Core ML on Apple Silicon
- **核心能力特点**：能力拆解：E1 可控图像生成管线：把扩散模型转成苹果芯片格式的工具与客户端库：产出可嵌进应用的模型包，在手机与电脑上本地出图。 / M6 移动端 SDK/基建｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：macOS、iOS（📘文档）
- **运行环境 · 依赖项**：CUDA/ROCm 加速环境（📘文档）
- **运行环境 · 部署要求**：README 佐证：macOS  | Python | coremltools | ｜ macOS | Xcode | Swift |；README 佐证：macOS  | Python | coremltools | ｜ macOS | Xcode | Swift |（✅README）

### 17. ComfyUI-Manager

- **仓库**：https://github.com/Comfy-Org/ComfyUI-Manager ｜ **许可**：GPL-3.0 ｜ **星标**：⭐ 17.0k（较 11-20 +65）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：改名→Comfy-Org/ComfyUI-Manager（原 ltdrdata/ComfyUI-Manager）
- **能力点**：E1 ｜ **归属**：E · 内容生成能力
- **项目详情**：ComfyUI-Manager is an extension designed to enhance the usability of ComfyUI. It offers management functions to install, remove, disable, and enable various custom nodes of ComfyUI. Furthermore, this extension provides a hub feature and convenience functions to access a wide range of information within ComfyUI.
- **核心能力特点**：能力拆解：E1 生态管理｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：>=3.9（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、Windows、macOS（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`license`、`GitPython`、`PyGithub`、`matrix-nio`、`transformers`、`huggingface-hub`、`typer`、`rich`、`typing-extensions`、`toml`、`huggingface-hub`、`nh3`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：select option: use windows default console window ｜ pip install comfy-cli；PyPI 官方包 comfyui-manager 4.4.3（pip/uv 安装）；README 佐证：select option: use windows default console window ｜ pip install comfy-cli（✅README + ✅实测（PyPI））

### 18. stable-diffusion-webui-colab

- **仓库**：https://github.com/camenduru/stable-diffusion-webui-colab ｜ **许可**：Unlicense ｜ **星标**：⭐ 15.9k
- **最近更新**：2025-12-16（368 天前，停更风险）
- **状态**：停更368天
- **能力点**：E1 ｜ **归属**：E · 内容生成能力
- **项目详情**：stable diffusion webui colab
- **核心能力特点**：能力拆解：E1 可控图像生成管线：Stable Diffusion WebUI 的 Colab 一键运行笔记本集：lite/stable/nightly 分支分级，ControlNet、DreamBooth 与 LoRA 训练分支，收录数十个社区模型一键启动页，适合免本地环境快速出图。（⚠️ 2025-12 后停更）｜吸收路径：🅱
- **开发环境**：Jupyter / Python 内核 ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：浏览器/Web（✅实测（GitHub topics））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：https://huggingface.co/Xynon/models（https://huggingface.co/Xynon/models） (Thanks to Xynon ❤) <br /> ｜ https://huggingface.co/yesyeahvh/bad-hands-5（https://huggingface.co/yesyeahvh/bad-hands-5） (Thanks to yesyeahvh ❤) <br />；README 佐证：https://huggingface.co/Xynon/models（https://huggingface.co/Xynon/models） (Thanks to Xynon ❤) <br /> ｜ https://huggingface.co/yesyeahvh/bad-hands-5（https://huggingface.co/yesyeahvh/bad-hands-5） (Thanks to yesyeahvh ❤) <br />（✅README）

### 19. DiffSynth-Studio

- **仓库**：https://github.com/modelscope/DiffSynth-Studio ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 13.5k
- **最近更新**：2026-12-11（8 天前，活跃）
- **状态**：活跃
- **能力点**：C4 E1 ｜ **归属**：E · 内容生成能力
- **项目详情**：Enjoy the magic of Diffusion models!
- **核心能力特点**：能力拆解：E1 可控图像生成管线：扩散模型训练与推理一体化框架：在磁盘、内存与显存间动态调度参数并支持量化，让低显存显卡也能跑大模型与低秩训练。 / C4 模型量化｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.10（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、CUDA/ROCm（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：CUDA/ROCm 加速环境（📘文档）
- **运行环境 · 部署要求**：README 佐证：DiffSynth-WebUI（https://github.com/modelscope/DiffSynth-WebUI）: A lightweight LoRA training tool built on DiffSynth-Studio, enabling LoRA training of models on consumer-grade GPUs. ｜ Online demo: ModelScope（https://modelscope.cn/studios/DiffSynth-Studio/Diffusion-Templates）；浏览器端使用；README 佐证：DiffSynth-WebUI（https://github.com/modelscope/DiffSynth-WebUI）: A lightweight LoRA training tool built on DiffSynth-Studio, enabling LoRA training of models on consumer-grade GPUs. ｜ Online demo: ModelScope（https://modelscope.cn/studios/DiffSynth-Studio/Diffusion-Templates）（✅README + 📘文档）

### 20. stable-diffusion-webui-forge

- **仓库**：https://github.com/lllyasviel/stable-diffusion-webui-forge ｜ **许可**：AGPL-3.0 ｜ **星标**：⭐ 13.2k
- **最近更新**：2025-07-31（506 天前，停更风险）
- **状态**：停更506天
- **能力点**：E1 ｜ **归属**：E · 内容生成能力
- **项目详情**：E1 可控图像生成管线：主流图像生成界面的增强分支：重做资源管理与显存调度，兼容常见量化格式与扩展，附一键安装包。（⚠️ 2025-07 后停更）
- **核心能力特点**：能力拆解：E1 可控图像生成管线：主流图像生成界面的增强分支：重做资源管理与显存调度，兼容常见量化格式与扩展，附一键安装包。（⚠️ 2025-07 后停更）｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：CUDA/ROCm（📘文档）
- **运行环境 · 依赖项**：CUDA/ROCm 加速环境（📘文档）
- **运行环境 · 部署要求**：README 佐证：Forge with CUDA 12.1 + Pytorch 2.3.1（https://github.com/lllyasviel/stable-diffusion-webui-forge/releases/download/latest/webui_forge_cu121_torch231.7z） <- **Recommended** ｜ Forge with CUDA 12.1 + Pytorch 2.1（https://github.com/lllyasviel/stable-diffusion-webui-forge/releases/download/latest/webui_forge_cu121_torch21.7z） <- the previously used old environments；浏览器端使用；README 佐证：Forge with CUDA 12.1 + Pytorch 2.3.1（https://github.com/lllyasviel/stable-diffusion-webui-forge/releases/download/latest/webui_forge_cu121_torch231.7z） <- **Recommended** ｜ Forge with CUDA 12.1 + Pytorch 2.1（https://github.com/lllyasviel/stable-diffusion-webui-forge/releases/download/latest/webui_forge_cu121_torch21.7z） <- the previously used old environments（✅README + 📘文档）

### 21. InstantID

- **仓库**：https://github.com/instantX-research/InstantID ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 12.0k（较 11-20 -1）
- **最近更新**：2024-07-18（884 天前，停更风险）
- **状态**：改名→instantX-research/InstantID（原 InstantID/InstantID） ｜ 停更884天 ｜ ⚠️ 权重可用
- **能力点**：E13 ｜ **归属**：E · 内容生成能力
- **项目详情**：InstantID: Zero-shot Identity-Preserving Generation in Seconds 🔥
- **核心能力特点**：能力拆解：E13 身份保持｜吸收路径：🅱
- **历史体检结论**：身份保持仍可用，注意与 PuLID 对比
- **开发环境**：推理框架侧（vLLM / SGLang / transformers）+ 权重文件（不在本仓库） ｜ **版本要求**：未检出（权重与模型发布类：仓库主体是权重/模型发布；运行前提在推理框架与权重版本（vLLM/transformers + 权重文件），不在仓库内声明版本下限；实证信号：依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：权重与模型发布类）
- **运行环境 · 系统平台**：Windows（📘文档）
- **运行环境 · 依赖项**：`diffusers`、`torch`、`torchvision`、`transformers`、`accelerate`、`safetensors`、`einops`、`onnxruntime-gpu`、`spaces`、`omegaconf`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：You can directly download the model from Huggingface（https://huggingface.co/InstantX/InstantID）. ｜ from huggingface_hub import hf_hub_download；README 佐证：You can directly download the model from Huggingface（https://huggingface.co/InstantX/InstantID）. ｜ from huggingface_hub import hf_hub_download（✅README）

### 22. infinite-canvas

- **仓库**：https://github.com/basketikun/infinite-canvas ｜ **许可**：MIT ｜ **星标**：⭐ 11.2k
- **最近更新**：2026-12-10（9 天前，活跃）
- **状态**：活跃
- **能力点**：E1 ｜ **归属**：E · 内容生成能力
- **项目详情**：面向 AI 创作的开源无限画布工作台，集成 AI 生图、参考图编辑、视频生成、Agent 智能助手、画布编排、对话创作、提示词库与素材管理等能力，支持可视化创作流程与多 Agent 协同工作。兼容 OpenAI 接口生态，支持 chatgpt2api、grok2api、flow2api、newapi 等渠道接入。
- **核心能力特点**：能力拆解：E1 可控图像生成管线：面向 AI 视觉创作的无限画布工作台：画布节点编排连线、文生图/参考图编辑/视频生成、画布助手围绕选中节点对话生图、插件市场与提示词库，CLI 本地版经 MCP 向 Codex、Claude Code 等 Agent 开放画布操作。｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 23. krita-ai-diffusion

- **仓库**：https://github.com/Acly/krita-ai-diffusion ｜ **许可**：GPL-3.0 ｜ **星标**：⭐ 11.0k（较 11-20 +32）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：E1 ｜ **归属**：E · 内容生成能力
- **项目详情**：Streamlined interface for generating images with AI in Krita. Inpaint and outpaint with optional text prompt, no tweaking required.
- **核心能力特点**：能力拆解：E1 画布内可控生成｜吸收路径：🅳
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Windows、macOS、CUDA/ROCm（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`@astro-community/astro-embed-youtube`、`@astrojs/starlight`、`astro`、`astro-icon`、CUDA/ROCm 加速环境（✅实测（仓库 package.json dependencies） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：**Upscaling**: Upscale and enrich images to 4k, 8k and beyond without running out of memory. ｜ Windows, Linux, MacOS；README 佐证：**Upscaling**: Upscale and enrich images to 4k, 8k and beyond without running out of memory. ｜ Windows, Linux, MacOS（✅README）

### 24. denoising-diffusion-pytorch

- **仓库**：https://github.com/lucidrains/denoising-diffusion-pytorch ｜ **许可**：MIT ｜ **星标**：⭐ 10.7k
- **最近更新**：2026-09-29（81 天前）
- **状态**：活跃
- **能力点**：E1 ｜ **归属**：E · 内容生成能力
- **项目详情**：Implementation of Denoising Diffusion Probabilistic Model in Pytorch
- **核心能力特点**：能力拆解：E1 可控图像生成管线：DDPM 极简 PyTorch 教学实现：U-Net+高斯扩散与去噪得分匹配，含 1D 序列版本与基于 Accelerate 的多卡 Trainer，pip 可装，是学习扩散模型训练与采样机制的入门范本。｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 25. easydiffusion

- **仓库**：https://github.com/easydiffusion/easydiffusion ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 10.5k
- **最近更新**：2026-11-05（44 天前）
- **状态**：活跃
- **能力点**：E1 ｜ **归属**：E · 内容生成能力
- **项目详情**：An easy 1-click way to create beautiful artwork on your PC using AI, with no tech knowledge. Provides a browser UI for generating images from text prompts and images. Just enter your text prompt, and see the generated image.
- **核心能力特点**：能力拆解：E1 可控图像生成管线：面向新手的 Stable Diffusion 一键安装桌面应用：免技术背景自动配环境，任务队列、实时预览、ControlNet、16 种采样器与修饰词库，模型自动识别 YAML 配置，支持 NVIDIA/AMD/Apple Silicon/CPU。｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 26. PhotoMaker

- **仓库**：https://github.com/TencentARC/PhotoMaker ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 10.1k（较 11-20 -2）
- **最近更新**：2024-10-31（779 天前，停更风险）
- **状态**：停更779天 ｜ ⚠️ 权重可用
- **能力点**：E13 ｜ **归属**：E · 内容生成能力
- **项目详情**：PhotoMaker [CVPR 2024]
- **核心能力特点**：能力拆解：E13 ID堆叠｜吸收路径：🅱
- **历史体检结论**：停止迭代
- **开发环境**：Jupyter / Python 内核 ｜ **版本要求**：Python ≥3.9（参考下限）；依赖约束 Python>=3.8、python=3.10（✅README（依赖版本约束））
- **运行环境 · 系统平台**：Windows、Linux（📘文档）
- **运行环境 · 依赖项**：`torch`、`torchvision`、`diffusers`、`transformers`、`huggingface-hub`、`spaces`、`numpy`、`accelerate`、`safetensors`、`omegaconf`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：Now we know the implementation of **Replicate**, **Windows**, **ComfyUI**, and **WebUI**. Thank you all! ｜ Python >= 3.8 (Recommend to use Anaconda（https://www.anaconda.com/download/#linux） or Miniconda（https://docs.conda.io/en/latest/miniconda.html）)；浏览器端使用；README 佐证：Now we know the implementation of **Replicate**, **Windows**, **ComfyUI**, and **WebUI**. Thank you all! ｜ Python >= 3.8 (Recommend to use Anaconda（https://www.anaconda.com/download/#linux） or Miniconda（https://docs.conda.io/en/latest/miniconda.html）)（✅README + 📘文档）

### 27. Sana

- **仓库**：https://github.com/NVlabs/Sana ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 10.0k
- **最近更新**：2026-12-11（8 天前，活跃）
- **状态**：活跃
- **能力点**：E1 E2 ｜ **归属**：E · 内容生成能力
- **项目详情**：SANA & Sol: Efficient Generative Models and Full-Stack Training & Inference Engines for Image, Video, World Modeling and Robotics
- **核心能力特点**：能力拆解：E1 可控图像生成管线：高效生成模型代码库：面向高分辨率图像与视频生成，提供完整训练与推理管线，并含视频、世界模型等模型变体。 / E2 低显存视频生成｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 28. VAR

- **仓库**：https://github.com/FoundationVision/VAR ｜ **许可**：MIT ｜ **星标**：⭐ 8.8k
- **最近更新**：2025-11-10（404 天前，停更风险）
- **状态**：停更404天
- **能力点**：E1 ｜ **归属**：E · 内容生成能力
- **项目详情**：[NeurIPS 2024 Best Paper Award][GPT beats diffusion🔥] [scaling laws in visual generation📈] Official impl. of "Visual Autoregressive Modeling: Scalable Image Generation via Next-Scale Prediction". An *ultra-simple, user-friendly yet state-of-the-art* codebase for autoregressive image generation!
- **核心能力特点**：能力拆解：E1 可控图像生成管线：自回归图像生成研究：把图像生成改写为由粗到细的尺度递进预测，并提供训练脚本与多种尺寸的预训练权重。（⚠️ 2025-11 后停更）｜吸收路径：🅳读源码
- **开发环境**：Jupyter / Python 内核 ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 29. IC-Light

- **仓库**：https://github.com/lllyasviel/IC-Light ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 8.6k（较 11-20 +8）
- **最近更新**：2025-02-20（667 天前，停更风险）
- **状态**：停更667天 ｜ ⚠️ 权重可用
- **能力点**：E13 ｜ **归属**：E · 内容生成能力
- **项目详情**：More relighting!
- **核心能力特点**：能力拆解：E13 重打光｜吸收路径：🅱
- **历史体检结论**：停止迭代
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python ≥3.9（参考下限）；依赖约束 python=3.10（✅README（依赖版本约束））
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：`diffusers`、`transformers`、`opencv-python`、`safetensors`、`pillow`、`einops`、`torch`、`peft`、`gradio`、`protobuf`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：conda create -n iclight python=3.10 ｜ conda activate iclight；README 佐证：conda create -n iclight python=3.10 ｜ conda activate iclight（✅README）

### 30. Qwen-Image

- **仓库**：https://github.com/QwenLM/Qwen-Image ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 8.5k（较 11-20 +11）
- **最近更新**：2026-02-10（312 天前，停更风险）
- **状态**：停更312天 ｜ 研究档案型（权重在 HF/官方服务迭代，非退场）
- **能力点**：E1 ｜ **归属**：E · 内容生成能力
- **项目详情**：Qwen-Image is a powerful image generation foundation model capable of complex text rendering and precise image editing.
- **核心能力特点**：能力拆解：E1 文生图双榜第一｜吸收路径：🅱
- **历史体检结论**：权重在 HF 迭代，本仓是发布说明
- **开发环境**：推理框架侧（vLLM / SGLang / transformers）+ 权重文件（不在本仓库） ｜ **版本要求**：未检出（权重与模型发布类：仓库主体是权重/模型发布；运行前提在推理框架与权重版本（vLLM/transformers + 权重文件），不在仓库内声明版本下限；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：权重与模型发布类）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：CUDA/ROCm 加速环境（📘文档）
- **运行环境 · 部署要求**：README 佐证：&nbsp&nbsp🤗 <a href="https://huggingface.co/Qwen/Qwen-Image">HuggingFace(T2I)</a>&nbsp&nbsp | ｜ 2025.12.31: We released Qwen-Image-2512 weights! Check at Huggingface（https://huggingface.co/Qwen/Qwen-Image-2512） and ModelScope（https://modelscope.cn/models/Qwen/Qwen-Image-2512）!；README 佐证：&nbsp&nbsp🤗 <a href="https://huggingface.co/Qwen/Qwen-Image">HuggingFace(T2I)</a>&nbsp&nbsp | ｜ 2025.12.31: We released Qwen-Image-2512 weights! Check at Huggingface（https://huggingface.co/Qwen/Qwen-Image-2512） and ModelScope（https://modelscope.cn/models/Qwen/Qwen-Image-2512）!（✅README）

### 31. deep-image-prior

- **仓库**：https://github.com/DmitryUlyanov/deep-image-prior ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 8.1k
- **最近更新**：2023-04-27（1332 天前，停更风险）
- **状态**：停更1332天
- **能力点**：E14 ｜ **归属**：E · 内容生成能力
- **项目详情**：Image restoration with neural networks but without learning.
- **核心能力特点**：能力拆解：E14 图像修复与增强：无需学习的深度图像复原（去模糊 / 去噪 / 修复）｜吸收路径：🅳读源码
- **开发环境**：Jupyter / Python 内核 ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：容器化、CUDA/ROCm（📘文档）
- **运行环境 · 依赖项**：CUDA/ROCm 加速环境（📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 nvidia/cuda:9.0-cudnn7-devel）；镜像含 CUDA 运行时；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：All of them can be installed via conda (anaconda), e.g. ｜ conda install jupyter；README 佐证：All of them can be installed via conda (anaconda), e.g. ｜ conda install jupyter（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 32. Final2x

- **仓库**：https://github.com/EutropicAI/Final2x ｜ **许可**：BSD-3-Clause ｜ **星标**：⭐ 7.4k
- **最近更新**：2026-12-09（10 天前，活跃）
- **状态**：活跃
- **能力点**：E14 ｜ **归属**：E · 内容生成能力
- **项目详情**：a cross-platform image super-resolution tool
- **核心能力特点**：能力拆解：E14 图像修复与增强：跨平台图像超分桌面工具：内置多种放大模型亦可加载自定义模型，Electron 前端搭配 Python 后端 Final2x-core，覆盖 Windows、macOS 与 Linux｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.10–3.11（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：macOS、Linux、Windows、ROS、跨平台、Electron 桌面（✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`@intlify/unplugin-vue-i18n@^6.0.8`、`@vicons/antd@^0.13.0`、`@vicons/ionicons5@^0.13.0`、`naive-ui@^2.43.1`、`pinia@^3.0.3`、`pinia-plugin-persistedstate@^4.5.0`、`sass@^1.93.2`、`systeminformation@^5.30.8`、`tree-kill@^1.2.2`、`vfonts@^0.0.3`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：A cross-platform image super-resolution tool for Windows, macOS, and Linux. ｜ Download the latest release（https://github.com/EutropicAI/Final2x/releases） for your platform.；README 佐证：A cross-platform image super-resolution tool for Windows, macOS, and Linux. ｜ Download the latest release（https://github.com/EutropicAI/Final2x/releases） for your platform.（✅README）

### 33. ProPainter

- **仓库**：https://github.com/sczhou/ProPainter ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 7.2k
- **最近更新**：2026-10-27（53 天前）
- **状态**：活跃
- **能力点**：E14 ｜ **归属**：E · 内容生成能力
- **项目详情**：[ICCV 2023] ProPainter: Improving Propagation and Transformer for Video Inpainting
- **核心能力特点**：能力拆解：E14 图像修复与增强：视频修复 ICCV 论文官方实现：以光流传播加双 Transformer 补全完成物体移除、视频补全与外扩，提供内存高效推理选项，是视频域修复的代表性可借鉴实现｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python ≥3.9（参考下限）；依赖约束 python=3.8（✅README（依赖版本约束））
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：CUDA/ROCm 加速环境（📘文档）
- **运行环境 · 部署要求**：README 佐证：<a href="https://huggingface.co/spaces/sczhou/ProPainter" target='_blank'> ｜ **2026.10.27**: Our Hugging Face demo（https://huggingface.co/spaces/sczhou/ProPainter） now supports SAM 2.1 for interactive video segmentation. Try the updated demo! 🤗；README 佐证：<a href="https://huggingface.co/spaces/sczhou/ProPainter" target='_blank'> ｜ **2026.10.27**: Our Hugging Face demo（https://huggingface.co/spaces/sczhou/ProPainter） now supports SAM 2.1 for interactive video segmentation. Try the updated demo! 🤗（✅README）

### 34. Veyra-NRVideo

- **仓库**：https://github.com/Likely7/Veyra-NRVideo ｜ **许可**：GPL-3.0 ｜ **星标**：⭐ 7.2k
- **最近更新**：2026-12-13（6 天前，活跃）
- **状态**：活跃
- **能力点**：E14 ｜ **归属**：E · 内容生成能力
- **项目详情**：Bring PS5 GTA6 to 120FPS with DLSS 5. An advanced Windows video player and capture enhancement tool featuring real-time preview for videos, images, and capture card sources. Combine AI-powered Super Resolution, DLSS5 image enhancement, and Frame Generation to deliver a next-generation visual experience.
- **核心能力特点**：能力拆解：E14 图像修复与增强：Windows 实时 GPU 视频增强播放器：超分、降噪、HDR、补帧统一管线，支持采集卡与 PS5/Xbox 串流、节点式参数编排、OBS 虚拟摄像头输出，DirectML 统一 NVIDIA 与 AMD 路径｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Windows、CUDA/ROCm（✅实测（CI 工作流） + ✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：CUDA/ROCm 加速环境（📘文档）
- **运行环境 · 部署要求**：README 佐证：Real-time GPU Video Enhancement for Windows ｜ Turn local video, capture cards and game streaming into one real-time GPU enhancement pipeline.；README 佐证：Real-time GPU Video Enhancement for Windows ｜ Turn local video, capture cards and game streaming into one real-time GPU enhancement pipeline.（✅README）

### 35. SwinIR

- **仓库**：https://github.com/JingyunLiang/SwinIR ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 5.6k
- **最近更新**：2024-05-14（949 天前，停更风险）
- **状态**：停更949天
- **能力点**：E14 ｜ **归属**：E · 内容生成能力
- **项目详情**：SwinIR: Image Restoration Using Swin Transformer (official repository)
- **核心能力特点**：能力拆解：E14 图像修复与增强：Swin Transformer 图像复原（通用盲复原）｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：CUDA/ROCm 加速环境（📘文档）
- **运行环境 · 部署要求**：README 佐证：Gradio Web Demo（https://huggingface.co/spaces/akhaliq/SwinIR） ｜ 003 Real-World Image Super-Resolution (use --tile 400 if you run out-of-memory)；README 佐证：Gradio Web Demo（https://huggingface.co/spaces/akhaliq/SwinIR） ｜ 003 Real-World Image Super-Resolution (use --tile 400 if you run out-of-memory)（✅README）

### 36. SimSwap

- **仓库**：https://github.com/neuralchen/SimSwap ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 5.2k
- **最近更新**：2026-12-07（12 天前，活跃）
- **状态**：活跃
- **能力点**：E13 H3 ｜ **归属**：E · 内容生成能力
- **项目详情**：An arbitrary face-swapping framework on images and videos with one single trained model!
- **核心能力特点**：能力拆解：E13 身份保持生成（写真/一致性）：单模型任意换脸框架（ACM MM 论文官方实现）：ArcFace 身份注入 + 弱特征匹配损失，一张参考脸换到任意图像与视频，含 VGGFace2 高清版 SimSwap-HQ 权重与训练脚本 / H3 人脸分析｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：CUDA/ROCm 加速环境（📘文档）
- **运行环境 · 部署要求**：README 佐证：Claude, GPT, Gemini, Grok, DeepSeek & more — one API key, a fraction of official prices. ｜ This project is for technical and academic use only. Please do not apply it to illegal and unethical scenarios.***；需配置 API Key/环境变量；README 佐证：Claude, GPT, Gemini, Grok, DeepSeek & more — one API key, a fraction of official prices. ｜ This project is for technical and academic use only. Please do not apply it to illegal and unethical scenarios.***（✅README + 📘文档）

### 37. Kolors

- **仓库**：https://github.com/Kwai-Kolors/Kolors ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 4.6k（较 11-20 -1）
- **最近更新**：2024-11-13（766 天前，停更风险）
- **状态**：停更766天
- **能力点**：E1 ｜ **归属**：E · 内容生成能力
- **项目详情**：Kolors Team
- **核心能力特点**：能力拆解：E1 中文文生图（早期标杆）｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python ≥3.9（参考下限）；依赖约束 python=3.8（✅README（依赖版本约束））
- **运行环境 · 系统平台**：Windows、Linux、CUDA/ROCm（📘文档）
- **运行环境 · 依赖项**：`fire`、`triton`、`pydantic`、`accelerate`、`deepspeed`、`huggingface-hub`、`imageio`、`numpy`、`omegaconf`、`pandas`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：2024.07.09 💥 Kolors supports ComfyUI（https://github.com/comfyanonymous/ComfyUI#manual-install-windows-linux）. Thanks to @kijai（https://github.com/kijai/ComfyUI-KwaiKolorsWrapper） with his great work. ｜ Python 3.8 or later；README 佐证：2024.07.09 💥 Kolors supports ComfyUI（https://github.com/comfyanonymous/ComfyUI#manual-install-windows-linux）. Thanks to @kijai（https://github.com/kijai/ComfyUI-KwaiKolorsWrapper） with his great work. ｜ Python 3.8 or later（✅README）

### 38. DiffBIR

- **仓库**：https://github.com/XPixelGroup/DiffBIR ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 4.1k
- **最近更新**：2025-07-29（508 天前，停更风险）
- **状态**：停更508天
- **能力点**：E14 ｜ **归属**：E · 内容生成能力
- **项目详情**：[ECCV 2024] codes of DiffBIR: Towards Blind Image Restoration with Generative Diffusion Prior
- **核心能力特点**：能力拆解：E14 图像修复与增强：扩散模型盲图像复原（ECCV 2024）｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python ≥3.9（参考下限）；依赖约束 python=3.10（✅README（依赖版本约束））
- **运行环境 · 系统平台**：Linux（📘文档）
- **运行环境 · 依赖项**：`torch`、`torchvision`、`torchaudio`、`xformers`、`omegaconf`、`accelerate`、`einops`、`opencv_python`、`scipy`、`ftfy`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：conda create -n diffbir python=3.10 ｜ conda activate diffbir；README 佐证：conda create -n diffbir python=3.10 ｜ conda activate diffbir（✅README）

### 39. PuLID

- **仓库**：https://github.com/ToTheBeginning/PuLID ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 3.6k
- **最近更新**：2025-07-31（506 天前，停更风险）
- **状态**：停更506天
- **能力点**：E13 ｜ **归属**：E · 内容生成能力
- **项目详情**：[NeurIPS 2024] Official code for PuLID: Pure and Lightning ID Customization via Contrastive Alignment
- **核心能力特点**：能力拆解：E13 身份保持生成：少量样本即保真 ID 的即插即用身份保持｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python ≥3.9（参考下限）；依赖约束 Python>=3.9、python=3.10（✅README（依赖版本约束））
- **运行环境 · 系统平台**：Linux（📘文档）
- **运行环境 · 依赖项**：`torch`、`torchvision`、`diffusers`、`transformers`、`gradio`、`opencv-python`、`timm`、`einops`、`ftfy`、`facexlib`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：**2024.05.01**: release v1 codes&models, also the 🤗HuggingFace Demo（https://huggingface.co/spaces/yanze/PuLID） ｜ Python >= 3.9 (Recommend to use Anaconda（https://www.anaconda.com/download/#linux） or Miniconda（https://docs.conda.io/en/latest/miniconda.html）)；README 佐证：**2024.05.01**: release v1 codes&models, also the 🤗HuggingFace Demo（https://huggingface.co/spaces/yanze/PuLID） ｜ Python >= 3.9 (Recommend to use Anaconda（https://www.anaconda.com/download/#linux） or Miniconda（https://docs.conda.io/en/latest/miniconda.html）)（✅README）

### 40. NAFNet

- **仓库**：https://github.com/megvii-research/NAFNet ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 3.2k
- **最近更新**：2024-07-03（899 天前，停更风险）
- **状态**：停更899天
- **能力点**：E14 ｜ **归属**：E · 内容生成能力
- **项目详情**：The state-of-the-art image restoration model without nonlinear activation functions.
- **核心能力特点**：能力拆解：E14 图像修复与增强：非线性激活-free 的高效图像复原网络｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：跨平台（OS Independent）（✅实测（仓库 pyproject.toml 平台分类器））
- **运行环境 · 依赖项**：`addict`、`future`、`lmdb`、`numpy`、`opencv-python`、`Pillow`、`pyyaml`、`requests`、`scikit-image`、`scipy`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 41. ConsistentID

- **仓库**：https://github.com/JackAILab/ConsistentID ｜ **许可**：MIT ｜ **星标**：⭐ 1.0k
- **最近更新**：2026-01-02（351 天前，停更风险）
- **状态**：停更351天
- **能力点**：E13 ｜ **归属**：E · 内容生成能力
- **项目详情**：[TPAMI 2026] ConsistentID : Portrait Generation with Multimodal Fine-Grained Identity Preserving
- **核心能力特点**：能力拆解：E13 身份保持生成：多模态身份保持的人像生成｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python ≥3.9（参考下限）；依赖约束 Python>=3.8、python=3.8.10（✅README（依赖版本约束））
- **运行环境 · 系统平台**：Linux（📘文档）
- **运行环境 · 依赖项**：`absl-py`、`accelerate`、`addict`、`aiofiles`、`aiohttp`、`aiosignal`、`albumentations`、`aliyun-python-sdk-core`、`aliyun-python-sdk-kms`、`altair`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：📄[Paper（https://arxiv.org/abs/2404.16771）] &emsp; 📸[Model Card（https://huggingface.co/JackAILab/ConsistentID）]  &emsp; 🚩[Project Page（https://ssugarwh.github.io/consistentid.github.io/）] &emsp; <br> ｜ 🤗[SDv1.5 Hugging Face（https://huggingface.co/spaces/JackAILab/ConsistentID）] &emsp;；README 佐证：📄[Paper（https://arxiv.org/abs/2404.16771）] &emsp; 📸[Model Card（https://huggingface.co/JackAILab/ConsistentID）]  &emsp; 🚩[Project Page（https://ssugarwh.github.io/consistentid.github.io/）] &emsp; <br> ｜ 🤗[SDv1.5 Hugging Face（https://huggingface.co/spaces/JackAILab/ConsistentID）] &emsp;（✅README）

### 42. ConsisID

- **仓库**：https://github.com/PKU-YuanGroup/ConsisID ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 866
- **最近更新**：2026-04-14（249 天前，停更风险）
- **状态**：停更249天
- **能力点**：E13 ｜ **归属**：E · 内容生成能力
- **项目详情**：[CVPR 2025 Highlight🔥] Identity-Preserving Text-to-Video Generation by Frequency Decomposition
- **核心能力特点**：能力拆解：E13 身份保持生成：身份一致的文本到视频生成｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python ≥3.9（参考下限）；依赖约束 diffusers==0.33.1、python=3.11.0（✅README（依赖版本约束））
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：`torch`、`torchaudio`、`torchvision`、`xformers`、`onnx`、`onnxruntime-gpu`、`deepspeed`、`accelerate`、`diffusers`、`transformers`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：[2024.11.30]  🤗 We have fixed the huggingface demo（https://huggingface.co/spaces/BestWishYsh/ConsisID-preview-Space）, welcome to try it. ｜ !pip install diffusers==0.33.1；README 佐证：[2024.11.30]  🤗 We have fixed the huggingface demo（https://huggingface.co/spaces/BestWishYsh/ConsisID-preview-Space）, welcome to try it. ｜ !pip install diffusers==0.33.1（✅README）

### 43. Stand-In

- **仓库**：https://github.com/WeChatCV/Stand-In ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 795
- **最近更新**：2026-08-10（131 天前）
- **状态**：活跃
- **能力点**：E13 ｜ **归属**：E · 内容生成能力
- **项目详情**：[CVPR2026 🎉] Stand-In is a lightweight, plug-and-play framework for identity-preserving video generation.
- **核心能力特点**：能力拆解：E13 身份保持生成：轻量即插即用的身份保持框架｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python ≥3.9（参考下限）；依赖约束 python=3.11（✅README（依赖版本约束））
- **运行环境 · 系统平台**：CUDA/ROCm（📘文档）
- **运行环境 · 依赖项**：`torch`、`torchvision`、`ftfy`、`huggingface_hub`、`imageio`、`insightface`、`numpy`、`opencv_python`、`Pillow`、`safetensors`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：Create and activate Conda environment ｜ conda create -n Stand-In python=3.11 -y；README 佐证：Create and activate Conda environment ｜ conda create -n Stand-In python=3.11 -y（✅README）

### 44. SenseNova U1.6 (商汤)

- **仓库**：https://github.com/OpenSenseNova ｜ **许可**：未检出 ｜ **星标**：⭐ —
- **最近更新**：未检出（仓库已退场或无提交记录，以官方仓库活动为准）
- **状态**：非 GitHub 仓库
- **能力点**：C9 E1 ｜ **归属**：E · 内容生成能力
- **项目详情**：E1 / C9
- **核心能力特点**：能力拆解：E1 / C9｜吸收路径：本周新增(仓库路径待确认)
- **开发环境**：推理框架侧（vLLM / SGLang / transformers）+ 权重文件（不在本仓库） ｜ **版本要求**：未检出（权重与模型发布类：仓库主体是权重/模型发布；运行前提在推理框架与权重版本（vLLM/transformers + 权重文件），不在仓库内声明版本下限；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：权重与模型发布类）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

<a id="grp-video"></a>
## 视频生成与自动成片（35 项）

> 从文字到视频的生成本体，以及把它变成成片管线的工具。对应《能力索引》**能力编号 E2 低显存视频生成、E11 自动成片管线**。**选型要点**：显存吃紧选低显存路线（Wan2.2 / HunyuanVideo / LTX-Video / FramePack）；批量成片与解说视频看 MoneyPrinterTurbo / auto-editor。

### 1. MoneyPrinterTurbo

- **仓库**：https://github.com/harry0703/MoneyPrinterTurbo ｜ **许可**：MIT ｜ **星标**：⭐ 145.7k（较 11-20 +1002）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：E11 ｜ **归属**：E · 内容生成能力
- **项目详情**：利用 AI 大模型和自动化工作流，根据主题或关键词一键生成高清短视频。Generate HD short videos from a topic or keyword with an automated AI workflow.
- **核心能力特点**：能力拆解：E11 成片管线｜吸收路径：🅳🇨🇳
- **开发环境**：pip / uv / conda（Python 包），构建后端 hatchling ｜ **版本要求**：>=3.11；依赖约束 strong>768P（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、Windows、macOS（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`license`、`moviepy`、`streamlit`、`starlette`、`streamlit-tour`、`edge-tts`、`fastapi`、`uvicorn`、`openai`、`faster-whisper`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 api、webui）；镜像含 CUDA 运行时；README 佐证：秘塔科技提供高性价比的 MiniMax H3 视频生成服务：<strong>768P 仅 0.09 元/秒，2K 仅 0.15 元/秒</strong>。支持原生 2K、音画同步，API 兼容 <strong>OpenAI 协议</strong>，同时支持 <strong>ComfyUI</strong>，无需自行部署 GPU。<br> ｜ <strong>一个 API Key，覆盖文案、图片与视频创作</strong>，支持 GPT、Claude、Gemini、DeepSeek、通义千问、可灵等主流模型，无需分组。<br>；PyPI 官方包 moneyprinterturbo 1.4.5（pip/uv 安装）；需配置 API Key/环境变量；README 佐证：秘塔科技提供高性价比的 MiniMax H3 视频生成服务：<strong>768P 仅 0.09 元/秒，2K 仅 0.15 元/秒</strong>。支持原生 2K、音画同步，API 兼容 <strong>OpenAI 协议</strong>，同时支持 <strong>ComfyUI</strong>，无需自行部署 GPU。<br> ｜ <strong>一个 API Key，覆盖文案、图片与视频创作</strong>，支持 GPT、Claude、Gemini、DeepSeek、通义千问、可灵等主流模型，无需分组。<br>（✅README + ✅实测（Dockerfile） + ✅实测（PyPI） + ✅实测（仓库 compose 文件） + 📘文档）

### 2. HyperFrames

- **仓库**：https://github.com/heygen-com/hyperframes ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 99.9k
- **最近更新**：2026-12-13（6 天前，活跃）
- **状态**：活跃
- **能力点**：E11 F12 ｜ **归属**：E · 内容生成能力
- **项目详情**：Open-source AI video editor: edit your own footage, or create and remake any video with Claude Code, Codex or the free Studio app. Write HTML, render MP4. By HeyGen.
- **核心能力特点**：能力拆解：E11 自动成片管线：HeyGen 开源的代码化视频框架：把 HTML/CSS/JS、媒体与可寻址动画确定性渲染成 MP4，可用 CLI、编码 Agent 技能（npx skills add）或 Studio 应用驱动，支持逐帧修改、素材剪辑、字幕与视频翻拍 / F12 技能包/插件生态｜吸收路径：🅰
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：macOS、Linux、Windows（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 node:22.23.5-bookworm-slim）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：brew install git-lfs；README 佐证：brew install git-lfs（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 3. OpenMontage

- **仓库**：https://github.com/OpenMontageInc/OpenMontage ｜ **许可**：AGPL-3.0 ｜ **星标**：⭐ 87.2k
- **最近更新**：2026-12-11（8 天前，活跃）
- **状态**：活跃
- **能力点**：E11 F12 ｜ **归属**：E · 内容生成能力
- **项目详情**：World's first open-source, agentic video production system. 12 production pipelines, 100+ tools, 700+ agent skill and production-knowledge files. Turn your AI coding assistant into a full video production studio.
- **核心能力特点**：能力拆解：E11 自动成片管线：Agent 化视频制作系统：用 12 条制作管线、100 多个工具与 700 多个技能文件，把编码助手变成视频工作室，一句描述后由 Agent 完成调研、脚本、素材生成、剪辑与合成，可检索免费库存视频剪成时间线并用 Remotion 渲染 / F12 技能包/插件生态｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 4. Recordly

- **仓库**：https://github.com/webadderallorg/Recordly ｜ **许可**：AGPL-3.0 ｜ **星标**：⭐ 38.4k
- **最近更新**：2026-12-13（6 天前，活跃）
- **状态**：活跃
- **能力点**：E11 E14 ｜ **归属**：E · 内容生成能力
- **项目详情**：Create polished demo videos without editing skills. Mac/Windows/Linux
- **核心能力特点**：能力拆解：E11 自动成片管线：录屏即出片工具：录制后自动加缩放、字幕、光标特效与背景，内置时间线编辑，面向演示与教程视频。 / E14 图像修复与增强｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.11（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：macOS、Linux、Windows、Electron 桌面（✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：You can also mark a spot while recording. Point at it and press **⌘ + Option + Z** on macOS or **Ctrl + Alt + Z** on Windows and Linux.；README 佐证：You can also mark a spot while recording. Point at it and press **⌘ + Option + Z** on macOS or **Ctrl + Alt + Z** on Windows and Linux.（✅README）

### 5. hypit

- **仓库**：https://github.com/hypit-ai/hypit ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 33.2k
- **最近更新**：2026-12-13（6 天前，活跃）
- **状态**：活跃
- **能力点**：E11 F12 ｜ **归属**：E · 内容生成能力
- **项目详情**：Clone any viral video with AI agents. Not just a script, the whole workflow: swap the face, the words, the B-roll, ship 100 variants in one command, and get your 100M views.
- **核心能力特点**：能力拆解：E11 自动成片管线：面向编码 Agent 的视频创作系统：SVML DSL 以词而非秒锚定镜头，Agent 把参考视频克隆成完整工作流（口播、字幕、B-roll、特效）并编译成片、批量产变体；经 npx 技能包接入 Claude Code、Codex。 / F12 技能包/插件生态｜吸收路径：🅰
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：Partnership Community: LINUX DO（https://linux.do/）；README 佐证：Partnership Community: LINUX DO（https://linux.do/）（✅README）

### 6. Pixelle-Video

- **仓库**：https://github.com/ATH-MaaS/Pixelle-Video ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 30.9k
- **最近更新**：2026-06-14（188 天前，停更风险）
- **状态**：停更188天
- **能力点**：E11 ｜ **归属**：E · 内容生成能力
- **项目详情**：🚀 AI 全自动短视频引擎 | AI Fully Automated Short Video Engine
- **核心能力特点**：能力拆解：E11 自动成片管线：全自动短视频引擎：给定主题即自动写文案、生成配图与视频、合成解说与背景乐并一键成片，可接多家模型接口。｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Windows、macOS（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`pyyaml`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 api、init、pixelle-network、web）；README 佐证：✅ **2026-01-06**: 新增 RunningHub 48G 显存机器调用支持 ｜ ✅ **2025-12-17**: 支持 ComfyUI API Key 配置，支持 Nano Banana 模型调用，API 接口支持模板自定义参数；需配置 API Key/环境变量；README 佐证：✅ **2026-01-06**: 新增 RunningHub 48G 显存机器调用支持 ｜ ✅ **2025-12-17**: 支持 ComfyUI API Key 配置，支持 Nano Banana 模型调用，API 接口支持模板自定义参数（✅README + ✅实测（仓库 compose 文件） + 📘文档）

### 7. Open-Sora

- **仓库**：https://github.com/hpcaitech/Open-Sora ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 30.0k（较 11-20 +4）
- **最近更新**：2026-04-09（254 天前，停更风险）
- **状态**：停更254天
- **能力点**：E2 ｜ **归属**：E · 内容生成能力
- **项目详情**：Open-Sora: Democratizing Efficient Video Production for All
- **核心能力特点**：能力拆解：E2 训练管线｜吸收路径：🅳
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：>=3.6；依赖约束 python=3.10、xformers==0.0.27.post2（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、CUDA/ROCm（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`torch`、`torchvision`、`colossalai`、`mmengine`、`ftfy`、`accelerate`、`av`、`liger-kernel`、`pandas`、`pandarallel`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：streamlined and user-friendly platform that simplifies the complexities of video generation. ｜ **[2024.04.25]** 🤗 We released the Gradio demo for Open-Sora（https://huggingface.co/spaces/hpcai-tech/open-sora） on Hugging Face Spaces.；README 佐证：streamlined and user-friendly platform that simplifies the complexities of video generation. ｜ **[2024.04.25]** 🤗 We released the Gradio demo for Open-Sora（https://huggingface.co/spaces/hpcai-tech/open-sora） on Hugging Face Spaces.（✅README）

### 8. Toonflow-app

- **仓库**：https://github.com/HBAI-Ltd/Toonflow-app ｜ **许可**：MIT ｜ **星标**：⭐ 24.3k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：E11 F3 ｜ **归属**：E · 内容生成能力
- **项目详情**：短剧、漫剧制作工具 Toonflow：开源 AI 视频创作平台，集成剧本创作、智能分镜、角色与场景资产管理、图像生成和视频生成。融合无限画布、AI Agent 与可视化工作流，支持本地部署、自选模型、跨平台客户端、MCP 与插件扩展。Open-source AI short drama and motion comic creation tool with an infinite canvas, AI agents, storyboarding, image and video generation. Self-hosted and extensible, with a canvas-based approach similar t…
- **核心能力特点**：能力拆解：E11 自动成片管线：开源 AI 短剧、漫剧创作平台：无限画布串联剧本、角色与场景资产，3D 白模预演搭景排机位后按镜头生成视频，AI 助手直接读写画布并支持 MCP，插件市场扩展节点与技能 / F3 低代码 Agent 平台｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux、Windows、macOS、Android、容器化（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`org.mozilla.geckoview:geckoview-arm64-v8a:157.0.20261005135250`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 toonflow）；README 佐证：<sub>秘塔科技提供高性价比的 MiniMax H3 视频生成服务：768P 仅 0.09 元/秒，2K 仅 0.15 元/秒。支持原生 2K、音画同步，API 兼容 OpenAI 协议，同时支持 ComfyUI、无限画布，无需自行部署 GPU。</sub> ｜ <sub>🎁 通过 <a href="https://www.compshare.cn/video-studio?ytag=GPU_YY_YX_git_toonflow">专属链接注册</a>，可得免费 5 元平台体验金！</sub>；README 佐证：<sub>秘塔科技提供高性价比的 MiniMax H3 视频生成服务：768P 仅 0.09 元/秒，2K 仅 0.15 元/秒。支持原生 2K、音画同步，API 兼容 OpenAI 协议，同时支持 ComfyUI、无限画布，无需自行部署 GPU。</sub> ｜ <sub>🎁 通过 <a href="https://www.compshare.cn/video-studio?ytag=GPU_YY_YX_git_toonflow">专属链接注册</a>，可得免费 5 元平台体验金！</sub>（✅README + ✅实测（仓库 compose 文件））

### 9. autoclip

- **仓库**：https://github.com/zhouxiaoka/autoclip ｜ **许可**：MIT ｜ **星标**：⭐ 24.0k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：E11 ｜ **归属**：E · 内容生成能力
- **项目详情**：AutoClip｜The open-source OpusClip alternative — local-first AI clipping & MCP server, zero subscriptions. 一个链接，一键出片。开源 AI 视频剪辑桌面工具，将播客、访谈、课程等长视频自动剪成短视频，生成字幕、封面和发布文案，适配抖音、小红书、TikTok、Reels 与 YouTube Shorts。
- **核心能力特点**：能力拆解：E11 自动成片管线：开源 OpusClip 替代的本地优先 AI 剪辑工具：长视频/直播回放自动切短视频，亮点检测、说话人跟踪、智能重构图、字幕封面与发布文案，36 套爆款模板含 3D 深度排版，剪辑渲染全在本地，OBS 无损截取，内置 MCP 服务端。｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.11–3.13.13（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：macOS、Linux、Windows、桌面端、服务端、MCP 服务端、命令行工具、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 node:18-slim、python:3.11-slim）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：**One-Click Repurpose** | Unified playable clip cards — switch target platforms in one click without losing previous exports. | ｜ **AI agents / CLI / MCP** | uvx autoclip-mcp or npx skills add zhouxiaoka/autoclip | Python 3.10+ (3.11 recommended) &amp; FFmpeg |；需配置 API Key/环境变量；README 佐证：**One-Click Repurpose** | Unified playable clip cards — switch target platforms in one click without losing previous exports. | ｜ **AI agents / CLI / MCP** | uvx autoclip-mcp or npx skills add zhouxiaoka/autoclip | Python 3.10+ (3.11 recommended) &amp; FFmpeg |（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile） + 📘文档）

### 10. openmotion

- **仓库**：https://github.com/nexu-io/openmotion ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 19.7k
- **最近更新**：2026-12-13（6 天前，活跃）
- **状态**：活跃
- **能力点**：E11 F12 ｜ **归属**：E · 内容生成能力
- **项目详情**：The open-source Claude Motion & CapCut alternative. Turn a reference video into editable motion graphics with your brand kit. Export MP4s for YouTube, YouTube Shorts, Instagram Reels, and TikTok. A full-stack agentic video studio with 300+ Motion.md guides and support for 22 agents, including Claude Code, Codex, DSH, a…
- **核心能力特点**：能力拆解：E11 自动成片管线：开源 agentic 视频工作室：解析参考视频逐镜头复刻并套用品牌素材与文案，Motion.md 格式记录镜头时序与转场，以技能包加 MCP 接入 22 种编码 Agent，桌面端渲染 MP4 成片 / F12 技能包/插件生态｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：macOS、Linux、Windows（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker Compose 编排（含 api、catalog-sync、db-migrate、pg_data、postgres）；README 佐证：Download the Desktop App (macOS & Windows) ｜ Platform | Installer | Notes |；需配置 API Key/环境变量；README 佐证：Download the Desktop App (macOS & Windows) ｜ Platform | Installer | Notes |（✅README + ✅实测（仓库 compose 文件） + 📘文档）

### 11. Wan2.2

- **仓库**：https://github.com/Wan-Video/Wan2.2 ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 18.9k（较 11-20 +142）
- **最近更新**：2026-09-21（89 天前）
- **状态**：活跃
- **能力点**：E2 ｜ **归属**：E · 内容生成能力
- **项目详情**：Wan: Open and Advanced Large-Scale Video Generative Models
- **核心能力特点**：能力拆解：E2 TI2V-5B｜吸收路径：🅱🇨🇳
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.10,<4.0（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：`authors`、`license`、`torch`、`torchvision`、`opencv-python`、`diffusers`、`transformers`、`tokenizers`、`accelerate`、`tqdm`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：Jul 28, 2025: 👋 We have open a HF space（https://huggingface.co/spaces/Wan-AI/Wan-2.2-5B） using the TI2V-5B model. Enjoy! ｜ Jul 28, 2025: 👋 We've released the inference code and model weights of **Wan2.2**.；README 佐证：Jul 28, 2025: 👋 We have open a HF space（https://huggingface.co/spaces/Wan-AI/Wan-2.2-5B） using the TI2V-5B model. Enjoy! ｜ Jul 28, 2025: 👋 We've released the inference code and model weights of **Wan2.2**.（✅README）

### 12. FramePack

- **仓库**：https://github.com/lllyasviel/FramePack ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 17.4k（较 11-20 +33）
- **最近更新**：2025-10-16（429 天前，停更风险）
- **状态**：停更429天 ｜ ⚠️ 权重可用
- **能力点**：E2 ｜ **归属**：E · 内容生成能力
- **项目详情**：Lets make video diffusion practical!
- **核心能力特点**：能力拆解：E2 反漂移｜吸收路径：🅳
- **历史体检结论**：权重可用，停止迭代
- **开发环境**：pip / uv / conda（PyPI 包 `framepack`） ｜ **版本要求**：依赖约束 sageattention==1.0.6（✅README（依赖版本约束））
- **运行环境 · 系统平台**：Windows、Linux、CUDA/ROCm（📘文档）
- **运行环境 · 依赖项**：`accelerate`、`diffusers`、`transformers`、`gradio`、`sentencepiece`、`pillow`、`av`、`numpy`、`scipy`、`requests`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：FramePack can process a very large number of frames with 13B models even on laptop GPUs. ｜ Note that this repo is a functional desktop software with minimal standalone high-quality sampling system and memory management.；PyPI 官方包 framepack 0.0.9（pip/uv 安装）；README 佐证：FramePack can process a very large number of frames with 13B models even on laptop GPUs. ｜ Note that this repo is a functional desktop software with minimal standalone high-quality sampling system and memory management.（✅README + ✅实测（PyPI））

### 13. waoowaoo

- **仓库**：https://github.com/waooAI/waoowaoo ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 15.1k
- **最近更新**：2026-09-21（89 天前）
- **状态**：活跃
- **能力点**：E11 ｜ **归属**：E · 内容生成能力
- **项目详情**：首家工业级全流程 AI 影视生产平台。Industry-first professional AI Agent platform for controllable film & video production. From shorts to live-action with Hollywood-standard workflows.
- **核心能力特点**：能力拆解：E11 自动成片管线：自托管 AI 影视创作工作台：右侧助手协同完善创意、画布上管理参考素材与生成结果，按模型适配画幅、时长与首尾帧模式，预构建 Docker 镜像部署，模型调用走用户自有的 OpenRouter Key｜吸收路径：🅱
- **开发环境**：Node.js + npm/pnpm（npm 包 waoowaoo） ｜ **版本要求**：Node.js >=22（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：Linux、Windows、浏览器/Web（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`@ai-sdk/google@^3.0.22`、`@ai-sdk/openai@^3.0.26`、`@ai-sdk/openai-compatible@^2.0.62`、`@ai-sdk/react@^3.0.118`、`@assistant-ui/react@^0.12.24`、`@assistant-ui/react-ai-sdk@^1.3.18`、`@aws-sdk/client-s3@^3.883.0`、`@aws-sdk/s3-request-presigner@^3.883.0`、`@dnd-kit/core@^6.3.1`、`@dnd-kit/sortable@^10.0.0`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 app、app-dev、app-schema、app-schema-dev、build）；README 佐证：Generate with model-aware aspect ratios, durations, resolutions, and reference roles. ｜ before helping me trust it on the browser's host OS (Windows trust is separate from WSL).；需配置 API Key/环境变量；README 佐证：Generate with model-aware aspect ratios, durations, resolutions, and reference roles. ｜ before helping me trust it on the browser's host OS (Windows trust is separate from WSL).（✅README + ✅实测（仓库 compose 文件） + 📘文档）

### 14. palmier-pro

- **仓库**：https://github.com/palmier-io/palmier-pro ｜ **许可**：GPL-3.0 ｜ **星标**：⭐ 14.9k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：B1 E11 ｜ **归属**：E · 内容生成能力
- **项目详情**：macOS video editor built for AI
- **核心能力特点**：能力拆解：E11 自动成片管线：面向 AI 的 macOS 原生视频剪辑器：时间线内直接调用 Seedance、Kling 等生成模型出素材，应用暴露本地 MCP 服务端，Claude、Codex、Cursor 可直接在时间线上创建与剪辑 / B1 MCP 服务端开发｜吸收路径：🅱
- **开发环境**：SwiftPM / Xcode ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：macOS（✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：<sub><i>Requires macOS 26 (Tahoe) on Apple Silicon</i></sub> ｜ Palmier Pro is a macOS video editor with built-in AI generation and MCP support, allowing agents to create and edit directly on the timeline.；README 佐证：<sub><i>Requires macOS 26 (Tahoe) on Apple Silicon</i></sub> ｜ Palmier Pro is a macOS video editor with built-in AI generation and MCP support, allowing agents to create and edit directly on the timeline.（✅README）

### 15. MoneyPrinter

- **仓库**：https://github.com/FujiwaraChoki/MoneyPrinter ｜ **许可**：MIT ｜ **星标**：⭐ 14.3k
- **最近更新**：2026-03-26（268 天前，停更风险）
- **状态**：停更268天
- **能力点**：E11 ｜ **归属**：E · 内容生成能力
- **项目详情**：Automate Creation of YouTube Shorts using MoviePy.
- **核心能力特点**：能力拆解：E11 自动成片管线：输入主题自动产出 YouTube Shorts：文案、素材、配音与成片一条龙，脚本与元数据全部走本地 Ollama 模型，API 加 worker 加 Postgres 队列保证重启安全的批量生成｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 16. ViMax

- **仓库**：https://github.com/HKUDS/ViMax ｜ **许可**：MIT ｜ **星标**：⭐ 13.4k
- **最近更新**：2026-12-11（8 天前，活跃）
- **状态**：活跃
- **能力点**：A10 E11 ｜ **归属**：E · 内容生成能力
- **项目详情**："ViMax: Agentic Video Generation (Director, Screenwriter, Producer, and Video Generator All-in-One)"
- **核心能力特点**：能力拆解：E11 自动成片管线：Agentic 视频生成管线：从想法、剧本或小说出发先规划故事与分镜，跨镜头携带角色参考与关键帧保持人物场景一致，独立镜头并行渲染后组装，支持 MCP 与提示技能扩展 / A10 多代理编排｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 hatchling ｜ **版本要求**：>=3.12（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、Windows（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`aiohttp`、`certifi`、`chardet`、`faiss-cpu`、`google-genai`、`langchain`、`langchain-community`、`langchain-openai`、`imageio-ffmpeg`、`openai`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：Install ViMax from PyPI with uv（https://docs.astral.sh/uv/getting-started/installation/） and Python 3.12 or newer (Linux or Windows): ｜ See the configuration template（configs/agent.example.yaml） for all fields. To keep keys outside the file, set VIMAX_LLM_API_KEY, VIMAX_IMAGE_API_KEY, and VIMAX_VIDEO_API_KEY.；README 佐证：Install ViMax from PyPI with uv（https://docs.astral.sh/uv/getting-started/installation/） and Python 3.12 or newer (Linux or Windows): ｜ See the configuration template（configs/agent.example.yaml） for all fields. To keep keys outside the file, set VIMAX_LLM_API_KEY, VIMAX_IMAGE_API_KEY, and VIMAX_VIDEO_API_KEY.（✅README）

### 17. CogVideo

- **仓库**：https://github.com/zai-org/CogVideo ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 13.3k
- **最近更新**：2025-11-04（410 天前，停更风险）
- **状态**：停更410天
- **能力点**：E2 ｜ **归属**：E · 内容生成能力
- **项目详情**：text and image to video generation: CogVideoX (2024) and CogVideo (ICLR 2023)
- **核心能力特点**：能力拆解：E2 低显存视频生成：CogVideoX 开源视频生成模型家族：文生视频、图生视频与视频续写，2B 档可跑老显卡、5B 支持 10 秒高分辨率生成，配套 diffusers 推理、量化与微调文档（⚠️ 2025-11 后停更）｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：>=3.8（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：CUDA/ROCm（📘文档）
- **运行环境 · 依赖项**：`datasets`、`decord`、`deepspeed`、`diffusers`、`opencv-python`、`peft`、`pydantic`、`sentencepiece`、`torch`、`torchvision`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：🔥 **News**: 2025/01/08: We have updated the code for Lora fine-tuning based on the diffusers version model, which uses less GPU memory. For more details, please see here（finetune/README.md）. ｜ The SAT code has already been updated, while the diffusers version is still under adaptation. Download the SAT version code here（https://huggingface.co/THUDM/CogVideoX1.5-5B-SAT）.；README 佐证：🔥 **News**: 2025/01/08: We have updated the code for Lora fine-tuning based on the diffusers version model, which uses less GPU memory. For more details, please see here（finetune/README.md）. ｜ The SAT code has already been updated, while the diffusers version is still under adaptation. Download the SAT version code here（https://huggingface.co/THUDM/CogVideoX1.5-5B-SAT）.（✅README）

### 18. HunyuanVideo

- **仓库**：https://github.com/Tencent-Hunyuan/HunyuanVideo ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 12.8k（较 11-20 +36）
- **最近更新**：2026-10-08（72 天前）
- **状态**：活跃
- **能力点**：E2 ｜ **归属**：E · 内容生成能力
- **项目详情**：HunyuanVideo: A Systematic Framework For Large Video Generation Model
- **核心能力特点**：能力拆解：E2｜吸收路径：🅱🇨🇳
- **开发环境**：推理框架侧（vLLM / SGLang / transformers）+ 权重文件（不在本仓库） ｜ **版本要求**：未检出（权重与模型发布类：仓库主体是权重/模型发布；运行前提在推理框架与权重版本（vLLM/transformers + 权重文件），不在仓库内声明版本下限；实证信号：依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：权重与模型发布类）
- **运行环境 · 系统平台**：Linux、CUDA/ROCm（📘文档）
- **运行环境 · 依赖项**：`torch`、`opencv-python`、`diffusers`、`transformers`、`tokenizers`、`accelerate`、`pandas`、`numpy`、`einops`、`tqdm`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：Dec 17, 2024: 🤗 HunyuanVideo has been integrated into Diffusers（https://huggingface.co/docs/diffusers/main/api/pipelines/hunyuan_video）. ｜ Dec 3, 2024: 👋 We release the inference code and model weights of HunyuanVideo. Download（https://github.com/Tencent-Hunyuan/HunyuanVideo/blob/main/ckpts/README.md）.；README 佐证：Dec 17, 2024: 🤗 HunyuanVideo has been integrated into Diffusers（https://huggingface.co/docs/diffusers/main/api/pipelines/hunyuan_video）. ｜ Dec 3, 2024: 👋 We release the inference code and model weights of HunyuanVideo. Download（https://github.com/Tencent-Hunyuan/HunyuanVideo/blob/main/ckpts/README.md）.（✅README）

### 19. Open-Sora-Plan

- **仓库**：https://github.com/PKU-YuanGroup/Open-Sora-Plan ｜ **许可**：MIT ｜ **星标**：⭐ 12.2k
- **最近更新**：2026-11-18（31 天前）
- **状态**：活跃
- **能力点**：E2 ｜ **归属**：E · 内容生成能力
- **项目详情**：This project aim to reproduce Sora (Open AI T2V model), we wish the open source community contribute to this project.
- **核心能力特点**：能力拆解：E2 低显存视频生成：开源视频生成复现工程：从变分自编码器到稀疏注意力与数据筛选全链路开源，含分钟级长视频生成方案。｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.8（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`classifiers`、`transformers`、`tokenizers`、`albumentations`、`av`、`decord`、`einops`、`fastapi`、`gdown`、`h5py`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：@article{helios, ｜ title={Helios: Real Real-Time Long Video Generation Model},；README 佐证：@article{helios, ｜ title={Helios: Real Real-Time Long Video Generation Model},（✅README）

### 20. NarratoAI

- **仓库**：https://github.com/linyqh/NarratoAI ｜ **许可**：MIT ｜ **星标**：⭐ 12.1k
- **最近更新**：2026-10-24（56 天前）
- **状态**：活跃
- **能力点**：E11 ｜ **归属**：E · 内容生成能力
- **项目详情**：利用 AI 大模型，一键解说并剪辑视频
- **核心能力特点**：能力拆解：E11 自动成片管线：影视解说一键成片：LLM 写解说文案、逐帧理解视频挑高光、自动剪辑配音与字幕生成，支持 IndexTTS 语音克隆、AI 配乐与导出剪映草稿，提供整合包与 Docker 部署｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 21. LTX-Video

- **仓库**：https://github.com/Lightricks/LTX-Video ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 11.5k（较 11-20 +62）
- **最近更新**：2026-11-02（47 天前）
- **状态**：活跃
- **能力点**：E2 ｜ **归属**：E · 内容生成能力
- **项目详情**：Official repository for LTX-Video
- **核心能力特点**：能力拆解：E2 速度型｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.10（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`authors`、`classifiers`、`torch`、`diffusers`、`transformers`、`sentencepiece`、`huggingface-hub~`、`einops`、`timm`、`diffusers`、`sentencepiece`、`torch`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：**Low Cost & Efficiency**: Up to 50% lower compute cost than competing models, powered by a multi-GPU inference stack. ｜ Release a new detailer model LTX-Video-ICLoRA-detailer-13B-0.9.8（https://huggingface.co/Lightricks/LTX-Video-ICLoRA-detailer-13b-0.9.8）；PyPI 官方包 ltx-video 0.1.2（pip/uv 安装）；README 佐证：**Low Cost & Efficiency**: Up to 50% lower compute cost than competing models, powered by a multi-GPU inference stack. ｜ Release a new detailer model LTX-Video-ICLoRA-detailer-13B-0.9.8（https://huggingface.co/Lightricks/LTX-Video-ICLoRA-detailer-13b-0.9.8）（✅README + ✅实测（PyPI））

### 22. LTX-2

- **仓库**：https://github.com/Lightricks/LTX-2 ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 10.6k
- **最近更新**：2026-11-24（25 天前，活跃）
- **状态**：活跃
- **能力点**：E2 ｜ **归属**：E · 内容生成能力
- **项目详情**：Official Python inference and LoRA trainer package for the LTX-2 audio–video generative model.
- **核心能力特点**：能力拆解：E2 低显存视频生成：音视频同步的 DiT 视频生成基模：单一模型同时产出画面与音频，官方推理与 LoRA 训练包，提供蒸馏快速管线与生产级 DFR 精修路径，支持 fp8 量化与 CPU、磁盘卸载降显存｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：CUDA/ROCm 加速环境（📘文档）
- **运行环境 · 部署要求**：README 佐证：Download the models（https://huggingface.co/Lightricks/LTX-2.5） or use the Hugging Face CLI（https://huggingface.co/docs/huggingface_hub/guides/cli） ｜ In cases of GPU memory constraints, consider --quantization fp8-cast --offload {cpu, disk}. See additional flags（packages/ltx-pipelines/docs/installation.md#common-cli-flags）.；README 佐证：Download the models（https://huggingface.co/Lightricks/LTX-2.5） or use the Hugging Face CLI（https://huggingface.co/docs/huggingface_hub/guides/cli） ｜ In cases of GPU memory constraints, consider --quantization fp8-cast --offload {cpu, disk}. See additional flags（packages/ltx-pipelines/docs/installation.md#common-cli-flags）.（✅README）

### 23. ShortGPT

- **仓库**：https://github.com/RayVentura/ShortGPT ｜ **许可**：MIT ｜ **星标**：⭐ 8.2k（较 11-20 +28）
- **最近更新**：2025-02-10（677 天前，停更风险）
- **状态**：停更677天
- **能力点**：E11 ｜ **归属**：E · 内容生成能力
- **项目详情**：🚀🎬 ShortGPT - Experimental AI framework for youtube shorts / tiktok channel automation
- **核心能力特点**：能力拆解：E11 ⚠️ 成片框架｜吸收路径：—
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Linux、Windows、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（仓库 pyproject.toml 平台分类器） + 📘文档）
- **运行环境 · 依赖项**：`python-dotenv`、`openai==1.37.2`、`tiktoken`、`tinydb`、`tinymongo`、`proglog`、`yt-dlp`、`torch`、`whisper-timestamped`、`torchaudio`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 python:3.10-slim-bullseye）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：🧠 **Memory and persistency**: Ensures long-term persistency of automated editing variables with TinyDB. ｜ 1. For running the Dockerfile, do this:；README 佐证：🧠 **Memory and persistency**: Ensures long-term persistency of automated editing variables with TinyDB. ｜ 1. For running the Dockerfile, do this:（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 24. SkyReels-V2

- **仓库**：https://github.com/SkyworkAI/SkyReels-V2 ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 7.8k（较 11-20 +18）
- **最近更新**：2026-01-29（324 天前，停更风险）
- **状态**：停更324天 ｜ ⚠️ 权重可用
- **能力点**：E2 ｜ **归属**：E · 内容生成能力
- **项目详情**：SkyReels-V2: Infinite-length Film Generative model
- **核心能力特点**：能力拆解：E2 无限时长｜吸收路径：🅳
- **历史体检结论**：视频生成权重可用
- **开发环境**：推理框架侧（vLLM / SGLang / transformers）+ 权重文件（不在本仓库） ｜ **版本要求**：未检出（权重与模型发布类：仓库主体是权重/模型发布；运行前提在推理框架与权重版本（vLLM/transformers + 权重文件），不在仓库内声明版本下限；实证信号：依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：权重与模型发布类）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：`torch`、`torchvision`、`opencv-python`、`diffusers`、`transformers`、`tokenizers`、`accelerate`、`tqdm`、`imageio`、`easydict`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：Jan 29, 2026: 🎉 We release the inference code and model weights of SkyReels-V3（https://github.com/SkyworkAI/SkyReels-V3）. ｜ Install dependencies. Test environment uses Python 3.10.12.；README 佐证：Jan 29, 2026: 🎉 We release the inference code and model weights of SkyReels-V3（https://github.com/SkyworkAI/SkyReels-V3）. ｜ Install dependencies. Test environment uses Python 3.10.12.（✅README）

### 25. podcastfy

- **仓库**：https://github.com/souzatharsis/podcastfy ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 6.9k（较 11-20 +26）
- **最近更新**：2026-05-04（229 天前，停更风险）
- **状态**：停更229天
- **能力点**：E11 ｜ **归属**：E · 内容生成能力
- **项目详情**：An Open Source Python alternative to NotebookLM's podcast feature: Transforming Multimodal Content into Captivating Multilingual Audio Conversations with GenAI
- **核心能力特点**：能力拆解：E11 开源 NotebookLM（文档→播客）｜吸收路径：🅰
- **开发环境**：pip / uv / conda（PyPI 包 `podcastfy`） ｜ **版本要求**：<4.0,>=3.11（✅实测（PyPI requires_python））
- **运行环境 · 系统平台**：Linux、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`aiohappyeyeballs`、`aiosignal`、`alabaster`、`annotated-types`、`anyio`、`attrs`、`babel`、`beautifulsoup4`、`bleach`、`cachetools`、`PyMuPDF`、`beautifulsoup4`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 podcastfy、podcastfy-dev、test）；README 佐证：Python 3.11 or higher ｜ $ pip install ffmpeg (for audio processing)；PyPI 官方包 podcastfy 0.4.3（pip/uv 安装）；需配置 API Key/环境变量；README 佐证：Python 3.11 or higher ｜ $ pip install ffmpeg (for audio processing)（✅README + ✅实测（PyPI） + ✅实测（仓库 compose 文件） + 📘文档）

### 26. ComfyUI-WanVideoWrapper

- **仓库**：https://github.com/kijai/ComfyUI-WanVideoWrapper ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 6.9k
- **最近更新**：2026-11-13（36 天前）
- **状态**：活跃
- **能力点**：E1 E2 ｜ **归属**：E · 内容生成能力
- **项目详情**：E2 低显存视频生成：ComfyUI 的 WanVideo 系列封装节点：块交换分层卸载、LoRA 权重纳入异步预取统一换出换入、支持 fp8 与 GGUF 量化模型，是低显存运行视频扩散模型的工程参考实现 / E1 可控图像生成管线
- **核心能力特点**：能力拆解：E2 低显存视频生成：ComfyUI 的 WanVideo 系列封装节点：块交换分层卸载、LoRA 权重纳入异步预取统一换出换入、支持 fp8 与 GGUF 量化模型，是低显存运行视频扩散模型的工程参考实现 / E1 可控图像生成管线｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 27. FunClip

- **仓库**：https://github.com/modelscope/FunClip ｜ **许可**：MIT ｜ **星标**：⭐ 6.6k（较 11-20 +57）
- **最近更新**：2026-11-01（48 天前）
- **状态**：活跃
- **能力点**：E11 ｜ **归属**：E · 内容生成能力
- **项目详情**：FunASR-powered video transcription, subtitle generation, and LLM-assisted clipping tool with a local Gradio UI.
- **核心能力特点**：能力拆解：E11 语义剪辑｜吸收路径：🅱🇨🇳
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、命令行工具（✅实测（CI 矩阵） + ✅实测（GitHub topics））
- **运行环境 · 依赖项**：`librosa`、`soundfile`、`scikit-learn`、`funasr`、`transformers`、`huggingface_hub`、`moviepy`、`pillow`、`numpy`、`gradio`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：python -m pip install -r requirements.txt ｜ You can establish your own FunClip service which is same as Modelscope Space（https://modelscope.cn/studios/iic/funasr_app_clipvideo/summary） as follow:；README 佐证：python -m pip install -r requirements.txt ｜ You can establish your own FunClip service which is same as Modelscope Space（https://modelscope.cn/studios/iic/funasr_app_clipvideo/summary） as follow:（✅README）

### 28. auto-editor

- **仓库**：https://github.com/wyattblue/auto-editor ｜ **许可**：Unlicense ｜ **星标**：⭐ 6.1k（较 11-20 +160）
- **最近更新**：2026-11-25（24 天前，活跃）
- **状态**：活跃
- **能力点**：E11 ｜ **归属**：E · 内容生成能力
- **项目详情**：Effort free video editing!
- **核心能力特点**：能力拆解：E11 静音自动剪辑｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.14（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：macOS、Linux、Windows（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`express`（✅实测（仓库 package.json dependencies））
- **运行环境 · 部署要求**：PyPI 官方包 auto-editor 29.3.1（pip/uv 安装）（✅实测（PyPI））

### 29. VideoCrafter

- **仓库**：https://github.com/AILab-CVC/VideoCrafter ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 5.1k
- **最近更新**：2026-01-09（344 天前，停更风险）
- **状态**：停更344天
- **能力点**：E2 ｜ **归属**：E · 内容生成能力
- **项目详情**：VideoCrafter2: Overcoming Data Limitations for High-Quality Video Diffusion Models
- **核心能力特点**：能力拆解：E2 低显存视频生成：VideoCrafter2 开源视频扩散模型：在有限数据下提升文生视频与图生视频质量，含推理脚本与本地 Gradio 演示，其受限数据训练思路可借鉴｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python ≥3.9（参考下限）；依赖约束 python=3.8.5（✅README（依赖版本约束））
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：VideoCrafter2|320x512|Hugging Face（https://huggingface.co/VideoCrafter/VideoCrafter2/blob/main/model.ckpt） ｜ VideoCrafter1|576x1024|Hugging Face（https://huggingface.co/VideoCrafter/Text2Video-1024/blob/main/model.ckpt）；README 佐证：VideoCrafter2|320x512|Hugging Face（https://huggingface.co/VideoCrafter/VideoCrafter2/blob/main/model.ckpt） ｜ VideoCrafter1|576x1024|Hugging Face（https://huggingface.co/VideoCrafter/Text2Video-1024/blob/main/model.ckpt）（✅README）

### 30. FastVideo

- **仓库**：https://github.com/hao-ai-lab/FastVideo ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 4.9k
- **最近更新**：2026-12-09（10 天前，活跃）
- **状态**：活跃
- **能力点**：E2 J3 ｜ **归属**：E · 内容生成能力
- **项目详情**：A unified inference and post-training framework for accelerated video generation.
- **核心能力特点**：能力拆解：E2 低显存视频生成：视频生成加速的统一后训练与推理框架：开源视频 DiT 全量与 LoRA 微调、分布匹配蒸馏加稀疏注意力蒸馏带来超 50 倍去噪加速，FSDP2 与序列并行扩展训练，支持 Apple Silicon / J3 深度学习基础框架 / 算子｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.10–3.12；依赖约束 num_gpus=1（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：macOS、Linux、CUDA/ROCm、Windows（✅实测（CI 工作流） + ✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：CUDA/ROCm 加速环境（📘文档）
- **运行环境 · 部署要求**：README 佐证：2026/11/10: Day-0 support for PAN 2（https://huggingface.co/IFM/PAN2）, a world model from IFM. See the cookbook（https://haoailab.com/FastVideo/cookbook/pan/pan2/）. ｜ Support Linux, Windows, MacOS；README 佐证：2026/11/10: Day-0 support for PAN 2（https://huggingface.co/IFM/PAN2）, a world model from IFM. See the cookbook（https://haoailab.com/FastVideo/cookbook/pan/pan2/）. ｜ Support Linux, Windows, MacOS（✅README）

### 31. stable-diffusion-videos

- **仓库**：https://github.com/nateraw/stable-diffusion-videos ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 4.7k
- **最近更新**：2025-12-16（368 天前，停更风险）
- **状态**：停更368天
- **能力点**：E2 ｜ **归属**：E · 内容生成能力
- **项目详情**：Create 🔥 videos with Stable Diffusion by exploring the latent space and morphing between text prompts
- **核心能力特点**：能力拆解：E2 低显存视频生成：在 Stable Diffusion 潜空间中于多个文本提示之间插值形变生成过渡视频，pip 安装即用并带界面，是提示间潜空间漫游出片的早期经典实现（⚠️ 2025-12 后停更）｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`license`、`authors`、`dynamic`、`transformers`、`diffusers`、`scipy`、`fire`、`gradio`、`librosa`、`av`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：pip install stable_diffusion_videos ｜ It's included when you pip install the latest version of stable-diffusion-videos!；README 佐证：pip install stable_diffusion_videos ｜ It's included when you pip install the latest version of stable-diffusion-videos!（✅README）

### 32. TiktokAutoUploader

- **仓库**：https://github.com/makiisthenes/TiktokAutoUploader ｜ **许可**：AGPL-3.0 ｜ **星标**：⭐ 1.2k
- **最近更新**：2026-11-05（44 天前）
- **状态**：活跃
- **能力点**：E11 ｜ **归属**：E · 内容生成能力
- **项目详情**：Automatically Edits Videos and Uploads to Tiktok with CLI, Requests not Selenium.
- **核心能力特点**：能力拆解：E11 自动成片管线：自动剪辑并发布到 TikTok 的 CLI 流水线｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包），构建后端 hatchling ｜ **版本要求**：>=3.10（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、Windows、浏览器/Web、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`dynamic`、`license-files`、`authors`、`keywords`、`classifiers`、`fastapi`、`uvicorn`、`sqlmodel`、`pydantic`、`python-multipart`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 api、novnc、scheduler、tiktok-base、webapp）；README 佐证：<p align="center"><code>uv tool install autotok</code> · <code>npm install autotok</code> · one login · one command per upload</p> ｜ No uv? pipx install "autotok[youtube]" or pip install "autotok[youtube]" work too.；需配置 API Key/环境变量；README 佐证：<p align="center"><code>uv tool install autotok</code> · <code>npm install autotok</code> · one login · one command per upload</p> ｜ No uv? pipx install "autotok[youtube]" or pip install "autotok[youtube]" work too.（✅README + ✅实测（仓库 compose 文件） + 📘文档）

### 33. ViralCutter

- **仓库**：https://github.com/RafaelGodoyEbert/ViralCutter ｜ **许可**：GPL-3.0 ｜ **星标**：⭐ 525
- **最近更新**：2026-09-10（100 天前）
- **状态**：活跃
- **能力点**：E11 ｜ **归属**：E · 内容生成能力
- **项目详情**：Free tool to create viral videos from YouTube, generating clips optimized for TikTok and Instagram with automatic transcription and 9:16 editing.
- **核心能力特点**：能力拆解：E11 自动成片管线：从 YouTube 素材自动生成短视频的成片工具｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Windows、CUDA/ROCm（📘文档）
- **运行环境 · 依赖项**：`numpy`、`g4f`、`yt-dlp`、`ffmpeg-python`、`whisperx`、`mediapipe`、`google-genai`、`google-generativeai`、`insightface`、`gradio`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：🗣️ **Transcrição Ultra-Precisa**: Baseado em **WhisperX** com aceleração via GPU para legendas perfeitas. ｜ Certifique-se de que *Windows 10/11 SDK* e *MSVC v143 - VS 2022 C++* estejam marcados à direita e instale. Reinicie o PC se necessário.；README 佐证：🗣️ **Transcrição Ultra-Precisa**: Baseado em **WhisperX** com aceleração via GPU para legendas perfeitas. ｜ Certifique-se de que *Windows 10/11 SDK* e *MSVC v143 - VS 2022 C++* estejam marcados à direita e instale. Reinicie o PC se necessário.（✅README）

### 34. AIEVv2

- **仓库**：https://github.com/notivn/AIEVv2 ｜ **许可**：MIT ｜ **星标**：⭐ 148
- **最近更新**：2026-11-18（31 天前）
- **状态**：活跃
- **能力点**：E11 ｜ **归属**：E · 内容生成能力
- **项目详情**：Automatic AI video editing: Claude directs HyperFrames (HTML + GSAP motion graphics) and Remotion (timeline assembly). Karaoke subtitles, kinetic typography, sound effects, a timeline editor, text-to-
- **核心能力特点**：能力拆解：E11 自动成片管线：由 Claude 指挥的自动 AI 视频编辑｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：Node.js ^22.23.4 || ^24.22.1 || >=26.12.1（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：Linux、CUDA/ROCm、Windows、macOS、浏览器/Web（✅实测（CI 工作流） + ✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`@anthropic-ai/claude-agent-sdk`、`@mozilla/readability`、`better-sqlite3`、`dotenv`、`express`、`gray-matter`、`linkedom`、`multer`、`nanoid`、CUDA/ROCm 加速环境（✅实测（仓库 package.json dependencies） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：📝 **Vietnamese karaoke subtitles** | faster-whisper word timestamps (GPU preferred), keyword highlighting, battle-tested fixes for missing diacritics. | ｜ ⚡ **Hardware acceleration** | Auto-detects the GPU (NVENC on NVIDIA, VideoToolbox on macOS), parallel rendering, --gl angle. See CPU or GPU, step by step（#cpu-or-gpu-step-by-step）. |；需配置 API Key/环境变量；README 佐证：📝 **Vietnamese karaoke subtitles** | faster-whisper word timestamps (GPU preferred), keyword highlighting, battle-tested fixes for missing diacritics. | ｜ ⚡ **Hardware acceleration** | Auto-detects the GPU (NVENC on NVIDIA, VideoToolbox on macOS), parallel rendering, --gl angle. See CPU or GPU, step by step（#cpu-or-gpu-step-by-step）. |（✅README + 📘文档）

### 35. MAGI-2 (Sand.ai 视频)

- **仓库**：https://github.com/SandAI-org ｜ **许可**：未检出 ｜ **星标**：⭐ —
- **最近更新**：未检出（仓库已退场或无提交记录，以官方仓库活动为准）
- **状态**：非 GitHub 仓库
- **能力点**：E2 ｜ **归属**：E · 内容生成能力
- **项目详情**：E2
- **核心能力特点**：能力拆解：E2｜吸收路径：待发布，观察
- **开发环境**：推理框架侧（vLLM / SGLang / transformers）+ 权重文件（不在本仓库） ｜ **版本要求**：未检出（权重与模型发布类：仓库主体是权重/模型发布；运行前提在推理框架与权重版本（vLLM/transformers + 权重文件），不在仓库内声明版本下限；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：权重与模型发布类）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

<a id="grp-voice"></a>
## 语音生成、克隆与歌声转换（54 项）

> 合成语音这一侧：TTS、零样本克隆、变声/歌声转换与歌曲生成。对应《能力索引》**能力编号 E3 流式低延迟 TTS、E4 零样本语音克隆、E5 变声/歌声转换、E8 歌曲生成**。**选型要点**：实时 TTS 看 F5-TTS / IndexTTS / CosyVoice；中文克隆看 GPT-SoVITS；变声按生态选 RVC 系；歌曲生成看 ACE-Step / YuE。

### 1. VoiceStudio

- **仓库**：https://github.com/debpalash/VoiceStudio ｜ **许可**：AGPL-3.0 ｜ **星标**：⭐ 126.5k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：E3 E4 E6 ｜ **归属**：E · 内容生成能力
- **项目详情**：VoiceStudio is the open-source, fully-local ElevenLabs alternative — voice cloning, voice design, video dubbing, dictation, transcription & audiobook creation in 646 languages.
- **核心能力特点**：能力拆解：E4 零样本语音克隆：全本地语音工作室：参考音频零样本克隆、文字描述设计音色、视频对时配音、听写转录与有声书批量合成，支持 646 种语言，多引擎模型管理器自选引擎，本地 API 与 MCP 自动化 / E3 流式低延迟 TTS / E6 ASR 精工程｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.11–3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：macOS、Linux、Windows、CUDA、CUDA/ROCm（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：CUDA/ROCm 加速环境（📘文档）
- **运行环境 · 部署要求**：README 佐证：<li>Send jobs to your other GPUs while your projects stay local</li> ｜ A hosted voice and dubbing API, coming soon. No GPU needed.；README 佐证：<li>Send jobs to your other GPUs while your projects stay local</li> ｜ A hosted voice and dubbing API, coming soon. No GPU needed.（✅README）

### 2. GPT-SoVITS

- **仓库**：https://github.com/bilibili/GPT-SoVITS ｜ **许可**：MIT ｜ **星标**：⭐ 64.3k
- **最近更新**：2026-11-11（38 天前）
- **状态**：改名→bilibili/GPT-SoVITS（原 RVC-Boss/GPT-SoVITS）
- **能力点**：E4 ｜ **归属**：E · 内容生成能力
- **项目详情**：1 min voice data can also be used to train a good TTS model! (few shot voice cloning)
- **核心能力特点**：能力拆解：E4 克隆+训练管线｜吸收路径：🅱🇨🇳
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python ≥3.9（参考下限）；依赖约束 python=3.10（✅README（依赖版本约束））
- **运行环境 · 系统平台**：Linux、Windows、CUDA/ROCm、macOS（✅实测（CI 工作流） + ✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`numpy`、`scipy`、`tensorboard`、`librosa`、`numba`、`pytorch-lightning`、`gradio`、`ffmpeg-python`、`onnxruntime`、`onnxruntime-gpu`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 xxxxrt666/torch-base:cu${CUDA_VERSION}-${TORCH_BASE}）；镜像含 CUDA 运行时；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：Python 3.10    | PyTorch 2.5.1    | CUDA 12.4     | ｜ Python 3.11    | PyTorch 2.5.1    | CUDA 12.4     |；README 佐证：Python 3.10    | PyTorch 2.5.1    | CUDA 12.4     | ｜ Python 3.11    | PyTorch 2.5.1    | CUDA 12.4     |（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 3. voicebox

- **仓库**：https://github.com/jamiepine/voicebox ｜ **许可**：MIT ｜ **星标**：⭐ 62.7k
- **最近更新**：2026-12-13（6 天前，活跃）
- **状态**：活跃
- **能力点**：E3 E4 ｜ **归属**：E · 内容生成能力
- **项目详情**：The open-source AI voice studio. Clone, dictate, create.
- **核心能力特点**：能力拆解：E4 零样本语音克隆：本地语音工作台：克隆音色、生成语音、听写输入与代理对话收在一个应用，另提供兼容接口供第三方客户端调用。 / E3 流式低延迟 TTS｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Windows、CUDA、CUDA/ROCm、macOS、容器化（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`mlx`、`miniaudio`、`dacite`、`chatterbox-tts`、`hume-tada`、`omnivoice`、`torch`、`torchaudio`、`torchvision`、`fastapi`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 oven/bun:1、python:3.12-slim）；镜像含 CUDA 运行时；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：**Native Linux GPU backends** — the CUDA and ROCm backends download as native Linux binaries ｜ **Voice input** — global dictation hotkey with push-to-talk and toggle modes, accessibility-verified auto-paste on macOS, in-app mic on every text field, Whisper-based STT；README 佐证：**Native Linux GPU backends** — the CUDA and ROCm backends download as native Linux binaries ｜ **Voice input** — global dictation hotkey with push-to-talk and toggle modes, accessibility-verified auto-paste on macOS, in-app mic on every text field, Whisper-based STT（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 4. Real-Time-Voice-Cloning

- **仓库**：https://github.com/CorentinJ/Real-Time-Voice-Cloning ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 60.3k
- **最近更新**：2026-03-09（285 天前，停更风险）
- **状态**：停更285天
- **能力点**：E4 ｜ **归属**：E · 内容生成能力
- **项目详情**：Clone a voice in 5 seconds to generate arbitrary speech in real-time
- **核心能力特点**：能力拆解：E4 零样本语音克隆：从几秒参考音频克隆音色、实时生成任意文本语音的论文官方实现（作者硕士课题）：说话人编码器提取音色表示，Tacotron 合成器据此合成语音，WaveRNN 声码器实时解码；README 自述代码已显陈旧，音质建议改用 Chatterbox。｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.9,<3.10（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、Windows、CUDA/ROCm（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：CUDA/ROCm 加速环境（📘文档）
- **运行环境 · 部署要求**：README 佐证：Both Windows and Linux are supported. ｜ On Windows:；README 佐证：Both Windows and Linux are supported. ｜ Alternatively, on any platform if you have pip installed you can do（✅README）

### 5. VibeVoice

- **仓库**：https://github.com/microsoft/VibeVoice ｜ **许可**：MIT ｜ **星标**：⭐ 57.5k（较 11-20 +292）
- **最近更新**：2026-10-08（72 天前）
- **状态**：活跃
- **能力点**：E3 ｜ **归属**：E · 内容生成能力
- **项目详情**：Open-Source Frontier Voice AI
- **核心能力特点**：能力拆解：E3 多说话人长程｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.10（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：`authors`、`classifiers`、`torch`、`transformers`、`accelerate`、`llvmlite`、`numba`、`diffusers`、`tqdm`、`numpy`、`accelerate`、`llvmlite`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：VibeVoice-ASR-7B | HF Link（https://huggingface.co/microsoft/VibeVoice-ASR） |  Playground（https://aka.ms/vibevoice-asr） | ｜ VibeVoice-ASR-Streaming | HF Link（https://huggingface.co/collections/microsoft/vibevoice-68a2ef24a875c44be47b034f） | Documentation（docs/vibevoice-asr-streaming.md） |；PyPI 官方包 vibevoice 0.0.1（pip/uv 安装）；README 佐证：VibeVoice-ASR-7B | HF Link（https://huggingface.co/microsoft/VibeVoice-ASR） |  Playground（https://aka.ms/vibevoice-asr） | ｜ VibeVoice-ASR-Streaming | HF Link（https://huggingface.co/collections/microsoft/vibevoice-68a2ef24a875c44be47b034f） | Documentation（docs/vibevoice-asr-streaming.md） |（✅README + ✅实测（PyPI））

### 6. coqui-ai/TTS

- **仓库**：https://github.com/coqui-ai/TTS ｜ **许可**：MPL-2.0 ｜ **星标**：⭐ 46.3k（较 11-20 +27）
- **最近更新**：2024-08-16（855 天前，停更风险）
- **状态**：停更855天 ｜ ❌ 维持
- **能力点**：E3 E4 ｜ **归属**：E · 内容生成能力
- **项目详情**：🐸💬 - a deep learning toolkit for Text-to-Speech, battle-tested in research and production
- **核心能力特点**：能力拆解：E3/E4 ⚠️ 老牌工具箱 XTTS-v2｜吸收路径：🅰
- **历史体检结论**：TTS 主流已转 F5-TTS / index-tts / kokoro
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.9.0, <3.12（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、CUDA/ROCm、Windows、容器化（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`black`、`coverage`、`isort`、`nose2`、`pylint`、`mecab-python3`、`unidic-lite`、`cutlet`、`bokeh`、`numpy`、`aiohttp`、`anyascii`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 ${BASE}、ubuntu:22.04）；镜像含 CUDA 运行时；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：Type                            | Platforms                               | ｜ pip install TTS；PyPI 官方包 tts 0.22.0（pip/uv 安装）；README 佐证：Type                            | Platforms                               | ｜ pip install TTS（✅README + ✅实测（Dockerfile） + ✅实测（PyPI） + ✅实测（仓库 Dockerfile））

### 7. VoxCPM

- **仓库**：https://github.com/OpenBMB/VoxCPM ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 44.0k
- **最近更新**：2026-11-09（40 天前）
- **状态**：活跃
- **能力点**：E3 E4 ｜ **归属**：E · 内容生成能力
- **项目详情**：VoxCPM2: Tokenizer-Free TTS for Multilingual Speech Generation, Creative Voice Design, and True-to-Life Cloning
- **核心能力特点**：能力拆解：E3 流式低延迟 TTS：无分词器语音合成模型：直接生成连续语音表征，支持三十种语言、文字描述设计音色与可控克隆，输出高采样音频。 / E4 零样本语音克隆｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.10；依赖约束 vllm==0.19.0（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、macOS、容器化、CUDA/ROCm（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`dynamic`、`authors`、`maintainers`、`keywords`、`classifiers`、`torch`、`torchaudio`、`torchcodec`、`transformers`、`einops`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 nginx、training-webui）；镜像含 CUDA 运行时；README 佐证：**[2025.12]** 🎉 Open-source **VoxCPM1.5** weights（https://huggingface.co/openbmb/VoxCPM1.5） with SFT & LoRA fine-tuning. (**🏆 #1 GitHub Trending**) ｜ **[2025.09]** 🎉 Open-source **VoxCPM-0.5B** weights（https://huggingface.co/openbmb/VoxCPM-0.5B） (**🏆 #1 HuggingFace Trending**)；README 佐证：**[2025.12]** 🎉 Open-source **VoxCPM1.5** weights（https://huggingface.co/openbmb/VoxCPM1.5） with SFT & LoRA fine-tuning. (**🏆 #1 GitHub Trending**) ｜ **[2025.09]** 🎉 Open-source **VoxCPM-0.5B** weights（https://huggingface.co/openbmb/VoxCPM-0.5B） (**🏆 #1 HuggingFace Trending**)（✅README + ✅实测（Dockerfile） + ✅实测（仓库 compose 文件））

### 8. ChatTTS

- **仓库**：https://github.com/2noise/ChatTTS ｜ **许可**：AGPL-3.0 ｜ **星标**：⭐ 40.0k（较 11-20 +9）
- **最近更新**：2026-04-10（253 天前，停更风险）
- **状态**：停更253天 ｜ ⚠️ 降级
- **能力点**：E3 ｜ **归属**：E · 内容生成能力
- **项目详情**：A generative speech model for daily dialogue.
- **核心能力特点**：能力拆解：E3 对话式｜吸收路径：🅱🇨🇳
- **历史体检结论**：零样本克隆仍主流，迭代放缓
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.8–3.10；依赖约束 numpy<3.0.0、torch>=2.1.0、transformers>=4.41.1（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、跨平台（OS Independent）、CUDA/ROCm（✅实测（CI 矩阵） + ✅实测（仓库 pyproject.toml 平台分类器） + 📘文档）
- **运行环境 · 依赖项**：`numba`、`numpy<3.0.0`、`pybase16384`、`torch>=2.1.0`、`torchaudio`、`tqdm`、`transformers>=4.41.1`、`vector_quantize_pytorch`、`vocos`、`numpy`、`numpy`、`torch`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：ChatTTS is a text-to-speech model designed specifically for dialogue scenarios such as LLM assistant. ｜ The open-source version on **HuggingFace（https://huggingface.co/2Noise/ChatTTS）** is a 40,000 hours pre-trained model without SFT.；PyPI 官方包 chattts 0.2.5（pip/uv 安装）；README 佐证：ChatTTS is a text-to-speech model designed specifically for dialogue scenarios such as LLM assistant. ｜ The open-source version on **HuggingFace（https://huggingface.co/2Noise/ChatTTS）** is a 40,000 hours pre-trained model without SFT.（✅README + ✅实测（PyPI））

### 9. RVC

- **仓库**：https://github.com/RVC-Project/Retrieval-based-Voice-Conversion-WebUI ｜ **许可**：MIT ｜ **星标**：⭐ 39.3k（较 11-20 -12）
- **最近更新**：2026-08-04（137 天前）
- **状态**：活跃
- **能力点**：E5 ｜ **归属**：E · 内容生成能力
- **项目详情**：Easily train a good VC model with voice data <= 10 mins!
- **核心能力特点**：能力拆解：E5 变声/翻唱｜吸收路径：🅱🇨🇳
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python ≥3.9（参考下限）；依赖约束 torch==2.7.1、torchaudio==2.7.1（✅README（依赖版本约束））
- **运行环境 · 系统平台**：Windows、Linux、CUDA/ROCm（📘文档）
- **运行环境 · 依赖项**：CUDA/ROCm 加速环境（📘文档）
- **运行环境 · 部署要求**：README 佐证：A卡/I卡使用 CPU 依赖方案；Windows 可使用 DirectML，Linux 使用 CPU ｜ 本分支面向 **Python 3.12 x64**，请先进入仓库根目录。Ubuntu 推荐使用 Ubuntu 24.04 x86_64。；浏览器端使用；README 佐证：A卡/I卡使用 CPU 依赖方案；Windows 可使用 DirectML，Linux 使用 CPU ｜ 本分支面向 **Python 3.12 x64**，请先进入仓库根目录。Ubuntu 推荐使用 Ubuntu 24.04 x86_64。（✅README + 📘文档）

### 10. OpenVoice

- **仓库**：https://github.com/myshell-ai/OpenVoice ｜ **许可**：MIT ｜ **星标**：⭐ 38.3k（较 11-20 +52）
- **最近更新**：2025-04-19（609 天前，停更风险）
- **状态**：停更609天 ｜ ❌ 维持
- **能力点**：E4 ｜ **归属**：E · 内容生成能力
- **项目详情**：Instant voice cloning by MIT and MyShell. Audio foundation model.
- **核心能力特点**：能力拆解：E4 即时克隆｜吸收路径：🅰
- **历史体检结论**：音色克隆仍可用，注意商用许可
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：>=3.9；依赖约束 librosa==0.9.1、faster-whisper==0.9.0、pydub==0.25.1（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：`librosa==0.9.1`、`faster-whisper==0.9.0`、`pydub==0.25.1`、`wavmark==0.0.3`、`numpy==1.22.0`、`eng_to_ipa==0.0.2`、`inflect==7.0.0`、`unidecode==1.3.7`、`whisper-timestamped==1.14.2`、`pypinyin==0.50.0`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 11. MockingBird

- **仓库**：https://github.com/babysor/MockingBird ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 36.9k
- **最近更新**：2026-03-03（291 天前，停更风险）
- **状态**：停更291天
- **能力点**：E4 ｜ **归属**：E · 内容生成能力
- **项目详情**：🚀Clone a voice in 5 seconds to generate arbitrary speech in real-time
- **核心能力特点**：能力拆解：E4 零样本语音克隆：5 秒参考音频实时克隆音色的早期经典实现：encoder、synthesizer、vocoder 三段式流水线，中文普通话多数据集验证，可 Web 服务化，结构设计仍是克隆系统的教学参考｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Windows、macOS、Linux（📘文档）
- **运行环境 · 依赖项**：`umap-learn`、`visdom`、`librosa`、`matplotlib`、`numpy`、`scipy`、`tqdm`、`sounddevice`、`SoundFile`、`Unidecode`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 server）；README 佐证：English | 中文（README-CN.md）| 中文Linux（README-LINUX-CN.md） ｜ 🤩 **PyTorch** worked for pytorch, tested in version of 1.9.0(latest in August 2021), with GPU Tesla T4 and GTX 2060；README 佐证：English | 中文（README-CN.md）| 中文Linux（README-LINUX-CN.md） ｜ 🤩 **PyTorch** worked for pytorch, tested in version of 1.9.0(latest in August 2021), with GPU Tesla T4 and GTX 2060（✅README + ✅实测（仓库 compose 文件））

### 12. fish-speech

- **仓库**：https://github.com/fishaudio/fish-speech ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 33.9k（较 11-20 +75）
- **最近更新**：2026-11-14（35 天前）
- **状态**：活跃
- **能力点**：E4 ｜ **归属**：E · 内容生成能力
- **项目详情**：SOTA Open Source TTS
- **核心能力特点**：能力拆解：E4 多语种｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.10（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、CUDA/ROCm（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：`authors`、`keywords`、`license`、`classifiers`、`numpy`、`torch`、`torchaudio`、`transformers`、`hydra-core`、`natsort`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 server）；镜像含 CUDA 运行时；README 佐证：<a target="_blank" href="https://huggingface.co/fishaudio/drama-3"> ｜ <a target="_blank" href="https://huggingface.co/fishaudio/s2-pro">；README 佐证：<a target="_blank" href="https://huggingface.co/fishaudio/drama-3"> ｜ <a target="_blank" href="https://huggingface.co/fishaudio/s2-pro">（✅README + ✅实测（Dockerfile） + ✅实测（仓库 compose 文件））

### 13. spleeter

- **仓库**：https://github.com/deezer/spleeter ｜ **许可**：MIT ｜ **星标**：⭐ 28.6k
- **最近更新**：2026-10-28（52 天前）
- **状态**：活跃
- **能力点**：E8 ｜ **归属**：E · 内容生成能力
- **项目详情**：Deezer source separation library including pretrained models.
- **核心能力特点**：能力拆解：E8 歌曲生成：Deezer 人声/伴奏分离库：TensorFlow 预训练模型支持 2/4/5 轨分离，GPU 上 100 倍实时速度，CLI 与 Python 库双用法，被 iZotope RX、VirtualDJ 等商用软件集成｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.8–3.11（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Windows、CUDA/ROCm（✅实测（CI 工作流） + ✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：CUDA/ROCm 加速环境（📘文档）
- **运行环境 · 部署要求**：README 佐证：of dedicated GPU package. Please read CHANGELOG（CHANGELOG.md） for more details. ｜ You need first to install ffmpeg and libsndfile. It can be done on most platform using Conda（https://github.com/deezer/spleeter/wiki/1.-Installation#using-conda）:；README 佐证：of dedicated GPU package. Please read CHANGELOG（CHANGELOG.md） for more details. ｜ You need first to install ffmpeg and libsndfile. It can be done on most platform using Conda（https://github.com/deezer/spleeter/wiki/1.-Installation#using-conda）:（✅README）

### 14. chatterbox

- **仓库**：https://github.com/resemble-ai/chatterbox ｜ **许可**：MIT ｜ **星标**：⭐ 28.1k（较 11-20 +195）
- **最近更新**：2026-11-04（45 天前）
- **状态**：活跃
- **能力点**：E3 E4 ｜ **归属**：E · 内容生成能力
- **项目详情**：SoTA open-source TTS
- **核心能力特点**：能力拆解：E3/E4 商用友好+水印｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.10；依赖约束 python=3.11（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`license`、`authors`、`numpy`、`,`、`3.13`、`,
    # torch 2.6.0 supports Python 3.10-3.13; Python 3.14 needs 2.9.0+`、`3.14`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：pip install chatterbox-tts ｜ conda create -yn chatterbox python=3.11；README 佐证：pip install chatterbox-tts ｜ conda create -yn chatterbox python=3.11（✅README）

### 15. so-vits-svc

- **仓库**：https://github.com/svc-develop-team/so-vits-svc ｜ **许可**：AGPL-3.0 ｜ **星标**：⭐ 28.0k（较 11-20 -13）
- **最近更新**：2023-11-11（1134 天前，停更风险）
- **状态**：已归档 ｜ ❌ 维持
- **能力点**：E4 E5 ｜ **归属**：E · 内容生成能力
- **项目详情**：SoftVC VITS Singing Voice Conversion
- **核心能力特点**：能力拆解：E4/E5 ❌；变声/歌声转换（零样本语音克隆 + RVC 变声底座）｜吸收路径：—
- **历史体检结论**：变声路线仍主流，注意与 RVC 做选型对比
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、依赖清单不带版本约束、仓库已归档、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`ffmpeg-python`、`Flask`、`Flask_Cors`、`gradio`、`numpy`、`pyworld`、`scipy`、`SoundFile`、`torch`、`torchaudio`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：✨ A studio that contains visible f0 editor, speaker mix timeline editor and other features (Where the Onnx models are used) : MoeVoiceStudio（https://github.com/NaruseMioShirakana/MoeVoiceStudio） ｜ Based on our testing, we have determined that the project runs stable on Python 3.8.9.；浏览器端使用；README 佐证：✨ A studio that contains visible f0 editor, speaker mix timeline editor and other features (Where the Onnx models are used) : MoeVoiceStudio（https://github.com/NaruseMioShirakana/MoeVoiceStudio） ｜ Based on our testing, we have determined that the project runs stable on Python 3.8.9.（✅README + 📘文档）

### 16. UVR

- **仓库**：https://github.com/Anjok07/ultimatevocalremovergui ｜ **许可**：MIT ｜ **星标**：⭐ 27.4k（较 11-20 +140）
- **最近更新**：2026-10-06（74 天前）
- **状态**：活跃
- **能力点**：E3 ｜ **归属**：E · 内容生成能力
- **项目详情**：GUI for a Vocal Remover that uses Deep Neural Networks.
- **核心能力特点**：能力拆解：E3 音源分离｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python ≥3.10（✅实测（README 安装说明））
- **运行环境 · 系统平台**：Windows、macOS、CUDA/ROCm（📘文档）
- **运行环境 · 依赖项**：`altgraph`、`audioread`、`certifi`、`cffi`、`cryptography`、`einops`、`future`、`julius`、`kthread`、`librosa`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：Windows Installation ｜ This installer is intended for those running Windows 10 or higher.；README 佐证：Windows Installation ｜ This installer is intended for those running Windows 10 or higher.（✅README）

### 17. index-tts

- **仓库**：https://github.com/index-tts/index-tts ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 25.3k（较 11-20 +119）
- **最近更新**：2026-09-29（81 天前）
- **状态**：活跃
- **能力点**：E4 ｜ **归属**：E · 内容生成能力
- **项目详情**：An Industrial-Level Controllable and Efficient Zero-Shot Text-To-Speech System
- **核心能力特点**：能力拆解：E4 工业克隆｜吸收路径：🅱🇨🇳
- **开发环境**：pip / uv / conda（Python 包），构建后端 hatchling ｜ **版本要求**：>=3.10,<3.12（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、ROS、CUDA/ROCm、Windows（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`authors`、`license-files`、`classifiers`、`t have a local `uv.toml` which overrides PyPI
  # while generating the lockfile: https://github.com/astral-sh/uv/issues/15741`、`,`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：Model | Demos | Paper | ModelScope | HuggingFace | ｜ 2025/03/25 🔥 We release **IndexTTS-1.0** with model weights and inference code.；README 佐证：Model | Demos | Paper | ModelScope | HuggingFace | ｜ 2025/03/25 🔥 We release **IndexTTS-1.0** with model weights and inference code.（✅README）

### 18. CosyVoice

- **仓库**：https://github.com/QwenAudio/CosyVoice ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 24.5k（较 11-20 +80）
- **最近更新**：2026-05-25（208 天前，停更风险）
- **状态**：改名→QwenAudio/CosyVoice（原 FunAudioLLM/CosyVoice） ｜ 停更208天
- **能力点**：E3 E4 ｜ **归属**：E · 内容生成能力
- **项目详情**：Multi-lingual large voice generation model, providing inference, training and deployment full-stack ability.
- **核心能力特点**：能力拆解：E3/E4 流式合成｜吸收路径：🅱🇨🇳
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python ≥3.9（参考下限）；依赖约束 python=3.10、transformers==4.51.3、transformers==4.57.1（✅README（依赖版本约束））
- **运行环境 · 系统平台**：Linux、ROS、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`conformer`、`deepspeed`、`diffusers`、`fastapi`、`fastapi-cli`、`gdown`、`gradio`、`grpcio`、`grpcio-tools`、`hydra-core`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 tts）；镜像含 CUDA 运行时；README 佐证：Install Conda: please see https://docs.conda.io/en/latest/miniconda.html ｜ Create Conda env:；README 佐证：Install Conda: please see https://docs.conda.io/en/latest/miniconda.html ｜ Create Conda env:（✅README + ✅实测（Dockerfile） + ✅实测（仓库 compose 文件））

### 19. audiocraft

- **仓库**：https://github.com/facebookresearch/audiocraft ｜ **许可**：MIT ｜ **星标**：⭐ 24.0k（较 11-20 +55）
- **最近更新**：2026-03-03（291 天前，停更风险）
- **状态**：停更291天 ｜ 研究档案型（权重在 HF/官方服务迭代，非退场）
- **能力点**：E8 ｜ **归属**：E · 内容生成能力
- **项目详情**：Audiocraft is a library for audio processing and generation with deep learning. It features the state-of-the-art EnCodec audio compressor / tokenizer, along with MusicGen, a simple and controllable music generation LM with textual and melodic conditioning.
- **核心能力特点**：能力拆解：E8 MusicGen｜吸收路径：🅰
- **历史体检结论**：权重在 HF 迭代，本仓是发布说明
- **开发环境**：pip / uv / conda（PyPI 包 `audiocraft`） ｜ **版本要求**：>=3.8.0；依赖约束 torch==2.1.0、ffmpeg<5（✅实测（PyPI requires_python））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`av`、`einops`、`flashy`、`hydra-core`、`hydra_colorlog`、`julius`、`num2words`、`numpy`、`sentencepiece`、`spacy`、`av`、`flashy`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：AudioCraft requires Python 3.9, PyTorch 2.1.0. To install AudioCraft, you can run the following: ｜ python -m pip install 'torch==2.1.0'；PyPI 官方包 audiocraft 1.3.0（pip/uv 安装）；README 佐证：AudioCraft requires Python 3.9, PyTorch 2.1.0. To install AudioCraft, you can run the following: ｜ python -m pip install 'torch==2.1.0'（✅README + ✅实测（PyPI））

### 20. voice-changer

- **仓库**：https://github.com/w-okada/voice-changer ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 21.5k
- **最近更新**：2026-11-17（32 天前）
- **状态**：活跃
- **能力点**：E5 ｜ **归属**：E · 内容生成能力
- **项目详情**：リアルタイムボイスチェンジャー Realtime Voice Changer
- **核心能力特点**：能力拆解：E5 实时语音转换客户端（支持 RVC / so-vits-svc 多后端）｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux、Windows（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`uvicorn`、`pyOpenSSL`、`numpy`、`torch`、`torchaudio`、`resampy`、`python-socketio`、`fastapi`、`python-multipart`、`onnxruntime-gpu`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 nvidia/cuda:11.8.0-cudnn8-runtime-ubuntu22.04）；镜像含 CUDA 运行时；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：edition | platform       | Support Model |     | ｜ std     | linux(x86-64)  | Beatrice      |     |；README 佐证：edition | platform       | Support Model |     | ｜ std     | linux(x86-64)  | Beatrice      |     |（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 21. ebook2audiobook

- **仓库**：https://github.com/DrewThomasson/ebook2audiobook ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 20.8k
- **最近更新**：2026-12-13（6 天前，活跃）
- **状态**：活跃
- **能力点**：E3 E4 ｜ **归属**：E · 内容生成能力
- **项目详情**：Generate audiobooks from e-books, 50+ TTS engines with voice cloning and 1696 languages!
- **核心能力特点**：能力拆解：E3 流式低延迟 TTS：电子书转有声书工具：多引擎合成、章节与元数据保留，支持音色克隆与上千种语言，附网页界面与容器镜像。 / E4 零样本语音克隆｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.10（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、容器化(Docker)、Windows、CUDA/ROCm、macOS、容器化（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：CUDA/ROCm 加速环境（📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 python:${PYTHON_VERSION}-slim-trixie）；镜像含 CUDA 运行时；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：CPU/GPU Converter from E-Book to audiobook with chapters and metadata<br/> ｜ Virtualization enabled if running on windows (Docker only).；README 佐证：CPU/GPU Converter from E-Book to audiobook with chapters and metadata<br/> ｜ Virtualization enabled if running on windows (Docker only).（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 22. dia

- **仓库**：https://github.com/nari-labs/dia ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 19.4k
- **最近更新**：2025-11-19（395 天前，停更风险）
- **状态**：停更395天
- **能力点**：E3 E4 ｜ **归属**：E · 内容生成能力
- **项目详情**：A TTS model capable of generating ultra-realistic dialogue in one pass.
- **核心能力特点**：能力拆解：E3 流式低延迟 TTS：对话式语音合成模型：一次生成双人自然对话，可按参考音频控制情绪与语气，并带笑声等非言语声音。 / E4 零样本语音克隆（⚠️ 2025-11 后停更）｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包），构建后端 hatchling ｜ **版本要求**：>=3.10（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、macOS、容器化、CUDA/ROCm（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`license`、`authors`、`descript-audio-codec`、`gradio`、`huggingface-hub`、`numpy`、`pydantic`、`safetensors`、`soundfile`、`torch`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 python:3.10-slim、pytorch/pytorch:2.1.2-cuda12.1-cudnn8-runtime）；镜像含 CUDA 运行时；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：UPDATE 🤗(06/27)**: Dia is now available through Hugging Face Transformers（https://github.com/huggingface/transformers）! ｜ UPDATE 🚀(11/19)**: Dia2 is released on Github and HuggingFace link（https://github.com/nari-labs/dia2）!；README 佐证：UPDATE 🤗(06/27)**: Dia is now available through Hugging Face Transformers（https://github.com/huggingface/transformers）! ｜ UPDATE 🚀(11/19)**: Dia2 is released on Github and HuggingFace link（https://github.com/nari-labs/dia2）!（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 23. OmniVoice

- **仓库**：https://github.com/k2-fsa/OmniVoice ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 18.1k
- **最近更新**：2026-12-11（8 天前，活跃）
- **状态**：活跃
- **能力点**：E3 E4 ｜ **归属**：E · 内容生成能力
- **项目详情**：High-Quality Voice Cloning TTS for 600+ Languages
- **核心能力特点**：能力拆解：E4 零样本语音克隆：多语种零样本语音合成模型：覆盖六百多种语言，按说话人属性描述设计音色，支持克隆与非言语符号，推理速度远超实时。 / E3 流式低延迟 TTS｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 hatchling ｜ **版本要求**：>=3.10；依赖约束 torch==2.8.0、torchaudio==2.8.0（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、CUDA/ROCm（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`authors`、`keywords`、`classifiers`、`torch`、`torchaudio`、`transformers`、`accelerate`、`pydub`、`gradio`、`tensorboardX`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：We recommend using a fresh virtual environment (e.g., conda, venv, etc.) to avoid conflicts. ｜ <summary>NVIDIA GPU</summary>；README 佐证：We recommend using a fresh virtual environment (e.g., conda, venv, etc.) to avoid conflicts. ｜ <summary>NVIDIA GPU</summary>（✅README）

### 24. ACE-Step-1.5

- **仓库**：https://github.com/ACE-Music/ACE-Step-1.5 ｜ **许可**：未检出 ｜ **星标**：⭐ 15.8k
- **最近更新**：2026-11-08（41 天前）
- **状态**：改名→ACE-Music/ACE-Step-1.5（原 ace-step/ACE-Step-1.5）
- **能力点**：E8 ｜ **归属**：E · 内容生成能力
- **项目详情**：E8 歌曲生成：本地可跑的音乐生成基础模型（对标 Suno）
- **核心能力特点**：能力拆解：E8 歌曲生成：本地可跑的音乐生成基础模型（对标 Suno）｜吸收路径：🅱
- **开发环境**：（仓库无语言元数据，以官方仓库声明为准） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 25. F5-TTS

- **仓库**：https://github.com/SWivid/F5-TTS ｜ **许可**：MIT ｜ **星标**：⭐ 15.7k（较 11-20 +40）
- **最近更新**：2026-11-03（46 天前）
- **状态**：活跃
- **能力点**：E3 E4 ｜ **归属**：E · 内容生成能力
- **项目详情**：Official code for "F5-TTS: A Fairytaler that Fakes Fluent and Faithful Speech with Flow Matching"
- **核心能力特点**：能力拆解：E4/E3 flow-matching；流式低延迟 TTS（flow-matching 实时合成）｜吸收路径：🅱
- **开发环境**：pip / uv / conda（PyPI 包 `f5-tts`） ｜ **版本要求**：依赖约束 python_version>=3.10、python=3.11、torchaudio==2.8.0（✅README（依赖版本约束））
- **运行环境 · 系统平台**：Linux、CUDA/ROCm（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`license`、`classifiers`、`accelerate`、`bitsandbytes`、`and platform_system!`、`,`、`3.10`、`accelerate`、`bitsandbytes`、`ema_pytorch`、`gradio`、`hydra-core`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 tts）；镜像含 CUDA 运行时；README 佐证：Create a conda env with python_version>=3.10  (you could also use virtualenv) ｜ conda create -n f5-tts python=3.11；PyPI 官方包 f5-tts 1.1.22（pip/uv 安装）；README 佐证：Create a conda env with python_version>=3.10  (you could also use virtualenv) ｜ conda create -n f5-tts python=3.11（✅README + ✅实测（Dockerfile） + ✅实测（PyPI） + ✅实测（仓库 compose 文件））

### 26. Qwen3-TTS

- **仓库**：https://github.com/QwenLM/Qwen3-TTS ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 15.1k
- **最近更新**：2026-03-17（277 天前，停更风险）
- **状态**：停更277天
- **能力点**：E3 E4 ｜ **归属**：E · 内容生成能力
- **项目详情**：Qwen3-TTS is an open-source series of TTS models developed by the Qwen team at Alibaba Cloud, supporting stable, expressive, and streaming speech generation, free-form voice design, and vivid voice cloning.
- **核心能力特点**：能力拆解：E3 流式低延迟 TTS：多语种语音合成模型系列：覆盖音色克隆、文字描述设计音色与流式生成，附分词器与微调脚本。 / E4 零样本语音克隆｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.9；依赖约束 python=3.12（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`classifiers`、`license`、`authors`、`transformers`、`accelerate`、`gradio`、`librosa`、`torchaudio`、`soundfile`、`sox`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：pip install -U modelscope ｜ pip install -U "huggingface_hub[cli]"；README 佐证：pip install -U modelscope ｜ pip install -U "huggingface_hub[cli]"（✅README）

### 27. csm

- **仓库**：https://github.com/SesameAILabs/csm ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 14.8k
- **最近更新**：2025-05-27（571 天前，停更风险）
- **状态**：停更571天
- **能力点**：E3 E4 ｜ **归属**：E · 内容生成能力
- **项目详情**：A Conversational Speech Generation Model
- **核心能力特点**：能力拆解：E3 流式低延迟 TTS：对话语音生成模型：以语言模型主干配合音频解码器输出编解码码流，可按说话人上下文生成对话语音，不生成文本。 / E4 零样本语音克隆（⚠️ 2025-05 后停更）｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 28. YuE

- **仓库**：https://github.com/multimodal-art-projection/YuE ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 13.7k（较 11-20 +127）
- **最近更新**：2026-11-01（48 天前）
- **状态**：活跃
- **能力点**：E8 ｜ **归属**：E · 内容生成能力
- **项目详情**：YuE2: frontier music generation with symbolic planning, zero-shot covers, and agentic music editing.
- **核心能力特点**：能力拆解：E8 整曲｜吸收路径：🅱🇨🇳
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.10（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、CUDA/ROCm、Windows、macOS（✅实测（CI 工作流） + ✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`license-files`、`torch`、`,`、`darwin`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：<a href="https://huggingface.co/m-a-p/YuE2-3B">🤗 YuE2</a> · ｜ <a href="https://huggingface.co/m-a-p/MERT-v2-FullSong">🤗 MERT2</a> ·；README 佐证：<a href="https://huggingface.co/m-a-p/YuE2-3B">🤗 YuE2</a> · ｜ <a href="https://huggingface.co/m-a-p/MERT-v2-FullSong">🤗 MERT2</a> ·（✅README）

### 29. voice-pro

- **仓库**：https://github.com/abus-aikorea/voice-pro ｜ **许可**：GPL-3.0 ｜ **星标**：⭐ 13.5k
- **最近更新**：2026-12-10（9 天前，活跃）
- **状态**：活跃
- **能力点**：E3 E4 ｜ **归属**：E · 内容生成能力
- **项目详情**：Gradio WebUI for creators and developers, featuring key TTS (Edge-TTS, kokoro) and zero-shot Voice Cloning (E2 & F5-TTS, CosyVoice), with Whisper audio processing, YouTube download, Demucs vocal isolation, and multilingual translation.
- **核心能力特点**：能力拆解：E4 零样本语音克隆：语音处理网页应用：把下载、人声分离、识别、翻译与合成串成一条工作流，内置多种合成与克隆引擎，适合配音与播客。 / E3 流式低延迟 TTS｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：浏览器/Web、Windows、Linux、CUDA/ROCm（✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：CUDA/ROCm 加速环境（📘文档）
- **运行环境 · 部署要求**：README 佐证：platforms: Windows ｜ It works well on Windows with NVIDIA GPU. Operation on Mac and Linux has not been verified.；README 佐证：platforms: Windows ｜ It works well on Windows with NVIDIA GPU. Operation on Mac and Linux has not been verified.（✅README）

### 30. kokoro

- **仓库**：https://github.com/hexgrad/kokoro ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 10.4k（较 11-20 +124）
- **最近更新**：2025-08-06（500 天前，停更风险）
- **状态**：停更500天 ｜ ⚠️ 降级
- **能力点**：E3 ｜ **归属**：E · 内容生成能力
- **项目详情**：https://hf.co/hexgrad/Kokoro-82M
- **核心能力特点**：能力拆解：E3 端侧｜吸收路径：🅰
- **历史体检结论**：端侧 TTS 仍可用，已无活跃迭代
- **开发环境**：pip / uv / conda（Python 包），构建后端 hatchling ｜ **版本要求**：>=3.10, <3.14；依赖约束 kokoro>=0.9.4（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Windows、macOS（📘文档）
- **运行环境 · 依赖项**：`authors`、`license`、`classifiers`、`huggingface_hub`、`loguru`、`@huggingface/transformers`、`phonemizer`、CUDA/ROCm 加速环境（✅实测（npm dependencies） + ✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：An inference library for Kokoro-82M（https://huggingface.co/hexgrad/Kokoro-82M）. You can pip install kokoro（https://pypi.org/project/kokoro/）. ｜ You can run this basic cell on Google Colab（https://colab.research.google.com/）. Listen to samples（https://huggingface.co/hexgrad/Kokoro-82M/blob/main/SAMPLES.md）.；npm 包 kokoro-js 1.2.1；README 佐证：An inference library for Kokoro-82M（https://huggingface.co/hexgrad/Kokoro-82M）. You can pip install kokoro（https://pypi.org/project/kokoro/）. ｜ You can run this basic cell on Google Colab（https://colab.research.google.com/）. Listen to samples（https://huggingface.co/hexgrad/Kokoro-82M/blob/main/SAMPLES.md）.（✅README + ✅实测（npm））

### 31. Amphion

- **仓库**：https://github.com/open-mmlab/Amphion ｜ **许可**：MIT ｜ **星标**：⭐ 10.4k
- **最近更新**：2026-03-25（269 天前，停更风险）
- **状态**：停更269天
- **能力点**：E3 E5 ｜ **归属**：E · 内容生成能力
- **项目详情**：Amphion (/æmˈfaɪən/) is a toolkit for Audio, Music, and Speech Generation. Its purpose is to support reproducible research and help junior researchers and engineers get started in the field of audio, music, and speech generation research and development.
- **核心能力特点**：能力拆解：E3 流式低延迟 TTS：音频生成工具包：语音合成、歌声合成、变声与口音转换统一在一套流程，另含声码器与评测指标。 / E5 变声/歌声转换｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python ≥3.9（参考下限）；依赖约束 python=3.9.15（✅README（依赖版本约束））
- **运行环境 · 系统平台**：Linux、容器化、CUDA/ROCm（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：CUDA/ROCm 加速环境（📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 nvidia/cuda:11.8.0-cudnn8-devel-ubuntu18.04）；镜像含 CUDA 运行时；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：conda create --name amphion python=3.9.15 ｜ conda activate amphion；README 佐证：conda create --name amphion python=3.9.15 ｜ conda activate amphion（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 32. EmotiVoice

- **仓库**：https://github.com/netease-youdao/EmotiVoice ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 8.5k
- **最近更新**：2026-09-03（107 天前）
- **状态**：活跃
- **能力点**：E3 ｜ **归属**：E · 内容生成能力
- **项目详情**：EmotiVoice 😊: a Multi-Voice and Prompt-Controlled TTS Engine
- **核心能力特点**：能力拆解：E3 流式低延迟 TTS：多音色 + 提示词可控的情感 TTS 引擎｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：>=3.8.0；依赖约束 python=3.8（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、容器化（✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`torch`、`torchaudio`、`numpy`、`numba`、`scipy`、`transformers`、`soundfile`、`yacs`、`g2p_en`、`jieba`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 ubuntu:22.04）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：docker run -dp 127.0.0.1:8501:8501 syq163/emoti-voice:latest ｜ docker run -dp 127.0.0.1:8501:8501 -p 127.0.0.1:8000:8000 syq163/emoti-voice:latest；README 佐证：docker run -dp 127.0.0.1:8501:8501 syq163/emoti-voice:latest ｜ docker run -dp 127.0.0.1:8501:8501 -p 127.0.0.1:8000:8000 syq163/emoti-voice:latest（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 33. mlx-audio

- **仓库**：https://github.com/Neywa-Labs/mlx-audio ｜ **许可**：MIT ｜ **星标**：⭐ 8.4k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：E3 E6 ｜ **归属**：E · 内容生成能力
- **项目详情**：A text-to-speech (TTS), speech-to-text (STT) and speech-to-speech (STS) library built on Apple's MLX framework, providing efficient speech analysis on Apple Silicon.
- **核心能力特点**：能力拆解：E3 流式低延迟 TTS：苹果芯片音频工具库：一套接口跑语音合成、识别与转换，自带量化与兼容接口服务，可嵌进苹果应用。 / E6 ASR 精工程｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.11（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：macOS、Linux、Apple 生态、iOS（✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：macOS &middot; Apple silicon ｜ Swift package for iOS/macOS integration；README 佐证：macOS &middot; Apple silicon ｜ Swift package for iOS/macOS integration（✅README）

### 34. ChatTTS-ui

- **仓库**：https://github.com/jianchang512/ChatTTS-ui ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 7.7k
- **最近更新**：2026-06-14（188 天前，停更风险）
- **状态**：停更188天
- **能力点**：E3 ｜ **归属**：E · 内容生成能力
- **项目详情**：一个简单的本地网页界面，使用ChatTTS将文字合成为语音，同时支持对外提供API接口。A simple native web interface that uses ChatTTS to synthesize text into speech, along with support for external API interfaces.
- **核心能力特点**：能力拆解：E3 流式低延迟 TTS：本地语音合成网页界面：把开源对话式语音模型包成可视化页面与接口，支持中英混排与显卡加速。｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python ≥3.9（参考下限）；依赖约束 torch==2.7.1、torchaudio==2.7.1（✅README（依赖版本约束））
- **运行环境 · 系统平台**：Windows、macOS、Linux、容器化、CUDA/ROCm（📘文档）
- **运行环境 · 依赖项**：`Flask`、`ipython`、`modelscope`、`numpy`、`numba`、`einops`、`tqdm`、`omegaconf`、`torch`、`python-dotenv`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 chat-tts-ui）；README 佐证：第一次启动时将在校下载模型，先检测能否连接  https://huggingface.co, 若不可连接，则从阿里魔塔 modelscope.cn 下载 ｜ Windows预打包版；README 佐证：第一次启动时将在校下载模型，先检测能否连接  https://huggingface.co, 若不可连接，则从阿里魔塔 modelscope.cn 下载 ｜ 3. 英伟达显卡大于4G显存，并安装了CUDA12.8+后，将启用GPU加速（✅README + ✅实测（仓库 compose 文件））

### 35. Zonos

- **仓库**：https://github.com/Zyphra/Zonos ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 7.3k
- **最近更新**：2025-03-05（654 天前，停更风险）
- **状态**：停更654天
- **能力点**：E4 ｜ **归属**：E · 内容生成能力
- **项目详情**：Zonos-v0.1 is a leading open-weight text-to-speech model trained on more than 200k hours of varied multilingual speech, delivering expressiveness and quality on par with—or even surpassing—top TTS pro
- **核心能力特点**：能力拆解：E4 零样本语音克隆：开放权重的零样本音色克隆 TTS 模型｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.10（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Windows、macOS、Linux、容器化、CUDA/ROCm（📘文档）
- **运行环境 · 依赖项**：`torch`、`setuptools`、`packaging`、`inflect`、`kanjize`、`numpy`、`phonemizer`、`sudachidict-full`、`sudachipy`、`torchaudio`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 zonos）；镜像含 CUDA 运行时；README 佐证：**Operating System:** Linux (preferably Ubuntu 22.04/24.04), macOS ｜ **GPU:** 6GB+ VRAM, Hybrid additionally requires a 3000-series or newer Nvidia GPU；README 佐证：**Operating System:** Linux (preferably Ubuntu 22.04/24.04), macOS ｜ **GPU:** 6GB+ VRAM, Hybrid additionally requires a 3000-series or newer Nvidia GPU（✅README + ✅实测（Dockerfile） + ✅实测（仓库 compose 文件））

### 36. espeak-ng

- **仓库**：https://github.com/espeak-ng/espeak-ng ｜ **许可**：GPL-3.0 ｜ **星标**：⭐ 7.1k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：E3 M4 ｜ **归属**：E · 内容生成能力
- **项目详情**：eSpeak NG is an open source speech synthesizer that supports more than hundred languages and accents.
- **核心能力特点**：能力拆解：E3 流式低延迟 TTS：共振峰语音合成引擎：体积极小、支持上百种语言与口音，可作命令行、共享库或系统语音接口，适合嵌入与离线场景。 / M4 端侧语音｜吸收路径：🅰
- **开发环境**：Make / CMake + C 编译器 ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux、Windows、Android（✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`junit:junit:4.13.2`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：Linux, Windows, Android and other operating systems. It supports ｜ A command line（src/espeak-ng.1.ronn） program (Linux and Windows) to speak text from a file or；README 佐证：Linux, Windows, Android and other operating systems. It supports ｜ A command line（src/espeak-ng.1.ronn） program (Linux and Windows) to speak text from a file or（✅README）

### 37. neutts

- **仓库**：https://github.com/neuphonic/neutts ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 6.3k
- **最近更新**：2026-07-30（142 天前）
- **状态**：活跃
- **能力点**：E3 M4 ｜ **归属**：E · 内容生成能力
- **项目详情**：On-device TTS model by Neuphonic
- **核心能力特点**：能力拆解：E3 流式低延迟 TTS：端侧语音合成模型：以小型语言模型加声码器构成，几秒音频即可克隆音色，提供量化权重可跑在手机与开发板上。 / M4 端侧语音｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：>=3.10, <3.14（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、Windows、macOS（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`authors`、`librosa`、`neucodec`、`numpy`、`phonemizer`、`resemble-perth`、`soundfile`、`torch`、`torchaudio`、`transformers`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：HuggingFace 🤗: ｜ NeuTTS-Nano (English): Model（https://huggingface.co/neuphonic/neutts-nano）, Q8 GGUF（https://huggingface.co/neuphonic/neutts-nano-q8-gguf）, Q4 GGUF（https://huggingface.co/neuphonic/neutts-nano-q4-gguf）；README 佐证：NeuTTS-Nano (English): Model（https://huggingface.co/neuphonic/neutts-nano）, Q8 GGUF（https://huggingface.co/neuphonic/neutts-nano-q8-gguf）, Q4 GGUF（https://huggingface.co/neuphonic/neutts-nano-q4-gguf） ｜ Multilingual Space（https://huggingface.co/spaces/neuphonic/neutts-nano-multilingual-collection）（✅README）

### 38. LuxTTS

- **仓库**：https://github.com/ysharma3501/LuxTTS ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 5.6k
- **最近更新**：2026-06-05（197 天前，停更风险）
- **状态**：停更197天
- **能力点**：E3 E4 ｜ **归属**：E · 内容生成能力
- **项目详情**：A high-quality rapid TTS voice cloning model that reaches speeds of 150x realtime.
- **核心能力特点**：能力拆解：E4 零样本语音克隆：轻量语音克隆模型：几秒参考音频即可克隆音色，输出高采样清晰语音，显存占用不到 1GB，单卡甚至纯 CPU 都能跑。 / E3 流式低延迟 TTS｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.10（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：`cn2an`、`huggingface-hub`、`inflect`、`jieba`、`lhotse`、`librosa`、`linacodec`、`numpy`、`onnxruntime`、`piper-phonemize`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：<a href="https://huggingface.co/YatharthS/LuxTTS"> ｜ <a href="https://huggingface.co/spaces/YatharthS/LuxTTS">；README 佐证：<a href="https://huggingface.co/YatharthS/LuxTTS"> ｜ <a href="https://huggingface.co/spaces/YatharthS/LuxTTS">（✅README）

### 39. ace-step-ui

- **仓库**：https://github.com/fspecii/ace-step-ui ｜ **许可**：未检出 ｜ **星标**：⭐ 5.3k
- **最近更新**：2026-06-27（175 天前）
- **状态**：活跃
- **能力点**：E1 E8 ｜ **归属**：E · 内容生成能力
- **项目详情**：🎵 The Ultimate Open Source Suno Alternative - Professional UI for ACE-Step 1.5 AI Music Generation. Free, local, unlimited. Stop paying for Suno!
- **核心能力特点**：能力拆解：E8 歌曲生成：音乐生成模型的桌面界面：像流媒体一样检索与试听，支持整首歌、纯伴奏、风格标签与批量生成，本地运行。 / E1 可控图像生成管线｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm ｜ **版本要求**：Node.js ≥18（参考下限）；依赖约束 with<12GB（✅README（依赖版本约束））
- **运行环境 · 系统平台**：Windows、macOS、Linux、CUDA/ROCm（📘文档）
- **运行环境 · 依赖项**：CUDA/ROCm 加速环境（📘文档）
- **运行环境 · 部署要求**：README 佐证：**Python** | 3.10+ (3.11 recommended) OR Windows Portable Package | ｜ **NVIDIA GPU** | 4GB+ VRAM (works without LLM), 12GB+ recommended (with LLM) |；README 佐证：**Python** | 3.10+ (3.11 recommended) OR Windows Portable Package | ｜ **NVIDIA GPU** | 4GB+ VRAM (works without LLM), 12GB+ recommended (with LLM) |（✅README）

### 40. ACE-Step

- **仓库**：https://github.com/ACE-Music/ACE-Step ｜ **许可**：未检出 ｜ **星标**：⭐ 5.2k
- **最近更新**：2026-02-15（307 天前，停更风险）
- **状态**：改名→ACE-Music/ACE-Step（原 ace-step/ace-step） ｜ 停更307天
- **能力点**：E8 ｜ **归属**：E · 内容生成能力
- **项目详情**：E8 基座
- **核心能力特点**：能力拆解：E8 基座｜吸收路径：🅱🇨🇳
- **开发环境**：（仓库无语言元数据，以官方仓库声明为准） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 41. DiffSinger

- **仓库**：https://github.com/MoonInTheRiver/DiffSinger ｜ **许可**：MIT ｜ **星标**：⭐ 4.9k
- **最近更新**：2026-07-24（148 天前）
- **状态**：活跃
- **能力点**：E8 ｜ **归属**：E · 内容生成能力
- **项目详情**：DiffSinger: Singing Voice Synthesis via Shallow Diffusion Mechanism (SVS & TTS); AAAI 2022; Official code
- **核心能力特点**：能力拆解：E8 歌曲生成：歌声合成论文官方实现：浅扩散机制用显式音高预测加速 SVS 与 TTS 生成，支持歌词加 MIDI 到梅尔谱的多条管线与 NSF-HiFiGAN 声码器，含 PopCS/OpenCpop 训练配方｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python ≥3.9（参考下限）；依赖约束 python=3.8、numpy==1.19.1（✅README（依赖版本约束））
- **运行环境 · 系统平台**：CUDA/ROCm（📘文档）
- **运行环境 · 依赖项**：`matplotlib`、`librosa`、`tqdm`、`pandas`、`numba`、`numpy`、`scipy`、`PyYAML`、`tensorboardX`、`pyloudnorm`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：Dec.19, 2021: support TTS. HuggingFace🤗 TTS（https://huggingface.co/spaces/NATSpeech/DiffSpeech） ｜ 1. If you want to use env of anaconda:；README 佐证：Dec.19, 2021: support TTS. HuggingFace🤗 TTS（https://huggingface.co/spaces/NATSpeech/DiffSpeech） ｜ 1. If you want to use env of anaconda:（✅README）

### 42. Kimi-Audio

- **仓库**：https://github.com/MoonshotAI/Kimi-Audio ｜ **许可**：未检出 ｜ **星标**：⭐ 4.8k
- **最近更新**：2025-06-21（546 天前，停更风险）
- **状态**：停更546天
- **能力点**：E3 E6 F5 ｜ **归属**：E · 内容生成能力
- **项目详情**：Kimi-Audio, an open-source audio foundation model excelling in audio understanding, generation, and conversation
- **核心能力特点**：能力拆解：E3/E6 音频基础模型（理解+生成）；2025-06 后无提交，音频线新代际见 F5-TTS / IndexTTS｜吸收路径：🅱
- **开发环境**：推理框架侧（vLLM / SGLang / transformers）+ 权重文件（不在本仓库） ｜ **版本要求**：未检出（权重与模型发布类：仓库主体是权重/模型发布；运行前提在推理框架与权重版本（vLLM/transformers + 权重文件），不在仓库内声明版本下限；实证信号：依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：权重与模型发布类）
- **运行环境 · 系统平台**：Linux、iOS（✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`license`、`authors`、`torch`、`torchaudio`、`flash-attn`、`soundfile`、`librosa`、`tqdm`、`loguru`、`huggingface_hub`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 nvidia/cuda:12.8.1-cudnn-devel-ubuntu22.04）；镜像含 CUDA 运行时；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：April 27, 2025: 👋 We release pretrained model weights of Kimi-Audio-7B（https://huggingface.co/moonshotai/Kimi-Audio-7B）. ｜ April 25, 2025: 👋 We release the inference code and model weights of Kimi-Audio-7B-Instruct（https://huggingface.co/moonshotai/Kimi-Audio-7B-Instruct）.；README 佐证：April 27, 2025: 👋 We release pretrained model weights of Kimi-Audio-7B（https://huggingface.co/moonshotai/Kimi-Audio-7B）. ｜ April 25, 2025: 👋 We release the inference code and model weights of Kimi-Audio-7B-Instruct（https://huggingface.co/moonshotai/Kimi-Audio-7B-Instruct）.（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 43. OpenUtau

- **仓库**：https://github.com/openutau/OpenUtau ｜ **许可**：MIT ｜ **星标**：⭐ 4.7k
- **最近更新**：2026-12-13（6 天前，活跃）
- **状态**：活跃
- **能力点**：E8 ｜ **归属**：E · 内容生成能力
- **项目详情**：Open singing synthesis platform / Open source UTAU successor
- **核心能力特点**：能力拆解：E8 歌曲生成：开源歌声合成编辑器（UTAU 继承者）：MIDI 卷帘编辑、多语言音素器（VCV/CVVC/Arpasing）、WORLDLINE-R 弯音重采样器，支持 ENUNU AI 歌手与插件系统，跨三平台｜吸收路径：🅱
- **开发环境**：.NET SDK ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：macOS、Linux、Windows、CUDA/ROCm（✅实测（CI 工作流） + ✅实测（CI 矩阵））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 44. Applio

- **仓库**：https://github.com/IAHispano/Applio ｜ **许可**：MIT ｜ **星标**：⭐ 4.1k
- **最近更新**：2026-11-25（24 天前，活跃）
- **状态**：活跃
- **能力点**：E5 ｜ **归属**：E · 内容生成能力
- **项目详情**：A simple, high-quality voice conversion tool focused on ease of use and performance.
- **核心能力特点**：能力拆解：E5 变声/歌声转换：易用的一体化变声工具（RVC 生态）｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Windows、macOS（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`gradio`、`pypresence`、`click`、`numpy`、`requests`、`tqdm`、`faiss-cpu`、`librosa`、`scipy`、`soundfile`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 applio）；镜像含 CUDA 运行时；README 佐证：<a href="https://huggingface.co/IAHispano/Applio/tree/main/Compiled" target="_blank">📦 Compiled</a> ｜ The source code and model weights in this repository are licensed under the permissive MIT license（./LICENSE）, allowing modification, redistribution, and commercial use.；README 佐证：<a href="https://huggingface.co/IAHispano/Applio/tree/main/Compiled" target="_blank">📦 Compiled</a> ｜ The source code and model weights in this repository are licensed under the permissive MIT license（./LICENSE）, allowing modification, redistribution, and commercial use.（✅README + ✅实测（Dockerfile） + ✅实测（仓库 compose 文件））

### 45. stable-audio-tools

- **仓库**：https://github.com/Stability-AI/stable-audio-tools ｜ **许可**：MIT ｜ **星标**：⭐ 3.9k
- **最近更新**：2026-11-01（48 天前）
- **状态**：活跃
- **能力点**：E8 ｜ **归属**：E · 内容生成能力
- **项目详情**：Generative models for conditional audio generation
- **核心能力特点**：能力拆解：E8 歌曲生成：条件音频生成工具箱：既可用预训练检查点推理生成音乐与音效，也提供多机多卡训练脚本与试听界面。｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 46. seed-vc

- **仓库**：https://github.com/Plachtaa/seed-vc ｜ **许可**：GPL-3.0 ｜ **星标**：⭐ 3.9k
- **最近更新**：2025-04-20（608 天前，停更风险）
- **状态**：已归档
- **能力点**：E5 ｜ **归属**：E · 内容生成能力
- **项目详情**：zero-shot voice conversion & singing voice conversion, with real-time support
- **核心能力特点**：能力拆解：E5 变声/歌声转换：零样本语音与歌声转换（实时、跨语言）｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（PyPI 包 `seed-vc`） ｜ **版本要求**：>=3.10；依赖约束 triton-windows==3.2.0.post13（✅实测（PyPI requires_python））
- **运行环境 · 系统平台**：Windows、macOS、Linux（📘文档）
- **运行环境 · 依赖项**：`torch`、`torchvision`、`torchaudio`、`accelerate`、`scipy`、`librosa`、`huggingface-hub`、`munch`、`einops`、`descript-audio-codec`、`PyYAML`、`accelerate`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：Suggested python 3.10 on Windows, Mac M Series (Apple Silicon) or Linux. ｜ Windows and Linux:；PyPI 官方包 seed-vc 0.4.3（pip/uv 安装）；README 佐证：Suggested python 3.10 on Windows, Mac M Series (Apple Silicon) or Linux. ｜ Windows and Linux:（✅README + ✅实测（PyPI））

### 47. DDSP-SVC

- **仓库**：https://github.com/yxlllc/DDSP-SVC ｜ **许可**：MIT ｜ **星标**：⭐ 2.7k
- **最近更新**：2026-11-03（46 天前）
- **状态**：活跃
- **能力点**：E5 ｜ **归属**：E · 内容生成能力
- **项目详情**：Real-time end-to-end singing voice conversion system based on DDSP (Differentiable Digital Signal Processing)
- **核心能力特点**：能力拆解：E5 变声/歌声转换：轻量歌声转换：基于 DDSP 与扩散/整流流增强音质，训练和实时变声的硬件门槛低于 so-vits-svc。｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 48. diff-svc

- **仓库**：https://github.com/prophesier/diff-svc ｜ **许可**：AGPL-3.0 ｜ **星标**：⭐ 2.7k
- **最近更新**：2026-06-06（196 天前，停更风险）
- **状态**：停更196天
- **能力点**：E5 ｜ **归属**：E · 内容生成能力
- **项目详情**：Singing Voice Conversion via diffusion model
- **核心能力特点**：能力拆解：E5 变声/歌声转换：扩散歌声转换：把输入歌声转换为目标音色并支持基础音高修正，提供 44.1kHz、长音频切片与实时变声推理。｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 49. NotaGen

- **仓库**：https://github.com/ElectricAlexis/NotaGen ｜ **许可**：MIT ｜ **星标**：⭐ 1.3k
- **最近更新**：2025-04-21（607 天前，停更风险）
- **状态**：停更607天
- **能力点**：E8 ｜ **归属**：E · 内容生成能力
- **项目详情**：NotaGen: Advancing Musicality in Symbolic Music Generation with Large Language Model Training Paradigms
- **核心能力特点**：能力拆解：E8 歌曲生成：符号化音乐生成（提升「音乐性」的作曲模型）｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python ≥3.9（参考下限）；依赖约束 python=3.10、pytorch==2.3.0、pytorch-cuda=11.8（✅README（依赖版本约束））
- **运行环境 · 系统平台**：CUDA/ROCm（📘文档）
- **运行环境 · 依赖项**：`transformers`、`numpy`、`wandb`、`abctoolkit`、`samplings`、`pyparsing`、`gradio`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：<!-- HuggingFace --> ｜ <a href="https://huggingface.co/ElectricAlexis/NotaGen">；README 佐证：<!-- HuggingFace --> ｜ <a href="https://huggingface.co/ElectricAlexis/NotaGen">（✅README）

### 50. awesome-ai-voice

- **仓库**：https://github.com/wildminder/awesome-ai-voice ｜ **许可**：MIT ｜ **星标**：⭐ 571
- **最近更新**：2026-11-04（45 天前）
- **状态**：活跃
- **能力点**：E8 ｜ **归属**：E · 内容生成能力
- **项目详情**：List of open-source TTS, voice cloning, and music generation models
- **核心能力特点**：能力拆解：E8 歌曲生成：开源 TTS / 声音克隆 / 音乐生成模型清单｜吸收路径：🅳读源码
- **开发环境**：（仓库无语言元数据，以官方仓库声明为准） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 51. scenema-audio

- **仓库**：https://github.com/Scenema/scenema-audio ｜ **许可**：MIT ｜ **星标**：⭐ 553
- **最近更新**：2026-07-07（165 天前）
- **状态**：活跃
- **能力点**：E4 ｜ **归属**：E · 内容生成能力
- **项目详情**：Zero-shot expressive voice cloning and speech generation. Generate anything from short clips to full-length audiobooks with realistic emotional delivery, pacing, and breath control. Clone any voice
- **核心能力特点**：能力拆解：E4 零样本语音克隆：零样本表现力语音克隆与生成｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python ≥3.9（参考下限）；依赖约束 ENABLE_GRADIO=1、GRADIO_SHARE=1（✅README（依赖版本约束））
- **运行环境 · 系统平台**：Linux、容器化（✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：CUDA/ROCm 加速环境（📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 model-cache、scenema-audio）；镜像含 CUDA 运行时；README 佐证：Set your HuggingFace token (Gemma 3 access required) ｜ export HF_TOKEN=your_huggingface_token；README 佐证：Set your HuggingFace token (Gemma 3 access required) ｜ export HF_TOKEN=your_huggingface_token（✅README + ✅实测（Dockerfile） + ✅实测（仓库 compose 文件））

### 52. MuLaCover

- **仓库**：https://github.com/HeartMuLa/MuLaCover ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 137
- **最近更新**：2026-11-19（30 天前，活跃）
- **状态**：活跃
- **能力点**：E8 ｜ **归属**：E · 内容生成能力
- **项目详情**：MuLaCover: controllable AI cover-song and music-remix generation from reference audio or MIDI
- **核心能力特点**：能力拆解：E8 歌曲生成：可控翻唱与音乐重混生成｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.10（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：`license`、`authors`、`keywords`、`numpy`、`torch`、`torchao`、`torchtune`、`tqdm`、`transformers`、`tokenizers`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 53. EmoSphere++

- **仓库**：https://github.com/Choddeok/EmoSpherepp ｜ **许可**：MIT ｜ **星标**：⭐ 132
- **最近更新**：2026-07-16（156 天前）
- **状态**：活跃
- **能力点**：E3 ｜ **归属**：E · 内容生成能力
- **项目详情**：[TAFFC 2025] The official implementation of EmoSphere++: Emotion-Controllable Zero-Shot Text-to-Speech via Emotion-Adaptive Spherical Vector
- **核心能力特点**：能力拆解：E3 流式低延迟 TTS：情绪化 TTS 的官方实现（EmoSphere++）｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：容器化（📘文档）
- **运行环境 · 依赖项**：`asteroid_filterbanks`、`chardet`、`Cython`、`diffusers`、`einops`、`g2p_en`、`jiwer`、`librosa`、`matplotlib`、`montreal_forced_aligner`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：docker run -itd --ipc host --name $CONTAINER_NAME -v $SRC_CODE:$TGT_CODE -v $SRC_DATA:$TGT_DATA -v $SRC_CKPT:$TGT_CKPT -p $SRC_PORT:$TGT_PORT --gpus all --restart=always $DOCKER_IMAGE ｜ apt-get update；README 佐证：docker run -itd --ipc host --name $CONTAINER_NAME -v $SRC_CODE:$TGT_CODE -v $SRC_DATA:$TGT_DATA -v $SRC_CKPT:$TGT_CKPT -p $SRC_PORT:$TGT_PORT --gpus all --restart=always $DOCKER_IMAGE ｜ apt-get install tmux -y（✅README）

### 54. UtaiSynthesizer

- **仓库**：https://github.com/yasoukyoku/UtaiSynthesizer ｜ **许可**：AGPL-3.0 ｜ **星标**：⭐ 44
- **最近更新**：2026-09-21（89 天前）
- **状态**：活跃
- **能力点**：E5 ｜ **归属**：E · 内容生成能力
- **项目详情**：Singing-voice synthesis & Singing-voice Conversion
- **核心能力特点**：能力拆解：E5 变声/歌声转换：歌声合成与歌声转换一体化工具链｜吸收路径：🅳读源码
- **开发环境**：cargo（Rust 工具链） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Tauri 桌面、Windows（✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`numpy`、`scipy`、`librosa`、`soundfile`、`scikit-learn`、`tensorboard`、`matplotlib`、`tqdm`、`onnxruntime`、`pyyaml`、`torch`、`onnx`（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：A singing-voice synthesis DAW for Windows. Write notes on a piano roll and hear them **sung ｜ Windows | 10 / 11 x64 | WebView2 runtime (preinstalled on Win 11) |；README 佐证：A singing-voice synthesis DAW for Windows. Write notes on a piano roll and hear them **sung ｜ Windows | 10 / 11 x64 | WebView2 runtime (preinstalled on Win 11) |（✅README）

<a id="grp-av"></a>
## 语音识别、对口型与数字人（33 项）

> 语音的「听」这一侧与形象驱动：ASR 精工程、说话人分离、对口型与数字人。对应《能力索引》**能力编号 E6 ASR 精工程、E7 对口型/数字人**。**选型要点**：转写精度看 Whisper / faster-whisper / whisperX；中文与方言看 FunASR / SenseVoice；数字人驱动看 LivePortrait / MuseTalk / Duix-Avatar。

### 1. whisper

- **仓库**：https://github.com/openai/whisper ｜ **许可**：MIT ｜ **星标**：⭐ 113.5k（较 11-20 +489）
- **最近更新**：2026-08-31（110 天前）
- **状态**：活跃
- **能力点**：E6 ｜ **归属**：E · 内容生成能力
- **项目详情**：Robust Speech Recognition via Large-Scale Weak Supervision
- **核心能力特点**：能力拆解：E6｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.8（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、CUDA/ROCm、Windows、macOS（✅实测（CI 工作流） + ✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`license`、`authors`、`classifiers`、`dynamic`、`optional-dependencies.dev`、`urls`、`more-itertools`、`numba`、`numpy`、`tiktoken`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：pip install -U openai-whisper ｜ pip install git+https://github.com/openai/whisper.git；README 佐证：pip install -U openai-whisper ｜ pip install git+https://github.com/openai/whisper.git（✅README）

### 2. Deep-Live-Cam

- **仓库**：https://github.com/hacksider/Deep-Live-Cam ｜ **许可**：AGPL-3.0 ｜ **星标**：⭐ 99.5k
- **最近更新**：2026-12-04（15 天前，活跃）
- **状态**：活跃
- **能力点**：E7 ｜ **归属**：E · 内容生成能力
- **项目详情**：real time face swap and one-click video deepfake with only a single image
- **核心能力特点**：能力拆解：E7 对口型/数字人：实时换脸与视频 deepfake 工具：单张人脸照驱动摄像头直播换脸，支持多目标人脸映射与嘴部掩码保留，内置不适宜内容拦截，基于 GFPGAN 与 inswapper 权重｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.11；依赖约束 plan_id=0、group_id=1、group_id=2（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、浏览器/Web、Windows、macOS、CUDA/ROCm（✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：CUDA/ROCm 加速环境（📘文档）
- **运行环境 · 部署要求**：README 佐证：<a href="https://deeplivecam.net/index.php/plans/nvidia-gpu?plan_id=0&group_id=1"> ｜ <a href="https://deeplivecam.net/index.php/plans/nvidia-gpu?plan_id=0&group_id=2">；README 佐证：<a href="https://deeplivecam.net/index.php/plans/nvidia-gpu?plan_id=0&group_id=1"> ｜ <a href="https://deeplivecam.net/index.php/plans/nvidia-gpu?plan_id=0&group_id=2">（✅README）

### 3. faceswap

- **仓库**：https://github.com/deepfakes/faceswap ｜ **许可**：GPL-3.0 ｜ **星标**：⭐ 57.7k
- **最近更新**：2026-08-05（136 天前）
- **状态**：活跃
- **能力点**：E7 ｜ **归属**：E · 内容生成能力
- **项目详情**：Deepfakes Software For All
- **核心能力特点**：能力拆解：E7 对口型/数字人：经典换脸训练框架：抽取/训练/转换三段流水线，多种生成模型可选并附 GUI，CUDA 与 ROCm 双后端，社区长期维护的深度换脸研究与创作工具｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.11–3.13（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Windows、CUDA/ROCm、macOS（✅实测（CI 工作流） + ✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`decorator`、`cloudpickle`、`torch`、`nvidia-ml-py`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：FaceSwap is a Python program that will run on multiple Operating Systems including Windows, Linux, and MacOS. ｜ See INSTALL.md（INSTALL.md） for full installation instructions. You will need a modern GPU with CUDA support for best performance. Many AMD GPUs are supported through ROCm (Linux).；README 佐证：FaceSwap is a Python program that will run on multiple Operating Systems including Windows, Linux, and MacOS. ｜ See INSTALL.md（INSTALL.md） for full installation instructions. You will need a modern GPU with CUDA support for best performance. Many AMD GPUs are supported through ROCm (Linux).（✅README）

### 4. whisper.cpp

- **仓库**：https://github.com/ggml-org/whisper.cpp ｜ **许可**：MIT ｜ **星标**：⭐ 56.1k
- **最近更新**：2026-12-11（8 天前，活跃）
- **状态**：活跃
- **能力点**：E6 M4 ｜ **归属**：E · 内容生成能力
- **项目详情**：Port of OpenAI's Whisper model in C/C++
- **核心能力特点**：能力拆解：E6 ASR 精工程：OpenAI Whisper 语音识别模型的纯 C/C++ 移植：无第三方依赖，支持 ARM NEON、AVX、Metal、Vulkan、ROCm 及多款 NPU 后端，可整数量化并内置 VAD；覆盖 macOS、iOS、Android、WebAssembly、树莓派等平台，可完全离线端侧运行。 / M4 端侧语音｜吸收路径：🅰
- **开发环境**：CMake + C++ 编译器 ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：macOS、Linux、Windows、CUDA/ROCm（✅实测（CI 工作流） + ✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`net.java.dev.jna:jna:5.13.0`、`org.junit.jupiter:junit-jupiter:5.9.2`、`org.assertj:assertj-core:3.24.2`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：Zero memory allocations at runtime ｜ Vulkan support（#vulkan-gpu-support）；README 佐证：Zero memory allocations at runtime ｜ Vulkan support（#vulkan-gpu-support）（✅README）

### 5. meetily

- **仓库**：https://github.com/Zackriya-Solutions/meetily ｜ **许可**：MIT ｜ **星标**：⭐ 33.5k
- **最近更新**：2026-12-08（11 天前，活跃）
- **状态**：活跃
- **能力点**：E6 ｜ **归属**：E · 内容生成能力
- **项目详情**：Privacy-first AI meeting note taker for Windows, macOS and Linux. Free, open source (MIT). On-device Whisper/Parakeet transcription and speaker diarization, no meeting bot. Open-source alternative to Granola, Otter and Fireflies. https://meetily.ai
- **核心能力特点**：能力拆解：E6 ASR 精工程：本地优先会议纪要应用：实时采集会议音频，端侧 Whisper/Parakeet 转写与说话人分离，本地 LLM 生成摘要，支持 Ollama 与 OpenAI 兼容端点，音频与转写不出设备、无会议机器人｜吸收路径：🅱
- **开发环境**：cargo（crates.io 包 None） ｜ **版本要求**：Rust ≥1.77（MSRV）（✅实测（仓库 Cargo.toml））
- **运行环境 · 系统平台**：macOS、Linux、Windows、可自托管、CUDA/ROCm（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`pydantic-ai`、`pydantic`、`pandas`、`devtools`、`python-dotenv`、`fastapi`、`uvicorn`、`python-multipart`、`aiosqlite`、`ollama`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 default、meetily-backend、meetily-backend-macos、meeting_app_logs、model-downloader）；镜像含 CUDA 运行时；README 佐证：**Flexible:** Works offline and supports multiple meeting platforms. ｜ **Multi-Platform:** Native apps for Windows and macOS (Apple Silicon). On Linux, build from source.；需源码构建；README 佐证：**Flexible:** Works offline and supports multiple meeting platforms. ｜ **Multi-Platform:** Native apps for Windows and macOS (Apple Silicon). On Linux, build from source.（✅README + ✅实测（Dockerfile） + ✅实测（仓库 compose 文件） + 📘文档）

### 6. faster-whisper

- **仓库**：https://github.com/SYSTRAN/faster-whisper ｜ **许可**：MIT ｜ **星标**：⭐ 27.0k（较 11-20 +164）
- **最近更新**：2026-11-25（24 天前，活跃）
- **状态**：活跃
- **能力点**：E6 ｜ **归属**：E · 内容生成能力
- **项目详情**：Faster Whisper transcription with CTranslate2
- **核心能力特点**：能力拆解：E6 加速｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：>=3.9；依赖约束 nvidia-cudnn-cu12==9.（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、Windows、CUDA/ROCm（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`transformers`、`ctranslate2`、`huggingface_hub`、`tokenizers`、`onnxruntime`、`av`、`tqdm`、`av`、`ctranslate2`、`huggingface-hub`、`onnxruntime`、`tokenizers`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 nvidia/cuda:12.3.2-cudnn9-runtime-ubuntu22.04）；镜像含 CUDA 运行时；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：For reference, here's the time and memory usage that are required to transcribe **13 minutes**（https://www.youtube.com/watch?v=0u7tTptBo9I） of audio using different implementations: ｜ transformers（https://github.com/huggingface/transformers）@v4.46.3（https://github.com/huggingface/transformers/tree/v4.46.3）；PyPI 官方包 faster-whisper 1.2.1（pip/uv 安装）；README 佐证：For reference, here's the time and memory usage that are required to transcribe **13 minutes**（https://www.youtube.com/watch?v=0u7tTptBo9I） of audio using different implementations: ｜ transformers（https://github.com/huggingface/transformers）@v4.46.3（https://github.com/huggingface/transformers/tree/v4.46.3）（✅README + ✅实测（Dockerfile） + ✅实测（PyPI） + ✅实测（仓库 Dockerfile））

### 7. whisperX

- **仓库**：https://github.com/m-bain/whisperX ｜ **许可**：BSD-2-Clause ｜ **星标**：⭐ 25.7k（较 11-20 +182）
- **最近更新**：2026-11-21（28 天前，活跃）
- **状态**：活跃
- **能力点**：E6 ｜ **归属**：E · 内容生成能力
- **项目详情**：WhisperX: Automatic Speech Recognition with Word-level Timestamps (& Diarization)
- **核心能力特点**：能力拆解：E6 对齐+分离｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.10, <3.14；依赖约束 requires<8GB、beam_size=5、batch_size=16（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、Windows、macOS、CUDA/ROCm（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`urls`、`authors`、`license`、`ctranslate2`、`faster-whisper`、`nltk`、`numpy`、`omegaconf`、`pandas`、`pyannote-audio`、`ctranslate2`、`faster-whisper`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：🪶 faster-whisper（https://github.com/guillaumekln/faster-whisper） backend, requires <8GB gpu memory for large-v2 with beam_size=5 ｜ To use WhisperX with GPU acceleration, install the CUDA toolkit 12.8 before WhisperX. Skip this step if using only the CPU.；PyPI 官方包 whisperx 3.8.6（pip/uv 安装）；README 佐证：🪶 faster-whisper（https://github.com/guillaumekln/faster-whisper） backend, requires <8GB gpu memory for large-v2 with beam_size=5 ｜ To use WhisperX with GPU acceleration, install the CUDA toolkit 12.8 before WhisperX. Skip this step if using only the CPU.（✅README + ✅实测（PyPI））

### 8. buzz

- **仓库**：https://github.com/chidiwilliams/buzz ｜ **许可**：MIT ｜ **星标**：⭐ 23.4k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：E6 ｜ **归属**：E · 内容生成能力
- **项目详情**：Buzz transcribes and translates audio offline on your personal computer. Powered by OpenAI's Whisper.
- **核心能力特点**：能力拆解：E6 ASR 精工程：离线语音转写与翻译桌面应用：封装 Whisper 多语言识别，Flatpak/Snap/AppImage 与 PyPI 双安装路径，NVIDIA CUDA 加速，可直接生成字幕文件｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Windows、CUDA/ROCm（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：CUDA/ROCm 加速环境（📘文档）
- **运行环境 · 部署要求**：README 佐证：CUDA acceleration support for Nvidia GPUs ｜ Vulkan acceleration support for Whisper.cpp on most GPUs, including integrated GPUs；README 佐证：CUDA acceleration support for Nvidia GPUs ｜ Vulkan acceleration support for Whisper.cpp on most GPUs, including integrated GPUs（✅README）

### 9. FunASR

- **仓库**：https://github.com/modelscope/FunASR ｜ **许可**：MIT ｜ **星标**：⭐ 21.1k（较 11-20 +62）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：E6 ｜ **归属**：E · 内容生成能力
- **项目详情**：Open-source speech recognition toolkit for training, inference, streaming ASR, VAD, punctuation, speaker diarization pipelines, and OpenAI-compatible/MCP serving.
- **核心能力特点**：能力拆解：E6 中文｜吸收路径：🅰🇨🇳
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.10–3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、服务端、MCP 服务端、CUDA/ROCm（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics））
- **运行环境 · 依赖项**：`PyYAML`、`hydra-core`、`kaldiio`、`omegaconf`、`rapidfuzz`、`scipy`、`soundfile`、`threadpoolctl`、CUDA/ROCm 加速环境（✅实测（PyPI requires_dist） + 📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 funasr-api、funasr-cache、funasr-moss-api、funasr-moss-cache）；镜像含 CUDA 运行时；README 佐证：pip install torch torchaudio ｜ pip install funasr；PyPI 官方包 funasr 1.4.29（pip/uv 安装）；README 佐证：pip install torch torchaudio ｜ pip install funasr（✅README + ✅实测（Dockerfile） + ✅实测（PyPI） + ✅实测（仓库 compose 文件））

### 10. LivePortrait

- **仓库**：https://github.com/KlingAIResearch/LivePortrait ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 19.6k（较 11-20 +57）
- **最近更新**：2026-06-01（201 天前，停更风险）
- **状态**：改名→KlingAIResearch/LivePortrait（原 KwaiVGI/LivePortrait） ｜ 停更201天
- **能力点**：E7 ｜ **归属**：E · 内容生成能力
- **项目详情**：Bring portraits to life!
- **核心能力特点**：能力拆解：E7 人像动画｜吸收路径：🅱🇨🇳
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python ≥3.9（参考下限）；依赖约束 python=3.10、torch==1.10.1、torchvision==0.11.2（✅README（依赖版本约束））
- **运行环境 · 系统平台**：Windows、macOS、Linux、CUDA/ROCm（📘文档）
- **运行环境 · 依赖项**：`onnxruntime-gpu`、`transformers`、`numpy`、`pyyaml`、`opencv-python`、`scipy`、`imageio`、`lmdb`、`tqdm`、`rich`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：**2024/07/17**: 🍎 We support macOS with Apple Silicon, modified from jeethu（https://github.com/jeethu）'s PR #143（https://github.com/KlingTeam/LivePortrait/pull/143）. ｜ **2024/07/09**: 🤗 We released the HuggingFace Space（https://huggingface.co/spaces/KlingTeam/LivePortrait）, thanks to the HF team and Gradio（https://github.com/gradio-app/gradio）!；README 佐证：**2024/07/17**: 🍎 We support macOS with Apple Silicon, modified from jeethu（https://github.com/jeethu）'s PR #143（https://github.com/KlingTeam/LivePortrait/pull/143）. ｜ **2024/07/09**: 🤗 We released the HuggingFace Space（https://huggingface.co/spaces/KlingTeam/LivePortrait）, thanks to the HF team and Gradio（https://github.com/gradio-app/gradio）!（✅README）

### 11. NeMo

- **仓库**：https://github.com/NVIDIA-NeMo/Speech ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 18.8k（较 11-20 +25）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：改名→NVIDIA-NeMo/Speech（原 NVIDIA/NeMo）
- **能力点**：E6 J3 ｜ **归属**：E · 内容生成能力
- **项目详情**：A scalable generative AI framework built for researchers and developers working on Large Language Models, Multimodal, and Speech AI (Automatic Speech Recognition and Text-to-Speech)
- **核心能力特点**：能力拆解：E6/J3 训练+ASR工具箱｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.12（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、跨平台（OS Independent）、CUDA/ROCm、容器化（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（仓库 pyproject.toml 平台分类器） + 📘文档）
- **运行环境 · 依赖项**：`dynamic`、`license`、`authors`、`maintainers`、`keywords`、`classifiers`、`aistore`、`huggingface_hub`、`numba ; platform_system`、`,`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 ${BASE_IMAGE}）；镜像含 CUDA 运行时；README 佐证：Checkout our HuggingFace🤗 collection（https://huggingface.co/collections/nvidia/nemotron-speech） for the latest open ｜ 2026-10: Nemotron 3.5 Transcribe（https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Transcribe-30B-A4B）；PyPI 官方包 speech 0.5.2（pip/uv 安装）；README 佐证：Checkout our HuggingFace🤗 collection（https://huggingface.co/collections/nvidia/nemotron-speech） for the latest open ｜ 2026-10: Nemotron 3.5 Transcribe（https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Transcribe-30B-A4B）（✅README + ✅实测（Dockerfile） + ✅实测（PyPI） + ✅实测（仓库 Dockerfile））

### 12. HeyGem.ai

- **仓库**：https://github.com/duixcom/Duix-Avatar ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 16.5k（较 11-20 +57）
- **最近更新**：2026-04-21（242 天前，停更风险）
- **状态**：改名→duixcom/Duix-Avatar（原 GuijiAI/HeyGem.ai） ｜ 停更242天
- **能力点**：E7 ｜ **归属**：E · 内容生成能力
- **项目详情**：🚀 Truly open-source AI avatar(digital human) toolkit for offline video generation and digital human cloning.
- **核心能力特点**：能力拆解：E7 离线数字人｜吸收路径：🅱🇨🇳
- **开发环境**：Make / CMake + C 编译器 ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Windows、Linux、容器化、CUDA/ROCm（📘文档）
- **运行环境 · 依赖项**：`@electron-toolkit/preload@^3.0.1`、`@electron-toolkit/utils@^3.0.0`、`axios@^1.7.7`、`better-sqlite3@^11.5.0`、`dayjs@^1.11.13`、`electron-log@^5.2.2`、`electron-updater@^6.1.7`、`fluent-ffmpeg@^2.1.3`、`lodash-es@^4.17.21`、`pinia@^2.2.6`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 ai_network、duix-avatar-asr、duix-avatar-gen-video、duix-avatar-tts）；README 佐证：Duix.Avatar support two deployment modes：Windows / Ubuntu 22.04 Installation ｜ Mode 1：Windows Installation；README 佐证：Duix.Avatar support two deployment modes：Windows / Ubuntu 22.04 Installation ｜ Mode 1：Windows Installation（✅README + ✅实测（仓库 compose 文件））

### 13. SadTalker

- **仓库**：https://github.com/OpenTalker/SadTalker ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 14.2k
- **最近更新**：2024-06-26（906 天前，停更风险）
- **状态**：停更906天
- **能力点**：E7 ｜ **归属**：E · 内容生成能力
- **项目详情**：[CVPR 2023] SadTalker：Learning Realistic 3D Motion Coefficients for Stylized Audio-Driven Single Image Talking Face Animation
- **核心能力特点**：能力拆解：E7 对口型/数字人：音频驱动说话头像：输入单张人像与语音即可生成带口型与头部动作的视频，并提供局部增强与人脸修复补丁。（⚠️ 2024-06 后停更）｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 14. FluidVoice

- **仓库**：https://github.com/altic-dev/FluidVoice ｜ **许可**：GPL-3.0 ｜ **星标**：⭐ 13.6k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：E6 ｜ **归属**：E · 内容生成能力
- **项目详情**：Fastest and only macOS Dictation app with on-device STT and custom trained AI enhancement model. Windows, iOS testflight! Android, Linux waitlist open! A local Wispr Flow alternative. Follow https://x.com/fluidvoiceapp for more
- **核心能力特点**：能力拆解：E6 ASR 精工程：macOS 听写应用：端侧 Fluid Speech 模型转写，本地 Fluid Intelligence 清理填充词、修正口误并排版，支持会议转写与 Qwen3 ASR 备选，Apple Silicon 专属加速｜吸收路径：🅱
- **开发环境**：SwiftPM / Xcode ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux、iOS、macOS、Windows、Android、CUDA/ROCm（✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：CUDA/ROCm 加速环境（📘文档）
- **运行环境 · 部署要求**：README 佐证：This repository is the **macOS app**, open source under GPLv3. FluidVoice is also available on other devices through the betas below. ｜ Platform | Status | Download or join |；需配置 API Key/环境变量；README 佐证：This repository is the **macOS app**, open source under GPLv3. FluidVoice is also available on other devices through the betas below. ｜ Platform | Status | Download or join |（✅README + 📘文档）

### 15. Wav2Lip

- **仓库**：https://github.com/Rudrabha/Wav2Lip ｜ **许可**：未检出 ｜ **星标**：⭐ 13.3k
- **最近更新**：2025-06-22（545 天前，停更风险）
- **状态**：停更545天
- **能力点**：E7 ｜ **归属**：E · 内容生成能力
- **项目详情**：This repository contains the codes of "A Lip Sync Expert Is All You Need for Speech to Lip Generation In the Wild", published at ACM Multimedia 2020. For HD commercial model, please try out Sync Labs
- **核心能力特点**：能力拆解：E7 对口型/数字人：对口型论文官方实现：音频驱动视频唇形同步，适用于任意身份、语言与 CGI 脸，完整训练/推理代码与预训练权重，附评测基准与 Colab 教程（⚠️ 2025-06 后停更）｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：`librosa`、`numpy`、`opencv-contrib-python`、`opencv-python`、`torch`、`torchvision`、`tqdm`、`numba`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：Create your API Key ｜ Create your API key from the Dashboard（https://sync.so/keys）. You will use this key to securely access the Sync API.；需配置 API Key/环境变量；README 佐证：Create your API Key ｜ Create your API key from the Dashboard（https://sync.so/keys）. You will use this key to securely access the Sync API.（✅README + 📘文档）

### 16. openwhispr

- **仓库**：https://github.com/OpenWhispr/openwhispr ｜ **许可**：MIT ｜ **星标**：⭐ 13.2k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：E6 ｜ **归属**：E · 内容生成能力
- **项目详情**：Voice-to-text dictation app with local (Nvidia Parakeet/Whisper) and cloud models (BYOK). Privacy-first and available cross-platform.
- **核心能力特点**：能力拆解：E6 ASR 精工程：跨平台听写与会议转写应用：本地 Ribbon/Whisper/Parakeet 模型或自带 Key 的云端，全局热键听写自动粘贴、本地说话人分离与语义笔记，提供公共 API 与 MCP 服务接入代理｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：macOS、Linux、Windows、ROS、跨平台、NVIDIA GPU、CUDA/ROCm（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：CUDA/ROCm 加速环境（📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 node:24-bookworm）；README 佐证：Privacy-first voice-to-text dictation with AI agents, meeting transcription, and notes. Cross-platform for macOS, Windows, and Linux. ｜ On macOS or x86_64 Linux, you can also install the community-maintained Homebrew cask（https://formulae.brew.sh/cask/openwhispr）:；需配置 API Key/环境变量；README 佐证：Privacy-first voice-to-text dictation with AI agents, meeting transcription, and notes. Cross-platform for macOS, Windows, and Linux. ｜ On macOS or x86_64 Linux, you can also install the community-maintained Homebrew cask（https://formulae.brew.sh/cask/openwhispr）:（✅README + ✅实测（仓库 Dockerfile） + 📘文档）

### 17. PaddleSpeech

- **仓库**：https://github.com/PaddlePaddle/PaddleSpeech ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 12.7k
- **最近更新**：2026-08-12（129 天前）
- **状态**：活跃
- **能力点**：E3 E6 ｜ **归属**：E · 内容生成能力
- **项目详情**：Easy-to-use Speech Toolkit including Self-Supervised Learning model, SOTA/Streaming ASR with punctuation, Streaming TTS with text frontend, Speaker Verification System, End-to-End Speech Translation and Keyword Spotting. Won NAACL2022 Best Demo Award.
- **核心能力特点**：能力拆解：E6 ASR 精工程：飞桨语音工具包：流式 ASR/TTS、说话人验证、关键词唤醒、语音翻译与标点恢复，含中文文本正则化与多音字注音前端，提供 CLI、Server 与流式服务部署，覆盖训练推理全流程 / E3 流式低延迟 TTS｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python ≥3.9（参考下限）；依赖约束 python>=3.8、paddlepaddle==2.4.1、paddlepaddle==0.0.0（✅README（依赖版本约束））
- **运行环境 · 系统平台**：Linux、Windows、macOS、Android（✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`websocket-client`、`diskcache`、`fastapi`、`librosa`、`numpy`、`pydantic`、`pymilvus`、`pymysql`、`python-multipart`、`soundfile`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 app_net、etcd、minio、mysql、standalone）；镜像含 CUDA 运行时；README 佐证：For more synthesized audios, please refer to PaddleSpeech Text-to-Speech samples（https://paddlespeech.readthedocs.io/en/latest/tts/demo.html）. ｜ 🎉 2023.03.07: Add TTS ARM Linux C++ Demo (with C++ Chinese Text Frontend)（./demos/TTSArmLinux）.；README 佐证：For more synthesized audios, please refer to PaddleSpeech Text-to-Speech samples（https://paddlespeech.readthedocs.io/en/latest/tts/demo.html）. ｜ 🎉 2023.03.07: Add TTS ARM Linux C++ Demo (with C++ Chinese Text Frontend)（./demos/TTSArmLinux）.（✅README + ✅实测（Dockerfile） + ✅实测（仓库 compose 文件））

### 18. speechbrain

- **仓库**：https://github.com/speechbrain/speechbrain ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 12.0k
- **最近更新**：2026-11-25（24 天前，活跃）
- **状态**：活跃
- **能力点**：E6 ｜ **归属**：E · 内容生成能力
- **项目详情**：A PyTorch-based Speech Toolkit
- **核心能力特点**：能力拆解：E6 ASR 精工程：基于 PyTorch 的语音研究工具包：40 余数据集 200 余份训练配方，覆盖语音识别、说话人分离、增强与分离，可微调 Whisper/Wav2Vec2 等预训练模型，三行代码完成推理｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.8.1（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`dynamic`、`license`、`authors`、`classifiers`、`keywords`、`hyperpyyaml`、`joblib`、`numpy`、`packaging`、`requests`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：Access over 100 pretrained models hosted on HuggingFace（https://huggingface.co/speechbrain）. ｜ pip install speechbrain；README 佐证：Access over 100 pretrained models hosted on HuggingFace（https://huggingface.co/speechbrain）. ｜ pip install speechbrain（✅README）

### 19. seamless_communication

- **仓库**：https://github.com/facebookresearch/seamless_communication ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 11.9k
- **最近更新**：2026-12-07（12 天前，活跃）
- **状态**：活跃
- **能力点**：E3 E6 ｜ **归属**：E · 内容生成能力
- **项目详情**：Foundational Models for State-of-the-Art Speech and Text Translation
- **核心能力特点**：能力拆解：E6 ASR 精工程：多语种语音翻译模型家族：一次模型覆盖语音转语音、语音转文本、文本转语音与识别，支持近百种语言。 / E3 流式低延迟 TTS｜吸收路径：🅱
- **开发环境**：Jupyter / Python 内核 ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Linux（📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：To learn more about SeamlessExpressive models, visit the SeamlessExpressive README（docs/expressive/README.md） or 🤗 Model Card（https://huggingface.co/facebook/seamless-expressive） ｜ To learn more about SeamlessStreaming models, visit the SeamlessStreaming README（docs/streaming/README.md） or 🤗 Model Card（https://huggingface.co/facebook/seamless-streaming）；README 佐证：To learn more about SeamlessExpressive models, visit the SeamlessExpressive README（docs/expressive/README.md） or 🤗 Model Card（https://huggingface.co/facebook/seamless-expressive） ｜ To learn more about SeamlessStreaming models, visit the SeamlessStreaming README（docs/streaming/README.md） or 🤗 Model Card（https://huggingface.co/facebook/seamless-streaming）（✅README）

### 20. WhisperLiveKit

- **仓库**：https://github.com/QuentinFuxa/WhisperLiveKit ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 11.4k
- **最近更新**：2026-12-08（11 天前，活跃）
- **状态**：活跃
- **能力点**：E6 F13 ｜ **归属**：E · 内容生成能力
- **项目详情**：Real-time, local speech-to-text with streaming ASR, speaker diarization, translation, and OpenAI/Deepgram-compatible APIs.
- **核心能力特点**：能力拆解：E6 ASR 精工程：自托管实时流式转写服务端：SimulWhisper/LocalAgreement 低延迟策略、Sortformer 实时说话人分离与同声翻译，暴露 OpenAI/Deepgram 兼容 API 与 MCP 工具，可作语音代理的转写层 / F13 实时语音 Agent 框架｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.11–3.13（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、浏览器/Web、macOS、CUDA/ROCm（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：CUDA/ROCm 加速环境（📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 debian:bookworm-slim、ghcr.io/astral-sh/uv:0.13.10）；镜像含 CUDA 运行时；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：<a href="https://huggingface.co/qfuxa/qwen3-asr-0.6b-streaming"> ｜ pip install whisperlivekit；README 佐证：<a href="https://huggingface.co/qfuxa/qwen3-asr-0.6b-streaming"> ｜ pip install whisperlivekit（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 21. LiveTalking

- **仓库**：https://github.com/lipku/LiveTalking ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 11.2k（较 11-20 +756）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：E7 F13 ｜ **归属**：E · 内容生成能力
- **项目详情**：Real time interactive streaming digital human
- **核心能力特点**：能力拆解：E7/F13 流式直播｜吸收路径：🅱🇨🇳
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python ≥3.9（参考下限）；依赖约束 python=3.12、torch==2.9.1、torchvision==0.24.1（✅README（依赖版本约束））
- **运行环境 · 系统平台**：Windows、Linux、CUDA/ROCm（📘文档）
- **运行环境 · 依赖项**：`python-dotenv`、`pyyaml`、`numpy`、`tqdm`、`scipy`、`resampy`、`soundfile`、`einops`、`transformers`、`edge_tts`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 $BASE_IMAGE）；镜像含 CUDA 运行时；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：已在 Ubuntu 22.04、Python 3.12、PyTorch 2.9.1、CUDA 12.8 测试通过。 ｜ conda create -n livetalking python=3.12；README 佐证：已在 Ubuntu 22.04、Python 3.12、PyTorch 2.9.1、CUDA 12.8 测试通过。 ｜ conda create -n livetalking python=3.12（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 22. pyannote-audio

- **仓库**：https://github.com/pyannote/pyannote-audio ｜ **许可**：MIT ｜ **星标**：⭐ 10.8k（较 11-20 +32）
- **最近更新**：2026-11-24（25 天前，活跃）
- **状态**：活跃
- **能力点**：E6 ｜ **归属**：E · 内容生成能力
- **项目详情**：Neural building blocks for speaker diarization: speech activity detection, speaker change detection, overlapped speech detection, speaker embedding
- **核心能力特点**：能力拆解：E6 说话人分离｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 hatchling ｜ **版本要求**：>=3.11（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`authors`、`dynamic`、`asteroid-filterbanks`、`einops`、`huggingface-hub`、`lightning`、`opentelemetry-api`、`opentelemetry-sdk`、`opentelemetry-exporter-otlp`、`pyannote-core`、`asteroid-filterbanks`、`einops`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：:hugs: pretrained pipelines（https://hf.co/models?other=pyannote-audio-pipeline） (and models（https://hf.co/models?other=pyannote-audio-model）) on :hugs: model hub（https://huggingface.co/pyannote） ｜ :zap: multi-GPU training with pytorch-lightning（https://pytorchlightning.ai/）；PyPI 官方包 pyannote-audio 4.1.1（pip/uv 安装）；需配置 API Key/环境变量；README 佐证：:hugs: pretrained pipelines（https://hf.co/models?other=pyannote-audio-pipeline） (and models（https://hf.co/models?other=pyannote-audio-model）) on :hugs: model hub（https://huggingface.co/pyannote） ｜ :zap: multi-GPU training with pytorch-lightning（https://pytorchlightning.ai/）（✅README + ✅实测（PyPI） + 📘文档）

### 23. Whisper (Const-me)

- **仓库**：https://github.com/Const-me/Whisper ｜ **许可**：MPL-2.0 ｜ **星标**：⭐ 10.7k
- **最近更新**：2026-09-22（88 天前）
- **状态**：活跃
- **能力点**：E6 ｜ **归属**：E · 内容生成能力
- **项目详情**：High-performance GPGPU inference of OpenAI's Whisper automatic speech recognition (ASR) model
- **核心能力特点**：能力拆解：E6 ASR 精工程：Whisper 的 Windows GPGPU 推理实现：DirectCompute 计算着色器、半精度混合、内置 VAD 与 COM 接口，附 WhisperDesktop 程序与 NuGet 封装，仅数百 KB 动态库无运行时依赖｜吸收路径：🅱
- **开发环境**：CMake + C++ 编译器 ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Windows（📘文档）
- **运行环境 · 依赖项**：CUDA/ROCm 加速环境（📘文档）
- **运行环境 · 部署要求**：README 佐证：and supports inference on the Voxtral Mini 4B Realtime（https://huggingface.co/mistralai/Voxtral-Mini-4B-Realtime-2602） model. ｜ This project is a Windows port of the whisper.cpp（https://github.com/ggerganov/whisper.cpp） implementation.<br/>；README 佐证：and supports inference on the Voxtral Mini 4B Realtime（https://huggingface.co/mistralai/Voxtral-Mini-4B-Realtime-2602） model. ｜ This project is a Windows port of the whisper.cpp（https://github.com/ggerganov/whisper.cpp） implementation.<br/>（✅README）

### 24. espnet

- **仓库**：https://github.com/espnet/espnet ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 10.0k
- **最近更新**：2026-12-17（2 天前，活跃）
- **状态**：活跃
- **能力点**：E3 E6 ｜ **归属**：E · 内容生成能力
- **项目详情**：End-to-End Speech Processing Toolkit
- **核心能力特点**：能力拆解：E6 ASR 精工程：端到端语音处理工具箱：覆盖识别、合成、翻译、增强、说话人分离与语音理解等任务，提供可复现的实验配方。 / E3 流式低延迟 TTS｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 25. SenseVoice

- **仓库**：https://github.com/QwenAudio/SenseVoice ｜ **许可**：MIT ｜ **星标**：⭐ 9.8k（较 11-20 +34）
- **最近更新**：2026-09-30（80 天前）
- **状态**：改名→QwenAudio/SenseVoice（原 FunAudioLLM/SenseVoice）
- **能力点**：E6 ｜ **归属**：E · 内容生成能力
- **项目详情**：Open-source SenseVoiceSmall model for Mandarin, Cantonese, English, Japanese, and Korean ASR, language ID, emotion recognition, and audio event detection.
- **核心能力特点**：能力拆解：E6 情感ASR｜吸收路径：🅰🇨🇳
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.12；依赖约束 funasr>=1.3.26（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、ROS、Windows、容器化（✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`torch`、`torchaudio`、`modelscope`、`huggingface`、`huggingface_hub`、`funasr`、`numpy`、`gradio`、`fastapi`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 sensevoice、sensevoice-models）；镜像含 CUDA 运行时；README 佐证：modelscope（https://www.modelscope.cn/models/iic/SenseVoiceSmall）, huggingface（https://huggingface.co/FunAudioLLM/SenseVoiceSmall）, paper（https://arxiv.org/abs/2407.04051） ｜ modelscope demo（https://www.modelscope.cn/studios/iic/SenseVoice）, huggingface space（https://huggingface.co/spaces/FunAudioLLM/SenseVoice）；README 佐证：modelscope（https://www.modelscope.cn/models/iic/SenseVoiceSmall）, huggingface（https://huggingface.co/FunAudioLLM/SenseVoiceSmall）, paper（https://arxiv.org/abs/2407.04051） ｜ modelscope demo（https://www.modelscope.cn/studios/iic/SenseVoice）, huggingface space（https://huggingface.co/spaces/FunAudioLLM/SenseVoice）（✅README + ✅实测（Dockerfile） + ✅实测（仓库 compose 文件））

### 26. InfiniteTalk

- **仓库**：https://github.com/MeiGen-AI/InfiniteTalk ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 8.5k
- **最近更新**：2026-05-22（211 天前，停更风险）
- **状态**：停更211天
- **能力点**：E2 E7 ｜ **归属**：E · 内容生成能力
- **项目详情**：​​Unlimited-length talking video generation​​ that supports image-to-video and video-to-video generation
- **核心能力特点**：能力拆解：E7 对口型/数字人：音频驱动无限时长说话人视频生成：稀疏帧配音同时同步唇形、头动、姿态与表情，支持图生视频与视频续写，提供 Gradio/ComfyUI 分支、int8 量化与低显存运行 / E2 低显存视频生成｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python ≥3.9（参考下限）；依赖约束 python=3.10、torch==2.4.1、torchvision==0.19.1（✅README（依赖版本约束））
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：1. Create a conda environment and install pytorch, xformers ｜ conda create -n multitalk python=3.10；README 佐证：1. Create a conda environment and install pytorch, xformers ｜ conda create -n multitalk python=3.10（✅README）

### 27. duix.ai

- **仓库**：https://github.com/duixcom/Duix-Mobile ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 8.4k（较 11-20 +18）
- **最近更新**：2026-08-05（136 天前）
- **状态**：改名→duixcom/Duix-Mobile（原 GuijiAI/duix.ai）
- **能力点**：E7 ｜ **归属**：E · 内容生成能力
- **项目详情**：🚀 The best real-time interactive AI avatar(digital human) with on-premise deployment and <1.5 s latency.
- **核心能力特点**：能力拆解：E7 SDK｜吸收路径：🅰🇨🇳
- **开发环境**：CMake + C++ 编译器 ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Android、iOS（📘文档）
- **运行环境 · 依赖项**：`androidx.core:core-ktx:1.12.0`、`androidx.appcompat:appcompat:1.2.0`、`com.google.android.material:material:1.4.0`、`androidx.constraintlayout:constraintlayout:2.1.1`、`androidx.activity:activity:1.3.0`、`androidx.fragment:fragment:1.3.0`、`com.github.bumptech.glide:glide:4.12.0`、`com.squareup.okhttp3:okhttp:4.10.0`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：📱 Cross-platform support: iOS / Android / Tablet / Automotive / VR / IoT / Large Screen Interaction, etc.** ｜ 🤩 Application Scenarios；README 佐证：📱 Cross-platform support: iOS / Android / Tablet / Automotive / VR / IoT / Large Screen Interaction, etc.** ｜ 🤩 Application Scenarios（✅README）

### 28. MuseTalk

- **仓库**：https://github.com/TMElyralab/MuseTalk ｜ **许可**：MIT ｜ **星标**：⭐ 7.0k（较 11-20 +60）
- **最近更新**：2026-11-19（30 天前，活跃）
- **状态**：活跃
- **能力点**：E7 ｜ **归属**：E · 内容生成能力
- **项目详情**：MuseTalk: Real-Time High Quality Lip Synchorization with Latent Space Inpainting
- **核心能力特点**：能力拆解：E7 实时对口型｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python ≥3.9（参考下限）；依赖约束 python==3.10、torch==2.0.1、torchvision==0.15.2（✅README（依赖版本约束））
- **运行环境 · 系统平台**：Windows、Linux、CUDA/ROCm（📘文档）
- **运行环境 · 依赖项**：`diffusers`、`accelerate`、`numpy`、`tensorflow`、`tensorboard`、`opencv-python`、`soundfile`、`transformers`、`huggingface_hub`、`librosa`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：The inference codes, training codes and model weights of MuseTalk 1.5 are all available now!** 🚀 ｜ We recommend Python 3.10 and CUDA 11.7. Set up your environment as follows:；README 佐证：The inference codes, training codes and model weights of MuseTalk 1.5 are all available now!** 🚀 ｜ We recommend Python 3.10 and CUDA 11.7. Set up your environment as follows:（✅README）

### 29. LatentSync

- **仓库**：https://github.com/bytedance/LatentSync ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 6.4k
- **最近更新**：2025-06-20（547 天前，停更风险）
- **状态**：停更547天
- **能力点**：E2 E7 ｜ **归属**：E · 内容生成能力
- **项目详情**：Taming Stable Diffusion for Lip Sync!
- **核心能力特点**：能力拆解：E7 对口型/数字人：字节跳动对口型方案：音频条件隐式扩散直接生成唇形、无中间运动表征，Whisper 音频嵌入经交叉注意力注入 U-Net，开源数据处理与训练全管线，推理最低 8GB 显存 / E2 低显存视频生成（⚠️ 2025-06 后停更）｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：Or you can download latentsync_unet.pt and tiny.pt manually from our HuggingFace repo（https://huggingface.co/ByteDance/LatentSync-1.6） ｜ huggingface-cli download ByteDance/LatentSync-1.6 stable_syncnet.pt --local-dir checkpoints；README 佐证：Or you can download latentsync_unet.pt and tiny.pt manually from our HuggingFace repo（https://huggingface.co/ByteDance/LatentSync-1.6） ｜ huggingface-cli download ByteDance/LatentSync-1.6 stable_syncnet.pt --local-dir checkpoints（✅README）

### 30. DeepFilterNet

- **仓库**：https://github.com/Rikorose/DeepFilterNet ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 5.1k（较 11-20 +56）
- **最近更新**：2026-11-06（43 天前）
- **状态**：活跃
- **能力点**：E6 ｜ **归属**：E · 内容生成能力
- **项目详情**：Noise supression using deep filtering
- **核心能力特点**：能力拆解：E6 语音降噪｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.9–3.10（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Windows、macOS（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`appdirs`、`deepfilterlib`、`loguru`、`numpy`、`packaging`、`requests`、`sympy`、CUDA/ROCm 加速环境（✅实测（PyPI requires_dist） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：To run the demo (linux only) use: ｜ Demo: https://huggingface.co/spaces/hshr/DeepFilterNet2；PyPI 官方包 deepfilternet 0.5.6（pip/uv 安装）；README 佐证：To run the demo (linux only) use: ｜ Demo: https://huggingface.co/spaces/hshr/DeepFilterNet2（✅README + ✅实测（PyPI））

### 31. ClearerVoice-Studio

- **仓库**：https://github.com/modelscope/ClearerVoice-Studio ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 4.7k
- **最近更新**：2025-08-14（492 天前，停更风险）
- **状态**：停更492天
- **能力点**：E6 ｜ **归属**：E · 内容生成能力
- **项目详情**：An AI-Powered Speech Processing Toolkit and Open Source SOTA Pretrained Models, Supporting Speech Enhancement, Separation, and Target Speaker Extraction, etc.
- **核心能力特点**：能力拆解：E6 ASR 精工程：语音增强工具包：做降噪、分离、超分与目标说话人提取，附预训练模型与评测指标，可作识别前处理。（⚠️ 2025-08 后停更）｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：**Comprehensive Features:** Combines advanced algorithms for multiple speech processing tasks in one platform.；README 佐证：**Comprehensive Features:** Combines advanced algorithms for multiple speech processing tasks in one platform.（✅README）

### 32. EchoMimic

- **仓库**：https://github.com/antgroup/echomimic ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 4.3k（较 11-20 +1）
- **最近更新**：2026-11-17（32 天前）
- **状态**：改名→antgroup/echomimic（原 BadToBest/EchoMimic）
- **能力点**：E7 ｜ **归属**：E · 内容生成能力
- **项目详情**：[AAAI 2025] EchoMimic: Lifelike Audio-Driven Portrait Animations through Editable Landmark Conditioning
- **核心能力特点**：能力拆解：E7｜吸收路径：🅱
- **开发环境**：pip / uv / conda（PyPI 包 `echomimic`） ｜ **版本要求**：依赖约束 python=3.8（✅README（依赖版本约束））
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：`torch`、`torchvision`、`torchaudio`、`mediapipe`、`transformers`、`diffusers`、`torchmetrics`、`torchtyping`、`tqdm`、`ffmpeg-python`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：Tested GPUs: A100(80G) / RTX4090D (24G) / V100(16G) ｜ Create conda environment (Recommended):；PyPI 官方包 echomimic 0.0.1.dev0（pip/uv 安装）；README 佐证：Tested GPUs: A100(80G) / RTX4090D (24G) / V100(16G) ｜ Create conda environment (Recommended):（✅README + ✅实测（PyPI））

### 33. Linly-Talker

- **仓库**：https://github.com/Kedreamix/Linly-Talker ｜ **许可**：MIT ｜ **星标**：⭐ 3.5k
- **最近更新**：2026-02-10（312 天前，停更风险）
- **状态**：停更312天
- **能力点**：E7 ｜ **归属**：E · 内容生成能力
- **项目详情**：Digital Avatar Conversational System - Linly-Talker. 😄✨ Linly-Talker is an intelligent AI system that combines large language models (LLMs) with visual models to create a novel human-AI interaction method. 🤝🤖 It integrates various technologies like Whisper, Linly, Microsoft Speech Services, and SadTalker talking head g…
- **核心能力特点**：能力拆解：E7 全流程整合｜吸收路径：🅳🇨🇳
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python ≥3.9（参考下限）；依赖约束 python=3.10、pytorch==2.4.1、torchvision==0.19.1（✅README（依赖版本约束））
- **运行环境 · 系统平台**：Windows、CUDA/ROCm（📘文档）
- **运行环境 · 依赖项**：`fastapi`、`requests`、`numpy`、`face_alignment`、`imageio`、`imageio-ffmpeg`、`librosa`、`numba`、`zhconv`、`resampy`、`OmniSenseVoice`、`funasr`（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：Perfect for building AI assistants, digital human receptionists, interactive guides, or live Q&A scenarios. ｜ Windows All-in-One Package（https://pan.quark.cn/s/cc8f19c45a15）；浏览器端使用；README 佐证：Perfect for building AI assistants, digital human receptionists, interactive guides, or live Q&A scenarios. ｜ Windows All-in-One Package（https://pan.quark.cn/s/cc8f19c45a15）（✅README + 📘文档）

<a id="grp-doc3d"></a>
## 3D 生成、版面翻译与字幕工程（46 项）

> 非「像素级生成」的三类输出：3D 资产生成、保版面的文档翻译与字幕对齐。对应《能力索引》**能力编号 E9 3D 资产生成、E10 版面保持翻译、E12 字幕工程**。**选型要点**：3D 单图生成看 TRELLIS / TripoSR / Hunyuan3D；PDF 保版式翻译看 PDFMathTranslate；字幕对齐用 whisperX / stable-ts / VideoCaptioner。

### 1. PDFMathTranslate

- **仓库**：https://github.com/PDFMathTranslate/PDFMathTranslate ｜ **许可**：AGPL-3.0 ｜ **星标**：⭐ 38.7k（较 11-20 +147）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：改名→PDFMathTranslate/PDFMathTranslate（原 Byaidu/PDFMathTranslate）
- **能力点**：E10 ｜ **归属**：E · 内容生成能力
- **项目详情**：[EMNLP 2025 Demo] PDF scientific paper translation with preserved formats - 基于 AI 完整保留排版的 PDF 文档全文双语翻译，支持 Google/DeepL/Ollama/OpenAI 等服务，提供 CLI/GUI/MCP/Docker/Zotero
- **核心能力特点**：能力拆解：E10 双语PDF｜吸收路径：🅰🇨🇳
- **开发环境**：pip / uv / conda（Python 包），构建后端 hatchling ｜ **版本要求**：>=3.11,<3.13；依赖约束 summary>3.2.4（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、Windows、macOS、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`authors`、`classifiers`、`requests`、`googletrans`、`pymupdf`、`tqdm`、`tenacity`、`numpy`、`ollama`、`xinference-client`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 pdf2zh）；README 佐证：<sup>Available for macOS, Linux and Windows</sup> ｜ <a href="https://huggingface.co/spaces/reycn/PDFMathTranslate-Docker">；README 佐证：<sup>Available for macOS, Linux and Windows</sup> ｜ <a href="https://huggingface.co/spaces/reycn/PDFMathTranslate-Docker">（✅README + ✅实测（仓库 compose 文件））

### 2. openai-translator

- **仓库**：https://github.com/nextai-translator/nextai-translator ｜ **许可**：AGPL-3.0 ｜ **星标**：⭐ 25.1k（较 11-20 +18）
- **最近更新**：2026-11-25（24 天前，活跃）
- **状态**：改名→nextai-translator/nextai-translator（原 openai-translator/openai-translator）
- **能力点**：E10 ｜ **归属**：E · 内容生成能力
- **项目详情**：基于 ChatGPT API 的划词翻译浏览器插件和跨平台桌面端应用 - Browser extension and cross-platform desktop application for translation based on ChatGPT API.
- **核心能力特点**：能力拆解：E10 划词翻译｜吸收路径：🅳🇨🇳
- **开发环境**：cargo（crates.io 包） ｜ **版本要求**：Rust ≥1.90（MSRV）（✅实测（仓库 Cargo.toml rust-version））
- **运行环境 · 系统平台**：Linux、Windows、macOS、浏览器/Web（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`@aptabase/tauri@^0.4.1`、`@floating-ui/dom@^1.5.1`、`@sentry/react@^7.61.0`、`@tauri-apps/api@^2.12.0`、`@tauri-apps/plugin-autostart@^2.5.0`、`@tauri-apps/plugin-fs@^2.4.2`、`@tauri-apps/plugin-global-shortcut@^2.3.0`、`@tauri-apps/plugin-http@^2.5.2`、`@tauri-apps/plugin-notification@^2.3.1`、`@tauri-apps/plugin-process@^2.3.0`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：What began as a Chrome extension has now evolved into a multi-platform desktop app that I am currently developing. ｜ 7. Available on all platforms (Windows, macOS, and Linux) for both browsers and Desktop；需配置 API Key/环境变量；README 佐证：What began as a Chrome extension has now evolved into a multi-platform desktop app that I am currently developing. ｜ 7. Available on all platforms (Windows, macOS, and Linux) for both browsers and Desktop（✅README + 📘文档）

### 3. img2threejs

- **仓库**：https://github.com/img2threejs/img2threejs ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 23.2k
- **最近更新**：2026-12-10（9 天前，活跃）
- **状态**：活跃
- **能力点**：E9 F12 ｜ **归属**：E · 内容生成能力
- **项目详情**：Rebuild the object in a reference image as a code-only, procedural, quality-gated, animation-ready Three.js model. Token-efficient image-to-3D.
- **核心能力特点**：能力拆解：E9 3D 资产生成：参考图转 Three.js 模型的代理流水线：质量门控重建为可动画的 TypeScript 程序化模型，自带轴心/插槽/碰撞运行时层级，另有 Tripo 付费纹理管线，可跑在 Claude Code、Codex 等宿主 / F12 技能包/插件生态｜吸收路径：🅰
- **开发环境**：Node.js + npm/pnpm（npm 包 img2threejs） ｜ **版本要求**：Node.js >=18（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：Linux、浏览器/Web（✅实测（CI 矩阵） + ✅实测（GitHub topics））
- **运行环境 · 依赖项**：`playwright-core`、`three`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：memory. Flag any colour that will not survive tone-mapping. ｜ The scripts run from the skill root and need only Python 3.10+ — nothing to install.；README 佐证：memory. Flag any colour that will not survive tone-mapping. ｜ The scripts run from the skill root and need only Python 3.10+ — nothing to install.（✅README）

### 4. sculta

- **仓库**：https://github.com/wrong-nebula/sculta ｜ **许可**：GPL-3.0 ｜ **星标**：⭐ 20.2k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：B1 E9 ｜ **归属**：E · 内容生成能力
- **项目详情**：A 1.2 MB pure-Rust 3D modeling engine for AI agents, an independent alternative to headless Blender: B-rep modeling, CLI, and MCP server
- **核心能力特点**：能力拆解：E9 3D 资产生成：纯 Rust 无头 3D 建模引擎（替代无头 Blender）：声明式管线语言加语义边面选择器、流形 CSG 布尔、四视图渲染与工程蓝图，1.7MB 二进制提供 CLI/WASM/MCP 服务与 GBNF 约束文法 / B1 MCP 服务端开发｜吸收路径：🅰
- **开发环境**：cargo（crates.io 包 None） ｜ **版本要求**：Rust ≥1.82（MSRV）（✅实测（仓库 Cargo.toml））
- **运行环境 · 系统平台**：Linux、macOS、浏览器/Web（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：CUDA/ROCm 加速环境（📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 rust:1.83-alpine、scratch）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：A ~1.7 MB native / ~0.8 MB WASM pure-Rust headless 3D polyhedral modeling engine built for AI agents — CLI, WASM, and MCP server.** ｜ **Binary / Install Footprint** | 953 MB | **~1.7–1.8 MB** native (**~0.8–0.99 MB** WASM) | **~530× smaller** |；README 佐证：A ~1.7 MB native / ~0.8 MB WASM pure-Rust headless 3D polyhedral modeling engine built for AI agents — CLI, WASM, and MCP server.** ｜ **Binary / Install Footprint** | 953 MB | **~1.7–1.8 MB** native (**~0.8–0.99 MB** WASM) | **~530× smaller** |（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 5. immersive-translate

- **仓库**：https://github.com/immersive-translate/immersive-translate ｜ **许可**：未检出 ｜ **星标**：⭐ 20.0k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：E10 ｜ **归属**：E · 内容生成能力
- **项目详情**：沉浸式双语网页翻译扩展 , 支持输入框翻译， 鼠标悬停翻译， PDF, Epub, 字幕文件, TXT 文件翻译 - Immersive Dual Web Page Translation Extension
- **核心能力特点**：能力拆解：E10 版面保持翻译：沉浸式双语网页翻译浏览器扩展：整页/划词/悬停/输入框翻译，PDF 保留原排版对照阅读，EPUB、字幕、图片漫画皆可译，多翻译引擎可选并支持自定义 API，双语对照交互范式值得借鉴。｜吸收路径：🅱
- **开发环境**：（仓库无语言元数据，以官方仓库声明为准） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 6. pyvideotrans

- **仓库**：https://github.com/jianchang512/pyvideotrans ｜ **许可**：GPL-3.0 ｜ **星标**：⭐ 19.8k（较 11-20 +57）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：E10 ｜ **归属**：E · 内容生成能力
- **项目详情**：Translate the video from one language to another and embed dubbing & subtitles.
- **核心能力特点**：能力拆解：E10 音视频翻译｜吸收路径：🅱🇨🇳
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.10, <3.11（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、Windows、CUDA/ROCm、macOS、容器化（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`absl-py`、`accelerate`、`addict`、`aenum`、`aiofiles`、`aiohappyeyeballs`、`aiohttp`、`aiosignal`、`alibabacloud-alimt20181012`、`alibabacloud-credentials`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 python:3.10-slim）；镜像含 CUDA 运行时；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：Quick Start (Windows Users) ｜ We provide a pre-packaged .exe version for Windows 10/11 users, requiring no Python environment configuration.；浏览器端使用；README 佐证：Quick Start (Windows Users) ｜ We provide a pre-packaged .exe version for Windows 10/11 users, requiring no Python environment configuration.（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile） + 📘文档）

### 7. lingbot-map

- **仓库**：https://github.com/Robbyant/lingbot-map ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 19.6k
- **最近更新**：2026-12-10（9 天前，活跃）
- **状态**：活跃
- **能力点**：E9 ｜ **归属**：E · 内容生成能力
- **项目详情**：[ECCV 2026 Best Paper Award Candidate] LingBot-Map: Geometric Context Transformer for Streaming 3D Reconstruction
- **核心能力特点**：能力拆解：E9 3D 资产生成：流式三维重建基础模型：几何上下文 Transformer 统一坐标定位、稠密几何线索与长程漂移校正，分页 KV 缓存支持约 20 FPS、超万帧长序列稳定推理，附 KITTI/Oxford Spires 评测脚本｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python ≥3.9（参考下限）；依赖约束 python=3.10、torch==2.8.0、torchvision==0.23.0（✅README（依赖版本约束））
- **运行环境 · 系统平台**：CUDA/ROCm（📘文档）
- **运行环境 · 依赖项**：`numpy`、`opencv-python`、`open3d`、`tqdm`、`pyyaml`、`onnxruntime-gpu`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：**https://huggingface.co/spaces/robbyant/lingbot-v2-space** ｜ Performance & Memory（#performance--memory）；README 佐证：**https://huggingface.co/spaces/robbyant/lingbot-v2-space** ｜ Performance & Memory（#performance--memory）（✅README）

### 8. VideoLingo

- **仓库**：https://github.com/Huanshere/VideoLingo ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 19.4k（较 11-20 +87）
- **最近更新**：2026-11-13（36 天前）
- **状态**：活跃
- **能力点**：E12 ｜ **归属**：E · 内容生成能力
- **项目详情**：Netflix-level subtitle cutting, translation, alignment, and even dubbing - one-click fully automated AI video subtitle team | Netflix级字幕切割、翻译、对齐、甚至加上配音，一键全自动视频搬运AI字幕组
- **核心能力特点**：能力拆解：E12 字幕+配音｜吸收路径：🅳🇨🇳
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：>=3.12,<3.13（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、Windows、macOS、容器化（✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`librosa`、`numpy`、`numba`、`openai`、`opencv-python`、`openpyxl`、`pandas`、`pydub`、`static-ffmpeg`、`PyYAML`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 nvidia/cuda:${CUDA_VERSION}-cudnn-runtime-ubuntu24.04）；镜像含 CUDA 运行时；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：VideoLingo supports Windows, macOS (Apple Silicon / Intel), and Linux. ｜ Windows: one-click install 🎉；README 佐证：VideoLingo supports Windows, macOS (Apple Silicon / Intel), and Linux. ｜ Windows: one-click install 🎉（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 9. pot-desktop

- **仓库**：https://github.com/pot-app/pot-desktop ｜ **许可**：GPL-3.0 ｜ **星标**：⭐ 19.3k（较 11-20 -9）
- **最近更新**：2026-07-04（168 天前）
- **状态**：已归档 ｜ 专项来源 OCR
- **能力点**：C9 E10 ｜ **归属**：E · 内容生成能力
- **项目详情**：跨平台划词翻译 + OCR（插件体系，含本地 tesseract/PaddleOCR 插件）
- **核心能力特点**：曾是插件生态最丰富的取字/翻译器；已停更，选型看 STranslate/easydict；能力拆解：E10/C9 划词/OCR翻译｜吸收路径：🅳🇨🇳
- **开发环境**：Node.js + npm / pnpm ｜ **版本要求**：Node.js ≥21（✅实测（.node-version））
- **运行环境 · 系统平台**：macOS、Linux、Tauri 桌面、Windows、CUDA/ROCm（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`@nextui-org/react@^2.4.8`、`@nextui-org/theme@^2.2.11`、`@react-spring/web@^9.7.5`、`@tauri-apps/api@^1.6.0`、`crypto-js@^4.2.0`、`flag-icons@^7.2.3`、`framer-motion@^11.11.10`、`i18next@^23.16.4`、`jose@^5.9.6`、`jotai@^2.10.1`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 rust:bullseye）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：找不到指定的模块 (Windows) ｜ 出现类似这样的报错是因为系统缺少 C++库，前往这里（https://learn.microsoft.com/en-us/cpp/windows/latest-supported-vc-redist?view=msvc-170#visual-studio-2015-2017-2019-and-2022）安装即可解决问题。；README 佐证：找不到指定的模块 (Windows) ｜ 出现类似这样的报错是因为系统缺少 C++库，前往这里（https://learn.microsoft.com/en-us/cpp/windows/latest-supported-vc-redist?view=msvc-170#visual-studio-2015-2017-2019-and-2022）安装即可解决问题。（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 10. LibreTranslate

- **仓库**：https://github.com/LibreTranslate/LibreTranslate ｜ **许可**：AGPL-3.0 ｜ **星标**：⭐ 18.0k
- **最近更新**：2026-12-11（8 天前，活跃）
- **状态**：活跃
- **能力点**：E10 ｜ **归属**：E · 内容生成能力
- **项目详情**：Free and Open Source Machine Translation API. Self-hosted, offline capable and easy to setup.
- **核心能力特点**：能力拆解：E10 版面保持翻译：自托管开源机器翻译 API：基于 Argos Translate 引擎不依赖 Google/Azure 专有服务，支持离线部署与 HTML/文件翻译，可作自有翻译端点供应用或 Agent 调用，AGPL 许可需注意。｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包），构建后端 hatchling ｜ **版本要求**：>=3.8（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、CUDA/ROCm（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：`license`、`authors`、`maintainers`、`keywords`、`classifiers`、`dynamic`、`argos-translate-lt`、`Flask`、`flask-swagger`、`flask-swagger-ui`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 libretranslate）（✅实测（仓库 compose 文件））

### 11. instant-ngp

- **仓库**：https://github.com/NVlabs/instant-ngp ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 17.6k
- **最近更新**：2026-02-02（320 天前，停更风险）
- **状态**：停更320天
- **能力点**：E9 ｜ **归属**：E · 内容生成能力
- **项目详情**：Instant neural graphics primitives: lightning fast NeRF and more
- **核心能力特点**：能力拆解：E9 3D 资产生成：NVIDIA 即时神经图形原语实现：多分辨率哈希编码让 NeRF/SDF/神经体积秒级训练渲染，基于 tiny-cuda-nn，支持 NeRF 转 Mesh、相机路径编辑与 VR 查看，SIGGRAPH 2022 论文官方代码｜吸收路径：🅳读源码
- **开发环境**：（仓库无语言元数据，以官方仓库声明为准） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux、CUDA、CUDA/ROCm、Windows、容器化（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：CUDA/ROCm 加速环境（📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 instant-ngp）；镜像含 CUDA 运行时；README 佐证：If you have Windows, download one of the following releases corresponding to your graphics card and extract it. Then, start instant-ngp.exe. ｜ Building instant-ngp (Windows & Linux)；README 佐证：If you have Windows, download one of the following releases corresponding to your graphics card and extract it. Then, start instant-ngp.exe. ｜ Building instant-ngp (Windows & Linux)（✅README + ✅实测（Dockerfile） + ✅实测（仓库 compose 文件））

### 12. VideoCaptioner

- **仓库**：https://github.com/WEIFENG2333/VideoCaptioner ｜ **许可**：GPL-3.0 ｜ **星标**：⭐ 16.6k（较 11-20 +55）
- **最近更新**：2026-09-12（98 天前）
- **状态**：活跃
- **能力点**：E12 ｜ **归属**：E · 内容生成能力
- **项目详情**：🎬 卡卡字幕助手 | VideoCaptioner - 基于 LLM 的智能字幕助手 - 视频字幕生成、断句、校正、字幕翻译全流程处理！- A powered tool for easy and efficient video subtitling.
- **核心能力特点**：能力拆解：E12 卡片字幕｜吸收路径：🅱🇨🇳
- **开发环境**：pip / uv / conda（Python 包），构建后端 hatchling ｜ **版本要求**：>=3.10,<3.13（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、Windows、macOS（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`dynamic`、`license`、`authors`、`keywords`、`classifiers`、`requests`、`openai`、`diskcache`、`yt-dlp`、`json-repair`、`diskcache`、`fonttools`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：pip install videocaptioner          # 安装 CLI + GUI 桌面版 ｜ 语音转录（免费，无需 API Key）；PyPI 官方包 videocaptioner 1.4.2（pip/uv 安装）；需配置 API Key/环境变量；README 佐证：pip install videocaptioner          # 安装 CLI + GUI 桌面版 ｜ 语音转录（免费，无需 API Key）（✅README + ✅实测（PyPI） + 📘文档）

### 13. Hunyuan3D-2

- **仓库**：https://github.com/Tencent-Hunyuan/Hunyuan3D-2 ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 15.6k（较 11-20 +67）
- **最近更新**：2025-10-28（417 天前，停更风险）
- **状态**：停更417天 ｜ ⚠️ 权重可用
- **能力点**：E9 ｜ **归属**：E · 内容生成能力
- **项目详情**：High-Resolution 3D Assets Generation with Large Scale Hunyuan3D Diffusion Models.
- **核心能力特点**：能力拆解：E9；2025-10 后无提交｜吸收路径：🅱🇨🇳
- **历史体检结论**：3D 资产生成权重可用
- **开发环境**：推理框架侧（vLLM / SGLang / transformers）+ 权重文件（不在本仓库） ｜ **版本要求**：未检出（权重与模型发布类：仓库主体是权重/模型发布；运行前提在推理框架与权重版本（vLLM/transformers + 权重文件），不在仓库内声明版本下限；实证信号：依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：权重与模型发布类）
- **运行环境 · 系统平台**：Windows（📘文档）
- **运行环境 · 依赖项**：`gradio`、`tqdm>=4.66.3`、`numpy`、`ninja`、`diffusers`、`pybind11`、`opencv-python`、`einops`、`transformers>=4.48.0`、`omegaconf`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：Mar 18, 2025: 🤗 Release multiview shape model Hunyuan3D-2mv（https://huggingface.co/tencent/Hunyuan3D-2mv） and 0.6B ｜ shape model Hunyuan3D-2mini（https://huggingface.co/tencent/Hunyuan3D-2mini）.；README 佐证：Mar 18, 2025: 🤗 Release multiview shape model Hunyuan3D-2mv（https://huggingface.co/tencent/Hunyuan3D-2mv） and 0.6B ｜ shape model Hunyuan3D-2mini（https://huggingface.co/tencent/Hunyuan3D-2mini）.（✅README）

### 14. vggt

- **仓库**：https://github.com/facebookresearch/vggt ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 14.8k
- **最近更新**：2026-05-19（214 天前，停更风险）
- **状态**：停更214天
- **能力点**：E9 ｜ **归属**：E · 内容生成能力
- **项目详情**：[CVPR 2025 Best Paper Award] VGGT: Visual Geometry Grounded Transformer
- **核心能力特点**：能力拆解：E9 3D 资产生成：VGGT 前馈 Transformer 秒级推断场景三维属性：相机内外参、深度图、点图与三维点轨迹，几行代码加载权重，可存 COLMAP 格式直接供高斯泼溅、NeRF 等下游使用，含训练与微调代码｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：CUDA/ROCm 加速环境（📘文档）
- **运行环境 · 部署要求**：README 佐证：First, clone this repository to your local machine, and install the dependencies (torch, torchvision, numpy, Pillow, and huggingface_hub). ｜ pip install -r requirements.txt；README 佐证：First, clone this repository to your local machine, and install the dependencies (torch, torchvision, numpy, Pillow, and huggingface_hub). ｜ pip install -r requirements.txt（✅README）

### 15. KlicStudio

- **仓库**：https://github.com/krillinai/OpenCreator ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 14.6k（较 11-20 +215）
- **最近更新**：2026-11-25（24 天前，活跃）
- **状态**：改名→krillinai/OpenCreator（原 KrillinAI/KlicStudio）
- **能力点**：E12 ｜ **归属**：E · 内容生成能力
- **项目详情**：Formerly KrillinAI, VideoTranslation and Dubbing Tool for 120+ Languages. Open-source AI workspace for creators, powered by Codex. Video downloader, video translation, create videos, images, audios, and edits with Agents in one place. For your Social Media like YouTube, TikTok, Instagram, etc.
- **核心能力特点**：能力拆解：E12 出海竖屏｜吸收路径：🅱🇨🇳
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：Node.js 22（✅实测（GitHub Actions 工作流版本矩阵））
- **运行环境 · 系统平台**：Linux、Windows、命令行工具（✅实测（CI 矩阵） + ✅实测（GitHub topics））
- **运行环境 · 依赖项**：`@fastify/cors`、`@iarna/toml`、`@modelcontextprotocol/sdk`、`@opencreator/config`、`@opencreator/protocol`、`@opencreator/skill-market`、`@opencreator/writing-templates`、`better-sqlite3`、`cheerio`、`cron-parser`、`cross-spawn`、`fastify`（✅实测（仓库 package.json dependencies））
- **运行环境 · 部署要求**：README 佐证：🧠 **Memory**: Keep global, project, and thread memory with summaries and reproducible Run input snapshots. ｜ Subtitle（./skills/krillinai-subtitle/SKILL.md） | Download platform captions or transcribe media, translate subtitles, and produce bilingual or short portrait subtitles |；README 佐证：🧠 **Memory**: Keep global, project, and thread memory with summaries and reproducible Run input snapshots. ｜ Subtitle（./skills/krillinai-subtitle/SKILL.md） | Download platform captions or transcribe media, translate subtitles, and produce bilingual or short portrait subtitles |（✅README）

### 16. TRELLIS

- **仓库**：https://github.com/microsoft/TRELLIS ｜ **许可**：MIT ｜ **星标**：⭐ 14.4k（较 11-20 +45）
- **最近更新**：2026-10-27（53 天前）
- **状态**：活跃
- **能力点**：E9 ｜ **归属**：E · 内容生成能力
- **项目详情**：Official repo for paper "Structured 3D Latents for Scalable and Versatile 3D Generation" (CVPR'25 Spotlight).
- **核心能力特点**：能力拆解：E9 SLAT｜吸收路径：🅱
- **开发环境**：推理框架侧（vLLM / SGLang / transformers）+ 权重文件（不在本仓库） ｜ **版本要求**：未检出（权重与模型发布类：仓库主体是权重/模型发布；运行前提在推理框架与权重版本（vLLM/transformers + 权重文件），不在仓库内声明版本下限；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：权重与模型发布类）
- **运行环境 · 系统平台**：Windows、Linux、CUDA/ROCm（📘文档）
- **运行环境 · 依赖项**：CUDA/ROCm 加速环境（📘文档）
- **运行环境 · 部署要求**：README 佐证：**System**: The code is currently tested only on **Linux**.  For windows setup, you may refer to #3（https://github.com/microsoft/TRELLIS/issues/3） (not fully tested). ｜ **Hardware**: An NVIDIA GPU with at least 16GB of memory is necessary. The code has been verified on NVIDIA A100 and A6000 GPUs.；README 佐证：**System**: The code is currently tested only on **Linux**.  For windows setup, you may refer to #3（https://github.com/microsoft/TRELLIS/issues/3） (not fully tested). ｜ **Hardware**: An NVIDIA GPU with at least 16GB of memory is necessary. The code has been verified on NVIDIA A100 and A6000 GPUs.（✅README）

### 17. TRELLIS.2

- **仓库**：https://github.com/microsoft/TRELLIS.2 ｜ **许可**：MIT ｜ **星标**：⭐ 13.6k
- **最近更新**：2026-07-10（162 天前）
- **状态**：活跃
- **能力点**：E9 ｜ **归属**：E · 内容生成能力
- **项目详情**：Native and Compact Structured Latents for 3D Generation
- **核心能力特点**：能力拆解：E9 3D 资产生成：三维资产生成模型：以稀疏体素表示承载任意拓扑与内部结构，一次生成带完整材质的纹理模型，无需渲染与优化后处理。｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux、CUDA/ROCm（📘文档）
- **运行环境 · 依赖项**：CUDA/ROCm 加速环境（📘文档）
- **运行环境 · 部署要求**：README 佐证：<small>*Tested on NVIDIA H100 GPU.</small> ｜ **System**: The code is currently tested only on **Linux**.；README 佐证：<small>*Tested on NVIDIA H100 GPU.</small> ｜ **System**: The code is currently tested only on **Linux**.（✅README）

### 18. zotero-pdf-translate

- **仓库**：https://github.com/windingwind/zotero-pdf-translate ｜ **许可**：AGPL-3.0 ｜ **星标**：⭐ 12.4k
- **最近更新**：2026-12-06（13 天前，活跃）
- **状态**：活跃
- **能力点**：E10 ｜ **归属**：E · 内容生成能力
- **项目详情**：Translate PDF, EPub, webpage, metadata, annotations, notes to the target language. Support 20+ translate services.
- **核心能力特点**：能力拆解：E10 版面保持翻译：Zotero 文献翻译插件：PDF/EPUB/网页划词即时翻译、批注注释回填译文、条目标题摘要翻译、多服务结果对照的独立翻译窗口与单词词典，支持 20 余家翻译服务，学术阅读场景集成设计可借鉴。｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux、Windows、macOS（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`franc@^6.2.0`、`iso639-js@^1.1.3`、`jsencrypt@^3.5.4`、`katex@^0.16.47`、`zotero-plugin-toolkit@^6.0.0`、`@eslint/js`、`@types/chai`、`@types/mocha`、`@types/node`、`chokidar-cli`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：Since v2.2.0, the concat mode shortcut is ctrl (on Windows/Linux) or ⌘ (on macOS). ｜ The secret format is MY_APIKEY#dictNo(optional)#memoryNo(optional).；需配置 API Key/环境变量；README 佐证：Since v2.2.0, the concat mode shortcut is ctrl (on Windows/Linux) or ⌘ (on macOS). ｜ The secret format is MY_APIKEY#dictNo(optional)#memoryNo(optional).（✅README + 📘文档）

### 19. nerfstudio

- **仓库**：https://github.com/nerfstudio-project/nerfstudio ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 12.3k
- **最近更新**：2025-07-29（508 天前，停更风险）
- **状态**：停更508天
- **能力点**：E9 ｜ **归属**：E · 内容生成能力
- **项目详情**：A collaboration friendly studio for NeRFs
- **核心能力特点**：能力拆解：E9 3D 资产生成：NeRF 模块化训练工作室：组件化管线便于研究复用，内置 nerfacto 真实场景模型与数据下载、训练、Web 预览全流程，pip 或 Docker 安装，生态含高斯泼溅等模型（⚠️ 2025-07 后停更）｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.8–3.11.13；依赖约束 python>=3.8、python=3.8、torchvision==0.16.2（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Android、iOS、CUDA/ROCm（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：CUDA/ROCm 加速环境（📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 nerfstudio）；镜像含 CUDA 运行时；README 佐证：Nerfstudio requires python >= 3.8. We recommend using conda to manage dependencies. Make sure to install Conda（https://docs.conda.io/miniconda.html） before proceeding. ｜ conda create --name nerfstudio -y python=3.8；README 佐证：Nerfstudio requires python >= 3.8. We recommend using conda to manage dependencies. Make sure to install Conda（https://docs.conda.io/miniconda.html） before proceeding. ｜ conda create --name nerfstudio -y python=3.8（✅README + ✅实测（Dockerfile） + ✅实测（仓库 compose 文件））

### 20. manga-image-translator

- **仓库**：https://github.com/zyddnys/manga-image-translator ｜ **许可**：GPL-3.0 ｜ **星标**：⭐ 10.8k
- **最近更新**：2026-11-18（31 天前）
- **状态**：活跃
- **能力点**：E10 E14 ｜ **归属**：E · 内容生成能力
- **项目详情**：Translate manga/image 一键翻译各类图片内文字 https://cotrans.touhou.ai/ https://greasyfork.org/en/scripts/437569-cotrans-manga-image-translator-regular-edition
- **核心能力特点**：能力拆解：E10 版面保持翻译：漫画/图片文字一键翻译管线：文本检测→OCR→翻译→图像修复去字→重新排版嵌字全流程，支持日语中文英语等 20 余种语言、生成式 LLM 翻译与术语表，Docker/Web/API 多形态部署。 / E14 图像修复与增强｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.12–3.13（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Windows、容器化、CUDA/ROCm（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：CUDA/ROCm 加速环境（📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 front、manga_image_translator）；镜像含 CUDA 运行时；README 佐证：Notes for Windows Users（#notes-for-windows-users） ｜ Using Nvidia GPU（#using-nvidia-gpu）；README 佐证：Notes for Windows Users（#notes-for-windows-users） ｜ Using Nvidia GPU（#using-nvidia-gpu）（✅README + ✅实测（Dockerfile） + ✅实测（仓库 compose 文件））

### 21. read-frog

- **仓库**：https://github.com/mengxi-ream/read-frog ｜ **许可**：GPL-3.0 ｜ **星标**：⭐ 10.7k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：E10 ｜ **归属**：E · 内容生成能力
- **项目详情**：🐸 Read Frog - Open-source AI language learning & flashcards, an Immersive Translate alternative | 🐸 陪读蛙 - 开源 AI 语言学习与闪词卡，沉浸式翻译替代
- **核心能力特点**：能力拆解：E10 版面保持翻译：开源沉浸式翻译替代浏览器扩展：网页、划词与 YouTube、Netflix 字幕双语翻译，生词存入闪卡按 FSRS 间隔重复复习，自定义 AI 动作把选中文本变成可复用提示工具，支持 20+ AI 供应商。｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 22. bilingual_book_maker

- **仓库**：https://github.com/yihong0618/bilingual_book_maker ｜ **许可**：MIT ｜ **星标**：⭐ 10.0k
- **最近更新**：2026-12-08（11 天前，活跃）
- **状态**：活跃
- **能力点**：E10 ｜ **归属**：E · 内容生成能力
- **项目详情**：Make bilingual epub books Using AI translate
- **核心能力特点**：能力拆解：E10 版面保持翻译：AI 双语电子书制作工具：epub/txt/md/srt/pdf 整书翻译成多语言对照版，支持 OpenAI/Anthropic 端点与 DeepL、彩云等翻译服务，epub 标签自动分类跳过、会话上下文保持连贯，可交给编码 Agent 执行翻译。｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：>=3.10（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、CUDA/ROCm（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：`license`、`dynamic`、`authors`、`classifiers`、`anthropic`、`bs4`、`ebooklib`、`s SDK; the groq, xai and litellm routes need none of
    # their own, being the OpenAI shape at another address.`、`,
    # chat.completions.parse (Structured Outputs) is unavailable before 1.92.`、`,`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 core、core-deps）；镜像含 CUDA 运行时；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：4. Python 3.10+ ｜ pip install -r requirements.txt      # or: pip install -U bbook_maker；需配置 API Key/环境变量；README 佐证：4. Python 3.10+ ｜ pip install -r requirements.txt      # or: pip install -U bbook_maker（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile） + 📘文档）

### 23. video-subtitle-extractor

- **仓库**：https://github.com/YaoFANGUK/video-subtitle-extractor ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 9.8k
- **最近更新**：2026-12-04（15 天前，活跃）
- **状态**：活跃
- **能力点**：E12 ｜ **归属**：E · 内容生成能力
- **项目详情**：视频硬字幕提取，生成srt文件。无需申请第三方API，本地实现文本识别。基于深度学习的视频字幕提取框架，包含字幕区域检测、字幕内容提取。A GUI tool for extracting hard-coded subtitle (hardsub) from videos and generating srt files.
- **核心能力特点**：能力拆解：E12 字幕工程：视频硬字幕提取为 srt：字幕区域检测、逐帧 OCR 识别、过滤水印台标与去重，支持 87 种语言批量提取，本地模型识别无需在线服务，GUI 操作加 GPU 加速｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.11–3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Windows、CUDA/ROCm、macOS、Linux（✅实测（CI 工作流） + ✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：CUDA/ROCm 加速环境（📘文档）
- **运行环境 · 部署要求**：README 佐证：**自动**：（推荐）自动判断模型，CPU下使用轻量模型；GPU下使用精准模型，提取字幕速度较慢，可能丢少量字幕、几乎不存在错别字 ｜ **精准**：（不推荐）使用精准模型，GPU下逐帧检测，不丢字幕，几乎不存在错别字，但速度**非常慢**；README 佐证：**自动**：（推荐）自动判断模型，CPU下使用轻量模型；GPU下使用精准模型，提取字幕速度较慢，可能丢少量字幕、几乎不存在错别字 ｜ **精准**：（不推荐）使用精准模型，GPU下逐帧检测，不丢字幕，几乎不存在错别字，但速度**非常慢**（✅README）

### 24. ml-sharp

- **仓库**：https://github.com/apple-aiml-research/ml-sharp ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 9.5k
- **最近更新**：2026-09-11（99 天前）
- **状态**：活跃
- **能力点**：E9 H2 ｜ **归属**：E · 内容生成能力
- **项目详情**：Sharp Monocular View Synthesis in Less Than a Second
- **核心能力特点**：能力拆解：E9 3D 资产生成：单图三维重建工具：一次前向即可从一张照片回归场景的高斯表示，输出可被通用渲染器加载的点云文件。 / H2 图像分割｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python ≥3.9（参考下限）；依赖约束 python=3.13（✅README（依赖版本约束））
- **运行环境 · 系统平台**：CUDA/ROCm（📘文档）
- **运行环境 · 依赖项**：`click`、`gsplat`、`certifi`、`charset-normalizer`、`colorama`、`contourpy`、`cycler`、`filelock`、`fonttools`、`fsspec`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：conda create -n sharp python=3.13 ｜ pip install -r requirements.txt；README 佐证：conda create -n sharp python=3.13 ｜ pip install -r requirements.txt（✅README）

### 25. modly

- **仓库**：https://github.com/lightningpixel/modly ｜ **许可**：MIT ｜ **星标**：⭐ 9.0k
- **最近更新**：2026-12-09（10 天前，活跃）
- **状态**：活跃
- **能力点**：E9 ｜ **归属**：E · 内容生成能力
- **项目详情**：Desktop app to generate 3D models from images or prompt using local AI — runs entirely on your GPU
- **核心能力特点**：能力拆解：E9 3D 资产生成：本地图像转 3D 桌面应用：Hunyuan3D Mini/TripoSG/Trellis2 等开源模型跑在自有 GPU 并支持 ROCm，扩展系统从 GitHub 安装模型节点并校验多仓库权重，内置网格平滑与减面｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：macOS、Linux、Windows、桌面端、可自托管、CUDA/ROCm（✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`fastapi`、`uvicorn`、`python-multipart`、`mcp`、`trimesh`、`pymeshlab`、`scipy`、`Pillow`、`huggingface_hub`、`hf_xet`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：Turn any photo into a 3D model using open source AI models running entirely on your GPU. ｜ Modly is a desktop application for Windows, Linux, and Apple Silicon macOS.；README 佐证：Turn any photo into a 3D model using open source AI models running entirely on your GPU. ｜ Modly is a desktop application for Windows, Linux, and Apple Silicon macOS.（✅README）

### 26. TripoSR

- **仓库**：https://github.com/VAST-AI-Research/TripoSR ｜ **许可**：MIT ｜ **星标**：⭐ 7.5k（较 11-20 +44）
- **最近更新**：2026-06-04（198 天前，停更风险）
- **状态**：停更198天
- **能力点**：E9 ｜ **归属**：E · 内容生成能力
- **项目详情**：TripoSR: Fast 3D Object Reconstruction from a Single Image
- **核心能力特点**：能力拆解：E9｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python ≥3.9（参考下限）；依赖约束 setuptools>=49.6.0（✅README（依赖版本约束））
- **运行环境 · 系统平台**：CUDA/ROCm（📘文档）
- **运行环境 · 依赖项**：`omegaconf`、`Pillow`、`einops`、`git+https://github.com/tatsy/torchmcubes.git`、`transformers`、`trimesh`、`rembg`、`huggingface-hub`、`imageio`、`gradio`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：Update setuptools by pip install --upgrade setuptools ｜ Install other dependencies by pip install -r requirements.txt；README 佐证：Update setuptools by pip install --upgrade setuptools ｜ Install other dependencies by pip install -r requirements.txt（✅README）

### 27. koharu

- **仓库**：https://github.com/koharu-rs/koharu ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 7.0k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：E10 E14 ｜ **归属**：E · 内容生成能力
- **项目详情**：ML-powered manga translator, written in Rust.
- **核心能力特点**：能力拆解：E10 版面保持翻译：Rust 编写的本地优先漫画翻译器：检测/OCR/翻译/修复四段流水线可按页或项目选择执行，本地 GGUF 推理或托管 LLM 翻译，生成式去字修复，竖排 CJK 与 RTL 排版适配，支持 PSD/CBZ 导出与 MCP 服务端。 / E14 图像修复与增强｜吸收路径：🅱
- **开发环境**：cargo（Rust 工具链） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux、GPU 加速、Windows、CUDA/ROCm（✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`koharu-bindgen`、`koharu-config`、`koharu-diffusion`、`koharu-diffusion-sys`、`koharu-leptonica`、`koharu-llama`、`koharu-llama-sys`、`koharu-llm`、`koharu-ml`、`koharu-agent`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：GPU-based canvas（https://koharu.rs/guides/canvas） for manual cleanup, text placement, and page composition ｜ Vulkan is available on Windows and Linux as an alternative to CUDA and ROCm / HIP. With Vulkan, some models still fall back to the CPU, which is slower.；README 佐证：GPU-based canvas（https://koharu.rs/guides/canvas） for manual cleanup, text placement, and page composition ｜ Vulkan is available on Windows and Linux as an alternative to CUDA and ROCm / HIP. With Vulkan, some models still fall back to the CPU, which is slower.（✅README）

### 28. argos-translate

- **仓库**：https://github.com/argosopentech/argos-translate ｜ **许可**：MIT ｜ **星标**：⭐ 6.7k
- **最近更新**：2026-11-28（21 天前，活跃）
- **状态**：活跃
- **能力点**：E10 ｜ **归属**：E · 内容生成能力
- **项目详情**：Open-source offline translation library written in Python
- **核心能力特点**：能力拆解：E10 版面保持翻译：基于 OpenNMT 的开源离线机器翻译库：Python 库/命令行/GUI 三形态，.argosmodel 语言包即装即用，无直译对时经中间语言自动 pivot，支持 HTML 与文件翻译、GPU 加速，LibreTranslate 即构建于其上。｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：>=3.5；依赖约束 ref=24817（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、Windows、Android、CUDA/ROCm（✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`Sphinx`、`sphinx_rtd_theme`、`black`、`isort`、`pytest`、`mypy`、`argostranslategui`、`ctranslate2`、`sentencepiece`、`spacy`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：python -m pip install argostranslate ｜ pip install argostranslategui；README 佐证：python -m pip install argostranslate ｜ pip install argostranslategui（✅README）

### 29. AiNiee

- **仓库**：https://github.com/NEKOparapa/AiNiee ｜ **许可**：AGPL-3.0 ｜ **星标**：⭐ 6.6k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：E6 E10 ｜ **归属**：E · 内容生成能力
- **项目详情**：一款专注于 AI 多模态翻译的工具，一键自动翻译 RPG/SLG 游戏、Epub/TXT 小说、PDF/Word/MD 文档、Srt/Ass/Vtt 字幕，以及漫画图片、音频与视频等内容。
- **核心能力特点**：能力拆解：E10 版面保持翻译：AI 多模态批量翻译工具：一键翻译游戏文本（Mtool/Renpy/Translator++ 导出）、Epub/TXT 小说、PDF/Word/MD 文档、Srt/Ass/Vtt 字幕与漫画图片，音视频自动 ASR 转录再译出双语字幕；术语表+思维链+上下文关联，支持 MCP 让 Agent 调度翻译任务。 / E6 ASR 精工程｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 30. SmartSub

- **仓库**：https://github.com/buxuku/SmartSub ｜ **许可**：MIT ｜ **星标**：⭐ 6.3k
- **最近更新**：2026-12-10（9 天前，活跃）
- **状态**：活跃
- **能力点**：B1 E12 ｜ **归属**：E · 内容生成能力
- **项目详情**：视频转字幕、字幕翻译、AI 配音与声音克隆、字幕烧录——免费开源的一站式桌面工具。基于 Whisper / FunASR 等本地模型离线语音转文字，批量处理 + 全平台 GPU 加速，跨 Windows / macOS / Linux。Free, open-source desktop app to generate, translate, dub & burn video subtitles — local Whisper speech-to-text, AI dubbing & voice cloning, offline, GPU-accelerated.
- **核心能力特点**：能力拆解：E12 字幕工程：字幕一站式桌面工具：本地 whisper.cpp、sherpa-onnx 离线转写，串翻译、润色、克隆配音到 ffmpeg 烧录，文件不出本机，开放 111 个 MCP 工具与 CLI 供外部 Agent 全自动调度 / B1 MCP 服务端开发｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux、Windows、CUDA/ROCm、macOS（✅实测（CI 工作流） + ✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：CUDA/ROCm 加速环境（📘文档）
- **运行环境 · 部署要求**：README 佐证：整条流水线可以完全免费跑通**：本地模型转写、内置免费翻译源、本地 TTS 配音（含声音克隆）、本地 ffmpeg 烧录——不需要 API Key，本地环节也没有用量限制。同时可按需接入 20 个翻译服务、9 家云端听写、6 类云端配音服务作为增强。 ｜ **随时唤起与多轮交互**：顶部工具栏一键开启或按快捷键 ⌘J（macOS）/ Ctrl+J（Windows、Linux）随时呼出右侧抽屉面板，支持调整宽度，会话记录自动持久化保存在本地；需配置 API Key/环境变量；README 佐证：整条流水线可以完全免费跑通**：本地模型转写、内置免费翻译源、本地 TTS 配音（含声音克隆）、本地 ffmpeg 烧录——不需要 API Key，本地环节也没有用量限制。同时可按需接入 20 个翻译服务、9 家云端听写、6 类云端配音服务作为增强。 ｜ **随时唤起与多轮交互**：顶部工具栏一键开启或按快捷键 ⌘J（macOS）/ Ctrl+J（Windows、Linux）随时呼出右侧抽屉面板，支持调整宽度，会话记录自动持久化保存在本地（✅README + 📘文档）

### 31. SpatialLM

- **仓库**：https://github.com/manycore-research/SpatialLM ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 5.2k
- **最近更新**：2026-06-26（176 天前）
- **状态**：活跃
- **能力点**：C9 E9 ｜ **归属**：E · 内容生成能力
- **项目详情**：[NeurIPS 2025] SpatialLM: Training Large Language Models for Structured Indoor Modeling
- **核心能力特点**：能力拆解：E9 3D 资产生成：3D 大语言模型：点云输入直接产出结构化室内场景理解（墙体、门窗与带语义朝向的物体框），可指定检测类别，也能从单目 RGB 视频经 MASt3R-SLAM 重建布局，提供 1B/0.5B 权重 / C9 视觉理解/GUI Grounding｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 32. LLPlayer

- **仓库**：https://github.com/umlx5h/LLPlayer ｜ **许可**：GPL-3.0 ｜ **星标**：⭐ 4.9k
- **最近更新**：2026-11-05（44 天前）
- **状态**：活跃
- **能力点**：E12 ｜ **归属**：E · 内容生成能力
- **项目详情**：The media player for language learning, with dual subtitles, AI-generated subtitles, real-time translation, and more!
- **核心能力特点**：能力拆解：E12 字幕工程：语言学习视频播放器：双语字幕、Whisper 实时生成 AI 字幕（whisper.cpp 与 faster-whisper 双引擎）、LLM 上下文感知翻译、位图字幕实时 OCR 转文本、悬停逐词查词｜吸收路径：🅱
- **开发环境**：.NET SDK ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Windows（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 33. DashPlayer

- **仓库**：https://github.com/solidSpoon/DashPlayer ｜ **许可**：AGPL-3.0 ｜ **星标**：⭐ 4.8k
- **最近更新**：2026-12-13（6 天前，活跃）
- **状态**：活跃
- **能力点**：E12 ｜ **归属**：E · 内容生成能力
- **项目详情**：为英语学习者量身打造的视频播放器，助你通过观看视频、沉浸真实语境，轻松提升英语水平。#美剧 #播放器 #听力
- **核心能力特点**：能力拆解：E12 字幕工程：英语学习视频播放器：双语字幕、按句跳转与单句循环精听、悬停查词、AI 整句语法拆解与生词片段集中复习，内置本地 Parakeet 语音识别模型离线生成字幕｜吸收路径：🅱
- **开发环境**：Node.js + npm/pnpm（npm 包 dash-player） ｜ **版本要求**：Node.js >=22.22.2 <23 || >=24.15.0 <25（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：Linux、CUDA/ROCm、Windows、macOS（✅实测（CI 工作流） + ✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`@ai-sdk/anthropic@^4.0.97`、`@ai-sdk/google@^4.0.112`、`@ai-sdk/openai-compatible@^3.0.85`、`@floating-ui/react@^0.26.9`、`@huggingface/transformers@^3.8.1`、`@radix-ui/react-alert-dialog@^1.1.15`、`@radix-ui/react-aspect-ratio@^1.1.7`、`@radix-ui/react-checkbox@^1.3.3`、`@radix-ui/react-context-menu@^2.2.16`、`@radix-ui/react-dialog@^1.1.15`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：Windows 提供两种安装包格式，请根据需求选择其一： ｜ Linux 提供 .deb 和 .rpm 两种安装包格式，请根据发行版选择：；README 佐证：Windows 提供两种安装包格式，请根据需求选择其一： ｜ Linux 提供 .deb 和 .rpm 两种安装包格式，请根据发行版选择：（✅README）

### 34. auto-subs

- **仓库**：https://github.com/tmoroney/auto-subs ｜ **许可**：MIT ｜ **星标**：⭐ 4.7k
- **最近更新**：2026-12-03（16 天前，活跃）
- **状态**：活跃
- **能力点**：E12 ｜ **归属**：E · 内容生成能力
- **项目详情**：On-device subtitle generation that connects directly to DaVinci Resolve, Premiere, and After Effects.
- **核心能力特点**：能力拆解：E12 字幕工程：本地优先的字幕生成工具：离线多模型转写并自动标注说话人，直接对接 DaVinci Resolve、Premiere、After Effects 回传样式字幕，另有独立模式与 CLI，数据不出本机｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux、ROS、跨平台（✅实测（CI 矩阵） + ✅实测（GitHub topics））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 35. cicada

- **仓库**：https://github.com/wquguru/cicada ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 4.5k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：E6 E12 ｜ **归属**：E · 内容生成能力
- **项目详情**：知了 Cicada · 任何会议和直播的实时字幕、同声传译、AI 会议纪要，Mac、Windows、Linux、Android 免费开源。Live subtitles, interpreting and meeting notes for any call or stream, on Mac, Windows, Linux and Android.
- **核心能力特点**：能力拆解：E12 字幕工程：会议与直播实时字幕工具：旁听系统声音输出双语字幕并整理会议纪要，按住按键即可把自己的话翻译成对方语言。 / E6 ASR 精工程｜吸收路径：🅱
- **开发环境**：SwiftPM / Xcode ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：macOS、Linux、Windows、Android（✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：Understand, speak back, and remember everything. Live meeting notes, bilingual transcripts, subtitles and interpreting on Mac, Windows, Linux, Android, iPhone and iPad. ｜ Platforms；需配置 API Key/环境变量；README 佐证：Understand, speak back, and remember everything. Live meeting notes, bilingual transcripts, subtitles and interpreting on Mac, Windows, Linux, Android, iPhone and iPad. ｜ Platform | Requirements | Notes |（✅README + 📘文档）

### 36. stable-ts

- **仓库**：https://github.com/jianfch/stable-ts ｜ **许可**：MIT ｜ **星标**：⭐ 2.3k
- **最近更新**：2026-05-30（203 天前，停更风险）
- **状态**：已归档
- **能力点**：E12 ｜ **归属**：E · 内容生成能力
- **项目详情**：Transcription, forced alignment, and audio indexing with OpenAI's Whisper
- **核心能力特点**：能力拆解：E12 字幕工程：Whisper 转写 + 强制对齐 + 音频索引（稳定时间轴）｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：>=3.8（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：macOS、Linux、Windows（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`numpy`、`torch`、`torchaudio`、`tqdm`、`openai-whisper>=20230314,<=20250625`、`openai-whisper`、CUDA/ROCm 加速环境（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：on Arch Linux ｜ on MacOS using Homebrew (https://brew.sh/)；PyPI 官方包 stable-ts 2.19.1（pip/uv 安装）；README 佐证：on MacOS using Homebrew (https://brew.sh/) ｜ brew install ffmpeg（✅README + ✅实测（PyPI））

### 37. Step1X-3D

- **仓库**：https://github.com/stepfun-ai/Step1X-3D ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 908
- **最近更新**：2025-09-08（467 天前，停更风险）
- **状态**：停更467天
- **能力点**：E9 ｜ **归属**：E · 内容生成能力
- **项目详情**：Step1X-3D: Towards High-Fidelity and Controllable Generation of Textured 3D Assets
- **核心能力特点**：能力拆解：E9 3D 资产生成：高保真、可控的 3D 内容生成｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python ≥3.9（参考下限）；依赖约束 python=3.10、torch==2.5.1、torchvision==0.20.1（✅README（依赖版本约束））
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：`datasets`、`diffusers`、`einops`、`huggingface-hub`、`imageio`、`jaxtyping`、`joblib`、`lightning-utilities`、`matplotlib`、`numpy`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：May 13, 2025: 👋 Step1X-3D online demo is available on huggingface-enjoy yourself with generated 3D assets! Huggingface web live（https://huggingface.co/spaces/stepfun-ai/Step1X-3D） ｜ May 13, 2025: 👋 We have released the inference code and model weights of Step1X-3D geometry and Step1X-3D texture.；README 佐证：May 13, 2025: 👋 Step1X-3D online demo is available on huggingface-enjoy yourself with generated 3D assets! Huggingface web live（https://huggingface.co/spaces/stepfun-ai/Step1X-3D） ｜ May 13, 2025: 👋 We have released the inference code and model weights of Step1X-3D geometry and Step1X-3D texture.（✅README）

### 38. MioSub

- **仓库**：https://github.com/corvo007/MioSub ｜ **许可**：AGPL-3.0 ｜ **星标**：⭐ 846
- **最近更新**：2026-10-20（60 天前）
- **状态**：活跃
- **能力点**：E12 ｜ **归属**：E · 内容生成能力
- **项目详情**：一站式全自动字幕生成软件，下载、转录、翻译、压制全流程覆盖，无需人工介入 / One-stop automated subtitle generator. Handles downloading, transcription, translation, and hardcoding—zero human intervention required.
- **核心能力特点**：能力拆解：E12 字幕工程：字幕下载-转录-翻译-压制一站式工具｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：Node.js 22（✅实测（GitHub Actions 工作流版本矩阵））
- **运行环境 · 系统平台**：Linux、Windows、macOS（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`@amplitude/analytics-node@^1.5.32`、`@anthropic-ai/sdk@^0.71.2`、`@google/genai@^1.30.0`、`@sentry/electron@^7.6.0`、`@uiw/react-json-view@^2.0.0-alpha.40`、`assjs@^0.1.4`、`class-variance-authority@^0.7.1`、`clsx@^2.1.1`、`docx@^9.6.0`、`dotenv@^17.2.3`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 node:20-alpine）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：<h1>MioSub</h1> ｜ <a href="https://miosub.app/docs">📖 文档</a> ·；需配置 API Key/环境变量；README 佐证：<h1>MioSub</h1> ｜ <a href="https://miosub.app/docs">📖 文档</a> ·（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile） + 📘文档）

### 39. Hunyuan3D-Omni

- **仓库**：https://github.com/Tencent-Hunyuan/Hunyuan3D-Omni ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 671
- **最近更新**：2025-10-17（428 天前，停更风险）
- **状态**：停更428天
- **能力点**：E9 ｜ **归属**：E · 内容生成能力
- **项目详情**：Hunyuan3D-Omni: A Unified Framework for Controllable Generation of 3D Assets
- **核心能力特点**：能力拆解：E9 3D 资产生成：可控的 3D 资产生成统一框架｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python ≥3.9（参考下限）；依赖约束 torch==2.5.1、torchvision==0.20.1、torchaudio==2.5.1（✅README（依赖版本约束））
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：`ninja`、`pybind11`、`wheel`、`pip`、`transformers`、`diffusers`、`accelerate`、`pytorch-lightning`、`deepspeed`、`timm`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：Model                      | Description                 | Date       | Size | Huggingface                                                                               | ｜ Hunyuan3D-Omni        | Image to Shape Model with multi-modal control       | 2025-09-25 | 3.3B | Download（https://huggingface.co/tencent/Hunyuan3D-Omni/tree/main）         |；README 佐证：Model                      | Description                 | Date       | Size | Huggingface                                                                               | ｜ Hunyuan3D-Omni        | Image to Shape Model with multi-modal control       | 2025-09-25 | 3.3B | Download（https://huggingface.co/tencent/Hunyuan3D-Omni/tree/main）         |（✅README）

### 40. AniGen

- **仓库**：https://github.com/VAST-AI-Research/AniGen ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 566
- **最近更新**：2026-07-15（157 天前）
- **状态**：活跃
- **能力点**：E9 ｜ **归属**：E · 内容生成能力
- **项目详情**：[SIGGRAPH 2026] AniGen: Unified S^3 Fields for Animatable 3D Asset Generation
- **核心能力特点**：能力拆解：E9 3D 资产生成：可动画 3D 资产生成（统一场表示）｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux、CUDA/ROCm（📘文档）
- **运行环境 · 依赖项**：`pillow`、`imageio`、`imageio-ffmpeg`、`tqdm`、`easydict`、`opencv-python-headless`、`scipy`、`ninja`、`rembg`、`onnxruntime`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：**System**: The code is currently tested only on **Linux**. ｜ **Hardware**: An NVIDIA GPU with at least 18GB of memory is necessary. The code has been verified on NVIDIA A800 and RTX3090 GPUs.；README 佐证：**System**: The code is currently tested only on **Linux**. ｜ **Hardware**: An NVIDIA GPU with at least 18GB of memory is necessary. The code has been verified on NVIDIA A800 and RTX3090 GPUs.（✅README）

### 41. subtitle

- **仓库**：https://github.com/innovatorved/subtitle ｜ **许可**：MIT ｜ **星标**：⭐ 440
- **最近更新**：2026-11-22（27 天前，活跃）
- **状态**：活跃
- **能力点**：E12 ｜ **归属**：E · 内容生成能力
- **项目详情**：Open-source subtitle generation for seamless content translation.
- **核心能力特点**：能力拆解：E12 字幕工程：开源字幕生成（面向内容本地化）｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.9；依赖约束 beautifulsoup4>=4.15.0、ffmpeg-python>=0.2.0、gdown>=6.5.2（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、Windows、macOS、CUDA/ROCm（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`license-files`、`authors`、`maintainers`、`keywords`、`classifiers`、`tqdm`、`tomli`、`python=3.12`、`ffmpeg`、`pip`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 python:3.12-slim）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：Fast, offline AI subtitle generation for any video or audio file. Works out of the box on **macOS, Linux, and Windows**. ｜ pip install subtitle-generator；README 佐证：Fast, offline AI subtitle generation for any video or audio file. Works out of the box on **macOS, Linux, and Windows**. ｜ pip install subtitle-generator（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 42. whisper-subs

- **仓库**：https://github.com/GeiserX/whisper-subs ｜ **许可**：GPL-3.0 ｜ **星标**：⭐ 130
- **最近更新**：2026-11-24（25 天前，活跃）
- **状态**：活跃
- **能力点**：E12 ｜ **归属**：E · 内容生成能力
- **项目详情**：Jellyfin plugin for local AI-powered subtitle generation using Whisper - all processing stays on your server
- **核心能力特点**：能力拆解：E12 字幕工程：Jellyfin 插件形态的本地 AI 字幕生成｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.13（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、服务端、可自托管、CUDA/ROCm、Windows、macOS、容器化（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`zensical`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 whisper-models、whisper-subs-worker）；镜像含 CUDA 运行时；README 佐证：The engine and a model download from the settings page on Linux (macOS and Windows servers install whisper-cli themselves), and a GPU is used when there is one: CUDA, Vulkan or ROCm. ｜ docker run -d --name akou --network akou-net -e AKOU_BEHIND_PROXY=true \；需配置 API Key/环境变量；README 佐证：The engine and a model download from the settings page on Linux (macOS and Windows servers install whisper-cli themselves), and a GPU is used when there is one: CUDA, Vulkan or ROCm. ｜ docker run -d --name akou --network akou-net -e AKOU_BEHIND_PROXY=true \（✅README + ✅实测（Dockerfile） + ✅实测（仓库 compose 文件） + 📘文档）

### 43. Hy-MT3 (腾讯混元翻译)

- **仓库**：https://github.com/Tencent-Hunyuan/Hy-MT3 ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 86
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：A3 C7 E10 ｜ **归属**：E · 内容生成能力
- **项目详情**：E10/C7 11-24 开源第三代翻译模型，38→102 语种，三档尺寸(30B-A3B/7B/1.8B)，Apache-2.0，含 FP8/GGUF 量化
- **核心能力特点**：能力拆解：E10/C7 11-24 开源第三代翻译模型，38→102 语种，三档尺寸(30B-A3B/7B/1.8B)，Apache-2.0，含 FP8/GGUF 量化｜吸收路径：🅱🇨🇳
- **开发环境**：推理框架侧（vLLM / SGLang / transformers）+ 权重文件（不在本仓库） ｜ **版本要求**：未检出（权重与模型发布类：仓库主体是权重/模型发布；运行前提在推理框架与权重版本（vLLM/transformers + 权重文件），不在仓库内声明版本下限；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：权重与模型发布类）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：`transformers`、`torch`、`torchvision`、`torchaudio`、`accelerate`、`peft`、`deepspeed`、`sentencepiece`、`protobuf`、`ninja`、`flash-attn`、`tensorboard`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：Beyond general translation, Hy-MT3 is optimized for two industrial scenarios: ｜ 2026.11.24  We open-sourced **Hy-MT3-1.8B**/**Hy-MT3-7B**/**Hy-MT3-30B-A3B** on HuggingFace and ModelScope, and released **TransRubric** on GitHub.；README 佐证：Beyond general translation, Hy-MT3 is optimized for two industrial scenarios: ｜ 2026.11.24  We open-sourced **Hy-MT3-1.8B**/**Hy-MT3-7B**/**Hy-MT3-30B-A3B** on HuggingFace and ModelScope, and released **TransRubric** on GitHub.（✅README）

### 44. pdf-translate

- **仓库**：https://github.com/L27z18328742/pdf-translate ｜ **许可**：未检出 ｜ **星标**：⭐ 74
- **最近更新**：2026-07-06（166 天前）
- **状态**：活跃
- **能力点**：E10 ｜ **归属**：E · 内容生成能力
- **项目详情**：Claude Code skill: translate English PDFs to Chinese via pdf2zh, preserving layout/formulas/figures.
- **核心能力特点**：能力拆解：E10 版面保持翻译：把 PDF 译成中文的 Claude Code 技能（保布局）｜吸收路径：🅳读源码
- **开发环境**：POSIX shell / Bash ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Windows、macOS、Linux（📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：Linux / macOS ｜ Windows (PowerShell)；README 佐证：Windows (PowerShell) ｜ **OpenAI 兼容** | 检测到 OPENAI_API_KEY | HTTP API，高并发，速度快；自动复用 Codex 配置 |（✅README）

### 45. XL_Translator

- **仓库**：https://github.com/KlaraGraff/XL_Translator ｜ **许可**：MIT ｜ **星标**：⭐ 39
- **最近更新**：2026-11-27（22 天前，活跃）
- **状态**：活跃
- **能力点**：E10 ｜ **归属**：E · 内容生成能力
- **项目详情**：大模型文档翻译工具，支持 Excel 翻译、Word 翻译、PPT 翻译、PDF 翻译、CAD 图纸翻译（DWG/DXF）和字幕翻译（SRT/VTT/ASS），双语对照输出，带翻译记忆库，适用于 macOS 和 Windows。Translate Excel, Word, PowerPoint, PDF, CAD drawings and subtitles with any LLM (OpenA
- **核心能力特点**：能力拆解：E10 版面保持翻译：大模型文档翻译（Excel / Word / PPT / PDF / CAD 全格式保版式）｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.11（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Windows、macOS（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`openpyxl`、`xlwings`、`python-docx`、`pypdfium2`、`Pillow`、`zstandard`、`socksio`、`tenacity`、`fastapi`、`uvicorn`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：按 ⌘K（macOS）或 Ctrl+K（Windows）可搜索页面、任务和记忆库词条；输入文件路径后按回车，即可开始翻译。 ｜ macOS（Apple Silicon，M 系列芯片）：Translator_macOS_arm64_<版本>.dmg，要求 **macOS 12.0 Monterey 及以上版本**；README 佐证：按 ⌘K（macOS）或 Ctrl+K（Windows）可搜索页面、任务和记忆库词条；输入文件路径后按回车，即可开始翻译。 ｜ macOS（Apple Silicon，M 系列芯片）：Translator_macOS_arm64_<版本>.dmg，要求 **macOS 12.0 Monterey 及以上版本**（✅README）

### 46. vscode-pdf-translate

- **仓库**：https://github.com/Flowers-for-Tuesday/vscode-pdf-translate ｜ **许可**：AGPL-3.0 ｜ **星标**：⭐ 30
- **最近更新**：2026-03-23（271 天前，停更风险）
- **状态**：停更271天
- **能力点**：E10 ｜ **归属**：E · 内容生成能力
- **项目详情**：VSCode extension for translating PDF documents while preserving layout, formulas and figures. Powered by pdf2zh.
- **核心能力特点**：能力拆解：E10 版面保持翻译：VSCode 内保留版式的 PDF 翻译扩展｜吸收路径：🅰
- **开发环境**：Node.js + npm/pnpm（npm 包 vscode-pdf-translate） ｜ **版本要求**：未检出（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：Windows、macOS、Linux（📘文档）
- **运行环境 · 依赖项**：`pdfjs-dist@^4.7.76`、`@types/node`、`@types/vscode`、`@typescript-eslint/eslint-plugin`、`@typescript-eslint/parser`、`eslint`、`typescript`、`@vscode/test-electron`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：Windows** (PowerShell): ｜ uv tool install --python 3.12 pdf2zh；需配置 API Key/环境变量；README 佐证：Windows** (PowerShell): ｜ uv tool install --python 3.12 pdf2zh（✅README + 📘文档）
