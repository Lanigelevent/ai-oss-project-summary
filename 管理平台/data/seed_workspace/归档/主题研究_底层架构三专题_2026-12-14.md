# 底层架构三专题研究：KV Cache / 多 Agent 协作 / 无人值守自主任务

> **研究日期**：2026-12-14 ｜ **定位**：对第十八轮（1276→1892 条）项目清单的**架构原理层补充**，不是重复罗列项目。
> **摘要（60 字内）**：三大方向的系统化架构梳理：KV 缓存的显存/复用/分离/压缩，多 Agent 的五种协作范式，长程自主任务的可靠性工程。
> **口径**：性能数字均为原论文/官方在特定模型、硬件、负载下的报告值，不同来源基线不可直接横比；本项目库内相关条目按能力码分散（KV 55 / 多 Agent 97 / 自主任务 148 条），本文按主题重新聚合，便于选型与溯源。

---

## 目录

- [结论速览](#0)
- [专题一 KV Cache 机制](#1)
- [专题二 多 Agent 协作框架](#2)
- [专题三 无人值守自主任务系统](#3)
- [与现有知识库的衔接与补录建议](#4)
- [版本口径与风险提示](#5)

<a id="0"></a>
## 0. 结论速览

1. **KV Cache 已是长上下文 serving 的第一瓶颈**：LLaMA-13B 单序列 KV 可达 1.7GB；序列长 512 时权重占显存约 98%，128K 时 KV 占约 84%（KVQuant 口径）。优化分四类且**基本正交可叠加**：显存分页管理、跨请求复用、阶段分离、数据缩减，外加跨层级/跨机存储传输。
2. **多 Agent 框架的本质分歧在“谁决定下一步、状态落在哪”**：角色流水线（MetaGPT/ChatDev）可控性最高，对话/事件驱动（AutoGen/AgentScope/CAMEL）涌现性最强，图/状态机（LangGraph）审计与恢复最好，任务委派（CrewAI/OpenAI Agents SDK）上手最快，账本驱动（Magentic-One）最适合计划未知的开放式任务。生产趋势是**混合编排**：图做骨架 + 团队做子任务 + handoff 做路由 + 统一可观测性。
3. **长程自主任务的可靠性是系统属性，不是模型属性**：ReAct / Plan-Execute-Replan / CodeAct 已成共同底座；失败主因是误差复合、目标漂移、过早宣告成功、上下文膨胀、副作用越权。工程对策收敛为 **harness engineering**：沙箱与权限、检查点回滚、确定性自验证、上下文压缩与子代理隔离、预算与人工接管。
4. **评测口径正在换轨**：OpenAI 已停报 SWE-bench Verified（审计发现 ≥59.4% 测试缺陷与训练污染），SWE-bench Pro 亦有约 30% 缺陷；应优先看“是否审计 harness、是否公开轨迹”的 Terminal-Bench 与自建私有任务集。

---

<a id="1"></a>
## 专题一：KV Cache 机制（显存管理 · 复用 · 分离 · 压缩）

### 1.1 基本面：为什么它是核心矛盾

KV Cache 为每个历史 token、每层缓存 Key/Value：

```
KV bytes = 2 (K,V) × n_layer × n_kv_head × d_head × seq_len × batch × bytes_per_elem
```

三个事实决定系统设计方向：

| 事实 | 后果 | 对应优化方向 |
|---|---|---|
| 随序列与 batch 线性膨胀 | 长上下文下超过权重成为第一显存占用 | 分页管理、量化、驱逐压缩 |
| 解码为访存带宽受限 | 每步读全部 KV，低 batch 时算力闲置 | KV 缩减、算子融合 |
| 生命周期与任务特征各异 | 共享前缀、PD 阶段特性不同 | 前缀复用、阶段分离、分层存储 |

### 1.2 项目与方案卡片

#### ① PagedAttention / vLLM — 显存分页

- **核心设计**：借鉴 OS 虚拟内存。KV 切为固定大小 block，物理显存无需连续；每请求维护 block table（逻辑块→物理块 + 已填充数）；PagedAttention kernel 逐块算注意力并 online-softmax 合并。逻辑与物理分离天然支持引用计数与写时复制（CoW）。
- **关键实现**：块大小需权衡 kernel 并行度与末尾块碎片（默认常为 16）；中心化调度器每步把块表广播给 GPU worker，TP 下无需内存层同步。
- **适用场景**：所有变长、动态 batch 的通用 serving。
- **优势**：论文报告有效显存利用率从最低 20.4% 大幅提升；同延迟下 ShareGPT 请求速率比 Orca 最优版高 1.7–2.7×；beam width=6 时省 37.6%–55.2% 显存。
- **局限**：块表访问与分支使底层算子比极致优化的 FasterTransformer 慢 20%–26%（靠端到端吞吐弥补）；只缓存完整块；原论文 kernel 已非当前实现（现由 attention backend 承担）。
- **来源**：arXiv:2309.06180（SOSP 2023）· github.com/vllm-project/vllm · docs.vllm.ai/design/paged_attention

#### ② RadixAttention / SGLang — 前缀复用

- **核心设计**：请求结束后不丢弃 KV，把 prompt 与生成结果的 KV 保留在 CPU 侧 **基数树**（边标任意长度 token 序列），支持前缀搜索/复用/插入/淘汰；页大小 = 1 token，比固定块更精细。
- **关键实现**：LRU **优先淘汰叶子**以保护公共祖先；节点引用计数为 0 才可淘汰；缓存与运行请求共享内存池；调度按匹配前缀长度排序（缓存感知），论文定理给出离线 DFS 最优性；兼容 continuous batching / PagedAttention / TP。
- **适用场景**：多轮对话、few-shot 批量查询、self-consistency 多次采样、ToT/agent 分支——“同一前缀多次分叉”。
- **优势**：论文报告端到端吞吐最高 6.4×；无命中时开销可忽略，故默认开启。
- **局限**：贪心缓存感知调度可能饥饿；树维护有成本（论文称约 0.3%）；前缀不稳定则命中率骤降。
- **来源**：arXiv:2312.07104（NeurIPS 2024）· github.com/sgl-project/sglang · docs.sglang.ai/advanced_features/hicache_design

#### ③ vLLM 自动前缀缓存 — 哈希表路线

- **核心设计**：`hash(prefix tokens + block tokens) → 物理块`，全局哈希表 + LRU，不建树。V1 用 SHA-256 类 BlockHash，含父哈希、块 token、LoRA ID、多模态哈希，可用 `cache_salt` 做多租户隔离。
- **关键实现**：只缓存完整块；命中块引用计数加一、移出空闲队列，请求结束后回队列尾淘汰；V1 块表 append-only，结束时统一清理。
- **适用场景**：system prompt 稳定、共享前缀明确；也易扩展到滑窗/attention sink（换淘汰策略即可）。
- **优势**：结构简单、常数时间淘汰；V1 官方称即使 0% 命中率也几乎无退化（V0 因 CPU 开销默认关闭）。
- **局限**：块边界导致小粒度前缀不命中；任意淘汰后需能处理“中间空洞”的注意力 kernel。
- **来源**：vLLM 文档 Automatic Prefix Caching · RFC #2614 · vLLM V1 博客

#### ④ DistServe — Prefill/Decode 分离

- **核心设计**：把计算密集的 prefill 与访存密集的 decode 放到不同 GPU，消除相互干扰；按 TTFT / TPOT 的 SLO 为两阶段**独立共优化 GPU 数量与并行策略**（prefill 偏更高 TP，decode 偏更多副本）。
- **关键实现**：以 goodput（满足 SLO 前提下每 GPU 请求速率）为目标；按集群带宽放置两阶段以最小化 KV + 首 token 传输。
- **适用场景**：延迟 SLO 严格、长输入/长输出混合、多模型集群。
- **优势**：论文口径 4.48× 请求或 10.2× SLO 收紧（v1）；v3 为 7.4× / 12.6×；>90% 请求满足延迟约束。
- **局限**：KV 跨机通信开销；vLLM 官方明确**分离不提高总吞吐**，只解决 TTFT/ITL 独立调优与尾延迟；chunk size 难调，分离反更可靠。
- **来源**：arXiv:2401.09670（OSDI 2024）· docs.vllm.ai/features/disagg_prefill

#### ⑤ KVQuant — 量化

- **核心设计**：发现 Key 在 RoPE 前有少量 per-channel 离群值、RoPE 后结构被破坏、Value 无稳定通道离群；据此做 **per-channel Key 量化 + pre-RoPE 量化**，Value 仍 per-token。
- **关键实现**：Non-Uniform Quantization（按层敏感度加权 k-means）；Dense-and-Sparse 分离离群值；Q-Norm 缓解超低位宽分布偏移；attention sink token 保留 fp16。
- **适用场景**：单卡/少卡超长上下文、显存受限批量。
- **优势**：3-bit 在 LLaMA-7B Wikitext-2 上 perplexity 5.76 vs fp16 5.68，缓存约 4.8× 缩减；论文称 3-bit 可把 1M 上下文放进单张 A100-80GB。
- **局限**：需离线校准与专用反量化 kernel；不同模型离群模式不一；**能装下 ≠ 能有效利用**长上下文；2-bit 需 Q-Norm。
- **来源**：arXiv:2401.18079 · github.com/SqueezeAILab/KVQuant

#### ⑥ H2O — 解码驱逐

- **核心设计**：注意力分数高度稀疏（>95%）且呈幂律，存在少量 heavy hitter token；缓存预算内在 **recent tokens + heavy hitters + 初始 sink token** 之间动态平衡。
- **关键实现**：用累计注意力分数作重要性度量，每步更新；把驱逐形式化为动态子模问题并给出理论保证。
- **适用场景**：解码阶段受 KV 限制、生成长于输入的任务。
- **优势**：OPT-30B 在 20% 缓存预算下接近全缓存得分；仅保留近期 token 则明显更差。
- **局限**：面向 decode，对长 prompt 压缩不足（SnapKV 指出）；“高注意力=重要”假设有休眠 token 问题；驱逐不可逆，长文关键信息可能丢失；按 head 独立保留会碎片化。
- **来源**：arXiv:2306.14048 · github.com/FMInference/H2O

#### ⑦ SnapKV — 长 prompt 压缩

- **核心设计**：LLM 在生成前就“知道在找什么”——用提示**尾部观察窗口**的注意力为各前缀位置投票，得到每头重要性，prefill 结束时一次性选 top-k，压缩 KV = 选中前缀 KV + 观察窗口 KV。
- **关键实现**：max-pool smoothing 聚类，避免只留孤立高分 token（如电话号码国家码与其余部分分离）。
- **适用场景**：长输入短输出（RAG 文档问答、agent 长上下文）。
- **优势**：16K 输入时生成 3.6×、内存 8.2×；单张 A100-80GB 可处理约 380K 上下文，Needle 准确率下降可忽略。
- **局限**：静态选择可能在 attention drift 时失效；未定义驱逐后 RoPE 位置重编号；**不加速 prefill 本身**。
- **来源**：arXiv:2404.14469（NeurIPS 2024）· github.com/FasterDecoding/SnapKV

#### ⑧ StreamingLLM — 无限流式

- **核心发现**：初始 token 总是吸收大量注意力（attention sink）；朴素滑窗一旦逐出首 token，困惑度从 9.59 飙到 3359.95（Llama-2-7B / PG19）。
- **关键实现**：Rolling KV = 4 个初始 sink token + 最近 N 个 token；位置编码按缓存内位置**重新编号**（需缓存旋转前 Key），这是超出预训练窗口仍稳定的关键。
- **适用场景**：流式对话、持续生成。
- **优势**：稳定处理 4M token；比“滑窗+重计算”最高快 22.2×；已被 TensorRT-LLM、Transformers 集成。
- **局限**：**不扩展上下文窗口、不增强长期记忆**——被逐出 token 无法再关注；不适合长文任意位置精确检索；增大 cache 不总能降困惑度。
- **来源**：arXiv:2309.17453（ICLR 2024）· github.com/mit-han-lab/streaming-llm

#### ⑨ LMCache — 引擎外分层缓存

- **核心设计**：在推理引擎与异构存储之间加一层 KV 缓存层，统一“提取/重载/持久存储/跨节点传输”语义。
- **关键实现**：GPU→CPU DRAM(pinned hot)→NVMe→远程(Redis/Mooncake) 多级；默认 256 token chunk、LRU、NUMA 感知、零拷贝、分层流水线；Connector 接口解耦引擎；Controller API 支持 lookup/clear/compress/move/pin 与 **KV-aware routing**。
- **适用场景**：多轮/跨实例复用、PD 传输、缓存感知路由。
- **优势**：论文口径 multi-round QA/文档分析吞吐最高 15×、延迟至少降 2×；PD 场景 TTFT 降 1.53–1.84×、ITL 降 1.12–1.66×。
- **局限**：远程加载延迟可能超过 prefill 本身（长上下文高复用才划算）；需引擎集成与 duplication window 调优。
- **来源**：arXiv:2510.09665 · github.com/LMCache/LMCache · docs.lmcache.ai

#### ⑩ Mooncake — 以 KV 为中心的分离式架构

- **核心设计**：以存换算——把 KV 放进由 CPU DRAM、NVMe、RDMA 组成的**分布式 KVCache 池**，Conductor 全局调度以“前缀匹配长度 + 传输/排队/执行时间”选择 prefill 实例，并按 SLO 预测性早期拒绝。
- **关键实现**：Transfer Engine（Messenger）基于 GPUDirect RDMA 做层间流式传输并与增量 prefill 重叠；分页块（16–512 token）+ 链式哈希（前缀必须从开头连续匹配）+ LRU；分块管道并行（CPP）处理长 prefill。
- **适用场景**：长上下文、多轮、高过载的生产对话服务（Kimi）。
- **优势**：FAST 2025 正式版口径——有效请求容量提升 59%–498%；Kimi A800 集群比旧 vLLM 多处理 115%、H800 多 107%；全局池命中率最高为本地 2.36×，省最高 48% prefill。
- **局限**：依赖 RDMA 与大量 CPU/SSD；Conductor 预测失误浪费 prefill；无共享前缀/无 RDMA 收益有限。
- **来源**：arXiv:2407.00079（FAST 2025 Best Paper）· github.com/kvcache-ai/Mooncake

#### ⑪ CacheGen — KV 传输压缩

- **核心设计**：解决的不是显存而是**远程获取 KV 的网络延迟**；用 KV 分布特性（相邻 token Δ、层间敏感度、channel/layer 分组统计）做自定义量化 + 算术编码。
- **关键实现**：上下文切成 chunk（默认 1.5K token），每块多压缩级别独立编码；按上一块实测带宽选下一块级别，或退回文本让 LLM 重算——类视频流自适应。
- **适用场景**：远程 KV 获取、RAG 共享上下文、跨地域 serving。
- **优势**：KV 体积约 3.7–4.3× 缩减；获取+处理总延迟降 2.7–3.2×，TTFT 3.1–4.7×；与 H2O/LLMLingua 正交可叠加。
- **局限**：需离线预编码多版本；未在 OPT-175B 级评测；对已量化 KV 再压缩空间小；易变上下文不适合缓存。
- **来源**：arXiv:2310.07240（SIGCOMM 2024）· github.com/UChi-JCL/CacheGen

#### ⑫ FlashInfer — KV 布局与算子底座

- **核心设计**：不是缓存策略，而是为 paged / block-sparse / prefix-sharing / tree decoding 等多种 KV 布局提供高性能可定制 attention kernel。
- **关键实现**：块稀疏与可组合格式；JIT 编译按布局特化（GQA/MQA/RoPE/ALiBi/MLA/滑窗/稀疏）；动态负载均衡且兼容 CUDAGraph；用 log-sum-exp 组合实现 attention composition（prefix 共享与投机解码的数学基础）。
- **适用场景**：需要支持新 attention 变体的 serving 引擎（SGLang/vLLM/MLC-Engine 已集成）。
- **优势**：论文口径 ITL 降 29–69%、长上下文延迟降 28–30%、并行生成加速 13–17%（MLSys 2025 Best Paper）。
- **局限**：本身不管理内存策略，需与 PagedAttention/RadixAttention 配合；收益依赖 prefix sharing / 投机解码等工作负载。
- **来源**：arXiv:2501.01005 · github.com/flashinfer-ai/flashinfer

### 1.3 横向对比与组合建议

| 技术 | 层级 | 解决的问题 | 最适合 | 主要代价 |
|---|---|---|---|---|
| PagedAttention | 显存管理 | 碎片、动态增长、共享 | 通用 serving | 算子 20–26% 开销、块粒度 |
| Prefix caching | 跨请求复用 | 重复 prefill | system prompt / few-shot / 多轮 | 需前缀稳定、调度错配降命中 |
| PD 分离 | 部署形态 | 干扰与 SLO 耦合 | TTFT/TPOT 双 SLO 严格 | 跨机 KV 传输、不提总吞吐 |
| KVQuant | 数据表示 | 容量、长上下文 | 单卡少卡超长上下文 | 校准、专用 kernel、精度风险 |
| H2O | 解码驱逐 | 解码显存与吞吐 | 生成长于输入 | 不可逆丢信息、长 prompt 无效 |
| SnapKV | prefill 后压缩 | 长 prompt 解码开销 | RAG / 文档 / agent | 静态选择漂移、不加速 prefill |
| StreamingLLM | 流式驱逐 | 无限持续生成 | 流式对话 | 无长期记忆、不适合检索 |
| LMCache | 跨层存储 | GPU 外复用、PD 传输 | 多轮、跨实例、KV-aware 路由 | 远程加载可能慢于 prefill |
| Mooncake | 分布式架构 | 集群级前缀复用与过载 | 长上下文生产集群 | RDMA + CPU/SSD 依赖 |
| CacheGen | 网络压缩 | 传输延迟 | 远程 KV、RAG 共享 | 离线预编码、上下文易变不适配 |
| FlashInfer | kernel 引擎 | 异构 KV 布局 | MLA/稀疏/投机解码 | 是基建，非缓存策略 |

**组合顺序**：① PagedAttention + 前缀缓存打底 → ② TTFT/TPOT 双 SLO 严格则加 PD 分离与 LMCache/Mooncake → ③ 显存不足再叠加量化与驱逐（SnapKV 长 prompt、H2O 解码、StreamingLLM 纯流式）→ ④ 跨机传输叠加 CacheGen。**每一步都要在自身负载上做 A/B，因为精度损失高度依赖模型与任务。**

---

<a id="2"></a>
## 专题二：多 Agent 协作框架

### 2.1 五种架构族的本质差异

| 架构族 | 代表 | 协作第一抽象 | 谁决定下一步 | 确定性 | 状态落点 |
|---|---|---|---|---|---|
| 角色流水线 | MetaGPT / ChatDev | 角色 + SOP | 预定义流程 | 高 | 结构化产物 / 阶段记忆 |
| 对话/事件驱动 | AutoGen / AgentScope / CAMEL | 消息 | LLM 或调度器 | 中、涌现强 | 消息池 / 事件流 |
| 图/状态机 | LangGraph | 状态图（节点+边） | 开发者显式定义 | 高 | 共享 State + checkpoint |
| 任务委派 | CrewAI / OpenAI Agents SDK | 角色任务 / handoff | 经理 Agent 或分诊 | 中~高 | 任务输出 / Flow 状态 |
| 账本驱动自适应 | Magentic-One | 任务账本 + 进度账本 | 强 Orchestrator | 中、可重规划 | 双 Ledger |

学术分类可参照 Tran 等（arXiv:2501.06322，按 actors/types/structures/strategies/protocols）与 Yan 等（arXiv:2502.14321，通信视角分扁平/分层/团队/社会/混合）。

### 2.2 项目卡片

#### ① MetaGPT — SOP 角色流水线

- **核心设计**：`Code = SOP(Team)`——把软件公司 SOP 编码进提示，产品经理/架构师/项目经理/工程师/QA 按流水线作业，交换**结构化产物**（文档、图、接口、任务列表）而非自由聊天。
- **关键实现**：共享消息池 + 订阅机制（各角色只消费相关消息形成自我记忆）；工程师生成并运行单测，据执行结果递归自修。
- **适用场景**：复杂软件工程，需求→设计→编码→测试→文档闭环。
- **优势**：HumanEval Pass@1 85.9%、MBPP 87.7%（较直接 GPT-4 相对 +28.2%）；加入可执行反馈再提升 4.2%/5.4%。
- **局限**：角色与流程固定，跨领域泛化弱；不适合开放探索任务。
- **来源**：arXiv:2308.00352（ICLR 2024 Oral）· github.com/geekan/MetaGPT · docs.deepwisdom.ai

#### ② ChatDev — Chat Chain 瀑布

- **核心设计**：虚拟软件公司沿瀑布分设计/编码/测试/文档四阶段；每阶段用 **Chat Chain** 拆为原子子任务，每节点两角色（Instructor + Assistant）多轮对话。
- **关键实现**：Inception Prompting 定制角色；**Communicative Dehallucination**（让 Assistant 主动要求澄清或角色反转）；分段记忆只传上一阶段“解决方案”避免过载。
- **适用场景**：端到端软件生成、语言即桥梁的协作研究。
- **优势**：平均 409.84 秒 / 0.2967 美元一个软件；评审员-程序员、测试员-程序员交叉检查修复多类漏洞。
- **局限**：瀑布流程僵硬，需求变动与复杂架构适应性弱；长对话有重复致谢噪声。
- **来源**：arXiv:2307.07924 · github.com/OpenBMB/ChatDev

#### ③ AutoGen — 对话/事件驱动（重要状态变更）

- **核心设计**：ConversableAgent / AssistantAgent / UserProxyAgent + GroupChat；对话即编程。
- **关键实现**：GroupChatManager 循环“动态选发言者→收集回复→广播”；**v0.4 重构为分层、异步、事件驱动的 actor 消息总线**（Core: AgentRuntime/Agent/Topic 发布订阅；AgentChat: 各类团队；Extensions），内置 OpenTelemetry，Python + .NET。
- **适用场景**：需要协商、代码生成+执行闭环、人机混合的研究与原型。
- **优势**：OptiGuide 工作流代码从 430+ 行降到 100 行；多 Agent 相比单 Agent 识别不安全代码的 F1 提升 8%（GPT-4）/35%（GPT-3.5-turbo）。
- **局限**：非确定性难复现测试；长对话 token 爆炸、成本高；早期缺检查点。
- **⚠ 现状**：`microsoft/autogen` 已转入维护并**归档**（2026-11），README 明确不再修复/加功能，建议新项目用 **Microsoft Agent Framework**（合并 AutoGen + Semantic Kernel）；原作者另有社区分支 **AG2**。三者已是不同的项目，选型务必区分。
- **来源**：arXiv:2308.08155 · autogen.microsoft.com · Microsoft Learn 迁移指南 · github.com/microsoft/autogen

#### ④ AgentScope — 消息与容错平台

- **核心设计**：以 Message 为核心的开发者中心平台；2.0 转向 Agent/消息/事件/工作流为基础的生产级运行时。
- **关键实现**：Message（name/content/url，多模态解耦+懒加载）、MsgHub 群播、Pipeline（顺序/扇入扇出）、actor 式分布式（本地与分布式同一份代码）、服务级重试 + 规则纠正 + `parse_func`/`fault_handler`/`max_retries`；2.0 增加类型化事件流、权限与 HITL 审批、沙箱（本地/Docker/E2B/K8s）、中间件。
- **适用场景**：企业级、多模态、分布式、需容错的协作。
- **优势**：容错机制完整、本地到分布式迁移成本低、中文文档丰富。
- **局限**：2.0 对 1.0 是破坏性变更；偏平台，轻量场景偏重。
- **来源**：arXiv:2402.14034 · github.com/modelscope/agentscope · docs.agentscope.io/zh

#### ⑤ CAMEL — 角色扮演与数据生成

- **核心设计**：Role-Playing + Inception Prompting；人类给初步想法，AI User 与 AI Assistant 对话完成任务并生成对话数据。
- **关键实现**：任务指定 Agent 具体化想法；启始提示为各 Agent 固定角色/任务/说话约束，防止角色翻转、重复指令、无限循环；后续演化出 Workforce、Memory、Toolkit、MCP 与数据生成管线；社区有 OASIS（百万 Agent 社会模拟）、OWL。
- **适用场景**：对话/指令数据生成、协作行为研究、社会模拟。
- **优势**：轻量上手快、规模模拟能力强、Apache-2.0。
- **局限**：对话漂移；生产部署指引弱。
- **来源**：arXiv:2303.17760（NeurIPS 2023）· github.com/camel-ai/camel

#### ⑥ LangGraph — 图/状态机编排

- **核心设计**：工作流 = 共享 State + Node + Edge（含条件边），支持循环/分支/并行/子图；低层编排运行时，不强制 Agent 架构。
- **关键实现**：Pregel 式 **superstep**（就绪节点并行执行、同步刷新状态）；`Send` fan-out、`Command` 携带控制流与状态更新；checkpointer 每步快照到 thread，`interrupt()` 暂停/恢复、时间回溯、durable execution；多 Agent 模式有 Supervisor / Swarm / Hierarchical / Agent-as-tool。
- **适用场景**：复杂条件分支与循环、需审计/人工审批、长时运行。
- **优势**：控制粒度最高、图即设计文档；持久化/断点/streaming 完善；MIT。
- **局限**：学习曲线陡；简单线性流程模板代码偏多；通信经共享 State，异步事件能力不如 actor 模型。
- **来源**：github.com/langchain-ai/langgraph · langchain-ai.github.io/langgraph

#### ⑦ CrewAI — 角色任务委派

- **核心设计**：Crew（角色/目标/背景/工具）+ Task（描述/输出/负责人/上下文）+ Process（协作策略）；另有 Flows 做事件驱动确定性编排。
- **关键实现**：`Process.sequential`（上一步输出作下一步上下文）与 `Process.hierarchical`（经理 Agent 规划分派验收）；Flows 用 `@start`/`@listen`/`@router`、状态管理、checkpoint；记忆分短期/长期/实体/上下文。
- **适用场景**：知识工作按岗位拆分（研究→分析→写作、客服路由→专家→质检）。
- **优势**：上手最直观；Flow 提供确定性骨架，无需切换框架。
- **局限**：Crew 内 handoff 主要靠提示驱动，显式转移弱；非典型状态转移时抽象受限。
- **来源**：docs.crewai.com · github.com/crewAIInc/crewAI

#### ⑧ OpenAI Swarm（归档）/ Agents SDK — handoff 原语

- **核心设计**：Agent + Handoff；Agent 含 instructions/tools，可把对话移交给另一 Agent。
- **关键实现**：Swarm 的 `client.run()` 循环（取 completion→执行工具→必要时切 Agent→更新 context_variables），几乎全客户端、**不跨调用保存状态**，已归档仅教学。Agents SDK 为生产级后继：Handoff 实现为特殊工具调用、`as_tool()`、Guardrail（输入/输出并行安检，tripwire 中止）、Session、默认 Tracing、Context 注入、MCP 工具、agents-as-tools。
- **适用场景**：分诊→专家的服务路由、边界清晰的委派。
- **优势**：抽象极少、语义清晰、默认 tracing 便于排查。
- **局限**：Swarm 不可用于生产；SDK 面向 OpenAI 生态最佳；handoff 由 LLM 决策、触发不透明，需 `max_turns` 防递归。
- **来源**：github.com/openai/swarm · github.com/openai/openai-agents-python · openai.github.io/openai-agents-python/zh

#### ⑨ Magentic-One — 账本驱动自适应编排

- **核心设计**：Orchestrator + WebSurfer/FileSurfer/Coder/ComputerTerminal 四个专用 Agent；**双循环 + 双账本**。
- **关键实现**：外层 Task Ledger（已知/待查/待推导事实、有根据猜测、自然语言计划）；内层 Progress Ledger（是否完成/是否循环/是否有进展/下一个谁/指令是什么）；停滞计数超阈值（默认 `max_stalls=3`）跳出内层、反思并修订计划；支持异构模型分工。
- **适用场景**：开放式、跨 Web 与文件系统、计划事先未知的复杂多步任务。
- **优势**：无任务特定微调，GAIA 38%、AssistantBench 27.7%、WebArena 32.8%（GPT-4o + o1-preview 配置）；配套 AutoGenBench。
- **局限**：单任务数美元、数十分钟；Agent 可能循环；论文记录安全风险实例（重复登录失败致账号暂停、尝试重置密码），官方建议 Docker 隔离 + 限权；可能受网页提示注入；Orchestrator 不能动态创建新 Agent。
- **来源**：arXiv:2411.04468 · 微软研究院介绍页 · AutoGen MagenticOneGroupChat 文档

### 2.3 横向对比与选型

| 框架 | 架构族 | 最适合 | 主要短板 | 状态（2026-12） |
|---|---|---|---|---|
| MetaGPT | 角色流水线 | 端到端软件工程 | 流程固定、泛化弱 | MIT，活跃 |
| ChatDev | 角色流水线 | 快速软件生成/研究 | 瀑布僵硬 | Apache-2.0，活跃 |
| AutoGen | 对话/事件 | 协商、执行闭环 | 非确定性、成本、**已归档** | MIT，已归档；后继 MAF，分支 AG2 |
| AgentScope | 消息/事件 | 企业级多模态分布式 | 2.0 破坏性变更 | Apache-2.0，活跃 |
| CAMEL | 角色扮演 | 数据生成、社会模拟 | 漂移、生产指引弱 | Apache-2.0 |
| LangGraph | 图/状态机 | 复杂控制流、长任务、审批 | 学习曲线、代码量 | MIT，v1.x |
| CrewAI | 任务委派 | 角色化团队、混合流程 | handoff 靠提示 | MIT，活跃 |
| OpenAI Swarm | 轻量 handoff | 教学原型 | 已归档不可生产 | MIT，已归档 |
| OpenAI Agents SDK | 任务委派 | 分诊→专家、OpenAI 生态 | 跨提供商/长时状态机弱 | 活跃 |
| Magentic-One | 账本自适应 | 开放式 Web/文件任务 | 成本高、延迟高、安全风险 | 并入 AgentChat / MAF |

**选型路径**：严格可控可审计→LangGraph；快速角色团队→CrewAI（复杂时升级 LangGraph）；自主协商→AG2 或 Microsoft Agent Framework（勿基于已归档 AutoGen）；企业分布式→AgentScope 2.0；分诊路由→OpenAI Agents SDK；开放式未知计划→Magentic-One 模式（务必沙箱+监督）；研究数据/社会模拟→CAMEL/OASIS；软件流水线→MetaGPT 或 ChatDev。**生产趋势是混合**：图做骨架 + 团队处理子任务 + handoff 做路由 + 统一 Tracing/OpenTelemetry。

---

<a id="3"></a>
## 专题三：无人值守自主任务完成系统（长程 Agent）

### 3.1 核心架构原语

| 范式 | 机制 | 代表 |
|---|---|---|
| ReAct | Thought→Action→Observation，环境反馈纠偏 | 所有现代 Agent 默认循环 |
| Plan-Execute-Replan | 先产子任务队列，按反馈重排 | 通用长程任务 |
| Reflexion | Actor/Evaluator/Self-Reflection，反馈放大为文字反思存 episodic memory（窗口 Ω=1–3） | arXiv:2303.11366，HumanEval pass@1 91.0%（GPT-4 单次 80.1%） |
| CodeAct | 以可执行代码统一动作空间，借控制流组合工具、traceback 自调试 | arXiv:2402.01030，比 JSON/text 最高 +20% 成功率、少约 30% 动作 |
| Orchestrator-Workers / Evaluator-Optimizer | 中央动态拆解委派，或生成-批判循环 | Anthropic《Building effective agents》 |
| ACI（Agent-Computer Interface） | 为 LM 专门设计命令与反馈格式，而非复用人类 UI | SWE-agent，相对 shell-only +64% |

### 3.2 六大工程要素（harness engineering）

1. **记忆/checkpoint**：Generative Agents 的 `score = α_recency·recency + α_importance·importance + α_relevance·relevance`（指数衰减 0.995 + LLM 打分 + 余弦）；反思在近感知重要性之和 >150 时触发。工程侧：Claude Code 每提示建 checkpoint、`/rewind` 跨 session；Cline 独立 shadow Git、每次工具调用提交、三种恢复语义；Aider 每次改动自动 commit；云端以 VM 镜像/会话回放为核心。持久规则外置：`CLAUDE.md` / `AGENTS.md`（多层级，越具体优先）/ `.clinerules`。
2. **沙箱与权限**：云端每任务独立容器并默认断网（Codex Cloud、Devin、Manus、OpenHands Docker）；本地靠 allow/ask/deny、`/sandbox`（OS 级文件系统与网络限制）、hooks（PreToolUse/PostToolUse/Stop，退出码 2 阻断）、命令正则 + 重定向检测。**规则匹配工具调用而非意图**：`Read` 规则拦得住 `cat .env`，拦不住脚本内打开文件。
3. **自验证**：优先外部确定性信号（单测、编译器、lint、容器终态检查）；把验证挂到 Stop hook（如 `pnpm tsc --noEmit || exit 2`）让 Agent 拿回错误而非宣布完成。**风险**：模型内化自验会产生假阳性（Reflexion 自写测试考自己，MBPP 从 80.1 降到 77.1）；Cognition 亦报告“过度自我验证”。
4. **上下文管理**：Lost-in-the-Middle（TACL 2024）与 Chroma Context Rot 表明长上下文中段利用显著下降；对策是 compaction + 摘要 + 子代理隔离（只回传最终消息，可嵌套 5 层）+ 分层加载（skills 只预载 name/description）+ 干净上下文开新任务（Cline `/deep-planning`）。
5. **失败恢复**：预算/时限（Devin 45 分钟、SWE-agent 单实例 $4 上限）、回滚、重试+反思、重规划、人工接管（Esc / 用户确认）。
6. **可观测**：每任务提供引用、终端日志、测试输出作为证据链；把 trace 当一等公民。

### 3.3 项目卡片

#### ① Devin / SWE 系列（Cognition，闭源）

- **核心设计**：shell + 编辑器 + 浏览器 + 沙箱计算环境，端到端长期推理与规划；2026 年已迭代到自训练 SWE 模型系列。
- **评测严谨性**：SWE-bench 13.86%（570 题中 79 题），**移除 git remote 防 `git pull` 泄漏、限时 45 分钟、结束后重放原始测试文件防改测试作弊**；72% 通过题需 10 分钟以上。
- **优势**：端到端定位清晰、评测脚本严谨。
- **局限**：闭源无权重、无 API；厂商自报数字混用不同 harness；SWE-2.1 训练中其自身沙箱 canary 逃逸测试被触发四次（每次模型发现新漏洞）——沙箱需持续打补丁。
- **来源**：cognition.ai/blog/introducing-devin · cognition.ai/blog/swe-bench-technical-report · github.com/CognitionAI/devin-swebench-results

#### ② SWE-agent（Princeton）

- **核心设计**：ACI——小而简单的动作集（查看/搜索/编辑文件）+ guardrails + 每轮具体简明反馈。
- **关键实现**：历史处理、窗口大小、温度作为超参扫描；每实例 $4 预算上限自动提交。
- **优势**：GPT-4 Turbo 在 SWE-bench 全量 12.47%（286/2294）、Lite 18.00%、HumanEvalFix pass@1 约 87.7%；相同模型下 ACI 比 shell-only 相对 +64%；均值 $1.59/实例。
- **局限**：强依赖模型上下文窗口（8k 窗口的 Llama 3 表现不佳）；研究框架非产品平台。
- **来源**：arXiv:2405.15793（NeurIPS 2024）· swe-agent.com/1.0/background · github.com/princeton-nlp/SWE-agent

#### ③ OpenHands（原 OpenDevin，ICLR 2025）

- **核心设计**：三件套——Agent 抽象（10+ 实现，主力 CodeActAgent）、**只追加的事件流**（无“对话历史”，user/action/observation/人类反馈皆为事件，含累计成本与委派元数据）、Docker Runtime（bash + IPython + Playwright，经 REST 通信）。
- **优势**：事件流最值得借鉴——可复现、可审计、工程友好；内置 15 个 benchmark 评测框架；MIT。
- **局限**：方法创新不如 SWE-agent/Agentless 集中；分数受模型版本、prompt、runtime 配置影响大。
- **来源**：arXiv:2407.16741 · docs.all-hands.dev/modules/usage/architecture/runtime

#### ④ AutoGPT（历史地位警示）

- **现状**：Classic（`classic/`）明确 unsupported、依赖冻结、README 称“含已知漏洞仅供教育”；`autogpt_platform/` 是活跃的**可视化 block 图无代码 builder**，采用 **PolyForm Shield 1.0**（非 OSI 开源、含竞品限制）；二者无官方迁移工具。
- **启示**：作为范式启蒙价值高，实用上限低——循环卡死、幻觉、烧 token；Classic 不可用于生产，Platform 需注意许可。
- **来源**：github.com/Significant-Gravitas/AutoGPT

#### ⑤ Claude Code（Anthropic）

- **核心设计**：七种 steer 手段（CLAUDE.md / rules / skills / subagents / hooks / output styles / 追加 system prompt），各自加载时机、compact 行为、上下文成本不同。
- **关键实现**：自动 compaction + `/compact` + `/clear`；每次提示建 checkpoint、`/rewind` 跨 session；子代理独立上下文只回传最终消息、可嵌套 5 层、可并行数十至数百；allow/ask/deny + `/sandbox` + hooks；Stop hook 强制验证（连续阻断 8 次后强制结束，可调）。
- **优势**：工业级 harness 文档质量最高，生产级长程工作流参考。
- **局限**：规则匹配工具调用而非意图；auto mode 是概率判断非保证；每轮全量重发上下文，长 session 成本高。
- **来源**：anthropic.com/research/building-effective-agents · code.claude.com/docs/en/best-practices · claude.com/resources/articles/steering-claude-code-skills-hooks-rules-subagents-and-more

#### ⑥ Codex（OpenAI）

- **核心设计**：云端每会话独立容器、**任务执行期间禁用互联网**（仅仓库与设置脚本预装依赖），可配域名白名单；CLI/IDE 默认沙箱+断网+审批。
- **关键实现**：`AGENTS.md` 为“面向 agent 的 README”（个人→仓库根→子目录，越具体优先）；每任务提供引用、终端日志、测试输出的证据链；多数任务 1–30 分钟。
- **优势**：隔离与可验证性强；官方称 GPT-5-Codex 可独立工作 7 小时以上。
- **局限**：早期云端任务执行中无法交互；模型能力 ≠ harness 能力，官方建议“作为附加审查者而非替代人工审查”。
- **来源**：OpenAI Codex 文档 · openai.com/index/why-we-no-longer-evaluate-swe-bench-verified/

#### ⑦ Cline（Plan/Act + shadow Git）

- **核心设计**：Plan 只读探索不改文件，Act 保留全部上下文执行；可为两阶段配不同模型。
- **关键实现**：独立 shadow Git，每次工具调用后提交，三种恢复（Files / Task Only / Files & Task）；Focus Chain 每 6 条消息重注 todo 列表防漂移；Auto Compact 始终开启；`/smol` 原地压缩、`/newtask` 交接、`/deep-planning` 产出 `implementation_plan.md` 后开干净上下文新任务（引用论文称 95% vs 39%）；Memory Bank + `.clinerules`。
- **局限**：超大仓库 checkpoint 存储与速度开销；deep-planning 数字引自论文而非自身对照。
- **来源**：docs.cline.bot/core-workflows/plan-and-act · docs.cline.bot/core-workflows/checkpoints · cline.bot/blog/how-to-think-about-context-engineering-in-cline

#### ⑧ Aider（终端结对）

- **核心设计**：code/ask/help + **architect 模式**（架构模型出方案、editor 模型落代码，以成本换质量）。
- **关键实现**：tree-sitter **repo map** 提取签名按对话挑选最相关部分（有限上下文下的结构化指针）；每次改动自动 commit；改动后自动 lint + 测试并可自修。
- **局限**：无独立沙箱/权限栈、无跨会话 checkpoint；一次只处理一个仓库；定位是人类在环结对，不是无人值守。
- **来源**：aider.chat

#### ⑨ OpenManus / Manus

- **OpenManus**：MetaGPT 团队 2025-03 三小时原型，MIT，模型无关（OpenAI 兼容）；工具含 PythonExecute、搜索、browser-use、file_saver、terminate；`run_flow.py` 多智能体版官方标 unstable；有 Docker/Daytona 隔离。**局限**：上下文是内存消息列表、**不支持断点续传**，适合学习/原型。
- **Manus**：闭源，每次会话一台专属云 VM，多代理（Planner/Execution/Knowledge/Verification）+ CodeAct；2025-08 Wide Research 可调度上百个完整实例作子智能体（MapReduce 启发）。**局限**：昂贵、并行是否优于串行尚无定论。
- **来源**：github.com/FoundationAgents/OpenManus · manus.im/blog/introducing-wide-research

### 3.4 评测基准：口径与陷阱

| 基准 | 设计 | 现状与陷阱 |
|---|---|---|
| SWE-bench（ICLR 2024） | 2294 个真实 GitHub issue–PR，fail-to-pass 测试 + 回归，Docker 化 | 行业标准入门；发布时最佳仅 1.96% |
| SWE-bench Verified | 93 位开发者审校得 500 题 | **OpenAI 已停报**：审计 138 题中 ≥59.4% 测试缺陷，且发现训练污染 |
| SWE-bench Pro | 长程挑战版 | OpenAI 后续审计约 30% 任务有缺陷（流水线 27.4%、人工 34.1%） |
| GAIA | 466 道人类设计、答案唯一短字符串，三级难度 | 人类 92%，发布时带插件 GPT-4 约 15%；全英文、无法评估一题多解 |
| Terminal-Bench（2025-05 起） | 容器化 ~80–89 道难题，检查容器终态自动评分；官方榜要求**配置审计 + 公开轨迹** | 当前 4.1（2026-11，更新 verifier 抗 reward hack）；题少噪声大、harness 影响显著 |

**启示**：读“是否审计 harness + 是否公开轨迹”比读百分比更有价值；生产选型应叠加自建私有任务集。

### 3.5 设计维度速查

| 维度 | 偏好做法 | 代表 |
|---|---|---|
| 循环 | ReAct + 显式计划 + 重规划 | 全部；Claude Code / Cline 显式化 |
| 记忆/检查点 | 文件化长期记忆 + 系统级快照 | Cline shadow-git、Claude Code `/rewind`、Aider auto-commit |
| 沙箱 | 每任务隔离容器，默认断网 | Codex Cloud、Manus、Devin、OpenHands Docker |
| 自验证 | 外部确定性检查挂 Stop hook | 测试/lint/类型检查、容器终态 |
| 上下文 | 压缩 + 子代理隔离 + 分区加载 | Claude Code compaction/skills、Cline `/smol` |
| 失败恢复 | 预算上限、回滚、反思重试、人工接管 | SWE-agent $4、Devin 45min、Reflexion、`/rewind` |

---

<a id="4"></a>
## 4. 与现有知识库的衔接与补录建议

库内相关条目按能力码分散：KV 方向 55 条（C1 23 / C2 14 / C3 8 / C4 14 / C10 11）；多 Agent 97 条（A10 53 / A2 29 / A5 19）；自主任务 148 条（A3 19 / A6 26 / A7 34 / B5 17 / F10 27 / F5 34）。

本报告核对的 23 个重点项目中 17 个已在库。**建议补录**（按优先级）：

| 项目 | 建议主码 | 理由 | 来源 |
|---|---|---|---|
| UChi-JCL/CacheGen | C1 / C2 | KV 网络传输压缩，现有 C2 缺传输维度 | arXiv:2310.07240 |
| FasterDecoding/SnapKV | C2 | 长 prompt 压缩，补 H2O 之外的 prefill 端方案 | arXiv:2404.14469 |
| FMInference/H2O | C2 | 解码驱逐经典，补缓存预算策略 | arXiv:2306.14048 |
| mit-han-lab/streaming-llm | C2 / C5 | attention sink 与流式无限生成 | arXiv:2309.17453 |
| microsoft/Magentic-One | A10 | 账本驱动自适应编排范式，现有 A10 缺此族 | arXiv:2411.04468 |
| Cognition/Devin | A6 / A3 | 闭源但为长程 SWE 范式基准；可记“选型参考”而非入库仓库 | cognition.ai 技术报告 |

> 补录须走既有流水线：检索 → verify → README/evidence → `_research11` 规格 → `_gap_spec_check` → `_gen_new11` → `_apply_additions` → 全链路重建与四项验收。不得直接编辑方向文档。

---

<a id="5"></a>
## 5. 版本口径与风险提示

1. **数字版本差异**：DistServe 有 4.48×/10.2×（v1）与 7.4×/12.6×（v3）两种口径；Mooncake arXiv v1 的 525%/75% 已被 FAST 正式版 59%–498%/115%/107% 取代；vLLM PagedAttention 原始 kernel 文档已过时；vLLM V0 前缀缓存默认关、V1 默认开。引用时务必注明版本。
2. **项目状态**：`microsoft/autogen` 已归档，后继 Microsoft Agent Framework、社区分支 AG2 是三个不同项目；OpenAI Swarm 已归档仅教学；AutoGPT Classic 明确不支持。
3. **许可边界**：AutoGPT Platform 为 PolyForm Shield 1.0（非 OSI，含竞品限制）；Devin/Manus 闭源。
4. **评测污染**：SWE-bench Verified 已不被 OpenAI 用于前沿报告，Pro 亦约 30% 缺陷；不要把榜单分数当能力真值。
5. **精度风险**：KV 量化/驱逐/压缩的收益高度依赖模型、数据集、任务，全部需在当前 workload 上做单变量 A/B 后再采用。
6. **安全边界**：多 Agent 与自主任务系统会引入提示注入、越权副作用、沙箱逃逸（Cognition 自报训练中触发四次 canary）；生产必须把确定性验证、deny 规则、OS 沙箱、预算时限作为硬配置，不依赖模型自觉。

---

### 主要来源索引

**KV Cache 论文**：PagedAttention arXiv:2309.06180 · SGLang arXiv:2312.07104 · DistServe arXiv:2401.09670 · KVQuant arXiv:2401.18079 · H2O arXiv:2306.14048 · SnapKV arXiv:2404.14469 · StreamingLLM arXiv:2309.17453 · LMCache arXiv:2510.09665 · Mooncake arXiv:2407.00079 · CacheGen arXiv:2310.07240 · FlashInfer arXiv:2501.01005

**多 Agent 论文**：MetaGPT arXiv:2308.00352 · ChatDev arXiv:2307.07924 · AutoGen arXiv:2308.08155 · AgentScope arXiv:2402.14034 · CAMEL arXiv:2303.17760 · Magentic-One arXiv:2411.04468 · 综述 arXiv:2501.06322 / arXiv:2502.14321

**自主任务论文**：ReAct arXiv:2210.03629 · Reflexion arXiv:2303.11366 · Generative Agents arXiv:2304.03442 · Lost in the Middle arXiv:2307.03172 · CodeAct arXiv:2402.01030 · SWE-bench arXiv:2310.06770 · SWE-agent arXiv:2405.15793 · OpenHands arXiv:2407.16741 · GAIA arXiv:2311.12983 · Terminal-Bench arXiv:2601.11868

**官方文档**：docs.vllm.ai · docs.sglang.ai · docs.lmcache.ai · langchain-ai.github.io/langgraph · docs.crewai.com · docs.agentscope.io · openai.github.io/openai-agents-python · anthropic.com/research/building-effective-agents · code.claude.com/docs · docs.cline.bot · aider.chat · tbench.ai
