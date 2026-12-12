"""Maths Studio (Class 11, members): CBSE Class 11 Mathematics (rationalised NCERT), one chapter at a time, in the Class 12 Maths Studio style.
Each chapter is data plus interactive labs in static/js/maths11_<id>.js, drawn by static/js/maths11_core.js (adapted from maths12_core.js).
A chapter is live as soon as its script exists. Exam weights (CBSE unit marks, JEE Main chapters) are in app/data/maths11_weights.py."""
import os

_JS = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'static', 'js')
_C = [
    (1, 'sets', 'Sets', 'Unit I · Sets and Functions', '🧺', 'collect and compare', 'Sets and their representations, empty, finite and infinite sets, subsets and intervals, the universal set, Venn diagrams, union, intersection, difference and complement.'),
    (2, 'relations-and-functions', 'Relations and Functions', 'Unit I · Sets and Functions', '🔗', 'pair it, map it', 'Ordered pairs and the Cartesian product, relations with domain, codomain and range, functions and their graphs: identity, constant, polynomial, rational, modulus, signum and greatest integer, and the algebra of functions.'),
    (3, 'trigonometric-functions', 'Trigonometric Functions', 'Unit I · Sets and Functions', '📐', 'round the unit circle', 'Radian and degree measure, trigonometric functions on the unit circle, signs, domains, ranges and graphs, and the sum, difference, double and triple angle identities.'),
    (4, 'complex-numbers-and-quadratic-equations', 'Complex Numbers and Quadratic Equations', 'Unit II · Algebra', '🌀', 'beyond the real line', 'The need for complex numbers, the algebra of complex numbers, modulus and conjugate, the Argand plane and polar form, and quadratic equations with complex roots.'),
    (5, 'linear-inequalities', 'Linear Inequalities', 'Unit II · Algebra', '⚖️', 'shade the answer', 'Linear inequalities in one variable and their solutions on the number line, and graphical solution of linear inequalities in two variables.'),
    (6, 'permutations-and-combinations', 'Permutations and Combinations', 'Unit II · Algebra', '🎲', 'count without listing', 'The fundamental principle of counting, factorial notation, permutations with and without repetition, combinations, and the formulas for nPr and nCr.'),
    (7, 'binomial-theorem', 'Binomial Theorem', 'Unit II · Algebra', '🔺', 'expand the power', 'History, the statement and proof of the binomial theorem for positive integral indices, Pascal’s triangle, and simple applications.'),
    (8, 'sequences-and-series', 'Sequences and Series', 'Unit II · Algebra', '🔢', 'spot the pattern', 'Sequences and series, the arithmetic and geometric progressions with the nth term and sum, the AM–GM relation, and the sums of n natural numbers, their squares and cubes (JEE).'),
    (9, 'straight-lines', 'Straight Lines', 'Unit III · Coordinate Geometry', '📏', 'slope and intercept', 'Slope of a line and the angle between two lines, the forms of the equation of a line, the general equation, and the distance of a point from a line.'),
    (10, 'conic-sections', 'Conic Sections', 'Unit III · Coordinate Geometry', '🥚', 'slice the cone', 'Sections of a cone, the circle, parabola, ellipse and hyperbola in standard form with their foci, directrices, eccentricity and latus rectum.'),
    (11, 'introduction-to-three-dimensional-geometry', 'Introduction to Three Dimensional Geometry', 'Unit III · Coordinate Geometry', '🧊', 'add a third axis', 'Coordinate axes and planes in three dimensions, the coordinates of a point, and the distance between two points.'),
    (12, 'limits-and-derivatives', 'Limits and Derivatives', 'Unit IV · Calculus', '📈', 'get as close as you like', 'The idea of a limit, limits of polynomial, rational, trigonometric, exponential and logarithmic functions, the derivative as a slope and a rate, and the derivatives of sums, products and quotients.'),
    (13, 'statistics', 'Statistics', 'Unit V · Statistics and Probability', '📊', 'measure the spread', 'Measures of dispersion: range, mean deviation, variance and standard deviation of ungrouped and grouped data.'),
    (14, 'probability', 'Probability', 'Unit V · Statistics and Probability', '🎯', 'count the outcomes', 'Random experiments, outcomes and sample spaces, events and their algebra, the axiomatic approach to probability, and the probability of “not”, “and” and “or” events.'),
]
CHAPTERS = [{'n': n, 'slug': s, 'id': 'ch%d' % n, 'title': t, 'unit': u, 'icon': i, 'tag': g, 'desc': d,
             'live': os.path.exists(os.path.join(_JS, 'maths11_ch%d.js' % n))} for n, s, t, u, i, g, d in _C]
BY_SLUG = {c['slug']: c for c in CHAPTERS if c['live']}


def current():
    # chapters with 'live' checked now, so a chapter script added while the server runs shows up without a restart
    return [dict(c, live=os.path.exists(os.path.join(_JS, 'maths11_%s.js' % c['id']))) for c in CHAPTERS]
UNITS = []
for _c in CHAPTERS:
    if _c['unit'] not in UNITS:
        UNITS.append(_c['unit'])
