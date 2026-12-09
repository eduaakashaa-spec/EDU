"""Homepage carousel: 21:9 versions of the 16:9 slides (app/static/img/carousel/<name>.webp -> <name>-wide.webp, 2100 x 900).
The slide is kept whole and the canvas is widened by 250 px on each side. An edge that is plain background is continued as it is;
an edge where the picture runs off the slide is mirrored, blurred and faded into the background colour.
Run from college-predictor/:  python tools/carousel/make_wide.py [name ...]"""
import os
import sys

import numpy as np
from PIL import Image, ImageFilter

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
DIR = os.path.join(ROOT, 'app', 'static', 'img', 'carousel')
SLIDES = ['slide-1', 'slide-2', 'slide-3', 'slide-4', 'slide-5', 'slide-6', 'edupulse-1', 'edupulse-2', 'edupulse-3', 'edupulse-4', 'edupulse-5', 'hiring-1']
W, H, PAD = 1600, 900, 250


def plain(a, side):
    """True if the 40 px strip at this edge is background only: almost no change along each row."""
    s = a[:, :40] if side == 'l' else a[:, -40:]
    return float(np.abs(np.diff(s.astype(np.float32), axis=1)).mean()) < 0.6 and float(s.astype(np.float32).std(axis=0).mean()) < 30


def extend(a, side):
    edge = a[:, :6] if side == 'l' else a[:, -6:]
    col = edge.astype(np.float32).mean(axis=1, keepdims=True)                 # one colour per row keeps a vertical gradient
    if plain(a, side):
        return np.repeat(col, PAD, axis=1), 'plain'
    strip = (a[:, :PAD][:, ::-1] if side == 'l' else a[:, -PAD:][:, ::-1]).astype(np.float32)
    bg = np.median(a.reshape(-1, 3)[::97].astype(np.float32), axis=0)          # the slide's main background colour
    t = np.linspace(0, 1, PAD, dtype=np.float32)
    t = t if side == 'r' else t[::-1]                                          # 0 at the seam, 1 at the outer edge
    k = (t * t * (3 - 2 * t))[None, :, None]
    soft = np.asarray(Image.fromarray(strip.astype(np.uint8)).filter(ImageFilter.GaussianBlur(26)), dtype=np.float32)
    j = np.clip(t * 9, 0, 1)[None, :, None]                                    # sharp only in the first few px, then out of focus
    strip = strip * (1 - j) + soft * j
    return strip * (1 - k) + bg[None, None, :] * k, 'mirror'


def make(name):
    im = Image.open(os.path.join(DIR, name + '.webp')).convert('RGB')
    assert im.size == (W, H), (name, im.size)
    a = np.asarray(im)
    left, lk = extend(a, 'l')
    right, rk = extend(a, 'r')
    out = np.concatenate([left, a.astype(np.float32), right], axis=1).clip(0, 255).astype(np.uint8)
    img = Image.fromarray(out)
    for x, kind in ((PAD, lk), (PAD + W, rk)):                                 # soften the join of a plain extension
        if kind == 'plain':
            box = (x - 6, 0, x + 6, H)
            img.paste(img.crop(box).filter(ImageFilter.GaussianBlur(3)), box)
    img.save(os.path.join(DIR, name + '-wide.webp'), 'WEBP', quality=86, method=6)
    return lk, rk, img.size


if __name__ == '__main__':
    for n in (sys.argv[1:] or SLIDES):
        print(n, *make(n))
