# -*- coding: utf-8 -*-
"""项目研究库 · 本地 RAG 检索（零依赖，标准库 BM25）

设计取舍（低维护成本、依赖可控）：
- 不引入向量库 / 嵌入模型 / 外网服务：语料已在本机 Markdown 与结构化归档里，
  纯词法 BM25（CJK 二元组 + ASCII 词项）对「专名 + 中文术语」检索足够可靠、完全离线、可复现。
- 全局索引只收录轻量文本语料（归档研究 Markdown / 能力方向 / 研究包 specs / 项目详述），
  生成 `rag_index.json`（约 1~2MB）；README 语料（~26MB JSON）不预先切块入库，
  仅在检索某个仓库目标时按需切块打分，避免索引膨胀与构建耗时。
- 检索结果始终带 `source`（归档路径#锚点）与原文片段；深化提示词要求
  evidence.quote 逐字取自片段，便于核对，降低模型编造风险。
"""
import json
import math
import os
import re
from collections import Counter
from datetime import datetime, timezone
from pathlib import Path

RAG_SCHEMA_VERSION = 1
CJK_RE = re.compile(r'[\u4e00-\u9fff]+')
WORD_RE = re.compile(r'[a-z0-9][a-z0-9_.+-]*')
HEADING_RE = re.compile(r'^(#{1,6})\s+(.+?)\s*$')
MAX_CHUNK_CHARS = 900
MIN_CHUNK_CHARS = 24
K1, B = 1.5, 0.75


def now_iso():
    return datetime.now(timezone.utc).isoformat(timespec='seconds').replace('+00:00', 'Z')


def _atomic_write(path, text):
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


def tokenize(text):
    """CJK 连续串 → 二元组（单字保留），ASCII 词项（含 . + - _）小写且长度 ≥2 或纯数字。"""
    t = str(text or '').lower().replace('τ', 'tau')
    toks = []
    for w in WORD_RE.findall(t):
        if len(w) >= 2 or w.isdigit():
            toks.append(w)
    for seg in CJK_RE.findall(t):
        if len(seg) == 1:
            toks.append(seg)
        else:
            for i in range(len(seg) - 1):
                toks.append(seg[i:i + 2])
    return toks


def split_markdown(text, max_chars=MAX_CHUNK_CHARS):
    """按 Markdown 标题分节；过长节按段落聚合成 ≤max_chars 的块。返回 [{anchor, text}]。"""
    text = str(text or '').replace('\r\n', '\n').replace('\r', '\n')
    lines = text.split('\n')
    sections = []
    head = ''
    buf = []

    def flush_sec():
        body = '\n'.join(buf).strip()
        if body:
            sections.append((head, body))

    for line in lines:
        m = HEADING_RE.match(line)
        if m:
            flush_sec()
            head = re.sub(r'\s+', ' ', m.group(2)).strip()[:48]
            buf = []
        else:
            buf.append(line)
    flush_sec()

    chunks = []
    for head, body in sections:
        anchor = head or '正文'
        if len(body) <= max_chars:
            if len(body) >= MIN_CHUNK_CHARS or head:
                chunks.append({'anchor': anchor, 'text': body})
            continue
        paras = [p.strip() for p in re.split(r'\n\s*\n', body) if p.strip()]
        cur, cur_len, part = [], 0, 1

        def push():
            nonlocal cur, cur_len, part
            if cur:
                chunks.append({'anchor': f'{anchor} · 段{part}', 'text': '\n\n'.join(cur)})
                part += 1
                cur, cur_len = [], 0

        for para in paras:
            if len(para) > max_chars:
                push()
                for i in range(0, len(para), max_chars):
                    chunks.append({'anchor': f'{anchor} · 段{part}', 'text': para[i:i + max_chars]})
                    part += 1
                continue
            if cur_len + len(para) + 2 > max_chars:
                push()
            cur.append(para)
            cur_len += len(para) + 2
        push()
    return chunks


def _rel(path, root):
    try:
        return Path(path).resolve().relative_to(Path(root).resolve()).as_posix()
    except Exception:
        return str(path).replace('\\', '/')


def build_index(root, archive_dir, index_path, readme_file=None):
    """构建全局 RAG 索引（Markdown + 研究包 specs + 项目详述）；README 走按需检索不写入索引。"""
    root = Path(root)
    archive_dir = Path(archive_dir)
    chunks = []
    md_files = []
    for p in sorted(archive_dir.glob('*.md')):
        if p.name.startswith('_历史'):
            continue
        md_files.append(p)
    for p in sorted(root.glob('能力方向_*.md')):
        md_files.append(p)

    def add_chunk(kind, doc, anchor, text, source=None, **extra):
        text = re.sub(r'[ \t]+', ' ', str(text or '')).strip()
        if len(text) < MIN_CHUNK_CHARS:
            return
        c = {'kind': kind, 'doc': doc, 'anchor': anchor,
             'source': source or f'{doc}#{anchor}', 'text': text[:1400]}
        for k, v in extra.items():
            if v:
                c[k] = v
        chunks.append(c)

    for p in md_files:
        rel = _rel(p, root)
        try:
            txt = p.read_text(encoding='utf-8', errors='ignore')
        except Exception:
            continue
        for ch in split_markdown(txt):
            add_chunk('doc', rel, ch['anchor'], ch['text'])

    spec_dir = archive_dir / '_research11'
    spec_files = sorted(spec_dir.glob('spec_*.json')) if spec_dir.exists() else []
    for p in spec_files:
        rel = _rel(p, root)
        try:
            d = json.loads(p.read_text(encoding='utf-8'))
        except Exception:
            continue
        for e in d.get('entries') or []:
            repo = str(e.get('repo') or '').strip()
            if not repo:
                continue
            parts = [str(e.get('desc') or '').strip()]
            if e.get('evidence'):
                parts.append('原文依据：' + str(e.get('evidence')))
            if e.get('note'):
                parts.append('备注：' + str(e.get('note')))
            add_chunk('spec', rel, repo, '\n'.join(x for x in parts if x),
                      source=f'{rel}#{repo}', repo=repo.lower())

    dump_path = archive_dir / '_projects_dump.json'
    if dump_path.exists():
        rel = _rel(dump_path, root)
        try:
            dump = json.loads(dump_path.read_text(encoding='utf-8'))
        except Exception:
            dump = []
        for p in dump:
            desc = str(p.get('desc') or '').strip()
            pros = str(p.get('pros') or '').strip()
            if not desc and not pros:
                continue
            key = str(p.get('key') or p.get('name') or '').strip()
            if not key:
                continue
            parts = []
            if desc:
                parts.append('详述：' + desc)
            if pros:
                parts.append('要点：' + pros)
            add_chunk('project', rel, key, '\n'.join(parts),
                      source=f'{rel}#{key}', repo=str(p.get('repo') or '').lower())

    readme_rel = _rel(Path(readme_file), root) if readme_file and Path(readme_file).exists() else None
    counts = Counter(c['kind'] for c in chunks)
    data = {
        'schemaVersion': RAG_SCHEMA_VERSION,
        'builtAt': now_iso(),
        'generator': '归档/research_rag.py',
        'corpus': {
            'markdownFiles': len(md_files),
            'specFiles': len(spec_files),
            'readmeFile': readme_rel,
            'readmeMode': 'lazy-per-repo',
        },
        'counts': dict(sorted(counts.items())),
        'chunks': chunks,
    }
    _atomic_write(Path(index_path), json.dumps(data, ensure_ascii=False, separators=(',', ':')))
    return data


def _snippet(c, score):
    return {'kind': c.get('kind'), 'source': c.get('source'), 'doc': c.get('doc'),
            'anchor': c.get('anchor'), 'score': round(float(score), 3),
            'text': str(c.get('text') or '')[:600]}


def rank_chunks(chunks, query, top=4, kinds=None):
    """对任意片段列表做 BM25 排序（README 按需检索复用）。"""
    q_tokens = list(dict.fromkeys(tokenize(query)))
    if not q_tokens or not chunks:
        return []
    picked = [(i, c) for i, c in enumerate(chunks) if not kinds or c.get('kind') in kinds]
    if not picked:
        return []
    toks, df, lengths = {}, Counter(), {}
    for i, c in picked:
        cnt = Counter(tokenize(f"{c.get('text', '')} {c.get('anchor', '')} {c.get('repo', '')}"))
        toks[i] = cnt
        lengths[i] = sum(cnt.values()) or 1
        for t in cnt.keys():
            df[t] += 1
    n = len(picked)
    avgdl = (sum(lengths.values()) / n) or 1
    scored = []
    for i, c in picked:
        cnt, dl, s = toks[i], lengths[i], 0.0
        for t in q_tokens:
            f = cnt.get(t, 0)
            if not f:
                continue
            idf = math.log(1 + (n - df[t] + 0.5) / (df[t] + 0.5))
            s += idf * (f * (K1 + 1)) / (f + K1 * (1 - B + B * dl / avgdl))
        if s > 0:
            scored.append((s, i, c))
    scored.sort(key=lambda x: (-x[0], x[1]))
    return [_snippet(c, s) for s, _, c in scored[:max(0, top)]]


class RagIndex:
    """已构建索引的内存检索器；token 统计按需缓存（同一进程多次查询复用）。"""

    def __init__(self, path):
        self.path = Path(path)
        self.data = json.loads(self.path.read_text(encoding='utf-8'))
        self.chunks = self.data.get('chunks') or []
        self._tokens = {}

    def meta(self):
        return {k: self.data.get(k) for k in ('schemaVersion', 'builtAt', 'generator', 'corpus', 'counts')}

    def _tok(self, i):
        c = self._tokens.get(i)
        if c is None:
            ch = self.chunks[i]
            c = Counter(tokenize(f"{ch.get('text', '')} {ch.get('anchor', '')} {ch.get('repo', '')}"))
            self._tokens[i] = c
        return c

    def entity_filtered(self, rec):
        """返回包含目标名称/仓库全部词项的片段（用于定向检索防跑偏）；无整名命中时退化为任一词项。"""
        vals = [str(rec.get('name') or '')]
        rm = rec.get('repoMeta') or {}
        if rm.get('repo'):
            vals.append(str(rm['repo']))
        nt = set()
        for v in vals:
            nt |= set(tokenize(v))
        if not nt:
            return None
        sets = getattr(self, '_token_sets', None)
        if sets is None:
            sets = [set(self._tok(i).keys()) for i in range(len(self.chunks))]
            self._token_sets = sets
        full = [self.chunks[i] for i, s in enumerate(sets) if nt <= s]
        if full:
            return full
        some = [self.chunks[i] for i, s in enumerate(sets) if nt & s]
        return some or None

    def search(self, query, top=5, kinds=None):
        q_tokens = list(dict.fromkeys(tokenize(query)))
        if not q_tokens or not self.chunks:
            return []
        picked = [(i, c) for i, c in enumerate(self.chunks) if not kinds or c.get('kind') in kinds]
        if not picked:
            return []
        df, lengths = Counter(), {}
        for i, _ in picked:
            cnt = self._tok(i)
            lengths[i] = sum(cnt.values()) or 1
            for t in cnt.keys():
                df[t] += 1
        n = len(picked)
        avgdl = (sum(lengths.values()) / n) or 1
        scored = []
        for i, c in picked:
            cnt, dl, s = self._tok(i), lengths[i], 0.0
            for t in q_tokens:
                f = cnt.get(t, 0)
                if not f:
                    continue
                idf = math.log(1 + (n - df[t] + 0.5) / (df[t] + 0.5))
                s += idf * (f * (K1 + 1)) / (f + K1 * (1 - B + B * dl / avgdl))
            if s > 0:
                scored.append((s, i, c))
        scored.sort(key=lambda x: (-x[0], x[1]))
        return [_snippet(c, s) for s, _, c in scored[:max(0, top)]]


def load_readmes(path):
    """加载 README 语料（只取有正文的条目，小写 key 便于匹配）。"""
    p = Path(path)
    if not p.exists():
        return {}
    try:
        raw = json.loads(p.read_text(encoding='utf-8'))
    except Exception:
        return {}
    out = {}
    for k, v in raw.items():
        if isinstance(v, dict):
            txt = str(v.get('readme') or '').strip()
            if txt:
                out[str(k).lower()] = {'repo': str(v.get('full_name') or k), 'readme': txt}
    return out


def readme_chunks_for(rec, readmes):
    """按目标档案取对应 README 并按标题/篇幅切块（不落盘）。"""
    if not readmes or not isinstance(rec, dict):
        return []
    rm = rec.get('repoMeta') or {}
    keys = [str(rm.get('repo') or '').lower(), str(rm.get('key') or '').lower(), str(rec.get('name') or '').lower()]
    doc = None
    for k in keys:
        if k and k in readmes:
            doc = readmes[k]
            break
    if not doc:
        return []
    base = f"归档/_readme11.json#{doc['repo']}"
    chunks = []
    for ch in split_markdown(doc['readme']):
        chunks.append({'kind': 'readme', 'doc': base, 'anchor': ch['anchor'], 'source': base,
                       'text': ch['text'], 'repo': doc['repo']})
    return chunks


def display_source(sn):
    """提示词中展示的引用位置：README 额外带章节锚点，其余 source 已含 #锚点。"""
    if sn.get('kind') == 'readme' and sn.get('anchor'):
        return f"{sn.get('source')} › {sn.get('anchor')}"
    return str(sn.get('source') or '')


def query_for_record(rec):
    rm = rec.get('repoMeta') or {}
    parts = [str(rec.get('name') or '')]
    if rm.get('repo'):
        parts.append(str(rm['repo']))
    if rec.get('kind') == 'showcase' and rec.get('domain'):
        parts.append(str(rec['domain']))
    parts += [str(t) for t in (rec.get('tags') or [])[:8]]
    summary = str(rec.get('summary') or '').strip()
    if len(summary) >= 8:
        parts.append(summary[:100])
    return ' '.join(x for x in parts if x)


def retrieve_for_record(rec, index, readmes=None, top=4, query=None, entity_filter=False):
    """为单个档案检索：全局索引 +（仓库）目标自身 README；仓库保留 1 条 README 片段
    （最权威的一手描述）并合并全局片段按分输出 ≤top 条，去重。
    query 可显式覆盖检索词；entity_filter=True 时全局片段先限制在含目标名称/仓库词项的块中。"""
    if not rec or top <= 0:
        return []
    q = str(query).strip() if query else query_for_record(rec)
    is_repo = rec.get('kind') == 'repo'
    doc_top = max(1, top - 1) if is_repo and top > 1 else top
    if entity_filter and not is_repo and hasattr(index, 'entity_filtered'):
        subset = index.entity_filtered(rec)
        if subset:
            name_toks = set(tokenize(rec.get('name') or ''))
            title = [c for c in subset if name_toks & set(tokenize(c.get('anchor') or ''))]
            title_ids = {id(c) for c in title}
            hits = rank_chunks(title, q, top=doc_top, kinds=('doc', 'spec', 'project')) if title else []
            need = doc_top - len(hits)
            if need > 0:
                rest = [c for c in subset if id(c) not in title_ids]
                hits += rank_chunks(rest, q, top=need, kinds=('doc', 'spec', 'project'))
        else:
            hits = index.search(q, top=doc_top, kinds=('doc', 'spec', 'project'))
    else:
        hits = index.search(q, top=doc_top, kinds=('doc', 'spec', 'project'))
    readme_hits = []
    if is_repo and readmes:
        rc = readme_chunks_for(rec, readmes)
        if rc:
            readme_hits = rank_chunks(rc, q, top=2, kinds=('readme',))
    merged = hits[:max(0, top - 1)] + readme_hits[:1] if readme_hits else hits
    merged = sorted(merged, key=lambda x: -float(x.get('score') or 0))[:top]
    out, seen = [], set()
    for h in merged:
        k = (h.get('source'), h.get('anchor'), (h.get('text') or '')[:80])
        if k in seen:
            continue
        seen.add(k)
        out.append(h)
    return out
