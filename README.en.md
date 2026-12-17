# AI Open-Source Project Summary

![License](https://img.shields.io/badge/license-Apache--2.0-blue) ![Platform](https://img.shields.io/badge/platform-Windows%2010%2F11-0078D4) ![Node](https://img.shields.io/badge/node-22.13%2B-339933) ![CI](https://github.com/Lanigelevent/ai-oss-project-summary/actions/workflows/ci.yml/badge.svg)

[简体中文](README.md) | [English](README.en.md)

## Project Overview

An offline knowledge base plus a zero-runtime-dependency Electron desktop workbench for AI agents, harnesses, RAG and model serving, turning collection, summarization, archiving and retrieval into a repeatable workflow.

The project has two parts: a browsable offline research library (13 topic domains, 84 solution profiles, 1,900+ repository dossiers) and a local desktop tool built from an Electron shell, an embedded Node HTTP server and a native ES-module front end. The tool collects from GitHub search, RSS, web pages and local documents, summarizes entries with an LLM or a rule-based fallback, archives results, and offers local BM25 retrieval, dossier export, masked backup/restore and one-command release.

| Key fact | Value |
|---|---|
| Form | Portable Windows executable in `管理平台/dist/`, local HTTP service, Python research pipeline |
| Runtime | Node.js >= 22.13 (built-in `node:sqlite` and `node --test`); Python 3.10+ only for the research pipeline |
| Data location | Desktop data directory `~/.ai-oss-console/data/` (`console.db` plus a few JSON files) |
| License | Apache-2.0 (see [LICENSE](LICENSE)) |
| Docs entry | [docs/INDEX.md](docs/INDEX.md) |

| Overview (dark) | Overview (light) |
|---|---|
| ![Overview dark](docs/screenshots/dark-overview.png) | ![Overview light](docs/screenshots/light-overview.png) |

![Results light](docs/screenshots/light-results.png)

## Table of Contents

- [Project Overview](#project-overview)
- [Use Cases](#use-cases)
- [Core Features](#core-features)
- [Installation & Usage](#installation--usage)
- [Configuration](#configuration)
- [Usage Examples](#usage-examples)
- [Repository Layout](#repository-layout)
- [Testing](#testing)
- [Contributing](#contributing)
- [License](#license)

## Use Cases

**Good fit**:

- Reading technology-selection notes and repository dossiers offline or on a weak network.
- Tracking GitHub repositories on a schedule: collect, deduplicate, summarize and archive into searchable results.
- Running local BM25 retrieval over dossiers, checking evidence snippets and exporting Markdown.
- Taking masked snapshots of config, sources and tasks with one-click restore on a single machine.
- Individuals or small teams that prefer zero runtime dependencies and purely local data.

**Not a fit**:

- Multi-user online knowledge bases or SaaS deployments (this is a single-user local tool without accounts).
- Vector search, online question answering or streaming chat (only local BM25 retrieval is provided).
- Automatic generation of full research reports or automatic filling of every data gap (gaps stay open unless evidence can be cited).
- Non-Windows desktop environments (the portable build targets Windows only; the server and front end run on Node elsewhere).

## Core Features

| Feature | What it does | Entry point |
|---|---|---|
| Multi-source collection | GitHub search, RSS, web pages and local documents via a collector registry; shared URL allowlist, path boundary and response size limits | `管理平台/lib/collectors/`, `管理平台/lib/collector.js` |
| Summarization and dedup | Fingerprint-based new / update / skip planning; concurrent LLM summarization with rule fallback; category, tags, summary and one-line insight | `管理平台/lib/engine.js`, `管理平台/lib/classify.js`, `管理平台/lib/llm.js` |
| Results library | Paging, category filter, keyword search, deletion, Markdown and JSON export | `管理平台/server.js`, `管理平台/public/views/results.js` |
| Dossiers and retrieval | Local BM25 search aligned with 20 fixed queries of the Python pipeline; dossier modal groups relations, shows evidence snippets and exports Markdown | `管理平台/lib/research-search.js`, `管理平台/public/views/atlas.js` |
| Backup and restore | Automatic snapshots before source/task/config changes plus manual snapshots, masked before writing; import supports merge and replace; restore keeps local secrets | `管理平台/lib/backup.js`, `管理平台/lib/secrets.js` |
| Storage | Results and logs in SQLite (WAL); legacy JSON is migrated on first start and kept read-only; small config files stay editable JSON | `管理平台/lib/db.js`, `管理平台/lib/store.js` |
| Desktop shell | Tray, single-instance lock, dark/light theme, command palette, update check (notify only), local diagnostics export | `管理平台/desktop/main.js`, `管理平台/public/core/theme.js` |
| Freshness tooling | Refresh repository metadata and report stale entries (>90 days), archived repos, star drops and license changes; benchmarks gap and candidate list | `归档/_refresh_meta.py`, `归档/_benchmarks_report.py` |
| Research pipeline | Validation, revision history, digest chain, RAG index generation and sync | `归档/research_db.py`, `归档/research_rag.py` |

## Installation & Usage

### Requirements

| Item | Requirement | Notes |
|---|---|---|
| OS | Windows 10 / 11 | Portable build is Windows-only; the server runs on Node across platforms |
| Node.js | >= 22.13 | Requires built-in `node:sqlite`, `node --test` and `--experimental-test-coverage` |
| Python | 3.10+ | Only for the research pipeline and its self-tests; the packaged app does not need it |
| Microsoft Edge | Any recent version | Only for the headless UI regression script `npm run ui` |

### Portable build (recommended)

1. Take the latest `v*-便携版.exe` from `管理平台/dist/`; SHA256 and size are in `管理平台/dist/RELEASE.md`.
2. Run it; on first start the minimal seed (1 demo source, 1 demo task, 0 logs, 0 results) is copied to `~/.ai-oss-console/data/`.
3. Review or create configuration in the Sources and Tasks views, click Run now, then inspect the Results and Research views.

### From source

```bash
cd 管理平台
npm ci
env -u ELECTRON_RUN_AS_NODE -u NODE_OPTIONS npm start   # desktop dev mode
node server.js                                          # browser only: http://127.0.0.1:3000
```

Success signs: the terminal prints the local listen address; the overview page shows counts and next-step guidance; `GET /api/health` returns `{"ok":true,...}` with `storage` equal to `sqlite`.

### Building the portable executable

```bash
cd 管理平台
env -u ELECTRON_RUN_AS_NODE -u NODE_OPTIONS ELECTRON_BUILDER_OFFLINE=true \
  node node_modules/electron-builder/out/cli/cli.js --win portable \
  -c.electronDist=node_modules/electron/dist -c.directories.output=dist_roundN
```

The full release flow (version check, sync user guide, package, asar verification, SHA256, `RELEASE.md`, tag) is `npm run release`.

## Configuration

### Data locations

| Location | Content |
|---|---|
| `~/.ai-oss-console/data/console.db` | SQLite database (WAL) for results and logs |
| `~/.ai-oss-console/data/config.json` | Model service and general settings (saved from the UI, editable by hand) |
| `~/.ai-oss-console/data/sources.json`, `tasks.json`, `state.json` | Data sources, tasks and scheduler state |
| `~/.ai-oss-console/data/backups/` | Masked snapshots (format v2, `masked: true`) |
| `~/.ai-oss-console/data/research/rag_index.json` | Bundled BM25 index and digest manifest (copied from the package) |

### Key settings

| Setting | Meaning | Default |
|---|---|---|
| `llm.enabled` | Enable LLM summarization (rule fallback when off) | `false` |
| `llm.baseUrl` / `llm.apiKey` / `llm.model` | Service endpoint, key and model name | OpenAI-compatible defaults, empty key |
| `llm.compat` | Protocol adapter (`openai` / `dashscope` / `custom`) | `openai` |
| `llm.temperature` / `llm.maxTokens` / `llm.timeoutMs` | Sampling temperature, output limit, timeout | `0.3` / `2048` / `60000` |
| `general.pageSize` | Page size for results and logs | `30` |
| `general.logRetention` / `general.resultRetention` | Retention caps for logs and results | `500` / `3000` |

### Secrets and environment variables

- Secrets stay in the local data directory and are masked in the UI; snapshots are masked before writing and restore keeps the current local secrets; exporting secrets requires an explicit parameter.
- `AI_CONSOLE_DATA_DIR`: overrides the data directory (injected by the desktop main process).
- `AI_CONSOLE_ROOT`: workspace root used by the local-document source and relative paths.
- `AI_CONSOLE_RAG_INDEX`: overrides the RAG index path (default `data/research/rag_index.json`).
- `AI_CONSOLE_UPDATE_URL`: update manifest URL (read-only notification, no automatic download).
- `AI_CONSOLE_STORAGE`: removed in v2.0.0; storage is always SQLite.

## Usage Examples

**1. Start the server and check health**

```bash
cd 管理平台
node server.js
# in another terminal
curl -s http://127.0.0.1:3000/api/health
```

The response includes `data.status`, `data.storage` and `data.counts` for verifying service and storage state.

**2. Search research dossiers**

```bash
curl -s "http://127.0.0.1:3000/api/research/search?q=KV%20Cache&top=5"
```

Returns hits and scores in the same shape as `python 归档/research_rag.py search "KV Cache"`; the dossier modal under the Research view also shows evidence snippets and exports Markdown.

**3. Export results**

```bash
curl -s "http://127.0.0.1:3000/api/export?format=md" -o results.md
```

**4. Generate the freshness report**

```bash
python 归档/_refresh_meta.py
```

The report is written to `归档/项目研究库/reports/refresh_meta_<date>.md`; add `--fetch` to refresh metadata through the GitHub API (requires `GH_TOKEN`) and `--apply` to write back through the controlled research pipeline.

**5. Check whether the public mirror would leak secrets**

```bash
cd 管理平台
node scripts/mirror-public.mjs --dry-run
```

Lists allowlisted files and runs regex plus high-entropy scans; any hit aborts without writing files.

## Repository Layout

```text
.
├─ README.md / README.en.md            # bilingual entry (11 chapters)
├─ CONTRIBUTING.md / SECURITY.md / CODE_OF_CONDUCT.md / LICENSE
├─ docs/                               # docs package: index, architecture, decisions, operations, usage, testing, troubleshooting, third-party
├─ records/TODO.md                     # backlog (one of the two record carriers)
├─ 总导航_README.md / 按约束索引.md      # knowledge base entry and index
├─ 能力方向_*.md                        # 13 capability deep-dive documents
├─ 研究成果总入口_*.html                # single-file offline entry page
├─ 管理平台/                            # Electron desktop tool
│  ├─ server.js                        # local HTTP service and /api/*
│  ├─ lib/                             # storage, collector plugins, engine, LLM, secrets, backup, retrieval
│  ├─ desktop/                         # Electron main process and preload
│  ├─ public/                          # native ESM front end (core, views, styles, research data)
│  ├─ test/                            # node:test unit and contract tests, headless Edge UI regression
│  ├─ scripts/                         # benchmark, release, version check, typecheck, coverage, mirror
│  └─ data/                            # bundled seed (data/seed) and research index (data/research)
├─ 归档/                                # research pipeline, research data, freshness and gap reports
├─ .gitea/workflows/                   # internal Gitea CI (four jobs plus scheduled freshness)
└─ .github/workflows/                  # public GitHub CI (single gate job)
```

## Testing

| Layer | Command | Criterion |
|---|---|---|
| Server and contract tests | `cd 管理平台 && npm test` | 69 tests pass (API shapes, backup round-trip, migration idempotency) |
| UI regression | `cd 管理平台 && npm run ui` | 13 headless Edge assertions pass with no CSP or JS errors |
| Coverage gate | `cd 管理平台 && node scripts/check-coverage.mjs` | Overall >= 65%, 10 key modules >= 70% |
| Static checks | `cd 管理平台 && npm run lint && npm run typecheck` | ESLint 0 errors and 0 warnings; 0 type diagnostics in project source |
| Benchmark | `cd 管理平台 && npm run bench` | Compared with `bench-baseline.json`; warns when p95 regresses by more than 20% |
| Version consistency | `cd 管理平台 && npm run check:release` | package, lock, CHANGELOG and user guide agree |
| Research self-tests | `python 归档/_test_research_db.py` and four more | All five pass (51 / 25 / 23 / 38 / 12) |
| Retrieval alignment and index | `cd 管理平台 && node scripts/align-rag.mjs && node scripts/sync-rag.mjs --check` | 20/20 queries match top-5; index digests match |
| Public mirror scan | `cd 管理平台 && node scripts/mirror-public.mjs --dry-run` | Zero hits for 9 regex classes and high-entropy strings |

- Internal Gitea CI (`.gitea/workflows/ci.yml`) runs four jobs on each push: tests with coverage and benchmark, lint and typecheck, five Python self-tests with retrieval alignment, version and mirror checks.
- Public GitHub CI (`.github/workflows/ci.yml`) runs tests, coverage, lint, typecheck and release checks on each push and pull request; the badge at the top points to this workflow.
- Test layers, thresholds and uncovered areas are documented in [docs/TESTING.md](docs/TESTING.md); troubleshooting is in [docs/TROUBLESHOOTING.md](docs/TROUBLESHOOTING.md).

## Contributing

- Questions and feedback: use the GitHub issue templates (bug report, feature request). Do not report security issues publicly; follow [SECURITY.md](SECURITY.md).
- Pull requests are welcome: open an issue first to align on the problem, then follow [.github/PULL_REQUEST_TEMPLATE.md](.github/PULL_REQUEST_TEMPLATE.md). Collaboration follows [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).
- Commit discipline, code and test conventions are in [CONTRIBUTING.md](CONTRIBUTING.md); the docs package and the Chinese-English glossary are in [docs/INDEX.md](docs/INDEX.md).
- Before submitting, run `npm test`, `npm run lint`, `npm run typecheck`, `node scripts/check-coverage.mjs` and `npm run check:release`.
- Public contract changes (API semantics, data structures, desktop bridge methods, data directory) must be documented in `管理平台/CHANGELOG.md` with a major version bump.
- The public repository is a masked mirror generated from an allowlist with secret scanning; internal files are never pushed directly. See [docs/OPERATIONS.md](docs/OPERATIONS.md).

## License

Licensed under the **Apache License 2.0** (SPDX: `Apache-2.0`); the full text is in [LICENSE](LICENSE).

- Third-party dependencies and references are listed in [docs/THIRD-PARTY.md](docs/THIRD-PARTY.md) and remain under their own licenses.
- Upstream open-source repositories cited in the knowledge base are referenced only through public metadata and README excerpts under their own licenses; no source code is copied.
- The portable executable is unsigned, so Windows SmartScreen may warn about an unknown publisher; verify against the SHA256 in `管理平台/dist/RELEASE.md`.
