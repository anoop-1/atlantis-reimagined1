#!/usr/bin/env python3
"""
Weekly keyword discovery (owner, 2026-12-31): mine every Search Console query, find the ones not yet tracked,
map each to the page to improve or flag it as needing a new page, and add the strongest to keywords.json.

  python3 scripts/money-keywords/discover.py           # report only -> reports/keyword-discovery/<date>.{md,json}
  python3 scripts/money-keywords/discover.py --add 100 # also add up to 100 new keywords to keywords.json

Window: last 90 final days, query x page, all countries, plus the last 28 days to mark queries that are new this
month. Needs scripts/gsc-service-account.json (gitignored; never commit or print it).
"""
import datetime as dt, importlib.util, json, os, re, sys
from collections import defaultdict

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
spec = importlib.util.spec_from_file_location('trends', os.path.join(ROOT, 'scripts', 'seo-trends-pull.py'))
T = importlib.util.module_from_spec(spec); spec.loader.exec_module(T)

BRAND = re.compile(r'atlantis|ndt ?connect|site:')
PROMPT = re.compile(r'^(draft|write|map|create|generate|summari[sz]e|explain|outline|prepare|give me|help me|list|build|compare) ')
# Never a target: radiography as a service (owner: not offered anywhere), sanctioned markets, prices.
RT = re.compile(r'radiograph|\brt\b|x.?ray|gamma ray')
RT_OK = re.compile(r'training|course|certif|exam|level|standard|acceptance|code|procedure|simulator|guide|what is|interpretation|review|safety|salary')
SKIP = re.compile(r'russia|venezuela|iran\b|crack(ed)? (software|version)|torrent|pirat|price|pricing|\bfees?\b|cost\b|job|vacanc|hiring|resume')
OFF = re.compile(r'\bit consult|\bcfd\b|airflow|inventory audit|aerospace inventory|magnesium plate|^show me|^find |dnv certified|[?.]$')
MARITIME = re.compile(r'\bship|vessel hull|marine|maritime|\bport\b|dry ?dock|\bhull')

SEGMENTS = [
    ('Reporting software', r'report(ing)? (software|app|tool|system)|inspection report'),
    ('ERP and software', r'\berp\b|software|\bcrm\b|cmms|management system|tracking system|\bapp\b'),
    ('Digital twin', r'digital twin'),
    ('Practical NDT simulator', r'simulat|virtual|\bvr\b'),
    ('Level III consulting', r'consult|level (3|iii) (service|support)|written practice|procedure (writing|development|qualification)|audit'),
    ('Training and certification', r'train|course|class|certif|exam|school|level [123i]|career|salary|practice (test|question)|cwi|asnt|snt|pcn|cswip|9712'),
    ('Inspection services', r'inspection|testing (service|compan)|services|thickness|corrosion|tank|pipeline|weld'),
]
STOP = set('the a an of for in on to and or with is are what how does do vs versus near me best top 2025 2026 2027'.split())
US = re.compile(r'\b(usa|us|united states|texas|houston|california|louisiana|ohio|florida|michigan|indiana|illinois|new york|chicago|dallas|tulsa|denver|phoenix|seattle|pennsylvania|oklahoma|alabama|georgia)\b')
CA = re.compile(r'\b(canada|alberta|ontario|calgary|edmonton|toronto|vancouver|sarnia|fort mcmurray|quebec|montreal)\b')


def stem(w):
    for s in ('ing', 'ions', 'ion', 'es', 's'):
        if len(w) > len(s) + 3 and w.endswith(s):
            return w[:-len(s)]
    return w


def toks(s):
    return [stem(w) for w in re.findall(r'[a-z0-9]+', s.lower()) if w not in STOP]


def key(q):
    return ' '.join(sorted(set(toks(q))))


def segment(q):
    for name, rx in SEGMENTS:
        if re.search(rx, q):
            return name
    return 'Technical content'


def fit(q, page):
    """Share of the query's words that appear in the page path."""
    t = set(toks(q))
    return len(t & set(toks(page.replace('/', ' ').replace('-', ' ')))) / len(t) if t else 0


def main():
    add = int(sys.argv[sys.argv.index('--add') + 1]) if '--add' in sys.argv else 0
    tok = T.P.token()
    end = dt.date.today() - dt.timedelta(days=3)
    # A query still shown on a retired URL belongs to the page it redirects to.
    moved = {r['source']: r['destination'] for r in json.load(open(os.path.join(ROOT, 'vercel.json')))['redirects']}
    rows90 = T.gsc(tok, end - dt.timedelta(days=89), end, ['query', 'page'])
    older = {r['query'] for r in T.gsc(tok, end - dt.timedelta(days=117), end - dt.timedelta(days=28), ['query'])}
    kwfile = os.path.join(HERE, 'keywords.json')
    cfg = json.load(open(kwfile))
    tracked = {key(k['kw']) for k in cfg['keywords']}

    clusters = defaultdict(lambda: {'queries': defaultdict(int), 'pages': defaultdict(lambda: [0, 0, 0.0]), 'new': True})
    seen = dropped = 0
    for r in rows90:
        q = r['query'].lower().strip()
        seen += 1
        words = q.split()
        if BRAND.search(q) or len(words) > 9 or len(words) < 2 or PROMPT.search(q) or SKIP.search(q) or OFF.search(q) \
                or (RT.search(q) and not RT_OK.search(q)):
            dropped += 1
            continue
        c = clusters[key(q)]
        c['queries'][q] += r['impressions']
        if r['query'] in older:
            c['new'] = False
        path = re.sub(r'https?://[^/]+', '', r['page']).rstrip('/') or '/'
        p = c['pages'][moved.get(path, path)]
        p[0] += r['impressions']; p[1] += r['clicks']; p[2] += r['position'] * r['impressions']

    out = []
    for k, c in clusters.items():
        if not k or k in tracked:
            continue
        imp = sum(p[0] for p in c['pages'].values())
        if imp < 20:
            continue
        kw = max(c['queries'], key=c['queries'].get)
        page, (pimp, _, psum) = max(c['pages'].items(), key=lambda x: x[1][0])
        pos = sum(p[2] for p in c['pages'].values()) / imp
        best_fit = max(c['pages'], key=lambda x: (fit(kw, x), c['pages'][x][0]))
        f = fit(kw, best_fit)
        if f >= 0.6:
            action, target = 'improve', best_fit
        elif pimp and psum / pimp <= 15:
            action, target = 'improve', page
        else:
            action, target = 'new page', best_fit if f >= 0.6 else page
        region = 'US' if US.search(kw) else 'Canada' if CA.search(kw) else 'any'
        out.append({'kw': kw, 'segment': segment(kw), 'impressions': imp,
                    'clicks': sum(p[1] for p in c['pages'].values()), 'position': round(pos, 1),
                    'pages': len(c['pages']), 'action': action, 'target': target, 'new_this_month': c['new'],
                    'region': region, 'maritime': bool(MARITIME.search(kw)), 'variants': len(c['queries'])})
    # Winnable first: more impressions, nearer page one.
    out.sort(key=lambda x: -(x['impressions'] / (1 + max(x['position'] - 8, 0) / 12)))

    today = dt.date.today().isoformat()
    d = os.path.join(ROOT, 'reports', 'keyword-discovery'); os.makedirs(d, exist_ok=True)
    meta = {'generated': today, 'window_end': str(end), 'query_page_rows': seen, 'filtered_out': dropped,
            'untracked_clusters': len(out), 'new_this_month': sum(x['new_this_month'] for x in out)}
    json.dump({**meta, 'rows': out}, open(os.path.join(d, today + '.json'), 'w'), indent=1)
    md = [f'# Keyword discovery, {today}', '', f"{seen} query and page rows in 90 days to {end}. "
          f"{len(out)} untracked keyword groups with 20+ impressions, {meta['new_this_month']} new this month.", '']
    for seg in [s for s, _ in SEGMENTS] + ['Technical content']:
        rs = [x for x in out if x['segment'] == seg and not x['maritime']]
        if not rs:
            continue
        md += [f'## {seg} ({len(rs)})', '', '| Keyword | Impr | Pos | Action | Page | New |', '|---|---|---|---|---|---|']
        md += [f"| {x['kw']} | {x['impressions']} | {x['position']} | {x['action']} | {x['target']} | {'yes' if x['new_this_month'] else ''} |" for x in rs[:40]]
        md.append('')
    open(os.path.join(d, today + '.md'), 'w').write('\n'.join(md))

    if add:
        # Spread additions across products; weaker products are not crowded out by training.
        by = defaultdict(list)
        for x in out:
            if not x['maritime']:
                by[x['segment']].append(x)
        picked = []
        while len(picked) < add and any(by.values()):
            for seg in list(by):
                if by[seg] and len(picked) < add:
                    picked.append(by[seg].pop(0))
        for x in picked:
            cfg['keywords'].append({'kw': x['kw'], 'target': x['target'], 'group': x['segment'], 'added': today,
                                    'action': x['action']})
        json.dump(cfg, open(kwfile, 'w'), indent=2)
        print('added', len(picked), 'keywords; tracked now', len(cfg['keywords']))
    print(meta)


if __name__ == '__main__':
    main()
