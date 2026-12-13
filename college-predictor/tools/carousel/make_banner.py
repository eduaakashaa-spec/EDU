"""Banners drawn as text over an illustration (plain navy picture, subject on the right, kept in tools/carousel/art/).
  * homepage carousel slides: app/static/img/carousel/<name>.webp (1600 x 900) and <name>-wide.webp (2100 x 900)
  * studio page banners:      app/static/img/studio/<name>-studio-banner.webp (1800 x 450)
  * other page banners:       PAGES (title and facts), ATLAS (4:1 title banners) and PLAIN (picture only, the page writes over it)
The picture is placed at the right; the canvas to its left and above it continues the picture's own background.
Run from college-predictor/:  python tools/carousel/make_banner.py [name ...]      (needs Playwright with Edge, numpy and Pillow)"""
import base64
import io
import os
import sys

import numpy as np
from PIL import Image
from playwright.sync_api import sync_playwright

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
IMG = os.path.join(ROOT, 'app', 'static', 'img')
ART = os.path.join(HERE, 'art')

SLIDES = {
    'elite-1': {
        'art': 'elite.jpg', 'eyebrow': 'Elite Membership &middot; Grade 11 and 12',
        'h1': 'One senior mentor, until<br>the <em>seat is confirmed</em>',
        'lines': ['One-to-one mentor for the student and parents', '10+ online sessions through the year',
                  'DASA, CIWG, JoSAA and six more routes, one calendar'],
        'cta': 'Explore Elite Mentorship'},
    'nri-1': {
        'art': 'nri.jpg', 'eyebrow': 'NRI Admission Support',
        'h1': 'From abroad to an<br><em>Indian campus seat</em>',
        'lines': ['DASA and CIWG eligibility, clearly explained', 'College shortlist from your JEE Main rank',
                  'Documents, choice filling and round-wise decisions'],
        'cta': 'See the NRI admission guide'},
    'premium-1': {
        'art': 'premium.jpg', 'eyebrow': 'Premium Portal Access',
        'h1': 'Tools, reports and<br><em>mock tests</em>, one login',
        'lines': ['Choice Builder simulator and DASA analytics', 'Personalised choice-filling report',
                  'EduPulse mock tests in the real exam pattern'],
        'cta': 'Get Premium Portal Access'},
}
STUDIOS = {      # name: (art, title, line under it)
    'physics': ('physics.jpg', 'Physics Studio', 'CBSE Class 12 &middot; JEE Main'),
    'physics11': ('physics.jpg', 'Physics Studio', 'CBSE Class 11 &middot; JEE Main'),
    'chemistry': ('chemistry.jpg', 'Chemistry Studio', 'CBSE Class 12 &middot; JEE Main'),
    'chemistry11': ('chemistry.jpg', 'Chemistry Studio', 'CBSE Class 11 &middot; JEE Main'),
    'accountancy11': ('commerce.jpg', 'Accountancy Studio', 'CBSE Class 11 &middot; Commerce'),
    'science10': ('science.jpg', 'Science Studio', 'CBSE Class 10 &middot; Board year'),
    'organic': ('organic.jpg', 'Organic Chemistry Studio', 'CBSE Class 11 &amp; 12 &middot; JEE Main'),
    'maths12': ('maths12.jpg', 'Maths Studio', 'CBSE Class 12 &middot; JEE Main'),
    'maths11': ('maths12.jpg', 'Maths Studio', 'CBSE Class 11 &middot; JEE Main'),
    'maths10': ('maths12.jpg', 'Maths Studio', 'CBSE Class 10 &middot; Board year'),
    'tnmaths10': ('maths12.jpg', 'Maths Studio', 'Tamil Nadu Class 10 &middot; SSLC year'),
    'tnscience10': ('science.jpg', 'Science Studio', 'Tamil Nadu Class 10 &middot; SSLC year'),
    'tnphysics12': ('physics.jpg', 'Physics Studio', 'Tamil Nadu Class 12 &middot; +2 year'),
    'tnchemistry12': ('chemistry.jpg', 'Chemistry Studio', 'Tamil Nadu Class 12 &middot; +2 year'),
    'science': ('science.jpg', 'Science Studio', 'CBSE Class 7'),
    'maths': ('maths.jpg', 'Maths Studio', 'CBSE Class 7'),
}

PAGES = {        # tall page banners (1920 x 960) with the page title, three facts and a note; file under app/static/img/
    'tnea': dict(art='tnea.jpg', out='tnea-banner.webp', title='TNEA <em>2027</em>', sub='Tamil Nadu Engineering Analytics &amp; College Predictor',
                 chips=['Cut-off marks out of 200', '400+ Tamil Nadu engineering colleges', 'Top colleges and district map'],
                 note='+2 board exams: 3&ndash;29 Mar 2027'),
    'keam': dict(art='keam.jpg', out='keam-banner.webp', title='KEAM <em>2027</em>', sub='Kerala Engineering Analytics &amp; College Predictor',
                 chips=['Official CEE last ranks 2025&ndash;2026', '142 Kerala engineering colleges', 'Top 20 colleges and district map'],
                 note='Exam: 21&ndash;26 Apr 2027 (reported)'),
    'mhtcet': dict(art='mhtcet.jpg', out='mhtcet-banner.webp', title='MHT CET <em>2027</em>', sub='Analytics &amp; College Predictor',
                   chips=['Official CAP cut-offs 2023&ndash;2026', '395 Maharashtra colleges', 'Top 20 colleges with NIRF ranks'],
                   note='PCM exam: 16&ndash;26 Apr 2027 (tentative)'),
    'jac': dict(art='jac.jpg', out='jac-delhi-banner.webp', title='JAC Delhi <em>2027</em>', sub='Delhi Engineering Analytics &amp; College Predictor',
                chips=['Official closing ranks 2024&ndash;2026', 'DTU &middot; NSUT &middot; IIIT-D &middot; IGDTUW &middot; DSEU', '85% Delhi &middot; 15% outside Delhi'],
                note='Admission through JEE Main 2027 rank'),
    'membership': dict(art='membership.jpg', out='membership-banner.webp', eyebrow='Membership &middot; 2026&ndash;27', title='Eight paths.<br><em>One right decision.</em>',
                       sub='', chips=[], note='', cta='Register now',
                       strip=['FutureReady Mentorship|Class 8&ndash;9', 'Foundation Path|Class 9&ndash;10', 'Aspirant Path|Class 11&ndash;12', 'Premium Portal Access|Class 12',
                              'NRI / Global|Class 12', 'NRI Prediction Report|Class 12', 'NRI Expert Guidance|Class 12', 'Elite Mentorship|Class 11&ndash;12']),
}
ATLAS = {        # 4:1 banners with a title and two lines (drawn at 1800 x 450, saved at 1584 x 396)
    'europe': ('europe.jpg', 'europe/banner.jpg', 'Europe Admissions Atlas', '18 universities &middot; 11 countries &middot; 2027 intake'),
    'asia': ('asia.jpg', 'asia/banner.jpg', 'Asia Admissions Atlas', '14 universities &middot; 7 countries and regions &middot; 2027 intake'),
}
TITLES = {       # 4:1 title banners for pages that had none (1800 x 450, app/static/img/banners/<name>.webp): art, title, line, small line
    'nit-matrix': ('nit-matrix.jpg', 'NIT Decision Matrix', 'SWOT &middot; Centres of Excellence &middot; Future jobs &middot; all 31 NITs', 'A members&rsquo; tool with a family worksheet and a PDF report', (800, 450)),
    'design-explorer': ('design.jpg', 'Architecture &amp; Design<br>Career Explorer', 'B.Arch &middot; Planning &middot; Interiors &middot; Product &middot; UX &middot; Fashion &middot; Animation', 'Courses, careers, pay and a fit quiz for Class 11&ndash;12', (800, 450)),
    'law-explorer': ('law.jpg', 'Law Career Explorer', 'LLB &middot; Judiciary &middot; Litigation &middot; Law firms &middot; In-house &middot; Abroad', 'Courses, careers, pay and a fit quiz for Class 11&ndash;12', (800, 450)),
    'commerce-explorer': ('commerce.jpg', 'Commerce Career Explorer', 'B.Com &middot; CA &middot; CS &middot; CMA &middot; ACCA &middot; Economics &middot; BBA &middot; IPM &middot; Law', 'Courses, careers, pay and a fit quiz for Class 11&ndash;12'),
    'medicine-explorer': ('medicine.jpg', 'Medicine Career Explorer', 'MBBS &middot; BDS &middot; AYUSH &middot; Nursing &middot; Pharmacy &middot; Allied health', 'Courses, careers, pay and a fit quiz for Class 11&ndash;12'),
    'josaa': ('josaa.jpg', 'JoSAA Predictor', 'IITs &middot; NITs &middot; IIITs &middot; GFTIs', 'Shortlist colleges from your JEE rank'),
    'dasa-predictor': ('dasa-predictor.jpg', 'DASA &amp; CIWG Predictor', 'NITs &middot; IIITs &middot; SPAs &middot; GFTIs', 'Shortlist colleges from your JEE Main rank'),
    'nri-guide': ('nri.jpg', 'NRI Admission Guide', 'DASA and CIWG, explained for NRI families', ''),
    'dasa-2027': ('dasa-2027.jpg', 'DASA 2027', 'The complete DASA and CIWG roadmap', ''),
    'jee-registration': ('jee-registration.jpg', 'JEE Main 2027', 'Registration guide', ''),
    'videos': ('videos.jpg', 'EA&rsquo;s Video Library', 'Admission guidance, explained on video', ''),
    'engg-colleges': ('engg-colleges.jpg', 'Engineering Colleges of India', 'Where they are, state by state', ''),
    'nirf': ('nirf.jpg', 'NIRF Rankings 2026', 'India&rsquo;s top engineering colleges, ranked and explained', ''),
}
PLAIN = {        # picture only, the page writes its own heading over it: name: (art, file, width, height, picture width, picture height)
    'member': ('member.jpg', 'member-banner.webp', 2400, 600, 1280, 720),
    'planner': ('planner.jpg', 'planner-banner.webp', 2000, 600, 1280, 720),
    'hybrid': ('hybrid.jpg', 'hybrid/banner.jpg', 2400, 600, 1280, 720),
    'exam': ('exam.jpg', 'exam/banner.jpg', 1600, 800, 1600, 900),
}

CSS = """*{margin:0;padding:0;box-sizing:border-box}
body{width:%(w)dpx;height:%(h)dpx;overflow:hidden;font-family:Montserrat,sans-serif;color:#fff;position:relative;background:url(data:image/png;base64,%(bg)s) 0 0/100%% 100%%}
.brand{position:absolute;left:%(left)dpx;top:%(bt)dpx;font-weight:700;font-size:%(bs)dpx}.brand b{color:#FF6B0A;font-weight:700}
.txt{position:absolute;left:%(left)dpx;top:0;bottom:0;display:flex;flex-direction:column;justify-content:center}
.eye{font-family:'Playfair Display',serif;font-weight:500;font-size:24px;letter-spacing:.16em;text-transform:uppercase;color:#E9ECF5;margin-top:76px}
h1{font-family:'Playfair Display',serif;font-weight:700;font-size:%(hs)dpx;line-height:1.1;margin-top:16px;letter-spacing:-.01em;text-shadow:0 2px 18px rgba(6,18,48,.55)}
h1 em{font-style:normal;color:#FF6B0A}
.rule{width:150px;height:3px;background:#FF6B0A;margin:32px 0 28px}
.ln{font-family:'Playfair Display',serif;font-weight:500;font-size:30px;line-height:1.2;margin-bottom:19px;color:#F3F4F8;text-shadow:0 1px 12px rgba(6,18,48,.7)}
.cta{margin-top:20px;align-self:flex-start;background:#F0590A;border-radius:6px;padding:23px 30px;font-family:'Playfair Display',serif;font-weight:700;
 font-size:22px;letter-spacing:.09em;text-transform:uppercase;display:flex;align-items:center;gap:52px;box-shadow:0 10px 26px rgba(0,0,0,.35)}
.cta svg{width:54px;height:22px}
.st h1{font-size:%(hs)dpx;margin:0;line-height:1.04}.st .sub{font-weight:500;font-size:31px;margin-top:20px;color:#F1E9D8;letter-spacing:.02em}
.st .rule{margin:22px 0 0;width:120px}
.pg h1{font-family:Montserrat,sans-serif;font-weight:800;font-size:%(hs)dpx;line-height:1.02;letter-spacing:-.02em;margin:0;text-transform:none}
.pg.serif h1{font-family:'Playfair Display',serif;font-weight:700;letter-spacing:-.01em;line-height:1.08}
.pg .sub{font-weight:600;font-size:40px;margin-top:20px;color:#F1E9D8;max-width:900px;line-height:1.2}
.pg .chips{display:flex;flex-direction:column;gap:14px;margin-top:38px;align-items:flex-start}
.pg .chip{border:2px solid rgba(255,138,61,.85);border-radius:14px;padding:13px 24px;font-weight:600;font-size:29px;background:rgba(7,26,68,.45);color:#fff}
.pg .note{margin-top:34px;font-weight:500;font-size:28px;color:#D9DEEC}
.pg .cta{font-family:Montserrat,sans-serif;font-size:26px;letter-spacing:.02em;text-transform:none;border-radius:10px;margin-top:40px}
.strip{position:absolute;left:0;right:0;bottom:0;height:118px;display:flex}
.strip div{flex:1;display:flex;flex-direction:column;justify-content:center;padding:0 20px;border-left:1px solid rgba(255,255,255,.16);background:rgba(7,22,58,.82)}
.strip div:nth-child(odd){background:rgba(14,42,100,.82)}.strip div:last-child{background:#F0590A}
.strip b{font-weight:700;font-size:21px;line-height:1.15}.strip span{font-weight:500;font-size:17px;color:#E4E8F2;margin-top:5px;letter-spacing:.06em;text-transform:uppercase}
.at .more{font-weight:500;font-size:24px;margin-top:10px;color:#D9DEEC}"""
HEAD = ('<!doctype html><html><head><meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@500;700'
        '&family=Montserrat:wght@400;500;600;700&display=swap" rel="stylesheet"><style>%s</style></head><body>')
ARROW = '<svg viewBox="0 0 54 22" fill="none" stroke="#fff" stroke-width="2.4"><path d="M0 11h51M41 2l10 9-10 9"/></svg>'


def canvas(art, W, H, aw, ah, dy=0):
    """The picture, resized to aw x ah, at the right of a W x H canvas (dy px below centre when shorter than the canvas, cropped evenly when taller).
    The rest continues the picture's background: each row's left-edge colour to the left, and above/below a fade to the edge row."""
    a = np.asarray(Image.open(os.path.join(ART, art)).convert('RGB').resize((aw, ah), Image.LANCZOS), dtype=np.float32)
    if ah > H:
        top = (ah - H) // 2 + dy
        a = a[top:top + H]
        ah = H
    y0 = (H - ah) // 2 + dy if ah < H else 0
    out = np.zeros((H, W, 3), np.float32)
    rows = np.repeat(a[:, :8].mean(axis=1, keepdims=True), W - aw, axis=1)
    band = np.concatenate([rows, a], axis=1)
    out[y0:y0 + ah] = band
    if y0 > 0:
        out[:y0] = np.repeat(band[:1, :8].mean(axis=1, keepdims=True), W, axis=1)
        k = min(60, ah // 4)                                                   # blend the picture's top rows into the flat fill
        t = np.linspace(0, 1, k, dtype=np.float32)[:, None, None]
        out[y0:y0 + k] = out[0][None] * (1 - t) + out[y0:y0 + k] * t
    if y0 + ah < H:
        out[y0 + ah:] = np.repeat(band[-1:, :8].mean(axis=1, keepdims=True), W, axis=1)
        k = min(60, ah // 4)
        t = np.linspace(1, 0, k, dtype=np.float32)[:, None, None]
        out[y0 + ah - k:y0 + ah] = out[-1][None] * (1 - t) + out[y0 + ah - k:y0 + ah] * t
    buf = io.BytesIO()
    Image.fromarray(out.clip(0, 255).astype(np.uint8)).save(buf, 'PNG')
    return base64.b64encode(buf.getvalue()).decode()


def shot(pg, html, w, h, path):
    pg.set_viewport_size({'width': w, 'height': h})
    pg.set_content(html, wait_until='networkidle')
    pg.evaluate('document.fonts.ready')
    pg.wait_for_timeout(400)
    Image.open(io.BytesIO(pg.screenshot())).convert('RGB').save(path, 'WEBP', quality=88, method=6)
    print(os.path.relpath(path, ROOT), w, h)


def slide(pg, name):
    b = SLIDES[name]
    lines = ''.join('<div class="ln">%s</div>' % x for x in b['lines'])
    for suffix, w, left, hs, aw, ah, dy in (('', 1600, 84, 70, 1296, 729, 70), ('-wide', 2100, 300, 80, 1600, 900, 0)):
        css = CSS % dict(w=w, h=900, bg=canvas(b['art'], w, 900, aw, ah, dy), left=left, bt=62, bs=38, hs=hs)
        body = ('<div class="brand">Edu<b>Aakashaa</b></div><div class="txt"><div class="eye">%s</div><h1>%s</h1><div class="rule"></div>%s'
                '<div class="cta">%s%s</div></div></body></html>') % (b['eyebrow'], b['h1'], lines, b['cta'], ARROW)
        shot(pg, HEAD % css + body, w, 900, os.path.join(IMG, 'carousel', name + suffix + '.webp'))


def studio(pg, name):
    art, title, sub = STUDIOS[name]
    css = CSS % dict(w=1800, h=450, bg=canvas(art, 1800, 450, 1200, 675), left=90, bt=44, bs=30, hs=86 if len(title) < 18 else 70)
    body = ('<div class="brand">Edu<b>Aakashaa</b></div><div class="txt st" style="padding-top:44px"><h1>%s</h1><div class="sub">%s</div>'
            '<div class="rule"></div></div></body></html>') % (title, sub)
    shot(pg, HEAD % css + body, 1800, 450, os.path.join(IMG, 'studio', name + '-studio-banner.webp'))


def page(pg, name):
    b = PAGES[name]
    tall = bool(b.get('strip'))
    css = CSS % dict(w=1920, h=960, bg=canvas(b['art'], 1920, 960, 1493, 840, -30 if tall else 0), left=104, bt=64, bs=40, hs=150 if not tall else 104)
    body = '<div class="brand">Edu<b>Aakashaa</b></div><div class="txt pg%s" style="padding-top:%dpx;padding-bottom:%dpx">' % (' serif' if tall else '', 60, 118 if tall else 0)
    if b.get('eyebrow'):
        body += '<div class="eye" style="margin:0 0 18px">%s</div>' % b['eyebrow']
    body += '<h1>%s</h1>' % b['title']
    if b['sub']:
        body += '<div class="sub">%s</div>' % b['sub']
    if b['chips']:
        body += '<div class="chips">%s</div>' % ''.join('<div class="chip">%s</div>' % c for c in b['chips'])
    if b['note']:
        body += '<div class="note">%s</div>' % b['note']
    if b.get('cta'):
        body += '<div class="cta">%s%s</div>' % (b['cta'], ARROW)
    body += '</div>'
    if tall:
        body += '<div class="strip">%s</div>' % ''.join('<div><b>%s</b><span>%s</span></div>' % tuple(x.split('|')) for x in b['strip'])
    shot(pg, HEAD % css + body + '</body></html>', 1920, 960, os.path.join(IMG, b['out']))


def atlas(pg, name):
    art, out, title, line = ATLAS[name]
    css = CSS % dict(w=1800, h=450, bg=canvas(art, 1800, 450, 1200, 675), left=90, bt=44, bs=30, hs=72)
    body = ('<div class="brand">Edu<b>Aakashaa</b></div><div class="txt st at" style="padding-top:50px"><h1>%s</h1><div class="sub">%s</div>'
            '<div class="more">For Indian and NRI students after Class 12</div><div class="rule"></div></div></body></html>') % (title, line)
    path = os.path.join(IMG, out)
    shot(pg, HEAD % css + body, 1800, 450, path + '.webp')
    Image.open(path + '.webp').resize((1584, 396), Image.LANCZOS).save(path, 'JPEG', quality=90)
    os.remove(path + '.webp')


def title(pg, name):
    art, head, line, more, *size = TITLES[name]      # optional fifth item: (width, height) of the art when the whole picture must fit
    aw, ah = size[0] if size else (1200, 675)
    css = CSS % dict(w=1800, h=450, bg=canvas(art, 1800, 450, aw, ah), left=90, bt=44, bs=30, hs=80 if len(head) < 20 else 64)
    body = ('<div class="brand">Edu<b>Aakashaa</b></div><div class="txt st at" style="padding-top:50px"><h1>%s</h1><div class="sub">%s</div>%s'
            '<div class="rule"></div></div></body></html>') % (head, line, '<div class="more">%s</div>' % more if more else '')
    os.makedirs(os.path.join(IMG, 'banners'), exist_ok=True)
    shot(pg, HEAD % css + body, 1800, 450, os.path.join(IMG, 'banners', name + '.webp'))


def plain(name):
    art, out, w, h, aw, ah = PLAIN[name]
    im = Image.open(io.BytesIO(base64.b64decode(canvas(art, w, h, aw, ah)))).convert('RGB')
    path = os.path.join(IMG, out)
    im.save(path, 'JPEG', quality=90) if out.endswith('.jpg') else im.save(path, 'WEBP', quality=88, method=6)
    print(os.path.relpath(path, ROOT), w, h)


if __name__ == '__main__':
    names = sys.argv[1:] or list(SLIDES) + list(STUDIOS) + list(PAGES) + list(ATLAS) + list(PLAIN) + list(TITLES)
    with sync_playwright() as p:
        br = p.chromium.launch(channel='msedge')
        pg = br.new_page()
        for n in names:
            if n in PLAIN:
                plain(n)
            else:
                (slide if n in SLIDES else studio if n in STUDIOS else page if n in PAGES else atlas if n in ATLAS else title)(pg, n)
        br.close()
