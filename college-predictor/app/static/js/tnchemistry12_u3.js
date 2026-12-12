/* Chemistry Studio (TN Class 12), Unit 3: p-Block Elements II, groups 15, 16, 17 and 18 (Volume 1). Data for tnchemistry12_core.js. */
(function () {
  'use strict';
  var SUP = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻' };
  function fm(x, d) { var p = Math.pow(10, d == null ? 2 : d), v = Math.round(x * p) / p; if (v === 0) v = 0; return String(v).replace('-', '−'); }
  function sup(n) { return String(n).split('').map(function (c) { return SUP[c] || c; }).join(''); }
  function sci(x, d) { if (x === 0) return '0'; var e = Math.floor(Math.log(Math.abs(x)) / Math.LN10), m = x / Math.pow(10, e); if (Math.abs(+m.toFixed(d == null ? 2 : d)) >= 10) { m /= 10; e += 1; } return e === 0 ? fm(m, d == null ? 2 : d) : fm(m, d == null ? 2 : d) + ' × 10' + sup(e); }

  /* molar masses used in the calculators (g mol⁻¹, rounded as in the textbook's worked examples) */
  var MM = { N2: 28, H2: 2, NH3: 17, HNO3: 63, S: 32, FeS2: 120, H2SO4: 98, SO2: 64, SO3: 80, O3: 48, I2: 254, KMnO4: 158, MnO2: 87, Cl2: 71, XeF6: 245.3, XeO3: 179.3, HF: 20, KClO3: 122.5, O2: 32 };

  /* drawing helpers (brand palette) */
  var NAVY = '#0E3A8A', DEEP = '#071A44', OR = '#FF6B0A', MUT = '#5A6278', HAIR = '#E8DFC8', GRN = '#1F8B5C', RED = '#C23A3A', PAPER = '#FFFDF7';
  var FA = 'font-family="Plus Jakarta Sans, sans-serif"';
  function r1(v) { return Math.round(v * 10) / 10; }
  function frame(w, h) { return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg" ' + FA + ' font-size="12"><rect x="1" y="1" width="' + (w - 2) + '" height="' + (h - 2) + '" rx="12" fill="' + PAPER + '" stroke="' + HAIR + '"/>'; }
  function ln(x1, y1, x2, y2, c, w, dash) { return '<line x1="' + r1(x1) + '" y1="' + r1(y1) + '" x2="' + r1(x2) + '" y2="' + r1(y2) + '" stroke="' + (c || DEEP) + '" stroke-width="' + (w || 1.8) + '"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'; }
  function tx(x, y, s, o) { o = o || {}; return '<text x="' + r1(x) + '" y="' + r1(y) + '"' + (o.mid ? ' text-anchor="middle"' : o.end ? ' text-anchor="end"' : '') + (o.b ? ' font-weight="700"' : '') + ' fill="' + (o.c || DEEP) + '"' + (o.fs ? ' font-size="' + o.fs + '"' : '') + '>' + s + '</text>'; }
  function head(x1, y1, x2, y2, c, h) { var a = Math.atan2(y2 - y1, x2 - x1); h = h || 8; return '<polygon points="' + r1(x2) + ',' + r1(y2) + ' ' + r1(x2 - h * Math.cos(a - 0.42)) + ',' + r1(y2 - h * Math.sin(a - 0.42)) + ' ' + r1(x2 - h * Math.cos(a + 0.42)) + ',' + r1(y2 - h * Math.sin(a + 0.42)) + '" fill="' + (c || DEEP) + '"/>'; }
  function arr(x1, y1, x2, y2, c, w) { return ln(x1, y1, x2, y2, c || MUT, w || 1.8) + head(x1, y1, x2, y2, c || MUT); }
  /* an atom label sitting on a paper-coloured patch, so bonds drawn first stop at its edge */
  function at(x, y, s, c, fs) { var n = s.replace(/[₀-₉⁺⁻]/g, '').length + 0.5 * (s.match(/[₀-₉⁺⁻]/g) || []).length; fs = fs || 13; return '<ellipse cx="' + r1(x) + '" cy="' + r1(y) + '" rx="' + r1(4 + n * fs * 0.36) + '" ry="' + r1(fs * 0.72) + '" fill="' + PAPER + '"/>' + tx(x, y + fs * 0.36, s, { mid: 1, b: 1, c: c || DEEP, fs: fs }); }
  function bd(x1, y1, x2, y2, dash) { return ln(x1, y1, x2, y2, DEEP, 1.8, dash ? '4 3' : null); }
  function dbl(x1, y1, x2, y2) { var dx = x2 - x1, dy = y2 - y1, L = Math.sqrt(dx * dx + dy * dy), nx = -dy / L * 2.6, ny = dx / L * 2.6; return ln(x1 + nx, y1 + ny, x2 + nx, y2 + ny) + ln(x1 - nx, y1 - ny, x2 - nx, y2 - ny); }
  /* a lone pair: two dots at distance d from (x, y) in direction ang (degrees, 0 = right, 90 = down) */
  function lp(x, y, ang, d) { var a = ang * Math.PI / 180, cx = x + (d || 17) * Math.cos(a), cy = y + (d || 17) * Math.sin(a), px = -Math.sin(a) * 3.3, py = Math.cos(a) * 3.3; return '<circle cx="' + r1(cx + px) + '" cy="' + r1(cy + py) + '" r="1.9" fill="' + OR + '"/><circle cx="' + r1(cx - px) + '" cy="' + r1(cy - py) + '" r="1.9" fill="' + OR + '"/>'; }
  function box(x, y, w, h, lines, o) { o = o || {}; var s = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="9" fill="' + (o.fill || '#FFFFFF') + '" stroke="' + (o.c || NAVY) + '" stroke-width="1.6"/>', y0 = y + h / 2 - (lines.length - 1) * 8 + 4; lines.forEach(function (t, i) { s += tx(x + w / 2, y0 + i * 16, t, { mid: 1, b: i === 0, c: i === 0 ? (o.c || NAVY) : DEEP, fs: i === 0 ? 12 : 11 }); }); return s; }

  /* 1. atomic radii of groups 15, 16 and 17 (values of Tables 3.1, 3.2 and 3.3 of the textbook) */
  var FIG_RAD = (function () {
    var s = frame(580, 300), G = [['N', 'O', 'F'], ['P', 'S', 'Cl'], ['As', 'Se', 'Br'], ['Sb', 'Te', 'I'], ['Bi', 'Po', 'At']];
    var V = [[1.55, 1.52, 1.47], [1.80, 1.80, 1.75], [1.85, 1.90, 1.85], [2.06, 2.06, 1.98], [2.07, 1.97, 2.02]], col = [NAVY, OR, GRN];
    var y0 = 250, k = 80;   /* 80 px per ångström */
    s += tx(290, 26, 'Atomic radius (Å) down groups 15, 16 and 17', { mid: 1, b: 1, c: NAVY, fs: 13 });
    s += ln(60, y0, 560, y0, MUT, 1.2) + ln(60, y0, 60, 60, MUT, 1.2);
    [0.5, 1, 1.5, 2].forEach(function (v) { s += ln(56, y0 - v * k, 560, y0 - v * k, HAIR, 1) + tx(52, y0 - v * k + 4, fm(v, 1), { end: 1, c: MUT, fs: 11 }); });
    G.forEach(function (row, i) {
      var gx = 82 + i * 96;
      row.forEach(function (el, j) {
        var h = V[i][j] * k, x = gx + j * 24;
        s += '<rect x="' + x + '" y="' + r1(y0 - h) + '" width="20" height="' + r1(h) + '" fill="' + col[j] + '" opacity="0.85"/>' + tx(x + 10, y0 - h - 5, el, { mid: 1, b: 1, c: col[j], fs: 11 });
      });
      s += tx(gx + 34, y0 + 18, 'period ' + (i + 2), { mid: 1, c: MUT, fs: 11 });
    });
    s += '<rect x="368" y="40" width="12" height="12" fill="' + NAVY + '"/>' + tx(386, 50, 'group 15', { c: NAVY, fs: 11 }) + '<rect x="440" y="40" width="12" height="12" fill="' + OR + '"/>' + tx(458, 50, 'group 16', { c: OR, fs: 11 }) + '<rect x="510" y="40" width="12" height="12" fill="' + GRN + '"/>' + tx(528, 50, 'gp 17', { c: GRN, fs: 11 });
    s += tx(290, 288, 'Radius generally rises down each group (Po is out of line); the step from period 2 to 3 is the largest.', { mid: 1, c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  /* 2. Haber process flow */
  var FIG_HABER = (function () {
    var s = frame(600, 280);
    s += box(18, 92, 120, 62, ['Feed gas', 'N₂ + H₂ (1 : 3)', 'purified']);
    s += box(168, 92, 120, 62, ['Compressor', '200 atm']);
    s += box(318, 84, 140, 78, ['Converter', 'iron catalyst', 'K₂O, Al₂O₃ promoters', '750 K'], { c: OR, fill: '#FFF6EE' });
    s += box(488, 92, 96, 62, ['Cooler', 'NH₃ liquefies']);
    s += arr(138, 123, 166, 123) + arr(288, 123, 316, 123) + arr(458, 123, 486, 123);
    s += ln(536, 92, 536, 54, GRN) + ln(536, 54, 228, 54, GRN) + arr(228, 54, 228, 90, GRN);
    s += tx(382, 46, 'unreacted N₂ and H₂ recycled', { mid: 1, c: GRN, b: 1, fs: 11 });
    s += arr(536, 154, 536, 192, NAVY) + box(476, 194, 120, 40, ['Liquid NH₃'], { c: NAVY, fill: '#EEF2FB' });
    s += tx(24, 214, 'N₂(g) + 3H₂(g) ⇌ 2NH₃(g)    ΔH = −92.4 kJ', { b: 1, fs: 13 });
    s += tx(24, 236, 'Exothermic, and 4 volumes of gas give 2: high pressure helps,', { c: MUT, fs: 11 });
    s += tx(24, 252, 'a moderate (optimum) temperature balances yield and rate.', { c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  /* 3. NH₃ and PH₃: pyramidal hydrides */
  var FIG_NH3 = (function () {
    var s = frame(480, 220);
    [[120, 'N', '107°', 'NH₃: sp³, pyramidal', 'N–H 101.6 pm'], [360, 'P', '93.5°', 'PH₃: pyramidal', 'P–H 142 pm']].forEach(function (m) {
      var x = m[0], y = 78;
      s += ln(x - 52, 150, x + 52, 150, HAIR, 1.2, '3 3') + ln(x - 52, 150, x + 14, 176, HAIR, 1.2, '3 3') + ln(x + 52, 150, x + 14, 176, HAIR, 1.2, '3 3');
      s += bd(x, y, x - 52, 150) + bd(x, y, x + 52, 150) + bd(x, y, x + 14, 176);
      s += at(x, y, m[1], NAVY, 15) + at(x - 52, 150, 'H') + at(x + 52, 150, 'H') + at(x + 14, 176, 'H') + lp(x, y, -90, 20);
      s += tx(x - 36, 122, m[2], { end: 1, c: OR, b: 1 });
      s += tx(x, 30, m[3], { mid: 1, b: 1, c: NAVY, fs: 13 }) + tx(x, 205, m[4], { mid: 1, c: MUT, fs: 11 });
    });
    return s + '</svg>';
  })();

  /* 4. Ostwald process flow */
  var FIG_OST = (function () {
    var s = frame(640, 300);
    s += box(14, 80, 136, 70, ['Feed', 'NH₃ + air', '(1 : 10 by volume)']);
    s += box(174, 80, 136, 70, ['(1) Converter', 'Pt gauze', 'about 1275 K'], { c: OR, fill: '#FFF6EE' });
    s += box(334, 80, 136, 70, ['(2) Oxidation', 'chamber', 'NO + air, cooled']);
    s += box(494, 80, 132, 70, ['(3) Absorption', 'tower', 'water trickles down']);
    s += arr(150, 115, 172, 115) + arr(310, 115, 332, 115) + arr(470, 115, 492, 115);
    s += ln(560, 80, 560, 50, GRN) + ln(560, 50, 402, 50, GRN) + arr(402, 50, 402, 78, GRN) + tx(481, 42, 'NO recycled', { mid: 1, c: GRN, b: 1, fs: 11 });
    s += arr(560, 150, 560, 178, NAVY) + box(500, 180, 120, 34, ['dilute HNO₃'], { c: NAVY, fill: '#EEF2FB' });
    s += tx(20, 194, '(1)  4NH₃ + 5O₂ → 4NO + 6H₂O  (exothermic)', { fs: 12, b: 1 });
    s += tx(20, 216, '(2)  2NO + O₂ → 2NO₂', { fs: 12, b: 1 });
    s += tx(20, 238, '(3)  3NO₂ + H₂O → 2HNO₃ + NO', { fs: 12, b: 1 });
    s += tx(20, 270, 'The acid is concentrated by distillation (constant-boiling mixture about 68%)', { c: MUT, fs: 11 });
    s += tx(20, 286, 'and made 98% by dehydrating with concentrated H₂SO₄.', { c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  /* 5. nitric acid: planar molecule, two resonance forms */
  var FIG_HNO3 = (function () {
    var s = frame(500, 190);
    function one(x, up) {
      var t = '';
      t += bd(x, 95, x + 45, 95) + bd(x + 45, 95, x + 95, 95);
      if (up) t += dbl(x + 95, 95, x + 130, 55) + bd(x + 95, 95, x + 130, 135); else t += bd(x + 95, 95, x + 130, 55) + dbl(x + 95, 95, x + 130, 135);
      t += at(x, 95, 'H') + at(x + 45, 95, 'O') + at(x + 95, 95, 'N', NAVY) + at(x + 130, 55, 'O') + at(x + 130, 135, 'O');
      t += tx(x + 84, 80, '+', { c: OR, b: 1, fs: 13 }) + tx(x + 143, up ? 128 : 48, '−', { c: OR, b: 1, fs: 15 });
      return t;
    }
    s += one(40, true) + tx(250, 100, '⟷', { mid: 1, fs: 22, c: MUT }) + one(300, false);
    s += tx(250, 26, 'HNO₃: planar; the two N–O bonds share a double bond by resonance', { mid: 1, b: 1, c: NAVY, fs: 12 });
    s += tx(250, 176, 'N is sp² and has no lone pair; N is in its highest oxidation state, +5.', { mid: 1, c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  /* 6. white phosphorus P₄ and a sketch of red phosphorus chains */
  var FIG_P4 = (function () {
    var s = frame(560, 230), A = [110, 64], L = [52, 160], R = [170, 160], B = [124, 124];
    s += bd(A[0], A[1], B[0], B[1], 1) + bd(L[0], L[1], B[0], B[1], 1) + bd(R[0], R[1], B[0], B[1], 1);
    s += bd(A[0], A[1], L[0], L[1]) + bd(A[0], A[1], R[0], R[1]) + bd(L[0], L[1], R[0], R[1]);
    s += at(B[0], B[1], 'P', MUT) + at(A[0], A[1], 'P', NAVY) + at(L[0], L[1], 'P', NAVY) + at(R[0], R[1], 'P', NAVY);
    s += lp(A[0], A[1], -90, 19) + lp(L[0], L[1], 205, 19) + lp(R[0], R[1], -25, 19);
    s += tx(110, 96, '60°', { mid: 1, c: OR, b: 1, fs: 11 });
    s += tx(112, 26, 'White P: P₄ tetrahedron', { mid: 1, b: 1, c: NAVY, fs: 13 });
    s += tx(112, 196, 'P–P–P angle 60°: strained,', { mid: 1, c: MUT, fs: 11 }) + tx(112, 212, 'so white P is very reactive', { mid: 1, c: MUT, fs: 11 });
    /* red phosphorus: tetrahedra joined into a chain (schematic) */
    for (var i = 0; i < 3; i++) {
      var x = 262 + i * 98, a = [x + 30, 76], l = [x, 150], r = [x + 60, 150], b = [x + 38, 122];
      s += bd(a[0], a[1], b[0], b[1], 1) + bd(r[0], r[1], b[0], b[1], 1) + bd(a[0], a[1], l[0], l[1]) + bd(a[0], a[1], r[0], r[1]) + bd(l[0], l[1], b[0], b[1], 1);
      if (i < 2) s += bd(r[0], r[1], r[0] + 38, 150);
      s += at(b[0], b[1], 'P', MUT, 12) + at(a[0], a[1], 'P', RED, 12) + at(l[0], l[1], 'P', RED, 12) + at(r[0], r[1], 'P', RED, 12);
    }
    s += ln(244, 150, 254, 150, DEEP, 1.8) + ln(523, 150, 538, 150, DEEP, 1.8);
    s += tx(400, 40, 'Red P: P₄ units linked in chains (schematic)', { mid: 1, b: 1, c: RED, fs: 13 });
    s += tx(400, 186, 'One P–P bond of each P₄ unit opens and joins the next unit:', { mid: 1, c: MUT, fs: 11 }) + tx(400, 202, 'a polymer, less strained, so far less reactive.', { mid: 1, c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  /* 7. PCl₃ (pyramidal) and PCl₅ (trigonal bipyramidal) */
  var FIG_PCL = (function () {
    var s = frame(560, 250), x = 110, y = 92;
    s += bd(x, y, x - 55, y + 70) + bd(x, y, x + 55, y + 70) + bd(x, y, x + 12, y + 96);
    s += at(x, y, 'P', NAVY, 15) + at(x - 55, y + 70, 'Cl') + at(x + 55, y + 70, 'Cl') + at(x + 12, y + 96, 'Cl') + lp(x, y, -90, 20);
    s += tx(110, 32, 'PCl₃: sp³, pyramidal', { mid: 1, b: 1, c: NAVY, fs: 13 }) + tx(110, 232, 'one lone pair on P', { mid: 1, c: MUT, fs: 11 });
    var X = 390, Y = 130;
    s += bd(X, Y, X, Y - 80) + bd(X, Y, X, Y + 80) + bd(X, Y, X - 70, Y + 8) + bd(X, Y, X + 58, Y + 30) + bd(X, Y, X + 54, Y - 30, 1);
    s += at(X, Y, 'P', NAVY, 15) + at(X, Y - 80, 'Cl', OR) + at(X, Y + 80, 'Cl', OR) + at(X - 70, Y + 8, 'Cl') + at(X + 58, Y + 30, 'Cl') + at(X + 54, Y - 30, 'Cl');
    s += tx(X, 26, 'PCl₅: sp³d, trigonal bipyramidal', { mid: 1, b: 1, c: NAVY, fs: 13 });
    s += tx(X + 14, Y - 50, 'axial 240 pm', { c: OR, fs: 11 }) + tx(X - 70, Y - 12, 'equatorial', { mid: 1, c: DEEP, fs: 11 }) + tx(X - 70, Y + 34, '202 pm', { mid: 1, c: DEEP, fs: 11 });
    s += tx(X + 82, Y + 6, '120° in the', { c: MUT, fs: 11 }) + tx(X + 82, Y + 20, 'equator', { c: MUT, fs: 11 }) + tx(X - 34, Y + 66, '90° axial to', { end: 1, c: MUT, fs: 11 }) + tx(X - 34, Y + 80, 'equatorial', { end: 1, c: MUT, fs: 11 });
    s += tx(X, 240, 'Longer axial bonds (more repulsion) make PCl₅ lose Cl₂ on heating.', { mid: 1, c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  /* 8. the five oxoacids of phosphorus */
  var FIG_POXO = (function () {
    var s = frame(620, 380);
    function grp(x, y, dx, dy, lab, dblb) { var ex = x + dx * 40, ey = y + dy * 40; return (dblb ? dbl(x, y, ex, ey) : bd(x, y, ex, ey)) + at(ex, ey, lab); }
    function pc(x, y, L, R, D) { return grp(x, y, 0, -1, 'O', 1) + grp(x, y, -1, 0, L) + grp(x, y, 1, 0, R) + grp(x, y, 0, 1, D) + at(x, y, 'P', NAVY, 15); }
    function lab(x, y, a, b, c) { return tx(x, y, a, { mid: 1, b: 1, c: NAVY, fs: 12 }) + tx(x, y + 15, b, { mid: 1, c: DEEP, fs: 11 }) + tx(x, y + 30, c, { mid: 1, c: OR, b: 1, fs: 11 }); }
    s += pc(105, 82, 'H', 'H', 'OH') + lab(105, 156, 'H₃PO₂ hypophosphorous', 'P: +1, two P–H bonds', 'monobasic');
    s += pc(310, 82, 'H', 'OH', 'OH') + lab(310, 156, 'H₃PO₃ phosphorous', 'P: +3, one P–H bond', 'dibasic');
    s += pc(515, 82, 'HO', 'OH', 'OH') + lab(515, 156, 'H₃PO₄ orthophosphoric', 'P: +5, no P–H bond', 'tribasic');
    /* hypophosphoric acid: P–P bond */
    var a = 125, b = 205, y = 254;
    s += bd(a, y, b, y) + grp(a, y, 0, -1, 'O', 1) + grp(a, y, -1, 0, 'HO') + grp(a, y, 0, 1, 'OH') + grp(b, y, 0, -1, 'O', 1) + grp(b, y, 1, 0, 'OH') + grp(b, y, 0, 1, 'OH') + at(a, y, 'P', NAVY, 15) + at(b, y, 'P', NAVY, 15);
    s += lab(165, 316, 'H₄P₂O₆ hypophosphoric', 'P–P bond, P: +4', 'tetrabasic');
    /* pyrophosphoric acid: P–O–P bridge */
    a = 410; b = 500;
    s += bd(a, y, 455, y) + bd(455, y, b, y) + grp(a, y, 0, -1, 'O', 1) + grp(a, y, -1, 0, 'HO') + grp(a, y, 0, 1, 'OH') + grp(b, y, 0, -1, 'O', 1) + grp(b, y, 1, 0, 'OH') + grp(b, y, 0, 1, 'OH') + at(455, y, 'O') + at(a, y, 'P', NAVY, 15) + at(b, y, 'P', NAVY, 15);
    s += lab(455, 316, 'H₄P₂O₇ pyrophosphoric', 'P–O–P bridge, P: +5', 'tetrabasic');
    s += tx(310, 370, 'Only H on O (P–OH) is acidic; H joined straight to P is not ionisable but makes the acid a reducing agent.', { mid: 1, c: MUT, fs: 10.5 });
    return s + '</svg>';
  })();

  /* 9. ozone: bent molecule, two resonance forms */
  var FIG_O3 = (function () {
    var s = frame(520, 210);
    function one(x, left) {
      var c = [x, 70], L = [x - 55, 128], R = [x + 55, 128], t = '';
      t += (left ? dbl(c[0], c[1], L[0], L[1]) + bd(c[0], c[1], R[0], R[1]) : bd(c[0], c[1], L[0], L[1]) + dbl(c[0], c[1], R[0], R[1]));
      t += at(c[0], c[1], 'O', NAVY, 14) + at(L[0], L[1], 'O', DEEP, 14) + at(R[0], R[1], 'O', DEEP, 14);
      t += lp(c[0], c[1], -90, 18) + tx(c[0] + 12, c[1] - 10, '+', { c: OR, b: 1, fs: 13 });
      var two = left ? [195, 100] : [-15, 80], three = left ? [-50, 20, 90] : [230, 160, 90];
      (left ? two : three).forEach(function (a) { t += lp(L[0], L[1], a, 18); });
      (left ? three : two).forEach(function (a) { t += lp(R[0], R[1], a, 18); });
      t += tx(left ? R[0] - 22 : L[0] + 22, 152, '−', { c: OR, b: 1, fs: 15, mid: 1 });
      return t;
    }
    s += one(130, true) + tx(260, 110, '⟷', { mid: 1, fs: 22, c: MUT }) + one(390, false);
    s += tx(260, 26, 'Ozone, O₃: bent, both O–O bonds equal (128 pm), angle about 117°', { mid: 1, b: 1, c: NAVY, fs: 12 });
    s += tx(260, 186, 'The real molecule is a resonance hybrid: each O–O bond is between a single and a double bond.', { mid: 1, c: MUT, fs: 11 });
    s += tx(260, 201, 'Central O: sp², one lone pair; the molecule is diamagnetic.', { mid: 1, c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  /* 10. S₈ crown ring and SO₂ */
  var FIG_S8 = (function () {
    var s = frame(560, 230), P = [], cx = 160, cy = 112;
    for (var k = 0; k < 8; k++) { var a = k * Math.PI / 4; P.push([cx + 112 * Math.cos(a), cy + 34 * Math.sin(a) + (k % 2 ? -28 : 28)]); }
    for (k = 0; k < 8; k++) { var p = P[k], q = P[(k + 1) % 8], back = Math.sin(k * Math.PI / 4) + Math.sin((k + 1) * Math.PI / 4) < -0.1; s += bd(p[0], p[1], q[0], q[1], back); }
    P.forEach(function (p, k) { s += at(p[0], p[1], 'S', k % 2 ? OR : NAVY, 13); });
    s += tx(160, 26, 'S₈: a puckered (crown) ring', { mid: 1, b: 1, c: NAVY, fs: 13 });
    s += tx(160, 198, 'Atoms alternate above (orange) and below (navy)', { mid: 1, c: MUT, fs: 11 }) + tx(160, 214, 'the mean plane; S–S–S about 108°, S–S 204 pm.', { mid: 1, c: MUT, fs: 11 });
    var X = 440, Y = 88;
    s += dbl(X, Y, X - 52, Y + 64) + dbl(X, Y, X + 52, Y + 64);
    s += at(X, Y, 'S', NAVY, 15) + at(X - 52, Y + 64, 'O') + at(X + 52, Y + 64, 'O') + lp(X, Y, -90, 20);
    s += tx(X, Y + 50, '119.5°', { mid: 1, c: OR, b: 1, fs: 11 });
    s += tx(X, 40, 'SO₂: bent, S is sp²', { mid: 1, b: 1, c: NAVY, fs: 13 }) + tx(X, 198, 'one pπ–pπ and one pπ–dπ', { mid: 1, c: MUT, fs: 11 }) + tx(X, 214, 'bond; one lone pair on S', { mid: 1, c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  /* 11. contact process flow */
  var FIG_CONTACT = (function () {
    var s = frame(620, 330);
    s += box(16, 52, 178, 64, ['(1) Sulphur burner', 'S + O₂ → SO₂', 'or roast iron pyrites']);
    s += box(222, 52, 178, 64, ['(2) Purifiers', 'dust chamber, washing,', 'arsenic removal']);
    s += box(428, 52, 176, 64, ['(3) Drying tower', 'conc. H₂SO₄ removes', 'moisture']);
    s += box(428, 168, 176, 72, ['(4) Converter', 'V₂O₅ catalyst', '720 K, 2 bar', '2SO₂ + O₂ ⇌ 2SO₃'], { c: OR, fill: '#FFF6EE' });
    s += box(222, 168, 178, 72, ['(5) Absorption tower', 'SO₃ into 98% H₂SO₄', 'H₂SO₄ + SO₃ → H₂S₂O₇', '(oleum)']);
    s += box(16, 168, 178, 72, ['(6) Dilution', 'H₂S₂O₇ + H₂O → 2H₂SO₄', '96–98% acid']);
    s += arr(194, 84, 220, 84) + arr(400, 84, 426, 84) + arr(516, 116, 516, 166) + arr(428, 204, 402, 204) + arr(222, 204, 196, 204);
    s += tx(310, 30, 'Contact process for sulphuric acid', { mid: 1, b: 1, c: NAVY, fs: 13 });
    s += tx(310, 270, 'SO₃ is not dissolved straight in water: it forms a mist of acid that is hard to condense.', { mid: 1, c: MUT, fs: 11 });
    s += tx(310, 288, 'Step (4) is exothermic (ΔH = −196.6 kJ for 2 mol SO₃) and has fewer moles of gas on the right,', { mid: 1, c: MUT, fs: 11 });
    s += tx(310, 304, 'so a low, optimum temperature and a slight excess of air favour SO₃.', { mid: 1, c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  /* 12. oxoacids of sulphur: structures */
  var FIG_SOXO = (function () {
    var s = frame(620, 330);
    function sc(x, y, L, R) { return dbl(x, y, x, y - 40) + dbl(x, y, x, y + 40) + bd(x, y, x - 42, y) + bd(x, y, x + 42, y) + at(x, y - 40, 'O') + at(x, y + 40, 'O') + (L ? at(x - 42, y, L) : '') + (R ? at(x + 42, y, R) : '') + at(x, y, 'S', NAVY, 15); }
    s += sc(110, 84, 'HO', 'OH') + tx(110, 150, 'H₂SO₄ sulphuric acid', { mid: 1, b: 1, c: NAVY }) + tx(110, 165, 'tetrahedral S, +6, dibasic', { mid: 1, c: MUT, fs: 11 });
    s += sc(350, 84, 'HO', null) + sc(434, 84, null, 'OH') + at(392, 84, 'O') + tx(392, 150, 'H₂S₂O₇ pyrosulphuric acid (oleum)', { mid: 1, b: 1, c: NAVY }) + tx(392, 165, 'S–O–S bridge, each S +6', { mid: 1, c: MUT, fs: 11 });
    s += sc(110, 244, 'HO', null) + bd(152, 244, 186, 244) + at(152, 244, 'O') + at(190, 244, 'OH') + tx(130, 308, 'H₂SO₅ peroxomonosulphuric', { mid: 1, b: 1, c: NAVY }) + tx(130, 322, '(Caro’s acid): one O–O link', { mid: 1, c: MUT, fs: 11 });
    s += sc(350, 244, 'HO', null) + sc(476, 244, null, 'OH') + at(392, 244, 'O') + at(434, 244, 'O') + bd(398, 244, 428, 244) + tx(413, 308, 'H₂S₂O₈ peroxodisulphuric (Marshall’s acid)', { mid: 1, b: 1, c: NAVY }) + tx(413, 322, 'S–O–O–S peroxo bridge, each S +6', { mid: 1, c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  /* 13. interhalogen shapes (VSEPR) */
  var FIG_INTER = (function () {
    var s = frame(640, 260), y = 118;
    /* ClF: linear */
    s += bd(55, y, 110, y) + at(55, y, 'Cl', NAVY, 14) + at(110, y, 'F', GRN) + lp(55, y, 180, 20) + lp(55, y, -90, 20) + lp(55, y, 90, 20);
    s += tx(82, 32, 'AX: ClF', { mid: 1, b: 1, c: NAVY, fs: 13 }) + tx(82, 212, 'linear', { mid: 1, b: 1, c: OR, fs: 12 }) + tx(82, 228, 'sp³, 3 lone pairs', { mid: 1, c: MUT, fs: 11 });
    /* ClF₃: T-shaped */
    var x = 228;
    s += bd(x, y, x, y - 56) + bd(x, y, x, y + 56) + bd(x, y, x + 60, y);
    s += at(x, y, 'Cl', NAVY, 14) + at(x, y - 56, 'F', GRN) + at(x, y + 56, 'F', GRN) + at(x + 60, y, 'F', GRN) + lp(x, y, 150, 22) + lp(x, y, 210, 22);
    s += tx(x + 6, 32, 'AX₃: ClF₃', { mid: 1, b: 1, c: NAVY, fs: 13 }) + tx(x + 6, 212, 'T-shaped', { mid: 1, b: 1, c: OR, fs: 12 }) + tx(x + 6, 228, 'sp³d, 2 lone pairs', { mid: 1, c: MUT, fs: 11 }) + tx(x + 6, 243, '(equatorial)', { mid: 1, c: MUT, fs: 11 });
    /* BrF₅: square pyramidal */
    x = 380;
    s += bd(x, y - 6, x - 32, y + 40) + bd(x, y - 6, x + 50, y + 22) + bd(x, y - 6, x + 32, y - 30, 1) + bd(x, y - 6, x - 50, y + 4) + bd(x, y - 6, x, y - 64);
    s += at(x, y - 6, 'Br', NAVY, 14) + at(x, y - 64, 'F', GRN) + at(x - 50, y + 4, 'F', GRN) + at(x + 50, y + 22, 'F', GRN) + at(x + 32, y - 30, 'F', GRN) + at(x - 32, y + 40, 'F', GRN) + lp(x, y - 6, 90, 26);
    s += tx(x, 32, 'AX₅: BrF₅', { mid: 1, b: 1, c: NAVY, fs: 13 }) + tx(x, 212, 'square pyramidal', { mid: 1, b: 1, c: OR, fs: 12 }) + tx(x, 228, 'sp³d², 1 lone pair', { mid: 1, c: MUT, fs: 11 });
    /* IF₇: pentagonal bipyramidal */
    x = 548;
    s += bd(x, y, x, y - 60) + bd(x, y, x, y + 60);
    var E = [];
    for (var k = 0; k < 5; k++) { var a = (108 + k * 72) * Math.PI / 180; E.push([x + 62 * Math.cos(a), y + 24 * Math.sin(a)]); }
    E.forEach(function (p) { s += bd(x, y, p[0], p[1], p[1] < y - 1); });
    s += at(x, y, 'I', NAVY, 14) + at(x, y - 60, 'F', GRN) + at(x, y + 60, 'F', GRN);
    E.forEach(function (p) { s += at(p[0], p[1], 'F', GRN, 12); });
    s += tx(x, 32, 'AX₇: IF₇', { mid: 1, b: 1, c: NAVY, fs: 13 }) + tx(x, 212, 'pentagonal', { mid: 1, b: 1, c: OR, fs: 12 }) + tx(x, 228, 'bipyramidal, sp³d³', { mid: 1, b: 1, c: OR, fs: 12 }) + tx(x, 243, 'no lone pair', { mid: 1, c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  /* 14. oxoacids of chlorine */
  var FIG_HOXO = (function () {
    var s = frame(640, 230), y = 110;
    function hoc(x) { return bd(x, y, x + 38, y) + bd(x + 38, y, x + 80, y) + at(x, y, 'H') + at(x + 38, y, 'O'); }
    var x = 20; s += hoc(x) + at(x + 80, y, 'Cl', GRN, 14) + lp(x + 80, y, -90, 19) + lp(x + 80, y, 90, 19) + lp(x + 80, y, 0, 19);
    s += tx(70, 40, 'HOCl hypochlorous', { mid: 1, b: 1, c: NAVY }) + tx(70, 180, 'Cl: +1, 3 lone pairs', { mid: 1, c: MUT, fs: 11 });
    x = 175; s += hoc(x) + dbl(x + 80, y, x + 118, y) + at(x + 118, y, 'O') + at(x + 80, y, 'Cl', GRN, 14) + lp(x + 80, y, -90, 19) + lp(x + 80, y, 90, 19);
    s += tx(x + 60, 40, 'HClO₂ chlorous', { mid: 1, b: 1, c: NAVY }) + tx(x + 60, 180, 'Cl: +3, 2 lone pairs', { mid: 1, c: MUT, fs: 11 });
    x = 345; s += hoc(x) + dbl(x + 80, y, x + 118, y) + dbl(x + 80, y, x + 80, y - 42) + at(x + 118, y, 'O') + at(x + 80, y - 42, 'O') + at(x + 80, y, 'Cl', GRN, 14) + lp(x + 80, y, 90, 19);
    s += tx(x + 60, 40, 'HClO₃ chloric', { mid: 1, b: 1, c: NAVY }) + tx(x + 60, 180, 'Cl: +5, 1 lone pair', { mid: 1, c: MUT, fs: 11 });
    x = 500; s += hoc(x) + dbl(x + 80, y, x + 118, y) + dbl(x + 80, y, x + 80, y - 42) + dbl(x + 80, y, x + 80, y + 42) + at(x + 118, y, 'O') + at(x + 80, y - 42, 'O') + at(x + 80, y + 42, 'O') + at(x + 80, y, 'Cl', GRN, 14);
    s += tx(x + 64, 40, 'HClO₄ perchloric', { mid: 1, b: 1, c: NAVY }) + tx(x + 64, 180, 'Cl: +7, no lone pair', { mid: 1, c: MUT, fs: 11 });
    s += tx(320, 206, 'Acid strength: HOCl &lt; HClO₂ &lt; HClO₃ &lt; HClO₄   ·   oxidising power: the reverse order', { mid: 1, b: 1, c: DEEP, fs: 11 });
    s += tx(320, 221, 'In every acid Cl is sp³ (four electron pairs counting lone pairs); the acidic H is on O.', { mid: 1, c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  /* 15. xenon fluorides */
  var FIG_XE = (function () {
    var s = frame(640, 260), y = 122;
    var x = 100;
    s += bd(x - 58, y, x + 58, y) + at(x, y, 'Xe', NAVY, 14) + at(x - 58, y, 'F', GRN) + at(x + 58, y, 'F', GRN) + lp(x, y, -90, 22) + lp(x, y, 40, 23) + lp(x, y, 140, 23);
    s += tx(x, 34, 'XeF₂', { mid: 1, b: 1, c: NAVY, fs: 14 }) + tx(x, 212, 'linear, sp³d', { mid: 1, b: 1, c: OR, fs: 12 }) + tx(x, 228, '3 lone pairs (equatorial)', { mid: 1, c: MUT, fs: 11 });
    x = 320;
    s += bd(x, y, x - 32, y - 26, 1) + bd(x, y, x + 32, y - 26, 1) + bd(x, y, x - 46, y + 22) + bd(x, y, x + 46, y + 22);
    s += ln(x - 46, y + 22, x + 46, y + 22, HAIR, 1.2, '3 3') + ln(x - 32, y - 26, x + 32, y - 26, HAIR, 1.2, '3 3') + ln(x - 32, y - 26, x - 46, y + 22, HAIR, 1.2, '3 3') + ln(x + 32, y - 26, x + 46, y + 22, HAIR, 1.2, '3 3');
    s += at(x, y, 'Xe', NAVY, 14) + at(x - 32, y - 26, 'F', GRN) + at(x + 32, y - 26, 'F', GRN) + at(x - 46, y + 22, 'F', GRN) + at(x + 46, y + 22, 'F', GRN) + lp(x, y, -90, 34) + lp(x, y, 90, 30);
    s += tx(x, 34, 'XeF₄', { mid: 1, b: 1, c: NAVY, fs: 14 }) + tx(x, 212, 'square planar, sp³d²', { mid: 1, b: 1, c: OR, fs: 12 }) + tx(x, 228, '2 lone pairs, above and below', { mid: 1, c: MUT, fs: 11 });
    x = 530;
    s += bd(x, y, x, y - 62) + bd(x, y, x, y + 62) + bd(x, y, x - 32, y - 18, 1) + bd(x, y, x + 32, y - 18, 1) + bd(x, y, x - 48, y + 18) + bd(x, y, x + 48, y + 18);
    s += at(x, y, 'Xe', NAVY, 14) + at(x, y - 62, 'F', GRN) + at(x, y + 62, 'F', GRN) + at(x - 32, y - 18, 'F', GRN) + at(x + 32, y - 18, 'F', GRN) + at(x - 48, y + 18, 'F', GRN) + at(x + 48, y + 18, 'F', GRN) + lp(x, y, 45, 34);
    s += tx(x, 34, 'XeF₆', { mid: 1, b: 1, c: NAVY, fs: 14 }) + tx(x, 212, 'distorted octahedral, sp³d³', { mid: 1, b: 1, c: OR, fs: 12 }) + tx(x, 228, '1 lone pair pushes the F atoms', { mid: 1, c: MUT, fs: 11 }) + tx(x, 243, 'out of a regular octahedron', { mid: 1, c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  /* 16. XeO₃ and XeOF₄ */
  var FIG_XEO = (function () {
    var s = frame(500, 240), x = 120, y = 92;
    s += dbl(x, y, x - 55, y + 66) + dbl(x, y, x + 55, y + 66) + dbl(x, y, x + 12, y + 92);
    s += at(x, y, 'Xe', NAVY, 14) + at(x - 55, y + 66, 'O') + at(x + 55, y + 66, 'O') + at(x + 12, y + 92, 'O') + lp(x, y, -90, 22);
    s += tx(x, 30, 'XeO₃: pyramidal, sp³', { mid: 1, b: 1, c: NAVY, fs: 13 }) + tx(x, 226, 'one lone pair; explosive solid', { mid: 1, c: MUT, fs: 11 });
    x = 370; y = 120;
    s += dbl(x, y - 6, x, y - 64) + bd(x, y - 6, x - 32, y + 40) + bd(x, y - 6, x + 50, y + 22) + bd(x, y - 6, x + 32, y - 30, 1) + bd(x, y - 6, x - 50, y + 4);
    s += at(x, y - 6, 'Xe', NAVY, 14) + at(x, y - 64, 'O') + at(x - 50, y + 4, 'F', GRN) + at(x + 50, y + 22, 'F', GRN) + at(x + 32, y - 30, 'F', GRN) + at(x - 32, y + 40, 'F', GRN) + lp(x, y - 6, 90, 26);
    s += tx(x, 30, 'XeOF₄: square pyramidal, sp³d²', { mid: 1, b: 1, c: NAVY, fs: 13 }) + tx(x, 226, 'O at the apex, one lone pair below', { mid: 1, c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  window.TC12 = {
    id: 'u3', name: 'Class 12 Chemistry (TN)',
    lead: 'Unit 3 finishes the p-block: group 15 (nitrogen family), group 16 (oxygen family), group 17 (halogens) and group 18 (noble gases). It is a descriptive unit, so marks come from three things: <b>reactions written correctly and balanced, with conditions</b>; <b>industrial processes</b> (Haber, Ostwald, contact, manufacture of chlorine) told step by step; and <b>structures</b> (P₄, the oxoacids of phosphorus, sulphur and chlorine, interhalogens and xenon fluorides) drawn with the right shape and hybridisation. Learn each element and compound in the same order every time: preparation, properties, reactions, structure, uses. The balancing lab, the shape sorter and the calculator let you practise all three.',
    path: [
      ['Group trends first', 'Read the trends of groups 15 to 18 (oxidation states, inert pair effect, hydrides, anomalous first member) and the radius chart. These give most of the “give reason” questions.'],
      ['Nitrogen, ammonia and nitric acid', 'Learn the Haber and Ostwald processes with their conditions and figures, then the reactions of NH₃ and HNO₃. Balance them in the equation balancing lab until you can do it without help.'],
      ['Phosphorus and its compounds', 'Allotropes, phosphine (with the Holmes signal), PCl₃ and PCl₅ (hydrolysis and structures) and the five oxoacids with structures and basicity. Use the basicity sorter.'],
      ['Oxygen, ozone and sulphur', 'Preparation of O₂ and O₃, the structure of ozone, the allotropes of sulphur, SO₂ and its bleaching, and the contact process. Put the contact process in order in the lab.'],
      ['Halogens', 'Chlorine (preparation, manufacture, bleaching), HCl and aqua regia, hydrogen halide trends, interhalogens with VSEPR shapes, oxides and oxoacids. Sort shapes in the shape lab.'],
      ['Noble gases and xenon', 'Occurrence, properties and uses, then xenon fluorides: preparation, hydrolysis and shapes. Draw XeF₂, XeF₄ and XeF₆ from memory.'],
      ['Practise and revise', 'Work the calculator once per process, answer every practice question on paper (especially the 5-mark ones), then the memory cards.']
    ],
    cold: [
      ['Haber process', 'N₂ + 3H₂ ⇌ 2NH₃, ΔH = −92.4 kJ. Iron catalyst with K₂O and Al₂O₃ as promoters, 750 K, 200 atm.'],
      ['Ostwald process', '4NH₃ + 5O₂ → 4NO + 6H₂O over Pt gauze (about 1275 K); 2NO + O₂ → 2NO₂; 3NO₂ + H₂O → 2HNO₃ + NO.'],
      ['Contact process', '2SO₂ + O₂ ⇌ 2SO₃ over V₂O₅ at 720 K and 2 bar; SO₃ absorbed in 98% H₂SO₄ gives oleum H₂S₂O₇, diluted to H₂SO₄.'],
      ['Basicity of P oxoacids', 'Count P–OH groups: H₃PO₂ monobasic, H₃PO₃ dibasic, H₃PO₄ tribasic, H₄P₂O₆ and H₄P₂O₇ tetrabasic. P–H bonds make an acid a reducing agent.'],
      ['Interhalogen shapes', 'AX linear (sp³), AX₃ T-shaped (sp³d), AX₅ square pyramidal (sp³d²), AX₇ pentagonal bipyramidal (sp³d³). The larger halogen is central.'],
      ['Xenon fluorides', 'XeF₂ linear (sp³d, 3 lone pairs), XeF₄ square planar (sp³d², 2 lone pairs), XeF₆ distorted octahedral (sp³d³, 1 lone pair). XeF₆ + 3H₂O → XeO₃ + 6HF.']
    ],
    topics: [
      {
        id: 'g15', icon: '📊', name: 'Group 15: occurrence, properties and trends', sec: '3.1, 3.1.1 and 3.1.2 (with the group trends of the p-block)',
        idea: '<p>Group 15 holds <b>nitrogen, phosphorus, arsenic, antimony and bismuth</b>, with the valence shell configuration <b>ns² np³</b>: a half-filled p subshell, which is extra stable. The group runs from non-metals (N, P) through metalloids (As, Sb) to a metal (Bi).</p><p><b>Occurrence.</b> Nitrogen is about 78% of the atmosphere (as N₂) and occurs in the crust as sodium nitrate (Chile saltpetre) and potassium nitrate (Indian saltpetre). Phosphorus occurs as phosphate minerals of the apatite family: fluoroapatite, chloroapatite and hydroxyapatite.</p><p><b>Physical trends.</b> Nitrogen is a gas at room temperature; the others are solids. Atomic radius rises down the group (1.55 Å for N to 2.07 Å for Bi in the textbook’s table), with the biggest jump from N to P. Ionisation enthalpy and electronegativity fall down the group, so metallic character rises.</p><p><b>Oxidation states.</b> The common states are −3, +3 and +5. Going down, the +5 state becomes less stable and +3 more stable because the ns² pair is held back from bonding: the <b>inert pair effect</b>. So Bi(V) compounds are strong oxidising agents (they readily fall to Bi(III)), while P(V) is the stable state for phosphorus.</p><p><b>Hydrides MH₃</b> are all pyramidal; down the group bond angle, basicity and thermal stability fall while reducing power rises.</p><p><b>Anomalous nitrogen.</b> Nitrogen differs from the rest because of its small size, high electronegativity and lack of d orbitals. It forms pπ–pπ multiple bonds (N≡N, N=O), so it exists as a diatomic gas, while phosphorus, too large for good pπ–pπ overlap, forms P–P single bonds and exists as P₄. Nitrogen’s covalency cannot exceed 4 (no d orbitals), so NCl₅ does not exist while PCl₅ does.</p>',
        fig: FIG_RAD, cap: 'Atomic radii from Tables 3.1 to 3.3 of the textbook. Each group generally grows down the column (the tabulated Po value is an exception); the big step is between period 2 and period 3, one reason the first member of each group behaves differently.',
        f: [
          ['Valence configuration', 'ns² np³ (half-filled p subshell); N: [He] 2s² 2p³, P: [Ne] 3s² 3p³'],
          ['Oxidation states', '−3, +3, +5 (nitrogen shows every state from −3 to +5 in its compounds)'],
          ['Inert pair effect', 'Reluctance of the ns² electrons to take part in bonding in heavier elements; makes +3 more stable than +5 for Bi'],
          ['Metallic character', 'N, P non-metals; As, Sb metalloids; Bi metal'],
          ['Hydride trends', 'Bond angle, basicity and thermal stability: NH₃ > PH₃ > AsH₃ > SbH₃ > BiH₃; reducing power: the reverse order'],
          ['N≡N bond enthalpy', '946 kJ mol⁻¹: very strong, so N₂ is unreactive at room temperature'],
          ['Maximum covalency', 'N: 4 (no d orbitals); P and below: 5 or 6, using d orbitals (PCl₅, [PCl₆]⁻)']
        ],
        ex: [
          ['Why does nitrogen exist as a diatomic gas, N₂, while phosphorus exists as P₄?', 'Nitrogen is small, so its 2p orbitals overlap sideways well and it forms a strong triple bond (one σ and two pπ–pπ bonds) with a second N atom; the N₂ molecule is complete and only weak van der Waals forces act between molecules: a gas.<br>Phosphorus is larger; sideways 3p–3p overlap is poor, so P≡P is less stable than three P–P single bonds. Each P forms three single bonds to three other P atoms, giving the P₄ tetrahedron, a heavier molecule that is a solid.'],
          ['Arrange NH₃, PH₃, AsH₃ and BiH₃ in order of (i) basic strength and (ii) reducing power. Give a reason.', '(i) Basic strength: NH₃ > PH₃ > AsH₃ > BiH₃. Down the group the central atom grows, its lone pair is spread over a larger volume and is less available to an acid.<br>(ii) Reducing power: BiH₃ > AsH₃ > PH₃ > NH₃. The M–H bond gets weaker down the group, so the hydride gives up hydrogen (and electrons) more easily.']
        ],
        rules: [['Down a p-block group, the lower oxidation state (group oxidation state minus 2) becomes more stable.', 'This is the inert pair effect; it is strongest for the sixth-period elements (Bi, Po, Tl, Pb).'], ['The first member of each group (N, O, F) is anomalous.', 'Small size, high electronegativity, no d orbitals: multiple bonds, hydrogen bonding, maximum covalency 4.']],
        hooks: [['“No d, no five”', 'Nitrogen has no d orbitals, so no NCl₅ and no NF₅; phosphorus has them, so PCl₅ exists.'], ['Hydrides: basic at the top, reducing at the bottom', 'NH₃ is the best base; BiH₃ is the best reducing agent.']],
        mist: ['Writing that nitrogen forms NCl₅ “like phosphorus”: nitrogen’s covalency is limited to 4.', 'Saying the inert pair effect makes +5 more stable down the group; it is the other way round: +3 becomes more stable.', 'Giving the bond angle of PH₃ as 107°: that is NH₃; PH₃ is about 93.5°, because P uses almost pure p orbitals.'],
        board: 'Part I asks the inert pair effect, oxidation states and hydride orders as one-mark questions; Part II asks “What is inert pair effect?” and “Why is nitrogen anomalous?” (2 marks); the anomalous behaviour of nitrogen can be a 3-mark list.',
        ask: ['1 mark: which hydride of group 15 is the strongest base?', '2 marks: what is inert pair effect?', '2 marks: why does nitrogen show anomalous behaviour?', '3 marks: write three points of difference between nitrogen and the rest of group 15']
      },
      {
        id: 'nitrogen', icon: '🌬️', name: 'Nitrogen and ammonia', sec: '3.1.3 and 3.1.4',
        idea: '<p><b>Nitrogen.</b> Industrially, nitrogen is separated from <b>liquid air by fractional distillation</b> (N₂ boils at 77 K, O₂ at 90 K, so N₂ distils first). Very pure nitrogen is made by heating sodium azide (about 575 K). Ammonia oxidised by bromine water also gives nitrogen.</p><p>Nitrogen is <b>fairly inert</b> because the N≡N bond enthalpy (946 kJ mol⁻¹) is very high. At room temperature it reacts only with lithium; it combines with Mg, Ca, B and Al only when heated strongly, forming nitrides, and with oxygen only at very high temperature (electric arc) to give nitric oxide in low yield. Uses: making NH₃ and HNO₃; liquid nitrogen as a refrigerant; an inert atmosphere in industry.</p><p><b>Ammonia.</b> It is made in the laboratory by heating an ammonium salt with a base (NH₄Cl with CaO or slaked lime), by hydrolysis of urea, or of metal nitrides. Industrially it is made by the <b>Haber process</b>. Ammonia is a colourless gas with a pungent smell, lighter than air, very soluble in water (hydrogen bonding with water); its solution is weakly basic.</p><p><b>Reactions.</b> Ammonia is a base (with acids it forms ammonium salts: white fumes with HCl), a reducing agent (reduces heated CuO or PbO to the metal; reacts with chlorine), a ligand (deep blue [Cu(NH₃)₄]²⁺ with Cu²⁺ ions), and with reactive metals it forms amides and nitrides.</p><p><b>Structure.</b> N is sp³ hybridised with one lone pair: a <b>pyramidal</b> molecule, H–N–H angle 107° (less than 109.5° because the lone pair repels the bond pairs more strongly), N–H 101.6 pm.</p>',
        fig: FIG_HABER, cap: 'Haber process: purified N₂ and H₂ (1 : 3) are compressed to 200 atm and passed over iron with K₂O and Al₂O₃ at 750 K; NH₃ is liquefied out and the unreacted gases go round again.',
        figs: [{ svg: FIG_NH3, cap: 'NH₃ and PH₃ are both pyramidal with one lone pair. The angle in PH₃ (93.5°) is close to 90° because P uses nearly pure p orbitals for bonding.' }],
        f: [
          ['Industrial N₂', 'Fractional distillation of liquid air'],
          ['Pure N₂', '2NaN₃ → 2Na + 3N₂ (heat, about 575 K)'],
          ['Why N₂ is inert', 'N≡N bond enthalpy 946 kJ mol⁻¹; short bond, non-polar molecule'],
          ['Haber conditions', 'Fe catalyst, K₂O and Al₂O₃ promoters, 750 K, 200 atm; N₂ : H₂ = 1 : 3'],
          ['Self-ionisation of liquid NH₃', '2NH₃ ⇌ NH₄⁺ + NH₂⁻ (like 2H₂O ⇌ H₃O⁺ + OH⁻)'],
          ['Shape of NH₃', 'sp³, pyramidal, H–N–H 107°, one lone pair'],
          ['Test for NH₃', 'Pungent smell; turns moist red litmus blue; dense white fumes of NH₄Cl with HCl; deep blue solution with CuSO₄']
        ],
        rx: [
          ['8NH₃ + 3Br₂ → 6NH₄Br + N₂', 'Ammonia oxidised by bromine water: a way to make N₂'],
          ['N₂ + O₂ ⇌ 2NO', 'Electric arc (very high temperature); the yield is low'],
          ['NH₂CONH₂ + H₂O → 2NH₃ + CO₂', 'Hydrolysis of urea'],
          ['2NH₄Cl + CaO → CaCl₂ + 2NH₃ + H₂O', 'Laboratory preparation: ammonium salt heated with a base'],
          ['N₂ + 3H₂ ⇌ 2NH₃  (ΔH = −92.4 kJ)', 'Haber process: Fe (K₂O, Al₂O₃), 750 K, 200 atm'],
          ['3CuO + 2NH₃ → 3Cu + N₂ + 3H₂O', 'Reducing action on a heated metal oxide (PbO reacts the same way)'],
          ['8NH₃ + 3Cl₂ → 6NH₄Cl + N₂', 'Ammonia in excess'],
          ['NH₃ + 3Cl₂ → NCl₃ + 3HCl', 'Chlorine in excess: explosive nitrogen trichloride'],
          ['2Na + 2NH₃ → 2NaNH₂ + H₂ ;  3Mg + 2NH₃ → Mg₃N₂ + 3H₂', 'Amide and nitride formation with reactive metals'],
          ['Cu²⁺ + 4NH₃ → [Cu(NH₃)₄]²⁺', 'Deep blue tetraamminecopper(II) ion: NH₃ as a ligand']
        ],
        der: [
          {
            kind: 'Process', h: 'Manufacture of ammonia by the Haber process',
            steps: [
              'Raw materials: nitrogen (from liquid air) and hydrogen, mixed in the ratio 1 : 3 by volume and purified (catalyst poisons such as CO and H₂S are removed).',
              'The mixture is compressed to about <b>200 atm</b> and passed over finely divided <b>iron</b> containing small amounts of <b>K₂O and Al₂O₃</b> (promoters that raise the activity of the catalyst) at about <b>750 K</b>: N₂ + 3H₂ ⇌ 2NH₃, ΔH = −92.4 kJ.',
              'Conditions follow Le Chatelier’s principle: the forward reaction lowers the number of gas molecules (4 volumes → 2), so <b>high pressure</b> favours ammonia; it is exothermic, so a low temperature gives more ammonia but too slowly, and an <b>optimum temperature</b> with a catalyst is used.',
              'The hot gases are cooled; ammonia liquefies and is removed. The unreacted nitrogen and hydrogen are recycled to the converter.'
            ],
            res: 'N₂ + 3H₂ ⇌ 2NH₃ over Fe (K₂O, Al₂O₃) at 750 K and 200 atm; NH₃ is removed by liquefaction and the rest recycled.'
          }
        ],
        ex: [
          ['56 kg of nitrogen is fed to a Haber converter with excess hydrogen and 25% of it is converted to ammonia. What mass of ammonia is formed?', 'N₂ + 3H₂ → 2NH₃: 1 mol N₂ gives 2 mol NH₃.<br>Moles of N₂ = 56 000 g ÷ 28 g mol⁻¹ = 2000 mol.<br>NH₃ formed if all reacted = 4000 mol; 25% of that = 1000 mol.<br>Mass = 1000 × 17 g = 17 000 g = <b>17 kg</b>.'],
          ['What happens when ammonia reacts with chlorine (i) in excess ammonia (ii) in excess chlorine?', '(i) 8NH₃ + 3Cl₂ → 6NH₄Cl + N₂: chlorine oxidises ammonia to nitrogen, and the HCl formed combines with more ammonia as white fumes of NH₄Cl.<br>(ii) NH₃ + 3Cl₂ → NCl₃ + 3HCl: hydrogen is replaced and explosive nitrogen trichloride forms.']
        ],
        rules: [['In the Haber process high pressure always helps; temperature is a compromise.', 'Low temperature favours yield (exothermic) but slows the rate; 750 K with a catalyst gives an acceptable yield quickly.'], ['Excess ammonia with Cl₂ gives N₂ + NH₄Cl; excess Cl₂ gives NCl₃.', 'Read the question for which reagent is in excess.']],
        hooks: [['“Iron, two hundred, seven-fifty”', 'Fe catalyst, 200 atm, 750 K: the Haber numbers.'], ['Li is the lonely one', 'Lithium is the only metal that reacts with nitrogen at room temperature (diagonal relationship with Mg).']],
        mist: ['Calling K₂O and Al₂O₃ the catalyst: iron is the catalyst; K₂O and Al₂O₃ are promoters.', 'Writing the Haber equation with an arrow →: it is reversible, use ⇌, and say it is exothermic.', 'Writing N₂ + O₂ → N₂O for the arc reaction: nitrogen and oxygen give nitric oxide, NO.'],
        board: 'The Haber process (equation, conditions, Le Chatelier reasoning) is a favourite 3-mark answer; reactions of ammonia (with CuSO₄, Cl₂, CuO, Na) appear in “complete the reaction” questions; the shape of NH₃ is a one-mark item.',
        ask: ['1 mark: catalyst and promoters in the Haber process', '2 marks: why is nitrogen inert at room temperature?', '3 marks: manufacture of ammonia by the Haber process', '3 marks: what happens when NH₃ reacts with (i) CuSO₄ (ii) excess Cl₂ (iii) heated CuO?'],
        lab: 'pcalc'
      },
      {
        id: 'nitric', icon: '🧪', name: 'Nitric acid and the oxides and oxoacids of nitrogen', sec: '3.1.5 and 3.1.6',
        idea: '<p><b>Laboratory preparation.</b> Potassium or sodium nitrate is heated with concentrated sulphuric acid in a glass retort, at as low a temperature as possible because nitric acid decomposes on strong heating; the acid distils over. <b>Manufacture: the Ostwald process</b> oxidises ammonia catalytically (see the figure).</p><p><b>Properties.</b> Pure nitric acid is a colourless, fuming liquid that turns yellow on standing (light decomposes it to NO₂). It forms a constant-boiling mixture with water (about 68% acid, boiling at 120.5 °C). It is a strong monobasic acid, a powerful <b>oxidising agent</b> and a <b>nitrating agent</b> (with conc. H₂SO₄ it gives the nitronium ion, NO₂⁺, which nitrates benzene).</p><p><b>Action on metals.</b> Almost every metal except gold, platinum and a few other noble metals is attacked. Hydrogen is <b>not</b> given off (except as a trace with Mg and Mn and very dilute acid) because nitric acid oxidises it. The product depends on the concentration of the acid and the activity of the metal: concentrated acid usually gives NO₂, dilute acid gives NO, and with active metals (Mg, Zn) dilute acid gives N₂O and very dilute acid gives NH₄NO₃. The textbook explains this in three steps (see below). Al, Fe, Co, Ni and Cr are rendered <b>passive</b> by concentrated nitric acid: a thin protective oxide layer forms and stops further attack.</p><p><b>Non-metals</b> (C, S, P, I₂) are oxidised to their oxoacids or oxides. <b>Structure:</b> HNO₃ is planar; N is sp², bonded to OH, with two N–O bonds that share a double bond by resonance.</p><p><b>Oxides of nitrogen</b> show oxidation states +1 to +5: N₂O and NO are neutral, the rest acidic. NO and NO₂ have an odd number of electrons and are paramagnetic; brown NO₂ dimerises to colourless N₂O₄. <b>Oxoacids</b> include hyponitrous acid H₂N₂O₂ (+1), nitrous acid HNO₂ (+3), pernitrous acid HOONO (+3), nitric acid HNO₃ (+5) and pernitric acid HNO₄ (+5).</p>',
        fig: FIG_OST, cap: 'Ostwald process: ammonia and air over platinum gauze give NO; NO meets more air to give NO₂; NO₂ is absorbed in water to give nitric acid, and the NO formed in the last step is recycled.',
        figs: [{ svg: FIG_HNO3, cap: 'Nitric acid is planar. The two resonance forms show why its two terminal N–O bonds are equal in length.' }],
        f: [
          ['Lab preparation', 'KNO₃ + H₂SO₄ → KHSO₄ + HNO₃ (conc. H₂SO₄, gentle heat, glass retort)'],
          ['Ostwald process', 'Pt gauze, about 1275 K, NH₃ : air = 1 : 10; then NO → NO₂ → HNO₃'],
          ['Constant-boiling mixture', 'About 68% HNO₃, boils at 120.5 °C; made 98% by distilling with conc. H₂SO₄'],
          ['Passivity', 'Al, Fe, Co, Ni, Cr do not dissolve in conc. HNO₃: a thin oxide layer protects them'],
          ['Aqua regia', '3 parts conc. HCl + 1 part conc. HNO₃ by volume; dissolves Au and Pt'],
          ['Oxides of N', 'N₂O (+1), NO (+2), N₂O₃ (+3), NO₂ and N₂O₄ (+4), N₂O₅ (+5)'],
          ['Colours', 'N₂O, NO colourless gases; N₂O₃ blue solid; NO₂ brown gas; N₂O₄ colourless; N₂O₅ colourless solid']
        ],
        rx: [
          ['KNO₃ + H₂SO₄ → KHSO₄ + HNO₃', 'Laboratory preparation'],
          ['4NH₃ + 5O₂ → 4NO + 6H₂O', 'Ostwald, step 1: Pt gauze, about 1275 K'],
          ['2NO + O₂ → 2NO₂', 'Ostwald, step 2'],
          ['3NO₂ + H₂O → 2HNO₃ + NO', 'Ostwald, step 3: absorption in water'],
          ['4HNO₃ → 4NO₂ + 2H₂O + O₂', 'Decomposition by light or heat: why old acid turns yellow'],
          ['3Cu + 8HNO₃ (dilute) → 3Cu(NO₃)₂ + 2NO + 4H₂O', 'Copper with dilute acid: nitric oxide'],
          ['Cu + 4HNO₃ (conc.) → Cu(NO₃)₂ + 2NO₂ + 2H₂O', 'Copper with concentrated acid: brown NO₂'],
          ['4Zn + 10HNO₃ (dilute) → 4Zn(NO₃)₂ + N₂O + 5H₂O', 'Active metal, dilute acid: nitrous oxide (Mg reacts the same way)'],
          ['4Mg + 10HNO₃ (very dilute) → 4Mg(NO₃)₂ + NH₄NO₃ + 3H₂O', 'Active metal, very dilute acid: N reduced right down to NH₄⁺'],
          ['C + 4HNO₃ → CO₂ + 4NO₂ + 2H₂O', 'Carbon oxidised by conc. acid'],
          ['S + 2HNO₃ → H₂SO₄ + 2NO', 'Sulphur oxidised to sulphuric acid'],
          ['P₄ + 20HNO₃ → 4H₃PO₄ + 20NO₂ + 4H₂O', 'Phosphorus oxidised to phosphoric acid'],
          ['3I₂ + 10HNO₃ → 6HIO₃ + 10NO + 2H₂O', 'Iodine oxidised to iodic acid'],
          ['2Pb(NO₃)₂ → 2PbO + 4NO₂ + O₂', 'Heating lead nitrate (about 673 K) gives NO₂']
        ],
        der: [
          {
            kind: 'Preparation', h: 'Laboratory preparation of nitric acid',
            steps: [
              'Equal amounts of potassium (or sodium) nitrate and concentrated sulphuric acid are placed in a glass retort (rubber or cork stoppers would be attacked by the acid vapour).',
              'The mixture is heated gently, at as low a temperature as possible: KNO₃ + H₂SO₄ → KHSO₄ + HNO₃.',
              'Nitric acid vapour distils and is condensed in a receiver cooled by water.',
              'The distillate is yellowish because some acid decomposes: 4HNO₃ → 4NO₂ + 2H₂O + O₂. Bubbling dry air through the warm acid removes the dissolved NO₂.'
            ],
            res: 'KNO₃ + H₂SO₄ → KHSO₄ + HNO₃ (gentle heat; product distilled)'
          },
          {
            kind: 'Process', h: 'Manufacture of nitric acid by the Ostwald process',
            fig: FIG_OST,
            steps: [
              '<b>Catalytic oxidation of ammonia.</b> Ammonia mixed with about ten times its volume of air is passed over heated <b>platinum gauze</b> at about 1275 K: 4NH₃ + 5O₂ → 4NO + 6H₂O. The reaction is exothermic, so once started it keeps the gauze hot.',
              '<b>Oxidation of NO.</b> The nitric oxide is cooled and mixed with more air in an oxidation chamber: 2NO + O₂ → 2NO₂.',
              '<b>Absorption.</b> NO₂ is passed up an absorption tower in which water trickles down: 3NO₂ + H₂O → 2HNO₃ + NO. The NO formed is sent back to the oxidation chamber.',
              'The dilute acid is concentrated by distillation to the constant-boiling mixture (about 68%), and to about 98% by distilling with concentrated sulphuric acid, which removes water.'
            ],
            res: 'NH₃ → NO → NO₂ → HNO₃: Pt gauze at about 1275 K, then air, then water.'
          },
          {
            h: 'How nitric acid acts on metals (the three steps of the textbook)',
            steps: [
              '<b>Step 1:</b> the metal displaces hydrogen from the acid, forming the metal nitrate and nascent hydrogen, e.g. Cu + 2HNO₃ → Cu(NO₃)₂ + 2[H].',
              '<b>Step 2:</b> nascent hydrogen does not escape; it reduces more nitric acid to an oxide of nitrogen, e.g. 2HNO₃ + 2[H] → 2NO₂ + 2H₂O (concentrated acid), or 2HNO₃ + 6[H] → 2NO + 4H₂O (dilute acid).',
              '<b>Step 3:</b> the products may react further: with active metals and very dilute acid the reduction goes as far as NH₃, which combines with HNO₃ to give NH₄NO₃.',
              'Adding the steps gives the overall equation, e.g. Cu + 4HNO₃ (conc.) → Cu(NO₃)₂ + 2NO₂ + 2H₂O.'
            ],
            res: 'The product (NO₂, NO, N₂O or NH₄NO₃) depends on the concentration of the acid and how active the metal is.'
          }
        ],
        ex: [
          ['Balance the reaction of copper with dilute nitric acid by the oxidation number method.', 'Cu: 0 → +2, loses 2 e⁻. N: +5 (HNO₃) → +2 (NO), gains 3 e⁻.<br>Make the electrons equal: 3Cu (6 e⁻ lost) and 2NO (6 e⁻ gained).<br>3Cu + HNO₃ → 3Cu(NO₃)₂ + 2NO + H₂O. Nitrogen: 6 (in nitrate) + 2 (NO) = 8, so 8HNO₃. Hydrogen: 8 H → 4H₂O.<br>Check O: 24 = 18 + 2 + 4. <b>3Cu + 8HNO₃ → 3Cu(NO₃)₂ + 2NO + 4H₂O</b>.'],
          ['Why does concentrated nitric acid not dissolve iron or aluminium, although dilute acid does?', 'Concentrated nitric acid oxidises the surface of Fe or Al to a very thin, compact layer of oxide. This layer does not dissolve in the acid and cuts the metal off from it, so the reaction stops: the metal is rendered passive. Dilute acid does not form such a layer.']
        ],
        rules: [['The more dilute the acid and the more active the metal, the further nitrogen is reduced.', 'Conc. → NO₂ (+4); dilute → NO (+2); dilute with Mg or Zn → N₂O (+1); very dilute → NH₄NO₃ (−3).'], ['Passivity is a surface effect.', 'A passive metal still dissolves if the oxide film is scratched off; it is not a change in the metal itself.']],
        hooks: [['Ostwald: “Pt, air, water”', 'NH₃ on platinum, NO with air, NO₂ into water.'], ['“Conc. gives brown, dilute gives colourless”', 'Cu with conc. HNO₃: brown NO₂; with dilute HNO₃: colourless NO (which turns brown in air).']],
        mist: ['Writing that a metal gives H₂ with nitric acid like with HCl; nitric acid oxidises the hydrogen.', 'Writing NO as the product of copper and concentrated acid (it is NO₂) or the reverse.', 'Forgetting that the third step of the Ostwald process gives back NO, which is recycled.'],
        board: 'The Ostwald process is a 3- or 5-mark answer (with equations and conditions); “how does nitric acid react with copper/zinc/tin” and passivity are 2- or 3-mark questions; MCQs ask the gas from Cu and conc. HNO₃ and the oxidation states of the oxides.',
        ask: ['1 mark: when copper is heated with conc. HNO₃ it produces ...', '2 marks: what is meant by passivity?', '3 marks: write the reactions of HNO₃ with (i) Cu (ii) Zn (iii) S', '5 marks: manufacture of nitric acid by the Ostwald process'],
        lab: 'pbal'
      },
      {
        id: 'phos', icon: '🔥', name: 'Phosphorus: allotropes, properties and phosphine', sec: '3.1.7, 3.1.8 and 3.1.9',
        idea: '<p><b>White (yellow) phosphorus</b> is made of discrete <b>P₄ tetrahedra</b>. Each P is bonded to three others, with a P–P–P angle of only 60°, so the molecule is strained and very reactive. It is poisonous, has a garlic smell, glows faintly in the dark (slow oxidation), and catches fire in air at room temperature, so it is stored under water. It dissolves in CS₂.</p><p><b>Red phosphorus</b> is made by heating white phosphorus in the absence of air (the textbook gives about 420 °C). The P₄ units join into chains (polymeric), so it is much less reactive: non-poisonous, does not glow, does not catch fire at ordinary temperature and is insoluble in CS₂. <b>Black phosphorus</b>, made by heating white phosphorus under very high pressure, has a layered structure and is the most stable form; scarlet and violet forms are also known.</p><p><b>Properties.</b> Phosphorus burns to P₄O₆ or P₄O₁₀, combines with chlorine, metals and hot alkali, and is oxidised by nitric acid (reactions below). Red phosphorus is used in safety matches.</p><p><b>Phosphine, PH₃.</b> It is prepared from white phosphorus and hot NaOH, from metal phosphides, by heating H₃PO₃, or pure from PH₄I and NaOH. It is a colourless, poisonous gas with a smell of rotten fish, slightly soluble in water and neutral to litmus. It is a weak base (forms PH₄I with HI), a reducing agent (precipitates silver phosphide from AgNO₃) and a Lewis base (adduct with BCl₃). The molecule is pyramidal (H–P–H 93.5°). Pure PH₃ is not spontaneously inflammable; the impurity P₂H₄ makes the crude gas catch fire in air.</p><p><b>Uses of phosphine:</b> smoke screens, and the <b>Holmes signal</b>: a container holding calcium carbide and calcium phosphide is pierced and thrown into the sea; water releases acetylene and phosphine; the phosphine catches fire and lights the acetylene, and the flame and smoke signal to ships.</p>',
        fig: FIG_P4, cap: 'White phosphorus is a P₄ tetrahedron with 60° bond angles (high strain). In red phosphorus one P–P bond of each unit opens and the units link into chains.',
        f: [
          ['White P', 'P₄ tetrahedra, P–P–P 60°; poisonous, glows in the dark, catches fire in air, stored under water, soluble in CS₂'],
          ['Red P', 'Polymeric chains of P₄ units; made by heating white P without air; non-poisonous, stable in air, used in matches'],
          ['Black P', 'Layered, most stable allotrope; made by heating white P under high pressure'],
          ['Phosphine', 'PH₃: pyramidal, 93.5°, rotten-fish smell, weak base, reducing agent'],
          ['Holmes signal', 'CaC₂ + Ca₃P₂ with water gives C₂H₂ and PH₃; the PH₃ ignites and lights the acetylene'],
          ['Disproportionation of P', 'In P₄ + 3NaOH + 3H₂O → 3NaH₂PO₂ + PH₃, P goes from 0 to +1 (NaH₂PO₂) and to −3 (PH₃)']
        ],
        rx: [
          ['P₄ + 3O₂ → P₄O₆ ;  P₄ + 5O₂ → P₄O₁₀', 'Burning in limited and in excess air'],
          ['P₄ + 6Cl₂ → 4PCl₃ ;  P₄ + 10Cl₂ → 4PCl₅', 'With limited and excess chlorine'],
          ['P₄ + 3NaOH + 3H₂O → 3NaH₂PO₂ + PH₃', 'Boiling conc. NaOH, inert atmosphere: phosphine and sodium hypophosphite'],
          ['P₄ + 6Mg → 2Mg₃P₂ ;  P₄ + 12Na → 4Na₃P', 'Phosphides with metals'],
          ['Ca₃P₂ + 6H₂O → 3Ca(OH)₂ + 2PH₃', 'Hydrolysis of calcium phosphide (Holmes signal)'],
          ['CaC₂ + 2H₂O → Ca(OH)₂ + C₂H₂', 'The acetylene of the Holmes signal'],
          ['4H₃PO₃ → 3H₃PO₄ + PH₃', 'Heating phosphorous acid (disproportionation)'],
          ['PH₄I + NaOH → NaI + PH₃ + H₂O', 'Pure phosphine'],
          ['PH₃ + HI → PH₄I', 'Weak base: phosphonium iodide'],
          ['3AgNO₃ + PH₃ → Ag₃P + 3HNO₃', 'Reducing action: black silver phosphide'],
          ['PH₃ + 4Cl₂ → PCl₅ + 3HCl', 'With chlorine']
        ],
        der: [
          {
            kind: 'Preparation', h: 'Laboratory preparation of phosphine',
            steps: [
              'White phosphorus is boiled with concentrated sodium hydroxide in a flask filled with an inert gas (CO₂ or H₂), because phosphine and phosphorus both catch fire in air.',
              'Reaction: P₄ + 3NaOH + 3H₂O → 3NaH₂PO₂ + PH₃. Phosphorus is both oxidised (to +1) and reduced (to −3).',
              'The gas contains P₂H₄, which makes it catch fire on contact with air (bubbles of the gas give smoke rings).',
              'To purify, the gas is passed through a freezing mixture, which condenses P₂H₄; or it is absorbed in HI to form PH₄I, which is then warmed with NaOH: PH₄I + NaOH → NaI + PH₃ + H₂O.'
            ],
            res: 'P₄ + 3NaOH + 3H₂O → 3NaH₂PO₂ + PH₃ (inert atmosphere); purified through PH₄I or a freezing mixture.'
          }
        ],
        ex: [
          ['White phosphorus is more reactive than red phosphorus. Explain.', 'White phosphorus consists of discrete P₄ molecules in which the P–P–P angle is only 60°, much smaller than the angle the bonding orbitals prefer: the molecule is strained and its bonds break easily. Red phosphorus is polymeric (P₄ units linked in chains), with less strain and a large stable network, so it reacts far less readily.'],
          ['Explain the Holmes signal with equations.', 'A pierced container holding calcium carbide and calcium phosphide is thrown into the sea. Water reacts with both: CaC₂ + 2H₂O → Ca(OH)₂ + C₂H₂ and Ca₃P₂ + 6H₂O → 3Ca(OH)₂ + 2PH₃. The phosphine (with its P₂H₄ impurity) catches fire spontaneously in air and lights the acetylene. The bright flame and smoke serve as a signal to approaching ships.']
        ],
        rules: [['Pure phosphine does not catch fire by itself.', 'The crude gas does, because of P₂H₄; that is the property the Holmes signal uses.'], ['Red and white phosphorus give the same products when they burn.', 'They differ in reactivity, not in chemistry: both give P₄O₁₀ in excess air.']],
        hooks: [['White is wild, red is ready', 'White P is reactive and poisonous; red P is the safe one in the matchbox.'], ['Holmes: “carbide lights, phosphide ignites”', 'CaC₂ gives the fuel (C₂H₂), Ca₃P₂ gives the igniter (PH₃).']],
        mist: ['Writing NaH₂PO₃ or Na₃PO₄ as the salt formed with PH₃; it is sodium hypophosphite, NaH₂PO₂.', 'Saying phosphine is basic like ammonia; it is only a very weak base and is neutral to litmus.', 'Leaving out the inert atmosphere when describing the preparation of phosphine.'],
        board: 'Phosphine (preparation with equation, properties, Holmes signal) is a common 3-mark question; the difference between white and red phosphorus is a 2- or 3-mark item; MCQs ask the products of P₄ with NaOH and the structure of P₄.',
        ask: ['1 mark: white phosphorus on reaction with NaOH gives ...', '2 marks: what is the Holmes signal?', '3 marks: give the preparation of phosphine and two of its properties', '3 marks: compare white and red phosphorus']
      },
      {
        id: 'pcl', icon: '⚗️', name: 'Phosphorus trichloride and pentachloride', sec: '3.1.10',
        idea: '<p><b>PCl₃</b> is made by passing a slow stream of dry chlorine over heated white phosphorus (excess phosphorus), or by the action of thionyl chloride on phosphorus. It is a colourless, fuming liquid that is <b>hydrolysed by water</b> to phosphorous acid and HCl. It replaces –OH groups by chlorine, so it is used as a chlorinating agent. The molecule is <b>pyramidal</b> (P is sp³ with one lone pair).</p><p><b>PCl₅</b> is made by the action of excess chlorine on PCl₃ (or on phosphorus). It is a yellowish-white solid. On heating it dissociates: PCl₅ ⇌ PCl₃ + Cl₂. With a little water it gives phosphoryl chloride POCl₃; with excess water, phosphoric acid. It chlorinates metals (Ag, Sn) and replaces –OH in organic compounds, giving POCl₃ and HCl as by-products.</p><p><b>Structure of PCl₅.</b> In the gas and liquid it is <b>trigonal bipyramidal</b> (sp³d): three equatorial P–Cl bonds (202 pm) at 120° and two longer axial bonds (240 pm) at 90° to the equator. The axial bonds suffer more repulsion from the bond pairs around them, which is why they are longer and weaker and why PCl₅ readily loses Cl₂. In the solid it is ionic, [PCl₄]⁺[PCl₆]⁻ (tetrahedral cation, octahedral anion).</p>',
        fig: FIG_PCL, cap: 'PCl₃ is pyramidal (one lone pair on P). PCl₅ is trigonal bipyramidal: two longer axial bonds (240 pm) and three equatorial bonds (202 pm).',
        f: [
          ['Preparation of PCl₃', 'P₄ + 6Cl₂ → 4PCl₃ (slow stream of dry Cl₂, excess P); or P₄ + 8SOCl₂ → 4PCl₃ + 4SO₂ + 2S₂Cl₂'],
          ['Hydrolysis of PCl₃', 'PCl₃ + 3H₂O → H₃PO₃ + 3HCl'],
          ['Preparation of PCl₅', 'PCl₃ + Cl₂ → PCl₅ (excess chlorine)'],
          ['Hydrolysis of PCl₅', 'Partial: PCl₅ + H₂O → POCl₃ + 2HCl. Complete: PCl₅ + 4H₂O → H₃PO₄ + 5HCl'],
          ['Shapes', 'PCl₃: sp³, pyramidal. PCl₅: sp³d, trigonal bipyramidal (gas); solid [PCl₄]⁺[PCl₆]⁻'],
          ['Uses', 'Chlorinating agents (–OH → –Cl in organic chemistry); PCl₃ also to make H₃PO₃']
        ],
        rx: [
          ['P₄ + 6Cl₂ → 4PCl₃', 'Dry chlorine over heated white phosphorus'],
          ['P₄ + 8SOCl₂ → 4PCl₃ + 4SO₂ + 2S₂Cl₂', 'Thionyl chloride on phosphorus'],
          ['PCl₃ + 3H₂O → H₃PO₃ + 3HCl', 'Hydrolysis: fumes in moist air'],
          ['3C₂H₅OH + PCl₃ → 3C₂H₅Cl + H₃PO₃', 'Alcohol to alkyl chloride'],
          ['PCl₃ + Cl₂ → PCl₅', 'Excess chlorine'],
          ['PCl₅ ⇌ PCl₃ + Cl₂', 'Dissociation on heating'],
          ['PCl₅ + H₂O → POCl₃ + 2HCl ;  POCl₃ + 3H₂O → H₃PO₄ + 3HCl', 'Stepwise hydrolysis'],
          ['2Ag + PCl₅ → 2AgCl + PCl₃ ;  Sn + 2PCl₅ → SnCl₄ + 2PCl₃', 'Chlorination of metals'],
          ['CH₃COOH + PCl₅ → CH₃COCl + POCl₃ + HCl', 'Replaces –OH in acids']
        ],
        der: [
          {
            kind: 'Mechanism', h: 'Hydrolysis of phosphorus trichloride',
            steps: [
              '<b>Step 1:</b> a lone pair on the oxygen of a water molecule attacks the phosphorus atom (curly arrow from the O lone pair to P). Phosphorus can accept it because it has vacant 3d orbitals, so an intermediate H₂O→PCl₃ forms in which P has five electron pairs (four bonds and its own lone pair).',
              '<b>Step 2:</b> a molecule of HCl is eliminated from the intermediate (the P–Cl bond pair moves onto Cl, which leaves with an H from the attached water), giving P(OH)Cl₂.',
              '<b>Step 3:</b> the same two steps repeat twice: P(OH)Cl₂ → P(OH)₂Cl → P(OH)₃, each time with loss of HCl.',
              '<b>Step 4:</b> P(OH)₃ rearranges (one H moves from O to P) to the more stable form HP(O)(OH)₂, which is phosphorous acid, H₃PO₃, with one P–H bond.'
            ],
            res: 'PCl₃ + 3H₂O → H₃PO₃ + 3HCl, through successive attack of water and loss of HCl.'
          }
        ],
        ex: [
          ['What happens when PCl₅ is (i) heated (ii) treated with a little water (iii) treated with excess water?', '(i) It dissociates: PCl₅ ⇌ PCl₃ + Cl₂.<br>(ii) Partial hydrolysis to phosphoryl chloride: PCl₅ + H₂O → POCl₃ + 2HCl.<br>(iii) Complete hydrolysis to phosphoric acid: PCl₅ + 4H₂O → H₃PO₄ + 5HCl.'],
          ['In PCl₅ the axial bonds are longer than the equatorial bonds. Why?', 'Each axial bond pair is at 90° to three equatorial bond pairs, while each equatorial bond pair has only two bond pairs at 90° (the axial ones) and two at 120°. The axial pairs therefore feel more repulsion, are pushed further from the nucleus and are longer (240 pm against 202 pm) and weaker.']
        ],
        rules: [['PCl₃ hydrolysis gives H₃PO₃; PCl₅ hydrolysis gives H₃PO₄.', 'The oxidation state of P is kept: +3 → +3, +5 → +5.'], ['PCl₅ products with –OH compounds always include POCl₃ and HCl.', 'PCl₃ products include H₃PO₃ instead.']],
        hooks: [['“Three stays three, five stays five”', 'P(III) chloride gives P(III) acid; P(V) chloride gives P(V) acid.'], ['TBP: two long, three short', 'In PCl₅ two axial bonds are long, three equatorial bonds short.']],
        mist: ['Writing H₃PO₄ as the product of PCl₃ hydrolysis.', 'Calling PCl₅ square pyramidal; it is trigonal bipyramidal (sp³d).', 'Forgetting that solid PCl₅ is ionic, [PCl₄]⁺[PCl₆]⁻.'],
        board: 'Hydrolysis of PCl₃ and PCl₅ appears in MCQs and in “complete the reaction”; the structure of PCl₅ and why its axial bonds are longer is a 2- or 3-mark question.',
        ask: ['1 mark: the products of hydrolysis of PCl₃', '2 marks: what happens when PCl₅ is heated?', '3 marks: preparation and two uses of PCl₃ with equations', '3 marks: structure of PCl₅']
      },
      {
        id: 'poxo', icon: '🧬', name: 'Oxides and oxoacids of phosphorus', sec: '3.1.11',
        idea: '<p><b>Oxides.</b> Phosphorus forms <b>P₄O₆</b> (phosphorus trioxide, in limited air) and <b>P₄O₁₀</b> (phosphorus pentoxide, in excess air). In P₄O₆ the four P atoms sit at the corners of a tetrahedron and six O atoms bridge its six edges (P–O 165.6 pm). P₄O₁₀ has the same cage with one extra O on each P, bonded by a short terminal P=O bond (143 pm, strengthened by pπ–dπ bonding). P₄O₁₀ has a great affinity for water and is used as a drying and dehydrating agent.</p><p><b>Oxoacids.</b> The five the textbook lists, with how they are made:</p><ul><li>Hypophosphorous acid H₃PO₂ (P +1), from white phosphorus and water/alkali.</li><li>Orthophosphorous acid H₃PO₃ (P +3), from P₄O₆ and water (or PCl₃ and water).</li><li>Hypophosphoric acid H₄P₂O₆ (P +4).</li><li>Orthophosphoric acid H₃PO₄ (P +5), from P₄O₁₀ and water.</li><li>Pyrophosphoric acid H₄P₂O₇ (P +5), from two H₃PO₄ by loss of water on heating.</li></ul><p>In every one, P is tetrahedral (sp³) with one P=O bond. <b>Only hydrogen atoms attached to oxygen (P–OH) are acidic</b>; H attached directly to P is not ionisable. So the <b>basicity</b> equals the number of P–OH groups: H₃PO₂ monobasic, H₃PO₃ dibasic, H₃PO₄ tribasic, H₄P₂O₆ and H₄P₂O₇ tetrabasic. The P–H bonds make H₃PO₂ and H₃PO₃ good <b>reducing agents</b> (H₃PO₂ reduces AgNO₃ to silver), and H₃PO₃ disproportionates on heating.</p>',
        fig: FIG_POXO, cap: 'The five oxoacids of phosphorus. P is tetrahedral in each, with one P=O; the number of P–OH groups gives the basicity, and P–H bonds make the acid reducing.',
        f: [
          ['P₄O₆', 'Cage: P₄ tetrahedron with an O bridging each of the six edges'],
          ['P₄O₁₀', 'Same cage plus a terminal P=O on each P (143 pm); strong dehydrating agent'],
          ['Basicity rule', 'Basicity = number of P–OH groups; P–H hydrogens are not acidic'],
          ['Reducing oxoacids', 'H₃PO₂ (two P–H) and H₃PO₃ (one P–H) are reducing agents'],
          ['Oxidation states', 'H₃PO₂ +1, H₃PO₃ +3, H₄P₂O₆ +4, H₃PO₄ +5, H₄P₂O₇ +5'],
          ['Salts', 'H₃PO₃ forms only two series of salts (NaH₂PO₃, Na₂HPO₃); there is no Na₃PO₃']
        ],
        rx: [
          ['P₄O₆ + 6H₂O → 4H₃PO₃', 'Cold water on phosphorus trioxide'],
          ['P₄O₁₀ + 6H₂O → 4H₃PO₄', 'Water on phosphorus pentoxide'],
          ['P₄ + 6H₂O → 3H₃PO₂ + PH₃', 'Hypophosphorous acid, as the textbook writes it (white phosphorus with water in alkaline conditions)'],
          ['2P + 2O₂ + 2H₂O → H₄P₂O₆', 'Hypophosphoric acid, as the textbook writes it (slow oxidation of phosphorus in moist air)'],
          ['2H₃PO₄ → H₄P₂O₇ + H₂O', 'Heating orthophosphoric acid gives pyrophosphoric acid'],
          ['4H₃PO₃ → 3H₃PO₄ + PH₃', 'Heating: disproportionation of phosphorous acid'],
          ['H₃PO₂ + 4AgNO₃ + 2H₂O → 4Ag + 4HNO₃ + H₃PO₄', 'Reducing action of hypophosphorous acid']
        ],
        ex: [
          ['Draw the structure of phosphorous acid and explain why it is dibasic and a reducing agent.', 'Structure: P at the centre (tetrahedral), with one P=O, two P–OH and one P–H bond (see the figure).<br>Only the two H atoms on oxygen can ionise (the O–H bond is polar), so H₃PO₃ gives two series of salts: <b>dibasic</b>.<br>The P–H bond can donate hydrogen (it is easily oxidised to P–OH), so H₃PO₃ is a <b>reducing agent</b>, and on heating it disproportionates: 4H₃PO₃ → 3H₃PO₄ + PH₃.'],
          ['How many moles of NaOH are needed to neutralise completely (i) 1 mol H₃PO₂ (ii) 0.5 mol H₃PO₃ (iii) 0.2 mol H₄P₂O₇?', '(i) Monobasic: 1 × 1 = <b>1 mol</b>.<br>(ii) Dibasic: 0.5 × 2 = <b>1 mol</b>.<br>(iii) Tetrabasic: 0.2 × 4 = <b>0.8 mol</b>.'],
          ['Find the oxidation state of phosphorus in H₄P₂O₆ and H₄P₂O₇.', 'H₄P₂O₆: 4 + 2x − 12 = 0, x = <b>+4</b>.<br>H₄P₂O₇: 4 + 2x − 14 = 0, x = <b>+5</b>.']
        ],
        rules: [['Count OH, not H.', 'The number of H atoms in the formula does not give the basicity; draw the structure and count P–OH.'], ['An oxoacid with a P–H bond is a reducing agent.', 'H₃PO₄ has none and is not reducing.']],
        hooks: [['“Hypo has two H on P”', 'H₃PO₂: two P–H, one OH, monobasic and the strongest reducer.'], ['Pyro = fire = heat', 'Heating H₃PO₄ drives out water: pyrophosphoric acid H₄P₂O₇.']],
        mist: ['Calling H₃PO₃ tribasic because it has three hydrogens.', 'Drawing H₄P₂O₇ with a P–P bond (that is H₄P₂O₆); pyrophosphoric acid has a P–O–P bridge.', 'Giving the oxidation state of P in H₃PO₂ as +3.'],
        board: 'Structures of the oxoacids of phosphorus are a regular 3- or 5-mark question (often “draw the structures and give the basicity”); one-mark questions ask basicity, oxidation state and the hydrolysis of P₄O₆.',
        ask: ['1 mark: the basicity of H₃PO₃', '2 marks: why is H₃PO₂ a reducing agent?', '3 marks: draw the structures of H₃PO₃ and H₄P₂O₇', '5 marks: name the oxoacids of phosphorus, give their structures, oxidation states and basicity'],
        lab: 'basic'
      },
      {
        id: 'g16', icon: '💨', name: 'Group 16, oxygen and ozone', sec: '3.2 (group 16 elements and oxygen)',
        idea: '<p>Group 16, the <b>chalcogens</b> (“ore-forming”: many metal ores are oxides and sulphides), holds O, S, Se, Te and Po, with valence configuration <b>ns² np⁴</b>. Oxygen shows −2 in almost all compounds (−1 in peroxides, +2 in OF₂); the others show −2, +2, +4 and +6, with +4 more stable than +6 lower down (inert pair effect). Oxygen is <b>anomalous</b>: small, highly electronegative, no d orbitals, so it forms pπ–pπ double bonds (O₂ is a gas, sulphur is S₈), hydrogen bonds (water is a liquid, H₂S a gas) and shows a covalency of at most 4.</p><p><b>Oxygen</b> is about 21% of air by volume (23% by mass). In the laboratory it is made by decomposing hydrogen peroxide with MnO₂, by oxidising H₂O₂ with acidified KMnO₄, and by heating HgO, BaO₂, KNO₃ or KClO₃ (with MnO₂ as catalyst). Industrially it comes from fractional distillation of liquid air. O₂ is <b>paramagnetic</b> (two unpaired electrons in its antibonding π orbitals). Its oxides may be acidic (SO₂), basic (CaO), amphoteric (Al₂O₃) or neutral (CO). Uses: medicine, oxy-acetylene welding, steel making, rocket fuel.</p><p><b>Ozone, O₃,</b> forms when a silent electric discharge passes through dry oxygen (about 10% conversion gives “ozonised oxygen”; the reaction is endothermic). It also forms in the upper atmosphere under ultraviolet light, where the <b>ozone layer</b> absorbs harmful UV; NO and chlorine atoms from CFCs destroy it. Ozone is a pale blue gas with a sharp smell, and a far stronger oxidising agent than O₂ because it decomposes easily into O₂ + [O]. The molecule is <b>bent</b> (about 117°), with two equal O–O bonds (128 pm): a resonance hybrid. Uses: purifying drinking water, bleaching delicate materials, as a germicide.</p>',
        fig: FIG_O3, cap: 'Ozone is bent; its two resonance forms make both O–O bonds equal. The central O is sp² with one lone pair.',
        f: [
          ['Configuration', 'ns² np⁴; oxidation states −2, +2, +4, +6 (O: mostly −2)'],
          ['Hydride trends', 'Thermal stability H₂O > H₂S > H₂Se > H₂Te; acid strength the reverse; bond angle 104.5° (H₂O) to about 90°'],
          ['Paramagnetism of O₂', 'Two unpaired electrons in π* orbitals (molecular orbital theory)'],
          ['Ozone formation', '3O₂ ⇌ 2O₃, endothermic; silent electric discharge'],
          ['Shape of O₃', 'Bent, about 117°, both O–O 128 pm, resonance hybrid; diamagnetic'],
          ['Estimation of O₃', 'O₃ + 2KI + H₂O → 2KOH + I₂ + O₂; the iodine is titrated with thiosulphate']
        ],
        rx: [
          ['2KClO₃ → 2KCl + 3O₂', 'Heat with MnO₂ as catalyst'],
          ['2H₂O₂ → 2H₂O + O₂', 'MnO₂ catalyst'],
          ['5H₂O₂ + 2MnO₄⁻ + 6H⁺ → 2Mn²⁺ + 8H₂O + 5O₂', 'Acidified permanganate oxidises H₂O₂'],
          ['3O₂ ⇌ 2O₃', 'Silent electric discharge; endothermic'],
          ['O₃ + 2KI + H₂O → 2KOH + I₂ + O₂', 'Ozone liberates iodine (estimation)'],
          ['PbS + 4O₃ → PbSO₄ + 4O₂', 'Black lead sulphide to white lead sulphate'],
          ['NO + O₃ → NO₂ + O₂', 'Nitric oxide destroys ozone in the upper atmosphere']
        ],
        der: [
          {
            kind: 'Preparation', h: 'Preparation of ozone from oxygen',
            steps: [
              'Pure, dry oxygen is passed slowly through an ozoniser: two coaxial glass tubes, coated with metal on the outside of one and the inside of the other, connected to a high-voltage source (a silent electric discharge, about 20 000 V).',
              'The discharge splits some O₂ molecules into atoms, which add to O₂: 3O₂ ⇌ 2O₃. The reaction is endothermic.',
              'A silent (not sparking) discharge is used and the apparatus is kept cool, because heat and sparks decompose ozone back to oxygen.',
              'The product is ozonised oxygen (about 10% O₃). Pure ozone, a pale blue gas, is obtained by fractional liquefaction.'
            ],
            res: '3O₂ ⇌ 2O₃ in a silent electric discharge; about 10% ozone.'
          }
        ],
        ex: [
          ['Why is H₂O a liquid while H₂S is a gas at room temperature?', 'Oxygen is small and highly electronegative, so water molecules are joined by strong intermolecular hydrogen bonds, which need energy to break: water is a liquid. Sulphur is larger and less electronegative; H₂S molecules have no significant hydrogen bonding, only weak van der Waals forces, so H₂S is a gas.'],
          ['Ozone in 1 L of ozonised oxygen at STP liberates 0.508 g of iodine from KI. Find the percentage of ozone by volume.', 'O₃ + 2KI + H₂O → 2KOH + I₂ + O₂: 1 mol O₃ gives 1 mol I₂.<br>Moles of I₂ = 0.508 ÷ 254 = 0.002 mol, so O₃ = 0.002 mol.<br>Volume at STP = 0.002 × 22.4 L = 0.0448 L = 44.8 mL.<br>Percentage = 44.8 ÷ 1000 × 100 = <b>4.48%</b>.']
        ],
        rules: [['Oxygen is −2 except in peroxides (−1), superoxides (−½) and OF₂ (+2).', 'In OF₂ fluorine is the more electronegative element, so oxygen is positive.'], ['Ozone oxidises by giving up one O atom: O₃ → O₂ + [O].', 'That is why O₂ appears as a product in almost every ozone reaction.']],
        hooks: [['“O three, set one free”', 'Ozone reacts by releasing nascent oxygen and leaving O₂.'], ['Chalcogen = ore maker', 'Oxides and sulphides are the commonest ores.']],
        mist: ['Writing ozone as a linear molecule or as a triangle of three O atoms; it is bent, about 117°.', 'Forgetting O₂ as a product: O₃ + 2KI + H₂O → 2KOH + I₂ + O₂.', 'Saying the formation of ozone is exothermic; it is endothermic, so ozone is unstable.'],
        board: 'Paramagnetism of O₂, the structure of ozone and the reaction of ozone with KI or PbS are 1- and 2-mark questions; preparation of oxygen and ozone with equations can be a 3-mark question; “why is H₂O a liquid but H₂S a gas” is a common reason question.',
        ask: ['1 mark: which property of O₂ is explained by MO theory?', '2 marks: how is ozone estimated?', '3 marks: give three methods of preparing oxygen', '3 marks: preparation and structure of ozone']
      },
      {
        id: 'sulphur', icon: '🟡', name: 'Allotropes of sulphur and sulphur dioxide', sec: '3.2.1 and 3.2.2',
        idea: '<p><b>Allotropes of sulphur.</b> <b>Rhombic (α) sulphur</b> is yellow, made of S₈ crown-shaped rings, and is the only form stable at ordinary temperature. Above <b>96 °C (369 K, the transition temperature)</b> it changes to <b>monoclinic (β) sulphur</b>, needle-shaped crystals of S₈, stable from 96 °C to its melting point (about 119 °C); below 96 °C monoclinic slowly turns back to rhombic. <b>Plastic (γ) sulphur</b> forms when molten sulphur is poured into cold water: long chains, soft and rubbery, slowly turning back to rhombic. Milk of sulphur and colloidal sulphur are amorphous; liquid sulphur is λ-sulphur, and the vapour holds S₈, S₆ and S₂.</p><p><b>Sulphur dioxide</b> is made by burning sulphur, by roasting sulphide ores (ZnS, iron pyrites), and in the laboratory by heating copper with concentrated sulphuric acid or by adding an acid to a sulphite. It is a colourless, suffocating gas, about 2.2 times as heavy as air.</p><p><b>Reactions.</b> It is an <b>acidic oxide</b> (gives sulphurous acid with water, sulphites and bisulphites with bases). It is mainly a <b>reducing agent</b> in the presence of water (decolourises acidified KMnO₄, turns acidified K₂Cr₂O₇ green, reduces Cl₂ to HCl), but it acts as an <b>oxidising agent</b> towards stronger reducers (H₂S gives sulphur). With oxygen over V₂O₅ it gives SO₃ (the key step of the contact process).</p><p><b>Bleaching.</b> Moist SO₂ bleaches by <b>reduction</b>: SO₂ + 2H₂O → H₂SO₄ + 2[H], and nascent hydrogen reduces the coloured matter to a colourless form. Air slowly re-oxidises it, so the colour returns: the bleaching is <b>temporary</b>. Because it is mild, SO₂ is used for delicate materials (wool, silk, hair). <b>Structure:</b> bent (119.5°); S is sp² with one lone pair, forming one pπ–pπ and one pπ–dπ bond.</p>',
        fig: FIG_S8, cap: 'Left: the S₈ ring of rhombic and monoclinic sulphur is puckered like a crown. Right: SO₂ is bent (119.5°) with a lone pair on sulphur.',
        f: [
          ['Rhombic ⇌ monoclinic', 'Transition temperature 96 °C (369 K); both made of S₈ rings'],
          ['Plastic sulphur', 'Molten sulphur poured into cold water; chains; slowly reverts to rhombic'],
          ['SO₂ as an oxide', 'Acidic: SO₂ + H₂O ⇌ H₂SO₃'],
          ['SO₂ as reducing agent', 'Decolourises acidified KMnO₄; turns acidified K₂Cr₂O₇ from orange to green'],
          ['SO₂ bleaching', 'By reduction (nascent hydrogen); temporary, the colour returns in air'],
          ['Shape of SO₂', 'Bent, 119.5°, S sp², one lone pair; S–O 143 pm (both equal)']
        ],
        rx: [
          ['S + O₂ → SO₂', 'Burning sulphur'],
          ['2ZnS + 3O₂ → 2ZnO + 2SO₂', 'Roasting zinc blende'],
          ['4FeS₂ + 11O₂ → 2Fe₂O₃ + 8SO₂', 'Roasting iron pyrites'],
          ['Cu + 2H₂SO₄ → CuSO₄ + SO₂ + 2H₂O', 'Laboratory: copper heated with conc. H₂SO₄'],
          ['SO₂ + H₂O ⇌ H₂SO₃', 'Sulphurous acid'],
          ['SO₂ + NaOH → NaHSO₃ ;  2SO₂ + Na₂CO₃ + H₂O → 2NaHSO₃ + CO₂', 'Bisulphite with base or carbonate'],
          ['2H₂S + SO₂ → 3S + 2H₂O', 'SO₂ as oxidising agent'],
          ['SO₂ + Cl₂ + 2H₂O → H₂SO₄ + 2HCl', 'SO₂ as reducing agent'],
          ['2KMnO₄ + 5SO₂ + 2H₂O → K₂SO₄ + 2MnSO₄ + 2H₂SO₄', 'Decolourises permanganate'],
          ['K₂Cr₂O₇ + 3SO₂ + H₂SO₄ → K₂SO₄ + Cr₂(SO₄)₃ + H₂O', 'Orange dichromate turns green'],
          ['2SO₂ + O₂ ⇌ 2SO₃', 'V₂O₅ catalyst (contact process)']
        ],
        ex: [
          ['Compare the bleaching action of SO₂ and Cl₂.', 'SO₂ bleaches by <b>reduction</b> in the presence of moisture: SO₂ + 2H₂O → H₂SO₄ + 2[H]; coloured matter + [H] → colourless matter. The colourless product is re-oxidised by air, so the bleaching is temporary. Cl₂ bleaches by <b>oxidation</b>: Cl₂ + H₂O → HCl + HOCl; HOCl → HCl + [O]; coloured matter + [O] → colourless matter, which is not reversed: permanent. Both need moisture.'],
          ['How will you show that SO₂ is a reducing agent? Give two tests with equations.', '(i) It decolourises acidified potassium permanganate: 2KMnO₄ + 5SO₂ + 2H₂O → K₂SO₄ + 2MnSO₄ + 2H₂SO₄.<br>(ii) It turns acidified potassium dichromate from orange to green (Cr³⁺): K₂Cr₂O₇ + 3SO₂ + H₂SO₄ → K₂SO₄ + Cr₂(SO₄)₃ + H₂O.'],
          ['What mass of SO₂ is formed by roasting 1.2 kg of iron pyrites, FeS₂ (M = 120 g mol⁻¹)?', '4FeS₂ + 11O₂ → 2Fe₂O₃ + 8SO₂: 1 mol FeS₂ gives 2 mol SO₂.<br>Moles of FeS₂ = 1200 ÷ 120 = 10 mol → SO₂ = 20 mol.<br>Mass = 20 × 64 = 1280 g = <b>1.28 kg</b>.']
        ],
        rules: [['SO₂ is reducing towards most reagents but oxidising towards H₂S.', 'Which role it plays depends on its partner: a stronger reducer (H₂S) forces SO₂ to be the oxidiser.'], ['Below 96 °C rhombic, above 96 °C monoclinic.', 'The change is slow, so monoclinic crystals can survive for a while at room temperature.']],
        hooks: [['“SO₂ borrows colour, Cl₂ burns it”', 'SO₂ bleaching (reduction) is temporary; chlorine bleaching (oxidation) is permanent.'], ['96 is the switch', 'Rhombic changes to monoclinic at 96 °C.']],
        mist: ['Saying SO₂ bleaches by oxidation.', 'Writing S₆ or S₂ for rhombic sulphur; it is S₈ rings.', 'Forgetting water in the bleaching equation; dry SO₂ does not bleach.'],
        board: 'Allotropes of sulphur (with the transition temperature) and the bleaching action of SO₂ are 2- or 3-mark questions; reactions of SO₂ with KMnO₄, K₂Cr₂O₇, H₂S and Cl₂ appear in “complete the reaction”.',
        ask: ['1 mark: the transition temperature between rhombic and monoclinic sulphur', '2 marks: why is the bleaching action of SO₂ temporary?', '3 marks: give the preparation and three reactions of SO₂', '3 marks: describe the allotropes of sulphur']
      },
      {
        id: 'h2so4', icon: '🏭', name: 'Sulphuric acid and the oxoacids of sulphur', sec: '3.2.3',
        idea: '<p>Sulphuric acid is made by the <b>contact process</b> (the older lead chamber process is no longer used): SO₂ from burning sulphur or roasting pyrites is purified, dried, oxidised to SO₃ over <b>V₂O₅</b> (or platinised asbestos) at about <b>720 K and 2 bar</b>, absorbed in 98% H₂SO₄ to form <b>oleum</b> (H₂S₂O₇), and the oleum is diluted to acid of the desired strength (96–98%). SO₃ is not absorbed directly in water because it forms a dense acid mist that does not condense easily.</p><p><b>Physical properties.</b> A colourless, oily, viscous liquid, density 1.84 g mL⁻¹ at 298 K, freezing at about 10 °C; its high boiling point and viscosity come from hydrogen bonding.</p><p><b>Chemical properties.</b> It is a strong <b>dibasic acid</b> (forms bisulphates and sulphates). Concentrated acid is a powerful <b>dehydrating agent</b>: it chars sugar to carbon, turns formic acid into CO and oxalic acid into CO and CO₂, and is used to dry gases (not NH₃ or H₂S). Hot concentrated acid is an <b>oxidising agent</b>: it oxidises C, S, P, HBr and HI and dissolves copper, giving SO₂. As a non-volatile acid it displaces volatile acids from their salts. Test for sulphate: white BaSO₄ with BaCl₂.</p><p><b>Structure.</b> S is tetrahedral (sp³), bonded to two OH groups and two O atoms by double bonds (pπ–dπ). Uses: fertilisers, detergents, explosives, petroleum refining, lead storage batteries.</p><p><b>Oxoacids of sulphur:</b> sulphurous H₂SO₃, sulphuric H₂SO₄, thiosulphuric H₂S₂O₃, dithionous H₂S₂O₄, disulphurous H₂S₂O₅, pyrosulphuric (disulphuric) H₂S₂O₇, peroxomonosulphuric H₂SO₅ (Caro’s acid), peroxodisulphuric H₂S₂O₈ (Marshall’s acid), dithionic H₂S₂O₆ and the polythionic acids H₂SₙO₆. Sulphurous and dithionous acids are not isolated as pure acids; they are known in solution or as salts.</p>',
        fig: FIG_CONTACT, cap: 'The contact process in six stages: burning, purifying, drying, catalytic oxidation over V₂O₅, absorption as oleum and dilution.',
        figs: [{ svg: FIG_SOXO, cap: 'Structures of four oxoacids of sulphur. Every S is tetrahedral; pyrosulphuric acid has an S–O–S bridge, the peroxo acids an O–O link.' }],
        f: [
          ['Key step', '2SO₂ + O₂ ⇌ 2SO₃, ΔH = −196.6 kJ; V₂O₅, 720 K, 2 bar'],
          ['Oleum', 'H₂S₂O₇ (pyrosulphuric acid): H₂SO₄ + SO₃ → H₂S₂O₇'],
          ['Why purify SO₂', 'Dust and arsenic compounds poison the catalyst'],
          ['Dehydrating agent', 'C₁₂H₂₂O₁₁ → 12C + 11H₂O; HCOOH → CO + H₂O; H₂C₂O₄ → CO + CO₂ + H₂O'],
          ['Oxidising agent', 'Hot conc. acid: Cu, C, S, HBr, HI are oxidised; the acid becomes SO₂ (H₂S with HI)'],
          ['Test for SO₄²⁻', 'White BaSO₄ with BaCl₂ solution, insoluble in dilute HCl'],
          ['Caro’s and Marshall’s acids', 'H₂SO₅ (one O–O) and H₂S₂O₈ (S–O–O–S)']
        ],
        rx: [
          ['2SO₂ + O₂ ⇌ 2SO₃  (ΔH = −196.6 kJ)', 'V₂O₅, 720 K, 2 bar'],
          ['SO₃ + H₂SO₄ → H₂S₂O₇', 'Absorption: oleum'],
          ['H₂S₂O₇ + H₂O → 2H₂SO₄', 'Dilution of oleum'],
          ['C₁₂H₂₂O₁₁ → 12C + 11H₂O', 'Conc. H₂SO₄ chars sugar'],
          ['HCOOH → CO + H₂O ;  H₂C₂O₄ → CO + CO₂ + H₂O', 'Dehydration of formic and oxalic acids'],
          ['Cu + 2H₂SO₄ → CuSO₄ + SO₂ + 2H₂O', 'Hot conc. acid on copper'],
          ['C + 2H₂SO₄ → CO₂ + 2SO₂ + 2H₂O', 'Carbon oxidised'],
          ['S + 2H₂SO₄ → 3SO₂ + 2H₂O', 'Sulphur oxidised'],
          ['2HBr + H₂SO₄ → Br₂ + SO₂ + 2H₂O', 'HBr oxidised'],
          ['8HI + H₂SO₄ → 4I₂ + H₂S + 4H₂O', 'HI (a stronger reducer) takes S down to H₂S'],
          ['NaCl + H₂SO₄ → NaHSO₄ + HCl', 'Displaces a volatile acid'],
          ['BaCl₂ + H₂SO₄ → BaSO₄ + 2HCl', 'Test for sulphate: white precipitate']
        ],
        der: [
          {
            kind: 'Process', h: 'Manufacture of sulphuric acid by the contact process',
            fig: FIG_CONTACT,
            steps: [
              '<b>Production of SO₂:</b> sulphur is burnt in air (S + O₂ → SO₂), or iron pyrites is roasted (4FeS₂ + 11O₂ → 2Fe₂O₃ + 8SO₂).',
              '<b>Purification and drying:</b> the gases pass through dust chambers and are washed with water to remove dust and arsenic compounds (which poison the catalyst), then dried by concentrated sulphuric acid in a drying tower.',
              '<b>Catalytic oxidation:</b> SO₂ and excess air pass over V₂O₅ in the converter: 2SO₂ + O₂ ⇌ 2SO₃, ΔH = −196.6 kJ. The reaction is exothermic and lowers the number of gas molecules, so an optimum temperature of about 720 K, a pressure of about 2 bar and excess air are used.',
              '<b>Absorption:</b> SO₃ is absorbed in 98% H₂SO₄ to give oleum: H₂SO₄ + SO₃ → H₂S₂O₇. (Direct absorption in water forms an acid mist.)',
              '<b>Dilution:</b> oleum is diluted with the required amount of water: H₂S₂O₇ + H₂O → 2H₂SO₄. The acid is 96–98% pure.'
            ],
            res: 'S → SO₂ → SO₃ (V₂O₅, 720 K, 2 bar) → H₂S₂O₇ → H₂SO₄'
          }
        ],
        ex: [
          ['How much sulphuric acid (in kg) can be made from 64 kg of sulphur if the overall yield is 90%?', 'S → SO₂ → SO₃ → H₂SO₄: 1 mol S gives 1 mol H₂SO₄.<br>Moles of S = 64 000 ÷ 32 = 2000 mol → H₂SO₄ = 2000 mol at 100%.<br>Mass = 2000 × 98 g = 196 kg; at 90%: 196 × 0.9 = <b>176.4 kg</b>.'],
          ['Concentrated H₂SO₄ is used to dry many gases but not ammonia. Why?', 'H₂SO₄ is an acid and ammonia is a base; ammonia would be absorbed, forming ammonium sulphate: 2NH₃ + H₂SO₄ → (NH₄)₂SO₄. (It also cannot dry H₂S, which it oxidises.)'],
          ['Write the reactions that show concentrated H₂SO₄ acting as (i) a dehydrating agent (ii) an oxidising agent.', '(i) C₁₂H₂₂O₁₁ → 12C + 11H₂O (sugar is charred); HCOOH → CO + H₂O.<br>(ii) Cu + 2H₂SO₄ → CuSO₄ + SO₂ + 2H₂O; C + 2H₂SO₄ → CO₂ + 2SO₂ + 2H₂O.']
        ],
        rules: [['Conditions in the converter are a compromise.', 'Lower temperature favours SO₃ (exothermic) but slows the reaction; V₂O₅ allows a reasonable rate at about 720 K. Only about 2 bar is needed because conversion is already high.'], ['Add acid to water, never water to acid.', 'The heat released can boil the water and spit acid out.']],
        hooks: [['“V for vanadium, V for victory”', 'V₂O₅ is the contact process catalyst.'], ['Oleum before acid', 'SO₃ goes into acid (oleum), not water; then oleum + water gives acid.']],
        mist: ['Writing that SO₃ is absorbed directly in water.', 'Giving platinum as the only catalyst; V₂O₅ is the catalyst used (platinum is easily poisoned).', 'Writing Cu + H₂SO₄ → CuSO₄ + H₂; hot conc. acid gives SO₂, and dilute acid does not react with copper.'],
        board: 'The contact process (with conditions and equations) is one of the most frequent 5-mark answers of this unit; reactions of H₂SO₄ as acid, dehydrating and oxidising agent are 3-mark questions; oleum and the catalyst are one-mark items; structures of H₂S₂O₇ or H₂S₂O₈ may be asked.',
        ask: ['1 mark: the formula of oleum', '2 marks: why is SO₃ not absorbed directly in water?', '3 marks: give three reactions that show conc. H₂SO₄ as a dehydrating agent', '5 marks: manufacture of sulphuric acid by the contact process'],
        lab: 'contact'
      },
      {
        id: 'g17', icon: '🟢', name: 'Group 17 and chlorine', sec: '3.3 and 3.3.1',
        idea: '<p>The <b>halogens</b> (“salt-formers”), F, Cl, Br, I and At, have the configuration <b>ns² np⁵</b>, one electron short of a noble gas, so they are the most reactive non-metals. F₂ and Cl₂ are gases, Br₂ a liquid, I₂ a solid.</p><p><b>Trends.</b> Atomic radius rises down the group; electronegativity falls (F is the most electronegative element). Electron affinity is highest for <b>chlorine</b>: fluorine’s is lower because its small 2p shell is crowded and repels the incoming electron. The bond enthalpy order is Cl₂ > Br₂ > F₂ > I₂: the F–F bond is unusually weak because the lone pairs on the two small F atoms repel each other. Oxidising power falls down the group, F₂ > Cl₂ > Br₂ > I₂, so each halogen displaces the ones below it from their salts. Fluorine shows only −1 (no d orbitals, highest electronegativity); the others also show +1, +3, +5, +7 with oxygen and fluorine.</p><p><b>Chlorine: preparation.</b> In the laboratory: oxidising concentrated HCl with MnO₂ (heat), KMnO₄ or K₂Cr₂O₇; heating NaCl with MnO₂ and conc. H₂SO₄; or adding acid to bleaching powder. <b>Manufacture:</b> (i) electrolysis of brine (Cl₂ at the anode, H₂ at the cathode, NaOH in solution); (ii) <b>Deacon’s process</b>, oxidation of HCl by air over a copper chloride catalyst at about 400 °C.</p><p><b>Properties.</b> A greenish-yellow, poisonous gas with a pungent smell, about 2.5 times as heavy as air. It combines with metals, non-metals, alkalis, slaked lime and ammonia, is a strong oxidising agent and substitutes H in hydrocarbons (reactions below).</p><p><b>Bleaching.</b> In the presence of moisture chlorine forms hypochlorous acid, which releases nascent oxygen; this oxidises coloured matter to colourless matter. The bleaching is <b>permanent</b>. Uses: purifying drinking water, bleaching cotton, paper and rayon, making bleaching powder and PVC, extracting gold and platinum.</p>',
        f: [
          ['Configuration', 'ns² np⁵; F only −1; Cl, Br, I also +1, +3, +5, +7'],
          ['Electron affinity', 'Cl > F > Br > I (F is lower than Cl: crowded small 2p shell)'],
          ['Bond enthalpy', 'Cl₂ > Br₂ > F₂ > I₂ (F–F weak: lone-pair repulsion)'],
          ['Oxidising power', 'F₂ > Cl₂ > Br₂ > I₂; a halogen displaces the ones below it'],
          ['Deacon’s process', '4HCl + O₂ → 2Cl₂ + 2H₂O, copper chloride catalyst, about 400 °C'],
          ['Bleaching by Cl₂', 'Cl₂ + H₂O → HCl + HOCl; HOCl → HCl + [O]; permanent, needs moisture'],
          ['Bleaching powder', 'Ca(OH)₂ + Cl₂ → CaOCl₂ + H₂O (Cl₂ over dry slaked lime)']
        ],
        rx: [
          ['MnO₂ + 4HCl → MnCl₂ + Cl₂ + 2H₂O', 'Lab preparation: heat'],
          ['2KMnO₄ + 16HCl → 2KCl + 2MnCl₂ + 5Cl₂ + 8H₂O', 'No heating needed'],
          ['K₂Cr₂O₇ + 14HCl → 2KCl + 2CrCl₃ + 3Cl₂ + 7H₂O', 'Dichromate oxidises HCl'],
          ['2NaCl + MnO₂ + 2H₂SO₄ → Na₂SO₄ + MnSO₄ + Cl₂ + 2H₂O', 'From common salt'],
          ['2NaCl + 2H₂O → 2NaOH + H₂ + Cl₂', 'Electrolysis of brine (Cl₂ at the anode)'],
          ['4HCl + O₂ → 2Cl₂ + 2H₂O', 'Deacon’s process: copper chloride, about 400 °C'],
          ['H₂ + Cl₂ → 2HCl', 'Sunlight'],
          ['Cl₂ + 2NaOH (cold, dilute) → NaCl + NaOCl + H₂O', 'Sodium hypochlorite'],
          ['3Cl₂ + 6NaOH (hot, conc.) → 5NaCl + NaClO₃ + 3H₂O', 'Sodium chlorate (disproportionation)'],
          ['Ca(OH)₂ + Cl₂ → CaOCl₂ + H₂O', 'Bleaching powder'],
          ['H₂S + Cl₂ → 2HCl + S', 'Oxidation of H₂S'],
          ['2KBr + Cl₂ → 2KCl + Br₂ ;  2KI + Cl₂ → 2KCl + I₂', 'Displacement of Br₂ and I₂'],
          ['2FeSO₄ + H₂SO₄ + Cl₂ → Fe₂(SO₄)₃ + 2HCl', 'Fe²⁺ oxidised to Fe³⁺'],
          ['Cl₂ + H₂O → HCl + HOCl ;  HOCl → HCl + [O]', 'Bleaching by nascent oxygen']
        ],
        der: [
          {
            kind: 'Preparation', h: 'Laboratory preparation of chlorine',
            steps: [
              'Manganese dioxide is placed in a round-bottomed flask and concentrated hydrochloric acid is added through a thistle funnel; the flask is heated gently.',
              'MnO₂ oxidises HCl: MnO₂ + 4HCl → MnCl₂ + Cl₂ + 2H₂O.',
              'The gas is passed through water (to remove HCl fumes) and then through concentrated H₂SO₄ (to dry it).',
              'Chlorine is collected by upward displacement of air, because it is heavier than air and soluble in water.'
            ],
            res: 'MnO₂ + 4HCl → MnCl₂ + Cl₂ + 2H₂O; washed with water, dried with conc. H₂SO₄, collected by upward displacement of air.'
          },
          {
            kind: 'Process', h: 'Manufacture of chlorine: electrolysis of brine and Deacon’s process',
            steps: [
              '<b>Electrolysis of brine.</b> A concentrated solution of NaCl is electrolysed. At the anode chloride ions are oxidised: 2Cl⁻ → Cl₂ + 2e⁻. At the cathode water is reduced: 2H₂O + 2e⁻ → H₂ + 2OH⁻.',
              'Overall: 2NaCl + 2H₂O → 2NaOH + H₂ + Cl₂. The anode and cathode products are kept apart so that Cl₂ does not react with NaOH; sodium hydroxide is a valuable by-product.',
              '<b>Deacon’s process.</b> Hydrogen chloride is oxidised by air over a copper chloride catalyst heated to about 400 °C: 4HCl + O₂ → 2Cl₂ + 2H₂O.',
              'The chlorine from Deacon’s process is diluted with nitrogen from the air and steam, so it is used mainly for making bleaching powder.'
            ],
            res: 'Brine: 2NaCl + 2H₂O → 2NaOH + H₂ + Cl₂. Deacon: 4HCl + O₂ → 2Cl₂ + 2H₂O (copper chloride, about 400 °C).'
          }
        ],
        ex: [
          ['How many litres of chlorine at STP are given by 3.16 g of KMnO₄ with excess conc. HCl?', '2KMnO₄ + 16HCl → 2KCl + 2MnCl₂ + 5Cl₂ + 8H₂O: 2 mol KMnO₄ give 5 mol Cl₂.<br>Moles of KMnO₄ = 3.16 ÷ 158 = 0.02 mol → Cl₂ = 0.02 × 5/2 = 0.05 mol.<br>Volume = 0.05 × 22.4 = <b>1.12 L</b>.'],
          ['What happens when chlorine reacts with (i) cold dilute NaOH (ii) hot concentrated NaOH? Name the type of reaction.', '(i) Cl₂ + 2NaOH → NaCl + NaOCl + H₂O (sodium hypochlorite).<br>(ii) 3Cl₂ + 6NaOH → 5NaCl + NaClO₃ + 3H₂O (sodium chlorate).<br>In both, chlorine (0) is reduced to −1 and oxidised to +1 or +5 at the same time: <b>disproportionation</b>.'],
          ['Why does fluorine have a lower electron affinity than chlorine?', 'Fluorine is very small; its 2p subshell is compact and already holds seven electrons close together. An incoming electron is strongly repelled by them, so less energy is released than for chlorine, whose larger 3p subshell has more room.']
        ],
        rules: [['Chlorine has the highest electron affinity; fluorine the highest electronegativity.', 'Two different properties: one is energy released by a gaseous atom, the other attraction for a shared pair.'], ['Cold dilute NaOH gives hypochlorite (+1); hot conc. NaOH gives chlorate (+5).', 'Both are disproportionation; temperature decides the product.']],
        hooks: [['“Cold gives OCl, hot gives ClO₃”', 'Hypochlorite from cold, chlorate from hot alkali.'], ['Deacon: “copper + air + HCl”', 'Copper chloride catalyst, air oxidises HCl, about 400 °C.']],
        mist: ['Saying fluorine has the highest electron affinity.', 'Writing that chlorine bleaches dry: it needs moisture to form HOCl.', 'Writing 4HCl + MnO₂ → MnCl₂ + Cl₂ + H₂O (unbalanced: it is 2H₂O).'],
        board: 'Preparation and manufacture of chlorine, its reactions with NaOH (cold and hot) and NH₃, and its bleaching action are regular 3- and 5-mark questions; electron affinity order and bond enthalpy order are one-mark traps.',
        ask: ['1 mark: which halogen has the highest electron affinity?', '2 marks: explain the bleaching action of chlorine', '3 marks: how is chlorine manufactured? (any one method with equation)', '5 marks: preparation of chlorine and its reactions with NaOH, NH₃ and slaked lime'],
        lab: 'pbal'
      },
      {
        id: 'hcl', icon: '💧', name: 'Hydrogen chloride and the hydrogen halides', sec: '3.3.2 and 3.3.3',
        idea: '<p><b>Hydrogen chloride</b> is prepared by heating sodium chloride with concentrated sulphuric acid: at about 420 K sodium bisulphate forms, and at a higher temperature (about 823 K) the bisulphate reacts with more NaCl. The gas is dried with conc. H₂SO₄. It is a colourless, pungent gas, very soluble in water; the solution, <b>hydrochloric acid</b>, is a strong acid.</p><p><b>Aqua regia</b>, three parts concentrated HCl and one part concentrated HNO₃, dissolves gold and platinum: nitric acid oxidises the metal and chloride ions hold the metal ion as a stable complex (AuCl₄⁻, PtCl₆²⁻), which pulls the reaction forward.</p><p><b>Trends in the hydrogen halides.</b> Down the group, the H–X bond becomes longer and weaker (bond enthalpy HF 565, HCl 431, HBr 366, HI 299 kJ mol⁻¹). So <b>thermal stability falls</b> (HI decomposes on gentle heating) and <b>acid strength rises</b>, HF &lt; HCl &lt; HBr &lt; HI: HF is a weak acid in water despite fluorine’s electronegativity, because the H–F bond is so strong and HF is held by hydrogen bonding. <b>Reducing power rises</b> from HF to HI (HI reduces conc. H₂SO₄ to H₂S, HBr only to SO₂, HCl does not reduce it). <b>Boiling points</b>: HCl &lt; HBr &lt; HI because van der Waals forces grow with size, but HF has the highest boiling point (hydrogen bonding). HF attacks silica and glass (used for etching) and forms HF₂⁻ salts such as KHF₂.</p>',
        f: [
          ['Preparation of HCl', 'NaCl + H₂SO₄ → NaHSO₄ + HCl (420 K); NaHSO₄ + NaCl → Na₂SO₄ + HCl (823 K)'],
          ['Aqua regia', '3 conc. HCl : 1 conc. HNO₃; dissolves Au as AuCl₄⁻ and Pt as PtCl₆²⁻'],
          ['Acid strength', 'HF &lt; HCl &lt; HBr &lt; HI (bond strength decides)'],
          ['Thermal stability', 'HF > HCl > HBr > HI'],
          ['Boiling point', 'HF (293 K) highest by hydrogen bonding; then HI (238 K) > HBr (206 K) > HCl (189 K)'],
          ['Reducing power', 'HI > HBr > HCl > HF'],
          ['Etching glass', 'SiO₂ + 4HF → SiF₄ + 2H₂O; SiF₄ + 2HF → H₂SiF₆']
        ],
        rx: [
          ['NaCl + H₂SO₄ → NaHSO₄ + HCl', 'About 420 K'],
          ['NaHSO₄ + NaCl → Na₂SO₄ + HCl', 'About 823 K'],
          ['NH₃ + HCl → NH₄Cl', 'Dense white fumes'],
          ['AgNO₃ + HCl → AgCl + HNO₃', 'White precipitate, soluble in ammonia'],
          ['Au + 4H⁺ + NO₃⁻ + 4Cl⁻ → AuCl₄⁻ + NO + 2H₂O', 'Gold in aqua regia'],
          ['3Pt + 16H⁺ + 4NO₃⁻ + 18Cl⁻ → 3PtCl₆²⁻ + 4NO + 8H₂O', 'Platinum in aqua regia'],
          ['SiO₂ + 4HF → SiF₄ + 2H₂O', 'HF etches glass'],
          ['2HBr + H₂SO₄ → Br₂ + SO₂ + 2H₂O', 'HBr reduces conc. H₂SO₄ to SO₂'],
          ['8HI + H₂SO₄ → 4I₂ + H₂S + 4H₂O', 'HI reduces it further, to H₂S']
        ],
        ex: [
          ['HF is a weak acid while HCl, HBr and HI are strong acids. Give the reason.', 'Acid strength depends on how easily H–X ionises in water. The H–F bond is very strong (565 kJ mol⁻¹) because F is small and the overlap is good, and HF molecules are held together by hydrogen bonds. So HF ionises only slightly. Down the group the H–X bond becomes longer and weaker, so HCl, HBr and HI ionise almost completely.'],
          ['Why can HCl be made from NaCl and conc. H₂SO₄ but HI cannot be made from KI this way?', 'HCl is not oxidised by conc. H₂SO₄, so it escapes as HCl. HI is a strong reducing agent; as it forms, it reduces the hot conc. H₂SO₄ (to SO₂ and H₂S) and is itself oxidised to I₂: 8HI + H₂SO₄ → 4I₂ + H₂S + 4H₂O. A non-oxidising acid such as H₃PO₄ is used instead.']
        ],
        rules: [['For HX, the weakest bond gives the strongest acid and the strongest reducer.', 'That is HI; HF is the weakest acid and not a reducing agent.'], ['Boiling point rises HCl → HI, but HF is out of line.', 'HF is the exception because of hydrogen bonding.']],
        hooks: [['“Three hydrochloric to one nitric”', 'Aqua regia, the “royal water” that dissolves gold.'], ['HI is the bully', 'Strongest acid, strongest reducer, least stable hydrogen halide.']],
        mist: ['Writing that HF is the strongest acid because fluorine is the most electronegative.', 'Giving HCl the highest boiling point among the hydrogen halides; HF has it.', 'Writing aqua regia as 3 HNO₃ : 1 HCl (it is the other way round).'],
        board: 'Aqua regia (composition and action on gold), trends in the hydrogen halides and “why is HF a weak acid” are common 2- and 3-mark questions; MCQs ask the order of acid strength or thermal stability.',
        ask: ['1 mark: the strongest acid among HF, HCl, HBr, HI', '2 marks: what is aqua regia? write its reaction with gold', '2 marks: why is HF a weak acid?', '3 marks: compare the hydrogen halides in acid strength, thermal stability and reducing power']
      },
      {
        id: 'inter', icon: '🔺', name: 'Interhalogen compounds', sec: '3.3.4',
        idea: '<p><b>Interhalogen compounds</b> are compounds of two different halogens, AXₙ, where A is the larger (less electronegative) halogen and X the smaller; n is 1, 3, 5 or 7, so all are of the types <b>AX, AX₃, AX₅ and AX₇</b>. Fluorine, the smallest, is never the central atom. The larger the central atom and the smaller the attached atom, the more atoms fit around it: only iodine forms AX₇ (IF₇).</p><ul><li>AX: ClF, BrF, IF, BrCl, ICl, IBr</li><li>AX₃: ClF₃, BrF₃, IF₃, ICl₃</li><li>AX₅: ClF₅, BrF₅, IF₅</li><li>AX₇: IF₇</li></ul><p><b>Preparation:</b> direct combination of the halogens under controlled conditions (ratio and temperature decide the product), e.g. equal volumes of Cl₂ and F₂ at 437 K give ClF; excess F₂ at 573 K gives ClF₃.</p><p><b>Properties.</b> They are covalent, diamagnetic, volatile compounds. They are <b>more reactive than the halogens</b> (except fluorine) because the A–X bond is weaker than the X–X bond in the halogens. They are strong oxidising and fluorinating agents (ClF₃ and BrF₃ fluorinate uranium to UF₆ for enrichment of ²³⁵U). On <b>hydrolysis</b> the smaller halogen gives a halide and the larger gives an oxoacid.</p><p><b>Shapes (VSEPR).</b> Count the electron pairs on A: it has 7 valence electrons, uses n of them in n bonds, and the rest form lone pairs. AX: 4 pairs (1 bond + 3 lone), sp³, linear. AX₃: 5 pairs (3 + 2), sp³d, the 2 lone pairs take equatorial positions: <b>T-shaped</b>. AX₅: 6 pairs (5 + 1), sp³d², <b>square pyramidal</b>. AX₇: 7 pairs (7 + 0), sp³d³, <b>pentagonal bipyramidal</b>.</p>',
        fig: FIG_INTER, cap: 'The four interhalogen types and their VSEPR shapes. Lone pairs on the central atom are shown as orange dots; in ClF₃ they occupy two equatorial positions, giving a T shape.',
        f: [
          ['Interhalogen', 'AXₙ: two different halogens, A larger; n = 1, 3, 5, 7'],
          ['AX', 'sp³, 3 lone pairs, linear (ClF, BrCl, ICl)'],
          ['AX₃', 'sp³d, 2 lone pairs, T-shaped (ClF₃, BrF₃, ICl₃)'],
          ['AX₅', 'sp³d², 1 lone pair, square pyramidal (BrF₅, IF₅, ClF₅)'],
          ['AX₇', 'sp³d³, no lone pair, pentagonal bipyramidal (IF₇ only)'],
          ['Reactivity', 'More reactive than halogens (except F₂): the A–X bond is weaker than X–X'],
          ['Hydrolysis', 'Smaller halogen → halide (HX); larger halogen → oxoacid']
        ],
        rx: [
          ['Cl₂ + F₂ → 2ClF', 'Equal volumes, 437 K'],
          ['Cl₂ + 3F₂ → 2ClF₃', 'Excess fluorine, 573 K'],
          ['Br₂ + 5F₂ → 2BrF₅ ;  I₂ + 7F₂ → 2IF₇', 'Excess fluorine'],
          ['ICl + H₂O → HCl + HOI', 'Hydrolysis: chloride and hypoiodous acid'],
          ['BrF₅ + 3H₂O → HBrO₃ + 5HF', 'Hydrolysis: fluoride and bromic acid'],
          ['IF₇ + 4H₂O → HIO₄ + 7HF', 'Hydrolysis: periodic acid'],
          ['U + 3ClF₃ → UF₆ + 3ClF', 'Fluorination of uranium']
        ],
        der: [
          {
            h: 'Predicting the shape of ClF₃ by VSEPR theory',
            steps: [
              'Central atom: chlorine (the larger halogen), 7 valence electrons. Three of them form bonds with three F atoms.',
              'Remaining electrons: 7 − 3 = 4, i.e. 2 lone pairs. Total electron pairs = 3 bond pairs + 2 lone pairs = 5: sp³d hybridisation, trigonal bipyramidal arrangement.',
              'Lone pairs repel more than bond pairs and have more room at the 120° equatorial positions, so both lone pairs go equatorial.',
              'The three F atoms occupy two axial positions and one equatorial position: the molecule is <b>T-shaped</b>, with F–Cl–F angles slightly less than 90° (lone-pair repulsion bends the axial bonds away).'
            ],
            res: 'ClF₃: 3 bp + 2 lp, sp³d, T-shaped.'
          }
        ],
        ex: [
          ['Give the hybridisation and shape of IF₅ and IF₇.', 'IF₅: I has 7 valence electrons; 5 form bonds, 2 left = 1 lone pair. 5 bp + 1 lp = 6 pairs: <b>sp³d², square pyramidal</b>.<br>IF₇: 7 bonds, no lone pair, 7 pairs: <b>sp³d³, pentagonal bipyramidal</b>.'],
          ['Why are interhalogen compounds more reactive than the halogens (except F₂)?', 'The bond between two different halogens (A–X) is polar and weaker than the bond in a halogen molecule X–X (except F–F, which is itself very weak), because the orbitals of atoms of different size overlap less well. A weaker bond breaks more easily, so the interhalogens react faster.']
        ],
        rules: [['Shape = arrangement of atoms only.', 'Electron-pair geometry counts lone pairs (trigonal bipyramidal for ClF₃); the shape ignores them (T-shaped).'], ['n in AXₙ is always odd.', 'Halogens have odd numbers of valence electrons; an odd number of bonds keeps all electrons paired, so interhalogens are diamagnetic.']],
        hooks: [['“1-3-5-7: linear, T, square pyramid, heaven’s pentagon”', 'AX, AX₃, AX₅, AX₇ shapes in order.'], ['Lone pairs love the equator', 'In trigonal bipyramidal arrangements lone pairs take equatorial positions (ClF₃, XeF₂).']],
        mist: ['Calling ClF₃ trigonal planar (it has two lone pairs: T-shaped).', 'Writing BrF₅ as trigonal bipyramidal (it has six electron pairs: square pyramidal).', 'Putting fluorine as the central atom, e.g. writing FCl₃.'],
        board: 'Interhalogens (definition, types with examples, shapes, properties) are a favourite 3- or 5-mark question; MCQs ask the shape or hybridisation of ClF₃, BrF₅ or IF₇.',
        ask: ['1 mark: the shape of ClF₃', '2 marks: what are interhalogen compounds? give two examples', '3 marks: give the structures of ClF₃ and IF₇ by VSEPR', '5 marks: interhalogen compounds: types, preparation, properties and structures'],
        lab: 'shapes'
      },
      {
        id: 'hoxo', icon: '🧴', name: 'Oxides and oxoacids of halogens', sec: '3.3.5 and 3.3.6',
        idea: '<p><b>Oxides.</b> Fluorine forms OF₂ and O₂F₂; since fluorine is more electronegative than oxygen, these are really <b>oxygen fluorides</b>, with fluorine −1 and oxygen positive (+2 in OF₂). The other halogens form oxides only by indirect methods, with the halogen in positive oxidation states: Cl₂O, ClO₂, Cl₂O₆, Cl₂O₇; Br₂O, BrO₂, BrO₃; I₂O₄, I₂O₅, I₄O₉. Most chlorine and bromine oxides are unstable, some explosive. I₂O₅, the most stable, is used to estimate CO.</p><p><b>Oxoacids.</b> Chlorine forms four: <b>hypochlorous HOCl (+1), chlorous HClO₂ (+3), chloric HClO₃ (+5) and perchloric HClO₄ (+7)</b>. Bromine and iodine form similar acids except the halous acid (HBrO₂, HIO₂ are not well known); iodine also forms H₅IO₆. Fluorine, which cannot show a positive state, forms only <b>HOF</b> (hypofluorous acid). In each acid the halogen is sp³ hybridised (counting lone pairs) and the acidic H is attached to oxygen.</p><p><b>Trends.</b> For one halogen, <b>acid strength rises</b> with the number of oxygen atoms: HOCl &lt; HClO₂ &lt; HClO₃ &lt; HClO₄. More O atoms pull electron density from the O–H bond and, more importantly, spread the negative charge of the anion over more oxygens, stabilising it; ClO₄⁻ is the most stable, so HClO₄ is the strongest acid. <b>Oxidising power</b> runs the other way: HOCl > HClO₂ > HClO₃ > HClO₄, because the least stable anion (OCl⁻) gives up oxygen most readily. For the same oxidation state, acid strength falls down the group: HOCl > HOBr > HOI.</p>',
        fig: FIG_HOXO, cap: 'The four oxoacids of chlorine. Each added O removes one lone pair from Cl and raises its oxidation state by 2; acid strength rises and oxidising power falls in the same direction.',
        f: [
          ['Oxygen fluorides', 'OF₂ (O +2, F −1) and O₂F₂; F is always −1'],
          ['Chlorine oxides', 'Cl₂O, ClO₂, Cl₂O₆, Cl₂O₇; ClO₂ bleaches paper pulp'],
          ['I₂O₅', 'Most stable halogen oxide; I₂O₅ + 5CO → I₂ + 5CO₂ (estimation of CO)'],
          ['Oxoacids of Cl', 'HOCl +1, HClO₂ +3, HClO₃ +5, HClO₄ +7'],
          ['Acid strength', 'HOCl &lt; HClO₂ &lt; HClO₃ &lt; HClO₄'],
          ['Oxidising power', 'HOCl > HClO₂ > HClO₃ > HClO₄'],
          ['Fluorine', 'Only HOF; F shows no positive oxidation state']
        ],
        rx: [
          ['2F₂ + 2NaOH → 2NaF + OF₂ + H₂O', 'Oxygen difluoride from dilute alkali'],
          ['2HgO + 2Cl₂ → HgCl₂·HgO + Cl₂O', 'Dichlorine monoxide'],
          ['I₂O₅ + 5CO → I₂ + 5CO₂', 'Estimation of carbon monoxide'],
          ['Cl₂ + H₂O → HCl + HOCl', 'Hypochlorous acid'],
          ['3HOCl → 2HCl + HClO₃', 'Disproportionation of HOCl on warming']
        ],
        ex: [
          ['Arrange HOCl, HClO₂, HClO₃ and HClO₄ in order of increasing acid strength and explain.', 'HOCl &lt; HClO₂ &lt; HClO₃ &lt; HClO₄. Each extra oxygen (i) withdraws electron density from the O–H bond, making the proton easier to remove, and (ii) lets the negative charge of the conjugate base spread over more oxygen atoms by resonance. ClO₄⁻, with the charge spread over four O atoms, is the most stable anion, so HClO₄ is the strongest acid.'],
          ['Why does fluorine form only one oxoacid?', 'Fluorine is the most electronegative element and has no d orbitals, so it cannot show positive oxidation states (+3, +5, +7) that the higher oxoacids need. It forms only HOF, in which F is −1 (and O is 0).']
        ],
        rules: [['More oxygen: stronger acid, weaker oxidiser.', 'HClO₄ is the strongest acid but the weakest oxidiser in the set.'], ['OF₂ is oxygen difluoride, not fluorine oxide.', 'Name the less electronegative element first; here that is oxygen.']],
        hooks: [['“Hypo-ous-ic-per: 1, 3, 5, 7”', 'Oxidation state of Cl in hypochlorous, chlorous, chloric, perchloric acid.'], ['Per = most', 'Perchloric acid: most oxygen, most acidic.']],
        mist: ['Saying HOCl is the strongest acid because it is the strongest oxidising agent.', 'Giving oxygen −2 in OF₂.', 'Writing HFO₃ or HFO₄ as oxoacids of fluorine.'],
        board: 'One-mark questions ask the strongest oxoacid of chlorine, the oxidation state of Cl in an acid, or why fluorine forms only HOF; the order of acid strength with reason is a 2- or 3-mark question.',
        ask: ['1 mark: the strongest acid among the oxoacids of chlorine', '2 marks: why does fluorine form only one oxoacid?', '3 marks: name the oxoacids of chlorine, give oxidation states and arrange them in order of acid strength']
      },
      {
        id: 'noble', icon: '✨', name: 'Noble gases: properties, xenon compounds and uses', sec: '3.4 and 3.4.1 (with the properties and compounds of the noble gases)',
        idea: '<p><b>Occurrence.</b> All the noble gases (He, Ne, Ar, Kr, Xe, Rn) occur in the atmosphere; argon is about 0.93% of air by volume.</p><p><b>Properties.</b> They have complete valence shells (ns² np⁶; He 1s²), so they are monatomic, colourless, odourless gases with very high ionisation enthalpies and almost no electron affinity. Their only attractions are weak van der Waals forces, which grow with atomic size: melting and boiling points rise down the group (helium has the lowest boiling point of any substance, about 4.2 K) and the heavier gases (Xe, Rn) are the most easily liquefied and the most soluble in water.</p><p><b>Compounds of xenon.</b> In 1962 Neil Bartlett made O₂⁺[PtF₆]⁻ from O₂ and PtF₆. Since the first ionisation enthalpy of xenon (1170 kJ mol⁻¹) is almost the same as that of O₂ (1175 kJ mol⁻¹), he tried xenon and obtained an orange-yellow solid, Xe⁺[PtF₆]⁻: the first noble gas compound. Only the heavier gases (Kr, Xe, Rn) form compounds, because their ionisation enthalpies are low enough.</p><p>Xenon combines directly with fluorine over a nickel catalyst at about 400 °C (673 K); the product depends on the proportions and pressure: <b>XeF₂</b> (xenon in excess), <b>XeF₄</b>, and <b>XeF₆</b> (large excess of F₂, high pressure, about 200 atm in the textbook). The fluorides are hydrolysed by water: XeF₆ completely gives <b>XeO₃</b> (an explosive solid) and HF; partial hydrolysis gives XeOF₄ and XeO₂F₂. XeF₆ reacts with the silica of glass in the same stepwise way. With strong alkali XeF₆ gives sodium perxenate, Na₄XeO₆, a very strong oxidising agent (it oxidises Mn²⁺ to MnO₄⁻).</p><p><b>Uses.</b> Helium: with oxygen in divers’ breathing mixtures (prevents the bends), inert atmosphere for arc welding, cryogenics (lowest boiling point), filling balloons (light, non-inflammable). Neon: advertising signs (red glow). Argon: inert atmosphere in filament bulbs (stops the filament from oxidising) and in welding. Krypton: fluorescent and flash bulbs; airport approach lights (penetrates fog). Xenon: fluorescent and flash bulbs, high-speed photographic flash, lasers. Radon: a source of gamma rays in radiotherapy (sealed capsules against cancerous growths).</p>',
        fig: FIG_XE, cap: 'Shapes of the xenon fluorides by VSEPR: XeF₂ linear (3 lone pairs, equatorial), XeF₄ square planar (2 lone pairs, above and below the plane), XeF₆ distorted octahedral (1 lone pair).',
        figs: [{ svg: FIG_XEO, cap: 'XeO₃ is pyramidal (sp³, one lone pair). XeOF₄ is square pyramidal (sp³d², one lone pair), with oxygen at the apex.' }],
        f: [
          ['Configuration', 'ns² np⁶ (He 1s²): complete octet, monatomic gases'],
          ['Bartlett’s reasoning', 'IE of O₂ (1175 kJ mol⁻¹) ≈ IE of Xe (1170 kJ mol⁻¹); O₂⁺[PtF₆]⁻ led to Xe⁺[PtF₆]⁻'],
          ['XeF₂', 'sp³d, linear, 3 lone pairs'],
          ['XeF₄', 'sp³d², square planar, 2 lone pairs'],
          ['XeF₆', 'sp³d³, distorted octahedral, 1 lone pair'],
          ['XeO₃ and XeOF₄', 'XeO₃: sp³, pyramidal. XeOF₄: sp³d², square pyramidal. XeOF₂: sp³d, T-shaped'],
          ['Most easily liquefied', 'Xe (and Rn): largest atoms, strongest van der Waals forces']
        ],
        rx: [
          ['O₂ + PtF₆ → O₂⁺[PtF₆]⁻ ;  Xe + PtF₆ → Xe⁺[PtF₆]⁻', 'Bartlett, 1962: the first noble gas compound'],
          ['Xe + F₂ → XeF₂', 'Ni catalyst, 400 °C, xenon in excess'],
          ['Xe + 2F₂ → XeF₄', 'Ni catalyst, 400 °C'],
          ['Xe + 3F₂ → XeF₆', 'Ni catalyst, 400 °C, 200 atm, large excess of F₂'],
          ['XeF₆ + 3H₂O → XeO₃ + 6HF', 'Complete hydrolysis'],
          ['XeF₆ + H₂O → XeOF₄ + 2HF ;  XeF₆ + 2H₂O → XeO₂F₂ + 4HF', 'Partial hydrolysis'],
          ['2XeF₂ + 2H₂O → 2Xe + 4HF + O₂', 'Hydrolysis of XeF₂'],
          ['6XeF₄ + 12H₂O → 4Xe + 2XeO₃ + 24HF + 3O₂', 'Hydrolysis of XeF₄ (disproportionation)'],
          ['2XeF₆ + SiO₂ → 2XeOF₄ + SiF₄', 'XeF₆ attacks silica (50 °C, sealed quartz vessel)'],
          ['2XeOF₄ + SiO₂ → 2XeO₂F₂ + SiF₄ ;  2XeO₂F₂ + SiO₂ → 2XeO₃ + SiF₄', 'Further steps on silica'],
          ['2XeF₆ + 16NaOH → Na₄XeO₆ + Xe + O₂ + 12NaF + 8H₂O', 'Sodium perxenate'],
          ['5XeO₆⁴⁻ + 2Mn²⁺ + 14H⁺ → 2MnO₄⁻ + 5XeO₃ + 7H₂O', 'Perxenate oxidises Mn²⁺ to permanganate']
        ],
        der: [
          {
            kind: 'Preparation', h: 'Preparation of the xenon fluorides and their hydrolysis',
            steps: [
              'Xenon and fluorine are heated together over a nickel catalyst at about 400 °C (673 K). The proportions and pressure decide which fluoride forms.',
              'With xenon in excess: Xe + F₂ → XeF₂. With more fluorine: Xe + 2F₂ → XeF₄. With a large excess of fluorine at high pressure (about 200 atm): Xe + 3F₂ → XeF₆.',
              'All three are colourless crystalline solids that react with water. XeF₆ is hydrolysed completely to xenon trioxide: XeF₆ + 3H₂O → XeO₃ + 6HF (partial hydrolysis gives XeOF₄ and XeO₂F₂).',
              'XeF₂ is hydrolysed to xenon: 2XeF₂ + 2H₂O → 2Xe + 4HF + O₂; XeF₄ disproportionates: 6XeF₄ + 12H₂O → 4Xe + 2XeO₃ + 24HF + 3O₂.'
            ],
            res: 'Xe + nF₂ → XeF₂ₙ (Ni, 400 °C; ratio and pressure decide n); XeF₆ + 3H₂O → XeO₃ + 6HF.'
          }
        ],
        ex: [
          ['Deduce the shape of XeF₄ by VSEPR theory.', 'Xe has 8 valence electrons. Four form bonds with four F atoms; 4 electrons remain as 2 lone pairs. 4 bp + 2 lp = 6 electron pairs: sp³d², octahedral arrangement. The two lone pairs repel most when they are 180° apart, so they sit above and below the plane, and the four F atoms lie in a square: <b>square planar</b>.'],
          ['What mass of XeO₃ is formed by complete hydrolysis of 2.453 g of XeF₆ (M = 245.3 g mol⁻¹)? What mass of HF forms with it?', 'XeF₆ + 3H₂O → XeO₃ + 6HF.<br>Moles of XeF₆ = 2.453 ÷ 245.3 = 0.01 mol.<br>XeO₃: 0.01 × 179.3 = <b>1.793 g</b>. HF: 0.06 mol × 20 = <b>1.2 g</b>.']
        ],
        rules: [['Count Xe’s 8 valence electrons, subtract those used in bonds, halve the rest for lone pairs.', 'XeF₂: 3 lp; XeF₄: 2 lp; XeF₆: 1 lp; XeO₃: double bonds use 2 electrons each, leaving 1 lp.'], ['Only Kr, Xe and Rn form compounds, and only with F and O.', 'Their ionisation enthalpies are low enough; F and O are electronegative enough.']],
        hooks: [['“2-4-6 → 3-2-1”', 'XeF₂, XeF₄, XeF₆ have 3, 2 and 1 lone pairs: linear, square planar, distorted octahedral.'], ['Bartlett’s oxygen hint', 'O₂ and Xe have almost the same ionisation enthalpy.']],
        mist: ['Calling XeF₄ tetrahedral (it has 2 lone pairs: square planar).', 'Writing XeF₆ as a regular octahedron; the lone pair distorts it.', 'Writing XeF₆ + 3H₂O → XeO₃ + 3H₂ + 3F₂ (the products are XeO₃ and 6HF).'],
        board: 'Xenon fluorides (preparation, hydrolysis, structures) are a top 5-mark question; uses of He, Ne, Ar are 2-mark questions; MCQs ask the hybridisation or shape of a xenon compound, the products of hydrolysis of XeF₆ and the most easily liquefied gas.',
        ask: ['1 mark: the shape of XeF₄', '1 mark: products of complete hydrolysis of XeF₆', '2 marks: give the uses of helium', '5 marks: how are XeF₂, XeF₄ and XeF₆ prepared? give their structures'],
        lab: 'shapes'
      }
    ],

    sheet: [
      {
        h: 'Industrial processes and key preparations', head: ['Process', 'Reaction', 'Conditions'],
        rows: [
          ['Haber (NH₃)', 'N₂ + 3H₂ ⇌ 2NH₃, ΔH = −92.4 kJ', 'Fe with K₂O, Al₂O₃ promoters; 750 K; 200 atm; NH₃ liquefied, gases recycled'],
          ['Ostwald (HNO₃)', '4NH₃ + 5O₂ → 4NO + 6H₂O; 2NO + O₂ → 2NO₂; 3NO₂ + H₂O → 2HNO₃ + NO', 'Pt gauze about 1275 K; NH₃ : air = 1 : 10; NO recycled'],
          ['Contact (H₂SO₄)', '2SO₂ + O₂ ⇌ 2SO₃; SO₃ + H₂SO₄ → H₂S₂O₇; H₂S₂O₇ + H₂O → 2H₂SO₄', 'V₂O₅; 720 K; 2 bar; gases purified and dried first'],
          ['Electrolysis of brine (Cl₂)', '2NaCl + 2H₂O → 2NaOH + H₂ + Cl₂', 'Cl₂ at the anode, H₂ at the cathode'],
          ['Deacon (Cl₂)', '4HCl + O₂ → 2Cl₂ + 2H₂O', 'Copper chloride catalyst, about 400 °C'],
          ['Ozone', '3O₂ ⇌ 2O₃ (endothermic)', 'Silent electric discharge through dry O₂; about 10% O₃'],
          ['Xenon fluorides', 'Xe + F₂ → XeF₂; Xe + 2F₂ → XeF₄; Xe + 3F₂ → XeF₆', 'Ni catalyst, 400 °C; ratio and pressure decide the product (XeF₆ at about 200 atm)'],
          ['Phosphine', 'P₄ + 3NaOH + 3H₂O → 3NaH₂PO₂ + PH₃', 'Boiling conc. NaOH, inert atmosphere (CO₂)']
        ]
      },
      {
        h: 'Shapes and hybridisation', head: ['Species', 'Hybridisation (lone pairs)', 'Shape'],
        rows: [
          ['NH₃, PH₃, PCl₃', 'sp³ (1)', 'Pyramidal (NH₃ 107°, PH₃ 93.5°)'],
          ['PCl₅', 'sp³d (0)', 'Trigonal bipyramidal (axial 240 pm, equatorial 202 pm)'],
          ['HNO₃', 'sp² on N', 'Planar'],
          ['O₃, SO₂', 'sp² (1)', 'Bent (about 117°, 119.5°)'],
          ['H₂SO₄, oxoacids of P', 'sp³ (0)', 'Tetrahedral around S or P'],
          ['ClF, ICl', 'sp³ (3)', 'Linear'],
          ['ClF₃, BrF₃', 'sp³d (2)', 'T-shaped'],
          ['BrF₅, IF₅', 'sp³d² (1)', 'Square pyramidal'],
          ['IF₇', 'sp³d³ (0)', 'Pentagonal bipyramidal'],
          ['XeF₂', 'sp³d (3)', 'Linear'],
          ['XeF₄', 'sp³d² (2)', 'Square planar'],
          ['XeF₆', 'sp³d³ (1)', 'Distorted octahedral'],
          ['XeO₃', 'sp³ (1)', 'Pyramidal'],
          ['XeOF₄', 'sp³d² (1)', 'Square pyramidal'],
          ['XeOF₂', 'sp³d (2)', 'T-shaped']
        ]
      },
      {
        h: 'Oxoacids at a glance', head: ['Acid', 'Oxidation state', 'Basicity or note'],
        rows: [
          ['H₃PO₂ hypophosphorous', '+1', 'Monobasic; 2 P–H, strong reducer'],
          ['H₃PO₃ orthophosphorous', '+3', 'Dibasic; 1 P–H, reducer'],
          ['H₄P₂O₆ hypophosphoric', '+4', 'Tetrabasic; P–P bond'],
          ['H₃PO₄ orthophosphoric', '+5', 'Tribasic; not reducing'],
          ['H₄P₂O₇ pyrophosphoric', '+5', 'Tetrabasic; P–O–P bridge'],
          ['H₂SO₄ sulphuric', '+6', 'Dibasic'],
          ['H₂S₂O₇ pyrosulphuric (oleum)', '+6', 'Dibasic; S–O–S bridge'],
          ['H₂SO₅ Caro’s acid', '+6', 'Peroxomonosulphuric; one O–O'],
          ['H₂S₂O₈ Marshall’s acid', '+6', 'Peroxodisulphuric; S–O–O–S'],
          ['HOCl, HClO₂, HClO₃, HClO₄', '+1, +3, +5, +7', 'Acid strength rises, oxidising power falls in this order'],
          ['HNO₂, HNO₃', '+3, +5', 'Monobasic']
        ]
      },
      {
        h: 'Trends to remember',
        rows: [
          ['Group 15 hydrides', 'Basicity, stability, bond angle: NH₃ > PH₃ > AsH₃ > SbH₃ > BiH₃; reducing power the reverse'],
          ['Group 16 hydrides', 'Stability: H₂O > H₂S > H₂Se > H₂Te; acid strength the reverse'],
          ['Hydrogen halides', 'Acid strength and reducing power: HI > HBr > HCl > HF; thermal stability the reverse; HF highest b.p.'],
          ['Halogens', 'Oxidising power F₂ > Cl₂ > Br₂ > I₂; electron affinity Cl > F > Br > I; bond enthalpy Cl₂ > Br₂ > F₂ > I₂'],
          ['Inert pair effect', 'Lower state (group state − 2) more stable down the group: Bi(III), Po(IV)'],
          ['Noble gases', 'm.p., b.p., size and ease of liquefaction rise He → Rn; ionisation enthalpy falls']
        ]
      },
      {
        h: 'Tests, colours and uses',
        rows: [
          ['NH₃', 'White fumes with HCl; deep blue [Cu(NH₃)₄]²⁺ with Cu²⁺'],
          ['NO₂ / N₂O₄', 'Brown gas / colourless; N₂O₃ blue solid'],
          ['SO₂', 'Decolourises acidified KMnO₄; turns acidified K₂Cr₂O₇ green'],
          ['SO₄²⁻', 'White BaSO₄ with BaCl₂, insoluble in HCl'],
          ['O₃', 'Liberates I₂ from KI; blackens silver; PbS → PbSO₄'],
          ['Cl⁻', 'White AgCl with AgNO₃, soluble in NH₃'],
          ['Noble gas uses', 'He: balloons, diving, cryogenics; Ne: signs; Ar: bulbs, welding; Kr: airport lights; Xe: flash lamps; Rn: radiotherapy']
        ]
      }
    ],

    labs: [
      {
        id: 'pbal', icon: '⚖️', title: 'Equation balancing lab', desc: 'Balance fourteen reactions from this unit: the Ostwald step, copper and magnesium with nitric acid, phosphine, PCl₅, pyrites, chlorine and the xenon fluorides. Smallest whole numbers only.', type: 'balance',
        eqs: [
          { s: [['NH₃', { N: 1, H: 3 }], ['O₂', { O: 2 }]], p: [['NO', { N: 1, O: 1 }], ['H₂O', { H: 2, O: 1 }]], ans: [4, 5, 4, 6], note: 'Ostwald process, step 1: Pt gauze, about 1275 K.' },
          { s: [['Cu', { Cu: 1 }], ['HNO₃', { H: 1, N: 1, O: 3 }]], p: [['Cu(NO₃)₂', { Cu: 1, N: 2, O: 6 }], ['NO', { N: 1, O: 1 }], ['H₂O', { H: 2, O: 1 }]], ans: [3, 8, 3, 2, 4], note: 'Copper with dilute nitric acid gives nitric oxide.' },
          { s: [['Cu', { Cu: 1 }], ['HNO₃', { H: 1, N: 1, O: 3 }]], p: [['Cu(NO₃)₂', { Cu: 1, N: 2, O: 6 }], ['NO₂', { N: 1, O: 2 }], ['H₂O', { H: 2, O: 1 }]], ans: [1, 4, 1, 2, 2], note: 'Copper with concentrated nitric acid gives brown NO₂.' },
          { s: [['Mg', { Mg: 1 }], ['HNO₃', { H: 1, N: 1, O: 3 }]], p: [['Mg(NO₃)₂', { Mg: 1, N: 2, O: 6 }], ['N₂O', { N: 2, O: 1 }], ['H₂O', { H: 2, O: 1 }]], ans: [4, 10, 4, 1, 5], note: 'An active metal with dilute nitric acid gives nitrous oxide.' },
          { s: [['P₄', { P: 4 }], ['NaOH', { Na: 1, O: 1, H: 1 }], ['H₂O', { H: 2, O: 1 }]], p: [['NaH₂PO₂', { Na: 1, H: 2, P: 1, O: 2 }], ['PH₃', { P: 1, H: 3 }]], ans: [1, 3, 3, 3, 1], note: 'Preparation of phosphine: a disproportionation of phosphorus.' },
          { s: [['Ca₃P₂', { Ca: 3, P: 2 }], ['H₂O', { H: 2, O: 1 }]], p: [['Ca(OH)₂', { Ca: 1, O: 2, H: 2 }], ['PH₃', { P: 1, H: 3 }]], ans: [1, 6, 3, 2], note: 'The phosphine of the Holmes signal.' },
          { s: [['PCl₅', { P: 1, Cl: 5 }], ['H₂O', { H: 2, O: 1 }]], p: [['H₃PO₄', { H: 3, P: 1, O: 4 }], ['HCl', { H: 1, Cl: 1 }]], ans: [1, 4, 1, 5], note: 'Complete hydrolysis of PCl₅.' },
          { s: [['FeS₂', { Fe: 1, S: 2 }], ['O₂', { O: 2 }]], p: [['Fe₂O₃', { Fe: 2, O: 3 }], ['SO₂', { S: 1, O: 2 }]], ans: [4, 11, 2, 8], note: 'Roasting iron pyrites: the SO₂ for the contact process.' },
          { s: [['Cu', { Cu: 1 }], ['H₂SO₄', { H: 2, S: 1, O: 4 }]], p: [['CuSO₄', { Cu: 1, S: 1, O: 4 }], ['SO₂', { S: 1, O: 2 }], ['H₂O', { H: 2, O: 1 }]], ans: [1, 2, 1, 1, 2], note: 'Hot concentrated sulphuric acid as an oxidising agent.' },
          { s: [['MnO₂', { Mn: 1, O: 2 }], ['HCl', { H: 1, Cl: 1 }]], p: [['MnCl₂', { Mn: 1, Cl: 2 }], ['Cl₂', { Cl: 2 }], ['H₂O', { H: 2, O: 1 }]], ans: [1, 4, 1, 1, 2], note: 'Laboratory preparation of chlorine.' },
          { s: [['KMnO₄', { K: 1, Mn: 1, O: 4 }], ['HCl', { H: 1, Cl: 1 }]], p: [['KCl', { K: 1, Cl: 1 }], ['MnCl₂', { Mn: 1, Cl: 2 }], ['Cl₂', { Cl: 2 }], ['H₂O', { H: 2, O: 1 }]], ans: [2, 16, 2, 2, 5, 8], note: 'Chlorine from permanganate, without heating.' },
          { s: [['Cl₂', { Cl: 2 }], ['NaOH', { Na: 1, O: 1, H: 1 }]], p: [['NaCl', { Na: 1, Cl: 1 }], ['NaClO₃', { Na: 1, Cl: 1, O: 3 }], ['H₂O', { H: 2, O: 1 }]], ans: [3, 6, 5, 1, 3], note: 'Chlorine with hot concentrated alkali gives chlorate.' },
          { s: [['XeF₆', { Xe: 1, F: 6 }], ['H₂O', { H: 2, O: 1 }]], p: [['XeO₃', { Xe: 1, O: 3 }], ['HF', { H: 1, F: 1 }]], ans: [1, 3, 1, 6], note: 'Complete hydrolysis of XeF₆.' },
          { s: [['XeF₄', { Xe: 1, F: 4 }], ['H₂O', { H: 2, O: 1 }]], p: [['Xe', { Xe: 1 }], ['XeO₃', { Xe: 1, O: 3 }], ['HF', { H: 1, F: 1 }], ['O₂', { O: 2 }]], ans: [6, 12, 4, 2, 24, 3], note: 'Hydrolysis of XeF₄: the hardest one. Balance Xe and F first, then O.' }
        ]
      },
      {
        id: 'pcalc', icon: '🧮', title: 'Process calculator', desc: 'Fresh numbers every time: ammonia from the Haber process, nitric acid from ammonia, sulphuric acid from sulphur or pyrites, ozone by iodine, chlorine from oxidising agents, and the hydrolysis of XeF₆.', type: 'calc',
        gens: [
          { name: 'Haber process yield', gen: function (R) {
            var m = R.pick([14, 28, 42, 56, 70, 84, 112, 140]), p = R.pick([10, 15, 20, 25, 30, 40, 50]), n = m * 1000 / MM.N2, nh = 2 * n * p / 100, kg = nh * MM.NH3 / 1000;
            return { q: '<b>' + m + ' kg</b> of nitrogen is passed through a Haber converter with excess hydrogen, and <b>' + p + '%</b> of it is converted. Find the mass of ammonia formed in kg. (N = 14, H = 1)', ans: kg, unit: 'kg', dp: 2,
              steps: 'N₂ + 3H₂ ⇌ 2NH₃: 1 mol N₂ gives 2 mol NH₃.<br>Moles of N₂ = ' + m + ' 000 g ÷ 28 g mol⁻¹ = ' + fm(n, 2) + ' mol.<br>NH₃ if all reacted = ' + fm(2 * n, 2) + ' mol; at ' + p + '% = ' + fm(nh, 2) + ' mol.<br>Mass = ' + fm(nh, 2) + ' × 17 g = <b>' + fm(kg, 2) + ' kg</b>.' }; } },
          { name: 'Ostwald process: nitric acid', gen: function (R) {
            var m = R.pick([17, 34, 51, 68, 85, 170]), p = R.pick([80, 85, 90, 95, 100]), n = m * 1000 / MM.NH3, kg = n * p / 100 * MM.HNO3 / 1000;
            return { q: '<b>' + m + ' kg</b> of ammonia is converted to nitric acid by the Ostwald process with an overall efficiency of <b>' + p + '%</b>. What mass of HNO₃ is obtained, in kg? (H = 1, N = 14, O = 16)', ans: kg, unit: 'kg', dp: 2,
              steps: 'Overall: NH₃ + 2O₂ → HNO₃ + H₂O, so 1 mol NH₃ gives 1 mol HNO₃ (the NO from the last step is recycled).<br>Moles of NH₃ = ' + m + ' 000 ÷ 17 = ' + fm(n, 2) + ' mol.<br>HNO₃ = ' + fm(n, 2) + ' × ' + p + '/100 = ' + fm(n * p / 100, 2) + ' mol.<br>Mass = ' + fm(n * p / 100, 2) + ' × 63 g = <b>' + fm(kg, 2) + ' kg</b>.' }; } },
          { name: 'Contact process: sulphuric acid', gen: function (R) {
            var py = R.int(0, 1), p = R.pick([80, 85, 90, 95, 100]), m, n, a, kg, src;
            if (py) { m = R.pick([60, 120, 240, 360, 600]); n = m * 1000 / MM.FeS2; a = 2 * n; src = 'iron pyrites, FeS₂'; }
            else { m = R.pick([16, 32, 48, 64, 80, 160, 320]); n = m * 1000 / MM.S; a = n; src = 'sulphur'; }
            kg = a * p / 100 * MM.H2SO4 / 1000;
            return { q: '<b>' + m + ' kg</b> of ' + src + ' is used to make sulphuric acid by the contact process with an overall yield of <b>' + p + '%</b>. Find the mass of H₂SO₄ formed, in kg. (H = 1, O = 16, S = 32, Fe = 56)', ans: kg, unit: 'kg', dp: 2,
              steps: (py ? '4FeS₂ + 11O₂ → 2Fe₂O₃ + 8SO₂, so 1 mol FeS₂ gives 2 mol SO₂ and finally 2 mol H₂SO₄.<br>Moles of FeS₂ = ' + m + ' 000 ÷ 120 = ' + fm(n, 2) + ' mol → H₂SO₄ = ' + fm(a, 2) + ' mol.' : 'S → SO₂ → SO₃ → H₂SO₄: 1 mol S gives 1 mol H₂SO₄.<br>Moles of S = ' + m + ' 000 ÷ 32 = ' + fm(n, 2) + ' mol → H₂SO₄ = ' + fm(a, 2) + ' mol.') +
                '<br>At ' + p + '%: ' + fm(a * p / 100, 2) + ' mol × 98 g = <b>' + fm(kg, 2) + ' kg</b>.' }; } },
          { name: 'Ozone estimated by iodine', gen: function (R) {
            var V = R.pick([0.5, 1, 2, 2.5, 5]), g = R.pick([0.127, 0.254, 0.381, 0.508, 0.635]), n = g / MM.I2, v = n * 22.4, pc = v / V * 100;
            return { q: 'A sample of <b>' + V + ' L</b> of ozonised oxygen (at STP) is passed through excess KI solution and liberates <b>' + g + ' g</b> of iodine. Find the percentage of ozone by volume. (I = 127; 1 mol of gas at STP = 22.4 L)', ans: pc, unit: '%', dp: 3,
              steps: 'O₃ + 2KI + H₂O → 2KOH + I₂ + O₂: 1 mol O₃ gives 1 mol I₂.<br>Moles of I₂ = ' + g + ' ÷ 254 = ' + fm(n, 4) + ' mol = moles of O₃.<br>Volume of O₃ = ' + fm(n, 4) + ' × 22.4 = ' + fm(v, 4) + ' L.<br>Percentage = ' + fm(v, 4) + ' ÷ ' + V + ' × 100 = <b>' + fm(pc, 3) + '%</b>.' }; } },
          { name: 'Chlorine from an oxidising agent', gen: function (R) {
            var k = R.int(0, 1), g, n, c, v;
            if (k) { g = R.pick([1.58, 3.16, 4.74, 7.9, 15.8]); n = g / MM.KMnO4; c = n * 5 / 2; }
            else { g = R.pick([4.35, 8.7, 17.4, 26.1, 43.5]); n = g / MM.MnO2; c = n; }
            v = c * 22.4;
            return { q: '<b>' + g + ' g</b> of ' + (k ? 'potassium permanganate' : 'manganese dioxide') + ' reacts completely with excess concentrated HCl. What volume of chlorine is formed at STP, in litres? (K = 39, Mn = 55, O = 16)', ans: v, unit: 'L', dp: 3,
              steps: (k ? '2KMnO₄ + 16HCl → 2KCl + 2MnCl₂ + 5Cl₂ + 8H₂O: 2 mol KMnO₄ give 5 mol Cl₂.<br>Moles of KMnO₄ = ' + g + ' ÷ 158 = ' + fm(n, 4) + ' mol → Cl₂ = ' + fm(n, 4) + ' × 5/2 = ' + fm(c, 4) + ' mol.' : 'MnO₂ + 4HCl → MnCl₂ + Cl₂ + 2H₂O: 1 mol MnO₂ gives 1 mol Cl₂.<br>Moles of MnO₂ = ' + g + ' ÷ 87 = ' + fm(n, 4) + ' mol = moles of Cl₂.') +
                '<br>Volume = ' + fm(c, 4) + ' × 22.4 = <b>' + fm(v, 3) + ' L</b>.' }; } },
          { name: 'Hydrolysis of XeF₆', gen: function (R) {
            var g = R.pick([2.453, 4.906, 7.359, 12.265, 24.53]), n = g / MM.XeF6, k = R.int(0, 1), a = k ? n * MM.XeO3 : 6 * n * MM.HF;
            return { q: '<b>' + g + ' g</b> of XeF₆ is completely hydrolysed by water. Find the mass of ' + (k ? 'XeO₃' : 'HF') + ' formed, in grams. (Xe = 131.3, F = 19, O = 16, H = 1)', ans: a, unit: 'g', dp: 3,
              steps: 'XeF₆ + 3H₂O → XeO₃ + 6HF.<br>Moles of XeF₆ = ' + g + ' ÷ 245.3 = ' + fm(n, 3) + ' mol.<br>' + (k ? 'XeO₃ = ' + fm(n, 3) + ' mol × 179.3 g = <b>' + fm(a, 3) + ' g</b>.' : 'HF = 6 × ' + fm(n, 3) + ' = ' + fm(6 * n, 3) + ' mol × 20 g = <b>' + fm(a, 3) + ' g</b>.') }; } }
        ]
      },
      {
        id: 'shapes', icon: '🔷', title: 'Shape sorter: interhalogens, xenon compounds and hydrides', desc: 'Put each molecule or ion under its shape. Count the bond pairs and lone pairs on the central atom first, then let the lone pairs decide the shape.', type: 'sort',
        cats: ['Linear', 'Pyramidal', 'T-shaped', 'Square planar', 'Square pyramidal'],
        items: [
          ['ClF', 0, 'Cl has 1 bond pair and 3 lone pairs (sp³); two atoms always make a straight line.'],
          ['XeF₂', 0, '2 bond pairs and 3 lone pairs (sp³d); the three lone pairs sit at the equator, so F–Xe–F is straight.'],
          ['ICl', 0, 'An AX interhalogen: 1 bond pair, 3 lone pairs, linear.'],
          ['NH₃', 1, '3 bond pairs and 1 lone pair on N (sp³): pyramidal, 107°.'],
          ['PCl₃', 1, '3 bond pairs and 1 lone pair on P (sp³): pyramidal.'],
          ['XeO₃', 1, 'Three Xe=O bonds and 1 lone pair (sp³): pyramidal.'],
          ['PH₃', 1, '3 bond pairs and 1 lone pair: pyramidal, 93.5°.'],
          ['ClF₃', 2, '3 bond pairs and 2 lone pairs (sp³d); both lone pairs go equatorial, leaving a T.'],
          ['BrF₃', 2, 'An AX₃ interhalogen like ClF₃: sp³d with 2 lone pairs, T-shaped.'],
          ['XeOF₂', 2, '3 atoms bonded and 2 lone pairs on Xe (sp³d): T-shaped.'],
          ['XeF₄', 3, '4 bond pairs and 2 lone pairs (sp³d²); the lone pairs sit opposite each other, leaving a square.'],
          ['ICl₄⁻', 3, 'I has 7 + 1 = 8 electrons: 4 bond pairs and 2 lone pairs (sp³d²), square planar like XeF₄.'],
          ['BrF₅', 4, '5 bond pairs and 1 lone pair (sp³d²): square pyramidal.'],
          ['IF₅', 4, 'An AX₅ interhalogen: sp³d² with 1 lone pair, square pyramidal.'],
          ['XeOF₄', 4, '5 atoms bonded and 1 lone pair (sp³d²): square pyramidal, O at the apex.']
        ]
      },
      {
        id: 'basic', icon: '🧴', title: 'Basicity sorter for oxoacids', desc: 'Sort each acid by how many replaceable hydrogens it has. Only H on oxygen (–OH) counts; H bonded to P is not acidic.', type: 'sort',
        cats: ['Monobasic', 'Dibasic', 'Tribasic', 'Tetrabasic'],
        items: [
          ['H₃PO₂', 0, 'Hypophosphorous acid has one P–OH and two P–H bonds, so only one H is replaceable.'],
          ['HNO₃', 0, 'One O–H group: monobasic.'],
          ['HClO₄', 0, 'Perchloric acid has one O–H group: monobasic (and the strongest oxoacid of chlorine).'],
          ['HPO₃', 0, 'Metaphosphoric acid has one P–OH group: monobasic.'],
          ['H₃PO₃', 1, 'Two P–OH and one P–H: dibasic, so there is no Na₃PO₃.'],
          ['H₂SO₄', 1, 'Two S–OH groups: forms bisulphates and sulphates.'],
          ['H₂S₂O₇', 1, 'Oleum has two S–OH groups, one on each S: dibasic.'],
          ['H₂S₂O₈', 1, 'Marshall’s acid has two S–OH groups: dibasic.'],
          ['H₃PO₄', 2, 'Three P–OH groups: tribasic.'],
          ['H₄P₂O₇', 3, 'Two P atoms each with two P–OH groups: tetrabasic.'],
          ['H₄P₂O₆', 3, 'Hypophosphoric acid also has four P–OH groups: tetrabasic.']
        ]
      },
      {
        id: 'contact', icon: '🏭', title: 'Put the contact process in order', desc: 'Drag the six stages of the manufacture of sulphuric acid into the right order.', type: 'order',
        items: [
          'Burn sulphur, or roast iron pyrites, in air to make SO₂',
          'Remove dust and arsenic compounds that would poison the catalyst',
          'Dry the gases by passing them through concentrated H₂SO₄',
          'Oxidise SO₂ to SO₃ over V₂O₅ at about 720 K and 2 bar',
          'Absorb SO₃ in 98% H₂SO₄ to form oleum, H₂S₂O₇',
          'Dilute the oleum with water to get H₂SO₄ of the strength needed'
        ],
        done: 'Right: SO₂ is made, cleaned, dried, oxidised over V₂O₅, absorbed as oleum and diluted. In the exam, write an equation for steps 1, 4, 5 and 6.'
      }
    ],

    quiz: [
      { t: 'MCQ', q: 'Which hydride of group 15 is the strongest base?', o: ['PH₃', 'NH₃', 'AsH₃', 'BiH₃'], a: 1, why: 'Basicity falls down the group; the lone pair of N in NH₃ is in a small, compact orbital and is most available to an acid.', topic: 'g15' },
      { t: 'MCQ', q: 'The inert pair effect is most pronounced for', o: ['N', 'P', 'Sb', 'Bi'], a: 3, why: 'The ns² pair is most reluctant to bond in the heaviest element, bismuth, so Bi(III) is more stable than Bi(V).', topic: 'g15' },
      { t: 'MCQ', q: 'The catalyst used in the Haber process is', o: ['Fe with K₂O and Al₂O₃', 'Pt gauze', 'V₂O₅', 'Ni'], a: 0, why: 'Finely divided iron is the catalyst; K₂O and Al₂O₃ are promoters. Pt gauze is used in the Ostwald process and V₂O₅ in the contact process.', topic: 'nitrogen' },
      { t: 'MCQ', q: 'When copper is heated with concentrated HNO₃ it produces', o: ['Cu(NO₃)₂, NO and NO₂', 'Cu(NO₃)₂ and N₂O', 'Cu(NO₃)₂ and NO₂', 'Cu(NO₃)₂ and NO'], a: 2, why: 'Cu + 4HNO₃ (conc.) → Cu(NO₃)₂ + 2NO₂ + 2H₂O. Dilute acid would give NO.', topic: 'nitric' },
      { t: 'MCQ', q: 'Which metal is rendered passive by concentrated nitric acid?', o: ['Al', 'Cu', 'Zn', 'Mg'], a: 0, why: 'Concentrated HNO₃ forms a thin protective oxide layer on Al (also Fe, Co, Ni, Cr), so the metal stops reacting.', topic: 'nitric' },
      { t: 'MCQ', q: 'White phosphorus is boiled with concentrated NaOH in an inert atmosphere. The products are', o: ['NaH₂PO₂ and PH₃', 'Na₃PO₄ and H₂', 'NaH₂PO₄ and PH₃', 'Na₃P and H₂O'], a: 0, why: 'P₄ + 3NaOH + 3H₂O → 3NaH₂PO₂ + PH₃: phosphorus disproportionates to +1 and −3.', topic: 'phos' },
      { t: 'MCQ', q: 'The basicity of orthophosphorous acid, H₃PO₃, is', o: ['1', '2', '3', '4'], a: 1, why: 'H₃PO₃ has two P–OH groups and one P–H bond; only the H atoms on oxygen are replaceable.', topic: 'poxo' },
      { t: 'MCQ', q: 'Which oxoacid of phosphorus is the strongest reducing agent?', o: ['H₃PO₄', 'H₄P₂O₇', 'H₃PO₃', 'H₃PO₂'], a: 3, why: 'H₃PO₂ has two P–H bonds, the most of any of these acids; P–H bonds make an oxoacid reducing.', topic: 'poxo' },
      { t: 'MCQ', q: 'Hydrolysis of PCl₃ gives', o: ['H₃PO₄ and HCl', 'POCl₃ and HCl', 'H₃PO₃ and HCl', 'HPO₃ and HCl'], a: 2, why: 'PCl₃ + 3H₂O → H₃PO₃ + 3HCl; phosphorus stays in the +3 state.', topic: 'pcl' },
      { t: 'MCQ', q: 'The shape of the ozone molecule is', o: ['linear', 'bent', 'triangular ring', 'tetrahedral'], a: 1, why: 'The central O has two bonding regions and one lone pair (sp²), so O₃ is bent with an angle of about 117°.', topic: 'g16' },
      { t: 'MCQ', q: 'Rhombic sulphur changes into monoclinic sulphur at', o: ['96 °C (369 K)', '119 °C', '444 °C', '200 °C'], a: 0, why: '96 °C is the transition temperature; monoclinic sulphur is stable from there up to its melting point.', topic: 'sulphur' },
      { t: 'MCQ', q: 'The catalyst used in the contact process is', o: ['Fe with Mo', 'V₂O₅', 'NO', 'CuCl₂'], a: 1, why: 'SO₂ is oxidised to SO₃ over vanadium pentoxide at about 720 K and 2 bar.', topic: 'h2so4' },
      { t: 'MCQ', q: 'The chemical formula of oleum is', o: ['H₂SO₅', 'H₂S₂O₈', 'H₂S₂O₇', 'H₂SO₃'], a: 2, why: 'SO₃ absorbed in H₂SO₄ gives oleum, H₂S₂O₇ (pyrosulphuric acid).', topic: 'h2so4' },
      { t: 'MCQ', q: 'Which halogen has the highest electron affinity?', o: ['F', 'Cl', 'Br', 'I'], a: 1, why: 'Fluorine’s small, crowded 2p shell repels the incoming electron, so chlorine releases the most energy.', topic: 'g17' },
      { t: 'MCQ', q: 'The strongest acid among the hydrogen halides is', o: ['HF', 'HCl', 'HBr', 'HI'], a: 3, why: 'The H–I bond is the longest and weakest, so HI ionises most easily.', topic: 'hcl' },
      { t: 'MCQ', q: 'The shape of ClF₃ is', o: ['T-shaped', 'trigonal planar', 'pyramidal', 'see-saw'], a: 0, why: 'Cl has 3 bond pairs and 2 lone pairs (sp³d); the lone pairs take equatorial positions, leaving a T shape.', topic: 'inter' },
      { t: 'MCQ', q: 'The strongest acid among the oxoacids of chlorine is', o: ['HOCl', 'HClO₂', 'HClO₃', 'HClO₄'], a: 3, why: 'The negative charge of ClO₄⁻ is spread over four oxygens, making it the most stable anion and HClO₄ the strongest acid.', topic: 'hoxo' },
      { t: 'MCQ', q: 'The hybridisation of xenon in XeF₄ is', o: ['sp³', 'sp³d', 'sp³d²', 'sp³d³'], a: 2, why: '4 bond pairs + 2 lone pairs = 6 electron pairs: sp³d², square planar.', topic: 'noble' },
      { t: 'MCQ', q: 'The most easily liquefiable noble gas is', o: ['He', 'Ne', 'Ar', 'Xe'], a: 3, why: 'Xenon (of the four) has the largest, most polarisable atoms and the strongest van der Waals forces.', topic: 'noble' },
      { t: 'MCQ', q: 'Complete hydrolysis of XeF₆ gives', o: ['XeO₃', 'XeOF₄', 'XeO₂F₂', 'XeO₄'], a: 0, why: 'XeF₆ + 3H₂O → XeO₃ + 6HF. XeOF₄ and XeO₂F₂ come from partial hydrolysis.', topic: 'noble' },
      { t: 'AR', as: 'Nitrogen is chemically inert at room temperature.', re: 'The N≡N triple bond has a very high bond enthalpy (946 kJ mol⁻¹).', a: 0, why: 'Both are true, and the strong triple bond, which takes a lot of energy to break, is the reason nitrogen reacts so little.', topic: 'nitrogen' },
      { t: 'AR', as: 'HF is a weaker acid than HCl.', re: 'Fluorine is less electronegative than chlorine.', a: 2, why: 'The assertion is true (the H–F bond is very strong), but the reason is false: fluorine is the most electronegative element.', topic: 'hcl' },
      { t: 'AR', as: 'Fluorine forms the oxoacids HFO₂, HFO₃ and HFO₄, like chlorine.', re: 'Fluorine has no d orbitals and cannot show positive oxidation states.', a: 3, why: 'The assertion is false: fluorine forms only HOF. The reason is true and explains why.', topic: 'hoxo' },
      { t: 'AR', as: 'Helium is used to fill balloons.', re: 'Helium has a completely filled 1s orbital.', a: 1, why: 'Both statements are true, but helium is used in balloons because it is light and non-inflammable, not because of its configuration.', topic: 'noble' },
      { t: 'AR', as: 'The bleaching action of sulphur dioxide is temporary.', re: 'SO₂ bleaches by reduction, and air slowly re-oxidises the colourless product.', a: 0, why: 'Both are true, and re-oxidation by air is exactly why the colour returns.', topic: 'sulphur' },

      { t: 'SA', m: 2, q: 'What is the inert pair effect? Give an example.', sol: 'The reluctance of the ns² electrons of the heavier p-block elements to take part in bonding is called the inert pair effect. Because of it, the oxidation state two less than the group oxidation state becomes more stable down a group. Example: in group 15, bismuth is more stable in the +3 state than in +5, so NaBiO₃ (Bi +5) is a strong oxidising agent.', topic: 'g15' },
      { t: 'SA', m: 2, q: 'What is meant by passivity? Name two metals that become passive in concentrated nitric acid.', sol: 'Passivity is the state in which a metal stops reacting with an acid because a thin, protective film of oxide forms on its surface. Concentrated HNO₃ renders Al, Fe, Co, Ni and Cr passive (any two). The oxide layer cuts the metal off from the acid, so no further reaction takes place.', topic: 'nitric' },
      { t: 'SA', m: 2, q: 'What is the Holmes signal? Write the equations involved.', sol: 'A container with calcium carbide and calcium phosphide is pierced and thrown into the sea. Water liberates acetylene and phosphine: CaC₂ + 2H₂O → Ca(OH)₂ + C₂H₂ and Ca₃P₂ + 6H₂O → 3Ca(OH)₂ + 2PH₃. The phosphine catches fire spontaneously in air and lights the acetylene, giving a bright flame and smoke that act as a signal to ships.', topic: 'phos' },
      { t: 'SA', m: 2, q: 'Why is HF a weak acid while HCl is a strong acid?', sol: 'Acid strength depends on how easily H–X breaks in water. F is very small, so the H–F bond is very short and strong (565 kJ mol⁻¹ against 431 kJ mol⁻¹ for HCl), and HF molecules are associated by hydrogen bonding. Therefore HF ionises only slightly and is a weak acid, while HCl ionises almost completely.', topic: 'hcl' },
      { t: 'SA', m: 2, q: 'Why is H₃PO₃ dibasic while H₃PO₄ is tribasic?', sol: 'Only hydrogen attached to oxygen (P–OH) is ionisable. H₃PO₃ has two P–OH groups and one P–H bond, so it gives only two series of salts (dibasic). H₃PO₄ has three P–OH groups, so all three H are replaceable (tribasic).', topic: 'poxo' },
      { t: 'SA', m: 2, q: 'Give two uses each of helium and argon.', sol: 'Helium: (i) mixed with oxygen in the breathing gas of deep-sea divers, since it is much less soluble in blood than nitrogen and prevents the bends; (ii) filling balloons (light and non-inflammable); also cryogenics and an inert atmosphere for arc welding. Argon: (i) filling electric filament bulbs, where it stops the hot filament from oxidising; (ii) providing an inert atmosphere in welding and metallurgy.', topic: 'noble' },

      { t: 'SA', m: 3, q: 'Describe the manufacture of ammonia by the Haber process.', sol: '<b>Reaction:</b> N₂ + 3H₂ ⇌ 2NH₃, ΔH = −92.4 kJ.<br><b>Conditions:</b> pure N₂ and H₂ in the ratio 1 : 3; pressure about 200 atm; temperature about 750 K; catalyst finely divided iron with K₂O and Al₂O₃ as promoters.<br><b>Reasoning:</b> the forward reaction reduces the number of gas molecules, so high pressure favours NH₃; it is exothermic, so a moderate (optimum) temperature with a catalyst gives a good yield at a fast rate.<br><b>Separation:</b> the gases are cooled, ammonia liquefies and is removed, and unreacted N₂ and H₂ are recycled.', topic: 'nitrogen' },
      { t: 'SA', m: 3, q: 'Write a short note on the allotropes of sulphur.', sol: '(i) <b>Rhombic (α) sulphur:</b> yellow, made of crown-shaped S₈ rings; the stable form at ordinary temperature.<br>(ii) <b>Monoclinic (β) sulphur:</b> needle-shaped crystals of S₈, stable above the transition temperature 96 °C (369 K) up to its melting point; below 96 °C it slowly turns back to rhombic.<br>(iii) <b>Plastic (γ) sulphur:</b> made by pouring molten sulphur into cold water; long chains, soft and elastic, slowly reverting to rhombic.<br>Others: milk of sulphur and colloidal sulphur (amorphous), λ-sulphur (liquid) and vapour containing S₈, S₆ and S₂.', topic: 'sulphur' },
      { t: 'SA', m: 3, q: 'Using VSEPR theory, explain the shapes of ClF₃ and IF₇.', sol: '<b>ClF₃:</b> Cl has 7 valence electrons; 3 are used to bond three F atoms, leaving 4 electrons as 2 lone pairs. 3 bp + 2 lp = 5 pairs: sp³d, trigonal bipyramidal arrangement. The two lone pairs take equatorial positions to minimise repulsion, so the molecule is T-shaped (F–Cl–F angles a little under 90°).<br><b>IF₇:</b> I uses all 7 valence electrons to bond seven F atoms; 7 bond pairs, no lone pair: sp³d³ hybridisation, pentagonal bipyramidal (five F in a pentagon at 72°, two axial F at 90° to it).', topic: 'inter' },
      { t: 'SA', m: 3, q: 'Give one reaction each to show that concentrated sulphuric acid acts as (i) an acid (ii) a dehydrating agent (iii) an oxidising agent.', sol: '(i) <b>Acid:</b> it forms salts with bases, e.g. 2NaOH + H₂SO₄ → Na₂SO₄ + 2H₂O, and displaces volatile acids: NaCl + H₂SO₄ → NaHSO₄ + HCl.<br>(ii) <b>Dehydrating agent:</b> it chars sugar, C₁₂H₂₂O₁₁ → 12C + 11H₂O, and turns formic acid into CO: HCOOH → CO + H₂O.<br>(iii) <b>Oxidising agent:</b> hot conc. acid oxidises copper and carbon: Cu + 2H₂SO₄ → CuSO₄ + SO₂ + 2H₂O; C + 2H₂SO₄ → CO₂ + 2SO₂ + 2H₂O.', topic: 'h2so4' },
      { t: 'SA', m: 3, q: 'What happens when PCl₅ is (i) heated (ii) treated with water (iii) treated with acetic acid? Give the structure of PCl₅.', sol: '(i) It dissociates: PCl₅ ⇌ PCl₃ + Cl₂.<br>(ii) Partial hydrolysis: PCl₅ + H₂O → POCl₃ + 2HCl; with excess water: PCl₅ + 4H₂O → H₃PO₄ + 5HCl.<br>(iii) The –OH group is replaced by Cl: CH₃COOH + PCl₅ → CH₃COCl + POCl₃ + HCl.<br><b>Structure:</b> P is sp³d hybridised; in the gas PCl₅ is trigonal bipyramidal with three equatorial P–Cl bonds (202 pm) and two longer axial bonds (240 pm). In the solid it exists as [PCl₄]⁺[PCl₆]⁻.', topic: 'pcl' },

      { t: 'SA', m: 5, q: 'Describe the manufacture of nitric acid by the Ostwald process. How does nitric acid react with copper?', sol: '<b>Step 1, catalytic oxidation of ammonia:</b> a mixture of NH₃ and air (1 : 10 by volume) is passed over platinum gauze at about 1275 K: 4NH₃ + 5O₂ → 4NO + 6H₂O. The reaction is exothermic and keeps the gauze hot.<br><b>Step 2, oxidation of NO:</b> the nitric oxide is cooled and mixed with more air: 2NO + O₂ → 2NO₂.<br><b>Step 3, absorption:</b> NO₂ is absorbed in water in an absorption tower: 3NO₂ + H₂O → 2HNO₃ + NO. The NO is recycled to step 2.<br><b>Concentration:</b> distillation gives the constant-boiling mixture (about 68% HNO₃); distilling with conc. H₂SO₄ raises it to about 98%.<br><b>With copper:</b> dilute acid gives nitric oxide, 3Cu + 8HNO₃ → 3Cu(NO₃)₂ + 2NO + 4H₂O; concentrated acid gives nitrogen dioxide, Cu + 4HNO₃ → Cu(NO₃)₂ + 2NO₂ + 2H₂O. No hydrogen is evolved because nitric acid oxidises it.', topic: 'nitric' },
      { t: 'SA', m: 5, q: 'Explain the manufacture of sulphuric acid by the contact process with equations and conditions.', sol: '<b>1. SO₂:</b> sulphur is burnt (S + O₂ → SO₂) or pyrites roasted (4FeS₂ + 11O₂ → 2Fe₂O₃ + 8SO₂).<br><b>2. Purification:</b> dust and arsenic compounds are removed (they poison the catalyst) by dust chambers and washing.<br><b>3. Drying:</b> the gases are dried in a tower of conc. H₂SO₄.<br><b>4. Conversion:</b> SO₂ and excess air pass over V₂O₅ in the converter: 2SO₂ + O₂ ⇌ 2SO₃, ΔH = −196.6 kJ. Being exothermic and reducing the number of gas molecules, the reaction is run at an optimum temperature of about 720 K, a pressure of about 2 bar and with excess oxygen.<br><b>5. Absorption:</b> SO₃ is absorbed in 98% H₂SO₄ to give oleum: H₂SO₄ + SO₃ → H₂S₂O₇ (direct absorption in water forms an acid mist).<br><b>6. Dilution:</b> H₂S₂O₇ + H₂O → 2H₂SO₄; the product is 96–98% pure.', topic: 'h2so4' },
      { t: 'SA', m: 5, q: 'Name the oxoacids of phosphorus. Draw their structures and give the oxidation state of phosphorus and the basicity of each.', sol: '(i) <b>Hypophosphorous acid H₃PO₂:</b> P +1; P bonded to =O, one OH and two H; monobasic; strong reducing agent.<br>(ii) <b>Orthophosphorous acid H₃PO₃:</b> P +3; =O, two OH, one H; dibasic; reducing agent.<br>(iii) <b>Hypophosphoric acid H₄P₂O₆:</b> P +4; two P atoms joined by a P–P bond, each with =O and two OH; tetrabasic.<br>(iv) <b>Orthophosphoric acid H₃PO₄:</b> P +5; =O and three OH; tribasic.<br>(v) <b>Pyrophosphoric acid H₄P₂O₇:</b> P +5; two PO(OH)₂ units joined through a P–O–P bridge; tetrabasic.<br>In every acid P is tetrahedral (sp³). Only H attached to O is ionisable, so basicity = number of P–OH groups; P–H bonds make the acid reducing. (Draw each as in the figure of this topic.)', topic: 'poxo' },
      { t: 'SA', m: 5, q: 'How are XeF₂, XeF₄ and XeF₆ prepared? Describe their structures. What happens when XeF₆ is hydrolysed?', sol: '<b>Preparation:</b> xenon and fluorine are heated over a nickel catalyst at about 400 °C; the product depends on proportions and pressure: Xe + F₂ → XeF₂ (excess Xe); Xe + 2F₂ → XeF₄; Xe + 3F₂ → XeF₆ (large excess of F₂, about 200 atm).<br><b>Structures (VSEPR):</b> XeF₂: 2 bp + 3 lp, sp³d, the lone pairs equatorial, so linear. XeF₄: 4 bp + 2 lp, sp³d², the lone pairs opposite each other, so square planar. XeF₆: 6 bp + 1 lp, sp³d³, distorted octahedral.<br><b>Hydrolysis of XeF₆:</b> complete, XeF₆ + 3H₂O → XeO₃ + 6HF (XeO₃ is pyramidal, sp³, explosive); partial, XeF₆ + H₂O → XeOF₄ + 2HF and XeF₆ + 2H₂O → XeO₂F₂ + 4HF.', topic: 'noble' },
      { t: 'SA', m: 5, q: 'How is chlorine prepared in the laboratory? What happens when chlorine reacts with (i) cold dilute NaOH (ii) hot concentrated NaOH (iii) excess ammonia (iv) slaked lime? Explain its bleaching action.', sol: '<b>Laboratory preparation:</b> MnO₂ is heated with conc. HCl: MnO₂ + 4HCl → MnCl₂ + Cl₂ + 2H₂O. The gas is washed with water, dried with conc. H₂SO₄ and collected by upward displacement of air.<br>(i) Cl₂ + 2NaOH → NaCl + NaOCl + H₂O.<br>(ii) 3Cl₂ + 6NaOH → 5NaCl + NaClO₃ + 3H₂O.<br>(iii) 8NH₃ + 3Cl₂ → 6NH₄Cl + N₂.<br>(iv) Ca(OH)₂ + Cl₂ → CaOCl₂ + H₂O (bleaching powder).<br><b>Bleaching:</b> with moisture, Cl₂ + H₂O → HCl + HOCl and HOCl → HCl + [O]; nascent oxygen oxidises the coloured matter to colourless matter. The bleaching is permanent, unlike that of SO₂, which works by reduction.', topic: 'g17' }
    ],

    cards: [
      ['Haber process conditions', 'Fe catalyst (K₂O, Al₂O₃ promoters), 750 K, 200 atm, N₂ : H₂ = 1 : 3'],
      ['Ostwald catalyst', 'Platinum gauze at about 1275 K'],
      ['Contact process conditions', 'V₂O₅, about 720 K, 2 bar; SO₃ absorbed in 98% H₂SO₄ to oleum'],
      ['Shape of NH₃ and its angle', 'Pyramidal, 107° (PH₃ 93.5°)'],
      ['Copper + conc. HNO₃', 'Cu(NO₃)₂ + 2NO₂ + 2H₂O (dilute acid gives NO)'],
      ['Metals made passive by conc. HNO₃', 'Al, Fe, Co, Ni, Cr'],
      ['Aqua regia', '3 conc. HCl : 1 conc. HNO₃; dissolves Au and Pt'],
      ['P₄ + NaOH (inert atmosphere)', 'P₄ + 3NaOH + 3H₂O → 3NaH₂PO₂ + PH₃'],
      ['Holmes signal', 'CaC₂ + Ca₃P₂ with water: C₂H₂ and PH₃; PH₃ ignites and lights the acetylene'],
      ['Hydrolysis of PCl₃ / PCl₅', 'H₃PO₃ + 3HCl / POCl₃ then H₃PO₄ + 5HCl'],
      ['PCl₅ shape', 'Trigonal bipyramidal, sp³d; axial bonds longer (240 pm)'],
      ['Basicity of H₃PO₂, H₃PO₃, H₃PO₄, H₄P₂O₇', '1, 2, 3, 4 (count P–OH)'],
      ['Ozone estimation', 'O₃ + 2KI + H₂O → 2KOH + I₂ + O₂; titrate I₂'],
      ['Rhombic → monoclinic sulphur', '96 °C (369 K)'],
      ['SO₂ bleaching vs Cl₂ bleaching', 'SO₂: reduction, temporary. Cl₂: oxidation (HOCl), permanent'],
      ['Oleum', 'H₂S₂O₇, pyrosulphuric acid'],
      ['Caro’s and Marshall’s acids', 'H₂SO₅ and H₂S₂O₈'],
      ['Highest electron affinity / electronegativity', 'Chlorine / fluorine'],
      ['Cl₂ + cold dilute NaOH / hot conc. NaOH', 'NaCl + NaOCl / NaCl + NaClO₃'],
      ['Deacon’s process', '4HCl + O₂ → 2Cl₂ + 2H₂O, copper chloride, about 400 °C'],
      ['Interhalogen shapes AX, AX₃, AX₅, AX₇', 'Linear, T-shaped, square pyramidal, pentagonal bipyramidal'],
      ['Acid strength of chlorine oxoacids', 'HOCl &lt; HClO₂ &lt; HClO₃ &lt; HClO₄ (oxidising power the reverse)'],
      ['XeF₂ / XeF₄ / XeF₆', 'Linear sp³d / square planar sp³d² / distorted octahedral sp³d³'],
      ['XeF₆ + 3H₂O', 'XeO₃ + 6HF'],
      ['First noble gas compound', 'Xe⁺[PtF₆]⁻ (Bartlett, 1962), orange-yellow'],
      ['Uses of He, Ne, Ar', 'He: balloons, divers, cryogenics; Ne: signs; Ar: filament bulbs, welding']
    ],

    exam: {
      intro: 'Unit 3 is a reactions-and-structures unit, and it rewards steady memory more than problem solving. In the +2 paper expect one-mark questions on shapes, catalysts and orders of trends, two- and three-mark “give reason” and “complete the reaction” questions, and at least one five-mark either-or built on a process (Ostwald or contact), the oxoacids of phosphorus, chlorine, interhalogens or xenon fluorides.',
      steps: [
        'Make one page per process (Haber, Ostwald, contact, chlorine by electrolysis and Deacon, ozone, xenon fluorides) with the equation, catalyst, temperature and pressure. Copy it from memory until it is perfect.',
        'Learn the structures as drawings, not words: P₄, PCl₅, the five P oxoacids, H₂SO₄, H₂S₂O₇, H₂S₂O₈, the four chlorine oxoacids, ClF₃, BrF₅, IF₇, XeF₂, XeF₄, XeF₆, XeO₃ and XeOF₄. Use the shape sorter until you score full marks.',
        'Write every reaction in the balancing lab until you can balance it without hints. In the paper, a correct but unbalanced equation loses marks.',
        'For each trend (hydride basicity, acid strength of HX, oxidising power of halogens, electron affinity) learn the order and a one-line reason; that is exactly what “give reason” questions want.',
        'Practise the five-mark answers on paper with a clock: 8 to 10 minutes each, numbered steps, every equation balanced with conditions over the arrow.'
      ],
      present: [
        'Write conditions on or under the arrow (catalyst, temperature, pressure) and use ⇌ for the reversible Haber and contact steps.',
        'For a structure question, draw the shape, label bond angles or bond lengths you know, mark lone pairs, and state the hybridisation in words beside it.',
        'For a process, number the stages and give one equation per stage; a small labelled flow chart earns presentation marks.',
        'For “give reason” questions, start with the property (size, electronegativity, bond enthalpy, d orbitals) and end with the effect in one sentence.'
      ],
      traps: [
        'Electron affinity: chlorine is highest, not fluorine. Bond enthalpy: F₂ is weaker than Cl₂ and Br₂.',
        'Basicity counts P–OH, not hydrogen atoms: H₃PO₃ is dibasic, H₃PO₂ monobasic.',
        'Copper with concentrated HNO₃ gives NO₂; with dilute acid, NO. Neither gives hydrogen.',
        'XeF₄ is square planar, not tetrahedral; ClF₃ is T-shaped, not trigonal planar.',
        'SO₃ is absorbed in sulphuric acid (oleum), not directly in water.',
        'Cold dilute NaOH with Cl₂ gives hypochlorite; hot concentrated gives chlorate.'
      ],
      plan: [
        ['Day 1', 'Group trends, nitrogen, ammonia (Haber) and nitric acid (Ostwald). Balancing lab: the nitrogen equations.'],
        ['Day 2', 'Phosphorus, phosphine, PCl₃ and PCl₅, oxides and oxoacids of phosphorus. Basicity sorter; draw the five oxoacids twice.'],
        ['Day 3', 'Oxygen, ozone, sulphur, SO₂ and the contact process; then halogens, chlorine and HCl. Contact process order lab and the calculator.'],
        ['Day 4', 'Interhalogens, halogen oxoacids, noble gases and xenon compounds. Shape sorter, then all practice questions and the memory cards.']
      ]
    }
  };
})();
