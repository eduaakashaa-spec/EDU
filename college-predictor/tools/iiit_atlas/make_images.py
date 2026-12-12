"""Campus photos for the IIIT Admissions Atlas: app/static/img/iiits/<key>.webp (640 x 360).

Two sources:
  PICK   photos in the EduAakashaA NITs photo folder (pass its path as the first argument)
  data/photos.json   photos from each IIIT's own official website, downloaded into a folder (pass it as the second argument;
                     files named <key>.<ext>); the page each came from is kept in photos.json and shown under the photo.
Run: python tools/iiit_atlas/make_images.py "<EduAakashaA NITs folder>" ["<downloaded official photos folder>"]
IIITs without a photo get no image in the atlas."""
import os
import sys

from PIL import Image, ImageOps

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
DST = os.path.join(ROOT, 'app', 'static', 'img', 'iiits')
PICK = {'abviiitm': r'ATAL BIHARI VAJPAYEE IIIT AND MANAGMENT GWALIOR\Atal Bihari Vajpayee IIIT & Management Gwalior_1.jpg',
        'iiita': r'IIIT Allahbad\IIIT, Allahabad_1.jpg', 'iiitdmk': r'IIIT DESIGM AM MANUFACTURING KANCHEEPURAM\IIIT, Design & Manufacturing, Kancheepuram_1.jpg',
        'iiitp': r'IIIT PUNE\IIIT (IIIT) Pune_1.jpg'}

SKIP = {'iiitl'}   # the official IIIT Lucknow image is mostly sky; Sri City's library photo is a rendering (left out of PICK)


def save(path, key):
    im = ImageOps.exif_transpose(Image.open(path)).convert('RGB')
    ImageOps.fit(im, (640, 360), Image.LANCZOS, centering=(0.5, 0.45)).save(os.path.join(DST, key + '.webp'), 'WEBP', quality=80, method=6)


if __name__ == '__main__':
    os.makedirs(DST, exist_ok=True)
    for k, f in PICK.items():
        save(os.path.join(sys.argv[1], f.replace('\\', os.sep)), k)
    if len(sys.argv) > 2:
        for f in sorted(os.listdir(sys.argv[2])):
            k = os.path.splitext(f)[0]
            if k not in PICK and k not in SKIP:
                try:
                    save(os.path.join(sys.argv[2], f), k)
                except Exception as e:  # not an image, or unreadable
                    print('skipped', f, e)
    print(len(os.listdir(DST)), 'photos,', sum(os.path.getsize(os.path.join(DST, f)) for f in os.listdir(DST)) // 1024, 'KB')
