"""Build app/data/jac/cutoffs.json for /jac-delhi-analytics from the official JAC Delhi OR-CR (closing rank) PDFs.

Source: jacdelhi.admissions.nic.in/or-cr/ (each university publishes its own PDF per round; downloaded Nov 2026).
Files are named YEAR_rROUND_UNIV.pdf in one folder, e.g. 2026_r1_DTU.pdf. Rounds used: 2026 Rounds 1-4, 2025 Round 1 and Round 5
(DSEU 2025 was not published there), 2024 Round 5. IIIT-D Round 1 is left out (see SKIP).

usage: python -I tools/jac/build_cutoffs.py PDF_FOLDER

Readers (tools/jac/parse_orcr.py): DTU, NSUT and DSEU by word positions (checked against the table reader: they agree on every
DTU and DSEU value; NSUT 2024-25 cells are split by the table reader, so words are used); IGDTUW and IIIT-D by the table reader.
Closing ranks are JEE Main 2026 (or that year's) Common Rank List ranks; IIIT-D values are the JEE ranks of its "Without Bonus" table.

Output: {rounds: [{id, year, round}], cats: KEEP, univ: {code: {...}}, rows: [{u, b, n, r: {round id: [rank or null per cat]}}]}
"""
import glob
import json
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import parse_orcr as P  # noqa: E402

OUT = os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))), 'app', 'data', 'jac', 'cutoffs.json')
ROUNDS = [('2024-5', 2024, 5), ('2025-1', 2025, 1), ('2025-5', 2025, 5), ('2026-1', 2026, 1), ('2026-2', 2026, 2), ('2026-3', 2026, 3), ('2026-4', 2026, 4)]
# IIIT-D Round 1 sheets (2025, 2026) print the IIIT-D rank before the JEE rank and wrap digits across cells: not read reliably, left out
SKIP = {('2025-1', 'IIITD'), ('2026-1', 'IIITD')}

NAMES = {
    'DTU': {'CSE': 'Computer Science and Engineering', 'CSDA': 'Computer Science and Engineering (Data Science and Analytics)', 'IT': 'Information Technology',
            'ITCS': 'Information Technology (Cyber Security)', 'SE': 'Software Engineering', 'MCE': 'Mathematics and Computing',
            'ECE': 'Electronics and Communication Engineering', 'VLSI': 'Electronics Engineering (VLSI Design and Technology)', 'EE': 'Electrical Engineering',
            'ME': 'Mechanical Engineering', 'MAE': 'Mechanical and Automation Engineering', 'MAM': 'Mechanical Engineering (Automotive Engineering)',
            'EP': 'Engineering Physics', 'CHE': 'Chemical Engineering', 'CE': 'Civil Engineering', 'PIE': 'Production and Industrial Engineering',
            'ENE': 'Environmental Engineering', 'BT': 'Bio-Technology'},
    'NSUT': {'CSAI': 'Computer Science and Engineering (Artificial Intelligence)', 'CSE': 'Computer Science and Engineering', 'CSDS': 'Computer Science and Engineering (Data Science)',
             'IT': 'Information Technology', 'ITNS': 'Information Technology (Network and Information Security)', 'MAC': 'Mathematics and Computing',
             'ECE': 'Electronics and Communication Engineering', 'EVDT': 'Electronics Engineering (VLSI Design and Technology)', 'EE': 'Electrical Engineering',
             'ICE': 'Instrumentation and Control Engineering', 'ME': 'Mechanical Engineering', 'BT': 'Bio-Technology',
             'CSDA': 'Computer Science and Engineering (Big Data Analytics), East Campus', 'CIOT': 'Computer Science and Engineering (Internet of Things), East Campus',
             'ECAM': 'Electronics and Communication Engineering (AI and Machine Learning), East Campus', 'MEEV': 'Mechanical Engineering (Electric Vehicles), West Campus',
             'CE': 'Civil Engineering, West Campus', 'GI': 'Geoinformatics, West Campus'},
    'IGDTUW': {'CSEAI': 'Computer Science and Engineering (Artificial Intelligence)', 'CSE': 'Computer Science and Engineering', 'CSECYSEC': 'Computer Science and Engineering (Cyber Security)',
               'ECEAI': 'Electronics and Communication Engineering (Artificial Intelligence)', 'ECE': 'Electronics and Communication Engineering', 'IT': 'Information Technology',
               'AIML': 'Artificial Intelligence and Machine Learning', 'MAE': 'Mechanical and Automation Engineering', 'RAIE': 'Robotics and Artificial Intelligence Engineering',
               'DMAM': 'Dual Degree: B.Tech Mechanical and Automation + MBA', 'MAC': 'Mathematics and Computing'},
    'IIITD': {'CSE': 'Computer Science and Engineering', 'ECE': 'Electronics and Communication Engineering', 'CSAM': 'Computer Science and Applied Mathematics',
              'CSD': 'Computer Science and Design', 'CSSS': 'Computer Science and Social Sciences', 'CSB': 'Computer Science and Biosciences',
              'CSAI': 'Computer Science and Artificial Intelligence', 'EVE': 'Electronics and VLSI Engineering', 'CSECON': 'Computer Science and Economics'},
    'DSEU': {'ECE01': 'Electronics and Communication Engineering, Ambedkar DSEU Shakarpur-1 Campus', 'MEN01': 'Mechanical Engineering, Aryabhatt DSEU Ashok Vihar Campus',
             'AIE02': 'Artificial Intelligence, Bhai Parmanand DSEU Campus', 'DSE02': 'Data Science, Bhai Parmanand DSEU Campus',
             'NSW02': 'Network Engineering and Security, DSEU Dwarka Campus', 'DSS03': 'Data Science, DSEU Okhla Campus',
             'PAMS03': 'Production Engineering (Advanced Manufacturing), DSEU Okhla Campus', 'RAIS03': 'Robotics and Artificial Intelligence, DSEU Okhla Campus',
             'CSC02': 'Computer Science and Engineering, DSEU Pusa Campus', 'EEC02': 'Electrical Engineering, DSEU Pusa Campus', 'AIW03': 'Artificial Intelligence, DSEU Ranhola Campus',
             'CSS02': 'Computer Science and Engineering, G B Pant DSEU Okhla Campus', 'ECS02': 'Electronics and Communication Engineering, G B Pant DSEU Okhla Campus',
             'MES02': 'Mechanical Engineering, G B Pant DSEU Okhla Campus', 'CSN03': 'Computer Science and Engineering, Guru Nanak Dev DSEU Rohini Campus',
             # 2024 courses no longer offered
             'PTC02': 'Printing Technology, DSEU Pusa Campus (2024)', 'DAE02': 'Data Analytics, Bhai Parmanand DSEU Campus (2024)', 'DAS03': 'Data Analytics, DSEU Okhla Campus (2024)',
             'CEN01': 'Civil Engineering, Aryabhatt DSEU Ashok Vihar Campus (2024)', 'TEN05': 'Tool Engineering (2024)', 'MEES03': 'Mechanical Engineering (2024)',
             'NSS03': 'Network Engineering and Security, DSEU Okhla Campus (2024)'},
}


def branch_key(univ, label, names):
    if univ == 'DTU':
        text = label[2:] if label.startswith('N:') else names.get(label, '')
        text = re.sub(r'([a-z])([A-Z])', r'\1 \2', text).replace('&', ' and ')
        return P.dtu_code(text)
    k = re.sub(r'[^A-Za-z0-9]', '', label).upper()
    return k if k in NAMES[univ] else None


def read(univ, path):
    if univ in ('DTU', 'NSUT', 'DSEU'):
        r = P.parse_words(univ, path)
        if not r['rows']:
            r = P.parse(univ, path)
    else:
        r = P.parse(univ, path)
    return r


def main(folder):
    rows = {}
    for rid, y, rd in ROUNDS:
        for univ in NAMES:
            path = os.path.join(folder, f'{y}_r{rd}_{univ}.pdf')
            if (rid, univ) in SKIP:
                print('skipped', os.path.basename(path))
                continue
            if not os.path.exists(path):
                print('missing', os.path.basename(path))
                continue
            r = read(univ, path)
            names = r.get('names') or {}
            n = 0
            for label, vals in r['rows'].items():
                b = branch_key(univ, label, names)
                if not b:
                    print('  unmatched', univ, rid, label)
                    continue
                rec = rows.setdefault((univ, b), {'u': univ, 'b': b, 'n': NAMES[univ][b], 'r': {}})
                cur = rec['r'].setdefault(rid, [None] * len(P.KEEP))
                for c, v in vals.items():
                    i = P.KEEP.index(c)
                    if cur[i] is None:
                        cur[i] = v
                        n += 1
            print(rid, univ, 'values', n)
    data = {'rounds': [{'id': rid, 'year': y, 'round': rd} for rid, y, rd in ROUNDS], 'cats': P.KEEP,
            'rows': sorted(rows.values(), key=lambda r: (list(NAMES).index(r['u']), list(NAMES[r['u']]).index(r['b']))),
            'source': 'JAC Delhi OR-CR: official category closing ranks of DTU, NSUT, IGDTUW, IIIT-Delhi and DSEU (jacdelhi.admissions.nic.in)'}
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    with open(OUT, 'w', encoding='utf-8') as f:
        json.dump(data, f, ensure_ascii=False, separators=(',', ':'))
    print('rows', len(data['rows']), 'bytes', os.path.getsize(OUT))


if __name__ == '__main__':
    main(sys.argv[1])
