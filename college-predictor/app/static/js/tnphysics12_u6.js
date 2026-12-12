/* Physics Studio (TN Class 12), Unit 6: Ray Optics (Volume 2). Data for tnphysics12_core.js.
   Figures are built by the small helpers below, with the geometry worked out in code, so every ray obeys the law it shows. */
(function () {
  'use strict';
  function fm(x, d) { var p = Math.pow(10, d == null ? 2 : d), v = Math.round(x * p) / p; if (v === 0) v = 0; return String(v).replace('-', '−'); }
  function sg(x, d) { return (x > 0 ? '+' : '') + fm(x, d); }
  var RAD = Math.PI / 180;
  function sind(a) { return Math.sin(a * RAD); }
  function cosd(a) { return Math.cos(a * RAD); }
  function asind(x) { return Math.asin(x) / RAD; }

  /* ------------------------------------------------------------ drawing helpers (brand palette) */
  var INK = '#0E1B3D', NAVY = '#0E3A8A', OR = '#FF6B0A', MUT = '#5A6278', OK = '#1F8B5C', RED = '#C23A3A', VIO = '#6B3FA0', GL = '#E6ECF7', WAT = '#DCEBF7';
  var F = 'font-family="Plus Jakarta Sans, sans-serif"';
  function r1(x) { return Math.round(x * 10) / 10; }
  function frame(w, h) { return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg" ' + F + ' font-size="12"><rect x="1" y="1" width="' + (w - 2) + '" height="' + (h - 2) + '" rx="12" fill="#FBF7EE" stroke="#E8DFC8"/>'; }
  function ln(x1, y1, x2, y2, c, w, dash) { return '<line x1="' + r1(x1) + '" y1="' + r1(y1) + '" x2="' + r1(x2) + '" y2="' + r1(y2) + '" stroke="' + (c || INK) + '" stroke-width="' + (w || 2) + '"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'; }
  function tx(x, y, s, o) { o = o || {}; return '<text x="' + r1(x) + '" y="' + r1(y) + '"' + (o.mid ? ' text-anchor="middle"' : o.end ? ' text-anchor="end"' : '') + (o.b ? ' font-weight="700"' : '') + (o.it ? ' font-style="italic"' : '') + ' fill="' + (o.c || INK) + '"' + (o.fs ? ' font-size="' + o.fs + '"' : '') + '>' + s + '</text>'; }
  function dir(a) { return [Math.cos(a * RAD), Math.sin(a * RAD)]; }              // SVG angle in degrees: 0 = right, 90 = down
  function ang(p, q) { return Math.atan2(q[1] - p[1], q[0] - p[0]) / RAD; }
  function at(p, a, L) { var d = dir(a); return [p[0] + d[0] * L, p[1] + d[1] * L]; }
  function head(x, y, a, c) { var p1 = at([x, y], a + 155, 9), p2 = at([x, y], a - 155, 9); return '<polygon points="' + r1(x) + ',' + r1(y) + ' ' + r1(p1[0]) + ',' + r1(p1[1]) + ' ' + r1(p2[0]) + ',' + r1(p2[1]) + '" fill="' + (c || OR) + '"/>'; }
  function ray(p, q, c, w) { var a = ang(p, q), m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], h = at(m, a, 5); return ln(p[0], p[1], q[0], q[1], c || OR, w || 2.4) + head(h[0], h[1], a, c || OR); }
  function seg(p, q, c, w, dash) { return ln(p[0], p[1], q[0], q[1], c, w, dash); }
  function arc(p, r, a1, a2, c) { var s = at(p, a1, r), e = at(p, a2, r); return '<path d="M ' + r1(s[0]) + ' ' + r1(s[1]) + ' A ' + r + ' ' + r + ' 0 ' + (a2 - a1 > 180 ? 1 : 0) + ' 1 ' + r1(e[0]) + ' ' + r1(e[1]) + '" fill="none" stroke="' + (c || OK) + '" stroke-width="1.8"/>'; }
  function albl(p, r, a1, a2, s, c) { var q = at(p, (a1 + a2) / 2, r); return tx(q[0], q[1] + 4, s, { mid: 1, b: 1, c: c || OK }); }
  function dot(p, c, r) { return '<circle cx="' + r1(p[0]) + '" cy="' + r1(p[1]) + '" r="' + (r || 3.5) + '" fill="' + (c || INK) + '"/>'; }
  function poly(pts, fill, stroke) { return '<polygon points="' + pts.map(function (q) { return r1(q[0]) + ',' + r1(q[1]); }).join(' ') + '" fill="' + (fill || GL) + '" stroke="' + (stroke || NAVY) + '" stroke-width="2"/>'; }
  function varrow(x, y0, y1, c, dash) { return ln(x, y0, x, y1, c, 3, dash) + head(x, y1, y1 < y0 ? -90 : 90, c); }
  function inter(p, a, q, b) {                         // where the line through p (angle a) meets the line through q (angle b)
    var d1 = dir(a), d2 = dir(b), den = d1[0] * d2[1] - d1[1] * d2[0], t = ((q[0] - p[0]) * d2[1] - (q[1] - p[1]) * d2[0]) / den;
    return [p[0] + d1[0] * t, p[1] + d1[1] * t];
  }
  function hatch(x1, x2, y, down) { var s = ''; for (var x = x1 + 6; x < x2; x += 12) s += ln(x, y, x - 7, y + (down ? 9 : -9), MUT, 1.2); return s; }
  function hatchV(x, y1, y2) { var s = ''; for (var y = y1 + 6; y < y2; y += 12) s += ln(x, y, x + 8, y - 7, MUT, 1.2); return s; }

  /* Reflection at a plane mirror: i = r and the deviation d = 180° − 2i = 2α */
  var FIG_REFL = (function () {
    var s = frame(540, 270), O = [215, 210], i = 35, A = at(O, -90 - i, 165), B = at(O, -90 + i, 165), X = at(O, 90 - i, 70);
    s += ln(30, 210, 385, 210, NAVY, 3) + hatch(30, 385, 210, true) + tx(36, 240, 'plane mirror', { c: NAVY, b: 1 });
    s += seg(O, [215, 40], MUT, 1.5, '6 4') + tx(221, 52, 'normal N', { c: MUT });
    s += ray(A, O) + ray(O, B) + seg(O, X, MUT, 1.5, '5 4');
    s += tx(A[0], A[1] - 8, 'incident ray', { mid: 1 }) + tx(B[0], B[1] - 8, 'reflected ray', { mid: 1 }) + tx(X[0] + 4, X[1] + 14, 'incident ray produced', { c: MUT, fs: 11 });
    s += arc(O, 44, -90 - i, -90) + albl(O, 58, -90 - i, -90, 'i') + arc(O, 44, -90, -90 + i) + albl(O, 58, -90, -90 + i, 'r');
    s += arc(O, 78, 180, 180 + 90 - i, OR) + albl(O, 92, 180, 270 - i, 'α', OR);
    s += arc(O, 30, -90 + i, 90 - i, RED) + tx(O[0] + 36, O[1] - 2, 'd', { b: 1, c: RED });
    s += dot(O) + tx(O[0] - 4, O[1] + 18, 'O', { b: 1, end: 1 });
    s += tx(398, 70, 'Laws of reflection:', { b: 1, c: NAVY }) + tx(398, 88, 'i = r; incident ray,', { fs: 11 }) + tx(398, 104, 'reflected ray and', { fs: 11 }) + tx(398, 120, 'normal are coplanar.', { fs: 11 });
    s += tx(398, 150, 'Deviation:', { b: 1, c: RED }) + tx(398, 168, 'd = 180° − 2i', { c: RED }) + tx(398, 186, 'd = 2α (α: glancing', { c: RED, fs: 11 }) + tx(398, 202, 'angle)', { c: RED, fs: 11 });
    return s + '</svg>';
  })();

  /* Concave mirror: object beyond C, image between C and F (the ray diagram used for the mirror equation) */
  function mirrorBody(s, xP, yA, H) {
    s += '<path d="M ' + (xP - 12) + ' ' + (yA - H) + ' Q ' + (xP + 12) + ' ' + yA + ' ' + (xP - 12) + ' ' + (yA + H) + '" fill="none" stroke="' + NAVY + '" stroke-width="3"/>';
    for (var y = yA - H + 8; y < yA + H; y += 14) { var t = (y - yA + H) / (2 * H), x = xP - 12 + 48 * t * (1 - t); s += ln(x + 2, y, x + 10, y - 7, MUT, 1.1); }
    return s;
  }
  var FIG_MIRROR = (function () {
    var s = frame(560, 300), y0 = 160, xP = 450, f = 80, u = -240, h = 56, v = 1 / (-1 / f - 1 / u), m = -v / u;
    var xF = xP - f, xC = xP - 2 * f, xA = xP + u, xI = xP + v, B = [xA, y0 - h], D = [xP, y0 - h], Bi = [xI, y0 - h * m], P = [xP, y0];
    s += ln(30, y0, 530, y0, MUT, 1.3) + tx(34, y0 - 6, 'principal axis', { c: MUT, fs: 11 });
    s = mirrorBody(s, xP, y0, 120);
    s += ray(B, D) + ray(D, [xF, y0]) + ray([xF, y0], Bi) + seg(Bi, at(Bi, ang(D, Bi), 50), OR, 2.4);
    s += ray(B, P, VIO) + ray(P, Bi, VIO) + seg(Bi, at(Bi, ang(P, Bi), 60), VIO, 2.4);
    s += seg(D, P, MUT, 1.3, '4 4');
    s += varrow(xA, y0, y0 - h, NAVY) + varrow(xI, y0, y0 - h * m, OK);
    s += tx(xA, y0 + 18, 'A', { mid: 1, b: 1 }) + tx(xA - 10, y0 - h - 4, 'B', { b: 1, end: 1 }) + tx(xI, y0 - 8, 'A′', { mid: 1, b: 1, c: OK }) + tx(xI + 8, y0 - h * m + 14, 'B′', { b: 1, c: OK });
    s += tx(D[0] + 10, D[1] + 4, 'D', { b: 1 }) + tx(xP + 14, y0 + 18, 'P', { b: 1 }) + dot([xF, y0]) + tx(xF, y0 + 18, 'F', { mid: 1, b: 1 }) + dot([xC, y0]) + tx(xC, y0 + 18, 'C', { mid: 1, b: 1 });
    s += tx(xA, 288, 'object AB beyond C', { mid: 1, c: NAVY, fs: 11 }) + tx(xI - 6, 250, 'image A′B′: real, inverted,', { mid: 1, c: OK, fs: 11 }) + tx(xI - 6, 265, 'diminished, between C and F', { mid: 1, c: OK, fs: 11 });
    s += tx(30, 28, 'Ray 1: parallel to the axis, reflects through F.', { c: OR, fs: 11 }) + tx(30, 44, 'Ray 2: hits the pole P, reflects with the axis as normal.', { c: VIO, fs: 11 });
    return s + '</svg>';
  })();

  /* f = R/2: a paraxial ray parallel to the axis reflects through F */
  var FIG_FR = (function () {
    var s = frame(520, 260), y0 = 160, xP = 430, R = 200, xC = xP - R, M = [xP - 4, y0 - 60], i = Math.atan2(60, R) / RAD, xF = M[0] - 60 / Math.tan(2 * i * RAD);
    s += ln(30, y0, 500, y0, MUT, 1.3);
    s = mirrorBody(s, xP, y0, 100);
    s += ray([60, M[1]], M) + ray(M, [xF, y0]) + seg([xC, y0], at([xC, y0], ang([xC, y0], M), 230), MUT, 1.5, '6 4');
    s += dot([xC, y0]) + dot([xF, y0]) + tx(xC, y0 + 18, 'C', { mid: 1, b: 1 }) + tx(xF, y0 + 18, 'F', { mid: 1, b: 1 }) + tx(xP + 12, y0 + 18, 'P', { b: 1 }) + tx(M[0] + 12, M[1] - 4, 'M', { b: 1 });
    s += arc([xC, y0], 60, -i, 0) + albl([xC, y0], 76, -i, 0, 'i') + arc([xF, y0], 34, -2 * i, 0, OR);
    s += albl([xF, y0], 50, -2 * i, 0, '2i', OR);
    s += tx(30, 30, 'CM is the normal at M: ∠CMF = i (reflection) and ∠MCP = i (alternate angles).', { fs: 11 }) + tx(30, 46, 'So the exterior angle ∠MFP = 2i. Paraxial: i = PM/PC, 2i = PM/PF, so PC = 2 PF.', { fs: 11 });
    s += tx(xC, y0 + 40, 'PC = R', { mid: 1, c: NAVY }) + tx(xF + 30, y0 + 40, 'PF = f', { c: NAVY });
    return s + '</svg>';
  })();

  /* Fizeau's toothed wheel */
  var FIG_FIZ = (function () {
    var s = frame(560, 250), y = 130, G = [170, y], k;
    s += '<circle cx="170" cy="40" r="14" fill="#FFE9A8" stroke="' + OR + '" stroke-width="2"/>' + tx(192, 44, 'S (source)', { b: 1 });
    s += ray([170, 56], [170, y - 4]);
    s += ln(150, y - 20, 190, y + 20, NAVY, 4) + tx(150, y + 40, 'G: glass plate at 45°', { c: NAVY, fs: 11, mid: 1 });
    s += ray(G, [258, y]) + ln(282, y, 498, y, OR, 2.4) + head(380, y, 0, OR);
    s += ln(498, y + 12, 282, y + 12, OR, 1.6, '5 4') + head(360, y + 12, 180, OR) + ln(258, y + 12, G[0], y + 12, OR, 1.6, '5 4');
    for (k = 0; k < 6; k++) s += '<rect x="262" y="' + (y - 70 + k * 28) + '" width="16" height="12" fill="' + INK + '"/>';   // the beam at y and the return at y + 12 both pass one gap
    s += ln(270, y - 80, 270, y + 82, INK, 1.5) + tx(270, 228, 'toothed wheel: N teeth, N cuts', { mid: 1, b: 1, fs: 11 }) + tx(270, 244, 'turns at angular speed ω', { mid: 1, fs: 11 });
    s += ln(500, y - 45, 500, y + 45, NAVY, 4) + hatchV(500, y - 45, y + 45) + tx(510, y - 50, 'M', { b: 1, c: NAVY });
    s += ln(290, 70, 496, 70, MUT, 1.2) + head(290, 70, 180, MUT) + head(496, 70, 0, MUT) + tx(393, 64, 'd (about 8 km)', { mid: 1, c: MUT });
    s += ln(G[0], y + 12, 70, y + 12, OR, 1.6, '5 4') + head(110, y + 12, 180, OR);
    s += '<ellipse cx="52" cy="' + (y + 12) + '" rx="14" ry="9" fill="#fff" stroke="' + INK + '" stroke-width="2"/><circle cx="48" cy="' + (y + 12) + '" r="4" fill="' + INK + '"/>' + tx(52, y + 40, 'E (eye)', { mid: 1, b: 1 });
    s += tx(380, 160, 'light returns from M', { mid: 1, c: OR, fs: 11 }) + tx(380, 176, 'in time t = 2d/v', { mid: 1, c: OR, fs: 11 });
    return s + '</svg>';
  })();

  /* Apparent depth: the bottom of a water tank seen from above looks raised */
  var FIG_DEPTH = (function () {
    var s = frame(540, 300), yS = 100, O = [200, 272], D = [200, yS], B = [282, yS], ia = ang(O, B), i = 90 + ia, r = asind(1.33 * sind(i)), I = [200, yS + (B[0] - 200) / Math.tan(r * RAD)];
    s += '<rect x="20" y="' + yS + '" width="500" height="186" fill="' + WAT + '"/>' + ln(20, yS, 520, yS, NAVY, 2);
    s += tx(380, yS - 10, 'air (n₂ = 1)', { c: NAVY, b: 1 }) + tx(330, yS + 20, 'water (n₁ = n)', { c: NAVY, b: 1 });
    s += seg(O, [200, 30], MUT, 1.3, '6 4') + seg([B[0], yS + 80], [B[0], 30], MUT, 1.3, '4 4');
    var E = at(B, -90 + r, 78);
    s += ray(O, B) + ray(B, E) + seg(B, I, OR, 1.6, '5 4');
    s += '<ellipse cx="' + r1(E[0] + 10) + '" cy="' + r1(E[1] - 6) + '" rx="13" ry="8" fill="#fff" stroke="' + INK + '" stroke-width="2"/>' + tx(E[0] + 28, E[1] - 2, 'eye', { b: 1 });
    s += arc(B, 40, 90, 90 + i, OK) + albl(B, 54, 90, 90 + i, 'i') + arc(B, 40, -90, -90 + r, OK) + albl(B, 54, -90, -90 + r, 'r');
    s += dot(O, NAVY, 4) + dot(I, OK, 4) + dot(D) + dot(B);
    s += tx(O[0] - 8, O[1] + 4, 'O (object)', { end: 1, b: 1, c: NAVY }) + tx(I[0] - 8, I[1] + 4, 'I (image)', { end: 1, b: 1, c: OK }) + tx(D[0] - 8, D[1] - 6, 'D', { end: 1, b: 1 }) + tx(B[0] + 6, B[1] - 6, 'B', { b: 1 });
    s += ln(90, yS, 90, O[1], NAVY, 1.2) + head(90, O[1], 90, NAVY) + tx(84, 190, 'real depth', { end: 1, c: NAVY, fs: 11 }) + tx(84, 205, 'd = DO', { end: 1, c: NAVY, fs: 11 });
    s += ln(160, yS, 160, I[1], OK, 1.2) + head(160, I[1], 90, OK) + tx(154, yS + 60, 'd′ = DI', { end: 1, c: OK, fs: 11 });
    s += tx(330, 250, 'd′ = d / n', { b: 1, c: OK, fs: 14 }) + tx(330, 268, 'for near-normal viewing', { c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  /* Snell's window: light from a point at depth d leaves the water only through a circle of radius R */
  function sub(a, b) { return a + '<tspan font-size="9" dy="3">' + b + '</tspan>'; }
  var FIG_WIN = (function () {
    var s = frame(540, 280), yS = 80, A = [270, 240], d = A[1] - yS, ic = asind(3 / 4), R = d * Math.tan(ic * RAD), B = [A[0] + R, yS], B2 = [A[0] - R, yS];
    var Q1 = [A[0] + 50, yS], a1 = ang(A, Q1) + 90, o1 = asind(4 / 3 * sind(a1)), Q2 = [B[0] + 45, yS], t2 = ang(A, Q2);
    s += '<rect x="30" y="' + yS + '" width="480" height="190" fill="' + WAT + '"/>' + ln(30, yS, 510, yS, NAVY, 2) + tx(40, yS - 10, 'air', { b: 1, c: NAVY }) + tx(40, yS + 20, 'water (n)', { b: 1, c: NAVY });
    s += ray(A, B) + ray(A, B2) + ray(B, [B[0] + 70, yS - 2], OR, 1.6) + ray(B2, [B2[0] - 70, yS - 2], OR, 1.6);
    s += ray(A, Q1, NAVY, 1.6) + ray(Q1, at(Q1, -90 + o1, 60), NAVY, 1.6);
    s += ray(A, Q2, RED, 1.6) + ray(Q2, at(Q2, -t2, 45), RED, 1.6);
    s += seg([A[0], yS], A, MUT, 1.3, '5 4') + seg([B[0], yS], [B[0], yS + 70], MUT, 1.3, '4 4');
    s += arc(B, 36, 90, 90 + ic) + albl(B, 52, 90, 90 + ic, sub('i', 'c'));
    s += ln(A[0], yS - 18, B[0], yS - 18, OK, 1.4) + head(B[0], yS - 18, 0, OK) + head(A[0], yS - 18, 180, OK) + tx((A[0] + B[0]) / 2, yS - 24, 'R', { mid: 1, b: 1, c: OK });
    s += tx(A[0] - 8, 200, 'd', { end: 1, b: 1, c: NAVY }) + dot(A, OR, 5) + tx(A[0], A[1] + 20, 'A (point source)', { mid: 1, b: 1 }) + tx(B[0] + 4, yS + 16, 'B', { b: 1 }) + tx(A[0] - 6, yS + 16, 'C', { b: 1, end: 1 });
    s += tx(352, 200, 'Beyond B the rays meet the', { fs: 11, c: RED }) + tx(352, 216, 'surface at more than the critical', { fs: 11, c: RED }) + tx(352, 232, 'angle: total internal reflection.', { fs: 11, c: RED });
    s += tx(40, 140, 'Bright circle of', { fs: 11, c: OR }) + tx(40, 156, 'radius R: the', { fs: 11, c: OR }) + tx(40, 172, '“Snell’s window”', { fs: 11, c: OR });
    return s + '</svg>';
  })();

  /* Optical fibre: acceptance angle */
  var FIG_FIBRE = (function () {
    var s = frame(560, 260), y1 = 80, y2 = 180, yc = 130, hh = 50, xA = 130, n1 = 1.5, n2 = 1.3, ic = asind(n2 / n1), ra = 90 - ic, ia = asind(n1 * sind(ra)), k, A = [xA, yc], P = A, up = true, Q;
    s += '<rect x="' + xA + '" y="56" width="410" height="24" fill="#F3E3CC"/><rect x="' + xA + '" y="180" width="410" height="24" fill="#F3E3CC"/><rect x="' + xA + '" y="80" width="410" height="100" fill="' + GL + '"/>';
    s += ln(xA, 56, xA, 204, NAVY, 2) + ln(xA, y1, 540, y1, NAVY, 1.4) + ln(xA, y2, 540, y2, NAVY, 1.4);
    s += tx(536, 72, 'cladding (n₂)', { end: 1, c: '#8A5A1E', b: 1, fs: 11 }) + tx(536, 196, 'cladding (n₂)', { end: 1, c: '#8A5A1E', b: 1, fs: 11 }) + tx(536, 98, 'core (n₁)', { end: 1, c: NAVY, b: 1, fs: 11 });
    s += seg([40, yc], [540, yc], MUT, 1.2, '6 4') + tx(30, 248, 'outside medium (n₃)', { c: MUT, b: 1, fs: 11 });
    var S0 = at(A, 180 - ia, 95);
    s += ray(S0, A);
    for (k = 0; k < 4; k++) { Q = [P[0] + hh / Math.tan(ra * RAD) * (k ? 2 : 1), up ? y1 : y2]; if (Q[0] > 540) break; s += ray(P, Q); P = Q; up = !up; }
    s += ray(P, at(P, up ? -ra : ra, (540 - P[0]) / Math.cos(ra * RAD)));
    var B = [xA + hh / Math.tan(ra * RAD), y1];
    s += seg(B, [B[0], y2 + 16], MUT, 1.2, '4 4');
    s += arc(A, 34, 180 - ia, 180) + albl(A, 48, 180 - ia, 180, sub('i', 'a'));
    s += arc(A, 26, -ra, 0) + albl(A, 38, -ra, 0, sub('r', 'a'));
    s += arc(B, 22, 90, 180 - ra) + albl(B, 38, 90, 180 - ra, sub('i', 'c'));
    s += dot(A) + dot(B) + tx(xA - 6, yc - 8, 'A', { b: 1, end: 1 }) + tx(B[0] + 4, y1 - 6, 'B', { b: 1 });
    s += tx(30, 30, 'A ray entering at the acceptance angle meets the core-cladding boundary', { fs: 11 }) + tx(30, 46, 'exactly at the critical angle. Steeper rays inside escape into the cladding.', { fs: 11 });
    return s + '</svg>';
  })();

  /* Glass slab: lateral displacement L */
  var FIG_SLAB = (function () {
    var s = frame(540, 300), ya = 110, yb = 210, t = yb - ya, i = 50, n = 1.5, r = asind(sind(i) / n), B = [190, ya], C = [190 + t * Math.tan(r * RAD), yb], Fp = [190, yb];
    var Ain = at(B, 90 - i + 180, 120), Out = at(C, 90 - i, 60), U = at(B, 90 - i, 185);
    var dv = dir(90 - i), w = (C[0] - B[0]) * dv[0] + (C[1] - B[1]) * dv[1], E = [B[0] + dv[0] * w, B[1] + dv[1] * w];
    s += '<rect x="50" y="' + ya + '" width="440" height="' + t + '" fill="' + GL + '" stroke="' + NAVY + '" stroke-width="2"/>' + tx(460, ya + 20, 'glass (n)', { end: 1, b: 1, c: NAVY });
    s += seg([190, ya - 80], [190, yb + 40], MUT, 1.3, '6 4') + seg([C[0], yb - 30], [C[0], yb + 60], MUT, 1.3, '4 4');
    s += ray(Ain, B) + ray(B, C) + ray(C, Out) + seg(B, U, MUT, 1.4, '6 4');
    s += seg(C, E, RED, 2.2) + tx((C[0] + E[0]) / 2 + 10, (C[1] + E[1]) / 2 + 4, 'L', { b: 1, c: RED, fs: 14 });
    s += arc(B, 40, 270 - i, 270) + albl(B, 54, 270 - i, 270, 'i') + arc(B, 40, 90 - r, 90) + albl(B, 54, 90 - r, 90, 'r');
    s += arc(C, 34, 90 - i, 90) + albl(C, 48, 90 - i, 90, 'i');
    s += dot(B) + dot(C) + dot(Fp) + dot(E, RED) + tx(B[0] - 8, B[1] - 8, 'B', { b: 1, end: 1 }) + tx(C[0] + 8, C[1] - 6, 'C', { b: 1 }) + tx(Fp[0] - 8, Fp[1] + 16, 'F', { b: 1, end: 1 }) + tx(E[0] + 8, E[1] + 4, 'E', { b: 1, c: RED });
    s += ln(70, ya, 70, yb, NAVY, 1.3) + head(70, ya, -90, NAVY) + head(70, yb, 90, NAVY) + tx(78, 165, 't', { b: 1, c: NAVY, fs: 14 });
    s += tx(300, 270, 'emergent ray ∥ incident ray, shifted sideways by L', { mid: 1, c: OR, fs: 11 }) + tx(300, 286, 'dashed: path the ray would take without the slab', { mid: 1, c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  /* Refraction at a single convex spherical surface */
  var FIG_SPH = (function () {
    var s = frame(560, 280), y0 = 170, C = [380, y0], R = 120, P = [C[0] - R, y0], hN = 60, N = [C[0] - Math.sqrt(R * R - hN * hN), y0 - hN], O = [96, y0], I = [520, y0];
    var a = -ang(O, N), b = ang(C, N) + 180, g = ang(I, N) + 180, aOut = ang(C, N), aIn = ang(N, O), aRef = ang(N, I), aNC = ang(N, C);
    s += '<path d="M ' + r1(at(C, 180 - 48, R)[0]) + ' ' + r1(at(C, 180 - 48, R)[1]) + ' A ' + R + ' ' + R + ' 0 0 1 ' + r1(at(C, 180 + 48, R)[0]) + ' ' + r1(at(C, 180 + 48, R)[1]) + ' L 540 ' + r1(at(C, 180 + 48, R)[1]) + ' L 540 ' + r1(at(C, 180 - 48, R)[1]) + ' Z" fill="' + GL + '" stroke="none"/>';
    s += '<path d="M ' + r1(at(C, 180 - 48, R)[0]) + ' ' + r1(at(C, 180 - 48, R)[1]) + ' A ' + R + ' ' + R + ' 0 0 1 ' + r1(at(C, 180 + 48, R)[0]) + ' ' + r1(at(C, 180 + 48, R)[1]) + '" fill="none" stroke="' + NAVY + '" stroke-width="3"/>';
    s += ln(30, y0, 545, y0, MUT, 1.3);
    s += ray(O, N) + ray(N, I) + seg(C, at(N, aOut, 60), MUT, 1.4, '6 4') + seg(N, at(N, aIn + 180, 70), MUT, 1.2, '3 4');
    s += arc(O, 46, -a, 0) + albl(O, 60, -a, 0, 'α') + arc(C, 34, 180, 180 + b) + albl(C, 48, 180, 180 + b, 'β') + arc(I, 54, 180, 180 + g) + albl(I, 68, 180, 180 + g, 'γ');
    s += arc(N, 30, aIn, aOut + 360) + albl(N, 44, aIn, aOut + 360, 'i') + arc(N, 40, aRef, aNC) + albl(N, 54, aRef, aNC, 'r');
    s += dot(O, NAVY, 4) + dot(I, OK, 4) + dot(C) + dot(P) + dot(N);
    s += tx(O[0], y0 + 20, 'O', { mid: 1, b: 1, c: NAVY }) + tx(I[0], y0 + 20, 'I', { mid: 1, b: 1, c: OK }) + tx(C[0], y0 + 20, 'C', { mid: 1, b: 1 }) + tx(P[0] - 6, y0 + 20, 'P', { end: 1, b: 1 }) + tx(N[0] - 4, N[1] - 10, 'N', { end: 1, b: 1 });
    s += tx(60, 40, 'medium 1 (n₁)', { b: 1, c: NAVY }) + tx(420, 40, 'medium 2 (n₂)', { b: 1, c: NAVY }) + tx(60, 252, 'PO = −u,  PI = +v,  PC = +R', { c: NAVY }) + tx(330, 252, 'paraxial: N close to P', { c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  /* Thin convex lens: image of an object beyond 2F */
  function lensBody(x, y0, H, conv) {
    if (conv) return '<path d="M ' + x + ' ' + (y0 - H) + ' Q ' + (x + 18) + ' ' + y0 + ' ' + x + ' ' + (y0 + H) + ' Q ' + (x - 18) + ' ' + y0 + ' ' + x + ' ' + (y0 - H) + ' Z" fill="' + GL + '" stroke="' + NAVY + '" stroke-width="2"/>';
    return '<path d="M ' + (x - 10) + ' ' + (y0 - H) + ' L ' + (x + 10) + ' ' + (y0 - H) + ' Q ' + (x + 2) + ' ' + y0 + ' ' + (x + 10) + ' ' + (y0 + H) + ' L ' + (x - 10) + ' ' + (y0 + H) + ' Q ' + (x - 2) + ' ' + y0 + ' ' + (x - 10) + ' ' + (y0 - H) + ' Z" fill="' + GL + '" stroke="' + NAVY + '" stroke-width="2"/>';
  }
  var FIG_LENS = (function () {
    var s = frame(560, 290), y0 = 150, xP = 290, f = 70, u = -175, h = 50, v = 1 / (1 / f + 1 / u), m = v / u, Ot = [xP + u, y0 - h], It = [xP + v, y0 - h * m], T = [xP, y0 - h];
    s += ln(20, y0, 540, y0, MUT, 1.3) + lensBody(xP, y0, 100, 1);
    s += ray(Ot, T) + ray(T, [xP + f, y0]) + ray([xP + f, y0], It) + seg(It, at(It, ang(T, It), 40), OR, 2.4);
    s += ray(Ot, [xP, y0], VIO) + ray([xP, y0], It, VIO) + seg(It, at(It, ang([xP, y0], It), 40), VIO, 2.4);
    s += varrow(xP + u, y0, y0 - h, NAVY) + varrow(xP + v, y0, y0 - h * m, OK);
    [[-2, '2F₁'], [-1, 'F₁'], [1, 'F₂'], [2, '2F₂']].forEach(function (k) { s += dot([xP + k[0] * f, y0]) + tx(xP + k[0] * f, y0 + 18, k[1], { mid: 1, b: 1, fs: 11 }); });
    s += tx(xP - 12, y0 + 18, 'P', { b: 1, end: 1 }) + tx(xP + u, y0 + 34, 'O', { mid: 1, b: 1, c: NAVY }) + tx(xP + u - 8, y0 - h - 4, 'O′', { end: 1, b: 1, c: NAVY }) + tx(xP + v, y0 - 8, 'I', { mid: 1, b: 1, c: OK }) + tx(xP + v + 8, y0 - h * m + 14, 'I′', { b: 1, c: OK });
    s += tx(xP + u - 12, y0 - 18, 'h', { end: 1, c: NAVY }) + tx(xP + v - 8, y0 + 26, 'h′', { c: OK, end: 1 });
    s += ln(xP + u, 262, xP, 262, NAVY, 1.2) + head(xP + u, 262, 180, NAVY) + tx(xP + u / 2, 256, 'u (negative)', { mid: 1, c: NAVY, fs: 11 });
    s += ln(xP, 262, xP + v, 262, OK, 1.2) + head(xP + v, 262, 0, OK) + tx(xP + v / 2, 256, 'v (positive)', { mid: 1, c: OK, fs: 11 });
    s += tx(20, 26, 'ΔPOO′ and ΔPII′ are similar: II′/OO′ = PI/PO, so m = h′/h = v/u.', { fs: 11 });
    return s + '</svg>';
  })();

  /* Two thin lenses in contact */
  var FIG_CONTACT = (function () {
    var s = frame(560, 250), y0 = 140, xP = 230, f1 = 60, f2 = 100, u = -100, v1 = 1 / (1 / f1 + 1 / u), v = 1 / (1 / v1 + 1 / f2), T = [xP, y0 - 55];
    s += ln(30, y0, 540, y0, MUT, 1.3) + lensBody(xP - 9, y0, 70, 1) + lensBody(xP + 9, y0, 70, 1);
    s += ray([xP + u, y0], T) + ray(T, [xP + v, y0]) + seg(T, [xP + v1, y0], OR, 1.4, '5 4') + seg([xP + v, y0], at([xP + v, y0], ang(T, [xP + v, y0]), 50), OR, 2.4);
    s += dot([xP + u, y0], NAVY, 4) + dot([xP + v1, y0], MUT, 4) + dot([xP + v, y0], OK, 4);
    s += tx(xP + u, y0 + 20, 'O', { mid: 1, b: 1, c: NAVY }) + tx(xP + v1, y0 + 20, 'I′', { mid: 1, b: 1, c: MUT }) + tx(xP + v, y0 + 20, 'I', { mid: 1, b: 1, c: OK });
    s += tx(xP - 14, y0 - 78, 'lens 1 (f₁)', { end: 1, b: 1, c: NAVY }) + tx(xP + 14, y0 - 78, 'lens 2 (f₂)', { b: 1, c: NAVY }) + tx(xP + 4, y0 + 20, 'P', { b: 1 });
    s += tx(xP + v1, y0 + 38, 'image by lens 1 alone', { mid: 1, c: MUT, fs: 11 }) + tx(xP + v1, y0 + 52, '(object for lens 2)', { mid: 1, c: MUT, fs: 11 });
    s += tx(30, 222, '1/v′ − 1/u = 1/f₁ and 1/v − 1/v′ = 1/f₂ give 1/v − 1/u = 1/f₁ + 1/f₂', { fs: 11 }) + tx(30, 238, 'so the pair acts as one lens: 1/f = 1/f₁ + 1/f₂, P = P₁ + P₂', { fs: 11, b: 1, c: OK });
    return s + '</svg>';
  })();

  /* Prism: path of a ray, angle of deviation */
  function prismRay(n, A, i1, apex, hgt, frac) {    // apex point, height of the triangle, fraction down face AB where the ray enters
    var half = A / 2, Bp = at(apex, 90 + half, hgt / cosd(half)), Cp = at(apex, 90 - half, hgt / cosd(half));
    var Q = [apex[0] + (Bp[0] - apex[0]) * frac, apex[1] + (Bp[1] - apex[1]) * frac];
    var nQ = 180 + half, r1a = asind(sind(i1) / n), r2 = A - r1a, e = asind(n * sind(r2));
    var inAng = (nQ - 180) - i1 + 0, refr = (nQ - 180) - r1a, R = inter(Q, refr, apex, 90 - half), outN = -half, em = outN + e;
    return { B: Bp, C: Cp, Q: Q, R: R, inAng: inAng, refr: refr, em: em, r1: r1a, r2: r2, i2: e, d: i1 + e - A, nQ: nQ, outN: outN };
  }
  var FIG_PRISM = (function () {
    var s = frame(540, 340), apex = [260, 40], A = 60, n = 1.5, i1 = 50, p = prismRay(n, A, i1, apex, 230, 0.5), Q = p.Q, R = p.R, S0 = at(Q, p.inAng + 180, 150), E = at(R, p.em, 150);
    var N = inter(Q, p.nQ - 180, R, p.outN + 180), M = inter(Q, p.inAng, R, p.em);
    s += poly([apex, p.B, p.C]);
    s += seg(at(Q, p.nQ, 60), N, MUT, 1.3, '6 4') + seg(at(R, p.outN, 60), N, MUT, 1.3, '6 4');
    s += ray(S0, Q) + ray(Q, R) + ray(R, E) + seg(Q, M, MUT, 1.3, '4 4') + seg(R, M, MUT, 1.3, '4 4');
    s += arc(Q, 34, p.inAng + 180, p.nQ) + albl(Q, 48, p.inAng + 180, p.nQ, sub('i', '1')) + arc(Q, 40, p.refr, p.nQ - 180) + albl(Q, 54, p.refr, p.nQ - 180, sub('r', '1'));
    s += arc(R, 40, p.outN + 180, p.refr + 180) + albl(R, 54, p.outN + 180, p.refr + 180, sub('r', '2')) + arc(R, 34, p.outN, p.em) + albl(R, 48, p.outN, p.em, sub('i', '2'));
    s += arc(M, 40, p.inAng, p.em, RED) + albl(M, 54, p.inAng, p.em, 'd', RED);
    s += dot(Q) + dot(R) + dot(N) + dot(M, RED);
    s += tx(apex[0], apex[1] - 8, 'A', { mid: 1, b: 1 }) + tx(p.B[0] - 6, p.B[1] + 14, 'B', { end: 1, b: 1 }) + tx(p.C[0] + 6, p.C[1] + 14, 'C', { b: 1 });
    s += tx(Q[0] - 8, Q[1] - 6, 'Q', { end: 1, b: 1 }) + tx(R[0] + 8, R[1] - 6, 'R', { b: 1 }) + tx(N[0], N[1] + 18, 'N', { mid: 1, b: 1 }) + tx(M[0], M[1] - 10, 'M', { mid: 1, b: 1, c: RED });
    s += tx(20, 312, 'r₁ + r₂ = A and d = i₁ + i₂ − A', { b: 1, c: NAVY }) + tx(20, 328, 'Here n = 1.5, A = 60°, i₁ = 50°: i₂ ≈ ' + fm(p.i2, 1) + '°, d ≈ ' + fm(p.d, 1) + '°', { fs: 11, c: MUT });
    return s + '</svg>';
  })();

  /* Dispersion by a prism: violet is deviated more than red */
  var FIG_DISP = (function () {
    var s = frame(540, 280), apex = [190, 30], A = 60, i1 = 50, pr = prismRay(1.50, A, i1, apex, 175, 0.5), pv = prismRay(1.58, A, i1, apex, 175, 0.5), Q = pr.Q, S0 = at(Q, pr.inAng + 180, 120);
    s += poly([apex, pr.B, pr.C]);
    s += ray(S0, Q, INK, 3) + tx(S0[0], S0[1] + 22, 'white light', { b: 1 });
    s += seg(Q, pr.R, RED, 1.6) + seg(Q, pv.R, VIO, 1.6) + ray(pr.R, at(pr.R, pr.em, 170), RED, 2.4) + ray(pv.R, at(pv.R, pv.em, 170), VIO, 2.4);
    var Er = at(pr.R, pr.em, 170), Ev = at(pv.R, pv.em, 170);
    s += tx(Er[0] + 6, Er[1] + 4, 'red: least deviated', { b: 1, c: RED, fs: 11 }) + tx(Ev[0] + 6, Ev[1] + 4, 'violet: most deviated', { b: 1, c: VIO, fs: 11 });
    s += tx(20, 236, 'n is largest for violet and smallest for red, so violet bends most.', { fs: 11 }) + tx(20, 252, 'Angular dispersion δᵥ − δᵣ; dispersive power ω = (nᵥ − nᵣ)/(n − 1).', { fs: 11, b: 1, c: NAVY }) + tx(20, 268, '(Spread exaggerated here so you can see it.)', { fs: 11, c: MUT });
    return s + '</svg>';
  })();

  window.TP12 = {
    id: 'u6', name: 'TN Class 12 Physics',
    lead: 'Unit 6 treats light as <b>rays</b> that travel in straight lines and change direction only at a surface. It runs from <b>reflection</b> at plane and spherical mirrors, through the <b>speed of light</b>, <b>refraction</b>, <b>total internal reflection</b> and its uses, to <b>lenses</b>, the <b>prism</b>, <b>dispersion</b> and <b>scattering</b>. Almost every result comes from one law (reflection or Snell’s law) plus the Cartesian sign convention, so learn the convention first and draw the figure before every derivation. This is the longest unit in Volume 2 and one of the richest for 5-mark derivations.',
    path: [
      ['Mirrors and the sign convention', 'Learn the laws of reflection, deviation d = 180° − 2i, plane mirror images, f = R/2 and the Cartesian sign convention. Derive the mirror equation and magnification, then check cases on the optics bench.'],
      ['Speed of light and refraction', 'Learn Fizeau’s method, n = c/v and optical path, then Snell’s law, relative refractive index and apparent depth. Work the reflection and refraction calculator.'],
      ['Total internal reflection', 'Learn the two conditions and sin i<sub>c</sub> = 1/n, then each application: diamond, mirage and looming, prisms, Snell’s window and the optical fibre with its acceptance angle.'],
      ['Slab, spherical surface and lenses', 'Derive the lateral shift of a slab, refraction at one spherical surface, the lens maker’s formula, the lens equation and magnification. Practise with the mirror and lens calculator.'],
      ['Power, combinations and the prism', 'Learn P = 1/f, lenses in contact and the silvered lens. Then derive d = i₁ + i₂ − A and the prism formula, and move the sliders in the deviation graph lab.'],
      ['Dispersion, scattering and revision', 'Learn dispersive power and the small-angle prism, then Rayleigh scattering with its three sky examples. Finish with every practice question and the memory cards.']
    ],
    cold: [
      ['$\\frac{1}{v}+\\frac{1}{u}=\\frac{1}{f}$', 'Mirror equation, with $m=-\\frac{v}{u}$ and $f=\\frac{R}{2}$. Concave mirror: f negative; convex mirror: f positive.'],
      ['$n_1\\sin i=n_2\\sin r$', 'Snell’s law. Refractive index $n=\\frac{c}{v}$; apparent depth $d^{\\prime}=\\frac{d}{n}$; optical path $nd$.'],
      ['$\\sin i_c=\\frac{1}{n}$', 'Critical angle for light going from a medium of index n into air. TIR needs denser to rarer and i greater than i<sub>c</sub>.'],
      ['$\\frac{1}{f}=(n-1)\\left(\\frac{1}{R_1}-\\frac{1}{R_2}\\right)$', 'Lens maker’s formula, with the lens equation $\\frac{1}{v}-\\frac{1}{u}=\\frac{1}{f}$ and $m=\\frac{v}{u}$.'],
      ['$n=\\frac{\\sin\\frac{A+D}{2}}{\\sin\\frac{A}{2}}$', 'Refractive index of a prism from its angle A and the angle of minimum deviation D. In general $d=i_1+i_2-A$ and $r_1+r_2=A$.'],
      ['$I\\propto\\frac{1}{\\lambda^4}$', 'Rayleigh scattering by particles much smaller than the wavelength: blue sky, red sun at sunrise and sunset. Big drops scatter all colours alike: white clouds.']
    ],
    topics: [
      {
        id: 'refl', icon: '🪞', name: 'Reflection and plane mirrors', sec: '6.1, 6.1.1 to 6.1.5',
        idea: '<p>In <b>ray optics</b> (geometrical optics) light is pictured as <b>rays</b>: straight lines that show the direction in which light energy travels. A bundle of rays is a <b>beam</b>. The ray picture works when the objects and openings are much larger than the wavelength of light.</p>' +
          '<p><b>Laws of reflection</b>: (1) the angle of incidence equals the angle of reflection, i = r, both measured from the <b>normal</b>; (2) the incident ray, the reflected ray and the normal all lie in the same plane. The angle between the incident ray produced forward and the reflected ray is the <b>angle of deviation</b>: <b>d = 180° − 2i</b>. In terms of the glancing angle α (measured from the mirror surface, α = 90° − i), d = 2α.</p>' +
          '<p>If a plane mirror is <b>rotated through θ</b> while the incident ray stays fixed, the reflected ray turns through <b>2θ</b>. This is why mirrors are used to magnify small rotations in instruments.</p>' +
          '<p>The image in a <b>plane mirror</b> is virtual, erect, of the same size, laterally inverted (left and right swapped), and as far behind the mirror as the object is in front. A full-length view of a person needs a mirror only <b>half their height</b>, whatever the distance. Two plane mirrors inclined at an angle θ form several images (Table 6.1 of the book): when 360°/θ is even, the number is 360°/θ − 1; when it is odd, it is 360°/θ − 1 for an object placed symmetrically and 360°/θ for an object placed unsymmetrically.</p>',
        fig: FIG_REFL,
        cap: 'Reflection at a plane mirror. The normal bisects the angle between the incident and reflected rays (i = r). The deviation d is the angle between the incident ray produced and the reflected ray.',
        f: [
          ['Laws of reflection', 'i = r, measured from the normal; incident ray, reflected ray and normal are coplanar'],
          ['Angle of deviation', '$d=180^{\\circ}-2i$'],
          ['Glancing angle', '$\\alpha=90^{\\circ}-i$, so $d=2\\alpha$'],
          ['Rotating mirror', 'mirror turned by θ, reflected ray turns by 2θ (incident ray fixed)'],
          ['Plane mirror image', 'virtual, erect, same size, laterally inverted; image distance = object distance'],
          ['Inclined mirrors', '$n=\\frac{360^{\\circ}}{\\theta}-1$ if 360°/θ is even (or odd with a symmetric object); $n=\\frac{360^{\\circ}}{\\theta}$ if odd with an unsymmetric object'],
          ['Full-length mirror', 'least length = half the height of the person']
        ],
        der: [
          { h: 'Angle of deviation produced by reflection', steps: [
            'Let a ray AO strike a plane mirror at O at an angle of incidence i, with ON the normal. It is reflected along OB at an angle r, and by the law of reflection r = i.',
            'Produce the incident ray AO beyond O. The angle between this produced ray and the reflected ray OB is the angle of deviation d.',
            'The produced ray, the normal and the reflected ray together turn through a straight angle at O: d + i + r = 180°.',
            'With r = i, this gives d = 180° − 2i.',
            'The glancing angle (between the incident ray and the mirror) is α = 90° − i, so i = 90° − α and d = 180° − 2(90° − α) = 2α.'
          ], res: '$d=180^{\\circ}-2i=2\\alpha$' },
          { h: 'Rotating a plane mirror through θ turns the reflected ray through 2θ', steps: [
            'Keep the incident ray fixed. With angle of incidence i, the reflected ray makes an angle i + r = 2i with the incident ray.',
            'Rotate the mirror through θ. The normal is perpendicular to the mirror, so it also rotates through θ, and the new angle of incidence is i + θ.',
            'The new reflected ray makes an angle 2(i + θ) with the same incident ray.',
            'The reflected ray has therefore turned through 2(i + θ) − 2i = 2θ.'
          ], res: 'Mirror turned through θ: reflected ray turned through 2θ.' },
          { h: 'Image in a plane mirror is as far behind the mirror as the object is in front', steps: [
            'Let a point object A be in front of the mirror. The ray AD falls normally at D and reflects back on itself. Another ray AB strikes the mirror at B with angle of incidence i and reflects with angle r = i.',
            'Produce the reflected ray backwards. It meets AD produced behind the mirror at A′, the virtual image.',
            'The normal at B is parallel to AD, so ∠BAD = i (alternate angles) and ∠BA′D = r (corresponding angles).',
            'Triangles ABD and A′BD have the common side BD, right angles at D, and ∠BAD = ∠BA′D because i = r. So they are congruent.',
            'Hence AD = A′D: the image is as far behind the mirror as the object is in front of it.'
          ], res: 'Object distance = image distance for a plane mirror.' }
        ],
        ex: [
          ['A ray of light falls on a plane mirror at an angle of incidence of 35°. Find the angle of deviation and the glancing angle.', '<p>d = 180° − 2i = 180° − 2 × 35° = <b>110°</b>.</p><p>Glancing angle α = 90° − 35° = <b>55°</b>; check: d = 2α = 2 × 55° = 110°.</p>'],
          ['A ray falls on a plane mirror at 25°. The mirror is turned so that the angle of incidence becomes 35°, the incident ray staying fixed. Through what angle does the reflected ray turn?', '<p>The mirror (and its normal) turned through θ = 35° − 25° = 10°.</p><p>Angle between incident and reflected rays: before 2 × 25° = 50°, after 2 × 35° = 70°.</p><p>The reflected ray turns through 70° − 50° = <b>20°</b> = 2θ.</p>'],
          ['How many images are formed by two plane mirrors inclined at (i) 60° and (ii) 72°?', '<p>(i) 360°/60° = 6, which is even: n = 6 − 1 = <b>5 images</b>.</p><p>(ii) 360°/72° = 5, which is odd: <b>4 images</b> if the object is placed symmetrically between the mirrors, and <b>5 images</b> if it is not.</p>'],
          ['A girl 1.70 m tall has her eyes 10 cm below the top of her head. Find the least length of a vertical plane mirror in which she can see her whole height, and the height of its lower edge above the floor.', '<p>Rays from her feet reach her eyes after reflecting halfway up: lower edge at 1.60/2 = <b>0.80 m</b>.</p><p>Rays from the top of her head reflect halfway between head and eyes: top edge at (1.70 + 1.60)/2 = 1.65 m.</p><p>Length = 1.65 − 0.80 = <b>0.85 m</b>, half her height.</p>']
        ],
        rules: [
          ['Every angle in optics is measured from the normal.', 'The glancing angle α is the one exception: it is measured from the surface, so α = 90° − i.'],
          ['Mirror turns θ, reflected ray turns 2θ.', 'Only when the incident ray is fixed. The image of a fixed object also turns through 2θ.'],
          ['Inclined mirrors: 360°/θ − 1 images.', 'When 360°/θ is odd and the object is not on the bisector, the count is 360°/θ.']
        ],
        hooks: [
          ['Deviation: “one-eighty minus two-i”', 'd = 180° − 2i. At normal incidence (i = 0) the ray turns back: d = 180°.'],
          ['Half height, any distance', 'A full-length mirror is half your height, and moving closer does not change that.']
        ],
        mist: [
          'Writing d = 180° − i instead of 180° − 2i.',
          'Measuring the angle of incidence from the mirror surface instead of the normal.',
          'Saying the reflected ray turns through θ when the mirror turns through θ.',
          'Calling a plane mirror image real because it can be seen; it cannot be caught on a screen.'
        ],
        board: 'Part I asks the deviation for a given angle of incidence, the number of images in inclined mirrors, or the angle turned by the reflected ray. Part II asks the laws of reflection or the characteristics of a plane mirror image. Part III asks you to show that the reflected ray turns through 2θ or to derive d = 180° − 2i.',
        ask: ['1 mark: angle of deviation for i = 40°', '1 mark: number of images for mirrors at 60°', '2 marks: characteristics of a plane mirror image', '3 marks: show that the reflected ray turns through 2θ'],
        lab: 'rcalc'
      },
      {
        id: 'sphm', icon: '🥄', name: 'Spherical mirrors and the mirror equation', sec: '6.2, 6.2.1 to 6.2.6',
        idea: '<p>A <b>spherical mirror</b> is part of a hollow sphere: <b>concave</b> if it reflects from the inside (converging), <b>convex</b> if it reflects from the outside (diverging). Terms: <b>pole P</b> (centre of the mirror surface), <b>centre of curvature C</b>, <b>radius of curvature R</b> (PC), <b>principal axis</b> (line through P and C), <b>principal focus F</b> (where rays parallel to the axis meet, or appear to come from, after reflection), and <b>focal length f</b> = PF.</p>' +
          '<p>Only <b>paraxial rays</b> (close to the axis, at small angles) meet at one focus. <b>Marginal rays</b> far from the axis focus closer to the mirror, which blurs the image. Using paraxial rays and tan θ ≈ θ, the book shows <b>f = R/2</b>.</p>' +
          '<p><b>Image tracing</b>: of these four rays, any two locate the image. (1) A ray parallel to the axis reflects through F (or appears to come from F). (2) A ray through F reflects parallel to the axis. (3) A ray through C retraces its path. (4) A ray hitting P reflects at an equal angle, with the axis as the normal.</p>' +
          '<p><b>Cartesian sign convention</b>: the incident light travels from left to right; all distances are measured from the pole; distances in the direction of the incident light are positive and against it negative; heights above the axis are positive, below negative. So a real object has u negative, a concave mirror has f negative and a convex mirror f positive. With these signs, the <b>mirror equation</b> 1/v + 1/u = 1/f and the <b>magnification</b> m = h′/h = −v/u hold for every case. A negative m means a real, inverted image; a positive m a virtual, erect image.</p>',
        fig: FIG_MIRROR,
        cap: 'Concave mirror with the object AB beyond C. Ray 1 (parallel to the axis) reflects through F; ray 2 (to the pole) reflects at an equal angle. They meet at B′: the image A′B′ is real, inverted and diminished, between C and F.',
        f: [
          ['Focal length', '$f=\\frac{R}{2}$ (paraxial rays)'],
          ['Mirror equation', '$\\frac{1}{v}+\\frac{1}{u}=\\frac{1}{f}$'],
          ['Lateral magnification', '$m=\\frac{h^{\\prime}}{h}=-\\frac{v}{u}$'],
          ['Other forms', '$m=\\frac{f}{f-u}=\\frac{f-v}{f}$'],
          ['Signs (new Cartesian)', 'real object: u negative; concave mirror: f, R negative; convex mirror: f, R positive; real image (in front): v negative'],
          ['Meaning of m', 'm negative: real and inverted; m positive: virtual and erect; |m| greater than 1: enlarged'],
          ['Longitudinal magnification', '$m_l=\\frac{l^{\\prime}}{l}$ for a short object lying along the axis']
        ],
        der: [
          { h: 'Relation between f and R for a spherical mirror (f = R/2)', fig: FIG_FR, steps: [
            'A ray parallel to the principal axis strikes a concave mirror at M and, after reflection, passes through the focus F. CM is the normal at M (a radius), so the angle of incidence (between the incident ray and CM) is i, and the angle of reflection ∠CMF is also i.',
            'Because the incident ray is parallel to the axis, ∠MCP = i (alternate angles). In triangle MCF the exterior angle ∠MFP = ∠MCF + ∠CMF = i + i = 2i.',
            'From the right-angled triangles MCP and MFP: tan i = PM/PC and tan 2i = PM/PF.',
            'For paraxial rays the angles are small, so tan i ≈ i and tan 2i ≈ 2i: i = PM/PC and 2i = PM/PF.',
            'Dividing, 2 = PC/PF, so PC = 2 PF, that is R = 2f.'
          ], res: '$f=\\frac{R}{2}$' },
          { h: 'Mirror equation for a concave mirror', steps: [
            'Place an object AB beyond C. Ray BD parallel to the axis reflects through F; ray BP strikes the pole and reflects at an equal angle. The reflected rays meet at B′; drop the perpendicular B′A′ to the axis. A′B′ is the real, inverted image (draw the figure).',
            'Triangles BPA and B′PA′ are similar (right angles at A and A′, and ∠BPA = ∠B′PA′ by the law of reflection): $\\frac{A^{\\prime}B^{\\prime}}{AB}=\\frac{PA^{\\prime}}{PA}$.',
            'Triangles DPF and B′A′F are similar (right angles, vertically opposite angles at F). For paraxial rays PD = AB, so $\\frac{A^{\\prime}B^{\\prime}}{AB}=\\frac{A^{\\prime}F}{PF}$.',
            'Equating the two ratios and writing A′F = PA′ − PF: $\\frac{PA^{\\prime}}{PA}=\\frac{PA^{\\prime}-PF}{PF}$.',
            'Apply the sign convention: PA = −u, PA′ = −v, PF = −f. Then $\\frac{-v}{-u}=\\frac{-v+f}{-f}$, that is $\\frac{v}{u}=\\frac{v-f}{f}=\\frac{v}{f}-1$.',
            'Divide every term by v: $\\frac{1}{u}=\\frac{1}{f}-\\frac{1}{v}$. Rearranging gives the mirror equation.'
          ], res: '$\\frac{1}{v}+\\frac{1}{u}=\\frac{1}{f}$' },
          { h: 'Lateral magnification of a spherical mirror', steps: [
            'Magnification is the ratio of image height to object height: $m=\\frac{h^{\\prime}}{h}$.',
            'From the similar triangles BPA and B′PA′: $\\frac{A^{\\prime}B^{\\prime}}{AB}=\\frac{PA^{\\prime}}{PA}$.',
            'With signs, A′B′ = −h′ (below the axis), AB = h, PA′ = −v and PA = −u: $\\frac{-h^{\\prime}}{h}=\\frac{-v}{-u}$.',
            'So $m=\\frac{h^{\\prime}}{h}=-\\frac{v}{u}$.',
            'Using the mirror equation to remove v: multiplying 1/v + 1/u = 1/f by u gives $\\frac{u}{v}=\\frac{u-f}{f}$, so $m=-\\frac{v}{u}=\\frac{f}{f-u}$. Removing u instead (multiply by v) gives $m=\\frac{f-v}{f}$.'
          ], res: '$m=-\\frac{v}{u}=\\frac{f}{f-u}=\\frac{f-v}{f}$' }
        ],
        ex: [
          ['An object 2 cm high is placed 15 cm in front of a concave mirror of focal length 10 cm. Find the position, nature and size of the image.', '<p>u = −15 cm, f = −10 cm (concave).</p><p>$\\frac{1}{v}=\\frac{1}{f}-\\frac{1}{u}=-\\frac{1}{10}+\\frac{1}{15}=\\frac{-3+2}{30}=-\\frac{1}{30}$, so v = <b>−30 cm</b> (in front of the mirror: real).</p><p>m = −v/u = −(−30)/(−15) = <b>−2</b>; h′ = m h = −2 × 2 = <b>−4 cm</b>.</p><p>The image is real, inverted, twice the size, 30 cm in front of the mirror.</p>'],
          ['An object is placed 30 cm in front of a convex mirror of radius of curvature 40 cm. Find the image distance and the magnification.', '<p>f = R/2 = +20 cm (convex), u = −30 cm.</p><p>$\\frac{1}{v}=\\frac{1}{20}-\\frac{1}{-30}=\\frac{3+2}{60}=\\frac{1}{12}$, so v = <b>+12 cm</b> (behind the mirror: virtual).</p><p>m = −v/u = −12/(−30) = <b>+0.4</b>: virtual, erect and diminished.</p>'],
          ['An object is placed 5 cm in front of a concave mirror of focal length 10 cm. Find the magnification using m = f/(f − u), and describe the image.', '<p>f = −10 cm, u = −5 cm.</p><p>m = f/(f − u) = −10/(−10 + 5) = −10/−5 = <b>+2</b>.</p><p>Check: 1/v = −1/10 + 1/5 = 1/10, v = +10 cm, m = −v/u = −10/(−5) = +2.</p><p>The image is virtual, erect, twice the size and 10 cm behind the mirror (the shaving-mirror case).</p>']
        ],
        rules: [
          ['Put the sign in before you substitute.', 'Write u = −15 cm, f = −10 cm first, then use 1/v + 1/u = 1/f without changing it.'],
          ['m negative means real and inverted.', 'For a single mirror, a real image always has negative m and a virtual image positive m.'],
          ['A convex mirror always gives a virtual, erect, diminished image.', 'For any real object: v positive and 0 &lt; m &lt; 1.']
        ],
        hooks: [
          ['“Concave, Cartesian, negative”', 'A concave mirror has f and R negative in the new Cartesian convention, because F is in front, against the incident light.'],
          ['Mirror: plus, plus; lens: minus', 'Mirror: 1/v + 1/u = 1/f, m = −v/u. Lens: 1/v − 1/u = 1/f, m = +v/u.']
        ],
        mist: [
          'Taking f positive for a concave mirror in the Cartesian convention.',
          'Writing m = v/u (the lens formula) for a mirror.',
          'Forgetting to make u negative for a real object.',
          'Using f = R/2 for marginal rays: it holds only for paraxial rays.'
        ],
        board: 'Part IV regularly asks you to derive the mirror equation and magnification (5 marks), with the figure. Part III asks f = R/2 or a mirror problem. Part I asks a sign, a magnification or the nature of the image.',
        ask: ['1 mark: focal length of a concave mirror of R = 30 cm', '2 marks: state the Cartesian sign convention', '3 marks: prove f = R/2', '5 marks: derive the mirror equation and magnification'],
        lab: 'bench'
      },
      {
        id: 'light', icon: '⚡', name: 'Speed of light, refractive index and optical path', sec: '6.3, 6.3.1 to 6.3.4',
        idea: '<p>Light travels in vacuum at <b>c = 3 × 10⁸ m s⁻¹</b>. The first laboratory measurement on Earth was <b>Fizeau’s method</b> (1849). Light from a source S is reflected by a glass plate G through a gap between the teeth of a <b>toothed wheel</b> with N teeth and N equal cuts, travels a distance d (about 8 km) to a mirror M, and comes back. When the wheel is still, the returning light passes through the same gap and is seen. As the wheel speeds up, at a certain angular speed ω the light returning through a gap meets the next <b>tooth</b> and is blocked: the observer sees darkness for the first time.</p>' +
          '<p>In that time the wheel turns through the angle between a gap and the next tooth, π/N (half of one tooth-and-cut pair, 2π/N), so the speed of light is <b>v = 2dNω/π</b>. At 2ω the light passes through the next gap and is seen again; light disappears at odd multiples of ω and reappears at even multiples. Fizeau found a value close to 3 × 10⁸ m s⁻¹. Foucault and Michelson later improved the measurement.</p>' +
          '<p>Light is <b>slower in any material medium</b> than in vacuum. The <b>refractive index</b> of a medium is n = c/v, a pure number of 1 or more (air 1.0003, water 1.33, glass 1.5, diamond 2.42). The <b>optical path</b> of a medium of thickness d is the distance light would travel in vacuum in the same time: <b>d′ = nd</b>, which is longer than d.</p>',
        fig: FIG_FIZ,
        cap: 'Fizeau’s apparatus. Light goes out through a gap in the toothed wheel to the mirror M, distance d away, and comes back. At the first eclipse, a tooth has moved into the place of the gap in the time 2d/v.',
        f: [
          ['Speed of light in vacuum', '$c=3\\times10^{8}\\,\\text{m s}^{-1}$'],
          ['Fizeau’s method', '$v=\\frac{2dN\\omega}{\\pi}$ (d: wheel to mirror, N: number of teeth, ω: angular speed at the first eclipse)'],
          ['Angle between a tooth and the next cut', '$\\theta=\\frac{2\\pi}{2N}=\\frac{\\pi}{N}$'],
          ['Refractive index', '$n=\\frac{c}{v}$; no unit, never less than 1'],
          ['Optical path', '$d^{\\prime}=nd$, the equivalent distance in vacuum'],
          ['Time to cross a medium', '$t=\\frac{d}{v}=\\frac{nd}{c}$']
        ],
        der: [
          { h: 'Speed of light by Fizeau’s method', steps: [
            'The wheel has N teeth and N cuts of equal width: 2N equal parts in a full turn of 2π radians. Each part, and so the angle between a tooth and the next cut, is θ = 2π/2N = π/N.',
            'Light travels from the wheel to the mirror M and back, a distance 2d, in time t: v = 2d/t.',
            'The first eclipse happens when, in this time t, the wheel turns so that a tooth takes the place of the gap the light went through: the wheel turns through θ = π/N.',
            'If ω is the angular speed at the first eclipse, ω = θ/t = π/(Nt), so t = π/(Nω).',
            'Substituting t in v = 2d/t gives v = 2d × Nω/π.'
          ], res: '$v=\\frac{2dN\\omega}{\\pi}$' },
          { h: 'Optical path of a medium', steps: [
            'Light crosses a medium of thickness d and refractive index n at speed v, taking time t = d/v.',
            'In the same time t, light in vacuum travels a distance d′ = ct.',
            'Equating the times: $\\frac{d^{\\prime}}{c}=\\frac{d}{v}$, so $d^{\\prime}=\\frac{c}{v}d$.',
            'Since c/v = n, d′ = nd. As n is greater than 1, the optical path is longer than the geometrical path.'
          ], res: '$d^{\\prime}=nd$' }
        ],
        ex: [
          ['In a Fizeau experiment the wheel has 600 teeth and the mirror is 8 km away. The light is first blocked when the wheel turns at 98.2 rad s⁻¹. Find the speed of light.', '<p>$v=\\frac{2dN\\omega}{\\pi}$.</p><p>v = (2 × 8000 m × 600 × 98.2 rad s⁻¹)/3.1416 = (9.427 × 10⁸)/3.1416.</p><p>v ≈ <b>3.0 × 10⁸ m s⁻¹</b>.</p>'],
          ['A glass block (n = 1.5) is 6 cm thick. Find (i) the speed of light in it, (ii) the time light takes to cross it, (iii) its optical path.', '<p>(i) v = c/n = 3 × 10⁸/1.5 = <b>2 × 10⁸ m s⁻¹</b>.</p><p>(ii) t = d/v = 0.06/(2 × 10⁸) = <b>3 × 10⁻¹⁰ s</b>.</p><p>(iii) d′ = nd = 1.5 × 6 cm = <b>9 cm</b>: in 3 × 10⁻¹⁰ s light covers 9 cm in vacuum.</p>'],
          ['The refractive index of water is 4/3. Find the speed of light in water.', '<p>$v=\\frac{c}{n}=\\frac{3\\times10^{8}}{4/3}$ = <b>2.25 × 10⁸ m s⁻¹</b>.</p>']
        ],
        rules: [
          ['Denser medium, slower light, bigger n.', 'Optical density is not mass density: kerosene is lighter than water but has a higher refractive index.'],
          ['Use d in metres and ω in rad s⁻¹ in Fizeau’s formula.', 'If the speed is given in revolutions per second, multiply by 2π first.']
        ],
        hooks: [
          ['“Two-d-N-omega over pi”', 'v = 2dNω/π: light goes there and back (2d) while the wheel turns π/N.'],
          ['Optical path = n times the real path', 'Glass makes 1 cm “feel like” 1.5 cm to light.']
        ],
        mist: [
          'Using d instead of 2d for the time of travel in Fizeau’s method.',
          'Taking a whole tooth-and-cut pair (2π/N) as the turn for the first eclipse instead of the angle between a tooth and the next cut (π/N).',
          'Giving refractive index a unit, or a value less than 1 for a material medium.'
        ],
        board: 'Part III often asks you to describe Fizeau’s method and derive v = 2dNω/π (3 marks), or to derive the optical path. Part I asks n = c/v or the speed in a medium.',
        ask: ['1 mark: speed of light in water (n = 4/3)', '2 marks: define optical path', '3 marks: describe Fizeau’s method and derive v = 2dNω/π'],
        lab: 'rcalc'
      },
      {
        id: 'snell', icon: '🌊', name: 'Refraction, Snell’s law and apparent depth', sec: '6.4, 6.4.1 to 6.4.5',
        idea: '<p><b>Refraction</b> is the bending of light as it passes from one medium into another, because its speed changes. <b>Snell’s law</b>: the incident ray, refracted ray and normal lie in one plane, and $n_1\\sin i=n_2\\sin r$, or $\\frac{\\sin i}{\\sin r}=\\frac{n_2}{n_1}$. Going from rarer to denser, light bends <b>towards</b> the normal; from denser to rarer, <b>away</b> from it.</p>' +
          '<p>The <b>angle of deviation</b> on refraction is d = i − r (rarer to denser) or d = r − i (denser to rarer). At a surface, light is usually <b>partly reflected and partly refracted</b> at the same time, so the refracted light is less intense. By the <b>principle of reversibility</b>, a ray sent back along its path retraces the same path, for reflection and refraction alike.</p>' +
          '<p>The <b>relative refractive index</b> of medium 2 with respect to medium 1 is n₂₁ = n₂/n₁; it follows that n₁₂ = 1/n₂₁ and n₃₂ = n₃₁/n₂₁.</p>' +
          '<p><b>Apparent depth</b>: an object at the bottom of water looks raised. Seen nearly from above, a real depth d appears as <b>d′ = d/n</b>, and the bottom seems raised by d − d′ = d(1 − 1/n). With several layers, the apparent depths simply add: d₁/n₁ + d₂/n₂ + ...</p>',
        fig: FIG_DEPTH,
        cap: 'Apparent depth. A ray from O at the bottom refracts away from the normal at B. Traced back, it seems to come from I, above O. For near-normal viewing DI = DO/n.',
        f: [
          ['Snell’s law', '$n_1\\sin i=n_2\\sin r$, or $\\frac{\\sin i}{\\sin r}=\\frac{n_2}{n_1}$'],
          ['Deviation on refraction', 'd = i − r (rarer to denser), d = r − i (denser to rarer)'],
          ['Relative refractive index', '$n_{21}=\\frac{n_2}{n_1}$, $n_{12}=\\frac{1}{n_{21}}$, $n_{32}=\\frac{n_{31}}{n_{21}}$'],
          ['Apparent depth (from air)', '$d^{\\prime}=\\frac{d}{n}$'],
          ['Apparent depth (general)', '$d^{\\prime}=\\frac{n_2}{n_1}d$ (object in n₁, observer in n₂)'],
          ['Shift (bottom raised by)', '$d-d^{\\prime}=d\\left(1-\\frac{1}{n}\\right)$'],
          ['Principle of reversibility', 'a reversed ray retraces its path']
        ],
        der: [
          { h: 'Apparent depth of an object under water', steps: [
            'An object O lies at the bottom of a liquid of refractive index n₁ = n, seen from air (n₂ = 1). A ray OB meets the surface at B with angle of incidence i and refracts away from the normal at angle r. D is the point on the surface vertically above O (draw the figure).',
            'Produced backwards, the refracted ray meets the vertical DO at I, the image. By Snell’s law at B: n₁ sin i = n₂ sin r.',
            'For near-normal viewing the angles are small, so sin i ≈ tan i and sin r ≈ tan r: n₁ tan i = n₂ tan r.',
            'From the triangles DBO and DBI: tan i = DB/DO and tan r = DB/DI. So $n_1\\frac{DB}{DO}=n_2\\frac{DB}{DI}$, and cancelling DB, $DI=\\frac{n_2}{n_1}DO$.',
            'With DO = real depth d and DI = apparent depth d′: d′ = (n₂/n₁) d. Viewed from air (n₂ = 1, n₁ = n): d′ = d/n.',
            'The bottom appears raised by d − d′ = d(1 − 1/n).'
          ], res: '$d^{\\prime}=\\frac{d}{n}$' }
        ],
        ex: [
          ['A ray passes from air into glass (n = 1.5) at an angle of incidence of 45°. Find the angle of refraction and the angle of deviation.', '<p>sin r = sin i / n = sin 45°/1.5 = 0.7071/1.5 = 0.4714.</p><p>r = sin⁻¹(0.4714) = <b>28.1°</b>.</p><p>Deviation d = i − r = 45° − 28.1° = <b>16.9°</b>.</p>'],
          ['A tank is filled with water (n = 4/3) to a depth of 1.2 m. How deep does it appear when viewed from above, and by how much is the bottom raised?', '<p>d′ = d/n = 1.2/(4/3) = 1.2 × 3/4 = <b>0.9 m</b>.</p><p>Raised by d − d′ = 1.2 − 0.9 = <b>0.3 m</b>.</p>'],
          ['A ray in water (n = 4/3) meets a glass surface (n = 1.5) at 30°. Find the refractive index of glass with respect to water and the angle of refraction.', '<p>n<sub>gw</sub> = n<sub>g</sub>/n<sub>w</sub> = 1.5/(4/3) = <b>1.125</b>.</p><p>n₁ sin i = n₂ sin r: sin r = (4/3 × sin 30°)/1.5 = 0.6667/1.5 = 0.4444.</p><p>r = sin⁻¹(0.4444) = <b>26.4°</b>: the ray bends towards the normal.</p>'],
          ['A vessel contains 40 cm of water (n = 4/3) with 20 cm of oil (n = 1.5) floating on it. Find the apparent depth of the bottom seen from above.', '<p>Each layer adds its own apparent depth: d′ = d₁/n₁ + d₂/n₂.</p><p>d′ = 40/(4/3) + 20/1.5 = 30 + 13.33 = <b>43.3 cm</b> (the real depth is 60 cm).</p>']
        ],
        rules: [
          ['Rarer to denser: towards the normal.', 'At normal incidence (i = 0) there is no bending in either direction.'],
          ['Apparent depth d′ = d/n.', 'Only for viewing close to the normal; at steep angles the image rises even more.']
        ],
        hooks: [
          ['“n sin i is conserved”', 'n₁ sin i = n₂ sin r: the product n sin(angle) stays the same across every boundary.'],
          ['The pool lies', 'A pool looks about three-quarters of its real depth (1/n = 3/4 for water).']
        ],
        mist: [
          'Writing sin i / sin r = n₁/n₂ (upside down) for light going from medium 1 into medium 2.',
          'Using d′ = nd (that is optical path) for apparent depth; apparent depth is d/n.',
          'Writing the deviation as i + r.'
        ],
        board: 'Part II asks Snell’s law, the principle of reversibility or an apparent depth problem. Part III asks you to derive d′ = d/n with a figure. Part I asks relative refractive index or the shift of the bottom.',
        ask: ['1 mark: relative refractive index n₂₁', '2 marks: state Snell’s law', '2 marks: apparent depth of a 1.2 m tank', '3 marks: derive the expression for apparent depth'],
        lab: 'rcalc'
      },
      {
        id: 'tir', icon: '💎', name: 'Total internal reflection and its applications', sec: '6.4.6, 6.4.7 (6.4.7.1 to 6.4.7.6)',
        idea: '<p>When light goes from a <b>denser to a rarer</b> medium, the refracted ray bends away from the normal. As i grows, r reaches 90°: the refracted ray grazes the surface. That angle of incidence is the <b>critical angle i<sub>c</sub></b>: $\\sin i_c=\\frac{n_2}{n_1}$, or $\\sin i_c=\\frac{1}{n}$ into air. For larger angles there is no refracted ray; all the light is reflected back. This is <b>total internal reflection (TIR)</b>. Its two conditions: light must go from denser to rarer, and i must exceed i<sub>c</sub>. (Water 48.6°, crown glass 40.5°, diamond 24.4°.)</p>' +
          '<p><b>Glittering of diamond</b>: n = 2.417 gives a small critical angle of 24.4°. Skilful cutting makes light entering the stone suffer TIR at many faces before it leaves, so it sparkles. <b>Mirage</b> (hot deserts, roads): air near the hot ground is less dense, so n increases with height. Light from a tall object bends away from the normal layer by layer and is finally totally reflected near the ground, giving an inverted image as if from water. <b>Looming</b> (cold regions, a “superior mirage”): air near the cold ground is denser, so the inverted image appears hanging above the object.</p>' +
          '<p><b>Prisms</b> with angles 45°, 90°, 45° turn light through 90° or 180° by TIR, since 45° is more than the critical angle of glass (this needs i<sub>c</sub> below 45°, n above √2). <b>Snell’s window</b>: a fish (or diver) under water sees the whole world above through a bright circle of radius R = d/√(n² − 1), with a cone of view 2i<sub>c</sub> (about 97° for water).</p>' +
          '<p><b>Optical fibre</b>: a thin glass or plastic <b>core</b> (n₁) inside a <b>cladding</b> of lower index n₂. Light is guided along it by repeated TIR with very little loss, even round bends; it is used to carry communication signals. Light must enter within the <b>acceptance angle</b> i<sub>a</sub>: $\\sin i_a=\\frac{\\sqrt{n_1^2-n_2^2}}{n_3}$. The <b>numerical aperture</b> is NA = n₃ sin i<sub>a</sub> = √(n₁² − n₂²).</p>',
        fig: FIG_FIBRE,
        cap: 'Acceptance angle of an optical fibre. A ray entering at i<sub>a</sub> refracts to r<sub>a</sub> and meets the core-cladding boundary at exactly the critical angle (i<sub>c</sub> = 90° − r<sub>a</sub>). Rays entering within the cone of half-angle i<sub>a</sub> are guided by TIR.',
        f: [
          ['Critical angle', '$\\sin i_c=\\frac{n_2}{n_1}$; into air $i_c=\\sin^{-1}\\left(\\frac{1}{n}\\right)$'],
          ['Conditions for TIR', 'denser to rarer, and angle of incidence greater than i<sub>c</sub>'],
          ['Snell’s window radius', '$R=\\frac{d}{\\sqrt{n^2-1}}$; cone of view 2i<sub>c</sub>'],
          ['Acceptance angle', '$i_a=\\sin^{-1}\\left(\\frac{\\sqrt{n_1^2-n_2^2}}{n_3}\\right)$'],
          ['Numerical aperture', '$NA=n_3\\sin i_a=\\sqrt{n_1^2-n_2^2}$'],
          ['TIR prism condition', 'i<sub>c</sub> less than 45°, so n greater than √2 ≈ 1.414'],
          ['Some critical angles', 'water 48.6°, crown glass 40.5°, flint glass 31.9°, diamond 24.4°']
        ],
        der: [
          { h: 'Radius of Snell’s window', fig: FIG_WIN, steps: [
            'A point source A is at depth d below the surface of water (n₁ = n), with air above (n₂ = 1). Rays meeting the surface at less than i<sub>c</sub> come out; at more than i<sub>c</sub> they are totally reflected. So light leaves only through a circle of radius R = CB, where the ray AB meets the surface at i<sub>c</sub>.',
            'At B the refracted ray grazes the surface: n₁ sin i<sub>c</sub> = n₂ sin 90°, so $\\sin i_c=\\frac{n_2}{n_1}$.',
            'From the right-angled triangle ACB: $\\sin i_c=\\frac{R}{\\sqrt{d^2+R^2}}$.',
            'Equating and squaring: $\\frac{R^2}{d^2+R^2}=\\frac{n_2^2}{n_1^2}$, so $R^2(n_1^2-n_2^2)=d^2n_2^2$ and $R=d\\frac{n_2}{\\sqrt{n_1^2-n_2^2}}$.',
            'With air outside (n₂ = 1, n₁ = n): $R=\\frac{d}{\\sqrt{n^2-1}}$. The angle of view is 2i<sub>c</sub>.'
          ], res: '$R=\\frac{d}{\\sqrt{n^2-1}}$' },
          { h: 'Acceptance angle and numerical aperture of an optical fibre', steps: [
            'Let the core have index n₁, the cladding n₂ (less than n₁) and the outside medium n₃. A ray enters the fibre face at A at angle i<sub>a</sub>, refracts at angle r<sub>a</sub> and meets the core-cladding boundary at B at the critical angle i<sub>c</sub> (draw the figure).',
            'Snell’s law at A: n₃ sin i<sub>a</sub> = n₁ sin r<sub>a</sub>.',
            'Snell’s law at B for the critical ray: n₁ sin i<sub>c</sub> = n₂ sin 90°, so sin i<sub>c</sub> = n₂/n₁. From the right-angled triangle at A and B, i<sub>c</sub> = 90° − r<sub>a</sub>, so cos r<sub>a</sub> = sin i<sub>c</sub> = n₂/n₁.',
            'Then $\\sin r_a=\\sqrt{1-\\cos^2r_a}=\\sqrt{1-\\frac{n_2^2}{n_1^2}}=\\frac{\\sqrt{n_1^2-n_2^2}}{n_1}$.',
            'Substituting in the first equation: $n_3\\sin i_a=\\sqrt{n_1^2-n_2^2}$, so $i_a=\\sin^{-1}\\left(\\frac{\\sqrt{n_1^2-n_2^2}}{n_3}\\right)$. Rays within this cone are guided by TIR.',
            'The numerical aperture is NA = n₃ sin i<sub>a</sub> = √(n₁² − n₂²); in air (n₃ = 1), NA = sin i<sub>a</sub>.'
          ], res: '$\\sin i_a=\\frac{\\sqrt{n_1^2-n_2^2}}{n_3}$, $NA=\\sqrt{n_1^2-n_2^2}$' }
        ],
        ex: [
          ['Find the critical angle for (i) glass (n = 1.5) and air, (ii) glass (n = 1.5) and water (n = 4/3).', '<p>(i) sin i<sub>c</sub> = 1/n = 1/1.5 = 0.6667, i<sub>c</sub> = <b>41.8°</b>.</p><p>(ii) sin i<sub>c</sub> = n₂/n₁ = (4/3)/1.5 = 0.8889, i<sub>c</sub> = <b>62.7°</b>. The critical angle is bigger because the two media differ less.</p>'],
          ['A lamp lies 4 m below the surface of a lake (n = 4/3). Find the radius and area of the circle through which its light comes out.', '<p>$R=\\frac{d}{\\sqrt{n^2-1}}=\\frac{4}{\\sqrt{16/9-1}}=\\frac{4}{\\sqrt{7}/3}=\\frac{12}{2.646}$ = <b>4.54 m</b>.</p><p>Area = πR² = 3.1416 × (4.536)² ≈ <b>64.6 m²</b>.</p>'],
          ['An optical fibre has a core of index 1.6 and a cladding of index 1.5. Find the numerical aperture, the acceptance angle in air and the critical angle at the core-cladding boundary.', '<p>NA = √(n₁² − n₂²) = √(2.56 − 2.25) = √0.31 = <b>0.557</b>.</p><p>In air n₃ = 1: i<sub>a</sub> = sin⁻¹(0.557) = <b>33.8°</b>.</p><p>sin i<sub>c</sub> = n₂/n₁ = 1.5/1.6 = 0.9375, i<sub>c</sub> = <b>69.6°</b>.</p>']
        ],
        rules: [
          ['TIR only from denser to rarer.', 'Light going from air into glass can never be totally reflected, however large the angle.'],
          ['Smaller critical angle, more TIR.', 'That is why diamond (24.4°) sparkles more than glass (about 40° to 42°).'],
          ['Snell’s window and the acceptance angle are both critical-angle results.', 'Write sin i<sub>c</sub> = n₂/n₁ as the first line of either derivation.']
        ],
        hooks: [
          ['“Dense to rare, past the critical”', 'The two conditions for total internal reflection.'],
          ['Mirage hot and low, looming cold and high', 'In a desert the image appears below the object; over ice it hangs above it.']
        ],
        mist: [
          'Saying total internal reflection can happen when light goes from air into water.',
          'Writing sin i<sub>c</sub> = n instead of 1/n.',
          'Forgetting n₃ in the acceptance angle when the fibre is not in air.',
          'Explaining a mirage by reflection from a layer of water, instead of refraction and TIR in air layers.'
        ],
        board: 'Part IV asks the acceptance angle and numerical aperture of an optical fibre (5 marks), or Snell’s window. Part III asks mirage and looming, or the glittering of diamond. Part I asks the conditions for TIR or a critical angle.',
        ask: ['1 mark: critical angle of diamond', '2 marks: two conditions for TIR', '3 marks: explain mirage and looming', '5 marks: derive the acceptance angle of an optical fibre'],
        lab: 'rcalc'
      },
      {
        id: 'slab', icon: '🧊', name: 'Glass slab and refraction at a spherical surface', sec: '6.4.8, 6.5, 6.5.1',
        idea: '<p>A ray passing obliquely through a <b>parallel-sided glass slab</b> is refracted twice. At the first face it bends towards the normal, at the second it bends back by the same amount, so the <b>emergent ray is parallel to the incident ray</b> but shifted sideways. This <b>lateral displacement</b> is L = t sin(i − r)/cos r for a slab of thickness t. It grows with the thickness, the refractive index and the angle of incidence; it is zero at normal incidence and approaches t as i approaches 90°.</p>' +
          '<p>A <b>spherical refracting surface</b> is part of a sphere of transparent material, such as one face of a lens. For a paraxial ray from a point object O in medium n₁ that refracts at a surface of radius R into medium n₂ and forms the image I, the book derives</p><p style="text-align:center">$\\frac{n_2}{v}-\\frac{n_1}{u}=\\frac{n_2-n_1}{R}$</p><p>with the Cartesian signs (u negative for a real object, R positive when C is on the side the light goes to). For air to glass (n₁ = 1, n₂ = n): n/v − 1/u = (n − 1)/R. This single-surface result is the building block of the lens maker’s formula.</p>',
        fig: FIG_SLAB,
        cap: 'Lateral displacement in a glass slab of thickness t. The ray refracts at B and C; the emergent ray is parallel to the incident ray but shifted by L = CE, measured perpendicular to the original direction.',
        f: [
          ['Emergent ray', 'parallel to the incident ray (no net deviation)'],
          ['Lateral displacement', '$L=t\\frac{\\sin(i-r)}{\\cos r}$'],
          ['Limits of L', 'L = 0 at i = 0; L approaches t as i approaches 90°'],
          ['Single spherical surface', '$\\frac{n_2}{v}-\\frac{n_1}{u}=\\frac{n_2-n_1}{R}$'],
          ['Air to glass', '$\\frac{n}{v}-\\frac{1}{u}=\\frac{n-1}{R}$'],
          ['Signs here', 'PO = −u, PI = +v, PC = +R for the figure (convex surface towards the object, real image)']
        ],
        der: [
          { h: 'Lateral displacement of a ray passing through a glass slab', steps: [
            'A ray strikes the top face of a slab of thickness t at B with angle of incidence i, refracts at angle r and leaves the bottom face at C. F is the foot of the normal at B on the bottom face (draw the figure).',
            'The emergent ray is parallel to the incident ray. Produce the incident ray beyond B and drop the perpendicular CE from C onto it. CE = L is the lateral displacement.',
            'In the right-angled triangle BCE, the angle at B between the produced incident ray and BC is (i − r): sin(i − r) = CE/BC = L/BC, so BC = L/sin(i − r).',
            'In the right-angled triangle BCF, the angle at B is r: cos r = BF/BC = t/BC, so BC = t/cos r.',
            'Equating the two expressions for BC: L/sin(i − r) = t/cos r.'
          ], res: '$L=t\\frac{\\sin(i-r)}{\\cos r}$' },
          { h: 'Equation for refraction at a single spherical surface', fig: FIG_SPH, steps: [
            'A spherical surface with pole P and centre of curvature C separates media of indices n₁ and n₂ (n₂ greater than n₁). A ray from the object O on the axis meets the surface at N and refracts towards the axis, meeting it at the image I. CN produced is the normal at N. Let ∠NOP = α, ∠NCP = β, ∠NIP = γ, with i the angle of incidence and r the angle of refraction at N.',
            'For paraxial rays the angles are small, so Snell’s law n₁ sin i = n₂ sin r becomes n₁ i = n₂ r.',
            'Also, with N close to P: α ≈ tan α = PN/PO, β ≈ PN/PC and γ ≈ PN/PI.',
            'In triangle ONC, the exterior angle i = α + β. In triangle INC, the exterior angle β = r + γ, so r = β − γ.',
            'Substituting: n₁(α + β) = n₂(β − γ), so n₁α + n₂γ = (n₂ − n₁)β.',
            'Putting in the ratios and cancelling PN: $\\frac{n_1}{PO}+\\frac{n_2}{PI}=\\frac{n_2-n_1}{PC}$.',
            'Apply the sign convention: PO = −u, PI = +v, PC = +R. This gives the result. For air to glass (n₁ = 1, n₂ = n): n/v − 1/u = (n − 1)/R.'
          ], res: '$\\frac{n_2}{v}-\\frac{n_1}{u}=\\frac{n_2-n_1}{R}$' }
        ],
        ex: [
          ['A ray of light strikes a glass slab (n = 1.5) 6 cm thick at an angle of incidence of 45°. Find the lateral displacement.', '<p>sin r = sin 45°/1.5 = 0.4714, r = 28.13°, so i − r = 16.87°.</p><p>$L=t\\frac{\\sin(i-r)}{\\cos r}=6\\times\\frac{\\sin 16.87^{\\circ}}{\\cos 28.13^{\\circ}}=6\\times\\frac{0.2903}{0.8819}$.</p><p>L = <b>1.97 cm</b>.</p>'],
          ['A long glass rod (n = 1.5) has a convex end of radius 20 cm. A small object is placed on its axis in air (i) 60 cm and (ii) 20 cm from the pole. Find where the image is formed in each case.', '<p>n₁ = 1, n₂ = 1.5, R = +20 cm. $\\frac{1.5}{v}=\\frac{0.5}{20}+\\frac{1}{u}$.</p><p>(i) u = −60 cm: 1.5/v = 0.025 − 0.01667 = 0.00833, v = <b>+180 cm</b>: a real image inside the rod.</p><p>(ii) u = −20 cm: 1.5/v = 0.025 − 0.05 = −0.025, v = <b>−60 cm</b>: a virtual image in air, on the same side as the object.</p>'],
          ['Through what distance is a ray shifted when it passes through a slab of thickness t at an angle of incidence close to 90°?', '<p>As i approaches 90°, sin(i − r) approaches sin(90° − r) = cos r.</p><p>So L = t × cos r / cos r approaches <b>t</b>, the thickness of the slab. This is the largest possible shift.</p>']
        ],
        rules: [
          ['A slab shifts a ray but does not deviate it.', 'The two refractions cancel only because the faces are parallel; a prism, with non-parallel faces, deviates the ray.'],
          ['In the spherical-surface formula, n₂ goes with v and n₁ with u.', 'n₂ is the medium the light goes into; swap n₁ and n₂ for the second face of a lens.']
        ],
        hooks: [
          ['“t sine of (i minus r) over cos r”', 'L = t sin(i − r)/cos r: the hypotenuse BC links the two triangles.'],
          ['n over distance on each side', 'n₂/v − n₁/u = (n₂ − n₁)/R: each medium’s index sits over the distance in that medium.']
        ],
        mist: [
          'Writing L = t sin(i − r)/cos i (the cosine must be of r).',
          'Saying the emergent ray from a slab is deviated.',
          'Swapping n₁ and n₂ in n₂/v − n₁/u = (n₂ − n₁)/R.',
          'Forgetting that a virtual image from a single surface has v negative.'
        ],
        board: 'Part III asks the lateral displacement derivation. Part IV asks the equation for refraction at a single spherical surface, often as the first half of the lens maker’s formula. Part I asks when the lateral shift is maximum.',
        ask: ['1 mark: largest possible lateral shift', '2 marks: why the emergent ray is parallel', '3 marks: derive L = t sin(i − r)/cos r', '5 marks: derive n₂/v − n₁/u = (n₂ − n₁)/R'],
        lab: 'mlcalc'
      },
      {
        id: 'lens', icon: '🔍', name: 'Thin lenses: lens maker’s formula and lens equation', sec: '6.6, 6.6.1 to 6.6.4',
        idea: '<p>A <b>lens</b> is a transparent medium bounded by two surfaces, at least one curved. A <b>thin lens</b> has a thickness much smaller than its radii, so distances are measured from its optical centre P. A lens has two foci. The <b>primary focus F₁</b> is the point where an object gives parallel emergent rays (image at infinity). The <b>secondary focus F₂</b> is where rays parallel to the axis converge, or appear to diverge from. When both sides of the lens are the same medium, f₁ = f₂ = f.</p>' +
          '<p>The sign convention is the Cartesian one used for mirrors, with one difference: the <b>focal length is positive for a converging (convex) lens and negative for a diverging (concave) lens</b>.</p>' +
          '<p>Treating each face as a single spherical surface, the image formed by the first face acts as the object for the second. Adding the two equations gives the <b>lens maker’s formula</b> 1/f = (n − 1)(1/R₁ − 1/R₂) for a lens in air, and the <b>lens equation</b> 1/v − 1/u = 1/f. The <b>magnification</b> is m = h′/h = v/u (positive for virtual, erect images; negative for real, inverted ones).</p>' +
          '<p>In a medium of index n₁, the formula becomes 1/f = (n₂/n₁ − 1)(1/R₁ − 1/R₂): a glass lens is weaker in water, behaves as a plane sheet in a liquid of the same index, and a convex glass lens becomes diverging in a liquid of higher index.</p>',
        fig: FIG_LENS,
        cap: 'Image formed by a convex lens for an object beyond 2F₁. The ray parallel to the axis passes through F₂; the ray through the optical centre P goes straight on. The image II′ is real, inverted and diminished, between F₂ and 2F₂.',
        f: [
          ['Lens maker’s formula (in air)', '$\\frac{1}{f}=(n-1)\\left(\\frac{1}{R_1}-\\frac{1}{R_2}\\right)$'],
          ['Lens in a medium', '$\\frac{1}{f}=\\left(\\frac{n_2}{n_1}-1\\right)\\left(\\frac{1}{R_1}-\\frac{1}{R_2}\\right)$'],
          ['Lens equation', '$\\frac{1}{v}-\\frac{1}{u}=\\frac{1}{f}$'],
          ['Magnification', '$m=\\frac{h^{\\prime}}{h}=\\frac{v}{u}=\\frac{f}{f+u}=\\frac{f-v}{f}$'],
          ['Signs', 'convex lens f positive, concave lens f negative; real object u negative; real image v positive'],
          ['Equiconvex lens, n = 1.5', '$R_1=R$, $R_2=-R$ give f = R']
        ],
        der: [
          { h: 'Lens maker’s formula and the lens equation', steps: [
            'Consider a thin lens of index n₂ placed in a medium of index n₁, with radii of curvature R₁ (first surface) and R₂ (second surface). A point object O on the axis is at distance u from the lens (draw the figure).',
            'Surface 1 (light going from n₁ into n₂) alone would form an image I′ at distance v′: $\\frac{n_2}{v^{\\prime}}-\\frac{n_1}{u}=\\frac{n_2-n_1}{R_1}$.',
            'I′ acts as the object for surface 2 (light going from n₂ into n₁), which forms the final image I at v. For a thin lens the distances are all measured from P: $\\frac{n_1}{v}-\\frac{n_2}{v^{\\prime}}=\\frac{n_1-n_2}{R_2}$.',
            'Adding the two equations, the n₂/v′ terms cancel: $\\frac{n_1}{v}-\\frac{n_1}{u}=(n_2-n_1)\\left(\\frac{1}{R_1}-\\frac{1}{R_2}\\right)$.',
            'Dividing by n₁: $\\frac{1}{v}-\\frac{1}{u}=\\left(\\frac{n_2}{n_1}-1\\right)\\left(\\frac{1}{R_1}-\\frac{1}{R_2}\\right)$.',
            'For an object at infinity (u = ∞) the image is at the focus (v = f): $\\frac{1}{f}=\\left(\\frac{n_2}{n_1}-1\\right)\\left(\\frac{1}{R_1}-\\frac{1}{R_2}\\right)$. In air (n₁ = 1, n₂ = n) this is the lens maker’s formula.',
            'Comparing the last two equations, the right-hand sides are equal, so $\\frac{1}{v}-\\frac{1}{u}=\\frac{1}{f}$: the lens equation.'
          ], res: '$\\frac{1}{f}=(n-1)\\left(\\frac{1}{R_1}-\\frac{1}{R_2}\\right)$ and $\\frac{1}{v}-\\frac{1}{u}=\\frac{1}{f}$' },
          { h: 'Lateral magnification of a thin lens', steps: [
            'An object OO′ of height h stands on the axis; a convex lens forms the real image II′ of height h′. The ray from O′ through the optical centre P goes straight on to I′.',
            'Triangles POO′ and PII′ are similar (right angles at O and I, vertically opposite angles at P): $\\frac{II^{\\prime}}{OO^{\\prime}}=\\frac{PI}{PO}$.',
            'With signs: II′ = −h′ (below the axis), OO′ = h, PI = v, PO = −u. So $\\frac{-h^{\\prime}}{h}=\\frac{v}{-u}$.',
            'Hence $m=\\frac{h^{\\prime}}{h}=\\frac{v}{u}$.',
            'Using the lens equation, v = fu/(f + u), which gives $m=\\frac{f}{f+u}$; eliminating u instead gives $m=\\frac{f-v}{f}$.'
          ], res: '$m=\\frac{h^{\\prime}}{h}=\\frac{v}{u}=\\frac{f}{f+u}=\\frac{f-v}{f}$' }
        ],
        ex: [
          ['A biconvex lens (n = 1.5) has radii of curvature 20 cm and 30 cm. Find its focal length.', '<p>Light meets the 20 cm face first: R₁ = +20 cm, R₂ = −30 cm.</p><p>$\\frac{1}{f}=(1.5-1)\\left(\\frac{1}{20}+\\frac{1}{30}\\right)=0.5\\times\\frac{5}{60}=\\frac{1}{24}$.</p><p>f = <b>+24 cm</b> (converging). Turning the lens round gives R₁ = +30, R₂ = −20 and the same f.</p>'],
          ['An object 3 cm high is placed 30 cm from a convex lens of focal length 20 cm. Find the position, size and nature of the image.', '<p>u = −30 cm, f = +20 cm.</p><p>$\\frac{1}{v}=\\frac{1}{f}+\\frac{1}{u}=\\frac{1}{20}-\\frac{1}{30}=\\frac{1}{60}$, v = <b>+60 cm</b>.</p><p>m = v/u = 60/(−30) = −2; h′ = −2 × 3 = <b>−6 cm</b>: real, inverted, magnified, 60 cm on the other side of the lens.</p>'],
          ['An object is placed 30 cm from a concave lens of focal length 15 cm. Find the image distance and the magnification.', '<p>u = −30 cm, f = −15 cm.</p><p>$\\frac{1}{v}=-\\frac{1}{15}-\\frac{1}{30}=-\\frac{3}{30}$, v = <b>−10 cm</b>.</p><p>m = v/u = (−10)/(−30) = <b>+1/3</b>: virtual, erect, diminished, on the same side as the object.</p>'],
          ['A glass lens (n = 1.5) has a focal length of 20 cm in air. Find its focal length in water (n = 4/3).', '<p>The radii do not change, so f is inversely proportional to (n₂/n₁ − 1).</p><p>In air: n − 1 = 0.5. In water: 1.5/(4/3) − 1 = 1.125 − 1 = 0.125.</p><p>f<sub>water</sub> = 20 × 0.5/0.125 = <b>80 cm</b>: the lens is four times weaker.</p>']
        ],
        rules: [
          ['R is positive when the centre of curvature is on the side the light goes to.', 'For a biconvex lens R₁ is positive and R₂ negative; for a biconcave lens the other way round.'],
          ['Lens: minus in the equation, plus in m.', '1/v − 1/u = 1/f and m = v/u; the mirror has the opposite signs.'],
          ['A lens is weaker in a denser medium.', 'If the medium is denser than the lens, the lens changes its nature (convex diverges).']
        ],
        hooks: [
          ['“Makers subtract the radii”', '1/f = (n − 1)(1/R₁ − 1/R₂): with signs, a biconvex lens gives 1/R₁ + 1/|R₂|.'],
          ['Convex: plus; concave: minus', 'Focal length and power carry the sign of the lens: converging positive, diverging negative.']
        ],
        mist: [
          'Putting both radii of a biconvex lens as positive in the lens maker’s formula.',
          'Writing 1/v + 1/u = 1/f (the mirror form) for a lens.',
          'Writing m = −v/u for a lens.',
          'Forgetting that f changes when a lens is put in water.'
        ],
        board: 'The lens maker’s formula with the lens equation is one of the most asked 5-mark derivations of Volume 2. Part III asks lens magnification or a lens problem; Part I asks the sign of f or the behaviour of a lens in a liquid.',
        ask: ['1 mark: focal length of an equiconvex lens with R = 20 cm, n = 1.5', '2 marks: primary and secondary focus', '3 marks: derive m = v/u for a thin lens', '5 marks: derive the lens maker’s formula and the lens equation'],
        lab: 'bench'
      },
      {
        id: 'power', icon: '👓', name: 'Power of a lens, lenses in contact, silvered lens', sec: '6.6.5 to 6.6.7',
        idea: '<p>The <b>power</b> of a lens is its ability to converge or diverge light: <b>P = 1/f</b>, with f in metres. The unit is the <b>dioptre (D)</b> = 1 m⁻¹. A converging lens has positive power, a diverging lens negative power. A shorter focal length means a more powerful lens. From the lens maker’s formula, P = (n − 1)(1/R₁ − 1/R₂).</p>' +
          '<p>For <b>thin lenses in contact</b>, the image formed by the first lens is the object for the second. The pair acts as a single lens with <b>1/f = 1/f₁ + 1/f₂ + ...</b>, so the powers simply add: <b>P = P₁ + P₂ + ...</b> (with signs). The total magnification is the product m = m₁ × m₂. For two lenses some distance apart, find the image of the first lens, then use it as the object of the second.</p>' +
          '<p>A <b>silvered lens</b> has one face silvered. Light passes through the lens, reflects at the silvered face and passes through the lens again, so it behaves as a <b>mirror</b> of power <b>P = 2P<sub>l</sub> + P<sub>m</sub></b>, where P<sub>l</sub> is the power of the lens and P<sub>m</sub> that of the silvered face as a mirror. With the book’s signs, P = 1/(−f), P<sub>l</sub> = 1/f<sub>l</sub> and P<sub>m</sub> = 1/(−f<sub>m</sub>); object and image then obey the mirror equation.</p>',
        fig: FIG_CONTACT,
        cap: 'Two thin lenses in contact. Lens 1 alone would form the image I′; that image is the object for lens 2, which forms the final image I. The pair acts as one lens with 1/f = 1/f₁ + 1/f₂.',
        f: [
          ['Power', '$P=\\frac{1}{f}$ (f in metres); unit dioptre, 1 D = 1 m⁻¹'],
          ['Power from the radii', '$P=(n-1)\\left(\\frac{1}{R_1}-\\frac{1}{R_2}\\right)$'],
          ['Lenses in contact', '$\\frac{1}{f}=\\frac{1}{f_1}+\\frac{1}{f_2}+\\dots$'],
          ['Powers add', '$P=P_1+P_2+\\dots$ (algebraic sum)'],
          ['Magnification of a combination', '$m=m_1\\times m_2\\times\\dots$'],
          ['Silvered lens', '$P=2P_l+P_m$, with $\\frac{1}{-f}=\\frac{2}{f_l}+\\frac{1}{-f_m}$']
        ],
        der: [
          { h: 'Equivalent focal length of thin lenses in contact', steps: [
            'Two thin lenses of focal lengths f₁ and f₂ are in contact, with a common optical centre P. An object O is at distance u.',
            'Lens 1 alone forms the image I′ at v′: $\\frac{1}{v^{\\prime}}-\\frac{1}{u}=\\frac{1}{f_1}$.',
            'I′ is the object for lens 2, which forms the final image I at v: $\\frac{1}{v}-\\frac{1}{v^{\\prime}}=\\frac{1}{f_2}$.',
            'Adding the two equations: $\\frac{1}{v}-\\frac{1}{u}=\\frac{1}{f_1}+\\frac{1}{f_2}$.',
            'If the pair is replaced by one lens of focal length f that forms the same image, 1/v − 1/u = 1/f. Comparing, 1/f = 1/f₁ + 1/f₂, and for n lenses 1/f = Σ 1/fᵢ.',
            'In powers, P = P₁ + P₂ + ... . The total magnification is m = (v′/u)(v/v′) = m₁ m₂.'
          ], res: '$\\frac{1}{f}=\\frac{1}{f_1}+\\frac{1}{f_2}$, $P=P_1+P_2$, $m=m_1m_2$' },
          { h: 'Power of a silvered lens', steps: [
            'Light falling on the lens passes through it (power P<sub>l</sub>), is reflected by the silvered surface acting as a mirror (power P<sub>m</sub>), and passes through the lens again (P<sub>l</sub>).',
            'The arrangement is equivalent to a mirror whose power is the sum of the three: P = P<sub>l</sub> + P<sub>m</sub> + P<sub>l</sub> = 2P<sub>l</sub> + P<sub>m</sub>.',
            'With the sign convention, the equivalent mirror has P = 1/(−f), the lens P<sub>l</sub> = 1/f<sub>l</sub> and the silvered face P<sub>m</sub> = 1/(−f<sub>m</sub>).',
            'So $\\frac{1}{-f}=\\frac{2}{f_l}+\\frac{1}{-f_m}$. The object and image distances then follow the mirror equation 1/v + 1/u = 1/f.'
          ], res: '$P=2P_l+P_m$' }
        ],
        ex: [
          ['Find the power of (i) a convex lens of focal length 25 cm and (ii) a concave lens of focal length 50 cm. Find the focal length when the two are in contact.', '<p>(i) P = 1/f = 1/(+0.25 m) = <b>+4 D</b>. (ii) P = 1/(−0.50 m) = <b>−2 D</b>.</p><p>In contact: P = +4 − 2 = +2 D, f = 1/P = 0.5 m = <b>+50 cm</b> (converging).</p>'],
          ['A convex lens of focal length 20 cm is in contact with a concave lens of focal length 30 cm. Find the focal length and power of the combination.', '<p>$\\frac{1}{f}=\\frac{1}{20}+\\frac{1}{-30}=\\frac{3-2}{60}=\\frac{1}{60}$, f = <b>+60 cm</b>.</p><p>P = 1/0.60 m = <b>+1.67 D</b>.</p>'],
          ['An equiconvex lens (n = 1.5, R = 20 cm) has its second face silvered. Find its focal length as a mirror, and where an object must be placed for the image to form on the object itself.', '<p>Lens: 1/f<sub>l</sub> = 0.5(1/20 + 1/20) = 1/20, f<sub>l</sub> = 20 cm. Silvered face as a concave mirror: f<sub>m</sub> = −R/2 = −10 cm.</p><p>$\\frac{1}{-f}=\\frac{2}{20}+\\frac{1}{10}=\\frac{1}{5}$, so f = <b>−5 cm</b>: it acts as a concave mirror of focal length 5 cm (P = 20 D).</p><p>The image falls on the object when the object is at the centre of curvature: u = 2f = <b>−10 cm</b>, 10 cm in front of the lens.</p>'],
          ['Two convex lenses of focal lengths 20 cm and 10 cm are placed 80 cm apart on the same axis. An object 2 mm high is 30 cm in front of the first lens. Find the final image.', '<p>Lens 1: u = −30, f = 20: 1/v₁ = 1/20 − 1/30 = 1/60, v₁ = +60 cm, m₁ = 60/(−30) = −2.</p><p>This image is 80 − 60 = 20 cm in front of lens 2: u₂ = −20 cm, f₂ = 10: 1/v₂ = 1/10 − 1/20 = 1/20, v₂ = <b>+20 cm</b>, m₂ = 20/(−20) = −1.</p><p>m = m₁ m₂ = (−2)(−1) = +2; final image <b>4 mm high, 20 cm beyond lens 2</b>, real and erect with respect to the object (inverted twice).</p>']
        ],
        rules: [
          ['Change f to metres before P = 1/f.', 'f = 25 cm gives P = 1/0.25 = 4 D, not 1/25.'],
          ['Powers add, focal lengths do not.', 'Add 1/f values or P values; the combination of 20 cm and 30 cm lenses is not 50 cm.'],
          ['For lenses in contact, multiply magnifications.', 'For separated lenses, first find where the first image falls relative to the second lens.']
        ],
        hooks: [
          ['“Dioptre = per metre”', 'A +2 D lens has f = 0.5 m.'],
          ['Silvered lens: lens twice, mirror once', 'P = 2P<sub>l</sub> + P<sub>m</sub>: light crosses the glass twice.']
        ],
        mist: [
          'Using f in centimetres in P = 1/f.',
          'Adding focal lengths of lenses in contact.',
          'Counting the lens power only once in a silvered lens.',
          'Forgetting the sign of a concave lens’s power.'
        ],
        board: 'Part I asks the power of a combination or the unit of power. Part III asks the derivation for lenses in contact. Part IV problems use a silvered lens or two lenses apart.',
        ask: ['1 mark: power of a +4 D and −2 D lens in contact', '2 marks: define power and dioptre', '3 marks: derive 1/f = 1/f₁ + 1/f₂', '3 marks: focal length of a silvered lens'],
        lab: 'mlcalc'
      },
      {
        id: 'prism', icon: '🔺', name: 'Prism: angle of deviation and minimum deviation', sec: '6.7, 6.7.1 to 6.7.3',
        idea: '<p>A <b>prism</b> is a block of glass with two refracting faces inclined at an angle A, the <b>angle of the prism</b> (apex angle). A ray PQ falls on the first face at Q with angle of incidence i₁, refracts at r₁, meets the second face at R with internal angle r₂ and emerges at angle i₂. Unlike a slab, the faces are not parallel, so the emergent ray is turned towards the base. The angle between the incident ray produced and the emergent ray is the <b>angle of deviation d</b>.</p>' +
          '<p>From the geometry, <b>r₁ + r₂ = A</b> and <b>d = i₁ + i₂ − A</b>. As i₁ is increased from a small value, d first <b>decreases</b>, reaches a least value D, the <b>angle of minimum deviation</b>, and then increases again. At minimum deviation the ray passes <b>symmetrically</b>: i₁ = i₂, r₁ = r₂ = A/2, and the ray inside the prism is <b>parallel to the base</b> (for an isosceles prism). This gives the <b>prism formula</b> for the refractive index:</p><p style="text-align:center">$n=\\frac{\\sin\\left(\\frac{A+D}{2}\\right)}{\\sin\\left(\\frac{A}{2}\\right)}$</p><p>Measuring A and D with a spectrometer is the standard way to find the refractive index of a prism in the laboratory.</p>',
        fig: FIG_PRISM,
        cap: 'Refraction through a prism. The normals at Q and R meet at N; the incident ray produced and the emergent ray produced backwards meet at M, where the deviation d is marked. Here n = 1.5, A = 60° and i₁ = 50°.',
        f: [
          ['Angle of the prism', '$r_1+r_2=A$'],
          ['Angle of deviation', '$d=i_1+i_2-A$'],
          ['At minimum deviation', '$i_1=i_2=i$, $r_1=r_2=\\frac{A}{2}$, $i=\\frac{A+D}{2}$; ray inside parallel to the base'],
          ['Prism formula', '$n=\\frac{\\sin\\left(\\frac{A+D}{2}\\right)}{\\sin\\left(\\frac{A}{2}\\right)}$'],
          ['Graph of d against i', 'falls, reaches the minimum D, then rises; one value of d (except D) occurs for two values of i (i₁ and i₂ swapped)'],
          ['Equilateral glass prism', 'A = 60°, n = 1.5 gives D ≈ 37.2°']
        ],
        der: [
          { h: 'Angle of deviation produced by a prism', steps: [
            'A ray PQ falls on face AB of the prism at Q (angle of incidence i₁, angle of refraction r₁) and leaves face AC at R (internal angle r₂, angle of emergence i₂). The normals at Q and R meet at N; the incident ray produced and the emergent ray produced backwards meet at M (draw the figure).',
            'Deviation at the first face: d₁ = i₁ − r₁. Deviation at the second face: d₂ = i₂ − r₂.',
            'Total deviation: d = d₁ + d₂ = (i₁ + i₂) − (r₁ + r₂).',
            'In the quadrilateral AQNR, the angles at Q and R are 90° each (the normals meet the faces at right angles), so A + ∠QNR = 180°.',
            'In triangle QNR, r₁ + r₂ + ∠QNR = 180°. Comparing the two equations: r₁ + r₂ = A.',
            'Substituting in step 3: d = i₁ + i₂ − A.'
          ], res: '$r_1+r_2=A$ and $d=i_1+i_2-A$' },
          { h: 'Refractive index of the material of a prism (prism formula)', steps: [
            'At minimum deviation the ray passes symmetrically: i₁ = i₂ = i and r₁ = r₂ = r, and d = D.',
            'From r₁ + r₂ = A: 2r = A, so r = A/2.',
            'From d = i₁ + i₂ − A: D = 2i − A, so i = (A + D)/2.',
            'By Snell’s law at the first face (air to glass): n = sin i / sin r.',
            'Substituting: $n=\\frac{\\sin\\left(\\frac{A+D}{2}\\right)}{\\sin\\left(\\frac{A}{2}\\right)}$.'
          ], res: '$n=\\frac{\\sin\\left(\\frac{A+D}{2}\\right)}{\\sin\\left(\\frac{A}{2}\\right)}$' }
        ],
        ex: [
          ['A ray falls at 50° on one face of an equilateral glass prism (n = 1.5). Find the angle of emergence and the angle of deviation.', '<p>sin r₁ = sin 50°/1.5 = 0.7660/1.5 = 0.5107, r₁ = 30.71°.</p><p>r₂ = A − r₁ = 60° − 30.71° = 29.29°.</p><p>sin i₂ = 1.5 sin 29.29° = 1.5 × 0.4892 = 0.7338, i₂ = <b>47.2°</b>.</p><p>d = i₁ + i₂ − A = 50° + 47.2° − 60° = <b>37.2°</b>.</p>'],
          ['The angle of minimum deviation of a 60° prism is 40°. Find the refractive index of its glass.', '<p>$n=\\frac{\\sin\\left(\\frac{60^{\\circ}+40^{\\circ}}{2}\\right)}{\\sin 30^{\\circ}}=\\frac{\\sin 50^{\\circ}}{0.5}=\\frac{0.7660}{0.5}$.</p><p>n = <b>1.53</b>.</p>'],
          ['Find the angle of minimum deviation for an equilateral prism of refractive index 1.5, and the angle of incidence at which it occurs.', '<p>sin((A + D)/2) = n sin(A/2) = 1.5 × sin 30° = 0.75.</p><p>(A + D)/2 = sin⁻¹(0.75) = 48.59°, so i = <b>48.6°</b> and D = 2 × 48.59° − 60° = <b>37.2°</b>.</p><p>Compare with the first example: at i₁ = 50° the deviation is only a little more, because the curve is flat near the minimum.</p>']
        ],
        rules: [
          ['r₁ + r₂ = A always; i₁ + i₂ = A + d always.', 'These hold for any ray that gets through, not only at minimum deviation.'],
          ['Minimum deviation means a symmetric path.', 'Use i = (A + D)/2 and r = A/2 only at minimum deviation.']
        ],
        hooks: [
          ['“Half of A plus D over half of A”', 'n = sin((A + D)/2)/sin(A/2).'],
          ['The U-shaped curve', 'd against i falls and rises like a U; the bottom of the U is D.']
        ],
        mist: [
          'Writing d = i₁ + i₂ + A, or r₁ − r₂ = A.',
          'Using r = A/2 when the prism is not at minimum deviation.',
          'Taking sin(A + D)/2 instead of sin((A + D)/2).',
          'Saying the deviation keeps falling as i increases.'
        ],
        board: 'The prism derivation (d = i₁ + i₂ − A and the prism formula) is a frequent 5-mark question. Part I asks the conditions at minimum deviation or n from A and D; Part III asks the d against i graph.',
        ask: ['1 mark: refractive index for A = 60°, D = 30°', '2 marks: conditions at minimum deviation', '3 marks: draw and explain the d against i graph', '5 marks: derive d = i₁ + i₂ − A and the prism formula'],
        lab: 'devgraph'
      },
      {
        id: 'disp', icon: '🌈', name: 'Dispersion, dispersive power and scattering', sec: '6.7.4 to 6.7.6',
        idea: '<p><b>Dispersion</b> is the splitting of white light into its colours (VIBGYOR) by a prism. The refractive index of glass is different for different colours: <b>largest for violet</b> and <b>smallest for red</b>, so violet travels slowest in glass and is deviated most, and red least. In vacuum all colours travel at the same speed c, so vacuum is <b>non-dispersive</b>.</p>' +
          '<p>For a <b>small-angle prism</b> (A and δ small) the prism formula becomes <b>δ = (n − 1)A</b>. The angle between the violet and red rays, δ<sub>V</sub> − δ<sub>R</sub> = (n<sub>V</sub> − n<sub>R</sub>)A, is the <b>angular dispersion</b>. The <b>dispersive power</b> ω is the ratio of the angular dispersion to the mean deviation (taken for a middle colour such as yellow or green): <b>ω = (n<sub>V</sub> − n<sub>R</sub>)/(n − 1)</b>. It has no unit, does not depend on the angle of the prism, and depends only on the material.</p>' +
          '<p><b>Scattering</b>: when sunlight meets particles in the air, part of it is sent off in other directions. For particles much <b>smaller than the wavelength</b> (a ≪ λ), the scattered intensity follows <b>Rayleigh’s law I ∝ 1/λ⁴</b>, so blue and violet are scattered far more than red. Hence: (1) the <b>sky is blue</b> (our eyes are more sensitive to blue than violet, and less violet reaches us); (2) at <b>sunrise and sunset</b> sunlight crosses a much longer path of air, the blue is scattered away and the remaining light reaching us is <b>reddish</b>. For particles <b>larger than the wavelength</b> (a ≫ λ), such as water droplets and dust in clouds, all colours are scattered about equally (non-Rayleigh scattering), so <b>clouds look white</b>. Rain clouds look dark because they are thick with large drops formed on dust particles, so little light gets through them. Without an atmosphere there would be no scattering and the sky would look dark, as astronauts see it.</p>',
        fig: FIG_DISP,
        cap: 'Dispersion by a prism. Glass has a larger refractive index for violet than for red, so violet is deviated more. The spread between the colours is drawn larger than it really is.',
        f: [
          ['Order of deviation', 'violet most, red least (n<sub>V</sub> greater than n<sub>R</sub>)'],
          ['Small-angle prism', '$\\delta=(n-1)A$'],
          ['Angular dispersion', '$\\delta_V-\\delta_R=(n_V-n_R)A$'],
          ['Dispersive power', '$\\omega=\\frac{\\delta_V-\\delta_R}{\\delta}=\\frac{n_V-n_R}{n-1}$; no unit; independent of A'],
          ['Mean refractive index', 'n for a middle colour (yellow or green); if only n<sub>V</sub> and n<sub>R</sub> are given, use $\\frac{n_V+n_R}{2}$'],
          ['Rayleigh scattering', '$I\\propto\\frac{1}{\\lambda^4}$ for particles with a ≪ λ'],
          ['Non-Rayleigh scattering', 'a ≫ λ: all colours scattered alike (white clouds)']
        ],
        der: [
          { h: 'Dispersive power of the material of a prism', steps: [
            'For a prism of small angle A, the deviation δ is also small. The prism formula becomes $n=\\frac{\\sin\\frac{A+\\delta}{2}}{\\sin\\frac{A}{2}}\\approx\\frac{(A+\\delta)/2}{A/2}=\\frac{A+\\delta}{A}$, since sin θ ≈ θ for small θ.',
            'So nA = A + δ, giving δ = (n − 1)A.',
            'For violet and red light: δ<sub>V</sub> = (n<sub>V</sub> − 1)A and δ<sub>R</sub> = (n<sub>R</sub> − 1)A. The angular dispersion is δ<sub>V</sub> − δ<sub>R</sub> = (n<sub>V</sub> − n<sub>R</sub>)A.',
            'For the mean colour (refractive index n), the mean deviation is δ = (n − 1)A.',
            'Dispersive power is angular dispersion divided by mean deviation: $\\omega=\\frac{\\delta_V-\\delta_R}{\\delta}=\\frac{(n_V-n_R)A}{(n-1)A}$.',
            'A cancels, so ω = (n<sub>V</sub> − n<sub>R</sub>)/(n − 1): it depends only on the material, not on the angle of the prism. Being a ratio of angles, it has no unit.'
          ], res: '$\\omega=\\frac{n_V-n_R}{n-1}$' }
        ],
        ex: [
          ['The refractive indices of a glass for violet and red light are 1.66 and 1.64, and for the mean colour 1.65. Find the dispersive power.', '<p>$\\omega=\\frac{n_V-n_R}{n-1}=\\frac{1.66-1.64}{1.65-1}=\\frac{0.02}{0.65}$.</p><p>ω = <b>0.0308</b> (no unit).</p>'],
          ['A thin prism of angle 5° is made of the glass in the last example. Find the deviation of violet, red and mean light, and the angular dispersion.', '<p>δ<sub>V</sub> = (1.66 − 1) × 5° = <b>3.30°</b>; δ<sub>R</sub> = (1.64 − 1) × 5° = <b>3.20°</b>; δ = (1.65 − 1) × 5° = <b>3.25°</b>.</p><p>Angular dispersion = 3.30° − 3.20° = <b>0.10°</b>. Check: ω = 0.10/3.25 = 0.0308.</p>'],
          ['Compare the intensity of scattering of violet light (400 nm) and red light (700 nm) by air molecules.', '<p>Rayleigh’s law: I ∝ 1/λ⁴, so I<sub>violet</sub>/I<sub>red</sub> = (λ<sub>red</sub>/λ<sub>violet</sub>)⁴ = (700/400)⁴ = 1.75⁴.</p><p>Ratio ≈ <b>9.4</b>: violet light is scattered about nine times as strongly as red (blue, at about 450 nm, about six times).</p>']
        ],
        rules: [
          ['Violet bends most because n<sub>V</sub> is largest.', 'In vacuum there is no dispersion: every colour travels at c.'],
          ['Rayleigh’s 1/λ⁴ law needs particles much smaller than λ.', 'Big particles (clouds, dust, fog) scatter all colours almost equally.'],
          ['ω depends on the material only.', 'The angular dispersion δ<sub>V</sub> − δ<sub>R</sub> does depend on A.']
        ],
        hooks: [
          ['Small makes blue, big makes white', 'Tiny molecules: blue sky. Big droplets: white clouds.'],
          ['“Spread over mean”', 'Dispersive power = spread of colours divided by the mean deviation.']
        ],
        mist: [
          'Saying red is deviated most because it has the longest wavelength.',
          'Writing I ∝ λ⁴ instead of 1/λ⁴.',
          'Saying the sky is blue because the sea reflects it.',
          'Thinking dispersive power has a unit or depends on the angle of the prism.'
        ],
        board: 'Part III asks the derivation of dispersive power or why the sky is blue and the sunset red. Part I asks the Rayleigh law, the colour deviated most, or why clouds are white. A 2-mark question often asks why the sky looks dark to astronauts.',
        ask: ['1 mark: Rayleigh’s law of scattering', '2 marks: why clouds are white', '3 marks: derive ω = (n<sub>V</sub> − n<sub>R</sub>)/(n − 1)', '3 marks: blue sky and red sunset'],
        lab: 'sort'
      }
    ],
    sheet: [
      { h: 'Formulas: reflection and mirrors', head: ['Quantity', 'Formula', 'Notes'], rows: [
        ['Deviation on reflection', '$d=180^{\\circ}-2i=2\\alpha$', 'α = glancing angle'],
        ['Rotating mirror', 'reflected ray turns 2θ', 'incident ray fixed'],
        ['Inclined mirrors', '$n=\\frac{360^{\\circ}}{\\theta}-1$ or $\\frac{360^{\\circ}}{\\theta}$', 'see the rule for odd 360°/θ'],
        ['Focal length', '$f=\\frac{R}{2}$', 'paraxial rays'],
        ['Mirror equation', '$\\frac{1}{v}+\\frac{1}{u}=\\frac{1}{f}$', 'Cartesian signs'],
        ['Magnification (mirror)', '$m=\\frac{h^{\\prime}}{h}=-\\frac{v}{u}=\\frac{f}{f-u}=\\frac{f-v}{f}$', 'negative: real, inverted']
      ] },
      { h: 'Formulas: speed of light, refraction and TIR', head: ['Quantity', 'Formula', 'Notes'], rows: [
        ['Fizeau’s method', '$v=\\frac{2dN\\omega}{\\pi}$', 'first eclipse at ω'],
        ['Refractive index', '$n=\\frac{c}{v}$', 'no unit'],
        ['Optical path', '$d^{\\prime}=nd$', 'same time as d in the medium'],
        ['Snell’s law', '$n_1\\sin i=n_2\\sin r$', 'relative index $n_{21}=\\frac{n_2}{n_1}$'],
        ['Apparent depth', '$d^{\\prime}=\\frac{d}{n}$', 'shift $d\\left(1-\\frac{1}{n}\\right)$'],
        ['Critical angle', '$\\sin i_c=\\frac{n_2}{n_1}=\\frac{1}{n}$', 'denser to rarer'],
        ['Snell’s window', '$R=\\frac{d}{\\sqrt{n^2-1}}$', 'angle of view 2i<sub>c</sub>'],
        ['Optical fibre', '$\\sin i_a=\\frac{\\sqrt{n_1^2-n_2^2}}{n_3}$', '$NA=\\sqrt{n_1^2-n_2^2}$'],
        ['Glass slab', '$L=t\\frac{\\sin(i-r)}{\\cos r}$', 'lateral displacement']
      ] },
      { h: 'Formulas: spherical surface, lenses, prism and dispersion', head: ['Quantity', 'Formula', 'Notes'], rows: [
        ['Single spherical surface', '$\\frac{n_2}{v}-\\frac{n_1}{u}=\\frac{n_2-n_1}{R}$', 'air to glass: $\\frac{n}{v}-\\frac{1}{u}=\\frac{n-1}{R}$'],
        ['Lens maker’s formula', '$\\frac{1}{f}=(n-1)\\left(\\frac{1}{R_1}-\\frac{1}{R_2}\\right)$', 'in a medium: $\\frac{n_2}{n_1}-1$'],
        ['Lens equation', '$\\frac{1}{v}-\\frac{1}{u}=\\frac{1}{f}$', 'Cartesian signs'],
        ['Magnification (lens)', '$m=\\frac{v}{u}=\\frac{f}{f+u}=\\frac{f-v}{f}$', 'negative: real, inverted'],
        ['Power', '$P=\\frac{1}{f}$', 'f in m; dioptre'],
        ['Lenses in contact', '$\\frac{1}{f}=\\frac{1}{f_1}+\\frac{1}{f_2}$, $P=P_1+P_2$', '$m=m_1m_2$'],
        ['Silvered lens', '$P=2P_l+P_m$', 'acts as a mirror'],
        ['Prism', '$r_1+r_2=A$, $d=i_1+i_2-A$', 'minimum deviation: symmetric path'],
        ['Prism formula', '$n=\\frac{\\sin\\left(\\frac{A+D}{2}\\right)}{\\sin\\left(\\frac{A}{2}\\right)}$', 'D: angle of minimum deviation'],
        ['Thin prism', '$\\delta=(n-1)A$', 'small A'],
        ['Dispersive power', '$\\omega=\\frac{n_V-n_R}{n-1}$', 'no unit'],
        ['Rayleigh scattering', '$I\\propto\\frac{1}{\\lambda^4}$', 'a ≪ λ']
      ] },
      { h: 'Signs, units and constants', head: ['Item', 'Value or rule'], rows: [
        ['Cartesian sign convention', 'light from left to right; distances from the pole or optical centre; along the incident light positive, against it negative; heights up positive, down negative'],
        ['Concave mirror / convex mirror', 'f, R negative / f, R positive'],
        ['Convex lens / concave lens', 'f, P positive / f, P negative'],
        ['Speed of light in vacuum', '$c=3\\times10^{8}\\,\\text{m s}^{-1}$'],
        ['Refractive indices', 'air 1.0003, water 1.33, glass 1.52, diamond 2.42 (book Table 6.2)'],
        ['Critical angles', 'water 48.6°, crown glass 40.5°, diamond 24.4°'],
        ['Unit of power', 'dioptre (D) = m⁻¹'],
        ['No unit', 'refractive index, magnification, dispersive power, numerical aperture']
      ] },
      { h: 'Definitions and laws', head: ['Term', 'Meaning'], rows: [
        ['Paraxial rays', 'rays close to the principal axis making small angles with it'],
        ['Principal focus (mirror)', 'point where rays parallel to the axis meet, or appear to diverge from, after reflection'],
        ['Primary and secondary focus (lens)', 'F₁: object point giving parallel emergent rays; F₂: point where parallel rays converge or appear to diverge from'],
        ['Optical path', 'distance light would travel in vacuum in the time it takes to cross a medium'],
        ['Critical angle', 'angle of incidence in the denser medium for which the angle of refraction is 90°'],
        ['Total internal reflection', 'complete reflection of light going from denser to rarer at more than the critical angle'],
        ['Principle of reversibility', 'a reversed ray retraces its path through reflections and refractions'],
        ['Angle of minimum deviation', 'least angle of deviation of a prism; the ray then passes symmetrically'],
        ['Dispersion', 'splitting of white light into its colours because n depends on colour'],
        ['Dispersive power', 'ratio of angular dispersion to mean deviation'],
        ['Rayleigh scattering', 'scattering by particles much smaller than the wavelength, with intensity ∝ 1/λ⁴']
      ] }
    ],
    labs: [
      { id: 'bench', icon: '🔦', title: 'Optics bench: mirrors and lenses', desc: 'Pick a concave or convex mirror or lens, slide the object distance and the focal length, and watch the rays and the image move. The numbers use the Cartesian sign convention: 1/v + 1/u = 1/f for mirrors and 1/v − 1/u = 1/f for lenses.', type: 'optics', modes: ['cmirror', 'vmirror', 'vlens', 'clens'] },
      {
        id: 'mlcalc', icon: '📐', title: 'Mirror and lens calculator', desc: 'New numbers every time: the mirror equation for concave and convex mirrors, image height, the single spherical surface, the lens maker’s formula, the lens equation and lenses in contact, all with Cartesian signs.', type: 'calc',
        gens: [
          { name: 'Concave mirror: find v', gen: function (R) {
            var fa = R.pick([10, 12, 15, 20, 25]), k = R.pick([0.5, 1.5, 2, 2.5, 3, 4]), U = k * fa, v = fa * U / (fa - U), m = -v / -U;
            return { q: 'An object is placed <b>' + fm(U) + ' cm</b> in front of a <b>concave mirror</b> of focal length <b>' + fa + ' cm</b>. Find the image distance v, with its sign.', ans: v, unit: 'cm', dp: 2,
              steps: 'Signs: u = −' + fm(U) + ' cm, f = −' + fa + ' cm (concave mirror).<br>1/v = 1/f − 1/u = −1/' + fa + ' + 1/' + fm(U) + ' = (' + fm(fa - U) + ')/(' + fm(fa * U) + ').<br>v = <b>' + sg(v) + ' cm</b>. m = −v/u = ' + sg(m) + '. ' + (v < 0 ? 'Negative v: the image is in front of the mirror, real and inverted.' : 'Positive v: the image is behind the mirror, virtual, erect and enlarged.') }; } },
          { name: 'Convex mirror: find v', gen: function (R) {
            var fa = R.pick([10, 15, 20, 30]), U = R.pick([10, 15, 20, 30, 40, 60]), v = fa * U / (fa + U), m = -v / -U;
            return { q: 'An object is placed <b>' + U + ' cm</b> in front of a <b>convex mirror</b> of radius of curvature <b>' + 2 * fa + ' cm</b>. Find the image distance v, with its sign.', ans: v, unit: 'cm', dp: 2,
              steps: 'f = R/2 = +' + fa + ' cm (convex mirror), u = −' + U + ' cm.<br>1/v = 1/f − 1/u = 1/' + fa + ' + 1/' + U + ' = ' + (fa + U) + '/' + fa * U + '.<br>v = <b>' + sg(v) + ' cm</b>: behind the mirror, virtual and erect. m = −v/u = ' + sg(m) + ' (diminished).' }; } },
          { name: 'Mirror: image height', gen: function (R) {
            var fa = R.pick([10, 15, 20]), k = R.pick([1.5, 2, 3, 0.5]), U = k * fa, v = fa * U / (fa - U), m = -v / -U, h = R.pick([1, 2, 3, 4, 5]);
            return { q: 'A <b>' + h + ' cm</b> tall object stands <b>' + fm(U) + ' cm</b> in front of a concave mirror of focal length <b>' + fa + ' cm</b>. Find the height h′ of the image, with its sign.', ans: m * h, unit: 'cm', dp: 2,
              steps: 'u = −' + fm(U) + ' cm, f = −' + fa + ' cm. m = f/(f − u) = (−' + fa + ')/(−' + fa + ' + ' + fm(U) + ') = ' + sg(m) + '.<br>(Check: v = ' + sg(v) + ' cm and −v/u = ' + sg(m) + '.)<br>h′ = m h = ' + sg(m) + ' × ' + h + ' = <b>' + sg(m * h) + ' cm</b>. ' + (m < 0 ? 'Negative: real and inverted.' : 'Positive: virtual and erect.') }; } },
          { name: 'Single spherical surface', gen: function (R) {
            var Rr = R.pick([10, 15, 20, 25]), U = R.pick([30, 40, 60, 80, 100, 12, 15]); if (Math.abs(U - 2 * Rr) < 0.5) U = U + 10; var rhs = 0.5 / Rr - 1 / U, v = 1.5 / rhs;
            return { q: 'A glass rod (n = 1.5) has a convex end of radius <b>' + Rr + ' cm</b>. A point object in air is <b>' + U + ' cm</b> from the pole on the axis. Find the image distance v.', ans: v, unit: 'cm', dp: 2,
              steps: 'n₁ = 1, n₂ = 1.5, u = −' + U + ' cm, R = +' + Rr + ' cm.<br>n₂/v − n₁/u = (n₂ − n₁)/R: 1.5/v = 0.5/' + Rr + ' − 1/' + U + ' = ' + fm(rhs, 5) + '.<br>v = 1.5/' + fm(rhs, 5) + ' = <b>' + sg(v) + ' cm</b>. ' + (v > 0 ? 'Positive: a real image inside the glass.' : 'Negative: a virtual image on the object side, in air.') }; } },
          { name: 'Lens maker’s formula', gen: function (R) {
            var n = R.pick([1.5, 1.6, 1.52]), a = R.pick([10, 15, 20, 30]), b = R.pick([15, 20, 30, 40]), kind = R.pick(['biconvex', 'biconcave', 'plano-convex']), R1 = kind === 'biconcave' ? -a : a, inv2 = kind === 'plano-convex' ? 0 : (kind === 'biconvex' ? -1 / b : 1 / b), invf = (n - 1) * (1 / R1 - inv2), f = 1 / invf;
            var desc = kind === 'plano-convex' ? 'a <b>plano-convex</b> lens whose curved face has radius <b>' + a + ' cm</b>' : 'a <b>' + kind + '</b> lens with radii of curvature <b>' + a + ' cm</b> and <b>' + b + ' cm</b>';
            return { q: 'Find the focal length of ' + desc + ', made of glass of refractive index <b>' + n + '</b>, in air.', ans: f, unit: 'cm', dp: 2,
              steps: 'Signs: R₁ = ' + sg(R1) + ' cm, ' + (kind === 'plano-convex' ? 'R₂ = ∞ (flat face), so 1/R₂ = 0' : 'R₂ = ' + (kind === 'biconvex' ? '−' : '+') + b + ' cm') + '.<br>1/f = (n − 1)(1/R₁ − 1/R₂) = ' + fm(n - 1, 2) + ' × (' + fm(1 / R1, 5) + ' − (' + fm(inv2, 5) + ')) = ' + fm(invf, 5) + ' cm⁻¹.<br>f = <b>' + sg(f) + ' cm</b>: ' + (f > 0 ? 'a converging lens.' : 'a diverging lens.') }; } },
          { name: 'Lens equation: find v', gen: function (R) {
            var cx = R.int(0, 2) > 0, fa = R.pick([10, 15, 20, 25]), k = R.pick([0.5, 1.5, 2, 3, 4]), U = k * fa, f = cx ? fa : -fa, v = 1 / (1 / f - 1 / U), m = v / -U;
            return { q: 'An object is placed <b>' + fm(U) + ' cm</b> from a <b>' + (cx ? 'convex' : 'concave') + ' lens</b> of focal length <b>' + fa + ' cm</b>. Find the image distance v, with its sign.', ans: v, unit: 'cm', dp: 2,
              steps: 'u = −' + fm(U) + ' cm, f = ' + sg(f) + ' cm.<br>1/v = 1/f + 1/u = ' + fm(1 / f, 5) + ' − ' + fm(1 / U, 5) + ' = ' + fm(1 / f - 1 / U, 5) + '.<br>v = <b>' + sg(v) + ' cm</b>, m = v/u = ' + sg(m) + '. ' + (v > 0 ? 'Real and inverted, on the other side of the lens.' : 'Virtual and erect, on the same side as the object.') }; } },
          { name: 'Lenses in contact: power', gen: function (R) {
            var f1 = R.pick([10, 20, 25, 40, 50]), f2 = R.pick([20, 25, 40, 50, 100]) * (R.int(0, 1) ? 1 : -1); if (f1 + f2 === 0) f2 = -100; var P = 100 / f1 + 100 / f2;
            return { q: 'A lens of focal length <b>' + sg(f1) + ' cm</b> is placed in contact with a lens of focal length <b>' + sg(f2) + ' cm</b>. Find the power of the combination.', ans: P, unit: 'D', dp: 2,
              steps: 'P₁ = 1/f₁ = 1/(' + sg(f1 / 100) + ' m) = ' + sg(100 / f1) + ' D; P₂ = 1/(' + sg(f2 / 100) + ' m) = ' + sg(100 / f2) + ' D.<br>P = P₁ + P₂ = <b>' + sg(P) + ' D</b>, so f = 1/P = ' + sg(100 / P) + ' cm (' + (P > 0 ? 'converging' : 'diverging') + ').' }; } }
        ]
      },
      {
        id: 'rcalc', icon: '🧮', title: 'Reflection and refraction calculator', desc: 'New numbers every time: deviation by reflection, Fizeau’s method, speed in a medium, Snell’s law, apparent depth, critical angle, Snell’s window, the acceptance angle of a fibre and the lateral shift of a slab.', type: 'calc',
        gens: [
          { name: 'Deviation by reflection', gen: function (R) { var i = R.int(10, 80);
            return { q: 'A ray strikes a plane mirror at an angle of incidence of <b>' + i + '°</b>. Find the angle of deviation.', ans: 180 - 2 * i, unit: '°', dp: 0,
              steps: 'd = 180° − 2i = 180° − 2 × ' + i + '° = <b>' + (180 - 2 * i) + '°</b>. (Glancing angle α = ' + (90 - i) + '°, and 2α gives the same.)' }; } },
          { name: 'Fizeau’s method', gen: function (R) { var d = R.pick([8, 8.6, 9, 10]) * 1000, N = R.pick([500, 600, 720]), w = Math.round(Math.PI * 3e8 / (2 * d * N) * R.real(0.98, 1.02, 3) * 10) / 10, v = 2 * d * N * w / Math.PI;
            return { q: 'In Fizeau’s experiment the wheel has <b>' + N + '</b> teeth and the mirror is <b>' + fm(d / 1000, 1) + ' km</b> away. The light is first eclipsed at <b>' + w + ' rad s⁻¹</b>. Find the speed of light, as a number times 10⁸ m s⁻¹.', ans: v / 1e8, unit: '× 10⁸ m s⁻¹', dp: 3, tol: 0.01,
              steps: 'v = 2dNω/π = (2 × ' + d + ' × ' + N + ' × ' + w + ')/3.1416 = ' + fm(v / 1e8, 3) + ' × 10⁸ m s⁻¹.<br>Answer: <b>' + fm(v / 1e8, 3) + '</b> × 10⁸ m s⁻¹.' }; } },
          { name: 'Speed in a medium', gen: function (R) { var md = R.pick([['water', 1.33], ['glass', 1.5], ['crown glass', 1.52], ['flint glass', 1.65], ['diamond', 2.42], ['kerosene', 1.44]]);
            return { q: 'The refractive index of <b>' + md[0] + '</b> is <b>' + md[1] + '</b>. Find the speed of light in it, as a number times 10⁸ m s⁻¹ (c = 3 × 10⁸ m s⁻¹).', ans: 3 / md[1], unit: '× 10⁸ m s⁻¹', dp: 3,
              steps: 'n = c/v, so v = c/n = 3 × 10⁸/' + md[1] + ' = <b>' + fm(3 / md[1], 3) + ' × 10⁸ m s⁻¹</b>.' }; } },
          { name: 'Snell’s law: angle of refraction', gen: function (R) { var i = R.pick([20, 30, 40, 45, 50, 60, 70]), n = R.pick([1.33, 1.5, 1.6, 2.42]), sr = sind(i) / n, r = asind(sr);
            return { q: 'A ray goes from air into a medium of refractive index <b>' + n + '</b> at an angle of incidence of <b>' + i + '°</b>. Find the angle of refraction.', ans: r, unit: '°', dp: 1, tol: 0.01,
              steps: 'n₁ sin i = n₂ sin r: sin r = sin ' + i + '°/' + n + ' = ' + fm(sind(i), 4) + '/' + n + ' = ' + fm(sr, 4) + '.<br>r = sin⁻¹(' + fm(sr, 4) + ') = <b>' + fm(r, 1) + '°</b>. Deviation = i − r = ' + fm(i - r, 1) + '°.' }; } },
          { name: 'Apparent depth', gen: function (R) { var d = R.pick([30, 45, 60, 80, 90, 120, 150]), md = R.pick([['water', 4 / 3, '4/3'], ['glass', 1.5, '1.5'], ['a liquid', 1.25, '1.25']]), dd = d / md[1];
            return { q: 'A coin lies at the bottom of <b>' + d + ' cm</b> of ' + md[0] + ' (n = ' + md[2] + '). Find its apparent depth when seen from directly above.', ans: dd, unit: 'cm', dp: 2,
              steps: 'd′ = d/n = ' + d + '/(' + md[2] + ') = <b>' + fm(dd) + ' cm</b>. The coin seems raised by ' + fm(d - dd) + ' cm.' }; } },
          { name: 'Critical angle', gen: function (R) { var p = R.pick([['glass', 1.5, 'air', 1], ['water', 1.33, 'air', 1], ['diamond', 2.42, 'air', 1], ['glass', 1.5, 'water', 1.33], ['flint glass', 1.65, 'air', 1], ['diamond', 2.42, 'water', 1.33]]), s = p[3] / p[1], ic = asind(s);
            return { q: 'Find the critical angle for light going from <b>' + p[0] + '</b> (n = ' + p[1] + ') into <b>' + p[2] + '</b>' + (p[3] === 1 ? '' : ' (n = ' + p[3] + ')') + '.', ans: ic, unit: '°', dp: 1, tol: 0.01,
              steps: 'sin i<sub>c</sub> = n₂/n₁ = ' + p[3] + '/' + p[1] + ' = ' + fm(s, 4) + '.<br>i<sub>c</sub> = sin⁻¹(' + fm(s, 4) + ') = <b>' + fm(ic, 1) + '°</b>.' }; } },
          { name: 'Snell’s window', gen: function (R) { var d = R.pick([1, 2, 3, 4, 5, 6, 8]), n = 4 / 3, Rr = d / Math.sqrt(n * n - 1);
            return { q: 'A small bulb is <b>' + d + ' m</b> below the surface of water (n = 4/3). Find the radius of the circle through which its light comes out.', ans: Rr, unit: 'm', dp: 2,
              steps: 'R = d/√(n² − 1) = ' + d + '/√(16/9 − 1) = ' + d + '/√(7/9) = ' + d + ' × 3/√7 = ' + d + ' × 1.134.<br>R = <b>' + fm(Rr) + ' m</b>.' }; } },
          { name: 'Acceptance angle of a fibre', gen: function (R) { var p = R.pick([[1.5, 1.4], [1.6, 1.5], [1.55, 1.45], [1.48, 1.46], [1.62, 1.52], [1.5, 1.3]]), na = Math.sqrt(p[0] * p[0] - p[1] * p[1]), ia = asind(na);
            return { q: 'An optical fibre in air has a core of index <b>' + p[0] + '</b> and a cladding of index <b>' + p[1] + '</b>. Find its acceptance angle.', ans: ia, unit: '°', dp: 1, tol: 0.01,
              steps: 'NA = sin i<sub>a</sub> = √(n₁² − n₂²) = √(' + fm(p[0] * p[0], 4) + ' − ' + fm(p[1] * p[1], 4) + ') = ' + fm(na, 4) + '.<br>i<sub>a</sub> = sin⁻¹(' + fm(na, 4) + ') = <b>' + fm(ia, 1) + '°</b>.' }; } },
          { name: 'Lateral shift in a slab', gen: function (R) { var t = R.pick([2, 3, 4, 5, 6, 8, 10]), i = R.pick([30, 40, 45, 50, 60]), n = R.pick([1.5, 1.6]), r = asind(sind(i) / n), L = t * sind(i - r) / cosd(r);
            return { q: 'A ray strikes a glass slab of thickness <b>' + t + ' cm</b> and refractive index <b>' + n + '</b> at an angle of incidence of <b>' + i + '°</b>. Find the lateral displacement.', ans: L, unit: 'cm', dp: 3,
              steps: 'sin r = sin ' + i + '°/' + n + ' = ' + fm(sind(i) / n, 4) + ', r = ' + fm(r, 2) + '°, i − r = ' + fm(i - r, 2) + '°.<br>L = t sin(i − r)/cos r = ' + t + ' × ' + fm(sind(i - r), 4) + '/' + fm(cosd(r), 4) + ' = <b>' + fm(L, 3) + ' cm</b>.' }; } }
        ]
      },
      {
        id: 'pcalc', icon: '🔺', title: 'Prism and dispersion calculator', desc: 'New numbers every time: the deviation of a ray through a prism, the refractive index from A and D, the angle of minimum deviation, a thin prism and dispersive power.', type: 'calc',
        gens: [
          { name: 'Deviation through a prism', gen: function (R) { var A = R.pick([50, 60]), n = R.pick([1.5, 1.52, 1.6]), i1 = R.pick([40, 45, 50, 55, 60, 65]), r1 = asind(sind(i1) / n), r2 = A - r1, i2 = asind(n * sind(r2)), d = i1 + i2 - A;
            return { q: 'A ray falls at <b>' + i1 + '°</b> on one face of a prism of angle <b>' + A + '°</b> and refractive index <b>' + n + '</b>. Find the angle of deviation.', ans: d, unit: '°', dp: 1, tol: 0.01,
              steps: 'sin r₁ = sin ' + i1 + '°/' + n + ' = ' + fm(sind(i1) / n, 4) + ', r₁ = ' + fm(r1, 2) + '°.<br>r₂ = A − r₁ = ' + A + '° − ' + fm(r1, 2) + '° = ' + fm(r2, 2) + '°.<br>sin i₂ = ' + n + ' × sin ' + fm(r2, 2) + '° = ' + fm(n * sind(r2), 4) + ', i₂ = ' + fm(i2, 2) + '°.<br>d = i₁ + i₂ − A = ' + i1 + '° + ' + fm(i2, 2) + '° − ' + A + '° = <b>' + fm(d, 1) + '°</b>.' }; } },
          { name: 'Refractive index from A and D', gen: function (R) { var A = R.pick([60, 60, 45, 50]), D = R.pick([30, 35, 38, 40, 42, 45]), n = sind((A + D) / 2) / sind(A / 2);
            return { q: 'A prism of angle <b>' + A + '°</b> gives an angle of minimum deviation of <b>' + D + '°</b>. Find the refractive index of its material.', ans: n, unit: '', dp: 3,
              steps: 'n = sin((A + D)/2)/sin(A/2) = sin ' + fm((A + D) / 2, 1) + '°/sin ' + fm(A / 2, 1) + '° = ' + fm(sind((A + D) / 2), 4) + '/' + fm(sind(A / 2), 4) + ' = <b>' + fm(n, 3) + '</b>.' }; } },
          { name: 'Angle of minimum deviation', gen: function (R) { var A = R.pick([60, 50, 45]), n = R.pick([1.4, 1.5, 1.52, 1.6, 1.65]), x = n * sind(A / 2), i = asind(x), D = 2 * i - A;
            return { q: 'Find the angle of minimum deviation for a prism of angle <b>' + A + '°</b> made of glass of refractive index <b>' + n + '</b>.', ans: D, unit: '°', dp: 1, tol: 0.01,
              steps: 'sin((A + D)/2) = n sin(A/2) = ' + n + ' × ' + fm(sind(A / 2), 4) + ' = ' + fm(x, 4) + '.<br>(A + D)/2 = ' + fm(i, 2) + '°, so D = 2 × ' + fm(i, 2) + '° − ' + A + '° = <b>' + fm(D, 1) + '°</b>.' }; } },
          { name: 'Thin prism deviation', gen: function (R) { var A = R.pick([3, 4, 5, 6, 8, 10]), n = R.pick([1.5, 1.52, 1.6, 1.65]);
            return { q: 'Find the deviation produced by a thin prism of angle <b>' + A + '°</b> and refractive index <b>' + n + '</b>.', ans: (n - 1) * A, unit: '°', dp: 2,
              steps: 'δ = (n − 1)A = (' + n + ' − 1) × ' + A + '° = <b>' + fm((n - 1) * A, 2) + '°</b>.' }; } },
          { name: 'Dispersive power', gen: function (R) { var nr = R.pick([1.51, 1.52, 1.6, 1.64]), dv = R.pick([0.01, 0.015, 0.02, 0.03]), nv = Math.round((nr + dv) * 1000) / 1000, n = Math.round((nr + nv) / 2 * 10000) / 10000, w = (nv - nr) / (n - 1);
            return { q: 'For a glass, n<sub>V</sub> = <b>' + nv + '</b> and n<sub>R</sub> = <b>' + nr + '</b>, and the mean refractive index is <b>' + n + '</b>. Find its dispersive power.', ans: w, unit: '', dp: 4,
              steps: 'ω = (n<sub>V</sub> − n<sub>R</sub>)/(n − 1) = (' + nv + ' − ' + nr + ')/(' + n + ' − 1) = ' + fm(nv - nr, 3) + '/' + fm(n - 1, 4) + ' = <b>' + fm(w, 4) + '</b> (no unit).' }; } }
        ]
      },
      {
        id: 'devgraph', icon: '📈', title: 'Prism deviation graph', desc: 'Move the sliders for the refractive index n and the angle of the prism A. The curve shows the deviation d for every angle of incidence that lets the ray out; the dot marks the angle of minimum deviation D.', type: 'custom',
        html: function (S) {
          if (S.n == null) S.n = 1.5;
          if (S.A == null) S.A = 60;
          var row = function (k, lab, mn, mx, st, v) { return '<label class="oc-mono" style="font-size:12px;display:flex;flex-wrap:wrap;gap:6px 10px;align-items:center;margin:6px 0">' + lab + ' <input type="range" data-k="' + k + '" min="' + mn + '" max="' + mx + '" step="' + st + '" value="' + v + '" style="flex:1;max-width:320px;min-width:140px"><b data-show="' + k + '">' + v + '</b></label>'; };
          return row('n', 'Refractive index n', 1.3, 1.8, 0.01, S.n) + row('A', 'Angle of the prism A (degrees)', 30, 60, 1, S.A) +
            '<canvas id="devcv" style="width:100%;height:300px;background:#fff;border:1px solid var(--line);border-radius:14px;display:block"></canvas><div id="devout" class="oc-out"></div>' +
            '<p class="oc-small" style="margin-top:6px">x axis: angle of incidence i₁ (degrees); y axis: angle of deviation d (degrees). Below the smallest i₁ shown, the ray meets the second face beyond the critical angle and does not come out.</p>';
        },
        update: function (S, api) {
          var c = api.$('#devcv'), out = api.$('#devout'); if (!c || !out) return;
          var n = +S.n || 1.5, A = +S.A || 60, ic = asind(1 / n);
          var dev = function (i) { var r1 = asind(sind(i) / n), r2 = A - r1, x = n * sind(r2); if (x > 1 || x < -1) return NaN; return i + asind(x) - A; };
          var imin = A - ic > 0 ? asind(n * sind(A - ic)) : 0, im = asind(n * sind(A / 2)), D = 2 * im - A;
          api.plot(c, { x: [0, 90], y: [0, 90], fns: [{ f: function (i) { return i < imin || i > 90 ? NaN : dev(i); }, col: '#FF6B0A' }],
            segs: [{ x1: 0, y1: D, x2: 90, y2: D, col: '#1F8B5C', dash: [5, 4] }, { x1: im, y1: 0, x2: im, y2: D, col: '#1F8B5C', dash: [5, 4] }],
            pts: [{ x: im, y: D, col: '#0E3A8A', label: 'D = ' + api.num(D, 1) + '°' }, { x: 90, y: dev(90), col: '#C23A3A', label: '' }] });
          out.innerHTML = '<div class="oc-eq">n = ' + api.num(n, 2) + ', A = ' + api.num(A, 0) + '° → critical angle ' + api.num(ic, 1) + '°, rays emerge for i₁ from ' + api.num(imin, 1) + '° to 90°</div>' +
            '<p style="margin-top:6px;color:var(--ink)">Minimum deviation <b>D = ' + api.num(D, 1) + '°</b> at i₁ = i₂ = (A + D)/2 = <b>' + api.num(im, 1) + '°</b>, with r₁ = r₂ = A/2 = ' + api.num(A / 2, 1) + '°. Check: sin((A + D)/2)/sin(A/2) = ' + api.num(sind(im), 4) + '/' + api.num(sind(A / 2), 4) + ' = <b>' + api.num(sind(im) / sind(A / 2), 3) + '</b> = n.</p>' +
            '<p class="oc-small">At grazing incidence (i₁ = 90°) the deviation is ' + api.num(dev(90), 1) + '°. Any deviation above D happens for two angles of incidence: swap i₁ and i₂ and the path reverses.</p>';
        }
      },
      {
        id: 'sort', icon: '🌤️', title: 'What explains it?', desc: 'Sort each everyday effect to the optics behind it: total internal reflection, refraction, Rayleigh scattering, non-Rayleigh scattering or dispersion. Read the reason after each pick.', type: 'sort',
        cats: ['Total internal reflection', 'Refraction', 'Rayleigh scattering', 'Non-Rayleigh scattering', 'Dispersion'],
        items: [
          ['A well-cut diamond sparkles', 0, 'Its critical angle is only 24.4°, so light is totally reflected at many faces before it escapes.'],
          ['Signals travel along a bent optical fibre', 0, 'Light meets the core-cladding boundary above the critical angle every time and is totally reflected.'],
          ['A 45°-90°-45° prism turns light through 180°', 0, 'Light meets each slanting face at 45°, above the critical angle of glass (about 42°).'],
          ['A road looks wet on a hot day (mirage)', 0, 'Rays bend through hotter, rarer air near the road and are finally totally reflected upwards.'],
          ['A swimming pool looks shallower than it is', 1, 'Rays bend away from the normal as they leave the water, so the bottom seems raised: d′ = d/n.'],
          ['A ray through a glass slab is shifted sideways', 1, 'It refracts at both parallel faces; the emergent ray is parallel to the incident ray but displaced.'],
          ['A pencil looks bent where it enters water', 1, 'Light from the part under water refracts at the surface, so that part appears raised.'],
          ['The clear sky is blue', 2, 'Air molecules are far smaller than the wavelength and scatter short wavelengths most (I ∝ 1/λ⁴).'],
          ['The sun looks red at sunrise and sunset', 2, 'Light crosses a long path of air; the blue is scattered away and mostly red reaches us.'],
          ['Clouds look white', 3, 'Cloud droplets are larger than the wavelength and scatter all colours about equally.'],
          ['White light gives a band of colours through a prism', 4, 'Glass has a larger refractive index for violet than for red, so the colours are deviated by different amounts.'],
          ['Violet is deviated more than red by a prism', 4, 'n<sub>V</sub> is greater than n<sub>R</sub>: violet travels slowest in glass and bends most.']
        ]
      }
    ],
    quiz: [
      { t: 'MCQ', topic: 'refl', q: 'A ray of light falls on a plane mirror at an angle of incidence of 40°. The angle of deviation is', o: ['80°', '100°', '140°', '50°'], a: 1, why: 'd = 180° − 2i = 180° − 80° = 100°. (80° is the angle between the incident and reflected rays, not the deviation.)' },
      { t: 'MCQ', topic: 'refl', q: 'A plane mirror is rotated through 15° about an axis in its plane, the incident ray staying fixed. The reflected ray turns through', o: ['15°', '7.5°', '45°', '30°'], a: 3, why: 'The normal turns through 15°, so the angle between incident and reflected rays changes by 2 × 15° = 30°.' },
      { t: 'MCQ', topic: 'refl', q: 'The number of images of an object placed between two plane mirrors inclined at 90° is', o: ['3', '4', '2', '1'], a: 0, why: '360°/90° = 4, which is even, so n = 4 − 1 = 3.' },
      { t: 'MCQ', topic: 'sphm', q: 'In the Cartesian sign convention, the focal length of a concave mirror of radius of curvature 30 cm is', o: ['+15 cm', '−30 cm', '−15 cm', '+30 cm'], a: 2, why: 'f = R/2 = 15 cm in size; the focus of a concave mirror is in front of it, against the incident light, so f = −15 cm.' },
      { t: 'MCQ', topic: 'sphm', q: 'An object is placed at the centre of curvature of a concave mirror. The image is', o: ['virtual, erect and at F', 'real, inverted, of the same size and at C', 'real, inverted, diminished and between F and C', 'real, inverted, enlarged and beyond C'], a: 1, why: 'With u = 2f, the mirror equation gives v = 2f, and m = −v/u = −1: real, inverted, same size, at C.' },
      { t: 'MCQ', topic: 'sphm', q: 'For a real object, the magnification produced by a convex mirror is always', o: ['negative and greater than 1', 'negative and less than 1', 'positive and greater than 1', 'positive and less than 1'], a: 3, why: 'A convex mirror always forms a virtual, erect, diminished image, so m is positive and between 0 and 1.' },
      { t: 'MCQ', topic: 'light', q: 'In Fizeau’s method, with N teeth on the wheel, d the distance to the mirror and ω the angular speed at the first eclipse, the speed of light is', o: ['$\\frac{2dN\\omega}{\\pi}$', '$\\frac{dN\\omega}{\\pi}$', '$\\frac{\\pi d}{2N\\omega}$', '$2\\pi dN\\omega$'], a: 0, why: 'Light covers 2d while the wheel turns π/N, taking t = π/(Nω); v = 2d/t = 2dNω/π.' },
      { t: 'MCQ', topic: 'light', q: 'Light travels at 2.25 × 10⁸ m s⁻¹ in a medium. Its refractive index is', o: ['1.25', '1.5', '4/3', '0.75'], a: 2, why: 'n = c/v = 3 × 10⁸/2.25 × 10⁸ = 4/3 (water).' },
      { t: 'MCQ', topic: 'light', q: 'The optical path of a glass plate 4 cm thick (n = 1.5) is', o: ['2.67 cm', '4 cm', '5.5 cm', '6 cm'], a: 3, why: 'Optical path d′ = nd = 1.5 × 4 cm = 6 cm.' },
      { t: 'MCQ', topic: 'snell', q: 'When light goes from a denser medium to a rarer medium, the angle of deviation is', o: ['i − r', 'r − i', '180° − 2i', 'i + r'], a: 1, why: 'Going from denser to rarer, the ray bends away from the normal, so r is larger than i and d = r − i.' },
      { t: 'MCQ', topic: 'snell', q: 'A coin lies at the bottom of a beaker containing water (n = 4/3) to a depth of 30 cm. Seen from above, the coin appears raised by', o: ['22.5 cm', '10 cm', '40 cm', '7.5 cm'], a: 3, why: 'Apparent depth = 30/(4/3) = 22.5 cm, so the coin seems raised by 30 − 22.5 = 7.5 cm.' },
      { t: 'MCQ', topic: 'tir', q: 'The critical angle of diamond (n = 2.417) is about', o: ['41.8°', '48.6°', '24.4°', '62.7°'], a: 2, why: 'sin i<sub>c</sub> = 1/2.417 = 0.414, so i<sub>c</sub> ≈ 24.4°. The other values are for glass, water, and glass to water.' },
      { t: 'MCQ', topic: 'tir', q: 'An optical fibre in air has a core of index 1.5 and a cladding of index 1.2. Its numerical aperture is', o: ['0.3', '0.9', '0.81', '0.6'], a: 1, why: 'NA = √(n₁² − n₂²) = √(2.25 − 1.44) = √0.81 = 0.9.' },
      { t: 'MCQ', topic: 'tir', q: 'Which of these is NOT explained by total internal reflection?', o: ['Glittering of a diamond', 'A mirage on a hot road', 'Light guided by an optical fibre', 'Blue colour of the clear sky'], a: 3, why: 'The blue sky is due to Rayleigh scattering by air molecules; the other three depend on TIR.' },
      { t: 'MCQ', topic: 'slab', q: 'As the angle of incidence on a glass slab of thickness t approaches 90°, the lateral displacement approaches', o: ['zero', 't/2', 't', '2t'], a: 2, why: 'L = t sin(i − r)/cos r; with i = 90°, sin(90° − r) = cos r, so L = t.' },
      { t: 'MCQ', topic: 'slab', q: 'For refraction at a single spherical surface separating media n₁ (object side) and n₂, the correct equation is', o: ['$\\frac{n_2}{v}-\\frac{n_1}{u}=\\frac{n_2-n_1}{R}$', '$\\frac{n_1}{v}-\\frac{n_2}{u}=\\frac{n_2-n_1}{R}$', '$\\frac{n_2}{v}+\\frac{n_1}{u}=\\frac{n_2-n_1}{R}$', '$\\frac{n_2}{u}-\\frac{n_1}{v}=\\frac{n_1-n_2}{R}$'], a: 0, why: 'Each index sits over the distance in its own medium: n₂ with the image distance v, n₁ with the object distance u, and the minus sign comes from the sign convention.' },
      { t: 'MCQ', topic: 'lens', q: 'The focal length of an equiconvex lens (n = 1.5) with radii of curvature 20 cm each is', o: ['10 cm', '40 cm', '20 cm', '30 cm'], a: 2, why: '1/f = (1.5 − 1)(1/20 + 1/20) = 0.5 × 0.1 = 1/20, so f = 20 cm.' },
      { t: 'MCQ', topic: 'lens', q: 'A convex lens made of glass of refractive index 1.5 is immersed in a liquid of refractive index 1.5. It', o: ['behaves like a plane glass sheet', 'converges light more strongly', 'becomes a diverging lens', 'has its focal length halved'], a: 0, why: 'In a medium, 1/f = (n₂/n₁ − 1)(1/R₁ − 1/R₂) = (1 − 1)(...) = 0: f is infinite and the lens does not bend light.' },
      { t: 'MCQ', topic: 'power', q: 'Two thin lenses of power +5 D and −3 D are in contact. The focal length of the combination is', o: ['+50 cm', '+12.5 cm', '−50 cm', '+20 cm'], a: 0, why: 'P = +5 − 3 = +2 D, so f = 1/P = 0.5 m = +50 cm.' },
      { t: 'MCQ', topic: 'prism', q: 'A prism of angle 60° gives an angle of minimum deviation of 30°. The refractive index of the prism is', o: ['1.5', '1.732', '1.33', '1.414'], a: 3, why: 'n = sin((60° + 30°)/2)/sin 30° = sin 45°/sin 30° = 0.7071/0.5 = 1.414 (√2).' },
      { t: 'MCQ', topic: 'prism', q: 'When a prism is in the position of minimum deviation, the ray inside the prism is', o: ['perpendicular to the base', 'parallel to the base', 'along the normal to the first face', 'directed towards the apex'], a: 1, why: 'At minimum deviation the path is symmetric (r₁ = r₂ = A/2), so for an isosceles prism the ray inside runs parallel to the base.' },
      { t: 'MCQ', topic: 'disp', q: 'According to Rayleigh’s law, the intensity of scattered light is proportional to', o: ['$\\lambda$', '$\\frac{1}{\\lambda^2}$', '$\\frac{1}{\\lambda^4}$', '$\\lambda^4$'], a: 2, why: 'For particles much smaller than the wavelength, I ∝ 1/λ⁴: shorter wavelengths are scattered far more.' },
      { t: 'AR', topic: 'sphm', as: 'The focal length of a spherical mirror does not change when the mirror is immersed in water.', re: 'For a mirror, f = R/2 depends only on the radius of curvature, because the law of reflection does not involve the refractive index of the medium.', a: 0, why: 'Both are true and R explains A: reflection angles do not depend on the medium, so f = R/2 is unchanged. (A lens, by contrast, does change its focal length in water.)' },
      { t: 'AR', topic: 'lens', as: 'A convex glass lens (n = 1.5) behaves as a diverging lens in carbon disulphide (n = 1.63).', re: 'The power of a lens increases when its radii of curvature are made smaller.', a: 1, why: 'Both are true, but R does not explain A. A is explained by n₂/n₁ − 1 = 1.5/1.63 − 1 being negative, which makes f negative.' },
      { t: 'AR', topic: 'tir', as: 'A diamond sparkles much more than a piece of glass cut to the same shape.', re: 'The critical angle of diamond is larger than that of glass.', a: 2, why: 'A is true but R is false: diamond has a smaller critical angle (24.4°) than glass (about 42°), so light suffers TIR at many more faces.' },
      { t: 'AR', topic: 'light', as: 'Light travels faster in glass than in vacuum.', re: 'The refractive index of glass is greater than 1.', a: 3, why: 'A is false and R is true: since n = c/v is greater than 1, v is less than c. Light is slowest in the denser medium.' },
      { t: 'SA', m: 2, topic: 'refl', q: 'State the laws of reflection.', sol: '<p>(1) The angle of incidence is equal to the angle of reflection (i = r), both measured from the normal at the point of incidence.</p><p>(2) The incident ray, the reflected ray and the normal at the point of incidence all lie in the same plane.</p>' },
      { t: 'SA', m: 2, topic: 'sphm', q: 'State the Cartesian sign convention used for spherical mirrors.', sol: '<p>(1) The incident light is taken to travel from left to right.</p><p>(2) All distances are measured from the pole of the mirror.</p><p>(3) Distances measured in the direction of the incident light are positive; those against it are negative.</p><p>(4) Heights above the principal axis are positive; heights below it are negative.</p><p>So a concave mirror has negative f and a convex mirror positive f.</p>' },
      { t: 'SA', m: 2, topic: 'light', q: 'Define refractive index and optical path. How are they related?', sol: '<p><b>Refractive index</b> of a medium: the ratio of the speed of light in vacuum to its speed in the medium, n = c/v (no unit).</p><p><b>Optical path</b> of a medium: the distance light would travel in vacuum in the same time it takes to cross the medium. For a thickness d, optical path = nd.</p>' },
      { t: 'SA', m: 2, topic: 'snell', q: 'A tank is filled with water (n = 4/3) to a depth of 2 m. Find the apparent depth of the tank seen from above and the height by which its bottom appears raised.', sol: '<p>Apparent depth d′ = d/n = 2/(4/3) = 2 × 3/4 = <b>1.5 m</b>.</p><p>The bottom appears raised by d − d′ = 2 − 1.5 = <b>0.5 m</b>.</p>' },
      { t: 'SA', m: 2, topic: 'tir', q: 'What is total internal reflection? State the conditions for it.', sol: '<p>When light travelling in a denser medium meets the boundary with a rarer medium at an angle of incidence greater than the critical angle, it is completely reflected back into the denser medium. This is total internal reflection.</p><p>Conditions: (1) light must go from a denser to a rarer medium; (2) the angle of incidence in the denser medium must be greater than the critical angle.</p>' },
      { t: 'SA', m: 2, topic: 'power', q: 'Define the power of a lens and its unit. Find the power of a concave lens of focal length 40 cm.', sol: '<p>Power is the reciprocal of the focal length in metres, P = 1/f; it measures how strongly a lens converges or diverges light. Unit: dioptre (D), 1 D = 1 m⁻¹.</p><p>Concave lens: f = −40 cm = −0.40 m, so P = 1/(−0.40) = <b>−2.5 D</b>.</p>' },
      { t: 'SA', m: 2, topic: 'prism', q: 'What is the angle of minimum deviation? What happens to the ray at this position?', sol: '<p>As the angle of incidence on a prism increases, the deviation first decreases, reaches a least value and then increases. This least value D is the angle of minimum deviation.</p><p>At minimum deviation i₁ = i₂, r₁ = r₂ = A/2, and the ray passes symmetrically through the prism, parallel to its base.</p>' },
      { t: 'SA', m: 2, topic: 'disp', q: 'Why does the clear sky look blue from the Earth but black to an astronaut in space?', sol: '<p>Air molecules are much smaller than the wavelength of light, so they scatter it according to Rayleigh’s law, I ∝ 1/λ⁴. Blue light, of short wavelength, is scattered much more than red and reaches our eyes from all over the sky, so the sky looks blue.</p><p>Above the atmosphere there are no particles to scatter sunlight, so no scattered light reaches the astronaut from other directions and the sky looks black.</p>' },
      { t: 'SA', m: 3, topic: 'refl', q: 'Show that when a plane mirror is rotated through an angle θ, the reflected ray turns through 2θ, the incident ray remaining fixed.', sol: '<p>1. Let the incident ray make an angle i with the normal. By the law of reflection the reflected ray also makes i with the normal, so the angle between the incident and reflected rays is 2i.</p><p>2. When the mirror turns through θ, its normal also turns through θ. The incident ray is fixed, so the new angle of incidence is i + θ.</p><p>3. The new angle between the incident and reflected rays is 2(i + θ).</p><p>4. The reflected ray has therefore turned through 2(i + θ) − 2i = <b>2θ</b>. (Draw the mirror in both positions with the normals N and N′ and the reflected rays.)</p>' },
      { t: 'SA', m: 3, topic: 'sphm', q: 'An object is placed 10 cm in front of a concave mirror of focal length 15 cm. Find the position, nature and magnification of the image.', sol: '<p>u = −10 cm, f = −15 cm.</p><p>$\\frac{1}{v}=\\frac{1}{f}-\\frac{1}{u}=-\\frac{1}{15}+\\frac{1}{10}=\\frac{-2+3}{30}=\\frac{1}{30}$, so v = <b>+30 cm</b>.</p><p>m = −v/u = −30/(−10) = <b>+3</b>.</p><p>The image is 30 cm behind the mirror: virtual, erect and three times the size of the object (the object is between P and F).</p>' },
      { t: 'SA', m: 3, topic: 'light', q: 'Describe Fizeau’s method of determining the speed of light and derive the expression for it.', sol: '<p><b>Method</b>: light from a source S is reflected by a glass plate G and passes through a gap between the teeth of a toothed wheel to a plane mirror M at a distance d (about 8 km). It is reflected back along the same path and seen through G. The wheel (N teeth, N equal cuts) is rotated with increasing speed until, at angular speed ω, the returning light hits a tooth and the observer sees darkness for the first time. (Draw S, G, the wheel, M and the eye.)</p><p><b>Derivation</b>: the N teeth and N cuts are 2N equal parts, so the angle between a tooth and the next cut is θ = 2π/2N = π/N. Time for light to go and return: t = 2d/v. In this time the wheel turns through π/N: ω = (π/N)/t, so t = π/(Nω).</p><p>Hence v = 2d/t = <b>2dNω/π</b>.</p>' },
      { t: 'SA', m: 3, topic: 'tir', q: 'Explain mirage and looming.', sol: '<p><b>Mirage</b> (hot deserts, roads in summer): the ground heats the air above it, so the air near the ground is hotter and rarer, and the refractive index increases with height. Light from the top of a tall object travelling downwards passes from denser to rarer layers and bends more and more away from the normal. Near the ground the angle of incidence exceeds the critical angle and the ray is totally internally reflected upwards. The observer sees an inverted image as if reflected from water below the object.</p><p><b>Looming</b> (cold regions, over ice or a frozen sea): the air near the ground is colder and denser, so the refractive index decreases with height. Light from an object bends the other way and, after TIR in the upper layers, reaches the observer from above: an inverted image appears hanging in the air above the object. This is called a superior mirage.</p>' },
      { t: 'SA', m: 3, topic: 'slab', q: 'Derive an expression for the lateral displacement of a ray passing through a glass slab.', sol: '<p>(Draw a slab of thickness t; the ray enters at B at angle i, refracts at r to C on the lower face, and emerges parallel to the incident ray. F is the foot of the normal at B on the lower face; CE is perpendicular from C to the incident ray produced; CE = L.)</p><p>1. In triangle BCE, ∠CBE = i − r: sin(i − r) = CE/BC = L/BC, so BC = L/sin(i − r).</p><p>2. In triangle BCF, ∠CBF = r: cos r = BF/BC = t/BC, so BC = t/cos r.</p><p>3. Equating: L/sin(i − r) = t/cos r, so <b>L = t sin(i − r)/cos r</b>.</p>' },
      { t: 'SA', m: 3, topic: 'power', q: 'Derive the expression for the equivalent focal length of two thin lenses in contact.', sol: '<p>(Draw two thin lenses in contact with a common optical centre, an object O, the intermediate image I′ and the final image I.)</p><p>1. Lens 1 forms an image I′ of the object at v′: 1/v′ − 1/u = 1/f₁.</p><p>2. I′ acts as the object for lens 2, which forms the final image at v: 1/v − 1/v′ = 1/f₂.</p><p>3. Adding: 1/v − 1/u = 1/f₁ + 1/f₂.</p><p>4. If a single lens of focal length f forms the same image, 1/v − 1/u = 1/f. So <b>1/f = 1/f₁ + 1/f₂</b>, or in power P = P₁ + P₂. The total magnification is m = m₁ × m₂.</p>' },
      { t: 'SA', m: 3, topic: 'disp', q: 'The refractive indices of a glass for violet and red light are 1.523 and 1.513. Find its dispersive power, taking the mean refractive index as the average of the two. Also find the angular dispersion produced by a thin prism of angle 6° made of it.', sol: '<p>Mean n = (1.523 + 1.513)/2 = 1.518.</p><p>ω = (n<sub>V</sub> − n<sub>R</sub>)/(n − 1) = (1.523 − 1.513)/(1.518 − 1) = 0.010/0.518 = <b>0.0193</b>.</p><p>Angular dispersion = (n<sub>V</sub> − n<sub>R</sub>)A = 0.010 × 6° = <b>0.06°</b>.</p>' },
      { t: 'SA', m: 5, topic: 'sphm', q: 'Derive the mirror equation for a concave mirror and obtain the expressions for its lateral magnification.', sol: '<p>(Figure: object AB beyond C; ray BD parallel to the axis reflects through F; ray BP reflects at the pole; they meet at B′; A′B′ is the real inverted image. Use the figure of the spherical mirror topic.)</p><p>1. Triangles BPA and B′PA′ are similar (∠BPA = ∠B′PA′ by the law of reflection): A′B′/AB = PA′/PA.</p><p>2. Triangles DPF and B′A′F are similar, and PD = AB for paraxial rays: A′B′/AB = A′F/PF.</p><p>3. So PA′/PA = A′F/PF = (PA′ − PF)/PF.</p><p>4. Signs: PA = −u, PA′ = −v, PF = −f: (−v)/(−u) = (−v + f)/(−f), so v/u = (v − f)/f = v/f − 1.</p><p>5. Dividing by v: 1/u = 1/f − 1/v, so <b>1/v + 1/u = 1/f</b>.</p><p><b>Magnification</b>: m = h′/h. From step 1 with A′B′ = −h′, AB = h: −h′/h = (−v)/(−u), so <b>m = −v/u</b>.</p><p>From the mirror equation, u/v = (u − f)/f, so <b>m = f/(f − u)</b>; and v/u = (v − f)/f, so <b>m = (f − v)/f</b>.</p>' },
      { t: 'SA', m: 5, topic: 'tir', q: 'Derive expressions for the acceptance angle and the numerical aperture of an optical fibre. Find them for a fibre in air with core index 1.5 and cladding index 1.4.', sol: '<p>(Figure: core n₁, cladding n₂, outside n₃; a ray enters at A at angle i<sub>a</sub>, refracts at r<sub>a</sub>, meets the core-cladding boundary at B at the critical angle i<sub>c</sub>.)</p><p>1. At A: n₃ sin i<sub>a</sub> = n₁ sin r<sub>a</sub>.</p><p>2. At B, for the critical ray: n₁ sin i<sub>c</sub> = n₂ sin 90°, so sin i<sub>c</sub> = n₂/n₁.</p><p>3. From the triangle, i<sub>c</sub> = 90° − r<sub>a</sub>, so cos r<sub>a</sub> = n₂/n₁ and sin r<sub>a</sub> = √(1 − n₂²/n₁²) = √(n₁² − n₂²)/n₁.</p><p>4. Substituting in step 1: n₃ sin i<sub>a</sub> = √(n₁² − n₂²), so <b>i<sub>a</sub> = sin⁻¹(√(n₁² − n₂²)/n₃)</b>.</p><p>5. Numerical aperture <b>NA = n₃ sin i<sub>a</sub> = √(n₁² − n₂²)</b>.</p><p><b>Numerical</b>: NA = √(1.5² − 1.4²) = √(2.25 − 1.96) = √0.29 = <b>0.539</b>; in air i<sub>a</sub> = sin⁻¹(0.539) = <b>32.6°</b>.</p>' },
      { t: 'SA', m: 5, topic: 'slab', q: 'Obtain the equation for refraction at a single spherical surface, n₂/v − n₁/u = (n₂ − n₁)/R.', sol: '<p>(Figure: a convex spherical surface, pole P, centre C, separating n₁ and n₂; object O on the axis; ray ON refracts at N to meet the axis at the image I. ∠NOP = α, ∠NCP = β, ∠NIP = γ; i and r are the angles of incidence and refraction at N.)</p><p>1. Snell’s law at N for small (paraxial) angles: n₁ i = n₂ r.</p><p>2. With N close to P: α = PN/PO, β = PN/PC, γ = PN/PI.</p><p>3. Triangle ONC: exterior angle i = α + β. Triangle INC: β = r + γ, so r = β − γ.</p><p>4. Substituting: n₁(α + β) = n₂(β − γ), so n₁α + n₂γ = (n₂ − n₁)β.</p><p>5. Putting in the ratios and cancelling PN: n₁/PO + n₂/PI = (n₂ − n₁)/PC.</p><p>6. Signs: PO = −u, PI = +v, PC = +R: <b>n₂/v − n₁/u = (n₂ − n₁)/R</b>. For air to glass: n/v − 1/u = (n − 1)/R.</p>' },
      { t: 'SA', m: 5, topic: 'lens', q: 'Derive the lens maker’s formula and the lens equation for a thin lens.', sol: '<p>(Figure: a thin biconvex lens of index n₂ in a medium n₁, radii R₁ and R₂; object O, intermediate image I′ formed by surface 1, final image I.)</p><p>1. Surface 1 (n₁ to n₂): n₂/v′ − n₁/u = (n₂ − n₁)/R₁.</p><p>2. I′ is the object for surface 2 (n₂ to n₁): n₁/v − n₂/v′ = (n₁ − n₂)/R₂.</p><p>3. Adding: n₁/v − n₁/u = (n₂ − n₁)(1/R₁ − 1/R₂).</p><p>4. Dividing by n₁: 1/v − 1/u = (n₂/n₁ − 1)(1/R₁ − 1/R₂).</p><p>5. For u = ∞, v = f: 1/f = (n₂/n₁ − 1)(1/R₁ − 1/R₂). In air (n₁ = 1, n₂ = n): <b>1/f = (n − 1)(1/R₁ − 1/R₂)</b>, the lens maker’s formula.</p><p>6. Comparing steps 4 and 5: <b>1/v − 1/u = 1/f</b>, the lens equation.</p>' },
      { t: 'SA', m: 5, topic: 'prism', q: 'Derive the relation between the angle of deviation and the angle of the prism, and hence obtain the expression for the refractive index of the prism. Find n for a prism of angle 60° with an angle of minimum deviation of 38°.', sol: '<p>(Figure: prism ABC with angle A; ray PQ enters face AB at Q (i₁, r₁), leaves face AC at R (r₂, i₂); normals meet at N; incident and emergent rays produced meet at M.)</p><p>1. Deviation at Q: d₁ = i₁ − r₁; at R: d₂ = i₂ − r₂. Total d = (i₁ + i₂) − (r₁ + r₂).</p><p>2. In quadrilateral AQNR, ∠Q = ∠R = 90°, so A + ∠QNR = 180°.</p><p>3. In triangle QNR, r₁ + r₂ + ∠QNR = 180°. Hence <b>r₁ + r₂ = A</b> and <b>d = i₁ + i₂ − A</b>.</p><p>4. At minimum deviation, i₁ = i₂ = i, r₁ = r₂ = r and d = D: 2r = A gives r = A/2; D = 2i − A gives i = (A + D)/2.</p><p>5. Snell’s law n = sin i/sin r gives <b>n = sin((A + D)/2)/sin(A/2)</b>.</p><p><b>Numerical</b>: n = sin((60° + 38°)/2)/sin 30° = sin 49°/0.5 = 0.7547/0.5 = <b>1.51</b>.</p>' }
    ],
    cards: [
      ['Angle of deviation on reflection at a plane mirror', 'd = 180° − 2i (or 2α, where α is the glancing angle)'],
      ['Mirror rotated through θ, incident ray fixed', 'The reflected ray turns through 2θ'],
      ['Images between two mirrors inclined at θ', 'Let m = 360°/θ. m even: m − 1 images; m odd: m − 1 if the object is on the bisector, m if it is not'],
      ['Focal length of a spherical mirror', 'f = R/2 (for paraxial rays)'],
      ['Mirror equation', '1/v + 1/u = 1/f'],
      ['Magnification by a mirror', 'm = h′/h = −v/u = f/(f − u) = (f − v)/f'],
      ['Speed of light by Fizeau’s method', 'v = 2dNω/π'],
      ['Refractive index and optical path', 'n = c/v; optical path of thickness d is nd'],
      ['Snell’s law', 'n₁ sin i = n₂ sin r'],
      ['Apparent depth', 'd′ = d/n; the object seems raised by d(1 − 1/n)'],
      ['Critical angle', 'sin i<sub>c</sub> = n₂/n₁ (= 1/n for a medium in air)'],
      ['Radius of Snell’s window at depth d', 'R = d/√(n² − 1)'],
      ['Numerical aperture of an optical fibre', 'NA = n₃ sin i<sub>a</sub> = √(n₁² − n₂²)'],
      ['Lateral displacement by a glass slab', 'L = t sin(i − r)/cos r'],
      ['Refraction at a single spherical surface', 'n₂/v − n₁/u = (n₂ − n₁)/R'],
      ['Lens maker’s formula (lens in air)', '1/f = (n − 1)(1/R₁ − 1/R₂)'],
      ['Lens equation and magnification', '1/v − 1/u = 1/f; m = v/u'],
      ['Power of a lens; lenses in contact', 'P = 1/f (f in metres, unit dioptre); P = P₁ + P₂ + ...'],
      ['Deviation by a prism', 'd = i₁ + i₂ − A, with r₁ + r₂ = A'],
      ['Refractive index of a prism', 'n = sin((A + D)/2)/sin(A/2)'],
      ['Deviation by a thin prism; dispersive power', 'δ = (n − 1)A; ω = (n<sub>V</sub> − n<sub>R</sub>)/(n − 1)'],
      ['Rayleigh’s law of scattering', 'I ∝ 1/λ⁴: blue sky, red sunrise and sunset. Large drops scatter all colours equally: white clouds']
    ],
    exam: {
      intro: 'Ray optics is one of the heaviest units of the +2 paper. It gives you long derivations, short definitions and many numericals, and almost every numerical turns on getting the signs right. Learn the sign convention once, use it every time, and the unit becomes reliable marks.',
      steps: [
        'Fix the Cartesian sign convention first: distances from the pole or optical centre, along the incident light positive, against it negative. Write u, v, f and R with signs before you substitute.',
        'Practise the five-mark derivations as numbered steps with a neat figure: mirror equation and magnification, single spherical surface, lens maker’s formula and lens equation, prism formula, acceptance angle and numerical aperture.',
        'Keep the short derivations ready for three marks: rotating mirror (2θ), Fizeau’s method, apparent depth, lateral displacement, lenses in contact, Snell’s window.',
        'For every numerical, write the formula, list the given values with units and signs, substitute, and state the nature of the image (real or virtual, erect or inverted, size) at the end.',
        'Revise applications in words: mirage and looming, sparkle of diamond, prisms used for reflection, optical fibres, blue sky, red sunset, white clouds.'
      ],
      present: [
        'Draw ray diagrams with a ruler and arrows on every ray; label P, F, C (or O, F, 2F), object, image, angles and normals.',
        'Number the steps of a derivation and box the final result.',
        'Give units with every answer: cm or m for distances, dioptre for power, degrees for angles; refractive index has no unit.'
      ],
      traps: [
        'Using the mirror equation 1/v + 1/u = 1/f for a lens, or the lens equation 1/v − 1/u = 1/f for a mirror.',
        'Forgetting the minus sign for a concave mirror’s focal length or a concave lens’s focal length.',
        'Taking power in dioptre with f in centimetres; f must be in metres.',
        'Writing that the critical angle of diamond is larger than that of glass; denser media have smaller critical angles.',
        'Mixing the deviation of a thin prism, (n − 1)A, with the general prism formula, which needs sines.'
      ],
      plan: [
        ['Day 1 to 2', 'Reflection, plane and spherical mirrors: sign convention, f = R/2, mirror equation and magnification derivations; ten mirror numericals.'],
        ['Day 3 to 4', 'Speed of light, refraction, Snell’s law, apparent depth, total internal reflection and its applications, optical fibre derivation.'],
        ['Day 5 to 6', 'Glass slab, single spherical surface, lens maker’s formula, lens equation, power and combination of lenses; ten lens numericals.'],
        ['Day 7', 'Prism, minimum deviation, dispersion and scattering; then a timed mixed test from the quiz and a review of mistakes.']
      ]
    }
  };
})();
