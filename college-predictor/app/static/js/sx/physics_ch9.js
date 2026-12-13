/* Physics Studio (Class 12), Chapter 9 Ray Optics and Optical Instruments: Quick sheet, Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   Ray diagrams are computed from the mirror and lens formulas (New Cartesian sign convention, light from the left), so every ray meets the image. */
(function () {
  var F = window.SX_FIG, C = F.C, RC = C.bad;
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function M(x, y, t, o) { return F.mlab(x, y, t, o); }
  // a ray segment with a small arrowhead half way; o.dash for a virtual (traced back) ray, which gets no head
  function seg(x1, y1, x2, y2, o) {
    o = o || {}; var c = o.c || RC;
    if (o.dash) return F.line(x1, y1, x2, y2, { c: c, w: 1.1, dash: 1 });
    var a = Math.atan2(y2 - y1, x2 - x1), mx = (x1 + x2) / 2 + 3 * Math.cos(a), my = (y1 + y2) / 2 + 3 * Math.sin(a), h = 5;
    return F.line(x1, y1, x2, y2, { c: c, w: o.w || 1.4 }) + '<path d="M' + mx.toFixed(1) + ' ' + my.toFixed(1) + ' L' + (mx - h * Math.cos(a - 0.45)).toFixed(1) + ' ' + (my - h * Math.sin(a - 0.45)).toFixed(1) + ' L' + (mx - h * Math.cos(a + 0.45)).toFixed(1) + ' ' + (my - h * Math.sin(a + 0.45)).toFixed(1) + ' Z" fill="' + c + '"/>';
  }
  // from (x,y) along (dx,dy) to the edge of a W × H box (6 px margin)
  function go(x, y, dx, dy, W, H) {
    var t = 1e9; if (dx > 0) t = Math.min(t, (W - 6 - x) / dx); if (dx < 0) t = Math.min(t, (6 - x) / dx); if (dy > 0) t = Math.min(t, (H - 6 - y) / dy); if (dy < 0) t = Math.min(t, (6 - y) / dy);
    return [x + dx * t, y + dy * t];
  }
  function obj(x, y0, yt) { return F.arrow(x, y0, x, yt, { c: C.navy, w: 2.2, h: 6 }); }
  function img(x, y0, yt, virt) { return F.arrow(x, y0, x, yt, { c: C.or, w: 2.2, h: 6, dash: virt }); }
  function mark(x, y0, t, W, up) { return x > 8 && x < W - 8 ? F.dot(x, y0, C.ink, 2.4) + T(x, y0 + (up ? -11 : 11), t, { s: 10, c: C.ink }) : ''; }
  // thin lens at x0 (f in px, + convex), object at u (px, negative), height ho
  function lensFig(W, H, x0, y0, f, u, ho, lh, two) {
    var v = 1 / (1 / f + 1 / u), m = v / u, xo = x0 + u, yt = y0 - ho, xi = x0 + v, yi = y0 - m * ho, s = F.line(4, y0, W - 4, y0, { c: C.mut, w: 1 }), e, e2;
    s += F.lens(x0, y0, lh, { kind: f < 0 ? 'concave' : 'convex' }) + mark(x0 - f, y0, 'F', W) + mark(x0 + f, y0, 'F', W, 1) + (two ? mark(x0 - 2 * f, y0, '2F', W) + mark(x0 + 2 * f, y0, '2F', W, 1) : '');
    s += seg(xo, yt, x0, yt);
    if (f > 0 && v > 0) { e = go(x0, yt, xi - x0, yi - yt, W, H); s += seg(x0, yt, e[0], e[1]); }
    else if (f > 0) { e = go(x0, yt, f, ho, W, H); s += seg(x0, yt, e[0], e[1]) + seg(x0, yt, xi, yi, { dash: 1 }); }
    else { e = go(x0, yt, -f, -ho, W, H); s += seg(x0, yt, e[0], e[1]) + seg(x0 + f, y0, x0, yt, { dash: 1 }); }
    e2 = go(x0, y0, x0 - xo, y0 - yt, W, H); s += seg(xo, yt, x0, y0) + seg(x0, y0, e2[0], e2[1]);
    if (f > 0 && v < 0) s += seg(xo, yt, xi, yi, { dash: 1 });
    return s + obj(xo, y0, yt) + img(xi, y0, yi, v < 0);
  }
  // spherical mirror with its pole at x0, facing left (f in px, negative for concave), object at u (negative)
  function mirrorFig(W, H, x0, y0, f, u, ho, mh) {
    var v = 1 / (1 / f - 1 / u), m = -v / u, xo = x0 + u, yt = y0 - ho, xi = x0 + v, yi = y0 - m * ho, sg = f < 0 ? 1 : -1, s = F.line(4, y0, W - 4, y0, { c: C.mut, w: 1 }), e, k;
    s += F.path('M' + (x0 - 4 * sg) + ' ' + (y0 - mh) + ' Q' + (x0 + 4 * sg) + ' ' + y0 + ' ' + (x0 - 4 * sg) + ' ' + (y0 + mh), { c: C.navy, w: 2.4 });
    for (k = -mh + 6; k <= mh - 2; k += 9) s += F.line(x0 + 1 + (f < 0 ? 0 : 3), y0 + k, x0 + 7 + (f < 0 ? 0 : 3), y0 + k - 5, { c: C.mut, w: 1 });
    s += mark(x0 + f, y0, 'F', W) + mark(x0 + 2 * f, y0, 'C', W) + T(x0 - 7, y0 + 11, 'P', { s: 10, c: C.ink }) + seg(xo, yt, x0, yt);
    if (f < 0 && v < 0) {
      e = go(x0, yt, xi - x0, yi - yt, W, H); var yF = yt + (y0 - yt) * (x0 - xo) / (x0 + f - xo);
      s += seg(x0, yt, e[0], e[1]) + seg(xo, yt, x0, yF) + seg(x0, yF, 6, yF);
    } else {
      e = f < 0 ? go(x0, yt, f, ho, W, H) : go(x0, yt, -f, -ho, W, H);
      s += seg(x0, yt, e[0], e[1]) + (f < 0 ? seg(x0, yt, xi, yi, { dash: 1 }) : seg(x0, yt, x0 + f, y0, { dash: 1 }));
      var e3 = go(x0, y0, u, ho, W, H); s += seg(xo, yt, x0, y0) + seg(x0, y0, e3[0], e3[1]) + seg(x0, y0, xi, yi, { dash: 1 });
    }
    return s + obj(xo, y0, yt) + img(xi, y0, yi, v > 0);
  }
  // trace paraxial rays through thin lenses: start (x, h above axis), slope (up positive), lenses [[x, f]], to xEnd
  function trace(x, h, sl, L, xEnd, y0) {
    var pts = [[x, y0 - h]], i;
    for (i = 0; i < L.length; i++) { h += sl * (L[i][0] - x); x = L[i][0]; pts.push([x, y0 - h]); sl -= h / L[i][1]; }
    h += sl * (xEnd - x); pts.push([xEnd, y0 - h]);
    var s = ''; for (i = 0; i < pts.length - 1; i++) s += seg(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], { w: 1.2 }); return s;
  }

  // ---- figures (each a function, so every place builds its own copy)
  var fig = {
    sign: function () {
      var s = F.arrow(10, 64, 192, 64, { c: C.ink, w: 1.4, h: 6 }) + F.arrow(100, 110, 100, 12, { c: C.ink, w: 1.4, h: 6 }) + F.lens(100, 64, 30) + T(112, 76, 'O', { s: 10, c: C.ink }) +
        F.arrow(20, 22, 70, 22, { c: RC, w: 1.8 }) + T(46, 10, 'incident light', { s: 10, c: RC }) + T(176, 52, '+', { s: 14 }) + T(22, 52, '−', { s: 14 }) + T(116, 18, '+', { s: 13 }) + T(116, 104, '−', { s: 14 }) +
        obj(40, 64, 40) + F.arrow(98, 84, 44, 84, { c: C.mut, w: 1, h: 4 }) + T(70, 96, 'u negative', { s: 10, c: C.or });
      return F.svg(200, 116, s, 'New Cartesian sign convention: distances from the pole or optical centre, positive along the incident light, heights positive upwards');
    },
    focus: function () {
      var s = F.line(4, 60, 196, 60, { c: C.mut, w: 1 }) + F.path('M166 14 Q174 60 166 106', { c: C.navy, w: 2.4 }), k, y0 = 60, xF = 110;
      for (k = 0; k < 3; k++) { var y = [30, 46, 86][k]; s += seg(10, y, 170, y) + seg(170, y, xF + (xF - 170) * 0.6, y0 + (y0 - y) * 0.6); }
      s += F.dot(xF, y0, C.ink, 2.6) + T(xF, 72, 'F', { s: 10, c: C.ink }) + F.dot(50, y0, C.ink, 2.6) + T(50, 72, 'C', { s: 10, c: C.ink }) + F.arrow(110, 100, 168, 100, { c: C.or, both: 1, h: 4, w: 1 }) + M(139, 110, 'f = R/2', { s: 11 });
      return F.svg(200, 118, s, 'rays parallel to the axis reflect from a concave mirror through the focus F, half way between the pole and the centre of curvature C');
    },
    mirror: function () { return F.svg(200, 120, mirrorFig(200, 120, 186, 54, -45, -75, 16, 46), 'a concave mirror with the object between F and C (u = -25 cm, f = -15 cm drawn to scale): a real, inverted, magnified image forms beyond C'); },
    mirror2: function () { return F.svg(200, 116, mirrorFig(200, 116, 110, 64, 50, -50, 26, 46), 'a convex mirror (u = -20 cm, f = +20 cm drawn to scale): a virtual, erect image half the size forms behind the mirror'); },
    snell: function () {
      var y0 = 58, x0 = 100, i = 50 * Math.PI / 180, r = Math.asin(Math.sin(i) / 1.5), L = 54;
      var s = F.rect(6, y0, 188, 52, { fill: '#dcecfb', c: 'none', w: 0 }) + F.line(6, y0, 194, y0, { c: C.navy, w: 1.4 }) + F.line(x0, 8, x0, 108, { c: C.mut, w: 1, dash: 1 }) +
        seg(x0 - L * Math.sin(i), y0 - L * Math.cos(i), x0, y0) + seg(x0, y0, x0 + L * Math.sin(r), y0 + L * Math.cos(r)) + F.angle(x0, y0, 20, 90, 140, 'i') + F.angle(x0, y0, 22, 270, 270 + r * 180 / Math.PI, 'r') +
        T(176, 46, 'air, n₁', { s: 10, c: C.ink, a: 'end' }) + T(176, 98, 'glass, n₂', { s: 10, c: C.ink, a: 'end' });
      return F.svg(200, 114, s, 'light passing from air into glass bends toward the normal: sin i over sin r equals n2 over n1');
    },
    tir: function () {
      var y0 = 46, sx = 40, sy = 100, d = sy - y0, s = F.rect(6, y0, 188, 62, { fill: '#dcecfb', c: 'none', w: 0 }) + F.line(6, y0, 194, y0, { c: C.navy, w: 1.4 }), ic = Math.asin(1 / 1.5), A = [25 * Math.PI / 180, ic, 60 * Math.PI / 180], k;
      for (k = 0; k < 3; k++) {
        var a = A[k], x = sx + d * Math.tan(a); s += seg(sx, sy, x, y0) + F.line(x, y0 - 14, x, y0 + 14, { c: C.mut, w: 0.9, dash: 1 });
        if (k === 0) { var rr = Math.asin(1.5 * Math.sin(a)); s += seg(x, y0, x + 38 * Math.sin(rr), y0 - 38 * Math.cos(rr)); }
        if (k === 1) s += seg(x, y0 - 1.5, x + 34, y0 - 1.5);
        if (k === 2) s += seg(x, y0, x + 26 * Math.tan(a), y0 + 26);
      }
      s += F.dot(sx, sy, C.or, 3.5) + T(24, 20, 'air', { s: 10, c: C.ink }) + T(176, 58, 'glass', { s: 10, c: C.ink }) + T(152, 30, 'grazes at ic', { s: 9.5, c: RC }) + T(190, 100, 'i > ic: reflected', { s: 9.5, c: RC, a: 'end' });
      return F.svg(200, 110, s, 'rays from inside glass: below the critical angle they refract out, at the critical angle they graze the surface, above it they are totally reflected');
    },
    fibre: function () {
      var s = F.rect(6, 34, 188, 52, { fill: '#e8f0fb', c: C.navy, w: 1.2, r: 6 }) + F.rect(6, 44, 188, 32, { fill: '#cfe1f7', c: C.navy, w: 1 }), x = 8, y = 60, dy = -1, p = [[8, 60]];
      while (x < 192) { var ny = dy < 0 ? 46 : 74, nx = x + Math.abs(ny - y) * 1.6; if (nx > 192) { nx = 192; ny = y + dy * (192 - x) / 1.6; } p.push([nx, ny]); x = nx; y = ny; dy = -dy; }
      for (var k = 0; k < p.length - 1; k++) s += seg(p[k][0], p[k][1], p[k + 1][0], p[k + 1][1]);
      s += T(100, 24, 'cladding (lower n)', { s: 10, c: C.ink, b: 0 }) + T(100, 98, 'core (higher n)', { s: 10, c: C.ink, b: 0 }) + T(100, 112, 'reflected again and again', { s: 9.5, c: RC });
      return F.svg(200, 118, s, 'an optical fibre: light hits the core and cladding boundary above the critical angle and is totally reflected along the fibre');
    },
    surf: function () {
      var y0 = 58, s = F.line(4, y0, 196, y0, { c: C.mut, w: 1 }) + '<path d="M196 ' + (y0 - 15) + ' L109 ' + (y0 - 15) + ' A17 17 0 0 0 109 ' + (y0 + 15) + ' L196 ' + (y0 + 15) + ' Z" fill="#dcecfb" stroke="' + C.navy + '" stroke-width="1.4"/>';
      s += seg(15, y0, 102, y0 - 8) + seg(102, y0 - 8, 185, y0) + F.line(117, y0, 84, y0 - 17.6, { c: C.mut, w: 1, dash: 1 }) + F.dot(15, y0, C.navy, 3) + F.dot(185, y0, C.or, 3) + F.dot(117, y0, C.ink, 2.4) +
        T(15, y0 + 13, 'O', { s: 10 }) + T(185, y0 + 24, 'I', { s: 10, c: C.or }) + T(117, y0 + 24, 'C', { s: 10, c: C.ink }) + T(46, 26, 'n₁', { s: 11, c: C.ink }) + T(160, 26, 'n₂', { s: 11, c: C.ink }) + T(100, 100, 'light from O focuses at I', { s: 10, b: 0, c: C.ink });
      return F.svg(200, 108, s, 'refraction at a convex spherical surface of a glass rod: rays from O in air meet at the image I inside the glass');
    },
    maker: function () {
      var y0 = 56, s = F.line(4, y0, 196, y0, { c: C.mut, w: 1 }) + F.lens(100, y0, 42) + F.path('M100 14 Q150 56 100 98', { c: C.f3, w: 1, dash: 1 }) + F.path('M100 14 Q50 56 100 98', { c: C.f3, w: 1, dash: 1 }) +
        F.dot(170, y0, C.ink, 2.6) + F.dot(30, y0, C.ink, 2.6) + T(170, 68, 'C₁', { s: 10, c: C.ink }) + T(30, 68, 'C₂', { s: 10, c: C.ink }) + F.arrow(110, 44, 168, 44, { c: C.or, w: 1, h: 4 }) + M(140, 34, 'R₁ +', { s: 11 }) +
        F.arrow(90, 80, 32, 80, { c: C.or, w: 1, h: 4 }) + M(60, 92, 'R₂ −', { s: 11 }) + F.arrow(14, 24, 50, 24, { c: RC, w: 1.6 }) + T(32, 12, 'light', { s: 10, c: RC });
      return F.svg(200, 108, s, 'a biconvex lens: the first surface has its centre C1 on the far side (R1 positive), the second has C2 on the near side (R2 negative)');
    },
    power: function () {
      var y0 = 54, s = F.line(4, y0, 196, y0, { c: C.mut, w: 1 }) + F.lens(86, y0, 36) + F.lens(108, y0, 36, { kind: 'concave' }) + T(80, 10, 'P₁', { s: 11 }) + T(116, 10, 'P₂', { s: 11 }) +
        seg(10, 34, 86, 34) + seg(86, 34, 108, 36.5) + seg(108, 36.5, 190, 51) + T(100, 102, 'P = P₁ + P₂', { s: 11.5, c: C.or });
      return F.svg(200, 110, s, 'a convex and a concave lens in contact act as one lens whose power is the sum of the two powers');
    },
    prism: function () {
      var A = [100, 14], B = [52, 97.1], Cc = [148, 97.1], P = [76, 55.6], Q = [124, 55.6], d = 18.59 * Math.PI / 180, c = Math.cos(d), sn = Math.sin(d);
      var s = F.poly([A, B, Cc], { fill: '#e3effd', c: C.navy }) + seg(P[0] - 50 * c, P[1] + 50 * sn, P[0], P[1]) + seg(P[0], P[1], Q[0], Q[1]) + seg(Q[0], Q[1], Q[0] + 50 * c, Q[1] + 50 * sn) +
        F.line(P[0], P[1], P[0] + 60 * c, P[1] - 60 * sn, { c: C.mut, w: 1, dash: 1 }) + F.line(P[0] - 18 * 0.866, P[1] - 18 * 0.5, P[0] + 18 * 0.866, P[1] + 18 * 0.5, { c: C.f3, w: 1, dash: 1 }) +
        F.line(Q[0] + 18 * 0.866, Q[1] - 18 * 0.5, Q[0] - 18 * 0.866, Q[1] + 18 * 0.5, { c: C.f3, w: 1, dash: 1 }) + F.angle(100, 47.5, 26, -18.59, 18.59, 'δ') + T(100, 38, 'A', { s: 10.5 }) +
        T(34, 82, 'i', { s: 11, c: RC, it: 1 }) + T(178, 82, 'e', { s: 11, c: RC, it: 1 });
      return F.svg(200, 106, s, 'a ray through a 60 degree glass prism at minimum deviation: it crosses the prism parallel to the base and is turned through the angle delta');
    },
    dev: function () {
      var dfn = function (i) { var a = i * Math.PI / 180, r1 = Math.asin(Math.sin(a) / 1.5), r2 = Math.PI / 3 - r1, e = Math.asin(Math.min(1, 1.5 * Math.sin(r2))); return (a + e) * 180 / Math.PI - 60; };
      return F.axes({ w: 196, h: 118, ox: 30, oy: 98, x: 'angle of incidence i', y: 'δ', label: 'deviation against angle of incidence for a 60 degree prism of index 1.5: it falls to a minimum of about 37 degrees at i = e = 48.6 degrees and rises again',
        extra: F.plot(dfn, { x: [28, 90], y: [30, 60], bx: 30, by: 12, bw: 150, bh: 86 }) + F.line(30, 98 - (37.18 - 30) / 30 * 86, 102, 98 - (37.18 - 30) / 30 * 86, { c: C.mut, w: 1, dash: 1 }) + T(46, 88, 'δm', { s: 10.5, c: C.or }) + T(116, 66, 'i = e here', { s: 9.5, c: C.ink, b: 0 }) });
    },
    micro: function () {
      var y0 = 56, L = [[40, 14], [129, 26]], s = F.line(4, y0, 196, y0, { c: C.mut, w: 1 }) + F.lens(40, y0, 22) + F.lens(129, y0, 48);
      s += trace(22, 8, 0, L, 196, y0) + trace(22, 8, -8 / 18, L, 196, y0) + obj(22, y0, y0 - 8) + img(103, y0, y0 + 28, 0) + T(40, 108, 'objective', { s: 9.5 }) + T(172, 108, 'eyepiece', { s: 9.5 }) + T(103, 30, 'real image', { s: 9.5, c: C.or, b: 0 });
      return F.svg(200, 116, s, 'a compound microscope: the objective forms a real, inverted, magnified image at the focus of the eyepiece, which sends parallel rays to the eye');
    },
    tele: function () {
      var y0 = 50, L = [[16, 96], [142, 30]], s = F.line(4, y0, 196, y0, { c: C.mut, w: 1 }) + F.lens(16, y0, 24) + F.lens(142, y0, 30), k;
      for (k = -1; k <= 1; k++) s += trace(4, 12 * k + 12 * 0.12, -0.12, L, 196, y0);
      s += img(112, y0, y0 + 11.5, 0) + F.arrow(16, 96, 112, 96, { c: C.mut, w: 1, both: 1, h: 4 }) + M(64, 88, 'fo', { s: 11 }) + F.arrow(112, 96, 142, 96, { c: C.mut, w: 1, both: 1, h: 4 }) + M(127, 88, 'fe', { s: 11 }) +
        T(40, 14, 'objective', { s: 9.5 }) + T(168, 14, 'eyepiece', { s: 9.5 });
      return F.svg(200, 106, s, 'an astronomical telescope in normal adjustment: parallel light from a far object focuses at the common focus and leaves the eyepiece parallel at a larger angle');
    },
    depth: function () {
      var top = 34, cx = 60, cy = 100, dx = 16, i = Math.atan(dx / (cy - top)), r = Math.asin(4 / 3 * Math.sin(i)), ya = top + dx / Math.tan(r);
      var s = F.rect(20, top, 160, 70, { fill: '#dcecfb', c: 'none', w: 0 }) + F.line(20, top, 180, top, { c: C.navy, w: 1.4 }) + F.line(20, 104, 180, 104, { c: C.ink, w: 1.6 }) +
        '<ellipse cx="' + cx + '" cy="' + cy + '" rx="9" ry="3" fill="#d9a066" stroke="' + C.ink + '" stroke-width="1"/>' + seg(cx, cy, cx + dx, top) + seg(cx + dx, top, cx + dx + 30 * Math.sin(r), top - 30 * Math.cos(r)) +
        F.line(cx + dx, top, cx, ya, { c: RC, w: 1, dash: 1 }) + '<ellipse cx="' + cx + '" cy="' + ya.toFixed(1) + '" rx="9" ry="3" fill="none" stroke="' + C.or + '" stroke-width="1.2" stroke-dasharray="3 2"/>' +
        T(132, 64, 'real depth 12 cm', { s: 10, c: C.ink, b: 0 }) + T(132, 80, 'looks 9 cm deep', { s: 10, c: C.or });
      return F.svg(200, 112, s, 'a coin under water looks raised: rays leaving the water bend away from the normal and seem to come from a shallower point');
    }
  };
  function cvx(x0, u, lab2) { return F.svg(200, 104, lensFig(200, 104, x0, 52, 30, u, 14, 32, 1), lab2); }

  window.SX = {
    studio: 'physics', id: 'ch9',

    sheet: {
      title: 'Ray Optics and Optical Instruments',
      sub: 'Mirrors, refraction, total internal reflection, lenses, the prism, the microscope and the telescope, with the New Cartesian sign convention, on one page.',
      parts: [
        { name: 'Mirrors and refraction', panels: [
          { name: 'Sign convention', fig: fig.sign(), pts: ['Measure every distance from the pole (mirror) or optical centre (lens)', 'Along the incident light: positive; against it: negative', 'Heights above the axis positive, below negative', 'Object on the left, so $u$ is negative'] },
          { name: 'Spherical mirrors', fig: fig.focus(), f: ['$f = \\dfrac{R}{2}$'],
            pts: ['Concave: $f$ and $R$ negative', 'Convex: $f$ and $R$ positive', 'Ray parallel to the axis reflects through $F$; ray through $C$ comes back on itself'] },
          { name: 'Mirror formula', fig: fig.mirror(), f: ['$\\dfrac{1}{v} + \\dfrac{1}{u} = \\dfrac{1}{f}$', '$m = \\dfrac{h\'}{h} = -\\dfrac{v}{u}$'],
            pts: ['$v$ negative: real image in front; $v$ positive: virtual, behind', '$m$ negative: inverted; positive: erect'] },
          { name: 'Refraction', fig: fig.snell(), f: ['$n_{21} = \\dfrac{n_2}{n_1} = \\dfrac{\\sin i}{\\sin r}$', '$n = \\dfrac{c}{v}$', 'Apparent depth $= \\dfrac{\\text{real depth}}{n}$'],
            pts: ['Into a denser medium: bends toward the normal', 'Frequency stays the same; speed and wavelength change'] },
          { name: 'Total internal reflection', fig: fig.tir(), f: ['$\\sin i_c = \\dfrac{1}{n}$ (denser medium to air)'],
            pts: ['Needs: denser to rarer, and $i \\gt i_c$', 'Uses: optical fibres, sparkle of diamond, totally reflecting prisms', 'Glass $i_c \\approx 41.8^\\circ$, diamond $\\approx 24.4^\\circ$'] },
          { name: 'Refraction at a curved surface', fig: fig.surf(), f: ['$\\dfrac{n_2}{v} - \\dfrac{n_1}{u} = \\dfrac{n_2 - n_1}{R}$'],
            pts: ['$R$ positive when the centre $C$ is on the side the light goes to', 'The starting point for the lens maker\'s formula'] }
        ] },
        { name: 'Lenses, prism and instruments', panels: [
          { name: 'Lens maker\'s formula', fig: fig.maker(), f: ['$\\dfrac{1}{f} = (n_{21} - 1)\\left(\\dfrac{1}{R_1} - \\dfrac{1}{R_2}\\right)$'],
            pts: ['Biconvex: $R_1 \\gt 0$, $R_2 \\lt 0$, so $f \\gt 0$', 'In water $n_{21}$ is smaller, so $f$ gets longer'] },
          { name: 'Thin lens formula', fig: cvx(95, -80, 'a convex lens with the object beyond 2F: a real, inverted, smaller image forms between F and 2F on the other side'), f: ['$\\dfrac{1}{v} - \\dfrac{1}{u} = \\dfrac{1}{f}$', '$m = \\dfrac{h\'}{h} = \\dfrac{v}{u}$'],
            pts: ['Convex $f \\gt 0$, concave $f \\lt 0$', 'Ray through the optical centre goes straight; a parallel ray passes through $F$'] },
          { name: 'Power and lenses in contact', fig: fig.power(), f: ['$P = \\dfrac{1}{f}$ ($f$ in m, unit dioptre D)', '$\\dfrac{1}{f} = \\dfrac{1}{f_1} + \\dfrac{1}{f_2}$', '$P = P_1 + P_2,\\ m = m_1 m_2$'],
            pts: ['Convex: $P$ positive; concave: $P$ negative'] },
          { name: 'Prism', fig: fig.prism(), f: ['$r_1 + r_2 = A,\\ \\delta = i + e - A$', '$n = \\dfrac{\\sin\\frac{A + \\delta_m}{2}}{\\sin\\frac{A}{2}}$'],
            pts: ['At minimum deviation $i = e$, $r_1 = r_2 = \\dfrac{A}{2}$', 'The ray inside runs parallel to the base'] },
          { name: 'Microscopes', fig: fig.micro(), f: ['Simple: $m = 1 + \\dfrac{D}{f}$ (near point), $\\dfrac{D}{f}$ (at infinity)', 'Compound: $m = m_o m_e \\approx \\dfrac{L}{f_o}\\cdot\\dfrac{D}{f_e}$ (final image at infinity)'],
            pts: ['$D = 25$ cm; $L$ is the tube length', 'Both lenses short focus, objective the shorter'] },
          { name: 'Telescopes', fig: fig.tele(), f: ['$m = \\dfrac{f_o}{f_e}$ (normal adjustment)', 'Length $= f_o + f_e$'],
            pts: ['Objective long focus and wide, eyepiece short focus', 'Reflecting (Cassegrain): concave mirror objective; no chromatic aberration, mirror easy to support'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['Mirror: $m = -\\dfrac{v}{u}$; lens: $m = \\dfrac{v}{u}$', 'Convex mirror and concave lens always give a virtual, erect, smaller image', 'Powers add: work in dioptres, then $f = \\dfrac{1}{P}$'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Forgetting the minus sign of $u$', 'Using the mirror formula for a lens: the lens formula has a minus sign', 'Putting $f$ in cm into $P = \\dfrac{1}{f}$: use metres', 'Calling a real image positive for a mirror: real means $v$ negative'] },
        { kind: 'key', title: 'Signs at a glance', items: ['Concave mirror $f \\lt 0$, convex mirror $f \\gt 0$', 'Convex lens $f \\gt 0$, concave lens $f \\lt 0$', 'Real image: mirror $v \\lt 0$, lens $v \\gt 0$'] }
      ]
    },

    tips: {
      title: 'Ray Optics',
      tagline: 'Signs first, formula second: almost every lost mark in this chapter is a lost minus sign.',
      about: { text: 'Light travels in straight lines called rays. At a mirror it reflects; at a boundary it refracts by Snell\'s law, or is totally reflected beyond the critical angle. Curved mirrors and lenses use these to form <b>images</b>, found with one formula each, and instruments join two lenses to see small or far things.', fig: cvx(95, -80, 'a convex lens forming a real image of an object beyond 2F') },
      example: { text: 'A coin lies at the bottom of water $12$ cm deep ($n = \\dfrac{4}{3}$). Seen from above it appears at $\\dfrac{12}{4/3} = 9$ cm, so it looks raised by $3$ cm.', fig: fig.depth() },
      remember: ['Write $u$, $v$, $f$, $R$ with signs before using any formula', 'Parallel ray goes through $F$; ray through the centre goes straight', 'Change $f$ to metres for power in dioptres'],
      tips: [
        { icon: 'pencil', col: 'navy', title: 'Concave mirror, step by step', how: 'Put $u$ and $f$ in with their signs, solve for $v$, then $m = -\\dfrac{v}{u}$. Negative $v$ means a real image in front of the mirror.', fig: fig.mirror(),
          ex: ['$u = -25$ cm, $f = -15$ cm: $\\dfrac{1}{v} = -\\dfrac{1}{15} + \\dfrac{1}{25} = -\\dfrac{2}{75}$', '$v = -37.5$ cm, $m = -\\dfrac{-37.5}{-25} = -1.5$: real, inverted, $1.5$ times'] },
        { icon: 'eye', col: 'or', title: 'Convex mirror: always the same', how: 'A convex mirror ($f \\gt 0$) always gives a virtual, erect, smaller image behind it. That is why it is the rear-view mirror.', fig: fig.mirror2(),
          ex: ['$u = -20$ cm, $f = +20$ cm: $\\dfrac{1}{v} = \\dfrac{1}{20} + \\dfrac{1}{20}$, $v = +10$ cm', '$m = -\\dfrac{10}{-20} = +0.5$: erect, half size'] },
        { icon: 'search', col: 'ok', title: 'Lens formula has a minus', how: 'For a lens, $\\dfrac{1}{v} - \\dfrac{1}{u} = \\dfrac{1}{f}$ and $m = \\dfrac{v}{u}$. Positive $v$ means a real image on the far side.', fig: cvx(65, -45, 'a convex lens with the object between F and 2F: the image is real, inverted and magnified beyond 2F'),
          ex: ['$f = +10$ cm, $u = -15$ cm: $\\dfrac{1}{v} = \\dfrac{1}{10} - \\dfrac{1}{15} = \\dfrac{1}{30}$', '$v = +30$ cm, $m = \\dfrac{30}{-15} = -2$: real, inverted, twice the size'] },
        { icon: 'drop', col: 'teal', title: 'Lens maker in a liquid', how: 'Use $n_{21} = \\dfrac{n_{lens}}{n_{medium}}$. In water the bracket $(n_{21} - 1)$ shrinks, so the same lens has a longer focal length.', fig: fig.maker(),
          ex: ['$n = 1.5$, $R_1 = +20$ cm, $R_2 = -20$ cm in air: $\\dfrac{1}{f} = 0.5 \\times \\dfrac{2}{20}$, $f = 20$ cm', 'In water ($1.33$): $n_{21} = 1.128$, $f = 78.2$ cm'] },
        { icon: 'plus', col: 'vio', title: 'Add powers, not focal lengths', how: 'Change each $f$ to metres, find $P = \\dfrac{1}{f}$, add with signs, then turn back: $f = \\dfrac{1}{P}$.', fig: fig.power(),
          ex: ['$f_1 = +20$ cm: $P_1 = +5$ D; $f_2 = -40$ cm: $P_2 = -2.5$ D', '$P = +2.5$ D, so $f = +0.4$ m $= 40$ cm (converging)'] },
        { icon: 'bolt', col: 'amber', title: 'Critical angle from n', how: '$\\sin i_c = \\dfrac{1}{n}$ for a medium against air. A larger $n$ means a smaller $i_c$, so light is trapped more easily.', fig: fig.fibre(),
          ex: ['Glass $n = 1.5$: $i_c = \\sin^{-1}(0.667) = 41.8^\\circ$', 'Diamond $n = 2.42$: $i_c = 24.4^\\circ$, so it sparkles'] },
        { icon: 'graph', col: 'navy', title: 'Minimum deviation', how: 'At minimum deviation $r = \\dfrac{A}{2}$ and $i = e = \\dfrac{A + \\delta_m}{2}$. Put these into $n = \\dfrac{\\sin i}{\\sin r}$.', fig: fig.dev(),
          ex: ['$A = 60^\\circ$, $\\delta_m = 30^\\circ$: $n = \\dfrac{\\sin 45^\\circ}{\\sin 30^\\circ} = 1.414$', '$n = 1.5$, $A = 60^\\circ$: $\\delta_m = 37.2^\\circ$ at $i = 48.6^\\circ$'] },
        { icon: 'target', col: 'or', title: 'Instruments in one line', how: 'Telescope: $\\dfrac{f_o}{f_e}$ and length $f_o + f_e$. Compound microscope at infinity: $\\dfrac{L}{f_o}\\cdot\\dfrac{D}{f_e}$.', fig: fig.tele(),
          ex: ['$f_o = 100$ cm, $f_e = 5$ cm: $m = 20$, length $105$ cm', '$L = 16$ cm, $f_o = 2$ cm, $f_e = 5$ cm: $m = 8 \\times 5 = 40$'] }
      ],
      types: { title: 'Where the object is decides the image (convex lens)', items: [
        { name: 'Beyond 2F', note: 'real, inverted, smaller', fig: cvx(95, -80, 'object beyond 2F: real, inverted, diminished image between F and 2F') },
        { name: 'At 2F', note: 'real, inverted, same size', fig: cvx(80, -60, 'object at 2F: real, inverted image of the same size at 2F') },
        { name: 'Between F and 2F', note: 'real, inverted, larger', fig: cvx(60, -45, 'object between F and 2F: real, inverted, magnified image beyond 2F') },
        { name: 'Inside F', note: 'virtual, erect, larger', fig: F.svg(200, 104, lensFig(200, 104, 100, 62, 30, -18, 10, 32, 0), 'object inside F: virtual, erect, magnified image on the same side, as in a magnifying glass') }
      ] },
      checklist: ['Can you state the New Cartesian sign convention?', 'Can you draw ray diagrams for a concave mirror and a convex lens?', 'Can you derive the lens maker\'s formula from refraction at two surfaces?', 'Can you prove $n = \\dfrac{\\sin\\frac{A + \\delta_m}{2}}{\\sin\\frac{A}{2}}$?', 'Can you draw the microscope and telescope and write their magnifying powers?'],
      motto: 'Sign it, then solve it.'
    },

    map: {
      title: 'Ray Optics and Optical Instruments',
      theme: 'Rays bend, and lenses make images',
      big: 'Light travels as straight rays that reflect at mirrors and refract at boundaries. Curved mirrors and lenses bring the rays together to form images, found with one formula and one sign convention; prisms turn light, and two lenses together make the microscope and the telescope.',
      hub: { name: 'Image by a convex lens', fig: F.svg(240, 130, lensFig(240, 130, 110, 64, 36, -96, 18, 44, 1), 'a convex lens forming a real, inverted image: the parallel ray passes through F and the ray through the optical centre goes straight'),
        f: ['$\\dfrac{1}{v} - \\dfrac{1}{u} = \\dfrac{1}{f}$', '$\\dfrac{1}{v} + \\dfrac{1}{u} = \\dfrac{1}{f}$ (mirror)'] },
      nodes: [
        { name: 'Mirrors', fig: fig.mirror(), key: '$f = \\dfrac{R}{2},\\ m = -\\dfrac{v}{u}$', note: 'Concave forms real or virtual images; convex only virtual.' },
        { name: 'Refraction', fig: fig.snell(), key: '$n_1 \\sin i = n_2 \\sin r$', note: 'Bends toward the normal going into a denser medium.' },
        { name: 'Total internal reflection', fig: fig.fibre(), key: '$\\sin i_c = \\dfrac{1}{n}$', note: 'Optical fibres, diamonds and reflecting prisms.' },
        { name: 'Curved surface', key: '$\\dfrac{n_2}{v} - \\dfrac{n_1}{u} = \\dfrac{n_2 - n_1}{R}$', note: 'One surface; two of them make a lens.' },
        { name: 'Thin lens', fig: fig.maker(), key: '$\\dfrac{1}{f} = (n_{21} - 1)\\left(\\dfrac{1}{R_1} - \\dfrac{1}{R_2}\\right)$', note: 'Shape and material fix the focal length.' },
        { name: 'Power', key: '$P = \\dfrac{1}{f},\\ P = P_1 + P_2$', note: 'In dioptres, with $f$ in metres.' },
        { name: 'Prism', fig: fig.prism(), key: '$n = \\dfrac{\\sin\\frac{A + \\delta_m}{2}}{\\sin\\frac{A}{2}}$', note: 'Deviation is least when $i = e$.' },
        { name: 'Instruments', fig: fig.tele(), key: '$m = \\dfrac{f_o}{f_e}$', note: 'Microscope for small things, telescope for far ones.' }
      ],
      links: [[1, 2, 'denser to rarer beyond $i_c$ gives'], [1, 3, 'at a curved boundary gives'], [3, 4, 'two surfaces together make a'], [4, 5, 'lenses in contact add their'], [4, 7, 'objective plus eyepiece make'], [1, 6, 'two inclined faces make a']],
      flow: { title: 'How to solve any mirror or lens problem', steps: ['Put the pole or optical centre at the origin, light from the left', 'Write $u$, $f$ and $R$ with their signs', 'Use the mirror or the lens formula and solve for $v$', 'Read the sign of $v$: real or virtual', 'Find $m$: negative is inverted, size from its value'] },
      numbers: [['25 cm', 'least distance of distinct vision $D$'], ['1.5', 'refractive index of glass'], ['1.33', 'refractive index of water'], ['$41.8^\\circ$', 'critical angle of glass'], ['$1$ D $= 1$ m⁻¹', 'unit of power']],
      connect: { before: ['Chapter 8: light is an electromagnetic wave', 'Class 10: light, reflection and refraction'], after: ['Chapter 10: wave optics'] }
    }
  };
})();
