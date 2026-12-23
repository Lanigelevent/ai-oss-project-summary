# 按约束索引 · 全库选型速查

> 这个索引把全库 **2079 个条目**按三个硬约束重排：**能不能商用（许可）× 要不要卡（算力）× 还维护吗（活跃度）**。分组、条目、状态、许可、星标全部来自 GitHub API 实测值，**本文件由脚本生成，勿手改**。

> 用法：先在下表选定你的约束档位 → 再按方向跳进对应方向文档的「⚖ 选型与落地风险」章看分组与逐项明细。

## 📑 目录

- [一、三档约束总览](#sec-1)
- [二、按方向看三档命中](#sec-2)
- [三、省心档（宽松许可 · 近半年活跃 · 免加速卡）](#sec-3)
- [四、有算力档（宽松许可但需要 GPU / 加速卡）](#sec-4)
- [五、需确认档（许可未声明 / 附条件 / GPL / AGPL 等）](#sec-5)
- [六、仅作参考（已归档 / 停更超半年 / 活跃度未实测）](#sec-6)
- [七、按能力码看约束友好度](#sec-7)

<a id="sec-1"></a>
## 一、三档约束总览

| 档 | 约束 | 命中 | 含义 |
|---|---|---|---|
| **省心档** | 宽松许可 · 近半年有提交 · **免加速卡** | 927 | 装上就能用，无许可与算力负担 |
| **有算力档** | 宽松许可 · **需要 GPU / 加速卡** | 252 | 许可无忧，但要备卡 |
| **需确认档** | 许可未声明 / 附条件 / GPL / AGPL 等 | 435 | 商用前必须读 LICENSE（AGPL 联网服务需开源） |

> 另有 **24 条已归档**、**435 条停更超半年**、**4 条活跃度未实测**、**2 条非 GitHub 收录**的条目，只作参考、不建议做新选型（清单见第六节）。三档合计 **1614 条**，与参考区 **465 条**相加等于全库 2079 条。

<a id="sec-2"></a>
## 二、按方向看三档命中

| 方向 | 条目 | 省心档 | 有算力档 | 需确认档 | 去该方向 |
|---|---|---|---|---|---|
| **A** Agent 执行循环与工程能 | 280 | 179 | 20 | 33 | [→](能力方向_A_Agent执行循环与工程能力.md) |
| **B** 工具接入能力 | 232 | 153 | 8 | 47 | [→](能力方向_B_工具接入能力.md) |
| **C** 模型服务能力 | 153 | 51 | 39 | 20 | [→](能力方向_C_模型服务能力.md) |
| **D** RAG 与知识能力 | 287 | 111 | 36 | 66 | [→](能力方向_D_RAG与知识能力.md) |
| **E** 内容生成能力 | 212 | 42 | 40 | 54 | [→](能力方向_E_内容生成能力.md) |
| **F** 应用形态能力 | 392 | 200 | 23 | 109 | [→](能力方向_F_应用形态能力.md) |
| **G** 具身智能与科学计算 | 122 | 36 | 20 | 28 | [→](能力方向_G_具身智能与科学计算.md) |
| **H** 视觉基础能力 | 55 | 6 | 9 | 13 | [→](能力方向_H_视觉基础能力.md) |
| **I** 安全与合规能力 | 56 | 32 | 9 | 8 | [→](能力方向_I_安全与合规能力.md) |
| **J** 数据与训练基建 | 96 | 36 | 25 | 13 | [→](能力方向_J_数据与训练基建.md) |
| **K** 学习与参考资源 | 100 | 43 | 7 | 24 | [→](能力方向_K_学习与参考资源.md) |
| **M** 移动端能力（M1-M9） | 94 | 38 | 16 | 20 | [→](能力方向_M_移动端能力.md) |

<a id="sec-3"></a>
## 三、省心档（宽松许可 · 近半年活跃 · 免加速卡）

> **最省心的一批**：许可宽松、半年内有提交、不吃 GPU。跨方向按星标降序。

| 项目 | 方向 · 分组 | 星标 | 许可 |
|---|---|---|---|
| [rea](https://github.com/morluto/rea) | F · [技能包与客户端扩展](能力方向_F_应用形态能力.md#grp-skill) | 497.6k | MIT |
| [skills](https://github.com/mattpocock/skills) | F · [插件市场与技能注册表](能力方向_F_应用形态能力.md#grp-market) | 345.7k | MIT |
| [superpowers](https://github.com/obra/superpowers) | F · [技能包与客户端扩展](能力方向_F_应用形态能力.md#grp-skill) | 326.4k | MIT |
| [ECC](https://github.com/affaan-m/ECC) | F · [技能包与客户端扩展](能力方向_F_应用形态能力.md#grp-skill) | 312.6k | MIT |
| [deepseek-harness](https://github.com/deepseek-ai/deepseek-harness) | A · [执行内核：工具循环与计划执行](能力方向_A_Agent执行循环与工程能力.md#grp-kernel) | 287.7k | MIT |
| [opencode](https://github.com/anomalyco/opencode) | A · [执行内核：工具循环与计划执行](能力方向_A_Agent执行循环与工程能力.md#grp-kernel) | 229.1k | MIT |
| [ponytail](https://github.com/DietrichGebert/ponytail) | F · [技能包与客户端扩展](能力方向_F_应用形态能力.md#grp-skill) | 210.8k | MIT |
| [markitdown](https://github.com/microsoft/markitdown) | B · [文档转换、代码语义与终端工具](能力方向_B_工具接入能力.md#grp-doc) | 198.4k | MIT |
| [Claw Code](https://github.com/ultraworkers/claw-code) | A · [执行内核：工具循环与计划执行](能力方向_A_Agent执行循环与工程能力.md#grp-kernel) | 194.6k | MIT |
| [Orca](https://github.com/stablyai/orca) | A · [执行内核：工具循环与计划执行](能力方向_A_Agent执行循环与工程能力.md#grp-kernel) | 178.0k | MIT |
| [agency-agents](https://github.com/msitarzewski/agency-agents) | F · [技能包与客户端扩展](能力方向_F_应用形态能力.md#grp-skill) | 174.4k | MIT |
| [ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | F · [技能包与客户端扩展](能力方向_F_应用形态能力.md#grp-skill) | 163.0k | MIT |
| [CC Switch](https://github.com/farion1231/cc-switch) | C · [量化、端侧推理与多供应商路由](能力方向_C_模型服务能力.md#grp-quant) | 160.8k | MIT |
| [graphify](https://github.com/Graphify-Labs/graphify) | D · [RAG 框架、编排与文档解析 › RAG 开发框架与编排](能力方向_D_RAG与知识能力.md#grp-k2a) | 160.3k | Apache-2.0 |
| [langflow](https://github.com/langflow-ai/langflow) | F · [工作流、低代码与自托管平台](能力方向_F_应用形态能力.md#grp-flow) | 156.9k | MIT |
| [awesome-llm-apps](https://github.com/Shubhamsaboo/awesome-llm-apps) | K · [生态导航与资源清单](能力方向_K_学习与参考资源.md#grp-nav) | 145.7k | Apache-2.0 |
| [MoneyPrinterTurbo](https://github.com/harry0703/MoneyPrinterTurbo) | E · [视频生成与自动成片](能力方向_E_内容生成能力.md#grp-video) | 145.7k | MIT |
| [Caveman](https://github.com/JuliusBrussee/caveman) | A · [上下文、记忆与结构化输出](能力方向_A_Agent执行循环与工程能力.md#grp-ctx) | 126.4k | Apache-2.0 |
| [generative-ai-for-beginners](https://github.com/microsoft/generative-ai-for-beginners) | K · [系统化课程与教程](能力方向_K_学习与参考资源.md#grp-course) | 124.2k | MIT |
| [pi-mono](https://github.com/earendil-works/pi) | A · [执行内核：工具循环与计划执行](能力方向_A_Agent执行循环与工程能力.md#grp-kernel) | 123.9k | MIT |
| [TradingAgents](https://github.com/TauricResearch/TradingAgents) | A · [多代理与子代理编排](能力方向_A_Agent执行循环与工程能力.md#grp-multi) | 123.8k | Apache-2.0 |
| [taste-skill](https://github.com/Leonxlnx/taste-skill) | F · [技能包与客户端扩展](能力方向_F_应用形态能力.md#grp-skill) | 122.7k | MIT |
| [browser-use](https://github.com/browser-use/browser-use) | B · [浏览器与桌面操作](能力方向_B_工具接入能力.md#grp-ui) | 122.0k | MIT |
| [Paperclip](https://github.com/paperclipai/paperclip) | A · [多代理与子代理编排](能力方向_A_Agent执行循环与工程能力.md#grp-multi) | 121.4k | MIT |
| [agent-skills (addyosmani)](https://github.com/addyosmani/agent-skills) | F · [技能包与客户端扩展](能力方向_F_应用形态能力.md#grp-skill) | 121.0k | MIT |
| [Agent Reach](https://github.com/Panniantong/Agent-Reach) | B · [沙箱执行与网页数据获取](能力方向_B_工具接入能力.md#grp-sandbox) | 119.9k | MIT |
| [supabase](https://github.com/supabase/supabase) | D · [向量库、混合检索与嵌入 › 向量数据库](能力方向_D_RAG与知识能力.md#grp-k5a) | 115.9k | Apache-2.0 |
| [Scrapling](https://github.com/D4Vinci/Scrapling) | B · [沙箱执行与网页数据获取](能力方向_B_工具接入能力.md#grp-sandbox) | 109.2k | BSD-3-Clause |
| [gemini-cli](https://github.com/google-gemini/gemini-cli) | A · [执行内核：工具循环与计划执行](能力方向_A_Agent执行循环与工程能力.md#grp-kernel) | 109.1k | Apache-2.0 |
| [HyperFrames](https://github.com/heygen-com/hyperframes) | E · [视频生成与自动成片](能力方向_E_内容生成能力.md#grp-video) | 99.9k | Apache-2.0 |
| [awesome-mcp-servers](https://github.com/punkpeye/awesome-mcp-servers) | B · [MCP 服务端开发与框架](能力方向_B_工具接入能力.md#grp-mcpserver) | 98.5k | MIT |
| [T3 Code](https://github.com/pingdotgg/t3code) | A · [执行内核：工具循环与计划执行](能力方向_A_Agent执行循环与工程能力.md#grp-kernel) | 98.3k | MIT |
| [RAGFlow](https://github.com/infiniflow/ragflow) | D · [知识库产品 › 知识库产品与企业级平台](能力方向_D_RAG与知识能力.md#grp-k1b) | 94.7k | Apache-2.0 |
| [OpenHands](https://github.com/OpenHands/OpenHands) | A · [执行内核：工具循环与计划执行](能力方向_A_Agent执行循环与工程能力.md#grp-kernel) | 94.4k | MIT |
| [ML-For-Beginners](https://github.com/microsoft/ML-For-Beginners) | K · [系统化课程与教程](能力方向_K_学习与参考资源.md#grp-course) | 92.8k | MIT |
| [Home Assistant](https://github.com/home-assistant/core) | M · [端侧语音与隐私生态](能力方向_M_移动端能力.md#grp-voice) | 92.6k | Apache-2.0 |
| [opencv](https://github.com/opencv/opencv) | H · [目标检测与开放词汇定位](能力方向_H_视觉基础能力.md#grp-detect) | 92.0k | Apache-2.0 |
| [RTK](https://github.com/rtk-ai/rtk) | A · [上下文、记忆与结构化输出](能力方向_A_Agent执行循环与工程能力.md#grp-ctx) | 89.7k | Apache-2.0 |
| [NextChat](https://github.com/ChatGPTNextWeb/NextChat) | F · [多模型门户与个人助理](能力方向_F_应用形态能力.md#grp-portal) | 89.0k | MIT |
| [crawl4ai](https://github.com/unclecode/crawl4ai) | B · [沙箱执行与网页数据获取](能力方向_B_工具接入能力.md#grp-sandbox) | 87.9k | Apache-2.0 |
| [deer-flow](https://github.com/bytedance/deer-flow) | F · [多模型门户与个人助理](能力方向_F_应用形态能力.md#grp-portal) | 85.8k | MIT |
| [ai-agents-for-beginners](https://github.com/microsoft/ai-agents-for-beginners) | K · [系统化课程与教程](能力方向_K_学习与参考资源.md#grp-course) | 83.0k | MIT |
| [learn-claude-code](https://github.com/shareAI-lab/learn-claude-code) | K · [系统化课程与教程](能力方向_K_学习与参考资源.md#grp-course) | 81.6k | MIT |
| [screenshot-to-code](https://github.com/abi/screenshot-to-code) | C · [Embedding/Rerank 与视觉理解模型](能力方向_C_模型服务能力.md#grp-embed) | 81.4k | MIT |
| [strix](https://github.com/usestrix/strix) | I · [AI 治理、合规与许可审计](能力方向_I_安全与合规能力.md#grp-govern) | 80.2k | Apache-2.0 |
| [CodeGraph](https://github.com/colbymchenry/codegraph) | B · [文档转换、代码语义与终端工具](能力方向_B_工具接入能力.md#grp-doc) | 80.1k | MIT |
| [tesseract-ocr/tesseract](https://github.com/tesseract-ocr/tesseract) | D · [RAG 框架、编排与文档解析 › OCR 引擎与识别模型](能力方向_D_RAG与知识能力.md#grp-k2c) | 77.7k | Apache-2.0 |
| [openai-cookbook](https://github.com/openai/openai-cookbook) | K · [官方 Cookbook 与教材级配方](能力方向_K_学习与参考资源.md#grp-cookbook) | 77.5k | MIT |
| [daily_stock_analysis](https://github.com/ZhuLinsen/daily_stock_analysis) | F · [数据探索、科研与实时语音交互](能力方向_F_应用形态能力.md#grp-data) | 77.2k | MIT |
| [superset](https://github.com/apache/superset) | D · [知识库产品 › 语义层与 Text-to-SQL 数据知识库](能力方向_D_RAG与知识能力.md#grp-k1a) | 75.7k | Apache-2.0 |
| [system_prompts_leaks](https://github.com/asgeirtj/system_prompts_leaks) | K · [提示词与系统提示词库](能力方向_K_学习与参考资源.md#grp-prompt) | 74.6k | CC0-1.0 |
| [CLI-Anything](https://github.com/HKUDS/CLI-Anything) | B · [文档转换、代码语义与终端工具](能力方向_B_工具接入能力.md#grp-doc) | 73.0k | Apache-2.0 |
| [hindsight](https://github.com/hindsightai/hindsight) | A · [上下文、记忆与结构化输出](能力方向_A_Agent执行循环与工程能力.md#grp-ctx) | 72.0k | MIT |
| [cline](https://github.com/cline/cline) | A · [执行内核：工具循环与计划执行](能力方向_A_Agent执行循环与工程能力.md#grp-kernel) | 71.9k | Apache-2.0 |
| [AI-For-Beginners](https://github.com/microsoft/AI-For-Beginners) | K · [系统化课程与教程](能力方向_K_学习与参考资源.md#grp-course) | 71.8k | MIT |
| [claude-code-best-practice](https://github.com/shanraisshan/claude-code-best-practice) | K · [官方 Cookbook 与教材级配方](能力方向_K_学习与参考资源.md#grp-cookbook) | 69.8k | MIT |
| [mem0](https://github.com/mem0ai/mem0) | D · [记忆层（Agent Memory） › Agent 记忆基础设施](能力方向_D_RAG与知识能力.md#grp-k4a) | 69.5k | Apache-2.0 |
| [OpenInterpreter](https://github.com/openinterpreter/openinterpreter) | B · [沙箱执行与网页数据获取](能力方向_B_工具接入能力.md#grp-sandbox) | 69.0k | Apache-2.0 |
| [AnythingLLM](https://github.com/Mintplex-Labs/anything-llm) | D · [知识库产品 › 知识库产品与企业级平台](能力方向_D_RAG与知识能力.md#grp-k1b) | 68.6k | MIT |
| [scikit-learn](https://github.com/scikit-learn/scikit-learn) | J · [训练框架与微调工具链](能力方向_J_数据与训练基建.md#grp-train) | 68.5k | BSD-3-Clause |
| [labml.ai Deep Learning Paper Implementations](https://github.com/labmlai/annotated_deep_learning_paper_implementations) | K · [系统化课程与教程](能力方向_K_学习与参考资源.md#grp-course) | 67.9k | MIT |
| [DeepTutor](https://github.com/HKUDS/DeepTutor) | F · [数据探索、科研与实时语音交互](能力方向_F_应用形态能力.md#grp-data) | 67.1k | Apache-2.0 |
| [Coolify](https://github.com/coollabsio/coolify) | F · [工作流、低代码与自托管平台](能力方向_F_应用形态能力.md#grp-flow) | 66.5k | Apache-2.0 |
| [context7](https://github.com/upstash/context7) | B · [MCP 服务端开发与框架](能力方向_B_工具接入能力.md#grp-mcpserver) | 66.3k | MIT |
| [Scrapy](https://github.com/scrapy/scrapy) | B · [沙箱执行与网页数据获取](能力方向_B_工具接入能力.md#grp-sandbox) | 65.7k | BSD-3-Clause |
| [openpilot](https://github.com/commaai/openpilot) | M · [移动 SDK、车载与 TinyML](能力方向_M_移动端能力.md#grp-sdk) | 64.2k | MIT |
| [crewAI](https://github.com/crewAIInc/crewAI) | A · [多代理与子代理编排](能力方向_A_Agent执行循环与工程能力.md#grp-multi) | 61.3k | MIT |
| [CLIProxyAPI](https://github.com/router-for-me/CLIProxyAPI) | C · [量化、端侧推理与多供应商路由](能力方向_C_模型服务能力.md#grp-quant) | 60.9k | MIT |
| [chrome-devtools-mcp](https://github.com/ChromeDevTools/chrome-devtools-mcp) | B · [浏览器与桌面操作](能力方向_B_工具接入能力.md#grp-ui) | 59.3k | Apache-2.0 |
| [open-code-review](https://github.com/alibaba/open-code-review) | F · [协作接入：IM 与 PR 评审](能力方向_F_应用形态能力.md#grp-collab) | 59.3k | Apache-2.0 |
| [OpenManus](https://github.com/FoundationAgents/OpenManus) | F · [多模型门户与个人助理](能力方向_F_应用形态能力.md#grp-portal) | 59.0k | MIT |
| [zylon-ai/private-gpt](https://github.com/zylon-ai/private-gpt) | D · [知识库产品 › 知识库产品与企业级平台](能力方向_D_RAG与知识能力.md#grp-k1b) | 57.7k | Apache-2.0 |
| [VibeVoice](https://github.com/microsoft/VibeVoice) | E · [语音生成、克隆与歌声转换](能力方向_E_内容生成能力.md#grp-voice) | 57.5k | MIT |
| [agent-browser](https://github.com/vercel-labs/agent-browser) | B · [浏览器与桌面操作](能力方向_B_工具接入能力.md#grp-ui) | 56.2k | Apache-2.0 |
| [herdr](https://github.com/herdrdev/herdr) | A · [会话持久化与客户端外壳](能力方向_A_Agent执行循环与工程能力.md#grp-session) | 55.3k | Apache-2.0 |
| [anthropic-cookbook](https://github.com/anthropics/claude-cookbooks) | K · [官方 Cookbook 与教材级配方](能力方向_K_学习与参考资源.md#grp-cookbook) | 55.3k | MIT |
| [awesome-openclaw-skills](https://github.com/VoltAgent/awesome-openclaw-skills) | K · [生态导航与资源清单](能力方向_K_学习与参考资源.md#grp-nav) | 54.2k | MIT |
| [llama_index](https://github.com/run-llama/llama_index) | D · [RAG 框架、编排与文档解析 › RAG 开发框架与编排](能力方向_D_RAG与知识能力.md#grp-k2a) | 53.0k | MIT |
| [qlib](https://github.com/microsoft/qlib) | F · [数据探索、科研与实时语音交互](能力方向_F_应用形态能力.md#grp-data) | 51.0k | MIT |
| [cal.diy](https://github.com/calcom/cal.diy) | F · [工作流、低代码与自托管平台](能力方向_F_应用形态能力.md#grp-flow) | 50.9k | MIT |
| … | 其余 847 条见各方向文档 | | |

<a id="sec-4"></a>
## 四、有算力档（宽松许可但需要 GPU / 加速卡）

> 许可没问题，但推理/训练要备卡。**注意区分「模型本体要卡」与「仅部署说明里提到 CUDA」**。

| 项目 | 方向 · 分组 | 星标 | 许可 |
|---|---|---|---|
| [OpenClaw](https://github.com/openclaw/openclaw) | F · [多模型门户与个人助理](能力方向_F_应用形态能力.md#grp-portal) | 395.2k | MIT |
| [tensorflow](https://github.com/tensorflow/tensorflow) | J · [训练框架与微调工具链](能力方向_J_数据与训练基建.md#grp-train) | 201.3k | Apache-2.0 |
| [ollama](https://github.com/ollama/ollama) | C · [量化、端侧推理与多供应商路由](能力方向_C_模型服务能力.md#grp-quant) | 188.1k | MIT |
| [transformers](https://github.com/huggingface/transformers) | J · [训练框架与微调工具链](能力方向_J_数据与训练基建.md#grp-train) | 169.3k | Apache-2.0 |
| [langchain](https://github.com/langchain-ai/langchain) | A · [执行内核：工具循环与计划执行](能力方向_A_Agent执行循环与工程能力.md#grp-kernel) | 150.0k | MIT |
| [codex](https://github.com/openai/codex) | A · [执行内核：工具循环与计划执行](能力方向_A_Agent执行循环与工程能力.md#grp-kernel) | 136.4k | Apache-2.0 |
| [llama.cpp](https://github.com/ggml-org/llama.cpp) | C · [推理服务、兼容封装与解码加速](能力方向_C_模型服务能力.md#grp-serve) | 136.2k | MIT |
| [Claude-Mem](https://github.com/thedotmack/claude-mem) | A · [上下文、记忆与结构化输出](能力方向_A_Agent执行循环与工程能力.md#grp-ctx) | 122.7k | Apache-2.0 |
| [whisper](https://github.com/openai/whisper) | E · [语音识别、对口型与数字人](能力方向_E_内容生成能力.md#grp-av) | 113.5k | MIT |
| [RuView](https://github.com/ruvnet/RuView) | M · [端侧语音与隐私生态](能力方向_M_移动端能力.md#grp-voice) | 107.2k | MIT |
| [vllm](https://github.com/vllm-project/vllm) | C · [KV Cache 与分布式推理编排](能力方向_C_模型服务能力.md#grp-kv) | 97.6k | Apache-2.0 |
| [OmniRoute](https://github.com/cheaper-inference/OmniRoute) | C · [量化、端侧推理与多供应商路由](能力方向_C_模型服务能力.md#grp-quant) | 93.7k | MIT |
| [PaddleOCR](https://github.com/PaddlePaddle/PaddleOCR) | D · [RAG 框架、编排与文档解析 › OCR 引擎与识别模型](能力方向_D_RAG与知识能力.md#grp-k2c) | 93.2k | Apache-2.0 |
| [ruflo](https://github.com/ruvnet/ruflo) | F · [插件市场与技能注册表](能力方向_F_应用形态能力.md#grp-market) | 84.2k | MIT |
| [ai-engineering-from-scratch](https://github.com/rohitg00/ai-engineering-from-scratch) | K · [系统化课程与教程](能力方向_K_学习与参考资源.md#grp-course) | 83.1k | MIT |
| [Headroom](https://github.com/headroomlabs-ai/headroom) | A · [上下文、记忆与结构化输出](能力方向_A_Agent执行循环与工程能力.md#grp-ctx) | 82.0k | Apache-2.0 |
| [Unsloth](https://github.com/unslothai/unsloth) | J · [训练框架与微调工具链](能力方向_J_数据与训练基建.md#grp-train) | 80.2k | Apache-2.0 |
| [LLaMA-Factory](https://github.com/hiyouga/LlamaFactory) | J · [训练框架与微调工具链](能力方向_J_数据与训练基建.md#grp-train) | 76.3k | Apache-2.0 |
| [Docling](https://github.com/docling-project/docling) | D · [RAG 框架、编排与文档解析 › 文档解析管线与服务化](能力方向_D_RAG与知识能力.md#grp-k2g) | 71.1k | MIT |
| [MiniMind](https://github.com/jingyaogong/minimind) | J · [数据管线与版本管理](能力方向_J_数据与训练基建.md#grp-pipeline) | 70.9k | Apache-2.0 |
| [FreeLLMAPI](https://github.com/tashfeenahmed/freellmapi) | C · [量化、端侧推理与多供应商路由](能力方向_C_模型服务能力.md#grp-quant) | 65.0k | MIT |
| [keras](https://github.com/keras-team/keras) | J · [训练框架与微调工具链](能力方向_J_数据与训练基建.md#grp-train) | 64.5k | Apache-2.0 |
| [GPT-SoVITS](https://github.com/bilibili/GPT-SoVITS) | E · [语音生成、克隆与歌声转换](能力方向_E_内容生成能力.md#grp-voice) | 64.3k | MIT |
| [voicebox](https://github.com/jamiepine/voicebox) | E · [语音生成、克隆与歌声转换](能力方向_E_内容生成能力.md#grp-voice) | 62.7k | MIT |
| [Strata](https://github.com/Niko1221/Strata) | C · [量化、端侧推理与多供应商路由](能力方向_C_模型服务能力.md#grp-quant) | 61.7k | MIT |
| [nanochat](https://github.com/karpathy/nanochat) | J · [训练框架与微调工具链](能力方向_J_数据与训练基建.md#grp-train) | 61.3k | MIT |
| [MemPalace](https://github.com/MemPalace/mempalace) | A · [上下文、记忆与结构化输出](能力方向_A_Agent执行循环与工程能力.md#grp-ctx) | 60.9k | MIT |
| [scientific-agent-skills](https://github.com/K-Dense-AI/scientific-agent-skills) | F · [技能包与客户端扩展](能力方向_F_应用形态能力.md#grp-skill) | 58.7k | MIT |
| [pathwaycom/serviette](https://github.com/pathwaycom/serviette) | D · [知识库产品 › 知识库产品与企业级平台](能力方向_D_RAG与知识能力.md#grp-k1b) | 58.7k | MIT |
| [goose](https://github.com/aaif-goose/goose) | A · [执行内核：工具循环与计划执行](能力方向_A_Agent执行循环与工程能力.md#grp-kernel) | 57.0k | Apache-2.0 |
| [face_recognition](https://github.com/ageitgey/face_recognition) | H · [人脸识别与图像质量](能力方向_H_视觉基础能力.md#grp-face) | 56.9k | MIT |
| [whisper.cpp](https://github.com/ggml-org/whisper.cpp) | E · [语音识别、对口型与数字人](能力方向_E_内容生成能力.md#grp-av) | 56.1k | MIT |
| [colibri](https://github.com/JustVugg/colibri) | C · [量化、端侧推理与多供应商路由](能力方向_C_模型服务能力.md#grp-quant) | 56.1k | Apache-2.0 |
| [airi](https://github.com/moeru-ai/airi) | F · [创作、陪伴与随身硬件](能力方向_F_应用形态能力.md#grp-create) | 51.8k | MIT |
| [supervision](https://github.com/roboflow/supervision) | H · [目标检测与开放词汇定位](能力方向_H_视觉基础能力.md#grp-detect) | 51.7k | MIT |
| [mudler/LocalAI](https://github.com/mudler/LocalAI) | C · [推理服务、兼容封装与解码加速](能力方向_C_模型服务能力.md#grp-serve) | 50.5k | MIT |
| [agentic-awesome-skills](https://github.com/sickn33/agentic-awesome-skills) | F · [技能包与客户端扩展](能力方向_F_应用形态能力.md#grp-skill) | 50.5k | MIT |
| [milvus](https://github.com/milvus-io/milvus) | D · [向量库、混合检索与嵌入 › 向量数据库](能力方向_D_RAG与知识能力.md#grp-k5a) | 46.7k | Apache-2.0 |
| [VoxCPM](https://github.com/OpenBMB/VoxCPM) | E · [语音生成、克隆与歌声转换](能力方向_E_内容生成能力.md#grp-voice) | 44.0k | Apache-2.0 |
| [DeepSpeed](https://github.com/deepspeedai/DeepSpeed) | J · [训练框架与微调工具链](能力方向_J_数据与训练基建.md#grp-train) | 43.4k | Apache-2.0 |
| [agno](https://github.com/agno-agi/agno) | A · [上下文、记忆与结构化输出](能力方向_A_Agent执行循环与工程能力.md#grp-ctx) | 43.3k | Apache-2.0 |
| [agents (wshobson)](https://github.com/wshobson/agents) | F · [技能包与客户端扩展](能力方向_F_应用形态能力.md#grp-skill) | 43.0k | MIT |
| [faiss](https://github.com/facebookresearch/faiss) | D · [向量库、混合检索与嵌入 › 向量数据库](能力方向_D_RAG与知识能力.md#grp-k5a) | 41.9k | MIT |
| [marker](https://github.com/datalab-to/marker) | D · [RAG 框架、编排与文档解析 › 文档解析管线与服务化](能力方向_D_RAG与知识能力.md#grp-k2g) | 41.1k | Apache-2.0 |
| [llmfit](https://github.com/AlexsJones/llmfit) | C · [量化、端侧推理与多供应商路由](能力方向_C_模型服务能力.md#grp-quant) | 39.9k | MIT |
| [RVC](https://github.com/RVC-Project/Retrieval-based-Voice-Conversion-WebUI) | E · [语音生成、克隆与歌声转换](能力方向_E_内容生成能力.md#grp-voice) | 39.3k | MIT |
| [sglang](https://github.com/sgl-project/sglang) | C · [KV Cache 与分布式推理编排](能力方向_C_模型服务能力.md#grp-kv) | 39.1k | Apache-2.0 |
| [QwenPaw](https://github.com/agentscope-ai/QwenPaw) | F · [多模型门户与个人助理](能力方向_F_应用形态能力.md#grp-portal) | 38.7k | Apache-2.0 |
| [frigate](https://github.com/blakeblackshear/frigate) | M · [端侧语音与隐私生态](能力方向_M_移动端能力.md#grp-voice) | 38.5k | MIT |
| [laya](https://github.com/NandhaKishorM/laya) | A · [上下文、记忆与结构化输出](能力方向_A_Agent执行循环与工程能力.md#grp-ctx) | 36.3k | Apache-2.0 |
| [qdrant](https://github.com/qdrant/qdrant) | D · [向量库、混合检索与嵌入 › 向量数据库](能力方向_D_RAG与知识能力.md#grp-k5a) | 35.7k | Apache-2.0 |
| [diffusers](https://github.com/huggingface/diffusers) | E · [图像生成、修复与身份保持](能力方向_E_内容生成能力.md#grp-image) | 35.1k | Apache-2.0 |
| [detectron2](https://github.com/facebookresearch/detectron2) | H · [目标检测与开放词汇定位](能力方向_H_视觉基础能力.md#grp-detect) | 35.0k | Apache-2.0 |
| [claude-code-templates](https://github.com/davila7/claude-code-templates) | F · [技能包与客户端扩展](能力方向_F_应用形态能力.md#grp-skill) | 34.2k | MIT |
| [spaCy](https://github.com/explosion/spaCy) | D · [RAG 框架、编排与文档解析 › RAG 开发框架与编排](能力方向_D_RAG与知识能力.md#grp-k2a) | 34.1k | MIT |
| [meetily](https://github.com/Zackriya-Solutions/meetily) | E · [语音识别、对口型与数字人](能力方向_E_内容生成能力.md#grp-av) | 33.5k | MIT |
| [trycua/cua](https://github.com/trycua/cua) | B · [浏览器与桌面操作](能力方向_B_工具接入能力.md#grp-ui) | 32.9k | MIT |
| [baidu/Unlimited-OCR](https://github.com/baidu/Unlimited-OCR) | D · [RAG 框架、编排与文档解析 › 文档解析大模型：主线与轻量分支](能力方向_D_RAG与知识能力.md#grp-k2e) | 32.8k | MIT |
| [OpenMausBot](https://github.com/milind-soni/OpenMausBot) | F · [多模型门户与个人助理](能力方向_F_应用形态能力.md#grp-portal) | 32.1k | Apache-2.0 |
| [deepagents](https://github.com/langchain-ai/deepagents) | A · [多代理与子代理编排](能力方向_A_Agent执行循环与工程能力.md#grp-multi) | 31.6k | MIT |
| … | 其余 192 条见各方向文档 | | |

<a id="sec-5"></a>
## 五、需确认档（许可未声明 / 附条件 / GPL / AGPL 等）

> 商用前必须读 LICENSE：未声明默认不可商用；AGPL 联网服务需开源；GPL/LGPL 分发需注意。

| 项目 | 方向 · 分组 | 星标 | 许可 |
|---|---|---|---|
| [hermes-agent](https://github.com/NousResearch/hermes-agent) | F · [多模型门户与个人助理](能力方向_F_应用形态能力.md#grp-portal) | 271.2k | NOASSERTION（自定义/附条件） |
| [n8n](https://github.com/n8n-io/n8n) | F · [工作流、低代码与自托管平台](能力方向_F_应用形态能力.md#grp-flow) | 212.1k | NOASSERTION（自定义/附条件） |
| [firecrawl](https://github.com/firecrawl/firecrawl) | B · [沙箱执行与网页数据获取](能力方向_B_工具接入能力.md#grp-sandbox) | 209.8k | AGPL-3.0 |
| [anthropics/skills](https://github.com/anthropics/skills) | B · [文档转换、代码语义与终端工具](能力方向_B_工具接入能力.md#grp-doc) | 200.4k | 未检出 |
| [AutoGPT](https://github.com/Significant-Gravitas/AutoGPT) | A · [执行内核：工具循环与计划执行](能力方向_A_Agent执行循环与工程能力.md#grp-kernel) | 188.2k | NOASSERTION（自定义/附条件） |
| [awesome-chatgpt-prompts](https://github.com/f/prompts.chat) | K · [AI 工程方法论：评测与提示词库](能力方向_K_学习与参考资源.md#grp-method) | 178.5k | NOASSERTION（自定义/附条件） |
| [Dify](https://github.com/langgenius/dify) | F · [工作流、低代码与自托管平台](能力方向_F_应用形态能力.md#grp-flow) | 161.9k | 附条件许可 |
| [Open WebUI](https://github.com/open-webui/open-webui) | F · [多模型门户与个人助理](能力方向_F_应用形态能力.md#grp-portal) | 159.5k | 附条件许可 |
| [claude-code](https://github.com/anthropics/claude-code) | A · [执行内核：工具循环与计划执行](能力方向_A_Agent执行循环与工程能力.md#grp-kernel) | 157.0k | 未检出 |
| [ComfyUI](https://github.com/Comfy-Org/ComfyUI) | E · [图像生成、修复与身份保持](能力方向_E_内容生成能力.md#grp-image) | 148.7k | GPL-3.0 |
| [system-prompts-and-models-of-ai-tools](https://github.com/x1xhlol/system-prompts-and-models-of-ai-tools) | K · [提示词与系统提示词库](能力方向_K_学习与参考资源.md#grp-prompt) | 145.1k | GPL-3.0 |
| [VoiceStudio](https://github.com/debpalash/VoiceStudio) | E · [语音生成、克隆与歌声转换](能力方向_E_内容生成能力.md#grp-voice) | 126.5k | AGPL-3.0 |
| [Immich](https://github.com/immich-app/immich) | M · [端侧语音与隐私生态](能力方向_M_移动端能力.md#grp-voice) | 120.1k | AGPL-3.0 |
| [LLMs-from-scratch](https://github.com/rasbt/LLMs-from-scratch) | K · [系统化课程与教程](能力方向_K_学习与参考资源.md#grp-course) | 109.9k | NOASSERTION（自定义/附条件） |
| [PyTorch](https://github.com/pytorch/pytorch) | J · [训练框架与微调工具链](能力方向_J_数据与训练基建.md#grp-train) | 105.7k | NOASSERTION（自定义/附条件） |
| [Deep-Live-Cam](https://github.com/hacksider/Deep-Live-Cam) | E · [语音识别、对口型与数字人](能力方向_E_内容生成能力.md#grp-av) | 99.5k | AGPL-3.0 |
| [zed](https://github.com/zed-industries/zed) | B · [MCP 网关、注册表与托管集成](能力方向_B_工具接入能力.md#grp-mcpinfra) | 95.7k | NOASSERTION（自定义/附条件） |
| [World Monitor](https://github.com/koala73/worldmonitor) | B · [MCP 服务端开发与框架](能力方向_B_工具接入能力.md#grp-mcpserver) | 93.6k | AGPL-3.0 |
| [mcp servers](https://github.com/modelcontextprotocol/servers) | B · [MCP 服务端开发与框架](能力方向_B_工具接入能力.md#grp-mcpserver) | 92.2k | NOASSERTION（自定义/附条件） |
| [hello-agents](https://github.com/datawhalechina/hello-agents) | K · [系统化课程与教程](能力方向_K_学习与参考资源.md#grp-course) | 89.8k | NOASSERTION（自定义/附条件） |
| [MiroFish](https://github.com/666ghj/MiroFish) | G · [社会仿真与生成式智能体](能力方向_G_具身智能与科学计算.md#grp-social) | 88.1k | AGPL-3.0 |
| [OpenMontage](https://github.com/OpenMontageInc/OpenMontage) | E · [视频生成与自动成片](能力方向_E_内容生成能力.md#grp-video) | 87.2k | AGPL-3.0 |
| [lobehub](https://github.com/lobehub/lobehub) | F · [多模型门户与个人助理](能力方向_F_应用形态能力.md#grp-portal) | 86.1k | NOASSERTION（自定义/附条件） |
| [MinerU](https://github.com/opendatalab/MinerU) | D · [RAG 框架、编排与文档解析 › 文档解析大模型：主线与轻量分支](能力方向_D_RAG与知识能力.md#grp-k2e) | 84.3k | 附条件许可 |
| [awesome-claude-skills](https://github.com/ComposioHQ/awesome-claude-skills) | K · [生态导航与资源清单](能力方向_K_学习与参考资源.md#grp-nav) | 80.5k | 未检出 |
| [AppFlowy](https://github.com/AppFlowy-IO/AppFlowy) | F · [多模型门户与个人助理](能力方向_F_应用形态能力.md#grp-portal) | 79.5k | AGPL-3.0 |
| [Free Claude Code](https://github.com/Alishahryar1/free-claude-code) | C · [量化、端侧推理与多供应商路由](能力方向_C_模型服务能力.md#grp-quant) | 79.0k | NOASSERTION（自定义/附条件） |
| [elastic/elasticsearch](https://github.com/elastic/elasticsearch) | D · [向量库、混合检索与嵌入 › 混合检索引擎与嵌入重排](能力方向_D_RAG与知识能力.md#grp-k5b) | 78.8k | 附条件许可 |
| [AFFiNE](https://github.com/toeverything/AFFiNE) | F · [多模型门户与个人助理](能力方向_F_应用形态能力.md#grp-portal) | 78.4k | 附条件许可 |
| [models](https://github.com/tensorflow/models) | K · [官方 Cookbook 与教材级配方](能力方向_K_学习与参考资源.md#grp-cookbook) | 77.6k | NOASSERTION（自定义/附条件） |
| [OpenBB](https://github.com/openbq-org/OpenBB) | F · [数据探索、科研与实时语音交互](能力方向_F_应用形态能力.md#grp-data) | 75.8k | NOASSERTION（自定义/附条件） |
| [awesome-machine-learning](https://github.com/josephmisiti/awesome-machine-learning) | K · [生态导航与资源清单](能力方向_K_学习与参考资源.md#grp-nav) | 74.9k | NOASSERTION（自定义/附条件） |
| [MediaCrawler](https://github.com/NanmiCoder/MediaCrawler) | B · [沙箱执行与网页数据获取](能力方向_B_工具接入能力.md#grp-sandbox) | 71.8k | NOASSERTION（自定义/附条件） |
| [warp](https://github.com/warpdotdev/warp) | B · [文档转换、代码语义与终端工具](能力方向_B_工具接入能力.md#grp-doc) | 66.3k | AGPL-3.0 |
| [nocodb](https://github.com/nocodb/nocodb) | F · [工作流、低代码与自托管平台](能力方向_F_应用形态能力.md#grp-flow) | 65.7k | NOASSERTION（自定义/附条件） |
| [Termux](https://github.com/termux/termux-app) | M · [移动应用与手机 GUI Agent](能力方向_M_移动端能力.md#grp-app) | 65.7k | NOASSERTION（自定义/附条件） |
| [TrendRadar](https://github.com/sansan0/TrendRadar) | F · [数据探索、科研与实时语音交互](能力方向_F_应用形态能力.md#grp-data) | 64.3k | GPL-3.0 |
| [litellm](https://github.com/BerriAI/litellm) | C · [量化、端侧推理与多供应商路由](能力方向_C_模型服务能力.md#grp-quant) | 63.9k | NOASSERTION（自定义/附条件） |
| [ultralytics](https://github.com/ultralytics/ultralytics) | H · [目标检测与开放词汇定位](能力方向_H_视觉基础能力.md#grp-detect) | 63.7k | AGPL-3.0 |
| [twenty](https://github.com/twentyhq/twenty) | F · [工作流、低代码与自托管平台](能力方向_F_应用形态能力.md#grp-flow) | 62.4k | NOASSERTION（自定义/附条件） |
| [pathway](https://github.com/pathwaycom/pathway) | F · [工作流、低代码与自托管平台](能力方向_F_应用形态能力.md#grp-flow) | 61.9k | NOASSERTION（自定义/附条件） |
| [Multica](https://github.com/multica-ai/multica) | A · [多代理与子代理编排](能力方向_A_Agent执行循环与工程能力.md#grp-multi) | 60.3k | NOASSERTION（自定义/附条件） |
| [meilisearch/meilisearch](https://github.com/meilisearch/meilisearch) | D · [向量库、混合检索与嵌入 › 混合检索引擎与嵌入重排](能力方向_D_RAG与知识能力.md#grp-k5b) | 60.0k | 未声明 |
| [awesome-claude-code](https://github.com/hesreallyhim/awesome-claude-code) | K · [生态导航与资源清单](能力方向_K_学习与参考资源.md#grp-nav) | 58.8k | NOASSERTION（自定义/附条件） |
| [yolov5](https://github.com/ultralytics/yolov5) | H · [目标检测与开放词汇定位](能力方向_H_视觉基础能力.md#grp-detect) | 58.4k | AGPL-3.0 |
| [faceswap](https://github.com/deepfakes/faceswap) | E · [语音识别、对口型与数字人](能力方向_E_内容生成能力.md#grp-av) | 57.7k | GPL-3.0 |
| [CL4R1T4S](https://github.com/elder-plinius/CL4R1T4S) | K · [提示词与系统提示词库](能力方向_K_学习与参考资源.md#grp-prompt) | 54.1k | AGPL-3.0 |
| [cherry-studio](https://github.com/CherryHQ/cherry-studio) | F · [多模型门户与个人助理](能力方向_F_应用形态能力.md#grp-portal) | 53.9k | AGPL-3.0 |
| [Upscayl](https://github.com/upscayl/upscayl) | E · [图像生成、修复与身份保持](能力方向_E_内容生成能力.md#grp-image) | 53.2k | AGPL-3.0 |
| [shannon](https://github.com/KeygraphHQ/shannon) | I · [攻击面扫描与红队](能力方向_I_安全与合规能力.md#grp-redteam) | 53.1k | AGPL-3.0 |
| [new-api](https://github.com/QuantumNous/new-api) | C · [量化、端侧推理与多供应商路由](能力方向_C_模型服务能力.md#grp-quant) | 52.6k | AGPL-3.0 |
| [tldraw](https://github.com/tldraw/tldraw) | E · [图像生成、修复与身份保持](能力方向_E_内容生成能力.md#grp-image) | 51.6k | NOASSERTION（自定义/附条件） |
| [wechat-miniapp-radar](https://github.com/justjavac/wechat-miniapp-radar) | K · [生态导航与资源清单](能力方向_K_学习与参考资源.md#grp-nav) | 51.1k | GPL-3.0 |
| [metabase](https://github.com/metabase/metabase) | D · [知识库产品 › 语义层与 Text-to-SQL 数据知识库](能力方向_D_RAG与知识能力.md#grp-k1a) | 50.5k | NOASSERTION（自定义/附条件） |
| [DSH Go](https://github.com/ccch1mneyyy/dsh-Go) | M · [移动应用与手机 GUI Agent](能力方向_M_移动端能力.md#grp-app) | 49.8k | AGPL-3.0 |
| [GitNexus](https://github.com/abhigyanpatwari/GitNexus) | B · [文档转换、代码语义与终端工具](能力方向_B_工具接入能力.md#grp-doc) | 48.9k | NOASSERTION（自定义/附条件） |
| [paperless-ngx/paperless-ngx](https://github.com/paperless-ngx/paperless-ngx) | D · [知识库产品 › 文档管理与溯源型知识库](能力方向_D_RAG与知识能力.md#grp-k1c) | 48.6k | GPL-3.0 |
| [textgen](https://github.com/oobabooga/textgen) | F · [多模型门户与个人助理](能力方向_F_应用形态能力.md#grp-portal) | 47.8k | AGPL-3.0 |
| [AstrBot](https://github.com/AstrBotDevs/AstrBot) | F · [协作接入：IM 与 PR 评审](能力方向_F_应用形态能力.md#grp-collab) | 47.5k | AGPL-3.0 |
| [siyuan-note](https://github.com/siyuan-note/siyuan) | F · [多模型门户与个人助理](能力方向_F_应用形态能力.md#grp-portal) | 47.4k | AGPL-3.0 |
| … | 其余 375 条见各方向文档 | | |

<a id="sec-6"></a>
## 六、仅作参考（已归档 / 停更超半年 / 活跃度未实测）

> 这些条目可能仍有参考价值，但**不适合新选型**。

| 项目 | 方向 · 分组 | 状态 | 星标 |
|---|---|---|---|
| [andrej-karpathy-skills](https://github.com/multica-ai/andrej-karpathy-skills) | F · [技能包与客户端扩展](能力方向_F_应用形态能力.md#grp-skill) | 停更 243 天 | 240.7k |
| [A1111 webui](https://github.com/AUTOMATIC1111/stable-diffusion-webui) | E · [图像生成、修复与身份保持](能力方向_E_内容生成能力.md#grp-image) | 停更 292 天 | 165.4k |
| [DeepSeek-V3/R1](https://github.com/deepseek-ai/DeepSeek-V3) | C · [推理服务、兼容封装与解码加速](能力方向_C_模型服务能力.md#grp-serve) | 停更 478 天 | 104.9k |
| [autoresearch](https://github.com/karpathy/autoresearch) | A · [执行内核：工具循环与计划执行](能力方向_A_Agent执行循环与工程能力.md#grp-kernel) | 停更 268 天 | 102.1k |
| [DeepSeek-R1](https://github.com/deepseek-ai/DeepSeek-R1) | C · [推理服务、兼容封装与解码加速](能力方向_C_模型服务能力.md#grp-serve) | 停更 540 天 | 92.1k |
| [llm-course](https://github.com/mlabonne/llm-course) | K · [系统化课程与教程](能力方向_K_学习与参考资源.md#grp-course) | 停更 317 天 | 85.2k |
| [Prompt-Engineering-Guide](https://github.com/dair-ai/Prompt-Engineering-Guide) | K · [提示词与系统提示词库](能力方向_K_学习与参考资源.md#grp-prompt) | 停更 283 天 | 80.7k |
| [GPT4All](https://github.com/nomic-ai/gpt4all) | C · [量化、端侧推理与多供应商路由](能力方向_C_模型服务能力.md#grp-quant) | 停更 571 天 | 77.3k |
| [GPT-Academic](https://github.com/binary-husky/gpt_academic) | F · [数据探索、科研与实时语音交互](能力方向_F_应用形态能力.md#grp-data) | 停更 328 天 | 71.7k |
| [MetaGPT](https://github.com/FoundationAgents/MetaGPT) | A · [多代理与子代理编排](能力方向_A_Agent执行循环与工程能力.md#grp-multi) | 停更 332 天 | 71.5k |
| [daytona](https://github.com/daytonaio/daytona) | B · [沙箱执行与网页数据获取](能力方向_B_工具接入能力.md#grp-sandbox) | 已归档 | 71.3k |
| [nanoGPT](https://github.com/karpathy/nanoGPT) | J · [训练框架与微调工具链](能力方向_J_数据与训练基建.md#grp-train) | 停更 402 天 | 65.5k |
| [dive-into-llms](https://github.com/Lordog/dive-into-llms) | K · [系统化课程与教程](能力方向_K_学习与参考资源.md#grp-course) | 停更 435 天 | 62.3k |
| [autogen](https://github.com/microsoft/autogen) | A · [多代理与子代理编排](能力方向_A_Agent执行循环与工程能力.md#grp-multi) | 已归档 | 62.0k |
| [Real-Time-Voice-Cloning](https://github.com/CorentinJ/Real-Time-Voice-Cloning) | E · [语音生成、克隆与歌声转换](能力方向_E_内容生成能力.md#grp-voice) | 停更 285 天 | 60.3k |
| [FlowiseAI/Flowise](https://github.com/FlowiseAI/Flowise) | D · [RAG 框架、编排与文档解析 › RAG 开发框架与编排](能力方向_D_RAG与知识能力.md#grp-k2a) | 已归档 | 55.6k |
| [segment-anything](https://github.com/facebookresearch/segment-anything) | H · [分割与 3D 重建](能力方向_H_视觉基础能力.md#grp-segment) | 停更 822 天 | 55.2k |
| [gpt-engineer](https://github.com/AntonOsika/gpt-engineer) | A · [执行内核：工具循环与计划执行](能力方向_A_Agent执行循环与工程能力.md#grp-kernel) | 已归档 | 54.9k |
| [Fooocus](https://github.com/lllyasviel/Fooocus) | E · [图像生成、修复与身份保持](能力方向_E_内容生成能力.md#grp-image) | 停更 383 天 | 54.0k |
| [aider](https://github.com/Aider-AI/aider) | A · [上下文、记忆与结构化输出](能力方向_A_Agent执行循环与工程能力.md#grp-ctx) | 停更 211 天 | 50.3k |
| [Umi-OCR](https://github.com/hiroi-sora/Umi-OCR) | F · [桌面 OCR 与截图取字工具](能力方向_F_应用形态能力.md#grp-ocr) | 停更 394 天 | 49.0k |
| [coqui-ai/TTS](https://github.com/coqui-ai/TTS) | E · [语音生成、克隆与歌声转换](能力方向_E_内容生成能力.md#grp-voice) | 停更 855 天 | 46.3k |
| [awesome-cursorrules](https://github.com/PatrickJS/awesome-cursorrules) | K · [生态导航与资源清单](能力方向_K_学习与参考资源.md#grp-nav) | 停更 203 天 | 41.2k |
| [ChatTTS](https://github.com/2noise/ChatTTS) | E · [语音生成、克隆与歌声转换](能力方向_E_内容生成能力.md#grp-voice) | 停更 253 天 | 40.0k |
| [UI-TARS-desktop](https://github.com/bytedance/UI-TARS-desktop) | B · [浏览器与桌面操作](能力方向_B_工具接入能力.md#grp-ui) | 已归档 | 39.6k |
| [FastChat](https://github.com/lm-sys/FastChat) | J · [模型竞技与智能路由](能力方向_J_数据与训练基建.md#grp-serve) | 停更 232 天 | 39.5k |
| [naptha/tesseract.js](https://github.com/naptha/tesseract.js) | D · [RAG 框架、编排与文档解析 › OCR 引擎与识别模型](能力方向_D_RAG与知识能力.md#grp-k2c) | 停更 216 天 | 38.9k |
| [chatchat-space/Langchain-Chatchat](https://github.com/chatchat-space/Langchain-Chatchat) | D · [知识库产品 › 知识库产品与企业级平台](能力方向_D_RAG与知识能力.md#grp-k1b) | 停更 404 天 | 38.7k |
| [OpenVoice](https://github.com/myshell-ai/OpenVoice) | E · [语音生成、克隆与歌声转换](能力方向_E_内容生成能力.md#grp-voice) | 停更 609 天 | 38.3k |
| [GFPGAN](https://github.com/TencentARC/GFPGAN) | E · [图像生成、修复与身份保持](能力方向_E_内容生成能力.md#grp-image) | 停更 876 天 | 37.7k |
| [Real-ESRGAN](https://github.com/xinntao/Real-ESRGAN) | E · [图像生成、修复与身份保持](能力方向_E_内容生成能力.md#grp-image) | 停更 865 天 | 37.7k |
| [one-api](https://github.com/songquanpeng/one-api) | C · [量化、端侧推理与多供应商路由](能力方向_C_模型服务能力.md#grp-quant) | 停更 344 天 | 37.5k |
| [MockingBird](https://github.com/babysor/MockingBird) | E · [语音生成、克隆与歌声转换](能力方向_E_内容生成能力.md#grp-voice) | 停更 291 天 | 36.9k |
| [jieba](https://github.com/fxsjy/jieba) | D · [RAG 框架、编排与文档解析 › 中文文本预处理与分词](能力方向_D_RAG与知识能力.md#grp-k2b) | 停更 850 天 | 35.3k |
| [CLIP](https://github.com/openai/CLIP) | C · [Embedding/Rerank 与视觉理解模型](能力方向_C_模型服务能力.md#grp-embed) | 停更 269 天 | 34.7k |
| [openpose](https://github.com/CMU-Perceptual-Computing-Lab/openpose) | H · [目标检测与开放词汇定位](能力方向_H_视觉基础能力.md#grp-detect) | 停更 868 天 | 34.7k |
| [gpt-pilot](https://github.com/Pythagora-io/gpt-pilot) | A · [执行内核：工具循环与计划执行](能力方向_A_Agent执行循环与工程能力.md#grp-kernel) | 停更 184 天 | 33.6k |
| [chatbot-ui](https://github.com/mckaywrigley/chatbot-ui) | F · [多模型门户与个人助理](能力方向_F_应用形态能力.md#grp-portal) | 停更 868 天 | 33.3k |
| [MMDetection](https://github.com/open-mmlab/mmdetection) | H · [目标检测与开放词汇定位](能力方向_H_视觉基础能力.md#grp-detect) | 停更 850 天 | 33.1k |
| [storm](https://github.com/stanford-oval/storm) | F · [数据探索、科研与实时语音交互](能力方向_F_应用形态能力.md#grp-data) | 停更 445 天 | 32.0k |
| [AI-Expert-Roadmap](https://github.com/AMAI-GmbH/AI-Expert-Roadmap) | K · [生态导航与资源清单](能力方向_K_学习与参考资源.md#grp-nav) | 停更 463 天 | 31.4k |
| [Pixelle-Video](https://github.com/ATH-MaaS/Pixelle-Video) | E · [视频生成与自动成片](能力方向_E_内容生成能力.md#grp-video) | 停更 188 天 | 30.9k |
| [Open-Sora](https://github.com/hpcaitech/Open-Sora) | E · [视频生成与自动成片](能力方向_E_内容生成能力.md#grp-video) | 停更 254 天 | 30.0k |
| [Mr.-Ranedeer-AI-Tutor](https://github.com/JushBJJ/Mr.-Ranedeer-AI-Tutor) | K · [提示词与系统提示词库](能力方向_K_学习与参考资源.md#grp-prompt) | 停更 445 天 | 29.5k |
| [Void](https://github.com/voideditor/Void) | A · [执行内核：工具循环与计划执行](能力方向_A_Agent执行循环与工程能力.md#grp-kernel) | 已归档 | 28.7k |
| [so-vits-svc](https://github.com/svc-develop-team/so-vits-svc) | E · [语音生成、克隆与歌声转换](能力方向_E_内容生成能力.md#grp-voice) | 已归档 | 28.0k |
| [Qwen3/Qwen3.5](https://github.com/QwenLM/Qwen3) | C · [量化、端侧推理与多供应商路由](能力方向_C_模型服务能力.md#grp-quant) | 停更 344 天 | 27.8k |
| [12-factor-agents](https://github.com/humanlayer/12-factor-agents) | K · [官方 Cookbook 与教材级配方](能力方向_K_学习与参考资源.md#grp-cookbook) | 停更 454 天 | 27.7k |
| [generative-models](https://github.com/Stability-AI/generative-models) | E · [图像生成、修复与身份保持](能力方向_E_内容生成能力.md#grp-image) | 停更 368 天 | 27.4k |
| [Open-AutoGLM](https://github.com/zai-org/Open-AutoGLM) | M · [移动应用与手机 GUI Agent](能力方向_M_移动端能力.md#grp-app) | 停更 288 天 | 26.8k |
| [flux](https://github.com/black-forest-labs/flux) | E · [图像生成、修复与身份保持](能力方向_E_内容生成能力.md#grp-image) | 停更 506 天 | 26.1k |
| [Mask_RCNN](https://github.com/matterport/Mask_RCNN) | H · [分割与 3D 重建](能力方向_H_视觉基础能力.md#grp-segment) | 停更 925 天 | 25.6k |
| [pytorch-CycleGAN-and-pix2pix](https://github.com/junyanz/pytorch-CycleGAN-and-pix2pix) | E · [图像生成、修复与身份保持](能力方向_E_内容生成能力.md#grp-image) | 停更 500 天 | 25.3k |
| [gaussian-splatting](https://github.com/graphdeco-inria/gaussian-splatting) | H · [分割与 3D 重建](能力方向_H_视觉基础能力.md#grp-segment) | 停更 428 天 | 24.6k |
| [CosyVoice](https://github.com/QwenAudio/CosyVoice) | E · [语音生成、克隆与歌声转换](能力方向_E_内容生成能力.md#grp-voice) | 停更 208 天 | 24.5k |
| [DeepSeek-Coder](https://github.com/deepseek-ai/DeepSeek-Coder) | C · [推理服务、兼容封装与解码加速](能力方向_C_模型服务能力.md#grp-serve) | 停更 403 天 | 24.4k |
| [Roo-Code](https://github.com/RooCodeInc/Roo-Code) | A · [执行内核：工具循环与计划执行](能力方向_A_Agent执行循环与工程能力.md#grp-kernel) | 已归档 | 24.2k |
| [DeepSeek-OCR](https://github.com/deepseek-ai/DeepSeek-OCR) | C · [Embedding/Rerank 与视觉理解模型](能力方向_C_模型服务能力.md#grp-embed) | 停更 326 天 | 24.2k |
| [examples](https://github.com/pytorch/examples) | K · [官方 Cookbook 与教材级配方](能力方向_K_学习与参考资源.md#grp-cookbook) | 停更 474 天 | 24.1k |
| [audiocraft](https://github.com/facebookresearch/audiocraft) | E · [语音生成、克隆与歌声转换](能力方向_E_内容生成能力.md#grp-voice) | 停更 291 天 | 24.0k |
| … | 其余 403 条见各方向文档 | | |

<a id="sec-7"></a>
## 七、按能力码看约束友好度

> 同一能力码下，能**同时满足「宽松许可 + 免加速卡 + 活跃」**的条目越多，说明这条路越容易走通；若某能力码的省心档为 0，多半是该领域本身要卡或要付费模型。

| 能力码 | 名称 | 条目 | 省心档 | 有算力 | 需确认 |
|---|---|---|---|---|---|
| **A1** | 工具调用循环 | 56 | 34 | 5 | 9 |
| **A2** | 子代理并行 | 30 | 23 | 1 | 4 |
| **A3** | 计划-执行分离 | 23 | 11 | 1 | 4 |
| **A4** | 权限与审批门控 | 55 | 39 | 3 | 10 |
| **A5** | 检查点与回滚 | 25 | 20 | 0 | 3 |
| **A6** | 会话持久化与断点续跑 | 34 | 30 | 1 | 3 |
| **A7** | 上下文压缩与仓库级上下文 ★ | 38 | 24 | 2 | 8 |
| **A8** | 长期记忆 | 50 | 31 | 4 | 12 |
| **A9** | 结构化输出与护栏 | 26 | 13 | 4 | 3 |
| **A10** | 多代理编排 | 66 | 43 | 5 | 10 |
| **A11** | 提示自动优化 | 25 | 11 | 0 | 3 |
| **A12** | 观测与追踪 | 35 | 25 | 3 | 6 |
| **A13** | 评测 harness | 58 | 34 | 6 | 6 |
| **B1** | MCP 服务端开发 | 73 | 44 | 4 | 17 |
| **B2** | MCP 网关与治理 | 27 | 20 | 1 | 5 |
| **B3** | 浏览器自动化 | 25 | 18 | 0 | 4 |
| **B4** | 桌面 GUI 操作 | 31 | 17 | 4 | 5 |
| **B5** | 代码沙箱执行 | 31 | 24 | 2 | 3 |
| **B6** | 网页抓取→LLM 数据 | 25 | 19 | 0 | 4 |
| **B7** | 隐私元搜索 | 12 | 3 | 0 | 4 |
| **B8** | 文件→Markdown | 16 | 10 | 2 | 1 |
| **B9** | Office 文档生成 | 25 | 17 | 0 | 7 |
| **B10** | 语义代码工具 | 24 | 19 | 1 | 3 |
| **B11** | 终端/文件工具集 | 29 | 22 | 2 | 4 |
| **B12** | 托管工具集成平台（SaaS 工具即插即用）🆕 | 25 | 11 | 0 | 11 |
| **C1** | 高吞吐推理服务 | 33 | 8 | 12 | 4 |
| **C2** | 前缀缓存复用 | 21 | 2 | 8 | 2 |
| **C3** | PD 分离与分布式推理 | 12 | 4 | 5 | 2 |
| **C4** | 模型量化 | 18 | 3 | 10 | 2 |
| **C5** | 端侧推理 | 49 | 19 | 14 | 3 |
| **C6** | 多供应商路由/预算/降级 | 32 | 20 | 2 | 6 |
| **C7** | OpenAI 兼容 API 封装 | 39 | 12 | 10 | 8 |
| **C8** | 中文 Embedding/Rerank | 19 | 6 | 2 | 3 |
| **C9** | 视觉理解/GUI Grounding | 38 | 14 | 2 | 6 |
| **C10** | 解码加速 | 15 | 1 | 8 | 1 |
| **D1** | 文档解析管线 ★ | 140 | 41 | 21 | 24 |
| **D2** | 模板化分块 | 19 | 9 | 3 | 3 |
| **D3** | 混合检索+重排 | 63 | 26 | 10 | 15 |
| **D4** | 知识图谱增强 | 33 | 18 | 2 | 7 |
| **D5** | 引用溯源/防幻觉 | 9 | 7 | 1 | 1 |
| **D6** | 语义层/指标治理（GenBI） | 16 | 6 | 1 | 9 |
| **D7** | Text-to-SQL | 16 | 5 | 1 | 5 |
| **D8** | 知识库平台 | 67 | 27 | 4 | 25 |
| **D9** | 时序记忆图谱 | 13 | 10 | 0 | 2 |
| **D10** | 多模态检索（Vision RAG）🆕 | 13 | 6 | 3 | 2 |
| **E1** | 可控图像生成管线 | 31 | 8 | 4 | 8 |
| **E2** | 低显存视频生成 | 19 | 6 | 2 | 2 |
| **E3** | 流式低延迟 TTS | 31 | 9 | 6 | 5 |
| **E4** | 零样本语音克隆 | 24 | 2 | 7 | 4 |
| **E5** | 变声/歌声转换 | 9 | 2 | 1 | 2 |
| **E6** | ASR 精工程 | 30 | 9 | 11 | 6 |
| **E7** | 对口型/数字人 | 14 | 1 | 2 | 3 |
| **E8** | 歌曲生成 | 12 | 3 | 4 | 2 |
| **E9** | 3D 资产生成 | 20 | 1 | 6 | 4 |
| **E10** | 版面保持翻译 | 17 | 1 | 3 | 11 |
| **E11** | 自动成片管线 | 23 | 11 | 1 | 7 |
| **E12** | 字幕工程 | 15 | 6 | 3 | 5 |
| **E13** | 身份保持生成（写真/一致性）🆕 | 10 | 1 | 1 | 2 |
| **E14** | 图像修复与增强 🆕 | 17 | 2 | 1 | 5 |
| **F1** | 多模型聊天门户 | 44 | 22 | 1 | 16 |
| **F2** | 工作流自动化引擎 | 36 | 22 | 2 | 10 |
| **F3** | 低代码 Agent 平台 | 42 | 23 | 1 | 17 |
| **F4** | IM 渠道接入 | 27 | 15 | 0 | 7 |
| **F5** | 个人助理网关 | 34 | 18 | 3 | 9 |
| **F6** | PR 评审自动化 | 13 | 11 | 0 | 1 |
| **F7** | 对话式数据探索 | 23 | 8 | 0 | 10 |
| **F8** | 响应式 Notebook | 9 | 7 | 1 | 0 |
| **F9** | 角色扮演创作流 | 15 | 2 | 1 | 10 |
| **F10** | 科研全流程辅助 | 27 | 14 | 2 | 2 |
| **F11** | 企业知识搜索 | 22 | 4 | 0 | 17 |
| **F12** | 技能包/插件生态 | 136 | 89 | 11 | 25 |
| **F13** | 实时语音 Agent 框架 🆕 | 24 | 9 | 6 | 2 |
| **F14** | AI 邮件助手 🆕 | 10 | 2 | 0 | 4 |
| **F15** | AI Vtuber / 直播陪伴 🆕 | 8 | 1 | 1 | 2 |
| **F16** | AI 可穿戴/随身硬件 🆕 | 13 | 5 | 1 | 2 |
| **G1** | 机器人操作 VLA 模型（Vision-La | 18 | 4 | 5 | 2 |
| **G2** | 机器人训练/数据采集平台 | 28 | 7 | 8 | 6 |
| **G3** | 蛋白质/生物分子预测（AI4Science） | 24 | 5 | 3 | 4 |
| **G4** | 气象/地球科学基础模型 | 24 | 9 | 5 | 7 |
| **G5** | 定理证明/形式化数学 | 17 | 7 | 0 | 5 |
| **G6** | 社会仿真/生成式智能体 | 16 | 5 | 0 | 4 |
| **H1** | 目标检测 / 开放词汇检测 | 28 | 5 | 3 | 6 |
| **H2** | 图像分割 | 24 | 2 | 8 | 4 |
| **H3** | 人脸分析 | 21 | 3 | 2 | 9 |
| **I1** | PII 脱敏 / 敏感信息过滤 | 22 | 11 | 7 | 0 |
| **I2** | LLM 漏洞扫描 / 红队 | 38 | 25 | 3 | 8 |
| **I3** | 内容安全 / 注入防护模型 | 14 | 6 | 1 | 3 |
| **J1** | 合成数据 / 蒸馏数据生成 | 26 | 13 | 3 | 5 |
| **J2** | 预训练数据管线 | 28 | 13 | 4 | 2 |
| **J3** | 深度学习基础框架 / 算子 | 52 | 12 | 23 | 9 |
| **J4** | 模型竞技与智能路由 | 18 | 7 | 3 | 3 |
| **K1** | 官方 Cookbook（代码配方库） | 24 | 10 | 1 | 4 |
| **K2** | 系统化课程 | 33 | 14 | 4 | 7 |
| **K3** | 提示词库 | 21 | 9 | 0 | 6 |
| **K4** | 生态导航 | 38 | 19 | 1 | 12 |
| **M1** | 端侧推理引擎 | 16 | 3 | 5 | 3 |
| **M2** | 移动本地 LLM 应用 | 14 | 6 | 1 | 5 |
| **M3** | 手机 GUI Agent | 21 | 13 | 2 | 4 |
| **M4** | 端侧语音 | 14 | 5 | 3 | 5 |
| **M5** | 移动专用模型 | 8 | 1 | 0 | 2 |
| **M6** | 移动端 SDK/基建 | 11 | 4 | 1 | 3 |
| **M7** | 浏览器端推理 | 8 | 2 | 3 | 1 |
| **M8** | 隐私生态应用 | 12 | 3 | 4 | 4 |
| **M9** | 车载与 TinyML | 10 | 8 | 0 | 0 |

> 本页与各方向文档的「⚖ 选型与落地风险」章同源（`_selection.py` / `_gen_constraints.py`），差异仅在于本页**跨方向汇总**、方向文档**逐方向展开**。
