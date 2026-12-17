# -*- coding: utf-8 -*-
"""_rag_field_sweep.py 清洗与进度逻辑自测（临时目录，不触碰正式库）。"""
import argparse
import json
import sys
import tempfile
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
import _rag_field_sweep as fs  # noqa: E402

PASS = []
FAIL = []


def ok(name, cond, detail=None):
    (PASS if cond else FAIL).append((name, detail))


def main():
    with tempfile.TemporaryDirectory() as td:
        args = argparse.Namespace(
            out_dir=td, fields=','.join(fs.DEFAULT_FIELDS), group_size=2, workers=2,
            rag_top=3, max_tokens=12000, llm_timeout=60, retries=1, max_retry=2,
            limit_targets=0, stop_after_rounds=0, apply=False)
        sw = fs.Sweep(args)
        ok('unit key', fs.unit_key('repo:a/b', 'problem') == 'repo:a/b::problem')

        # 构造一个本地来源文件，供 evidence.quote 回查
        tmp_src = Path(td) / 'source.md'
        tmp_src.write_text('本项目提供可复现的基准测试与性能数据，吞吐提升约 2 倍。\n', encoding='utf-8')
        src_label = str(tmp_src)
        raw = json.dumps({
            'schemaVersion': 1,
            'batchId': 'test-clean',
            'updates': [
                {'target': 'repo:a/b', 'fields': {
                    'summary': '不应写入的摘要', 'tags': ['不应写入'],
                    'analysis': {
                        'problem': '  这是一段足够长的、基于片段的问题陈述，用于验证标量字段清洗逻辑。 ',
                        'benchmarks': '未获得公开基准数据',  # 应剔除
                        'not_a_gap': '不应写入',
                        'scenarios': ['适用于需要长上下文的开发者助手场景', '适用于批量代码审查与回归分析'],
                    },
                    'evidence': [
                        {'type': 'doc', 'source': src_label, 'quote': '吞吐提升约 2 倍', 'note': '本地原文'},
                        {'type': 'doc', 'source': 'https://example.com/a', 'quote': '外部链接'},
                        {'type': 'doc', 'source': src_label, 'quote': '不存在的引文'},
                        {'type': 'doc', 'source': src_label, 'quote': '吞吐'},
                    ],
                    'relations': [{'type': 'repo', 'target': 'repo:x/y'}],
                }},
                {'target': 'repo:not/in/group', 'fields': {'analysis': {'problem': '不应处理'}}},
            ],
        }, ensure_ascii=False)

        remaining = {'repo:a/b': ['problem', 'benchmarks', 'scenarios', 'evidence']}
        db = {'repos': {'repo:a/b': {}}}
        ups, success, dropped = sw.clean_group(raw, ['repo:a/b'], remaining, db)
        ok('one valid update returned', len(ups) == 1, ups)
        if ups:
            f = ups[0]['fields']
            ok('summary/tags dropped', 'summary' not in f and 'tags' not in f, sorted(f))
            ok('relations dropped', 'relations' not in f, sorted(f))
            a = f.get('analysis') or {}
            ok('gap scalar kept and stripped', 'problem' in a and a['problem'].startswith('这是一段足够长'), a.get('problem'))
            ok('non-answer benchmark dropped', 'benchmarks' not in a, sorted(a))
            ok('non-gap analysis dropped', 'not_a_gap' not in a, sorted(a))
            ok('gap list kept', len(a.get('scenarios') or []) == 2, a.get('scenarios'))
            ev = f.get('evidence') or []
            ok('only verified local evidence kept', len(ev) == 1 and ev[0]['quote'] == '吞吐提升约 2 倍', ev)
        ok('success fields tracked', set(success.get('repo:a/b') or []) == {'problem', 'scenarios', 'evidence'}, success)
        reasons = [d.get('reason') for d in dropped]
        ok('drop reasons include invalid evidence',
           'http-evidence' in reasons and 'quote-not-in-source' in reasons and 'quote-too-short' in reasons, reasons)

        # 空更新与解析失败
        ups2, succ2, dr2 = sw.clean_group('不是 JSON', ['repo:a/b'], remaining, db)
        ok('parse failure safe', ups2 == [] and succ2 == {} and dr2[0]['reason'] == 'parse-failed', dr2)

    for n, d in PASS:
        print('PASS', n, ('' if d is None else ':: ' + json.dumps(d, ensure_ascii=False)[:200]))
    for n, d in FAIL:
        print('FAIL', n, ('' if d is None else ':: ' + json.dumps(d, ensure_ascii=False)[:200]))
    print(f'SUMMARY pass={len(PASS)} fail={len(FAIL)}')
    return 2 if FAIL else 0


if __name__ == '__main__':
    sys.exit(main())
