/* Maths Studio (Class 7), Chapter 5 Parallel and Intersecting Lines: Quick sheet and Tips and tricks
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   NCERT Ganita Prakash Class 7 Part 1, Chapter 5: intersecting lines, linear pairs, vertically opposite angles,
   perpendicular and parallel lines, transversals, corresponding, alternate and interior angles, and angle puzzles.
   Angles are numbered as on the lesson page: 1 to 4 round the crossing with l (upper-left, upper-right,
   lower-right, lower-left), 5 to 8 in the same places round the crossing with m. All figures are drawn to the
   true angles. Class 7 pages load no KaTeX, so all maths is plain text. */
(function () {
  var F = window.SX_FIG, C = F.C, RAD = Math.PI / 180;
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function N(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 10, c: C.ink }, o || {})); }
  function P(x, y, r, a) { return [x + r * Math.cos(a * RAD), y - r * Math.sin(a * RAD)]; }
  function L2(a, b, o) { return F.line(a[0], a[1], b[0], b[1], o); }
  // a filled sector at (x, y) from angle a1 to a2 (degrees, anticlockwise from the right)
  function wedge(x, y, r, a1, a2, fill) {
    var A = P(x, y, r, a1), B = P(x, y, r, a2);
    return F.path('M' + x.toFixed(1) + ' ' + y.toFixed(1) + ' L' + A[0].toFixed(1) + ' ' + A[1].toFixed(1) + ' A' + r + ' ' + r + ' 0 ' + (a2 - a1 > 180 ? 1 : 0) + ' 0 ' + B[0].toFixed(1) + ' ' + B[1].toFixed(1) + ' Z', { fill: fill, c: 'none', w: 0 });
  }
  // a label placed in the middle of a sector
  function inS(x, y, r, a1, a2, t, o) { var p = P(x, y, r, (a1 + a2) / 2); return F.lab(p[0], p[1], t, Object.assign({ s: 9, b: 1, c: C.navy }, o || {})); }
  // arrow marks that show a line is parallel, pointing along direction a
  function pm(x, y, a, c) { var A = P(x, y, 4, a + 150), B = P(x, y, 4, a - 150); return F.path('M' + A[0].toFixed(1) + ' ' + A[1].toFixed(1) + ' L' + x.toFixed(1) + ' ' + y.toFixed(1) + ' L' + B[0].toFixed(1) + ' ' + B[1].toFixed(1), { c: C.navy, w: 1.5 }); }
  function sq(x, y, a, k) { var A = P(x, y, k, a), B = P(A[0], A[1], k, a + 90), D = P(x, y, k, a + 90); return F.path('M' + A[0].toFixed(1) + ' ' + A[1].toFixed(1) + ' L' + B[0].toFixed(1) + ' ' + B[1].toFixed(1) + ' L' + D[0].toFixed(1) + ' ' + D[1].toFixed(1), { c: C.navy, w: 1.1 }); }

  /* two lines l (flat) and m (tilted by ph) cut by a transversal t that points at angle th.
     o.lab[8] labels, o.fill {index: colour}, o.par marks l and m as parallel */
  function tf(o) {
    var th = o.th, ph = o.ph || 0, x = o.x, y1 = o.y1, y2 = o.y2, Lh = o.L || 84, R = o.R || 15, s = '', lb = '';
    var x2 = x - (y2 - y1) * Math.cos(th * RAD) / Math.sin(th * RAD), xm = (x + x2) / 2, tp = Math.tan(ph * RAD);
    function my(X) { return y2 - (X - x2) * tp; }
    [[x, y1, 0], [x2, y2, ph]].forEach(function (V, v) {
      var b = V[2], g = [[th, b + 180], [b, th], [th + 180, b + 360], [b + 180, th + 180]];
      g.forEach(function (q, k) {
        var i = v * 4 + k, small = q[1] - q[0] < 70;
        if (o.fill && o.fill[i]) s += wedge(V[0], V[1], R + 2, q[0], q[1], o.fill[i]);
        if (o.lab && o.lab[i]) lb += inS(V[0], V[1], (o.lr || R + 6) + (small ? 4 : 0), q[0], q[1], o.lab[i], { s: o.ls || 9, c: (o.lc && o.lc[i]) || C.navy });
      });
    });
    s += F.line(xm - Lh, y1, xm + Lh, y1, { c: C.navy, w: 2 }) + F.line(xm - Lh, my(xm - Lh), xm + Lh, my(xm + Lh), { c: C.navy, w: 2 });
    var e = o.e || 16, A = P(x, y1, e, th), B = P(x2, y2, e, th + 180);
    s += L2(A, B, { c: C.or, w: 2 });
    if (o.par) s += pm(xm + Lh - 16, y1, 0) + pm(xm + Lh - 16, my(xm + Lh - 16), ph);
    if (o.names !== false) {
      var q = P(x2, y2, e + 7, th + 180);
      s += T(xm - Lh - 6, y1, 'l', { s: 10, it: 1 }) + T(xm - Lh - 6, my(xm - Lh), 'm', { s: 10, it: 1 }) + T(q[0], q[1], 't', { s: 10, it: 1, c: C.or });
    }
    return s + lb;
  }
  var N8 = ['1', '2', '3', '4', '5', '6', '7', '8'];

  // ---- figures (each a function, so every place gets its own copy)

  // intersecting lines and a linear pair: a = 110°, b = 70°
  function figCross() {
    var x = 98, y = 50, s = '';
    s += wedge(x, y, 20, 70, 180, C.or2) + wedge(x, y, 20, 0, 70, C.ok2);
    s += F.line(18, y, 178, y, { c: C.navy, w: 2 }) + L2(P(x, y, 46, 250), P(x, y, 46, 70), { c: C.or, w: 2 }) + F.dot(x, y, C.navy, 2.6);
    s += inS(x, y, 30, 70, 180, 'a = 110°', { s: 9.5, c: C.or }) + inS(x, y, 38, 0, 60, 'b = 70°', { s: 9.5, c: C.ok });
    s += inS(x, y, 26, 250, 360, 'c', { s: 10 }) + inS(x, y, 26, 180, 250, 'd', { s: 10 });
    s += T(184, y, 'l', { s: 10, it: 1 }) + T(118, 8, 'm', { s: 10, it: 1, c: C.or });
    s += T(98, 104, 'a + b = 180°, so b = 70°', { s: 10, c: C.ok });
    return F.svg(196, 112, s, 'lines l and m intersect; angle a is 110 degrees and the angle b next to it is 70 degrees, a linear pair adding to 180 degrees');
  }
  // vertically opposite angles: 130°, 50°, 130°, 50°
  function figVert() {
    var x = 98, y = 48, s = '';
    s += wedge(x, y, 18, 50, 180, C.or2) + wedge(x, y, 18, 230, 360, C.or2) + wedge(x, y, 18, 0, 50, C.ok2) + wedge(x, y, 18, 180, 230, C.ok2);
    s += F.line(22, y, 174, y, { c: C.navy, w: 2 }) + L2(P(x, y, 52, 230), P(x, y, 52, 50), { c: C.navy, w: 2 }) + F.dot(x, y, C.navy, 2.6);
    s += inS(x, y, 28, 50, 180, '130°', { c: C.or }) + inS(x, y, 28, 230, 360, '130°', { c: C.or });
    s += inS(x, y, 34, 0, 50, '50°', { c: C.ok }) + inS(x, y, 34, 180, 230, '50°', { c: C.ok });
    s += T(98, 100, 'opposite angles are equal', { s: 10, c: C.or });
    return F.svg(196, 108, s, 'two intersecting lines: the vertically opposite angles are 130 and 130 degrees, and 50 and 50 degrees');
  }
  // scissors open at 40°
  function figScissors() {
    var x = 104, y = 46, s = '';
    s += wedge(x, y, 22, -20, 20, C.or2) + wedge(x, y, 18, 160, 200, C.or2);
    s += L2(P(x, y, 50, 200), P(x, y, 74, 20), { c: C.navy, w: 2.4 }) + L2(P(x, y, 50, 160), P(x, y, 74, -20), { c: C.navy, w: 2.4 });
    var h1 = P(x, y, 60, 200), h2 = P(x, y, 60, 160);
    s += F.circ(h1[0], h1[1], 9, { c: C.navy, w: 2 }) + F.circ(h2[0], h2[1], 9, { c: C.navy, w: 2 }) + F.dot(x, y, C.or, 3);
    s += inS(x, y, 32, -20, 20, '40°', { c: C.or }) + inS(x, y, 28, 160, 200, '40°', { c: C.or });
    s += inS(x, y, 20, 20, 160, '140°', { c: C.ok }) + inS(x, y, 20, 200, 340, '140°', { c: C.ok });
    s += T(98, 96, 'blades 40°, handles 40°', { s: 10, c: C.or });
    return F.svg(196, 104, s, 'a pair of scissors open at 40 degrees: the handles also make 40 degrees and each side angle is 140 degrees');
  }
  // perpendicular, and a crossing at 88° that only looks perpendicular
  function figPerp() {
    var s = '', a = [48, 44], b = [148, 44];
    s += F.line(a[0] - 38, a[1], a[0] + 38, a[1], { c: C.navy, w: 2 }) + F.line(a[0], a[1] - 36, a[0], a[1] + 36, { c: C.navy, w: 2 }) + sq(a[0], a[1], 0, 8);
    s += T(a[0] + 18, a[1] - 18, '90°', { s: 9.5, c: C.ok });
    s += F.line(b[0] - 38, b[1], b[0] + 38, b[1], { c: C.navy, w: 2 }) + L2(P(b[0], b[1], 36, 268), P(b[0], b[1], 36, 88), { c: C.navy, w: 2 });
    s += inS(b[0], b[1], 22, 88, 180, '92°', { c: C.bad }) + inS(b[0], b[1], 22, 0, 88, '88°', { c: C.bad });
    s += T(a[0], 96, 'perpendicular', { s: 9.5, c: C.ok }) + T(b[0], 96, 'not perpendicular', { s: 9.5, c: C.bad });
    return F.svg(196, 104, s, 'left: two lines meeting at 90 degrees, marked with a small square, are perpendicular; right: lines meeting at 88 and 92 degrees are not');
  }
  // three kinds of pairs of lines
  function figKinds() {
    var s = '';
    s += F.line(12, 22, 54, 58, { c: C.navy, w: 2 }) + F.line(12, 58, 54, 22, { c: C.navy, w: 2 }) + F.dot(33, 40, C.or, 2.6);
    s += F.line(78, 40, 118, 40, { c: C.navy, w: 2 }) + F.line(98, 20, 98, 60, { c: C.navy, w: 2 }) + sq(98, 40, 0, 7);
    s += F.line(142, 28, 186, 28, { c: C.navy, w: 2 }) + F.line(142, 52, 186, 52, { c: C.navy, w: 2 }) + pm(168, 28, 0) + pm(168, 52, 0);
    s += N(33, 76, 'intersecting', { s: 8.5, b: 1, c: C.navy }) + N(98, 76, 'perpendicular', { s: 8.5, b: 1, c: C.navy }) + N(164, 76, 'parallel', { s: 8.5, b: 1, c: C.navy });
    s += N(33, 90, 'meet once', { s: 8.5 }) + N(98, 90, 'meet at 90°', { s: 8.5 }) + N(164, 90, 'never meet', { s: 8.5 });
    return F.svg(196, 98, s, 'three pairs of lines: intersecting lines meet once, perpendicular lines meet at 90 degrees, parallel lines never meet');
  }
  // folding a square sheet in half again and again
  function figFold() {
    var s = '', xs = [10, 76, 142], k = [2, 4, 8], lines = [3, 5, 9], w = 44;
    xs.forEach(function (x, i) {
      s += F.rect(x, 10, w, w, { fill: '#ffffff', c: C.navy, w: 1.6 });
      for (var j = 1; j < k[i]; j++) s += F.line(x + w * j / k[i], 10, x + w * j / k[i], 10 + w, { c: C.or, w: 1.2, dash: 1 });
      s += N(x + w / 2, 66, (i + 1) + (i ? ' folds' : ' fold'), { s: 9 }) + T(x + w / 2, 80, lines[i] + ' lines', { s: 9.5 });
    });
    s += T(98, 98, 'lines = strips + 1', { s: 10, c: C.or });
    return F.svg(196, 106, s, 'a square sheet folded in half once, twice and three times shows 3, 5 and 9 parallel lines, counting the two edges');
  }
  // a window grill: 5 vertical and 3 horizontal bars
  function figGrill() {
    var s = '', xv = [34, 66, 98, 130, 162], yh = [16, 36, 56];
    yh.forEach(function (y) { s += F.line(20, y, 176, y, { c: C.navy, w: 2 }); });
    xv.forEach(function (x) { s += F.line(x, 6, x, 66, { c: C.navy, w: 2 }); });
    yh.forEach(function (y) { xv.forEach(function (x) { s += F.dot(x, y, C.or, 2.6); }); });
    s += T(98, 82, '5 × 3 = 15 crossings', { s: 10 }) + T(98, 98, '15 × 4 = 60 right angles', { s: 10, c: C.or });
    return F.svg(196, 106, s, 'a window grill with 5 vertical and 3 horizontal bars has 15 crossing points and 60 right angles');
  }
  // the eight angles of a transversal, numbered
  function figEight() {
    var s = tf({ x: 112, y1: 22, y2: 74, th: 60, L: 82, lab: N8, par: true, R: 13 });
    return F.svg(196, 106, s, 'a transversal t crosses parallel lines l and m; angles 1 to 4 go round the crossing with l and 5 to 8 round the crossing with m, in the same places');
  }
  // all eight angles when the lines are not parallel: ∠1 = 70°, ∠5 = 80°
  function figTransEx() {
    var lab = ['70°', '110°', '70°', '110°', '80°', '100°', '80°', '100°'], lc = [C.or, C.navy, C.or, C.navy, C.ok, C.navy, C.ok, C.navy];
    var s = tf({ x: 104, y1: 22, y2: 70, th: 110, ph: 10, L: 82, lab: lab, lc: lc, R: 15, lr: 19, ls: 8.5 });
    s += T(98, 108, 'l and m are not parallel', { s: 10, c: C.bad });
    return F.svg(196, 116, s, 'a transversal crosses lines l and m that are not parallel; at l the angles are 70, 110, 70, 110 degrees and at m they are 80, 100, 80, 100 degrees');
  }
  // corresponding angles on parallel lines: ∠2 = ∠6 = 64°
  function figCorr() {
    var s = tf({ x: 118, y1: 24, y2: 74, th: 64, L: 82, par: true, R: 16, fill: { 1: C.or2, 5: C.or2, 4: C.ok2 },
      lab: ['', '64°', '', '', '116°', '64°', '', ''], lc: [0, C.or, 0, 0, C.ok, C.or, 0, 0], lr: 24, ls: 9 });
    s += T(98, 108, '∠2 = ∠6 = 64°, ∠5 = 116°', { s: 10, c: C.or });
    return F.svg(196, 116, s, 'parallel lines l and m cut by a transversal: corresponding angles 2 and 6 are both 64 degrees and angle 5 is 116 degrees');
  }
  // alternate angles on parallel lines: ∠3 = ∠5 = 118°
  function figAlt() {
    var s = tf({ x: 114, y1: 24, y2: 76, th: 62, L: 82, par: true, R: 16, fill: { 2: C.or2, 4: C.or2 },
      lab: ['', '', '118°', '', '118°', '', '', ''], lc: [0, 0, C.or, 0, C.or, 0, 0, 0], lr: 24 });
    s += T(98, 108, '∠3 = ∠5 (alternate angles)', { s: 10, c: C.or });
    return F.svg(196, 116, s, 'parallel lines l and m cut by a transversal: alternate angles 3 and 5 lie between the lines on opposite sides of t and are both 118 degrees');
  }
  // interior angles on the same side: 62° + 118° = 180°
  function figInterior() {
    var s = tf({ x: 84, y1: 24, y2: 78, th: 118, L: 82, par: true, R: 16, fill: { 2: C.ok2, 5: C.ok2 },
      lab: ['', '', '62°', '', '', '118°', '', ''], lc: [0, 0, C.ok, 0, 0, C.ok, 0, 0], lr: 26 });
    s += T(98, 108, '∠3 + ∠6 = 62° + 118° = 180°', { s: 10, c: C.ok });
    return F.svg(196, 116, s, 'parallel lines l and m cut by a transversal: interior angles 3 and 6 on the same side of t are 62 and 118 degrees and add up to 180 degrees');
  }
  // two lines that look parallel: corresponding angles 72° and 74°
  function figTest() {
    var s = tf({ x: 118, y1: 24, y2: 74, th: 72, ph: -2, L: 82, R: 16, fill: { 1: C.or2, 5: C.or2 },
      lab: ['', '72°', '', '', '', '74°', '', ''], lc: [0, C.or, 0, 0, 0, C.bad, 0, 0], lr: 25 });
    s += T(98, 108, '72° ≠ 74°: not parallel', { s: 10, c: C.bad });
    return F.svg(196, 116, s, 'two lines that look parallel are cut by a transversal; the corresponding angles are 72 and 74 degrees, so the lines are not parallel');
  }
  // drawing parallel lines with a set square
  function figSetSq() {
    var s = '', y = 82;
    [44, 124].forEach(function (x, i) {
      s += F.poly([[x, y], [x, y - 52], [x + 30, y]], { fill: i ? C.f1 : C.f2, c: C.mut, w: 1.2 });
      s += F.line(x, y, x, 10, { c: i ? C.or : C.ok, w: 2 }) + sq(x, y, 0, 7);
    });
    s += F.line(12, y, 184, y, { c: C.navy, w: 2 }) + T(190, y, 'l', { s: 10, it: 1 });
    s += F.arrow(80, 58, 114, 58, { c: C.mut, w: 1.3, h: 5 }) + N(97, 48, 'slide', { s: 8.5 });
    s += T(52, 12, 'm', { s: 10, it: 1, c: C.ok }) + T(132, 12, 'n', { s: 10, it: 1, c: C.or });
    s += T(98, 100, 'both at 90° to l, so m ∥ n', { s: 10, c: C.ok });
    return F.svg(196, 108, s, 'a set square slid along line l draws two lines m and n, both at 90 degrees to l, so m and n are parallel');
  }
  // parallelogram PQRS with diagonal PR, drawn to scale
  function figPara() {
    var S = [24, 90], R = [94, 90], Pp = [24 + 79.1 * Math.cos(70 * RAD), 90 - 79.1 * Math.sin(70 * RAD)], Q = [Pp[0] + 70, Pp[1]], s = '';
    s += F.poly([Pp, Q, R, S], { fill: C.f1, c: C.navy, w: 1.8 }) + L2(Pp, R, { c: C.or, w: 1.6 });
    s += F.angle(Pp[0], Pp[1], 13, 250, 300, '', { c: C.or }) + F.angle(S[0], S[1], 12, 0, 70, '', { c: C.navy });
    s += inS(Pp[0], Pp[1], 21, 250, 300, '50°', { s: 8.5, c: C.or }) + inS(Pp[0], Pp[1], 22, 300, 360, '60°', { s: 8.5, c: C.ok });
    s += inS(S[0], S[1], 21, 0, 70, '70°', { s: 8.5 }) + inS(Q[0], Q[1], 20, 180, 250, '70°', { s: 8.5, c: C.ok }) + F.angle(R[0], R[1], 9, 70, 180, '', { c: C.ok });
    s += T(Pp[0] - 6, Pp[1] - 6, 'P', { s: 10 }) + T(Q[0] + 7, Q[1] - 4, 'Q', { s: 10 }) + T(R[0] + 4, R[1] + 9, 'R', { s: 10 }) + T(S[0] - 4, S[1] + 9, 'S', { s: 10 });
    s += N(194, 30, 'PQ ∥ SR', { s: 9, a: 'end' }) + N(194, 44, 'PS ∥ QR', { s: 9, a: 'end' });
    s += N(194, 64, '∠RPQ = 60°', { s: 9, a: 'end', b: 1, c: C.ok }) + N(194, 78, '∠PQR = 70°', { s: 9, a: 'end', b: 1, c: C.ok }) + N(194, 92, '∠QRS = 110°', { s: 9, a: 'end', b: 1, c: C.ok });
    return F.svg(196, 104, s, 'parallelogram PQRS with diagonal PR, drawn to scale: angle SPR is 50 degrees and angle PSR is 70 degrees, so angle RPQ is 60, angle QRS is 110 and angle PQR is 70 degrees');
  }
  // l ∥ m with ∠6 = 140°: only two measures
  function figAll() {
    var lab = ['40°', '140°', '40°', '140°', '40°', '140°', '40°', '140°'], lc = [C.ok, C.or, C.ok, C.or, C.ok, C.or, C.ok, C.or];
    var s = tf({ x: 70, y1: 22, y2: 72, th: 140, L: 82, par: true, lab: lab, lc: lc, R: 15, lr: 19, ls: 8.5, e: 24 });
    s += T(98, 108, 'two measures: 140° and 40°', { s: 10, c: C.or });
    return F.svg(196, 116, s, 'parallel lines l and m cut by a transversal with angle 6 equal to 140 degrees: the eight angles are 140 and 40 degrees only');
  }

  window.SX = {
    studio: 'maths7', id: 'ch5',

    sheet: {
      title: 'Parallel and Intersecting Lines',
      sub: 'Linear pairs, vertically opposite angles, perpendicular and parallel lines, and the angles a transversal makes, on one page.',
      parts: [
        { name: 'Lines that meet, lines that never meet', panels: [
          { name: 'Intersecting lines and linear pairs', fig: figCross(), f: ['Linear pair: ∠a + ∠b = 180°'],
            pts: ['Two different straight lines can intersect at only one point. They make four angles', 'Two angles side by side that together make a straight angle form a <b>linear pair</b>', 'One angle twice its neighbour: 3 parts = 180°, so the angles are 60° and 120°'] },
          { name: 'Vertically opposite angles', fig: figVert(), f: ['a + b = 180° and a + d = 180°, so b = d'],
            pts: ['Angles facing each other across the crossing are <b>vertically opposite</b>. They are always equal', 'Know one angle and you know all four: 130° gives 50°, 130°, 50°', 'This reasoning is a <b>proof</b>. Measuring can be a little off; reasoning is exact'] },
          { name: 'Perpendicular lines', fig: figPerp(), f: ['Four equal angles: each is 180° ÷ 2 = 90°'],
            pts: ['Lines that meet at 90° are <b>perpendicular</b>. A small square marks the right angle', 'If one of the four angles is 90°, all four are 90°', '88° is not "nearly perpendicular": the angles are 88°, 92°, 88°, 92°'] },
          { name: 'Parallel lines', fig: figFold(), f: ['After 1, 2, 3, 4 half-folds: 3, 5, 9, 17 parallel lines'],
            pts: ['<b>Parallel</b> lines lie on the same plane and never meet, however far they are extended', 'Arrow marks show parallel lines. A second set gets double arrows', 'Opposite edges of a square sheet are parallel; adjacent edges are perpendicular', 'Grill with 5 vertical and 3 horizontal bars: 5 × 3 = 15 crossings, 15 × 4 = 60 right angles'] }
        ] },
        { name: 'A transversal and its eight angles', panels: [
          { name: 'Transversal: eight angles', fig: figEight(), f: ['Vertically opposite: 1 and 3, 2 and 4, 5 and 7, 6 and 8'],
            pts: ['A <b>transversal</b> is a line that cuts two lines at two different points', 'It makes 4 angles at each crossing, 8 in all', 'So there are at most 4 different measures, and at each crossing the two measures add up to 180°'] },
          { name: 'Finding all eight angles', fig: figTransEx(), f: ['∠1 = 70°, ∠5 = 80° given'],
            pts: ['At l: ∠3 = 70° (vertically opposite), ∠2 = ∠4 = 180° − 70° = 110°', 'At m: ∠7 = 80°, ∠6 = ∠8 = 180° − 80° = 100°', 'Corresponding angles 70° and 80° differ, so l and m are not parallel'] },
          { name: 'Corresponding angles', fig: figCorr(), f: ['Pairs: 1 and 5, 2 and 6, 3 and 7, 4 and 8'],
            pts: ['<b>Corresponding</b> angles sit in the same place at the two crossings', 'If l ∥ m, corresponding angles are equal', 'If a pair of corresponding angles is equal, then l ∥ m. If the lines are not parallel, they are never equal', '∠1 = 105°, ∠6 = 70°: ∠2 = 75° ≠ 70°, so not parallel'] },
          { name: 'Drawing parallel lines', fig: figSetSq(), f: ['Two lines at 90° to the same line are parallel'],
            pts: ['Set square: slide it along l and draw two lines at 90° to l. Corresponding angles are both 90°', 'Paper folding: fold a crease t through A at 90° to l. Then fold at 90° to t through A. The new crease is parallel to l'] },
          { name: 'Alternate angles', fig: figAlt(), f: ['Pairs: 3 and 5, 4 and 6'],
            pts: ['<b>Alternate</b> angles lie between the lines, on opposite sides of the transversal', 'Proof: ∠5 = ∠1 (corresponding, l ∥ m) and ∠1 = ∠3 (vertically opposite), so ∠5 = ∠3', 'With l ∥ m only two measures appear: ∠1 = ∠3 = ∠5 = ∠7 and ∠2 = ∠4 = ∠6 = ∠8'] },
          { name: 'Interior angles', fig: figInterior(), f: ['l ∥ m: ∠3 + ∠6 = 180° and ∠4 + ∠5 = 180°'],
            pts: ['<b>Interior</b> angles lie between the two lines', 'Proof: ∠3 + ∠2 = 180° (linear pair) and ∠2 = ∠6 (corresponding), so ∠3 + ∠6 = 180°', 'If two same-side interior angles are 100° and 85°, the sum is 185°, so the lines are not parallel'] },
          { name: 'Angle puzzles', fig: figPara(), f: ['∠RPQ = 60°, ∠QRS = 110°, ∠PQR = 70°'],
            pts: ['PQ ∥ SR, transversal PS: ∠SPQ = 180° − 70° = 110°, so ∠RPQ = 110° − 50° = 60°', 'PS ∥ QR, transversal SR: ∠QRS = 180° − 70° = 110°', 'PQ ∥ SR, transversal QR: ∠PQR = 180° − 110° = 70°', 'Take two parallel lines and one transversal at a time, and give a reason for every step'] }
        ] }
      ],
      boxes: [
        { kind: 'key', title: 'Reasons to write', items: ['Linear pair: the two angles add up to 180°', 'Vertically opposite angles are equal', 'l ∥ m: corresponding angles are equal, alternate angles are equal, same-side interior angles add up to 180°', 'Equal corresponding angles (or equal alternate angles) mean the lines are parallel'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Thinking angles next to each other are equal. They add up to 180°: 70° and 110°', 'Saying corresponding angles are always equal. Only when the lines are parallel', 'Making same-side interior angles equal. For parallel lines they add up to 180°: 65° and 115°', 'Trusting your eyes: corresponding angles of 72° and 74° mean the lines are not parallel', 'Calling 89° perpendicular. The angles are 89°, 91°, 89°, 91°. Perpendicular means exactly 90°', 'Adding vertically opposite angles to get 180°. They are equal: 130° and 130°'] },
        { kind: 'trick', title: 'Quick tricks', items: ['Parallel lines: one angle gives all eight. The rest are that angle or 180° minus it', 'With l ∥ m: any two acute angles are equal, any two obtuse angles are equal, and an acute and an obtuse angle add up to 180°', 'Alternate angle = the corresponding angle, then its vertically opposite angle'] }
      ]
    },

    tips: {
      title: 'Parallel and Intersecting Lines',
      tagline: 'One angle, a few rules, and you can find them all.',
      about: { text: 'Two lines on a plane either <b>intersect</b> at one point or are <b>parallel</b> and never meet. Intersecting lines make four angles: neighbours form a <b>linear pair</b> (sum 180°) and opposite angles are <b>vertically opposite</b> (equal). Lines meeting at 90° are <b>perpendicular</b>. A <b>transversal</b> cuts two lines and makes eight angles. When the lines are parallel, <b>corresponding</b> and <b>alternate</b> angles are equal and same-side <b>interior</b> angles add up to 180°.', fig: figKinds() },
      example: { text: 'l ∥ m and ∠6 = 140°. Find the other seven angles. ∠2 = 140° (corresponding), ∠8 = 140° (vertically opposite ∠6), ∠4 = 140° (alternate). ∠5 = 180° − 140° = <b>40°</b> (linear pair), and so ∠7, ∠1 and ∠3 are also <b>40°</b>. Check: 140° + 40° = 180°.', fig: figAll() },
      remember: ['A linear pair adds up to 180°; vertically opposite angles are equal', 'If l ∥ m: corresponding equal, alternate equal, same-side interior angles add up to 180°', 'Equal corresponding angles prove that two lines are parallel'],
      tips: [
        { icon: 'split', col: 'navy', title: 'Next door? Take away from 180°', how: 'Two angles side by side on a straight line form a linear pair. Find the unknown one by taking the known one away from 180°.', fig: figCross(),
          ex: ['One angle is 65°: its neighbour is 180° − 65° = 115°', 'One angle twice the other: 3 parts = 180°, 1 part = 60°, so 60° and 120°'] },
        { icon: 'swap', col: 'or', title: 'Opposite angles are twins', how: 'The angle facing an angle across the crossing is equal to it. So one angle tells you all four.', fig: figScissors(),
          ex: ['72° gives 108°, 72°, 108° going round', 'Scissors open at 40°: handles 40°, each side angle 140°'] },
        { icon: 'target', col: 'teal', title: 'Perpendicular means exactly 90°', how: 'Check one angle. If it is exactly 90°, all four are. Anything else, even 89°, is not perpendicular.', fig: figPerp(),
          ex: ['One angle 90°: the others are 90°, 90°, 90°', 'One angle 88°: the angles are 88°, 92°, 88°, 92°, so not perpendicular'] },
        { icon: 'layers', col: 'amber', title: 'Number the angles the same way', how: 'Go round each crossing in the same order: 1, 2, 3, 4 at l and 5, 6, 7, 8 at m, in the same places. Then the pairs are easy to spot.', fig: figEight(),
          ex: ['Corresponding: add 4. 1 and 5, 2 and 6, 3 and 7, 4 and 8', 'Alternate: 3 and 5, 4 and 6. Interior on one side: 3 and 6, 4 and 5'] },
        { icon: 'ruler', col: 'ok', title: 'Corresponding: same place, same size', how: 'An angle at l and the angle in the same place at m are equal when l ∥ m. They often look like the letter F (a memory aid).', fig: figCorr(),
          ex: ['l ∥ m, ∠4 = 58°: ∠8 = 58° and ∠7 = 180° − 58° = 122°', 'l ∥ m, ∠2 = 64°: ∠6 = 64° and ∠5 = 116°'] },
        { icon: 'loop', col: 'vio', title: 'Alternate: across and between', how: 'Between the lines, on opposite sides of t. Equal when l ∥ m. They often look like the letter Z (a memory aid).', fig: figAlt(),
          ex: ['l ∥ m, ∠4 = 47°: ∠6 = 47° and ∠5 = 180° − 47° = 133°', 'l ∥ m, ∠5 = 118°: ∠3 = 118°'] },
        { icon: 'plus', col: 'ok', title: 'Interior on one side: add to 180°', how: 'Two interior angles on the same side of t add up to 180° when l ∥ m. They often look like the letter C (a memory aid).', fig: figInterior(),
          ex: ['l ∥ m, one interior angle 95°: the other on that side is 85°', 'l ∥ m, ∠3 = 62°: ∠6 = 180° − 62° = 118°'] },
        { icon: 'search', col: 'or', title: 'Test before you trust your eyes', how: 'To check if two lines are parallel, draw a transversal and compare corresponding angles. Equal means parallel; unequal means they meet somewhere.', fig: figTest(),
          ex: ['72° and 74°: not parallel, though they look it', '∠1 = 105°, ∠6 = 70°: ∠2 = 75° ≠ 70°, not parallel'] },
        { icon: 'check', col: 'navy', title: 'Puzzles: one step, one reason', how: 'Pick two parallel lines and one transversal. Find one angle and write its reason. Repeat until you reach the answer.', fig: figPara(),
          ex: ['PQ ∥ SR: ∠SPQ = 180° − 70° = 110° (interior angles)', '∠RPQ = 110° − 50° = 60°, then ∠QRS = 110° and ∠PQR = 70°'] }
      ],
      types: { title: 'Common question types', items: [
        { name: 'Find the missing angle', note: 'Linear pair or vertically opposite', fig: figVert() },
        { name: 'Are the lines parallel?', note: 'Compare corresponding angles', fig: figTest() },
        { name: 'Angle puzzle', note: 'One step and one reason at a time', fig: figPara() }
      ] },
      checklist: ['Can you find the neighbour of a 65° angle at a crossing?', 'Can you explain why vertically opposite angles are equal?', 'Can you name the corresponding, alternate and interior pairs of a transversal?', 'Given l ∥ m and one angle, can you find all eight?', 'Can you use angles to show that two lines are not parallel?'],
      motto: 'Find one angle, give a reason, find the next.'
    }
  };
})();
