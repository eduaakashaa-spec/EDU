/* Maths Studio (TN Class 10), Unit 6 Trigonometry: Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   Samacheer Kalvi Class 10 Mathematics, Unit 6. Every figure is a function, so each place that shows it gets a fresh copy.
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

  // ---- figures (each a function, so every place gets its own copy). Lengths and angles are drawn to scale.
  // hub: right triangle, θ at A, right angle at B, AB = 4, BC = 3, AC = 5 (26 px per unit)
  function figHub() {
    var A = [24, 114], B = [128, 114], Cc = [128, 36], c = cen([A, B, Cc]), th = Math.atan(3 / 4) * 180 / Math.PI;
    var s = pg([A, B, Cc]) + rt(B, A, Cc, 8) + F.angle(A[0], A[1], 22, 0, th, 'θ', { c: C.or, s: 12 });
    s += vn(A, c, 'A') + vn(B, c, 'B') + vn(Cc, c, 'C');
    s += T(76, 127, 'adjacent 4', { s: 10, c: C.ink, b: 0 }) + T(134, 75, 'opposite 3', { s: 10, c: C.ink, b: 0, a: 'start' }) + T(76, 62, 'hypotenuse 5', { s: 10, c: C.ink, b: 0, a: 'end' });
    s += T(160, 20, 'sin θ = 3/5', { s: 10, c: C.or, a: 'start' }) + T(160, 36, 'cos θ = 4/5', { s: 10, c: C.or, a: 'start' }) + T(160, 52, 'tan θ = 3/4', { s: 10, c: C.or, a: 'start' });
    return F.svg(236, 136, s, 'a right triangle drawn to scale with the angle θ at A and the right angle at B: AB 4 is adjacent, BC 3 is opposite and AC 5 is the hypotenuse, so sin θ = 3/5, cos θ = 4/5 and tan θ = 3/4');
  }
  // the two special triangles (40 px per unit): sides 1, √3, 2 and 1, 1, √2
  function figSpecial() {
    var k = 40, P = [16, 74], Q = [16 + Math.sqrt(3) * k, 74], R = [16, 74 - k], P2 = [126, 74], Q2 = [126 + k, 74], R2 = [126, 74 - k], s = '';
    s += pg([P, Q, R]) + rt(P, Q, R, 6) + pg([P2, Q2, R2], { fill: C.or2, c: C.or }) + rt(P2, Q2, R2, 6, C.or);
    s += arc(Q, P, R, 16, '', { c: C.ok }) + arc(R, P, Q, 11, '', { c: C.ok }) + arc(Q2, P2, R2, 14, '', { c: C.ok }) + arc(R2, P2, Q2, 12, '', { c: C.ok });
    s += M(Q[0] - 30, Q[1] - 6, '30°', { s: 9.5, c: C.ok }) + M(R[0] + 10, R[1] + 21, '60°', { s: 9.5, c: C.ok }) + M(Q2[0] - 23, Q2[1] - 6, '45°', { s: 9.5, c: C.ok }) + M(R2[0] + 8, R2[1] + 22, '45°', { s: 9.5, c: C.ok });
    s += M(at(P, Q, 0.5)[0], 85, '√3', { s: 11.5 }) + M(P[0] - 7, at(P, R, 0.5)[1], '1', { s: 11.5 }) + sl(R, Q, P, '2', { s: 11.5 });
    s += M(at(P2, Q2, 0.5)[0], 85, '1', { s: 11.5 }) + M(P2[0] - 7, at(P2, R2, 0.5)[1], '1', { s: 11.5 }) + sl(R2, Q2, P2, '√2', { s: 11.5 });
    s += T(71, 104, 'tan 30° = 1/√3, tan 60° = √3', { s: 9, b: 0, c: C.ink }) + T(168, 104, 'tan 45° = 1', { s: 9, b: 0, c: C.ink });
    return F.svg(196, 112, s, 'two special right triangles drawn to scale: half an equilateral triangle with sides 1, root 3 and 2 and angles 30 and 60 degrees, and an isosceles right triangle with sides 1, 1 and root 2 and two 45 degree angles');
  }
  // complementary angles: θ at A, 90° − θ at C
  function figComp() {
    var A = [16, 92], B = [120, 92], Cc = [120, 14], c = cen([A, B, Cc]), th = Math.atan(78 / 104) * 180 / Math.PI;
    var s = pg([A, B, Cc]) + rt(B, A, Cc, 7) + F.angle(A[0], A[1], 20, 0, th, 'θ', { c: C.or, s: 11.5 }) + arc(Cc, A, B, 16, '', { c: C.ok });
    s += M(Cc[0] + 8, Cc[1] + 6, '90° − θ', { s: 10, c: C.ok, a: 'start' }) + vn(A, c, 'A') + vn(B, c, 'B') + vn(Cc, c, 'C');
    s += T(170, 48, 'sin θ', { s: 10.5, c: C.or }) + T(170, 64, '= BC/AC', { s: 10, b: 0, c: C.ink }) + T(170, 80, '= cos(90° − θ)', { s: 10, c: C.ok });
    return F.svg(216, 106, s, 'a right triangle with θ at A and the angle 90 degrees − θ at C: the side BC is opposite θ and adjacent to 90 − θ, so sin θ = cos(90 − θ)');
  }
  // sin²θ + cos²θ = 1: hypotenuse 1, θ = 35° (84 px per unit)
  function figIdent() {
    var k = 84, t = 35 * Math.PI / 180, A = [16, 92], B = [16 + k * Math.cos(t), 92], Cc = [B[0], 92 - k * Math.sin(t)], c = cen([A, B, Cc]);
    var s = pg([A, B, Cc]) + rt(B, A, Cc, 7) + F.angle(A[0], A[1], 20, 0, 35, 'θ', { c: C.or, s: 11.5 });
    s += sl(A, Cc, c, '1', { s: 12 }) + M(Cc[0] + 6, at(B, Cc, 0.5)[1], 'sin θ', { s: 11, a: 'start' }) + M(at(A, B, 0.5)[0], 104, 'cos θ', { s: 11 });
    s += T(160, 30, 'Pythagoras:', { s: 10, b: 0, c: C.ink }) + T(160, 48, 'sin²θ + cos²θ', { s: 10.5, c: C.navy }) + T(160, 64, '= 1', { s: 11, c: C.or });
    return F.svg(210, 112, s, 'a right triangle with hypotenuse 1 and angle θ = 35 degrees drawn to scale: its legs are sin θ and cos θ, so by Pythagoras theorem sin squared θ + cos squared θ = 1');
  }
  // elevation: d = 20 m, θ = 60°, h = 20√3 m (2.6 px per m)
  function figElev() {
    var k = 2.6, O = [22, 104], Bf = [22 + 20 * k, 104], Tp = [22 + 20 * k, 104 - 20 * Math.sqrt(3) * k], s = '';
    s += F.ground(8, 120, 104) + F.rect(Bf[0], Tp[1], 9, Bf[1] - Tp[1], { fill: C.f2, w: 1.3 }) + seg(O, Tp, { c: C.or, w: 1.4, dash: 1 });
    s += F.angle(O[0], O[1], 16, 0, 60, '', { c: C.ok }) + M(O[0] + 26, O[1] - 9, '60°', { s: 10, c: C.ok }) + F.dot(O[0], O[1], C.navy, 3);
    s += M(at(O, Bf, 0.5)[0], 123, '20 m', { s: 10.5 }) + M(Bf[0] + 14, (Tp[1] + Bf[1]) / 2, 'h', { s: 12, a: 'start' });
    s += T(126, 30, 'tan 60° = h/20', { s: 10, c: C.ink, b: 0, a: 'start' }) + T(126, 48, 'h = 20√3', { s: 10.5, c: C.or, a: 'start' }) + T(126, 64, '≈ 34.64 m', { s: 10.5, c: C.or, a: 'start' });
    return F.svg(208, 128, s, 'an observer 20 m from the foot of a tower sees its top at an angle of elevation of 60 degrees, drawn to scale: tan 60 = h over 20, so h = 20 root 3, about 34.64 m');
  }
  // depression: cliff 60 m, depression 30°, boat 60√3 m away (0.9 px per m)
  function figDep() {
    var k = 0.9, Tp = [48, 18], Fp = [48, 18 + 60 * k], Bt = [48 + 60 * Math.sqrt(3) * k, 18 + 60 * k], s = '';
    s += F.ground(24, 168, Fp[1]) + F.rect(34, Tp[1], 14, Fp[1] - Tp[1], { fill: C.f2, w: 1.3 }) + F.line(Tp[0], Tp[1], 178, Tp[1], { c: C.mut, w: 1, dash: 1 }) + seg(Tp, Bt, { c: C.or, w: 1.4, dash: 1 });
    s += F.angle(Tp[0], Tp[1], 26, -30, 0, '', { c: C.ok }) + M(Tp[0] + 44, Tp[1] + 9, '30°', { s: 10, c: C.ok });
    s += F.angle(Bt[0], Bt[1], 24, 150, 180, '', { c: C.ok }) + M(Bt[0] - 42, Bt[1] - 8, '30°', { s: 10, c: C.ok }) + F.dot(Bt[0], Bt[1], C.navy, 3);
    s += M(30, (Tp[1] + Fp[1]) / 2, '60 m', { s: 10, a: 'end', c: C.navy }) + M(at(Fp, Bt, 0.5)[0], Fp[1] + 19, 'd = 60√3 m', { s: 10.5 });
    s += T(176, 31, 'horizontal', { s: 9.5, c: C.mut, b: 0 }) + T(184, 66, 'd ≈ 103.92 m', { s: 10, c: C.or });
    return F.svg(226, 106, s, 'from the top of a 60 m cliff, a boat is seen at an angle of depression of 30 degrees below the horizontal, drawn to scale; the angle of elevation from the boat is also 30 degrees, so the boat is 60 root 3, about 103.92 m, away');
  }
  // two angles: elevations 30° and 60° from points 40 m apart; h = 20√3 m, near point 20 m away (1.6 px per m)
  function figTwo() {
    var k = 1.6, Fp = [182, 100], P = [182 - 60 * k, 100], Q = [182 - 20 * k, 100], Tp = [182, 100 - 20 * Math.sqrt(3) * k], s = '';
    s += F.ground(70, 192, 100) + F.rect(Fp[0], Tp[1], 8, Fp[1] - Tp[1], { fill: C.f2, w: 1.3 }) + seg(P, Tp, { c: C.or, w: 1.3, dash: 1 }) + seg(Q, Tp, { c: C.or, w: 1.3, dash: 1 });
    s += F.angle(P[0], P[1], 18, 0, 30, '', { c: C.ok }) + F.angle(Q[0], Q[1], 13, 0, 60, '', { c: C.ok }) + M(P[0] + 28, P[1] - 7, '30°', { s: 9.5, c: C.ok }) + M(Q[0] + 15, Q[1] - 19, '60°', { s: 9.5, c: C.ok });
    s += F.dot(P[0], P[1], C.navy, 3) + F.dot(Q[0], Q[1], C.navy, 3) + M(at(P, Q, 0.5)[0], 119, '40 m', { s: 10.5 }) + M(at(Q, Fp, 0.5)[0], 119, '20', { s: 10 }) + M(Fp[0] + 13, (Tp[1] + Fp[1]) / 2, 'h', { s: 12, a: 'start' });
    s += T(8, 22, 'h = 40 tan 30° tan 60°', { s: 9.5, b: 0, c: C.ink, a: 'start' }) + T(8, 37, '÷ (tan 60° − tan 30°)', { s: 9.5, b: 0, c: C.ink, a: 'start' }) + T(8, 56, '= 20√3 ≈ 34.64 m', { s: 10, c: C.or, a: 'start' });
    return F.svg(206, 124, s, 'the top of a tower seen at elevations of 30 and 60 degrees from two points 40 m apart on a line to its foot, drawn to scale: the height is 20 root 3, about 34.64 m, and the nearer point is 20 m from the foot');
  }

  window.SX = {
    studio: 'tnmaths10', id: 'u6',
    map: {
      title: 'Trigonometry',
      theme: 'Right triangles measure heights',
      big: 'In a right triangle the ratio of two sides depends only on the angle. Three identities, all from Pythagoras theorem, let one ratio give every other. An angle of elevation or depression with one measured distance then gives heights and distances that cannot be measured directly.',
      hub: { name: 'The right triangle', fig: figHub(),
        f: ['$\\sin\\theta = \\frac{BC}{AC}$, $\\cos\\theta = \\frac{AB}{AC}$, $\\tan\\theta = \\frac{BC}{AB}$', '$\\sin^{2}\\theta + \\cos^{2}\\theta = 1$', 'height $h = d\\tan\\theta$'] },
      nodes: [
        { name: 'The six ratios', key: '$\\operatorname{cosec}\\theta = \\frac{1}{\\sin\\theta}$, $\\sec\\theta = \\frac{1}{\\cos\\theta}$, $\\cot\\theta = \\frac{1}{\\tan\\theta}$', note: '$\\tan\\theta = \\frac{\\sin\\theta}{\\cos\\theta}$, $\\cot\\theta = \\frac{\\cos\\theta}{\\sin\\theta}$.' },
        { name: 'Standard angles', fig: figSpecial(), key: '$\\sin 30^\\circ = \\frac{1}{2}$, $\\sin 45^\\circ = \\frac{1}{\\sqrt{2}}$, $\\sin 60^\\circ = \\frac{\\sqrt{3}}{2}$', note: 'Two special triangles give the whole table.' },
        { name: 'Complementary angles', fig: figComp(), key: '$\\sin(90^\\circ - \\theta) = \\cos\\theta$', note: '$\\tan(90^\\circ - \\theta) = \\cot\\theta$; $\\sec(90^\\circ - \\theta) = \\operatorname{cosec}\\theta$.' },
        { name: 'The three identities', fig: figIdent(), key: '$\\sin^{2}\\theta + \\cos^{2}\\theta = 1$', note: '$1 + \\tan^{2}\\theta = \\sec^{2}\\theta$; $1 + \\cot^{2}\\theta = \\operatorname{cosec}^{2}\\theta$.' },
        { name: 'Proving identities', key: 'start from the harder side, one change per line', note: '$(\\sec\\theta - \\tan\\theta)(\\sec\\theta + \\tan\\theta) = 1$ is often the key.' },
        { name: 'Angle of elevation', fig: figElev(), key: '$\\tan\\theta = \\frac{h}{d}$', note: 'Measured up from the horizontal to the line of sight.' },
        { name: 'Angle of depression', fig: figDep(), key: 'depression from the top $=$ elevation from below', note: 'Measured down from the horizontal; alternate angles are equal.' },
        { name: 'Two angles, one height', fig: figTwo(), key: '$h = \\dfrac{d\\tan\\alpha\\tan\\beta}{\\tan\\beta - \\tan\\alpha}$', note: 'Two right triangles share the height h.' }
      ],
      links: [[0, 1, 'at $30^\\circ$, $45^\\circ$, $60^\\circ$ the ratios take'], [1, 2, '$\\sin 30^\\circ = \\cos 60^\\circ$ is an example of'], [0, 3, 'with Pythagoras theorem give'], [3, 4, 'are the tools for'], [1, 5, 'table values give heights in'], [5, 6, 'seen from the top, it becomes'], [5, 7, 'two observations give']],
      flow: { title: 'How to solve a heights and distances problem', steps: ['Draw the figure: level ground, upright object, line of sight', 'Mark the right angle and the given angle from the horizontal', 'Pick the ratio that links the known side and the unknown, usually tan', 'Use exact table values, rationalise, then $\\sqrt{3} \\approx 1.732$', 'Add any eye height, and give the unit'] },
      numbers: [['$\\frac{1}{2}$', '$\\sin 30^\\circ = \\cos 60^\\circ$'], ['$1$', '$\\tan 45^\\circ$'], ['$\\sqrt{3} \\approx 1.732$', '$\\tan 60^\\circ$'], ['$\\frac{1}{\\sqrt{3}} \\approx 0.577$', '$\\tan 30^\\circ$']],
      connect: { before: ['Class 9: trigonometric ratios and standard values', 'Unit 4: Pythagoras theorem'], after: ['Unit 5: slope as $\\tan\\theta$', 'Class 11: trigonometric functions of any angle'] }
    }
  };
})();
