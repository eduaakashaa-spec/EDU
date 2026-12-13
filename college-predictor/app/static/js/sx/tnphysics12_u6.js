/* Physics Studio (TN Class 12), Unit 6 Ray Optics: Quick sheet, Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   Ray diagrams are computed from the mirror and lens formulas (Cartesian sign convention, light from the left).
   Every figure is a function, so each place that shows it gets a fresh copy. Flat fills only. */
(function () {
  var F = window.SX_FIG, C = F.C, RC = C.bad, D2R = Math.PI / 180;
  function n(v) { return Math.round(v * 10) / 10; }
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function S(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 9.5, c: C.ink, b: 0 }, o || {})); }
  // a ray segment with a small arrowhead half way; o.dash for a virtual (traced back) ray, which gets no head
  function seg(x1, y1, x2, y2, o) {
    o = o || {}; var c = o.c || RC;
    if (o.dash) return F.line(x1, y1, x2, y2, { c: o.c || C.mut, w: 1.1, dash: 1 });
    var a = Math.atan2(y2 - y1, x2 - x1), mx = (x1 + x2) / 2 + 3 * Math.cos(a), my = (y1 + y2) / 2 + 3 * Math.sin(a), h = 5;
    return F.line(x1, y1, x2, y2, { c: c, w: o.w || 1.4 }) + '<path d="M' + n(mx) + ' ' + n(my) + ' L' + n(mx - h * Math.cos(a - 0.45)) + ' ' + n(my - h * Math.sin(a - 0.45)) + ' L' + n(mx - h * Math.cos(a + 0.45)) + ' ' + n(my - h * Math.sin(a + 0.45)) + ' Z" fill="' + c + '"/>';
  }
  // from (x,y) along (dx,dy) to the edge of a W × H box (6 px margin)
  function go(x, y, dx, dy, W, H) {
    var t = 1e9; if (dx > 0) t = Math.min(t, (W - 6 - x) / dx); if (dx < 0) t = Math.min(t, (6 - x) / dx); if (dy > 0) t = Math.min(t, (H - 6 - y) / dy); if (dy < 0) t = Math.min(t, (6 - y) / dy);
    return [x + dx * t, y + dy * t];
  }
  function obj(x, y0, yt) { return F.arrow(x, y0, x, yt, { c: C.navy, w: 2.2, h: 6 }); }
  function img(x, y0, yt, virt) { return F.arrow(x, y0, x, yt, { c: C.or, w: 2.2, h: 6, dash: virt }); }
  function mark(x, y0, t, W, up) { return x > 8 && x < W - 8 ? F.dot(x, y0, C.ink, 2.4) + T(x, y0 + (up ? -11 : 11), t, { s: 10, c: C.ink }) : ''; }
  function normal(x, y1, y2) { return F.line(x, y1, x, y2, { c: C.mut, w: 1, dash: 1 }); }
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
  function eqPrism(fill) { return F.poly([[100, 14], [50.3, 100], [149.7, 100]], { fill: fill || C.f1, c: C.navy, w: 1.6 }); }

  // ---- figures (each a function: call it where it is shown)
  function figReflect() {
    var k, s = F.line(30, 84, 170, 84, { c: C.navy, w: 2.6 });
    for (k = 36; k <= 166; k += 10) s += F.line(k, 86, k - 6, 94, { c: C.mut, w: 1 });
    return F.svg(200, 112, s + normal(100, 84, 14) + seg(46, 30, 100, 84) + seg(100, 84, 154, 30) + F.line(100, 84, 126, 110, { c: C.mut, w: 1, dash: 1 }) +
      F.angle(100, 84, 22, 90, 135, 'i') + F.angle(100, 84, 22, 45, 90, 'r') + S(160, 104, 'd = 180° − 2i'),
      'reflection at a plane mirror: the angle of incidence equals the angle of reflection, both measured from the normal, and the ray is deviated by 180 degrees minus 2 i');
  }
  function figMirror() {
    return F.svg(200, 112, mirrorFig(200, 112, 180, 54, -34, -52, 20, 46),
      'a concave mirror with the object between C and F forms a real, inverted, magnified image beyond C');
  }
  function figConvexM() {
    return F.svg(200, 100, mirrorFig(200, 100, 120, 60, 40, -70, 26, 40),
      'a convex mirror always forms a virtual, erect, smaller image behind the mirror, between the pole and the focus');
  }
  function figFizeau() {
    var s = F.circ(70, 56, 24, { fill: C.f1, c: C.navy, w: 1.4 }), k, a;
    for (k = 0; k < 12; k++) { a = k * 30 * D2R; s += F.line(70 + 24 * Math.cos(a), 56 + 24 * Math.sin(a), 70 + 30 * Math.cos(a), 56 + 30 * Math.sin(a), { c: C.navy, w: 3 }); }
    return F.svg(200, 112, s + F.line(18, 46, 32, 66, { c: C.teal, w: 2.4 }) + seg(25, 104, 25, 60, { c: C.amber }) + seg(25, 56, 186, 56, { c: C.amber }) + F.line(190, 36, 190, 76, { c: C.navy, w: 3 }) +
      T(25, 108, 'S', { s: 10, c: C.ink }) + S(70, 98, 'wheel, N teeth') + S(176, 30, 'mirror') + F.arrow(100, 84, 188, 84, { c: C.mut, w: 1, both: 1, h: 4 }) + T(144, 76, 'd', { s: 11, c: C.ink, it: 1 }) +
      S(140, 104, 'v = 2dNω/π', { c: C.or }),
      'Fizeau method: light passes a gap of a spinning toothed wheel, travels a distance d to a mirror and back, and is blocked by the next tooth at the first eclipse');
  }
  function figSnell() {
    var r = Math.asin(Math.sin(45 * D2R) / 1.5);
    return F.svg(200, 112, F.rect(4, 56, 192, 52, { fill: C.water, c: 'none', w: 0 }) + F.line(4, 56, 196, 56, { c: C.navy, w: 1.4 }) + normal(100, 24, 104) +
      seg(54, 10, 100, 56) + seg(100, 56, 100 + 50 * Math.sin(r), 56 + 50 * Math.cos(r)) + F.angle(100, 56, 20, 90, 135, 'i') + F.angle(100, 56, 20, 270, 270 + r / D2R, 'r') +
      S(170, 40, 'air, n₁') + S(166, 74, 'glass, n₂') + S(149, 12, 'n₁ sin i = n₂ sin r', { c: C.or }),
      'refraction from air into glass: the ray bends towards the normal, and n 1 sin i equals n 2 sin r');
  }
  function figDepth() {
    var r = Math.asin(4 / 3 * Math.sin(Math.atan(20 / 64))), dx = Math.sin(r), dy = Math.cos(r), yI = 32 + 20 / dx * dy;
    return F.svg(200, 112, F.rect(20, 32, 160, 72, { fill: C.water, c: C.navy, w: 1.4 }) + normal(80, 8, 56) + seg(60, 96, 80, 32) + seg(80, 32, 80 + 26 * dx, 32 - 26 * dy) +
      F.line(80, 32, 60, yI, { c: C.mut, w: 1.1, dash: 1 }) + F.dot(60, 96, C.navy, 3) + F.dot(60, yI, C.or, 3) + S(44, 96, 'O', { a: 'end' }) + S(44, yI, 'I', { a: 'end' }) +
      S(138, 58, 'water (n = 4/3)') + S(138, 80, 'd′ = d/n', { c: C.or }),
      'apparent depth: a ray from a coin O at the bottom bends away from the normal on leaving the water, so the coin appears raised at I');
  }
  function figTIR() {
    var s = F.rect(4, 44, 192, 64, { fill: C.water, c: 'none', w: 0 }) + F.line(4, 44, 196, 44, { c: C.navy, w: 1.4 }), x0 = 40, y0 = 98, h = 54, ic = Math.asin(0.75), r1 = Math.asin(4 / 3 * Math.sin(25 * D2R)), a, xh;
    xh = x0 + h * Math.tan(25 * D2R); s += seg(x0, y0, xh, 44, { c: C.blue }) + seg(xh, 44, xh + 36 * Math.sin(r1), 44 - 36 * Math.cos(r1), { c: C.blue });
    xh = x0 + h * Math.tan(ic); s += seg(x0, y0, xh, 44, { c: C.ok }) + seg(xh, 44, xh + 34, 44, { c: C.ok }) + normal(xh, 20, 70) + F.angle(xh, 44, 18, 270 - ic / D2R, 270, '') + S(xh + 22, 82, 'critical', { c: C.ok });
    a = 66 * D2R; xh = x0 + h * Math.tan(a); var e = go(xh, 44, Math.tan(a), 1, 200, 112); s += seg(x0, y0, xh, 44) + seg(xh, 44, e[0], e[1]);
    return F.svg(200, 112, s + F.dot(x0, y0, C.navy, 3) + S(170, 32, 'air') + S(20, 80, 'water') + S(178, 100, 'TIR', { c: RC }),
      'light from a source in water: a small angle refracts out, the critical angle grazes the surface, and a larger angle is totally reflected back into the water');
  }
  function figFibre() {
    var t = Math.tan(18 * D2R), ia = Math.asin(1.6 * Math.sin(18 * D2R)), x1 = 30 + 16 / t, x2 = x1 + 32 / t;
    return F.svg(200, 112, F.rect(30, 28, 166, 12, { fill: C.f2, c: 'none', w: 0 }) + F.rect(30, 72, 166, 12, { fill: C.f2, c: 'none', w: 0 }) + F.rect(30, 40, 166, 32, { fill: C.f1, c: C.navy, w: 1 }) +
      F.line(30, 28, 30, 84, { c: C.navy, w: 1.4 }) + normal(30, 46, 66) + seg(30 - 24, 56 + 24 * Math.tan(ia), 30, 56) + seg(30, 56, x1, 40) + seg(x1, 40, x2, 72) + seg(x2, 72, 194, 72 - (194 - x2) * t) +
      S(110, 20, 'cladding n₂') + S(150, 48, 'core n₁', { c: C.navy }) + T(12, 82, 'iₐ', { s: 10, c: C.ink, it: 1 }) + S(114, 100, 'NA = √(n₁² − n₂²)', { c: C.or }),
      'an optical fibre: a ray entering within the acceptance angle is totally internally reflected again and again at the core and cladding boundary');
  }
  function figSlab() {
    var r = Math.asin(Math.sin(45 * D2R) / 1.5), x2 = 60 + 50 * Math.tan(r);
    return F.svg(200, 112, F.rect(20, 30, 160, 50, { fill: C.water, c: C.navy, w: 1.4 }) + normal(60, 8, 54) + seg(38, 8, 60, 30) + seg(60, 30, x2, 80) + seg(x2, 80, x2 + 24, 104) +
      F.line(60, 30, 128, 98, { c: C.mut, w: 1.1, dash: 1 }) + F.angle(60, 30, 16, 90, 135, 'i') + F.arrow(186, 32, 186, 78, { c: C.mut, w: 1, both: 1, h: 4 }) + T(194, 55, 't', { s: 11, c: C.ink, it: 1 }) +
      S(140, 16, 'parallel, shifted by L') + T(114, 100, 'L', { s: 11, c: C.or, it: 1 }),
      'a glass slab: the emergent ray is parallel to the incident ray but shifted sideways by the lateral displacement L');
  }
  function figSurface() {
    return F.svg(200, 112, F.path('M100 14 Q76 56 100 98 L196 98 L196 14 Z', { c: C.navy, w: 1.6 }).replace('fill="none"', 'fill="' + C.f1 + '"') + F.line(4, 56, 196, 56, { c: C.mut, w: 1 }) +
      seg(20, 56, 90, 36) + seg(90, 36, 176, 56) + F.dot(20, 56, C.navy, 3) + F.dot(176, 56, C.or, 3) + T(20, 68, 'O', { s: 10, c: C.ink }) + T(176, 68, 'I', { s: 10, c: C.ink }) + T(82, 68, 'P', { s: 10, c: C.ink }) +
      S(40, 24, 'n₁') + S(150, 24, 'n₂') + S(140, 90, 'real image in glass'),
      'refraction at a convex spherical surface: a ray from O in the first medium is bent at the surface and meets the axis at the image I in the second medium');
  }
  function figLens() {
    return F.svg(200, 112, lensFig(200, 112, 100, 54, 32, -52, 18, 44, 1),
      'a convex lens with the object between F and 2F forms a real, inverted, magnified image beyond 2F');
  }
  function figContact() {
    var s = F.line(4, 56, 196, 56, { c: C.mut, w: 1 }) + F.lens(92, 56, 40) + F.lens(110, 56, 40, { kind: 'concave' }), y;
    for (y = 30; y <= 82; y += 26) s += seg(10, y, 92, y) + (y === 56 ? seg(92, 56, 184, 56) : seg(92, y, 184, 56));
    return F.svg(200, 112, s + F.dot(184, 56, C.or, 3) + S(84, 106, 'convex') + S(124, 106, 'concave') + S(160, 20, 'P = P₁ + P₂', { c: C.or }),
      'a convex and a concave lens in contact act as one lens whose power is the sum of the two powers');
  }
  function figPrism(big) {
    var t = Math.tan(18.6 * D2R), yv = 57 - 24.8 * t;
    return F.svg(200, 116, eqPrism() + seg(18.3, 57 + 56.9 * t, 75.2, 57) + seg(75.2, 57, 124.8, 57) + seg(124.8, 57, 181.7, 57 + 56.9 * t) +
      F.line(75.2, 57, 150, 57 - 74.8 * t, { c: C.mut, w: 1, dash: 1 }) + F.angle(100, yv, 44, -18.6, 18.6, 'D') + T(100, 30, 'A', { s: 11, c: C.navy, it: 1 }) +
      S(100, 110, big ? 'inside ray parallel to the base' : 'minimum deviation'),
      'an equilateral prism at minimum deviation: the ray passes through parallel to the base and is deviated by the angle D');
  }
  function figDev() {
    return F.axes({ w: 190, h: 118, ox: 26, oy: 94, x: 'i', y: 'd', label: 'deviation against angle of incidence for a prism: it falls to the minimum D and then rises again',
      extra: F.plot(function (x) { return 0.25 + 2.2 * Math.pow(x - 0.45, 2); }, { x: [0.05, 1], y: [0, 1], bx: 26, by: 12, bw: 154, bh: 82, c: C.or }) +
        F.line(90.8, 74, 90.8, 94, { c: C.mut, w: 1, dash: 1 }) + F.line(26, 73.5, 90.8, 73.5, { c: C.mut, w: 1, dash: 1 }) + T(16, 73.5, 'D', { s: 10.5, c: C.ink, it: 1 }) });
  }
  function figDisperse() {
    var cols = ['#d83a3a', '#f08a24', '#f2c230', '#2fae5a', '#1fa3c9', '#2f6fd6', '#7b4fd6'], s = eqPrism(), k, t = Math.tan(18.6 * D2R);
    s += F.line(18.3, 57 + 56.9 * t, 75.2, 57, { c: C.ink, w: 2.2 });
    for (k = 0; k < 7; k++) s += F.line(75.2, 57, 124.8, 59 + k * 1.6, { c: cols[k], w: 1.2 }) + F.line(124.8, 59 + k * 1.6, 194, 72 + k * 6, { c: cols[k], w: 1.6 });
    return F.svg(200, 116, s + S(30, 52, 'white') + S(184, 60, 'red', { c: '#d83a3a' }) + S(172, 116 - 4, 'violet', { c: '#7b4fd6' }),
      'dispersion by a prism: white light splits into colours, violet deviated most and red least, because the refractive index is larger for violet');
  }
  function figSky() {
    var s = F.circ(22, 56, 12, { fill: C.amber, c: C.amber, w: 1 }), k, p = [[70, 50], [94, 64], [118, 46], [142, 60]];
    for (k = 0; k < 4; k++) s += F.dot(p[k][0], p[k][1], C.navy, 2.4) + F.arrow(p[k][0], p[k][1] - 4, p[k][0] - 4, p[k][1] - 26, { c: C.blue, w: 1.2, h: 4 });
    return F.svg(200, 112, s + F.line(36, 56, 186, 56, { c: C.amber, w: 1.4 }) + F.arrow(150, 56, 188, 56, { c: '#d83a3a', w: 2, h: 6 }) + S(104, 14, 'blue scattered most: blue sky', { c: C.blue }) +
      S(150, 74, 'red gets through', { c: '#d83a3a' }) + S(110, 100, 'I ∝ 1/λ⁴ for tiny particles', { c: C.ink }),
      'Rayleigh scattering: air molecules scatter short blue wavelengths far more than red, so the sky is blue and the setting sun looks red');
  }
  function figWindow() {
    var ic = Math.asin(0.75), R = 52 * Math.tan(ic);
    return F.svg(200, 112, F.rect(4, 30, 192, 78, { fill: C.water, c: 'none', w: 0 }) + F.line(4, 30, 196, 30, { c: C.navy, w: 1.4 }) + seg(100, 82, 100 - R, 30, { c: C.ok }) + seg(100, 82, 100 + R, 30, { c: C.ok }) +
      F.line(100 - R, 22, 100 + R, 22, { c: C.or, w: 2 }) + F.dot(100, 82, C.navy, 3) + S(100, 12, 'escape circle, radius R', { c: C.or }) + S(100, 98, 'lamp at depth d'),
      'Snell window: light from a lamp under water leaves only through a circle on the surface, whose edge rays meet the surface at the critical angle');
  }
  function hubFig() {
    var r = Math.asin(Math.sin(50 * D2R) / 1.5);
    return F.svg(230, 150, F.rect(4, 78, 222, 68, { fill: C.water, c: 'none', w: 0 }) + F.line(4, 78, 226, 78, { c: C.navy, w: 1.6 }) + normal(115, 12, 144) +
      seg(115 - 62 * Math.tan(50 * D2R), 16, 115, 78) + seg(115, 78, 115 + 62 * Math.tan(50 * D2R), 16, { c: C.or }) + seg(115, 78, 115 + 64 * Math.tan(r), 142, { c: C.blue }) +
      F.angle(115, 78, 24, 90, 140, 'i') + F.angle(115, 78, 24, 40, 90, 'i') + F.angle(115, 78, 24, 270, 270 + r / D2R, 'r') + S(196, 66, 'reflected') + S(196, 92, 'refracted') + S(30, 92, 'glass'),
      'at a surface, part of the light is reflected at the same angle i and part is refracted at angle r, as Snell law gives');
  }

  window.SX = {
    studio: 'tnphysics12', id: 'u6',

    sheet: {
      title: 'Ray Optics',
      sub: 'Mirrors, the speed of light, refraction and total internal reflection, the glass slab and spherical surfaces, lenses and their power, the prism, dispersion and scattering, on one page.',
      parts: [
        { name: 'Reflection, speed of light and refraction', panels: [
          { name: 'Reflection and plane mirrors', fig: figReflect(), f: ['$d = 180^\\circ - 2i = 2\\alpha$ ($\\alpha$: glancing angle)'],
            pts: ['Mirror turned by $\\theta$: reflected ray turns by $2\\theta$', 'Images in mirrors at $\\theta$: $\\dfrac{360^\\circ}{\\theta} - 1$ if even', 'Full-length mirror: half the person\'s height'] },
          { name: 'Spherical mirrors', fig: figMirror(), f: ['$\\dfrac{1}{v} + \\dfrac{1}{u} = \\dfrac{1}{f}$, $f = \\dfrac{R}{2}$', '$m = \\dfrac{h\'}{h} = -\\dfrac{v}{u} = \\dfrac{f}{f - u}$'],
            pts: ['Concave: f negative; convex: f positive; real object: u negative', 'm negative: real, inverted; m positive: virtual, erect'] },
          { name: 'Speed of light', fig: figFizeau(), f: ['Fizeau: $v = \\dfrac{2dN\\omega}{\\pi}$', '$n = \\dfrac{c}{v}$, optical path $= nd$'],
            pts: ['First eclipse: wheel turns $\\dfrac{\\pi}{N}$ while light goes $2d$', 'n has no unit and is never below 1'] },
          { name: 'Snell\'s law', fig: figSnell(), f: ['$n_1\\sin i = n_2\\sin r$', '$n_{21} = \\dfrac{n_2}{n_1}$'],
            pts: ['Rarer to denser: bends towards the normal, $d = i - r$', 'A reversed ray retraces its path'] },
          { name: 'Apparent depth', fig: figDepth(), f: ['$d\' = \\dfrac{d}{n}$', 'Raised by $d\\left(1 - \\dfrac{1}{n}\\right)$'],
            pts: ['Layers: $d\' = \\dfrac{d_1}{n_1} + \\dfrac{d_2}{n_2}$'] },
          { name: 'Total internal reflection', fig: figTIR(), f: ['$\\sin i_c = \\dfrac{n_2}{n_1} = \\dfrac{1}{n}$ (into air)', 'Snell\'s window: $R = \\dfrac{d}{\\sqrt{n^2 - 1}}$'],
            pts: ['Needs denser to rarer and $i \\gt i_c$', '$i_c$: water $48.6^\\circ$, crown glass $40.5^\\circ$, diamond $24.4^\\circ$', 'Mirage, looming, glittering diamond, TIR prisms ($n \\gt \\sqrt 2$)'] },
          { name: 'Optical fibre', fig: figFibre(), f: ['$NA = n_3\\sin i_a = \\sqrt{n_1^2 - n_2^2}$'],
            pts: ['Core index $n_1$ is above the cladding index $n_2$', 'Used in communication and endoscopes'] }
        ] },
        { name: 'Lenses, prism and dispersion', panels: [
          { name: 'Glass slab', fig: figSlab(), f: ['$L = t\\,\\dfrac{\\sin(i - r)}{\\cos r}$'],
            pts: ['Emergent ray parallel to the incident ray', '$L = 0$ at $i = 0$; L nears t as i nears $90^\\circ$'] },
          { name: 'Spherical surface', fig: figSurface(), f: ['$\\dfrac{n_2}{v} - \\dfrac{n_1}{u} = \\dfrac{n_2 - n_1}{R}$'],
            pts: ['First step of the lens maker\'s formula', 'Virtual image: v negative'] },
          { name: 'Thin lenses', fig: figLens(), f: ['$\\dfrac{1}{f} = (n - 1)\\left(\\dfrac{1}{R_1} - \\dfrac{1}{R_2}\\right)$', '$\\dfrac{1}{v} - \\dfrac{1}{u} = \\dfrac{1}{f}$, $m = \\dfrac{v}{u}$'],
            pts: ['Convex f positive, concave f negative', 'In a medium use $\\dfrac{n_2}{n_1} - 1$; glass in water gets weaker'] },
          { name: 'Power and combinations', fig: figContact(), f: ['$P = \\dfrac{1}{f}$ (f in m), dioptre D', '$P = P_1 + P_2$, $m = m_1 m_2$'],
            pts: ['Silvered lens: $P = 2P_l + P_m$', 'Powers add with their signs'] },
          { name: 'Prism', fig: figPrism(0), f: ['$r_1 + r_2 = A$, $d = i_1 + i_2 - A$', '$n = \\dfrac{\\sin\\left(\\frac{A + D}{2}\\right)}{\\sin\\left(\\frac{A}{2}\\right)}$'],
            pts: ['At D: $i_1 = i_2$, $r = \\dfrac{A}{2}$, ray inside parallel to the base', 'Glass, $A = 60^\\circ$, $n = 1.5$: $D = 37.2^\\circ$'] },
          { name: 'Dispersion', fig: figDisperse(), f: ['Thin prism: $\\delta = (n - 1)A$', '$\\omega = \\dfrac{\\delta_V - \\delta_R}{\\delta} = \\dfrac{n_V - n_R}{n - 1}$'],
            pts: ['Violet deviated most, red least', '$\\omega$ has no unit and does not depend on A'] },
          { name: 'Scattering', fig: figSky(), f: ['Rayleigh: $I \\propto \\dfrac{1}{\\lambda^4}$'],
            pts: ['Blue sky; red sun at sunrise and sunset', 'Big drops scatter all colours: white clouds', 'Violet (400 nm) against red (700 nm): $1.75^4 = 9.4$ times'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['Mirror: plus sign, $m = -v/u$. Lens: minus sign, $m = +v/u$', 'Equiconvex lens with $n = 1.5$: $f = R$', 'Change f to metres before $P = 1/f$'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Taking f positive for a concave mirror', 'Both radii positive for a biconvex lens', 'Using $d\' = nd$ for apparent depth: it is $d/n$', 'Writing $\\sin(A + D)/2$ instead of $\\sin\\left(\\frac{A + D}{2}\\right)$', 'Saying TIR can happen from air into water'] },
        { kind: 'key', title: 'Signs and units', items: ['Distances from the pole or optical centre; along the light: positive', 'Heights up positive, down negative', 'Power: dioptre $= $ m⁻¹', 'No unit: n, m, $\\omega$, NA'] }
      ]
    },

    tips: {
      title: 'Ray Optics',
      tagline: 'Fix the signs first; the formulas then do the rest.',
      about: { text: 'All of ray optics comes from two rules: <b>reflection</b> ($i = r$) and <b>Snell\'s law</b> ($n_1\\sin i = n_2\\sin r$), used with the <b>Cartesian sign convention</b>. Mirrors, apparent depth, total internal reflection, lenses and the prism are each one law applied to one shape of surface.', fig: hubFig() },
      example: { text: 'A ray meets a glass slab ($n = 1.5$) $6$ cm thick at $45^\\circ$. Then $\\sin r = 0.4714$, $r = 28.1^\\circ$, and $L = 6 \\times \\dfrac{\\sin 16.9^\\circ}{\\cos 28.1^\\circ} = 6 \\times \\dfrac{0.2903}{0.8819} = 1.97$ cm.', fig: figSlab() },
      remember: ['Real object: u negative for both mirrors and lenses', 'Mirror equation has $+$, lens equation has $-$', 'TIR needs denser to rarer and an angle above $i_c$'],
      tips: [
        { icon: 'target', col: 'navy', title: 'Concave mirror signs', how: 'Write u and f with signs before you start: concave f is negative, a real image has v negative.', fig: figMirror(),
          ex: ['$u = -15$ cm, $f = -10$ cm, $h = 2$ cm', '$\\dfrac{1}{v} = -\\dfrac{1}{10} + \\dfrac{1}{15}$, $v = -30$ cm; $m = -2$, $h\' = -4$ cm: real, inverted'] },
        { icon: 'eye', col: 'teal', title: 'Convex mirror: always virtual', how: 'f is positive, so v comes out positive (behind the mirror) and m is between 0 and 1.', fig: figConvexM(),
          ex: ['$u = -30$ cm, $R = 40$ cm, so $f = +20$ cm', '$\\dfrac{1}{v} = \\dfrac{1}{20} + \\dfrac{1}{30}$, $v = +12$ cm, $m = +0.4$'] },
        { icon: 'drop', col: 'ok', title: 'Apparent depth', how: 'Divide each real depth by its own n and add. The bottom rises by $d - d\'$.', fig: figDepth(),
          ex: ['$1.2$ m of water ($n = 4/3$): appears $0.9$ m, raised $0.3$ m', '$40$ cm water under $20$ cm oil ($n = 1.5$): $30 + 13.3 = 43.3$ cm'] },
        { icon: 'search', col: 'amber', title: 'Critical angle and Snell\'s window', how: '$\\sin i_c = \\dfrac{n_2}{n_1}$; the escape circle has radius $R = \\dfrac{d}{\\sqrt{n^2 - 1}}$.', fig: figWindow(),
          ex: ['Glass to air $41.8^\\circ$; glass ($1.5$) to water ($4/3$) $62.7^\\circ$', 'Lamp $4$ m deep in water: $R = 4.54$ m, area $64.6$ m²'] },
        { icon: 'wave', col: 'vio', title: 'Optical fibre numbers', how: '$NA = \\sqrt{n_1^2 - n_2^2}$; in air $\\sin i_a = NA$; at the wall $\\sin i_c = \\dfrac{n_2}{n_1}$.', fig: figFibre(),
          ex: ['Core $1.6$, cladding $1.5$: $NA = \\sqrt{0.31} = 0.557$', '$i_a = 33.8^\\circ$, $i_c = 69.6^\\circ$'] },
        { icon: 'ruler', col: 'or', title: 'Lens maker, then lens equation', how: 'For a biconvex lens $R_1 = +$, $R_2 = -$. Then $\\dfrac{1}{v} = \\dfrac{1}{f} + \\dfrac{1}{u}$ and $m = \\dfrac{v}{u}$.', fig: figLens(),
          ex: ['$n = 1.5$, radii $20$ and $30$ cm: $\\dfrac{1}{f} = 0.5\\left(\\dfrac{1}{20} + \\dfrac{1}{30}\\right)$, $f = 24$ cm', '$f = 20$ cm, $u = -30$ cm: $v = +60$ cm, $m = -2$ (3 cm object, 6 cm image)'] },
        { icon: 'plus', col: 'teal', title: 'Add powers, not focal lengths', how: 'Turn each f into $P$ in dioptre with its sign, add, then $f = 1/P$.', fig: figContact(),
          ex: ['$f_1 = +25$ cm, $f_2 = -50$ cm: $+4 - 2 = +2$ D, $f = 50$ cm', 'Glass lens of $20$ cm in water: $f = 20 \\times \\dfrac{0.5}{0.125} = 80$ cm'] },
        { icon: 'split', col: 'navy', title: 'Prism at minimum deviation', how: 'At D the path is symmetric: $r = \\dfrac{A}{2}$ and $i = \\dfrac{A + D}{2}$. Any other i gives a larger deviation.', fig: figDev(),
          ex: ['$A = 60^\\circ$, $D = 40^\\circ$: $n = \\dfrac{\\sin 50^\\circ}{\\sin 30^\\circ} = 1.53$', '$n = 1.5$: $i = 48.6^\\circ$, $D = 37.2^\\circ$; at $i = 50^\\circ$, $d = 37.2^\\circ$ too (flat near the minimum)'] }
      ],
      types: { title: 'How the unit is asked in the +2 paper', items: [
        { name: '1 mark (Part I)', note: 'Sign of f, deviation $180^\\circ - 2i$, number of images, critical angle, power of a combination, Rayleigh law' },
        { name: '2 marks (Part II)', note: 'Laws of reflection, Snell\'s law, conditions for TIR, why the sky is blue or clouds white', fig: figTIR() },
        { name: '3 marks (Part III)', note: 'Fizeau\'s method, apparent depth, lateral displacement, lenses in contact, dispersive power' },
        { name: '5 marks (Part IV)', note: 'Mirror equation, lens maker\'s formula with lens equation, prism formula, acceptance angle and NA', fig: figPrism(1) }
      ] },
      checklist: ['Can you state the Cartesian sign convention and use it without slips?', 'Can you derive the mirror equation and magnification with a figure?', 'Can you derive apparent depth and lateral displacement?', 'Can you derive the acceptance angle and numerical aperture of a fibre?', 'Can you derive the lens maker\'s formula from refraction at two surfaces?', 'Can you derive the prism formula and dispersive power?'],
      motto: 'Draw, sign, substitute, interpret.'
    },

    map: {
      title: 'Ray Optics',
      theme: 'Reflection and refraction shape every image',
      big: 'Light travels in straight rays and changes direction only at surfaces. Reflection ($i = r$) gives mirrors; Snell\'s law ($n_1\\sin i = n_2\\sin r$) gives apparent depth, total internal reflection, lenses and the prism; and the colour dependence of n gives dispersion.',
      hub: { name: 'Light at a surface', fig: hubFig(), f: ['$i = r$', '$n_1\\sin i = n_2\\sin r$'] },
      nodes: [
        { name: 'Mirrors', fig: figMirror(), key: '$\\dfrac{1}{v} + \\dfrac{1}{u} = \\dfrac{1}{f}$', note: '$m = -v/u$, $f = R/2$.' },
        { name: 'Speed of light', key: '$n = \\dfrac{c}{v}$', note: 'Fizeau: $v = 2dN\\omega/\\pi$.' },
        { name: 'Refraction', fig: figDepth(), key: '$d\' = \\dfrac{d}{n}$', note: 'Bends towards the normal in a denser medium.' },
        { name: 'Total internal reflection', fig: figFibre(), key: '$\\sin i_c = \\dfrac{1}{n}$', note: 'Fibres, diamonds, mirages.' },
        { name: 'Lenses', fig: figLens(), key: '$\\dfrac{1}{v} - \\dfrac{1}{u} = \\dfrac{1}{f}$', note: 'Lens maker\'s formula sets f.' },
        { name: 'Power', key: '$P = P_1 + P_2$', note: 'Dioptre $=$ m⁻¹.' },
        { name: 'Prism', fig: figPrism(0), key: '$n = \\dfrac{\\sin\\frac{A + D}{2}}{\\sin\\frac{A}{2}}$', note: 'Symmetric path at D.' },
        { name: 'Dispersion and scattering', key: '$I \\propto \\dfrac{1}{\\lambda^4}$', note: 'Violet bends most; blue sky.' }
      ],
      links: [[1, 2, 'sets n for'], [2, 3, 'beyond $i_c$ gives'], [2, 4, 'at two curved faces gives'], [4, 5, 'combine through'], [2, 6, 'at two plane faces gives'], [6, 7, 'n by colour gives']],
      flow: { title: 'How to solve a mirror or lens problem', steps: ['Draw the ray diagram, light from the left', 'Put signs on u, f and R', 'Use the right equation: $+$ for mirrors, $-$ for lenses', 'Find m with its sign', 'Read the nature: sign of v and of m'] },
      numbers: [['$3 \\times 10^8$ m s⁻¹', 'speed of light in vacuum'], ['$4/3$ and $1.5$', 'n of water and glass'], ['$48.6^\\circ$', 'critical angle of water'], ['$41.8^\\circ$', 'critical angle of glass, $n = 1.5$'], ['$37.2^\\circ$', 'D for a $60^\\circ$ glass prism'], ['$9.4$', 'violet to red scattering ratio']],
      connect: { before: ['Unit 5: light is an EM wave'], after: ['Unit 7: wave optics and optical instruments', 'Unit 8: photons'] }
    }
  };
})();
