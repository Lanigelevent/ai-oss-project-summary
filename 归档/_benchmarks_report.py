# -*- coding: utf-8 -*-
"""benchmarks 缺口专项：盘点 analysis.benchmarks 缺失的仓库，按「是否有可定位证据」分类，
导出可核实候选清单并（可选）生成定向提示词。

用法：
  python 归档/_benchmarks_report.py                    # 生成专项报告 + 候选清单
  python 归档/_benchmarks_report.py --gen-prompt 10    # 额外调用 research_db.py next --focus benchmarks 生成提示词

原则：只有 evidence 中存在可定位的原文引用（quote）且含评测/数字口径的条目才进入候选；
仍无证据的按原因分类保留缺口，不补造。
"""
import argparse
import json
import re
import subprocess
import sys
from datetime import datetime, timezone
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent
DB_DIR = HERE / '项目研究库'
REPORTS_DIR = DB_DIR / 'reports'
INBOX_DIR = DB_DIR / 'inbox'

sys.path.insert(0, str(HERE))
import research_db as rdb  # noqa: E402

try:
    sys.stdout.reconfigure(encoding='utf-8')
    sys.stderr.reconfigure(encoding='utf-8')
except Exception:
    pass

BENCH_RE = re.compile(r'(benchmark|swe-?bench|mmlu|gpqa|humaneval|mbpp|aime|livecodebench|arc-?agi|hal|'
                      r'准确率|得分|指标|吞吐|延迟|tokens?/s|tps|latency|throughput|score|accuracy|%|倍|x\s*\d)', re.I)
DOC_LIKE_RE = re.compile(r'(awesome|curated list|list of|清单|汇总|导航|资源合集|prompt|提示词|template|模板|教程|tutorial|课程|course|book|书籍)', re.I)


def main():
    ap = argparse.ArgumentParser(description='benchmarks 缺口专项报告')
    ap.add_argument('--gen-prompt', type=int, default=0, help='生成 N 条定向提示词（research_db.py next --focus benchmarks）')
    args = ap.parse_args()

    db = rdb.load_db()
    repos = db.get('repos') or {}
    gap, candidates, reasons = [], [], {'无评测类证据': [], '文档/清单/提示词类无基准': [], '仅有占位/泛化证据': []}
    for rid, rec in sorted(repos.items()):
        d = rec.get('depth') or {}
        if 'benchmarks' not in (d.get('gaps') or []):
            continue
        gap.append(rid)
        rm = rec.get('repoMeta') or {}
        text = ' '.join([str(rec.get('summary') or ''), str(rm.get('repo') or ''), ' '.join(rec.get('tags') or [])])
        bench_ev = []
        for ev in (rec.get('evidence') or []):
            q = str(ev.get('quote') or '')
            if q and BENCH_RE.search(q):
                bench_ev.append({'type': ev.get('type'), 'source': ev.get('source'), 'quote': q[:400], 'note': ev.get('note') or ''})
        if bench_ev:
            candidates.append({'id': rid, 'name': rec.get('name'), 'repo': rm.get('repo') or rm.get('key') or '',
                               'evidence': bench_ev[:3], 'summary': str(rec.get('summary') or '')[:160]})
        elif DOC_LIKE_RE.search(text):
            reasons['文档/清单/提示词类无基准'].append(rid)
        elif any(ev.get('quote') for ev in (rec.get('evidence') or [])):
            reasons['仅有占位/泛化证据'].append(rid)
        else:
            reasons['无评测类证据'].append(rid)

    day = datetime.now(timezone.utc).strftime('%Y-%m-%d')
    REPORTS_DIR.mkdir(parents=True, exist_ok=True)
    INBOX_DIR.mkdir(parents=True, exist_ok=True)
    cand_file = INBOX_DIR / f'benchmarks_candidates_{day}.json'
    cand_file.write_text(json.dumps({'generatedAt': datetime.now(timezone.utc).isoformat(), 'count': len(candidates), 'items': candidates}, ensure_ascii=False, indent=2), encoding='utf-8', newline='\n')

    lines = [f'# benchmarks 缺口专项报告（{day}）', '',
             f'- 研究库：v{(db.get("meta") or {}).get("dbVersion")} · digest {str((db.get("meta") or {}).get("digest") or "")[:16]}…',
             f'- 缺口总数（`analysis.benchmarks` 缺失）：**{len(gap)}**',
             f'- 可核实候选（存在含评测/数字口径的原文引用）：**{len(candidates)}**（清单：`{cand_file.relative_to(ROOT)}`）',
             f'- 仍缺（本轮未补造）：**{len(gap) - len(candidates)}**',
             f'- 本轮实际补齐：**0**（未调用大模型核校；候选需按定向提示词逐条核对 quote 可定位后经 `research_db.py update` 合入）', '',
             '## 原因分类（仍缺）', '']
    for k, v in reasons.items():
        lines.append(f'- {k}：{len(v)}')
    lines += ['', '## 候选（前 40 条）', '']
    if candidates:
        lines += ['| 档案 | 仓库 | 证据摘录 |', '|---|---|---|']
        for c in candidates[:40]:
            q = c['evidence'][0]['quote'].replace('|', '／').replace('\n', ' ')[:100]
            lines.append(f"| `{c['id']}` | `{c['repo']}` | {q} |")
        if len(candidates) > 40:
            lines.append(f'| … | 其余 {len(candidates) - 40} 条 | 见候选清单 JSON |')
    else:
        lines.append('_无_')
    lines += ['', '## 下一步', '',
              '```bash',
              'python 归档/research_db.py next --focus benchmarks --kind repo --limit 10 --out-prompt 归档/项目研究库/inbox/bench_prompt.md',
              '# 模型按提示词产出批次 JSON（benchmarks 必须引用上方片段中的可定位数字）后：',
              'python 归档/research_db.py update --input 归档/项目研究库/inbox/batch_benchmarks.json',
              'python 归档/research_db.py verify --strict',
              '```', '']
    rep = REPORTS_DIR / f'benchmarks_gap_{day}.md'
    rep.write_text('\n'.join(lines), encoding='utf-8', newline='\n')
    print(f'✓ benchmarks 专项报告：{rep.relative_to(ROOT)}')
    print(f'  缺口 {len(gap)} · 可核实候选 {len(candidates)} · 仍缺 {len(gap) - len(candidates)} · 本轮补齐 0')

    if args.gen_prompt > 0:
        out = INBOX_DIR / f'bench_prompt_{day}.md'
        cmd = [sys.executable, str(HERE / 'research_db.py'), 'next', '--focus', 'benchmarks', '--kind', 'repo',
               '--limit', str(args.gen_prompt), '--out-prompt', str(out)]
        r = subprocess.run(cmd, cwd=str(ROOT))
        print(f'  定向提示词：{out.relative_to(ROOT)}（exit={r.returncode}）')
    return 0


if __name__ == '__main__':
    sys.exit(main())
