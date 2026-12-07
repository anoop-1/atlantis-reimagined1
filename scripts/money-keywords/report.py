#!/usr/bin/env python3
"""Money-keyword report (CLAUDE.md §93, owner 2026-12-07).

Owner: "position always under 5 and CTR always above 6". A site-wide average cannot reach that (pages already
ranking 1-5 averaged 2.26% CTR in the 28 days to 2026-12-04, and each new page adds deep impressions), so the
owner chose a fixed list of money keywords instead, reported every Monday. The list lives in keywords.json.

For each keyword, one GSC query filtered to that exact query, for the last 28 final days (A) and the 28 before (B),
worldwide and US (the US rows are anonymisation-limited: use them for shape, not totals, CLAUDE.md §31.2).

  python3 scripts/money-keywords/report.py            # writes reports/money-keywords/<date>.json and .md
  python3 scripts/money-keywords/report.py --print    # also prints the table

Needs scripts/gsc-service-account.json (gitignored; never commit or print it).
"""
import datetime as dt, importlib.util, json, os, sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
spec = importlib.util.spec_from_file_location('trends', os.path.join(ROOT, 'scripts', 'seo-trends-pull.py'))
T = importlib.util.module_from_spec(spec); spec.loader.exec_module(T)


def query_rows(tok, start, end, kw, country=None):
    filters = [{'dimension': 'query', 'operator': 'equals', 'expression': kw}]
    if country:
        filters.append({'dimension': 'country', 'operator': 'equals', 'expression': country})
    q = {'startDate': str(start), 'endDate': str(end), 'dimensions': ['page'], 'rowLimit': 50, 'dataState': 'final',
         'dimensionFilterGroups': [{'filters': filters}]}
    rows = T.P.post(T.GSC_URL, tok, q).get('rows', [])
    return [{'page': T.norm(r['keys'][0]), 'clicks': r['clicks'], 'impressions': r['impressions'], 'position': r['position']} for r in rows]


def summary(rows, target):
    imp = sum(r['impressions'] for r in rows)
    clk = sum(r['clicks'] for r in rows)
    pos = sum(r['position'] * r['impressions'] for r in rows) / imp if imp else None
    t = [r for r in rows if r['page'] == target]
    top = max(rows, key=lambda r: r['impressions']) if rows else None
    best = min(rows, key=lambda r: r['position']) if rows else None
    return {
        'impressions': imp, 'clicks': clk, 'ctr': round(100 * clk / imp, 2) if imp else None,
        'position': round(pos, 1) if pos else None,
        'target_position': round(t[0]['position'], 1) if t else None,
        'target_impressions': t[0]['impressions'] if t else 0, 'target_clicks': t[0]['clicks'] if t else 0,
        'top_page': top['page'] if top else None, 'best_page': best['page'] if best else None,
        'best_position': round(best['position'], 1) if best else None, 'pages': len(rows),
    }


def status(s, goal, any_page=False):
    # any_page: local-intent keyword; Google shows the Atlantis city page nearest the searcher, so judge the best page.
    p = s['best_position'] if any_page else (s['target_position'] if s['target_position'] is not None else s['position'])
    if p is None:
        return 'no data'
    if any_page:
        ctr = s['ctr'] or 0
    else:
        ctr = 100 * s['target_clicks'] / s['target_impressions'] if s['target_impressions'] else (s['ctr'] or 0)
    if p <= goal['position'] and ctr >= goal['ctr']:
        return 'goal met'
    if p <= goal['position']:
        return 'top 5, CTR short'
    if p <= 10:
        return 'page one'
    if p <= 20:
        return 'page two'
    return 'deep'


def main():
    cfg = json.load(open(os.path.join(HERE, 'keywords.json')))
    goal = cfg['goal']
    os.chdir(ROOT)
    tok = T.P.token()
    W = T.windows()
    out = {'generated': str(dt.date.today()), 'windowA': [str(x) for x in W['A']], 'windowB': [str(x) for x in W['B']], 'goal': goal, 'rows': []}
    for k in cfg['keywords']:
        row = dict(k)
        for lab in ('A', 'B'):
            s, e = W[lab]
            row[lab] = summary(query_rows(tok, s, e, k['kw']), k['target'])
            row[f'{lab}_usa'] = summary(query_rows(tok, s, e, k['kw'], 'usa'), k['target'])
        row['status'] = status(row['A'], goal, k.get('any'))
        out['rows'].append(row)
    d = out['generated']
    os.makedirs(os.path.join(ROOT, 'reports', 'money-keywords'), exist_ok=True)
    json.dump(out, open(os.path.join(ROOT, 'reports', 'money-keywords', f'{d}.json'), 'w'), indent=1)
    md = render(out)
    open(os.path.join(ROOT, 'reports', 'money-keywords', f'{d}.md'), 'w').write(md)
    if '--print' in sys.argv:
        print(md)
    print(f"wrote reports/money-keywords/{d}.json and .md ({len(out['rows'])} keywords)")


def fmt(v, suf=''):
    return '–' if v is None else f'{v}{suf}'


def render(out):
    g = out['goal']
    rows = out['rows']
    counts = {}
    for r in rows:
        counts[r['status']] = counts.get(r['status'], 0) + 1
    lines = [f"# Money keywords — {out['generated']}", '',
             f"Window: {out['windowA'][0]} to {out['windowA'][1]} (previous: {out['windowB'][0]} to {out['windowB'][1]}). "
             f"Goal: position {g['position']} or better and CTR {g['ctr']}%+ on the target page.", '',
             'Status: ' + ', '.join(f'{k} {v}' for k, v in sorted(counts.items(), key=lambda kv: -kv[1])), '']
    groups = []
    for r in rows:
        if r['group'] not in groups:
            groups.append(r['group'])
    for grp in groups:
        lines += [f'## {grp}', '', '| Keyword | Target page | Target pos (prev) | Impr | Clicks | CTR | US pos | Ranking page if not target | Status |',
                  '|---|---|---|---|---|---|---|---|---|']
        for r in [x for x in rows if x['group'] == grp]:
            a, b, u = r['A'], r['B'], r['A_usa']
            other = a['top_page'] if a['top_page'] and a['top_page'] != r['target'] else ''
            tgt = 'best Atlantis page' if r.get('any') else r['target']
            tp, bp = (a['best_position'], b['best_position']) if r.get('any') else (a['target_position'], b['target_position'])
            lines.append(f"| {r['kw']} | {tgt} | {fmt(tp)} ({fmt(bp)}) | {a['impressions']} | {a['clicks']} | {fmt(a['ctr'], '%')} | {fmt(u['position'])} | {other} | {r['status']} |")
        lines.append('')
    return '\n'.join(lines)


if __name__ == '__main__':
    main()
