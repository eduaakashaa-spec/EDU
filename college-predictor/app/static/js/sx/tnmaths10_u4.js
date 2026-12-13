/* Maths Studio (TN Class 10), Unit 4 Geometry: Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   Samacheer Kalvi Class 10 Mathematics, Unit 4. Every figure is a function, so each place that shows it gets a fresh copy.
   Graphs use equal units on both axes, and figures with lengths or angles are drawn to scale. */
(function () {
  var F = window.SX_FIG, C = F.C;
  function r1(v) { return Math.round(v * 10) / 10; }
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function M(x, y, t, o) { return F.mlab(x, y, t, Object.assign({ s: 12 }, o || {})); }
  // pane(o): axes with EQUAL units on both axes (o.u px per unit). o.ox, o.oy top-left of the plot box; o.x, o.y data ranges;
  // o.xt / o.yt ticks [[value, 'label', offset]]. g.X, g.Y map data to svg; g.f(fn, [a, b], q) draws y = fn(x) clipped to the box; g.pt(x, y, c) a dot.
  function pane(o) {
    var u = o.u, x0 = o.x[0], x1 = o.x[1], y0 = o.y[0], y1 = o.y[1], bx = o.ox, by = o.oy, bw = (x1 - x0) * u, bh = (y1 - y0) * u, id = F.uid();
    var g = { X: function (x) { return bx + (x - x0) * u; }, Y: function (y) { return by + (y1 - y) * u; }, bw: bw, bh: bh, id: id };
    var xa = r1(g.Y(0)), ya = r1(g.X(0)), s = '<defs><clipPath id="' + id + '"><rect x="' + r1(bx) + '" y="' + r1(by) + '" width="' + r1(bw) + '" height="' + r1(bh) + '"/></clipPath></defs>';
    if (o.grid) { var k; for (k = Math.ceil(x0); k <= x1; k++) if (k) s += F.line(g.X(k), by, g.X(k), by + bh, { c: C.f2, w: 0.6 }); for (k = Math.ceil(y0); k <= y1; k++) if (k) s += F.line(bx, g.Y(k), bx + bw, g.Y(k), { c: C.f2, w: 0.6 }); }
    if (y0 <= 0 && y1 >= 0) s += F.line(bx - 3, xa, bx + bw + 2, xa, { c: C.mut, w: 1.1 }) + '<path d="M' + r1(bx + bw + 8) + ' ' + xa + ' l-7 -3.5 v7 z" fill="' + C.mut + '"/>';
    if (x0 <= 0 && x1 >= 0) s += F.line(ya, by + bh + 3, ya, by - 2, { c: C.mut, w: 1.1 }) + '<path d="M' + ya + ' ' + r1(by - 8) + ' l-3.5 7 h7 z" fill="' + C.mut + '"/>';
    (o.xt || []).forEach(function (t) { var x = g.X(t[0]); s += F.line(x, xa - 2.5, x, xa + 2.5, { c: C.mut, w: 1 }) + F.lab(x, xa + (t[2] || 9), t[1], { s: 9.5, c: C.mut }); });
    (o.yt || []).forEach(function (t) { var y = g.Y(t[0]), d = t[2] || -5; s += F.line(ya - 2.5, y, ya + 2.5, y, { c: C.mut, w: 1 }) + F.lab(ya + d, y, t[1], { s: 9.5, c: C.mut, a: d < 0 ? 'end' : 'start' }); });
    g.s = s;
    g.f = function (fn, d, q) {
      q = q || {}; d = d || [x0, x1]; var N = q.n || 120, pts = [], i;
      for (i = 0; i <= N; i++) { var x = d[0] + (d[1] - d[0]) * i / N, y = Math.max(y0 - (y1 - y0), Math.min(y1 + (y1 - y0), fn(x))); pts.push(r1(g.X(x)) + ' ' + r1(g.Y(y))); }
      return '<g clip-path="url(#' + id + ')">' + F.path('M' + pts.join(' L'), { c: q.c || C.or, w: q.w || 2, dash: q.dash }) + '</g>';
    };
    g.seg = function (a, b, q) { return '<g clip-path="url(#' + id + ')">' + F.line(g.X(a[0]), g.Y(a[1]), g.X(b[0]), g.Y(b[1]), q) + '</g>'; };
    g.pt = function (x, y, c, r) { return F.dot(g.X(x), g.Y(y), c || C.or, r || 3.2); };
    return g;
  }
  // plane geometry (points are [x, y] in svg units)
  function at(a, b, t) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; }
  function unit(a, b) { var dx = b[0] - a[0], dy = b[1] - a[1], l = Math.sqrt(dx * dx + dy * dy) || 1; return [dx / l, dy / l]; }
  function cen(ps) { var x = 0, y = 0; ps.forEach(function (p) { x += p[0]; y += p[1]; }); return [x / ps.length, y / ps.length]; }
  function foot(p, a, b) { var dx = b[0] - a[0], dy = b[1] - a[1], t = ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (dx * dx + dy * dy); return at(a, b, t); }
  function seg(a, b, o) { return F.line(a[0], a[1], b[0], b[1], o); }
  function pg(ps, o) { return F.poly(ps, Object.assign({ fill: C.f1 }, o || {})); }
  function vn(p, c, t, r, o) { var u = unit(c, p); r = r || 10; return F.mlab(p[0] + u[0] * r, p[1] + u[1] * r + 1, t, Object.assign({ c: C.navy, plain: 1, b: 1, s: 12 }, o || {})); }
  function sl(a, b, c, t, o) {
    o = o || {}; var m = at(a, b, 0.5), u = unit(a, b), nx = -u[1], ny = u[0], r = o.r || 9;
    if ((c[0] - m[0]) * nx + (c[1] - m[1]) * ny > 0) { nx = -nx; ny = -ny; }
    return F.mlab(m[0] + nx * r, m[1] + ny * r, t, Object.assign({ s: 11.5 }, o));
  }
  function arc(v, p, q, r, t, o) {
    o = o || {}; var a1 = Math.atan2(v[1] - p[1], p[0] - v[0]) * 180 / Math.PI, a2 = Math.atan2(v[1] - q[1], q[0] - v[0]) * 180 / Math.PI, d = ((a2 - a1) % 360 + 360) % 360;
    if (d > 180) { a1 = a2; d = 360 - d; }
    var s = F.angle(v[0], v[1], r, a1, a1 + d, t || '', o);
    if (o.n === 2) s += F.angle(v[0], v[1], r + 3.5, a1, a1 + d, '', o);
    return s;
  }
  function rt(v, p, q, k, c) {
    k = k || 7; var u = unit(v, p), w = unit(v, q);
    return F.path('M' + r1(v[0] + u[0] * k) + ' ' + r1(v[1] + u[1] * k) + ' L' + r1(v[0] + (u[0] + w[0]) * k) + ' ' + r1(v[1] + (u[1] + w[1]) * k) + ' L' + r1(v[0] + w[0] * k) + ' ' + r1(v[1] + w[1] * k), { c: c || C.navy, w: 1.1 });
  }
  function tick(a, b, n, c) {
    n = n || 1; var u = unit(a, b), m = at(a, b, 0.5), s = '', i;
    for (i = 0; i < n; i++) { var x = m[0] + u[0] * (i * 4 - (n - 1) * 2), y = m[1] + u[1] * (i * 4 - (n - 1) * 2); s += F.line(x - u[1] * 4.5, y + u[0] * 4.5, x + u[1] * 4.5, y - u[0] * 4.5, { c: c || C.or, w: 1.4 }); }
    return s;
  }
  function par(a, b, n, c) {
    n = n || 1; var u = unit(a, b), m = at(a, b, 0.5), s = '', i, k = 3.8;
    for (i = 0; i < n; i++) {
      var x = m[0] + u[0] * (i * 5 - (n - 1) * 2.5), y = m[1] + u[1] * (i * 5 - (n - 1) * 2.5);
      s += F.path('M' + r1(x - u[0] * k - u[1] * k) + ' ' + r1(y - u[1] * k + u[0] * k) + ' L' + r1(x) + ' ' + r1(y) + ' L' + r1(x - u[0] * k + u[1] * k) + ' ' + r1(y - u[1] * k - u[0] * k), { c: c || C.navy, w: 1.4 });
    }
    return s;
  }
  // a triangle from its sides: a = BC (along the base), b = CA, c = AB; B at o, k px per unit. Returns [A, B, C].
  function bySides(a, b, c, o, k) {
    var x = (c * c + a * a - b * b) / (2 * a), y = Math.sqrt(c * c - x * x);
    return [[o[0] + x * k, o[1] - y * k], [o[0], o[1]], [o[0] + a * k, o[1]]];
  }
  function onC(c, r, deg) { var t = deg * Math.PI / 180; return [c[0] + r * Math.cos(t), c[1] - r * Math.sin(t)]; }

  // ---- figures (each a function, so every place gets its own copy)
  // hub: ABC with sides 4, 6, 5 and PQR with sides 6, 9, 7.5 (scale factor 1.5), drawn to scale
  function figHub() {
    var k = 10.5, y0 = 104, p = bySides(6, 5, 4, [18, y0], k), q = bySides(9, 7.5, 6, [230 - 14 - 9 * k, y0], k), cp = cen(p), cq = cen(q);
    var s = pg(p) + pg(q, { fill: C.or2, c: C.or });
    s += vn(p[0], cp, 'A') + vn(p[1], cp, 'B') + vn(p[2], cp, 'C') + vn(q[0], cq, 'P') + vn(q[1], cq, 'Q') + vn(q[2], cq, 'R');
    s += sl(p[1], p[0], cp, '4') + sl(p[1], p[2], cp, '6') + sl(p[2], p[0], cp, '5') + sl(q[1], q[0], cq, '6') + sl(q[1], q[2], cq, '9') + sl(q[2], q[0], cq, '7.5');
    s += arc(p[1], p[0], p[2], 10, '', { c: C.navy }) + arc(q[1], q[0], q[2], 10, '', { c: C.navy }) + arc(p[2], p[0], p[1], 10, '', { c: C.ok, n: 2 }) + arc(q[2], q[0], q[1], 10, '', { c: C.ok, n: 2 });
    s += T(115, 138, 'k = 1.5: angles equal, sides × 1.5', { s: 10, b: 0, c: C.ink });
    return F.svg(230, 146, s, 'triangle ABC with sides 4, 6 and 5 and triangle PQR with sides 6, 9 and 7.5, drawn to scale: the angles are equal and every side is 1.5 times as long');
  }
  // Thales (BPT): DE parallel to BC
  function figBPT() {
    var A = [76, 14], B = [16, 104], Cc = [182, 104], D = at(A, B, 0.42), E = at(A, Cc, 0.42), c = cen([A, B, Cc]);
    var s = pg([A, B, Cc]) + seg(D, E, { c: C.or, w: 2 }) + par(B, Cc, 1) + par(D, E, 1, C.or);
    s += vn(A, c, 'A') + vn(B, c, 'B') + vn(Cc, c, 'C') + vn(D, [D[0] + 20, D[1] + 4], 'D', 9) + vn(E, [E[0] - 20, E[1] + 4], 'E', 9);
    return F.svg(196, 118, s, 'triangle ABC with DE parallel to BC, D on AB and E on AC, so AD over DB equals AE over EC');
  }
  // a short tick across the angle arc (radius 16) halfway between the rays to p and q, to mark equal angles
  function mid(v, p, q) { var u1 = unit(v, p), u2 = unit(v, q), m = unit([0, 0], [u1[0] + u2[0], u1[1] + u2[1]]); return F.line(v[0] + m[0] * 12.5, v[1] + m[1] * 12.5, v[0] + m[0] * 19.5, v[1] + m[1] * 19.5, { c: C.ok, w: 1.3 }); }
  // Angle Bisector Theorem: AB = 6, AC = 4, BC = 7, so BD = 4.2 and DC = 2.8 (22 px per unit)
  function figABT() {
    var t = bySides(7, 4, 6, [16, 100], 23), A = t[0], B = t[1], Cc = t[2], D = at(B, Cc, 0.6), c = cen(t);
    var s = pg(t) + seg(A, D, { c: C.or, w: 1.8 });
    s += arc(A, B, D, 16, '', { c: C.ok }) + arc(A, D, Cc, 16, '', { c: C.ok }) + mid(A, B, D) + mid(A, D, Cc);
    s += vn(A, c, 'A') + vn(B, c, 'B') + vn(Cc, c, 'C') + F.mlab(D[0], D[1] + 11, 'D', { c: C.or, plain: 1, b: 1, s: 12 });
    s += sl(B, A, c, '6') + sl(A, Cc, c, '4') + F.mlab(at(B, D, 0.5)[0], 112, '4.2', { s: 11 }) + F.mlab(at(D, Cc, 0.5)[0], 112, '2.8', { s: 11 });
    return F.svg(196, 120, s, 'triangle ABC with AB 6, AC 4 and BC 7, drawn to scale: the bisector of angle A meets BC at D with BD 4.2 and DC 2.8, so BD over DC equals AB over AC');
  }
  // Pythagoras: right angle at A, AB = 3, AC = 4, BC = 5; altitude AD with BD = 1.8, DC = 3.2 (30 px per unit)
  function figPyth() {
    var t = bySides(5, 4, 3, [20, 96], 31), A = t[0], B = t[1], Cc = t[2], D = foot(A, B, Cc), c = cen(t);
    var s = pg(t) + seg(A, D, { c: C.or, w: 1.6, dash: 1 }) + rt(A, B, Cc, 7) + rt(D, A, Cc, 6, C.or);
    s += vn(A, c, 'A') + vn(B, c, 'B') + vn(Cc, c, 'C') + F.mlab(D[0], D[1] + 11, 'D', { c: C.or, plain: 1, b: 1, s: 12 });
    s += sl(B, A, c, '3') + sl(A, Cc, c, '4') + F.mlab(at(B, D, 0.5)[0], 108, '1.8', { s: 10.5 }) + F.mlab(at(D, Cc, 0.5)[0], 108, '3.2', { s: 10.5 });
    s += T(98, 120, '5² = 3² + 4², AD² = 1.8 × 3.2', { s: 10, b: 0, c: C.ink });
    return F.svg(196, 128, s, 'right triangle ABC with the right angle at A, AB 3, AC 4 and BC 5, drawn to scale; the altitude AD cuts BC into 1.8 and 3.2, so 5 squared = 3 squared + 4 squared and AD squared = 1.8 × 3.2');
  }
  // two tangents from P: PA = PB, each perpendicular to its radius (OP = 120, r = 34 px)
  function figTangents() {
    var O = [54, 60], r = 34, P = [174, 60], th = Math.acos(r / 120) * 180 / Math.PI, A = onC(O, r, th), B = onC(O, r, -th);
    var s = F.circ(O[0], O[1], r, { fill: C.f1 }) + seg(O, A, { c: C.navy, w: 1.3 }) + seg(O, B, { c: C.navy, w: 1.3 }) + seg(O, P, { c: C.mut, w: 1, dash: 1 });
    s += seg(P, A, { c: C.or, w: 1.8 }) + seg(P, B, { c: C.or, w: 1.8 }) + rt(A, O, P, 6) + rt(B, O, P, 6) + tick(P, A, 1) + tick(P, B, 1);
    s += F.dot(O[0], O[1], C.navy, 2.4) + T(O[0] - 9, O[1], 'O', { s: 11.5 }) + vn(A, O, 'A', 10) + vn(B, O, 'B', 10) + T(P[0] + 9, P[1], 'P', { s: 11.5 });
    s += F.mlab(at(O, A, 0.5)[0] - 7, at(O, A, 0.5)[1] - 2, 'r', { s: 11 });
    return F.svg(196, 120, s, 'a circle with centre O and two tangents from the outside point P touching it at A and B: each tangent is perpendicular to its radius, and PA = PB');
  }
  // alternate segment theorem: tangent at A, chord AB, C on the other arc; both angles are 50°
  function figAlt() {
    var O = [98, 56], r = 42, A = onC(O, r, -90), B = onC(O, r, 10), Cc = onC(O, r, 150), P = [A[0] - 80, A[1]], Q = [A[0] + 80, A[1]];
    var s = F.circ(O[0], O[1], r, { fill: C.f1 }) + seg(P, Q, { c: C.or, w: 1.8 }) + seg(A, B, { c: C.navy, w: 1.5 }) + seg(Cc, A, { c: C.navy, w: 1.3 }) + seg(Cc, B, { c: C.navy, w: 1.3 });
    s += arc(A, Q, B, 15, '50°', { c: C.ok, s: 10 }) + arc(Cc, A, B, 14, '50°', { c: C.ok, s: 10 });
    s += vn(A, O, 'A', 11) + vn(B, O, 'B', 10) + vn(Cc, O, 'C', 10) + T(P[0] + 4, P[1] - 9, 'P', { s: 11 }) + T(Q[0] - 4, Q[1] - 9, 'Q', { s: 11 }) + F.dot(O[0], O[1], C.navy, 2.2);
    return F.svg(196, 118, s, 'a circle with tangent PQ at A and chord AB; C lies on the other arc; the angle between the tangent AQ and the chord AB equals the angle ACB in the alternate segment, both 50 degrees');
  }
  // Ceva: AD, BE and CF meet at one point; BD/DC = 1, CE/EA = 3/2, AF/FB = 2/3, product 1
  function figCeva() {
    var A = [72, 18], B = [14, 106], Cc = [182, 106], u = 3, v = 2, w = 2;
    function mix(p, a, q, b) { return [(a * p[0] + b * q[0]) / (a + b), (a * p[1] + b * q[1]) / (a + b)]; }
    var D = mix(B, v, Cc, w), E = mix(Cc, w, A, u), Fp = mix(A, u, B, v), Pp = [(u * A[0] + v * B[0] + w * Cc[0]) / (u + v + w), (u * A[1] + v * B[1] + w * Cc[1]) / (u + v + w)], c = cen([A, B, Cc]);
    var s = pg([A, B, Cc]) + seg(A, D, { c: C.or, w: 1.4 }) + seg(B, E, { c: C.or, w: 1.4 }) + seg(Cc, Fp, { c: C.or, w: 1.4 }) + F.dot(Pp[0], Pp[1], C.ok, 3);
    s += vn(A, c, 'A') + vn(B, c, 'B') + vn(Cc, c, 'C') + F.mlab(D[0], D[1] + 11, 'D', { c: C.or, plain: 1, b: 1, s: 11.5 }) + vn(E, c, 'E', 9, { c: C.or }) + vn(Fp, c, 'F', 9, { c: C.or });
    return F.svg(196, 126, s, 'Ceva’s theorem: the lines AD, BE and CF from the vertices of triangle ABC meet at one point, and BD over DC times CE over EA times AF over FB equals 1');
  }

  window.SX = {
    studio: 'tnmaths10', id: 'u4',
    map: {
      title: 'Geometry',
      theme: 'Proportion in triangles and circles',
      big: 'Similar triangles have equal angles and sides in one ratio. A line parallel to a side, the bisector of an angle and the altitude to the hypotenuse each cut sides in proportion. Circles add tangents, which meet the radius at right angles, and the theorems of Ceva and Menelaus link three ratios whose product is 1.',
      hub: { name: 'Similar triangles', fig: figHub(),
        f: ['$\\angle A = \\angle P$, $\\angle B = \\angle Q$, $\\angle C = \\angle R$', '$\\frac{AB}{PQ} = \\frac{BC}{QR} = \\frac{CA}{RP} = k$', 'areas in the ratio $k^{2}$'] },
      nodes: [
        { name: 'Criteria for similarity', key: 'AA, SAS, SSS', note: 'Name the two triangles in matching order.' },
        { name: 'Basic Proportionality Theorem', fig: figBPT(), key: '$DE \\parallel BC \\Rightarrow \\frac{AD}{DB} = \\frac{AE}{EC}$', note: 'Thales theorem; its converse proves a line parallel.' },
        { name: 'Angle Bisector Theorem', fig: figABT(), key: '$\\frac{BD}{DC} = \\frac{AB}{AC}$', note: 'The bisector of $\\angle A$ cuts BC in the ratio of the other two sides.' },
        { name: 'Pythagoras theorem', fig: figPyth(), key: '$BC^{2} = AB^{2} + AC^{2}$', note: 'The altitude AD gives three similar triangles; $AD^{2} = BD \\times DC$.' },
        { name: 'Tangents', fig: figTangents(), key: '$PA = PB = \\sqrt{OP^{2} - r^{2}}$', note: 'A tangent is perpendicular to the radius at the point of contact.' },
        { name: 'Alternate segment theorem', fig: figAlt(), key: '$\\angle BAQ = \\angle ACB$', note: 'Tangent-chord angle equals the angle in the other segment.' },
        { name: 'Ceva and Menelaus', fig: figCeva(), key: '$\\frac{BD}{DC} \\times \\frac{CE}{EA} \\times \\frac{AF}{FB} = 1$', note: 'Ceva: lines through one point. Menelaus: one straight line across.' },
        { name: 'Constructions (Q43)', key: 'a similar triangle by scale factor; a triangle from base, vertical angle and one more part; tangents', note: 'Draw neatly and keep every arc.' }
      ],
      links: [[0, 1, 'a line parallel to a side gives AA for'], [1, 2, 'a parallel through C proves'], [0, 3, 'the altitude to the hypotenuse makes similar triangles in'], [3, 4, 'the right angle at the point of contact gives'], [4, 5, 'a tangent with a chord gives'], [1, 6, 'ratios of segments lead to'], [0, 7, 'a scale factor is used in']],
      flow: { title: 'How to write a geometry proof', steps: ['Draw a neat figure and label every point', 'Write Given, To prove and Construction', 'Name the similar triangles in matching order, with the criterion', 'Give a reason for every line', 'Write the ratio asked for, then Hence proved'] },
      numbers: [['$90^\\circ$', 'between a tangent and the radius'], ['$2$', 'tangents from an outside point, equal in length'], ['$k^{2}$', 'ratio of areas when sides are in ratio $k$'], ['$1$', 'the product of ratios in Ceva and Menelaus'], ['$8$', 'marks for the Q43 construction in Part IV']],
      connect: { before: ['Class 9: congruence of triangles', 'Class 9: circles, chords and angles'], after: ['Unit 5: coordinate geometry', 'Unit 6: right triangles in heights and distances'] }
    }
  };
})();
