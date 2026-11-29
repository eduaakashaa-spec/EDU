"""JAC Delhi analytics: builds the payload for /jac-delhi-analytics from app/data/jac_delhi.py (facts) and app/data/jac/cutoffs.json (official closing ranks).

A closing rank is the JEE Main CRL rank of the last candidate allotted in that category: a smaller number is a harder seat. GNGND is
General, gender-neutral, Delhi region; GNGNO the same for outside Delhi. The latest round (2026 Round 4) is the reference.
The predictor runs in the browser on the full file served at /jac-delhi-analytics/cutoffs.json.
"""
import json
import os
import re
from functools import lru_cache
from statistics import median

from app.data import jac_delhi as D

BASE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CUTOFFS = os.path.join(BASE, 'data', 'jac', 'cutoffs.json')
GEO = os.path.join(BASE, 'static', 'data', 'delhi-districts.geojson')
REF = '2026-4'
FAMILIES = [
    ('MATH', r'mathematics'),
    ('AI', r'artificial|machine learning|data scien|data analytics|big data'),
    ('IT', r'information technology|cyber|network'),
    ('CSE', r'computer|software|internet of things'),
    ('ENTC', r'electronics|vlsi'),
    ('ELEC', r'electrical|instrumentation'),
    ('MECH', r'mechanical|automation|automotive|production|robotics|electric vehicles|tool'),
    ('CIVIL', r'civil|environment|geoinformatics'),
    ('CHEM', r'chemical|bio|physics|printing'),
]


@lru_cache(maxsize=1)
def cutoffs():
    with open(CUTOFFS, encoding='utf-8') as f:
        return json.load(f)


def family(name):
    n = name.lower()
    for f, rx in FAMILIES:
        if re.search(rx, n):
            return f
    return 'OTHER'


def _inside(pt, ring):
    x, y = pt
    c = False
    for i in range(len(ring)):
        x1, y1 = ring[i - 1]
        x2, y2 = ring[i]
        if (y1 > y) != (y2 > y) and x < (x2 - x1) * (y - y1) / (y2 - y1) + x1:
            c = not c
    return c


@lru_cache(maxsize=1)
def campus_districts():
    """campus name -> Delhi district, by point-in-polygon on the map file."""
    with open(GEO, encoding='utf-8') as f:
        geo = json.load(f)
    out = {}
    for u, name, lat, lng in D.CAMPUSES:
        for ft in geo['features']:
            g = ft['geometry']
            polys = g['coordinates'] if g['type'] == 'MultiPolygon' else [g['coordinates']]
            if any(_inside((lng, lat), poly[0]) for poly in polys):
                out[name] = ft['properties']['district']
                break
    return out


def campus_of(u, b):
    return D.COURSE_CAMPUS.get((u, b)) or next(n for uu, n, _, _ in D.CAMPUSES if uu == u)


@lru_cache(maxsize=1)
def summary():
    d = cutoffs()
    cats = d['cats']
    gi, go = cats.index('GNGND'), cats.index('GNGNO')
    rids = [r['id'] for r in d['rounds']]
    dist = campus_districts()
    rows = []
    for r in d['rows']:
        f = family(r['n'])
        gnd = {rid: (r['r'].get(rid) or [None] * len(cats))[gi] for rid in rids}
        gno = {rid: (r['r'].get(rid) or [None] * len(cats))[go] for rid in rids}
        camp = campus_of(r['u'], r['b'])
        rows.append({'u': r['u'], 'b': r['b'], 'n': r['n'], 'f': f, 'd': gnd, 'o': gno, 'campus': camp, 'district': dist.get(camp)})
    live = [x for x in rows if x['d'].get(REF) is not None]
    top = sorted(live, key=lambda x: x['d'][REF])[:20]
    fam = {}
    for x in live:
        for rid in ('2026-1', REF):
            if x['d'].get(rid) is not None:
                fam.setdefault(x['f'], {}).setdefault(rid, []).append(x['d'][rid])
    fam_stats = {f: {rid: {'n': len(v), 'med': int(median(v)), 'best': min(v)} for rid, v in ys.items()} for f, ys in fam.items()}
    univ = {}
    for code, u in D.UNIV.items():
        mine = [x for x in live if x['u'] == code]
        best = min(mine, key=lambda x: x['d'][REF]) if mine else None
        univ[code] = dict(u, courses=len(mine), best=best['n'] if best else None, bestRank=best['d'][REF] if best else None,
                          bestOut=min((x['o'][REF] for x in mine if x['o'].get(REF)), default=None),
                          med=int(median([x['d'][REF] for x in mine])) if mine else None,
                          campuses=[n for uu, n, _, _ in D.CAMPUSES if uu == code])
    bands = [(0, 10000, 'up to 10k'), (10000, 25000, '10k–25k'), (25000, 50000, '25k–50k'), (50000, 100000, '50k–1 lakh'), (100000, 150000, '1–1.5 lakh'), (150000, 10 ** 8, 'over 1.5 lakh')]
    hist = [[lab, sum(1 for x in live if lo < x['d'][REF] <= hi)] for lo, hi, lab in bands]
    campuses = []
    for u, name, lat, lng in D.CAMPUSES:
        mine = [x for x in live if x['campus'] == name]
        campuses.append({'u': u, 'n': name, 'lat': lat, 'lng': lng, 'district': dist.get(name), 'courses': len(mine),
                         'best': min((x['d'][REF] for x in mine), default=None), 'bestN': min(mine, key=lambda x: x['d'][REF])['n'] if mine else None})
    move = {}
    for x in live:
        a, b = x['d'].get('2026-1'), x['d'].get(REF)
        if a and b:
            move.setdefault(x['u'], []).append(round(100 * (b - a) / a))
    return {'rounds': d['rounds'], 'ref': REF, 'cats': cats, 'top': top, 'fam': fam_stats, 'univStats': univ, 'hist': hist, 'campuses': campuses,
            'courses': [{k: x[k] for k in ('u', 'b', 'n', 'f', 'campus', 'district')} for x in rows],
            'move': {u: int(median(v)) for u, v in move.items()}, 'n_rows': len(rows), 'n_live': len(live)}


def payload():
    s = summary()
    return {'verified': D.VERIFIED, 'src': D.SRC, 'dates': D.DATES, 'pattern': D.PATTERN, 'elig': D.ELIGIBILITY, 'resv': D.RESERVATION,
            'catNames': D.CAT_NAMES, 'catNote': D.CAT_NOTE, 'fees': D.FEES, 'seatFee': D.SEAT_FEE, 'univ': D.UNIV, 'nirfNot': D.NIRF_NOT_JAC,
            'famNames': D.FAMILY_NAMES, 'guide': D.BRANCH_GUIDE, **s}
