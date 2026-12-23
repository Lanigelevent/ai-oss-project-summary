# benchmarks 缺口专项报告（2026-12-18）

- 研究库：v534 · digest 1e6189fe1030b376…
- 缺口总数（`analysis.benchmarks` 缺失）：**1577**
- 可核实候选（存在含评测/数字口径的原文引用）：**1043**（清单：`归档\项目研究库\inbox\benchmarks_candidates_2026-12-18.json`）
- 仍缺（本轮未补造）：**534**
- 本轮实际补齐：**0**（未调用大模型核校；候选需按定向提示词逐条核对 quote 可定位后经 `research_db.py update` 合入）

## 原因分类（仍缺）

- 无评测类证据：0
- 文档/清单/提示词类无基准：75
- 仅有占位/泛化证据：459

## 候选（前 40 条）

| 档案 | 仓库 | 证据摘录 |
|---|---|---|
| `repo:0xeb/thebigpromptlibrary` | `0xeb/TheBigPromptLibrary` | **仓库**：https://github.com/0xeb/TheBigPromptLibrary ｜ **许可**：MIT ｜ **星标**：⭐ 5.6k - **最近更新**：2026-11-1 |
| `repo:0xfurai/claude-code-subagents` | `0xfurai/claude-code-subagents` | **仓库**：https://github.com/0xfurai/claude-code-subagents ｜ **许可**：MIT ｜ **星标**：⭐ 1.0k - **最近更新**：2026 |
| `repo:0xnyk/awesome-hermes-agent` | `0xNyk/awesome-hermes-agent` | **仓库**：https://github.com/0xNyk/awesome-hermes-agent ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 6.1k - |
| `repo:101dotxyz/gpteam` | `101dotxyz/GPTeam` | **仓库**：https://github.com/101dotxyz/GPTeam ｜ **许可**：MIT ｜ **星标**：⭐ 1.7k |
| `repo:1jehuang/jcode` | `1jehuang/jcode` | Supports a [wide range of providers](https://jcode.sh/docs#providers), including Claude OAuth and Op |
| `repo:1panel-dev/maxkb` | `1Panel-dev/MaxKB` | - **仓库**：https://github.com/1Panel-dev/MaxKB ｜ **许可**：GPL-3.0 ｜ **星标**：⭐ 23.2k（较 11-20 +41） - **最近更新 |
| `repo:2noise/chattts` | `2noise/ChatTTS` | The open-source version on **HuggingFace（https://huggingface.co/2Noise/ChatTTS）** is a 40,000 hours  |
| `repo:53ai/53aihub` | `53AI/53AIHub` | - **仓库**：https://github.com/53AI/53AIHub ｜ **许可**：附条件许可 ｜ **星标**：⭐ 4.3k - **最近更新**：2026-11-17（27 天前， |
| `repo:567-labs/instructor` | `567-labs/instructor` | **仓库**：https://github.com/567-labs/instructor ｜ **许可**：MIT ｜ **星标**：⭐ 14.1k（较 11-20 +13） - **最近更新**： |
| `repo:666ghj/bettafish` | `666ghj/BettaFish` | - **仓库**：https://github.com/666ghj/BettaFish ｜ **许可**：未检出 ｜ **星标**：⭐ 42.9k |
| `repo:a-ghorbani/pocketpal-ai` | `a-ghorbani/pocketpal-ai` | **仓库**：https://github.com/a-ghorbani/pocketpal-ai ｜ **许可**：MIT ｜ **星标**：⭐ 9.8k（较 11-20 +234） - **最近更 |
| `repo:a2aproject/a2a` | `a2aproject/A2A` | **仓库**：https://github.com/a2aproject/A2A ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 26.7k（较 11-20 +100） - **最近更新 |
| `repo:aaif-goose/goose` | `aaif-goose/goose` | - **仓库**：https://github.com/aaif-goose/goose ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 57.0k（较 11-20 +234） |
| `repo:abhigyanpatwari/gitnexus` | `abhigyanpatwari/GitNexus` | - **仓库**：https://github.com/abhigyanpatwari/GitNexus ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 48.9k  |
| `repo:abi/screenshot-to-code` | `abi/screenshot-to-code` | - **仓库**：https://github.com/abi/screenshot-to-code ｜ **许可**：MIT ｜ **星标**：⭐ 81.4k（较 11-20 +149） |
| `repo:acly/krita-ai-diffusion` | `Acly/krita-ai-diffusion` | - **仓库**：https://github.com/Acly/krita-ai-diffusion ｜ **许可**：GPL-3.0 ｜ **星标**：⭐ 11.0k（较 11-20 +32） - |
| `repo:activepieces/activepieces` | `activepieces/activepieces` | - **仓库**：https://github.com/activepieces/activepieces ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 25.7k |
| `repo:adamcohenhillel/adeus` | `adamcohenhillel/ADeus` | - **仓库**：https://github.com/adamcohenhillel/ADeus ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 3.4k |
| `repo:addyosmani/agent-skills` | `addyosmani/agent-skills` | **仓库**：https://github.com/addyosmani/agent-skills ｜ **许可**：MIT ｜ **星标**：⭐ 121.0k |
| `repo:adithya-s-k/marker-api` | `adithya-s-k/marker-api` | Easily deployable 🚀 API to convert PDF to markdown quickly with high accuracy. |
| `repo:adithya-s-k/omniparse` | `adithya-s-k/omniparse` | It's challenging to process data as it comes in different shapes and sizes. OmniParse aims to be an  |
| `repo:ag2ai/ag2` | `ag2ai/ag2` | AG2 (formerly AutoGen): The Open-Source AgentOS.Join us at: https://discord.gg/sNGSwQME3x |
| `repo:agent-of-empires/agent-of-empires` | `agent-of-empires/agent-of-empires` | Requires [tmux](https://github.com/tmux/tmux/wiki) on Linux or macOS. [Docker](https://www.docker.co |
| `repo:agent-rl/recall` | `Agent-RL/ReCall` | - **仓库**：https://github.com/Agent-RL/ReCall ｜ **许可**：MIT ｜ **星标**：⭐ 1.4k - **最近更新**：2025-05-16（577 天 |
| `repo:agent-sh/agent-workspace-linux` | `agent-sh/agent-workspace-linux` | - **仓库**：https://github.com/agent-sh/agent-workspace-linux ｜ **许可**：MIT ｜ **星标**：⭐ 232 - **最近更新**：20 |
| `repo:agent0ai/agent-zero` | `agent0ai/agent-zero` | - **仓库**：https://github.com/agent0ai/agent-zero ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 20.0k（较 11- |
| `repo:agentclientprotocol/agent-client-protocol` | `agentclientprotocol/agent-client-protocol` | - **仓库**：https://github.com/agentclientprotocol/agent-client-protocol ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ |
| `repo:agentic-community/mcp-gateway-registry` | `agentic-community/mcp-gateway-registry` | - **仓库**：https://github.com/agentic-community/mcp-gateway-registry ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 1. |
| `repo:agenticenv/agent-sdk-go` | `agenticenv/agent-sdk-go` | - **仓库**：https://github.com/agenticenv/agent-sdk-go ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 68 - **最近更新**：202 |
| `repo:agenticresourceregistry/agenticresourceregistry` | `AgenticResourceRegistry/AgenticResourceRegistry` | - **仓库**：https://github.com/AgenticResourceRegistry/AgenticResourceRegistry ｜ **许可**：Apache-2.0 ｜ ** |
| `repo:agentr1/agent-r1` | `AgentR1/Agent-R1` | **仓库**：https://github.com/AgentR1/Agent-R1 ｜ **许可**：MIT ｜ **星标**：⭐ 1.7k - **最近更新**：2026-11-23（21 天前， |
| `repo:agentscope-ai/agentscope` | `agentscope-ai/agentscope` | **仓库**：https://github.com/agentscope-ai/agentscope ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 36.7k（较 11-20 +410 |
| `repo:agentscope-ai/reme` | `agentscope-ai/ReMe` | - **仓库**：https://github.com/agentscope-ai/ReMe ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 3.8k - **最近更新**：2026-1 |
| `repo:agentsmd/agents.md` | `agentsmd/agents.md` | **仓库**：https://github.com/agentsmd/agents.md ｜ **许可**：MIT ｜ **星标**：⭐ 25.7k（较 11-20 +127） - **最近更新**： |
| `repo:agentuniverse-ai/agentuniverse` | `agentuniverse-ai/agentUniverse` | **仓库**：https://github.com/agentuniverse-ai/agentUniverse ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 2.4k（较 11-20 |
| `repo:agiresearch/waragent` | `agiresearch/WarAgent` | **仓库**：https://github.com/agiresearch/WarAgent ｜ **许可**：Apache-2.0 ｜ **星标**：⭐ 463 - **最近更新**：2024-03 |
| `repo:agno-agi/agno` | `agno-agi/agno` | Agno ／ Build AI Agents with memory, knowledge, tools and reasoning. Chat with them using a beautiful |
| `repo:ai-dynamo/dynamo` | `ai-dynamo/dynamo` | - **仓库**：https://github.com/ai-dynamo/dynamo ｜ **许可**：NOASSERTION（自定义/附条件） ｜ **星标**：⭐ 8.6k - **最近更新* |
| `repo:ai4finance-foundation/fingpt` | `AI4Finance-Foundation/FinGPT` | **仓库**：https://github.com/AI4Finance-Foundation/FinGPT ｜ **许可**：MIT ｜ **星标**：⭐ 21.7k（较 11-20 +122） - |
| `repo:ai4finance-foundation/finrobot` | `AI4Finance-Foundation/FinRobot` | ／ **V2** ／ PydanticAI ／ [`finrobot_desktop/`](./finrobot_desktop/) ／ **Production** — also hosted at |
| … | 其余 1003 条 | 见候选清单 JSON |

## 下一步

```bash
python 归档/research_db.py next --focus benchmarks --kind repo --limit 10 --out-prompt 归档/项目研究库/inbox/bench_prompt.md
# 模型按提示词产出批次 JSON（benchmarks 必须引用上方片段中的可定位数字）后：
python 归档/research_db.py update --input 归档/项目研究库/inbox/batch_benchmarks.json
python 归档/research_db.py verify --strict
```
