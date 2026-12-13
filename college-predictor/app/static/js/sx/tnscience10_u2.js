/* Science Studio (TN Class 10), Unit 2 Optics: Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   Tamil Nadu State Board Science, Class 10, Unit 2. The Quick sheet for this unit is its own page (tnscience10_sheet).
   Lens distances use the Cartesian sign convention of the textbook: u is negative, f is positive for a convex lens and negative for a concave lens,
   and 1/f = 1/v - 1/u. The ray diagrams are computed: the image is placed by the lens formula and each ray is drawn through the image tip.
   The refraction and prism figures are traced with Snell's law. */
(function () {
  var F = window.SX_FIG, C = F.C;
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function M(x, y, t, o) { return F.mlab(x, y, t, o); }
  function r1(v) { return Math.round(v * 10) / 10; }
  // an arrowhead in the middle of a segment, pointing from (x1,y1) to (x2,y2)
  function mid(x1, y1, x2, y2, c, k) {
    k = k == null ? 0.5 : k;
    var x = x1 + (x2 - x1) * k, y = y1 + (y2 - y1) * k, a = Math.atan2(y2 - y1, x2 - x1), h = 6;
    return '<path d="M' + r1(x + h * 0.5 * Math.cos(a)) + ' ' + r1(y + h * 0.5 * Math.sin(a)) + ' L' + r1(x - h * 0.5 * Math.cos(a) - 3.2 * Math.sin(a)) + ' ' + r1(y - h * 0.5 * Math.sin(a) + 3.2 * Math.cos(a)) +
      ' L' + r1(x - h * 0.5 * Math.cos(a) + 3.2 * Math.sin(a)) + ' ' + r1(y - h * 0.5 * Math.sin(a) - 3.2 * Math.cos(a)) + ' Z" fill="' + c + '"/>';
  }
  // the part of the ray from (x,y) in direction (dx,dy) that stays inside the box [2, w-2] x [2, h-2]: returns its far end
  function toEdge(x, y, dx, dy, w, h) {
    var t = 1e9;
    if (dx > 0) t = Math.min(t, (w - 3 - x) / dx); if (dx < 0) t = Math.min(t, (3 - x) / dx);
    if (dy > 0) t = Math.min(t, (h - 3 - y) / dy); if (dy < 0) t = Math.min(t, (3 - y) / dy);
    return [x + dx * t, y + dy * t];
  }
  function upArrow(x, y0, y1, c, dash) {
    var d = y1 < y0 ? 1 : -1;
    return F.line(x, y0, x, y1 + d * 5, { c: c, w: 2.2, dash: dash }) + '<path d="M' + r1(x) + ' ' + r1(y1) + ' L' + r1(x - 4) + ' ' + r1(y1 + d * 7) + ' L' + r1(x + 4) + ' ' + r1(y1 + d * 7) + ' Z" fill="' + c + '"/>';
  }
  /* optic(o): a computed ray diagram.
     o.kind 'cm' concave mirror, 'vm' convex mirror, 'vl' convex lens, 'cl' concave lens; o.f focal length and o.u object distance (both in px, positive);
     o.h object height (px); o.w, o.H the figure size; o.px the pole or optical centre (svg x); o.ay the principal axis (svg y); o.ap half height of the mirror or lens;
     o.rays: any of 'par' (parallel to the axis), 'foc' (through or towards a focus), 'ctr' (through C, or through O for a lens), 'pole' (to the pole);
     o.marks: which points to mark; o.cap a caption line under the axis; o.label the aria label. */
  function optic(o) {
    // a mirror is drawn as a shallow arc (radius 2.5 R, a mirror of small aperture) so that every ray obeys its rule to within a pixel;
    // C and F are still marked at their true distances, R = 2f
    var mir = o.kind === 'cm' || o.kind === 'vm', fs = (o.kind === 'cm' || o.kind === 'cl') ? -o.f : o.f, u = -o.u, h = o.h, w = o.w, H = o.H, px = o.px, ay = o.ay, R = 5 * o.f, s = '';
    var v = mir ? 1 / (1 / fs - 1 / u) : 1 / (1 / fs + 1 / u), m = mir ? -v / u : v / u, hi = m * h, real = mir ? v < 0 : v > 0;
    function X(x) { return px + x; } function Y(y) { return ay - y; }
    function xs(y) { if (!mir) return 0; var k = Math.sqrt(R * R - y * y); return o.kind === 'cm' ? -R + k : R - k; }
    // principal axis
    s += F.line(4, ay, w - 4, ay, { c: C.mut, w: 1 });
    // the mirror or the lens
    if (mir) {
      var a = o.ap, sg = R - Math.sqrt(R * R - a * a), xe = o.kind === 'cm' ? -sg : sg, k2;
      s += '<path d="M' + r1(X(xe)) + ' ' + r1(Y(a)) + ' A' + R + ' ' + R + ' 0 0 ' + (o.kind === 'cm' ? 1 : 0) + ' ' + r1(X(xe)) + ' ' + r1(Y(-a)) + '" fill="none" stroke="' + C.navy + '" stroke-width="2.6"/>';
      for (k2 = -a + 5; k2 <= a - 3; k2 += 7) { var hx = X(xs(k2)) + 1.5; s += F.line(hx, Y(k2), hx + 5, Y(k2) - 4, { c: C.mut, w: 0.9 }); }
    } else s += F.lens(px, ay, o.ap, { kind: o.kind === 'cl' ? 'concave' : 'convex' });
    // marked points
    var pts = mir ? [['P', 0], ['F', fs], ['C', 2 * fs]] : [['O', 0], ['F₁', -o.f], ['F₂', o.f], ['2F₁', -2 * o.f], ['2F₂', 2 * o.f]];
    pts.forEach(function (p) {
      if (o.marks && o.marks.split(',').indexOf(p[0]) < 0) return;
      var x = X(p[1]); if (x < 6 || x > w - 6) return;
      s += F.line(x, ay - 3, x, ay + 3, { c: C.navy, w: 1.4 }) + T(x + (p[0] === 'P' ? -7 : p[0] === 'O' ? 8 : 0), ay + 10, p[0], { s: 10 });
    });
    // object
    if (!o.bare) s += upArrow(X(u), ay, Y(h), C.navy);
    // rays
    var cols = { par: C.or, foc: C.ok, ctr: C.vio, pole: C.amber }, I = [v, hi], Tp = [u, h];
    (o.bare ? [] : o.rays || ['par', 'foc']).forEach(function (r) {
      var Hp;
      if (r === 'par') Hp = [xs(h), h];
      else if (r === 'foc') Hp = [xs(hi), hi];
      else if (r === 'pole') Hp = [0, 0];
      else if (mir) { // along the line through the object tip and C, meeting the mirror
        var Cx = 2 * fs, yy = h * (0 - Cx) / (u - Cx), it; for (it = 0; it < 6; it++) yy = h * (xs(yy) - Cx) / (u - Cx); Hp = [xs(yy), yy];
      } else Hp = [0, 0];
      var c = cols[r], x1 = X(Tp[0]), y1 = Y(Tp[1]), x2 = X(Hp[0]), y2 = Y(Hp[1]);
      s += F.line(x1, y1, x2, y2, { c: c, w: 1.5 }) + mid(x1, y1, x2, y2, c, 0.5);
      var dx = real ? I[0] - Hp[0] : Hp[0] - I[0], dy = real ? I[1] - Hp[1] : Hp[1] - I[1];
      if (Math.abs(dx) + Math.abs(dy) < 1e-6) return;
      var e = toEdge(x2, y2, dx, -dy, w, H);
      s += F.line(x2, y2, e[0], e[1], { c: c, w: 1.5 }) + mid(x2, y2, e[0], e[1], c, 0.35);
      if (!real) {
        s += F.line(x2, y2, X(I[0]), Y(I[1]), { c: c, w: 1.1, dash: 1 });
        // a diverging parallel ray seems to come from the focus: carry the dashed line on through the image to the axis
        if (r === 'par' && Math.abs(Hp[1] - I[1]) > 1e-6) { var x0 = Hp[0] - Hp[1] * (I[0] - Hp[0]) / (I[1] - Hp[1]);
          if ((x0 - I[0]) * (I[0] - Hp[0]) > 0 && X(x0) > 3 && X(x0) < w - 3) s += F.line(X(I[0]), Y(I[1]), X(x0), ay, { c: c, w: 1.1, dash: 1 }); }
      }
      // a ray aimed at a focus beyond a diverging mirror or lens: show where it was heading
      if (r === 'foc' && (o.kind === 'vm' || o.kind === 'cl') && X(o.f) < w - 3) s += F.line(x2, y2, X(o.f), ay, { c: c, w: 1.1, dash: 1 });
    });
    // image
    if (!o.bare && isFinite(v) && Math.abs(v) < 4000) s += upArrow(X(v), ay, Y(hi), C.bad, !real);
    if (o.cap) s += T(o.capx || w / 2, H - 8, o.cap, { s: 10, b: 0, c: C.ink });
    return F.svg(w, H, s + (o.extra || ''), o.label);
  }

  function S(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 10, c: C.ink, b: 0 }, o || {})); }
  // Snell's law in vector form: d is the unit direction of the ray, nn the unit normal pointing back into the first medium
  function refr(d, nn, n1, n2) {
    var ci = -(d[0] * nn[0] + d[1] * nn[1]), e = n1 / n2, k = 1 - e * e * (1 - ci * ci);
    if (k < 0) return null; var q = e * ci - Math.sqrt(k); return [e * d[0] + q * nn[0], e * d[1] + q * nn[1]];
  }
  // where the ray p + t d meets the line through a and b
  function hit(p, d, a, b) {
    var ex = b[0] - a[0], ey = b[1] - a[1], den = d[0] * ey - d[1] * ex, t = ((a[0] - p[0]) * ey - (a[1] - p[1]) * ex) / den; return [p[0] + t * d[0], p[1] + t * d[1]];
  }
  function unit(x, y) { var L = Math.sqrt(x * x + y * y); return [x / L, y / L]; }

  // ---- figures (each a function: call it where it is shown)
  // refraction from air into glass, mu = 1.5, i = 45 degrees: r = 28.1 degrees
  function figRefract() {
    var x = 96, y = 54, i = 45 * Math.PI / 180, r = Math.asin(Math.sin(i) / 1.5), s = F.rect(8, y, 176, 56, { fill: '#e3effd', c: 'none' }) + F.line(8, y, 184, y, { c: C.navy, w: 1.6 });
    var ax = x - 52 * Math.sin(i), ay = y - 52 * Math.cos(i), bx = x + 54 * Math.sin(r), by = y + 54 * Math.cos(r);
    s += F.line(x, 8, x, 106, { c: C.mut, w: 1, dash: 1 }) + F.line(ax, ay, x, y, { c: C.or, w: 1.7 }) + mid(ax, ay, x, y, C.or) + F.line(x, y, bx, by, { c: C.or, w: 1.7 }) + mid(x, y, bx, by, C.or);
    s += F.line(x, y, x + 52 * Math.sin(i), y + 52 * Math.cos(i), { c: C.mut, w: 1, dash: 1 });
    s += F.angle(x, y, 22, 90, 135, 'i') + F.angle(x, y, 26, 270, 270 + r * 180 / Math.PI, 'r');
    s += S(30, 20, 'air', { b: 1, c: C.navy }) + S(30, 102, 'glass', { b: 1, c: C.navy }) + S(150, 24, 'i = 45°', { c: C.or }) + S(48, 68, 'r = 28°', { c: C.or }) + S(48, 82, 'towards normal', { c: C.ink });
    return F.svg(192, 114, s, 'a ray goes from air into glass of refractive index 1.5 at 45 degrees and bends towards the normal, to an angle of refraction of 28 degrees');
  }
  // dispersion by a prism, traced with Snell's law; the spread is exaggerated (n = 1.48 for red, 1.62 for violet) so that it shows
  function figPrism(big) {
    var A = [100, 12], B = [44, 108], Cc = [156, 108], s = F.poly([A, B, Cc], { fill: '#eef6fd', c: C.navy, w: 1.5 });
    var d0 = unit(1, -0.32), p0 = [4, 82], P = hit(p0, d0, A, B), nAB = unit(-(B[1] - A[1]), B[0] - A[0]), nAC = unit(Cc[1] - A[1], -(Cc[0] - A[0]));
    if (nAB[0] > 0) nAB = [-nAB[0], -nAB[1]]; if (nAC[0] < 0) nAC = [-nAC[0], -nAC[1]];
    s += F.line(p0[0], p0[1], P[0], P[1], { c: C.ink, w: 2.2 }) + mid(p0[0], p0[1], P[0], P[1], C.ink) + S(18, 66, 'white', { b: 1, a: 'start' });
    [[1.48, C.bad, 'R'], [1.55, C.ok, ''], [1.62, C.vio, 'V']].forEach(function (c) {
      var d1 = refr(d0, nAB, 1, c[0]), Q = hit(P, d1, A, Cc), d2 = refr(d1, [-nAC[0], -nAC[1]], c[0], 1);
      var E = [Q[0] + d2[0] * 50, Q[1] + d2[1] * 50];
      s += F.line(P[0], P[1], Q[0], Q[1], { c: c[1], w: 1.3 }) + F.line(Q[0], Q[1], E[0], E[1], { c: c[1], w: 1.7 }) + (c[2] ? F.lab(E[0] + 7, E[1], c[2], { s: 11, b: 1, c: c[1] }) : '');
    });
    return F.svg(big ? 210 : 200, 118, s + S(100, 114, 'violet bends most, red least', { c: C.navy }), 'white light enters a glass prism and splits into a spectrum: red is bent the least and comes out on top, violet is bent the most');
  }
  function figSky() {
    var s = F.rect(6, 40, 188, 62, { fill: '#e3effd', c: 'none' }) + F.line(6, 40, 194, 40, { c: C.f3, w: 1, dash: 1 }) + F.ground(6, 194, 102);
    s += F.circ(150, 16, 9, { fill: '#ffe08a', c: C.amber, w: 1.3 }) + F.arrow(150, 28, 150, 92, { c: C.amber, w: 1.6, h: 6 }) + S(166, 54, 'short', { a: 'start' }) + S(166, 66, 'path', { a: 'start' });
    s += F.circ(14, 92, 8, { fill: '#ffb38a', c: C.bad, w: 1.3 }) + F.arrow(24, 92, 140, 96, { c: C.bad, w: 1.6, h: 6 }) + F.dot(150, 98, C.navy, 3);
    s += S(78, 82, 'long path through air', { c: C.bad }) + S(70, 30, 'noon: blue sky', { b: 1, c: C.blue }) + S(100, 114, 'sunset: blue lost, sun looks red', { c: C.ink });
    s += F.arrow(110, 70, 96, 56, { c: C.blue, w: 1.2, h: 4 }) + F.arrow(110, 70, 124, 56, { c: C.blue, w: 1.2, h: 4 }) + F.dot(110, 70, C.blue, 2.4);
    return F.svg(200, 122, s, 'at noon sunlight crosses a short path of air and the scattered blue light fills the sky; at sunset it crosses a long path, the blue is scattered away and the sun looks red');
  }
  // the eye: eyeball of radius r at (cx, cy), lens at cx - 0.55 r, retina at the back
  function eye(cx, cy, r) {
    return F.circ(cx, cy, r, { fill: '#f7f9fe', c: C.navy, w: 1.5 }) + F.path('M' + n(cx - r * 0.86) + ' ' + n(cy - r * 0.5) + ' Q' + n(cx - r * 1.2) + ' ' + cy + ' ' + n(cx - r * 0.86) + ' ' + n(cy + r * 0.5), { c: C.navy, w: 1.5, fill: '#e3f1fb' }) +
      F.ell(cx - r * 0.55, cy, 6, r * 0.42, '#dcecfb', C.navy) + '<path d="M' + n(cx + r * 0.5) + ' ' + n(cy - r * 0.866) + ' A' + r + ' ' + r + ' 0 0 1 ' + n(cx + r * 0.5) + ' ' + n(cy + r * 0.866) + '" fill="none" stroke="' + C.bad + '" stroke-width="3"/>';
  }
  function n(v) { return Math.round(v * 10) / 10; }
  function figEye() {
    var cx = 130, cy = 62, r = 40, lx = cx - 0.55 * r, ox = 20, oh = 22, R = cx + r, iy = cy + oh * (R - lx) / (lx - ox), s = F.line(4, cy, 186, cy, { c: C.mut, w: 1 }) + eye(cx, cy, r);
    s += upArrow(ox, cy, cy - oh, C.navy) + F.line(ox, cy - oh, lx, cy - oh, { c: C.or, w: 1.4 }) + F.line(lx, cy - oh, R, iy, { c: C.or, w: 1.4 }) + mid(lx, cy - oh, R, iy, C.or, 0.5) +
      F.line(ox, cy - oh, R, iy, { c: C.vio, w: 1.3 }) + mid(ox, cy - oh, lx, cy, C.vio, 0.5) + upArrow(R - 2, cy, iy, C.bad);
    s += S(lx, 12, 'eye lens', { b: 1, c: C.navy }) + S(176, 16, 'retina', { b: 1, c: C.bad }) + S(98, 114, 'real, inverted image on the retina', { c: C.ink });
    return F.svg(196, 122, s, 'the eye lens forms a real, inverted image of an object on the retina at the back of the eye');
  }
  function figMyopia() {
    var cx = 124, cy = 58, r = 38, lx = cx - 0.55 * r, fx = cx + 12, R = cx + r, s = F.line(4, cy, 190, cy, { c: C.mut, w: 1 }) + eye(cx, cy, r);
    [-12, 12].forEach(function (h) { 
      s += F.line(8, cy + h, lx, cy + h, { c: C.or, w: 1.4 }) + mid(8, cy + h, lx, cy + h, C.or, 0.5) + F.line(lx, cy + h, R - 3, cy - h * (R - 3 - fx) / (fx - lx), { c: C.or, w: 1.4 }); });
    s += F.dot(fx, cy, C.bad, 3) + S(56, 22, 'image in front', { b: 1, c: C.bad }) + S(56, 10, 'eyeball too long', { c: C.ink }) +
      F.lens(28, 104, 12, { kind: 'concave' }) + S(44, 104, 'fix: concave lens', { a: 'start', b: 1, c: C.navy });
    return F.svg(196, 122, s, 'myopia: parallel rays from a far object meet in front of the retina because the eyeball is too long; a concave lens corrects it');
  }
  function figHyper() {
    var cx = 118, cy = 58, r = 38, lx = cx - 0.55 * r, R = cx + r, bx = R + 22, nx = 14, s = F.line(4, cy, 192, cy, { c: C.mut, w: 1 }) + eye(cx, cy, r);
    [-13, 13].forEach(function (h) { var ry = cy + h - h * (R - lx) / (bx - lx);
      s += F.line(nx, cy, lx, cy + h, { c: C.or, w: 1.4 }) + mid(nx, cy, lx, cy + h, C.or, 0.5) + F.line(lx, cy + h, R, ry, { c: C.or, w: 1.4 }) + F.line(R, ry, bx, cy, { c: C.or, w: 1.1, dash: 1 }); });
    s += F.dot(nx, cy, C.navy, 3) + S(nx, 72, 'N', { b: 1, c: C.navy }) + F.dot(bx, cy, C.bad, 3) + S(56, 24, 'image behind', { b: 1, c: C.bad }) + S(56, 11, 'eyeball too short', { c: C.ink }) +
      F.lens(28, 104, 12, {}) + S(44, 104, 'fix: convex lens', { a: 'start', b: 1, c: C.navy });
    return F.svg(198, 122, s, 'hypermetropia: rays from a near object would meet behind the retina because the eyeball is too short; a convex lens corrects it');
  }
  function figLensReal(big) { return optic({ kind: 'vl', f: 32, u: 48, h: 20, w: big ? 230 : 200, H: 122, px: big ? 86 : 80, ay: 62, ap: 44, rays: ['par', 'ctr', 'foc'], marks: 'O,F₁,F₂,2F₁,2F₂', label: 'convex lens, object between F1 and 2F1: the rays meet beyond 2F2, giving a real, inverted, enlarged image' }); }
  function figLensFar() { return optic({ kind: 'vl', f: 30, u: 80, h: 22, w: 200, H: 120, px: 104, ay: 58, ap: 40, rays: ['par', 'ctr'], marks: 'O,F₁,F₂,2F₁,2F₂', label: 'convex lens, object beyond 2F1: real, inverted, diminished image between F2 and 2F2' }); }
  function figMagnifier() { return optic({ kind: 'vl', f: 44, u: 24, h: 16, w: 200, H: 118, px: 120, ay: 70, ap: 44, rays: ['par', 'ctr'], marks: 'O,F₁,F₂', label: 'convex lens as a simple microscope: object between F1 and O gives a virtual, erect, enlarged image on the same side' }); }
  function figConcaveL() { return optic({ kind: 'cl', f: 44, u: 76, h: 26, w: 200, H: 118, px: 110, ay: 66, ap: 40, rays: ['par', 'ctr'], marks: 'O,F₁,F₂', label: 'concave lens: the parallel ray spreads out as if from F1; the image is virtual, erect and diminished, between F1 and O' }); }
  function figPower() {
    var s = '', x = 40, ay = 58;
    s += F.line(4, ay, 196, ay, { c: C.mut, w: 1 });
    [[50, C.or, '+4 D'], [100, C.ok, '+2 D']].forEach(function (p, j) {
      [-16, 16].forEach(function (y0) { var yy = ay + y0 + (j ? 3 : -3); s += F.line(8, yy, x, yy, { c: p[1], w: 1.4 }) + F.line(x, yy, x + p[0], ay, { c: p[1], w: 1.4 }) + mid(x, yy, x + p[0], ay, p[1], 0.6); });
      s += F.line(x + p[0], ay - 4, x + p[0], ay + 4, { c: C.navy, w: 1.4 }) + T(x + p[0], ay + (j ? 30 : -30), (j ? 'f = 50 cm, ' : 'f = 25 cm, ') + p[2], { s: 9.5, c: p[1] });
    });
    s += F.lens(x, ay, 26, {}) + T(100, 112, 'shorter f, more power', { s: 10.5, c: C.navy });
    return F.svg(200, 118, s, 'two convex lenses drawn to one scale: focal length 25 cm is power plus 4 dioptre, 50 cm is plus 2 dioptre; the shorter focal length bends light more');
  }

  window.SX = {
    studio: 'tnscience10', id: 'u2',

    tips: {
      title: 'Optics',
      tagline: 'Light bends when its speed changes: get the direction of the bend and the signs right, and the images follow.',
      about: { text: 'Light <b>refracts</b> (bends) when it passes from one medium into another, because its speed changes. A prism splits white light into colours (<b>dispersion</b>), air molecules <b>scatter</b> blue light most, and <b>lenses</b> use refraction to form images. The eye is a lens system, its defects are corrected with lenses, and microscopes and telescopes are lenses put together.', fig: figRefract() },
      example: { text: 'A $4$ cm object stands $15$ cm in front of a convex lens of focal length $10$ cm. $u = -15$, $f = +10$: $\\dfrac{1}{v} = \\dfrac{1}{f} + \\dfrac{1}{u} = \\dfrac{1}{10} - \\dfrac{1}{15} = \\dfrac{1}{30}$, so $v = +30$ cm. $m = \\dfrac{v}{u} = \\dfrac{30}{-15} = -2$ and $h\' = -8$ cm: real, inverted, enlarged, beyond $2F_2$.', fig: figLensReal() },
      remember: ['$u$ is always negative; $f$ is positive for a convex lens and negative for a concave lens', 'Real images are inverted and $m$ is negative; virtual images are erect and $m$ is positive', 'Change $f$ to metres before $P = \\dfrac{1}{f}$'],
      tips: [
        { icon: 'compass', col: 'navy', title: 'Fast to slow: towards the normal', how: 'Going into a denser medium (slower light) the ray bends <b>towards</b> the normal; coming out it bends <b>away</b>. Angles are always measured from the normal. $\\mu = \\dfrac{c}{v} = \\dfrac{\\sin i}{\\sin r}$ from air.', fig: figRefract(),
          ex: ['$i = 45^\\circ$ into glass, $\\mu = 1.5$: $\\sin r = \\dfrac{0.707}{1.5} = 0.471$, $r \\approx 28^\\circ$', 'Speed in glass: $v = \\dfrac{3 \\times 10^{8}}{1.5} = 2 \\times 10^{8}$ m s⁻¹'] },
        { icon: 'wave', col: 'vio', title: 'Short wavelength: bends most, scatters most', how: 'Violet has the shortest wavelength, so a prism bends it most and red least. Rayleigh scattering goes as $\\dfrac{1}{\\lambda^4}$, so blue and violet are scattered most: a blue sky and a red sunset.', fig: figPrism(),
          ex: ['Blue $400$ nm against red $700$ nm: $\\left(\\dfrac{700}{400}\\right)^4 = 1.75^4 \\approx 9.4$', 'So blue light is scattered about $9$ times as much as red'] },
        { icon: 'pencil', col: 'or', title: 'Signs before numbers', how: 'Write $u$, $f$ (and $v$ if given) with their signs first, then use $\\dfrac{1}{f} = \\dfrac{1}{v} - \\dfrac{1}{u}$. A positive $v$ means a real image on the other side of the lens.', fig: figLensFar(),
          ex: ['Convex, $f = +20$ cm, $u = -30$ cm: $\\dfrac{1}{v} = \\dfrac{1}{20} - \\dfrac{1}{30} = \\dfrac{1}{60}$', '$v = +60$ cm, $m = \\dfrac{60}{-30} = -2$: real, inverted, twice the size'] },
        { icon: 'check', col: 'ok', title: 'Concave lens: virtual, erect, diminished', how: 'A concave lens always gives a virtual, erect, diminished image between $F_1$ and $O$, on the same side as the object. Your numbers must agree: $v$ negative, $0 \\lt m \\lt 1$.', fig: figConcaveL(),
          ex: ['$f = -15$ cm, $u = -30$ cm: $\\dfrac{1}{v} = -\\dfrac{1}{15} - \\dfrac{1}{30} = -\\dfrac{1}{10}$', '$v = -10$ cm, $m = \\dfrac{-10}{-30} = +\\dfrac{1}{3}$'] },
        { icon: 'ruler', col: 'amber', title: 'Power in one step', how: 'With $f$ in centimetres, $P = \\dfrac{100}{f}$ dioptre. Keep the sign: convex $+$, concave $-$. The shorter the focal length, the greater the power.', fig: figPower(),
          ex: ['Convex lens, $f = 25$ cm: $P = \\dfrac{100}{25} = +4$ D', '$P = -2$ D: $f = \\dfrac{100}{-2} = -50$ cm, a concave lens'] },
        { icon: 'eye', col: 'teal', title: 'Myopia: minus lens', how: 'In myopia the image of a far object forms in front of the retina. A concave lens of focal length $f = -x$ ($x$ = far point of the eye) corrects it.', fig: figMyopia(),
          ex: ['Far point $2$ m: $f = -2$ m', '$P = \\dfrac{1}{-2} = -0.5$ D'] },
        { icon: 'search', col: 'navy', title: 'Hypermetropia: plus lens', how: 'The near point $d$ moves beyond $D = 25$ cm. A convex lens of $f = \\dfrac{dD}{d - D}$ brings a book at $25$ cm into focus.', fig: figHyper(),
          ex: ['Near point $d = 50$ cm: $f = \\dfrac{50 \\times 25}{50 - 25} = 50$ cm', '$P = \\dfrac{100}{50} = +2$ D'] },
        { icon: 'plus', col: 'or', title: 'Simple microscope: 1 + D/f', how: 'A convex lens with the object between $F_1$ and $O$ gives a virtual, erect, enlarged image. With the image at the near point, $m = 1 + \\dfrac{D}{f}$, $D = 25$ cm.', fig: figMagnifier(),
          ex: ['$f = 5$ cm: $m = 1 + \\dfrac{25}{5} = 6$', '$f = 2.5$ cm: $m = 1 + 10 = 11$; shorter $f$, more magnification'] }
      ],
      types: { title: 'How the unit is asked in the SSLC paper', items: [
        { name: '1 mark (Part I)', note: 'Colour that bends or scatters most, lens for a defect, power from $f$, near point $25$ cm' },
        { name: '2 marks (Part II)', note: 'State Snell\'s law; define dispersion, power or 1 dioptre; why the sky is blue' },
        { name: '4 marks (Part III)', note: 'Ray diagram for one object position; lens formula numerical; myopia against hypermetropia', fig: figLensFar() },
        { name: '7 marks (Part IV)', note: 'Convex lens images for several positions; the eye with its parts; defects with ray diagrams', fig: figEye() }
      ] },
      checklist: ['Can you state the two laws of refraction and use $\\mu = \\dfrac{c}{v}$?', 'Can you explain dispersion and why the sky is blue and the sunset red?', 'Can you draw the convex lens ray diagram for every object position?', 'Can you use $\\dfrac{1}{f} = \\dfrac{1}{v} - \\dfrac{1}{u}$ and $m = \\dfrac{v}{u}$ with the signs?', 'Can you give the cause and correction of myopia and hypermetropia with diagrams?'],
      motto: 'Two rays, the right signs, then read the image.'
    },

    map: {
      title: 'Optics',
      theme: 'Light bends when its speed changes',
      big: 'Light changes speed when it enters a new medium, so it bends. The amount of bending depends on the colour (dispersion), small particles scatter short wavelengths most (blue sky), and curved glass surfaces bend rays to form images. The eye, spectacles, microscopes and telescopes all work by lenses.',
      hub: { name: 'Image by a convex lens', fig: figLensReal(1), f: ['$\\mu = \\dfrac{c}{v} = \\dfrac{\\sin i}{\\sin r}$', '$\\dfrac{1}{f} = \\dfrac{1}{v} - \\dfrac{1}{u}$', '$m = \\dfrac{v}{u}$, $P = \\dfrac{1}{f}$'] },
      nodes: [
        { name: 'Refraction and Snell\'s law', fig: figRefract(), key: '$\\dfrac{\\sin i}{\\sin r} = \\dfrac{\\mu_2}{\\mu_1}$', note: 'Into a denser medium: towards the normal.' },
        { name: 'Dispersion', fig: figPrism(), key: 'VIBGYOR', note: 'Violet bends most, red least; a rainbow.' },
        { name: 'Scattering', fig: figSky(), key: '$S \\propto \\dfrac{1}{\\lambda^4}$', note: 'Rayleigh: blue sky, red sunset. Also Mie, Tyndall, Raman.' },
        { name: 'Convex and concave lenses', fig: figConcaveL(), key: 'Convex converges, concave diverges', note: 'Concave: always virtual, erect, diminished.' },
        { name: 'Lens formula and power', key: '$P = \\dfrac{1}{f}$, in dioptre', note: 'Convex $+$, concave $-$; $u$ always negative.' },
        { name: 'The human eye', fig: figEye(), key: 'Near point $25$ cm', note: 'Ciliary muscles change the focal length (accommodation).' },
        { name: 'Defects of vision', fig: figMyopia(), key: 'Myopia $-$, hypermetropia $+$', note: 'Presbyopia: bifocal; astigmatism: cylindrical lens.' },
        { name: 'Microscopes and telescopes', key: '$m = 1 + \\dfrac{D}{f}$', note: 'Two convex lenses: objective and eyepiece.' }
      ],
      links: [[0, 1, 'a different speed for each colour gives'], [0, 3, 'two curved faces make'], [3, 4, 'numbers by'], [3, 5, 'the eye lens is a'], [5, 6, 'a wrong focal length or eyeball size gives'], [4, 7, 'short focal lengths give the magnification in']],
      flow: { title: 'How to solve a lens numerical', steps: ['Name the lens and sketch the object and the lens', 'Write $u$ and $f$ with their signs', 'Use $\\dfrac{1}{v} = \\dfrac{1}{f} + \\dfrac{1}{u}$ and keep the sign of $v$', 'Find $m = \\dfrac{v}{u}$, then $h\' = mh$', 'State the position and nature from the signs'] },
      numbers: [['$3 \\times 10^{8}$ m s⁻¹', 'speed of light in vacuum'], ['$1.33$', 'refractive index of water'], ['$1.5$', 'glass'], ['$2.42$', 'diamond'], ['$25$ cm', 'near point of a normal eye'], ['$1$ D', 'power of a lens of focal length 1 m']],
      connect: { before: ['Class 9: reflection of light and mirrors'], after: ['+1 and +2 Physics: ray optics and optical instruments'] }
    }
  };
})();
