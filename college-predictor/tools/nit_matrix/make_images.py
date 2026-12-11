"""Campus photos for the NIT Decision Matrix tiles: app/static/img/nit_matrix/<key>.webp (640 x 360).
Source: the EduAakashaA NITs photo folder (pass its path).  python tools/nit_matrix/make_images.py "<folder>"
NITs without a photo in the folder get a plain tile in the tool."""
import os, sys
from PIL import Image, ImageOps
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(os.path.dirname(HERE))
PICK = {'manit': r'MA NIT BHOPAL\MA NIT Bhopal_1.jpg', 'mnnit': r'MN NIT ALLAHBAD\MN NIT Allahabad_1.jpg', 'mnit': r'MNIT JAIPUR\Malaviya NIT Jaipur_1.jpg',
        'nitc': r'NIT CALICUT\NIT Calicuts.jpg', 'nitd': r'NIT DELHI\NIT Delhi_1.jpg', 'nitdgp': r'NIT DURGAPUR\NIT Durgapur_1.jpg', 'nitgoa': r'NIT GOA\NIT Goa_1.jpg',
        'nitj': r'NIT JALANDHAR\NIT, Jalandhar_1.jpg', 'nitjsr': r'NIT JAMSHEDPUR\NIT, Jamshedpur_1.jpg', 'nitkkr': r'NIT KURUSHETRA\NIT, Kurukshetra_1.jpg',
        'nitpy': r'NIT PUDECHERRY\NIT Puducherry_1.jpg', 'nitr': r'NIT ROURKELA\NIT, Rourkela_1.jpg', 'nitk': r'NIT SURATKAL\nitk-suratkal-campus.jpg',
        'nitsri': r'NIT Srinagar\national-institute-of-technology-srinagar.jpg', 'nitt': r'NIT TRICHY\NIT Trichy01.jpg', 'nitw': r'NIT WARANGAL\NIT-warangal-1.jpg',
        'svnit': r'SV NIT SURAT\SV NIT, Surat_1.jpg', 'vnit': r'VNIT Nagpur\VNIT Nagpur.jpg'}
# Photos taken from each institute's own official website (saved by hand as <key>.webp, same size); the address each came from:
WEB = {
    'nits': 'https://www.nits.ac.in/storage/files/about.jpg',
    'nitp': 'https://www.nitp.ac.in/home-page-carosel/Hostel.jpeg',
    'nitrr': 'https://www.nitrr.ac.in/images/gate_nitrr_2026.jpg',
    'nitn': 'https://www.nitnagaland.ac.in/templates/g5_helium/custom/images/Gallery/GalMainBuilding.JPG',
    'nitsk': 'https://nitsikkim.ac.in/assets/images/convocationBanner2024.jpg',
    'nituk': 'https://nituk.ac.in/nituk/images/slider/slide10.webp',
    'nith': 'https://nith.ac.in/uploads/topics/hostelphoto16442124065939.jpg',
    'nitmn': 'https://nitmanipur.ac.in/images/Arial1.jpg',
    'nitmz': 'https://nitmz.ac.in/wp-content/uploads/2024/07/acad1.jpg',
}
if __name__ == '__main__':
    src = sys.argv[1]; dst = os.path.join(ROOT, 'app', 'static', 'img', 'nit_matrix'); os.makedirs(dst, exist_ok=True)
    for k, f in PICK.items():
        im = ImageOps.exif_transpose(Image.open(os.path.join(src, f.replace('\\', os.sep)))).convert('RGB')
        ImageOps.fit(im, (640, 360), Image.LANCZOS, centering=(0.5, 0.45)).save(os.path.join(dst, k + '.webp'), 'WEBP', quality=80, method=6)
    print(len(PICK), 'photos,', sum(os.path.getsize(os.path.join(dst, f)) for f in os.listdir(dst)) // 1024, 'KB')
