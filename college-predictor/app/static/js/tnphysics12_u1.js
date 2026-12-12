/* Physics Studio (TN Class 12), Unit 1: Electrostatics (Volume 1). Data for tnphysics12_core.js. */
(function () {
  'use strict';
  var SUP = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻' };
  function fm(x, d) { var p = Math.pow(10, d == null ? 2 : d), v = Math.round(x * p) / p; if (v === 0) v = 0; return String(v).replace('-', '−'); }
  function sup(n) { return String(n).split('').map(function (c) { return SUP[c] || c; }).join(''); }
  function sci(x, d) { if (x === 0) return '0'; var e = Math.floor(Math.log(Math.abs(x)) / Math.LN10), m = x / Math.pow(10, e); if (Math.abs(+m.toFixed(d == null ? 2 : d)) >= 10) { m /= 10; e += 1; } return e === 0 ? fm(m, d == null ? 2 : d) : fm(m, d == null ? 2 : d) + ' × 10' + sup(e); }
  function sig(x, n) { return +x.toPrecision(n); }
  var K = 9e9, EPS = 8.85e-12, E_CH = 1.6e-19, M_E = 9.1e-31;

  /* drawing helpers (brand palette) */
  var INK = '#0E1B3D', NAVY = '#0E3A8A', OR = '#FF6B0A', MUT = '#5A6278', GRN = '#1F8B5C', RED = '#C23A3A';
  var F = 'font-family="Plus Jakarta Sans, sans-serif"';
  function r1(v) { return Math.round(v * 10) / 10; }
  function ln(x1, y1, x2, y2, c, w, dash) { return '<line x1="' + r1(x1) + '" y1="' + r1(y1) + '" x2="' + r1(x2) + '" y2="' + r1(y2) + '" stroke="' + (c || INK) + '" stroke-width="' + (w || 2) + '"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'; }
  function tx(x, y, s, o) { o = o || {}; return '<text x="' + r1(x) + '" y="' + r1(y) + '"' + (o.mid ? ' text-anchor="middle"' : o.end ? ' text-anchor="end"' : '') + (o.b ? ' font-weight="700"' : '') + (o.i ? ' font-style="italic"' : '') + ' fill="' + (o.c || INK) + '"' + (o.fs ? ' font-size="' + o.fs + '"' : '') + '>' + s + '</text>'; }
  function head(x1, y1, x2, y2, c, h) { var a = Math.atan2(y2 - y1, x2 - x1); h = h || 9; return '<polygon points="' + r1(x2) + ',' + r1(y2) + ' ' + r1(x2 - h * Math.cos(a - 0.42)) + ',' + r1(y2 - h * Math.sin(a - 0.42)) + ' ' + r1(x2 - h * Math.cos(a + 0.42)) + ',' + r1(y2 - h * Math.sin(a + 0.42)) + '" fill="' + (c || INK) + '"/>'; }
  function arr(x1, y1, x2, y2, c, w) { return ln(x1, y1, x2, y2, c, w) + head(x1, y1, x2, y2, c); }
  function dim(x1, x2, y, s, c) { return arr((x1 + x2) / 2, y, x1, y, c || MUT, 1.2) + arr((x1 + x2) / 2, y, x2, y, c || MUT, 1.2) + tx((x1 + x2) / 2, y - 6, s, { mid: 1, c: c || MUT, b: 1 }); }
  function chg(x, y, s, r) { r = r || 13; return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + (s === '+' ? OR : NAVY) + '" stroke="' + INK + '" stroke-width="1.5"/>' + tx(x, y + 5, s === '+' ? '+' : '−', { mid: 1, b: 1, c: '#fff', fs: 14 }); }
  function circ(x, y, r, c, w, dash, fill) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + (fill || 'none') + '" stroke="' + (c || INK) + '" stroke-width="' + (w || 2) + '"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'; }
  function frame(w, h) { return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg" ' + F + ' font-size="12"><rect x="1" y="1" width="' + (w - 2) + '" height="' + (h - 2) + '" rx="12" fill="#FBF7EE" stroke="#E8DFC8"/>'; }
  function capS(x, y) { return ln(x - 5, y - 15, x - 5, y + 15, INK, 2.6) + ln(x + 5, y - 15, x + 5, y + 15, INK, 2.6); }
  function cell(x, y) { return ln(x - 4, y - 13, x - 4, y + 13) + ln(x + 4, y - 7, x + 4, y + 7, INK, 5); }

  /* Coulomb's law: like and unlike charges */
  var FIG_COUL = (function () {
    var s = frame(540, 230), y = 95;
    s += tx(140, 34, 'Like charges repel', { mid: 1, b: 1, c: NAVY, fs: 14 }) + tx(400, 34, 'Unlike charges attract', { mid: 1, b: 1, c: NAVY, fs: 14 });
    s += chg(90, y, '+') + chg(190, y, '+') + arr(76, y, 30, y, OR, 2.4) + arr(204, y, 250, y, OR, 2.4);
    s += tx(52, y - 14, 'F₁₂', { mid: 1, b: 1, c: OR }) + tx(228, y - 14, 'F₂₁', { mid: 1, b: 1, c: OR });
    s += tx(90, y + 32, 'q₁', { mid: 1, b: 1 }) + tx(190, y + 32, 'q₂', { mid: 1, b: 1 }) + dim(90, 190, y + 56, 'r');
    s += chg(330, y, '+') + chg(470, y, '−') + arr(344, y, 388, y, OR, 2.4) + arr(456, y, 412, y, OR, 2.4);
    s += tx(366, y - 14, 'F₁₂', { mid: 1, b: 1, c: OR }) + tx(434, y - 14, 'F₂₁', { mid: 1, b: 1, c: OR });
    s += tx(330, y + 32, 'q₁', { mid: 1, b: 1 }) + tx(470, y + 32, 'q₂', { mid: 1, b: 1 }) + dim(330, 470, y + 56, 'r');
    s += tx(270, 196, 'Force along the line joining the charges; F₁₂ = −F₂₁ (equal and opposite).', { mid: 1, c: MUT });
    s += tx(270, 216, 'F = (1/4πε₀) q₁q₂ / r²', { mid: 1, b: 1 });
    return s + '</svg>';
  })();

  /* field lines of isolated charges */
  var FIG_LINES = (function () {
    var s = frame(540, 250), i, a, cx1 = 135, cx2 = 405, cy = 120;
    for (i = 0; i < 8; i++) {
      a = i * Math.PI / 4 + Math.PI / 8;
      s += arr(cx1 + 18 * Math.cos(a), cy + 18 * Math.sin(a), cx1 + 92 * Math.cos(a), cy + 92 * Math.sin(a), OR, 1.8);
      s += arr(cx2 + 92 * Math.cos(a), cy + 92 * Math.sin(a), cx2 + 18 * Math.cos(a), cy + 18 * Math.sin(a), NAVY, 1.8);
    }
    s += chg(cx1, cy, '+') + chg(cx2, cy, '−');
    s += tx(cx1, 236, 'Positive charge: lines go outwards', { mid: 1, b: 1 }) + tx(cx2, 236, 'Negative charge: lines come inwards', { mid: 1, b: 1 });
    s += tx(270, 28, 'Lines are closer near the charge, where the field is stronger.', { mid: 1, c: MUT });
    return s + '</svg>';
  })();

  /* electric dipole: axial point C and equatorial point P */
  var FIG_DIP = (function () {
    var s = frame(540, 290), A = [190, 205], B = [290, 205], O = [240, 205], C = [470, 205], P = [240, 95];
    s += ln(40, 205, 515, 205, MUT, 1.2, '5 4') + ln(240, 40, 240, 270, MUT, 1.2, '5 4');
    s += ln(A[0], A[1], P[0], P[1], MUT, 1.2, '3 3') + ln(B[0], B[1], P[0], P[1], MUT, 1.2, '3 3');
    s += chg(A[0], A[1], '−') + chg(B[0], B[1], '+') + tx(A[0], 236, 'A (−q)', { mid: 1, b: 1 }) + tx(B[0], 236, 'B (+q)', { mid: 1, b: 1 });
    s += dim(190, 290, 258, '2a') + tx(246, 222, 'O', { b: 1 });
    s += arr(205, 180, 275, 180, GRN, 2.2) + tx(240, 172, 'p', { mid: 1, b: 1, c: GRN, i: 1 });
    s += dim(240, 470, 192 - 6 + 0, '') + tx(380, 196, 'r', { mid: 1, b: 1, c: MUT });
    s += '<circle cx="470" cy="205" r="4" fill="' + INK + '"/>' + tx(470, 228, 'C (axial)', { mid: 1, b: 1 });
    s += arr(470, 205, 525, 205, OR, 2.4) + tx(512, 196, 'E₊', { b: 1, c: OR }) + arr(470, 205, 446, 205, NAVY, 2.4) + tx(440, 196, 'E₋', { b: 1, c: NAVY, end: 1 });
    s += '<circle cx="240" cy="95" r="4" fill="' + INK + '"/>' + tx(252, 92, 'P (equatorial)', { b: 1 }) + tx(246, 160, 'r', { b: 1, c: MUT });
    var u1 = [-50 / 120.8, -110 / 120.8], u2 = [-50 / 120.8, 110 / 120.8];
    s += arr(240, 95, 240 + 50 * u1[0], 95 + 50 * u1[1], OR, 2.2) + tx(212, 46, 'E₊', { b: 1, c: OR });
    s += arr(240, 95, 240 + 50 * u2[0], 95 + 50 * u2[1], NAVY, 2.2) + tx(206, 150, 'E₋', { b: 1, c: NAVY });
    s += arr(240, 95, 199, 95, RED, 2.6) + tx(194, 116, 'E (along −p)', { b: 1, c: RED, end: 1 });
    return s + '</svg>';
  })();

  /* torque on a dipole in a uniform field */
  var FIG_TORQUE = (function () {
    var s = frame(540, 260), i, th = 35 * Math.PI / 180, O = [270, 135], a = 72;
    for (i = 0; i < 5; i++) s += arr(40, 40 + i * 45, 500, 40 + i * 45, '#C9BFA6', 1.2);
    s += tx(506, 44, 'E', { b: 1, c: MUT, fs: 14 });
    var B = [O[0] + a * Math.cos(th), O[1] - a * Math.sin(th)], A = [O[0] - a * Math.cos(th), O[1] + a * Math.sin(th)];
    s += ln(A[0], A[1], B[0], B[1], INK, 2.4) + ln(O[0], O[1], O[0] + 110, O[1], MUT, 1.2, '4 3');
    s += '<path d="M ' + (O[0] + 40) + ' ' + O[1] + ' A 40 40 0 0 0 ' + r1(O[0] + 40 * Math.cos(th)) + ' ' + r1(O[1] - 40 * Math.sin(th)) + '" fill="none" stroke="' + NAVY + '" stroke-width="1.5"/>' + tx(O[0] + 48, O[1] - 10, 'θ', { b: 1, c: NAVY, fs: 14 });
    s += chg(r1(B[0]), r1(B[1]), '+') + chg(r1(A[0]), r1(A[1]), '−');
    s += arr(B[0] + 14, B[1], B[0] + 80, B[1], OR, 2.6) + tx(B[0] + 84, B[1] - 8, 'qE', { b: 1, c: OR });
    s += arr(A[0] - 14, A[1], A[0] - 80, A[1], OR, 2.6) + tx(A[0] - 84, A[1] - 8, '−qE', { b: 1, c: OR, end: 1 });
    s += tx(O[0] - 4, O[1] + 20, 'O', { b: 1, end: 1 }) + tx(B[0] + 4, B[1] - 18, 'B (+q)', { b: 1 }) + tx(A[0] - 4, A[1] + 30, 'A (−q)', { b: 1, mid: 1 });
    s += tx(270, 246, 'Equal, opposite forces: no net force, but a torque τ = pE sin θ that turns p towards E.', { mid: 1, c: MUT });
    return s + '</svg>';
  })();

  /* equipotential surfaces */
  var FIG_EQUI = (function () {
    var s = frame(540, 250), i, a, cx = 130, cy = 118;
    [36, 64, 92].forEach(function (r) { s += circ(cx, cy, r, NAVY, 1.4, '5 4'); });
    for (i = 0; i < 8; i++) { a = i * Math.PI / 4; s += arr(cx + 15 * Math.cos(a), cy + 15 * Math.sin(a), cx + 104 * Math.cos(a), cy + 104 * Math.sin(a), OR, 1.5); }
    s += chg(cx, cy, '+') + tx(cx, 238, 'Point charge: concentric spheres', { mid: 1, b: 1 });
    for (i = 0; i < 4; i++) s += arr(300, 50 + i * 46, 515, 50 + i * 46, OR, 1.5);
    [330, 395, 460].forEach(function (x, k) { s += ln(x, 34, x, 205, NAVY, 1.6, '5 4') + tx(x, 222, 'V' + ['₁', '₂', '₃'][k], { mid: 1, b: 1, c: NAVY }); });
    s += tx(408, 238, 'Uniform field: planes, V₁ > V₂ > V₃', { mid: 1, b: 1 }) + tx(518, 44, 'E', { end: 1, b: 1, c: OR });
    return s + '</svg>';
  })();

  /* Gaussian surfaces for a wire and a sheet */
  var FIG_GAUSS = (function () {
    var s = frame(540, 270);
    s += tx(130, 26, 'Infinite wire (λ)', { mid: 1, b: 1, c: NAVY, fs: 13 }) + tx(400, 26, 'Infinite plane sheet (σ)', { mid: 1, b: 1, c: NAVY, fs: 13 });
    s += ln(130, 36, 130, 250, OR, 3);
    s += '<ellipse cx="130" cy="72" rx="62" ry="14" fill="none" stroke="' + NAVY + '" stroke-width="1.8"/><ellipse cx="130" cy="200" rx="62" ry="14" fill="none" stroke="' + NAVY + '" stroke-width="1.8" stroke-dasharray="5 4"/>';
    s += ln(68, 72, 68, 200, NAVY, 1.8) + ln(192, 72, 192, 200, NAVY, 1.8);
    s += arr(192, 165, 240, 165, OR, 2.2) + tx(244, 169, 'E', { b: 1, c: OR }) + arr(68, 165, 22, 165, OR, 2.2);
    s += dim(130, 192, 128, 'r') + tx(206, 214, 'L', { b: 1, c: MUT }) + arr(200, 136, 200, 76, MUT, 1) + arr(200, 136, 200, 196, MUT, 1);
    s += tx(130, 264, 'cylinder of radius r, length L', { mid: 1, c: MUT });
    s += '<polygon points="380,60 420,40 420,220 380,240" fill="#FFE3CF" stroke="' + OR + '" stroke-width="2"/>';
    s += '<ellipse cx="340" cy="140" rx="9" ry="22" fill="none" stroke="' + NAVY + '" stroke-width="1.8"/><ellipse cx="460" cy="140" rx="9" ry="22" fill="none" stroke="' + NAVY + '" stroke-width="1.8"/>';
    s += ln(340, 118, 460, 118, NAVY, 1.8) + ln(340, 162, 460, 162, NAVY, 1.8);
    s += arr(460, 140, 515, 140, OR, 2.2) + arr(340, 140, 290, 140, OR, 2.2) + tx(512, 132, 'E', { b: 1, c: OR }) + tx(292, 132, 'E', { b: 1, c: OR });
    s += tx(462, 176, 'area A', { b: 1, c: NAVY }) + tx(400, 264, 'cylinder through the sheet, end faces A', { mid: 1, c: MUT });
    return s + '</svg>';
  })();

  /* E against r for a charged spherical shell */
  var FIG_SHELL = (function () {
    var s = frame(440, 230), x0 = 50, y0 = 195, R = 110, pts = [], r;
    s += arr(x0, y0, 420, y0, INK, 1.5) + arr(x0, y0, x0, 25, INK, 1.5) + tx(414, 214, 'r', { b: 1 }) + tx(38, 34, 'E', { b: 1 });
    s += ln(x0, y0, R, y0, OR, 3);
    for (r = R; r <= 410; r += 10) pts.push(r + ',' + r1(y0 - 150 * Math.pow((R - x0) / (r - x0), 2)));
    s += '<polyline points="' + pts.join(' ') + '" fill="none" stroke="' + OR + '" stroke-width="3"/>' + ln(R, y0, R, y0 - 150, MUT, 1.2, '4 3');
    s += tx(R, 214, 'R', { mid: 1, b: 1 }) + tx(80, 186, 'E = 0 inside', { mid: 1, c: NAVY, b: 1 }) + tx(R + 8, 52, 'Q / 4πε₀R² at the surface', { c: NAVY, b: 1 }) + tx(260, 150, 'E ∝ 1/r² outside', { c: NAVY, b: 1 });
    return s + '</svg>';
  })();

  /* dielectric slab polarised in an external field */
  var FIG_DIEL = (function () {
    var s = frame(540, 260), i, j;
    s += '<rect x="56" y="40" width="14" height="180" fill="' + OR + '"/><rect x="470" y="40" width="14" height="180" fill="' + NAVY + '"/>';
    for (i = 0; i < 6; i++) s += tx(46, 62 + i * 30, '+', { mid: 1, b: 1, c: OR, fs: 14 }) + tx(496, 62 + i * 30, '−', { mid: 1, b: 1, c: NAVY, fs: 14 });
    s += '<rect x="170" y="60" width="200" height="140" fill="#EEF1F9" stroke="' + NAVY + '" stroke-width="1.6"/>';
    for (i = 0; i < 4; i++) for (j = 0; j < 4; j++) {
      var cx = 196 + i * 50, cy = 80 + j * 34;
      s += '<ellipse cx="' + cx + '" cy="' + cy + '" rx="17" ry="8" fill="#fff" stroke="' + MUT + '" stroke-width="1"/>' + tx(cx - 9, cy + 4, '−', { mid: 1, c: NAVY, b: 1 }) + tx(cx + 9, cy + 4, '+', { mid: 1, c: OR, b: 1 });
    }
    for (i = 0; i < 4; i++) s += tx(178, 82 + i * 34, '−', { mid: 1, b: 1, c: NAVY }) + tx(362, 82 + i * 34, '+', { mid: 1, b: 1, c: OR });
    s += arr(90, 40, 150, 40, OR, 2) + arr(390, 40, 450, 40, OR, 2) + tx(120, 32, 'E_ext', { mid: 1, b: 1, c: OR }) + tx(420, 32, 'E_ext', { mid: 1, b: 1, c: OR });
    s += arr(340, 220, 200, 220, NAVY, 2.2) + tx(270, 240, 'E_int (opposes E_ext): net field inside is smaller', { mid: 1, b: 1, c: NAVY });
    s += tx(270, 54, 'dielectric slab: induced dipoles line up with the field', { mid: 1, c: MUT });
    return s + '</svg>';
  })();

  /* parallel plate capacitor */
  var FIG_CAP = (function () {
    var s = frame(540, 270), i;
    s += '<rect x="196" y="40" width="10" height="150" fill="' + OR + '"/><rect x="334" y="40" width="10" height="150" fill="' + NAVY + '"/>';
    for (i = 0; i < 6; i++) s += tx(186, 56 + i * 26, '+', { mid: 1, b: 1, c: OR, fs: 14 }) + tx(356, 56 + i * 26, '−', { mid: 1, b: 1, c: NAVY, fs: 14 });
    for (i = 0; i < 5; i++) s += arr(212, 58 + i * 28, 328, 58 + i * 28, MUT, 1.4);
    s += tx(270, 32, 'uniform E = σ/ε₀', { mid: 1, b: 1, c: MUT }) + dim(206, 334, 206, 'd');
    s += tx(160, 120, '+Q', { end: 1, b: 1, c: OR, fs: 14 }) + tx(380, 120, '−Q', { b: 1, c: NAVY, fs: 14 });
    s += tx(110, 70, 'plate area A', { mid: 1, b: 1 }) + arr(110, 76, 192, 96, INK, 1.2);
    s += ln(201, 190, 201, 240) + ln(339, 190, 339, 240) + ln(201, 240, 262, 240) + ln(278, 240, 339, 240) + cell(270, 240) + tx(270, 264, 'battery V', { mid: 1, b: 1 });
    s += tx(450, 70, 'C = ε₀A / d', { mid: 1, b: 1, c: NAVY, fs: 14 });
    return s + '</svg>';
  })();

  /* capacitors in series and parallel */
  var FIG_COMB = (function () {
    var s = frame(540, 260), y = 90;
    s += tx(20, 30, 'Series: same charge Q', { b: 1, c: NAVY, fs: 13 }) + tx(290, 30, 'Parallel: same voltage V', { b: 1, c: NAVY, fs: 13 });
    s += ln(30, y, 55, y) + capS(60, y) + ln(65, y, 115, y) + capS(120, y) + ln(125, y, 175, y) + capS(180, y) + ln(185, y, 245, y);
    s += tx(60, y - 22, 'C₁', { mid: 1, b: 1 }) + tx(120, y - 22, 'C₂', { mid: 1, b: 1 }) + tx(180, y - 22, 'C₃', { mid: 1, b: 1 });
    s += tx(60, y + 32, 'V₁', { mid: 1, c: OR, b: 1 }) + tx(120, y + 32, 'V₂', { mid: 1, c: OR, b: 1 }) + tx(180, y + 32, 'V₃', { mid: 1, c: OR, b: 1 });
    s += ln(30, y, 30, 160) + ln(245, y, 245, 160) + ln(30, 160, 133, 160) + ln(147, 160, 245, 160) + cell(140, 160) + tx(140, 186, 'V = V₁ + V₂ + V₃', { mid: 1, b: 1 });
    s += tx(20, 222, '1/Cs = 1/C₁ + 1/C₂ + 1/C₃', { b: 1 }) + tx(20, 242, 'Cs is less than the smallest', { c: MUT });
    var X1 = 310, X2 = 500;
    [72, 117, 162].forEach(function (yy, k) { s += ln(X1, yy, 400, yy) + capS(405, yy) + ln(410, yy, X2, yy) + tx(405, yy - 20, 'C' + ['₁', '₂', '₃'][k], { mid: 1, b: 1 }) + tx(460, yy - 6, 'Q' + ['₁', '₂', '₃'][k], { mid: 1, c: OR, b: 1 }); });
    s += ln(X1, 72, X1, 196) + ln(X2, 72, X2, 196) + ln(X1, 196, 398, 196) + ln(412, 196, X2, 196) + cell(405, 196);
    s += tx(290, 222, 'Cp = C₁ + C₂ + C₃', { b: 1 }) + tx(290, 242, 'Q = Q₁ + Q₂ + Q₃; Cp is more than the largest', { c: MUT });
    return s + '</svg>';
  })();

  /* Van de Graaff generator */
  var FIG_VDG = (function () {
    var s = frame(540, 350), i;
    s += circ(270, 92, 66, NAVY, 2.5, null, '#EEF1F9');
    for (i = 0; i < 10; i++) { var a = Math.PI + i * Math.PI / 9 + 0.05; if (i === 9) a = 2 * Math.PI - 0.05; s += tx(270 + 76 * Math.cos(a), 96 + 76 * Math.sin(a), '+', { mid: 1, b: 1, c: OR, fs: 13 }); }
    s += circ(270, 105, 16, INK, 2, null, '#fff') + circ(270, 300, 16, INK, 2, null, '#fff');
    s += ln(254, 105, 254, 300, MUT, 3) + ln(286, 105, 286, 300, MUT, 3);
    s += ln(238, 158, 238, 318, INK, 1.5) + ln(302, 158, 302, 318, INK, 1.5) + ln(200, 318, 340, 318, INK, 3);
    for (i = 0; i < 4; i++) s += tx(247, 270 - i * 40, '+', { mid: 1, b: 1, c: OR });
    s += arr(262, 250, 262, 190, OR, 1.8);
    s += ln(200, 290, 236, 290) + ln(236, 282, 250, 282) + ln(236, 290, 250, 290) + ln(236, 298, 250, 298) + ln(236, 282, 236, 298);
    s += ln(212, 118, 236, 118) + ln(236, 110, 250, 110) + ln(236, 118, 250, 118) + ln(236, 126, 250, 126) + ln(236, 110, 236, 126) + ln(212, 118, 212, 60, NAVY, 1.4);
    s += tx(196, 294, 'comb D', { end: 1, b: 1 }) + tx(196, 310, '(about +10⁴ V)', { end: 1, c: MUT });
    s += tx(206, 140, 'comb E', { end: 1, b: 1 }) + tx(206, 156, '(joined to sphere)', { end: 1, c: MUT });
    s += tx(310, 300, 'pulley C (motor)', { b: 1 }) + tx(278, 74, 'pulley B', { b: 1 }) + tx(312, 232, 'belt (silk or rubber)', { b: 1 }) + tx(312, 248, 'carries + charge up', { c: MUT });
    s += tx(312, 272, 'insulating column', { b: 1 }) + tx(350, 40, 'hollow metal sphere A', { b: 1, c: NAVY }) + tx(350, 56, 'charge spreads on its outer surface', { c: MUT });
    s += tx(270, 340, 'Principle: electrostatic induction and action at points', { mid: 1, b: 1, c: NAVY });
    return s + '</svg>';
  })();

  /* induction: charging a sphere */
  var FIG_IND = (function () {
    var s = frame(540, 200), i;
    var panel = function (x, t, rod, gnd, signsL, signsR) {
      var o = circ(x, 100, 34, INK, 2, null, '#fff');
      if (rod) { o += '<rect x="' + (x - 82) + '" y="92" width="34" height="16" rx="4" fill="' + NAVY + '"/>'; o += tx(x - 65, 104, '− − −', { mid: 1, c: '#fff', b: 1, fs: 11 }); }
      for (i = 0; i < signsL.length; i++) o += tx(x - 24, 84 + i * 16, signsL[i], { mid: 1, b: 1, c: signsL[i] === '+' ? OR : NAVY });
      for (i = 0; i < signsR.length; i++) o += tx(x + 24, 84 + i * 16, signsR[i], { mid: 1, b: 1, c: signsR[i] === '+' ? OR : NAVY });
      if (gnd) o += ln(x + 34, 100, x + 52, 100) + ln(x + 52, 100, x + 52, 140) + ln(x + 42, 140, x + 62, 140, INK, 2.4) + ln(x + 46, 146, x + 58, 146, INK, 2.2) + ln(x + 50, 152, x + 54, 152, INK, 2);
      return o + tx(x, 182, t, { mid: 1, b: 1, fs: 11 });
    };
    s += panel(100, '(i) rod brought near', 1, 0, ['+', '+', '+'], ['−', '−', '−']);
    s += panel(250, '(ii) sphere earthed', 1, 1, ['+', '+', '+'], []);
    s += panel(400, '(iii) earth removed', 1, 0, ['+', '+', '+'], []);
    s += circ(500, 100, 26, INK, 2, null, '#fff') + tx(500, 82, '+', { mid: 1, b: 1, c: OR }) + tx(480, 106, '+', { mid: 1, b: 1, c: OR }) + tx(520, 106, '+', { mid: 1, b: 1, c: OR }) + tx(500, 124, '+', { mid: 1, b: 1, c: OR }) + tx(500, 182, '(iv) rod removed', { mid: 1, b: 1, fs: 11 });
    s += tx(270, 26, 'Charging a neutral conducting sphere by induction', { mid: 1, b: 1, c: NAVY, fs: 13 });
    return s + '</svg>';
  })();

  window.TP12 = {
    id: 'u1', name: 'TN Class 12 Physics',
    lead: 'Electrostatics is the study of charges at rest: the force between them, the field and potential they set up, and how conductors, dielectrics and capacitors behave in that field. It opens Volume 1 and is one of the heaviest units of the +2 paper, with long derivations (dipole fields, Gauss law applications, capacitors) and many short numerical problems. Learn each derivation as numbered steps with its diagram, keep the vector directions straight, and practise the numbers in the labs until Coulomb’s law, potential and capacitor problems feel routine.',
    path: [
      ['Charge, force and field', 'Learn the properties of charge, Coulomb’s law in vector form, superposition, the electric field and the rules for field lines. Work the first calculator lab.'],
      ['The electric dipole', 'Derive the field on the axial and equatorial lines and the torque in a uniform field. Draw the dipole figure until you can do it without looking.'],
      ['Potential and energy', 'Derive V for a point charge and a dipole, E = −dV/dx, the energy of a system of charges and of a dipole. Learn the equipotential surfaces.'],
      ['Gauss law', 'Learn flux and the law, then the four applications: wire, plane sheet, two sheets and spherical shell, each with its Gaussian surface. Move the sliders in the shell lab.'],
      ['Conductors, dielectrics and capacitors', 'Learn the four properties of a conductor, shielding, induction and polarisation, then C = ε₀A/d, energy, dielectrics and combinations. Work the capacitor calculator.'],
      ['Action of points and revision', 'Learn σR = constant, corona discharge, the lightning arrester and the Van de Graaff generator, then answer every practice question on paper.']
    ],
    cold: [
      ['Coulomb’s law', 'F = (1/4πε₀) q₁q₂/r², along the line joining the charges; 1/4πε₀ = 9 × 10⁹ N m² C⁻².'],
      ['Dipole fields', 'Axial: E = 2p/(4πε₀r³) along p. Equatorial: E = p/(4πε₀r³) opposite to p (for r ≫ a).'],
      ['Potential', 'Point charge V = q/(4πε₀r); dipole V = p cos θ/(4πε₀r²), zero on the equatorial line; E = −dV/dx.'],
      ['Dipole in a uniform field', 'Torque τ = pE sin θ, no net force; energy U = −pE cos θ, least when p is along E.'],
      ['Gauss law', 'Φ = Q_encl/ε₀. Wire λ/(2πε₀r); sheet σ/2ε₀; two sheets σ/ε₀ between; shell zero inside.'],
      ['Capacitor', 'C = ε₀A/d; U = Q²/2C = ½CV²; with a dielectric C = εᵣC₀; series 1/Cs = Σ 1/C, parallel Cp = Σ C.']
    ],
    topics: [
      {
        id: 'charge', icon: '⚡', name: 'Electric charge and Coulomb’s law', sec: '1.1, 1.1.1, 1.1.2, 1.2 and 1.2.1',
        idea: '<p>Almost every force of daily life except gravity (friction, tension, the normal force) is electromagnetic at the level of atoms. <b>Electrostatics</b> is the part that deals with charges at rest. Rubbing two bodies together transfers electrons from one to the other; like charges <b>repel</b> and unlike charges <b>attract</b>.</p><p>Three basic properties of charge: (i) charge is an intrinsic property of matter, measured in <b>coulomb (C)</b>; (ii) <b>conservation</b>: the total charge of an isolated system never changes, charge only moves from one body to another; (iii) <b>quantisation</b>: any charge is a whole-number multiple of the electron charge, $q = ne$ with $e = 1.6\\times10^{-19}\\,\\text{C}$.</p><p><b>Coulomb’s law</b>: the force between two point charges is directly proportional to the product of the charges, inversely proportional to the square of the distance between them, and acts along the line joining them. In vector form $\\vec{F}_{21} = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q_1q_2}{r^2}\\hat{r}_{12}$, where $\\hat{r}_{12}$ points from $q_1$ to $q_2$. By Newton’s third law $\\vec{F}_{12} = -\\vec{F}_{21}$. In a medium the force is reduced: $\\varepsilon_0$ is replaced by $\\varepsilon = \\varepsilon_r\\varepsilon_0$.</p><p>When many charges act on one charge, the <b>superposition principle</b> says the total force is the <b>vector sum</b> of the forces each charge exerts alone, as if the others were absent.</p>',
        fig: FIG_COUL, cap: 'Coulomb force between two point charges: repulsive for like charges, attractive for unlike charges, always along the line joining them.',
        f: [['$q = ne$', 'quantisation of charge; n is an integer, $e = 1.6\\times10^{-19}\\,\\text{C}$'], ['$F = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q_1q_2}{r^2}$', 'Coulomb’s law in air or vacuum'], ['$\\frac{1}{4\\pi\\varepsilon_0} = 9\\times10^{9}\\,\\text{N m}^2\\,\\text{C}^{-2}$', 'Coulomb constant k'], ['$\\varepsilon_0 = 8.85\\times10^{-12}\\,\\text{C}^2\\,\\text{N}^{-1}\\,\\text{m}^{-2}$', 'permittivity of free space'], ['$F_{\\text{medium}} = \\frac{F_{\\text{air}}}{\\varepsilon_r}$', 'force in a medium of relative permittivity $\\varepsilon_r = \\varepsilon/\\varepsilon_0$'], ['$\\vec{F}_1^{\\,\\text{tot}} = \\vec{F}_{12} + \\vec{F}_{13} + \\dots + \\vec{F}_{1n}$', 'superposition: vector sum of the separate forces']],
        ex: [
          ['Two point charges +4 µC and −6 µC are 30 cm apart in air. Find the force between them. What is the force if they are placed in a medium of relative permittivity 4?', '$F = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q_1q_2}{r^2}$<br>$F = \\frac{9\\times10^{9}\\times4\\times10^{-6}\\times6\\times10^{-6}}{(0.3)^2} = \\frac{0.216}{0.09}$ = <b>2.4 N</b>, attractive (unlike charges).<br>In the medium: $F_m = F/\\varepsilon_r$ = 2.4/4 = <b>0.6 N</b>, still attractive.'],
          ['A glass rod is rubbed and gets a charge of +3.2 µC. How many electrons were removed from it?', '$n = \\frac{q}{e} = \\frac{3.2\\times10^{-6}}{1.6\\times10^{-19}}$ = <b>2 × 10¹³ electrons</b>.'],
          ['Charges +2 µC and +8 µC are fixed at x = 0 and x = 30 cm. A charge of −1 µC is placed at x = 10 cm. Find the net force on it.', 'From +2 µC (0.1 m away): $F_1 = \\frac{9\\times10^{9}\\times2\\times10^{-6}\\times1\\times10^{-6}}{(0.1)^2}$ = 1.8 N, towards +2 µC (along −x).<br>From +8 µC (0.2 m away): $F_2 = \\frac{9\\times10^{9}\\times8\\times10^{-6}\\times1\\times10^{-6}}{(0.2)^2}$ = 1.8 N, towards +8 µC (along +x).<br>By superposition, net force = 1.8 − 1.8 = <b>0 N</b>: the −1 µC charge is in equilibrium.']
        ],
        rules: [['Put the signs in only to decide attraction or repulsion.', 'Use magnitudes in F = kq₁q₂/r², then fix the direction from the figure; a negative F only means attraction.'], ['Change µC, nC and cm to C and m first.', '1 µC = 10⁻⁶ C, 1 nC = 10⁻⁹ C, 1 cm = 10⁻² m, and r is squared, so a slip in r costs a factor of 10⁴.']],
        hooks: [['Nine, ten to the nine', 'k = 9 × 10⁹ in SI: two 1 C charges 1 m apart would push with 9 × 10⁹ N, so real charges are in µC and nC.'], ['Medium divides', 'Any medium divides the air force by εᵣ (water: about 80).']],
        mist: ['Forgetting to square r, or squaring it in cm.', 'Adding forces from several charges as numbers instead of as vectors.', 'Writing ε₀ = 9 × 10⁹; that is 1/4πε₀, and ε₀ is 8.85 × 10⁻¹² C² N⁻¹ m⁻².'],
        board: 'Part I asks the force when r or the medium changes, or the property behind q = ne. Part II asks you to state Coulomb’s law in vector form or the properties of charge. Part III gives a two- or three-charge superposition problem.',
        ask: ['1 mark: effect of a medium on the force', '2 marks: state Coulomb’s law in vector form', '2 marks: quantisation and conservation of charge', '3 marks: net force on a charge by superposition'],
        lab: 'forcecalc'
      },
      {
        id: 'field', icon: '🧲', name: 'Electric field and field lines', sec: '1.3, 1.3.1 to 1.3.4',
        idea: '<p>A charge changes the space around it; another charge placed there feels a force. The <b>electric field</b> at a point is the force on a unit positive test charge placed there: $\\vec{E} = \\frac{\\vec{F}}{q_0}$, unit <b>N C⁻¹</b> (the same as V m⁻¹). A charge q in a field feels $\\vec{F} = q\\vec{E}$: along $\\vec{E}$ for a positive charge, against it for a negative charge.</p><p>For a point charge q, $\\vec{E} = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q}{r^2}\\hat{r}$: it points away from a positive charge and towards a negative one, does not depend on the test charge, and falls as $1/r^2$. A field with the same magnitude and direction everywhere is a <b>uniform</b> field; the field of a point charge is non-uniform. For several charges the fields add as vectors (superposition), and a continuous charge is split into small elements with densities λ (per length), σ (per area) or ρ (per volume).</p><p><b>Field lines</b> picture the field: they start on positive charges and end on negative charges (or at infinity); the tangent at any point gives the direction of $\\vec{E}$; they are crowded where the field is strong; they <b>never intersect</b> (the field cannot have two directions at a point); and the number of lines is proportional to the size of the charge.</p>',
        fig: FIG_LINES, cap: 'Field lines of isolated point charges. The number of lines drawn is proportional to the size of the charge.',
        f: [['$\\vec{E} = \\frac{\\vec{F}}{q_0}$', 'electric field: force per unit positive test charge; unit N C⁻¹'], ['$E = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q}{r^2}$', 'field of a point charge'], ['$\\vec{F} = q\\vec{E}$', 'force on a charge q in a field'], ['$\\vec{E}_{\\text{tot}} = \\vec{E}_1 + \\vec{E}_2 + \\dots + \\vec{E}_n$', 'field of a system of charges (superposition)'], ['$\\lambda = \\frac{q}{l},\\; \\sigma = \\frac{q}{A},\\; \\rho = \\frac{q}{V}$', 'linear, surface and volume charge densities'], ['$a = \\frac{qE}{m}$', 'acceleration of a charged particle in a field']],
        ex: [
          ['Find the electric field at a point 20 cm from a charge of +5 nC in air.', '$E = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q}{r^2} = \\frac{9\\times10^{9}\\times5\\times10^{-9}}{(0.2)^2} = \\frac{45}{0.04}$ = <b>1125 N C⁻¹</b>, directed away from the charge.'],
          ['An electron is placed in a uniform field of 2 × 10⁴ N C⁻¹. Find the force on it and its acceleration (mₑ = 9.1 × 10⁻³¹ kg).', '$F = eE = 1.6\\times10^{-19}\\times2\\times10^{4}$ = <b>3.2 × 10⁻¹⁵ N</b>, opposite to the field.<br>$a = \\frac{F}{m} = \\frac{3.2\\times10^{-15}}{9.1\\times10^{-31}}$ = <b>3.52 × 10¹⁵ m s⁻²</b>, opposite to the field.'],
          ['Charges +q and +4q are 9 cm apart. Where is the electric field zero?', 'The point lies between them, at x from +q. The fields cancel when $\\frac{kq}{x^2} = \\frac{k(4q)}{(9-x)^2}$.<br>So $(9-x)^2 = 4x^2$, giving 9 − x = 2x, x = <b>3 cm from +q</b> (6 cm from +4q).']
        ],
        rules: [['Field lines start on + and end on −.', 'A line from an isolated charge may go to (or come from) infinity.'], ['E does not depend on the test charge.', 'The force does (F = qE), and a negative charge is pushed against E.']],
        hooks: [['Tangent and density', 'Direction from the tangent, strength from how crowded the lines are.'], ['Like charges: zero between; unlike: zero outside', 'For two like charges the null point lies between them, nearer the smaller one.']],
        mist: ['Drawing field lines that cross or form closed loops around a single charge.', 'Giving the force on an electron along E; it is opposite to E.', 'Using q₀ (the test charge) in the field formula of the source charge.'],
        board: 'Part I asks the unit of E or a property of field lines. Part II asks you to define the field or list properties of lines. Part III asks for the field of two or three charges at a point, a null point, or the motion of an electron in a field.',
        ask: ['1 mark: SI unit of electric field', '2 marks: define electric field', '2 marks: properties of field lines', '3 marks: field due to a system of charges'],
        lab: 'forcecalc'
      },
      {
        id: 'dipole', icon: '🧷', name: 'Electric dipole', sec: '1.4, 1.4.1 to 1.4.3',
        idea: '<p>Two equal and opposite charges, +q and −q, separated by a small distance 2a form an <b>electric dipole</b>. Its <b>dipole moment</b> is $\\vec{p} = q\\vec{r}_+ + (-q)\\vec{r}_-$; its magnitude is $p = 2qa$, its unit is <b>C m</b>, and it points <b>from −q to +q</b>. For any collection of charges $\\vec{p} = \\sum q_i\\vec{r}_i$. Molecules such as H₂O and HCl are natural dipoles.</p><p>The field of a dipole at a distance r from its centre (with r ≫ a):</p><ul><li>on the <b>axial line</b>: $E = \\frac{1}{4\\pi\\varepsilon_0}\\frac{2p}{r^3}$, along $\\vec{p}$;</li><li>on the <b>equatorial line</b>: $E = \\frac{1}{4\\pi\\varepsilon_0}\\frac{p}{r^3}$, opposite to $\\vec{p}$.</li></ul><p>So the axial field is twice the equatorial field at the same distance, and a dipole field falls as $1/r^3$, faster than the $1/r^2$ of a single charge, because the two opposite charges nearly cancel far away.</p><p>In a <b>uniform</b> field the forces $q\\vec{E}$ and $-q\\vec{E}$ cancel, so there is no net force, but they form a couple: the <b>torque</b> $\\vec{\\tau} = \\vec{p}\\times\\vec{E}$, of magnitude $pE\\sin\\theta$, turns the dipole to line up with the field. It is largest at θ = 90° and zero at 0° and 180°. In a non-uniform field there is a net force as well. A microwave oven heats food by making the water dipoles rotate back and forth.</p>',
        fig: FIG_DIP, cap: 'Dipole AB of length 2a with moment p from −q to +q. At the axial point C the fields add along p; at the equatorial point P the vertical parts cancel and the resultant is opposite to p.',
        f: [['$p = 2qa$', 'dipole moment; unit C m; direction from −q to +q'], ['$\\vec{p} = \\sum_i q_i\\vec{r}_i$', 'dipole moment of a collection of charges'], ['$E_{\\text{axial}} = \\frac{1}{4\\pi\\varepsilon_0}\\frac{4qar}{(r^2-a^2)^2} \\approx \\frac{1}{4\\pi\\varepsilon_0}\\frac{2p}{r^3}$', 'field on the axial line, along p'], ['$E_{\\text{eq}} = \\frac{1}{4\\pi\\varepsilon_0}\\frac{p}{(r^2+a^2)^{3/2}} \\approx \\frac{1}{4\\pi\\varepsilon_0}\\frac{p}{r^3}$', 'field on the equatorial line, opposite to p'], ['$\\vec{\\tau} = \\vec{p}\\times\\vec{E},\\;\\; \\tau = pE\\sin\\theta$', 'torque on a dipole in a uniform field'], ['$\\tau_{\\max} = pE$', 'when the dipole is perpendicular to the field']],
        der: [
          { h: 'Electric field of a dipole at a point on its axial line', fig: FIG_DIP, steps: [
            'Take the dipole along the x-axis: −q at A and +q at B, each at distance a from the centre O, so $\\vec{p}$ points from A to B. Let C be a point on the axis at distance r from O, on the side of +q.',
            'Distance BC = r − a, so the field of +q at C is $\\vec{E}_+ = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q}{(r-a)^2}\\hat{p}$, along BC (away from +q).',
            'Distance AC = r + a, so the field of −q at C is $\\vec{E}_- = -\\frac{1}{4\\pi\\varepsilon_0}\\frac{q}{(r+a)^2}\\hat{p}$, towards −q.',
            'Since $E_+ \\gt E_-$, the total field is along $\\hat{p}$: $\\vec{E}_{\\text{tot}} = \\frac{q}{4\\pi\\varepsilon_0}\\left[\\frac{1}{(r-a)^2} - \\frac{1}{(r+a)^2}\\right]\\hat{p} = \\frac{1}{4\\pi\\varepsilon_0}\\frac{4qar}{(r^2-a^2)^2}\\hat{p}$.',
            'For r ≫ a, $(r^2 - a^2)^2 \\approx r^4$, so $\\vec{E}_{\\text{tot}} = \\frac{1}{4\\pi\\varepsilon_0}\\frac{4qa}{r^3}\\hat{p}$.',
            'Using $p = 2qa$: $\\vec{E}_{\\text{tot}} = \\frac{1}{4\\pi\\varepsilon_0}\\frac{2\\vec{p}}{r^3}$, directed along the dipole moment.'
          ], res: '$\\vec{E}_{\\text{axial}} = \\frac{1}{4\\pi\\varepsilon_0}\\frac{2\\vec{p}}{r^3}$ (r ≫ a), along $\\vec{p}$.' },
          { h: 'Electric field of a dipole at a point on its equatorial line', steps: [
            'Let P be a point on the perpendicular bisector of the dipole at distance r from O. Both charges are at the same distance $\\sqrt{r^2 + a^2}$ from P.',
            'So the two fields have equal magnitude: $|\\vec{E}_+| = |\\vec{E}_-| = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q}{r^2 + a^2}$. $\\vec{E}_+$ points away from +q along BP, $\\vec{E}_-$ points towards −q along PA.',
            'Resolve each along and perpendicular to the axis, with θ the angle each field makes with the axis direction. The components perpendicular to the axis are equal and opposite and cancel.',
            'The components parallel to the axis are both along $-\\hat{p}$ and add: $\\vec{E}_{\\text{tot}} = -2|\\vec{E}_+|\\cos\\theta\\,\\hat{p}$, with $\\cos\\theta = \\frac{a}{\\sqrt{r^2+a^2}}$.',
            'So $\\vec{E}_{\\text{tot}} = -\\frac{1}{4\\pi\\varepsilon_0}\\frac{2qa}{(r^2+a^2)^{3/2}}\\hat{p} = -\\frac{1}{4\\pi\\varepsilon_0}\\frac{\\vec{p}}{(r^2+a^2)^{3/2}}$.',
            'For r ≫ a, $(r^2+a^2)^{3/2} \\approx r^3$, so $\\vec{E}_{\\text{tot}} = -\\frac{1}{4\\pi\\varepsilon_0}\\frac{\\vec{p}}{r^3}$: half the axial value, and opposite to $\\vec{p}$.'
          ], res: '$\\vec{E}_{\\text{eq}} = -\\frac{1}{4\\pi\\varepsilon_0}\\frac{\\vec{p}}{r^3}$ (r ≫ a); $E_{\\text{axial}} = 2E_{\\text{eq}}$.' },
          { h: 'Torque on an electric dipole in a uniform electric field', fig: FIG_TORQUE, steps: [
            'Place a dipole AB of moment $\\vec{p}$ in a uniform field $\\vec{E}$, making an angle θ with it. The force on +q is $q\\vec{E}$ (along E) and on −q is $-q\\vec{E}$ (against E).',
            'The two forces are equal and opposite, so the net force is zero and the dipole does not move as a whole.',
            'The forces act at different points, so they form a couple. Taking moments about the centre O: $\\vec{\\tau} = \\vec{OB}\\times q\\vec{E} + \\vec{OA}\\times(-q\\vec{E})$.',
            'Its magnitude is $\\tau = OB\\,qE\\sin\\theta + OA\\,qE\\sin\\theta = qE(2a)\\sin\\theta$, since OA = OB = a.',
            'With $p = 2qa$: $\\tau = pE\\sin\\theta$, or in vector form $\\vec{\\tau} = \\vec{p}\\times\\vec{E}$, perpendicular to the plane of $\\vec{p}$ and $\\vec{E}$.',
            'The torque is largest, pE, when θ = 90°, and zero when θ = 0° or 180°; it rotates the dipole to align $\\vec{p}$ with $\\vec{E}$.'
          ], res: '$\\vec{\\tau} = \\vec{p}\\times\\vec{E}$, $\\tau = pE\\sin\\theta$; net force zero in a uniform field.' }
        ],
        ex: [
          ['Charges of ±2 nC are 4 mm apart. Find the dipole moment and the field at 20 cm from the centre on the axial line and on the equatorial line.', '$p = q(2a) = 2\\times10^{-9}\\times4\\times10^{-3}$ = <b>8 × 10⁻¹² C m</b>.<br>Axial: $E = \\frac{1}{4\\pi\\varepsilon_0}\\frac{2p}{r^3} = \\frac{9\\times10^{9}\\times2\\times8\\times10^{-12}}{(0.2)^3} = \\frac{0.144}{0.008}$ = <b>18 N C⁻¹</b>, along p.<br>Equatorial: half of this, <b>9 N C⁻¹</b>, opposite to p.'],
          ['A dipole of moment 2 × 10⁻⁸ C m is placed in a uniform field of 5 × 10⁴ N C⁻¹ at 30° to it. Find the torque and the largest possible torque.', '$\\tau = pE\\sin\\theta = 2\\times10^{-8}\\times5\\times10^{4}\\times\\sin30^\\circ = 10^{-3}\\times0.5$ = <b>5 × 10⁻⁴ N m</b>.<br>$\\tau_{\\max} = pE$ = <b>1 × 10⁻³ N m</b>, at θ = 90°.']
        ],
        rules: [['p points from − to +.', 'Field lines of the dipole run from + to −, the opposite way.'], ['Axial is twice equatorial, and in the opposite sense.', 'This holds only for r ≫ a; close to the dipole use the exact forms.']],
        hooks: [['Axial, along; equatorial, against', 'Axial field along p, equatorial field opposite to p.'], ['Torque likes sine, energy likes cosine', 'τ = pE sin θ but U = −pE cos θ.']],
        mist: ['Taking the dipole length as a instead of 2a in p = 2qa.', 'Saying a dipole in a uniform field has a net force; only a non-uniform field gives one.', 'Writing the dipole field as falling with 1/r²; it is 1/r³.'],
        board: 'A favourite 5-mark derivation: the field on the axial or equatorial line, or the torque in a uniform field. Part I asks the direction of p, the angle for maximum torque or the 1/r³ dependence. Part II and III give dipole moment and torque numericals.',
        ask: ['1 mark: direction of the dipole moment', '2 marks: define electric dipole moment', '3 marks: torque on a dipole', '5 marks: derive the field on the axial line', '5 marks: derive the field on the equatorial line'],
        lab: 'dipcalc'
      },
      {
        id: 'potential', icon: '🏔️', name: 'Electric potential and equipotential surfaces', sec: '1.5, 1.5.1 to 1.5.5',
        idea: '<p>Moving a test charge against an electric field needs work, which is stored as <b>electrostatic potential energy</b>. The <b>electric potential</b> at a point is the work done by an external force in bringing a <b>unit positive charge from infinity</b> to that point, without acceleration: $V_P = -\\int_\\infty^P \\vec{E}\\cdot d\\vec{r}$. The potential difference between two points is $V_P - V_R = -\\int_R^P \\vec{E}\\cdot d\\vec{r}$. Potential is a <b>scalar</b>, with unit <b>volt</b> (1 V = 1 J C⁻¹), and V at infinity is taken as zero.</p><p>For a point charge, $V = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q}{r}$: positive around a positive charge, negative around a negative charge. Potentials of several charges simply add, with their signs. For a dipole (r ≫ a) $V = \\frac{1}{4\\pi\\varepsilon_0}\\frac{p\\cos\\theta}{r^2}$: largest on the axial line, and <b>zero everywhere on the equatorial plane</b>.</p><p>An <b>equipotential surface</b> is a surface on which every point has the same potential. No work is done in moving a charge on it, and the electric field is always <b>perpendicular</b> to it. For a point charge these are concentric spheres; for a uniform field they are planes perpendicular to the field.</p><p>The field is the <b>negative potential gradient</b>: $E = -\\frac{dV}{dx}$. The field points the way the potential falls fastest. Its unit can be written V m⁻¹.</p>',
        fig: FIG_EQUI, cap: 'Equipotential surfaces (dashed) are always perpendicular to the field lines. Left: a point charge. Right: a uniform field.',
        f: [['$V_P = -\\int_\\infty^P \\vec{E}\\cdot d\\vec{r}$', 'potential: work per unit charge from infinity'], ['$V = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q}{r}$', 'potential of a point charge'], ['$V = \\frac{1}{4\\pi\\varepsilon_0}\\sum_i\\frac{q_i}{r_i}$', 'potential of several charges (scalar sum)'], ['$V = \\frac{1}{4\\pi\\varepsilon_0}\\frac{p\\cos\\theta}{r^2}$', 'potential of a dipole, r ≫ a'], ['$V_{\\text{axial}} = \\pm\\frac{1}{4\\pi\\varepsilon_0}\\frac{p}{r^2},\\; V_{\\text{eq}} = 0$', 'special cases of the dipole (+ on the +q side)'], ['$E = -\\frac{dV}{dx}$', 'field is the negative potential gradient'], ['$W = q(V_B - V_A)$', 'work to move q from A to B']],
        der: [
          { h: 'Electric potential due to a point charge', steps: [
            'Let a point charge +q be at the origin. Find the potential at P, at distance r from it. The field at distance r′ is $\\vec{E} = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q}{r^{\\prime 2}}\\hat{r}$.',
            'By definition, $V = -\\int_\\infty^r \\vec{E}\\cdot d\\vec{r} = -\\int_\\infty^r \\frac{1}{4\\pi\\varepsilon_0}\\frac{q}{r^{\\prime 2}}\\hat{r}\\cdot d\\vec{r}$.',
            'Along the radial path, $\\hat{r}\\cdot d\\vec{r} = dr^{\\prime}$, so $V = -\\frac{q}{4\\pi\\varepsilon_0}\\int_\\infty^r \\frac{dr^{\\prime}}{r^{\\prime 2}}$.',
            'Integrating, $V = -\\frac{q}{4\\pi\\varepsilon_0}\\left[-\\frac{1}{r^{\\prime}}\\right]_\\infty^r = \\frac{q}{4\\pi\\varepsilon_0}\\left(\\frac{1}{r} - 0\\right)$.',
            'So $V = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q}{r}$. It is positive for q > 0, negative for q < 0, and the same at all points at distance r (spherical symmetry).'
          ], res: '$V = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q}{r}$' },
          { h: 'Electric potential due to an electric dipole', steps: [
            'Let +q be at B and −q at A, a distance 2a apart, with centre O. P is a point at distance r from O, with OP making an angle θ with the dipole axis. Let r₁ = BP and r₂ = AP.',
            'Potential at P: $V = \\frac{1}{4\\pi\\varepsilon_0}\\left(\\frac{q}{r_1} - \\frac{q}{r_2}\\right)$.',
            'By the cosine law, $r_1^2 = r^2 + a^2 - 2ra\\cos\\theta$. For r ≫ a, drop $a^2$: $r_1 = r\\left(1 - \\frac{2a}{r}\\cos\\theta\\right)^{1/2}$.',
            'Using the binomial approximation, $\\frac{1}{r_1} = \\frac{1}{r}\\left(1 + \\frac{a}{r}\\cos\\theta\\right)$. In the same way $r_2^2 = r^2 + a^2 + 2ra\\cos\\theta$ gives $\\frac{1}{r_2} = \\frac{1}{r}\\left(1 - \\frac{a}{r}\\cos\\theta\\right)$.',
            'Substituting: $V = \\frac{q}{4\\pi\\varepsilon_0}\\cdot\\frac{1}{r}\\cdot\\frac{2a\\cos\\theta}{r} = \\frac{1}{4\\pi\\varepsilon_0}\\frac{2qa\\cos\\theta}{r^2}$.',
            'With $p = 2qa$: $V = \\frac{1}{4\\pi\\varepsilon_0}\\frac{p\\cos\\theta}{r^2} = \\frac{1}{4\\pi\\varepsilon_0}\\frac{\\vec{p}\\cdot\\hat{r}}{r^2}$.',
            'Special cases: θ = 0 (axial, +q side) $V = \\frac{p}{4\\pi\\varepsilon_0 r^2}$; θ = 180° (axial, −q side) $V = -\\frac{p}{4\\pi\\varepsilon_0 r^2}$; θ = 90° (equatorial) V = 0.'
          ], res: '$V = \\frac{1}{4\\pi\\varepsilon_0}\\frac{p\\cos\\theta}{r^2}$; zero on the equatorial plane, falling as $1/r^2$.' },
          { h: 'Relation between electric field and potential', steps: [
            'Let the field $\\vec{E}$ be along x. A unit positive charge is moved a small distance dx along x, slowly, from a point at potential V to a point at potential V + dV.',
            'The work done by the external force on the unit charge is $-E\\,dx$ (the force needed is −E, opposite to the field).',
            'This work equals the potential difference between the two points: $dV = -E\\,dx$.',
            'So $E = -\\frac{dV}{dx}$: the electric field is the negative of the potential gradient.',
            'In three dimensions $\\vec{E} = -\\left(\\frac{\\partial V}{\\partial x}\\hat{i} + \\frac{\\partial V}{\\partial y}\\hat{j} + \\frac{\\partial V}{\\partial z}\\hat{k}\\right)$. The minus sign shows that E points in the direction in which V decreases.'
          ], res: '$E = -\\frac{dV}{dx}$; unit of E is also V m⁻¹.' }
        ],
        ex: [
          ['Find the potential at a point 30 cm from a charge of +6 nC. How much work is needed to bring a charge of +2 µC from infinity to that point?', '$V = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q}{r} = \\frac{9\\times10^{9}\\times6\\times10^{-9}}{0.3}$ = <b>180 V</b>.<br>$W = qV = 2\\times10^{-6}\\times180$ = <b>3.6 × 10⁻⁴ J</b>.'],
          ['A charge +q is at the origin and −3q at x = 8 cm. Find the points on the x-axis where the potential is zero.', 'Between the charges, at x: $\\frac{q}{x} = \\frac{3q}{8-x}$, so 8 − x = 3x and x = <b>2 cm</b>.<br>To the left of +q, at distance d: $\\frac{q}{d} = \\frac{3q}{8+d}$, so 8 + d = 3d and d = 4 cm, that is at <b>x = −4 cm</b>.<br>(To the right of −3q, the larger charge is always nearer, so V cannot be zero there.)'],
          ['The potential along the x-axis is V = 5x² + 3 (V in volt, x in metre). Find the field at x = 2 m.', '$E = -\\frac{dV}{dx} = -10x$.<br>At x = 2 m, E = −20 V m⁻¹: the field has magnitude <b>20 V m⁻¹</b> and points along <b>−x</b>.']
        ],
        rules: [['Potential is a scalar: add with signs, no directions.', 'Field is a vector: add as vectors. Zero field and zero potential are different points.'], ['No work on an equipotential surface.', 'That is why the field must be perpendicular to it: any component along it would do work.']],
        hooks: [['Downhill is the field', 'E points the way V falls, like a ball rolling downhill: E = −dV/dx.'], ['Charge 1/r, dipole 1/r²', 'Potential: charge 1/r, dipole 1/r². Field: charge 1/r², dipole 1/r³.']],
        mist: ['Adding potentials as vectors, or dropping the sign of a negative charge.', 'Saying the field is zero on the equatorial line of a dipole; it is the potential that is zero there.', 'Forgetting the minus sign in E = −dV/dx.'],
        board: 'Part III often asks you to derive V for a point charge or E = −dV/dx, and Part IV the potential of a dipole with special cases. Part I asks the potential on the equatorial line, the work on an equipotential surface or the 1/r² dependence. Numericals: potential and work, or points of zero potential.',
        ask: ['1 mark: work done on an equipotential surface', '2 marks: define potential and potential difference', '3 marks: derive E = −dV/dx', '5 marks: derive the potential due to a dipole'],
        lab: 'dipcalc'
      },
      {
        id: 'energy', icon: '🔋', name: 'Electrostatic potential energy', sec: '1.5.6 and 1.5.7',
        idea: '<p>The <b>electrostatic potential energy</b> of a system of charges is the work done in assembling it, bringing each charge from infinity to its place. The first charge comes in free (no field yet). The second is brought against the field of the first: $U = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q_1q_2}{r}$. For three charges the energy is the sum over every pair, and the answer does not depend on the order in which the charges are brought.</p><p>U is positive for like charges (work had to be done to push them together) and negative for unlike charges (they pull together on their own).</p><p>A dipole in a uniform field has energy that depends on its angle with the field: $U = -pE\\cos\\theta = -\\vec{p}\\cdot\\vec{E}$, with U taken as zero at θ = 90°. The energy is <b>least (−pE)</b> when $\\vec{p}$ is along $\\vec{E}$ (stable) and <b>greatest (+pE)</b> when it points against the field (unstable). The work needed to turn a dipole from θ₁ to θ₂ is $W = pE(\\cos\\theta_1 - \\cos\\theta_2)$.</p>',
        f: [['$U = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q_1q_2}{r}$', 'potential energy of two point charges'], ['$U = \\frac{1}{4\\pi\\varepsilon_0}\\left(\\frac{q_1q_2}{r_{12}} + \\frac{q_1q_3}{r_{13}} + \\frac{q_2q_3}{r_{23}}\\right)$', 'three charges: sum over the pairs'], ['$U = -pE\\cos\\theta = -\\vec{p}\\cdot\\vec{E}$', 'dipole in a uniform field (U = 0 at θ = 90°)'], ['$W = pE(\\cos\\theta_1 - \\cos\\theta_2)$', 'work to rotate a dipole from θ₁ to θ₂'], ['$U = qV$', 'energy of a charge q at a point of potential V']],
        der: [
          { h: 'Electrostatic potential energy of a system of point charges', steps: [
            'Bring q₁ from infinity to its place. There is no field yet, so no work is done.',
            'Bring q₂ from infinity to a point at distance r₁₂ from q₁. The potential there due to q₁ is $V_1 = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q_1}{r_{12}}$, so the work is $W_2 = q_2V_1 = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q_1q_2}{r_{12}}$.',
            'Bring q₃ to a point at distances r₁₃ and r₂₃ from q₁ and q₂. Work done $W_3 = q_3\\left(\\frac{1}{4\\pi\\varepsilon_0}\\frac{q_1}{r_{13}} + \\frac{1}{4\\pi\\varepsilon_0}\\frac{q_2}{r_{23}}\\right)$.',
            'The total work is stored as potential energy: $U = W_2 + W_3 = \\frac{1}{4\\pi\\varepsilon_0}\\left(\\frac{q_1q_2}{r_{12}} + \\frac{q_1q_3}{r_{13}} + \\frac{q_2q_3}{r_{23}}\\right)$.',
            'The expression is symmetric in the three charges, so U does not depend on the order of assembly. For two charges only, $U = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q_1q_2}{r}$.'
          ], res: '$U = \\frac{1}{4\\pi\\varepsilon_0}\\sum_{\\text{pairs}}\\frac{q_iq_j}{r_{ij}}$' },
          { h: 'Potential energy of a dipole in a uniform electric field', steps: [
            'A dipole of moment $\\vec{p}$ in a uniform field $\\vec{E}$ at angle θ feels a torque $\\tau_E = pE\\sin\\theta$, which tries to turn it into the field.',
            'To turn it slowly by a small angle dθ, an external torque equal and opposite to $\\tau_E$ must be applied. Work done: $dW = \\tau\\,d\\theta = pE\\sin\\theta\\,d\\theta$.',
            'Work to turn it from θ′ to θ: $W = \\int_{\\theta^{\\prime}}^{\\theta} pE\\sin\\theta\\,d\\theta = pE(\\cos\\theta^{\\prime} - \\cos\\theta)$. This work is stored as potential energy U.',
            'Take the reference θ′ = 90° (where U = 0). Then $U = pE(\\cos90^\\circ - \\cos\\theta) = -pE\\cos\\theta$.',
            'So $U = -\\vec{p}\\cdot\\vec{E}$. U is least, −pE, at θ = 0 (stable equilibrium) and greatest, +pE, at θ = 180° (unstable equilibrium).'
          ], res: '$U = -pE\\cos\\theta = -\\vec{p}\\cdot\\vec{E}$' }
        ],
        ex: [
          ['Charges of +3 µC and −2 µC are 30 cm apart. Find the electrostatic potential energy of the pair.', '$U = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q_1q_2}{r} = \\frac{9\\times10^{9}\\times(3\\times10^{-6})\\times(-2\\times10^{-6})}{0.3} = \\frac{-0.054}{0.3}$ = <b>−0.18 J</b>. The minus sign shows that the charges attract and the system is bound.'],
          ['Three charges of +1 µC each are at the corners of an equilateral triangle of side 10 cm. Find the potential energy of the system.', 'There are three pairs, each with $\\frac{kq^2}{a} = \\frac{9\\times10^{9}\\times(10^{-6})^2}{0.1}$ = 0.09 J.<br>U = 3 × 0.09 = <b>0.27 J</b>.'],
          ['A dipole of moment 4 × 10⁻⁹ C m is in a uniform field of 2 × 10⁵ N C⁻¹. Find its energy when it is along the field and the work needed to turn it through 180°.', 'pE = 4 × 10⁻⁹ × 2 × 10⁵ = 8 × 10⁻⁴ J.<br>Along the field (θ = 0): $U = -pE\\cos0^\\circ$ = <b>−8 × 10⁻⁴ J</b>.<br>Work from 0° to 180°: $W = pE(\\cos0^\\circ - \\cos180^\\circ) = 2pE$ = <b>1.6 × 10⁻³ J</b>.']
        ],
        rules: [['Count every pair once.', 'n charges have n(n − 1)/2 pairs: 3 charges, 3 pairs; 4 charges, 6 pairs.'], ['Keep the signs of the charges in U.', 'A negative U means a bound (attracting) system, not a mistake.']],
        hooks: [['Lazy dipole lies along the field', 'Lowest energy (−pE) when p points along E, like a compass needle at rest.'], ['Turning from along to against costs 2pE', 'cos 0° − cos 180° = 2.']],
        mist: ['Counting each pair twice in a three-charge system.', 'Using sin θ in the energy of a dipole; the torque has sin θ, the energy has −cos θ.', 'Taking U = 0 at θ = 0 for a dipole; the book takes U = 0 at θ = 90°.'],
        board: 'Part III asks you to derive the energy of a dipole in a uniform field or of a system of charges, and Part II/III gives numericals on the energy of two or three charges or the work to rotate a dipole. Part I asks the angle for least energy.',
        ask: ['1 mark: angle at which a dipole has least energy', '3 marks: derive U = −pE cos θ', '3 marks: energy of a system of three charges', '2 marks: work to rotate a dipole'],
        lab: 'dipcalc'
      },
      {
        id: 'gauss', icon: '🌐', name: 'Electric flux and Gauss law', sec: '1.6, 1.6.1 to 1.6.4',
        idea: '<p><b>Electric flux</b> through a surface measures the number of field lines crossing it. For a uniform field and a flat area, $\\Phi_E = \\vec{E}\\cdot\\vec{A} = EA\\cos\\theta$, where θ is the angle between $\\vec{E}$ and the <b>normal</b> to the area; in general $\\Phi_E = \\int\\vec{E}\\cdot d\\vec{A}$. Unit: <b>N m² C⁻¹</b>. For a closed surface the normal is taken outward, so flux is positive where lines leave and negative where they enter.</p><p><b>Gauss law</b>: the total electric flux through any closed surface is $\\frac{1}{\\varepsilon_0}$ times the net charge enclosed: $\\oint\\vec{E}\\cdot d\\vec{A} = \\frac{Q_{\\text{encl}}}{\\varepsilon_0}$. The flux does not depend on the shape of the surface or where the charge sits inside, and charges outside add nothing to the total flux (though they do change E at points of the surface).</p><p>The closed surface used is called a <b>Gaussian surface</b>; it is chosen to match the symmetry so that E is constant (or zero) over its parts. The four applications in the book:</p><ul><li>infinite line of charge (cylinder): $E = \\frac{\\lambda}{2\\pi\\varepsilon_0 r}$, falling as 1/r;</li><li>infinite plane sheet (cylinder through the sheet): $E = \\frac{\\sigma}{2\\varepsilon_0}$, the same at every distance;</li><li>two parallel sheets with +σ and −σ: $E = \\frac{\\sigma}{\\varepsilon_0}$ between them, zero outside;</li><li>uniformly charged spherical shell (concentric sphere): $E = \\frac{1}{4\\pi\\varepsilon_0}\\frac{Q}{r^2}$ outside, as if all the charge were at the centre, and <b>zero inside</b>.</li></ul>',
        fig: FIG_GAUSS, cap: 'Gaussian surfaces. For the wire, only the curved surface has flux; for the sheet, only the two flat ends do.',
        f: [['$\\Phi_E = EA\\cos\\theta$', 'flux of a uniform field through a flat area; unit N m² C⁻¹'], ['$\\oint\\vec{E}\\cdot d\\vec{A} = \\frac{Q_{\\text{encl}}}{\\varepsilon_0}$', 'Gauss law'], ['$E = \\frac{\\lambda}{2\\pi\\varepsilon_0 r}$', 'infinitely long charged wire'], ['$E = \\frac{\\sigma}{2\\varepsilon_0}$', 'infinite plane sheet, independent of distance'], ['$E = \\frac{\\sigma}{\\varepsilon_0}$ (between), 0 (outside)', 'two parallel sheets with +σ and −σ'], ['$E = \\frac{1}{4\\pi\\varepsilon_0}\\frac{Q}{r^2}$ (r ≥ R), 0 (r less than R)', 'uniformly charged spherical shell']],
        der: [
          { h: 'Gauss law for a point charge enclosed by a sphere', steps: [
            'Let a point charge Q be at the centre of a sphere of radius r. At every point of the sphere the field has magnitude $E = \\frac{1}{4\\pi\\varepsilon_0}\\frac{Q}{r^2}$ and points along the outward normal.',
            'So $\\vec{E}\\cdot d\\vec{A} = E\\,dA$ everywhere, and $\\Phi_E = \\oint E\\,dA = E\\oint dA$.',
            'The total area of the sphere is $4\\pi r^2$, so $\\Phi_E = \\frac{1}{4\\pi\\varepsilon_0}\\frac{Q}{r^2}\\times4\\pi r^2$.',
            'Hence $\\Phi_E = \\frac{Q}{\\varepsilon_0}$, independent of the radius. This holds for any closed surface around Q, which is Gauss law: $\\oint\\vec{E}\\cdot d\\vec{A} = \\frac{Q_{\\text{encl}}}{\\varepsilon_0}$.'
          ], res: '$\\Phi_E = \\frac{Q_{\\text{encl}}}{\\varepsilon_0}$' },
          { h: 'Electric field due to an infinitely long charged wire', fig: FIG_GAUSS, steps: [
            'Let the wire have uniform linear charge density λ. By symmetry the field at distance r points radially outward (for λ > 0) and has the same magnitude at all points at distance r.',
            'Choose a cylindrical Gaussian surface of radius r and length L, coaxial with the wire.',
            'Flux = flux through the curved surface + top + bottom. On the top and bottom, $\\vec{E}$ is perpendicular to $d\\vec{A}$, so their flux is zero.',
            'On the curved surface $\\vec{E}$ is parallel to $d\\vec{A}$ and constant, so $\\Phi_E = E\\times2\\pi rL$.',
            'The charge enclosed is λL. By Gauss law, $E\\times2\\pi rL = \\frac{\\lambda L}{\\varepsilon_0}$.',
            'So $E = \\frac{1}{2\\pi\\varepsilon_0}\\frac{\\lambda}{r}$, or $\\vec{E} = \\frac{1}{2\\pi\\varepsilon_0}\\frac{\\lambda}{r}\\hat{r}$. The field falls as 1/r and points inward if λ is negative.'
          ], res: '$E = \\frac{\\lambda}{2\\pi\\varepsilon_0 r}$' },
          { h: 'Electric field due to a charged infinite plane sheet', steps: [
            'Let the sheet have uniform surface charge density σ. By symmetry the field is perpendicular to the sheet, pointing away from it on both sides (σ > 0), with the same magnitude at equal distances.',
            'Choose a cylindrical Gaussian surface of length 2r with its axis perpendicular to the sheet, the sheet cutting it in the middle, and flat ends of area A.',
            'On the curved surface $\\vec{E}$ is perpendicular to $d\\vec{A}$: no flux. At each flat end $\\vec{E}$ is along $d\\vec{A}$: flux EA each, total 2EA.',
            'The charge enclosed is σA. By Gauss law, $2EA = \\frac{\\sigma A}{\\varepsilon_0}$.',
            'So $E = \\frac{\\sigma}{2\\varepsilon_0}$, or $\\vec{E} = \\frac{\\sigma}{2\\varepsilon_0}\\hat{n}$, where $\\hat{n}$ is the unit vector normal to the sheet, pointing away from it. The field does not depend on the distance r.'
          ], res: '$E = \\frac{\\sigma}{2\\varepsilon_0}$, uniform on each side of the sheet.' },
          { h: 'Electric field due to two parallel charged infinite sheets', steps: [
            'Let sheet 1 carry +σ and sheet 2 carry −σ, parallel to each other. Each sheet alone gives a field of magnitude $\\frac{\\sigma}{2\\varepsilon_0}$: away from the + sheet and towards the − sheet.',
            'Region to the left of both sheets: the field of the + sheet points left and that of the − sheet points right. Equal and opposite, so E = 0.',
            'Region to the right of both sheets: again the two fields are equal and opposite, so E = 0.',
            'Region between the sheets: both fields point from the + sheet to the − sheet and add: $E = \\frac{\\sigma}{2\\varepsilon_0} + \\frac{\\sigma}{2\\varepsilon_0} = \\frac{\\sigma}{\\varepsilon_0}$.',
            'The field between the sheets is uniform, directed from the positive to the negative sheet. This is the arrangement of a parallel plate capacitor.'
          ], res: '$E = \\frac{\\sigma}{\\varepsilon_0}$ between the sheets; E = 0 outside.' },
          { h: 'Electric field due to a uniformly charged spherical shell', fig: FIG_SHELL, steps: [
            'Let a thin spherical shell of radius R carry a total charge Q spread uniformly. By symmetry the field at any point is radial and depends only on the distance r from the centre.',
            'Outside (r > R): take a concentric spherical Gaussian surface of radius r. E is constant over it and along the normal, so the flux is $E\\times4\\pi r^2$.',
            'The charge enclosed is Q, so $E\\times4\\pi r^2 = \\frac{Q}{\\varepsilon_0}$, giving $E = \\frac{1}{4\\pi\\varepsilon_0}\\frac{Q}{r^2}$: the shell acts as if all its charge were at the centre.',
            'On the surface (r = R): $E = \\frac{1}{4\\pi\\varepsilon_0}\\frac{Q}{R^2}$.',
            'Inside (r < R): a concentric Gaussian sphere of radius r encloses no charge, so $E\\times4\\pi r^2 = 0$ and E = 0 everywhere inside the shell.',
            'The graph of E against r is zero up to R, jumps to its largest value at R, then falls as $1/r^2$.'
          ], res: 'E = 0 for r less than R; $E = \\frac{1}{4\\pi\\varepsilon_0}\\frac{Q}{r^2}$ for r ≥ R.' }
        ],
        ex: [
          ['A uniform field of 200 N C⁻¹ crosses a square of side 10 cm. The normal to the square makes 60° with the field. Find the flux.', '$\\Phi_E = EA\\cos\\theta = 200\\times(0.1)^2\\times\\cos60^\\circ = 200\\times0.01\\times0.5$ = <b>1 N m² C⁻¹</b>.'],
          ['A charge of 8.85 nC is at the centre of a cube. Find the flux through the whole cube and through one face.', '$\\Phi_E = \\frac{q}{\\varepsilon_0} = \\frac{8.85\\times10^{-9}}{8.85\\times10^{-12}}$ = <b>1000 N m² C⁻¹</b>.<br>By symmetry each of the six faces gets one sixth: 1000/6 = <b>166.7 N m² C⁻¹</b>.'],
          ['A long straight wire carries 3 µC m⁻¹. Find the field 10 cm from it.', '$E = \\frac{\\lambda}{2\\pi\\varepsilon_0 r} = \\frac{2\\times9\\times10^{9}\\times3\\times10^{-6}}{0.1}$ (since $\\frac{1}{2\\pi\\varepsilon_0} = 2\\times9\\times10^{9}$) = <b>5.4 × 10⁵ N C⁻¹</b>, radially outward.'],
          ['A thin spherical shell of radius 10 cm carries 2 nC. Find the field at 5 cm, 10 cm and 20 cm from its centre.', 'At 5 cm (inside): <b>E = 0</b>.<br>At 10 cm (surface): $E = \\frac{9\\times10^{9}\\times2\\times10^{-9}}{(0.1)^2}$ = <b>1800 N C⁻¹</b>.<br>At 20 cm: $E = \\frac{18}{(0.2)^2}$ = <b>450 N C⁻¹</b>.']
        ],
        rules: [['Only the charge inside counts for the flux.', 'But the field on the Gaussian surface is due to all the charges, inside and outside.'], ['Gauss law is always true, but it gives E easily only for symmetric charges.', 'For a dipole or an irregular charge, use Coulomb’s law and superposition instead.']],
        hooks: [['Wire 1/r, sheet constant, point 1/r²', 'Line, plane, point: the field falls as 1/r, not at all, and as 1/r².'], ['Two sheets: double inside, nothing outside', 'σ/2ε₀ + σ/2ε₀ between; they cancel outside.']],
        mist: ['Taking θ in Φ = EA cos θ as the angle with the surface instead of with its normal.', 'Including the flux through the ends of the cylinder for the wire, or the curved surface for the sheet.', 'Saying the field inside a charged shell is Q/(4πε₀R²); it is zero.'],
        board: 'Gauss law with one application is the most common 5-mark question of the unit: the wire, the plane sheet, two sheets or the shell, with the Gaussian surface drawn. Part I asks the flux through one face of a cube or the field inside a shell; Part II asks you to define flux or state Gauss law.',
        ask: ['1 mark: flux through one face of a cube', '2 marks: define electric flux and give its unit', '2 marks: state Gauss law', '5 marks: field of an infinite wire using Gauss law', '5 marks: field of a plane sheet and of two parallel sheets'],
        lab: 'shell'
      },
      {
        id: 'conductor', icon: '🛡️', name: 'Conductors, shielding, induction and dielectrics', sec: '1.7, 1.7.1 to 1.7.6',
        idea: '<p>In a conductor the free electrons move until the field inside becomes zero (this takes about 10⁻¹⁶ s). A conductor in <b>electrostatic equilibrium</b> has four properties:</p><ul><li>the electric field is <b>zero everywhere inside</b> it, solid or hollow;</li><li>there is <b>no net charge inside</b>: any excess charge sits on the <b>surface</b>;</li><li>just outside, the field is <b>perpendicular</b> to the surface, with magnitude $\\frac{\\sigma}{\\varepsilon_0}$;</li><li>the whole conductor, surface and inside, is at the <b>same potential</b> (an equipotential).</li></ul><p><b>Electrostatic shielding</b>: the field inside a cavity of a conductor is zero whatever the charges outside. Sensitive instruments are kept in metal boxes, and a car or bus with a metal body is a safe place in a thunderstorm (a Faraday cage): the charge of a lightning strike flows over the metal body to the ground. <b>Electrostatic induction</b> charges a conductor without touching it: bring a charged rod near, earth the far side, remove the earth, then remove the rod. The conductor is left with a charge opposite to that of the rod.</p><p>A <b>dielectric</b> is an insulator with no free electrons. In <b>non-polar</b> molecules (H₂, O₂, CO₂) the centres of positive and negative charge coincide; in <b>polar</b> molecules (H₂O, HCl) they do not, so each molecule is a permanent dipole, but the dipoles point at random. An external field stretches non-polar molecules into dipoles and lines up polar ones: the dielectric is <b>polarised</b>. The polarisation $\\vec{P}$ (dipole moment per unit volume) is proportional to the field, $\\vec{P} = \\chi_e\\vec{E}_{\\text{ext}}$, where $\\chi_e$ is the electric susceptibility. The bound surface charges set up an internal field $\\vec{E}_{\\text{int}}$ opposite to $\\vec{E}_{\\text{ext}}$, so the net field inside a dielectric is <b>reduced</b>.</p><p>If the field is too strong, the molecules are ionised and the dielectric conducts: this is <b>dielectric breakdown</b>. The largest field a dielectric can stand without breakdown is its <b>dielectric strength</b>; for air it is about $3\\times10^{6}\\,\\text{V m}^{-1}$.</p>',
        fig: FIG_DIEL, cap: 'A dielectric slab in an external field. Its molecules become dipoles lined up with the field; the bound surface charges set up E_int against E_ext, so the field inside is reduced.',
        f: [['E = 0 inside a conductor', 'in electrostatic equilibrium, solid or hollow'], ['$E = \\frac{\\sigma}{\\varepsilon_0}$', 'field just outside the surface of a conductor, along the normal'], ['$\\vec{P} = \\chi_e\\vec{E}_{\\text{ext}}$', 'polarisation (dipole moment per unit volume) of a linear dielectric, as written in this unit; χₑ is the electric susceptibility. Written this way χₑ carries the unit of ε₀ (C² N⁻¹ m⁻²); many other books write $\\vec{P} = \\varepsilon_0\\chi_e\\vec{E}$ with χₑ a pure number. Both say P ∝ E.'], ['$E_{\\text{net}} = E_{\\text{ext}} - E_{\\text{int}}$', 'field inside a polarised dielectric is reduced'], ['Dielectric strength of air', 'about $3\\times10^{6}\\,\\text{V m}^{-1}$'], ['$\\varepsilon_r = \\frac{\\varepsilon}{\\varepsilon_0}$', 'relative permittivity (dielectric constant) of a medium']],
        der: [
          { h: 'Electric field just outside a charged conductor', steps: [
            'Let a conductor carry surface charge density σ at a point of its surface. Inside the conductor E = 0, and just outside, E is perpendicular to the surface (a tangential part would move the surface charges).',
            'Take a small cylindrical Gaussian surface (pill box) with one flat face of area A just outside the surface and the other just inside the conductor.',
            'Flux through the inner face is zero (E = 0 inside); flux through the curved surface is zero (E is parallel to it or zero). Only the outer face counts: $\\Phi_E = EA$.',
            'The charge enclosed is σA. By Gauss law, $EA = \\frac{\\sigma A}{\\varepsilon_0}$.',
            'So $E = \\frac{\\sigma}{\\varepsilon_0}$, or $\\vec{E} = \\frac{\\sigma}{\\varepsilon_0}\\hat{n}$, along the outward normal. If σ is negative, the field points into the surface.'
          ], res: '$E = \\frac{\\sigma}{\\varepsilon_0}$, normal to the surface of the conductor.' }
        ],
        ex: [
          ['The surface charge density on a conductor is 8.85 × 10⁻⁷ C m⁻². Find the field just outside it.', '$E = \\frac{\\sigma}{\\varepsilon_0} = \\frac{8.85\\times10^{-7}}{8.85\\times10^{-12}}$ = <b>1 × 10⁵ N C⁻¹</b>, perpendicular to the surface.'],
          ['The dielectric strength of air is 3 × 10⁶ V m⁻¹. Find the largest charge and the largest potential a metal sphere of radius 1 m can hold in air.', 'At the surface $E = \\frac{1}{4\\pi\\varepsilon_0}\\frac{Q}{R^2}$, and this must not exceed 3 × 10⁶ V m⁻¹.<br>$Q_{\\max} = \\frac{ER^2}{9\\times10^{9}} = \\frac{3\\times10^{6}\\times1^2}{9\\times10^{9}}$ = <b>3.33 × 10⁻⁴ C</b>.<br>$V_{\\max} = \\frac{1}{4\\pi\\varepsilon_0}\\frac{Q}{R} = ER$ = 3 × 10⁶ × 1 = <b>3 × 10⁶ V</b>.']
        ],
        rules: [['No field and no net charge inside a conductor.', 'The charge sits on the outer surface; a cavity with no charge in it also has zero field.'], ['A dielectric reduces the field; it does not cancel it.', 'Only a conductor brings the field inside to zero.']],
        hooks: [['ZONE inside a conductor', 'Zero field, nO net charge, Normal field outside, Equipotential.'], ['Induction: near, earth, lift, leave', 'Bring the rod near, earth the sphere, lift the earth, then take the rod away.']],
        mist: ['Removing the rod before removing the earth connection in charging by induction; the charge then flows back.', 'Saying the field just outside a conductor is σ/2ε₀; that is the field of an isolated sheet. Next to a conductor it is σ/ε₀.', 'Calling polar molecules non-polar: H₂O and HCl are polar; H₂, O₂ and CO₂ are non-polar.'],
        board: 'Part II asks about electrostatic shielding, why a car is safe in lightning, or dielectric strength. Part III asks the properties of a conductor in equilibrium, charging by induction, or polar and non-polar molecules and polarisation.',
        ask: ['1 mark: dielectric strength of air', '2 marks: what is electrostatic shielding?', '3 marks: properties of conductors in electrostatic equilibrium', '3 marks: charging by induction', '3 marks: polar and non-polar molecules'],
        lab: 'dielsort'
      },
      {
        id: 'capacitor', icon: '🔌', name: 'Capacitors and capacitance', sec: '1.8, 1.8.1 to 1.8.5',
        idea: '<p>A <b>capacitor</b> is a device that stores charge and electrical energy: two conductors with equal and opposite charges +Q and −Q, separated by an insulator. The potential difference V between them is proportional to Q, and the <b>capacitance</b> is $C = \\frac{Q}{V}$, unit <b>farad (F)</b>; practical values are in µF, nF and pF.</p><p>For a <b>parallel plate capacitor</b> with plates of area A a distance d apart in air, the field between the plates is $E = \\frac{\\sigma}{\\varepsilon_0}$, and $C = \\frac{\\varepsilon_0 A}{d}$: it depends only on the size, shape and separation of the plates and the medium, not on Q or V. The work done in charging it is stored as energy $U = \\frac{Q^2}{2C} = \\frac{1}{2}CV^2$, held in the field between the plates with <b>energy density</b> $u = \\frac{1}{2}\\varepsilon_0E^2$. Uses: the flash of a camera, the heart defibrillator, the ignition system of a car (to stop sparking at the contacts) and smoothing the output of power supplies.</p><p>A <b>dielectric</b> of relative permittivity εᵣ filling the gap raises the capacitance to $C = \\varepsilon_rC_0$. What else changes depends on the battery:</p><ul><li><b>battery disconnected</b> (Q fixed): E and V fall to $\\frac{1}{\\varepsilon_r}$ of their values, and the energy falls to $\\frac{U_0}{\\varepsilon_r}$;</li><li><b>battery connected</b> (V fixed): Q rises to $\\varepsilon_rQ_0$, E stays the same, and the energy rises to $\\varepsilon_rU_0$.</li></ul><p>In <b>series</b> every capacitor carries the same charge Q and the voltages add: $\\frac{1}{C_S} = \\frac{1}{C_1} + \\frac{1}{C_2} + \\frac{1}{C_3}$. In <b>parallel</b> every capacitor has the same V and the charges add: $C_P = C_1 + C_2 + C_3$.</p>',
        fig: FIG_CAP, cap: 'Parallel plate capacitor: plates of area A, separation d, charges +Q and −Q. The field between the plates is uniform, E = σ/ε₀.',
        f: [['$C = \\frac{Q}{V}$', 'capacitance; unit farad (1 F = 1 C V⁻¹)'], ['$C = \\frac{\\varepsilon_0 A}{d}$', 'parallel plate capacitor in air'], ['$U = \\frac{Q^2}{2C} = \\frac{1}{2}CV^2 = \\frac{1}{2}QV$', 'energy stored in a capacitor'], ['$u = \\frac{1}{2}\\varepsilon_0E^2$', 'energy density of the electric field (J m⁻³)'], ['$C = \\varepsilon_rC_0 = \\frac{\\varepsilon_r\\varepsilon_0A}{d}$', 'capacitor filled with a dielectric'], ['$\\frac{1}{C_S} = \\frac{1}{C_1} + \\frac{1}{C_2} + \\frac{1}{C_3}$', 'series: same Q, voltages add'], ['$C_P = C_1 + C_2 + C_3$', 'parallel: same V, charges add']],
        der: [
          { h: 'Capacitance of a parallel plate capacitor', fig: FIG_CAP, steps: [
            'Two parallel plates, each of area A, are a distance d apart in air and carry charges +Q and −Q. The surface charge density is $\\sigma = \\frac{Q}{A}$.',
            'When d is small compared with the plate size, the plates act like two infinite sheets, so the field between them is uniform: $E = \\frac{\\sigma}{\\varepsilon_0} = \\frac{Q}{A\\varepsilon_0}$ (and zero outside).',
            'For a uniform field the potential difference is $V = Ed = \\frac{Qd}{A\\varepsilon_0}$.',
            'Capacitance $C = \\frac{Q}{V} = \\frac{Q}{Qd/A\\varepsilon_0}$.',
            'So $C = \\frac{\\varepsilon_0A}{d}$. C increases with the plate area and decreases with the separation, and does not depend on Q or V.'
          ], res: '$C = \\frac{\\varepsilon_0 A}{d}$' },
          { h: 'Energy stored in a capacitor and the energy density', steps: [
            'Charging a capacitor means moving charge from one plate to the other against the potential difference. When the charge on it is q, the potential difference is $V = \\frac{q}{C}$.',
            'Work to move a further small charge dq: $dW = V\\,dq = \\frac{q}{C}dq$.',
            'Total work to charge it from 0 to Q: $W = \\int_0^Q \\frac{q}{C}dq = \\frac{Q^2}{2C}$.',
            'This work is stored as electrostatic potential energy: $U = \\frac{Q^2}{2C} = \\frac{1}{2}CV^2$ (using Q = CV).',
            'For a parallel plate capacitor, $C = \\frac{\\varepsilon_0A}{d}$ and $V = Ed$, so $U = \\frac{1}{2}\\frac{\\varepsilon_0A}{d}E^2d^2 = \\frac{1}{2}\\varepsilon_0E^2(Ad)$.',
            'Ad is the volume between the plates, so the energy per unit volume is $u = \\frac{U}{Ad} = \\frac{1}{2}\\varepsilon_0E^2$. The energy is stored in the electric field.'
          ], res: '$U = \\frac{Q^2}{2C} = \\frac{1}{2}CV^2$; $u = \\frac{1}{2}\\varepsilon_0E^2$' },
          { h: 'Effect of a dielectric when the capacitor is disconnected from the battery', steps: [
            'A capacitor of capacitance C₀ is charged to V₀ and then disconnected, so its charge Q₀ = C₀V₀ cannot change. Field between the plates: E₀ = V₀/d.',
            'A dielectric of relative permittivity εᵣ is inserted to fill the gap. It is polarised and its internal field reduces the field to $E = \\frac{E_0}{\\varepsilon_r}$.',
            'New potential difference: $V = Ed = \\frac{E_0d}{\\varepsilon_r} = \\frac{V_0}{\\varepsilon_r}$.',
            'New capacitance: $C = \\frac{Q_0}{V} = \\frac{\\varepsilon_rQ_0}{V_0} = \\varepsilon_rC_0$, that is $C = \\frac{\\varepsilon_r\\varepsilon_0A}{d}$.',
            'New energy: $U = \\frac{Q_0^2}{2C} = \\frac{Q_0^2}{2\\varepsilon_rC_0} = \\frac{U_0}{\\varepsilon_r}$. The energy decreases: the field does work in pulling the dielectric into the gap.'
          ], res: 'Q unchanged; E and V become 1/εᵣ times; C becomes εᵣC₀; U becomes U₀/εᵣ.' },
          { h: 'Effect of a dielectric when the battery stays connected', steps: [
            'A capacitor C₀ is connected to a battery of voltage V₀, so its potential difference stays V₀. Charge Q₀ = C₀V₀, field E₀ = V₀/d.',
            'A dielectric of relative permittivity εᵣ is inserted to fill the gap while the battery stays connected.',
            'V stays V₀, and d is the same, so the field E = V₀/d = E₀ is unchanged.',
            'The capacitance becomes $C = \\varepsilon_rC_0$, so the charge rises: $Q = CV_0 = \\varepsilon_rC_0V_0 = \\varepsilon_rQ_0$. The battery supplies the extra charge.',
            'New energy: $U = \\frac{1}{2}CV_0^2 = \\frac{1}{2}\\varepsilon_rC_0V_0^2 = \\varepsilon_rU_0$. The energy increases.'
          ], res: 'V and E unchanged; Q, C and U all become εᵣ times larger.' },
          { h: 'Capacitors in series', fig: FIG_COMB, steps: [
            'Let C₁, C₂ and C₃ be connected in series across a battery of voltage V. Charge Q from the battery appears as +Q and −Q on every capacitor, so each carries the <b>same charge Q</b>.',
            'The voltages across them are $V_1 = \\frac{Q}{C_1},\\;V_2 = \\frac{Q}{C_2},\\;V_3 = \\frac{Q}{C_3}$.',
            'The battery voltage is shared: $V = V_1 + V_2 + V_3 = Q\\left(\\frac{1}{C_1} + \\frac{1}{C_2} + \\frac{1}{C_3}\\right)$.',
            'If C_S is the effective capacitance, $V = \\frac{Q}{C_S}$. Comparing the two expressions:',
            '$\\frac{1}{C_S} = \\frac{1}{C_1} + \\frac{1}{C_2} + \\frac{1}{C_3}$. The effective capacitance is less than the smallest one.'
          ], res: '$\\frac{1}{C_S} = \\frac{1}{C_1} + \\frac{1}{C_2} + \\frac{1}{C_3}$' },
          { h: 'Capacitors in parallel', steps: [
            'Let C₁, C₂ and C₃ be connected in parallel across a battery of voltage V. Each capacitor has the <b>same potential difference V</b>.',
            'The charges on them are $Q_1 = C_1V,\\;Q_2 = C_2V,\\;Q_3 = C_3V$.',
            'The total charge from the battery is $Q = Q_1 + Q_2 + Q_3 = (C_1 + C_2 + C_3)V$.',
            'If C_P is the effective capacitance, $Q = C_PV$. Comparing:',
            '$C_P = C_1 + C_2 + C_3$. The effective capacitance is more than the largest one.'
          ], res: '$C_P = C_1 + C_2 + C_3$' }
        ],
        ex: [
          ['A parallel plate capacitor has plates of area 0.02 m², 1 mm apart in air. Find its capacitance, the charge when it is connected to 100 V, and the energy stored.', '$C = \\frac{\\varepsilon_0A}{d} = \\frac{8.85\\times10^{-12}\\times0.02}{1\\times10^{-3}}$ = <b>1.77 × 10⁻¹⁰ F</b> (177 pF).<br>$Q = CV = 1.77\\times10^{-10}\\times100$ = <b>1.77 × 10⁻⁸ C</b>.<br>$U = \\frac{1}{2}CV^2 = 0.5\\times1.77\\times10^{-10}\\times10^4$ = <b>8.85 × 10⁻⁷ J</b>.'],
          ['Capacitors of 2 µF, 3 µF and 6 µF are joined (a) in series and (b) in parallel. Find the effective capacitance each time. In series across 12 V, find the charge and the voltage on each.', '(a) $\\frac{1}{C_S} = \\frac{1}{2} + \\frac{1}{3} + \\frac{1}{6} = \\frac{3 + 2 + 1}{6} = 1$, so <b>C_S = 1 µF</b>.<br>(b) C_P = 2 + 3 + 6 = <b>11 µF</b>.<br>In series: Q = C_S V = 1 µF × 12 V = <b>12 µC</b> on each. V₁ = 12/2 = 6 V, V₂ = 12/3 = 4 V, V₃ = 12/6 = 2 V (total 12 V).'],
          ['A 10 pF capacitor is charged to 50 V and disconnected. A slab of εᵣ = 5 then fills the gap. Find the new capacitance, voltage and energy.', 'Q₀ = C₀V₀ = 10 pF × 50 V = 500 pC (unchanged). U₀ = ½ × 10 × 10⁻¹² × 50² = 1.25 × 10⁻⁸ J.<br>C = εᵣC₀ = <b>50 pF</b>; V = V₀/εᵣ = <b>10 V</b>; U = U₀/εᵣ = <b>2.5 × 10⁻⁹ J</b>.']
        ],
        rules: [['Series capacitors combine like parallel resistors, and parallel capacitors like series resistors.', 'Do not carry the resistor rules across unchanged.'], ['First ask: is the battery still connected?', 'Connected: V fixed. Disconnected: Q fixed. Everything else follows from this.']],
        hooks: [['Series: same Q; parallel: same V', 'Q is shared in series (same on each), V is shared in parallel (same on each).'], ['Half QV, never QV', 'The battery gives QV, but only half is stored: U = ½QV.']],
        mist: ['Using C = ε₀A/d with d in mm or A in cm² without converting to SI.', 'Saying capacitance depends on Q or V; it depends only on geometry and the medium.', 'Getting the dielectric cases mixed up: energy decreases with the battery removed, increases with it connected.'],
        board: 'Part IV regularly asks the capacitance of a parallel plate capacitor with energy stored, or the effect of a dielectric in both cases. Part III asks series and parallel derivations and combination numericals; Part I asks the energy, units and the effect of changing A or d.',
        ask: ['1 mark: effective capacitance of equal capacitors', '2 marks: energy stored in a charged capacitor (numerical)', '3 marks: derive the capacitance in series or parallel', '5 marks: parallel plate capacitance and energy stored', '5 marks: effect of a dielectric, battery connected and disconnected'],
        lab: 'capcalc'
      },
      {
        id: 'points', icon: '🌩️', name: 'Charge distribution, action at points and the Van de Graaff generator', sec: '1.9, 1.9.1 to 1.9.4',
        idea: '<p>On a charged conductor the charge is not spread evenly unless the conductor is a sphere. Join two charged spheres of radii r₁ and r₂ by a thin wire: they reach the same potential, so $\\frac{q_1}{r_1} = \\frac{q_2}{r_2}$, and this gives $\\sigma_1r_1 = \\sigma_2r_2$. The <b>surface charge density is inversely proportional to the radius</b>: it is largest where the surface is most sharply curved, at <b>points and edges</b>.</p><p><b>Action at points (corona discharge)</b>: at a sharp point the charge density, and so the field, is very large. It ionises the nearby air; ions of the same sign as the point are repelled and ions of the opposite sign are drawn to the point and neutralise its charge. The point seems to lose its charge into the air, often with a faint glow.</p><p>A <b>lightning arrester</b> uses this: a long, thick copper rod from the top of a building down to a copper plate buried deep in the ground, with sharp spikes at the top. A negatively charged cloud induces positive charge on the spikes, which is sprayed into the air and neutralises part of the cloud’s charge; if lightning still strikes, the charge goes harmlessly down the rod to the earth.</p><p>The <b>Van de Graaff generator</b> (designed by Robert Van de Graaff in 1929) builds up potentials of about 10⁷ V. <b>Principle</b>: electrostatic induction and action at points. A large hollow metal sphere sits on an insulating column; a belt of silk or rubber runs over a motor-driven pulley at the bottom and a pulley inside the sphere. A comb D at the bottom, held at a high positive potential, sprays positive charge onto the belt, which carries it up to comb E inside the sphere. By induction comb E becomes negative and the sphere’s outer surface positive; comb E sprays negative charge onto the belt and neutralises it. The positive charge keeps building on the sphere’s outer surface until leakage through the air balances the supply (the dielectric strength of air limits it); the leakage is reduced by enclosing the machine in a steel chamber filled with gas at high pressure. It is used to accelerate positive ions such as protons and deuterons for nuclear experiments.</p>',
        fig: FIG_VDG, cap: 'Van de Graaff generator: comb D sprays positive charge onto the moving belt; comb E collects it by induction, and the charge spreads over the outer surface of the hollow sphere.',
        f: [['$\\sigma_1r_1 = \\sigma_2r_2$', 'surface charge density on joined spheres: σ ∝ 1/r'], ['$\\frac{q_1}{r_1} = \\frac{q_2}{r_2}$', 'charges on two spheres at the same potential'], ['Action at points', 'large σ at a sharp point ionises the air and discharges it (corona discharge)'], ['Van de Graaff principle', 'electrostatic induction and action at points'], ['Potential reached', 'about 10⁷ V, limited by leakage through the air'], ['$V_{\\max} = E_{\\text{breakdown}}\\,R$', 'largest potential of a sphere of radius R in air']],
        der: [
          { h: 'Surface charge density is inversely proportional to the radius', steps: [
            'Two conducting spheres A and B of radii r₁ and r₂ (r₁ larger) carry charges and are joined by a thin conducting wire. Charge flows until both are at the same potential.',
            'Potentials: $V_A = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q_1}{r_1}$ and $V_B = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q_2}{r_2}$. Setting them equal: $\\frac{q_1}{r_1} = \\frac{q_2}{r_2}$.',
            'The surface charge densities are $\\sigma_1 = \\frac{q_1}{4\\pi r_1^2}$ and $\\sigma_2 = \\frac{q_2}{4\\pi r_2^2}$, so $q_1 = 4\\pi r_1^2\\sigma_1$ and $q_2 = 4\\pi r_2^2\\sigma_2$.',
            'Substituting: $\\frac{4\\pi r_1^2\\sigma_1}{r_1} = \\frac{4\\pi r_2^2\\sigma_2}{r_2}$, so $\\sigma_1r_1 = \\sigma_2r_2$.',
            'So σr is constant: σ ∝ 1/r. The smaller sphere (sharper curvature) has the larger charge density, which is why charge crowds at points.'
          ], res: '$\\sigma_1r_1 = \\sigma_2r_2$, that is $\\sigma \\propto \\frac{1}{r}$' }
        ],
        ex: [
          ['Two metal spheres of radii 2 cm and 6 cm are joined by a thin wire and share a total charge of 80 nC. Find the charge on each, the ratio of their surface charge densities and the common potential.', 'Same potential, so q ∝ r: q₁ : q₂ = 2 : 6 = 1 : 3. q₁ = 80 × ¼ = <b>20 nC</b>, q₂ = <b>60 nC</b>.<br>$\\frac{\\sigma_1}{\\sigma_2} = \\frac{r_2}{r_1} = \\frac{6}{2}$ = <b>3</b> (the smaller sphere has three times the density).<br>$V = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q_1}{r_1} = \\frac{9\\times10^{9}\\times20\\times10^{-9}}{0.02}$ = <b>9000 V</b>.'],
          ['The sphere of a Van de Graaff generator has a radius of 0.5 m and works in air (dielectric strength 3 × 10⁶ V m⁻¹). Find the highest potential and the charge on it.', '$V_{\\max} = E R = 3\\times10^{6}\\times0.5$ = <b>1.5 × 10⁶ V</b>.<br>$Q = \\frac{VR}{9\\times10^{9}} = \\frac{1.5\\times10^{6}\\times0.5}{9\\times10^{9}}$ = <b>8.33 × 10⁻⁵ C</b>.']
        ],
        rules: [['Sharper surface, more charge per area.', 'σ ∝ 1/r holds for joined spheres; it is the reason for corona discharge at points.'], ['The charge goes to the outer surface of the sphere.', 'That is why comb E is inside the hollow sphere: charge given inside passes at once to the outside.']],
        hooks: [['Small and sharp holds the crowd', 'Small radius, large σ.'], ['D down, E up', 'Comb D at the bottom puts charge on; comb E at the top takes it off.']],
        mist: ['Saying the bigger sphere has the bigger charge density; it has the bigger charge but the smaller density.', 'Placing the collecting comb outside the sphere.', 'Saying the potential of a Van de Graaff can rise without limit; leakage through the air limits it.'],
        board: 'The Van de Graaff generator (principle, construction, working, uses, limitation) is a standard 5-mark answer with a labelled diagram. Part II/III asks about action at points, the lightning arrester or why charge density is higher at sharp points.',
        ask: ['1 mark: principle of the Van de Graaff generator', '2 marks: what is corona discharge?', '3 marks: working of a lightning arrester', '5 marks: Van de Graaff generator with diagram'],
        lab: 'vdg'
      }
    ],
    sheet: [
      { h: 'Formulas', head: ['Quantity', 'Formula', 'Note'], rows: [
        ['Quantisation', '$q = ne$', 'n an integer'],
        ['Coulomb’s law', '$F = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q_1q_2}{r^2}$', 'in a medium divide by εᵣ'],
        ['Field of a point charge', '$E = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q}{r^2}$', 'F = qE'],
        ['Dipole moment', '$p = 2qa$', 'from −q to +q'],
        ['Dipole field', '$E_{\\text{ax}} = \\frac{1}{4\\pi\\varepsilon_0}\\frac{2p}{r^3},\\; E_{\\text{eq}} = \\frac{1}{4\\pi\\varepsilon_0}\\frac{p}{r^3}$', 'r ≫ a'],
        ['Torque on a dipole', '$\\tau = pE\\sin\\theta$', '$\\vec{\\tau} = \\vec{p}\\times\\vec{E}$'],
        ['Potential', '$V = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q}{r},\\; V_{\\text{dip}} = \\frac{1}{4\\pi\\varepsilon_0}\\frac{p\\cos\\theta}{r^2}$', 'scalar'],
        ['Field from potential', '$E = -\\frac{dV}{dx}$', 'E points to lower V'],
        ['Potential energy', '$U = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q_1q_2}{r},\\; U_{\\text{dip}} = -pE\\cos\\theta$', 'U = 0 at θ = 90°'],
        ['Flux and Gauss law', '$\\Phi_E = EA\\cos\\theta,\\; \\oint\\vec{E}\\cdot d\\vec{A} = \\frac{Q_{\\text{encl}}}{\\varepsilon_0}$', 'outward normal'],
        ['Gauss law results', '$\\frac{\\lambda}{2\\pi\\varepsilon_0 r},\\; \\frac{\\sigma}{2\\varepsilon_0},\\; \\frac{\\sigma}{\\varepsilon_0},\\; \\frac{1}{4\\pi\\varepsilon_0}\\frac{Q}{r^2}$', 'wire, sheet, two sheets, shell (outside)'],
        ['Capacitance', '$C = \\frac{Q}{V},\\; C = \\frac{\\varepsilon_0A}{d}$', 'with dielectric εᵣC₀'],
        ['Energy in a capacitor', '$U = \\frac{Q^2}{2C} = \\frac{1}{2}CV^2,\\; u = \\frac{1}{2}\\varepsilon_0E^2$', 'u in J m⁻³'],
        ['Combinations', '$\\frac{1}{C_S} = \\sum\\frac{1}{C_i},\\; C_P = \\sum C_i$', 'series same Q; parallel same V'],
        ['Joined spheres', '$\\sigma_1r_1 = \\sigma_2r_2$', 'σ ∝ 1/r']] },
      { h: 'Units and dimensions', head: ['Quantity', 'SI unit', 'Dimensions'], rows: [
        ['Charge', 'coulomb (C)', '[AT]'], ['Electric field', 'N C⁻¹ or V m⁻¹', '[MLT⁻³A⁻¹]'], ['Potential', 'volt (V) = J C⁻¹', '[ML²T⁻³A⁻¹]'],
        ['Dipole moment', 'C m', '[LTA]'], ['Electric flux', 'N m² C⁻¹', '[ML³T⁻³A⁻¹]'], ['Permittivity ε₀', 'C² N⁻¹ m⁻²', '[M⁻¹L⁻³T⁴A²]'],
        ['Capacitance', 'farad (F) = C V⁻¹', '[M⁻¹L⁻²T⁴A²]'], ['Surface charge density', 'C m⁻²', '[L⁻²TA]'], ['Linear charge density', 'C m⁻¹', '[L⁻¹TA]'], ['Energy density', 'J m⁻³', '[ML⁻¹T⁻²]']] },
      { h: 'Constants and values', rows: [
        ['Charge of an electron', '−e, e = 1.6 × 10⁻¹⁹ C'], ['1/4πε₀', '9 × 10⁹ N m² C⁻²'], ['ε₀', '8.85 × 10⁻¹² C² N⁻¹ m⁻²'], ['1/2πε₀', '18 × 10⁹ N m² C⁻²'],
        ['Mass of an electron', '9.1 × 10⁻³¹ kg'], ['εᵣ of vacuum or air', '1 (water about 80)'], ['Dielectric strength of air', '3 × 10⁶ V m⁻¹'], ['Van de Graaff potential', 'about 10⁷ V']] },
      { h: 'Definitions', rows: [
        ['Electric field', 'force on a unit positive test charge at that point'],
        ['Electric dipole moment', 'product of either charge and the distance between them; direction from −q to +q'],
        ['Electric potential', 'work done to bring a unit positive charge from infinity to the point, without acceleration'],
        ['Equipotential surface', 'surface on which every point has the same potential'],
        ['Electrostatic potential energy', 'work done to assemble the charges from infinity'],
        ['Electric flux', 'number of field lines crossing an area: Φ = E·A'],
        ['Capacitance', 'ratio of the charge on either conductor to the potential difference between them'],
        ['Dielectric strength', 'largest field a dielectric can stand without breakdown'],
        ['Polarisation', 'dipole moment per unit volume of a dielectric']] },
      { h: 'Laws and principles', rows: [
        ['Conservation of charge', 'total charge of an isolated system stays constant'],
        ['Coulomb’s law', 'force ∝ product of the charges, ∝ 1/r², along the line joining them'],
        ['Superposition', 'total force (or field) is the vector sum of those due to each charge alone'],
        ['Gauss law', 'flux through a closed surface = charge enclosed ÷ ε₀'],
        ['Electrostatic shielding', 'field inside a cavity of a conductor is zero'],
        ['Action at points', 'charge density is largest at sharp points, which discharge into the air']] }
    ],
    labs: [
      {
        id: 'forcecalc', icon: '🧮', title: 'Coulomb’s law and electric field calculator', desc: 'New numbers every time: the force between two charges in air or a medium, electrons in a charge, the field of a point charge, an electron’s acceleration and the null point of two charges.', type: 'calc',
        gens: [
          { name: 'Coulomb force', gen: function (R) { var q1 = R.int(1, 9), q2 = R.int(1, 9), r = R.pick([10, 15, 20, 25, 30, 40, 50]), m = R.pick([['air', 1], ['air', 1], ['a medium of relative permittivity 2', 2], ['a medium of relative permittivity 4', 4], ['a medium of relative permittivity 5', 5]]), sg = R.int(0, 1),
              F = K * q1 * 1e-6 * q2 * 1e-6 / Math.pow(r / 100, 2) / m[1], ans = F * 1000;
            return { q: 'Charges of <b>+' + q1 + ' µC</b> and <b>' + (sg ? '−' : '+') + q2 + ' µC</b> are <b>' + r + ' cm</b> apart in ' + m[0] + '. Find the size of the force between them in millinewton (mN).', ans: ans, unit: 'mN', dp: 2,
              steps: '$F = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q_1q_2}{\\varepsilon_r r^2}$<br>F = 9 × 10⁹ × ' + q1 + ' × 10⁻⁶ × ' + q2 + ' × 10⁻⁶ / (' + m[1] + ' × ' + fm(r / 100, 2) + '²) = ' + sci(F, 3) + ' N = <b>' + fm(ans, 2) + ' mN</b>, ' + (sg ? 'attractive' : 'repulsive') + '.' }; } },
          { name: 'Number of electrons', gen: function (R) { var q = R.pick([1, 2, 4, 8, 16, 20, 32, 40, 64, 80, 100, 160, 320]), n = q * 1e-9 / E_CH, ans = n / 1e9;
            return { q: 'A body has a charge of <b>−' + q + ' nC</b>. How many extra electrons does it carry? (e = 1.6 × 10⁻¹⁹ C) Give the answer as a number times 10⁹.', ans: ans, unit: '× 10⁹ electrons', dp: 2,
              steps: '$n = \\frac{q}{e}$ = ' + q + ' × 10⁻⁹ / (1.6 × 10⁻¹⁹) = ' + sci(n, 4) + ' = <b>' + fm(ans, 2) + ' × 10⁹ electrons</b>.' }; } },
          { name: 'Field of a point charge', gen: function (R) { var q = R.pick([2, 4, 5, 8, 10, 15, 20]), r = R.pick([5, 10, 15, 20, 25, 30]), E = K * q * 1e-9 / Math.pow(r / 100, 2), ans = E / 1000;
            return { q: 'Find the electric field at a distance of <b>' + r + ' cm</b> from a point charge of <b>' + q + ' nC</b> in air. Give it in kN C⁻¹.', ans: ans, unit: 'kN C⁻¹', dp: 3,
              steps: '$E = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q}{r^2}$<br>E = 9 × 10⁹ × ' + q + ' × 10⁻⁹ / (' + fm(r / 100, 2) + ')² = ' + fm(E, 1) + ' N C⁻¹ = <b>' + fm(ans, 3) + ' kN C⁻¹</b>, away from the charge.' }; } },
          { name: 'Electron in a field', gen: function (R) { var E = R.pick([1, 2, 3, 5, 8, 10, 20, 25, 40, 50]), a = E_CH * E * 1e3 / M_E, ans = a / 1e14;
            return { q: 'An electron is in a uniform field of <b>' + E + ' kN C⁻¹</b>. Find the size of its acceleration (e = 1.6 × 10⁻¹⁹ C, mₑ = 9.1 × 10⁻³¹ kg). Give it as a number times 10¹⁴ m s⁻².', ans: ans, unit: '× 10¹⁴ m s⁻²', dp: 2,
              steps: '$a = \\frac{eE}{m}$ = 1.6 × 10⁻¹⁹ × ' + E + ' × 10³ / (9.1 × 10⁻³¹) = ' + sci(a, 3) + ' m s⁻² = <b>' + fm(ans, 2) + ' × 10¹⁴ m s⁻²</b>, opposite to the field.' }; } },
          { name: 'Null point of two charges', gen: function (R) { var k = R.pick([2, 3, 4]), q = R.pick([1, 2, 3, 5]), d = R.pick([6, 9, 12, 15, 18, 24, 30, 36]), x = d / (1 + k);
            return { q: 'Charges of <b>+' + q + ' µC</b> and <b>+' + (q * k * k) + ' µC</b> are <b>' + d + ' cm</b> apart. How far from the smaller charge is the electric field zero?', ans: x, unit: 'cm', dp: 2,
              steps: 'The null point lies between them, x from the smaller charge: $\\frac{kq_1}{x^2} = \\frac{kq_2}{(d-x)^2}$.<br>So $\\frac{d - x}{x} = \\sqrt{\\frac{q_2}{q_1}}$ = √' + (k * k) + ' = ' + k + ', giving x = d/(1 + ' + k + ') = ' + d + '/' + (1 + k) + ' = <b>' + fm(x, 2) + ' cm</b>.' }; } }
        ]
      },
      {
        id: 'dipcalc', icon: '🧷', title: 'Dipole, potential and Gauss law calculator', desc: 'Fresh numbers each time: dipole fields on the axis and the equator, torque and work on a dipole, the potential of a point charge, flux from Gauss law and the field of a charged wire.', type: 'calc',
        gens: [
          { name: 'Dipole: axial field', gen: function (R) { var q = R.pick([1, 2, 4, 5, 8, 10]), s = R.pick([2, 4, 5, 6, 10]), r = R.pick([10, 20, 25, 30, 40]), p = q * 1e-9 * s * 1e-3, E = 2 * K * p / Math.pow(r / 100, 3);
            return { q: 'Charges of <b>±' + q + ' nC</b> are <b>' + s + ' mm</b> apart. Find the electric field on the axial line at <b>' + r + ' cm</b> from the centre (r ≫ a).', ans: E, unit: 'N C⁻¹', dp: 3, tol: 0.02,
              steps: '$p = q(2a)$ = ' + q + ' × 10⁻⁹ × ' + s + ' × 10⁻³ = ' + sci(p, 2) + ' C m.<br>$E = \\frac{1}{4\\pi\\varepsilon_0}\\frac{2p}{r^3}$ = 9 × 10⁹ × 2 × ' + sci(p, 2) + ' / (' + fm(r / 100, 2) + ')³ = <b>' + fm(E, 3) + ' N C⁻¹</b>, along p.' }; } },
          { name: 'Dipole: equatorial field', gen: function (R) { var p = R.pick([1, 2, 3, 4, 5, 6, 8]), r = R.pick([5, 10, 15, 20, 30]), E = K * p * 1e-12 / Math.pow(r / 100, 3);
            return { q: 'A dipole has a moment of <b>' + p + ' × 10⁻¹² C m</b>. Find the field on its equatorial line at <b>' + r + ' cm</b> from its centre (r ≫ a).', ans: E, unit: 'N C⁻¹', dp: 3,
              steps: '$E = \\frac{1}{4\\pi\\varepsilon_0}\\frac{p}{r^3}$ = 9 × 10⁹ × ' + p + ' × 10⁻¹² / (' + fm(r / 100, 2) + ')³ = <b>' + fm(E, 3) + ' N C⁻¹</b>, opposite to p.' }; } },
          { name: 'Torque on a dipole', gen: function (R) { var p = R.pick([2, 4, 5, 6, 8]), E = R.pick([1, 2, 3, 5]), th = R.pick([30, 45, 60, 90, 120, 150]), t = p * E * Math.sin(th * Math.PI / 180);
            return { q: 'A dipole of moment <b>' + p + ' × 10⁻⁹ C m</b> is at <b>' + th + '°</b> to a uniform field of <b>' + E + ' × 10⁴ N C⁻¹</b>. Find the torque on it, as a number times 10⁻⁵ N m.', ans: t, unit: '× 10⁻⁵ N m', dp: 3,
              steps: '$\\tau = pE\\sin\\theta$ = ' + p + ' × 10⁻⁹ × ' + E + ' × 10⁴ × sin ' + th + '° = ' + (p * E) + ' × 10⁻⁵ × ' + fm(Math.sin(th * Math.PI / 180), 4) + ' = <b>' + fm(t, 3) + ' × 10⁻⁵ N m</b>.' }; } },
          { name: 'Work to rotate a dipole', gen: function (R) { var p = R.pick([2, 3, 4, 5, 6]), E = R.pick([1, 2, 4, 5]), th = R.pick([60, 90, 120, 180]), w = p * E * (1 - Math.cos(th * Math.PI / 180));
            return { q: 'A dipole of moment <b>' + p + ' × 10⁻⁹ C m</b> lies along a uniform field of <b>' + E + ' × 10⁵ N C⁻¹</b>. Find the work needed to turn it through <b>' + th + '°</b>, as a number times 10⁻⁴ J.', ans: w, unit: '× 10⁻⁴ J', dp: 3,
              steps: '$W = pE(\\cos\\theta_1 - \\cos\\theta_2)$ with θ₁ = 0°, θ₂ = ' + th + '°.<br>pE = ' + p + ' × 10⁻⁹ × ' + E + ' × 10⁵ = ' + (p * E) + ' × 10⁻⁴ J.<br>W = ' + (p * E) + ' × 10⁻⁴ × (1 − (' + fm(Math.cos(th * Math.PI / 180), 2) + ')) = <b>' + fm(w, 3) + ' × 10⁻⁴ J</b>.' }; } },
          { name: 'Potential of a point charge', gen: function (R) { var q = R.pick([-10, -6, -4, -2, 1, 2, 3, 5, 8, 12]), r = R.pick([5, 10, 15, 20, 30, 45, 60]), V = K * q * 1e-9 / (r / 100);
            return { q: 'Find the electric potential at <b>' + r + ' cm</b> from a point charge of <b>' + (q < 0 ? '−' : '+') + Math.abs(q) + ' nC</b>. Keep the sign.', ans: V, unit: 'V', dp: 1,
              steps: '$V = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q}{r}$ = 9 × 10⁹ × (' + fm(q, 0) + ' × 10⁻⁹) / ' + fm(r / 100, 2) + ' = <b>' + fm(V, 1) + ' V</b>.' }; } },
          { name: 'Flux by Gauss law', gen: function (R) { var q = R.pick([1, 2, 3, 4.5, 5, 8, 8.85, 10, 17.7]), f = R.int(0, 1), phi = q * 1e-9 / EPS, ans = f ? phi / 6 : phi;
            return { q: 'A charge of <b>' + q + ' nC</b> is at the centre of a cube. Find the electric flux through ' + (f ? '<b>one face</b> of the cube' : 'the <b>whole surface</b> of the cube') + '.', ans: ans, unit: 'N m² C⁻¹', dp: 1,
              steps: '$\\Phi_E = \\frac{q}{\\varepsilon_0}$ = ' + q + ' × 10⁻⁹ / (8.85 × 10⁻¹²) = ' + fm(phi, 1) + ' N m² C⁻¹' + (f ? '.<br>One face gets one sixth: ' + fm(phi, 1) + '/6 = <b>' + fm(ans, 1) + ' N m² C⁻¹</b>.' : ' = <b>' + fm(ans, 1) + ' N m² C⁻¹</b>.') }; } },
          { name: 'Field of a charged wire', gen: function (R) { var l = R.pick([1, 2, 3, 4, 5]), r = R.pick([5, 10, 20, 25, 50]), E = 2 * K * l * 1e-6 / (r / 100), ans = E / 1000;
            return { q: 'A long straight wire carries <b>' + l + ' µC m⁻¹</b>. Find the field at <b>' + r + ' cm</b> from it, in kN C⁻¹.', ans: ans, unit: 'kN C⁻¹', dp: 1,
              steps: '$E = \\frac{\\lambda}{2\\pi\\varepsilon_0 r}$, with $\\frac{1}{2\\pi\\varepsilon_0}$ = 18 × 10⁹.<br>E = 18 × 10⁹ × ' + l + ' × 10⁻⁶ / ' + fm(r / 100, 2) + ' = ' + sci(E, 3) + ' N C⁻¹ = <b>' + fm(ans, 1) + ' kN C⁻¹</b>.' }; } }
        ]
      },
      {
        id: 'capcalc', icon: '🔋', title: 'Capacitor calculator', desc: 'New numbers every time: parallel plate capacitance, charge and energy, series and parallel combinations, a dielectric slipped in with and without the battery, and two spheres joined by a wire.', type: 'calc',
        gens: [
          { name: 'Parallel plate capacitance', gen: function (R) { var A = R.pick([50, 100, 150, 200, 400]), d = R.pick([0.5, 1, 2, 5]), er = R.pick([1, 1, 2, 4, 5, 6]), C = er * EPS * A * 1e-4 / (d * 1e-3), ans = C * 1e12;
            return { q: 'A parallel plate capacitor has plates of area <b>' + A + ' cm²</b>, <b>' + d + ' mm</b> apart, ' + (er === 1 ? 'in air' : 'filled with a dielectric of εᵣ = <b>' + er + '</b>') + '. Find its capacitance in picofarad.', ans: ans, unit: 'pF', dp: 2,
              steps: 'A = ' + A + ' × 10⁻⁴ m², d = ' + d + ' × 10⁻³ m.<br>$C = \\frac{\\varepsilon_r\\varepsilon_0A}{d}$ = ' + er + ' × 8.85 × 10⁻¹² × ' + A + ' × 10⁻⁴ / (' + d + ' × 10⁻³) = ' + sci(C, 3) + ' F = <b>' + fm(ans, 2) + ' pF</b>.' }; } },
          { name: 'Charge and energy', gen: function (R) { var C = R.pick([1, 2, 4, 5, 10, 20]), V = R.pick([5, 10, 12, 20, 50, 100, 200]), k = R.int(0, 1), Q = C * V, U = 0.5 * C * 1e-6 * V * V;
            if (k === 0) return { q: 'A <b>' + C + ' µF</b> capacitor is connected to a <b>' + V + ' V</b> supply. Find the charge on it.', ans: Q, unit: 'µC', dp: 1, steps: '$Q = CV$ = ' + C + ' µF × ' + V + ' V = <b>' + Q + ' µC</b>.' };
            return { q: 'A <b>' + C + ' µF</b> capacitor is charged to <b>' + V + ' V</b>. Find the energy stored in millijoule.', ans: U * 1000, unit: 'mJ', dp: 3, steps: '$U = \\frac{1}{2}CV^2$ = 0.5 × ' + C + ' × 10⁻⁶ × ' + V + '² = ' + sci(U, 3) + ' J = <b>' + fm(U * 1000, 3) + ' mJ</b>.' }; } },
          { name: 'Series and parallel', gen: function (R) { var set = R.pick([[2, 3, 6], [3, 6], [4, 12], [6, 12], [10, 15], [2, 4, 4], [6, 6, 6], [12, 6, 4], [20, 30], [5, 20]]), k = R.int(0, 1), inv = set.reduce(function (s, c) { return s + 1 / c; }, 0), Cs = 1 / inv, Cp = set.reduce(function (s, c) { return s + c; }, 0);
            if (k === 0) return { q: 'Capacitors of <b>' + set.join(' µF, ') + ' µF</b> are joined in <b>series</b>. Find the effective capacitance.', ans: Cs, unit: 'µF', dp: 3, steps: '$\\frac{1}{C_S} = \\sum\\frac{1}{C_i}$ = ' + set.map(function (c) { return '1/' + c; }).join(' + ') + ' = ' + fm(inv, 4) + '.<br>C_S = 1/' + fm(inv, 4) + ' = <b>' + fm(Cs, 3) + ' µF</b>, less than the smallest.' };
            return { q: 'Capacitors of <b>' + set.join(' µF, ') + ' µF</b> are joined in <b>parallel</b>. Find the effective capacitance.', ans: Cp, unit: 'µF', dp: 2, steps: '$C_P = \\sum C_i$ = ' + set.join(' + ') + ' = <b>' + Cp + ' µF</b>.' }; } },
          { name: 'Dielectric slipped in', gen: function (R) { var C0 = R.pick([5, 10, 20, 25, 50]), V0 = R.pick([10, 20, 50, 100, 200]), er = R.pick([2, 3, 4, 5, 6]), k = R.int(0, 3), Q0 = C0 * V0, U0 = 0.5 * C0 * V0 * V0 / 1000;
            var head = 'A <b>' + C0 + ' pF</b> capacitor is charged by a <b>' + V0 + ' V</b> battery. A slab of εᵣ = <b>' + er + '</b> then fills the gap ';
            if (k === 0) return { q: head + 'after the battery is <b>disconnected</b>. Find the new potential difference.', ans: V0 / er, unit: 'V', dp: 2, steps: 'Q is fixed, C becomes εᵣC₀, so $V = \\frac{V_0}{\\varepsilon_r}$ = ' + V0 + '/' + er + ' = <b>' + fm(V0 / er, 2) + ' V</b>.' };
            if (k === 1) return { q: head + 'after the battery is <b>disconnected</b>. Find the new energy stored in nanojoule.', ans: U0 / er, unit: 'nJ', dp: 3, steps: '$U_0 = \\frac{1}{2}C_0V_0^2$ = 0.5 × ' + C0 + ' × 10⁻¹² × ' + V0 + '² = ' + fm(U0, 3) + ' nJ.<br>Q fixed: $U = \\frac{U_0}{\\varepsilon_r}$ = ' + fm(U0, 3) + '/' + er + ' = <b>' + fm(U0 / er, 3) + ' nJ</b>.' };
            if (k === 2) return { q: head + 'while the battery stays <b>connected</b>. Find the new charge in nanocoulomb.', ans: er * Q0 / 1000, unit: 'nC', dp: 3, steps: 'Q₀ = C₀V₀ = ' + C0 + ' pF × ' + V0 + ' V = ' + Q0 + ' pC = ' + fm(Q0 / 1000, 3) + ' nC.<br>V fixed: $Q = \\varepsilon_rQ_0$ = ' + er + ' × ' + fm(Q0 / 1000, 3) + ' = <b>' + fm(er * Q0 / 1000, 3) + ' nC</b>.' };
            return { q: head + 'while the battery stays <b>connected</b>. Find the new energy stored in nanojoule.', ans: er * U0, unit: 'nJ', dp: 3, steps: '$U_0 = \\frac{1}{2}C_0V_0^2$ = 0.5 × ' + C0 + ' × 10⁻¹² × ' + V0 + '² = ' + fm(U0, 3) + ' nJ.<br>V fixed: $U = \\varepsilon_rU_0$ = ' + er + ' × ' + fm(U0, 3) + ' = <b>' + fm(er * U0, 3) + ' nJ</b>.' }; } },
          { name: 'Spheres joined by a wire', gen: function (R) { var r1 = R.pick([1, 2, 3, 4, 5]), m = R.pick([2, 3, 4, 5]), r2 = r1 * m, Q = R.pick([30, 60, 90, 120, 150, 180]), q1 = Q * r1 / (r1 + r2), V = K * q1 * 1e-9 / (r1 / 100);
            return { q: 'Two metal spheres of radii <b>' + r1 + ' cm</b> and <b>' + r2 + ' cm</b> are joined by a thin wire and share a total charge of <b>' + Q + ' nC</b>. Find their common potential in volt.', ans: V, unit: 'V', dp: 1,
              steps: 'Same potential, so q ∝ r: $q_1 = Q\\frac{r_1}{r_1 + r_2}$ = ' + Q + ' × ' + r1 + '/' + (r1 + r2) + ' = ' + fm(q1, 3) + ' nC.<br>$V = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q_1}{r_1}$ = 9 × 10⁹ × ' + fm(q1, 3) + ' × 10⁻⁹ / ' + fm(r1 / 100, 2) + ' = <b>' + fm(V, 1) + ' V</b>.' }; } }
        ]
      },
      {
        id: 'shell', icon: '🌐', title: 'Charged shell: field and potential against distance', desc: 'Move the sliders to change the charge and radius of a spherical shell and the point where you measure. Watch E jump at the surface and V stay constant inside.', type: 'custom',
        html: function (S) {
          if (S.Q == null) S.Q = 10;
          if (S.R == null) S.R = 15;
          if (S.r == null) S.r = 30;
          var row = function (k, lab, mn, mx, v, u) { return '<label class="oc-mono" style="font-size:12px;display:flex;flex-wrap:wrap;gap:6px 10px;align-items:center;margin:6px 0">' + lab + ' <input type="range" data-k="' + k + '" min="' + mn + '" max="' + mx + '" step="1" value="' + v + '" style="flex:1;max-width:320px;min-width:140px"><b data-show="' + k + '">' + v + '</b> ' + u + '</label>'; };
          return row('Q', 'Charge on the shell Q', 1, 20, S.Q, 'nC') + row('R', 'Radius of the shell R', 5, 30, S.R, 'cm') + row('r', 'Distance of the point r', 1, 60, S.r, 'cm') +
            '<p class="oc-small" style="margin:8px 0 4px">Electric field E (kN C⁻¹) against r (cm)</p><canvas id="shE" style="width:100%;height:220px;display:block"></canvas>' +
            '<p class="oc-small" style="margin:12px 0 4px">Potential V (kV) against r (cm)</p><canvas id="shV" style="width:100%;height:220px;display:block"></canvas><div id="shout" class="oc-out" style="margin-top:10px"></div>';
        },
        update: function (S, api) {
          var Q = +S.Q || 10, R = +S.R || 15, r = +S.r || 30;
          var Ef = function (x) { return x < R ? 0 : 90 * Q / (x * x); }, Vf = function (x) { return 0.9 * Q / Math.max(x, R); };
          var Es = 90 * Q / (R * R), Vs = 0.9 * Q / R;
          api.plot('shE', { x: [0, 60], y: [0, Es * 1.2], fns: [{ f: function (x) { return x < R ? NaN : 90 * Q / (x * x); }, col: '#FF6B0A' }], segs: [{ x1: 0, y1: 0, x2: R, y2: 0, col: '#FF6B0A', w: 2.4 }, { x1: R, y1: 0, x2: R, y2: Es, col: '#5A6278', dash: [4, 3] }], pts: [{ x: r, y: Ef(r), col: '#0E3A8A', label: 'E = ' + api.num(Ef(r), 3) + ' kN/C' }] });
          api.plot('shV', { x: [0, 60], y: [0, Vs * 1.2], fns: [{ f: Vf, col: '#0E3A8A' }], segs: [{ x1: R, y1: 0, x2: R, y2: Vs, col: '#5A6278', dash: [4, 3] }], pts: [{ x: r, y: Vf(r), col: '#FF6B0A', label: 'V = ' + api.num(Vf(r), 3) + ' kV' }] });
          var o = api.$('#shout'); if (!o) return;
          var inside = r < R;
          o.innerHTML = '<div class="oc-scroll"><table class="oc-tbl">' +
            '<tr><td><b style="color:var(--navy)">Where is the point?</b></td><td>' + (inside ? 'inside the shell (r less than R)' : r === R ? 'on the surface' : 'outside the shell') + '</td></tr>' +
            '<tr><td><b style="color:var(--navy)">Field E</b></td><td>' + (inside ? '0: a Gaussian sphere of radius r encloses no charge' : 'kQ/r² = 9 × 10⁹ × ' + Q + ' × 10⁻⁹ / (' + api.num(r / 100, 2) + ')² = ' + api.num(Ef(r) * 1000, 1) + ' N C⁻¹') + '</td></tr>' +
            '<tr><td><b style="color:var(--navy)">Potential V</b></td><td>' + (inside ? 'kQ/R = ' + api.num(Vf(r) * 1000, 1) + ' V, the same as on the surface at every inside point' : 'kQ/r = ' + api.num(Vf(r) * 1000, 1) + ' V') + '</td></tr>' +
            '<tr><td><b style="color:var(--navy)">Largest field</b></td><td>at the surface: ' + api.num(Es * 1000, 1) + ' N C⁻¹</td></tr></table></div>' +
            '<p class="oc-small" style="margin-top:8px">Inside, E = 0 and V is constant, which fits E = −dV/dr: a flat V graph means no field. Outside, the shell behaves like a point charge Q at its centre.</p>';
        }
      },
      {
        id: 'dielsort', icon: '🧱', title: 'Dielectric in a capacitor: battery on or off?', desc: 'A slab of relative permittivity εᵣ fills a charged capacitor. Sort each result to the case it belongs to.', type: 'sort',
        cats: ['Battery disconnected (Q fixed)', 'Battery connected (V fixed)', 'True in both cases'],
        items: [
          ['The charge on the plates stays Q₀', 0, 'With the battery removed, the charge has nowhere to go.'],
          ['The potential difference falls to V₀/εᵣ', 0, 'Q is fixed and C rises εᵣ times, so V = Q/C falls εᵣ times.'],
          ['The field between the plates falls to E₀/εᵣ', 0, 'The induced field of the dielectric opposes the applied field.'],
          ['The energy stored falls to U₀/εᵣ', 0, 'U = Q²/2C with Q fixed and C larger.'],
          ['The charge on the plates rises to εᵣQ₀', 1, 'The battery keeps V fixed and supplies extra charge as C rises.'],
          ['The potential difference stays V₀', 1, 'The battery holds it at its own voltage.'],
          ['The field between the plates stays V₀/d', 1, 'V and d are both unchanged.'],
          ['The energy stored rises to εᵣU₀', 1, 'U = ½CV² with V fixed and C larger.'],
          ['The capacitance becomes εᵣC₀', 2, 'Capacitance depends only on the plates and the medium: C = εᵣε₀A/d.'],
          ['The dielectric becomes polarised', 2, 'Any field polarises the dielectric, whether or not the battery is there.']
        ]
      },
      {
        id: 'vdg', icon: '⚙️', title: 'How a Van de Graaff generator builds its charge', desc: 'Put the stages of the Van de Graaff generator in order, from switching on to the highest potential.', type: 'order',
        items: [
          'The motor turns the lower pulley C and the belt runs over pulleys C and B.',
          'Comb D is kept at a high positive potential (about 10⁴ V); action at points ionises the air near its teeth.',
          'Positive charge is sprayed onto the moving belt, and the negative ions go to comb D and are neutralised.',
          'The belt carries the positive charge up into the hollow sphere, to comb E.',
          'By induction comb E becomes negative and the outer surface of the sphere becomes positive.',
          'Comb E sprays negative charge onto the belt and neutralises it, so the belt goes down uncharged.',
          'Positive charge keeps building on the outer surface; the potential rises towards 10⁷ V until leakage through the air balances the supply.'
        ],
        done: 'That is the Van de Graaff cycle: comb D charges the belt by action at points, comb E takes the charge off by induction, and the charge settles on the outer surface of the sphere.'
      }
    ],
    quiz: [
      { t: 'MCQ', q: 'The force between two point charges in air is F. If they are placed in a medium of relative permittivity 4 at the same distance, the force becomes', o: ['4F', 'F/4', 'F/2', '16F'], a: 1, why: 'In a medium ε₀ is replaced by εᵣε₀, so the force is divided by εᵣ = 4.', topic: 'charge' },
      { t: 'MCQ', q: 'If the distance between two point charges is halved, the force between them becomes', o: ['half', 'double', 'four times', 'one fourth'], a: 2, why: 'F ∝ 1/r². Halving r multiplies F by 2² = 4.', topic: 'charge' },
      { t: 'MCQ', q: 'The fact that the charge on any body is a whole-number multiple of e is called', o: ['quantisation of charge', 'conservation of charge', 'superposition', 'electrostatic induction'], a: 0, why: 'q = ne with n an integer is the quantisation of charge.', topic: 'charge' },
      { t: 'MCQ', q: 'Which of these is a correct SI unit of electric field?', o: ['N C', 'C N⁻¹', 'J C', 'V m⁻¹'], a: 3, why: 'E = F/q gives N C⁻¹, and E = −dV/dx gives V m⁻¹; the two are the same unit.', topic: 'field' },
      { t: 'MCQ', q: 'Two electric field lines never intersect because', o: ['field lines are always curved', 'at the crossing point the field would have two directions', 'field lines start only on positive charges', 'the field is zero where they meet'], a: 1, why: 'The tangent to a line gives the direction of E; a crossing would give two directions of E at one point, which is impossible.', topic: 'field' },
      { t: 'MCQ', q: 'The direction of the electric dipole moment is', o: ['from +q to −q', 'perpendicular to the dipole axis', 'from −q to +q', 'along the equatorial line'], a: 2, why: 'By definition p points from the negative charge to the positive charge.', topic: 'dipole' },
      { t: 'MCQ', q: 'At the same large distance r from a short dipole, the ratio of the field on the axial line to that on the equatorial line is', o: ['2 : 1', '1 : 2', '1 : 1', '4 : 1'], a: 0, why: 'E_axial = 2p/(4πε₀r³) and E_eq = p/(4πε₀r³), so the ratio is 2 : 1.', topic: 'dipole' },
      { t: 'MCQ', q: 'The torque on a dipole in a uniform electric field is greatest when the angle between p and E is', o: ['0°', '180°', '45°', '90°'], a: 3, why: 'τ = pE sin θ is largest when sin θ = 1, at θ = 90°.', topic: 'dipole' },
      { t: 'MCQ', q: 'An electric dipole placed in a uniform electric field experiences', o: ['a net force but no torque', 'a torque but no net force', 'both a net force and a torque', 'neither a force nor a torque in any position'], a: 1, why: 'The forces qE and −qE cancel, but they act at different points and form a couple.', topic: 'dipole' },
      { t: 'MCQ', q: 'The electric potential at a point on the equatorial line of a dipole is', o: ['maximum', '$\\frac{1}{4\\pi\\varepsilon_0}\\frac{2p}{r^2}$', 'zero', '$\\frac{1}{4\\pi\\varepsilon_0}\\frac{p}{r}$'], a: 2, why: 'V = p cos θ/(4πε₀r²) and θ = 90° on the equatorial line, so V = 0 (the two charges are equally far away).', topic: 'potential' },
      { t: 'MCQ', q: 'The work done in moving a charge of 3 µC between two points on the same equipotential surface is', o: ['zero', '3 J', 'positive, depending on the distance', 'negative'], a: 0, why: 'W = q(V_B − V_A), and V_B = V_A on an equipotential surface.', topic: 'potential' },
      { t: 'MCQ', q: 'The potential of an electric dipole at a large distance r varies as', o: ['1/r', '1/r³', 'r', '1/r²'], a: 3, why: 'V = p cos θ/(4πε₀r²): the dipole potential falls as 1/r², faster than the 1/r of a single charge.', topic: 'potential' },
      { t: 'MCQ', q: 'The potential energy of a dipole in a uniform field is least when the angle between p and E is', o: ['90°', '0°', '180°', '45°'], a: 1, why: 'U = −pE cos θ is least (−pE) at θ = 0°, when p is along E: stable equilibrium.', topic: 'energy' },
      { t: 'MCQ', q: 'A charge q is placed at the centre of a cube. The electric flux through one face of the cube is', o: ['$\\frac{q}{6\\varepsilon_0}$', '$\\frac{q}{\\varepsilon_0}$', '$\\frac{6q}{\\varepsilon_0}$', '$\\frac{q}{4\\pi\\varepsilon_0}$'], a: 0, why: 'The whole cube has flux q/ε₀ by Gauss law, shared equally by its six faces.', topic: 'gauss' },
      { t: 'MCQ', q: 'The electric field due to an infinite plane sheet of charge', o: ['falls as 1/r', 'falls as 1/r²', 'does not depend on the distance from the sheet', 'increases with distance'], a: 2, why: 'E = σ/2ε₀, which has no r in it.', topic: 'gauss' },
      { t: 'MCQ', q: 'The electric field at a point inside a uniformly charged thin spherical shell is', o: ['$\\frac{1}{4\\pi\\varepsilon_0}\\frac{Q}{R^2}$', '$\\frac{1}{4\\pi\\varepsilon_0}\\frac{Q}{r^2}$', 'larger nearer the surface', 'zero'], a: 3, why: 'A Gaussian sphere inside the shell encloses no charge, so the flux and the field are zero.', topic: 'gauss' },
      { t: 'MCQ', q: 'During a thunderstorm, the safest of these places to be is', o: ['under a tall tree', 'inside a car or bus with a metal body', 'in an open playground', 'next to an electric pole'], a: 1, why: 'A metal body shields the inside (electrostatic shielding); a lightning charge flows over the body to the ground.', topic: 'conductor' },
      { t: 'MCQ', q: 'The dielectric strength of air is about', o: ['3 × 10³ V m⁻¹', '3 × 10⁹ V m⁻¹', '3 × 10⁻⁶ V m⁻¹', '3 × 10⁶ V m⁻¹'], a: 3, why: 'Air breaks down (sparks) at a field of about 3 × 10⁶ V m⁻¹.', topic: 'conductor' },
      { t: 'MCQ', q: 'The plate area and the separation of a parallel plate capacitor are both doubled. Its capacitance', o: ['is unchanged', 'doubles', 'halves', 'becomes four times'], a: 0, why: 'C = ε₀A/d: 2A/2d = A/d, so C is unchanged.', topic: 'capacitor' },
      { t: 'MCQ', q: 'Three capacitors of 6 µF each are joined in series. The effective capacitance is', o: ['18 µF', '6 µF', '2 µF', '3 µF'], a: 2, why: '1/C_S = 1/6 + 1/6 + 1/6 = 1/2, so C_S = 2 µF. For n equal capacitors in series, C/n.', topic: 'capacitor' },
      { t: 'MCQ', q: 'A charged capacitor is disconnected from the battery and a dielectric slab of εᵣ is slid in. The energy stored', o: ['becomes εᵣ times larger', 'becomes 1/εᵣ of its value', 'is unchanged', 'becomes zero'], a: 1, why: 'Q is fixed and C becomes εᵣC₀, so U = Q²/2C falls to U₀/εᵣ.', topic: 'capacitor' },
      { t: 'MCQ', q: 'The Van de Graaff generator works on the principle of', o: ['electromagnetic induction', 'Ohm’s law', 'Coulomb’s law alone', 'electrostatic induction and action at points'], a: 3, why: 'Comb D charges the belt by action at points, and comb E removes the charge by induction.', topic: 'points' },
      { t: 'AR', as: 'Gauss law gives the field of a uniformly charged spherical shell in a few lines.', re: 'The shell has spherical symmetry, so on a concentric Gaussian sphere E has the same size everywhere and is along the normal.', a: 0, why: 'Both are true, and the symmetry is exactly what lets E come out of the flux integral.', topic: 'gauss' },
      { as: 'The electric field inside a conductor in electrostatic equilibrium is zero.', re: 'The surface of a conductor in electrostatic equilibrium is an equipotential surface.', t: 'AR', a: 1, why: 'Both are true. But the field is zero because the free electrons move until the field inside vanishes; the equipotential surface is a result of that, not its reason.', topic: 'conductor' },
      { t: 'AR', as: 'An electric dipole in a uniform electric field feels no net force.', re: 'The field of a dipole falls off as 1/r² with distance.', a: 2, why: 'The assertion is true: qE and −qE cancel. The reason is false: the dipole field falls as 1/r³.', topic: 'dipole' },
      { t: 'AR', as: 'The capacitance of a capacitor increases when more charge is put on it.', re: 'For a parallel plate capacitor in air, C = ε₀A/d.', a: 3, why: 'The assertion is false: C depends only on the geometry and the medium (V rises in step with Q). The reason is a true formula.', topic: 'capacitor' },
      { t: 'SA', m: 2, q: 'State Coulomb’s law and write it in vector form.', sol: '<ul><li>The electrostatic force between two point charges is directly proportional to the product of the charges, inversely proportional to the square of the distance between them, and acts along the line joining them. (1 mark)</li><li>$\\vec{F}_{21} = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q_1q_2}{r^2}\\hat{r}_{12}$, where $\\vec{F}_{21}$ is the force on q₂ due to q₁ and $\\hat{r}_{12}$ is the unit vector from q₁ to q₂; $\\frac{1}{4\\pi\\varepsilon_0} = 9\\times10^{9}\\,\\text{N m}^2\\,\\text{C}^{-2}$. (1 mark)</li></ul>', topic: 'charge' },
      { t: 'SA', m: 2, q: 'Define electric field at a point. Give its SI unit.', sol: '<ul><li>The electric field at a point is the force experienced by a unit positive test charge placed at that point: $\\vec{E} = \\frac{\\vec{F}}{q_0}$. It is a vector, along the force on a positive charge. (1 mark)</li><li>SI unit: newton per coulomb (N C⁻¹), which is the same as volt per metre (V m⁻¹). (1 mark)</li></ul>', topic: 'field' },
      { t: 'SA', m: 2, q: 'Write any four properties of electric field lines.', sol: '<ul><li>They start on positive charges and end on negative charges (or go to infinity). (½ mark)</li><li>The tangent at any point gives the direction of the field there. (½ mark)</li><li>They are crowded where the field is strong and spread out where it is weak. (½ mark)</li><li>No two lines intersect; the number of lines is proportional to the size of the charge. (½ mark)</li></ul>', topic: 'field' },
      { t: 'SA', m: 2, q: 'Define electric dipole moment. Give its unit and direction.', sol: '<ul><li>The dipole moment is the product of the magnitude of either charge and the distance between them: $p = q\\times2a$ (vector form $\\vec{p} = q\\vec{r}_+ - q\\vec{r}_-$). (1 mark)</li><li>Unit: coulomb metre (C m). Direction: along the axis from −q to +q. (1 mark)</li></ul>', topic: 'dipole' },
      { t: 'SA', m: 2, q: 'What is an equipotential surface? Give two of its properties.', sol: '<ul><li>A surface on which every point is at the same electric potential. For a point charge, equipotential surfaces are concentric spheres. (1 mark)</li><li>(i) No work is done in moving a charge from one point to another on it. (ii) The electric field is always perpendicular to it. (1 mark)</li></ul>', topic: 'potential' },
      { t: 'SA', m: 2, q: 'Define electric flux. Write its SI unit.', sol: '<ul><li>Electric flux through an area is the number of electric field lines crossing it; for a uniform field and a flat area, $\\Phi_E = \\vec{E}\\cdot\\vec{A} = EA\\cos\\theta$, θ being the angle between E and the normal to the area. In general $\\Phi_E = \\int\\vec{E}\\cdot d\\vec{A}$. (1 mark)</li><li>SI unit: N m² C⁻¹. It is a scalar. (1 mark)</li></ul>', topic: 'gauss' },
      { t: 'SA', m: 2, q: 'What is electrostatic shielding? Give one everyday example.', sol: '<ul><li>The electric field inside a cavity of a conductor is zero, whatever the charges and fields outside. Using a conductor to protect a region from outside electric fields this way is electrostatic shielding. (1 mark)</li><li>Example: a car or bus with a metal body is safe during lightning; the charge flows over the metal body to the ground and the field inside is zero. Sensitive instruments are kept in metal cases for the same reason. (1 mark)</li></ul>', topic: 'conductor' },
      { t: 'SA', m: 2, q: 'A 5 µF capacitor is charged to 200 V. Find the charge on it and the energy stored.', sol: '<ul><li>$Q = CV = 5\\times10^{-6}\\times200$ = <b>1 × 10⁻³ C</b>. (1 mark)</li><li>$U = \\frac{1}{2}CV^2 = 0.5\\times5\\times10^{-6}\\times(200)^2 = 0.5\\times5\\times10^{-6}\\times4\\times10^{4}$ = <b>0.1 J</b>. (1 mark)</li></ul>', topic: 'capacitor' },
      { t: 'SA', m: 2, q: 'Define dielectric strength and give its value for air.', sol: '<ul><li>Dielectric strength is the largest electric field a dielectric can withstand without breakdown, that is, without its molecules being ionised so that it starts to conduct. (1 mark)</li><li>For air it is about 3 × 10⁶ V m⁻¹. Unit: V m⁻¹. (1 mark)</li></ul>', topic: 'conductor' },
      { t: 'SA', m: 3, q: 'Two point charges +5 µC and +20 µC are 30 cm apart in air. Find the point on the line joining them where the electric field is zero.', sol: '<ul><li>For two like charges the null point lies between them. Let it be x from +5 µC, so (0.3 − x) from +20 µC. (1 mark)</li><li>Fields equal: $\\frac{1}{4\\pi\\varepsilon_0}\\frac{5\\times10^{-6}}{x^2} = \\frac{1}{4\\pi\\varepsilon_0}\\frac{20\\times10^{-6}}{(0.3-x)^2}$, so $\\left(\\frac{0.3-x}{x}\\right)^2 = 4$. (1 mark)</li><li>0.3 − x = 2x, so x = 0.1 m: the field is zero <b>10 cm from the +5 µC charge</b> (20 cm from +20 µC). (1 mark)</li></ul>', topic: 'field' },
      { t: 'SA', m: 3, q: 'Derive an expression for the electric potential at a point due to a point charge.', sol: '<ul><li>Let +q be at the origin. The field at distance r′ is $\\vec{E} = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q}{r^{\\prime 2}}\\hat{r}$. By definition $V = -\\int_\\infty^r\\vec{E}\\cdot d\\vec{r}$. (1 mark)</li><li>Along the radial path $\\hat{r}\\cdot d\\vec{r} = dr^{\\prime}$, so $V = -\\frac{q}{4\\pi\\varepsilon_0}\\int_\\infty^r\\frac{dr^{\\prime}}{r^{\\prime 2}} = -\\frac{q}{4\\pi\\varepsilon_0}\\left[-\\frac{1}{r^{\\prime}}\\right]_\\infty^r$. (1 mark)</li><li>$V = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q}{r}$: positive for a positive charge, negative for a negative one, the same at all points at distance r. (1 mark)</li></ul>', topic: 'potential' },
      { t: 'SA', m: 3, q: 'Obtain the relation between electric field and electric potential.', sol: '<ul><li>Let the field E be along x. Move a unit positive charge slowly a small distance dx along x, from potential V to V + dV. The external force needed is −E, so the work done is $-E\\,dx$. (1 mark)</li><li>This work equals the potential difference: $dV = -E\\,dx$, so $E = -\\frac{dV}{dx}$. (1 mark)</li><li>The field is the negative potential gradient: it points in the direction in which the potential decreases. In three dimensions $\\vec{E} = -\\left(\\frac{\\partial V}{\\partial x}\\hat{i} + \\frac{\\partial V}{\\partial y}\\hat{j} + \\frac{\\partial V}{\\partial z}\\hat{k}\\right)$, and E can be measured in V m⁻¹. (1 mark)</li></ul>', topic: 'potential' },
      { t: 'SA', m: 3, q: 'Explain with diagrams how a conducting sphere can be charged positively by electrostatic induction.', sol: '<p>Diagram: four sketches as below.</p>' + FIG_IND + '<ul><li>(i) A negatively charged rod is brought near a neutral, insulated conducting sphere. Electrons in the sphere are repelled to the far side, leaving positive charge on the near side. (1 mark)</li><li>(ii) The sphere is connected to the earth: the electrons on the far side flow to the earth. The positive charge stays, held by the attraction of the rod. (iii) The earth connection is removed with the rod still in place. (1 mark)</li><li>(iv) The rod is taken away. The positive charge spreads uniformly over the sphere, which is now positively charged without having touched the rod. (1 mark)</li></ul>', topic: 'conductor' },
      { t: 'SA', m: 3, q: 'Charges of +2 µC, −3 µC and +4 µC are at the corners of an equilateral triangle of side 20 cm. Find the electrostatic potential energy of the system.', sol: '<ul><li>$U = \\frac{1}{4\\pi\\varepsilon_0}\\left(\\frac{q_1q_2}{r_{12}} + \\frac{q_1q_3}{r_{13}} + \\frac{q_2q_3}{r_{23}}\\right)$, with every side r = 0.2 m. (1 mark)</li><li>$U = \\frac{9\\times10^{9}}{0.2}\\left[(2)(-3) + (2)(4) + (-3)(4)\\right]\\times10^{-12} = 4.5\\times10^{10}\\times(-6 + 8 - 12)\\times10^{-12}$. (1 mark)</li><li>$U = 4.5\\times10^{10}\\times(-10\\times10^{-12})$ = <b>−0.45 J</b>. The negative value means work would have to be done to pull the charges apart. (1 mark)</li></ul>', topic: 'energy' },
      { t: 'SA', m: 3, q: 'Distinguish between polar and non-polar molecules. What happens to each in an external electric field?', sol: '<ul><li><b>Non-polar molecules</b> (H₂, O₂, CO₂): the centres of positive and negative charge coincide, so they have no permanent dipole moment. In an external field the centres are pulled apart: each molecule gets an induced dipole moment along the field. (1 mark)</li><li><b>Polar molecules</b> (H₂O, HCl): the centres do not coincide, so each has a permanent dipole moment, but with no field the dipoles point at random and the net moment is zero. In a field they tend to line up with it. (1 mark)</li><li>In both cases the dielectric is polarised: $\\vec{P} = \\chi_e\\vec{E}_{\\text{ext}}$. The bound surface charges set up an internal field opposite to the external one, so the net field inside the dielectric is reduced. (1 mark)</li></ul>', topic: 'conductor' },
      { t: 'SA', m: 3, q: 'What is action at points? Explain how a lightning arrester protects a tall building.', sol: '<ul><li><b>Action at points (corona discharge)</b>: the surface charge density, and so the field, is very large at a sharp point (σ ∝ 1/r). It ionises the nearby air; ions of opposite sign are drawn to the point and neutralise its charge, so the point loses charge into the air. (1 mark)</li><li><b>Construction</b>: a long, thick copper rod runs from the top of the building to a copper plate buried deep in the ground; the top end has sharp spikes. (1 mark)</li><li><b>Working</b>: a negatively charged cloud induces positive charge on the spikes; by action at points this is sprayed into the air and neutralises part of the cloud’s charge. If lightning still strikes, the charge passes down the rod to the earth without harming the building. (1 mark)</li></ul>', topic: 'points' },
      { t: 'SA', m: 3, q: 'Capacitors of 4 µF and 12 µF are joined in series, and this pair is joined in parallel with a 5 µF capacitor. The combination is connected to a 20 V battery. Find the effective capacitance, the charge on the 5 µF capacitor and the voltage across the 4 µF capacitor.', sol: '<ul><li>Series pair: $\\frac{1}{C_S} = \\frac{1}{4} + \\frac{1}{12} = \\frac{4}{12}$, so C_S = 3 µF. In parallel with 5 µF: C = 3 + 5 = <b>8 µF</b>. (1 mark)</li><li>The 5 µF capacitor has the full 20 V: Q = 5 µF × 20 V = <b>100 µC</b>. (1 mark)</li><li>The series pair has 20 V across it and charge Q = 3 µF × 20 V = 60 µC on each. Voltage on 4 µF: 60/4 = <b>15 V</b> (and 60/12 = 5 V on the 12 µF; 15 + 5 = 20 V). (1 mark)</li></ul>', topic: 'capacitor' },
      { t: 'SA', m: 5, q: 'Derive an expression for the electric field due to an electric dipole at a point on its axial line. How does it compare with the field on the equatorial line at the same distance?', sol: '<p><b>Diagram</b> (1 mark): dipole AB with −q at A and +q at B, 2a apart, centre O; point C on the axis at distance r from O on the +q side; $\\vec{p}$ from A to B; E₊ and E₋ drawn at C.</p><ul><li>Field at C due to +q (distance r − a): $\\vec{E}_+ = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q}{(r-a)^2}\\hat{p}$, along BC. (1 mark)</li><li>Field at C due to −q (distance r + a): $\\vec{E}_- = -\\frac{1}{4\\pi\\varepsilon_0}\\frac{q}{(r+a)^2}\\hat{p}$, towards A. (1 mark)</li><li>Total: $\\vec{E} = \\frac{q}{4\\pi\\varepsilon_0}\\left[\\frac{1}{(r-a)^2} - \\frac{1}{(r+a)^2}\\right]\\hat{p} = \\frac{1}{4\\pi\\varepsilon_0}\\frac{4qar}{(r^2-a^2)^2}\\hat{p}$. (1 mark)</li><li>For r ≫ a, $(r^2-a^2)^2 \\approx r^4$, and with p = 2qa: $\\vec{E}_{\\text{axial}} = \\frac{1}{4\\pi\\varepsilon_0}\\frac{2\\vec{p}}{r^3}$, along $\\vec{p}$. On the equatorial line at the same distance, $\\vec{E}_{\\text{eq}} = -\\frac{1}{4\\pi\\varepsilon_0}\\frac{\\vec{p}}{r^3}$: the axial field is <b>twice</b> as large and in the <b>opposite</b> direction, and both fall as 1/r³. (1 mark)</li></ul>', topic: 'dipole' },
      { t: 'SA', m: 5, q: 'Derive an expression for the electric potential due to an electric dipole at a point at distance r from its centre, making an angle θ with its axis. Deduce the potential on the axial and equatorial lines.', sol: '<p><b>Diagram</b>: dipole with −q at A and +q at B, 2a apart, centre O; point P with OP = r at angle θ to the axis; BP = r₁ and AP = r₂.</p><ul><li>$V = \\frac{1}{4\\pi\\varepsilon_0}\\left(\\frac{q}{r_1} - \\frac{q}{r_2}\\right)$. (1 mark)</li><li>Cosine law: $r_1^2 = r^2 + a^2 - 2ra\\cos\\theta$. For r ≫ a, $r_1 = r\\left(1 - \\frac{2a}{r}\\cos\\theta\\right)^{1/2}$ and by the binomial approximation $\\frac{1}{r_1} = \\frac{1}{r}\\left(1 + \\frac{a}{r}\\cos\\theta\\right)$. (1 mark)</li><li>Similarly $\\frac{1}{r_2} = \\frac{1}{r}\\left(1 - \\frac{a}{r}\\cos\\theta\\right)$. (1 mark)</li><li>$V = \\frac{q}{4\\pi\\varepsilon_0}\\cdot\\frac{2a\\cos\\theta}{r^2} = \\frac{1}{4\\pi\\varepsilon_0}\\frac{p\\cos\\theta}{r^2}$, using p = 2qa. (1 mark)</li><li>Axial line on the +q side (θ = 0): $V = \\frac{1}{4\\pi\\varepsilon_0}\\frac{p}{r^2}$; on the −q side (θ = 180°): $V = -\\frac{1}{4\\pi\\varepsilon_0}\\frac{p}{r^2}$; equatorial line (θ = 90°): <b>V = 0</b>. The dipole potential falls as 1/r². (1 mark)</li></ul>', topic: 'potential' },
      { t: 'SA', m: 5, q: 'State Gauss law. Using it, obtain the electric field due to (i) an infinite plane sheet of charge and (ii) two parallel infinite sheets with equal and opposite charge densities.', sol: '<ul><li><b>Gauss law</b>: the total electric flux through any closed surface equals 1/ε₀ times the net charge enclosed: $\\oint\\vec{E}\\cdot d\\vec{A} = \\frac{Q_{\\text{encl}}}{\\varepsilon_0}$. (1 mark)</li><li><b>(i) Plane sheet</b>, charge density σ: by symmetry E is perpendicular to the sheet, away from it on both sides. Take a cylindrical Gaussian surface of length 2r through the sheet with flat ends of area A (diagram). (1 mark)</li><li>Curved surface: E ⊥ dA, no flux. Each flat end: flux EA, total 2EA. Charge enclosed σA. So $2EA = \\frac{\\sigma A}{\\varepsilon_0}$ and $E = \\frac{\\sigma}{2\\varepsilon_0}$, independent of the distance. (1 mark)</li><li><b>(ii) Two sheets</b> with +σ and −σ: each gives σ/2ε₀, away from + and towards −. To the left and to the right of both sheets the two fields are opposite and cancel: <b>E = 0</b>. (1 mark)</li><li>Between the sheets both fields point from the + sheet to the − sheet: $E = \\frac{\\sigma}{2\\varepsilon_0} + \\frac{\\sigma}{2\\varepsilon_0} = \\frac{\\sigma}{\\varepsilon_0}$, uniform. (1 mark)</li></ul>', topic: 'gauss' },
      { t: 'SA', m: 5, q: 'Explain the effect of a dielectric slab on a parallel plate capacitor when (i) the battery is disconnected before the slab is inserted and (ii) the battery stays connected. Discuss the charge, potential difference, field, capacitance and energy in each case.', sol: '<p>Let the capacitor have C₀, Q₀, V₀, E₀ = V₀/d and U₀ before the slab of relative permittivity εᵣ fills the gap.</p><ul><li><b>(i) Battery disconnected</b>: Q₀ cannot change. The dielectric is polarised and its internal field reduces the field: $E = \\frac{E_0}{\\varepsilon_r}$. (1 mark)</li><li>So $V = Ed = \\frac{V_0}{\\varepsilon_r}$, $C = \\frac{Q_0}{V} = \\varepsilon_rC_0$, and $U = \\frac{Q_0^2}{2C} = \\frac{U_0}{\\varepsilon_r}$: the energy decreases. (1 mark)</li><li><b>(ii) Battery connected</b>: V stays V₀, so E = V₀/d = E₀ is unchanged. (1 mark)</li><li>C again becomes εᵣC₀, so the charge rises: $Q = \\varepsilon_rC_0V_0 = \\varepsilon_rQ_0$; the battery supplies the extra charge. (1 mark)</li><li>$U = \\frac{1}{2}CV_0^2 = \\varepsilon_rU_0$: the energy increases. In both cases $C = \\frac{\\varepsilon_r\\varepsilon_0A}{d}$. (1 mark)</li></ul>', topic: 'capacitor' },
      { t: 'SA', m: 5, q: 'Explain the principle, construction and working of a Van de Graaff generator. Mention its use and what limits the potential it can reach.', sol: '<p><b>Diagram</b>: hollow metal sphere A on an insulating column; pulleys B (at the centre of the sphere) and C (at the bottom, motor driven); belt of silk or rubber; comb D at the bottom and comb E at the top joined to the sphere.</p><ul><li><b>Principle</b>: electrostatic induction and action at points. (1 mark)</li><li><b>Construction</b>: as in the diagram. Comb D is kept at a high positive potential of about 10⁴ V by a power supply. (1 mark)</li><li><b>Working</b>: the strong field at the teeth of D ionises the air (action at points); positive charge is sprayed onto the belt and carried up to comb E. By induction E becomes negative and the outer surface of the sphere positive; E sprays negative charge onto the belt, neutralising it, so the belt goes down uncharged. (1 mark)</li><li>The positive charge keeps building on the outer surface of the sphere, and its potential rises to about 10⁷ V. (1 mark)</li><li><b>Limit and use</b>: charge leaks into the air once the field at the surface reaches the dielectric strength of air; this is reduced by enclosing the machine in a steel chamber filled with gas at high pressure. It is used to accelerate positive ions such as protons and deuterons for nuclear experiments. (1 mark)</li></ul>', topic: 'points' },
      { t: 'SA', m: 5, q: '(a) Derive an expression for the capacitance of a parallel plate capacitor. (b) Plates of area 0.01 m² are 2 mm apart in air and charged to 300 V. Find the capacitance, the charge and the energy stored.', sol: '<p><b>(a)</b> Diagram: two parallel plates of area A, distance d apart, charges +Q and −Q, uniform field between them.</p><ul><li>Surface charge density σ = Q/A. For d small compared with the plates, the field between them is that of two infinite sheets: $E = \\frac{\\sigma}{\\varepsilon_0} = \\frac{Q}{A\\varepsilon_0}$. (1 mark)</li><li>Potential difference $V = Ed = \\frac{Qd}{A\\varepsilon_0}$, so $C = \\frac{Q}{V} = \\frac{\\varepsilon_0A}{d}$. (1 mark)</li><li><b>(b)</b> $C = \\frac{8.85\\times10^{-12}\\times0.01}{2\\times10^{-3}}$ = <b>4.425 × 10⁻¹¹ F</b> (about 44 pF). (1 mark)</li><li>$Q = CV = 4.425\\times10^{-11}\\times300$ = <b>1.3275 × 10⁻⁸ C</b>. (1 mark)</li><li>$U = \\frac{1}{2}CV^2 = 0.5\\times4.425\\times10^{-11}\\times9\\times10^{4}$ = <b>1.99 × 10⁻⁶ J</b>. (1 mark)</li></ul>', topic: 'capacitor' }
    ],
    cards: [
      ['Quantisation of charge', 'q = ne, e = 1.6 × 10⁻¹⁹ C'], ['Coulomb’s law', 'F = (1/4πε₀) q₁q₂/r², along the line joining them'], ['1/4πε₀ and ε₀', '9 × 10⁹ N m² C⁻²; 8.85 × 10⁻¹² C² N⁻¹ m⁻²'],
      ['Force in a medium', 'air force divided by εᵣ'], ['Electric field', 'E = F/q₀; unit N C⁻¹ = V m⁻¹'], ['Field lines', 'from + to −, never cross, denser where E is stronger'],
      ['Dipole moment', 'p = 2qa, unit C m, from −q to +q'], ['Dipole fields', 'axial 2p/4πε₀r³ along p; equatorial p/4πε₀r³ against p'], ['Torque on a dipole', 'τ = pE sin θ; no net force in a uniform field'],
      ['Potential of a point charge', 'V = q/4πε₀r (scalar)'], ['Dipole potential', 'p cos θ/4πε₀r²; zero on the equatorial line'], ['Field and potential', 'E = −dV/dx'],
      ['Equipotential surface', 'same V everywhere; E is perpendicular; no work to move a charge on it'], ['Energy of a dipole', 'U = −pE cos θ; least along the field'], ['Gauss law', '∮E·dA = Q_encl/ε₀'],
      ['Gauss law results', 'wire λ/2πε₀r; sheet σ/2ε₀; two sheets σ/ε₀; shell 0 inside'], ['Conductor in equilibrium', 'E = 0 inside, charge on surface, E = σ/ε₀ normal outside, equipotential'], ['Dielectric strength of air', '3 × 10⁶ V m⁻¹'],
      ['Parallel plate capacitor', 'C = ε₀A/d; with dielectric εᵣε₀A/d'], ['Energy in a capacitor', 'U = Q²/2C = ½CV²; u = ½ε₀E²'], ['Dielectric, battery off', 'Q same; V, E, U fall by εᵣ'],
      ['Dielectric, battery on', 'V, E same; Q, U rise by εᵣ'], ['Series and parallel', '1/Cs = Σ1/C (same Q); Cp = ΣC (same V)'], ['Van de Graaff', 'induction and action at points; about 10⁷ V; accelerates ions']
    ],
    exam: {
      intro: 'Electrostatics is the first unit of Volume 1 and one of the longest. It appears in every part of the paper: units, directions and quick ratios in Part I; definitions and short numericals in Part II; derivations such as E = −dV/dx, torque, energy of a dipole or series and parallel capacitors in Part III; and the big derivations in Part IV: dipole fields, dipole potential, Gauss law applications, the parallel plate capacitor, dielectrics and the Van de Graaff generator. The board publishes no fixed marks per unit, so treat it as a high-value unit.',
      steps: ['For every derivation, draw the figure first and label the charges, distances, the angle and the direction of p or E.', 'Write the starting formula, the one key step in the middle (cancelling components, the approximation r ≫ a, or Gauss law with the enclosed charge), and the boxed result.', 'For a Gauss law answer, name the Gaussian surface, say which parts carry no flux and why, then equate the flux to Q_encl/ε₀.', 'In numericals change µC, nC, cm, mm and cm² to SI units before you substitute, and use 1/4πε₀ = 9 × 10⁹ and ε₀ = 8.85 × 10⁻¹².', 'For a capacitor with a dielectric, first write whether Q or V stays fixed, then write the change in each quantity.', 'End every numerical with the unit: N, N C⁻¹, V, J, C m, N m² C⁻¹, F (µF, pF).'],
      present: ['Draw the dipole, Gaussian surface and Van de Graaff diagrams in pencil with labels; examiners give a mark for the diagram.', 'Number your derivation steps and keep the vector signs (along p or opposite to p) in the last line.', 'Box the final result of each derivation and each numerical answer.'],
      traps: ['Writing the dipole length as a instead of 2a in p = 2qa.', 'Saying the field (instead of the potential) is zero on the equatorial line of a dipole.', 'Using σ/2ε₀ for the field near a conductor or between two plates; it is σ/ε₀ there.', 'Mixing up the two dielectric cases: energy falls with the battery removed and rises with it connected.', 'Taking θ in Φ = EA cos θ with the surface instead of its normal.', 'Squaring r in cm, or forgetting to square it at all.'],
      plan: [['Day 1', 'Charge, Coulomb’s law, superposition, field and field lines; the first calculator lab and the field questions.'], ['Day 2', 'The dipole (axial, equatorial, torque) and potential (point charge, dipole, E = −dV/dx, energy); write every derivation once from memory.'], ['Day 3', 'Gauss law and its four applications, conductors, shielding, induction and dielectrics; the shell lab and the dielectric sort.'], ['Day 4', 'Capacitors (parallel plate, energy, dielectric, combinations), action at points and the Van de Graaff generator; all practice questions on paper and the cards twice.']]
    }
  };
})();
