"""Maths Studio (Class 12, members): CBSE Class 12 Mathematics (NCERT Mathematics Part I and Part II, rationalised), one chapter at a time,
in the Physics Studio style. Each chapter is data plus interactive labs in static/js/maths12_<id>.js, drawn by static/js/maths12_core.js.
Past-paper tags are in app/data/maths_papers.py. To add or change a chapter: edit its script; the entry below gives the page its title and place."""

CHAPTERS = [
    {'n': 1, 'slug': 'relations-and-functions', 'id': 'ch1', 'title': 'Relations and Functions', 'unit': 'Unit I · Relations and Functions', 'part': 'Part I', 'icon': '🔗', 'live': True,
     'tag': 'pair it, map it', 'desc': 'Reflexive, symmetric, transitive and equivalence relations with equivalence classes, and one-one, onto and bijective functions.'},
    {'n': 2, 'slug': 'inverse-trigonometric-functions', 'id': 'ch2', 'title': 'Inverse Trigonometric Functions', 'unit': 'Unit I · Relations and Functions', 'part': 'Part I', 'icon': '📐', 'live': True,
     'tag': 'undo the ratio', 'desc': 'Domains, ranges and principal value branches of the six inverse trigonometric functions, their graphs and how to simplify expressions with them.'},
    {'n': 3, 'slug': 'matrices', 'id': 'ch3', 'title': 'Matrices', 'unit': 'Unit II · Algebra', 'part': 'Part I', 'icon': '🧮', 'live': True,
     'tag': 'rows and columns', 'desc': 'Order and types of matrices, addition, scalar and matrix multiplication, transpose, symmetric and skew-symmetric matrices, and invertible matrices.'},
    {'n': 4, 'slug': 'determinants', 'id': 'ch4', 'title': 'Determinants', 'unit': 'Unit II · Algebra', 'part': 'Part I', 'icon': '🔢', 'live': True,
     'tag': 'one number from a square', 'desc': 'Determinants up to order 3, area of a triangle, minors and cofactors, adjoint and inverse, and solving linear equations by the matrix method.'},
    {'n': 5, 'slug': 'continuity-and-differentiability', 'id': 'ch5', 'title': 'Continuity and Differentiability', 'unit': 'Unit III · Calculus', 'part': 'Part I', 'icon': '〰️', 'live': True,
     'tag': 'no breaks, no corners', 'desc': 'Continuity, differentiability, the chain rule, implicit, inverse trigonometric, exponential and logarithmic derivatives, parametric forms and second-order derivatives.'},
    {'n': 6, 'slug': 'application-of-derivatives', 'id': 'ch6', 'title': 'Application of Derivatives', 'unit': 'Unit III · Calculus', 'part': 'Part I', 'icon': '📈', 'live': True,
     'tag': 'read the slope', 'desc': 'Rate of change, increasing and decreasing functions, and maxima and minima with the first and second derivative tests and optimisation problems.'},
    {'n': 7, 'slug': 'integrals', 'id': 'ch7', 'title': 'Integrals', 'unit': 'Unit III · Calculus', 'part': 'Part II', 'icon': '∫', 'live': True,
     'tag': 'undo the derivative', 'desc': 'Integration as the inverse of differentiation, substitution, partial fractions and by parts, the special integrals, definite integrals, the fundamental theorem and their properties.'},
    {'n': 8, 'slug': 'application-of-integrals', 'id': 'ch8', 'title': 'Application of Integrals', 'unit': 'Unit III · Calculus', 'part': 'Part II', 'icon': '🟧', 'live': True,
     'tag': 'area under the curve', 'desc': 'Area under simple curves: lines, circles, parabolas and ellipses in standard form, with vertical and horizontal strips.'},
    {'n': 9, 'slug': 'differential-equations', 'id': 'ch9', 'title': 'Differential Equations', 'unit': 'Unit III · Calculus', 'part': 'Part II', 'icon': '🌀', 'live': True,
     'tag': 'find the family of curves', 'desc': 'Order and degree, general and particular solutions, variables separable, homogeneous equations and linear equations of the first order.'},
    {'n': 10, 'slug': 'vector-algebra', 'id': 'ch10', 'title': 'Vector Algebra', 'unit': 'Unit IV · Vectors and Three-Dimensional Geometry', 'part': 'Part II', 'icon': '➡️', 'live': True,
     'tag': 'size and direction', 'desc': 'Types of vectors, direction cosines and ratios, addition, section formula, and the scalar (dot) and vector (cross) products with their uses.'},
    {'n': 11, 'slug': 'three-dimensional-geometry', 'id': 'ch11', 'title': 'Three Dimensional Geometry', 'unit': 'Unit IV · Vectors and Three-Dimensional Geometry', 'part': 'Part II', 'icon': '🧊', 'live': True,
     'tag': 'lines in space', 'desc': 'Direction cosines and ratios of a line, the equation of a line in vector and Cartesian form, the angle between two lines, skew lines and the shortest distance.'},
    {'n': 12, 'slug': 'linear-programming', 'id': 'ch12', 'title': 'Linear Programming', 'unit': 'Unit V · Linear Programming', 'part': 'Part II', 'icon': '📊', 'live': True,
     'tag': 'best corner wins', 'desc': 'Constraints, the objective function, feasible regions (bounded and unbounded) and the corner point method for the optimal solution.'},
    {'n': 13, 'slug': 'probability', 'id': 'ch13', 'title': 'Probability', 'unit': 'Unit VI · Probability', 'part': 'Part II', 'icon': '🎲', 'live': True,
     'tag': 'what is given changes the odds', 'desc': 'Conditional probability, the multiplication theorem, independent events, total probability and Bayes’ theorem.'},
]
BY_SLUG = {c['slug']: c for c in CHAPTERS if c['live']}
UNITS = []
for _c in CHAPTERS:
    if _c['unit'] not in UNITS:
        UNITS.append(_c['unit'])
