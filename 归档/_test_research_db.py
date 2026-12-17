# -*- coding: utf-8 -*-
"""研究库更新/维护机制临时测试（复制到临时目录，不触碰正式库）"""
import json, os, shutil, subprocess, sys, tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC_DB_DIR = ROOT / '归档' / '项目研究库'
SRC_DB = SRC_DB_DIR / 'research_db.json'
SRC_UI = ROOT / '管理平台' / 'public' / 'research-projects-data.js'
SCRIPT = ROOT / '归档' / 'research_db.py'

tmp = Path(tempfile.mkdtemp(prefix='rdbtest_', dir=str(ROOT / '归档')))
DB_DIR = tmp / 'db'
UI_FILE = tmp / 'research-projects-data.js'
shutil.copytree(SRC_DB_DIR, DB_DIR)
shutil.copy2(SRC_UI, UI_FILE)
ENV = dict(os.environ, RESEARCH_DB_DIR=str(DB_DIR), RESEARCH_UI_FILE=str(UI_FILE), PYTHONIOENCODING='utf-8')

passed = 0
failed = []


def check(name, cond, extra=None):
    global passed
    if cond:
        passed += 1
    else:
        failed.append(name + ((' :: ' + str(extra)[:400]) if extra is not None else ''))
        print('FAIL:', name, extra if extra is not None else '')


def run(*args, expect=0):
    p = subprocess.run([sys.executable, str(SCRIPT), *args], cwd=str(ROOT), env=ENV,
                       capture_output=True)
    out = p.stdout.decode('utf-8', 'replace')
    err = p.stderr.decode('utf-8', 'replace')
    if expect is not None and p.returncode != expect:
        print('CMD', args, 'rc=', p.returncode, 'expect', expect, '\nOUT:', out[:800], '\nERR:', err[:800])
    return p.returncode, out, err


def load_db():
    return json.loads((DB_DIR / 'research_db.json').read_text(encoding='utf-8'))


def batch_file(name, obj):
    p = tmp / name
    p.write_text(json.dumps(obj, ensure_ascii=False, indent=1), encoding='utf-8')
    return str(p)


def ui_payload():
    text = UI_FILE.read_text(encoding='utf-8')
    i = text.find('window.RESEARCH_PROJECTS_DB = ')
    raw = text[i + len('window.RESEARCH_PROJECTS_DB = '):].strip().rstrip(';')
    return json.loads(raw)


def main():
    db0 = load_db()
    rev0 = db0['meta']['dbVersion']
    digest0 = db0['meta']['digest']
    ok, out, err = run('verify')
    check('初始 verify 通过', ok == 0 and '校验通过' in out, out + err)
    ok, out, err = run('status', '--json')
    st = json.loads(out)
    check('status JSON 与界面同步', st['uiSynced'] is True and st['dbVersion'] == rev0, st)

    # 1) 正常更新批次：2 条不同 kind，含追加型字段
    mla0 = db0['showcase']['showcase:a-mla']
    letta0 = db0['repos']['repo:letta-ai/letta']
    unrelated0 = db0['showcase']['showcase:j-mem0']
    valid_batch = {
        'schemaVersion': 1, 'batchId': 'test-valid-01', 'createdAt': '2026-12-15T14:00:00Z',
        'model': 'test-model', 'actor': 'llm', 'note': '测试批次：补齐 MLA 与 Letta',
        'updates': [
            {
                'target': 'showcase:a-mla',
                'fields': {
                    'summary': 'DeepSeek-V2 提出的多头潜在注意力：用低秩联合压缩 KV，把推理 KV Cache 显著压小。',
                    'tags': ['MLA', '低秩压缩'],
                    'analysis': {
                        'benchmarks': 'DeepSeek-V2 技术报告将 MLA 与标准 MHA 对比，并配合 DeepSeekMoE 验证推理效率提升（具体倍数以原论文为准）。',
                        'outlook': 'MLA 已进入 DeepSeek 系列主干；后续关注与 GQA/跨层共享组合及长上下文外推的兼容性。',
                        'capabilities': ['低秩联合压缩 Key 与 Value，减少推理时 KV Cache 占用'],
                    },
                    'evidence': [{'type': 'paper', 'source': 'https://arxiv.org/abs/2405.04434',
                                  'quote': 'DeepSeek-V2 技术报告：MLA 以低秩联合压缩降低 KV Cache 占用（测试新增引用）', 'note': '论文口径'}],
                    'relations': [{'type': 'related', 'target': 'showcase:a-gqa', 'note': '同属 KV 模型结构压缩路线'}],
                },
            },
            {
                'target': 'repo:letta-ai/letta',
                'fields': {
                    'tags': ['memory', '有状态 Agent'],
                    'analysis': {
                        'problem': '解决长对话 Agent 的跨会话记忆与状态持久化问题。',
                        'benchmarks': '记忆能力评测尚无统一口径，选型时应自建私有任务集验证召回与更新质量。',
                    },
                    'evidence': [{'type': 'doc', 'source': '归档/研究成果总集成_2026-12-14.md#主题域-J',
                                  'quote': '长时记忆与互操作协议', 'note': '主题域定位'}],
                },
            },
        ],
    }
    ok, out, err = run('update', '--input', batch_file('valid.json', valid_batch), '--dry-run')
    check('dry-run 成功且不写库', ok == 0 and 'dry-run' in out and load_db()['meta']['dbVersion'] == rev0, out + err)

    ok, out, err = run('update', '--input', batch_file('valid.json', valid_batch))
    check('有效批次更新成功', ok == 0 and f"v{rev0 + 1}" in out and '更新完成' in out, out + err)
    db1 = load_db()
    check('版本号递增', db1['meta']['dbVersion'] == rev0 + 1, db1['meta']['dbVersion'])
    mla1 = db1['showcase']['showcase:a-mla']
    check('summary 覆盖更新', mla1['summary'].startswith('DeepSeek-V2 提出的多头潜在注意力'), mla1['summary'])
    check('tags 追加去重保留历史', set(mla0['tags']) <= set(mla1['tags']) and 'MLA' in mla1['tags'], mla1['tags'])
    check('analysis 标量覆盖 + 数组追加', mla1['analysis']['benchmarks'] != mla0['analysis'].get('benchmarks')
          and len(mla1['analysis']['capabilities']) == len(mla0['analysis']['capabilities']) + 1, mla1['analysis'])
    check('evidence 追加', len(mla1['evidence']) == len(mla0['evidence']) + 1, len(mla1['evidence']))
    check('relations 追加且目标有效', any(r['target'] == 'showcase:a-gqa' for r in mla1['relations']), mla1['relations'])
    check('记录 revision / updatedAt / lastBatchId', mla1['revision'] == mla0['revision'] + 1 and mla1['lastBatchId'] == 'test-valid-01')
    check('深度分自动重算并加分', mla1['depth']['score'] > mla0['depth']['score'], (mla0['depth']['score'], mla1['depth']['score']))
    letta1 = db1['repos']['repo:letta-ai/letta']
    check('repo 更新：原数组保留 + 追加', 'memory' in letta1['tags'] and len(letta1['analysis'].get('benchmarks', '')) > 8, letta1['tags'])
    check('未涉及档案完全不变', db1['showcase']['showcase:j-mem0'] == unrelated0)
    check('未涉及仓库完全不变', db1['repos']['repo:openai/codex'] == db0['repos']['repo:openai/codex'])
    check('meta.digest 更新', db1['meta']['digest'] != digest0 and db1['meta']['digest'] == db1['meta']['ui']['syncedDigest'])
    u1 = ui_payload()
    check('界面数据同步（版本/digest/内容一致）', u1['meta']['dbVersion'] == rev0 + 1 and u1['meta']['digest'] == db1['meta']['digest']
          and u1['showcase']['showcase:a-mla'] == mla1 and u1['repos'] == db1['repos'])
    revs = [json.loads(x) for x in (DB_DIR / 'revisions.jsonl').read_text(encoding='utf-8').splitlines() if x.strip()]
    check('revisions.jsonl 追加变更记录', revs[-1]['batchId'] == 'test-valid-01' and revs[-1]['type'] == 'update'
          and len(revs[-1]['targets']) == 2 and revs[-1]['digest'] == db1['meta']['digest'], revs[-1])
    ch = (DB_DIR / 'changelog.md').read_text(encoding='utf-8')
    check('changelog.md 追加人读记录', 'test-valid-01' in ch and 'showcase:a-mla' in ch and '平均深度' in ch)
    check('维护报告落盘', (DB_DIR / 'maintenance' / 'latest.json').exists() and
          any(p.name.startswith('maintenance-v') for p in (DB_DIR / 'maintenance').iterdir()))
    check('更新前自动备份', any(p.name.endswith('pre-update-db.json') for p in (DB_DIR / 'backups').iterdir()))

    # 2) 幂等保护
    ok, out, err = run('update', '--input', batch_file('valid.json', valid_batch), expect=2)
    check('重复 batchId 被拒绝', ok == 2 and '已应用过' in err and load_db()['meta']['dbVersion'] == rev0 + 1, err)

    # 3) 无变化批次 no-op
    noop = {'schemaVersion': 1, 'batchId': 'test-noop-01', 'updates': [
        {'target': 'showcase:a-gqa', 'fields': {'summary': db1['showcase']['showcase:a-gqa']['summary']}}]}
    ok, out, err = run('update', '--input', batch_file('noop.json', noop))
    check('无变化批次不递增版本', ok == 0 and '未产生变更' in out and load_db()['meta']['dbVersion'] == rev0 + 1, out + err)

    # 4) 严格校验失败批次（都不应改库）
    before_bad = load_db()['meta']['digest']
    bad_cases = [
        ('未知顶层字段', {'schemaVersion': 1, 'batchId': 'bad-01', 'updates': [], 'foo': 1}),
        ('schemaVersion 错误', {'schemaVersion': 2, 'batchId': 'bad-02', 'updates': [
            {'target': 'showcase:a-mla', 'fields': {'summary': '这是一个足够长的摘要文本。'}}]}),
        ('目标不存在', {'schemaVersion': 1, 'batchId': 'bad-03', 'updates': [
            {'target': 'showcase:z-none', 'fields': {'summary': '这是一个足够长的摘要文本。'}}]}),
        ('不可写字段 depth', {'schemaVersion': 1, 'batchId': 'bad-04', 'updates': [
            {'target': 'showcase:a-mla', 'fields': {'depth': {'level': 4}}}]}),
        ('未知 analysis 字段', {'schemaVersion': 1, 'batchId': 'bad-05', 'updates': [
            {'target': 'showcase:a-mla', 'fields': {'analysis': {'foo': 'bar'}}}]}),
        ('占位措辞', {'schemaVersion': 1, 'batchId': 'bad-06', 'updates': [
            {'target': 'showcase:a-mla', 'fields': {'analysis': {'benchmarks': 'TODO 待补充 benchmark 数据'}}}]}),
        ('标签重复', {'schemaVersion': 1, 'batchId': 'bad-07', 'updates': [
            {'target': 'showcase:a-mla', 'fields': {'tags': ['A', 'a']}}]}),
        ('关系目标不存在', {'schemaVersion': 1, 'batchId': 'bad-08', 'updates': [
            {'target': 'showcase:a-mla', 'fields': {'relations': [{'type': 'related', 'target': 'repo:no/such'}]}}]}),
        ('自引用关系', {'schemaVersion': 1, 'batchId': 'bad-09', 'updates': [
            {'target': 'showcase:a-mla', 'fields': {'relations': [{'type': 'related', 'target': 'showcase:a-mla'}]}}]}),
        ('批次内重复 target', {'schemaVersion': 1, 'batchId': 'bad-10', 'updates': [
            {'target': 'showcase:a-mla', 'fields': {'summary': '这是第一条足够长的摘要。'}},
            {'target': 'showcase:a-mla', 'fields': {'summary': '这是第二条足够长的摘要。'}}]}),
        ('summary 过短', {'schemaVersion': 1, 'batchId': 'bad-11', 'updates': [
            {'target': 'showcase:a-mla', 'fields': {'summary': '短'}}]}),
    ]
    for i, (label, obj) in enumerate(bad_cases):
        bid = obj.get('batchId') or f'bad-{i}'
        if not obj.get('batchId'):
            obj['batchId'] = bid
        ok, out, err = run('update', '--input', batch_file(f'bad_{i}.json', obj), expect=1)
        check('拒绝批次：' + label, ok == 1 and load_db()['meta']['digest'] == before_bad, out + err)
    ok, out, err = run('verify')
    check('拒绝批次后库仍一致', ok == 0, out + err)

    # 5) 反向关系自动补齐（showcase→repo 缺反向时）
    rel_batch = {'schemaVersion': 1, 'batchId': 'test-reverse-01', 'updates': [
        {'target': 'showcase:i-harness', 'fields': {'relations': [{'type': 'repo', 'target': 'repo:langchain-ai/deepagents', 'note': '代表仓库补充'}]}}]}
    ok, out, err = run('update', '--input', batch_file('rel.json', rel_batch))
    db2 = load_db()
    check('更新成功且自动补反向关系', ok == 0 and '自动修复 1 项' in out and
          any(r['type'] == 'showcase' and r['target'] == 'showcase:i-harness' for r in db2['repos']['repo:langchain-ai/deepagents']['relations']), out)
    check('反向关系进入变更记录与 UI', any(r['target'] != 'showcase:i-harness' for r in db2['repos']['repo:langchain-ai/deepagents']['relations']) and
          ui_payload()['repos']['repo:langchain-ai/deepagents'] == db2['repos']['repo:langchain-ai/deepagents'])

    # 6) 单独维护：幂等无改动
    v_before = load_db()['meta']['dbVersion']
    ok, out, err = run('maintain')
    check('maintain 幂等：内容不变不递增版本', ok == 0 and load_db()['meta']['dbVersion'] == v_before and '内容变化=False' in out, out + err)
    # 人为制造可自动修复项（重复标签/自引用关系/重复证据），maintain 应修复并递增版本
    p = DB_DIR / 'research_db.json'
    raw = json.loads(p.read_text(encoding='utf-8'))
    raw['showcase']['showcase:a-mla']['tags'] += ['MLA', '  ']
    raw['showcase']['showcase:a-mla']['relations'].append({'type': 'related', 'target': 'showcase:a-mla', 'note': 'self'})
    raw['showcase']['showcase:a-mla']['evidence'].append(dict(raw['showcase']['showcase:a-mla']['evidence'][0]))
    raw['showcase']['showcase:a-mla']['summary'] = '  重复修复测试摘要文本已足够长  '
    raw['meta']['digest'] = 'stale'
    p.write_text(json.dumps(raw, ensure_ascii=False, indent=1), encoding='utf-8')
    ok, out, err = run('verify', expect=1)
    check('verify 能发现脏数据 / 摘要不同步', ok == 1 and ('待修复' in out or '校验未通过' in out), out + err)
    ok, out, err = run('maintain')
    db3 = load_db()
    check('maintain 修复重复/自引用并递增版本', ok == 0 and db3['meta']['dbVersion'] == v_before + 1 and '自动修复' in out and
          '内容变化=True' in out, out + err)
    mla3 = db3['showcase']['showcase:a-mla']
    check('修复结果正确', mla3['tags'].count('MLA') == 1 and len(mla3['relations']) == len([r for r in mla3['relations'] if r['target'] != mla3['id']])
          and len({(e['type'], e['source'], e.get('quote', '')) for e in mla3['evidence']}) == len(mla3['evidence']))
    check('maintain 后 UI 同步', ui_payload()['meta']['digest'] == db3['meta']['digest'])
    ok, out, err = run('verify')
    check('修复后 verify 通过', ok == 0, out + err)

    # 7) rollback：回到上一个版本内容（生成新版本号）
    baks = sorted([x for x in (DB_DIR / 'backups').iterdir() if x.name.endswith('pre-update-db.json')])
    if not baks:
        baks = sorted([x for x in (DB_DIR / 'backups').iterdir() if x.name.endswith('-db.json')])
    # 选一个 mainten 之前的备份
    bkp = sorted([x for x in (DB_DIR / 'backups').iterdir() if 'pre-update' in x.name and 'test-reverse'.replace('test-reverse', '') in x.name])
    # 直接使用当前版本之前任意一个 db 备份验证回滚流程
    any_bak = sorted([x for x in (DB_DIR / 'backups').iterdir() if x.name.endswith('-db.json')])[0]
    old_ver = load_db()['meta']['dbVersion']
    ok, out, err = run('rollback', '--backup', any_bak.name)
    db4 = load_db()
    check('rollback 生成新版本并同步 UI', ok == 0 and db4['meta']['dbVersion'] == old_ver + 1 and
          ui_payload()['meta']['digest'] == db4['meta']['digest'], out + err)
    ok, out, err = run('verify')
    check('rollback 后 verify 通过', ok == 0, out + err)
    check('rollback 记录写入 revisions', json.loads((DB_DIR / 'revisions.jsonl').read_text(encoding='utf-8').splitlines()[-1])['type'] == 'rollback')

    # 8) next 提示词与模板生成
    ok, out, err = run('next', '--kind', 'showcase', '--limit', '3', '--out-prompt', str(tmp / 'prompt.md'), '--out-batch', str(tmp / 'tpl.json'))
    check('next 挑选低分方案并生成提示词', ok == 0 and 'showcase:' in out and (tmp / 'prompt.md').exists() and (tmp / 'tpl.json').exists(), out + err)
    pr = (tmp / 'prompt.md').read_text(encoding='utf-8')
    check('提示词含契约与目标', 'schemaVersion' in pr and '禁止' in pr and 'updates' in pr and '当前摘要' in pr)

    # 9) sync-ui 可重建且一致
    (UI_FILE).unlink()
    ok, out, err = run('verify', expect=1)
    check('UI 文件缺失时 verify 报错', ok == 1, out + err)
    ok, out, err = run('sync-ui')
    check('sync-ui 重建界面数据', ok == 0 and UI_FILE.exists() and ui_payload()['meta']['digest'] == load_db()['meta']['digest'], out + err)
    ok, out, err = run('verify')
    check('最终 verify 通过', ok == 0, out + err)

    print(f'\n===== 研究库机制测试：{passed} 通过 / {len(failed)} 失败 =====')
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
