"""Import the DASA seat matrix and DASA closing ranks for the IIITs into data/dasa_iiit.json (read by build.py).

Same inputs as tools/nit_atlas/import_dasa.py (EduAakashaA DASA workbooks compiled from the official DASA / CSAB tables).
Run: python tools/iiit_atlas/import_dasa.py <seat matrix .xlsx> <rank report .xlsx>
"""
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(os.path.dirname(HERE), 'nit_atlas'))
from import_dasa import GROUPS, group, num, quota, read  # noqa: E402
from import_dasa import clean as _clean, prog as _prog  # noqa: E402


def clean(s):
    return _clean(s).replace('\ufffd', '–')


def prog(s):
    return _prog(s).replace('\ufffd', '–')

OUT = os.path.join(HERE, 'data', 'dasa_iiit.json')
# regex on the lower-cased official name -> atlas key (order matters: Diu before Vadodara)
NAMES = [
    (r'atal bihari', 'abviiitm'), (r'design.*jabalpur|jabalpur', 'iiitdmj'), (r'kancheepuram', 'iiitdmk'), (r'kurnool', 'iiitdmkl'),
    (r'\bdiu\b', 'iiitvicd'), (r'vadodara', 'iiitv'), (r'kilohrad|sonepat', 'iiitsonepat'), (r'sri city', 'iiits'), (r'\bkota\b', 'iiitk'),
    (r'\bpune\b', 'iiitp'), (r'nagpur', 'iiitn'), (r'ranchi', 'iiitr'), (r'bhagalpur', 'iiitbhg'), (r'bhopal', 'iiitbpl'), (r'guwahati', 'iiitg'),
    (r'lucknow', 'iiitl'), (r'\bsurat\b', 'iiitsurat'), (r'tiruchirappalli', 'iiitt'), (r'dharwad', 'iiitdwd'), (r'kalyani', 'iiitkalyani'),
    (r'kottayam', 'iiitkottayam'), (r'\buna\b', 'iiituna'), (r'agartala', 'iiitagartala'), (r'raichur', 'iiitraichur'), (r'manipur|senapati', 'iiitmanipur'),
    (r'allahabad', 'iiita'), (r'bhubaneswar', 'iiitbh'), (r'naya raipur', 'iiitnr'), (r'hyderabad', 'iiith'), (r'bangalore|bengaluru', 'iiitb'),
    (r'indraprastha', 'iiitd'),
]


def iiit_key(name):
    n = clean(name).lower()
    if 'information technology' not in n or 'electronics and information' in n or 'jaypee' in n or 'lnm' in n:
        return None
    for pat, key in NAMES:
        if re.search(pat, n):
            return key
    raise SystemExit('unmapped IIIT name: %s' % name)


def main(seat_path, rank_path):
    seats, ranks = {}, {}
    for r in read(seat_path)[1:]:
        k = iiit_key(r[1])
        if not k or not int(r[5]):
            continue
        p = prog(r[2])
        seats.setdefault(k, []).append([p, clean(r[3]), quota(r[4]), int(r[5]), group(p)])
    for r in read(rank_path, 'Data_2026')[3:]:
        k = iiit_key(r[1]) if r[1] else None
        if k:
            ranks.setdefault(k, {})[(clean(r[3]), quota(r[2]))] = dict(p=clean(r[3]), q=quota(r[2]), g=clean(r[4]), o26=num(r[10]), r1=num(r[7]), c26=num(r[11]))
    for r in read(rank_path, 'Data_2025')[3:]:
        k = iiit_key(r[1]) if r[1] else None
        if k:
            key = (clean(r[3]), quota(r[2]))
            row = ranks.setdefault(k, {}).setdefault(key, dict(p=key[0], q=key[1], g=clean(r[4]), o26=None, r1=None, c26=None))
            row['c25'] = num(r[14])
            row['r1_25'] = num(r[7])
    out = dict(source='DASA seat matrix 2026-27 and DASA closing ranks 2025 (Rounds 1-3) and 2026 (Rounds 1-2), OPEN, gender-neutral',
               groups=GROUPS, seats=seats, ranks={k: sorted(v.values(), key=lambda x: (x['c26'] or 9e9, x['p'])) for k, v in ranks.items()})
    json.dump(out, open(OUT, 'w', encoding='utf-8', newline='\n'), ensure_ascii=False, indent=0)
    print('wrote', OUT, '|', len(seats), 'IIITs with seats,', sum(s[3] for v in seats.values() for s in v), 'seats |',
          len(ranks), 'IIITs with ranks,', sum(len(v) for v in ranks.values()), 'rank rows')
    for k in sorted(seats):
        print('  %-13s C %3d  N %3d  ranks %d' % (k, sum(s[3] for s in seats[k] if s[2] == 'C'), sum(s[3] for s in seats[k] if s[2] == 'N'), len(ranks.get(k, {}))))
    print('ranks without seats:', sorted(set(ranks) - set(seats)))


if __name__ == '__main__':
    if len(sys.argv) != 3:
        raise SystemExit(__doc__)
    main(sys.argv[1], sys.argv[2])
