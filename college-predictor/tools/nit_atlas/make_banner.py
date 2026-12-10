"""Banner for the NIT Admissions Atlas page (app/static/img/nits/banner.jpg), in the style of the other atlas banners.
Art: tools/carousel/art/engg-colleges.jpg (campus buildings with location pins). Run: python tools/nit_atlas/make_banner.py"""
import os
from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
W, H = 1584, 396
art = Image.open(os.path.join(ROOT, 'tools', 'carousel', 'art', 'engg-colleges.jpg')).convert('RGB')
bg = art.getpixel((300, 300))
img = Image.new('RGB', (W, H), bg)
crop = art.crop((860, 210, 1900, 830))                       # buildings, pins and the orange sun
s = (H - 20) / crop.height
crop = crop.resize((int(crop.width * s), int(crop.height * s)), Image.LANCZOS)
mask = Image.new('L', crop.size, 0)
ImageDraw.Draw(mask).rectangle((40, 30, crop.width - 30, crop.height - 30), fill=255)
mask = mask.filter(ImageFilter.GaussianBlur(28))
img.paste(crop, (W - crop.width - 20, 10), mask)
d = ImageDraw.Draw(img)
F = 'C:/Windows/Fonts/'
logo, head = ImageFont.truetype(F + 'segoeuib.ttf', 28), ImageFont.truetype(F + 'georgiab.ttf', 66)
sub, small = ImageFont.truetype(F + 'segoeui.ttf', 30), ImageFont.truetype(F + 'segoeui.ttf', 21)
d.text((80, 40), 'Edu', font=logo, fill='white')
d.text((80 + d.textlength('Edu', font=logo), 40), 'Aakashaa', font=logo, fill='#FF7A24')
d.text((80, 130), 'NIT Admissions Atlas', font=head, fill='white')
d.text((80, 222), '31 NITs · JoSAA 2026 closing ranks · fees and DASA', font=sub, fill='white')
d.text((80, 268), 'For JEE Main 2027 aspirants and NRI families', font=small, fill='#E6ECF8')
d.rectangle((80, 304, 185, 306), fill='#FF7A24')
out = os.path.join(ROOT, 'app', 'static', 'img', 'nits', 'banner.jpg')
img.save(out, quality=84, optimize=True, progressive=True)
print(out, os.path.getsize(out) // 1024, 'KB')
