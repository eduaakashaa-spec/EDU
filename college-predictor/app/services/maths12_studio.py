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

# ---- Content map (/maths-studio-12/content-map) -------------------------------------------------------------------
# Topics and labs per chapter come from app/data/maths12_map.json, written by `node tools/maths12/build_map.js` from the chapter scripts.
# What follows is the part a script cannot read out: what each chapter needs from Class 11, and how the chapters lean on each other.
CLASS11 = {
    'ch1': ['Sets and their operations', 'Relations and functions (domain, range, graphs)', 'Cartesian product of sets'],
    'ch2': ['Trigonometric functions and their graphs', 'Values at standard angles', 'Trigonometric identities (sum, double angle)'],
    'ch3': ['Simultaneous linear equations', 'Order and arrangement of numbers in rows and columns'],
    'ch4': ['Linear equations in two and three variables', 'Area of a triangle from coordinates', 'Straight lines'],
    'ch5': ['Limits and derivatives (first principles, product and quotient rules)', 'Functions and their graphs', 'Trigonometric, exponential and logarithmic functions'],
    'ch6': ['Derivative as a rate and as a slope', 'Solving inequalities with a sign chart', 'Mensuration formulas (cylinder, cone, sphere, box)'],
    'ch7': ['Derivatives of standard functions', 'Trigonometric identities', 'Partial fractions and completing the square'],
    'ch8': ['Graphs of lines, circles, parabolas and ellipses (conic sections)', 'Points of intersection of two curves'],
    'ch9': ['Derivatives and standard integrals', 'Exponential and logarithmic functions'],
    'ch10': ['Coordinates in two and three dimensions', 'Distance and section formulas', 'Trigonometric ratios of standard angles'],
    'ch11': ['Introduction to three-dimensional geometry (coordinates, distance)', 'Straight lines in two dimensions (slope, angle between lines)'],
    'ch12': ['Linear inequalities in two variables and their graphs', 'Straight lines and their intercepts'],
    'ch13': ['Sample space, events and the axioms of probability (Class 11)', 'Permutations and combinations', 'Mean of a frequency distribution (statistics)'],
}
# (from, to, why): the earlier chapter is used in the later one
LINKS = [
    ('ch1', 'ch2', 'An inverse exists only for a bijection, so each trigonometric function is restricted to a branch where it is one-one and onto.'),
    ('ch1', 'ch5', 'Continuity and differentiability are properties of functions; composite functions give the chain rule.'),
    ('ch2', 'ch5', 'Derivatives of the inverse trigonometric functions, and simplifying by substitution before differentiating.'),
    ('ch2', 'ch7', 'Standard integrals whose answers are inverse trigonometric functions.'),
    ('ch3', 'ch4', 'A determinant is defined for a square matrix; the adjoint, the inverse and the matrix method all need matrix multiplication.'),
    ('ch4', 'ch10', 'The vector (cross) product is expanded as a 3 by 3 determinant.'),
    ('ch5', 'ch6', 'Every application needs the derivative first: rates, increasing and decreasing, maxima and minima.'),
    ('ch5', 'ch7', 'Integration is the inverse of differentiation: each derivative read backwards is a standard integral.'),
    ('ch7', 'ch8', 'An area is a definite integral.'),
    ('ch7', 'ch9', 'Solving a differential equation ends in one or two integrations.'),
    ('ch10', 'ch11', 'Lines in space are written with vectors; angles and distances use the dot and cross products.'),
]
SHORT = {'ch1': 'Relations & Functions', 'ch2': 'Inverse Trigonometry', 'ch3': 'Matrices', 'ch4': 'Determinants', 'ch5': 'Continuity & Derivatives', 'ch6': 'Applying Derivatives',
         'ch7': 'Integrals', 'ch8': 'Application of Integrals', 'ch9': 'Differential Equations', 'ch10': 'Vector Algebra', 'ch11': '3D Geometry', 'ch12': 'Linear Programming', 'ch13': 'Probability'}
_NW, _NH, _X0, _DX, _Y0, _DY = 158, 46, 196, 170, 44, 96
_SHIFT = {1: 3, 3: 3}      # Algebra and Vectors sit to the right, so the arrows between units have room


def content_map(jee):
    """Everything the content map page shows: units with marks, chapters with topics, labs, Class 11 roots, links, board marks and JEE counts,
    plus node and edge geometry for the SVG map."""
    import json
    import os
    from app.data import maths_papers as mp
    with open(os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'data', 'maths12_map.json'), encoding='utf-8') as f:
        raw = json.load(f)
    jee_n = {c['ch']: c['n'] for c in jee['chs']}
    full = [p for p in mp.PAPERS if p['full']]
    by_id, units, pos = {}, [], {}
    for name, marks, chs in mp._UNITS:
        row = len(units)
        unit = {'name': name, 'marks': marks, 'chapters': [], 'y': _Y0 + row * _DY, 'tone': 'abcdef'[row]}
        for k, cid in enumerate(chs):
            c = dict(next(x for x in CHAPTERS if x['id'] == cid))
            per = [sum(r[2] for r in mp.ROWS if r[0] == p['id'] and r[6] == cid and not r[4]) for p in full]
            c.update(topics=raw[cid]['topics'], labs=raw[cid]['labs'], class11=CLASS11[cid], short=SHORT[cid], tone=unit['tone'], unit_name=name, unit_marks=marks,
                     papers=[{'label': p['label'], 'marks': m} for p, m in zip(full, per)], lo=min(per), hi=max(per), avg=round(sum(per) / len(per), 1),
                     jee=sum(jee_n.get(k2, 0) for k2 in mp.JEE_CH[cid]), core=sum(1 for t in raw[cid]['topics'] if not t['jee']), extra=sum(1 for t in raw[cid]['topics'] if t['jee']),
                     formulas=sum(t['formulas'] for t in raw[cid]['topics']), examples=sum(t['examples'] for t in raw[cid]['topics']),
                     needs=[], feeds=[], x=_X0 + (k + _SHIFT.get(row, 0)) * _DX, y=unit['y'])
            pos[cid] = (c['x'], c['y'], k, row)
            by_id[cid] = c
            unit['chapters'].append(c)
        units.append(unit)
    edges = []
    for a, b, why in LINKS:
        by_id[b]['needs'].append({'id': a, 'n': by_id[a]['n'], 'title': by_id[a]['title'], 'why': why})
        by_id[a]['feeds'].append({'id': b, 'n': by_id[b]['n'], 'title': by_id[b]['title'], 'why': why})
        (ax, ay, ak, ar), (bx, by, bk, br) = pos[a], pos[b]
        if ar == br and bk == ak + 1:        # neighbours in a row: a straight arrow
            d = 'M%d %d L%d %d' % (ax + _NW, ay + _NH // 2, bx - 7, by + _NH // 2)
        elif ar == br:                         # same row, one chapter between: arc over it
            x1, x2 = ax + _NW // 2 + 20, bx + _NW // 2 - 20
            d = 'M%d %d C%d %d %d %d %d %d' % (x1, ay, x1 + 30, ay - 40, x2 - 30, by - 40, x2, by - 7)
        else:                                  # a later unit: bottom edge to top edge, passing between the chapters of any unit in between
            x1, x2 = ax + _NW // 2, bx + _NW // 2 + (18 if bx < ax else -18 if bx > ax else 0)
            pts = [(x1, ay + _NH)]
            for r in range(ar + 1, br):
                ry = _Y0 + r * _DY
                wx = x1 + (x2 - x1) * (ry + _NH / 2 - ay - _NH) / float(by - ay - _NH)
                for nx in sorted(v[0] for v in pos.values() if v[3] == r):
                    if nx - 8 < wx < nx + _NW + 8:
                        wx = nx - 6 if wx - nx < _NW / 2 else nx + _NW + 6
                        break
                pts += [(wx, ry - 8), (wx, ry + _NH + 8)]
            pts.append((x2, by - 7))
            d = 'M%d %d' % pts[0]
            for (px, py), (qx, qy) in zip(pts, pts[1:]):
                d += ' L%d %d' % (qx, qy) if px == qx else ' C%d %d %d %d %d %d' % (px, (py + qy) / 2, qx, (py + qy) / 2, qx, qy)
        edges.append({'a': a, 'b': b, 'd': d, 'why': why})
    chapters = [by_id[c['id']] for c in CHAPTERS]
    totals = {'topics': sum(len(c['topics']) for c in chapters), 'core': sum(c['core'] for c in chapters), 'extra': sum(c['extra'] for c in chapters),
              'labs': sum(len(c['labs']) for c in chapters), 'formulas': sum(c['formulas'] for c in chapters), 'examples': sum(c['examples'] for c in chapters),
              'jee': sum(c['jee'] for c in chapters), 'papers': len(full)}
    return {'units': units, 'chapters': chapters, 'edges': edges, 'totals': totals, 'nw': _NW, 'nh': _NH,
            'w': _X0 + 5 * _DX + 6, 'h': _Y0 + (len(units) - 1) * _DY + _NH + 22, 'paper_labels': [p['label'] for p in full]}
