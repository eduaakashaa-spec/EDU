"""Build the members' NIT Decision Matrix tool (app/data/nit_matrix/index.html).

Inputs:  data/guide.json  SWOT, Centres of Excellence and clusters from the members' guide (made by parse_guide.py)
         data/nirf.json   NIRF Engineering ranks for 2023 and 2024 (2025 comes from the NIT atlas data)
         ../nit_atlas/data/nit_[ABC].json   names, city, NIRF 2025, median salary, placement rate, fees (shared with the NIT Admissions Atlas)
         template.html    page body and script;  the look comes from the head of app/data/career_explorer/index.html
Run from college-predictor/:  python tools/nit_matrix/build.py"""
import io, json, os
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(os.path.dirname(HERE))
J = lambda p: json.load(io.open(p, encoding='utf-8'))

def load():
    g = J(os.path.join(HERE, 'data', 'guide.json')); nirf = J(os.path.join(HERE, 'data', 'nirf.json'))
    atlas = [n for f in 'ABC' for n in J(os.path.join(HERE, '..', 'nit_atlas', 'data', 'nit_%s.json' % f))['nits']]
    assert len(atlas) == 31
    N = []
    for a in atlas:
        s = g['swot'][a['key']]; t = nirf['ranks'].get(a['key'], {}); r = a['nirf2025']
        num = lambda v: v if isinstance(v, int) else None
        N.append({'k': a['key'], 'n': a['short'], 'full': a['name'], 'city': a['city'], 'st': a['state'].split(' (')[0], 'reg': s['reg'], 'web': a.get('web'),
                  'rank': num(r), 'band': r if isinstance(r, str) else '', 'score': s['score'] if num(r) else None,
                  'med': round(a['median_ug_inr'] / 1e5, 2) if a.get('median_ug_inr') else None, 'pl': a.get('placed_pct'), 'fee': a.get('tuition_sem_inr'),
                  'r23': num(t.get('2023')), 'r24': num(t.get('2024')), 'b23': t.get('2023') if isinstance(t.get('2023'), str) else '', 'b24': t.get('2024') if isinstance(t.get('2024'), str) else '',
                  'S': s['S'], 'W': s['W'], 'O': s['O'], 'T': s['T'],
                  'img': 1 if os.path.exists(os.path.join(ROOT, 'app', 'static', 'img', 'nit_matrix', a['key'] + '.webp')) else 0})   # campus photo (make_images.py)
        assert (N[-1]['rank'] is None) == (s['score'] is None), a['key']
    N.sort(key=lambda n: (n['rank'] is None, n['rank'] or int(n['band'].split('-')[0]), n['n']))
    trend = sum(1 for n in N if n['r23'] is not None)
    meta = {'nirfYear': 2025, 'medYear': '2024–25', 'trendNote': '; the 2023 and 2024 ranks were read from published copies of the NIRF lists, because nirfindia.org could not be opened when this was compiled (four 2024 ranks rest on a single copy: Durgapur, Meghalaya, Raipur, Puducherry)' if trend else '',
            'trendLead': 'Green lines climbed, red lines fell, navy held steady between NIRF 2023 and 2025.' if trend else 'Three-year ranks are being checked and will appear here.'}
    return N, g['clusters'], g['coes'], meta

def main():
    N, CL, CO, meta = load()
    src = io.open(os.path.join(ROOT, 'app', 'data', 'career_explorer', 'index.html'), encoding='utf-8').read().replace('\r\n', '\n')
    head = src[:src.index('</style></head>') + len('</style>')]
    t0 = '<title>Engineering Career Explorer for Class 12 & NRI Families — EduAakashaa</title>'
    assert t0 in head; head = head.replace(t0, '<title>NIT Decision Matrix: SWOT, Centres of Excellence and future jobs for all 31 NITs — EduAakashaa</title>')
    tpl = io.open(os.path.join(HERE, 'template.html'), encoding='utf-8').read().replace('\r\n', '\n')
    d = lambda o: json.dumps(o, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/')
    data = 'const N=%s;\nconst CL=%s;\nconst CO=%s;\nconst META=%s;' % (d(N), d(CL), d(CO), d(meta))
    assert '/*DATA*/' in tpl
    out = head + '\n' + tpl.replace('/*DATA*/', data)
    dst = os.path.join(ROOT, 'app', 'data', 'nit_matrix', 'index.html')
    io.open(dst, 'w', encoding='utf-8', newline='\n').write(out)
    print(dst, len(out), 'chars;', len(N), 'NITs,', len(CO), 'centres')

if __name__ == '__main__':
    main()
