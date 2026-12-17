# -*- coding: utf-8 -*-
"""研究库质量增强测试（临时副本，不触碰正式库）：
- SimHash + 分带 LSH 近似重复检测（非阻断告警、关联档案不误报、meta.quality 与界面同步）
- 校验失败自动生成修复提示词（带错误反馈的重试）
- next 关联候选（标签 Jaccard 建议、排除自身/已关联、目标存在）
- 原子写不残留临时文件
"""
import json, os, shutil, subprocess, sys, tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC_DB_DIR = ROOT / '归档' / '项目研究库'
SRC_UI = ROOT / '管理平台' / 'public' / 'research-projects-data.js'
SCRIPT = ROOT / '归档' / 'research_db.py'

tmp = Path(tempfile.mkdtemp(prefix='rdbq_', dir=str(ROOT / '归档')))
DB_DIR = tmp / 'db'
UI_FILE = tmp / 'research-projects-data.js'
shutil.copytree(SRC_DB_DIR, DB_DIR)
shutil.copy2(SRC_UI, UI_FILE)
ENV = dict(os.environ, RESEARCH_DB_DIR=str(DB_DIR), RESEARCH_UI_FILE=str(UI_FILE),
           PYTHONIOENCODING='utf-8', PYTHONUTF8='1')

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
    p = subprocess.run([sys.executable, str(SCRIPT), *args], cwd=str(ROOT), env=ENV,
                       capture_output=True)
    out = p.stdout.decode('utf-8', 'replace')
    err = p.stderr.decode('utf-8', 'replace')
    if expect is not None and p.returncode != expect:
        print('CMD', args, 'rc=', p.returncode, 'expect', expect, '\nOUT:', out[:900], '\nERR:', err[:900])
    return p.returncode, out, err


def load_db():
    return json.loads((DB_DIR / 'research_db.json').read_text(encoding='utf-8'))


def save_db(db):
    (DB_DIR / 'research_db.json').write_text(json.dumps(db, ensure_ascii=False, indent=1), encoding='utf-8')


def ui_payload():
    text = UI_FILE.read_text(encoding='utf-8')
    i = text.find('window.RESEARCH_PROJECTS_DB = ')
    raw = text[i + len('window.RESEARCH_PROJECTS_DB = '):].strip().rstrip(';')
    return json.loads(raw)


def latest_report():
    return json.loads((DB_DIR / 'maintenance' / 'latest.json').read_text(encoding='utf-8'))


def tmp_leftovers():
    out = []
    for base in (DB_DIR, DB_DIR / 'maintenance', DB_DIR / 'inbox', UI_FILE.parent):
        if not base.exists():
            continue
        out += [p.name for p in base.iterdir() if '.tmp-' in p.name]
    return out


def main():
    db0 = load_db()
    ok, out, err = run('verify')
    check('基线 verify 通过', ok == 0 and '校验通过' in out, out + err)

    # 0) meta.quality 与 UI 同步（基线近似重复数量随内容演进，保持动态断言）
    q0 = (db0.get('meta') or {}).get('quality') or {}
    base_nd = int(q0.get('nearDuplicatePairs') or 0)
    check('meta.quality 已随维护写入', q0.get('nearDuplicatePairs') == len(q0.get('nearDuplicates') or []) and base_nd >= 0 and base_nd <= 10, q0)
    check('quality 标注检测方法', 'simhash64' in str(q0.get('nearDuplicateMethod')), q0)
    u0 = ui_payload()
    check('界面 meta.quality 与库一致', u0['meta'].get('quality') == q0, u0['meta'].get('quality'))
    pairs0 = {(p['a'], p['b']) for p in (latest_report().get('checks', {}).get('duplicates', {}).get('nearDuplicates') or [])}
    check('已关联档案（代表仓库↔方案）不误报近似重复', ('repo:langchain-ai/deepagents', 'showcase:i-deep-agents') not in pairs0 and
          ('repo:anthropics/claude-agent-sdk-python', 'showcase:i-claude-agent-sdk') not in pairs0, pairs0)

    # 1) 注入近似重复摘要：应告警、递增版本、写 meta.quality 与界面，且不修改摘要本身
    raw = load_db()
    a_id, b_id = 'repo:letta-ai/letta', 'repo:openai/codex'
    base_sum = '用于质量测试的近似重复摘要：分布式 KV 缓存分级存储与跨请求复用机制说明。'
    raw['repos'][a_id]['summary'] = base_sum
    raw['repos'][b_id]['summary'] = base_sum[:-1] + '。'
    save_db(raw)
    stale_digest = 'stale'
    raw['meta']['digest'] = stale_digest
    save_db(raw)
    v_before = raw['meta']['dbVersion']
    try:
        ok, out, err = run('maintain')
        check('maintain 检测到新增近似重复', ok == 0 and 'warnings=' in out, out + err)
        db1 = load_db()
        q1 = db1['meta'].get('quality') or {}
        rep = latest_report()
        nd = rep.get('checks', {}).get('duplicates', {}).get('nearDuplicates') or []
        hit = [p for p in nd if {p['a'], p['b']} == {a_id, b_id}]
        check('近似重复对进入维护报告与 checks 计数', len(hit) == 1 and rep['checks']['duplicates']['nearDuplicatePairs'] == q1.get('nearDuplicatePairs') and
              q1.get('nearDuplicatePairs', 0) >= base_nd + 1, {'hit': hit, 'q1': q1.get('nearDuplicatePairs'), 'base': base_nd})
        check('近似重复告警为非阻断 warning（code=near-duplicate）', any(w.get('code') == 'near-duplicate' and w.get('id') == a_id for w in rep.get('warnings', [])),
              [w for w in rep.get('warnings', []) if w.get('code') == 'near-duplicate'])
        check('summary 内容未被自动改写', db1['repos'][a_id]['summary'] == base_sum and db1['repos'][b_id]['summary'] == base_sum)
        check('告警不影响深度统计与方案覆盖', db1['meta']['counts']['repos'] == 1902 and db1['meta']['counts']['showcase'] == 84)
        check('手工漂移后 maintain 重算 digest 与界面摘要', db1['meta']['digest'] != stale_digest and db1['meta']['digest'] == db1['meta']['ui']['syncedDigest'], db1['meta'].get('digest'))
        u1 = ui_payload()
        check('维护后界面 quality 同步', u1['meta'].get('quality') == q1 and u1['meta'].get('digest') == db1['meta']['digest'], u1['meta'].get('quality'))
        ok, out, err = run('verify')
        check('含近似重复时 verify 仍通过（仅提示警告）', ok == 0 and '非阻断警告' in out and '校验通过' in out, out + err)
        ok, out, err = run('status', '--json')
        st = json.loads(out)
        check('status JSON 输出 quality', st.get('quality', {}).get('nearDuplicatePairs') == q1.get('nearDuplicatePairs'), st.get('quality'))
    finally:
        # 还原摘要，避免影响后续 next 断言
        raw2 = load_db()
        raw2['repos'][a_id]['summary'] = db0['repos'][a_id]['summary']
        raw2['repos'][b_id]['summary'] = db0['repos'][b_id]['summary']
        save_db(raw2)
        ok, out, err = run('maintain')
        q_after = (load_db().get('meta') or {}).get('quality') or {}
        check('还原摘要后近似重复回到基线', ok == 0 and 'warnings=' in out and
              q_after.get('nearDuplicatePairs') == base_nd, {'after': q_after.get('nearDuplicatePairs'), 'base': base_nd})

    # 2) 校验失败 → 自动生成修复提示词（研究库保持不变）
    rev_count0 = len((DB_DIR / 'revisions.jsonl').read_text(encoding='utf-8').splitlines())
    digest0 = load_db()['meta']['digest']
    bad_batch = {
        'schemaVersion': 1, 'batchId': 'quality-bad-01', 'actor': 'llm', 'note': '修复提示词测试',
        'updates': [
            {'target': 'showcase:a-mla', 'fields': {'summary': '短', 'unknownField': 1}},
            {'target': 'repo:no/such-repo', 'fields': {'summary': '这是一个长度足够但目标不存在的摘要文本。'}},
        ],
    }
    bp = tmp / 'bad_batch.json'
    bp.write_text(json.dumps(bad_batch, ensure_ascii=False, indent=1), encoding='utf-8')
    ok, out, err = run('update', '--input', str(bp), expect=1)
    check('非法批次仍被拒绝', ok == 1 and '批次校验未通过' in out, out + err)
    inbox = sorted((DB_DIR / 'inbox').glob('repair_quality-bad-01_*.md'))
    check('自动生成修复提示词文件', len(inbox) == 1 and '修复提示词已生成' in out, {'files': [p.name for p in inbox], 'out': out[:300]})
    rp = inbox[0].read_text(encoding='utf-8') if inbox else ''
    check('修复提示词含错误路径、修复规则与原始批次', all(k in rp for k in [
        'showcase:a-mla', 'repo:no/such-repo', '长度不足', '不存在于研究库', '修复规则', '```json', '"unknownField": 1', 'quality-bad-01']), rp[:800])
    check('校验失败不改库、不写变更记录', load_db()['meta']['digest'] == digest0 and
          len((DB_DIR / 'revisions.jsonl').read_text(encoding='utf-8').splitlines()) == rev_count0)

    # 3) next 关联候选（标签相似度建议）
    ok, out, err = run('next', '--kind', 'all', '--limit', '30', '--json')
    nj = json.loads(out)
    check('next JSON 输出 30 个目标且带 relatedCandidates', ok == 0 and len(nj.get('targets') or []) == 30 and
          all('relatedCandidates' in t for t in nj['targets']), out[:300] + err)
    all_ids = set(load_db()['repos']) | set(load_db()['showcase'])
    bad_cand = []
    for t in nj['targets']:
        rec = load_db()['showcase'].get(t['id']) or load_db()['repos'].get(t['id'])
        linked = {r.get('target') for r in (rec.get('relations') or [])}
        for c in t['relatedCandidates']:
            if c['id'] not in all_ids or c['id'] == t['id'] or c['id'] in linked or c.get('sharedTags', 0) < 1 or len(t['relatedCandidates']) > 5:
                bad_cand.append((t['id'], c))
    check('关联候选合法（存在/非自身/未重复关联/≤5 项）', not bad_cand, bad_cand[:3])
    mla_cands = None
    ok, out, err = run('next', '--kind', 'showcase', '--limit', '84', '--json')
    for t in json.loads(out)['targets']:
        if t['id'] == 'showcase:a-mla':
            mla_cands = [c['id'] for c in t['relatedCandidates']]
    rec_mla = load_db()['showcase'].get('showcase:a-mla') or {}
    linked_mla = {r.get('target') for r in (rec_mla.get('relations') or [])}
    check('MLA 的关联候选排除已关联方案且非空', ok == 0 and mla_cands and
          len(mla_cands) <= 5 and all(c not in linked_mla for c in mla_cands), {'cands': mla_cands, 'linked': sorted(linked_mla)[:6]})
    prompt_file = tmp / 'prompt.md'
    ok, out, err = run('next', '--kind', 'showcase', '--limit', '5', '--out-prompt', str(prompt_file), '--out-batch', str(tmp / 'tpl.json'))
    pr = prompt_file.read_text(encoding='utf-8') if prompt_file.exists() else ''
    check('深化提示词含关联候选行', ok == 0 and '关联候选（可选 relations.target' in pr, pr[:400])

    # 4) 原子写不残留 tmp 文件
    check('所有操作后无 .tmp- 残留', not tmp_leftovers(), tmp_leftovers())
    ok, out, err = run('verify')
    check('最终 verify 通过', ok == 0 and '校验通过' in out, out + err)

    print(f'\n===== 研究库质量增强测试：{passed} 通过 / {len(failed)} 失败 =====')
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
