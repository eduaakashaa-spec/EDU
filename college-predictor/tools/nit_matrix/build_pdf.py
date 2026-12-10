"""Build the members' PDF of the NIT Decision Matrix (app/data/nit_matrix/NIT-Decision-Matrix.pdf) from the same data as the tool.
Needs Playwright Chromium.  Run from college-predictor/:  python tools/nit_matrix/build_pdf.py   (add --html to keep the intermediate page)"""
import html, io, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from build import load, ROOT, HERE

E = html.escape
N, CL, CO, META = load()
NM = {n['k']: n for n in N}
rk = lambda n: '#%d' % n['rank'] if n['rank'] is not None else n['band']
lakh = lambda v: '—' if v is None else '₹%s L' % ('%.1f' % v).rstrip('0').rstrip('.')
pct = lambda v: '—' if v is None else '%d%%' % round(v)
yr = lambda n, y: n['r' + y] if n['r' + y] is not None else (n['b' + y] or 'band')
move = lambda n: n['r23'] - n['rank'] if n['r23'] is not None and n['rank'] is not None else None

CSS = """
@page{size:A4;margin:16mm 14mm 18mm}
*{box-sizing:border-box}html{-webkit-print-color-adjust:exact;print-color-adjust:exact}
body{margin:0;font-family:'Plus Jakarta Sans',system-ui,sans-serif;font-size:10pt;line-height:1.45;color:#0E1B3D;background:#FBF7EE}
h1,h2,h3{font-family:'Fraunces',Georgia,serif;color:#0E3A8A;margin:0;line-height:1.15}
h2{font-size:21pt;margin-bottom:3mm}h3{font-size:12pt}
em{color:#FF6B0A;font-style:italic}
.eb{font-family:'JetBrains Mono',monospace;font-size:7.5pt;letter-spacing:.16em;text-transform:uppercase;color:#FF6B0A;font-weight:600;margin-bottom:1.5mm}
.lead{color:#5A6278;margin:0 0 4mm;max-width:165mm}
.sec{break-before:page}
.cover{height:262mm;margin:-16mm -14mm -18mm;padding:26mm 20mm;background:radial-gradient(circle at 85% 12%,rgba(255,107,10,.5),transparent 42%),linear-gradient(150deg,#071A44,#0E3A8A 70%,#1650c0);color:#fff;display:flex;flex-direction:column;break-after:page}
.cover .wm{font-family:'Fraunces',serif;font-size:20pt;font-weight:700}.cover .wm b{color:#FF8A3D}
.cover h1{color:#fff;font-size:44pt;margin:34mm 0 6mm}.cover h1 em{color:#FF8A3D}
.cover p{font-size:12pt;max-width:130mm;opacity:.92}
.cover .meta{margin-top:auto;font-family:'JetBrains Mono',monospace;font-size:8pt;letter-spacing:.12em;line-height:1.9;opacity:.9}
.grid{display:grid;gap:3.5mm}.g2{grid-template-columns:1fr 1fr}.g3{grid-template-columns:repeat(3,1fr)}.g4{grid-template-columns:repeat(4,1fr)}
.card{background:#FFFDF7;border:.3mm solid #E8DFC8;border-radius:3mm;padding:3.5mm 4mm;break-inside:avoid}
.card.nav{background:#0E3A8A;color:#fff;border-color:#0E3A8A}.card.nav h3{color:#fff}
.card.or{background:#FFF1E6;border-color:#ffd2b3}
.stat{font-family:'Fraunces',serif;font-size:22pt;color:#0E3A8A;line-height:1}.stat small{display:block;font-family:'Plus Jakarta Sans';font-size:8pt;color:#5A6278;margin-top:1.5mm;line-height:1.35}
.badge{display:inline-block;font-family:'JetBrains Mono',monospace;font-size:7pt;font-weight:700;padding:.6mm 2.2mm;border-radius:9mm;background:#E7EEFB;color:#0E3A8A}
.badge.o{background:#FF6B0A;color:#fff}.badge.g{background:#dff5ea;color:#1F8B5C}.badge.r{background:#fde2e2;color:#C23A3A}
table{border-collapse:collapse;width:100%;font-size:8.6pt}th,td{padding:1.5mm 2mm;border-bottom:.2mm solid #E8DFC8;text-align:left;vertical-align:top}
th{font-family:'JetBrains Mono',monospace;font-size:7pt;letter-spacing:.08em;text-transform:uppercase;color:#5A6278;background:#F5EFDF}
tr{break-inside:avoid}td.n,th.n{text-align:right;font-family:'JetBrains Mono',monospace;white-space:nowrap}
.bar{height:2.6mm;border-radius:2mm;background:#EEE7D6;overflow:hidden}.bar i{display:block;height:100%;background:#0E3A8A}.bar i.o{background:#FF6B0A}
.sb td{padding:1.25mm 1.6mm;font-size:8.2pt}.mp td{padding:1.05mm 1.8mm;font-size:8pt}
.cols{column-count:2;column-gap:3.5mm}.cols .card{margin-bottom:3.5mm}
.note{font-size:8pt;color:#5A6278;margin-top:2mm}
ul{margin:0;padding-left:4.2mm}li{margin-bottom:.6mm}
.sw{display:grid;grid-template-columns:1fr 1fr;gap:1.6mm;margin-top:2mm}
.sw div{border-radius:2mm;padding:1.8mm 2.4mm;font-size:8pt;line-height:1.38}
.sw b{display:block;font-family:'JetBrains Mono',monospace;font-size:6.6pt;letter-spacing:.1em;margin-bottom:.8mm}
.S{background:#eef9f3}.S b{color:#16744a}.W{background:#fff7e0}.W b{color:#8a6500}.O{background:#E7EEFB}.O b{color:#0E3A8A}.T{background:#fdeeee}.T b{color:#b42323}
.hd{display:flex;justify-content:space-between;gap:3mm;align-items:baseline}.hd span{font-size:8pt;color:#5A6278}
.kv{font-size:8pt;color:#5A6278;margin-top:1mm}.kv b{color:#0E1B3D}
.ws td,.ws th{border:.25mm solid #cfc5a8;height:9.2mm;text-align:center}.ws td:first-child{text-align:left;width:38mm}
.tick{display:inline-block;width:3.4mm;height:3.4mm;border:.3mm solid #0E3A8A;border-radius:.8mm;margin-right:2mm;vertical-align:-0.6mm}
.callout{border-left:1.2mm solid #FF6B0A;background:#FFF1E6;border-radius:0 2mm 2mm 0;padding:2.5mm 4mm;margin:3mm 0;break-inside:avoid;font-size:9pt}
"""

def scoreboard():
    rows = ''
    for n in N:
        m = move(n)
        mv = '' if m in (None, 0) else '<span class="badge %s">%s%d</span>' % ('g' if m > 0 else 'r', '▲' if m > 0 else '▼', abs(m))
        bar = '<div class="bar"><i class="%s" style="width:%s%%"></i></div>' % ('o' if n['rank'] and n['rank'] <= 25 else '', n['score']) if n['score'] else ''
        rows += '<tr><td class="n"><b>%s</b></td><td style="white-space:nowrap"><b>%s</b> <span style="color:#5A6278;font-size:7.4pt">· %s · %s</span></td><td class="n">%s</td><td style="width:26mm;vertical-align:middle">%s</td><td class="n">%s</td><td class="n">%s</td><td class="n">%s → %s → %s</td><td>%s</td></tr>' % (
            rk(n) if n['rank'] else '—', E(n['n']), E(n['st']), n['reg'], n['score'] or 'band ' + n['band'], bar, lakh(n['med']), pct(n['pl']), yr(n, '23'), yr(n, '24'), n['rank'] or n['band'], mv)
    return '<table class="sb"><tr><th class="n">2025</th><th>NIT</th><th class="n">Score</th><th></th><th class="n">Median</th><th class="n">Placed</th><th class="n">2023 → 2024 → 2025</th><th>Move</th></tr>%s</table>' % rows

def swot_card(n):
    cs = [c for c in CO if c['k'] == n['k']]
    q = ''.join('<div class="%s"><b>%s</b><ul>%s</ul></div>' % (k, t, ''.join('<li>%s</li>' % E(x) for x in n[k])) for k, t in (('S', 'STRENGTHS'), ('W', 'WEAKNESSES'), ('O', 'OPPORTUNITIES'), ('T', 'THREATS')))
    return '<div class="card"><div class="hd"><h3>%s</h3><span class="badge o">NIRF %s</span></div><div class="kv">%s, %s · %s%s · median <b>%s</b> · placed <b>%s</b></div><div class="sw">%s</div>%s</div>' % (
        E(n['n']), rk(n), E(n['city']), E(n['st']), n['reg'], ' · score <b>%s</b>' % n['score'] if n['score'] else '', lakh(n['med']), pct(n['pl']), q,
        '<div class="kv"><b>Centres:</b> %s</div>' % E('; '.join(c['n'] for c in cs)) if cs else '')

def body():
    ranked = [n for n in N if n['rank'] is not None]
    up = sorted([n for n in N if (move(n) or 0) >= 4], key=lambda n: -move(n)); dn = sorted([n for n in N if (move(n) or 0) <= -4], key=move)
    b = '<div class="cover"><div class="wm">Edu<b>Aakashaa</b></div><div class="eb" style="margin-top:10mm;color:#FF8A3D">Members\' report · all 31 NITs · JoSAA · CSAB · DASA</div><h1>The NIT <em>Decision Matrix</em></h1><p>SWOT, Centres of Excellence and future jobs for every National Institute of Technology, with a scoreboard, a three-year trend and a worksheet for student and parent to fill in together.</p><div class="meta">NIRF ENGINEERING 2023 · 2024 · 2025<br>MEDIAN SALARY AND PLACEMENT RATE: %s BATCH<br>PREPARED 10 DECEMBER 2026 · FOR EDUAAKASHAA MEMBERS ONLY<br>WWW.EDUAAKASHAA.COM · +91 80157 22706</div></div>' % META['medYear']
    b += '<div class="eb">Read this first</div><h2>How to use this <em>report</em></h2><p class="lead">Choosing an NIT is a four-year decision. This report puts ranking data, each institute\'s own placement figures and a map of funded research centres side by side, so that the family can decide on evidence. The interactive version on the members\' portal lets you re-rank the NITs on your own weights.</p>'
    b += '<div class="grid g4">%s</div>' % ''.join('<div class="card"><div class="stat">%s<small>%s</small></div></div>' % x for x in (('31', 'NITs covered; %d inside the NIRF Engineering top 100' % len(ranked)), (len([n for n in ranked if n['rank'] <= 25]), 'in the top 25: Trichy, Rourkela, Surathkal, Calicut'), (len(CO), 'named Centres of Excellence across %d NITs' % len({c['k'] for c in CO})), (len(CL), 'research clusters linked to future job roles')))
    b += '<div class="grid g3" style="margin-top:4mm">%s</div>' % ''.join('<div class="card"><h3>%s</h3><p style="margin:1.5mm 0 0">%s</p></div>' % x for x in (('1 · Sit down together', 'Set aside an hour with your son or daughter. Read the scoreboard and the SWOT pages for the NITs within reach of the expected rank.'), ('2 · Shortlist 8 to 10', 'Tick them on the shortlist page near the end. Use rank, region and the Centres of Excellence map as your guide.'), ('3 · Score as a family', 'Student and parent each score every shortlisted NIT on six factors. A gap of three or more is the conversation to have.')))
    b += '<h3 style="margin-top:6mm">Read the rankings by your child\'s rank</h3><div class="grid g3" style="margin-top:2mm">%s</div>' % ''.join('<div class="card"><span class="badge o">%s</span><h3 style="margin-top:2mm;font-size:11pt">%s</h3><p style="margin:1.5mm 0 0;font-size:9pt">%s</p></div>' % x for x in (('CRL under 20,000', 'Chase research and reputation', 'Research (RPC) and Perception (PR) matter most. Your child can handle the pace at research-strong NITs.'), ('CRL 20,000–60,000', 'Look for balance', 'Choose the best mix of Graduation Outcomes (GO) and Teaching (TLR). A mid-ranked NIT with a strong placement record often serves better.'), ('CRL above 60,000', 'Weight outcomes, not fear', 'Do not avoid a good NIT your child can get into. Put Graduation Outcomes and Perception first; recruiter pull separates outcomes more than difficulty does.')))
    b += '<div class="callout"><b>What the figures are.</b> Ranks and scores are NIRF Engineering. Median salary and placement rate are what each NIT reported to NIRF for its %s four-year UG batch. SWOT points and the Centres of Excellence map come from the EduAakashaa members\' guide for the 2025–26 cycle. Everything here is for planning: it does not guarantee admission or placement.</div>' % META['medYear']
    b += '<div class="sec"><div class="eb">Section 1 · Scoreboard</div><h2>All 31 NITs at a <em>glance</em></h2><p class="lead">NIRF Engineering 2025 rank and score, the median salary and placement rate reported to NIRF, and the rank in each of the last three years.</p>%s<p class="note">"—" = not available when compiled. Move = places gained or lost between NIRF 2023 and 2025, shown only for NITs ranked in both years. Bands (101-150 and so on) carry no published score.</p></div>' % scoreboard()
    tl = lambda L, c: ''.join('<tr><td><b>%s</b></td><td class="n">%s → %s → %s</td><td class="n"><span class="badge %s">%s%d</span></td></tr>' % (E(n['n']), yr(n, '23'), yr(n, '24'), n['rank'], c, '▲' if c == 'g' else '▼', abs(move(n))) for n in L)
    b += '<div class="sec"><div class="eb">Section 2 · Three-year view</div><h2>Who is climbing, who is <em>slipping</em></h2><p class="lead">One year is noise; three years is a signal. These are the NITs that moved four or more places between NIRF 2023 and 2025.</p><div class="grid g2"><div class="card"><h3 style="color:#1F8B5C">Climbing</h3><table>%s</table></div><div class="card"><h3 style="color:#C23A3A">Slipping</h3><table>%s</table></div></div>' % (tl(up, 'g'), tl(dn, 'r'))
    b += '<div class="grid g3" style="margin-top:4mm"><div class="card"><h3>Steady at the top</h3><p style="margin:1.5mm 0 0">NIT Trichy has held rank 9 in all three years.</p></div><div class="card"><h3>Back in the top 100</h3><p style="margin:1.5mm 0 0">NIT Jamshedpur (82), NIT Hamirpur (97) and NIT Puducherry (99) were in a band in 2023.</p></div><div class="card"><h3>Out of the top 100</h3><p style="margin:1.5mm 0 0">NIT Agartala, NIT Goa and NIT Manipur were ranked in 2023 and are now in a band.</p></div></div><div class="callout">A falling trend is a question to ask, not a verdict. Check whether the placement and teaching scores fell too, or only research and perception. Between ranks 50 and 99 the scores sit within about ten points of each other.</div><p class="note">2023 and 2024 ranks were read from published copies of the NIRF lists; four 2024 ranks rest on a single copy (Durgapur, Meghalaya, Raipur, Puducherry). Confirm on nirfindia.org.</p></div>'
    b += '<div class="sec"><div class="eb">Section 3 · SWOT</div><h2>SWOT for <em>every NIT</em></h2><p class="lead">In NIRF order. Strengths and weaknesses describe the institute today; opportunities and threats describe where it is heading.</p><div class="cols">%s</div><p class="note">SWOT points are from the members\' guide (2025–26 cycle) and quote NIRF 2025 scores and that cycle\'s placement brochures.</p></div>' % ''.join(swot_card(n) for n in N)
    b += '<div class="sec"><div class="eb">Section 4 · Centres of Excellence</div><h2>Where the real <em>labs</em> are</h2><p class="lead">A Centre of Excellence is a funded lab, often backed by industry or a government department. Two semesters in one is among the strongest things a B.Tech student can add to a CV. The demand score is an editorial index for 2026–2030.</p><div class="cols">%s</div></div>' % ''.join(
        '<div class="card"><div class="hd"><h3 style="font-size:11pt">%s</h3><span class="badge %s">%d/100</span></div><div class="bar" style="margin:1.5mm 0"><i class="%s" style="width:%d%%"></i></div><p style="margin:0;font-size:8.6pt">%s</p><div class="kv"><b>Hosts:</b> %s</div><div class="kv"><b>Leads to:</b> %s</div></div>' % (E(c['n']), 'o' if c['demand'] >= 85 else '', c['demand'], 'o' if c['demand'] >= 85 else '', c['demand'], E(c['d']), E(', '.join(NM[k]['n'] for k in c['hosts'])), E(', '.join(c['jobs']))) for c in sorted(CL, key=lambda c: -c['demand']))
    b += '<div class="sec"><div class="eb">Section 5 · The full map</div><h2>Centre × NIT × <em>branch</em></h2><table class="mp"><tr><th>NIT</th><th>Centre</th><th>Cluster</th><th>Branches that benefit</th></tr>%s</table><p class="note">%d centres in %d NITs. The list is not exhaustive: NITs open and rename centres often, so confirm on the institute\'s research page.</p></div>' % (''.join('<tr><td><b>%s</b></td><td>%s</td><td>%s</td><td>%s</td></tr>' % (E(NM[c['k']]['n']), E(c['n']), E(CL[c['c']]['n']), E(c['br'])) for c in sorted(CO, key=lambda c: N.index(NM[c['k']]))), len(CO), len({c['k'] for c in CO}))
    col = lambda t, sub, a, s, w: '<div class="card"><h3>%s</h3><p class="note" style="margin:1mm 0 2mm">%s</p><ul>%s</ul><h3 style="font-size:10pt;margin-top:3mm">Signals to look for</h3><ul>%s</ul><p class="note"><b>Why it helps:</b> %s</p></div>' % (t, sub, ''.join('<li>%s</li>' % x for x in a), ''.join('<li>%s</li>' % x for x in s), w)
    b += '<div class="sec"><div class="eb">Section 6 · Decision</div><h2>Higher studies or a <em>job</em>?</h2><p class="lead">Both routes are sound. What changes is which centre your child joins during B.Tech.</p><div class="grid g2">%s%s</div></div>' % (
        col('Aiming for MS, PhD or an IIM', 'Pick centres with strong research output', ['CECASE, NIT Trichy: surface science, PhD pipeline', 'CERE, NIT Rourkela: renewable energy', 'Steel Research Centre, NIT Rourkela: funded with SAIL', 'Materials Research Centre, MNIT Jaipur', 'AI and ML labs at MNNIT Allahabad and NITK Surathkal'], ['A high RPC score in NIRF (papers, patents)', 'Faculty running sponsored projects above ₹1 crore', 'Departments with DST-FIST or ANRF grants', 'Undergraduates named on published papers'], 'two or more semesters in a centre earns a recommendation letter from a principal investigator, and a co-authored paper is the strongest differentiator in an MS application.'),
        col('Aiming for a campus job', 'Pick centres with strong industry partners', ['Siemens CoE, NIT Warangal', '5G Use-Case Labs at NIT Warangal and MNNIT Allahabad', 'STEP incubator, NITK Surathkal: founder track', 'TBI-VNIT Nagpur and MIIC, MNIT Jaipur', 'CoE in Artificial Intelligence, MANIT Bhopal'], ['A high GO score in NIRF (placement rate, median package)', 'The median package, not the highest one', 'A recruiter mix across technology, core and finance', 'Internships that convert to offers', 'Alumni in the city where your child wants to work'], 'a centre project on the CV shows real engineering work, and industry partners often recruit from the centres they fund.'))
    tips = [('Look at the three-year trend, not one year', 'A single year can fluctuate. Three falling years in a row is a real warning.'), ('Compare branch placement and median, not the highest package', 'The median tells you what your child is likely to earn.'), ("Match one Centre of Excellence to your child's interest", 'A student who never enters the labs on campus leaves value on the table.'), ('Verify DASA and CIWG status', 'The CIWG fee is the biggest concession for Gulf families. The 2025–26 guide recorded NIT Mizoram as outside DASA: check the current list.'), ('Visit one campus, or attend a virtual open day', 'Hostel, internet, food and distance from an airport matter for four years.'), ('Keep the home-state NIT as Plan B', 'Home-state quotas can admit a student tens of thousands of ranks lower than the all-India quota.'), ('Talk to current students, not only toppers', 'Ask five students about labs, hostels and access to faculty.'), ('Do not optimise only for the highest-ranked NIT', 'The right centre and branch at a lower-ranked NIT can beat the wrong branch at a top one.'), ('Do not rely on aggregator sites for placement numbers', "Use the institute's own placement page or its NIRF data sheet."), ('Do not leave JoSAA choices to the last week', 'Do a mock choice-filling four to six weeks before the deadline.')]
    b += '<div class="sec"><div class="eb">Section 7 · Method and tips</div><h2>How to check an NIT <em>yourself</em></h2><table><tr><th>NIRF parameter</th><th class="n">Weight</th><th>What it measures</th></tr>%s</table>' % ''.join('<tr><td><b>%s</b></td><td class="n">%s</td><td>%s</td></tr>' % x for x in (('TLR · Teaching, Learning & Resources', '30%', 'Faculty quality, faculty–student ratio, PhDs awarded, facilities.'), ('RPC · Research & Professional Practice', '30%', 'Publications, citations, patents, sponsored research, consultancy.'), ('GO · Graduation Outcomes', '20%', 'Placement and higher-studies rate, median package.'), ('OI · Outreach & Inclusivity', '10%', 'Diversity by gender, region and social group.'), ('PR · Perception', '10%', 'How employers, academics and the public rate the institute.')))
    b += '<h3 style="margin-top:5mm">Ten do\'s and don\'ts for parents</h3><table style="margin-top:2mm">%s</table></div>' % ''.join('<tr><td class="n"><span class="badge %s">%s</span></td><td><b>%s</b></td><td>%s</td></tr>' % ('g' if i < 7 else 'r', 'DO' if i < 7 else "DON'T", E(t[0]), E(t[1])) for i, t in enumerate(tips))
    half = (len(N) + 1) // 2
    lst = lambda L: ''.join('<tr><td><span class="tick"></span><b>%s</b> <span style="color:#5A6278">· %s · %s</span></td><td class="n">%s</td></tr>' % (E(n['n']), E(n['st']), n['reg'], rk(n)) for n in L)
    b += '<div class="sec"><div class="eb">Section 8 · Worksheet · step 1</div><h2>Shortlist your <em>8 to 10</em> NITs</h2><p class="lead">Print this page. Go through all 31 together and tick the ones you both want to look at closely. Twelve at most.</p><div class="grid g2"><table>%s</table><table>%s</table></div></div>' % (lst(N[:half]), lst(N[half:]))
    F = [('Academic rigour fit', 'Will my child cope with the pace and the curve?'), ('Placement strength', 'Branch-wise placement, median package, recruiters.'), ('Branch interest match', "Does the branch match my child's interest?"), ('Campus & location', 'Climate, distance, food, language, safety, hostel.'), ('CoE alignment', 'A centre in a field my child is curious about?'), ('Cost & access', 'Fees, travel from the Gulf, scholarships.')]
    b += '<div class="sec"><div class="eb">Section 8 · Worksheet · step 2</div><h2>Score each NIT: student <em>and</em> parent</h2><p class="lead">Each of you scores every shortlisted NIT from 1 (poor fit) to 10 (perfect fit). Write the student\'s score and the parent\'s score in each box as S / P.</p><div class="grid g3">%s</div>' % ''.join('<div class="card" style="padding:2mm 3mm"><b style="font-size:8.6pt">%d. %s</b><div class="note" style="margin:0">%s</div></div>' % (i + 1, f[0], f[1]) for i, f in enumerate(F))
    b += '<table class="ws" style="margin-top:4mm"><tr><th>NIT</th>%s<th>Total<br>S / P</th></tr>%s</table><div class="callout"><b>Reading the result.</b> Where the two scores differ by 3 or more, talk it through before you fill choices. Add up both totals: the NIT with the highest combined score is usually a safer choice than one that only the student or only the parent prefers.</div></div>' % (''.join('<th>%s</th>' % f[0] for f in F), ''.join('<tr><td>%d.</td>%s</tr>' % (i + 1, '<td></td>' * 7) for i in range(12)))
    b += '<div class="sec"><div class="eb">Closing</div><h2>Sources and <em>disclaimer</em></h2><table>%s</table>' % ''.join('<tr><td style="width:62mm"><b>%s</b></td><td>%s</td></tr>' % x for x in (('nirfindia.org, Engineering rankings', 'Ranks and scores for 2025. The 2023 and 2024 ranks were read from published copies of the NIRF lists.'), ("Each NIT's NIRF data submission", 'Median salary and share placed, %s four-year UG batch.' % META['medYear']), ("EduAakashaa members' NIT guide, 2025–26 cycle", 'SWOT points, the Centres of Excellence map and the cluster demand index.'), ('JoSAA, CSAB and DASA portals', 'Admission routes, seat matrices and fee categories.'), ('DST, ANRF, MeitY and DoT announcements', 'Funded centres and labs.')))
    b += '<div class="callout"><b>Disclaimer.</b> This report was prepared by EduAakashaa with the help of AI tools from the sources above and was checked on 10 December 2026. NIRF 2026 had not been published on that date. Rankings, scores, placement figures, fees and DASA participation change every cycle, and salary and demand figures are indicative. For authoritative information use nirfindia.org and each NIT\'s own website. EduAakashaa does not guarantee admission or placement. This document is for EduAakashaa members and should not be redistributed.</div>'
    b += '<div class="card nav" style="margin-top:5mm"><h3>Want this applied to your child\'s rank?</h3><p style="margin:2mm 0">EduAakashaa counsellors turn this matrix into a personal JoSAA, CSAB and DASA choice-filling sheet for your category, rank, branch preference and budget.</p><p style="font-family:\'JetBrains Mono\',monospace;font-size:9pt;margin:0">WhatsApp +91 80157 22706 · info@eduaakashaa.com · www.EduAakashaA.com</p></div></div>'
    return b

def main():
    page = '<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>NIT Decision Matrix · EduAakashaa</title><link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,600;0,9..144,700;1,9..144,600&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@500;700&display=swap" rel="stylesheet"><style>%s</style></head><body>%s</body></html>' % (CSS, body())
    tmp = os.path.join(HERE, '_report.html'); io.open(tmp, 'w', encoding='utf-8').write(page)
    dst = os.path.join(ROOT, 'app', 'data', 'nit_matrix', 'NIT-Decision-Matrix.pdf')
    from playwright.sync_api import sync_playwright
    foot = '<div style="width:100%;font-family:Arial,sans-serif;font-size:7px;color:#5A6278;padding:0 14mm;display:flex;justify-content:space-between"><span>EduAakashaa · NIT Decision Matrix · members\' report</span><span>Page <span class="pageNumber"></span> of <span class="totalPages"></span></span></div>'
    with sync_playwright() as p:
        br = p.chromium.launch(); pg = br.new_page(); pg.goto('file:///' + tmp.replace('\\', '/')); pg.evaluate('document.fonts.ready'); pg.wait_for_timeout(1500)
        pg.pdf(path=dst, format='A4', print_background=True, prefer_css_page_size=True, display_header_footer=True, header_template='<span></span>', footer_template=foot)
        br.close()
    if '--html' not in sys.argv: os.remove(tmp)
    from pypdf import PdfReader
    print(dst, len(PdfReader(dst).pages), 'pages', os.path.getsize(dst) // 1024, 'KB')

if __name__ == '__main__':
    main()
