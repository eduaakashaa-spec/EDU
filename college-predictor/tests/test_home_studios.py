"""Homepage Chapter 01 Learning studios: the free Organic Chemistry Studio first, every other studio as a Premium card, the 3D icon
sprite on the page, the demo moved to Chapter 05 just before the finale, and the rail in page order.
Run from college-predictor/:  python tests/test_home_studios.py"""
import os
import re
import sys
import tempfile

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
sys.path.insert(0, ROOT)
_fd, _db = tempfile.mkstemp(suffix='.db')
os.close(_fd)
os.environ.update(DATABASE_URL='sqlite:///' + _db, SECRET_KEY='test', FLASK_DEBUG='0')

from app import create_app  # noqa: E402
from app.services import home_studios as hs  # noqa: E402
from app.services import reports_catalog  # noqa: E402

app = create_app()
c = app.test_client()
page = c.get('/').get_data(as_text=True)

# chapter order: carousel, studios, thesis, services, new, engines, proof, hiring, demo, finale
order = ['class="hc"', 'id="awStudios"', 'id="awHero"', 'id="awLight"', 'id="awNew"', 'id="awEng"', 'id="awProof"', 'id="awHire"', 'id="awDemo"', 'id="awFin"']
pos = [page.index(k) for k in order]
assert pos == sorted(pos), list(zip(order, pos))
assert 'Chapter 01 · Learning studios' in page and 'Chapter 05 · The demo' in page and 'Chapter 02 · The demo' not in page
rail = re.findall(r'data-ch="(\w+)"', page[page.index('class="aw-rail"'):])[:6]
assert rail == ['awStudios', 'awHero', 'awLight', 'awEng', 'awDemo', 'awFin'], rail
# pins are created in page order: the engines scrub before the demo scrubber
assert page.index("trigger: '#awEng'") < page.index("trigger: '#awDemo'")

# the studios chapter: one free featured studio, then every premium studio with its own link and filter class
sec = page[page.index('id="awStudios"'):page.index('id="awHero"')]
assert 'Free sample · open to everyone' in sec and '/organic-chemistry-studio' in sec and '/organic-chemistry-studio/guide' in sec
cards = re.findall(r'<a class="st-card" href="([^"]+)" data-cls="(\w+)">', sec)
assert len(cards) == len(hs.STUDIOS) == 16 and len({h for h, _ in cards}) == 16, cards
assert '/organic-chemistry-studio' not in [h for h, _ in cards]
assert sec.count('class="st-lock"') == 16 and '/members-registration' in sec
keys = {k for k, _ in hs.FILTERS}
assert all(k in keys for _, k in cards) and all(any(k == ck for _, ck in cards) for k in keys - {'all'})
for st in hs.STUDIOS:
    assert reports_catalog.access_of(st['endpoint']) == 'premium', st['endpoint']
    if st['banner']:
        assert os.path.exists(os.path.join(ROOT, 'app', 'static', 'img', 'studio', st['banner'])), st['banner']
assert reports_catalog.access_of('main.organic_studio') == 'free'
# visitors who open a premium card are sent to log in; the free studio opens
for href, _ in cards:
    assert c.get(href).status_code in (302, 401, 403), href
assert c.get('/organic-chemistry-studio').status_code == 200

# 3D icons: the sprite is on the page once, every icon used has a symbol, every chapter head has one
sprite = open(os.path.join(ROOT, 'app', 'templates', '_i3d_sprite.html'), encoding='utf-8').read()
symbols = set(re.findall(r'<symbol id="i3d-([\w-]+)"', sprite))
used = set(re.findall(r'<use href="#i3d-([\w-]+)"', page))
assert page.count('class="i3d-sprite"') == 1 and used and used <= symbols, used - symbols
assert 'css/i3d.css' in page and 'css/home_studios.css' in page
assert page.count('class="aw-chico"') >= 8
assert page.count('<span class="ic"><span class="i3d') == len(re.findall(r'<a class="aw-ix"', page))
try:
    os.remove(_db)
except OSError:
    pass
print('home studios checks passed')
