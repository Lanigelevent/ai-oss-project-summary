# -*- coding: utf-8 -*-
"""本地 RAG 检索测试（临时副本，不触碰正式库）：
- 索引构建（Markdown/研究包/项目详述，README 按需）与状态
- 检索质量（已知术语命中、source 锚点、README 按需命中）
- next --rag 附带可追溯片段与提示词约束，且不改变研究库
- 无索引时自动构建、--force 重建、向后兼容（不带 --rag 不出现 ragSnippets）
"""
import json, os, re, shutil, subprocess, sys, tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC_DB_DIR = ROOT / '归档' / '项目研究库'
SRC_UI = ROOT / '管理平台' / 'public' / 'research-projects-data.js'
SCRIPT = ROOT / '归档' / 'research_db.py'

sys.path.insert(0, str(ROOT / '归档'))
import research_rag as rag  # noqa: E402

tmp = Path(tempfile.mkdtemp(prefix='rdbrag_', dir=str(ROOT / '归档')))
DB_DIR = tmp / 'db'
UI_FILE = tmp / 'research-projects-data.js'
RAG_INDEX = tmp / 'rag_index.json'
shutil.copytree(SRC_DB_DIR, DB_DIR)
(DB_DIR / 'rag_index.json').unlink(missing_ok=True)
shutil.copy2(SRC_UI, UI_FILE)
ENV = dict(os.environ, RESEARCH_DB_DIR=str(DB_DIR), RESEARCH_UI_FILE=str(UI_FILE),
           RESEARCH_RAG_INDEX=str(RAG_INDEX), PYTHONIOENCODING='utf-8', PYTHONUTF8='1')

passed = 0
failed = []


def check(name, cond, extra=None):
    global passed
    if cond:
        passed += 1
    else:
        failed.append(name + ((' :: ' + str(extra)[:500]) if extra is not None else ''))
        print('FAIL:', name, extra if extra is not None else '')


def run(*args, expect=0):
    p = subprocess.run([sys.executable, str(SCRIPT), *args], cwd=str(ROOT), env=ENV, capture_output=True)
    out = p.stdout.decode('utf-8', 'replace')
    err = p.stderr.decode('utf-8', 'replace')
    if expect is not None and p.returncode != expect:
        print('CMD', args, 'rc=', p.returncode, 'expect', expect, '\nOUT:', out[:900], '\nERR:', err[:900])
    return p.returncode, out, err


def load_db():
    return json.loads((DB_DIR / 'research_db.json').read_text(encoding='utf-8'))


def main():
    db0 = load_db()
    digest0 = db0['meta']['digest']
    rev0 = len((DB_DIR / 'revisions.jsonl').read_text(encoding='utf-8').splitlines())

    # 0) 纯函数：分词 / 分块 / 检索基本性质
    toks = rag.tokenize('投机解码 Attention-KV 冗余')
    check('中文二元组 + ASCII 词项分词', '投机' in toks and '解码' in toks and 'attention-kv' in toks, toks)
    check('希腊字母 τ 归一化为 tau（τ-bench 可检索）', 'tau-bench' in rag.tokenize('τ-bench 工具调用基准'), rag.tokenize('τ-bench'))
    md = '# 标题A\n\n第一段内容足够长用于测试分块逻辑。\n\n## 标题B\n\n' + ('第二段很长' * 300)
    chs = rag.split_markdown(md, max_chars=900)
    check('Markdown 按标题分节 + 超长分块', len(chs) == 3 and chs[0]['anchor'] == '标题A' and
          chs[1]['anchor'] == '标题B · 段1' and chs[2]['anchor'] == '标题B · 段2' and
          all(len(c['text']) <= 900 for c in chs), [(c['anchor'], len(c['text'])) for c in chs[:6]])
    check('空输入切块安全', rag.split_markdown('') == [] and rag.rank_chunks([], 'q') == [])

    # 1) 未构建索引时：status 提示；next --rag 自动构建（写入临时索引，不动正式库）
    ok, out, err = run('rag', 'status')
    check('rag status 未构建提示', ok == 0 and '未构建' in out and not RAG_INDEX.exists(), out + err)
    ok, out, err = run('next', '--kind', 'showcase', '--limit', '3', '--rag', '--rag-top', '3', '--json')
    nj = json.loads(out)
    check('next --rag 自动构建索引（JSON 输出不被提示污染）', ok == 0 and RAG_INDEX.exists() and '已自动构建' in err and len(nj['targets']) == 3, err[:200] + out[:200])
    idx_size = RAG_INDEX.stat().st_size
    check('索引文件落盘且规模合理', 100_000 < idx_size < 20_000_000, idx_size)
    for t in nj['targets']:
        sn = t.get('ragSnippets') or []
        check(f"目标 {t['id']} 附带 1~3 条片段", 1 <= len(sn) <= 3 and all(s.get('source') and s.get('score', 0) > 0 and len(s.get('text', '')) >= 20 for s in sn), sn[:1])
    first = nj['targets'][0]['ragSnippets'][0]
    check('片段含 source/doc/anchor/text', all(k in first for k in ('kind', 'source', 'doc', 'anchor', 'score', 'text')), first.keys())
    check('检索/构建不改研究库', load_db()['meta']['digest'] == digest0 and
          len((DB_DIR / 'revisions.jsonl').read_text(encoding='utf-8').splitlines()) == rev0)
    ok, out, err = run('verify')
    check('RAG 索引存在不影响 verify', ok == 0 and '校验通过' in out, out + err)

    # 2) 已知术语检索命中正确来源
    ok, out, err = run('rag', 'search', '--query', '投机解码 树形草稿 KV 冗余', '--top', '3', '--json')
    sj = json.loads(out)
    hits = sj['hits']
    check('已知术语检索命中主题研究文档', ok == 0 and hits and hits[0]['doc'].endswith('主题研究_底层架构三专题_扩充版_2026-12-14.md')
          and '投机' in hits[0]['text'] and '#' in hits[0]['source'], hits[:1])
    ok, out, err = run('rag', 'search', '--query', 'Claude Code 子代理 权限', '--top', '3')
    check('文本输出带编号/来源/摘录', ok == 0 and 'RAG 检索「' in out and '. [doc ·' in out and '归档/' in out, out[:300])
    ok, out, err = run('rag', 'search', '--query', 'zzzqqqxxxx_nonexistent_term_12345', '--top', '3', '--json')
    check('无匹配查询返回空列表', ok == 0 and json.loads(out)['hits'] == [], out[:200])

    # 2b) τ-bench 归一化检索：能召回含 τ-bench/τ²/τ³ 定义与表格的片段；--rag-query 覆盖生效
    ok, out, err = run('rag', 'search', '--query', 'τ-bench 工具 对话 规则 基准', '--top', '3', '--json')
    th = json.loads(out)['hits']
    check('τ-bench 检索命中扩充版 ㉒ 节', ok == 0 and any('㉒ τ-bench' in h['anchor'] and 'pass^' in h['text'] for h in th), th[:2])
    ok, out, err = run('next', '--kind', 'showcase', '--target', 'showcase:h-bench', '--limit', '1', '--rag', '--rag-top', '2',
                       '--rag-query', 'τ-bench 工具 用户 对话 规则 基准', '--json')
    hb = json.loads(out)['targets'][0]
    check('next --rag-query 覆盖检索词', ok == 0 and any('㉒ τ-bench' in s['source'] for s in hb['ragSnippets']), [s['source'] for s in hb['ragSnippets']])

    # 2c) 实体过滤 + --focus 定向提示词（名称优先命中章节 + 定向约束）
    fp = tmp / 'focus_bm.md'
    ok, out, err = run('next', '--kind', 'showcase', '--target', 'showcase:b-flashattention', '--limit', '1',
                       '--rag', '--rag-top', '6', '--rag-entity', '--focus', 'benchmarks',
                       '--rag-query', 'FlashAttention benchmark 基准 评测 性能 实测 数据 对比 吞吐 延迟 加速',
                       '--out-prompt', str(fp))
    fpr = fp.read_text(encoding='utf-8') if fp.exists() else ''
    check('--rag-entity 优先命中名称章节（⑨ FlashAttention）', ok == 0 and '⑨ FlashAttention' in fpr and '本轮定向：仅补 `benchmarks` 缺口' in fpr, fpr[:400])
    fo = tmp / 'focus_outlook.md'
    ok, out, err = run('next', '--kind', 'showcase', '--target', 'showcase:g-cline', '--limit', '1',
                       '--focus', 'outlook', '--out-prompt', str(fo))
    for_ = fo.read_text(encoding='utf-8') if fo.exists() else ''
    check('--focus outlook 注入趋势展望规则', ok == 0 and '趋势与演进展望' in for_ and '不得编造' in for_ and '本轮定向：仅补 `outlook` 缺口' in for_, for_[:300])
    fa = tmp / 'focus_adoption.md'
    ok, out, err = run('next', '--kind', 'showcase', '--target', 'showcase:a-yoco', '--limit', '1',
                       '--focus', 'adoption', '--out-prompt', str(fa))
    far = fa.read_text(encoding='utf-8') if fa.exists() else ''
    check('--focus adoption 注入采用落地规则', ok == 0 and '采用与落地建议' in far and '不得编造' in far and '本轮定向：仅补 `adoption` 缺口' in far, far[:300])
    fr = tmp / 'focus_relations.md'
    ok, out, err = run('next', '--kind', 'showcase', '--target', 'showcase:b-yarn', '--limit', '1',
                       '--focus', 'relations', '--out-prompt', str(fr))
    frr = fr.read_text(encoding='utf-8') if fr.exists() else ''
    check('--focus relations 注入关系补全规则', ok == 0 and '本轮定向：仅补 `relations` 缺口' in frr and '必须为已存在档案 ID' in frr, frr[:300])
    fs = tmp / 'focus_scenarios.md'
    ok, out, err = run('next', '--kind', 'showcase', '--target', 'showcase:d-kvquant', '--limit', '1',
                       '--focus', 'scenarios', '--out-prompt', str(fs))
    fsr = fs.read_text(encoding='utf-8') if fs.exists() else ''
    check('--focus scenarios 注入适用场景规则', ok == 0 and '适用场景' in fsr and '本轮定向：仅补 `scenarios` 缺口' in fsr, fsr[:300])
    ok, out, err = run('next', '--kind', 'showcase', '--target', 'showcase:b-flashattention', '--focus', 'no_such_field', expect=1)
    check('next --focus 校验字段名', ok == 1 and '--focus 只支持' in err, err[:200])

    # 3) README 按需检索（不进入全局索引，按目标仓库切块打分）
    idx = rag.RagIndex(RAG_INDEX)
    check('全局索引不含 readme 块（README 按需）', all(c.get('kind') != 'readme' for c in idx.chunks) and len(idx.chunks) > 1000, len(idx.chunks))
    ok, out, err = run('rag', 'search', '--target', 'repo:browser-use/browser-use', '--top', '4', '--json')
    tj = json.loads(out)
    check('目标检索含 README 片段且来源可追溯', ok == 0 and any(h['kind'] == 'readme' and '_readme11.json#browser-use/browser-use' in h['source'] for h in tj['hits']),
          [(h['kind'], h['source'][:70]) for h in tj['hits']])
    # 无 README 命中的目标仍返回全局文档片段（降级正常）
    ok, out, err = run('rag', 'search', '--target', 'showcase:i-harness', '--query', 'Harness 运行时 工具 权限', '--top', '3', '--json')
    check('--target + 自定义查询可用', ok == 0 and len(json.loads(out)['hits']) >= 1, out[:200])

    # 4) 提示词接入：next --rag --out-prompt 包含片段与接地规则
    prompt_file = tmp / 'prompt_rag.md'
    tpl_file = tmp / 'tpl_rag.json'
    ok, out, err = run('next', '--kind', 'showcase', '--limit', '3', '--rag', '--rag-top', '3',
                       '--out-prompt', str(prompt_file), '--out-batch', str(tpl_file))
    pr = prompt_file.read_text(encoding='utf-8') if prompt_file.exists() else ''
    check('提示词含 RAG 规则与片段锚点', ok == 0 and 'RAG 检索片段' in pr and 'evidence.quote` 必须逐字摘自片段' in pr and
          bool(re.search(r'\[归档/[^\]\n]+#[^\]\n]+\]', pr)), pr[:300])
    check('提示词保留既有约束与模板', all(x in pr for x in ('schemaVersion', '关联候选', '当前摘要', '深度缺口')) and tpl_file.exists(), pr[-300:])

    # 5) 向后兼容：不带 --rag 时 JSON 无 ragSnippets，提示词无 RAG 段
    ok, out, err = run('next', '--kind', 'showcase', '--limit', '1', '--target', 'showcase:a-cla', '--json')
    tj2 = json.loads(out)
    check('next --target 显式指定目标', ok == 0 and len(tj2['targets']) == 1 and tj2['targets'][0]['id'] == 'showcase:a-cla', tj2.get('targets', [])[:1])
    ok, out, err = run('next', '--kind', 'showcase', '--limit', '1', '--target', 'showcase:no-such', '--json', expect=1)
    check('next --target 不存在时报错', ok == 1 and '找不到目标档案' in err, err)
    prompt0 = tmp / 'prompt_plain.md'
    ok, out, err = run('next', '--kind', 'showcase', '--limit', '2', '--json')
    pj = json.loads(out)
    check('默认 next 不附带 ragSnippets', ok == 0 and all('ragSnippets' not in t for t in pj['targets']), [list(t) for t in pj['targets']][:1])
    ok, out, err = run('next', '--kind', 'showcase', '--limit', '2', '--out-prompt', str(prompt0))
    check('默认提示词无 RAG 段', ok == 0 and 'RAG 检索片段' not in prompt0.read_text(encoding='utf-8'))

    # 6) rag build 幂等提示 / --force 重建 / status 文本
    ok, out, err = run('rag', 'build')
    check('rag build 幂等提示', ok == 0 and '已存在' in out and '--force' in out, out + err)
    ok, out, err = run('rag', 'build', '--force')
    check('rag build --force 重建', ok == 0 and '构建完成' in out and RAG_INDEX.exists(), out + err)
    ok, out, err = run('rag', 'status')
    check('rag status 展示片段与模式', ok == 0 and '片段' in out and 'BM25' in out, out + err)
    ok, out, err = run('status')
    check('status 展示 RAG 索引信息', ok == 0 and 'RAG 索引：' in out and '片段' in out, out[-400:])
    ok, out, err = run('rag', 'search', expect=1)
    check('rag search 缺少参数报错', ok == 1 and '--query 或 --target' in err, err)

    print(f'\n===== 本地 RAG 检索测试：{passed} 通过 / {len(failed)} 失败 =====')
    if failed:
        print('\n'.join(failed))
        return 1
    return 0


if __name__ == '__main__':
    code = 1
    try:
        code = main()
    finally:
        shutil.rmtree(tmp, ignore_errors=True)
    sys.exit(code)
