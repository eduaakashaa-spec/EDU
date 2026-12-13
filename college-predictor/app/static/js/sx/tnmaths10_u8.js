/* Maths Studio (TN Class 10), Unit 8 Statistics and Probability: Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   Samacheer Kalvi Class 10 Mathematics, Unit 8. Every figure is a function, so each place that shows it gets a fresh copy.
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

  // ---- figures. Number lines, bars and grids are drawn to scale from the data.
  function nline(x0, y, u, a, b, step, o) {
    o = o || {}; var s = F.line(x0 - 4, y, x0 + (b - a) * u + 4, y, { c: C.mut, w: 1.1 }), v;
    for (v = a; v <= b; v += step) s += F.line(x0 + (v - a) * u, y - 3, x0 + (v - a) * u, y + 3, { c: C.mut, w: 1 }) + (o.noNum ? '' : F.lab(x0 + (v - a) * u, y + 11, String(v), { s: 9, c: C.mut }));
    return s;
  }
  // hub: two sets with the same mean 6 and different spread
  function figHub() {
    var u = 16, x0 = 22, X = function (v) { return x0 + v * u; }, s = '';
    s += F.line(X(6), 18, X(6), 54, { c: C.or, w: 1.2, dash: 1 }) + F.line(X(6), 70, X(6), 106, { c: C.or, w: 1.2, dash: 1 }) + T(X(6), 12, 'mean 6', { s: 9.5, c: C.or });
    s += nline(x0, 50, u, 0, 12, 2) + nline(x0, 102, u, 0, 12, 2);
    [4, 5, 6, 7, 8].forEach(function (v) { s += F.line(X(6), 40, X(v), 40, { c: C.f2, w: 3 }) + F.dot(X(v), 40, C.navy, 3.6); });
    [2, 4, 6, 8, 10].forEach(function (v) { s += F.line(X(6), 92, X(v), 92, { c: C.f2, w: 3 }) + F.dot(X(v), 92, C.navy, 3.6); });
    s += T(x0 - 8, 40, 'A', { s: 11, a: 'end' }) + T(x0 - 8, 92, 'B', { s: 11, a: 'end' });
    s += T(X(12) + 10, 36, 'σ = √2', { s: 10, c: C.or, a: 'start' }) + T(X(12) + 10, 50, '≈ 1.41', { s: 10, c: C.or, a: 'start' }) + T(X(12) + 10, 88, 'σ = 2√2', { s: 10, c: C.or, a: 'start' }) + T(X(12) + 10, 102, '≈ 2.83', { s: 10, c: C.or, a: 'start' });
    return F.svg(270, 120, s, 'two data sets with the same mean 6 on number lines drawn to scale: A = 4, 5, 6, 7, 8 has standard deviation root 2, about 1.41, and B = 2, 4, 6, 8, 10 spreads twice as far, with standard deviation 2 root 2, about 2.83');
  }
  // range: 12, 17, 23, 30, 38
  function figRange() {
    var u = 5, x0 = 18, a = 10, X = function (v) { return x0 + (v - a) * u; }, s = nline(x0, 70, u, 10, 40, 10);
    [12, 17, 23, 30, 38].forEach(function (v) { s += F.dot(X(v), 60, C.navy, 3.4); });
    s += M(X(12), 47, 'S', { s: 11, c: C.navy }) + M(X(38), 47, 'L', { s: 11, c: C.navy });
    s += F.arrow(X(12), 32, X(38), 32, { both: 1, c: C.or, h: 6 }) + T((X(12) + X(38)) / 2, 22, 'R = 38 − 12 = 26', { s: 10, c: C.or });
    return F.svg(186, 88, s, 'the data 12, 17, 23, 30 and 38 on a number line drawn to scale: the smallest value S = 12 and the largest L = 38 give the range R = 26');
  }
  // deviations from the mean for 3, 5, 6, 7, 9 (mean 6)
  function figDev() {
    var u = 18, x0 = 18, a = 2, X = function (v) { return x0 + (v - a) * u; }, s = nline(x0, 86, u, 2, 10, 1);
    s += F.line(X(6), 12, X(6), 86, { c: C.or, w: 1.2, dash: 1 });
    [[3, 20, '−3'], [5, 38, '−1'], [7, 38, '+1'], [9, 20, '+3']].forEach(function (d) { s += F.arrow(X(6), d[1], X(d[0]), d[1], { c: C.navy, h: 5, w: 1.3 }) + M((X(6) + X(d[0])) / 2, d[1] - 7, d[2], { s: 10, c: C.navy }); });
    [3, 5, 6, 7, 9].forEach(function (v) { s += F.dot(X(v), 76, C.navy, 3.4); });
    s += T(X(6) + 5, 58, 'd = 0', { s: 9.5, c: C.or, a: 'start' }) + T(x0 + 76, 112, 'Σd = 0,  Σd² = 20', { s: 10, c: C.or });
    return F.svg(186, 120, s, 'the data 3, 5, 6, 7 and 9 with mean 6, drawn to scale: the deviations from the mean are minus 3, minus 1, 0, plus 1 and plus 3, which add up to 0, while their squares add up to 20');
  }
  // grouped data: classes 0 to 50, frequencies 3, 5, 8, 5, 3; mean 25, σ ≈ 11.9
  function figGroup() {
    var u = 3, k = 8, x0 = 16, by = 92, X = function (v) { return x0 + v * u; }, f = [3, 5, 8, 5, 3], s = '';
    f.forEach(function (n, i) { s += F.rect(X(10 * i), by - n * k, 10 * u, n * k, { fill: C.f1, w: 1.2 }) + T(X(10 * i + 5), by - n * k - 7, String(n), { s: 9.5, c: C.ink, b: 0 }) + F.dot(X(10 * i + 5), by - n * k, C.navy, 2.4); });
    s += nline(x0, by, u, 0, 50, 10);
    s += F.line(X(25), by, X(25), by - 8 * k, { c: C.or, w: 1.2, dash: 1 }) + F.line(X(25), 15, X(25), 5, { c: C.or, w: 1.2 }) + F.arrow(X(25), 10, X(25 + 11.9), 10, { c: C.or, h: 5, w: 1.2 }) + F.arrow(X(25), 10, X(25 - 11.9), 10, { c: C.or, h: 5, w: 1.2 });
    s += T(200, 40, 'mid-values', { s: 9.5, b: 0, c: C.ink }) + T(200, 54, '5, 15, ..., 45', { s: 9.5, b: 0, c: C.ink }) + T(200, 72, 'x̄ = 25', { s: 10, c: C.or }) + T(200, 88, 'σ ≈ 11.9', { s: 10, c: C.or });
    return F.svg(238, 110, s, 'a histogram of classes 0 to 50 with frequencies 3, 5, 8, 5 and 3 drawn to scale, with a dot at each mid-value: the mean is 25 and the standard deviation about 11.9, shown by arrows each way from the mean');
  }
  // coefficient of variation: A mean 50, σ 10; B mean 40, σ 6
  function figCV() {
    var u = 3, x0 = 14, a = 20, X = function (v) { return x0 + (v - a) * u; }, s = nline(x0, 96, u, 20, 70, 10);
    s += F.rect(X(40), 28, 20 * u, 14, { fill: C.f2, w: 1.2 }) + F.line(X(50), 24, X(50), 46, { c: C.navy, w: 2 }) + T(X(40) - 6, 35, 'A', { s: 11, a: 'end' });
    s += F.rect(X(34), 62, 12 * u, 14, { fill: C.or2, c: C.or, w: 1.2 }) + F.line(X(40), 58, X(40), 80, { c: C.or, w: 2 }) + T(X(34) - 6, 69, 'B', { s: 11, a: 'end', c: C.or });
    s += T(X(70) + 8, 29, 'x̄ 50, σ 10', { s: 9.5, b: 0, c: C.ink, a: 'start' }) + T(X(70) + 8, 43, 'C.V = 20%', { s: 10, c: C.navy, a: 'start' }) + T(X(70) + 8, 63, 'x̄ 40, σ 6', { s: 9.5, b: 0, c: C.ink, a: 'start' }) + T(X(70) + 8, 77, 'C.V = 15%', { s: 10, c: C.or, a: 'start' });
    return F.svg(236, 112, s, 'scores of two batsmen drawn to scale as mean plus or minus one standard deviation: A has mean 50 and standard deviation 10, so C.V = 20 percent; B has mean 40 and standard deviation 6, so C.V = 15 percent and B is more consistent');
  }
  // tree diagram for tossing two coins
  function figTree() {
    var R = [14, 60], H = [64, 32], Tl = [64, 88], s = '', out = [['HH', 18, 1], ['HT', 46, 1], ['TH', 74, 1], ['TT', 102, 0]];
    s += seg(R, at(R, H, 0.82), { c: C.navy, w: 1.3 }) + seg(R, at(R, Tl, 0.82), { c: C.navy, w: 1.3 });
    out.forEach(function (o, i) { var p = i < 2 ? H : Tl; s += seg([p[0] + 8, p[1]], [110, o[1]], { c: C.navy, w: 1.3 }) + T(118, o[1], o[0].charAt(1), { s: 10.5, c: C.navy }) + T(150, o[1], o[0], { s: 10.5, c: o[2] ? C.or : C.mut }); });
    s += F.dot(R[0], R[1], C.navy, 3) + T(H[0], H[1], 'H', { s: 10.5, c: C.navy }) + T(Tl[0], Tl[1], 'T', { s: 10.5, c: C.navy });
    s += T(40, 8, '1st coin', { s: 9, b: 0, c: C.mut }) + T(118, 6, '2nd', { s: 9, b: 0, c: C.mut });
    s += T(196, 52, 'at least', { s: 9.5, b: 0, c: C.ink }) + T(196, 66, 'one head', { s: 9.5, b: 0, c: C.ink }) + T(196, 82, 'P = 3/4', { s: 10.5, c: C.or });
    return F.svg(232, 112, s, 'a tree diagram for tossing two coins: four equally likely outcomes HH, HT, TH and TT; three of them have at least one head, so the probability is 3/4');
  }
  // two dice: 36 outcomes, sum 9 in 4 cells
  function figDice() {
    var c = 14, x0 = 30, y0 = 18, s = '', i, j;
    for (i = 1; i <= 6; i++) for (j = 1; j <= 6; j++) {
      var hit = i + j === 9;
      s += F.rect(x0 + (j - 1) * c, y0 + (i - 1) * c, c, c, { fill: hit ? C.or2 : C.paper, c: hit ? C.or : C.f2, w: hit ? 1.4 : 1 });
      if (hit) s += T(x0 + (j - 0.5) * c, y0 + (i - 0.5) * c + 0.5, '9', { s: 9, c: C.or });
    }
    for (i = 1; i <= 6; i++) s += T(x0 + (i - 0.5) * c, y0 - 7, String(i), { s: 9, b: 0, c: C.mut }) + T(x0 - 7, y0 + (i - 0.5) * c, String(i), { s: 9, b: 0, c: C.mut });
    s += F.rect(x0, y0, 6 * c, 6 * c, { c: C.navy, w: 1.3 });
    s += T(160, 40, 'n(S) = 36', { s: 10, c: C.navy }) + T(160, 58, 'sum 9: 4 ways', { s: 9.5, b: 0, c: C.ink }) + T(160, 76, 'P = 4/36 = 1/9', { s: 10, c: C.or });
    return F.svg(214, 110, s, 'the 36 outcomes of throwing two dice as a 6 by 6 grid: the four cells with sum 9, (3, 6), (4, 5), (5, 4) and (6, 3), lie on one slanting line, so the probability of sum 9 is 4/36 = 1/9');
  }
  // addition theorem with a pack of cards: K = king, R = red card
  function figVenn() {
    var s = F.rect(8, 8, 176, 92, { fill: C.paper, c: C.mut, w: 1.1 });
    s += F.circ(66, 54, 30, { fill: C.f1, c: C.navy }) + F.circ(122, 54, 40, { fill: C.or2, c: C.or }) + F.path('M' + P2() + ' Z', { fill: C.f2, c: C.navy, w: 1.2 });
    s += T(58, 54, '2', { s: 11, c: C.navy }) + T(89, 54, '2', { s: 11, c: C.navy }) + T(132, 54, '24', { s: 11, c: C.or }) + T(24, 90, '24', { s: 10, c: C.mut });
    s += T(50, 18, 'kings', { s: 9.5, c: C.navy }) + T(178, 22, 'red', { s: 9.5, c: C.or, a: 'end' });
    s += T(96, 114, 'P(king or red) = 28/52 = 7/13', { s: 9.5, c: C.or });
    return F.svg(192, 122, s, 'a Venn diagram for a pack of 52 cards: 4 kings and 26 red cards, with 2 red kings in the overlap, 2 black kings, 24 red cards that are not kings and 24 other cards, so P(king or red) = 28/52 = 7/13');
  }
  // the lens where the two Venn circles meet, from their intersection points
  function P2() {
    var x1 = 66, x2 = 122, r1_ = 30, r2 = 40, d = x2 - x1, a = (d * d + r1_ * r1_ - r2 * r2) / (2 * d), h = Math.sqrt(r1_ * r1_ - a * a), xm = x1 + a;
    return r1(xm) + ' ' + r1(54 - h) + ' A' + r2 + ' ' + r2 + ' 0 0 0 ' + r1(xm) + ' ' + r1(54 + h) + ' A' + r1_ + ' ' + r1_ + ' 0 0 0 ' + r1(xm) + ' ' + r1(54 - h);
  }

  window.SX = {
    studio: 'tnmaths10', id: 'u8',
    map: {
      title: 'Statistics and Probability',
      theme: 'How spread out, how likely',
      big: 'Statistics in this unit asks how far data spread around their mean: range, variance, standard deviation and coefficient of variation. A smaller C.V means steadier data. Probability asks how likely an event is: count the outcomes that favour it, divide by all outcomes, and get a number from 0 to 1.',
      hub: { name: 'Spread around the mean', fig: figHub(),
        f: ['$\\sigma = \\sqrt{\\dfrac{\\sum (x_{i} - \\bar{x})^{2}}{n}}$', '$C.V = \\dfrac{\\sigma}{\\bar{x}} \\times 100\\%$', '$P(E) = \\dfrac{n(E)}{n(S)}$'] },
      nodes: [
        { name: 'Range', fig: figRange(), key: '$R = L - S$', note: 'Coefficient of range $= \\frac{L - S}{L + S}$; here $\\frac{26}{50} = 0.52$.' },
        { name: 'Deviations from the mean', fig: figDev(), key: '$\\sum (x_{i} - \\bar{x}) = 0$', note: 'Squaring stops the signs cancelling: $\\sigma^{2} = \\frac{20}{5} = 4$, so $\\sigma = 2$.' },
        { name: 'Variance and standard deviation', key: '$\\sigma = \\sqrt{\\text{variance}}$', note: 'Raw data: direct, mean, assumed mean or step deviation method.' },
        { name: 'Grouped data', fig: figGroup(), key: '$\\sigma = \\sqrt{\\dfrac{\\sum f_{i}d_{i}^{2}}{N}}$, $d_{i} = x_{i} - \\bar{x}$', note: 'Use the mid-value of each class as $x_{i}$.' },
        { name: 'Coefficient of variation', fig: figCV(), key: '$C.V = \\frac{\\sigma}{\\bar{x}} \\times 100\\%$', note: 'Lower C.V means more consistent, even when $\\sigma$ looks larger.' },
        { name: 'Sample space and events', fig: figTree(), key: '$0 \\le P(E) \\le 1$', note: '$P(\\overline{E}) = 1 - P(E)$; a tree diagram lists every outcome.' },
        { name: 'Two dice', fig: figDice(), key: '$n(S) = 6 \\times 6 = 36$', note: 'Equal sums lie on slanting lines of the grid.' },
        { name: 'Addition theorem', fig: figVenn(), key: '$P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$', note: 'Mutually exclusive events have $P(A \\cap B) = 0$.' }
      ],
      links: [[0, 1, 'a finer measure than the range uses'], [1, 2, 'squared and averaged, they give'], [2, 3, 'with frequencies and mid-values becomes'], [2, 4, 'divided by the mean gives'], [5, 6, 'one of the largest sample spaces is'], [5, 7, 'events joined by or and and use the']],
      flow: { title: 'How to find a standard deviation', steps: ['Find the mean, or choose an assumed mean $A$', 'Write each deviation $d_{i}$; for step deviation, divide by the class width $c$', 'Square each deviation, multiply by $f_{i}$ if the data are grouped, and add', 'Divide by $n$ or $N$; with an assumed mean, subtract the square of the mean deviation', 'Take the square root, and multiply by $c$ if you divided by it'] },
      numbers: [['$0$ to $1$', 'every probability lies here'], ['$36$', 'outcomes when two dice are thrown'], ['$52$', 'cards in a pack: $26$ red and $26$ black'], ['$\\sqrt{\\dfrac{n^{2} - 1}{12}}$', 'standard deviation of $1, 2, 3, \\dots, n$'], ['$0$', 'sum of the deviations from the mean, for any data']],
      connect: { before: ['Class 9: mean, median and mode', 'Class 9: probability from experiments'], after: ['Class 11: conditional probability', 'Class 12: probability distributions'] }
    }
  };
})();
