# 能力方向 K. 学习与参考资源

> 官方 Cookbook、系统化课程、提示词库、生态导航——持续追踪与团队培训入口。

> **收录 100 个项目** ｜ 归属本方向的能力编号：K1、K2、K3、K4 ｜ 数据快照：**2026-12-14（主体）+ 2026-12-18（144 条扩容）+ 2026-12-19（5 条 AgentHarness 扩容）**（GitHub API 实测刷新）

> 本文档是本方向的**唯一权威清单**：每个项目逐项给出仓库地址、最近更新日期、项目详情、核心能力特点，以及开发环境与运行环境（版本要求 / 系统平台 / 依赖项 / 部署要求）。总导航只做索引，不重复项目明细。

**证据标记**：✅实测＝本次由 GitHub API / PyPI / npm / Go proxy / crates.io 实取；✅README＝实抓仓库 README 提取；📘文档＝本地源文档明示；🔶推断＝按主语言生态或项目形态给出的**参考下限**，非官方声明，落地前请以官方 README 为准。

## 📑 目录

> 本文按 **分组**组织；下方分组名可点击直达对应分组（条目数为该分组项目数）。

- [方向性结论](#sec-conclusion)
- [本方向能力点](#sec-caps)
- [⚖ 选型与落地风险](#sec-selection)
- **项目清单**
    - [AI 工程方法论：评测与提示词库（5 项）](#grp-method)
    - [官方 Cookbook 与教材级配方（21 项）](#grp-cookbook)
    - [系统化课程与教程（29 项）](#grp-course)
    - [提示词与系统提示词库（16 项）](#grp-prompt)
    - [生态导航与资源清单（29 项）](#grp-nav)

<a id="sec-conclusion"></a>
## 方向性结论

> 以下结论是**跨项目的横向技术脉络**（早期体检沉淀的判断 + 2026-11-27 按当前分组口径补齐），**按当前分组口径落到本方向**，说明同一批项目之间的关系（此前只作为孤立条目存在）。

**学习资源的三个层次：配方库、方法论、导航**

> K 方向按**使用时机**分三层：**① 官方 Cookbook**（openai / gemini / llama / rag-cookbooks，能力编号 K1）——要「照着跑通」时用，版本跟随模型更新；**② 方法论资产**（DSPy / GEPA / prompt-optimizer 做提示优化，promptfoo / SWE-bench / Terminal-Bench 做评测，K3 做提示词库）——要「系统化改进」时用；**③ 生态导航**（awesome 清单、K1/K2 课程，K4）——要「找方向」时用。**选型要点**：不要拿 awesome 清单当学习路径，它解决的是「有哪些」而不是「怎么学」；方法论资产要配合自己的评测集才有用。


<a id="sec-caps"></a>
## 本方向能力点

能力编号统一来自《AI开源项目能力索引·可吸收能力地图》（104 项），定义与要点为该文档原文；「代表项目」按当前主表实时重建，改名项目链接指向新仓库。

### 能力点速查（K1–K4，共 4 项）
> 定义/要点/吸收来自《AI开源项目能力索引》；**代表项目列已按 2026-11-26 实测数据重建**（原《能力索引》里的星标为 11-20 快照、链接含旧仓库名）。
| 能力点 | 定义 / 要点 | 吸收建议 | 当前代表项目（11-26 实测） | 许可 |
|---|---|---|---|---|
| **K1** 官方 Cookbook（代码配方库） | —（源文档以「代表+吸收」为主，无独立定义段） | 抄配方——尤其 anthropic-cookbook 的"长上下文分块+引用"与"工具调用编排"章节。 | [models](https://github.com/tensorflow/models) 77.6k · [openai-cookbook](https://github.com/openai/openai-cookbook) 77.5k · [claude-code-best-practice](https://github.com/shanraisshan/claude-code-best-practice) 69.8k · [anthropic-cookbook](https://github.com/anthropics/claude-cookbooks) 55.3k ⚠改名 · [financial-services](https://github.com/anthropics/financial-services) 41.8k（共 24 项） | — |
| **K2** 系统化课程 | —（源文档以「代表+吸收」为主，无独立定义段） | 团队培训大纲直接采用。 | [generative-ai-for-beginners](https://github.com/microsoft/generative-ai-for-beginners) 124.2k · [LLMs-from-scratch](https://github.com/rasbt/LLMs-from-scratch) 109.9k · [ML-For-Beginners](https://github.com/microsoft/ML-For-Beginners) 92.8k · [hello-agents](https://github.com/datawhalechina/hello-agents) 89.8k · [llm-course](https://github.com/mlabonne/llm-course) 85.2k（共 33 项） | — |
| **K3** 提示词库 | —（源文档以「代表+吸收」为主，无独立定义段） | 作为系统提示人设库的种子。 | [awesome-chatgpt-prompts](https://github.com/f/prompts.chat) 178.5k ⚠改名 · [agency-agents](https://github.com/msitarzewski/agency-agents) 174.4k · [system-prompts-and-models-of-ai-tools](https://github.com/x1xhlol/system-prompts-and-models-of-ai-tools) 145.1k · [Prompt-Engineering-Guide](https://github.com/dair-ai/Prompt-Engineering-Guide) 80.7k · [system_prompts_leaks](https://github.com/asgeirtj/system_prompts_leaks) 74.6k（共 21 项） | — |
| **K4** 生态导航 | —（源文档以「代表+吸收」为主，无独立定义段） | 作为持续追踪生态的入口。 | [awesome-llm-apps](https://github.com/Shubhamsaboo/awesome-llm-apps) 145.7k · [awesome-mcp-servers](https://github.com/punkpeye/awesome-mcp-servers) 98.5k · [Prompt-Engineering-Guide](https://github.com/dair-ai/Prompt-Engineering-Guide) 80.7k · [awesome-claude-skills](https://github.com/ComposioHQ/awesome-claude-skills) 80.5k · [awesome-machine-learning](https://github.com/josephmisiti/awesome-machine-learning) 74.9k（共 38 项） | — |

<a id="sec-selection"></a>
## ⚖ 选型与落地风险

> 本节由数据现算：分组与选型要点来自各分组说明，许可/算力/维护状态来自 GitHub API 实测值。**先按「推荐路径」定位到组，再按「风险」筛掉不能用的。**

### 一、按分组的推荐路径

| 分组 | 条目 | 先看这些 | 选型要点 |
|---|---|---|---|
| AI 工程方法论：评测与提示词库 | 5 | awesome-chatgpt-prompts(178.5k) · Fabric(44.8k) | 「怎么把模型用好」这一层的方法论资产：模型评测平台与标准化评测 harness、提示词/安全测试工具、可复用的提示词模式库。对应《能力索引》**能力编号 A13 评测 harness、J4 模型竞技与智能路由、I2 漏洞扫描/红队、K3 提示词库**。 |
| 官方 Cookbook 与教材级配方 | 21 | models(77.6k) · openai-cookbook(77.5k) | 官方 Cookbook 跟模型版本更新，教材实现跟框架版本更新——两者都要看最后一次提交时间。 |
| 系统化课程与教程 | 29 | generative-ai-for-beginners(124.2k) · LLMs-from-scratch(109.9k) | 课程会过时，看最后一次提交；带 notebook 的课程更适合动手，文档站更适合速查。 |
| 提示词与系统提示词库 | 16 | system-prompts-and-models-of-ai-tools(145.1k) · Prompt-Engineering-Guide(80.7k) | 合集类仓库要**注意许可与来源合规**（部分为「泄露/整理」性质，仅供研究参考）。 |
| 生态导航与资源清单 | 29 | awesome-llm-apps(145.7k) · awesome-claude-skills(80.5k) | 清单解决「有哪些」不解决「怎么学」，别当学习路径用；清单类仓库的星标高不代表条目质量高，要看维护时间。 |

### 二、本方向的落地风险速览

- **许可**｜宽松 MIT/BSD/Apache **68** 条 · 弱著佐权 GPL/LGPL/MPL **3** 条 · AGPL（联网需开源） **1** 条 · 附条件/自定义 **14** 条 · 未声明（默认不可商用） **14** 条
- **算力**｜需 GPU / 加速卡：**9** 条（无卡环境先筛掉）
- **停更**｜停更 >180 天：**26** 条（选型前确认维护状态）

### 三、按硬约束筛出的候选集（可直接抄）

> 约束 = **许可 × 活跃度 × 算力**，三条同时满足才算「省心」。候选按星标排序，详情仍以各分组正文为准。

| 约束 | 命中 | 直接看这些 |
|---|---|---|
| 宽松许可（MIT / BSD / ISC / Apache-2.0）· 近半年有提交 · **免加速卡** | 43 | awesome-llm-apps(145.7k) · generative-ai-for-beginners(124.2k) · ML-For-Beginners(92.8k) · ai-agents-for-beginners(83.0k) · learn-claude-code(81.6k) · openai-cookbook(77.5k) · system_prompts_leaks(74.6k) · AI-For-Beginners(71.8k) 等 43 条 |
| 宽松许可 · **需要 GPU / 加速卡** | 8 | ai-engineering-from-scratch(83.1k) · promptfoo(27.7k) · examples(24.1k) · claude-quickstarts(22.5k) · recommenders(22.0k) · lm-evaluation-harness(14.5k) · OpenCompass(7.6k) · zero-to-ai(164) |
| 许可需先确认（未声明 / 附条件 / GPL / AGPL 等） | 20 | awesome-chatgpt-prompts(178.5k) · system-prompts-and-models-of-ai-tools(145.1k) · LLMs-from-scratch(109.9k) · hello-agents(89.8k) · models(77.6k) · awesome-machine-learning(74.9k) · awesome-claude-code(58.8k) · CL4R1T4S(54.1k) 等 20 条 |

> 本方向按 **5 个二级分组**组织（依《方向覆盖体检》建议新增）：**AI 工程方法论：评测与提示词库**（5） · **官方 Cookbook 与教材级配方**（21） · **系统化课程与教程**（29） · **提示词与系统提示词库**（16） · **生态导航与资源清单**（29）

<a id="grp-method"></a>
## AI 工程方法论：评测与提示词库（5 项）

> 「怎么把模型用好」这一层的方法论资产：模型评测平台与标准化评测 harness、提示词/安全测试工具、可复用的提示词模式库。对应《能力索引》**能力编号 A13 评测 harness、J4 模型竞技与智能路由、I2 漏洞扫描/红队、K3 提示词库**。**注意**：本组按**用途**而非本体归组——评测与提示词材料统一收在 K 方向（学习与参考资源），其能力编号保持不变，能力点速查表不受影响。

### 1. awesome-chatgpt-prompts

- **仓库**：https://github.com/f/prompts.chat ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 178.5k（较 11-20 +755）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：改名→f/prompts.chat（原 f/awesome-chatgpt-prompts）
- **能力点**：K3 ｜ **归属**：K · 学习与参考资源
- **项目详情**：f.k.a. Awesome ChatGPT Prompts. Share, discover, and collect prompts from the community. Free and open source — self-host for your organization with complete privacy.
- **核心能力特点**：能力拆解：K3 提示库｜吸收路径：—
- **开发环境**：Node.js + npm/pnpm（npm 包 prompts.chat-v2） ｜ **版本要求**：Node.js 24.x（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：`@auth/prisma-adapter@^2.11.1`、`@aws-sdk/client-s3@^3.948.0`、`@hookform/resolvers@^5.2.2`、`@mdx-js/loader@^3.1.1`、`@mdx-js/react@^3.1.1`、`@modelcontextprotocol/sdk@^1.24.3`、`@monaco-editor/react@^4.7.0`、`@next/mdx@^16.1.1`、`@prisma/client@^6.19.0`、`@radix-ui/react-alert-dialog@^1.1.15`、`ink`、`ink-text-input`（✅实测（npm dependencies） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 app、db、postgres_data）；README 佐证：❤️ <a href="https://huggingface.co/datasets/fka/prompts.chat">Most liked dataset</a> on Hugging Face<br> ｜ PROMPTS.md（https://raw.githubusercontent.com/f/prompts.chat/main/PROMPTS.md） | Hugging Face Dataset（https://huggingface.co/datasets/fka/prompts.chat） |；npm 包 prompts.chat 0.1.1；README 佐证：❤️ <a href="https://huggingface.co/datasets/fka/prompts.chat">Most liked dataset</a> on Hugging Face<br> ｜ PROMPTS.md（https://raw.githubusercontent.com/f/prompts.chat/main/PROMPTS.md） | Hugging Face Dataset（https://huggingface.co/datasets/fka/prompts.chat） |（✅README + ✅实测（npm） + ✅实测（仓库 compose 文件））

### 2. Fabric

- **仓库**：https://github.com/danielmiessler/Fabric ｜ **许可**：MIT ｜ **星标**：⭐ 44.8k
- **最近更新**：2026-11-25（24 天前，活跃）
- **状态**：活跃
- **能力点**：K3 ｜ **归属**：K · 学习与参考资源
- **项目详情**：Fabric is an open-source framework for augmenting humans using AI. It provides a modular system for solving specific problems using a crowdsourced set of AI prompts that can be used anywhere.
- **核心能力特点**：能力拆解：K3 提示词模式库 + 命令行提示工具（把提示词做成可复用「pattern」）｜吸收路径：🅰
- **开发环境**：go modules ｜ **版本要求**：Go ≥1.26.10（✅实测（仓库 go.mod））
- **运行环境 · 系统平台**：Linux、Windows、macOS、容器化（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + 📘文档）
- **运行环境 · 依赖项**：`streamlit`、`pandas`、`matplotlib`、`seaborn`、`numpy`、`python-dotenv`、`pyperclip`、`github.com/Azure/azure-sdk-for-go/sdk/azidentity`、`github.com/anthropics/anthropic-sdk-go/v2`、`github.com/atotto/clipboard`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 alpine:${ALPINE_VERSION}）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：<sup>Available for macOS, Linux and Windows</sup> ｜ macOS (Homebrew)（#macos-homebrew）；README 佐证：<sup>Available for macOS, Linux and Windows</sup> ｜ macOS (Homebrew)（#macos-homebrew）（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 3. promptfoo

- **仓库**：https://github.com/promptfoo/promptfoo ｜ **许可**：MIT ｜ **星标**：⭐ 27.7k（较 11-20 +220）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：A13 I2 ｜ **归属**：K · 学习与参考资源
- **项目详情**：Test your prompts, agents, and RAGs. Red teaming/pentesting/vulnerability scanning for AI. Compare performance of GPT, Claude, Gemini, DeepSeek, and more. Simple declarative configs with command line and CI/CD integration. Used by OpenAI and Anthropic.
- **核心能力特点**：能力拆解：A13/I2｜吸收路径：🅰
- **开发环境**：Node.js + npm/pnpm（npm 包 promptfoo） ｜ **版本要求**：Node.js ^22.22.2 || ^24.15.0 || >=26（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：Linux、Windows、CUDA/ROCm（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：`@anthropic-ai/sdk@1.8.0`、`@apidevtools/json-schema-ref-parser@^16.0.5`、`@hono/node-server@2.1.8`、`@inquirer/checkbox@^5.2.8`、`@inquirer/confirm@^6.3.5`、`@inquirer/core@^12.0.6`、`@inquirer/editor@^5.3.6`、`@inquirer/input@^5.1.9`、`@inquirer/search@^4.3.6`、`@inquirer/select@^5.2.8`、`ai`、`ws`（✅实测（npm dependencies） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 promptfoo_cache、promptfoo_dev、promptfoo_npm_global）；README 佐证：npm install -g promptfoo ｜ Also available via brew install promptfoo and pip install promptfoo. Or use npx promptfoo@latest to run any command without installing.；npm 包 promptfoo 0.126.0；需配置 API Key/环境变量；README 佐证：npm install -g promptfoo ｜ Also available via brew install promptfoo and pip install promptfoo. Or use npx promptfoo@latest to run any command without installing.（✅README + ✅实测（npm） + ✅实测（仓库 compose 文件） + 📘文档）

### 4. lm-evaluation-harness

- **仓库**：https://github.com/EleutherAI/lm-evaluation-harness ｜ **许可**：MIT ｜ **星标**：⭐ 14.5k（较 11-20 +35）
- **最近更新**：2026-11-04（45 天前）
- **状态**：活跃
- **能力点**：A13 J4 ｜ **归属**：K · 学习与参考资源
- **项目详情**：A framework for few-shot evaluation of language models.
- **核心能力特点**：能力拆解：A13/J4 模型评测；模型竞技与智能路由：标准化 few-shot 评测 harness｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.10（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、CUDA/ROCm（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`authors`、`classifiers`、`license`、`datasets`、`numpy`、`evaluate`、`jinja2`、`pytablewriter`、`rouge-score`、`sacrebleu`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：Speedups and new modeling libraries supported, including: faster data-parallel HF model usage, vLLM support, MPS support with HuggingFace, and more ｜ Support for fast and memory-efficient inference with vLLM（https://github.com/vllm-project/vllm）.；README 佐证：Speedups and new modeling libraries supported, including: faster data-parallel HF model usage, vLLM support, MPS support with HuggingFace, and more ｜ Support for fast and memory-efficient inference with vLLM（https://github.com/vllm-project/vllm）.（✅README）

### 5. OpenCompass

- **仓库**：https://github.com/open-compass/OpenCompass ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 7.6k（较 11-20 +41）
- **最近更新**：2026-11-24（25 天前，活跃）
- **状态**：活跃
- **能力点**：A13 J4 ｜ **归属**：K · 学习与参考资源
- **项目详情**：OpenCompass is an LLM evaluation platform, supporting a wide range of models from OpenAI, Anthropic, Gemini, Qwen, GLM, DeepSeek, etc, across 100+ datasets covering knowledge, reasoning, coding, science, language, long-context, and safety.
- **核心能力特点**：能力拆解：A13/J4 司南；模型竞技与智能路由：多维基准评测平台 + 榜单｜吸收路径：🅰🇨🇳
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：>=3.9.0；依赖约束 pyext==0.7、Python>=3.11（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、Windows、CUDA/ROCm（✅实测（CI 工作流） + ✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`antlr4-python3-runtime`、`ipykernel`、`ipython`、`json5`、`jupyter`、`jupyter_client`、`jupytext`、`lightgbm`、`networkx`、`scikit-image`、`accelerate`、`datasets`（✅实测（PyPI requires_dist） + ✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：We highly recommend using conda to manage your Python environment. OpenCompass supports ｜ Python 3.12 for regular and full installations. If your evaluation depends on code execution；PyPI 官方包 opencompass 0.5.5（pip/uv 安装）；README 佐证：We highly recommend using conda to manage your Python environment. OpenCompass supports ｜ Python 3.12 for regular and full installations. If your evaluation depends on code execution（✅README + ✅实测（PyPI））

<a id="grp-cookbook"></a>
## 官方 Cookbook 与教材级配方（21 项）

> 「照着跑通」的一层：模型厂商的官方 Cookbook、经典教材的完整实现（动手学深度学习 / 机器学习实战）。对应《能力索引》**能力编号 K1 官方 Cookbook**。**选型要点**：官方 Cookbook 跟模型版本更新，教材实现跟框架版本更新——两者都要看最后一次提交时间。

### 1. models

- **仓库**：https://github.com/tensorflow/models ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 77.6k
- **最近更新**：2026-12-03（16 天前，活跃）
- **状态**：活跃
- **能力点**：J3 K1 ｜ **归属**：K · 学习与参考资源
- **项目详情**：Models and examples built with TensorFlow
- **核心能力特点**：能力拆解：K1 官方 Cookbook（代码配方库）：官方模型园：按官方、研究、社区三层收纳参考实现与训练脚本，附训练循环工具库，可作工程范式样板。 / J3 深度学习基础框架 / 算子｜吸收路径：🔖选型参考
- **开发环境**：无可运行环境（资源/文档仓库） ｜ **版本要求**：未检出（资源清单与教程基准类：资源清单/教程/基准/数据包，无运行环境（不需安装与部署）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：资源清单与教程基准类）
- **运行环境 · 系统平台**：Linux、Windows（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：If you are using in a Windows environment, you may need to use the following command with PowerShell:；README 佐证：If you are using in a Windows environment, you may need to use the following command with PowerShell:（✅README）

### 2. openai-cookbook

- **仓库**：https://github.com/openai/openai-cookbook ｜ **许可**：MIT ｜ **星标**：⭐ 77.5k（较 11-20 +259）
- **最近更新**：2026-11-25（24 天前，活跃）
- **状态**：活跃
- **能力点**：K1 ｜ **归属**：K · 学习与参考资源
- **项目详情**：Examples and guides for using the OpenAI API
- **核心能力特点**：能力拆解：K1｜吸收路径：🅳
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Windows（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker Compose 编排（含 default、etcd、minio、standalone、vector-db）（✅实测（仓库 compose 文件））

### 3. claude-code-best-practice

- **仓库**：https://github.com/shanraisshan/claude-code-best-practice ｜ **许可**：MIT ｜ **星标**：⭐ 69.8k
- **最近更新**：2026-12-13（6 天前，活跃）
- **状态**：活跃
- **能力点**：F12 K1 ｜ **归属**：K · 学习与参考资源
- **项目详情**：from vibe coding to agentic engineering - practice makes claude perfect
- **核心能力特点**：能力拆解：K1 官方 Cookbook（代码配方库）：Claude Code 最佳实践配方库：梳理 Skills、Plugins、Settings、Memory、检查点、会话恢复等特性的位置与用法，总结 Command→Agent→Skill 编排模式与 Research→Plan→Execute→Review→Ship 工作流 / F12 技能包/插件生态｜吸收路径：🔖选型参考
- **开发环境**：无可运行环境（资源/文档仓库） ｜ **版本要求**：未检出（资源清单与教程基准类：资源清单/教程/基准/数据包，无运行环境（不需安装与部署）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：资源清单与教程基准类）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 4. anthropic-cookbook

- **仓库**：https://github.com/anthropics/claude-cookbooks ｜ **许可**：MIT ｜ **星标**：⭐ 55.3k（较 11-20 +411）
- **最近更新**：2026-11-20（29 天前，活跃）
- **状态**：改名→anthropics/claude-cookbooks（原 anthropics/anthropic-cookbook）
- **能力点**：K1 ｜ **归属**：K · 学习与参考资源
- **项目详情**：A collection of notebooks/recipes showcasing some fun and effective ways of using Claude.
- **核心能力特点**：能力拆解：K1｜吸收路径：🅳
- **开发环境**：pip / uv / conda（Python 包），构建后端 hatchling ｜ **版本要求**：>=3.11,<3.13（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`anthropic`、`claude-agent-sdk`、`ipykernel`、`notebook`、`numpy`、`pandas`、`jupyter`、`rich`、`python-dotenv`、`voyageai`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：To make the most of the examples in this cookbook, you'll need a Claude API key (sign up for free here（https://www.anthropic.com）).；需配置 API Key/环境变量；README 佐证：To make the most of the examples in this cookbook, you'll need a Claude API key (sign up for free here（https://www.anthropic.com）).（✅README + 📘文档）

### 5. financial-services

- **仓库**：https://github.com/anthropics/financial-services ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 41.8k
- **最近更新**：2026-11-30（19 天前，活跃）
- **状态**：活跃
- **能力点**：F12 K1 ｜ **归属**：K · 学习与参考资源
- **项目详情**：K1 官方 Cookbook（代码配方库）：金融业务参考实现：把投行、行研、私募与财富管理的常见流程拆成代理、技能与数据连接器，可装成插件或托管部署。 / F12 技能包/插件生态
- **核心能力特点**：能力拆解：K1 官方 Cookbook（代码配方库）：金融业务参考实现：把投行、行研、私募与财富管理的常见流程拆成代理、技能与数据连接器，可装成插件或托管部署。 / F12 技能包/插件生态｜吸收路径：🅳读源码
- **开发环境**：无可运行环境（资源/文档仓库） ｜ **版本要求**：未检出（资源清单与教程基准类：资源清单/教程/基准/数据包，无运行环境（不需安装与部署）；实证信号：CI 只声明运行平台，未给版本矩阵、依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：资源清单与教程基准类）
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`fastapi`、`uvicorn`、`PyJWT`、`openpyxl`、`requests`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：export ANTHROPIC_API_KEY=sk-ant-... ｜ MCP access may require a subscription or API key from the provider.；需配置 API Key/环境变量；README 佐证：export ANTHROPIC_API_KEY=sk-ant-... ｜ MCP access may require a subscription or API key from the provider.（✅README + 📘文档）

### 6. google-research

- **仓库**：https://github.com/google-research/google-research ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 39.7k
- **最近更新**：2026-12-11（8 天前，活跃）
- **状态**：活跃
- **能力点**：K1 ｜ **归属**：K · 学习与参考资源
- **项目详情**：Google Research
- **核心能力特点**：能力拆解：K1 官方 Cookbook（代码配方库）：Google Research 官方代码发布总仓：数百个研究方向的论文配套实现与数据集（Apache-2.0/CC BY 4.0），按子目录组织可单独下载，适合按主题检索官方参考实现｜吸收路径：🅳读源码
- **开发环境**：无可运行环境（资源/文档仓库） ｜ **版本要求**：未检出（资源清单与教程基准类：资源清单/教程/基准/数据包，无运行环境（不需安装与部署）；实证信号：依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：资源清单与教程基准类）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：`cvxopt`、`cvxpy`、`cvxpy-base`、`numpy`、`pandas`、`python`、`scipy`、`scs`、`absl-py`、`aiohttp`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 7. 12-factor-agents

- **仓库**：https://github.com/humanlayer/12-factor-agents ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 27.7k
- **最近更新**：2025-09-21（454 天前，停更风险）
- **状态**：停更454天
- **能力点**：K1 ｜ **归属**：K · 学习与参考资源
- **项目详情**：What are the principles we can use to build LLM-powered software that is actually good enough to put in the hands of production customers?
- **核心能力特点**：能力拆解：K1 官方 Cookbook（代码配方库）：构建可靠 LLM 应用的 12 条原则指南：自然语言→工具调用、自持上下文窗口、工具即结构化输出、执行态与业务态统一、暂停恢复、出错压缩回上下文、无状态 reducer 等生产级 Agent 工程方法论（⚠️ 2025-09 后停更）｜吸收路径：🔖选型参考
- **开发环境**：Node.js + npm / pnpm / bun ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：Kubernetes（📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：We ignored all our own advice and built a framework for running distributed agents in kubernetes（https://github.com/humanlayer/kubechain）；README 佐证：We ignored all our own advice and built a framework for running distributed agents in kubernetes（https://github.com/humanlayer/kubechain）（✅README）

### 8. examples

- **仓库**：https://github.com/pytorch/examples ｜ **许可**：BSD-3-Clause ｜ **星标**：⭐ 24.1k
- **最近更新**：2025-09-01（474 天前，停更风险）
- **状态**：停更474天
- **能力点**：K1 ｜ **归属**：K · 学习与参考资源
- **项目详情**：A set of examples around pytorch in Vision, Text, Reinforcement Learning, etc.
- **核心能力特点**：能力拆解：K1 官方 Cookbook（代码配方库）：PyTorch 官方示例集：每个示例短小独立，覆盖视觉、文本、强化学习与分布式训练，适合当最小可运行样板。（⚠️ 2025-09 后停更）｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.9–3.10（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、CUDA/ROCm（✅实测（CI 工作流） + ✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`torch`、`torchvision`、`lmdb`、`transformers`、`datasets`、`tqdm`、`protobuf`、`SentencePiece`、`nlp`、`numpy`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：For a general model hub: https://pytorch.org/hub/ or https://huggingface.co/models；README 佐证：For a general model hub: https://pytorch.org/hub/ or https://huggingface.co/models（✅README）

### 9. claude-quickstarts

- **仓库**：https://github.com/anthropics/claude-quickstarts ｜ **许可**：MIT ｜ **星标**：⭐ 22.5k
- **最近更新**：2026-12-10（9 天前，活跃）
- **状态**：活跃
- **能力点**：K1 ｜ **归属**：K · 学习与参考资源
- **项目详情**：A collection of projects designed to help developers quickly get started with building deployable applications using the Claude API
- **核心能力特点**：能力拆解：K1 官方 Cookbook（代码配方库）：Anthropic 官方 Claude API 快速上手项目集：客服 Agent、金融分析、Computer Use 与 Browser Use 参考实现、双代理自主编码、PR 评审 crew 等可运行样板，含 computer/browser toolset 最小驱动示例｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.12–3.14（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、CUDA/ROCm（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：`claude-code-sdk`、`anthropic`、`websockets`、`typing_extensions`、`streamlit`、`jsonschema`、`boto3`、`google-auth`、`playwright`、`pillow`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 browser-use）；README 佐证：To use these quickstarts, you'll need an Claude API key. If you don't have one yet, you can sign up for free at console.anthropic.com（https://console.anthropic.com）. ｜ 4. Set up your Claude API key as an environment variable；需配置 API Key/环境变量；README 佐证：To use these quickstarts, you'll need an Claude API key. If you don't have one yet, you can sign up for free at console.anthropic.com（https://console.anthropic.com）. ｜ 4. Set up your Claude API key as an environment variable（✅README + ✅实测（仓库 compose 文件） + 📘文档）

### 10. Dive-into-DL-PyTorch

- **仓库**：https://github.com/ShusenTang/Dive-into-DL-PyTorch ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 19.5k
- **最近更新**：2021-10-14（1892 天前，停更风险）
- **状态**：停更1892天
- **能力点**：K1 ｜ **归属**：K · 学习与参考资源
- **项目详情**：本项目将《动手学深度学习》(Dive into Deep Learning)原书中的MXNet实现改为PyTorch实现。
- **核心能力特点**：能力拆解：K1 官方 Cookbook/教材：《动手学深度学习》PyTorch 完整实现（中文社区维护）｜吸收路径：🅳读源码
- **开发环境**：无可运行环境（资源/文档仓库） ｜ **版本要求**：未检出（资源清单与教程基准类：资源清单/教程/基准/数据包，无运行环境（不需安装与部署）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：资源清单与教程基准类）
- **运行环境 · 系统平台**：Linux（✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 node:alpine）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）（✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 11. llama-cookbook

- **仓库**：https://github.com/meta-llama/llama-cookbook ｜ **许可**：MIT ｜ **星标**：⭐ 18.6k
- **最近更新**：2026-05-19（214 天前，停更风险）
- **状态**：停更214天
- **能力点**：K1 ｜ **归属**：K · 学习与参考资源
- **项目详情**：Welcome to the Llama Cookbook! This is your go to guide for Building with Llama: Getting started with Inference, Fine-Tuning, RAG. We also show you how to solve end to end problems using Llama model f
- **核心能力特点**：能力拆解：K1 官方 Cookbook：Llama 官方配方库（RAG / 微调 / Agent 实战）｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（PyPI 包 `llama-cookbook`） ｜ **版本要求**：>=3.8（✅实测（PyPI requires_python））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`black`、`markupsafe`、`pyyaml`、`torch`、`transformers`、`typing-extensions`、`unstructured`（✅实测（PyPI requires_dist））
- **运行环境 · 部署要求**：PyPI 官方包 llama-cookbook 0.0.5.post1（pip/uv 安装）（✅实测（PyPI））

### 12. gemini-fullstack-langgraph-quickstart

- **仓库**：https://github.com/google-gemini/gemini-fullstack-langgraph-quickstart ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 18.4k
- **最近更新**：2026-06-14（188 天前，停更风险）
- **状态**：停更188天
- **能力点**：F10 K1 ｜ **归属**：K · 学习与参考资源
- **项目详情**：Get started with building Fullstack Agents using Gemini 2.5 and LangGraph
- **核心能力特点**：能力拆解：K1 官方 Cookbook（代码配方库）：Gemini 全栈 LangGraph 深度研究 Agent 样板：React 前端+FastAPI 后端，动态生成检索词→Google 搜索→反思找知识缺口→迭代补查→带引用作答的完整回路，附 CLI 示例与热重载开发配置 / F10 科研全流程辅助｜吸收路径：🅳读源码
- **开发环境**：无可运行环境（资源/文档仓库） ｜ **版本要求**：未检出（资源清单与教程基准类：资源清单/教程/基准/数据包，无运行环境（不需安装与部署）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：资源清单与教程基准类）
- **运行环境 · 系统平台**：桌面端（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 13. generative-ai

- **仓库**：https://github.com/GoogleCloudPlatform/generative-ai ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 18.1k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：K1 ｜ **归属**：K · 学习与参考资源
- **项目详情**：Sample code and notebooks for Generative AI on Google Cloud, with Gemini platform
- **核心能力特点**：能力拆解：K1 官方 Cookbook（代码配方库）：Google Cloud 生成式 AI 官方示例库：Gemini 入门 notebook、function calling、Agent Search、RAG 与 Grounding、Imagen/Veo/Chirp 多模态用例，覆盖 Vertex AI 部署运维全栈配方｜吸收路径：🔖选型参考
- **开发环境**：无可运行环境（资源/文档仓库） ｜ **版本要求**：未检出（资源清单与教程基准类：资源清单/教程/基准/数据包，无运行环境（不需安装与部署）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：资源清单与教程基准类）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 14. gemini-cookbook

- **仓库**：https://github.com/google-gemini/cookbook ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 18.0k（较 11-20 +22）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：K1 ｜ **归属**：K · 学习与参考资源
- **项目详情**：Examples and guides for using the Gemini API
- **核心能力特点**：能力拆解：K1｜吸收路径：🅳
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.11（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`google-api-python-client`、`google-generativeai`、`python-dotenv`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 weaviate）；README 佐证：2.  An API key (create one in Google AI Studio（https://aistudio.google.com/app/apikey）). ｜ These fully functional, end-to-end applications showcase the power of Gemini in real-world scenarios.；PyPI 官方包 cookbook 2.2.25（pip/uv 安装）；需配置 API Key/环境变量；README 佐证：2.  An API key (create one in Google AI Studio（https://aistudio.google.com/app/apikey）). ｜ These fully functional, end-to-end applications showcase the power of Gemini in real-world scenarios.（✅README + ✅实测（PyPI） + ✅实测（仓库 compose 文件） + 📘文档）

### 15. deeplearning-models

- **仓库**：https://github.com/rasbt/deeplearning-models ｜ **许可**：MIT ｜ **星标**：⭐ 17.6k
- **最近更新**：2026-09-26（84 天前）
- **状态**：活跃
- **能力点**：K1 ｜ **归属**：K · 学习与参考资源
- **项目详情**：A collection of various deep learning architectures, models, and tips
- **核心能力特点**：能力拆解：K1 官方 Cookbook（代码配方库）：深度学习架构实现集：MLP、AlexNet/VGG/ResNet/DenseNet、Transformer 微调、CORAL 序数回归等，每篇提供 PyTorch、PyTorch Lightning、TensorFlow 三套对照 notebook｜吸收路径：🅳读源码
- **开发环境**：无可运行环境（资源/文档仓库） ｜ **版本要求**：未检出（资源清单与教程基准类：资源清单/教程/基准/数据包，无运行环境（不需安装与部署）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：资源清单与教程基准类）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 16. ai-cookbook

- **仓库**：https://github.com/daveebbelaar/ai-cookbook ｜ **许可**：MIT ｜ **星标**：⭐ 4.7k
- **最近更新**：2026-09-21（89 天前）
- **状态**：活跃
- **能力点**：K1 K2 ｜ **归属**：K · 学习与参考资源
- **项目详情**：Examples and tutorials to help developers build AI systems
- **核心能力特点**：能力拆解：K1 官方 Cookbook（代码配方库）：AI 系统配方库：用可直接复制的代码片段与配套教程，演示如何搭建能在真实场景落地的 AI 系统，内容来自作者的工程与教学实践。 / K2 系统化课程｜吸收路径：🅰
- **开发环境**：无可运行环境（资源/文档仓库） ｜ **版本要求**：未检出（资源清单与教程基准类：资源清单/教程/基准/数据包，无运行环境（不需安装与部署）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：资源清单与教程基准类）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 17. d2l-pytorch

- **仓库**：https://github.com/dsgiitr/d2l-pytorch ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 4.4k
- **最近更新**：2024-07-25（877 天前，停更风险）
- **状态**：停更877天
- **能力点**：K1 ｜ **归属**：K · 学习与参考资源
- **项目详情**：This project reproduces the book Dive Into Deep Learning (https://d2l.ai/), adapting the code from MXNet into PyTorch.
- **核心能力特点**：能力拆解：K1 官方 Cookbook/教材：Dive into Deep Learning 的 PyTorch 复现｜吸收路径：🅳读源码
- **开发环境**：无可运行环境（资源/文档仓库） ｜ **版本要求**：未检出（资源清单与教程基准类：资源清单/教程/基准/数据包，无运行环境（不需安装与部署）；实证信号：依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：资源清单与教程基准类）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：`matplotlib`、`numpy`、`ConfigArgParse`、`torch`、`torchvision`、`tqdm`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 18. rag-cookbooks

- **仓库**：https://github.com/athina-ai/rag-cookbooks ｜ **许可**：MIT ｜ **星标**：⭐ 2.6k
- **最近更新**：2025-02-17（670 天前，停更风险）
- **状态**：停更670天
- **能力点**：K1 ｜ **归属**：K · 学习与参考资源
- **项目详情**：This repository contains various advanced techniques for Retrieval-Augmented Generation (RAG) systems.
- **核心能力特点**：能力拆解：K1 官方 Cookbook：RAG 进阶技巧配方集｜吸收路径：🅳读源码
- **开发环境**：无可运行环境（资源/文档仓库） ｜ **版本要求**：未检出（资源清单与教程基准类：资源清单/教程/基准/数据包，无运行环境（不需安装与部署）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：资源清单与教程基准类）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 19. Hands-on-Machine-Learning

- **仓库**：https://github.com/DeqianBai/Hands-on-Machine-Learning ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 1.6k
- **最近更新**：2022-10-03（1538 天前，停更风险）
- **状态**：停更1538天
- **能力点**：K1 ｜ **归属**：K · 学习与参考资源
- **项目详情**：A series of Jupyter notebooks with Chinese comment that walk you through the fundamentals of Machine Learning and Deep Learning in python using Scikit-Learn and TensorFlow.
- **核心能力特点**：能力拆解：K1 官方 Cookbook/教材：《机器学习实战》笔记与练习（中文详解）｜吸收路径：🅳读源码
- **开发环境**：无可运行环境（资源/文档仓库） ｜ **版本要求**：未检出（资源清单与教程基准类：资源清单/教程/基准/数据包，无运行环境（不需安装与部署）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：资源清单与教程基准类）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 20. e2b-cookbook

- **仓库**：https://github.com/e2b-dev/e2b-cookbook ｜ **许可**：未检出 ｜ **星标**：⭐ 1.4k
- **最近更新**：2026-12-08（11 天前，活跃）
- **状态**：活跃
- **能力点**：B5 K1 ｜ **归属**：K · 学习与参考资源
- **项目详情**：Examples of using E2B
- **核心能力特点**：能力拆解：K1 官方 Cookbook（代码配方库）：沙箱配方库：围绕 SDK 提供代码解释器、代理工作流与主流框架集成的示例代码和指南，演示在隔离沙箱中运行模型生成代码的接入方式。 / B5 代码沙箱执行｜吸收路径：🅰
- **开发环境**：无可运行环境（资源/文档仓库） ｜ **版本要求**：未检出（资源清单与教程基准类：资源清单/教程/基准/数据包，无运行环境（不需安装与部署）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：资源清单与教程基准类）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 21. d2l-tvm

- **仓库**：https://github.com/d2l-ai/d2l-tvm ｜ **许可**：未检出 ｜ **星标**：⭐ 650
- **最近更新**：2022-06-19（1644 天前，停更风险）
- **状态**：停更1644天
- **能力点**：K1 ｜ **归属**：K · 学习与参考资源
- **项目详情**：Dive into Deep Learning Compiler
- **核心能力特点**：能力拆解：K1 官方 Cookbook/教材：深度学习编译器方向的配套实现｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：>=3.5（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

<a id="grp-course"></a>
## 系统化课程与教程（29 项）

> 「系统学一遍」的一层：端到端课程与工程实践教程（fast.ai / MLOps / Agent 工程 / 从零手写 harness）。对应《能力索引》**能力编号 K2 系统化课程**。**选型要点**：课程会过时，看最后一次提交；带 notebook 的课程更适合动手，文档站更适合速查。

### 1. generative-ai-for-beginners

- **仓库**：https://github.com/microsoft/generative-ai-for-beginners ｜ **许可**：MIT ｜ **星标**：⭐ 124.2k（较 11-20 +383）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：K2 ｜ **归属**：K · 学习与参考资源
- **项目详情**：21 Lessons, Get Started Building with Generative AI
- **核心能力特点**：能力拆解：K2 课程｜吸收路径：🅳
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.10（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、ROS、Windows、macOS（✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`license`、`authors`、`classifiers`、`openai`、`python-dotenv`、`requests`、`tiktoken`、`ipywidgets`、`numpy`、`matplotlib`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：**Bash / macOS / Linux:** ｜ **CMD (Windows):**；README 佐证：**Bash / macOS / Linux:** ｜ **CMD (Windows):**（✅README）

### 2. LLMs-from-scratch

- **仓库**：https://github.com/rasbt/LLMs-from-scratch ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 109.9k
- **最近更新**：2026-12-10（9 天前，活跃）
- **状态**：活跃
- **能力点**：K2 ｜ **归属**：K · 学习与参考资源
- **项目详情**：Implement a ChatGPT-like LLM in PyTorch from scratch, step by step
- **核心能力特点**：能力拆解：K2 系统化课程：《Build a Large Language Model (From Scratch)》的配套官方代码库：仅用 PyTorch、不依赖任何 LLM 库，从零分步实现 GPT 类模型；章节覆盖文本数据处理、注意力机制、预训练，以及文本分类与指令微调，附录含 PyTorch 入门与 LoRA 微调。｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.10,<3.15（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：macOS、Linux、Windows（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`torch`、`and platform_machine`、`and python_version`、`,
  # Transformers v5 requires PyTorch`、`darwin`、`arm64`、`3.14`、`,`、`linux`、`win32`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 pytorch/pytorch:2.5.0-cuda12.4-cudnn9-runtime）；镜像含 CUDA 运行时；README 佐证：Memory-efficient Model Weight Loading（ch05/08_memory_efficient_weight_loading/memory-efficient-state-dict.ipynb）；README 佐证：Memory-efficient Model Weight Loading（ch05/08_memory_efficient_weight_loading/memory-efficient-state-dict.ipynb）（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 3. ML-For-Beginners

- **仓库**：https://github.com/microsoft/ML-For-Beginners ｜ **许可**：MIT ｜ **星标**：⭐ 92.8k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：K2 ｜ **归属**：K · 学习与参考资源
- **项目详情**：12 weeks, 26 lessons, 52 quizzes, classic Machine Learning for all
- **核心能力特点**：能力拆解：K2 系统化课程：微软经典机器学习入门课程：12 周 26 课以 Scikit-learn 为主、避开深度学习，每课含课前课后测验、讲义、作业与解决方案，围绕世界各地文化数据的项目式教学，50+ 语言翻译｜吸收路径：🔖选型参考
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.13（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、ROS（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 mcr.microsoft.com/devcontainers/python:3.15-bookworm）（✅实测（仓库 Dockerfile））

### 4. hello-agents

- **仓库**：https://github.com/datawhalechina/hello-agents ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 89.8k
- **最近更新**：2026-12-07（12 天前，活跃）
- **状态**：活跃
- **能力点**：K2 ｜ **归属**：K · 学习与参考资源
- **项目详情**：📚 《从零开始构建智能体》——从零开始的智能体原理与实践教程
- **核心能力特点**：能力拆解：K2 系统化课程：Datawhale《从零开始构建智能体》系统教程：16 章覆盖 ReAct/Plan-and-Solve/Reflection 范式、自研智能体框架、上下文工程、记忆检索、Agent 间协作协议、从 SFT 到 GRPO 的训练实战，附旅行助手、深度研究、赛博小镇案例｜吸收路径：🔖选型参考
- **开发环境**：无可运行环境（资源/文档仓库） ｜ **版本要求**：未检出（资源清单与教程基准类：资源清单/教程/基准/数据包，无运行环境（不需安装与部署）；实证信号：依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：资源清单与教程基准类）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：`hello-agents`、`jupyter`、`notebook`、`xlrd`、`python-dotenv`、`oracledb`、`openai`、`fastapi`、`uvicorn`、`python-multipart`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 fithealth）（✅实测（仓库 compose 文件））

### 5. llm-course

- **仓库**：https://github.com/mlabonne/llm-course ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 85.2k（较 11-20 +71）
- **最近更新**：2026-02-05（317 天前，停更风险）
- **状态**：停更317天
- **能力点**：K2 ｜ **归属**：K · 学习与参考资源
- **项目详情**：Course to get into Large Language Models (LLMs) with roadmaps and Colab notebooks.
- **核心能力特点**：能力拆解：K2 路线图｜吸收路径：🅳
- **开发环境**：无可运行环境（资源/文档仓库） ｜ **版本要求**：未检出（资源清单与教程基准类：资源清单/教程/基准/数据包，无运行环境（不需安装与部署）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：资源清单与教程基准类）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：CUDA/ROCm 加速环境（📘文档）
- **运行环境 · 部署要求**：README 佐证：🤗 <a href="https://huggingface.co/mlabonne">Hugging Face</a> • ｜ nanotron（https://github.com/huggingface/nanotron） by Hugging Face: Minimalistic LLM training codebase used to make SmolLM2（https://github.com/huggingface/smollm）.；README 佐证：🤗 <a href="https://huggingface.co/mlabonne">Hugging Face</a> • ｜ nanotron（https://github.com/huggingface/nanotron） by Hugging Face: Minimalistic LLM training codebase used to make SmolLM2（https://github.com/huggingface/smollm）.（✅README）

### 6. ai-engineering-from-scratch

- **仓库**：https://github.com/rohitg00/ai-engineering-from-scratch ｜ **许可**：MIT ｜ **星标**：⭐ 83.1k
- **最近更新**：2026-12-13（6 天前，活跃）
- **状态**：活跃
- **能力点**：K2 ｜ **归属**：K · 学习与参考资源
- **项目详情**：Learn AI Engineering! Learn it. Build it. Ship it for others.
- **核心能力特点**：能力拆解：K2 系统化课程：AI 工程从零学起开源课程：542 课 20 阶段覆盖模型内部机制、检索管线、Agent 运行时，先手写小版本再对照生产工具，附三个带本地评分器的阶段式项目，一条命令可把编码 Agent 变成导师｜吸收路径：🔖选型参考
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、CUDA/ROCm、Windows、浏览器/Web、Kubernetes（✅实测（CI 工作流） + ✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：CUDA/ROCm 加速环境（📘文档）
- **运行环境 · 部署要求**：README 佐证：Use Node.js 22.18+ and Python 3 for the grader. Implement JSONL parsing, parent validation, interval arithmetic, then an inspectable timeline. ｜ 03 | GPU Setup & Cloud（phases/00-setup-and-tooling/03-gpu-setup-and-cloud/） | Build | Python |；README 佐证：Use Node.js 22.18+ and Python 3 for the grader. Implement JSONL parsing, parent validation, interval arithmetic, then an inspectable timeline. ｜ 03 | GPU Setup & Cloud（phases/00-setup-and-tooling/03-gpu-setup-and-cloud/） | Build | Python |（✅README）

### 7. ai-agents-for-beginners

- **仓库**：https://github.com/microsoft/ai-agents-for-beginners ｜ **许可**：MIT ｜ **星标**：⭐ 83.0k
- **最近更新**：2026-12-13（6 天前，活跃）
- **状态**：活跃
- **能力点**：K2 ｜ **归属**：K · 学习与参考资源
- **项目详情**：18 Lessons to Get Started Building AI Agents
- **核心能力特点**：能力拆解：K2 系统化课程：微软 AI Agent 构建 18 课入门课程：每课配视频与 Python/.NET 代码样例，主讲 Microsoft Agent Framework 与 Foundry Agent Service，亦支持 MiniMax 等 OpenAI 兼容替代端点，从基础概念到托管部署｜吸收路径：🔖选型参考
- **开发环境**：无可运行环境（资源/文档仓库） ｜ **版本要求**：未检出（资源清单与教程基准类：资源清单/教程/基准/数据包，无运行环境（不需安装与部署）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：资源清单与教程基准类）
- **运行环境 · 系统平台**：Linux、ROS（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 mcr.microsoft.com/devcontainers/python:3.12）（✅实测（仓库 Dockerfile））

### 8. learn-claude-code

- **仓库**：https://github.com/shareAI-lab/learn-claude-code ｜ **许可**：MIT ｜ **星标**：⭐ 81.6k
- **最近更新**：2026-11-15（34 天前）
- **状态**：活跃
- **能力点**：A1 K2 ｜ **归属**：K · 学习与参考资源
- **项目详情**：Bash is all you need - A nano claude code–like 「agent harness」, built from 0 to 1
- **核心能力特点**：能力拆解：K2 系统化课程：从 0 到 1 手写迷你 Claude Code 式 Agent harness 的教学仓：提出模型+载体（harness）分工观，示范工具调用循环等最小实现，主打读源码理解编码 Agent 内核构造 / A1 工具调用循环｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.11（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、Windows（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`anthropic`、`python-dotenv`、`pyyaml`、S3（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：memory persistence ｜ new only | s03, s04, s09, s12, s14, s15, s16, s17 | Permission, Hooks, Memory, Cron, MCP, Integrated Harness, Workflow Runtime, Goal Loop |；README 佐证：memory persistence ｜ new only | s03, s04, s09, s12, s14, s15, s16, s17 | Permission, Hooks, Memory, Cron, MCP, Integrated Harness, Workflow Runtime, Goal Loop |（✅README）

### 9. AI-For-Beginners

- **仓库**：https://github.com/microsoft/AI-For-Beginners ｜ **许可**：MIT ｜ **星标**：⭐ 71.8k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：K2 ｜ **归属**：K · 学习与参考资源
- **项目详情**：12 Weeks, 24 Lessons, AI for All!
- **核心能力特点**：能力拆解：K2 系统化课程：微软人工智能入门课程：12 周 24 课覆盖知识表示、神经网络与深度学习、CNN/GAN、遗传算法与多代理系统及 AI 伦理，TensorFlow/PyTorch 双框架实验与测验｜吸收路径：🔖选型参考
- **开发环境**：无可运行环境（资源/文档仓库） ｜ **版本要求**：未检出（资源清单与教程基准类：资源清单/教程/基准/数据包，无运行环境（不需安装与部署）；实证信号：CI 只声明运行平台，未给版本矩阵、依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：资源清单与教程基准类）
- **运行环境 · 系统平台**：Linux、ROS、Windows、macOS（✅实测（CI 矩阵） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`gensim`、`gymnasium`、`imageio`、`importlib_resources`、`keras`、`nltk`、`pandas`、`pillow`、`pygame`、`pyarrow`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：**Bash / macOS / Linux:** ｜ **CMD (Windows):**；需配置 API Key/环境变量；README 佐证：**Bash / macOS / Linux:** ｜ **CMD (Windows):**（✅README + 📘文档）

### 10. labml.ai Deep Learning Paper Implementations

- **仓库**：https://github.com/labmlai/annotated_deep_learning_paper_implementations ｜ **许可**：MIT ｜ **星标**：⭐ 67.9k
- **最近更新**：2026-11-02（47 天前）
- **状态**：活跃
- **能力点**：K2 ｜ **归属**：K · 学习与参考资源
- **项目详情**：🧑‍🏫 60+ Implementations/tutorials of deep learning papers with side-by-side notes 📝; including transformers (original, xl, switch, feedback, vit, ...), optimizers (adam, adabelief, sophia, ...), gans(cyclegan, stylegan2, ...), 🎮 reinforcement learning (ppo, dqn), capsnet, distillation, ... 🧠
- **核心能力特点**：能力拆解：K2 系统化课程：60+ 篇深度学习论文的带旁注 PyTorch 实现：Transformer 变体、LoRA、扩散模型、GAN、强化学习、优化器、归一化层等逐篇边写边讲，以文学编程形式呈现，适合读实现理解论文｜吸收路径：🅳读源码
- **开发环境**：无可运行环境（资源/文档仓库） ｜ **版本要求**：未检出（资源清单与教程基准类：资源清单/教程/基准/数据包，无运行环境（不需安装与部署）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：资源清单与教程基准类）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 11. dive-into-llms

- **仓库**：https://github.com/Lordog/dive-into-llms ｜ **许可**：未检出 ｜ **星标**：⭐ 62.3k
- **最近更新**：2025-10-10（435 天前，停更风险）
- **状态**：停更435天
- **能力点**：K2 ｜ **归属**：K · 学习与参考资源
- **项目详情**：《动手学大模型Dive into LLMs》系列编程实践教程
- **核心能力特点**：能力拆解：K2 系统化课程：上海交大《动手学大模型》系列编程实践教程，覆盖微调部署、提示学习与思维链、知识编辑、蒸馏迷你模型、模型水印、越狱攻击、智能体安全等主题，附课件教程脚本，并联合华为昇腾推出全流程开发公益课程。（⚠️ 2025-10 后停更）｜吸收路径：🔖选型参考
- **开发环境**：无可运行环境（资源/文档仓库） ｜ **版本要求**：未检出（资源清单与教程基准类：资源清单/教程/基准/数据包，无运行环境（不需安装与部署）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：资源清单与教程基准类）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 12. claude-howto

- **仓库**：https://github.com/luongnv89/claude-howto ｜ **许可**：MIT ｜ **星标**：⭐ 48.0k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：K2 ｜ **归属**：K · 学习与参考资源
- **项目详情**：A visual, example-driven guide to Claude Code — from basic concepts to advanced agents, with copy-paste templates that bring immediate value.
- **核心能力特点**：能力拆解：K2 系统化课程：Claude Code 可视化教程：10 个进阶模块覆盖斜杠命令、CLAUDE.md、hooks、子代理、MCP 与插件，附可直接复制的配置模板、Mermaid 图解与自测问答，按 11-13 小时学习路径组织｜吸收路径：🔖选型参考
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.10–3.12；依赖约束 summary>02.（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`pytest`、`pytest-asyncio`、`pytest-cov`、`pre-commit`、`ruff`、`bandit`、`mypy`、`ebooklib`、`markdown`、`beautifulsoup4`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：The real power is in combining features. Learn to wire slash commands + memory + subagents + hooks into automated pipelines that handle code reviews, deployments, and documentation generation. ｜ 2 | Memory（02-memory/） | Beginner+ | 45 min |；README 佐证：The real power is in combining features. Learn to wire slash commands + memory + subagents + hooks into automated pipelines that handle code reviews, deployments, and documentation generation. ｜ 2 | Memory（02-memory/） | Beginner+ | 45 min |（✅README）

### 13. happy-llm

- **仓库**：https://github.com/datawhalechina/happy-llm ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 35.3k
- **最近更新**：2026-08-08（133 天前）
- **状态**：活跃
- **能力点**：J3 K1 K2 ｜ **归属**：K · 学习与参考资源
- **项目详情**：📚 从零开始构建大模型
- **核心能力特点**：能力拆解：K2 系统化课程：系统化大模型教程：从自然语言处理基础与 Transformer 讲起，逐步实现 LLaMA2、训练分词器、预训练与微调，并延伸到 RAG、Agent 与 Agentic 强化学习。 / K1 官方 Cookbook（代码配方库） / J3 深度学习基础框架 / 算子｜吸收路径：🅰
- **开发环境**：无可运行环境（资源/文档仓库） ｜ **版本要求**：未检出（资源清单与教程基准类：资源清单/教程/基准/数据包，无运行环境（不需安装与部署）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：资源清单与教程基准类）
- **运行环境 · 系统平台**：桌面端（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 14. llm-cookbook

- **仓库**：https://github.com/datawhalechina/llm-cookbook ｜ **许可**：未检出 ｜ **星标**：⭐ 25.0k
- **最近更新**：2026-12-07（12 天前，活跃）
- **状态**：活跃
- **能力点**：K1 K2 ｜ **归属**：K · 学习与参考资源
- **项目详情**：面向开发者的 LLM 入门教程，吴恩达大模型系列课程中文版
- **核心能力特点**：能力拆解：K2 系统化课程：中文大模型入门课程：把 11 门吴恩达系列课程筛选、翻译并复现成分级的必修与选修学习路径，覆盖提示工程、RAG 开发与模型微调，并提供在线阅读与 PDF。 / K1 官方 Cookbook（代码配方库）｜吸收路径：🅰
- **开发环境**：无可运行环境（资源/文档仓库） ｜ **版本要求**：未检出（资源清单与教程基准类：资源清单/教程/基准/数据包，无运行环境（不需安装与部署）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：资源清单与教程基准类）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 15. recommenders

- **仓库**：https://github.com/recommenders-team/recommenders ｜ **许可**：MIT ｜ **星标**：⭐ 22.0k
- **最近更新**：2026-12-12（7 天前，活跃）
- **状态**：活跃
- **能力点**：K2 ｜ **归属**：K · 学习与参考资源
- **项目详情**：Best Practices on Recommendation Systems
- **核心能力特点**：能力拆解：K2 系统化课程：推荐系统最佳实践库：数据准备、ALS/xDeepFM 等经典与深度模型、离线指标评估、超参调优、Azure 生产化五步全流程，附 Jupyter 示例笔记本与可 pip 安装的工具包｜吸收路径：🅰
- **开发环境**：pip / uv / conda（Python 包），构建后端 setuptools ｜ **版本要求**：>=3.6；依赖约束 numpy<2.0.0（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、Kubernetes、CUDA/ROCm、Windows、macOS（✅实测（CI 工作流） + ✅实测（CI 矩阵） + ✅实测（Docker 基础镜像） + ✅实测（GitHub topics） + 📘文档）
- **运行环境 · 依赖项**：`category-encoders>=2.6.0,<3`、`cornac>=2.3.0,<3`、`hyperopt>=0.2.7,<1`、`lightgbm>=4.0.0,<5`、`locust>=2.12.2,<3`、`memory-profiler>=0.61.0,<1`、`nltk>=3.8.1,<4`、`notebook>=6.5.5,<8`、`numpy<2.0.0`、`pandas>2.0.0,<3.0.0`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 ${COMPUTE}、buildpack-deps:24.04@sha256:6ddc88f2b2d1972421e7ed175f105b4d18785751fd896edd7f435922852e9673）；镜像含 CUDA 运行时；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：Recommenders is a project under the Linux Foundation of AI and Data（https://lfaidata.foundation/projects/）. ｜ For some of the practical scenarios where recommendation systems have been applied, see scenarios（scenarios）.；README 佐证：Recommenders is a project under the Linux Foundation of AI and Data（https://lfaidata.foundation/projects/）. ｜ For some of the practical scenarios where recommendation systems have been applied, see scenarios（scenarios）.（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 16. agents-towards-production

- **仓库**：https://github.com/NirDiamant/agents-towards-production ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 22.0k
- **最近更新**：2026-11-15（34 天前）
- **状态**：活跃
- **能力点**：K2 ｜ **归属**：K · 学习与参考资源
- **项目详情**：End-to-end, code-first tutorials for building production-grade GenAI agents. From prototype to enterprise deployment.
- **核心能力特点**：能力拆解：K2 系统化课程：面向生产级 Agent 的代码优先教程（35+ 篇）｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.11（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、容器化（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`requests`、`langchain`、`langchain-community`、`langgraph`、`openai`、`python-dotenv`、`pydantic`、`fastapi`、`uvicorn`、`aiohttp`、Redis、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：**28 production-grade tutorials** covering stateful workflows, vector memory, web search APIs, Docker deployment, security guardrails, GPU scaling, multi-agent coordination, and more. ｜ height="44" style="max-width:180px;" alt="LangChain - AI agent framework and workflow orchestration platform for building production-ready language model applications">；README 佐证：**28 production-grade tutorials** covering stateful workflows, vector memory, web search APIs, Docker deployment, security guardrails, GPU scaling, multi-agent coordination, and more. ｜ height="44" style="max-width:180px;" alt="LangChain - AI agent framework and workflow orchestration platform for building production-ready language model applications">（✅README）

### 17. datawhalechina/all-in-rag

- **仓库**：https://github.com/datawhalechina/all-in-rag ｜ **许可**：未声明 ｜ **星标**：⭐ 13.3k
- **最近更新**：2026-11-16（33 天前）
- **状态**：专项来源 RAG
- **能力点**：A13 K2 ｜ **归属**：K · 学习与参考资源
- **项目详情**：中文 RAG 技术全栈实战教程（含项目与部署章节）
- **核心能力特点**：团队扫盲与统一认路的中文教材；无许可⇒勿直接搬代码进商用仓库；能力拆解：K2/A13 中文 RAG 技术全栈实战教程（含项目与部署章节）｜吸收路径：🔖
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python >=3.10（✅实测（仓库 pyproject.toml requires-python））
- **运行环境 · 系统平台**：Linux（📘文档）
- **运行环境 · 依赖项**：`ragflow-sdk`、`python-dotenv`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker Compose 编排（含 default、etcd、minio、standalone）；README 佐证：具备基础的Linux命令行操作能力；README 佐证：具备基础的Linux命令行操作能力（✅README + ✅实测（仓库 compose 文件））

### 18. kimi-k3-in-c

- **仓库**：https://github.com/FareedKhan-dev/kimi-k3-in-c ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 13.3k
- **最近更新**：2026-11-16（33 天前）
- **状态**：活跃
- **能力点**：C5 K2 ｜ **归属**：K · 学习与参考资源
- **项目详情**：A 2.78-trillion-parameter Kimi K3 running inference on a single CPU in 8.24 GB of RAM. Portable C99: no BLAS, no framework, no GPU.
- **核心能力特点**：能力拆解：K2 系统化课程：极简C语言推理引擎：176KB代码流式加载万亿参数MoE检查点，专家不常驻、按4-bit直接计算，8GB内存单CPU可跑，各内存档位输出逐字节一致，从零实现教学范本 / C5 端侧推理｜吸收路径：🅳读源码
- **开发环境**：Make / CMake + C 编译器 ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 19. agents-course

- **仓库**：https://github.com/ed-donner/agents ｜ **许可**：MIT ｜ **星标**：⭐ 6.7k
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：K2 ｜ **归属**：K · 学习与参考资源
- **项目详情**：Repo for the Complete Agentic AI Engineering Course
- **核心能力特点**：能力拆解：K2 系统化课程：完整 Agentic AI 工程课程（含 harness 实战）｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：>=3.12（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux（✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：`agent-framework-core`、`agent-framework-openai`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 python:3.11-slim、python:3.12-slim-bookworm）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）（✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 20. fastai-course-v3

- **仓库**：https://github.com/fastai/course-v3 ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 4.9k
- **最近更新**：2024-05-21（942 天前，停更风险）
- **状态**：停更942天
- **能力点**：K2 ｜ **归属**：K · 学习与参考资源
- **项目详情**：The 3rd edition of course.fast.ai
- **核心能力特点**：能力拆解：K2 系统化课程：fast.ai 深度学习课程（第三版）｜吸收路径：🅳读源码
- **开发环境**：无可运行环境（资源/文档仓库） ｜ **版本要求**：未检出（资源清单与教程基准类：资源清单/教程/基准/数据包，无运行环境（不需安装与部署）；实证信号：依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：资源清单与教程基准类）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：`fastai`、`jupyter`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 21. bragai/bRAG-langchain

- **仓库**：https://github.com/bragai/bRAG-langchain ｜ **许可**：附条件许可 ｜ **星标**：⭐ 4.2k
- **最近更新**：2026-10-18（62 天前）
- **状态**：专项来源 RAG
- **能力点**：A13 K2 ｜ **归属**：K · 学习与参考资源
- **项目详情**：从零构建 RAG 应用的教程型仓库（含多向量库/多模型对比）
- **核心能力特点**：快速比对检索配置的可运行样例；能力拆解：K2/A13 从零构建 RAG 应用的教程型仓库（含多向量库/多模型对比）｜吸收路径：🔖
- **开发环境**：无可运行环境（资源/文档仓库） ｜ **版本要求**：未检出（资源清单与教程基准类：资源清单/教程/基准/数据包，无运行环境（不需安装与部署）；实证信号：依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：资源清单与教程基准类）
- **运行环境 · 系统平台**：Windows、macOS、Linux（📘文档）
- **运行环境 · 依赖项**：`ipykernel`、`ragatouille`、`python-dotenv`、`langchain`、`langchain-community`、`langchain-core`、`langchain-openai`、`langchain-pinecone`、`langchain-cohere`、`pydantic`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：**In-Memory Storage for Summaries:** Uses InMemoryByteStore for storing document summaries alongside parent documents, enabling efficient retrieval. ｜ Ensure **Python 3.11.11** (preferred) is installed on your system. Follow the platform-specific instructions below to install it if not already installed.；README 佐证：**In-Memory Storage for Summaries:** Uses InMemoryByteStore for storing document summaries alongside parent documents, enabling efficient retrieval. ｜ Ensure **Python 3.11.11** (preferred) is installed on your system. Follow the platform-specific instructions below to install it if not already installed.（✅README）

### 22. fastai-course22

- **仓库**：https://github.com/fastai/course22 ｜ **许可**：未检出 ｜ **星标**：⭐ 3.8k
- **最近更新**：2024-10-08（802 天前，停更风险）
- **状态**：停更802天
- **能力点**：K2 ｜ **归属**：K · 学习与参考资源
- **项目详情**：The fast.ai course notebooks
- **核心能力特点**：能力拆解：K2 系统化课程：fast.ai Practical Deep Learning 2022 课程笔记｜吸收路径：🅳读源码
- **开发环境**：无可运行环境（资源/文档仓库） ｜ **版本要求**：未检出（资源清单与教程基准类：资源清单/教程/基准/数据包，无运行环境（不需安装与部署）；实证信号：依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：资源清单与教程基准类）
- **运行环境 · 系统平台**：Linux（✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：`duckduckgo_search`、`fastai`、`fastkaggle`、`gradio`、`graphviz`、`ipywidgets`、`jupyterlab`、`kaggle`、`nbdev`、`plotly`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 mcr.microsoft.com/devcontainers/python:0-3.10）（✅实测（仓库 Dockerfile））

### 23. KalyanKS-NLP/rag-zero-to-hero-guide

- **仓库**：https://github.com/KalyanKS-NLP/rag-zero-to-hero-guide ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 1.5k
- **最近更新**：2025-03-29（630 天前，停更风险）
- **状态**：停更630天 ｜ 专项来源 RAG
- **能力点**：A13 K2 ｜ **归属**：K · 学习与参考资源
- **项目详情**：系统 RAG 教程（含向量概念、多查询、重排、微调）
- **核心能力特点**：新人上手主线；能力拆解：K2/A13 系统 RAG 教程（含向量概念、多查询、重排、微调）｜吸收路径：🔖
- **开发环境**：无可运行环境（资源/文档仓库） ｜ **版本要求**：未检出（资源清单与教程基准类：资源清单/教程/基准/数据包，无运行环境（不需安装与部署）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：资源清单与教程基准类）
- **运行环境 · 系统平台**：桌面端（🔶推断（按项目形态））
- **运行环境 · 依赖项**：Chroma（📘文档）
- **运行环境 · 部署要求**：README 佐证：Chroma | The AI-native open-source embedding database. The fastest way to build Python or JavaScript LLM apps with memory! | Link（https://github.com/chroma-core/chroma） | ｜ Agno | Build AI Agents with memory, knowledge, tools and reasoning. Chat with them using a beautiful Agent UI. | Link（https://github.com/agno-agi/agno） |；README 佐证：Chroma | The AI-native open-source embedding database. The fastest way to build Python or JavaScript LLM apps with memory! | Link（https://github.com/chroma-core/chroma） | ｜ Agno | Build AI Agents with memory, knowledge, tools and reasoning. Chat with them using a beautiful Agent UI. | Link（https://github.com/agno-agi/agno） |（✅README）

### 24. coding-agent-from-scratch-course

- **仓库**：https://github.com/itsdecodingai/building-a-coding-agent-from-scratch-course ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 1.3k
- **最近更新**：2026-10-24（56 天前）
- **状态**：活跃
- **能力点**：K2 ｜ **归属**：K · 学习与参考资源
- **项目详情**：Learn harness engineering by building Claude Code from scratch. Free, open-source course: 8 articles, 6 videos, 1 codebase.
- **核心能力特点**：能力拆解：K2 系统化课程：从零手写 Claude Code 的 harness 工程课｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包），构建后端 hatchling ｜ **版本要求**：>=3.12（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux、Windows（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`license`、`authors`、`keywords`、`classifiers`、`pydantic`、`pydantic-settings`、`python-dotenv`、`.env`、`click`、`rich`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：cp .env.example .env   # set LLM API key ｜ Why subagents are context engineering: scoped windows instead of one bloated context. (article 5（https://www.decodingai.com/p/subagents-are-context-engineering）)；需配置 API Key/环境变量；README 佐证：cp .env.example .env   # set LLM API key ｜ Why subagents are context engineering: scoped windows instead of one bloated context. (article 5（https://www.decodingai.com/p/subagents-are-context-engineering）)（✅README + 📘文档）

### 25. Agent_Memory_Techniques

- **仓库**：https://github.com/NirDiamant/Agent_Memory_Techniques ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 1.2k
- **最近更新**：2026-11-01（48 天前）
- **状态**：活跃
- **能力点**：A8 K2 ｜ **归属**：K · 学习与参考资源
- **项目详情**：Agent memory for LLMs: 30 runnable Jupyter notebooks covering conversation buffers, vector stores, knowledge graphs, episodic and semantic memory, MemGPT, Mem0, Letta, Zep, Graphiti, LoCoMo benchmarks, and production patterns.
- **核心能力特点**：能力拆解：K2 系统化课程：Agent 记忆技术教程库：30 个可运行 Jupyter Notebook 覆盖对话缓冲/向量库/知识图谱/情节与语义记忆/工作记忆及 MemGPT/Mem0/Letta/Zep/Graphiti 与 LoCoMo 基准。 / A8 长期记忆｜吸收路径：🅰
- **开发环境**：Jupyter / Python 内核 ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 26. ai-engineering-course

- **仓库**：https://github.com/amitshekhariitbhu/ai-engineering-course ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 795
- **最近更新**：2026-11-27（22 天前，活跃）
- **状态**：活跃
- **能力点**：K2 ｜ **归属**：K · 学习与参考资源
- **项目详情**：AI Engineering Course - A free and complete AI Engineering Course to learn AI Engineering step by step - from Machine Learning, Neural Networks, and Transformers to LLMs, Fine-Tuning, RAG, AI Agents,
- **核心能力特点**：能力拆解：K2 系统化课程：免费完整的 AI 工程课程｜吸收路径：🅳读源码
- **开发环境**：无可运行环境（资源/文档仓库） ｜ **版本要求**：未检出（资源清单与教程基准类：资源清单/教程/基准/数据包，无运行环境（不需安装与部署）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：资源清单与教程基准类）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 27. mlops-coding-course

- **仓库**：https://github.com/fmind/mlops-coding-course ｜ **许可**：CC-BY-4.0 ｜ **星标**：⭐ 749
- **最近更新**：2026-11-08（41 天前）
- **状态**：活跃
- **能力点**：K2 ｜ **归属**：K · 学习与参考资源
- **项目详情**：Learn how to create, develop, and maintain a state-of-the-art MLOps code base
- **核心能力特点**：能力拆解：K2 系统化课程：MLOps 编码实战课程｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：>=3.14（✅实测（仓库 pyproject.toml / setup.py））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`authors`、`license-files`、`keywords`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 28. mlops-guide

- **仓库**：https://github.com/mlops-guide/mlops-guide.github.io ｜ **许可**：未检出 ｜ **星标**：⭐ 326
- **最近更新**：2024-02-29（1024 天前，停更风险）
- **状态**：停更1024天
- **能力点**：K2 ｜ **归属**：K · 学习与参考资源
- **项目详情**：🛠 MLOps end-to-end guide and tutorial website, using IBM Watson, DVC, CML, Terraform, Github Actions and more.
- **核心能力特点**：能力拆解：K2 系统化课程：端到端 MLOps 指南（配套 IBM WatsonX）｜吸收路径：🅳读源码
- **开发环境**：Node.js + npm / pnpm ｜ **版本要求**：Python 3.x（✅实测（GitHub Actions 工作流版本矩阵））
- **运行环境 · 系统平台**：Linux、Unity（✅实测（CI 矩阵） + ✅实测（GitHub topics））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 29. zero-to-ai

- **仓库**：https://github.com/PavanMudigonda/zero-to-ai ｜ **许可**：MIT ｜ **星标**：⭐ 164
- **最近更新**：2026-11-01（48 天前）
- **状态**：活跃
- **能力点**：K2 ｜ **归属**：K · 学习与参考资源
- **项目详情**：Free AI/ML course with 950+ Jupyter notebooks — Python, deep learning, LLMs, RAG, agents, prompt engineering, fine-tuning, MLOps
- **核心能力特点**：能力拆解：K2 系统化课程：950+ Notebook 的从零到 AI 课程｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.11（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、CUDA/ROCm、Windows、macOS、浏览器/Web（✅实测（CI 工作流） + ✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`python`、`jupyter`、`jupyterlab`、`ipykernel`、`notebook`、`ipywidgets`、`nbconvert`、`nbformat`、`numpy`、`pandas`、`scipy`、`sympy`（✅实测（仓库 environment.yml） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：**Tokenization & Embeddings** | tiktoken, SentencePiece, OpenAI, HuggingFace | 20+ | ｜ **No laptop or low-spec laptop?** Run notebooks in the browser on zero-to-ai.dev（https://zero-to-ai.dev/）. Works on Chromebooks and phones. No GPU. No install.；README 佐证：**Tokenization & Embeddings** | tiktoken, SentencePiece, OpenAI, HuggingFace | 20+ | ｜ **No laptop or low-spec laptop?** Run notebooks in the browser on zero-to-ai.dev（https://zero-to-ai.dev/）. Works on Chromebooks and phones. No GPU. No install.（✅README）

<a id="grp-prompt"></a>
## 提示词与系统提示词库（16 项）

> 「抄一段就能用」的一层：提示词库、系统提示词合集、注入样例与提示词模式库。对应《能力索引》**能力编号 K3 提示词库**。**选型要点**：合集类仓库要**注意许可与来源合规**（部分为「泄露/整理」性质，仅供研究参考）。

### 1. system-prompts-and-models-of-ai-tools

- **仓库**：https://github.com/x1xhlol/system-prompts-and-models-of-ai-tools ｜ **许可**：GPL-3.0 ｜ **星标**：⭐ 145.1k
- **最近更新**：2026-10-12（68 天前）
- **状态**：活跃
- **能力点**：K3 ｜ **归属**：K · 学习与参考资源
- **项目详情**：FULL Augment Code, Claude Code, Cluely, CodeBuddy, Comet, Cursor, Devin AI, Junie, Kiro, Leap.new, Lovable, Manus, NotionAI, Orchids.app, Perplexity, Poke, Qoder, Replit, Same.dev, Trae, Traycer AI, VSCode Agent, Warp.dev, Windsurf, Xcode, Z.ai Code, Dia & v0. (And other Open Sourced) System Prompts, Internal Tools & A…
- **核心能力特点**：能力拆解：K3 提示词库：主流 AI 编码与聊天工具（Cursor、Devin、Lovable、Windsurf、Claude Code 等）的系统提示词与内部工具说明泄露合集，按产品分目录持续更新，是研究官方提示词工程范式的最大公开语料库。｜吸收路径：🔖选型参考
- **开发环境**：无可运行环境（资源/文档仓库） ｜ **版本要求**：未检出（资源清单与教程基准类：资源清单/教程/基准/数据包，无运行环境（不需安装与部署）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：资源清单与教程基准类）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 2. Prompt-Engineering-Guide

- **仓库**：https://github.com/dair-ai/Prompt-Engineering-Guide ｜ **许可**：MIT ｜ **星标**：⭐ 80.7k
- **最近更新**：2026-03-11（283 天前，停更风险）
- **状态**：停更283天
- **能力点**：K2 K3 K4 ｜ **归属**：K · 学习与参考资源
- **项目详情**：🐙 Guides, papers, lessons, notebooks and resources for prompt engineering, context engineering, RAG, and AI Agents.
- **核心能力特点**：能力拆解：K3 提示词库：DAIR.AI 的提示工程指南：讲解零样本、少样本、思维链、ReAct、ToT 等提示技术，并按应用、模型、风险（对抗性提示、事实性、偏见）与论文等栏目汇集学习指南、讲座与工具资源，支持 13 种语言。 / K2 系统化课程 / K4 生态导航｜吸收路径：🔖选型参考
- **开发环境**：（仓库无语言元数据，以官方仓库声明为准） ｜ **版本要求**：依赖约束 Node>=18.0.0（✅README（依赖版本约束））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：1. Install Node >=18.0.0 ｜ 1. Install pnpm if not present in your system. Check here（https://pnpm.io/installation） for detailed instructions.；README 佐证：1. Install Node >=18.0.0 ｜ 1. Install pnpm if not present in your system. Check here（https://pnpm.io/installation） for detailed instructions.（✅README）

### 3. system_prompts_leaks

- **仓库**：https://github.com/asgeirtj/system_prompts_leaks ｜ **许可**：CC0-1.0 ｜ **星标**：⭐ 74.6k
- **最近更新**：2026-12-13（6 天前，活跃）
- **状态**：活跃
- **能力点**：K3 ｜ **归属**：K · 学习与参考资源
- **项目详情**：Leaked system prompts of ChatGPT, Claude, Gemini and more. The hidden system prompt of every popular chatbot, in full, every version since May 2025. Also Anthropic Claude Code, OpenAI Codex, Google Antigravity, xAI Grok, Meta Muse, Moonshot Kimi, Alibaba Qwen, Z.ai GLM ZCode, MiniMax, Cursor, Perplexity, DeepSeek and 3…
- **核心能力特点**：能力拆解：K3 提示词库：ChatGPT、Claude、Gemini、Grok、Kimi、Cursor 等 30+ 产品的完整泄露系统提示词存档，逐版本收录并每日更新，含编码 Agent、子代理与工具定义提示词，被多篇论文与媒体引用的一手语料库。｜吸收路径：🔖选型参考
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 4. CL4R1T4S

- **仓库**：https://github.com/elder-plinius/CL4R1T4S ｜ **许可**：AGPL-3.0 ｜ **星标**：⭐ 54.1k
- **最近更新**：2026-11-09（40 天前）
- **状态**：活跃
- **能力点**：K3 ｜ **归属**：K · 学习与参考资源
- **项目详情**：LEAKED SYSTEM PROMPTS FOR CHATGPT, CLAUDE, GEMINI, GROK, PERPLEXITY, CURSOR, LOVABLE, REPLIT, AND MORE! - AI SYSTEMS TRANSPARENCY FOR ALL! 👐
- **核心能力特点**：能力拆解：K3 提示词库：以透明化为名提取的各大 AI 模型与 Agent 系统提示词、行为准则与工具定义合集，覆盖 OpenAI、Google、Anthropic、xAI、Cursor、Devin 等，可对照研究各家隐藏提示词脚手架与安全策略设计。｜吸收路径：🔖选型参考
- **开发环境**：无可运行环境（资源/文档仓库） ｜ **版本要求**：未检出（资源清单与教程基准类：资源清单/教程/基准/数据包，无运行环境（不需安装与部署）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：资源清单与教程基准类）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 5. awesome-gpt-image-2

- **仓库**：https://github.com/freestylefly/awesome-gpt-image-2 ｜ **许可**：MIT ｜ **星标**：⭐ 36.6k
- **最近更新**：2026-12-07（12 天前，活跃）
- **状态**：活跃
- **能力点**：K3 ｜ **归属**：K · 学习与参考资源
- **项目详情**：Prompt as Code | GPT Image 2 / 2.5 提示词与案例库，530+ 个案例、20+ 套工业级模板与可复用 Skills，新增 2.5 同提示词对比专区，附完整提示词与生成记录，持续更新。
- **核心能力特点**：能力拆解：K3 提示词库：GPT Image 2 图像生成提示词案例库，500+ 逆向工程案例与 20+ 工业级模板，附完整提示词与生成记录，含 Prompt as Code 方法与可复用技能，配套在线画廊按风格场景筛选并复制提示词。｜吸收路径：🔖选型参考
- **开发环境**：无可运行环境（资源/文档仓库） ｜ **版本要求**：未检出（资源清单与教程基准类：资源清单/教程/基准/数据包，无运行环境（不需安装与部署）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：资源清单与教程基准类）
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：npm install -g gpt-image-2-style-library ｜ npm install -g @freestylefly/gpt-image-2-style-library --registry=https://npm.pkg.github.com；README 佐证：npm install -g gpt-image-2-style-library ｜ npm install -g @freestylefly/gpt-image-2-style-library --registry=https://npm.pkg.github.com（✅README）

### 6. Mr.-Ranedeer-AI-Tutor

- **仓库**：https://github.com/JushBJJ/Mr.-Ranedeer-AI-Tutor ｜ **许可**：未检出 ｜ **星标**：⭐ 29.5k
- **最近更新**：2025-09-30（445 天前，停更风险）
- **状态**：停更445天
- **能力点**：K3 ｜ **归属**：K · 学习与参考资源
- **项目详情**：A GPT-4 AI Tutor Prompt for customizable personalized learning experiences.
- **核心能力特点**：能力拆解：K3 提示词库：可定制个性化 AI 家教提示词范本，以深度、学习风格、沟通方式、语气、推理框架等配置项组合生成教学体验，含 /test、/plan 等命令系统与各版本 token 预算记录，是结构化人设提示词的经典案例。（⚠️ 2025-09 后停更）｜吸收路径：🔖选型参考
- **开发环境**：无可运行环境（资源/文档仓库） ｜ **版本要求**：未检出（资源清单与教程基准类：资源清单/教程/基准/数据包，无运行环境（不需安装与部署）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：资源清单与教程基准类）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 7. awesome-opus5-5-videos

- **仓库**：https://github.com/yihui-dev/awesome-opus5-5-videos ｜ **许可**：MIT ｜ **星标**：⭐ 17.6k
- **最近更新**：2026-10-13（67 天前）
- **状态**：活跃
- **能力点**：K3 ｜ **归属**：K · 学习与参考资源
- **项目详情**：A growing collection of viral videos made with Claude Opus 5.5 and the prompts behind them. Watch each original next to a live remake on Skillry. Updated regularly.
- **核心能力特点**：能力拆解：K3 提示词库：用 Claude Opus 5.5 让模型写代码生成动画视频的提示词合集，703 条提示词按动效、讲解、3D 场景、游戏交互分类，标注 Canvas、SVG、GSAP 等技术栈并附原视频与在线复刻对照，可复制复现创意编码效果。｜吸收路径：🔖选型参考
- **开发环境**：无可运行环境（资源/文档仓库） ｜ **版本要求**：未检出（资源清单与教程基准类：资源清单/教程/基准/数据包，无运行环境（不需安装与部署）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：资源清单与教程基准类）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 8. leaked-system-prompts

- **仓库**：https://github.com/jujumilk3/leaked-system-prompts ｜ **许可**：未检出 ｜ **星标**：⭐ 15.0k
- **最近更新**：2026-09-23（87 天前）
- **状态**：活跃
- **能力点**：K3 ｜ **归属**：K · 学习与参考资源
- **项目详情**：Collection of leaked system prompts
- **核心能力特点**：能力拆解：K3 提示词库：主流产品系统提示词合集（用于研究提示结构与边界）｜吸收路径：🅳读源码
- **开发环境**：无可运行环境（资源/文档仓库） ｜ **版本要求**：未检出（资源清单与教程基准类：资源清单/教程/基准/数据包，无运行环境（不需安装与部署）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：资源清单与教程基准类）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 9. chatgpt_system_prompt

- **仓库**：https://github.com/LouisShark/chatgpt_system_prompt ｜ **许可**：MIT ｜ **星标**：⭐ 10.9k
- **最近更新**：2026-11-09（40 天前）
- **状态**：活跃
- **能力点**：K3 ｜ **归属**：K · 学习与参考资源
- **项目详情**：A collection of GPT system prompts and various prompt injection/leaking knowledge.
- **核心能力特点**：能力拆解：K3 提示词库：GPT 系统提示词与提示注入样例合集｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`GitPython`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 10. awesome-ai-system-prompts

- **仓库**：https://github.com/dontriskit/awesome-ai-system-prompts ｜ **许可**：MIT ｜ **星标**：⭐ 6.3k
- **最近更新**：2026-09-29（81 天前）
- **状态**：活跃
- **能力点**：K3 ｜ **归属**：K · 学习与参考资源
- **项目详情**：🧠 Curated collection of system prompts for top AI tools. Perfect for AI agent builders and prompt engineers. Incuding: ChatGPT, Claude, Perplexity, Manus, Claude-Code, Loveable, v0, Grok, same new, wi
- **核心能力特点**：能力拆解：K3 提示词库：主流 AI 工具系统提示词精选集｜吸收路径：🅳读源码
- **开发环境**：无可运行环境（资源/文档仓库） ｜ **版本要求**：未检出（资源清单与教程基准类：资源清单/教程/基准/数据包，无运行环境（不需安装与部署）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：资源清单与教程基准类）
- **运行环境 · 系统平台**：Linux（📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：- Ubuntu 22.04 (linux/amd64), with internet access ｜ - Python 3.10.12...；README 佐证：- Ubuntu 22.04 (linux/amd64), with internet access ｜ - Python 3.10.12...（✅README）

### 11. TheBigPromptLibrary

- **仓库**：https://github.com/0xeb/TheBigPromptLibrary ｜ **许可**：MIT ｜ **星标**：⭐ 5.6k
- **最近更新**：2026-11-10（39 天前）
- **状态**：活跃
- **能力点**：K3 ｜ **归属**：K · 学习与参考资源
- **项目详情**：A collection of prompts, system prompts and LLM instructions
- **核心能力特点**：能力拆解：K3 提示词库：大规模提示词 / 系统提示词 / LLM 指令合集｜吸收路径：🅳读源码
- **开发环境**：无可运行环境（资源/文档仓库） ｜ **版本要求**：未检出（资源清单与教程基准类：资源清单/教程/基准/数据包，无运行环境（不需安装与部署）；实证信号：依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：资源清单与教程基准类）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：`GitPython`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 12. GPTS-Prompt-Collection

- **仓库**：https://github.com/B3o/GPTS-Prompt-Collection ｜ **许可**：MIT ｜ **星标**：⭐ 1.8k
- **最近更新**：2025-12-24（360 天前，停更风险）
- **状态**：停更360天
- **能力点**：K3 ｜ **归属**：K · 学习与参考资源
- **项目详情**：收集GPTS的prompt / Collect the prompt of GPTS
- **核心能力特点**：能力拆解：K3 提示词库：GPTS 提示词收集（中文）｜吸收路径：🅳读源码
- **开发环境**：无可运行环境（资源/文档仓库） ｜ **版本要求**：未检出（资源清单与教程基准类：资源清单/教程/基准/数据包，无运行环境（不需安装与部署）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：资源清单与教程基准类）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 13. cline-prompts

- **仓库**：https://github.com/cline/prompts ｜ **许可**：未检出 ｜ **星标**：⭐ 1.2k
- **最近更新**：2026-02-27（295 天前，停更风险）
- **状态**：停更295天
- **能力点**：K3 ｜ **归属**：K · 学习与参考资源
- **项目详情**：Library of prompts from the Cline community
- **核心能力特点**：能力拆解：K3 提示词库：Cline 社区沉淀的提示词库｜吸收路径：🅳读源码
- **开发环境**：无可运行环境（资源/文档仓库） ｜ **版本要求**：未检出（资源清单与教程基准类：资源清单/教程/基准/数据包，无运行环境（不需安装与部署）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：资源清单与教程基准类）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：PyPI 官方包 prompts 0.0.1（pip/uv 安装）（✅实测（PyPI））

### 14. prompt-layer-library

- **仓库**：https://github.com/MagnivOrg/prompt-layer-library ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 791
- **最近更新**：2026-10-29（51 天前）
- **状态**：活跃
- **能力点**：K3 ｜ **归属**：K · 学习与参考资源
- **项目详情**：🍰 PromptLayer - Maintain a log of your prompts and OpenAI API requests. Track, debug, and replay old completions.
- **核心能力特点**：能力拆解：K3 提示词库：PromptLayer 的提示词管理与版本库｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.11；依赖约束 int=0（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：pip install promptlayer ｜ pip install "promptlayer[openai-agents]"；需配置 API Key/环境变量；README 佐证：pip install promptlayer ｜ pip install "promptlayer[openai-agents]"（✅README + 📘文档）

### 15. awesome-system-prompts

- **仓库**：https://github.com/EliFuzz/awesome-system-prompts ｜ **许可**：GPL-3.0 ｜ **星标**：⭐ 290
- **最近更新**：2026-03-06（288 天前，停更风险）
- **状态**：停更288天
- **能力点**：K3 ｜ **归属**：K · 学习与参考资源
- **项目详情**：A collection of system prompts and tool definitions from various AI coding agents: Augment Code, Claude Code, Cluely, Cursor, Devin AI, Kiro, Perplexity, VSCode Agent, Gemini, Codex, OpenAI
- **核心能力特点**：能力拆解：K3 提示词库：系统提示词与工具定义合集｜吸收路径：🅳读源码
- **开发环境**：Node.js + npm/pnpm（npm 包 prompt-labs） ｜ **版本要求**：Node.js >=18.0（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`@docusaurus/core@3.9.1`、`@docusaurus/preset-classic@3.9.1`、`@mdx-js/react@^3.1.1`、`clsx@^2.1.1`、`prism-react-renderer@^2.4.1`、`react@^19.2.0`、`react-dom@^19.2.0`、`@docusaurus/theme-search-algolia@3.9.1`、`raw-loader@4.0.2`、`@docusaurus/module-type-aliases`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：Prompt 2025-11-01（leaks/anthropic/archived/2025-11-01_prompt_memory.md） ｜ Memory Tool（leaks/anthropic/archived/2025-07-20_tools_memory.js）；README 佐证：Prompt 2025-11-01（leaks/anthropic/archived/2025-11-01_prompt_memory.md） ｜ Memory Tool（leaks/anthropic/archived/2025-07-20_tools_memory.js）（✅README）

### 16. System-Prompt-Library

- **仓库**：https://github.com/ncwilson78/System-Prompt-Library ｜ **许可**：MIT ｜ **星标**：⭐ 267
- **最近更新**：2024-12-18（731 天前，停更风险）
- **状态**：停更731天
- **能力点**：K3 ｜ **归属**：K · 学习与参考资源
- **项目详情**：A library of shared system prompts for creating customized educational GPT agents.
- **核心能力特点**：能力拆解：K3 提示词库：共享系统提示词库（可复用的角色设定）｜吸收路径：🅳读源码
- **开发环境**：无可运行环境（资源/文档仓库） ｜ **版本要求**：未检出（资源清单与教程基准类：资源清单/教程/基准/数据包，无运行环境（不需安装与部署）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：资源清单与教程基准类）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

<a id="grp-nav"></a>
## 生态导航与资源清单（29 项）

> 「先看看有什么」的一层：awesome 清单、生态导航与论文配套清单。对应《能力索引》**能力编号 K4 生态导航**。**选型要点**：清单解决「有哪些」不解决「怎么学」，别当学习路径用；清单类仓库的星标高不代表条目质量高，要看维护时间。

### 1. awesome-llm-apps

- **仓库**：https://github.com/Shubhamsaboo/awesome-llm-apps ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 145.7k（较 11-20 +619）
- **最近更新**：2026-11-18（31 天前）
- **状态**：专项来源 RAG
- **能力点**：K4 ｜ **归属**：K · 学习与参考资源
- **项目详情**：100+ Agent/RAG 应用合集（含可运行代码）
- **核心能力特点**：找"这类需求一般怎么做"的参考实现；能力拆解：K4 可运行 LLM 应用合集（最大实战库）｜吸收路径：🅳
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.11（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：`streamlit`、`openai`、`duckduckgo-search`、`typing-extensions`、`agno`、`composio-agno`、`composio_core`、`composio`、`google-search-results`、`agno>`、`asyncpg>`、`boto3>`（✅实测（仓库 package.json dependencies） + ✅实测（仓库 pyproject.toml） + ✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 python:3.12-slim-bookworm）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：pip install -r requirements.txt ｜ Single-file agents that run with just an API key - a great place to start.*；需配置 API Key/环境变量；README 佐证：pip install -r requirements.txt ｜ Single-file agents that run with just an API key - a great place to start.*（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile） + 📘文档）

### 2. awesome-claude-skills

- **仓库**：https://github.com/ComposioHQ/awesome-claude-skills ｜ **许可**：未检出 ｜ **星标**：⭐ 80.5k
- **最近更新**：2026-09-18（92 天前）
- **状态**：活跃
- **能力点**：K4 ｜ **归属**：K · 学习与参考资源
- **项目详情**：A curated list of awesome Claude Skills, resources, and tools for customizing Claude AI workflows
- **核心能力特点**：能力拆解：K4 生态导航：Claude Skills / 工具与资源精选清单（8 万⭐）｜吸收路径：🅳读源码
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：CI 只声明运行平台，未给版本矩阵、依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Linux、命令行工具（✅实测（CI 矩阵） + ✅实测（GitHub topics））
- **运行环境 · 依赖项**：`pillow`、`imageio`、`imageio-ffmpeg`、`numpy`、`anthropic`、`mcp`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：Paste your API key when asked. (Get a free key at dashboard.composio.dev（https://dashboard.composio.dev/login?utm_source=Github&utm_content=AwesomeSkills）) ｜ Meeting Insights Analyzer（./meeting-insights-analyzer/） - Analyzes meeting transcripts to uncover behavioral patterns including conflict avoidance, speaking ratios, filler words, and leadership style.；需配置 API Key/环境变量；README 佐证：Paste your API key when asked. (Get a free key at dashboard.composio.dev（https://dashboard.composio.dev/login?utm_source=Github&utm_content=AwesomeSkills）) ｜ Meeting Insights Analyzer（./meeting-insights-analyzer/） - Analyzes meeting transcripts to uncover behavioral patterns including conflict avoidance, speaking ratios, filler words, and leadership style.（✅README + 📘文档）

### 3. awesome-machine-learning

- **仓库**：https://github.com/josephmisiti/awesome-machine-learning ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 74.9k
- **最近更新**：2026-11-27（22 天前，活跃）
- **状态**：活跃
- **能力点**：K4 ｜ **归属**：K · 学习与参考资源
- **项目详情**：A curated list of awesome Machine Learning frameworks, libraries and software.
- **核心能力特点**：能力拆解：K4 生态导航：机器学习框架与工具总清单（7 万⭐）｜吸收路径：🅳读源码
- **开发环境**：无可运行环境（资源/文档仓库） ｜ **版本要求**：未检出（资源清单与教程基准类：资源清单/教程/基准/数据包，无运行环境（不需安装与部署）；实证信号：依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：资源清单与教程基准类）
- **运行环境 · 系统平台**：Windows、macOS、Linux、Android、CUDA/ROCm（📘文档）
- **运行环境 · 依赖项**：`pyquery`、`urllib3`、`codecs`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：Darknet（https://github.com/pjreddie/darknet） - Darknet is an open source neural network framework written in C and CUDA. It is fast, easy to install, and supports CPU and GPU computation. ｜ onnx-c（https://github.com/onnx/onnx-c） - A lightweight C library for ONNX model inference, optimized for performance and portability across platforms.；README 佐证：Darknet（https://github.com/pjreddie/darknet） - Darknet is an open source neural network framework written in C and CUDA. It is fast, easy to install, and supports CPU and GPU computation. ｜ onnx-c（https://github.com/onnx/onnx-c） - A lightweight C library for ONNX model inference, optimized for performance and portability across platforms.（✅README）

### 4. awesome-claude-code

- **仓库**：https://github.com/hesreallyhim/awesome-claude-code ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 58.8k（较 11-20 +438）
- **最近更新**：2026-11-26（23 天前，活跃）
- **状态**：活跃
- **能力点**：K4 ｜ **归属**：K · 学习与参考资源
- **项目详情**：A hand-picked collection of the finest of resources for the most awesome of agents, Claude Code, the undisputed champion of coding companions, from the unstoppable team at Anthropic PBC (no affiliation). A delectable showcase of top tier skills, ambidextrous agents, scintillating status lines, top notch developer tooli…
- **核心能力特点**：能力拆解：K4 导航｜吸收路径：—
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.11–3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`pytest`、`pytest-cov`、`ruff`、`mypy`、`types-PyYAML`、`types-requests`、`pre-commit`、`PyYAML`、`requests`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 5. awesome-openclaw-skills

- **仓库**：https://github.com/VoltAgent/awesome-openclaw-skills ｜ **许可**：MIT ｜ **星标**：⭐ 54.2k
- **最近更新**：2026-12-13（6 天前，活跃）
- **状态**：活跃
- **能力点**：F12 K4 ｜ **归属**：K · 学习与参考资源
- **项目详情**：The awesome collection of OpenClaw skills. 5,400+ skills filtered and categorized from the official OpenClaw Skills Registry.🦞
- **核心能力特点**：能力拆解：K4 生态导航：技能生态导航：从公开技能市场筛出数千个可用技能并按类目整理，附安装方式与过滤口径说明。 / F12 技能包/插件生态｜吸收路径：🔖选型参考
- **开发环境**：无可运行环境（资源/文档仓库） ｜ **版本要求**：未检出（资源清单与教程基准类：资源清单/教程/基准/数据包，无运行环境（不需安装与部署）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：资源清单与教程基准类）
- **运行环境 · 系统平台**：Linux、macOS、Android、iOS（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：SQLite、CUDA/ROCm 加速环境（📘文档）
- **运行环境 · 部署要求**：README 佐证：Search & Research（#search--research） (346) | iOS & macOS Development（#ios--macos-development） (29) | Security & Passwords（#security--passwords） (56) | ｜ active-maintenance（https://clawskills.sh/skills/xiaowenzhou-active-maintenance） - **Automated system health and memory metabolism for OpenClaw.**.；README 佐证：Search & Research（#search--research） (346) | iOS & macOS Development（#ios--macos-development） (29) | Security & Passwords（#security--passwords） (56) | ｜ active-maintenance（https://clawskills.sh/skills/xiaowenzhou-active-maintenance） - **Automated system health and memory metabolism for OpenClaw.**.（✅README）

### 6. wechat-miniapp-radar

- **仓库**：https://github.com/justjavac/wechat-miniapp-radar ｜ **许可**：GPL-3.0 ｜ **星标**：⭐ 51.1k
- **最近更新**：2026-11-11（38 天前）
- **状态**：活跃
- **能力点**：K4 ｜ **归属**：K · 学习与参考资源
- **项目详情**：:traffic_light:小程序雷达：AI 驱动的小程序技术选型、趋势追踪和迁移诊断工具
- **核心能力特点**：能力拆解：K4 生态导航：AI 驱动的微信小程序生态技术雷达，收录 237 个生态资源，提供方案对比、选型问答 Advisor、项目配置诊断 Doctor 与周报风险追踪，示范把 awesome 清单转为可筛选可对比技术雷达的做法。｜吸收路径：🔖选型参考
- **开发环境**：Node.js + npm/pnpm（npm 包 miniprogram-radar） ｜ **版本要求**：Node.js >=20（✅实测（仓库 package.json engines））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`@edgeone/pages-blob@^0.0.19`、`class-variance-authority@^0.7.1`、`clsx@^2.1.1`、`drizzle-orm@^0.45.2`、`lucide-react@^1.23.0`、`next@^16.2.11`、`postgres@^3.4.9`、`react@^19.2.7`、`react-dom@^19.2.7`、`tailwind-merge@^3.6.0`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 7. awesome-copilot

- **仓库**：https://github.com/github/awesome-copilot ｜ **许可**：MIT ｜ **星标**：⭐ 41.7k
- **最近更新**：2026-11-28（21 天前，活跃）
- **状态**：活跃
- **能力点**：F12 K4 ｜ **归属**：K · 学习与参考资源
- **项目详情**：Community-contributed instructions, agents, skills, and configurations to help you make the most of GitHub Copilot.
- **核心能力特点**：能力拆解：K4 生态导航：GitHub Copilot 的社区指令、Agent、技能与配置合集 / F12 技能包/插件生态｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵） + ✅实测（Docker 基础镜像））
- **运行环境 · 依赖项**：`js-yaml@^5.4.1`、`vfile@^6.0.3`、`vfile-matter@^5.0.1`、`@microsoft/vally`、`ajv`、`ajv-formats`、`all-contributors-cli`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 eclipse-temurin:25-jdk-noble、gcr.io/distroless/base-debian12:nonroot）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）（✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 8. 500-AI-Agents-Projects

- **仓库**：https://github.com/ashishpatel26/500-AI-Agents-Projects ｜ **许可**：MIT ｜ **星标**：⭐ 41.3k
- **最近更新**：2026-11-24（25 天前，活跃）
- **状态**：活跃
- **能力点**：K4 ｜ **归属**：K · 学习与参考资源
- **项目详情**：The 500 AI Agents Projects is a curated collection of AI agent use cases across various industries. It showcases practical applications and provides links to open-source projects for implementation, illustrating how AI agents are transforming sectors such as healthcare, finance, education, retail, and more.
- **核心能力特点**：能力拆解：K4 生态导航：500+ 个 AI Agent 项目与用例合集，按框架（LangGraph、CrewAI、AutoGen、Agno、LlamaIndex）与行业分类，附框架对比决策表与可直接运行的 agents/ 示例目录，适合选型与找参考实现。｜吸收路径：🔖选型参考
- **开发环境**：无可运行环境（资源/文档仓库） ｜ **版本要求**：未检出（资源清单与教程基准类：资源清单/教程/基准/数据包，无运行环境（不需安装与部署）；实证信号：CI 只声明运行平台，未给版本矩阵、依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：资源清单与教程基准类）
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：`langchain`、`langchain-core`、`langchain-openai`、`langchain-tavily`、`langgraph`、`python-dotenv`、`llama-index`、`llama-index-llms-openai`、`llama-index-embeddings-openai`、`langchain-community`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：pip install -r requirements.txt ｜ cp .env.example .env        # add your API key；需配置 API Key/环境变量；README 佐证：pip install -r requirements.txt ｜ cp .env.example .env        # add your API key（✅README + 📘文档）

### 9. awesome-cursorrules

- **仓库**：https://github.com/PatrickJS/awesome-cursorrules ｜ **许可**：CC0-1.0 ｜ **星标**：⭐ 41.2k
- **最近更新**：2026-05-30（203 天前，停更风险）
- **状态**：停更203天
- **能力点**：F12 K4 ｜ **归属**：K · 学习与参考资源
- **项目详情**：📄 Configuration files that enhance Cursor AI editor experience with custom rules and behaviors
- **核心能力特点**：能力拆解：K4 生态导航：编辑器规则合集：按框架与语言整理项目级规则文件，放进仓库即可约束代码风格与生成行为。 / F12 技能包/插件生态｜吸收路径：🔖选型参考
- **开发环境**：无可运行环境（资源/文档仓库） ｜ **版本要求**：未检出（资源清单与教程基准类：资源清单/教程/基准/数据包，无运行环境（不需安装与部署）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：资源清单与教程基准类）
- **运行环境 · 系统平台**：Linux、macOS、Kubernetes（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：Google ADK（https://github.com/PatrickJS/awesome-cursorrules/blob/main/rules/google-adk.mdc） - Google Agent Development Kit agents, tools, sessions, memory, artifacts, evaluation, and deployment. ｜ WordPress (macOS)（https://github.com/PatrickJS/awesome-cursorrules/blob/main/rules/cursorrules-cursor-ai-wordpress-draft-macos-prompt.mdc） - WordPress development on macOS.；README 佐证：Google ADK（https://github.com/PatrickJS/awesome-cursorrules/blob/main/rules/google-adk.mdc） - Google Agent Development Kit agents, tools, sessions, memory, artifacts, evaluation, and deployment. ｜ WordPress (macOS)（https://github.com/PatrickJS/awesome-cursorrules/blob/main/rules/cursorrules-cursor-ai-wordpress-draft-macos-prompt.mdc） - WordPress development on macOS.（✅README）

### 10. awesome-deepseek-integration

- **仓库**：https://github.com/deepseek-ai/awesome-deepseek-integration ｜ **许可**：CC0-1.0 ｜ **星标**：⭐ 40.2k
- **最近更新**：2026-11-13（36 天前）
- **状态**：活跃
- **能力点**：K4 ｜ **归属**：K · 学习与参考资源
- **项目详情**：Integrate the DeepSeek API into popular software
- **核心能力特点**：能力拆解：K4 生态导航：模型接入清单：汇总各类软件与服务对该模型接口的接入方式，可作生态集成与选型索引。｜吸收路径：🔖选型参考
- **开发环境**：无可运行环境（资源/文档仓库） ｜ **版本要求**：未检出（资源清单与教程基准类：资源清单/教程/基准/数据包，无运行环境（不需安装与部署）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：资源清单与教程基准类）
- **运行环境 · 系统平台**：Windows、macOS、Linux、Android、iOS（📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：Integrate the DeepSeek API into popular softwares. Access DeepSeek Open Platform（https://platform.deepseek.com/） to get an API key. ｜ <td> Chatbox is a desktop client for multiple cutting-edge LLM models, available on Windows, Mac and Linux. </td>；浏览器端使用；需配置 API Key/环境变量；README 佐证：Integrate the DeepSeek API into popular softwares. Access DeepSeek Open Platform（https://platform.deepseek.com/） to get an API key. ｜ <td> Chatbox is a desktop client for multiple cutting-edge LLM models, available on Windows, Mac and Linux. </td>（✅README + 📘文档）

### 11. 500-AI-Machine-learning-Deep-learning-Computer-vision-NLP-Projects-with-code

- **仓库**：https://github.com/ashishpatel26/500-AI-Machine-learning-Deep-learning-Computer-vision-NLP-Projects-with-code ｜ **许可**：未检出 ｜ **星标**：⭐ 38.1k
- **最近更新**：2026-09-26（84 天前）
- **状态**：活跃
- **能力点**：K4 ｜ **归属**：K · 学习与参考资源
- **项目详情**：500 AI Machine learning Deep learning Computer vision NLP Projects with code
- **核心能力特点**：能力拆解：K4 生态导航：500+ 机器学习、深度学习、计算机视觉与 NLP 项目链接清单，按主题编号列出带源码项目、数据集与学习资源，纯目录式无代码，适合找练手项目与教学素材。｜吸收路径：🔖选型参考
- **开发环境**：无可运行环境（资源/文档仓库） ｜ **版本要求**：未检出（资源清单与教程基准类：资源清单/教程/基准/数据包，无运行环境（不需安装与部署）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：资源清单与教程基准类）
- **运行环境 · 系统平台**：Linux、iOS（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：40    | 50 + Code ML Models (For iOS 11) Projects                    | 👆（https://github.com/likedan/Awesome-CoreML-Models）        | ｜ 52    | Awesome ML Demo Project with iOS                             | 👆（https://github.com/tucan9389/awesome-ml-demos-with-ios）  |；README 佐证：40    | 50 + Code ML Models (For iOS 11) Projects                    | 👆（https://github.com/likedan/Awesome-CoreML-Models）        | ｜ 52    | Awesome ML Demo Project with iOS                             | 👆（https://github.com/tucan9389/awesome-ml-demos-with-ios）  |（✅README）

### 12. awesome-agent-skills (VoltAgent)

- **仓库**：https://github.com/VoltAgent/awesome-agent-skills ｜ **许可**：MIT ｜ **星标**：⭐ 37.6k
- **最近更新**：2026-11-15（34 天前）
- **状态**：活跃
- **能力点**：F12 K4 ｜ **归属**：K · 学习与参考资源
- **项目详情**：A curated collection of 1000+ agent skills from official dev teams and the community, compatible with Claude Code, Codex, Gemini CLI, Cursor, and more.
- **核心能力特点**：能力拆解：K4 生态导航：1000+ 来自官方团队与社区的 Agent 技能精选 / F12 技能包/插件生态｜吸收路径：🅱
- **开发环境**：无可运行环境（资源/文档仓库） ｜ **版本要求**：未检出（资源清单与教程基准类：资源清单/教程/基准/数据包，无运行环境（不需安装与部署）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：资源清单与教程基准类）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 13. AI-Expert-Roadmap

- **仓库**：https://github.com/AMAI-GmbH/AI-Expert-Roadmap ｜ **许可**：MIT ｜ **星标**：⭐ 31.4k
- **最近更新**：2025-09-12（463 天前，停更风险）
- **状态**：停更463天
- **能力点**：K4 ｜ **归属**：K · 学习与参考资源
- **项目详情**：Roadmap to becoming an Artificial Intelligence Expert in 2022
- **核心能力特点**：能力拆解：K4 生态导航：AI 专家成长路线图，以交互图表给出数据科学、机器学习、深度学习、数据工程、大数据工程师各方向的技术学习路径与依赖顺序，用于个人方向规划与团队培训路径参考。（⚠️ 2025-09 后停更）｜吸收路径：🔖选型参考
- **开发环境**：无可运行环境（资源/文档仓库） ｜ **版本要求**：未检出（资源清单与教程基准类：资源清单/教程/基准/数据包，无运行环境（不需安装与部署）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：资源清单与教程基准类）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 14. awesome-ai-agents

- **仓库**：https://github.com/e2b-dev/awesome-ai-agents ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 31.3k
- **最近更新**：2026-12-05（14 天前，活跃）
- **状态**：活跃
- **能力点**：K4 ｜ **归属**：K · 学习与参考资源
- **项目详情**：A list of AI autonomous agents
- **核心能力特点**：能力拆解：K4 生态导航：AI 自主 Agent 项目清单，分开源项目与闭源公司两部分，每项附分类与简介，配套网页版可按类别与用例筛选，是追踪 Agent 生态的导航入口。｜吸收路径：🔖选型参考
- **开发环境**：无可运行环境（资源/文档仓库） ｜ **版本要求**：未检出（资源清单与教程基准类：资源清单/教程/基准/数据包，无运行环境（不需安装与部署）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：资源清单与教程基准类）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 15. awesome-generative-ai-guide

- **仓库**：https://github.com/aishwaryanr/awesome-generative-ai-guide ｜ **许可**：MIT ｜ **星标**：⭐ 30.6k
- **最近更新**：2026-11-02（47 天前）
- **状态**：活跃
- **能力点**：K4 ｜ **归属**：K · 学习与参考资源
- **项目详情**：A one stop repository for generative AI research updates, interview resources, notebooks and much more!
- **核心能力特点**：能力拆解：K4 生态导航：生成式 AI 学习资源中枢，按使用/构建/理解三条路径与入门到进阶级别组织课程、月度论文档案、面试题与代码笔记本，覆盖 RAG、Agent、评测、微调、护栏与 LLMOps 等主题。｜吸收路径：🔖选型参考
- **开发环境**：无可运行环境（资源/文档仓库） ｜ **版本要求**：未检出（资源清单与教程基准类：资源清单/教程/基准/数据包，无运行环境（不需安装与部署）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：资源清单与教程基准类）
- **运行环境 · 系统平台**：桌面端（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 16. awesome-ai-engineering

- **仓库**：https://github.com/dipakkr/awesome-ai-engineering ｜ **许可**：MIT ｜ **星标**：⭐ 22.6k
- **最近更新**：2026-10-21（59 天前）
- **状态**：活跃
- **能力点**：K4 ｜ **归属**：K · 学习与参考资源
- **项目详情**：🚀 A curated collection of AI engineering resources, roadmaps, tools, and projects covering LLMs, RAG, AI Agents, MCP, fine-tuning, evaluations, and production AI systems.
- **核心能力特点**：能力拆解：K4 生态导航：AI 工程资源与路线图清单｜吸收路径：🅳读源码
- **开发环境**：无可运行环境（资源/文档仓库） ｜ **版本要求**：未检出（资源清单与教程基准类：资源清单/教程/基准/数据包，无运行环境（不需安装与部署）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：资源清单与教程基准类）
- **运行环境 · 系统平台**：Linux（📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：A curated list of AI tools and platforms to enhance your productivity ｜ Midjourney（https://www.tooljunction.io/ai-tools/midjourney） - AI art generation platform；README 佐证：A curated list of AI tools and platforms to enhance your productivity ｜ Midjourney（https://www.tooljunction.io/ai-tools/midjourney） - AI art generation platform（✅README）

### 17. awesome-production-machine-learning

- **仓库**：https://github.com/EthicalML/awesome-production-machine-learning ｜ **许可**：MIT ｜ **星标**：⭐ 21.1k
- **最近更新**：2026-11-24（25 天前，活跃）
- **状态**：活跃
- **能力点**：K4 ｜ **归属**：K · 学习与参考资源
- **项目详情**：A curated list of awesome open source libraries to deploy, monitor, version and scale your machine learning
- **核心能力特点**：能力拆解：K4 生态导航：生产级机器学习开源库清单（部署/监控/治理）｜吸收路径：🅳读源码
- **开发环境**：无可运行环境（资源/文档仓库） ｜ **版本要求**：未检出（资源清单与教程基准类：资源清单/教程/基准/数据包，无运行环境（不需安装与部署）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：资源清单与教程基准类）
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：Additionally, we provide a search toolkit（https://huggingface.co/spaces/zhiminy/Awesome-Production-Machine-Learning-Search） that helps you quickly navigate through the toolchain.；README 佐证：Additionally, we provide a search toolkit（https://huggingface.co/spaces/zhiminy/Awesome-Production-Machine-Learning-Search） that helps you quickly navigate through the toolchain.（✅README）

### 18. Machine-Learning-Tutorials

- **仓库**：https://github.com/ujjwalkarn/Machine-Learning-Tutorials ｜ **许可**：CC0-1.0 ｜ **星标**：⭐ 18.4k
- **最近更新**：2024-06-12（920 天前，停更风险）
- **状态**：停更920天
- **能力点**：K4 ｜ **归属**：K · 学习与参考资源
- **项目详情**：machine learning and deep learning tutorials, articles and other resources
- **核心能力特点**：能力拆解：K4 生态导航：机器学习与深度学习教程索引｜吸收路径：🅳读源码
- **开发环境**：无可运行环境（资源/文档仓库） ｜ **版本要求**：未检出（资源清单与教程基准类：资源清单/教程/基准/数据包，无运行环境（不需安装与部署）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：资源清单与教程基准类）
- **运行环境 · 系统平台**：Android（📘文档）
- **运行环境 · 依赖项**：CUDA/ROCm 加速环境（📘文档）
- **运行环境 · 部署要求**：README 佐证：Simply Statistics（http://simplystatistics.org/） - A blog by three biostatistics professors ｜ Theano Introduction（http://www.wildml.com/2015/09/speeding-up-your-neural-network-with-theano-and-the-gpu/）；README 佐证：Simply Statistics（http://simplystatistics.org/） - A blog by three biostatistics professors ｜ Theano Introduction（http://www.wildml.com/2015/09/speeding-up-your-neural-network-with-theano-and-the-gpu/）（✅README）

### 19. awesome-gamedev-agent-skills

- **仓库**：https://github.com/gamedev-skills/awesome-gamedev-agent-skills ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 12.0k
- **最近更新**：2026-11-12（37 天前）
- **状态**：活跃
- **能力点**：F12 K4 ｜ **归属**：K · 学习与参考资源
- **项目详情**：Make games with your AI coding agent: 79 game-dev skills and a router for Godot, Unity, Unreal, Roblox, three.js, Phaser and 6 more engines. Checked on the real engines.
- **核心能力特点**：能力拆解：K4 生态导航：79 个游戏开发技能与 Godot / Unity 路由 / F12 技能包/插件生态｜吸收路径：🅱
- **开发环境**：pip / uv / conda（Python 包） ｜ **版本要求**：Python 3.10–3.12（✅实测（GitHub Actions 矩阵））
- **运行环境 · 系统平台**：Linux、浏览器/Web（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`Pillow`、CUDA/ROCm 加速环境（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：alt="Infistar: one API key for Claude, GPT, Gemini, Grok, DeepSeek and more"> ｜ specific tool (-a cursor, -a claude-code, -a gemini-cli, …). The CLI needs Node.js 22.20 or；需配置 API Key/环境变量；README 佐证：alt="Infistar: one API key for Claude, GPT, Gemini, Grok, DeepSeek and more"> ｜ specific tool (-a cursor, -a claude-code, -a gemini-cli, …). The CLI needs Node.js 22.20 or（✅README + 📘文档）

### 20. awesome-opencode

- **仓库**：https://github.com/awesome-opencode/awesome-opencode ｜ **许可**：CC0-1.0 ｜ **星标**：⭐ 11.1k
- **最近更新**：2026-11-13（36 天前）
- **状态**：活跃
- **能力点**：K4 ｜ **归属**：K · 学习与参考资源
- **项目详情**：A curated list of awesome plugins, themes, agents, projects, and resources for https://opencode.ai
- **核心能力特点**：能力拆解：K4 生态导航：OpenCode 插件 / 主题 / Agent / 项目清单｜吸收路径：🅳读源码
- **开发环境**：Node.js + npm / pnpm ｜ **版本要求**：Node.js 20（✅实测（GitHub Actions 工作流版本矩阵））
- **运行环境 · 系统平台**：Linux、Windows、macOS（✅实测（CI 矩阵） + 📘文档）
- **运行环境 · 依赖项**：`ajv@^8.17.1`、`ajv-formats@^3.0.1`、`glob@^11.0.0`、`js-yaml@^4.1.0`、SQLite（✅实测（仓库依赖清单） + 📘文档）
- **运行环境 · 部署要求**：README 佐证：<a href="https://github.com/aerovato/operator-memory">🔗 <b>View Repository</b></a> ｜ Gives the agent persistent, self-editable memory blocks inspired by Letta agents.；README 佐证：<a href="https://github.com/aerovato/operator-memory">🔗 <b>View Repository</b></a> ｜ Gives the agent persistent, self-editable memory blocks inspired by Letta agents.（✅README）

### 21. awesome-langchain

- **仓库**：https://github.com/kyrolabs/awesome-langchain ｜ **许可**：CC0-1.0 ｜ **星标**：⭐ 9.6k
- **最近更新**：2026-11-11（38 天前）
- **状态**：活跃
- **能力点**：K4 ｜ **归属**：K · 学习与参考资源
- **项目详情**：😎 Awesome list of tools and projects with the awesome LangChain framework
- **核心能力特点**：能力拆解：K4 生态导航：LangChain 生态工具与项目清单｜吸收路径：🅳读源码
- **开发环境**：无可运行环境（资源/文档仓库） ｜ **版本要求**：未检出（资源清单与教程基准类：资源清单/教程/基准/数据包，无运行环境（不需安装与部署）；实证信号：依赖清单不带版本约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：资源清单与教程基准类）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：`awesome-lint@^0.18.2`（✅实测（仓库依赖清单））
- **运行环境 · 部署要求**：README 佐证：Platforms（#platforms） ｜ Platforms；README 佐证：Platforms（#platforms） ｜ Chat Math Techniques（https://huggingface.co/spaces/JavaFXpert/gpt-math-techniques）: langchain chat with math techniques on Huggingface（✅README）

### 22. awesome-ai-tools

- **仓库**：https://github.com/mahseema/awesome-ai-tools ｜ **许可**：MIT ｜ **星标**：⭐ 6.6k
- **最近更新**：2025-12-31（353 天前，停更风险）
- **状态**：停更353天
- **能力点**：K4 ｜ **归属**：K · 学习与参考资源
- **项目详情**：A curated list of Artificial Intelligence Top Tools
- **核心能力特点**：能力拆解：K4 生态导航：AI 工具精选清单｜吸收路径：🅳读源码
- **开发环境**：（仓库无语言元数据，以官方仓库声明为准） ｜ **版本要求**：未检出（应用与平台型：成品应用/平台，有运行环境，但仓库未声明版本下限（安装多走系统包管理器或官方镜像，经同样五处来源核查均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：应用与平台型）
- **运行环境 · 系统平台**：Linux（📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：Stable Beluga（https://huggingface.co/stabilityai/StableBeluga1-Delta） - A finetuned LLamma 65B model ｜ Stable Beluga 2（https://huggingface.co/stabilityai/StableBeluga2） - A finetuned LLamma2 70B model；README 佐证：Stable Beluga（https://huggingface.co/stabilityai/StableBeluga1-Delta） - A finetuned LLamma 65B model ｜ Stable Beluga 2（https://huggingface.co/stabilityai/StableBeluga2） - A finetuned LLamma2 70B model（✅README）

### 23. awesome-hermes-agent

- **仓库**：https://github.com/0xNyk/awesome-hermes-agent ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 6.1k
- **最近更新**：2026-10-27（53 天前）
- **状态**：活跃
- **能力点**：F12 K4 ｜ **归属**：K · 学习与参考资源
- **项目详情**：Independent directory of useful skills, plugins, memory providers, tools, surfaces, and guides for Nous Research's open-source Hermes Agent.
- **核心能力特点**：能力拆解：K4 生态导航：Hermes 客户端的技能、插件、记忆提供者、工具与界面目录 / F12 技能包/插件生态｜吸收路径：🅱
- **开发环境**：无可运行环境（资源/文档仓库） ｜ **版本要求**：未检出（资源清单与教程基准类：资源清单/教程/基准/数据包，无运行环境（不需安装与部署）；实证信号：CI 只声明运行平台，未给版本矩阵、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：资源清单与教程基准类）
- **运行环境 · 系统平台**：Linux（✅实测（CI 矩阵））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：0xNyk's independent open-source directory for the optional skills, plugins, memory ｜ Memory Providers（#memory-providers）；README 佐证：0xNyk's independent open-source directory for the optional skills, plugins, memory ｜ Memory Providers（#memory-providers）（✅README）

### 24. awesome-harness-engineering

- **仓库**：https://github.com/ai-boost/awesome-harness-engineering ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 5.3k
- **最近更新**：2026-11-28（21 天前，活跃）
- **状态**：活跃
- **能力点**：K4 ｜ **归属**：K · 学习与参考资源
- **项目详情**：Awesome list for AI agent harness engineering: tools, patterns, evals, memory, MCP, permissions, observability, and orchestration.
- **核心能力特点**：能力拆解：K4 生态导航：AI Agent harness 工程实践清单（工具、模式、评测、记忆、MCP 与插件）｜吸收路径：🅱
- **开发环境**：无可运行环境（资源/文档仓库） ｜ **版本要求**：未检出（资源清单与教程基准类：资源清单/教程/基准/数据包，无运行环境（不需安装与部署）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：资源清单与教程基准类）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）

### 25. awesome-claude-code-toolkit

- **仓库**：https://github.com/rohitg00/awesome-claude-code-toolkit ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 2.9k
- **最近更新**：2026-05-12（221 天前，停更风险）
- **状态**：停更221天
- **能力点**：F12 K4 ｜ **归属**：K · 学习与参考资源
- **项目详情**：The most comprehensive toolkit for Claude Code -- 135 agents, 35 curated skills, 42 commands, 176+ plugins, 20 hooks, 15 rules, 7 templates, 14 MCP configs, 26 companion apps, 52 ecosystem entries, an
- **核心能力特点**：能力拆解：K4 生态导航：Claude Code 工具包（135 个 Agent、35 项技能与 42 条命令）/ F12 技能包/插件生态｜吸收路径：🅱
- **开发环境**：Node.js + npm / pnpm ｜ **版本要求**：未检出（库与引擎型：可编程库/引擎，有运行环境，但仓库未声明版本下限（经逐条核查：版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站五处来源均无版本声明）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：库与引擎型）
- **运行环境 · 系统平台**：macOS、Android、iOS、容器化、Kubernetes（📘文档）
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：Docker 镜像构建（基础镜像 <build-image>、<runtime-image>）；Docker 镜像含 ENTRYPOINT（可直接 docker run 启动）；README 佐证：android-developer（plugins/android-developer/） | Android and Kotlin development with Jetpack Compose | ｜ claude-sounds（https://github.com/culminationAI/claude-sounds） | Audio feedback for Claude Code hooks — 10 events, 21 sounds, random rotation. macOS (afplay). |；README 佐证：android-developer（plugins/android-developer/） | Android and Kotlin development with Jetpack Compose | ｜ claude-sounds（https://github.com/culminationAI/claude-sounds） | Audio feedback for Claude Code hooks — 10 events, 21 sounds, random rotation. macOS (afplay). |（✅README + ✅实测（Dockerfile） + ✅实测（仓库 Dockerfile））

### 26. awesome-claude-plugins

- **仓库**：https://github.com/composio-community/awesome-claude-plugins ｜ **许可**：未检出 ｜ **星标**：⭐ 2.0k
- **最近更新**：2026-11-05（44 天前）
- **状态**：活跃
- **能力点**：F12 K4 ｜ **归属**：K · 学习与参考资源
- **项目详情**：A curated list of Plugins that let you extend Claude Code with custom commands, agents, hooks, and MCP servers through the plugin system.
- **核心能力特点**：能力拆解：K4 生态导航：Claude Code 扩展插件精选（命令、Agent 与工具）/ F12 技能包/插件生态｜吸收路径：🅱
- **开发环境**：无可运行环境（资源/文档仓库） ｜ **版本要求**：未检出（资源清单与教程基准类：资源清单/教程/基准/数据包，无运行环境（不需安装与部署）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：资源清单与教程基准类）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：Paste your API key when asked. (Get a free key at dashboard.composio.dev（https://dashboard.composio.dev/login?utm_source=Github&utm_medium=Banner&utm_content=AwesomePlugins） ｜ Agent Memory（#agent-memory）；需配置 API Key/环境变量；README 佐证：Paste your API key when asked. (Get a free key at dashboard.composio.dev（https://dashboard.composio.dev/login?utm_source=Github&utm_medium=Banner&utm_content=AwesomePlugins） ｜ Agent Memory（#agent-memory）（✅README + 📘文档）

### 27. Danielskry/Awesome-RAG

- **仓库**：https://github.com/Danielskry/Awesome-RAG ｜ **许可**：CC0-1.0 ｜ **星标**：⭐ 1.4k
- **最近更新**：2026-11-23（26 天前，活跃）
- **状态**：专项来源 RAG
- **能力点**：A13 K4 ｜ **归属**：K · 学习与参考资源
- **项目详情**：RAG 应用/框架/论文清单
- **核心能力特点**：跟踪新仓库的种子清单；能力拆解：K4/A13 RAG 应用/框架/论文清单｜吸收路径：🔖
- **开发环境**：无可运行环境（资源/文档仓库） ｜ **版本要求**：未检出（资源清单与教程基准类：资源清单/教程/基准/数据包，无运行环境（不需安装与部署）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：资源清单与教程基准类）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：Redis、MongoDB、CUDA/ROCm 加速环境（📘文档）
- **运行环境 · 部署要求**：README 佐证：🔌 Platform-Specific RAG Implementations（#-platform-specific-rag-implementations） ｜ Dify（https://github.com/langgenius/dify）: An open-source LLM app development platform.；README 佐证：🔌 Platform-Specific RAG Implementations（#-platform-specific-rag-implementations） ｜ Dify（https://github.com/langgenius/dify）: An open-source LLM app development platform.（✅README）

### 28. zacharywhitley/awesome-ocr

- **仓库**：https://github.com/zacharywhitley/awesome-ocr ｜ **许可**：未声明 ｜ **星标**：⭐ 1.0k
- **最近更新**：2026-08-13（128 天前）
- **状态**：专项来源 RAG
- **能力点**：A13 K4 ｜ **归属**：K · 学习与参考资源
- **项目详情**：开源 OCR 资源汇总清单
- **核心能力特点**：补漏与跟踪入口（本仓库即为发现新工具的种子）；能力拆解：K4/A13 （跨引 §OCR）OCR 资源清单｜吸收路径：🔖
- **开发环境**：无可运行环境（资源/文档仓库） ｜ **版本要求**：未检出（资源清单与教程基准类：资源清单/教程/基准/数据包，无运行环境（不需安装与部署）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：资源清单与教程基准类）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：README 佐证：Transkribus（https://transkribus.eu/Transkribus/） - Transkribus is a comprehensive platform for the digitisation, AI-powered recognition, transcription and searching of historical documents.；README 佐证：Transkribus（https://transkribus.eu/Transkribus/） - Transkribus is a comprehensive platform for the digitisation, AI-powered recognition, transcription and searching of historical documents.（✅README）

### 29. awesome-claude-design-skills

- **仓库**：https://github.com/zhuyansen/awesome-claude-design-skills ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 40
- **最近更新**：2026-12-16（3 天前，活跃）
- **状态**：活跃
- **能力点**：F12 K4 ｜ **归属**：K · 学习与参考资源
- **项目详情**：Design skills and tools for Claude Code, Codex and other coding agents: UI and frontend style, design systems, Figma MCP, design to code. By type, each security-graded. English / 中文.
- **核心能力特点**：能力拆解：K4 生态导航：设计 Skill 生态导航：收录 229 个 Claude Code/Codex 设计类 Skill 与工具，逐仓安全评级并给出端到端实测的分组推荐，每 8 小时刷新。 / F12 技能包/插件生态｜吸收路径：🔖选型参考
- **开发环境**：无可运行环境（资源/文档仓库） ｜ **版本要求**：未检出（资源清单与教程基准类：资源清单/教程/基准/数据包，无运行环境（不需安装与部署）；实证信号：仓库未声明任何可机读的环境约束、已核查 5 处来源（版本声明文件 / CI 版本矩阵 / Dockerfile 基础镜像 / README 安装说明 / 官方文档站）均未给出版本下限）（归因：资源清单与教程基准类）
- **运行环境 · 系统平台**：跨平台（以仓库声明为准）（🔶推断（按项目形态））
- **运行环境 · 依赖项**：无额外三方依赖（除语言运行时）（🔶推断（注册表、清单与文档均未检出依赖声明））
- **运行环境 · 部署要求**：按仓库 README 的安装/部署章节执行（本次未检出可机读的部署声明）（🔶推断）
