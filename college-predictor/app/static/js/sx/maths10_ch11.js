/* Maths Studio (CBSE Class 10), Chapter 11 Areas Related to Circles: Quick sheet, Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js). */
(function () {
  var F = window.SX_FIG, C = F.C;
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function M(x, y, t, o) { return F.mlab(x, y, t, o); }
  function r1(v) { return Math.round(v * 10) / 10; }
  // a point on the circle centre (cx, cy), radius R, at angle a degrees (anticlockwise from +x, as on paper)
  function P(cx, cy, R, a) { var q = a * Math.PI / 180; return [r1(cx + R * Math.cos(q)), r1(cy - R * Math.sin(q))]; }
  function sectorD(cx, cy, R, a1, a2) { var A = P(cx, cy, R, a1), B = P(cx, cy, R, a2); return 'M' + cx + ' ' + cy + ' L' + A[0] + ' ' + A[1] + ' A' + R + ' ' + R + ' 0 ' + (a2 - a1 > 180 ? 1 : 0) + ' 0 ' + B[0] + ' ' + B[1] + ' Z'; }
  function segD(cx, cy, R, a1, a2) { var A = P(cx, cy, R, a1), B = P(cx, cy, R, a2); return 'M' + A[0] + ' ' + A[1] + ' A' + R + ' ' + R + ' 0 ' + (a2 - a1 > 180 ? 1 : 0) + ' 0 ' + B[0] + ' ' + B[1] + ' Z'; }
  function arcD(cx, cy, R, a1, a2) { var A = P(cx, cy, R, a1), B = P(cx, cy, R, a2); return 'M' + A[0] + ' ' + A[1] + ' A' + R + ' ' + R + ' 0 ' + (a2 - a1 > 180 ? 1 : 0) + ' 0 ' + B[0] + ' ' + B[1]; }
  function fillP(d, fill, c, w, dash) { return '<path d="' + d + '" fill="' + fill + '" stroke="' + (c || 'none') + '" stroke-width="' + (w || 1.4) + '"' + (dash ? ' stroke-dasharray="4 3"' : '') + ' stroke-linejoin="round"/>'; }
  var OR = 'rgba(255,107,10,.28)', OR2 = 'rgba(255,107,10,.55)', NV = 'rgba(14,58,138,.10)';

  // ---- figures (each a function, so every place gets its own copy)
  // circle with radius and diameter
  function figBasics() {
    var cx = 62, cy = 58, R = 44, s = F.circ(cx, cy, R, { fill: C.f1 });
    s += F.line(cx - R, cy, cx + R, cy, { c: C.navy, w: 1.2, dash: 1 }) + F.line(cx, cy, P(cx, cy, R, 60)[0], P(cx, cy, R, 60)[1], { c: C.or, w: 1.6 }) + F.dot(cx, cy);
    s += M(cx + 20, cy - 24, 'r') + M(cx - 22, cy + 10, 'd = 2r', { s: 11 });
    s += T(162, 34, 'C = 2πr', { c: C.or }) + T(162, 58, 'A = πr²', { c: C.or }) + T(162, 84, 'π = 22/7', { s: 10, b: 0, c: C.ink });
    return F.svg(200, 116, s, 'a circle of radius r and diameter 2r: circumference 2 pi r and area pi r squared');
  }
  // the parts of a circle: arc, sector, segment
  function figParts() {
    var cx = 60, cy = 58, R = 46, s = F.circ(cx, cy, R, { fill: '#ffffff' });
    s += fillP(sectorD(cx, cy, R, 20, 85), OR, C.navy, 1.4) + fillP(segD(cx, cy, R, 215, 325), NV, C.navy, 1.4);
    s += '<path d="' + arcD(cx, cy, R, 115, 175) + '" fill="none" stroke="' + C.or + '" stroke-width="3.4" stroke-linecap="round"/>' + F.dot(cx, cy);
    s += F.rect(120, 22, 12, 10, { fill: OR, c: C.navy, w: 1 }) + T(138, 27, 'sector', { a: 'start' });
    s += F.rect(120, 50, 12, 10, { fill: NV, c: C.navy, w: 1 }) + T(138, 55, 'segment', { a: 'start' });
    s += F.line(120, 83, 132, 83, { c: C.or, w: 3.4 }) + T(138, 83, 'arc', { a: 'start' });
    return F.svg(200, 116, s, 'the parts of a circle: an arc is a piece of the circle, a sector lies between two radii and an arc, a segment lies between a chord and an arc');
  }
  // a sector of angle th, symmetric about the upward vertical, with its arc in orange; o.rl, o.ll labels, o.fill shades the sector
  function figSector(o) {
    o = o || {}; var th = o.th || 60, cx = o.w ? o.w / 2 : 80, cy = o.cy || 72, R = o.R || 54, a1 = 90 - th / 2, a2 = 90 + th / 2, s = '';
    s += F.circ(cx, cy, R, { c: C.f3, w: 1, dash: 1 });
    s += fillP(sectorD(cx, cy, R, a1, a2), o.fill === false ? 'none' : OR, C.navy, 1.6);
    s += '<path d="' + arcD(cx, cy, R, a1, a2) + '" fill="none" stroke="' + C.or + '" stroke-width="3" stroke-linecap="round"/>';
    s += F.angle(cx, cy, 16, a1, a2, '') + T(cx, cy - 24, 'θ', { c: C.or, s: 11.5, it: 1 }) + F.dot(cx, cy) + T(cx, cy + 10, 'O', { s: 10.5 });
    var A = P(cx, cy, R, a1), mx = (cx + A[0]) / 2, my = (cy + A[1]) / 2;
    s += M(mx + 9, my + 5, o.rl || 'r', { a: 'start' }) + (o.ll === '' ? '' : M(cx, cy - R - 9, o.ll || 'l'));
    return F.svg(o.w || 160, o.h || 132, s, o.label || 'a sector of angle theta: the arc l is theta over 360 of the circumference');
  }
  // minor segment for a board angle, with the triangle OAB dashed; 120 degrees also shows OM perpendicular to AB
  function figSegment(th, o) {
    o = o || {}; var cx = 80, cy = 70, R = 52, a1 = 90 - th / 2, a2 = 90 + th / 2, A = P(cx, cy, R, a1), B = P(cx, cy, R, a2), s = '';
    s += F.circ(cx, cy, R, { fill: '#ffffff' }) + fillP(segD(cx, cy, R, a1, a2), OR2, C.navy, 1.4);
    s += fillP('M' + cx + ' ' + cy + ' L' + A[0] + ' ' + A[1] + ' L' + B[0] + ' ' + B[1] + ' Z', NV, C.navy, 1.3, 1);
    s += (th === 90 ? '' : F.angle(cx, cy, 13, a1, a2, '')) + T(cx + (th > 90 ? 15 : 0), cy - (th > 90 ? 20 : 22), th + '°', { c: C.or, s: 10, a: th > 90 ? 'start' : 'middle' });
    if (th === 120) { var my = A[1]; s += F.line(cx, cy, cx, my, { c: C.or, w: 1.2, dash: 1 }) + F.path('M' + (cx + 6) + ' ' + my + ' v6 h-6', { c: C.navy, w: 1 }) + T(cx - 7, my - 6, 'M', { s: 10 }); }
    if (th === 90) s += F.path('M' + (cx + 5.7) + ' ' + (cy - 5.7) + ' L' + cx + ' ' + (cy - 11.3) + ' L' + (cx - 5.7) + ' ' + (cy - 5.7), { c: C.navy, w: 1 });
    s += F.dot(cx, cy) + T(cx, cy + 11, 'O', { s: 10.5 }) + T(A[0] + 8, A[1] + 2, 'A', { s: 10.5, a: 'start' }) + T(B[0] - 8, B[1] + 2, 'B', { s: 10.5, a: 'end' });
    if (o.cap) s += T(80, 136, o.cap, { s: 10, b: 0, c: C.ink });
    return F.svg(160, o.cap ? 146 : 130, s, 'chord AB subtends ' + th + ' degrees at the centre O: the shaded minor segment is the sector OAB minus the dashed triangle OAB');
  }
  // the three board triangles OAB side by side, each with sides OA = OB = r
  function figTriangles() {
    var s = '', R = 34;
    [[90, 36, '½ r²'], [60, 104, '(√3/4) r²'], [120, 174, '(√3/4) r²']].forEach(function (t) {
      var th = t[0], cx = t[1], cy = 64, A = P(cx, cy, R, 90 - th / 2), B = P(cx, cy, R, 90 + th / 2);
      s += F.poly([[cx, cy], A, B], { fill: C.f1, c: C.navy, w: 1.4 }) + F.angle(cx, cy, 9, 90 - th / 2, 90 + th / 2, '') + F.dot(cx, cy, C.navy, 2.2);
      s += T(cx, cy + 12, th + '°', { s: 10, c: C.or }) + T(cx, 96, t[2], { s: 10, c: C.navy });
    });
    return F.svg(214, 108, s, 'triangle OAB with OA = OB = r: area half r squared for 90 degrees, root 3 over 4 r squared for both 60 and 120 degrees');
  }
  // minor and major segment
  function figMajor() {
    var cx = 62, cy = 58, R = 46, s = fillP('M' + P(cx, cy, R, 40).join(' ') + ' A' + R + ' ' + R + ' 0 1 1 ' + P(cx, cy, R, 140).join(' ') + ' Z', NV, C.navy, 1.4);
    s += fillP(segD(cx, cy, R, 40, 140), OR2, C.navy, 1.4) + F.dot(cx, cy) + T(cx, cy + 10, 'O', { s: 10.5 });
    s += T(cx, 22, 'minor', { s: 10, c: C.ink }) + T(cx, cy + 30, 'major', { s: 10, c: C.navy });
    s += T(164, 40, 'major =', { s: 10.5 }) + T(164, 56, 'πr² − minor', { s: 10.5, c: C.or }) + T(164, 80, 'add to circle', { s: 10, b: 0, c: C.ink });
    return F.svg(212, 112, s, 'a chord splits the circle into a minor segment and a major segment, which together make the whole circle');
  }
  // the clock: minute hand sweeps 120 degrees in 20 minutes
  function figClock(o) {
    o = o || {}; var cx = 62, cy = 60, R = 46, s = F.circ(cx, cy, R, { fill: '#ffffff', w: 1.8 }), k;
    s += fillP(sectorD(cx, cy, R - 4, -30, 90), OR, 'none');
    for (k = 0; k < 12; k++) { var a = 90 - 30 * k, p1 = P(cx, cy, R - 1, a), p2 = P(cx, cy, R - (k % 3 ? 5 : 8), a); s += F.line(p1[0], p1[1], p2[0], p2[1], { c: C.navy, w: k % 3 ? 1 : 1.8 }); }
    var top = P(cx, cy, R - 6, 90), four = P(cx, cy, R - 6, -30);
    s += F.line(cx, cy, top[0], top[1], { c: C.mut, w: 1.6, dash: 1 }) + F.line(cx, cy, four[0], four[1], { c: C.navy, w: 2.4 }) + F.dot(cx, cy, C.navy, 3);
    var a = P(cx, cy, 24, 70), b = P(cx, cy, 24, -2), e1 = P(cx, cy, 24, -4), e2 = P(cx, cy, 24, -14);
    s += F.path('M' + a[0] + ' ' + a[1] + ' A24 24 0 0 1 ' + b[0] + ' ' + b[1], { c: C.or, w: 1.4 }) + F.arrow(e1[0], e1[1], e2[0], e2[1], { c: C.or, w: 1.4, h: 6 });
    s += T(158, 34, o.t1 || '20 min', { c: C.navy }) + T(158, 54, o.t2 || '20 × 6° = 120°', { c: C.or, s: 10.5 }) + T(158, 78, '6° per minute', { s: 10, b: 0, c: C.ink });
    return F.svg(216, 112, s, 'the minute hand turns 6 degrees a minute, so in 20 minutes it sweeps a sector of 120 degrees');
  }
  // square with a quadrant at each corner (side 14, radius 7)
  function figQuads() {
    var x0 = 24, y0 = 12, a = 84, h = a / 2, s = F.rect(x0, y0, a, a, { fill: OR2, c: C.navy, w: 1.6 });
    [[x0, y0, 270, 360], [x0 + a, y0, 180, 270], [x0 + a, y0 + a, 90, 180], [x0, y0 + a, 0, 90]].forEach(function (q) { s += fillP(sectorD(q[0], q[1], h, q[2], q[3]), C.f1, C.navy, 1.3); });
    s += F.rect(x0, y0, a, a, { c: C.navy, w: 1.6 });
    s += M(x0 + a / 2, y0 + a + 11, '14 cm', { s: 11 }) + M(x0 + h / 2, y0 + 10, '7', { s: 11 });
    s += T(162, 34, 'square 196', { s: 10.5 }) + T(162, 52, '4 quadrants', { s: 10.5 }) + T(162, 66, '= 1 circle, 154', { s: 10.5 }) + T(162, 88, 'left: 42 cm²', { c: C.or, s: 10.5 });
    return F.svg(216, 122, s, 'a square of side 14 cm with a quadrant of radius 7 cm at each corner: the four quadrants make one circle, so the region left is 196 minus 154, that is 42 square cm');
  }
  // equal sectors at the three corners of a triangle
  function figTriSec(o) {
    o = o || {}; var V = [[22, 104], [170, 104], [70, 18]], r = 26, s = F.poly(V, { fill: '#ffffff', c: C.navy, w: 1.6 });
    V.forEach(function (v, i) {
      var p = V[(i + 1) % 3], q = V[(i + 2) % 3], a1 = Math.atan2(-(p[1] - v[1]), p[0] - v[0]) * 180 / Math.PI, a2 = Math.atan2(-(q[1] - v[1]), q[0] - v[0]) * 180 / Math.PI;
      var d = ((a2 - a1) % 360 + 360) % 360; if (d > 180) { var t = a1; a1 = a2; a2 = t; d = 360 - d; }
      s += fillP(sectorD(v[0], v[1], r, a1, a1 + d), OR, C.navy, 1.2);
    });
    s += F.poly(V, { fill: 'none', c: C.navy, w: 1.6 }) + T(14, 112, 'A', { s: 10.5 }) + T(178, 112, 'B', { s: 10.5 }) + T(70, 8, 'C', { s: 10.5 });
    if (o.cap !== false) s += T(96, 126, 'angles add to 180°', { s: 10.5, c: C.or });
    return F.svg(192, o.cap !== false ? 136 : 120, s, 'equal sectors at the three corners of a triangle: their angles add to 180 degrees, so together they make a semicircle');
  }
  // regular hexagon in a circle: six 60 degree segments
  function figHex() {
    var cx = 62, cy = 58, R = 46, s = F.circ(cx, cy, R, { fill: OR2 }), pts = [], k;
    for (k = 0; k < 6; k++) pts.push(P(cx, cy, R, 30 + 60 * k));
    s += F.poly(pts, { fill: C.f1, c: C.navy, w: 1.4 });
    for (k = 0; k < 6; k++) s += F.line(cx, cy, pts[k][0], pts[k][1], { c: C.f3, w: 1, dash: 1 });
    s += F.circ(cx, cy, R, { c: C.navy, w: 1.6 }) + F.dot(cx, cy) + M(cx + 18, cy + 8, '28', { s: 10.5 });
    s += T(164, 32, '6 sectors', { s: 10.5 }) + T(164, 46, '= circle', { s: 10.5 }) + T(164, 66, 'minus 6', { s: 10.5 }) + T(164, 80, 'triangles', { s: 10.5 });
    return F.svg(212, 116, s, 'a regular hexagon inside a circle of radius 28 cm: the six shaded designs are 60 degree segments; six sectors make the circle');
  }
  // a horse tied at the corner of a square field grazes a quadrant
  function figGraze() {
    var x0 = 22, y0 = 14, s = F.rect(x0, y0, 94, 94, { fill: '#f4f8ee', c: C.ok, w: 1.6 });
    s += fillP(sectorD(x0, y0 + 94, 46, 0, 90), OR, C.navy, 1.4) + F.line(x0, y0 + 94, x0 + 33, y0 + 94 - 33, { c: C.or, w: 1.6 }) + F.dot(x0, y0 + 94, C.navy, 3.2);
    s += M(x0 + 8, y0 + 94 - 30, 'r', { s: 12 }) + M(x0 + 47, y0 + 105, '15 m', { s: 11 });
    s += T(164, 40, 'corner = 90°', { s: 10.5 }) + T(164, 60, 'area = ¼ πr²', { s: 10.5, c: C.or }) + T(164, 80, 'if r is less', { s: 10, b: 0, c: C.ink }) + T(164, 93, 'than the side', { s: 10, b: 0, c: C.ink });
    return F.svg(214, 126, s, 'a horse tied at a corner of a square field with a rope shorter than the side grazes a quadrant');
  }
  // the hub: a slice is a fraction of the whole circle
  function figHub() {
    var cx = 84, cy = 76, R = 62, s = F.circ(cx, cy, R, { fill: C.f1, w: 1.8 });
    s += fillP(sectorD(cx, cy, R, 30, 90), OR, C.navy, 1.6) + '<path d="' + arcD(cx, cy, R, 30, 90) + '" fill="none" stroke="' + C.or + '" stroke-width="3.4" stroke-linecap="round"/>';
    s += F.angle(cx, cy, 16, 30, 90, '') + T(cx + 14, cy - 26, 'θ', { c: C.or, it: 1 }) + F.dot(cx, cy) + T(cx - 9, cy + 9, 'O', { s: 10.5 });
    s += M(cx + 18, cy - 4, 'r', { s: 12 });
    s += T(196, 30, 'arc = θ/360 × 2πr', { c: C.or, s: 10.5 }) + T(196, 54, 'sector = θ/360 × πr²', { c: C.or, s: 10.5 }) + T(196, 92, 'whole turn = 360°', { s: 10, b: 0, c: C.ink }) + T(196, 108, 'slice = θ/360 of it', { s: 10, b: 0, c: C.ink });
    return F.svg(258, 148, s, 'a sector of angle theta is the fraction theta over 360 of the whole circle, for its arc and for its area');
  }
  // semicircle perimeter (protractor)
  function figSemi() {
    var cx = 70, cy = 82, R = 56, s = fillP(segD(cx, cy, R, 0, 180), C.f1, C.navy, 1.6);
    s += '<path d="' + arcD(cx, cy, R, 0, 180) + '" fill="none" stroke="' + C.or + '" stroke-width="2.6"/>' + F.line(cx - R, cy, cx + R, cy, { c: C.navy, w: 2.4 }) + F.dot(cx, cy);
    s += M(cx, cy + 12, '2r', { s: 11 }) + M(cx + 44, 24, 'πr', { s: 11 }) + T(170, 46, 'perimeter', { s: 10.5 }) + T(170, 62, '= πr + 2r', { s: 10.5, c: C.or });
    return F.svg(214, 102, s, 'a semicircle: its perimeter is the curved edge pi r plus the diameter 2r');
  }

  window.SX = {
    studio: 'maths10', id: 'ch11',

    sheet: {
      title: 'Areas Related to Circles',
      sub: 'Arc length, area of a sector, area of a segment and simple shaded regions, on one page.',
      parts: [
        { name: 'Circle, arc and sector', panels: [
          { name: 'Circle basics', fig: figBasics(), f: ['$C = 2\\pi r = \\pi d$', '$A = \\pi r^{2}$'],
            pts: ['Take $\\pi = \\frac{22}{7}$ unless the question gives another value, such as $3.14$', 'Semicircle: perimeter $\\pi r + 2r$, area $\\frac{1}{2}\\pi r^{2}$', 'Ring between radii $R$ and $r$: $\\pi(R^{2} - r^{2})$'] },
          { name: 'Arc, sector, segment', fig: figParts(),
            pts: ['Arc: a piece of the circle', 'Sector: the region between two radii and an arc', 'Segment: the region between a chord and an arc', 'Minor goes with the minor arc, major with the major arc; the two make the whole circle'] },
          { name: 'Length of an arc', given: 'angle $\\theta$ in degrees at the centre', fig: figSector({ th: 60, rl: '21', ll: 'l = 22', label: 'a sector of 60 degrees in a circle of radius 21 cm: the arc is one-sixth of 132 cm, that is 22 cm' }),
            f: ['$l = \\frac{\\theta}{360^{\\circ}} \\times 2\\pi r$', 'Perimeter of a sector $= 2r + l$'],
            pts: ['$r = 21$ cm, $\\theta = 60^{\\circ}$: $l = \\frac{1}{6} \\times 132 = 22$ cm; perimeter $= 42 + 22 = 64$ cm'] },
          { name: 'Area of a sector', fig: figSector({ th: 45, rl: '14', ll: '', label: 'a sector of 45 degrees in a circle of radius 14 cm: one-eighth of 616, that is 77 square cm' }),
            f: ['$A = \\frac{\\theta}{360^{\\circ}} \\times \\pi r^{2}$', '$A = \\frac{1}{2}\\, l\\, r$', 'Major sector $= \\pi r^{2} -$ minor sector'],
            pts: ['$r = 14$ cm, $\\theta = 45^{\\circ}$: $\\frac{1}{8} \\times 616 = 77$ cm²; major sector $= 539$ cm²'] },
          { name: 'Clock hands and wipers', fig: figClock(), f: ['Minute hand: $6^{\\circ}$ per minute', 'Hour hand: $30^{\\circ}$ per hour'],
            pts: ['Tip of a 14 cm minute hand in 20 min: $\\frac{1}{3} \\times 88 = \\frac{88}{3}$ cm', 'Area it sweeps in 5 min ($30^{\\circ}$): $\\frac{1}{12} \\times 616 = \\frac{154}{3}$ cm²'] }
        ] },
        { name: 'Segments and shaded regions', panels: [
          { name: 'Area of a segment', given: 'chord AB, centre O', fig: figSegment(120),
            f: ['Minor segment $= \\frac{\\theta}{360^{\\circ}} \\pi r^{2} - \\text{ar}(\\triangle OAB)$'],
            pts: ['Sector minus triangle, never triangle minus sector', 'For $120^{\\circ}$ draw $OM \\perp AB$: $OM = \\frac{r}{2}$, $AB = \\sqrt{3}\\, r$'] },
          { name: 'Triangle OAB at $60^{\\circ}$, $90^{\\circ}$ and $120^{\\circ}$', fig: figTriangles(),
            f: ['$90^{\\circ}$: $\\frac{1}{2} r^{2}$', '$60^{\\circ}$ and $120^{\\circ}$: $\\frac{\\sqrt{3}}{4} r^{2}$'],
            pts: ['$60^{\\circ}$: equilateral, side $r$', '$120^{\\circ}$: base $\\sqrt{3}\\, r$, height $\\frac{r}{2}$', 'CBSE limits board segment questions to $60^{\\circ}$ and $90^{\\circ}$; $120^{\\circ}$ is NCERT practice'] },
          { name: 'Major segment', fig: figMajor(), f: ['Major segment $= \\pi r^{2} -$ minor segment'],
            pts: ['$r = 14$ cm, $90^{\\circ}$: minor $= 154 - 98 = 56$ cm², major $= 616 - 56 = 560$ cm²'] },
          { name: 'Shaded regions', fig: figQuads(), f: ['Shaded area $=$ whole $-$ parts cut out'],
            pts: ['Four quadrants of radius $r$ make one circle', 'Perimeter: add only the lines and arcs on the edge'] },
          { name: 'Sectors at the corners of a triangle', fig: figTriSec(), f: ['Total $= \\frac{180^{\\circ}}{360^{\\circ}} \\times \\pi r^{2} = \\frac{1}{2}\\pi r^{2}$'],
            pts: ['$r = 7$ cm: $\\frac{1}{2} \\times 154 = 77$ cm², without knowing any single angle'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['Cancel the angle first: $60^{\\circ} = \\frac{1}{6}$, $90^{\\circ} = \\frac{1}{4}$, $120^{\\circ} = \\frac{1}{3}$, $45^{\\circ} = \\frac{1}{8}$, $30^{\\circ} = \\frac{1}{12}$ of the circle', 'Radius a multiple of 7: the 7 in $\\frac{22}{7}$ cancels', 'Arc given? Area $= \\frac{1}{2}\\, l\\, r$'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Using the diameter as the radius', 'Leaving out $2r$ in the perimeter of a sector', 'Using $\\frac{\\sqrt{3}}{4} r^{2}$ for the $90^{\\circ}$ triangle; it is $\\frac{1}{2} r^{2}$', 'Giving the minor segment when the major one is asked', 'Writing an area in cm instead of cm²'] },
        { kind: 'key', title: 'Handy values ($\\pi = \\frac{22}{7}$)', items: ['$r = 7$: $C = 44$, $A = 154$', '$r = 14$: $C = 88$, $A = 616$', '$r = 21$: $C = 132$, $A = 1386$', '$r = 28$: $C = 176$, $A = 2464$'] }
      ]
    },

    tips: {
      title: 'Areas Related to Circles',
      tagline: 'Find the fraction of the circle, then take that fraction.',
      about: { text: 'A sector of angle $\\theta$ is the fraction $\\frac{\\theta}{360^{\\circ}}$ of the whole circle. Take that fraction of $2\\pi r$ for the <b>arc</b> and of $\\pi r^{2}$ for the <b>area</b>. A <b>segment</b> is a sector with the triangle OAB taken away. Shaded regions are sums and differences of these pieces.', fig: figHub() },
      example: { text: 'NCERT Example: $r = 21$ cm and $\\angle AOB = 120^{\\circ}$. Sector $= \\frac{1}{3} \\times 1386 = 462$ cm². Triangle $= \\frac{\\sqrt{3}}{4} \\times 21^{2} = \\frac{441\\sqrt{3}}{4}$ cm². Minor segment $= 462 - \\frac{441\\sqrt{3}}{4} = \\frac{21}{4}(88 - 21\\sqrt{3})$ cm², about $271.27$ cm² with $\\sqrt{3} = 1.73$.', fig: figSegment(120) },
      remember: ['Halve the diameter before anything else', 'Arc in cm, area in cm²', 'Use the $\\pi$ and $\\sqrt{3}$ the question gives, and put $\\sqrt{3}$ in only at the last line'],
      tips: [
        { icon: 'target', col: 'navy', title: 'Fraction first', how: 'Turn $\\frac{\\theta}{360^{\\circ}}$ into a simple fraction before you multiply. Then the arc or area is that fraction of a number you know.', fig: figSector({ th: 60, rl: '21', ll: '22', label: 'a 60 degree sector of a circle of radius 21 cm: arc 22 cm' }),
          ex: ['$r = 21$ cm, $\\theta = 60^{\\circ}$: circumference $= 132$ cm', 'Arc $= \\frac{1}{6} \\times 132 = 22$ cm; sector $= \\frac{1}{6} \\times 1386 = 231$ cm²'] },
        { icon: 'scale', col: 'or', title: 'Half l r saves a step', how: 'When the arc is given, the sector behaves like a triangle with base $l$ and height $r$: area $= \\frac{1}{2}\\, l\\, r$. No angle needed.', fig: figSector({ th: 60, rl: 'r = 21', ll: 'l = 22', fill: true, label: 'a sector with arc 22 cm and radius 21 cm has area half of 22 times 21' }),
          ex: ['$l = 22$ cm, $r = 21$ cm: area $= \\frac{1}{2} \\times 22 \\times 21 = 231$ cm²', 'Same as $\\frac{60}{360} \\times 1386$: the two methods agree'] },
        { icon: 'clock', col: 'ok', title: 'Clock hands', how: 'The minute hand turns $6^{\\circ}$ a minute; the hour hand $30^{\\circ}$ an hour. The hand is the radius. Distance moved by the tip is an arc; area swept is a sector.', fig: figClock({ t1: '5 min', t2: '5 × 6° = 30°' }),
          ex: ['Minute hand $14$ cm, $5$ minutes: angle $= 30^{\\circ}$', 'Area $= \\frac{1}{12} \\times 616 = \\frac{154}{3} \\approx 51.33$ cm²'] },
        { icon: 'split', col: 'teal', title: 'Name the triangle by its angle', how: 'Segment $=$ sector $-$ triangle. At $90^{\\circ}$ the triangle is $\\frac{1}{2} r^{2}$. At $60^{\\circ}$ and at $120^{\\circ}$ it is $\\frac{\\sqrt{3}}{4} r^{2}$; only the sector changes.', fig: figTriangles(),
          ex: ['$r = 14$ cm, $90^{\\circ}$: $154 - 98 = 56$ cm²', '$r = 21$ cm, $60^{\\circ}$: $231 - \\frac{441 \\times 1.73}{4} = 231 - 190.73 = 40.27$ cm² (about)'] },
        { icon: 'loop', col: 'vio', title: 'Major means the rest', how: 'Find the minor piece first, then subtract it from the whole circle. The same works for a major arc ($2\\pi r - l$) and a major sector.', fig: figMajor(),
          ex: ['$r = 14$ cm, $90^{\\circ}$: major segment $= 616 - 56 = 560$ cm²', '$r = 14$ cm, $45^{\\circ}$: major sector $= 616 - 77 = 539$ cm²'] },
        { icon: 'layers', col: 'amber', title: 'Pieces that make a whole', how: 'Four quadrants make a circle. Two semicircles make a circle. Six $60^{\\circ}$ sectors make a circle. Sectors at the three corners of a triangle make a semicircle.', fig: figQuads(),
          ex: ['Square of side 14 cm, quadrants of radius 7 cm at the corners', 'Left over $= 196 - 154 = 42$ cm²; its edge is four quarter arcs $= 44$ cm'] },
        { icon: 'search', col: 'navy', title: 'Read the angle from the story', how: 'Corner of a square or rectangle: $90^{\\circ}$. Corner of an equilateral triangle: $60^{\\circ}$. Regular hexagon in a circle: six $60^{\\circ}$ pieces.', fig: figGraze(),
          ex: ['Horse tied at a corner of a square field of side 15 m with a 7 m rope', 'Area grazed $= \\frac{1}{4} \\times 154 = 38.5$ m²; with a 14 m rope, $154$ m², an increase of $115.5$ m²'] },
        { icon: 'pencil', col: 'or', title: 'Use the given values', how: 'If the question says $\\pi = 3.14$, work with $3.14$. Keep $\\sqrt{3}$ as a surd until the last line, then put in $1.73$.', fig: figSegment(120, { cap: 'r = 12 cm, 120°' }),
          ex: ['NCERT: $r = 12$ cm, $120^{\\circ}$, $\\pi = 3.14$, $\\sqrt{3} = 1.73$', 'Sector $= \\frac{1}{3} \\times 3.14 \\times 144 = 150.72$; triangle $= 36 \\times 1.73 = 62.28$; segment $= 88.44$ cm²'] }
      ],
      types: { title: 'Common question types', items: [
        { name: 'Arc or sector', note: 'clock hand, wiper, grazing animal: 1 or 2 marks', fig: figClock() },
        { name: 'Segment at $60^{\\circ}$ or $90^{\\circ}$', note: 'sector minus triangle: 3 marks; $120^{\\circ}$ only in NCERT practice', fig: figSegment(90) },
        { name: 'Shaded region', note: 'whole minus holes: 2, 3 or case-based', fig: figHex() }
      ] },
      checklist: ['Can you find an arc, a sector and the perimeter of a sector from $r$ and $\\theta$?', 'Can you find the radius or the angle when the arc is given?', 'Can you find the area swept by a clock hand in a given time?', 'Can you find minor and major segments for $60^{\\circ}$ and $90^{\\circ}$ (and $120^{\\circ}$, as in NCERT)?', 'Can you split a shaded region into squares, triangles and sectors?'],
      motto: 'Fraction of the circle first; the numbers follow.'
    },

    map: {
      title: 'Areas Related to Circles',
      theme: 'A slice is a fraction of the whole',
      big: 'Every part of a circle in this chapter is a fraction of the whole circle. An arc and a sector of angle $\\theta$ are $\\frac{\\theta}{360^{\\circ}}$ of the circumference and of the area; a segment is a sector minus a triangle; a shaded region is pieces added or taken away.',
      hub: { name: 'The sector fraction', fig: figHub(), f: ['fraction $= \\frac{\\theta}{360^{\\circ}}$', '$l = \\frac{\\theta}{360^{\\circ}} \\times 2\\pi r$', '$A = \\frac{\\theta}{360^{\\circ}} \\times \\pi r^{2}$'] },
      nodes: [
        { name: 'Whole circle', fig: figBasics(), key: '$2\\pi r$ and $\\pi r^{2}$', note: 'The two totals every slice is cut from.' },
        { name: 'Arc length', fig: figSector({ th: 90, rl: 'r', ll: 'l', label: 'a quarter circle: the arc is a quarter of 2 pi r' }), key: '$l = \\frac{\\theta}{360^{\\circ}} \\times 2\\pi r$', note: 'Perimeter of a sector $= 2r + l$.' },
        { name: 'Area of a sector', key: '$\\frac{\\theta}{360^{\\circ}} \\times \\pi r^{2} = \\frac{1}{2}\\, l\\, r$', note: 'Major sector is the rest of the circle.' },
        { name: 'Clock hands', fig: figClock(), key: '$6^{\\circ}$ a minute', note: 'Tip moves an arc; the hand sweeps a sector.' },
        { name: 'Triangle OAB', fig: figTriangles(), key: '$\\frac{1}{2} r^{2}$ or $\\frac{\\sqrt{3}}{4} r^{2}$', note: '$90^{\\circ}$, or $60^{\\circ}$ and $120^{\\circ}$.' },
        { name: 'Segment', fig: figSegment(60), key: 'sector $-$ triangle', note: 'Major segment $= \\pi r^{2} -$ minor.' },
        { name: 'Shaded regions', fig: figQuads(), key: 'whole $-$ holes', note: 'Look for pieces that make a full circle.' }
      ],
      links: [[0, 1, 'a fraction of $2\\pi r$'], [0, 2, 'a fraction of $\\pi r^{2}$'], [1, 2, '$\\frac{1}{2}\\, l\\, r$ links them'], [3, 2, 'swept area is'], [2, 5, 'minus the triangle'], [4, 5, 'gives the piece taken away'], [5, 6, 'with squares and triangles']],
      flow: { title: 'How to solve a circle-area question', steps: ['Halve the diameter; note the values of $\\pi$ and $\\sqrt{3}$ given', 'Find the angle $\\theta$ from the figure or the story', 'Write $\\frac{\\theta}{360^{\\circ}}$ as a simple fraction', 'Take that fraction of $2\\pi r$ or $\\pi r^{2}$', 'Subtract a triangle or add pieces as the figure needs; write the unit'] },
      numbers: [['$\\frac{22}{7}$', 'value of $\\pi$ unless told otherwise'], ['$6^{\\circ}$', 'minute hand turn in one minute'], ['$154$ cm²', 'area of a circle of radius 7 cm'], ['$44$ cm', 'circumference of a circle of radius 7 cm'], ['$1.73$', 'value of $\\sqrt{3}$ when the question gives it'], ['$180^{\\circ}$', 'angles of a triangle: corner sectors make a semicircle']],
      connect: { before: ['Circumference and area of a circle (Class 7)', 'Chapter 8: $\\sin 60^{\\circ}$ and $\\cos 60^{\\circ}$ for the $120^{\\circ}$ triangle'], after: ['Chapter 12: surface areas and volumes of solids', 'Class 11: radian measure, where $l = r\\theta$'] }
    }
  };
})();
