"""Derive tools/anz_atlas/template.html from the Asia atlas template (itself derived from the Europe one). The page logic is shared; this sets the
region wording and adds the world-map opening shared by the three atlases (tools/atlas_world.py).
Run from college-predictor/:  python tools/anz_atlas/make_template.py   (only needed when the Asia template changes)."""
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(HERE))
import atlas_world  # noqa: E402
s = open(os.path.join(HERE, '..', 'asia_atlas', 'template.html'), encoding='utf-8').read().replace('\r\n', '\n')


def rep(a, b, n=1):
    global s
    assert s.count(a) == n, (a[:70], s.count(a))
    s = s.replace(a, b)


def sub(pattern, b):
    global s
    s, n = re.subn(pattern, lambda m: b, s, flags=re.S)
    assert n == 1, (pattern[:60], n)


rep('<title>Asia Admissions Atlas</title>', '<title>Australia and New Zealand Admissions Atlas</title>')
rep('<h1>Asia Admissions Atlas</h1>', '<h1>Australia and New Zealand Admissions Atlas</h1>')
rep("' countries and regions'],", "' countries'],")
rep("'asia-check'", "'anz-check'", s.count("'asia-check'"))
rep('None verified for a non-EU Indian bachelor student.', 'None verified for an Indian bachelor student.')
rep('<th>Place</th>', '<th>Country</th>', 2)
rep('<option value="75000">Up to $75k</option><option value="120000">Up to $120k</option><option value="180000">Up to $180k</option>',
    '<option value="150000">Up to $150k</option><option value="200000">Up to $200k</option><option value="250000">Up to $250k</option>')

s = atlas_world.patch(s, 'Australia and New Zealand')
assert not [w for w in ('Asia Admissions', 'East and South-East') if w in s]
open(os.path.join(HERE, 'template.html'), 'w', encoding='utf-8', newline='\n').write(s)
print('anz template written', len(s))
