"""IIIT Admissions Atlas: builds app/data/iiits/atlas.html (served sandboxed at /iiit-atlas/report).

Inputs
  data/iiit_A.json, iiit_B.json, iiit_C.json   per-IIIT facts from official pages (type, fees, hostel, placements, routes, location)
  data/dasa_iiit.json                          DASA seat matrix 2026-27 and DASA 2025/2026 closing ranks (import_dasa.py)
  ../nit_atlas/data/nit_rules.json             JoSAA, JEE Main, CSAB and DASA rules shared with the NIT Atlas
  app/static/data/josaa_2026.json              JoSAA 2026 opening and closing ranks, all rounds (josaa.nic.in)
Run: python tools/iiit_atlas/build.py
"""
import json
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
APP = os.path.join(ROOT, 'app')
import importlib.util
_spec = importlib.util.spec_from_file_location('nit_atlas_build', os.path.join(os.path.dirname(HERE), 'nit_atlas', 'build.py'))
nit = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(nit)   # calendar, DASA fee and shared helpers from the NIT Atlas

# JoSAA 2026 institute name -> key (28 IIITs in JoSAA); IIIT Hyderabad, Bangalore and Delhi admit outside JoSAA
KEYS = {
    'Atal Bihari Vajpayee Indian Institute of Information Technology & Management Gwalior': 'abviiitm',
    'INDIAN INSTITUTE OF INFORMATION TECHNOLOGY SENAPATI MANIPUR': 'iiitmanipur', 'IIIT Nagpur': 'iiitn', 'IIIT Pune': 'iiitp',
    'IIIT Ranchi': 'iiitr', 'IIIT Sri City, Chittoor': 'iiits', 'IIIT Kota, Rajasthan': 'iiitk', 'IIIT Bhagalpur': 'iiitbhg',
    'IIIT Bhopal': 'iiitbpl', 'IIIT Design & Manufacturing Kurnool, Andhra Pradesh': 'iiitdmkl', 'IIIT Guwahati': 'iiitg',
    'IIIT Lucknow': 'iiitl', 'IIIT Surat': 'iiitsurat', 'IIIT Tiruchirappalli': 'iiitt', 'IIIT Dharwad': 'iiitdwd',
    'IIIT Kalyani, West Bengal': 'iiitkalyani', 'IIIT Kilohrad, Sonepat, Haryana': 'iiitsonepat', 'IIIT Kottayam': 'iiitkottayam',
    'IIIT Una, Himachal Pradesh': 'iiituna', 'IIIT Vadodara, Gujrat': 'iiitv', 'IIIT Agartala': 'iiitagartala', 'IIIT Allahabad': 'iiita',
    'IIIT Design & Manufacturing, Kancheepuram': 'iiitdmk', 'IIIT Vadodara International Campus Diu (IIITVICD)': 'iiitvicd',
    'Indian institute of information technology, Raichur, Karnataka': 'iiitraichur',
    'International Institute of Information Technology, Bhubaneswar': 'iiitbh', 'International Institute of Information Technology, Naya Raipur': 'iiitnr',
    'Pt. Dwarka Prasad Mishra Indian Institute of Information Technology, Design & Manufacture Jabalpur': 'iiitdmj',
}
OWN = {'iiith', 'iiitb', 'iiitd'}
# NIRF India Rankings 2025, Engineering (nirfindia.org, read 9 December 2026; no 2026 ranking published). Other IIITs are not in the ranked top 300.
NIRF = dict(url='https://www.nirfindia.org/Rankings/2025/EngineeringRanking.html',
            rank={'iiith': 38, 'iiitd': 63, 'iiitb': 69, 'abviiitm': 96},
            band={'iiita': '101-150', 'iiitdmj': '101-150', 'iiitdmk': '151-200', 'iiitnr': '201-300', 'iiitg': '201-300'},
            overall={'iiith': 89})
REGION = nit.REGION
SEATS = nit.SEATS
# map labels: city names are shorter than "IIIT ..."
# month-by-month plan and NRI checklist for IIIT applicants (dates as in the NIT Atlas calendar)
PLAN = [
    ['Dec 2026', 'Check the JEE Main city slip; fix Class 12 subject or category documents now. IIIT Bangalore, Delhi and Hyderabad have their own applications: note their 2027 notices.'],
    ['Jan 2027', 'Write JEE Main Session 1 (20–28 Jan). Apply for Session 2 in the tentative 5 Jan–3 Feb window for a second attempt.'],
    ['Feb–Mar 2027', 'Use the Session 1 percentile with this atlas: shortlist JoSAA IIITs by All India closing rank (no home-state quota at IIITs). Class 12 board exams.'],
    ['Apr–May 2027', 'Write Session 2 (2–7 April). Watch iiitb.ac.in and the JAC Delhi portal (IIIT Delhi) for their applications. NRI families: watch csab.nic.in for DASA 2027 and ugadmissions.iiit.ac.in for IIIT Hyderabad (SAT route).'],
    ['Jun–Jul 2027', 'JoSAA 2027 choice filling: mix IIITs with NITs by closing rank and branch. Report and pay on time each round.'],
    ['Jul–Aug 2027', 'CSAB special rounds for vacant IIIT and NIT seats if you have no seat; then reporting and hostel at the institute.'],
]
CHECKLIST = [
    'Check DASA eligibility in the brochure: NRI, OCI/PIO or foreign national; Class 12 with 75% (or 7.5 CGPA); the age limit. 18 IIITs took DASA students in 2026.',
    'CIWG (Children of Indian Workers in Gulf countries) usually pay the IIIT’s Indian fee instead of the US$ fee: keep the parent’s Gulf employment proof ready.',
    'DASA allots IIIT seats on the JEE Main rank: register for JEE Main 2027 and pick an exam centre abroad if one is closer.',
    'IIIT Hyderabad takes DASA students on SAT scores (minimum 1070 in 2026) through its own portal; plan the SAT date early.',
    'IIIT Delhi has its own international admissions (not DASA); IIIT Bangalore has no NRI quota: Indian nationals abroad apply on the JEE rank.',
    'Many PPP IIITs still run from temporary or shared campuses: read the campus line in each profile and ask about hostel places before reporting.',
]
TAG = {'abviiitm': 'Gwalior', 'iiitdmj': 'Jabalpur', 'iiitdmk': 'Kancheepuram', 'iiitdmkl': 'Kurnool', 'iiitvicd': 'Diu', 'iiitsonepat': 'Sonepat',
       'iiits': 'Sri City', 'iiitnr': 'Naya Raipur', 'iiith': 'Hyderabad', 'iiitb': 'Bengaluru', 'iiitd': 'Delhi', 'iiitbh': 'Bhubaneswar'}


def josaa():
    j = json.load(open(os.path.join(APP, 'static', 'data', 'josaa_2026.json'), encoding='utf-8'))
    inst = {n: KEYS[i[0]] for n, i in enumerate(j['insts']) if i[0] in KEYS}
    assert len(inst) == len(KEYS) == 28, len(inst)
    progs, pidx, rows, per = [], {}, [], {k: [] for k in inst.values()}
    for r in j['rows']:
        if r[0] not in inst or r[3] not in SEATS:
            continue
        c = nit.last_close(r)
        if c is None:
            continue
        p = j['progs'][r[1]]
        if r[1] not in pidx:
            pidx[r[1]] = len(progs)
            deg = '' if p[2] == 'Bachelor of Technology' else {'Bachelor and Master of Technology (Dual Degree)': 'Dual degree',
                  'Integrated B. Tech. and M. Tech.': 'Integrated B.Tech + M.Tech', 'Integrated B. Tech. and MBA': 'B.Tech + MBA'}.get(p[2], p[2])
            progs.append([p[0], deg, p[3]])
        k = inst[r[0]]
        rows.append([k, pidx[r[1]], r[2], SEATS.index(r[3]), r[4], r[6], c])
        per[k].append((p, r[2], r[3], r[4], c))
    out = {}
    for k, lst in per.items():
        gn = [x for x in lst if x[2] == 0 and x[3] == 0]
        bt = [x for x in gn if x[0][2] == 'Bachelor of Technology']
        cse = [x[4] for x in bt if x[0][0] in ('Computer Science and Engineering', 'Computer Science & Engineering')]
        it = [x[4] for x in bt if x[0][0] == 'Information Technology']      # IIIT Allahabad and Lucknow have no plain CSE branch
        out[k] = dict(progs=len({(x[0][0], x[0][2]) for x in lst}), btech=len({x[0][0] for x in bt}),
                      cseAI=min(cse or it, default=None), cse_prog='CSE' if cse else 'IT' if it else None,
                      bestAI=min([x[4] for x in gn], default=None), wideAI=max([x[4] for x in gn], default=None))
    return out, progs, rows, j['built']


def main():
    items = []
    for part in 'ABC':
        items += json.load(open(os.path.join(HERE, 'data', 'iiit_%s.json' % part), encoding='utf-8'))['iiits']
    keys = set(KEYS.values()) | OWN
    assert sorted(x['key'] for x in items) == sorted(keys), keys ^ {x['key'] for x in items}
    rules = json.load(open(os.path.join(os.path.dirname(HERE), 'nit_atlas', 'data', 'nit_rules.json'), encoding='utf-8'))
    nit.add_rules(rules)
    js, progs, rows, built = josaa()
    d = json.load(open(os.path.join(HERE, 'data', 'dasa_iiit.json'), encoding='utf-8'))
    fr = json.load(open(os.path.join(os.path.dirname(HERE), 'nit_atlas', 'data', 'foreign_routes.json'), encoding='utf-8'))
    ph_path = os.path.join(HERE, 'data', 'photos.json')
    photos = json.load(open(ph_path, encoding='utf-8'))['photos'] if os.path.exists(ph_path) else {}
    for n in items:
        k = n['key']
        n.update(js.get(k, dict(progs=None, btech=None, cseAI=None, cse_prog=None, bestAI=None, wideAI=None)))
        n['josaa'] = k in js
        n['nirf2025'], n['nirf_band'], n['nirf_overall'] = NIRF['rank'].get(k), NIRF['band'].get(k), NIRF['overall'].get(k)
        n['nirf_url'] = NIRF['url']
        n['region'] = REGION.get(n['state'], 'Other')
        n['tag'] = TAG.get(k) or n['short'].replace('IIIT ', '').replace('IIITDM ', '')
        n['dasa'] = [x for x in d['ranks'].get(k, []) if x.get('c26') is not None]
        n['dasa_all'] = d['ranks'].get(k, [])
        n['dseats'] = d['seats'].get(k, [])
        n['dseatC'] = sum(x[3] for x in n['dseats'] if x[2] == 'C')
        n['dseatN'] = sum(x[3] for x in n['dseats'] if x[2] == 'N')
        c = [x for x in n['dasa'] if x['p'].startswith(('Computer Science and Engineering (4 Years', 'Computer Science & Engineering (4 Years'))]
        n['dasaC'] = min([x['c26'] for x in c if x['q'] == 'C'], default=None)
        n['dasaN'] = min([x['c26'] for x in c if x['q'] == 'N'], default=None)
        img = os.path.join(APP, 'static', 'img', 'iiits', k + '.webp')
        n['img'] = '/static/img/iiits/%s.webp' % k if os.path.exists(img) else None
        n['img_src'] = (photos.get(k) or {}).get('page')
        n['img_note'] = (photos.get(k) or {}).get('note')
        n['img_render'] = bool((photos.get(k) or {}).get('rendering'))   # architect's rendering, labelled as such
        t, h = n.get('tuition_sem_inr'), n.get('hostel_sem_inr')
        n['tot4'] = (t + h) * 8 if t is not None and h is not None else None
    items.sort(key=lambda n: (n['nirf2025'] or (150 if n['nirf_band'] == '101-150' else 200 if n['nirf_band'] == '151-200' else 300 if n['nirf_band'] else 999), n['short']))
    keep = ('eligibility', 'reservation', 'supernumerary', 'jee_main_2027', 'josaa_2026', 'josaa_2027', 'csab', 'nirf', 'dasa', 'notes')
    D = dict(checked='2026-12-12', josaa_built=built, nits=items, progs=progs, rows=rows, rules={k: rules[k] for k in keep if k in rules},
             dasa_groups=d['groups'], dasa_source=d['source'], dasa_fee=nit.DASA_FEE, schemes={k: v for k, v in fr['schemes'].items() if k != 'iccr'},
             schemes_checked=fr.get('checked'),
             deadlines=nit.EXTRA['deadlines'], calendar=nit.EXTRA['calendar'], plan=PLAN, checklist=CHECKLIST, home={})
    tpl = open(os.path.join(HERE, 'template.html'), encoding='utf-8').read().replace('\r\n', '\n')
    blob = json.dumps(D, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/')
    assert tpl.count('/*DATA*/null') == 1
    html = '<!doctype html>\n<html lang="en" data-theme="light">\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1">\n' + tpl.replace('/*DATA*/null', blob + ';\n//', 1) + '\n</html>\n'
    os.makedirs(os.path.join(APP, 'data', 'iiits'), exist_ok=True)
    out = os.path.join(APP, 'data', 'iiits', 'atlas.html')
    open(out, 'w', encoding='utf-8', newline='\n').write(html)
    print('wrote', out, len(html) // 1024, 'KB;', len(items), 'IIITs,', len(rows), 'rank cells')


if __name__ == '__main__':
    main()
