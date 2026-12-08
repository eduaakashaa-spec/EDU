/* Maths Studio Class 7, Ganita Prakash Part 2 Chapter 6: Constructions and Tilings. Data for science7_core.js. */
(function () {
  var NV = '#0E3A8A', OR = '#FF6B0A', GR = '#1F8B5C', RD = '#C23A3A', SK = '#5AA9E6', YL = '#F7C948', BG = '#f4f7ff', BG2 = '#fff8ef', OLD = '#8a98bd';
  function P(n) { return Math.round(n * 10) / 10; }
  function S(w, h, label, bg, body) { return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + label + '" font-family="Plus Jakarta Sans, Arial, sans-serif"><rect width="' + w + '" height="' + h + '" rx="16" fill="' + bg + '"/>' + body + '</svg>'; }
  function tx(x, y, s, z, f, a, b) { return '<text x="' + P(x) + '" y="' + P(y) + '" font-size="' + (z || 12) + '" fill="' + (f || NV) + '"' + (a ? ' text-anchor="' + a + '"' : '') + (b ? ' font-weight="700"' : '') + '>' + s + '</text>'; }
  function lb(x, y, s, z) { return tx(x, y, s, z || 13, NV, 'middle', 1); }
  function ln(x1, y1, x2, y2, c, w, d) { return '<line x1="' + P(x1) + '" y1="' + P(y1) + '" x2="' + P(x2) + '" y2="' + P(y2) + '" stroke="' + (c || NV) + '" stroke-width="' + (w || 2) + '"' + (d ? ' stroke-dasharray="' + d + '"' : '') + ' stroke-linecap="round"/>'; }
  function rc(x, y, w, h, f, s, r) { return '<rect x="' + P(x) + '" y="' + P(y) + '" width="' + P(w) + '" height="' + P(h) + '" rx="' + (r === undefined ? 10 : r) + '" fill="' + (f || '#fff') + '"' + (s ? ' stroke="' + s + '" stroke-width="2"' : '') + '/>'; }
  function dot(x, y, c, r) { return '<circle cx="' + P(x) + '" cy="' + P(y) + '" r="' + (r || 3.5) + '" fill="' + (c || NV) + '"/>'; }
  function pt(o, r, deg) { var a = deg * Math.PI / 180; return [o[0] + r * Math.cos(a), o[1] - r * Math.sin(a)]; }
  function dir(p, q) { return Math.atan2(p[1] - q[1], q[0] - p[0]) * 180 / Math.PI; }
  /* arc with centre o, radius r, from angle a1 to a2 (degrees, anticlockwise, a2 > a1) */
  function arc(o, r, a1, a2, c, w, d) { var p = pt(o, r, a1), q = pt(o, r, a2); return '<path d="M' + P(p[0]) + ' ' + P(p[1]) + 'A' + P(r) + ' ' + P(r) + ' 0 ' + (a2 - a1 > 180 ? 1 : 0) + ' 0 ' + P(q[0]) + ' ' + P(q[1]) + '" fill="none" stroke="' + (c || OR) + '" stroke-width="' + (w || 2) + '"' + (d ? ' stroke-dasharray="' + d + '"' : '') + ' stroke-linecap="round"/>'; }
  function rt(x, y, s, sx, sy, c) { return '<path d="M' + P(x + sx * s) + ' ' + P(y) + 'V' + P(y + sy * s) + 'H' + P(x) + '" fill="none" stroke="' + (c || NV) + '" stroke-width="1.5"/>'; }
  function poly(pts, f, s, w) { return '<polygon points="' + pts.map(function (p) { return P(p[0]) + ',' + P(p[1]); }).join(' ') + '" fill="' + f + '" stroke="' + (s || NV) + '" stroke-width="' + (w || 2) + '" stroke-linejoin="round"/>'; }
  function shuf(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function half(v) { return v % 2 ? Math.floor(v / 2) + '.5' : String(v / 2); }
  /* chessboard-coloured grid: cells where (row + col) is odd are black; rem = list of [row, col] left out */
  function chess(x, y, R, C, s, rem) {
    var o = '', r, c, k, out;
    for (r = 0; r < R; r++) for (c = 0; c < C; c++) { out = false; for (k = 0; k < rem.length; k++) if (rem[k][0] === r && rem[k][1] === c) out = true; if (!out) o += '<rect x="' + (x + c * s) + '" y="' + (y + r * s) + '" width="' + s + '" height="' + s + '" fill="' + ((r + c) % 2 ? NV : '#fff') + '" stroke="' + NV + '" stroke-width="1.5"/>'; }
    return o;
  }
  function plain(x, y, R, C, s) { var o = rc(x, y, C * s, R * s, '#fff', NV, 0), i; for (i = 1; i < R; i++) o += ln(x, y + i * s, x + C * s, y + i * s, NV, 1); for (i = 1; i < C; i++) o += ln(x + i * s, y, x + i * s, y + R * s, NV, 1); return o; }
  function dom(x, y, s, r1, c1, r2, c2, col) { return '<rect x="' + (x + c1 * s + 3) + '" y="' + (y + r1 * s + 3) + '" width="' + ((c2 - c1 + 1) * s - 6) + '" height="' + ((r2 - r1 + 1) * s - 6) + '" rx="5" fill="' + (col || OR) + '" fill-opacity=".35" stroke="' + (col || OR) + '" stroke-width="2"/>'; }

  /* ---------- topic pictures (360 x 260) ---------- */
  var T1 = (function () {
    var X = [90, 138], Y = [270, 138], r = 120, th = Math.acos(90 / r) * 180 / Math.PI, A = pt(X, r, th), B = pt(X, r, -th);
    return S(360, 260, 'Perpendicular bisector AB of segment XY made with four arcs of equal radius', BG,
      tx(180, 24, 'Perpendicular bisector of XY', 15, NV, 'middle', 1) +
      ln(X[0], X[1], A[0], A[1], SK, 1.5, '4 4') + ln(Y[0], Y[1], A[0], A[1], SK, 1.5, '4 4') + ln(X[0], X[1], B[0], B[1], SK, 1.5, '4 4') + ln(Y[0], Y[1], B[0], B[1], SK, 1.5, '4 4') +
      arc(X, r, th - 14, th + 14) + arc(X, r, -th - 14, -th + 14) + arc(Y, r, 180 - th - 14, 180 - th + 14) + arc(Y, r, 180 + th - 14, 180 + th + 14) +
      ln(180, 40, 180, 234, GR, 2.5) + ln(X[0], X[1], Y[0], Y[1], NV, 3) + rt(180, 138, 11, 1, -1) +
      ln(135, 133, 135, 143, RD, 2) + ln(225, 133, 225, 143, RD, 2) +
      dot(X[0], X[1]) + dot(Y[0], Y[1]) + dot(A[0], A[1], OR) + dot(B[0], B[1], OR) + dot(180, 138) +
      lb(76, 143, 'X') + lb(284, 143, 'Y') + lb(193, A[1] - 4, 'A') + lb(193, B[1] + 14, 'B') + lb(169, 154, 'O') +
      tx(104, 92, 'same radius', 12, OR, 'middle') + tx(40, 252, 'AX = AY = BX = BY', 12, NV, 'start', 1) + tx(320, 252, 'OX = OY, 90° at O', 12, GR, 'end', 1));
  })();
  var T2 = (function () {
    var O = [180, 195], X = [110, 195], Y = [250, 195], r = 110, th = Math.acos(70 / r) * 180 / Math.PI, A = pt(X, r, th);
    return S(360, 260, 'A 90 degree angle built at point O on a line', BG2,
      tx(180, 24, 'A 90° angle at a point O on a line', 15, NV, 'middle', 1) +
      ln(25, 195, 335, 195, NV, 3) + arc(O, 70, -12, 12, SK) + arc(O, 70, 168, 192, SK) +
      arc(X, r, th - 13, th + 13) + arc(Y, r, 180 - th - 13, 180 - th + 13) +
      ln(180, 195, 180, 62, GR, 2.5) + rt(180, 195, 12, 1, -1) + tx(198, 178, '90°', 13, GR, 'start', 1) +
      dot(O[0], O[1]) + dot(X[0], X[1]) + dot(Y[0], Y[1]) + dot(A[0], A[1], OR) +
      lb(180, 213, 'O') + lb(110, 213, 'X') + lb(250, 213, 'Y') + lb(194, A[1] - 6, 'A') +
      tx(60, 150, 'equal arcs', 12, OR, 'middle') + tx(60, 165, 'from X and Y', 12, OR, 'middle') +
      tx(180, 244, 'O is the midpoint of XY, and AX = AY', 12, NV, 'middle', 1));
  })();
  var T3 = (function () {
    var O = [40, 212], t = 64, A = pt(O, 105, 0), B = pt(O, 105, t), rho = 85, hs = 105 * Math.sin(t / 2 * Math.PI / 180), d = 105 * Math.cos(t / 2 * Math.PI / 180) + Math.sqrt(rho * rho - hs * hs), C = pt(O, d, t / 2), E = pt(O, 190, t), F = pt(O, 240, t / 2), a1 = dir(A, C), a2 = dir(B, C), l1 = pt(O, 66, 16), l2 = pt(O, 66, 48);
    return S(360, 260, 'Angle XOY of 64 degrees bisected by OC into two angles of 32 degrees', BG,
      tx(245, 28, 'Bisecting an angle', 15, NV, 'middle', 1) +
      ln(O[0], O[1], 325, 212, NV, 3) + ln(O[0], O[1], E[0], E[1], NV, 3) + arc(O, 105, -6, t + 6, SK) +
      arc(A, rho, a1 - 14, a1 + 14) + arc(B, rho, a2 - 14, a2 + 14) + ln(O[0], O[1], F[0], F[1], GR, 2.5) +
      arc(O, 40, 0, t / 2, RD, 1.5) + arc(O, 46, t / 2, t, RD, 1.5) +
      dot(A[0], A[1]) + dot(B[0], B[1]) + dot(C[0], C[1], OR) + dot(O[0], O[1]) +
      lb(30, 230, 'O') + lb(A[0], 230, 'A') + lb(B[0] - 13, B[1] - 3, 'B') + lb(C[0] + 8, C[1] + 20, 'C') + lb(332, 230, 'X') + lb(E[0] + 13, E[1] + 4, 'Y') +
      tx(l1[0], l1[1] + 4, '32°', 12, RD, 'middle', 1) + tx(l2[0], l2[1] + 4, '32°', 12, RD, 'middle', 1) +
      tx(350, 150, 'OA = OB', 12, NV, 'end', 1) + tx(350, 167, 'AC = BC', 12, NV, 'end', 1) + tx(190, 250, 'OC cuts ∠XOY into two equal angles', 12, GR, 'middle', 1));
  })();
  var T4 = (function () {
    var A = [105, 200], t = 50, B = pt(A, 115, t), l0 = pt(A, -34, t), l1 = pt(A, 178, t), D = pt(A, 38, t), F = pt(B, 38, t), a = pt(A, 60, t / 2), b = pt(B, 60, t / 2);
    return S(360, 260, 'Line n drawn parallel to line m by copying a 50 degree angle at B', BG2,
      tx(180, 24, 'Copy an angle to get a parallel line', 15, NV, 'middle', 1) +
      ln(22, 200, 330, 200, NV, 3) + ln(l0[0], l0[1], l1[0], l1[1], NV, 2.5) + ln(50, B[1], 330, B[1], GR, 3) +
      arc(A, 38, -8, t + 8) + arc(B, 38, -8, t + 8) +
      dot(A[0], A[1]) + dot(B[0], B[1]) + dot(A[0] + 38, 200, OR) + dot(D[0], D[1], OR) + dot(B[0] + 38, B[1], OR) + dot(F[0], F[1], OR) +
      lb(97, 218, 'A') + lb(B[0] - 14, B[1] - 6, 'B') + lb(147, 217, 'C') + lb(D[0] - 12, D[1] - 2, 'D') + lb(B[0] + 44, B[1] + 16, 'E') + lb(F[0] - 12, F[1] - 2, 'F') +
      lb(342, 204, 'm') + lb(342, B[1] + 4, 'n') + lb(l1[0] + 12, l1[1] + 6, 'l') +
      tx(a[0] + 8, a[1] + 4, '50°', 12, RD, 'middle', 1) + tx(b[0] + 8, b[1] + 4, '50°', 12, RD, 'middle', 1) +
      tx(180, 244, 'Equal corresponding angles, so n ∥ m', 12, GR, 'middle', 1));
  })();
  var T5 = S(360, 260, 'A trefoil arch and a pointed arch drawn on their support lines', BG,
    tx(180, 24, 'Arches grow from support lines', 15, NV, 'middle', 1) +
    ln(30, 200, 170, 200, SK, 2) + ln(30, 200, 55, 156.7, SK, 2) + ln(170, 200, 145, 156.7, SK, 2) + ln(55, 156.7, 145, 156.7, SK, 2) +
    '<path d="M30 200A30 30 0 0 1 55 156.7A50 50 0 0 1 145 156.7A30 30 0 0 1 170 200" fill="none" stroke="' + OR + '" stroke-width="3" stroke-linejoin="round"/>' +
    arc([30, 200], 16, 0, 60, RD, 1.5) + arc([170, 200], 16, 120, 180, RD, 1.5) +
    dot(30, 200) + dot(170, 200) + dot(55, 156.7) + dot(145, 156.7) +
    lb(22, 216, 'A') + lb(178, 216, 'D') + lb(64, 172, 'B') + lb(136, 172, 'C') +
    tx(100, 190, 'equal angles', 12, RD, 'middle') + tx(100, 236, 'Trefoil arch: AB = CD', 12, NV, 'middle', 1) +
    ln(215, 205, 275, 85, SK, 2) + ln(335, 205, 275, 85, SK, 2) +
    '<path d="M215 205A45 45 0 0 1 245 145A45 45 0 0 0 275 85A45 45 0 0 0 305 145A45 45 0 0 1 335 205" fill="none" stroke="' + OR + '" stroke-width="3"/>' +
    dot(245, 145) + dot(305, 145) + ln(275, 160, 250, 148, NV, 1) + ln(275, 160, 300, 148, NV, 1) + tx(275, 174, 'midpoints', 12, NV, 'middle') +
    tx(275, 236, 'Pointed arch: 2 equal lines', 12, NV, 'middle', 1));
  function hexFig(o, R, lab) {
    var v = [], i, s = '';
    for (i = 0; i < 6; i++) v.push(pt(o, R, 60 * i));
    s += poly(v, '#fff', NV, 2.5);
    for (i = 0; i < 3; i++) s += ln(v[i][0], v[i][1], v[i + 3][0], v[i + 3][1], SK, 2);
    for (i = 0; i < 6; i++) s += arc(o, R * 0.24, 60 * i + 6, 60 * i + 54, OR, 1.5);
    s += dot(o[0], o[1], OR, 4);
    if (lab) for (i = 0; i < 6; i++) { var q = pt(o, R + 13, 60 * i); s += lb(q[0], q[1] + 5, 'DCBAFE'.charAt(i)); }
    return s;
  }
  var T6 = (function () {
    var o = [180, 132], l = pt(o, 42, 30), c = pt(o, 60, 172);
    return S(360, 260, 'Regular hexagon ABCDEF made of six equilateral triangles meeting at O', BG2,
      tx(180, 24, 'Six equilateral triangles, one hexagon', 15, NV, 'middle', 1) + hexFig(o, 76, true) +
      tx(l[0], l[1] + 4, '60°', 12, OR, 'middle', 1) + arc(pt(o, 76, 180), 17, -60, 60, RD, 1.5) + tx(c[0] + 2, c[1] + 12, '120°', 12, RD, 'middle', 1) + lb(o[0] + 2, o[1] + 34, 'O') +
      tx(180, 236, '6 × 60° = 360° round the centre O', 12, OR, 'middle', 1) + tx(180, 252, 'Each corner of the hexagon: 60° + 60° = 120°', 12, RD, 'middle', 1));
  })();
  var T7 = S(360, 260, 'A 5 by 3 grid with one black square removed has 8 white and 6 black squares', BG,
    tx(180, 24, 'The chessboard colouring trick', 15, NV, 'middle', 1) + chess(40, 48, 5, 3, 30, [[0, 1]]) + tx(85, 218, '5 × 3 grid,', 12, NV, 'middle') + tx(85, 233, 'one square removed', 12, NV, 'middle') +
    tx(165, 70, 'White squares: 8', 13, NV, 'start', 1) + tx(165, 92, 'Black squares: 6', 13, NV, 'start', 1) +
    '<rect x="165" y="108" width="32" height="32" fill="#fff" stroke="' + OR + '" stroke-width="2.5"/><rect x="197" y="108" width="32" height="32" fill="' + NV + '" stroke="' + OR + '" stroke-width="2.5"/>' +
    tx(240, 121, 'one 2 × 1 tile =', 12, NV) + tx(240, 137, '1 white + 1 black', 12, NV) +
    tx(165, 168, 'A tiling needs equal', 12, NV) + tx(165, 184, 'numbers of each colour.', 12, NV) + tx(165, 214, '8 ≠ 6, so it cannot be tiled', 13, RD, 'start', 1));
  var T8 = (function () {
    var s = tx(180, 24, 'Regular shapes that tile the plane', 15, NV, 'middle', 1), i, j, o = [180, 118], m = [298, 118], f = ['#fdf0c0', '#d6e9fa', '#d3efe1'];
    for (i = 0; i < 2; i++) for (j = 0; j < 2; j++) s += rc(20 + 42 * j, 76 + 42 * i, 42, 42, f[(i + j) % 2], NV, 0);
    s += dot(62, 118, OR, 4.5);
    for (i = 0; i < 6; i++) s += poly([o, pt(o, 46, 60 * i), pt(o, 46, 60 * i + 60)], f[i % 2], NV, 2);
    s += dot(o[0], o[1], OR, 4.5);
    for (i = 0; i < 3; i++) { var c = pt(m, 27, 90 + 120 * i), v = []; for (j = 0; j < 6; j++) v.push(pt(c, 27, 30 + 60 * j)); s += poly(v, f[i], NV, 2); }
    s += dot(m[0], m[1], OR, 4.5);
    s += tx(62, 190, 'Squares', 12, NV, 'middle', 1) + tx(62, 207, '4 × 90° = 360°', 12, NV, 'middle') + tx(180, 190, 'Triangles', 12, NV, 'middle', 1) + tx(180, 207, '6 × 60° = 360°', 12, NV, 'middle') + tx(298, 190, 'Hexagons', 12, NV, 'middle', 1) + tx(298, 207, '3 × 120° = 360°', 12, NV, 'middle') +
      tx(180, 240, 'At every corner point the angles add up to 360°', 12, OR, 'middle', 1);
    return S(360, 260, 'Squares, equilateral triangles and regular hexagons meeting round a point with angles adding to 360 degrees', BG2, s);
  })();

  /* ---------- infographics (800 x 520) ---------- */
  function panels(heads) { var s = '', k; for (k = 0; k < 3; k++) s += rc(20 + 260 * k, 60, 240, 340, '#fff', NV, 14) + tx(140 + 260 * k, 88, heads[k], 16, NV, 'middle', 1); return s; }
  function caps(k, a, b) { return tx(140 + 260 * k, 362, a, 15, NV, 'middle') + tx(140 + 260 * k, 383, b, 15, NV, 'middle'); }
  var P1 = (function () {
    var s = tx(400, 38, 'Perpendicular bisector with ruler and compass', 22, NV, 'middle', 1) + panels(['1. Arcs above XY', '2. Arcs below XY', '3. Join A and B']), k, r = 100, th = Math.acos(0.7) * 180 / Math.PI;
    for (k = 0; k < 3; k++) {
      var cx = 140 + 260 * k, X = [cx - 70, 225], Y = [cx + 70, 225], A = pt(X, r, th), B = pt(X, r, -th), c1 = k === 0 ? OR : OLD, c2 = k === 1 ? OR : OLD;
      s += ln(X[0], 225, Y[0], 225, NV, 3) + arc(X, r, th - 14, th + 14, c1, 2.5) + arc(Y, r, 180 - th - 14, 180 - th + 14, c1, 2.5) + dot(A[0], A[1], c1) + lb(cx + 14, A[1] - 6, 'A', 15);
      if (k > 0) s += arc(X, r, -th - 14, -th + 14, c2, 2.5) + arc(Y, r, 180 + th - 14, 180 + th + 14, c2, 2.5) + dot(B[0], B[1], c2) + lb(cx + 14, B[1] + 18, 'B', 15);
      if (k === 2) s += ln(cx, 128, cx, 322, GR, 3) + rt(cx, 225, 12, 1, -1) + ln(cx - 35, 219, cx - 35, 231, RD, 2) + ln(cx + 35, 219, cx + 35, 231, RD, 2) + lb(cx - 12, 244, 'O', 15);
      s += dot(X[0], 225) + dot(Y[0], 225) + lb(X[0] - 13, 231, 'X', 15) + lb(Y[0] + 13, 231, 'Y', 15);
    }
    s += caps(0, 'Same radius from X and Y,', 'more than half of XY') + caps(1, 'Keep the same radius,', 'draw arcs on the other side') + caps(2, 'AB cuts XY in half at 90°:', 'OX = OY');
    s += rc(20, 412, 760, 96, '#fff8ef', OR, 14) + tx(40, 438, 'Why does it work?', 16, OR, 'start', 1) +
      tx(40, 464, 'A is equally far from X and Y. So is B. Any point equally far from X and Y lies on the', 15) +
      tx(40, 488, 'perpendicular bisector of XY, and two such points are enough to draw the whole line.', 15);
    return S(800, 520, 'Three steps to construct the perpendicular bisector of XY and why it works', BG, s);
  })();
  var P2 = (function () {
    var s = tx(400, 38, 'Bisecting an angle in three steps', 22, NV, 'middle', 1) + panels(['1. Mark OA = OB', '2. Equal arcs from A, B', '3. Join OC']), k, t = 70, rho = 85, hs = 100 * Math.sin(35 * Math.PI / 180), d = 100 * Math.cos(35 * Math.PI / 180) + Math.sqrt(rho * rho - hs * hs);
    for (k = 0; k < 3; k++) {
      var O = [50 + 260 * k, 318], A = pt(O, 100, 0), B = pt(O, 100, t), E = pt(O, 178, t), C = pt(O, d, t / 2), F = pt(O, 196, t / 2), a1 = dir(A, C), a2 = dir(B, C), c2 = k === 1 ? OR : OLD;
      s += ln(O[0], O[1], O[0] + 185, O[1], NV, 3) + ln(O[0], O[1], E[0], E[1], NV, 3) + arc(O, 100, -6, t + 6, k === 0 ? OR : OLD, 2.5);
      if (k > 0) s += arc(A, rho, a1 - 14, a1 + 14, c2, 2.5) + arc(B, rho, a2 - 14, a2 + 14, c2, 2.5) + dot(C[0], C[1], c2) + lb(C[0] + 12, C[1] + 20, 'C', 15);
      if (k === 2) { var l1 = pt(O, 62, 17), l2 = pt(O, 62, 52); s += ln(O[0], O[1], F[0], F[1], GR, 3) + tx(l1[0], l1[1] + 5, '35°', 15, RD, 'middle', 1) + tx(l2[0], l2[1] + 5, '35°', 15, RD, 'middle', 1); }
      s += dot(O[0], O[1]) + dot(A[0], A[1]) + dot(B[0], B[1]) + lb(O[0] - 12, O[1] + 8, 'O', 15) + lb(A[0], A[1] + 20, 'A', 15) + lb(B[0] - 14, B[1] - 2, 'B', 15);
    }
    s += caps(0, 'An arc with centre O', 'cuts both arms') + caps(1, 'Same radius from A and B.', 'The arcs meet at C') + caps(2, 'OC bisects the angle:', '70° = 35° + 35°');
    s += rc(20, 412, 760, 96, '#fff8ef', OR, 14) + tx(40, 438, 'Why does it work?', 16, OR, 'start', 1) +
      tx(40, 464, 'OA = OB, AC = BC and OC is common, so △OAC ≅ △OBC (SSS). So ∠AOC = ∠BOC.', 15) +
      tx(40, 488, 'Bisect 90° to get 45°. Bisect 45° to get 22.5°. An 8-petal design needs 360° ÷ 8 = 45°.', 15);
    return S(800, 520, 'Three steps to bisect a 70 degree angle and the congruence reason', BG2, s);
  })();
  var P3 = (function () {
    var s = tx(400, 38, 'Copy an angle, then draw a parallel line', 22, NV, 'middle', 1) + rc(20, 56, 370, 450, '#fff', NV, 14) + rc(410, 56, 370, 450, '#fff', NV, 14) + tx(205, 84, 'Copy ∠A to the point X', 16, NV, 'middle', 1) + tx(595, 84, 'Line n parallel to line m', 16, NV, 'middle', 1);
    var t = 40, A = [45, 228], X = [215, 228], k, o, ch = 2 * 70 * Math.sin(20 * Math.PI / 180);
    for (k = 0; k < 2; k++) { o = k ? X : A; var e = pt(o, 148, t), c = pt(o, 70, t); s += ln(o[0], o[1], o[0] + 150, o[1], NV, 3) + ln(o[0], o[1], e[0], e[1], k ? GR : NV, 3) + arc(o, 70, -6, t + 7, SK, 2.5) + ln(o[0] + 70, o[1], c[0], c[1], OR, 2, '5 4') + dot(o[0], o[1]) + dot(o[0] + 70, o[1], OR) + dot(c[0], c[1], OR) + lb(o[0] - 10, o[1] + 20, k ? 'X' : 'A', 15) + lb(o[0] + 74, o[1] + 20, k ? 'Z' : 'B', 15) + lb(c[0] - 12, c[1] - 6, k ? 'Y' : 'C', 15) + tx(o[0] + 112, o[1] - 16, '40°', 15, RD, 'middle', 1); }
    var Z = [285, 228], Yp = pt(X, 70, t), dz = dir(Z, Yp);
    s += arc(Z, ch, dz - 16, dz + 16, OR, 2.5) + tx(110, 122, 'given angle', 15, NV, 'middle') + tx(300, 122, 'its copy', 15, GR, 'middle');
    s += tx(38, 280, '1. An arc from A cuts the arms at B and C.', 15) + tx(38, 305, '2. The same arc from X cuts the line at Z.', 15) + tx(38, 330, '3. Open the compass to BC. From Z, mark Y.', 15) + tx(38, 355, '4. Join XY. Now ∠X = ∠A.', 15) +
      tx(38, 400, 'Why? AB = XZ, AC = XY and BC = ZY,', 15, GR, 'start', 1) + tx(38, 424, 'so △ABC ≅ △XZY (SSS).', 15, GR, 'start', 1) + tx(38, 464, 'No protractor needed: the compass', 15) + tx(38, 486, 'carries lengths, not degrees.', 15);
    var a = [505, 238], u = 55, B = pt(a, 118, u), l0 = pt(a, -28, u), l1 = pt(a, 152, u), D = pt(a, 42, u), F = pt(B, 42, u), E = [B[0] + 42, B[1]], q1 = pt(a, 66, u / 2), q2 = pt(B, 66, u / 2), df = dir(F, E), c2 = 2 * 42 * Math.sin(u / 2 * Math.PI / 180);
    s += ln(425, 238, 745, 238, NV, 3) + ln(l0[0], l0[1], l1[0], l1[1], NV, 2.5) + ln(440, B[1], 745, B[1], GR, 3) + arc(a, 42, -8, u + 8, SK, 2.5) + arc(B, 42, -8, u + 8, SK, 2.5) + arc(F, c2, df - 16, df + 16, OR, 2.5) +
      dot(a[0], a[1]) + dot(B[0], B[1]) + dot(a[0] + 42, 238, OR) + dot(D[0], D[1], OR) + dot(E[0], E[1], OR) + dot(F[0], F[1], OR) +
      lb(a[0] + 6, 258, 'A', 15) + lb(B[0] - 15, B[1] - 6, 'B', 15) + lb(a[0] + 50, 258, 'C', 15) + lb(D[0] - 13, D[1] - 2, 'D', 15) + lb(E[0] + 8, E[1] + 20, 'E', 15) + lb(F[0] - 13, F[1] - 2, 'F', 15) +
      lb(758, 243, 'm', 15) + lb(758, B[1] + 5, 'n', 15) + lb(l1[0] + 14, l1[1] + 8, 'l', 15) + tx(q1[0] + 10, q1[1] + 5, '55°', 15, RD, 'middle', 1) + tx(q2[0] + 10, q2[1] + 5, '55°', 15, RD, 'middle', 1);
    s += tx(428, 290, '1. Draw a line l across m at A.', 15) + tx(428, 315, '2. Pick a point B on l.', 15) + tx(428, 340, '3. Copy the angle at A to the point B:', 15) + tx(446, 362, 'equal arcs from A and B, then FE = DC.', 15) + tx(428, 387, '4. Join BE and extend it: line n.', 15) +
      tx(428, 432, 'Equal corresponding angles,', 15, GR, 'start', 1) + tx(428, 456, 'so n ∥ m.', 15, GR, 'start', 1);
    return S(800, 520, 'Steps to copy a 40 degree angle and to draw a parallel line by copying a 55 degree angle', BG, s);
  })();
  var P4 = (function () {
    var s = tx(400, 38, 'A family of angles from one equilateral triangle', 22, NV, 'middle', 1) + rc(20, 56, 370, 240, '#fff', NV, 14) + rc(410, 56, 370, 240, '#fff', NV, 14) + tx(205, 84, 'Constructing a 60° angle', 16, NV, 'middle', 1) + tx(595, 84, 'A regular hexagon', 16, NV, 'middle', 1);
    var A = [60, 268], r = 135, B = [A[0] + r, 268], C = pt(A, r, 60), e = pt(A, 168, 60), l = pt(A, 50, 30);
    s += ln(A[0], 268, 360, 268, NV, 3) + arc(A, r, -5, 74, SK, 2.5) + arc(B, r, 106, 134, OR, 2.5) + ln(A[0], A[1], e[0], e[1], GR, 3) + ln(B[0], B[1], C[0], C[1], OR, 2, '5 4') + dot(A[0], A[1]) + dot(B[0], B[1]) + dot(C[0], C[1], OR) +
      lb(A[0] - 12, 286, 'A', 15) + lb(B[0], 288, 'B', 15) + lb(C[0] - 15, C[1] - 2, 'C', 15) + lb(370, 273, 'X', 15) + tx(l[0], l[1] + 5, '60°', 15, RD, 'middle', 1) +
      tx(232, 128, 'AB = AC = BC', 15, NV, 'start', 1) + tx(232, 150, '(all the same radius)', 15) + tx(232, 174, 'So △ABC is equilateral', 15) + tx(232, 196, 'and ∠CAX = 60°.', 15, GR, 'start', 1);
    s += hexFig([512, 188], 76, false) + tx(608, 132, '6 triangles meet', 15) + tx(608, 153, 'at the centre:', 15) + tx(608, 176, '6 × 60° = 360°', 16, OR, 'start', 1) + tx(608, 216, 'Each corner:', 15) + tx(608, 239, '60° + 60° = 120°', 16, RD, 'start', 1) + tx(608, 274, 'no gap, no overlap', 15, GR);
    var L = [[60, 'equilateral △'], [120, '60° + 60°'], [30, 'bisect 60°'], [15, 'bisect 30°'], [90, '⟂ at a point'], [45, 'bisect 90°']], k;
    for (k = 0; k < 6; k++) { var bx = 20 + 128 * k, an = L[k][0], v = [bx + (an > 90 ? 66 : 26), 452], q = pt(v, 72, an); s += rc(bx, 310, 120, 196, '#fff', NV, 12) + tx(bx + 60, 338, an + '°', 19, OR, 'middle', 1) + ln(v[0], v[1], v[0] + (an > 90 ? 46 : 84), v[1], NV, 3) + ln(v[0], v[1], q[0], q[1], NV, 3) + arc(v, 24, 0, an, RD, 2) + dot(v[0], v[1]) + tx(bx + 60, 490, L[k][1], 15, NV, 'middle'); }
    return S(800, 520, 'A 60 degree angle from an equilateral triangle, a regular hexagon, and the angles 60, 120, 30, 15, 90 and 45 degrees drawn to scale', BG2, s);
  })();
  var P5 = (function () {
    var s = tx(400, 38, 'Can 2 × 1 tiles cover it?', 22, NV, 'middle', 1) + rc(20, 56, 760, 178, '#fff', NV, 14), i, j, g = 22;
    s += plain(50, 76, 4, 6, g); for (j = 0; j < 6; j++) for (i = 0; i < 2; i++) s += dom(50, 76, g, 2 * i, j, 2 * i + 1, j);
    s += plain(300, 87, 3, 4, g); for (i = 0; i < 3; i++) for (j = 0; j < 2; j++) s += dom(300, 87, g, i, 2 * j, i, 2 * j + 1);
    s += plain(545, 87, 3, 5, g); for (i = 0; i < 3; i++) for (j = 0; j < 2; j++) s += dom(545, 87, g, i, 2 * j, i, 2 * j + 1, SK); s += dom(545, 87, g, 0, 4, 1, 4, SK) + rc(545 + 4 * g + 3, 87 + 2 * g + 3, g - 6, g - 6, RD, '', 3);
    s += tx(116, 190, '4 × 6: both sides even', 15, NV, 'middle') + tx(116, 214, 'Yes: 12 tiles', 16, GR, 'middle', 1) + tx(344, 190, '3 × 4: one side even', 15, NV, 'middle') + tx(344, 214, 'Yes: 6 tiles', 16, GR, 'middle', 1) + tx(600, 190, '3 × 5: both odd, 15 squares', 15, NV, 'middle') + tx(600, 214, 'No: one square is always left', 16, RD, 'middle', 1);
    s += rc(20, 246, 370, 262, '#fff', NV, 14) + rc(410, 246, 370, 262, '#fff', NV, 14) + tx(205, 274, '5 × 3, one black square removed', 16, NV, 'middle', 1) + tx(595, 274, '5 × 3, one white corner removed', 16, NV, 'middle', 1);
    s += chess(48, 292, 5, 3, 32, [[0, 1]]) + tx(96, 478, '14 squares', 15, NV, 'middle') + tx(172, 318, 'White: 8', 16, NV, 'start', 1) + tx(172, 342, 'Black: 6', 16, NV, 'start', 1) + tx(172, 378, 'Each tile covers', 15) + tx(172, 400, '1 white + 1 black.', 15) + tx(172, 436, 'Cannot be tiled', 17, RD, 'start', 1);
    s += chess(438, 292, 5, 3, 32, [[0, 0]]) + dom(438, 292, 32, 0, 1, 0, 2); for (j = 0; j < 3; j++) s += dom(438, 292, 32, 1, j, 2, j) + dom(438, 292, 32, 3, j, 4, j);
    s += tx(486, 478, '14 squares', 15, NV, 'middle') + tx(562, 318, 'White: 7', 16, NV, 'start', 1) + tx(562, 342, 'Black: 7', 16, NV, 'start', 1) + tx(562, 378, 'Equal counts, and', 15) + tx(562, 400, 'a tiling is found.', 15) + tx(562, 436, 'Can be tiled: 7 tiles', 17, GR, 'start', 1);
    return S(800, 520, 'Grids tiled with 2 by 1 tiles: even sides work, odd by odd fails, and the chessboard colouring test for a 5 by 3 grid with a square removed', BG, s);
  })();

  /* ---------- lab 1: construction player ---------- */
  var CONS = [
    { name: 'Perpendicular bisector', plab: 'Compass radius (XY is 12 cm)', min: 8, max: 19, step: 1, val: 16, fmt: function (v) { return half(v) + ' cm'; },
      make: function (v) {
        var r = v * 10, X = [160, 170], Y = [400, 170], meet = v > 12, th = meet ? Math.acos(120 / r) * 180 / Math.PI : 0, h = meet ? Math.sqrt(r * r - 14400) : 0, wait = { t: 'Move the slider to a radius of more than 6 cm (half of XY) first.', d: function () { return ''; } };
        return { base: ln(160, 170, 400, 170, NV, 3) + dot(160, 170) + dot(400, 170) + lb(145, 176, 'X', 15) + lb(415, 176, 'Y', 15), steps: [
          { t: 'Start with a line segment XY. Here XY = 12 cm.', d: function () { return ''; } },
          { t: meet ? 'Open the compass to ' + half(v) + ' cm (more than half of XY). From X, and then from Y, draw arcs above XY. They meet at A.' : (v === 12 ? 'With a radius of exactly 6 cm the two arcs only touch at one point, on XY itself. That does not help.' : 'With a radius of ' + half(v) + ' cm the arcs from X and Y do not meet at all! The radius must be more than half of XY.'),
            d: function (c) { return meet ? arc(X, r, th - 13, th + 13, c, 2.5) + arc(Y, r, 180 - th - 13, 180 - th + 13, c, 2.5) + dot(280, 170 - h, c) + lb(297, 175 - h, 'A', 15) : arc(X, r, 0, 55, c, 2.5) + arc(Y, r, 125, 180, c, 2.5); } },
          meet ? { t: 'Keep the same radius. From X, and then from Y, draw arcs below XY. They meet at B.', d: function (c) { return arc(X, r, -th - 13, -th + 13, c, 2.5) + arc(Y, r, 180 + th - 13, 180 + th + 13, c, 2.5) + dot(280, 170 + h, c) + lb(297, 175 + h, 'B', 15); } } : wait,
          meet ? { t: 'Join A and B with the ruler. AB is the perpendicular bisector of XY: it passes through the midpoint O (OX = OY = 6 cm) and makes 90° with XY.', d: function (c) { return ln(280, Math.max(8, 150 - h), 280, Math.min(332, 190 + h), c, 3) + rt(280, 170, 12, 1, -1) + ln(220, 164, 220, 176, RD, 2) + ln(340, 164, 340, 176, RD, 2) + lb(268, 188, 'O', 15); } } : wait
        ] };
      } },
    { name: '90° at a point', plab: 'Radius of the arcs from X and Y', min: 12, max: 22, step: 1, val: 16, fmt: function (v) { return half(v) + ' cm'; },
      make: function (v) {
        var r = v * 10, O = [280, 255], X = [180, 255], Y = [380, 255], th = Math.acos(100 / r) * 180 / Math.PI, h = Math.sqrt(r * r - 10000);
        return { base: ln(40, 255, 520, 255, NV, 3) + dot(280, 255) + lb(280, 276, 'O', 15), steps: [
          { t: 'Start with a line and a point O on it. We want a 90° angle at O.', d: function () { return ''; } },
          { t: 'With centre O and any radius (here 5 cm), cut the line on both sides at X and Y. Now O is the midpoint of XY.', d: function (c) { return arc(O, 100, -12, 12, c, 2.5) + arc(O, 100, 168, 192, c, 2.5) + dot(180, 255) + dot(380, 255) + lb(180, 276, 'X', 15) + lb(380, 276, 'Y', 15); } },
          { t: 'Open the compass wider, to ' + half(v) + ' cm. Draw an arc from X and an arc from Y with this same radius. They meet at A.', d: function (c) { return arc(X, r, th - 12, th + 12, c, 2.5) + arc(Y, r, 180 - th - 12, 180 - th + 12, c, 2.5) + dot(280, 255 - h, c) + lb(297, 258 - h, 'A', 15); } },
          { t: 'Join OA. It is the perpendicular bisector of XY, so the angle at O is 90°. One pair of arcs was enough, because O is already a point on the perpendicular bisector.', d: function (c) { return ln(280, 255, 280, Math.max(10, 235 - h), c, 3) + rt(280, 255, 13, 1, -1) + tx(300, 238, '90°', 15, GR, 'start', 1); } }
        ] };
      } },
    { name: 'Angle bisector', plab: 'Size of the angle', min: 30, max: 150, step: 5, val: 70, fmt: function (v) { return v + '°'; },
      make: function (t) {
        var O = [240, 300], ra = 130, rho = 150, hs = ra * Math.sin(t / 2 * Math.PI / 180), d = ra * Math.cos(t / 2 * Math.PI / 180) + Math.sqrt(rho * rho - hs * hs), A = pt(O, ra, 0), B = pt(O, ra, t), C = pt(O, d, t / 2), E = pt(O, 240, t), yl = pt(O, 256, t), bl = pt(B, 16, t + 90), cl = pt(C, 17, t / 2 - 90), a1 = dir(A, C), a2 = dir(B, C), F = pt(O, d + 55, t / 2), q1 = pt(O, 190, t / 4), q2 = pt(O, 190, 3 * t / 4);
        return { base: ln(240, 300, 530, 300, NV, 3) + ln(240, 300, E[0], E[1], NV, 3) + dot(240, 300) + lb(232, 320, 'O', 15) + lb(545, 305, 'X', 15) + lb(yl[0], yl[1] + 5, 'Y', 15), steps: [
          { t: 'Start with the angle XOY. Here it is ' + t + '°.', d: function () { return ''; } },
          { t: 'With centre O, draw an arc that cuts the two arms at A and B. So OA = OB.', d: function (c) { return arc(O, ra, -5, t + 5, c, 2.5) + dot(A[0], A[1]) + dot(B[0], B[1]) + lb(A[0] + 4, 320, 'A', 15) + lb(bl[0], bl[1] + 5, 'B', 15); } },
          { t: 'Choose a sufficiently long radius. Draw an arc from A, and with the same radius an arc from B. They meet at C. So AC = BC.', d: function (c) { return arc(A, rho, a1 - 11, a1 + 11, c, 2.5) + arc(B, rho, a2 - 11, a2 + 11, c, 2.5) + dot(C[0], C[1], c) + lb(cl[0], cl[1] + 5, 'C', 15); } },
          { t: 'Join OC. By SSS, △OAC ≅ △OBC, so OC bisects the angle: ' + t + '° = ' + half(t) + '° + ' + half(t) + '°.', d: function (c) { return ln(240, 300, F[0], F[1], c, 3) + tx(q1[0], q1[1] + 5, half(t) + '°', 14, RD, 'middle', 1) + tx(q2[0], q2[1] + 5, half(t) + '°', 14, RD, 'middle', 1); } }
        ] };
      } },
    { name: 'Copy an angle', plab: 'Size of the angle to copy', min: 20, max: 140, step: 5, val: 50, fmt: function (v) { return v + '°'; },
      make: function (t) {
        var A = [125, 165], X = [335, 318], B = [185, 165], Z = [395, 318], C = pt(A, 60, t), Y = pt(X, 60, t), e1 = pt(A, 138, t), e2 = pt(X, 150, t), ch = 120 * Math.sin(t / 2 * Math.PI / 180), dz = dir(Z, Y), cl = pt(A, 78, t + 13), yl = pt(X, 78, t + 13);
        return { base: ln(125, 165, 295, 165, NV, 3) + ln(125, 165, e1[0], e1[1], NV, 3) + dot(125, 165) + lb(113, 184, 'A', 15) + ln(335, 318, 520, 318, NV, 3) + dot(335, 318) + lb(323, 336, 'X', 15), steps: [
          { t: 'Here is an angle A of ' + t + '°. We want an exact copy of it at the point X on the new line, without measuring.', d: function () { return ''; } },
          { t: 'Draw an arc from A that cuts both arms, at B and C. Triangle ABC is isosceles (AB = AC).', d: function (c) { return arc(A, 60, -7, t + 7, c, 2.5) + dot(B[0], B[1]) + dot(C[0], C[1]) + lb(190, 184, 'B', 15) + lb(cl[0], cl[1] + 5, 'C', 15); } },
          { t: 'With the same radius, draw an arc from X. It cuts the new line at Z.', d: function (c) { return arc(X, 60, -7, t + 7, c, 2.5) + dot(Z[0], Z[1]) + lb(400, 336, 'Z', 15); } },
          { t: 'Measure BC with the compass. With centre Z and this opening, cut the arc at Y. Now ZY = BC.', d: function (c) { return ln(B[0], B[1], C[0], C[1], c, 2, '5 4') + arc(Z, ch, dz - 14, dz + 14, c, 2.5) + ln(Z[0], Z[1], Y[0], Y[1], c, 2, '5 4') + dot(Y[0], Y[1], c) + lb(yl[0], yl[1] + 5, 'Y', 15); } },
          { t: 'Join XY. The three sides match, so the triangles are congruent (SSS) and the angle at X equals the angle at A: ' + t + '°.', d: function (c) { return ln(335, 318, e2[0], e2[1], c, 3); } }
        ] };
      } },
    { name: '60° angle', plab: 'Compass radius (any radius works)', min: 8, max: 20, step: 1, val: 14, fmt: function (v) { return half(v) + ' cm'; },
      make: function (v) {
        var r = v * 10, A = [150, 285], B = [150 + r, 285], C = pt(A, r, 60), e = pt(A, r + 42, 60), l = pt(A, 52, 30);
        return { base: ln(150, 285, 500, 285, NV, 3) + dot(150, 285) + lb(138, 304, 'A', 15) + lb(514, 290, 'X', 15), steps: [
          { t: 'Start with a line segment AX. We want a 60° angle at A.', d: function () { return ''; } },
          { t: 'Draw an arc with centre A and any radius (here ' + half(v) + ' cm). It cuts AX at B.', d: function (c) { return arc(A, r, -6, 76, c, 2.5) + dot(B[0], B[1]) + lb(B[0] + 4, 304, 'B', 15); } },
          { t: 'With the same radius, draw an arc from B that cuts the first arc. Call the meeting point C.', d: function (c) { return arc(B, r, 106, 134, c, 2.5) + dot(C[0], C[1], c) + lb(C[0] - 16, C[1] - 2, 'C', 15); } },
          { t: 'Join AC. AB = AC = BC (all equal to the radius), so triangle ABC is equilateral and the angle CAX is 60°. Change the radius: the angle stays 60°.', d: function (c) { return ln(A[0], A[1], e[0], e[1], c, 3) + ln(B[0], B[1], C[0], C[1], c, 2, '5 4') + tx(l[0], l[1] + 5, '60°', 15, RD, 'middle', 1); } }
        ] };
      } },
    { name: 'Parallel line', plab: 'Angle between l and m', min: 30, max: 150, step: 5, val: 55, fmt: function (v) { return v + '°'; },
      make: function (t) {
        var A = [240, 275], B = pt(A, 150, t), l0 = pt(A, -45, t), l1 = pt(A, 232, t), ll = pt(A, 246, t), D = pt(A, 55, t), F = pt(B, 55, t), E = [B[0] + 55, B[1]], ch = 110 * Math.sin(t / 2 * Math.PI / 180), df = dir(F, E), bl = pt(B, 17, t + 90), dl = pt(D, 16, t + 90), fl = pt(F, 16, t + 90), q1 = pt(A, 86, t / 2), q2 = pt(B, 86, t / 2);
        return { base: ln(40, 275, 520, 275, NV, 3) + lb(536, 280, 'm', 15), steps: [
          { t: 'Start with a line m. We want a line parallel to m.', d: function () { return ''; } },
          { t: 'Draw a line l that crosses m at A, and mark a point B on l. The new line will pass through B. Line l is the transversal.', d: function (c) { return ln(l0[0], l0[1], l1[0], l1[1], c, 2.5) + dot(A[0], A[1]) + dot(B[0], B[1]) + lb(A[0] + (t > 90 ? -16 : 16), 294, 'A', 15) + lb(bl[0], bl[1] + 5, 'B', 15) + lb(ll[0], ll[1] + 5, 'l', 15); } },
          { t: 'With one radius, draw an arc from A (it cuts m at C and l at D) and an arc from B (it cuts l at F).', d: function (c) { return arc(A, 55, -9, t + 9, c, 2.5) + arc(B, 55, -9, t + 9, c, 2.5) + dot(295, 275) + dot(D[0], D[1]) + dot(F[0], F[1]) + lb(300, 294, 'C', 15) + lb(dl[0], dl[1] + 5, 'D', 15) + lb(fl[0], fl[1] + 5, 'F', 15); } },
          { t: 'Measure CD with the compass. With centre F and this opening, cut the arc from B at E. Now FE = DC.', d: function (c) { return arc(F, ch, df - 13, df + 13, c, 2.5) + dot(E[0], E[1], c) + lb(E[0] + 8, E[1] + 20, 'E', 15); } },
          { t: 'Join BE and extend it both ways: this is line n. The angle at B is a copy of the angle at A (' + t + '°). Corresponding angles are equal, so n ∥ m.', d: function (c) { return ln(40, B[1], 520, B[1], c, 3) + lb(536, B[1] + 5, 'n', 15) + tx(q1[0], q1[1] + 5, t + '°', 14, RD, 'middle', 1) + tx(q2[0], q2[1] + 5, t + '°', 14, RD, 'middle', 1); } }
        ] };
      } }
  ];
  var LAB_CON = {
    id: 'build', icon: '📐', title: 'Construction player', desc: 'Pick a construction, then press Next to watch each ruler-and-compass step. Move the slider and see what changes.',
    html: function () {
      return '<div class="oc-ctl"><label>Construction</label>' + CONS.map(function (c, i) { return '<button type="button" class="s7-btn" data-c="' + i + '">' + c.name + '</button>'; }).join('') + '</div>' +
        '<div class="oc-ctl"><label data-r="plab">Size</label><input type="range" data-r="par" aria-label="Change the size"><b data-r="pval"></b></div>' +
        '<div data-r="stage" style="width:100%;max-width:560px;margin:8px auto"></div>' +
        '<div class="oc-note" data-r="txt" role="status"></div>' +
        '<div class="oc-ctl"><button type="button" class="s7-btn" data-r="back">← Back</button><button type="button" class="s7-btn on" data-r="next">Next →</button><button type="button" class="s7-btn" data-r="again">↺ Start again</button><span class="oc-small" data-r="cnt"></span></div>';
    },
    init: function (root) {
      var q = function (s) { return root.querySelector('[data-r="' + s + '"]'); }, ci = 0, si = 0, par = q('par');
      function draw() {
        var c = CONS[ci], m = c.make(+par.value), n = m.steps.length, i, s;
        if (si > n - 1) si = n - 1;
        s = '<svg viewBox="0 0 560 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + c.name + ', step ' + (si + 1) + '" font-family="Plus Jakarta Sans, Arial, sans-serif" style="width:100%;height:auto;display:block"><rect width="560" height="340" rx="14" fill="#f4f7ff"/>' + m.base;
        for (i = 0; i <= si; i++) s += m.steps[i].d(i === si ? OR : OLD);
        q('stage').innerHTML = s + '</svg>';
        q('txt').innerHTML = '<b>Step ' + (si + 1) + ' of ' + n + ':</b> ' + m.steps[si].t + (si === n - 1 ? ' ✅' : '');
        q('pval').textContent = c.fmt(+par.value);
        q('cnt').textContent = si === n - 1 ? 'Finished. Move the slider or pick another construction.' : 'Predict the next step, then press Next.';
        q('back').disabled = si === 0; q('next').disabled = si === n - 1;
      }
      function pick(i) {
        ci = i; si = 0; var c = CONS[ci];
        par.min = c.min; par.max = c.max; par.step = c.step; par.value = c.val; q('plab').textContent = c.plab;
        [].slice.call(root.querySelectorAll('[data-c]')).forEach(function (b) { b.className = 's7-btn' + (+b.getAttribute('data-c') === ci ? ' on' : ''); });
        draw();
      }
      root.addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b || !root.contains(b)) return;
        if (b.hasAttribute('data-c')) return pick(+b.getAttribute('data-c'));
        var r = b.getAttribute('data-r');
        if (r === 'next') { si++; draw(); } else if (r === 'back') { if (si > 0) si--; draw(); } else if (r === 'again') { si = 0; draw(); }
      });
      par.addEventListener('input', draw);
      pick(0);
    }
  };

  /* ---------- lab 2: put the steps in order ---------- */
  var ORD = [
    ['Perpendicular bisector of XY', ['Draw the line segment XY.', 'With one radius (more than half of XY), draw arcs from X and from Y above XY. They meet at A.', 'Do the same below XY with the same radius. These arcs meet at B.', 'Join A and B. AB is the perpendicular bisector.']],
    ['A 90° angle at a point O on a line', ['Draw a line and mark the point O on it.', 'With centre O, mark X and Y on the line at equal distances from O.', 'With a bigger radius, draw arcs from X and from Y that meet at A.', 'Join OA. It makes 90° with the line.']],
    ['Bisecting the angle XOY', ['Draw the angle XOY.', 'With centre O, draw an arc that cuts the arms at A and B.', 'With one radius, draw arcs from A and from B that meet at C.', 'Join OC. It bisects the angle.']],
    ['Copying angle A to a point X', ['Draw a new line and mark the point X on it.', 'Draw an arc from A that cuts both arms of the angle, at B and C.', 'With the same radius, draw an arc from X. It cuts the new line at Z.', 'Open the compass to the length BC. From Z, cut the arc at Y.', 'Join XY. The angle at X equals the angle at A.']],
    ['A 60° angle at A', ['Draw a line segment AX.', 'Draw an arc with centre A. It cuts AX at B.', 'With the same radius, draw an arc from B. It cuts the first arc at C.', 'Join AC. Angle CAX is 60°.']],
    ['A line parallel to m', ['Draw a line l that crosses m at A.', 'Choose a point B on l, away from A.', 'Copy the angle between m and l so that its vertex is at B.', 'Extend the new arm through B both ways. This line is parallel to m.']],
    ['A 45° angle', ['Draw a line and mark the point O on it.', 'Construct a 90° angle at O using arcs from two points X and Y on the line.', 'With centre O, draw an arc cutting both arms of the 90° angle, then equal arcs from those two points.', 'Join O to the point where the last two arcs meet. Each half is 45°.']]
  ];
  var LAB_ORD = {
    id: 'order', icon: '🔢', title: 'Steps in order', desc: 'The steps of a construction are jumbled. Tap them in the right order, then check.',
    html: function () {
      return '<div class="oc-ctl"><label>Construct</label><b data-r="name"></b></div><p class="oc-small">Jumbled steps: tap the step that comes next.</p><div data-r="pool" style="display:grid;gap:8px"></div>' +
        '<p class="oc-small" style="margin-top:12px">Your order: tap a step here to send it back.</p><div class="s7-drop" data-r="drop"></div><div data-r="msg" role="status"></div>' +
        '<div class="oc-ctl"><button type="button" class="s7-btn on" data-r="check">Check my order</button><button type="button" class="s7-btn" data-r="reset">↺ Jumble again</button><button type="button" class="s7-btn" data-r="next">Next construction →</button><span class="oc-small" data-r="score"></span></div>';
    },
    init: function (root) {
      var q = function (s) { return root.querySelector('[data-r="' + s + '"]'); }, order = shuf([0, 1, 2, 3, 4, 5, 6]), ri = 0, steps, pool, placed, checked, won, solved = 0, ST = 'border-radius:12px;text-align:left;display:block;width:100%';
      function render() {
        q('pool').innerHTML = pool.map(function (i) { return '<button type="button" class="s7-chipx" style="' + ST + '" data-p="' + i + '">' + steps[i] + '</button>'; }).join('');
        q('drop').innerHTML = placed.length ? placed.map(function (i, k) { return '<button type="button" class="s7-chipx' + (checked ? (i === k ? ' ok' : ' no') : '') + '" style="' + ST + '" data-d="' + k + '"><b>' + (k + 1) + '.</b> ' + steps[i] + '</button>'; }).join('') : '<span class="oc-small">Nothing here yet. Tap the first step above.</span>';
        q('score').textContent = 'Constructions put in order: ' + solved;
      }
      function start() {
        steps = ORD[order[ri]][1]; q('name').textContent = ORD[order[ri]][0];
        do { pool = shuf(steps.map(function (_, i) { return i; })); } while (pool.every(function (v, i) { return v === i; }));
        placed = []; checked = false; won = false; q('msg').innerHTML = ''; render();
      }
      root.addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b || !root.contains(b)) return;
        var r = b.getAttribute('data-r');
        if (b.hasAttribute('data-p')) { if (won) return; var i = +b.getAttribute('data-p'); pool.splice(pool.indexOf(i), 1); placed.push(i); checked = false; q('msg').innerHTML = ''; render(); }
        else if (b.hasAttribute('data-d')) { if (won) return; var k = +b.getAttribute('data-d'); pool.push(placed.splice(k, 1)[0]); checked = false; q('msg').innerHTML = ''; render(); }
        else if (r === 'check') {
          if (won) return;
          if (pool.length) { q('msg').innerHTML = '<div class="oc-note">Place all the steps first: ' + pool.length + ' still to go.</div>'; return; }
          checked = true; var good = placed.filter(function (v, j) { return v === j; }).length;
          if (good === steps.length) { won = true; solved++; q('msg').innerHTML = '<div class="oc-good"><b>✅ Perfect order.</b> Now try this construction in your notebook with a ruler and compass.</div>'; }
          else q('msg').innerHTML = '<div class="oc-alert"><b>' + good + ' of ' + steps.length + ' steps are in the right place.</b> Tap a red step to send it back, then place it again. Ask yourself: which points must exist before this step can be done?</div>';
          render();
        }
        else if (r === 'reset') start();
        else if (r === 'next') { ri = (ri + 1) % order.length; start(); }
      });
      start();
    }
  };

  /* ---------- lab 3: tiles round a point ---------- */
  var SH = [['Equilateral triangle', 3, 60, 105], ['Square', 4, 90, 90], ['Regular pentagon', 5, 108, 78], ['Regular hexagon', 6, 120, 66], ['Regular octagon', 8, 135, 56]];
  var LAB_PT = {
    id: 'point', icon: '🔷', title: 'Tiles round a point', desc: 'Pick a tile shape and add copies round one point. Do they close up exactly, or is there a gap or an overlap?',
    html: function () {
      return '<div class="oc-ctl"><label>Tile shape</label>' + SH.map(function (s, i) { return '<button type="button" class="s7-btn" data-s="' + i + '">' + s[0] + '</button>'; }).join('') + '</div>' +
        '<div data-r="stage" style="width:100%;max-width:420px;margin:8px auto"></div><div data-r="msg" role="status"></div>' +
        '<div class="oc-ctl"><button type="button" class="s7-btn on" data-r="add">➕ Add a tile</button><button type="button" class="s7-btn" data-r="rem">➖ Remove a tile</button><button type="button" class="s7-btn" data-r="clear">↺ Start again</button></div>' +
        '<p class="oc-small">The angles of the regular pentagon (108°) and octagon (135°) are given to you here. You will learn how to find them in later classes.</p>';
    },
    init: function (root) {
      var q = function (s) { return root.querySelector('[data-r="' + s + '"]'); }, si = 0, n = 0, F = ['#fdf0c0', '#d6e9fa', '#d3efe1'];
      function draw() {
        var sh = SH[si], al = sh[2], side = sh[3], O = [200, 180], sum = n * al, max = Math.ceil(360 / al), k, j, s;
        s = '<svg viewBox="0 0 400 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + n + ' tiles round a point" font-family="Plus Jakarta Sans, Arial, sans-serif" style="width:100%;height:auto;display:block"><rect width="400" height="360" rx="14" fill="#fff8ef"/>';
        for (k = 0; k < n; k++) {
          var p = O, h = k * al, v = [O];
          for (j = 0; j < sh[1] - 1; j++) { p = pt(p, side, h); v.push(p); h += 180 - al; }
          s += poly(v, (k + 1) * al > 360 ? RD : F[k % 3], NV, 2).replace('stroke=', ((k + 1) * al > 360 ? 'fill-opacity=".45" ' : '') + 'stroke=');
        }
        if (n > 0 && sum < 360) { var g = pt(O, 62, (sum + 360) / 2); s += arc(O, 40, sum, 360, OR, 2.5, '5 4') + tx(g[0], g[1] + 5, (360 - sum) + '°', 15, OR, 'middle', 1); }
        s += dot(200, 180, OR, 5) + tx(12, 24, 'Each angle of this tile: ' + al + '°', 14, NV, 'start', 1) + tx(12, 348, 'Angles at the point: ' + (n ? n + ' × ' + al + '° = ' + sum + '°' : '0°'), 14, NV, 'start', 1);
        q('stage').innerHTML = s + '</svg>';
        var m;
        if (!n) m = '<div class="oc-note"><b>Predict first:</b> how many of these tiles will fit round the orange point with no gap and no overlap? Or will they never fit? Then tap Add a tile.</div>';
        else if (sum === 360) m = '<div class="oc-good"><b>✅ ' + n + ' × ' + al + '° = 360°.</b> The tiles close up exactly round the point: no gap, no overlap. Copies of this shape can tile the whole plane.</div>';
        else if (sum > 360) m = '<div class="oc-alert"><b>❌ ' + n + ' × ' + al + '° = ' + sum + '°, which is more than 360°.</b> The red tile overlaps the first one by ' + (sum - 360) + '°. With one tile fewer there is a gap. So copies of this shape alone cannot fit round a point, and it cannot tile the plane by itself.</div>';
        else m = '<div class="oc-note"><b>' + n + ' × ' + al + '° = ' + sum + '°.</b> Gap left: 360° − ' + sum + '° = ' + (360 - sum) + '°.' + (360 - sum < al ? ' The gap is smaller than ' + al + '°. What will happen if you add one more tile?' : '') + '</div>';
        q('msg').innerHTML = m; q('add').disabled = n >= max; q('rem').disabled = n === 0;
      }
      root.addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b || !root.contains(b)) return;
        var r = b.getAttribute('data-r');
        if (b.hasAttribute('data-s')) { si = +b.getAttribute('data-s'); n = 0; [].slice.call(root.querySelectorAll('[data-s]')).forEach(function (x) { x.className = 's7-btn' + (+x.getAttribute('data-s') === si ? ' on' : ''); }); }
        else if (r === 'add') { if (n < Math.ceil(360 / SH[si][2])) n++; } else if (r === 'rem') { if (n > 0) n--; } else if (r === 'clear') n = 0; else return;
        draw();
      });
      root.querySelector('[data-s="0"]').className = 's7-btn on'; draw();
    }
  };

  /* ---------- lab 4: can the region be tiled with 2 x 1 tiles? ---------- */
  var LAB_DOM = {
    id: 'domino', icon: '🧩', title: 'Can it be tiled?', desc: 'A fresh region each time. Decide whether 2 × 1 tiles can cover it with no gaps and no overlaps. You may place tiles to test your idea.',
    html: function () {
      return '<div class="oc-ctl"><label>Region</label><b data-r="info"></b><button type="button" class="s7-btn" data-r="chess">🏁 Chessboard colours</button></div>' +
        '<div data-r="stage" style="width:100%;margin:8px auto"></div><p class="oc-small">Tap two neighbouring squares to place a 2 × 1 tile. Tap a tile to remove it.</p>' +
        '<div class="oc-ctl"><label>Your answer</label><button type="button" class="s7-btn" data-r="yes">✅ Can be tiled</button><button type="button" class="s7-btn" data-r="no">❌ Cannot be tiled</button></div>' +
        '<div data-r="msg" role="status"></div><div class="oc-ctl"><button type="button" class="s7-btn on" data-r="new">New region →</button><span class="oc-small" data-r="score"></span></div>';
    },
    init: function (root) {
      var q = function (s) { return root.querySelector('[data-r="' + s + '"]'); }, R, C, on, tile, sel, chs = false, done, mate, nRem, score = 0, total = 0, streak = 0, tid, CS = 50;
      function rnd(a) { return a[Math.floor(Math.random() * a.length)]; }
      function nb(i) { var r = Math.floor(i / C), c = i % C, o = []; if (r > 0) o.push(i - C); if (r < R - 1) o.push(i + C); if (c > 0) o.push(i - 1); if (c < C - 1) o.push(i + 1); return o.filter(function (j) { return on[j]; }); }
      function col(i) { return (Math.floor(i / C) + i % C) % 2; }
      function solve() {   /* largest matching between black and white squares; returns partner list or null */
        var m = [], i, cnt = 0, N = R * C, seen;
        for (i = 0; i < N; i++) m.push(-1);
        function tryK(u) { var a = nb(u), k, w; for (k = 0; k < a.length; k++) { w = a[k]; if (seen[w]) continue; seen[w] = 1; if (m[w] < 0 || tryK(m[w])) { m[w] = u; return true; } } return false; }
        for (i = 0; i < N; i++) if (on[i] && col(i) === 1) { seen = []; if (tryK(i)) cnt++; }
        var all = 0; for (i = 0; i < N; i++) if (on[i]) all++;
        if (cnt * 2 !== all) return null;
        for (i = 0; i < N; i++) if (on[i] && col(i) === 0 && m[i] >= 0) m[m[i]] = i;
        return m;
      }
      function removeCell(colour) { var a = [], i; for (i = 0; i < R * C; i++) if (on[i] && (colour < 0 || col(i) === colour)) a.push(i); on[rnd(a)] = false; nRem++; }
      function gen() {
        var odd = [3, 5], any = [2, 3, 4, 5, 6], ty = Math.floor(Math.random() * 5), i;
        if (ty === 0 || ty === 2) { R = rnd(odd); C = rnd(odd); } else { do { R = rnd(any); C = rnd(any); } while (R * C % 2); }
        on = []; tile = []; for (i = 0; i < R * C; i++) { on.push(true); tile.push(-1); }
        nRem = 0; sel = -1; done = false; tid = 0;
        if (ty === 2) removeCell(Math.random() < 0.5 ? 0 : 1);
        else if (ty === 3) { var c1 = Math.random() < 0.5 ? 0 : 1; removeCell(c1); removeCell(Math.random() < 0.5 ? c1 : 1 - c1); }
        else if (ty === 4) removeCell(-1);
        mate = solve();
        q('info').textContent = 'A ' + R + ' × ' + C + ' grid' + (nRem ? ' with ' + nRem + (nRem === 1 ? ' square' : ' squares') + ' removed' : '');
        q('msg').innerHTML = ''; q('stage').style.maxWidth = (C * 62) + 'px'; draw(false);
      }
      function draw(showSol) {
        var i, r, c, s = '<svg viewBox="0 0 ' + (C * CS + 10) + ' ' + (R * CS + 10) + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Region to be tiled" style="width:100%;height:auto;display:block;touch-action:manipulation">';
        for (i = 0; i < R * C; i++) { r = Math.floor(i / C); c = i % C; s += on[i] ? '<rect data-i="' + i + '" x="' + (5 + c * CS) + '" y="' + (5 + r * CS) + '" width="' + CS + '" height="' + CS + '" fill="' + (chs ? (col(i) ? '#33466e' : '#fff') : '#e6eeff') + '" stroke="' + NV + '" stroke-width="2" style="cursor:pointer"/>' : '<rect x="' + (9 + c * CS) + '" y="' + (9 + r * CS) + '" width="' + (CS - 8) + '" height="' + (CS - 8) + '" fill="none" stroke="#b9c3da" stroke-width="1.5" stroke-dasharray="4 4"/>'; }
        function dm(a, b, colr, attr) { var x1 = Math.min(a % C, b % C), y1 = Math.min(Math.floor(a / C), Math.floor(b / C)), w = a % C === b % C ? 1 : 2, h = w === 1 ? 2 : 1; return '<rect ' + attr + ' x="' + (11 + x1 * CS) + '" y="' + (11 + y1 * CS) + '" width="' + (w * CS - 12) + '" height="' + (h * CS - 12) + '" rx="9" fill="' + colr + '" fill-opacity=".55" stroke="' + colr + '" stroke-width="3"/>'; }
        if (showSol && mate) { for (i = 0; i < R * C; i++) if (on[i] && mate[i] > i) s += dm(i, mate[i], GR, ''); }
        else for (i = 0; i < R * C; i++) if (tile[i] >= 0) { var j = tile.indexOf(tile[i], i + 1); if (j > i) s += dm(i, j, OR, 'data-t="' + tile[i] + '" style="cursor:pointer"'); }
        if (sel >= 0) s += '<rect x="' + (8 + sel % C * CS) + '" y="' + (8 + Math.floor(sel / C) * CS) + '" width="' + (CS - 6) + '" height="' + (CS - 6) + '" fill="none" stroke="' + OR + '" stroke-width="4" pointer-events="none"/>';
        q('stage').innerHTML = s + '</svg>';
        q('score').textContent = 'Score ' + score + ' / ' + total + ' · streak ' + streak;
        q('chess').className = 's7-btn' + (chs ? ' on' : '');
      }
      function answer(say, byHand) {
        if (done) return; done = true; sel = -1; total++;
        var N = 0, W = 0, B = 0, i, can = !!mate, right = say === can, t;
        for (i = 0; i < R * C; i++) if (on[i]) { N++; if (col(i)) B++; else W++; }
        if (right) { score++; streak++; } else streak = 0;
        t = 'Step 1: Count the unit squares: ' + N + '. ';
        if (N % 2) t += 'This is odd, but every 2 × 1 tile covers exactly 2 squares, so one square is always left over.<br><b>It cannot be tiled.</b>';
        else {
          t += 'This is even, so counting alone does not decide.<br>Step 2: Colour the squares like a chessboard: ' + W + ' white and ' + B + ' black. Every tile covers 1 white and 1 black square.<br>';
          if (W !== B) t += 'Step 3: ' + W + ' ≠ ' + B + ', so some squares of one colour can never be covered.<br><b>It cannot be tiled.</b>';
          else if (can) t += 'Step 3: The counts are equal, and a tiling with ' + (N / 2) + ' tiles ' + (byHand ? 'is the one you built.' : 'is shown in green.') + (nRem ? '' : ' Tip: one side of the grid is even, so fill every line along that side with tiles.') + '<br><b>It can be tiled.</b>';
          else t += 'Step 3: The counts are equal, but some squares get cut off from their neighbours, so no arrangement works.<br><b>It cannot be tiled.</b>';
        }
        if (!chs && N % 2 === 0) chs = true;
        q('msg').innerHTML = '<div class="' + (right ? 'oc-good' : 'oc-alert') + '"><b>' + (byHand ? '✅ You covered every square: that proves it. ' : right ? '✅ Correct. ' : '❌ Not quite. ') + '</b>' + t + '</div>';
        draw(can && !byHand);
      }
      root.addEventListener('click', function (e) {
        var b = e.target.closest('button'), g = e.target.closest('[data-i],[data-t]'), i;
        if (b && root.contains(b)) {
          var r = b.getAttribute('data-r');
          if (r === 'new') gen(); else if (r === 'yes') answer(true, false); else if (r === 'no') answer(false, false);
          else if (r === 'chess') { chs = !chs; draw(done && !!mate && tile.indexOf(-1, 0) >= 0 && q('msg').innerHTML.indexOf('covered every') < 0); }
          return;
        }
        if (!g || !root.contains(g) || done) return;
        if (g.hasAttribute('data-t')) { var id = +g.getAttribute('data-t'); for (i = 0; i < tile.length; i++) if (tile[i] === id) tile[i] = -1; sel = -1; draw(false); return; }
        i = +g.getAttribute('data-i');
        if (tile[i] >= 0) return;
        if (sel >= 0 && sel !== i && nb(sel).indexOf(i) >= 0) {
          tile[sel] = tile[i] = tid++; sel = -1; draw(false);
          var full = true; for (var k = 0; k < tile.length; k++) if (on[k] && tile[k] < 0) full = false;
          if (full) answer(true, true);
        } else { sel = sel === i ? -1 : i; draw(false); }
      });
      gen();
    }
  };

  window.SCI7 = {
    id: 'm7-ch14', maths: true,
    big: 'With only an <b>unmarked ruler and a compass</b> you can build exact right angles, bisectors, copies of angles, parallel lines and beautiful designs, because equal lengths make congruent triangles. And shapes whose angles add up to <b>360° round a point</b> can cover a floor with no gaps: that is <b>tiling</b>.',
    learn: [
      'Construct the perpendicular bisector of a line segment, and explain why it works.',
      'Construct a 90° angle at a point on a line, as the Śulba-Sūtras did with a rope.',
      'Bisect any angle, and so make angles like 45°, 30° and 15°.',
      'Copy an angle and use it to draw a line parallel to a given line.',
      'Use support lines to design arches, and build a regular hexagon from 60° angles.',
      'Decide whether a grid region can be tiled with 2 × 1 tiles, using counting and colouring.',
      'See why squares, equilateral triangles and regular hexagons can tile the whole plane.'
    ],
    facts: [['🧵', 'Śulba-Sūtras', 'ancient Indian texts that constructed perpendicular bisectors with a rope'], ['🐝', '6 sides', 'cells of a beehive are hexagons that tile with no wasted space'], ['🧩', '7 pieces', 'make a tangram, all cut from one square'], ['🆕', '2023', 'the year a brand-new way of tiling the plane was found']],
    topics: [
      { id: 'perp-bisector', icon: '👁️', name: 'Eyes and the perpendicular bisector', svg: T1,
        idea: 'To draw a symmetrical "eye" on a line XY, the centres A and B of the two arcs must be equally far from X and from Y. The line AB then cuts XY into two equal parts at 90°. It is called the <b>perpendicular bisector</b> of XY.',
        points: ['<b>Bisection</b> means dividing something into two identical parts.', 'Construction: with one radius, draw arcs from X and from Y above XY (they meet at A) and below XY (they meet at B). Join AB.', 'Why it works: △ABX ≅ △ABY (SSS), so ∠XAO = ∠YAO. Then △AOX ≅ △AOY (SAS), so OX = OY and ∠AOX = ∠AOY = 90°.', 'Any point that is at the same distance from X and Y lies on the perpendicular bisector of XY.', 'The radius must be more than half of XY, or the arcs will not cross.'],
        ex: [['Meena draws a line segment XY = 9 cm and constructs its perpendicular bisector AB, which meets XY at O. Find OX and ∠AOX.', 'Step 1: A perpendicular bisector cuts the segment into two equal parts, so OX = OY.<br>Step 2: OX = 9 ÷ 2 = 4.5 cm.<br>Step 3: It is also perpendicular to XY, so ∠AOX = 90°.<br><b>Answer: OX = 4.5 cm and ∠AOX = 90°.</b>'],
          ['XY = 10 cm. Kabir draws the arcs above XY with radius 6 cm (from X and from Y) and the arcs below XY with radius 8 cm (from X and from Y). Is the line AB still the perpendicular bisector?', 'Step 1: A is 6 cm from X and 6 cm from Y, so A is at the same distance from both ends.<br>Step 2: B is 8 cm from X and 8 cm from Y, so B is also at the same distance from both ends.<br>Step 3: Every point at the same distance from X and Y lies on the perpendicular bisector. So A and B both lie on it.<br>Step 4: Two points are enough to fix a line.<br><b>Answer: Yes. The two pairs of arcs may use different radii, but the two arcs of one pair must use the same radius.</b>']],
        tryit: 'XY = 8 cm. Which of these compass openings will work for the arcs: 3 cm, 4 cm or 5 cm? (Only 5 cm. The radius must be more than half of XY, which is 4 cm, or the arcs will not cross.)',
        ask: ['Why is this a better way to find a midpoint than measuring with a marked scale?', 'With a scale you read to the nearest millimetre and can easily be a little off. The compass method needs no measuring at all, so it is geometrically exact and also accurate in practice.'] },
      { id: 'ninety', icon: '📐', name: 'A 90° angle at a point, and the rope method', svg: T2,
        idea: 'To build a 90° angle at a point O on a line, make O the midpoint of a segment XY and draw the perpendicular bisector of XY. The ancient Indian <b>Śulba-Sūtras</b> did the same job on the ground with a rope and two pegs.',
        points: ['With centre O, mark X and Y on the line at equal distances. Now O is the midpoint of XY.', 'With a bigger radius, draw arcs from X and from Y. They meet at A. Join OA: it makes 90° with the line.', 'One pair of arcs is enough, because O is already one point of the perpendicular bisector.', 'Rope method: loop the two ends of a rope on pegs at X and Y, pull the midpoint of the rope tight on one side (A) and then on the other (B). AB is the perpendicular bisector.', 'A rope can draw arcs like a compass and, when stretched, straight lines like a ruler.'],
        ex: [['Describe how to construct a 90° angle at a point O on a line, using only a ruler and a compass.', 'Step 1: With centre O, cut the line on both sides at X and Y, using one radius. So OX = OY.<br>Step 2: Open the compass wider. Draw an arc from X and an arc from Y with this same radius, on one side of the line.<br>Step 3: Name the point where the arcs meet A, and join OA.<br>Step 4: A and O are both at equal distances from X and Y, so OA is the perpendicular bisector of XY.<br><b>Answer: ∠AOX = ∠AOY = 90°.</b>'],
          ['Pegs are fixed at X and Y. A rope 10 m long (not counting its loops) has its two ends looped on the pegs. Its midpoint is pulled tight to a point A on one side of XY, and then to a point B on the other side. Why is AB the perpendicular bisector of XY?', 'Step 1: The midpoint divides the rope into two equal parts: 10 ÷ 2 = 5 m each.<br>Step 2: So AX = AY = 5 m. A is at the same distance from X and Y.<br>Step 3: In the same way BX = BY = 5 m.<br>Step 4: Points at the same distance from X and Y lie on the perpendicular bisector of XY.<br><b>Answer: A and B both lie on the perpendicular bisector, so the line AB is the perpendicular bisector of XY.</b>']],
        tryit: 'On a line, X and Y are marked 4 cm on either side of O. Arcs of the same radius from X and Y meet at A. What is ∠AOX? (90°, because OA is the perpendicular bisector of XY.)',
        ask: ['For the 90° angle at O, why do we not need a second pair of arcs below the line?', 'A line is fixed by two points. O is the midpoint of XY, so it is already on the perpendicular bisector. The arcs give the second point, A.'] },
      { id: 'angle-bisector', icon: '✂️', name: 'Bisecting an angle', svg: T3,
        idea: 'An 8-petal design needs lines 360° ÷ 8 = 45° apart. We can build 90°, so we need a way to cut an angle into two equal parts. The line that does this is the <b>angle bisector</b>.',
        points: ['Step 1: with centre O, mark A and B on the two arms so that OA = OB.', 'Step 2: with any sufficiently long radius, draw arcs from A and from B (same radius for both). They meet at C.', 'Step 3: join OC. It bisects ∠AOB.', 'Why: OA = OB, AC = BC and OC is common, so △OAC ≅ △OBC (SSS). So ∠AOC = ∠BOC.', 'Bisecting 90° gives 45°. Bisecting again gives 22.5°.'],
        ex: [['∠XOY = 76°. OC is its bisector. Find ∠XOC.', 'Step 1: A bisector divides the angle into two equal angles.<br>Step 2: ∠XOC = 76° ÷ 2 = 38°.<br>Check: 38° + 38° = 76°.<br><b>Answer: ∠XOC = 38°.</b>'],
          ['Tara wants a rangoli with 16 equally spaced petals round a centre. What is the angle between neighbouring lines, and how can she construct it with ruler and compass?', 'Step 1: The complete angle round a point is 360°.<br>Step 2: 360° ÷ 16 = 22.5° between neighbouring lines.<br>Step 3: Construct a 90° angle at the centre.<br>Step 4: Bisect it: 90° ÷ 2 = 45°.<br>Step 5: Bisect the 45° angle: 45° ÷ 2 = 22.5°.<br><b>Answer: 22.5°, made by bisecting a 90° angle twice.</b>']],
        tryit: 'A 120° angle is bisected, and then one of the halves is bisected again. How big is the smallest angle? (30°: 120° ÷ 2 = 60°, then 60° ÷ 2 = 30°.)',
        ask: ['In Step 2, must the arcs from A and B use the same radius as the first arc drawn from O?', 'No. Any sufficiently long radius will do, as long as the arc from A and the arc from B use the same radius as each other. That is what makes AC = BC.'] },
      { id: 'copy-parallel', icon: '🪞', name: 'Copying an angle and drawing parallel lines', svg: T4,
        idea: 'A design made of repeating units needs exact copies of an angle. A compass can copy an angle without measuring it. Copying an angle also gives a way to draw a line <b>parallel</b> to a given line.',
        points: ['Copy ∠A to a point X on a line: draw an arc from A cutting the arms at B and C, and an arc of the same radius from X cutting the line at Z.', 'Measure BC with the compass and mark Y on the second arc so that ZY = BC. Join XY.', 'The two triangles have three pairs of equal sides, so they are congruent (SSS) and ∠X = ∠A.', 'Parallel line: draw a transversal l across m at A, choose B on l, and copy the angle between m and l at B.', 'Equal corresponding angles mean the new line n is parallel to m.'],
        ex: [['While copying ∠A to the point X, which three pairs of equal lengths make the two triangles congruent?', 'Step 1: The arcs from A and from X have the same radius, so AB = XZ.<br>Step 2: For the same reason AC = XY.<br>Step 3: The compass carried the length BC across, so BC = ZY.<br>Step 4: Three pairs of equal sides: the SSS condition.<br><b>Answer: AB = XZ, AC = XY and BC = ZY, so △ABC ≅ △XZY and ∠A = ∠X.</b>'],
          ['Line l crosses line m at A, making an angle of 48°. At a point B on l, Farhan copies this angle in the corresponding position and gets a line n. Why is n parallel to m?', 'Step 1: The copied angle at B is also 48°.<br>Step 2: The angles at A and at B are corresponding angles made by the transversal l.<br>Step 3: When corresponding angles are equal, the two lines are parallel.<br><b>Answer: n ∥ m, because the corresponding angles are both 48°.</b>']],
        tryit: 'A transversal makes a 110° angle with line m. What angle must you copy at B, in the corresponding position, to get a parallel line through B? (110°.)',
        ask: ['Why does copying an angle need no protractor?', 'The compass carries lengths, not degrees. Three equal lengths make two congruent triangles, and congruent triangles have equal angles.'] },
      { id: 'arches', icon: '🕌', name: 'Arch designs from support lines', svg: T5,
        idea: 'Arches like those of the Diwan-i-Aam in the Red Fort begin as a few <b>support lines</b> drawn on paper or stone. The arcs of the arch are then drawn on these lines with a compass.',
        points: ['Trefoil arch: draw the base AD, construct equal angles at A and at D, and mark B and C so that AB = CD.', 'Equal angles (∠BAD = ∠CDA) and equal lengths (AB = CD) make the arch symmetrical.', 'Pointed arch: the support lines are two line segments of equal length meeting at the top, with their midpoints marked.', 'Changing the radii of the arcs changes the look of the arch.', 'Support lines are not part of the final figure. Trace the arch in colour so that it stands out.'],
        ex: [['For a trefoil arch on the base AD, Anu makes ∠BAD = 70° and AB = 3 cm. What must ∠CDA and CD be, and how can she get them without a protractor or a marked scale?', 'Step 1: For a symmetrical arch, ∠CDA = ∠BAD and CD = AB.<br>Step 2: So ∠CDA = 70°. She copies the angle at A to the point D with a compass.<br>Step 3: CD = 3 cm. She opens the compass to the length AB and marks C from D.<br><b>Answer: ∠CDA = 70° and CD = 3 cm.</b>'],
          ['A pointed arch uses two support segments, each 8 cm long. Their midpoints must be marked. How far is each midpoint from the ends of its segment, and how can it be found exactly?', 'Step 1: A midpoint divides a segment into two equal parts.<br>Step 2: 8 ÷ 2 = 4 cm from each end.<br>Step 3: To find it exactly, construct the perpendicular bisector of the segment. It crosses the segment at its midpoint.<br><b>Answer: 4 cm from each end, found with the perpendicular bisector.</b>']],
        tryit: 'In a symmetrical trefoil arch, ∠CDA = 55° and CD = 4.5 cm. Write ∠BAD and AB. (∠BAD = 55° and AB = 4.5 cm.)',
        ask: ['Why do designers draw support lines that will not be seen in the final arch?', 'The support lines fix the centres and the end points of the arcs exactly. Without them the two sides of the arch would not match.'] },
      { id: 'hexagon', icon: '⬡', name: 'Regular hexagons and the 60° angle', svg: T6,
        idea: 'The complete angle round a point is 360°. Each angle of an equilateral triangle is 60°, and 6 × 60° = 360°, so six equilateral triangles fit exactly round a point. Together they make a <b>regular hexagon</b>.',
        points: ['Angles that add up to 360° can be joined at one point with no overlap and no gap.', 'Each angle of the regular hexagon is 60° + 60° = 120°, and all six sides are equal.', '60° construction: draw an arc with centre A cutting AX at B. With the same radius, cut it from B at C. Then ∠CAX = 60°, because △ABC is equilateral.', 'Bisect 60° to get 30°. Bisect 30° to get 15°.', 'A regular pentagon is harder: it needs ideas from later classes.'],
        ex: [['Five angles are placed round a point O: 45°, 70°, 55°, 30° and 85°. Will a 70° angle fit exactly into the gap that is left?', 'Step 1: Add the angles: 45 + 70 + 55 + 30 + 85 = 285°.<br>Step 2: All the angles round a point add up to 360°.<br>Step 3: Gap angle = 360° − 285° = 75°.<br>Step 4: 70° is less than 75°, so 5° stays uncovered.<br><b>Answer: No. The gap is 75°, so a 70° angle does not fit exactly.</b>'],
          ['A regular hexagon ABCDEF of side 4 cm is made of six equilateral triangles meeting at the centre O. Find (a) each angle of the hexagon, (b) the length of AD.', 'Step 1: At each corner of the hexagon two triangle angles meet: 60° + 60° = 120°.<br>Step 2: At O, the three angles on one side of AD add up to 60° + 60° + 60° = 180°, so AOD is a straight line.<br>Step 3: OA and OD are sides of equilateral triangles, so each is 4 cm.<br>Step 4: AD = 4 + 4 = 8 cm.<br><b>Answer: (a) 120°, (b) AD = 8 cm.</b>']],
        tryit: 'Four angles round a point are 90°, 110°, 65° and 40°. What is the gap angle? (55°, because 90 + 110 + 65 + 40 = 305 and 360 − 305 = 55.)',
        ask: ['Why is ∠CAX exactly 60° in the construction, whatever radius you choose?', 'AB and AC are radii of the first arc, and BC is the same radius drawn from B. So AB = BC = CA, triangle ABC is equilateral, and every angle of an equilateral triangle is 60°.'] },
      { id: 'grid-tiling', icon: '🧩', name: 'Tiling a region with 2 × 1 tiles', svg: T7,
        idea: 'Covering a region with a set of shapes, with <b>no gaps and no overlaps</b>, is called <b>tiling</b>. The 7 tangram pieces tile a square. Here we ask which grids of unit squares can be tiled with 2 × 1 tiles (the tile may be turned).',
        points: ['Each 2 × 1 tile covers exactly 2 unit squares. So a region with an odd number of squares can never be tiled.', 'An m × n grid can be tiled when at least one of m and n is even: fill every line along the even side with tiles.', 'If m and n are both odd, the grid has an odd number of squares, so it cannot be tiled.', 'Colouring trick: colour the squares like a chessboard. Every tile covers 1 black and 1 white square.', 'So a region with unequal numbers of black and white squares cannot be tiled, even if its total is even.'],
        ex: [['Can a 6 × 9 grid be tiled with 2 × 1 tiles? If yes, how many tiles are needed?', 'Step 1: The grid has 6 × 9 = 54 unit squares, an even number.<br>Step 2: It has 6 rows, so every column has 6 squares.<br>Step 3: Cover each column with 6 ÷ 2 = 3 vertical tiles.<br>Step 4: There are 9 columns: 9 × 3 = 27 tiles. Check: 27 × 2 = 54.<br><b>Answer: Yes, with 27 tiles.</b>'],
          ['A 5 × 5 grid is coloured like a chessboard with white corners. One black square is removed. Can the rest be tiled with 2 × 1 tiles?', 'Step 1: The full grid has 25 squares: 13 white and 12 black.<br>Step 2: After removing a black square: 13 white and 11 black, 24 squares in all.<br>Step 3: 24 is even, so counting alone does not decide.<br>Step 4: Each tile covers 1 white and 1 black square. 11 tiles would use up all the black squares and leave 2 white squares uncovered.<br><b>Answer: No. The numbers of white and black squares are not equal.</b>']],
        tryit: 'A 3 × 7 grid is coloured like a chessboard with white corners, and one white corner square is removed. How many white and black squares remain? (10 white and 10 black: the full grid has 11 white and 10 black.)',
        ask: ['If the numbers of black and white squares are equal, can the region always be tiled?', 'Not always. Equal numbers are necessary, but a square can still be cut off from its neighbours. Unequal numbers prove that tiling is impossible. Equal numbers only mean it is worth trying.'] },
      { id: 'plane-tiling', icon: '🐝', name: 'Tiling the entire plane', svg: T8,
        idea: 'Some shapes can go on covering a flat surface for ever with no gaps and no overlaps. Squares can. So can equilateral triangles and regular hexagons, as in a beehive.',
        points: ['Among regular polygons, squares, equilateral triangles and regular hexagons tile the plane.', 'At each corner point the angles fit exactly round the point: 4 × 90°, 6 × 60° or 3 × 120°, each equal to 360°.', 'A plane can also be tiled with more than one shape, and with shapes that are not regular. The Dutch artist Escher (1898 to 1972) made tilings with animal shapes.', 'Bees and some wasps build hexagonal cells. Because the cells tile the surface, no space is wasted.', 'Tiling is still an active area of research: a new kind of tiling was found as recently as 2023.'],
        ex: [['A floor is covered with square tiles. How many squares meet at each corner point, and why is there no gap?', 'Step 1: Each angle of a square is 90°.<br>Step 2: The complete angle round a point is 360°.<br>Step 3: 360° ÷ 90° = 4.<br><b>Answer: 4 squares meet at each point, and 4 × 90° = 360° fills the angle round the point exactly.</b>'],
          ['How many tiles meet at a point in a tiling of (a) equilateral triangles, (b) regular hexagons? Each angle of a regular hexagon is 120°.', 'Step 1: The angles round the point must add up to 360°.<br>Step 2: (a) Each angle is 60°: 360° ÷ 60° = 6 triangles.<br>Step 3: (b) Each angle is 120°: 360° ÷ 120° = 3 hexagons.<br><b>Answer: (a) 6 triangles, (b) 3 hexagons.</b>']],
        tryit: 'Going further: each angle of a regular pentagon is 108°. Can regular pentagons alone fit exactly round a point? (No. 3 × 108° = 324° leaves a 36° gap, and 4 × 108° = 432° is more than 360°.)',
        ask: ['Why are hexagonal cells a good choice for bees?', 'Hexagons tile the surface with no gaps, so no space is wasted. The cells store food and keep eggs, larvae and pupae safe. Scientists still wonder how bees and wasps manage to build them.'] }
    ],
    pics: [
      { title: 'Perpendicular bisector in three steps', svg: P1, cap: 'Two pairs of equal arcs, one ruler line, and the reason it always works.' },
      { title: 'Bisecting an angle', svg: P2, cap: 'Mark OA = OB, cross two equal arcs at C, join OC.' },
      { title: 'Copy an angle, draw a parallel line', svg: P3, cap: 'The compass carries three lengths across; equal corresponding angles give parallel lines.' },
      { title: 'The 60° family of angles', svg: P4, cap: 'One equilateral triangle leads to 60°, 120°, 30°, 15° and the regular hexagon.' },
      { title: 'Can 2 × 1 tiles cover it?', svg: P5, cap: 'Count the squares first, then colour them like a chessboard.' }
    ],
    labs: [LAB_CON, LAB_ORD, LAB_PT, LAB_DOM],
    quiz: [
      { q: 'XY = 9 cm. Its perpendicular bisector meets XY at O. What is OX?', o: ['4.5 cm', '9 cm', '18 cm', '3 cm'], a: 0, l: 1, why: 'The perpendicular bisector passes through the midpoint, so OX = 9 ÷ 2 = 4.5 cm.' },
      { q: 'You want the perpendicular bisector of XY = 12 cm. Which compass radius will work for the arcs from X and Y?', o: ['Exactly 6 cm', 'Any radius less than 6 cm', 'Any radius more than 6 cm', 'Exactly 3 cm'], a: 2, l: 2, why: 'The arcs cross above and below XY only if the radius is more than half of XY, which is 6 cm. At exactly 6 cm they only touch on XY.' },
      { q: 'A point P is 7 cm from X and also 7 cm from Y. What can you say for sure about P?', o: ['P is the midpoint of XY', 'P lies on the perpendicular bisector of XY', 'P lies on the line XY', 'P is 7 cm from the midpoint of XY'], a: 1, l: 2, why: 'Any point at the same distance from X and Y lies on the perpendicular bisector of XY. It need not be the midpoint.' },
      { q: 'The arcs above XY are drawn with radius 5 cm from X and from Y, and the arcs below XY with radius 8 cm from X and from Y. They meet at A and B. Is AB the perpendicular bisector of XY?', o: ['No, all four arcs must have the same radius', 'No, B will be off the bisector', 'Yes, but only if XY is 13 cm long', 'Yes, because A and B are each at equal distances from X and Y'], a: 3, l: 2, why: 'AX = AY = 5 cm and BX = BY = 8 cm. Both points are at equal distances from X and Y, so both lie on the perpendicular bisector.' },
      { q: 'Spot the error. Ravi draws an arc of radius 6 cm from X and an arc of radius 4 cm from Y. He does this above and below XY, joins the two meeting points, and says the line bisects XY.', o: ['Nothing is wrong: any radii will do', 'He should have drawn all the arcs above XY', 'The two arcs of a pair must have the same radius; his meeting points are not equally far from X and Y', 'He should have used a radius smaller than half of XY'], a: 2, l: 3, why: 'His points are 6 cm from X but 4 cm from Y, so they do not lie on the perpendicular bisector and the line misses the midpoint.' },
      { q: 'To construct a 90° angle at a point O on a line, what do you do first?', o: ['Draw arcs from O above the line with two different radii', 'With centre O, mark X and Y on the line at equal distances from O', 'Bisect the line from one end to the other', 'Draw a line parallel to the given line'], a: 1, l: 1, why: 'Making OX = OY turns O into the midpoint of XY. The perpendicular bisector of XY then passes through O at 90°.' },
      { q: 'A 12 m rope has its ends looped on pegs at X and Y. Its midpoint is pulled tight to a point A. How long is AX?', o: ['12 m', '3 m', '24 m', '6 m'], a: 3, l: 1, why: 'The midpoint divides the rope into two equal parts, so AX = AY = 12 ÷ 2 = 6 m.' },
      { q: '∠XOY = 84° and OC is its bisector. What is ∠XOC?', o: ['42°', '168°', '48°', '21°'], a: 0, l: 1, why: 'A bisector cuts the angle into two equal parts: 84° ÷ 2 = 42°.' },
      { q: 'In the angle bisector construction, OA = OB, AC = BC and OC is common. Which congruence condition shows △OAC ≅ △OBC?', o: ['SAS, using the angle at O', 'SSS, using three pairs of equal sides', 'ASA, using two angles and a side', 'They are congruent only if the angle is 90°'], a: 1, l: 2, why: 'Three pairs of equal sides give SSS. We cannot use the angle at O, because that is what we want to prove equal.' },
      { q: 'A flower design has 8 equally spaced petals round its centre. What is the angle between neighbouring support lines?', o: ['8°', '22.5°', '45°', '90°'], a: 2, l: 1, why: 'The complete angle of 360° is divided into 8 equal parts: 360° ÷ 8 = 45°.' },
      { q: 'You construct a 90° angle and bisect it. Then you bisect one of the halves. Which angle do you get?', o: ['45°', '30°', '11.25°', '22.5°'], a: 3, l: 2, why: '90° ÷ 2 = 45°, and 45° ÷ 2 = 22.5°.' },
      { q: 'While copying ∠A to a point X, you have drawn arcs of the same radius from A (cutting the arms at B and C) and from X. What do you measure next with the compass?', o: ['The distance BC', 'The length of the whole arm of the angle', 'The size of the angle in degrees', 'The distance from A to X'], a: 0, l: 1, why: 'The length BC is carried to the arc from X, so that ZY = BC. Then the triangles are congruent by SSS.' },
      { q: 'Line l crosses line m at an angle of 65°. At a point B on l you copy this angle in the corresponding position to draw line n. What is the corresponding angle between n and l?', o: ['115°', '65°', '25°', '130°'], a: 1, l: 2, why: 'A copied angle is equal to the original, 65°. Equal corresponding angles make n parallel to m.' },
      { q: 'A trefoil arch stands on the base AD with support lines AB and DC. What makes the arch symmetrical?', o: ['AB = AD and ∠BAD = 90°', 'BC = AD', 'AB = CD and ∠BAD = ∠CDA', 'AB is longer than CD'], a: 2, l: 1, why: 'Equal angles at A and D and equal lengths AB and CD make the left and right sides match.' },
      { q: 'How many equilateral triangles fit exactly round a point, with no gap and no overlap?', o: ['3', '4', '5', '6'], a: 3, l: 1, why: 'Each angle is 60° and the angle round a point is 360°: 360° ÷ 60° = 6.' },
      { q: 'Four angles round a point O measure 45°, 80°, 65° and 90°. How big is the gap that is left?', o: ['80°', '280°', '100°', '70°'], a: 0, l: 2, why: '45 + 80 + 65 + 90 = 280°. The gap is 360° − 280° = 80°.' },
      { q: 'A regular hexagon is made of six equilateral triangles. What is each angle of the hexagon?', o: ['60°', '120°', '90°', '360°'], a: 1, l: 1, why: 'Two triangle angles meet at each corner of the hexagon: 60° + 60° = 120°.' },
      { q: 'A regular hexagon has sides of 6 cm. How far apart are two opposite corners?', o: ['6 cm', '18 cm', '12 cm', '36 cm'], a: 2, l: 2, why: 'The line joining opposite corners passes through the centre and is made of two triangle sides: 6 + 6 = 12 cm.' },
      { q: 'How can you construct a 15° angle with ruler and compass?', o: ['Construct 90° and bisect it once', 'Construct 60° and bisect it once', 'Construct 90° and bisect it twice', 'Construct 60°, bisect it, then bisect again'], a: 3, l: 2, why: '60° ÷ 2 = 30° and 30° ÷ 2 = 15°. The other methods give 45°, 30° and 22.5°.' },
      { q: 'What does it mean to tile a region?', o: ['To cover it with shapes, leaving no gaps and no overlaps', 'To cover it with shapes that may overlap a little', 'To draw its perpendicular bisector', 'To colour its squares black and white'], a: 0, l: 1, why: 'Tiling is covering a region using a set of shapes without gaps or overlaps.' },
      { q: 'A 6 × 7 grid of unit squares is tiled with 2 × 1 tiles. How many tiles are used?', o: ['42', '21', '20', '13'], a: 1, l: 2, why: 'The grid has 6 × 7 = 42 squares and each tile covers 2: 42 ÷ 2 = 21 tiles.' },
      { q: 'Which of these grids cannot be tiled with 2 × 1 tiles?', o: ['4 × 9', '6 × 6', '7 × 9', '5 × 8'], a: 2, l: 2, why: '7 × 9 = 63 squares, an odd number, and each tile covers 2 squares. Every other grid has an even side.' },
      { q: 'A 5 × 3 grid coloured like a chessboard has 8 white and 7 black squares. One black square is removed. Why can the remaining 14 squares not be tiled with 2 × 1 tiles?', o: ['Because 14 is an odd number', 'Because the tiles cannot be turned', 'Because 7 white and 7 black squares are left', 'Because 8 white and 6 black squares are left, but each tile covers one of each colour'], a: 3, l: 3, why: 'Every tile covers 1 white and 1 black square, so a tiling needs equal numbers. Here 8 ≠ 6.' },
      { q: 'In a honeycomb, three regular hexagons meet at every corner point. What do the three angles at that point add up to?', o: ['360°', '120°', '720°', '180°'], a: 0, l: 1, why: 'Each angle of a regular hexagon is 120°, and 3 × 120° = 360°, the complete angle round a point.' },
      { q: 'Four equal angles and one angle of 100° fit exactly round a point with no gap and no overlap. How big is each of the equal angles?', o: ['72°', '65°', '90°', '115°'], a: 1, l: 3, why: 'The angles round a point add up to 360°. The four equal angles share 360° − 100° = 260°, so each is 260° ÷ 4 = 65°.' },
      { q: 'A 4 × 4 grid is coloured like a chessboard. Two opposite corner squares are removed. Can the remaining 14 squares be tiled with 2 × 1 tiles?', o: ['Yes, with 7 tiles, because 14 is even', 'No, because 14 squares cannot be shared out in twos', 'No, because the removed corners have the same colour, so 8 squares of one colour and 6 of the other are left', 'Yes, but only if all the tiles are placed upright'], a: 2, l: 3, why: 'The grid has 8 squares of each colour, and opposite corners have the same colour. Removing them leaves 8 and 6. Each tile covers one square of each colour, so tiling is impossible.' },
      { q: 'Each angle of a regular pentagon is 108°. Can regular pentagons alone fit exactly round a point?', o: ['Yes, 3 fit exactly', 'Yes, 4 fit exactly', 'No: 3 leave a gap of 108°', 'No: 3 leave a gap of 36° and 4 would overlap'], a: 3, l: 3, why: '3 × 108° = 324°, which leaves a gap of 360° − 324° = 36°. 4 × 108° = 432° is more than 360°, so four would overlap.' },
      { q: 'You can construct a 60° angle and a 90° angle, and after that you may only bisect again and again. Which of these angles can you NOT get this way?', o: ['20°', '7.5°', '11.25°', '22.5°'], a: 0, l: 3, why: 'From 60°: 30°, 15°, 7.5°. From 90°: 45°, 22.5°, 11.25°. Halving never gives 20°.' },
      { q: 'AB is the perpendicular bisector of XY and meets it at O. XY = 10 cm and AX = 13 cm. What are AY and OX?', o: ['AY = 10 cm and OX = 5 cm', 'AY = 13 cm and OX = 5 cm', 'AY = 13 cm and OX = 6.5 cm', 'AY = 5 cm and OX = 13 cm'], a: 1, l: 3, why: 'Every point on the perpendicular bisector is equally far from X and Y, so AY = AX = 13 cm. O is the midpoint of XY, so OX = 10 ÷ 2 = 5 cm.' },
      { q: 'In a tiling, two squares and some equilateral triangles meet at a point with no gap and no overlap. How many triangles meet at that point?', o: ['2', '4', '3', '6'], a: 2, l: 3, why: 'The two squares use 2 × 90° = 180°. That leaves 360° − 180° = 180°, and 180° ÷ 60° = 3 triangles.' },
      { q: 'A grid of unit squares has 8 columns. It is tiled with exactly 28 tiles of size 2 × 1. How many rows does the grid have?', o: ['14', '28', '4', '7'], a: 3, l: 3, why: '28 tiles cover 28 × 2 = 56 unit squares. Rows = 56 ÷ 8 = 7. Check: 7 × 8 = 56.' },
      { q: 'Two opposite corners of a regular hexagon are 14 cm apart. What is the perimeter of the hexagon?', o: ['42 cm', '84 cm', '28 cm', '21 cm'], a: 0, l: 3, why: 'The line joining opposite corners is made of two sides of the equilateral triangles, so one side = 14 ÷ 2 = 7 cm. Perimeter = 6 × 7 = 42 cm.' },
      { q: 'A rangoli has 12 equally spaced petals round its centre. How can you construct the angle between neighbouring support lines with ruler and compass?', o: ['Construct 90° and bisect it once', 'Construct 60° and bisect it twice', 'Construct 60° and bisect it once', 'Construct 90° and bisect it twice'], a: 2, l: 3, why: 'The angle needed is 360° ÷ 12 = 30°, and 60° ÷ 2 = 30°. The other methods give 45°, 15° and 22.5°.' }
    ],
    cards: [
      ['What is a perpendicular bisector?', 'A line that cuts a line segment into two equal parts and is at 90° to it.'],
      ['Where do all points equally far from X and Y lie?', 'On the perpendicular bisector of XY.'],
      ['How big must the compass radius be to bisect XY?', 'More than half of XY, so that the arcs cross.'],
      ['First step for a 90° angle at O on a line', 'Mark X and Y on the line with OX = OY, so that O is the midpoint of XY.'],
      ['What are the Śulba-Sūtras?', 'Ancient Indian geometry texts that give exact constructions, such as perpendicular bisectors, using a rope.'],
      ['Three steps to bisect ∠XOY', 'Mark OA = OB. Cross equal arcs from A and B at C. Join OC.'],
      ['Which condition proves that copying an angle works?', 'SSS: three pairs of equal sides, so the triangles are congruent and the angles are equal.'],
      ['How do you draw a line parallel to m through B?', 'Draw a transversal through B and copy its angle with m at B. Equal corresponding angles give a parallel line.'],
      ['Why does the 60° construction work?', 'AB = BC = CA (all one radius), so the triangle is equilateral and each angle is 60°.'],
      ['Angles of a regular hexagon', 'Each is 120° (60° + 60°). Six equilateral triangles fit round its centre.'],
      ['What is tiling?', 'Covering a region with shapes, with no gaps and no overlaps.'],
      ['Chessboard test for 2 × 1 tiles', 'Each tile covers 1 black and 1 white square. Unequal counts mean the region cannot be tiled.']
    ],
    words: [
      ['Angle bisector', 'A line through the vertex that cuts an angle into two equal angles.'],
      ['Arc', 'A part of a circle, drawn with a compass.'],
      ['Bisection', 'Dividing a line segment, an angle or any figure into two identical parts.'],
      ['Compass', 'The tool that draws circles and arcs and carries a length from one place to another.'],
      ['Congruent', 'Exactly the same shape and size. Congruent triangles have equal sides and equal angles.'],
      ['Corresponding angles', 'Angles in matching positions where a transversal crosses two lines. If they are equal, the lines are parallel.'],
      ['Equilateral triangle', 'A triangle with three equal sides. Each of its angles is 60°.'],
      ['Midpoint', 'The point that divides a line segment into two equal parts.'],
      ['Parallel lines', 'Lines in a plane that never meet, however far they are extended.'],
      ['Perpendicular', 'At an angle of 90° to a line.'],
      ['Perpendicular bisector', 'The line that passes through the midpoint of a segment at 90° to it.'],
      ['Regular hexagon', 'A six-sided figure with all sides equal and all angles equal (each 120°).'],
      ['Regular polygon', 'A polygon with equal sides and equal angles, such as an equilateral triangle or a square.'],
      ['Support line', 'A line or arc used to build a figure that is not part of the final figure.'],
      ['Tangram', 'A puzzle of 7 pieces cut from a square, first made in China.'],
      ['Tiling', 'Covering a region with shapes so that there are no gaps and no overlaps.'],
      ['Transversal', 'A line that crosses two or more other lines.'],
      ['Śulba-Sūtras', 'Ancient Indian geometry texts on building fire altars, with constructions done using a rope.']
    ],
    mistakes: [
      'Wrong: "For XY = 10 cm, I set the compass to 4 cm." → Right: the radius must be more than half of XY (more than 5 cm here), or the arcs from X and Y will not cross.',
      'Wrong: changing the compass opening between the arc from X and the arc from Y. → Right: the two arcs of one pair must use the same radius, so that their meeting point is equally far from X and Y.',
      'Wrong: "Bisecting 90° twice gives 30°." → Right: 90° ÷ 2 = 45° and 45° ÷ 2 = 22.5°. To get 30°, bisect a 60° angle.',
      'Wrong: "The angle of a regular hexagon is 60°, like its triangles." → Right: two triangle angles meet at each corner, so it is 60° + 60° = 120°.',
      'Wrong: "The region has 14 squares, an even number, so 2 × 1 tiles must cover it." → Right: also colour it like a chessboard. With 8 white and 6 black squares it cannot be tiled.',
      'Wrong: "A 3 × 5 grid can be tiled because 15 ÷ 2 = 7.5 tiles." → Right: you cannot use half a tile. 15 is odd, so one square is always left over.'
    ]
  };
})();
