"""One-off: turn the text of the members' NIT guide (PDF, 2025-26 cycle) into tools/nit_matrix/data/guide.json.
Usage: python tools/nit_matrix/parse_guide.py <guide.txt>   (text made with pypdf, one '=== PAGE n ===' line per page)"""
import io, json, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__))
KEYS = {'NIT Tiruchirappalli': 'nitt', 'NIT Trichy': 'nitt', 'NIT Rourkela': 'nitr', 'NIT Karnataka Surathkal': 'nitk', 'NITK Surathkal': 'nitk', 'NIT Calicut': 'nitc',
        'NIT Warangal': 'nitw', 'MNIT Jaipur': 'mnit', 'VNIT Nagpur': 'vnit', 'NIT Durgapur': 'nitdgp', 'NIT Silchar': 'nits', 'NIT Patna': 'nitp', 'NIT Jalandhar': 'nitj',
        'MNNIT Allahabad': 'mnnit', 'NIT Delhi': 'nitd', 'SVNIT Surat': 'svnit', 'NIT Srinagar': 'nitsri', 'MANIT Bhopal': 'manit', 'NIT Jamshedpur': 'nitjsr',
        'NIT Meghalaya': 'nitm', 'NIT Kurukshetra': 'nitkkr', 'NIT Raipur': 'nitrr', 'NIT Hamirpur': 'nith', 'NIT Puducherry': 'nitpy', 'NIT Agartala': 'nita',
        'NIT Andhra Pradesh': 'nitandhra', 'NIT Arunachal Pradesh': 'nitarp', 'NIT Goa': 'nitgoa', 'NIT Manipur': 'nitmn', 'NIT Mizoram': 'nitmz', 'NIT Nagaland': 'nitn',
        'NIT Sikkim': 'nitsk', 'NIT Uttarakhand': 'nituk'}
def clean(s):
    s = re.sub(r'&(\w*);', r'&\1', s).replace('Rs.', '₹').replace(' w/ ', ' with ')
    return re.sub(r'\s+', ' ', s).strip()
raw = io.open(sys.argv[1], encoding='utf-8').read().replace('\r\n', '\n')
pages = {}
for m in re.finditer(r'=== PAGE (\d+) ===\n(.*?)(?=\n=== PAGE|\Z)', raw, re.S):
    pages[int(m.group(1))] = m.group(2).split('\n')[10:] if int(m.group(1)) > 1 else m.group(2).split('\n')

# ---- SWOT cards (pages 8-18)
swot = {}
for p in range(8, 19):
    cur = sec = None
    for ln in pages[p]:
        m = re.match(r'^(#\d+|—)\s+(.+)$', ln)
        if m and m.group(2).strip() in KEYS:
            cur = {'k': KEYS[m.group(2).strip()], 'S': [], 'W': [], 'O': [], 'T': []}; swot[cur['k']] = cur; sec = None; continue
        if cur is None: continue
        if sec is None and ' · ' in ln and 'reg' not in cur:
            parts = [x.strip() for x in ln.split(' · ')]; cur['reg'] = parts[1]
            sm = re.search(r'Score ([\d.]+)', ln); cur['score'] = float(sm.group(1)) if sm else None; continue
        if ln.strip() in ('STRENGTHS', 'WEAKNESSES', 'OPPORTUNITIES', 'THREATS'): sec = ln.strip()[0]; continue
        if sec and ln.startswith('•'): cur[sec].append(clean(ln[1:])); continue
        if sec and ln.strip() and not ln.startswith(('SECTION', ' ')) and cur[sec] and not re.match(r'^(Mid-tier|Band-listed|Top-25|The |Continued|Nine )', ln):
            cur[sec][-1] = clean(cur[sec][-1] + ' ' + ln)
assert len(swot) == 31, len(swot)
for v in swot.values(): assert all(len(v[q]) >= 2 for q in 'SWOT'), v

# ---- clusters (pages 19-20)
txt = '\n'.join(pages[19] + pages[20])
clusters = []
for m in re.finditer(r'^([^\n]+?)\s+demand (\d+)/100\n(.+?)\nHOST NITs\n(.+?)\nSAMPLE FUTURE JOBS\n(.+?)(?=\n[^\n]+demand \d+/100|\Z)', txt, re.S | re.M):
    hosts = [h.strip() for h in clean(m.group(4)).split(',')]
    clusters.append({'n': clean(m.group(1)), 'demand': int(m.group(2)), 'd': clean(m.group(3)), 'hosts': [KEYS[h] for h in hosts], 'jobs': [j.strip() for j in clean(m.group(5)).split(',')]})
assert len(clusters) == 10, len(clusters)
CN = [c['n'] for c in clusters]

# ---- CoE x college x branch (pages 21-23)
lines = [l.strip() for p in (21, 22, 23) for l in pages[p] if l.strip()]
names = set(KEYS) | {'NIT Arunachal'}
rows, cur = [], None
for ln in lines:
    if ln in names: cur = [ln]; rows.append(cur)
    elif cur is not None and not ln.startswith('53 Centres') and ln not in ('NIT', 'Centre of Excellence', 'Cluster', 'Mapped branch(es)'): cur.append(ln)
coes = []
for r in rows:
    nit = r[0]; rest = r[1:]
    if nit == 'NIT Arunachal': nit = 'NIT Arunachal Pradesh'; rest = rest[1:]
    t = clean(' '.join(rest)); c = next(x for x in CN if x in t)
    coes.append({'k': KEYS[nit], 'n': t[:t.rindex(c)].strip(), 'c': CN.index(c), 'br': t[t.rindex(c) + len(c):].strip()})
print(len(swot), 'swot', len(clusters), 'clusters', len(coes), 'centres in', len({c['k'] for c in coes}), 'NITs')
json.dump({'swot': swot, 'clusters': clusters, 'coes': coes}, io.open(os.path.join(HERE, 'data', 'guide.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
