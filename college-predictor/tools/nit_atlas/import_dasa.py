"""Import the DASA seat matrix and DASA closing ranks for the 31 NITs into data/dasa_nit.json (read by build.py).

Inputs (EduAakashaA DASA workbooks, compiled from the official DASA / CSAB seat matrix and opening-closing rank tables):
  seat matrix   Seat_Matrix_2026_2027.xlsx       columns: Institute code, Institute Name, Program name, Degree, Seat Quota, Total Seat
  rank report   DASA 2025 and 2026 Report.xlsx   sheets Data_2025 (Rounds 1-3) and Data_2026 (Rounds 1-2), OPEN / gender-neutral
Run: python tools/nit_atlas/import_dasa.py <seat matrix .xlsx> <rank report .xlsx>
"""
import json
import os
import re
import sys

import openpyxl

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, 'data', 'dasa_nit.json')

# distinctive words of each NIT's official name -> atlas key (order matters: more specific first)
NAMES = [
    ('ambedkar', 'nitj'), ('malaviya national', 'mnit'), ('maulana azad', 'manit'), ('motilal nehru', 'mnnit'),
    ('sardar vallabhbhai', 'svnit'), ('visvesvaraya', 'vnit'), ('karnataka, surathkal', 'nitk'), ('surathkal', 'nitk'),
    ('tiruchirappalli', 'nitt'), ('warangal', 'nitw'), ('rourkela', 'nitr'), ('calicut', 'nitc'), ('durgapur', 'nitdgp'),
    ('kurukshetra', 'nitkkr'), ('patna', 'nitp'), ('raipur', 'nitrr'), ('hamirpur', 'nith'), ('jamshedpur', 'nitjsr'),
    ('silchar', 'nits'), ('srinagar', 'nitsri'), ('technology delhi', 'nitd'), ('technology, delhi', 'nitd'), ('goa', 'nitgoa'),
    ('puducherry', 'nitpy'), ('andhra pradesh', 'nitandhra'), ('uttarakhand', 'nituk'), ('agartala', 'nita'),
    ('arunachal', 'nitarp'), ('manipur', 'nitmn'), ('meghalaya', 'nitm'), ('mizoram', 'nitmz'), ('nagaland', 'nitn'), ('sikkim', 'nitsk'),
]
GROUPS = ['Computer/IT/AI', 'Electronics/Electrical', 'Mechanical/Production', 'Civil', 'Chemical/Materials', 'Bio/Food', 'Science/Other', 'Architecture/Planning']


def clean(s):
    return re.sub(r'\s+', ' ', str(s or '')).strip()


def nit_key(name):
    n = clean(name).lower()
    if 'national institute of technology' not in n or 'advanced manufacturing' in n:
        return None
    for word, key in NAMES:
        if word in n:
            return key
    raise SystemExit('unmapped NIT name: %s' % name)


def prog(name):
    """'Civil Engineering for DASA-Non CIWG (4 Years, Bachelor of Technology)' -> 'Civil Engineering (4 Years, Bachelor of Technology)'"""
    return re.sub(r'\s+for DASA-?\s*(Non\s*)?CIWG', '', clean(name), flags=re.I)


def group(p):
    """Branch group for seat-matrix programmes, same buckets as the rank report."""
    s = p.lower()
    if re.search(r'architecture|planning', s):
        return 'Architecture/Planning'
    if re.search(r'computer|information technology|artificial|data science|mathematics and computing|software|cyber', s):
        return 'Computer/IT/AI'
    if re.search(r'electr|instrumentation|vlsi|communication', s):
        return 'Electronics/Electrical'
    if re.search(r'mechan|production|industrial|manufactur|aerospace|automobile|mechatronics', s):
        return 'Mechanical/Production'
    if re.search(r'civil', s):
        return 'Civil'
    if re.search(r'chemi|metallurg|material|ceramic|mining|polymer', s):
        return 'Chemical/Materials'
    if re.search(r'bio|food', s):
        return 'Bio/Food'
    return 'Science/Other'


def quota(q):
    q = clean(q).upper()
    return 'N' if 'NON' in q else 'C'


def read(path, sheet=None):
    wb = openpyxl.load_workbook(path, read_only=True, data_only=True)
    ws = wb[sheet] if sheet else wb.worksheets[0]
    return list(ws.iter_rows(values_only=True))


def num(v):
    return int(v) if isinstance(v, (int, float)) else None


def main(seat_path, rank_path):
    seats = {}
    for r in read(seat_path)[1:]:
        k = nit_key(r[1])
        if not k or not int(r[5]):          # skip rows listing 0 seats
            continue
        p = prog(r[2])
        seats.setdefault(k, []).append([p, clean(r[3]), quota(r[4]), int(r[5]), group(p)])
    ranks = {}
    # 2026: R1 open/close, R2 open/close, final close; 2025: final close (R3) and R1 close
    for r in read(rank_path, 'Data_2026')[3:]:
        k = nit_key(r[1]) if r[1] else None
        if not k:
            continue
        ranks.setdefault(k, {})[(clean(r[3]), quota(r[2]))] = dict(p=clean(r[3]), q=quota(r[2]), g=clean(r[4]), o26=num(r[10]), r1=num(r[7]), c26=num(r[11]))
    for r in read(rank_path, 'Data_2025')[3:]:
        k = nit_key(r[1]) if r[1] else None
        if not k:
            continue
        key = (clean(r[3]), quota(r[2]))
        row = ranks.setdefault(k, {}).setdefault(key, dict(p=key[0], q=key[1], g=clean(r[4]), o26=None, r1=None, c26=None))
        row['c25'] = num(r[14])
        row['r1_25'] = num(r[7])
    out = dict(source='DASA seat matrix 2026-27 and DASA closing ranks 2025 (Rounds 1-3) and 2026 (Rounds 1-2), OPEN, gender-neutral',
               groups=GROUPS, seats=seats, ranks={k: sorted(v.values(), key=lambda x: (x['c26'] or 9e9, x['p'])) for k, v in ranks.items()})
    assert len(seats) >= 28, sorted(seats)
    json.dump(out, open(OUT, 'w', encoding='utf-8', newline='\n'), ensure_ascii=False, indent=0)
    n_seats = sum(s[3] for v in seats.values() for s in v)
    print('wrote', OUT, '|', len(seats), 'NITs with seats,', n_seats, 'seats |', len(ranks), 'NITs with ranks,', sum(len(v) for v in ranks.values()), 'rank rows')
    missing = sorted({k for _, k in NAMES} - set(seats))
    if missing:
        print('NITs with no DASA seats in the matrix:', missing)


if __name__ == '__main__':
    if len(sys.argv) != 3:
        raise SystemExit(__doc__)
    main(sys.argv[1], sys.argv[2])
