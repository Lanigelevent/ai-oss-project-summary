# 底层架构三专题研究（扩充版 v2）：KV Cache / 多 Agent 协作 / 无人值守自主任务

> **研究日期**：2026-12-14 ｜ **版本**：v2 扩充版（v1 覆盖 30 个方案，v2 扩充至 **69 个方案**，新增 39 项）
> **定位**：对第十八轮（1276→1892 条）项目清单的**架构原理层补充**，按主题聚合，不与按能力码分散的项目清单重复。
> **摘要（60 字内）**：KV 缓存的完整技术栈、多 Agent 的协作范式与记忆架构、长程自主任务的可靠性工程与评测换轨。
> **口径**：性能数字均为原论文/官方在特定模型、硬件、负载下的报告值；不同来源基线不可直接横比。第三方转引、厂商自报均已标注。

---

## 总览

| 专题 | v1 | v2 | 新增重点 |
|---|---:|---:|---|
| 一、KV Cache 机制 | 12 | **30** | MLA / GQA / YOCO / CLA / YaRN / Flash(De)coding / Chunked Prefill / 投机解码 / KIVI / Ring Attention / FlexGen / TRT-LLM / HiCache |
| 二、多 Agent 协作框架 | 9 | **19** | Letta/MemGPT / Microsoft Agent Framework / smolagents / Agno / PydanticAI / Deep Agents / Mastra / Dify / Flowise |
| 三、无人值守自主任务 | 9 | **20** | Agentless / mini-SWE-agent / SWE-Gym / SWE-smith / Gemini CLI / OpenCode / Amp / Kiro / Cursor + 6 个评测基准 |

**跨主题三条主线**：

1. **KV Cache 是完整技术栈**：**模型结构（MLA/GQA/跨层共享）→ 位置编码（YaRN/NTK）→ 内核与调度（Flash/Chunked Prefill/投机解码）→ 访存量化（KIVI/KVQuant）→ 存储分层（PagedAttention/TRT-LLM/HiCache/Mooncake）→ 分布式长序列（Ring Attention）**。能改模型就改模型，不能改就逐层叠加。
2. **多 Agent 的分水岭是记忆/状态架构**：Letta 让 agent 自己管理记忆并有 sleep-time 异步整合；LangGraph/MAF 用 checkpoint + 类型化图保证确定性；smolagents 只管本次运行步骤日志；Agno/PydanticAI 把运行时与持久化分层。**AutoGen 与 Flowise 均已归档**是新立项必须知道的现状。
3. **长程自主任务的可靠性是系统属性**：harness engineering 六要素（沙箱权限/检查点/确定性自验证/上下文压缩/预算时限/可观测）。「简单」正在回归——Agentless（固定流水线）与 mini-SWE-agent（约 100 行）以极简脚手架取得有竞争力分数。评测口径换轨：SWE-bench Verified 已被 OpenAI 停报，METR 时间跨度提供跨模型连续刻度。

---

<a id="1"></a>
# 一、KV Cache 机制（30 个方案）

## 1.0 基本面与分层

```
KV bytes = 2 × n_layer × n_kv_head × d_head × seq_len × batch × bytes_per_elem
```

LLaMA-13B 单序列 KV 可达 1.7GB；序列长 512 时权重占显存约 98%，128K 时 KV 占约 84%（KVQuant 口径）。线性膨胀 → 分页与压缩；解码访存受限 → 缩减与内核融合；生命周期各异 → 复用、分离与分层。

| 层级 | 技术 | 是否需改模型 |
|---|---|---|
| 模型结构 | MLA / GQA / MQA / YOCO / CLA / MLKV | 是 |
| 位置编码 | YaRN / NTK / Dynamic RoPE scaling | 否（但影响缓存正确性） |
| 内核 | FlashAttention / FlashDecoding / FlashInfer | 否 |
| 调度 | Chunked Prefill / 投机解码 / 缓存感知调度 | 否 |
| 量化与驱逐 | KVQuant / KIVI / H2O / SnapKV / StreamingLLM | 否 |
| 存储与服务 | PagedAttention / vLLM 前缀缓存 / TRT-LLM / HiCache / LMCache / Mooncake / CacheGen / FlexGen | 否 |
| 分布式长序列 | Ring Attention / Striped Attention | 否（需多卡集群） |

## 1.1 模型结构级（6 项）

### ① MLA — 多头潜在注意力（DeepSeek-V2/V3/R1）
- **核心设计**：低秩 **KV 联合压缩**——每 token 的 K/V 压到潜向量 `c_t^KV = W_DKV·h_t`，推理只缓存 `c_t^KV` 加独立的 **decoupled RoPE 共享 key**；内容 key/value 的上投影可吸收进 query/output 投影，保持等价注意力，不似 GQA 牺牲表达力。
- **实现**：V2 旗舰 60 层、128 头、KV 压缩维 512、RoPE 头维 64；每 token cache 约 `4.5·d_h·l`，≈2.25 组 GQA。
- **场景/优势**：大模型长上下文、内存受限服务。相对 DeepSeek 67B **KV −93.3%**、最大生成吞吐 **5.76×**、训练成本省 42.5%。
- **局限**：需预训练期就采用或做适配训练；实现部署更复杂。
- **相关**：TransMLA（NeurIPS 2025）把 GQA 模型转为 MLA：LLaMA-2 KV −68.75% 仅掉 1.65%，93% 压缩下仍可用；转后可跑 DeepSeek 生态（vLLM 最高 10.6×）。
- **来源**：arXiv:2405.04434 · github.com/deepseek-ai/DeepSeek-V2 · arXiv:2502.07864

### ② GQA / MQA — 头级共享（工业默认）
- **核心设计**：MQA 所有 query 头共享 1 组 K/V；GQA 把 query 头分组、每组共享一组 K/V。KV 相对 MHA 压缩倍数 = `n_heads / n_kv`。
- **实现**：**Uptraining**——把 MHA 检查点 K/V 头按组均值池化，仅用原预训练算力 **5%** 继续训练即接近 MHA 质量。Llama 3.1 8B：32 头→8 组，KV 压缩 4×。
- **场景/优势**：通用 serving、既有模型改造；实现简单生态兼容。Llama 2/3、Mistral、Granite 普遍采用。
- **局限**：相比 MLA 牺牲部分表达力，MQA 降质更明显。**来源**：arXiv:2305.13245（EMNLP 2023）

### ③ YOCO — 只缓存一次（decoder-decoder）
- **核心设计**：下层 self-decoder 用高效自注意力（gated retention，恒定 KV、线性 prefill）编码全局 KV；上层 cross-decoder 用交叉注意力复用同一份 KV，整体仍表现为 decoder-only。
- **场景/优势**：超长上下文原生架构。65B 模型 **KV 内存约 −80×**；3B 模型 32K 总推理内存 −2×、1M 时 −9×；1M 上下文 prefill **71.8×**（512K 从 180s 降到 <6s）。
- **局限**：需重训新架构，非即插即用。**来源**：arXiv:2405.05254（NeurIPS 2024）

### ④ CLA — 跨层注意力共享
- **核心设计**：只在部分层算 K/V 投影，其余层复用前一层 KV；共享因子 2（CLA2）即相邻两层共享一份，**KV 再省 2×**。
- **实现**：与 MQA/GQA/MHA 正交可组合（CLA+MQA 帕累托最优）；兼容张量并行，但流水并行下共享层须在同一 stage 或跨 stage 通信。
- **关键澄清**：**不降低核心注意力解码带宽**——共享层仍需各自重读 KV；主要收益是内存容量与更大 batch。**来源**：arXiv:2405.12981（NeurIPS 2024）

### ⑤ MLKV 与其他跨层方案
跨层共享 K/V 头，KV 相比 MQA 再降最高 6×；MiniCache、LONO 同属此列。**场景**：KV 容量为核心瓶颈且模型可重训。**来源**：arXiv:2406.09297

### ⑥ 模型结构级选型
- **从头训练**：MLA（质量最优）或 YOCO/CLA（缓存最省），可叠加 GQA/MQA。
- **改造既有模型**：GQA uptraining（5% 算力）或 TransMLA。
- **不能改模型**：直接进入内核/调度/量化/存储层。

## 1.2 位置编码（2 项）

### ⑦ YaRN / NTK / RoPE scaling
- **脉络**：PI → NTK-aware（高频不缩放）→ Dynamic NTK（随序列动态调 scale）→ NTK-by-parts（按波长分段）→ **YaRN = NTK-by-parts + 注意力温度缩放** `softmax(qᵀk/(t√|D|))`，推荐 `√(1/t)=0.1·ln(s)+1`。
- **实现**：可等价缩放 RoPE 复数嵌入，零额外开销，兼容 FlashAttention 2。
- **效果**：相比前人方法训练 token 省 **10×**、步数省 **2.5×**（<原预训练 0.1% 数据）；Dynamic-YaRN 无需微调扩 >2×。
- **⚠ 与缓存耦合**：Dynamic Scaling 每步 scale 变化会改变所有 token 的 RoPE 嵌入——**必须先缓存未施加 RoPE 的 KV**，否则位置错位；直接影响 MLA decoupled RoPE 与前缀复用正确性。**来源**：arXiv:2309.00071

### ⑧ 位置外推与缓存正确性清单
动态缩放 → 缓存 pre-RoPE Key；投机解码树 → 兄弟节点共享 position id；前缀复用 → 哈希须含位置/LoRA ID；滑窗 → `max_attention_window` 分池。

## 1.3 内核与调度（5 项）

### ⑨ FlashAttention / FlashAttention-2
IO 感知**精确**注意力：HBM↔SRAM 分层 tiling + online softmax + kernel fusion + 反向重算，不物化 N×N 矩阵。HBM 访问最少数 9×，GPT-2 注意力最高 7.6×；FA-2 沿序列切分并行，A100 上 225 TFLOPs/s（约 72% MFU），较 v1 快 1.7–3×。arXiv:2205.14135 / 2307.08691

### ⑩ FlashDecoding — 解码期 split-KV
解码时 query 长=1，FlashAttention 只能并行 batch×heads，小 batch 下 SM 空闲；沿 **KV 序列长度切块**，各块算局部 softmax，再用 **log-sum-exp 归约**合并。CodeLlama-34B 上 512→64k 解码最高 **8×**，长序列下运行时间近乎恒定。**局限**：归约开销与 `num_splits` 调参；短序列/大 batch 收益小。Stanford CRFM 博客 · 集成于 FA≥2.2

### ⑪ FlashInfer — 异构 KV 布局 kernel 引擎
为 paged / block-sparse / prefix-sharing / tree decoding 提供 JIT 特化 kernel；`log-sum-exp` 组合实现 attention composition。ITL −29–69%、长上下文延迟 −28–30%、并行生成 +13–17%（MLSys 2025 Best Paper）。**局限**：不管理内存策略，需与 PagedAttention/RadixAttention 配合。arXiv:2501.01005

### ⑫ Chunked Prefill / Sarathi-Serve — 消除 TBT 尖峰
长 prompt 切成等大块；每轮**先放所有在跑 decode token，再用 prefill chunk 填满 token budget**（stall-free batching）。相对 vLLM：Mistral-7B 单卡容量 2.6×、Yi-34B 双卡 3.7×、Falcon-180B 5.6×；消融显示仅混合不切块 TBT P99 0.68s、联合 0.14s。**局限**：chunk 太小 → prefill 重复读 KV（512 块开销至多约 25%，128 块比 512 在 Yi-34B 慢约 30%）。vLLM 用 `max_num_batched_tokens`（常见 2048）。arXiv:2308.16369 / 2403.02310（OSDI'24）

### ⑬ 投机解码及其 KV 影响
小模型/多头/特征级草稿 + target 批量验证，严格拒绝采样**分布无损**（2–3×）；EAGLE LLaMA2-70B 2.7–3.5×；MTP（DeepSeek-V3）预训练自投机。
**⚠ KV 四大坑**：① 验证 K 个 token 写 KV，拒绝后须回滚（scratch KV buffer 先写后提交）；② 树形草稿 KV 冗余——BMV（ATC'26）报告 EAGLE-3 上 **91.6–96.3% 验证 KV 最终被丢弃**、89.7–94.5% 验证 FLOPs 浪费在被拒分支；③ 草稿模型额外 KV，Medusa/EAGLE 常预分配满上下文 buffer 易 OOM（SpecMemo）；④ 激进 KV 量化破坏接受率。
**场景**：低 batch、延迟敏感；大 batch/高熵生成收益下降。arXiv:2211.17192 / 2401.15077 / 2506.01986

## 1.4 量化与驱逐（6 项）

### ⑭ KVQuant — per-channel Key + pre-RoPE 量化
Key 在 RoPE 前有 per-channel 离群、Value 无稳定通道离群 → per-channel Key + pre-RoPE，Value 按 token；非均匀量化（敏感度加权 k-means）+ Dense-Sparse 离群分离 + Q-Norm + sink 保 fp16。3-bit perplexity 5.76 vs fp16 5.68，缓存约 **4.8×** 缩减；1M 上下文可进单张 A100-80GB。**局限**：需离线校准与专用 kernel；「装得下」≠「用得好」。arXiv:2401.18079

### ⑮ KIVI — 免调优 2-bit 量化
Key 按 **channel** 量化（固定通道离群），Value 按 **token** 量化；cache 分 grouped（量化）+ residual（默认 128 高精度），residual 满再按组量化。Llama-2/Falcon/Mistral 几乎无损，峰值内存（含权重）**−2.6×**、batch 最高 4×、吞吐 **2.35–3.47×**；已集成 HF Transformers（quanto/HQQ）。**局限**：2-bit 在长上下文/极端压缩下精度风险。arXiv:2402.02750（ICML 2024）

### ⑯ H2O — 解码 heavy hitter 驱逐
注意力分数高度稀疏（>95%）且幂律；预算在 recent + heavy hitters + 初始 sink 间平衡，累计注意力分数作重要性，形式化为动态子模问题。OPT-30B 20% 预算接近全缓存。**局限**：对长 prompt 无效、休眠 token 问题、驱逐不可逆、按 head 碎片化。arXiv:2306.14048

### ⑰ SnapKV — 长 prompt 观察窗口压缩
用提示**尾部观察窗口**的注意力为前缀位置投票，prefill 结束时一次选 top-k；max-pool smoothing 避免孤立高分 token。16K 输入生成 **3.6×**、内存 **8.2×**，单卡约 380K 上下文。**局限**：attention drift 时失效、未定义驱逐后 RoPE 重编号、不加速 prefill。arXiv:2404.14469（NeurIPS 2024）

### ⑱ StreamingLLM — attention sink 与流式无限
初始 token 总吸收大量注意力；朴素滑窗逐出首 token 使困惑度 9.59→3359.95。Rolling KV = 4 个 sink + 最近 N 个，位置按缓存内位置**重编号**（需缓存旋转前 Key）。4M token 稳定、比滑窗+重计算快 22.2×。**⚠ 不扩展上下文窗口、无长期记忆**。arXiv:2309.17453（ICLR 2024）

### ⑲ 量化/驱逐共性风险
精度收益高度依赖模型与任务，须做单变量 A/B；压缩与投机解码的数值精度冲突；驱逐不可逆。

## 1.5 跨请求复用与服务系统（9 项）

### ⑳ PagedAttention / vLLM — 显存分页
虚拟内存思想：KV 切固定 block、物理显存无需连续、block table 映射、引用计数 + CoW。同延迟 ShareGPT 请求速率比 Orca 最优版 1.7–2.7×；beam width=6 省 37.6–55.2% 显存。**局限**：算子比极致优化版慢 20–26%；只缓存完整块。arXiv:2309.06180（SOSP 2023）

### ㉑ RadixAttention / SGLang — 基数树前缀复用
请求后 KV 保留在 CPU 侧基数树、页=1 token；LRU 优先淘汰叶子护公共祖先；缓存感知调度按匹配前缀长度排序。端到端吞吐最高 **6.4×**、TTFT 最多 −3.7×，生产命中率 52–74%。arXiv:2312.07104（NeurIPS 2024）

### ㉒ vLLM 自动前缀缓存 — 哈希表路线
`hash(prefix tokens + block tokens) → 物理块` + 全局哈希表 LRU；V1 含父哈希/LoRA ID/多模态哈希、`cache_salt` 租户隔离。V1 即使 0% 命中也几乎无退化；V0 因 CPU 开销默认关。**局限**：块边界导致小粒度前缀不命中。vLLM docs / RFC #2614

### ㉓ DistServe — PD 分离
计算密集 prefill 与访存密集 decode 分卡，按 TTFT/TPOT 双 SLO 独立共优化 GPU 数与并行策略，以 goodput 为目标。v1 4.48×/10.2×，v3 7.4×/12.6×。**⚠ 官方明确不提高总吞吐**，只解决 SLO 独立调优与尾延迟。arXiv:2401.09670（OSDI 2024）

### ㉔ TensorRT-LLM KV Cache — 优先级驱逐与 host offload
固定 token 数 block 池（每 block 打包多层，大小须为 >1 的 2 幂）；按 attention window 分池；**radix search tree** 做跨请求前缀复用；**优先级 LRU**（0–100）+ `TokenRangeRetentionConfig` 给 system prompt 设高优先级；`host_cache_size` 把被驱逐块拷到主机内存仍可复用；`cache_salt` 租户隔离；KV 事件 API 支持缓存感知路由。优先级驱逐内部基准命中率约 +20%；复用 block 从 64→8 token 可使 TTFT 提约 7%；官方博客称 TTFT 最高 5×。**局限**：多池静态分配非最优；当前仅叶节点可驱逐。NVIDIA 官方文档

### ㉕ SGLang HiCache — L1/L2/L3 分层
L1=GPU HBM（实例私有）、L2=主机 DRAM（节点私有）、L3=分布式存储（文件/Mooncake/HF3FS/NIXL，跨实例共享）；**HiRadixTree** 记录 KV 所在层与 prefetch/write-back；三种写回策略。参数：`--hicache-ratio`/`--hicache-size`（主机池须大于设备池）、`--page-size`（大页省元数据但降命中）。**局限**：容量与命中率非线性；PD 分离下有一致性挑战。SGLang 官方文档

### ㉖ LMCache — 引擎外分层缓存
GPU→CPU DRAM(pinned hot)→NVMe→远程(Redis/Mooncake) 多级；默认 256 token chunk、LRU、NUMA 感知、零拷贝；Controller API 支持 lookup/clear/compress/move/pin 与 KV-aware routing。multi-round QA 吞吐最高 **15×**、PD 场景 TTFT −1.53–1.84×。**局限**：远程加载可能慢于 prefill。arXiv:2510.09665

### ㉗ Mooncake — 以 KV 为中心的分离式架构
KV 放进 CPU DRAM + NVMe + RDMA 分布式池；Conductor 按前缀匹配长度与传输/排队/执行时间选 prefill 实例并做 SLO 预测性早拒；Transfer Engine 基于 GPUDirect RDMA 与增量 prefill 重叠。**FAST 2025 正式版**：请求容量 +59%–498%，Kimi A800 比旧 vLLM 多处理 115%。**局限**：依赖 RDMA + 大量 CPU/SSD。arXiv:2407.00079（FAST 2025 Best Paper）

### ㉘ CacheGen — KV 传输压缩
解决远程获取 KV 的网络延迟：Δ 编码 + 敏感度加权 + 算术编码；上下文切 chunk（默认 1.5K token）多压缩级别，按带宽选级别或退回文本重算（类视频流自适应）。体积 **3.7–4.3×** 缩减、总延迟 −2.7–3.2×、TTFT 3.1–4.7×，与 H2O 正交。**局限**：需离线预编码、易变上下文不适合。arXiv:2310.07240（SIGCOMM 2024）

## 1.6 离线与分布式（2 项）

### ㉙ FlexGen — 单 GPU offload 引擎
权重/激活/KV 统一放进 GPU + CPU DRAM + NVMe 三级，用**线性规划**搜索「张量放哪、何时搬」；4-bit 细粒度分组量化；KV 在 CPU 时把注意力计算**委托给 CPU** 避免搬回 GPU。单张 T4(16GB)+208GB DRAM+1.5TB SSD 跑 OPT-175B：同 5000s 延迟下有效 batch 64、吞吐比 DeepSpeed Zero-Inference 高 **>40×**；4-bit 后 batch 144、吞吐约 **100×**。**局限**：以延迟换吞吐，仅适合**离线批量**，不适合交互式服务。arXiv:2303.06865（ICML 2023）

### ㉚ Ring Attention / Striped Attention — 分布式长序列
序列沿长度切块分到多设备成环；每设备持本地 Q 块，算 blockwise 注意力与 FFN 同时把 KV 发下一设备、从上一设备接收，**通信与计算完全重叠**；在线 softmax 逐块累积，无近似。长度随设备数线性扩展；TPUv4-1024 上 7B 上下文达 **10M**（基线 20K/40K）。Striped Attention 修复因果掩码负载不均，A100 端到端 1.45×@256k。**局限**：需序列并行集群；掩盖通信需块大小 `c ≥ F/B`。arXiv:2310.01889 / 2311.09431

## 1.7 KV 专题选型决策

| 处境 | 首选方案 | 补充 |
|---|---|---|
| 从头训练大模型 | MLA 或 YOCO/CLA | 叠加 GQA |
| 改造既有 MHA 模型 | GQA uptraining（5% 算力）/ TransMLA | — |
| 通用在线 serving | PagedAttention + 自动前缀缓存 + Chunked Prefill | FlashInfer |
| 双 SLO 严格（TTFT/TPOT） | PD 分离 + LMCache/HiCache | — |
| 显存不足 | KIVI / KVQuant | 叠加 H2O/SnapKV |
| 纯流式对话 | StreamingLLM | 注意无长期记忆 |
| 多实例集群前缀复用 | HiCache L3 / Mooncake | CacheGen 传输压缩 |
| 低延迟交互 | 投机解码（EAGLE）+ FlashDecoding | 管理树 KV 回滚 |
| 百万级长序列 | YaRN/NTK + Ring Attention + YOCO | FlashDecoding |
| 离线批量超大模型 | FlexGen | 4-bit 量化 |

**易踩的坑**：Dynamic RoPE scaling 必须缓存 pre-RoPE KV；投机解码要管理 KV 回滚与草稿 buffer；前缀复用要考虑优先级与租户隔离；chunked prefill chunk 过小反而降效；KV 量化与投机草稿精度冲突。

---

<a id="2"></a>
# 二、多 Agent 协作框架（19 个）

## 2.1 六种架构族

| 架构族 | 代表 | 第一抽象 | 谁决定下一步 | 状态落点 |
|---|---|---|---|---|
| 角色流水线 | MetaGPT / ChatDev | 角色 + SOP | 预定义流程 | 结构化产物 |
| 对话/事件驱动 | AutoGen / AgentScope / CAMEL | 消息 | LLM 或调度器 | 消息池/事件流 |
| 图/状态机 | LangGraph / MAF Workflow | 状态图/类型化图 | 开发者显式定义 | 共享 State + checkpoint |
| 任务委派 | CrewAI / OpenAI Agents SDK | 任务/handoff | 经理或分诊 Agent | 任务输出/Flow |
| 账本驱动 | Magentic-One | 任务+进度账本 | 强 Orchestrator | 双 Ledger |
| 状态化运行时 | Letta / Agno / PydanticAI / Mastra | 记忆块/会话表 | Agent 自主或工作流 | 数据库/笔记本 |

## 2.2 v1 已有九框架（精简复盘）

### ① MetaGPT — SOP 角色流水线
`Code = SOP(Team)`，产品/架构/项目/工程/QA 按流水线交换结构化产物；共享消息池 + 订阅；工程师跑单测递归自修。HumanEval 85.9%、MBPP 87.7%（较直接 GPT-4 相对 +28.2%）。局限：角色流程固定、泛化弱。arXiv:2308.00352（ICLR 2024 Oral）

### ② ChatDev — Chat Chain 瀑布
设计/编码/测试/文档四阶段，每阶段拆原子子任务、每节点两角色对话；Communicative Dehallucination + 分段记忆。平均 409.84 秒 / 0.2967 美元一个软件。局限：瀑布僵硬。arXiv:2307.07924

### ③ AutoGen — 对话/事件驱动（⚠ 已归档）
ConversableAgent + GroupChat；v0.4 重构为 actor 事件总线（Core/AgentChat/Extensions）。OptiGuide 代码 430+→100 行；多 Agent 识别不安全代码 F1 +8%/+35%。**2026-11 已归档**，新项目用 Microsoft Agent Framework 或 AG2 分支。arXiv:2308.08155

### ④ AgentScope — 消息与容错平台
Message 为核心、MsgHub 群播、Pipeline、actor 分布式（本地/分布式同一份代码）、服务级重试与规则纠正；2.0 加类型化事件流、权限 HITL、沙箱。局限：2.0 破坏性变更。arXiv:2402.14034

### ⑤ CAMEL — 角色扮演与数据生成
Role-Playing + Inception Prompting；演化出 Workforce/Memory/Toolkit/MCP；社区 OASIS 做百万 Agent 社会模拟。局限：对话漂移、生产指引弱。arXiv:2303.17760（NeurIPS 2023）

### ⑥ LangGraph — 图/状态机
State + Node + Edge；Pregel superstep 并行同步；Send fan-out、Command 携带控制流；checkpointer 每步快照、interrupt 暂停恢复、时间回溯、durable execution；Supervisor/Swarm/Hierarchical。控制粒度最高但学习曲线陡。github.com/langchain-ai/langgraph

### ⑦ CrewAI — 角色任务委派
Crew（角色/工具）+ Task + Process（sequential/hierarchical）；Flows 提供 `@start`/`@listen`/`@router` 事件驱动。局限：Crew 内 handoff 靠提示驱动。docs.crewai.com

### ⑧ OpenAI Swarm（归档）/ Agents SDK
Agent + Handoff（实现为特殊工具调用）；SDK 增加 Guardrail（tripwire）、Session、默认 Tracing、MCP、agents-as-tools、Sandbox agents。局限：handoff 由 LLM 决策不透明，需 max_turns。Swarm 仅教学。

### ⑨ Magentic-One — 账本驱动自适应
Orchestrator + WebSurfer/FileSurfer/Coder/ComputerTerminal；Task Ledger + Progress Ledger 双循环，`max_stalls=3` 停滞重规划。GAIA 38%、AssistantBench 27.7%、WebArena 32.8%。局限：单任务数美元数十分钟、安全风险实例、建议 Docker 隔离。arXiv:2411.04468

## 2.3 v2 新增十框架

### ⑩ Letta（原 MemGPT）— 记忆就是产品
- **核心设计**：把上下文窗口当 RAM、外部存储当磁盘（arXiv:2310.08560）。三层：**core memory blocks**（常驻 system prompt、agent 可自编辑、可共享做协调原语）/ **recall**（对话历史）/ **archival**（向量库，按需读写）。
- **实现**：状态落 PostgreSQL + pgvector 或 SQLite；REST + Python/TS SDK；模型无关，跨会话/跨模型/跨重启连续。块结构含 label/description/value/limit，`description` 决定 agent 会不会用它；可设 `read_only`。
- **Sleep-time compute**：后台第二个 agent 在关键路径外编辑主 agent 记忆块，可用更强模型。论文 arXiv:2504.13171 报告同精度减少约 **5×** 测试期算力，增预算还提升准确率 13–18%；查询可预测性高时收益大。
- **局限**：记忆腐化（矛盾事实、块膨胀、silent drift）、token 成本；2026-03 版本移除块字符上限校验，成本控制需自理；archival 不会自动因溢出填充、与 blocks 不自动同步。**来源**：docs.letta.com · github.com/letta-ai/letta

### ⑪ Microsoft Agent Framework — AutoGen + SK 的继任者
- **定位**：2026-04-02 发 1.0，官方称 AutoGen 与 Semantic Kernel 的直接继任者；AutoGen 挂维护横幅，SK README 指向 AF。
- **三大支柱**：Agents（单 agent loop）+ Harness（长任务：计划/待办、上下文压缩、文件与记忆）+ Workflows（类型化图：顺序/并发/handoff/group chat，支持 checkpoint、streaming、HITL、time-travel、OpenTelemetry）。
- **状态**：`AgentSession` 承担多轮状态；context providers（Mem0/Redis/Neo4j）；Foundry 提供服务器端持久会话历史（生产推荐）。
- **与 AutoGen 核心差异**：**数据流而非消息广播**——显式、类型安全、无广播。
- **局限**：.NET 生态最好，Python 端部分集成仍为预览；分布式运行时支持口径不一，需按版本核验。learn.microsoft.com/agent-framework

### ⑫ Semantic Kernel — 存量系统
Kernel（服务注册/插件调度/依赖注入）+ Plugin（`KernelFunction`）+ 过滤器/遥测。Memory 已剥离为插件（ADR-0013，`TextMemoryPlugin` + `IMemoryStore`）。官方口径：存量继续用并规划迁移 AF，**新项目推荐 AF**。

### ⑬ smolagents — 代码即动作
约 1000 行：`MultiStepAgent` 模板方法，`CodeAgent`（LLM 写 Python 动作并 exec）与 `ToolCallingAgent`。内存是**步骤日志**（SystemPromptStep/TaskStep/ActionStep/PlanningStep/FinalAnswerStep），支持 `memory.replay()`；**无跨会话记忆原语**。执行器可选 local(AST)/Docker/E2B/Modal，默认禁 unsafe import。表达力强，代价是语法错误与必须沙箱。huggingface.co/docs/smolagents

### ⑭ Agno（原 Phidata）— 自托管多租户平台
三层：SDK（agents/teams/workflows + 100+ 工具包）+ AgentOS 运行时（FastAPI + MCP，80+ 端点、持久队列、OTel）+ Control Plane。存储表 `agno_sessions/agno_runs/agno_memories/...`，后端可选 Postgres/SQLite/Mongo/Redis。**v3.0**：runs 从 sessions blob 拆表（会话写入常量成本）、工具结果与媒体卸载上下文（113KB 图片从约 15.1 万字符降到约 2900）、持久队列先落库、按用户隔离。局限：平台耦合重、Python-only、v3 需迁移。docs.agno.com

### ⑮ PydanticAI — 类型安全 agent loop
内部基于 `pydantic-graph` 的 4 节点图；对外 `Agent` + `RunContext` 依赖注入 + Pydantic 校验输出。**Harness 分层**：会话存储 → StepPersistence（每次工具调用边界快照，可恢复/分叉）→ Memory（Markdown 笔记本 `MEMORY.md`，仅变化时注入以保持 prompt 前缀缓存，`namespace` 由应用代码解析）→ 持久执行（Temporal/DBOS 等）。**不内置语义检索**（字面文本搜索）。局限：Harness 仍 0.x、API 变动。ai.pydantic.dev

### ⑯ LangChain Deep Agents — 长任务 harness
基于 LangGraph 的 batteries-included harness（2026-03 发布，MIT，1.0 前 API 可变）。上下文工程四件套：**输入上下文 / 压缩（大输出落盘）/ 隔离（子 agent 只回传最终）/ 长期记忆（虚拟文件系统跨线程）**。中间件栈：Filesystem / SubAgent / Summarization / AnthropicPromptCaching / PatchToolCalls（TodoList 自 v0.7 需显式启用）。局限：抽象厚，低层控制需回退 LangGraph。

### ⑰ Mastra — TypeScript 全家桶
Agents + Workflows（typed `.then/.commit`、重试分支）+ Server + Studio + scorers/tracing。记忆四类：Message history / Working memory（Markdown 便签或 Zod schema，**默认 resource 作用域跨线程共享**）/ Semantic recall / Observational memory（后台 agent 压缩旧消息，需存储适配器否则静默关闭）。支持 `scopes`（org:/resource:/thread:）。mastra.ai

### ⑱ Dify — 低代码 LLMOps
多服务容器编排（Flask API + Celery + Next.js + Postgres/Redis/向量库）；新版拆出 `dify-agent`（FastAPI+pydantic-ai）与 `dify-agent-runtime`（Go，landlock 沙箱）。记忆：Chatflow 多轮 + 会话变量 + `TokenBufferMemory`；Workflow 无内置记忆。优点 RAG/知识库开箱，代价多容器运维、自定义粒度受限。

### ⑲ Flowise — ⚠ 已归档
LangChain.js 节点可视化包装，Agentflow v2 支持多 agent 图/HITL/MCP。**2026-08 仓库归档、2026-08-31 EOL**，核心团队退出，代码留作 Apache 2.0 供 fork；官方解释「开发者转向编码 agent，刚性低代码工作流触复杂度上限」。归档前版本有 CVE-2025-59528（CVSS 10.0，需 ≥3.0.6）。**新建项目不要选**。

## 2.4 选型速查（2026-12）

| 需求 | 首选 | 备选 |
|---|---|---|
| 记忆就是产品 / 跨会话画像 | Letta | Mastra observational memory |
| 企业合规、图式确定性 | Microsoft Agent Framework | LangGraph |
| 旧 AutoGen 项目迁移 | AF（官方继任） | AG2（社区谱系） |
| 最小抽象 / 代码即动作 | smolagents（配沙箱） | — |
| 自托管多租户 | Agno AgentOS | Dify |
| TypeScript 产品 | Mastra | — |
| OpenAI 前沿模型 + 沙盒工作区 | OpenAI Agents SDK（锁版本） | — |
| 深度研究/编码长任务 | Deep Agents | LangGraph |
| 低代码可视化 | Dify | Flowise 仅存量/fork |

**版本号警示**：AF 分布式运行时口径不一；PydanticAI Harness 0.x、Deep Agents 未发 1.0、Agno 3.x 均在变动期；引用前看仓库 tag。

---

<a id="3"></a>
# 三、无人值守自主任务系统（20 项）

## 3.1 核心原语与六要素

| 范式 | 机制 | 代表 |
|---|---|---|
| ReAct | Thought→Action→Observation | 所有现代 agent 默认循环 |
| Plan-Execute-Replan | 子任务队列 + 反馈重排 | 通用长程 |
| Reflexion | Actor/Evaluator/Self-Reflection + episodic memory | arXiv:2303.11366，HumanEval 91.0% |
| CodeAct | 可执行代码统一动作空间 | arXiv:2402.01030，+20% 成功率、少约 30% 动作 |
| ACI | 为 LM 专设命令与反馈格式 | SWE-agent，比 shell-only +64% |

**harness engineering 六要素**：① 记忆/检查点；② 沙箱权限（每任务隔离容器、默认断网）；③ 自验证（外部确定性检查挂 Stop hook）；④ 上下文（压缩 + 子代理隔离 + 分区加载）；⑤ 失败恢复（预算/回滚/反思/人工接管）；⑥ 可观测（引用、日志、测试输出作证据链）。

## 3.2 v1 已有九系统（精简复盘）

### ① Devin / SWE 系列（闭源）
shell+编辑器+浏览器+沙箱；评测严谨（移除 git remote、限时 45 分钟、结束重放原始测试防作弊），SWE-bench 13.86%，72% 通过题需 10 分钟以上。**局限**：闭源、厂商数字混用 harness；SWE-2.1 训练中沙箱 canary 逃逸触发四次。

### ② SWE-agent — ACI
小而简单的动作集 + guardrails + 每轮简明反馈；GPT-4 Turbo 全量 12.47%、HumanEvalFix 约 87.7%；ACI 比 shell-only 相对 +64%；均值 $1.59/实例。arXiv:2405.15793

### ③ OpenHands（原 OpenDevin）
Agent 抽象 + **只追加事件流**（含累计成本与委派元数据）+ Docker Runtime。事件流可复现可审计；内置 15 个 benchmark。arXiv:2407.16741（ICLR 2025）

### ④ AutoGPT — 历史地位警示
Classic 明确 unsupported、含已知漏洞仅供教育；Platform 是 block 图 builder，PolyForm Shield 1.0（非 OSI、含竞品限制）；无官方迁移工具。

### ⑤ Claude Code — 工业级 harness
七种 steer（CLAUDE.md/rules/skills/subagents/hooks/output styles/system prompt）；自动 compaction、每提示 checkpoint、`/rewind` 跨 session；子代理独立上下文只回传最终结果、可嵌套 5 层；Stop hook 强制验证（连续阻断 8 次强制结束）。**局限**：规则匹配工具调用而非意图；每轮全量重发上下文成本高。

### ⑥ Codex — 云端隔离
每会话独立容器、任务期间禁网；AGENTS.md 多层级；每任务提供引用/日志/测试输出证据链；官方称 GPT-5-Codex 可独立工作 7 小时以上。

### ⑦ Cline — Plan/Act + shadow Git
Plan 只读探索、Act 保留上下文；独立 shadow Git 每次调用提交、三种恢复；Focus Chain 每 6 条重注 todo；`/deep-planning` 产出计划后开干净上下文新任务。

### ⑧ Aider — 终端结对
code/ask/help + architect 模式；tree-sitter repo map 按对话挑签名；每次改动自动 commit + lint/test。**局限**：无沙箱/权限栈、无跨会话 checkpoint、一次一仓，是结对非无人值守。

### ⑨ OpenManus / Manus
OpenManus：MIT、模型无关、工具含 PythonExecute/搜索/browser-use；**不支持断点续传**。Manus：闭源、每会话专属云 VM、多代理 + CodeAct，Wide Research 可调度上百完整实例。

## 3.3 v2 新增七系统

### ⑩ Agentless — 故意「不做 agent」
固定三阶段——**localization**（层级：文件→类/函数→编辑位置，LLM + 经典 IR）→ **repair**（生成多个候选 diff）→ **patch validation**（回归测试 + 生成复现测试筛选重排）。作者指出 agent 三类问题：工具抽象复杂、规划失控（常 30–40 轮）、自我反思弱。SWE-bench Lite 原论文 GPT-4o **27.33%**（82 修复，$0.34/issue）；2024-12 接 Claude 3.5 Sonnet 后 Lite **40.7% / Verified 50.8%**。**局限**：不探索不回溯，难处理需探索性问题；作者发现 Lite 存在金标准 patch 藏在描述（4.3%）、缺关键信息（10%）、误导解法（5%），提出过滤版 Lite-S。arXiv:2407.01489

### ⑪ mini-SWE-agent — 约 100 行复现有效基线
约 100 行 Python（+env/model/script 共约 200 行），`subprocess.run` 让每个动作互相独立（不保持有状态 shell），历史完全线性便于调试；支持 local/docker/podman/singularity/apptainer。官网称 >74% SWE-bench Verified；SWE-bench 官方现用其作统一 harness：Claude 4.5 Opus (high) 76.8%（$0.75）、Gemini 3 Flash 75.8%（$0.36）、MiniMax M2.5 75.8%（$0.07）。**局限**：无状态 shell 弱于 SWE-agent 专用 ACI；价值在于**公平基线与可复制性**。mini-agent.ai

### ⑫ SWE-Gym — 第一个面向「训练」的 SWE 环境
2,438 个真实任务实例（11 个 Python 仓库，含可执行环境、单测、自然语言任务），另 Lite 234 / Raw 64,689；GPT-4o 与 Claude 3.5 Sonnet 采样轨迹做拒绝采样微调，训 ORM 做 best-of-n。<500 条轨迹微调 +14% 绝对提升；配合 best-of-16 verifier 达 **Verified 32.0% / Lite 26.0%**（当时开源 SOTA）。**局限**：限 11 个 Python 仓库；标签来自专家轨迹而非 on-policy RL。ICML 2025 · arXiv:2412.21139

### ⑬ SWE-smith — 合成千级缺陷任务
把任意 Python 仓库做成 Docker 环境，用四种策略（程序实体/程序化修改/组合缺陷/PR 反向合并）合成破坏测试的任务，LM 生成 issue 风格描述；共享执行环境降存储。**50k+ 实例、128 个仓库**；SWE-agent-LM-32B 达 **40.2% pass@1**。NeurIPS 2025 D&B Spotlight · arXiv:2504.21798。局限：合成 bug 与真实缺陷分布有差异、仅 Python。

### ⑭ SWE-bench Multimodal
517 个含视觉元素的真实 issue（截图/设计稿/示意图/视觉报错），多为 JS 前端；v2 保留 480 条可复现。ICLR 2025。初期最好 o3 GUIRepair 约 36%；2026 第三方普遍 43–46%，厂商自报更高需标注。局限：集小、噪声高、issue id 可能泄露 PR 号（部分评测禁网）。

### ⑮ Gemini CLI
Apache 2.0 开源终端 agent；Gemini 3、1M 上下文、多模态、Google Search grounding、MCP；GEMINI.md、checkpointing、hooks、Plan 模式、subagents、headless。**免费额度 60 req/min、1000 req/day**。局限：主要对接 Gemini，安全基于工具确认+信任文件夹+沙箱，长期无人值守需额外封装。

### ⑯ OpenCode
MIT 开源编码 agent，桌面/TUI/移动端/SDK 四入口；经 Models.dev 接入 **200+ 供应商**（含本地模型）；多会话并行、插件、MCP、自定义 agent、SKILL.md、`/undo`。模型中立性强；代价是默认配置较重、需自选模型。

### ⑰ Amp（Sourcegraph）
**有观点的设计**：不做模型选择器，只给 Smart（Claude Opus 4.5 + 完整 sub-agent）与 Rush（快省）两模式；专用 **Finder** sub-agent（基于十年 code search 经验）与 **Oracle**（深度推理外包，创始人称约八成问题直接解决）；Orbs（每线程一远程机器，关笔记本仍继续）、Portals、Multiplayer、Linear/CI/schedule 触发。局限：控制权换简单性、云端数据外流依赖；案例接近宣传。

### ⑱ Kiro（AWS）
**Spec-driven Development**：提示→requirements（EARS 表示法）→design→tasks→并行 agent 实现；自动化推理检查需求矛盾，property-based tests 查边界；steering 规则、hooks、MCP、ACP 协议、多端。优势结构化可评审；代价「比直接写代码慢」但质量与文档更好；credit 计费需预期管理。

### ⑲ Cursor Agent 模式
读写代码/搜索/调用 MCP/终端/联网，递归执行工具至完成；Yolo 模式、guardrails 允许拒绝清单、Rules、Skills、TDD/Git PR 工作流、浏览器截图自测。⚠ 历史上 agent 有**最多 25 次工具调用**上限，达到需手动 Continue；长对话易偏题，官方建议适时新开对话。

## 3.4 评测基准（6 项）

### ⑳ WebArena
自托管可复现网页环境（Docker，9 万商品/12.7 万帖子/300 仓库），文本 DOM + 截图两种观测，**812 个模板任务**，按**功能正确性**评分而非动作序列。原论文 GPT-4 CoT 11.70%（去不可完成提示后 14.41%），人类 78.24%；WebArena-Verified 2026 已有 Kimi K3 71.6% 等（多为自报）。局限：环境重、模板变体难度差异大。

### ㉑ OSWorld
真实计算机环境（Ubuntu/Windows/macOS），**369 个任务** + 43 Windows 任务，134 个执行式评测函数。原论文人类 >72.36%，最好模型仅 12.24%；OSWorld-Verified 2026 前列约 86%，但不同步数上限不可比。OSWorld-G 的 grounding 改善可把成绩从 23% 提到 51%。局限：虚拟机环境脆弱；2026-06 宣布 OSWorld 2.0。

### ㉒ τ-bench / τ² / τ³
语言模型模拟用户与 agent 动态对话，agent 持领域 API 与政策指南；按对话结束时的**数据库状态**评分；提出 **pass^k** 衡量一致性。原论文 GPT-4o 成功率 <50%、零售域 pass^8 <25%。τ² 加双控制与电信域；τ³ 加全双工语音 τ-voice、知识检索 τ-knowledge、银行业。局限：高度依赖用户模拟器与判定协议。

### ㉓ BFCL
Berkeley Function Calling Leaderboard：AST 评测（v1）→ 企业函数（v2）→ 多轮（v3）→ agentic 整体（v4）；区分原生 FC 与 Prompt 模式，评幻觉/相关性/格式/延迟/成本。2026-04 Overall 前五：Claude Opus 4.5 (FC) 77.47%。局限：不是开放式自主行动评测，自报与独立运行混合，FC 与 Prompt 不可混比。

### ㉔ AgentBench
8 个交互环境多轮评测（ICLR 2024）；GPT-4 总分 4.41，开源 chatglm2 仅 1.31；主要失败是步数上限 TLE 而非上下文长度。现多作历史基线。

### ㉕ METR 时间跨度
指标是 **50% time horizon**——agent 以 50% 概率能独立完成的任务对应的人类专家耗时；拟合成功率随人类时长的逻辑回归曲线，每任务跑 6 次，人工检查 reward hack。原论文约**每 7 个月翻倍**，2026-11 更新为约 **3.6 个月**；GPT-5.1-Codex-Max 50% 约 2h40m，第三方榜 Claude Opus 4.6 约 11h59m。**局限**：置信区间宽常重叠；>16 小时测量不可靠；任务限软件/ML/安全可自动评分领域；视觉计算机操作时间跨度比软件短 40–100 倍。arXiv:2503.14499

## 3.5 评测口径总结

| 基准 | 测什么 | 陷阱 |
|---|---|---|
| SWE-bench / Verified | 真实 issue 修复 | Verified 已被 OpenAI 停报（≥59.4% 测试缺陷 + 污染）；Pro 约 30% 缺陷 |
| SWE-bench Multimodal | 视觉软件任务 | 集小、噪声高 |
| OSWorld | 桌面跨应用操作 | 环境脆弱、步数上限不可比 |
| WebArena | 网页操作 | 模板变体难度差大 |
| τ-bench | 工具+用户对话+规则 | 协议差异导致同模型分数差异明显 |
| BFCL | 函数调用 API | 非开放式自主行动 |
| AgentBench | 多环境（历史基线） | 任务偏老 |
| METR | 长周期连续刻度 | CI 宽、领域受限 |

**三条读榜原则**：① 系统 + 脚手架决定分数——同模型换 harness 可差 10–20 个百分点；② 优先看「是否审计 harness + 是否公开轨迹 + 成本与步数」而非单一百分比；③ 生产选型叠加自建私有任务集。

---

<a id="4"></a>
# 四、与知识库的衔接与补录建议

库内相关条目按能力码分散：KV 55 条（C1 23 / C2 14 / C3 8 / C4 14 / C10 11）；多 Agent 97 条（A10 53 / A2 29 / A5 19）；自主任务 148 条（A3 19 / A6 26 / A7 34 / B5 17 / F10 27 / F5 34）。

v1 已列 6 个补录建议；v2 新增建议如下（均须走既有流水线，不得直接编辑方向文档）：

| 项目 | 建议主码 | 理由 | 来源 |
|---|---|---|---|
| deepseek-ai/DeepSeek-V2（MLA） | C2 / C1 | 模型级 KV 压缩，C2 缺模型结构维度 | arXiv:2405.04434 |
| jy-yuan/KIVI | C4 / C2 | 2-bit KV 量化，补 KVQuant 之外的免调优方案 | arXiv:2402.02750 |
| microsoft/sarathi-serve | C1 / C2 | chunked prefill 经典，补调度维度 | arXiv:2403.02310 |
| FMInference/FlexGen | C1 / C5 | 单 GPU offload，补离线批量场景 | arXiv:2303.06865 |
| lhao499/llm_large_context（Ring Attention） | C3 | 分布式长序列 | arXiv:2310.01889 |
| letta-ai/letta | A8 / A2 | 状态化 agent 与记忆块、sleep-time | arXiv:2310.08560 / 2504.13171 |
| microsoft/agent-framework | A10 | AutoGen/SK 官方继任 | learn.microsoft.com |
| huggingface/smolagents | A1 / F12 | 代码即动作、最小抽象 | huggingface.co/docs/smolagents |
| agno-agi/agno | A10 / F3 | 自托管多租户运行时 | docs.agno.com |
| pydantic/pydantic-ai | A9 / A5 | 类型安全 + StepPersistence | ai.pydantic.dev |
| OpenAutoCoder/Agentless | A3 / A13 | 「不做 agent」的固定流水线基线 | arXiv:2407.01489 |
| swe-agent/mini-swe-agent | A3 / A13 | 约 100 行的公平基线 | mini-agent.ai |

> 补录流程：检索 → verify → README/evidence → `_research11` 规格 → `_gap_spec_check11.py` → `_gen_new11.py` → `_apply_additions.py` → 全链路重建 → 四项验收（深审计/可重建/幂等/条目落位）。

---

<a id="5"></a>
# 五、版本口径与风险提示（扩充）

1. **数字版本差异**：DistServe v1（4.48×/10.2×）与 v3（7.4×/12.6×）；Mooncake 以 FAST 2025 正式版（59%–498%）为准，非 arXiv v1 的 525%/75%；vLLM PagedAttention 原始 kernel 文档已过时；前缀缓存 V0 默认关、V1 默认开。
2. **项目状态**：AutoGen 已归档 → MAF / AG2 是不同项目；Swarm 已归档仅教学；**Flowise 2026-08 归档 EOL**；AutoGPT Classic 不支持、Platform 为 PolyForm Shield（非 OSI）；Semantic Kernel 进入维护、官方荐 AF。
3. **许可边界**：Dify Apache 2.0 附「不得用源码搭竞争云服务」限制；Devin / Manus / Amp 闭源或部分闭源。
4. **评测污染**：SWE-bench Verified 已被 OpenAI 停报、Pro 约 30% 缺陷；榜单分数非能力真值，需连版本与评测方一起引用。
5. **精度与安全**：KV 压缩/驱逐收益须在自身负载做单变量 A/B；多 Agent 与自主任务引入提示注入、越权副作用、沙箱逃逸（Cognition 自报四次 canary）；生产必须把确定性验证、deny 规则、OS 沙箱、预算时限作为硬配置。
6. **状态架构风险**：Letta 记忆腐化与 silent drift；PydanticAI Harness 0.x / Deep Agents 未 1.0 / Agno 3.x API 变动；AF 分布式运行时口径不一。
7. **证据缺口声明**：FlashDecoding、TRT-LLM 优先级驱逐基准、HiCache 具体 benchmark 主要来自官方工程博客而非同行评审；Letta sleep-time 的第三方「会话扩展」数字为转引，以原论文为准。

---

## 主要来源索引（扩充）

**KV Cache 论文**：2205.14135 / 2307.08691（FA）/ 2303.06865（FlexGen）/ 2305.13245（GQA）/ 2308.16369 + 2403.02310（Sarathi）/ 2309.00071（YaRN）/ 2309.06180（PagedAttention）/ 2309.17453（StreamingLLM）/ 2310.01889 + 2311.09431（Ring/Striped）/ 2310.07240（CacheGen）/ 2312.07104（SGLang）/ 2401.09670（DistServe）/ 2401.18079（KVQuant）/ 2402.02750（KIVI）/ 2404.14469（SnapKV）/ 2405.04434（MLA）/ 2405.05254（YOCO）/ 2405.12981（CLA）/ 2406.09297（MLKV）/ 2407.00079（Mooncake）/ 2501.01005（FlashInfer）/ 2502.07864（TransMLA）/ 2510.09665（LMCache）

**多 Agent 论文**：2303.17760 / 2307.07924 / 2308.00352 / 2308.08155 / 2310.08560（MemGPT）/ 2402.14034 / 2411.04468 / 2504.13171（Sleep-time）；综述 2501.06322 / 2502.14321

**自主任务论文**：2210.03629 / 2303.11366 / 2304.03442 / 2307.03172 / 2310.06770 / 2402.01030 / 2405.15793 / 2407.01489（Agentless）/ 2407.16741 / 2410.03859（SWE-MM）/ 2412.21139（SWE-Gym）/ 2503.14499（METR）/ 2504.21798（SWE-smith）

**官方文档**：docs.vllm.ai · docs.sglang.ai · nvidia.github.io/TensorRT-LLM · docs.lmcache.ai · langchain-ai.github.io/langgraph · docs.crewai.com · docs.agentscope.io · docs.letta.com · learn.microsoft.com/agent-framework · huggingface.co/docs/smolagents · docs.agno.com · ai.pydantic.dev · mastra.ai · docs.dify.ai · openai.github.io/openai-agents-python · anthropic.com/research/building-effective-agents · code.claude.com/docs · docs.cline.bot · aider.chat · tbench.ai · taubench.com · gorilla.cs.berkeley.edu · os-world.github.io · webarena.dev · metr.org/time-horizons
