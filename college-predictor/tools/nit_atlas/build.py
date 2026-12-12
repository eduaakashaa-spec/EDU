"""NIT Admissions Atlas: builds app/data/nits/atlas.html (served sandboxed at /nits/report).

Inputs
  data/nit_A.json, nit_B.json, nit_C.json   per-NIT facts from official pages (fees, NIRF, placements, location)
  data/nit_rules.json                        rules shared by all NITs (eligibility, quotas, fees, DASA, dates)
  app/static/data/josaa_2026.json            JoSAA 2026 opening and closing ranks, all rounds (josaa.nic.in)
  data/dasa_nit.json                         DASA seat matrix 2026-27 and DASA 2025/2026 closing ranks (import_dasa.py)
  data/foreign_routes.json                   Study in India, ICCR, SPDC and other non-DASA routes per NIT (official pages)
Run: python tools/nit_atlas/build.py
"""
import json
import os
import re

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
APP = os.path.join(ROOT, 'app')

# JoSAA institute name -> key; region of India
KEYS = {
    'NIT Tiruchirappalli': 'nitt', 'NIT Karnataka, Surathkal': 'nitk', 'NIT Warangal': 'nitw', 'NIT Rourkela': 'nitr', 'NIT Calicut': 'nitc',
    'NIT Nagpur': 'vnit', 'NIT Surat': 'svnit', 'NIT Jaipur': 'mnit', 'NIT Bhopal': 'manit', 'NIT Allahabad': 'mnnit',
    'NIT Durgapur': 'nitdgp', 'NIT Kurukshetra': 'nitkkr', 'NIT Jalandhar': 'nitj', 'NIT Patna': 'nitp', 'NIT Raipur': 'nitrr',
    'NIT Hamirpur': 'nith', 'NIT Jamshedpur': 'nitjsr', 'NIT Silchar': 'nits', 'NIT Srinagar': 'nitsri', 'NIT Delhi': 'nitd',
    'NIT Goa': 'nitgoa', 'NIT Puducherry': 'nitpy', 'NIT Andhra Pradesh': 'nitandhra', 'NIT Uttarakhand': 'nituk', 'NIT Agartala': 'nita',
    'NIT Arunachal Pradesh': 'nitarp', 'NIT Manipur': 'nitmn', 'NIT Meghalaya': 'nitm', 'NIT Mizoram': 'nitmz', 'NIT Nagaland': 'nitn',
    'NIT Sikkim': 'nitsk',
}
REGION = {'Tamil Nadu': 'South', 'Karnataka': 'South', 'Kerala': 'South', 'Telangana': 'South', 'Andhra Pradesh': 'South', 'Puducherry': 'South',
          'Goa': 'West', 'Gujarat': 'West', 'Maharashtra': 'West', 'Rajasthan': 'North', 'Madhya Pradesh': 'Central', 'Chhattisgarh': 'Central',
          'Uttar Pradesh': 'North', 'Haryana': 'North', 'Punjab': 'North', 'Himachal Pradesh': 'North', 'Uttarakhand': 'North', 'Delhi': 'North',
          'Jammu and Kashmir': 'North', 'Odisha': 'East', 'West Bengal': 'East', 'Bihar': 'East', 'Jharkhand': 'East',
          'Assam': 'North-East', 'Tripura': 'North-East', 'Arunachal Pradesh': 'North-East', 'Manipur': 'North-East', 'Meghalaya': 'North-East',
          'Mizoram': 'North-East', 'Nagaland': 'North-East', 'Sikkim': 'North-East'}
# Dates: JEE Main 2027 from NTA notices on nta.ac.in; JoSAA and DASA bars follow the 2026 schedule (see data/nit_rules.json) and say "pattern"
EXTRA = dict(
    deadlines=[
        ['2026-12-30', 'JEE Main 2027 Session 1: exam-city intimation slip expected (NTA notice).'],
        ['2027-01-13', 'JEE Main 2027 Session 1: admit card expected.'],
        ['2027-01-20', 'JEE Main 2027 Session 1 exam starts (20–24 and 28 January).'],
        ['2027-02-03', 'JEE Main 2027 Session 2: application window expected to close (tentative, 5 Jan–3 Feb).'],
        ['2027-04-02', 'JEE Main 2027 Session 2 exam starts (2–7 April).'],
    ],
    calendar=[
        ['JEE Main S1', [['2026-12-30', '2027-01-13', 'City slip, admit card'], ['2027-01-20', '2027-01-28', 'Exam']]],
        ['JEE Main S2', [['2027-01-05', '2027-02-03', 'Apply (tentative)'], ['2027-04-02', '2027-04-07', 'Exam']]],
    ],
    plan=[
        ['Dec 2026', 'Check the JEE Main city slip and fix any Class 12 subject or category document now (EWS, OBC-NCL, PwD certificates take weeks).'],
        ['Jan 2027', 'Write Session 1 (20–28 Jan). Apply for Session 2 in the tentative 5 Jan–3 Feb window if you want a second attempt.'],
        ['Feb–Mar 2027', 'Use the Session 1 percentile with this atlas: shortlist NITs by home-state and other-state closing ranks. Class 12 board exams.'],
        ['Apr–May 2027', 'Write Session 2 (2–7 April). Final JEE Main ranks follow. NRI families: watch csab.nic.in (where DASA UG 2026 ran) and dasanit.org for DASA 2027.'],
        ['Jun–Jul 2027', 'JoSAA 2027 registration and choice filling. Put home-state NIT options where your HS rank is strong; keep a safe band. Report and pay on time each round.'],
        ['Jul–Aug 2027', 'CSAB special rounds for vacant NIT+ seats if you have no seat; then reporting and hostel at the institute.'],
    ],
    checklist=[
        'Check DASA eligibility in the brochure: NRI, OCI/PIO or foreign national; Class 12 with 75% (or 7.5 CGPA) in the required subjects; the age limit (born on or after 1 October 2001 for 2026).',
        'CIWG (Children of Indian Workers in Gulf countries) pays a lower fee than non-CIWG: keep the parent’s Gulf employment proof ready.',
        'DASA allots NIT seats on the JEE Main rank: register for JEE Main 2027 and pick an exam centre abroad if one is closer.',
        'DASA fees are in US dollars and much higher than JoSAA fees. Budget all four years before choosing.',
        'Indian nationals need at least two years of schooling abroad, including Class 11 and 12, to use DASA: if the student studied in India, the route is JoSAA. Read the brochure rule on candidates registered in both.',
        'NE and newer NITs may have limited hostel places or temporary campuses: ask the institute before reporting.',
    ],
    home={},   # filled from data/nit_rules.json (home_states)
)
# rules-file spellings -> the state names used by the map and the rank finder
STATE_FIX = {'Jammu & Kashmir': 'Jammu and Kashmir', 'Daman & Diu': 'Dadra and Nagar Haveli and Daman and Diu',
             'Dadra & Nagar Haveli': 'Dadra and Nagar Haveli and Daman and Diu', 'Andaman & Nicobar Islands': 'Andaman and Nicobar Islands'}


def next_year(d):
    return str(int(d[:4]) + 1) + d[4:]


def add_rules(rules):
    """Home-state lists and the JoSAA/CSAB/DASA rows of the calendar (2026 dates moved one year on, marked as pattern)."""
    EXTRA['home'] = {k: sorted({STATE_FIX.get(s, s) for s in v}) for k, v in rules['home_states'].items()}
    ds = rules['josaa_2026_dates']
    jo = [d for d in ds if d[2].startswith(('JoSAA', 'Round'))]
    cs = [d for d in ds if d[2].startswith(('NIT+', 'CSAB', 'Physical'))]
    def short(t):
        t = t.split(':')[0].split(' (')[0]
        for a, b in (('JoSAA 2026 registration and choice filling', 'Register'), ('NIT+ Partial Admission Fee', 'Fee'),
                     ('CSAB Special Rounds and DASA UG 2026 registration', 'Register'), ('CSAB Special Round II', 'SR2'), ('CSAB Special Round I', 'SR1'),
                     ('Physical reporting at allotted NITs', 'Report'), ('Round ', 'R')):
            t = t.replace(a, b)
        return t
    EXTRA['calendar'] = EXTRA['calendar'][:2] + [
        ['JoSAA (2026 pattern)', [[next_year(a), next_year(b), short(t)] for a, b, t in jo]],
        ['CSAB, DASA (2026 pattern)', [[next_year(a), next_year(b), short(t)] for a, b, t in cs]],
    ]
# DASA 2026 first-semester tuition through DASA (Information Brochure DASA 2026, clause 11); later semesters assumed at the same rate
DASA_FEE = dict(url='https://cdnbbsr.s3waas.gov.in/s305a70454516ecd9194c293b0e415777f/uploads/2026/06/202607281804466532.pdf',
                reg_usd=300, sem_usd_nonsaarc=4000, sem_usd_saarc=2000, sem_inr_ciwg=62500)
SEATS = [0, 2, 4, 6, 8]          # OPEN, EWS, OBC-NCL, SC, ST (PwD seats left out of the finder)


def last_close(r):
    """Closing rank of the last round in which the seat was filled."""
    for i in (15, 13, 11, 9, 7):
        if r[i] is not None:
            return r[i]
    return None


def josaa():
    j = json.load(open(os.path.join(APP, 'static', 'data', 'josaa_2026.json'), encoding='utf-8'))
    inst = {n: KEYS[i[0]] for n, i in enumerate(j['insts']) if i[0] in KEYS}
    assert len(inst) == 31, len(inst)
    seats = {inst[b['i']]: (b['seats'], b['programmes']) for b in j['by_inst'] if b['i'] in inst}
    progs, pidx, rows, per = [], {}, [], {k: [] for k in inst.values()}
    for r in j['rows']:
        if r[0] not in inst or r[3] not in SEATS:
            continue
        c = last_close(r)
        if c is None:
            continue
        p = j['progs'][r[1]]
        if r[1] not in pidx:
            pidx[r[1]] = len(progs)
            deg = '' if p[2] == 'Bachelor of Technology' else {'Bachelor of Architecture': 'B.Arch', 'Bachelor of Planning': 'B.Plan',
                  'Bachelor and Master of Technology (Dual Degree)': 'Dual degree', 'Integrated Master of Science': 'Int. M.Sc'}.get(p[2], p[2])
            progs.append([p[0], deg, p[3]])
        k = inst[r[0]]
        rows.append([k, pidx[r[1]], r[2], SEATS.index(r[3]), r[4], r[6], c])
        per[k].append((p, r[2], r[3], r[4], r[6], c))
    out = {}
    for k, lst in per.items():
        gn = [x for x in lst if x[2] == 0 and x[3] == 0 and x[0][2] == 'Bachelor of Technology']
        cse = [x for x in gn if x[0][0] == 'Computer Science and Engineering']
        os_ = [x[5] for x in gn if x[1] in ('OS',)]
        hs = [x[5] for x in gn if x[1] in ('HS', 'GO', 'JK')]
        out[k] = dict(seats=seats[k][0], progs=seats[k][1],
                      cseOS=min([x[5] for x in cse if x[1] == 'OS'], default=None), cseHS=min([x[5] for x in cse if x[1] in ('HS', 'GO', 'JK')], default=None),
                      bestOS=min(os_, default=None), wideOS=max(os_, default=None), bestHS=min(hs, default=None), wideHS=max(hs, default=None),
                      barch=any(x[0][2] == 'Bachelor of Architecture' for x in lst), btech=len({x[0][0] for x in gn}))
    return out, progs, rows, j['built']


def dasa():
    """DASA seat matrix 2026-27 and closing ranks 2025-2026 per NIT, from data/dasa_nit.json (see import_dasa.py)."""
    d = json.load(open(os.path.join(HERE, 'data', 'dasa_nit.json'), encoding='utf-8'))
    return d['seats'], d['ranks'], d['groups'], d['source']


def main():
    nits = []
    for part in 'ABC':
        f = os.path.join(HERE, 'data', 'nit_%s.json' % part)
        nits += json.load(open(f, encoding='utf-8'))['nits']
    rules = json.load(open(os.path.join(HERE, 'data', 'nit_rules.json'), encoding='utf-8'))
    add_rules(rules)
    js, progs, rows, built = josaa()
    dseats, dranks, dgroups, dsource = dasa()
    fr_path = os.path.join(HERE, 'data', 'foreign_routes.json')
    fr = json.load(open(fr_path, encoding='utf-8')) if os.path.exists(fr_path) else {'schemes': {}, 'nits': {}}
    assert sorted(n['key'] for n in nits) == sorted(KEYS.values()), set(KEYS.values()) ^ {n['key'] for n in nits}
    for n in nits:
        if isinstance(n.get('nirf2025'), str):          # ranked only in a band (e.g. 101-150): keep the band, no number
            n['nirf_band'], n['nirf2025'] = n['nirf2025'], None
        n.update(js[n['key']])
        n['region'] = REGION.get(n['state'], 'Other')
        n['dasa'] = [x for x in dranks.get(n['key'], []) if x.get('c26') is not None]
        n['dasa_all'] = dranks.get(n['key'], [])
        n['dseats'] = dseats.get(n['key'], [])
        n['dseatC'] = sum(x[3] for x in n['dseats'] if x[2] == 'C')
        n['dseatN'] = sum(x[3] for x in n['dseats'] if x[2] == 'N')
        n['routes'] = fr['nits'].get(n['key'])
        c = [x for x in n['dasa'] if x['p'].startswith('Computer Science and Engineering') and '[' not in x['p']]
        n['dasaC'] = min([x['c26'] for x in c if x['q'] == 'C'], default=None)
        n['dasaN'] = min([x['c26'] for x in c if x['q'] == 'N'], default=None)
        t, h = n.get('tuition_sem_inr'), n.get('hostel_sem_inr')
        n['tot4'] = (t + h) * 8 if t is not None and h is not None else None
    nits.sort(key=lambda n: (n.get('nirf2025') or 999, n['short']))
    D = dict(checked=rules.get('checked') or '2026-12-10', josaa_built=built, nits=nits, progs=progs, rows=rows, rules=rules,
             dasa_groups=dgroups, dasa_source=dsource, dasa_fee=DASA_FEE, schemes=fr['schemes'], schemes_checked=fr.get('checked'), **EXTRA)
    tpl = open(os.path.join(HERE, 'template.html'), encoding='utf-8').read().replace('\r\n', '\n')
    blob = json.dumps(D, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/')
    assert tpl.count('/*DATA*/null') == 1
    html = '<!doctype html>\n<html lang="en" data-theme="light">\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1">\n' + tpl.replace('/*DATA*/null', blob + ';\n//', 1) + '\n</html>\n'
    os.makedirs(os.path.join(APP, 'data', 'nits'), exist_ok=True)
    out = os.path.join(APP, 'data', 'nits', 'atlas.html')
    open(out, 'w', encoding='utf-8', newline='\n').write(html)
    print('wrote', out, len(html) // 1024, 'KB;', len(nits), 'NITs,', len(rows), 'rank cells')


if __name__ == '__main__':
    main()
