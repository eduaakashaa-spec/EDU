/* Chemistry Studio (TN Class 12), Unit 10: Surface Chemistry (Volume 2). Data for tnchemistry12_core.js. */
(function () {
  'use strict';
  var SUP = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻' };
  function fm(x, d) { var p = Math.pow(10, d == null ? 2 : d), v = Math.round(x * p) / p; if (v === 0) v = 0; return String(v).replace('-', '−'); }
  function sup(n) { return String(n).split('').map(function (c) { return SUP[c] || c; }).join(''); }
  function sig(x, n) { return +x.toPrecision(n); }
  function lg(x) { return Math.log(x) / Math.LN10; }

  /* drawing helpers (brand palette) */
  var INK = '#071A44', NAVY = '#0E3A8A', OR = '#FF6B0A', MUT = '#5A6278', GRN = '#1F8B5C', RED = '#C23A3A', HAIR = '#E8DFC8';
  var F = 'font-family="Plus Jakarta Sans, sans-serif"';
  function frame(w, h) { return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg" ' + F + ' font-size="12"><rect x="1" y="1" width="' + (w - 2) + '" height="' + (h - 2) + '" rx="12" fill="#FFFDF7" stroke="' + HAIR + '"/>'; }
  function ln(x1, y1, x2, y2, c, w, dash) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + (c || INK) + '" stroke-width="' + (w || 2) + '"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'; }
  function tx(x, y, s, o) { o = o || {}; return '<text x="' + x + '" y="' + y + '"' + (o.mid ? ' text-anchor="middle"' : '') + (o.end ? ' text-anchor="end"' : '') + (o.b ? ' font-weight="700"' : '') + ' fill="' + (o.c || INK) + '"' + ' font-size="' + (o.fs || 12) + '">' + s + '</text>'; }
  function arr(x1, y1, x2, y2, c, w) {
    var a = Math.atan2(y2 - y1, x2 - x1), h = 8, p1 = (x2 - h * Math.cos(a - 0.45)).toFixed(1) + ',' + (y2 - h * Math.sin(a - 0.45)).toFixed(1), p2 = (x2 - h * Math.cos(a + 0.45)).toFixed(1) + ',' + (y2 - h * Math.sin(a + 0.45)).toFixed(1);
    return ln(x1, y1, x2, y2, c, w) + '<polygon points="' + x2 + ',' + y2 + ' ' + p1 + ' ' + p2 + '" fill="' + (c || INK) + '"/>';
  }
  function dot(x, y, r, c, st) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '"' + (st ? ' stroke="' + st + '" stroke-width="1.2"' : '') + '/>'; }
  function rect(x, y, w, h, fill, st, rx) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"' + (rx ? ' rx="' + rx + '"' : '') + ' fill="' + fill + '"' + (st ? ' stroke="' + st + '" stroke-width="2"' : '') + '/>'; }
  function path(d, st, w, fill, dash) { return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + st + '" stroke-width="' + (w || 2) + '"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'; }
  function axes(x0, y0, x1, y1) { return arr(x0, y0, x1, y0, INK, 1.8) + arr(x0, y0, x0, y1, INK, 1.8); }

  /* 1. adsorption (surface) against absorption (bulk) */
  var FIG_ADS = (function () {
    var s = frame(560, 250), i, j;
    s += tx(140, 28, 'Adsorption: at the surface only', { mid: 1, b: 1, c: NAVY, fs: 13 }) + tx(420, 28, 'Absorption: through the bulk', { mid: 1, b: 1, c: NAVY, fs: 13 });
    s += rect(40, 130, 200, 80, '#DCE6F7', NAVY, 6) + tx(140, 176, 'adsorbent (charcoal)', { mid: 1, b: 1, c: NAVY });
    for (i = 0; i < 9; i++) s += dot(56 + i * 21, 121, 7, OR, INK);
    s += dot(80, 84, 7, OR, INK) + dot(150, 70, 7, OR, INK) + dot(205, 92, 7, OR, INK);
    s += tx(140, 54, 'gas molecules (adsorbate)', { mid: 1, c: MUT, fs: 11 });
    s += tx(140, 232, 'concentration is higher at the surface', { mid: 1, c: MUT, fs: 11 });
    s += rect(320, 110, 200, 100, '#DCE6F7', NAVY, 6) + tx(420, 100, 'absorbent (anhydrous CaCl₂)', { mid: 1, b: 1, c: NAVY });
    for (i = 0; i < 4; i++) for (j = 0; j < 7; j++) s += dot(338 + j * 27 + (i % 2) * 10, 126 + i * 22, 5, OR, INK);
    s += tx(420, 232, 'water molecules spread uniformly inside', { mid: 1, c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  /* 2. adsorption isobars: physisorption and chemisorption */
  var FIG_ISOBAR = (function () {
    var s = frame(560, 260);
    s += tx(155, 30, 'Physisorption', { mid: 1, b: 1, c: NAVY, fs: 13 }) + tx(425, 30, 'Chemisorption', { mid: 1, b: 1, c: OR, fs: 13 });
    s += axes(60, 210, 255, 48) + axes(330, 210, 525, 48);
    s += path('M70 70 C 110 110, 170 170, 245 190', NAVY, 3);
    s += path('M340 196 C 380 150, 395 78, 420 76 C 450 74, 480 140, 515 172', OR, 3);
    s += tx(52, 58, 'x/m', { end: 1, fs: 11, b: 1 }) + tx(322, 58, 'x/m', { end: 1, fs: 11, b: 1 });
    s += tx(158, 230, 'temperature →', { mid: 1, fs: 11 }) + tx(428, 230, 'temperature →', { mid: 1, fs: 11 });
    s += tx(130, 82, 'falls steadily as T rises', { c: MUT, fs: 11 });
    s += tx(338, 66, 'rises first (needs Eₐ),', { c: MUT, fs: 11 }) + tx(486, 108, 'then falls', { c: MUT, fs: 11 });
    s += tx(280, 250, 'Adsorption isobars: x/m against T at constant pressure', { mid: 1, c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  /* 3. Freundlich adsorption isotherms at three temperatures */
  var FIG_ISO = (function () {
    var s = frame(560, 290);
    s += axes(70, 240, 515, 40);
    s += ln(380, 240, 380, 62, MUT, 1.4, '5 4');
    s += path('M70 240 C 140 100, 220 75, 380 70 L 500 70', NAVY, 3);
    s += path('M70 240 C 150 140, 240 120, 380 118 L 500 118', OR, 3);
    s += path('M70 240 C 160 180, 260 165, 380 163 L 500 163', GRN, 3);
    s += tx(506, 74, 'T₁', { b: 1, c: NAVY }) + tx(506, 122, 'T₂', { b: 1, c: OR }) + tx(506, 167, 'T₃', { b: 1, c: GRN });
    s += tx(90, 58, 'T₁ &lt; T₂ &lt; T₃ (physisorption)', { b: 1, fs: 11 });
    s += tx(380, 257, 'Pₛ', { mid: 1, b: 1 }) + tx(285, 278, 'pressure p →', { mid: 1, fs: 11 });
    s += tx(62, 50, 'x/m', { end: 1, b: 1, fs: 11 });
    s += tx(390, 206, 'beyond Pₛ: surface saturated,', { c: MUT, fs: 11 }) + tx(390, 220, 'x/m stays constant', { c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  /* 4. log plot of the Freundlich isotherm */
  var FIG_LOG = (function () {
    var s = frame(560, 290);
    s += axes(80, 240, 520, 40);
    s += path('M80 190 L 480 70', NAVY, 3) + dot(80, 190, 5, OR);
    s += ln(250, 139, 380, 139, OR, 1.8, '5 4') + ln(380, 139, 380, 100, OR, 1.8, '5 4');
    s += tx(315, 156, 'Δ log p', { mid: 1, c: OR, fs: 11 }) + tx(388, 124, 'Δ log (x/m)', { c: OR, fs: 11 });
    s += tx(230, 84, 'slope = 1/n', { b: 1, c: NAVY }) + tx(92, 214, 'intercept = log k', { b: 1, c: OR });
    s += tx(280, 30, 'log (x/m) = log k + (1/n) log p', { mid: 1, b: 1, c: NAVY, fs: 13 });
    s += tx(300, 272, 'log p →', { mid: 1, fs: 11 }) + tx(72, 52, 'log (x/m)', { end: 1, fs: 11, b: 1 });
    return s + '</svg>';
  })();

  /* 5. energy profile with and without a catalyst */
  var FIG_EN = (function () {
    var s = frame(560, 300);
    s += axes(60, 260, 530, 34);
    s += path('M70 180 L 150 180 C 210 180, 230 60, 270 60 C 310 60, 340 220, 400 220 L 520 220', NAVY, 3);
    s += path('M150 180 C 210 180, 230 120, 270 120 C 310 120, 340 220, 400 220', OR, 3, 'none', '7 4');
    s += ln(150, 180, 480, 180, MUT, 1.2, '4 4');
    s += arr(250, 178, 250, 64, NAVY, 1.6) + arr(250, 64, 250, 178, NAVY, 1.6);
    s += arr(290, 178, 290, 124, OR, 1.6) + arr(290, 124, 290, 178, OR, 1.6);
    s += tx(256, 96, 'Eₐ', { b: 1, c: NAVY }) + tx(284, 162, 'Eₐ′', { end: 1, b: 1, c: OR });
    s += arr(470, 182, 470, 218, GRN, 1.6) + tx(478, 204, 'ΔH: same', { b: 1, c: GRN, fs: 11 });
    s += tx(110, 172, 'reactants', { mid: 1, fs: 11, b: 1 }) + tx(460, 240, 'products', { mid: 1, fs: 11, b: 1 });
    s += ln(380, 52, 410, 52, NAVY, 3) + tx(416, 56, 'without catalyst', { fs: 11 });
    s += ln(380, 74, 410, 74, OR, 3, '7 4') + tx(416, 78, 'with catalyst', { fs: 11 });
    s += tx(68, 26, 'Potential energy', { b: 1, fs: 11 }) + tx(300, 285, 'progress of reaction →', { mid: 1, fs: 11 });
    return s + '</svg>';
  })();

  /* 6. adsorption theory of heterogeneous catalysis, five steps */
  var FIG_ADT = (function () {
    var s = frame(600, 270), cx = [72, 188, 300, 412, 528], k;
    var lab = [['1. Diffusion', 'to the surface'], ['2. Adsorption', 'on active centres'], ['3. Reaction', 'activated complex'], ['4. Desorption', 'of the product'], ['5. Diffusion', 'away from surface']];
    for (k = 0; k < 5; k++) { s += tx(cx[k], 28, lab[k][0], { mid: 1, b: 1, c: NAVY, fs: 12 }) + tx(cx[k], 44, lab[k][1], { mid: 1, c: MUT, fs: 11 }); }
    for (k = 1; k < 5; k++) s += ln((cx[k - 1] + cx[k]) / 2, 56, (cx[k - 1] + cx[k]) / 2, 186, HAIR, 1.5, '4 4');
    s += rect(20, 192, 560, 40, '#DCE6F7', NAVY, 4) + tx(300, 217, 'solid catalyst surface (finely divided Ni, Fe, Pt)', { mid: 1, b: 1, c: NAVY, fs: 12 });
    for (k = 0; k < 14; k++) s += '<polygon points="' + (40 + k * 40) + ',192 ' + (46 + k * 40) + ',184 ' + (52 + k * 40) + ',192" fill="' + NAVY + '"/>';
    s += dot(58, 92, 9, OR, INK) + tx(58, 96, 'A', { mid: 1, b: 1, c: '#fff', fs: 10 }) + dot(88, 108, 9, GRN, INK) + tx(88, 112, 'B', { mid: 1, b: 1, c: '#fff', fs: 10 });
    s += arr(58, 104, 58, 160, MUT, 1.6) + arr(88, 120, 88, 160, MUT, 1.6);
    s += dot(170, 174, 9, OR, INK) + tx(170, 178, 'A', { mid: 1, b: 1, c: '#fff', fs: 10 }) + dot(206, 174, 9, GRN, INK) + tx(206, 178, 'B', { mid: 1, b: 1, c: '#fff', fs: 10 });
    s += tx(188, 140, 'held by', { mid: 1, c: MUT, fs: 11 }) + tx(188, 154, 'surface bonds', { mid: 1, c: MUT, fs: 11 });
    s += ln(290, 174, 310, 174, INK, 2, '3 3') + dot(284, 174, 9, OR, INK) + tx(284, 178, 'A', { mid: 1, b: 1, c: '#fff', fs: 10 }) + dot(316, 174, 9, GRN, INK) + tx(316, 178, 'B', { mid: 1, b: 1, c: '#fff', fs: 10 });
    s += tx(300, 140, 'bonds weaken,', { mid: 1, c: MUT, fs: 11 }) + tx(300, 154, 'new bond forms', { mid: 1, c: MUT, fs: 11 });
    s += dot(404, 120, 9, OR, INK) + dot(420, 120, 9, GRN, INK) + tx(412, 102, 'AB', { mid: 1, b: 1 }) + arr(412, 170, 412, 134, MUT, 1.6);
    s += dot(520, 76, 9, OR, INK) + dot(536, 76, 9, GRN, INK) + tx(528, 100, 'AB', { mid: 1, b: 1 }) + arr(528, 160, 528, 108, MUT, 1.6);
    s += tx(300, 256, 'Freed active centres take up fresh reactant molecules, so a little catalyst does a lot of work.', { mid: 1, c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  /* 7. lock and key model of enzyme action */
  var FIG_ENZ = (function () {
    var s = frame(560, 240);
    function enz(dx) { return path('M' + (40 + dx) + ' 120 L' + (80 + dx) + ' 120 L' + (95 + dx) + ' 140 L' + (115 + dx) + ' 140 L' + (130 + dx) + ' 120 L' + (170 + dx) + ' 120 L' + (170 + dx) + ' 190 L' + (40 + dx) + ' 190 Z', NAVY, 2, '#DCE6F7'); }
    function sub(dx, y) { return '<polygon points="' + (80 + dx) + ',' + y + ' ' + (130 + dx) + ',' + y + ' ' + (115 + dx) + ',' + (y + 20) + ' ' + (95 + dx) + ',' + (y + 20) + '" fill="' + OR + '" stroke="' + INK + '" stroke-width="1.5"/>'; }
    s += tx(280, 28, 'Lock and key model: E + S ⇌ ES → E + P', { mid: 1, b: 1, c: NAVY, fs: 13 });
    s += enz(0) + sub(0, 62) + tx(105, 77, 'S', { mid: 1, b: 1, c: '#fff' }) + arr(105, 86, 105, 112, MUT, 1.5);
    s += tx(105, 170, 'enzyme E', { mid: 1, b: 1, c: NAVY }) + tx(105, 212, 'active site is the lock;', { mid: 1, c: MUT, fs: 11 }) + tx(105, 226, 'substrate is the key', { mid: 1, c: MUT, fs: 11 });
    s += arr(178, 146, 208, 146, INK, 1.6) + arr(208, 158, 178, 158, INK, 1.6);
    s += enz(175) + sub(175, 120) + tx(280, 135, 'S', { mid: 1, b: 1, c: '#fff' });
    s += tx(280, 170, 'ES complex', { mid: 1, b: 1, c: NAVY }) + tx(280, 212, 'activated complex;', { mid: 1, c: MUT, fs: 11 }) + tx(280, 226, 'bonds in S are strained', { mid: 1, c: MUT, fs: 11 });
    s += arr(354, 152, 384, 152, INK, 1.6);
    s += enz(350) + dot(420, 80, 10, OR, INK) + dot(488, 72, 10, OR, INK) + tx(420, 84, 'P', { mid: 1, b: 1, c: '#fff', fs: 11 }) + tx(488, 76, 'P', { mid: 1, b: 1, c: '#fff', fs: 11 });
    s += arr(440, 112, 425, 94, MUT, 1.4) + arr(470, 112, 484, 86, MUT, 1.4);
    s += tx(455, 170, 'enzyme freed', { mid: 1, b: 1, c: NAVY }) + tx(455, 212, 'products leave; E is', { mid: 1, c: MUT, fs: 11 }) + tx(455, 226, 'ready for the next S', { mid: 1, c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  /* 8. shape selectivity in a zeolite pore */
  var FIG_ZEO = (function () {
    var s = frame(560, 250), k;
    s += tx(280, 26, 'Shape selectivity in a zeolite pore', { mid: 1, b: 1, c: NAVY, fs: 13 });
    s += rect(150, 88, 380, 16, NAVY, null, 3) + rect(150, 166, 380, 16, NAVY, null, 3);
    s += tx(340, 76, 'zeolite framework of SiO₄ and AlO₄ tetrahedra', { mid: 1, c: NAVY, fs: 11, b: 1 });
    for (k = 0; k < 4; k++) s += dot(40 + k * 14, 135, 6, GRN, INK);
    s += arr(102, 135, 140, 135, GRN, 2);
    for (k = 0; k < 4; k++) s += dot(240 + k * 14, 135, 6, GRN, INK);
    s += arr(300, 135, 336, 135, GRN, 2) + tx(346, 139, 'slim molecule fits the pore', { c: GRN, fs: 11, b: 1 });
    s += dot(92, 206, 8, OR, INK) + dot(76, 194, 6, OR, INK) + dot(108, 194, 6, OR, INK) + dot(76, 218, 6, OR, INK) + dot(108, 218, 6, OR, INK) + dot(92, 226, 6, OR, INK);
    s += path('M110 200 L 146 184', RED, 2, 'none', '5 4') + tx(160, 214, '✕ bulky branched molecule cannot enter', { c: RED, fs: 11, b: 1 });
    s += tx(160, 232, 'so it never reaches the active sites inside', { c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  /* 9. Bredig's arc method */
  var FIG_BRED = (function () {
    var s = frame(560, 345), k, pts = [[200, 250], [214, 262], [236, 246], [250, 266], [312, 250], [330, 264], [350, 246], [368, 262], [226, 268], [340, 270], [260, 256], [300, 268]];
    s += rect(110, 114, 340, 196, '#EEF4FB', MUT, 8);
    s += rect(170, 140, 220, 140, '#FFF3E8', NAVY, 6) + ln(172, 162, 388, 162, NAVY, 1.2, '4 3');
    s += tx(140, 200, 'ice', { mid: 1, b: 1, c: MUT }) + tx(420, 200, 'ice', { mid: 1, b: 1, c: MUT }) + tx(280, 299, 'ice', { mid: 1, b: 1, c: MUT });
    s += rect(200, 18, 160, 32, '#DCE6F7', NAVY, 6) + tx(280, 39, 'high-voltage DC source', { mid: 1, b: 1, c: NAVY, fs: 11 });
    s += ln(250, 50, 250, 62, INK, 2) + ln(310, 50, 310, 62, INK, 2);
    s += ln(250, 62, 274, 230, '#8A8F9E', 7) + ln(310, 62, 286, 230, '#8A8F9E', 7);
    s += '<polygon points="276,232 280,224 282,232 286,226 284,238 280,234 278,240" fill="' + OR + '"/>';
    s += tx(242, 80, 'metal electrode', { end: 1, fs: 11, b: 1 }) + tx(318, 80, 'metal electrode', { fs: 11, b: 1 });
    s += tx(240, 98, '(Au, Ag or Pt)', { end: 1, c: MUT, fs: 11 }) + tx(320, 98, '(Au, Ag or Pt)', { c: MUT, fs: 11 });
    s += tx(300, 214, 'electric arc', { c: OR, b: 1, fs: 11 });
    s += tx(178, 182, 'water with a', { c: NAVY, fs: 11 }) + tx(178, 196, 'trace of KOH', { c: NAVY, fs: 11 });
    pts.forEach(function (p) { s += dot(p[0], p[1], 2.5, OR); });
    s += tx(382, 236, 'sol', { end: 1, b: 1, c: OR, fs: 11 });
    s += tx(280, 332, 'Metal vaporises in the arc; the vapour condenses in the cold water as colloidal particles.', { mid: 1, c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  /* 10. dialysis */
  var FIG_DIAL = (function () {
    var s = frame(560, 310), k, P = [[245, 170], [262, 200], [300, 182], [318, 222], [255, 236], [290, 214], [325, 168], [276, 245]];
    s += rect(110, 135, 340, 145, '#EEF4FB', null) + path('M110 110 L 110 280 L 450 280 L 450 110', INK, 2.5);
    s += ln(112, 135, 448, 135, NAVY, 1.2, '4 3');
    s += arr(40, 124, 108, 124, NAVY, 2) + tx(20, 112, 'fresh water in', { fs: 11, b: 1, c: NAVY });
    s += arr(452, 268, 520, 268, NAVY, 2) + tx(540, 292, 'water + ions out', { end: 1, fs: 11, b: 1, c: NAVY });
    s += path('M220 70 L 220 230 Q 220 262 280 262 Q 340 262 340 230 L 340 70', OR, 2.5, '#FFF3E8') + ln(222, 150, 338, 150, OR, 1.2, '4 3');
    P.forEach(function (p) { s += dot(p[0], p[1], 5.5, OR, INK); });
    s += tx(232, 182, '+', { c: GRN, b: 1 }) + tx(304, 236, '−', { c: GRN, b: 1 }) + tx(380, 190, '+', { c: GRN, b: 1 }) + tx(410, 230, '−', { c: GRN, b: 1 }) + tx(150, 215, '+', { c: GRN, b: 1 }) + tx(170, 170, '−', { c: GRN, b: 1 });
    s += arr(342, 205, 372, 205, GRN, 1.6) + tx(356, 160, 'ions pass', { c: GRN, fs: 11, b: 1 }) + tx(356, 174, 'out', { c: GRN, fs: 11, b: 1 });
    s += tx(356, 62, 'parchment or cellophane bag', { c: OR, fs: 11, b: 1 }) + tx(356, 78, '(semipermeable membrane)', { c: OR, fs: 11 });
    s += tx(280, 300, 'colloidal particles stay inside', { mid: 1, c: MUT, fs: 11 });
    s += tx(280, 30, 'Dialysis', { mid: 1, b: 1, c: NAVY, fs: 13 });
    return s + '</svg>';
  })();

  /* 11. electrodialysis */
  var FIG_EDIAL = (function () {
    var s = frame(560, 270), P = [[250, 120], [300, 150], [270, 185], [320, 110], [245, 205], [310, 200]];
    s += rect(40, 70, 480, 160, '#EEF4FB', INK, 4);
    s += ln(200, 72, 200, 228, OR, 2.5, '6 4') + ln(360, 72, 360, 228, OR, 2.5, '6 4');
    s += rect(70, 90, 12, 120, MUT) + rect(478, 90, 12, 120, MUT);
    s += tx(76, 62, 'cathode (−)', { mid: 1, b: 1, c: NAVY, fs: 11 }) + tx(484, 62, 'anode (+)', { mid: 1, b: 1, c: RED, fs: 11 });
    P.forEach(function (p) { s += dot(p[0], p[1], 6, OR, INK); });
    s += arr(230, 150, 150, 150, GRN, 2) + tx(160, 140, 'Na⁺', { b: 1, c: GRN });
    s += arr(330, 175, 410, 175, GRN, 2) + tx(390, 166, 'Cl⁻', { b: 1, c: GRN });
    s += tx(120, 218, 'water', { mid: 1, c: NAVY, fs: 11, b: 1 }) + tx(440, 218, 'water', { mid: 1, c: NAVY, fs: 11, b: 1 }) + tx(280, 222, 'sol', { mid: 1, c: OR, fs: 11, b: 1 });
    s += tx(280, 30, 'Electrodialysis', { mid: 1, b: 1, c: NAVY, fs: 13 }) + tx(280, 254, 'dashed lines: semipermeable membranes; the field drives ions out quickly', { mid: 1, c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  /* 12. Tyndall effect */
  var FIG_TYN = (function () {
    var s = frame(560, 240);
    s += dot(40, 110, 16, OR) + tx(40, 146, 'lamp', { mid: 1, fs: 11, b: 1 });
    s += '<ellipse cx="92" cy="110" rx="8" ry="30" fill="#DCE6F7" stroke="' + NAVY + '" stroke-width="2"/>';
    s += ln(100, 100, 540, 100, OR, 1, '3 4') + ln(100, 120, 540, 120, OR, 1, '3 4');
    s += rect(170, 60, 100, 110, 'none', NAVY, 4) + rect(330, 60, 100, 110, 'none', NAVY, 4);
    s += '<polygon points="332,102 428,96 428,124 332,118" fill="' + OR + '" fill-opacity="0.55"/>';
    s += tx(220, 50, 'true solution', { mid: 1, b: 1, c: NAVY }) + tx(380, 50, 'colloidal sol', { mid: 1, b: 1, c: NAVY });
    s += tx(220, 190, 'path of light invisible', { mid: 1, c: MUT, fs: 11 });
    s += '<ellipse cx="380" cy="214" rx="16" ry="8" fill="#fff" stroke="' + INK + '" stroke-width="1.5"/>' + dot(380, 214, 4, INK);
    s += arr(380, 204, 380, 176, MUT, 1.5) + tx(404, 218, 'observer at right angles', { c: MUT, fs: 11 });
    s += tx(440, 90, 'Tyndall cone', { c: OR, b: 1, fs: 11 });
    return s + '</svg>';
  })();

  /* 13. electrophoresis of a negative sol */
  var FIG_EPH = (function () {
    var s = frame(560, 330);
    s += rect(172, 70, 36, 120, '#E4F1FB') + rect(352, 70, 36, 60, '#E4F1FB');
    s += path('M172 190 L 208 190 L 208 230 Q 208 242 220 242 L 340 242 Q 352 242 352 230 L 352 130 L 388 130 L 388 240 Q 388 278 350 278 L 210 278 Q 172 278 172 240 Z', 'none', 0, '#FBD9BF');
    s += path('M170 60 L 170 240 Q 170 280 210 280 L 350 280 Q 390 280 390 240 L 390 60', INK, 2.5);
    s += path('M210 60 L 210 230 Q 210 240 220 240 L 340 240 Q 350 240 350 230 L 350 60', INK, 2.5);
    s += rect(183, 66, 14, 34, MUT) + rect(363, 66, 14, 34, MUT);
    s += ln(190, 66, 190, 30, INK, 1.6) + ln(190, 30, 268, 30, INK, 1.6) + ln(268, 24, 268, 36, INK, 4) + ln(280, 18, 280, 42, INK, 2.5) + ln(280, 30, 370, 30, INK, 1.6) + ln(370, 30, 370, 66, INK, 1.6);
    s += tx(160, 84, 'cathode (−)', { end: 1, b: 1, c: NAVY, fs: 11 }) + tx(400, 84, 'anode (+)', { b: 1, c: RED, fs: 11 });
    s += tx(160, 194, 'sol level falls', { end: 1, c: MUT, fs: 11 }) + tx(400, 134, 'sol level rises', { c: MUT, fs: 11 });
    s += tx(160, 124, 'water', { end: 1, c: NAVY, fs: 11 }) + tx(400, 104, 'water', { c: NAVY, fs: 11 });
    s += tx(190, 222, '−', { mid: 1, b: 1 }) + tx(362, 160, '−', { mid: 1, b: 1 }) + tx(362, 205, '−', { mid: 1, b: 1 }) + tx(240, 266, '−', { mid: 1, b: 1 });
    s += arr(258, 262, 320, 262, OR, 2) + arr(380, 220, 380, 180, OR, 1.6);
    s += tx(280, 302, 'As₂S₃ sol: negatively charged particles move towards the anode', { mid: 1, c: MUT, fs: 11 });
    s += tx(280, 320, '(a positive Fe(OH)₃ sol would move towards the cathode)', { mid: 1, c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  /* 14. Helmholtz double layer round a sol particle */
  var FIG_DL = (function () {
    var s = frame(560, 230), k, a;
    s += dot(150, 115, 46, '#FBD9BF', OR) + tx(150, 119, 'AgI', { mid: 1, b: 1, fs: 13 });
    for (k = 0; k < 10; k++) { a = k * Math.PI / 5; s += tx((150 + 36 * Math.cos(a)).toFixed(1), (119 + 36 * Math.sin(a)).toFixed(1), '−', { mid: 1, b: 1, c: RED, fs: 13 }); }
    for (k = 0; k < 10; k++) { a = k * Math.PI / 5 + 0.3; s += tx((150 + 66 * Math.cos(a)).toFixed(1), (119 + 66 * Math.sin(a)).toFixed(1), '+', { mid: 1, b: 1, c: GRN, fs: 13 }); }
    s += tx(250, 70, 'fixed layer: I⁻ ions adsorbed', { b: 1, c: RED, fs: 11 }) + tx(250, 86, 'from excess KI (like ions of the particle)', { c: MUT, fs: 11 });
    s += tx(250, 130, 'diffused layer: K⁺ counter ions', { b: 1, c: GRN, fs: 11 }) + tx(250, 146, 'held loosely in the medium', { c: MUT, fs: 11 });
    s += tx(250, 190, 'Like charged particles repel each other,', { c: NAVY, fs: 11, b: 1 }) + tx(250, 206, 'so they do not join and settle.', { c: NAVY, fs: 11 });
    s += tx(280, 26, 'Helmholtz electrical double layer (negative AgI sol)', { mid: 1, b: 1, c: NAVY, fs: 13 });
    return s + '</svg>';
  })();

  /* 15. oil in water and water in oil emulsions */
  var FIG_EMU = (function () {
    var s = frame(560, 230), D = [[70, 80], [110, 120], [160, 76], [200, 140], [92, 160], [150, 160], [230, 96], [130, 98]];
    s += rect(40, 50, 220, 130, '#E4F1FB', NAVY, 10) + rect(300, 50, 220, 130, '#FDE9B8', OR, 10);
    D.forEach(function (p) { s += dot(p[0], p[1], 13, '#FDE9B8', OR) + dot(p[0] + 260, p[1], 13, '#E4F1FB', NAVY); });
    s += tx(150, 36, 'Oil in water (O/W)', { mid: 1, b: 1, c: NAVY, fs: 13 }) + tx(410, 36, 'Water in oil (W/O)', { mid: 1, b: 1, c: OR, fs: 13 });
    s += tx(150, 200, 'oil drops in water: milk, vanishing cream', { mid: 1, c: MUT, fs: 11 }) + tx(410, 200, 'water drops in oil: cold cream, stiff greases', { mid: 1, c: MUT, fs: 11 });
    s += tx(150, 216, 'conducts electricity well', { mid: 1, c: MUT, fs: 11 }) + tx(410, 216, 'poor conductor, more viscous', { mid: 1, c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  /* 16. sizes: true solution, colloid, suspension */
  var FIG_SIZE = (function () {
    var s = frame(560, 200);
    s += rect(30, 70, 160, 40, '#E4F1FB', NAVY, 6) + rect(200, 70, 160, 40, '#FBD9BF', OR, 6) + rect(370, 70, 160, 40, '#EDEDED', MUT, 6);
    s += tx(110, 95, 'true solution', { mid: 1, b: 1, c: NAVY }) + tx(280, 95, 'colloid', { mid: 1, b: 1, c: OR }) + tx(450, 95, 'suspension', { mid: 1, b: 1, c: MUT });
    s += tx(110, 56, 'below 1 nm', { mid: 1, fs: 11 }) + tx(280, 56, 'about 1 nm to 200 nm', { mid: 1, fs: 11 }) + tx(450, 56, 'above 200 nm', { mid: 1, fs: 11 });
    s += tx(110, 134, 'clear, passes all filters', { mid: 1, c: MUT, fs: 11 }) + tx(280, 134, 'passes filter paper,', { mid: 1, c: MUT, fs: 11 }) + tx(280, 148, 'not parchment; scatters light', { mid: 1, c: MUT, fs: 11 }) + tx(450, 134, 'settles; held by filter paper', { mid: 1, c: MUT, fs: 11 });
    s += tx(110, 170, 'sugar in water', { mid: 1, c: NAVY, fs: 11, b: 1 }) + tx(280, 176, 'milk, ink, starch sol', { mid: 1, c: OR, fs: 11, b: 1 }) + tx(450, 170, 'sand or chalk in water', { mid: 1, c: MUT, fs: 11, b: 1 });
    s += tx(280, 28, 'Particle size decides the class of mixture', { mid: 1, b: 1, c: NAVY, fs: 13 });
    return s + '</svg>';
  })();

  var TBL = function (head, rows) { return '<div class="oc-scroll"><table class="oc-tbl"><tr>' + head.map(function (h) { return '<th>' + h + '</th>'; }).join('') + '</tr>' + rows.map(function (r) { return '<tr>' + r.map(function (c) { return '<td>' + c + '</td>'; }).join('') + '</tr>'; }).join('') + '</table></div>'; };
  var PHYCHEM = [
    ['Forces', 'weak van der Waals forces', 'chemical bonds (electrons are shared or transferred)'],
    ['Speed', 'instantaneous', 'slow'],
    ['Specificity', 'not specific: any gas on any surface', 'highly specific: only gases that can bond with the surface'],
    ['Heat of adsorption', 'low, about 40 kJ mol⁻¹ or less', 'high, about 40 to 400 kJ mol⁻¹'],
    ['Activation energy', 'insignificant', 'appreciable'],
    ['Effect of temperature', 'decreases as temperature rises', 'first increases, then decreases'],
    ['Effect of pressure', 'increases with pressure', 'not much changed by pressure'],
    ['Layers', 'multimolecular layers', 'unimolecular layer (monolayer)'],
    ['Where it occurs', 'on all parts of the surface', 'only at active centres'],
    ['Reversibility', 'reversible: lowering pressure or heating removes the gas', 'usually irreversible: a surface compound forms'],
    ['Example', 'N₂ or H₂ on charcoal at low temperature', 'H₂ on Ni (dissociates to H atoms), O₂ on W']
  ];

  window.TC12 = {
    id: 'u10', name: 'Class 12 Chemistry (TN)',
    lead: 'Surface Chemistry studies what happens at boundaries: a gas clinging to charcoal, reactants meeting on a platinum gauze, and particles small enough to stay suspended in water for years. The unit has three parts. <b>Adsorption</b> (10.1): physisorption against chemisorption, the factors, the Freundlich isotherm and its uses. <b>Catalysis</b> (10.2 to 10.4): types, characteristics, the intermediate compound and adsorption theories, enzymes and zeolites. <b>Colloids</b> (10.5 to 10.7): classification, preparation, purification, properties, coagulation, emulsions and applications. Very little of it is mathematical; most marks come from clean differences tables, a few balanced equations and labelled diagrams. Learn the tables first, then the diagrams (Bredig’s arc, dialysis, electrophoresis, the Freundlich plots), then the lists.',
    path: [
      ['Adsorption basics', 'Learn the meaning of adsorption, absorption and sorption, the characteristics list and why adsorption is exothermic ($\\Delta G \\lt 0$ and $\\Delta S \\lt 0$, so $\\Delta H \\lt 0$).'],
      ['Physisorption against chemisorption', 'Write the differences table from memory until you get ten rows. Draw the two isobars. Then do the sorting lab.'],
      ['Freundlich isotherm', 'Draw the isotherm at three temperatures and the log plot with slope 1/n and intercept log k. Work the Freundlich calculator until x/m, n and k come out right every time.'],
      ['Catalysis', 'Learn one equation for each type (homogeneous, heterogeneous, promoter, poison, autocatalysis, negative catalysis) and the characteristics. Then the two theories, with the five steps of the adsorption theory in order (use the ordering lab).'],
      ['Enzymes and zeolites', 'Learn E + S ⇌ ES → E + P with the lock and key picture, six characteristics of enzymes, and the three kinds of shape selectivity.'],
      ['Colloids', 'Classification table, then preparation (draw Bredig’s arc), purification (draw dialysis), properties (Tyndall, Brownian, electrophoresis), coagulation and gold number, emulsions and applications. Use the colloid sorting lab, the coagulation order lab and the balancing lab.'],
      ['Practise and revise', 'Answer every practice question on paper, especially the 3-mark and 5-mark ones, then go through the memory cards.']
    ],
    cold: [
      ['Adsorption is exothermic', 'It is spontaneous ($\\Delta G \\lt 0$) and the adsorbed molecules lose freedom ($\\Delta S \\lt 0$), so $\\Delta H = \\Delta G + T\\Delta S$ must be negative.'],
      ['Physisorption against chemisorption', 'Van der Waals forces, multilayer, reversible, about 40 kJ mol⁻¹, falls with temperature; against chemical bonds, monolayer, specific, 40 to 400 kJ mol⁻¹, rises then falls with temperature.'],
      ['Freundlich isotherm', '$\\frac{x}{m} = kp^{1/n}$ with n greater than 1; $\\log\\frac{x}{m} = \\log k + \\frac{1}{n}\\log p$, a straight line of slope 1/n and intercept log k.'],
      ['A catalyst', 'Lowers the activation energy, is unchanged in mass and composition, does not shift the equilibrium or change ΔH, and is specific. Promoters help it; poisons block its active centres.'],
      ['Adsorption theory of catalysis', 'Diffusion to the surface, adsorption on active centres, reaction through an activated complex, desorption of products, diffusion away.'],
      ['Colloids in one line each', 'Size about 1 to 200 nm. Tyndall effect (scattering), Brownian motion (zigzag), electrophoresis (charge). Hardy-Schulze: higher the charge on the oppositely charged ion, greater its coagulating power. Smaller gold number, better protective colloid.']
    ],
    topics: [
      {
        id: 'adsorb', icon: '🧲', name: 'Adsorption, absorption and sorption', sec: '10.1',
        idea: '<p>Molecules inside a solid or liquid are pulled equally in all directions by their neighbours. Molecules at the <b>surface</b> have neighbours only on one side, so they have <b>unbalanced (residual) forces</b>. A surface uses these forces to hold molecules of another substance that come close to it. This is <b>adsorption</b>: the accumulation of a substance at the surface of another, so that its concentration at the surface is higher than in the bulk.</p><ul><li>The substance held at the surface is the <b>adsorbate</b> (ammonia, a dye, water vapour).</li><li>The solid or liquid that holds it is the <b>adsorbent</b> (charcoal, silica gel, alumina).</li><li>Removing the adsorbate from the surface is <b>desorption</b>.</li></ul><p><b>Absorption</b> is different: the substance spreads uniformly <b>through the bulk</b> of the other. Anhydrous CaCl₂ absorbs water vapour; silica gel adsorbs it. Adsorption is a <b>surface phenomenon</b> and quick; absorption is a <b>bulk phenomenon</b> and slow. When both happen together, as when a dye is taken up by cotton fibres or chalk dipped in ink, McBain called it <b>sorption</b>.</p><p><b>Characteristics of adsorption</b> (textbook list):</p><ol><li>It can occur at any interface: gas-solid, liquid-solid, liquid-liquid, solid-solid and gas-liquid.</li><li>It is <b>spontaneous</b>, so the free energy falls: $\\Delta G \\lt 0$.</li><li>Adsorbed molecules lose freedom of movement, so randomness falls: $\\Delta S \\lt 0$.</li><li>Since $\\Delta G = \\Delta H - T\\Delta S$ is negative while $-T\\Delta S$ is positive, $\\Delta H$ must be negative: adsorption is always <b>exothermic</b>. The heat released is the <b>heat of adsorption</b>.</li><li>Adsorption is quick; absorption is slow.</li></ol><p>Examples from the book: charcoal adsorbs ammonia, silica gel adsorbs water vapour, and charcoal adsorbs colouring matter from sugar solution.</p>',
        fig: FIG_ADS, cap: 'Left: ammonia (or any gas) gathers only on the surface of charcoal. Right: water taken up by anhydrous CaCl₂ spreads through the whole solid.',
        f: [
          ['Adsorption', 'accumulation of a substance at the surface of another, with a higher concentration at the surface than in the bulk'],
          ['Adsorbate and adsorbent', 'adsorbate: the substance held (NH₃, dye); adsorbent: the surface that holds it (charcoal, silica gel)'],
          ['Absorption', 'uniform distribution of a substance through the bulk of another (water in anhydrous CaCl₂)'],
          ['Sorption', 'adsorption and absorption taking place together (term introduced by McBain)'],
          ['Desorption', 'removal of the adsorbed substance from the surface, by heating or lowering the pressure'],
          ['Thermodynamics', '$\\Delta G \\lt 0$, $\\Delta S \\lt 0$, therefore $\\Delta H \\lt 0$: adsorption is exothermic'],
          ['Heat of adsorption', 'heat released when one mole of adsorbate is adsorbed on the surface']
        ],
        ex: [
          ['Using $\\Delta G = \\Delta H - T\\Delta S$, show that adsorption of a gas on a solid must be exothermic.', 'Adsorption is spontaneous, so $\\Delta G \\lt 0$.<br>The gas molecules move freely in three dimensions; once adsorbed they are confined to the surface, so the randomness falls: $\\Delta S \\lt 0$, which makes $-T\\Delta S$ positive.<br>For $\\Delta G = \\Delta H + (-T\\Delta S)$ to be negative with a positive second term, $\\Delta H$ must be negative, and larger in size than $T\\Delta S$.<br><b>So adsorption is exothermic</b>. As adsorption goes on, $|\\Delta H|$ becomes smaller; when $\\Delta H = T\\Delta S$, $\\Delta G = 0$ and adsorption equilibrium is reached.'],
        ],
        rules: [['Ad = at the surface; ab = all through the bulk.', 'If both occur, call it sorption, not adsorption.'], ['Adsorption always gives out heat.', 'This is why physisorption decreases as temperature rises (Le Chatelier).']],
        hooks: [['Silica gel Sits on the surface; CaCl₂ Soaks it all in.', 'Silica gel adsorbs moisture; anhydrous CaCl₂ absorbs it.'], ['G down, S down, so H down', 'ΔG and ΔS are both negative for adsorption, so ΔH is negative too.']],
        mist: ['Writing “ΔS is positive for adsorption”. The gas loses freedom on the surface, so ΔS is negative.', 'Using adsorption and absorption as the same word. A one-mark question often turns on the difference.'],
        board: 'One-mark questions on the signs of ΔG, ΔH and ΔS for adsorption, on adsorbate and adsorbent, and 2-mark questions such as “distinguish adsorption and absorption” or “what is sorption?”.',
        ask: ['1 mark: for adsorption of a gas on a solid, the signs of ΔH and ΔS are ...', '2 marks: distinguish between adsorption and absorption', '2 marks: why is adsorption always exothermic?']
      },
      {
        id: 'types', icon: '⚖️', name: 'Physisorption, chemisorption and factors affecting adsorption', sec: '10.1.1 and 10.1.2',
        idea: '<p>Depending on the force that holds the adsorbate, adsorption is of two types.</p><p><b>Physical adsorption (physisorption)</b>: the gas is held by weak <b>van der Waals forces</b>. It is fast, reversible, not specific, forms many layers, and releases little heat (about 40 kJ mol⁻¹ or less, similar to a heat of condensation).</p><p><b>Chemical adsorption (chemisorption)</b>: the gas forms <b>chemical bonds</b> with the surface atoms. It is slow, specific, forms only one layer, needs activation energy, and releases much more heat (about 40 to 400 kJ mol⁻¹, similar to a heat of reaction). Hydrogen on nickel is chemisorbed as H atoms; oxygen on tungsten forms a surface oxide.</p>' + TBL(['Property', 'Physisorption', 'Chemisorption'], PHYCHEM) +
          '<p><b>Effect of temperature</b> (the isobars in the figure). Physisorption is exothermic, so x/m falls steadily as T rises. Chemisorption needs activation energy, so at first x/m <b>rises</b> with temperature as more molecules can cross the barrier; at higher temperatures the exothermic nature wins and the gas desorbs, so x/m <b>falls</b>. A gas may be physisorbed at low temperature and chemisorbed at a higher one (H₂ on Ni).</p><p><b>Factors affecting adsorption of a gas on a solid</b> (10.1.2):</p><ol><li><b>Nature of the adsorbent and its surface area</b>: the larger the surface area, the greater the adsorption. Finely divided or porous solids (activated charcoal, silica gel, finely divided Ni and Pt) adsorb most. Charcoal is activated by heating it in steam or in vacuum to open its pores.</li><li><b>Nature of the adsorbate</b>: gases that liquefy easily, with high <b>critical temperature</b> and stronger van der Waals forces, are adsorbed more. SO₂ (critical temperature 430 K) and NH₃ (405 K) are adsorbed far more than CO₂ (304 K), CH₄ (191 K), N₂ (126 K) or H₂ (33 K).</li><li><b>Pressure</b>: physisorption increases with pressure until the surface is saturated (the Freundlich isotherm, next topic); chemisorption is hardly changed.</li><li><b>Temperature</b>: as described above.</li><li><b>Activation of the adsorbent</b>: removing gases already held (by heating) and roughening or subdividing the surface increases adsorption.</li></ol>',
        fig: FIG_ISOBAR, cap: 'Adsorption isobars. Physisorption falls as temperature rises. Chemisorption first rises (activation energy must be supplied) and then falls (exothermic process, desorption at high temperature).',
        f: [
          ['Physisorption', 'van der Waals forces; multilayer; reversible; non-specific; about 40 kJ mol⁻¹; decreases with rise in temperature'],
          ['Chemisorption', 'chemical bonds; monolayer; irreversible; specific; 40 to 400 kJ mol⁻¹; first increases then decreases with temperature'],
          ['Adsorption isobar', 'graph of x/m against temperature at constant pressure'],
          ['Surface area', 'more surface area (finely divided, porous solids) means more adsorption'],
          ['Critical temperature', 'higher critical temperature means the gas liquefies easily, has stronger van der Waals forces and is adsorbed more'],
          ['Order on charcoal', 'SO₂ > NH₃ > CO₂ > CH₄ > N₂ > H₂ (same order as critical temperature)']
        ],
        ex: [
          ['Which gas is adsorbed more readily on charcoal, NH₃ or N₂? Give the reason.', '<b>NH₃</b>. Its critical temperature (405 K) is much higher than that of N₂ (126 K). NH₃ liquefies easily, its molecules have stronger intermolecular (van der Waals) forces, so the charcoal surface holds it more strongly.'],
          ['Why does chemisorption first increase and then decrease as temperature rises?', 'Chemisorption involves bond formation and needs an appreciable activation energy. At low temperature few molecules have this energy, so adsorption is small; raising the temperature supplies it, so x/m increases. Chemisorption is also exothermic, so beyond a certain temperature the equilibrium shifts towards desorption (Le Chatelier) and x/m decreases.'],
          ['Why is the heat of chemisorption much higher than the heat of physisorption?', 'In chemisorption true chemical bonds form between the adsorbate and surface atoms; bond formation releases energy comparable to that of a chemical reaction (40 to 400 kJ mol⁻¹). Physisorption involves only weak van der Waals attraction, so the energy released is small (about 40 kJ mol⁻¹ or less), like a heat of condensation.']
        ],
        rules: [['Physisorption: weak, fast, many layers, any gas, goes down with heat.', 'Chemisorption is the opposite on almost every row, except that both are exothermic.'], ['Easily liquefied gases are adsorbed more.', 'Compare critical temperatures, not molar masses: CO₂ is heavier than NH₃ but is adsorbed less.']],
        hooks: [['Physi = Feeble; Chemi = Committed', 'Physisorption is weak and reversible; chemisorption forms bonds and stays.'], ['Chemisorption isobar is a hill', 'Up (activation energy) then down (exothermic).']],
        mist: ['Saying chemisorption forms multilayers. Once the surface sites are bonded, no more bonds can form: it is a monolayer.', 'Saying physisorption increases with temperature. It always decreases.', 'Comparing gases by molar mass instead of by critical temperature (ease of liquefaction).'],
        board: 'The physisorption against chemisorption table is a favourite 3-mark or 5-mark answer (write at least six rows for 3 marks). One-mark questions pick a single row (“which is not a property of physisorption?”), and 2-mark questions ask about critical temperature or the chemisorption isobar.',
        ask: ['1 mark: which of these is not a property of physisorption?', '2 marks: which gas is adsorbed more on charcoal, NH₃ or N₂? why?', '3 marks: distinguish physisorption and chemisorption (six points)', '3 marks: explain the factors that affect adsorption of a gas on a solid'],
        lab: 'adsort'
      },
      {
        id: 'isotherm', icon: '📈', name: 'Adsorption isotherms, isobars and the Freundlich isotherm', sec: '10.1.3 and 10.1.3.1',
        idea: '<p>The extent of adsorption is written as <b>x/m</b>: the mass x of gas adsorbed on a mass m of adsorbent. It depends on pressure and temperature, and two kinds of graph describe it.</p><ul><li><b>Adsorption isotherm</b>: x/m plotted against pressure p at <b>constant temperature</b>.</li><li><b>Adsorption isobar</b>: x/m plotted against temperature at <b>constant pressure</b> (previous topic).</li></ul><p><b>Shape of the isotherm.</b> At low pressure x/m rises steeply and almost in proportion to p. As pressure rises the curve bends, because the surface is filling up. At a certain pressure, the <b>saturation pressure Pₛ</b>, the surface is fully covered and x/m stops increasing. At a lower temperature the whole curve lies higher, since physisorption is exothermic.</p><p><b>Freundlich adsorption isotherm.</b> Freundlich described the curved part by the empirical equation $\\frac{x}{m} = kp^{1/n}$, where k and n are constants for a given adsorbent, adsorbate and temperature, and n is greater than 1, so the power 1/n lies between 0 and 1.</p><ul><li>At low pressure the curve behaves as if 1/n = 1: x/m is proportional to p.</li><li>At high pressure it behaves as if 1/n = 0: x/m is independent of p (saturation).</li><li>In between, x/m is proportional to $p^{1/n}$.</li></ul><p>Taking logarithms gives $\\log\\frac{x}{m} = \\log k + \\frac{1}{n}\\log p$. A plot of log(x/m) against log p is a <b>straight line</b> with <b>slope 1/n</b> and <b>intercept log k</b>. If experimental points fall on such a line, the Freundlich isotherm holds; k and n are read from the graph.</p><p>For adsorption from solution, pressure is replaced by concentration: $\\frac{x}{m} = kC^{1/n}$.</p><p><b>Limitations</b> (as in the book): the equation is purely <b>empirical</b>, with no theoretical basis; it holds only over a <b>limited range of pressure</b> and fails at high pressure, where x/m becomes constant.</p><p><i>Beyond the textbook (not asked in the board paper):</i> Langmuir derived an isotherm from theory by assuming a monolayer on identical sites, $\\frac{x}{m} = \\frac{ap}{1 + bp}$. It gives x/m proportional to p at low pressure and a constant limit at high pressure, which explains saturation. Students preparing for entrance tests should know its name and assumption.</p>',
        fig: FIG_ISO, cap: 'Freundlich adsorption isotherms. x/m rises with pressure and levels off at the saturation pressure Pₛ. At a lower temperature (T₁) adsorption is greater.',
        figs: [{ svg: FIG_LOG, cap: 'The log form of the Freundlich isotherm is a straight line: slope 1/n, intercept log k on the log(x/m) axis.' }],
        f: [
          ['x/m', 'mass of gas adsorbed per unit mass of adsorbent: the extent of adsorption'],
          ['Adsorption isotherm', 'x/m against pressure at constant temperature'],
          ['Freundlich isotherm', '$\\frac{x}{m} = kp^{1/n}$ (n greater than 1)'],
          ['Log form', '$\\log\\frac{x}{m} = \\log k + \\frac{1}{n}\\log p$: slope $\\frac{1}{n}$, intercept $\\log k$'],
          ['From solution', '$\\frac{x}{m} = kC^{1/n}$, C = equilibrium concentration'],
          ['Low and high pressure', 'low p: x/m ∝ p; high p: x/m constant (saturation pressure Pₛ)'],
          ['Langmuir (beyond the book)', '$\\frac{x}{m} = \\frac{ap}{1 + bp}$, based on monolayer adsorption']
        ],
        der: [
          {
            kind: 'Derivation', h: 'Obtain the linear (log) form of the Freundlich isotherm and show how k and n are found',
            fig: FIG_LOG,
            steps: [
              'Freundlich isotherm: $\\frac{x}{m} = kp^{1/n}$, where x is the mass of gas adsorbed on mass m of adsorbent at pressure p, and k, n are constants (n greater than 1) at a given temperature.',
              'Take logarithms on both sides: $\\log\\frac{x}{m} = \\log k + \\log p^{1/n}$.',
              'Using $\\log a^{b} = b\\log a$: $\\log\\frac{x}{m} = \\log k + \\frac{1}{n}\\log p$.',
              'This has the form y = c + mx with $y = \\log\\frac{x}{m}$, $x = \\log p$, slope $\\frac{1}{n}$ and intercept $\\log k$.',
              'Measure x/m at several pressures, plot log(x/m) against log p. A straight line confirms the isotherm. Slope gives 1/n (hence n); the intercept on the log(x/m) axis gives log k (hence k = antilog of the intercept).'
            ],
            res: '$\\log\\frac{x}{m} = \\log k + \\frac{1}{n}\\log p$: slope $= \\frac{1}{n}$, intercept $= \\log k$'
          }
        ],
        ex: [
          ['For the adsorption of a gas on charcoal at 300 K, k = 0.5 and n = 2 (x/m in mg of gas per g of charcoal, p in bar). Find x/m at 16 bar, and the mass of gas taken up by 5 g of charcoal.', '$\\frac{x}{m} = kp^{1/n} = 0.5\\times16^{1/2} = 0.5\\times4 = 2.0$ mg g⁻¹.<br>x = 2.0 × 5 = <b>10 mg</b> of gas on 5 g of charcoal.'],
          ['At a fixed temperature, x/m is 0.4 at 8 atm and 0.8 at 64 atm. Find n and k of the Freundlich isotherm.', 'Divide the two Freundlich equations: $\\frac{0.8}{0.4} = \\left(\\frac{64}{8}\\right)^{1/n}$, so $2 = 8^{1/n}$.<br>$\\frac{1}{n} = \\frac{\\log 2}{\\log 8} = \\frac{0.3010}{0.9031} = \\frac{1}{3}$, so <b>n = 3</b>.<br>$k = \\frac{0.4}{8^{1/3}} = \\frac{0.4}{2} = $ <b>0.2</b>.'],
          ['A plot of log(x/m) against log p is a straight line of slope 0.5 and intercept −0.301. Find k, n and x/m at p = 4 atm.', 'Slope $\\frac{1}{n} = 0.5$, so <b>n = 2</b>. Intercept $\\log k = -0.301$, so k = antilog(−0.301) = <b>0.5</b>.<br>$\\frac{x}{m} = 0.5\\times4^{0.5} = 0.5\\times2 = $ <b>1.0</b>.']
        ],
        rules: [['Slope is 1/n, not n.', 'If the slope is 0.25, n = 4. The slope is always less than 1 because n is greater than 1.'], ['The intercept is log k, not k.', 'Take the antilog: intercept 0.30 means k = 2.']],
        hooks: [['Freundlich: k p to the one over n', 'Remember “one over n”: that fraction makes the curve bend.'], ['Low p linear, high p flat', 'The isotherm is a straight start, a curve, then a plateau at Pₛ.']],
        mist: ['Copying the textbook line “n is always less than unity” literally. In $\\frac{x}{m} = kp^{1/n}$ it is the power 1/n that is less than 1; n itself is greater than 1. Write it this way in the exam.', 'Plotting x/m against log p, or log(x/m) against p. Both axes must be logarithmic to get a straight line.', 'Reading k directly as the intercept instead of taking the antilog.'],
        board: 'The log plot (one-mark: “the slope of the Freundlich plot is”) is the commonest question. A 3-mark answer asks for the Freundlich isotherm with its log form and graph; a 5-mark answer adds the isotherm at different temperatures and the limitations. Short numericals on k and n appear occasionally.',
        ask: ['1 mark: in the plot of log(x/m) against log p, the slope and intercept are ...', '2 marks: define adsorption isotherm and adsorption isobar', '3 marks: explain the Freundlich adsorption isotherm with a graph', '5 marks: Freundlich isotherm, its log form, graphs and limitations'],
        lab: 'freundcalc'
      },
      {
        id: 'adsapp', icon: '🛠️', name: 'Applications of adsorption', sec: '10.1.4',
        idea: '<p>Adsorption is used every day, from gas masks to sugar refining. The textbook lists these applications; learn one line on each.</p><ol><li><b>Gas masks</b>: activated charcoal (or a mixture of adsorbents) adsorbs poisonous gases, and purifies the air breathed in mines and during chemical attacks.</li><li><b>High vacuum</b>: charcoal cooled in liquid air adsorbs the last traces of gas from a vessel (Dewar flasks).</li><li><b>Softening of hard water</b>: in the permutit (zeolite) process, Ca²⁺ and Mg²⁺ ions are exchanged for Na⁺ ions at the surface of sodium aluminium silicate.</li><li><b>Ion exchange resins</b>: cation exchange resins (R–SO₃H) and anion exchange resins (R–NH₃⁺OH⁻) remove all ions and give <b>demineralised (deionised) water</b>.</li><li><b>Refining of petroleum and vegetable oils</b>: fuller’s earth and activated clays adsorb colouring matter and impurities.</li><li><b>Decolourisation of sugar</b>: animal charcoal adsorbs the colouring matter from raw sugar solution.</li><li><b>Chromatography</b>: the components of a mixture are adsorbed to different extents on a column (alumina, silica gel) and are separated.</li><li><b>Heterogeneous catalysis</b>: reactants are adsorbed on finely divided Fe (Haber process), Pt or V₂O₅ (contact process), Ni (hydrogenation of oils).</li><li><b>Qualitative analysis</b>: Al(OH)₃ precipitate adsorbs blue litmus to give the <b>blue lake</b> test for Al³⁺.</li><li><b>Medicine</b>: some drugs act by being adsorbed on germs; charcoal adsorbs toxins.</li><li><b>Froth flotation</b>: pine oil is adsorbed on sulphide ore particles, which rise with the froth while gangue is wetted and sinks.</li><li><b>Mordants and dyes</b>: alum acts as a mordant; dyes are fixed on fabrics by adsorption.</li><li><b>Adsorption indicators</b>: dyes such as eosin and fluorescein are adsorbed on the precipitate at the end point of precipitation titrations (AgNO₃ against halide), and the colour changes.</li></ol>',
        f: [
          ['Gas mask', 'activated charcoal adsorbs poisonous gases'],
          ['Permutit process', 'Na⁺ of sodium aluminium silicate exchanges with Ca²⁺ and Mg²⁺ of hard water'],
          ['Ion exchange resins', 'R–SO₃H removes cations (gives H⁺); R–NH₃⁺OH⁻ removes anions (gives OH⁻); H⁺ + OH⁻ → H₂O'],
          ['Blue lake test', 'Al(OH)₃ adsorbs blue litmus: test for Al³⁺'],
          ['Sugar decolourisation', 'animal charcoal adsorbs colouring matter'],
          ['Froth flotation', 'pine oil adsorbed on sulphide ore particles (Unit 1)'],
          ['Adsorption indicators', 'eosin, fluorescein: colour change on the precipitate at the end point']
        ],
        rx: [
          ['Na₂Al₂Si₂O₈ + CaCl₂ → CaAl₂Si₂O₈ + 2NaCl', 'permutit (sodium zeolite) softens hard water by ion exchange; regenerated with brine (NaCl)'],
          ['2R–SO₃H + Ca²⁺ → (R–SO₃)₂Ca + 2H⁺', 'cation exchange resin removes Ca²⁺ and Mg²⁺ (also Na⁺)'],
          ['R–NH₃⁺OH⁻ + Cl⁻ → R–NH₃⁺Cl⁻ + OH⁻', 'anion exchange resin removes Cl⁻, SO₄²⁻; the H⁺ and OH⁻ released form water: demineralised water']
        ],
        ex: [
          ['Explain how ion exchange resins give demineralised water.', 'Hard water is passed first through a cation exchange resin, R–SO₃H, which exchanges its H⁺ for Ca²⁺, Mg²⁺ and Na⁺ held on the resin surface: 2R–SO₃H + Ca²⁺ → (R–SO₃)₂Ca + 2H⁺.<br>It then passes through an anion exchange resin, R–NH₃⁺OH⁻, which exchanges OH⁻ for Cl⁻, SO₄²⁻ and HCO₃⁻: R–NH₃⁺OH⁻ + Cl⁻ → R–NH₃⁺Cl⁻ + OH⁻.<br>The H⁺ and OH⁻ released combine: H⁺ + OH⁻ → H₂O. The water coming out is free of all ions: <b>demineralised water</b>. The resins are regenerated with dilute acid and dilute alkali.'],
          ['How does a gas mask protect against poisonous gases?', 'The canister holds activated charcoal (sometimes with other adsorbents). Poisonous gases have high critical temperatures and are strongly adsorbed on the large surface of the charcoal, while O₂ and N₂ (low critical temperatures) pass through. The air breathed in is therefore free of the poisonous gas.']
        ],
        rules: [['Every application uses the large surface of a finely divided or porous solid.', 'If asked “why activated charcoal?”, the answer is its very large surface area.'], ['Ion exchange is adsorption followed by exchange at the surface.', 'Permutit exchanges only cations (Na⁺ in place of Ca²⁺, Mg²⁺); a pair of resins removes all ions.']],
        hooks: [['Gas, Vacuum, Water, Oil, Sugar, Columns, Catalysts, Lakes, Medicine, Ores, Dyes, Indicators', 'One-word list of the uses of adsorption, in roughly the book’s order.']],
        mist: ['Writing that permutit gives demineralised water. It only replaces Ca²⁺ and Mg²⁺ by Na⁺; the water still has ions.', 'Calling the blue lake test a test for Fe³⁺ or Zn²⁺. It is for Al³⁺.'],
        board: 'Mostly one-mark (“blue lake is formed by”, “gas masks contain”) and 2-mark or 3-mark questions asking for two or three applications of adsorption.',
        ask: ['1 mark: the substance used in a gas mask is ...', '2 marks: write any two applications of adsorption', '3 marks: explain three applications of adsorption']
      },
      {
        id: 'catal', icon: '⚗️', name: 'Catalysis: types, promoters, poisons, autocatalysis and negative catalysis', sec: '10.2',
        idea: '<p>Berzelius (1835) used the word <b>catalyst</b> for a substance that <b>alters the rate of a chemical reaction without itself undergoing any permanent chemical change</b>. The phenomenon is <b>catalysis</b>.</p><ul><li><b>Positive catalysis</b>: the catalyst increases the rate (most catalysts).</li><li><b>Negative catalysis</b>: the catalyst decreases the rate. Such a substance is also called an <b>inhibitor</b>.</li></ul><p><b>Homogeneous catalysis</b>: reactants, products and catalyst are in the <b>same phase</b>. Gas phase: NO catalyses the oxidation of SO₂ (lead chamber process); iodine vapour catalyses the decomposition of acetaldehyde. Liquid phase: H⁺ catalyses the hydrolysis of cane sugar and of esters.</p><p><b>Heterogeneous (contact) catalysis</b>: the catalyst is in a <b>different phase</b>, usually a finely divided solid or a metal gauze, with gaseous or liquid reactants. Examples: Pt or V₂O₅ in the contact process, Fe in the Haber process, Pt gauze in the Ostwald process, Ni in hydrogenation.</p><p><b>Promoters (activators)</b>: substances that are not catalysts themselves but <b>increase the activity</b> of a catalyst. Molybdenum (or Al₂O₃) promotes the iron catalyst in the Haber process.</p><p><b>Catalytic poisons</b>: substances that <b>destroy the activity</b> of a catalyst, often in very small amounts. As₂O₃ poisons Pt in the contact process; H₂S poisons Fe in the Haber process; CO poisons Pt in the combination of H₂ and O₂. This is why reactant gases are purified before they reach the catalyst.</p><p><b>Autocatalysis</b>: one of the <b>products itself acts as the catalyst</b>, so the reaction starts slowly and speeds up as product forms. In the hydrolysis of ethyl acetate, the acetic acid formed catalyses the reaction; in the decomposition of arsine, arsenic formed is the catalyst. The oxidation of oxalic acid by KMnO₄, catalysed by the Mn²⁺ it produces, is another well-known case.</p><p><b>Negative catalysis</b>: ethanol slows the oxidation of chloroform to poisonous phosgene, so a little ethanol is added to stored chloroform; dilute acid or glycerol slows the decomposition of H₂O₂ during storage.</p>',
        f: [
          ['Catalyst', 'a substance that alters the rate of a reaction without itself undergoing permanent chemical change'],
          ['Homogeneous catalysis', 'catalyst in the same phase as the reactants (NO in the lead chamber process, H⁺ in ester hydrolysis)'],
          ['Heterogeneous catalysis', 'catalyst in a different phase (Fe in Haber, Pt or V₂O₅ in contact process)'],
          ['Promoter', 'increases the activity of a catalyst: Mo (or Al₂O₃) for Fe in Haber'],
          ['Catalytic poison', 'destroys the activity of a catalyst: As₂O₃ for Pt (contact), H₂S for Fe (Haber), CO for Pt'],
          ['Autocatalysis', 'a product acts as the catalyst: CH₃COOH in ester hydrolysis, As in AsH₃ decomposition'],
          ['Negative catalyst (inhibitor)', 'slows a reaction: ethanol in CHCl₃, glycerol or dilute acid in H₂O₂']
        ],
        rx: [
          ['2SO₂ + O₂ → 2SO₃', 'homogeneous, gas phase: NO catalyst (lead chamber process)'],
          ['CH₃CHO → CH₄ + CO', 'homogeneous, gas phase: I₂ vapour catalyst'],
          ['C₁₂H₂₂O₁₁ + H₂O → C₆H₁₂O₆ (glucose) + C₆H₁₂O₆ (fructose)', 'homogeneous, liquid phase: H⁺ (mineral acid) catalyst, inversion of cane sugar'],
          ['CH₃COOCH₃ + H₂O ⇌ CH₃COOH + CH₃OH', 'homogeneous, liquid phase: H⁺ catalyst, hydrolysis of methyl acetate'],
          ['2SO₂ + O₂ ⇌ 2SO₃', 'heterogeneous: Pt or V₂O₅, contact process; poisoned by As₂O₃'],
          ['N₂ + 3H₂ ⇌ 2NH₃', 'heterogeneous: finely divided Fe with Mo as promoter, Haber process; poisoned by H₂S'],
          ['4NH₃ + 5O₂ → 4NO + 6H₂O', 'heterogeneous: Pt gauze, Ostwald process'],
          ['CH₂=CH₂ + H₂ → CH₃–CH₃', 'heterogeneous: finely divided Ni, hydrogenation'],
          ['2H₂O₂ → 2H₂O + O₂', 'heterogeneous with colloidal Pt; slowed (negative catalysis) by glycerol or dilute acid'],
          ['CH₃COOC₂H₅ + H₂O → CH₃COOH + C₂H₅OH', 'autocatalysis: CH₃COOH formed catalyses the hydrolysis'],
          ['2AsH₃ → 2As + 3H₂', 'autocatalysis: As formed catalyses the decomposition'],
          ['4CHCl₃ + 3O₂ → 4COCl₂ + 2H₂O + 2Cl₂', 'negative catalysis: ethanol slows this oxidation (phosgene formation) in stored chloroform']
        ],
        ex: [
          ['Classify as homogeneous or heterogeneous catalysis: (i) N₂ + 3H₂ ⇌ 2NH₃ over Fe, (ii) hydrolysis of cane sugar with dilute H₂SO₄, (iii) 2SO₂ + O₂ → 2SO₃ with NO, (iv) hydrogenation of oil over Ni.', '(i) <b>Heterogeneous</b>: gases on solid Fe.<br>(ii) <b>Homogeneous</b>: sucrose, water and H⁺ all in one aqueous phase.<br>(iii) <b>Homogeneous</b>: SO₂, O₂ and NO are all gases.<br>(iv) <b>Heterogeneous</b>: liquid oil and H₂ gas on solid Ni.'],
          ['When ethyl acetate is hydrolysed with water alone, the rate is very small at first and increases with time. Explain.', 'The reaction CH₃COOC₂H₅ + H₂O → CH₃COOH + C₂H₅OH produces acetic acid. The H⁺ ions from this acid catalyse the hydrolysis, so as more acid forms, the reaction speeds up. This is <b>autocatalysis</b>: a product of the reaction acts as its catalyst.'],
          ['Why is a small amount of ethanol added to chloroform kept in a brown bottle?', 'In light and air chloroform is slowly oxidised to poisonous phosgene: 4CHCl₃ + 3O₂ → 4COCl₂ + 2H₂O + 2Cl₂. Ethanol acts as a <b>negative catalyst</b> and slows this oxidation (it also converts any phosgene formed into harmless diethyl carbonate). The brown bottle cuts out light.']
        ],
        rules: [['Same phase: homogeneous. Different phase: heterogeneous.', 'Look at the phases of the catalyst and the reactants only; a liquid reaction on a solid catalyst is heterogeneous.'], ['Promoter helps the catalyst; poison kills it.', 'Neither is a catalyst for the reaction itself.']],
        hooks: [['Haber: Fe, Mo, and fear H₂S', 'Iron catalyst, molybdenum promoter, hydrogen sulphide poison.'], ['Contact: Pt hates arsenic', 'As₂O₃ poisons Pt in the contact process.'], ['Auto = self', 'In autocatalysis the product catalyses its own formation.']],
        mist: ['Calling the promoter a catalyst. Mo alone does not catalyse ammonia synthesis; it only makes Fe more active.', 'Treating NO in the lead chamber process as heterogeneous. NO is a gas like SO₂ and O₂: homogeneous.'],
        board: 'Frequently asked: one-mark match-the-following of catalysts and processes, and 2-mark or 3-mark questions defining promoters, catalytic poisons, autocatalysis or negative catalysis with an example each, or distinguishing homogeneous and heterogeneous catalysis.',
        ask: ['1 mark: an example of homogeneous catalysis is ...', '2 marks: what are catalytic poisons? give an example', '2 marks: what is autocatalysis? give an example', '3 marks: distinguish homogeneous and heterogeneous catalysis with examples']
      },
      {
        id: 'charcat', icon: '📋', name: 'Characteristics of catalysts and activation energy', sec: '10.2.1',
        idea: '<p>The textbook lists these characteristics of a catalyst; write at least five in a 3-mark answer.</p><ol><li>Only a <b>very small amount</b> is needed: a trace of colloidal Pt speeds up the decomposition of a large volume of H₂O₂.</li><li>The catalyst is <b>unchanged in mass and chemical composition</b> at the end of the reaction, though its physical form may change (granular MnO₂ becomes a fine powder after catalysing the decomposition of KClO₃).</li><li>A catalyst <b>cannot start</b> a reaction that is not thermodynamically possible; it only speeds up one that is already possible.</li><li>A <b>finely divided</b> catalyst is more effective, because it offers a larger surface and more active centres.</li><li>A catalyst is <b>specific</b>: a particular catalyst works for a particular reaction.</li><li>In a reversible reaction the catalyst speeds up the forward and backward reactions <b>equally</b>. It helps the system reach equilibrium sooner but does <b>not change the position of equilibrium or the equilibrium constant</b>.</li><li>A catalyst works best at an <b>optimum temperature</b>.</li><li>A catalyst generally does not change the nature of the products (but the same reactants can give different products with different catalysts; see selectivity).</li></ol><p><b>Why a catalyst works.</b> For reaction, molecules must pass through an <b>activated complex</b>, and the energy needed to reach it is the <b>activation energy Eₐ</b>. A catalyst provides a <b>new path with lower activation energy</b>, so a larger fraction of molecules have enough energy to react and the rate rises. It does not change the energies of reactants and products, so <b>ΔH and ΔG are unchanged</b>. For the decomposition of H₂O₂ the book gives Eₐ about 18 kcal mol⁻¹ (about 75 kJ mol⁻¹) without a catalyst, 11.7 kcal mol⁻¹ (about 49 kJ mol⁻¹) with colloidal platinum and less than 2 kcal mol⁻¹ (about 8 kJ mol⁻¹) with the enzyme catalase.</p><p><b>Activity and selectivity.</b> The <b>activity</b> of a catalyst is its ability to increase the rate of a reaction; it depends largely on how strongly reactants are chemisorbed (neither too weakly nor too strongly). <b>Selectivity</b> is its ability to direct a reaction to give a particular product. From CO and H₂, nickel gives methane, a Cu/ZnO-Cr₂O₃ catalyst gives methanol, and copper gives formaldehyde.</p>',
        fig: FIG_EN, cap: 'A catalyst lowers the activation energy (Eₐ′ is smaller than Eₐ) by providing a different path. The energies of reactants and products, and so ΔH, are unchanged.',
        f: [
          ['Activation energy', 'minimum extra energy reactant molecules need to form the activated complex'],
          ['Action of a catalyst', 'gives an alternative path with lower activation energy; ΔH, ΔG and K unchanged'],
          ['Equilibrium', 'catalyst speeds up forward and backward reactions equally: equilibrium reached sooner, position unchanged'],
          ['Specificity', 'a catalyst works for a particular reaction'],
          ['Activity', 'ability to increase the rate; depends on the strength of chemisorption'],
          ['Selectivity', 'ability to direct a reaction to one product (CO + H₂ gives CH₄, CH₃OH or HCHO with different catalysts)'],
          ['H₂O₂ decomposition (book values)', 'Eₐ about 75 kJ mol⁻¹ uncatalysed, 49 kJ mol⁻¹ with colloidal Pt, under 8.4 kJ mol⁻¹ with an enzyme']
        ],
        rx: [
          ['CO + 3H₂ → CH₄ + H₂O', 'Ni catalyst: selectivity (methane)'],
          ['CO + 2H₂ → CH₃OH', 'Cu/ZnO-Cr₂O₃ catalyst: selectivity (methanol)'],
          ['CO + H₂ → HCHO', 'Cu catalyst: selectivity (formaldehyde)'],
          ['2KClO₃ → 2KCl + 3O₂', 'MnO₂ catalyst; MnO₂ recovered unchanged in mass, though powdered']
        ],
        ex: [
          ['Using the Arrhenius equation (Unit 7), estimate how many times faster H₂O₂ decomposes at 298 K when colloidal Pt lowers Eₐ from 75 to 49 kJ mol⁻¹. Assume the same frequency factor.', '$\\frac{k_{cat}}{k} = e^{(E_a - E_a^{\\prime})/RT} = e^{\\frac{26000}{8.314\\times298}} = e^{10.49}$<br>$\\approx 3.6\\times10^{4}$.<br>The reaction becomes about <b>36 000 times faster</b>, though the catalyst lowers Eₐ by only about a third.'],
          ['A catalyst increases the rate of the forward reaction of an equilibrium. Does it change the equilibrium constant? Explain.', 'No. The catalyst lowers the activation energy of the forward and the backward reactions by the same amount (both pass over the same, lower barrier), so both rates increase by the same factor. The equilibrium constant $K = \\frac{k_f}{k_b}$ is unchanged; equilibrium is only reached sooner. Also ΔG° is unchanged, and $\\Delta G^{\\circ} = -RT\\ln K$.']
        ],
        rules: [['A catalyst changes the path, not the start or the end.', 'ΔH, ΔG and K are unchanged; only Eₐ and the rate change.'], ['A catalyst cannot make an impossible reaction go.', 'It can only speed up a reaction with negative ΔG.']],
        hooks: [['Small, Same, Specific, Speedy-to-equilibrium, Surface, Sweet-spot temperature', 'Six S words for the characteristics of a catalyst.']],
        mist: ['Writing that a catalyst shifts equilibrium to the right. It does not change the equilibrium position or K.', 'Saying a catalyst supplies activation energy. It lowers the activation energy by giving a different path.'],
        board: 'A steady 3-mark question: “write the characteristics of a catalyst”. One-mark questions test that a catalyst does not change ΔH or K. Activity and selectivity are asked as a 2-mark or 3-mark question from the book-back.',
        ask: ['1 mark: a catalyst does not change ...', '2 marks: what are activity and selectivity of a catalyst?', '3 marks: write any five characteristics of catalysts']
      },
      {
        id: 'theory', icon: '🔬', name: 'Theories of catalysis: intermediate compound formation and adsorption', sec: '10.2.2',
        idea: '<p>Two theories explain how a catalyst lowers the activation energy.</p><p><b>1. Intermediate compound formation theory</b> (mainly for homogeneous catalysis). The catalyst first combines with one of the reactants to form an <b>unstable intermediate compound</b>. The intermediate then reacts with the other reactant to give the product and <b>regenerates the catalyst</b>:</p><p style="text-align:center">A + C → AC (intermediate) &nbsp;&nbsp; AC + B → AB + C</p><p>Each of the two steps has a lower activation energy than the direct reaction A + B → AB, so the overall reaction is faster. Book examples: the Friedel-Crafts reaction (AlCl₃), the decomposition of KClO₃ (MnO₂), formation of water (Cu) and oxidation of HCl by air (CuCl₂). In the lead chamber process, NO is carried through NO₂ in the same way.</p><p><b>Limitations</b>: it fails to explain the action of <b>catalytic poisons</b> and of <b>promoters</b>, and it cannot explain the mechanism of <b>heterogeneous</b> catalysis.</p><p><b>2. Adsorption theory</b> (for heterogeneous catalysis, contact catalysis). The surface of a solid catalyst is not smooth: it has free valencies at <b>active centres</b> (corners, edges, cracks). Reactant molecules are adsorbed on these centres. Adsorption brings them close together, raises their concentration at the surface, and weakens their bonds, so they react through an <b>activated complex</b> of lower energy. The products then leave the surface, freeing the centres. Five steps (figure):</p><ol><li>Diffusion of reactant molecules from the bulk to the catalyst surface.</li><li>Adsorption of the reactant molecules on the active centres.</li><li>Formation of the activated complex and its decomposition into products on the surface.</li><li>Desorption of the product molecules from the surface.</li><li>Diffusion of the products away from the surface.</li></ol><p>The theory explains why: (i) a <b>finely divided</b> catalyst works better (larger surface, more active centres); (ii) <b>poisons</b> act (they are adsorbed strongly on the active centres and block them); (iii) <b>promoters</b> act (they increase the number of active centres or change the crystal surface); (iv) <b>desorption</b> must be easy (a good catalyst holds reactants firmly enough to activate them but releases products readily, otherwise the surface is clogged).</p>',
        fig: FIG_ADT, cap: 'Adsorption theory: reactants A and B diffuse to the catalyst, are adsorbed on active centres, react through an activated complex, and the product AB desorbs and diffuses away.',
        f: [
          ['Intermediate compound theory', 'A + C → AC; AC + B → AB + C (C = catalyst, regenerated)'],
          ['Its limitations', 'cannot explain poisons, promoters or heterogeneous catalysis'],
          ['Adsorption theory', 'reactants adsorbed on active centres of a solid catalyst react with lower activation energy'],
          ['Active centres', 'sites with free valencies on a rough catalyst surface (corners, edges, cracks)'],
          ['Five steps', 'diffusion, adsorption, reaction (activated complex), desorption, diffusion away'],
          ['Poison (adsorption view)', 'adsorbed strongly on active centres and blocks them'],
          ['Promoter (adsorption view)', 'increases the number of active centres']
        ],
        rx: [
          ['CH₃Cl + AlCl₃ → [CH₃]⁺[AlCl₄]⁻ (intermediate); C₆H₆ + [CH₃]⁺[AlCl₄]⁻ → C₆H₅CH₃ + AlCl₃ + HCl', 'Friedel-Crafts methylation: AlCl₃ regenerated'],
          ['2KClO₃ + 6MnO₂ → 6MnO₃ + 2KCl; 6MnO₃ → 6MnO₂ + 3O₂', 'decomposition of KClO₃: MnO₃ is the intermediate, MnO₂ regenerated'],
          ['2Cu + ½O₂ → Cu₂O; Cu₂O + H₂ → H₂O + 2Cu', 'formation of water with Cu catalyst: Cu₂O intermediate'],
          ['2CuCl₂ → Cl₂ + Cu₂Cl₂; 2Cu₂Cl₂ + O₂ → 2Cu₂OCl₂; 2Cu₂OCl₂ + 4HCl → 2H₂O + 4CuCl₂', 'oxidation of HCl by air with CuCl₂ (overall 4HCl + O₂ → 2H₂O + 2Cl₂): Cu₂OCl₂ intermediate'],
          ['2NO + O₂ → 2NO₂; NO₂ + SO₂ → SO₃ + NO', 'lead chamber process: NO₂ is the intermediate, NO regenerated']
        ],
        der: [
          {
            kind: 'Mechanism', h: 'Adsorption theory of heterogeneous catalysis (example: hydrogenation of ethylene on nickel)',
            fig: FIG_ADT,
            steps: [
              '<b>Diffusion</b>: molecules of C₂H₄ and H₂ diffuse from the gas to the surface of finely divided Ni.',
              '<b>Adsorption</b>: the molecules are adsorbed on the active centres of the Ni surface. H₂ is chemisorbed and its H–H bond weakens (dissociates into H atoms held on Ni); C₂H₄ is held through its π electrons. Adsorption raises the surface concentration of reactants and brings them close together.',
              '<b>Reaction</b>: the adsorbed molecules form an activated complex of lower energy than in the uncatalysed reaction; H atoms add to the carbon atoms and C₂H₆ forms on the surface.',
              '<b>Desorption</b>: the product C₂H₆ is held only weakly and leaves the surface, freeing the active centres.',
              '<b>Diffusion</b>: C₂H₆ diffuses away from the surface; the freed centres adsorb fresh C₂H₄ and H₂ and the cycle repeats.'
            ],
            res: 'CH₂=CH₂ + H₂ → CH₃–CH₃ on Ni, through adsorption, surface reaction and desorption; the catalyst surface is regenerated every cycle.'
          }
        ],
        ex: [
          ['Why is desorption important for a substance to act as a good catalyst?', 'In heterogeneous catalysis the reaction takes place on the active centres. If the product stayed adsorbed, the centres would remain covered and no fresh reactant could be adsorbed, so the reaction would stop. A good catalyst therefore holds the reactants strongly enough to activate them, but lets the products <b>desorb readily</b> so the surface is continuously renewed.'],
          ['Explain with the adsorption theory why finely divided nickel is a better catalyst than a nickel block, and why traces of sulphur compounds spoil it.', 'Finely divided Ni has a far larger surface area and so many more active centres for adsorbing H₂ and the unsaturated compound; the rate is higher.<br>Sulphur compounds are chemisorbed very strongly on the same active centres and are not released. They block the centres, so fewer reactant molecules can be adsorbed: the Ni is <b>poisoned</b>.']
        ],
        rules: [['Homogeneous: think intermediate compound. Heterogeneous: think adsorption.', 'A 5-mark answer on the theories should give both, each with an example.'], ['Every intermediate theory example must end with the catalyst regenerated.', 'Check that the catalyst appears unchanged on the right of the last step.']],
        hooks: [['D-A-R-D-D', 'Diffuse, Adsorb, React, Desorb, Diffuse: the five steps of adsorption theory.'], ['A + C, then AC + B', 'Catalyst in, intermediate, catalyst out.']],
        mist: ['Leaving out desorption in the adsorption theory steps. Without it the catalyst would be used up.', 'Writing the KClO₃ example without balancing: 2KClO₃ + 6MnO₂ → 6MnO₃ + 2KCl, then 6MnO₃ → 6MnO₂ + 3O₂.'],
        board: 'A frequent 5-mark question: “explain the intermediate compound formation theory and the adsorption theory of catalysis”. Book-back also asks for the intermediate compound theory with an example (3 marks), and why desorption matters (2 marks).',
        ask: ['2 marks: why is desorption important for a good catalyst?', '3 marks: explain the intermediate compound formation theory with an example', '5 marks: explain the adsorption theory of catalysis with its steps; how does it explain poisons and promoters?'],
        lab: 'adtorder'
      },
      {
        id: 'enzyme', icon: '🧬', name: 'Enzyme catalysis and its mechanism', sec: '10.3 and 10.3.1',
        idea: '<p><b>Enzymes</b> are complex nitrogenous organic compounds, mostly proteins of high molar mass, produced by living cells. In water they form colloidal solutions. They catalyse the reactions of living systems, so they are called <b>biochemical catalysts</b>, and the process is <b>enzyme catalysis</b>.</p><p><b>Characteristics of enzyme catalysis</b> (textbook list):</p><ol><li><b>Very efficient</b>: one molecule of an enzyme can transform a very large number of substrate molecules (of the order of a million) per minute. Catalase lowers the activation energy of H₂O₂ decomposition far more than Pt does.</li><li><b>Highly specific</b>: each enzyme catalyses one reaction. Urease hydrolyses urea but not methyl urea.</li><li><b>Optimum temperature</b>: activity is greatest at about 37 °C (310 K), body temperature; at higher temperatures the protein is denatured and activity is lost.</li><li><b>Optimum pH</b>: the rate is greatest at a particular pH, usually between about 5 and 7 for most enzymes (pepsin works best in the strongly acidic stomach).</li><li><b>Inhibitors and poisons</b>: enzymes are inhibited by certain substances; sulpha drugs and penicillin act on bacteria in this way.</li><li><b>Coenzymes</b>: the activity of many enzymes is increased by small non-protein molecules (often vitamins), called coenzymes; metal ions such as Na⁺, Mn²⁺, Co²⁺ and Cu²⁺ act as activators.</li></ol><p><b>Mechanism (10.3.1).</b> An enzyme has <b>active sites</b> on its surface, cavities of a definite shape. A substrate molecule with a matching shape fits into the active site like a <b>key into a lock</b> (lock and key model) and forms an <b>enzyme-substrate complex</b> ES, which is the activated complex. ES then breaks into the products, and the enzyme is set free:</p><p style="text-align:center"><b>E + S ⇌ ES → P + E</b></p><p>E is the enzyme, S the substrate, ES the activated complex and P the product. The fit of shape explains the specificity; the strain on the substrate bonds inside the active site explains the low activation energy.</p><p><i>Beyond the textbook (useful for entrance tests, not set in the board paper):</i> at low substrate concentration the rate increases in proportion to [S]; at high [S] nearly all enzyme molecules are already in the ES form, so the rate reaches a maximum and becomes independent of [S]. This saturation is the idea behind the Michaelis-Menten treatment.</p>',
        fig: FIG_ENZ, cap: 'Lock and key model. The substrate fits the active site of the enzyme, forms the ES complex, is converted to products, and the enzyme is released unchanged.',
        f: [
          ['Enzyme', 'protein catalyst made by living cells; forms a colloidal solution in water'],
          ['Mechanism', 'E + S ⇌ ES → P + E (ES = enzyme-substrate, activated complex)'],
          ['Lock and key model', 'substrate fits the active site of matching shape'],
          ['Specificity', 'urease acts on urea, not on methyl urea'],
          ['Optimum conditions', 'about 37 °C (310 K) and an optimum pH (usually about 5 to 7)'],
          ['Coenzymes and activators', 'non-protein molecules (vitamins) and metal ions (Na⁺, Mn²⁺, Co²⁺, Cu²⁺) that increase activity'],
          ['Efficiency', 'one enzyme molecule can convert about a million substrate molecules per minute']
        ],
        rx: [
          ['C₁₂H₂₂O₁₁ + H₂O → C₆H₁₂O₆ (glucose) + C₆H₁₂O₆ (fructose)', 'invertase (inversion of cane sugar)'],
          ['C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂', 'zymase (fermentation of glucose by yeast)'],
          ['2(C₆H₁₀O₅)ₙ + nH₂O → nC₁₂H₂₂O₁₁', 'diastase (starch to maltose, in germinating barley)'],
          ['C₁₂H₂₂O₁₁ (maltose) + H₂O → 2C₆H₁₂O₆ (glucose)', 'maltase'],
          ['NH₂CONH₂ + H₂O → 2NH₃ + CO₂', 'urease (soya bean); does not act on methyl urea']
        ],
        der: [
          {
            kind: 'Mechanism', h: 'Mechanism of an enzyme catalysed reaction (lock and key model)',
            fig: FIG_ENZ,
            steps: [
              'The enzyme E has active sites on its surface: cavities with a definite shape and with groups that can bind the substrate.',
              'A substrate molecule S of complementary shape fits into the active site (like a key in a lock) and is held there: <b>E + S ⇌ ES</b>. This step is fast and reversible.',
              'In the enzyme-substrate complex ES (the activated complex) the bonds of the substrate are strained and weakened, so the energy barrier for its conversion is very low.',
              'ES decomposes into the product and the free enzyme: <b>ES → P + E</b>.',
              'The free enzyme takes up a new substrate molecule and the cycle repeats. Because only a substrate of matching shape fits, the enzyme is specific.'
            ],
            res: 'E + S ⇌ ES → P + E: enzyme-substrate complex formation lowers the activation energy; the enzyme is regenerated.'
          }
        ],
        ex: [
          ['Why does the activity of an enzyme fall sharply when the temperature is raised well above 37 °C?', 'Enzymes are proteins. Their activity depends on the exact shape of the active site. At high temperature the protein is denatured: its folded structure, and so the shape of the active site, is destroyed. The substrate no longer fits, so the catalytic activity is lost.']
        ],
        rules: [['Enzymes are proteins, so heat and wrong pH destroy them.', 'Optimum temperature about 37 °C; optimum pH usually about 5 to 7.'], ['Specific because of shape.', 'Lock and key: one lock, one key (urease and urea).']],
        hooks: [['E S, E S, P E', 'E + S ⇌ ES → P + E. Read it as “Enzyme meets Substrate, makes Product, Enzyme free”.'], ['Urease is a urea specialist', 'It ignores methyl urea: the classic specificity example.']],
        mist: ['Writing ES → P (without E). The enzyme must be shown regenerated.', 'Saying enzymes work faster the hotter it gets. Above the optimum temperature they are denatured.'],
        board: 'A reliable 3-mark question: “what are enzymes? write the mechanism of enzyme catalysis”, or 5 marks with characteristics. One-mark questions test urease specificity and optimum temperature.',
        ask: ['1 mark: urease acts on ... but not on ...', '2 marks: write the mechanism of enzyme catalysis', '3 marks: write any three characteristics of enzyme catalysis', '5 marks: enzyme catalysis: characteristics and mechanism']
      },
      {
        id: 'zeolite', icon: '🧊', name: 'Zeolite catalysis, shape selectivity and phase transfer catalysis', sec: '10.4 (with phase transfer catalysis)',
        idea: '<p><b>Zeolites</b> are <b>microporous, crystalline, hydrated aluminosilicates</b>. Their framework is built from SiO₄ and AlO₄ tetrahedra joined through shared oxygen atoms into a honeycomb of channels and cavities of molecular size. General formula: M<sub>x/n</sub>[(AlO₂)<sub>x</sub>(SiO₂)<sub>y</sub>]·zH₂O, where M is a metal ion of charge n.</p><ul><li>Each Al³⁺ in place of Si⁴⁺ leaves the framework with one <b>extra negative charge</b>, balanced by cations such as Na⁺ or H⁺ held in the pores.</li><li>Zeolites with <b>H⁺</b> act as <b>solid acid catalysts</b>; they are used in the petroleum industry for <b>cracking</b> and isomerisation of hydrocarbons. Zeolites with Na⁺ act as basic catalysts.</li><li>Because the pores are of definite size, zeolites are <b>shape selective catalysts</b>: the reaction depends on whether molecules fit the pores.</li></ul><p><b>Three kinds of shape selectivity</b> (book):</p><ol><li><b>Reactant selectivity</b>: bulkier reactant molecules are prevented from entering the pores and reaching the active sites, so only the slimmer reactants react.</li><li><b>Transition state selectivity</b>: if the transition state of a reaction is too large for the pore, that product is not formed, though the reactants enter.</li><li><b>Product selectivity</b>: product molecules too big to diffuse out of the pores are not obtained (they may change into smaller ones first).</li></ol><p><i>Beyond the textbook:</i> the zeolite ZSM-5 converts methanol directly into petrol-range hydrocarbons, a well-known example of shape selective catalysis.</p><p><b>Phase transfer catalysis.</b> When two reactants are in two immiscible liquids (one in water, one in an organic solvent), they meet only at the boundary and react extremely slowly. A <b>phase transfer catalyst</b>, usually a <b>quaternary ammonium salt</b> (R₄N⁺X⁻), carries the reacting ion from the aqueous phase into the organic phase, where the reaction is fast. Example: 1-chlorooctane (in an organic solvent) does not react with aqueous NaCN even on long heating; with a little quaternary ammonium salt, 1-cyanooctane forms rapidly in high yield.</p>',
        fig: FIG_ZEO, cap: 'Reactant shape selectivity: a slim straight-chain molecule enters the zeolite pore and reacts; a bulky branched molecule cannot enter, so it does not react.',
        f: [
          ['Zeolite', 'microporous crystalline hydrated aluminosilicate of SiO₄ and AlO₄ tetrahedra'],
          ['Framework charge', 'each Al in place of Si gives one negative charge, balanced by Na⁺ or H⁺'],
          ['H-zeolite', 'solid acid catalyst: cracking and isomerisation of hydrocarbons'],
          ['Reactant selectivity', 'bulky reactants cannot reach active sites inside the pores'],
          ['Transition state selectivity', 'reaction whose transition state is larger than the pore does not occur'],
          ['Product selectivity', 'products too big to diffuse out of the pores are not obtained'],
          ['Phase transfer catalyst', 'quaternary ammonium salt carries ions between immiscible water and organic layers']
        ],
        rx: [
          ['CH₃(CH₂)₇Cl + NaCN → CH₃(CH₂)₇CN + NaCl', 'phase transfer catalysis: quaternary ammonium salt, 1-chlorooctane to 1-cyanooctane']
        ],
        ex: [
          ['Write any three features of zeolite catalysis.', '(i) Zeolites are microporous, crystalline aluminosilicates with a three-dimensional network of SiO₄ and AlO₄ tetrahedra.<br>(ii) The framework carries negative charge balanced by H⁺ or Na⁺; H-zeolites act as solid acid catalysts (cracking of hydrocarbons), Na-zeolites as basic catalysts.<br>(iii) They are shape selective: reactant, transition state and product selectivity, because their pores are of molecular size.'],
          ['Why does 1-chlorooctane hardly react with aqueous sodium cyanide, while a little quaternary ammonium salt makes the reaction fast?', '1-chlorooctane stays in the organic layer and CN⁻ in the water layer; the two meet only at the interface, so the reaction is extremely slow. The quaternary ammonium cation R₄N⁺ forms an ion pair R₄N⁺CN⁻ that dissolves in the organic layer and carries CN⁻ into it. There CN⁻ reacts quickly with the chloroalkane to give 1-cyanooctane and Cl⁻, which R₄N⁺ carries back. This is phase transfer catalysis.']
        ],
        rules: [['Shape selectivity has three names: reactant, transition state, product.', 'Each says what is too big: the reactant, the transition state, or the product.'], ['Zeolites are acid catalysts because of H⁺ in the pores.', 'The H⁺ balances the negative charge created by Al in the framework.']],
        hooks: [['R-T-P', 'Reactant, Transition state, Product: the three shape selectivities in the order the molecule meets them.'], ['PTC = Postman of ions', 'The quaternary ammonium ion delivers the anion into the organic layer.']],
        mist: ['Calling zeolites amorphous. They are crystalline with regular pores.', 'Mixing up transition state selectivity and product selectivity: in the first the product never forms; in the second it forms but cannot get out.'],
        board: 'Book-back asks “write the features of zeolite catalysis” (3 marks) and one-mark questions on shape selectivity. Phase transfer catalysis appears now and then as a 2-mark question.',
        ask: ['1 mark: zeolites are shape selective because ...', '2 marks: what is phase transfer catalysis? give an example', '3 marks: write any three features of zeolite catalysis']
      },
      {
        id: 'colclass', icon: '🥛', name: 'Colloids: dispersed phase, dispersion medium and classification', sec: '10.5 and 10.5.1',
        idea: '<p>Thomas Graham (1861) divided substances into <b>crystalloids</b>, which diffuse quickly through parchment (sugar, salt), and <b>colloids</b> (Greek kolla, glue), which diffuse slowly or not at all (starch, gelatin, gum). Today we know that colloid is a <b>state of matter</b>, decided by particle size, not a kind of substance: NaCl forms a true solution in water but a colloid in benzene, and soap forms a true solution in alcohol but a colloid in water.</p><p>A colloid has two parts: the <b>dispersed phase</b> (the particles, present in smaller proportion) and the <b>dispersion medium</b> (in which they are spread, present in larger proportion). The particles are about <b>1 nm to 200 nm</b> across (the book also quotes up to 1000 nm), bigger than molecules in a true solution and smaller than particles of a suspension. The mixture looks homogeneous but is really heterogeneous.</p><p><b>Classification by the physical state of the two phases</b> (eight types; gas in gas is not possible, because gases mix to form a true solution):</p>' + TBL(['Dispersed phase', 'Dispersion medium', 'Name', 'Examples'], [
            ['Liquid', 'Gas', 'Liquid aerosol', 'fog, mist, aerosol sprays'], ['Solid', 'Gas', 'Solid aerosol', 'smoke, fumes, dust'], ['Gas', 'Liquid', 'Foam', 'whipped cream, shaving cream, soda water'], ['Liquid', 'Liquid', 'Emulsion', 'milk, cream, mayonnaise, hair cream'], ['Solid', 'Liquid', 'Sol', 'inks, paints, colloidal gold, starch in water'], ['Gas', 'Solid', 'Solid foam', 'pumice stone, foam rubber'], ['Liquid', 'Solid', 'Gel', 'butter, cheese, jelly'], ['Solid', 'Solid', 'Solid sol', 'pearls, opals, coloured glass, gem stones']]) +
          '<p>Sols are also named after the medium: <b>hydrosols or aquasols</b> (water), <b>alcosols</b> (alcohol), <b>benzosols</b> (benzene).</p><p><b>Classification by the affinity between the phases</b>:</p>' + TBL(['Property', 'Lyophilic (solvent loving)', 'Lyophobic (solvent hating)'], [
            ['Affinity', 'strong attraction between phase and medium', 'little or no attraction'], ['Preparation', 'easily, by direct mixing (starch, gum in warm water)', 'only by special methods (Bredig’s arc, chemical methods)'], ['Reversibility', 'reversible: after evaporation, adding the medium re-forms the sol', 'irreversible: once precipitated, cannot be re-formed by adding medium'], ['Stability', 'stable; coagulated only by large amounts of electrolyte', 'less stable; coagulated by small amounts of electrolyte'], ['Solvation', 'particles heavily solvated (hydrated)', 'particles not solvated'], ['Viscosity and surface tension', 'viscosity higher, surface tension lower than the medium', 'nearly the same as the medium'], ['Tyndall effect', 'weak', 'strong'], ['Examples', 'starch, gum, gelatin, protein (egg albumin) sols', 'gold, silver, platinum, copper, As₂S₃, Fe(OH)₃ sols']]) +
          '<p>A <b>sol</b> has a solid dispersed in a liquid and flows like a liquid; a <b>gel</b> has a liquid dispersed in a solid and is semi-solid (jelly, cheese).</p>',
        fig: FIG_SIZE, cap: 'A colloid lies between a true solution and a suspension in particle size, and this decides how it behaves with filters and with light.',
        f: [
          ['Dispersed phase', 'the particles, present in smaller proportion'],
          ['Dispersion medium', 'the continuous phase in which the particles are spread'],
          ['Particle size', 'about 1 nm to 200 nm (book also gives 1 to 1000 nm)'],
          ['Eight types', 'aerosols, foam, emulsion, sol, solid foam, gel, solid sol; no gas in gas colloid'],
          ['Lyophilic', 'solvent loving, reversible, stable: starch, gum, gelatin'],
          ['Lyophobic', 'solvent hating, irreversible, less stable: Au, Ag, Pt, As₂S₃, Fe(OH)₃ sols'],
          ['Sol and gel', 'sol: solid in liquid (paint); gel: liquid in solid (cheese, jelly)']
        ],
        ex: [
          ['Name the type of colloid: (i) fog, (ii) hair cream, (iii) pumice stone, (iv) smoke, (v) cheese.', '(i) Fog: <b>liquid aerosol</b> (liquid in gas).<br>(ii) Hair cream: <b>emulsion</b> (liquid in liquid).<br>(iii) Pumice: <b>solid foam</b> (gas in solid).<br>(iv) Smoke: <b>solid aerosol</b> (solid in gas).<br>(v) Cheese: <b>gel</b> (liquid in solid).'],
          ['Why are lyophilic sols more stable than lyophobic sols?', 'Lyophilic particles have a strong affinity for the medium and are surrounded by a layer of solvent (water) molecules, as well as any charge they carry. This solvation layer keeps them apart and prevents them from joining, so only large amounts of electrolyte coagulate them. Lyophobic particles are stabilised only by their charge; a small amount of electrolyte neutralises it and they coagulate.'],
        ],
        rules: [['Name the colloid by “dispersed phase in medium”.', 'Fog is liquid in gas, so aerosol; foam is gas in liquid; solid foam is gas in solid.'], ['Lyophilic is the easy, stable, reversible one.', 'Lyophobic sols need special methods and electrolytes coagulate them easily.']],
        hooks: [['Philic = friend, phobic = fear', 'Lyophilic sols love the solvent; lyophobic sols avoid it.'], ['No gas-in-gas colloid', 'Gases always mix completely: 8 types, not 9.']],
        mist: ['Calling milk a sol. It is an emulsion (liquid fat in water).', 'Putting the dispersed phase and medium the wrong way round: smoke is solid in gas, not gas in solid.'],
        board: 'One-mark questions on naming colloid types (fog, hair cream, pumice) and matching examples come almost every year. 2-mark and 3-mark questions ask for the differences between lyophilic and lyophobic colloids, sol and gel, or whether colloid is a substance or a state.',
        ask: ['1 mark: fog is an example of ...', '2 marks: what is the difference between a sol and a gel?', '2 marks: why are lyophilic colloids more stable?', '3 marks: distinguish lyophilic and lyophobic colloids'],
        lab: 'colsort'
      },
      {
        id: 'colprep', icon: '⚡', name: 'Preparation of colloids: dispersion and condensation methods', sec: '10.5.2',
        idea: '<p>Lyophilic sols form by simple mixing (starch or gelatin warmed with water). Lyophobic sols need special methods, which either <b>break large particles down</b> to colloidal size (<b>dispersion methods</b>) or <b>build small particles up</b> (<b>condensation methods</b>).</p><p><b>A. Dispersion methods</b></p><ol><li><b>Mechanical dispersion</b>: a coarse suspension is ground in a <b>colloid mill</b>, two steel plates rotating in opposite directions at about 7000 rpm with a very small gap. Used for inks and graphite sols.</li><li><b>Electrodispersion (Bredig’s arc method)</b>: for sols of metals such as Au, Ag and Pt. An electric arc is struck between two electrodes of the metal under water containing a trace of alkali (KOH) as stabiliser, in a vessel cooled by ice. The intense heat vaporises the metal, and the vapour condenses in the cold water to colloidal particles (figure). Bredig prepared platinum sol this way in 1898. Svedberg modified it, using high-frequency alternating current, to make sols in organic liquids such as pentane, ether and benzene.</li><li><b>Ultrasonic dispersion</b>: sound waves above 20 kHz break up coarse suspensions; Claus prepared mercury sol this way.</li><li><b>Peptisation</b>: converting a freshly prepared <b>precipitate into a colloidal sol</b> by shaking it with a small amount of a suitable electrolyte, the <b>peptising agent</b>. The particles of the precipitate adsorb a common ion from the electrolyte, become charged, repel each other and break apart into colloidal particles. Fe(OH)₃ precipitate with a little FeCl₃ gives a positive Fe(OH)₃ sol; freshly precipitated AgCl with dilute HCl gives an AgCl sol.</li></ol><p><b>B. Condensation methods</b> (chemical methods): a chemical reaction forms an insoluble product in very fine particles.</p><ol><li><b>Oxidation</b>: sulphur sol from H₂S and SO₂; iodine sol from HIO₃ and HI; selenium sol from H₂Se and O₂.</li><li><b>Reduction</b>: gold sol by reducing AuCl₃ with formaldehyde (or tannic acid, SnCl₂).</li><li><b>Hydrolysis</b>: Fe(OH)₃ sol by adding FeCl₃ drop by drop to boiling water.</li><li><b>Double decomposition</b>: As₂S₃ sol by passing H₂S into a dilute solution of As₂O₃.</li><li><b>Decomposition</b>: sulphur sol from dilute acid and sodium thiosulphate.</li><li><b>Exchange of solvent</b>: a solution of sulphur or phosphorus in alcohol, poured into water, gives a sol, because sulphur and phosphorus are insoluble in water.</li></ol>',
        fig: FIG_BRED, cap: 'Bredig’s arc method. An arc between metal electrodes under ice-cold water (with a trace of KOH) vaporises the metal, which condenses as a colloidal sol.',
        f: [
          ['Dispersion methods', 'break large particles down: colloid mill, Bredig’s arc, ultrasonic, peptisation'],
          ['Condensation methods', 'build small particles up by oxidation, reduction, hydrolysis, double decomposition, decomposition, solvent exchange'],
          ['Bredig’s arc', 'metal sols (Au, Ag, Pt): arc under ice-cold water with trace of KOH as stabiliser'],
          ['Peptisation', 'conversion of a fresh precipitate into a sol by a small amount of electrolyte (peptising agent)'],
          ['Colloid mill', 'two plates rotating in opposite directions at about 7000 rpm: inks, graphite'],
          ['Ultrasonic dispersion', 'sound of frequency above 20 kHz: mercury sol (Claus)']
        ],
        rx: [
          ['HIO₃ + 5HI → 3H₂O + 3I₂ (sol)', 'oxidation: iodine sol'],
          ['2H₂Se + O₂ → 2H₂O + 2Se (sol)', 'oxidation: selenium sol'],
          ['2H₂S + SO₂ → 2H₂O + 3S (sol)', 'oxidation: sulphur sol'],
          ['2AuCl₃ + 3HCHO + 3H₂O → 2Au (sol) + 6HCl + 3HCOOH', 'reduction: gold sol with formaldehyde'],
          ['FeCl₃ + 3H₂O → Fe(OH)₃ (sol) + 3HCl', 'hydrolysis: FeCl₃ added to boiling water, red-brown sol'],
          ['As₂O₃ + 3H₂S → As₂S₃ (sol) + 3H₂O', 'double decomposition: yellow arsenious sulphide sol'],
          ['S₂O₃²⁻ + 2H⁺ → S (sol) + H₂O + SO₂', 'decomposition: sulphur sol from thiosulphate and dilute acid'],
          ['Fe(OH)₃ (precipitate) + FeCl₃ (a little) → Fe(OH)₃ sol (positively charged, adsorbs Fe³⁺)', 'peptisation']
        ],
        der: [
          {
            kind: 'Process', h: 'Preparation of a metal sol by Bredig’s arc method',
            fig: FIG_BRED,
            steps: [
              'Take water containing a trace of alkali (KOH) in a vessel; the alkali acts as a stabiliser. Keep the vessel surrounded by ice.',
              'Dip two electrodes of the metal (gold, silver or platinum) into the water and connect them to a high-voltage direct current source.',
              'Bring the tips close together so that an <b>electric arc</b> is struck between them under the water.',
              'The intense heat of the arc <b>vaporises</b> the metal at the tips.',
              'The metal vapour is immediately <b>condensed</b> by the cold water into particles of colloidal size, which stay dispersed as a sol. The method combines dispersion and condensation.',
              'Svedberg’s modification uses a high-frequency alternating current and works for organic media (pentane, ether, benzene).'
            ],
            res: 'Colloidal sols of Au, Ag, Pt (lyophobic metal sols), stabilised by a trace of alkali.'
          }
        ],
        ex: [
          ['How does a peptising agent convert a precipitate into a colloidal solution?', 'The peptising agent is an electrolyte with an ion in common with the precipitate. The particles of the precipitate preferentially adsorb this ion and all become charged alike. Like charges repel, so the particles break apart from the precipitate into colloidal size and remain dispersed. Example: Fe(OH)₃ precipitate + a little FeCl₃ gives a positive Fe(OH)₃ sol (Fe³⁺ adsorbed).'],
          ['Why is a trace of KOH added and the vessel cooled with ice in Bredig’s arc method?', 'KOH provides ions (OH⁻) that are adsorbed on the metal particles, charging them alike so they repel and do not join: it <b>stabilises</b> the sol. The ice keeps the water cold so the metal vapour condenses at once into tiny particles, and it removes the heat of the arc.']
        ],
        rules: [['Dispersion breaks down, condensation builds up.', 'Bredig’s arc is listed under dispersion (electrodispersion) though it involves both.'], ['Peptisation = precipitate to sol.', 'Coagulation is the reverse: sol to precipitate.']],
        hooks: [['Bredig: arc, ice, alkali', 'Three key words for the 5-mark diagram: arc under water, ice bath, trace of KOH.'], ['OR-HD-DE', 'Oxidation, Reduction, Hydrolysis, Double decomposition, Decomposition, Exchange of solvent: condensation methods.']],
        mist: ['Drawing Bredig’s arc without the ice bath or the stabiliser.', 'Writing FeCl₃ + H₂O → Fe(OH)₃ unbalanced. It is FeCl₃ + 3H₂O → Fe(OH)₃ + 3HCl.'],
        board: 'Bredig’s arc method with a diagram is a classic 3-mark or 5-mark question; peptisation is a 2-mark book-back question; one-mark questions ask which method gives a particular sol (hydrolysis for Fe(OH)₃, double decomposition for As₂S₃).',
        ask: ['1 mark: As₂S₃ sol is prepared by ...', '2 marks: what is peptisation? give an example', '3 marks: explain Bredig’s arc method with a diagram', '5 marks: explain any five methods of preparing colloids'],
        lab: 'colbal'
      },
      {
        id: 'colpure', icon: '🧫', name: 'Purification of colloids: dialysis, electrodialysis and ultrafiltration', sec: '10.5.3',
        idea: '<p>A freshly prepared sol contains excess electrolytes and other soluble impurities. A trace of electrolyte stabilises a sol, but larger amounts <b>coagulate</b> it, so the excess must be removed.</p><ol><li><b>Dialysis</b>: the sol is taken in a bag of a <b>semipermeable membrane</b> (parchment paper or cellophane) suspended in a vessel through which fresh water flows continuously. Ions and small molecules pass through the membrane into the water and are carried away; colloidal particles are too big and stay inside. Dialysis is slow. The artificial kidney machine (haemodialysis) uses the same principle to remove urea and other wastes from blood.</li><li><b>Electrodialysis</b>: dialysis speeded up by an <b>electric field</b>. The sol is placed between two membranes, with water in compartments outside them and an electrode in each outer compartment. When a potential is applied, cations move towards the cathode and anions towards the anode, out of the sol, much faster than by diffusion alone. It is useful only when the impurity is an electrolyte.</li><li><b>Ultrafiltration</b>: colloidal particles pass through ordinary filter paper, whose pores are large. The filter paper is made into an <b>ultrafilter</b> by soaking it in <b>collodion</b> (a 4% solution of nitrocellulose in a mixture of alcohol and ether) and hardening it with formaldehyde; membranes of cellophane or visking are also used. Such filters hold back colloidal particles and let the medium and dissolved impurities through. Since filtration through them is slow, pressure or suction is applied. The colloidal particles left on the filter are stirred into fresh medium to give a pure sol.</li></ol>',
        fig: FIG_DIAL, cap: 'Dialysis. Ions diffuse out through the parchment or cellophane bag into the running water; the bigger colloidal particles stay inside.',
        figs: [{ svg: FIG_EDIAL, cap: 'Electrodialysis. The electric field drives cations to the cathode and anions to the anode, out of the sol, much faster than plain dialysis.' }],
        f: [
          ['Dialysis', 'removal of dissolved ions and molecules from a sol by diffusion through a semipermeable membrane'],
          ['Membranes', 'parchment paper, cellophane'],
          ['Electrodialysis', 'dialysis in an electric field; faster; for electrolytic impurities only'],
          ['Ultrafiltration', 'filtration through filter paper made fine with collodion; uses pressure or suction'],
          ['Collodion', '4% solution of nitrocellulose (cellulose nitrate) in alcohol and ether'],
          ['Haemodialysis', 'artificial kidney: blood is purified by dialysis']
        ],
        der: [
          {
            kind: 'Process', h: 'Purification of a sol by dialysis',
            fig: FIG_DIAL,
            steps: [
              'Take the impure sol in a bag made of parchment paper or cellophane, which is a semipermeable membrane.',
              'Suspend the bag in a vessel through which fresh water flows continuously (in at the top, out at the bottom).',
              'Molecules and ions of the impurity (for example HCl in Fe(OH)₃ sol) are small and diffuse through the membrane into the water.',
              'The running water carries them away, keeping their concentration outside low, so diffusion continues.',
              'Colloidal particles are too large to pass through the membrane and remain in the bag as a purified sol.'
            ],
            res: 'Excess electrolyte is removed and a stable, purified sol is left in the bag.'
          }
        ],
        ex: [
          ['Why is ordinary filter paper useless for separating colloidal particles, and how is it converted into an ultrafilter?', 'The pores of ordinary filter paper are larger than colloidal particles, so the particles pass through with the medium. Soaking the paper in collodion (4% nitrocellulose in alcohol and ether) and hardening it with formaldehyde makes the pores smaller than the particles: the ultrafilter holds back colloidal particles while the medium and dissolved impurities pass, usually under pressure or suction.'],
        ],
        rules: [['Dialysis separates by size; electrodialysis adds a push by charge.', 'Electrodialysis works only for electrolyte impurities; non-electrolytes are removed by plain dialysis.'], ['A trace of electrolyte stabilises; excess coagulates.', 'So purification removes the excess but never all ions.']],
        hooks: [['Dia-lysis = through-loosening', 'Ions slip through the membrane; colloids stay.'], ['Collodion closes the pores', 'Collodion turns filter paper into an ultrafilter.']],
        mist: ['Writing that colloidal particles pass through parchment. They pass through filter paper but not through parchment or cellophane.', 'Using electrodialysis for non-electrolyte impurities such as sugar. It works only for ions.'],
        board: 'Dialysis with a diagram is a 3-mark question; a 5-mark question may ask for all three methods of purification. One-mark questions ask what collodion is or which method kidneys use.',
        ask: ['1 mark: collodion is a solution of ... in alcohol and ether', '2 marks: what is electrodialysis?', '3 marks: explain dialysis with a diagram', '5 marks: describe the methods of purification of colloids']
      },
      {
        id: 'colprop', icon: '🔦', name: 'Properties of colloids: general, optical (Tyndall effect) and kinetic (Brownian motion)', sec: '10.5.4 (general, optical and kinetic properties)',
        idea: '<p><b>General properties</b> listed in the book:</p><ol><li><b>Colour</b>: depends on the size and shape of the particles, the wavelength of light, the method of preparation and on whether the sol is seen by reflected or transmitted light. Fine gold sol is red, coarser gold sol is purple to blue; diluted milk looks bluish by reflected light and reddish by transmitted light.</li><li><b>Size</b>: about 1 nm to 200 nm (1 to 1000 nm in the book’s properties list).</li><li><b>Filtrability</b>: particles pass through ordinary filter paper but not through parchment or ultrafilters.</li><li><b>Non-settling</b>: particles do not settle under gravity (Brownian motion keeps them up).</li><li><b>Diffusion</b>: colloids diffuse slowly through membranes, much more slowly than true solutions.</li><li><b>Colligative properties</b>: colloids show lowering of vapour pressure, elevation of boiling point, depression of freezing point and osmotic pressure, but the values are very small because the number of particles is small; <b>osmotic pressure</b> is used to find the molar mass of colloids such as proteins.</li><li><b>Shape</b>: As₂S₃ sol particles are spherical, Fe(OH)₃ sol particles are disc-like and tungstic acid sol particles are rod-like.</li></ol><p><b>Optical property: the Tyndall effect.</b> When a strong beam of light is passed through a sol and viewed at <b>right angles</b>, the path of the beam is seen as a bright cone, the <b>Tyndall cone</b>, because the colloidal particles <b>scatter</b> light. A true solution shows no such path: its particles are too small. Faraday first saw the effect and Tyndall studied it in detail. It is seen when the particles are not much smaller than the wavelength of light and the refractive indices of the dispersed phase and the medium differ a lot. Examples: a beam of sunlight in a dusty room, headlight beams in fog, the blue colour of the sky. The <b>ultramicroscope</b> (Zsigmondy) uses this scattering to show individual particles as bright points.</p><p><b>Kinetic property: Brownian motion.</b> Robert Brown (1827) saw pollen grains in water moving continuously in a <b>random zigzag path</b>. Colloidal particles do the same. The cause is the <b>unequal bombardment</b> of the particles by the moving molecules of the medium. Brownian motion is faster for smaller particles and less viscous media. Its importance: (i) it opposes gravity and keeps the sol stable; (ii) it was used to find Avogadro’s number; (iii) it is visible evidence for the kinetic theory of molecular motion.</p>',
        fig: FIG_TYN, cap: 'Tyndall effect. The beam is invisible in the true solution but shows as a bright cone in the colloid, seen by an observer at right angles to the beam.',
        f: [
          ['Tyndall effect', 'scattering of light by colloidal particles; path of the beam seen as a cone at right angles'],
          ['Conditions', 'particle size not much smaller than the wavelength; large difference in refractive index between phase and medium'],
          ['Brownian motion', 'continuous zigzag motion of colloidal particles due to unequal bombardment by medium molecules'],
          ['Importance of Brownian motion', 'stability of sols, Avogadro’s number, evidence for kinetic theory'],
          ['Colligative properties', 'very small values; osmotic pressure used for molar mass of proteins'],
          ['Shapes', 'As₂S₃ spherical, Fe(OH)₃ disc-like, tungstic acid rod-like'],
          ['Ultramicroscope', 'Zsigmondy’s instrument that shows sol particles by the light they scatter']
        ],
        ex: [
          ['How would you distinguish a colloidal sol from a true solution using light?', 'Pass a strong, narrow beam of light through both in a dark room and look at right angles to the beam. In the sol the path is seen as a bright cone (Tyndall effect), because the colloidal particles scatter light. In the true solution the path is invisible, because the solute particles are too small to scatter light noticeably.'],
          ['Why do colloidal particles not settle even after a long time?', 'They are in continuous Brownian motion: molecules of the medium hit each particle unequally from different sides, pushing it about in a zigzag path. This constant agitation opposes the pull of gravity, so the particles stay dispersed. (Their like charges also stop them joining into bigger particles that could settle.)']
        ],
        rules: [['Tyndall: light scattered, seen at right angles.', 'Looking along the beam shows nothing special; look from the side.'], ['Brownian motion is caused by the medium’s molecules, not by the particles themselves.', 'Smaller particles in thinner media move faster.']],
        hooks: [['Tyndall = Torch in fog', 'A beam made visible by scattering.'], ['Brown = pollen bumped about', 'Brownian motion: unequal bombardment.']],
        mist: ['Saying the Tyndall effect is reflection. It is scattering.', 'Saying a true solution shows the Tyndall effect weakly. For practical purposes it shows none.'],
        board: 'One-mark: “the effect seen when light passes through a colloid” (Tyndall). 2-mark and 3-mark questions ask to explain the Tyndall effect or Brownian motion; a 5-mark question may ask for any five properties of colloids.',
        ask: ['1 mark: scattering of light by colloidal particles is called ...', '2 marks: what is Brownian motion? what causes it?', '3 marks: explain the Tyndall effect', '5 marks: explain any five properties of colloids']
      },
      {
        id: 'colelec', icon: '🔋', name: 'Electrical properties: charge, Helmholtz double layer, electrophoresis and electro-osmosis', sec: '10.5.4 (electrical properties)',
        idea: '<p>The particles of a sol carry an <b>electric charge</b>, the same sign on every particle of that sol. The medium carries an equal and opposite charge, so the sol as a whole is neutral. The charge arises mainly by <b>preferential adsorption of ions</b> from the medium (often an ion common to the particle), and also by ionisation of surface groups or friction.</p>' + TBL(['Positively charged sols', 'Negatively charged sols'], [['ferric hydroxide, aluminium hydroxide', 'gold, silver, platinum, copper sols'], ['basic dyes (methylene blue)', 'arsenious sulphide (As₂S₃)'], ['haemoglobin', 'clay, starch, gum, acid dyes (eosin)']]) +
          '<p>Example: when AgNO₃ is added to excess KI, the AgI particles adsorb I⁻ and form a negative sol, [AgI]I⁻; when KI is added to excess AgNO₃ they adsorb Ag⁺ and form a positive sol, [AgI]Ag⁺.</p><p><b>Helmholtz electrical double layer</b>: the layer of ions adsorbed firmly on the particle (the <b>fixed layer</b>) attracts oppositely charged ions from the medium, which form a second, more diffuse layer (the <b>diffused or mobile layer</b>). The two layers of opposite charge form the double layer. Because all particles carry the same charge, they <b>repel</b> each other and the sol is stable.</p><p><b>Electrophoresis</b>: the movement of colloidal particles towards one electrode under an applied electric field. Particles that move to the cathode are positive; those that move to the anode are negative. In a U-tube with As₂S₃ sol below water and Pt electrodes dipping into the water, the yellow sol level rises on the anode side and falls on the cathode side: As₂S₃ particles are negative. Electrophoresis is used to find the <b>sign of the charge</b>, to separate proteins, and when particles reach the electrode they lose their charge and coagulate (electrophoretic deposition, Cottrell precipitator).</p><p><b>Electro-osmosis</b>: if the colloidal particles are prevented from moving (held by a membrane), the <b>dispersion medium moves</b> in the opposite direction under the electric field. It is the reverse picture of electrophoresis: there the particles move, here the medium moves.</p>',
        fig: FIG_EPH, cap: 'Electrophoresis of As₂S₃ sol. The negatively charged particles move towards the anode, so the sol level rises on that side.',
        figs: [{ svg: FIG_DL, cap: 'Helmholtz double layer on a negative AgI sol particle: a fixed layer of adsorbed I⁻ and a diffused layer of K⁺ counter ions.' }],
        f: [
          ['Origin of charge', 'preferential adsorption of ions (often a common ion) from the medium'],
          ['Positive sols', 'Fe(OH)₃, Al(OH)₃, basic dyes (methylene blue), haemoglobin'],
          ['Negative sols', 'Au, Ag, Pt, Cu, As₂S₃, clay, starch, gum'],
          ['Helmholtz double layer', 'fixed layer of adsorbed ions + diffused layer of counter ions'],
          ['Electrophoresis', 'movement of sol particles to an electrode in an electric field'],
          ['Electro-osmosis', 'movement of the dispersion medium when the particles are held still'],
          ['AgI sols', 'AgNO₃ into excess KI: [AgI]I⁻ (negative); KI into excess AgNO₃: [AgI]Ag⁺ (positive)']
        ],
        ex: [
          ['In an electrophoresis experiment, Fe(OH)₃ sol particles move towards the cathode. What is the sign of their charge, and how did they get it?', 'They move to the negative electrode, so they are <b>positively charged</b>. Fe(OH)₃ sol made by hydrolysis of FeCl₃ (or by peptisation with FeCl₃) adsorbs Fe³⁺ ions, a common ion, on its surface, giving [Fe(OH)₃]Fe³⁺.'],
          ['What is electro-osmosis?', 'When colloidal particles are prevented from moving, for example by placing the sol between semipermeable membranes, and an electric field is applied, the <b>dispersion medium</b> moves through the membrane towards one electrode. The medium moves in the direction opposite to that in which the particles would have moved. This is electro-osmosis.']
        ],
        rules: [['Metal and sulphide sols are negative; hydroxide sols are positive.', 'Basic dyes and haemoglobin are positive; acid dyes, clay and starch are negative.'], ['Particles move in electrophoresis; the medium moves in electro-osmosis.', 'Same field, opposite partners moving.']],
        hooks: [['Hydroxides are Happy (positive)', 'Fe(OH)₃ and Al(OH)₃ sols carry positive charge.'], ['Phoresis = particles carried; osmosis = medium pushed', 'Electrophoresis moves particles; electro-osmosis moves the medium.']],
        mist: ['Saying the sol as a whole is charged. Particles and medium carry equal opposite charges; the sol is neutral.', 'Getting the direction wrong: negative particles go to the anode (+), not the cathode.'],
        board: 'One-mark questions on which sols are positive or negative and on electrophoresis direction; 2-mark book-back questions on electro-osmosis; electrophoresis with a diagram is a 3-mark answer.',
        ask: ['1 mark: which of these is a positively charged sol?', '2 marks: what is electro-osmosis?', '3 marks: explain electrophoresis with a diagram', '3 marks: explain the Helmholtz double layer']
      },
      {
        id: 'coag', icon: '🌧️', name: 'Coagulation, Hardy-Schulze rule, protective colloids and gold number', sec: '10.5.4 (coagulation and protective action)',
        idea: '<p>A lyophobic sol is stable only while its particles carry charge. When the charge is removed, the particles join together, grow and settle: this is <b>coagulation</b> (precipitation or flocculation).</p><p><b>Methods of coagulation</b>:</p><ol><li><b>Addition of an electrolyte</b>: the ion of charge opposite to that of the particles (the <b>coagulating ion</b>) neutralises them. This is the most important method.</li><li><b>Electrophoresis</b>: the particles move to the oppositely charged electrode, lose their charge there and are precipitated.</li><li><b>Mixing two oppositely charged sols</b>: mutual neutralisation precipitates both, for example Fe(OH)₃ sol (positive) with As₂S₃ sol (negative).</li><li><b>Boiling</b>: more collisions, and the adsorbed layer is disturbed, so the particles join and settle.</li><li><b>Persistent dialysis</b>: removing nearly all the stabilising electrolyte leaves the particles uncharged and they coagulate.</li></ol><p><b>Hardy-Schulze rule</b>: (i) the ions that cause coagulation carry a charge <b>opposite</b> to that of the sol particles; (ii) the <b>greater the charge (valency) of the coagulating ion, the greater its coagulating power</b>.</p><ul><li>For a <b>negative</b> sol such as As₂S₃ (cations coagulate): Al³⁺ > Ba²⁺ > Na⁺ (and Sn⁴⁺ is stronger still).</li><li>For a <b>positive</b> sol such as Fe(OH)₃ (anions coagulate): [Fe(CN)₆]⁴⁻ > PO₄³⁻ > SO₄²⁻ > Cl⁻; the book gives [Fe(CN)₆]³⁻ > SO₄²⁻ > Cl⁻.</li></ul><p><b>Flocculation (coagulation) value</b>: the minimum concentration of an electrolyte, in millimoles per litre, needed to coagulate a sol in two hours. The <b>smaller</b> the flocculation value, the <b>greater</b> the coagulating power. Typical values for As₂S₃ sol: NaCl about 51, BaCl₂ about 0.69, AlCl₃ about 0.093 mmol L⁻¹.</p><p><b>Protective action.</b> Lyophilic colloids are not easily coagulated. When a small amount of a lyophilic colloid (gelatin, gum arabic) is added to a lyophobic sol, it forms a covering layer round each particle and <b>protects</b> it from coagulation by electrolytes. Such lyophilic colloids are <b>protective colloids</b>.</p><p><b>Gold number</b> (Zsigmondy): the number of <b>milligrams</b> of a protective colloid that just prevents the change of colour (red to blue or violet, which signals coagulation) of <b>10 mL of a standard gold sol</b> when <b>1 mL of 10% NaCl</b> solution is added. The <b>smaller the gold number, the greater the protective power</b>.</p>' + TBL(['Protective colloid', 'Gold number'], [['Gelatin', '0.005 to 0.01'], ['Egg albumin', '0.08 to 0.10'], ['Gum arabic', '0.10 to 0.15'], ['Potato starch', '25']]) + '<p>Gelatin is the best protector in the list and potato starch the poorest.</p>',
        f: [
          ['Coagulation', 'precipitation of a sol by removing the charge on its particles'],
          ['Hardy-Schulze rule', 'coagulating ion has charge opposite to the sol; greater its valency, greater its coagulating power'],
          ['Negative sol (As₂S₃)', 'Al³⁺ > Ba²⁺ > Na⁺'],
          ['Positive sol (Fe(OH)₃)', '[Fe(CN)₆]⁴⁻ > PO₄³⁻ > SO₄²⁻ > Cl⁻'],
          ['Flocculation value', 'minimum mmol of electrolyte per litre to coagulate a sol in 2 hours; smaller value, more power'],
          ['Protective colloid', 'lyophilic colloid that prevents coagulation of a lyophobic sol'],
          ['Gold number', 'mg of protective colloid that prevents coagulation of 10 mL gold sol by 1 mL of 10% NaCl; smaller is better']
        ],
        ex: [
          ['Arrange in decreasing order of coagulating power for (a) As₂S₃ sol: NaCl, AlCl₃, BaCl₂; (b) Fe(OH)₃ sol: K₂SO₄, KCl, K₃PO₄.', '(a) As₂S₃ is negative, so the cations matter: <b>AlCl₃ > BaCl₂ > NaCl</b> (Al³⁺ > Ba²⁺ > Na⁺).<br>(b) Fe(OH)₃ is positive, so the anions matter: <b>K₃PO₄ > K₂SO₄ > KCl</b> (PO₄³⁻ > SO₄²⁻ > Cl⁻).'],
          ['What happens when Fe(OH)₃ sol and As₂S₃ sol are mixed?', 'Fe(OH)₃ particles are positively charged and As₂S₃ particles negatively charged. On mixing, the opposite charges neutralise each other, and <b>both sols are coagulated</b> (mutual coagulation): a precipitate settles.'],
          ['0.025 g of starch is needed to prevent the coagulation of 10 mL of gold sol by 1 mL of 10% NaCl. Find its gold number.', 'Gold number is the mass in milligrams for 10 mL of gold sol.<br>0.025 g = 25 mg.<br>Gold number = <b>25</b> (starch is a poor protective colloid).'],
        ],
        rules: [['First find the sign of the sol, then look at the opposite ion only.', 'For As₂S₃ ignore the anions; for Fe(OH)₃ ignore the cations.'], ['Small flocculation value and small gold number both mean “more effective”.', 'Small flocculation value: strong coagulant. Small gold number: strong protector.']],
        hooks: [['Hardy-Schulze: higher charge, harder hit', 'Coagulating power rises steeply with the valency of the opposite ion.'], ['Gelatin guards gold best', 'Gelatin has the smallest gold number.']],
        mist: ['Comparing the cations for a positive sol. For Fe(OH)₃ only the anions (PO₄³⁻, SO₄²⁻, Cl⁻) count.', 'Saying a larger gold number means better protection. It means poorer protection.'],
        board: 'Very frequent: one-mark questions on the best coagulant for As₂S₃ or Fe(OH)₃ sol, assertion-reason on Al³⁺ against Na⁺, and on gold number. 2-mark and 3-mark questions ask for the Hardy-Schulze rule, what happens on mixing oppositely charged sols, why alum stops bleeding or purifies water, and protective colloids with gold number.',
        ask: ['1 mark: the best coagulant for As₂S₃ sol is ...', '2 marks: state the Hardy-Schulze rule', '2 marks: what happens when Fe(OH)₃ and As₂S₃ sols are mixed?', '3 marks: what is a protective colloid? define gold number'],
        lab: 'coagorder'
      },
      {
        id: 'emuls', icon: '🧴', name: 'Emulsions and applications of colloids', sec: '10.6 and 10.7',
        idea: '<p>An <b>emulsion</b> is a colloid in which <b>both phases are liquids</b>: one liquid is dispersed as fine droplets in another with which it does not mix.</p><ul><li><b>Oil in water (O/W)</b>: oil drops in water; milk, vanishing cream.</li><li><b>Water in oil (W/O)</b>: water drops in oil; cold cream, stiff greases (water in lubricating oil).</li></ul><p><b>Emulsification</b> is the making of an emulsion by shaking or by a homogeniser (colloid mill). Oil and water separate again unless an <b>emulsifying agent</b> is added, which forms a film between the droplets and the medium. Emulsifiers: (i) <b>lyophilic colloids</b> such as glue and gelatin; (ii) <b>long-chain polar compounds</b> such as soaps and sulphonic acids (detergents); (iii) <b>insoluble powders</b> such as clay and lamp black.</p><p><b>Identifying the type</b> (book tests):</p><ol><li><b>Dye test</b>: an oil-soluble dye colours a W/O emulsion throughout (the oil is the medium); in O/W only the droplets are coloured.</li><li><b>Viscosity test</b>: W/O emulsions (oily medium) are more viscous.</li><li><b>Conductivity test</b>: O/W emulsions (water medium) conduct electricity well; W/O conduct poorly.</li><li><b>Spreading test</b>: a W/O emulsion spreads readily on an oily surface; an O/W emulsion does not.</li></ol><p><b>Phase inversion</b>: changing an O/W emulsion into W/O or the reverse. An O/W emulsion stabilised by potassium soap becomes W/O when CaCl₂ or AlCl₃ is added (the calcium or aluminium soap formed favours the oil phase).</p><p><b>Deemulsification</b>: breaking an emulsion into its layers, by heating, freezing, centrifuging, adding electrolytes or destroying the emulsifier; cream is separated from milk by centrifuging.</p><p><b>Applications of colloids</b> (10.7):</p><ol><li><b>Food and biology</b>: milk, butter, cream, ice cream are colloids; blood, protoplasm and the fats in the intestine are colloidal.</li><li><b>Medicine</b>: colloidal medicines are easily absorbed. Argyrol (silver sol protected by gelatin) is an eye lotion; colloidal gold and calcium are used as tonics; milk of magnesia (Mg(OH)₂) for stomach troubles; antibiotics such as penicillin are given as colloidal injections.</li><li><b>Purification of water</b>: alum (Al³⁺) coagulates the negatively charged suspended impurities, which settle.</li><li><b>Cleansing action of soap</b>: soap forms micelles and emulsifies oily dirt so that it is washed away.</li><li><b>Tanning of leather</b>: hides (positively charged protein colloid) are coagulated by tannin (negative colloid) or chromium salts, which harden the leather.</li><li><b>Rubber</b>: latex is a colloid of negatively charged rubber particles; rubber is obtained by coagulation and is then vulcanised by heating with sulphur.</li><li><b>Sewage disposal</b>: sewage particles are charged; electrophoresis deposits them at the electrodes and the sludge is used as manure.</li><li><b>Smoke precipitation (Cottrell precipitator)</b>: smoke is passed between electrodes at a high potential (about 50 000 V); the charged carbon particles lose their charge and are deposited, and clean air goes out of the chimney.</li><li><b>Natural phenomena</b>: the blue colour of the sky (scattering of light by fine particles in air), formation of <b>deltas</b> where river water (clay sol, negative) meets sea water (electrolytes) and the clay coagulates, and fog and mist.</li><li><b>Chemical analysis</b>: colloidal properties are used in qualitative and quantitative analysis (for example, adsorption indicators, colloidal precipitates).</li></ol>',
        fig: FIG_EMU, cap: 'Two types of emulsion. In O/W, oil drops are spread in water; in W/O, water drops are spread in oil.',
        f: [
          ['Emulsion', 'liquid dispersed in another immiscible liquid'],
          ['O/W and W/O', 'O/W: milk, vanishing cream; W/O: cold cream, stiff greases'],
          ['Emulsifying agents', 'lyophilic colloids (gelatin, glue), soaps and detergents, insoluble powders (clay, lamp black)'],
          ['Tests', 'dye, viscosity, conductivity and spreading tests'],
          ['Phase inversion', 'O/W with potassium soap becomes W/O on adding CaCl₂ or AlCl₃'],
          ['Deemulsification', 'breaking an emulsion: heating, freezing, centrifuging, electrolytes and others'],
          ['Cottrell precipitator', 'removes carbon particles from smoke at about 50 000 V'],
          ['Delta formation', 'clay sol of rivers coagulated by electrolytes of sea water']
        ],
        ex: [
          ['How will you identify whether an emulsion is oil in water or water in oil? Give two tests.', '<b>Conductivity test</b>: put electrodes in the emulsion with a lamp in series. If the lamp glows, the medium is water: O/W. If it does not glow, the medium is oil: W/O.<br><b>Dye test</b>: add a little oil-soluble dye (Sudan III). If the whole emulsion becomes coloured, oil is the medium: W/O. If only the droplets are coloured (seen under a microscope), it is O/W.'],
          ['Explain the formation of a delta at the mouth of a river.', 'River water carries clay as a negatively charged colloidal sol. Sea water contains many electrolytes (Na⁺, Mg²⁺ and others). Where the river meets the sea, these cations neutralise the charge of the clay particles, which coagulate and settle. Over years the deposit builds up into a delta.'],
          ['Write any three uses of emulsions.', '(i) Cleansing action of soaps and detergents: the oily dirt is emulsified and washed away.<br>(ii) Digestion of fats: fats are emulsified in the intestine (by bile salts), which helps digestion and absorption.<br>(iii) Medicines and cosmetics: cod liver oil emulsions, creams and lotions; also milk as a food, and the froth flotation of ores.']
        ],
        rules: [['Conducts well: water outside (O/W).', 'The medium decides conductivity, viscosity and how dyes spread.'], ['Water purification, bleeding, deltas and tanning are all coagulation.', 'Each is the Hardy-Schulze idea at work: opposite charges meet.']],
        hooks: [['Milk is O/W; cold cream is W/O', 'Milk: fat drops in water. Cold cream: water drops in oily base.'], ['Cottrell catches carbon', 'High voltage discharges smoke particles in the chimney.']],
        mist: ['Calling milk a W/O emulsion. It is O/W: fat drops in water.', 'Saying the dye test colours water. Use an oil-soluble dye; it colours the oil phase.'],
        board: 'Book-back asks for three uses of emulsions (3 marks), tests for the type of emulsion, why alum purifies water, deltas and the Cottrell precipitator (2 marks each), and one-mark questions on milk or cold cream and the emulsifying agent.',
        ask: ['1 mark: milk is an emulsion of the type ...', '2 marks: why does alum purify water?', '3 marks: write three uses of emulsions', '5 marks: explain any five applications of colloids']
      }
    ],
    sheet: [
      {
        h: 'Formulas and definitions', head: ['Quantity', 'Formula or meaning'],
        rows: [
          ['Thermodynamics of adsorption', '$\\Delta G = \\Delta H - T\\Delta S$ with $\\Delta G \\lt 0$, $\\Delta S \\lt 0$, so $\\Delta H \\lt 0$ (exothermic)'],
          ['Extent of adsorption', 'x/m: mass of adsorbate per unit mass of adsorbent'],
          ['Freundlich isotherm', '$\\frac{x}{m} = kp^{1/n}$, n greater than 1'],
          ['Log form', '$\\log\\frac{x}{m} = \\log k + \\frac{1}{n}\\log p$: slope $\\frac{1}{n}$, intercept $\\log k$'],
          ['Adsorption from solution', '$\\frac{x}{m} = kC^{1/n}$'],
          ['Limits of the isotherm', 'low p: x/m ∝ p; high p: x/m constant (saturation pressure Pₛ)'],
          ['Langmuir (beyond the book)', '$\\frac{x}{m} = \\frac{ap}{1 + bp}$'],
          ['Rate gain from lower Eₐ (Unit 7)', '$\\frac{k_{cat}}{k} = e^{(E_a - E_a^{\\prime})/RT}$'],
          ['Enzyme mechanism', 'E + S ⇌ ES → P + E'],
          ['Flocculation value', 'minimum mmol of electrolyte per litre that coagulates a sol in 2 hours'],
          ['Gold number', 'mg of protective colloid preventing coagulation of 10 mL gold sol by 1 mL of 10% NaCl']
        ]
      },
      { h: 'Physisorption against chemisorption', head: ['Property', 'Physisorption', 'Chemisorption'], rows: PHYCHEM },
      {
        h: 'Catalysts to remember', head: ['Reaction or process', 'Catalyst', 'Type, promoter or poison'],
        rows: [
          ['Haber process: N₂ + 3H₂ ⇌ 2NH₃', 'finely divided Fe', 'heterogeneous; promoter Mo (or Al₂O₃); poison H₂S'],
          ['Contact process: 2SO₂ + O₂ ⇌ 2SO₃', 'Pt or V₂O₅', 'heterogeneous; poison As₂O₃'],
          ['Lead chamber process: 2SO₂ + O₂ → 2SO₃', 'NO', 'homogeneous (gas); intermediate NO₂'],
          ['Ostwald process: 4NH₃ + 5O₂ → 4NO + 6H₂O', 'Pt gauze', 'heterogeneous'],
          ['Hydrogenation of ethene or oils', 'finely divided Ni', 'heterogeneous'],
          ['Decomposition of CH₃CHO', 'I₂ vapour', 'homogeneous (gas)'],
          ['Inversion of cane sugar, ester hydrolysis', 'H⁺', 'homogeneous (liquid)'],
          ['H₂ + O₂ to water', 'Pt', 'poison CO'],
          ['Decomposition of KClO₃', 'MnO₂', 'intermediate MnO₃'],
          ['Hydrolysis of ethyl acetate', 'CH₃COOH formed', 'autocatalysis'],
          ['2AsH₃ → 2As + 3H₂', 'As formed', 'autocatalysis'],
          ['Oxidation of CHCl₃; decomposition of H₂O₂', 'ethanol; glycerol or dilute acid', 'negative catalysis'],
          ['Cracking of hydrocarbons', 'H-zeolites', 'shape selective solid acid'],
          ['1-chlorooctane + aqueous NaCN', 'quaternary ammonium salt', 'phase transfer catalysis']
        ]
      },
      {
        h: 'Orders and numbers', head: ['Item', 'Order or value'],
        rows: [
          ['Adsorption on charcoal', 'SO₂ > NH₃ > CO₂ > CH₄ > N₂ > H₂ (critical temperature)'],
          ['Coagulating power, negative sol (As₂S₃)', 'Al³⁺ > Ba²⁺ > Na⁺'],
          ['Coagulating power, positive sol (Fe(OH)₃)', '[Fe(CN)₆]⁴⁻ > PO₄³⁻ > SO₄²⁻ > Cl⁻'],
          ['Flocculation values for As₂S₃ (typical)', 'NaCl about 51, BaCl₂ about 0.69, AlCl₃ about 0.093 mmol L⁻¹'],
          ['Gold numbers', 'gelatin 0.005 to 0.01, egg albumin 0.08 to 0.10, gum arabic 0.10 to 0.15, potato starch 25'],
          ['Heats of adsorption', 'physisorption about 40 kJ mol⁻¹ or less; chemisorption 40 to 400 kJ mol⁻¹'],
          ['Eₐ for H₂O₂ decomposition (book)', '18 kcal (no catalyst), 11.7 kcal (colloidal Pt), under 2 kcal (enzyme) per mole'],
          ['Colloidal particle size', 'about 1 nm to 200 nm'],
          ['Enzyme optimum', 'about 37 °C (310 K), pH usually about 5 to 7'],
          ['Colloid mill; ultrasonic; Cottrell', 'about 7000 rpm; above 20 kHz; about 50 000 V']
        ]
      }
    ],
    labs: [
      {
        id: 'freundcalc', icon: '📈', title: 'Freundlich isotherm calculator', desc: 'New numbers each time: x/m from k, n and p; mass adsorbed; n from two readings; k, n and x/m from the log plot.', type: 'calc',
        gens: [
          { name: 'x/m from k, n and p', gen: function (R) {
            var k = R.pick([0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.8]), n = R.pick([2, 3, 4]), p = R.pick([2, 5, 8, 10, 16, 20, 25, 27, 50, 64, 81, 100]), L = lg(k) + lg(p) / n, y = k * Math.pow(p, 1 / n);
            return { q: 'For the adsorption of a gas on charcoal at a fixed temperature, the Freundlich constants are <b>k = ' + k + '</b> and <b>n = ' + n + '</b> (x/m in mg of gas per g of charcoal, p in bar). Find x/m at <b>' + p + ' bar</b>.', ans: y, unit: 'mg g⁻¹', dp: 3,
              steps: '$\\frac{x}{m} = kp^{1/n}$, so $\\log\\frac{x}{m} = \\log k + \\frac{1}{n}\\log p$<br>= ' + fm(lg(k), 4) + ' + (1/' + n + ') × ' + fm(lg(p), 4) + ' = ' + fm(L, 4) + '<br>x/m = antilog(' + fm(L, 4) + ') = <b>' + fm(y, 3) + ' mg g⁻¹</b>.<br>Check: ' + p + ' to the power 1/' + n + ' = ' + fm(Math.pow(p, 1 / n), 4) + ', and ' + k + ' × ' + fm(Math.pow(p, 1 / n), 4) + ' = ' + fm(y, 3) + '.' }; } },
          { name: 'Mass of gas adsorbed', gen: function (R) {
            var k = R.pick([0.2, 0.3, 0.4, 0.5, 0.6]), n = R.pick([2, 3, 4]), p = R.pick([4, 8, 16, 27, 64, 81]), m = R.pick([2, 5, 10, 20, 25]), y = k * Math.pow(p, 1 / n), x = y * m;
            return { q: 'A gas obeys the Freundlich isotherm on activated charcoal with <b>k = ' + k + '</b> and <b>n = ' + n + '</b> (x/m in mg g⁻¹, p in atm). What mass of gas, in mg, is adsorbed by <b>' + m + ' g</b> of charcoal at <b>' + p + ' atm</b>?', ans: x, unit: 'mg', dp: 2,
              steps: '$\\frac{x}{m} = kp^{1/n}$ = ' + k + ' × ' + p + '^(1/' + n + ') = ' + k + ' × ' + fm(Math.pow(p, 1 / n), 4) + ' = ' + fm(y, 4) + ' mg g⁻¹.<br>x = (x/m) × m = ' + fm(y, 4) + ' × ' + m + ' = <b>' + fm(x, 2) + ' mg</b>.' }; } },
          { name: 'n and k from two readings', gen: function (R) {
            var k = R.pick([0.2, 0.3, 0.5, 0.8, 1.2]), n = R.pick([2, 2.5, 3, 4, 5]), p1 = R.pick([2, 4, 5]), r = R.pick([4, 8, 10, 16]), p2 = p1 * r, y1 = sig(k * Math.pow(p1, 1 / n), 4), y2 = sig(k * Math.pow(p2, 1 / n), 4), inv = lg(y2 / y1) / lg(p2 / p1), nn = 1 / inv, kk = y1 / Math.pow(p1, inv);
            return { q: 'At a fixed temperature, x/m for a gas on silica gel is <b>' + y1 + '</b> at <b>' + p1 + ' atm</b> and <b>' + y2 + '</b> at <b>' + p2 + ' atm</b>. Assuming the Freundlich isotherm, find n. (Then find k as practice; it is shown in the working.)', ans: nn, unit: '', dp: 2,
              steps: 'Divide the two equations: $\\frac{y_2}{y_1} = \\left(\\frac{p_2}{p_1}\\right)^{1/n}$<br>$\\frac{1}{n} = \\frac{\\log(y_2/y_1)}{\\log(p_2/p_1)}$ = log(' + fm(y2 / y1, 4) + ') / log(' + r + ') = ' + fm(lg(y2 / y1), 4) + ' / ' + fm(lg(r), 4) + ' = ' + fm(inv, 4) + '<br>n = <b>' + fm(nn, 2) + '</b>.<br>k = x/m ÷ p₁^(1/n) = ' + y1 + ' ÷ ' + fm(Math.pow(p1, inv), 4) + ' = ' + fm(kk, 3) + '.' }; } },
          { name: 'From the log plot', gen: function (R) {
            var s = R.pick([0.2, 0.25, 0.4, 0.5]), c = R.pick([-0.5, -0.4, -0.301, -0.2, 0.1, 0.2, 0.301]), p = R.pick([2, 4, 5, 10, 20, 50]), L = c + s * lg(p), y = Math.pow(10, L);
            return { q: 'A plot of log(x/m) against log p for a gas on charcoal is a straight line with <b>slope ' + s + '</b> and <b>intercept ' + fm(c, 3) + '</b>. Find x/m at <b>p = ' + p + ' atm</b>. (Also note n and k.)', ans: y, unit: '', dp: 3,
              steps: 'Slope = 1/n = ' + s + ', so n = ' + fm(1 / s, 2) + '. Intercept = log k = ' + fm(c, 3) + ', so k = antilog(' + fm(c, 3) + ') = ' + fm(Math.pow(10, c), 3) + '.<br>$\\log\\frac{x}{m} = \\log k + \\frac{1}{n}\\log p$ = ' + fm(c, 3) + ' + ' + s + ' × ' + fm(lg(p), 4) + ' = ' + fm(L, 4) + '<br>x/m = antilog(' + fm(L, 4) + ') = <b>' + fm(y, 3) + '</b>.' }; } }
        ]
      },
      {
        id: 'goldcalc', icon: '🥇', title: 'Gold number and flocculation value calculator', desc: 'Fresh numbers each time: gold number from a protection experiment, the mass of protective colloid needed, and the flocculation value of an electrolyte.', type: 'calc',
        gens: [
          { name: 'Gold number', gen: function (R) {
            var w = R.pick([0.5, 1, 2, 5, 10, 25, 50]), V = R.pick([10, 20, 25, 50, 100]), g = w * 10 / V;
            return { q: '<b>' + fm(w / 1000, 4) + ' g</b> of a protective colloid just prevents the colour change of <b>' + V + ' mL</b> of a standard gold sol when 10% NaCl is added in the standard proportion (1 mL per 10 mL of sol). Find the gold number.', ans: g, unit: '', dp: 3,
              steps: 'Gold number is the mass in <b>mg</b> needed for <b>10 mL</b> of gold sol.<br>Mass = ' + fm(w / 1000, 4) + ' g = ' + w + ' mg for ' + V + ' mL.<br>For 10 mL: ' + w + ' × 10 / ' + V + ' = <b>' + fm(g, 3) + '</b>.<br>' + (g < 1 ? 'A small gold number: a good protective colloid.' : 'A large gold number: a poor protective colloid.') }; } },
          { name: 'Mass of protective colloid needed', gen: function (R) {
            var c = R.pick([['gelatin', 0.01], ['egg albumin', 0.08], ['gum arabic', 0.15], ['potato starch', 25]]), V = R.pick([50, 100, 250, 500]), m = c[1] * V / 10;
            return { q: 'Taking the gold number of <b>' + c[0] + '</b> as <b>' + c[1] + '</b>, what mass of it, in mg, is needed to protect <b>' + V + ' mL</b> of gold sol against coagulation by 10% NaCl added in the standard proportion?', ans: m, unit: 'mg', dp: 3,
              steps: 'Gold number = mg of protective colloid for 10 mL of gold sol = ' + c[1] + ' mg per 10 mL.<br>For ' + V + ' mL: ' + c[1] + ' × ' + V + ' / 10 = <b>' + fm(m, 3) + ' mg</b>.' }; } },
          { name: 'Flocculation value', gen: function (R) {
            var Vs = R.pick([20, 25, 50, 100]), c = R.pick([0.01, 0.05, 0.1, 0.5, 1]), va = R.pick([0.5, 1, 2, 2.5, 5]), e = R.pick(['NaCl', 'BaCl₂', 'AlCl₃', 'K₂SO₄']), mmol = c * va, V = Vs + va, fv = mmol / (V / 1000);
            return { q: 'To coagulate <b>' + Vs + ' mL</b> of a sol completely in two hours, a minimum of <b>' + va + ' mL</b> of <b>' + c + ' M ' + e + '</b> is needed. Find the flocculation value of ' + e + ' for this sol in mmol L⁻¹, taking the total volume of the mixture.', ans: fv, unit: 'mmol L⁻¹', dp: 3,
              steps: 'Millimoles of electrolyte = molarity × volume in mL = ' + c + ' × ' + va + ' = ' + fm(mmol, 4) + ' mmol.<br>Total volume = ' + Vs + ' + ' + va + ' = ' + V + ' mL = ' + fm(V / 1000, 4) + ' L.<br>Flocculation value = ' + fm(mmol, 4) + ' / ' + fm(V / 1000, 4) + ' = <b>' + fm(fv, 3) + ' mmol L⁻¹</b>.<br>The smaller this value, the greater the coagulating power of the electrolyte.' }; } }
        ]
      },
      {
        id: 'adsort', icon: '⚖️', title: 'Physisorption or chemisorption?', desc: 'Sort each property or example into the type of adsorption it belongs to.', type: 'sort',
        cats: ['Physisorption', 'Chemisorption'],
        items: [
          ['Held by van der Waals forces', 0, 'Weak intermolecular forces hold the gas; no bonds form.'],
          ['Forms a unimolecular layer', 1, 'Once the surface atoms have bonded, no further bonds can form, so only one layer is held.'],
          ['Heat of adsorption about 40 kJ mol⁻¹ or less', 0, 'Low, like a heat of condensation.'],
          ['Heat of adsorption up to about 400 kJ mol⁻¹', 1, 'Bond formation releases energy comparable to a reaction.'],
          ['Increases steadily as the pressure is raised', 0, 'Physisorption follows the Freundlich isotherm; chemisorption is hardly affected by pressure.'],
          ['Needs an appreciable activation energy', 1, 'Bond formation has an energy barrier, which is why it rises with temperature at first.'],
          ['Decreases with every rise in temperature', 0, 'It is exothermic and needs no activation energy, so heating only causes desorption.'],
          ['H₂ held on nickel as H atoms', 1, 'The H–H bond breaks and Ni–H bonds form.'],
          ['N₂ on charcoal at low temperature', 0, 'Non-specific van der Waals adsorption.'],
          ['Takes place only at active centres', 1, 'Only certain surface sites can bond with the gas.'],
          ['Easily reversed by lowering the pressure', 0, 'Weakly held gas leaves the surface when the pressure falls.'],
          ['Highly specific to the gas and the surface', 1, 'It depends on whether the gas can form bonds with that surface.']
        ]
      },
      {
        id: 'colsort', icon: '🥛', title: 'Lyophilic or lyophobic?', desc: 'Sort each sol or property into lyophilic (solvent loving) or lyophobic (solvent hating).', type: 'sort',
        cats: ['Lyophilic', 'Lyophobic'],
        items: [
          ['Starch in warm water', 0, 'Starch has a strong affinity for water and disperses on warming.'],
          ['Gold sol made by Bredig’s arc', 1, 'Metal sols have no affinity for water and need special methods.'],
          ['Gelatin sol', 0, 'Protein colloids are heavily hydrated: lyophilic.'],
          ['Arsenious sulphide sol', 1, 'Made by double decomposition; easily coagulated by electrolytes.'],
          ['Gum arabic sol', 0, 'Forms directly in water and is used as a protective colloid.'],
          ['Ferric hydroxide sol', 1, 'Made by hydrolysis of FeCl₃; precipitated by small amounts of electrolyte.'],
          ['Egg albumin sol', 0, 'A protein: solvated and stable.'],
          ['Silver sol', 1, 'A metal sol: lyophobic.'],
          ['Re-forms when water is added to the dried residue', 0, 'Lyophilic sols are reversible.'],
          ['Coagulated by a trace of electrolyte', 1, 'Lyophobic sols depend only on charge for stability.'],
          ['Shows a strong Tyndall effect', 1, 'Unsolvated particles with a refractive index very different from water scatter light strongly.'],
          ['Viscosity much higher than that of water', 0, 'Solvated particles make lyophilic sols viscous.']
        ]
      },
      {
        id: 'coagorder', icon: '🌧️', title: 'Hardy-Schulze: order of coagulating power', desc: 'A ferric hydroxide sol (positively charged) is to be coagulated. Put the electrolytes in order of coagulating power, strongest first.', type: 'order',
        items: ['K₄[Fe(CN)₆] (anion charge 4−)', 'Na₃PO₄ (anion charge 3−)', 'K₂SO₄ (anion charge 2−)', 'KCl (anion charge 1−)'],
        done: 'Right. For a positive sol the anions do the work, and the higher the anion’s charge, the greater its coagulating power. For a negative sol such as As₂S₃ the order is set by cations instead: AlCl₃ > BaCl₂ > NaCl.'
      },
      {
        id: 'adtorder', icon: '🧩', title: 'Adsorption theory of catalysis, in order', desc: 'Put the steps of heterogeneous catalysis on a solid surface in the order you would write them in a 5-mark answer.', type: 'order',
        items: ['Reactant molecules diffuse from the bulk to the catalyst surface.', 'Reactant molecules are adsorbed on the active centres.', 'Adsorbed molecules form an activated complex, which gives the products on the surface.', 'Product molecules are desorbed from the surface, freeing the active centres.', 'Products diffuse away from the surface.'],
        done: 'That is the full cycle: diffusion, adsorption, reaction, desorption, diffusion. The freed active centres then take up fresh reactants.'
      },
      {
        id: 'colbal', icon: '⚖️', title: 'Balance the equations of this unit', desc: 'Balance the colloid preparation reactions and the catalysis equations of Unit 10.', type: 'balance',
        eqs: [
          { s: [['HIO₃', { H: 1, I: 1, O: 3 }], ['HI', { H: 1, I: 1 }]], p: [['H₂O', { H: 2, O: 1 }], ['I₂', { I: 2 }]], ans: [1, 5, 3, 3], note: 'Oxidation: iodine sol.' },
          { s: [['H₂Se', { H: 2, Se: 1 }], ['O₂', { O: 2 }]], p: [['H₂O', { H: 2, O: 1 }], ['Se', { Se: 1 }]], ans: [2, 1, 2, 2], note: 'Oxidation: selenium sol.' },
          { s: [['H₂S', { H: 2, S: 1 }], ['SO₂', { S: 1, O: 2 }]], p: [['H₂O', { H: 2, O: 1 }], ['S', { S: 1 }]], ans: [2, 1, 2, 3], note: 'Oxidation: sulphur sol.' },
          { s: [['AuCl₃', { Au: 1, Cl: 3 }], ['HCHO', { C: 1, H: 2, O: 1 }], ['H₂O', { H: 2, O: 1 }]], p: [['Au', { Au: 1 }], ['HCl', { H: 1, Cl: 1 }], ['HCOOH', { C: 1, H: 2, O: 2 }]], ans: [2, 3, 3, 2, 6, 3], note: 'Reduction: gold sol with formaldehyde.' },
          { s: [['FeCl₃', { Fe: 1, Cl: 3 }], ['H₂O', { H: 2, O: 1 }]], p: [['Fe(OH)₃', { Fe: 1, O: 3, H: 3 }], ['HCl', { H: 1, Cl: 1 }]], ans: [1, 3, 1, 3], note: 'Hydrolysis: ferric hydroxide sol.' },
          { s: [['As₂O₃', { As: 2, O: 3 }], ['H₂S', { H: 2, S: 1 }]], p: [['As₂S₃', { As: 2, S: 3 }], ['H₂O', { H: 2, O: 1 }]], ans: [1, 3, 1, 3], note: 'Double decomposition: arsenious sulphide sol.' },
          { s: [['KClO₃', { K: 1, Cl: 1, O: 3 }], ['MnO₂', { Mn: 1, O: 2 }]], p: [['MnO₃', { Mn: 1, O: 3 }], ['KCl', { K: 1, Cl: 1 }]], ans: [1, 3, 3, 1], note: 'First step of the intermediate compound theory for KClO₃ with MnO₂ (the book writes it doubled).' },
          { s: [['CHCl₃', { C: 1, H: 1, Cl: 3 }], ['O₂', { O: 2 }]], p: [['COCl₂', { C: 1, O: 1, Cl: 2 }], ['H₂O', { H: 2, O: 1 }], ['Cl₂', { Cl: 2 }]], ans: [4, 3, 4, 2, 2], note: 'Oxidation of chloroform to phosgene, slowed by ethanol (negative catalysis).' },
          { s: [['AsH₃', { As: 1, H: 3 }]], p: [['As', { As: 1 }], ['H₂', { H: 2 }]], ans: [2, 2, 3], note: 'Autocatalysis: the arsenic formed speeds up the decomposition.' }
        ]
      }
    ],
    quiz: [
      { t: 'MCQ', topic: 'adsorb', q: 'For the adsorption of a gas on a solid surface, the signs of ΔH and ΔS are', o: ['ΔH positive, ΔS positive', 'ΔH negative, ΔS negative', 'ΔH negative, ΔS positive', 'ΔH positive, ΔS negative'], a: 1, why: 'Adsorption is spontaneous ($\\Delta G \\lt 0$) while the gas loses freedom ($\\Delta S \\lt 0$); so $\\Delta H$ must be negative: adsorption is exothermic.' },
      { t: 'MCQ', topic: 'types', q: 'Which of the following is not a characteristic of physisorption?', o: ['It forms multimolecular layers', 'Its heat of adsorption is low', 'It is highly specific', 'It is reversible'], a: 2, why: 'Physisorption is non-specific: any gas is held on any surface by van der Waals forces. High specificity belongs to chemisorption.' },
      { t: 'MCQ', topic: 'types', q: 'Which gas is adsorbed to the greatest extent on activated charcoal at the same temperature and pressure?', o: ['H₂', 'N₂', 'CH₄', 'SO₂'], a: 3, why: 'SO₂ has the highest critical temperature of the four (about 430 K), liquefies most easily and is held most strongly.' },
      { t: 'MCQ', topic: 'isotherm', q: 'In the Freundlich plot of log(x/m) against log p, the slope is', o: ['k', 'log k', '1/n', 'n'], a: 2, why: '$\\log\\frac{x}{m} = \\log k + \\frac{1}{n}\\log p$: the slope is 1/n and the intercept is log k.' },
      { t: 'MCQ', topic: 'isotherm', q: 'The intercept on the log(x/m) axis of the Freundlich plot gives', o: ['log k', '1/n', 'k', 'log n'], a: 0, why: 'When log p = 0, $\\log\\frac{x}{m} = \\log k$; k is the antilog of the intercept.' },
      { t: 'MCQ', topic: 'isotherm', q: 'At very high pressure, the extent of adsorption x/m of a gas on a solid', o: ['is proportional to p', 'is proportional to p²', 'decreases with pressure', 'becomes independent of pressure'], a: 3, why: 'The surface is saturated at the saturation pressure Pₛ, so x/m stays constant (the case 1/n = 0).' },
      { t: 'MCQ', topic: 'adsapp', q: 'The blue lake test, based on adsorption of litmus, is a test for', o: ['Al³⁺', 'Fe³⁺', 'Zn²⁺', 'Mg²⁺'], a: 0, why: 'Al(OH)₃ precipitate adsorbs blue litmus and forms a blue lake: a confirmatory test for aluminium ions.' },
      { t: 'MCQ', topic: 'catal', q: 'Which of these is an example of homogeneous catalysis?', o: ['N₂ + 3H₂ ⇌ 2NH₃ over finely divided Fe', '2SO₂ + O₂ → 2SO₃ in the presence of NO', 'Hydrogenation of vegetable oil over Ni', '4NH₃ + 5O₂ → 4NO + 6H₂O over Pt gauze'], a: 1, why: 'In the lead chamber process SO₂, O₂ and the catalyst NO are all gases: one phase. The others use solid catalysts.' },
      { t: 'MCQ', topic: 'catal', q: 'In the contact process, the activity of the platinum catalyst is destroyed by traces of', o: ['Mo', 'CO₂', 'As₂O₃', 'Al₂O₃'], a: 2, why: 'As₂O₃ is a catalytic poison for Pt in the oxidation of SO₂; the gases are purified before reaching the catalyst.' },
      { t: 'MCQ', topic: 'catal', q: 'In the Haber process the substance that increases the activity of the iron catalyst is', o: ['Mo', 'V₂O₅', 'As₂O₃', 'Pt'], a: 0, why: 'Molybdenum is a promoter: it is not a catalyst itself but makes Fe more active.' },
      { t: 'MCQ', topic: 'catal', q: 'Which reaction is an example of autocatalysis?', o: ['Decomposition of H₂O₂ with colloidal Pt', 'Hydrolysis of ethyl acetate by water', 'Oxidation of SO₂ in the presence of NO', 'Hydrogenation of ethene over Ni'], a: 1, why: 'The acetic acid formed in the hydrolysis catalyses the reaction, which therefore speeds up as it proceeds.' },
      { t: 'MCQ', topic: 'charcat', q: 'A catalyst changes', o: ['the enthalpy change of the reaction', 'the equilibrium constant', 'the activation energy', 'the free energy change of the reaction'], a: 2, why: 'It provides a new path with lower activation energy; ΔH, ΔG and K depend only on the initial and final states and are unchanged.' },
      { t: 'MCQ', topic: 'enzyme', q: 'Most enzymes in the human body work best at about', o: ['37 °C', '100 °C', '0 °C', '70 °C'], a: 0, why: 'The optimum temperature is about 37 °C (310 K); above it the protein is denatured and activity is lost.' },
      { t: 'MCQ', topic: 'zeolite', q: 'When product molecules are too large to diffuse out of the pores of a zeolite, the effect is called', o: ['reactant selectivity', 'transition state selectivity', 'product selectivity', 'phase transfer catalysis'], a: 2, why: 'Product selectivity: only products small enough to leave the pores are obtained.' },
      { t: 'MCQ', topic: 'colclass', q: 'Fog is an example of', o: ['a solid aerosol', 'a foam', 'a liquid aerosol', 'a gel'], a: 2, why: 'Fog is liquid water droplets dispersed in air (gas): a liquid aerosol.' },
      { t: 'MCQ', topic: 'colclass', q: 'Hair cream is an example of', o: ['a gel', 'an emulsion', 'a foam', 'a sol'], a: 1, why: 'Hair cream is a liquid dispersed in another liquid: an emulsion.' },
      { t: 'MCQ', topic: 'colclass', q: 'Which of the following forms a lyophobic sol?', o: ['Starch', 'Gelatin', 'Gum arabic', 'Gold'], a: 3, why: 'Metal sols have no affinity for water and need special methods such as Bredig’s arc: lyophobic. The other three are lyophilic.' },
      { t: 'MCQ', topic: 'colprep', q: 'Bredig’s arc method is used to prepare', o: ['ferric hydroxide sol', 'arsenious sulphide sol', 'sulphur sol', 'platinum sol'], a: 3, why: 'Bredig’s arc gives sols of metals such as Au, Ag and Pt. Fe(OH)₃ sol is made by hydrolysis, As₂S₃ by double decomposition and sulphur by oxidation or decomposition.' },
      { t: 'MCQ', topic: 'colpure', q: 'Collodion, used to make ultrafilters, is a 4% solution of ... in alcohol and ether.', o: ['cellulose acetate', 'nitrocellulose', 'starch', 'gelatin'], a: 1, why: 'Collodion is nitrocellulose (cellulose nitrate) in an alcohol-ether mixture; filter paper soaked in it holds back colloidal particles.' },
      { t: 'MCQ', topic: 'colprop', q: 'The path of a light beam becomes visible in a colloidal sol because the particles', o: ['reflect light back to the source', 'scatter light', 'absorb all the light', 'refract light into a spectrum'], a: 1, why: 'Colloidal particles scatter light (Tyndall effect), so the beam is seen from the side as a bright cone.' },
      { t: 'MCQ', topic: 'colelec', q: 'Which of the following sols is positively charged?', o: ['As₂S₃', 'Gold', 'Clay', 'Fe(OH)₃'], a: 3, why: 'Fe(OH)₃ sol adsorbs Fe³⁺ ions and is positive. As₂S₃, gold and clay sols are negative.' },
      { t: 'MCQ', topic: 'coag', q: 'Which electrolyte has the greatest coagulating power for arsenious sulphide sol?', o: ['NaCl', 'BaCl₂', 'AlCl₃', 'KCl'], a: 2, why: 'As₂S₃ sol is negative, so cations coagulate it; Al³⁺ has the highest charge (Hardy-Schulze rule).' },
      { t: 'MCQ', topic: 'coag', q: 'Which protective colloid has the smallest gold number, and so the greatest protective power?', o: ['Potato starch', 'Gum arabic', 'Egg albumin', 'Gelatin'], a: 3, why: 'Gelatin has a gold number of only 0.005 to 0.01; potato starch has 25.' },
      { t: 'MCQ', topic: 'coag', q: 'A sol moves towards the cathode in electrophoresis. The electrolyte with the greatest coagulating power for it is', o: ['K₄[Fe(CN)₆]', 'NaCl', 'Na₂SO₄', 'Na₃PO₄'], a: 0, why: 'The sol is positive, so anions coagulate it. [Fe(CN)₆]⁴⁻ carries the highest negative charge.' },
      { t: 'MCQ', topic: 'emuls', q: 'Milk is an example of', o: ['a water in oil emulsion', 'an oil in water emulsion', 'a gel', 'a solid sol'], a: 1, why: 'Milk consists of fat (oil) droplets dispersed in water, stabilised by casein: an O/W emulsion.' },
      { t: 'MCQ', topic: 'emuls', q: 'The Cottrell smoke precipitator works on the principle of', o: ['the Tyndall effect', 'electrophoresis: charged particles are discharged and deposited', 'Brownian motion', 'dialysis'], a: 1, why: 'Smoke particles are charged; at a high potential (about 50 000 V) they move to the electrodes, lose their charge and are deposited.' },
      { t: 'AR', topic: 'types', as: 'Chemisorption first increases and then decreases as the temperature is raised.', re: 'Chemisorption requires an appreciable activation energy and is an exothermic process.', a: 0, why: 'Both are true, and R explains A: the activation energy makes it rise at first; being exothermic makes it fall at higher temperature.' },
      { t: 'AR', topic: 'coag', as: 'For the coagulation of arsenious sulphide sol, Al³⁺ ions are far more effective than Na⁺ ions.', re: 'Al³⁺ ions are smaller in size than Na⁺ ions.', a: 1, why: 'Both statements are true, but size is not the reason. Al³⁺ is more effective because of its higher charge (Hardy-Schulze rule).' },
      { t: 'AR', topic: 'charcat', as: 'A catalyst does not alter the equilibrium constant of a reversible reaction.', re: 'A catalyst lowers the activation energy of the forward and backward reactions to the same extent.', a: 0, why: 'Both true; since both rates increase by the same factor, $K = \\frac{k_f}{k_b}$ is unchanged and equilibrium is only reached sooner.' },
      { t: 'AR', topic: 'colclass', as: 'Lyophilic sols are coagulated by very small amounts of electrolytes.', re: 'The particles of lyophilic sols are heavily solvated.', a: 3, why: 'A is false: lyophilic sols need large amounts of electrolyte to coagulate. R is true, and the solvation layer is in fact why they are stable.' },
      { t: 'AR', topic: 'colprop', as: 'Colloidal particles pass through ordinary filter paper.', re: 'Colloidal particles are larger than the pores of ordinary filter paper.', a: 2, why: 'A is true. R is false: the particles are smaller than the pores of filter paper, which is why they pass; only ultrafilters hold them back.' },
      { t: 'SA', m: 2, topic: 'adsorb', q: 'Distinguish between adsorption and absorption.', sol: '<ol><li>Adsorption is a surface phenomenon: the substance concentrates only at the surface. Absorption is a bulk phenomenon: the substance spreads uniformly throughout.</li><li>Adsorption is fast; absorption is slow.</li><li>Example: silica gel adsorbs water vapour; anhydrous CaCl₂ absorbs it.</li></ol>' },
      { t: 'SA', m: 2, topic: 'types', q: 'Which gas is adsorbed more readily on charcoal, NH₃ or N₂? Why?', sol: '<p>NH₃.</p><p>NH₃ has a much higher critical temperature (405 K) than N₂ (126 K), so it liquefies more easily and has stronger van der Waals forces; it is therefore adsorbed to a greater extent.</p>' },
      { t: 'SA', m: 2, topic: 'catal', q: 'What are catalytic poisons? Give two examples.', sol: '<p>Substances that destroy (decrease) the activity of a catalyst, even in small amounts, are catalytic poisons. They block the active centres of the catalyst.</p><p>Examples: As₂O₃ poisons Pt in the contact process; H₂S poisons Fe in the Haber process; CO poisons Pt in the combination of H₂ and O₂.</p>' },
      { t: 'SA', m: 2, topic: 'colprep', q: 'What is peptisation? Give an example.', sol: '<p>Peptisation is the conversion of a freshly prepared precipitate into a colloidal sol by shaking it with a small amount of a suitable electrolyte (the peptising agent).</p><p>Example: freshly precipitated Fe(OH)₃ + a little FeCl₃ gives a Fe(OH)₃ sol; the particles adsorb Fe³⁺ ions, become positively charged and repel each other into colloidal size.</p>' },
      { t: 'SA', m: 2, topic: 'coag', q: 'What happens when ferric hydroxide sol and arsenious sulphide sol are mixed? Explain.', sol: '<p>Both sols are coagulated (mutual coagulation).</p><p>Fe(OH)₃ particles are positively charged and As₂S₃ particles negatively charged. On mixing, the opposite charges neutralise each other; the uncharged particles join together and settle as a precipitate.</p>' },
      { t: 'SA', m: 2, topic: 'colclass', q: 'What is the difference between a sol and a gel?', sol: '<p>Sol: a solid dispersed in a liquid; it flows like a liquid. Examples: paint, ink, gold sol.</p><p>Gel: a liquid dispersed in a solid; it is semi-solid and holds its shape. Examples: cheese, jelly, butter.</p>' },
      { t: 'SA', m: 3, topic: 'types', q: 'Write any six differences between physisorption and chemisorption.', sol: '<ol><li>Physisorption: van der Waals forces. Chemisorption: chemical bonds.</li><li>Physisorption: heat of adsorption about 40 kJ mol⁻¹ or less. Chemisorption: about 40 to 400 kJ mol⁻¹.</li><li>Physisorption: not specific. Chemisorption: highly specific.</li><li>Physisorption: multimolecular layers. Chemisorption: unimolecular layer.</li><li>Physisorption: decreases with rise in temperature. Chemisorption: first increases then decreases.</li><li>Physisorption: reversible, increases with pressure. Chemisorption: irreversible, little effect of pressure.</li><li>Physisorption: negligible activation energy. Chemisorption: appreciable activation energy.</li></ol>' },
      { t: 'SA', m: 3, topic: 'isotherm', q: 'Explain the Freundlich adsorption isotherm. How are its constants found graphically?', sol: '<p>For adsorption of a gas on a solid at constant temperature, Freundlich gave the empirical relation $\\frac{x}{m} = kp^{1/n}$, where x is the mass of gas adsorbed on mass m of adsorbent at pressure p, and k and n are constants (n greater than 1).</p><p>Taking logarithms: $\\log\\frac{x}{m} = \\log k + \\frac{1}{n}\\log p$.</p><p>A plot of log(x/m) against log p is a straight line (draw it); its slope is 1/n and its intercept on the log(x/m) axis is log k. The isotherm is valid only over a limited range of pressure.</p>' },
      { t: 'SA', m: 3, topic: 'charcat', q: 'Write any five characteristics of a catalyst.', sol: '<ol><li>Only a small quantity of catalyst is needed.</li><li>It remains unchanged in mass and chemical composition at the end of the reaction.</li><li>It cannot start a reaction that is not possible; it only alters the rate of a possible reaction.</li><li>It is specific in its action.</li><li>In a reversible reaction it does not change the position of equilibrium; it only helps equilibrium to be reached sooner.</li><li>It is most active at an optimum temperature, and a finely divided catalyst is more effective.</li></ol>' },
      { t: 'SA', m: 3, topic: 'enzyme', q: 'What are enzymes? Write the mechanism of enzyme catalysis and any two characteristics.', sol: '<p>Enzymes are complex nitrogenous organic compounds (proteins) produced by living cells that catalyse biochemical reactions.</p><p>Mechanism (lock and key): the substrate S fits the active site of the enzyme E and forms an enzyme-substrate complex, which decomposes into the product and frees the enzyme: E + S ⇌ ES → P + E.</p><p>Characteristics (any two): highly efficient; highly specific (urease acts on urea, not on methyl urea); optimum temperature about 37 °C; optimum pH; activity increased by coenzymes and inhibited by poisons.</p>' },
      { t: 'SA', m: 3, topic: 'colpure', q: 'Describe the purification of a colloidal sol by dialysis with a neat diagram.', sol: '<p>(Draw a parchment or cellophane bag containing the sol, suspended in a vessel with fresh water flowing in and out.)</p><ol><li>The impure sol is taken in a bag of parchment paper or cellophane, a semipermeable membrane.</li><li>The bag is suspended in a vessel through which fresh water flows continuously.</li><li>Ions and small molecules of the impurities diffuse through the membrane and are carried away by the water.</li><li>Colloidal particles cannot pass through the membrane and remain behind as a pure sol.</li></ol><p>The same principle is used in the artificial kidney.</p>' },
      { t: 'SA', m: 3, topic: 'coag', q: 'State the Hardy-Schulze rule. What is a protective colloid? Define gold number.', sol: '<p><b>Hardy-Schulze rule</b>: the ions carrying charge opposite to that of the sol particles cause coagulation, and the greater the valency of the coagulating ion, the greater its coagulating power. For As₂S₃ sol: Al³⁺ > Ba²⁺ > Na⁺.</p><p><b>Protective colloid</b>: a lyophilic colloid which, when added to a lyophobic sol, protects it from coagulation by electrolytes (gelatin, gum arabic).</p><p><b>Gold number</b>: the number of milligrams of a protective colloid that just prevents the coagulation of 10 mL of a standard gold sol when 1 mL of 10% NaCl solution is added. The smaller the gold number, the greater the protective power (gelatin 0.005 to 0.01, starch 25).</p>' },
      { t: 'SA', m: 5, topic: 'isotherm', q: 'Discuss the Freundlich adsorption isotherm with the isotherm at different temperatures and the log plot. Give its limitations. For a gas with k = 0.5 and n = 2, find x/m at 9 atm.', sol: '<p><b>Isotherm</b>: a plot of x/m against p at constant temperature (draw curves at T₁ &lt; T₂ &lt; T₃). x/m rises steeply at low pressure, then more slowly, and becomes constant at the saturation pressure Pₛ. At lower temperature adsorption is greater.</p><p><b>Freundlich equation</b>: $\\frac{x}{m} = kp^{1/n}$ (n greater than 1). At low pressure x/m ∝ p; at high pressure x/m is independent of p.</p><p><b>Log form</b>: $\\log\\frac{x}{m} = \\log k + \\frac{1}{n}\\log p$. The plot of log(x/m) against log p is a straight line with slope 1/n and intercept log k (draw it).</p><p><b>Limitations</b>: it is purely empirical with no theoretical basis; it is valid only over a limited range of pressure and fails at high pressure.</p><p><b>Problem</b>: $\\frac{x}{m} = 0.5\\times9^{1/2} = 0.5\\times3 = 1.5$.</p>' },
      { t: 'SA', m: 5, topic: 'theory', q: 'Explain the intermediate compound formation theory and the adsorption theory of catalysis with suitable examples. How does the adsorption theory explain the action of catalytic poisons?', sol: '<p><b>Intermediate compound formation theory</b>: the catalyst C combines with a reactant A to form an unstable intermediate AC, which reacts with B to give the product and regenerate the catalyst: A + C → AC; AC + B → AB + C. Each step has a lower activation energy.</p><p>Example: 2KClO₃ + 6MnO₂ → 6MnO₃ + 2KCl; 6MnO₃ → 6MnO₂ + 3O₂. Also Friedel-Crafts reaction with AlCl₃. Limitation: it cannot explain poisons, promoters or heterogeneous catalysis.</p><p><b>Adsorption theory</b> (heterogeneous catalysis): (draw the five steps)</p><ol><li>Reactant molecules diffuse to the catalyst surface.</li><li>They are adsorbed on the active centres, which weakens their bonds and brings them close.</li><li>They react through an activated complex of lower energy.</li><li>Products are desorbed.</li><li>Products diffuse away, freeing the surface.</li></ol><p>Example: CH₂=CH₂ + H₂ → CH₃–CH₃ on finely divided Ni.</p><p><b>Poisons</b>: the poison is strongly adsorbed on the active centres and blocks them, so reactants cannot be adsorbed and the activity falls (As₂O₃ on Pt in the contact process).</p>' },
      { t: 'SA', m: 5, topic: 'colprep', q: 'Describe Bredig’s arc method for preparing a colloidal sol with a neat diagram. Explain any three chemical (condensation) methods with equations.', sol: '<p><b>Bredig’s arc method</b> (draw: ice bath, water with trace of KOH, two metal electrodes, arc between their tips, DC source).</p><ol><li>Two electrodes of the metal (Au, Ag or Pt) are dipped in water containing a trace of KOH as stabiliser, in a vessel cooled by ice.</li><li>An electric arc is struck between the tips.</li><li>The heat vaporises the metal and the vapour condenses in the cold water to colloidal particles, forming the metal sol.</li></ol><p><b>Condensation methods</b> (any three):</p><ol><li>Oxidation: 2H₂S + SO₂ → 2H₂O + 3S (sol); HIO₃ + 5HI → 3H₂O + 3I₂ (sol).</li><li>Reduction: 2AuCl₃ + 3HCHO + 3H₂O → 2Au (sol) + 6HCl + 3HCOOH.</li><li>Hydrolysis: FeCl₃ + 3H₂O → Fe(OH)₃ (sol) + 3HCl, by adding FeCl₃ to boiling water.</li><li>Double decomposition: As₂O₃ + 3H₂S → As₂S₃ (sol) + 3H₂O.</li></ol>' },
      { t: 'SA', m: 5, topic: 'colprop', q: 'Explain the following properties of colloids: (i) Tyndall effect, (ii) Brownian motion, (iii) electrophoresis.', sol: '<p><b>(i) Tyndall effect</b>: when a strong beam of light passes through a sol and is viewed at right angles, its path is seen as a bright cone, because colloidal particles scatter light. True solutions do not show it. It requires particles not much smaller than the wavelength and a large difference in refractive index between phase and medium. Example: a sunbeam in a dusty room.</p><p><b>(ii) Brownian motion</b>: colloidal particles move continuously in a random zigzag path, first seen by Robert Brown with pollen grains. It is caused by unequal bombardment of the particles by the molecules of the medium. It keeps sols stable against settling and supports the kinetic theory.</p><p><b>(iii) Electrophoresis</b>: under an electric field, sol particles move towards the oppositely charged electrode (draw the U-tube). As₂S₃ (negative) particles move to the anode; Fe(OH)₃ (positive) particles move to the cathode. It shows the sign of the charge on the particles, and particles discharged at the electrode coagulate.</p>' },
    ],
    cards: [
      ['Adsorption', 'Accumulation of a substance at the surface of another (surface phenomenon). Absorption: through the bulk.'],
      ['Signs for adsorption', 'ΔG negative, ΔS negative, so ΔH negative: always exothermic.'],
      ['Chemisorption in five words', 'Bonds, monolayer, irreversible, specific, 40 to 400 kJ mol⁻¹.'],
      ['Chemisorption isobar', 'Rises (activation energy) then falls (exothermic).'],
      ['Gases most adsorbed on charcoal', 'High critical temperature: SO₂ > NH₃ > CO₂ > CH₄ > N₂ > H₂.'],
      ['Freundlich isotherm', '$\\frac{x}{m} = kp^{1/n}$, n greater than 1.'],
      ['Freundlich log plot', '$\\log\\frac{x}{m} = \\log k + \\frac{1}{n}\\log p$: slope 1/n, intercept log k.'],
      ['Promoter and poison in Haber', 'Promoter Mo (or Al₂O₃); poison H₂S.'],
      ['Autocatalysis examples', 'CH₃COOH in ester hydrolysis; As in 2AsH₃ → 2As + 3H₂.'],
      ['What a catalyst does not change', 'ΔH, ΔG, equilibrium position and K.'],
      ['Adsorption theory steps', 'Diffusion, adsorption, reaction (activated complex), desorption, diffusion away.'],
      ['Enzyme mechanism', 'E + S ⇌ ES → P + E (lock and key).'],
      ['Enzyme specificity example', 'Urease acts on urea, not on methyl urea.'],
      ['Shape selectivity', 'Reactant, transition state and product selectivity (zeolites).'],
      ['Bredig’s arc', 'Metal sols (Au, Ag, Pt): arc under ice-cold water with trace of KOH.'],
      ['Peptisation', 'Precipitate to sol with a little electrolyte: Fe(OH)₃ + FeCl₃.'],
      ['Dialysis', 'Ions pass through parchment or cellophane; colloids stay; artificial kidney.'],
      ['Tyndall effect', 'Scattering of light by colloidal particles; seen at right angles.'],
      ['Brownian motion', 'Zigzag motion due to unequal bombardment by medium molecules.'],
      ['Positive and negative sols', 'Positive: Fe(OH)₃, Al(OH)₃, haemoglobin, basic dyes. Negative: Au, Ag, Pt, As₂S₃, clay, starch.'],
      ['Hardy-Schulze rule', 'Opposite ion coagulates; higher its charge, greater its power: Al³⁺ > Ba²⁺ > Na⁺ for As₂S₃.'],
      ['Gold number', 'mg of protective colloid for 10 mL gold sol with 1 mL of 10% NaCl; gelatin 0.005 to 0.01 (best), starch 25.'],
      ['Emulsion tests', 'Dye, viscosity, conductivity, spreading. O/W conducts; W/O is more viscous.']
    ],
    exam: {
      intro: 'Surface Chemistry is a descriptive unit with very little calculation, which makes it one of the safest scoring units of Volume 2. Questions come as one-mark items (signs for adsorption, Freundlich slope, colloid types, coagulating power, gold number), short answers (differences tables, definitions with an example) and long answers on the physisorption table, the Freundlich isotherm, the theories of catalysis, Bredig’s arc and the properties of colloids.',
      steps: [
        'Learn the physisorption against chemisorption table row by row; for 3 marks write six rows, for 5 marks add the factors affecting adsorption.',
        'For the Freundlich isotherm always write the equation, the log form, and draw both graphs with the axes labelled (x/m against p with Pₛ; log(x/m) against log p with slope and intercept marked).',
        'For catalysis, keep one balanced equation ready for each term: homogeneous, heterogeneous, promoter, poison, autocatalysis, negative catalysis, intermediate compound.',
        'For the adsorption theory, number the five steps and finish with how it explains finely divided catalysts, poisons and promoters.',
        'For colloids, practise three diagrams until they take two minutes each: Bredig’s arc, dialysis and the electrophoresis U-tube.',
        'For coagulation questions, first decide the sign of the sol, then compare only the oppositely charged ions.'
      ],
      present: [
        'Write differences as a two-column table with the property named in each row.',
        'Label every diagram: ice bath, electrodes, KOH and arc in Bredig’s arc; parchment bag and water in and out in dialysis; anode, cathode and sol levels in electrophoresis.',
        'Name each colloid type by its phase in medium (fog: liquid in gas, so a liquid aerosol).',
        'Box the key results: $\\frac{x}{m} = kp^{1/n}$, E + S ⇌ ES → P + E, and the Hardy-Schulze order.'
      ],
      traps: [
        'Taking the textbook’s wording “n is always less than unity” literally: it is 1/n that is less than 1.',
        'Writing that a catalyst shifts equilibrium or changes ΔH.',
        'Using cations to compare coagulating power for a positive sol such as Fe(OH)₃.',
        'Saying a larger gold number means a better protective colloid.',
        'Calling milk a W/O emulsion or fog a solid aerosol.',
        'Forgetting that the enzyme is regenerated: ES → P + E, not ES → P.'
      ],
      plan: [
        ['Day 1', 'Adsorption: characteristics, the physisorption against chemisorption table, factors and applications; the sorting lab.'],
        ['Day 2', 'Freundlich isotherm and log plot with the calculator; catalysis types, characteristics and the theories; the ordering lab.'],
        ['Day 3', 'Enzymes and zeolites; colloid classification, preparation (Bredig’s arc diagram) and purification (dialysis diagram); the balancing and lyophilic sorting labs.'],
        ['Day 4', 'Properties, electrophoresis, coagulation, gold number, emulsions and applications; the coagulation order lab; then all practice questions and memory cards.']
      ]
    }
  };
})();
