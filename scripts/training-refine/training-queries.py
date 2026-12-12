#!/usr/bin/env python3
"""Training search-demand snapshot for the daily training runs (CLAUDE.md §96, owner 2026-12-12).

The daily training run is a cloud session without the Search Console key, so the Monday money-keyword run (on the
owner's Mac, where the key is) also runs this script and commits its output. The daily run reads the newest file in
reports/training-queries/ to pick and extend training guide topics.

  python3 scripts/training-refine/training-queries.py     # writes reports/training-queries/<date>.json and .md

Pulls (90 final days): GSC query x page worldwide and USA (USA rows are anonymisation-limited: shape only, §31.2),
GA4 organic landing pages with key events. Keeps training-shaped queries, sums trailing-slash variants (§21.8) and
sorts client-side (§23.2). Needs scripts/gsc-service-account.json (gitignored; never commit or print it).
"""
import datetime as dt, importlib.util, json, os, re
from collections import defaultdict

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
spec = importlib.util.spec_from_file_location('trends', os.path.join(ROOT, 'scripts', 'seo-trends-pull.py'))
T = importlib.util.module_from_spec(spec); spec.loader.exec_module(T)

TRAINING = re.compile(r'train|course|class|school|certif|exam|practical|simulat|virtual|\bvr\b|level ?(1|2|3|i|ii|iii)\b|'
                      r'snt|cp-?189|cp-?105|written practice|ojt|on.the.job|experience hours|recert|vision|jaeger|instructor|'
                      r'curriculum|lms|nas ?410|en ?4179|iso ?9712|asnt|near me|learn|become|career', re.I)
PROMPT = re.compile(r'^(draft|write|map|create|list|compare|summari[sz]e|explain|act as)\b', re.I)
TRAINING_PAGE = re.compile(r'^/(training|ndt-training|training-guides|ndt-level|asnt|[a-z]+-level-[123]|[a-z-]+-training|practical-ndt|ndt-practice-tests|snt-tc-1a)')


def main():
    tok = T.P.token()
    end = dt.date.today() - dt.timedelta(days=3)
    start = end - dt.timedelta(days=89)
    out = {'pulled': str(dt.date.today()), 'window': [str(start), str(end)]}
    for scope, country in (('world', None), ('usa', 'usa')):
        rows = T.gsc(tok, start, end, ['query', 'page'], country)
        q = defaultdict(lambda: {'i': 0, 'c': 0, 'pw': 0.0, 'pages': defaultdict(float)})
        for r in rows:
            query = r['query']
            if not TRAINING.search(query) or PROMPT.search(query) or len(query.split()) >= 12:
                continue
            page = T.norm(r['page'])
            e = q[query]; e['i'] += r['impressions']; e['c'] += r['clicks']; e['pw'] += r['position'] * r['impressions']
            e['pages'][page] += r['impressions']
        items = []
        for query, e in q.items():
            if e['i'] < 5:
                continue
            top = sorted(e['pages'].items(), key=lambda x: -x[1])
            items.append({'q': query, 'i': e['i'], 'c': e['c'], 'pos': round(e['pw'] / e['i'], 1), 'pages': len(top),
                          'top_page': top[0][0], 'top_is_training': bool(TRAINING_PAGE.match(top[0][0]))})
        items.sort(key=lambda x: -x['i'])
        out[scope] = items[:600]
        out[f'{scope}_gaps'] = [x for x in items if x['pos'] > 15 or not x['top_is_training'] or x['pages'] >= 4][:200]
    ga = T.ga4(tok, start, end, ['landingPage', 'sessionDefaultChannelGroup'], ['sessions', 'engagedSessions', 'keyEvents'])
    land = defaultdict(lambda: [0, 0, 0])
    for r in ga:
        if r['sessionDefaultChannelGroup'] != 'Organic Search':
            continue
        p = T.norm(r['landingPage'])
        if TRAINING_PAGE.match(p):
            v = land[p]; v[0] += r['sessions']; v[1] += r['engagedSessions']; v[2] += r['keyEvents']
    out['ga4_training_landing'] = sorted([{'page': p, 'sessions': v[0], 'engaged': v[1], 'key_events': v[2]} for p, v in land.items()],
                                         key=lambda x: -x['sessions'])[:150]
    d = os.path.join(ROOT, 'reports', 'training-queries'); os.makedirs(d, exist_ok=True)
    base = os.path.join(d, out['pulled'])
    json.dump(out, open(base + '.json', 'w'), indent=1)
    lines = [f"# Training search demand {out['pulled']} (90 days {out['window'][0]} to {out['window'][1]})", '',
             '## Biggest gaps, USA shape (position >15, not landing on a training page, or split over 4+ pages)', '',
             '| Query | Impr | Clicks | Pos | Pages | Top page |', '|---|---:|---:|---:|---:|---|']
    lines += [f"| {x['q']} | {x['i']} | {x['c']} | {x['pos']} | {x['pages']} | {x['top_page']} |" for x in out['usa_gaps'][:60]]
    lines += ['', '## Organic training landing pages (GA4)', '', '| Page | Sessions | Engaged | Key events |', '|---|---:|---:|---:|']
    lines += [f"| {x['page']} | {int(x['sessions'])} | {int(x['engaged'])} | {int(x['key_events'])} |" for x in out['ga4_training_landing'][:40]]
    open(base + '.md', 'w').write('\n'.join(lines) + '\n')
    print('wrote', base + '.json', base + '.md')


if __name__ == '__main__':
    main()
