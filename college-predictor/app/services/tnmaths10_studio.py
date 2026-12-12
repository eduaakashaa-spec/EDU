"""Maths Studio (TN Class 10, members): Tamil Nadu State Board Class 10 (SSLC) Mathematics, one textbook unit at a time, in the style of the
other studios. Tamil Nadu matriculation schools follow the State Board (Samacheer Kalvi) syllabus, so one studio serves State Board and
matriculation students alike. Each unit is a data file, static/js/tnmaths10_<id>.js (u1 to u8), drawn by the shared engine
static/js/tnmaths10_core.js on templates/tnmaths10_chapter.html. A unit is live as soon as its data file exists. Exam information
(the SSLC paper design, how each unit is asked, the 2027 exam date) is in app/data/tnmaths10_weights.py.
Not to be confused with the CBSE Class 10 Maths Studio (services/maths10_studio.py), which has its own pages at /maths-studio-10."""
import os

_JS = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'static', 'js')
_C = [
    (1, 'relations-and-functions', 'Relations and Functions', '🔗', 'pairs, arrows and graphs',
     'Ordered pairs and Cartesian products, relations, functions and their types, composition of functions, and the graphs of linear, quadratic, cubic and reciprocal functions.'),
    (2, 'numbers-and-sequences', 'Numbers and Sequences', '🔢', 'divide, then find the pattern',
     'Euclid’s division lemma and algorithm, the Fundamental Theorem of Arithmetic, modular arithmetic, arithmetic and geometric progressions and their sums, and special series.'),
    (3, 'algebra', 'Algebra', '🧮', 'the biggest unit in the paper',
     'Linear equations in three variables, GCD and LCM of polynomials, rational expressions, square roots of polynomials, quadratic equations and graphs, graphs of variation, and matrices.'),
    (4, 'geometry', 'Geometry', '📐', 'similar triangles and tangents',
     'Similar triangles, the Basic Proportionality and Angle Bisector Theorems, Pythagoras theorem, circles and tangents, concurrency theorems, and constructions of triangles and tangents.'),
    (5, 'coordinate-geometry', 'Coordinate Geometry', '📍', 'slopes and straight lines',
     'Area of a triangle and a quadrilateral from coordinates, inclination and slope, parallel and perpendicular lines, and the forms of the equation of a straight line.'),
    (6, 'trigonometry', 'Trigonometry', '🗼', 'identities and heights',
     'Trigonometric identities and how to prove them, and heights and distances with angles of elevation and depression.'),
    (7, 'mensuration', 'Mensuration', '🧊', 'cylinders, cones, spheres and frustums',
     'Surface area and volume of the cylinder, hollow cylinder, cone, sphere, hemisphere and frustum, combined solids, and melting one solid into another.'),
    (8, 'statistics-and-probability', 'Statistics and Probability', '🎲', 'spread and chance',
     'Range, variance, standard deviation and the coefficient of variation, and probability with the algebra of events and the addition theorem.'),
]
CHAPTERS = [{'n': n, 'slug': s, 'id': 'u%d' % n, 'title': t, 'unit': 'Unit %d: %s' % (n, t), 'unit_n': n, 'icon': i, 'tag': g, 'desc': d}
            for n, s, t, i, g, d in _C]


def current():
    # units with 'live' checked now, so a unit file added while the server runs shows up without a restart
    return [dict(c, live=os.path.exists(os.path.join(_JS, 'tnmaths10_%s.js' % c['id']))) for c in CHAPTERS]
