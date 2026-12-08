/* Maths Studio Class 7, Ganita Prakash Part 1 Chapter 5: Parallel and Intersecting Lines. Data for science7_core.js. */
(function () {
  var NV = '#0E3A8A', OR = '#FF6B0A', GR = '#1F8B5C', RD = '#C23A3A', SK = '#5AA9E6', YL = '#F7C948', BG = '#f4f7ff', BG2 = '#fff8ef';
  var FO = '#FFC59B', FS = '#BFDDF7', FG = '#BFE6D1', FY = '#FBE39A', RAD = Math.PI / 180;
  function r1(n) { return Math.round(n * 10) / 10; }
  function S(w, h, label, bg, body) { return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + label + '" font-family="Plus Jakarta Sans, Arial, sans-serif"><rect width="' + w + '" height="' + h + '" rx="16" fill="' + bg + '"/>' + body + '</svg>'; }
  function tx(x, y, s, z, f, a, b) { return '<text x="' + r1(x) + '" y="' + r1(y) + '" font-size="' + (z || 12) + '" fill="' + (f || NV) + '"' + (a ? ' text-anchor="' + a + '"' : '') + (b ? ' font-weight="700"' : '') + '>' + s + '</text>'; }
  function ln(x1, y1, x2, y2, c, w, d) { return '<line x1="' + r1(x1) + '" y1="' + r1(y1) + '" x2="' + r1(x2) + '" y2="' + r1(y2) + '" stroke="' + (c || NV) + '" stroke-width="' + (w || 2) + '"' + (d ? ' stroke-dasharray="' + d + '"' : '') + ' stroke-linecap="round"/>'; }
  function rc(x, y, w, h, f, s, r) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r === undefined ? 10 : r) + '" fill="' + (f || '#fff') + '"' + (s ? ' stroke="' + s + '" stroke-width="2"' : '') + '/>'; }
  function ci(x, y, r, f) { return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r + '" fill="' + (f || NV) + '"/>'; }
  function ar(x1, y1, x2, y2, c, w) {
    var a = Math.atan2(y2 - y1, x2 - x1), h = 9;
    return ln(x1, y1, x2, y2, c || OR, w || 2.5) + '<polygon points="' + r1(x2) + ',' + r1(y2) + ' ' + r1(x2 - h * Math.cos(a - 0.45)) + ',' + r1(y2 - h * Math.sin(a - 0.45)) + ' ' + r1(x2 - h * Math.cos(a + 0.45)) + ',' + r1(y2 - h * Math.sin(a + 0.45)) + '" fill="' + (c || OR) + '"/>';
  }
  /* geometry helpers: directions in degrees, anticlockwise from "east", as in a protractor */
  function P(cx, cy, r, d) { return [r1(cx + r * Math.cos(d * RAD)), r1(cy - r * Math.sin(d * RAD))]; }
  function wd(cx, cy, r, a1, a2, f) { var p = P(cx, cy, r, a1), q = P(cx, cy, r, a2); return '<path d="M' + r1(cx) + ' ' + r1(cy) + ' L' + p[0] + ' ' + p[1] + ' A' + r + ' ' + r + ' 0 ' + (a2 - a1 > 180 ? 1 : 0) + ' 0 ' + q[0] + ' ' + q[1] + ' Z" fill="' + f + '"/>'; }
  function lt(cx, cy, d, L1, L2, c, w) { var p = P(cx, cy, L1, d), q = P(cx, cy, L2 === undefined ? L1 : L2, d + 180); return ln(q[0], q[1], p[0], p[1], c, w || 2.5); }
  function at(cx, cy, r, d, s, z, f, b) { var p = P(cx, cy, r, d); return tx(p[0], p[1] + (z || 12) * 0.35, s, z, f, 'middle', b); }
  function sq(cx, cy, d, s, c) { var a = P(cx, cy, s, d), b = P(cx, cy, s * Math.SQRT2, d + 45), e = P(cx, cy, s, d + 90); return '<path d="M' + a[0] + ' ' + a[1] + ' L' + b[0] + ' ' + b[1] + ' L' + e[0] + ' ' + e[1] + '" fill="none" stroke="' + (c || RD) + '" stroke-width="2"/>'; }
  function pm(x, y, d, c, n) { var s = '', i, t, a, b; for (i = 0; i < (n || 1); i++) { t = P(x, y, i * 8, d); a = P(t[0], t[1], 9, d + 150); b = P(t[0], t[1], 9, d - 150); s += '<path d="M' + a[0] + ' ' + a[1] + ' L' + t[0] + ' ' + t[1] + ' L' + b[0] + ' ' + b[1] + '" fill="none" stroke="' + (c || GR) + '" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>'; } return s; }
  /* four wedges where a line in direction ph meets a line in direction th (ph < th < ph + 180): f = fills for [UR, UL, LL, LR] */
  function X4(cx, cy, ph, th, R, f) { var g = [[ph, th], [th, ph + 180], [ph + 180, th + 180], [th + 180, ph + 360]], s = '', k; for (k = 0; k < 4; k++) if (f[k]) s += wd(cx, cy, R, g[k][0], g[k][1], f[k]); return s; }
  /* transversal figure. Angles 1 to 4 go round the crossing with l (upper-left, upper-right, lower-right, lower-left); 5 to 8 the same at m.
     o: x, y1, y2, th (direction of t), ph (tilt of m, 0 = parallel), L, R, f[8] fills, t[8] labels, z, e, pm, nm */
  function TF(o) {
    var th = o.th, ph = o.ph || 0, R = o.R || 24, z = o.z || 12, e = o.e || 38, L = o.L, f = o.f || [], t = o.t || [], w = o.w || 2.5, s = '', lb = '';
    var x2 = o.x - (o.y2 - o.y1) * Math.cos(th * RAD) / Math.sin(th * RAD), xm = (o.x + x2) / 2, tp = Math.tan(ph * RAD);
    var V = [[o.x, o.y1, 0], [x2, o.y2, ph]], v, k, b, g, i;
    for (v = 0; v < 2; v++) {
      b = V[v][2]; g = [[th, b + 180], [b, th], [th + 180, b + 360], [b + 180, th + 180]];
      for (k = 0; k < 4; k++) {
        i = v * 4 + k;
        if (f[i]) s += wd(V[v][0], V[v][1], R, g[k][0], g[k][1], f[i]);
        if (t[i]) lb += at(V[v][0], V[v][1], R + z + (g[k][1] - g[k][0] < 45 ? 9 : 0), (g[k][0] + g[k][1]) / 2, t[i], z, NV, !!f[i]);
      }
    }
    function my(x) { return o.y2 - (x - x2) * tp; }
    s += ln(xm - L, o.y1, xm + L, o.y1, NV, w) + ln(xm - L, my(xm - L), xm + L, my(xm + L), NV, w);
    var a = P(o.x, o.y1, e, th), c = P(x2, o.y2, e, th + 180); s += ln(a[0], a[1], c[0], c[1], OR, w);
    if (o.pm) s += pm(xm + L - 28, o.y1, 0) + pm(xm + L - 28, my(xm + L - 28), ph);
    if (o.nm) { var q = P(o.x, o.y1, e + 11, th); s += tx(xm - L - 9, o.y1 + z * 0.35, 'l', z + 1, NV, 'middle', 1) + tx(xm - L - 9, my(xm - L) + z * 0.35, 'm', z + 1, NV, 'middle', 1) + tx(q[0], q[1] + z * 0.35, 't', z + 1, OR, 'middle', 1); }
    return s + lb;
  }
  var N8 = ['1', '2', '3', '4', '5', '6', '7', '8'];

  /* ---------- topic pictures (360 x 260) ---------- */
  var T1 = S(360, 260, 'Lines l and m intersect at one point and make four angles a, b, c and d. Angles a and b form a linear pair that adds up to 180 degrees', BG,
    tx(180, 24, 'Two lines intersect: four angles', 15, NV, 'middle', 1) +
    X4(150, 122, 0, 120, 30, [FO, FS, '#e3e8f3', '#e3e8f3']) + lt(150, 122, 0, 120) + lt(150, 122, 120, 85, 85, OR) + ci(150, 122, 4) +
    at(150, 122, 60, 60, 'a = 120°', 12.5, NV, 1) + at(150, 122, 66, 152, 'b = 60°', 12.5, NV, 1) + at(150, 122, 46, 240, 'c', 13, NV, 1) + at(150, 122, 48, 335, 'd', 13, NV, 1) +
    tx(279, 126, 'l', 14, NV, 'start', 1) + tx(96, 50, 'm', 14, OR, 'middle', 1) +
    ln(154, 119, 232, 92, NV, 1.2) + tx(236, 90, 'point of', 12) + tx(236, 105, 'intersection', 12) +
    tx(180, 226, 'a + b = 180° (together they make a straight angle)', 12.5, GR, 'middle', 1) + tx(180, 246, '∠a and ∠b are a linear pair', 12.5, NV, 'middle'));

  var T2 = S(360, 260, 'Two intersecting lines. Vertically opposite angles a and c are both 50 degrees; b and d are both 130 degrees', BG2,
    tx(180, 22, 'Vertically opposite angles', 15, NV, 'middle', 1) +
    X4(180, 112, 0, 50, 28, [FO, FS, FO, FS]) + lt(180, 112, 0, 130) + lt(180, 112, 50, 85, 85, OR) + ci(180, 112, 4) +
    at(180, 112, 66, 24, 'a = 50°', 12.5, NV, 1) + at(180, 112, 52, 115, 'b = 130°', 12.5, NV, 1) + at(180, 112, 66, 204, 'c = 50°', 12.5, NV, 1) + at(180, 112, 52, 295, 'd = 130°', 12.5, NV, 1) +
    tx(180, 206, 'a = c   and   b = d', 14, GR, 'middle', 1) +
    tx(180, 227, 'Proof: a + b = 180° and a + d = 180°,', 12.5, NV, 'middle') + tx(180, 245, 'so b = d. In the same way, a = c.', 12.5, NV, 'middle'));

  var T3 = S(360, 260, 'Left: perpendicular lines with four right angles marked by a small square. Right: lines crossing at 80 and 100 degrees are not perpendicular', BG,
    tx(180, 24, 'Perpendicular lines', 15, NV, 'middle', 1) +
    lt(105, 122, 0, 72) + lt(105, 122, 90, 72, 72, OR) + sq(105, 122, 0, 13) +
    at(105, 122, 42, 45, '90°', 12.5, NV, 1) + at(105, 122, 42, 135, '90°', 12.5, NV, 1) + at(105, 122, 42, 225, '90°', 12.5, NV, 1) + at(105, 122, 42, 315, '90°', 12.5, NV, 1) +
    ln(118, 109, 150, 62, NV, 1.2) + tx(153, 60, 'square mark', 12) +
    X4(268, 122, 0, 80, 22, [FO, FS, null, null]) + lt(268, 122, 0, 66) + lt(268, 122, 80, 72, 72, OR) +
    at(268, 122, 38, 40, '80°', 12.5, NV, 1) + at(268, 122, 40, 130, '100°', 12.5, NV, 1) +
    tx(105, 218, '✔ perpendicular', 12.5, GR, 'middle', 1) + tx(268, 218, '✘ not perpendicular', 12.5, RD, 'middle', 1) +
    tx(180, 244, 'All four angles equal → each one is 90°', 12.5, NV, 'middle', 1));

  var T4 = (function () {
    var c = [[175, 78], [175, 123], [175, 168]], q1 = P(175, 123, 46, 192), q2 = P(175, 123, 58, 12), b = '', i;
    for (i = 0; i < 3; i++) b += lt(c[i][0], c[i][1], 12, 130) + pm(P(c[i][0], c[i][1], 104, 12)[0], P(c[i][0], c[i][1], 104, 12)[1], 12);
    b += lt(q1[0], q1[1], 102, 84, 62, OR) + lt(q2[0], q2[1], 102, 62, 84, OR) + pm(P(q1[0], q1[1], 64, 102)[0], P(q1[0], q1[1], 64, 102)[1], 102, RD, 2) + pm(P(q2[0], q2[1], 22, 282)[0], P(q2[0], q2[1], 22, 282)[1], 102, RD, 2) + sq(q2[0], q2[1], 12, 11, NV);
    return S(360, 260, 'Three parallel lines marked with single arrows, crossed by two parallel lines marked with double arrows. A small square marks a right angle', BG2,
      tx(180, 24, 'Parallel lines and their marks', 15, NV, 'middle', 1) + b +
      tx(180, 226, 'Single arrows: one set of parallel lines', 12.5, GR, 'middle', 1) + tx(180, 245, 'Double arrows: a second set.  Square: 90°', 12.5, RD, 'middle', 1));
  })();

  var T5 = S(360, 260, 'A transversal t crosses lines l and m, making eight angles numbered 1 to 8', BG,
    tx(180, 24, 'A transversal makes 8 angles', 15, NV, 'middle', 1) +
    TF({ x: 201, y1: 85, y2: 175, th: 65, ph: -10, L: 130, R: 20, f: [FS, FO, FS, FO, FG, FY, FG, FY], t: N8, z: 12.5, nm: 1 }) +
    tx(180, 232, '8 angles, but at most 4 different measures', 12.5, GR, 'middle', 1) + tx(180, 250, '∠1 = ∠3,  ∠2 = ∠4,  ∠5 = ∠7,  ∠6 = ∠8', 12.5, NV, 'middle'));

  var T6 = S(360, 260, 'Parallel lines l and m cut by transversal t. Corresponding angles 2 and 6 are both 60 degrees', BG2,
    tx(180, 24, 'Corresponding angles', 15, NV, 'middle', 1) +
    TF({ x: 204.5, y1: 80, y2: 165, th: 60, L: 130, f: [0, FO, 0, 0, 0, FO, 0, 0], t: ['1', '60°', '3', '4', '5', '60°', '7', '8'], z: 12.5, nm: 1, pm: 1 }) +
    tx(180, 222, '∠2 and ∠6 sit in the same position: corresponding', 12.5, NV, 'middle') + tx(180, 243, 'l ∥ m, so ∠2 = ∠6 = 60°', 13, GR, 'middle', 1));

  var T7 = S(360, 260, 'Parallel lines l and m cut by transversal t. Alternate angles 4 and 6 are both 60 degrees; alternate angles 3 and 5 are both 120 degrees', BG,
    tx(180, 24, 'Alternate angles', 15, NV, 'middle', 1) +
    TF({ x: 204.5, y1: 80, y2: 165, th: 60, L: 130, f: [0, 0, FS, FO, FS, FO, 0, 0], t: ['1', '2', '120°', '60°', '120°', '60°', '7', '8'], z: 12.5, nm: 1, pm: 1 }) +
    tx(180, 222, 'Alternate pairs: ∠4 and ∠6,  ∠3 and ∠5', 12.5, NV, 'middle') + tx(180, 243, 'l ∥ m, so ∠4 = ∠6 and ∠3 = ∠5', 13, GR, 'middle', 1));

  var T8 = S(360, 260, 'Parallel lines l and m cut by transversal t. Interior angles 3 and 6 on the same side measure 120 and 60 degrees and add up to 180', BG2,
    tx(180, 24, 'Interior angles on the same side', 15, NV, 'middle', 1) +
    TF({ x: 204.5, y1: 80, y2: 165, th: 60, L: 130, f: [0, 0, FG, 0, 0, FG, 0, 0], t: ['1', '2', '120°', '4', '5', '60°', '7', '8'], z: 12.5, nm: 1, pm: 1 }) +
    tx(180, 222, '∠3 and ∠6 lie between l and m, on one side of t', 12.5, NV, 'middle') + tx(180, 243, 'l ∥ m, so ∠3 + ∠6 = 120° + 60° = 180°', 13, GR, 'middle', 1));

  /* ---------- infographics (800 x 520) ---------- */
  var P1 = S(800, 520, 'When two lines intersect: linear pairs add up to 180 degrees and vertically opposite angles are equal, with a short proof', BG,
    tx(400, 40, 'When two lines intersect', 23, NV, 'middle', 1) +
    X4(215, 285, 0, 55, 50, [FO, FS, FO, FS]) + lt(215, 285, 0, 175, 175, NV, 3.5) + lt(215, 285, 55, 190, 190, OR, 3.5) + ci(215, 285, 6) +
    at(215, 285, 108, 26, 'a = 55°', 18, NV, 1) + at(215, 285, 92, 117, 'b = 125°', 18, NV, 1) + at(215, 285, 108, 206, 'c = 55°', 18, NV, 1) + at(215, 285, 92, 297, 'd = 125°', 18, NV, 1) +
    tx(398, 291, 'l', 18, NV, 'start', 1) + tx(338, 124, 'm', 18, OR, 'start', 1) +
    tx(215, 492, 'Know one angle and you know all four.', 17, OR, 'middle', 1) +
    rc(415, 68, 370, 128, '#fff', OR) + tx(432, 98, '1  Linear pairs add up to 180°', 17, NV, 'start', 1) +
    tx(432, 126, 'a + b = 180°        b + c = 180°', 16) + tx(432, 150, 'c + d = 180°        d + a = 180°', 16) + tx(432, 178, 'Each pair makes a straight angle.', 16, GR, 'start', 1) +
    rc(415, 210, 370, 108, '#fff', SK) + tx(432, 240, '2  Vertically opposite angles are equal', 16.5, NV, 'start', 1) +
    tx(432, 268, 'a = c = 55°          b = d = 125°', 16) + tx(432, 296, 'They face each other across the point.', 16, GR, 'start', 1) +
    rc(415, 332, 370, 150, '#fff', GR) + tx(432, 362, '3  Why? A proof, with no measuring', 17, NV, 'start', 1) +
    tx(432, 390, 'a + b = 180°   (straight angle on l)', 16) + tx(432, 416, 'a + d = 180°   (straight angle on m)', 16) +
    tx(432, 446, 'So b and d are both 180° − a.', 16, GR, 'start', 1) + tx(432, 470, 'They must be equal!', 16, GR, 'start', 1));

  var P2 = (function () {
    var px = [15, 278, 541], hd = ['Corresponding angles', 'Alternate angles', 'Interior angles (same side)'], fl = [[0, FO, 0, 0, 0, FO, 0, 0], [0, 0, 0, FS, 0, FS, 0, 0], [0, 0, FG, 0, 0, FG, 0, 0]],
      pr = ['(1, 5)  (2, 6)  (3, 7)  (4, 8)', '(3, 5)  (4, 6)', '(3, 6)  (4, 5)'], d1 = ['same position at', 'between l and m, on', 'between l and m, on'], d2 = ['both crossings', 'opposite sides of t', 'the same side of t'],
      ru = ['Equal', 'Equal', 'Add up to 180°'], nu = ['∠2 = ∠6 = 65°', '∠4 = ∠6 = 65°', '115° + 65° = 180°'], cl = [OR, '#2f7fc0', GR], b = '', i, cx;
    for (i = 0; i < 3; i++) {
      cx = px[i] + 122;
      b += rc(px[i], 62, 244, 444, '#fff', cl[i]) + tx(cx, 94, hd[i], 16.5, NV, 'middle', 1) +
        TF({ x: cx + 25.6, y1: 170, y2: 280, th: 65, L: 96, R: 28, f: fl[i], t: N8, z: 15, e: 44, nm: 1, pm: 1 }) +
        tx(cx, 362, 'Pairs: ' + pr[i], i ? 15 : 14.5, NV, 'middle', 1) + tx(cx, 392, d1[i], 15, NV, 'middle') + tx(cx, 412, d2[i], 15, NV, 'middle') +
        tx(cx, 452, ru[i], 21, cl[i], 'middle', 1) + tx(cx, 482, nu[i], 16, NV, 'middle');
    }
    return S(800, 520, 'Three angle pairs made by a transversal on parallel lines: corresponding angles are equal, alternate angles are equal, interior angles on the same side add up to 180 degrees', BG2,
      tx(400, 40, 'A transversal on parallel lines: three angle pairs', 22, NV, 'middle', 1) + b);
  })();

  var P3 = S(800, 520, 'Testing whether two lines are parallel. Left: corresponding angles of 70 and 70 degrees, so the lines are parallel. Right: 70 and 58 degrees, so the lines are not parallel', BG,
    tx(400, 40, 'Are the lines parallel? Ask a transversal', 23, NV, 'middle', 1) +
    rc(15, 62, 380, 366, '#fff', GR) + tx(205, 94, 'Corresponding angles are equal', 17.5, GR, 'middle', 1) +
    TF({ x: 228.7, y1: 170, y2: 300, th: 70, L: 150, R: 34, f: [0, FO, 0, 0, 0, FO, 0, 0], t: [0, '70°', 0, 0, 0, '70°', 0, 0], z: 17, e: 46, nm: 1, pm: 1 }) +
    tx(205, 386, '70° = 70°,  so  l ∥ m', 19, GR, 'middle', 1) + tx(205, 412, 'The lines never meet.', 15.5, NV, 'middle') +
    rc(405, 62, 380, 366, '#fff', RD) + tx(595, 94, 'Corresponding angles are not equal', 17.5, RD, 'middle', 1) +
    TF({ x: 618.7, y1: 170, y2: 300, th: 70, ph: 12, L: 150, R: 34, f: [0, FO, 0, 0, 0, FS, 0, 0], t: [0, '70°', 0, 0, 0, '58°', 0, 0], z: 17, e: 46, nm: 1 }) +
    tx(595, 386, '70° ≠ 58°,  so l and m are not parallel', 17.5, RD, 'middle', 1) + tx(595, 412, 'Extended to the right, they will meet.', 15.5, NV, 'middle') +
    rc(15, 442, 770, 64, '#fff', OR) + tx(400, 470, 'Not sure if two lines are parallel? Draw a transversal and compare', 17, NV, 'middle', 1) + tx(400, 494, 'one pair of corresponding angles.', 17, NV, 'middle', 1));

  var P4 = (function () {
    var b = rc(15, 62, 380, 444, '#fff', SK) + tx(205, 94, 'With a ruler and a set square', 18, NV, 'middle', 1) +
      '<polygon points="120,400 120,255 200,400" fill="' + FS + '" stroke="' + SK + '" stroke-width="2"/><polygon points="260,400 260,255 340,400" fill="' + FS + '" stroke="' + SK + '" stroke-width="2" stroke-dasharray="6 5"/>' +
      ln(45, 400, 365, 400, NV, 3.5) + ln(120, 400, 120, 150, OR, 3.5) + ln(260, 400, 260, 150, OR, 3.5) + sq(120, 400, 90, 14) + sq(260, 400, 90, 14) +
      pm(120, 190, 90) + pm(260, 190, 90) + tx(92, 380, '90°', 15, RD, 'middle', 1) + tx(232, 380, '90°', 15, RD, 'middle', 1) +
      ar(172, 300, 250, 300, NV, 2) + tx(208, 290, 'slide', 15, NV, 'middle', 1) + tx(372, 394, 'l', 17, NV, 'start', 1) +
      ln(150, 372, 150, 128, NV, 1.2) + tx(190, 124, 'set square', 15, NV, 'middle') +
      tx(205, 440, 'Both lines make 90° with line l.', 16, NV, 'middle') + tx(205, 464, 'Corresponding angles are equal,', 16, NV, 'middle') + tx(205, 488, 'so the two lines are parallel.', 16, GR, 'middle', 1) +
      rc(405, 62, 380, 444, '#fff', GR) + tx(595, 94, 'By folding paper', 18, NV, 'middle', 1);
    var y = [112, 242, 372], t1 = ['1  Start with a crease l', '2  Fold a crease t through A,', '3  Fold a crease m through A,'], t2 = ['and a point A on the sheet.', 'perpendicular to l.', 'perpendicular to t.'], i;
    for (i = 0; i < 3; i++) {
      b += rc(425, y[i], 110, 110, BG2, NV, 4) + ln(425, y[i] + 82, 535, y[i] + 82, NV, 2.5, '7 5') + tx(432, y[i] + 76, 'l', 15, NV, 'start', 1);
      if (i > 0) b += ln(478, y[i], 478, y[i] + 110, OR, 2.5, '7 5') + sq(478, y[i] + 82, 0, 10) + tx(486, y[i] + 104, 't', 15, OR, 'start', 1);
      if (i > 1) b += ln(425, y[i] + 34, 535, y[i] + 34, GR, 2.5, '7 5') + sq(478, y[i] + 34, 0, 10) + tx(432, y[i] + 28, 'm', 15, GR, 'start', 1);
      b += ci(478, y[i] + 34, 5, RD) + tx(490, y[i] + 54, 'A', 15, RD, 'start', 1) + tx(552, y[i] + 42, t1[i], 15, NV, 'start', 1) + tx(552, y[i] + 64, t2[i], 15);
    }
    b += tx(552, 462, 'Now m ∥ l.', 16, GR, 'start', 1);
    return S(800, 520, 'Two ways to make parallel lines: sliding a set square along a line to draw two perpendiculars, and folding a sheet twice at right angles through a point A', BG2,
      tx(400, 40, 'Two ways to make parallel lines', 23, NV, 'middle', 1) + b);
  })();

  var P5 = (function () {
    var Sx = 60, Sy = 420, w = 200, ps = w * Math.sin(60 * RAD) / Math.sin(50 * RAD), p = P(Sx, Sy, ps, 70), Rx = Sx + w, Qx = p[0] + w, b = '';
    b += wd(Sx, Sy, 40, 0, 70, FY) + wd(p[0], p[1], 40, 250, 300, FY) + wd(p[0], p[1], 40, 300, 360, FG) + wd(Rx, Sy, 40, 70, 180, FG) + wd(Qx, p[1], 40, 180, 250, FG) +
      '<polygon points="' + Sx + ',' + Sy + ' ' + Rx + ',' + Sy + ' ' + r1(Qx) + ',' + p[1] + ' ' + p[0] + ',' + p[1] + '" fill="none" stroke="' + NV + '" stroke-width="3.5" stroke-linejoin="round"/>' + ln(p[0], p[1], Rx, Sy, OR, 3) +
      pm(Sx + w / 2 + 5, Sy, 0) + pm(p[0] + w / 2 + 5, p[1], 0) + pm(P(Sx, Sy, ps / 2, 70)[0], P(Sx, Sy, ps / 2, 70)[1], 70, RD, 2) + pm(P(Rx, Sy, ps / 2, 70)[0], P(Rx, Sy, ps / 2, 70)[1], 70, RD, 2) +
      at(Sx, Sy, 62, 33, '70°', 17, NV, 1) + at(p[0], p[1], 64, 275, '50°', 17, NV, 1) + at(p[0], p[1], 66, 331, '60°', 17, GR, 1) + at(Rx, Sy, 64, 127, '110°', 17, GR, 1) + at(Qx, p[1], 64, 215, '70°', 17, GR, 1) +
      tx(p[0] - 10, p[1] - 10, 'P', 19, NV, 'middle', 1) + tx(Qx + 12, p[1] - 8, 'Q', 19, NV, 'middle', 1) + tx(Rx + 14, Sy + 20, 'R', 19, NV, 'middle', 1) + tx(Sx - 12, Sy + 20, 'S', 19, NV, 'middle', 1) +
      tx(200, 100, 'PQ ∥ SR   and   PS ∥ QR', 18, NV, 'middle', 1) + tx(200, 128, 'PR is a diagonal', 15.5, OR, 'middle', 1) +
      rc(70, 462, 18, 18, FY, NV, 4) + tx(96, 477, 'given', 16) + rc(190, 462, 18, 18, FG, NV, 4) + tx(216, 477, 'found', 16) +
      rc(400, 62, 385, 444, '#fff', OR) + tx(416, 94, 'Given: ∠SPR = 50°, ∠PSR = 70°', 16, NV, 'start', 1) +
      tx(416, 130, '1  PQ ∥ SR, transversal PS', 15.5, NV, 'start', 1) + tx(416, 153, 'Interior angles: ∠PSR + ∠SPQ = 180°', 15) + tx(416, 176, 'so ∠SPQ = 180° − 70° = 110°', 15, GR, 'start', 1) +
      tx(416, 212, '2  ∠SPQ = ∠SPR + ∠RPQ', 15.5, NV, 'start', 1) + tx(416, 235, 'so ∠RPQ = 110° − 50° = 60°', 15, GR, 'start', 1) +
      tx(416, 271, '3  PS ∥ QR, transversal SR', 15.5, NV, 'start', 1) + tx(416, 294, 'Interior angles: ∠PSR + ∠QRS = 180°', 15) + tx(416, 317, 'so ∠QRS = 180° − 70° = 110°', 15, GR, 'start', 1) +
      tx(416, 353, '4  PQ ∥ SR, transversal QR', 15.5, NV, 'start', 1) + tx(416, 376, 'Interior angles: ∠QRS + ∠PQR = 180°', 15) + tx(416, 399, 'so ∠PQR = 180° − 110° = 70°', 15, GR, 'start', 1) +
      ln(416, 420, 769, 420, '#dfe6f5', 2) + tx(416, 448, 'Check: ∠PRS = 180° − 50° − 70° = 60°,', 15) + tx(416, 471, 'and ∠RPQ = ∠PRS (alternate angles).', 15) + tx(416, 494, 'Both are 60°. It fits!', 15, GR, 'start', 1);
    return S(800, 520, 'A parallelogram PQRS with diagonal PR. Starting from angles of 50 and 70 degrees, interior angles on the same side give the other angles: 60, 110 and 70 degrees', BG,
      tx(400, 40, 'Angle puzzle: a parallelogram, step by step', 23, NV, 'middle', 1) + b);
  })();

  /* ---------- labs ---------- */
  function ri(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function stageSvg(w, h, label, body) { return S(w, h, label, BG, body).replace('<svg ', '<svg style="width:100%;height:auto;display:block" '); }
  function chip(bg, s) { return '<span style="background:' + bg + ';border-radius:999px;padding:6px 12px;font-weight:700;color:' + NV + '">' + s + '</span>'; }
  var STAGE = '<div data-k="stage" style="width:100%;max-width:560px;margin:0 auto"></div>', INP = 'style="width:86px;padding:9px;border:2px solid #cfd8ea;border-radius:10px;font:inherit;font-weight:700"';
  function pickTh() { var t; do { t = ri(40, 140); } while (t > 82 && t < 98); return t; }

  var LAB_CROSS = {
    id: 'cross', icon: '✖️', title: 'Crossing lines', desc: 'Turn line m and watch all four angles change together. Then switch to Predict mode.',
    html: function () {
      return '<div class="oc-ctl"><label>Turn line m (this sets ∠a)</label><input type="range" min="20" max="160" step="1" value="120" data-k="sl" aria-label="Angle a in degrees" style="flex:1;min-width:180px"><b data-k="sv" style="min-width:56px;color:' + NV + '"></b></div>' +
        '<div class="oc-ctl"><button type="button" class="s7-btn" data-k="hide">🙈 Predict mode</button><button type="button" class="s7-btn" data-k="rnd">🎲 Random angle</button><button type="button" class="s7-btn" data-k="perp">📐 Make 90°</button></div>' + STAGE +
        '<div data-k="read" class="oc-ctl" style="justify-content:center"></div>' +
        '<div data-k="pred" class="oc-ctl" style="display:none;align-items:center"><label>Predict, then check</label><span>∠b =</span><input type="number" inputmode="numeric" data-k="ib" aria-label="Your value for angle b" ' + INP + '><span>°   ∠c =</span><input type="number" inputmode="numeric" data-k="ic" aria-label="Your value for angle c" ' + INP + '><span>°</span><button type="button" class="s7-btn on" data-k="chk">Check</button></div>' +
        '<div data-k="msg" class="oc-note" role="status"></div>';
    },
    init: function (root) {
      function $(k) { return root.querySelector('[data-k="' + k + '"]'); }
      var a = 120, hide = false, shown = true;
      function draw() {
        var b = 180 - a, lab = function (d, sp, s) { return at(180, 125, sp < 50 ? 66 : 48, d, s, 15, NV, 1); };
        $('stage').innerHTML = stageSvg(360, 250, 'Lines l and m intersect. Angle a is ' + a + ' degrees',
          X4(180, 125, 0, a, 30, [FO, FS, FO, FS]) + lt(180, 125, 0, 150) + lt(180, 125, a, 105, 105, OR) + ci(180, 125, 4) +
          lab(a / 2, a, 'a') + lab(a + b / 2, b, 'b') + lab(180 + a / 2, a, 'c') + lab(180 + a + b / 2, b, 'd') +
          tx(338, 121, 'l', 14, NV, 'middle', 1) + at(180, 125, 116, a, 'm', 14, OR, 1) + (a === 90 ? sq(180, 125, 0, 12) : ''));
        $('sv').textContent = '∠a = ' + a + '°'; $('sl').value = a;
        var q = shown ? null : '?';
        $('read').innerHTML = chip(FO, '∠a = ' + a + '°') + chip(FS, '∠b = ' + (q || b + '°')) + chip(FO, '∠c = ' + (q || a + '°')) + chip(FS, '∠d = ' + (q || b + '°'));
        $('pred').style.display = hide ? 'flex' : 'none'; $('hide').className = 's7-btn' + (hide ? ' on' : '');
        if (shown && !hide) $('msg').className = 'oc-note', $('msg').innerHTML = '<b>Linear pairs:</b> ∠a + ∠b = ' + a + '° + ' + b + '° = 180°. <b>Vertically opposite:</b> ∠a = ∠c = ' + a + '° and ∠b = ∠d = ' + b + '°.' + (a === 90 ? '<br><b>All four angles are 90°: l and m are perpendicular.</b>' : '');
        else if (!shown) $('msg').className = 'oc-note', $('msg').innerHTML = 'Only ∠a is shown. Work out ∠b and ∠c in your head, type them and press Check.';
      }
      function set(v) { a = v; if (hide) { shown = false; $('ib').value = ''; $('ic').value = ''; } draw(); }
      $('sl').addEventListener('input', function () { set(+this.value); });
      $('rnd').addEventListener('click', function () { var v; do { v = ri(20, 160); } while (v === a); set(v); });
      $('perp').addEventListener('click', function () { set(90); });
      $('hide').addEventListener('click', function () { hide = !hide; shown = !hide; $('ib').value = ''; $('ic').value = ''; draw(); });
      $('chk').addEventListener('click', function () {
        var vb = $('ib').value, vc = $('ic').value, b = 180 - a;
        if (vb === '' || vc === '') { $('msg').className = 'oc-alert'; $('msg').innerHTML = 'Type a value for both ∠b and ∠c first.'; return; }
        shown = true; draw();
        var okb = +vb === b, okc = +vc === a;
        $('msg').className = okb && okc ? 'oc-good' : 'oc-alert';
        $('msg').innerHTML = (okb && okc ? '✅ Both correct! ' : '❌ Check again. ') + '∠b is the linear-pair partner of ∠a: 180° − ' + a + '° = <b>' + b + '°</b>' + (okb ? ' ✔' : ' (you wrote ' + (+vb) + '°)') + '. ∠c is vertically opposite ∠a, so it is equal: <b>' + a + '°</b>' + (okc ? ' ✔' : ' (you wrote ' + (+vc) + '°)') + '. Move the slider for a new one.';
      });
      draw();
    }
  };

  var LAB_TRANS = {
    id: 'trans', icon: '🛤️', title: 'Transversal explorer', desc: 'Turn the transversal, tilt line m, and see which angle pairs stay equal only when l ∥ m.',
    html: function () {
      return '<div class="oc-ctl"><label>Turn the transversal t</label><input type="range" min="40" max="140" step="1" value="65" data-k="th" aria-label="Direction of the transversal" style="flex:1;min-width:180px"></div>' +
        '<div class="oc-ctl"><label>Tilt line m (0° keeps it parallel to l)</label><input type="range" min="-15" max="15" step="1" value="0" data-k="ph" aria-label="Tilt of line m" style="flex:1;min-width:180px"><button type="button" class="s7-btn" data-k="par">Make l ∥ m</button></div>' +
        '<div class="oc-ctl"><label>Which angles to look at</label><button type="button" class="s7-btn on" data-m="co">Corresponding</button><button type="button" class="s7-btn" data-m="al">Alternate</button><button type="button" class="s7-btn" data-m="in">Interior, same side</button><button type="button" class="s7-btn" data-m="all">All eight</button><button type="button" class="s7-btn" data-k="next">Next pair ▶</button></div>' + STAGE +
        '<div data-k="read" class="oc-ctl" style="justify-content:center"></div><div data-k="msg" class="oc-note" role="status"></div>';
    },
    init: function (root) {
      function $(k) { return root.querySelector('[data-k="' + k + '"]'); }
      var th = 65, ph = 0, mode = 'co', idx = 1, PR = { co: [[1, 5], [2, 6], [3, 7], [4, 8]], al: [[3, 5], [4, 6]], 'in': [[3, 6], [4, 5]] };
      function meas(i) { return i < 5 ? (i % 2 ? 180 - th : th) : (i % 2 ? 180 - th + ph : th - ph); }
      function draw() {
        var f = [], i, pr, x = 180 + 47.5 * Math.cos(th * RAD) / Math.sin(th * RAD), par = ph === 0, m, n, h;
        if (mode === 'all') f = [FS, FO, FS, FO, FG, FY, FG, FY]; else { pr = PR[mode][idx % PR[mode].length]; f[pr[0] - 1] = FO; f[pr[1] - 1] = mode === 'in' ? FS : FO; }
        $('stage').innerHTML = stageSvg(360, 270, 'Transversal t crossing lines l and m, with eight numbered angles',
          TF({ x: x, y1: 88, y2: 183, th: th, ph: ph, L: 150, R: 24, f: f, t: N8, z: 13, nm: 1, pm: par }) +
          tx(180, 258, par ? 'l ∥ m' : 'l and m are not parallel (m is tilted ' + Math.abs(ph) + '°)', 13, par ? GR : RD, 'middle', 1));
        [].slice.call(root.querySelectorAll('[data-m]')).forEach(function (b) { b.className = 's7-btn' + (b.getAttribute('data-m') === mode ? ' on' : ''); });
        $('next').style.display = mode === 'all' ? 'none' : '';
        if (mode === 'all') {
          h = ''; for (i = 1; i <= 8; i++) h += chip(f[i - 1], '∠' + i + ' = ' + meas(i) + '°');
          $('read').innerHTML = h; var set = {}; for (i = 1; i <= 8; i++) set[meas(i)] = 1; n = Object.keys(set).length;
          $('msg').className = 'oc-note';
          $('msg').innerHTML = 'Eight angles, but only <b>' + n + '</b> different measure' + (n === 1 ? '' : 's') + '. Vertically opposite angles are equal at each crossing' + (par ? ', and because l ∥ m the two crossings match each other.' : '. Tilt m back to 0°: the two crossings then match each other, leaving at most two measures.');
          return;
        }
        m = meas(pr[0]); n = meas(pr[1]);
        $('read').innerHTML = chip(FO, '∠' + pr[0] + ' = ' + m + '°') + chip(mode === 'in' ? FS : FO, '∠' + pr[1] + ' = ' + n + '°');
        if (mode === 'in') {
          $('msg').className = par ? 'oc-good' : 'oc-alert';
          $('msg').innerHTML = 'Interior angles on the same side: ' + m + '° + ' + n + '° = <b>' + (m + n) + '°</b>. ' + (par ? 'They add up to 180° because l ∥ m. Turn t: the sum stays 180°.' : 'Not 180°, so l and m are not parallel.');
        } else {
          $('msg').className = par ? 'oc-good' : 'oc-alert';
          $('msg').innerHTML = (mode === 'co' ? 'Corresponding' : 'Alternate') + ' angles ∠' + pr[0] + ' and ∠' + pr[1] + ': ' + (par ? '<b>equal</b>, because l ∥ m. Turn t: they stay equal.' : '<b>not equal</b> (' + m + '° and ' + n + '°), so l and m are not parallel. Extended far enough, they will meet.');
        }
      }
      $('th').addEventListener('input', function () { th = +this.value; draw(); });
      $('ph').addEventListener('input', function () { ph = +this.value; draw(); });
      $('par').addEventListener('click', function () { ph = 0; $('ph').value = 0; draw(); });
      $('next').addEventListener('click', function () { idx++; draw(); });
      [].slice.call(root.querySelectorAll('[data-m]')).forEach(function (b) { b.addEventListener('click', function () { mode = b.getAttribute('data-m'); idx = mode === 'co' ? 1 : 0; draw(); }); });
      draw();
    }
  };

  /* relation between two of the eight numbered angles */
  function rel(g, t) {
    var same = (g < 5) === (t < 5), d = ((t - 1) % 4 - (g - 1) % 4 + 4) % 4, lo = Math.min(g, t), hi = Math.max(g, t);
    if (same) return d === 2 ? 'vo' : 'lp';
    if (d === 0) return 'co';
    if (d === 2) return lo > 2 && hi < 7 ? 'al' : 'xa';
    return (lo === 3 && hi === 6) || (lo === 4 && hi === 5) ? 'in' : 'cl';
  }

  var LAB_FIND = {
    id: 'find', icon: '🎯', title: 'Find the missing angle', desc: 'A fresh figure every time. Find the blue angle from the orange one, type it and check.',
    html: function () {
      return '<div class="oc-ctl" style="align-items:center"><span data-k="score" style="font-weight:700;color:' + NV + '"></span><button type="button" class="s7-btn" data-k="reset" style="margin-left:auto">↺ Reset score</button></div>' +
        '<p data-k="q" style="font-weight:700;font-size:16px;color:' + NV + ';margin:6px 0 10px"></p>' + STAGE +
        '<div class="oc-ctl" style="align-items:center;justify-content:center;margin-top:12px"><span data-k="lbl" style="font-weight:700"></span><input type="number" inputmode="numeric" data-k="in" aria-label="Your answer in degrees" ' + INP + '><span>°</span><button type="button" class="s7-btn on" data-k="chk">Check</button><button type="button" class="s7-btn" data-k="next">New question ▶</button></div>' +
        '<div data-k="msg" class="oc-note" role="status"></div>';
    },
    init: function (root) {
      function $(k) { return root.querySelector('[data-k="' + k + '"]'); }
      var q, score = 0, tot = 0, streak = 0, done = false;
      function make() {
        var k = ri(0, 5), th = pickTh(), x, y, g, t, r, c, f = [], tl, ax, ay, B, C, D;
        if (k === 0) {
          t = ['b', 'c', 'd'][ri(0, 2)]; x = th; y = 180 - th;
          var lab = function (d, sp, s) { return at(180, 120, sp < 50 ? 64 : 47, d, s, 15, NV, 1); };
          q = { name: '∠' + t, text: 'Lines l and m intersect. ∠a = ' + x + '°. Find ∠' + t + '.', x: x, ans: t === 'c' ? x : y,
            steps: t === 'c' ? ['∠a and ∠c face each other: they are vertically opposite angles.', 'Vertically opposite angles are equal.', '∠c = ' + x + '°'] : ['∠a and ∠' + t + ' sit side by side and make a straight angle on line ' + (t === 'b' ? 'l' : 'm') + ': they are a linear pair.', 'Linear pairs add up to 180°.', '∠' + t + ' = 180° − ' + x + '° = ' + y + '°'],
            svg: stageSvg(360, 240, 'Two intersecting lines with angles a, b, c, d', X4(180, 120, 0, th, 30, [FO, t === 'b' ? FS : 0, t === 'c' ? FS : 0, t === 'd' ? FS : 0]) + lt(180, 120, 0, 150) + lt(180, 120, th, 100, 100, OR) +
              lab(th / 2, th, 'a') + lab(th + y / 2, y, 'b') + lab(180 + th / 2, th, 'c') + lab(180 + th + y / 2, y, 'd') + tx(338, 116, 'l', 14, NV, 'middle', 1) + at(180, 120, 111, th, 'm', 14, OR, 1)) };
        } else if (k === 1) {
          t = ['B', 'C', 'D'][ri(0, 2)]; x = th; y = 180 - th; ax = 105 - 50 * Math.cos(x * RAD); ay = 120 + 50 * Math.sin(x * RAD); B = [ax + 150, ay]; D = P(ax, ay, 100, x); C = [D[0] + 150, D[1]];
          q = { name: '∠' + t, text: 'ABCD is a parallelogram: AB ∥ DC and AD ∥ BC. ∠A = ' + x + '°. Find ∠' + t + '.', x: x, ans: t === 'C' ? x : y,
            steps: t === 'B' ? ['AD ∥ BC, and AB is a transversal across them.', '∠A and ∠B are interior angles on the same side of AB, so they add up to 180°.', '∠B = 180° − ' + x + '° = ' + y + '°'] :
              t === 'D' ? ['AB ∥ DC, and AD is a transversal across them.', '∠A and ∠D are interior angles on the same side of AD, so they add up to 180°.', '∠D = 180° − ' + x + '° = ' + y + '°'] :
                ['AD ∥ BC with transversal AB: ∠A + ∠B = 180°, so ∠B = 180° − ' + x + '° = ' + y + '°.', 'AB ∥ DC with transversal BC: ∠B + ∠C = 180°.', '∠C = 180° − ' + y + '° = ' + x + '°'],
            svg: stageSvg(360, 240, 'Parallelogram ABCD', wd(ax, ay, 26, 0, x, FO) + (t === 'B' ? wd(B[0], B[1], 26, x, 180, FS) : t === 'C' ? wd(C[0], C[1], 26, 180, x + 180, FS) : wd(D[0], D[1], 26, x + 180, 360, FS)) +
              '<polygon points="' + r1(ax) + ',' + r1(ay) + ' ' + r1(B[0]) + ',' + r1(B[1]) + ' ' + r1(C[0]) + ',' + r1(C[1]) + ' ' + D[0] + ',' + D[1] + '" fill="none" stroke="' + NV + '" stroke-width="2.5" stroke-linejoin="round"/>' +
              pm(ax + 80, ay, 0) + pm(D[0] + 80, D[1], 0) + pm(P(ax, ay, 54, x)[0], P(ax, ay, 54, x)[1], x, RD, 2) + pm(P(B[0], B[1], 54, x)[0], P(B[0], B[1], 54, x)[1], x, RD, 2) +
              tx(ax - 6, ay + 20, 'A', 15, NV, 'middle', 1) + tx(B[0] + 6, B[1] + 20, 'B', 15, NV, 'middle', 1) + tx(C[0] + 6, C[1] - 9, 'C', 15, NV, 'middle', 1) + tx(D[0] - 6, D[1] - 9, 'D', 15, NV, 'middle', 1)) };
        } else {
          g = ri(1, 8); do { t = ri(1, 8); } while (t === g);
          x = g % 2 ? 180 - th : th; y = 180 - x; r = rel(g, t); c = g < 5 ? g + 4 : g - 4;
          f[g - 1] = FO; f[t - 1] = FS; tl = N8.slice(); tl[t - 1] = '?';
          q = { name: '∠' + t, text: 'Lines l and m are parallel. ∠' + g + ' = ' + x + '°. Find ∠' + t + '.', x: x, ans: r === 'vo' || r === 'co' || r === 'al' || r === 'xa' ? x : y,
            steps: r === 'vo' ? ['∠' + g + ' and ∠' + t + ' face each other at one crossing: vertically opposite angles.', 'Vertically opposite angles are equal.', '∠' + t + ' = ' + x + '°'] :
              r === 'lp' ? ['∠' + g + ' and ∠' + t + ' sit side by side at one crossing: a linear pair.', 'Linear pairs add up to 180°.', '∠' + t + ' = 180° − ' + x + '° = ' + y + '°'] :
                r === 'co' ? ['∠' + g + ' and ∠' + t + ' are in the same position at the two crossings: corresponding angles.', 'l ∥ m, so corresponding angles are equal.', '∠' + t + ' = ' + x + '°'] :
                  r === 'al' ? ['∠' + g + ' and ∠' + t + ' lie between l and m on opposite sides of t: alternate angles.', 'l ∥ m, so alternate angles are equal.', '∠' + t + ' = ' + x + '°'] :
                    r === 'xa' ? ['∠' + c + ' is the corresponding angle of ∠' + g + ', so ∠' + c + ' = ' + x + '° (l ∥ m).', '∠' + t + ' is vertically opposite ∠' + c + ', so it is equal to it.', '∠' + t + ' = ' + x + '°'] :
                      r === 'in' ? ['∠' + g + ' and ∠' + t + ' lie between l and m on the same side of t: interior angles.', 'l ∥ m, so these interior angles add up to 180°.', '∠' + t + ' = 180° − ' + x + '° = ' + y + '°'] :
                        ['∠' + c + ' is the corresponding angle of ∠' + g + ', so ∠' + c + ' = ' + x + '° (l ∥ m).', '∠' + c + ' and ∠' + t + ' are a linear pair, so they add up to 180°.', '∠' + t + ' = 180° − ' + x + '° = ' + y + '°'],
            svg: stageSvg(360, 240, 'Parallel lines l and m cut by a transversal, with eight numbered angles', TF({ x: 180 + 45 * Math.cos(th * RAD) / Math.sin(th * RAD), y1: 75, y2: 165, th: th, L: 150, R: 24, f: f, t: tl, z: 13, nm: 1, pm: 1 })) };
        }
        done = false; $('q').innerHTML = q.text + ' <span class="oc-small" style="font-weight:400">(orange = given, blue = find)</span>'; $('stage').innerHTML = q.svg; $('lbl').textContent = q.name + ' ='; $('in').value = ''; $('in').disabled = false;
        $('msg').className = 'oc-note'; $('msg').innerHTML = 'Decide first: are the two angles <b>equal</b>, or do they <b>add up to 180°</b>?'; sc();
      }
      function sc() { $('score').textContent = 'Score ' + score + ' / ' + tot + '  ·  streak ' + streak + (streak >= 5 ? ' 🔥' : ''); }
      function check() {
        if (done) return;
        var v = $('in').value; if (v === '') { $('msg').className = 'oc-alert'; $('msg').innerHTML = 'Type your answer in degrees first.'; return; }
        done = true; tot++; $('in').disabled = true;
        var st = '<ol style="margin:6px 0 0 18px;font-weight:400">' + q.steps.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ol>';
        if (+v === q.ans) { score++; streak++; $('msg').className = 'oc-good'; $('msg').innerHTML = '✅ Correct! ' + q.name + ' = ' + q.ans + '°.' + st; }
        else { streak = 0; $('msg').className = 'oc-alert'; $('msg').innerHTML = '❌ Not quite. ' + (+v === 180 - q.ans ? (q.ans === q.x ? 'These two angles are equal; they do not add up to 180°. ' : 'These two angles add up to 180°; they are not equal. ') : '') + 'The answer is <b>' + q.ans + '°</b>. Here is why:' + st; }
        sc();
      }
      $('chk').addEventListener('click', check);
      $('in').addEventListener('keydown', function (e) { if (e.key === 'Enter') check(); });
      $('next').addEventListener('click', make);
      $('reset').addEventListener('click', function () { score = 0; tot = 0; streak = 0; make(); });
      make();
    }
  };

  var LAB_NAME = {
    id: 'name', icon: '🏷️', title: 'Name the angle pair', desc: 'Two angles light up. Tap the correct name for the pair. Ten rounds.',
    html: function () {
      return '<div class="oc-ctl" style="align-items:center"><span data-k="score" style="font-weight:700;color:' + NV + '"></span></div><p data-k="q" style="font-weight:700;font-size:16px;color:' + NV + ';margin:6px 0 10px"></p>' + STAGE +
        '<div data-k="opts" class="oc-ctl" style="justify-content:center;margin-top:12px"></div><div data-k="msg" class="oc-note" role="status"></div><div class="oc-ctl" style="justify-content:center"><button type="button" class="s7-btn on" data-k="next" style="display:none"></button></div>';
    },
    init: function (root) {
      function $(k) { return root.querySelector('[data-k="' + k + '"]'); }
      var T = [['co', 'Corresponding angles', [[1, 5], [2, 6], [3, 7], [4, 8]], 'They are in the same position at the two crossings. Since l ∥ m, they are equal.'],
        ['al', 'Alternate angles', [[3, 5], [4, 6]], 'Both lie between l and m, on opposite sides of t. Since l ∥ m, they are equal.'],
        ['in', 'Interior angles on the same side', [[3, 6], [4, 5]], 'Both lie between l and m, on the same side of t. Since l ∥ m, they add up to 180°.'],
        ['vo', 'Vertically opposite angles', [[1, 3], [2, 4], [5, 7], [6, 8]], 'They face each other at one crossing. They are always equal.'],
        ['lp', 'Linear pair', [[1, 2], [2, 3], [3, 4], [1, 4], [5, 6], [6, 7], [7, 8], [5, 8]], 'They sit side by side at one crossing and make a straight angle, so they add up to 180°.']];
      var n = 0, score = 0, cur, done, last = -1;
      function round() {
        if (n >= 10) {
          $('q').innerHTML = 'Finished!'; $('stage').innerHTML = ''; $('opts').innerHTML = ''; $('score').textContent = 'Final score ' + score + ' / 10';
          $('msg').className = score >= 8 ? 'oc-good' : 'oc-note'; $('msg').innerHTML = score === 10 ? '🌟 Perfect: 10 out of 10. You can name every pair.' : score >= 8 ? 'Well done: ' + score + ' out of 10.' : 'You scored ' + score + ' out of 10. Tip: first ask "same crossing or different crossings?", then "same side of t or opposite sides?"';
          $('next').style.display = ''; $('next').textContent = '🔁 Play again'; return;
        }
        var k; do { k = ri(0, 4); } while (k === last); last = k;
        var pr = T[k][2][ri(0, T[k][2].length - 1)], th = pickTh(), f = [];
        cur = k; done = false; n++; f[pr[0] - 1] = FO; f[pr[1] - 1] = FO;
        $('score').textContent = 'Round ' + n + ' of 10  ·  score ' + score;
        $('q').innerHTML = 'l ∥ m. What is the name of the pair ∠' + pr[0] + ' and ∠' + pr[1] + '?';
        $('stage').innerHTML = stageSvg(360, 240, 'Parallel lines l and m cut by transversal t. Angles ' + pr[0] + ' and ' + pr[1] + ' are highlighted', TF({ x: 180 + 45 * Math.cos(th * RAD) / Math.sin(th * RAD), y1: 75, y2: 165, th: th, L: 150, R: 24, f: f, t: N8, z: 13, nm: 1, pm: 1 }));
        $('opts').innerHTML = T.map(function (t, i) { return '<button type="button" class="s7-chipx" data-o="' + i + '">' + t[1] + '</button>'; }).join('');
        $('msg').className = 'oc-note'; $('msg').innerHTML = 'Look at where the two orange angles sit, then tap a name.'; $('next').style.display = 'none';
      }
      $('opts').addEventListener('click', function (e) {
        var b = e.target.closest('[data-o]'); if (!b || done) return; done = true;
        var i = +b.getAttribute('data-o'), ok = i === cur;
        if (ok) score++; b.className = 's7-chipx ' + (ok ? 'ok' : 'no');
        if (!ok) root.querySelector('[data-o="' + cur + '"]').className = 's7-chipx ok';
        $('msg').className = ok ? 'oc-good' : 'oc-alert'; $('msg').innerHTML = (ok ? '✅ Yes: ' : '❌ This pair is: ') + '<b>' + T[cur][1].toLowerCase() + '</b>. ' + T[cur][3];
        $('score').textContent = 'Round ' + n + ' of 10  ·  score ' + score; $('next').style.display = ''; $('next').textContent = n >= 10 ? 'See my result →' : 'Next pair →';
      });
      $('next').addEventListener('click', function () { if (n >= 10 && done) { if ($('opts').innerHTML === '') { n = 0; score = 0; } } round(); });
      round();
    }
  };

  window.SCI7 = {
    id: 'm7-ch5', maths: true,
    big: 'When lines cross, their angles are tied together by simple rules. <b>One angle is enough to find all the others</b>, and a single line cutting across two lines (a transversal) can tell us for sure whether those two lines are <b>parallel</b>.',
    learn: [
      'What happens when two lines intersect: four angles, linear pairs and vertically opposite angles.',
      'How to prove, by reasoning alone, that vertically opposite angles are equal.',
      'What perpendicular and parallel lines are, and the marks used to show them.',
      'How a transversal makes eight angles, and how to name corresponding, alternate and interior angles.',
      'The rules for parallel lines: corresponding angles equal, alternate angles equal, interior angles on the same side add up to 180°.',
      'How to draw parallel lines with a set square or by paper folding, and how to test whether two lines are parallel.',
      'How to find unknown angles step by step, giving a reason for every step.'
    ],
    facts: [
      ['✖️', '4 angles', 'are made when two lines intersect'],
      ['📐', '180°', 'is the sum of every linear pair'],
      ['🛤️', '8 angles', 'are made by a transversal, with at most 4 different measures'],
      ['📄', '3, 5, 9, 17', 'parallel lines on a sheet after 1, 2, 3, 4 half-folds (edges counted)']
    ],
    topics: [
      { id: 'intersect', icon: '✖️', name: 'When two lines intersect',
        idea: 'A table top, a sheet of paper and a blackboard are plane surfaces. When two lines on a plane meet at a point, we say they <b>intersect</b>. Two intersecting lines always make four angles.',
        points: ['Two different straight lines can intersect at only one point.', 'Two angles that sit side by side and together make a straight angle are called a <b>linear pair</b>.', 'A linear pair always adds up to 180°.', 'Four angles a, b, c, d round the point give four linear pairs: a and b, b and c, c and d, d and a.'],
        ex: [['Lines l and m intersect. ∠a = 110°. ∠b is next to ∠a along line l. Find ∠b.', '∠a and ∠b are a linear pair, so together they make a straight angle.<br>∠a + ∠b = 180°<br>∠b = 180° − 110°<br><b>Answer: ∠b = 70°</b>'],
          ['Two roads cross. One angle at the crossing is twice as big as the angle next to it. Find both angles.', 'The two angles are a linear pair, so they add up to 180°.<br>Think of the smaller angle as 1 part. Then the bigger angle is 2 parts.<br>3 parts = 180°, so 1 part = 180° ÷ 3 = 60°.<br>Bigger angle = 2 × 60° = 120°.<br>Check: 60° + 120° = 180°.<br><b>Answer: 60° and 120°</b>']],
        svg: T1, tryit: 'Two lines intersect and one of the angles is 65°. What is the angle next to it? (115°)',
        ask: ['Can two straight lines intersect at more than one point?', 'No. If two straight lines shared two points, they would lie on top of each other and be the same line. So two different lines cross at one point only, or not at all.'] },
      { id: 'vertopp', icon: '🔀', name: 'Vertically opposite angles',
        idea: 'The angles that face each other across the point of intersection are called <b>vertically opposite angles</b>. They are always equal. We can show this by reasoning, without measuring. Such a justification is called a <b>proof</b>.',
        points: ['Two intersecting lines give two pairs of vertically opposite angles: a and c, b and d.', 'Proof: a + b = 180° and a + d = 180° (linear pairs). So b and d are both 180° − a. Hence b = d.', 'If you know one of the four angles, you can find the other three.', 'When you measure with a protractor the numbers may be a little off, because drawn lines have thickness and tools are not perfect. The reasoning is exact.'],
        ex: [['Two lines intersect and make angles a, b, c, d in order round the point. ∠a = 130°. Find the other three.', '∠b = 180° − 130° = 50° (linear pair with ∠a)<br>∠c = 130° (vertically opposite ∠a)<br>∠d = 50° (vertically opposite ∠b)<br>Check: 130° + 50° + 130° + 50° = 360°.<br><b>Answer: ∠b = 50°, ∠c = 130°, ∠d = 50°</b>'],
          ['A pair of scissors is opened so that the angle between the blades is 40°. What is the angle between the handles? What are the two side angles?', 'The blades and handles are like two lines crossing at the screw.<br>The handle angle is vertically opposite the blade angle, so it is 40°.<br>Each side angle forms a linear pair with 40°: 180° − 40° = 140°.<br><b>Answer: handles 40°, each side angle 140°</b>']],
        svg: T2, tryit: 'Two lines intersect and one angle is 72°. Write the other three angles in order round the point. (108°, 72°, 108°)',
        ask: ['Riya measured two vertically opposite angles and got 59° and 61°. Has the rule failed?', 'No. The rule comes from reasoning about ideal lines, which have no thickness. Her pencil lines are thick and a protractor is hard to place exactly, so small errors of a degree or two are normal.'] },
      { id: 'perp', icon: '📐', name: 'Perpendicular lines',
        idea: 'If two lines intersect so that all four angles are equal, each angle must be a right angle (90°). Such lines are called <b>perpendicular lines</b>.',
        points: ['Four equal angles round a point: each one is 90°, because each linear pair is 90° + 90° = 180°.', 'Perpendicular lines are marked with a small square at the crossing.', 'If even one of the four angles is 90°, all four are 90°.', 'The adjacent edges of a notebook page or a square sheet are perpendicular.'],
        ex: [['Two lines intersect and one of the angles is 90°. Show that the lines are perpendicular.', 'The angle next to it is its linear-pair partner: 180° − 90° = 90°.<br>The angle opposite it is vertically opposite: 90°.<br>The fourth angle is vertically opposite the second: 90°.<br><b>Answer: all four angles are 90°, so the lines are perpendicular</b>'],
          ['Lines p and q intersect and one angle is 88°. Are p and q perpendicular?', 'Linear-pair partner: 180° − 88° = 92°.<br>The four angles are 88°, 92°, 88°, 92°.<br>They are not all equal, and none is 90°.<br><b>Answer: No, p and q are not perpendicular (they only look close to it)</b>']],
        svg: T3, tryit: 'Two lines intersect so that the two angles of one linear pair are equal. How big is each angle? (90°, so the lines are perpendicular)',
        ask: ['Can exactly three of the four angles at a crossing be right angles?', 'No. As soon as one angle is 90°, its linear-pair partners are 90° and its vertically opposite angle is 90°. So it is all four or none.'] },
      { id: 'parallel', icon: '🛤️', name: 'Parallel lines',
        idea: '<b>Parallel lines</b> are lines on the same plane that never meet, however far we extend them at both ends. Railway tracks, the ruled lines of your notebook and the bars of a window grill are everyday examples.',
        points: ['Parallel lines are shown with arrow marks. A second set of parallel lines gets double arrow marks.', 'On a square sheet, opposite edges are parallel and adjacent edges are perpendicular.', 'Fold a sheet in half: the crease is parallel to two edges and perpendicular to the other two.', 'The lines must lie on the same plane. A line on the table and a line on the board may never meet, but that alone does not make them parallel.'],
        ex: [['A square sheet is folded in half, then in half again the same way, then once more. When it is opened, how many parallel lines are there, counting the two edges?', 'Each fold doubles the number of strips: 2, then 4, then 8 strips.<br>8 strips are separated by 7 creases.<br>Add the two edges that are parallel to the creases: 7 + 2 = 9.<br>(After 1 fold: 3 lines. After 2 folds: 5 lines. After 3 folds: 9 lines.)<br><b>Answer: 9 parallel lines</b>'],
          ['A window grill has 5 vertical bars and 3 horizontal bars. Every vertical bar is perpendicular to every horizontal bar. How many crossing points are there, and how many right angles in all?', 'Each vertical bar crosses each horizontal bar once.<br>Crossing points = 5 × 3 = 15.<br>Each crossing of perpendicular lines has 4 right angles.<br>Right angles = 15 × 4 = 60.<br><b>Answer: 15 crossing points and 60 right angles</b>']],
        svg: T4, tryit: 'A sheet is folded in half the same way 4 times and opened. How many parallel lines can you count, including the two edges? (17)',
        ask: ['How can a kolam or rangoli dot grid help you draw parallel lines?', 'Move the same number of dots across and the same number of dots up for each line. Lines with the same "across and up" steps lean the same way, so they stay the same distance apart and never meet.'] },
      { id: 'transversal', icon: '✂️', name: 'Transversals',
        idea: 'A line that intersects two lines at two different points is called a <b>transversal</b>. It makes four angles with each line, so eight angles in all.',
        points: ['We number the angles 1, 2, 3, 4 round the first crossing and 5, 6, 7, 8 in the same positions round the second.', 'There are four pairs of vertically opposite angles: 1 and 3, 2 and 4, 5 and 7, 6 and 8.', 'So the eight angles can have at most four different measures.', 'At each crossing there are only two measures, and they add up to 180°.'],
        ex: [['A transversal t crosses lines l and m. ∠1 = 70° at the first crossing and ∠5 = 80° at the second. Find all eight angles.', 'At l: ∠3 = 70° (vertically opposite ∠1).<br>∠2 = 180° − 70° = 110° (linear pair), and ∠4 = 110° (vertically opposite ∠2).<br>At m: ∠7 = 80° (vertically opposite ∠5).<br>∠6 = 180° − 80° = 100°, and ∠8 = 100°.<br><b>Answer: ∠1 = ∠3 = 70°, ∠2 = ∠4 = 110°, ∠5 = ∠7 = 80°, ∠6 = ∠8 = 100°</b>'],
          ['A transversal meets one line at right angles. At the other line, one of the angles is 65°. How many different angle measures are there among the eight angles?', 'First crossing: all four angles are 90°.<br>Second crossing: 65°, and its linear-pair partner 180° − 65° = 115°. The other two repeat these.<br>Different measures: 90°, 65°, 115°.<br><b>Answer: 3 different measures</b>']],
        svg: T5, tryit: 'A transversal makes ∠2 = 125° with line l and ∠6 = 125° with line m. Write all eight angles. (∠2, ∠4, ∠6, ∠8 are 125°; ∠1, ∠3, ∠5, ∠7 are 55°)',
        ask: ['Can all eight angles made by a transversal have different measures?', 'No. Vertically opposite angles are equal, and the eight angles form four such pairs. So there can never be more than four different measures.'] },
      { id: 'corr', icon: '🪞', name: 'Corresponding angles and drawing parallel lines',
        idea: 'Angles that sit in the same position at the two crossings are called <b>corresponding angles</b>: 1 and 5, 2 and 6, 3 and 7, 4 and 8. They are the key to parallel lines.',
        points: ['If the lines are parallel, corresponding angles are equal.', 'If a pair of corresponding angles is equal, the lines are parallel.', 'If the lines are not parallel, corresponding angles can never be equal.', 'Set square method: two lines drawn perpendicular to the same line l both make 90° with it. Equal corresponding angles, so they are parallel.', 'Paper folding: fold t perpendicular to l through point A, then fold m perpendicular to t through A. Then m ∥ l.'],
        ex: [['l ∥ m and a transversal makes ∠2 = 64°. Find ∠6 and ∠5.', '∠6 is the corresponding angle of ∠2, and l ∥ m.<br>So ∠6 = 64°.<br>∠5 and ∠6 are a linear pair: ∠5 = 180° − 64° = 116°.<br><b>Answer: ∠6 = 64°, ∠5 = 116°</b>'],
          ['A transversal crosses lines l and m. ∠1 = 105° at l and ∠6 = 70° at m. Are l and m parallel?', '∠1 and ∠2 are a linear pair: ∠2 = 180° − 105° = 75°.<br>∠2 and ∠6 are corresponding angles.<br>If l and m were parallel, ∠2 would equal ∠6. But 75° ≠ 70°.<br><b>Answer: No, l and m are not parallel</b>']],
        svg: T6, tryit: 'l ∥ m and ∠4 = 58°. Find ∠8 and ∠7. (∠8 = 58°, ∠7 = 122°)',
        ask: ['Two lines are drawn with a set square, both perpendicular to line l. Why must they be parallel?', 'See l as a transversal across the two new lines. Each makes 90° with l in the same position, so the corresponding angles are equal. Equal corresponding angles mean the lines are parallel.'] },
      { id: 'alt', icon: '🔁', name: 'Alternate angles',
        idea: '<b>Alternate angles</b> lie between the two lines, on opposite sides of the transversal: 3 and 5, 4 and 6. To find the alternate angle of an angle, first take its corresponding angle, then the vertically opposite angle of that one.',
        points: ['When the lines are parallel, alternate angles are equal.', 'Proof for ∠5 and ∠3: ∠5 = ∠1 (corresponding angles, l ∥ m) and ∠1 = ∠3 (vertically opposite). So ∠5 = ∠3.', 'With parallel lines the eight angles have only two measures: ∠1, ∠3, ∠5, ∠7 are equal and ∠2, ∠4, ∠6, ∠8 are equal.', 'The two measures add up to 180°.'],
        ex: [['l ∥ m and ∠5 = 118°. Find its alternate angle ∠3, giving reasons.', '∠1 is the corresponding angle of ∠5, and l ∥ m, so ∠1 = 118°.<br>∠3 is vertically opposite ∠1, so ∠3 = 118°.<br><b>Answer: ∠3 = 118°</b>'],
          ['l ∥ m and ∠6 = 140°. Find the other seven angles.', '∠2 = 140° (corresponding angle of ∠6).<br>∠8 = 140° (vertically opposite ∠6).<br>∠4 = 140° (alternate angle of ∠6).<br>∠5 = 180° − 140° = 40° (linear pair with ∠6).<br>∠7 = 40° (vertically opposite ∠5), ∠1 = 40° (corresponding to ∠5), ∠3 = 40° (alternate to ∠5).<br><b>Answer: ∠2, ∠4, ∠8 are 140°; ∠1, ∠3, ∠5, ∠7 are 40°</b>']],
        svg: T7, tryit: 'l ∥ m and ∠4 = 47°. Find its alternate angle ∠6, and then ∠5. (∠6 = 47°, ∠5 = 133°)',
        ask: ['Alternate angles are equal for parallel lines. Did we need a protractor to know this?', 'No. We used two facts we already trust: corresponding angles are equal for parallel lines, and vertically opposite angles are always equal. Joining them gives the result for every possible angle.'] },
      { id: 'interior', icon: '🧩', name: 'Interior angles and angle puzzles',
        idea: 'The angles between the two lines are <b>interior angles</b>. Two interior angles on the same side of the transversal (3 and 6, or 4 and 5) add up to 180° when the lines are parallel. With these rules you can solve angle puzzles one step at a time.',
        points: ['Proof: ∠3 + ∠2 = 180° (linear pair) and ∠2 = ∠6 (corresponding angles, l ∥ m). So ∠3 + ∠6 = 180°.', 'In a figure with parallel sides, pick two parallel lines and one transversal at a time.', 'Write a reason for every step: linear pair, vertically opposite, corresponding, alternate or interior angles.', 'Eyes can be fooled: in some pictures parallel lines look bent or tilted. Angles and reasoning decide, not looks.'],
        ex: [['l ∥ m and ∠3 = 62°. Find ∠6.', '∠3 and ∠6 are interior angles on the same side of the transversal.<br>l ∥ m, so ∠3 + ∠6 = 180°.<br>∠6 = 180° − 62°<br><b>Answer: ∠6 = 118°</b>'],
          ['In parallelogram PQRS, PQ ∥ SR and PS ∥ QR. PR is a diagonal. ∠SPR = 50° and ∠PSR = 70°. Find ∠RPQ, ∠PQR and ∠QRS. (The picture is in the Infographics tab.)', 'PQ ∥ SR with transversal PS: ∠PSR + ∠SPQ = 180°, so ∠SPQ = 180° − 70° = 110°.<br>∠SPQ = ∠SPR + ∠RPQ, so ∠RPQ = 110° − 50° = 60°.<br>PS ∥ QR with transversal SR: ∠QRS = 180° − 70° = 110°.<br>PQ ∥ SR with transversal QR: ∠PQR = 180° − 110° = 70°.<br><b>Answer: ∠RPQ = 60°, ∠PQR = 70°, ∠QRS = 110°</b>']],
        svg: T8, tryit: 'l ∥ m and one interior angle is 95°. What is the interior angle on the same side of the transversal? (85°)',
        ask: ['Two interior angles on the same side of a transversal are 100° and 85°. Will the two lines meet?', 'Yes. For parallel lines the sum must be exactly 180°. Here it is 185°, so the lines are not parallel, and lines on a plane that are not parallel meet somewhere when extended.'] }
    ],
    pics: [
      { title: 'When two lines intersect', svg: P1, cap: 'Linear pairs add up to 180°, vertically opposite angles are equal, and a short proof shows why.' },
      { title: 'Three angle pairs on parallel lines', svg: P2, cap: 'Corresponding and alternate angles are equal; interior angles on the same side add up to 180°.' },
      { title: 'Are the lines parallel?', svg: P3, cap: 'Compare one pair of corresponding angles: equal means parallel, unequal means not parallel.' },
      { title: 'Two ways to make parallel lines', svg: P4, cap: 'Slide a set square along a line, or fold a sheet twice at right angles through a point.' },
      { title: 'Angle puzzle: a parallelogram', svg: P5, cap: 'Take two parallel sides and one transversal at a time, and give a reason for each step.' }
    ],
    labs: [LAB_CROSS, LAB_TRANS, LAB_FIND, LAB_NAME],
    quiz: [
      { q: 'Two lines intersect. One angle is 75°. What is the angle that forms a linear pair with it?', o: ['105°', '75°', '15°', '285°'], a: 0, l: 1, why: 'A linear pair adds up to 180°. 180° − 75° = 105°.' },
      { q: 'Two lines intersect and one angle is 132°. What is its vertically opposite angle?', o: ['48°', '132°', '228°', '66°'], a: 1, l: 1, why: 'Vertically opposite angles are equal, so it is also 132°. (48° is the linear-pair partner.)' },
      { q: 'Two lines intersect and one angle is 40°. The four angles, in order round the point, are:', o: ['40°, 50°, 40°, 50°', '40°, 40°, 40°, 40°', '40°, 140°, 40°, 140°', '40°, 320°, 40°, 320°'], a: 2, l: 2, why: 'Next to 40° is 180° − 40° = 140°. Vertically opposite angles repeat: 40°, 140°, 40°, 140°.' },
      { q: 'How many linear pairs are formed when two lines intersect?', o: ['1', '2', '8', '4'], a: 3, l: 1, why: 'With angles a, b, c, d round the point, the linear pairs are a and b, b and c, c and d, d and a: four.' },
      { q: 'Two lines intersect and all four angles are equal. The lines are called:', o: ['perpendicular lines', 'parallel lines', 'transversals', 'alternate lines'], a: 0, l: 1, why: 'Four equal angles must each be 90°. Lines that intersect at right angles are perpendicular.' },
      { q: 'Which sentence describes parallel lines correctly?', o: ['Lines that meet at right angles', 'Lines on the same plane that never meet, however far they are extended', 'Lines that meet at exactly one point', 'Lines that have the same length'], a: 1, l: 1, why: 'Parallel lines lie on the same plane and do not meet however far we extend them at both ends.' },
      { q: 'On a square sheet of paper, the opposite edges are ___ and the adjacent edges are ___.', o: ['perpendicular, parallel', 'parallel, parallel', 'parallel, perpendicular', 'perpendicular, perpendicular'], a: 2, l: 1, why: 'Opposite edges never meet (parallel). Adjacent edges meet at a corner at 90° (perpendicular).' },
      { q: 'A sheet is folded in half three times in the same direction and opened. Counting the two edges, how many parallel lines are seen?', o: ['6', '7', '8', '9'], a: 3, l: 2, why: 'Three folds make 8 strips, so 7 creases. With the 2 edges: 7 + 2 = 9.' },
      { q: 'In a figure, two lines each carry a single arrow mark ( &gt; ). What does this tell you?', o: ['The two lines are parallel', 'The two lines are perpendicular', 'The two lines are equal in length', 'The two lines meet at the arrow'], a: 0, l: 1, why: 'Arrow marks are the notation for parallel lines. A small square marks perpendicular lines.' },
      { q: 'A transversal crosses two lines. How many angles are formed altogether?', o: ['4', '8', '6', '16'], a: 1, l: 1, why: 'Four angles at each of the two crossings: 4 + 4 = 8.' },
      { q: 'A transversal crosses two lines that are not parallel. What is the greatest possible number of different angle measures among the eight angles?', o: ['8', '2', '4', '6'], a: 2, l: 2, why: 'The eight angles form four pairs of vertically opposite (equal) angles, so at most 4 measures.' },
      { q: 'Angles 1, 2, 3, 4 go round the crossing of t with line l. Angles 5, 6, 7, 8 sit in the same positions at the crossing with line m. Which angle corresponds to ∠3?', o: ['∠5', '∠6', '∠1', '∠7'], a: 3, l: 1, why: 'Corresponding angles are in the same position at the two crossings: 1 and 5, 2 and 6, 3 and 7, 4 and 8.' },
      { q: 'l ∥ m. A transversal makes ∠2 = 68°. What is its corresponding angle ∠6?', o: ['68°', '112°', '22°', '136°'], a: 0, l: 1, why: 'For parallel lines, corresponding angles are equal. ∠6 = 68°.' },
      { q: 'l ∥ m and ∠1 = 115°. ∠5 corresponds to ∠1, and ∠6 forms a linear pair with ∠5. Find ∠6.', o: ['115°', '65°', '25°', '245°'], a: 1, l: 2, why: '∠5 = 115° (corresponding angles). ∠6 = 180° − 115° = 65° (linear pair).' },
      { q: 'A transversal makes a pair of corresponding angles of 85° and 95° with two lines. What can you say about the two lines?', o: ['They are parallel, because 85° + 95° = 180°', 'They are perpendicular', 'They are not parallel, because corresponding angles are not equal', 'They are parallel, because both angles are close to 90°'], a: 2, l: 2, why: 'Lines are parallel only when corresponding angles are equal. 85° ≠ 95°, so they are not parallel.' },
      { q: 'l ∥ m. An angle between the two lines is 53°. What is its alternate angle?', o: ['127°', '37°', '106°', '53°'], a: 3, l: 1, why: 'For parallel lines, alternate angles are equal: 53°.' },
      { q: 'l ∥ m. One interior angle is 77°. What is the interior angle on the same side of the transversal?', o: ['103°', '77°', '13°', '283°'], a: 0, l: 1, why: 'Interior angles on the same side add up to 180°. 180° − 77° = 103°.' },
      { q: 'How does the textbook find the alternate angle of a given angle?', o: ['Subtract the angle from 90°', 'Take its corresponding angle, then the vertically opposite angle of that', 'Take its linear-pair partner, then subtract from 360°', 'Double the angle'], a: 1, l: 1, why: 'Example: the corresponding angle of ∠5 is ∠1, and the vertically opposite angle of ∠1 is ∠3. So ∠3 is the alternate angle of ∠5.' },
      { q: 'A transversal crosses lines l and m. At l, ∠a = 125° and ∠b is its linear-pair partner. At m, ∠f = 60° is the corresponding angle of ∠b. Are l and m parallel?', o: ['Yes, because 125° and 60° are both less than 180°', 'Yes, because ∠b works out to 60°', 'No, because ∠b = 55°, which is not equal to ∠f = 60°', 'It cannot be decided without measuring the gap between the lines'], a: 2, l: 3, why: '∠b = 180° − 125° = 55°. Corresponding angles ∠b and ∠f are 55° and 60°: not equal, so not parallel.' },
      { q: 'ABCD is a parallelogram (AB ∥ DC and AD ∥ BC). ∠A = 72°. Find ∠B.', o: ['72°', '18°', '288°', '108°'], a: 3, l: 2, why: 'AD ∥ BC with transversal AB: ∠A and ∠B are interior angles on the same side. 180° − 72° = 108°.' },
      { q: 'Meena writes: "l ∥ m, so the two interior angles on the same side of the transversal are equal. One is 80°, so the other is 80°." What is the correct statement?', o: ['They add up to 180°, so the other is 100°', 'Meena is right, the other is 80°', 'They add up to 90°, so the other is 10°', 'They add up to 360°, so the other is 280°'], a: 0, l: 3, why: 'Interior angles on the same side add up to 180°; they are not equal (unless both are 90°). 180° − 80° = 100°.' },
      { q: 'Using a set square, Arjun draws two lines, each perpendicular to line l. The two new lines are:', o: ['perpendicular to each other', 'parallel, because both make corresponding angles of 90° with l', 'sure to meet above line l', 'parallel only if they have the same length'], a: 1, l: 2, why: 'With l as the transversal, the corresponding angles are both 90°. Equal corresponding angles mean parallel lines.' },
      { q: 'AB ∥ CD. A zig-zag path goes from B to a point E between the lines, then to D. ∠ABE = 35° and ∠EDC = 45°. A line through E parallel to AB splits ∠BED into two parts that are alternate angles of these two. Find ∠BED.', o: ['10°', '100°', '80°', '90°'], a: 2, l: 3, why: 'The two parts equal 35° and 45° (alternate angles). ∠BED = 35° + 45° = 80°.' },
      { q: 'Two lines intersect and one angle is 89°. Which statement is true?', o: ['The lines are perpendicular, because 89° is nearly 90°', 'The four angles are 89°, 89°, 89° and 93°', 'The lines are parallel', 'The lines are not perpendicular; the angles are 89°, 91°, 89°, 91°'], a: 3, l: 2, why: '180° − 89° = 91°. Perpendicular lines need exactly 90° at the crossing.' },
      { q: 'A pair of scissors is opened so that the angle between the blades is 50°. How big is each of the two side angles, between a blade and a handle?', o: ['50°', '40°', '130°', '310°'], a: 2, l: 2, why: 'Each side angle forms a linear pair with the 50° angle: 180° − 50° = 130°.' },
      { q: 'A window grill has 4 vertical bars and 6 horizontal bars. Every vertical bar is perpendicular to every horizontal bar. How many right angles are formed at the crossings in all?', o: ['24', '40', '10', '96'], a: 3, l: 2, why: 'Crossing points: 4 × 6 = 24. Each crossing of perpendicular lines has 4 right angles: 24 × 4 = 96.' },
      { q: 'A transversal meets line l at right angles. At line m, one of the angles is 70°. How many different angle measures are there among the eight angles?', o: ['2', '3', '4', '8'], a: 1, l: 2, why: 'At l all four angles are 90°. At m the angles are 70° and 180° − 70° = 110°. Different measures: 90°, 70°, 110°, so 3.' },
      { q: 'l ∥ m. Two interior angles on the same side of the transversal are equal to each other. How big is each one?', o: ['90°', '45°', '180°', '60°'], a: 0, l: 2, why: 'Interior angles on the same side add up to 180°. If they are equal, each is 180° ÷ 2 = 90°.' },
      { q: 'Two lines intersect. One angle is three times as big as the angle next to it. What are the two angles?', o: ['45° and 135°', '60° and 120°', '30° and 90°', '90° and 270°'], a: 0, l: 3, why: 'The two angles are a linear pair. 1 part + 3 parts = 4 parts = 180°, so 1 part = 45° and 3 parts = 135°.' },
      { q: 'Two lines intersect. One pair of vertically opposite angles adds up to 150°. How big is each of the other two angles?', o: ['75°', '105°', '30°', '210°'], a: 1, l: 3, why: 'Vertically opposite angles are equal, so each is 150° ÷ 2 = 75°. Each of the other two forms a linear pair with 75°: 180° − 75° = 105°.' },
      { q: 'l ∥ m. Angles 1, 2, 3, 4 go round the crossing of the transversal with l, and angles 5, 6, 7, 8 sit in the same positions at the crossing with m. ∠1 = 108°. Which statement must be true?', o: ['∠6 = 108°', '∠3 = 72°', '∠7 = 108°', '∠5 = 72°'], a: 2, l: 3, why: '∠3 = 108° (vertically opposite ∠1) and ∠7 = ∠3 = 108° (corresponding angles). ∠5 is also 108°, and ∠6 = 180° − 108° = 72°.' },
      { q: 'A transversal crosses lines l and m. Two interior angles on the same side of the transversal are 112° and 78°. What can you say about l and m?', o: ['They are parallel, because both angles lie between the lines', 'They are not parallel, because the two angles add up to 190°, not 180°', 'They are perpendicular to each other', 'They are parallel, because the two angles add up to more than 180°'], a: 1, l: 3, why: 'For parallel lines, interior angles on the same side add up to exactly 180°. Here 112° + 78° = 190°, so the lines are not parallel.' },
      { q: 'In parallelogram PQRS, PQ ∥ SR and PS ∥ QR. PR is a diagonal. ∠SPR = 35° and ∠PSR = 100°. Find ∠RPQ.', o: ['65°', '80°', '135°', '45°'], a: 3, l: 3, why: 'PQ ∥ SR with transversal PS: ∠SPQ = 180° − 100° = 80° (interior angles). ∠RPQ = ∠SPQ − ∠SPR = 80° − 35° = 45°.' },
      { q: 'A sheet is folded in half the same way again and again, then opened. Counting the two edges, 33 parallel lines are seen. How many times was the sheet folded?', o: ['4', '5', '16', '32'], a: 1, l: 3, why: '33 lines means 31 creases and so 32 strips. The strips double with each fold: 2, 4, 8, 16, 32. That is 5 folds.' },
      { q: 'l ∥ m and ∠3 = 70° is an angle between the two lines. Kabir says: "∠5 is the alternate angle of ∠3, so ∠5 = 180° − 70° = 110°." What is the correct statement?', o: ['Kabir is right, because alternate angles add up to 180°', '∠5 = 20°, because alternate angles add up to 90°', '∠5 = 70°, because alternate angles are equal when the lines are parallel', '∠5 = 140°, because an alternate angle is double the given angle'], a: 2, l: 3, why: 'For parallel lines, alternate angles are equal, so ∠5 = 70°. Kabir used the rule for interior angles on the same side.' },
      { q: 'A transversal crosses lines l and m. At l, ∠1 = 64° and ∠2 is its linear-pair partner. At m, ∠6 is the corresponding angle of ∠2. For which value of ∠6 are l and m parallel?', o: ['116°', '64°', '26°', '296°'], a: 0, l: 3, why: '∠2 = 180° − 64° = 116°. The lines are parallel only when the corresponding angles ∠2 and ∠6 are equal, so ∠6 must be 116°.' }
    ],
    cards: [
      ['Intersecting lines', 'Lines on a plane that meet at a point. They make four angles.'],
      ['Linear pair', 'Two angles side by side that make a straight angle. They add up to 180°.'],
      ['Vertically opposite angles', 'Angles facing each other where two lines cross. Always equal.'],
      ['Perpendicular lines', 'Lines that intersect at right angles (90°). Marked with a small square.'],
      ['Parallel lines', 'Lines on the same plane that never meet. Marked with arrows.'],
      ['Transversal', 'A line that intersects two lines at two different points. It makes 8 angles.'],
      ['Corresponding angles', 'Angles in the same position at the two crossings: 1 and 5, 2 and 6, 3 and 7, 4 and 8.'],
      ['l ∥ m: corresponding angles are ...', 'Equal. And if they are equal, the lines are parallel.'],
      ['Alternate angles', 'Between the lines, on opposite sides of the transversal: 3 and 5, 4 and 6. Equal when l ∥ m.'],
      ['Interior angles on the same side (l ∥ m)', 'They add up to 180°. Pairs: 3 and 6, 4 and 5.'],
      ['One angle at a crossing is 70°. The other three?', '110°, 70°, 110°'],
      ['How to test if two lines are parallel', 'Draw a transversal and compare a pair of corresponding angles. Equal means parallel.']
    ],
    words: [
      ['Adjacent angles', 'Angles that are next to each other, sharing a corner point and one arm.'],
      ['Alternate angles', 'A pair of angles between two lines, on opposite sides of the transversal. Equal when the lines are parallel.'],
      ['Corresponding angles', 'Angles in the same position at the two points where a transversal crosses two lines.'],
      ['Interior angles', 'The angles that lie between the two lines cut by a transversal.'],
      ['Intersecting lines', 'Lines that meet (cross) at a point.'],
      ['Linear pair', 'Two adjacent angles formed by intersecting lines that together make a straight angle (180°).'],
      ['Parallel lines', 'Lines on the same plane that never meet, however far they are extended.'],
      ['Perpendicular lines', 'Lines that intersect at right angles (90°).'],
      ['Plane', 'A flat surface, like a table top or a sheet of paper.'],
      ['Point of intersection', 'The single point where two lines cross.'],
      ['Proof', 'A justification by reasoning that shows a statement is always true.'],
      ['Right angle', 'An angle of exactly 90°.'],
      ['Set square', 'A triangle-shaped tool in the geometry box with one right angle, used to draw perpendicular and parallel lines.'],
      ['Straight angle', 'The angle of a straight line: 180°.'],
      ['Transversal', 'A line that intersects two other lines at two different points.'],
      ['Vertically opposite angles', 'The two angles that face each other where two lines cross. They are always equal.']
    ],
    mistakes: [
      'Wrong: "Angles next to each other at a crossing are equal." → Right: neighbours form a linear pair and add up to 180°. If one is 70°, its neighbour is 110°, not 70°.',
      'Wrong: "Corresponding angles are always equal." → Right: they are equal only when the two lines are parallel. If the lines are not parallel, they are never equal.',
      'Wrong: "Interior angles on the same side are equal." → Right: for parallel lines they add up to 180°. If one is 65°, the other is 115°.',
      'Wrong: "The lines look parallel, so they are parallel." → Right: check with a transversal. Corresponding angles of 72° and 74° mean the lines are not parallel.',
      'Wrong: "89° is close enough, so the lines are perpendicular." → Right: perpendicular means exactly 90°. With 89° the four angles are 89°, 91°, 89°, 91°.',
      'Wrong: "Vertically opposite angles add up to 180°." → Right: they are equal. Opposite 130° is 130°; the 50° angle is its neighbour.'
    ]
  };
})();
