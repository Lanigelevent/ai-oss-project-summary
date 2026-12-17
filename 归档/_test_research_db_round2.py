# -*- coding: utf-8 -*-
"""第二轮复用增强测试（临时副本，不触碰正式库）：
- Tier-1 输入文本修复：Markdown 围栏 / 前后说明文字 / 尾随逗号 / UTF-8 BOM；不擅自修单引号；不误伤字符串内的逗号
- 证据链质量统计：checks.evidence / meta.quality.evidence / status / UI 同步，且随内容变化重算
- verify --strict 门禁：普通 verify 通过、严格模式对警告失败且不改库
"""
import json, os, shutil, subprocess, sys, tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC_DB_DIR = ROOT / '归档' / '项目研究库'
SRC_UI = ROOT / '管理平台' / 'public' / 'research-projects-data.js'
SCRIPT = ROOT / '归档' / 'research_db.py'

tmp = Path(tempfile.mkdtemp(prefix='rdb2_', dir=str(ROOT / '归档')))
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
    p = subprocess.run([sys.executable, str(SCRIPT), *args], cwd=str(ROOT), env=ENV, capture_output=True)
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


def revisions():
    return [json.loads(x) for x in (DB_DIR / 'revisions.jsonl').read_text(encoding='utf-8').splitlines() if x.strip()]


def expected_evidence(db):
    total = quoted = url = archive = noq = 0
    owners = {}
    for coll in (db['repos'], db['showcase']):
        for rid, rec in coll.items():
            has = False
            for e in rec.get('evidence') or []:
                total += 1
                src = str(e.get('source') or '').strip()
                if src.startswith(('http://', 'https://')):
                    url += 1
                elif src:
                    archive += 1
                q = str(e.get('quote') or '').strip()
                if q:
                    quoted += 1
                    has = True
                    if len(q) >= 20:
                        owners.setdefault(q, set()).add(rid)
            if not has:
                noq += 1
    return {'total': total, 'withQuote': quoted, 'missingQuote': total - quoted,
            'quoteCoveragePct': round(quoted / total * 100, 1) if total else 0,
            'urlCount': url, 'archiveRefCount': archive, 'recordsWithoutQuote': noq,
            'sharedQuoteGroups': sum(1 for ids in owners.values() if len(ids) > 1)}


def batch(target='showcase:a-gqa', tags=('Round2Tag',), **extra):
    b = {'schemaVersion': 1, 'batchId': 'round2-base-01', 'actor': 'llm', 'note': '第二轮测试批次',
         'updates': [{'target': target, 'fields': {'tags': list(tags)}}]}
    b.update(extra)
    return b


def write(name, text, encoding='utf-8'):
    p = tmp / name
    p.write_text(text, encoding=encoding)
    return str(p)


def main():
    db0 = load_db()
    ok, out, err = run('verify')
    check('基线 verify 通过', ok == 0 and '校验通过' in out, out + err)

    # 1) 证据链统计：与独立重算一致，报告 / meta / 界面 / status 四处一致
    ok, out, err = run('maintain')
    check('maintain 成功', ok == 0 and '维护完成' in out and 'warnings=' in out, out + err)
    exp0 = expected_evidence(load_db())
    rep0 = latest_report()
    q0 = load_db()['meta']['quality']['evidence']
    check('维护报告 checks.evidence 与独立重算一致', rep0['checks'].get('evidence') == exp0, {'rep': rep0['checks'].get('evidence'), 'exp': exp0})
    check('meta.quality.evidence 与报告一致', q0 == exp0 and q0['total'] == q0['withQuote'] + q0['missingQuote'] and q0['total'] > 0, q0)
    u0 = ui_payload()
    check('界面 meta.quality.evidence 与库同步', u0['meta']['quality']['evidence'] == q0, u0['meta']['quality'].get('evidence'))
    ok, out, err = run('status', '--json')
    st = json.loads(out)
    check('status JSON 含 quality.evidence', st['quality']['evidence'] == q0, st.get('quality', {}).get('evidence'))
    ok, out, err = run('status')
    check('status 文本展示证据链摘要', ok == 0 and f"证据链：{q0['total']} 条" in out and f"含摘录 {q0['withQuote']}" in out, out[-500:])

    # 2) 校验失败修复提示词回归（原有能力保持）
    bad = tmp / 'bad.json'
    bad.write_text(json.dumps({'schemaVersion': 1, 'batchId': 'round2-bad-01', 'updates': [
        {'target': 'showcase:a-mla', 'fields': {'summary': '短'}}]}, ensure_ascii=False), encoding='utf-8')
    ok, out, err = run('update', '--input', str(bad), expect=1)
    check('非法批次拒绝并生成修复提示词', ok == 1 and '修复提示词已生成' in out and '批次校验未通过' in out, out + err)

    # 3) Tier-1 文本修复：代码围栏 + 前后说明 + 尾随逗号（dry-run 不写库）
    digest_before = load_db()['meta']['digest']
    b1 = batch(batchId='round2-fence-01', tags=('Round2Fence',))
    fenced = ("好的，以下是本批更新：\n```json\n" + json.dumps(b1, ensure_ascii=False, indent=1).rstrip()[:-1].rstrip()
              + ",\n}\n```\n如需调整请告知。")
    ok, out, err = run('update', '--input', write('fence.json', fenced), '--dry-run')
    check('围栏+说明文字+尾随逗号 dry-run 通过', ok == 0 and '输入预处理' in out and '提取 Markdown 代码围栏内的 JSON' in out and
          '移除尾随逗号' in out and 'dry-run' in out, out + err)
    check('dry-run 不改库', load_db()['meta']['digest'] == digest_before)

    # 正式写入，变更记录带 inputRepairs
    ok, out, err = run('update', '--input', write('fence.json', fenced))
    db1 = load_db()
    revs = revisions()
    check('修复后的围栏批次正式应用', ok == 0 and 'Round2Fence' in db1['showcase']['showcase:a-gqa']['tags'] and db1['meta']['dbVersion'] == db0['meta']['dbVersion'] + 1, out + err)
    check('revisions 记录 inputRepairs', revs[-1].get('batchId') == 'round2-fence-01' and
          revs[-1].get('inputRepairs') == ['提取 Markdown 代码围栏内的 JSON', '移除尾随逗号'], revs[-1].get('inputRepairs'))

    # 4) 无围栏：正文中的平衡 JSON（带说明前后缀）+ 尾随逗号
    b2 = batch(target='showcase:a-mla', batchId='round2-prose-01', tags=('Round2Prose',))
    body = json.dumps(b2, ensure_ascii=False)
    body = body[:-1] + ',}'  # 尾随逗号
    prose = '结果如下（可能含 {大括号} 的说明）：\n' + body + '\n以上。'
    ok, out, err = run('update', '--input', write('prose.json', prose), '--dry-run')
    check('正文截取平衡 JSON + 尾随逗号', ok == 0 and '输入预处理' in out and '截取正文中的 JSON 对象' in out and '移除尾随逗号' in out, out + err)

    # 5) UTF-8 BOM
    b3 = batch(target='showcase:a-mla', batchId='round2-bom-01', tags=('Round2Bom',))
    bom_path = tmp / 'bom.json'
    bom_path.write_bytes(b'\xef\xbb\xbf' + json.dumps(b3, ensure_ascii=False).encode('utf-8'))
    ok, out, err = run('update', '--input', str(bom_path), '--dry-run')
    check('UTF-8 BOM 自动处理', ok == 0 and '输入预处理' in out and '去除 UTF-8 BOM' in out, out + err)

    # 6) 严格标准 JSON 不受影响（无预处理提示，revision 无 inputRepairs）
    b4 = batch(target='showcase:a-mla', batchId='round2-strict-01', tags=('Round2Strict',))
    ok, out, err = run('update', '--input', write('strict.json', json.dumps(b4, ensure_ascii=False, indent=1)))
    revs = revisions()
    check('标准 JSON 不触发预处理', ok == 0 and '输入预处理' not in out and 'inputRepairs' not in revs[-1], out[:300])

    # 7) 语义不明（单引号）不擅自修：仍拒绝且不改库
    digest_mid = load_db()['meta']['digest']
    bad_py = "{'schemaVersion': 1, 'batchId': 'round2-single-01', 'updates': []}"
    ok, out, err = run('update', '--input', write('single.json', bad_py), expect=1)
    check('单引号等语义不明内容仍拒绝', ok == 1 and '不是合法 JSON' in err and load_db()['meta']['digest'] == digest_mid, err[:300])
    # 7b) 字符串内出现 `,}` 不被尾随逗号清理破坏
    b5 = batch(target='showcase:a-mla', batchId='round2-comma-01')
    b5['note'] = '说明中含 ,} 与 , ] 字符不应被破坏'
    raw = json.dumps(b5, ensure_ascii=False)
    wrapped = '前缀\n' + raw + '\n后缀'
    ok, out, err = run('update', '--input', write('comma.json', wrapped), '--dry-run')
    check('字符串中的逗号括号不受清理影响', ok == 0 and '截取正文中的 JSON 对象' in out, out + err)

    # 8) 证据链统计随内容变化重算。为避免依赖正式库“恰好存在无摘录档案”，
    #    先在临时副本里造一个：挑一条有 quote 的证据去掉 quote 并维护，再给该档案追加一条带 quote 证据。
    raw_db = load_db()
    target_id = next(rid for rid, r in raw_db['repos'].items() if len(r.get('evidence') or []) >= 2)
    # 必须移除该档案的全部 quote：当前库中多数档案有多条摘录，只删一条不会使其成为“无摘录档案”。
    for ev in raw_db['repos'][target_id]['evidence']:
        ev.pop('quote', None)
    save_db(raw_db)
    run('maintain')
    before_ev = load_db()['meta']['quality']['evidence']
    check('构造出可复位的无摘录档案', before_ev.get('recordsWithoutQuote', 0) >= 1, before_ev)
    raw_db = load_db()
    extra = {'type': 'doc', 'source': '归档/round2-test.md',
             'quote': f'第二轮证据链统计测试引文摘录（{target_id}），长度足够用于计数。'}
    raw_db['repos'][target_id]['evidence'].append(extra)
    save_db(raw_db)
    ok, out, err = run('maintain')
    after_db = load_db()
    after_ev = after_db['meta']['quality']['evidence']
    check('新增带摘录证据后统计 +1 且无摘录档案 -1', ok == 0 and after_ev['total'] == before_ev['total'] + 1 and
          after_ev['withQuote'] == before_ev['withQuote'] + 1 and
          after_ev['recordsWithoutQuote'] == before_ev['recordsWithoutQuote'] - 1, {'before': before_ev, 'after': after_ev})
    check('维护后报告与 meta/UI 证据统计一致', latest_report()['checks']['evidence'] == after_ev and
          ui_payload()['meta']['quality']['evidence'] == after_ev)

    # 9) verify --strict 门禁：另造一条无摘录档案作为非阻断警告，避免依赖正式库的偶然状态。
    raw_db = load_db()
    warn_id = next(rid for rid in raw_db['repos'] if rid != target_id)
    # evidence 缺 quote 已不再是警告；用 summary 占位措辞稳定触发 placeholder 非阻断警告。
    raw_db['repos'][warn_id]['summary'] = '待补充：第二轮 verify 非阻断警告测试摘要，仅用于临时副本。'
    save_db(raw_db)
    ok, out, err = run('maintain')
    check('构造非阻断警告前维护成功', ok == 0 and latest_report().get('warnings'), out + err)
    digest_now = load_db()['meta']['digest']
    ok, out, err = run('verify')
    check('普通 verify 允许非阻断警告', ok == 0 and '校验通过' in out and '非阻断警告' in out, out + err)
    ok, out, err = run('verify', '--strict', expect=1)
    check('verify --strict 对警告失败且不改库', ok == 1 and '严格模式' in out and '校验未通过' in out and load_db()['meta']['digest'] == digest_now, out + err)

    print(f'\n===== 第二轮复用增强测试：{passed} 通过 / {len(failed)} 失败 =====')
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
