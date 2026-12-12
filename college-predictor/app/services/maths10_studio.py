"""Maths Studio (Class 10, members): CBSE Class 10 Mathematics, one NCERT chapter at a time, in the style of the other studios.
One syllabus serves both CBSE papers, Mathematics Standard (041) and Mathematics Basic (241); the two papers differ in how hard
the questions are, not in the chapters. Each chapter is a data file, static/js/maths10_<id>.js, drawn by the shared engine
static/js/maths10_core.js on templates/maths10_chapter.html. A chapter is live as soon as its data file exists. Exam weights
(CBSE unit marks, Standard and Basic paper design, past sample-paper questions) are in app/data/maths10_weights.py and
app/data/maths10_papers.py. Not to be confused with the Class 7 Maths Studio (services/maths_studio.py)."""
import os

_JS = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'static', 'js')
_C = [
    (1, 1, 'real-numbers', 'Real Numbers', '🔢', 'primes build every number',
     'The Fundamental Theorem of Arithmetic, HCF and LCM by prime factorisation, and proofs that numbers such as √2, √3 and √5 are irrational.'),
    (2, 2, 'polynomials', 'Polynomials', '📈', 'zeros and their graphs',
     'Zeros of a polynomial read from its graph, and the relation between the zeros and the coefficients of a quadratic polynomial.'),
    (3, 2, 'pair-of-linear-equations-in-two-variables', 'Pair of Linear Equations in Two Variables', '✖️', 'two lines, one answer',
     'Solving a pair of linear equations by graph, substitution and elimination, consistency and the number of solutions, and word problems.'),
    (4, 2, 'quadratic-equations', 'Quadratic Equations', '🧮', 'factorise or use the formula',
     'Standard form, solving by factorisation and by the quadratic formula, the discriminant and the nature of roots, and word problems from daily life.'),
    (5, 2, 'arithmetic-progressions', 'Arithmetic Progressions', '🪜', 'add the same step each time',
     'The common difference, the nth term and the sum of the first n terms of an arithmetic progression, with daily-life problems.'),
    (6, 4, 'triangles', 'Triangles', '📐', 'same shape, different size',
     'Similar figures and similar triangles, the Basic Proportionality Theorem and its converse, and the AA, SSS and SAS criteria for similarity.'),
    (7, 3, 'coordinate-geometry', 'Coordinate Geometry', '📍', 'distance and section formulas',
     'The distance formula, the section formula for internal division, and using them to test shapes and find points.'),
    (8, 5, 'introduction-to-trigonometry', 'Introduction to Trigonometry', '📏', 'ratios of a right triangle',
     'The six trigonometric ratios of an acute angle, their values at 0°, 30°, 45°, 60° and 90°, and the identity sin²A + cos²A = 1 with simple identities built on it.'),
    (9, 5, 'some-applications-of-trigonometry', 'Some Applications of Trigonometry', '🗼', 'heights and distances',
     'Angles of elevation and depression, and finding heights and distances with at most two right triangles and angles of 30°, 45° and 60°.'),
    (10, 4, 'circles', 'Circles', '⭕', 'tangents meet the radius at 90°',
     'Tangents to a circle, the proof that a tangent is perpendicular to the radius, and the proof that the two tangents from an outside point are equal.'),
    (11, 6, 'areas-related-to-circles', 'Areas Related to Circles', '🍕', 'sectors and segments',
     'Area of a sector and of a segment of a circle, the length of an arc, and areas of figures made from circles, sectors and polygons.'),
    (12, 6, 'surface-areas-and-volumes', 'Surface Areas and Volumes', '🧊', 'solids put together',
     'Surface areas and volumes of solids made by joining any two of a cube, cuboid, sphere, hemisphere, right circular cylinder and cone.'),
    (13, 7, 'statistics', 'Statistics', '📊', 'mean, median and mode of grouped data',
     'Mean of grouped data by the direct, assumed-mean and step-deviation methods, and the mode and median of grouped data.'),
    (14, 7, 'probability', 'Probability', '🎲', 'favourable over total',
     'The classical definition of probability, simple problems with coins, dice and cards, and complementary events.'),
]
UNITS = {1: 'Unit I: Number Systems', 2: 'Unit II: Algebra', 3: 'Unit III: Coordinate Geometry', 4: 'Unit IV: Geometry',
         5: 'Unit V: Trigonometry', 6: 'Unit VI: Mensuration', 7: 'Unit VII: Statistics and Probability'}
ROMAN = {1: 'I', 2: 'II', 3: 'III', 4: 'IV', 5: 'V', 6: 'VI', 7: 'VII'}
CHAPTERS = [{'n': n, 'slug': s, 'id': 'ch%d' % n, 'title': t, 'unit': UNITS[u], 'unit_n': u, 'icon': i, 'tag': g, 'desc': d} for n, u, s, t, i, g, d in _C]


def current():
    # chapters with 'live' checked now, so a chapter file added while the server runs shows up without a restart
    return [dict(c, live=os.path.exists(os.path.join(_JS, 'maths10_%s.js' % c['id']))) for c in CHAPTERS]
