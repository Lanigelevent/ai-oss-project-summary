# 历史体检结论留存（2026-11-20 三份体检材料合并）

> ⚠️ **本文已按当前分组口径重归**：请优先看同目录的
> **`_历史体检结论_按当前分组口径重归_2026-11-27.md`**（逐条映射到当前的方向 / 二级分组，并标注吸收状态）。
> 本文中的「方向数 29」等表述为 11-20 当时的旧口径，现行结构为 **12 个方向（A–M）+ D/C/G/K 四个方向的内部再分组**；
> 本文保留原文，仅作历史留存与判读方法溯源。

> 本文档是 2026-11-20 三份过程材料的**结论留存版**：
> `AI开源项目索引_健康检查报告_v5.md`、`AI开源项目索引_第四轮增补_2026-11-20.md`、`审查与优化报告_2026-11-20.md`。
> 三份原件的过程性内容已被现行文档与数据取代（原件删除，理由见文末），**只保留仍有复用价值的结论**。
> 数据现状以 2026-11-26 实测为准 → 见主文档《AI开源项目功能方向总重构_2026-11-26.md》「时效核验结论」。

## 一、最有复用价值的一条：STALE ≠ 退场（判读方法）

体检脚本按「距上次 push 天数」只能判出**停更**，判不出**退场**。11-20 归纳的三分类判读法仍然有效：

### 第一类 · 研究档案型 STALE（**不是退场，勿降级**）
权重在 HuggingFace / 官方 API 持续迭代，GitHub 仓库只是技术报告载体：
DeepSeek-V3/R1/OCR/Prover、Qwen3/3.5-Coder/VL/Qwen-Image、GLM-4.5、Kimi-K2、llama-models、Janus、Molmo、OLMo、starcoder、ESM、Pangu-Weather、GOT-OCR2.0、GroundingDINO、SAM、audiocraft、Generative Agents、Mobile-ALOHA、OpenVLA、FlashAttention 系。

### 第二类 · 真实放缓 / 退场（建议降级标注 ⚠️ 或 ❌）
| 项目 | 11-20 闲置天数 | 11-20 处置判断 |
|---|---|---|
| MetaGPT | 302 | 降级 ⚠️（多代理教学仍可用） |
| Qwen-Agent | 260 | 降级 ⚠️（Qwen 生态仍推荐） |
| storm | 415 | 降级 ⚠️，**深度研究改用 deer-flow / gpt-researcher** |
| gpt_academic | 298 | 降级 ⚠️（科研场景仍无替代） |
| Kokoro | 470 | 降级 ⚠️（端侧 TTS 仍可用，无活跃迭代） |
| ChatTTS | 223 | 降级 ⚠️ |
| Aider / gptscript | 181 | 维持 ⚠️ |
| FastChat | 203 | 维持 ⚠️（Arena 平台引擎地位已被接管） |
| Vanna / pandas-ai | 290 / 387 | 维持 ⚠️ |
| GPT4All、chatbot-ui、reor、open-resume | 541–839 | ❌ 维持 |
| coqui-TTS、OpenVoice、so-vits-svc | 825–1104 | ❌ 维持 |
| Fooocus、A1111、IOPaint | 262–570 | ❌/⚠️ 维持 |
| GFPGAN、Real-ESRGAN、CodeFormer、InstantID、PhotoMaker、IC-Light | 366–855 | ⚠️ 权重可用、停止迭代 |
| FramePack、Hunyuan3D-2、SkyReels-V2、ACE-Step | 278–400 | ⚠️ 权重可用 |
| LeanDojo、DeepSeek-Prover-V2 | 305–489 | ⚠️ 研究完成 |
| one-api、PaddleNLP、jieba | 181–820 | jieba = 事实标准停更；其余维持 |

> **现状对照**：11-26 全量实测已给出更准的「停更 N 天」（139 项）/「已归档」（20 项）/「已退场」（2 项）标记，上表的"闲置天数"以当日为准、已被 11-26 数据取代；**但"第一类不是退场"的判断与"第二类替代建议"仍然成立**。

### 第三类 · WATCH 观察名单（90–180 天）
11-20 列了 25 项（Tabby/Void/khoj/daytona/llm-guard/AgentOps/terminal-bench/Qwen3.5/Kimi-K3/ERNIE/gpt-pilot/PentestGPT/Flowise/coze-studio/TripoSR/CosyVoice/RVC/LivePortrait/duix.ai/pot-desktop/SAM2/face_recognition/evo2/pycorrector 等）——**已过期**：11-26 实测后其中多数已跨过 180 天进入「停更」，见主文档 ④。

## 二、11-20 审查发现并已全部修正的口径问题（结论留存）

| 文档 | 原声称 | 实测 | 处理 |
|---|---|---|---|
| 能力卡片集 | 355 张卡片 | **374 张** | 标题/头注/文件名同步改 374 |
| Harness 全集 | 122 篇 | **119 条目** | 改名 `_119项目_` |
| 深度解读补全篇 | 230+ 项目 | **270 个独立项目** | 改名 `_270项目_`，重新编号 1–270 |
| 能力索引映射总表 | "330+ 项目" | **450 个条目** | 标题改 450 |
| 方向数 | README「28」/ 能力索引「29」/ 全景「24」 | **29 个** | 三处统一 |

**已修复的内容硬伤**（现文档中已不复存在，仅记录）：
核心42「# 四」草稿残留整块删除；补全篇两处错位拼接标题还原为规范章节；Harness #105 AG-UI 与 #41 重复收录已删；Harness 文末补「交集索引」表（22 项目 ↔ 核心42 #1–22）；补全篇 7 组重复收录（DeepSeek-OCR/Aurora/Kimi-Audio/FLUX/coremltools/PDFMathTranslate/KlicStudio）各留一处。

**数据一致性修正**（15 处近似星数经实测补齐，如 PyTorch 105,690、GPTQModel 1,289、1Panel 37,469、Evo 2 4,332）；Flowise 口径统一为「⚠️ 2026-08 后停更」；FLUX 双条目星数冲突保留 26,073 单条；Kimi K3 9,102。

**已知未处理项**（11-20 挂账）→ **11-26 全部结清**：
- `ONNX Runtime ~16k(待确认)` → 11-26 经 core API 两次 404 确认**已退场**
- `flutter_gemma ~1k` → 11-26 确认为 **pub.dev 包**（非 GitHub 仓库），主表标「非 GitHub 仓库（以官方页为准）」
- `onnxruntime-genai` → 11-26 未收录（无独立仓库行）
- 「归档文件夹内过程文档未清理」→ **11-26 已清理**（见 `归档/_归档说明.md`）

## 三、第四轮增补（v4）的方向性结论（卡片本身已全部并入主表）

30 个增补项目（OpenManus、OWL、AutoGPT、Verba、MemOS、cognee、HippoRAG、deer-flow、Tongyi DeepResearch、Bifrost、OpenLLMetry、Helicone、GPUStack、llmware、awesome-llm-apps、awesome-mcp-servers、claude-code-templates、OLMo 2、Janus、Molmo、Kolors、Kimi-Audio、MediaCrawler、Folo、podcastfy、auto-editor、Sim、Agent-S、mcp-scan、Skyvern）**已全部收录进《功能方向总重构》主表**（11-26 实测星标与改名后链接）。

保留其**方向性结论**：

- **记忆操作系统**（MemOS：L1-L3 分层记忆/自进化/多模态；cognee：ECL 管线 Extract-Cognify-Load 图谱记忆；HippoRAG：海马体索引 + PPR 多跳）
- **SuperAgent harness**（deer-flow：编排子代理 + 记忆 + 沙箱的长程框架；Tongyi DeepResearch：30B 级 Agentic 研究模型）
- **观测网关纵深**（Bifrost：Go 高性能 LLM 网关；OpenLLMetry：OpenTelemetry GenAI 插桩；Helicone：代理式观测网关；GPUStack：GPU 集群模型服务编排）
- **中文信息采集**（MediaCrawler：中文社媒采集，**仅供学习，注意平台合规**；Folo：RSS + AI 聚合）
- **端侧/工具补档**（Sim、Agent-S、mcp-scan：**接 MCP 前必扫**，见 I2 能力点）

> 注意：这些项目**未**进入《能力卡片集》（374 张，早于第四轮定稿），只在主表内 —— 查卡片集时不要按"缺了"判断。

## 四、勘误与已解决项

- **Evo 2 已定位** `ArcInstitute/evo2`（11-20 标注作废）
- **Skyvern 仓库迁移** `SkyvernAI/skyvern` → **`Skyvern-AI/skyvern`**（11-26 实测 23.6k 确认，已是活仓）
- **mcp-scan 迁移** `invariantlabs-ai/mcp-scan` → **`snyk/agent-scan`**（11-26 发现）
- **Perplexica → Vane**、**Suna → CompanyOS**、**ComfyUI → Comfy-Org** 等 64 项改名详见主表 ①

## 五、三份原件的处置理由

| 原件 | 处置 | 理由 |
|---|---|---|
| `AI开源项目索引_健康检查报告_v5.md` | 删除，结论并入本文 §一 | 明细（405 仓库逐条明细）已被 `_stars_fresh.json` + 主表 ①②③④ 取代；判读方法与处置建议已留存 |
| `AI开源项目索引_第四轮增补_2026-11-20.md` | 删除，结论并入本文 §三 | 30 个项目全部已进主表（11-26 实测星标、改名后链接）；方向性结论已留存 |
| `审查与优化报告_2026-11-20.md` | 删除，结论并入本文 §二 | 所列 60 处修改**全部已应用并复核**（文件名与计数均可在本项目内验证）；仅结论留存 |
| `retirement_report.txt` | 删除 | 405 行 11-20 原始明细，被 `_stars_fresh.json`（11-26 结构化数据，含 pushed_at/archived/改名）取代 |
| `_verify.log` | 删除 | 46KB 原始日志（含大量 403/404 限流噪声），结论已落在主表 ①–⑤ 与 `_stars_fresh.json` |
| `_need_core.txt` | 删除 | 核验补跑队列，11-26 核验已完成（未刷新 = 0），队列作废 |

> 全部删除走系统回收站，可恢复。结构与工具清单见 `归档/_归档说明.md`。
