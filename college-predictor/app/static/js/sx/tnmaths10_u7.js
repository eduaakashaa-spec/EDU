/* Maths Studio (TN Class 10), Unit 7 Mensuration: Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   Samacheer Kalvi Class 10 Mathematics, Unit 7. Every figure is a function, so each place that shows it gets a fresh copy.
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

  // ---- solids. Each is drawn to scale from its radius and height; ellipses are circles seen from above (ry = 0.3 rx).
  var E = 0.3;
  function P(x, y) { return r1(x) + ' ' + r1(y); }
  // back half of a horizontal circle (dashed, hidden) and front half (solid)
  function backArc(cx, cy, r, o) { return F.path('M' + P(cx - r, cy) + ' A' + P(r, r * E) + ' 0 0 1 ' + P(cx + r, cy), Object.assign({ dash: 1, w: 1.1, c: C.mut }, o || {})); }
  function frontArc(cx, cy, r, o) { return F.path('M' + P(cx - r, cy) + ' A' + P(r, r * E) + ' 0 0 0 ' + P(cx + r, cy), o); }
  function cyl(cx, by, r, h, o) {
    o = o || {}; var ty = by - h, ry = r * E;
    var s = F.path('M' + P(cx - r, ty) + ' L' + P(cx - r, by) + ' A' + P(r, ry) + ' 0 0 0 ' + P(cx + r, by) + ' L' + P(cx + r, ty) + ' Z', { fill: o.fill || C.f1, c: o.c || C.navy });
    s += backArc(cx, by, r);
    if (!o.noTop) s += F.ell(cx, ty, r, ry, o.top || C.f2, o.c || C.navy);
    return s;
  }
  // cone with its base centre at (cx, by); silhouette lines meet the base ellipse where they are tangent to it
  function cone(cx, by, r, h, o) {
    o = o || {}; var ry = r * E, ty = -ry * ry / h, tx = r * Math.sqrt(1 - ty * ty / (ry * ry)), A = [cx, by - h];
    var s = F.path('M' + P(A[0], A[1]) + ' L' + P(cx - tx, by + ty) + ' A' + P(r, ry) + ' 0 1 0 ' + P(cx + tx, by + ty) + ' Z', { fill: o.fill || C.f1, c: o.c || C.navy });
    if (!o.noBack) s += F.path('M' + P(cx - tx, by + ty) + ' A' + P(r, ry) + ' 0 0 1 ' + P(cx + tx, by + ty), { dash: 1, w: 1.1, c: C.mut });
    return s;
  }
  // dome (flat face down) and bowl (flat face up)
  function dome(cx, by, r, o) {
    o = o || {};
    return F.path('M' + P(cx - r, by) + ' A' + P(r, r) + ' 0 0 1 ' + P(cx + r, by) + ' A' + P(r, r * E) + ' 0 0 1 ' + P(cx - r, by) + ' Z', { fill: o.fill || C.f1, c: o.c || C.navy }) + backArc(cx, by, r);
  }
  function bowl(cx, ty, r, o) {
    o = o || {};
    return F.path('M' + P(cx - r, ty) + ' A' + P(r, r) + ' 0 0 0 ' + P(cx + r, ty), { fill: o.fill || C.f1, c: o.c || C.navy }) + F.ell(cx, ty, r, r * E, o.top || C.f2, o.c || C.navy);
  }
  function ball(cx, cy, r, o) {
    o = o || {};
    return F.circ(cx, cy, r, { fill: o.fill || C.f1, c: o.c || C.navy }) + backArc(cx, cy, r) + frontArc(cx, cy, r, { w: 1.1, c: C.mut });
  }
  function dim(a, b, t, o) { o = o || {}; return seg(a, b, { c: o.c || C.or, w: 1.3, dash: o.dash }) + (t ? M(o.x == null ? at(a, b, 0.5)[0] : o.x, o.y == null ? at(a, b, 0.5)[1] : o.y, t, Object.assign({ s: 11, c: o.c || C.or }, o.lab || {})) : ''); }

  // hub: cone, hemisphere and cylinder with the same radius r and height r (26 px)
  function figHub() {
    var r = 26, by = 92, s = '';
    s += cone(40, by, r, r) + dome(118, by, r) + cyl(196, by, r, r);
    s += dim([40, by], [40 + r, by], '', { dash: 1 }) + dim([40, by], [40, by - r], '', { dash: 1 }) + M(53, by - 9, 'r', { s: 10.5, c: C.or }) + M(34, by - 13, 'r', { s: 10.5, c: C.or });
    s += dim([196 + r + 6, by], [196 + r + 6, by - r], 'r', { x: 196 + r + 13, lab: { s: 10.5 } });
    s += T(40, 116, 'cone', { s: 10, b: 0, c: C.ink }) + T(118, 116, 'hemisphere', { s: 10, b: 0, c: C.ink }) + T(196, 116, 'cylinder', { s: 10, b: 0, c: C.ink });
    s += T(40, 132, '⅓πr³', { s: 11, c: C.or }) + T(118, 132, '⅔πr³', { s: 11, c: C.or }) + T(196, 132, 'πr³', { s: 11, c: C.or });
    s += T(118, 22, 'volumes 1 : 2 : 3', { s: 11, c: C.navy });
    return F.svg(242, 142, s, 'a cone, a hemisphere and a cylinder drawn to scale with the same radius r and the same height r: their volumes are one third, two thirds and one times pi r cubed, in the ratio 1 : 2 : 3');
  }
  // cylinder r = 7 cm, h = 10 cm (4 px per cm)
  function figCyl() {
    var k = 4, r = 7 * k, h = 10 * k, cx = 42, by = 96, s = cyl(cx, by, r, h);
    s += dim([cx, by - h], [cx + r, by - h], 'r = 7', { y: by - h - 15 }) + F.dot(cx, by - h, C.or, 2) + dim([cx + r + 7, by], [cx + r + 7, by - h], 'h = 10', { x: cx + r + 10, lab: { a: 'start' } });
    s += T(162, 66, 'CSA = 440 cm²', { s: 10, c: C.or }) + T(162, 84, 'V = 1540 cm³', { s: 10, c: C.or });
    return F.svg(210, 110, s, 'a cylinder of radius 7 cm and height 10 cm drawn to scale: curved surface area 2 pi r h = 440 square cm and volume pi r squared h = 1540 cubic cm');
  }
  // cone r = 6, h = 8, l = 10 (5 px per cm)
  function figCone() {
    var k = 5, r = 6 * k, h = 8 * k, cx = 66, by = 92, s = cone(cx, by, r, h);
    s += dim([cx, by], [cx, by - h], '', { dash: 1 }) + dim([cx, by], [cx + r, by], '', { dash: 1 }) + rt([cx, by], [cx, by - h], [cx + r, by], 6, C.or) + seg([cx, by - h], [cx + r, by], { c: C.or, w: 1.6 });
    s += M(cx - 24, by - h * 0.75, 'h = 8', { s: 10.5, c: C.or, a: 'end' }) + M(cx + r / 2, by + 13, 'r = 6', { s: 10.5, c: C.or }) + M(cx + r / 2 + 10, by - h / 2 - 4, 'l = 10', { s: 10.5, c: C.or, a: 'start' });
    s += T(170, 50, 'l² = 6² + 8²', { s: 10, b: 0, c: C.ink }) + T(170, 68, 'CSA = πrl', { s: 10, c: C.navy }) + T(170, 84, '= 60π cm²', { s: 10, c: C.or });
    return F.svg(218, 114, s, 'a cone of radius 6 and height 8 drawn to scale, with the right triangle formed by the height, the radius and the slant height 10; its curved surface area is pi r l = 60 pi square cm');
  }
  // sphere and bowl-shaped hemisphere, both radius 26 px
  function figSph() {
    var r = 26, s = ball(44, 50, r) + bowl(140, 34, r);
    s += dim([44, 50], [44 + r * 0.7071, 50 - r * 0.7071], 'r', { x: 47, y: 33 }) + F.dot(44, 50, C.or, 2) + dim([140, 34], [140 + r, 34], 'r', { y: 18 }) + F.dot(140, 34, C.or, 2);
    s += T(44, 94, 'sphere 4πr²', { s: 10, c: C.or }) + T(140, 78, 'hemisphere', { s: 10, b: 0, c: C.ink }) + T(140, 94, 'TSA 3πr²', { s: 10, c: C.or });
    return F.svg(196, 104, s, 'a sphere of radius r with surface area 4 pi r squared, and a solid hemisphere of the same radius with total surface area 3 pi r squared: curved part 2 pi r squared plus the flat circle pi r squared');
  }
  // frustum R = 6, r = 3, h = 4, l = 5 (8 px per cm); the dashed tip is the small cone cut away, apex 8 cm above the base
  function figFrus() {
    var k = 8, R = 6 * k, r = 3 * k, h = 4 * k, cx = 92, by = 100, ty = by - h, ay = by - 8 * k, s = '';
    s += seg([cx - r, ty], [cx, ay], { dash: 1, c: C.mut, w: 1.1 }) + seg([cx + r, ty], [cx, ay], { dash: 1, c: C.mut, w: 1.1 });
    s += F.path('M' + P(cx - r, ty) + ' L' + P(cx - R, by) + ' A' + P(R, R * E) + ' 0 0 0 ' + P(cx + R, by) + ' L' + P(cx + r, ty) + ' Z', { fill: C.f1 }) + backArc(cx, by, R) + F.ell(cx, ty, r, r * E, C.f2);
    s += dim([cx, by], [cx + R, by], '', { dash: 1 }) + M(cx + R + 6, by + 5, 'R = 6', { s: 10, c: C.or, a: 'start' }) + dim([cx, ty], [cx - r, ty], '', { dash: 1 }) + M(cx - r - 5, ty - 7, 'r = 3', { s: 10, c: C.or, a: 'end' });
    s += dim([cx - R - 8, by], [cx - R - 8, ty], '', {}) + M(cx - R - 11, (by + ty) / 2, 'h = 4', { s: 10, c: C.or, a: 'end' }) + M(cx + (R + r) / 2 + 8, (by + ty) / 2, 'l = 5', { s: 10, c: C.or, a: 'start' });
    s += T(122, 24, 'V = ⅓πh(R² + Rr + r²)', { s: 9.5, c: C.navy, a: 'start' }) + T(132, 42, '= 84π = 264 cm³', { s: 10, c: C.or, a: 'start' });
    return F.svg(244, 120, s, 'a frustum with bottom radius 6, top radius 3 and height 4 drawn to scale, so its slant height is 5; dashed lines complete the small cone that was cut away; volume 84 pi = 264 cubic cm');
  }
  // tent: cylinder topped by a cone of the same radius; the circle where they join is hidden
  function figTent() {
    var r = 34, hc = 30, hk = 26, cx = 48, by = 96, jy = by - hc, s = '';
    s += cyl(cx, by, r, hc, { noTop: 1 }) + cone(cx, jy, r, hk, { noBack: 1 }) + frontArc(cx, jy, r, { w: 1.1, c: C.navy });
    s += T(156, 30, 'cone on a cylinder', { s: 9.5, b: 0, c: C.ink }) + T(156, 46, 'canvas', { s: 10, b: 0, c: C.ink }) + T(156, 62, '= 2πrh + πrl', { s: 10.5, c: C.or }) + T(156, 80, 'no circle at the join', { s: 9.5, b: 0, c: C.ink });
    return F.svg(214, 108, s, 'a tent made of a cylinder with a cone of the same radius on top: the canvas is the curved surface of the cylinder plus the curved surface of the cone, and the circle where they join is not part of the surface');
  }
  // recasting: sphere of radius 6 cm into a cylinder of radius 4 cm, height 18 cm (3 px per cm)
  function figRecast() {
    var k = 3, s = ball(30, 64, 6 * k) + F.arrow(56, 64, 86, 64, { c: C.or }) + cyl(112, 94, 4 * k, 18 * k);
    s += dim([30, 64], [42.7, 51.3], '6', { x: 32, y: 50, lab: { s: 10 } }) + F.dot(30, 64, C.or, 2) + dim([112, 94 - 18 * k], [124, 94 - 18 * k], '4', { y: 94 - 18 * k - 10, lab: { s: 10 } }) + dim([132, 94], [132, 94 - 18 * k], '18', { x: 136, lab: { s: 10, a: 'start' } });
    s += T(186, 46, '⁴⁄₃π × 6³', { s: 10, c: C.navy }) + T(186, 62, '= π × 4² × h', { s: 10, c: C.navy }) + T(186, 80, 'h = 18 cm', { s: 10.5, c: C.or });
    return F.svg(230, 106, s, 'a metal sphere of radius 6 cm melted and recast into a cylinder of radius 4 cm, drawn to scale: equal volumes, four thirds pi times 6 cubed = pi times 4 squared times h, give h = 18 cm');
  }
  // hollow cylinder: outer R, inner r
  function figHollow() {
    var R = 30, r = 18, h = 46, cx = 44, by = 94, ty = by - h, s = cyl(cx, by, R, h, { top: C.f1 });
    s += F.ell(cx, ty, r, r * E, C.paper) + F.dot(cx, ty, C.or, 2) + seg([cx, ty], [cx - r, ty], { c: C.or, w: 1.3 }) + seg([cx, ty], [cx + R, ty], { c: C.or, w: 1.3, dash: 1 });
    s += M(cx - 10, ty - 15, 'r', { s: 11, c: C.or }) + M(cx + 22, ty - 15, 'R', { s: 11, c: C.or });
    s += T(150, 50, 'V = π(R² − r²)h', { s: 10, c: C.or }) + T(150, 68, 'thickness = R − r', { s: 10, b: 0, c: C.ink });
    return F.svg(206, 106, s, 'a hollow cylinder, like a pipe, with outer radius R and inner radius r: its volume is pi times (R squared minus r squared) times h, and its thickness is R minus r');
  }

  window.SX = {
    studio: 'tnmaths10', id: 'u7',
    map: {
      title: 'Mensuration',
      theme: 'Measure the outside, then the inside',
      big: 'Every solid in this unit is built on a circle: cylinder, cone, sphere, hemisphere and frustum. Surface area (in cm²) covers the outside and volume (in cm³) fills the inside. Combined solids add their parts and drop hidden faces; melting and recasting keep the volume the same.',
      hub: { name: 'Solids on a circle', fig: figHub(),
        f: ['Cylinder $V = \\pi r^{2}h$, cone $V = \\frac{1}{3}\\pi r^{2}h$', 'Sphere $V = \\frac{4}{3}\\pi r^{3}$, hemisphere $V = \\frac{2}{3}\\pi r^{3}$', 'Area in square units, volume in cubic units'] },
      nodes: [
        { name: 'Cylinder', fig: figCyl(), key: 'CSA $= 2\\pi rh$, $V = \\pi r^{2}h$', note: 'TSA adds the two circles: $2\\pi r(h + r)$.' },
        { name: 'Cone and slant height', fig: figCone(), key: '$l = \\sqrt{r^{2} + h^{2}}$', note: 'CSA $= \\pi rl$; the volume uses $h$, not $l$.' },
        { name: 'Sphere and hemisphere', fig: figSph(), key: '$4\\pi r^{2}$ and $3\\pi r^{2}$', note: 'A solid hemisphere adds its flat face $\\pi r^{2}$ to the curved $2\\pi r^{2}$.' },
        { name: 'Frustum', fig: figFrus(), key: '$V = \\frac{1}{3}\\pi h(R^{2} + Rr + r^{2})$', note: 'A cone with its top cut off parallel to the base; CSA $= \\pi(R + r)l$.' },
        { name: 'Combined solids', fig: figTent(), key: 'add the visible surfaces; add all the volumes', note: 'Leave out any face where two parts join.' },
        { name: 'Melting and recasting', fig: figRecast(), key: 'volume before $=$ volume after', note: 'The surface area changes; the volume does not.' },
        { name: 'Flow through a pipe', key: 'volume each hour $= \\pi r^{2} \\times$ distance flowed in an hour', note: 'Change cm to m and km/h to m/h before you multiply.' },
        { name: 'Hollow solids', fig: figHollow(), key: 'outer volume $-$ inner volume', note: 'Pipe: $\\pi(R^{2} - r^{2})h$; hollow sphere: $\\frac{4}{3}\\pi(R^{3} - r^{3})$.' }
      ],
      links: [[0, 7, 'remove a smaller one from inside for'], [1, 3, 'cut parallel to the base leaves a'], [0, 4, 'with a cone on top makes a tent, one of the'], [2, 4, 'on a cone makes a toy, one of the'], [0, 5, 'any solid can be melted into a'], [5, 6, 'the same volume rule gives'], [1, 2, 'same $r$ and $h = r$: half the volume of a hemisphere']],
      flow: { title: 'How to solve a combined solid or recasting problem', steps: ['Sketch the object and name each solid in it', 'Write every length in one unit; halve any diameter', 'Surface: add only the faces you can see. Volume: add every part', 'Recasting: set volume before equal to volume after and cancel $\\pi$', 'Put in $\\pi = \\frac{22}{7}$ last and give the answer with its unit'] },
      numbers: [['$1 : 2 : 3$', 'volumes of a cone, a hemisphere and a cylinder with the same $r$ and $h = r$'], ['$\\frac{1}{3}$', 'a cone holds this part of the cylinder on the same base and height'], ['$1000$', 'cm³ in one litre'], ['$1000$', 'litres in one cubic metre'], ['$\\frac{22}{7}$', 'value of $\\pi$ unless the question says $3.14$']],
      connect: { before: ['Class 9: areas of circles and plane figures', 'Unit 4: Pythagoras theorem for the slant height'], after: ['Unit 8: data from measurements', 'Class 12: volumes by integration'] }
    }
  };
})();
