"""Content maps of the Physics, Chemistry, Science (Class 7) and Maths (Class 7) studios: access control, the data file is current,
every chapter is on its map once, every topic and activity link points at a real chapter script, the links between chapters are sound,
and each hub and chapter page carries the Content map button.
Run from college-predictor/:  python tests/test_studio_maps.py"""
import json
import os
import re
import subprocess
import sys
import tempfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, ROOT)
_fd, _db = tempfile.mkstemp(suffix='.db')
os.close(_fd)
os.environ.update(DATABASE_URL='sqlite:///' + _db, SECRET_KEY='test', FLASK_DEBUG='0')

from app import create_app  # noqa: E402
from app.extensions import bcrypt, db  # noqa: E402
from app.models import User  # noqa: E402
from app.services import chemistry_studio, maths_studio, physics_studio, science_studio, studio_map as sm  # noqa: E402

app = create_app()
app.config['TESTING'] = True
pw = lambda: bcrypt.generate_password_hash('x').decode()  # noqa: E731
with app.app_context():
    db.create_all()
    db.session.add_all([User(name='Member', email='m@x.com', tier='premium', password_hash=pw()), User(name='Free', email='f@x.com', tier='free', password_hash=pw())])
    db.session.commit()


def login(email):
    c = app.test_client()
    with app.app_context():
        assert c.post('/login', data={'email': email, 'password': 'x'}).status_code == 302
    return c


def get(c, url):
    with app.app_context():
        return c.get(url)


JS = os.path.join(ROOT, 'app', 'static', 'js')
assert subprocess.run(['node', os.path.join(ROOT, 'tools', 'studio_map', 'build_map.js'), '--check'], capture_output=True).returncode == 0, 'run node tools/studio_map/build_map.js'
jee = json.load(open(os.path.join(ROOT, 'app', 'data', 'jee_syllabus_2026.json'), encoding='utf-8'))
anon, free, mem = app.test_client(), login('f@x.com'), login('m@x.com')

# key: (map url, hub url, studio module, script prefix, chapter url prefix, topic hash, activity hash)
STUDIOS = {
    'physics': ('/physics-studio/content-map', '/physics-studio', physics_studio, 'physics', '/physics-studio/', 'topics', 'sims'),
    'chemistry': ('/chemistry-studio/content-map', '/chemistry-studio', chemistry_studio, 'chemistry', '/chemistry-studio/', 'topics', 'sims'),
    'science7': ('/science-studio/content-map', '/science-studio', science_studio, 'science7', '/science-studio/', 'learn', 'labs'),
    'maths7': ('/maths-studio/content-map', '/maths-studio', maths_studio, 'maths7', '/maths-studio/', 'learn', 'labs'),
}
assert set(STUDIOS) == set(sm.BUILDERS) == set(sm.CONFIGS)
for key, (url, hub, mod, prefix, base, th, lh) in STUDIOS.items():
    assert get(anon, url).status_code in (302, 401, 403), key
    assert get(free, url).status_code in (302, 403), key
    r = get(mem, url)
    assert r.status_code == 200, key
    page = r.get_data(as_text=True)
    cfg = sm.CONFIGS[key]
    with app.test_request_context():
        from flask import url_for
        m = sm.BUILDERS[key](jee, url_for)
    ids = [c['id'] for c in m['chapters']]
    placed = [cid for row in cfg['rows'] for cid in row[4]]
    assert sorted(placed) == sorted(ids) and len(set(placed)) == len(placed), key                    # every chapter on the map once
    assert set(cfg['roots']) == set(cfg['short']) == set(ids), key
    assert all(c['id'] in ids for c in mod.CHAPTERS if c['live']), key                                    # every live chapter of the studio is mapped
    assert all(a in ids and b in ids and a != b and why for a, b, why in cfg['links']), key
    assert len(set((a, b) for a, b, _ in cfg['links'])) == len(cfg['links']) == len(m['edges']), key
    assert all(len(cfg['short'][i]) <= 26 for i in ids), key                                             # short names fit their boxes
    if cfg['rows'][0][3]:
        assert sum(row[3] for row in cfg['rows']) == 70, key                                             # CBSE theory paper
    assert page.count('class="m12map-edge"') == len(cfg['links']) and page.count('class="m12map-node') == len(ids), key
    assert 'Built with AI assistance' in page and len(m['order']) == 3, key
    by_slug = {c['slug']: c for c in mod.CHAPTERS}
    for c in m['chapters']:
        assert ('id="m12map-%s"' % c['id']) in page and c['roots'] and 5 <= len(c['topics']) <= 10, (key, c['id'])
        if not c['url'].startswith(base):
            continue                                                                                     # organic chapters open in the Organic Study Guide
        slug = c['url'][len(base):]
        js = open(os.path.join(JS, '%s_%s.js' % (prefix, by_slug[slug]['id'])), encoding='utf-8').read()
        assert c['labs'], (key, c['id'])
        for t in c['topics']:
            assert ("id: '%s'" % t['id']) in js and ('%s%s#%s-%s"' % (base, slug, th, t['id'])) in page, (key, c['id'], t['id'])
        for lab in c['labs']:
            assert ("id: '%s'" % lab['id']) in js and ('%s%s#%s-%s"' % (base, slug, lh, lab['id'])) in page, (key, c['id'], lab['id'])
    assert (url + '"') in get(mem, hub).get_data(as_text=True), key                                       # button on the hub
    first = next(c for c in mod.CHAPTERS if c['live'])
    assert (url + '#m12map-' + first['id']) in get(mem, base + first['slug']).get_data(as_text=True), key  # and on a chapter page

# Chemistry map carries the five organic chapters, which open in the Organic Study Guide; the Organic Chemistry Studio links to the map
with app.test_request_context():
    from flask import url_for
    chem = sm.chemistry(jee, url_for)
organic = [c for c in chem['chapters'] if c['id'] in ('halo', 'alc', 'carb', 'ami', 'bio')]
guide = open(os.path.join(JS, 'organic_guide.js'), encoding='utf-8').read()
assert len(organic) == 5 and [c['n'] for c in organic] == [6, 7, 8, 9, 10]
for c in organic:
    assert c['url'].endswith('/guide#chapters-' + c['id']) and ("id: '%s'" % c['id']) in guide and all(("id: '%s'" % lab['id']) in guide for lab in c['labs']), c['id']
assert '/chemistry-studio/content-map#m12map-halo' in get(mem, '/organic-chemistry-studio').get_data(as_text=True)
# Class 7 chapters open at a topic or an activity from the map links
core = open(os.path.join(JS, 'science7_core.js'), encoding='utf-8').read()
assert "h[0] === 'labs'" in core and "h[0] === 'learn'" in core and re.search(r'id="t-\' \+ t\.id', core)
print('studio map checks passed')
