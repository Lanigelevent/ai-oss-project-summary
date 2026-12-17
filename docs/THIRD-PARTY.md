# 公开项目引用台账（THIRD-PARTY）

> 回答两个问题：本项目引用了哪些公开项目的哪些部分？这些公开项目的仓库地址是什么？  
> 新增/升级依赖或引入代码、数据、模型时同批更新本表；移除依赖时删除对应行，不留死行。判据：七列表头齐全、地址可点、依据可复查。

## 1. 直接依赖与运行时依赖

| 公开项目 | 仓库地址 | 引用类型 | 引用部分 | 本项目位置/用途 | 许可证 | 依据 |
|---|---|---|---|---|---|---|
| Electron | https://github.com/electron/electron | 直接依赖（devDependencies） | `electron@44.7.0`（桌面壳运行时） | `管理平台/desktop/`、便携版打包 | MIT | `管理平台/package.json`、`package-lock.json` |
| electron-builder | https://github.com/electron-userland/electron-builder | 直接依赖（devDependencies） | `electron-builder@26.18.0` | `管理平台/scripts/release.mjs`、离线便携版构建 | MIT | `管理平台/package.json` |
| ESLint | https://github.com/eslint/eslint | 直接依赖（devDependencies） | `eslint@9.x`、`@eslint/js@9.x` | `管理平台/eslint.config.mjs`、`npm run lint` | MIT | `管理平台/package.json` |
| globals | https://github.com/sindresorhus/globals | 直接依赖（devDependencies） | `globals@17.x` | ESLint 浏览器 / Node 全局变量声明 | MIT | `管理平台/package.json`、`eslint.config.mjs` |
| TypeScript | https://github.com/microsoft/TypeScript | 直接依赖（devDependencies） | `typescript@5.x`（仅 `tsc --checkJs`） | `管理平台/scripts/typecheck.mjs`、`jsconfig.json` | Apache-2.0 | `管理平台/package.json` |
| @types/node | https://github.com/DefinitelyTyped/DefinitelyTyped | 直接依赖（devDependencies） | `@types/node@26.x` | `tsc --checkJs` 的 Node 内置模块类型 | MIT | `管理平台/package.json` |
| Node.js | https://github.com/nodejs/node | 运行时 | 内置 `node:sqlite`、`node:test`、`fetch`、`node:http` | 服务端 `管理平台/server.js`、`lib/db.js`、测试 | MIT | `管理平台/README.md`、`lib/db.js` |
| Python | https://www.python.org/ | 运行时（仅开发/维护期） | Python 3.10+ 解释器 | `归档/*.py` 研究库管线与自测（打包版不依赖） | PSF-2.0 | `README.md`、`归档/research_db.py` |
| Microsoft Edge | https://www.microsoft.com/edge | 运行时（仅测试） | 无头模式 + CDP | `管理平台/test/ui/ui-smoke.mjs` UI 回归 | Microsoft 专有免费软件 | `管理平台/test/ui/ui-smoke.mjs` |
| GitHub REST API | https://docs.github.com/rest | 运行时（外部服务） | `GET /repos/{owner}/{repo}`、Git Data API | `归档/_refresh_meta.py` 保鲜、`lib/collectors/github.js` 采集、公开镜像同步 | GitHub 服务条款 | `归档/_refresh_meta.py`、`lib/collectors/github.js` |
| shields.io | https://github.com/badges/shields | 运行时（外部服务，仅 README） | 静态徽章图片 URL | `README.md`、`README.en.md` 顶部徽章 | CC0-1.0 | `README.md` 徽章行 |

## 2. 代码 / 数据 / 模型级引用

| 公开项目 | 仓库地址 | 引用类型 | 引用部分 | 本项目位置/用途 | 许可证 | 依据 |
|---|---|---|---|---|---|---|
| 上游开源仓库档案（约 1,900+ 个公开仓库） | https://github.com/ （逐条仓库地址见研究库记录） | 代码·数据·模型（仅元数据与公开 README 摘录） | 仓库名、地址、star、许可、README 摘要与证据摘录 | 知识库正文 `能力方向_*.md`、`总导航_README.md`、研究库 `归档/项目研究库/research_db.json` | 各仓库自身许可（档案 `repoMeta.license` 逐条记录；不复制源码） | `归档/项目研究库/research_db.json`、`能力方向_*.md` 各条目 |

## 3. 仅参考设计 / 接口（无代码引入）

| 公开项目 | 仓库地址 | 引用类型 | 引用部分 | 本项目位置/用途 | 许可证 | 依据 |
|---|---|---|---|---|---|---|
| Okapi BM25（Robertson & Zaragoza, 2009） | https://doi.org/10.1561/1500000019 | 仅参考 | BM25 打分公式（`k1=1.5, b=0.75`） | `归档/research_rag.py`、`管理平台/lib/research-search.js` 检索实现 | 学术论文（仅公式参考，未复制代码） | `lib/research-search.js` 头注、`归档/research_rag.py` |
| OpenAI / Anthropic 兼容 HTTP 接口 | https://platform.openai.com/docs/api-reference 、https://docs.anthropic.com/ | 仅参考 | 请求/响应字段与错误码约定 | `管理平台/lib/llm.js`、`lib/providers.js` 协议适配 | 服务条款（仅接口参考） | `lib/llm.js`、`lib/providers.js` |

## 4. ⚠ 待确认项

- 无。上游仓库档案的逐条许可证以研究库记录为准，未逐条复核到上游最新状态；内容保鲜脚本 `归档/_refresh_meta.py` 会刷新 `license` 字段并在报表中列出变化。

## 5. 维护规则

1. 新增依赖（`package.json` / `pyproject` / 脚本下载）时，同批在本表登记行；升级只改「引用部分」版本号。
2. 引入第三方代码片段、数据或模型时，必须写明来源地址、许可证与位置；无法确认许可证的不引入。
3. 知识库新增档案条目时，来源地址与许可证随研究库受控写回（`research_db.py update`），本表只维护汇总行。
4. 移除依赖或引用时删除对应行；许可证变更（如本项目统一为 Apache-2.0）不改变第三方自身许可。
5. 本表在 `docs/INDEX.md` 登记；README 不复制清单，只放指针。
