/* Maths Studio (TN Class 10), Unit 2 Numbers and Sequences: Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   Samacheer Kalvi Class 10 Mathematics, Unit 2. Every figure is a function, so each place that shows it gets a fresh copy.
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

  // ---- figures (each a function, so every place gets its own copy)
  // hub: 38 = 5 × 7 + 3 as a bar of 38 units cut into 7 blocks of 5 and a remainder of 3, drawn to scale (5 px per unit)
  function figHub() {
    var s = '', k = 5, x0 = 20, y = 50, i;
    for (i = 0; i < 7; i++) s += F.rect(x0 + i * 5 * k, y, 5 * k, 26, { fill: i % 2 ? C.f2 : C.f1, c: C.navy, w: 1.2 }) + T(x0 + i * 5 * k + 12.5, y + 13, '5', { s: 11, c: C.navy });
    s += F.rect(x0 + 35 * k, y, 3 * k, 26, { fill: C.or2, c: C.or, w: 1.4 }) + T(x0 + 36.5 * k, y + 13, '3', { s: 11, c: C.or });
    s += F.arrow(x0, 36, x0 + 38 * k, 36, { c: C.mut, w: 1, h: 5, both: 1 }) + T(x0 + 19 * k, 26, 'a = 38', { s: 11.5, c: C.ink });
    s += F.path('M' + x0 + ' 84 q0 6 6 6 h' + (35 * k - 12) + ' q6 0 6 -6', { c: C.navy, w: 1.2 }) + T(x0 + 17.5 * k, 102, 'q = 7 blocks of b = 5', { s: 10.5, c: C.navy });
    s += T(x0 + 36.5 * k, 102, 'r', { s: 11.5, c: C.or, it: 1 });
    s += T(115, 130, '38 = 5 × 7 + 3, with 0 ≤ 3 < 5', { s: 11.5, c: C.or });
    return F.svg(230, 142, s, 'a bar 38 units long cut into 7 blocks of 5 with 3 left over, drawn to scale: 38 = 5 × 7 + 3, and the remainder 3 is less than the divisor 5');
  }
  // Euclid's algorithm as squares cut from a 48 by 18 rectangle (3.5 px per unit): HCF(48, 18) = 6
  function figEuclid() {
    var k = 3.5, x0 = 12, y0 = 10, s = '';
    s += F.rect(x0, y0, 18 * k, 18 * k, { fill: C.f1, w: 1.3 }) + F.rect(x0 + 18 * k, y0, 18 * k, 18 * k, { fill: C.f1, w: 1.3 });
    s += F.rect(x0 + 36 * k, y0, 12 * k, 12 * k, { fill: C.f2, w: 1.3 });
    s += F.rect(x0 + 36 * k, y0 + 12 * k, 6 * k, 6 * k, { fill: C.or2, c: C.or, w: 1.3 }) + F.rect(x0 + 42 * k, y0 + 12 * k, 6 * k, 6 * k, { fill: C.or2, c: C.or, w: 1.3 });
    s += T(x0 + 9 * k, y0 + 9 * k, '18', { s: 12 }) + T(x0 + 27 * k, y0 + 9 * k, '18', { s: 12 }) + T(x0 + 42 * k, y0 + 6 * k, '12', { s: 11 }) + T(x0 + 39 * k, y0 + 15 * k, '6', { s: 9.5, c: C.or }) + T(x0 + 45 * k, y0 + 15 * k, '6', { s: 9.5, c: C.or });
    s += T(x0 + 24 * k, 92, '48 = 18 × 2 + 12, 18 = 12 × 1 + 6', { s: 10, b: 0, c: C.ink }) + T(x0 + 24 * k, 108, '12 = 6 × 2 + 0, HCF = 6', { s: 10.5, c: C.or });
    return F.svg(192, 116, s, 'a 48 by 18 rectangle drawn to scale: two 18 by 18 squares, one 12 by 12 square and two 6 by 6 squares fill it, so Euclid’s algorithm gives HCF(48, 18) = 6');
  }
  // factor tree of 360 = 2³ × 3² × 5
  function figTree() {
    var s = '', N = { a: [95, 14, '360'], b: [55, 42, '36'], c: [140, 42, '10'], d: [30, 70, '6'], e: [80, 70, '6'], f: [122, 70, '2'], g: [158, 70, '5'], h: [16, 98, '2'], i: [44, 98, '3'], j: [66, 98, '2'], k: [94, 98, '3'] };
    [['a', 'b'], ['a', 'c'], ['b', 'd'], ['b', 'e'], ['c', 'f'], ['c', 'g'], ['d', 'h'], ['d', 'i'], ['e', 'j'], ['e', 'k']].forEach(function (p) { var A = N[p[0]], B = N[p[1]], u = unit(A, B); s += F.line(A[0] + u[0] * 9, A[1] + u[1] * 9, B[0] - u[0] * 9, B[1] - u[1] * 9, { c: C.mut, w: 1.1 }); });
    Object.keys(N).forEach(function (q) { var p = N[q], prime = ['f', 'g', 'h', 'i', 'j', 'k'].indexOf(q) >= 0; if (prime) s += F.circ(p[0], p[1], 9, { fill: C.or2, c: C.or, w: 1.2 }); s += T(p[0], p[1], p[2], { s: 11.5, c: prime ? C.or : C.navy }); });
    s += T(98, 118, '360 = 2³ × 3² × 5', { s: 11.5, c: C.navy });
    return F.svg(196, 128, s, 'a factor tree: 360 splits into 36 and 10, 36 into 6 and 6, 10 into 2 and 5, each 6 into 2 and 3, so 360 = 2 cubed × 3 squared × 5');
  }
  // a 12-hour clock: 9 o'clock + 5 hours = 2 o'clock, since 14 ≡ 2 (mod 12)
  function figClock() {
    var cx = 62, cy = 56, R = 44, s = F.circ(cx, cy, R, { fill: '#fff', w: 1.6 }), h;
    function P(hr, r) { var t = hr * Math.PI / 6; return [cx + r * Math.sin(t), cy - r * Math.cos(t)]; }
    for (h = 1; h <= 12; h++) { var a = P(h, R), b = P(h, R - 5); s += F.line(a[0], a[1], b[0], b[1], { c: C.mut, w: 1.1 }); if (h % 3 === 0 || h === 2) { var q = P(h, R - 13); s += T(q[0], q[1], String(h), { s: 10.5, c: h === 9 || h === 2 ? C.or : C.navy }); } }
    var A = P(9, 24), B = P(2, 24), t = 2 * Math.PI / 6, hx = Math.cos(t), hy = Math.sin(t), hd = 6;
    s += F.path('M' + r1(A[0]) + ' ' + r1(A[1]) + ' A24 24 0 0 1 ' + r1(B[0]) + ' ' + r1(B[1]), { c: C.or, w: 1.8 });
    s += '<path d="M' + r1(B[0]) + ' ' + r1(B[1]) + ' L' + r1(B[0] - hd * Math.cos(Math.atan2(hy, hx) - 0.42)) + ' ' + r1(B[1] - hd * Math.sin(Math.atan2(hy, hx) - 0.42)) + ' L' + r1(B[0] - hd * Math.cos(Math.atan2(hy, hx) + 0.42)) + ' ' + r1(B[1] - hd * Math.sin(Math.atan2(hy, hx) + 0.42)) + ' Z" fill="' + C.or + '"/>';
    s += F.dot(cx, cy, C.navy, 2.4) + T(144, 40, '9 + 5 = 14', { s: 11, c: C.ink }) + T(144, 58, '14 ≡ 2', { s: 11.5, c: C.or }) + T(144, 76, '(mod 12)', { s: 11, c: C.or });
    return F.svg(196, 112, s, 'a 12-hour clock: 5 hours after 9 o’clock it is 2 o’clock, because 14 ≡ 2 (mod 12)');
  }
  // A.P. 2, 5, 8, 11, 14 on a number line: equal hops of 3 (11 px per unit)
  function figAP() {
    var k = 11, x0 = 14, y = 64, s = F.line(x0 - 4, y, x0 + 15 * k + 4, y, { c: C.mut, w: 1.2 }), i;
    for (i = 0; i <= 15; i++) s += F.line(x0 + i * k, y - 2.5, x0 + i * k, y + 2.5, { c: C.mut, w: 0.9 });
    [2, 5, 8, 11, 14].forEach(function (v, j) {
      s += F.dot(x0 + v * k, y, C.navy, 3.2) + T(x0 + v * k, y + 14, String(v), { s: 11, c: C.navy });
      if (j < 4) s += F.path('M' + (x0 + v * k) + ' ' + (y - 5) + ' Q' + (x0 + (v + 1.5) * k) + ' ' + (y - 30) + ' ' + (x0 + (v + 3) * k - 1) + ' ' + (y - 6), { c: C.or, w: 1.4 }) + T(x0 + (v + 1.5) * k, y - 26, '+3', { s: 10.5, c: C.or });
    });
    s += T(98, 100, 'a = 2, d = 3, t₅ = 2 + 4 × 3 = 14', { s: 10, b: 0, c: C.ink });
    return F.svg(196, 108, s, 'the A.P. 2, 5, 8, 11, 14 on a number line drawn to scale: equal hops of 3, so t5 = 2 + 4 × 3 = 14');
  }
  // sum of an A.P.: two staircases of 1 to 5 fill a 5 by 6 rectangle, so 2S = 30
  function figSum() {
    var c = 13, x0 = 16, y0 = 12, s = '', i, j;
    for (i = 1; i <= 5; i++) for (j = 0; j < 6; j++) s += F.rect(x0 + j * c, y0 + (i - 1) * c, c, c, { fill: j < i ? C.f2 : C.or2, c: j < i ? C.navy : C.or, w: 0.9 });
    s += T(x0 + 3 * c, y0 + 5 * c + 11, '6', { s: 11, c: C.ink }) + T(x0 - 8, y0 + 2.5 * c, '5', { s: 11, c: C.ink });
    s += T(102, 24, '1 + 2 + 3 + 4 + 5', { s: 10, c: C.navy, a: 'start' }) + T(102, 40, '5 + 4 + 3 + 2 + 1', { s: 10, c: C.or, a: 'start' }) + T(102, 62, '2S = 5 × 6', { s: 11, c: C.ink, a: 'start' }) + T(102, 80, 'S = 15', { s: 11.5, c: C.or, a: 'start' });
    return F.svg(206, 96, s, 'a staircase of 1 to 5 squares and the same staircase turned round fill a 5 by 6 rectangle, so twice the sum is 30 and 1 + 2 + 3 + 4 + 5 = 15');
  }
  // G.P. 3, 6, 12, 24, 48 as bars: each one twice the last (1.6 px per unit)
  function figGP() {
    var k = 1.6, b = 92, s = F.line(10, b, 186, b, { c: C.mut, w: 1.2 });
    [3, 6, 12, 24, 48].forEach(function (v, j) { var x = 14 + j * 36; s += F.rect(x, b - v * k, 18, v * k, { fill: j % 2 ? C.f2 : C.f1, w: 1.2 }) + T(x + 9, b - v * k - 8, String(v), { s: 11, c: C.navy }); if (j < 4) s += T(x + 27, b - 8, '×2', { s: 9.5, c: C.or }); });
    s += T(98, 104, 'a = 3, r = 2, t₅ = 3 × 2⁴ = 48', { s: 10, b: 0, c: C.ink });
    return F.svg(196, 112, s, 'bars for the G.P. 3, 6, 12, 24, 48 drawn to scale: each bar is twice the one before, so t5 = 3 × 2 to the power 4 = 48');
  }
  // odd numbers make squares: 1 + 3 + 5 + 7 = 4²
  function figOdd() {
    var c = 16, x0 = 14, y0 = 12, s = '', i, j, cols = [C.or2, C.f2, C.ok2, C.f1];
    for (i = 0; i < 4; i++) for (j = 0; j < 4; j++) { var g = Math.max(i, j); s += F.rect(x0 + j * c, y0 + (3 - i) * c, c, c, { fill: cols[g], c: C.navy, w: 0.9 }); }
    s += T(x0 + 0.5 * c, y0 + 3.5 * c, '1', { s: 10 }) + T(x0 + 1.5 * c, y0 + 2.5 * c, '3', { s: 10 }) + T(x0 + 2.5 * c, y0 + 1.5 * c, '5', { s: 10 }) + T(x0 + 3.5 * c, y0 + 0.5 * c, '7', { s: 10 });
    s += T(134, 30, '1 + 3 + 5 + 7', { s: 11, c: C.navy }) + T(134, 50, '= 16 = 4²', { s: 11.5, c: C.or }) + T(134, 72, 'first n odd', { s: 10, b: 0, c: C.ink }) + T(134, 86, 'numbers: n²', { s: 10, b: 0, c: C.ink });
    return F.svg(196, 100, s, 'a 4 by 4 square built from L-shaped layers of 1, 3, 5 and 7 squares, so the sum of the first 4 odd numbers is 4 squared');
  }

  window.SX = {
    studio: 'tnmaths10', id: 'u2',
    map: {
      title: 'Numbers and Sequences',
      theme: 'Remainders and steady patterns',
      big: 'Euclid’s division lemma $a = bq + r$ runs through the whole first half: used again and again it gives the HCF, and its remainder is the idea behind congruence. A sequence is a function on the natural numbers: add a fixed $d$ for an A.P., multiply by a fixed $r$ for a G.P., and add the terms to get a series.',
      hub: { name: 'Euclid’s division lemma', fig: figHub(),
        f: ['$a = bq + r$, $0 \\leq r \\lt b$', '$a \\equiv r \\pmod{b}$', 'A.P. $t_{n} = a + (n - 1)d$, G.P. $t_{n} = ar^{n - 1}$'] },
      nodes: [
        { name: 'Euclid’s division algorithm', fig: figEuclid(), key: '$\\text{HCF}(a, b) = \\text{HCF}(b, r)$', note: 'The last non-zero remainder is the HCF.' },
        { name: 'Fundamental Theorem of Arithmetic', fig: figTree(), key: '$n = p_{1}^{q_{1}} \\times p_{2}^{q_{2}} \\times \\cdots \\times p_{k}^{q_{k}}$, one way only', note: 'HCF: smallest powers. LCM: largest powers.' },
        { name: 'Modular arithmetic', fig: figClock(), key: '$a \\equiv b \\pmod{n}$ when $n$ divides $a - b$', note: 'Clocks, calendars and remainders of big powers.' },
        { name: 'Sequences', key: 'a function from $\\mathbb{N}$ to $\\mathbb{R}$; $t_{n}$ is the $n$th term', note: 'A rule gives every term.' },
        { name: 'Arithmetic progression', fig: figAP(), key: '$t_{n} = a + (n - 1)d$', note: 'Three terms: $a - d, a, a + d$; $2b = a + c$.' },
        { name: 'Sum of an A.P.', fig: figSum(), key: '$S_{n} = \\frac{n}{2}[2a + (n - 1)d] = \\frac{n}{2}(a + l)$', note: 'Write the sum twice, once backwards.' },
        { name: 'Geometric progression', fig: figGP(), key: '$t_{n} = ar^{n - 1}$, $S_{n} = \\frac{a(r^{n} - 1)}{r - 1}$', note: '$S_{\\infty} = \\frac{a}{1 - r}$ only when $-1 \\lt r \\lt 1$.' },
        { name: 'Special series', fig: figOdd(), key: '$1 + 2 + \\cdots + n = \\frac{n(n + 1)}{2}$', note: 'Squares: $\\frac{n(n + 1)(2n + 1)}{6}$. Cubes: $\\left[\\frac{n(n + 1)}{2}\\right]^{2}$.' }
      ],
      links: [[1, 0, 'gives the same HCF as'], [0, 2, 'the remainder r leads to'], [3, 4, 'a fixed difference d makes'], [3, 6, 'a fixed ratio r makes'], [4, 5, 'adding the terms gives'], [5, 7, 'with $a = 1$ and $d = 1$ gives']],
      flow: { title: 'How to answer an A.P. or G.P. question', steps: ['Test the first terms: equal differences or equal ratios', 'Write $a$ and $d$, or $a$ and $r$', 'Choose the formula: $t_{n}$ or $S_{n}$', 'Substitute with brackets, then simplify', 'Check with $n = 1$ or $n = 2$; give units in word problems'] },
      numbers: [['$0 \\leq r \\lt b$', 'the remainder in Euclid’s lemma'], ['$2b = a + c$', '$a, b, c$ in A.P.'], ['$b^{2} = ac$', '$a, b, c$ in G.P.'], ['$n^{2}$', 'sum of the first $n$ odd numbers'], ['$\\frac{n(n + 1)}{2}$', 'sum of the first $n$ natural numbers']],
      connect: { before: ['Class 9: the real number system', 'Class 9: algebra'], after: ['Unit 3: Algebra', 'Class 11: sequences and series'] }
    }
  };
})();
