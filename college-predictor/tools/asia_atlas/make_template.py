"""Derive tools/asia_atlas/template.html from the Europe atlas template: the page logic is shared, and everything specific to a region
(title, flags, map window, deadlines, plan, family groups, checklist, notes) is read from D.cfg, which build.py supplies.
Run from college-predictor/:  python tools/asia_atlas/make_template.py   (only needed when the Europe template changes)."""
import os
import re

HERE = os.path.dirname(os.path.abspath(__file__))
s = open(os.path.join(HERE, '..', 'europe_atlas', 'template.html'), encoding='utf-8').read().replace('\r\n', '\n')


def rep(a, b, n=1):
    global s
    assert s.count(a) == n, (a[:70], s.count(a))
    s = s.replace(a, b)


def sub(pattern, b):
    global s
    s, n = re.subn(pattern, lambda m: b, s, flags=re.S)
    assert n == 1, (pattern[:60], n)


rep('<title>Europe Admissions Atlas</title>', '<title>Asia Admissions Atlas</title>')
rep('<h1>Europe Admissions Atlas</h1>', '<h1>Asia Admissions Atlas</h1>')
rep('aria-label="Map of Europe with the featured universities"', 'aria-label="Map of East and South-East Asia with the featured universities"')
sub(r'<p class="sub">18 universities in 11 countries.*?</p>', '<p class="sub" id="subline"></p>')
sub(r"  switch\(iso\)\{\n.*?\n  \}\n  return r\(0,0,30,20,'#999'\);", "  return D.cfg.flags[iso]||r(0,0,30,20,'#999');")
sub(r"  var urgent=\[.*?\]\.filter\(", "  $('#subline').textContent=D.cfg.sub;\n  var urgent=D.cfg.urgent.filter(")
rep("' countries'],", "' countries and regions'],")
rep("  proj=d3.geoConicConformal().rotate([-9,0]).center([0,52]).parallels([40,62]);\n", "  proj=d3.geoMercator();\n")
sub(r"\{type:'MultiPoint',coordinates:\[\[-10\.5,53\].*?\]\]\}", "{type:'MultiPoint',coordinates:D.cfg.mapPoints}")
rep("var base=Math.round(u.roi*D.fx[u.iso==='GB'?'GBP':u.iso==='CH'?'CHF':'EUR']/1000)*1000;", "var base=Math.round(u.roiU/1000)*1000;")
rep("(u.key==='edinburgh'||u.key==='bologna'?' *':'')", "(u.prov?' *':'')")
rep("(c.iso==='GB'?' living (outside London) plus first-year fee':' a year')", "' a year'")
sub(r"  var plan=\[\[.*?\]\];\n", "  var plan=D.cfg.plan;\n")
sub(r"  var fit=\[\[.*?\]\]\];\n", "  var fit=D.cfg.fit;\n")
sub(r"  var c=\['Ask each university in writing.*?'\];\n", "  var c=D.cfg.checklist;\n")
rep("'eu-check'", "'asia-check'", 2)
sub(r'<p class="note">JEE: only TU Munich.*?</p>', '<p class="note" id="jeenote"></p>')
rep("tests();roi(true);refresh();", "$('#jeenote').textContent=D.cfg.jeeNote;tests();roi(true);refresh();")
sub(r"  \$\('#fxd'\)\.textContent=.*?;\n", "  $('#fxd').textContent=D.cfg.fxText;\n")
rep("<th>Country</th><th>Student visa fee</th>", "<th>Place</th><th>Student visa fee</th>")
rep("<th>Country</th><th>Work while studying</th>", "<th>Place</th><th>Work while studying</th>")
rep("Tap a shaded country to filter.", "Tap a shaded country, or a row on the right, to filter.")
rep("ECB reference rates of <span id=\"fxd\"></span>. Standard course length is assumed (UK and Irish routes shown include 4-year integrated or honours degrees where applicable).",
    "Exchange rates: <span id=\"fxd\"></span>. Standard course length is assumed.")
rep("returning home without a job in Europe are not modelled", "returning home without a job abroad are not modelled")
rep(" UCAS accepts later applications but equal consideration ends 13 January 2027.", "")
rep("Rankings are QS and Times Higher Education 2027 editions.", "Rankings are the QS and Times Higher Education editions named in each profile.")
rep("'+link(D.fxurl,'ECB reference rates')+' dated '+D.fxdate+'.", "'+esc(D.cfg.fxText)+'.")
assert not [w for w in ('Europe', 'EPFL', 'UCAS', 'ECB') if w in s], [w for w in ('Europe', 'EPFL', 'UCAS', 'ECB') if w in s]
open(os.path.join(HERE, 'template.html'), 'w', encoding='utf-8', newline='\n').write(s)
print('asia template written', len(s))
