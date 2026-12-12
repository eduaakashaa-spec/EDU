"""Banner for the IIIT Admissions Atlas page (app/static/img/iiits/banner.jpg), in the style of the other atlas banners,
with a strip of IIIT campus photos (app/static/img/iiits/<key>.webp, made by make_images.py) on the right.
Run after make_images.py: python tools/iiit_atlas/make_banner.py"""
import os
from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
IMG = os.path.join(ROOT, 'app', 'static', 'img', 'iiits')
W, H = 1584, 396
NAVY = (22, 58, 112)
img = Image.new('RGB', (W, H), NAVY)
keys = [k for k in ('iiith', 'iiita', 'iiitd', 'iiitb') if os.path.exists(os.path.join(IMG, k + '.webp'))]
pw = 280                                          # 2 x 2 grid of photo cards right of the title
for i, k in enumerate(keys):                       # fanned cards, alternating up and down
    p = Image.open(os.path.join(IMG, k + '.webp')).convert('RGB').resize((pw, int(pw * 360 / 640)), Image.LANCZOS)
    card = Image.new('RGB', (p.width + 12, p.height + 12), 'white')
    card.paste(p, (6, 6))
    card = card.rotate((-4, 3, -2, 4)[i % 4], expand=True, resample=Image.BICUBIC, fillcolor=NAVY)
    sh = Image.new('L', card.size, 0)
    ImageDraw.Draw(sh).rectangle((10, 10, card.width - 10, card.height - 10), fill=140)
    x, y = 968 + (i % 2) * 300 + (i // 2) * 14, 22 + (i // 2) * 182
    img.paste((4, 14, 40), (x + 8, y + 10), sh.filter(ImageFilter.GaussianBlur(10)))
    img.paste(card, (x, y))
fade = Image.new('L', (W, H), 0)
ImageDraw.Draw(fade).rectangle((0, 0, 880, H), fill=255)
img.paste(Image.new('RGB', (W, H), NAVY), (0, 0), fade.filter(ImageFilter.GaussianBlur(40)))
d = ImageDraw.Draw(img)
F = 'C:/Windows/Fonts/'
logo, head = ImageFont.truetype(F + 'segoeuib.ttf', 28), ImageFont.truetype(F + 'georgiab.ttf', 66)
sub, small = ImageFont.truetype(F + 'segoeui.ttf', 30), ImageFont.truetype(F + 'segoeui.ttf', 21)
d.text((80, 40), 'Edu', font=logo, fill='white')
d.text((80 + d.textlength('Edu', font=logo), 40), 'Aakashaa', font=logo, fill='#FF7A24')
d.text((80, 130), 'IIIT Admissions Atlas', font=head, fill='white')
d.text((80, 222), '31 IIITs · JoSAA and DASA 2026 · fees and routes', font=sub, fill='white')
d.text((80, 268), 'For JEE Main 2027 aspirants and NRI families', font=small, fill='#E6ECF8')
d.rectangle((80, 304, 185, 306), fill='#FF7A24')
out = os.path.join(IMG, 'banner.jpg')
img.save(out, quality=84, optimize=True, progressive=True)
print(out, os.path.getsize(out) // 1024, 'KB')
