/* Science Studio (CBSE Class 10), Chapter 9 Light: Reflection and Refraction: Quick sheet, Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   NCERT Science Class 10 (rationalised), Chapter 9. Every distance uses the New Cartesian sign convention. The ray diagrams are computed:
   the image is placed by the mirror or lens formula, and each ray is drawn from the object tip to the mirror or lens and on through
   (or, for a virtual image, back from) the image tip, so the rays meet where the formula says they must. */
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

  // ---- figures (each a function, so every place gets its own copy)
  function figLaws() {
    var x = 95, y = 92, L = 70, i = 40 * Math.PI / 180, s = '';
    s += F.ground(20, 170, y) + F.line(x, y, x, 14, { c: C.mut, w: 1, dash: 1 }) + T(x, 8, 'normal', { s: 9.5, c: C.mut, b: 0 });
    var ax = x - L * Math.sin(i), ayy = y - L * Math.cos(i), bx = x + L * Math.sin(i);
    s += F.line(ax, ayy, x, y, { c: C.or, w: 1.6 }) + mid(ax, ayy, x, y, C.or) + F.line(x, y, bx, ayy, { c: C.or, w: 1.6 }) + mid(x, y, bx, ayy, C.or);
    s += F.angle(x, y, 22, 90, 130, 'i') + F.angle(x, y, 22, 50, 90, 'r');
    s += T(28, 58, 'incident', { s: 9.5, b: 0, c: C.ink }) + T(162, 58, 'reflected', { s: 9.5, b: 0, c: C.ink }) + T(95, 110, 'angle i = angle r', { s: 10.5, c: C.or });
    return F.svg(190, 118, s, 'law of reflection: a ray meets a plane mirror; angle of incidence equals angle of reflection, both measured from the normal');
  }
  function figTerms() {
    return optic({ kind: 'cm', f: 40, u: 400, h: 1, bare: 1, w: 190, H: 118, px: 168, ay: 54, ap: 34, marks: 'P,F,C', label: 'a concave mirror with pole P, focus F and centre of curvature C on the principal axis; PC is twice PF',
      extra: F.arrow(168, 84, 128, 84, { c: C.mut, w: 1, h: 4, both: 1 }) + M(148, 93, 'f', { s: 11 }) + F.arrow(168, 100, 88, 100, { c: C.mut, w: 1, h: 4, both: 1 }) + M(118, 108, 'R = 2f', { s: 11 }) +
        (function () { var s2 = '', k; for (k = 0; k < 3; k++) { var yy = 54 - 26 + k * 26; if (k === 1) continue; var yh = 54 - yy, xh = 168 - (200 - Math.sqrt(40000 - yh * yh));
          s2 += F.line(10, yy, xh, yy, { c: C.or, w: 1.4 }) + mid(10, yy, xh, yy, C.or, 0.3) + F.line(xh, yy, 128, 54, { c: C.or, w: 1.4 }) + mid(xh, yy, 128, 54, C.or, 0.6); } return s2; })() });
  }
  function figBeyondC() { return optic({ kind: 'cm', f: 34, u: 90, h: 22, w: 200, H: 120, px: 178, ay: 56, ap: 32, rays: ['par', 'foc', 'pole'], marks: 'P,F,C', label: 'concave mirror, object beyond C: three rays meet between F and C, giving a real, inverted, diminished image' }); }
  function figInsideF(big) { return optic({ kind: 'cm', f: 50, u: 26, h: 18, w: big ? 210 : 200, H: 118, px: 120, ay: 64, ap: 46, rays: ['par', 'ctr'], marks: 'P,F,C', label: 'concave mirror, object between P and F: the reflected rays spread out and appear to come from a point behind the mirror, a virtual, erect, enlarged image' }); }
  function figConvexM() { return optic({ kind: 'vm', f: 46, u: 80, h: 26, w: 200, H: 118, px: 110, ay: 66, ap: 46, rays: ['par', 'foc'], marks: 'P,F,C', label: 'convex mirror: the reflected rays appear to come from behind the mirror, between P and F, giving a virtual, erect, diminished image' }); }
  function figSign() {
    var px = 120, ay = 62, s = '';
    s += F.line(8, ay, 196, ay, { c: C.mut, w: 1 }) + '<path d="M' + (px - 14) + ' 22 A90 90 0 0 1 ' + (px - 14) + ' 102" fill="none" stroke="' + C.navy + '" stroke-width="2.4"/>' + F.dot(px - 4, ay, C.navy, 2.6) + T(px - 2, ay + 10, 'P', { s: 10 });
    s += F.arrow(px + 6, ay - 8, px + 66, ay - 8, { c: C.ok, w: 1.6, h: 6 }) + T(px + 40, ay - 18, '+ along light', { s: 9.5, c: C.ok });
    s += F.arrow(px - 18, ay - 8, px - 78, ay - 8, { c: C.bad, w: 1.6, h: 6 }) + T(px - 52, ay - 18, '− against light', { s: 9.5, c: C.bad });
    s += F.arrow(px + 40, ay + 4, px + 40, ay + 40, { c: C.bad, w: 1.4, h: 5 }) + T(px + 54, ay + 30, '−', { s: 13, c: C.bad }) + F.arrow(px + 40, ay - 26, px + 40, ay - 52, { c: C.ok, w: 1.4, h: 5 }) + T(px + 54, ay - 46, '+', { s: 13, c: C.ok });
    s += upArrow(20, ay, ay - 22, C.navy) + T(22, ay + 12, 'object', { s: 9.5, b: 0, c: C.ink }) + F.arrow(10, 14, 60, 14, { c: C.or, w: 1.4, h: 5 }) + T(36, 6, 'incident light', { s: 9.5, b: 0, c: C.or });
    s += T(100, 116, 'u is always negative', { s: 10.5, c: C.navy });
    return F.svg(200, 122, s, 'New Cartesian sign convention: object on the left, distances from the pole, positive along the incident light and upwards, negative against it and downwards');
  }
  function figSlab(big) {
    var w = big ? 210 : 196, top = 40, bot = 84, ax = 70, i = 45 * Math.PI / 180, n = 1.5, r = Math.asin(Math.sin(i) / n), s = '';
    var bx = ax + (bot - top) * Math.tan(r), Lin = 44, sx = ax - Lin * Math.sin(i), sy = top - Lin * Math.cos(i), ex = bx + 40 * Math.sin(i), ey = bot + 40 * Math.cos(i);
    s += F.rect(20, top, w - 40, bot - top, { fill: '#e3effd', c: C.navy, w: 1.4 }) + T(w - 44, (top + bot) / 2, 'glass', { s: 10, b: 0, c: C.navy });
    s += F.line(ax, top - 30, ax, top + 16, { c: C.mut, w: 1, dash: 1 }) + F.line(bx, bot - 16, bx, bot + 30, { c: C.mut, w: 1, dash: 1 });
    s += F.line(sx, sy, ax, top, { c: C.or, w: 1.6 }) + mid(sx, sy, ax, top, C.or) + F.line(ax, top, bx, bot, { c: C.or, w: 1.6 }) + mid(ax, top, bx, bot, C.or) + F.line(bx, bot, ex, ey, { c: C.or, w: 1.6 }) + mid(bx, bot, ex, ey, C.or);
    s += F.line(ax, top, ax + (bot - top) + 22, bot + 22, { c: C.mut, w: 1, dash: 1 });
    s += F.angle(ax, top, 18, 90, 135, 'i') + F.angle(ax, top, 22, -90, -90 + r * 180 / Math.PI, 'r') + F.angle(bx, bot, 16, -90, -45, 'e');
    // lateral displacement: perpendicular from the emergent ray to the dashed line, drawn near the bottom
    var px1 = bx + 22 * Math.sin(i), py1 = bot + 22 * Math.cos(i), d = (bot - top) * Math.sin(i - r) / Math.cos(r), qx = px1 + d * Math.cos(i), qy = py1 - d * Math.sin(i);
    s += F.line(px1, py1, qx, qy, { c: C.bad, w: 1.6 }) + T(w - 4, 116, 'lateral shift', { s: 9.5, c: C.bad, a: 'end' });
    s += T(22, 30, 'air', { s: 10, b: 0, c: C.mut });
    return F.svg(w, 124, s, 'a ray through a rectangular glass slab bends towards the normal going in and away from it coming out; the emergent ray is parallel to the incident ray but shifted sideways');
  }
  function figIndex() {
    var D = [['air', 1.0003], ['water', 1.33], ['kerosene', 1.44], ['crown glass', 1.52], ['diamond', 2.42]], x0 = 66, sc = 42, s = '';
    D.forEach(function (d, k) { var y = 14 + k * 19, wd = d[1] * sc; s += T(x0 - 5, y + 6, d[0], { s: 9.5, b: 0, c: C.ink, a: 'end' }) + F.rect(x0, y, wd, 12, { fill: k === 4 ? C.or2 : C.f1, c: k === 4 ? C.or : C.navy, w: 1.1 }) + T(x0 + wd + 4, y + 6, String(d[1]), { s: 9.5, a: 'start' }); });
    s += F.line(x0, 10, x0, 108, { c: C.mut, w: 1 }) + T(110, 116, 'bar length ∝ n (NCERT values)', { s: 9.5, b: 0, c: C.mut });
    return F.svg(200, 122, s, 'refractive index of air, water, kerosene, crown glass and diamond drawn as bars to scale; diamond is the highest at 2.42');
  }
  function figBend() {
    var x = 95, y = 60, i = 50 * Math.PI / 180, r = Math.asin(Math.sin(i) / 1.33), L = 52, s = '';
    s += F.rect(8, y, 174, 52, { fill: C.water, c: 'none', w: 0 }) + F.line(8, y, 182, y, { c: C.navy, w: 1.4 }) + T(22, 12, 'air', { s: 10, b: 0, c: C.mut, a: 'start' }) + T(22, 104, 'water', { s: 10, b: 0, c: C.navy, a: 'start' });
    s += F.line(x, 8, x, 112, { c: C.mut, w: 1, dash: 1 });
    var sx = x - L * Math.sin(i), sy = y - L * Math.cos(i), ex = x + L * Math.sin(r), ey = y + L * Math.cos(r);
    s += F.line(sx, sy, x, y, { c: C.or, w: 1.6 }) + mid(sx, sy, x, y, C.or) + F.line(x, y, ex, ey, { c: C.or, w: 1.6 }) + mid(x, y, ex, ey, C.or) + F.line(x, y, x + L * Math.sin(i), y + L * Math.cos(i), { c: C.mut, w: 1, dash: 1 });
    s += F.angle(x, y, 20, 90, 140, 'i') + F.angle(x, y, 24, -90, -90 + r * 180 / Math.PI, 'r') + T(150, 33, 'towards', { s: 9.5, c: C.ok }) + T(150, 44, 'the normal', { s: 9.5, c: C.ok });
    return F.svg(190, 118, s, 'light going from air into water slows down and bends towards the normal, so the angle of refraction is smaller than the angle of incidence');
  }
  function figLensReal(big) { return optic({ kind: 'vl', f: 32, u: 48, h: 20, w: big ? 230 : 200, H: 122, px: big ? 86 : 80, ay: 62, ap: 44, rays: ['par', 'ctr', 'foc'], marks: 'O,F₁,F₂,2F₁,2F₂', label: 'convex lens, object between F1 and 2F1: the rays meet beyond 2F2, giving a real, inverted, enlarged image' }); }
  function figLensFar() { return optic({ kind: 'vl', f: 30, u: 80, h: 22, w: 200, H: 120, px: 104, ay: 58, ap: 40, rays: ['par', 'ctr'], marks: 'O,F₁,F₂,2F₁,2F₂', label: 'convex lens, object beyond 2F1: real, inverted, diminished image between F2 and 2F2' }); }
  function figMagnifier() { return optic({ kind: 'vl', f: 44, u: 24, h: 16, w: 200, H: 118, px: 120, ay: 70, ap: 44, rays: ['par', 'ctr'], marks: 'O,F₁,F₂', label: 'convex lens as a magnifying glass: object between F1 and O gives a virtual, erect, enlarged image on the same side' }); }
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
  function figPair() {
    return F.svg(200, 100, F.grid(8, 8, [56, 66, 62], 19, [['', 'Mirror', 'Lens'], ['formula', '1/v + 1/u', '1/v − 1/u'], ['m', '−v/u', 'v/u'], ['from', 'pole P', 'centre O']]) + T(100, 93, 'each formula equals 1/f', { s: 10, c: C.or }),
      'mirror and lens formulas side by side: mirror 1 over v plus 1 over u, magnification minus v over u; lens 1 over v minus 1 over u, magnification v over u');
  }
  function figNature() {
    var s = F.rect(8, 10, 86, 74, { r: 8, fill: '#fbeaea', c: C.bad, w: 1.2 }) + F.rect(106, 10, 86, 74, { r: 8, fill: C.ok2, c: C.ok, w: 1.2 });
    s += T(51, 24, 'm negative', { c: C.bad }) + T(51, 42, 'real', { s: 10.5, b: 0, c: C.ink }) + T(51, 58, 'inverted', { s: 10.5, b: 0, c: C.ink }) + T(51, 74, 'on a screen', { s: 10, b: 0, c: C.mut });
    s += T(149, 24, 'm positive', { c: C.ok }) + T(149, 42, 'virtual', { s: 10.5, b: 0, c: C.ink }) + T(149, 58, 'erect', { s: 10.5, b: 0, c: C.ink }) + T(149, 74, 'not on a screen', { s: 10, b: 0, c: C.mut });
    return F.svg(200, 102, s + T(100, 94, '|m| > 1 enlarged, |m| < 1 diminished', { s: 9.5, b: 0, c: C.navy }), 'the sign of the magnification tells the nature: negative means real and inverted, positive means virtual and erect');
  }

  window.SX = {
    studio: 'science10', id: 'ch9',

    sheet: {
      title: 'Light: Reflection and Refraction',
      sub: 'Mirrors, refraction, lenses, the sign convention, the two formulas and power, on one page.',
      parts: [
        { name: 'Reflection and mirrors', panels: [
          { name: 'Laws of reflection', fig: figLaws(), f: ['$\\angle i = \\angle r$'],
            pts: ['Incident ray, normal and reflected ray lie in one plane', 'Angles are measured from the normal, not from the surface', 'Plane mirror: virtual, erect, same size, as far behind as the object is in front, laterally inverted'] },
          { name: 'Spherical mirror terms', fig: figTerms(), f: ['$R = 2f$'],
            pts: ['Pole P, centre of curvature C, principal axis, principal focus F', 'Concave: parallel rays meet at F in front (converging)', 'Convex: parallel rays appear to come from F behind (diverging)'] },
          { name: 'Rays for mirror diagrams', fig: figBeyondC(),
            pts: ['Parallel to the axis: reflects through F (concave) or as if from F (convex)', 'Through F, or aimed at F: reflects parallel to the axis', 'Through C, or aimed at C: comes back along itself', 'At the pole: reflects at an equal angle to the axis'] },
          { name: 'Concave mirror images', given: 'object moved in from far away', fig: figInsideF(),
            pts: ['At infinity: at F, point-sized', 'Beyond C: between F and C, real, inverted, diminished', 'At C: at C, real, inverted, same size', 'Between C and F: beyond C, real, inverted, enlarged', 'At F: at infinity', 'Between P and F: behind the mirror, virtual, erect, enlarged'] },
          { name: 'Convex mirror images', fig: figConvexM(),
            pts: ['Always between P and F, behind the mirror', 'Always virtual, erect and diminished', 'Used as a rear-view mirror: erect image and a wider field of view'] },
          { name: 'Sign convention', given: 'New Cartesian', fig: figSign(),
            pts: ['Object on the left; distances from the pole (or optical centre)', 'Along the incident light $+$, against it $-$; up $+$, down $-$', '$f$: concave mirror $-$, convex mirror $+$'] },
          { name: 'Mirror formula', f: ['$\\dfrac{1}{v} + \\dfrac{1}{u} = \\dfrac{1}{f}$', '$m = \\dfrac{h\'}{h} = -\\dfrac{v}{u}$'],
            pts: ['$v$ negative: image in front, real. $v$ positive: behind, virtual', 'Put every value in with its sign'] }
        ] },
        { name: 'Refraction and lenses', panels: [
          { name: 'Laws of refraction', fig: figSlab(), f: ['$\\dfrac{\\sin i}{\\sin r} = \\text{constant}$ (Snell\'s law)'],
            pts: ['Incident ray, refracted ray and normal lie in one plane', 'Rarer to denser: bends towards the normal', 'Glass slab: emergent ray parallel to the incident ray, shifted sideways ($e = i$)'] },
          { name: 'Refractive index', fig: figIndex(), f: ['$n = \\dfrac{c}{v}$', '$n_{21} = \\dfrac{v_1}{v_2} = \\dfrac{n_2}{n_1}$'],
            pts: ['No unit; $c = 3 \\times 10^{8}$ m/s', 'Higher $n$: optically denser, light slower', 'Optical density is not mass density: kerosene (1.44) floats on water (1.33)'] },
          { name: 'Convex lens images', fig: figLensReal(),
            pts: ['Ray parallel to the axis: through $F_2$. Ray through $O$: undeviated. Ray through $F_1$: comes out parallel', 'At infinity: at $F_2$. Beyond $2F_1$: between $F_2$ and $2F_2$, diminished', 'At $2F_1$: at $2F_2$, same size. Between $F_1$ and $2F_1$: beyond $2F_2$, enlarged', 'At $F_1$: at infinity. All these are real and inverted'] },
          { name: 'Magnifier and concave lens', fig: figConcaveL(),
            pts: ['Convex lens, object between $F_1$ and $O$: virtual, erect, enlarged, same side', 'Concave lens, any object: between $F_1$ and $O$, virtual, erect, diminished'] },
          { name: 'Lens formula', f: ['$\\dfrac{1}{v} - \\dfrac{1}{u} = \\dfrac{1}{f}$', '$m = \\dfrac{h\'}{h} = \\dfrac{v}{u}$'],
            pts: ['$f$: convex lens $+$, concave lens $-$', 'Real image: $v$ positive (other side). Virtual: $v$ negative (same side)'] },
          { name: 'Power of a lens', fig: figPower(), f: ['$P = \\dfrac{1}{f}$ ($f$ in metres)', '$P = P_1 + P_2 + \\dots$'],
            pts: ['Unit dioptre (D); $1\\ \\text{D} = 1\\ \\text{m}^{-1}$', 'Convex lens $+$, concave lens $-$'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['Mirror formula has a plus, lens formula a minus; mirror $m$ has a minus, lens $m$ does not', 'Negative $m$: real and inverted. Positive $m$: virtual and erect', 'With $f$ in cm, $P = \\dfrac{100}{f}$ dioptre'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Taking $u$ as positive: the object is on the left, so $u$ is negative', 'Using $f = +15$ cm for a concave mirror or a concave lens', 'Drawing a virtual image with solid lines: extensions are dashed', 'Using $f$ in cm in $P = 1/f$ and getting $0.04$ D for $25$ cm'] },
        { kind: 'key', title: 'Uses to remember', items: ['Concave mirror: torch and headlight reflectors, shaving and dentist\'s mirrors, solar furnaces', 'Convex mirror: rear-view mirrors of vehicles', 'Convex lens: magnifying glass, and spectacles for hypermetropia. Concave lens: spectacles for myopia (Chapter 10)'] }
      ]
    },

    tips: {
      title: 'Light: Reflection and Refraction',
      tagline: 'Draw two rays, fix the signs, and the image tells you the rest.',
      about: { text: 'Light <b>reflects</b> from mirrors with $\\angle i = \\angle r$ and <b>refracts</b> (bends) when its speed changes. Spherical mirrors and lenses form images that you can draw with two rays or find with two formulas, both using the New Cartesian sign convention. Power $P = 1/f$ tells how strongly a lens bends light.', fig: figLensReal() },
      example: { text: 'A $4.0$ cm object is $25.0$ cm in front of a concave mirror, $f = 15.0$ cm. $u = -25.0$, $f = -15.0$. $\\dfrac{1}{v} = -\\dfrac{1}{15} + \\dfrac{1}{25} = -\\dfrac{2}{75}$, so $v = -37.5$ cm. $m = -\\dfrac{v}{u} = -1.5$, $h\' = -6.0$ cm: real, inverted, enlarged.', fig: optic({ kind: 'cm', f: 30, u: 50, h: 16, w: 190, H: 118, px: 168, ay: 50, ap: 30, rays: ['par', 'foc'], marks: 'P,F,C', label: 'concave mirror, object between C and F: real, inverted, enlarged image beyond C' }) },
      remember: ['$u$ is always negative; read the nature from the signs of $v$ and $m$', 'Real images are inverted, virtual images are erect', 'Change cm to m before $P = 1/f$'],
      tips: [
        { icon: 'eye', col: 'navy', title: 'Two rays are enough', how: 'Pick the two easiest rays from the top of the object: parallel to the axis, and through the focus (or the optical centre for a lens). Where they meet is the image.', fig: figBeyondC(),
          ex: ['Mirror: parallel ray through $F$, $F$-ray back parallel', 'Lens: parallel ray through $F_2$, ray through $O$ straight on'] },
        { icon: 'compass', col: 'or', title: 'Signs before numbers', how: 'Write the signed values first: $u$ negative; $f$ negative for a concave mirror and a concave lens, positive for a convex mirror and a convex lens.', fig: figSign(),
          ex: ['Convex mirror, $R = 32$ cm: $f = +16$ cm', 'Concave lens, $f = 15$ cm: write $f = -15$ cm'] },
        { icon: 'swap', col: 'ok', title: 'Mirror plus, lens minus', how: 'Learn the two formulas as a pair. The mirror formula adds, the lens formula subtracts; the minus moves into $m$ for the mirror.', fig: figPair(),
          ex: ['Convex lens $f = +20$, $u = -60$: $\\dfrac{1}{v} = \\dfrac{1}{20} - \\dfrac{1}{60} = \\dfrac{1}{30}$, $v = +30$ cm', '$m = \\dfrac{v}{u} = \\dfrac{30}{-60} = -0.5$: real, inverted, half size'] },
        { icon: 'check', col: 'vio', title: 'Read the nature from m', how: 'After the numbers, look at the sign and size of $m$. That one number gives real or virtual, inverted or erect, and enlarged or diminished.', fig: figNature(),
          ex: ['Concave mirror $f = -20$, $u = -10$: $\\dfrac{1}{v} = -\\dfrac{1}{20} + \\dfrac{1}{10}$, $v = +20$ cm', '$m = -\\dfrac{20}{-10} = +2$: virtual, erect, twice the size'] },
        { icon: 'search', col: 'teal', title: 'Convex lens as a magnifier', how: 'Only a convex lens with the object between $F_1$ and $O$ gives an erect, enlarged image. A concave lens always shrinks the image.', fig: figMagnifier(),
          ex: ['$f = +10$ cm, $u = -5$ cm: $\\dfrac{1}{v} = \\dfrac{1}{10} - \\dfrac{1}{5} = -\\dfrac{1}{10}$', '$v = -10$ cm (same side), $m = \\dfrac{-10}{-5} = +2$'] },
        { icon: 'ruler', col: 'amber', title: 'Power in one step', how: 'With $f$ in centimetres use $P = \\dfrac{100}{f}$. Keep the sign: converging $+$, diverging $-$. For lenses in contact, add the powers.', fig: figPower(),
          ex: ['Convex lens $f = 25$ cm: $P = +4$ D', '$P = -2.5$ D: $f = \\dfrac{100}{-2.5} = -40$ cm, a concave lens', '$+2$ D and $-0.5$ D in contact: $+1.5$ D'] },
        { icon: 'layers', col: 'navy', title: 'Slab: e equals i', how: 'The two faces of a slab are parallel, so the bending going in is undone coming out. The emergent ray is parallel to the incident ray and only shifted sideways.', fig: figSlab(),
          ex: ['$i = 45^\\circ$, $n = 1.5$: $\\sin r = \\dfrac{0.707}{1.5} = 0.471$, $r \\approx 28^\\circ$', 'Angle of emergence $e = 45^\\circ$'] },
        { icon: 'bolt', col: 'or', title: 'n = c over v', how: 'Speed of light in vacuum on top, speed in the medium below. A bigger $n$ means slower light and more bending towards the normal.', fig: figIndex(),
          ex: ['Glass $n = 1.5$: $v = \\dfrac{3 \\times 10^{8}}{1.5} = 2 \\times 10^{8}$ m/s', 'Glass ($1.52$) with respect to water ($1.33$): $\\dfrac{1.52}{1.33} \\approx 1.14$'] }
      ],
      types: { title: 'Common board questions', items: [
        { name: 'Ray diagram', note: 'Object at a given position: draw, then state the nature', fig: figLensFar() },
        { name: 'Formula numerical', note: 'Find $v$, $m$ and $h\'$ with signs (3 marks)', fig: figPair() },
        { name: 'Glass slab', note: 'Mark $i$, $r$, $e$ and the lateral shift (practical)', fig: figSlab() }
      ] },
      checklist: ['Can you state both laws of reflection and both laws of refraction?', 'Can you draw the six concave mirror cases and the six convex lens cases?', 'Can you state the New Cartesian sign convention?', 'Can you use $\\dfrac{1}{v} + \\dfrac{1}{u} = \\dfrac{1}{f}$ and $\\dfrac{1}{v} - \\dfrac{1}{u} = \\dfrac{1}{f}$ with signs?', 'Can you define 1 dioptre and find the power of a lens?'],
      motto: 'Two rays, the right signs, then read the image.'
    },

    map: {
      title: 'Light: Reflection and Refraction',
      theme: 'Every image is where rays meet',
      big: 'Light reflects at a mirror and bends at a lens. Follow two rays from the top of the object: where they meet (or seem to meet) is the image. The mirror and lens formulas, with the New Cartesian signs, give the same answer in numbers.',
      hub: { name: 'Forming an image', fig: figLensReal(1), f: ['Mirror: $\\dfrac{1}{v} + \\dfrac{1}{u} = \\dfrac{1}{f}$', 'Lens: $\\dfrac{1}{v} - \\dfrac{1}{u} = \\dfrac{1}{f}$', '$P = \\dfrac{1}{f}$ (metres)'] },
      nodes: [
        { name: 'Laws of reflection', fig: figLaws(), key: '$\\angle i = \\angle r$', note: 'Angles from the normal; all in one plane.' },
        { name: 'Spherical mirrors', fig: figTerms(), key: '$R = 2f$', note: 'Concave converges, convex diverges.' },
        { name: 'Mirror images', fig: figInsideF(), key: '$m = -\\dfrac{v}{u}$', note: 'Concave: real unless the object is inside F.' },
        { name: 'Sign convention', fig: figSign(), key: '$u$ always negative', note: 'Along the light $+$, against it $-$.' },
        { name: 'Refraction', fig: figBend(), key: '$\\dfrac{\\sin i}{\\sin r} = $ constant', note: 'Slower medium: bends towards the normal.' },
        { name: 'Refractive index', fig: figIndex(), key: '$n = \\dfrac{c}{v}$', note: 'Water 1.33, crown glass 1.52, diamond 2.42.' },
        { name: 'Lenses', fig: figConcaveL(), key: '$m = \\dfrac{v}{u}$', note: 'Convex: real unless the object is inside $F_1$.' },
        { name: 'Power', fig: figPower(), key: '$P = \\dfrac{1}{f}$, in D', note: 'Convex $+$, concave $-$; powers add.' }
      ],
      links: [[0, 1, 'curved mirrors follow'], [1, 2, 'two rays locate'], [3, 2, 'numbers by the mirror formula'], [4, 5, 'how much it bends is'], [4, 6, 'two curved faces make'], [6, 7, 'how strongly it bends is'], [3, 6, 'numbers by the lens formula']],
      flow: { title: 'How to solve a mirror or lens numerical', steps: ['Name the mirror or lens and draw a quick sketch', 'Write $u$, $f$ (and $v$ if given) with their signs', 'Pick the right formula: mirror $+$, lens $-$', 'Solve for the unknown and keep its sign', 'Find $m$, then $h\' = m h$', 'State the position and nature from the signs'] },
      numbers: [['$3 \\times 10^{8}$ m/s', 'speed of light in vacuum'], ['$1.33$', 'refractive index of water'], ['$1.52$', 'crown glass'], ['$2.42$', 'diamond, the highest in the NCERT table'], ['$1$ D', 'power of a lens of focal length 1 m']],
      connect: { before: ['Class 7 and 8: light, plane mirrors and images'], after: ['Chapter 10: the human eye and the colourful world', 'Class 12: ray optics and optical instruments'] }
    }
  };
})();
