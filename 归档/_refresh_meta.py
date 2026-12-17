# -*- coding: utf-8 -*-
"""内容保鲜：刷新仓库元数据（stars / archived / pushed_at / license）并输出「过期度报表」。

用法：
  python 归档/_refresh_meta.py                         # 离线：基于本地研究库与 _env_final.json 生成报表
  python 归档/_refresh_meta.py --fetch --limit 200     # 调 GitHub API 刷新（需 GH_TOKEN / GITHUB_TOKEN）
  python 归档/_refresh_meta.py --apply                 # 把已抓取结果经受控路径写回研究库（备份 + 维护 + 留痕 + UI 同步 + 校验）

受控写回复用 归档/research_db.py 自身的函数：backup_files → 变更 repoMeta → run_maintenance →
finalize_meta → write_db → materialize_ui → check_ui_sync → append_revision / append_changelog。
不直接手改 research_db.json；每次写回生成独立批次号与修订记录，保留 digest 链。
"""
import argparse
import json
import os
import sys
import time
import urllib.request
from datetime import datetime, timedelta, timezone
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent
DB_DIR = HERE / '项目研究库'
REPORTS_DIR = DB_DIR / 'reports'
MAINT_DIR = DB_DIR / 'maintenance'
CACHE_FILE = MAINT_DIR / 'meta_refresh_cache.json'
ENV_FILE = HERE / '_env_final.json'

sys.path.insert(0, str(HERE))
import research_db as rdb  # noqa: E402

try:
    sys.stdout.reconfigure(encoding='utf-8')
    sys.stderr.reconfigure(encoding='utf-8')
except Exception:
    pass


def now_iso():
    return datetime.now(timezone.utc).isoformat(timespec='seconds').replace('+00:00', 'Z')


def load_cache():
    if CACHE_FILE.exists():
        try:
            return json.loads(CACHE_FILE.read_text(encoding='utf-8'))
        except Exception:
            pass
    return {'fetchedAt': None, 'repos': {}}


def save_cache(cache):
    MAINT_DIR.mkdir(parents=True, exist_ok=True)
    CACHE_FILE.write_text(json.dumps(cache, ensure_ascii=False, indent=2), encoding='utf-8', newline='\n')


def load_env_inventory():
    if not ENV_FILE.exists():
        return {}
    try:
        arr = json.loads(ENV_FILE.read_text(encoding='utf-8'))
    except Exception:
        return {}
    return {str(x.get('repo') or '').lower(): x for x in arr if isinstance(x, dict) and x.get('repo')}


def github_get(repo, token, timeout=15):
    req = urllib.request.Request('https://api.github.com/repos/' + repo, headers={
        'Accept': 'application/vnd.github+json',
        'User-Agent': 'ai-oss-refresh-meta/1.0',
        'Authorization': 'Bearer ' + token,
    })
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return json.loads(r.read().decode('utf-8'))


def cmd_fetch(args):
    token = os.environ.get('GH_TOKEN') or os.environ.get('GITHUB_TOKEN') or ''
    if not token:
        print('✗ 缺少 GH_TOKEN / GITHUB_TOKEN，无法调用 GitHub API（未认证速率 60/h，不足以批量刷新）')
        return 2
    db = rdb.load_db()
    repos = sorted((db.get('repos') or {}).keys())
    cache = load_cache()
    done = 0
    for rid in repos:
        if args.limit and done >= args.limit:
            break
        rec = db['repos'][rid]
        rm = rec.get('repoMeta') or {}
        repo = str(rm.get('repo') or rm.get('key') or '').strip()
        if not repo or '/' not in repo:
            continue
        try:
            data = github_get(repo, token)
        except Exception as e:
            print(f'  ! {repo}: {e}')
            time.sleep(0.4)
            continue
        cache['repos'][rid] = {
            'repo': repo,
            'stars': int(data.get('stargazers_count') or 0),
            'archived': bool(data.get('archived')),
            'pushedAt': data.get('pushed_at') or rm.get('pushedAt'),
            'license': ((data.get('license') or {}).get('spdx_id') or '') if isinstance(data.get('license'), dict) else '',
            'checkedAt': now_iso(),
        }
        done += 1
        if done % 20 == 0:
            save_cache(cache)
            print(f'  … 已刷新 {done} 个仓库')
        time.sleep(0.08)
    cache['fetchedAt'] = now_iso()
    save_cache(cache)
    print(f'✓ 已抓取 {done} 个仓库元数据 → {CACHE_FILE.relative_to(ROOT)}')
    return 0


def analyze(db, cache, env):
    stale_cut = (datetime.now(timezone.utc) - timedelta(days=90)).isoformat(timespec='seconds').replace('+00:00', 'Z')
    out = {'stale': [], 'archived': [], 'starDrop': [], 'licenseChange': [], 'checked': 0}
    fresh_map = (cache or {}).get('repos') or {}
    for rid, rec in sorted((db.get('repos') or {}).items()):
        rm = rec.get('repoMeta') or {}
        repo = str(rm.get('repo') or rm.get('key') or '')
        pushed = str(rm.get('pushedAt') or '')
        stars = rm.get('stars') or {}
        lic = str(rm.get('license') or '')
        fr = fresh_map.get(rid)
        if fr:
            out['checked'] += 1
            if fr.get('checkedAt') and fr['checkedAt'] < stale_cut:
                out['stale'].append((rid, repo, f"刷新于 {fr['checkedAt']}"))
            if fr.get('stars') is not None and stars.get('recorded') and fr['stars'] < stars['recorded'] * 0.9:
                out['starDrop'].append((rid, repo, f"{stars['recorded']} → {fr['stars']}"))
            if fr.get('license') and lic and fr['license'].upper() != lic.upper():
                out['licenseChange'].append((rid, repo, f'{lic} → {fr["license"]}'))
            if fr.get('archived') and not rm.get('archived'):
                out['archived'].append((rid, repo, '新发现上游归档'))
        else:
            if pushed and pushed < stale_cut:
                out['stale'].append((rid, repo, f'pushedAt {pushed[:10]} 早于 90 天'))
            if rm.get('archived'):
                out['archived'].append((rid, repo, '已归档'))
            if stars.get('recorded') and stars.get('fresh') is not None and stars['fresh'] < stars['recorded'] * 0.9:
                out['starDrop'].append((rid, repo, f"recorded {stars['recorded']} → fresh {stars['fresh']}"))
        env_row = env.get(repo.lower()) if repo else None
        if env_row:
            env_lic = str(env_row.get('license') or '')
            if env_lic and lic and env_lic.upper() != lic.upper():
                out['licenseChange'].append((rid, repo, f'库 {lic} ≠ 环境清单 {env_lic}'))
            if env_row.get('archived') and not rm.get('archived'):
                out['archived'].append((rid, repo, '环境清单显示已归档'))
    # 去重
    for k in ('stale', 'archived', 'starDrop', 'licenseChange'):
        seen, uniq = set(), []
        for item in out[k]:
            if item[0] in seen:
                continue
            seen.add(item[0])
            uniq.append(item)
        out[k] = uniq
    return out


def write_report(db, cache, rep):
    REPORTS_DIR.mkdir(parents=True, exist_ok=True)
    day = datetime.now(timezone.utc).strftime('%Y-%m-%d')
    f = REPORTS_DIR / f'refresh_meta_{day}.md'
    meta = db.get('meta') or {}
    lines = [f'# 内容保鲜 · 仓库元数据过期度报表（{day}）', '',
             f'- 生成时间：{now_iso()}',
             f'- 研究库：v{meta.get("dbVersion")} · digest {str(meta.get("digest") or "")[:16]}… · 仓库 {len(db.get("repos") or {})} 个',
             f'- 本次已抓取刷新：{rep["checked"]} 个（缓存 {((cache or {}).get("fetchedAt") or "—")}）', '']
    def section(title, items, hint):
        lines.append(f'## {title}（{len(items)}）')
        lines.append('')
        if not items:
            lines.append('_无_')
        else:
            lines.append('| 档案 | 仓库 | 说明 |')
            lines.append('|---|---|---|')
            for rid, repo, why in items[:80]:
                lines.append(f'| `{rid}` | `{repo}` | {why} |')
            if len(items) > 80:
                lines.append(f'| … | 其余 {len(items) - 80} 条 | 见数据源 |')
        lines.append('')
        lines.append('> ' + hint)
        lines.append('')
    section('超过 90 天未刷新', rep['stale'], '运行 `python 归档/_refresh_meta.py --fetch --limit 200` 分批刷新（需 GH_TOKEN）。')
    section('已归档', rep['archived'], '归档仓库不再活跃，选型时降权；可在下一轮内容更新中调整标签或迁移代表仓库。')
    section('star 显著下降（>10%）', rep['starDrop'], '关注热度回落原因，复核是否仍为推荐方案。')
    section('license 变化 / 不一致', rep['licenseChange'], '许可变化影响商用可行性，需在证据链中更新 license 证据。')
    f.write_text('\n'.join(lines) + '\n', encoding='utf-8', newline='\n')
    return f


def cmd_apply(args):
    cache = load_cache()
    fresh_map = cache.get('repos') or {}
    if not fresh_map:
        print('✗ 没有可应用的刷新结果，请先运行 --fetch')
        return 1
    db = rdb.load_db()
    prev_digest = (db.get('meta') or {}).get('digest')
    new_ver = int((db.get('meta') or {}).get('dbVersion') or 1) + 1
    ts = now_iso()
    bid = 'meta-refresh-' + datetime.now(timezone.utc).strftime('%Y%m%d%H%M%S')
    changed = []
    for rid, fr in fresh_map.items():
        rec = (db.get('repos') or {}).get(rid)
        if not rec:
            continue
        rm = rec.setdefault('repoMeta', {})
        paths = []
        stars = rm.setdefault('stars', {}) if isinstance(rm.get('stars'), dict) else {}
        if fr.get('stars') is not None and stars.get('fresh') != fr['stars']:
            stars['fresh'] = fr['stars']
            paths.append('repoMeta.stars.fresh')
        if fr.get('pushedAt') and rm.get('pushedAt') != fr['pushedAt']:
            rm['pushedAt'] = fr['pushedAt']
            paths.append('repoMeta.pushedAt')
        if fr.get('archived') is not None and bool(rm.get('archived')) != bool(fr['archived']):
            rm['archived'] = bool(fr['archived'])
            paths.append('repoMeta.archived')
        if fr.get('license') and rm.get('license') != fr['license']:
            rm['license'] = fr['license']
            paths.append('repoMeta.license')
        if paths:
            rm['stars'] = stars
            changed.append({'id': rid, 'name': rec.get('name'), 'changedPaths': paths})
    if not changed:
        print('✓ 刷新结果与库内一致，无需写回')
        return 0
    db['meta']['dbVersion'] = new_ver
    db['meta']['updatedAt'] = ts
    db['meta']['lastBatchId'] = bid
    report = rdb.run_maintenance(db, source='refresh-meta', batch_id=bid)
    rfile = rdb.write_maintenance_report(report, prefix=f'maintenance-v{new_ver}', batch_id=bid)
    report['reportFile'] = rfile
    rdb.finalize_meta(db, report, rfile)
    db['meta']['digest'] = rdb.db_digest(db)
    db['meta']['ui'] = {'file': '管理平台/public/research-projects-data.js',
                        'syncedDbVersion': new_ver, 'syncedDigest': db['meta']['digest'], 'syncedAt': ts}
    rdb.backup_files(f'v{new_ver - 1}-pre-meta-refresh')
    rdb.write_db(db)
    rdb.materialize_ui(db)
    ok, issues = rdb.check_ui_sync(db)
    if not ok:
        print('✗ 界面数据同步校验失败：' + '；'.join(issues))
        return 1
    rev = {
        'ts': ts, 'type': 'refresh-meta', 'dbVersion': new_ver, 'batchId': bid,
        'actor': 'pipeline', 'note': 'GitHub API 元数据刷新（stars / archived / pushedAt / license）',
        'digestBefore': prev_digest, 'digest': db['meta']['digest'], 'targets': changed,
        'maintenance': {'errors': 0, 'warnings': len(report.get('warnings') or []), 'fixed': report.get('fixedCount', 0), 'report': rfile},
    }
    rdb.append_revision(rev)
    rdb.append_changelog('refresh-meta', rev, db)
    print(f'✓ 元数据刷新写回完成：v{new_ver} · 批次 {bid} · 更新 {len(changed)} 条档案（备份与修订已留痕）')
    return 0


def main():
    ap = argparse.ArgumentParser(description='仓库元数据保鲜与过期度报表')
    ap.add_argument('--fetch', action='store_true', help='调用 GitHub API 刷新元数据（需 GH_TOKEN）')
    ap.add_argument('--limit', type=int, default=0, help='本次最多刷新仓库数（0=全部）')
    ap.add_argument('--apply', action='store_true', help='把缓存中的刷新结果经受控路径写回研究库')
    args = ap.parse_args()
    if args.fetch:
        return cmd_fetch(args)
    if args.apply:
        return cmd_apply(args)
    db = rdb.load_db()
    cache = load_cache()
    env = load_env_inventory()
    rep = analyze(db, cache, env)
    f = write_report(db, cache, rep)
    print(f'✓ 过期度报表：{f.relative_to(ROOT)}')
    print(f'  超过 90 天未刷新 {len(rep["stale"])} · 已归档 {len(rep["archived"])} · star 显著下降 {len(rep["starDrop"])} · license 变化 {len(rep["licenseChange"])}')
    return 0


if __name__ == '__main__':
    sys.exit(main())
