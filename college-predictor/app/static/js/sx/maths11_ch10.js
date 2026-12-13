/* Maths Studio (Class 11), Chapter 10 Conic Sections: Quick sheet, Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   Every curve is plotted from its own equation on equal axes, so foci, vertices, directrices and latus recta sit where the formulas put them. */
(function () {
  var F = window.SX_FIG, C = F.C;
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  // graph(o, body): axes with equal units, o.u pixels per unit; o.x, o.y data ranges; o.m margins [l, r, t, b]
  // body(g): g.X, g.Y map data to svg; g.seg, g.ln (line ax + by + c = 0 clipped to the box), g.pt, g.curve(p, t0, t1, opts) plots the parametric curve p(t) = [x, y]
  function graph(o, body) {
    var m = o.m || [16, 14, 14, 14], x0 = o.x[0], x1 = o.x[1], y0 = o.y[0], y1 = o.y[1], u = o.u, bw = (x1 - x0) * u, bh = (y1 - y0) * u, bx = m[0], by = m[2];
    var w = bw + m[0] + m[1], h = bh + m[2] + m[3];
    var g = { X: function (x) { return bx + (x - x0) * u; }, Y: function (y) { return by + (y1 - y) * u; }, w: w, h: h };
    g.seg = function (xa, ya, xb, yb, q) { q = q || {}; return F.line(g.X(xa), g.Y(ya), g.X(xb), g.Y(yb), { c: q.c || C.or, w: q.w || 2, dash: q.dash }); };
    g.ln = function (a, b, c, q) {
      q = q || {}; var P = [];
      if (Math.abs(b) > 1e-9) [x0, x1].forEach(function (x) { var y = -(a * x + c) / b; if (y >= y0 - 1e-9 && y <= y1 + 1e-9) P.push([x, y]); });
      if (Math.abs(a) > 1e-9) [y0, y1].forEach(function (y) { var x = -(b * y + c) / a; if (x >= x0 - 1e-9 && x <= x1 + 1e-9) P.push([x, y]); });
      P.sort(function (p, r) { return p[0] - r[0] || p[1] - r[1]; });
      return P.length < 2 ? '' : g.seg(P[0][0], P[0][1], P[P.length - 1][0], P[P.length - 1][1], q);
    };
    g.pt = function (x, y, c, r) { return F.dot(g.X(x), g.Y(y), c || C.or, r || 3.2); };
    g.curve = function (p, t0, t1, q) {   // break the path wherever the curve leaves the data box
      q = q || {}; var n = q.n || 240, d = '', pen = false, i, t, P, ex = 0.02 * (x1 - x0);
      for (i = 0; i <= n; i++) {
        t = t0 + (t1 - t0) * i / n; P = p(t);
        if (!isFinite(P[0]) || !isFinite(P[1]) || P[0] < x0 - ex || P[0] > x1 + ex || P[1] < y0 - ex || P[1] > y1 + ex) { pen = false; continue; }
        d += (pen ? ' L' : ' M') + g.X(P[0]).toFixed(1) + ' ' + g.Y(P[1]).toFixed(1); pen = true;
      }
      return '<path d="' + d.trim() + '" fill="' + (q.fill || 'none') + '" stroke="' + (q.c || C.navy) + '" stroke-width="' + (q.w || 2.2) + '"' + (q.dash ? ' stroke-dasharray="5 4"' : '') + ' stroke-linejoin="round"/>';
    };
    var s = '';
    if (!o.noAxes) {
      var ya = g.Y(Math.max(y0, Math.min(y1, 0))), xa = g.X(Math.max(x0, Math.min(x1, 0)));
      s += F.line(bx - 4, ya, bx + bw + 3, ya, { c: C.mut, w: 1.1 }) + F.line(xa, by + bh + 4, xa, by - 3, { c: C.mut, w: 1.1 });
      s += '<path d="M' + (bx + bw + 9) + ' ' + ya + ' l-7 -3.5 v7 z M' + xa + ' ' + (by - 9) + ' l-3.5 7 h7 z" fill="' + C.mut + '"/>';
      s += F.lab(bx + bw + 6, ya - 9, 'x', { s: 10, c: C.mut, it: 1, a: 'end' }) + F.lab(xa + 7, by - 4, 'y', { s: 10, c: C.mut, it: 1, a: 'start' });
    }
    return F.svg(w, h, s + body(g), o.label);
  }
  var ch = function (t) { return (Math.exp(t) + Math.exp(-t)) / 2; }, sh = function (t) { return (Math.exp(t) - Math.exp(-t)) / 2; };
  var DIR = C.vio, FOC = C.bad, LR = C.ok;

  // ---- the double cone, seen side on (axis vertical, semi-vertical angle 30 degrees); planes are seen edge on as lines
  function cone(ox, oy, plane, name, sub) {
    var H = 38, ta = Math.tan(Math.PI / 6), X = function (x) { return ox + x; }, Y = function (y) { return oy - y; }, s = '';
    s += F.poly([[X(0), Y(0)], [X(-H * ta), Y(H)], [X(H * ta), Y(H)]], { fill: C.f2, c: 'none', w: 0 }) + F.poly([[X(0), Y(0)], [X(-H * ta), Y(-H)], [X(H * ta), Y(-H)]], { fill: C.f2, c: 'none', w: 0 });
    s += F.line(X(-H * ta), Y(H), X(H * ta), Y(-H), { c: C.navy, w: 1.5 }) + F.line(X(H * ta), Y(H), X(-H * ta), Y(-H), { c: C.navy, w: 1.5 }) + F.line(X(0), Y(H + 4), X(0), Y(-H - 4), { c: C.mut, w: 1, dash: 1 });
    s += F.line(X(plane[0]), Y(plane[1]), X(plane[2]), Y(plane[3]), { c: C.or, w: 2.4 });
    return s + T(ox, oy + H + 15, name, { s: 10.5 }) + T(ox, oy + H + 28, sub, { s: 9.5, b: 0, c: C.ink });
  }
  function figSections() {
    var s30 = 0.5, c30 = Math.sqrt(3) / 2, s60 = c30, c60 = 0.5;
    var s = cone(36, 46, [-20, 24, 20, 24], 'circle', 'β = 90°');
    s += cone(108, 46, [-16 * s60, 20 - 16 * c60, 26 * s60, 20 + 26 * c60], 'ellipse', 'β above α');
    s += cone(180, 46, [-10 - 10 * s30, -10 * c30, -10 + 46 * s30, 46 * c30], 'parabola', 'β = α');
    s += cone(252, 46, [9, -40, 9, 40], 'hyperbola', 'β below α');
    return F.svg(288, 122, s, 'four side views of a double cone with semi-vertical angle alpha = 30 degrees cut by a plane (orange, seen edge on) not through the vertex: at right angles to the axis gives a circle, a smaller tilt than the side gives an ellipse, parallel to a side gives a parabola, steeper than the side gives a hyperbola');
  }
  function figDegen() {
    var r = function (d) { return d * Math.PI / 180; }, ta = Math.tan(r(30));
    var s = cone(36, 46, [-24 * Math.sin(r(70)), -24 * Math.cos(r(70)), 24 * Math.sin(r(70)), 24 * Math.cos(r(70))], 'a point', 'β above α');
    s += cone(108, 46, [-40 * ta, -40, 40 * ta, 40], 'a line', 'β = α');
    s += cone(180, 46, [-44 * Math.sin(r(12)), -44 * Math.cos(r(12)), 44 * Math.sin(r(12)), 44 * Math.cos(r(12))], 'two lines', 'β below α');
    return F.svg(216, 122, s, 'three side views of a double cone cut by a plane through the vertex: tilted more than the side it meets the cone only at the vertex, along a side it gives one line, steeper than the side it gives two intersecting lines');
  }
  function figCircle() {
    return graph({ u: 12, x: [-7.8, 1.8], y: [-2.6, 6.8], m: [16, 14, 26, 14], label: 'the circle with centre (−3, 2) and radius 4 drawn on equal axes' }, function (g) {
      var s = g.curve(function (t) { return [-3 + 4 * Math.cos(t), 2 + 4 * Math.sin(t)]; }, 0, 2 * Math.PI, { fill: C.f1 });
      s += g.seg(-3, 2, 1, 2, { c: C.or, w: 2, dash: 1 }) + g.pt(-3, 2, C.navy) + T(g.X(-1), g.Y(2) - 6, 'r = 4', { s: 10, c: C.or });
      s += T(g.X(-3), g.Y(2) + 14, '(−3, 2)', { s: 9.5 });
      return s + T(g.w / 2, 13, '(x + 3)² + (y − 2)² = 16', { s: 9.5 });
    });
  }
  function figCircleGen() {
    return graph({ u: 9, x: [-11.8, 3.6], y: [-12.6, 2.6], m: [16, 14, 14, 24], label: 'the circle x squared + y squared + 8x + 10y − 8 = 0 drawn on equal axes: centre (−4, −5), radius 7' }, function (g) {
      var s = g.curve(function (t) { return [-4 + 7 * Math.cos(t), -5 + 7 * Math.sin(t)]; }, 0, 2 * Math.PI, { fill: C.f1 });
      s += g.seg(-4, -5, -4 + 7 * Math.cos(-0.6), -5 + 7 * Math.sin(-0.6), { c: C.or, w: 2, dash: 1 }) + g.pt(-4, -5, C.navy);
      s += T(g.X(-4), g.Y(-5) - 8, '(−4, −5)', { s: 9.5 }) + T(g.X(-0.4), g.Y(-6.2) + 14, 'r = 7', { s: 10, c: C.or });
      return s + T(g.w / 2, g.h - 7, 'r = √(16 + 25 + 8) = 7', { s: 9.5, b: 0, c: C.ink });
    });
  }
  function figCircle3() {
    var r = Math.sqrt(10);
    return graph({ u: 15, x: [-0.8, 7.4], y: [-0.8, 8.2], label: 'the circle through A(4, 1) and B(6, 5) whose centre (3, 4) lies on the line 4x + y = 16; radius root 10' }, function (g) {
      var s = g.curve(function (t) { return [3 + r * Math.cos(t), 4 + r * Math.sin(t)]; }, 0, 2 * Math.PI, { fill: C.f1 }) + g.ln(4, 1, -16, { c: C.mut, w: 1.4, dash: 1 });
      s += g.seg(3, 4, 4, 1, { c: C.or, w: 1.6 }) + g.seg(3, 4, 6, 5, { c: C.or, w: 1.6 }) + g.pt(3, 4, C.navy) + g.pt(4, 1, C.or) + g.pt(6, 5, C.or);
      s += T(g.X(4) + 7, g.Y(1) + 4, 'A', { s: 10, a: 'start' }) + T(g.X(6) + 7, g.Y(5) + 4, 'B', { s: 10, a: 'start' }) + T(g.X(3) - 7, g.Y(4) + 4, '(3, 4)', { s: 9.5, a: 'end' });
      return s + T(g.X(2.25) + 6, g.Y(7.6), '4x + y = 16', { s: 9.5, b: 0, c: C.ink, a: 'start' });
    });
  }
  function figParab() {
    return graph({ u: 10, x: [-3.4, 6.6], y: [-7.2, 7.4], m: [16, 14, 14, 24], label: 'the parabola y squared = 8x on equal axes: focus S(2, 0), directrix x = −2, latus rectum from (2, −4) to (2, 4), and the point P(4.5, 6) with PS = PM = 6.5' }, function (g) {
      var s = g.ln(1, 0, 2, { c: DIR, w: 1.6, dash: 1 }) + g.seg(2, -4, 2, 4, { c: LR, w: 2 }) + g.curve(function (t) { return [2 * t * t, 4 * t]; }, -2, 2);
      s += g.seg(4.5, 6, 2, 0, { c: C.or, w: 1.8 }) + g.seg(4.5, 6, -2, 6, { c: C.or, w: 1.8, dash: 1 }) + g.pt(2, 0, FOC, 3.6) + g.pt(4.5, 6, C.or) + g.pt(-2, 6, DIR, 2.8);
      s += T(g.X(2) + 5, g.Y(0) + 12, 'S(2, 0)', { s: 9.5, c: FOC, a: 'start' }) + T(g.X(4.5) + 6, g.Y(6) + 4, 'P', { s: 10, a: 'start' }) + T(g.X(-2) - 5, g.Y(6) + 4, 'M', { s: 10, c: DIR, a: 'end' });
      s += T(g.X(-2) + 4, g.Y(-6.6), 'x = −2', { s: 9.5, c: DIR, a: 'start' }) + T(g.X(2) + 5, g.Y(-3.4), '4a = 8', { s: 9.5, c: LR, a: 'start' });
      return s + T(g.w / 2, g.h - 7, 'PS = PM = 6.5', { s: 9.5, c: C.or });
    });
  }
  function figParab4() {
    var u = 7, R = 38, P = [['r', 'y² = 4ax'], ['l', 'y² = −4ax'], ['u', 'x² = 4ay'], ['d', 'x² = −4ay']], s = '';
    var MAP = { r: function (x, y) { return [x, y]; }, l: function (x, y) { return [-x, y]; }, u: function (x, y) { return [y, x]; }, d: function (x, y) { return [y, -x]; } };
    P.forEach(function (q, k) {
      var cx = 46 + (k % 2) * 92, cy = 44 + Math.floor(k / 2) * 104, mp = MAP[q[0]], sh = mp(1.6, 0);
      var X = function (x) { return cx + (x - sh[0]) * u; }, Y = function (y) { return cy - (y - sh[1]) * u; }, d = '', i, t, p;
      s += F.rect(cx - R, cy - R, 2 * R, 2 * R, { fill: C.paper, c: C.f3, w: 1, r: 4 });
      s += F.line(Math.max(cx - R, X(-9)), Y(0), Math.min(cx + R, X(9)), Y(0), { c: C.mut, w: 0.9 }) + F.line(X(0), Math.min(cy + R, Y(-9)), X(0), Math.max(cy - R, Y(9)), { c: C.mut, w: 0.9 });
      var dl = mp(-1, 0);   // the directrix passes through this point, at right angles to the axis
      if (q[0] === 'r' || q[0] === 'l') s += F.line(X(dl[0]), cy - R, X(dl[0]), cy + R, { c: DIR, w: 1.4, dash: 1 }); else s += F.line(cx - R, Y(dl[1]), cx + R, Y(dl[1]), { c: DIR, w: 1.4, dash: 1 });
      for (i = 0; i <= 60; i++) { t = -2.2 + 4.4 * i / 60; p = mp(t * t, 2 * t); d += (i ? ' L' : 'M') + X(p[0]).toFixed(1) + ' ' + Y(p[1]).toFixed(1); }
      s += '<path d="' + d + '" fill="none" stroke="' + C.navy + '" stroke-width="2"/>';
      var f = mp(1, 0); s += F.dot(X(f[0]), Y(f[1]), FOC, 3);
      s += T(cx, cy + R + 13, q[1], { s: 10 });
    });
    return F.svg(184, 214, s, 'the four standard parabolas with a = 1 on equal axes, each with its focus (red dot) inside the curve and its directrix (dashed) outside: y squared = 4ax opens right, y squared = −4ax opens left, x squared = 4ay opens up, x squared = −4ay opens down');
  }
  function figEll() {
    return graph({ u: 13, x: [-6.2, 6.2], y: [-3.8, 3.8], m: [16, 14, 14, 24], label: 'the ellipse x squared over 25 + y squared over 9 = 1 on equal axes: foci (±4, 0), vertices (±5, 0), latus rectum at x = 4, and P(3, 2.4) with PF1 + PF2 = 2.6 + 7.4 = 10' }, function (g) {
      var s = g.curve(function (t) { return [5 * Math.cos(t), 3 * Math.sin(t)]; }, 0, 2 * Math.PI, { fill: C.f1 }) + g.seg(4, -1.8, 4, 1.8, { c: LR, w: 2 });
      s += g.seg(3, 2.4, 4, 0, { c: C.or, w: 1.8 }) + g.seg(3, 2.4, -4, 0, { c: C.or, w: 1.8 }) + g.pt(4, 0, FOC, 3.4) + g.pt(-4, 0, FOC, 3.4) + g.pt(3, 2.4, C.or);
      s += g.pt(5, 0, C.navy, 2.4) + g.pt(-5, 0, C.navy, 2.4) + g.pt(0, 3, C.navy, 2.4) + g.pt(0, -3, C.navy, 2.4);
      s += T(g.X(4) - 5, g.Y(0) + 12, 'F₁', { s: 10, c: FOC, a: 'end' }) + T(g.X(-4), g.Y(0) + 13, 'F₂', { s: 10, c: FOC }) + T(g.X(3) + 2, g.Y(2.4) - 6, 'P', { s: 10 });
      return s + T(g.w / 2, g.h - 7, 'PF₁ + PF₂ = 2.6 + 7.4 = 10 = 2a', { s: 9.5, c: C.or });
    });
  }
  function figEllY() {
    return graph({ u: 11, x: [-3.8, 3.8], y: [-6, 6], m: [16, 14, 14, 14], label: 'the ellipse x squared over 9 + y squared over 25 = 1 on equal axes: the major axis is along the y-axis, foci (0, ±4), vertices (0, ±5), latus recta at y = ±4' }, function (g) {
      var s = g.curve(function (t) { return [3 * Math.cos(t), 5 * Math.sin(t)]; }, 0, 2 * Math.PI, { fill: C.f1 }) + g.seg(-1.8, 4, 1.8, 4, { c: LR, w: 2 }) + g.seg(-1.8, -4, 1.8, -4, { c: LR, w: 2 });
      s += g.pt(0, 4, FOC, 3.4) + g.pt(0, -4, FOC, 3.4) + g.pt(0, 5, C.navy, 2.4) + g.pt(0, -5, C.navy, 2.4) + g.pt(3, 0, C.navy, 2.4) + g.pt(-3, 0, C.navy, 2.4);
      s += T(g.X(0) + 5, g.Y(4) + 13, 'F₁', { s: 10, c: FOC, a: 'start' }) + T(g.X(0) + 5, g.Y(-4) - 6, 'F₂', { s: 10, c: FOC, a: 'start' });
      return s + T(g.X(0) - 5, g.Y(5) - 5, '5', { s: 9.5, a: 'end' }) + T(g.X(3) + 3, g.Y(0) + 12, '3', { s: 9.5, a: 'start' });
    });
  }
  function hyp(o) {   // x^2/16 − y^2/9 = 1 with its foci; o.dir adds the directrices, o.lr the latus rectum
    return graph({ u: 9, x: [-9.4, 9.4], y: [-6.2, 6.2], m: [16, 14, o.dir ? 26 : 14, 24], label: o.label }, function (g) {
      var s = g.ln(3, -4, 0, { c: C.f3, w: 1.2, dash: 1 }) + g.ln(3, 4, 0, { c: C.f3, w: 1.2, dash: 1 });
      if (o.dir) s += g.ln(1, 0, -3.2, { c: DIR, w: 1.5, dash: 1 }) + g.ln(1, 0, 3.2, { c: DIR, w: 1.5, dash: 1 });
      if (o.lr) s += g.seg(5, -2.25, 5, 2.25, { c: LR, w: 2 });
      [1, -1].forEach(function (b) { s += g.curve(function (t) { return [b * 4 * ch(t), 3 * sh(t)]; }, -1.7, 1.7); });
      var py = 3 * Math.sqrt(3);
      s += g.seg(8, py, 5, 0, { c: C.or, w: 1.8 });
      if (o.dir) s += g.seg(8, py, 3.2, py, { c: C.or, w: 1.8, dash: 1 }) + g.pt(3.2, py, DIR, 2.6) + T(g.X(3.2) - 5, g.Y(py) + 4, 'M', { s: 10, c: DIR, a: 'end' });
      else s += g.seg(8, py, -5, 0, { c: C.or, w: 1.8 });
      s += g.pt(5, 0, FOC, 3.4) + g.pt(-5, 0, FOC, 3.4) + g.pt(4, 0, C.navy, 2.4) + g.pt(-4, 0, C.navy, 2.4) + g.pt(8, py, C.or);
      s += T(g.X(5) + 4, g.Y(0) + 12, 'F₁', { s: 10, c: FOC, a: 'start' }) + T(g.X(-5) - 3, g.Y(0) + 12, 'F₂', { s: 10, c: FOC, a: 'end' }) + T(g.X(8) - 4, g.Y(py) - 6, 'P', { s: 10, a: 'end' });
      if (o.dir) s += T(g.X(3.2), 13, 'x = a/e', { s: 9.5, c: DIR }) + T(g.X(-3.2), 13, 'x = −a/e', { s: 9.5, c: DIR });
      return s + T(g.w / 2, g.h - 7, o.foot, { s: 9.5, c: C.or });
    });
  }
  function figHyp() { return hyp({ lr: 1, foot: '|PF₂ − PF₁| = 14 − 6 = 8 = 2a', label: 'the hyperbola x squared over 16 − y squared over 9 = 1 on equal axes, with the asymptotes y = ±3x/4 dashed: foci (±5, 0), vertices (±4, 0), latus rectum at x = 5, and P(8, 3 root 3) with PF2 − PF1 = 14 − 6 = 8' }); }
  function figHypDir() { return hyp({ dir: 1, foot: 'PS = 6 = 1.25 × 4.8 = e · PM', label: 'the hyperbola x squared over 16 − y squared over 9 = 1 with its directrices x = ±16/5 (dashed): for P(8, 3 root 3), PS = 6 and PM = 4.8, and 6 = 1.25 × 4.8' }); }
  function figHypY() {
    var b = Math.sqrt(27);
    return graph({ u: 9, x: [-8, 8], y: [-7.4, 7.4], m: [16, 14, 14, 14], label: 'the hyperbola y squared over 9 − x squared over 27 = 1 on equal axes: the transverse axis is along the y-axis, vertices (0, ±3), foci (0, ±6)' }, function (g) {
      var s = g.ln(3, -b, 0, { c: C.f3, w: 1.2, dash: 1 }) + g.ln(3, b, 0, { c: C.f3, w: 1.2, dash: 1 });
      [1, -1].forEach(function (k) { s += g.curve(function (t) { return [b * sh(t), k * 3 * ch(t)]; }, -1.4, 1.4); });
      s += g.pt(0, 6, FOC, 3.4) + g.pt(0, -6, FOC, 3.4) + g.pt(0, 3, C.navy, 2.4) + g.pt(0, -3, C.navy, 2.4);
      s += T(g.X(0) + 6, g.Y(6) + 4, '(0, 6)', { s: 9.5, c: FOC, a: 'start' }) + T(g.X(0) + 6, g.Y(-6) + 4, '(0, −6)', { s: 9.5, c: FOC, a: 'start' });
      return s + T(g.X(0) + 6, g.Y(3) + 12, '3', { s: 9.5, a: 'start' });
    });
  }
  function figEcc() {
    var d = 2;
    function pol(e) { return function (t) { var r = e * d / (1 - e * Math.cos(t)); return r > 0 ? [r * Math.cos(t), r * Math.sin(t)] : [1e9, 1e9]; }; }
    return graph({ u: 15, x: [-3.6, 4.6], y: [-4.2, 4.2], m: [16, 14, 14, 26], label: 'one focus S at the origin and one directrix x = −2 give three conics with PS = e times PM: an ellipse for e = 0.5, a parabola for e = 1 and one branch of a hyperbola for e = 1.5' }, function (g) {
      var t0 = Math.acos(1 / 1.5) + 0.002;
      var s = g.ln(1, 0, d, { c: DIR, w: 1.6, dash: 1 }) + g.curve(pol(0.5), 0, 2 * Math.PI, { c: C.ok }) + g.curve(pol(1), 0.02, 2 * Math.PI - 0.02, { c: C.navy, n: 400 }) + g.curve(pol(1.5), t0, 2 * Math.PI - t0, { c: C.or, n: 400 });
      s += g.pt(0, 0, FOC, 3.4) + T(g.X(0) + 5, g.Y(0) + 12, 'S', { s: 10, c: FOC, a: 'start' }) + T(g.X(-2) + 4, g.Y(-3.9), 'directrix', { s: 9, c: DIR, a: 'start' });
      var y = g.h - 8;
      return s + T(18, y, 'e = 0.5', { s: 10, c: C.ok, a: 'start' }) + T(g.w / 2 + 4, y, 'e = 1', { s: 10, c: C.navy }) + T(g.w - 12, y, 'e = 1.5', { s: 10, c: C.or, a: 'end' });
    });
  }
  function figEllDir() {
    return graph({ u: 12, x: [-7, 7], y: [-3.6, 3.8], m: [16, 14, 26, 24], label: 'the ellipse x squared over 25 + y squared over 9 = 1 with its directrices x = ±25/4 (dashed): for P(3, 2.4), PS = 2.6 to the focus (4, 0) and PM = 3.25 to the directrix, and 2.6 = 0.8 × 3.25' }, function (g) {
      var s = g.ln(1, 0, -6.25, { c: DIR, w: 1.5, dash: 1 }) + g.ln(1, 0, 6.25, { c: DIR, w: 1.5, dash: 1 }) + g.curve(function (t) { return [5 * Math.cos(t), 3 * Math.sin(t)]; }, 0, 2 * Math.PI, { fill: C.f1 });
      s += g.seg(3, 2.4, 4, 0, { c: C.or, w: 1.8 }) + g.seg(3, 2.4, 6.25, 2.4, { c: C.or, w: 1.8, dash: 1 }) + g.pt(4, 0, FOC, 3.4) + g.pt(-4, 0, FOC, 3.4) + g.pt(3, 2.4, C.or) + g.pt(6.25, 2.4, DIR, 2.6);
      s += T(g.X(4) + 4, g.Y(0) + 12, 'S', { s: 10, c: FOC, a: 'start' }) + T(g.X(3) - 4, g.Y(2.4) - 5, 'P', { s: 10, a: 'end' }) + T(g.X(6.25) + 4, g.Y(2.4) + 12, 'M', { s: 10, c: DIR, a: 'start' });
      s += T(g.X(6.25), 13, 'x = a/e', { s: 9.5, c: DIR }) + T(g.X(-6.25), 13, 'x = −a/e', { s: 9.5, c: DIR });
      return s + T(g.w / 2, g.h - 7, 'PS = 2.6 = 0.8 × 3.25 = e · PM', { s: 9.5, c: C.or });
    });
  }
  function figEccLine() {
    var X = function (e) { return 24 + e * 86; }, y = 36, s = '';
    s += F.line(X(0), y, X(1), y, { c: C.ok, w: 5 }) + F.line(X(1), y, X(2.15), y, { c: C.or, w: 5 });
    [0, 1, 2].forEach(function (e) { s += F.line(X(e), y - 6, X(e), y + 6, { c: C.navy, w: 1.4 }) + T(X(e), y + 18, String(e), { s: 10 }); });
    s += F.dot(X(0), y, C.navy, 4) + F.dot(X(1), y, C.navy, 4) + T(X(2.15) + 6, y + 4, 'e', { s: 11, it: 1, a: 'start' });
    s += T(X(0), y - 12, 'circle', { s: 10 }) + T(X(1), y - 12, 'parabola', { s: 10 }) + T(X(0.5), y + 18, 'ellipse', { s: 10, c: C.ok }) + T(X(1.55), y + 18, 'hyperbola', { s: 10, c: C.or });
    return F.svg(230, 62, s, 'a number line of eccentricity: e = 0 is a circle, e between 0 and 1 an ellipse, e = 1 a parabola, e more than 1 a hyperbola');
  }

  window.SX = {
    studio: 'maths11', id: 'ch10',

    sheet: {
      title: 'Conic Sections',
      sub: 'Sections of a cone, the circle, parabola, ellipse and hyperbola in standard form, with foci, axes, eccentricity and latus rectum. Every curve is plotted from its equation on equal axes.',
      parts: [
        { name: 'Cone and circle', panels: [
          { name: 'Sections of a cone', fig: figSections(), f: ['$\\beta = 90^\\circ$ circle; $\\;\\alpha \\lt \\beta \\lt 90^\\circ$ ellipse', '$\\beta = \\alpha$ parabola; $\\;0 \\le \\beta \\lt \\alpha$ hyperbola'],
            pts: ['$\\alpha$: semi-vertical angle; $\\beta$: angle between the plane and the axis', 'Here the plane does not pass through the vertex'] },
          { name: 'Degenerate conics', fig: figDegen(), f: ['plane through the vertex: $\\beta \\gt \\alpha$ point, $\\beta = \\alpha$ line, $\\beta \\lt \\alpha$ pair of lines'],
            pts: ['Point: degenerate circle or ellipse', 'Line: degenerate parabola. Pair of lines: degenerate hyperbola'] },
          { name: 'Circle', fig: figCircle(), f: ['$(x - h)^2 + (y - k)^2 = r^2$', 'centre at the origin: $x^2 + y^2 = r^2$'],
            pts: ['Centre $(-3, 2)$, $r = 4$: $x^2 + y^2 + 6x - 4y - 3 = 0$', 'A circle is the set of points at distance $r$ from the centre'] },
          { name: 'Centre and radius from an equation', fig: figCircleGen(), f: ['complete the squares in $x$ and in $y$', '$x^2 + y^2 + 2gx + 2fy + c = 0$: centre $(-g, -f)$, $r = \\sqrt{g^2 + f^2 - c}$'],
            pts: ['$x^2 + y^2 + 8x + 10y - 8 = 0$: $(x + 4)^2 + (y + 5)^2 = 49$', '$g^2 + f^2 - c = 0$: a point circle; negative: no real circle'] }
        ] },
        { name: 'Parabola', panels: [
          { name: 'Parabola $y^2 = 4ax$', fig: figParab(), f: ['focus $(a, 0)$, directrix $x = -a$', 'every point P: $PS = PM$'],
            pts: ['$y^2 = 8x$: $a = 2$, focus $(2, 0)$, directrix $x = -2$', 'Vertex $(0, 0)$; axis the x-axis'] },
          { name: 'Four standard forms', fig: figParab4(), f: ['$y^2 = \\pm 4ax$: focus $(\\pm a, 0)$, directrix $x = \\mp a$', '$x^2 = \\pm 4ay$: focus $(0, \\pm a)$, directrix $y = \\mp a$'],
            pts: ['The axis is along the letter that is not squared', '$x^2 = -16y$: $a = 4$, focus $(0, -4)$, directrix $y = 4$'] },
          { name: 'Latus rectum and equations', f: ['latus rectum $= 4a$, ends $(a, \\pm 2a)$ for $y^2 = 4ax$'],
            pts: ['Focus $(6, 0)$, directrix $x = -6$: $y^2 = 24x$', 'Vertex at the origin, axis along x, through $(2, 3)$: $9 = 8a$, so $2y^2 = 9x$'] }
        ] },
        { name: 'Ellipse and hyperbola', panels: [
          { name: 'Ellipse', fig: figEll(), f: ['$\\dfrac{x^2}{a^2} + \\dfrac{y^2}{b^2} = 1$, $a \\gt b$, $\\;c^2 = a^2 - b^2$', 'foci $(\\pm c, 0)$, vertices $(\\pm a, 0)$, $PF_1 + PF_2 = 2a$'],
            pts: ['Major axis $2a$, minor axis $2b$, latus rectum $\\dfrac{2b^2}{a}$', '$\\dfrac{x^2}{25} + \\dfrac{y^2}{9} = 1$: $c = 4$, $e = \\dfrac45$'] },
          { name: 'Major axis along y', fig: figEllY(), f: ['$\\dfrac{x^2}{b^2} + \\dfrac{y^2}{a^2} = 1$, $a \\gt b$: foci $(0, \\pm c)$, vertices $(0, \\pm a)$'],
            pts: ['The larger denominator decides the major axis', 'Vertices $(0, \\pm 13)$, foci $(0, \\pm 5)$: $\\dfrac{x^2}{144} + \\dfrac{y^2}{169} = 1$'] },
          { name: 'Hyperbola', fig: figHyp(), f: ['$\\dfrac{x^2}{a^2} - \\dfrac{y^2}{b^2} = 1$, $\\;c^2 = a^2 + b^2$', 'foci $(\\pm c, 0)$, vertices $(\\pm a, 0)$, $|PF_1 - PF_2| = 2a$'],
            pts: ['Transverse axis $2a$, conjugate axis $2b$, latus rectum $\\dfrac{2b^2}{a}$', 'The positive term decides the axis; $b$ may be larger than $a$'] },
          { name: 'Eccentricity', fig: figEccLine(), f: ['$e = \\dfrac{c}{a}$ for the ellipse and the hyperbola', 'ellipse $b^2 = a^2(1 - e^2)$; hyperbola $b^2 = a^2(e^2 - 1)$'],
            pts: ['Circle $e = 0$; ellipse $0 \\lt e \\lt 1$; parabola $e = 1$; hyperbola $e \\gt 1$', '$a = b$: equilateral hyperbola, $e = \\sqrt2$'] },
          { name: 'Focus and directrix (enrichment)', fig: figEllDir(), f: ['$PS = e \\cdot PM$', 'directrices $x = \\pm\\dfrac{a}{e}$ for the ellipse and the hyperbola'],
            pts: ['Not in the NCERT textbook; used in JEE', '$\\dfrac{x^2}{25} + \\dfrac{y^2}{9} = 1$: $e = 0.8$, directrices $x = \\pm 6.25$'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['Parabola: the letter that is not squared gives the axis', 'Ellipse: the larger denominator gives the axis. Hyperbola: the positive term does', 'Read $a$ from $4a$: $y^2 = 12x$ has $a = 3$'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Focus of $x^2 = 12y$ written as $(3, 0)$; it is $(0, 3)$', 'Directrix of $y^2 = 4ax$ written as $x = a$; it is $x = -a$', 'Using $c^2 = a^2 - b^2$ for a hyperbola', 'Taking $a$ as the larger denominator of a hyperbola: in $\\dfrac{x^2}{4} - \\dfrac{y^2}{9} = 1$, $a = 2$', 'Centre of $x^2 + y^2 + 8x + 10y - 8 = 0$ written as $(4, 5)$; it is $(-4, -5)$'] },
        { kind: 'key', title: 'JEE results (enrichment)', items: ['Points on the curves: $(at^2, 2at)$, $(a\\cos\\theta, b\\sin\\theta)$, $(a\\sec\\theta, b\\tan\\theta)$', 'Asymptotes of $\\dfrac{x^2}{a^2} - \\dfrac{y^2}{b^2} = 1$: $y = \\pm\\dfrac{b}{a}x$ (dashed in the figures)', 'Tangent to $y^2 = 4ax$ with slope $m$: $y = mx + \\dfrac{a}{m}$', 'Focal distance on $y^2 = 4ax$: $PS = a + x$'] }
      ]
    },

    tips: {
      title: 'Conic Sections',
      tagline: 'Find the axis first, then a, b and c.',
      about: { text: 'Cutting a double cone with a plane gives a <b>circle</b>, an <b>ellipse</b>, a <b>parabola</b> or a <b>hyperbola</b>, depending on the angle $\\beta$ of the plane with the axis compared with the cone\'s semi-vertical angle $\\alpha$. In standard form each curve has its centre or vertex at the origin. Every question starts the same way: decide which axis the curve lies along, read $a$ (and $b$), find $c$, then write the foci, vertices, eccentricity $e = \\dfrac{c}{a}$ and the latus rectum.', fig: figSections() },
      example: { text: 'For $\\dfrac{x^2}{25} + \\dfrac{y^2}{9} = 1$: $25 \\gt 9$, so the major axis is along x with $a = 5$, $b = 3$. Then $c = \\sqrt{25 - 9} = 4$. Foci $(\\pm 4, 0)$, vertices $(\\pm 5, 0)$, major axis $10$, minor axis $6$, $e = \\dfrac45$, latus rectum $\\dfrac{2 \\cdot 9}{5} = \\dfrac{18}{5}$. Check with $P(3, 2.4)$ on the curve: $PF_1 + PF_2 = 2.6 + 7.4 = 10 = 2a$.', fig: figEll() },
      remember: ['Parabola $y^2 = 4ax$: focus $(a, 0)$, directrix $x = -a$, latus rectum $4a$', 'Ellipse $c^2 = a^2 - b^2$; hyperbola $c^2 = a^2 + b^2$; both $e = \\dfrac{c}{a}$', 'Latus rectum of the ellipse and the hyperbola: $\\dfrac{2b^2}{a}$'],
      tips: [
        { icon: 'compass', col: 'navy', title: 'Complete the square', how: 'Group the $x$ terms and the $y$ terms. Add the square of half of each coefficient to both sides.', fig: figCircleGen(),
          ex: ['$x^2 + 8x + y^2 + 10y = 8$', '$(x + 4)^2 + (y + 5)^2 = 8 + 16 + 25 = 49$: centre $(-4, -5)$, $r = 7$'] },
        { icon: 'target', col: 'teal', title: 'Centre equally far from both points', how: 'For a circle through two points with its centre on a line, equate the two distances from the centre $(h, k)$ and use the line.', fig: figCircle3(),
          ex: ['Through $(4, 1)$ and $(6, 5)$: $(h - 4)^2 + (k - 1)^2 = (h - 6)^2 + (k - 5)^2$ gives $h + 2k = 11$', 'With $4h + k = 16$: centre $(3, 4)$, $r^2 = 10$, so $(x - 3)^2 + (y - 4)^2 = 10$'] },
        { icon: 'eye', col: 'or', title: 'The squared letter is not the axis', how: 'In $y^2 = 4ax$ the axis is the x-axis. The sign tells you which way the curve opens. The focus is inside, the directrix outside.', fig: figParab4(),
          ex: ['$x^2 = -9y$: axis along y, opens downwards', '$4a = 9$: focus $\\left(0, -\\dfrac94\\right)$, directrix $y = \\dfrac94$, latus rectum $9$'] },
        { icon: 'ruler', col: 'amber', title: 'Read $a$ from $4a$', how: 'Match the coefficient with $4a$ and divide by 4. Everything else follows from $a$.', fig: figParab(),
          ex: ['$y^2 = 8x$: $4a = 8$, so $a = 2$', 'Focus $(2, 0)$, directrix $x = -2$, latus rectum $8$ with ends $(2, \\pm 4)$'] },
        { icon: 'scale', col: 'navy', title: 'Larger denominator, longer axis', how: 'For an ellipse, the larger number under $x^2$ or $y^2$ is $a^2$ and sets the major axis.', fig: figEllY(),
          ex: ['$\\dfrac{x^2}{9} + \\dfrac{y^2}{25} = 1$: $25 \\gt 9$, so the major axis is along y, $a = 5$, $b = 3$', '$c = 4$: foci $(0, \\pm 4)$, $e = \\dfrac45$, latus rectum $\\dfrac{18}{5}$'] },
        { icon: 'swap', col: 'ok', title: 'Ellipse minus, hyperbola plus', how: 'Ellipse: $c^2 = a^2 - b^2$, so the foci are inside the curve. Hyperbola: $c^2 = a^2 + b^2$, so the foci lie beyond the vertices.', fig: figHyp(),
          ex: ['$\\dfrac{x^2}{16} - \\dfrac{y^2}{9} = 1$: $c = \\sqrt{16 + 9} = 5$, foci $(\\pm 5, 0)$', '$e = \\dfrac54$, latus rectum $\\dfrac{2 \\cdot 9}{4} = \\dfrac92$'] },
        { icon: 'plus', col: 'vio', title: 'The positive term picks the axis', how: 'For a hyperbola, $a^2$ is the number under the positive term, even when it is the smaller one.', fig: figHypY(),
          ex: ['$\\dfrac{y^2}{9} - \\dfrac{x^2}{27} = 1$: axis along y, $a = 3$, $b^2 = 27$', '$c^2 = 9 + 27 = 36$: foci $(0, \\pm 6)$, $e = 2$, latus rectum $\\dfrac{2 \\cdot 27}{3} = 18$'] },
        { icon: 'layers', col: 'teal', title: 'Any two facts fix the curve', how: 'Use $e = \\dfrac{c}{a}$, the rule for $c^2$ and the latus rectum to find $a$ and $b$.', fig: figEccLine(),
          ex: ['Ellipse, foci $(\\pm 2, 0)$, $e = \\dfrac12$: $a = 4$, $b^2 = 12$', 'Hyperbola, foci $(0, \\pm 12)$, latus rectum $36$: $b^2 = 18a$, $a^2 + 18a - 144 = 0$, $a = 6$, $b^2 = 108$'] },
        { icon: 'search', col: 'or', title: 'Focus and directrix check (JEE enrichment)', how: 'Every conic satisfies $PS = e \\cdot PM$. Use it to check a point or to find a directrix.', fig: figHypDir(),
          ex: ['On $\\dfrac{x^2}{16} - \\dfrac{y^2}{9} = 1$, $P(8, 3\\sqrt3)$ is $6$ from $S(5, 0)$', 'Directrix $x = \\dfrac{a}{e} = \\dfrac{16}{5}$: $PM = 4.8$ and $\\dfrac54 \\times 4.8 = 6$'] }
      ],
      types: { title: 'Common question types', items: [
        { name: 'Features from an equation', note: 'Foci, vertices, $e$, latus rectum', fig: figEll() },
        { name: 'Equation from features', note: 'Pick the form, then find $a$ and $b$', fig: figEllY() },
        { name: 'Circle', note: 'Complete the square; centre and radius', fig: figCircle() },
        { name: 'Sections of a cone', note: 'Compare $\\beta$ with $\\alpha$', fig: figSections() }
      ] },
      checklist: ['Can you name the section of a cone from $\\alpha$ and $\\beta$, including the degenerate cases?', 'Can you find the centre and radius of a circle by completing the square?', 'Can you give the focus, directrix and latus rectum of each of the four parabolas?', 'Can you decide the axis of an ellipse and of a hyperbola from the equation?', 'Can you find foci, vertices, $e$ and the latus rectum, and the equation from them?'],
      motto: 'Find the axis first, then a, b and c.'
    },

    map: {
      title: 'Conic Sections',
      theme: 'One cone, four curves',
      big: 'All four curves are sections of a double cone; the angle of the cutting plane decides which one you get. In standard form each has its centre or vertex at the origin, and the numbers $a$, $b$, $c$ fix its foci, axes, eccentricity $e = \\dfrac{c}{a}$ and latus rectum. The eccentricity grows from $0$ (circle) through ellipses to $1$ (parabola) and beyond (hyperbola).',
      hub: { name: 'Sections of a double cone', fig: figSections(), f: ['compare $\\beta$ with $\\alpha$', '$e = \\dfrac{c}{a}$'] },
      nodes: [
        { name: 'Degenerate conics', fig: figDegen(), key: 'point, line, pair of lines', note: 'The plane passes through the vertex.' },
        { name: 'Circle', fig: figCircle(), key: '$(x - h)^2 + (y - k)^2 = r^2$', note: 'Centre $(-g, -f)$ from the general form.' },
        { name: 'Parabola', fig: figParab(), key: '$y^2 = 4ax$', note: 'Focus $(a, 0)$, directrix $x = -a$.' },
        { name: 'Ellipse', fig: figEll(), key: '$c^2 = a^2 - b^2$', note: '$PF_1 + PF_2 = 2a$.' },
        { name: 'Hyperbola', fig: figHyp(), key: '$c^2 = a^2 + b^2$', note: '$|PF_1 - PF_2| = 2a$.' },
        { name: 'Eccentricity', fig: figEccLine(), key: '$e = \\dfrac{c}{a}$', note: '$0$, below $1$, $1$, above $1$.' },
        { name: 'Latus rectum', key: '$4a$; $\\;\\dfrac{2b^2}{a}$', note: 'Chord through a focus, at right angles to the axis.' },
        { name: 'Focus and directrix', fig: figEcc(), key: '$PS = e \\cdot PM$', note: 'In NCERT for the parabola; enrichment for the others.' }
      ],
      links: [[0, 1, 'plane through the vertex'], [1, 3, 'c = 0 gives'], [3, 4, 'minus becomes plus'], [3, 5, 'e below 1'], [4, 5, 'e above 1'], [2, 6, '4a'], [3, 6, '2b²/a'], [7, 2, 'e = 1']],
      flow: { title: 'From an equation to its features', steps: ['Bring it to standard form: divide so the right side is 1, or complete the squares', 'Find the axis: the letter not squared (parabola), the larger denominator (ellipse), the positive term (hyperbola)', 'Read $a$ and $b$, or $a$ from $4a$', 'Find $c$: $a^2 - b^2$ for the ellipse, $a^2 + b^2$ for the hyperbola', 'Write the foci, vertices, $e = \\dfrac{c}{a}$ and the latus rectum'] },
      numbers: [['$e = 1$', 'every parabola'], ['$e = \\sqrt2$', 'equilateral hyperbola, $a = b$'], ['$4a$', 'latus rectum of $y^2 = 4ax$'], ['$\\dfrac{2b^2}{a}$', 'latus rectum of the ellipse and the hyperbola'], ['$2a$', 'sum (ellipse) or difference (hyperbola) of the focal distances']],
      connect: { before: ['Chapter 9: straight lines and distance', 'Class 10: coordinate geometry'], after: ['Chapter 11: three-dimensional geometry', 'Class 12: areas under curves; JEE coordinate geometry'] }
    }
  };
})();
