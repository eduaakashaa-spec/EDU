/* Maths Studio (Class 11), Chapter 11 Introduction to Three Dimensional Geometry: Quick sheet, Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js). */
(function () {
  var F = window.SX_FIG, C = F.C;
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function M(x, y, t, o) { return F.mlab(x, y, t, o); }
  // an oblique view of space: x comes towards the viewer (down and to the left), y goes right, z goes up
  function proj(cx, cy, s) { return function (p) { return [cx + s * (p[1] - 0.6 * p[0]), cy - s * (p[2] - 0.42 * p[0])]; }; }
  function seg(pr, a, b, o) { var A = pr(a), B = pr(b); return F.line(A[0], A[1], B[0], B[1], o); }
  function arr(pr, a, b, o) { var A = pr(a), B = pr(b); return F.arrow(A[0], A[1], B[0], B[1], o); }
  function face(pr, pts, fill, o) { o = o || {}; return F.poly(pts.map(pr), { fill: fill, c: o.c || C.f3, w: o.w || 1 }); }
  // the three axes: positive half solid with an arrow and a name, negative half dashed with a primed name
  function axes3(pr, R, o) {
    o = o || {}; var nr = o.neg == null ? 0.65 : o.neg, s = '', names = ['X', 'Y', 'Z'], off = o.off || [[-8, 6], [8, -7], [9, 2]], noff = o.noff || [[9, -5], [-9, -7], [9, -2]];
    [0, 1, 2].forEach(function (k) {
      var e = [0, 0, 0], q = [0, 0, 0]; e[k] = R; q[k] = -R * nr;
      s += seg(pr, [0, 0, 0], q, { c: C.mut, w: 1.1, dash: 1 }) + arr(pr, [0, 0, 0], e, { c: C.mut, w: 1.3, h: 6 });
      if (o.names !== false) {
        var P = pr(e), Q = pr(q);
        s += F.lab(P[0] + off[k][0], P[1] + off[k][1], names[k], { s: 11, b: 1, c: C.navy, it: 1 });
        if (o.primes) s += F.lab(Q[0] + noff[k][0], Q[1] + noff[k][1], names[k] + '′', { s: 10, b: 1, c: C.mut, it: 1 });
      }
    });
    return s;
  }
  // the twelve edges of a box from corner lo to corner hi; the three edges at lo are hidden from this view, so dashed
  function box(pr, lo, hi, o) {
    o = o || {}; var s = '', c = o.c || C.navy, i, j;
    var V = []; [0, 1].forEach(function (a) { [0, 1].forEach(function (b) { [0, 1].forEach(function (d) { V.push([a, b, d]); }); }); });
    function P(v) { return [v[0] ? hi[0] : lo[0], v[1] ? hi[1] : lo[1], v[2] ? hi[2] : lo[2]]; }
    for (i = 0; i < 8; i++) for (j = i + 1; j < 8; j++) {
      var a = V[i], b = V[j], diff = Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) + Math.abs(a[2] - b[2]);
      if (diff !== 1) continue;
      var hid = (a[0] + a[1] + a[2] === 0) || (b[0] + b[1] + b[2] === 0);
      s += seg(pr, P(a), P(b), { c: hid ? C.f3 : c, w: hid ? 1.1 : (o.w || 1.4), dash: hid });
    }
    return s;
  }

  // ---- figures (each a function, so every place gets its own copy)
  function figAxes() {
    var pr = proj(98, 60, 33), O = pr([0, 0, 0]);
    return F.svg(190, 112, axes3(pr, 1.6, { primes: 1 }) + F.dot(O[0], O[1], C.or, 3) + T(O[0] + 9, O[1] + 9, 'O', { c: C.or, it: 1 }) +
      T(46, 14, 'each pair at 90°', { s: 9.5, b: 0, c: C.ink }), 'three mutually perpendicular axes through the origin O: x towards the viewer, y to the right, z upwards; the negative halves are dashed');
  }
  function figPlanes() {
    var pr = proj(84, 86, 36), a = 1.5, s = '';
    s += face(pr, [[0, 0, 0], [0, a, 0], [0, a, a], [0, 0, a]], '#fff1e6', { c: C.or });
    s += face(pr, [[0, 0, 0], [a, 0, 0], [a, a, 0], [0, a, 0]], C.f1, { c: C.navy });
    s += face(pr, [[0, 0, 0], [a, 0, 0], [a, 0, a], [0, 0, a]], C.ok2, { c: C.ok });
    s += axes3(pr, 1.95, { neg: 0, off: [[-8, 6], [9, -6], [9, 2]] });
    var p1 = pr([0, 0.8, 1.0]), p2 = pr([0.8, 0.8, 0]), p3 = pr([0.55, 0, 0.75]);
    s += T(p1[0] + 4, p1[1] - 4, 'x = 0', { c: C.or, s: 10.5 }) + T(p2[0], p2[1], 'z = 0', { s: 10.5 }) + T(p3[0] - 2, p3[1] + 2, 'y = 0', { c: C.ok, s: 10.5 });
    return F.svg(190, 134, s, 'the three coordinate planes: the YZ-plane x = 0 at the back, the XY-plane z = 0 as the floor and the ZX-plane y = 0 on the left');
  }
  function figPoint(big) {
    var pr = proj(big ? 74 : 66, big ? 86 : 82, big ? 34 : 31), x = 1.3, y = 2.0, z = 1.5, s = '';
    s += axes3(pr, big ? 2.3 : 2.5, { neg: 0, off: [[-8, 6], [6, -7], [9, 2]] });
    s += box(pr, [0, 0, 0], [x, y, z], { c: C.f3, w: 1.1 });
    var P = pr([x, y, z]), A = pr([x, y, 0]);
    s += F.line(P[0], P[1], A[0], A[1], { c: C.or, w: 1.4, dash: 1 }) + F.dot(A[0], A[1], C.navy, 2.6) + F.dot(P[0], P[1], C.or, 3.4);
    s += T(P[0] + 6, P[1] - 9, 'P(x, y, z)', { c: C.or, a: 'start' }) + T(A[0] + 5, A[1] + 9, '(x, y, 0)', { s: 9.5, b: 0, c: C.ink, a: 'start' });
    var ex = pr([x / 2, 0, 0]), ey = pr([x, y / 2, 0]), ez = pr([x, y, z / 2]);
    s += M(ex[0] - 9, ex[1] - 5, 'x', { s: 12 }) + M(ey[0], ey[1] + 10, 'y', { s: 12 }) + M(ez[0] + 9, ez[1], 'z', { s: 12 });
    return F.svg(big ? 200 : 190, big ? 132 : 126, s, 'the point P(x, y, z) is the far corner of a box with edges x, y and z along the axes; the foot of the perpendicular from P to the XY-plane is (x, y, 0)');
  }
  function figOct() {
    var rows = [['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'], ['x', '+', '−', '−', '+', '+', '−', '−', '+'], ['y', '+', '+', '−', '−', '+', '+', '−', '−'], ['z', '+', '+', '+', '+', '−', '−', '−', '−']];
    var s = F.grid(4, 8, [22, 21, 21, 21, 21, 21, 21, 21, 21], 17, rows, { s: 10 });
    s += F.rect(26, 59, 84, 17, { fill: 'none', c: C.or, w: 1.2, r: 2 }) + F.rect(110, 59, 84, 17, { fill: 'none', c: C.navy, w: 1.2, r: 2, dash: 1 });
    s += T(68, 88, 'above: z > 0', { s: 9.5, c: C.or }) + T(152, 88, 'below: z < 0', { s: 9.5 });
    return F.svg(198, 98, s, 'the signs of x, y and z in the eight octants: I to IV lie above the XY-plane with z positive, V to VIII lie directly below them with z negative');
  }
  function figFeet() {
    var pr = proj(86, 88, 31), x = 1.4, y = 2.2, z = 1.5, s = '';
    s += axes3(pr, 2.6, { neg: 0, off: [[-8, 6], [6, -7], [9, 2]] });
    var P = pr([x, y, z]), A = pr([x, y, 0]), Mx = pr([x, 0, 0]);
    s += seg(pr, [x, 0, 0], [x, y, 0], { c: C.f3, w: 1, dash: 1 }) + F.line(P[0], P[1], A[0], A[1], { c: C.navy, w: 1.4, dash: 1 });
    s += F.line(P[0], P[1], Mx[0], Mx[1], { c: C.or, w: 1.8 });
    s += F.dot(Mx[0], Mx[1], C.or, 2.8) + F.dot(A[0], A[1], C.navy, 2.6) + F.dot(P[0], P[1], C.or, 3.4);
    s += T(P[0] + 6, P[1] - 8, 'P', { c: C.or, a: 'start' }) + T(Mx[0] - 4, Mx[1] + 10, '(x, 0, 0)', { s: 9.5, b: 0, c: C.ink, a: 'end' }) + T(A[0] + 5, A[1] + 9, '(x, y, 0)', { s: 9.5, b: 0, c: C.ink, a: 'start' });
    var m1 = [(P[0] + Mx[0]) / 2, (P[1] + Mx[1]) / 2], m2 = [(P[0] + A[0]) / 2, (P[1] + A[1]) / 2];
    s += M(m1[0] - 26, m1[1] - 8, '√(y² + z²)', { s: 11 }) + M(m2[0] + 14, m2[1], '|z|', { s: 11, c: C.navy });
    return F.svg(196, 136, s, 'from P(x, y, z) the distance to the XY-plane is the absolute value of z, and the distance to the x-axis is the root of y squared plus z squared, measured to the foot (x, 0, 0)');
  }
  function figDist(big) {
    var w = big ? 210 : 200, pr = proj(big ? 72 : 66, big ? 84 : 80, big ? 30 : 28), lo = [0, 0, 0], hi = [1.4, 2.4, 1.4], s = '';
    s += box(pr, lo, hi, { c: C.navy, w: 1.3 });
    var P = pr([1.4, 0, 0]), R = pr([1.4, 2.4, 0]), S = pr([0, 2.4, 0]), Q = pr([0, 2.4, 1.4]);
    s += F.line(P[0], P[1], S[0], S[1], { c: C.navy, w: 1.4, dash: 1 }) + F.line(P[0], P[1], Q[0], Q[1], { c: C.or, w: 2.2 });
    s += F.dot(P[0], P[1], C.or, 3.4) + F.dot(Q[0], Q[1], C.or, 3.4);
    s += T(P[0] - 6, P[1] + 8, 'P', { c: C.or, a: 'end' }) + T(Q[0] + 6, Q[1] - 6, 'Q', { c: C.or, a: 'start' });
    s += M((P[0] + R[0]) / 2, (P[1] + R[1]) / 2 + 11, '|y₂ − y₁|', { s: 11 }) + M((R[0] + S[0]) / 2 + 34, (R[1] + S[1]) / 2 + 8, '|x₂ − x₁|', { s: 11 }) + M(S[0] + 8, (S[1] + Q[1]) / 2, '|z₂ − z₁|', { s: 11, a: 'start' });
    s += T((P[0] + Q[0]) / 2 - 6, (P[1] + Q[1]) / 2 - 10, 'PQ', { c: C.or, s: 11.5 });
    return F.svg(w, big ? 124 : 118, s, 'P and Q at opposite corners of a box with edges parallel to the axes: Pythagoras on the floor gives the face diagonal, and once more with the vertical edge gives PQ');
  }
  function figCube() {
    var pr = proj(78, 80, 44), a = 1.2, s = '';
    s += box(pr, [0, 0, 0], [a, a, a], { c: C.navy });
    var P = pr([a, 0, 0]), Q = pr([0, a, a]);
    s += F.line(P[0], P[1], Q[0], Q[1], { c: C.or, w: 2 }) + F.dot(P[0], P[1], C.or, 3) + F.dot(Q[0], Q[1], C.or, 3);
    var e1 = pr([a, a / 2, 0]), e2 = pr([a, a, a / 2]);
    s += M(e1[0], e1[1] + 10, 'a') + M(e2[0] + 8, e2[1], 'a', { a: 'start' }) + T((P[0] + Q[0]) / 2 - 8, (P[1] + Q[1]) / 2 - 10, 'a√3', { c: C.or, s: 11.5 });
    return F.svg(170, 122, s, 'the space diagonal of a cube of side a is a times the square root of 3');
  }
  function figColl() {
    var A = [22, 82], B = [70, 62], Cc = [166, 22], s = '';
    s += F.line(A[0], A[1], Cc[0], Cc[1], { c: C.navy, w: 1.6 });
    [[A, 'A'], [B, 'B'], [Cc, 'C']].forEach(function (p) { s += F.dot(p[0][0], p[0][1], C.or, 3.6) + T(p[0][0] + 2, p[0][1] + 13, p[1], { c: C.navy }); });
    s += M((A[0] + B[0]) / 2 - 4, (A[1] + B[1]) / 2 - 11, '√14', { s: 11.5 }) + M((B[0] + Cc[0]) / 2 - 8, (B[1] + Cc[1]) / 2 - 11, '2√14', { s: 11.5 });
    s += T(124, 96, 'AB + BC = 3√14 = AC', { s: 10, c: C.ok });
    return F.svg(190, 106, s, 'A, B and C on one straight line: AB is root 14, BC is 2 root 14, and their sum equals AC, 3 root 14');
  }
  function figRight() {
    var B = [52, 92], L = 66, A = [52, 92 - L], Cc = [52 + L, 92], s = '';
    s += F.poly([A, B, Cc], { fill: C.f1 }) + F.path('M' + (B[0] + 9) + ' ' + B[1] + ' v-9 h-9', { c: C.navy, w: 1.2 });
    s += T(A[0] - 8, A[1] - 2, 'A', { a: 'end' }) + T(B[0] - 8, B[1] + 4, 'B', { a: 'end' }) + T(Cc[0] + 8, Cc[1] + 4, 'C', { a: 'start' });
    s += M(A[0] - 16, (A[1] + B[1]) / 2, '3√2', { s: 11.5 }) + M((B[0] + Cc[0]) / 2, B[1] + 11, '3√2', { s: 11.5 }) + M((A[0] + Cc[0]) / 2 + 12, (A[1] + Cc[1]) / 2 - 6, '6', { s: 12 });
    s += T(162, 40, '18 + 18 = 36', { s: 10, c: C.ok }) + T(162, 56, 'so ∠B = 90°', { s: 10, c: C.ok });
    return F.svg(200, 112, s, 'a right angled isosceles triangle: AB and BC are 3 root 2, AC is 6, and 18 plus 18 equals 36, so the right angle is at B');
  }
  function figLocus() {
    var A = [26, 66], B = [164, 66], Mm = [95, 66], s = '';
    s += F.poly([[82, 18], [110, 6], [110, 104], [82, 116]], { fill: 'rgba(255,107,10,.13)', c: C.or, w: 1.2 });
    s += F.line(A[0], A[1], B[0], B[1], { c: C.navy, w: 1.5 });
    var P = [98, 26];
    s += F.line(P[0], P[1], A[0], A[1], { c: C.mut, w: 1.1, dash: 1 }) + F.line(P[0], P[1], B[0], B[1], { c: C.mut, w: 1.1, dash: 1 });
    s += F.dot(A[0], A[1], C.navy, 3.4) + F.dot(B[0], B[1], C.navy, 3.4) + F.dot(Mm[0], Mm[1], C.or, 3) + F.dot(P[0], P[1], C.or, 3);
    s += T(A[0] - 2, A[1] + 13, 'A') + T(B[0] + 2, B[1] + 13, 'B') + T(Mm[0] + 10, Mm[1] + 11, 'M', { c: C.or, s: 10 }) + T(P[0] + 8, P[1] - 6, 'P', { c: C.or, a: 'start' });
    s += T(50, 104, 'PA = PB', { s: 10, c: C.ink, b: 0 });
    return F.svg(190, 122, s, 'the points P with PA equal to PB form the plane through the midpoint M of AB, perpendicular to AB');
  }
  function figSection() {
    var y = 44, P = 20, Q = 170, R = P + (Q - P) * 2 / 5, s = '';
    s += F.line(P, y, Q, y, { c: C.navy, w: 1.6 }) + F.dot(P, y, C.navy, 3.4) + F.dot(Q, y, C.navy, 3.4) + F.dot(R, y, C.or, 3.6);
    s += T(P, y + 14, 'P') + T(Q, y + 14, 'Q') + T(R, y + 14, 'R', { c: C.or });
    s += M((P + R) / 2, y - 10, 'm') + M((R + Q) / 2, y - 10, 'n');
    s += T(95, 80, 'PR : RQ = m : n (here 2 : 3)', { s: 10, b: 0, c: C.ink });
    return F.svg(190, 92, s, 'R divides PQ internally in the ratio m to n, drawn here for 2 to 3');
  }

  window.SX = {
    studio: 'maths11', id: 'ch11',

    sheet: {
      title: 'Introduction to Three Dimensional Geometry',
      sub: 'Axes, coordinate planes, octants, the coordinates of a point and the distance formula, on one page.',
      parts: [
        { name: 'Locating a point in space', panels: [
          { name: 'Coordinate axes', fig: figAxes(), f: ['Origin $O(0, 0, 0)$', '$XOX^{\\prime}$, $YOY^{\\prime}$, $ZOZ^{\\prime}$'],
            pts: ['Three mutually perpendicular lines through $O$', 'Each axis has a positive and a negative half'] },
          { name: 'Coordinate planes', fig: figPlanes(), f: ['$XY$-plane: $z = 0$', '$YZ$-plane: $x = 0$', '$ZX$-plane: $y = 0$'],
            pts: ['Each plane contains two axes', 'The three planes divide space into 8 octants'] },
          { name: 'Coordinates of a point', fig: figPoint(), f: ['$P(x, y, z)$'],
            pts: ['$x$, $y$, $z$ are the signed distances of $P$ from the $YZ$, $ZX$ and $XY$ planes', 'Point on the $XY$-plane: $(x, y, 0)$; on the $x$-axis: $(x, 0, 0)$'] },
          { name: 'Octants', fig: figOct(), f: ['I $(+, +, +)$, VII $(-, -, -)$'],
            pts: ['The signs of $x$, $y$, $z$ name the octant', 'A point with a zero coordinate lies on a coordinate plane, in no octant'] },
          { name: 'Feet and distances', fig: figFeet(), f: ['From the $XY$-plane: $|z|$', 'From the $x$-axis: $\\sqrt{y^2 + z^2}$'],
            pts: ['Foot on a plane or an axis: set the dropped coordinates to $0$', 'From $YZ$: $|x|$; from the $y$-axis: $\\sqrt{z^2 + x^2}$'] }
        ] },
        { name: 'The distance formula and its uses', panels: [
          { name: 'Distance between two points', fig: figDist(), f: ['$PQ = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2 + (z_2 - z_1)^2}$'],
            pts: ['The diagonal of a box with edges parallel to the axes', 'The order of $P$ and $Q$ does not matter'] },
          { name: 'Distance from the origin', fig: figCube(), f: ['$OP = \\sqrt{x^2 + y^2 + z^2}$', 'Cube diagonal $= a\\sqrt{3}$'],
            pts: ['Example: $(2, -1, 2)$ is $\\sqrt{9} = 3$ units from $O$'] },
          { name: 'Collinear points', fig: figColl(), f: ['$AB + BC = AC$'],
            pts: ['Add the two smaller distances and compare with the largest', 'If the sum is larger, $A$, $B$, $C$ form a triangle'] },
          { name: 'Triangles and quadrilaterals', fig: figRight(), f: ['$AB^2 + BC^2 = AC^2 \\Rightarrow \\angle B = 90^\\circ$'],
            pts: ['Equal sides: isosceles or equilateral', 'Opposite sides equal: a parallelogram; also equal diagonals: a rectangle'] },
          { name: 'Locus from distances', fig: figLocus(), f: ['$PA = PB \\iff PA^2 = PB^2$'],
            pts: ['Square first: $x^2$, $y^2$, $z^2$ cancel and a plane is left', 'It passes through the midpoint of $AB$'] },
          { name: 'Section formula', given: 'enrichment, JEE', fig: figSection(), f: ['$R = \\left(\\dfrac{mx_2 + nx_1}{m + n}, \\dfrac{my_2 + ny_1}{m + n}, \\dfrac{mz_2 + nz_1}{m + n}\\right)$'],
            pts: ['Not in the rationalised NCERT chapter; used in JEE and Class 12', 'Midpoint: $m = n = 1$'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['Missing letter: the $XY$-plane has no $z$, so its equation is $z = 0$', 'An axis ignores its own letter: distance from the $x$-axis uses $y$ and $z$', 'Below the floor, add four: octant V is under I, VI under II, VII under III, VIII under IV'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Calling $(0, 4, 7)$ a point on the $y$-axis: it is in the $YZ$-plane (an axis needs two zeros)', 'Giving the distance of $(3, -4, 5)$ from the $x$-axis as $3$: it is $\\sqrt{41}$', 'Sign slips: $1 - (-3) = 4$, and forgetting the square root at the end', 'Naming an octant for a point such as $(2, 0, -3)$, which lies in the $ZX$-plane'] },
        { kind: 'key', title: 'Counts to know', items: ['$3$ axes, $3$ coordinate planes, $8$ octants', 'A point on an axis has two zero coordinates; on a plane, one'] }
      ]
    },

    tips: {
      title: 'Introduction to Three Dimensional Geometry',
      tagline: 'Three numbers fix a point; one formula measures everything.',
      about: { text: 'In space a point needs <b>three</b> coordinates. Three mutually perpendicular axes meet at the origin $O$, and each pair of axes fixes a <b>coordinate plane</b>. The planes cut space into eight <b>octants</b>. The <b>distance formula</b> is the two dimensional one with a $z$-term added, and almost every question in the chapter is solved with it.', fig: figPoint(1) },
      example: { text: 'Find the distance between $P(1, -3, 4)$ and $Q(-4, 1, 2)$. The differences are $-4 - 1 = -5$, $1 - (-3) = 4$ and $2 - 4 = -2$. So $PQ^2 = 25 + 16 + 4 = 45$ and $PQ = \\sqrt{45} = 3\\sqrt{5}$ units.', fig: figDist(1) },
      remember: ['A coordinate plane sets one coordinate to $0$; an axis sets two', 'Coordinates may be negative; distances never are', 'Square both sides before you expand a distance condition'],
      tips: [
        { icon: 'layers', col: 'navy', title: 'Missing letter rule', how: 'A coordinate plane is named by the two axes in it. Its equation sets the third coordinate to zero.', fig: figPlanes(),
          ex: ['$ZX$-plane: no $y$ in the name, so $y = 0$', '$A(3, -2, 0)$ is in the $XY$-plane; $B(0, 0, -5)$ is on the $z$-axis'] },
        { icon: 'compass', col: 'or', title: 'Signs give the octant', how: 'Write the signs of $x$, $y$, $z$ and read the octant. I to IV go round like the quadrants with $z \\gt 0$; V to VIII are the same four below.', fig: figOct(),
          ex: ['$(-3, 1, -2)$: signs $(-, +, -)$, octant VI', '$(4, -2, -5)$: $(+, -, -)$, octant VIII'] },
        { icon: 'target', col: 'ok', title: 'Feet: zero what you drop', how: 'For the foot of the perpendicular on a plane or an axis, keep the coordinates that stay and set the rest to $0$. Keep their signs.', fig: figFeet(),
          ex: ['From $P(3, -4, 5)$: on the $XY$-plane $(3, -4, 0)$, on the $ZX$-plane $(3, 0, 5)$', 'On the $x$-axis $(3, 0, 0)$, on the $z$-axis $(0, 0, 5)$'] },
        { icon: 'ruler', col: 'teal', title: 'An axis ignores its own letter', how: 'Distance from a coordinate plane is one coordinate, made positive. Distance from an axis uses the other two coordinates.', fig: figFeet(),
          ex: ['$P(3, -4, 5)$: from the $XY$-plane $|5| = 5$', 'From the $x$-axis $\\sqrt{16 + 25} = \\sqrt{41}$; from the $y$-axis $\\sqrt{25 + 9} = \\sqrt{34}$'] },
        { icon: 'graph', col: 'vio', title: 'Floor diagonal, then climb', how: 'The distance formula is Pythagoras twice: on the floor of the box, then up the vertical edge. Square each difference, so its sign does not matter.', fig: figDist(),
          ex: ['$(x, 2, 3)$ and $(1, -2, 3)$ are $5$ apart: $(x - 1)^2 + 16 + 0 = 25$', '$(x - 1)^2 = 9$, so $x = 4$ or $x = -2$: keep both'] },
        { icon: 'check', col: 'amber', title: 'Short plus short equals long', how: 'For collinear points, find all three distances, add the two smaller ones and compare with the largest.', fig: figColl(),
          ex: ['$A(-2, 3, 5)$, $B(1, 2, 3)$, $C(7, 0, -1)$', '$AB = \\sqrt{14}$, $BC = 2\\sqrt{14}$, $AC = 3\\sqrt{14}$: $AB + BC = AC$, collinear'] },
        { icon: 'scale', col: 'navy', title: 'Compare squares, not roots', how: 'To classify a triangle, work with $AB^2$, $BC^2$, $CA^2$. The right angle is opposite the longest side.', fig: figRight(),
          ex: ['$A(0, 7, -10)$, $B(1, 6, -6)$, $C(4, 9, -6)$', '$AB^2 = 18$, $BC^2 = 18$, $CA^2 = 36 = 18 + 18$: right angled isosceles, right angle at $B$'] },
        { icon: 'pencil', col: 'or', title: 'Square first for a locus', how: 'Write the condition with the distance formula, square it, expand and cancel. Check your answer with a point you know.', fig: figLocus(),
          ex: ['$PA = PB$ with $A(1, 2, 3)$, $B(3, 2, -1)$: $4x - 8z = 0$, that is $x - 2z = 0$', 'Check: the midpoint $(2, 2, 1)$ gives $2 - 2 = 0$'] }
      ],
      types: { title: 'Common question types', items: [
        { name: 'Locate a point', note: 'Octant, plane or axis from the signs and zeros', fig: figOct() },
        { name: 'Find a distance or a coordinate', note: 'Distance formula; expect two answers for an unknown', fig: figCube() },
        { name: 'Prove a shape', note: 'Collinear, right angled, isosceles or a parallelogram from the sides', fig: figRight() }
      ] },
      checklist: ['Can you write the equations of the three coordinate planes?', 'Can you name the octant of a point from its signs?', 'Can you find the distances of a point from a coordinate plane and from an axis?', 'Can you prove three points collinear with the distance formula?', 'Can you find the locus of points equidistant from two given points?'],
      motto: 'Read the signs, square the differences, then compare.'
    },

    map: {
      title: 'Introduction to Three Dimensional Geometry',
      theme: 'Three numbers fix a point',
      big: 'Three perpendicular axes and three coordinate planes give every point in space a triple $(x, y, z)$. The distance formula, Pythagoras used twice, then proves collinearity, classifies triangles and turns distance conditions into equations.',
      hub: { name: 'Distance formula', fig: figDist(1), f: ['$PQ = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2 + (z_2 - z_1)^2}$', '$OP = \\sqrt{x^2 + y^2 + z^2}$'] },
      nodes: [
        { name: 'Axes and origin', fig: figAxes(), key: '$O(0, 0, 0)$', note: 'Three mutually perpendicular lines.' },
        { name: 'Coordinate planes', fig: figPlanes(), key: '$z = 0$, $x = 0$, $y = 0$', note: 'The $XY$, $YZ$ and $ZX$ planes.' },
        { name: 'Octants', key: '$2 \\times 2 \\times 2 = 8$', note: 'Signs of $x$, $y$, $z$ name the octant.' },
        { name: 'Coordinates of a point', fig: figPoint(), key: '$P(x, y, z)$', note: 'Signed distances from the three planes.' },
        { name: 'Collinear points', fig: figColl(), key: '$AB + BC = AC$', note: 'Two shorter distances add to the longest.' },
        { name: 'Shapes from sides', fig: figRight(), key: '$AB^2 + BC^2 = AC^2$', note: 'Right angled, isosceles, parallelogram.' },
        { name: 'Locus', key: '$PA^2 = PB^2$', note: 'Equal distances give a plane.' },
        { name: 'Section formula', fig: figSection(), key: '$\\dfrac{mx_2 + nx_1}{m + n}$', note: 'Enrichment, for JEE and Class 12.' }
      ],
      links: [[0, 1, 'each pair of axes fixes'], [1, 2, 'cut space into'], [1, 3, 'distances from them give'], [3, 2, 'signs name'], [3, 4, 'distances between points test'], [4, 5, 'squares of sides classify'], [5, 6, 'equal sides lead to'], [3, 7, 'weighted averages give']],
      flow: { title: 'How to prove with distances', steps: ['Write the points and label them', 'Find each distance squared first', 'Simplify the roots: $\\sqrt{56} = 2\\sqrt{14}$', 'Compare: sums for collinear, squares for a right angle', 'State the conclusion with the reason'] },
      numbers: [['$3$', 'axes, and $3$ coordinate planes'], ['$8$', 'octants'], ['$a\\sqrt{3}$', 'diagonal of a cube of side $a$'], ['$(x, y, 0)$', 'a general point of the $XY$-plane']],
      connect: { before: ['Class 10: the distance formula in a plane', 'Class 11: straight lines'], after: ['Class 12: vector algebra', 'Class 12: three dimensional geometry'] }
    }
  };
})();
