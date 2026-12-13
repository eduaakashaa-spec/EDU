/* Physics Studio (Class 11), Chapter 2 Motion in a Straight Line: Quick sheet, Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   Sign convention: positive to the right, or upward for vertical motion, so free fall has a = −g. g = 9.8 m/s² unless a question gives 10 m/s².
   Graphs are plotted from their equations, so slopes, areas and tangents are to scale. Relative velocity is enrichment (JEE Main). */
(function () {
  var F = window.SX_FIG, C = F.C;
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function M(x, y, t, o) { return F.mlab(x, y, t, o); }
  function small(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 10, c: C.ink }, o || {})); }
  // graph(o, body): axes from the origin; o.x, o.y data ranges, o.m = [left, right, top, bottom], o.xt / o.yt ticks [[value, 'label']],
  // o.xl, o.yl axis names; body(g) draws with g.X, g.Y (data to svg), g.f(fn, [a, b], opts) and g.pt(x, y)
  function graph(o, body) {
    var m = o.m || [22, 14, 14, 18], w = o.w, h = o.h, x0 = o.x[0], x1 = o.x[1], y0 = o.y[0], y1 = o.y[1], bx = m[0], bw = w - m[0] - m[1], by = m[2], bh = h - m[2] - m[3];
    var g = { X: function (x) { return bx + (x - x0) / (x1 - x0) * bw; }, Y: function (y) { return by + (y1 - y) / (y1 - y0) * bh; } };
    g.f = function (fn, d, q) { q = q || {}; d = d || [x0, x1]; var a = g.X(d[0]), b = g.X(d[1]);
      return F.plot(fn, { x: d, y: [y0, y1], bx: a, by: by, bw: b - a, bh: bh, c: q.c, w: q.w, dash: q.dash, n: q.n || 120 }); };
    g.pt = function (x, y, c) { return F.dot(g.X(x), g.Y(y), c || C.or, 3); };
    g.seg = function (xa, ya, xb, yb, q) { return F.line(g.X(xa), g.Y(ya), g.X(xb), g.Y(yb), q || {}); };
    var ya = Math.round(g.Y(Math.max(y0, Math.min(y1, 0)))), xa = Math.round(g.X(Math.max(x0, Math.min(x1, 0)))), s = '';
    s += F.line(bx - 3, ya, bx + bw + 3, ya, { c: C.mut, w: 1.1 }) + F.line(xa, by + bh + 3, xa, by - 3, { c: C.mut, w: 1.1 });
    s += '<path d="M' + Math.round(bx + bw + 9) + ' ' + ya + ' l-7 -3.5 v7 z M' + xa + ' ' + Math.round(by - 9) + ' l-3.5 7 h7 z" fill="' + C.mut + '"/>';
    (o.xt || []).forEach(function (t) { var x = g.X(t[0]); s += F.line(x, ya - 2.5, x, ya + 2.5, { c: C.mut, w: 1 }) + F.lab(x, ya + (t[2] || 9), t[1], { s: 9, c: C.mut }); });
    (o.yt || []).forEach(function (t) { var y = g.Y(t[0]); s += F.line(xa - 2.5, y, xa + 2.5, y, { c: C.mut, w: 1 }) + F.lab(xa - 5, y, t[1], { s: 9, c: C.mut, a: 'end' }); });
    s += F.lab(w - 3, ya + (o.xlo || -8), o.xl || 't', { s: 10, c: C.mut, it: 1, a: 'end' }) + F.lab(xa + 6, Math.max(7, by - 6), o.yl || 'x', { s: 10, c: C.mut, it: 1, a: 'start' });
    return F.svg(w, h, s + body(g), o.label);
  }
  function shade(g, pts, col) { return '<polygon points="' + pts.map(function (p) { return g.X(p[0]).toFixed(1) + ',' + g.Y(p[1]).toFixed(1); }).join(' ') + '" fill="' + (col || 'rgba(255,107,10,.18)') + '" stroke="none"/>'; }

  // ---- figures (each a function, so every place gets its own copy)
  // position, displacement and path length on a line, to scale: O to P (+360 m) and back to Q (+240 m)
  function figPath() {
    var X = function (m) { return 18 + m * 0.44; }, s = '';
    s += F.line(X(-20), 70, X(400), 70, { c: C.ink, w: 1.4 }) + '<path d="M' + (X(400) + 6) + ' 70 l-7 -3.5 v7 z" fill="' + C.ink + '"/>';
    [0, 100, 200, 300].forEach(function (v) { s += F.line(X(v), 66, X(v), 74, { c: C.mut, w: 1 }) + small(X(v), 84, String(v), { s: 9, c: C.mut }); });
    s += F.dot(X(0), 70, C.navy, 3.5) + F.dot(X(360), 70, C.navy, 3.5) + F.dot(X(240), 70, C.navy, 3.5) + T(X(0), 98, 'O') + T(X(360), 98, 'P') + T(X(240), 98, 'Q') + small(X(400) - 2, 84, 'x (m)', { s: 9, c: C.mut, a: 'end' });
    s += F.arrow(X(0), 44, X(360), 44, { c: C.navy, w: 1.4, h: 6 }) + F.arrow(X(360), 54, X(240), 54, { c: C.navy, w: 1.4, h: 6 }) + F.line(X(360), 44, X(360), 54, { c: C.navy, w: 1.4 });
    s += F.arrow(X(0), 20, X(240), 20, { c: C.or, w: 2, h: 7 }) + small(X(120), 11, 'displacement +240 m', { c: C.or, b: 1 }) + small(X(300), 35, 'path 360 + 120 = 480 m', { c: C.navy, s: 9.5 });
    return F.svg(210, 106, s, 'a car goes from O to P at plus 360 metres and back to Q at plus 240 metres: displacement plus 240 metres, path length 480 metres');
  }
  // average velocity: the chord of the x-t graph; instantaneous velocity: the tangent
  function figChord() {
    return graph({ w: 200, h: 130, x: [0, 3.6], y: [0, 13.5], label: 'x against t for x equals t squared: the chord from t equals 1 to t equals 3 has slope 4, the average velocity' }, function (g) {
      var s = g.f(function (t) { return t * t; }, [0, 3.6]) + g.seg(0.6, -0.6, 3.4, 10.6, { c: C.navy, w: 1.4 }) + g.pt(1, 1, C.navy) + g.pt(3, 9, C.navy);
      s += g.seg(1, 1, 3, 1, { c: C.mut, w: 1, dash: 1 }) + g.seg(3, 1, 3, 9, { c: C.mut, w: 1, dash: 1 }) + M(g.X(2), g.Y(1) - 9, 'Δt') + M(g.X(3) + 12, g.Y(5), 'Δx');
      return s + T(g.X(0.15), g.Y(11.5), 'average v = Δx / Δt', { s: 10, a: 'start' });
    });
  }
  function figTangent() {
    return graph({ w: 200, h: 130, x: [0, 3.6], y: [0, 13.5], label: 'x against t for x equals t squared: the tangent at t equals 2 has slope 4, the instantaneous velocity there' }, function (g) {
      var s = g.f(function (t) { return t * t; }, [0, 3.6]) + g.seg(1.1, 0.4, 3.3, 9.2, { c: C.navy, w: 1.4 }) + g.pt(2, 4, C.navy);
      s += g.seg(2, 4, 3, 4, { c: C.mut, w: 1, dash: 1 }) + g.seg(3, 4, 3, 8, { c: C.mut, w: 1, dash: 1 }) + M(g.X(2.5), g.Y(4) + 9, '1 s') + M(g.X(3) + 14, g.Y(6), '4 m');
      return s + T(g.X(0.15), g.Y(11.5), 'v = dx/dt = slope', { s: 10, a: 'start' });
    });
  }
  // acceleration: slope of the v-t line v = 2 + 1.5 t
  function figSlope() {
    return graph({ w: 200, h: 130, x: [0, 5.4], y: [0, 10.5], yl: 'v', yt: [[2, '2']], label: 'v against t, a straight line from 2 metres per second rising 1.5 metres per second every second: its slope is the acceleration' }, function (g) {
      var s = g.f(function (t) { return 2 + 1.5 * t; }, [0, 5.2]) + g.seg(1, 3.5, 4, 3.5, { c: C.navy, w: 1.2, dash: 1 }) + g.seg(4, 3.5, 4, 8, { c: C.navy, w: 1.2, dash: 1 });
      s += M(g.X(2.5), g.Y(3.5) + 10, 'Δt') + M(g.X(4) + 13, g.Y(5.75), 'Δv');
      return s + T(g.X(0.3), g.Y(9.6), 'a = Δv / Δt', { s: 10.5, a: 'start' });
    });
  }
  // area under v-t: 0 to 10 m/s in 4 s, then 10 m/s for 6 s, area 20 + 60 = 80 m
  function figArea() {
    return graph({ w: 200, h: 120, x: [0, 11], y: [0, 13], yl: 'v', xt: [[4, '4'], [10, '10']], yt: [[10, '10']], label: 'v against t: speeding up from 0 to 10 metres per second in 4 seconds, then steady for 6 seconds; the area under the line is 20 plus 60, 80 metres' }, function (g) {
      var s = shade(g, [[0, 0], [4, 10], [10, 10], [10, 0]]) + g.seg(0, 0, 4, 10, { c: C.or, w: 2 }) + g.seg(4, 10, 10, 10, { c: C.or, w: 2 }) + g.seg(4, 0, 4, 10, { c: C.mut, w: 1, dash: 1 });
      return s + small(g.X(2.9), g.Y(3), '20 m', { c: C.navy, b: 1 }) + small(g.X(7), g.Y(5), '60 m', { c: C.navy, b: 1 });
    });
  }
  // derivation of the equations from the v-t graph: rectangle v0 t plus triangle half a t squared
  function figTrap() {
    return graph({ w: 200, h: 124, x: [0, 5.6], y: [0, 10.5], yl: 'v', xl: ' ', xt: [[5, 't']], yt: [[3, 'v₀'], [9, 'v']], label: 'v against t with constant acceleration: the area is a rectangle v nought t plus a triangle of height a t, so x equals v nought t plus half a t squared' }, function (g) {
      var s = shade(g, [[0, 0], [0, 3], [5, 3], [5, 0]], C.f2) + shade(g, [[0, 3], [5, 9], [5, 3]]) + g.f(function (t) { return 3 + 1.2 * t; }, [0, 5.2]) + g.seg(5, 0, 5, 9, { c: C.mut, w: 1, dash: 1 }) + g.seg(0, 9, 5, 9, { c: C.mut, w: 1, dash: 1 });
      return s + small(g.X(2.5), g.Y(1.5), 'v₀ t', { c: C.navy, b: 1 }) + small(g.X(3.4), g.Y(4.7), '½ a t²', { c: C.or, b: 1 }) + M(g.X(5) + 12, g.Y(6), 'at', { s: 11 });
    });
  }
  // a ball thrown up: velocity arrows change, acceleration g is always down
  function figBall() {
    var s = F.line(40, 30, 40, 100, { c: C.f3, w: 1, dash: 1 }) + F.line(160, 30, 160, 100, { c: C.f3, w: 1, dash: 1 }) + F.ground(14, 196, 103);
    function ball(x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="7" fill="' + C.or2 + '" stroke="' + C.or + '" stroke-width="1.4"/>'; }
    s += ball(40, 74) + F.vec(31, 70, 31, 46, 'v', { c: C.navy, ox: -8, oy: 12 }) + F.vec(49, 70, 49, 90, 'g', { c: C.bad, ox: 8, oy: -10 });
    s += ball(100, 22) + small(100, 8, 'v = 0', { c: C.navy, b: 1 }) + F.vec(110, 22, 110, 44, 'g', { c: C.bad, ox: 8, oy: -10 });
    s += ball(160, 56) + F.vec(151, 60, 151, 88, 'v', { c: C.navy, ox: -8, oy: -10 }) + F.vec(169, 60, 169, 80, 'g', { c: C.bad, ox: 8, oy: -10 });
    s += small(40, 118, 'going up', { c: C.ink }) + small(160, 118, 'coming down', { c: C.ink }) + small(100, 66, 'a = −g', { c: C.bad, b: 1 }) + small(100, 80, 'all the way', { c: C.bad });
    return F.svg(210, 126, s, 'a ball thrown up: its velocity points up, is zero at the top and then points down, while its acceleration g points down the whole time');
  }
  // v-t for a ball thrown up at 20 m/s with g = 10: a straight line from +20 to −20 in 4 s
  function figUp() {
    return graph({ w: 200, h: 128, x: [0, 4.6], y: [-24, 24], yl: 'v', xlo: 10, m: [26, 14, 14, 10], xt: [[2, '2', -8], [4, '4', -8]], yt: [[20, '20'], [-20, '−20']], label: 'v against t for a ball thrown up at 20 metres per second with g equal to 10: a straight line falling through zero at 2 seconds to minus 20 at 4 seconds' }, function (g) {
      var s = g.f(function (t) { return 20 - 10 * t; }, [0, 4.2]) + g.pt(2, 0, C.navy) + g.seg(0, -20, 4, -20, { c: C.f3, w: 1, dash: 1 }) + g.seg(4, -20, 4, 0, { c: C.f3, w: 1, dash: 1 });
      return s + small(g.X(2.1), g.Y(12), 'top: v = 0', { c: C.navy, a: 'start' }) + small(g.X(0.2), g.Y(-12), 'slope = −g', { c: C.or, b: 1, a: 'start' });
    });
  }
  // Galileo: from rest, distances in equal times go as 1, 3, 5, 7 (drawn to scale: positions 0, 1, 4, 9, 16 units)
  function figOdd() {
    var u = 7, y0 = 10, s = F.line(56, y0, 56, y0 + 16 * u, { c: C.f3, w: 1, dash: 1 }), k;
    for (k = 0; k <= 4; k++) {
      var y = y0 + k * k * u;
      s += '<circle cx="56" cy="' + y.toFixed(1) + '" r="5" fill="' + C.or2 + '" stroke="' + C.or + '" stroke-width="1.3"/>' + F.line(64, y, 84, y, { c: C.f3, w: 0.8 }) + small(k % 2 ? 28 : 46, y, k + ' s', { s: 9, c: C.mut, a: 'end' });
      if (k) { var yp = y0 + (k - 1) * (k - 1) * u; s += F.line(88, yp + 1, 88, y - 1, { c: C.navy, w: 1.4 }) + small(96, (yp + y) / 2, String(2 * k - 1), { c: C.navy, b: 1, a: 'start' }); }
    }
    s += T(156, 40, '1 : 3 : 5 : 7', { s: 12, c: C.or }) + small(156, 58, 'distance in each', { c: C.ink }) + small(156, 71, 'equal time interval', { c: C.ink }) + small(154, 112, 'from rest, constant a', { s: 9.5, c: C.mut });
    return F.svg(210, 128, s, 'a body falling from rest, shown at equal time steps: positions 0, 1, 4, 9 and 16 units, so the gaps grow as 1, 3, 5, 7');
  }
  // braking distance goes as the square of the speed
  function figStop() {
    function car(x, y, c) { return F.rect(x, y - 8, 22, 9, { fill: c === C.or ? C.or2 : C.f2, c: c, r: 3, w: 1.2 }) + F.circ(x + 5, y + 2, 2.6, { fill: C.ink, c: C.ink, w: 1 }) + F.circ(x + 17, y + 2, 2.6, { fill: C.ink, c: C.ink, w: 1 }); }
    var s = car(8, 30, C.navy) + F.line(32, 30, 32 + 38, 30, { c: C.navy, w: 3 }) + F.line(70, 24, 70, 36, { c: C.navy, w: 1.4 }) + small(51, 18, 'd', { c: C.navy, b: 1, it: 1 }) + small(118, 30, 'speed v', { c: C.ink, a: 'start' });
    s += car(8, 70, C.or) + F.line(32, 70, 32 + 152, 70, { c: C.or, w: 3 }) + F.line(184, 64, 184, 76, { c: C.or, w: 1.4 }) + small(108, 58, '4d', { c: C.or, b: 1, it: 1 }) + small(108, 86, 'speed 2v', { c: C.ink });
    return F.svg(210, 100, s, 'at speed v a car stops in a distance d; at twice the speed the braking distance is four times as long, drawn to scale');
  }
  // reaction time from a falling ruler
  function figRuler() {
    var s = F.rect(60, 12, 16, 92, { fill: '#fdf3df', c: C.amber, w: 1.2 }), k;
    for (k = 0; k <= 30; k += 5) s += F.line(60, 16 + k * 2.8, 60 + (k % 10 ? 4 : 7), 16 + k * 2.8, { c: C.ink, w: 0.8 });
    s += F.rect(56, 16 + 21 * 2.8 - 1, 24, 6, { fill: C.f2, c: C.navy, w: 1, r: 3 }) + F.rect(56, 14, 24, 5, { fill: C.f1, c: C.mut, w: 1, r: 2, dash: 1 });
    s += F.line(90, 16, 90, 16 + 21 * 2.8, { c: C.or, w: 1.4 }) + F.line(86, 16, 94, 16, { c: C.or, w: 1.4 }) + F.line(86, 16 + 21 * 2.8, 94, 16 + 21 * 2.8, { c: C.or, w: 1.4 }) + M(100, 16 + 10.5 * 2.8, 'd', { a: 'start' });
    s += F.vec(36, 30, 36, 70, 'g', { c: C.bad, ox: -8, oy: -18 }) + T(160, 34, 'd = ½ g t²', { s: 11 }) + T(160, 58, 't = √(2d / g)', { s: 11, c: C.or }) + small(160, 82, 'd = 21 cm gives', { c: C.ink }) + small(160, 95, 't ≈ 0.21 s', { c: C.ink, b: 1 });
    return F.svg(210, 110, s, 'a ruler dropped between fingers falls a distance d before it is caught; the time taken is the square root of 2 d over g');
  }
  // relative velocity (enrichment)
  function figRel() {
    function car(x, y, c, t) { return F.rect(x, y - 9, 30, 12, { fill: c === C.or ? C.or2 : C.f2, c: c, r: 3, w: 1.2 }) + F.circ(x + 7, y + 4, 3, { fill: C.ink, c: C.ink, w: 1 }) + F.circ(x + 23, y + 4, 3, { fill: C.ink, c: C.ink, w: 1 }) + T(x + 15, y - 3, t, { s: 9, c: c }); }
    var s = F.line(6, 54, 204, 54, { c: C.mut, w: 1 }) + F.line(6, 92, 204, 92, { c: C.mut, w: 1 }) + F.line(6, 73, 204, 73, { c: C.f3, w: 1, dash: 1 });
    s += car(30, 68, C.navy, 'A') + F.vec(64, 63, 104, 63, '20 m/s', { c: C.navy, ox: 20, oy: 0 }) + car(30, 87, C.or, 'B') + F.vec(64, 82, 94, 82, '15 m/s', { c: C.or, ox: 20, oy: 0 });
    s += T(105, 20, 'A relative to B: 20 − 15 = +5 m/s', { s: 10.5 }) + small(105, 36, 'A pulls ahead of B at 5 m/s', { c: C.ink });
    return F.svg(210, 100, s, 'car A at 20 metres per second and car B at 15 metres per second in the same direction: A moves at 5 metres per second relative to B');
  }
  // four shapes of an x-t graph (for the types row)
  function xt(kind) {
    var fn = { rest: function () { return 1.5; }, uni: function (t) { return 0.3 + t; }, up: function (t) { return 0.2 + 0.85 * t * t; }, slow: function (t) { return 0.2 + 3.4 * t - 0.85 * t * t; } }[kind];
    var cap = { rest: 'at rest', uni: 'constant v', up: 'speeding up', slow: 'slowing down' }[kind];
    return graph({ w: 110, h: 78, x: [0, 2.1], y: [0, 3.9], m: [16, 12, 12, 14], label: 'an x against t graph: ' + cap }, function (g) { return g.f(fn, [0, 2]); });
  }
  // hub: a-t, v-t and x-t for constant acceleration, linked by area and slope
  function figHub() {
    function mini(x0, kind) {
      var bx = x0, by = 20, bw = 58, bh = 66, s = F.line(bx, by + bh, bx + bw + 4, by + bh, { c: C.mut, w: 1 }) + F.line(bx, by + bh, bx, by - 4, { c: C.mut, w: 1 });
      var fn = { a: function () { return 0.5; }, v: function (t) { return 0.15 + 0.75 * t; }, x: function (t) { return 0.05 + 0.85 * t * t; } }[kind];
      s += F.plot(fn, { x: [0, 1], y: [0, 1], bx: bx, by: by, bw: bw, bh: bh, c: C.or, w: 2.2 });
      return s + F.lab(bx + 4, by - 8, kind, { s: 12, it: 1, b: 1, c: C.navy, a: 'start' }) + F.lab(bx + bw, by + bh + 9, 't', { s: 9.5, it: 1, c: C.mut });
    }
    var s = mini(10, 'a') + mini(86, 'v') + mini(162, 'x');
    s += F.arrow(44, 104, 108, 104, { c: C.ok, w: 1.6, h: 6 }) + F.arrow(122, 104, 186, 104, { c: C.ok, w: 1.6, h: 6 }) + small(115, 116, 'area under the graph', { c: C.ok, b: 1 });
    s += F.arrow(186, 128, 122, 128, { c: C.navy, w: 1.6, h: 6 }) + F.arrow(108, 128, 44, 128, { c: C.navy, w: 1.6, h: 6 }) + small(115, 140, 'slope of the graph', { c: C.navy, b: 1 });
    return F.svg(230, 148, s, 'for constant acceleration: a against t is flat, v against t is a straight line, x against t is a parabola; area goes from a to v to x, slope goes back from x to v to a');
  }

  window.SX = {
    studio: 'physics11', id: 'ch2',

    sheet: {
      title: 'Motion in a Straight Line',
      sub: 'Position, velocity and acceleration, their graphs, and the equations of uniformly accelerated motion, on one page. Graphs and the three equations carry most of the marks in school exams, JEE Main and NEET.',
      parts: [
        { name: 'Describing motion', panels: [
          { name: 'Position and displacement', fig: figPath(), f: ['$\\Delta x = x_2 - x_1$'],
            pts: ['Choose an origin and a positive direction first', 'Displacement has a sign; path length is always positive', 'Path length $\\ge |\\Delta x|$; equal only if the body never turns back'] },
          { name: 'Average velocity and speed', fig: figChord(), f: ['$\\bar v = \\dfrac{\\Delta x}{\\Delta t}$', 'Average speed $= \\dfrac{\\text{path length}}{\\text{time}}$'],
            pts: ['Average velocity is the slope of the chord of the $x$-$t$ graph', 'Average speed $\\ge$ magnitude of average velocity'] },
          { name: 'Instantaneous velocity', fig: figTangent(), f: ['$v = \\lim\\limits_{\\Delta t \\to 0}\\dfrac{\\Delta x}{\\Delta t} = \\dfrac{dx}{dt}$'],
            pts: ['Slope of the tangent to the $x$-$t$ graph', 'Speed $= |v|$ at every instant'] },
          { name: 'Acceleration', fig: figSlope(), f: ['$a = \\dfrac{dv}{dt} = \\dfrac{d^2x}{dt^2}$', 'Unit: m s⁻²'],
            pts: ['Slope of the $v$-$t$ graph', '$a$ and $v$ in the same direction: speeding up; opposite: slowing down', 'Negative $a$ does not always mean slowing down'] },
          { name: 'Area under the graph', fig: figArea(), f: ['Displacement $=$ area under $v$-$t$', 'Change in $v$ $=$ area under $a$-$t$'],
            pts: ['Area below the time axis counts as negative', 'For distance, add the magnitudes of the areas'] }
        ] },
        { name: 'Uniform acceleration', panels: [
          { name: 'Kinematic equations', given: '$a$ constant', fig: figTrap(), f: ['$v = v_0 + at$', '$x - x_0 = v_0 t + \\tfrac{1}{2}at^2$', '$v^2 = v_0^2 + 2a(x - x_0)$', '$x - x_0 = \\dfrac{(v_0 + v)}{2}\\,t$'],
            pts: ['Pick the equation that leaves out the quantity you do not know', 'Not valid when $a$ changes'] },
          { name: 'Free fall', fig: figBall(), f: ['$a = -g$, upward positive', '$g = 9.8\\ \\text{m s}^{-2}$'],
            pts: ['Air resistance neglected', '$a = g$ downward even at the top, where only $v = 0$'] },
          { name: 'Thrown straight up', given: '$v_0$ up', fig: figUp(), f: ['Time to top $= \\dfrac{v_0}{g}$', 'Height $H = \\dfrac{v_0^2}{2g}$'],
            pts: ['Time up $=$ time down to the same level', 'Returns with the same speed, pointing down'] },
          { name: 'Galileo\'s odd numbers', fig: figOdd(), f: ['$s_n = \\tfrac{g}{2}(2n - 1)$', 'Distance in the $n$th second, from rest'],
            pts: ['Distances in equal successive times: $1 : 3 : 5 : 7 : \\dots$', 'Total distances: $1 : 4 : 9 : 16$'] },
          { name: 'Stopping distance', fig: figStop(), f: ['$d_s = \\dfrac{v_0^2}{2a}$'],
            pts: ['$a$ is the size of the deceleration', 'Double the speed, four times the distance', 'Add $v_0 t_r$ for the reaction time'] },
          { name: 'Reaction time', fig: figRuler(), f: ['$t_r = \\sqrt{\\dfrac{2d}{g}}$'],
            pts: ['A falling ruler starts from rest', 'Typical $t_r$ is about $0.2$ s'] },
          { name: 'Relative velocity (enrichment, JEE Main)', fig: figRel(), f: ['$v_{AB} = v_A - v_B$', '$v_{BA} = -v_{AB}$'],
            pts: ['Same direction: speeds subtract; opposite: they add'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['Slope goes down the chain $x \\to v \\to a$; area goes up $a \\to v \\to x$', 'Thrown up and caught at the same level: total time $\\dfrac{2v_0}{g}$', 'From rest: distance in the $n$th second $\\propto 2n - 1$'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Taking $a = 0$ at the top of a throw: only $v = 0$ there', 'Mixing signs: fix up or right as positive and keep it', 'Using the three equations when $a$ is not constant', 'Leaving speeds in km/h: multiply by $\\tfrac{5}{18}$'] },
        { kind: 'key', title: 'Graph rules', items: ['$x$-$t$ straight: constant $v$; curved up: $a \\gt 0$', '$v$-$t$ straight: constant $a$', '$v$-$t$ crossing the time axis: the body turns back'] }
      ]
    },

    tips: {
      title: 'Motion in a Straight Line',
      tagline: 'Fix a positive direction, then let slope and area do the work.',
      about: { text: 'Motion along a line is described by <b>position</b> $x$, <b>velocity</b> $v = \\dfrac{dx}{dt}$ and <b>acceleration</b> $a = \\dfrac{dv}{dt}$. Graphs link them: slope takes you from $x$ to $v$ to $a$, and area takes you back. When $a$ is constant, three equations answer almost every question.', fig: figHub() },
      example: { text: 'A ball is thrown up at $20$ m/s from the top of a $25$ m building ($g = 10\\ \\text{m s}^{-2}$, up positive). It rises $\\dfrac{20^2}{2 \\times 10} = 20$ m. For the ground, $-25 = 20t - 5t^2$, so $t^2 - 4t - 5 = 0$ and $t = 5$ s.', fig: figUp() },
      remember: ['Write the sign convention at the top of every answer', 'The three equations need constant acceleration', 'Area below the time axis is negative displacement'],
      tips: [
        { icon: 'graph', col: 'navy', title: 'Slope gives the rate', how: 'Velocity is the slope of the $x$-$t$ graph; acceleration is the slope of the $v$-$t$ graph. A chord gives the average, a tangent gives the instant.', fig: figTangent(),
          ex: ['$x = t^2$: from $t = 1$ s to $3$ s, $\\bar v = \\dfrac{9 - 1}{3 - 1} = 4$ m/s', 'At $t = 2$ s, $v = 2t = 4$ m/s'] },
        { icon: 'layers', col: 'or', title: 'Area gives the change', how: 'Split the region under the $v$-$t$ graph into rectangles and triangles and add their areas.', fig: figArea(),
          ex: ['$0$ to $10$ m/s in $4$ s: $\\tfrac{1}{2} \\times 4 \\times 10 = 20$ m', 'Then $10$ m/s for $6$ s: $60$ m. Total $80$ m'] },
        { icon: 'target', col: 'ok', title: 'Leave out the unknown', how: 'No time given or asked: use $v^2 = v_0^2 + 2ax$. No final velocity: use $x = v_0 t + \\tfrac{1}{2}at^2$. No distance: use $v = v_0 + at$.', fig: figTrap(),
          ex: ['From rest, $a = 2\\ \\text{m s}^{-2}$, $x = 100$ m: $v = \\sqrt{2 \\times 2 \\times 100} = 20$ m/s', 'Time: $t = \\dfrac{20}{2} = 10$ s'] },
        { icon: 'compass', col: 'teal', title: 'One sign convention', how: 'Take up as positive. Then $a = -g$ throughout the flight, and a position below the start is negative.', fig: figBall(),
          ex: ['Thrown up at $14.7$ m/s, $g = 9.8$: $t_{top} = \\dfrac{14.7}{9.8} = 1.5$ s', '$H = \\dfrac{14.7^2}{2 \\times 9.8} = 11.025 \\approx 11.0$ m'] },
        { icon: 'clock', col: 'vio', title: 'Odd numbers from rest', how: 'Starting from rest with constant $a$, the distances in successive equal intervals are in the ratio $1 : 3 : 5 : 7$.', fig: figOdd(),
          ex: ['Falling from rest, $g = 9.8$: first second $4.9$ m', 'Third second: $5 \\times 4.9 = 24.5$ m'] },
        { icon: 'bolt', col: 'amber', title: 'Braking goes as speed squared', how: 'Stopping from $v_0$ with deceleration $a$ takes $\\dfrac{v_0^2}{2a}$. Change the speed by a factor $n$ and the distance changes by $n^2$.', fig: figStop(),
          ex: ['$54$ km/h $= 15$ m/s, $a = 6\\ \\text{m s}^{-2}$: $d = \\dfrac{225}{12} = 18.75$ m', 'At $30$ m/s: $4 \\times 18.75 = 75$ m'] },
        { icon: 'eye', col: 'navy', title: 'Time from a falling ruler', how: 'The ruler falls from rest, so $d = \\tfrac{1}{2}gt^2$ and $t = \\sqrt{\\dfrac{2d}{g}}$.', fig: figRuler(),
          ex: ['$d = 21.0$ cm: $t = \\sqrt{\\dfrac{2 \\times 0.21}{9.8}} = 0.207 \\approx 0.21$ s'] },
        { icon: 'split', col: 'or', title: 'Distance is not displacement', how: 'When the body turns back, find where $v = 0$, work out each part, then add magnitudes for the distance.', fig: figPath(),
          ex: ['O to P ($+360$ m) and back to Q ($+240$ m): displacement $+240$ m', 'Path length $360 + 120 = 480$ m'] },
        { icon: 'swap', col: 'ok', title: 'Relative velocity (enrichment)', how: 'Subtract velocities with their signs: $v_{AB} = v_A - v_B$.', fig: figRel(),
          ex: ['Same direction, $20$ and $15$ m/s: $v_{AB} = +5$ m/s', 'Opposite directions, $20$ and $-15$ m/s: $v_{AB} = 35$ m/s'] }
      ],
      types: { title: 'Read an $x$-$t$ graph', items: [
        { name: 'At rest', note: 'flat line, $v = 0$', fig: xt('rest') },
        { name: 'Constant velocity', note: 'straight sloping line', fig: xt('uni') },
        { name: 'Speeding up', note: 'slope grows, $a \\gt 0$', fig: xt('up') },
        { name: 'Slowing down', note: 'slope shrinks, $a \\lt 0$', fig: xt('slow') }
      ] },
      checklist: ['Can you tell displacement from path length on a round trip?', 'Can you find average and instantaneous velocity from an $x$-$t$ graph?', 'Can you derive all three equations from the $v$-$t$ graph?', 'Can you solve a throw from the top of a building with one sign convention?', 'Can you find stopping distance and reaction time?'],
      motto: 'Sign first, equation second, units always.'
    },

    map: {
      title: 'Motion in a Straight Line',
      theme: 'Slope and area link $x$, $v$ and $a$',
      big: 'Position, velocity and acceleration are three views of one motion. The slope of each graph gives the next quantity down; the area under each graph gives the one above. When the acceleration is constant, this becomes three simple equations.',
      hub: { name: 'Graphs of motion', fig: figHub(), f: ['$v = \\dfrac{dx}{dt},\\ a = \\dfrac{dv}{dt}$', '$\\Delta x =$ area under $v$-$t$', '$v = v_0 + at$'] },
      nodes: [
        { name: 'Position and displacement', fig: figPath(), key: '$\\Delta x = x_2 - x_1$', note: 'Signed, unlike path length.' },
        { name: 'Average velocity', fig: figChord(), key: '$\\bar v = \\dfrac{\\Delta x}{\\Delta t}$', note: 'Slope of a chord.' },
        { name: 'Instantaneous velocity', key: '$v = \\dfrac{dx}{dt}$', note: 'Slope of the tangent.' },
        { name: 'Acceleration', fig: figSlope(), key: '$a = \\dfrac{dv}{dt}$', note: 'Slope of the $v$-$t$ graph.' },
        { name: 'Kinematic equations', fig: figTrap(), key: '$v^2 = v_0^2 + 2ax$', note: 'Only for constant $a$.' },
        { name: 'Free fall', fig: figBall(), key: '$a = -g$', note: 'Same $g$ going up, at the top and coming down.' },
        { name: 'Stopping and reaction', fig: figStop(), key: '$d = v_0 t_r + \\dfrac{v_0^2}{2a}$', note: 'Speed counts twice: once in each term.' },
        { name: 'Relative velocity', key: '$v_{AB} = v_A - v_B$', note: 'Enrichment for JEE Main.' }
      ],
      links: [[0, 1, 'divided by time gives'], [1, 2, 'shrink the interval to get'], [2, 3, 'its rate of change is'], [3, 4, 'kept constant gives'], [4, 5, 'with $a = -g$ describe'], [4, 6, 'with $v = 0$ give']],
      flow: { title: 'How to solve a kinematics problem', steps: ['Draw the motion and mark the positive direction', 'List $v_0$, $v$, $a$, $t$, $x$ with signs, in SI units', 'Check that $a$ is constant', 'Choose the equation without the unknown you do not need', 'Solve, then check the sign and size of the answer'] },
      numbers: [['$9.8\\ \\text{m s}^{-2}$', '$g$ near the Earth'], ['$1 : 3 : 5 : 7$', 'distances in equal times from rest'], ['$\\dfrac{5}{18}$', 'km/h to m/s'], ['about $0.2$ s', 'a typical reaction time'], ['$\\times 4$', 'braking distance when speed doubles']],
      connect: { before: ['Chapter 1: SI units', 'Class 9: equations of motion'], after: ['Chapter 3: the same ideas along x and y', 'Chapter 4: forces cause acceleration'] }
    }
  };
})();
