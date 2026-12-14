/* Chemistry Studio (TN Class 12), Unit 5: Coordination Chemistry (Volume 1). Data for tnchemistry12_core.js.
   Section numbers follow the Tamil Nadu Class 12 Chemistry textbook, Volume 1, Unit 5 (5.1 to 5.8). Names follow the book's IUPAC 2005 rules
   (chlorido, cyanido, ammine, aqua, nitrito-κN). CFSE uses the book's convention: t₂g electrons count −0.4Δ₀ each, e_g electrons +0.6Δ₀ each,
   plus pairing energy for pairs in the ligand field, minus pairing energy for pairs in the free-ion (isotropic) field. */
(function () {
  'use strict';
  var SUP = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻', '+': '⁺' };
  var SUB = { '0': '₀', '1': '₁', '2': '₂', '3': '₃', '4': '₄', '5': '₅', '6': '₆', '7': '₇', '8': '₈', '9': '₉' };
  function fm(x, d) { var p = Math.pow(10, d == null ? 2 : d), v = Math.round(x * p) / p; if (v === 0) v = 0; return String(v).replace('-', '−'); }
  function sup(n) { return String(n).split('').map(function (c) { return SUP[c] || c; }).join(''); }
  function sub(n) { return String(n).split('').map(function (c) { return SUB[c] || c; }).join(''); }
  function sci(x, d) { if (x === 0) return '0'; var e = Math.floor(Math.log(Math.abs(x)) / Math.LN10), m = x / Math.pow(10, e); if (Math.abs(+m.toFixed(d == null ? 2 : d)) >= 10) { m /= 10; e += 1; } return e === 0 ? fm(m, d == null ? 2 : d) : fm(m, d == null ? 2 : d) + ' × 10' + sup(e); }
  function sgn(n) { return n > 0 ? '+' + n : n < 0 ? '−' + Math.abs(n) : '0'; }
  function ox(n) { return n === 0 ? '0' : (n > 0 ? '+' : '−') + Math.abs(n); }
  var ROM = ['0', 'I', 'II', 'III', 'IV', 'V', 'VI'];

  /* drawing helpers (brand palette) */
  var INK = '#071A44', NAVY = '#0E3A8A', OR = '#FF6B0A', MUT = '#5A6278', GRN = '#1F8B5C', RED = '#C23A3A', HAIR = '#E8DFC8';
  var F = 'font-family="Plus Jakarta Sans, sans-serif"';
  function r1(v) { return Math.round(v * 10) / 10; }
  function frame(w, h) { return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg" ' + F + ' font-size="12"><rect x="1" y="1" width="' + (w - 2) + '" height="' + (h - 2) + '" rx="12" fill="#FFFDF7" stroke="' + HAIR + '"/>'; }
  function ln(x1, y1, x2, y2, c, w, dash) { return '<line x1="' + r1(x1) + '" y1="' + r1(y1) + '" x2="' + r1(x2) + '" y2="' + r1(y2) + '" stroke="' + (c || INK) + '" stroke-width="' + (w || 2) + '"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + ' stroke-linecap="round"/>'; }
  function tx(x, y, s, o) { o = o || {}; return '<text x="' + r1(x) + '" y="' + r1(y) + '"' + (o.mid ? ' text-anchor="middle"' : o.end ? ' text-anchor="end"' : '') + (o.b ? ' font-weight="700"' : '') + ' fill="' + (o.c || INK) + '"' + (o.fs ? ' font-size="' + o.fs + '"' : '') + '>' + s + '</text>'; }
  function sb(s) { return '<tspan font-size="9" dy="3">' + s + '</tspan><tspan dy="-3">​</tspan>'; }
  function head(x1, y1, x2, y2, c, h) { var a = Math.atan2(y2 - y1, x2 - x1); h = h || 8; return '<polygon points="' + r1(x2) + ',' + r1(y2) + ' ' + r1(x2 - h * Math.cos(a - 0.42)) + ',' + r1(y2 - h * Math.sin(a - 0.42)) + ' ' + r1(x2 - h * Math.cos(a + 0.42)) + ',' + r1(y2 - h * Math.sin(a + 0.42)) + '" fill="' + (c || INK) + '"/>'; }
  function arr(x1, y1, x2, y2, c, w) { return ln(x1, y1, x2, y2, c, w) + head(x1, y1, x2, y2, c); }
  function darr(x, y1, y2, c) { return arr(x, (y1 + y2) / 2, x, y1, c, 1.4) + arr(x, (y1 + y2) / 2, x, y2, c, 1.4); }
  function atom(x, y, s, c, r) { r = r || 13; return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r + '" fill="#fff" stroke="' + (c || NAVY) + '" stroke-width="1.8"/>' + tx(x, y + 4, s, { mid: 1, b: 1, c: c || NAVY, fs: s.length > 2 ? 10 : 12 }); }
  function metal(x, y, s) { return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="15" fill="' + NAVY + '"/>' + tx(x, y + 4, s, { mid: 1, b: 1, c: '#fff', fs: 12 }); }
  function rect(x, y, w, h, c, fill, rx) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx == null ? 6 : rx) + '" fill="' + (fill || '#fff') + '" stroke="' + (c || HAIR) + '" stroke-width="1.5"/>'; }

  /* octahedron in perspective: T top, B bottom, L left, F front, R right, K back (equatorial ring L-F-R-K) */
  var OP = { T: [0, -74], B: [0, 74], L: [-74, 4], F: [-24, 32], R: [74, -4], K: [24, -32] };
  function octa(cx, cy, lab, col, mir, mname) {
    var m = mir ? -1 : 1, P = {}, s = '';
    Object.keys(OP).forEach(function (k) { P[k] = [cx + m * OP[k][0], cy + OP[k][1]]; });
    [['T', 'L'], ['T', 'F'], ['T', 'R'], ['T', 'K'], ['B', 'L'], ['B', 'F'], ['B', 'R'], ['B', 'K'], ['L', 'F'], ['F', 'R'], ['R', 'K'], ['K', 'L']].forEach(function (e) {
      var back = e[0] === 'K' || e[1] === 'K';
      s += ln(P[e[0]][0], P[e[0]][1], P[e[1]][0], P[e[1]][1], '#C9CFDD', 1.2, back ? '4 4' : null);
    });
    Object.keys(OP).forEach(function (k) { s += ln(cx, cy, P[k][0], P[k][1], INK, 2.2); });
    s += metal(cx, cy, mname || 'Co');
    Object.keys(OP).forEach(function (k) { if (lab[k]) s += atom(P[k][0], P[k][1], lab[k], (col && col[k]) || NAVY); });
    return { svg: s, P: P };
  }
  /* a chelate ring (en) drawn as a bold arc bulging away from the metal between two donor positions */
  function chel(cx, cy, P, a, b, label) {
    var mx = (P[a][0] + P[b][0]) / 2, my = (P[a][1] + P[b][1]) / 2, qx = cx + (mx - cx) * 1.75, qy = cy + (my - cy) * 1.75;
    var lx = cx + (mx - cx) * 1.55, ly = cy + (my - cy) * 1.55;
    return '<path d="M' + r1(P[a][0]) + ' ' + r1(P[a][1]) + ' Q ' + r1(qx) + ' ' + r1(qy) + ' ' + r1(P[b][0]) + ' ' + r1(P[b][1]) + '" fill="none" stroke="' + OR + '" stroke-width="3.2"/>' +
      tx(lx, ly + 4, label || 'en', { mid: 1, b: 1, c: OR, fs: 11 });
  }

  /* 1. double salt and complex in water */
  var FIG_DS = (function () {
    var s = frame(600, 270);
    function beaker(x, title, sub2) {
      var t = ln(x, 70, x, 220, INK, 2.2) + ln(x, 220, x + 230, 220, INK, 2.2) + ln(x + 230, 220, x + 230, 70, INK, 2.2);
      t += '<rect x="' + (x + 2) + '" y="105" width="226" height="113" fill="rgba(14,58,138,.07)"/>' + ln(x + 2, 105, x + 228, 105, NAVY, 1.2);
      return t + tx(x + 115, 34, title, { mid: 1, b: 1, c: NAVY, fs: 13 }) + tx(x + 115, 52, sub2, { mid: 1, c: MUT, fs: 11 });
    }
    s += beaker(30, 'Double salt: Mohr’s salt in water', 'FeSO₄·(NH₄)₂SO₄·6H₂O');
    s += beaker(340, 'Complex: K₄[Fe(CN)₆] in water', 'potassium hexacyanidoferrate(II)');
    [['Fe²⁺', 70, 135], ['NH₄⁺', 150, 130], ['SO₄²⁻', 205, 150], ['NH₄⁺', 85, 185], ['SO₄²⁻', 150, 200], ['Fe²⁺', 200, 190]].forEach(function (i) { s += tx(i[1], i[2], i[0], { mid: 1, b: 1, c: i[0].indexOf('Fe') === 0 ? OR : NAVY }); });
    [['K⁺', 380, 130], ['K⁺', 540, 135], ['[Fe(CN)₆]⁴⁻', 460, 162], ['K⁺', 385, 200], ['K⁺', 535, 200]].forEach(function (i) { s += tx(i[1], i[2], i[0], { mid: 1, b: 1, c: i[0].indexOf('[') === 0 ? OR : NAVY }); });
    s += tx(145, 242, 'Gives tests for every ion: Fe²⁺, NH₄⁺, SO₄²⁻', { mid: 1, c: GRN, b: 1, fs: 11 });
    s += tx(455, 242, 'Tests for K⁺ only: no free Fe²⁺ or CN⁻', { mid: 1, c: RED, b: 1, fs: 11 });
    s += tx(300, 262, 'A double salt loses its identity in water; a complex ion keeps it.', { mid: 1, c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  /* 2. Werner's picture of [Co(NH3)5Cl]Cl2 with the CoCl3·nNH3 table */
  var FIG_WERNER = (function () {
    var s = frame(620, 300), cx = 140, cy = 150;
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="78" fill="rgba(255,107,10,.06)" stroke="' + OR + '" stroke-width="1.5" stroke-dasharray="6 4"/>';
    var pos = [[0, -60, 'NH₃'], [0, 60, 'Cl'], [-52, -30, 'NH₃'], [52, -30, 'NH₃'], [-52, 30, 'NH₃'], [52, 30, 'NH₃']];
    pos.forEach(function (p) { s += ln(cx, cy, cx + p[0] * 0.78, cy + p[1] * 0.78, INK, 2.4); });
    s += ln(cx + 6, cy + 14, cx + 6, cy + 46, MUT, 1.6, '4 3');
    pos.forEach(function (p) { s += atom(cx + p[0], cy + p[1], p[2], p[2] === 'Cl' ? GRN : NAVY, 15); });
    s += metal(cx, cy, 'Co');
    s += ln(cx + 16, cy, 254, cy, MUT, 1.6, '5 4') + atom(268, cy, 'Cl⁻', GRN, 14);
    s += ln(cx - 16, cy, 40, cy, MUT, 1.6, '5 4') + atom(26, cy, 'Cl⁻', GRN, 13);
    s += tx(160, 228, 'this Cl uses one primary', { c: GRN, fs: 10 }) + tx(160, 240, 'and one secondary valence', { c: GRN, fs: 10 });
    s += tx(140, 52, 'coordination sphere', { mid: 1, c: OR, fs: 11 });
    var X = 300, Y = 46;
    s += rect(X, Y, 304, 214, HAIR, '#fff', 8);
    s += tx(X + 10, Y + 22, 'Compound', { b: 1, c: NAVY }) + tx(X + 120, Y + 22, 'Werner formula', { b: 1, c: NAVY }) + tx(X + 296, Y + 22, 'AgCl', { b: 1, c: NAVY, end: 1 });
    var rows = [['CoCl₃·6NH₃', 'yellow', '[Co(NH₃)₆]Cl₃', '3'], ['CoCl₃·5NH₃', 'purple', '[Co(NH₃)₅Cl]Cl₂', '2'], ['CoCl₃·4NH₃', 'green (trans)', '[Co(NH₃)₄Cl₂]Cl', '1'], ['CoCl₃·4NH₃', 'violet (cis)', '[Co(NH₃)₄Cl₂]Cl', '1']];
    rows.forEach(function (r, i) {
      var y = Y + 54 + i * 40;
      s += ln(X + 8, y - 22, X + 296, y - 22, HAIR, 1);
      s += tx(X + 10, y, r[0], { b: 1 }) + tx(X + 10, y + 14, r[1], { c: MUT, fs: 10 }) + tx(X + 120, y + 6, r[2], { c: INK }) + tx(X + 290, y + 6, r[3], { end: 1, b: 1, c: OR });
    });
    s += tx(X + 152, Y + 206, 'AgCl = mol of AgCl precipitated per mol by excess AgNO₃', { mid: 1, c: MUT, fs: 10 });
    return s + '</svg>';
  })();

  /* 3. anatomy of K4[Fe(CN)6] */
  var FIG_ANAT = (function () {
    var s = frame(620, 280), cx = 120, cy = 150;
    var d = [[0, -78], [0, 78], [-78, 0], [78, 0], [-46, 40], [46, -40]];
    d.forEach(function (p) { s += ln(cx, cy, cx + p[0] * 0.8, cy + p[1] * 0.8, INK, 2.2); });
    d.forEach(function (p) { s += atom(cx + p[0], cy + p[1], 'CN', OR, 14); });
    s += metal(cx, cy, 'Fe');
    s += tx(120, 34, '[Fe(CN)₆]⁴⁻', { mid: 1, b: 1, c: NAVY, fs: 14 }) + tx(120, 262, 'octahedral polyhedron, CN = 6', { mid: 1, c: MUT, fs: 11 });
    s += tx(400, 72, 'K₄ [Fe(CN)₆]', { mid: 1, b: 1, c: INK, fs: 22 });
    s += arr(330, 104, 330, 82, GRN, 1.6) + tx(330, 120, 'counter ions K⁺', { mid: 1, b: 1, c: GRN, fs: 11 }) + tx(330, 134, '(ionisation sphere)', { mid: 1, c: GRN, fs: 10 });
    s += arr(398, 104, 398, 82, NAVY, 1.6) + tx(408, 150, 'central ion Fe²⁺', { mid: 1, b: 1, c: NAVY, fs: 11 }) + tx(408, 164, 'accepts pairs: Lewis acid', { mid: 1, c: NAVY, fs: 10 }) + ln(398, 104, 404, 138, NAVY, 1.2);
    s += arr(468, 104, 452, 82, OR, 1.6) + tx(520, 116, 'ligand CN⁻, donor atom C', { mid: 1, b: 1, c: OR, fs: 11 }) + tx(520, 130, 'gives a pair: Lewis base', { mid: 1, c: OR, fs: 10 });
    s += ln(368, 40, 368, 50, MUT, 1.4) + ln(368, 40, 496, 40, MUT, 1.4) + ln(496, 40, 496, 50, MUT, 1.4) + tx(432, 32, 'coordination sphere (coordination entity)', { mid: 1, c: MUT, fs: 10 });
    s += rect(262, 186, 344, 74, HAIR, '#fff', 8);
    s += tx(276, 206, 'Oxidation state of Fe:', { b: 1, c: NAVY });
    s += tx(276, 224, 'x + 6(−1) = −4, so x = +2: iron(II)', { c: INK });
    s += tx(276, 246, 'Coordination number = 6 (six C donor atoms)', { c: INK });
    return s + '</svg>';
  })();

  /* 4. denticity: NH3, en, ox, EDTA and two ambidentate ligands */
  var FIG_DENT = (function () {
    var s = frame(640, 300);
    s += rect(14, 14, 140, 150, HAIR, '#fff', 8) + rect(164, 14, 150, 150, HAIR, '#fff', 8) + rect(324, 14, 150, 150, HAIR, '#fff', 8) + rect(484, 14, 142, 150, HAIR, '#fff', 8);
    s += tx(84, 36, 'Monodentate', { mid: 1, b: 1, c: NAVY }) + metal(50, 96, 'M') + arr(118, 96, 68, 96, OR, 2) + tx(124, 100, 'NH₃', { b: 1 }) + tx(84, 148, 'one donor atom (N)', { mid: 1, c: MUT, fs: 10 });
    /* en chelate */
    function bnd(x1, y1, x2, y2, k, off) { var dx = x2 - x1, dy = y2 - y1, L = Math.sqrt(dx * dx + dy * dy), ux = dx / L, uy = dy / L, ox2 = off ? -uy * off : 0, oy2 = off ? ux * off : 0; return ln(x1 + ux * k + ox2, y1 + uy * k + oy2, x2 - ux * k + ox2, y2 - uy * k + oy2, INK, 1.8); }
    var y = 96;
    s += tx(239, 36, 'Bidentate: en', { mid: 1, b: 1, c: NAVY }) + metal(186, y, 'M');
    s += arr(218, 74, 200, 86, OR, 1.8) + arr(218, 118, 200, 106, OR, 1.8);
    s += tx(234, 72, 'NH₂', { mid: 1, b: 1, c: NAVY, fs: 11 }) + tx(234, 128, 'NH₂', { mid: 1, b: 1, c: NAVY, fs: 11 });
    s += bnd(234, 68, 280, 80, 14) + bnd(280, 80, 280, 112, 10) + bnd(280, 112, 234, 124, 14);
    s += tx(282, 84, 'CH₂', { mid: 1, fs: 10 }) + tx(282, 116, 'CH₂', { mid: 1, fs: 10 });
    s += tx(239, 148, 'two N donors: a chelate', { mid: 1, c: MUT, fs: 10 });
    /* oxalate chelate */
    s += tx(399, 36, 'Bidentate: ox²⁻', { mid: 1, b: 1, c: NAVY }) + metal(346, y, 'M');
    s += arr(380, 76, 360, 88, OR, 1.8) + arr(380, 116, 360, 104, OR, 1.8);
    [[390, 72, 'O⁻', RED], [390, 120, 'O⁻', RED], [424, 82, 'C', INK], [424, 110, 'C', INK], [456, 62, 'O', RED], [456, 130, 'O', RED]].forEach(function (a) { s += tx(a[0], a[1] + 4, a[2], { mid: 1, b: 1, c: a[3], fs: 11 }); });
    s += bnd(390, 72, 424, 82, 10) + bnd(390, 120, 424, 110, 10) + bnd(424, 82, 424, 110, 9);
    s += bnd(424, 82, 456, 62, 9, 2) + bnd(424, 82, 456, 62, 9, -2) + bnd(424, 110, 456, 130, 9, 2) + bnd(424, 110, 456, 130, 9, -2);
    s += tx(399, 148, 'two O donors: a chelate', { mid: 1, c: MUT, fs: 10 });
    /* EDTA */
    s += tx(555, 36, 'Hexadentate', { mid: 1, b: 1, c: NAVY }) + tx(555, 52, 'EDTA⁴⁻', { mid: 1, b: 1, c: OR });
    s += tx(555, 80, '(⁻OOCCH₂)₂N', { mid: 1, fs: 11 }) + tx(555, 96, '–CH₂–CH₂–', { mid: 1, fs: 11 }) + tx(555, 112, 'N(CH₂COO⁻)₂', { mid: 1, fs: 11 });
    s += tx(555, 136, '2 N + 4 O donors', { mid: 1, c: MUT, fs: 10 }) + tx(555, 150, 'wraps one metal ion', { mid: 1, c: MUT, fs: 10 });
    /* ambidentate */
    s += rect(14, 176, 612, 110, HAIR, '#fff', 8) + tx(320, 198, 'Ambidentate: one ligand, two possible donor atoms (only one binds at a time)', { mid: 1, b: 1, c: NAVY });
    s += metal(60, 240, 'M') + ln(75, 240, 110, 240, INK, 2.2) + tx(114, 245, 'NO₂', { b: 1, c: OR }) + tx(100, 272, 'nitrito-κN (via N)', { mid: 1, c: MUT, fs: 10 });
    s += metal(200, 240, 'M') + ln(215, 240, 250, 240, INK, 2.2) + tx(254, 245, 'ONO', { b: 1, c: OR }) + tx(240, 272, 'nitrito-κO (via O)', { mid: 1, c: MUT, fs: 10 });
    s += metal(370, 240, 'M') + ln(385, 240, 420, 240, INK, 2.2) + tx(424, 245, 'SCN', { b: 1, c: OR }) + tx(410, 272, 'thiocyanato-κS', { mid: 1, c: MUT, fs: 10 });
    s += metal(520, 240, 'M') + ln(535, 240, 570, 240, INK, 2.2) + tx(574, 245, 'NCS', { b: 1, c: OR }) + tx(560, 272, 'thiocyanato-κN', { mid: 1, c: MUT, fs: 10 });
    return s + '</svg>';
  })();

  /* 5. cis and trans [Pt(NH3)2Cl2] */
  var FIG_CISTRANS = (function () {
    var s = frame(600, 270);
    function sq(cx, cy, tl, tr, bl, br) {
      var t = '<polygon points="' + (cx - 58) + ',' + (cy - 58) + ' ' + (cx + 58) + ',' + (cy - 58) + ' ' + (cx + 58) + ',' + (cy + 58) + ' ' + (cx - 58) + ',' + (cy + 58) + '" fill="rgba(14,58,138,.05)" stroke="#C9CFDD" stroke-dasharray="4 4"/>';
      [[-58, -58, tl], [58, -58, tr], [-58, 58, bl], [58, 58, br]].forEach(function (p) { t += ln(cx, cy, cx + p[0] * 0.8, cy + p[1] * 0.8, INK, 2.4); });
      [[-58, -58, tl], [58, -58, tr], [-58, 58, bl], [58, 58, br]].forEach(function (p) { t += atom(cx + p[0], cy + p[1], p[2], p[2] === 'Cl' ? GRN : NAVY, 17); });
      return t + metal(cx, cy, 'Pt');
    }
    s += sq(150, 130, 'Cl', 'NH₃', 'Cl', 'NH₃') + sq(450, 130, 'Cl', 'NH₃', 'NH₃', 'Cl');
    s += tx(150, 32, 'cis-[Pt(NH₃)₂Cl₂]', { mid: 1, b: 1, c: NAVY, fs: 14 }) + tx(450, 32, 'trans-[Pt(NH₃)₂Cl₂]', { mid: 1, b: 1, c: NAVY, fs: 14 });
    s += tx(150, 220, 'like groups side by side (90°)', { mid: 1, c: INK, fs: 11 }) + tx(150, 236, 'polar molecule', { mid: 1, c: MUT, fs: 11 }) + tx(150, 252, 'cisplatin: anticancer drug', { mid: 1, c: OR, b: 1, fs: 11 });
    s += tx(450, 220, 'like groups opposite (180°)', { mid: 1, c: INK, fs: 11 }) + tx(450, 236, 'bond dipoles cancel: non-polar', { mid: 1, c: MUT, fs: 11 }) + tx(450, 252, 'not used as a drug', { mid: 1, c: MUT, fs: 11 });
    s += ln(300, 50, 300, 250, HAIR, 1.5);
    return s + '</svg>';
  })();

  /* 6. fac and mer [Co(NH3)3Cl3] */
  var FIG_FACMER = (function () {
    var s = frame(600, 290), G = { T: GRN, F: GRN, R: GRN }, M2 = { T: GRN, F: GRN, B: GRN };
    s += octa(150, 140, { T: 'Cl', F: 'Cl', R: 'Cl', B: 'N', L: 'N', K: 'N' }, G).svg;
    s += octa(450, 140, { T: 'Cl', F: 'Cl', B: 'Cl', L: 'N', R: 'N', K: 'N' }, M2).svg;
    s += tx(150, 32, 'fac-[Co(NH₃)₃Cl₃]', { mid: 1, b: 1, c: NAVY, fs: 14 }) + tx(450, 32, 'mer-[Co(NH₃)₃Cl₃]', { mid: 1, b: 1, c: NAVY, fs: 14 });
    s += tx(150, 246, 'three Cl on one triangular face', { mid: 1, fs: 11 }) + tx(150, 262, 'every Cl–Co–Cl angle is 90°', { mid: 1, c: MUT, fs: 11 });
    s += tx(450, 246, 'three Cl on a meridian (half-ring)', { mid: 1, fs: 11 }) + tx(450, 262, 'one Cl–Co–Cl angle is 180°', { mid: 1, c: MUT, fs: 11 });
    s += tx(300, 282, 'N stands for an NH₃ ligand (N is the donor atom). Dashed edges are at the back.', { mid: 1, c: MUT, fs: 10 });
    s += ln(300, 50, 300, 266, HAIR, 1.5);
    return s + '</svg>';
  })();

  /* 7. optical isomers of [Co(en)3]3+ */
  var FIG_COEN3 = (function () {
    var s = frame(600, 300), lab = { T: 'N', B: 'N', L: 'N', F: 'N', R: 'N', K: 'N' };
    var a = octa(160, 150, lab, null, false), b = octa(440, 150, lab, null, true);
    s += chel(160, 150, a.P, 'T', 'L') + chel(160, 150, a.P, 'B', 'F') + chel(160, 150, a.P, 'R', 'K') + a.svg;
    s += chel(440, 150, b.P, 'T', 'L') + chel(440, 150, b.P, 'B', 'F') + chel(440, 150, b.P, 'R', 'K') + b.svg;
    s += ln(300, 40, 300, 262, MUT, 2, '8 5') + tx(300, 32, 'mirror', { mid: 1, c: MUT, b: 1, fs: 11 });
    s += tx(160, 32, 'enantiomer 1', { mid: 1, b: 1, c: NAVY, fs: 13 }) + tx(440, 32, 'enantiomer 2', { mid: 1, b: 1, c: NAVY, fs: 13 });
    s += tx(300, 282, '[Co(en)₃]³⁺: mirror images that cannot be superimposed (d and l forms)', { mid: 1, c: INK, fs: 11 });
    return s + '</svg>';
  })();

  /* 8. stereoisomers of [CoCl2(en)2]+ */
  var FIG_COEN2 = (function () {
    var s = frame(640, 300), G = { T: GRN, L: GRN }, lab = { T: 'Cl', L: 'Cl', B: 'N', F: 'N', R: 'N', K: 'N' };
    var a = octa(115, 150, lab, G, false), b = octa(315, 150, lab, G, true);
    s += chel(115, 150, a.P, 'B', 'F') + chel(115, 150, a.P, 'R', 'K') + a.svg;
    s += chel(315, 150, b.P, 'B', 'F') + chel(315, 150, b.P, 'R', 'K') + b.svg;
    var ct = octa(530, 150, { T: 'Cl', B: 'Cl', L: 'N', F: 'N', R: 'N', K: 'N' }, { T: GRN, B: GRN }, false);
    s += chel(530, 150, ct.P, 'L', 'F') + chel(530, 150, ct.P, 'R', 'K') + ct.svg;
    s += ln(215, 44, 215, 250, MUT, 2, '8 5') + tx(215, 36, 'mirror', { mid: 1, c: MUT, b: 1, fs: 11 }) + ln(420, 30, 420, 270, HAIR, 1.5);
    s += tx(215, 270, 'cis: optically active pair (d and l)', { mid: 1, b: 1, c: OR, fs: 12 });
    s += tx(530, 30, 'trans', { mid: 1, b: 1, c: NAVY, fs: 13 }) + tx(530, 270, 'trans: optically inactive', { mid: 1, b: 1, c: NAVY, fs: 12 }) + tx(530, 286, '(has a plane of symmetry)', { mid: 1, c: MUT, fs: 10 });
    s += tx(215, 290, 'Three stereoisomers in all: two cis enantiomers and one trans form.', { mid: 1, c: MUT, fs: 10 });
    return s + '</svg>';
  })();

  /* orbital-box rows for valence bond pictures */
  function boxes(x, y, spec) {
    /* spec: array of groups { n, lab, fill: array of strings for each box, col: array of colours } */
    var s = '', cx = x;
    spec.forEach(function (g) {
      for (var i = 0; i < g.n; i++) {
        s += '<rect x="' + cx + '" y="' + y + '" width="26" height="24" fill="' + (g.hy && g.hy[i] ? 'rgba(255,107,10,.12)' : '#fff') + '" stroke="' + NAVY + '" stroke-width="1.3"/>';
        var f = (g.fill || [])[i] || '';
        if (f) s += tx(cx + 13, y + 17, f, { mid: 1, b: 1, c: (g.col || [])[i] || INK, fs: 13 });
        cx += 26;
      }
      s += tx(cx - g.n * 13, y - 6, g.lab, { mid: 1, c: MUT, fs: 10 });
      cx += 10;
    });
    return s;
  }
  var UP = '↑', UD = '↑↓', LP = '••';
  function fill(arr0, n) { var a = arr0.slice(); while (a.length < n) a.push(''); return a; }
  function lig(n, total, start) { var a = [], c = []; for (var i = 0; i < total; i++) { var on = i >= (start || 0) && i < (start || 0) + n; a.push(on ? LP : ''); c.push(on ? OR : INK); } return { f: a, c: c }; }

  /* 9. VBT: [FeF6]4- (outer orbital) and [Fe(CN)6]4- (inner orbital) */
  var FIG_VBT_FE = (function () {
    var s = frame(640, 300), X = 170;
    s += tx(320, 26, 'Valence bond pictures for iron(II), 3d⁶ (•• = electron pair from a ligand)', { mid: 1, b: 1, c: NAVY, fs: 13 });
    s += tx(16, 74, 'Fe²⁺ free ion', { b: 1 }) + tx(16, 88, '3d⁶ 4s⁰ 4p⁰', { c: MUT, fs: 10 });
    s += boxes(X, 60, [{ n: 5, lab: '3d', fill: [UD, UP, UP, UP, UP] }, { n: 1, lab: '4s' }, { n: 3, lab: '4p' }, { n: 5, lab: '4d' }]);
    var l1 = lig(6, 9, 0), l2 = lig(2, 5, 0);
    s += tx(16, 144, '[FeF₆]⁴⁻ (F⁻ weak)', { b: 1, c: GRN }) + tx(16, 158, 'sp³d², outer orbital', { c: MUT, fs: 10 }) + tx(16, 172, '4 unpaired: paramagnetic', { c: MUT, fs: 10 });
    s += boxes(X, 130, [{ n: 5, lab: '3d', fill: [UD, UP, UP, UP, UP] }, { n: 1, lab: '4s', fill: [LP], col: [OR], hy: [1] }, { n: 3, lab: '4p', fill: [LP, LP, LP], col: [OR, OR, OR], hy: [1, 1, 1] }, { n: 5, lab: '4d', fill: l2.f, col: l2.c, hy: [1, 1] }]);
    s += ln(X + 140, 160, X + 140, 166, OR, 1.4) + ln(X + 140, 166, X + 316, 166, OR, 1.4) + ln(X + 316, 166, X + 316, 160, OR, 1.4) + tx(X + 228, 180, 'six sp³d² hybrid orbitals (4s, 4p, 4d)', { mid: 1, c: OR, fs: 10 });
    s += tx(16, 224, '[Fe(CN)₆]⁴⁻ (CN⁻ strong)', { b: 1, c: RED }) + tx(16, 238, 'd²sp³, inner orbital', { c: MUT, fs: 10 }) + tx(16, 252, '0 unpaired: diamagnetic', { c: MUT, fs: 10 });
    s += boxes(X, 210, [{ n: 5, lab: '3d', fill: [UD, UD, UD, LP, LP], col: [INK, INK, INK, OR, OR], hy: [0, 0, 0, 1, 1] }, { n: 1, lab: '4s', fill: [LP], col: [OR], hy: [1] }, { n: 3, lab: '4p', fill: [LP, LP, LP], col: [OR, OR, OR], hy: [1, 1, 1] }, { n: 5, lab: '4d' }]);
    s += ln(X + 78, 240, X + 78, 246, OR, 1.4) + ln(X + 78, 246, X + 254, 246, OR, 1.4) + ln(X + 254, 246, X + 254, 240, OR, 1.4) + tx(X + 166, 260, 'six d²sp³ hybrid orbitals (3d, 4s, 4p)', { mid: 1, c: OR, fs: 10 });
    s += tx(320, 288, 'CN⁻ forces the six 3d electrons to pair up, freeing two inner 3d orbitals.', { mid: 1, c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  /* 10. VBT: [NiCl4]2- (sp3) and [Ni(CN)4]2- (dsp2) */
  var FIG_VBT_NI = (function () {
    var s = frame(640, 230), X = 170;
    s += tx(320, 26, 'Nickel(II), 3d⁸: tetrahedral or square planar?', { mid: 1, b: 1, c: NAVY, fs: 13 });
    s += tx(16, 74, '[NiCl₄]²⁻ (Cl⁻ weak)', { b: 1, c: GRN }) + tx(16, 88, 'sp³, tetrahedral', { c: MUT, fs: 10 }) + tx(16, 102, '2 unpaired: 2.83 BM', { c: MUT, fs: 10 });
    s += boxes(X, 60, [{ n: 5, lab: '3d', fill: [UD, UD, UD, UP, UP] }, { n: 1, lab: '4s', fill: [LP], col: [OR], hy: [1] }, { n: 3, lab: '4p', fill: [LP, LP, LP], col: [OR, OR, OR], hy: [1, 1, 1] }]);
    s += tx(16, 164, '[Ni(CN)₄]²⁻ (CN⁻ strong)', { b: 1, c: RED }) + tx(16, 178, 'dsp², square planar', { c: MUT, fs: 10 }) + tx(16, 192, '0 unpaired: diamagnetic', { c: MUT, fs: 10 });
    s += boxes(X, 150, [{ n: 5, lab: '3d', fill: [UD, UD, UD, UD, LP], col: [INK, INK, INK, INK, OR], hy: [0, 0, 0, 0, 1] }, { n: 1, lab: '4s', fill: [LP], col: [OR], hy: [1] }, { n: 3, lab: '4p', fill: [LP, LP, ''], col: [OR, OR, INK], hy: [1, 1, 0] }]);
    s += tx(320, 216, 'In [Ni(CN)₄]²⁻ the two lone 3d electrons pair, leaving one 3d orbital for dsp² bonding.', { mid: 1, c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  /* 11. crystal field splitting: octahedral and tetrahedral */
  var FIG_SPLIT = (function () {
    var s = frame(700, 320), yb = 150, D = 100;
    function lv(x, y, n, c) { var t = ''; for (var i = 0; i < n; i++) t += ln(x + i * 22, y, x + i * 22 + 17, y, c || INK, 3); return t; }
    s += tx(190, 28, 'Octahedral field (six ligands)', { mid: 1, b: 1, c: NAVY, fs: 14 }) + tx(545, 28, 'Tetrahedral field (four ligands)', { mid: 1, b: 1, c: NAVY, fs: 14 });
    var eg = yb - 0.6 * D, t2g = yb + 0.4 * D;
    s += lv(20, 222, 5, MUT) + tx(20, 242, 'free ion: five d orbitals', { c: MUT, fs: 10 }) + tx(20, 255, 'of equal energy', { c: MUT, fs: 10 });
    s += lv(100, yb, 5, MUT) + tx(100, yb - 10, 'spherical field', { c: MUT, fs: 10 });
    s += ln(199, yb, 262, yb, MUT, 1, '3 3') + ln(199, yb, 262, eg, MUT, 1, '3 3') + ln(199, yb, 262, t2g, MUT, 1, '3 3');
    s += lv(264, eg, 2, RED) + lv(264, t2g, 3, GRN);
    s += tx(264, eg - 26, '+0.6Δ₀ each', { c: RED, fs: 10 }) + tx(264, eg - 10, 'e' + sb('g') + ': d' + sb('x²−y²') + ', d' + sb('z²'), { c: RED, b: 1, fs: 11 });
    s += tx(264, t2g + 20, 't₂' + sb('g') + ': d' + sb('xy') + ', d' + sb('yz') + ', d' + sb('xz'), { c: GRN, b: 1, fs: 11 }) + tx(264, t2g + 36, '−0.4Δ₀ each', { c: GRN, fs: 10 });
    s += darr(345, eg, t2g, OR) + tx(352, yb + 5, 'Δ₀', { b: 1, c: OR, fs: 14 });
    s += ln(378, 44, 378, 300, HAIR, 1.5);
    var Dt = D * 4 / 9, t2 = yb - 0.4 * Dt, e = yb + 0.6 * Dt;
    s += lv(396, yb, 5, MUT) + tx(396, yb - 10, 'spherical field', { c: MUT, fs: 10 });
    s += ln(495, yb, 518, yb, MUT, 1, '3 3') + ln(495, yb, 518, t2, MUT, 1, '3 3') + ln(495, yb, 518, e, MUT, 1, '3 3');
    s += lv(520, t2, 3, RED) + lv(520, e, 2, GRN);
    s += tx(520, t2 - 26, '+0.4Δ' + sb('t') + ' each', { c: RED, fs: 10 }) + tx(520, t2 - 10, 't₂: d' + sb('xy') + ', d' + sb('yz') + ', d' + sb('xz'), { c: RED, b: 1, fs: 11 });
    s += tx(520, e + 20, 'e: d' + sb('x²−y²') + ', d' + sb('z²'), { c: GRN, b: 1, fs: 11 }) + tx(520, e + 36, '−0.6Δ' + sb('t') + ' each', { c: GRN, fs: 10 });
    s += darr(606, t2, e, OR) + tx(613, yb + 5, 'Δ' + sb('t'), { b: 1, c: OR, fs: 14 });
    s += tx(396, 246, 'Δ' + sb('t') + ' = (4/9)Δ₀: too small to force pairing,', { c: NAVY, b: 1, fs: 11 }) + tx(396, 262, 'so tetrahedral complexes are high spin.', { c: NAVY, fs: 11 });
    s += tx(20, 282, 'Ligands lie on the axes and point at d' + sb('x²−y²') + ' and d' + sb('z²') + ', so these rise.', { c: INK, fs: 10 });
    s += tx(396, 282, 'Ligands lie between the axes: the order reverses.', { c: INK, fs: 10 });
    s += tx(350, 306, 'Dashed line: average energy (barycentre). Total energy is conserved: 2(+0.6) + 3(−0.4) = 0.', { mid: 1, c: MUT, fs: 10 });
    return s + '</svg>';
  })();

  /* 12. high spin and low spin d6: [CoF6]3- and [Co(NH3)6]3+ */
  var FIG_SPIN = (function () {
    var s = frame(620, 290);
    function lv(x, y, n, e, c) { var t = ''; for (var i = 0; i < n; i++) { t += ln(x + i * 34, y, x + i * 34 + 26, y, c, 3); if (e[i]) t += tx(x + i * 34 + 13, y - 5, e[i], { mid: 1, b: 1, c: INK, fs: 15 }); } return t; }
    s += tx(160, 28, '[CoF₆]³⁻: weak field, Δ₀ &lt; P', { mid: 1, b: 1, c: GRN, fs: 13 }) + tx(460, 28, '[Co(NH₃)₆]³⁺: strong field, Δ₀ &gt; P', { mid: 1, b: 1, c: RED, fs: 13 });
    s += lv(126, 110, 2, ['↑', '↑'], RED) + lv(110, 170, 3, ['↑↓', '↑', '↑'], GRN);
    s += tx(206, 114, 'e' + sb('g'), { b: 1, c: RED }) + tx(222, 174, 't₂' + sb('g'), { b: 1, c: GRN }) + darr(96, 110, 170, OR) + tx(88, 144, 'Δ₀', { end: 1, b: 1, c: OR });
    s += lv(426, 70, 2, ['', ''], RED) + lv(410, 190, 3, ['↑↓', '↑↓', '↑↓'], GRN);
    s += tx(506, 74, 'e' + sb('g'), { b: 1, c: RED }) + tx(522, 194, 't₂' + sb('g'), { b: 1, c: GRN }) + darr(396, 70, 190, OR) + tx(388, 134, 'Δ₀', { end: 1, b: 1, c: OR });
    s += tx(62, 214, 't₂' + sb('g') + '⁴ e' + sb('g') + '²: high spin (spin free)', { b: 1, fs: 12 }) + tx(160, 232, '4 unpaired electrons, paramagnetic', { mid: 1, c: MUT, fs: 11 }) + tx(160, 248, 'μ = √24 = 4.90 BM', { mid: 1, c: MUT, fs: 11 });
    s += tx(362, 222, 't₂' + sb('g') + '⁶ e' + sb('g') + '⁰: low spin (spin paired)', { b: 1, fs: 12 }) + tx(460, 240, '0 unpaired electrons, diamagnetic', { mid: 1, c: MUT, fs: 11 }) + tx(460, 256, 'CFSE = −2.4Δ₀ + 2P', { mid: 1, c: MUT, fs: 11 });
    s += ln(310, 44, 310, 262, HAIR, 1.5);
    s += tx(310, 280, 'Both are cobalt(III), 3d⁶. Only the size of Δ₀ compared with the pairing energy P decides the filling.', { mid: 1, c: MUT, fs: 10 });
    return s + '</svg>';
  })();

  /* 13. colour wheel and the d-d transition of [Ti(H2O)6]3+ */
  var FIG_COLOUR = (function () {
    var s = frame(640, 290), cx = 150, cy = 150, R = 100;
    var seg = [['Red', '#D7263D', '620–750'], ['Orange', '#F28C28', '590–620'], ['Yellow', '#F2C230', '570–590'], ['Green', '#3BA55C', '495–570'], ['Blue', '#2E6FD8', '450–495'], ['Violet', '#7B3FB8', '380–450']];
    seg.forEach(function (g, i) {
      var a0 = (-90 + i * 60 - 30) * Math.PI / 180, a1 = (-90 + i * 60 + 30) * Math.PI / 180, am = (-90 + i * 60) * Math.PI / 180;
      s += '<path d="M' + cx + ' ' + cy + ' L' + r1(cx + R * Math.cos(a0)) + ' ' + r1(cy + R * Math.sin(a0)) + ' A ' + R + ' ' + R + ' 0 0 1 ' + r1(cx + R * Math.cos(a1)) + ' ' + r1(cy + R * Math.sin(a1)) + ' Z" fill="' + g[1] + '" stroke="#fff" stroke-width="2"/>';
      s += tx(cx + 64 * Math.cos(am), cy + 64 * Math.sin(am) - 2, g[0], { mid: 1, b: 1, c: '#fff', fs: 11 }) + tx(cx + 64 * Math.cos(am), cy + 64 * Math.sin(am) + 11, g[2], { mid: 1, c: '#fff', fs: 9 });
    });
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="16" fill="#FFFDF7"/>' + tx(cx, 30, 'Opposite colours are complementary', { mid: 1, b: 1, c: NAVY, fs: 12 }) + tx(cx, 278, 'wavelength ranges in nm', { mid: 1, c: MUT, fs: 10 });
    /* Ti example */
    var X = 320;
    s += tx(X + 150, 30, '[Ti(H₂O)₆]³⁺: Ti³⁺ is 3d¹', { mid: 1, b: 1, c: NAVY, fs: 13 });
    s += ln(X + 40, 90, X + 66, 90, RED, 3) + ln(X + 74, 90, X + 100, 90, RED, 3) + tx(X + 110, 94, 'e' + sb('g'), { b: 1, c: RED });
    s += ln(X + 30, 170, X + 56, 170, GRN, 3) + ln(X + 64, 170, X + 90, 170, GRN, 3) + ln(X + 98, 170, X + 124, 170, GRN, 3) + tx(X + 134, 174, 't₂' + sb('g'), { b: 1, c: GRN });
    s += tx(X + 43, 164, '↑', { mid: 1, b: 1, fs: 16 }) + '<path d="M' + (X + 48) + ' 160 Q ' + (X + 30) + ' 125 ' + (X + 50) + ' 96" fill="none" stroke="' + OR + '" stroke-width="2" stroke-dasharray="4 3"/>' + head(X + 40, 110, X + 50, 96, OR);
    s += tx(X + 176, 112, 'absorbs 20000 cm⁻¹', { b: 1, c: OR, fs: 12 }) + tx(X + 176, 128, '(λ = 500 nm, green region)', { c: OR, fs: 11 });
    s += tx(X + 176, 150, 'one electron jumps', { c: INK, fs: 11 }) + tx(X + 176, 164, 't₂' + sb('g') + '¹ → e' + sb('g') + '¹ (d–d transition)', { c: INK, fs: 11 });
    s += rect(X + 10, 200, 296, 70, HAIR, '#fff', 8) + tx(X + 158, 222, 'Transmitted light looks purple.', { mid: 1, b: 1, c: '#7B3FB8', fs: 12 });
    s += tx(X + 158, 240, 'd⁰ (Sc³⁺, Ti⁴⁺) and d¹⁰ (Zn²⁺, Cu⁺)', { mid: 1, c: MUT, fs: 11 }) + tx(X + 158, 256, 'have no d–d transition: colourless.', { mid: 1, c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  /* 14. mononuclear carbonyls */
  var FIG_CARB = (function () {
    var s = frame(660, 280);
    function co(cx, cy, dx, dy) { var L = Math.sqrt(dx * dx + dy * dy), ux = dx / L, uy = dy / L; return ln(cx + ux * 15, cy + uy * 15, cx + dx, cy + dy, INK, 2.2) + tx(cx + dx + ux * 16, cy + dy + uy * 16 + 4, 'CO', { mid: 1, b: 1, c: OR, fs: 11 }); }
    var c1 = [110, 140];
    [[0, -66], [-60, 26], [60, 26], [8, 56]].forEach(function (d) { s += co(c1[0], c1[1], d[0], d[1]); });
    s += metal(c1[0], c1[1], 'Ni') + tx(110, 30, '[Ni(CO)₄]', { mid: 1, b: 1, c: NAVY, fs: 13 }) + tx(110, 236, 'tetrahedral, sp³', { mid: 1, fs: 11 }) + tx(110, 252, 'Ni(0), 3d¹⁰, diamagnetic', { mid: 1, c: MUT, fs: 10 });
    var c2 = [330, 140];
    [[0, -70], [0, 70], [-66, 6], [58, -12], [18, 34]].forEach(function (d) { s += co(c2[0], c2[1], d[0], d[1]); });
    s += metal(c2[0], c2[1], 'Fe') + tx(330, 30, '[Fe(CO)₅]', { mid: 1, b: 1, c: NAVY, fs: 13 }) + tx(330, 246, 'trigonal bipyramidal, dsp³', { mid: 1, fs: 11 }) + tx(330, 262, 'Fe(0), diamagnetic', { mid: 1, c: MUT, fs: 10 });
    var c3 = [550, 140];
    [[0, -70], [0, 70], [-70, 4], [70, -4], [-24, 32], [24, -32]].forEach(function (d) { s += co(c3[0], c3[1], d[0], d[1]); });
    s += metal(c3[0], c3[1], 'Cr') + tx(550, 30, '[Cr(CO)₆]', { mid: 1, b: 1, c: NAVY, fs: 13 }) + tx(550, 246, 'octahedral, d²sp³', { mid: 1, fs: 11 }) + tx(550, 262, 'Cr(0), diamagnetic', { mid: 1, c: MUT, fs: 10 });
    s += ln(220, 44, 220, 260, HAIR, 1.5) + ln(440, 44, 440, 260, HAIR, 1.5);
    return s + '</svg>';
  })();

  /* 15. polynuclear carbonyls: Mn2(CO)10 and bridged Co2(CO)8 */
  var FIG_CARB2 = (function () {
    var s = frame(660, 280);
    function co(cx, cy, dx, dy) { var L = Math.sqrt(dx * dx + dy * dy), ux = dx / L, uy = dy / L; return ln(cx + ux * 15, cy + uy * 15, cx + dx, cy + dy, INK, 2) + tx(cx + dx + ux * 15, cy + dy + uy * 15 + 4, 'CO', { mid: 1, b: 1, c: OR, fs: 10 }); }
    var a = [100, 140], b = [220, 140];
    s += ln(a[0] + 15, a[1], b[0] - 15, b[1], RED, 3) + tx(160, 132, 'Mn–Mn', { mid: 1, b: 1, c: RED, fs: 10 });
    [[-58, 0], [0, -58], [0, 58], [-30, 34], [30, -38]].forEach(function (d) { s += co(a[0], a[1], d[0], d[1]); });
    [[58, 0], [0, -58], [0, 58], [30, 34], [-30, -38]].forEach(function (d) { s += co(b[0], b[1], d[0], d[1]); });
    s += metal(a[0], a[1], 'Mn') + metal(b[0], b[1], 'Mn');
    s += tx(160, 28, '[Mn₂(CO)₁₀]', { mid: 1, b: 1, c: NAVY, fs: 13 }) + tx(160, 240, 'ten terminal CO + one Mn–Mn bond', { mid: 1, fs: 11 }) + tx(160, 256, 'no bridging CO', { mid: 1, c: MUT, fs: 10 });
    var c = [430, 150], d = [560, 150];
    s += ln(c[0] + 15, c[1], d[0] - 15, d[1], RED, 3);
    s += ln(c[0] + 12, c[1] - 10, 495, 108, INK, 2) + ln(d[0] - 12, d[1] - 10, 495, 108, INK, 2) + ln(495, 104, 495, 80, INK, 2) + ln(499, 104, 499, 80, INK, 1.6) + tx(497, 74, 'O', { mid: 1, b: 1, c: OR, fs: 11 }) + tx(507, 112, 'C', { b: 1, c: OR, fs: 11 });
    s += ln(c[0] + 12, c[1] + 10, 495, 192, INK, 2) + ln(d[0] - 12, d[1] + 10, 495, 192, INK, 2) + ln(495, 196, 495, 220, INK, 2) + ln(499, 196, 499, 220, INK, 1.6) + tx(497, 234, 'O', { mid: 1, b: 1, c: OR, fs: 11 }) + tx(507, 196, 'C', { b: 1, c: OR, fs: 11 });
    [[-56, 0], [-26, -48], [-26, 48]].forEach(function (q) { s += co(c[0], c[1], q[0], q[1]); });
    [[56, 0], [26, -48], [26, 48]].forEach(function (q) { s += co(d[0], d[1], q[0], q[1]); });
    s += metal(c[0], c[1], 'Co') + metal(d[0], d[1], 'Co');
    s += tx(495, 28, '[Co₂(CO)₈], bridged isomer', { mid: 1, b: 1, c: NAVY, fs: 13 }) + tx(495, 256, 'six terminal + two bridging CO, Co–Co bond', { mid: 1, fs: 11 }) + tx(495, 272, 'the other isomer has no bridging CO', { mid: 1, c: MUT, fs: 10 });
    s += ln(320, 44, 320, 264, HAIR, 1.5);
    return s + '</svg>';
  })();

  /* 16. synergic bonding in M-CO */
  var FIG_SYN = (function () {
    var s = frame(640, 270);
    s += tx(320, 26, 'Synergic bonding in a metal carbonyl', { mid: 1, b: 1, c: NAVY, fs: 14 });
    /* sigma donation row */
    s += tx(20, 62, '1. σ donation', { b: 1, c: OR }) + tx(20, 78, 'lone pair on C goes into an empty metal orbital', { c: MUT, fs: 11 });
    s += metal(140, 120, 'M') + '<ellipse cx="185" cy="120" rx="26" ry="14" fill="rgba(14,58,138,.10)" stroke="' + NAVY + '" stroke-width="1.4"/>' + tx(185, 106, 'empty', { mid: 1, c: NAVY, fs: 9 });
    s += '<ellipse cx="262" cy="120" rx="22" ry="13" fill="rgba(255,107,10,.25)" stroke="' + OR + '" stroke-width="1.4"/>' + tx(262, 124, '••', { mid: 1, b: 1, c: INK });
    s += tx(300, 124, 'C', { mid: 1, b: 1, fs: 14 }) + ln(310, 116, 346, 116, INK, 1.8) + ln(310, 120, 346, 120, INK, 1.8) + ln(310, 124, 346, 124, INK, 1.8) + tx(358, 124, 'O', { mid: 1, b: 1, fs: 14 });
    s += arr(246, 140, 200, 140, OR, 2);
    /* pi back-donation row */
    s += tx(20, 172, '2. π back-donation', { b: 1, c: GRN }) + tx(20, 188, 'electrons from a filled metal d orbital go into the empty π* of CO', { c: MUT, fs: 11 });
    s += metal(140, 232, 'M') + '<ellipse cx="185" cy="232" rx="26" ry="14" fill="rgba(31,139,92,.22)" stroke="' + GRN + '" stroke-width="1.4"/>' + tx(185, 236, '••', { mid: 1, b: 1, c: INK }) + tx(185, 260, 'filled d', { mid: 1, c: GRN, fs: 9 });
    s += tx(300, 236, 'C', { mid: 1, b: 1, fs: 14 }) + ln(310, 228, 346, 228, INK, 1.8) + ln(310, 232, 346, 232, INK, 1.8) + ln(310, 236, 346, 236, INK, 1.8) + tx(358, 236, 'O', { mid: 1, b: 1, fs: 14 });
    s += '<ellipse cx="300" cy="210" rx="10" ry="13" fill="none" stroke="' + GRN + '" stroke-width="1.3" stroke-dasharray="3 2"/><ellipse cx="358" cy="210" rx="10" ry="13" fill="none" stroke="' + GRN + '" stroke-width="1.3" stroke-dasharray="3 2"/>' + tx(329, 214, 'π*', { mid: 1, b: 1, c: GRN, fs: 11 });
    s += arr(214, 222, 286, 212, GRN, 2);
    s += rect(408, 56, 216, 196, HAIR, '#fff', 8);
    s += tx(516, 80, 'Result', { mid: 1, b: 1, c: NAVY }) + tx(420, 104, 'Each effect helps the other:', { fs: 11 }) + tx(420, 120, 'σ donation makes the metal', { fs: 11 }) + tx(420, 136, 'electron-rich, which feeds', { fs: 11 }) + tx(420, 152, 'π back-donation.', { fs: 11 });
    s += tx(420, 178, 'M–C bond: stronger, shorter', { b: 1, c: GRN, fs: 11 }) + tx(420, 196, 'C–O bond: slightly weaker', { b: 1, c: RED, fs: 11 }) + tx(420, 212, '(electrons enter π* of CO)', { c: MUT, fs: 10 }) + tx(420, 236, 'Metal is in a low (often 0) state', { c: MUT, fs: 10 });
    return s + '</svg>';
  })();

  /* data for the labs */
  function L(n, name, q, d) { return [n, name, q, d || 1]; }
  var OXDATA = [
    { f: 'K₄[Fe(CN)₆]', ion: '[Fe(CN)₆]⁴⁻', q: -4, M: 'Fe', Z: 26, g: 8, L: [L(6, 'CN⁻', -1)] },
    { f: 'K₃[Fe(CN)₆]', ion: '[Fe(CN)₆]³⁻', q: -3, M: 'Fe', Z: 26, g: 8, L: [L(6, 'CN⁻', -1)] },
    { f: '[Co(NH₃)₆]Cl₃', ion: '[Co(NH₃)₆]³⁺', q: 3, M: 'Co', Z: 27, g: 9, L: [L(6, 'NH₃', 0)] },
    { f: '[Ni(CO)₄]', ion: '[Ni(CO)₄]', q: 0, M: 'Ni', Z: 28, g: 10, L: [L(4, 'CO', 0)] },
    { f: '[Fe(CO)₅]', ion: '[Fe(CO)₅]', q: 0, M: 'Fe', Z: 26, g: 8, L: [L(5, 'CO', 0)] },
    { f: '[Cr(CO)₆]', ion: '[Cr(CO)₆]', q: 0, M: 'Cr', Z: 24, g: 6, L: [L(6, 'CO', 0)] },
    { f: '[Ni(en)₃]Cl₂', ion: '[Ni(en)₃]²⁺', q: 2, M: 'Ni', Z: 28, g: 10, L: [L(3, 'en', 0, 2)] },
    { f: 'K₂[PtCl₆]', ion: '[PtCl₆]²⁻', q: -2, M: 'Pt', Z: 78, g: 10, L: [L(6, 'Cl⁻', -1)] },
    { f: 'K[Ag(CN)₂]', ion: '[Ag(CN)₂]⁻', q: -1, M: 'Ag', Z: 47, g: 11, L: [L(2, 'CN⁻', -1)] },
    { f: '[Cu(NH₃)₄]SO₄', ion: '[Cu(NH₃)₄]²⁺', q: 2, M: 'Cu', Z: 29, g: 11, L: [L(4, 'NH₃', 0)] },
    { f: '[Co(NH₃)₅Cl]Cl₂', ion: '[Co(NH₃)₅Cl]²⁺', q: 2, M: 'Co', Z: 27, g: 9, L: [L(5, 'NH₃', 0), L(1, 'Cl⁻', -1)] },
    { f: 'K₃[Cr(C₂O₄)₃]', ion: '[Cr(C₂O₄)₃]³⁻', q: -3, M: 'Cr', Z: 24, g: 6, L: [L(3, 'C₂O₄²⁻', -2, 2)] },
    { f: 'K₂[Ni(CN)₄]', ion: '[Ni(CN)₄]²⁻', q: -2, M: 'Ni', Z: 28, g: 10, L: [L(4, 'CN⁻', -1)] },
    { f: '[Fe(H₂O)₆]SO₄', ion: '[Fe(H₂O)₆]²⁺', q: 2, M: 'Fe', Z: 26, g: 8, L: [L(6, 'H₂O', 0)] },
    { f: '[Pt(NH₃)₂Cl₂]', ion: '[Pt(NH₃)₂Cl₂]', q: 0, M: 'Pt', Z: 78, g: 10, L: [L(2, 'NH₃', 0), L(2, 'Cl⁻', -1)] },
    { f: 'Ca[Co(NH₃)Cl(C₂O₄)₂]', ion: '[Co(NH₃)Cl(C₂O₄)₂]²⁻', q: -2, M: 'Co', Z: 27, g: 9, L: [L(1, 'NH₃', 0), L(1, 'Cl⁻', -1), L(2, 'C₂O₄²⁻', -2, 2)] },
    { f: '[Co(en)₃]Cl₃', ion: '[Co(en)₃]³⁺', q: 3, M: 'Co', Z: 27, g: 9, L: [L(3, 'en', 0, 2)] },
    { f: 'Na₂[Zn(CN)₄]', ion: '[Zn(CN)₄]²⁻', q: -2, M: 'Zn', Z: 30, g: 12, L: [L(4, 'CN⁻', -1)] },
    { f: 'Na[Fe(EDTA)]', ion: '[Fe(EDTA)]⁻', q: -1, M: 'Fe', Z: 26, g: 8, L: [L(1, 'EDTA⁴⁻', -4, 6)] },
    { f: '[Cr(NH₃)₆]Cl₃', ion: '[Cr(NH₃)₆]³⁺', q: 3, M: 'Cr', Z: 24, g: 6, L: [L(6, 'NH₃', 0)] },
    { f: 'Na₃[Co(NO₂)₆]', ion: '[Co(NO₂)₆]³⁻', q: -3, M: 'Co', Z: 27, g: 9, L: [L(6, 'NO₂⁻', -1)] },
    { f: '[Co(NH₃)₄Cl₂]Cl', ion: '[Co(NH₃)₄Cl₂]⁺', q: 1, M: 'Co', Z: 27, g: 9, L: [L(4, 'NH₃', 0), L(2, 'Cl⁻', -1)] }
  ];
  var MAGDATA = [
    ['[Ti(H₂O)₆]³⁺', 'Ti³⁺, octahedral', 1, 'Ti³⁺ is 3d¹: t₂g¹.'],
    ['[Cr(NH₃)₆]³⁺', 'Cr³⁺, octahedral', 3, 'Cr³⁺ is 3d³: t₂g³, three unpaired whatever the ligand.'],
    ['[Fe(H₂O)₆]³⁺', 'high spin', 5, 'Fe³⁺ is 3d⁵; H₂O is weak (Δ₀ &lt; P): t₂g³e_g².'],
    ['[Fe(CN)₆]³⁻', 'low spin', 1, 'Fe³⁺ is 3d⁵; CN⁻ is strong (Δ₀ &gt; P): t₂g⁵.'],
    ['[Fe(CN)₆]⁴⁻', 'low spin', 0, 'Fe²⁺ is 3d⁶; CN⁻ is strong: t₂g⁶, all paired.'],
    ['[CoF₆]³⁻', 'high spin', 4, 'Co³⁺ is 3d⁶; F⁻ is weak: t₂g⁴e_g².'],
    ['[Co(NH₃)₆]³⁺', 'low spin', 0, 'Co³⁺ is 3d⁶; NH₃ pairs the electrons: t₂g⁶.'],
    ['[Ni(CN)₄]²⁻', 'square planar', 0, 'Ni²⁺ is 3d⁸; in the square planar complex all eight d electrons are paired.'],
    ['[NiCl₄]²⁻', 'tetrahedral', 2, 'Ni²⁺ is 3d⁸; tetrahedral, high spin: e⁴t₂⁴.'],
    ['[MnCl₄]²⁻', 'tetrahedral', 5, 'Mn²⁺ is 3d⁵; tetrahedral, high spin: all five d electrons unpaired.'],
    ['[Cu(NH₃)₄]²⁺', 'Cu²⁺', 1, 'Cu²⁺ is 3d⁹: always one unpaired electron.'],
    ['[Fe(H₂O)₆]²⁺', 'high spin', 4, 'Fe²⁺ is 3d⁶; H₂O is weak: t₂g⁴e_g².'],
    ['[Cr(H₂O)₆]²⁺', 'high spin', 4, 'Cr²⁺ is 3d⁴; H₂O is weak: t₂g³e_g¹.'],
    ['[CoCl₄]²⁻', 'tetrahedral', 3, 'Co²⁺ is 3d⁷; tetrahedral: e⁴t₂³.'],
    ['[Zn(NH₃)₄]²⁺', 'Zn²⁺', 0, 'Zn²⁺ is 3d¹⁰: all paired.']
  ];
  function octConf(n, low) {
    var t, e;
    if (low) { t = Math.min(n, 6); e = n - t; }
    else { t = n <= 3 ? n : n <= 5 ? 3 : n <= 8 ? n - 2 : 6; e = n - t; }
    var pt = Math.max(0, t - 3), pe = Math.max(0, e - 2);
    return { t: t, e: e, p: pt + pe, pi: Math.max(0, n - 5), u: (t - 2 * pt) + (e - 2 * pe) };
  }
  var BANDS = [[380, 435, 'violet', 'yellow-green'], [435, 480, 'blue', 'yellow'], [480, 490, 'green-blue', 'orange'], [490, 500, 'blue-green', 'red'], [500, 560, 'green', 'purple (red-violet)'], [560, 580, 'yellow-green', 'violet'], [580, 595, 'yellow', 'blue'], [595, 605, 'orange', 'green-blue'], [605, 751, 'red', 'blue-green']];
  function bandOf(l) { for (var i = 0; i < BANDS.length; i++) if (l >= BANDS[i][0] && l < BANDS[i][1]) return BANDS[i]; return BANDS[BANDS.length - 1]; }
  function band(l) { return bandOf(l)[2]; }
  function compl(l) { return bandOf(l)[3]; }


  window.TC12 = {
    id: 'u5', name: 'TN Class 12 Chemistry',
    lead: 'Coordination chemistry explains compounds such as K₄[Fe(CN)₆], cisplatin, haemoglobin and chlorophyll, in which a metal ion holds a fixed set of molecules or ions round itself. The unit builds in a clear order: why complexes are different from double salts, Werner’s two valences, the vocabulary (ligand, denticity, coordination number, oxidation state), naming by the IUPAC rules, isomerism, and then two bonding theories: valence bond theory (hybridisation and magnetism) and crystal field theory (splitting, spin and colour). It ends with metal carbonyls, stability constants and uses. Most marks come from four skills you can practise: finding the oxidation state and coordination number, naming, drawing isomers, and working out hybridisation, spin and CFSE. Practise each skill in the labs until it is automatic.',
    path: [
      ['Double salts and Werner', 'Learn how a complex differs from a double salt (Mohr’s salt against K₄[Fe(CN)₆]) and Werner’s postulates. Use the CoCl₃·nNH₃ table to explain primary and secondary valence, and learn the two limitations of his theory.'],
      ['Vocabulary', 'Learn coordination entity, central ion, ligand, donor atom, denticity (mono, bi, poly, ambidentate, chelate), coordination sphere, polyhedron, coordination number and oxidation state. Work the oxidation state lab until you can do any complex in under a minute.'],
      ['Naming', 'Learn the naming rules in order (cation first, ligands alphabetically, prefixes, -ate for anions, oxidation state in Roman numerals) and the ligand names (chlorido, cyanido, ammine, aqua, nitrito-κN). Work the naming lab and write the formula back from each name.'],
      ['Isomerism', 'Learn the four structural types with one example pair each, then draw cis/trans [Pt(NH₃)₂Cl₂], fac/mer [Co(NH₃)₃Cl₃], the [Co(en)₃]³⁺ enantiomers and the three stereoisomers of [CoCl₂(en)₂]⁺. Use the isomer sorting lab.'],
      ['Valence bond theory', 'For each complex: find the oxidation state, write the d configuration, decide whether the ligand pairs electrons, choose the hybridisation, then state geometry, inner or outer orbital and magnetism. Practise with the hybridisation lab and spin-only moments.'],
      ['Crystal field theory', 'Draw the octahedral and tetrahedral splitting diagrams, learn the spectrochemical series, decide high or low spin from Δ₀ and P, calculate CFSE with the book’s formula and explain colour by d–d transitions. Use the CFSE calculator and the series ordering lab.'],
      ['Carbonyls, stability and uses', 'Learn the structures of Ni(CO)₄, Fe(CO)₅, Cr(CO)₆, Mn₂(CO)₁₀ and Co₂(CO)₈ and synergic bonding; stepwise and overall stability constants; and ten uses of complexes. Then do every practice question and the memory cards.']
    ],
    cold: [
      ['Werner’s two valences', 'Primary valence = oxidation state, ionisable, non-directional, satisfied by anions. Secondary valence = coordination number, non-ionisable, directional, decides the shape.'],
      ['Oxidation state of the metal', 'Charge on the complex ion = oxidation state of the metal + sum of the charges of the ligands. In [Co(NH₃)₅Cl]²⁺: x + 0 − 1 = +2, so x = +3.'],
      ['Naming order', 'Cation before anion. Inside the bracket: ligands in alphabetical order (prefixes ignored), then the metal, with -ate for an anionic complex and the oxidation state in Roman numerals: potassium hexacyanidoferrate(II).'],
      ['Hybridisation and shape', 'CN 2 sp linear; CN 4 sp³ tetrahedral or dsp² square planar; CN 5 dsp³ trigonal bipyramidal; CN 6 d²sp³ (inner orbital, low spin) or sp³d² (outer orbital, high spin) octahedral.'],
      ['Crystal field splitting', 'Octahedral: e_g up by 0.6Δ₀, t₂g down by 0.4Δ₀. Tetrahedral: reversed, with $\\Delta_t = \\frac{4}{9}\\Delta_o$. Δ₀ > P gives low spin; Δ₀ < P gives high spin.'],
      ['Spin-only magnetic moment', '$\\mu = \\sqrt{n(n+2)}$ BM, where n is the number of unpaired electrons: 1.73, 2.83, 3.87, 4.90, 5.92 BM for n = 1 to 5.']
    ],
    topics: [
      {
        id: 'dsalt', icon: '🧂', name: 'Coordination compounds and double salts', sec: '5.1',
        idea: '<p>When two stable salts are mixed in the right proportion and crystallised, two kinds of addition compound can form.</p><p><b>Double salts</b> (lattice compounds) exist only in the solid. In water they break up completely into all their simple ions, so the solution gives the tests of every ion present. <b>Mohr’s salt</b>, FeSO₄·(NH₄)₂SO₄·6H₂O, gives Fe²⁺, NH₄⁺ and SO₄²⁻; <b>potash alum</b>, K₂SO₄·Al₂(SO₄)₃·24H₂O, gives K⁺, Al³⁺ and SO₄²⁻; <b>carnallite</b>, KCl·MgCl₂·6H₂O, gives K⁺, Mg²⁺ and Cl⁻.</p><p><b>Coordination compounds</b> (complex compounds) keep their identity in solution. When Fe(CN)₂ is treated with KCN, the product K₄[Fe(CN)₆] dissolves to give K⁺ and the <b>complex ion</b> [Fe(CN)₆]⁴⁻. The solution gives no test for Fe²⁺ or for CN⁻, because those are held inside the complex ion. A coordination compound is therefore one in which a central metal atom or ion is bonded to a fixed number of ions or molecules (ligands) by coordinate bonds, and the unit stays intact in solution.</p><p>Coordination compounds are everywhere: haemoglobin (iron), chlorophyll (magnesium) and vitamin B₁₂ (cobalt) are complexes, and so are many dyes, catalysts and medicines such as cisplatin.</p>',
        fig: FIG_DS, cap: 'In water, Mohr’s salt breaks up into all its ions, while K₄[Fe(CN)₆] gives only K⁺ and the intact complex ion [Fe(CN)₆]⁴⁻.',
        f: [
          ['Double salt', 'An addition compound stable only in the solid; in water it dissociates completely into its simple ions (Mohr’s salt, potash alum, carnallite)'],
          ['Coordination (complex) compound', 'A central metal atom or ion bonded to a definite number of ligands by coordinate bonds; the complex ion keeps its identity in solution'],
          ['Complex ion', 'The charged unit written in square brackets, e.g. [Fe(CN)₆]⁴⁻, [Cu(NH₃)₄]²⁺'],
          ['Test for identity', 'A double salt solution gives the tests of all its ions; a complex gives tests only for the ions outside the bracket'],
          ['Mohr’s salt', 'FeSO₄·(NH₄)₂SO₄·6H₂O: ferrous ammonium sulphate, a double salt']
        ],
        rx: [
          ['FeSO₄ + (NH₄)₂SO₄ + 6H₂O → FeSO₄·(NH₄)₂SO₄·6H₂O', 'Mohr’s salt crystallises from a solution of equimolar FeSO₄ and (NH₄)₂SO₄: a double salt'],
          ['Fe(CN)₂ + 4KCN → K₄[Fe(CN)₆]', 'Formation of potassium hexacyanidoferrate(II), a coordination compound'],
          ['K₄[Fe(CN)₆] → 4K⁺ + [Fe(CN)₆]⁴⁻', 'In water the complex ion stays intact: no free Fe²⁺ or CN⁻'],
          ['CuSO₄ + 4NH₃ → [Cu(NH₃)₄]SO₄', 'Pale blue copper sulphate solution turns deep blue: tetraamminecopper(II) sulphate forms']
        ],
        ex: [
          ['An aqueous solution of potash alum gives a white precipitate with BaCl₂ and the tests for K⁺ and Al³⁺. A solution of K₄[Fe(CN)₆] gives the test for K⁺ but no test for Fe²⁺. Explain.', 'Potash alum, K₂SO₄·Al₂(SO₄)₃·24H₂O, is a <b>double salt</b>: in water it dissociates completely into K⁺, Al³⁺ and SO₄²⁻, so every ion can be detected (SO₄²⁻ gives white BaSO₄).<br>K₄[Fe(CN)₆] is a <b>coordination compound</b>: it ionises as 4K⁺ + [Fe(CN)₆]⁴⁻. The Fe²⁺ is locked inside the complex ion by six coordinate bonds, so it is not free to give its usual test.'],
          ['Which of these behave as double salts and which as complexes in water: (i) carnallite, (ii) [Ag(NH₃)₂]Cl, (iii) Mohr’s salt, (iv) K₃[Fe(CN)₆]?', 'Double salts: (i) carnallite KCl·MgCl₂·6H₂O and (iii) Mohr’s salt: they give all their ions.<br>Complexes: (ii) gives [Ag(NH₃)₂]⁺ and Cl⁻; (iv) gives 3K⁺ and [Fe(CN)₆]³⁻.']
        ],
        rules: [['Square brackets mean the unit survives in water.', 'Anything written inside [ ] does not give its own ionic tests; only ions outside the bracket do.'], ['A dot in a formula (·) usually means a double salt or water of crystallisation.', 'But some books write complexes in the old dot form (CoCl₃·6NH₃); decide by how the compound behaves in water, not by how it is written.']],
        hooks: [['Double salt: “divorce in water”', 'Both partners separate completely. Complex: “married for life”: the complex ion stays together.'], ['Mohr = more ions', 'Mohr’s salt gives more kinds of ions in water (Fe²⁺, NH₄⁺, SO₄²⁻) than a complex of similar size.']],
        mist: ['Saying K₄[Fe(CN)₆] solution gives the test for cyanide ions. The CN⁻ are bound to iron and are not free.', 'Calling Mohr’s salt a complex because it contains water molecules. It is a double salt: all its ions are free in water.', 'Writing the complex ion without its charge: [Fe(CN)₆] instead of [Fe(CN)₆]⁴⁻.'],
        board: 'A steady 2-mark question: “Distinguish between a double salt and a coordination compound with an example.” The one-mark version asks which compound gives the test of all its ions.',
        ask: ['1 mark: identify the double salt in a list', '2 marks: differences between double salts and complexes', '2 marks: why K₄[Fe(CN)₆] gives no test for Fe²⁺'],
        lab: 'cmplxbal'
      },
      {
        id: 'werner', icon: '🧪', name: 'Werner’s theory of coordination compounds', sec: '5.2 and 5.2.1',
        idea: '<p>Alfred Werner (Nobel Prize, 1913) studied the cobalt(III) chloride–ammonia compounds CoCl₃·6NH₃, CoCl₃·5NH₃ and CoCl₃·4NH₃. With excess AgNO₃ they precipitate 3, 2 and 1 mol of AgCl per mole respectively, although each contains three chlorines. Only the chloride ions outside the metal’s inner sphere are free to precipitate. From such experiments he proposed:</p><ol><li>The central metal has <b>two kinds of valence</b>: a <b>primary valence</b>, which is its <b>oxidation state</b>, and a <b>secondary valence</b>, which is its <b>coordination number</b>.</li><li><b>Primary valences</b> are ionisable, are usually positive and are satisfied by negative ions. They are <b>non-directional</b>.</li><li><b>Secondary valences</b> are non-ionisable and are satisfied by negative ions, neutral molecules (and occasionally positive ions) or a mix of these. Every metal has a fixed secondary valence.</li><li>The ions or molecules bound by secondary valences form the <b>coordination sphere</b> (inner sphere), shown in square brackets; the loosely held ions outside it form the <b>ionisation sphere</b> and dissociate in solution.</li><li><b>Secondary valences are directional</b>, so the complex has a definite shape: a secondary valence of 6 gives an <b>octahedron</b>; 4 gives a <b>tetrahedron or square plane</b>.</li></ol><p>A negative ion such as Cl⁻ inside the sphere can satisfy <b>both</b> a primary and a secondary valence at once. Werner’s formulas: [Co(NH₃)₆]Cl₃ (yellow), [Co(NH₃)₅Cl]Cl₂ (purple), [Co(NH₃)₄Cl₂]Cl, which exists in two forms, green (trans) and violet (cis). The existence of exactly two isomers of [Co(NH₃)₄Cl₂]⁺ supported his octahedral shape, which was a remarkable prediction made before X-ray methods.</p><p><b>Limitations (5.2.1).</b> Werner’s theory explained the bonding and shapes of many complexes, but it could <b>not explain their colour or their magnetic properties</b>, nor why only certain metals form complexes with certain ligands. These were explained later by valence bond and crystal field theories.</p><p><b>Supporting evidence (molar conductance).</b> The number of ions given in solution matches the formulas: [Co(NH₃)₆]Cl₃ gives 4 ions, [Co(NH₃)₅Cl]Cl₂ gives 3, [Co(NH₃)₄Cl₂]Cl gives 2, and [Co(NH₃)₃Cl₃] gives none (a non-electrolyte), so conductance falls in that order.</p>',
        fig: FIG_WERNER, cap: 'Werner’s picture of [Co(NH₃)₅Cl]Cl₂: six secondary valences (solid) make the octahedral coordination sphere; three primary valences (dashed) are met by two ionisable Cl⁻ and one coordinated Cl.',
        f: [
          ['Primary valence', 'Oxidation state; ionisable; satisfied by anions; non-directional (shown by dashed lines)'],
          ['Secondary valence', 'Coordination number; non-ionisable; satisfied by anions or neutral molecules; directional, so it fixes the geometry (solid lines)'],
          ['Coordination sphere', 'Metal + ligands held by secondary valences, written in [ ]'],
          ['Ionisation sphere', 'Ions outside the brackets; free in solution'],
          ['Secondary valence 6 / 4', 'Octahedral / tetrahedral or square planar'],
          ['Limitation', 'Could not explain the colour and magnetic properties of complexes']
        ],
        rx: [
          ['[Co(NH₃)₆]Cl₃ + 3AgNO₃ → [Co(NH₃)₆](NO₃)₃ + 3AgCl↓', 'All three Cl⁻ are in the ionisation sphere: 3 mol AgCl'],
          ['[Co(NH₃)₅Cl]Cl₂ + 2AgNO₃ → [Co(NH₃)₅Cl](NO₃)₂ + 2AgCl↓', 'One Cl is coordinated and not precipitated: 2 mol AgCl'],
          ['[Co(NH₃)₄Cl₂]Cl + AgNO₃ → [Co(NH₃)₄Cl₂]NO₃ + AgCl↓', 'Two Cl coordinated: 1 mol AgCl']
        ],
        der: [
          {
            h: 'How Werner worked out the formula of a complex from AgNO₃ precipitation (CoCl₃·5NH₃ as the example)',
            steps: [
              'Treat one mole of CoCl₃·5NH₃ with excess AgNO₃ solution. Weigh the AgCl formed: it corresponds to 2 mol of AgCl.',
              'Only free (ionisable) Cl⁻ is precipitated, so 2 Cl⁻ lie in the ionisation sphere and satisfy 2 of the 3 primary valences of Co³⁺.',
              'The third Cl must be held by the metal through a secondary valence, so it is inside the coordination sphere, where it also satisfies the third primary valence.',
              'Cobalt(III) has a secondary valence of 6: five NH₃ plus one Cl fill it. The formula is [Co(NH₃)₅Cl]Cl₂, which gives 3 ions in solution (1 complex cation + 2 Cl⁻), matching its molar conductance.'
            ],
            res: 'CoCl₃·5NH₃ is [Co(NH₃)₅Cl]Cl₂: primary valence 3, secondary valence 6, two ionisable chlorides.'
          }
        ],
        ex: [
          ['One mole of CrCl₃·6H₂O gives 2 mol of AgCl with excess AgNO₃. Assign primary and secondary valence and write the structural formula. (Evaluate yourself style)', 'Only 2 Cl⁻ precipitate, so 2 Cl⁻ are outside the sphere and 1 Cl is coordinated.<br>Secondary valence of Cr³⁺ = 6: one Cl and five H₂O are coordinated; the sixth water is lattice water.<br>Formula: <b>[Cr(H₂O)₅Cl]Cl₂·H₂O</b>. Primary valence = 3 (oxidation state +3); secondary valence = 6.'],
          ['How many moles of AgCl are precipitated when one mole of CoCl₃·4NH₃ is treated with excess AgNO₃? Write its formula and the number of ions it gives in water.', 'Co³⁺ needs six ligands: 4 NH₃ + 2 Cl. Formula <b>[Co(NH₃)₄Cl₂]Cl</b>.<br>Only one Cl⁻ is outside: <b>1 mol AgCl</b>.<br>In water it gives [Co(NH₃)₄Cl₂]⁺ and Cl⁻: <b>2 ions</b>.'],
          ['Arrange in increasing order of molar conductance: [Co(NH₃)₃Cl₃], [Co(NH₃)₆]Cl₃, [Co(NH₃)₄Cl₂]Cl, [Co(NH₃)₅Cl]Cl₂.', 'Count the ions each gives: 0, 4, 2, 3.<br>Increasing conductance: <b>[Co(NH₃)₃Cl₃] &lt; [Co(NH₃)₄Cl₂]Cl &lt; [Co(NH₃)₅Cl]Cl₂ &lt; [Co(NH₃)₆]Cl₃</b>.']
        ],
        rules: [['Moles of AgCl = number of Cl⁻ outside the bracket.', 'Coordinated chloride does not react with AgNO₃ in the cold.'], ['Fill the secondary valence first.', 'Put the neutral molecules in the sphere, then add as many anions as needed to reach the coordination number; the rest go outside.']],
        hooks: [['Primary = Positive charge = Precipitates', 'Primary valence is the oxidation state and the ionisable part. Secondary = Shape = Sphere.'], ['Yellow 3, purple 2, green and violet 1', 'The AgCl count falls by one each time an NH₃ is replaced by a Cl in the sphere.']],
        mist: ['Saying primary valence is directional. It is the secondary valence that is directional.', 'Writing CoCl₃·4NH₃ as [Co(NH₃)₄]Cl₃: cobalt(III) needs six ligands, so two Cl must be coordinated.', 'Forgetting that a coordinated Cl⁻ satisfies both a primary and a secondary valence.'],
        board: 'Werner’s postulates are a favourite 3-mark question (often with “write one limitation”). AgCl-precipitation problems (find the formula of CoCl₃·xNH₃ or CrCl₃·6H₂O) come as 2 or 3 marks.',
        ask: ['1 mark: primary valence means ...', '2 marks: limitation of Werner’s theory', '3 marks: postulates of Werner’s theory', '3 marks: formula from moles of AgCl precipitated'],
        lab: 'oxcalc'
      },
      {
        id: 'terms', icon: '🔤', name: 'Important terms: ligands, denticity, coordination number, oxidation state', sec: '5.3 (5.3.1 to 5.3.3 and the terms after them)',
        idea: '<p>Take K₄[Fe(CN)₆] as the example throughout.</p><ul><li><b>Coordination entity</b>: the central atom with the groups attached to it, written in square brackets: [Fe(CN)₆]⁴⁻, [Ni(CO)₄].</li><li><b>Central atom or ion</b>: the metal at the centre (Fe²⁺). It accepts electron pairs from the ligands, so it is a <b>Lewis acid</b>.</li><li><b>Ligands</b>: the ions or molecules bound to it (CN⁻). Each gives at least one electron pair, so a ligand is a <b>Lewis base</b>. The atom that actually bonds to the metal is the <b>donor atom</b> (C in CN⁻, N in NH₃, O in H₂O).</li><li><b>Coordination sphere</b>: the complex ion with its charge, inside the brackets; the ions outside are <b>counter ions</b> (K⁺).</li><li><b>Coordination polyhedron</b>: the 3-D arrangement of donor atoms round the metal: octahedral in [Fe(CN)₆]⁴⁻, tetrahedral in [Ni(CO)₄], square planar in [Ni(CN)₄]²⁻.</li><li><b>Coordination number (CN)</b>: the number of donor atoms bonded to the metal, which equals the number of σ bonds from ligands to metal. [Fe(CN)₆]⁴⁻: 6. [Ni(en)₃]²⁺: 6 as well, because each en has two donor N atoms.</li><li><b>Oxidation state</b>: the charge the metal would carry if all ligands were removed with their shared electron pairs. Net charge of the complex = oxidation state of the metal + Σ (number of ligands × charge of each).</li></ul><p><b>Denticity</b> is the number of donor atoms one ligand uses. <b>Monodentate</b>: one donor (NH₃, H₂O, Cl⁻, CN⁻, CO, py). <b>Bidentate</b>: two donors (en = ethane-1,2-diamine, H₂NCH₂CH₂NH₂; ox²⁻ = oxalate, C₂O₄²⁻; dmg⁻). <b>Polydentate</b>: several donors; EDTA⁴⁻ is <b>hexadentate</b> (2 N + 4 O). A polydentate ligand that grips the metal through two or more donors forms a ring and is called a <b>chelating ligand</b>; the complex is a <b>chelate</b>, and chelates are more stable than similar complexes of monodentate ligands. An <b>ambidentate</b> ligand has two possible donor atoms but uses one at a time: NO₂⁻ (through N, nitrito-κN, or through O, nitrito-κO), SCN⁻ (through S, thiocyanato-κS, or N, thiocyanato-κN), CN⁻.</p><p><b>Types of complexes.</b> By charge: <b>cationic</b> [Ag(NH₃)₂]⁺, [Co(NH₃)₆]³⁺; <b>anionic</b> [Ag(CN)₂]⁻, [Fe(CN)₆]⁴⁻; <b>neutral</b> [Ni(CO)₄], [Fe(CO)₅], [Co(NH₃)₃Cl₃]. By ligands: <b>homoleptic</b> (one kind of ligand: [Co(NH₃)₆]³⁺) and <b>heteroleptic</b> (more than one kind: [Co(NH₃)₅Cl]²⁺, [Pt(NH₃)₂Cl₂]).</p>',
        fig: FIG_ANAT, cap: 'The parts of a coordination compound, labelled on K₄[Fe(CN)₆].',
        figs: [{ svg: FIG_DENT, cap: 'Denticity: NH₃ uses one donor atom, en and oxalate two (forming five-membered chelate rings), EDTA⁴⁻ six. Ambidentate ligands can bind through either of two atoms.' }],
        f: [
          ['Ligand', 'Ion or molecule that donates an electron pair to the metal (Lewis base)'],
          ['Central metal', 'Accepts electron pairs (Lewis acid)'],
          ['Coordination number', 'Number of donor atoms (σ bonds) round the metal, not the number of ligands'],
          ['Oxidation state', '$x + \\sum(\\text{ligand charges}) = \\text{charge on the complex ion}$'],
          ['Denticity', 'Number of donor atoms used by one ligand: mono (NH₃), bi (en, ox²⁻), hexa (EDTA⁴⁻)'],
          ['Chelate', 'Ring complex formed by a polydentate ligand; extra stability (chelate effect)'],
          ['Ambidentate', 'Two possible donor atoms, one used at a time: NO₂⁻, SCN⁻, CN⁻'],
          ['Homoleptic / heteroleptic', 'Only one kind of ligand / more than one kind']
        ],
        ex: [
          ['For [Pt(NO₂)(H₂O)(NH₃)₂]Br, identify the central atom, ligands, coordination entity, oxidation number and coordination number. (Evaluate yourself)', 'Central atom: <b>Pt</b>. Ligands: NO₂⁻ (nitrito-κN), H₂O, two NH₃. Coordination entity: <b>[Pt(NO₂)(H₂O)(NH₃)₂]⁺</b> (Br⁻ is the counter ion).<br>Oxidation state: x + (−1) + 0 + 2(0) = +1, so <b>x = +2</b>.<br>Coordination number: four monodentate ligands, <b>CN = 4</b>.'],
          ['Find the oxidation state and coordination number of the metal in (i) K₃[Cr(C₂O₄)₃], (ii) [Ni(en)₃]Cl₂, (iii) Na₂[Ni(EDTA)].', '(i) Complex ion [Cr(C₂O₄)₃]³⁻: x + 3(−2) = −3, <b>x = +3</b>; oxalate is bidentate: CN = 3 × 2 = <b>6</b>.<br>(ii) [Ni(en)₃]²⁺: en is neutral, <b>x = +2</b>; CN = 3 × 2 = <b>6</b>.<br>(iii) [Ni(EDTA)]²⁻: x + (−4) = −2, <b>x = +2</b>; EDTA is hexadentate, <b>CN = 6</b>.'],
          ['Find the oxidation state of cobalt in Ca[Co(NH₃)Cl(ox)₂] and its coordination number.', 'Ca²⁺ is outside, so the complex ion is [Co(NH₃)Cl(ox)₂]²⁻.<br>x + 0 + (−1) + 2(−2) = −2 → <b>x = +3</b>.<br>Donor atoms: NH₃ (1) + Cl (1) + 2 ox (2 × 2) = <b>6</b>.']
        ],
        rules: [['Coordination number counts donor atoms, not ligands.', 'Three en ligands give CN 6; one EDTA gives CN 6; two ox give CN 4.'], ['Know the ligand charges.', 'Neutral: NH₃, H₂O, CO, NO, en, py. −1: Cl⁻, Br⁻, CN⁻, OH⁻, NO₂⁻, SCN⁻. −2: ox²⁻, CO₃²⁻, SO₄²⁻. −4: EDTA⁴⁻.']],
        hooks: [['Metal = acid, ligand = base', 'The metal accepts pairs (Lewis acid); the ligand donates them (Lewis base).'], ['Chelate: from the Greek for “claw”', 'A polydentate ligand grips the metal like a crab’s claw, forming a ring.']],
        mist: ['Taking the coordination number of [Co(en)₃]³⁺ as 3. It is 6.', 'Forgetting the counter ions when finding the charge of the complex ion: in K₃[Fe(CN)₆] the complex ion is [Fe(CN)₆]³⁻.', 'Calling en an ambidentate ligand. It is bidentate (both N bind at once); an ambidentate ligand uses only one of its two possible donors.', 'Treating CO and NO as charged ligands when finding the oxidation state. Both are neutral ligands here.'],
        board: 'Every paper has a one-mark question on coordination number, oxidation state or denticity, and a 2-mark “define ligand / ambidentate / chelate with an example.” The Evaluate-yourself format (identify central atom, ligands, entity, oxidation number, CN) is a likely 3-mark question.',
        ask: ['1 mark: coordination number of [Co(en)₂Cl₂]⁺', '1 mark: which ligand is ambidentate', '2 marks: define chelate and ambidentate ligand with examples', '3 marks: identify all the parts of a given complex'],
        lab: 'oxcalc'
      },
      {
        id: 'naming', icon: '🏷️', name: 'Nomenclature of coordination compounds (IUPAC)', sec: '5.4',
        idea: '<p>The book follows the IUPAC 2005 recommendations. Work through these rules in order.</p><ol><li><b>Cation first, then anion</b>, whether the complex is the cation or the anion: [Co(NH₃)₆]Cl₃ is <i>hexaamminecobalt(III) chloride</i>; K₄[Fe(CN)₆] is <i>potassium hexacyanidoferrate(II)</i>.</li><li><b>Simple ions</b> keep their usual names (potassium, chloride, sulphate, nitrate).</li><li>Inside the complex, <b>name the ligands first, in alphabetical order, then the metal</b>.<ul><li><b>Anionic ligands end in -o</b>: Cl⁻ chlorido, Br⁻ bromido, F⁻ fluorido, CN⁻ cyanido, OH⁻ hydroxido, O²⁻ oxido, H⁻ hydrido, C₂O₄²⁻ oxalato, CO₃²⁻ carbonato, SO₄²⁻ sulphato, NO₂⁻ nitrito-κN (via N) or nitrito-κO (via O), SCN⁻ thiocyanato-κS or thiocyanato-κN, S₂O₃²⁻ thiosulphato, EDTA⁴⁻ ethylenediaminetetraacetato. Cationic ligands end in -ium.</li><li><b>Neutral ligands</b> keep the molecule’s name (pyridine, ethane-1,2-diamine, triphenylphosphane) <b>except</b>: H₂O <b>aqua</b>, NH₃ <b>ammine</b> (double m), CO <b>carbonyl</b>, NO <b>nitrosyl</b>.</li><li><b>Ambidentate ligands</b> show the donor atom with the κ term: nitrito-κN, nitrito-κO.</li><li><b>Prefixes</b>: di, tri, tetra, penta, hexa for simple ligands; <b>bis, tris, tetrakis</b> when the ligand name already contains a multiplying word or is a long name, with the ligand name in brackets: bis(ethane-1,2-diamine), tris(ethane-1,2-diamine), tetrakis(triphenylphosphane). <b>Prefixes are ignored when ordering alphabetically</b>: tetraammine is filed under a, dichlorido under c.</li></ul></li><li><b>The metal</b>: in a cationic or neutral complex use the element’s name (cobalt, platinum, nickel). In an <b>anionic complex add -ate</b> (cobaltate, platinate, nickelate, chromate, zincate, aluminate), using the Latin root for some metals: iron → <b>ferrate</b>, copper → <b>cuprate</b>, silver → <b>argentate</b>, gold → <b>aurate</b>, lead → <b>plumbate</b>, tin → <b>stannate</b>.</li><li><b>Oxidation state</b> of the metal in Roman numerals in brackets straight after the metal, with no space: cobalt(III), ferrate(II), nickel(0).</li><li>A neutral complex is named as one word: [Ni(CO)₄] tetracarbonylnickel(0).</li></ol>',
        f: [
          ['Order', 'Cation before anion; in the complex: ligands (alphabetical) then metal'],
          ['Anionic ligands', 'end in -o: chlorido, cyanido, hydroxido, oxalato, nitrito-κN'],
          ['Special neutral names', 'aqua (H₂O), ammine (NH₃), carbonyl (CO), nitrosyl (NO)'],
          ['Prefixes', 'di/tri/tetra for simple ligands; bis/tris/tetrakis for ligands such as en, with brackets'],
          ['Alphabetical order', 'Ignore multiplying prefixes: ammine (a) before chlorido (c) before cyanido before nitrito'],
          ['Anionic complex', 'metal + -ate: ferrate, cuprate, argentate, aurate, plumbate, stannate, cobaltate'],
          ['Oxidation state', 'Roman numerals in brackets after the metal: (II), (III), (0)']
        ],
        der: [
          {
            h: 'Naming a complex step by step: K₃[Co(C₂O₄)₂Cl₂]',
            steps: [
              'Cation first: K⁺ is potassium. The complex is the anion [Co(C₂O₄)₂Cl₂]³⁻.',
              'Oxidation state: x + 2(−2) + 2(−1) = −3, so x = +3.',
              'Ligands in alphabetical order, prefixes ignored: chlorido (c) comes before oxalato (o). Two of each: dichlorido, dioxalato.',
              'The complex is an anion, so cobalt becomes cobaltate, followed by (III).',
              'Put it together, ligand names joined to the metal as one word: potassium dichloridodioxalatocobaltate(III).'
            ],
            res: 'K₃[Co(C₂O₄)₂Cl₂] = potassium dichloridodioxalatocobaltate(III)'
          },
          {
            h: 'Writing the formula from a name: tetraamminechloridonitrito-κN-cobalt(III) chloride',
            steps: [
              'The metal is cobalt(III), in a cationic complex (no -ate), with chloride as the counter ion.',
              'Ligands: four NH₃, one Cl⁻ and one NO₂⁻ bound through N. The coordination number is 4 + 1 + 1 = 6.',
              'Charge of the complex ion: +3 + 4(0) + (−1) + (−1) = +1, so one Cl⁻ is needed outside.',
              'Write the metal symbol first, then the ligands, close the bracket and add the counter ion: [Co(NH₃)₄Cl(NO₂)]Cl. The order of ligands inside the bracket does not change the compound; the book usually writes the neutral ligands first, as in [Co(NH₃)₅Cl]²⁺.'
            ],
            res: '[Co(NH₃)₄Cl(NO₂)]Cl'
          }
        ],
        ex: [
          ['Name: (i) [Co(NH₃)₅Cl]Cl₂, (ii) K₂[PtCl₄], (iii) [Ni(CO)₄], (iv) [CoCl₂(en)₂]Cl, (v) Na₃[Co(NO₂)₆].', '(i) <b>pentaamminechloridocobalt(III) chloride</b><br>(ii) <b>potassium tetrachloridoplatinate(II)</b><br>(iii) <b>tetracarbonylnickel(0)</b><br>(iv) <b>dichloridobis(ethane-1,2-diamine)cobalt(III) chloride</b><br>(v) <b>sodium hexanitrito-κN-cobaltate(III)</b>'],
          ['Name: (i) [Cu(NH₃)₄]SO₄, (ii) K[Ag(CN)₂], (iii) [Pt(NO₂)(H₂O)(NH₃)₂]Br, (iv) [Fe(H₂O)₆]²⁺, (v) K₃[Al(C₂O₄)₃].', '(i) <b>tetraamminecopper(II) sulphate</b><br>(ii) <b>potassium dicyanidoargentate(I)</b><br>(iii) <b>diammineaquanitrito-κN-platinum(II) bromide</b> (ammine before aqua: a-m before a-q)<br>(iv) <b>hexaaquairon(II) ion</b><br>(v) <b>potassium trioxalatoaluminate(III)</b>'],
          ['Write the formulas: (i) tetraamminediaquacobalt(III) chloride, (ii) potassium hexacyanidoferrate(III), (iii) tris(ethane-1,2-diamine)cobalt(III) sulphate, (iv) diamminesilver(I) chloride.', '(i) Co³⁺ + 4NH₃ + 2H₂O: charge +3: <b>[Co(NH₃)₄(H₂O)₂]Cl₃</b><br>(ii) Fe³⁺ + 6CN⁻: charge −3: <b>K₃[Fe(CN)₆]</b><br>(iii) [Co(en)₃]³⁺ with SO₄²⁻: balance 2 × (+3) = 3 × (−2): <b>[Co(en)₃]₂(SO₄)₃</b><br>(iv) <b>[Ag(NH₃)₂]Cl</b>']
        ],
        rules: [['“-ate” only for anionic complexes.', 'K₄[Fe(CN)₆] is a ferrate; [Fe(H₂O)₆]²⁺ is plain iron.'], ['Ammine has two m’s; amine (one m) is an organic compound.', 'NH₃ as a ligand is always ammine.'], ['Alphabetise on the ligand name, not the prefix.', 'Dichlorido is filed under c; triammine under a; so triamminetrichlorido.'], ['Use bis/tris for en and other complex names.', 'bis(ethane-1,2-diamine), never di(ethane-1,2-diamine).']],
        hooks: [['“C-A-L-M”: Cation, Alphabetical ligands, Latin -ate if anion, Metal’s oxidation state', 'The four checks of every name.'], ['FeCAP: ferrate, cuprate, argentate, plumbate', 'The Latin roots you must remember (plus aurate for gold and stannate for tin).']],
        mist: ['Writing “hexacyanoferrate”: the 2005 rules (used by the book) give cyanido. Old names in other books use cyano and chloro.', 'Putting a space between the metal and the oxidation state, or between the ligands and the metal.', 'Ordering by prefix: writing “dichloridotetraammine” instead of “tetraamminedichlorido”.', 'Naming the anionic complex of iron as “ironate”. It is ferrate.'],
        board: 'Naming is certain to appear: usually a 1-mark MCQ on the correct name, and a 2-mark or 3-mark question to name two or three complexes or write formulas from names. Write ligand names in the 2005 form (chlorido, cyanido).',
        ask: ['1 mark: correct IUPAC name of K₃[Fe(CN)₆]', '2 marks: write the IUPAC names of two complexes', '3 marks: name three complexes / write formulas from names'],
        lab: 'namecheck'
      },
      {
        id: 'struct', icon: '🔁', name: 'Structural isomerism: ionisation, linkage, coordination, hydrate', sec: '5.5 and 5.5.1',
        idea: '<p><b>Isomers</b> have the same molecular formula but different arrangements. In complexes there are two main kinds: <b>structural isomers</b>, which differ in which atoms are bonded to the metal, and <b>stereoisomers</b>, which have the same bonds arranged differently in space.</p><p><b>1. Ionisation isomerism.</b> An ion inside the coordination sphere swaps places with a counter ion outside. The isomers give different ions in solution. Examples: [Pt(en)₂Cl₂]Br₂ and [Pt(en)₂Br₂]Cl₂; [Co(NH₃)₅Br]SO₄ (red-violet, gives a white precipitate with BaCl₂) and [Co(NH₃)₅(SO₄)]Br (red, gives a pale yellow precipitate with AgNO₃); [Cr(NH₃)₄ClBr]NO₂ and [Cr(NH₃)₄Cl(NO₂)]Br.</p><p><b>2. Linkage isomerism.</b> An <b>ambidentate ligand</b> bonds through a different donor atom. [Co(NH₃)₅(NO₂)]²⁺ with N bonded (nitrito-κN, yellow) and [Co(NH₃)₅(ONO)]²⁺ with O bonded (nitrito-κO, red). Thiocyanate gives M–SCN and M–NCS pairs in the same way.</p><p><b>3. Coordination isomerism.</b> In a compound where <b>both cation and anion are complexes</b>, ligands are exchanged between the two metal ions. [Co(NH₃)₆][Cr(CN)₆] and [Cr(NH₃)₆][Co(CN)₆]; [Pt(NH₃)₄][PdCl₄] and [Pd(NH₃)₄][PtCl₄].</p><p><b>4. Hydrate (solvate) isomerism.</b> Water molecules exchange between the coordination sphere and the crystal lattice (with chloride moving the other way). CrCl₃·6H₂O has three hydrate isomers: [Cr(H₂O)₆]Cl₃ (violet), [Cr(H₂O)₅Cl]Cl₂·H₂O (pale green) and [Cr(H₂O)₄Cl₂]Cl·2H₂O (dark green). They differ in the moles of AgCl precipitated (3, 2, 1), in conductance, and in the water lost on drying over conc. H₂SO₄ (lattice water is lost, coordinated water is not: 0, 1, 2 mol).</p>',
        f: [
          ['Ionisation isomers', 'Exchange of an ion between the coordination sphere and the ionisation sphere; give different ions in water'],
          ['Linkage isomers', 'Ambidentate ligand bonds through a different atom: M–NO₂ against M–ONO; M–SCN against M–NCS'],
          ['Coordination isomers', 'Both ions complex; ligands swap between the two metals'],
          ['Hydrate (solvate) isomers', 'H₂O moves between the sphere and the lattice: [Cr(H₂O)₆]Cl₃, [Cr(H₂O)₅Cl]Cl₂·H₂O, [Cr(H₂O)₄Cl₂]Cl·2H₂O'],
          ['Telling them apart', 'Chemical tests for the free ions, colour, molar conductance, loss of water over a drying agent']
        ],
        rx: [
          ['[Co(NH₃)₅Br]SO₄ + BaCl₂ → [Co(NH₃)₅Br]Cl₂ + BaSO₄↓', 'Ionisation isomer with sulphate outside gives white BaSO₄'],
          ['[Co(NH₃)₅(SO₄)]Br + AgNO₃ → [Co(NH₃)₅(SO₄)]NO₃ + AgBr↓', 'Its partner with bromide outside gives pale yellow AgBr'],
          ['[Cr(H₂O)₄Cl₂]Cl·2H₂O + AgNO₃ → [Cr(H₂O)₄Cl₂]NO₃·2H₂O + AgCl↓', 'Dark green hydrate isomer: only 1 mol AgCl']
        ],
        ex: [
          ['Three samples of CrCl₃·6H₂O lose 0, 1 and 2 mol of water respectively over conc. H₂SO₄. Write their formulas and name the isomerism. (Evaluate yourself style)', 'Only lattice water is lost over the drying agent; water in the sphere stays.<br>0 mol lost: all six H₂O coordinated: <b>[Cr(H₂O)₆]Cl₃</b> (violet).<br>1 mol lost: <b>[Cr(H₂O)₅Cl]Cl₂·H₂O</b> (pale green).<br>2 mol lost: <b>[Cr(H₂O)₄Cl₂]Cl·2H₂O</b> (dark green).<br>This is <b>hydrate (solvate) isomerism</b>.'],
          ['An isomer of [Co(NH₃)₄I₂]Cl gives a yellow precipitate with AgNO₃. Write its formula and the type of isomerism. (Evaluate yourself)', 'A yellow precipitate (AgI) means iodide is now outside the sphere. Chloride must have moved in: <b>[Co(NH₃)₄ICl]I</b>.<br>An ion has exchanged between the coordination and ionisation spheres: <b>ionisation isomerism</b>.'],
          ['Write the coordination isomer of [Cu(NH₃)₄][PtCl₄] and the linkage isomer of [Mn(CO)₅(SCN)].', 'Coordination isomer: swap the ligands between the metals: <b>[Pt(NH₃)₄][CuCl₄]</b>.<br>Linkage isomer: thiocyanate bonded through N instead of S: <b>[Mn(CO)₅(NCS)]</b>.']
        ],
        rules: [['Linkage needs an ambidentate ligand; coordination needs two complex ions.', 'Check the formula for NO₂⁻, SCN⁻ or CN⁻, or for brackets on both ions.'], ['Hydrate isomers keep the same total water.', 'Only the split between coordinated water and lattice water changes.']],
        hooks: [['I-L-C-H', 'Ionisation, Linkage, Coordination, Hydrate: the four structural types in the book’s order.'], ['Nitro yellow, nitrito red', 'N-bonded [Co(NH₃)₅NO₂]²⁺ is yellow; O-bonded is red.']],
        mist: ['Calling [Co(NH₃)₅(NO₂)]Cl₂ and [Co(NH₃)₅Cl]Cl(NO₂) linkage isomers. NO₂⁻ has moved out of the sphere, so this pair shows ionisation isomerism.', 'Saying coordination isomerism can occur in [Co(NH₃)₆]Cl₃. Only one complex ion is present, so it cannot.', 'Forgetting the lattice water when writing hydrate isomers: the total must stay CrCl₃·6H₂O.'],
        board: 'A 2-mark question asks to define one type with an example; the 3-mark question asks for “any three types of structural isomerism with examples.” Formula-from-test problems (AgCl, BaSO₄, water lost) are also common.',
        ask: ['1 mark: the type of isomerism shown by a given pair', '2 marks: linkage isomerism with an example', '3 marks: three types of structural isomerism', '3 marks: hydrate isomers of CrCl₃·6H₂O'],
        lab: 'isosort'
      },
      {
        id: 'stereo', icon: '🪞', name: 'Stereoisomerism: geometrical (cis/trans, fac/mer) and optical', sec: '5.5.2 and 5.5.3',
        idea: '<p><b>Geometrical isomerism</b> arises in heteroleptic complexes when the same ligands can be placed next to each other (<b>cis</b>, 90° apart) or opposite each other (<b>trans</b>, 180° apart).</p><ul><li><b>Square planar complexes</b>: type [MA₂B₂] shows cis and trans forms: cis-[Pt(NH₃)₂Cl₂] (cisplatin, an anticancer drug) and trans-[Pt(NH₃)₂Cl₂]. Type [MABCD], e.g. [Pt(NH₃)(py)ClBr], has <b>three</b> geometrical isomers. Types [MA₄] and [MA₃B] show none.</li><li><b>Tetrahedral complexes do not show geometrical isomerism</b>: every position is next to every other.</li><li><b>Octahedral [MA₄B₂]</b>, e.g. [Co(NH₃)₄Cl₂]⁺: cis (violet) and trans (green), the two forms Werner found.</li><li><b>Octahedral [MA₃B₃]</b>, e.g. [Co(NH₃)₃Cl₃]: <b>facial (fac)</b>, the three like ligands on one triangular face, and <b>meridional (mer)</b>, the three like ligands on a meridian of the octahedron.</li><li><b>Octahedral [M(AA)₂B₂]</b>, e.g. [CoCl₂(en)₂]⁺: cis and trans.</li></ul><p><b>Optical isomerism (5.5.3).</b> A complex that is <b>not superimposable on its mirror image</b> (it has no plane of symmetry) exists as two <b>enantiomers</b>. They have the same physical and chemical properties but rotate plane-polarised light equally in opposite directions: <b>dextrorotatory (d or +)</b> and <b>laevorotatory (l or −)</b>. An equimolar mixture (racemic) is optically inactive. Common in octahedral complexes with bidentate ligands:</p><ul><li><b>[Co(en)₃]³⁺</b>: two enantiomers (d and l).</li><li><b>[CoCl₂(en)₂]⁺</b>: the <b>cis</b> form is optically active (a pair of enantiomers); the <b>trans</b> form has a plane of symmetry and is optically inactive. Total: <b>three</b> stereoisomers.</li><li>[M(AA)₂BC] such as Ca[Co(NH₃)Cl(ox)₂]: cis pair + trans = three stereoisomers.</li></ul><p>Square planar complexes are usually optically inactive because the molecular plane is a plane of symmetry.</p>',
        fig: FIG_CISTRANS, cap: 'cis- and trans-[Pt(NH₃)₂Cl₂]: the cis isomer is the anticancer drug cisplatin.',
        figs: [
          { svg: FIG_FACMER, cap: 'fac and mer isomers of [Co(NH₃)₃Cl₃]: three Cl on one face against three Cl along a meridian.' },
          { svg: FIG_COEN3, cap: 'The two enantiomers of [Co(en)₃]³⁺. Each orange arc is one en ligand joining two cis positions; the right-hand drawing is the exact mirror image of the left.' },
          { svg: FIG_COEN2, cap: '[CoCl₂(en)₂]⁺: the cis form exists as two mirror-image enantiomers; the trans form has a mirror plane and is inactive.' }
        ],
        f: [
          ['cis / trans', 'Like ligands at 90° / 180°'],
          ['fac / mer', '[MA₃B₃]: three A on one face / three A on a meridian'],
          ['Square planar [MA₂B₂]', '2 geometrical isomers (cisplatin is the cis form)'],
          ['Square planar [MABCD]', '3 geometrical isomers'],
          ['Tetrahedral', 'No geometrical isomers'],
          ['Optical isomers (enantiomers)', 'Non-superimposable mirror images; rotate plane-polarised light in opposite directions (d and l)'],
          ['[Co(en)₃]³⁺', '2 optical isomers'],
          ['[CoCl₂(en)₂]⁺', '3 stereoisomers: cis-d, cis-l and trans (inactive)']
        ],
        ex: [
          ['Draw and name the stereoisomers of [Co(NH₃)₄Cl₂]⁺. Is either optically active?', 'Two geometrical isomers: <b>cis</b> (the two Cl at 90°, violet) and <b>trans</b> (Cl at 180°, green).<br>Both have planes of symmetry (NH₃ is monodentate), so <b>neither is optically active</b>.'],
          ['How many stereoisomers does Ca[Co(NH₃)Cl(ox)₂] have? (Evaluate yourself)', 'The complex ion [Co(NH₃)Cl(ox)₂]²⁻ is of type [M(AA)₂BC].<br>trans (NH₃ opposite Cl): has a mirror plane: 1 isomer, inactive.<br>cis (NH₃ and Cl at 90°): no plane of symmetry: a pair of enantiomers.<br>Total: <b>3 stereoisomers</b> (two optically active, one inactive).'],
          ['Which of these show geometrical isomerism: (i) [Ni(CO)₄], (ii) [Pt(NH₃)₂Cl₂], (iii) [Co(NH₃)₃Cl₃], (iv) [NiCl₄]²⁻, (v) [Co(NH₃)₅Cl]²⁺?', '(i) and (iv) are tetrahedral: <b>no</b>.<br>(ii) square planar MA₂B₂: <b>yes</b>, cis and trans.<br>(iii) octahedral MA₃B₃: <b>yes</b>, fac and mer.<br>(v) octahedral MA₅B: <b>no</b>, every position of a single Cl is equivalent.']
        ],
        rules: [['No geometrical isomers for tetrahedral, MA₄, MA₃B (square planar) or MA₅B (octahedral).', 'There is only one way to place a single different ligand.'], ['Bidentate ligands span cis positions only.', 'en cannot reach across the octahedron, so the two ends always sit at 90°.'], ['Look for a mirror plane.', 'A trans isomer of [M(AA)₂B₂] has one, so it is inactive; the cis isomer does not, so it is chiral.'], ['[MA₂B₂C₂] octahedral has 5 geometrical isomers.', 'One of them (all three pairs cis) is chiral, so there are 6 stereoisomers in all; learn this only if your teacher asks for it.']],
        hooks: [['fac = face, mer = meridian (like the lines of longitude)', 'Three on a face; three on a half-ring from pole to pole.'], ['Cisplatin cures, transplatin does not', 'The drug is the cis isomer.']],
        mist: ['Claiming tetrahedral complexes show cis–trans isomerism.', 'Saying trans-[CoCl₂(en)₂]⁺ is optically active. It has a plane of symmetry.', 'Drawing an en ligand stretching across to the trans position.', 'Counting [Co(en)₃]³⁺ as having geometrical isomers. Its isomers are optical only.'],
        board: 'Drawing isomers is a regular 3-mark or 5-mark part: “Explain geometrical isomerism in octahedral complexes with examples” or “Draw the optical isomers of [Co(en)₃]³⁺ / cis-[CoCl₂(en)₂]⁺.” One-mark MCQs ask the number of isomers.',
        ask: ['1 mark: number of geometrical isomers of [Pt(NH₃)(py)ClBr]', '2 marks: what are fac and mer isomers', '3 marks: draw cis and trans isomers of [Pt(NH₃)₂Cl₂] / [Co(NH₃)₄Cl₂]⁺', '5 marks: geometrical and optical isomerism with diagrams'],
        lab: 'isosort'
      },
      {
        id: 'vbt', icon: '🧲', name: 'Valence bond theory: hybridisation, inner and outer orbital complexes, magnetism', sec: '5.6 and 5.6.1',
        idea: '<p>Linus Pauling’s <b>valence bond theory (VBT)</b> describes the metal–ligand bond as a coordinate covalent bond. Its main points:</p><ol><li>The central metal ion makes available a number of <b>vacant orbitals equal to its coordination number</b>.</li><li>These vacant orbitals (s, p and d) <b>hybridise</b> to give the same number of equivalent hybrid orbitals with a definite direction.</li><li>Each ligand donates a <b>lone pair</b> into one hybrid orbital, forming a <b>σ (coordinate) bond</b>. The hybridisation fixes the shape.</li><li>If the inner <b>(n−1)d</b> orbitals are used (d²sp³), the complex is an <b>inner orbital (low spin, spin paired)</b> complex. If the outer <b>nd</b> orbitals are used (sp³d²), it is an <b>outer orbital (high spin, spin free)</b> complex.</li><li><b>Strong field ligands</b> (CO, CN⁻, en, NH₃) can force the metal’s d electrons to pair up, emptying inner d orbitals. <b>Weak field ligands</b> (F⁻, Cl⁻, H₂O) cannot.</li><li>A complex with <b>unpaired electrons is paramagnetic</b>; with all electrons paired it is <b>diamagnetic</b>. The spin-only magnetic moment is $\\mu_s = \\sqrt{n(n+2)}$ BM.</li></ol><p><b>Coordination number, hybridisation and shape.</b> CN 2: sp, linear, [Ag(CN)₂]⁻, [Ag(NH₃)₂]⁺. CN 3: sp², trigonal planar, [HgI₃]⁻. CN 4: sp³, tetrahedral, [Ni(CO)₄], [NiCl₄]²⁻, [Zn(NH₃)₄]²⁺; or dsp², square planar, [Ni(CN)₄]²⁻, [Pt(NH₃)₄]²⁺. CN 5: dsp³, trigonal bipyramidal, [Fe(CO)₅]. CN 6: d²sp³, octahedral, inner orbital, [Fe(CN)₆]⁴⁻, [Co(NH₃)₆]³⁺; or sp³d², octahedral, outer orbital, [FeF₆]⁴⁻, [CoF₆]³⁻, [Fe(H₂O)₆]²⁺.</p><p><b>Limitations of VBT.</b> (1) It does not explain the <b>colour</b> of complexes. (2) It considers only the <b>spin-only</b> magnetic moment and ignores the orbital contribution. (3) It does not explain quantitatively why the same metal ion forms an inner orbital complex with some ligands and an outer orbital complex with others, for example diamagnetic [Fe(CN)₆]⁴⁻ but paramagnetic [FeF₆]⁴⁻; it cannot say which ligands are strong or weak. (4) It gives no idea of the energies involved, so it cannot explain the relative stabilities.</p>',
        fig: FIG_VBT_FE, cap: 'Iron(II) with a weak field ligand (F⁻) uses 4s, 4p and 4d (sp³d², outer orbital, 4 unpaired electrons); with a strong field ligand (CN⁻) its electrons pair and it uses 3d, 4s and 4p (d²sp³, inner orbital, diamagnetic).',
        figs: [{ svg: FIG_VBT_NI, cap: 'Nickel(II) complexes: [NiCl₄]²⁻ is sp³ tetrahedral and paramagnetic; [Ni(CN)₄]²⁻ is dsp² square planar and diamagnetic.' }],
        f: [
          ['sp', 'CN 2, linear: [Ag(CN)₂]⁻, [Ag(NH₃)₂]⁺'],
          ['sp³', 'CN 4, tetrahedral: [Ni(CO)₄], [NiCl₄]²⁻, [MnCl₄]²⁻, [Zn(NH₃)₄]²⁺'],
          ['dsp²', 'CN 4, square planar: [Ni(CN)₄]²⁻, [Pt(NH₃)₄]²⁺, [Pt(NH₃)₂Cl₂]'],
          ['dsp³', 'CN 5, trigonal bipyramidal: [Fe(CO)₅]'],
          ['d²sp³', 'CN 6, octahedral, inner orbital, low spin: [Fe(CN)₆]⁴⁻, [Fe(CN)₆]³⁻, [Co(NH₃)₆]³⁺'],
          ['sp³d²', 'CN 6, octahedral, outer orbital, high spin: [FeF₆]⁴⁻, [CoF₆]³⁻, [Fe(H₂O)₆]²⁺, [Ni(NH₃)₆]²⁺'],
          ['Spin-only moment', '$\\mu_s = \\sqrt{n(n+2)}$ BM: n = 1, 2, 3, 4, 5 gives 1.73, 2.83, 3.87, 4.90, 5.92 BM']
        ],
        der: [
          {
            h: 'Applying valence bond theory to [Co(NH₃)₆]³⁺',
            steps: [
              'Oxidation state: x + 6(0) = +3, so cobalt is Co³⁺. Co (Z = 27) is [Ar]3d⁷4s²; Co³⁺ is [Ar]3d⁶.',
              'Free ion: 3d⁶ has one pair and four unpaired electrons (↑↓ ↑ ↑ ↑ ↑).',
              'NH₃ acts as a strong field ligand towards Co³⁺: the four unpaired electrons pair up, filling three 3d orbitals (↑↓ ↑↓ ↑↓) and leaving two 3d orbitals empty.',
              'Two 3d + one 4s + three 4p orbitals hybridise: <b>d²sp³</b>, six hybrid orbitals pointing to the corners of an octahedron.',
              'Six NH₃ molecules donate six lone pairs into these orbitals.',
              'Inner (3d) orbitals are used: inner orbital, low spin complex. No unpaired electrons: <b>diamagnetic</b>, μ = 0.'
            ],
            res: '[Co(NH₃)₆]³⁺: d²sp³, octahedral, inner orbital (low spin), diamagnetic'
          },
          {
            h: 'Applying valence bond theory to [Ni(CO)₄]',
            steps: [
              'CO is neutral, so nickel is Ni(0): [Ar]3d⁸4s².',
              'CO is a strong field ligand: the two 4s electrons are pushed into 3d, giving 3d¹⁰4s⁰ with all electrons paired.',
              'The empty 4s and three 4p orbitals hybridise: <b>sp³</b>, four orbitals pointing to the corners of a tetrahedron.',
              'Four CO molecules donate lone pairs (from carbon) into them: tetrahedral [Ni(CO)₄].',
              'All electrons are paired: <b>diamagnetic</b>.'
            ],
            res: '[Ni(CO)₄]: sp³, tetrahedral, diamagnetic'
          }
        ],
        ex: [
          ['Using VBT predict the hybridisation, shape and magnetic property of [MnCl₄]²⁻ and [CoCl₄]²⁻. (Evaluate yourself)', '[MnCl₄]²⁻: x + 4(−1) = −2, Mn²⁺ = 3d⁵ (five unpaired). Cl⁻ is weak: no pairing. Empty 4s + 4p: <b>sp³, tetrahedral</b>. n = 5: <b>paramagnetic</b>, $\\mu = \\sqrt{5\\times7} = \\sqrt{35} = 5.92$ BM.<br>[CoCl₄]²⁻: Co²⁺ = 3d⁷ (three unpaired). Cl⁻ weak: <b>sp³, tetrahedral</b>. n = 3: <b>paramagnetic</b>, $\\mu = \\sqrt{3\\times5} = \\sqrt{15} = 3.87$ BM.'],
          ['[Fe(CN)₆]³⁻ is weakly paramagnetic while [Fe(CN)₆]⁴⁻ is diamagnetic. Explain using VBT.', '[Fe(CN)₆]⁴⁻: Fe²⁺, 3d⁶. CN⁻ pairs all six electrons into three 3d orbitals; d²sp³; <b>no unpaired electron: diamagnetic</b>.<br>[Fe(CN)₆]³⁻: Fe³⁺, 3d⁵. After pairing, the five electrons fill three 3d orbitals as ↑↓ ↑↓ ↑: <b>one unpaired electron</b>; d²sp³; weakly paramagnetic, $\\mu = \\sqrt{1\\times3} = 1.73$ BM.'],
          ['[Ni(NH₃)₆]²⁺ is an outer orbital complex although NH₃ is a fairly strong ligand. Why?', 'Ni²⁺ is 3d⁸. Even if the electrons pair, eight electrons fill four 3d orbitals and only <b>one</b> 3d orbital can be emptied, but d²sp³ needs two. So the 4s, 4p and two 4d orbitals are used: <b>sp³d²</b>, outer orbital, with 2 unpaired electrons (μ = 2.83 BM).'],
          ['Calculate the spin-only magnetic moment of [CoF₆]³⁻.', 'Co³⁺ is 3d⁶; F⁻ is weak, so there is no pairing: ↑↓ ↑ ↑ ↑ ↑, n = 4; sp³d², outer orbital.<br>$\\mu = \\sqrt{n(n+2)} = \\sqrt{4\\times6} = \\sqrt{24} = $ <b>4.90 BM</b>.']
        ],
        rules: [['Find the oxidation state and the d count first.', 'Every VBT answer starts from the metal ion’s configuration, not the neutral atom’s.'], ['d²sp³ needs two empty inner d orbitals.', 'Possible for d³ always, and for d⁴ to d⁶ with strong ligands; impossible for d⁸, so octahedral Ni²⁺ is always sp³d².'], ['Four-coordinate d⁸ with CN⁻ is square planar.', '[Ni(CN)₄]²⁻, [PtCl₄]²⁻ and [Pt(NH₃)₄]²⁺ are dsp²; with Cl⁻, nickel(II) is tetrahedral sp³.'], ['d¹⁰ ions are always diamagnetic and tetrahedral when four-coordinate.', '[Zn(NH₃)₄]²⁺, [Ni(CO)₄], [Cu(CN)₄]³⁻ are sp³.']],
        hooks: [['“Inner is low, outer is high”', 'Inner orbital (d²sp³) = low spin; outer orbital (sp³d²) = high spin.'], ['d before s in the name tells you inner', 'd²sp³: the d is written first because the (n−1)d orbitals lie below ns; in sp³d² the nd comes after np.']],
        mist: ['Using the neutral atom configuration (3d⁶4s² for Fe) instead of the ion (Fe²⁺ = 3d⁶).', 'Writing sp³d² for [Fe(CN)₆]⁴⁻. CN⁻ is strong: d²sp³.', 'Taking all four-coordinate complexes as tetrahedral. [Ni(CN)₄]²⁻ is square planar (dsp²).', 'Saying VBT explains colour. It does not; this is its first limitation.'],
        board: 'The single most asked 5-mark topic of the unit: “Explain the hybridisation, geometry and magnetic property of [Ni(CN)₄]²⁻ / [CoF₆]³⁻ / [Fe(CN)₆]⁴⁻ using VBT” (often two complexes compared), plus “limitations of VBT” as 2 or 3 marks. Draw the box diagrams neatly.',
        ask: ['1 mark: hybridisation of [Ni(CN)₄]²⁻', '2 marks: limitations of VBT', '3 marks: inner and outer orbital complexes with examples', '5 marks: VBT treatment of two complexes with orbital diagrams'],
        lab: 'hybsort'
      },
      {
        id: 'cft', icon: '💎', name: 'Crystal field theory: splitting, spectrochemical series, high and low spin', sec: '5.6.2',
        idea: '<p><b>Crystal field theory (CFT)</b>, from Bethe and van Vleck, treats the metal–ligand bond as <b>purely electrostatic</b>.</p><ol><li>Ligands are <b>point charges</b> (anions) or <b>point dipoles</b> (neutral molecules, with the negative end towards the metal).</li><li>In the free metal ion the five d orbitals have the same energy (they are <b>degenerate</b>).</li><li>If the ligand field were spherically symmetrical, all five would be raised equally (the <b>barycentre</b>).</li><li>In a real field the d orbitals pointing <b>at</b> the ligands are repelled more and rise; those pointing <b>between</b> them fall. The degeneracy is lifted: <b>crystal field splitting</b>.</li></ol><p><b>Octahedral field.</b> Six ligands approach along the x, y and z axes. The d<sub>x²−y²</sub> and d<sub>z²</sub> orbitals point at them: they form the <b>e<sub>g</sub></b> set, raised by <b>0.6Δ₀</b> (3/5). The d<sub>xy</sub>, d<sub>yz</sub> and d<sub>xz</sub> orbitals point between the axes: the <b>t₂<sub>g</sub></b> set, lowered by <b>0.4Δ₀</b> (2/5). The gap is the <b>crystal field splitting energy Δ₀</b> (sometimes written 10 Dq). The average energy is unchanged: 2(+0.6Δ₀) + 3(−0.4Δ₀) = 0.</p><p><b>Tetrahedral field.</b> Four ligands lie between the axes, so the order is reversed: the <b>t₂</b> set rises by 0.4Δₜ and the <b>e</b> set falls by 0.6Δₜ. Fewer ligands and no orbital pointing straight at them make the splitting small: $\\Delta_t = \\frac{4}{9}\\Delta_o$. Pairing energy is almost always larger, so <b>tetrahedral complexes are high spin</b>.</p><p><b>Spectrochemical series</b> (ligands in increasing order of the splitting they cause, as printed in the book):<br>I⁻ &lt; Br⁻ &lt; SCN⁻ &lt; Cl⁻ &lt; S²⁻ &lt; F⁻ &lt; OH⁻ = urea &lt; ox²⁻ &lt; H₂O &lt; NCS⁻ &lt; EDTA⁴⁻ &lt; NH₃ &lt; en &lt; NO₂⁻ &lt; CN⁻ &lt; CO<br>Ligands at the left are <b>weak field</b>, those at the right <b>strong field</b>. For titanium(III): [TiBr₆]³⁻ 12500 cm⁻¹ &lt; [TiF₆]³⁻ 19000 cm⁻¹ &lt; [Ti(H₂O)₆]³⁺ 20000 cm⁻¹, matching Br⁻ &lt; F⁻ &lt; H₂O.</p><p><b>Other factors</b>: Δ increases with the <b>oxidation state</b> of the metal (Fe³⁺ splits more than Fe²⁺ with the same ligand) and down a group (4d and 5d metals split more than 3d), and it is larger for octahedral than tetrahedral geometry.</p><p><b>High spin and low spin.</b> The d electrons fill t₂<sub>g</sub> first. For d¹, d² and d³ there is only one arrangement. From d⁴ to d⁷ the fourth electron has a choice: pair in t₂<sub>g</sub> (costing the <b>pairing energy P</b>) or go up to e<sub>g</sub> (costing Δ₀).</p><ul><li><b>Δ₀ &lt; P</b> (weak field): electrons enter e<sub>g</sub> before pairing: <b>high spin</b> (spin free), maximum unpaired electrons.</li><li><b>Δ₀ &gt; P</b> (strong field): electrons pair in t₂<sub>g</sub> first: <b>low spin</b> (spin paired).</li></ul><p>Book examples (P = 30000 cm⁻¹ for Fe³⁺): [Fe(H₂O)₆]³⁺, Δ₀ = 14000 cm⁻¹ &lt; P: high spin t₂<sub>g</sub>³e<sub>g</sub>², five unpaired. [Fe(CN)₆]³⁻, Δ₀ = 35000 cm⁻¹ &gt; P: low spin t₂<sub>g</sub>⁵e<sub>g</sub>⁰, one unpaired.</p>',
        fig: FIG_SPLIT, cap: 'Splitting of the five d orbitals in an octahedral field (e_g up 0.6Δ₀, t₂g down 0.4Δ₀) and in a tetrahedral field (reversed, Δₜ = 4/9 Δ₀).',
        figs: [{ svg: FIG_SPIN, cap: 'Cobalt(III), d⁶: with F⁻ (Δ₀ smaller than P) the complex is high spin with four unpaired electrons; with NH₃ (Δ₀ larger than P) all six electrons pair in t₂g.' }],
        f: [
          ['e_g set (octahedral)', 'd(x²−y²), d(z²): point at ligands, raised by +0.6Δ₀'],
          ['t₂g set (octahedral)', 'd(xy), d(yz), d(xz): between ligands, lowered by −0.4Δ₀'],
          ['Tetrahedral', 't₂ raised by 0.4Δₜ, e lowered by 0.6Δₜ; $\\Delta_t = \\frac{4}{9}\\Delta_o$'],
          ['Spectrochemical series', 'I⁻ &lt; Br⁻ &lt; SCN⁻ &lt; Cl⁻ &lt; S²⁻ &lt; F⁻ &lt; OH⁻ &lt; ox²⁻ &lt; H₂O &lt; NCS⁻ &lt; EDTA⁴⁻ &lt; NH₃ &lt; en &lt; NO₂⁻ &lt; CN⁻ &lt; CO'],
          ['Δ₀ &lt; P', 'High spin (weak field): electrons occupy e_g before pairing'],
          ['Δ₀ &gt; P', 'Low spin (strong field): electrons pair in t₂g first'],
          ['Where spin matters', 'Only d⁴, d⁵, d⁶ and d⁷ octahedral complexes have high and low spin forms']
        ],
        ex: [
          ['For [Fe(H₂O)₆]³⁺ Δ₀ = 14000 cm⁻¹ and for [Fe(CN)₆]³⁻ Δ₀ = 35000 cm⁻¹; the pairing energy is 30000 cm⁻¹. Write the configurations and the number of unpaired electrons.', 'Fe³⁺ is d⁵.<br>[Fe(H₂O)₆]³⁺: Δ₀ &lt; P, high spin: <b>t₂g³ e_g²</b>, <b>5 unpaired</b> (μ = 5.92 BM).<br>[Fe(CN)₆]³⁻: Δ₀ &gt; P, low spin: <b>t₂g⁵ e_g⁰</b>, <b>1 unpaired</b> (μ = 1.73 BM).'],
          ['[Mn(CN)₆]³⁻ has Δ₀ greater than the pairing energy. Predict its spin state and magnetic moment. (Evaluate yourself style)', 'Mn³⁺ is d⁴. Δ₀ &gt; P: low spin, all four electrons in t₂g: <b>t₂g⁴ e_g⁰</b>, which is ↑↓ ↑ ↑: <b>2 unpaired electrons</b>.<br>$\\mu = \\sqrt{2\\times4} = \\sqrt{8} = $ <b>2.83 BM</b>. (High spin would have been t₂g³e_g¹ with 4 unpaired.)'],
          ['Draw the energy level diagram and write the configuration for [Cu(H₂O)₆]²⁺. Does it have high and low spin forms? (Evaluate yourself)', 'Cu²⁺ is d⁹. Octahedral: t₂g holds 6, e_g holds 3: <b>t₂g⁶ e_g³</b>, one unpaired electron (μ = 1.73 BM).<br>Only one arrangement is possible for d⁹, so there are <b>no high/low spin forms</b>. (The single hole in e_g allows a d–d transition, so the ion is blue.)'],
          ['Arrange [Cr(H₂O)₆]³⁺, [Cr(CN)₆]³⁻, [CrF₆]³⁻ and [Cr(NH₃)₆]³⁺ in increasing order of Δ₀.', 'Same metal ion (Cr³⁺), so the order follows the spectrochemical series F⁻ &lt; H₂O &lt; NH₃ &lt; CN⁻:<br><b>[CrF₆]³⁻ &lt; [Cr(H₂O)₆]³⁺ &lt; [Cr(NH₃)₆]³⁺ &lt; [Cr(CN)₆]³⁻</b>.']
        ],
        rules: [['Strong field = right end of the series = large Δ₀ = low spin.', 'CN⁻ and CO are the strongest; I⁻ and Br⁻ the weakest.'], ['Tetrahedral complexes: always high spin.', 'Δₜ is only 4/9 of Δ₀ and is nearly always below P.'], ['Higher oxidation state, bigger Δ.', 'Co³⁺ with NH₃ is low spin; Co²⁺ with NH₃ is high spin.']],
        hooks: [['“e_g Goes up, t₂g Tumbles down” (octahedral)', 'And in a tetrahedron they swap places.'], ['“I Bring Several Clean Shirts For Our Outing, Hoping None Ever Need Extra Nice Cotton Clothes”', 'I⁻, Br⁻, SCN⁻, Cl⁻, S²⁻, F⁻, OH⁻, ox, H₂O, NCS⁻, EDTA, NH₃, en, NO₂⁻, CN⁻, CO.']],
        mist: ['Writing the tetrahedral sets as t₂g and e_g. There is no centre of symmetry, so the labels are t₂ and e (no g).', 'Using Δₜ = 9/4 Δ₀. The tetrahedral splitting is the smaller one: 4/9 Δ₀.', 'Placing H₂O above NH₃ in the series.', 'Saying d³ or d⁸ octahedral complexes can be high spin or low spin. They have only one configuration.'],
        board: 'Expect a 5-mark question on crystal field splitting in octahedral complexes (with the diagram), or octahedral against tetrahedral. The spectrochemical series and high/low spin with Δ₀ and P appear as 1, 2 and 3-mark questions.',
        ask: ['1 mark: the strongest field ligand in a list', '2 marks: what is the spectrochemical series', '3 marks: high spin and low spin complexes from Δ₀ and P', '5 marks: crystal field splitting in octahedral and tetrahedral complexes'],
        lab: 'spectroorder'
      },
      {
        id: 'cfse', icon: '🎨', name: 'CFSE, magnetic moment and the colour of complexes', sec: '5.6.2 (CFSE, colour of the complex)',
        idea: '<p><b>Crystal field stabilisation energy (CFSE)</b> is the difference in energy between the electron configuration in the ligand field and the same electrons in the isotropic (spherical) field. The book’s formula:</p><p>$\\text{CFSE} = \\{[n_{t_{2g}}(-0.4) + n_{e_g}(0.6)]\\Delta_o + n_p P\\} - \\{n_p\' P\\}$</p><p>where $n_{t_{2g}}$ and $n_{e_g}$ are the numbers of electrons in t₂g and e_g, $n_p$ is the number of electron pairs in the ligand field and $n_p\'$ the number of pairs in the isotropic field (the free ion, filled by Hund’s rule). A <b>negative CFSE means stabilisation</b>: the more negative, the more stable the arrangement.</p><p>For a <b>high spin</b> complex the pairs are the same as in the free ion, so the P terms cancel. For a <b>low spin</b> complex, each extra pair costs +P. Example, d⁶: high spin t₂g⁴e_g², CFSE = [4(−0.4) + 2(0.6)]Δ₀ + 1P − 1P = <b>−0.4Δ₀</b>; low spin t₂g⁶, CFSE = 6(−0.4)Δ₀ + 3P − 1P = <b>−2.4Δ₀ + 2P</b>.</p><p><b>Magnetic moment.</b> The number of unpaired electrons n follows from the configuration; the spin-only moment is $\\mu_s = \\sqrt{n(n+2)}$ BM. Measuring μ tells us whether a complex is high or low spin.</p><p><b>Colour.</b> A complex with a partly filled d set absorbs visible light of energy equal to Δ₀ and promotes an electron from t₂g to e_g: a <b>d–d transition</b>. We see the <b>complementary colour</b> of the light absorbed. [Ti(H₂O)₆]³⁺ (d¹) absorbs at 20000 cm⁻¹ (about 500 nm, green region), so it looks <b>purple</b>. The energy and wavelength are related by $\\lambda = \\frac{1}{\\bar{\\nu}}$ and $E = hc\\bar{\\nu}$ per ion, or $E = N_A hc\\bar{\\nu}$ per mole (1 cm⁻¹ ≈ 11.96 J mol⁻¹).</p><ul><li>Changing the ligand changes Δ₀ and so the colour: [Ni(H₂O)₆]²⁺ is green, [Ni(NH₃)₆]²⁺ is blue-violet; [Cu(H₂O)₆]²⁺ is pale blue, [Cu(NH₃)₄]²⁺ deep blue.</li><li><b>d⁰ and d¹⁰ ions</b> (Sc³⁺, Ti⁴⁺, Zn²⁺, Cu⁺) have no d–d transition and are <b>colourless</b>, e.g. [Sc(H₂O)₆]³⁺, [Zn(H₂O)₆]²⁺.</li><li>Anhydrous CuSO₄ is white: without water ligands the splitting is too small to absorb visible light. Adding water gives blue CuSO₄·5H₂O.</li></ul>',
        fig: FIG_COLOUR, cap: 'Absorbed and observed colours are opposite on the colour wheel. [Ti(H₂O)₆]³⁺ absorbs green light in a t₂g → e_g transition and looks purple.',
        f: [
          ['CFSE (book’s formula)', '$\\{[n_{t_{2g}}(-0.4) + n_{e_g}(0.6)]\\Delta_o + n_p P\\} - n_p\' P$'],
          ['Sign convention', 'Negative CFSE = stabilisation relative to the spherical field'],
          ['High spin d⁶', 't₂g⁴e_g²: −0.4Δ₀ (4 unpaired)'],
          ['Low spin d⁶', 't₂g⁶: −2.4Δ₀ + 2P (0 unpaired)'],
          ['Tetrahedral', 'e electrons −0.6Δₜ each, t₂ electrons +0.4Δₜ each'],
          ['Spin-only moment', '$\\mu_s = \\sqrt{n(n+2)}$ BM'],
          ['Wavelength from Δ₀', '$\\lambda = \\frac{1}{\\bar{\\nu}}$: 20000 cm⁻¹ → $\\frac{1}{20000}$ cm = 500 nm'],
          ['Colour', 'Seen colour = complementary of the absorbed colour; d⁰ and d¹⁰ are colourless']
        ],
        der: [
          {
            kind: 'Derivation',
            h: 'CFSE of a d⁶ octahedral ion in the high spin and low spin states using the book’s formula',
            steps: [
              'Isotropic field (free ion, Hund’s rule): 3d⁶ = ↑↓ ↑ ↑ ↑ ↑, so $n_p\' = 1$ pair.',
              'High spin (Δ₀ &lt; P): t₂g⁴e_g². $n_{t_{2g}} = 4$, $n_{e_g} = 2$, pairs in field $n_p = 1$.',
              'CFSE = [4(−0.4) + 2(0.6)]Δ₀ + 1P − 1P = (−1.6 + 1.2)Δ₀ = <b>−0.4Δ₀</b>.',
              'Low spin (Δ₀ &gt; P): t₂g⁶e_g⁰. $n_{t_{2g}} = 6$, $n_{e_g} = 0$, pairs in field $n_p = 3$.',
              'CFSE = [6(−0.4)]Δ₀ + 3P − 1P = <b>−2.4Δ₀ + 2P</b>.',
              'Low spin is preferred when −2.4Δ₀ + 2P is more negative than −0.4Δ₀, i.e. when 2Δ₀ &gt; 2P, i.e. <b>Δ₀ &gt; P</b>, which is exactly the low spin condition.'
            ],
            res: 'd⁶: high spin −0.4Δ₀; low spin −2.4Δ₀ + 2P; low spin wins when Δ₀ &gt; P.'
          },
          {
            kind: 'Derivation',
            h: 'Energy and wavelength of the light absorbed by [Ti(H₂O)₆]³⁺ (Δ₀ = 20000 cm⁻¹)',
            steps: [
              'Ti³⁺ is 3d¹: t₂g¹. Light of energy Δ₀ promotes the electron to e_g.',
              'Wavelength: $\\lambda = \\frac{1}{\\bar{\\nu}} = \\frac{1}{20000\\,\\text{cm}^{-1}} = 5\\times10^{-5}\\,\\text{cm} = 500\\,\\text{nm}$.',
              'Energy per ion: $E = hc\\bar{\\nu} = 6.626\\times10^{-34}\\times3\\times10^{10}\\times20000 = 3.98\\times10^{-19}\\,\\text{J}$ (c in cm s⁻¹).',
              'Energy per mole: $E\\times N_A = 3.98\\times10^{-19}\\times6.022\\times10^{23} = 2.39\\times10^{5}\\,\\text{J mol}^{-1} = 239\\,\\text{kJ mol}^{-1}$.',
              '500 nm lies in the green region; the complementary colour, purple, is seen.'
            ],
            res: 'Δ₀ = 20000 cm⁻¹ ↔ λ = 500 nm ↔ 239 kJ mol⁻¹; the complex appears purple.'
          }
        ],
        ex: [
          ['Calculate the CFSE of [CoF₆]³⁻ (high spin) and [Co(NH₃)₆]³⁺ (low spin) in terms of Δ₀ and P. (Evaluate yourself)', 'Co³⁺ = d⁶; free ion has 1 pair.<br>[CoF₆]³⁻: t₂g⁴e_g²: [4(−0.4) + 2(0.6)]Δ₀ + P − P = <b>−0.4Δ₀</b>.<br>[Co(NH₃)₆]³⁺: t₂g⁶: 6(−0.4)Δ₀ + 3P − P = <b>−2.4Δ₀ + 2P</b>.'],
          ['Find the CFSE of [Fe(CN)₆]³⁻ given Δ₀ = 35000 cm⁻¹ and P = 30000 cm⁻¹.', 'Fe³⁺ = d⁵; free ion: five unpaired, $n_p\' = 0$.<br>Low spin t₂g⁵: two pairs in the field, $n_p = 2$.<br>CFSE = 5(−0.4)Δ₀ + 2P − 0 = −2.0 × 35000 + 2 × 30000 = −70000 + 60000 = <b>−10000 cm⁻¹</b>.<br>(High spin d⁵ would give 0, so the low spin state is more stable here.)'],
          ['Find the CFSE and spin-only moment of [Cr(H₂O)₆]³⁺ and of [Ni(H₂O)₆]²⁺.', '[Cr(H₂O)₆]³⁺: Cr³⁺ d³, t₂g³: CFSE = 3(−0.4)Δ₀ = <b>−1.2Δ₀</b>; n = 3, μ = √15 = <b>3.87 BM</b>.<br>[Ni(H₂O)₆]²⁺: Ni²⁺ d⁸, t₂g⁶e_g²: [6(−0.4) + 2(0.6)]Δ₀ + 3P − 3P = <b>−1.2Δ₀</b>; n = 2, μ = √8 = <b>2.83 BM</b>.'],
          ['Why is [Sc(H₂O)₆]³⁺ colourless while [Ti(H₂O)₆]³⁺ is purple?', 'Sc³⁺ is 3d⁰: there is no d electron to promote, so no d–d transition and no visible absorption: <b>colourless</b>.<br>Ti³⁺ is 3d¹: the t₂g electron absorbs about 500 nm (green) light and jumps to e_g; the transmitted complementary colour is <b>purple</b>.']
        ],
        rules: [['CFSE: count electrons, then count pairs.', 'High spin: P terms cancel. Low spin: add P for each extra pair compared with the free ion.'], ['Bigger Δ₀ = higher energy absorbed = shorter wavelength absorbed.', 'So moving to a stronger ligand shifts the absorbed light towards blue and the seen colour towards yellow-red.'], ['Colour needs a d–d transition.', 'd¹ to d⁹ can be coloured; d⁰ and d¹⁰ cannot (by d–d).']],
        hooks: [['“Minus point four down, plus point six up”', 't₂g electrons −0.4Δ₀ each, e_g electrons +0.6Δ₀ each.'], ['Absorb green, see purple', 'Opposite sides of the colour wheel.']],
        mist: ['In the TN book CFSE includes pairing energy: low spin d⁶ = −2.4Δ₀ + 2P. (Books that leave P out, such as other boards’ texts, quote −2.4Δ₀; in the TN exam always add the P term.)', 'Saying the colour seen is the colour absorbed.', 'Converting 20000 cm⁻¹ to 50 nm or 5000 nm: 1/20000 cm = 5 × 10⁻⁵ cm = 500 nm.', 'Calling Zn²⁺ complexes coloured: d¹⁰, colourless.'],
        board: 'CFSE calculations, spin-only moments and the reason for colour come as 2 or 3-mark questions; “Why is [Ti(H₂O)₆]³⁺ coloured?” and “Why are Zn²⁺ salts white?” are classics. A 5-mark CFT question may end with a CFSE calculation.',
        ask: ['1 mark: number of unpaired electrons in low spin d⁶', '2 marks: why [Ti(H₂O)₆]³⁺ is coloured', '3 marks: CFSE of a given complex using the formula', '3 marks: spin-only magnetic moment of a complex'],
        lab: 'cfsecalc'
      },
      {
        id: 'carbonyl', icon: '⚗️', name: 'Metal carbonyls: classification, structure and bonding', sec: 'Metallic carbonyls (book section after 5.6.2)',
        idea: '<p><b>Metal carbonyls</b> are coordination compounds in which carbon monoxide is the ligand. The first, Ni(CO)₄, was reported by Ludwig Mond in 1890 and is the basis of the Mond process for purifying nickel. The metal is usually in a <b>low (often zero) oxidation state</b>.</p><p><b>Classification by the number of metal atoms.</b> <b>Mononuclear</b> (one metal atom): [Ni(CO)₄] tetrahedral, [Fe(CO)₅] trigonal bipyramidal, [Cr(CO)₆] octahedral. <b>Polynuclear</b> (two or more metal atoms): homonuclear such as [Mn₂(CO)₁₀], [Co₂(CO)₈], [Fe₂(CO)₉], or heteronuclear (two different metals).</p><p><b>Classification by structure.</b></p><ol><li><b>Non-bridged, terminal CO only</b>: Ni(CO)₄, Fe(CO)₅, Cr(CO)₆.</li><li><b>Non-bridged with a metal–metal bond</b>: Mn₂(CO)₁₀, Tc₂(CO)₁₀, Re₂(CO)₁₀: each metal carries five terminal CO, and the two halves are joined by an M–M bond.</li><li><b>Bridged</b>: some CO groups bridge two metal atoms (M–C(O)–M). Fe₂(CO)₉ has three bridging and six terminal CO and an Fe–Fe bond. Co₂(CO)₈ has two isomers: one with two bridging CO and six terminal CO, and one with no bridging CO (eight terminal); both contain a Co–Co bond.</li></ol><p><b>Bonding: synergic effect.</b> The M–CO bond has two parts. (1) <b>σ donation</b>: the lone pair on carbon is donated into a vacant orbital of the metal. (2) <b>π back-donation</b>: a filled metal d orbital donates electron density back into the vacant antibonding π* orbital of CO. The σ donation makes the metal electron-rich, which strengthens the back-donation, and the back-donation removes the excess charge from the metal, which allows more σ donation. Each strengthens the other: this mutual effect is called <b>synergic bonding</b>. It makes the M–C bond strong and slightly weakens the C≡O bond.</p><p><b>EAN rule (Sidgwick), a useful check.</b> Effective atomic number = Z of metal − oxidation state + 2 × (number of donated pairs), counting one extra electron for each M–M bond. Stable carbonyls reach the next noble gas (36 for Kr): Ni(CO)₄: 28 + 8 = 36; Fe(CO)₅: 26 + 10 = 36; Cr(CO)₆: 24 + 12 = 36; Mn₂(CO)₁₀: 25 + 10 + 1 = 36.</p>',
        fig: FIG_CARB, cap: 'Mononuclear carbonyls: tetrahedral Ni(CO)₄, trigonal bipyramidal Fe(CO)₅ and octahedral Cr(CO)₆. Each CO binds through carbon.',
        figs: [
          { svg: FIG_CARB2, cap: 'Polynuclear carbonyls: Mn₂(CO)₁₀ (two Mn(CO)₅ units joined by an Mn–Mn bond) and the bridged isomer of Co₂(CO)₈.' },
          { svg: FIG_SYN, cap: 'Synergic bonding: σ donation from carbon into the metal, and π back-donation from the metal into the empty π* orbital of CO.' }
        ],
        f: [
          ['Metal carbonyl', 'Complex with CO ligands; metal usually in the zero oxidation state'],
          ['[Ni(CO)₄]', 'Tetrahedral, sp³, diamagnetic'],
          ['[Fe(CO)₅]', 'Trigonal bipyramidal, dsp³'],
          ['[Cr(CO)₆]', 'Octahedral, d²sp³'],
          ['[Mn₂(CO)₁₀]', 'Ten terminal CO and an Mn–Mn bond; no bridges'],
          ['[Fe₂(CO)₉]', 'Three bridging + six terminal CO; Fe–Fe bond'],
          ['[Co₂(CO)₈]', 'Two isomers: one with two bridging CO, one with none; Co–Co bond in both'],
          ['Synergic bonding', 'M ← CO σ donation + M → CO π back-donation, each reinforcing the other']
        ],
        rx: [
          ['Ni + 4CO → [Ni(CO)₄]', 'Impure nickel heated in CO at about 330–350 K (Mond process); volatile Ni(CO)₄ distils off'],
          ['[Ni(CO)₄] → Ni + 4CO', 'Decomposed at about 450–470 K to give very pure (99.5%) nickel'],
          ['Fe + 5CO → [Fe(CO)₅]', 'Finely divided iron heated with CO under high pressure'],
          ['2[Fe(CO)₅] → [Fe₂(CO)₉] + CO', 'Ultraviolet light (photolysis) of Fe(CO)₅ gives the bridged dinuclear carbonyl']
        ],
        der: [
          {
            kind: 'Preparation',
            h: 'Preparation and use of nickel tetracarbonyl (Mond, 1890)',
            steps: [
              'Impure nickel powder is warmed in a stream of carbon monoxide at about 330–350 K: Ni + 4CO → [Ni(CO)₄].',
              'Nickel tetracarbonyl is a volatile liquid (b.p. about 316 K), so it is carried away as vapour, leaving the impurities behind.',
              'The vapour is passed into a chamber at about 450–470 K, where it decomposes: [Ni(CO)₄] → Ni + 4CO.',
              'Pure nickel (about 99.5%) is deposited, and the carbon monoxide is recycled. Ni(CO)₄ is very toxic, so the process is carried out in closed plant.'
            ],
            res: 'Ni + 4CO ⇌ [Ni(CO)₄]: formed near 330–350 K, decomposed near 450–470 K; basis of nickel refining.'
          }
        ],
        ex: [
          ['Explain the bonding in metal carbonyls.', '(Draw M ← :C≡O with the two kinds of overlap.) (1) σ bond: carbon donates its lone pair into a vacant hybrid orbital of the metal. (2) π bond: a filled d orbital of the metal donates electrons back into the vacant π* orbital of CO (back-bonding). The two reinforce each other (<b>synergic effect</b>), so the M–C bond is strong; electrons in π* slightly weaken the C–O bond.'],
          ['Show that Fe(CO)₅ and Mn₂(CO)₁₀ obey the EAN rule.', 'Fe(CO)₅: Fe(0), Z = 26; 5 CO give 10 electrons: EAN = 26 − 0 + 10 = <b>36</b> (Kr).<br>Mn₂(CO)₁₀: each Mn(0), Z = 25, has 5 CO (10 electrons) and one Mn–Mn bond (1 electron): 25 + 10 + 1 = <b>36</b>. A single Mn(CO)₅ would have 35, which is why it dimerises.'],
          ['Classify these carbonyls and state their shapes: Ni(CO)₄, Cr(CO)₆, Fe₂(CO)₉.', 'Ni(CO)₄: mononuclear, non-bridged, <b>tetrahedral</b>.<br>Cr(CO)₆: mononuclear, non-bridged, <b>octahedral</b>.<br>Fe₂(CO)₉: polynuclear (homonuclear), <b>bridged</b>: three bridging and six terminal CO with an Fe–Fe bond.']
        ],
        rules: [['CO is neutral: in a simple carbonyl the metal is in the 0 state.', 'So [Ni(CO)₄] is nickel(0), [Fe(CO)₅] iron(0).'], ['Odd-Z metals pair up.', 'Mn (25) and Co (27) form dimers with an M–M bond to reach 36 electrons.']],
        hooks: [['4, 5, 6: Ni, Fe, Cr', 'Ni(CO)₄, Fe(CO)₅, Cr(CO)₆: tetrahedral, trigonal bipyramidal, octahedral.'], ['“Give and take”', 'CO gives a σ pair and takes back π electrons: synergic.']],
        mist: ['Saying CO binds through oxygen. It binds through carbon.', 'Calling Mn₂(CO)₁₀ bridged. It has only terminal CO and an Mn–Mn bond.', 'Describing the M–CO bond as σ only; the π back-donation is the key to its strength.'],
        board: '“Explain the bonding in metal carbonyls” and “classify metal carbonyls with examples” are 3-mark questions; one-mark MCQs ask the shape of Fe(CO)₅ or Ni(CO)₄, or which carbonyl has bridging CO.',
        ask: ['1 mark: shape of [Fe(CO)₅]', '2 marks: what is synergic bonding', '3 marks: classification of metal carbonyls with examples', '3 marks: structures of Mn₂(CO)₁₀ and Co₂(CO)₈'],
        lab: 'oxcalc'
      },
      {
        id: 'stability', icon: '⚖️', name: 'Stability of metal complexes: stepwise and overall formation constants', sec: '5.7 and 5.7.1',
        idea: '<p>The <b>stability</b> of a complex in solution is the extent to which it forms from (or dissociates into) the metal ion and ligands at equilibrium. It depends on the strength of the metal–ligand bond. For the formation of [Cu(NH₃)₄]²⁺:</p><p>Cu²⁺ + 4NH₃ ⇌ [Cu(NH₃)₄]²⁺, $\\beta = \\frac{[\\text{Cu(NH}_3)_4^{2+}]}{[\\text{Cu}^{2+}][\\text{NH}_3]^4}$</p><p>β is the <b>stability (formation) constant</b>; a large β means a stable complex. Its reciprocal is the <b>instability (dissociation) constant</b>, $\\alpha = \\frac{1}{\\beta}$.</p><p><b>Stepwise and overall constants (5.7.1).</b> In water the metal ion is really the aqua complex, and ligands replace water one at a time. For M + L ⇌ ML, ML + L ⇌ ML₂, and so on, each step has a <b>stepwise formation constant</b> $K_1, K_2, \\ldots, K_n$. The <b>overall formation constant</b> is their product: $\\beta_n = K_1 K_2 K_3\\cdots K_n$, so $\\log\\beta_n = \\log K_1 + \\log K_2 + \\cdots + \\log K_n$. Usually $K_1 \\gt K_2 \\gt K_3 \\ldots$: fewer water molecules remain to be replaced and the incoming ligand is repelled more.</p><p><b>Values from the book</b> (stability constants β): [Fe(SCN)]²⁺ 1.0 × 10³; [Cu(NH₃)₄]²⁺ 1.0 × 10¹²; [Ag(CN)₂]⁻ 5.4 × 10¹⁸; [Co(NH₃)₆]³⁺ 1.6 × 10³⁵; [Hg(CN)₄]²⁻ 2.5 × 10⁴¹. Among these [Hg(CN)₄]²⁻ is the most stable and [Fe(SCN)]²⁺ the least.</p><p><b>Factors that increase stability</b>: a higher charge and smaller size of the metal ion; a more basic (better donor) ligand; <b>chelation</b>: a polydentate ligand forms a more stable complex than the same number of similar monodentate donors (the <b>chelate effect</b>; [Ni(en)₃]²⁺ is far more stable than [Ni(NH₃)₆]²⁺); and a large CFSE.</p><p><b>Thermodynamic and kinetic stability.</b> Thermodynamic stability (measured by β, related to the free energy of formation) tells how far the reaction goes. Kinetic stability tells how fast ligands are replaced: complexes that exchange ligands quickly are <b>labile</b>; those that exchange slowly are <b>inert</b>. A complex can be thermodynamically stable yet labile, or unstable yet inert.</p>',
        f: [
          ['Stability constant', '$\\beta = \\frac{[\\text{ML}_n]}{[\\text{M}][\\text{L}]^n}$: large β = stable complex'],
          ['Instability constant', '$\\alpha = \\frac{1}{\\beta}$'],
          ['Overall from stepwise', '$\\beta_n = K_1 K_2\\cdots K_n$; $\\log\\beta_n = \\sum\\log K_i$'],
          ['Usual trend', '$K_1 \\gt K_2 \\gt K_3 \\gt \\cdots$'],
          ['Chelate effect', 'Chelates (en, ox, EDTA) are more stable than comparable non-chelated complexes'],
          ['Labile / inert', 'Fast / slow ligand exchange (kinetic, not thermodynamic, terms)']
        ],
        rx: [
          ['Cu²⁺ + 4NH₃ ⇌ [Cu(NH₃)₄]²⁺', 'β = 1.0 × 10¹²: deep blue complex'],
          ['Fe³⁺ + SCN⁻ ⇌ [Fe(SCN)]²⁺', 'Blood red; β = 1.0 × 10³, the least stable in the book’s table']
        ],
        der: [
          {
            kind: 'Derivation',
            h: 'Show that the overall formation constant of [Cu(NH₃)₄]²⁺ is the product of the four stepwise constants',
            steps: [
              'Step 1: Cu²⁺ + NH₃ ⇌ [Cu(NH₃)]²⁺, $K_1 = \\frac{[\\text{CuL}]}{[\\text{Cu}][\\text{L}]}$ (L = NH₃, charges dropped for brevity).',
              'Step 2: [Cu(NH₃)]²⁺ + NH₃ ⇌ [Cu(NH₃)₂]²⁺, $K_2 = \\frac{[\\text{CuL}_2]}{[\\text{CuL}][\\text{L}]}$.',
              'Steps 3 and 4 similarly: $K_3 = \\frac{[\\text{CuL}_3]}{[\\text{CuL}_2][\\text{L}]}$, $K_4 = \\frac{[\\text{CuL}_4]}{[\\text{CuL}_3][\\text{L}]}$.',
              'Multiply: $K_1K_2K_3K_4 = \\frac{[\\text{CuL}]}{[\\text{Cu}][\\text{L}]}\\cdot\\frac{[\\text{CuL}_2]}{[\\text{CuL}][\\text{L}]}\\cdot\\frac{[\\text{CuL}_3]}{[\\text{CuL}_2][\\text{L}]}\\cdot\\frac{[\\text{CuL}_4]}{[\\text{CuL}_3][\\text{L}]}$.',
              'The intermediate concentrations cancel, leaving $\\frac{[\\text{CuL}_4]}{[\\text{Cu}][\\text{L}]^4}$, which is the overall constant β₄ of Cu²⁺ + 4NH₃ ⇌ [Cu(NH₃)₄]²⁺.'
            ],
            res: '$\\beta_4 = K_1K_2K_3K_4$ and $\\log\\beta_4 = \\log K_1 + \\log K_2 + \\log K_3 + \\log K_4$'
          }
        ],
        ex: [
          ['The stepwise constants of a complex ML₄ are log K₁ = 4.1, log K₂ = 3.5, log K₃ = 2.9 and log K₄ = 2.1. Find the overall stability constant and the instability constant.', '$\\log\\beta_4 = 4.1 + 3.5 + 2.9 + 2.1 = 12.6$, so $\\beta_4 = 10^{12.6} = 3.98\\times10^{12}$.<br>$\\alpha = \\frac{1}{\\beta_4} = 10^{-12.6} = 2.51\\times10^{-13}$.'],
          ['Using the book’s values, arrange [Cu(NH₃)₄]²⁺, [Hg(CN)₄]²⁻, [Ag(CN)₂]⁻ and [Fe(SCN)]²⁺ in increasing order of stability.', 'β: 1.0 × 10¹², 2.5 × 10⁴¹, 5.4 × 10¹⁸, 1.0 × 10³.<br>Increasing stability: <b>[Fe(SCN)]²⁺ &lt; [Cu(NH₃)₄]²⁺ &lt; [Ag(CN)₂]⁻ &lt; [Hg(CN)₄]²⁻</b>.'],
          ['Why is [Ni(en)₃]²⁺ more stable than [Ni(NH₃)₆]²⁺ though both have six Ni–N bonds?', 'en is a bidentate <b>chelating</b> ligand: each en forms a five-membered ring with Ni²⁺. Three en molecules replace six water molecules, so the number of free particles increases (entropy increases), and a ring is hard to open fully at once. This <b>chelate effect</b> gives [Ni(en)₃]²⁺ a much larger β.']
        ],
        rules: [['Add the logs, multiply the K’s.', 'log β is the sum of log K’s; β is the product of K’s.'], ['Large β, small α.', 'The instability constant is just the reciprocal.']],
        hooks: [['β for Big (overall), K for each step', 'β collects all the steps.'], ['Rings rule', 'Chelate rings make complexes more stable.']],
        mist: ['Adding stepwise K values to get β. Multiply them (add their logarithms).', 'Calling an inert complex thermodynamically stable by definition. Inert and labile describe rates.', 'Writing the stability constant upside down (that is the instability constant).'],
        board: 'Stepwise and overall stability constants are a 3-mark question (write the expressions for [Cu(NH₃)₄]²⁺ or a general ML₄ and show β = K₁K₂K₃K₄). One-mark MCQs ask which complex in the book’s table is the most stable.',
        ask: ['1 mark: most stable complex from β values', '2 marks: define stability constant', '3 marks: stepwise and overall formation constants'],
        lab: 'stabcalc'
      },
      {
        id: 'uses', icon: '💊', name: 'Importance and applications of coordination complexes', sec: '5.8',
        idea: '<p>The book lists these applications; learn at least six with the complex involved.</p><ol><li><b>Pigments and dyes</b>: phthalo blue, a copper(II) complex, is used in printing ink and the packaging industry.</li><li><b>Purification of metals</b>: in the <b>Mond process</b> impure nickel forms volatile Ni(CO)₄, which decomposes to give 99.5% pure nickel.</li><li><b>EDTA as a chelating agent</b>: to separate lanthanides, to soften hard water (it binds Ca²⁺ and Mg²⁺), and to estimate hardness by titration; also to treat <b>lead poisoning</b>.</li><li><b>Extraction of metals</b>: in the <b>MacArthur–Forrest cyanide process</b>, silver and gold are leached as soluble [Ag(CN)₂]⁻ and [Au(CN)₂]⁻ and then recovered by adding zinc.</li><li><b>Analysis</b>: Ni²⁺ is estimated accurately by forming the red [Ni(dmg)₂] precipitate with dimethylglyoxime; many qualitative tests are complex formations (deep blue [Cu(NH₃)₄]²⁺, blood red [Fe(SCN)]²⁺, Prussian blue).</li><li><b>Catalysts</b>: <b>Wilkinson’s catalyst</b> [RhCl(PPh₃)₃] hydrogenates alkenes; the <b>Ziegler–Natta catalyst</b> (TiCl₄ with Al(C₂H₅)₃) polymerises ethene.</li><li><b>Electroplating</b>: baths of [Ag(CN)₂]⁻ and [Au(CN)₂]⁻ release the metal ion slowly and give a fine, uniform coating.</li><li><b>Medicine</b>: Ca-EDTA removes lead and radioactive metals from the body; <b>cisplatin</b>, cis-[Pt(NH₃)₂Cl₂], is an anticancer drug.</li><li><b>Photography</b>: hypo (sodium thiosulphate) fixes the film by dissolving unexposed AgBr as the soluble complex Na₃[Ag(S₂O₃)₂].</li><li><b>Biological systems</b>: <b>haemoglobin</b> (haem, an iron(II)–porphyrin complex) carries oxygen; <b>chlorophyll</b> (Mg²⁺ complex) traps light in photosynthesis; <b>vitamin B₁₂</b> (cyanocobalamin) contains cobalt(III); the enzyme <b>carboxypeptidase</b> contains zinc.</li></ol>',
        f: [
          ['Phthalo blue', 'Cu(II) complex pigment: printing ink, packaging'],
          ['Mond process', 'Ni → Ni(CO)₄ → pure Ni'],
          ['EDTA', 'Hardness of water, separating lanthanides, lead poisoning (as Ca-EDTA)'],
          ['Cyanide process', 'Ag, Au leached as [M(CN)₂]⁻, recovered with Zn'],
          ['Dimethylglyoxime', 'Red [Ni(dmg)₂]: estimation of Ni²⁺'],
          ['Wilkinson’s catalyst', '[RhCl(PPh₃)₃]: hydrogenation of alkenes'],
          ['Ziegler–Natta catalyst', 'TiCl₄ + Al(C₂H₅)₃: polymerisation of ethene'],
          ['Cisplatin', 'cis-[Pt(NH₃)₂Cl₂]: anticancer drug'],
          ['Photographic fixing', 'AgBr + hypo → Na₃[Ag(S₂O₃)₂]'],
          ['Biological complexes', 'Haemoglobin (Fe²⁺), chlorophyll (Mg²⁺), vitamin B₁₂ (Co³⁺), carboxypeptidase (Zn²⁺)']
        ],
        rx: [
          ['4Au + 8NaCN + O₂ + 2H₂O → 4Na[Au(CN)₂] + 4NaOH', 'Cyanide leaching of gold (MacArthur–Forrest process), in air'],
          ['2Na[Au(CN)₂] + Zn → Na₂[Zn(CN)₄] + 2Au', 'Zinc displaces gold from the cyanide complex'],
          ['AgBr + 2Na₂S₂O₃ → Na₃[Ag(S₂O₃)₂] + NaBr', 'Fixing in photography: unexposed AgBr dissolved by hypo'],
          ['NiCl₂ + 2C₄H₈N₂O₂ → [Ni(C₄H₇N₂O₂)₂] + 2HCl', 'Dimethylglyoxime gives red bis(dimethylglyoximato)nickel(II) in ammoniacal solution'],
          ['Pb²⁺ + [Ca(EDTA)]²⁻ → [Pb(EDTA)]²⁻ + Ca²⁺', 'Treating lead poisoning: lead is held more strongly and excreted'],
          ['4FeCl₃ + 3K₄[Fe(CN)₆] → Fe₄[Fe(CN)₆]₃ + 12KCl', 'Prussian blue: test for Fe³⁺']
        ],
        der: [
          {
            kind: 'Process',
            h: 'Extraction of gold (or silver) by the MacArthur–Forrest cyanide process',
            steps: [
              'The finely powdered ore is treated with a dilute solution of NaCN (or KCN) while air is blown through.',
              'Gold is oxidised by oxygen and forms the soluble dicyanidoaurate(I) complex: 4Au + 8NaCN + O₂ + 2H₂O → 4Na[Au(CN)₂] + 4NaOH.',
              'The solution is filtered from the rock (gangue).',
              'Zinc dust is added: zinc is more reactive and forms the stable [Zn(CN)₄]²⁻, displacing gold: 2Na[Au(CN)₂] + Zn → Na₂[Zn(CN)₄] + 2Au.',
              'The gold precipitate is filtered, washed and refined. Silver is extracted the same way through Na[Ag(CN)₂].'
            ],
            res: 'Gold is leached as Na[Au(CN)₂] and recovered by zinc; complex formation makes an insoluble metal soluble.'
          },
          {
            kind: 'Process',
            h: 'Estimation of hardness of water with EDTA',
            steps: [
              'A known volume of the water sample is buffered at pH about 10 (NH₃–NH₄Cl buffer) and a few drops of Eriochrome Black T indicator are added; the solution turns wine red (metal–indicator complex).',
              'Standard disodium EDTA (Na₂H₂Y) is run in from a burette. EDTA forms very stable 1 : 1 chelates with Ca²⁺ and Mg²⁺: Ca²⁺ + H₂Y²⁻ → [CaY]²⁻ + 2H⁺.',
              'At the end point all the metal ions are taken by EDTA, the free indicator is released and the colour changes from wine red to blue.',
              'From the volume of EDTA used, the total Ca²⁺ and Mg²⁺ (hardness) is calculated, usually expressed as ppm of CaCO₃.'
            ],
            res: 'EDTA titration measures hardness because EDTA⁴⁻ binds Ca²⁺ and Mg²⁺ in stable 1 : 1 chelates.'
          }
        ],
        ex: [
          ['Give the role of coordination compounds in (i) biological systems, (ii) medicine.', '(i) Haemoglobin (iron(II)–porphyrin) carries oxygen; chlorophyll (magnesium complex) carries out photosynthesis; vitamin B₁₂ contains cobalt; carboxypeptidase contains zinc.<br>(ii) Cisplatin, cis-[Pt(NH₃)₂Cl₂], treats cancer; Ca-EDTA removes lead and radioactive metals from the body.'],
          ['How is EDTA useful in the treatment of lead poisoning? Why is Ca-EDTA used rather than Na₂EDTA?', 'EDTA⁴⁻ forms a very stable, water-soluble chelate with Pb²⁺, which is excreted in urine: [Ca(EDTA)]²⁻ + Pb²⁺ → [Pb(EDTA)]²⁻ + Ca²⁺.<br>The calcium complex is used so that EDTA does not strip the body’s own calcium from the blood and bones; lead, bound more strongly, simply replaces calcium.'],
          ['What happens when hypo solution is poured on an exposed and developed photographic film? Give the equation.', 'Unexposed AgBr dissolves by forming a soluble complex, leaving the black silver image fixed:<br><b>AgBr + 2Na₂S₂O₃ → Na₃[Ag(S₂O₃)₂] + NaBr</b> (sodium dithiosulphatoargentate(I)).']
        ],
        rules: [['Name the metal and the use together.', 'Fe: haemoglobin; Mg: chlorophyll; Co: B₁₂; Zn: carboxypeptidase; Pt: cisplatin; Rh: Wilkinson’s; Ti/Al: Ziegler–Natta.'], ['Complex formation can dissolve the insoluble.', 'AgCl in NH₃, AgBr in hypo, gold in cyanide: all form soluble complexes.']],
        hooks: [['“Haem-Fe, Chloro-Mg, B-twelve-Co”', 'The three biological complexes asked most often.'], ['Wilkinson hydrogenates; Ziegler polymerises', 'Rh for H₂ addition, Ti–Al for polythene.']],
        mist: ['Saying chlorophyll contains iron. It contains magnesium; haemoglobin contains iron.', 'Calling transplatin the anticancer drug.', 'Writing Na₂[Ag(S₂O₃)₂] for the fixing complex: Ag⁺ with two S₂O₃²⁻ has charge −3, so it is Na₃[Ag(S₂O₃)₂].'],
        board: '“Write any three (or five) applications of coordination compounds” is a regular 3-mark (or part of a 5-mark) question; one-mark MCQs ask the metal in chlorophyll, B₁₂ or Wilkinson’s catalyst.',
        ask: ['1 mark: metal present in vitamin B₁₂', '2 marks: use of EDTA in medicine', '3 marks: any three applications of complexes'],
        lab: 'cmplxbal'
      }
    ],
    sheet: [
      {
        h: 'Key relations', head: ['Quantity', 'Relation', 'Note'],
        rows: [
          ['Oxidation state x', 'x + Σ(ligand charges) = charge on the complex ion', 'Remove counter ions first'],
          ['Coordination number', 'Σ (number of ligands × denticity)', 'Counts donor atoms'],
          ['Spin-only moment', '$\\mu_s = \\sqrt{n(n+2)}$ BM', 'n = unpaired electrons'],
          ['Octahedral splitting', 'e_g +0.6Δ₀, t₂g −0.4Δ₀', 'Δ₀ = 10 Dq'],
          ['Tetrahedral splitting', 't₂ +0.4Δₜ, e −0.6Δₜ; $\\Delta_t = \\frac{4}{9}\\Delta_o$', 'Always high spin'],
          ['CFSE (book)', '$\\{[n_{t_{2g}}(-0.4) + n_{e_g}(0.6)]\\Delta_o + n_p P\\} - n_p\' P$', 'Negative = stabilised'],
          ['Spin state', 'Δ₀ &lt; P: high spin; Δ₀ &gt; P: low spin', 'Matters for d⁴ to d⁷'],
          ['Absorbed light', '$\\lambda = \\frac{1}{\\bar{\\nu}}$; $E = N_A hc\\bar{\\nu}$', '1 cm⁻¹ ≈ 11.96 J mol⁻¹'],
          ['Stability', '$\\beta_n = K_1K_2\\cdots K_n$; $\\alpha = \\frac{1}{\\beta}$', 'log β = Σ log K'],
          ['EAN (Sidgwick)', 'Z − oxidation state + 2 × (pairs donated)', '+1 per M–M bond; 36 for Kr']
        ]
      },
      {
        h: 'Hybridisation, shape and examples (VBT)', head: ['Hybridisation', 'Shape', 'Examples'],
        rows: [
          ['sp', 'Linear (CN 2)', '[Ag(CN)₂]⁻, [Ag(NH₃)₂]⁺'],
          ['sp²', 'Trigonal planar (CN 3)', '[HgI₃]⁻'],
          ['sp³', 'Tetrahedral (CN 4)', '[Ni(CO)₄], [NiCl₄]²⁻, [MnCl₄]²⁻, [CoCl₄]²⁻, [Zn(NH₃)₄]²⁺'],
          ['dsp²', 'Square planar (CN 4)', '[Ni(CN)₄]²⁻, [Pt(NH₃)₄]²⁺, [PtCl₄]²⁻, [Pt(NH₃)₂Cl₂]'],
          ['dsp³', 'Trigonal bipyramidal (CN 5)', '[Fe(CO)₅]'],
          ['d²sp³', 'Octahedral, inner orbital, low spin', '[Fe(CN)₆]⁴⁻, [Fe(CN)₆]³⁻, [Co(NH₃)₆]³⁺, [Cr(NH₃)₆]³⁺'],
          ['sp³d²', 'Octahedral, outer orbital, high spin', '[FeF₆]⁴⁻, [CoF₆]³⁻, [Fe(H₂O)₆]²⁺, [Ni(NH₃)₆]²⁺']
        ]
      },
      {
        h: 'Octahedral configurations, unpaired electrons and CFSE (book convention)', head: ['dⁿ', 'High spin (weak field)', 'Low spin (strong field)'],
        rows: [
          ['d¹, d², d³', 't₂g¹, t₂g², t₂g³: 1, 2, 3 unpaired; −0.4, −0.8, −1.2Δ₀', 'same (no choice)'],
          ['d⁴', 't₂g³e_g¹: 4 unpaired; −0.6Δ₀', 't₂g⁴: 2 unpaired; −1.6Δ₀ + P'],
          ['d⁵', 't₂g³e_g²: 5 unpaired; 0', 't₂g⁵: 1 unpaired; −2.0Δ₀ + 2P'],
          ['d⁶', 't₂g⁴e_g²: 4 unpaired; −0.4Δ₀', 't₂g⁶: 0 unpaired; −2.4Δ₀ + 2P'],
          ['d⁷', 't₂g⁵e_g²: 3 unpaired; −0.8Δ₀', 't₂g⁶e_g¹: 1 unpaired; −1.8Δ₀ + P'],
          ['d⁸', 't₂g⁶e_g²: 2 unpaired; −1.2Δ₀', 'same (no choice)'],
          ['d⁹', 't₂g⁶e_g³: 1 unpaired; −0.6Δ₀', 'same (no choice)'],
          ['d¹⁰', 't₂g⁶e_g⁴: 0 unpaired; 0', 'same (no choice)']
        ],
        note: 'Spin-only moments: 1.73 (n = 1), 2.83 (2), 3.87 (3), 4.90 (4), 5.92 BM (5).'
      },
      {
        h: 'Ligand names (IUPAC 2005, as in the book)', head: ['Ligand', 'Name', 'Charge, denticity'],
        rows: [
          ['H₂O', 'aqua', '0, mono'], ['NH₃', 'ammine', '0, mono'], ['CO', 'carbonyl', '0, mono'], ['NO', 'nitrosyl', '0, mono'],
          ['Cl⁻, Br⁻, F⁻', 'chlorido, bromido, fluorido', '−1, mono'], ['CN⁻', 'cyanido', '−1, mono'], ['OH⁻', 'hydroxido', '−1, mono'],
          ['NO₂⁻', 'nitrito-κN (N-bound), nitrito-κO (O-bound)', '−1, ambidentate'], ['SCN⁻', 'thiocyanato-κS, thiocyanato-κN', '−1, ambidentate'],
          ['C₂O₄²⁻', 'oxalato', '−2, bidentate'], ['H₂NCH₂CH₂NH₂', 'ethane-1,2-diamine (en)', '0, bidentate'], ['EDTA⁴⁻', 'ethylenediaminetetraacetato', '−4, hexadentate'],
          ['S₂O₃²⁻', 'thiosulphato', '−2, mono'], ['C₅H₅N', 'pyridine (py)', '0, mono']
        ],
        note: 'Anionic complexes end in -ate: ferrate (Fe), cuprate (Cu), argentate (Ag), aurate (Au), plumbate (Pb), stannate (Sn), cobaltate, nickelate, platinate, zincate.'
      },
      {
        h: 'Isomerism at a glance', head: ['Type', 'What changes', 'Example'],
        rows: [
          ['Ionisation', 'Ion swaps between sphere and outside', '[Co(NH₃)₅Br]SO₄ / [Co(NH₃)₅(SO₄)]Br'],
          ['Linkage', 'Donor atom of an ambidentate ligand', '[Co(NH₃)₅(NO₂)]²⁺ / [Co(NH₃)₅(ONO)]²⁺'],
          ['Coordination', 'Ligands swap between cation and anion', '[Co(NH₃)₆][Cr(CN)₆] / [Cr(NH₃)₆][Co(CN)₆]'],
          ['Hydrate', 'Water inside or outside the sphere', '[Cr(H₂O)₆]Cl₃ / [Cr(H₂O)₅Cl]Cl₂·H₂O / [Cr(H₂O)₄Cl₂]Cl·2H₂O'],
          ['Geometrical', 'cis/trans or fac/mer arrangement', '[Pt(NH₃)₂Cl₂]; [Co(NH₃)₃Cl₃]'],
          ['Optical', 'Non-superimposable mirror images', '[Co(en)₃]³⁺; cis-[CoCl₂(en)₂]⁺']
        ]
      },
      {
        h: 'Stability constants from the book', head: ['Complex', 'β (stability constant)', 'Rank'],
        rows: [['[Fe(SCN)]²⁺', '1.0 × 10³', 'least stable'], ['[Cu(NH₃)₄]²⁺', '1.0 × 10¹²', ''], ['[Ag(CN)₂]⁻', '5.4 × 10¹⁸', ''], ['[Co(NH₃)₆]³⁺', '1.6 × 10³⁵', ''], ['[Hg(CN)₄]²⁻', '2.5 × 10⁴¹', 'most stable']]
      }
    ],
    labs: [
      {
        id: 'oxcalc', icon: '🧮', title: 'Oxidation state, coordination number, d count and EAN', desc: 'A new complex each time. Find the oxidation state of the metal, its coordination number, its number of d electrons or its effective atomic number, with full working.', type: 'calc',
        gens: [
          { name: 'Any complex, any quantity', gen: function (R) {
            var e = R.pick(OXDATA), kinds = ['os', 'cn', 'd', 'ean'], k = R.pick(kinds);
            var sumL = 0, cn = 0, terms = [], dons = [], chg = [];
            e.L.forEach(function (l) { sumL += l[0] * l[2]; cn += l[0] * l[3]; terms.push(l[0] + '(' + ox(l[2]) + ')'); chg.push(l[1] + ' ' + ox(l[2])); dons.push(l[0] + ' ' + l[1] + (l[3] > 1 ? ' × ' + l[3] + ' donor atoms' : '')); });
            var os = e.q - sumL, d = e.g - os, ean = e.Z - os + 2 * cn;
            var lead = 'Complex ' + (e.q ? 'ion' : '(neutral)') + ': <b>' + e.ion + '</b>' + (e.q ? ' (charge ' + sgn(e.q) + ')' : '') + '. Ligand charges: ' + chg.join(', ') + '.<br>Oxidation state: x + ' + terms.join(' + ') + ' = ' + sgn(e.q) + ', so x = <b>' + ox(os) + '</b>.';
            var q, ans, unit, steps;
            if (k === 'os') { q = 'Find the oxidation state of the central metal in <b>' + e.f + '</b>.'; ans = os; unit = ''; steps = lead; }
            else if (k === 'cn') { q = 'Find the coordination number of the metal in <b>' + e.f + '</b>.'; ans = cn; unit = ''; steps = 'Count donor atoms, not ligands: ' + dons.join(', ') + '.<br>Coordination number = <b>' + cn + '</b>.'; }
            else if (k === 'd') { q = 'How many d electrons does the metal ion have in <b>' + e.f + '</b>? (' + e.M + ' is in group ' + e.g + ')'; ans = d; unit = 'd electrons'; steps = lead + '<br>For a transition metal, d electrons = group number − oxidation state = ' + e.g + ' − (' + ox(os) + ') = <b>' + d + '</b> (d' + sup(d) + ').'; }
            else { q = 'Find the effective atomic number (EAN) of the metal in <b>' + e.f + '</b>. (Z of ' + e.M + ' = ' + e.Z + ')'; ans = ean; unit = ''; steps = lead + '<br>Coordination number = ' + cn + ', so the ligands donate 2 × ' + cn + ' = ' + (2 * cn) + ' electrons.<br>EAN = Z − oxidation state + 2 × CN = ' + e.Z + ' − (' + ox(os) + ') + ' + (2 * cn) + ' = <b>' + ean + '</b>' + (ean === 36 || ean === 54 || ean === 86 ? ' (a noble gas number).' : ' (not a noble gas number; the EAN rule is only a guide).'); }
            return { q: q, ans: ans, unit: unit, dp: 0, tol: 0.001, steps: steps };
          } },
          { name: 'Moles of AgCl precipitated', gen: function (R) {
            var e = R.pick([['CoCl₃·6NH₃', '[Co(NH₃)₆]Cl₃', 3], ['CoCl₃·5NH₃', '[Co(NH₃)₅Cl]Cl₂', 2], ['CoCl₃·4NH₃', '[Co(NH₃)₄Cl₂]Cl', 1], ['CoCl₃·3NH₃', '[Co(NH₃)₃Cl₃]', 0], ['PtCl₄·6NH₃', '[Pt(NH₃)₆]Cl₄', 4], ['PtCl₄·4NH₃', '[Pt(NH₃)₄Cl₂]Cl₂', 2], ['PtCl₄·2NH₃', '[Pt(NH₃)₂Cl₄]', 0], ['CrCl₃·6H₂O (violet)', '[Cr(H₂O)₆]Cl₃', 3], ['CrCl₃·6H₂O (dark green)', '[Cr(H₂O)₄Cl₂]Cl·2H₂O', 1]]), n = R.pick([0.01, 0.02, 0.05, 0.1]);
            var mol = e[2] * n, mass = mol * 143.32;
            return { q: '<b>' + n + ' mol</b> of ' + e[0] + ' (actual formula ' + e[1] + ') is treated with excess AgNO₃ solution. What mass of AgCl is precipitated? (AgCl = 143.32 g mol⁻¹)', ans: mass, unit: 'g', dp: 2, show: e[2] === 0 ? '0 g' : fm(mass, 2) + ' g',
              steps: 'Only chloride outside the square bracket is precipitated. ' + e[1] + ' has <b>' + e[2] + '</b> ionisable Cl⁻ per formula unit.<br>Moles of AgCl = ' + e[2] + ' × ' + n + ' = ' + fm(mol, 3) + ' mol.<br>Mass = ' + fm(mol, 3) + ' × 143.32 = <b>' + fm(mass, 2) + ' g</b>.' };
          } }
        ]
      },
      {
        id: 'cfsecalc', icon: '🎨', title: 'CFSE, spin and colour calculator', desc: 'Decide high or low spin from Δ₀ and P, find CFSE with the book’s formula, count unpaired electrons and the spin-only moment, and convert Δ₀ into wavelength and energy.', type: 'calc',
        gens: [
          { name: 'Spin state and CFSE (octahedral)', gen: function (R) {
            var ion = R.pick([['Cr²⁺', 4], ['Mn³⁺', 4], ['Mn²⁺', 5], ['Fe³⁺', 5], ['Fe²⁺', 6], ['Co³⁺', 6], ['Co²⁺', 7]]), n = ion[1];
            var Do = R.int(20, 80) * 500, P = R.int(30, 60) * 500; if (Do === P) Do += 1500;
            var c = octConf(n, Do > P), cf = Math.round((-0.4 * c.t + 0.6 * c.e) * Do + (c.p - c.pi) * P);
            return { q: 'An octahedral complex of <b>' + ion[0] + '</b> has Δ₀ = <b>' + Do + ' cm⁻¹</b> and pairing energy P = <b>' + P + ' cm⁻¹</b>. Decide whether it is high spin or low spin and calculate its CFSE in cm⁻¹ using the book’s formula.', ans: cf, unit: 'cm⁻¹', dp: 0, tol: 0.005,
              steps: ion[0] + ' is d' + sup(n) + '. Δ₀ ' + (Do > P ? '&gt;' : '&lt;') + ' P, so the complex is <b>' + (Do > P ? 'low spin' : 'high spin') + '</b>: t₂g' + sup(c.t) + ' e_g' + sup(c.e) + ', ' + c.u + ' unpaired electron' + (c.u === 1 ? '' : 's') + '.<br>Pairs in the ligand field n_p = ' + c.p + '; pairs in the free ion n_p′ = ' + c.pi + '.<br>CFSE = [' + c.t + '(−0.4) + ' + c.e + '(0.6)]Δ₀ + ' + c.p + 'P − ' + c.pi + 'P = ' + fm(-0.4 * c.t + 0.6 * c.e, 1) + ' × ' + Do + (c.p - c.pi ? ' + ' + (c.p - c.pi) + ' × ' + P : '') + ' = <b>' + fm(cf, 0) + ' cm⁻¹</b>.' };
          } },
          { name: 'Unpaired electrons and spin-only moment', gen: function (R) {
            var x = R.pick(MAGDATA), mu = Math.sqrt(x[2] * (x[2] + 2));
            return { q: 'Find the spin-only magnetic moment of <b>' + x[0] + '</b> (' + x[1] + ').', ans: mu, unit: 'BM', dp: 2, tol: 0.01, show: mu.toFixed(2) + ' BM',
              steps: x[3] + '<br>Number of unpaired electrons n = <b>' + x[2] + '</b>.<br>$\\mu_s = \\sqrt{n(n+2)} = \\sqrt{' + x[2] + '\\times' + (x[2] + 2) + '} = \\sqrt{' + (x[2] * (x[2] + 2)) + '}$ = <b>' + mu.toFixed(2) + ' BM</b>.' };
          } },
          { name: 'Wavelength of light absorbed', gen: function (R) {
            var nu = R.int(25, 60) * 500, lam = 1e7 / nu;
            return { q: 'A complex has Δ₀ = <b>' + nu + ' cm⁻¹</b>. Find the wavelength (in nm) of the light absorbed in its d–d transition.', ans: lam, unit: 'nm', dp: 1, tol: 0.01,
              steps: '$\\lambda = \\frac{1}{\\bar{\\nu}}$ = 1 / ' + nu + ' cm = ' + sci(1 / nu, 3) + ' cm.<br>1 cm = 10⁷ nm, so λ = 10⁷ / ' + nu + ' = <b>' + fm(lam, 1) + ' nm</b>' + (lam >= 380 && lam <= 750 ? ' (visible light: ' + band(lam) + ' is absorbed, so the complex looks ' + compl(lam) + ').' : ' (outside the visible range).') };
          } },
          { name: 'Δ₀ in kJ per mole', gen: function (R) {
            var nu = R.int(20, 70) * 500, E = nu * 11.9627 / 1000;
            return { q: 'Convert a crystal field splitting of <b>' + nu + ' cm⁻¹</b> into kJ mol⁻¹. (h = 6.626 × 10⁻³⁴ J s, c = 2.998 × 10¹⁰ cm s⁻¹, N_A = 6.022 × 10²³ mol⁻¹)', ans: E, unit: 'kJ mol⁻¹', dp: 1, tol: 0.01,
              steps: '$E = N_A hc\\bar{\\nu}$ = 6.022 × 10²³ × 6.626 × 10⁻³⁴ × 2.998 × 10¹⁰ × ' + nu + '<br>= 11.96 J mol⁻¹ per cm⁻¹ × ' + nu + ' = ' + fm(E * 1000, 0) + ' J mol⁻¹ = <b>' + fm(E, 1) + ' kJ mol⁻¹</b>.' };
          } },
          { name: 'Tetrahedral splitting and CFSE', gen: function (R) {
            var k = R.int(0, 1);
            if (k === 0) { var Do = R.int(18, 72) * 500, Dt = 4 * Do / 9;
              return { q: 'For a metal ion, Δ₀ = <b>' + Do + ' cm⁻¹</b> with a given ligand. Estimate Δₜ for its tetrahedral complex with the same ligand.', ans: Dt, unit: 'cm⁻¹', dp: 0, tol: 0.01, steps: '$\\Delta_t = \\frac{4}{9}\\Delta_o$ = 4 × ' + Do + ' / 9 = <b>' + fm(Dt, 0) + ' cm⁻¹</b>. This is usually less than the pairing energy, so tetrahedral complexes are high spin.' }; }
            var n = R.int(1, 9), ne = Math.min(n, 2) + (n > 5 ? Math.min(n - 5, 2) : 0), nt = n - ne, cf = Math.round((-0.6 * ne + 0.4 * nt) * 10) / 10;
            return { q: 'Find the CFSE, in units of Δₜ, of a tetrahedral d' + sup(n) + ' complex (high spin).', ans: cf, unit: 'Δₜ', dp: 1, tol: 0.001, show: fm(cf, 1) + ' Δₜ',
              steps: 'Tetrahedral: e (lower, −0.6Δₜ each) fills before t₂ (upper, +0.4Δₜ each), high spin.<br>d' + sup(n) + ' = e' + sup(ne) + ' t₂' + sup(nt) + '. Pairs are the same as in the free ion, so P terms cancel.<br>CFSE = ' + ne + '(−0.6) + ' + nt + '(0.4) = <b>' + fm(cf, 1) + 'Δₜ</b>.' };
          } }
        ]
      },
      {
        id: 'stabcalc', icon: '⚖️', title: 'Stability constant calculator', desc: 'Overall constants from stepwise constants, instability constants and the ratio of complexed to free metal ion.', type: 'calc',
        gens: [
          { name: 'log β from stepwise log K', gen: function (R) {
            var n = R.int(2, 4), ks = [], v = R.int(35, 55) / 10;
            for (var i = 0; i < n; i++) { ks.push(v); v = Math.round((v - R.int(4, 9) / 10) * 10) / 10; if (v < 0.5) v = 0.5; }
            var lb = ks.reduce(function (a, b) { return a + b; }, 0);
            return { q: 'A complex ML' + sub(n) + ' forms in ' + n + ' steps with ' + ks.map(function (x, i) { return 'log K' + sub(i + 1) + ' = ' + fm(x, 1); }).join(', ') + '. Find log β' + sub(n) + '.', ans: lb, unit: '', dp: 1, tol: 0.001,
              steps: '$\\beta_' + n + ' = ' + ks.map(function (x, i) { return 'K_' + (i + 1); }).join('') + '$, so log β' + sub(n) + ' = ' + ks.map(function (x) { return fm(x, 1); }).join(' + ') + ' = <b>' + fm(lb, 1) + '</b> (β' + sub(n) + ' = ' + sci(Math.pow(10, lb), 2) + ').' };
          } },
          { name: 'Instability constant from β', gen: function (R) {
            var c = R.pick([['[Fe(SCN)]²⁺', 1.0e3], ['[Cu(NH₃)₄]²⁺', 1.0e12], ['[Ag(CN)₂]⁻', 5.4e18], ['[Co(NH₃)₆]³⁺', 1.6e35], ['[Hg(CN)₄]²⁻', 2.5e41]]), a = 1 / c[1];
            return { q: 'The stability constant of <b>' + c[0] + '</b> is ' + sci(c[1], 1) + '. Find its instability (dissociation) constant.', ans: a, unit: '', dp: 3, tol: 0.02, show: sci(a, 2),
              steps: '$\\alpha = \\frac{1}{\\beta}$ = 1 / (' + sci(c[1], 1) + ') = <b>' + sci(a, 2) + '</b>.' };
          } },
          { name: 'Complexed to free metal ion ratio', gen: function (R) {
            var L = R.pick([0.05, 0.1, 0.2, 0.5, 1]), b = 1e12, r = b * Math.pow(L, 4);
            return { q: 'Cu²⁺ + 4NH₃ ⇌ [Cu(NH₃)₄]²⁺ has β = 1.0 × 10¹². In a solution where the free [NH₃] = <b>' + L + ' mol L⁻¹</b>, find the ratio [Cu(NH₃)₄²⁺] : [Cu²⁺].', ans: r, unit: '', dp: 2, tol: 0.02, show: sci(r, 2),
              steps: '$\\beta = \\frac{[\\text{CuL}_4]}{[\\text{Cu}][\\text{L}]^4}$, so $\\frac{[\\text{CuL}_4]}{[\\text{Cu}]} = \\beta[\\text{L}]^4$.<br>= 1.0 × 10¹² × (' + L + ')⁴ = 1.0 × 10¹² × ' + sci(Math.pow(L, 4), 3) + ' = <b>' + sci(r, 2) + '</b>. Almost all the copper is complexed.' };
          } }
        ]
      },
      {
        id: 'namecheck', icon: '🏷️', title: 'Name check: right or wrong, and why?', desc: 'Each card gives a formula and a proposed IUPAC name. Sort it: correct, or wrong because of the ligand order or prefix, the metal name (-ate rule), or the oxidation state.', type: 'sort',
        cats: ['Correct name', 'Wrong: ligand order or prefix', 'Wrong: metal name (-ate rule)', 'Wrong: oxidation state'],
        items: [
          ['[Co(NH₃)₆]Cl₃: hexaamminecobalt(III) chloride', 0, 'Cationic complex, cobalt(III), six ammine: correct.'],
          ['K₄[Fe(CN)₆]: potassium hexacyanidoiron(II)', 2, 'The complex is an anion, so iron becomes ferrate: potassium hexacyanidoferrate(II).'],
          ['[Co(NH₃)₅Cl]Cl₂: chloridopentaamminecobalt(III) chloride', 1, 'Alphabetical order ignores prefixes: ammine (a) comes before chlorido (c): pentaamminechloridocobalt(III) chloride.'],
          ['K₃[Fe(CN)₆]: potassium hexacyanidoferrate(II)', 3, 'x + 6(−1) = −3 gives x = +3: potassium hexacyanidoferrate(III).'],
          ['[Ni(CO)₄]: tetracarbonylnickel(0)', 0, 'Neutral complex, CO is neutral, nickel(0): correct.'],
          ['[CoCl₂(en)₂]Cl: dichloridodi(ethane-1,2-diamine)cobalt(III) chloride', 1, 'For en the prefix must be bis with brackets: dichloridobis(ethane-1,2-diamine)cobalt(III) chloride.'],
          ['[Cu(NH₃)₄]SO₄: tetraamminecuprate(II) sulphate', 2, 'The complex is a cation, so the plain name copper is used: tetraamminecopper(II) sulphate.'],
          ['K₂[PtCl₄]: potassium tetrachloridoplatinate(II)', 0, 'Anionic complex, -ate ending, x − 4 = −2 gives +2: correct.'],
          ['[Pt(NH₃)₂Cl₂]: diamminedichloridoplatinum(IV)', 3, 'x + 0 + 2(−1) = 0 gives x = +2: diamminedichloridoplatinum(II).'],
          ['K[Ag(CN)₂]: potassium dicyanidoargentate(I)', 0, 'Anionic complex of silver uses the Latin root argentate; Ag is +1: correct.'],
          ['Na₃[Co(NO₂)₆]: sodium hexanitrito-κN-cobalt(III)', 2, 'The complex is an anion (charge −3), so cobalt becomes cobaltate: sodium hexanitrito-κN-cobaltate(III).'],
          ['[Cr(NH₃)₃(H₂O)₃]Cl₃: triaquatriamminechromium(III) chloride', 1, 'ammine (a-m) comes before aqua (a-q): triamminetriaquachromium(III) chloride.'],
          ['K₃[Al(C₂O₄)₃]: potassium trioxalatoaluminate(III)', 0, 'Anionic complex: aluminate; x + 3(−2) = −3 gives +3: correct.'],
          ['[Fe(H₂O)₆]SO₄: hexaaquairon(III) sulphate', 3, 'Sulphate is −2, so the complex is [Fe(H₂O)₆]²⁺ and iron is +2: hexaaquairon(II) sulphate.'],
          ['[Ag(NH₃)₂]Cl: diamminesilver(I) chloride', 0, 'Cationic complex keeps the name silver: correct.'],
          ['Na₂[Zn(CN)₄]: sodium tetracyanidozinc(II)', 2, 'Anionic complex: zinc becomes zincate: sodium tetracyanidozincate(II).']
        ]
      },
      {
        id: 'isosort', icon: '🔁', title: 'Which isomerism does each pair show?', desc: 'Sort each pair of complexes into the type of isomerism it shows. Watch for the trap pairs.', type: 'sort',
        cats: ['Ionisation', 'Linkage', 'Coordination', 'Hydrate (solvate)', 'Stereo (geometrical or optical)'],
        items: [
          ['[Co(NH₃)₅Br]SO₄ and [Co(NH₃)₅(SO₄)]Br', 0, 'Br⁻ and SO₄²⁻ swap between the sphere and the outside: one gives BaSO₄, the other AgBr.'],
          ['[Co(NH₃)₅(NO₂)]Cl₂ and [Co(NH₃)₅(ONO)]Cl₂', 1, 'NO₂⁻ binds through N in one and through O in the other: linkage.'],
          ['[Co(NH₃)₆][Cr(CN)₆] and [Cr(NH₃)₆][Co(CN)₆]', 2, 'Both ions are complexes and the ligands swap metals: coordination.'],
          ['[Cr(H₂O)₆]Cl₃ and [Cr(H₂O)₅Cl]Cl₂·H₂O', 3, 'A water molecule moves from the sphere to the lattice while a Cl⁻ moves in: hydrate.'],
          ['cis- and trans-[Pt(NH₃)₂Cl₂]', 4, 'Same bonds, different arrangement in space: geometrical.'],
          ['[Pt(en)₂Cl₂]Br₂ and [Pt(en)₂Br₂]Cl₂', 0, 'Cl⁻ and Br⁻ exchange between the coordination and ionisation spheres.'],
          ['[Mn(CO)₅(SCN)] and [Mn(CO)₅(NCS)]', 1, 'Thiocyanate binds through S or through N: linkage.'],
          ['[Pt(NH₃)₄][PdCl₄] and [Pd(NH₃)₄][PtCl₄]', 2, 'Ligands interchange between Pt and Pd in a cation–anion pair: coordination.'],
          ['[Cr(H₂O)₅Cl]Cl₂·H₂O and [Cr(H₂O)₄Cl₂]Cl·2H₂O', 3, 'Same total water, different number coordinated: hydrate.'],
          ['fac- and mer-[Co(NH₃)₃Cl₃]', 4, 'Three Cl on a face against three on a meridian: geometrical.'],
          ['d- and l-[Co(en)₃]³⁺', 4, 'Non-superimposable mirror images: optical.'],
          ['[Cr(NH₃)₄ClBr]NO₂ and [Cr(NH₃)₄Cl(NO₂)]Br', 0, 'NO₂⁻ and Br⁻ swap between inside and outside the bracket: ionisation, not linkage.'],
          ['[Co(NH₃)₅(NO₂)]Cl₂ and [Co(NH₃)₅Cl]Cl(NO₂)', 0, 'Trap: NO₂⁻ leaves the sphere, so this is ionisation isomerism, not linkage.']
        ]
      },
      {
        id: 'hybsort', icon: '🧲', title: 'Hybridisation and shape (VBT)', desc: 'Sort each complex by the hybridisation valence bond theory gives it. Work out the oxidation state, the d count and the ligand strength first.', type: 'sort',
        cats: ['sp³ (tetrahedral)', 'dsp² (square planar)', 'd²sp³ (inner orbital octahedral)', 'sp³d² (outer orbital octahedral)', 'sp or dsp³'],
        items: [
          ['[Ni(CO)₄]', 0, 'Ni(0): CO pushes 4s electrons into 3d giving 3d¹⁰; 4s + 4p used: sp³, diamagnetic.'],
          ['[NiCl₄]²⁻', 0, 'Ni²⁺ d⁸ with weak Cl⁻: no pairing, sp³ tetrahedral, 2 unpaired electrons.'],
          ['[MnCl₄]²⁻', 0, 'Mn²⁺ d⁵, weak ligand: sp³ tetrahedral, 5 unpaired (5.92 BM).'],
          ['[Zn(NH₃)₄]²⁺', 0, 'Zn²⁺ d¹⁰: 3d full, so 4s + 4p: sp³, diamagnetic.'],
          ['[Ni(CN)₄]²⁻', 1, 'Ni²⁺ d⁸ with strong CN⁻: electrons pair, one 3d empties: dsp² square planar, diamagnetic.'],
          ['[Pt(NH₃)₄]²⁺', 1, 'Pt²⁺ d⁸ (5d): square planar dsp², diamagnetic.'],
          ['[Fe(CN)₆]⁴⁻', 2, 'Fe²⁺ d⁶ with strong CN⁻: all paired, two 3d empty: d²sp³, diamagnetic.'],
          ['[Co(NH₃)₆]³⁺', 2, 'Co³⁺ d⁶; NH₃ pairs the electrons: d²sp³ inner orbital, diamagnetic.'],
          ['[Cr(NH₃)₆]³⁺', 2, 'Cr³⁺ d³ leaves two 3d orbitals empty anyway: d²sp³, 3 unpaired.'],
          ['[FeF₆]⁴⁻', 3, 'Fe²⁺ d⁶ with weak F⁻: no pairing, 4s 4p 4d used: sp³d², 4 unpaired.'],
          ['[CoF₆]³⁻', 3, 'Co³⁺ d⁶ with weak F⁻: sp³d² outer orbital, 4 unpaired (4.90 BM).'],
          ['[Ni(NH₃)₆]²⁺', 3, 'Ni²⁺ d⁸ cannot empty two 3d orbitals: sp³d², 2 unpaired.'],
          ['[Ag(CN)₂]⁻', 4, 'Ag⁺ d¹⁰, CN 2: sp, linear.'],
          ['[Fe(CO)₅]', 4, 'Fe(0), CN 5: dsp³, trigonal bipyramidal.']
        ]
      },
      {
        id: 'spectroorder', icon: '🌈', title: 'Build the spectrochemical series', desc: 'Put the ligands in increasing order of the crystal field splitting they produce, weakest first (the book’s order).', type: 'order',
        items: ['I⁻', 'Br⁻', 'Cl⁻', 'F⁻', 'OH⁻', 'C₂O₄²⁻ (ox)', 'H₂O', 'NH₃', 'en', 'NO₂⁻', 'CN⁻', 'CO'],
        done: 'Correct: halides at the weak end, then O donors, then N donors, with CN⁻ and CO (π acceptors) the strongest.'
      },
      {
        id: 'cmplxbal', icon: '⚗️', title: 'Balance the complex-forming reactions', desc: 'Balance the reactions of this unit: complex formation, Werner’s AgNO₃ test, the cyanide process, photographic fixing, carbonyls and tests for ions.', type: 'balance',
        eqs: [
          { s: [['Fe(CN)₂', { Fe: 1, C: 2, N: 2 }], ['KCN', { K: 1, C: 1, N: 1 }]], p: [['K₄[Fe(CN)₆]', { K: 4, Fe: 1, C: 6, N: 6 }]], ans: [1, 4, 1], note: 'Formation of potassium hexacyanidoferrate(II).' },
          { s: [['CuSO₄', { Cu: 1, S: 1, O: 4 }], ['NH₃', { N: 1, H: 3 }]], p: [['[Cu(NH₃)₄]SO₄', { Cu: 1, N: 4, H: 12, S: 1, O: 4 }]], ans: [1, 4, 1], note: 'Deep blue tetraamminecopper(II) sulphate.' },
          { s: [['[Co(NH₃)₅Cl]Cl₂', { Co: 1, N: 5, H: 15, Cl: 3 }], ['AgNO₃', { Ag: 1, N: 1, O: 3 }]], p: [['[Co(NH₃)₅Cl](NO₃)₂', { Co: 1, N: 7, H: 15, Cl: 1, O: 6 }], ['AgCl', { Ag: 1, Cl: 1 }]], ans: [1, 2, 1, 2], note: 'Only the two ionisable chlorides precipitate.' },
          { s: [['Au', { Au: 1 }], ['NaCN', { Na: 1, C: 1, N: 1 }], ['O₂', { O: 2 }], ['H₂O', { H: 2, O: 1 }]], p: [['Na[Au(CN)₂]', { Na: 1, Au: 1, C: 2, N: 2 }], ['NaOH', { Na: 1, O: 1, H: 1 }]], ans: [4, 8, 1, 2, 4, 4], note: 'Cyanide leaching of gold.' },
          { s: [['Na[Au(CN)₂]', { Na: 1, Au: 1, C: 2, N: 2 }], ['Zn', { Zn: 1 }]], p: [['Na₂[Zn(CN)₄]', { Na: 2, Zn: 1, C: 4, N: 4 }], ['Au', { Au: 1 }]], ans: [2, 1, 1, 2], note: 'Recovery of gold with zinc.' },
          { s: [['AgBr', { Ag: 1, Br: 1 }], ['Na₂S₂O₃', { Na: 2, S: 2, O: 3 }]], p: [['Na₃[Ag(S₂O₃)₂]', { Na: 3, Ag: 1, S: 4, O: 6 }], ['NaBr', { Na: 1, Br: 1 }]], ans: [1, 2, 1, 1], note: 'Fixing in photography.' },
          { s: [['Ni', { Ni: 1 }], ['CO', { C: 1, O: 1 }]], p: [['Ni(CO)₄', { Ni: 1, C: 4, O: 4 }]], ans: [1, 4, 1], note: 'Mond process, about 330–350 K.' },
          { s: [['Fe(CO)₅', { Fe: 1, C: 5, O: 5 }]], p: [['Fe₂(CO)₉', { Fe: 2, C: 9, O: 9 }], ['CO', { C: 1, O: 1 }]], ans: [2, 1, 1], note: 'Photolysis of iron pentacarbonyl.' },
          { s: [['FeCl₃', { Fe: 1, Cl: 3 }], ['K₄[Fe(CN)₆]', { K: 4, Fe: 1, C: 6, N: 6 }]], p: [['Fe₄[Fe(CN)₆]₃', { Fe: 7, C: 18, N: 18 }], ['KCl', { K: 1, Cl: 1 }]], ans: [4, 3, 1, 12], note: 'Prussian blue, the test for Fe³⁺.' },
          { s: [['NiCl₂', { Ni: 1, Cl: 2 }], ['C₄H₈N₂O₂', { C: 4, H: 8, N: 2, O: 2 }]], p: [['Ni(C₄H₇N₂O₂)₂', { Ni: 1, C: 8, H: 14, N: 4, O: 4 }], ['HCl', { H: 1, Cl: 1 }]], ans: [1, 2, 1, 2], note: 'Red nickel dimethylglyoximate (in ammoniacal solution).' },
          { s: [['AgCl', { Ag: 1, Cl: 1 }], ['NH₃', { N: 1, H: 3 }]], p: [['[Ag(NH₃)₂]Cl', { Ag: 1, N: 2, H: 6, Cl: 1 }]], ans: [1, 2, 1], note: 'AgCl dissolves in ammonia as the diamminesilver(I) complex.' },
          { s: [['Co', { Co: 1 }], ['CO', { C: 1, O: 1 }]], p: [['Co₂(CO)₈', { Co: 2, C: 8, O: 8 }]], ans: [2, 8, 1], note: 'Dicobalt octacarbonyl (high pressure of CO).' }
        ]
      }
    ],
    quiz: [
      { t: 'MCQ', q: 'Which of these is a double salt?', o: ['K₄[Fe(CN)₆]', 'FeSO₄·(NH₄)₂SO₄·6H₂O', '[Cu(NH₃)₄]SO₄', 'K₃[Fe(C₂O₄)₃]'], a: 1, why: 'Mohr’s salt breaks up completely in water into Fe²⁺, NH₄⁺ and SO₄²⁻ ions, so it is a double salt. The other three keep a complex ion in solution.', topic: 'dsalt' },
      { t: 'MCQ', q: 'One mole of CoCl₃·5NH₃ is treated with excess AgNO₃. How many moles of AgCl are precipitated?', o: ['1', '3', '2', '0'], a: 2, why: 'The compound is [Co(NH₃)₅Cl]Cl₂. Only the two chlorides outside the bracket are ionisable, so 2 mol of AgCl form.', topic: 'werner' },
      { t: 'MCQ', q: 'What is the coordination number of cobalt in [CoCl₂(en)₂]⁺?', o: ['6', '4', '2', '3'], a: 0, why: 'Each en is bidentate (2 donor N atoms), so 2 × 2 + 2 Cl = 6 donor atoms.', topic: 'terms' },
      { t: 'MCQ', q: 'Which of these ligands is ambidentate?', o: ['NH₃', 'ethane-1,2-diamine', 'C₂O₄²⁻', 'SCN⁻'], a: 3, why: 'Thiocyanate can bind through S (thiocyanato-κS) or through N (thiocyanato-κN), but only one at a time: it is ambidentate.', topic: 'terms' },
      { t: 'MCQ', q: 'The ligand EDTA⁴⁻ is', o: ['monodentate', 'bidentate', 'tetradentate', 'hexadentate'], a: 3, why: 'EDTA⁴⁻ binds through two N atoms and four carboxylate O atoms: six donor atoms, so it is hexadentate.', topic: 'terms' },
      { t: 'MCQ', q: 'The IUPAC name of K₃[Fe(CN)₆] is', o: ['potassium hexacyanidoferrate(III)', 'potassium hexacyanidoiron(III)', 'potassium hexacyanidoferrate(II)', 'tripotassium hexacyanoiron(III)'], a: 0, why: 'The complex is an anion, so iron becomes ferrate; x + 6(−1) = −3 gives +3; CN⁻ is named cyanido.', topic: 'naming' },
      { t: 'MCQ', q: 'What is the oxidation state of cobalt in Ca[Co(NH₃)Cl(C₂O₄)₂]?', o: ['+3', '+2', '+4', '+1'], a: 0, why: 'Ca²⁺ makes the complex ion −2. x + 0 + (−1) + 2(−2) = −2, so x = +3.', topic: 'naming' },
      { t: 'MCQ', q: 'Which is the correct IUPAC name of [Pt(NH₃)₂Cl(NO₂)]?', o: ['chloridodiamminenitrito-κN-platinum(II)', 'diamminechloridonitrito-κN-platinate(II)', 'diamminechloridonitrito-κN-platinum(II)', 'diamminechloridonitrito-κN-platinum(IV)'], a: 2, why: 'Ligands in alphabetical order (ammine, chlorido, nitrito), neutral complex so platinum, and x + 0 − 1 − 1 = 0 gives +2.', topic: 'naming' },
      { t: 'MCQ', q: '[Co(NH₃)₅Br]SO₄ and [Co(NH₃)₅(SO₄)]Br are examples of', o: ['linkage isomerism', 'ionisation isomerism', 'coordination isomerism', 'hydrate isomerism'], a: 1, why: 'Br⁻ and SO₄²⁻ swap between the coordination sphere and the outside, so they give different ions in solution.', topic: 'struct' },
      { t: 'MCQ', q: '[Co(NH₃)₅(NO₂)]²⁺ and [Co(NH₃)₅(ONO)]²⁺ show', o: ['geometrical isomerism', 'ionisation isomerism', 'linkage isomerism', 'optical isomerism'], a: 2, why: 'The nitrite ion is bound through N in one and through O in the other: linkage isomerism.', topic: 'struct' },
      { t: 'MCQ', q: 'How many ions does one formula unit of violet [Cr(H₂O)₆]Cl₃ give in water?', o: ['2', '3', '4', '6'], a: 2, why: 'One [Cr(H₂O)₆]³⁺ ion and three Cl⁻ ions: 4 ions in all.', topic: 'struct' },
      { t: 'MCQ', q: 'Which of these shows geometrical isomerism?', o: ['[Ni(CO)₄]', '[Zn(NH₃)₂Cl₂] (tetrahedral)', '[Co(NH₃)₆]³⁺', '[Pt(NH₃)₂Cl₂] (square planar)'], a: 3, why: 'Square planar [MA₂B₂] has cis and trans forms. In a tetrahedron every corner is next to every other, so no cis/trans forms exist.', topic: 'stereo' },
      { t: 'MCQ', q: 'How many geometrical isomers does [Co(NH₃)₃Cl₃] have?', o: ['2', '1', '3', '4'], a: 0, why: 'An octahedral [MA₃B₃] complex has two: fac (three Cl on one face) and mer (three Cl on a meridian).', topic: 'stereo' },
      { t: 'MCQ', q: 'Which of these is optically active?', o: ['trans-[CoCl₂(en)₂]⁺', 'cis-[CoCl₂(en)₂]⁺', '[Co(NH₃)₆]³⁺', 'trans-[Pt(NH₃)₂Cl₂]'], a: 1, why: 'The cis form has no plane of symmetry, so its mirror image cannot be superimposed on it. The trans form has a mirror plane.', topic: 'stereo' },
      { t: 'MCQ', q: 'According to VBT, the hybridisation of Ni in [Ni(CN)₄]²⁻ is', o: ['sp³', 'd²sp³', 'sp³d²', 'dsp²'], a: 3, why: 'Strong CN⁻ pairs the eight 3d electrons into four orbitals, leaving one 3d empty: dsp², square planar and diamagnetic.', topic: 'vbt' },
      { t: 'MCQ', q: 'Which is an outer orbital complex?', o: ['[Fe(CN)₆]⁴⁻', '[Co(NH₃)₆]³⁺', '[CoF₆]³⁻', '[Cr(NH₃)₆]³⁺'], a: 2, why: 'Weak F⁻ does not pair the 3d⁶ electrons of Co³⁺, so 4s, 4p and 4d orbitals are used: sp³d², high spin.', topic: 'vbt' },
      { t: 'MCQ', q: 'The spin-only magnetic moment of [MnCl₄]²⁻ is about', o: ['1.73 BM', '3.87 BM', '4.90 BM', '5.92 BM'], a: 3, why: 'Mn²⁺ is d⁵ and the tetrahedral complex is high spin: n = 5, √35 = 5.92 BM.', topic: 'vbt' },
      { t: 'MCQ', q: 'In an octahedral crystal field, the e_g set of orbitals is', o: ['d(x²−y²) and d(z²)', 'd(xy) and d(yz)', 'd(xy), d(xz) and d(yz)', 'd(z²) only'], a: 0, why: 'd(x²−y²) and d(z²) point straight at the ligands on the axes, so they are raised in energy: the e_g set.', topic: 'cft' },
      { t: 'MCQ', q: 'Which ligand gives the largest crystal field splitting?', o: ['Cl⁻', 'H₂O', 'NH₃', 'CN⁻'], a: 3, why: 'In the spectrochemical series, CN⁻ is near the strong end (only CO is stronger in the book’s list).', topic: 'cft' },
      { t: 'MCQ', q: 'The CFSE of a high spin d⁶ octahedral complex is', o: ['−0.4Δ₀', '−2.4Δ₀ + 2P', '−0.6Δ₀', 'zero'], a: 0, why: 't₂g⁴e_g²: 4(−0.4) + 2(0.6) = −0.4Δ₀. The one pair is also present in the free ion, so no P term remains.', topic: 'cfse' },
      { t: 'MCQ', q: '[Ti(H₂O)₆]³⁺ absorbs light of wavelength about 500 nm. Its colour is', o: ['blue', 'purple', 'yellow', 'colourless'], a: 1, why: 'It absorbs green light (about 500 nm); the complementary colour that reaches the eye is purple.', topic: 'cfse' },
      { t: 'MCQ', q: 'How many bridging CO groups are there in Fe₂(CO)₉?', o: ['3', '6', '2', '0'], a: 0, why: 'Fe₂(CO)₉ has three bridging CO groups and six terminal CO groups (three on each iron).', topic: 'carbonyl' },
      { t: 'MCQ', q: 'The metal–carbon bond in metal carbonyls is strengthened by', o: ['σ donation alone', 'π back donation from filled metal d orbitals into empty π* of CO', 'ionic attraction', 'hydrogen bonding'], a: 1, why: 'σ donation from CO and π back donation from the metal reinforce each other: synergic bonding.', topic: 'carbonyl' },
      { t: 'MCQ', q: 'Using the stability constants in the book, which complex is the most stable?', o: ['[Fe(SCN)]²⁺', '[Cu(NH₃)₄]²⁺', '[Ag(CN)₂]⁻', '[Hg(CN)₄]²⁻'], a: 3, why: 'β = 2.5 × 10⁴¹ for [Hg(CN)₄]²⁻ is the largest of the four.', topic: 'stability' },
      { t: 'MCQ', q: 'Ni²⁺ ions are estimated in the laboratory using', o: ['EDTA only', 'dimethylglyoxime', 'cisplatin', 'sodium thiosulphate'], a: 1, why: 'Dimethylglyoxime forms a red nickel complex that can be weighed (gravimetric estimation).', topic: 'uses' },
      { t: 'MCQ', q: 'Which coordination compound is used to treat cancer?', o: ['trans-[Pt(NH₃)₂Cl₂]', 'Wilkinson’s catalyst', 'cis-[Pt(NH₃)₂Cl₂]', 'Prussian blue'], a: 2, why: 'Cisplatin, the cis isomer, is an anticancer drug; the trans isomer is not used as a drug.', topic: 'uses' },
      { t: 'MCQ', q: 'An aqueous solution of Mohr’s salt gives positive tests for', o: ['[Fe(CN)₆]⁴⁻ only', 'Fe²⁺, NH₄⁺ and SO₄²⁻ ions', 'no ions at all', 'Fe³⁺ only'], a: 1, why: 'A double salt loses its identity in water and shows the tests of all its simple ions.', topic: 'dsalt' },
      { t: 'AR', as: '[Fe(CN)₆]³⁻ is a low spin complex.', re: 'CN⁻ is a strong field ligand, and for this complex Δ₀ (35000 cm⁻¹) is greater than the pairing energy (30000 cm⁻¹).', a: 0, why: 'Because Δ₀ &gt; P, it costs less energy to pair electrons in t₂g than to promote them to e_g: t₂g⁵, low spin.', topic: 'cft' },
      { t: 'AR', as: '[Ni(CN)₄]²⁻ is diamagnetic.', re: '[Ni(CN)₄]²⁻ has a tetrahedral shape.', a: 2, why: 'It is diamagnetic, but it is square planar (dsp²), not tetrahedral. The tetrahedral nickel complex [NiCl₄]²⁻ is paramagnetic.', topic: 'vbt' },
      { t: 'AR', as: 'Tetrahedral complexes of the type [MA₂B₂] show cis and trans isomers.', re: 'In a tetrahedron, every position is next to every other position.', a: 3, why: 'Since all positions are adjacent, there is only one arrangement: no geometrical isomers. A is false, R is true.', topic: 'stereo' },
      { t: 'AR', as: 'The C–O bond in a metal carbonyl is longer than in free carbon monoxide.', re: 'Carbon monoxide is a neutral ligand.', a: 1, why: 'Both are true, but the bond lengthens because back donation fills the π* orbital of CO; being neutral does not explain it.', topic: 'carbonyl' },
      { t: 'SA', m: 2, q: 'Give two differences between a double salt and a coordination compound.', sol: '1. A double salt (for example Mohr’s salt, FeSO₄·(NH₄)₂SO₄·6H₂O) breaks up completely into its simple ions in water; a coordination compound (for example K₄[Fe(CN)₆]) keeps its complex ion intact. 2. A double salt gives the tests of all its ions (Fe²⁺ in Mohr’s salt); a complex does not give the test of the metal ion held inside it (K₄[Fe(CN)₆] gives no Fe²⁺ test).', topic: 'dsalt' },
      { t: 'SA', m: 2, q: 'Write two limitations of Werner’s theory.', sol: '1. It could not explain the colour of coordination compounds. 2. It could not explain their magnetic properties (why some complexes are paramagnetic and others diamagnetic). It also could not explain why only certain metals form complexes with certain ligands, or why the secondary valences point in particular directions.', topic: 'werner' },
      { t: 'SA', m: 2, q: 'Write the IUPAC names of (a) [Co(NH₃)₅Cl]Cl₂ and (b) K₄[Fe(CN)₆].', sol: '(a) pentaamminechloridocobalt(III) chloride: x + 0 − 1 = +2, so Co is +3; ammine comes before chlorido. (b) potassium hexacyanidoferrate(II): the complex is an anion, so iron is named ferrate, and x − 6 = −4 gives +2.', topic: 'naming' },
      { t: 'SA', m: 2, q: 'What is meant by a chelate? Give one example.', sol: 'A chelate is a ring formed when a polydentate ligand binds the same metal ion through two or more donor atoms. Example: [Co(en)₃]³⁺, where each ethane-1,2-diamine binds through both N atoms forming a five-membered ring. Chelates are more stable than similar complexes of monodentate ligands.', topic: 'terms' },
      { t: 'SA', m: 2, q: 'Define stepwise and overall stability constants for the formation of ML₂.', sol: 'Stepwise: M + L ⇌ ML, K₁ = [ML]/([M][L]); ML + L ⇌ ML₂, K₂ = [ML₂]/([ML][L]). Overall: M + 2L ⇌ ML₂, β₂ = [ML₂]/([M][L]²) = K₁ × K₂. A larger β means a more stable complex.', topic: 'stability' },
      { t: 'SA', m: 3, q: 'Explain ionisation and linkage isomerism with one example each.', sol: 'Ionisation isomers have the same formula but give different ions in solution because an anion inside the coordination sphere swaps with one outside. Example: [Co(NH₃)₅Br]SO₄ (gives a white BaSO₄ precipitate with BaCl₂) and [Co(NH₃)₅(SO₄)]Br (gives a pale yellow AgBr precipitate with AgNO₃). Linkage isomers arise when an ambidentate ligand binds through different donor atoms. Example: [Co(NH₃)₅(NO₂)]²⁺ (N-bonded, nitrito-κN, yellow) and [Co(NH₃)₅(ONO)]²⁺ (O-bonded, nitrito-κO, red).', topic: 'struct' },
      { t: 'SA', m: 3, q: 'What is the spectrochemical series? Which ligands are strong field and which are weak field?', sol: 'The spectrochemical series arranges ligands in increasing order of the crystal field splitting (Δ) they produce, found from the absorption spectra of their complexes. In the book’s order: I⁻ &lt; Br⁻ &lt; SCN⁻ &lt; Cl⁻ &lt; S²⁻ &lt; F⁻ &lt; OH⁻ &lt; ox²⁻ &lt; H₂O &lt; NCS⁻ &lt; EDTA⁴⁻ &lt; NH₃ &lt; en &lt; NO₂⁻ &lt; CN⁻ &lt; CO. Ligands at the left (halides, OH⁻, H₂O) are weak field and usually give high spin complexes; ligands at the right (en, NO₂⁻, CN⁻, CO) are strong field and usually give low spin complexes.', topic: 'cft' },
      { t: 'SA', m: 3, q: 'Calculate the CFSE of [Fe(H₂O)₆]³⁺ (Δ₀ = 14000 cm⁻¹) and [Fe(CN)₆]³⁻ (Δ₀ = 35000 cm⁻¹), taking P = 30000 cm⁻¹.', sol: 'Fe³⁺ is d⁵. For [Fe(H₂O)₆]³⁺, Δ₀ &lt; P, so it is high spin: t₂g³e_g², with no pairing. CFSE = 3(−0.4)(14000) + 2(0.6)(14000) = −16800 + 16800 = 0. For [Fe(CN)₆]³⁻, Δ₀ &gt; P, so it is low spin: t₂g⁵ with 2 pairs (none in the free ion). CFSE = 5(−0.4)(35000) + 2P = −70000 + 60000 = −10000 cm⁻¹.', topic: 'cfse' },
      { t: 'SA', m: 3, q: 'Explain synergic bonding in metal carbonyls.', sol: 'The carbon atom of CO donates its lone pair into an empty orbital of the metal, forming a σ bond (M ← CO). The metal then donates electrons from its filled d orbitals into the empty π* (antibonding) orbitals of CO, forming a π bond (M → CO), called back bonding. The σ donation makes the metal more electron rich, which helps back donation, and back donation makes CO a better σ donor: the two effects strengthen each other (synergic). Result: the M–C bond becomes stronger and shorter, while the C–O bond becomes weaker and longer than in free CO.', topic: 'carbonyl' },
      { t: 'SA', m: 3, q: 'Give three uses of coordination compounds.', sol: '1. Analysis: Ni²⁺ is estimated with dimethylglyoxime (red precipitate) and Ca²⁺ and Mg²⁺ (hardness of water) with EDTA. 2. Metallurgy: gold and silver are extracted by the cyanide process as [Au(CN)₂]⁻ and [Ag(CN)₂]⁻, and nickel is purified by the Mond process through [Ni(CO)₄]. 3. Medicine: cisplatin is an anticancer drug, and Ca-EDTA is used to treat lead poisoning. (Also: hypo fixes photographs as [Ag(S₂O₃)₂]³⁻; Wilkinson’s catalyst for hydrogenation.)', topic: 'uses' },
      { t: 'SA', m: 5, q: 'Using valence bond theory, explain why [Ni(CN)₄]²⁻ is square planar and diamagnetic, while [NiCl₄]²⁻ is tetrahedral and paramagnetic.', sol: 'Ni is 3d⁸4s², so Ni²⁺ is 3d⁸ with two unpaired electrons in the free ion. [Ni(CN)₄]²⁻: CN⁻ is a strong field ligand. The two unpaired 3d electrons pair up, leaving one 3d orbital empty. One 3d, one 4s and two 4p orbitals mix to give four dsp² hybrid orbitals, which point to the corners of a square. Four CN⁻ ions donate electron pairs into them. All electrons are paired, so the complex is square planar and diamagnetic (μ = 0). [NiCl₄]²⁻: Cl⁻ is a weak field ligand and cannot force pairing, so the two unpaired electrons remain and no 3d orbital is free. The 4s and three 4p orbitals mix to give four sp³ hybrid orbitals pointing to the corners of a tetrahedron, which accept four Cl⁻ lone pairs. With two unpaired electrons, the complex is tetrahedral and paramagnetic, μ = √(2 × 4) = 2.83 BM.', topic: 'vbt' },
      { t: 'SA', m: 5, q: 'Explain the splitting of d orbitals in an octahedral crystal field. What decides whether a complex is high spin or low spin?', sol: 'In a free metal ion the five d orbitals have the same energy. If the ligand charges were spread evenly over a sphere, all five would rise by the same amount (the barycentre). In an octahedral complex, the six ligands sit on the ±x, ±y and ±z axes. The d(x²−y²) and d(z²) orbitals point straight at the ligands, are repelled more and rise by 0.6Δ₀: this is the e_g set. The d(xy), d(yz) and d(xz) orbitals point between the axes, are repelled less and fall by 0.4Δ₀: this is the t₂g set. The energy gap Δ₀ (also written 10 Dq) is the crystal field splitting; the total energy is unchanged, since 2(+0.6) + 3(−0.4) = 0. Spin state: for d⁴ to d⁷ ions the fourth electron can either go into e_g (costs Δ₀) or pair in t₂g (costs the pairing energy P). Weak field ligands give Δ₀ &lt; P, so electrons go up first: high spin, many unpaired electrons. Strong field ligands give Δ₀ &gt; P, so electrons pair in t₂g first: low spin. Example: [Fe(H₂O)₆]³⁺ is high spin (14000 &lt; 30000 cm⁻¹) and [Fe(CN)₆]³⁻ is low spin (35000 &gt; 30000 cm⁻¹).', topic: 'cft' },
      { t: 'SA', m: 5, q: 'Explain geometrical and optical isomerism in coordination compounds with suitable examples.', sol: 'Geometrical isomerism: the same ligands are arranged differently around the metal. In square planar [Pt(NH₃)₂Cl₂], the two Cl can be next to each other (cis, 90°) or opposite (trans, 180°); the cis isomer (cisplatin) is an anticancer drug. In octahedral [Co(NH₃)₄Cl₂]⁺ the two Cl can be cis (violet) or trans (green). In [Co(NH₃)₃Cl₃], three identical ligands can sit on one face (fac) or along a meridian (mer). Tetrahedral complexes do not show geometrical isomerism because all positions are adjacent. Optical isomerism: a complex that has no plane or centre of symmetry has a mirror image that cannot be superimposed on it. The two forms (enantiomers) rotate plane polarised light equally in opposite directions: dextro (d or +) and laevo (l or −). Examples: [Co(en)₃]³⁺ exists as d and l forms; cis-[CoCl₂(en)₂]⁺ is optically active, while trans-[CoCl₂(en)₂]⁺ has a mirror plane and is inactive.', topic: 'stereo' },
      { t: 'SA', m: 5, q: 'State the postulates of Werner’s theory and explain how it accounts for the compounds CoCl₃·6NH₃, CoCl₃·5NH₃ and CoCl₃·4NH₃.', sol: 'Postulates: 1. The central metal shows two kinds of valency: primary (ionisable, equal to the oxidation state, satisfied by negative ions) and secondary (non-ionisable, equal to the coordination number, satisfied by negative ions or neutral molecules). 2. Every metal has a fixed number of secondary valencies (6 for Co³⁺). 3. Primary valencies are non-directional, while secondary valencies point in fixed directions in space, which gives the complex a definite geometry (octahedral for 6). Application: with excess AgNO₃, CoCl₃·6NH₃ gives 3 mol AgCl, so it is [Co(NH₃)₆]Cl₃ (yellow); CoCl₃·5NH₃ gives 2 mol AgCl, so it is [Co(NH₃)₅Cl]Cl₂ (purple), with one Cl using both a primary and a secondary valency; CoCl₃·4NH₃ gives 1 mol AgCl, so it is [Co(NH₃)₄Cl₂]Cl, which exists as green (trans) and violet (cis) forms. In each case the secondary valency (coordination number) is 6. Conductivity also agrees: 4, 3 and 2 ions respectively.', topic: 'werner' }
    ],
    cards: [
      ['Double salt vs complex', 'A double salt splits fully into simple ions in water; a complex keeps its complex ion.'],
      ['Primary valency (Werner)', 'Ionisable; equals the oxidation state; satisfied only by negative ions; non-directional.'],
      ['Secondary valency (Werner)', 'Non-ionisable; equals the coordination number; satisfied by ions or neutral molecules; directional.'],
      ['Coordination number', 'Number of donor atoms bonded to the metal, not the number of ligands.'],
      ['Ambidentate ligand', 'Can bind through either of two atoms, one at a time: NO₂⁻ (N or O), SCN⁻ (S or N).'],
      ['Order in a name', 'Ligands alphabetically (prefixes ignored), then metal, then oxidation state in Roman numerals.'],
      ['When does the metal end in -ate?', 'When the complex is an anion: ferrate, cuprate, argentate, aurate, cobaltate.'],
      ['Four structural isomerisms', 'Ionisation, linkage, coordination, hydrate (solvate).'],
      ['fac and mer', 'Octahedral [MA₃B₃]: three B on one face (fac) or along a meridian (mer).'],
      ['Optically active cobalt complexes', '[Co(en)₃]³⁺ and cis-[CoCl₂(en)₂]⁺. The trans form is inactive.'],
      ['Inner vs outer orbital', 'd²sp³ uses (n−1)d: inner, low spin. sp³d² uses nd: outer, high spin.'],
      ['dsp² examples', '[Ni(CN)₄]²⁻, [Pt(NH₃)₄]²⁺, [PtCl₄]²⁻, [Pt(NH₃)₂Cl₂]: square planar, diamagnetic for d⁸.'],
      ['e_g and t₂g', 'Octahedral: e_g = d(x²−y²), d(z²) up by 0.6Δ₀; t₂g = d(xy), d(yz), d(xz) down by 0.4Δ₀.'],
      ['Δₜ and Δ₀', 'Δₜ = 4/9 Δ₀, so tetrahedral complexes are almost always high spin.'],
      ['High spin or low spin?', 'Δ₀ &lt; P: high spin. Δ₀ &gt; P: low spin. Only matters for d⁴ to d⁷.'],
      ['Spectrochemical series ends', 'Weakest I⁻, Br⁻; strongest CN⁻, CO.'],
      ['Why complexes are coloured', 'd–d transition: an electron jumps t₂g → e_g absorbing light; we see the complementary colour.'],
      ['Synergic bonding', 'CO σ donates to metal; metal π back donates into CO π*. M–C stronger, C–O weaker.'],
      ['Overall stability constant', 'β = K₁K₂…Kₙ; larger β means a more stable complex; instability constant = 1/β.'],
      ['Mond process', 'Ni + 4CO → [Ni(CO)₄] (about 330–350 K), which decomposes at higher temperature to pure Ni.'],
      ['Spin-only formula', 'μ = √(n(n+2)) BM: 1.73, 2.83, 3.87, 4.90, 5.92 for n = 1 to 5.'],
      ['EDTA uses', 'Estimating Ca²⁺/Mg²⁺ (hardness of water); Ca-EDTA for lead poisoning.']
    ],
    exam: {
      intro: 'Coordination chemistry is one of the most scoring units in Volume 1. Most questions test the same few skills: finding oxidation state and coordination number, naming, spotting isomers, and explaining structure and magnetism with VBT and CFT.',
      steps: [
        'Start every complex question by finding the oxidation state of the metal and its d electron count. Almost every other answer depends on these two numbers.',
        'Practise naming both ways (formula to name and name to formula) until the alphabetical order and the -ate rule are automatic.',
        'Learn the four structural isomerisms with one example each, and be able to draw cis/trans, fac/mer and the two optical isomers of [Co(en)₃]³⁺.',
        'For VBT answers, always draw the orbital boxes: free ion, ion in the complex, and the hybrid orbitals filled by ligand pairs.',
        'For CFT, draw the octahedral and tetrahedral splitting diagrams with energy labels (+0.6Δ₀, −0.4Δ₀; +0.4Δₜ, −0.6Δₜ).',
        'Memorise the spectrochemical series in order. The memory hook in the crystal field topic helps you keep the book’s order from I⁻ to CO.'
      ],
      present: [
        'Write the full working for oxidation state: x + (sum of ligand charges) = charge on the complex ion.',
        'In VBT answers, state the hybridisation, geometry, number of unpaired electrons and magnetic moment at the end, in one line.',
        'Label every diagram: name the orbitals (t₂g, e_g), mark Δ₀ and the barycentre, and give the geometry its name.',
        'In 5-mark isomerism answers, use two or three clear diagrams rather than long text.'
      ],
      traps: [
        'Counting ligands instead of donor atoms for coordination number: [Co(en)₃]³⁺ has CN 6, not 3.',
        'Writing ferrate for a cationic complex, or iron for an anionic one.',
        'Calling [Co(NH₃)₅(NO₂)]Cl₂ and [Co(NH₃)₅Cl]Cl(NO₂) linkage isomers: the nitrite leaves the sphere, so they are ionisation isomers.',
        'Saying tetrahedral complexes show cis/trans isomers.',
        'Forgetting the P terms in low spin CFSE, or adding P for pairs already present in the free ion.'
      ],
      plan: [
        ['Day 1', 'Double salts, Werner’s theory, terms and naming. Do the name check lab and oxidation state calculator.'],
        ['Day 2', 'Isomerism: structural and stereo. Draw every figure once from memory; do the isomer sorting lab.'],
        ['Day 3', 'VBT and CFT: orbital box diagrams, splitting diagrams, spectrochemical series, CFSE and colour. Use the CFSE lab.'],
        ['Day 4', 'Carbonyls, stability constants and applications; then the full practice quiz and the 5-mark answers.']
      ]
    }
  };
})();
