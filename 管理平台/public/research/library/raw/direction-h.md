# 能力方向 H. 视觉基础能力

> 目标检测/开放词汇检测、图像分割(SAM/SAM2)、人脸分析——是 GUI Grounding 与生成管线的地基。

> **收录 55 个项目** ｜ 归属本方向的能力编号：H1、H2、H3 ｜ 数据快照：**2026-12-14（主体）+ 2026-12-18（144 条扩容）+ 2026-12-19（5 条 AgentHarness 扩容）**（GitHub API 实测刷新）

> 本文档是本方向的**唯一权威清单**：每个项目逐项给出仓库地址、最近更新日期、项目详情、核心能力特点，以及开发环境与运行环境（版本要求 / 系统平台 / 依赖项 / 部署要求）。总导航只做索引，不重复项目明细。

**证据标记**：✅实测＝本次由 GitHub API / PyPI / npm / Go proxy / crates.io 实取；✅README＝实抓仓库 README 提取；📘文档＝本地源文档明示；🔶推断＝按主语言生态或项目形态给出的**参考下限**，非官方声明，落地前请以官方 README 为准。

## 📑 目录

> 本文按 **分组**组织；下方分组名可点击直达对应分组（条目数为该分组项目数）。

- [方向性结论](#sec-conclusion)
- [本方向能力点](#sec-caps)
- [⚖ 选型与落地风险](#sec-selection)
- **项目清单**
    - [目标检测与开放词汇定位（16 项）](#grp-detect)
    - [深度估计与视觉基础模型（4 项）](#grp-depth)
    - [姿态估计（2 项）](#grp-pose)
    - [分割与 3D 重建（16 项）](#grp-segment)
    - [人脸识别与图像质量（17 项）](#grp-face)

<a id="sec-conclusion"></a>
## 方向性结论

> 以下结论是**跨项目的横向技术脉络**（早期体检沉淀的判断 + 2026-11-27 按当前分组口径补齐），**按当前分组口径落到本方向**，说明同一批项目之间的关系（此前只作为孤立条目存在）。

**视觉底座的三类形态与下游接口**

> 视觉基础能力按**接口形态**分三类，直接决定怎么接：**检测/分割底座**（GroundingDINO / SAM2 / YOLO-World / mmdetection，能力编号 H1/H2）——输出框与掩码，供 GUI Grounding 与标注管线消费；**人脸专用**（insightface / deepface / ComfyUI_FaceAnalysis，H3）——输出身份与属性，宜单独隔离（合规风险最高）；**端侧小模型**（EdgeTAM / mobile-vision，M5）——为手机与嵌入式裁剪的轻量版本。**选型要点**：做 Agent 的视觉输入，先用通用检测 + 分割，不要一上来就用人脸模型。

**闭集检测器 vs 开放词汇与视觉基础模型**

> H1 里最容易被忽略的分岔：**闭集检测器**（YOLO / MMDetection，类别固定、速度快、部署轻）与**开放词汇 / 视觉基础模型**（GroundingDINO / YOLO-World / OmDet / Depth-Anything / InternImage，类别由文本给出、能迁移到没见过的物体，但更慢更重）。**选型要点**：类别稳定且要端侧跑 → 闭集；要「说出要找什么就能找」或做零样本迁移 → 开放词汇；深度与姿态这类**几何先验**应单独用基础模型（Depth-Anything-V2 / AlphaPose），不要硬塞给检测器。

**3D 场景表示正在换代：NeRF → 3D 高斯泼溅**

> H2 里的 3D 重建主线已经换过一次：**NeRF**（隐式神经表示，训练慢、渲染要过网络）→ **3D 高斯泼溅 3DGS**（显式高斯集合，训练分钟级、渲染实时，原始实现 graphdeco-inria/gaussian-splatting、加速实现 nerfstudio-project/gsplat）。**选型要点**：要实时渲染与编辑选 3DGS（SuperSplat 是浏览器端编辑器）；要「从单图生成 3D」看 dreamgaussian 这类生成式路线；2D 分割仍是 SAM2 系，二者别混谈。

**人脸识别是本方向唯一的「合规红线」类目**

> H3 人脸分析与其他视觉底座最大的不同：**它处理的是生物特征**，在多数司法辖区受更严格的法律约束（需单独告知/同意、不得跨用途复用、留存有期限）。**选型要点**：① 先用**图像质量评估**筛掉低质图（避免拉低识别率，也减少留存必要）；② 身份比对场景必须配**活体检测**（deepface 之外的 SDK 多带 Liveness）；③ 能用**匿名化/特征不可逆**方案就别存原图（如 insightface 的识别特征而非照片）；④ 这类库多为「源码可用但许可未声明/自定义许可」，**商用前先读 LICENSE**——本方向 13 条人脸类条目里有 6 条属宽松许可、其余需逐个确认。


<a id="sec-caps"></a>
## 本方向能力点

能力编号统一来自《AI开源项目能力索引·可吸收能力地图》（104 项），定义与要点为该文档原文；「代表项目」按当前主表实时重建，改名项目链接指向新仓库。

### 能力点速查（H1–H3，共 3 项）
> 定义/要点/吸收来自《AI开源项目能力索引》；**代表项目列已按 2026-11-26 实测数据重建**（原《能力索引》里的星标为 11-20 快照、链接含旧仓库名）。
| 能力点 | 定义 / 要点 | 吸收建议 | 当前代表项目（11-26 实测） | 许可 |
|---|---|---|---|---|
| **H1** 目标检测 / 开放词汇检测 | —（源文档以「代表+吸收」为主，无独立定义段） | 🅰 `pip install ultralytics`；"任意文字找任意物体"用 GroundingDINO（配 SAM 出掩码）。 | [opencv](https://github.com/opencv/opencv) 92.0k · [ultralytics](https://github.com/ultralytics/ultralytics) 63.7k · [yolov5](https://github.com/ultralytics/yolov5) 58.4k · [supervision](https://github.com/roboflow/supervision) 51.7k · [frigate](https://github.com/blakeblackshear/frigate) 38.5k（共 28 项） | — |
| **H2** 图像分割 | —（源文档以「代表+吸收」为主，无独立定义段） | 🅰 `pip install segment-anything`；视频目标跟踪/剪辑用 SAM2（点/框提示跨帧传播）。 | [yolov5](https://github.com/ultralytics/yolov5) 58.4k · [segment-anything](https://github.com/facebookresearch/segment-anything) 55.2k · [supervision](https://github.com/roboflow/supervision) 51.7k · [detectron2](https://github.com/facebookresearch/detectron2) 35.0k · [MMDetection](https://github.com/open-mmlab/mmdetection) 33.1k（共 24 项） | — |
| **H3** 人脸分析 | —（源文档以「代表+吸收」为主，无独立定义段） | 🅰 `pip install deepface`；注意人脸合规（各地法规）。 | [face_recognition](https://github.com/ageitgey/face_recognition) 56.9k · [openpose](https://github.com/CMU-Perceptual-Computing-Lab/openpose) 34.7k · [InsightFace](https://github.com/deepinsight/insightface) 30.3k · [deepface](https://github.com/serengil/deepface) 23.7k · [openface](https://github.com/cmusatyalab/openface) 15.5k（共 21 项） | — |

<a id="sec-selection"></a>
## ⚖ 选型与落地风险

> 本节由数据现算：分组与选型要点来自各分组说明，许可/算力/维护状态来自 GitHub API 实测值。**先按「推荐路径」定位到组，再按「风险」筛掉不能用的。**

### 一、按分组的推荐路径

| 分组 | 条目 | 先看这些 | 选型要点 |
|---|---|---|---|
| 目标检测与开放词汇定位 | 16 | opencv(92.0k) · ultralytics(63.7k) | 固定类别用 YOLO 系（ultralytics），要「按文字找东西」用开放词汇（GroundingDINO / YOLO-World / OmDet）。 |
| 深度估计与视觉基础模型 | 4 | Depth-Anything-V2(9.2k) · ml-depth-pro(5.8k) | 深度估计优先用基础模型（Depth-Anything-V2 / ml-depth-pro）再微调，别从零训；要通用视觉表征看 InternImage / EfficientViT 这类高分辨率 VFM。 |
| 姿态估计 | 2 | AlphaPose(8.6k) · mmpose(8.1k) | 多人全身用 AlphaPose / MMPose，工具箱与基准优先 MMPose。 |
| 分割与 3D 重建 | 16 | segment-anything(55.2k) · rembg(25.7k) | 2D 分割用 SAM2 系；3D 重建/渲染用 3DGS（gaussian-splatting 原始实现 + gsplat 加速）。 |
| 人脸识别与图像质量 | 17 | face_recognition(56.9k) · InsightFace(30.3k) | 人脸是**合规风险最高**的一类，宜单独隔离并做活体检测；图像质量评估用于人脸入库前的筛选，避免低质图拉低识别率。 |

### 二、本方向的落地风险速览

- **许可**｜宽松 MIT/BSD/Apache **35** 条 · 弱著佐权 GPL/LGPL/MPL **1** 条 · AGPL（联网需开源） **3** 条 · 附条件/自定义 **8** 条 · 未声明（默认不可商用） **7** 条 · 其他 **1** 条
- **算力**｜需 GPU / 加速卡：**21** 条（无卡环境先筛掉）
- **停更**｜停更 >180 天：**27** 条（选型前确认维护状态）

### 三、按硬约束筛出的候选集（可直接抄）

> 约束 = **许可 × 活跃度 × 算力**，三条同时满足才算「省心」。候选按星标排序，详情仍以各分组正文为准。

| 约束 | 命中 | 直接看这些 |
|---|---|---|
| 宽松许可（MIT / BSD / ISC / Apache-2.0）· 近半年有提交 · **免加速卡** | 6 | opencv(92.0k) · deepface(23.7k) · openface(15.5k) · segmentation_models.pytorch(11.8k) · rf-detr(10.3k) · Awesome-Image-Quality-Assessment(1.6k) |
| 宽松许可 · **需要 GPU / 加速卡** | 13 | face_recognition(56.9k) · supervision(51.7k) · detectron2(35.0k) · rembg(25.7k) · HivisionIDPhotos(21.8k) · GroundingDINO(10.8k) · SuperSplat(10.7k) · awesome-3D-gaussian-splatting(9.0k) 等 13 条 |
| 许可需先确认（未声明 / 附条件 / GPL / AGPL 等） | 13 | ultralytics(63.7k) · yolov5(58.4k) · openpose(34.7k) · Mask_RCNN(25.6k) · gaussian-splatting(24.6k) · dlib(14.5k) · sam3(12.5k) · yolov3(10.7k) 等 13 条 |

> 本方向按 **5 个二级分组**组织（依《方向覆盖体检》建议新增）：**目标检测与开放词汇定位**（16） · **深度估计与视觉基础模型**（4） · **姿态估计**（2） · **分割与 3D 重建**（16） · **人脸识别与图像质量**（17）

<a id="grp-detect"></a>
## 目标检测与开放词汇定位（16 项）

> 「框出东西在哪」的一类：通用检测器、开放词汇检测与可复用训练/标注工具箱。对应《能力索引》**能力编号 H1 目标检测 / 开放词汇检测**。**选型要点**：固定类别用 YOLO 系（ultralytics），要「按文字找东西」用开放词汇（GroundingDINO / YOLO-World / OmDet）。

### 1. opencv

- **仓库**：https://github.com/opencv/opencv ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 92.0k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：H1 ｜ **归属**：H · 视觉基础能力
- **项目详情**：Open Source Computer Vision Library
- **核心能力特点**：能力拆解：H1 目标检测 / 开放词汇检测：开源计算机视觉基础库：图像处理、视频分析、特征匹配、相机标定与经典检测跟踪等模块的 C++/Python 实现，深度学习模块支持推理，是视觉应用与机器人感知的底层依赖｜吸收路径：🅰
- **开发环境**：CMake + C++ 编译器 ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 2. ultralytics

- **仓库**：https://github.com/ultralytics/ultralytics ｜ **许可**：AGPL-3.0 ｜ **星标**：⭐ 63.7k（较 11-20 +186）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：H1 ｜ **归属**：H · 视觉基础能力
- **项目详情**：Ultralytics YOLO27, YOLO26, YOLO11, YOLOv8 — object detection, instance segmentation, semantic segmentation, image classification, pose estimation, object tracking
- **核心能力特点**：能力拆解：H1 检测/分割/姿态｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.8（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、CUDA/ROCm（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`dynamic`、`license`、`keywords`、`authors`、`maintainers`、`classifiers`、`numpy`、`,`、`Darwin`、`,  # Accelerate matmul bug fixed in 2.3.5`、`matplotlib`、`numpy`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 continuumio/miniconda3:latest、nvcr.io/nvidia/l4t-cuda:10.2.460-runtime）；镜像含 CUDA 运行时；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：<a href="https://platform.ultralytics.com/ultralytics/yolo26" target="_blank"> ｜ pip install ultralytics；PyPI 官方包 ultralytics 8.4.219（pip/uv 安装）；README 佐证：<a href="https://platform.ultralytics.com/ultralytics/yolo26" target="_blank"> ｜ pip install ultralytics（✅README + ✅实测（Dockerfile） + ✅实测（PyPI） + ✅实测（仓库 Dockerfile））

### 3. yolov5

- **仓库**：https://github.com/ultralytics/yolov5 ｜ **许可**：AGPL-3.0 ｜ **星标**：⭐ 58.4k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：H1 H2 ｜ **归属**：H · 视觉基础能力
- **项目详情**：Ultralytics YOLOv5 in PyTorch for object detection, instance segmentation, classification, training, and export.
- **核心能力特点**：能力拆解：H1 目标检测 / 开放词汇检测：Ultralytics YOLOv5 目标检测模型与训练框架：PyTorch 实现覆盖检测、实例分割与分类，PyTorch Hub 一行推理、detect.py 多源输入、自动下载权重与数据集，支持多 GPU 训练与 CoreML 等格式导出，自定义数据训练教程完善 / H2 图像分割｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.8（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、CUDA/ROCm（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：`license`、`keywords`、`authors`、`maintainers`、`classifiers`、`matplotlib`、`numpy`、`opencv-python`、`pillow`、`requests`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 arm64v8/ubuntu:latest、pytorch/pytorch:2.14.1-cuda13.2-cudnn9-runtime）；镜像含 CUDA 运行时；README 佐证：pip install ultralytics ｜ pip install -r requirements.txt；README 佐证：pip install ultralytics ｜ pip install -r requirements.txt（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 4. supervision

- **仓库**：https://github.com/roboflow/supervision ｜ **许可**：MIT ｜ **星标**：⭐ 51.7k
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：H1 H2 ｜ **归属**：H · 视觉基础能力
- **项目详情**：We write your reusable computer vision tools. 💜
- **核心能力特点**：能力拆解：H1/H2 可复用计算机视觉工具箱（检测/跟踪/标注校验）｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.10–3.13；依赖约束 Python>=3.10（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、CUDA/ROCm（✅实测（CI 工作流） + ✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`av`、`defusedxml`、`matplotlib`、`numpy`、`pillow`、`pydeprecate`、`pyyaml`、`requests`（✅实测（PyPI requires_dist））
- **运行环境 · 部署要求**：README 佐证：Pip install the supervision package in a **Python>=3.10**（https://www.python.org/） environment. ｜ pip install supervision；PyPI 官方包 supervision 0.32.3（pip/uv 安装）；需配置 API Key/环境变量；README 佐证：Pip install the supervision package in a **Python>=3.10**（https://www.python.org/） environment. ｜ pip install supervision（✅README + ✅实测（PyPI） + 📘文档）

### 5. detectron2

- **仓库**：https://github.com/facebookresearch/detectron2 ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 35.0k
- **最近更新**：2026-12-08（11 天前，活跃）
- **状态**：活跃
- **能力点**：H1 H2 ｜ **归属**：H · 视觉基础能力
- **项目详情**：Detectron2 is a platform for object detection, segmentation and other visual recognition tasks.
- **核心能力特点**：能力拆解：H1 目标检测 / 开放词汇检测：目标检测与分割平台：覆盖检测、实例与全景分割、姿态等任务，附模型库与可导出的部署格式。 / H2 图像分割｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：>=3.7；依赖约束 Pillow>=7.1、pycocotools>=2.0.2（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、macOS、Windows、CUDA/ROCm（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：`Pillow>=7.1`、`matplotlib`、`pycocotools>=2.0.2`、`s package manager, or by
        # choosing the proper pypi package name at https://github.com/skvark/opencv-python
        # Also, avoid adding dependencies that transitively depend on pytorch or opencv.
        # ------------------------------------------------------------
        # The following are pure-python dependencies that should be easily installable.
        # But still be careful when adding more: fewer people are able to use the software
        # with every new dependency added.
        `、`,
        `、`,
        # Lock version of fvcore/iopath because they may have breaking changes
        # NOTE: when updating fvcore/iopath version, make sure fvcore depends
        # on compatible version of iopath.
        `、`,  # required like this to make it pip installable
        `、`3.7`、`docutils`、`sphinx`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 detectron2）；镜像含 CUDA 运行时（✅实测（Dockerfile） + ✅实测（仓库 compose 文件））

### 6. openpose

- **仓库**：https://github.com/CMU-Perceptual-Computing-Lab/openpose ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 34.7k
- **最近更新**：2024-08-03（868 天前，停更风险）
- **状态**：停更868天
- **能力点**：H1 H3 ｜ **归属**：H · 视觉基础能力
- **项目详情**：OpenPose: Real-time multi-person keypoint detection library for body, face, hands, and foot estimation
- **核心能力特点**：能力拆解：H1 目标检测 / 开放词汇检测：实时多人关键点检测库：单图联合检测身体、手部、面部与脚部关键点，运行时不随人数增长，提供 C++ 与 Python 接口及相机标定工具。 / H3 人脸分析（⚠️ 2024-08 后停更）｜吸收路径：🅳读源码
- **开发环境**：CMake + C++ 编译器 ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 7. MMDetection

- **仓库**：https://github.com/open-mmlab/mmdetection ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 33.1k
- **最近更新**：2024-08-21（850 天前，停更风险）
- **状态**：停更850天
- **能力点**：H1 H2 ｜ **归属**：H · 视觉基础能力
- **项目详情**：OpenMMLab Detection Toolbox and Benchmark
- **核心能力特点**：能力拆解：H1/H2 通用目标检测工具箱（训练/推理/评测/基准）｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.7（✅实测（GitHub Actions 工作流版本矩阵））
- **运行环境 · 系统平台**：Linux、跨平台（OS Independent）（✅实测（CI 矩阵） + ✅实测（仓库 pyproject.toml 平台分类器））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 pytorch/pytorch:${PYTORCH}-cuda${CUDA}-cudnn${CUDNN}-devel）；镜像含 CUDA 运行时；README 佐证：<b><font size="5">OpenMMLab platform</font></b> ｜ <a href="https://platform.openmmlab.com">；README 佐证：<b><font size="5">OpenMMLab platform</font></b> ｜ <a href="https://platform.openmmlab.com">（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 8. PaddleDetection

- **仓库**：https://github.com/PaddlePaddle/PaddleDetection ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 14.5k
- **最近更新**：2026-05-28（205 天前，停更风险）
- **状态**：停更205天
- **能力点**：H1 H2 ｜ **归属**：H · 视觉基础能力
- **项目详情**：Object Detection toolkit based on PaddlePaddle. It supports object detection, instance segmentation, multiple object tracking and real-time multi-person keypoint detection.
- **核心能力特点**：能力拆解：H1 目标检测 / 开放词汇检测：检测开发套件：从数据准备、模型选型到训练与部署全流程打通，含实时检测、旋转框、跟踪与行人车辆分析。 / H2 图像分割｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：`tqdm`、`cython`、`shapely`、`llvmlite`、`numba`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 9. GroundingDINO

- **仓库**：https://github.com/IDEA-Research/GroundingDINO ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 10.8k（较 11-20 +14）
- **最近更新**：2024-08-12（859 天前，停更风险）
- **状态**：停更859天 ｜ 研究档案型（权重在 HF/官方服务迭代，非退场）
- **能力点**：H1 ｜ **归属**：H · 视觉基础能力
- **项目详情**：[ECCV 2024] Official implementation of the paper "Grounding DINO: Marrying DINO with Grounded Pre-Training for Open-Set Object Detection"
- **核心能力特点**：能力拆解：H1 开放词汇检测｜吸收路径：🅰
- **历史体检结论**：权重在 HF 迭代，本仓是训练/推理代码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：CUDA ≥11.3（✅实测（README 安装说明「cuda-11.3」））
- **运行环境 · 系统平台**：CUDA/ROCm、纯 CPU 可跑（📘文档）
- **运行环境 · 依赖项**：`torch`、`torchvision`、`transformers`、`addict`、`yapf`、`timm`、`numpy`、`opencv-python`、`supervision`、`pycocotools`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 pytorch/pytorch:2.1.2-cuda12.1-cudnn8-runtime）；镜像含 CUDA 运行时；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：:sunflower: [Try our Official Huggingface Demo（https://huggingface.co/spaces/ShilongLiu/Grounding_DINO_demo）] ｜ **2023/03/28**: Add a demo（https://huggingface.co/spaces/ShilongLiu/Grounding_DINO_demo） on Hugging Face Space!；README 佐证：:sunflower: [Try our Official Huggingface Demo（https://huggingface.co/spaces/ShilongLiu/Grounding_DINO_demo）] ｜ **2023/03/28**: Add a demo（https://huggingface.co/spaces/ShilongLiu/Grounding_DINO_demo） on Hugging Face Space!（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 10. yolov3

- **仓库**：https://github.com/ultralytics/yolov3 ｜ **许可**：AGPL-3.0 ｜ **星标**：⭐ 10.7k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：H1 ｜ **归属**：H · 视觉基础能力
- **项目详情**：PyTorch implementation of YOLOv3, YOLOv3-SPP, and YOLOv3-tiny for real-time object detection with training, validation, inference, and multi-format export.
- **核心能力特点**：能力拆解：H1 目标检测 / 开放词汇检测：YOLOv3 系列官方 PyTorch 实现：训练/验证/推理/导出全工具链，PyTorch Hub 一行加载，detect.py 支持摄像头、视频、截图、RTSP 流等多源输入，可导出 ONNX、TensorRT、CoreML 等格式｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 11. rf-detr

- **仓库**：https://github.com/roboflow/rf-detr ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 10.3k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：H1 ｜ **归属**：H · 视觉基础能力
- **项目详情**：RF-DETR is a real-time object detection and segmentation model architecture developed by Roboflow, SOTA on COCO, designed for fine-tuning. [ICLR 2026]
- **核心能力特点**：能力拆解：H1 目标检测 / 开放词汇检测：实时目标检测与分割架构：以视觉 Transformer 为主干，同时支持检测、实例分割与关键点检测，按规模提供多档模型，面向微调与商用部署。｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 12. YOLO-World

- **仓库**：https://github.com/AILab-CVC/YOLO-World ｜ **许可**：GPL-3.0 ｜ **星标**：⭐ 6.6k
- **最近更新**：2025-02-26（661 天前，停更风险）
- **状态**：停更661天
- **能力点**：H1 ｜ **归属**：H · 视觉基础能力
- **项目详情**：[CVPR 2024] Real-Time Open-Vocabulary Object Detection
- **核心能力特点**：能力拆解：H1 实时开放词汇目标检测（文本驱动类别）｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>= 3.7（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux（✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：`keywords`、`authors`、`license`、`classifiers`、`wheel`、`torch`、`torchvision`、`transformers`、`tokenizers`、`numpy`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 nvidia/cuda:11.8.0-devel-ubuntu22.04）；镜像含 CUDA 运行时；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：[2024-2-1]: We deploy the YOLO-World demo on HuggingFace 🤗（https://huggingface.co/spaces/stevengrove/YOLO-World）, you can try it now! ｜ <th>Model</th><th>Resolution</th><th>Training</th><th>Data</th><th>Model Weights</th>；README 佐证：[2024-2-1]: We deploy the YOLO-World demo on HuggingFace 🤗（https://huggingface.co/spaces/stevengrove/YOLO-World）, you can try it now! ｜ <th>Model</th><th>Resolution</th><th>Training</th><th>Data</th><th>Model Weights</th>（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 13. EfficientViT

- **仓库**：https://github.com/mit-han-lab/efficientvit ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 3.4k
- **最近更新**：2025-09-05（470 天前，停更风险）
- **状态**：停更470天
- **能力点**：H1 ｜ **归属**：H · 视觉基础能力
- **项目详情**：Efficient vision foundation models for high-resolution generation and perception.
- **核心能力特点**：能力拆解：H1 检测/开放词汇：高分辨率视觉基础模型（分割/深度多任务）｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python ≥3.9（参考下限）；依赖约束 python=3.10（✅README（依赖版本约束））
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：`torch`、`torchvision`、`torchmetrics`、`numpy`、`timm`、`einops`、`opencv-python`、`tqdm`、`torchprofile`、`scipy`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：!demo（https://huggingface.co/mit-han-lab/dc-ae-f64c128-in-1.0/resolve/main/assets/dc_ae_demo.gif） ｜ !GazeSAM demo（https://huggingface.co/mit-han-lab/efficientvit-sam/resolve/main/gazesam/efficientvit_gazesam_demo.gif）；README 佐证：!demo（https://huggingface.co/mit-han-lab/dc-ae-f64c128-in-1.0/resolve/main/assets/dc_ae_demo.gif） ｜ !GazeSAM demo（https://huggingface.co/mit-han-lab/efficientvit-sam/resolve/main/gazesam/efficientvit_gazesam_demo.gif）（✅README）

### 14. InternImage

- **仓库**：https://github.com/OpenGVLab/InternImage ｜ **许可**：MIT ｜ **星标**：⭐ 2.9k
- **最近更新**：2025-03-25（634 天前，停更风险）
- **状态**：停更634天
- **能力点**：H1 ｜ **归属**：H · 视觉基础能力
- **项目详情**：[CVPR 2023 Highlight] InternImage: Exploring Large-Scale Vision Foundation Models with Deformable Convolutions
- **核心能力特点**：能力拆解：H1 检测/开放词汇：大尺度视觉基础模型（卷积 + Transformer）｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（PyPI 包 `internimage`） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux（📘文档）
- **运行环境 · 依赖项**：`chardet`、`iso3166`、`jupyter`、`matplotlib`、`ninja`、`numpy`、`opencv-python`、`openmim`、`ortools`、`scikit-learn`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：pip install -e . ｜ For more details on building custom ops, please referring to this document（https://github.com/open-mmlab/mmdeploy/blob/master/docs/en/01-how-to-build/linux-x86_64.md）.；PyPI 官方包 internimage 0.0.1.dev0（pip/uv 安装）；README 佐证：pip install -e . ｜ For more details on building custom ops, please referring to this document（https://github.com/open-mmlab/mmdeploy/blob/master/docs/en/01-how-to-build/linux-x86_64.md）.（✅README + ✅实测（PyPI））

### 15. OmDet

- **仓库**：https://github.com/om-ai-lab/OmDet ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 1.4k
- **最近更新**：2026-03-12（282 天前，停更风险）
- **状态**：停更282天
- **能力点**：H1 ｜ **归属**：H · 视觉基础能力
- **项目详情**：Real-time and accurate open-vocabulary end-to-end object detection
- **核心能力特点**：能力拆解：H1 检测/开放词汇：实时开放词汇端到端目标检测｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：`timm`、`transformers`、`lmdb`、`Pillow`、`ftfy`、`joblib`、`opencv-python`、`pydantic`、`fastapi`、`uvicorn`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：scenarios while maintaining high detection performance. ｜ 4. The inference speed of OmDetTurbo-Base on the COCO val2017 dataset reach **100.2** FPS on an A100 GPU.；README 佐证：scenarios while maintaining high detection performance. ｜ 4. The inference speed of OmDetTurbo-Base on the COCO val2017 dataset reach **100.2** FPS on an A100 GPU.（✅README）

### 16. Awesome-Open-Vocabulary-Object-Detection

- **仓库**：https://github.com/witnessai/Awesome-Open-Vocabulary-Object-Detection ｜ **许可**：未检出 ｜ **星标**：⭐ 424
- **最近更新**：2025-05-13（585 天前，停更风险）
- **状态**：停更585天
- **能力点**：H1 ｜ **归属**：H · 视觉基础能力
- **项目详情**：A curated list of papers, datasets and resources pertaining to open vocabulary object detection.
- **核心能力特点**：能力拆解：H1 检测/开放词汇：开放词汇目标检测的论文、数据集与资源清单｜吸收路径：🅳读源码
- **开发环境**：（仓库无语言元数据，以官方仓库声明为准） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

<a id="grp-depth"></a>
## 深度估计与视觉基础模型（4 项）

> 「理解空间」的一类：单目度量深度、视频一致深度，以及可多任务复用的视觉基础模型。对应《能力索引》**能力编号 H1（视觉底座侧）**。**选型要点**：深度估计优先用基础模型（Depth-Anything-V2 / ml-depth-pro）再微调，别从零训；要通用视觉表征看 InternImage / EfficientViT 这类高分辨率 VFM。

### 1. Depth-Anything-V2

- **仓库**：https://github.com/DepthAnything/Depth-Anything-V2 ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 9.2k
- **最近更新**：2026-03-24（270 天前，停更风险）
- **状态**：停更270天
- **能力点**：H1 ｜ **归属**：H · 视觉基础能力
- **项目详情**：[NeurIPS 2024] Depth Anything V2. A More Capable Foundation Model for Monocular Depth Estimation
- **核心能力特点**：能力拆解：H1 检测/开放词汇：深度估计基础模型（单图度量深度）｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Android、浏览器/Web（📘文档）
- **运行环境 · 依赖项**：`gradio_imageslider`、`gradio`、`matplotlib`、`opencv-python`、`torch`、`torchvision`、`open3d`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：Depth-Anything-V2-Small | 24.8M | Download（https://huggingface.co/depth-anything/Depth-Anything-V2-Small/resolve/main/depth_anything_v2_vits.pth?download=true） | ｜ Depth-Anything-V2-Base | 97.5M | Download（https://huggingface.co/depth-anything/Depth-Anything-V2-Base/resolve/main/depth_anything_v2_vitb.pth?download=true） |；README 佐证：Depth-Anything-V2-Small | 24.8M | Download（https://huggingface.co/depth-anything/Depth-Anything-V2-Small/resolve/main/depth_anything_v2_vits.pth?download=true） | ｜ Depth-Anything-V2-Base | 97.5M | Download（https://huggingface.co/depth-anything/Depth-Anything-V2-Base/resolve/main/depth_anything_v2_vitb.pth?download=true） |（✅README）

### 2. ml-depth-pro

- **仓库**：https://github.com/apple-aiml-research/ml-depth-pro ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 5.8k
- **最近更新**：2026-09-11（99 天前）
- **状态**：活跃
- **能力点**：H1 ｜ **归属**：H · 视觉基础能力
- **项目详情**：Depth Pro: Sharp Monocular Metric Depth in Less Than a Second.
- **核心能力特点**：能力拆解：H1 检测/开放词汇：亚秒级锐利单目度量深度（Apple）｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python ≥3.9（参考下限）；依赖约束 python=3.9（✅README（依赖版本约束））
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：`torch`、`torchvision`、`timm`、`numpy`、`pillow_heif`、`matplotlib`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：We recommend setting up a virtual environment. Using e.g. miniconda, the depth_pro package can be installed via: ｜ conda create -n depth-pro -y python=3.9；README 佐证：We recommend setting up a virtual environment. Using e.g. miniconda, the depth_pro package can be installed via: ｜ conda create -n depth-pro -y python=3.9（✅README）

### 3. monodepth2

- **仓库**：https://github.com/nianticlabs/monodepth2 ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 4.5k
- **最近更新**：2026-11-02（47 天前）
- **状态**：活跃
- **能力点**：H1 ｜ **归属**：H · 视觉基础能力
- **项目详情**：[ICCV 2019] Monocular depth estimation from a single image
- **核心能力特点**：能力拆解：H1 检测/开放词汇：经典单目深度估计实现｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（PyPI 包 `monodepth2`） ｜ **版本要求**：>=3.6；依赖约束 pytorch=0.4.1、torchvision=0.2.1、tensorboardX==1.4（✅实测（PyPI requires_python））
- **运行环境 · 系统平台**：Linux、CUDA/ROCm（📘文档）
- **运行环境 · 依赖项**：CUDA/ROCm 加速环境（📘文档）
- **运行环境 · 部署要求**：README 佐证：Assuming a fresh Anaconda（https://www.anaconda.com/download/） distribution, you can install the dependencies with: ｜ conda install pytorch=0.4.1 torchvision=0.2.1 -c pytorch；PyPI 官方包 monodepth2 1.0.0（pip/uv 安装）；README 佐证：Assuming a fresh Anaconda（https://www.anaconda.com/download/） distribution, you can install the dependencies with: ｜ conda install pytorch=0.4.1 torchvision=0.2.1 -c pytorch（✅README + ✅实测（PyPI））

### 4. Video-Depth-Anything

- **仓库**：https://github.com/DepthAnything/Video-Depth-Anything ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 2.4k
- **最近更新**：2025-10-07（438 天前，停更风险）
- **状态**：停更438天
- **能力点**：H1 ｜ **归属**：H · 视觉基础能力
- **项目详情**：[CVPR 2025 Highlight] Video Depth Anything: Consistent Depth Estimation for Super-Long Videos
- **核心能力特点**：能力拆解：H1 检测/开放词汇：视频一致性深度估计｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：`numpy`、`torch`、`torchvision`、`opencv-python`、`matplotlib`、`pillow`、`imageio`、`imageio-ffmpeg`、`decord`、`xformers`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：**2025-02-08:** 🚀🚀🚀 Inference speed and memory usage improvement ｜ <th colspan="2">GPU VRAM (GB)</th>；README 佐证：**2025-02-08:** 🚀🚀🚀 Inference speed and memory usage improvement ｜ <th colspan="2">GPU VRAM (GB)</th>（✅README）

<a id="grp-pose"></a>
## 姿态估计（2 项）

> 「人的骨架在哪」的一类：全身/手部姿态估计与关键点基准。对应《能力索引》**能力编号 H1（视觉底座侧）**。**选型要点**：多人全身用 AlphaPose / MMPose，工具箱与基准优先 MMPose。

### 1. AlphaPose

- **仓库**：https://github.com/MVIG-SJTU/AlphaPose ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 8.6k
- **最近更新**：2024-05-13（950 天前，停更风险）
- **状态**：停更950天
- **能力点**：H1 ｜ **归属**：H · 视觉基础能力
- **项目详情**：Real-Time and Accurate Full-Body Multi-Person Pose Estimation&Tracking System
- **核心能力特点**：能力拆解：H1 检测/开放词汇：实时全身多人姿态估计｜吸收路径：🅱
- **开发环境**：pip / uv / conda（PyPI 包 `alphapose`） ｜ **版本要求**：>=3（✅实测（PyPI requires_python））
- **运行环境 · 系统平台**：GPU 加速、Windows、Linux（✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`pycocotools`、`scipy`、`timm`、`torch`、`torchvision`（✅实测（PyPI requires_dist））
- **运行环境 · 部署要求**：README 佐证：AlphaPose supports both Linux and **Windows!**；PyPI 官方包 alphapose 1.1（pip/uv 安装）；README 佐证：AlphaPose supports both Linux and **Windows!**（✅README + ✅实测（PyPI））

### 2. mmpose

- **仓库**：https://github.com/open-mmlab/mmpose ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 8.1k
- **最近更新**：2025-08-04（502 天前，停更风险）
- **状态**：停更502天
- **能力点**：H1 ｜ **归属**：H · 视觉基础能力
- **项目详情**：OpenMMLab Pose Estimation Toolbox and Benchmark.
- **核心能力特点**：能力拆解：H1 检测/开放词汇：OpenMMLab 姿态估计工具箱与基准｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.7–3.9（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Windows、CUDA/ROCm（✅实测（CI 工作流） + ✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`xtcocotools`（✅实测（PyPI requires_dist））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 pytorch/pytorch:${PYTORCH}-cuda${CUDA}-cudnn${CUDNN}-devel）；镜像含 CUDA 运行时；README 佐证：<b>OpenMMLab platform</b> ｜ <a href="https://platform.openmmlab.com">；PyPI 官方包 mmpose 1.3.2（pip/uv 安装）；README 佐证：<b>OpenMMLab platform</b> ｜ <a href="https://platform.openmmlab.com">（✅README + ✅实测（Dockerfile） + ✅实测（PyPI） + ✅实测（仓库 Dockerfile））

<a id="grp-segment"></a>
## 分割与 3D 重建（16 项）

> 「像素/几何属于谁」的两类：通用与实例分割，以及以 3D 高斯泼溅为代表的新一代 3D 场景表示。对应《能力索引》**能力编号 H2 图像分割**。**选型要点**：2D 分割用 SAM2 系；3D 重建/渲染用 3DGS（gaussian-splatting 原始实现 + gsplat 加速）。

### 1. segment-anything

- **仓库**：https://github.com/facebookresearch/segment-anything ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 55.2k（较 11-20 +14）
- **最近更新**：2024-09-18（822 天前，停更风险）
- **状态**：停更822天 ｜ 研究档案型（权重在 HF/官方服务迭代，非退场）
- **能力点**：H2 ｜ **归属**：H · 视觉基础能力
- **项目详情**：The repository provides code for running inference with the SegmentAnything Model (SAM), links for downloading the trained model checkpoints, and example notebooks that show how to use the model.
- **核心能力特点**：能力拆解：H2 分割｜吸收路径：🅰
- **历史体检结论**：权重在 HF 迭代（已出 SAM2），本仓是发布说明
- **开发环境**：推理框架侧（vLLM / SGLang / transformers）+ 权重文件（不在本仓库） ｜ **版本要求**：未检出（权重与模型发布类：仓库主体是权重/模型发布；运行前提在推理框架与权重版本（vLLM/transformers + 权重文件），不在仓库内声明版本下限；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：权重与模型发布类）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：pip install git+https://github.com/facebookresearch/segment-anything.git ｜ cd segment-anything; pip install -e .；README 佐证：pip install git+https://github.com/facebookresearch/segment-anything.git ｜ cd segment-anything; pip install -e .（✅README）

### 2. rembg

- **仓库**：https://github.com/danielgatis/rembg ｜ **许可**：MIT ｜ **星标**：⭐ 25.7k（较 11-20 +113）
- **最近更新**：2026-11-24（25 天前，活跃）
- **状态**：活跃
- **能力点**：H2 ｜ **归属**：H · 视觉基础能力
- **项目详情**：Rembg is a tool to remove images background
- **核心能力特点**：能力拆解：H2 抠图｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.13（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Windows、CUDA/ROCm（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`jsonschema`、`numpy`、`pillow`、`pooch`、`pymatting`、`scikit-image`、`scipy`、`tqdm`、CUDA/ROCm 加速环境（✅实测（PyPI requires_dist） + 📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 app）；镜像含 CUDA 运行时；README 佐证：pip install "rembg[cpu]" # for library ｜ pip install "rembg[cpu,cli]" # for library + cli；PyPI 官方包 rembg 2.0.88（pip/uv 安装）；需配置 API Key/环境变量；README 佐证：pip install "rembg[cpu]" # for library ｜ pip install "rembg[cpu,cli]" # for library + cli（✅README + ✅实测（Dockerfile） + ✅实测（PyPI） + ✅实测（仓库 compose 文件） + 📘文档）

### 3. Mask_RCNN

- **仓库**：https://github.com/matterport/Mask_RCNN ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 25.6k
- **最近更新**：2024-06-07（925 天前，停更风险）
- **状态**：停更925天
- **能力点**：H2 ｜ **归属**：H · 视觉基础能力
- **项目详情**：Mask R-CNN for object detection and instance segmentation on Keras and TensorFlow
- **核心能力特点**：能力拆解：H2 分割/3D：实例分割经典实现（检测+掩码一体）｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：>=3.4（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：跨平台（OS Independent）、Windows、Linux（✅实测（仓库 pyproject.toml 平台分类器） + 📘文档）
- **运行环境 · 依赖项**：`numpy`、`scipy`、`Pillow`、`cython`、`matplotlib`、`scikit-image`、`tensorflow`、`keras`、`opencv-python`、`h5py`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：ParallelModel class for multi-GPU training ｜ gradients (sum vs mean across batches and GPUs). Or, maybe the official model uses gradient；README 佐证：ParallelModel class for multi-GPU training ｜ gradients (sum vs mean across batches and GPUs). Or, maybe the official model uses gradient（✅README）

### 4. gaussian-splatting

- **仓库**：https://github.com/graphdeco-inria/gaussian-splatting ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 24.6k
- **最近更新**：2025-10-17（428 天前，停更风险）
- **状态**：停更428天
- **能力点**：H2 ｜ **归属**：H · 视觉基础能力
- **项目详情**：Original reference implementation of "3D Gaussian Splatting for Real-Time Radiance Field Rendering"
- **核心能力特点**：能力拆解：H2 分割/3D：3D 高斯泼溅原始实现（NeRF 之后的 3D 表达主流）｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（PyPI 包 `gaussian-splatting`） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Windows、CUDA/ROCm（📘文档）
- **运行环境 · 依赖项**：`cudatoolkit=11.6`、`plyfile`、`python=3.7.13`、`pip=22.3.1`、`pytorch=1.12.1`、`torchaudio=0.12.1`、`torchvision=0.13.1`、`tqdm`、`opencv-python`、`joblib`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：Bernhard Kerbl*, Georgios Kopanas*, Thomas Leimkühler, George Drettakis (* indicates equal contribution)<br> ｜ author       = {Kerbl, Bernhard and Kopanas, Georgios and Leimk{\"u}hler, Thomas and Drettakis, George},；PyPI 官方包 gaussian-splatting 2.12.3（pip/uv 安装）；README 佐证：Bernhard Kerbl*, Georgios Kopanas*, Thomas Leimkühler, George Drettakis (* indicates equal contribution)<br> ｜ author       = {Kerbl, Bernhard and Kopanas, Georgios and Leimk{\"u}hler, Thomas and Drettakis, George},（✅README + ✅实测（PyPI））

### 5. HivisionIDPhotos

- **仓库**：https://github.com/Zeyi-Lin/HivisionIDPhotos ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 21.8k
- **最近更新**：2026-07-03（169 天前）
- **状态**：活跃
- **能力点**：H2 ｜ **归属**：H · 视觉基础能力
- **项目详情**：⚡️HivisionIDPhotos: a lightweight and efficient AI ID photos tools. 一个轻量级的AI证件照制作算法。
- **核心能力特点**：能力拆解：H2 图像分割：AI 证件照制作算法：轻量人像抠图（MODNet 等权重纯离线 CPU 快速推理）、按规格生成标准证件照与六寸排版照、智能换底色、美颜与人脸旋转对齐，提供 Python 推理、API 服务与 Docker 部署｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.10；依赖约束 Python>=3.7（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、容器化(Docker)、Windows、macOS、CUDA/ROCm（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：CUDA/ROCm 加速环境（📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 python:3.10-slim）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：- TRIO（https://pytrio.cn/home）：一个新型的AI计算平台（Tinker Like），让模型训练者无需维护复杂GPU基础设施，在个人电脑就可以轻松做llm sft/rl训练，训推均按token计费而非GPU时，支持弹性扩展，同时开20个实验不再困难。 ｜ 2024.09.22: Gradio Demo增加**野兽模式**，可设置内存加载策略 | API接口增加**dpi、face_alignment**参数；README 佐证：- TRIO（https://pytrio.cn/home）：一个新型的AI计算平台（Tinker Like），让模型训练者无需维护复杂GPU基础设施，在个人电脑就可以轻松做llm sft/rl训练，训推均按token计费而非GPU时，支持弹性扩展，同时开20个实验不再困难。 ｜ 2024.09.22: Gradio Demo增加**野兽模式**，可设置内存加载策略 | API接口增加**dpi、face_alignment**参数（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 6. segment-anything-2

- **仓库**：https://github.com/facebookresearch/sam2 ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 20.2k（较 11-20 +63）
- **最近更新**：2026-05-30（203 天前，停更风险）
- **状态**：改名→facebookresearch/sam2（原 facebookresearch/segment-anything-2） ｜ 停更203天 ｜ 研究档案型（权重在 HF/官方服务迭代，非退场）
- **能力点**：H2 ｜ **归属**：H · 视觉基础能力
- **项目详情**：The repository provides code for running inference with the Meta Segment Anything Model 2 (SAM 2), links for downloading the trained model checkpoints, and example notebooks that show how to use the model.
- **核心能力特点**：能力拆解：H2 视频分割｜吸收路径：🅰
- **历史体检结论**：权重在 HF 迭代，本仓是发布说明
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.10.0（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、Windows（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker Compose 编排（含 backend、frontend）；README 佐证：pip install -e . ｜ If you are installing on Windows, it's strongly recommended to use Windows Subsystem for Linux (WSL)（https://learn.microsoft.com/en-us/windows/wsl/install） with Ubuntu.；PyPI 官方包 sam2 1.1.0（pip/uv 安装）；README 佐证：pip install -e . ｜ If you are installing on Windows, it's strongly recommended to use Windows Subsystem for Linux (WSL)（https://learn.microsoft.com/en-us/windows/wsl/install） with Ubuntu.（✅README + ✅实测（PyPI） + ✅实测（仓库 compose 文件））

### 7. sam3

- **仓库**：https://github.com/facebookresearch/sam3 ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 12.5k
- **最近更新**：2026-12-11（8 天前，活跃）
- **状态**：活跃
- **能力点**：H1 H2 ｜ **归属**：H · 视觉基础能力
- **项目详情**：The repository provides code for running inference and finetuning with the Meta Segment Anything Model 3 (SAM 3), links for downloading the trained model checkpoints, and example notebooks that show how to use the model.
- **核心能力特点**：能力拆解：H2 图像分割：可提示分割基础模型：用文字、点、框或掩码指定目标，在图像与视频中检测、分割并跟踪全部实例。 / H1 目标检测 / 开放词汇检测｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.12；依赖约束 python=3.12、torch==2.10.0（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、CUDA/ROCm（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：CUDA/ROCm 加速环境（📘文档）
- **运行环境 · 部署要求**：README 佐证：03/27/2026 -- SAM 3.1 Object Multiplex is released. It introduces a shared-memory approach for joint multi-object tracking that is significantly faster without sacrificing accuracy.** ｜ A new suite of improved model checkpoints (denoted as **SAM 3.1**) are released on Hugging Face（https://huggingface.co/facebook/sam3.1）. See RELEASE_SAM3p1.md（RELEASE_SAM3p1.md） for full details.；README 佐证：03/27/2026 -- SAM 3.1 Object Multiplex is released. It introduces a shared-memory approach for joint multi-object tracking that is significantly faster without sacrificing accuracy.** ｜ A new suite of improved model checkpoints (denoted as **SAM 3.1**) are released on Hugging Face（https://huggingface.co/facebook/sam3.1）. See RELEASE_SAM3p1.md（RELEASE_SAM3p1.md） for full details.（✅README）

### 8. segmentation_models.pytorch

- **仓库**：https://github.com/qubvel-org/segmentation_models.pytorch ｜ **许可**：MIT ｜ **星标**：⭐ 11.8k
- **最近更新**：2026-12-08（11 天前，活跃）
- **状态**：活跃
- **能力点**：H2 ｜ **归属**：H · 视觉基础能力
- **项目详情**：Semantic segmentation models with 500+ pretrained convolutional and transformer-based backbones.
- **核心能力特点**：能力拆解：H2 图像分割：PyTorch 语义分割库 SMP：12 种编码器-解码器架构（Unet、Segformer、DPT 等）与 800+ 预训练卷积/Transformer 骨干（含 timm），两行代码建模，内置 Dice/Jaccard 等损失指标，ONNX 导出友好｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.11（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`license-files`、`authors`、`classifiers`、`dynamic`、`huggingface-hub`、`numpy`、`pillow`、`safetensors`、`timm`、`torch`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：800+ **pretrained** convolution- and transform-based encoders, including timm（https://github.com/huggingface/pytorch-image-models） support ｜ DPT | paper（https://arxiv.org/abs/2103.13413） | docs（https://smp.readthedocs.io/en/latest/models.html#dpt） | checkpoints（https://huggingface.co/collections/smp-hub/dpt-67f30487327c0599a0c62d68） |；README 佐证：800+ **pretrained** convolution- and transform-based encoders, including timm（https://github.com/huggingface/pytorch-image-models） support ｜ DPT | paper（https://arxiv.org/abs/2103.13413） | docs（https://smp.readthedocs.io/en/latest/models.html#dpt） | checkpoints（https://huggingface.co/collections/smp-hub/dpt-67f30487327c0599a0c62d68） |（✅README）

### 9. SuperSplat

- **仓库**：https://github.com/playcanvas/supersplat ｜ **许可**：MIT ｜ **星标**：⭐ 10.7k
- **最近更新**：2026-11-27（22 天前，活跃）
- **状态**：活跃
- **能力点**：H2 ｜ **归属**：H · 视觉基础能力
- **项目详情**：3D Gaussian Splat Editor
- **核心能力特点**：能力拆解：H2 分割/3D：浏览器端 3D 高斯泼溅编辑器｜吸收路径：🅱
- **开发环境**：Node.js + npm/pnpm（npm 包 supersplat） ｜ **版本要求**：Node.js >=20.19.0（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：Linux、浏览器/Web、WebGPU、GPU 加速（✅实测（CI 矩阵） + ✅实测（GitHub topics））
- **运行环境 · 依赖项**：`@playcanvas/eslint-config`、`@playcanvas/pcui`、`@playcanvas/splat-transform`、`@rollup/plugin-alias`、`@rollup/plugin-image`、`@rollup/plugin-json`、`@rollup/plugin-node-resolve`、`@rollup/plugin-terser`、`@rollup/plugin-typescript`、`@types/wicg-file-system-access`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：npm install（✅README）

### 10. PaddleSeg

- **仓库**：https://github.com/PaddlePaddle/PaddleSeg ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 9.4k
- **最近更新**：2026-02-05（317 天前，停更风险）
- **状态**：停更317天
- **能力点**：H2 ｜ **归属**：H · 视觉基础能力
- **项目详情**：Easy-to-use image segmentation library with awesome pre-trained model zoo, supporting wide-range of practical tasks in Semantic Segmentation, Interactive Segmentation, Panoptic Segmentation, Image Matting, 3D Segmentation, etc.
- **核心能力特点**：能力拆解：H2 图像分割：飞桨图像分割开发套件：45+ 分割算法、140+ 预训练模型，覆盖语义/交互式分割、Matting、全景分割与 3D 医疗分割，配置化驱动，打通标注-训练-压缩-部署全流程并支持多种国产芯片部署｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：`paddlelabel_ml`、`SimpleITK`、`GDAL`、`rasterio`、`vtk`、`pyqt5`、`qtpy`、`opencv-python`、`scipy`、`paddleseg`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 11. awesome-3D-gaussian-splatting

- **仓库**：https://github.com/MrNeRF/awesome-3D-gaussian-splatting ｜ **许可**：MIT ｜ **星标**：⭐ 9.0k
- **最近更新**：2026-11-25（24 天前，活跃）
- **状态**：活跃
- **能力点**：H2 ｜ **归属**：H · 视觉基础能力
- **项目详情**：Curated list of papers and resources focused on 3D Gaussian Splatting, intended to keep pace with the anticipated surge of research in the coming months.
- **核心能力特点**：能力拆解：H2 分割/3D：3D 高斯泼溅论文与资源清单｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.10（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Windows、macOS、iOS、浏览器/Web、CUDA/ROCm（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`arxiv`、`certifi`、`cffi`、`charset-normalizer`、`cryptography`、`Deprecated`、`feedparser`、`idna`、`pdf2image`、`pillow`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：OpenSplat（https://github.com/pierotofy/OpenSplat） | C++/CPU/GPU | AGPL-3.0 | Cross-platform solution | ｜ Grendel Distributed 3DGS（https://github.com/nyu-systems/Grendel-GS） | Python/CUDA | Apache-2.0 | Multi-GPU distributed training |；README 佐证：OpenSplat（https://github.com/pierotofy/OpenSplat） | C++/CPU/GPU | AGPL-3.0 | Cross-platform solution | ｜ Grendel Distributed 3DGS（https://github.com/nyu-systems/Grendel-GS） | Python/CUDA | Apache-2.0 | Multi-GPU distributed training |（✅README）

### 12. gsplat

- **仓库**：https://github.com/nerfstudio-project/gsplat ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 6.0k
- **最近更新**：2026-09-19（91 天前）
- **状态**：活跃
- **能力点**：H2 ｜ **归属**：H · 视觉基础能力
- **项目详情**：CUDA accelerated rasterization of gaussian splatting
- **核心能力特点**：能力拆解：H2 分割/3D：CUDA 加速的高斯泼溅光栅化｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.10（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、CUDA/ROCm、Windows（✅实测（CI 工作流） + ✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`rich`、CUDA/ROCm 加速环境（✅实测（PyPI requires_dist） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：**PyTorch 2.7+ is now required**, with improved CUDA 12.8 and 13.2 build compatibility. ｜ **CUDA 13 and NumPy 2 support**.；PyPI 官方包 gsplat 1.5.3（pip/uv 安装）；README 佐证：**PyTorch 2.7+ is now required**, with improved CUDA 12.8 and 13.2 build compatibility. ｜ **CUDA 13 and NumPy 2 support**.（✅README + ✅实测（PyPI））

### 13. YOLACT

- **仓库**：https://github.com/dbolya/yolact ｜ **许可**：MIT ｜ **星标**：⭐ 5.3k
- **最近更新**：2025-09-09（466 天前，停更风险）
- **状态**：停更466天
- **能力点**：H2 ｜ **归属**：H · 视觉基础能力
- **项目详情**：A simple, fully convolutional model for real-time instance segmentation.
- **核心能力特点**：能力拆解：H2 分割/3D：实时实例分割（anchor-free）｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：CUDA/ROCm（📘文档）
- **运行环境 · 依赖项**：CUDA/ROCm 加速环境（📘文档）
- **运行环境 · 部署要求**：README 佐证：Using Anaconda（https://www.anaconda.com/distribution/） ｜ Run conda env create -f environment.yml；README 佐证：Using Anaconda（https://www.anaconda.com/distribution/） ｜ Run conda env create -f environment.yml（✅README）

### 14. dreamgaussian

- **仓库**：https://github.com/dreamgaussian/dreamgaussian ｜ **许可**：MIT ｜ **星标**：⭐ 4.4k
- **最近更新**：2024-01-02（1082 天前，停更风险）
- **状态**：停更1082天
- **能力点**：H2 ｜ **归属**：H · 视觉基础能力
- **项目详情**：[ICLR 2024 Oral] Generative Gaussian Splatting for Efficient 3D Content Creation
- **核心能力特点**：能力拆解：H2 分割/3D：生成式高斯泼溅（少样本 3D 资产生成）｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Windows、Linux、CUDA/ROCm（📘文档）
- **运行环境 · 依赖项**：`tqdm`、`rich`、`ninja`、`numpy`、`pandas`、`scipy`、`scikit-learn`、`matplotlib`、`opencv-python`、`imageio`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：Gradio demo（https://huggingface.co/spaces/jiawei011/dreamgaussian） ｜ pip install -r requirements.txt；README 佐证：Gradio demo（https://huggingface.co/spaces/jiawei011/dreamgaussian） ｜ pip install -r requirements.txt（✅README）

### 15. segment-geospatial

- **仓库**：https://github.com/opengeos/segment-geospatial ｜ **许可**：MIT ｜ **星标**：⭐ 4.2k
- **最近更新**：2026-12-09（10 天前，活跃）
- **状态**：活跃
- **能力点**：G4 H2 ｜ **归属**：H · 视觉基础能力
- **项目详情**：A Python package for segmenting geospatial data with the Segment Anything Model (SAM)
- **核心能力特点**：能力拆解：H2 图像分割：遥感影像分割工具：把可提示分割模型接到地理数据上，支持瓦片下载、文本提示与矢量结果导出。 / G4 气象/地球科学基础模型｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.10（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、Windows、macOS、CUDA/ROCm（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`dynamic`、`license`、`keywords`、`classifiers`、`authors`、`gdown`、`geopandas`、`huggingface_hub`、`matplotlib`、`numpy`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 jupyter/base-notebook:latest）；README 佐证：Install pixi (Linux/macOS) ｜ Or on Windows (PowerShell)；README 佐证：Install pixi (Linux/macOS) ｜ Or on Windows (PowerShell)（✅README + ✅实测（仓库 Dockerfile））

### 16. SOLO

- **仓库**：https://github.com/WXinlong/SOLO ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 1.8k
- **最近更新**：2023-12-26（1089 天前，停更风险）
- **状态**：停更1089天
- **能力点**：H2 ｜ **归属**：H · 视觉基础能力
- **项目详情**：SOLO and SOLOv2 for instance segmentation, ECCV 2020 & NeurIPS 2020.
- **核心能力特点**：能力拆解：H2 分割/3D：实例分割（按网格划分子类别）｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（PyPI 包 `solo`） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：跨平台（OS Independent）（✅实测（仓库 pyproject.toml 平台分类器））
- **运行环境 · 依赖项**：`recommonmark`、`sphinx`、`sphinx_markdown_tables`、`sphinx_rtd_theme`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 pytorch/pytorch:${PYTORCH}-cuda${CUDA}-cudnn${CUDNN}-devel）；镜像含 CUDA 运行时；README 佐证：SOLO_R50_1x | No | 77ms | 32.9 | download（https://huggingface.co/xinlongwang/SOLO/resolve/main/SOLO_R50_1x.pth?download=true） ｜ SOLO_R50_3x | Yes | 77ms |  35.8 | download（https://huggingface.co/xinlongwang/SOLO/resolve/main/SOLO_R50_3x.pth?download=true）；PyPI 官方包 solo 0.0.1（pip/uv 安装）；README 佐证：SOLO_R50_1x | No | 77ms | 32.9 | download（https://huggingface.co/xinlongwang/SOLO/resolve/main/SOLO_R50_1x.pth?download=true） ｜ SOLO_R50_3x | Yes | 77ms |  35.8 | download（https://huggingface.co/xinlongwang/SOLO/resolve/main/SOLO_R50_3x.pth?download=true）（✅README + ✅实测（Dockerfile） + ✅实测（PyPI） + ✅实测（仓库 Dockerfile））

<a id="grp-face"></a>
## 人脸识别与图像质量（17 项）

> 「这是谁 / 这张图好不好」的两类：人脸识别与活体检测，以及无参考图像质量评估。对应《能力索引》**能力编号 H3 人脸分析**。**选型要点**：人脸是**合规风险最高**的一类，宜单独隔离并做活体检测；图像质量评估用于人脸入库前的筛选，避免低质图拉低识别率。

### 1. face_recognition

- **仓库**：https://github.com/ageitgey/face_recognition ｜ **许可**：MIT ｜ **星标**：⭐ 56.9k（较 11-20 +21）
- **最近更新**：2026-06-25（177 天前）
- **状态**：活跃
- **能力点**：H3 ｜ **归属**：H · 视觉基础能力
- **项目详情**：The world's simplest facial recognition api for Python and the command line
- **核心能力特点**：能力拆解：H3 经典｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.8–3.10（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Windows、macOS、容器化、CUDA/ROCm（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`face_recognition_models`、`Click`、`dlib`、`numpy`、`Pillow`、`scipy`、`pip`、`bumpversion`、`wheel`、`watchdog`、`Click`、`dlib`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 face_recognition）；镜像含 CUDA 运行时；README 佐证：Python 3.3+ or Python 2.7 ｜ macOS or Linux (Windows not officially supported, but might work)；PyPI 官方包 face_recognition 1.3.0（pip/uv 安装）；README 佐证：Python 3.3+ or Python 2.7 ｜ macOS or Linux (Windows not officially supported, but might work)（✅README + ✅实测（Dockerfile） + ✅实测（PyPI） + ✅实测（仓库 compose 文件））

### 2. InsightFace

- **仓库**：https://github.com/deepinsight/insightface ｜ **许可**：未检出 ｜ **星标**：⭐ 30.3k
- **最近更新**：2026-10-19（61 天前）
- **状态**：活跃
- **能力点**：H3 ｜ **归属**：H · 视觉基础能力
- **项目详情**：State-of-the-art 2D and 3D Face Analysis Project
- **核心能力特点**：能力拆解：H3 2D/3D 人脸分析全家桶（检测/对齐/活体/识别/属性）｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.11（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：macOS、Linux、CUDA/ROCm（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`onnx`、CUDA/ROCm 加速环境（✅实测（PyPI requires_dist） + 📘文档）
- **运行环境 · 部署要求**：Docker Compose 编排（含 build-cross-aarch64、build-cross-android、build-cross-android-rk356x-rk3588、build-cross-armv7-armhf、build-cross-rk356x-rk3588-aarch64）；镜像含 CUDA 运行时；README 佐证：comparison, registration, and Person search. A single Linux x86_64 CPU or NVIDIA GPU ｜ accuracy-preserving INT8 embedding quantization and 50M+ image search on one RTX 5090 GPU.；PyPI 官方包 insightface 2.1（pip/uv 安装）；README 佐证：comparison, registration, and Person search. A single Linux x86_64 CPU or NVIDIA GPU ｜ accuracy-preserving INT8 embedding quantization and 50M+ image search on one RTX 5090 GPU.（✅README + ✅实测（Dockerfile） + ✅实测（PyPI） + ✅实测（仓库 compose 文件））

### 3. deepface

- **仓库**：https://github.com/serengil/deepface ｜ **许可**：MIT ｜ **星标**：⭐ 23.7k（较 11-20 +23）
- **最近更新**：2026-11-20（29 天前，活跃）
- **状态**：活跃
- **能力点**：H3 ｜ **归属**：H · 视觉基础能力
- **项目详情**：A Lightweight Face Recognition and Facial Attribute Analysis (Age, Gender, Emotion and Race) Library for Python
- **核心能力特点**：能力拆解：H3 人脸全家桶｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：>=3.8（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、跨平台（OS Independent）（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（仓库 pyproject.toml 平台分类器））
- **运行环境 · 依赖项**：`mediapipe`、`dlib`、`ultralytics`、`torch`、`tf-keras`、`typing-extensions`、`pydantic`、`grpcio`、`grpcio-tools`、`boto3`、`gdown`、`numpy`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 cassandra、cassandra_data、ftp、ftp_data、mysql）；README 佐证：$ pip install deepface ｜ $ pip install "deepface[tensorflow]"；PyPI 官方包 deepface 0.0.105（pip/uv 安装）；README 佐证：$ pip install deepface ｜ $ pip install "deepface[tensorflow]"（✅README + ✅实测（PyPI） + ✅实测（仓库 compose 文件））

### 4. openface

- **仓库**：https://github.com/cmusatyalab/openface ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 15.5k
- **最近更新**：2026-10-30（50 天前）
- **状态**：活跃
- **能力点**：H3 ｜ **归属**：H · 视觉基础能力
- **项目详情**：Face recognition with deep neural networks.
- **核心能力特点**：能力拆解：H3 人脸分析：早期开源人脸识别库（FaceNet 思路，Torch/Lua 实现）：批量生成人脸向量表示、训练分类器、LFW 评测与实时 Web 摄像头演示，Python 库封装，适合读源码了解人脸识别管线雏形｜吸收路径：🅳读源码
- **开发环境**：（仓库无语言元数据，以官方仓库声明为准） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux（✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：`mock`、`autobahn`、`imagehash`、`twisted`、`scipy`、`scikit-learn`、`protobuf`、`appdirs`、`pyOpenSSL`、`cryptography`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 nvidia/cuda:11.8.0-cudnn8-devel-ubuntu22.04）；镜像含 CUDA 运行时（✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 5. dlib

- **仓库**：https://github.com/davisking/dlib ｜ **许可**：BSL-1.0 ｜ **星标**：⭐ 14.5k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：H3 ｜ **归属**：H · 视觉基础能力
- **项目详情**：A toolkit for making real world machine learning and data analysis applications in C++
- **核心能力特点**：能力拆解：H3 人脸分析：C++ 机器学习工具库：以人脸检测、68 点关键点定位与 DNN 人脸识别著称，兼含图像处理、数值优化等通用算法，提供 Python API（pip 安装）与 CMake/vcpkg 集成，Boost 许可可闭源商用｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.8–3.13（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：macOS、Linux、Windows、CUDA/ROCm（✅实测（CI 工作流） + ✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：pip install dlib ｜ pip install .；README 佐证：pip install dlib ｜ It's possible to change build settings by passing parameters to setup.py or DLIB_* environment variables.（✅README）

### 6. facenet-pytorch

- **仓库**：https://github.com/timesler/facenet-pytorch ｜ **许可**：MIT ｜ **星标**：⭐ 5.2k
- **最近更新**：2025-09-16（459 天前，停更风险）
- **状态**：停更459天
- **能力点**：H3 ｜ **归属**：H · 视觉基础能力
- **项目详情**：Pretrained Pytorch face detection (MTCNN) and facial recognition (InceptionResnet) models
- **核心能力特点**：能力拆解：H3 人脸分析：人脸检测与识别模型：成对提供检测网与身份特征网，几行代码完成检测、对齐、特征提取与视频跟踪。（⚠️ 2025-09 后停更）｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.8–3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、容器化（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：CUDA/ROCm 加速环境（📘文档）
- **运行环境 · 部署要求**：README 佐证：Pytorch model weights were initialized using parameters ported from David Sandberg's tensorflow facenet repo（https://github.com/davidsandberg/facenet）. ｜ pip install facenet-pytorch；README 佐证：Pytorch model weights were initialized using parameters ported from David Sandberg's tensorflow facenet repo（https://github.com/davidsandberg/facenet）. ｜ pip install facenet-pytorch（✅README）

### 7. human

- **仓库**：https://github.com/vladmandic/human ｜ **许可**：MIT ｜ **星标**：⭐ 3.4k
- **最近更新**：2025-12-13（371 天前，停更风险）
- **状态**：停更371天
- **能力点**：H1 H3 ｜ **归属**：H · 视觉基础能力
- **项目详情**：Human: AI-powered 3D Face Detection & Rotation Tracking, Face Description & Recognition, Body Pose Tracking, 3D Hand & Finger Tracking, Iris Analysis, Age & Gender & Emotion Prediction, Gaze Tracking, Gesture Recognition
- **核心能力特点**：能力拆解：H3 人脸分析：浏览器与 Node 端的人体分析库：以统一 API 串联人脸检测识别、姿态与手势追踪、虹膜分析等模型，可按需开关模块并在 WebGL 或 WASM 后端运行。 / H1 目标检测 / 开放词汇检测（⚠️ 2025-12 后停更）｜吸收路径：🅰
- **开发环境**：浏览器 + 静态托管 ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 8. Open-Source-Face-Recognition-SDK

- **仓库**：https://github.com/Faceplugin-ltd/Open-Source-Face-Recognition-SDK ｜ **许可**：未检出 ｜ **星标**：⭐ 3.2k
- **最近更新**：2026-11-21（28 天前，活跃）
- **状态**：活跃
- **能力点**：H3 ｜ **归属**：H · 视觉基础能力
- **项目详情**：Open-source face recognition SDK with liveness detection & anti-spoofing. 1:1 face verification, 1:N face identification and face matching, plus face detection, landmarks, pose, expression and attribu
- **核心能力特点**：能力拆解：H3 人脸分析：开源人脸识别 SDK（含活体检测与防翻拍）｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python ≥3.9（参考下限）；依赖约束 python=3.9（✅README（依赖版本约束））
- **运行环境 · 系统平台**：可私有化、Windows、Linux、Android、iOS、容器化、纯 CPU 可跑（✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`numpy`、`opencv-python`、`pillow`、`torch`、`torchaudio`、`torchvision`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：The world's first completely free and open-source face recognition SDK for Windows and Linux from Faceplugin（https://faceplugin.com/）** ｜ 🌐 **Cross-Platform**: Compatible with Windows and Linux systems；README 佐证：The world's first completely free and open-source face recognition SDK for Windows and Linux from Faceplugin（https://faceplugin.com/）** ｜ 🌐 **Cross-Platform**: Compatible with Windows and Linux systems（✅README）

### 9. sphereface

- **仓库**：https://github.com/wy1iu/sphereface ｜ **许可**：MIT ｜ **星标**：⭐ 1.6k
- **最近更新**：2022-07-24（1609 天前，停更风险）
- **状态**：停更1609天
- **能力点**：H3 ｜ **归属**：H · 视觉基础能力
- **项目详情**：Implementation for <SphereFace: Deep Hypersphere Embedding for Face Recognition> in CVPR'17.
- **核心能力特点**：能力拆解：H3 人脸分析：SphereFace 人脸嵌入（角度 margin）｜吸收路径：🅳读源码
- **开发环境**：Jupyter / Python 内核 ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux（✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：`Cython`、`numpy`、`scipy`、`scikit-image`、`matplotlib`、`ipython`、`h5py`、`leveldb`、`networkx`、`nose`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 nvidia/cuda:8.0-cudnn6-devel-ubuntu16.04、ubuntu:16.04）；镜像含 CUDA 运行时（✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 10. Awesome-Image-Quality-Assessment

- **仓库**：https://github.com/chaofengc/Awesome-Image-Quality-Assessment ｜ **许可**：MIT ｜ **星标**：⭐ 1.6k
- **最近更新**：2026-11-04（45 天前）
- **状态**：活跃
- **能力点**：H3 ｜ **归属**：H · 视觉基础能力
- **项目详情**：A comprehensive collection of IQA papers
- **核心能力特点**：能力拆解：H3 人脸分析：无参考图像质量评估（IQA）论文与资源清单｜吸收路径：🅳读源码
- **开发环境**：（仓库无语言元数据，以官方仓库声明为准） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 11. FaceAISDK_Android

- **仓库**：https://github.com/FaceAISDK/FaceAISDK_Android ｜ **许可**：未检出 ｜ **星标**：⭐ 1.3k
- **最近更新**：2026-11-19（30 天前，活跃）
- **状态**：活跃
- **能力点**：H3 ｜ **归属**：H · 视觉基础能力
- **项目详情**：Android on_device Face Recognition 、 Liveness detection and 1:N & M:N Face Search SDK 端侧可离线人脸识别 活体检测 以及1:N M:N 人脸搜索SDK
- **核心能力特点**：能力拆解：H3 人脸分析：Android 端侧人脸识别 + 活体检测 + 1:1 比对｜吸收路径：🅱
- **开发环境**：Maven / Gradle（JDK） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：`androidx.appcompat:appcompat:1.6.0`、`androidx.constraintlayout:constraintlayout:2.1.4`、`io.github.faceaisdk:Android:2026.11.01`、`com.herohan:UVCAndroid:1.0.13`、`androidx.localbroadcastmanager:localbroadcastmanager:1.1.0`、`io.github.cymchad:BaseRecyclerViewAdapterHelper4:4.1.1`、`com.google.code.gson:gson:2.13.2`、`com.tencent:mmkv:1.3.14`、`pub.devrel:easypermissions:3.0.0`、`com.airbnb.android:lottie:6.5.2`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 12. Android-FaceRecognition

- **仓库**：https://github.com/MiniAiLive/Android-FaceRecognition ｜ **许可**：未检出 ｜ **星标**：⭐ 799
- **最近更新**：2026-09-10（100 天前）
- **状态**：活跃
- **能力点**：H3 ｜ **归属**：H · 视觉基础能力
- **项目详情**：Face Recognition App; Face Liveness Detection; Face Detection; Face Alignment; Face Identification && Face Verification && Face Compare; Face Matching; Face Tracking; Face Expression && Face Anti Spoo
- **核心能力特点**：能力拆解：H3 人脸分析：Android 端人脸识别 / 活体检测一体化应用｜吸收路径：🅱
- **开发环境**：Gradle（JDK） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Windows、Linux、Android（📘文档）
- **运行环境 · 依赖项**：`androidx.core:core-ktx:1.13.1`、`androidx.appcompat:appcompat:1.7.0`、`com.google.android.material:material:1.12.0`、`androidx.constraintlayout:constraintlayout:2.1.4`、`androidx.camera:camera-camera2:1.3.4`、`androidx.camera:camera-lifecycle:1.3.4`、`androidx.camera:camera-view:1.3.4`、`androidx.compose.ui:ui`、`androidx.compose.ui:ui-tooling-preview`、`androidx.compose.material3:material3`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：<h1>Face Recognition with Face Liveness Detection Android SDK</h1> ｜ Feel free to use our MiniAI Face Recognition Android SDK."；README 佐证：<h1>Face Recognition with Face Liveness Detection Android SDK</h1> ｜ Feel free to use our MiniAI Face Recognition Android SDK."（✅README）

### 13. ComfyUI_FaceAnalysis

- **仓库**：https://github.com/cubiq/ComfyUI_FaceAnalysis ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 562
- **最近更新**：2025-05-20（578 天前，停更风险）
- **状态**：停更578天
- **能力点**：H3 ｜ **归属**：H · 视觉基础能力
- **项目详情**：Extension for ComfyUI to evaluate the similarity between two faces
- **核心能力特点**：能力拆解：H3 人脸分析：ComfyUI 人脸相似度分析扩展｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux、Windows（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`dlib`、`onnxruntime`、`insightface`、`color_matcher`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：Precompiled Dlib for Windows can be found here（https://github.com/z-mahmud22/Dlib_Windows_Python3.x）.；README 佐证：Precompiled Dlib for Windows can be found here（https://github.com/z-mahmud22/Dlib_Windows_Python3.x）.（✅README）

### 14. Linux-FaceRecognition-FaceLivenessDetection

- **仓库**：https://github.com/recognito-vision/Linux-FaceRecognition-FaceLivenessDetection ｜ **许可**：未检出 ｜ **星标**：⭐ 372
- **最近更新**：2026-11-14（35 天前）
- **状态**：活跃
- **能力点**：H3 ｜ **归属**：H · 视觉基础能力
- **项目详情**：NIST_FRVT Top 1🏆 Face Recognition, Liveness Detection(Face Anti-Spoof), Face Attribute Analysis Linux Server SDK Demo ☑️ Face Recognition ☑️ Face Matching ☑️ Face Liveness Detection ☑️ Face Identifica
- **核心能力特点**：能力拆解：H3 人脸分析：NIST FRVT 评测上榜的 Linux 人脸识别与活体检测｜吸收路径：🅱
- **开发环境**：Make / CMake + C 编译器 ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Linux、服务端（✅实测（Docker 基础镜像） + ✅实测（GitHub topics））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 ubuntu:20.04）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）（✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 15. Probabilistic-Face-Embeddings

- **仓库**：https://github.com/seasonSH/Probabilistic-Face-Embeddings ｜ **许可**：MIT ｜ **星标**：⭐ 353
- **最近更新**：2019-08-08（2690 天前，停更风险）
- **状态**：停更2690天
- **能力点**：H3 ｜ **归属**：H · 视觉基础能力
- **项目详情**：(ICCV 2019) Uncertainty-aware Face Representation and Recognition
- **核心能力特点**：能力拆解：H3 人脸分析：不确定性感知的人脸表征（拒识/质量判断）｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 16. facenet_pytorch

- **仓库**：https://github.com/liorshk/facenet_pytorch ｜ **许可**：MIT ｜ **星标**：⭐ 327
- **最近更新**：2017-08-07（3421 天前，停更风险）
- **状态**：停更3421天
- **能力点**：H3 ｜ **归属**：H · 视觉基础能力
- **项目详情**：PyTorch implementation of the paper "FaceNet: A Unified Embedding for Face Recognition and Clustering"
- **核心能力特点**：能力拆解：H3 人脸分析：FaceNet 的 PyTorch 实现｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（PyPI 包 `facenet_pytorch`） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：`Pillow`、`numpy`、`requests`、`torch`、`torchvision`、`tqdm`（✅实测（PyPI requires_dist））
- **运行环境 · 部署要求**：PyPI 官方包 facenet_pytorch 2.6.0（pip/uv 安装）（✅实测（PyPI））

### 17. Face-Recognition-SDK-Android

- **仓库**：https://github.com/FaceOnLive/Face-Recognition-SDK-Android ｜ **许可**：未检出 ｜ **星标**：⭐ 241
- **最近更新**：2026-07-02（170 天前）
- **状态**：活跃
- **能力点**：H3 ｜ **归属**：H · 视觉基础能力
- **项目详情**：Fast, Accurate, Mask-Aware Face Recognition SDK with Liveness Detection
- **核心能力特点**：能力拆解：H3 人脸分析：Android 人脸识别 SDK（带口罩适配）｜吸收路径：🅱
- **开发环境**：Maven / Gradle（JDK） ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Android、可私有化（✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`androidx.core:core-ktx:1.7.0`、`androidx.appcompat:appcompat:1.6.1`、`com.google.android.material:material:1.8.0`、`androidx.constraintlayout:constraintlayout:2.1.4`、`androidx.preference:preference:1.2.0`、`androidx.preference:preference-ktx:1.2.0`、`androidx.camera:camera-core:1.0.0-beta12`、`androidx.camera:camera-camera2:1.0.0-beta12`、`androidx.camera:camera-lifecycle:1.0.0-beta12`、`androidx.camera:camera-view:1.0.0-alpha19`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：FaceOnLive — Face Recognition & Liveness SDK for Android ｜ On-device face detection, **face liveness (anti-spoofing)**, and 1:1 / 1:N face matching for Android. All processing runs locally — no image ever leaves the device.；README 佐证：FaceOnLive — Face Recognition & Liveness SDK for Android ｜ On-device face detection, **face liveness (anti-spoofing)**, and 1:1 / 1:N face matching for Android. All processing runs locally — no image ever leaves the device.（✅README）
