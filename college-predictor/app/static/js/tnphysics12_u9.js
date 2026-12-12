/* Physics Studio (TN Class 12), Unit 9: Atomic and Nuclear Physics (Volume 2). Data for tnphysics12_core.js. */
(function () {
  'use strict';
  var SUP = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻' };
  function fm(x, d) { var p = Math.pow(10, d == null ? 2 : d), v = Math.round(x * p) / p; if (v === 0) v = 0; return String(v).replace('-', '−'); }
  function sup(n) { return String(n).split('').map(function (c) { return SUP[c] || c; }).join(''); }
  function sci(x, d) { if (x === 0) return '0'; var e = Math.floor(Math.log(Math.abs(x)) / Math.LN10), m = x / Math.pow(10, e); if (Math.abs(m) >= 9.995) { m /= 10; e += 1; } return fm(m, d == null ? 2 : d) + ' × 10' + sup(e); }

  /* drawing helpers (brand palette) */
  var INK = '#0E1B3D', NAVY = '#0E3A8A', OR = '#FF6B0A', MUT = '#5A6278', GRN = '#1F8B5C', RED = '#C23A3A';
  var F = 'font-family="Plus Jakarta Sans, sans-serif"';
  function frame(w, h) { return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg" ' + F + ' font-size="12"><rect x="1" y="1" width="' + (w - 2) + '" height="' + (h - 2) + '" rx="12" fill="#FBF7EE" stroke="#E8DFC8"/>'; }
  function ln(x1, y1, x2, y2, c, w, dash) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + (c || INK) + '" stroke-width="' + (w || 2) + '"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'; }
  function tx(x, y, s, o) { o = o || {}; return '<text x="' + x + '" y="' + y + '"' + (o.mid ? ' text-anchor="middle"' : o.end ? ' text-anchor="end"' : '') + (o.b ? ' font-weight="700"' : '') + ' fill="' + (o.c || INK) + '"' + (o.fs ? ' font-size="' + o.fs + '"' : '') + '>' + s + '</text>'; }
  function circ(x, y, r, fill, stroke, w, dash) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + (fill || 'none') + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + (w || 2) + '"' : '') + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'; }
  function box(x, y, w, h, fill, stroke, sw, rx) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"' + (rx ? ' rx="' + rx + '"' : '') + ' fill="' + (fill || 'none') + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 2) + '"' : '') + '/>'; }
  function pl(pts, c, w, dash) { return '<polyline points="' + pts.map(function (p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' ') + '" fill="none" stroke="' + (c || INK) + '" stroke-width="' + (w || 2) + '"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'; }
  function arr(x1, y1, x2, y2, c, w, dash) {
    var a = Math.atan2(y2 - y1, x2 - x1), L = 9, W = 4.5, bx = x2 - L * Math.cos(a), by = y2 - L * Math.sin(a);
    var p1 = (bx + W * Math.sin(a)).toFixed(1) + ',' + (by - W * Math.cos(a)).toFixed(1), p2 = (bx - W * Math.sin(a)).toFixed(1) + ',' + (by + W * Math.cos(a)).toFixed(1);
    return ln(x1, y1, bx.toFixed(1), by.toFixed(1), c, w, dash) + '<polygon points="' + x2 + ',' + y2 + ' ' + p1 + ' ' + p2 + '" fill="' + (c || INK) + '"/>';
  }

  /* Thomson's e/m apparatus */
  var FIG_THOMSON = (function () {
    var s = frame(540, 250);
    s += box(30, 70, 470, 110, 'none', NAVY, 2, 44);
    s += ln(52, 108, 52, 152, INK, 5) + ln(120, 88, 120, 124, INK, 4) + ln(120, 136, 120, 162, INK, 4);
    s += ln(54, 130, 470, 130, OR, 2.4);
    s += ln(200, 100, 320, 100, RED, 4) + ln(200, 160, 320, 160, NAVY, 4);
    s += tx(260, 93, '+', { mid: 1, b: 1, c: RED, fs: 14 }) + tx(260, 176, '−', { mid: 1, b: 1, c: NAVY, fs: 14 });
    s += arr(212, 106, 212, 152, NAVY, 1.6) + tx(220, 148, 'E', { b: 1, c: NAVY });
    [[245, 116], [275, 116], [305, 116], [245, 148], [275, 148], [305, 148]].forEach(function (p) { s += tx(p[0], p[1], '×', { mid: 1, c: GRN, fs: 13 }); });
    s += '<path d="M200 130 Q262 130 320 121 L470 103" fill="none" stroke="' + OR + '" stroke-width="1.8" stroke-dasharray="5 4"/>';
    s += ln(470, 90, 470, 170, GRN, 5);
    s += circ(470, 130, 4, INK) + circ(470, 103, 4, OR);
    s += tx(480, 134, 'O', { b: 1 }) + tx(480, 106, 'P', { b: 1, c: OR });
    s += tx(260, 56, 'B into the page (×), crossed with E', { mid: 1, b: 1, c: GRN });
    s += tx(52, 62, 'C cathode', { mid: 1, b: 1 }) + tx(118, 200, 'A anode (pinhole)', { mid: 1, b: 1 }) + tx(260, 200, 'deflecting plates', { mid: 1, b: 1 }) + tx(468, 200, 'ZnS screen', { mid: 1, b: 1, c: GRN });
    s += tx(86, 222, 'accelerating potential V between C and A', { c: MUT });
    s += tx(330, 236, 'E alone: spot moves O to P. E and B balanced: back to O.', { mid: 1, c: MUT });
    return s + '</svg>';
  })();

  /* Millikan's drop */
  var FIG_MILLIKAN = (function () {
    var s = frame(480, 230);
    s += ln(60, 45, 400, 45, RED, 5) + ln(60, 190, 400, 190, NAVY, 5);
    s += tx(70, 36, 'upper plate (+)', { b: 1, c: RED }) + tx(70, 212, 'lower plate (−)', { b: 1, c: NAVY });
    s += circ(220, 118, 10, OR);
    s += arr(220, 106, 220, 60, NAVY, 2) + tx(228, 72, 'qE', { b: 1, c: NAVY });
    s += arr(250, 118, 250, 84, GRN, 2) + tx(258, 92, 'U = buoyancy', { c: GRN });
    s += arr(220, 130, 220, 176, INK, 2) + tx(228, 172, 'weight mg', { b: 1 });
    s += arr(430, 50, 430, 185, MUT, 1.4) + arr(430, 185, 430, 50, MUT, 1.4) + tx(438, 122, 'd', { b: 1, c: MUT });
    s += tx(70, 100, 'charged oil drop', { c: OR, b: 1 }) + tx(70, 116, 'radius r, density ρ', { c: MUT });
    s += tx(70, 150, 'Field off: falls at', { c: MUT }) + tx(70, 165, 'terminal speed v', { c: MUT });
    return s + '</svg>';
  })();

  /* Rutherford scattering */
  var FIG_RUTH = (function () {
    var s = frame(540, 270), N = [420, 160];
    s += ln(30, 160, 520, 160, MUT, 1.2, '5 4');
    s += circ(N[0], N[1], 9, OR);
    s += tx(N[0], 192, 'gold nucleus (+Ze)', { mid: 1, b: 1, c: OR });
    s += arr(30, 50, 510, 46, NAVY, 2) + tx(36, 40, 'large b: almost no deflection', { c: NAVY });
    s += '<path d="M30 115 L330 115 Q410 112 470 52" fill="none" stroke="' + NAVY + '" stroke-width="2"/>' + arr(462, 62, 474, 47, NAVY, 2);
    s += ln(330, 115, 500, 115, MUT, 1, '3 3') + tx(492, 92, 'θ', { b: 1, c: RED, fs: 14 });
    s += arr(300, 140, 300, 117, RED, 1.4) + arr(300, 135, 300, 158, RED, 1.4) + tx(288, 142, 'b', { b: 1, c: RED, fs: 14, end: 1 });
    s += arr(30, 160, 372, 160, INK, 2.2) + arr(372, 168, 60, 168, INK, 1.6, '5 4');
    s += tx(60, 186, 'head-on (b = 0): turns back', { c: INK });
    s += ln(376, 150, 376, 140, RED, 1.4) + ln(420, 150, 420, 140, RED, 1.4) + ln(376, 145, 420, 145, RED, 1.4) + tx(398, 136, 'r₀', { mid: 1, b: 1, c: RED });
    s += tx(40, 230, 'α particles', { b: 1 }) + tx(130, 230, 'b: impact parameter, θ: scattering angle', { c: MUT });
    s += tx(130, 248, 'r₀: distance of closest approach. Smaller b gives larger θ.', { c: MUT });
    return s + '</svg>';
  })();

  /* Bohr orbits */
  var FIG_BOHR = (function () {
    var s = frame(540, 280), cx = 160, cy = 145;
    s += circ(cx, cy, 30, 'none', NAVY, 1.6, '4 3') + circ(cx, cy, 68, 'none', NAVY, 1.6, '4 3') + circ(cx, cy, 115, 'none', NAVY, 1.6, '4 3');
    s += circ(cx, cy, 9, OR) + tx(cx, cy + 4, '+', { mid: 1, b: 1, c: '#fff' });
    s += tx(cx + 33, cy - 18, 'n = 1', { c: NAVY, b: 1 }) + tx(cx + 58, cy - 46, 'n = 2', { c: NAVY, b: 1 }) + tx(cx + 86, cy - 84, 'n = 3', { c: NAVY, b: 1 });
    s += circ(cx + 115, cy, 6, INK) + tx(cx + 122, cy + 22, 'e⁻', { b: 1 });
    s += arr(cx + 113, cy + 8, cx + 72, cy + 8, RED, 1.6);
    s += '<path d="M' + (cx + 80) + ' ' + (cy + 20) + ' q6 8 12 0 t12 0 t12 0" fill="none" stroke="' + OR + '" stroke-width="2"/>' + arr(cx + 116, cy + 20, cx + 128, cy + 20, OR, 2);
    s += tx(cx + 82, cy + 48, 'photon: hν = E₃ − E₂', { c: OR, b: 1 });
    s += tx(300, 50, 'Bohr model (one electron)', { b: 1, c: NAVY, fs: 13 });
    s += tx(300, 74, 'mvr = nh/2π') + tx(300, 96, 'rₙ = a₀n²/Z, a₀ = 0.529 Å') + tx(300, 118, 'vₙ = (2.19 × 10⁶ m s⁻¹) Z/n') + tx(300, 140, 'Eₙ = −13.6 Z²/n² eV') + tx(300, 162, 'No radiation in an orbit;') + tx(300, 177, 'a jump emits or absorbs hν.');
    s += tx(30, 270, 'Orbits not to scale: the radii grow as n² (1 : 4 : 9).', { c: MUT });
    return s + '</svg>';
  })();

  /* hydrogen energy levels and series */
  var FIG_LEVELS = (function () {
    var s = frame(540, 300), Y = { 1: 262, 2: 150, 3: 104, 4: 80, 5: 64, 9: 42 }, LBL = { 1: '−13.6', 2: '−3.4', 3: '−1.51', 4: '−0.85', 5: '−0.54', 9: '0' };
    [1, 2, 3, 4, 5, 9].forEach(function (n) { s += ln(130, Y[n], 510, Y[n], n === 9 ? MUT : INK, n === 9 ? 1.2 : 1.6, n === 9 ? '5 4' : null) + tx(20, Y[n] + 4, n === 9 ? 'n = ∞' : 'n = ' + n, { b: 1 }) + tx(122, Y[n] + 4, LBL[n] + ' eV', { end: 1, c: MUT }); });
    [[2, 160], [3, 180], [4, 200], [5, 220]].forEach(function (p) { s += arr(p[1], Y[p[0]], p[1], Y[1], NAVY, 1.6); });
    [[3, 285], [4, 305], [5, 325]].forEach(function (p) { s += arr(p[1], Y[p[0]], p[1], Y[2], OR, 1.6); });
    [[4, 420], [5, 440]].forEach(function (p) { s += arr(p[1], Y[p[0]], p[1], Y[3], GRN, 1.6); });
    s += tx(190, 285, 'Lyman (UV)', { mid: 1, b: 1, c: NAVY }) + tx(305, 175, 'Balmer (visible)', { mid: 1, b: 1, c: OR }) + tx(430, 124, 'Paschen (IR)', { mid: 1, b: 1, c: GRN });
    s += tx(500, 34, 'ionisation', { end: 1, c: MUT });
    s += tx(510, 235, 'Brackett ends on n = 4, Pfund on n = 5 (IR).', { end: 1, c: MUT });
    return s + '</svg>';
  })();

  /* nucleus notation */
  var FIG_NUC = (function () {
    var s = frame(540, 230);
    s += tx(100, 130, 'X', { b: 1, fs: 14, c: NAVY }).replace('font-size="14"', 'font-size="48"');
    s += tx(92, 92, 'A', { b: 1, fs: 14, end: 1, c: OR }) + tx(92, 136, 'Z', { b: 1, fs: 14, end: 1, c: RED });
    s += ln(60, 88, 30, 66, OR, 1.2) + tx(20, 56, 'mass number A = Z + N', { c: OR });
    s += ln(60, 132, 30, 160, RED, 1.2) + tx(20, 176, 'atomic number Z (protons)', { c: RED });
    s += tx(20, 200, 'neutron number N = A − Z', { c: NAVY });
    var cx = 390, cy = 112, P = [[0, 0, 1], [16, 4, 0], [-14, 8, 1], [6, -16, 0], [-8, -14, 1], [18, -12, 1], [-20, -6, 0], [10, 18, 1], [-6, 20, 0], [24, 10, 0], [-22, 14, 1], [0, -28, 0], [26, -2, 1], [-26, -20, 0], [14, -30, 0]];
    s += circ(cx, cy, 46, 'none', MUT, 1.2, '4 3');
    P.forEach(function (p) { s += circ(cx + p[0], cy + p[1], 8, p[2] ? RED : NAVY, '#fff', 1); });
    s += arr(cx, cy, cx + 44, cy + 16, INK, 1.4) + tx(cx + 50, cy + 30, 'R = R₀A^(1/3)', { b: 1 });
    s += circ(300, 190, 6, RED) + tx(312, 194, 'proton (+e)') + circ(410, 190, 6, NAVY) + tx(422, 194, 'neutron (0)');
    s += tx(390, 40, 'Example: ¹⁵₇N has 7 p and 8 n', { mid: 1, c: MUT });
    return s + '</svg>';
  })();

  /* binding energy per nucleon curve */
  var FIG_BE = (function () {
    var s = frame(540, 300), X = function (a) { return 60 + a * 1.85; }, Y = function (v) { return 255 - v * 22; };
    s += ln(60, 255, 515, 255, INK, 1.6) + ln(60, 255, 60, 30, INK, 1.6);
    [0, 50, 100, 150, 200, 240].forEach(function (a) { s += ln(X(a), 255, X(a), 260, INK, 1) + tx(X(a), 274, String(a), { mid: 1, c: MUT }); });
    [2, 4, 6, 8, 10].forEach(function (v) { s += ln(55, Y(v), 60, Y(v), INK, 1) + ln(60, Y(v), 515, Y(v), '#E8DFC8', 1) + tx(50, Y(v) + 4, String(v), { end: 1, c: MUT }); });
    var pts = [[12, 7.68], [16, 7.98], [20, 8.03], [28, 8.45], [40, 8.55], [56, 8.79], [84, 8.72], [120, 8.5], [138, 8.39], [197, 7.92], [208, 7.87], [238, 7.57]];
    s += pl(pts.map(function (p) { return [X(p[0]), Y(p[1])]; }), NAVY, 2.4);
    [[2, 1.11, '²H'], [3, 2.57, '³He'], [4, 7.07, '⁴He'], [6, 5.33, '⁶Li'], [9, 6.46, '⁹Be']].forEach(function (p) { s += circ(X(p[0]), Y(p[1]), 3.5, OR) + tx(X(p[0]) + 6, Y(p[1]) + 4, p[2], { c: OR }); });
    s += circ(X(56), Y(8.79), 4.5, RED) + tx(X(56), Y(8.79) - 10, '⁵⁶Fe: 8.8 MeV (peak)', { mid: 1, b: 1, c: RED });
    s += circ(X(238), Y(7.57), 4, NAVY) + tx(X(238), Y(7.57) + 18, '²³⁸U: 7.6', { mid: 1, c: NAVY });
    s += arr(130, 210, 175, 180, GRN, 1.6) + tx(98, 228, 'fusion of light nuclei', { c: GRN, b: 1 });
    s += arr(470, 210, 420, 180, GRN, 1.6) + tx(510, 228, 'fission of heavy nuclei', { c: GRN, b: 1, end: 1 });
    s += tx(288, 292, 'mass number A', { mid: 1, b: 1 });
    s += tx(16, 22, 'BE/A (MeV per nucleon)', { b: 1 });
    return s + '</svg>';
  })();

  /* the decay modes */
  var FIG_MODES = (function () {
    var s = frame(540, 220), cols = [
      ['α decay', 'X → Y + ⁴₂He', 'A − 4, Z − 2', RED],
      ['β⁻ decay', 'n → p + e⁻ + ν̄', 'A same, Z + 1', NAVY],
      ['β⁺ decay', 'p → n + e⁺ + ν', 'A same, Z − 1', GRN],
      ['γ emission', 'X* → X + γ', 'A, Z same', OR]];
    cols.forEach(function (c, i) {
      var x = 16 + i * 130;
      s += box(x, 30, 120, 150, '#fff', c[3], 2, 10) + tx(x + 60, 56, c[0], { mid: 1, b: 1, c: c[3], fs: 14 });
      s += tx(x + 60, 92, c[1], { mid: 1, fs: 11 }) + tx(x + 60, 128, c[2], { mid: 1, b: 1 });
    });
    s += tx(81, 160, 'helium nucleus', { mid: 1, c: MUT }) + tx(211, 160, 'electron out', { mid: 1, c: MUT }) + tx(341, 160, 'positron out', { mid: 1, c: MUT }) + tx(471, 160, 'MeV photon', { mid: 1, c: MUT });
    s += tx(270, 206, 'Mass number and charge are conserved in every decay.', { mid: 1, c: MUT });
    return s + '</svg>';
  })();

  /* decay curve */
  var FIG_DECAY = (function () {
    var s = frame(540, 290), X = function (t) { return 60 + t * 88; }, Y = function (f) { return 250 - f * 205; }, pts = [];
    s += ln(60, 250, 515, 250, INK, 1.6) + ln(60, 250, 60, 30, INK, 1.6);
    for (var i = 0; i <= 100; i++) { var t = i * 0.05; pts.push([X(t), Y(Math.pow(0.5, t))]); }
    s += pl(pts, OR, 2.6);
    [[1, 0.5, 'N₀/2'], [2, 0.25, 'N₀/4'], [3, 0.125, 'N₀/8']].forEach(function (p) {
      s += ln(X(p[0]), 250, X(p[0]), Y(p[1]), MUT, 1.2, '4 3') + ln(60, Y(p[1]), X(p[0]), Y(p[1]), MUT, 1.2, '4 3') + circ(X(p[0]), Y(p[1]), 4, NAVY) + tx(54, Y(p[1]) + 4, p[2], { end: 1, c: NAVY });
    });
    s += tx(54, Y(1) + 4, 'N₀', { end: 1, b: 1, c: NAVY });
    s += tx(X(1), 268, 'T½', { mid: 1, b: 1 }) + tx(X(2), 268, '2T½', { mid: 1, b: 1 }) + tx(X(3), 268, '3T½', { mid: 1, b: 1 });
    var tau = 1 / 0.6931;
    s += circ(X(tau), Y(Math.exp(-1)), 4.5, RED) + tx(X(tau) + 8, Y(Math.exp(-1)) - 8, 'at t = τ: N = N₀/e = 0.37 N₀', { c: RED, b: 1 });
    s += tx(300, 284, 'time t', { mid: 1, b: 1 }) + tx(70, 22, 'undecayed nuclei N', { b: 1 });
    s += tx(330, 70, 'N = N₀ e^(−λt)', { b: 1, c: OR, fs: 14 }) + tx(330, 92, 'Equal times take away', { c: MUT }) + tx(330, 108, 'equal fractions.', { c: MUT });
    return s + '</svg>';
  })();

  /* nuclear reactor */
  var FIG_REACTOR = (function () {
    var s = frame(540, 290);
    s += box(18, 30, 278, 236, '#E8DFC8', MUT, 2, 6) + tx(157, 282, 'concrete shielding (2 to 2.5 m)', { mid: 1, b: 1, c: MUT });
    s += box(42, 60, 230, 180, '#DCE6F7', NAVY, 2, 8);
    [70, 120, 170, 220].forEach(function (x) { s += box(x, 92, 12, 126, OR, null); });
    [96, 146, 196].forEach(function (x) { s += box(x, 50, 8, 100, NAVY, null); });
    s += tx(157, 46, 'control rods (Cd or B)', { mid: 1, b: 1, c: NAVY });
    s += tx(60, 234, 'fuel rods (enriched U)', { b: 1, c: OR });
    s += tx(157, 256, 'moderator (D₂O or graphite) round the rods', { mid: 1, b: 1, c: NAVY, fs: 11 });
    s += ln(272, 100, 340, 100, RED, 3) + ln(272, 200, 340, 200, NAVY, 3);
    s += arr(300, 100, 330, 100, RED, 2) + arr(330, 200, 300, 200, NAVY, 2);
    s += tx(306, 92, 'coolant', { mid: 1, c: RED, fs: 11 }) + tx(306, 218, 'return', { mid: 1, c: NAVY, fs: 11 });
    s += box(340, 80, 70, 140, '#fff', INK, 2, 8) + tx(375, 146, 'steam', { mid: 1, b: 1 }) + tx(375, 162, 'generator', { mid: 1, b: 1 });
    s += arr(410, 110, 455, 110, MUT, 2) + circ(480, 110, 22, '#fff', INK, 2) + tx(480, 114, 'turbine', { mid: 1, fs: 11 });
    s += arr(480, 132, 480, 168, MUT, 2) + box(450, 170, 62, 34, '#fff', GRN, 2, 6) + tx(481, 191, 'generator', { mid: 1, fs: 11, c: GRN });
    s += tx(420, 236, 'coolant: water, heavy', { mid: 1, c: MUT, fs: 11 }) + tx(420, 250, 'water or liquid sodium', { mid: 1, c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  /* proton-proton chain */
  var FIG_PP = (function () {
    var s = frame(540, 230);
    s += tx(270, 30, 'Proton–proton chain in the Sun (each line happens twice for steps 1 and 2)', { mid: 1, b: 1, c: NAVY });
    s += box(30, 46, 480, 36, '#fff', NAVY, 1.5, 8) + tx(50, 69, 'Step 1:', { b: 1, c: NAVY }) + tx(120, 69, '¹H + ¹H → ²H + e⁺ + ν');
    s += box(30, 92, 480, 36, '#fff', NAVY, 1.5, 8) + tx(50, 115, 'Step 2:', { b: 1, c: NAVY }) + tx(120, 115, '¹H + ²H → ³He + γ');
    s += box(30, 138, 480, 36, '#fff', NAVY, 1.5, 8) + tx(50, 161, 'Step 3:', { b: 1, c: NAVY }) + tx(120, 161, '³He + ³He → ⁴He + ¹H + ¹H');
    s += tx(270, 200, 'Net: four protons become one ⁴He nucleus, releasing about 27 MeV', { mid: 1, b: 1, c: OR });
    s += tx(270, 218, 'Needs a core temperature of about 10⁷ K so protons beat their Coulomb repulsion.', { mid: 1, c: MUT });
    return s + '</svg>';
  })();

  /* data for labs */
  var NUC = [['helium-4', '⁴₂He', 2, 2, 4.002603], ['lithium-7', '⁷₃Li', 3, 4, 7.016004], ['beryllium-9', '⁹₄Be', 4, 5, 9.012183], ['carbon-12', '¹²₆C', 6, 6, 12.000000],
    ['nitrogen-14', '¹⁴₇N', 7, 7, 14.003074], ['oxygen-16', '¹⁶₈O', 8, 8, 15.994915], ['neon-20', '²⁰₁₀Ne', 10, 10, 19.992440], ['iron-56', '⁵⁶₂₆Fe', 26, 30, 55.934937], ['deuterium', '²₁H', 1, 1, 2.014102]];
  var ALPHA = [['²²⁶₈₈Ra', '²²²₈₆Rn', 226.025410, 222.017578, 226], ['²³⁸₉₂U', '²³⁴₉₀Th', 238.050788, 234.043601, 238], ['²¹⁰₈₄Po', '²⁰⁶₈₂Pb', 209.982874, 205.974465, 210],
    ['²³²₉₂U', '²²⁸₉₀Th', 232.037156, 228.028741, 232], ['²⁴¹₉₅Am', '²³⁷₉₃Np', 241.056829, 237.048173, 241], ['²³⁹₉₄Pu', '²³⁵₉₂U', 239.052163, 235.043930, 239]];
  var MH = 1.007825, MN = 1.008665, MHE = 4.002603;

  window.TP12 = {
    id: 'u9', name: 'TN Class 12 Physics',
    lead: 'This unit tells the story of the atom from the outside in: cathode rays and the electron (Thomson and Millikan), the atom models of Thomson, Rutherford and Bohr with the hydrogen spectrum, and then the nucleus itself: its size and density, mass defect and binding energy, the nuclear force, radioactivity, fission, reactors and fusion in stars. It carries several long derivations (e/m, Millikan, closest approach, Bohr radius and energy, the decay law) and many short numericals, so learn each derivation as numbered steps and practise the calculators until the numbers feel routine.',
    path: [
      ['Electron experiments', 'Learn the discharge tube stages and the properties of cathode rays, then write the Thomson e/m and Millikan derivations as numbered steps with the diagram.'],
      ['Atom models', 'Thomson and Rutherford: observations, conclusions, distance of closest approach, impact parameter and drawbacks. Then Bohr’s postulates and the radius, speed and energy of the nth orbit.'],
      ['Spectrum of hydrogen', 'Learn the five series with their n values and regions, the energy level diagram, excitation and ionisation, and the limitations of the Bohr model. Practise wavelength problems in the atom lab.'],
      ['The nucleus and binding', 'Notation, isotopes, isobars, isotones, the atomic mass unit, R = R₀A^(1/3), density, mass defect, binding energy, the BE/A curve and the nuclear force. Work the nucleus lab.'],
      ['Radioactivity', 'Alpha, beta and gamma decay equations, the decay law, half-life, mean life, activity and its units, carbon dating. Derive N = N₀e^(−λt) and T½ = 0.6931/λ, then work the decay labs.'],
      ['Fission, fusion and revision', 'Neutron discovery, fission and chain reaction, reactor parts, fusion in stars and elementary particles. Then answer every practice question on paper and go through the cards.']
    ],
    cold: [
      ['e/m and e', 'Thomson: e/m = E²/(2VB²) ≈ 1.76 × 10¹¹ C kg⁻¹. Millikan: charge is always a whole multiple of e = 1.6 × 10⁻¹⁹ C.'],
      ['Bohr hydrogen', 'rₙ = 0.529 n²/Z Å, vₙ = 2.19 × 10⁶ Z/n m s⁻¹, Eₙ = −13.6 Z²/n² eV, with mvr = nh/2π.'],
      ['Hydrogen series', '1/λ = R(1/n² − 1/m²), R = 1.097 × 10⁷ m⁻¹. Lyman (n = 1, UV), Balmer (n = 2, visible), Paschen, Brackett, Pfund (infrared).'],
      ['Nucleus size and binding', 'R = 1.2 A^(1/3) fm; density about 2.3 × 10¹⁷ kg m⁻³ for every nucleus. BE = Δm c², 1 u = 931 MeV; BE/A peaks at 8.8 MeV near A = 56.'],
      ['Decay law', 'N = N₀e^(−λt), T½ = 0.6931/λ, τ = 1/λ, R = λN. After n half-lives N = N₀/2ⁿ. 1 Ci = 3.7 × 10¹⁰ Bq.'],
      ['Fission and fusion', 'U-235 fission gives about 200 MeV; a reactor needs fuel, moderator, control rods, shielding and coolant. Fusion of light nuclei powers stars at about 10⁷ K.']
    ],
    topics: [
      {
        id: 'electron', icon: '⚡', name: 'Cathode rays, e/m and the charge of the electron', sec: '9.2, 9.2.1 and 9.2.2',
        idea: '<p>Gases at ordinary pressure hardly conduct. In a <b>discharge tube</b> (a glass tube about 50 cm long with two electrodes and a high potential difference, about 50 kV) the gas starts to conduct as the pressure is lowered: streaks of light appear near 100 mm of mercury, a glowing positive column near 10 mm, and at about 0.01 mm of mercury the tube goes dark (the <b>Crookes dark space</b> fills it) while the glass opposite the cathode glows. The rays that come from the cathode are <b>cathode rays</b>, which are streams of electrons.</p>' +
          '<p>Properties of cathode rays: they travel in straight lines with speeds up to about one tenth of the speed of light; they are deflected by electric and magnetic fields (so they carry charge, and the direction shows it is negative); they heat what they strike, blacken photographic plates and make some materials fluoresce; they produce X-rays when they strike a metal of high atomic weight; and they ionise the gas they pass through.</p>' +
          '<p><b>Thomson’s experiment</b> measures the <b>specific charge</b> e/m. Electrons accelerated through a potential V pass between two plates (electric field E) placed in a perpendicular magnetic field B. When the two forces balance, the beam goes straight on and its speed is v = E/B. Using energy, eV = ½mv², which gives e/m. The value is about 1.76 × 10¹¹ C kg⁻¹ and it does not depend on the gas or on the metal of the electrodes, so the electron is a part of every atom.</p>' +
          '<p><b>Millikan’s oil drop experiment</b> measures the charge itself. A tiny charged oil drop falls between two horizontal plates and reaches a terminal speed (Stokes’ law), which gives its radius. Then the field is switched on and adjusted until the drop stands still, which gives its charge. Every charge found was a whole-number multiple of <b>1.6 × 10⁻¹⁹ C</b>: charge is quantised and e is the smallest charge.</p>',
        fig: FIG_THOMSON, cap: 'Thomson’s apparatus. Electrons from the cathode C pass through the pinhole in the anode A, then through crossed electric and magnetic fields, and strike the zinc sulphide screen. With E alone the spot moves to P; B is then adjusted to bring it back to O.',
        f: [['$v = \\frac{E}{B}$', 'speed of the electrons when the electric and magnetic forces balance (eE = eBv)'], ['$\\frac{e}{m} = \\frac{E^2}{2VB^2}$', 'specific charge from Thomson’s crossed fields and the accelerating potential V'],
          ['$\\frac{e}{m} = \\frac{2yE}{Cl^2B^2}$', 'specific charge from the deflection y on the screen with E alone (l = length of the plates, C = constant of the apparatus)'],
          ['$\\frac{e}{m} \\approx 1.76\\times10^{11}\\,\\text{C kg}^{-1}$', 'specific charge of the electron (the book rounds it to 1.7 × 10¹¹)'],
          ['$r = \\left[\\frac{9\\eta v}{2(\\rho-\\sigma)g}\\right]^{1/2}$', 'radius of the oil drop from its terminal speed v (η = viscosity of air, ρ = density of oil, σ = density of air)'],
          ['$q = \\frac{18\\pi}{E}\\left[\\frac{\\eta^3 v^3}{2(\\rho-\\sigma)g}\\right]^{1/2}$', 'charge on the drop held still in the field E'], ['$e = 1.6\\times10^{-19}\\,\\text{C}$', 'charge of an electron; every charge is q = ne']],
        der: [
          { h: 'Specific charge of the electron: Thomson’s method with crossed fields', steps: [
            'Electrons from the cathode are accelerated through a potential difference V. Gain in kinetic energy = work done: $eV = \\frac{1}{2}mv^2$.',
            'In the region of the plates the electric field E pushes the electron with force eE, and the magnetic field B (perpendicular to E and to the beam) pushes with force eBv in the opposite direction.',
            'B is adjusted till the spot returns to its undeflected position O. Then the two forces balance: $eE = eBv$, so $v = \\frac{E}{B}$.',
            'From step 1: $\\frac{e}{m} = \\frac{v^2}{2V}$.',
            'Put $v = \\frac{E}{B}$: $\\frac{e}{m} = \\frac{E^2}{2VB^2}$. With measured E, B and V this gives about $1.76\\times10^{11}\\,\\text{C kg}^{-1}$.'],
            res: '$\\frac{e}{m} = \\frac{E^2}{2VB^2}$, independent of the gas and the electrode metal.' },
          { h: 'Specific charge from the deflection in the electric field alone', steps: [
            'Switch off B. Inside the plates the electron feels a vertical force eE, so its vertical acceleration is $a = \\frac{eE}{m}$. Its horizontal speed v stays the same.',
            'Time spent between plates of length l: $t = \\frac{l}{v}$. It starts with no vertical speed.',
            'Vertical deflection on leaving the plates: $y\' = \\frac{1}{2}at^2 = \\frac{1}{2}\\frac{e}{m}E\\frac{l^2}{v^2}$.',
            'Use $v = \\frac{E}{B}$ from the balanced fields: $y\' = \\frac{1}{2}\\frac{e}{m}\\frac{l^2B^2}{E}$.',
            'The deflection y seen on the screen is proportional to y\': $y = Cy\'$, where C depends on the geometry of the tube. So $y = \\frac{C}{2}\\frac{e}{m}\\frac{l^2B^2}{E}$, which gives the result.'],
            res: '$\\frac{e}{m} = \\frac{2yE}{Cl^2B^2}$' },
          { h: 'Charge of the electron: Millikan’s oil drop method', fig: FIG_MILLIKAN, steps: [
            'Field off: the drop of radius r falls and soon moves at a constant terminal speed v. Then the net force is zero. Downward: weight $\\frac{4}{3}\\pi r^3\\rho g$. Upward: buoyancy $\\frac{4}{3}\\pi r^3\\sigma g$ and Stokes’ viscous force $6\\pi\\eta r v$.',
            'So $\\frac{4}{3}\\pi r^3(\\rho-\\sigma)g = 6\\pi\\eta r v$, which gives $r = \\left[\\frac{9\\eta v}{2(\\rho-\\sigma)g}\\right]^{1/2}$.',
            'Field on: the potential is adjusted until the drop stands still. Now there is no viscous force, and the electric force qE upwards balances the weight minus the buoyancy: $qE = \\frac{4}{3}\\pi r^3(\\rho-\\sigma)g$.',
            'So $q = \\frac{4\\pi r^3(\\rho-\\sigma)g}{3E}$, where E = V/d for plates d apart.',
            'Put r from step 2: $q = \\frac{18\\pi}{E}\\left[\\frac{\\eta^3v^3}{2(\\rho-\\sigma)g}\\right]^{1/2}$.',
            'Repeating with many drops, every q came out as a whole-number multiple of $1.6\\times10^{-19}\\,\\text{C}$, so this is the charge of one electron.'],
            res: '$q = \\frac{18\\pi}{E}\\left[\\frac{\\eta^3v^3}{2(\\rho-\\sigma)g}\\right]^{1/2}$ and q = ne with e = 1.6 × 10⁻¹⁹ C.' }
        ],
        ex: [
          ['In a Thomson experiment the beam goes undeflected when E = 3.4 × 10⁴ V m⁻¹ and B = 2.0 × 10⁻³ T. The accelerating potential is 820 V. Find the speed of the electrons and e/m.', 'v = E/B = 3.4 × 10⁴ / 2.0 × 10⁻³ = <b>1.7 × 10⁷ m s⁻¹</b>.<br>e/m = v²/(2V) = (1.7 × 10⁷)² / (2 × 820) = 2.89 × 10¹⁴ / 1640 = <b>1.76 × 10¹¹ C kg⁻¹</b>.'],
          ['An oil drop is held still between plates 1.5 cm apart when the potential difference is 600 V. Its weight less buoyancy is 1.92 × 10⁻¹⁴ N. Find its charge and the number of electrons on it.', 'E = V/d = 600 / 0.015 = 4.0 × 10⁴ V m⁻¹.<br>qE = effective weight, so q = 1.92 × 10⁻¹⁴ / 4.0 × 10⁴ = <b>4.8 × 10⁻¹⁹ C</b>.<br>n = q/e = 4.8 × 10⁻¹⁹ / 1.6 × 10⁻¹⁹ = <b>3 electrons</b>.'],
          ['With the field off, an oil drop (ρ = 900 kg m⁻³) falls at a terminal speed of 1.2 × 10⁻⁴ m s⁻¹ in air (η = 1.8 × 10⁻⁵ N s m⁻², σ = 1.3 kg m⁻³). Find its radius (g = 9.8 m s⁻²).', '$r = \\left[\\frac{9\\eta v}{2(\\rho-\\sigma)g}\\right]^{1/2}$.<br>r = [9 × 1.8 × 10⁻⁵ × 1.2 × 10⁻⁴ / (2 × 898.7 × 9.8)]^(1/2) = (1.10 × 10⁻¹²)^(1/2) = <b>1.05 × 10⁻⁶ m</b> (about 1 µm).']
        ],
        rules: [['Balanced fields give the speed, not e/m.', 'v = E/B only when the beam is undeflected; you still need eV = ½mv² to reach e/m.'], ['In Millikan’s method the stationary drop has no viscous force.', 'Stokes’ force acts only while the drop moves; it is used in the free fall to find r.']],
        hooks: [['E over B is the speed', 'Electric push eE equals magnetic push eBv, cancel e: v = E/B.'], ['Millikan: fall for r, float for q', 'Free fall at terminal speed gives the radius; floating in the field gives the charge.']],
        mist: ['Writing e/m = E²/(2VB) (the B must be squared).', 'Forgetting buoyancy and writing qE = mg when the book’s form uses (ρ − σ).', 'Saying cathode rays are electromagnetic waves: they are electrons and bend in fields.'],
        board: 'Part IV often asks Thomson’s e/m experiment with the diagram, or Millikan’s method (5 marks). Part II and III ask properties of cathode rays, and short numericals on v = E/B, e/m and q = ne.',
        ask: ['1 mark: value of e/m of the electron', '2 marks: properties of cathode rays', '3 marks: charge on an oil drop', '5 marks: derive e/m by Thomson’s method', '5 marks: Millikan’s oil drop experiment'],
        lab: 'atomlab'
      },
      {
        id: 'models', icon: '🎯', name: 'Thomson and Rutherford atom models', sec: '9.3, 9.3.1 and 9.3.2',
        idea: '<p><b>Thomson’s model</b> (the watermelon model): the atom is a sphere of uniform positive charge with electrons embedded in it like seeds, so the atom is neutral. It fails because static charges cannot be in stable equilibrium (Earnshaw’s theorem), it cannot explain the line spectra of atoms, and it cannot explain the large-angle scattering of alpha particles.</p>' +
          '<p><b>Rutherford’s alpha scattering experiment</b> (done by Geiger and Marsden): a narrow beam of alpha particles was fired at a thin gold foil and the scattered particles were counted at different angles. Observations: (i) most alpha particles went straight through; (ii) some were deflected through small angles; (iii) a very few (about one in a thousand or fewer) were deflected by more than 90°, and some came almost straight back.</p>' +
          '<p>Conclusions: most of the atom is empty space; all the positive charge and nearly all the mass sit in a tiny central <b>nucleus</b> of size about 10⁻¹⁴ m to 10⁻¹⁵ m; electrons move around it. For a head-on alpha particle, all its kinetic energy turns into electric potential energy at the <b>distance of closest approach</b> r₀, which gives an upper limit on the size of the nucleus. The <b>impact parameter</b> b is the perpendicular distance from the nucleus to the line of the incoming velocity; the smaller b is, the larger the scattering angle θ.</p>' +
          '<p>Drawbacks of Rutherford’s model: an electron moving in a circle is accelerating, so by classical electrodynamics it should radiate, lose energy and spiral into the nucleus (the atom would not be stable); and it would give a continuous spectrum, while hydrogen gives a line spectrum.</p>',
        fig: FIG_RUTH, cap: 'Alpha particles near a gold nucleus. A large impact parameter b gives a small deflection; a head-on particle stops at the distance of closest approach r₀ and turns back.',
        f: [['$r_0 = \\frac{1}{4\\pi\\varepsilon_0}\\frac{2Ze^2}{E_k}$', 'distance of closest approach for an alpha particle (charge 2e) of kinetic energy E_k'], ['$b = K\\cot\\frac{\\theta}{2}$', 'impact parameter and scattering angle θ'], ['$K = \\frac{1}{4\\pi\\varepsilon_0}\\frac{2Ze^2}{mv_0^2}$', 'constant in the impact parameter formula (v₀ = initial speed of the alpha particle)'], ['Size of the nucleus', 'about 10⁻¹⁴ m to 10⁻¹⁵ m; the atom is about 10⁻¹⁰ m'], ['Earnshaw’s theorem', 'static charges cannot stay in stable equilibrium, so Thomson’s model is unstable']],
        der: [
          { h: 'Distance of closest approach of an alpha particle', steps: [
            'An alpha particle (charge 2e, kinetic energy $E_k = \\frac{1}{2}mv_0^2$) moves head-on towards a nucleus of charge Ze.',
            'As it comes closer, the Coulomb repulsion slows it down. At the distance of closest approach r₀ it stops for an instant: all its kinetic energy has become electric potential energy.',
            'Potential energy of the two charges at separation r₀: $U = \\frac{1}{4\\pi\\varepsilon_0}\\frac{(2e)(Ze)}{r_0}$.',
            'Energy conservation: $E_k = \\frac{1}{4\\pi\\varepsilon_0}\\frac{2Ze^2}{r_0}$.',
            'So $r_0 = \\frac{1}{4\\pi\\varepsilon_0}\\frac{2Ze^2}{E_k}$. The nucleus must be smaller than r₀, so r₀ gives an upper limit on its size.'],
            res: '$r_0 = \\frac{1}{4\\pi\\varepsilon_0}\\frac{2Ze^2}{E_k}$' }
        ],
        ex: [
          ['An alpha particle of kinetic energy 7.7 MeV moves head-on towards a gold nucleus (Z = 79). Find the distance of closest approach.', 'E_k = 7.7 × 10⁶ × 1.6 × 10⁻¹⁹ J.<br>$r_0 = \\frac{1}{4\\pi\\varepsilon_0}\\frac{2Ze^2}{E_k}$ = 9 × 10⁹ × 2 × 79 × (1.6 × 10⁻¹⁹)² / (7.7 × 10⁶ × 1.6 × 10⁻¹⁹)<br>= 9 × 10⁹ × 158 × 1.6 × 10⁻¹⁹ / 7.7 × 10⁶ = <b>2.95 × 10⁻¹⁴ m</b> (about 30 fm).'],
          ['If the kinetic energy of the alpha particle is doubled, what happens to the distance of closest approach?', 'r₀ ∝ 1/E_k, so doubling E_k makes r₀ <b>half</b> as large: the faster particle goes closer to the nucleus before turning back.']
        ],
        rules: [['The alpha particle has charge 2e, not e.', 'That is where the 2 in 2Ze² comes from; the target nucleus has charge Ze.'], ['Smaller impact parameter, larger deflection.', 'b = 0 is the head-on case: the particle turns back through 180°.']],
        hooks: [['Watermelon and seeds', 'Thomson: positive pulp with electrons as seeds.'], ['Empty stadium with a marble', 'Rutherford: the nucleus is tiny compared with the atom, so most alphas pass straight through.']],
        mist: ['Writing r₀ with Ze² instead of 2Ze².', 'Using E_k in MeV without changing it to joule.', 'Saying the large-angle scattering proves the electrons are heavy: it proves the positive charge and mass are concentrated in a tiny nucleus.'],
        board: 'Part IV may ask Rutherford’s experiment: observations, conclusions and drawbacks with the distance of closest approach. Part I asks what an observation shows; Part II asks impact parameter or the failure of Thomson’s model.',
        ask: ['1 mark: what most alpha particles going straight through shows', '2 marks: define impact parameter', '3 marks: distance of closest approach', '5 marks: Rutherford’s alpha scattering and its drawbacks'],
        lab: 'atomlab'
      },
      {
        id: 'bohr', icon: '🪐', name: 'Bohr atom model: radius, speed and energy', sec: '9.3.3',
        idea: '<p>Bohr kept Rutherford’s nucleus but added quantum rules. His <b>postulates</b>: (a) the electron moves in circular orbits round the nucleus, the Coulomb attraction giving the centripetal force; (b) it can move only in orbits whose angular momentum is a whole-number multiple of h/2π, $mvr = n\\frac{h}{2\\pi}$; in these <b>stationary orbits</b> it does not radiate; (c) when it jumps from a higher orbit to a lower one, it emits a photon of energy $h\\nu = E_f - E_i$ (and absorbs one to go up).</p>' +
          '<p>The quantisation of angular momentum fits de Broglie’s idea: an orbit can hold a whole number of electron wavelengths, $2\\pi r = n\\lambda$, and with λ = h/mv this gives mvr = nh/2π.</p>' +
          '<p>Results for a hydrogen-like atom (one electron, nuclear charge Ze): the radius grows as n², $r_n = a_0\\frac{n^2}{Z}$ with the Bohr radius a₀ = 0.529 Å; the speed falls as 1/n; and the total energy is negative, $E_n = -13.6\\frac{Z^2}{n^2}$ eV. The potential energy is twice the kinetic energy and negative, so total energy = −kinetic energy.</p>' +
          '<p><b>Excitation energy</b> is the energy needed to lift the electron from the ground state to a higher state: for hydrogen, first excitation energy = −3.4 − (−13.6) = 10.2 eV (first excitation potential 10.2 V), second = 12.09 eV. <b>Ionisation energy</b> is the energy needed to remove the electron from the ground state completely: 13.6 eV for hydrogen (ionisation potential 13.6 V); for a hydrogen-like atom it is 13.6 Z² eV.</p>',
        fig: FIG_BOHR, cap: 'Bohr orbits of a hydrogen-like atom. A jump from n = 3 to n = 2 sends out a photon whose energy equals the difference of the two orbit energies.',
        f: [['$mvr = \\frac{nh}{2\\pi}$', 'quantisation of angular momentum (n = 1, 2, 3, …)'], ['$r_n = \\frac{\\varepsilon_0 h^2}{\\pi m e^2}\\frac{n^2}{Z} = a_0\\frac{n^2}{Z}$', 'radius of the nth orbit; a₀ = 0.529 Å, so r ∝ n²'],
          ['$v_n = \\frac{e^2}{2\\varepsilon_0 h}\\frac{Z}{n}$', 'speed in the nth orbit; 2.19 × 10⁶ m s⁻¹ in the hydrogen ground state, so v ∝ 1/n'], ['$\\frac{v_1}{c} = \\alpha \\approx \\frac{1}{137}$', 'fine structure constant: ground-state speed as a fraction of c'],
          ['$E_n = -\\frac{me^4}{8\\varepsilon_0^2h^2}\\frac{Z^2}{n^2} = -13.6\\frac{Z^2}{n^2}\\,\\text{eV}$', 'total energy of the nth orbit'], ['$U_n = -2KE_n,\\; E_n = -KE_n$', 'potential, kinetic and total energy'], ['$h\\nu = E_m - E_n$', 'photon energy for a jump from orbit m to orbit n'], ['Hydrogen levels', '−13.6, −3.4, −1.51, −0.85 eV for n = 1, 2, 3, 4']],
        der: [
          { h: 'Radius of the nth Bohr orbit', steps: [
            'The Coulomb attraction of the nucleus (charge Ze) on the electron provides the centripetal force: $\\frac{1}{4\\pi\\varepsilon_0}\\frac{Ze^2}{r_n^2} = \\frac{mv_n^2}{r_n}$.',
            'Multiply both sides by $mr_n^3$: $\\frac{Ze^2m r_n}{4\\pi\\varepsilon_0} = (mv_nr_n)^2$.',
            'Bohr’s condition: $mv_nr_n = \\frac{nh}{2\\pi}$, so $(mv_nr_n)^2 = \\frac{n^2h^2}{4\\pi^2}$.',
            'So $\\frac{Ze^2mr_n}{4\\pi\\varepsilon_0} = \\frac{n^2h^2}{4\\pi^2}$, which gives $r_n = \\frac{\\varepsilon_0h^2}{\\pi me^2}\\frac{n^2}{Z}$.',
            'For hydrogen (Z = 1, n = 1): $a_0 = \\frac{\\varepsilon_0h^2}{\\pi me^2} = 0.529\\,$Å, the Bohr radius. Hence $r_n = a_0\\frac{n^2}{Z}$ and $r_n \\propto n^2$.'],
            res: '$r_n = \\frac{\\varepsilon_0h^2}{\\pi me^2}\\frac{n^2}{Z} = 0.529\\frac{n^2}{Z}$ Å' },
          { h: 'Speed of the electron in the nth orbit', steps: [
            'From Bohr’s condition, $v_n = \\frac{nh}{2\\pi m r_n}$.',
            'Put $r_n = \\frac{\\varepsilon_0h^2n^2}{\\pi me^2Z}$: $v_n = \\frac{nh}{2\\pi m}\\cdot\\frac{\\pi me^2Z}{\\varepsilon_0h^2n^2}$.',
            'Simplify: $v_n = \\frac{e^2}{2\\varepsilon_0h}\\frac{Z}{n}$, which is the same as $v_n = \\frac{h}{2\\pi ma_0}\\frac{Z}{n}$.',
            'For hydrogen in the ground state this is about $2.19\\times10^6\\,\\text{m s}^{-1}$, about c/137. So $v_n \\propto \\frac{1}{n}$: the electron moves more slowly in outer orbits.'],
            res: '$v_n = \\frac{e^2}{2\\varepsilon_0h}\\frac{Z}{n} = 2.19\\times10^6\\frac{Z}{n}\\,\\text{m s}^{-1}$' },
          { h: 'Total energy of the electron in the nth orbit', steps: [
            'Kinetic energy: from the force equation, $mv_n^2 = \\frac{1}{4\\pi\\varepsilon_0}\\frac{Ze^2}{r_n}$, so $KE_n = \\frac{1}{2}mv_n^2 = \\frac{1}{8\\pi\\varepsilon_0}\\frac{Ze^2}{r_n}$.',
            'Potential energy of the electron in the field of the nucleus: $U_n = -\\frac{1}{4\\pi\\varepsilon_0}\\frac{Ze^2}{r_n} = -2KE_n$.',
            'Total energy: $E_n = KE_n + U_n = -\\frac{1}{8\\pi\\varepsilon_0}\\frac{Ze^2}{r_n} = -KE_n$.',
            'Put $r_n = \\frac{\\varepsilon_0h^2n^2}{\\pi me^2Z}$: $E_n = -\\frac{me^4}{8\\varepsilon_0^2h^2}\\frac{Z^2}{n^2}$.',
            'For hydrogen, $\\frac{me^4}{8\\varepsilon_0^2h^2} = 13.6\\,\\text{eV}$, so $E_n = -\\frac{13.6}{n^2}\\,\\text{eV}$: −13.6 eV, −3.4 eV, −1.51 eV, … The minus sign means the electron is bound.'],
            res: '$E_n = -\\frac{me^4}{8\\varepsilon_0^2h^2}\\frac{Z^2}{n^2} = -13.6\\frac{Z^2}{n^2}\\,\\text{eV}$' }
        ],
        ex: [
          ['Find the radius of the third orbit of hydrogen and the de Broglie wavelength of the electron in it.', 'r₃ = 0.529 × 3²/1 = <b>4.761 Å</b>.<br>2πr = nλ, so λ = 2πr₃/3 = 2 × 3.14 × 4.761 / 3 = <b>9.97 Å</b>.'],
          ['Find the first excitation energy and the ionisation energy of a doubly ionised lithium atom, Li²⁺ (Z = 3).', 'E₁ = −13.6 × 9/1 = −122.4 eV; E₂ = −13.6 × 9/4 = −30.6 eV.<br>First excitation energy = E₂ − E₁ = −30.6 − (−122.4) = <b>91.8 eV</b>.<br>Ionisation energy = 0 − E₁ = <b>122.4 eV</b> (ionisation potential 122.4 V).'],
          ['The total energy of the electron in a hydrogen atom is −3.4 eV. Find its kinetic and potential energy.', 'E = −KE, so KE = <b>3.4 eV</b>.<br>U = −2KE = <b>−6.8 eV</b>. (Check: 3.4 + (−6.8) = −3.4 eV.)']
        ],
        rules: [['Radius goes as n², speed as 1/n, energy as −1/n².', 'All three also depend on Z: r ∝ 1/Z, v ∝ Z, E ∝ Z².'], ['KE is positive, PE is twice as large and negative.', 'So the total energy is negative and equal to −KE.']],
        hooks: [['0.529, 2.19, 13.6', 'The three hydrogen ground-state numbers: radius in Å, speed in 10⁶ m s⁻¹, energy in eV.'], ['Ionisation = climb to zero', 'Ionisation energy from the ground state is just −E₁.']],
        mist: ['Forgetting Z² for He⁺ or Li²⁺ energies.', 'Writing the excitation energy as E₂ alone (it is E₂ − E₁).', 'Giving the ionisation potential in eV (potential is in volt, energy in eV).', 'Copying the speed in the first excited state from the book’s Table 9.1, which prints 2.19 × 10⁶ m s⁻¹: that is a misprint. Since v ∝ 1/n, v₂ = 1.095 × 10⁶ m s⁻¹, the value the book’s own Example 9.3 gets.'],
        board: 'A favourite 5-mark question: derive the radius and the energy of the nth orbit. Part I asks ratios (r ∝ n², E ∝ 1/n²), the speed ratio 1/137 and ionisation potentials; Part III asks numericals on radius, energy and excitation.',
        ask: ['1 mark: ionisation potential of hydrogen', '2 marks: define excitation energy', '3 marks: radius and energy of He⁺ in n = 2', '5 marks: derive the radius and energy of the nth orbit'],
        lab: 'atomlab'
      },
      {
        id: 'spectra', icon: '🌈', name: 'Hydrogen spectrum and limitations of the Bohr model', sec: '9.3.4',
        idea: '<p>Hot solids and liquids give a <b>continuous spectrum</b>. A hot gas of single atoms gives a <b>line spectrum</b>: a few bright lines at definite wavelengths, different for each element, like a fingerprint. This is how elements are identified in labs and in stars. An excited electron stays in its upper level only about 10⁻⁸ s before it drops back, sending out a photon.</p>' +
          '<p>For hydrogen, every line fits $\\frac{1}{\\lambda} = R\\left(\\frac{1}{n^2} - \\frac{1}{m^2}\\right)$ with m > n and the Rydberg constant R = 1.097 × 10⁷ m⁻¹. In Bohr’s picture the photon energy is $\\frac{hc}{\\lambda} = E_m - E_n$, which gives exactly this form. All lines that end on the same lower level n make one <b>series</b>.</p>' +
          '<ul><li><b>Lyman</b>: n = 1, m = 2, 3, …: ultraviolet.</li><li><b>Balmer</b>: n = 2, m = 3, 4, …: visible (Hα 656.3 nm is red).</li><li><b>Paschen</b>: n = 3, m = 4, 5, …: infrared.</li><li><b>Brackett</b>: n = 4: infrared. <b>Pfund</b>: n = 5: infrared.</li></ul>' +
          '<p><b>Limitations of the Bohr model</b>: (a) it works only for hydrogen and hydrogen-like atoms (one electron), not for atoms with more electrons; (b) it cannot explain the fine structure, the closely spaced lines seen inside one line; (c) it cannot explain why some lines are brighter than others; (d) it does not explain how electrons are distributed in the atom.</p>',
        fig: FIG_LEVELS, cap: 'Energy levels of hydrogen with the first lines of the Lyman, Balmer and Paschen series. Each arrow is one photon; the series is named by the level it ends on.',
        f: [['$\\frac{1}{\\lambda} = R\\left(\\frac{1}{n^2}-\\frac{1}{m^2}\\right)$', 'wavelength of a hydrogen line, m > n'], ['$R = 1.097\\times10^7\\,\\text{m}^{-1}$', 'Rydberg constant'], ['$\\frac{hc}{\\lambda} = E_m - E_n$', 'photon energy equals the gap between the levels'], ['Series limit', 'm → ∞: shortest wavelength of a series, λ = n²/R'], ['Lines from level n to ground', 'number of different lines = n(n − 1)/2'], ['Lifetime of an excited state', 'about 10⁻⁸ s']],
        ex: [
          ['Find the wavelength of the first line (Hα) of the Balmer series.', 'n = 2, m = 3.<br>1/λ = 1.097 × 10⁷ × (1/4 − 1/9) = 1.097 × 10⁷ × 5/36 = 1.524 × 10⁶ m⁻¹.<br>λ = 1/1.524 × 10⁶ = 6.563 × 10⁻⁷ m = <b>656.3 nm</b> (red light).'],
          ['Find the shortest and the longest wavelength of the Lyman series.', 'Shortest (m → ∞): 1/λ = R(1/1) so λ = 1/R = 1/1.097 × 10⁷ = <b>91.2 nm</b>.<br>Longest (m = 2): 1/λ = R(1 − 1/4) = 3R/4, so λ = 4/(3 × 1.097 × 10⁷) = <b>121.5 nm</b>. Both are ultraviolet.'],
          ['Hydrogen atoms are excited to n = 4. How many different spectral lines can they give as they return to the ground state?', 'Number of lines = n(n − 1)/2 = 4 × 3/2 = <b>6</b> (4→3, 4→2, 4→1, 3→2, 3→1, 2→1).']
        ],
        rules: [['The series is named by the lower level.', 'Balmer lines all end on n = 2, whatever level they start from.'], ['Largest m gives the shortest wavelength.', 'The series limit (m → ∞) is the shortest; m = n + 1 is the longest.']],
        hooks: [['Lyman, Balmer, Paschen, Brackett, Pfund', 'Order 1 to 5: “Lazy Boys Prefer Bread Pudding”.'], ['Ultraviolet, visible, then infrared', 'Bigger lower level, smaller gaps, longer waves.']],
        mist: ['Swapping n and m so that 1/λ comes out negative.', 'Saying the Balmer series is ultraviolet.', 'Listing “cannot explain the hydrogen spectrum” as a limitation: Bohr explains it; the limits are other atoms, fine structure and intensities.'],
        board: 'Part I asks which series is visible or the region of a series. Part II asks the limitations of Bohr’s model. Part III asks wavelengths of lines or series limits.',
        ask: ['1 mark: series in the visible region', '2 marks: limitations of the Bohr model', '3 marks: wavelength of Hα', '3 marks: shortest wavelength of a series'],
        lab: 'atomlab'
      },
      {
        id: 'nucleus', icon: '⚛️', name: 'The nucleus: composition, masses, size and density', sec: '9.4, 9.4.1 to 9.4.4',
        idea: '<p>A nucleus is made of <b>protons</b> (charge +e) and <b>neutrons</b> (no charge), together called <b>nucleons</b>. The <b>atomic number</b> Z is the number of protons, the <b>neutron number</b> N the number of neutrons, and the <b>mass number</b> A = Z + N. A nucleus is written ${}^{A}_{Z}\\text{X}$; for example ${}^{15}_{7}\\text{N}$ has 7 protons and 8 neutrons. A neutral atom has Z electrons.</p>' +
          '<ul><li><b>Isotopes</b>: same Z, different A, for example ¹H, ²H, ³H (protium, deuterium, tritium) or ¹²C, ¹³C, ¹⁴C. Same chemistry.</li><li><b>Isobars</b>: same A, different Z, for example ⁴⁰S, ⁴⁰Cl, ⁴⁰Ar, ⁴⁰K, ⁴⁰Ca.</li><li><b>Isotones</b>: same N, different Z, for example ¹²B and ¹³C (7 neutrons each).</li></ul>' +
          '<p>Nuclear masses are given in the <b>atomic mass unit</b>: 1 u is one twelfth of the mass of a carbon-12 atom, 1 u = 1.660 × 10⁻²⁷ kg, equivalent to about 931 MeV. Proton 1.007276 u, neutron 1.008665 u, hydrogen atom 1.007825 u, electron 0.00055 u. The atomic masses in the periodic table are averages over the isotopes, weighted by their abundance.</p>' +
          '<p>The radius of a nucleus is $R = R_0A^{1/3}$ with R₀ = 1.2 fm (1 fm = 10⁻¹⁵ m). So the volume is proportional to A, and the <b>density of nuclear matter</b> is the same for all nuclei: about 2.3 × 10¹⁷ kg m⁻³, some 10¹⁴ times that of water.</p>',
        fig: FIG_NUC, cap: 'A nucleus is written with A above and Z below the symbol. It is a tight cluster of protons and neutrons whose radius grows as the cube root of A.',
        f: [['$A = Z + N$', 'mass number = protons + neutrons'], ['${}^{A}_{Z}\\text{X}$', 'symbol of a nucleus'], ['$1\\,\\text{u} = 1.660\\times10^{-27}\\,\\text{kg}$', 'atomic mass unit: one twelfth of the mass of a ¹²C atom, about 931 MeV/c²'], ['$R = R_0A^{1/3},\\; R_0 = 1.2\\,\\text{fm}$', 'radius of a nucleus'], ['$\\rho = \\frac{3m}{4\\pi R_0^3} \\approx 2.3\\times10^{17}\\,\\text{kg m}^{-3}$', 'nuclear density, the same for all nuclei (m = mass of a nucleon)'], ['Average atomic mass', 'sum of (isotope mass × fractional abundance)']],
        der: [
          { h: 'Nuclear density is the same for every nucleus', steps: [
            'A nucleus of mass number A has mass M ≈ A m, where m is the mass of one nucleon (about 1 u).',
            'Its radius is $R = R_0A^{1/3}$, so its volume is $V = \\frac{4}{3}\\pi R^3 = \\frac{4}{3}\\pi R_0^3A$.',
            'Density: $\\rho = \\frac{M}{V} = \\frac{Am}{\\frac{4}{3}\\pi R_0^3A} = \\frac{3m}{4\\pi R_0^3}$. A cancels, so ρ does not depend on A.',
            'Numerically: $\\rho = \\frac{3\\times1.66\\times10^{-27}}{4\\times3.14\\times(1.2\\times10^{-15})^3} \\approx 2.3\\times10^{17}\\,\\text{kg m}^{-3}$.'],
            res: '$\\rho = \\frac{3m}{4\\pi R_0^3} \\approx 2.3\\times10^{17}\\,\\text{kg m}^{-3}$, independent of A.' }
        ],
        ex: [
          ['Find the radius of an aluminium nucleus ²⁷₁₃Al and compare it with that of a nucleus with A = 216.', 'R = 1.2 × 27^(1/3) = 1.2 × 3 = <b>3.6 fm</b>.<br>For A = 216: R = 1.2 × 216^(1/3) = 1.2 × 6 = 7.2 fm. Ratio = 3.6 : 7.2 = <b>1 : 2</b>.'],
          ['Boron has two isotopes: ¹⁰B (10.0129 u, 19.9%) and ¹¹B (11.0093 u, 80.1%). Find the average atomic mass.', 'Average = 0.199 × 10.0129 + 0.801 × 11.0093 = 1.9926 + 8.8184 = <b>10.81 u</b>.'],
          ['How many protons, neutrons and electrons are there in a neutral atom of ²³⁸₉₂U?', 'Z = 92 protons; N = A − Z = 238 − 92 = <b>146 neutrons</b>; a neutral atom has <b>92 electrons</b>.']
        ],
        rules: [['Radius goes as the cube root of A.', 'Eight times the nucleons gives only twice the radius.'], ['Isotones share N, not A.', 'Isobars share A; isotopes share Z. Check which number is the same.']],
        hooks: [['isotoPes, isobArs, isotoNes', 'P for same Protons, A for same A, N for same Neutrons.'], ['A cancels in density', 'Mass ∝ A and volume ∝ A, so every nucleus is equally dense.']],
        mist: ['Taking R ∝ A instead of A^(1/3).', 'Calling ¹⁴C and ¹⁴N isotopes (they are isobars).', 'Using the proton mass where the hydrogen atom mass 1.007825 u belongs (atomic-mass formulas).'],
        board: 'Part I asks R ∝ A^(1/3), nuclear density or isobars and isotones. Part II asks definitions with examples; Part III asks radius, density or average atomic mass.',
        ask: ['1 mark: example of isobars', '2 marks: define isotopes, isobars, isotones', '2 marks: define the atomic mass unit', '3 marks: show nuclear density is constant'],
        lab: 'isosort'
      },
      {
        id: 'binding', icon: '🧲', name: 'Mass defect, binding energy and the nuclear force', sec: '9.4.5, 9.4.6 and 9.5',
        idea: '<p>The mass of a nucleus is always <b>less</b> than the total mass of its separate protons and neutrons. The difference is the <b>mass defect</b> $\\Delta m = (Zm_p + Nm_n) - M$. This missing mass is the <b>binding energy</b>, $BE = \\Delta m\\,c^2$: the energy released when the nucleons come together, which is also the energy needed to pull the nucleus completely apart. With 1 u = 931 MeV, BE (MeV) = Δm (u) × 931. With atomic masses, use the hydrogen atom mass so that the electron masses cancel.</p>' +
          '<p>The <b>binding energy per nucleon</b> BE/A measures how tightly a nucleus is held. Its curve against A rises steeply for light nuclei (with a bump at ⁴He), is about 8.5 MeV for A from 40 to 120, has its <b>maximum of about 8.8 MeV at A = 56 (iron)</b>, and falls slowly to about 7.6 MeV for uranium.</p>' +
          '<p>Two inferences: a heavy nucleus that splits into two middle-sized nuclei (<b>fission</b>) and two light nuclei that join (<b>fusion</b>) both move towards the peak, so the products are more tightly bound and energy is released.</p>' +
          '<p>The <b>nuclear force</b> holds the nucleus together against the huge Coulomb repulsion of the protons (two protons 10⁻¹⁵ m apart repel with about 230 N). Its properties: (i) it is the strongest force in nature but has a very short range, a few fermi, and is negligible beyond that; (ii) it is attractive and nearly the same between p–p, p–n and n–n, so it does not depend on charge; (iii) it does not act on electrons, so it does not change the chemistry of atoms.</p>',
        fig: FIG_BE, cap: 'Binding energy per nucleon against mass number. The peak near iron-56 is why fusion of light nuclei and fission of heavy nuclei both release energy.',
        f: [['$\\Delta m = (Zm_p + Nm_n) - M$', 'mass defect of a nucleus of mass M'], ['$BE = \\Delta m\\,c^2$', 'binding energy'], ['$BE = [Zm_H + Nm_n - M_A]c^2$', 'binding energy using the atomic mass M_A and the hydrogen atom mass m_H'], ['$1\\,\\text{u}\\times c^2 = 931\\,\\text{MeV}$', 'energy of one atomic mass unit'], ['$\\overline{BE} = \\frac{BE}{A}$', 'average binding energy per nucleon; about 8.8 MeV at A = 56'], ['Nuclear force', 'strongest, short range (a few fm), attractive, charge independent, does not act on electrons']],
        der: [
          { h: 'Binding energy in terms of atomic masses', steps: [
            'Binding energy of the nucleus: $BE = [Zm_p + Nm_n - M_N]c^2$, where M_N is the nuclear mass.',
            'Tables give atomic masses. The atom has Z electrons, so $M_N = M_A - Zm_e$ (the tiny electron binding energy is ignored).',
            'Substitute: $BE = [Zm_p + Zm_e + Nm_n - M_A]c^2$.',
            'A hydrogen atom is one proton plus one electron, $m_H = m_p + m_e$, so $Zm_p + Zm_e = Zm_H$.',
            'Hence $BE = [Zm_H + Nm_n - M_A]c^2$, and with masses in u, BE in MeV = (mass defect in u) × 931.'],
            res: '$BE = [Zm_H + Nm_n - M_A]c^2$' }
        ],
        ex: [
          ['Find the binding energy and the binding energy per nucleon of ¹⁶₈O. Atomic mass of ¹⁶O = 15.994915 u, m_H = 1.007825 u, m_n = 1.008665 u.', 'Δm = 8 × 1.007825 + 8 × 1.008665 − 15.994915 = 8.062600 + 8.069320 − 15.994915 = <b>0.137005 u</b>.<br>BE = 0.137005 × 931 = <b>127.55 MeV</b>.<br>BE/A = 127.55/16 = <b>7.97 MeV per nucleon</b>.'],
          ['Find the binding energy of the deuteron ²₁H (atomic mass 2.014102 u).', 'Δm = 1.007825 + 1.008665 − 2.014102 = 0.002388 u.<br>BE = 0.002388 × 931 = <b>2.22 MeV</b> (only about 1.1 MeV per nucleon: loosely bound).'],
          ['Show that 1 u is equivalent to about 931 MeV.', 'E = mc² = 1.660 × 10⁻²⁷ × (3 × 10⁸)² = 1.494 × 10⁻¹⁰ J.<br>In MeV: 1.494 × 10⁻¹⁰ / 1.6 × 10⁻¹³ = 934 MeV, which is <b>about 931 MeV</b> with the exact values of c and e.']
        ],
        rules: [['Use atomic masses with m_H, nuclear masses with m_p.', 'Mixing them leaves Z electron masses in the answer.'], ['Higher BE/A means more stable.', 'Iron-56 is the most tightly bound; reactions that move towards A ≈ 56 release energy.']],
        hooks: [['Missing mass is binding glue', 'The nucleus weighs less than its parts by exactly BE/c².'], ['Iron sits on the hilltop', 'Light nuclei climb up by fusion, heavy nuclei climb up by fission.']],
        mist: ['Taking the mass defect as M − (Zm_p + Nm_n), which is negative.', 'Dividing BE by Z instead of A for BE per nucleon.', 'Saying the nuclear force is long range like gravity.'],
        board: 'Part III asks a binding energy numerical or the properties of the nuclear force; Part IV may ask the binding energy curve with its inferences. Part I asks the peak of the curve or the energy of 1 u.',
        ask: ['1 mark: nucleus with the highest BE/A', '2 marks: define mass defect and binding energy', '3 marks: BE per nucleon of ¹⁶O', '3 marks: properties of the nuclear force', '5 marks: binding energy curve and its inferences'],
        lab: 'nuclab'
      },
      {
        id: 'decaymodes', icon: '☢️', name: 'Radioactivity: alpha, beta and gamma decay', sec: '9.6, 9.6.1 to 9.6.3',
        idea: '<p><b>Radioactivity</b> was discovered by Henri Becquerel in 1896 and studied in detail by Marie and Pierre Curie. Unstable nuclei, mostly those with Z > 82 and some isotopes of lighter elements, change by themselves into other nuclei by giving out alpha (helium nuclei), beta (electrons or positrons) or gamma rays (high-energy photons). Only gamma rays are electromagnetic waves. Charge (Z) and mass number (A) are conserved in every decay.</p>' +
          '<p><b>Alpha decay</b>: ${}^{A}_{Z}\\text{X} \\rightarrow {}^{A-4}_{Z-2}\\text{Y} + {}^{4}_{2}\\text{He}$, for example ²³⁸U → ²³⁴Th + α. The energy released, the <b>Q value</b>, is $Q = (m_X - m_Y - m_{\\alpha})c^2$; decay happens by itself only if Q > 0. Since momentum is conserved, the light alpha particle carries away about 98% of Q. Americium-241 in smoke detectors ionises the air; smoke absorbs the alpha particles, the current falls and the alarm sounds.</p>' +
          '<p><b>Beta-minus decay</b>: ${}^{A}_{Z}\\text{X} \\rightarrow {}^{A}_{Z+1}\\text{Y} + e^- + \\bar{\\nu}$; inside, a neutron becomes a proton: $n \\rightarrow p + e^- + \\bar{\\nu}$ (example: ¹⁴C → ¹⁴N). <b>Beta-plus decay</b>: ${}^{A}_{Z}\\text{X} \\rightarrow {}^{A}_{Z-1}\\text{Y} + e^+ + \\nu$; a proton becomes a neutron (example: ²²Na → ²²Ne). A free neutron can beta-decay, but a free proton cannot, because the neutron is heavier.</p>' +
          '<p>The electrons from beta decay come out with all energies up to a maximum, not one fixed energy. To save energy and momentum, Pauli (1931) proposed a third particle, the <b>neutrino</b> (named by Fermi): no charge, very small mass, and it hardly interacts with matter; it was detected in 1956 by Reines and Cowan. In <b>gamma emission</b> an excited nucleus (lifetime about 10⁻¹¹ s) drops to a lower state and emits a photon of MeV energy: $^{A}_{Z}\\text{X}^* \\rightarrow {}^{A}_{Z}\\text{X} + \\gamma$, with A and Z unchanged.</p>',
        fig: FIG_MODES, cap: 'What each kind of decay does to the mass number A and the atomic number Z.',
        f: [['${}^{A}_{Z}\\text{X} \\rightarrow {}^{A-4}_{Z-2}\\text{Y} + {}^{4}_{2}\\text{He}$', 'alpha decay'], ['$Q = (m_X - m_Y - m_{\\alpha})c^2$', 'energy released in alpha decay; spontaneous only if Q > 0'], ['${}^{A}_{Z}\\text{X} \\rightarrow {}^{A}_{Z+1}\\text{Y} + e^- + \\bar{\\nu}$', 'beta-minus decay; n → p + e⁻ + antineutrino'], ['${}^{A}_{Z}\\text{X} \\rightarrow {}^{A}_{Z-1}\\text{Y} + e^+ + \\nu$', 'beta-plus decay; p → n + e⁺ + neutrino'], ['${}^{A}_{Z}\\text{X}^* \\rightarrow {}^{A}_{Z}\\text{X} + \\gamma$', 'gamma emission: no change in A or Z'], ['$\\frac{KE_{\\alpha}}{KE_Y} = \\frac{m_Y}{m_{\\alpha}}$', 'sharing of Q in alpha decay (equal and opposite momenta)']],
        ex: [
          ['²³⁸₉₂U decays through a series of alpha and beta-minus decays to ²⁰⁶₈₂Pb. How many of each are emitted?', 'Only alpha decay changes A: number of α = (238 − 206)/4 = <b>8</b>.<br>8 alphas lower Z by 16: 92 − 16 = 76. The final Z is 82, so Z must rise by 6: <b>6 beta-minus</b> decays.'],
          ['Find the Q value of ²²⁶₈₈Ra → ²²²₈₆Rn + α, and the kinetic energy of the alpha particle. Masses: Ra 226.025410 u, Rn 222.017578 u, He 4.002603 u.', 'Δm = 226.025410 − 222.017578 − 4.002603 = 0.005229 u.<br>Q = 0.005229 × 931 = <b>4.87 MeV</b>.<br>KE_α = Q × m_Rn/(m_Rn + m_α) = 4.87 × 222/226 = <b>4.78 MeV</b>; the radon nucleus recoils with only about 0.09 MeV.'],
          ['Complete: ¹⁴₆C → ? + e⁻ + ν̄.', 'A stays 14; Z rises by 1 to 7: the product is <b>¹⁴₇N</b>.']
        ],
        rules: [['Alpha: A − 4, Z − 2. Beta-minus: Z + 1. Beta-plus: Z − 1. Gamma: no change.', 'Count alphas from the change in A first, then fix Z with betas.'], ['The alpha particle gets almost all of Q.', 'Momenta are equal, so KE is shared in the inverse ratio of the masses.']],
        hooks: [['Alpha loses a helium', 'Take 4 from A and 2 from Z.'], ['Beta-minus: neutron turns proton', 'One more proton, same nucleons: Z up by 1.']],
        mist: ['Forgetting the antineutrino in β⁻ decay (or writing a neutrino).', 'Changing A in beta decay.', 'Saying gamma rays are charged particles.'],
        board: 'Part I asks how Z and A change, or the number of α and β in a series. Part II asks the decay equations or why the neutrino was proposed. Part III asks a Q value with the kinetic energy of the alpha.',
        ask: ['1 mark: change in Z in β⁻ decay', '2 marks: write the alpha decay equation', '2 marks: why the neutrino was proposed', '3 marks: Q value of an alpha decay'],
        lab: 'nuclab'
      },
      {
        id: 'decaylaw', icon: '⏳', name: 'Law of radioactive decay, half-life, mean life and carbon dating', sec: '9.6.4, 9.6.5 and 9.6.6',
        idea: '<p>Radioactive decay is random: we cannot say when a given nucleus will decay, only the chance per second. So the number decaying per second is proportional to the number N of undecayed nuclei present: $\\frac{dN}{dt} = -\\lambda N$, where λ is the <b>decay constant</b>. Solving it gives the <b>law of radioactive decay</b>, $N = N_0e^{-\\lambda t}$: N falls exponentially.</p>' +
          '<p>The <b>activity</b> R is the number of decays per second, $R = \\left|\\frac{dN}{dt}\\right| = \\lambda N$, so $R = R_0e^{-\\lambda t}$. Its SI unit is the <b>becquerel</b> (1 Bq = 1 decay per second). The older unit is the <b>curie</b>: 1 Ci = 3.7 × 10¹⁰ Bq (about the activity of 1 g of radium).</p>' +
          '<p>The <b>half-life</b> T½ is the time for half the nuclei to decay: $T_{1/2} = \\frac{0.6931}{\\lambda}$. After n half-lives, $N = \\frac{N_0}{2^n}$ and $R = \\frac{R_0}{2^n}$. A short half-life means a high activity and a bigger hazard. The <b>mean life</b> τ is the average life of a nucleus: $\\tau = \\frac{1}{\\lambda}$, so $T_{1/2} = 0.6931\\,\\tau$. (The integration that proves τ = 1/λ is marked not for examination in the book.)</p>' +
          '<p><b>Carbon dating</b>: cosmic rays keep making ¹⁴C in the air, so all living things have the same ¹⁴C/¹²C ratio, about 1.3 × 10⁻¹². When an organism dies, it stops taking in carbon and its ¹⁴C decays with T½ = 5730 years. Measuring the activity left in an old sample, $t = \\frac{1}{\\lambda}\\ln\\frac{R_0}{R}$, gives its age. Charcoal from Keezhadi in Tamil Nadu was dated this way to about 2200 to 2500 years old.</p>',
        fig: FIG_DECAY, cap: 'Exponential decay. After each half-life the number left is halved; at t = τ about 37% is left.',
        f: [['$\\frac{dN}{dt} = -\\lambda N$', 'rate of decay is proportional to the number present'], ['$N = N_0e^{-\\lambda t}$', 'law of radioactive decay'], ['$R = \\lambda N = R_0e^{-\\lambda t}$', 'activity'], ['$T_{1/2} = \\frac{\\ln 2}{\\lambda} = \\frac{0.6931}{\\lambda}$', 'half-life'], ['$N = \\frac{N_0}{2^n},\\; n = \\frac{t}{T_{1/2}}$', 'number left after n half-lives'], ['$\\tau = \\frac{1}{\\lambda},\\; T_{1/2} = 0.6931\\,\\tau$', 'mean life'], ['1 Bq, 1 Ci', '1 Bq = 1 decay per second; 1 Ci = 3.7 × 10¹⁰ Bq'], ['$t = \\frac{1}{\\lambda}\\ln\\frac{R_0}{R}$', 'age of a sample from its activity (carbon dating)']],
        der: [
          { h: 'Law of radioactive decay', steps: [
            'At time t let N nuclei be undecayed. In a short time dt, dN of them decay. The rate of decay is proportional to N: $\\frac{dN}{dt} = -\\lambda N$ (minus because N decreases).',
            'Separate the variables: $\\frac{dN}{N} = -\\lambda\\,dt$.',
            'Integrate from t = 0 (N = N₀) to time t (N): $\\int_{N_0}^{N}\\frac{dN}{N} = -\\lambda\\int_0^t dt$, so $\\ln\\frac{N}{N_0} = -\\lambda t$.',
            'Take the exponential: $N = N_0e^{-\\lambda t}$.',
            'Activity: $R = \\left|\\frac{dN}{dt}\\right| = \\lambda N = \\lambda N_0e^{-\\lambda t} = R_0e^{-\\lambda t}$, with $R_0 = \\lambda N_0$.'],
            res: '$N = N_0e^{-\\lambda t}$ and $R = R_0e^{-\\lambda t}$' },
          { h: 'Half-life and the number left after n half-lives', steps: [
            'At $t = T_{1/2}$, $N = \\frac{N_0}{2}$. Put this in the decay law: $\\frac{N_0}{2} = N_0e^{-\\lambda T_{1/2}}$.',
            'So $e^{\\lambda T_{1/2}} = 2$, and taking logs, $\\lambda T_{1/2} = \\ln 2$.',
            'Hence $T_{1/2} = \\frac{\\ln 2}{\\lambda} = \\frac{0.6931}{\\lambda}$.',
            'After one half-life N₀/2 is left, after two N₀/4, and after n half-lives $N = \\left(\\frac{1}{2}\\right)^nN_0$, where n = t/T½. In the same way $R = \\left(\\frac{1}{2}\\right)^nR_0$.',
            'Mean life $\\tau = \\frac{1}{\\lambda}$, so $T_{1/2} = 0.6931\\,\\tau$: the half-life is a little shorter than the mean life.'],
            res: '$T_{1/2} = \\frac{0.6931}{\\lambda} = 0.6931\\,\\tau$ and $N = \\frac{N_0}{2^n}$' }
        ],
        ex: [
          ['A sample has 10 000 ¹⁴C nuclei (T½ = 5730 years). How many are left after 22 920 years?', 'n = 22 920/5730 = 4 half-lives.<br>N = N₀/2⁴ = 10 000/16 = <b>625 nuclei</b>.'],
          ['Find the activity of 1 g of radium-226 (T½ = 1600 years; 1 year = 3.156 × 10⁷ s).', 'N = (1/226) × 6.02 × 10²³ = 2.664 × 10²¹ nuclei.<br>λ = 0.6931/(1600 × 3.156 × 10⁷) = 1.373 × 10⁻¹¹ s⁻¹.<br>R = λN = 1.373 × 10⁻¹¹ × 2.664 × 10²¹ = <b>3.66 × 10¹⁰ Bq</b>, about <b>1 Ci</b>, as the old definition of the curie says.'],
          ['The ¹⁴C activity of an old wooden tool is 70% of that of fresh wood. Find its age (T½ = 5730 years).', 'λ = 0.6931/5730 = 1.210 × 10⁻⁴ per year.<br>t = (1/λ) ln(R₀/R) = ln(1/0.7)/1.210 × 10⁻⁴ = 0.3567/1.210 × 10⁻⁴ = <b>2.95 × 10³ years</b> (about 2950 years).']
        ],
        rules: [['Half-life does not depend on how much you start with.', 'It depends only on the nucleus; temperature and pressure do not change it.'], ['Use N₀/2ⁿ only when t is a whole number of half-lives.', 'Otherwise use N = N₀e^(−λt) with λ = 0.6931/T½.']],
        hooks: [['Half, quarter, eighth', 'One, two, three half-lives leave 1/2, 1/4, 1/8.'], ['0.6931 links them all', 'T½ = 0.6931/λ = 0.6931 τ.']],
        mist: ['Writing T½ = λ/0.6931.', 'Thinking two half-lives remove the whole sample.', 'Mixing units: λ in s⁻¹ with t in years.'],
        board: 'Part IV asks the derivation of N = N₀e^(−λt) with half-life and mean life (5 marks). Part I asks fractions left after n half-lives and the curie; Part III asks activity and carbon dating numericals.',
        ask: ['1 mark: SI unit of activity', '2 marks: define half-life and mean life', '3 marks: carbon dating numerical', '5 marks: derive the law of radioactive decay and T½ = 0.6931/λ'],
        lab: 'decaylab'
      },
      {
        id: 'fission', icon: '🏭', name: 'Neutrons, nuclear fission and the nuclear reactor', sec: '9.6.7 and 9.7',
        idea: '<p><b>Discovery of the neutron</b>: Bothe and Becker (1930) found a very penetrating neutral radiation when beryllium was hit by alpha particles. Chadwick (1932) showed it was a neutral particle with a mass slightly more than the proton’s: the neutron. ${}^{9}_{4}\\text{Be} + {}^{4}_{2}\\text{He} \\rightarrow {}^{12}_{6}\\text{C} + {}^{1}_{0}\\text{n}$. A free neutron is unstable: within minutes (on average about a quarter of an hour) it decays into a proton, an electron and an antineutrino. Neutrons are called slow (0 to 1000 eV), fast (0.5 to 10 MeV) or thermal (about 0.025 eV, the energy at room temperature).</p>' +
          '<p><b>Nuclear fission</b> (Hahn and Strassmann, 1939): a heavy nucleus absorbs a slow neutron and splits into two nuclei of comparable mass with a large release of energy and a few neutrons. ²³⁵U absorbs a neutron, becomes an excited ²³⁶U* that splits in under 10⁻¹² s, for example $ {}^{235}_{92}\\text{U} + {}^{1}_{0}\\text{n} \\rightarrow {}^{141}_{56}\\text{Ba} + {}^{92}_{36}\\text{Kr} + 3\\,{}^{1}_{0}\\text{n} + Q$, with Q about 200 MeV. On average 2.5 neutrons come out per fission.</p>' +
          '<p>Each of these neutrons can cause another fission, so the number of fissions can grow as 1, 3, 9, 27, …: a <b>chain reaction</b>. If it is uncontrolled the energy comes out almost at once, as in an atom bomb. If it is controlled so that, on average, only one neutron from each fission causes the next fission, the energy comes out steadily, as in a reactor.</p>' +
          '<p>Parts of a <b>nuclear reactor</b> (the first was built by Fermi in 1942): <b>fuel</b>, usually uranium enriched to 2 to 4% of ²³⁵U (natural uranium has only 0.7%), with a neutron source such as beryllium mixed with polonium to start the reaction; <b>moderator</b>, heavy water or graphite, whose light nuclei slow the fast neutrons by collisions (a ball hitting an equal ball gives up most of its energy); <b>control rods</b> of cadmium or boron that absorb neutrons and keep the multiplication factor at one (critical), above one it is supercritical; <b>shielding</b>, a concrete wall 2 to 2.5 m thick against radiation; <b>cooling system</b>, water, heavy water or liquid sodium carrying heat to a steam generator that runs the turbine. India has 22 working reactors, including Kalpakkam and Kudankulam in Tamil Nadu.</p>',
        fig: FIG_REACTOR, cap: 'A nuclear power reactor. Control rods keep the chain reaction steady; the moderator slows neutrons; the coolant carries heat to make steam for the turbine.',
        f: [['${}^{9}_{4}\\text{Be} + {}^{4}_{2}\\text{He} \\rightarrow {}^{12}_{6}\\text{C} + {}^{1}_{0}\\text{n}$', 'Chadwick’s reaction that showed the neutron'], ['${}^{235}_{92}\\text{U} + {}^{1}_{0}\\text{n} \\rightarrow {}^{141}_{56}\\text{Ba} + {}^{92}_{36}\\text{Kr} + 3\\,{}^{1}_{0}\\text{n} + Q$', 'a typical fission of uranium-235'], ['Energy per fission', 'about 200 MeV (the mass defect is about 0.2253 u)'], ['Multiplication factor k', 'k = 1 critical (steady), k > 1 supercritical'], ['Thermal neutron', 'energy about 0.025 eV at room temperature'], ['Moderator, control rod', 'heavy water or graphite slows neutrons; cadmium or boron absorbs them']],
        ex: [
          ['Find the energy released by the fission of 1 g of ²³⁵U, taking 200 MeV per fission.', 'Number of nuclei = 6.02 × 10²³/235 = 2.56 × 10²¹.<br>Energy = 2.56 × 10²¹ × 200 = 5.12 × 10²³ MeV = 5.12 × 10²³ × 1.6 × 10⁻¹³ J = <b>8.2 × 10¹⁰ J</b> (about 2.3 × 10⁴ kWh).'],
          ['A reactor produces 100 MW of power. How many fissions of ²³⁵U take place each second (200 MeV each)?', 'Energy per fission = 200 × 1.6 × 10⁻¹³ = 3.2 × 10⁻¹¹ J.<br>Fissions per second = 10⁸ / 3.2 × 10⁻¹¹ = <b>3.1 × 10¹⁸</b>.'],
          ['Check the 200 MeV with the book’s masses: the masses before (²³⁵U + n) total 236.054398 u and after (Ba + Kr + 3n) 235.829095 u.', 'Δm = 236.054398 − 235.829095 = 0.225303 u.<br>Q = 0.225303 × 931 = <b>about 210 MeV</b>, which the book rounds to 200 MeV.']
        ],
        rules: [['Slow neutrons, not fast ones, split ²³⁵U best.', 'That is why the moderator slows the neutrons instead of stopping them.'], ['Control rods absorb, moderators slow.', 'Cadmium and boron absorb neutrons; heavy water and graphite only slow them down.']],
        hooks: [['Fuel, moderator, control, shield, coolant', '“Five parts keep the fire safe”: F, M, C, S, C.'], ['Billiard balls', 'A neutron loses most energy when it hits a nucleus of about its own mass, so light moderators work best.']],
        mist: ['Saying the moderator absorbs neutrons.', 'Saying natural uranium is mostly ²³⁵U (it is only 0.7%).', 'Writing that a chain reaction in a reactor has k > 1 when it runs steadily.', 'Mixing up the half-life and the mean life of a free neutron. The book quotes a half-life of 13 minutes, an older figure; today’s measured mean life is about 14.6 minutes (half-life about 10 minutes). If a question asks for the book’s value, write 13 minutes.'],
        board: 'Part IV asks the nuclear reactor with its parts (and diagram) or fission with chain reaction. Part II asks the role of the moderator or control rods; Part III asks the energy from fission of a given mass.',
        ask: ['1 mark: material used as moderator', '2 marks: what is a chain reaction', '3 marks: energy from 1 g of U-235', '5 marks: explain the parts of a nuclear reactor'],
        lab: 'reactororder'
      },
      {
        id: 'fusion', icon: '☀️', name: 'Nuclear fusion, energy of stars and elementary particles', sec: '9.8',
        idea: '<p><b>Nuclear fusion</b> is the joining of light nuclei (A below about 20) to form a heavier nucleus; the products are more tightly bound, so the lost mass appears as energy. Both nuclei are positive and repel strongly, so they must hit each other very fast: this needs temperatures of about 10⁷ K or more, which is why it is called <b>thermonuclear fusion</b>.</p>' +
          '<p><b>Energy of stars</b>: stars shine by thermonuclear fusion in their cores. The Sun’s core is at about 1.5 × 10⁷ K; it turns about 6 × 10¹¹ kg of hydrogen into helium every second and has enough hydrogen for about 5 billion more years, after which it will become a red giant that fuses helium into carbon. In the Sun this happens mainly by the <b>proton–proton chain</b> (described by Hans Bethe), whose net result is that four protons become one helium-4 nucleus with about 27 MeV released.</p>' +
          '<p><b>Elementary particles</b>: protons and neutrons are not fundamental. In 1964 Gell-Mann and Zweig proposed that they are made of <b>quarks</b>, found at SLAC in 1968. There are six quarks (up, down, charm, strange, top, bottom) and their antiparticles, all with fractional charges: up +2e/3, down −e/3. A proton is uud (charge +e) and a neutron is udd (charge 0). The electron is a fundamental particle.</p>' +
          '<p><b>Fundamental forces of nature</b>: gravitational, electromagnetic, strong nuclear and weak. The weak force has an even shorter range than the nuclear force; it causes beta decay and takes part in the energy production of stars.</p>',
        fig: FIG_PP, cap: 'The proton–proton chain that powers the Sun.',
        f: [['$^{1}_{1}\\text{H} + {}^{1}_{1}\\text{H} \\rightarrow {}^{2}_{1}\\text{H} + e^+ + \\nu$', 'step 1 of the p–p chain'], ['$^{1}_{1}\\text{H} + {}^{2}_{1}\\text{H} \\rightarrow {}^{3}_{2}\\text{He} + \\gamma$', 'step 2'], ['$^{3}_{2}\\text{He} + {}^{3}_{2}\\text{He} \\rightarrow {}^{4}_{2}\\text{He} + 2\\,{}^{1}_{1}\\text{H}$', 'step 3; net energy about 27 MeV'], ['Temperature for fusion', 'about 10⁷ K; the Sun’s core about 1.5 × 10⁷ K'], ['Quark charges', 'up +2e/3, down −e/3; proton uud, neutron udd'], ['Four fundamental forces', 'gravitational, electromagnetic, strong nuclear, weak']],
        ex: [
          ['Find the energy released when four hydrogen atoms (1.007825 u each) form one helium-4 atom (4.002603 u).', 'Δm = 4 × 1.007825 − 4.002603 = 4.031300 − 4.002603 = 0.028697 u.<br>E = 0.028697 × 931 = <b>26.7 MeV</b>, the “about 27 MeV” of the p–p chain.'],
          ['Using quark charges, show that the proton has charge +e and the neutron 0.', 'Proton uud: +2/3 + 2/3 − 1/3 = <b>+1</b>, that is +e.<br>Neutron udd: +2/3 − 1/3 − 1/3 = <b>0</b>.']
        ],
        rules: [['Fusion needs heat, fission needs slow neutrons.', 'Fusion nuclei must beat Coulomb repulsion; the neutron in fission has no charge to fight.'], ['Per kilogram, fusion of hydrogen gives more energy than fission.', 'But only 27 MeV per reaction against 200 MeV per fission: compare per unit mass, not per event.']],
        hooks: [['Four protons in, one helium out', 'The p–p chain in one line, with about 27 MeV.'], ['Up two-thirds, down minus one-third', 'uud adds to 1, udd adds to 0.']],
        mist: ['Saying the Sun shines by fission.', 'Giving quarks whole-number charges.', 'Calling the weak force the force that holds the nucleus together (that is the strong nuclear force).'],
        board: 'Part I asks the quark content of the proton, the temperature for fusion or the four forces. Part II asks why fusion needs a high temperature; Part III may ask energy released in a fusion reaction or the p–p chain.',
        ask: ['1 mark: quark structure of the neutron', '2 marks: why fusion needs a very high temperature', '3 marks: energy of the p–p chain', '3 marks: energy production in the Sun'],
        lab: 'nuclab'
      }
    ],
    sheet: [
      { h: 'Formulas', head: ['Quantity', 'Formula'], rows: [
        ['Speed in crossed fields', '$v = \\frac{E}{B}$'], ['Specific charge (Thomson)', '$\\frac{e}{m} = \\frac{E^2}{2VB^2} = \\frac{2yE}{Cl^2B^2}$'], ['Millikan: radius, charge', '$r = \\left[\\frac{9\\eta v}{2(\\rho-\\sigma)g}\\right]^{1/2},\\; q = \\frac{4\\pi r^3(\\rho-\\sigma)g}{3E}$'],
        ['Closest approach', '$r_0 = \\frac{1}{4\\pi\\varepsilon_0}\\frac{2Ze^2}{E_k}$'], ['Impact parameter', '$b = K\\cot\\frac{\\theta}{2}$'], ['Bohr radius, speed, energy', '$r_n = 0.529\\frac{n^2}{Z}$ Å, $v_n = 2.19\\times10^6\\frac{Z}{n}\\,\\text{m s}^{-1}$, $E_n = -13.6\\frac{Z^2}{n^2}\\,\\text{eV}$'],
        ['Hydrogen lines', '$\\frac{1}{\\lambda} = R\\left(\\frac{1}{n^2}-\\frac{1}{m^2}\\right)$'], ['Nuclear radius', '$R = 1.2\\,A^{1/3}\\,\\text{fm}$'], ['Binding energy', '$BE = [Zm_H + Nm_n - M_A]\\times931\\,\\text{MeV}$ (masses in u)'],
        ['Alpha decay Q', '$Q = (m_X - m_Y - m_{\\alpha})c^2$'], ['Decay law', '$N = N_0e^{-\\lambda t},\\; R = \\lambda N$'], ['Half-life, mean life', '$T_{1/2} = \\frac{0.6931}{\\lambda},\\; \\tau = \\frac{1}{\\lambda}$'], ['After n half-lives', '$N = \\frac{N_0}{2^n}$'], ['Age from activity', '$t = \\frac{1}{\\lambda}\\ln\\frac{R_0}{R}$']] },
      { h: 'Constants', head: ['Constant', 'Value'], rows: [
        ['Charge of electron e', '1.6 × 10⁻¹⁹ C'], ['Mass of electron', '9.1 × 10⁻³¹ kg = 0.00055 u'], ['Specific charge e/m', '1.76 × 10¹¹ C kg⁻¹'], ['Bohr radius a₀', '0.529 Å'], ['Ground-state energy of hydrogen', '−13.6 eV'], ['Rydberg constant R', '1.097 × 10⁷ m⁻¹'],
        ['Fine structure constant', 'about 1/137'], ['Atomic mass unit', '1 u = 1.660 × 10⁻²⁷ kg = 931 MeV/c²'], ['Proton, neutron, H atom', '1.007276 u, 1.008665 u, 1.007825 u'], ['R₀ (nuclear radius)', '1.2 fm'], ['Nuclear density', '2.3 × 10¹⁷ kg m⁻³'], ['Half-life of ¹⁴C', '5730 years']] },
      { h: 'Units', head: ['Quantity', 'Unit'], rows: [
        ['Activity', 'becquerel (Bq) = one decay per second; curie (Ci) = 3.7 × 10¹⁰ Bq'], ['Decay constant λ', 's⁻¹'], ['Half-life, mean life', 's (or min, years)'], ['Energy in atoms and nuclei', '1 eV = 1.6 × 10⁻¹⁹ J; 1 MeV = 1.6 × 10⁻¹³ J'], ['Nuclear size', '1 fermi (fm) = 10⁻¹⁵ m; 1 Å = 10⁻¹⁰ m'], ['Specific charge', 'C kg⁻¹']] },
      { h: 'Definitions', rows: [
        ['Specific charge', 'charge per unit mass of a particle, e/m'], ['Distance of closest approach', 'the least distance a head-on alpha particle reaches from the nucleus'], ['Impact parameter', 'perpendicular distance from the nucleus to the line of the incoming alpha velocity'],
        ['Excitation energy', 'energy to raise an electron from the ground state to an excited state'], ['Ionisation energy', 'energy to remove an electron from the ground state completely'], ['Isotopes, isobars, isotones', 'same Z; same A; same N'], ['Mass defect', 'sum of the masses of the nucleons minus the mass of the nucleus'],
        ['Binding energy', 'energy needed to separate a nucleus into its nucleons, Δm c²'], ['Half-life', 'time in which half the radioactive nuclei decay'], ['Mean life', 'average lifetime of a nucleus, 1/λ'], ['Activity', 'number of decays per second']] },
      { h: 'Laws and rules', rows: [
        ['Bohr’s quantum condition', 'angular momentum mvr = nh/2π; stationary orbits do not radiate; hν = E_m − E_n'], ['Law of radioactive decay', 'the rate of decay is proportional to the number of undecayed nuclei'], ['Alpha decay', 'A − 4, Z − 2'], ['Beta-minus, beta-plus', 'Z + 1, Z − 1; A unchanged'], ['Gamma emission', 'A and Z unchanged'],
        ['Binding energy curve', 'peak 8.8 MeV at A = 56; fission and fusion release energy'], ['Nuclear force', 'strongest, short range, attractive, charge independent']] }
    ],
    labs: [
      {
        id: 'atomlab', icon: '🧮', title: 'Electron and atom calculator', desc: 'Fresh numbers each time: Thomson’s e/m, Millikan’s charge, closest approach, and the Bohr radius, speed, energy and hydrogen wavelengths.', type: 'calc',
        gens: [
          { name: 'Thomson: e/m', gen: function (R) { var v = R.pick([1.0, 1.2, 1.5, 1.8, 2.0, 2.2]) * 1e7, B = R.pick([1, 1.5, 2, 2.5, 3]) * 1e-3, E = v * B, V = Math.round(v * v / (2 * 1.76e11)), em = v * v / (2 * V);
            return { q: 'In Thomson’s experiment the beam is undeflected when <b>E = ' + sci(E, 2) + ' V m⁻¹</b> and <b>B = ' + sci(B, 1) + ' T</b>. The electrons were accelerated through <b>' + V + ' V</b>. Find e/m as a number times 10¹¹ C kg⁻¹.', ans: em / 1e11, unit: '× 10¹¹ C kg⁻¹', dp: 3,
              steps: 'v = E/B = ' + sci(E, 2) + ' / ' + sci(B, 1) + ' = ' + sci(v, 2) + ' m s⁻¹.<br>e/m = v²/(2V) = (' + sci(v, 2) + ')² / (2 × ' + V + ') = <b>' + fm(em / 1e11, 3) + ' × 10¹¹ C kg⁻¹</b>.' }; } },
          { name: 'Millikan: charge', gen: function (R) { var n = R.int(1, 6), d = R.pick([1, 1.5, 2]), V = R.pick([200, 250, 400, 500, 600, 800]), E = V / (d / 100), W = n * 1.6e-19 * E, q = W / E;
            return { q: 'An oil drop is held still between plates <b>' + d + ' cm</b> apart with a potential difference of <b>' + V + ' V</b>. Its weight less buoyancy is <b>' + sci(W, 3) + ' N</b>. Find its charge as a number times 10⁻¹⁹ C.', ans: q / 1e-19, unit: '× 10⁻¹⁹ C', dp: 2,
              steps: 'E = V/d = ' + V + ' / ' + fm(d / 100, 3) + ' = ' + sci(E, 3) + ' V m⁻¹.<br>qE = weight − buoyancy, so q = ' + sci(W, 3) + ' / ' + sci(E, 3) + ' = <b>' + fm(q / 1e-19, 2) + ' × 10⁻¹⁹ C</b>.<br>That is q/e = ' + fm(q / 1.6e-19, 2) + ', so the drop carries ' + n + ' electron' + (n > 1 ? 's' : '') + '.' }; } },
          { name: 'Closest approach', gen: function (R) { var t = R.pick([['gold', 79], ['silver', 47], ['copper', 29], ['aluminium', 13], ['lead', 82]]), Ek = R.pick([2, 3, 4, 5, 5.5, 7.7]), r0 = 9e9 * 2 * t[1] * 1.6e-19 / (Ek * 1e6);
            return { q: 'An alpha particle of kinetic energy <b>' + Ek + ' MeV</b> moves head-on towards a ' + t[0] + ' nucleus (<b>Z = ' + t[1] + '</b>). Find the distance of closest approach in fermi (1 fm = 10⁻¹⁵ m). Take 1/(4πε₀) = 9 × 10⁹ N m² C⁻².', ans: r0 / 1e-15, unit: 'fm', dp: 2,
              steps: 'E_k = ' + Ek + ' × 10⁶ × 1.6 × 10⁻¹⁹ J.<br>r₀ = (1/4πε₀)(2Ze²/E_k) = 9 × 10⁹ × 2 × ' + t[1] + ' × 1.6 × 10⁻¹⁹ / (' + Ek + ' × 10⁶) = ' + sci(r0, 3) + ' m = <b>' + fm(r0 / 1e-15, 2) + ' fm</b>.' }; } },
          { name: 'Bohr: radius', gen: function (R) { var z = R.pick([[1, 'hydrogen atom'], [2, 'He⁺ ion'], [3, 'Li²⁺ ion']]), n = R.int(1, 5), r = 0.529 * n * n / z[0];
            return { q: 'Find the radius of orbit <b>n = ' + n + '</b> of the <b>' + z[1] + '</b> (Z = ' + z[0] + '). Take a₀ = 0.529 Å.', ans: r, unit: 'Å', dp: 3,
              steps: 'rₙ = a₀n²/Z = 0.529 × ' + (n * n) + ' / ' + z[0] + ' = <b>' + fm(r, 3) + ' Å</b>.' }; } },
          { name: 'Bohr: energy', gen: function (R) { var z = R.pick([[1, 'hydrogen atom'], [2, 'He⁺ ion'], [3, 'Li²⁺ ion']]), n = R.int(1, 5), E = -13.6 * z[0] * z[0] / (n * n), k = R.int(0, 1);
            if (k === 0) return { q: 'Find the total energy of the electron in orbit <b>n = ' + n + '</b> of the <b>' + z[1] + '</b> (Z = ' + z[0] + '). Give the sign.', ans: E, unit: 'eV', dp: 3, tol: 0.01,
              steps: 'Eₙ = −13.6 Z²/n² = −13.6 × ' + (z[0] * z[0]) + ' / ' + (n * n) + ' = <b>' + fm(E, 3) + ' eV</b>.' };
            return { q: 'How much energy is needed to remove the electron completely from orbit <b>n = ' + n + '</b> of the <b>' + z[1] + '</b> (Z = ' + z[0] + ')?', ans: -E, unit: 'eV', dp: 3, tol: 0.01,
              steps: 'Eₙ = −13.6 × ' + (z[0] * z[0]) + ' / ' + (n * n) + ' = ' + fm(E, 3) + ' eV.<br>Energy needed = 0 − Eₙ = <b>' + fm(-E, 3) + ' eV</b>.' }; } },
          { name: 'Bohr: speed', gen: function (R) { var z = R.pick([[1, 'hydrogen atom'], [2, 'He⁺ ion'], [3, 'Li²⁺ ion']]), n = R.int(1, 5), v = 2.19 * z[0] / n;
            return { q: 'Find the speed of the electron in orbit <b>n = ' + n + '</b> of the <b>' + z[1] + '</b> (Z = ' + z[0] + '), as a number times 10⁶ m s⁻¹. Ground-state speed in hydrogen = 2.19 × 10⁶ m s⁻¹.', ans: v, unit: '× 10⁶ m s⁻¹', dp: 3,
              steps: 'vₙ = 2.19 × 10⁶ × Z/n = 2.19 × 10⁶ × ' + z[0] + '/' + n + ' = <b>' + fm(v, 3) + ' × 10⁶ m s⁻¹</b>.' }; } },
          { name: 'Hydrogen line wavelength', gen: function (R) { var s = R.pick([[1, 'Lyman'], [2, 'Balmer'], [3, 'Paschen']]), n = s[0], m = n + R.int(1, 3), inv = 1.097e7 * (1 / (n * n) - 1 / (m * m)), lam = 1 / inv * 1e9;
            return { q: 'Find the wavelength of the hydrogen line for a jump from <b>m = ' + m + '</b> to <b>n = ' + n + '</b> (' + s[1] + ' series). R = 1.097 × 10⁷ m⁻¹. Give it in nm.', ans: lam, unit: 'nm', dp: 1, tol: 0.01,
              steps: '1/λ = R(1/n² − 1/m²) = 1.097 × 10⁷ × (1/' + (n * n) + ' − 1/' + (m * m) + ') = ' + sci(inv, 4) + ' m⁻¹.<br>λ = 1/' + sci(inv, 4) + ' = ' + sci(lam * 1e-9, 4) + ' m = <b>' + fm(lam, 1) + ' nm</b> (' + (n === 1 ? 'ultraviolet' : n === 2 ? 'visible or near ultraviolet' : 'infrared') + ').' }; } }
        ]
      },
      {
        id: 'nuclab', icon: '🔬', title: 'Nucleus and nuclear energy calculator', desc: 'New nuclei each time: nuclear radius, binding energy and BE per nucleon, the Q value and alpha energy of an alpha decay, and the energy from fission.', type: 'calc',
        gens: [
          { name: 'Nuclear radius', gen: function (R) { var p = R.pick([['²⁷₁₃Al', 27], ['⁵⁶₂₆Fe', 56], ['¹⁰⁷₄₇Ag', 107], ['¹⁹⁷₇₉Au', 197], ['²³⁸₉₂U', 238], ['¹⁶₈O', 16], ['⁴⁰₂₀Ca', 40], ['⁹⁰₄₀Zr', 90], ['²⁰⁸₈₂Pb', 208], ['⁶⁴₂₉Cu', 64]]), r = 1.2 * Math.pow(p[1], 1 / 3);
            return { q: 'Find the radius of the nucleus <b>' + p[0] + '</b>. Take R₀ = 1.2 fm.', ans: r, unit: 'fm', dp: 2,
              steps: 'R = R₀A^(1/3) = 1.2 × ' + p[1] + '^(1/3) = 1.2 × ' + fm(Math.pow(p[1], 1 / 3), 3) + ' = <b>' + fm(r, 2) + ' fm</b>.' }; } },
          { name: 'Binding energy', gen: function (R) { var p = R.pick(NUC), Z = p[2], N = p[3], A = Z + N, dm = Z * MH + N * MN - p[4], be = dm * 931, k = R.int(0, 1);
            var st = 'Δm = Z m_H + N m_n − M = ' + Z + ' × 1.007825 + ' + N + ' × 1.008665 − ' + p[4].toFixed(6) + ' = ' + dm.toFixed(6) + ' u.<br>BE = ' + dm.toFixed(6) + ' × 931 = ' + fm(be, 2) + ' MeV.';
            if (k === 0) return { q: 'Find the binding energy of <b>' + p[1] + '</b> (' + p[0] + '). Atomic mass = <b>' + p[4].toFixed(6) + ' u</b>, m_H = 1.007825 u, m_n = 1.008665 u, 1 u = 931 MeV.', ans: be, unit: 'MeV', dp: 2, tol: 0.01, steps: st.replace(fm(be, 2) + ' MeV.', '<b>' + fm(be, 2) + ' MeV</b>.') };
            return { q: 'Find the binding energy per nucleon of <b>' + p[1] + '</b> (' + p[0] + '). Atomic mass = <b>' + p[4].toFixed(6) + ' u</b>, m_H = 1.007825 u, m_n = 1.008665 u, 1 u = 931 MeV.', ans: be / A, unit: 'MeV', dp: 3, tol: 0.01, steps: st + '<br>BE/A = ' + fm(be, 2) + ' / ' + A + ' = <b>' + fm(be / A, 3) + ' MeV per nucleon</b>.' }; } },
          { name: 'Alpha decay: Q and KE', gen: function (R) { var p = R.pick(ALPHA), dm = p[2] - p[3] - MHE, Q = dm * 931, k = R.int(0, 1), A = p[4], ka = Q * (A - 4) / A;
            var st = 'Δm = ' + p[2].toFixed(6) + ' − ' + p[3].toFixed(6) + ' − 4.002603 = ' + dm.toFixed(6) + ' u.<br>Q = ' + dm.toFixed(6) + ' × 931 = ' + fm(Q, 3) + ' MeV.';
            if (k === 0) return { q: 'Find the Q value of the alpha decay <b>' + p[0] + ' → ' + p[1] + ' + ⁴₂He</b>. Atomic masses: ' + p[0] + ' = ' + p[2].toFixed(6) + ' u, ' + p[1] + ' = ' + p[3].toFixed(6) + ' u, ⁴₂He = 4.002603 u; 1 u = 931 MeV.', ans: Q, unit: 'MeV', dp: 3, tol: 0.01, steps: st.replace(fm(Q, 3) + ' MeV.', '<b>' + fm(Q, 3) + ' MeV</b>.') };
            return { q: 'In the alpha decay <b>' + p[0] + ' → ' + p[1] + ' + ⁴₂He</b>, find the kinetic energy of the alpha particle, using the mass numbers for the sharing. Atomic masses: ' + p[0] + ' = ' + p[2].toFixed(6) + ' u, ' + p[1] + ' = ' + p[3].toFixed(6) + ' u, ⁴₂He = 4.002603 u; 1 u = 931 MeV.', ans: ka, unit: 'MeV', dp: 3, tol: 0.01,
              steps: st + '<br>Equal and opposite momenta, so KE_α = Q × ' + (A - 4) + '/' + A + ' = <b>' + fm(ka, 3) + ' MeV</b>; the daughter recoils with ' + fm(Q - ka, 3) + ' MeV.' }; } },
          { name: 'Energy from fission', gen: function (R) { var m = R.pick([0.5, 1, 2, 2.5, 5, 10]), N = m / 235 * 6.02e23, E = N * 200 * 1.6e-13;
            return { q: 'Find the energy released when <b>' + m + ' g</b> of ²³⁵U undergoes complete fission, at 200 MeV per fission. Give it as a number times 10¹⁰ J. (N_A = 6.02 × 10²³)', ans: E / 1e10, unit: '× 10¹⁰ J', dp: 2,
              steps: 'N = (' + m + '/235) × 6.02 × 10²³ = ' + sci(N, 3) + ' nuclei.<br>E = ' + sci(N, 3) + ' × 200 × 1.6 × 10⁻¹³ J = ' + sci(E, 3) + ' J = <b>' + fm(E / 1e10, 2) + ' × 10¹⁰ J</b>.' }; } }
        ]
      },
      {
        id: 'decaylab', icon: '⏳', title: 'Radioactive decay calculator', desc: 'New samples each time: what is left after some half-lives, the decay constant and mean life, activity in becquerel or curie, and carbon dating.', type: 'calc',
        gens: [
          { name: 'Left after n half-lives', gen: function (R) { var s = R.pick([['iodine-131', 8, 'days'], ['radon-222', 3.8, 'days'], ['cobalt-60', 5.27, 'years'], ['nitrogen-13', 10, 'minutes'], ['carbon-14', 5730, 'years']]), n = R.int(1, 5), m0 = R.pick([8, 16, 32, 40, 64, 100, 128]), t = +(s[1] * n).toFixed(2), m = m0 / Math.pow(2, n);
            return { q: 'A sample has <b>' + m0 + ' mg</b> of ' + s[0] + ' (half-life <b>' + s[1] + ' ' + s[2] + '</b>). How much is left after <b>' + t + ' ' + s[2] + '</b>?', ans: m, unit: 'mg', dp: 3,
              steps: 'n = t/T½ = ' + t + '/' + s[1] + ' = ' + n + ' half-li' + (n > 1 ? 'ves' : 'fe') + '.<br>m = m₀/2ⁿ = ' + m0 + '/' + Math.pow(2, n) + ' = <b>' + fm(m, 3) + ' mg</b>.' }; } },
          { name: 'Decay constant and mean life', gen: function (R) { var T = R.pick([2, 5, 8, 10, 12, 20, 30, 45, 60]), k = R.int(0, 1), lam = 0.6931 / T, tau = T / 0.6931;
            if (k === 0) return { q: 'The half-life of a nuclide is <b>' + T + ' min</b>. Find its decay constant in min⁻¹.', ans: lam, unit: 'min⁻¹', dp: 4, tol: 0.01, steps: 'λ = 0.6931/T½ = 0.6931/' + T + ' = <b>' + fm(lam, 4) + ' min⁻¹</b>.' };
            return { q: 'The half-life of a nuclide is <b>' + T + ' min</b>. Find its mean life.', ans: tau, unit: 'min', dp: 2, tol: 0.01, steps: 'λ = 0.6931/' + T + ' = ' + fm(lam, 5) + ' min⁻¹.<br>τ = 1/λ = T½/0.6931 = ' + T + '/0.6931 = <b>' + fm(tau, 2) + ' min</b>.' }; } },
          { name: 'Activity', gen: function (R) { var a = R.int(1, 9), T = R.pick([1, 2, 5, 10, 15, 24]), N = a * 1e18, lam = 0.6931 / (T * 3600), Ra = lam * N, k = R.int(0, 1);
            var st = 'λ = 0.6931/(' + T + ' × 3600 s) = ' + sci(lam, 4) + ' s⁻¹.<br>R = λN = ' + sci(lam, 4) + ' × ' + a + ' × 10¹⁸ = ' + sci(Ra, 4) + ' Bq';
            if (k === 0) return { q: 'A sample has <b>' + a + ' × 10¹⁸</b> undecayed nuclei of a nuclide with half-life <b>' + T + ' h</b>. Find its activity as a number times 10¹³ Bq.', ans: Ra / 1e13, unit: '× 10¹³ Bq', dp: 3, tol: 0.01, steps: st + ' = <b>' + fm(Ra / 1e13, 3) + ' × 10¹³ Bq</b>.' };
            return { q: 'A sample has <b>' + a + ' × 10¹⁸</b> undecayed nuclei of a nuclide with half-life <b>' + T + ' h</b>. Find its activity in curie (1 Ci = 3.7 × 10¹⁰ Bq).', ans: Ra / 3.7e10, unit: 'Ci', dp: 1, tol: 0.01, steps: st + '.<br>In curie: ' + sci(Ra, 4) + ' / 3.7 × 10¹⁰ = <b>' + fm(Ra / 3.7e10, 1) + ' Ci</b>.' }; } },
          { name: 'Carbon dating', gen: function (R) { var f = R.pick([0.9, 0.8, 0.75, 0.7, 0.6, 0.5, 0.4, 0.3, 0.25, 0.2, 0.125]), lam = 0.6931 / 5730, t = Math.log(1 / f) / lam;
            return { q: 'The ¹⁴C activity of an ancient sample is <b>' + Math.round(f * 1000) / 10 + '%</b> of that of a living sample. Find its age in years (T½ of ¹⁴C = 5730 years).', ans: t, unit: 'years', dp: 0, tol: 0.01,
              steps: 'λ = 0.6931/5730 = ' + sci(lam, 4) + ' per year.<br>t = (1/λ) ln(R₀/R) = ln(1/' + f + ')/' + sci(lam, 4) + ' = ' + fm(Math.log(1 / f), 4) + '/' + sci(lam, 4) + ' = <b>' + fm(t, 0) + ' years</b>.' }; } }
        ]
      },
      {
        id: 'decaycurve', icon: '📉', title: 'Decay curve explorer', desc: 'Move the half-life and the time. Watch the fraction left, the decay constant and the mean life change on a live graph.', type: 'custom',
        html: function (S) {
          if (S.T == null) S.T = 4;
          if (S.t == null) S.t = 8;
          var row = function (k, lab, mn, mx, v) { return '<label class="oc-mono" style="font-size:12px;display:flex;flex-wrap:wrap;gap:6px 10px;align-items:center;margin:6px 0">' + lab + ' <input type="range" data-k="' + k + '" min="' + mn + '" max="' + mx + '" step="1" value="' + v + '" style="flex:1;max-width:320px;min-width:140px"><b data-show="' + k + '">' + v + '</b> h</label>'; };
          return row('T', 'Half-life T½', 1, 10, S.T) + row('t', 'Time t', 0, 30, S.t) +
            '<canvas id="dccv" style="width:100%;height:300px;background:#fff;border:1px solid var(--line);border-radius:14px;display:block"></canvas><div id="dcout" class="oc-out"></div>' +
            '<p class="oc-small" style="margin-top:6px">The orange curve is N/N₀ = e^(−λt). The dashed lines mark one, two and three half-lives; the dot is where you are.</p>';
        },
        update: function (S, api) {
          var c = api.$('#dccv'), o = api.$('#dcout'); if (!c || !o) return;
          var T = +S.T || 4, t = +S.t || 0, lam = 0.6931 / T, f = Math.exp(-lam * t), tau = 1 / lam;
          api.plot(c, { x: [0, 30], y: [0, 1.05], fns: [{ f: function (x) { return Math.exp(-lam * x); }, col: '#FF6B0A' }],
            segs: [1, 2, 3].map(function (k) { return { x1: k * T, y1: 0, x2: k * T, y2: Math.pow(0.5, k), col: '#5A6278', dash: [4, 3] }; }),
            pts: [{ x: t, y: f, col: '#0E3A8A', label: (f * 100).toFixed(1) + '% left' }, { x: tau, y: Math.exp(-1), col: '#C23A3A', label: 'τ' }] });
          o.innerHTML = '<div class="oc-scroll"><table class="oc-tbl">' +
            '<tr><td><b style="color:var(--navy)">Decay constant λ</b></td><td>0.6931/' + T + ' = ' + api.num(lam, 4) + ' h⁻¹</td></tr>' +
            '<tr><td><b style="color:var(--navy)">Mean life τ</b></td><td>1/λ = ' + api.num(tau, 2) + ' h (= 1.44 T½)</td></tr>' +
            '<tr><td><b style="color:var(--navy)">Half-lives gone</b></td><td>t/T½ = ' + api.num(t / T, 2) + '</td></tr>' +
            '<tr><td><b style="color:var(--navy)">Fraction left N/N₀</b></td><td>' + api.num(f, 4) + ' (' + api.num(f * 100, 1) + '%)</td></tr>' +
            '<tr><td><b style="color:var(--navy)">Decayed</b></td><td>' + api.num((1 - f) * 100, 1) + '%</td></tr></table></div>';
        }
      },
      {
        id: 'isosort', icon: '🧩', title: 'Isotopes, isobars or isotones?', desc: 'Sort each pair or group of nuclei by what they have in common.', type: 'sort',
        cats: ['Isotopes', 'Isobars', 'Isotones'],
        items: [
          ['¹₁H, ²₁H and ³₁H', 0, 'All have Z = 1 but different A: protium, deuterium and tritium.'],
          ['¹²₆C and ¹⁴₆C', 0, 'Both have 6 protons; ¹⁴C has two more neutrons.'],
          ['³⁵₁₇Cl and ³⁷₁₇Cl', 0, 'Same Z = 17, different A: the two isotopes that give chlorine its average mass of 35.45 u.'],
          ['²³⁵₉₂U and ²³⁸₉₂U', 0, 'Same Z = 92; only ²³⁵U fissions easily with slow neutrons.'],
          ['⁴⁰₁₈Ar and ⁴⁰₂₀Ca', 1, 'Same A = 40, different Z.'],
          ['¹⁴₆C and ¹⁴₇N', 1, 'Same A = 14. Beta-minus decay of ¹⁴C gives its isobar ¹⁴N.'],
          ['³₁H and ³₂He', 1, 'Same A = 3, Z = 1 and 2.'],
          ['⁴⁰₁₉K and ⁴⁰₂₀Ca', 1, 'Same A = 40, different Z.'],
          ['¹²₅B and ¹³₆C', 2, 'N = 12 − 5 = 7 and N = 13 − 6 = 7: same number of neutrons.'],
          ['¹³₆C and ¹⁴₇N', 2, 'Both have 7 neutrons (13 − 6 and 14 − 7).'],
          ['³⁰₁₄Si, ³¹₁₅P and ³²₁₆S', 2, 'Each has 16 neutrons.'],
          ['²₁H and ³₂He', 2, 'Each has one neutron.']
        ]
      },
      {
        id: 'reactororder', icon: '🏭', title: 'Inside a nuclear power reactor', desc: 'Put the stages in order, from the first neutron to electricity.', type: 'order',
        items: [
          'A neutron source such as beryllium mixed with polonium gives the first neutrons.',
          'A slow neutron is absorbed by a ²³⁵U nucleus, which becomes excited ²³⁶U*.',
          'The ²³⁶U* nucleus splits into two middle-sized nuclei, releasing about 200 MeV and 2 to 3 fast neutrons.',
          'The moderator (heavy water or graphite) slows the fast neutrons down by collisions.',
          'Control rods of cadmium or boron absorb the extra neutrons, so that one neutron per fission causes the next fission (critical).',
          'The coolant carries the heat from the core to the steam generator.',
          'The steam turns the turbine, which drives the generator to give electricity.'
        ],
        done: 'That is the path from one neutron to electric power. The concrete shielding around the core protects the workers all the time.'
      }
    ],
    quiz: [
      { t: 'MCQ', topic: 'electron', q: 'In Thomson’s experiment the electron beam passes undeflected through crossed electric and magnetic fields. Its speed is', o: ['E/B', 'B/E', 'EB', 'E²/B'], a: 0, why: 'The forces balance: eE = eBv, so v = E/B.' },
      { t: 'MCQ', topic: 'electron', q: 'The specific charge (e/m) of the electron is about', o: ['1.6 × 10⁻¹⁹ C kg⁻¹', '9.1 × 10⁻³¹ C kg⁻¹', '1.76 × 10¹¹ C kg⁻¹', '1.76 × 10⁻¹¹ C kg⁻¹'], a: 2, why: 'e/m = 1.6 × 10⁻¹⁹ / 9.1 × 10⁻³¹ ≈ 1.76 × 10¹¹ C kg⁻¹.' },
      { t: 'MCQ', topic: 'electron', q: 'Millikan found that the charges on oil drops were always', o: ['of any value at all', 'whole-number multiples of 1.6 × 10⁻¹⁹ C', 'multiples of 0.8 × 10⁻¹⁹ C', 'equal to 9.1 × 10⁻³¹ C'], a: 1, why: 'Charge is quantised: q = ne with e = 1.6 × 10⁻¹⁹ C.' },
      { t: 'MCQ', topic: 'models', q: 'Most alpha particles passing straight through a thin gold foil shows that', o: ['electrons are very heavy', 'the nucleus is negatively charged', 'the positive charge is spread through the atom', 'most of the atom is empty space'], a: 3, why: 'A particle meets almost nothing on most paths, so the atom is mostly empty, with a tiny nucleus.' },
      { t: 'MCQ', topic: 'models', q: 'For an alpha particle of kinetic energy E_k fired head-on at a nucleus, the distance of closest approach is proportional to', o: ['E_k', '1/E_k', 'E_k²', '1/E_k²'], a: 1, why: 'r₀ = (1/4πε₀)(2Ze²/E_k), so r₀ ∝ 1/E_k.' },
      { t: 'MCQ', topic: 'bohr', q: 'In the Bohr model, the radius of the nth orbit is proportional to', o: ['n', '1/n', '1/n²', 'n²'], a: 3, why: 'rₙ = a₀n²/Z, so doubling n makes the orbit four times larger.' },
      { t: 'MCQ', topic: 'bohr', q: 'The energy of the electron in the n = 2 orbit of hydrogen is', o: ['−3.4 eV', '−6.8 eV', '−1.51 eV', '−0.85 eV'], a: 0, why: 'E₂ = −13.6/2² = −3.4 eV.' },
      { t: 'MCQ', topic: 'bohr', q: 'The ratio of the speed of the electron in the ground state of hydrogen to the speed of light is about', o: ['1/137', '137', '1/1836', '1/2'], a: 0, why: 'v₁/c = α, the fine structure constant, about 1/137 (2.19 × 10⁶ / 3 × 10⁸).' },
      { t: 'MCQ', topic: 'bohr', q: 'The ionisation potential of a He⁺ ion in its ground state is', o: ['13.6 V', '27.2 V', '54.4 V', '122.4 V'], a: 2, why: 'Ionisation energy = 13.6 Z² = 13.6 × 4 = 54.4 eV, so the potential is 54.4 V.' },
      { t: 'MCQ', topic: 'spectra', q: 'The Balmer series of hydrogen lies in the', o: ['ultraviolet region', 'visible region', 'infrared region', 'X-ray region'], a: 1, why: 'Balmer lines end on n = 2; Hα (656 nm) and the next few lines are visible.' },
      { t: 'MCQ', topic: 'spectra', q: 'The shortest wavelength of the Lyman series is about', o: ['91.2 nm', '121.5 nm', '656.3 nm', '364.6 nm'], a: 0, why: 'Series limit: λ = 1/R = 1/1.097 × 10⁷ m = 91.2 nm.' },
      { t: 'MCQ', topic: 'spectra', q: 'Hydrogen atoms excited to n = 4 return to the ground state. The number of different spectral lines possible is', o: ['3', '4', '6', '10'], a: 2, why: 'n(n − 1)/2 = 4 × 3/2 = 6.' },
      { t: 'MCQ', topic: 'nucleus', q: 'The radius of a nucleus of mass number 64 is (R₀ = radius constant)', o: ['4R₀', '8R₀', '16R₀', '64R₀'], a: 0, why: 'R = R₀A^(1/3) = R₀ × 64^(1/3) = 4R₀.' },
      { t: 'MCQ', topic: 'nucleus', q: 'The density of nuclear matter is about', o: ['10³ kg m⁻³', '10¹⁰ kg m⁻³', '2.3 × 10¹⁷ kg m⁻³', '10³⁰ kg m⁻³'], a: 2, why: 'ρ = 3m/(4πR₀³) ≈ 2.3 × 10¹⁷ kg m⁻³, the same for all nuclei.' },
      { t: 'MCQ', topic: 'nucleus', q: '¹⁴₆C and ¹⁴₇N are', o: ['isotopes', 'isobars', 'isotones', 'identical nuclei'], a: 1, why: 'They have the same mass number A = 14 but different Z.' },
      { t: 'MCQ', topic: 'binding', q: 'The binding energy per nucleon is largest for', o: ['⁴He', '¹²C', '⁵⁶Fe', '²³⁸U'], a: 2, why: 'The curve peaks at about 8.8 MeV near A = 56 (iron).' },
      { t: 'MCQ', topic: 'binding', q: 'One atomic mass unit is equivalent to an energy of about', o: ['0.511 MeV', '93.1 MeV', '9.31 MeV', '931 MeV'], a: 3, why: '1 u × c² = 1.66 × 10⁻²⁷ × 9 × 10¹⁶ J ≈ 931 MeV.' },
      { t: 'MCQ', topic: 'decaymodes', q: 'In beta-minus decay', o: ['A decreases by 4 and Z by 2', 'A stays the same and Z increases by 1', 'A stays the same and Z decreases by 1', 'A and Z both stay the same'], a: 1, why: 'A neutron becomes a proton: n → p + e⁻ + ν̄, so Z rises by 1 and A is unchanged.' },
      { t: 'MCQ', topic: 'decaymodes', q: '²³⁸₉₂U decays to ²⁰⁶₈₂Pb. The numbers of alpha and beta-minus particles given out are', o: ['6 α and 8 β', '8 α and 4 β', '8 α and 6 β', '10 α and 6 β'], a: 2, why: 'α = (238 − 206)/4 = 8, lowering Z to 76; to reach 82 needs 6 β⁻.' },
      { t: 'MCQ', topic: 'decaylaw', q: 'After three half-lives, the fraction of a radioactive sample left undecayed is', o: ['1/3', '1/6', '1/9', '1/8'], a: 3, why: 'Each half-life halves what is left: (1/2)³ = 1/8.' },
      { t: 'MCQ', topic: 'decaylaw', q: 'The half-life T½ and the mean life τ are related by', o: ['τ = 0.6931 T½', 'τ = T½', 'T½ = 2τ', 'T½ = 0.6931 τ'], a: 3, why: 'T½ = 0.6931/λ and τ = 1/λ, so T½ = 0.6931 τ.' },
      { t: 'MCQ', topic: 'fission', q: 'In a nuclear reactor the moderator is used to', o: ['absorb the extra neutrons', 'carry the heat away', 'stop radiation leaking out', 'slow down the fast neutrons'], a: 3, why: 'Heavy water or graphite slows neutrons by collisions so they can cause fission of ²³⁵U.' },
      { t: 'AR', topic: 'binding', as: 'Energy is released when a heavy nucleus such as ²³⁵U splits into two middle-sized nuclei.', re: 'Middle-sized nuclei have a larger binding energy per nucleon than heavy nuclei.', a: 0, why: 'The products are more tightly bound, so the total binding energy rises and the difference is released. R explains A.' },
      { t: 'AR', topic: 'models', as: 'Thomson’s atom model cannot explain the large-angle scattering of alpha particles.', re: 'By Earnshaw’s theorem, a system of static charges cannot be in stable equilibrium.', a: 1, why: 'Both are true. A fails because the spread-out positive charge cannot turn an alpha particle back; R is a different failure (instability), so it does not explain A.' },
      { t: 'AR', topic: 'nucleus', as: 'The density of nuclear matter is the same for all nuclei.', re: 'The radius of a nucleus is directly proportional to its mass number.', a: 2, why: 'A is true. R is false: R = R₀A^(1/3), so volume, not radius, is proportional to A.' },
      { t: 'AR', topic: 'decaylaw', as: 'The half-life of a radioactive sample depends on the amount of the sample.', re: 'The activity of a sample is proportional to the number of undecayed nuclei present.', a: 3, why: 'A is false: T½ = 0.6931/λ depends only on the nuclide. R is true: R = λN.' },
      { t: 'SA', m: 2, topic: 'electron', q: 'State any four properties of cathode rays.', sol: '<ol><li>They travel in straight lines, with speeds up to about one tenth of the speed of light.</li><li>They are deflected by electric and magnetic fields (they are negatively charged electrons).</li><li>They heat the objects they strike, affect photographic plates and cause fluorescence.</li><li>They produce X-rays when they strike a target of high atomic weight, and they ionise the gas they pass through.</li></ol>' },
      { t: 'SA', m: 2, topic: 'models', q: 'What is meant by the impact parameter? How does the scattering angle depend on it?', sol: 'The impact parameter b is the perpendicular distance between the centre of the nucleus and the line of the initial velocity of the alpha particle.<br>b = K cot(θ/2): the smaller the impact parameter, the larger the scattering angle θ. For b = 0 (head-on) the alpha particle turns back (θ = 180°).' },
      { t: 'SA', m: 2, topic: 'bohr', q: 'Define excitation energy and ionisation potential. Give their values for hydrogen.', sol: 'Excitation energy: the energy needed to raise an electron from the ground state to an excited state. First excitation energy of hydrogen = E₂ − E₁ = −3.4 − (−13.6) = 10.2 eV.<br>Ionisation potential: the potential through which an electron must be accelerated to gain enough energy to remove the electron from the ground state of the atom. For hydrogen it is 13.6 V.' },
      { t: 'SA', m: 2, topic: 'spectra', q: 'State the limitations of the Bohr atom model.', sol: '<ol><li>It applies only to hydrogen and hydrogen-like atoms (with one electron), not to atoms with more electrons.</li><li>It cannot explain the fine structure of spectral lines.</li><li>It cannot explain why some spectral lines are more intense than others.</li><li>It does not explain how the electrons are distributed in the atom.</li></ol>' },
      { t: 'SA', m: 2, topic: 'nucleus', q: 'Define isotopes, isobars and isotones with one example each.', sol: 'Isotopes: same atomic number Z, different mass number A, for example ¹²₆C and ¹⁴₆C.<br>Isobars: same mass number A, different Z, for example ⁴⁰₁₈Ar and ⁴⁰₂₀Ca.<br>Isotones: same number of neutrons N, for example ¹²₅B and ¹³₆C (7 neutrons each).' },
      { t: 'SA', m: 2, topic: 'binding', q: 'Define mass defect and binding energy of a nucleus.', sol: 'Mass defect: the difference between the total mass of the separate nucleons and the mass of the nucleus, Δm = (Zm_p + Nm_n) − M.<br>Binding energy: the energy equivalent of the mass defect, BE = Δm c². It is the energy needed to separate the nucleus into its protons and neutrons (or the energy released when they combine).' },
      { t: 'SA', m: 2, topic: 'decaymodes', q: 'Why did Pauli propose the neutrino in beta decay?', sol: 'In beta decay the emitted electrons have a continuous range of kinetic energies up to a maximum, though the energy released is fixed. If only two particles were produced, the electron would always have the same energy. Pauli (1931) proposed a third particle, the neutrino (no charge, very small mass, very weak interaction), which carries away the missing energy and momentum, so energy and momentum are conserved.' },
      { t: 'SA', m: 2, topic: 'fission', q: 'What is the function of the moderator and the control rods in a nuclear reactor? Name a material for each.', sol: 'Moderator: slows down the fast neutrons from fission to thermal speeds by collisions, so they can cause further fission of ²³⁵U. Materials: heavy water or graphite.<br>Control rods: absorb neutrons and keep the multiplication factor at one, so the chain reaction stays steady. Materials: cadmium or boron.' },
      { t: 'SA', m: 2, topic: 'fusion', q: 'Why is a very high temperature needed for nuclear fusion?', sol: 'Both nuclei are positively charged and repel each other strongly. To come within the short range of the nuclear force (a few fm) they must collide with very large kinetic energy. Such energies are reached only at temperatures of about 10⁷ K, so fusion is called thermonuclear fusion.' },
      { t: 'SA', m: 3, topic: 'electron', q: 'An oil drop of mass 2.04 × 10⁻¹⁵ kg is held stationary between two horizontal plates 2.0 cm apart when the potential difference is 500 V. Ignoring buoyancy, find the charge on the drop and the number of excess electrons (g = 9.8 m s⁻²).', sol: 'E = V/d = 500 / 0.02 = 2.5 × 10⁴ V m⁻¹.<br>Weight mg = 2.04 × 10⁻¹⁵ × 9.8 = 2.0 × 10⁻¹⁴ N.<br>For balance qE = mg, so q = 2.0 × 10⁻¹⁴ / 2.5 × 10⁴ = <b>8.0 × 10⁻¹⁹ C</b>.<br>n = q/e = 8.0 × 10⁻¹⁹ / 1.6 × 10⁻¹⁹ = <b>5 electrons</b>.' },
      { t: 'SA', m: 3, topic: 'bohr', q: 'Find the radius and the total energy of the electron in the second orbit of a He⁺ ion. Also find its kinetic energy.', sol: 'Z = 2, n = 2.<br>r₂ = a₀n²/Z = 0.529 × 4/2 = <b>1.058 Å</b>.<br>E₂ = −13.6 Z²/n² = −13.6 × 4/4 = <b>−13.6 eV</b>.<br>KE = −E = <b>13.6 eV</b> (and PE = −27.2 eV).' },
      { t: 'SA', m: 3, topic: 'spectra', q: 'Calculate the wavelength of the first line and the series limit of the Balmer series (R = 1.097 × 10⁷ m⁻¹).', sol: 'First line (m = 3 → n = 2): 1/λ = R(1/4 − 1/9) = 1.097 × 10⁷ × 5/36 = 1.524 × 10⁶ m⁻¹, so λ = <b>656.3 nm</b>.<br>Series limit (m → ∞): 1/λ = R/4, λ = 4/R = 4/1.097 × 10⁷ = <b>364.6 nm</b>.' },
      { t: 'SA', m: 3, topic: 'binding', q: 'Calculate the binding energy per nucleon of ¹⁶₈O. Atomic mass of ¹⁶O = 15.994915 u, m_H = 1.007825 u, m_n = 1.008665 u, 1 u = 931 MeV.', sol: 'Δm = 8 m_H + 8 m_n − M = 8 × 1.007825 + 8 × 1.008665 − 15.994915<br>= 8.062600 + 8.069320 − 15.994915 = 0.137005 u.<br>BE = 0.137005 × 931 = 127.55 MeV.<br>BE/A = 127.55/16 = <b>7.97 MeV per nucleon</b>.' },
      { t: 'SA', m: 3, topic: 'binding', q: 'State the properties of the nuclear force.', sol: '<ol><li>It is the strongest force in nature, much stronger than the Coulomb force between protons.</li><li>It has a very short range, a few fermi (10⁻¹⁵ m); beyond that it is negligible.</li><li>It is attractive and nearly the same between proton–proton, proton–neutron and neutron–neutron: it does not depend on charge.</li><li>It does not act on electrons, so it does not affect the chemical properties of atoms.</li></ol>' },
      { t: 'SA', m: 3, topic: 'decaymodes', q: 'Find the Q value of the alpha decay ²²⁶₈₈Ra → ²²²₈₆Rn + ⁴₂He and the kinetic energy of the alpha particle. Atomic masses: Ra 226.025410 u, Rn 222.017578 u, He 4.002603 u.', sol: 'Δm = 226.025410 − 222.017578 − 4.002603 = 0.005229 u.<br>Q = 0.005229 × 931 = <b>4.87 MeV</b>.<br>The momenta are equal and opposite, so the KE is shared in the inverse ratio of the masses: KE_α = Q × 222/226 = <b>4.78 MeV</b>. The Rn nucleus gets only about 0.09 MeV.' },
      { t: 'SA', m: 3, topic: 'decaylaw', q: 'One gram of carbon from a living tree gives 14.4 decays per minute, while one gram of carbon from an old wooden beam gives 3.6 decays per minute. Find the age of the beam (T½ of ¹⁴C = 5730 years).', sol: 'R/R₀ = 3.6/14.4 = 1/4 = (1/2)².<br>So two half-lives have passed: t = 2 × 5730 = <b>11 460 years</b>.<br>(Check with the formula: t = (1/λ) ln 4 = 5730 × 1.3863/0.6931 = 11 460 years.)' },
      { t: 'SA', m: 3, topic: 'fission', q: 'Calculate the energy released by the fission of 1 g of ²³⁵U in joule and in kWh, taking 200 MeV per fission.', sol: 'Number of nuclei N = 6.02 × 10²³/235 = 2.56 × 10²¹.<br>E = 2.56 × 10²¹ × 200 MeV = 5.12 × 10²³ MeV = 5.12 × 10²³ × 1.6 × 10⁻¹³ J = <b>8.2 × 10¹⁰ J</b>.<br>In kWh: 8.2 × 10¹⁰ / 3.6 × 10⁶ = <b>2.3 × 10⁴ kWh</b>.' },
      { t: 'SA', m: 5, topic: 'electron', q: 'Describe Thomson’s experiment to find the specific charge of the electron and derive the expression for e/m.', sol: '<b>Apparatus</b> [Diagram: discharge tube with cathode C, anode A with pinhole, two parallel deflecting plates, magnetic field perpendicular to the electric field, zinc sulphide screen with spots O and P]. Electrons from the cathode are accelerated by a potential V and pass as a narrow beam through the pinhole in A. Between the plates there is an electric field E, and the tube is between magnet poles giving a field B perpendicular to E and to the beam. The beam strikes the ZnS screen and makes a bright spot.<br><b>Speed</b>: with E alone the spot moves from O to P. B is then adjusted till the spot comes back to O. The forces balance: eE = eBv, so v = E/B.<br><b>e/m</b>: the electron gained kinetic energy from the accelerating potential: eV = ½mv², so e/m = v²/(2V). Put v = E/B: <b>e/m = E²/(2VB²)</b>.<br><b>Second method</b>: with E alone, acceleration a = eE/m for a time t = l/v, so the deflection y′ = ½(e/m)(E l²/v²) = ½(e/m)(l²B²/E). The screen deflection y = Cy′, so e/m = 2yE/(Cl²B²).<br><b>Result</b>: e/m ≈ 1.76 × 10¹¹ C kg⁻¹, the same whatever gas or electrode is used, so electrons are present in all atoms.' },
      { t: 'SA', m: 5, topic: 'bohr', q: 'Using Bohr’s postulates, derive expressions for the radius and the total energy of the electron in the nth orbit of a hydrogen-like atom.', sol: '<b>Postulates</b>: circular orbits with Coulomb force as the centripetal force; angular momentum mvr = nh/2π in stationary orbits, where there is no radiation; hν = E_m − E_n for a jump. [Diagram: nucleus +Ze with orbits n = 1, 2, 3.]<br><b>Radius</b>: (1/4πε₀)(Ze²/rₙ²) = mvₙ²/rₙ. Multiply by m rₙ³: Ze²m rₙ/(4πε₀) = (m vₙ rₙ)² = n²h²/4π². So <b>rₙ = (ε₀h²/πme²)(n²/Z) = a₀n²/Z</b>, with a₀ = 0.529 Å. Hence rₙ ∝ n².<br><b>Energy</b>: KE = ½mvₙ² = (1/8πε₀)(Ze²/rₙ); PE = −(1/4πε₀)(Ze²/rₙ) = −2KE. Total Eₙ = KE + PE = −(1/8πε₀)(Ze²/rₙ). Substituting rₙ: <b>Eₙ = −(me⁴/8ε₀²h²)(Z²/n²)</b>.<br>For hydrogen, Eₙ = −13.6/n² eV: −13.6 eV, −3.4 eV, −1.51 eV, … The negative sign shows the electron is bound to the nucleus.' },
      { t: 'SA', m: 5, topic: 'models', q: 'Describe Rutherford’s alpha particle scattering experiment. Give its observations, conclusions and drawbacks, and obtain the distance of closest approach.', sol: '<b>Experiment</b> [Diagram: source of alpha particles, lead collimator, thin gold foil, movable zinc sulphide detector around the foil]. A narrow beam of alpha particles strikes a thin gold foil and the scattered particles are counted at different angles.<br><b>Observations</b>: most pass straight through; some deviate through small angles; a very few (about 1 in a thousand or fewer) are deflected by more than 90°, some almost back.<br><b>Conclusions</b>: the atom is mostly empty; the positive charge and almost all the mass are in a tiny nucleus (10⁻¹⁴ to 10⁻¹⁵ m); electrons revolve round it.<br><b>Closest approach</b>: for a head-on alpha particle, KE becomes PE at r₀: E_k = (1/4πε₀)(2e)(Ze)/r₀, so <b>r₀ = (1/4πε₀)(2Ze²/E_k)</b>. Impact parameter b = K cot(θ/2).<br><b>Drawbacks</b>: an accelerating (revolving) electron should radiate energy and spiral into the nucleus, so the atom would be unstable; it predicts a continuous spectrum, while hydrogen gives a line spectrum.' },
      { t: 'SA', m: 5, topic: 'decaylaw', q: 'Derive the law of radioactive decay. Obtain the relation between half-life and decay constant, and show that after n half-lives N = N₀/2ⁿ. A nuclide has T½ = 10 min: what fraction is left after 1 hour?', sol: '<b>Decay law</b>: the rate of decay is proportional to the number N of undecayed nuclei: dN/dt = −λN. So dN/N = −λ dt. Integrating from N₀ at t = 0 to N at t: ln(N/N₀) = −λt, so <b>N = N₀e^(−λt)</b>. Activity R = λN = R₀e^(−λt). [Sketch: exponential N against t.]<br><b>Half-life</b>: at t = T½, N = N₀/2: N₀/2 = N₀e^(−λT½), so e^(λT½) = 2, λT½ = ln 2, <b>T½ = 0.6931/λ</b>. With mean life τ = 1/λ, T½ = 0.6931τ.<br><b>n half-lives</b>: after each T½ the number halves: N₀/2, N₀/4, …, so <b>N = N₀/2ⁿ</b> with n = t/T½.<br><b>Numerical</b>: n = 60/10 = 6, so N/N₀ = 1/2⁶ = <b>1/64</b>. Also λ = 0.6931/10 = 0.0693 min⁻¹.' },
      { t: 'SA', m: 5, topic: 'fission', q: 'What is nuclear fission? Explain the chain reaction, and describe the main parts of a nuclear reactor with their functions.', sol: '<b>Fission</b>: a heavy nucleus absorbs a slow neutron and splits into two nuclei of comparable mass, releasing about 200 MeV and 2 to 3 neutrons: ²³⁵U + n → ¹⁴¹Ba + ⁹²Kr + 3n + Q.<br><b>Chain reaction</b>: the neutrons released cause more fissions (1, 3, 9, 27, …). Uncontrolled, it releases energy almost at once (atom bomb); controlled with one neutron per fission going on (k = 1), it gives steady power.<br><b>Reactor parts</b> [Diagram: core with fuel rods and control rods in a moderator, coolant pipes to a steam generator, turbine and generator, concrete shield]:<ol><li>Fuel: uranium enriched to 2 to 4% ²³⁵U; a Be–Po neutron source starts the reaction.</li><li>Moderator: heavy water or graphite slows fast neutrons by collisions.</li><li>Control rods: cadmium or boron absorb neutrons and keep k = 1 (critical).</li><li>Shielding: concrete 2 to 2.5 m thick stops harmful radiation.</li><li>Cooling system: water, heavy water or liquid sodium takes heat to the steam generator; steam runs a turbine and generator.</li></ol>' }
    ],
    cards: [
      ['Speed in Thomson’s crossed fields', 'v = E/B (eE = eBv).'], ['e/m by Thomson', 'e/m = E²/(2VB²) ≈ 1.76 × 10¹¹ C kg⁻¹.'], ['What Millikan proved', 'Charge is quantised: q = ne, e = 1.6 × 10⁻¹⁹ C.'], ['Millikan: radius of the drop', 'r = [9ηv/(2(ρ − σ)g)]^(1/2) from terminal speed.'],
      ['Distance of closest approach', 'r₀ = (1/4πε₀)(2Ze²/E_k).'], ['Impact parameter', 'b = K cot(θ/2): smaller b, larger θ.'], ['Drawbacks of Rutherford’s model', 'Revolving electron should radiate and fall in; predicts a continuous spectrum.'], ['Bohr’s quantum condition', 'mvr = nh/2π.'],
      ['Bohr radius and energy', 'rₙ = 0.529 n²/Z Å; Eₙ = −13.6 Z²/n² eV.'], ['Speed in the nth orbit', 'vₙ = 2.19 × 10⁶ Z/n m s⁻¹; v₁/c = 1/137.'], ['Hydrogen series', 'Lyman 1 (UV), Balmer 2 (visible), Paschen 3, Brackett 4, Pfund 5 (IR).'], ['Rydberg formula', '1/λ = R(1/n² − 1/m²), R = 1.097 × 10⁷ m⁻¹.'],
      ['Isotopes, isobars, isotones', 'Same Z; same A; same N.'], ['Nuclear radius', 'R = 1.2 A^(1/3) fm.'], ['Nuclear density', 'About 2.3 × 10¹⁷ kg m⁻³, the same for all nuclei.'], ['Binding energy', 'BE = [Zm_H + Nm_n − M_A] × 931 MeV.'],
      ['Peak of BE/A', 'About 8.8 MeV at A = 56 (iron).'], ['Decay equations', 'α: A − 4, Z − 2; β⁻: Z + 1; β⁺: Z − 1; γ: no change.'], ['Decay law', 'N = N₀e^(−λt); R = λN.'], ['Half-life and mean life', 'T½ = 0.6931/λ = 0.6931 τ; τ = 1/λ.'],
      ['Curie and becquerel', '1 Ci = 3.7 × 10¹⁰ Bq; 1 Bq = 1 decay per second.'], ['Energy per fission of ²³⁵U', 'About 200 MeV, with 2 to 3 neutrons.'], ['Reactor parts', 'Fuel, moderator, control rods, shielding, coolant.'], ['Quark content', 'Proton uud, neutron udd; up +2e/3, down −e/3.']
    ],
    exam: {
      intro: 'Atomic and nuclear physics gives the +2 paper both long derivations and quick numericals. The 5-mark questions usually come from Thomson’s e/m, Millikan, Rutherford, the Bohr radius and energy, the decay law and the nuclear reactor; the numericals use the Bohr formulas, binding energy, Q value, half-life and fission energy.',
      steps: [
        'Write every derivation as numbered steps: start from the physical idea (force balance, energy conservation, rate of decay), then the equation, then the result in a box.',
        'Draw the diagram first for Thomson, Millikan, Rutherford and the reactor, and label every part; it earns marks on its own.',
        'For numericals write the formula, substitute with units, and give the answer with its unit (eV, MeV, Å, fm, Bq).',
        'In binding energy problems use atomic masses with m_H = 1.007825 u and multiply the mass defect in u by 931 MeV.',
        'In decay problems first find n = t/T½; if n is a whole number, use N₀/2ⁿ, otherwise use N = N₀e^(−λt).'
      ],
      present: ['Box the final results: v = E/B, e/m = E²/(2VB²), rₙ = a₀n²/Z, Eₙ = −13.6Z²/n² eV, N = N₀e^(−λt), T½ = 0.6931/λ.', 'Write nuclear equations with A above and Z below, and check that both add up on each side.', 'For the hydrogen spectrum, draw the energy level diagram with the series arrows instead of only listing them.', 'Keep signs: the Bohr energy is negative; the ionisation energy is positive.'],
      traps: ['Using Ze² instead of 2Ze² in the closest approach formula.', 'Forgetting Z² for He⁺ and Li²⁺ energies.', 'Taking R ∝ A instead of A^(1/3).', 'Calling the moderator a neutron absorber.', 'Leaving out the antineutrino in beta-minus decay.'],
      plan: [['Week 1', 'Electron experiments and atom models: write the Thomson, Millikan, closest approach and Bohr derivations twice each.'], ['Week 2', 'Spectrum, nucleus and binding energy: learn the series table, isotopes and the BE curve; work the atom and nucleus labs.'], ['Week 3', 'Radioactivity, fission and fusion: decay equations, decay law derivation, reactor parts; work the decay labs.'], ['Final week', 'Answer every practice question on paper, check against the model answers, and go through the memory cards daily.']]
    }
  };
})();
