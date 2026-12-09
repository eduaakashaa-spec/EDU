"""Draw the images for the "Facebook lead welcome" email template.

  app/static/img/email/fb-lead-header.jpg   header banner: title and NRI admission artwork (1120 x 360, shown at 560 px)
  app/static/img/email/wa-group-qr.png      QR code of the DASA/CIWG NRI Admission 2027 WhatsApp group,
                                            cropped from the group's share screenshot

JPG and PNG, not WebP, so Outlook and older mail apps show them.
Run from college-predictor/:  python tools/email/make_fb_lead_header.py
"""
import os

from PIL import Image, ImageDraw, ImageFilter, ImageFont

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
OUT = os.path.join(ROOT, 'app', 'static', 'img', 'email')
ART = os.path.join(ROOT, 'tools', 'carousel', 'art', 'nri.jpg')  # the NRI Admission Guide artwork
WA_SHOT = os.path.join(HERE, 'art', 'wa-group-dasa-nri-2027.jpg')
FONTS = 'C:/Windows/Fonts/'

NAVY, NAVY_DARK, ORANGE, ORANGE_LIGHT = (14, 58, 138), (9, 30, 78), (255, 107, 10), (255, 147, 80)
W, H = 1120, 360


def font(name, size):
    for f in (os.path.join(FONTS, name), name):
        try:
            return ImageFont.truetype(f, size)
        except OSError:
            continue
    return ImageFont.load_default()


def header():
    """Navy banner: title on the left, the NRI admission artwork (college, globe, passport) on the right."""
    art = Image.open(ART).convert('RGB')
    bg = art.getpixel((200, 450))                        # the artwork's own navy, so the two blend
    im = Image.new('RGB', (W, H), bg)
    px = im.load()
    for x in range(W):                                   # slightly darker on the left, behind the text
        for y in range(H):
            t = max(0.0, 1 - x / (W * 0.6)) * 0.35
            px[x, y] = tuple(int(bg[i] + (NAVY_DARK[i] - bg[i]) * t) for i in range(3))
    crop = art.crop((760, 60, 1500, 830))                # building, globe, passport and paper plane
    h = H - 10
    w = int(crop.width * h / crop.height)
    crop = crop.resize((w, h), Image.LANCZOS)
    mask = Image.new('L', (w, h), 255)                   # feather the left edge into the background
    md = ImageDraw.Draw(mask)
    for i in range(60):                                  # ...and the right edge, so no seam shows
        md.line([(i, 0), (i, h)], fill=int(255 * i / 60))
        md.line([(w - 1 - i, 0), (w - 1 - i, h)], fill=int(255 * i / 60))
    im.paste(crop, (W - w - 10, 0), mask)

    d = ImageDraw.Draw(im)
    x = 64
    big, mid, small = font('arialbd.ttf', 70), font('arialbd.ttf', 34), font('arial.ttf', 27)
    d.text((x, 62), 'Edu', font=big, fill=(255, 255, 255))
    d.text((x + d.textlength('Edu', font=big), 62), 'AakashaA', font=big, fill=ORANGE_LIGHT)
    d.text((x, 160), 'DASA & NRI Engineering', font=mid, fill=(255, 255, 255))
    d.text((x, 202), 'Admissions 2027', font=mid, fill=(255, 255, 255))
    d.text((x, 256), 'Engineering College Admission Map  ·  free edition', font=small, fill=(185, 198, 232))
    d.rounded_rectangle((x, 304, x + 120, 312), radius=4, fill=ORANGE)
    for i in range(W):                                   # orange accent bar at the foot
        t = i / W
        d.line([(i, H - 10), (i, H)], fill=tuple(int(ORANGE[k] + (ORANGE_LIGHT[k] - ORANGE[k]) * t) for k in range(3)))
    os.makedirs(OUT, exist_ok=True)
    im.save(os.path.join(OUT, 'fb-lead-header.jpg'), quality=90, optimize=True, progressive=True)


def qr():
    shot = Image.open(WA_SHOT).convert('RGB')
    box = (162, 508, 428, 774)                           # the QR square in the 591 x 1280 share screenshot
    q = shot.crop(box).resize((360, 360), Image.LANCZOS)
    out = Image.new('RGB', (420, 420), (255, 255, 255))  # white quiet zone so phone cameras can read it
    out.paste(q, (30, 30))
    out.save(os.path.join(OUT, 'wa-group-qr.png'), optimize=True)


if __name__ == '__main__':
    header()
    qr()
    print('wrote', os.path.join(OUT, 'fb-lead-header.jpg'), 'and wa-group-qr.png')
