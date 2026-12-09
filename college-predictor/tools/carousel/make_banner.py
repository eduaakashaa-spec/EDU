"""Banners drawn as text over an illustration (plain navy picture, subject on the right, kept in tools/carousel/art/).
  * homepage carousel slides: app/static/img/carousel/<name>.webp (1600 x 900) and <name>-wide.webp (2100 x 900)
  * studio page banners:      app/static/img/studio/<name>-studio-banner.webp (1800 x 450)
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
    'chemistry': ('chemistry.jpg', 'Chemistry Studio', 'CBSE Class 12 &middot; JEE Main'),
    'organic': ('organic.jpg', 'Organic Chemistry Studio', 'CBSE Class 12 &middot; JEE Main'),
    'maths12': ('maths12.jpg', 'Maths Studio', 'CBSE Class 12 &middot; JEE Main'),
    'science': ('science.jpg', 'Science Studio', 'CBSE Class 7'),
    'maths': ('maths.jpg', 'Maths Studio', 'CBSE Class 7'),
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
.st .rule{margin:22px 0 0;width:120px}"""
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


if __name__ == '__main__':
    names = sys.argv[1:] or list(SLIDES) + list(STUDIOS)
    with sync_playwright() as p:
        br = p.chromium.launch(channel='msedge')
        pg = br.new_page()
        for n in names:
            (slide if n in SLIDES else studio)(pg, n)
        br.close()
