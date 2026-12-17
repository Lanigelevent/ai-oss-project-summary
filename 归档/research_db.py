# -*- coding: utf-8 -*-
"""项目研究库 CLI：可重复执行的研究内容更新、维护整理、变更留痕与界面同步。

核心流程（后续每次用大模型做更新时照此执行）：
  1) python 归档/research_db.py next --kind showcase --limit 5 --out-prompt 归档/项目研究库/inbox/prompt_xxx.md
  2) 大模型按 schema.json 契约产出批次 JSON（可放 inbox/batch_xxx.json）
  3) python 归档/research_db.py update --input 归档/项目研究库/inbox/batch_xxx.json
     → 严格校验 → 增量合并（不覆盖无关历史） → 自动维护整理（一致性/去重/异常/关联/深度重算）
     → 写入变更记录（revisions.jsonl + changelog.md）→ 重新生成并校验应用界面数据
  4) python 归档/research_db.py verify    # 随时校验库与界面是否一致
  5) python 归档/research_db.py maintain  # 单独巡检并修复安全项

命令：init / update / maintain / verify / sync-ui / status / next / rollback
"""
import argparse
import copy
import hashlib
import json
import os
import re
import shutil
import subprocess
import sys
from datetime import datetime, timezone
from pathlib import Path

try:
    sys.stdout.reconfigure(encoding='utf-8')
    sys.stderr.reconfigure(encoding='utf-8')
except Exception:
    pass

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent
DB_DIR = HERE / '项目研究库'
DB_FILE = DB_DIR / 'research_db.json'
REVISIONS_FILE = DB_DIR / 'revisions.jsonl'
CHANGELOG_FILE = DB_DIR / 'changelog.md'
MAINT_DIR = DB_DIR / 'maintenance'
BACKUP_DIR = DB_DIR / 'backups'
INBOX_DIR = DB_DIR / 'inbox'
UI_FILE = ROOT / '管理平台' / 'public' / 'research-projects-data.js'

# 测试/演练可用环境变量把研究库与界面产物指向临时副本（不影响正式库）
if os.environ.get('RESEARCH_DB_DIR'):
    DB_DIR = Path(os.environ['RESEARCH_DB_DIR']).resolve()
    DB_FILE = DB_DIR / 'research_db.json'
    REVISIONS_FILE = DB_DIR / 'revisions.jsonl'
    CHANGELOG_FILE = DB_DIR / 'changelog.md'
    MAINT_DIR = DB_DIR / 'maintenance'
    BACKUP_DIR = DB_DIR / 'backups'
    INBOX_DIR = DB_DIR / 'inbox'
if os.environ.get('RESEARCH_UI_FILE'):
    UI_FILE = Path(os.environ['RESEARCH_UI_FILE']).resolve()
README_CORPUS_FILE = HERE / '_readme11.json'
RAG_INDEX_FILE = (Path(os.environ['RESEARCH_RAG_INDEX']).resolve()
                  if os.environ.get('RESEARCH_RAG_INDEX') else DB_DIR / 'rag_index.json')

SOURCES = {
    'projects': HERE / '_projects_dump.json',
    'env': HERE / '_env_final.json',
    'files': HERE / '_repo_files.json',
    'specs': HERE / '_research11',
    'researchData': ROOT / '管理平台' / 'public' / 'research-data.js',
}

SCHEMA_VERSION = 1
KINDS = ('repo', 'showcase')
REL_TYPES = ('repo', 'showcase', 'related', 'alternative', 'complement', 'depends-on',
             'extends', 'replaces', 'benchmark-of', 'same-lineage', 'same-domain')
EVIDENCE_TYPES = ('readme', 'file', 'registry', 'api', 'doc', 'paper', 'benchmark', 'dataset', 'repo', 'other')
ANALYSIS_STR = ('positioning', 'problem', 'mechanism', 'tradeoffs', 'benchmarks', 'adoption', 'outlook')
ANALYSIS_LIST = ('capabilities', 'scenarios', 'constraints')
ANALYSIS_ALLOWED = set(ANALYSIS_STR) | set(ANALYSIS_LIST)
# 定向轮（next --focus <字段>）的字段专属写作要求：基于 RAG 片段，禁止编造与空话
FOCUS_RULES = {
    'benchmarks': '`analysis.benchmarks` 是“评测与数据口径”，必须基于下方 RAG 片段：优先写出可核对的对象、数据集/口径与具体数字（区间、倍数、百分比、延迟、吞吐等）；'
                  '若片段没有任何量化数字，但包含与评测相关的信息（如评测维度/指标定义、证据缺口或来源局限声明、厂商自报需复现、协议不规定性能、可观测指标等），可如实写出“评测口径/现状”：说明可用评测维度、替代测试设计或证据局限（不得编造具体数字）；'
                  '但不得只写“未获得/未给出/暂无”式空话；片段无任何相关依据时不要写该字段（该目标本轮留缺口）。',
    'outlook': '`analysis.outlook` 是“趋势与演进展望”，必须基于下方 RAG 片段：写出该方案的演进方向、后续路线/版本变化、在技术栈中的定位变化或长期适用边界（如官方 roadmap、后续工作、升级兼容、与相邻层正交互补等）；'
              '优先引用片段中可核对的版本、路线、生态或约束事实；片段无具体日期/版本号/预测时不得编造，可如实写由片段支撑的趋势判断与需持续观察的条件'
              '（如后续版本是否保持兼容、是否进入主流框架默认路径）；不得只写“暂无/未获得/无法预测”式空话；片段无任何相关依据时不要写该字段（该目标本轮留缺口）。',
    'adoption': '`analysis.adoption` 是“采用与落地建议”，必须基于下方 RAG 片段：写出适合谁采用、前置条件（是否需改模型/预训练、框架与硬件兼容、许可与成熟度）、落地路径（直接接入/适配吸收/改造或组合）、部署成本与主要风险；'
               '优先引用片段中可核对的仓库、集成、生态支持、许可、部署约束等事实；片段没有的依据不得编造；不得只写“暂无/未获得/无法采用”式空话；片段无任何相关依据时不要写该字段（该目标本轮留缺口）。',
    'scenarios': '`analysis.scenarios` 是“适用场景”（数组，每项 4~240 字），必须基于下方 RAG 片段：写出具体适用场景、负载/任务类型或触发条件与不适用边界；只写片段有依据的场景，不得泛泛而谈或编造；片段无依据时不要写该字段。',
    'tradeoffs': '`analysis.tradeoffs` 是“取舍、代价与风险”，必须基于下方 RAG 片段：写出收益对应的代价、限制条件、实现/维护复杂度与风险；优先引用片段中可核对的约束事实，不得编造；片段无依据时不要写该字段。',
}
WRITABLE_FIELDS = ('summary', 'tags', 'analysis', 'evidence', 'relations')
BATCH_ALLOWED = {'schemaVersion', 'batchId', 'createdAt', 'model', 'actor', 'note', 'updates'}
UPDATE_ALLOWED = {'target', 'fields'}
ACTORS = ('llm', 'human', 'pipeline')
LEVEL_LABELS = {1: '基础', 2: '结构化', 3: '深入', 4: '专家'}
PLACEHOLDER_RE = re.compile(r'(?<![A-Za-z])(TODO|TBD)(?![A-Za-z])|to be filled|placeholder|lorem ipsum|待补充|待填写|占位|暂无内容')
SLUG_RE = re.compile(r'[^a-z0-9]+')

# 84 个展示方案中可在 1902 条项目库里找到代表仓库的映射（其余为方法/协议/基准等，无单一代表仓）
SHOWCASE_REPOS = {
    'FlashAttention': 'Dao-AILab/flash-attention',
    'FlashInfer': 'flashinfer-ai/flashinfer',
    'KVQuant': 'SqueezeAILab/KVQuant',
    'KIVI': 'jy-yuan/KIVI',
    'H2O': 'FMInference/H2O',
    'SnapKV': 'FasterDecoding/SnapKV',
    'StreamingLLM': 'mit-han-lab/streaming-llm',
    'PagedAttention': 'vllm-project/vllm',
    'RadixAttention': 'sgl-project/sglang',
    'vLLM 前缀缓存': 'vllm-project/vllm',
    'TRT-LLM': 'NVIDIA/TensorRT-LLM',
    'LMCache': 'lmcache/lmcache',
    'Mooncake': 'kvcache-ai/Mooncake',
    'CacheGen': 'UChi-JCL/CacheGen',
    'Ring Attention': 'haoliuhl/ringattention',
    'MetaGPT': 'FoundationAgents/MetaGPT',
    'LangGraph': 'langchain-ai/langgraph',
    'SWE-agent': 'SWE-agent/SWE-agent',
    'OpenHands': 'OpenHands/OpenHands',
    'Agentless': 'OpenAutoCoder/Agentless',
    'mini-SWE-agent': 'SWE-agent/mini-swe-agent',
    'Claude Code': 'anthropics/claude-code',
    'Codex': 'openai/codex',
    'Cline': 'cline/cline',
    'Aider': 'Aider-AI/aider',
    'OpenManus': 'FoundationAgents/OpenManus',
    'SWE-bench 系': 'SWE-bench/SWE-bench',
    'OSWorld': 'xlang-ai/OSWorld',
    'Claude Agent SDK': 'anthropics/claude-agent-sdk-python',
    'Deep Agents': 'langchain-ai/deepagents',
    'Letta': 'letta-ai/letta',
    'Mem0': 'mem0ai/mem0',
    'Graphiti': 'getzep/graphiti',
    'Cognee': 'topoteretes/cognee',
    'MCP': 'modelcontextprotocol/python-sdk',
    'A2A': 'a2aproject/A2A',
    'AG-UI': 'ag-ui-protocol/ag-ui',
    'ACP': 'agentclientprotocol/agent-client-protocol',
    'Skills / Plugin / Rules': 'anthropics/skills',
    '沙箱工作区': 'e2b-dev/E2B',
    '可观测评测': 'langfuse/langfuse',
    'browser-use': 'browser-use/browser-use',
    'UI-TARS': 'bytedance/UI-TARS-desktop',
}
SHOWCASE_ALIASES = {
    '移动agent': '移动/语音/多模态',
    '多模态': '移动/语音/多模态',
    '语音栈': '移动/语音/多模态',
    '移动/语音/多模态': '移动/语音/多模态',
}


# ---------------------------------------------------------------------------
# 基础工具
# ---------------------------------------------------------------------------
def now_iso():
    return datetime.now(timezone.utc).isoformat(timespec='seconds').replace('+00:00', 'Z')


def stamp():
    return datetime.now().strftime('%Y%m%d-%H%M%S')


def sha_text(s):
    return hashlib.sha256(s.encode('utf-8')).hexdigest()


def canonical(obj):
    return json.dumps(obj, ensure_ascii=False, sort_keys=True, separators=(',', ':'))


def db_digest(db):
    meta = db.get('meta') or {}
    return sha_text(canonical({
        'schemaVersion': meta.get('schemaVersion', SCHEMA_VERSION),
        'dbVersion': meta.get('dbVersion'),
        'repos': db.get('repos') or {},
        'showcase': db.get('showcase') or {},
    }))


def atomic_write(path, text):
    """原子写：写临时文件 → fsync → os.replace（POSIX rename 原子性；失败清理临时文件）。"""
    path = Path(path)
    path.parent.mkdir(parents=True, exist_ok=True)
    tmp = path.with_name(path.name + '.tmp-' + str(os.getpid()))
    try:
        with open(tmp, 'w', encoding='utf-8', newline='\n') as f:
            f.write(text)
            f.flush()
            os.fsync(f.fileno())
        os.replace(tmp, path)
    except Exception:
        try:
            if tmp.exists():
                tmp.unlink()
        except Exception:
            pass
        raise
    if os.name != 'nt':
        try:
            dfd = os.open(str(path.parent), os.O_RDONLY)
            try:
                os.fsync(dfd)
            finally:
                os.close(dfd)
        except Exception:
            pass


def read_json(path):
    return json.loads(Path(path).read_text(encoding='utf-8'))


def die(msg, code=1):
    print('错误：' + msg, file=sys.stderr)
    sys.exit(code)


def load_db():
    if not DB_FILE.exists():
        die('研究库尚未初始化：请先运行 python 归档/research_db.py init')
    return read_json(DB_FILE)


def write_db(db):
    atomic_write(DB_FILE, json.dumps(db, ensure_ascii=False, indent=1))


def is_placeholder(s):
    return bool(PLACEHOLDER_RE.search(str(s or '')))


def norm_name(s):
    return re.sub(r'[\s/·\-_]+', '', str(s or '').lower())


def repo_id_for_key(key):
    raw = str(key or '').strip().lower()
    slug = re.sub(r'[^a-z0-9._/-]+', '-', raw).strip('-')
    if not slug or not re.search(r'[a-z0-9]', slug):
        return 'repo:r-' + sha_text(str(key))[:8]
    return 'repo:' + slug


def showcase_id(family, domain, name):
    slug = SLUG_RE.sub('-', str(name).lower()).strip('-')
    if not slug or not re.search(r'[a-z]', slug):
        slug = 'item-' + sha_text(str(name))[:8]
    return f'showcase:{str(domain).lower()}-{slug}'


# ---------------------------------------------------------------------------
# 深度评分（派生字段，写入/维护时自动重算）
# ---------------------------------------------------------------------------
def score_depth(rec):
    kind = rec.get('kind')
    a = rec.get('analysis') or {}
    dims = {}

    identity = 0
    if rec.get('name'):
        identity += 5
    if isinstance(rec.get('summary'), str) and rec['summary'].strip():
        identity += 5
    if kind == 'showcase':
        if rec.get('domain') and rec.get('family'):
            identity += 5
    else:
        rm = rec.get('repoMeta') or {}
        if rm.get('dir') or rm.get('dest'):
            identity += 5
    if rec.get('tags'):
        identity += 5
    dims['identity'] = min(20, identity)

    pts = {'positioning': 5, 'problem': 5, 'mechanism': 7, 'capabilities': 5, 'scenarios': 5,
           'constraints': 5, 'tradeoffs': 4, 'benchmarks': 3, 'adoption': 3, 'outlook': 3}
    ana = 0
    for k, p in pts.items():
        v = a.get(k)
        if isinstance(v, list):
            if v and sum(len(str(x)) for x in v) >= 6:
                ana += p
        elif isinstance(v, str) and len(v.strip()) >= 8:
            ana += p
    dims['analysis'] = min(45, ana)

    ev = [e for e in (rec.get('evidence') or []) if isinstance(e, dict) and e.get('source')]
    quotes = [e for e in ev if len(str(e.get('quote') or '').strip()) >= 12]
    types = {e.get('type') for e in ev}
    types.discard('other')
    types.discard(None)
    e_score = 0
    if len(ev) >= 1:
        e_score += 6
    if len(ev) >= 2:
        e_score += 6
    if len(ev) >= 3:
        e_score += 5
    if quotes:
        e_score += 5
    if len(types) >= 2:
        e_score += 3
    dims['evidence'] = min(25, e_score)

    rel = [r for r in (rec.get('relations') or []) if isinstance(r, dict) and r.get('target')]
    r_score = 0
    if len(rel) >= 1:
        r_score += 4
    if len(rel) >= 2:
        r_score += 3
    if any(r.get('type') in ('repo', 'showcase') for r in rel):
        r_score += 3
    dims['relations'] = min(10, r_score)

    score = sum(dims.values())
    level = 4 if score >= 85 else 3 if score >= 65 else 2 if score >= 42 else 1
    gaps = []
    for k in ANALYSIS_STR + ANALYSIS_LIST:
        v = a.get(k)
        ok = bool(v and ((isinstance(v, str) and len(v.strip()) >= 8) or
                         (isinstance(v, list) and sum(len(str(x)) for x in v) >= 6)))
        if not ok:
            gaps.append(k)
    if dims['evidence'] < 20:
        gaps.append('evidence')
    if dims['relations'] < 7:
        gaps.append('relations')
    return {'level': level, 'label': LEVEL_LABELS[level], 'score': score, 'dimensions': dims, 'gaps': gaps}


def depth_stats(db):
    levels = {str(i): 0 for i in range(1, 5)}
    by_kind = {}
    total_score = 0
    total = 0
    for kind, coll in (('repo', db.get('repos') or {}), ('showcase', db.get('showcase') or {})):
        kl = {str(i): 0 for i in range(1, 5)}
        ks = 0
        for rec in coll.values():
            d = rec.get('depth') or score_depth(rec)
            lv = str(int(d.get('level', 1)))
            levels[lv] = levels.get(lv, 0) + 1
            kl[lv] = kl.get(lv, 0) + 1
            s = int(d.get('score', 0))
            ks += s
            total_score += s
            total += 1
        by_kind[kind] = {'count': len(coll), 'avgScore': round(ks / len(coll), 1) if coll else 0, 'levels': kl}
    return {'levels': levels, 'byKind': by_kind, 'total': total,
            'avgScore': round(total_score / total, 1) if total else 0}


# ---------------------------------------------------------------------------
# 来源数据读取
# ---------------------------------------------------------------------------
def load_research_data():
    script = ("const p=process.argv[1];global.window={};require(p);"
              "process.stdout.write(JSON.stringify(window.RESEARCH_DATA));")
    res = subprocess.run(['node', '-e', script, str(SOURCES['researchData'])],
                         capture_output=True, check=False)
    if res.returncode != 0:
        raise RuntimeError('读取 research-data.js 失败：' + res.stderr.decode('utf-8', 'replace')[:300])
    return json.loads(res.stdout.decode('utf-8'))


def load_caps():
    try:
        if str(HERE) not in sys.path:
            sys.path.insert(0, str(HERE))
        import _caps  # type: ignore
        return _caps.load()
    except Exception:
        return {}


def load_specs():
    out = {}
    spec_dir = SOURCES['specs']
    if not spec_dir.exists():
        return out
    for p in sorted(spec_dir.glob('spec_*.json')):
        try:
            obj = read_json(p)
        except Exception:
            continue
        entries = obj.get('entries') if isinstance(obj, dict) else obj
        if not isinstance(entries, list):
            continue
        for e in entries:
            if isinstance(e, dict) and e.get('repo'):
                out[str(e['repo']).lower()] = e
    return out


# ---------------------------------------------------------------------------
# 初始构建（从既有权威数据源抽取，不覆盖已有自定义字段）
# ---------------------------------------------------------------------------
def showcase_type(domain, name):
    if domain == 'H':
        return 'benchmark'
    if domain == 'J':
        if name in ('Letta', 'Mem0', 'Graphiti', 'Cognee'):
            return 'memory'
        return 'protocol'
    if domain == 'K':
        return 'governance'
    if domain == 'L':
        return 'runtime'
    if domain == 'M':
        return 'interface'
    if domain == 'I':
        return 'harness'
    if domain in ('F', 'G'):
        return 'agent'
    return 'technique'


def build_repos():
    dump = read_json(SOURCES['projects'])
    env_list = read_json(SOURCES['env'])
    files_data = read_json(SOURCES['files']) if SOURCES['files'].exists() else {}
    specs = load_specs()
    caps = load_caps()

    env_by_repo = {}
    env_by_name = {}
    for e in env_list:
        if e.get('repo'):
            env_by_repo[str(e['repo']).lower()] = e
        if e.get('name'):
            env_by_name.setdefault(str(e['name']).lower(), e)

    repos = {}
    used_ids = set()
    for idx, p in enumerate(dump):
        key = str(p.get('key') or p.get('name') or f'item-{idx}')
        rid = repo_id_for_key(key)
        if rid in used_ids:
            rid = rid + '-' + sha_text(key)[:4]
        used_ids.add(rid)
        repo = str(p.get('repo') or '').strip()
        repo_l = repo.lower()
        env = env_by_repo.get(repo_l) or env_by_name.get(str(p.get('name') or '').lower())
        if env is None and idx < len(env_list):
            env = env_list[idx]
        env = env or {}
        spec = specs.get(repo_l) or {}
        lang = str(env.get('language') or '')
        license_ = str(env.get('license') or '')
        topics = [str(x) for x in (env.get('topics') or []) if str(x).strip()][:8]
        dir_ = str(p.get('dir') or '')
        dest = str(p.get('dest') or '')
        sec = str(p.get('sec') or '')
        absorb = str(p.get('absorb') or '—')
        codeset = [str(c) for c in (p.get('codeset') or []) if str(c).strip()]
        gh_desc = str(env.get('gh_desc') or '').strip()
        spec_desc = str(spec.get('desc') or '').strip()
        p_desc = str(p.get('desc') or '').strip()
        p_pros = str(p.get('pros') or '').strip()

        # 摘要：优先带证据的中文能力拆解，其次既有详述、GitHub 描述，最后回退结构化拼装
        summary = ''
        for cand in (spec_desc, p_desc, gh_desc):
            if cand and len(cand) >= 8:
                summary = cand
                break
        if not summary:
            summary = f"{p.get('name') or key}：归档于 {dir_} · {dest or '未分类'} 方向，吸收路径 {absorb}。"
        summary = summary[:600]

        tags = []
        for t in ([lang] if lang else []) + ([spec.get('primary')] if spec.get('primary') else []) + (
                [dest.split('·')[-1].strip()] if '·' in dest else []):
            if t and t not in tags:
                tags.append(t[:30])
        tags = tags[:6]

        # 能力拆解
        cap_lines = []
        for c in codeset:
            title = (caps.get(c) or {}).get('title') or ''
            line = (c + ' ' + title).strip()
            if line and line not in cap_lines:
                cap_lines.append(line)
        cap_lines = cap_lines[:10]

        lab = dest or dir_ or '未分类'
        positioning = ''
        if p_desc:
            positioning = f"{p_desc}（归档 {lab}{' › ' + sec if sec else ''}；吸收路径 {absorb}）。"
        else:
            positioning = f"归档于 {lab}{' › ' + sec if sec else ''}；吸收路径 {absorb}。"
            if gh_desc:
                positioning += f" 官方定位：{gh_desc}"
        positioning = positioning[:1200]

        mechanism = spec_desc[:1500] if step_ok(spec_desc) else ''
        constraints = []
        if license_:
            constraints.append(f"许可：{license_}")
        if env.get('archived'):
            constraints.append('上游仓库已归档（archived）')
        for st in (p.get('status') or []):
            s = str(st).strip()
            if s and s not in constraints:
                constraints.append(s[:240])
        for fl in (spec.get('flags') or []):
            s = f"研究标记：{fl}"
            if s not in constraints:
                constraints.append(s[:240])
        constraints = constraints[:10]

        evidence = []
        base_src = str(p.get('url') or '').strip()
        if not base_src.startswith(('http://', 'https://')):
            base_src = f"归档/_projects_dump.json#{key}"
        quote0 = ''
        for cand in (gh_desc, p_desc, spec_desc):
            if cand and len(cand) >= 12:
                quote0 = cand[:600]
                break
        ev0 = {'type': 'repo' if base_src.startswith('http') else 'doc', 'source': base_src,
               'note': f"归档项目库 {dir_} · {dest or '未分类'}"[:200]}
        if quote0:
            ev0['quote'] = quote0
        evidence.append(ev0)
        if str(spec.get('evidence') or '').strip() and len(str(spec['evidence']).strip()) >= 12:
            src = f"https://github.com/{repo}" if repo else f"归档/_research11/spec.json#{key}"
            evidence.append({'type': 'readme', 'source': src, 'quote': str(spec['evidence']).strip()[:800],
                             'note': 'README 逐字依据（研究包）'})
        if env.get('file_evidence'):
            evidence.append({'type': 'file', 'source': f"归档/_repo_files.json#{repo or key}",
                             'note': '仓库文件级取证：依赖清单 / CI / 部署证据'})

        deps = (env.get('deps') or {}).get('list') or []
        deploy = (env.get('deploy') or {}).get('text') or []
        repo_meta = {
            'key': key, 'repo': repo or None, 'url': str(p.get('url') or ''),
            'dir': dir_, 'dest': dest, 'section': sec,
            'codes': codeset, 'codesText': str(p.get('codes') or ''),
            'absorb': absorb, 'new': bool(p.get('new')), 'status': list(p.get('status') or []),
            'flags': list(spec.get('flags') or []),
            'language': lang, 'license': license_, 'topics': topics,
            'stars': {'recorded': p.get('recorded'), 'fresh': p.get('fresh')},
            'pushedAt': env.get('pushed'), 'archived': bool(env.get('archived')),
            'env': {
                'toolchain': str((env.get('dev') or {}).get('toolchain') or ''),
                'version': str((env.get('dev') or {}).get('version') or ''),
                'platform': [str(x) for x in ((env.get('platform') or {}).get('list') or [])][:8],
                'depsCount': len(deps),
                'deployCount': len(deploy),
                'versionFloor': env.get('version_floor') or None,
            },
        }
        relation_note = f"项目档案（{dir_} · {dest or '未分类'}）"
        rec = {
            'id': rid, 'kind': 'repo', 'name': str(p.get('name') or key),
            'summary': summary, 'tags': tags,
            'analysis': {
                'positioning': positioning,
                'mechanism': mechanism,
                'capabilities': cap_lines,
                'constraints': constraints,
                'tradeoffs': p_pros[:1200] if step_ok(p_pros) else '',
            },
            'evidence': evidence,
            'relations': [],
            'repoMeta': repo_meta,
            'revision': 1, 'createdAt': now_iso(), 'updatedAt': now_iso(), 'lastBatchId': 'bootstrap',
        }
        rec['analysis'] = clean_empty(rec['analysis'])
        rec['depth'] = score_depth(rec)
        repos[rid] = rec
    _ = files_data  # 预留：文件级证据目前以 file_evidence 标记与引用落档
    return repos


def step_ok(s, n=8):
    return isinstance(s, str) and len(s.strip()) >= n


def clean_empty(d):
    out = {}
    for k, v in d.items():
        if isinstance(v, str):
            v = v.strip()
            if v:
                out[k] = v
        elif isinstance(v, list):
            v = [x for x in v if isinstance(x, str) and x.strip()]
            if v:
                out[k] = v
        elif v:
            out[k] = v
    return out


def build_showcase(R, repos):
    by_key = {}
    for rid, rec in repos.items():
        rm = rec.get('repoMeta') or {}
        for k in (rm.get('repo'), rm.get('key'), rec.get('name')):
            if k:
                by_key.setdefault(str(k).lower(), rid)

    # 族谱节点索引（仅使用研究数据中已有的族谱文本）
    node_index = {}
    board_by_id = {b.get('id'): b for b in (R.get('lineages') or []) if isinstance(b, dict)}
    for board in R.get('lineages') or []:
        for gi, gen in enumerate(board.get('generations') or []):
            for ni, node in enumerate(gen.get('nodes') or []):
                node_index[norm_name(node.get('name'))] = (board, gi, gen, ni, node)
    families = {f.get('id'): f for f in (R.get('families') or [])}
    domains = {d.get('d'): d for d in (R.get('domains') or [])}
    picks = R.get('picks') or []
    showcase = {}

    for fam in R.get('families') or []:
        fid = fam.get('id')
        board_ids = set(fam.get('boards') or [])
        for dletter in fam.get('domains') or []:
            dm = domains.get(dletter)
            if not dm:
                continue
            domain_picks = [p for p in picks if dletter in [x.strip() for x in str(p[1]).split('/')]]
            for item in dm.get('items') or []:
                sid = showcase_id(fid, dletter, item)
                # 家族族谱节点匹配
                match = None
                keyn = SHOWCASE_ALIASES.get(norm_name(item), norm_name(item))
                for cand in (norm_name(item), keyn):
                    info = node_index.get(cand)
                    if info and (not board_ids or info[0].get('id') in board_ids):
                        match = info
                        break
                board = gen = node = None
                gi = ni = -1
                if match:
                    board, gi, gen, ni, node = match

                def pick_hit(p):
                    txt = ' '.join(str(x) for x in p).lower()
                    it = item.lower()
                    if it in txt:
                        return True
                    nt = norm_name(item)
                    return bool(nt and nt in norm_name(txt))

                direct = [p for p in domain_picks if pick_hit(p)]
                sel_picks = (direct or domain_picks)[:3]
                primary_pick = (direct or domain_picks or [None])[0]

                repo_key = SHOWCASE_REPOS.get(item)
                repo_rid = by_key.get(repo_key.lower()) if repo_key else None
                repo_rec = repos.get(repo_rid) if repo_rid else None

                ctype = showcase_type(dletter, item)
                # summary
                if node and step_ok(node.get('note')):
                    summary = f"{node.get('note').strip()}（{gen.get('label')} · {dm.get('name')}）"
                elif primary_pick:
                    summary = f"{item}：{primary_pick[2]}（场景：{primary_pick[0]}）"
                elif repo_rec:
                    summary = repo_rec.get('summary', '')[:300]
                else:
                    summary = f"{item}：{dm.get('name')} 主题域代表方案，{dm.get('note')}"
                summary = summary[:600]

                tags = []
                for t in [dm.get('name'), fam.get('name'), (gen.get('label') if gen else None),
                          {'benchmark': '评测基准', 'protocol': '协议', 'governance': '安全治理', 'runtime': '运行时',
                           'interface': '界面与动作', 'harness': 'Harness', 'agent': 'Agent 系统', 'memory': '记忆',
                           'technique': '技术方案'}.get(ctype)]:
                    if t and t not in tags:
                        tags.append(str(t)[:30])
                tags = tags[:6]

                # analysis
                pos = f"属于{fam.get('name')}（{fam.get('sub')}）的 {dletter} · {dm.get('name')} 主题域；{dm.get('note')}。"
                if gen:
                    pos += f" 代际定位：{gen.get('label')}（{gen.get('hint') or ''}）。"
                positioning = pos[:1200]

                scenes = [str(p[0]).strip() for p in sel_picks if str(p[0]).strip()]
                problem = ''
                if scenes:
                    problem = ('面向场景：' + '；'.join(dict.fromkeys(scenes)))[:1200]
                else:
                    problem = f"解决 {dm.get('name')} 方向的核心问题：{dm.get('note')}。"[:1200]

                mechanism = ''
                if node and step_ok(node.get('note')):
                    mechanism = f"{node.get('name')}（{node.get('tag') or '机制'}）：{node.get('note')}".strip()
                elif primary_pick:
                    mechanism = f"选型表推荐路径：{primary_pick[2]}"
                elif repo_rec:
                    mechanism = (repo_rec.get('analysis') or {}).get('mechanism') or ''
                mechanism = mechanism[:1500]

                cap_lines = []
                if gen:
                    cap_lines.append(f"代际：{gen.get('label')}（{gen.get('hint') or dm.get('note')}）"[:240])
                if node and step_ok(node.get('note')):
                    cap_lines.append(f"机制要点：{node.get('note')}"[:240])
                if repo_rec:
                    rm = repo_rec.get('repoMeta') or {}
                    if rm.get('codes'):
                        cap_lines.append('能力码：' + ' '.join(rm['codes'][:6]))
                    rspec_desc = (repo_rec.get('analysis') or {}).get('mechanism')
                    if rspec_desc:
                        cap_lines.append(rspec_desc[:240])
                for p in sel_picks[:2]:
                    cap_lines.append(f"选型路径：{p[2]}"[:240])
                cap_lines = list(dict.fromkeys([x for x in cap_lines if x]))[:10]

                constraints = []
                for p in sel_picks:
                    c = str(p[3]).strip()
                    if c:
                        constraints.append(c[:240])
                if repo_rec:
                    lic = (repo_rec.get('repoMeta') or {}).get('license')
                    if lic:
                        constraints.append(f"许可：{lic}")
                if dm.get('note'):
                    constraints.append(f"域约束：{dm.get('note')}"[:240])
                constraints = list(dict.fromkeys([x for x in constraints if x]))[:10]

                tradeoffs = ''
                if repo_rec:
                    tr = (repo_rec.get('analysis') or {}).get('tradeoffs')
                    if tr:
                        tradeoffs = tr
                if not tradeoffs and board and step_ok(board.get('caveat')):
                    tradeoffs = f"口径提示：{board.get('caveat')}"
                tradeoffs = tradeoffs[:1200]

                adoption = ''
                if repo_rec:
                    rm = repo_rec.get('repoMeta') or {}
                    st = (rm.get('stars') or {})
                    star = st.get('fresh') if st.get('fresh') is not None else st.get('recorded')
                    adoption = (f"代表仓库 {rm.get('repo') or rm.get('key')}：★{star if star is not None else '—'}，"
                                f"{rm.get('language') or '语言未标注'}，许可 {rm.get('license') or '未标注'}，"
                                f"能力码 {'/'.join(rm.get('codes') or []) or '—'}，吸收路径 {rm.get('absorb') or '—'}。")[:1200]

                analysis = clean_empty({
                    'positioning': positioning, 'problem': problem, 'mechanism': mechanism,
                    'capabilities': cap_lines, 'scenarios': scenes, 'constraints': constraints,
                    'tradeoffs': tradeoffs, 'adoption': adoption,
                })

                evidence = []
                if node and step_ok(node.get('note')):
                    evidence.append({'type': 'doc', 'source': f"归档/研究成果总集成_2026-12-14.md#族谱-{board.get('id')}",
                                     'quote': str(node.get('note')).strip()[:800],
                                     'note': f"{board.get('title')} · {gen.get('label')}"})
                for p in sel_picks[:2]:
                    q = f"{p[0]} → {p[2]}（约束：{p[3]}）"[:800]
                    if not any(e.get('quote') == q for e in evidence):
                        evidence.append({'type': 'doc', 'source': '归档/研究成果总集成_2026-12-14.md#选型总表',
                                         'quote': q, 'note': '选型：' + str(p[1])})
                evidence.append({'type': 'doc', 'source': f"归档/研究成果总集成_2026-12-14.md#主题域-{dletter}",
                                 'quote': f"{dm.get('name')}：{dm.get('note')}"[:800], 'note': '统一主题域定义'})
                if repo_rec:
                    rm = repo_rec.get('repoMeta') or {}
                    src = rm.get('url') or rm.get('repo') or rm.get('key')
                    q = repo_rec.get('summary') or ''
                    if q and len(q) >= 8:
                        evidence.append({'type': 'repo', 'source': str(src), 'quote': q[:800],
                                         'note': f"代表仓库 {rm.get('repo') or rm.get('key')}"})
                    for e in repo_rec.get('evidence') or []:
                        if e.get('type') == 'readme' and e.get('quote'):
                            evidence.append({'type': 'readme', 'source': e.get('source'), 'quote': e.get('quote')[:800],
                                             'note': '代表仓库 README 依据'})
                            break
                # 去重
                nev = []
                seen = set()
                for e in evidence:
                    k = (e.get('type'), e.get('source'), e.get('quote'))
                    if k in seen:
                        continue
                    seen.add(k)
                    nev.append(e)
                evidence = nev

                relations = []
                if repo_rid and repo_rec is not None:
                    relations.append({'type': 'repo', 'target': repo_rid, 'note': '代表仓库'})
                    rev = repo_rec.setdefault('relations', [])
                    if not any(x.get('type') == 'showcase' and x.get('target') == sid for x in rev):
                        rev.append({'type': 'showcase', 'target': sid, 'note': f"{dletter} {dm.get('name')} 代表方案"})
                if match and ni > 0:
                    prev_node = gen['nodes'][ni - 1]
                    prev_id = showcase_id(fid, dletter, prev_node.get('name'))
                    if prev_id in showcase:
                        relations.append({'type': 'same-lineage', 'target': prev_id,
                                          'note': f"同代际：{gen.get('label')}"})

                rec = {
                    'id': sid, 'kind': 'showcase', 'name': item,
                    'domain': dletter, 'family': fid, 'familyName': fam.get('name'),
                    'type': ctype,
                    'summary': summary, 'tags': tags, 'analysis': analysis,
                    'evidence': evidence, 'relations': relations,
                    'revision': 1, 'createdAt': now_iso(), 'updatedAt': now_iso(), 'lastBatchId': 'bootstrap',
                }
                rec['depth'] = score_depth(rec)
                showcase[sid] = rec
    return showcase


# ---------------------------------------------------------------------------
# 变更记录 / 备份 / 界面同步
# ---------------------------------------------------------------------------
def backup_files(tag):
    BACKUP_DIR.mkdir(parents=True, exist_ok=True)
    st = stamp()
    saved = []
    if DB_FILE.exists():
        dst = BACKUP_DIR / f"{st}-{tag}-db.json"
        shutil.copy2(DB_FILE, dst)
        saved.append(dst)
    if UI_FILE.exists():
        dst = BACKUP_DIR / f"{st}-{tag}-ui.js"
        shutil.copy2(UI_FILE, dst)
        saved.append(dst)
    # 保留最近 60 对备份
    all_baks = sorted([p for p in BACKUP_DIR.iterdir() if p.is_file() and p.suffix in ('.json', '.js')],
                      key=lambda p: p.name)
    for p in all_baks[:-120]:
        try:
            p.unlink()
        except Exception:
            pass
    return [str(p.relative_to(ROOT)) for p in saved]


def append_revision(entry):
    REVISIONS_FILE.parent.mkdir(parents=True, exist_ok=True)
    with open(REVISIONS_FILE, 'a', encoding='utf-8', newline='\n') as f:
        f.write(json.dumps(entry, ensure_ascii=False) + '\n')


def read_revisions():
    out = []
    if not REVISIONS_FILE.exists():
        return out
    for line in REVISIONS_FILE.read_text(encoding='utf-8').splitlines():
        line = line.strip()
        if not line:
            continue
        try:
            out.append(json.loads(line))
        except Exception:
            continue
    return out


def ensure_changelog_header():
    if not CHANGELOG_FILE.exists():
        CHANGELOG_FILE.parent.mkdir(parents=True, exist_ok=True)
        CHANGELOG_FILE.write_text(
            '# 项目研究库变更记录\n\n'
            '> 由 `归档/research_db.py` 自动追加；机器可读字段见 `revisions.jsonl`，维护报告见 `maintenance/`。\n',
            encoding='utf-8', newline='\n')


def append_changelog(kind, revision, db):
    ensure_changelog_header()
    meta = db.get('meta') or {}
    ds = meta.get('depthStats') or {}
    lv = ds.get('levels') or {}
    lines = [f"\n## v{revision.get('dbVersion')} · {revision.get('ts')} · {kind} · `{revision.get('batchId')}`\n"]
    src = []
    if revision.get('actor'):
        src.append('actor=' + str(revision.get('actor')))
    if revision.get('model'):
        src.append('model=' + str(revision.get('model')))
    if revision.get('note'):
        src.append('备注=' + str(revision.get('note')))
    if src:
        lines.append('- 来源：' + ' · '.join(src) + '\n')
    targets = revision.get('targets') or []
    if targets:
        lines.append(f"- 更新目标（{len(targets)}）：\n")
        for t in targets[:40]:
            lines.append(f"  - `{t.get('id')}` {t.get('name') or ''}：" + '、'.join(t.get('changedPaths') or []) + '\n')
        if len(targets) > 40:
            lines.append(f"  - …其余 {len(targets) - 40} 条见 revisions.jsonl\n")
    mt = revision.get('maintenance') or {}
    if mt:
        lines.append(f"- 维护：errors={mt.get('errors', 0)} · warnings={mt.get('warnings', 0)} · 自动修复 {mt.get('fixed', 0)} 项\n")
    lines.append(f"- 库规模：仓库 {meta.get('counts', {}).get('repos')} · 方案 {meta.get('counts', {}).get('showcase')} · "
                 f"平均深度 {ds.get('avgScore')} · 等级分布 L1={lv.get('1')} / L2={lv.get('2')} / L3={lv.get('3')} / L4={lv.get('4')}\n")
    lines.append(f"- UI 同步：`管理平台/public/research-projects-data.js` · dbVersion=v{meta.get('dbVersion')} · "
                 f"digest={str(meta.get('digest') or '')[:16]}…\n")
    with open(CHANGELOG_FILE, 'a', encoding='utf-8', newline='\n') as f:
        f.write(''.join(lines))


def scrape_ui_payload():
    if not UI_FILE.exists():
        return None, '界面数据文件不存在：' + str(UI_FILE.relative_to(ROOT))
    text = UI_FILE.read_text(encoding='utf-8')
    marker = 'window.RESEARCH_PROJECTS_DB = '
    i = text.find(marker)
    if i < 0:
        return None, '界面数据文件缺少 RESEARCH_PROJECTS_DB 标记'
    raw = text[i + len(marker):].strip()
    if raw.endswith(';'):
        raw = raw[:-1]
    try:
        return json.loads(raw), None
    except Exception as ex:
        return None, '界面数据文件 JSON 解析失败：' + str(ex)


def ui_meta(db):
    m = db.get('meta') or {}
    return {
        'schemaVersion': m.get('schemaVersion', SCHEMA_VERSION),
        'dbVersion': m.get('dbVersion'),
        'updatedAt': m.get('updatedAt'),
        'digest': m.get('digest'),
        'generatedAt': now_iso(),
        'counts': m.get('counts'),
        'depthStats': m.get('depthStats'),
        'lastMaintenance': m.get('lastMaintenance'),
        'quality': m.get('quality'),
        'uiFile': 'public/research-projects-data.js',
    }


def materialize_ui(db):
    payload = {'meta': ui_meta(db), 'repos': db.get('repos') or {}, 'showcase': db.get('showcase') or {}}
    body = json.dumps(payload, ensure_ascii=False, separators=(',', ':')).replace('</script', '<\\/script')
    head = ('// AUTO-GENERATED by 归档/research_db.py — DO NOT EDIT BY HAND.\n'
            f"// dbVersion: {(db.get('meta') or {}).get('dbVersion')} | digest: {(db.get('meta') or {}).get('digest')}\n"
            '// 修改请走：归档/research_db.py update / maintain（自动重新生成并校验本文件）\n')
    atomic_write(UI_FILE, head + 'window.RESEARCH_PROJECTS_DB = ' + body + ';\n')


def check_ui_sync(db):
    ui, err = scrape_ui_payload()
    if err:
        return False, [err]
    issues = []
    meta = db.get('meta') or {}
    um = ui.get('meta') or {}
    if um.get('digest') != meta.get('digest'):
        issues.append(f"界面 digest({str(um.get('digest'))[:12]}…) ≠ 数据库 digest({str(meta.get('digest'))[:12]}…)")
    if um.get('dbVersion') != meta.get('dbVersion'):
        issues.append(f"界面 dbVersion({um.get('dbVersion')}) ≠ 数据库({meta.get('dbVersion')})")
    if ui.get('repos') != (db.get('repos') or {}):
        issues.append('界面 repos 内容与数据库不一致')
    if ui.get('showcase') != (db.get('showcase') or {}):
        issues.append('界面 showcase 内容与数据库不一致')
    if (um.get('counts') or {}) != (meta.get('counts') or {}):
        issues.append('界面 counts 与数据库不一致')
    return len(issues) == 0, issues


def write_maintenance_report(report, prefix='maintenance', batch_id=None):
    MAINT_DIR.mkdir(parents=True, exist_ok=True)
    st = stamp()
    name = f"{prefix}-{st}.json"
    if batch_id:
        name = f"{prefix}-{re.sub(r'[^A-Za-z0-9._-]+', '_', batch_id)[:50]}-{st}.json"
    data = dict(report)
    data['reportFile'] = 'maintenance/' + name
    text = json.dumps(data, ensure_ascii=False, indent=1)
    atomic_write(MAINT_DIR / name, text)
    atomic_write(MAINT_DIR / 'latest.json', text)
    # 保留最近 40 份维护报告（latest.json 除外）
    files = sorted([p for p in MAINT_DIR.iterdir() if p.is_file() and p.name != 'latest.json' and p.suffix == '.json'],
                   key=lambda p: p.name)
    for p in files[:-40]:
        try:
            p.unlink()
        except Exception:
            pass
    return data['reportFile']


# ---------------------------------------------------------------------------
# 近似重复检测（维护整理用）：64-bit SimHash + 分带 LSH 候选召回
# 仅产生非阻断告警，不自动改写或删除档案内容（避免误伤语义相近但独立的项目）
# ---------------------------------------------------------------------------
SIMHASH_BANDS = 8
SIMHASH_MAX_HAMMING = 3
SIMHASH_MAX_BUCKET = 400
SIMHASH_MAX_SHINGLES = 160


def simhash64(text):
    """规范化文本的字符 4-gram SimHash（64 位）；过短或信息量不足返回 None。"""
    s = re.sub(r'[^0-9a-z\u4e00-\u9fff]+', '', str(text or '').lower())
    if len(s) < 12:
        return None
    grams = sorted({s[i:i + 4] for i in range(len(s) - 3)})
    if len(grams) < 3:
        return None
    if len(grams) > SIMHASH_MAX_SHINGLES:
        stride = max(1, len(grams) // SIMHASH_MAX_SHINGLES)
        grams = grams[::stride][:SIMHASH_MAX_SHINGLES]
    vec = [0] * 64
    for g in grams:
        h = int.from_bytes(hashlib.blake2b(g.encode('utf-8'), digest_size=8).digest(), 'big')
        for b in range(64):
            vec[b] += 1 if (h >> b) & 1 else -1
    sig = 0
    for b, w in enumerate(vec):
        if w > 0:
            sig |= 1 << b
    return sig


def find_near_duplicates(db, max_hamming=SIMHASH_MAX_HAMMING):
    """返回摘要近似重复对（按 SimHash 距离升序）：[{a, b, aName, bName, distance}]。"""
    items = []
    linked = set()
    for coll in (db.get('repos') or {}, db.get('showcase') or {}):
        for rid, rec in coll.items():
            if not isinstance(rec, dict):
                continue
            for r in (rec.get('relations') or []):
                if isinstance(r, dict) and r.get('target'):
                    linked.add((rid, str(r['target'])))
                    linked.add((str(r['target']), rid))
            sig = simhash64(rec.get('summary'))
            if sig is not None:
                items.append((rid, str(rec.get('name') or ''), sig))
    if len(items) < 2:
        return []
    width = 64 // SIMHASH_BANDS
    mask = (1 << width) - 1
    buckets = [{} for _ in range(SIMHASH_BANDS)]
    for rid, _, sig in items:
        for bi in range(SIMHASH_BANDS):
            buckets[bi].setdefault((sig >> (bi * width)) & mask, []).append(rid)
    sig_of = {rid: sig for rid, _, sig in items}
    name_of = {rid: nm for rid, nm, _ in items}
    seen = set()
    pairs = []
    for bmap in buckets:
        for ids in bmap.values():
            if len(ids) < 2 or len(ids) > SIMHASH_MAX_BUCKET:
                continue
            for i in range(len(ids)):
                for j in range(i + 1, len(ids)):
                    a, b = ids[i], ids[j]
                    if a == b:
                        continue
                    pair = (a, b) if a < b else (b, a)
                    if pair in seen or pair in linked:
                        continue
                    seen.add(pair)
                    d = (sig_of[pair[0]] ^ sig_of[pair[1]]).bit_count()
                    if d <= max_hamming:
                        pairs.append({'a': pair[0], 'b': pair[1], 'aName': name_of[pair[0]],
                                      'bName': name_of[pair[1]], 'distance': d})
    pairs.sort(key=lambda x: (x['distance'], x['a'], x['b']))
    return pairs


# ---------------------------------------------------------------------------
# 维护整理
# ---------------------------------------------------------------------------
def run_maintenance(db, source='maintain', batch_id=None):
    at = now_iso()
    errors, warnings, fixes = [], [], []
    fix_count = 0

    def add_err(code, rid, msg):
        errors.append({'code': code, 'id': rid, 'msg': msg})

    def add_warn(code, rid, msg):
        warnings.append({'code': code, 'id': rid, 'msg': msg})

    def add_fix(rid, msg):
        nonlocal fix_count
        fix_count += 1
        if len(fixes) < 80:
            fixes.append({'id': rid, 'msg': msg})

    repos = db.get('repos')
    showcase = db.get('showcase')
    if not isinstance(repos, dict) or not isinstance(showcase, dict):
        add_err('structure', None, '数据库缺少 repos / showcase 对象')
        repos = repos if isinstance(repos, dict) else {}
        showcase = showcase if isinstance(showcase, dict) else {}

    caps = load_caps()
    R = None
    try:
        R = load_research_data()
    except Exception as ex:
        add_warn('source-research', None, f'无法读取 research-data.js：{ex}')
    valid_domains = {d.get('d') for d in (R.get('domains') or [])} if R else set()
    valid_families = {f.get('id') for f in (R.get('families') or [])} if R else set()

    # 1) 字段规范化 / 去重 / 异常检查
    for kind, coll in (('repo', repos), ('showcase', showcase)):
        for rid, rec in list(coll.items()):
            if not isinstance(rec, dict):
                add_err('structure', rid, '档案不是 JSON 对象')
                continue
            if rec.get('id') != rid:
                add_err('id-mismatch', rid, f'id 字段（{rec.get("id")}）与键不一致')
            if rec.get('kind') != kind:
                add_err('kind-mismatch', rid, f'kind 字段应为 {kind}')
            name = rec.get('name')
            if not isinstance(name, str) or not name.strip():
                add_err('missing-name', rid, '缺少 name')
            elif name != name.strip():
                rec['name'] = name.strip()
                add_fix(rid, '清理 name 首尾空白')
            s = rec.get('summary')
            if not isinstance(s, str) or len(s.strip()) < 8:
                add_err('summary', rid, 'summary 缺失或过短（至少 8 字）')
            else:
                if s != s.strip():
                    rec['summary'] = s.strip()
                    add_fix(rid, '清理 summary 首尾空白')
                if len(rec['summary']) > 800:
                    add_err('summary-long', rid, f"summary 超过 800 字（{len(rec['summary'])}）")
                if is_placeholder(s):
                    add_warn('placeholder', rid, 'summary 含占位措辞')

            # tags
            tags = rec.get('tags')
            if not isinstance(tags, list):
                add_err('tags', rid, 'tags 不是数组')
                if tags is None:
                    rec['tags'] = []
                    add_fix(rid, '补齐缺失 tags 字段')
            else:
                nt, seen, ch = [], set(), False
                for t in tags:
                    if not isinstance(t, str):
                        add_err('tags-item', rid, 'tags 含非字符串项')
                        ch = True
                        continue
                    ts = t.strip()
                    if not ts:
                        ch = True
                        continue
                    k = ts.casefold()
                    if k in seen:
                        ch = True
                        continue
                    if ts != t:
                        ch = True
                    seen.add(k)
                    nt.append(ts[:30])
                if ch:
                    rec['tags'] = nt
                    add_fix(rid, '清理 / 去重 tags')

            # analysis
            a = rec.get('analysis')
            if not isinstance(a, dict):
                add_err('analysis', rid, 'analysis 不是对象')
                rec['analysis'] = {}
                add_fix(rid, '初始化缺失 analysis 对象')
                a = rec['analysis']
            for k in list(a.keys()):
                if k not in ANALYSIS_ALLOWED:
                    add_err('analysis-key', rid, f'未知 analysis 字段：{k}')
                    continue
                v = a[k]
                if k in ANALYSIS_STR:
                    if not isinstance(v, str):
                        add_err('analysis-type', rid, f'analysis.{k} 必须是字符串')
                        continue
                    vs = v.strip()
                    if not vs:
                        del a[k]
                        add_fix(rid, f'移除空 analysis.{k}')
                    elif vs != v:
                        a[k] = vs
                        add_fix(rid, f'清理 analysis.{k} 首尾空白')
                    elif len(vs) > 2000:
                        add_err('analysis-long', rid, f'analysis.{k} 过长（{len(vs)}）')
                    if is_placeholder(vs):
                        add_warn('placeholder', rid, f'analysis.{k} 含占位措辞')
                else:
                    if not isinstance(v, list):
                        add_err('analysis-type', rid, f'analysis.{k} 必须是数组')
                        continue
                    nv, seen, ch = [], set(), False
                    for x in v:
                        if not isinstance(x, str):
                            add_err('analysis-item', rid, f'analysis.{k} 含非字符串项')
                            ch = True
                            continue
                        xs = x.strip()
                        if not xs:
                            ch = True
                            continue
                        kk = xs.casefold()
                        if kk in seen:
                            ch = True
                            continue
                        seen.add(kk)
                        nv.append(xs[:240])
                        if xs != x:
                            ch = True
                        if is_placeholder(xs):
                            add_warn('placeholder', rid, f'analysis.{k} 含占位措辞')
                    if not nv:
                        if k in a:
                            del a[k]
                            add_fix(rid, f'移除空 analysis.{k}')
                    elif ch:
                        a[k] = nv
                        add_fix(rid, f'清理 / 去重 analysis.{k}')
                    if len(nv) > 10:
                        add_warn('analysis-list-long', rid, f'analysis.{k} 超过 10 条')

            # evidence
            ev = rec.get('evidence')
            if not isinstance(ev, list):
                add_err('evidence', rid, 'evidence 不是数组')
                if ev is None:
                    rec['evidence'] = []
                    add_fix(rid, '补齐缺失 evidence 字段')
            else:
                nev, seen, ch = [], set(), False
                for e in ev:
                    if not isinstance(e, dict):
                        add_err('evidence-item', rid, 'evidence 条目不是对象')
                        ch = True
                        continue
                    et = str(e.get('type') or '').strip()
                    esrc = str(e.get('source') or '').strip()
                    if et not in EVIDENCE_TYPES:
                        add_err('evidence-type', rid, f'未知证据类型：{et}')
                        ch = True
                        continue
                    if not esrc:
                        add_err('evidence-source', rid, '证据缺少 source')
                        ch = True
                        continue
                    if esrc.startswith(('http://', 'https://')) and not re.match(r'^https?://\S+$', esrc):
                        add_err('evidence-url', rid, f'证据 URL 不合法：{esrc[:60]}')
                        ch = True
                        continue
                    cur = {'type': et, 'source': esrc}
                    if e.get('quote') is not None:
                        if not isinstance(e.get('quote'), str):
                            add_err('evidence-quote', rid, 'quote 必须是字符串')
                            ch = True
                            continue
                        q = e['quote'].strip()
                        if q:
                            cur['quote'] = q[:1000]
                            if q != e['quote']:
                                ch = True
                    if e.get('note') is not None:
                        if not isinstance(e.get('note'), str):
                            add_err('evidence-note', rid, 'note 必须是字符串')
                            ch = True
                            continue
                        n = e['note'].strip()
                        if n:
                            cur['note'] = n[:300]
                            if n != e['note']:
                                ch = True
                    key = (et, esrc, cur.get('quote', ''))
                    if key in seen:
                        ch = True
                        continue
                    seen.add(key)
                    nev.append(cur)
                if ch:
                    rec['evidence'] = nev
                    add_fix(rid, '清理 / 去重 evidence')
                if len(nev) > 40:
                    add_warn('evidence-long', rid, f'evidence 超过 40 条（{len(nev)}）')

            # relations
            rels = rec.get('relations')
            if not isinstance(rels, list):
                add_err('relations', rid, 'relations 不是数组')
                if rels is None:
                    rec['relations'] = []
                    add_fix(rid, '补齐缺失 relations 字段')
            else:
                nrel, seen, ch = [], set(), False
                for r in rels:
                    if not isinstance(r, dict):
                        add_err('relation-item', rid, 'relation 条目不是对象')
                        ch = True
                        continue
                    rt = str(r.get('type') or '').strip()
                    tg = str(r.get('target') or '').strip()
                    if rt not in REL_TYPES:
                        add_err('relation-type', rid, f'未知关系类型：{rt}')
                        ch = True
                        continue
                    if tg == rid:
                        add_fix(rid, '移除自引用关系')
                        ch = True
                        continue
                    if tg not in repos and tg not in showcase:
                        add_err('relation-target', rid, f'关系目标不存在：{tg}')
                        ch = True
                        continue
                    if rt == 'repo' and tg not in repos:
                        add_err('relation-kind', rid, f'类型 repo 的目标不是仓库档案：{tg}')
                        ch = True
                        continue
                    if rt == 'showcase' and tg not in showcase:
                        add_err('relation-kind', rid, f'类型 showcase 的目标不是方案档案：{tg}')
                        ch = True
                        continue
                    cur = {'type': rt, 'target': tg}
                    if r.get('note') is not None:
                        if not isinstance(r.get('note'), str):
                            add_err('relation-note', rid, 'relation.note 必须是字符串')
                            ch = True
                            continue
                        n = r['note'].strip()
                        if n:
                            cur['note'] = n[:200]
                            if n != r['note']:
                                ch = True
                    key = (rt, tg)
                    if key in seen:
                        ch = True
                        continue
                    seen.add(key)
                    nrel.append(cur)
                if ch:
                    rec['relations'] = nrel
                    add_fix(rid, '清理 / 去重 relations')
                if len(nrel) > 60:
                    add_warn('relations-long', rid, f'relations 超过 60 条（{len(nrel)}）')

            # 领域 / family 校验
            if kind == 'showcase':
                if R:
                    if rec.get('domain') not in valid_domains:
                        add_err('domain-invalid', rid, f"未知主题域：{rec.get('domain')}")
                    if rec.get('family') not in valid_families:
                        add_err('family-invalid', rid, f"未知家族：{rec.get('family')}")

    # 2) 双向关系补齐：showcase ↔ repo（幂等）
    for sid, srec in showcase.items():
        for r in list(srec.get('relations') or []):
            if r.get('type') == 'repo' and r.get('target') in repos:
                tr = repos[r['target']]
                tr_rels = tr.setdefault('relations', [])
                if not any(x.get('type') == 'showcase' and x.get('target') == sid for x in tr_rels):
                    tr_rels.append({'type': 'showcase', 'target': sid,
                                    'note': f"{srec.get('domain', '')} {srec.get('name', '')} 代表方案"[:200]})
                    add_fix(r['target'], f'补齐反向关系 showcase→{sid}')
    for rid, rrec in repos.items():
        for r in list(rrec.get('relations') or []):
            if r.get('type') == 'showcase' and r.get('target') in showcase:
                tr = showcase[r['target']]
                tr_rels = tr.setdefault('relations', [])
                if not any(x.get('type') == 'repo' and x.get('target') == rid for x in tr_rels):
                    tr_rels.append({'type': 'repo', 'target': rid, 'note': '代表仓库'})
                    add_fix(r['target'], f'补齐反向关系 repo→{rid}')

    # 3) 与权威项目库一致性（覆盖 / 能力码）
    try:
        dump = read_json(SOURCES['projects'])
        expected = {}
        used = {}
        for idx, p in enumerate(dump):
            key = str(p.get('key') or p.get('name') or f'item-{idx}')
            rid = repo_id_for_key(key)
            if rid in used:
                rid = rid + '-' + sha_text(key)[:4]
            expected[rid] = p
        missing = sorted(set(expected) - set(repos))
        if missing:
            add_err('repo-coverage', None, f'权威项目库有 {len(missing)} 条未建档，例如：{missing[:3]}')
        extra = sorted(set(repos) - set(expected))
        if extra:
            add_warn('repo-extra', None, f'研究库含 {len(extra)} 条权威项目库之外的新增档案：{extra[:3]}')
        for rid, rec in repos.items():
            rm = rec.get('repoMeta') or {}
            for c in (rm.get('codes') or []):
                if caps and c not in caps:
                    add_err('code-invalid', rid, f'能力码不在 104 项能力码表内：{c}')
    except Exception as ex:
        add_warn('source-projects', None, f'无法读取 _projects_dump.json 做一致性校验：{ex}')

    # 4) 与展示数据一致性（84 方案覆盖率）
    if R:
        expected_show = {}
        for f in R.get('families') or []:
            for dletter in f.get('domains') or []:
                dm = next((x for x in (R.get('domains') or []) if x.get('d') == dletter), None)
                if not dm:
                    add_err('domain-missing', None, f'展示数据缺少主题域 {dletter}')
                    continue
                for item in dm.get('items') or []:
                    sid = showcase_id(f.get('id'), dletter, item)
                    expected_show[sid] = (item, dletter, f.get('id'))
        miss_s = sorted(set(expected_show) - set(showcase))
        if miss_s:
            add_err('showcase-coverage', None, f'展示数据有 {len(miss_s)} 个方案缺少研究档案，例如：{miss_s[:4]}')
        extra_s = sorted(set(showcase) - set(expected_show))
        if extra_s:
            add_warn('showcase-extra', None, f'研究库有 {len(extra_s)} 个方案未出现在展示数据中：{extra_s[:3]}')
        for sid, rec in showcase.items():
            exp = expected_show.get(sid)
            if exp and (rec.get('name') != exp[0] or rec.get('domain') != exp[1] or rec.get('family') != exp[2]):
                add_err('showcase-mismatch', sid, '档案名称 / 域 / 族与展示数据不一致')

    # 5) 重复检查（仓库标识、档案名称）
    seen_repo = {}
    for rid, rec in repos.items():
        rm = rec.get('repoMeta') or {}
        rp = str(rm.get('repo') or '').strip().lower()
        if rp:
            if rp in seen_repo:
                add_err('repo-duplicate', rid, f'仓库标识重复：{rp}（另见 {seen_repo[rp]}）')
            else:
                seen_repo[rp] = rid
    seen_show = {}
    for sid, rec in showcase.items():
        k = str(rec.get('domain')) + '\u0000' + str(rec.get('name'))
        if k in seen_show:
            add_err('showcase-duplicate', sid, f'同域内方案重名：{rec.get("name")}（另见 {seen_show[k]}）')
        else:
            seen_show[k] = sid

    # 5b) 摘要近似重复（SimHash + 分带 LSH；只告警不自动删改）
    near_dups = find_near_duplicates(db)
    for nd in near_dups[:20]:
        add_warn('near-duplicate', nd['a'],
                 f"摘要与 {nd['b']}（{nd['bName'] or '—'}）高度近似（SimHash 距离 {nd['distance']}），建议核对是否同质化")

    # 6) 派生字段重算：深度分 / 缺失时间戳
    derived_changed = 0
    for coll in (repos, showcase):
        for rid, rec in coll.items():
            if not isinstance(rec, dict):
                continue
            nd = score_depth(rec)
            if rec.get('depth') != nd:
                rec['depth'] = nd
                derived_changed += 1
            if not rec.get('createdAt'):
                rec['createdAt'] = rec.get('updatedAt') or at
            if not rec.get('updatedAt'):
                rec['updatedAt'] = rec.get('createdAt')
            rec.setdefault('revision', 1)
            rec.setdefault('lastBatchId', 'bootstrap')

    if fix_count:
        # 修复可能改变反向关系，重算深度
        for coll in (repos, showcase):
            for rid, rec in coll.items():
                nd = score_depth(rec)
                if rec.get('depth') != nd:
                    rec['depth'] = nd
                    derived_changed += 1

    # 7) 汇总统计
    levels = {str(i): 0 for i in range(1, 5)}
    rel_total = 0
    rec_with_rel = 0
    for coll in (repos, showcase):
        for rec in coll.values():
            d = rec.get('depth') or score_depth(rec)
            levels[str(int(d.get('level', 1)))] = levels.get(str(int(d.get('level', 1))), 0) + 1
            nr = len(rec.get('relations') or [])
            rel_total += nr
            if nr:
                rec_with_rel += 1
    counts = {
        'repos': len(repos), 'showcase': len(showcase),
        'relations': rel_total, 'domains': len({rec.get('domain') for rec in showcase.values() if rec.get('domain')}),
    }
    ds = depth_stats({'repos': repos, 'showcase': showcase})
    db.setdefault('meta', {})
    db['meta']['counts'] = counts
    db['meta']['depthStats'] = ds

    # 7b) 证据链质量统计（离线、只读：用于定向补证据摘录，不产生逐条告警噪音）
    ev_total = ev_quoted = ev_url = ev_archive = records_without_quote = 0
    quote_owners = {}
    for coll in (repos, showcase):
        for rid, rec in coll.items():
            if not isinstance(rec, dict):
                continue
            has_quote = False
            for e in (rec.get('evidence') or []):
                if not isinstance(e, dict):
                    continue
                ev_total += 1
                src = str(e.get('source') or '').strip()
                if src.startswith(('http://', 'https://')):
                    ev_url += 1
                elif src:
                    ev_archive += 1
                q = str(e.get('quote') or '').strip()
                if q:
                    ev_quoted += 1
                    has_quote = True
                    if len(q) >= 20:
                        quote_owners.setdefault(q, set()).add(rid)
            if not has_quote:
                records_without_quote += 1
    evidence_check = {
        'total': ev_total, 'withQuote': ev_quoted, 'missingQuote': ev_total - ev_quoted,
        'quoteCoveragePct': round(ev_quoted / ev_total * 100, 1) if ev_total else 0,
        'urlCount': ev_url, 'archiveRefCount': ev_archive,
        'recordsWithoutQuote': records_without_quote,
        'sharedQuoteGroups': sum(1 for ids in quote_owners.values() if len(ids) > 1),
    }

    status = 'error' if errors else ('warning' if warnings else 'ok')
    report = {
        'at': at, 'source': source, 'batchId': batch_id, 'status': status,
        'dbVersion': (db.get('meta') or {}).get('dbVersion'),
        'errors': errors, 'warnings': warnings,
        'fixed': fixes, 'fixedCount': fix_count, 'derivedUpdated': derived_changed,
        'checks': {
            'consistency': {'repos': len(repos), 'showcase': len(showcase), 'domains': counts['domains'],
                            'capCodes': len(caps)},
            'duplicates': {'repoDuplicate': sum(1 for e in errors if e['code'] == 'repo-duplicate'),
                           'showcaseDuplicate': sum(1 for e in errors if e['code'] == 'showcase-duplicate'),
                           'nearDuplicatePairs': len(near_dups), 'nearDuplicates': near_dups[:10],
                           'nearDuplicateMethod': f'simhash64-4gram-{SIMHASH_BANDS}band-hamming<={SIMHASH_MAX_HAMMING}'},
            'relations': {'total': rel_total, 'recordsWithRelations': rec_with_rel},
            'anomalies': {'warnings': len(warnings), 'placeholders': sum(1 for w in warnings if w['code'] == 'placeholder')},
            'evidence': evidence_check,
        },
        'counts': counts, 'depthStats': ds,
    }
    return report


# ---------------------------------------------------------------------------
# 批次校验与合并
# ---------------------------------------------------------------------------
def _val_str(errs, path, v, min_len, max_len, allow_placeholder=False, allow_empty=False):
    if not isinstance(v, str):
        errs.append(f'{path} 必须是字符串')
        return
    s = v.strip()
    if not s and allow_empty:
        return
    if len(s) < min_len:
        errs.append(f'{path} 长度不足（至少 {min_len} 字，当前 {len(s)}）')
    if len(s) > max_len:
        errs.append(f'{path} 过长（最多 {max_len} 字，当前 {len(s)}）')
    if '\x00' in s or '\r' in s:
        errs.append(f'{path} 含非法控制字符')
    if not allow_placeholder and is_placeholder(s):
        errs.append(f'{path} 含占位措辞（TODO/TBD/待补充/占位等）')


def validate_batch(batch, db):
    errs = []
    if not isinstance(batch, dict):
        return ['批次文件顶层必须是 JSON 对象']
    unknown = set(batch) - BATCH_ALLOWED
    if unknown:
        errs.append('批次含未知顶层字段：' + ', '.join(sorted(unknown)))
    if batch.get('schemaVersion') != SCHEMA_VERSION or isinstance(batch.get('schemaVersion'), bool):
        errs.append(f'schemaVersion 必须为整数 {SCHEMA_VERSION}')
    bid = batch.get('batchId')
    if not isinstance(bid, str) or not re.match(r'^[A-Za-z0-9][A-Za-z0-9._-]{2,79}$', bid):
        errs.append('batchId 必填，且仅允许字母/数字/._-（3~80 位）')
    for k, mx in (('createdAt', 40), ('model', 80), ('note', 300)):
        if k in batch and batch[k] is not None:
            if not isinstance(batch[k], str) or len(batch[k]) > mx:
                errs.append(f'{k} 必须是不超过 {mx} 字符的字符串')
    if 'actor' in batch and batch['actor'] not in ACTORS:
        errs.append('actor 仅支持 llm / human / pipeline')
    ups = batch.get('updates')
    if not isinstance(ups, list) or not ups:
        errs.append('updates 必须是非空数组')
        return errs
    if len(ups) > 200:
        errs.append('单个批次最多 200 条更新')
    all_ids = set(db.get('repos') or {}) | set(db.get('showcase') or {})
    seen_targets = set()
    for i, u in enumerate(ups):
        p = f'updates[{i}]'
        if not isinstance(u, dict):
            errs.append(f'{p} 必须是对象')
            continue
        uk = set(u) - UPDATE_ALLOWED
        if uk:
            errs.append(f'{p} 含未知字段：' + ', '.join(sorted(uk)))
        target = u.get('target')
        if not isinstance(target, str) or not re.match(r'^(repo|showcase):.+$', target):
            errs.append(f'{p}.target 必须形如 repo:owner/name 或 showcase:<域>-<名>')
            continue
        if target not in all_ids:
            errs.append(f'{p}.target 不存在于研究库：{target}（只允许更新既有档案，禁止新建或猜测 id）')
        if target in seen_targets:
            errs.append(f'{p}.target 在批次内重复：{target}')
        seen_targets.add(target)
        fields = u.get('fields')
        if not isinstance(fields, dict) or not fields:
            errs.append(f'{p}.fields 必须是非空对象')
            continue
        fk = set(fields) - set(WRITABLE_FIELDS)
        if fk:
            errs.append(f'{p}.fields 含不可写字段：' + ', '.join(sorted(fk)) +
                        '（仅允许 summary/tags/analysis/evidence/relations；id/name/repoMeta/depth 等由系统维护）')
        if 'summary' in fields:
            _val_str(errs, f'{p}.fields.summary', fields['summary'], 10, 600)
        if 'tags' in fields:
            tags = fields['tags']
            if not isinstance(tags, list) or not (1 <= len(tags) <= 12):
                errs.append(f'{p}.fields.tags 必须是 1~12 项的数组')
            else:
                seen = set()
                for j, t in enumerate(tags):
                    _val_str(errs, f'{p}.fields.tags[{j}]', t, 1, 30)
                    if isinstance(t, str):
                        k = t.strip().casefold()
                        if k in seen:
                            errs.append(f'{p}.fields.tags 含重复项：{t}')
                        seen.add(k)
        if 'analysis' in fields:
            a = fields['analysis']
            if not isinstance(a, dict) or not a:
                errs.append(f'{p}.fields.analysis 必须是非空对象')
            else:
                ak = set(a) - ANALYSIS_ALLOWED
                if ak:
                    errs.append(f'{p}.fields.analysis 含未知字段：' + ', '.join(sorted(ak)))
                for k, v in a.items():
                    if k in ANALYSIS_STR:
                        _val_str(errs, f'{p}.fields.analysis.{k}', v, 8, 1500 if k == 'mechanism' else 1200)
                    elif k in ANALYSIS_LIST:
                        if not isinstance(v, list) or not (1 <= len(v) <= 10):
                            errs.append(f'{p}.fields.analysis.{k} 必须是 1~10 项的字符串数组')
                            continue
                        seen = set()
                        for j, x in enumerate(v):
                            _val_str(errs, f'{p}.fields.analysis.{k}[{j}]', x, 4, 240)
                            if isinstance(x, str):
                                kk = x.strip().casefold()
                                if kk in seen:
                                    errs.append(f'{p}.fields.analysis.{k} 含重复项：{x[:30]}')
                                seen.add(kk)
        if 'evidence' in fields:
            ev = fields['evidence']
            if not isinstance(ev, list) or not (1 <= len(ev) <= 10):
                errs.append(f'{p}.fields.evidence 必须是 1~10 项的数组')
            else:
                for j, e in enumerate(ev):
                    ep = f'{p}.fields.evidence[{j}]'
                    if not isinstance(e, dict):
                        errs.append(f'{ep} 必须是对象')
                        continue
                    ek = set(e) - {'type', 'source', 'quote', 'note'}
                    if ek:
                        errs.append(f'{ep} 含未知字段：' + ', '.join(sorted(ek)))
                    if e.get('type') not in EVIDENCE_TYPES:
                        errs.append(f'{ep}.type 不合法：{e.get("type")!r}（允许：{"/".join(EVIDENCE_TYPES)}）')
                    src = e.get('source')
                    _val_str(errs, f'{ep}.source', src, 4, 400)
                    if isinstance(src, str) and src.strip().startswith(('http://', 'https://')) and not re.match(r'^https?://\S+$', src.strip()):
                        errs.append(f'{ep}.source 不是合法 URL')
                    if 'quote' in e and e['quote'] is not None:
                        _val_str(errs, f'{ep}.quote', e['quote'], 8, 800)
                    if 'note' in e and e['note'] is not None:
                        _val_str(errs, f'{ep}.note', e['note'], 2, 240)
        if 'relations' in fields:
            rels = fields['relations']
            if not isinstance(rels, list) or not (1 <= len(rels) <= 10):
                errs.append(f'{p}.fields.relations 必须是 1~10 项的数组')
            else:
                seen = set()
                for j, r in enumerate(rels):
                    rp = f'{p}.fields.relations[{j}]'
                    if not isinstance(r, dict):
                        errs.append(f'{rp} 必须是对象')
                        continue
                    rk = set(r) - {'type', 'target', 'note'}
                    if rk:
                        errs.append(f'{rp} 含未知字段：' + ', '.join(sorted(rk)))
                    if r.get('type') not in REL_TYPES:
                        errs.append(f'{rp}.type 不合法：{r.get("type")!r}（允许：{"/".join(REL_TYPES)}）')
                    tg = r.get('target')
                    if not isinstance(tg, str) or tg not in all_ids:
                        errs.append(f'{rp}.target 不在研究库中：{tg!r}（关系只能指向已存在档案）')
                    elif tg == target:
                        errs.append(f'{rp}.target 不能指向自身')
                    if 'note' in r and r['note'] is not None:
                        if not isinstance(r['note'], str) or len(r['note']) > 200:
                            errs.append(f'{rp}.note 必须是不超过 200 字符的字符串')
                    key = (r.get('type'), tg)
                    if key in seen:
                        errs.append(f'{rp} 与同条更新中的关系重复：{key[0]}→{key[1]}')
                    seen.add(key)
    return errs


def apply_batch(db, batch):
    target_index = {}
    for coll in (db.get('repos') or {}, db.get('showcase') or {}):
        for k, v in coll.items():
            target_index[k] = v
    bid = batch['batchId']
    actor = batch.get('actor') or 'llm'
    ts = now_iso()
    changed = []
    for u in batch['updates']:
        rec = target_index[u['target']]
        fields = u['fields']
        paths = []

        if 'summary' in fields:
            ns = fields['summary'].strip()
            if ns != rec.get('summary'):
                rec['summary'] = ns
                paths.append('summary')

        if 'tags' in fields:
            arr = rec.setdefault('tags', [])
            have = {x.casefold() for x in arr if isinstance(x, str)}
            added = []
            for t in fields['tags']:
                s = t.strip()
                if s.casefold() not in have:
                    arr.append(s[:30])
                    have.add(s.casefold())
                    added.append(s)
            if added:
                paths.append(f"tags(+{len(added)})")

        if 'analysis' in fields:
            a = rec.setdefault('analysis', {})
            for k, v in fields['analysis'].items():
                if k in ANALYSIS_STR:
                    s = v.strip()
                    if a.get(k) != s:
                        a[k] = s
                        paths.append(f'analysis.{k}')
                else:
                    arr = a.setdefault(k, [])
                    have = {x.casefold() for x in arr if isinstance(x, str)}
                    added = 0
                    for x in v:
                        s = x.strip()
                        if s.casefold() not in have:
                            arr.append(s[:240])
                            have.add(s.casefold())
                            added += 1
                    if added:
                        paths.append(f'analysis.{k}(+{added})')

        if 'evidence' in fields:
            arr = rec.setdefault('evidence', [])
            keys = {(e.get('type'), e.get('source'), e.get('quote', '')) for e in arr if isinstance(e, dict)}
            added = 0
            for e in fields['evidence']:
                cur = {'type': e['type'].strip(), 'source': e['source'].strip()}
                if e.get('quote'):
                    cur['quote'] = e['quote'].strip()
                if e.get('note'):
                    cur['note'] = e['note'].strip()
                key = (cur['type'], cur['source'], cur.get('quote', ''))
                if key not in keys:
                    arr.append(cur)
                    keys.add(key)
                    added += 1
            if added:
                paths.append(f'evidence(+{added})')

        if 'relations' in fields:
            arr = rec.setdefault('relations', [])
            keys = {(r.get('type'), r.get('target')) for r in arr if isinstance(r, dict)}
            added = 0
            for r in fields['relations']:
                cur = {'type': r['type'], 'target': r['target']}
                if r.get('note'):
                    cur['note'] = r['note'].strip()
                key = (cur['type'], cur['target'])
                if key not in keys:
                    arr.append(cur)
                    keys.add(key)
                    added += 1
            if added:
                paths.append(f'relations(+{added})')

        if paths:
            rec['revision'] = int(rec.get('revision') or 0) + 1
            rec['updatedAt'] = ts
            rec['updatedBy'] = actor
            rec['lastBatchId'] = bid
            changed.append({'id': rec['id'], 'kind': rec.get('kind'), 'name': rec.get('name'),
                            'changedPaths': paths})
    return changed


def finalize_meta(db, report, report_file=None):
    meta = db.setdefault('meta', {})
    ds = depth_stats(db)
    rel_total = sum(len(rec.get('relations') or []) for coll in (db.get('repos') or {}, db.get('showcase') or {})
                    for rec in coll.values())
    meta['counts'] = {
        'repos': len(db.get('repos') or {}),
        'showcase': len(db.get('showcase') or {}),
        'relations': rel_total,
        'domains': len({r.get('domain') for r in (db.get('showcase') or {}).values() if r.get('domain')}),
    }
    meta['depthStats'] = ds
    meta['lastMaintenance'] = {
        'at': report.get('at'), 'status': report.get('status'),
        'errors': len(report.get('errors') or []), 'warnings': len(report.get('warnings') or []),
        'fixed': report.get('fixedCount', 0), 'report': report_file or report.get('reportFile'),
    }
    dups = ((report.get('checks') or {}).get('duplicates') or {})
    anomalies = ((report.get('checks') or {}).get('anomalies') or {})
    ev = ((report.get('checks') or {}).get('evidence') or {})
    meta['quality'] = {
        'at': report.get('at'),
        'nearDuplicatePairs': int(dups.get('nearDuplicatePairs') or 0),
        'nearDuplicates': dups.get('nearDuplicates') or [],
        'nearDuplicateMethod': dups.get('nearDuplicateMethod'),
        'placeholderWarnings': int(anomalies.get('placeholders') or 0),
        'warningCount': len(report.get('warnings') or []),
        'fixedCount': report.get('fixedCount', 0),
        'evidence': {
            'total': int(ev.get('total') or 0), 'withQuote': int(ev.get('withQuote') or 0),
            'missingQuote': int(ev.get('missingQuote') or 0),
            'quoteCoveragePct': ev.get('quoteCoveragePct', 0),
            'urlCount': int(ev.get('urlCount') or 0),
            'archiveRefCount': int(ev.get('archiveRefCount') or 0),
            'recordsWithoutQuote': int(ev.get('recordsWithoutQuote') or 0),
            'sharedQuoteGroups': int(ev.get('sharedQuoteGroups') or 0),
        },
    }
    return meta


def apply_ui_meta(db):
    meta = db.setdefault('meta', {})
    meta['digest'] = db_digest(db)
    meta['ui'] = {
        'file': '管理平台/public/research-projects-data.js',
        'syncedDbVersion': meta.get('dbVersion'),
        'syncedDigest': meta.get('digest'),
        'syncedAt': now_iso(),
    }
    return meta


def commit_db_and_ui(db):
    """写 DB → 生成 UI → 校验 UI 同步一致。返回 (db, issues)。"""
    apply_ui_meta(db)
    write_db(db)
    materialize_ui(db)
    ok, issues = check_ui_sync(db)
    if not ok:
        die('界面数据同步校验失败：' + '；'.join(issues))
    return db


# ---------------------------------------------------------------------------
# 命令
# ---------------------------------------------------------------------------
def cmd_init(args):
    if DB_FILE.exists() and not args.force:
        die('研究库已存在。如确需从权威源重建（会覆盖研究库并自动备份），请加 --force')
    if DB_FILE.exists():
        baks = backup_files('pre-init')
        print('已备份旧研究库与界面文件：' + ' '.join(baks))
    repos = build_repos()
    R = load_research_data()
    showcase = build_showcase(R, repos)
    now = now_iso()
    db = {
        'meta': {
            'schemaVersion': SCHEMA_VERSION, 'dbVersion': 1, 'createdAt': now, 'updatedAt': now,
            'generator': '归档/research_db.py', 'dbFile': '归档/项目研究库/research_db.json',
            'sourceRefs': {k: str(v.relative_to(ROOT)) for k, v in SOURCES.items()},
        },
        'repos': repos, 'showcase': showcase,
    }
    report = run_maintenance(db, source='bootstrap', batch_id='bootstrap')
    if report['errors']:
        print(f"维护发现 {len(report['errors'])} 项错误，未写入：")
        for e in report['errors'][:25]:
            print('  -', e.get('code'), e.get('id') or '', e.get('msg'))
        sys.exit(1)
    rfile = write_maintenance_report(report, prefix='maintenance-v1', batch_id='bootstrap')
    report['reportFile'] = rfile
    finalize_meta(db, report, rfile)
    apply_ui_meta(db)
    write_db(db)
    materialize_ui(db)
    ok, issues = check_ui_sync(db)
    if not ok:
        die('界面数据同步校验失败：' + '；'.join(issues))
    rev = {
        'ts': now, 'type': 'bootstrap', 'dbVersion': 1, 'batchId': 'bootstrap',
        'actor': 'pipeline', 'model': None, 'note': '从既有权威数据源构建初版研究库（1902 仓库 + 84 方案）',
        'digest': db['meta']['digest'], 'targets': [],
        'maintenance': {'errors': len(report['errors']), 'warnings': len(report['warnings']), 'fixed': report['fixedCount']},
    }
    append_revision(rev)
    append_changelog('bootstrap', rev, db)
    ds = db['meta']['depthStats']
    print(f"初始化完成：v1 · repos={len(repos)} · showcase={len(showcase)} · relations={db['meta']['counts']['relations']} · "
          f"维护 errors={len(report['errors'])} warnings={len(report['warnings'])} fixed={report['fixedCount']} · "
          f"平均深度 {ds['avgScore']} · 等级 {ds['levels']}")
    if report['warnings']:
        print(f"警告（前 10 条）：")
        for w in report['warnings'][:10]:
            print('  -', w.get('code'), w.get('id') or '', w.get('msg'))
    print('界面数据已生成并校验：' + str(UI_FILE.relative_to(ROOT)))


def write_repair_prompt(batch, errs, source_path):
    """校验失败时生成修复提示词（带错误反馈的重试，参考 Instructor 的 reask 模式）：
    把逐条校验错误与原始批次一起落盘，可直接发回模型要求输出修正后的完整 JSON。"""
    raw_bid = batch.get('batchId') if isinstance(batch, dict) else None
    safe = re.sub(r'[^A-Za-z0-9._-]+', '_', str(raw_bid or 'invalid')).strip('_')[:40] or 'invalid'
    p = INBOX_DIR / f'repair_{safe}_{stamp()}.md'
    lines = [
        '# 批次修复任务（研究库校验未通过）',
        '',
        f'你提交的批次 `{raw_bid or "(缺少 batchId)"}` 未通过研究库校验（共 {len(errs)} 项错误），研究库未做任何修改。',
        '请逐条修正下列错误，只输出**一个完整、可直接保存的修正后 JSON 对象**（不要 Markdown 代码围栏、不要解释文字）。',
        '',
        '## 校验错误',
        '',
    ]
    lines += [f'{i + 1}. {e}' for i, e in enumerate(errs[:60])]
    if len(errs) > 60:
        lines.append(f'…其余 {len(errs) - 60} 项')
    lines += [
        '',
        '## 修复规则',
        '- 顶层只允许 `schemaVersion`、`batchId`、`createdAt`、`model`、`actor`、`note`、`updates`；',
        '- `updates[].fields` 只允许 `summary`、`tags`、`analysis`、`evidence`、`relations`；',
        '- 禁止写 `id / name / repoMeta / depth` 等系统字段，禁止占位措辞，禁止编造证据；',
        '- 只修复错误涉及的内容，保留原批次中已正确的更新；无法给出可靠内容时删除该项或该字段；',
        f'- 修正后 `batchId` 保持 `{raw_bid}` 或使用新的唯一编号，保存后重新执行 update。',
        '',
        '## 待修复原始批次',
        '',
        '```json',
        json.dumps(batch, ensure_ascii=False, indent=2),
        '```',
        '',
        f'原批次文件：`{source_path}`',
        '',
    ]
    atomic_write(p, '\n'.join(lines))
    return p


def _strip_trailing_commas(text):
    """字符串感知地移除 `}` / `]` 前的尾随逗号；字符串字面量内的逗号不受影响。"""
    out = []
    in_str = esc = False
    i, n = 0, len(text)
    while i < n:
        c = text[i]
        if in_str:
            out.append(c)
            if esc:
                esc = False
            elif c == '\\':
                esc = True
            elif c == '"':
                in_str = False
            i += 1
            continue
        if c == '"':
            in_str = True
            out.append(c)
            i += 1
            continue
        if c == ',':
            j = i + 1
            while j < n and text[j] in ' \t\r\n':
                j += 1
            if j < n and text[j] in '}]':
                i += 1
                continue
        out.append(c)
        i += 1
    return ''.join(out)


def _extract_balanced_spans(text):
    """字符串感知地扫描全部括号平衡的 JSON 对象/数组片段（按出现位置排序返回文本）。"""
    stack, spans = [], []
    in_str = esc = False
    for i, c in enumerate(text):
        if in_str:
            if esc:
                esc = False
            elif c == '\\':
                esc = True
            elif c == '"':
                in_str = False
            continue
        if c == '"':
            in_str = True
        elif c in '{[':
            stack.append((i, c))
        elif c in '}]':
            if not stack:
                continue
            start, open_c = stack[-1]
            if (open_c == '{' and c == '}') or (open_c == '[' and c == ']'):
                stack.pop()
                spans.append((start, i + 1))
    spans.sort()
    # 只保留最外层片段：避免把畸形对象内部的 `[]`（如单引号伪 JSON 的 updates 数组）误当候选
    outer = [(a, b) for a, b in spans
             if not any(a2 <= a and b <= b2 and (a2, b2) != (a, b) for a2, b2 in spans)]
    return [text[a:b] for a, b in outer]


def parse_batch_text(raw_text):
    """Tier-1 输入文本修复（确定性、零依赖；不引入 jsonmend/llm-output-normalizer 等依赖）：
    严格 JSON 失败时依次尝试 去 BOM → 去首尾空白 → 提取 Markdown 代码围栏 →
    截取正文中的平衡 JSON → 移除尾随逗号。不擅自修正单引号/Python 常量/注释等
    语义不明内容（交给校验拒绝 + 修复提示词）。返回 (对象, 已应用的修复步骤列表)。"""
    repairs = []
    text = raw_text or ''
    try:
        return json.loads(text), repairs
    except Exception:
        pass
    if text.startswith('\ufeff'):
        text = text[1:]
        repairs.append('去除 UTF-8 BOM')
        try:
            return json.loads(text), repairs
        except Exception:
            pass
    stripped = text.strip()
    try:
        return json.loads(stripped), repairs
    except Exception:
        pass
    fixed = _strip_trailing_commas(stripped)
    if fixed != stripped:
        try:
            return json.loads(fixed), repairs + ['移除尾随逗号']
        except Exception:
            pass
    candidates = []
    m = re.search(r'```(?:json)?[ \t]*\r?\n?(.*?)```', stripped, re.S | re.I)
    if m:
        candidates.append((m.group(1).strip(), '提取 Markdown 代码围栏内的 JSON'))
    for bal in _extract_balanced_spans(stripped):
        if not candidates or bal != candidates[0][0]:
            candidates.append((bal, '截取正文中的 JSON 对象'))
    last_err = None
    for cand, note in candidates:
        try:
            return json.loads(cand), repairs + [note]
        except Exception as ex:
            last_err = ex
        fixed = _strip_trailing_commas(cand)
        if fixed != cand:
            try:
                return json.loads(fixed), repairs + [note, '移除尾随逗号']
            except Exception as ex:
                last_err = ex
    raise ValueError(str(last_err or '不是合法 JSON 对象/数组'))


def cmd_update(args):
    db = load_db()
    inp = Path(args.input)
    if not inp.is_absolute():
        inp = (ROOT / inp).resolve() if (ROOT / inp).exists() else inp
    if not inp.exists():
        die('找不到批次文件：' + str(inp))
    try:
        raw_text = inp.read_text(encoding='utf-8')
    except UnicodeDecodeError as ex:
        die('批次文件不是 UTF-8 编码：' + str(ex))
    try:
        batch, input_repairs = parse_batch_text(raw_text)
    except Exception as ex:
        die('批次文件不是合法 JSON：' + str(ex))
    if input_repairs:
        print('输入预处理：' + '；'.join(input_repairs) + '（仅修正输入文本，不回写原文件）')
    bid = batch.get('batchId') if isinstance(batch, dict) else None
    applied = {r.get('batchId') for r in read_revisions() if r.get('batchId')}
    if isinstance(bid, str) and bid in applied:
        die(f'批次 {bid} 已应用过（幂等保护：禁止重复提交，如需修订请使用新的 batchId）', 2)
    errs = validate_batch(batch, db)
    if errs:
        print(f'批次校验未通过（{len(errs)} 项错误），研究库未做任何修改：')
        for e in errs[:40]:
            print('  -', e)
        if len(errs) > 40:
            print(f'  - …其余 {len(errs) - 40} 项')
        try:
            rp = write_repair_prompt(batch, errs, inp)
            rp_show = rp.relative_to(ROOT) if rp.is_relative_to(ROOT) else rp
            print(f'修复提示词已生成：{rp_show}（把该文件发回模型即可按错误逐项修正后重新提交）')
        except Exception as ex:
            print('生成修复提示词失败：' + str(ex), file=sys.stderr)
        sys.exit(1)

    work = copy.deepcopy(db)
    prev_digest = work['meta'].get('digest')
    changed = apply_batch(work, batch)
    if not changed:
        print('批次校验通过，但所有内容与现有档案一致，未产生变更（不递增版本、不写变更记录）。')
        return
    report = run_maintenance(work, source='update', batch_id=bid)
    if report['errors']:
        rfile = write_maintenance_report(report, prefix='rejected', batch_id=bid)
        print(f"合并后维护发现 {len(report['errors'])} 项错误，已回滚本次更新（未写入数据库）：")
        for e in report['errors'][:30]:
            print('  -', e.get('code'), e.get('id') or '', e.get('msg'))
        print('拒绝报告：归档/项目研究库/' + rfile)
        sys.exit(1)

    new_ver = int(db['meta'].get('dbVersion') or 1) + 1
    ts = now_iso()
    work['meta']['dbVersion'] = new_ver
    work['meta']['updatedAt'] = ts
    work['meta']['lastBatchId'] = bid
    report['dbVersion'] = new_ver
    rfile = write_maintenance_report(report, prefix=f'maintenance-v{new_ver}', batch_id=bid)
    report['reportFile'] = rfile
    finalize_meta(work, report, rfile)
    work['meta']['digest'] = db_digest(work)
    work['meta']['ui'] = {'file': '管理平台/public/research-projects-data.js',
                          'syncedDbVersion': new_ver, 'syncedDigest': work['meta']['digest'], 'syncedAt': ts}
    rev = {
        'ts': ts, 'type': 'update', 'dbVersion': new_ver, 'batchId': bid,
        'actor': batch.get('actor') or 'llm', 'model': batch.get('model'), 'note': batch.get('note'),
        'digestBefore': prev_digest, 'digest': work['meta']['digest'],
        'targets': changed,
        'maintenance': {'errors': 0, 'warnings': len(report['warnings']), 'fixed': report['fixedCount'],
                        'report': rfile},
    }
    if input_repairs:
        rev['inputRepairs'] = input_repairs
    if args.dry_run:
        ds = work['meta']['depthStats']
        print(f"[dry-run] 批次 {bid} 校验通过：将更新 {len(changed)} 条档案 → v{new_ver}；"
              f"维护 warnings={len(report['warnings'])} fixed={report['fixedCount']}；平均深度 {ds['avgScore']}；未写入任何文件。")
        for t in changed[:10]:
            print('  -', t['id'], '：' + '、'.join(t['changedPaths']))
        return
    baks = backup_files(f'v{new_ver - 1}-pre-update')
    write_db(work)
    materialize_ui(work)
    ok, issues = check_ui_sync(work)
    if not ok:
        die('界面数据同步校验失败：' + '；'.join(issues))
    append_revision(rev)
    append_changelog('update', rev, work)
    leftovers = {}
    for t in changed:
        leftovers[t['id']] = work['showcase'].get(t['id']) or work['repos'].get(t['id'])
    ds = work['meta']['depthStats']
    print(f"更新完成：v{new_ver} · 批次 {bid} · 更新 {len(changed)} 条档案")
    for t in changed:
        rec = leftovers.get(t['id']) or {}
        d = rec.get('depth') or {}
        print(f"  - {t['id']}（{t['name']}）：{'、'.join(t['changedPaths'])} → L{d.get('level')} {d.get('label')} {d.get('score')}")
    print(f"维护整理：errors=0 · warnings={len(report['warnings'])} · 自动修复 {report['fixedCount']} 项（派生深度更新 {report['derivedUpdated']} 条）")
    if report['warnings']:
        for w in report['warnings'][:8]:
            print('  ! ', w.get('code'), w.get('id') or '', w.get('msg'))
    print(f"库规模：仓库 {work['meta']['counts']['repos']} · 方案 {work['meta']['counts']['showcase']} · 关系 {work['meta']['counts']['relations']} · 平均深度 {ds['avgScore']}")
    print(f"界面同步：v{new_ver} digest={work['meta']['digest'][:16]}… → {str(UI_FILE.relative_to(ROOT))}（已校验一致）")
    print('变更记录：归档/项目研究库/revisions.jsonl · 归档/项目研究库/changelog.md · 备份 ' + ' '.join(baks[:2]))


def cmd_maintain(args):
    db = load_db()
    work = copy.deepcopy(db)
    before = canonical({'repos': work.get('repos'), 'showcase': work.get('showcase')})
    report = run_maintenance(work, source='maintain')
    if report['errors']:
        write_maintenance_report(report, prefix='maintain-error')
        print(f"维护发现 {len(report['errors'])} 项错误（未自动修复，请人工处理）：")
        for e in report['errors'][:30]:
            print('  -', e.get('code'), e.get('id') or '', e.get('msg'))
        sys.exit(1)
    after = canonical({'repos': work.get('repos'), 'showcase': work.get('showcase')})
    content_changed = before != after
    if args.dry_run:
        print(f"[dry-run] 维护完成：warnings={len(report['warnings'])} · 自动修复 {report['fixedCount']} 项 · 内容是否变化={content_changed}")
        for f in report['fixed'][:20]:
            print('  - fix', f.get('id'), f.get('msg'))
        return
    rfile = write_maintenance_report(report, prefix='maintain')
    report['reportFile'] = rfile
    new_ver = int(db['meta'].get('dbVersion') or 1)
    rev = None
    if content_changed:
        new_ver += 1
        ts = now_iso()
        work['meta']['dbVersion'] = new_ver
        work['meta']['updatedAt'] = ts
        work['meta']['lastBatchId'] = 'maintain-' + stamp()
        report['dbVersion'] = new_ver
        rfile = write_maintenance_report(report, prefix=f'maintain-v{new_ver}')
        report['reportFile'] = rfile
        finalize_meta(work, report, rfile)
        apply_ui_meta(work)
        backup_files(f'v{new_ver - 1}-pre-maintain')
        write_db(work)
        materialize_ui(work)
        ok, issues = check_ui_sync(work)
        if not ok:
            die('界面数据同步校验失败：' + '；'.join(issues))
        rev = {'ts': ts, 'type': 'maintain', 'dbVersion': new_ver, 'batchId': f'maintain-{new_ver}',
               'actor': 'pipeline', 'model': None, 'note': '定期维护整理（自动去重/规范化/关系修复/深度重算）',
               'digest': work['meta']['digest'], 'targets': [],
               'maintenance': {'errors': 0, 'warnings': len(report['warnings']), 'fixed': report['fixedCount'], 'report': rfile}}
        append_revision(rev)
        append_changelog('maintain', rev, work)
    else:
        finalize_meta(work, report, rfile)
        apply_ui_meta(work)
        write_db(work)
        materialize_ui(work)
    print(f"维护完成：warnings={len(report['warnings'])} · 自动修复 {report['fixedCount']} 项 · 深度重算 {report['derivedUpdated']} 条 · "
          f"内容变化={content_changed} · 当前版本 v{new_ver} · 报告 归档/项目研究库/{rfile}")
    if report['warnings']:
        for w in report['warnings'][:10]:
            print('  ! ', w.get('code'), w.get('id') or '', w.get('msg'))


def cmd_verify(args):
    db = load_db()
    problems = []
    work = copy.deepcopy(db)
    before = canonical({'repos': db.get('repos'), 'showcase': db.get('showcase')})
    report = run_maintenance(work, source='verify')
    after = canonical({'repos': work.get('repos'), 'showcase': work.get('showcase')})
    for e in report['errors']:
        problems.append('维护错误：' + (e.get('code') or '') + ' ' + (e.get('id') or '') + ' ' + (e.get('msg') or ''))
    if before != after or report['fixedCount'] > 0:
        problems.append(f"数据库存在待修复项（{report['fixedCount']} 项），请运行 maintain")
    if db['meta'].get('digest') != db_digest(db):
        problems.append('meta.digest 与当前内容不一致（可能被手工改动，请运行 maintain 或 update）')
    ok, ui_issues = check_ui_sync(db)
    if not ok:
        problems.extend('UI 同步：' + x for x in ui_issues)
    if args.strict and report['warnings']:
        problems.append(f"严格模式：存在 {len(report['warnings'])} 条非阻断警告，请先处理或去掉 --strict")
    if report['warnings']:
        print(f"提示：{len(report['warnings'])} 条非阻断警告")
        for w in report['warnings'][:6]:
            print('  ! ', w.get('code'), w.get('id') or '', w.get('msg'))
    if problems:
        print(f"校验未通过（{len(problems)} 项）：")
        for p in problems[:30]:
            print('  -', p)
        sys.exit(1)
    print(f"校验通过：v{db['meta'].get('dbVersion')} · repos={len(db.get('repos') or {})} · showcase={len(db.get('showcase') or {})} · "
          f"digest={str(db['meta'].get('digest'))[:16]}… · 界面数据与数据库一致")


def cmd_sync_ui(args):
    db = load_db()
    materialize_ui(db)
    ok, issues = check_ui_sync(db)
    if not ok:
        die('界面数据同步校验失败：' + '；'.join(issues))
    print(f"界面数据已重新生成并校验：v{db['meta'].get('dbVersion')} → {str(UI_FILE.relative_to(ROOT))}")


def cmd_status(args):
    db = load_db()
    meta = db.get('meta') or {}
    ds = meta.get('depthStats') or depth_stats(db)
    lt = read_json(MAINT_DIR / 'latest.json') if (MAINT_DIR / 'latest.json').exists() else {}
    ok, ui_issues = check_ui_sync(db)
    recs = list((db.get('repos') or {}).values()) + list((db.get('showcase') or {}).values())
    gaps = {}
    for r in recs:
        for g in (r.get('depth') or {}).get('gaps') or []:
            gaps[g] = gaps.get(g, 0) + 1
    out = {
        'dbVersion': meta.get('dbVersion'), 'schemaVersion': meta.get('schemaVersion'),
        'updatedAt': meta.get('updatedAt'), 'digest': meta.get('digest'),
        'counts': meta.get('counts'), 'depthStats': ds,
        'lastMaintenance': meta.get('lastMaintenance'),
        'latestReport': {'at': lt.get('at'), 'status': lt.get('status'),
                         'errors': len(lt.get('errors') or []), 'warnings': len(lt.get('warnings') or []),
                         'fixedCount': lt.get('fixedCount')},
        'uiSynced': ok, 'uiIssues': ui_issues,
        'quality': meta.get('quality'),
        'rag': _rag_status(),
        'revisions': len(read_revisions()),
        'gapCounts': dict(sorted(gaps.items(), key=lambda kv: -kv[1])),
    }
    if args.json:
        print(json.dumps(out, ensure_ascii=False, indent=2))
        return
    print(f"项目研究库 · schema v{out['schemaVersion']} · db v{out['dbVersion']} · 更新于 {out['updatedAt']}")
    print(f"规模：仓库 {out['counts']['repos']} · 方案 {out['counts']['showcase']} · 关系 {out['counts']['relations']} · 主题域 {out['counts']['domains']}")
    lv = ds.get('levels') or {}
    print(f"深度：平均 {ds.get('avgScore')} · L1 基础 {lv.get('1')} / L2 结构化 {lv.get('2')} / L3 深入 {lv.get('3')} / L4 专家 {lv.get('4')}")
    bk = ds.get('byKind') or {}
    for k, lab in (('showcase', '方案'), ('repo', '仓库')):
        if k in bk:
            print(f"  - {lab}：{bk[k]['count']} 条 · 平均 {bk[k]['avgScore']} · 等级 {bk[k]['levels']}")
    print(f"界面同步：{'已同步' if ok else '未同步（' + '；'.join(ui_issues) + '）'} · digest {str(out['digest'])[:16]}…")
    print(f"变更记录：{out['revisions']} 条 · 最近维护：{out['latestReport'].get('at')}（{out['latestReport'].get('status')}，"
          f"errors={out['latestReport'].get('errors')} warnings={out['latestReport'].get('warnings')} fixed={out['latestReport'].get('fixedCount')}）"
          f" · 摘要近似重复 {(out.get('quality') or {}).get('nearDuplicatePairs', 0)} 组")
    top_gaps = list(out['gapCounts'].items())[:8]
    if top_gaps:
        print('主要深度缺口：' + '、'.join(f'{k}×{v}' for k, v in top_gaps))
    ev = (out.get('quality') or {}).get('evidence') or {}
    if ev:
        print(f"证据链：{ev.get('total')} 条 · 含摘录 {ev.get('withQuote')}（{ev.get('quoteCoveragePct')}%）· "
              f"URL {ev.get('urlCount')} · 归档引用 {ev.get('archiveRefCount')} · "
              f"无摘录档案 {ev.get('recordsWithoutQuote')} · 共享引文组 {ev.get('sharedQuoteGroups')}")
    rg = out.get('rag') or {}
    if rg.get('indexed'):
        print(f"RAG 索引：{rg.get('chunks')} 片段 · {rg.get('counts')} · 构建于 {rg.get('builtAt')}（next --rag 可附带原文片段）")
    else:
        print('RAG 索引：未构建（python 归档/research_db.py rag build）')


def related_candidates(rec, all_recs, limit=5):
    """基于标签 Jaccard 相似度（+同族加成）为深化提示词提供可选关系目标；只做建议，不自动写入。"""
    base = {str(t).strip().casefold() for t in (rec.get('tags') or []) if str(t).strip()}
    if not base:
        return []
    rid = rec.get('id')
    linked = {str(r.get('target')) for r in (rec.get('relations') or []) if isinstance(r, dict)}
    scored = []
    for oid, o in all_recs.items():
        if oid == rid or oid in linked or not isinstance(o, dict):
            continue
        ot = {str(t).strip().casefold() for t in (o.get('tags') or []) if str(t).strip()}
        inter = len(base & ot)
        if not inter:
            continue
        score = inter / len(base | ot)
        if rec.get('kind') == 'showcase' and o.get('kind') == 'showcase' and rec.get('domain') and rec.get('domain') == o.get('domain'):
            score += 0.25
        elif rec.get('kind') == 'repo' and o.get('kind') == 'repo':
            d1 = (rec.get('repoMeta') or {}).get('dir')
            d2 = (o.get('repoMeta') or {}).get('dir')
            if d1 and d1 == d2:
                score += 0.2
        scored.append((round(score, 3), inter, oid, o.get('name') or ''))
    scored.sort(key=lambda x: (-x[0], -x[1], x[2]))
    return [{'id': oid, 'name': nm, 'score': sc, 'sharedTags': inter} for sc, inter, oid, nm in scored[:limit]]


def _import_rag():
    try:
        import research_rag
    except ImportError:
        if str(HERE) not in sys.path:
            sys.path.insert(0, str(HERE))
        import research_rag
    return research_rag


def load_rag_index(auto_build=True, quiet=False):
    """加载本地 RAG 索引（缺失时按需自动构建一份）；返回 (RagIndex, research_rag 模块)。
    quiet=True（JSON 输出场景）时自动构建提示写 stderr，避免污染 stdout JSON。"""
    rag = _import_rag()
    if not RAG_INDEX_FILE.exists():
        if not auto_build:
            die('RAG 索引尚未构建：请先运行 python 归档/research_db.py rag build')
        data = rag.build_index(ROOT, HERE, RAG_INDEX_FILE, README_CORPUS_FILE)
        rel = RAG_INDEX_FILE.relative_to(ROOT) if RAG_INDEX_FILE.is_relative_to(ROOT) else RAG_INDEX_FILE
        print(f"RAG 索引不存在，已自动构建：{len(data['chunks'])} 片段 → {rel}",
              file=sys.stderr if quiet else sys.stdout)
    return rag.RagIndex(RAG_INDEX_FILE), rag


def _rag_status():
    if not RAG_INDEX_FILE.exists():
        return {'indexed': False}
    try:
        d = read_json(RAG_INDEX_FILE)
        return {'indexed': True, 'builtAt': d.get('builtAt'), 'chunks': len(d.get('chunks') or []),
                'counts': d.get('counts') or {}}
    except Exception as ex:
        return {'indexed': False, 'error': str(ex)}


def cmd_rag(args):
    rag = _import_rag()

    def show(path):
        return path.relative_to(ROOT) if path.is_relative_to(ROOT) else path

    if args.rag_cmd == 'build':
        if RAG_INDEX_FILE.exists() and not args.force:
            d = read_json(RAG_INDEX_FILE)
            print(f"RAG 索引已存在：{len(d.get('chunks') or [])} 片段 · 构建于 {d.get('builtAt')} → {show(RAG_INDEX_FILE)}（重建请加 --force）")
            return
        data = rag.build_index(ROOT, HERE, RAG_INDEX_FILE, README_CORPUS_FILE)
        print(f"RAG 索引构建完成：{len(data['chunks'])} 片段 · {data['counts']} → {show(RAG_INDEX_FILE)}")
        print(f"语料：Markdown {data['corpus']['markdownFiles']} 份 · 研究包 {data['corpus']['specFiles']} 份 · "
              f"README 按需检索（{data['corpus']['readmeFile'] or '不可用'}，不写入索引）")
        return
    if args.rag_cmd == 'status':
        st = _rag_status()
        if not st.get('indexed'):
            print('RAG 索引未构建（运行 python 归档/research_db.py rag build）' + (('：' + st.get('error')) if st.get('error') else ''))
            return
        print(f"RAG 索引：{show(RAG_INDEX_FILE)} · {st['chunks']} 片段 · {st['counts']} · 构建于 {st['builtAt']}")
        print('检索模式：离线词法 BM25（CJK 二元组 + ASCII 词项），无第三方依赖、无外网请求')
        return
    if args.rag_cmd == 'search':
        if not args.query and not args.target:
            die('rag search 需要 --query 或 --target')
        idx, rag = load_rag_index(quiet=bool(args.json))
        target = None
        if args.target:
            db = load_db()
            target = db.get('showcase', {}).get(args.target) or db.get('repos', {}).get(args.target)
            if not target:
                die('找不到档案：' + args.target)
            readmes = rag.load_readmes(README_CORPUS_FILE) if target.get('kind') == 'repo' else {}
            q = args.query or rag.query_for_record(target)
            hits = rag.retrieve_for_record(target, idx, readmes, top=args.top)
            if args.query and args.query != q:
                # 指定了自定义查询词时，按该查询词合并检索（全局 + 该仓库 README）
                hits = idx.search(args.query, top=args.top)
                if target.get('kind') == 'repo':
                    rc = rag.readme_chunks_for(target, readmes)
                    hits += rag.rank_chunks(rc, args.query, top=2)
                    hits.sort(key=lambda x: -float(x.get('score') or 0))
                ded, seen = [], set()
                for h in hits:
                    k = (h.get('source'), h.get('anchor'), (h.get('text') or '')[:80])
                    if k not in seen:
                        seen.add(k)
                        ded.append(h)
                hits = ded[:max(1, args.top)]
        else:
            q = args.query
            hits = idx.search(q, top=max(1, args.top))
        if args.json:
            print(json.dumps({'query': q, 'target': args.target or None, 'hits': hits}, ensure_ascii=False, indent=2))
        else:
            print(f"RAG 检索「{q[:80]}」· {len(hits)} 条片段" + (f"（目标 {args.target}）" if args.target else ''))
            for i, h in enumerate(hits, 1):
                print(f"{i}. [{h['kind']} · {h['score']}] {rag.display_source(h)}")
                txt = re.sub(r'\s+', ' ', h['text']).strip()
                print('   ' + txt[:220] + ('…' if len(txt) > 220 else ''))
        return


def cmd_next(args):
    db = load_db()
    all_recs = {}
    for coll in (db.get('showcase') or {}, db.get('repos') or {}):
        all_recs.update(coll)
    wanted = set(args.target or [])
    found = set()
    recs = []
    for kind, coll in (('showcase', db.get('showcase') or {}), ('repo', db.get('repos') or {})):
        if args.kind != 'all' and args.kind != kind:
            continue
        for rid, rec in coll.items():
            if wanted and rid not in wanted:
                continue
            found.add(rid)
            if args.domain and args.domain.upper() not in {str(rec.get('domain') or '').upper(), str((rec.get('repoMeta') or {}).get('dir') or '').upper()}:
                continue
            d = rec.get('depth') or score_depth(rec)
            if args.max_level and d.get('level', 1) > args.max_level:
                continue
            recs.append((rec, d))
    if wanted - found:
        die('找不到目标档案：' + ', '.join(sorted(wanted - found)))
    focus = str(getattr(args, 'focus', '') or '').strip()
    if focus and focus not in ANALYSIS_ALLOWED and focus != 'relations':
        die('--focus 只支持 analysis 字段之一或 relations：' + ' / '.join(sorted(ANALYSIS_ALLOWED) + ['relations']))
    if focus and not wanted:
        recs = [(rec, d) for rec, d in recs if focus in (d.get('gaps') or [])]
    # 低分优先、缺口多优先；同分时方案优先（展示面收益更高）
    recs.sort(key=lambda x: (x[1].get('score', 0), -len(x[1].get('gaps') or []), 0 if x[0].get('kind') == 'showcase' else 1, x[0].get('id')))
    picked = recs[:max(1, args.limit)]
    rag_mod = rag_idx = readmes = None
    if getattr(args, 'rag', False):
        rag_idx, rag_mod = load_rag_index(quiet=bool(args.json))
        readmes = rag_mod.load_readmes(README_CORPUS_FILE)
    targets = []
    for rec, d in picked:
        t = {
            'id': rec['id'], 'kind': rec.get('kind'), 'name': rec.get('name'),
            'domain': rec.get('domain') or (rec.get('repoMeta') or {}).get('dir'),
            'summary': rec.get('summary'), 'depth': d,
            'existing': {'tags': rec.get('tags') or [],
                         'analysisKeys': sorted((rec.get('analysis') or {}).keys()),
                         'evidenceCount': len(rec.get('evidence') or []),
                         'relations': [f"{r.get('type')}→{r.get('target')}" for r in (rec.get('relations') or [])][:8]},
            'relatedCandidates': related_candidates(rec, all_recs),
        }
        if rag_idx is not None:
            t['ragSnippets'] = rag_mod.retrieve_for_record(
                rec, rag_idx, readmes, top=max(1, args.rag_top),
                query=(getattr(args, 'rag_query', '') or None),
                entity_filter=bool(getattr(args, 'rag_entity', False)))
        targets.append(t)
    out = {'total': len(recs), 'picked': len(targets), 'targets': targets}
    if args.json:
        text = json.dumps(out, ensure_ascii=False, indent=2)
        print(text)
    else:
        print(f"候选 {len(recs)} 条 · 本次推荐 {len(targets)} 条（按深度分升序 / 缺口优先）：")
        for t in targets:
            print(f"  - {t['id']}（{t['name']}）L{t['depth']['level']} {t['depth']['label']} {t['depth']['score']} 缺口：{'、'.join(t['depth']['gaps'][:8])}")
            print(f"    摘要：{str(t['summary'])[:90]}")
    if args.out_prompt:
        outp = Path(args.out_prompt)
        if not outp.is_absolute():
            outp = ROOT / outp
        if args.kind == 'all' and args.limit > 10:
            pass
        lines = [
            '# 项目研究库深化更新任务（LLM 提示词）',
            '',
            '你是「AI 开源项目汇总 · 项目研究库」的深化分析员。请严格按以下契约输出**一个 JSON 对象**（不要 Markdown 代码围栏、不要解释文字），直接可保存为批次文件。',
            '',
            '## 硬性规则',
            f'1. `schemaVersion` 必须为 `{SCHEMA_VERSION}`；`batchId` 唯一（建议 `deepen-{datetime.now().strftime("%Y%m%d")}-01`）；`actor`: "llm"；`model`: 你的模型标识；可带 `note`。',
            '2. 只能更新 `targets` 中列出的既有档案 ID；`updates[].fields` 只允许 `summary`、`tags`、`analysis`、`evidence`、`relations` 五个键。',
            '3. `analysis` 只允许：字符串字段 `positioning / problem / mechanism / tradeoffs / benchmarks / adoption / outlook`（8~1500 字），数组字段 `capabilities / scenarios / constraints`（每项 4~240 字，1~10 项）。',
            '4. `evidence` 每项 `{type, source, quote?, note?}`，`type` ∈ readme/file/registry/api/doc/paper/benchmark/dataset/repo/other；`source` 为 URL 或稳定引用；`quote` 必须是可核对的原文摘录或明确口径，不得编造。',
            '5. `relations` 每项 `{type, target, note?}`；`type` ∈ ' + '/'.join(REL_TYPES) + '；`target` 必须为已存在档案 ID（严格使用库内 ID 形式，如 `repo:owner/name` 全小写，不可照抄仓库原始大小写；优先使用下方给出的关联候选或库内明确出现的 ID，不确定则留空不写该字段）。',
            '6. 禁止占位文本（TODO/TBD/待补充/占位等）；标量字段覆盖仅影响你提交的字段，数组字段为追加去重，不会清空历史。',
            '7. 每个目标优先补齐其 `缺口(gaps)` 字段；若没有可靠依据，宁可保留缺口也不要编造。写清约束/风险与适用边界，中文为主。若 `gaps` 含 `relations`，请结合关联候选补充 2–3 条有依据关系（`target` 必须为已有档案 ID）。',
            '8. 完成后由维护流程自动校验、去重、检查一致性、重算深度分、写变更记录并同步应用界面。',
        ]
        if rag_idx is not None:
            lines.append('9. 每个目标附带的「RAG 检索片段」是本地语料原文（带 `文档#锚点` 来源）：优先据此补齐 `gaps` 并写 `evidence`；`evidence.quote` 必须逐字摘自片段（≤800 字），`source` 填片段标注的来源锚点；片段中没有依据的字段、数字与比较结论不得编造。')
        if focus == 'relations':
            lines.append(
                '10. 【本轮定向：仅补 `relations` 缺口】只输出 `relations`（每项 `{type, target, note?}`；可附支持性 `evidence`），'
                '不要改写 summary / tags / analysis 字段。目标当前关系数不足，请基于下方 RAG 片段、现有档案信息与关联候选补充 2–3 条有依据的关系'
                '（总数至少 2 条；若目标已有 1 条，请至少再补 1–2 条；也可使用 `repo`/`showcase` 类型指向相关档案）：'
                '`target` 必须为已存在档案 ID（严格使用库内小写形式，如 `repo:owner/name`；优先使用关联候选或在片段及档案中明确出现的 ID）；'
                '并在 `note` 说明依据（可注明片段锚点或事实）；不得编造不存在的 target 或毫无依据的关系；片段无依据时不要补充。')
        elif focus:
            rule = FOCUS_RULES.get(focus, f'`analysis.{focus}` 必须基于下方 RAG 片段，用片段可核对的事实展开，不得编造；片段无依据时不要写该字段。')
            lines.append(
                f'10. 【本轮定向：仅补 `{focus}` 缺口】只输出 `analysis.{focus}`（及必要的支持性 `evidence`、可选 `relations`），'
                f'不要改写 summary / tags / 其他 analysis 字段。{rule}')
        lines += [
            '',
            '## 本次目标与现状',
            '',
        ]
        for t in targets:
            lines += [
                f"### {t['id']} · {t['name']}（{t['kind']} · 域/方向 {t['domain']} · 当前 L{t['depth']['level']} {t['depth']['label']} {t['depth']['score']}）",
                f"- 当前摘要：{t['summary']}",
                f"- 深度缺口：{', '.join(t['depth']['gaps']) or '无'}",
                f"- 已有分析字段：{', '.join(t['existing']['analysisKeys']) or '无'}",
                f"- 已有标签：{', '.join(t['existing']['tags']) or '无'}；证据 {t['existing']['evidenceCount']} 条；关系：{', '.join(t['existing']['relations']) or '无'}",
                "- 关联候选（可选 relations.target，按共享标签相似度排序）：" +
                ('；'.join(f"{c['id']}（{c['name']}，共享标签 {c['sharedTags']}）" for c in t['relatedCandidates']) or '无'),
            ]
            if t.get('ragSnippets'):
                lines.append('- RAG 检索片段（原文，引用位置 + 摘录；evidence.quote 必须逐字摘自此处）：')
                for sn in t['ragSnippets']:
                    txt = re.sub(r'\s+', ' ', str(sn.get('text') or '')).strip()
                    lines.append(f"  · [{rag_mod.display_source(sn)}] {txt[:420]}{'…' if len(txt) > 420 else ''}")
            lines.append('')
        lines += [
            '## 输出 JSON 结构（示例，仅示意）',
            '```',
            json.dumps({
                'schemaVersion': SCHEMA_VERSION,
                'batchId': f'deepen-{datetime.now().strftime("%Y%m%d")}-01',
                'actor': 'llm', 'model': 'your-model-id', 'note': '本轮深化目标：补齐缺口字段',
                'updates': [
                    {'target': targets[0]['id'] if targets else 'showcase:a-mla',
                     'fields': {
                         'summary': '……（10~600 字，覆盖当前 summary）',
                         'tags': ['标签1', '标签2'],
                         'analysis': {'problem': '……', 'mechanism': '……', 'benchmarks': '……', 'outlook': '……',
                                      'capabilities': ['……'], 'scenarios': ['……'], 'constraints': ['……']},
                         'evidence': [{'type': 'doc', 'source': '归档/研究成果总集成_2026-12-14.md#…', 'quote': '原文摘录……', 'note': '依据'}],
                         'relations': [{'type': 'related', 'target': 'repo:…', 'note': '关联说明'}],
                     }},
                ],
            }, ensure_ascii=False, indent=2),
            '```',
            '',
            '## 应用方式',
            '保存为 `归档/项目研究库/inbox/batch_<日期>_<序号>.json` 后运行：',
            '`python 归档/research_db.py update --input 归档/项目研究库/inbox/batch_<日期>_<序号>.json`',
            '（可先加 `--dry-run` 预演；校验/维护/同步/变更记录全部由该命令自动完成。）',
            '',
        ]
        outp.parent.mkdir(parents=True, exist_ok=True)
        atomic_write(outp, '\n'.join(lines))
        print(f'提示词已写入：{outp.relative_to(ROOT) if outp.is_relative_to(ROOT) else outp}')
    if args.out_batch:
        outp = Path(args.out_batch)
        if not outp.is_absolute():
            outp = ROOT / outp
        tpl = {'schemaVersion': SCHEMA_VERSION, 'batchId': f'deepen-{datetime.now().strftime("%Y%m%d")}-01',
               'actor': 'llm', 'model': 'your-model-id', 'note': '请填写更新说明',
               'updates': [{'target': t['id'], 'fields': {}} for t in targets]}
        atomic_write(outp, json.dumps(tpl, ensure_ascii=False, indent=2))
        print(f'批次模板已写入：{outp.relative_to(ROOT) if outp.is_relative_to(ROOT) else outp}')


def cmd_rollback(args):
    src = Path(args.backup)
    if not src.is_absolute():
        cand = BACKUP_DIR / src if (BACKUP_DIR / src).exists() else ROOT / src
        src = cand
    if not src.exists():
        cand = BACKUP_DIR / (args.backup + '-db.json')
        if cand.exists():
            src = cand
    if not src.exists():
        die('找不到备份文件：' + args.backup)
    try:
        old = read_json(src)
    except Exception as ex:
        die('备份文件不是合法 JSON：' + str(ex))
    if not isinstance(old, dict) or 'repos' not in old or 'showcase' not in old:
        die('备份文件缺少 repos / showcase，不是研究库备份')
    db = load_db()
    baks = backup_files('pre-rollback')
    new_ver = int(db['meta'].get('dbVersion') or 1) + 1
    ts = now_iso()
    newdb = copy.deepcopy(db)
    newdb['repos'] = old['repos']
    newdb['showcase'] = old['showcase']
    newdb['meta']['dbVersion'] = new_ver
    newdb['meta']['updatedAt'] = ts
    newdb['meta']['lastBatchId'] = f'rollback-to-v{old.get("meta", {}).get("dbVersion")}'
    report = run_maintenance(newdb, source='rollback')
    if report['errors']:
        die('回滚后的库未通过维护校验：' + '；'.join(e['msg'] for e in report['errors'][:3]))
    rfile = write_maintenance_report(report, prefix=f'rollback-v{new_ver}')
    finalize_meta(newdb, report, rfile)
    apply_ui_meta(newdb)
    write_db(newdb)
    materialize_ui(newdb)
    ok, issues = check_ui_sync(newdb)
    if not ok:
        die('回滚后界面同步失败：' + '；'.join(issues))
    rev = {'ts': ts, 'type': 'rollback', 'dbVersion': new_ver, 'batchId': f'rollback-v{new_ver}',
           'actor': 'human', 'model': None, 'note': f'从备份 {src.name} 回滚（内容版本 v{old.get("meta", {}).get("dbVersion")}）',
           'digest': newdb['meta']['digest'], 'targets': [],
           'maintenance': {'errors': 0, 'warnings': len(report['warnings']), 'fixed': report['fixedCount'], 'report': rfile}}
    append_revision(rev)
    append_changelog('rollback', rev, newdb)
    print(f"已回滚至备份内容并生成新版本 v{new_ver}；回滚前状态备份：{' '.join(baks[:2])}；界面已同步校验。")
    print(f"（使用备份：{src}）")


def build_parser():
    p = argparse.ArgumentParser(description='项目研究库：可重复的研究更新 / 维护 / 界面同步机制')
    sub = p.add_subparsers(dest='cmd', required=True)

    pi = sub.add_parser('init', help='从既有权威数据源构建研究库（默认拒绝覆盖已有库）')
    pi.add_argument('--force', action='store_true', help='重建（会先备份旧库与界面文件）')
    pi.set_defaults(func=cmd_init)

    pu = sub.add_parser('update', help='严格校验并应用 LLM 批次，随后自动维护、留痕并同步界面')
    pu.add_argument('--input', required=True, help='批次 JSON 文件路径')
    pu.add_argument('--dry-run', action='store_true', help='只校验/预演，不写入')
    pu.set_defaults(func=cmd_update)

    pm = sub.add_parser('maintain', help='单独执行维护整理（一致性/去重/异常/关联/深度重算）')
    pm.add_argument('--dry-run', action='store_true')
    pm.set_defaults(func=cmd_maintain)

    pv = sub.add_parser('verify', help='只读校验：库完整性 + 维护项 + 界面数据与库一致')
    pv.add_argument('--strict', action='store_true', help='严格模式：非阻断警告也视为失败（发布/CI 门禁用）')
    pv.set_defaults(func=cmd_verify)

    ps = sub.add_parser('sync-ui', help='由研究库重新生成界面数据并校验')
    ps.set_defaults(func=cmd_sync_ui)

    pst = sub.add_parser('status', help='查看研究库版本、深度统计、维护与同步状态')
    pst.add_argument('--json', action='store_true')
    pst.set_defaults(func=cmd_status)

    pn = sub.add_parser('next', help='按深度分与缺口挑选下一批深化目标（可生成 LLM 提示词/模板）')
    pn.add_argument('--kind', default='all', choices=['all', 'showcase', 'repo'])
    pn.add_argument('--domain', default='', help='限定主题域/能力方向字母，如 A')
    pn.add_argument('--max-level', type=int, default=0, help='只取深度等级 ≤ N 的档案')
    pn.add_argument('--limit', type=int, default=5)
    pn.add_argument('--json', action='store_true')
    pn.add_argument('--out-prompt', default='', help='把完整 LLM 提示词写入该文件')
    pn.add_argument('--out-batch', default='', help='把批次骨架模板写入该文件')
    pn.add_argument('--target', action='append', default=[], help='显式指定目标档案 id（可重复多次，配合 --limit 使用）')
    pn.add_argument('--rag', action='store_true', help='为每个目标附带本地 RAG 检索片段（归档文档/研究包/项目详述/目标 README）')
    pn.add_argument('--rag-top', type=int, default=4, help='每个目标附带 RAG 片段数（默认 4）')
    pn.add_argument('--rag-query', default='', help='配合 --rag 显式覆盖检索词（如名称含特殊符号/术语别名时）')
    pn.add_argument('--rag-entity', action='store_true', help='配合 --rag 先按目标名称/仓库词项过滤片段再排序（定向检索防跑偏）')
    pn.add_argument('--focus', default='', help='本轮定向只补某个缺口字段（analysis 字段如 benchmarks/outlook/adoption/scenarios/tradeoffs，或 relations），追加字段专属约束与输出要求')
    pn.set_defaults(func=cmd_next)

    pr = sub.add_parser('rag', help='本地 RAG 检索（语料索引/查询）：为深化提示词与档案补证提供可追溯原文片段')
    rsub = pr.add_subparsers(dest='rag_cmd', required=True)
    rb = rsub.add_parser('build', help='构建 rag_index.json（Markdown + 研究包 + 项目详述；README 按需检索）')
    rb.add_argument('--force', action='store_true')
    rb.set_defaults(func=cmd_rag)
    rs = rsub.add_parser('search', help='检索语料片段（--query 或 --target <档案id>）')
    rs.add_argument('--query', default='')
    rs.add_argument('--target', default='')
    rs.add_argument('--top', type=int, default=5)
    rs.add_argument('--json', action='store_true')
    rs.set_defaults(func=cmd_rag)
    rst = rsub.add_parser('status', help='查看 RAG 索引状态')
    rst.set_defaults(func=cmd_rag)

    pr = sub.add_parser('rollback', help='从 backups/ 中的快照回滚（生成新版本并同步界面）')
    pr.add_argument('--backup', required=True, help='备份文件名（backups/ 内）或路径')
    pr.set_defaults(func=cmd_rollback)
    return p


def main():
    if not (ROOT / '归档').exists():
        die('请在项目工作区中运行本脚本')
    args = build_parser().parse_args()
    args.func(args)


if __name__ == '__main__':
    main()
