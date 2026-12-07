#!/usr/bin/env python3
"""Money-keyword report (CLAUDE.md §93, owner 2026-12-07).

Owner: "position always under 5 and CTR always above 6". A site-wide average cannot reach that (pages already
ranking 1-5 averaged 2.26% CTR in the 28 days to 2026-12-04, and each new page adds deep impressions), so the
owner chose a fixed list of money keywords instead, reported every Monday. The list lives in keywords.json.

For each keyword, one GSC query filtered to that exact query, for the last 28 final days (A) and the 28 before (B),
worldwide and US (the US rows are anonymisation-limited: use them for shape, not totals, CLAUDE.md §31.2).

  python3 scripts/money-keywords/report.py            # writes reports/money-keywords/<date>.json and .md
  python3 scripts/money-keywords/report.py --print    # also prints the table

2026-12-07 (CTR plan, workstream 1): the report also carries a "clean CTR" block for the whole site, the numbers the
CTR plan is judged on instead of the raw site average: site CTR, page-one CTR (pages whose average position is 10 or
better), and named non-brand CTR with AI-agent prompt queries removed (12+ words, or starting "draft/write/map/…").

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


BRAND = ('atlantis', 'ndt connect', 'ndtconnect', 'ndt-connect')
PROMPT_START = ('draft ', 'write ', 'map ', 'create ', 'generate ', 'compare ', 'list ', 'summarize ', 'summarise ',
                'explain ', 'outline ', 'build ', 'prepare ', 'give me ', 'help me ')


def is_prompt(q):
    q = q.strip().lower()
    return len(q.split()) >= 12 or q.startswith(PROMPT_START)


def clean_ctr(tok, start, end):
    """Site-wide CTR figures the CTR plan is judged on (CLAUDE.md §92/§94)."""
    dates = T.gsc(tok, start, end, ['date'])
    site = T.tot(dates)
    pages = T.sum_pages(T.gsc(tok, start, end, ['page']))
    p1 = [v for v in pages.values() if v['pos'] is not None and v['pos'] <= 10]
    c1, i1 = sum(v['c'] for v in p1), sum(v['i'] for v in p1)
    queries = T.gsc(tok, start, end, ['query'])
    named = [r for r in queries if not any(b in r['query'].lower() for b in BRAND)]
    prompts = [r for r in named if is_prompt(r['query'])]
    nb = [r for r in named if not is_prompt(r['query'])]
    cn, inb = sum(r['clicks'] for r in nb), sum(r['impressions'] for r in nb)
    return {
        'site': site,
        'page_one': {'pages': len(p1), 'clicks': c1, 'impressions': i1, 'ctr': round(100 * c1 / i1, 2) if i1 else None,
                     'share_of_impressions': round(100 * i1 / site['impressions'], 1) if site['impressions'] else None},
        'non_brand_named': {'queries': len(nb), 'clicks': cn, 'impressions': inb, 'ctr': round(100 * cn / inb, 2) if inb else None},
        'ai_prompt_queries': {'queries': len(prompts), 'impressions': sum(r['impressions'] for r in prompts),
                              'clicks': sum(r['clicks'] for r in prompts)},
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
    out['clean_ctr'] = {lab: clean_ctr(tok, *W[lab]) for lab in ('A', 'B')}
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
    cc = out.get('clean_ctr')
    if cc:
        a, b = cc['A'], cc['B']
        lines += ['## Clean CTR (whole site)', '', '| Measure | This window | Previous | Plan target |', '|---|---|---|---|',
                  f"| Site CTR | {a['site']['ctr']}% ({a['site']['clicks']} clicks) | {b['site']['ctr']}% ({b['site']['clicks']} clicks) | 1.5% |",
                  f"| Page-one CTR (pages at position 10 or better) | {fmt(a['page_one']['ctr'], '%')} on {a['page_one']['share_of_impressions']}% of impressions | {fmt(b['page_one']['ctr'], '%')} on {b['page_one']['share_of_impressions']}% | 2.0% |",
                  f"| Named non-brand CTR (AI prompts removed) | {fmt(a['non_brand_named']['ctr'], '%')} | {fmt(b['non_brand_named']['ctr'], '%')} | – |",
                  f"| AI-agent prompt queries (excluded) | {a['ai_prompt_queries']['queries']} queries, {a['ai_prompt_queries']['impressions']} impr, {a['ai_prompt_queries']['clicks']} clicks | {b['ai_prompt_queries']['queries']} queries | – |", '']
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
