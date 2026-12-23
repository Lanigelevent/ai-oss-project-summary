# 检索相关性评测（2026-12-19）

> 由 `管理平台/scripts/eval-relevance.mjs` 生成。
> 标注状态：**seed-draft**（关键词期望代理，非人工逐条判定）；正式 recall/nDCG 需人工标注后替换。

- 查询数：12 ｜ K：5
- hit@K：100% ｜ MRR：0.854 ｜ nDCG@K：0.953

| 查询 | 期望关键词 | 命中 | 首个相关排名 | nDCG | top-1 来源 |
|---|---|---:|---:|---:|---|
| KV Cache 压缩 分页注意力 | KV | 是 | 2 | 1 | 归档/_research11/spec_w5_05.json#turboderp-org/exllamav2 |
| Agent 沙箱 权限 | 沙箱 | 是 | 1 | 1 | 归档/主题研究_Agent与Harness全景扩展_2026-12-14.md#⑥ Agent 安全、权限与治理 · 段4 |
| MCP 协议 工具调用 | MCP | 是 | 1 | 1 | 归档/主题研究_底层架构三专题_扩充版_2026-12-14.md#⑧ OpenAI Swarm（归档）/ Agents SDK |
| RAG 检索 重排 | 重排 | 是 | 1 | 1 | 能力方向_D_RAG与知识能力.md#向量库、混合检索与嵌入（34 项） |
| 多 Agent 编排 通信 | 多 Agent / 多Agent | 是 | 2 | 1 | 归档/主题研究_Agent与Harness全景扩展_2026-12-14.md#④ 工具与 Agent 通信协议 |
| 上下文 压缩 记忆 | 记忆 | 是 | 1 | 1 | 能力方向_A_Agent执行循环与工程能力.md#上下文、记忆与结构化输出（51 项） |
| 推理 引擎 吞吐 | 吞吐 | 是 | 1 | 1 | 能力方向_C_模型服务能力.md#推理服务、兼容封装与解码加速（51 项） |
| 量化 低比特 校准 | 量化 | 是 | 1 | 1 | 归档/_research11/spec_supp_01.json#jy-yuan/KIVI |
| 微调 LoRA 适配器 | LoRA | 是 | 4 | 0.431 | 归档/_research11/spec_w5_05.json#leejet/stable-diffusion.cpp |
| 评测 基准 SWE | SWE | 是 | 1 | 1 | 归档/主题研究_底层架构三专题_2026-12-14.md#① Devin / SWE 系列（Cognition，闭源） |
| 安全 治理 审计 | 审计 / 治理 | 是 | 1 | 1 | 归档/主题研究_Agent与Harness全景扩展_2026-12-14.md#0.1 十个方向的分层 |
| 语音 识别 合成 | 语音 | 是 | 1 | 1 | 归档/_research11/spec_w5_08.json#NVIDIA-NeMo/Speech |

复现：`cd 管理平台 && npm run eval:relevance`
