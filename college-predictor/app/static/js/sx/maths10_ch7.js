/* Maths Studio (Class 10), Chapter 7 Coordinate Geometry: Quick sheet, Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   NCERT Mathematics Class 10 (rationalised), Chapter 7: distance formula and section formula (internal division). Every grid has equal
   units on both axes, so lengths and right angles in the figures are true. */
(function () {
  var F = window.SX_FIG, C = F.C;
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function M(x, y, t, o) { return F.mlab(x, y, t, Object.assign({ s: 11.5 }, o || {})); }
  // plane(o, body): squared paper with one unit = o.u on both axes. o.x, o.y data ranges, o.m = [left, top] margins, o.xt, o.yt tick values.
  // body(g) draws with g.X, g.Y (data to svg), g.P([x, y]) (a point as an svg pair) and g.pt(x, y, name, dx, dy, anchor, colour).
  function plane(o, body) {
    var u = o.u, m = o.m || [14, 12], x0 = o.x[0], x1 = o.x[1], y0 = o.y[0], y1 = o.y[1], w = o.w || Math.round(m[0] + (x1 - x0) * u + 14), cap = o.cap || [], h = (o.h || Math.round(m[1] + (y1 - y0) * u + 14)) + 13 * cap.length, s = '', i;
    var g = { X: function (x) { return m[0] + (x - x0) * u; }, Y: function (y) { return m[1] + (y1 - y) * u; } };
    g.P = function (p) { return [g.X(p[0]), g.Y(p[1])]; };
    g.pt = function (x, y, t, dx, dy, a, c) { return F.dot(g.X(x), g.Y(y), c || C.or, 3.2) + (t ? F.lab(g.X(x) + (dx || 0), g.Y(y) + (dy == null ? -9 : dy), t, { s: 10, b: 1, c: c === C.navy ? C.navy : C.ink, a: a || 'middle' }) : ''); };
    for (i = Math.ceil(x0); i <= x1; i++) s += F.line(g.X(i), g.Y(y0), g.X(i), g.Y(y1), { c: '#dfe7f6', w: 0.7 });
    for (i = Math.ceil(y0); i <= y1; i++) s += F.line(g.X(x0), g.Y(i), g.X(x1), g.Y(i), { c: '#dfe7f6', w: 0.7 });
    var ax = g.Y(Math.max(y0, Math.min(y1, 0))), ay = g.X(Math.max(x0, Math.min(x1, 0)));
    s += F.line(g.X(x0) - 3, ax, g.X(x1) + 4, ax, { c: C.mut, w: 1.1 }) + F.line(ay, g.Y(y0) + 3, ay, g.Y(y1) - 4, { c: C.mut, w: 1.1 });
    s += '<path d="M' + (g.X(x1) + 10) + ' ' + ax + ' l-7 -3.5 v7 z M' + ay + ' ' + (g.Y(y1) - 10) + ' l-3.5 7 h7 z" fill="' + C.mut + '"/>';
    (o.xt || []).forEach(function (v) { s += F.lab(g.X(v), ax + 9, String(v).replace('-', '−'), { s: 8.5, c: C.mut }); });
    (o.yt || []).forEach(function (v) { s += F.lab(ay - 4, g.Y(v), String(v).replace('-', '−'), { s: 8.5, c: C.mut, a: 'end' }); });
    if (o.ax !== false) s += F.lab(g.X(x1) + 6, ax - 9, 'x', { s: 10, c: C.mut, it: 1 }) + F.lab(ay + 8, g.Y(y1) - 6, 'y', { s: 10, c: C.mut, it: 1, a: 'start' });
    cap.forEach(function (c, i) { s += F.lab(w / 2, h - 8 - 13 * (cap.length - 1 - i), c[0], { s: 9.5, b: 1, c: c[1] || C.ink }); });
    return F.svg(w, h, s + body(g), o.label);
  }
  function seg(g, a, b, o) { return F.line(g.X(a[0]), g.Y(a[1]), g.X(b[0]), g.Y(b[1]), o); }
  function rt(g, v, k) { var x = g.X(v[0]), y = g.Y(v[1]); return F.path('M' + (x - k) + ' ' + y + ' L' + (x - k) + ' ' + (y - k) + ' L' + x + ' ' + (y - k), { c: C.navy, w: 1 }); }

  // ---- figures (each a function, so every place gets its own copy)
  function figQuad() {
    return plane({ x: [-5, 6], y: [-5, 5], u: 10, m: [16, 14], xt: [], yt: [], label: 'the four quadrants with their signs; (−2, 3) in quadrant II, (3, −4) in quadrant IV and (4, 0) on the x-axis, in no quadrant' }, function (g) {
      return T(g.X(3), g.Y(4.2), 'I (+, +)', { s: 10 }) + T(g.X(-2.5), g.Y(-3.5), 'III (−, −)', { s: 10 }) + T(g.X(-2.5), g.Y(4.2), 'II (−, +)', { s: 10 }) + T(g.X(4.7), g.Y(-3.1), 'IV (+, −)', { s: 10 }) +
        g.pt(3, -4, '(3, −4)', -5, 4, 'end') + g.pt(4, 0, '(4, 0)', 0, 10) + g.pt(-2, 3, '(−2, 3)', 0, 9) +
        F.line(g.X(3), g.Y(-4), g.X(3), g.Y(0), { c: C.or, w: 1.2, dash: 1 }) + T(g.X(3) - 4, g.Y(-2.2), '4', { s: 9.5, c: C.or, a: 'end' });
    });
  }
  function figDist() {
    return plane({ x: [0, 9], y: [0, 11], u: 9, m: [18, 12], xt: [1, 7], yt: [2, 10], label: 'P(1, 2) and Q(7, 10) with R(7, 2): legs 6 and 8, so PQ is 10 by Pythagoras' }, function (g) {
      var P = [1, 2], Q = [7, 10], R = [7, 2];
      return F.poly([g.P(P), g.P(R), g.P(Q)], { fill: 'rgba(255,107,10,.10)', c: C.navy, w: 1.4 }) + seg(g, P, Q, { c: C.or, w: 2.2 }) + rt(g, R, 6) +
        M(g.X(4), g.Y(2) + 10, '6') + M(g.X(7) + 9, g.Y(6), '8') + M(g.X(3.4), g.Y(6.8), '10', { b: 1 }) +
        g.pt(1, 2, 'P(1, 2)', 2, -10) + g.pt(7, 10, 'Q(7, 10)', -26, 2) + g.pt(7, 2, 'R', 9, 8, 'middle', C.navy);
    });
  }
  function figCol() {
    return plane({ x: [-2, 9], y: [-2, 12], u: 7.5, m: [16, 12], xt: [], yt: [], w: 140, cap: [['5 + 10 = 15: collinear', C.ok]], label: 'A(−1, −1), B(2, 3) and C(8, 11) on one line: AB 5 plus BC 10 equals AC 15' }, function (g) {
      return seg(g, [-1, -1], [8, 11], { c: C.or, w: 2 }) + g.pt(-1, -1, 'A(−1, −1)', 30, 2) + g.pt(2, 3, 'B(2, 3)', 24, 3) + g.pt(8, 11, 'C(8, 11)', -26, 2) +
        M(g.X(0.1) - 8, g.Y(1.4), '5') + M(g.X(4.6) - 9, g.Y(7.4), '10');
    });
  }
  function figSquare() {
    return plane({ x: [-5, 5], y: [-2, 8], u: 9.5, m: [16, 12], xt: [], yt: [], w: 150, cap: [['sides √34, diagonals √68', C.navy]], label: 'A(1, 7), B(4, 2), C(−1, −1), D(−4, 4): four sides of root 34 and two diagonals of root 68, a square' }, function (g) {
      var A = [1, 7], B = [4, 2], Cc = [-1, -1], D = [-4, 4];
      return F.poly([g.P(A), g.P(B), g.P(Cc), g.P(D)], { fill: 'rgba(14,58,138,.08)', c: C.navy, w: 1.8 }) + seg(g, A, Cc, { c: C.or, w: 1.3, dash: 1 }) + seg(g, B, D, { c: C.or, w: 1.3, dash: 1 }) +
        g.pt(1, 7, 'A', 0, -9, 'middle', C.navy) + g.pt(4, 2, 'B', 9, 0, 'middle', C.navy) + g.pt(-1, -1, 'C', -9, 5, 'middle', C.navy) + g.pt(-4, 4, 'D', -9, -3, 'middle', C.navy);
    });
  }
  function figSec() {
    return plane({ x: [-2, 5], y: [-4, 8], u: 8.5, m: [20, 12], xt: [], yt: [], w: 128, cap: [['AP : PB = 2 : 3', C.or]], label: 'P(1, 3) divides A(−1, 7) and B(4, −3) in the ratio 2 to 3: the steps from A are 2 equal parts and from P to B 3 equal parts' }, function (g) {
      var s = seg(g, [-1, 7], [4, -3], { c: C.navy, w: 1.8 }), k;
      for (k = 1; k < 5; k++) { var px = -1 + k, py = 7 - 2 * k; s += F.line(g.X(px) - 3.5, g.Y(py) - 1.8, g.X(px) + 3.5, g.Y(py) + 1.8, { c: C.or, w: 1.3 }); }
      return s + g.pt(-1, 7, 'A(−1, 7)', 28, 0) + g.pt(4, -3, 'B(4, −3)', -28, 2) + g.pt(1, 3, 'P(1, 3)', 25, 0, 'middle', C.navy);
    });
  }
  function figTri() {
    return plane({ x: [-3, 5], y: [-4, 1], u: 16, m: [22, 18], w: 176, xt: [], yt: [], cap: [['AP = PQ = QB', C.ok]], label: 'the points of trisection of A(4, −1) and B(−2, −3): P(2, −5/3) and Q(0, −7/3) cut AB into three equal parts' }, function (g) {
      return seg(g, [4, -1], [-2, -3], { c: C.navy, w: 1.8 }) + g.pt(4, -1, 'A', 0, -10, 'middle', C.navy) + g.pt(-2, -3, 'B', 0, 11, 'middle', C.navy) + g.pt(2, -5 / 3, 'P(2, −5/3)', 5, 12, 'start') + g.pt(0, -7 / 3, 'Q(0, −7/3)', -5, -10, 'end');
    });
  }
  function figAxis() {
    return plane({ x: [-2, 6], y: [-7, 1], u: 11, m: [18, 14], xt: [], yt: [], w: 128, cap: [['on the y-axis x = 0', C.or], ['ratio 5 : 1', C.ok]], label: 'the y-axis cuts the segment from (5, −6) to (−1, −4) at (0, −13/3), in the ratio 5 to 1' }, function (g) {
      return seg(g, [5, -6], [-1, -4], { c: C.navy, w: 1.8 }) + g.pt(5, -6, 'A(5, −6)', 0, 11) + g.pt(-1, -4, 'B', -2, -9, 'middle', C.navy) + g.pt(0, -13 / 3, '(0, −13/3)', 5, -12, 'start', C.navy);
    });
  }
  function figPg() {
    return plane({ x: [0, 7], y: [0, 7], u: 13, m: [16, 12], xt: [], yt: [], w: 140, cap: [['same midpoint (3.5, 4)', C.ok]], label: 'parallelogram A(1, 2), B(4, 3), C(6, 6), D(3, 5): both diagonals have the midpoint (3.5, 4)' }, function (g) {
      var A = [1, 2], B = [4, 3], Cc = [6, 6], D = [3, 5];
      return F.poly([g.P(A), g.P(B), g.P(Cc), g.P(D)], { fill: 'rgba(14,58,138,.08)', c: C.navy, w: 1.8 }) + seg(g, A, Cc, { c: C.or, w: 1.2, dash: 1 }) + seg(g, B, D, { c: C.or, w: 1.2, dash: 1 }) +
        g.pt(1, 2, 'A(1, 2)', 0, 11, 'middle', C.navy) + g.pt(4, 3, 'B(4, y)', 6, 10, 'start', C.navy) + g.pt(6, 6, 'C(x, 6)', 0, -10, 'middle', C.navy) + g.pt(3, 5, 'D(3, 5)', -6, -9, 'end', C.navy) + g.pt(3.5, 4, '', 0, 0, 'middle', C.ok);
    });
  }
  function figEq() {
    return plane({ x: [-5, 7], y: [0, 10], u: 9, m: [16, 12], xt: [], yt: [9], label: 'P(0, 9) on the y-axis is the same distance, root 52, from A(6, 5) and B(−4, 3)' }, function (g) {
      return seg(g, [0, 9], [6, 5], { c: C.or, w: 1.8 }) + seg(g, [0, 9], [-4, 3], { c: C.or, w: 1.8 }) + g.pt(6, 5, 'A(6, 5)', 0, 11, 'middle', C.navy) + g.pt(-4, 3, 'B(−4, 3)', 0, 11, 'middle', C.navy) + g.pt(0, 9, 'P(0, 9)', 8, -2, 'start') +
        M(g.X(3.6), g.Y(8), '√52', { s: 10.5 }) + M(g.X(-2.9), g.Y(6.5), '√52', { s: 10.5 });
    });
  }
  function figTwoY() {
    return plane({ x: [0, 11], y: [-10, 4], u: 7, m: [16, 12], xt: [], yt: [], label: 'two points Q(10, 3) and Q(10, −9) are each 10 units from P(2, −3)' }, function (g) {
      return seg(g, [2, -3], [10, 3], { c: C.or, w: 1.8 }) + seg(g, [2, -3], [10, -9], { c: C.or, w: 1.8 }) + F.line(g.X(10), g.Y(3), g.X(10), g.Y(-9), { c: C.mut, w: 1, dash: 1 }) +
        g.pt(2, -3, 'P(2, −3)', 0, 11) + g.pt(10, 3, '(10, 3)', -2, -10, 'end') + g.pt(10, -9, '(10, −9)', -2, 10, 'end') + M(g.X(5.2), g.Y(0.9), '10') + M(g.X(5.2), g.Y(-7.1), '10');
    });
  }
  function figHub() {
    return plane({ x: [0, 10], y: [0, 7], u: 18, m: [16, 12], xt: [], yt: [], cap: [['AB = √(8² + 6²) = 10', C.or]], label: 'A(1, 1) and B(9, 7): AB is 10 by the distance formula, and P(5, 4) is its midpoint, dividing it in the ratio 1 to 1' }, function (g) {
      var A = [1, 1], B = [9, 7];
      return F.poly([g.P(A), g.P([9, 1]), g.P(B)], { fill: 'rgba(255,107,10,.08)', c: C.f3, w: 1.2 }) + seg(g, A, B, { c: C.navy, w: 2.4 }) + rt(g, [9, 1], 7) + M(g.X(5), g.Y(1) + 10, 'x₂ − x₁ = 8') + M(g.X(9) + 7, g.Y(4), '6', { a: 'start' }) +
        g.pt(1, 1, 'A(1, 1)', 4, -11, 'middle', C.navy) + g.pt(9, 7, 'B(9, 7)', -6, -2, 'end', C.navy) + g.pt(5, 4, 'P(5, 4)', -8, -6, 'end');
    });
  }

  window.SX = {
    studio: 'maths10', id: 'ch7',

    sheet: {
      title: 'Coordinate Geometry',
      sub: 'Coordinates, the distance formula and the section formula for internal division, with the tests built on them, on one page.',
      parts: [
        { name: 'Points and distances', panels: [
          { name: 'Coordinates and quadrants', fig: figQuad(), f: ['$P(x, y)$: $x$ the abscissa, $y$ the ordinate'],
            pts: ['I $(+, +)$, II $(-, +)$, III $(-, -)$, IV $(+, -)$, numbered anticlockwise', 'On the x-axis: $(x, 0)$; on the y-axis: $(0, y)$', '$(x, y)$ is $|y|$ from the x-axis and $|x|$ from the y-axis'] },
          { name: 'Distance formula', fig: figDist(), f: ['$PQ = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$', '$OP = \\sqrt{x^2 + y^2}$'],
            pts: ['It is Pythagoras on the right triangle PRQ', 'Order does not matter: the differences are squared'] },
          { name: 'Unknown coordinate', fig: figTwoY(), f: ['$PQ = 10$: $(10 - 2)^2 + (y + 3)^2 = 100$'],
            pts: ['Square both sides first', '$(y + 3)^2 = 36$ gives $y = 3$ or $y = -9$: keep both'] },
          { name: 'Equidistant point', fig: figEq(), f: ['$PA = PB \\Rightarrow PA^2 = PB^2$'],
            pts: ['On the y-axis take $P(0, y)$; on the x-axis $P(x, 0)$', '$36 + (5 - y)^2 = 16 + (3 - y)^2$ gives $y = 9$'] },
          { name: 'Collinear points', fig: figCol(), f: ['$AB + BC = AC$'],
            pts: ['The two smaller distances add up to the largest', 'Here $5 + 10 = 15$, so A, B, C lie on one line'] },
          { name: 'Naming the shape', fig: figSquare(), f: ['Square: 4 equal sides, equal diagonals', 'Rhombus: 4 equal sides, unequal diagonals'],
            pts: ['Rectangle: opposite sides equal, equal diagonals', 'Right triangle: $a^2 + b^2 = c^2$, $c$ the longest side', 'Take the vertices in the order given'] }
        ] },
        { name: 'Dividing a segment', panels: [
          { name: 'Section formula', given: 'internal, $AP : PB = m : n$', fig: figSec(), f: ['$P = \\left(\\dfrac{mx_2 + nx_1}{m + n}, \\dfrac{my_2 + ny_1}{m + n}\\right)$'],
            pts: ['Cross over: $m$ (next to A) multiplies the coordinates of B', 'A(−1, 7), B(4, −3), ratio 2 : 3 gives P(1, 3)'] },
          { name: 'Midpoint and trisection', fig: figTri(), f: ['Midpoint: $\\left(\\dfrac{x_1 + x_2}{2}, \\dfrac{y_1 + y_2}{2}\\right)$', 'Trisection: ratios $1 : 2$ and $2 : 1$'],
            pts: ['A(4, −1), B(−2, −3): $P\\left(2, -\\frac{5}{3}\\right)$, $Q\\left(0, -\\frac{7}{3}\\right)$', 'Four equal parts: $1 : 3$, $1 : 1$, $3 : 1$'] },
          { name: 'Unknown ratio $k : 1$', fig: figAxis(), f: ['x-axis cuts AB: $y = 0$, $k = -\\dfrac{y_1}{y_2}$', 'y-axis cuts AB: $x = 0$, $k = -\\dfrac{x_1}{x_2}$'],
            pts: ['$(5, -6)$ and $(-1, -4)$: $-k + 5 = 0$, $k = 5$, ratio $5 : 1$', 'Find $k$ from one coordinate, check with the other'] },
          { name: 'Parallelogram vertex', fig: figPg(), f: ['Midpoint of AC $=$ midpoint of BD'],
            pts: ['The diagonals of a parallelogram bisect each other', '$\\frac{1 + x}{2} = \\frac{4 + 3}{2}$, $x = 6$; $\\frac{2 + 6}{2} = \\frac{y + 5}{2}$, $y = 3$'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['Spot 3, 4, 5 or 6, 8, 10 in the differences and skip the root', 'Equidistant point: the $x^2$ and $y^2$ terms cancel, leaving a linear equation', 'Unknown ratio: write $k : 1$, and turn $k = \\frac{2}{7}$ into $2 : 7$'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['$-1 - (-5) = -6$: it is $4$', 'Writing $\\dfrac{mx_1 + nx_2}{m + n}$, which divides in the ratio $n : m$', 'Putting $x = 0$ when the x-axis cuts the segment', 'Calling a quadrilateral a square after checking only its sides'] },
        { kind: 'key', title: 'Syllabus and marks', items: ['Unit III Coordinate Geometry: 6 marks, all from this chapter', 'Section formula for internal division only', 'Area of a triangle from coordinates is not in the rationalised chapter'] }
      ]
    },

    tips: {
      title: 'Coordinate Geometry',
      tagline: 'Every question is one of two formulas, used with care over signs.',
      about: { text: 'A point is fixed by its <b>coordinates</b> $(x, y)$. The <b>distance formula</b> is Pythagoras on a right triangle drawn on the grid. The <b>section formula</b> finds the point that divides a segment in a given ratio; the <b>midpoint</b> is the ratio $1 : 1$. With these two you test collinearity, name shapes and find missing points.', fig: figHub() },
      example: { text: 'Find the point dividing $A(-1, 7)$ and $B(4, -3)$ in the ratio $2 : 3$. $x = \\dfrac{2 \\times 4 + 3 \\times (-1)}{5} = 1$ and $y = \\dfrac{2 \\times (-3) + 3 \\times 7}{5} = 3$. The point is $(1, 3)$.', fig: figSec() },
      remember: ['Put brackets round negative coordinates before you subtract', 'In the section formula, $m$ goes with the far end B', 'A squared equation can give two answers: keep both unless one is ruled out'],
      tips: [
        { icon: 'ruler', col: 'navy', title: 'See the right triangle', how: 'The differences $x_2 - x_1$ and $y_2 - y_1$ are the legs of a right triangle and the distance is its hypotenuse. Look for Pythagorean triples.', fig: figDist(),
          ex: ['$P(1, 2)$, $Q(7, 10)$: legs $6$ and $8$, so $PQ = 10$', '$(-5, 7)$ and $(-1, 3)$: $\\sqrt{4^2 + 4^2} = \\sqrt{32} = 4\\sqrt{2}$'] },
        { icon: 'sigma', col: 'or', title: 'Square first, then solve', how: 'For an unknown coordinate, square both sides to remove the root. The equation in the unknown is then usually a perfect square with two roots.', fig: figTwoY(),
          ex: ['$P(2, -3)$, $Q(10, y)$, $PQ = 10$: $64 + (y + 3)^2 = 100$', '$y + 3 = \\pm 6$, so $y = 3$ or $y = -9$'] },
        { icon: 'scale', col: 'ok', title: 'Equidistant: the squares cancel', how: 'Set $PA^2 = PB^2$ and expand. The $x^2$ and $y^2$ terms appear on both sides and cancel, so a linear equation is left.', fig: figEq(),
          ex: ['$P(0, y)$ with $A(6, 5)$, $B(-4, 3)$: $61 - 10y = 25 - 6y$', '$y = 9$; check $PA^2 = PB^2 = 52$'] },
        { icon: 'swap', col: 'teal', title: 'Cross over in the section formula', how: 'The ratio number next to A multiplies the coordinates of B, and the one next to B multiplies A. The point leans towards the end with the smaller part.', fig: figSec(),
          ex: ['$A(-1, 7)$, $B(4, -3)$, $2 : 3$: $x = \\dfrac{2(4) + 3(-1)}{5} = 1$', '$y = \\dfrac{2(-3) + 3(7)}{5} = 3$, so $P(1, 3)$'] },
        { icon: 'split', col: 'vio', title: 'Unknown ratio: take $k : 1$', how: 'Write $x = \\dfrac{kx_2 + x_1}{k + 1}$, put in the known coordinate and solve the linear equation for $k$. Check with the other coordinate.', fig: figTri(),
          ex: ['$P(-4, 6)$ on $A(-6, 10)$, $B(3, -8)$: $\\dfrac{3k - 6}{k + 1} = -4$', '$7k = 2$, $k = \\frac{2}{7}$: ratio $2 : 7$; $y = \\dfrac{-16 + 70}{9} = 6$ checks'] },
        { icon: 'compass', col: 'amber', title: 'An axis cuts the segment', how: 'A point on the x-axis has $y = 0$; on the y-axis $x = 0$. Use that coordinate to find $k$, then the other one to find the point.', fig: figAxis(),
          ex: ['y-axis and $(5, -6)$, $(-1, -4)$: $\\dfrac{-k + 5}{k + 1} = 0$, $k = 5$', '$y = \\dfrac{5(-4) + 1(-6)}{6} = -\\dfrac{13}{3}$: the point is $\\left(0, -\\frac{13}{3}\\right)$'] },
        { icon: 'layers', col: 'navy', title: 'Parallelogram: same midpoint', how: 'The diagonals of a parallelogram bisect each other. Equate the midpoints of AC and BD, one coordinate at a time.', fig: figPg(),
          ex: ['$A(1, 2)$, $B(4, y)$, $C(x, 6)$, $D(3, 5)$ in order', '$1 + x = 4 + 3$ gives $x = 6$; $2 + 6 = y + 5$ gives $y = 3$'] },
        { icon: 'check', col: 'or', title: 'Sides and diagonals name the shape', how: 'Find all four sides and both diagonals. Equal sides alone could be a rhombus; equal diagonals as well make a square.', fig: figSquare(),
          ex: ['$A(1, 7)$, $B(4, 2)$, $C(-1, -1)$, $D(-4, 4)$', 'Each side $\\sqrt{34}$, each diagonal $\\sqrt{68}$: a square'] }
      ],
      types: { title: 'Common board questions', items: [
        { name: 'Find a distance or a coordinate', note: '1 or 2 marks: square both sides', fig: figTwoY() },
        { name: 'Collinear or which shape', note: '2 or 3 marks: list every distance', fig: figCol() },
        { name: 'Ratio and point of division', note: '2 or 3 marks: take $k : 1$', fig: figAxis() }
      ] },
      checklist: ['Can you derive the distance formula from Pythagoras?', 'Can you write the section formula with $m$ and $n$ the right way round?', 'Can you find the ratio in which an axis divides a segment?', 'Can you find the points of trisection of a segment?', 'Can you decide whether four points form a square, rhombus, rectangle or parallelogram?'],
      motto: 'Brackets round negatives, $m$ with the far end, both roots kept.'
    },

    map: {
      title: 'Coordinate Geometry',
      theme: 'Pythagoras and ratios on squared paper',
      big: 'Coordinates turn geometry into arithmetic. The distance formula, which is Pythagoras on the grid, measures lengths; the section formula, a weighted average of the end points, finds the point that divides a segment. Collinearity, shapes and missing vertices all follow from these two.',
      hub: { name: 'Distance and section', fig: figHub(), f: ['$AB = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$', '$P = \\left(\\dfrac{mx_2 + nx_1}{m + n}, \\dfrac{my_2 + ny_1}{m + n}\\right)$'] },
      nodes: [
        { name: 'Coordinates', fig: figQuad(), key: '$(x, y)$, four quadrants', note: 'On an axis, a point is in no quadrant.' },
        { name: 'Distance formula', fig: figDist(), key: '$\\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$', note: 'Pythagoras on the grid.' },
        { name: 'Collinear points', fig: figCol(), key: '$AB + BC = AC$', note: 'Two smaller distances make the largest.' },
        { name: 'Shapes from distances', key: 'sides and diagonals', note: 'Square, rhombus, rectangle, right triangle.' },
        { name: 'Section formula', fig: figSec(), key: '$\\dfrac{mx_2 + nx_1}{m + n}$', note: 'Internal division in $m : n$.' },
        { name: 'Midpoint', fig: figTri(), key: '$\\left(\\dfrac{x_1 + x_2}{2}, \\dfrac{y_1 + y_2}{2}\\right)$', note: 'The ratio $1 : 1$.' },
        { name: 'Ratio $k : 1$', fig: figAxis(), key: 'axis: put $y = 0$ or $x = 0$', note: 'Solve a linear equation for $k$.' },
        { name: 'Missing vertex', key: 'diagonals bisect each other', note: 'Equal midpoints in a parallelogram.' }
      ],
      links: [[0, 1, 'two points give'], [1, 2, 'three distances test'], [1, 3, 'six distances name'], [4, 5, 'with $m = n$ gives'], [4, 6, 'with an unknown ratio gives'], [5, 7, 'equal midpoints find']],
      flow: { title: 'How to answer a coordinate question', steps: ['Write the points with their coordinates and label $x_1, y_1, x_2, y_2$', 'Choose the tool: distance, section or midpoint', 'Put negatives in brackets and substitute', 'Simplify the root or solve for the unknown', 'State the answer in words: the point, the ratio or the shape'] },
      numbers: [['$6$', 'marks for Unit III, all from this chapter'], ['$2$', 'formulas: distance and section'], ['$1 : 1$', 'the midpoint ratio'], ['$1 : 2$, $2 : 1$', 'the two points of trisection']],
      connect: { before: ['Class 9: the Cartesian plane', 'Pythagoras theorem (Class 7)'], after: ['Class 11: straight lines and conic sections', 'Class 11: three-dimensional geometry'] }
    }
  };
})();
