"""Build app/data/hybrid_courses.json for the members page /hybrid-engineering-courses from the Hybrid Engineering Branches reference pack.

Source folder (argument 1): the pack's outputs folder with hybrid_branches_data.json and hybrid_vs_pure_comparison_matrix.html.
Keeps the branch content, the hybrid-versus-parent pairs, the trap flags and the five questions; leaves out design tokens, the tagline and the
founder attribution, and adds the caution notes for the five listed traps.
Run from college-predictor/:  python tools/hybrid_courses/build_data.py "<pack outputs folder>"
"""
import html
import json
import os
import re
import sys

src = sys.argv[1] if len(sys.argv) > 1 else sys.exit(__doc__)
OUT = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'app', 'data', 'hybrid_courses.json'))
d = json.load(open(os.path.join(src, 'hybrid_branches_data.json'), encoding='utf-8'))
page = open(os.path.join(src, 'hybrid_vs_pure_comparison_matrix.html'), encoding='utf-8').read()

txt = lambda s: html.unescape(re.sub(r'<[^>]+>', '', s)).strip()  # noqa: E731
pairs = {}
for card in re.findall(r'<div class="pair-card">(.*?)</a></div>', page, re.S):
    pure_n, pure_d = re.search(r'col-pure">.*?<h3>(.*?)</h3>\s*<p>(.*?)</p>', card, re.S).groups()
    hyb_d = re.search(r'col-hyb">.*?<h3>.*?</h3>\s*<p>(.*?)</p>', card, re.S).group(1)
    bid = re.search(r'#branch-([a-z0-9-]+)', card).group(1)
    pairs[bid] = {'pure': txt(pure_n), 'pure_desc': txt(pure_d), 'hybrid_short': txt(hyb_d)}

# why each of the five listed traps is on the list (from the pack's summary)
CAUTION = {
    'cse-iot-bc': 'Thin specialisation, mostly a rebrand of CSE electives.',
    'aids': 'Outside IIIT Hyderabad and Plaksha it is usually plain CSE with a new name.',
    'mech-ev': 'The EV job market is electrical, not mechanical: EEE with EV is usually the better pick.',
    'mech-am': 'Genuine only where real metal additive-manufacturing labs exist; a brochure label elsewhere.',
    'interdisciplinary': 'Excellent programmes, but a poor fit for most engineering-minded students.',
}
CHECK = {
    'dual-degree': 'Dual-degree seats change every year and several IITs have cut them: check the current JoSAA seat matrix before relying on this route.',
    'interdisciplinary': 'Fees and admission routes of the IIT Madras BS programmes change: check study.iitm.ac.in before relying on any figure.',
}
VOICE = [('The ranking I give parents', 'The order we suggest to parents'), ('This is where I send', 'This is where we point')]   # the mentor team's voice, not one person's
branches = []
for b in d['branches']:
    b = dict(b)
    for a, z in VOICE:
        b['verdict'] = b['verdict'].replace(a, z)
    b['pair'] = pairs.get(b['id'])
    b['caution'] = CAUTION.get(b['id'])
    b['check'] = CHECK.get(b['id'])
    branches.append(b)
assert len(branches) == 18 and len(pairs) == 18, (len(branches), len(pairs))

out = {
    'updated': d['meta'].get('generated'),
    'scope': '18 hybrid, combined and specialised B.Tech branches at Indian colleges, compared with their parent branch.',
    'rule': 'College first, then branch, then specialisation. A strong college with a pure branch beats a weak college with a glossy hybrid label.',
    'framework': ['Profile assessment', 'Shortlisting', 'Strategy', 'Confirmation'],
    'families': d['families'], 'branches': branches, 'trap_flags': d['marketing_trap_flags'], 'five_questions': d['five_question_framework'],
    'valuable_top5': d['genuinely_valuable_top5'], 'trap_top5': d['marketing_trap_top5'],
    'surprise': {'id': 'interdisciplinary', 'title': 'IIT Madras BS in Data Science', 'text': 'A fully online IIT degree with a total fee of about ₹4 lakh and a reported 2025 median package of about ₹8 lakh: strong value for a self-driven student. Figures are reported, not official: check the IIT Madras BS site.'},
}
json.dump(out, open(OUT, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('written', OUT, len(branches), 'branches,', len(pairs), 'pairs')
