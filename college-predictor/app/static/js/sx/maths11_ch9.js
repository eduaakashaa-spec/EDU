/* Maths Studio (Class 11), Chapter 9 Straight Lines: Quick sheet, Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   Every graph is drawn with equal units on the two axes, so slopes, right angles and the angles between lines are true. */
(function () {
  var F = window.SX_FIG, C = F.C;
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function M(x, y, t, o) { return F.mlab(x, y, t, o); }
  // graph(o, body): axes with equal units, o.u pixels per unit; o.x, o.y ranges; o.m margins [l, r, t, b]; o.xt, o.yt ticks [[v, 'label']]
  // body(g): g.X, g.Y map data to svg; g.ln(a, b, c, [x0, x1], opts) draws the line ax + by + c = 0 clipped to the box; g.pt(x, y, col); g.seg(x1, y1, x2, y2, opts)
  function graph(o, body) {
    var m = o.m || [18, 14, 14, 16], x0 = o.x[0], x1 = o.x[1], y0 = o.y[0], y1 = o.y[1], u = o.u, bw = (x1 - x0) * u, bh = (y1 - y0) * u, bx = m[0], by = m[2];
    var w = bw + m[0] + m[1], h = bh + m[2] + m[3];
    var g = { X: function (x) { return bx + (x - x0) * u; }, Y: function (y) { return by + (y1 - y) * u; } };
    g.seg = function (xa, ya, xb, yb, q) { q = q || {}; return F.line(g.X(xa), g.Y(ya), g.X(xb), g.Y(yb), { c: q.c || C.or, w: q.w || 2, dash: q.dash }); };
    g.ln = function (a, b, c, q) {   // clip ax + by + c = 0 to the data box
      q = q || {}; var P = [], xs = q.xr || [x0, x1], ys = [y0, y1];
      if (Math.abs(b) > 1e-9) xs.forEach(function (x) { var y = -(a * x + c) / b; if (y >= y0 - 1e-9 && y <= y1 + 1e-9) P.push([x, y]); });
      if (Math.abs(a) > 1e-9) ys.forEach(function (y) { var x = -(b * y + c) / a; if (x >= xs[0] - 1e-9 && x <= xs[1] + 1e-9) P.push([x, y]); });
      P.sort(function (p, r) { return p[0] - r[0] || p[1] - r[1]; });
      if (P.length < 2) return '';
      return g.seg(P[0][0], P[0][1], P[P.length - 1][0], P[P.length - 1][1], q);
    };
    g.pt = function (x, y, c, r) { return F.dot(g.X(x), g.Y(y), c || C.or, r || 3.2); };
    g.right = function (x, y, d1, d2, sz) {   // right-angle mark at (x, y) between data directions d1 and d2 (unit vectors)
      sz = sz || 7; var px = g.X(x), py = g.Y(y), ax = d1[0] * sz, ay = -d1[1] * sz, cx = d2[0] * sz, cy = -d2[1] * sz;
      return '<path d="M' + (px + ax).toFixed(1) + ' ' + (py + ay).toFixed(1) + ' L' + (px + ax + cx).toFixed(1) + ' ' + (py + ay + cy).toFixed(1) + ' L' + (px + cx).toFixed(1) + ' ' + (py + cy).toFixed(1) + '" fill="none" stroke="' + C.mut + '" stroke-width="1"/>';
    };
    var ya = g.Y(Math.max(y0, Math.min(y1, 0))), xa = g.X(Math.max(x0, Math.min(x1, 0))), s = '';
    s += F.line(bx - 4, ya, bx + bw + 3, ya, { c: C.mut, w: 1.1 }) + F.line(xa, by + bh + 4, xa, by - 3, { c: C.mut, w: 1.1 });
    s += '<path d="M' + (bx + bw + 9) + ' ' + ya + ' l-7 -3.5 v7 z M' + xa + ' ' + (by - 9) + ' l-3.5 7 h7 z" fill="' + C.mut + '"/>';
    (o.xt || []).forEach(function (t) { var x = g.X(t[0]); s += F.line(x, ya - 2.5, x, ya + 2.5, { c: C.mut, w: 1 }) + (t[1] ? F.lab(x, ya + (t[2] || 9), t[1], { s: 9, c: C.mut }) : ''); });
    (o.yt || []).forEach(function (t) { var y = g.Y(t[0]); s += F.line(xa - 2.5, y, xa + 2.5, y, { c: C.mut, w: 1 }) + (t[1] ? F.lab(xa + (t[2] || -5), y, t[1], { s: 9, c: C.mut, a: (t[2] || -5) < 0 ? 'end' : 'start' }) : ''); });
    s += F.lab(bx + bw + 6, ya - 9, 'x', { s: 10, c: C.mut, it: 1, a: 'end' }) + F.lab(xa + 7, by - 4, 'y', { s: 10, c: C.mut, it: 1, a: 'start' });
    return F.svg(w, h, s + body(g), o.label);
  }
  function deg(r) { return r * 180 / Math.PI; }

  // ---- figures
  function figSection() {
    return graph({ u: 11, x: [-1, 6], y: [-3, 8], m: [16, 66, 12, 12], label: 'the segment from A(1, −2) to B(4, 7), drawn to scale, with P(2, 1) one third of the way along: it divides AB internally in the ratio 1 : 2' }, function (g) {
      var s = g.seg(1, -2, 4, 7, { c: C.navy, w: 1.8 }) + g.pt(1, -2, C.navy) + g.pt(4, 7, C.navy) + g.pt(2, 1, C.or, 4);
      s += T(g.X(1) + 7, g.Y(-2) + 3, 'A(1, −2)', { s: 9.5, a: 'start' }) + T(g.X(4) + 7, g.Y(7), 'B(4, 7)', { s: 9.5, a: 'start' }) + T(g.X(2) + 8, g.Y(1), 'P(2, 1)', { s: 9.5, c: C.or, a: 'start' });
      return s + M(g.X(6.4), g.Y(4.6), 'AP : PB', { s: 10, c: C.navy }) + M(g.X(6.4), g.Y(3.3), '= 1 : 2', { s: 10 });
    });
  }
  function figArea() {
    return graph({ u: 16, x: [-0.6, 5.4], y: [-0.6, 6], m: [16, 84, 12, 12], xt: [[1, '1'], [2, '2'], [4, '4']], yt: [[1, '1'], [2, '2'], [5, '5']], label: 'the triangle with vertices (1, 1), (4, 2) and (2, 5), drawn to scale; its area is 11 over 2 square units' }, function (g) {
      var s = F.poly([[g.X(1), g.Y(1)], [g.X(4), g.Y(2)], [g.X(2), g.Y(5)]], { fill: C.or2, c: C.or, w: 1.6 });
      s += g.pt(1, 1, C.navy) + g.pt(4, 2, C.navy) + g.pt(2, 5, C.navy);
      var tx = g.X(5.4) + 14;
      return s + T(tx, g.Y(4.6), 'area', { s: 10, b: 0, c: C.ink, a: 'start' }) + T(tx, g.Y(3.7), '= 11/2', { s: 10.5, c: C.or, a: 'start' }) + T(tx, g.Y(2.2), 'zero area:', { s: 9.5, b: 0, c: C.ink, a: 'start' }) + T(tx, g.Y(1.4), 'collinear', { s: 9.5, b: 0, c: C.ink, a: 'start' });
    });
  }
  function figSlope(big) {
    return graph({ u: big ? 24 : 22, x: [-2.4, 4.8], y: [-0.8, 3.8], m: [18, 14, 14, 26], label: 'a line of slope 3/4 drawn to scale: run 4, rise 3, inclination theta about 37 degrees measured anticlockwise from the positive x-axis' }, function (g) {
      var s = g.ln(3, -4, 6, { c: C.or, w: 2.2 });  // 3x − 4y + 6 = 0, crosses the x-axis at −2
      s += g.seg(-1, 0.75, 3, 0.75, { c: C.navy, w: 1.2, dash: 1 }) + g.seg(3, 0.75, 3, 3.75, { c: C.navy, w: 1.2, dash: 1 });
      s += F.angle(g.X(-2), g.Y(0), 22, 0, deg(Math.atan(0.75)), 'θ');
      s += M(g.X(1), g.Y(0.75) + 11, 'run 4', { s: 10.5, c: C.navy }) + M(g.X(3) + 6, g.Y(2.25), 'rise 3', { s: 10.5, c: C.navy, a: 'start' });
      return s + T(g.X(1.2), g.Y(-0.8) + 20, 'm = tan θ = 3/4', { s: 10.5, c: C.or });
    });
  }
  function figSigns() {
    return graph({ u: 22, x: [-2, 2], y: [-2, 2.2], m: [14, 106, 12, 12], label: 'four lines drawn to scale with a key: an uphill line with positive slope, a downhill line with negative slope, a horizontal line with slope 0 and a vertical line whose slope is not defined' }, function (g) {
      var s = g.ln(0.8, -1, 0, { c: C.ok, w: 2 }) + g.ln(1.25, 1, 0, { c: C.bad, w: 2 }) + g.ln(0, 1, -1.5, { c: C.navy, w: 2 }) + g.ln(1, 0, -1.4, { c: C.vio, w: 2 });
      var kx = g.X(2) + 16, rows = [[C.ok, 'm positive'], [C.bad, 'm negative'], [C.navy, 'm = 0'], [C.vio, 'not defined']];
      rows.forEach(function (r, k) { var y = 22 + k * 20; s += F.line(kx, y, kx + 14, y, { c: r[0], w: 2.4 }) + T(kx + 19, y + 3.5, r[1], { s: 10, c: r[0], a: 'start' }); });
      return s;
    });
  }
  function figParPerp(big) {
    return graph({ u: big ? 24 : 22, x: [-2.2, 3.4], y: [-1.8, 3.2], m: [14, 14, 26, 24], label: 'two parallel lines of slope 1/2 and a line of slope −2 crossing them at right angles, drawn with equal scales' }, function (g) {
      var s = g.ln(1, -2, 2, { c: C.navy, w: 2 }) + g.ln(1, -2, -2, { c: C.navy, w: 2 }) + g.ln(2, 1, -2, { c: C.or, w: 2 });
      // 2x + y = 2 meets x − 2y + 2 = 0 at (0.4, 1.2) and x − 2y − 2 = 0 at (1.2, −0.4)
      s += g.right(0.4, 1.2, [2 / Math.sqrt(5), 1 / Math.sqrt(5)], [1 / Math.sqrt(5), -2 / Math.sqrt(5)]) + g.right(1.2, -0.4, [2 / Math.sqrt(5), 1 / Math.sqrt(5)], [-1 / Math.sqrt(5), 2 / Math.sqrt(5)]);
      var W = g.X(3.4) + 14, B = g.Y(-1.8) + 17;
      s += T(8, 12, 'parallel: m₁ = m₂ = 1/2', { s: 10, a: 'start' }) + T(8, B, 'm = −2', { s: 10, c: C.or, a: 'start' });
      return s + T(W - 8, B, '(1/2)(−2) = −1', { s: 9.5, b: 0, c: C.ink, a: 'end' });
    });
  }
  function figAngle(big) {
    return graph({ u: big ? 26 : 24, x: [-0.6, 2.6], y: [-0.8, 3.4], m: [14, 76, 12, 12], label: 'the lines y = 2x and y = −3x + 5, drawn to scale, meet at (1, 2); the acute angle between them is 45 degrees and the obtuse angle is 135 degrees' }, function (g) {
      var s = g.ln(2, -1, 0, { c: C.navy, w: 2 }) + g.ln(3, 1, -5, { c: C.or, w: 2 }) + g.pt(1, 2, C.ink, 2.8);
      s += F.angle(g.X(1), g.Y(2), 20, deg(Math.atan(2)), 180 - deg(Math.atan(3)), '45°', { c: C.ok });
      s += T(g.X(0.12), g.Y(-0.55), 'm₁ = 2', { s: 10, a: 'start' }) + T(g.X(1.97), g.Y(-0.45), 'm₂ = −3', { s: 10, c: C.or, a: 'start' });
      return s + T(g.X(2.75), g.Y(2.3), 'tan θ', { s: 10, b: 0, c: C.ink, a: 'start' }) + T(g.X(2.75), g.Y(1.6), '= |−5 ÷ −5|', { s: 9.5, b: 0, c: C.ink, a: 'start' }) + T(g.X(2.75), g.Y(0.9), '= 1', { s: 10, c: C.ok, a: 'start' });
    });
  }
  function figAxesLines() {
    return graph({ u: 20, x: [-2.4, 3.6], y: [-1.6, 3.4], m: [14, 14, 12, 12], xt: [[2, '']], yt: [[1.5, '']], label: 'the horizontal line y = 1.5 and the vertical line x = 2, drawn on equal axes' }, function (g) {
      var s = g.ln(0, 1, -1.5, { c: C.navy, w: 2 }) + g.ln(1, 0, -2, { c: C.or, w: 2 });
      return s + T(g.X(-2.3), g.Y(1.5) - 9, 'y = b: slope 0', { s: 10, a: 'start' }) + T(g.X(2.12), g.Y(-1.25), 'x = a', { s: 10, c: C.or, a: 'start' }) + T(g.X(2.12), g.Y(2.95), 'no slope', { s: 9.5, b: 0, c: C.ink, a: 'start' });
    });
  }
  function figTwoPt(big) {
    return graph({ u: big ? 17 : 16, x: [-1.4, 4.2], y: [-4.6, 6.4], m: [14, 96, 12, 12], label: 'the line through (1, −1) and (3, 5), drawn to scale, with slope 6 over 2 = 3; its equation is 3x − y − 4 = 0' }, function (g) {
      var s = g.ln(3, -1, -4, { c: C.or, w: 2 }) + g.seg(1, -1, 3, -1, { c: C.navy, w: 1.1, dash: 1 }) + g.seg(3, -1, 3, 5, { c: C.navy, w: 1.1, dash: 1 });
      s += g.pt(1, -1, C.navy) + g.pt(3, 5, C.navy) + T(g.X(1) + 8, g.Y(-1) + 13, '(1, −1)', { s: 9.5, a: 'start' }) + T(g.X(3) - 6, g.Y(5) - 2, '(3, 5)', { s: 9.5, a: 'end' });
      s += M(g.X(2.1), g.Y(-1) - 6, '2', { s: 10.5, c: C.navy }) + M(g.X(3) + 8, g.Y(2), '6', { s: 10.5, c: C.navy, a: 'start' });
      return s + T(g.X(4.2) + 12, g.Y(3), 'm = 6/2 = 3', { s: 10, c: C.or, a: 'start' }) + T(g.X(4.2) + 12, g.Y(2), '3x − y − 4 = 0', { s: 9.5, b: 0, c: C.ink, a: 'start' });
    });
  }
  function figSlopeInt() {
    return graph({ u: 20, x: [-4.6, 3.4], y: [-0.8, 4.2], m: [14, 14, 12, 12], label: 'the line y = x/2 + 2, drawn to scale: it crosses the y-axis at c = 2 and rises 1 for every 2 across' }, function (g) {
      var s = g.ln(0.5, -1, 2, { c: C.or, w: 2 }) + g.pt(0, 2, C.navy, 3.6) + g.seg(0, 2, 2, 2, { c: C.navy, w: 1.1, dash: 1 }) + g.seg(2, 2, 2, 3, { c: C.navy, w: 1.1, dash: 1 });
      s += T(g.X(0) - 7, g.Y(2) + 3, 'c = 2', { s: 10, a: 'end' }) + M(g.X(1), g.Y(2) + 10, '2', { s: 10, c: C.navy }) + M(g.X(2) + 7, g.Y(2.5), '1', { s: 10, c: C.navy, a: 'start' });
      return s + T(g.X(-4.4), g.Y(3.6), 'y = mx + c', { s: 10.5, c: C.or, a: 'start' }) + T(g.X(-4.4), g.Y(2.9), 'm = 1/2', { s: 10, b: 0, c: C.ink, a: 'start' });
    });
  }
  function figIntercept(big) {
    return graph({ u: big ? 26 : 24, x: [-1.2, 4.2], y: [-2.8, 1.6], m: [14, 14, 30, 12], label: 'the line x/3 + y/(−2) = 1, drawn to scale, crossing the x-axis at (3, 0) and the y-axis at (0, −2); the triangle it cuts off with the axes has area 3' }, function (g) {
      var s = F.poly([[g.X(0), g.Y(0)], [g.X(3), g.Y(0)], [g.X(0), g.Y(-2)]], { fill: C.or2, c: 'none', w: 0 }) + g.ln(2, -3, -6, { c: C.or, w: 2 });
      s += g.pt(3, 0, C.navy) + g.pt(0, -2, C.navy) + T(g.X(3), g.Y(0) - 10, '(3, 0)', { s: 9.5 }) + T(g.X(0) + 7, g.Y(-2) + 4, '(0, −2)', { s: 9.5, a: 'start' });
      return s + T(8, 13, 'x/3 + y/(−2) = 1', { s: 10.5, c: C.or, a: 'start' }) + T(g.X(1.9), g.Y(-2.45), 'area = 3', { s: 9.5, b: 0, c: C.ink, a: 'start' });
    });
  }
  function figDistLine(big) {
    return graph({ u: big ? 22 : 20, x: [-0.6, 5.6], y: [-0.6, 4.8], m: [14, 14, 12, 12], label: 'the point (4, 4) and the line 3x + 4y − 12 = 0, drawn to scale; the perpendicular from the point meets the line at (2.08, 1.44) and has length 16/5' }, function (g) {
      var s = g.ln(3, 4, -12, { c: C.navy, w: 2 }) + g.seg(4, 4, 2.08, 1.44, { c: C.or, w: 2 }) + g.pt(4, 4, C.or, 3.6) + g.pt(2.08, 1.44, C.navy, 2.6);
      s += g.right(2.08, 1.44, [0.6, 0.8], [0.8, -0.6]);
      s += T(g.X(4) + 7, g.Y(4) + 1, '(4, 4)', { s: 9.5, a: 'start', c: C.or }) + M(g.X(3.35), g.Y(2.55), 'd', { s: 12 });
      return s + T(g.X(0.3), g.Y(4.45), '3x + 4y − 12 = 0', { s: 9.5, a: 'start' }) + T(g.X(5.5), g.Y(1.1), 'd = 16/5', { s: 10.5, c: C.or, a: 'end' });
    });
  }
  function figParDist() {
    return graph({ u: 15, x: [-4.4, 3.2], y: [-4.4, 3.6], m: [14, 14, 42, 22], label: 'the parallel lines 3x + 4y − 2.5 = 0 (which is 6x + 8y − 5 = 0 halved) and 3x + 4y + 10 = 0, drawn to scale, with the common perpendicular between them of length 2.5' }, function (g) {
      var s = g.ln(3, 4, -2.5, { c: C.navy, w: 2 }) + g.ln(3, 4, 10, { c: C.navy, w: 2 }) + g.seg(-2, -1, -0.5, 1, { c: C.or, w: 2 }) + g.right(-2, -1, [0.6, 0.8], [0.8, -0.6], 6);
      s += T(8, 11, 'A: 3x + 4y − 2.5 = 0', { s: 9, a: 'start' }) + T(8, 24, 'B: 3x + 4y + 10 = 0', { s: 9, a: 'start' });
      s += T(g.X(-3) + 5, g.Y(2.875) - 7, 'A', { s: 10, a: 'start' }) + T(g.X(1) - 4, g.Y(-3.25) + 14, 'B', { s: 10, a: 'end' });
      return s + M(g.X(-1.55), g.Y(0.15), 'd', { s: 12, a: 'end' }) + T(g.X(-0.4), g.Y(-4.4) + 16, 'd = 12.5/5 = 5/2', { s: 9.5, c: C.or });
    });
  }
  function figNormal() {
    var r3 = Math.sqrt(3), fx = 2 * r3, fy = 2;
    return graph({ u: 13, x: [-0.8, 9.2], y: [-0.8, 8.6], m: [14, 14, 32, 22], label: 'the line root 3 x + y = 8, drawn to scale, with the perpendicular from the origin of length p = 4 at angle omega = 30 degrees to the x-axis' }, function (g) {
      var s = g.ln(r3, 1, -8, { c: C.navy, w: 2 }) + g.seg(0, 0, fx, fy, { c: C.or, w: 2 }) + g.right(fx, fy, [-r3 / 2, -0.5], [-0.5, r3 / 2]);
      s += F.angle(g.X(0), g.Y(0), 20, 0, 30, 'ω');
      s += M(g.X(fx / 2) - 3, g.Y(fy / 2) - 8, 'p', { s: 11, a: 'end' });
      return s + T(g.X(4.2), 12, 'x cos ω + y sin ω = p', { s: 10 }) + T(g.X(4.2), g.Y(-0.8) + 16, '√3x + y = 8: p = 4, ω = 30°', { s: 9.5, b: 0, c: C.ink });
    });
  }
  function figCollinear() {
    return graph({ u: 15, x: [-0.6, 9.8], y: [-1.6, 5.8], m: [14, 14, 12, 12], label: 'the points A(1, −1), B(5, 2) and C(9, 5) lie on one straight line of slope 3/4' }, function (g) {
      var s = g.ln(3, -4, -7, { c: C.f3, w: 1.4, dash: 1 }) + g.pt(1, -1, C.navy) + g.pt(5, 2, C.navy) + g.pt(9, 5, C.navy);
      s += T(g.X(1) + 6, g.Y(-1) + 9, 'A', { s: 10 }) + T(g.X(5) + 6, g.Y(2) + 9, 'B', { s: 10 }) + T(g.X(9) - 2, g.Y(5) + 11, 'C', { s: 10 });
      return s + T(g.X(0.4), g.Y(5.2), 'slope AB = slope BC = 3/4', { s: 9.5, c: C.or, a: 'start' }) + T(g.X(0.4), g.Y(4.2), 'area of ABC = 0', { s: 9.5, b: 0, c: C.ink, a: 'start' });
    });
  }

  window.SX = {
    studio: 'maths11', id: 'ch9',

    sheet: {
      title: 'Straight Lines',
      sub: 'Slope, the angle between lines, every form of the equation of a line, and distances, on one page. Graphs are drawn with equal scales.',
      parts: [
        { name: 'Recall and slope', panels: [
          { name: 'Distance and section formula', fig: figSection(), f: ['$PQ = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$', '$m : n$ internally: $\\left(\\dfrac{mx_2 + nx_1}{m + n}, \\dfrac{my_2 + ny_1}{m + n}\\right)$'],
            pts: ['$m$ goes with the far point $B$', 'Join of $(1, -2)$ and $(4, 7)$ in $1 : 2$: $(2, 1)$'] },
          { name: 'Area and collinearity', fig: figArea(), f: ['$\\Delta = \\dfrac12\\left|x_1(y_2 - y_3) + x_2(y_3 - y_1) + x_3(y_1 - y_2)\\right|$'],
            pts: ['$\\Delta = 0$ exactly when the three points are collinear', '$(1, 1), (4, 2), (2, 5)$: $\\Delta = \\dfrac{11}{2}$'] },
          { name: 'Slope', fig: figSlope(), f: ['$m = \\tan\\theta$, $\\;0^\\circ \\le \\theta \\lt 180^\\circ$, $\\theta \\ne 90^\\circ$', '$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$, $\\;x_1 \\ne x_2$'],
            pts: ['Horizontal: $m = 0$. Vertical: slope not defined', 'Uphill: $m \\gt 0$, $\\theta$ acute. Downhill: $m \\lt 0$, $\\theta$ obtuse'] },
          { name: 'Parallel and perpendicular', fig: figParPerp(), f: ['parallel: $m_1 = m_2$', 'perpendicular: $m_1 m_2 = -1$'],
            pts: ['Rules for lines that are not vertical', 'Collinear points (enrichment): $m_{AB} = m_{BC}$ (common point $B$)'] },
          { name: 'Angle between two lines', fig: figAngle(), f: ['$\\tan\\theta = \\left|\\dfrac{m_2 - m_1}{1 + m_1 m_2}\\right|$, $\\;1 + m_1 m_2 \\ne 0$'],
            pts: ['The modulus gives the acute angle; the obtuse one is $180^\\circ - \\theta$', 'Slopes 2 and $-3$: $\\tan\\theta = 1$, $\\theta = 45^\\circ$'] }
        ] },
        { name: 'Equations of a line', panels: [
          { name: 'Lines parallel to the axes', fig: figAxesLines(), f: ['$y = b$ (horizontal), $\\;x = a$ (vertical)'],
            pts: ['The x-axis is $y = 0$; the y-axis is $x = 0$'] },
          { name: 'Point-slope and two-point form', fig: figTwoPt(), f: ['$y - y_0 = m(x - x_0)$', '$y - y_1 = \\dfrac{y_2 - y_1}{x_2 - x_1}(x - x_1)$'],
            pts: ['Through $(-2, 3)$, slope $-4$: $4x + y + 5 = 0$', 'Same $x$ for both points: the line is $x = x_1$'] },
          { name: 'Slope-intercept form', fig: figSlopeInt(), f: ['$y = mx + c$', 'slope $m$ and x-intercept $d$: $y = m(x - d)$'],
            pts: ['$c$ is where the line crosses the y-axis', 'Fare ₹40 for 2 km, ₹70 for 5 km: $F = 10d + 20$'] },
          { name: 'Intercept form', fig: figIntercept(), f: ['$\\dfrac{x}{a} + \\dfrac{y}{b} = 1$, $\\;a, b \\ne 0$', 'slope $= -\\dfrac{b}{a}$'],
            pts: ['Put $y = 0$ for the x-intercept, $x = 0$ for the y-intercept', 'Intercepts 3 and $-2$: $2x - 3y - 6 = 0$'] },
          { name: 'Distance of a point from a line', fig: figDistLine(), f: ['$d = \\dfrac{|Ax_1 + By_1 + C|}{\\sqrt{A^2 + B^2}}$'],
            pts: ['Write the line as $Ax + By + C = 0$ first', '$(3, -5)$ from $3x - 4y - 26 = 0$: $\\dfrac{|9 + 20 - 26|}{5} = \\dfrac35$'] },
          { name: 'Distance between parallel lines', fig: figParDist(), f: ['$d = \\dfrac{|C_1 - C_2|}{\\sqrt{A^2 + B^2}}$'],
            pts: ['Make $A$ and $B$ the same in both equations first', '$6x + 8y - 5 = 0$ and $3x + 4y + 10 = 0$: halve the first, $d = \\dfrac{12.5}{5} = \\dfrac52$'] },
          { name: 'General and normal form (enrichment)', fig: figNormal(), f: ['$Ax + By + C = 0$: $\\;m = -\\dfrac{A}{B}$', '$x\\cos\\omega + y\\sin\\omega = p$, $\\;p \\ge 0$'],
            pts: ['Not in the 2025-26 school paper; used in JEE', 'Parallel: $Ax + By + k = 0$. Perpendicular: $Bx - Ay + k = 0$'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['Perpendicular slope: flip and change the sign, $\\dfrac23 \\to -\\dfrac32$', 'Mid-point $(h, k)$ of the part between the axes: intercepts $2h$ and $2k$', 'Given an angle between lines, remove the modulus with both signs: two answers'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Using $m_1 m_2 = -1$ when one line is vertical', 'Taking $C = -3$ for $y = 2x + 3$; it is $2x - y + 3 = 0$, so $C = 3$', 'Using $|C_1 - C_2|$ before the $x$ and $y$ coefficients match', 'Writing $\\dfrac{x}{3} + \\dfrac{y}{4} = 2$ as intercepts 3 and 4 (they are 6 and 8)', 'Writing the slope of a vertical line as $\\infty$; write “not defined”'] },
        { kind: 'key', title: 'Results to know', items: ['Area cut off from the axes by $\\dfrac{x}{a} + \\dfrac{y}{b} = 1$: $\\dfrac12|ab|$', 'Distance of the origin from $Ax + By + C = 0$: $\\dfrac{|C|}{\\sqrt{A^2 + B^2}}$', 'Distance between $y = mx + c_1$ and $y = mx + c_2$: $\\dfrac{|c_1 - c_2|}{\\sqrt{1 + m^2}}$'] }
      ]
    },

    tips: {
      title: 'Straight Lines',
      tagline: 'One point and one slope make one line.',
      about: { text: 'A straight line is fixed by its <b>slope</b> $m = \\tan\\theta$ and one point on it. Every form of its equation (point-slope, two-point, slope-intercept, intercept) comes from that pair. Slopes tell you when lines are parallel or perpendicular and give the angle between them, and the formula $\\dfrac{|Ax_1 + By_1 + C|}{\\sqrt{A^2 + B^2}}$ gives the distance of a point from a line.', fig: figSlope() },
      example: { text: 'Find the line through $(1, -1)$ and $(3, 5)$. Slope $m = \\dfrac{5 - (-1)}{3 - 1} = 3$. Point-slope form: $y + 1 = 3(x - 1)$, that is $3x - y - 4 = 0$. Check with the other point: $9 - 5 - 4 = 0$. Its x-intercept is $\\dfrac43$ and its y-intercept is $-4$.', fig: figTwoPt() },
      remember: ['$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$; parallel $m_1 = m_2$; perpendicular $m_1 m_2 = -1$', '$\\tan\\theta = \\left|\\dfrac{m_2 - m_1}{1 + m_1 m_2}\\right|$', '$d = \\dfrac{|Ax_1 + By_1 + C|}{\\sqrt{A^2 + B^2}}$'],
      tips: [
        { icon: 'graph', col: 'navy', title: 'Rise over run', how: 'Slope is the change in $y$ divided by the change in $x$. Take both differences in the same order.', fig: figSlope(),
          ex: ['$(3, -2)$ and $(-1, 4)$: $m = \\dfrac{4 - (-2)}{-1 - 3} = -\\dfrac32$', 'Negative slope: the inclination is obtuse'] },
        { icon: 'eye', col: 'or', title: 'Read the sign of the slope', how: 'Reading left to right, uphill means $m \\gt 0$, downhill $m \\lt 0$, flat $m = 0$. A vertical line has no slope.', fig: figSigns(),
          ex: ['$y = -3x + 5$ goes downhill: $m = -3$', '$x = 2$ is vertical: slope not defined'] },
        { icon: 'swap', col: 'ok', title: 'Flip and change the sign', how: 'For perpendicular lines the slopes are negative reciprocals. Set up $m_1 m_2 = -1$ and solve.', fig: figParPerp(),
          ex: ['Through $(-2, 6), (4, 8)$: $m_1 = \\dfrac13$. Through $(8, 12), (x, 24)$: $m_2 = \\dfrac{12}{x - 8}$', '$\\dfrac13 \\cdot \\dfrac{12}{x - 8} = -1$ gives $x = 4$'] },
        { icon: 'compass', col: 'teal', title: 'Angle: take both signs', how: 'When the angle is given and one slope is unknown, remove the modulus with $+$ and with $-$. Both answers count.', fig: figAngle(),
          ex: ['Angle $45^\\circ$, one slope $\\dfrac12$: $\\dfrac{m - \\frac12}{1 + \\frac{m}{2}} = \\pm 1$', '$m = 3$ or $m = -\\dfrac13$'] },
        { icon: 'target', col: 'vio', title: 'Turn everything into a point and a slope', how: 'Two points: find the slope first. Intercept $c$: use the point $(0, c)$. Then use $y - y_0 = m(x - x_0)$ and finish as $Ax + By + C = 0$.', fig: figSlopeInt(),
          ex: ['Fare ₹40 for 2 km and ₹70 for 5 km: slope $\\dfrac{30}{3} = 10$', '$F - 40 = 10(d - 2)$, so $F = 10d + 20$; 8 km costs ₹100'] },
        { icon: 'ruler', col: 'amber', title: 'Under $x$ sits the x-intercept', how: 'In $\\dfrac{x}{a} + \\dfrac{y}{b} = 1$ the number under each letter is where the line crosses that axis. The right side must be 1.', fig: figIntercept(),
          ex: ['Intercepts 3 and $-2$: $\\dfrac{x}{3} - \\dfrac{y}{2} = 1$, that is $2x - 3y - 6 = 0$', '$(2, 3)$ is the mid-point of the cut-off part: intercepts 4 and 6, $3x + 2y - 12 = 0$'] },
        { icon: 'search', col: 'navy', title: 'Plug in, modulus, divide', how: 'Put the point into $Ax + By + C$, drop the sign, divide by $\\sqrt{A^2 + B^2}$. The constant never goes under the root.', fig: figDistLine(),
          ex: ['$(4, 4)$ from $3x + 4y - 12 = 0$: $\\dfrac{|12 + 16 - 12|}{5} = \\dfrac{16}{5}$', '$(3, -5)$ from $3x - 4y - 26 = 0$: $\\dfrac{3}{5}$'] },
        { icon: 'layers', col: 'or', title: 'Match the coefficients first', how: 'Parallel lines must have the same $A$ and $B$ before you use $|C_1 - C_2|$.', fig: figParDist(),
          ex: ['$6x + 8y - 5 = 0$ becomes $3x + 4y - 2.5 = 0$', '$d = \\dfrac{|-2.5 - 10|}{5} = \\dfrac52$, not $\\dfrac{15}{5} = 3$'] },
        { icon: 'check', col: 'teal', title: 'Zero area means collinear', how: 'Three points are on one line when the triangle they form has zero area, or (enrichment) when two slopes through the middle point agree.', fig: figCollinear(),
          ex: ['$A(1, -1), B(5, 2), C(9, 5)$: $m_{AB} = m_{BC} = \\dfrac34$ (enrichment)', 'Area: $\\dfrac12|1(2 - 5) + 5(5 + 1) + 9(-1 - 2)| = \\dfrac12|-3 + 30 - 27| = 0$'] }
      ],
      types: { title: 'Common question types', items: [
        { name: 'Find a slope or a missing coordinate', note: 'Rise over run; $m_1 m_2 = -1$', fig: figParPerp() },
        { name: 'Equation of a line', note: 'Point and slope, then $Ax + By + C = 0$', fig: figTwoPt() },
        { name: 'Angle between lines', note: 'Acute angle by the modulus', fig: figAngle() },
        { name: 'Distances', note: 'Point to line; between parallel lines', fig: figDistLine() }
      ] },
      checklist: ['Can you find the slope from two points and from the inclination?', 'Can you test for parallel, perpendicular and collinear?', 'Can you find the acute angle between two lines, and a slope from a given angle?', 'Can you write a line in point-slope, two-point, slope-intercept and intercept form?', 'Can you find the distance of a point from a line, and between parallel lines?'],
      motto: 'Find the slope, fix a point, write the line.'
    },

    map: {
      title: 'Straight Lines',
      theme: 'One slope, one point, one line',
      big: 'The slope $m = \\tan\\theta$ is the one number that describes direction. With one point it fixes the line, and every form of the equation is that pair written differently. Slopes compare two lines (parallel, perpendicular, the angle between), and the perpendicular distance measures how far a point is from a line.',
      hub: { name: 'Point-slope form', fig: figTwoPt(1), f: ['$y - y_0 = m(x - x_0)$', '$m = \\dfrac{y_2 - y_1}{x_2 - x_1} = \\tan\\theta$'] },
      nodes: [
        { name: 'Recall tools', fig: figSection(), key: 'distance, section, area', note: 'Area $0$ means collinear.' },
        { name: 'Slope', fig: figSlope(1), key: '$m = \\tan\\theta$', note: 'Vertical lines have no slope.' },
        { name: 'Parallel, perpendicular', fig: figParPerp(1), key: '$m_1 = m_2$; $\\;m_1 m_2 = -1$', note: 'For lines that are not vertical.' },
        { name: 'Angle between lines', fig: figAngle(1), key: '$\\tan\\theta = \\left|\\dfrac{m_2 - m_1}{1 + m_1 m_2}\\right|$', note: 'From $\\tan(A - B)$.' },
        { name: 'Other forms', key: '$y = mx + c$, two-point, $x = a$, $y = b$', note: 'Each is a point and a slope in disguise.' },
        { name: 'Intercept form', fig: figIntercept(1), key: '$\\dfrac{x}{a} + \\dfrac{y}{b} = 1$', note: 'Slope $-\\dfrac{b}{a}$.' },
        { name: 'Distance from a line', fig: figDistLine(1), key: '$\\dfrac{|Ax_1 + By_1 + C|}{\\sqrt{A^2 + B^2}}$', note: 'Parallel lines: $\\dfrac{|C_1 - C_2|}{\\sqrt{A^2 + B^2}}$.' },
        { name: 'General and normal form', key: '$Ax + By + C = 0$', note: 'Enrichment; normal form for JEE.' }
      ],
      links: [[0, 1, 'two points give'], [1, 2, 'compare two'], [2, 3, 'in general'], [1, 4, 'with a point'], [4, 5, 'with two intercepts'], [4, 7, 'all become'], [7, 6, 'feeds']],
      flow: { title: 'How to find the equation of a line', steps: ['Read what is given: points, slope, intercepts, a parallel or perpendicular line', 'Get the slope: from two points, from $\\tan\\theta$, or from $m_1 m_2 = -1$', 'Get one point on the line', 'Write $y - y_0 = m(x - x_0)$, or $x = a$ if the line is vertical', 'Clear fractions to $Ax + By + C = 0$ and check with a given point'] },
      numbers: [['$45^\\circ$', 'acute angle between slopes 2 and $-3$'], ['$\\dfrac35$', 'distance of $(3, -5)$ from $3x - 4y - 26 = 0$'], ['$\\dfrac52$', 'distance between $6x + 8y - 5 = 0$ and $3x + 4y + 10 = 0$'], ['$\\dfrac{11}{2}$', 'area of the triangle $(1, 1), (4, 2), (2, 5)$'], ['$-1$', 'product of perpendicular slopes']],
      connect: { before: ['Class 10: coordinate geometry', 'Chapter 3: $\\tan(A - B)$'], after: ['Chapter 10: conic sections', 'Class 12: tangents and normals, linear programming'] }
    }
  };
})();
