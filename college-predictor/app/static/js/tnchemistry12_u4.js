/* Chemistry Studio (TN Class 12), Unit 4: Transition and Inner Transition Elements (Volume 1). Data for tnchemistry12_core.js.
   Section numbers follow the Tamil Nadu Class 12 Chemistry textbook (Volume 1, Unit 4): 4.1 position, 4.2 electronic configuration,
   4.3.1 to 4.3.10 general trends, 4.4 important compounds (oxides and oxoanions, K₂Cr₂O₇, KMnO₄), then the f-block (lanthanoids and actinoids),
   which the book treats under its own headings. Electrode potentials (M³⁺/M²⁺) use the textbook's values. */
(function () {
  'use strict';
  var SUP = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻', '+': '⁺' };
  function fm(x, d) { var p = Math.pow(10, d == null ? 2 : d), v = Math.round(x * p) / p; if (v === 0) v = 0; return String(v).replace('-', '−'); }
  function fx(x, d) { var v = (+x).toFixed(d == null ? 2 : d); if (/^-0\.?0*$/.test(v)) v = v.slice(1); return v.replace('-', '−'); }
  function sup(n) { return String(n).split('').map(function (c) { return SUP[c] || c; }).join(''); }

  /* ------------------------------------------------------------------ data used by the figures and the labs */
  /* first transition series: symbol, Z, 3d electrons and 4s electrons of the atom, approximate metallic radius (pm) */
  var S3D = [['Sc', 21, 1, 2, 164], ['Ti', 22, 2, 2, 147], ['V', 23, 3, 2, 135], ['Cr', 24, 5, 1, 129], ['Mn', 25, 5, 2, 137],
    ['Fe', 26, 6, 2, 126], ['Co', 27, 7, 2, 125], ['Ni', 28, 8, 2, 125], ['Cu', 29, 10, 1, 128], ['Zn', 30, 10, 2, 137]];
  /* free (gaseous) ions of the 3d series: label, metal, charge, number of 3d electrons */
  var IONS = [['Sc³⁺', 'Sc', 3, 0], ['Ti⁴⁺', 'Ti', 4, 0], ['Ti³⁺', 'Ti', 3, 1], ['Ti²⁺', 'Ti', 2, 2], ['V⁵⁺', 'V', 5, 0], ['V⁴⁺', 'V', 4, 1], ['V³⁺', 'V', 3, 2], ['V²⁺', 'V', 2, 3],
    ['Cr³⁺', 'Cr', 3, 3], ['Cr²⁺', 'Cr', 2, 4], ['Mn²⁺', 'Mn', 2, 5], ['Mn³⁺', 'Mn', 3, 4], ['Mn⁴⁺', 'Mn', 4, 3], ['Fe²⁺', 'Fe', 2, 6], ['Fe³⁺', 'Fe', 3, 5],
    ['Co²⁺', 'Co', 2, 7], ['Co³⁺', 'Co', 3, 6], ['Ni²⁺', 'Ni', 2, 8], ['Cu⁺', 'Cu', 1, 10], ['Cu²⁺', 'Cu', 2, 9], ['Zn²⁺', 'Zn', 2, 10]];
  var ZOF = { Sc: 21, Ti: 22, V: 23, Cr: 24, Mn: 25, Fe: 26, Co: 27, Ni: 28, Cu: 29, Zn: 30 };
  function unpaired(d) { return d <= 5 ? d : 10 - d; }   /* high spin (free ion): Hund’s rule, one electron in each of the five d orbitals first */
  function boxes(d) {   /* the five 3d boxes as text, e.g. ↑↓ ↑↓ ↑ ↑ ↑ */
    var b = [0, 0, 0, 0, 0], i;
    for (i = 0; i < d; i++) b[i % 5]++;
    return '[' + b.map(function (k) { return k === 2 ? '↑↓' : k === 1 ? '↑' : '&nbsp;&nbsp;'; }).join(' | ') + ']';
  }

  /* ------------------------------------------------------------------ drawing helpers (brand palette) */
  var INK = '#071A44', NAVY = '#0E3A8A', OR = '#FF6B0A', MUT = '#5A6278', GRN = '#1F8B5C', RED = '#C23A3A', LINE = '#E8DFC8', PAPER = '#FFFDF7';
  var F = 'font-family="Plus Jakarta Sans, sans-serif"';
  function frame(w, h) { return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg" ' + F + ' font-size="12"><rect x="1" y="1" width="' + (w - 2) + '" height="' + (h - 2) + '" rx="12" fill="' + PAPER + '" stroke="' + LINE + '"/>'; }
  function ln(x1, y1, x2, y2, c, w, dash) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + (c || INK) + '" stroke-width="' + (w || 2) + '"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'; }
  function tx(x, y, s, o) { o = o || {}; return '<text x="' + x + '" y="' + y + '"' + (o.mid ? ' text-anchor="middle"' : '') + (o.end ? ' text-anchor="end"' : '') + (o.b ? ' font-weight="700"' : '') + ' fill="' + (o.c || INK) + '"' + (o.fs ? ' font-size="' + o.fs + '"' : '') + '>' + s + '</text>'; }
  function rect(x, y, w, h, fill, stroke, rx) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx == null ? 3 : rx) + '" fill="' + fill + '" stroke="' + (stroke || 'none') + '"/>'; }
  function circ(x, y, r, fill, stroke, w) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '" stroke="' + (stroke || 'none') + '" stroke-width="' + (w || 1.5) + '"/>'; }
  function arr(x1, y1, x2, y2, c, w) {
    var a = Math.atan2(y2 - y1, x2 - x1), h = 8, p1 = (x2 - h * Math.cos(a - 0.45)).toFixed(1) + ',' + (y2 - h * Math.sin(a - 0.45)).toFixed(1), p2 = (x2 - h * Math.cos(a + 0.45)).toFixed(1) + ',' + (y2 - h * Math.sin(a + 0.45)).toFixed(1);
    return ln(x1, y1, x2, y2, c, w) + '<polygon points="' + x2 + ',' + y2 + ' ' + p1 + ' ' + p2 + '" fill="' + (c || INK) + '"/>';
  }
  function dbl(x1, y1, x2, y2, c) {   /* a double bond: two parallel lines */
    var dx = x2 - x1, dy = y2 - y1, L = Math.sqrt(dx * dx + dy * dy), ox = -dy / L * 2.6, oy = dx / L * 2.6;
    return ln((x1 + ox).toFixed(1), (y1 + oy).toFixed(1), (x2 + ox).toFixed(1), (y2 + oy).toFixed(1), c, 1.8) + ln((x1 - ox).toFixed(1), (y1 - oy).toFixed(1), (x2 - ox).toFixed(1), (y2 - oy).toFixed(1), c, 1.8);
  }
  function atom(x, y, s, c, r) { return circ(x, y, r || 13, '#fff', c || NAVY, 1.6) + tx(x, y + 4.5, s, { mid: 1, b: 1, c: c || NAVY, fs: 13 }); }
  function bondEnd(x1, y1, x2, y2, r1, r2) {   /* shorten a bond so it starts and ends at the edge of the atom circles */
    var dx = x2 - x1, dy = y2 - y1, L = Math.sqrt(dx * dx + dy * dy);
    return [+(x1 + dx / L * r1).toFixed(1), +(y1 + dy / L * r1).toFixed(1), +(x2 - dx / L * r2).toFixed(1), +(y2 - dy / L * r2).toFixed(1)];
  }

  /* 1. the long form of the periodic table, blocks only */
  var FIG_PT = (function () {
    var s = frame(560, 290), X = 20, Y = 40, W = 22, H = 20, P = 24, Q = 22;
    function cell(col, per, fill, label) { var x = X + col * P, y = Y + (per - 1) * Q; return rect(x, y, W, H, fill, LINE, 3) + (label ? tx(x + W / 2, y + 14, label, { mid: 1, b: 1, fs: 11, c: INK }) : ''); }
    var SC = 'rgba(14,58,138,.18)', DC = 'rgba(255,107,10,.30)', PC = 'rgba(31,139,92,.20)', FC = 'rgba(194,58,58,.20)';
    s += tx(X + 23, 30, 's', { mid: 1, b: 1, c: NAVY, fs: 13 }) + tx(X + 2 * P + 5 * P - 1, 30, 'd-block (groups 3 to 12)', { mid: 1, b: 1, c: OR, fs: 13 }) + tx(X + 12 * P + 3 * P - 1, 30, 'p-block', { mid: 1, b: 1, c: GRN, fs: 13 });
    s += cell(0, 1, SC) + cell(17, 1, PC);
    [2, 3].forEach(function (p) { s += cell(0, p, SC) + cell(1, p, SC); for (var c = 12; c < 18; c++) s += cell(c, p, PC); });
    [4, 5, 6, 7].forEach(function (p) {
      s += cell(0, p, SC) + cell(1, p, SC);
      for (var c = 2; c < 12; c++) s += cell(c, p, DC, c === 2 && p === 6 ? 'La' : c === 2 && p === 7 ? 'Ac' : '');
      for (c = 12; c < 18; c++) s += cell(c, p, PC);
    });
    s += tx(462, Y + 3 * Q + 14, '3d series', { b: 1, c: OR, fs: 12 }) + tx(462, Y + 4 * Q + 14, '4d series', { b: 1, c: OR, fs: 12 }) + tx(462, Y + 5 * Q + 14, '5d series', { b: 1, c: OR, fs: 12 }) + tx(462, Y + 6 * Q + 14, '6d series', { b: 1, c: OR, fs: 12 });
    var fy = Y + 7 * Q + 14;
    for (var k = 0; k < 14; k++) { s += rect(X + 3 * P + k * P, fy, W, H, FC, LINE, 3) + rect(X + 3 * P + k * P, fy + Q, W, H, FC, LINE, 3); }
    s += tx(X + 3 * P - 6, fy + 14, '4f', { end: 1, b: 1, c: RED, fs: 12 }) + tx(X + 3 * P - 6, fy + Q + 14, '5f', { end: 1, b: 1, c: RED, fs: 12 });
    s += tx(X + 17 * P + 4, fy + 14, 'lanthanoids', { b: 1, c: RED, fs: 12 }) + tx(X + 17 * P + 4, fy + Q + 14, 'actinoids', { b: 1, c: RED, fs: 12 });
    s += tx(20, 282, 'f rows: Ce to Lu (period 6) and Th to Lr (period 7), placed after La and Ac.', { c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  /* 2. orbital boxes for Cr and Cu: expected and actual */
  var FIG_CFG = (function () {
    var s = frame(560, 300);
    function row(y, label, d, sN, good) {
      var o = tx(20, y + 17, label, { b: 1, c: good ? GRN : MUT, fs: 13 }), b = [0, 0, 0, 0, 0], i;
      for (i = 0; i < d; i++) b[i % 5]++;
      o += tx(220, y - 6, '3d', { mid: 1, c: MUT, fs: 11 }) + tx(345, y - 6, '4s', { mid: 1, c: MUT, fs: 11 });
      b.forEach(function (k, j) { var x = 160 + j * 24; o += rect(x, y, 24, 24, '#fff', good ? GRN : MUT, 0) + tx(x + 12, y + 17, k === 2 ? '↑↓' : k === 1 ? '↑' : '', { mid: 1, b: 1, c: good ? GRN : MUT, fs: 13 }); });
      o += rect(333, y, 24, 24, '#fff', good ? GRN : MUT, 0) + tx(345, y + 17, sN === 2 ? '↑↓' : '↑', { mid: 1, b: 1, c: good ? GRN : MUT, fs: 13 });
      return o;
    }
    s += tx(280, 26, 'Cr (Z = 24) and Cu (Z = 29): one 4s electron moves into 3d', { mid: 1, b: 1, c: NAVY, fs: 13 });
    s += row(52, 'Cr expected', 4, 2, false) + tx(380, 69, '[Ar] 3d⁴ 4s²', { c: MUT, fs: 12 });
    s += row(100, 'Cr actual', 5, 1, true) + tx(380, 117, '[Ar] 3d⁵ 4s¹ (d⁵)', { b: 1, c: GRN, fs: 12 });
    s += ln(20, 142, 540, 142, LINE, 1.5);
    s += row(172, 'Cu expected', 9, 2, false) + tx(380, 189, '[Ar] 3d⁹ 4s²', { c: MUT, fs: 12 });
    s += row(220, 'Cu actual', 10, 1, true) + tx(380, 237, '[Ar] 3d¹⁰ 4s¹ (d¹⁰)', { b: 1, c: GRN, fs: 12 });
    s += tx(20, 278, 'Half-filled and full d subshells are extra stable (symmetry, exchange energy).', { c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  /* 3. metallic radius across the 3d series */
  var FIG_RAD = (function () {
    var s = frame(560, 300), x0 = 70, x1 = 520, y0 = 240, y1 = 50, lo = 120, hi = 170;
    function X(i) { return x0 + 20 + i * (x1 - x0 - 40) / 9; }
    function Y(v) { return y0 - (v - lo) / (hi - lo) * (y0 - y1); }
    s += ln(x0, y0, x1, y0, INK, 1.5) + ln(x0, y0, x0, y1 - 10, INK, 1.5);
    [120, 130, 140, 150, 160, 170].forEach(function (v) { s += ln(x0, Y(v), x1, Y(v), LINE, 1) + tx(x0 - 8, Y(v) + 4, v, { end: 1, c: MUT, fs: 11 }); });
    var pts = S3D.map(function (e, i) { return X(i).toFixed(1) + ',' + Y(e[4]).toFixed(1); }).join(' ');
    s += '<polyline points="' + pts + '" fill="none" stroke="' + NAVY + '" stroke-width="2.4"/>';
    S3D.forEach(function (e, i) { s += circ(X(i).toFixed(1), Y(e[4]).toFixed(1), 5, e[0] === 'Zn' || e[0] === 'Sc' ? OR : NAVY) + tx(X(i).toFixed(1), y0 + 18, e[0], { mid: 1, b: 1, fs: 12 }) + tx(X(i).toFixed(1), Y(e[4]) - 10, e[4], { mid: 1, c: MUT, fs: 11 }); });
    s += tx(26, 145, 'radius / pm', { mid: 1, c: MUT, fs: 11 }).replace('<text', '<text transform="rotate(-90 26 145)"');
    s += tx(300, 34, 'Radius falls from Sc to about Cr, then levels off', { mid: 1, b: 1, c: NAVY, fs: 13 });
    s += tx(300, 280, 'Added 3d electrons shield the 4s electrons (values approximate).', { mid: 1, c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  /* 4. oxidation states of the 3d series */
  var OXS = { Sc: [3], Ti: [2, 3, 4], V: [2, 3, 4, 5], Cr: [2, 3, 4, 5, 6], Mn: [2, 3, 4, 5, 6, 7], Fe: [2, 3, 4, 6], Co: [2, 3, 4], Ni: [2, 3, 4], Cu: [1, 2], Zn: [2] };
  var OXC = { Sc: [3], Ti: [4], V: [5, 4], Cr: [3, 6], Mn: [2, 7], Fe: [2, 3], Co: [2, 3], Ni: [2], Cu: [2, 1], Zn: [2] };
  var FIG_OX = (function () {
    var s = frame(560, 320), x0 = 80, y0 = 250, dx = 44, dy = 28;
    s += tx(280, 26, 'Oxidation states of the first transition series', { mid: 1, b: 1, c: NAVY, fs: 13 });
    for (var k = 1; k <= 7; k++) s += tx(x0 - 22, y0 - (k - 1) * dy + 4, '+' + k, { end: 1, b: 1, c: MUT, fs: 12 }) + ln(x0 - 14, y0 - (k - 1) * dy, x0 + 9 * dx + 14, y0 - (k - 1) * dy, LINE, 1);
    S3D.forEach(function (e, i) {
      var x = x0 + i * dx;
      s += tx(x, y0 + 24, e[0], { mid: 1, b: 1, fs: 13 });
      OXS[e[0]].forEach(function (o) { var c = OXC[e[0]].indexOf(o) >= 0; s += circ(x, y0 - (o - 1) * dy, c ? 9 : 6, c ? OR : '#fff', c ? OR : NAVY, 1.8); });
    });
    s += circ(90, 296, 8, OR, OR) + tx(104, 300, 'common, stable state', { c: INK, fs: 12 }) + circ(270, 296, 5, '#fff', NAVY) + tx(282, 300, 'other known states', { c: INK, fs: 12 });
    s += tx(536, 120, 'Mn: +2 to +7', { end: 1, b: 1, c: OR, fs: 12 }) + tx(536, 138, 'the most states', { end: 1, c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  /* 5. standard electrode potentials M²⁺/M */
  var EMF = [['Ti', -1.63], ['V', -1.18], ['Cr', -0.90], ['Mn', -1.18], ['Fe', -0.44], ['Co', -0.28], ['Ni', -0.25], ['Cu', 0.34], ['Zn', -0.76]];
  var FIG_EMF = (function () {
    var s = frame(560, 320), x0 = 80, yz = 90, k = 110;   /* k pixels per volt */
    s += tx(280, 26, 'E° (M²⁺/M) in volts, first transition series', { mid: 1, b: 1, c: NAVY, fs: 13 });
    s += ln(60, yz, 530, yz, INK, 1.5) + tx(56, yz + 4, '0', { end: 1, c: MUT, fs: 11 });
    [-0.5, -1.0, -1.5].forEach(function (v) { s += ln(60, yz - v * k, 530, yz - v * k, LINE, 1) + tx(56, yz - v * k + 4, fx(v, 1), { end: 1, c: MUT, fs: 11 }); });
    s += ln(60, yz - 0.5 * k, 530, yz - 0.5 * k, LINE, 1) + tx(56, yz - 0.5 * k + 4, '+0.5', { end: 1, c: MUT, fs: 11 });
    EMF.forEach(function (e, i) {
      var x = x0 + i * 50, h = Math.abs(e[1]) * k, y = e[1] < 0 ? yz : yz - h, c = e[1] > 0 ? GRN : (e[0] === 'Mn' || e[0] === 'Zn' || e[0] === 'Ni' ? OR : NAVY);
      s += rect(x, y.toFixed(1), 30, h.toFixed(1), c, 'none', 2) + tx(x + 15, e[1] < 0 ? yz - 8 : y - 6, e[0], { mid: 1, b: 1, fs: 12 }) + tx(x + 15, e[1] < 0 ? yz + h + 15 : yz + 15, fx(e[1], 2), { mid: 1, c: MUT, fs: 11 });
    });
    s += tx(280, 312, 'Orange: Mn, Ni, Zn are more negative than the trend.', { mid: 1, c: MUT, fs: 11 });
    s += tx(200, 48, 'Cu is the only one with a positive E°', { mid: 1, b: 1, c: GRN, fs: 11 });
    return s + '</svg>';
  })();

  /* 6. spin-only magnetic moment against the number of unpaired electrons */
  var FIG_MAG = (function () {
    var s = frame(560, 300), x0 = 70, y0 = 240, k = 30;
    s += tx(280, 26, 'Spin-only moment μ = √(n(n + 2)) BM', { mid: 1, b: 1, c: NAVY, fs: 13 });
    s += ln(x0, y0, 530, y0, INK, 1.5) + ln(x0, y0, x0, 50, INK, 1.5);
    [1, 2, 3, 4, 5, 6].forEach(function (v) { s += ln(x0, y0 - v * k, 530, y0 - v * k, LINE, 1) + tx(x0 - 8, y0 - v * k + 4, v, { end: 1, c: MUT, fs: 11 }); });
    var ex = ['Sc³⁺, Zn²⁺', 'Ti³⁺, Cu²⁺', 'V³⁺, Ni²⁺', 'Cr³⁺, Co²⁺', 'Fe²⁺, Cr²⁺', 'Mn²⁺, Fe³⁺'];
    for (var n = 0; n <= 5; n++) {
      var mu = Math.sqrt(n * (n + 2)), x = 92 + n * 74;
      s += rect(x, (y0 - mu * k).toFixed(1), 40, (mu * k).toFixed(1), n === 5 ? OR : NAVY, 'none', 2) + tx(x + 20, y0 - mu * k - 6, fx(mu, 2), { mid: 1, b: 1, fs: 12 });
      s += tx(x + 20, y0 + 16, 'n = ' + n, { mid: 1, b: 1, fs: 12 }) + tx(x + 20, y0 + 32, ex[n], { mid: 1, c: MUT, fs: 11 });
    }
    s += tx(26, 145, 'μ / BM', { mid: 1, c: MUT, fs: 11 }).replace('<text', '<text transform="rotate(-90 26 145)"');
    s += tx(280, 290, 'Free (gaseous) ions: more unpaired electrons, larger moment.', { mid: 1, c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  /* 7. colours of hydrated ions, and a d-d transition */
  var FIG_COL = (function () {
    var s = frame(560, 300);
    s += tx(280, 26, 'Colours of some hydrated 3d ions in water', { mid: 1, b: 1, c: NAVY, fs: 13 });
    var c = [['Sc³⁺', 'd⁰', '#FFFFFF', 'colourless'], ['Ti³⁺', 'd¹', '#7B4FA0', 'purple'], ['V³⁺', 'd²', '#3E8E41', 'green'], ['Cr³⁺', 'd³', '#6F4C9B', 'violet'], ['Mn²⁺', 'd⁵', '#F2C4CE', 'pale pink'], ['Fe²⁺', 'd⁶', '#CFE8C6', 'pale green'],
      ['Fe³⁺', 'd⁵', '#E6C34A', 'yellow'], ['Co²⁺', 'd⁷', '#E58AA8', 'pink'], ['Ni²⁺', 'd⁸', '#4FA36A', 'green'], ['Cu²⁺', 'd⁹', '#3D8FD6', 'blue'], ['Cu⁺', 'd¹⁰', '#FFFFFF', 'colourless'], ['Zn²⁺', 'd¹⁰', '#FFFFFF', 'colourless']];
    c.forEach(function (e, i) {
      var x = 30 + (i % 6) * 85, y = 50 + Math.floor(i / 6) * 115;
      s += rect(x, y, 70, 50, e[2], MUT, 8) + tx(x + 35, y + 68, e[0] + ' (' + e[1] + ')', { mid: 1, b: 1, fs: 12 }) + tx(x + 35, y + 84, e[3], { mid: 1, c: MUT, fs: 11 });
    });
    s += tx(280, 288, 'd⁰ and d¹⁰ ions have no d-d transition, so they are colourless.', { mid: 1, b: 1, c: OR, fs: 12 });
    return s + '</svg>';
  })();
  var FIG_DD = (function () {
    var s = frame(560, 250);
    s += tx(280, 26, 'Ti³⁺ (3d¹) in water: a d-d transition', { mid: 1, b: 1, c: NAVY, fs: 13 });
    /* five degenerate orbitals of the free ion */
    for (var i = 0; i < 5; i++) s += ln(40 + i * 26, 140, 60 + i * 26, 140, INK, 2.5);
    s += tx(90, 165, 'free ion: five d', { mid: 1, c: MUT, fs: 11 }) + tx(90, 180, 'orbitals, same energy', { mid: 1, c: MUT, fs: 11 });
    s += ln(175, 140, 230, 100, MUT, 1, '4 3') + ln(175, 140, 230, 180, MUT, 1, '4 3');
    /* split: eg up, t2g down */
    for (i = 0; i < 2; i++) s += ln(245 + i * 30, 90, 270 + i * 30, 90, INK, 2.5);
    for (i = 0; i < 3; i++) s += ln(240 + i * 26, 190, 260 + i * 26, 190, INK, 2.5);
    s += tx(320, 94, 'e', { b: 1, fs: 13 }) + tx(328, 98, 'g', { fs: 11 }) + tx(320, 194, 't', { b: 1, fs: 13 }) + tx(326, 198, '2g', { fs: 11 });
    s += tx(250, 186, '↑', { mid: 1, b: 1, c: OR, fs: 14 });
    s += arr(370, 186, 370, 96, OR, 2) + ln(360, 90, 380, 90, LINE, 1) + ln(360, 190, 380, 190, LINE, 1);
    s += tx(386, 132, 'absorbs green', { b: 1, c: OR, fs: 12 }) + tx(386, 148, 'light (about 500 nm)', { c: OR, fs: 12 });
    s += tx(386, 176, 'transmits red + blue:', { c: INK, fs: 12 }) + tx(386, 192, 'solution looks purple', { b: 1, c: '#7B4FA0', fs: 12 });
    s += tx(280, 236, 'Water ligands split the d orbitals; we see the complementary colour.', { mid: 1, c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  /* 8. interstitial compound */
  var FIG_INT = (function () {
    var s = frame(560, 270);
    s += tx(280, 26, 'Interstitial compound: small atoms in the holes of a metal lattice', { mid: 1, b: 1, c: NAVY, fs: 13 });
    for (var r = 0; r < 4; r++) for (var c = 0; c < 6; c++) s += circ(60 + c * 52, 62 + r * 52, 23, 'rgba(14,58,138,.16)', NAVY, 1.5);
    [[0, 0], [1, 1], [3, 0], [4, 2], [2, 2], [0, 2], [3, 1]].forEach(function (p) { s += circ(86 + p[0] * 52, 88 + p[1] * 52, 8, OR, '#B44A06', 1.2); });
    s += circ(380, 80, 14, 'rgba(14,58,138,.16)', NAVY) + tx(402, 84, 'metal atom', { c: INK, fs: 12 });
    s += circ(380, 114, 7, OR, '#B44A06') + tx(402, 118, 'H, C, N or B', { c: INK, fs: 12 });
    s += tx(372, 158, 'TiC, Mn₄N, Fe₃H,', { b: 1, c: INK, fs: 12 }) + tx(372, 176, 'ZrH₁.₉₂', { b: 1, c: INK, fs: 12 });
    s += tx(372, 204, 'Hard, high melting,', { c: MUT, fs: 11 }) + tx(372, 220, 'conducting, inert.', { c: MUT, fs: 11 });
    s += tx(280, 260, 'Small atoms in the holes make the metal harder and less ductile.', { mid: 1, c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  /* 9. chromate and dichromate ions */
  var FIG_CR = (function () {
    var s = frame(560, 290), R = 13;
    s += tx(140, 26, 'Chromate ion, CrO₄²⁻', { mid: 1, b: 1, c: NAVY, fs: 13 }) + tx(400, 26, 'Dichromate ion, Cr₂O₇²⁻', { mid: 1, b: 1, c: NAVY, fs: 13 });
    /* chromate: Cr at centre, one O up, three O below (tetrahedron seen from the side) */
    var cx = 140, cy = 140, O = [[140, 68, 2], [76, 186, 1], [140, 212, 2], [204, 186, 1]];
    O.forEach(function (o) { var b = bondEnd(cx, cy, o[0], o[1], R, R); s += o[2] === 2 ? dbl(b[0], b[1], b[2], b[3], INK) : ln(b[0], b[1], b[2], b[3], INK, 1.8); });
    s += atom(cx, cy, 'Cr', OR);
    O.forEach(function (o) { s += atom(o[0], o[1], 'O', RED); if (o[2] === 1) s += tx(o[0] + (o[0] < cx ? -14 : 14), o[1] - 10, '−', { mid: 1, b: 1, c: RED, fs: 14 }); });
    s += tx(140, 250, 'tetrahedral, Cr in +6 (d⁰)', { mid: 1, c: MUT, fs: 12 }) + tx(140, 266, 'yellow; stable in alkali', { mid: 1, c: MUT, fs: 12 });
    /* dichromate: two tetrahedra sharing one corner oxygen */
    var a = [330, 150], b2 = [470, 150], ob = [400, 110];
    var T1 = [[300, 80, 2], [270, 190, 1], [340, 214, 2]], T2 = [[500, 80, 2], [530, 190, 1], [460, 214, 2]];
    T1.forEach(function (o) { var b = bondEnd(a[0], a[1], o[0], o[1], R, R); s += o[2] === 2 ? dbl(b[0], b[1], b[2], b[3], INK) : ln(b[0], b[1], b[2], b[3], INK, 1.8); });
    T2.forEach(function (o) { var b = bondEnd(b2[0], b2[1], o[0], o[1], R, R); s += o[2] === 2 ? dbl(b[0], b[1], b[2], b[3], INK) : ln(b[0], b[1], b[2], b[3], INK, 1.8); });
    var e1 = bondEnd(a[0], a[1], ob[0], ob[1], R, R), e2 = bondEnd(b2[0], b2[1], ob[0], ob[1], R, R);
    s += ln(e1[0], e1[1], e1[2], e1[3], INK, 1.8) + ln(e2[0], e2[1], e2[2], e2[3], INK, 1.8);
    s += atom(a[0], a[1], 'Cr', OR) + atom(b2[0], b2[1], 'Cr', OR) + atom(ob[0], ob[1], 'O', RED);
    T1.concat(T2).forEach(function (o) { s += atom(o[0], o[1], 'O', RED); if (o[2] === 1) s += tx(o[0] + (o[0] < 400 ? -15 : 15), o[1] - 10, '−', { mid: 1, b: 1, c: RED, fs: 14 }); });
    s += '<path d="M 372 128 Q 400 140 428 128" fill="none" stroke="' + OR + '" stroke-width="1.5"/>' + tx(400, 160, '126°', { mid: 1, b: 1, c: OR, fs: 12 });
    s += tx(400, 70, 'Cr–O–Cr bridge: 179 pm', { mid: 1, c: NAVY, fs: 11 }) + tx(400, 246, 'terminal Cr–O: 163 pm', { mid: 1, c: NAVY, fs: 11 });
    s += tx(400, 266, 'two tetrahedra share one corner O; orange', { mid: 1, c: MUT, fs: 12 });
    return s + '</svg>';
  })();

  /* 10. manganate and permanganate ions */
  var FIG_MN = (function () {
    var s = frame(560, 270), R = 13;
    function ion(cx, cy, minus) {
      var O = [[cx, cy - 72], [cx - 64, cy + 46], [cx, cy + 72], [cx + 64, cy + 46]], o = '';
      O.forEach(function (p, i) { var b = bondEnd(cx, cy, p[0], p[1], R, R); o += i < minus ? ln(b[0], b[1], b[2], b[3], INK, 1.8) : dbl(b[0], b[1], b[2], b[3], INK); });
      o += atom(cx, cy, 'Mn', NAVY, 15);
      O.forEach(function (p, i) { o += atom(p[0], p[1], 'O', RED); if (i < minus) o += tx(p[0] + (i === 1 ? -15 : 15), p[1] - 10, '−', { mid: 1, b: 1, c: RED, fs: 14 }); });
      return o;
    }
    s += tx(140, 26, 'Manganate, MnO₄²⁻', { mid: 1, b: 1, c: GRN, fs: 13 }) + tx(420, 26, 'Permanganate, MnO₄⁻', { mid: 1, b: 1, c: '#7A2E8E', fs: 13 });
    s += ion(140, 122, 2) + ion(420, 122, 1);
    s += tx(140, 222, 'Mn +6, 3d¹: one unpaired e⁻', { mid: 1, b: 1, c: INK, fs: 12 }) + tx(140, 240, 'green, paramagnetic, tetrahedral', { mid: 1, c: MUT, fs: 12 });
    s += tx(420, 222, 'Mn +7, 3d⁰: no unpaired e⁻', { mid: 1, b: 1, c: INK, fs: 12 }) + tx(420, 240, 'purple, diamagnetic, tetrahedral', { mid: 1, c: MUT, fs: 12 });
    s += tx(280, 262, 'Each ion is drawn with one resonance form; all four Mn–O bonds are really the same length.', { mid: 1, c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  /* 11. ionic radius of Ln³⁺ (lanthanoid contraction) */
  var LN = [['La', 103], ['Ce', 101], ['Pr', 99], ['Nd', 98.3], ['Pm', 97], ['Sm', 95.8], ['Eu', 94.7], ['Gd', 93.8], ['Tb', 92.3], ['Dy', 91.2], ['Ho', 90.1], ['Er', 89], ['Tm', 88], ['Yb', 86.8], ['Lu', 86.1]];
  var FIG_LN = (function () {
    var s = frame(560, 300), x0 = 70, x1 = 530, y0 = 240, y1 = 56, lo = 84, hi = 106;
    function X(i) { return x0 + 16 + i * (x1 - x0 - 32) / 14; }
    function Y(v) { return y0 - (v - lo) / (hi - lo) * (y0 - y1); }
    s += tx(300, 28, 'Lanthanoid contraction: Ln³⁺ radius, La³⁺ to Lu³⁺', { mid: 1, b: 1, c: NAVY, fs: 13 });
    s += ln(x0, y0, x1, y0, INK, 1.5) + ln(x0, y0, x0, y1 - 8, INK, 1.5);
    [85, 90, 95, 100, 105].forEach(function (v) { s += ln(x0, Y(v), x1, Y(v), LINE, 1) + tx(x0 - 8, Y(v) + 4, v, { end: 1, c: MUT, fs: 11 }); });
    s += '<polyline points="' + LN.map(function (e, i) { return X(i).toFixed(1) + ',' + Y(e[1]).toFixed(1); }).join(' ') + '" fill="none" stroke="' + RED + '" stroke-width="2.4"/>';
    LN.forEach(function (e, i) { s += circ(X(i).toFixed(1), Y(e[1]).toFixed(1), 4.5, RED) + tx(X(i).toFixed(1), y0 + 17, e[0], { mid: 1, b: 1, fs: 11 }); });
    s += tx(X(0) + 8, Y(103) - 8, '103 pm', { c: MUT, fs: 11 }) + tx(X(14) - 4, Y(86.1) - 10, '86 pm', { end: 1, c: MUT, fs: 11 });
    s += tx(26, 150, 'Ln³⁺ radius / pm', { mid: 1, c: MUT, fs: 11 }).replace('<text', '<text transform="rotate(-90 26 150)"');
    s += tx(300, 276, 'Six-coordinate radii (approximate). Cause: poor shielding by 4f.', { mid: 1, c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  /* 12. flow chart: chromite to potassium dichromate */
  var FIG_K2CR = (function () {
    var s = frame(560, 300);
    function box(x, y, w, t1, t2, c) { return rect(x, y, w, 50, '#fff', c, 10) + tx(x + w / 2, y + 21, t1, { mid: 1, b: 1, c: c, fs: 12 }) + tx(x + w / 2, y + 39, t2, { mid: 1, c: INK, fs: 11 }); }
    s += tx(280, 26, 'Potassium dichromate from chromite ore', { mid: 1, b: 1, c: NAVY, fs: 13 });
    s += box(20, 44, 160, 'Chromite, FeCr₂O₄', 'concentrated (gravity)', MUT);
    s += box(200, 44, 160, 'Roast in air, 900 to', '1000 °C, Na₂CO₃ + lime', OR);
    s += box(380, 44, 160, 'Na₂CrO₄ (soluble)', 'leach with water; Fe₂O₃ left', NAVY);
    s += box(380, 140, 160, 'Add conc. H₂SO₄', 'Na₂CrO₄ → Na₂Cr₂O₇', OR);
    s += box(200, 140, 160, 'Na₂Cr₂O₇ solution', 'Na₂SO₄ crystallises out', NAVY);
    s += box(20, 140, 160, 'Add KCl (double', 'decomposition)', OR);
    s += box(120, 226, 320, 'K₂Cr₂O₇ crystallises out (orange red)', 'less soluble than Na₂Cr₂O₇ and NaCl in cold water', GRN);
    s += arr(180, 69, 198, 69, INK, 1.8) + arr(360, 69, 378, 69, INK, 1.8) + arr(460, 94, 460, 138, INK, 1.8) + arr(380, 165, 362, 165, INK, 1.8) + arr(200, 165, 182, 165, INK, 1.8) + arr(100, 190, 160, 224, INK, 1.8);
    return s + '</svg>';
  })();

  /* 13. flow chart: pyrolusite to potassium permanganate */
  var FIG_KMN = (function () {
    var s = frame(560, 250);
    function box(x, y, w, t1, t2, c) { return rect(x, y, w, 54, '#fff', c, 10) + tx(x + w / 2, y + 22, t1, { mid: 1, b: 1, c: c, fs: 12 }) + tx(x + w / 2, y + 41, t2, { mid: 1, c: INK, fs: 11 }); }
    s += tx(280, 26, 'Potassium permanganate from pyrolusite ore', { mid: 1, b: 1, c: NAVY, fs: 13 });
    s += box(20, 46, 150, 'Pyrolusite, MnO₂', 'finely powdered', MUT);
    s += box(205, 46, 150, 'Fuse with KOH in', 'air (or with KNO₃)', OR);
    s += box(390, 46, 150, 'K₂MnO₄', 'green manganate', GRN);
    s += box(300, 150, 240, 'Oxidise MnO₄²⁻ → MnO₄⁻', 'by O₃, Cl₂, or at the anode (electrolysis)', OR);
    s += box(20, 150, 240, 'KMnO₄ crystallises (dark purple)', 'filter off MnO₂ if formed; evaporate', '#7A2E8E');
    s += arr(170, 73, 203, 73, INK, 1.8) + arr(355, 73, 388, 73, INK, 1.8) + arr(465, 100, 440, 148, INK, 1.8) + arr(300, 177, 262, 177, INK, 1.8);
    s += tx(280, 236, 'Manganate is stable only in alkali; in neutral or acid solution it disproportionates.', { mid: 1, c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  window.TC12 = {
    id: 'u4', name: 'Class 12 Chemistry (TN)',
    lead: 'Unit 4 is the chemistry of the d-block and f-block: the metals in the middle of the periodic table and the two rows printed below it. It looks like a list of facts, but almost everything follows from one idea: these elements fill an inner d or f subshell, so their electrons sit close in energy. That single fact explains variable oxidation states, colour, paramagnetism, catalysis and the lanthanoid contraction. Learn the configurations and the trends first, then the two compounds the paper never leaves out (potassium dichromate and potassium permanganate, with their preparations, equations and structures), and finish with the lanthanoids and actinoids, which give sure 3-mark and 5-mark answers.',
    path: [
      ['Place the elements', 'Sketch the periodic table blocks, name the four d series and the two f series, and say why Zn, Cd and Hg are studied with the d-block but are not transition elements by definition.'],
      ['Configurations, with the two exceptions', 'Write [Ar]3dⁿ4s² for Sc to Zn from memory, then correct Cr (3d⁵4s¹) and Cu (3d¹⁰4s¹). Practise writing ions: the 4s electrons leave first.'],
      ['Trends, one at a time', 'Atomic size, ionisation enthalpy, oxidation states, electrode potentials, magnetism, colour, catalysis, alloys and interstitial compounds. For each, learn the trend, one reason and one example.'],
      ['Magnetic moments by hand', 'Count unpaired electrons from the ion, use $\\mu = \\sqrt{n(n+2)}$ BM, and check the answer in the magnetic moment lab until it is automatic.'],
      ['K₂Cr₂O₇ and KMnO₄', 'Learn each preparation as three equations, the structures of chromate, dichromate, manganate and permanganate, and the redox equations. Balance them in the redox balancing lab and do the titration calculator.'],
      ['Lanthanoids and actinoids', 'Configurations, oxidation states, the cause and consequences of lanthanoid contraction, and the comparison table. Use the sorting lab to fix the differences.'],
      ['Practise and revise', 'Write the 5-mark answers on paper under time, then the one-mark set, then the memory cards.']
    ],
    cold: [
      ['General configuration', 'd-block: (n−1)d¹⁻¹⁰ ns¹⁻². Exceptions in the 3d series: Cr [Ar]3d⁵4s¹ and Cu [Ar]3d¹⁰4s¹ (half-filled and full d are extra stable).'],
      ['Spin-only magnetic moment', '$\\mu = \\sqrt{n(n+2)}$ BM, n = unpaired electrons. n = 1, 2, 3, 4, 5 gives 1.73, 2.83, 3.87, 4.90, 5.92 BM.'],
      ['Oxidation states', 'Variable because (n−1)d and ns energies are close. Sc only +3; Mn shows +2 to +7, the most in the 3d series; highest states appear in oxides and fluorides.'],
      ['K₂Cr₂O₇ and KMnO₄ in acid', 'Cr₂O₇²⁻ + 14H⁺ + 6e⁻ → 2Cr³⁺ + 7H₂O (orange to green). MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O (purple to colourless).'],
      ['Lanthanoid contraction', 'Steady decrease in size from La to Lu because 4f electrons shield poorly. Results: Ln(OH)₃ less basic along the series, lanthanoids hard to separate, Zr and Hf almost the same size.'],
      ['Lanthanoids vs actinoids', '4f vs 5f; Ln mostly +3, An +3 to +7; An form oxo cations (UO₂²⁺) and complexes more readily; all actinoids are radioactive.']
    ],
    topics: [
      {
        id: 'pos', icon: '🧭', name: 'Position of the d-block elements', sec: '4.1',
        idea: '<p>The <b>d-block</b> occupies <b>groups 3 to 12</b> in the middle of the long form of the periodic table, between the s-block on the left and the p-block on the right. In these elements the last electron (the differentiating electron) enters a <b>d orbital of the penultimate shell</b>, (n − 1)d.</p><p>There are four rows, called the <b>transition series</b>:</p><ul><li><b>3d series</b> (period 4): Sc (21) to Zn (30)</li><li><b>4d series</b> (period 5): Y (39) to Cd (48)</li><li><b>5d series</b> (period 6): La (57), then Hf (72) to Hg (80)</li><li><b>6d series</b> (period 7): Ac (89), then Rf (104) to Cn (112)</li></ul><p>The <b>f-block</b>, the <b>inner transition elements</b>, is printed as two separate rows below the table: the <b>lanthanoids</b> (4f, Ce to Lu) that follow La, and the <b>actinoids</b> (5f, Th to Lr) that follow Ac. Here the electron enters the (n − 2)f subshell, two shells inside the outermost one, which is why they are called inner transition elements.</p><p><b>Why “transition”?</b> Their properties are intermediate between the very reactive, electropositive s-block metals and the largely non-metallic p-block elements, so they mark a transition between the two.</p><p><b>What counts as a transition element?</b> An element whose atom, or one of whose common ions, has an <b>incomplete d subshell</b>. Copper (3d¹⁰4s¹) qualifies because Cu²⁺ is 3d⁹. <b>Zinc, cadmium and mercury</b> have a full d¹⁰ subshell both as atoms and in their only common ion (M²⁺), so strictly they are not transition elements. They are still studied with the d-block because their properties are an extension of those of the transition metals beside them.</p>',
        fig: FIG_PT, cap: 'Blocks of the periodic table. The d-block (orange) sits between the s-block and p-block in periods 4 to 7; the two f-block rows (red) belong in periods 6 and 7.',
        f: [
          ['d-block', 'Groups 3 to 12; differentiating electron enters (n − 1)d'],
          ['Transition element', 'Has an incomplete d subshell in the atom or in a common ion'],
          ['Four transition series', '3d (Sc–Zn), 4d (Y–Cd), 5d (La, Hf–Hg), 6d (Ac, Rf–Cn)'],
          ['Inner transition elements', 'f-block: lanthanoids (4f, Ce to Lu) and actinoids (5f, Th to Lr); electron enters (n − 2)f'],
          ['Zn, Cd, Hg', 'd¹⁰ in the atom and in M²⁺: not transition elements by definition, studied with the d-block']
        ],
        ex: [
          ['Copper has a completely filled 3d subshell in its ground state. Is it a transition element? Explain.', 'Yes. Cu is [Ar]3d¹⁰4s¹, but its common ion Cu²⁺ is [Ar]3d⁹, an <b>incomplete d subshell</b>. The definition allows the d subshell to be incomplete in the atom <b>or in a common ion</b>, so copper is a transition element. Zinc is not: Zn [Ar]3d¹⁰4s² and Zn²⁺ [Ar]3d¹⁰ both have a full d subshell.'],
          ['Give the group and period of the element with Z = 26 and say which block it is in.', 'Z = 26 is iron: [Ar]3d⁶4s². The last electron enters 3d, so it is a <b>d-block</b> element. Highest shell n = 4, so <b>period 4</b>. Group number = (n − 1)d electrons + ns electrons = 6 + 2 = <b>group 8</b>.']
        ],
        rules: [['Group number of a d-block element = d electrons + s electrons of the valence shell.', 'Works for groups 3 to 12: Fe 3d⁶4s², 6 + 2 = 8; Cu 3d¹⁰4s¹, 10 + 1 = 11; Zn 3d¹⁰4s², 12.'], ['Check the ion, not only the atom.', 'Cu (d¹⁰ atom) is a transition element because of Cu²⁺; Zn is not, because Zn²⁺ is still d¹⁰.']],
        hooks: [['“d-ifferent shell”', 'In the d-block the new electron goes one shell in (n − 1)d; in the f-block, two shells in (n − 2)f.'], ['Zn, Cd, Hg: “full house, no transition”', 'Full d¹⁰ in atom and ion, so they are d-block but not transition elements.']],
        mist: ['Saying copper is not a transition element because its atom has a full 3d subshell. The ion Cu²⁺ (3d⁹) decides it.', 'Writing that lanthanoids are in the d-block. They are f-block elements, placed separately below the table.', 'Writing the 5d series as La to Hg in one run of ten. La is followed by the 14 lanthanoids; the 5d series continues from Hf.'],
        board: 'Usually one mark (which element is not a transition element, or which series an element belongs to) or a 2-mark “why are Zn, Cd and Hg not regarded as transition elements?”.',
        ask: ['1 mark: which of Sc, Fe, Zn, Cu is not a transition element', '2 marks: why are Zn, Cd and Hg not considered transition elements?', '2 marks: why are d-block elements called transition elements?'],
        lab: 'tesort'
      },
      {
        id: 'config', icon: '🔢', name: 'Electronic configuration of the d-block elements', sec: '4.2',
        idea: '<p>The general outer configuration of the d-block elements is <b>(n − 1)d¹⁻¹⁰ ns¹⁻²</b>, with n = 4 to 7. For the 3d series the core is argon, [Ar] = 1s²2s²2p⁶3s²3p⁶.</p><p>In the atom the 4s orbital is filled before 3d (it has the lower n + l value), so the series fills as [Ar]3d¹4s² (Sc), 3d²4s² (Ti), 3d³4s² (V) and so on to 3d¹⁰4s² (Zn). There are <b>two exceptions</b>:</p><ul><li><b>Chromium (Z = 24)</b>: expected 3d⁴4s², actual <b>[Ar]3d⁵4s¹</b></li><li><b>Copper (Z = 29)</b>: expected 3d⁹4s², actual <b>[Ar]3d¹⁰4s¹</b></li></ul><p>The reason: the 3d and 4s energies are very close, and a <b>half-filled (d⁵) or completely filled (d¹⁰) subshell is extra stable</b>. Its electron distribution is symmetrical and it has the largest exchange energy (more pairs of parallel-spin electrons that can exchange places). Moving one 4s electron into 3d gains this stability.</p><p>The heavier series have more such irregularities, because the (n − 1)d and ns energies are even closer: for example Pd is [Kr]4d¹⁰5s⁰ and Pt is [Xe]4f¹⁴5d⁹6s¹.</p><p><b>Ions:</b> once 3d holds electrons it lies below 4s in energy, so the <b>4s electrons are removed first</b>. Fe is [Ar]3d⁶4s², so Fe²⁺ is [Ar]3d⁶ and Fe³⁺ is [Ar]3d⁵. This step is the start of every magnetic moment and colour question.</p>',
        fig: FIG_CFG, cap: 'Orbital boxes for chromium and copper. In each case one 4s electron moves into 3d to give a half-filled (Cr) or completely filled (Cu) d subshell.',
        f: [
          ['General configuration', '(n − 1)d¹⁻¹⁰ ns¹⁻², n = 4 to 7'],
          ['3d series in order', 'Sc 3d¹4s², Ti 3d²4s², V 3d³4s², Cr 3d⁵4s¹, Mn 3d⁵4s², Fe 3d⁶4s², Co 3d⁷4s², Ni 3d⁸4s², Cu 3d¹⁰4s¹, Zn 3d¹⁰4s²'],
          ['Exceptions', 'Cr [Ar]3d⁵4s¹ and Cu [Ar]3d¹⁰4s¹: extra stability of d⁵ and d¹⁰'],
          ['Forming ions', 'Remove 4s electrons first, then 3d: Mn²⁺ 3d⁵, Cu⁺ 3d¹⁰, Cu²⁺ 3d⁹, Cr³⁺ 3d³'],
          ['Heavier series', 'More exceptions, e.g. Pd [Kr]4d¹⁰5s⁰, Pt [Xe]4f¹⁴5d⁹6s¹, Au [Xe]4f¹⁴5d¹⁰6s¹']
        ],
        ex: [
          ['Write the electronic configurations of Cr, Cr³⁺, Cu and Cu⁺.', 'Cr (24): [Ar]3d⁵4s¹. Cr³⁺: remove the 4s electron and two 3d electrons: <b>[Ar]3d³</b>.<br>Cu (29): [Ar]3d¹⁰4s¹. Cu⁺: remove the 4s electron: <b>[Ar]3d¹⁰</b>.'],
          ['Explain why Mn²⁺ is more stable than Mn³⁺ towards further oxidation, while Fe³⁺ is more stable than Fe²⁺.', 'Mn²⁺ is [Ar]3d⁵, a half-filled d subshell; taking one more electron away (to Mn³⁺, 3d⁴) destroys that stability, so Mn²⁺ resists oxidation. Fe²⁺ is 3d⁶; losing one electron gives Fe³⁺, <b>3d⁵</b>, half-filled, so Fe²⁺ is easily oxidised to Fe³⁺. The half-filled d⁵ configuration is the stable one in both cases.']
        ],
        rules: [['Fill 4s before 3d, but empty 4s before 3d.', 'Building the atom: 4s first. Making the ion: 4s electrons leave first. Fe²⁺ is 3d⁶, never 3d⁴4s².'], ['Only two exceptions in the 3d series: Cr and Cu.', 'Learn them as “one short of d⁵” and “one short of d¹⁰”: Mo and Ag in the 4d series behave the same way.']],
        hooks: [['Cr and Cu “steal” from 4s', 'Both take one 4s electron to reach d⁵ (Cr) or d¹⁰ (Cu).'], ['“First in, first out” for 4s', '4s fills first in the atom and empties first when ions form.']],
        mist: ['Writing Fe²⁺ as [Ar]3d⁴4s². The 4s electrons go first: Fe²⁺ is [Ar]3d⁶.', 'Writing Cr as [Ar]3d⁴4s² or Cu as [Ar]3d⁹4s².', 'Saying the half-filled subshell is stable only because of symmetry. The book’s reason has two parts: symmetrical distribution and greater exchange energy.'],
        board: 'A 1-mark question on the configuration of Cr or Cu or of an ion; a 2 or 3-mark “explain the anomalous configuration of Cr and Cu”; and the first line of every magnetic moment calculation.',
        ask: ['1 mark: the outer configuration of Cu is ...', '2 marks: write the configuration of Fe³⁺ and Mn²⁺', '3 marks: why do Cr and Cu show anomalous configurations?'],
        lab: 'magcalc'
      },
      {
        id: 'size', icon: '📏', name: 'Metallic behaviour and atomic and ionic size', sec: '4.3.1 and 4.3.2',
        idea: '<p><b>Metallic behaviour (4.3.1).</b> All transition elements are <b>metals</b>. Most are hard, dense, lustrous, with high melting and boiling points and good conduction of heat and electricity. They crystallise in the typical metal lattices: hexagonal close packed (hcp), cubic close packed (ccp) or body-centred cubic (bcc). Silver has the highest electrical conductivity of all metals at room temperature.</p><p>The metallic bonding is strong because both the <b>ns and the (n − 1)d electrons</b> take part. The more unpaired d electrons available, the stronger the bonding: melting points and enthalpies of atomisation rise to a maximum near the middle of each series (V, Cr) and fall towards the end. Zn, Cd and Hg, with no unpaired d electrons, are soft and low-melting; mercury is a liquid at room temperature. The heavier series (4d, 5d) have higher enthalpies of atomisation, which is why tungsten has the highest melting point of any metal.</p><p><b>Atomic and ionic size (4.3.2).</b> Across the 3d series the nuclear charge rises by one at each step, but the added electron goes into the inner 3d subshell, where it shields the outer 4s electrons fairly well. So:</p><ul><li>the radius <b>decreases from Sc to about V and Cr</b>,</li><li>then stays <b>nearly constant</b> (Fe, Co, Ni about the same), because the extra shielding of each new 3d electron almost cancels the extra nuclear charge,</li><li>and <b>rises slightly at Cu and Zn</b>, where the filled 3d subshell shields well and the electron–electron repulsion expands the orbitals.</li></ul><p>Ions of the same charge (M²⁺) also get smaller across the series. Going down a group, 4d atoms are larger than 3d atoms, but <b>4d and 5d atoms are almost the same size</b> (Zr 160 pm, Hf 159 pm) because of the lanthanoid contraction that occurs before the 5d series. Since size changes little while mass rises, <b>density increases</b> across a series (Sc about 3 g cm⁻³, Cu about 9 g cm⁻³).</p>',
        fig: FIG_RAD, cap: 'Approximate metallic radii of the 3d series. The radius falls at first, levels off in the middle and rises slightly at the end.',
        f: [
          ['Metallic character', 'All are metals; hard (except Zn, Cd, Hg), high melting, good conductors; hcp, ccp or bcc lattices'],
          ['Strong metallic bonding', 'Both ns and (n − 1)d electrons take part; maximum near the middle of the series'],
          ['Radius trend (3d)', 'Decreases Sc → V/Cr, nearly constant to Ni, slight increase at Cu and Zn'],
          ['Reason', 'Rising nuclear charge is largely cancelled by shielding from the added 3d electrons'],
          ['4d vs 5d', 'Nearly equal radii (Zr 160 pm, Hf 159 pm) because of the lanthanoid contraction'],
          ['Density', 'Increases across a series: radius changes little while atomic mass increases']
        ],
        ex: [
          ['Why do transition metals have high melting points while zinc melts at only 420 °C?', 'In transition metals both the 4s and the unpaired 3d electrons take part in metallic bonding, giving many strong bonds between atoms, so a lot of energy is needed to break the lattice. Zinc is 3d¹⁰4s²: its d electrons are all paired and do not join in the bonding, only the two 4s electrons do, so its metallic bonding is weak and its melting point is low.'],
          ['Arrange Ti, Cr, Ni in order of increasing atomic radius and explain the change across the series.', 'Radius falls from Ti to Cr and then stays almost constant, so Ni is about the same as (slightly smaller than) Cr. Approximate radii: Ni 125 pm, Cr 129 pm, Ti 147 pm. Increasing order: <b>Ni ≈ Cr &lt; Ti</b>. Nuclear charge rises by one each step, but the added 3d electron shields the outer electrons, so after the first few elements the size hardly changes.']
        ],
        rules: [['Unpaired d electrons mean strong metallic bonds.', 'That is why melting points peak in the middle (Cr, Mo, W) and drop for Zn, Cd and Hg, which have none.'], ['4d ≈ 5d in size.', 'Never argue that Hf is much larger than Zr: the lanthanoid contraction cancels the expected increase.']],
        hooks: [['Down, flat, up', 'Radius across the 3d series: goes down, stays flat, ticks up at the end.'], ['“Zinc, cadmium, mercury: soft and cool”', 'No unpaired d electrons, weak metallic bonding, low melting points, Hg a liquid.']],
        mist: ['Saying atomic radius decreases steadily across the whole 3d series, as it does across a p-block period.', 'Explaining the high melting points with ionic bonding. They are metals: the bonding is metallic, helped by d electrons.', 'Thinking density decreases across the series. It increases, because size stays almost the same while mass rises.'],
        board: 'One-mark questions on the radius trend or on Zr and Hf; 2-mark questions such as “why do transition metals have high melting points?” or “why is the atomic radius nearly constant from Cr to Cu?”.',
        ask: ['1 mark: which pair has almost identical radii (Zr and Hf)', '2 marks: why is the atomic size of the 3d metals nearly constant from Cr to Cu?', '2 marks: why are Zn, Cd and Hg soft and low melting?']
      },
      {
        id: 'ie', icon: '⚡', name: 'Ionisation enthalpy', sec: '4.3.3',
        idea: '<p>The <b>ionisation enthalpies</b> of the transition elements lie <b>between those of the s-block and p-block elements</b> of the same period. They are higher than those of the s-block metals because the atoms are smaller and have a larger nuclear charge, so the transition metals are less electropositive than the s-block metals.</p><p>Across a series the first ionisation enthalpy <b>increases slowly and irregularly</b>, because the extra nuclear charge is partly shielded by the inner 3d electrons. Some useful irregularities in the 3d series (approximate values, kJ mol⁻¹):</p><ul><li><b>Zn</b> has a high first ionisation enthalpy (about 906): it must lose an electron from a full 4s² that sits outside a full 3d¹⁰.</li><li><b>Cr and Cu</b> have high second ionisation enthalpies: Cr⁺ is 3d⁵ and Cu⁺ is 3d¹⁰, both extra stable, so removing the next electron is hard.</li><li><b>Mn</b> has a high third ionisation enthalpy (about 3248, compared with about 2957 for Fe), because Mn²⁺ is the stable 3d⁵ ion.</li></ul><p><b>Using ionisation enthalpies to compare stability.</b> The total energy needed to form an ion tells us which compounds are thermodynamically more stable. The textbook compares nickel and platinum:</p><ul><li>Ni → Ni²⁺: IE₁ + IE₂ = 737 + 1753 = <b>2490 kJ mol⁻¹</b></li><li>Pt → Pt²⁺: IE₁ + IE₂ = 864 + 1791 = <b>2655 kJ mol⁻¹</b></li></ul><p>Less energy is needed to make Ni²⁺, so <b>nickel(II) compounds are thermodynamically more stable than platinum(II) compounds</b>. For the +4 state the order reverses, as the worked example shows.</p>',
        f: [
          ['Position', 'IE of transition metals lies between that of s-block and p-block elements'],
          ['Trend across a series', 'Increases slowly and irregularly, because 3d electrons shield the outer electrons'],
          ['High IE₁ of Zn', 'Full 3d¹⁰4s²: stable configuration'],
          ['High IE₂ of Cr and Cu', 'The ions Cr⁺ (3d⁵) and Cu⁺ (3d¹⁰) are extra stable'],
          ['Stability from IE', 'The lower the sum of the ionisation enthalpies to reach a state, the more stable compounds in that state are (other factors equal)'],
          ['Ni and Pt, +2 state', 'Ni: 737 + 1753 = 2490; Pt: 864 + 1791 = 2655 kJ mol⁻¹, so Ni(II) is more stable than Pt(II)']
        ],
        ex: [
          ['The first four ionisation enthalpies (kJ mol⁻¹) are Ni: 737, 1753, 3395, 5297 and Pt: 864, 1791, 2800, 4150. Which is more stable, Ni(IV) or Pt(IV)?', 'Energy to form Ni⁴⁺ = 737 + 1753 + 3395 + 5297 = <b>11182 kJ mol⁻¹</b>.<br>Energy to form Pt⁴⁺ = 864 + 1791 + 2800 + 4150 = <b>9605 kJ mol⁻¹</b>.<br>Much less energy is needed for Pt⁴⁺, so <b>platinum(IV) compounds are more stable than nickel(IV) compounds</b>. This is why compounds such as K₂[PtCl₆] are well known, while nickel(IV) compounds are rare.'],
          ['Why is the second ionisation enthalpy of copper unusually high?', 'Cu is 3d¹⁰4s¹. The first electron removed is the 4s electron, leaving Cu⁺ with a completely filled, stable 3d¹⁰ subshell. The second electron must be taken from this stable subshell, which needs much more energy.']
        ],
        rules: [['Compare sums, not single values.', 'For the stability of the +2 state add IE₁ + IE₂; for +4 add the first four. Ni wins at +2, Pt wins at +4.'], ['A jump in IE points to a stable configuration just reached.', 'High IE₂ of Cr and Cu (d⁵, d¹⁰ reached), high IE₃ of Mn (Mn²⁺ is d⁵).']],
        hooks: [['“Ni for two, Pt for four”', 'Nickel is stable as +2, platinum as +4, from the ionisation enthalpy sums.'], ['Stable configuration, big next step', 'Whenever an ion has just reached d⁵ or d¹⁰, the next ionisation is costly.']],
        mist: ['Comparing only IE₁ values to decide the stability of the +2 or +4 state. Use the sum up to that state.', 'Saying the IE of transition metals is lower than that of the s-block metals. It is higher.', 'Forgetting that ionisation enthalpy is only one factor; hydration and lattice enthalpies also matter for stability in solution.'],
        board: 'The Ni and Pt comparison is a favourite 3-mark question (often with the four IE values given). One-mark questions ask about the trend or the high IE of Zn.',
        ask: ['1 mark: the IE of transition elements lies between ...', '3 marks: using IE values, compare the stability of Ni(II) and Pt(II), and of Ni(IV) and Pt(IV)', '2 marks: why is the second IE of Cu high?']
      },
      {
        id: 'ox', icon: '🎚️', name: 'Oxidation states', sec: '4.3.4',
        idea: '<p>Transition elements show <b>variable oxidation states</b> because the (n − 1)d and ns electrons have <b>similar energies</b>, so different numbers of them can be used in bonding. Both kinds of electron count when finding the possible oxidation states.</p><ul><li>The number of oxidation states <b>increases from Sc to Mn</b> and then <b>decreases</b> to Zn. Up to Mn, the highest state equals the total of the 4s and 3d electrons (Sc +3, Ti +4, V +5, Cr +6, Mn +7). After Mn the d electrons are paired and fewer are available, so the highest states fall.</li><li><b>Scandium</b> shows only <b>+3</b> (3d⁰). <b>Zinc</b> shows only <b>+2</b> (3d¹⁰).</li><li><b>Manganese</b> shows the greatest number, <b>+2 to +7</b>.</li><li>Copper is unique in the 3d series in having a stable <b>+1</b> state (Cu⁺, 3d¹⁰), as in Cu₂O and CuCl, although in water Cu²⁺ is more stable (Cu⁺ disproportionates: 2Cu⁺ → Cu²⁺ + Cu).</li><li>The different states of one element usually differ by one unit (Fe²⁺ and Fe³⁺, Cu⁺ and Cu²⁺), unlike p-block elements, whose states usually differ by two (Sn²⁺ and Sn⁴⁺).</li></ul><p><b>Stability depends on configuration.</b> Mn²⁺ (3d⁵) is more stable than Mn⁴⁺ (3d³); Fe³⁺ (3d⁵) is more stable than Fe²⁺ (3d⁶).</p><p><b>Highest states.</b> The highest oxidation states are found in <b>oxides, oxoanions and fluorides</b>, because O and F are small and very electronegative, and oxygen can also form multiple bonds to the metal: Mn₂O₇ and MnO₄⁻ (+7), CrO₃ and Cr₂O₇²⁻ (+6), V₂O₅ (+5), CrF₆ (+6). Low states (0, +1) appear with ligands such as CO, as in Ni(CO)₄ (Ni = 0). In the heavier series the highest states become more stable: Ru and Os reach <b>+8</b> in RuO₄ and OsO₄, while the highest state of iron is +6.</p>',
        fig: FIG_OX, cap: 'Known oxidation states of the 3d metals. Filled orange circles mark the common, stable states. The number rises to a maximum at manganese and then falls.',
        f: [
          ['Why variable', '(n − 1)d and ns energies are close; both sets of electrons can be used'],
          ['Range', 'Sc only +3; Ti +2 to +4; V +2 to +5; Cr +2 to +6; Mn +2 to +7; Fe +2, +3 (higher rare); Co +2, +3; Ni +2; Cu +1, +2; Zn only +2'],
          ['Maximum', 'Mn: +2 to +7 (seven 4s + 3d electrons)'],
          ['Stable configurations', 'Mn²⁺ 3d⁵ more stable than Mn⁴⁺ 3d³; Fe³⁺ 3d⁵ more stable than Fe²⁺ 3d⁶'],
          ['Highest states', 'In oxides, oxoanions and fluorides: MnO₄⁻, Mn₂O₇ (+7), Cr₂O₇²⁻, CrO₃ (+6), V₂O₅ (+5)'],
          ['Heavier series', 'Higher states more stable down a group: OsO₄ and RuO₄ (+8), WO₃ and MoO₃ (+6) stable, while Cr(VI) is a strong oxidant']
        ],
        ex: [
          ['Find the oxidation state of the metal in (i) K₂Cr₂O₇ (ii) KMnO₄ (iii) K₂MnO₄ (iv) [Fe(CN)₆]⁴⁻ (v) CrO₂Cl₂.', '(i) 2(+1) + 2x + 7(−2) = 0 → 2x = 12 → <b>Cr = +6</b>.<br>(ii) +1 + x − 8 = 0 → <b>Mn = +7</b>.<br>(iii) 2 + x − 8 = 0 → <b>Mn = +6</b>.<br>(iv) x + 6(−1) = −4 → <b>Fe = +2</b>.<br>(v) x + 2(−2) + 2(−1) = 0 → <b>Cr = +6</b>.'],
          ['Why is iron more stable in the +3 state than in +2, while the reverse is true for manganese?', 'Fe³⁺ is 3d⁵ (half-filled, extra stable), whereas Fe²⁺ is 3d⁶; so iron prefers +3. For manganese, the half-filled 3d⁵ arrangement belongs to Mn²⁺, while Mn³⁺ is 3d⁴; so manganese prefers +2. In each case the ion with the 3d⁵ configuration is the more stable one.']
        ],
        rules: [['Highest state up to Mn = number of 4s + 3d electrons.', 'Sc +3, Ti +4, V +5, Cr +6, Mn +7. After Mn this rule fails: Fe does not reach +8.'], ['d⁵ and d¹⁰ ions are the stable ones.', 'Mn²⁺, Fe³⁺ (d⁵); Cu⁺, Zn²⁺ (d¹⁰). But hydration can overturn this: Cu²⁺ is more stable than Cu⁺ in water.']],
        hooks: [['“Mn: max seven”', 'Manganese reaches +7, the highest in the 3d series, as in KMnO₄.'], ['Climb to Mn, then come down', 'The number of oxidation states rises from Sc to Mn and falls to Zn.']],
        mist: ['Saying Sc shows +2. Scandium shows only +3.', 'Saying the oxidation states of transition metals differ by two units, as in the p-block. They differ by one.', 'Saying Cu⁺ is the more stable copper ion in water because it is d¹⁰. In water Cu²⁺ is more stable (its hydration enthalpy is much more negative); Cu⁺ disproportionates.'],
        board: 'One-mark: which element shows the most oxidation states, or the oxidation state of a metal in a compound. Two or three marks: “why do transition elements show variable oxidation states?”, “why is Mn²⁺ more stable than Mn³⁺?”, “Fe³⁺ vs Fe²⁺”.',
        ask: ['1 mark: the element of the 3d series with the maximum number of oxidation states', '2 marks: why do transition elements show variable oxidation states?', '3 marks: explain the stability of Mn²⁺ and Fe³⁺ from their configurations'],
        lab: 'magcalc'
      },
      {
        id: 'emf', icon: '🔋', name: 'Standard electrode potentials', sec: '4.3.5',
        idea: '<p>The standard electrode potential E° of a metal measures how easily it forms its ion in water. For M²⁺/M it depends on three energy terms: the enthalpy of atomisation of the metal, the ionisation enthalpies (IE₁ + IE₂) and the hydration enthalpy of M²⁺. A large atomisation enthalpy and large IE make E° more positive; a large (more negative) hydration enthalpy makes it more negative.</p><p><b>M²⁺/M values (V):</b> Ti −1.63, V −1.18, Cr −0.90, Mn −1.18, Fe −0.44, Co −0.28, Ni −0.25, <b>Cu +0.34</b>, Zn −0.76. The general trend is towards less negative values across the series, because ionisation enthalpies increase.</p><ul><li><b>Copper</b> alone has a <b>positive</b> E°. Its high enthalpy of atomisation and high IE₁ + IE₂ are not made up by the hydration enthalpy of Cu²⁺. So copper does not liberate hydrogen from dilute acids, and elemental copper is more stable than Cu²⁺ under standard conditions. Only oxidising acids (nitric acid, hot concentrated sulphuric acid) dissolve it.</li><li><b>Mn, Ni and Zn</b> are more negative than the trend suggests: Mn²⁺ has the stable 3d⁵ configuration, Zn²⁺ the stable 3d¹⁰, and Ni²⁺ has a very negative hydration enthalpy.</li></ul><p><b>M³⁺/M²⁺ values (V), textbook figures:</b> Ti −0.37, V −0.26, Cr −0.41, Mn +1.51, Fe +0.77, Co +1.81.</p><ul><li>The <b>negative values for Ti, V and Cr</b> show that the higher (+3) state is preferred; their M²⁺ ions are reducing. Cr²⁺ is a strong reducing agent (it gives up an electron to become the stable 3d³ Cr³⁺).</li><li>The <b>high positive value for Mn</b> shows that Mn²⁺ (3d⁵) is very stable and Mn³⁺ is a strong oxidising agent.</li><li><b>Co³⁺</b>, with the most positive value, is an even stronger oxidising agent in water; it is stable mainly in complexes.</li><li>Fe³⁺/Fe²⁺ (+0.77) is moderate: Fe³⁺ oxidises I⁻ to I₂, and Fe²⁺ is easily oxidised by air and by acidified dichromate or permanganate.</li></ul>',
        fig: FIG_EMF, cap: 'Standard electrode potentials for M²⁺/M across the 3d series. Copper is positive; manganese, nickel and zinc are more negative than the general trend.',
        f: [
          ['What decides E° (M²⁺/M)', 'Enthalpy of atomisation + (IE₁ + IE₂) − hydration enthalpy of M²⁺'],
          ['Only positive value', 'Cu²⁺/Cu = +0.34 V: Cu does not give H₂ with dilute HCl or H₂SO₄'],
          ['Irregular values', 'Mn and Zn more negative (stable d⁵, d¹⁰ ions); Ni more negative (very negative hydration enthalpy of Ni²⁺)'],
          ['M³⁺/M²⁺ negative', 'Ti, V, Cr: the +3 state is preferred; Cr²⁺ is a strong reducing agent'],
          ['M³⁺/M²⁺ positive', 'Mn³⁺ (+1.51 V) and Co³⁺ (+1.81 V) are strong oxidising agents; Mn²⁺ is very stable'],
          ['Fe³⁺/Fe²⁺', '+0.77 V: Fe³⁺ oxidises I⁻; Fe²⁺ is oxidised by air, Cr₂O₇²⁻ and MnO₄⁻']
        ],
        rx: [
          ['Fe + 2HCl → FeCl₂ + H₂', 'E° (Fe²⁺/Fe) is negative, so iron liberates hydrogen from dilute acid'],
          ['Cu + 2H₂SO₄ (conc.) → CuSO₄ + SO₂ + 2H₂O', 'Copper dissolves only in oxidising acids; heat needed'],
          ['2Fe³⁺ + 2I⁻ → 2Fe²⁺ + I₂', 'Fe³⁺ is a moderate oxidant (E° Fe³⁺/Fe²⁺ = +0.77 V)']
        ],
        ex: [
          ['Why does copper not liberate hydrogen from dilute hydrochloric acid while zinc does?', 'E° (Cu²⁺/Cu) = +0.34 V is positive: copper is a weaker reducing agent than hydrogen (E° = 0) and cannot reduce H⁺ to H₂. E° (Zn²⁺/Zn) = −0.76 V is negative: zinc reduces H⁺, Zn + 2HCl → ZnCl₂ + H₂.'],
          ['Cr²⁺ is reducing and Mn³⁺ is oxidising, though both are d⁴. Explain.', 'Cr²⁺ (3d⁴) → Cr³⁺ (3d³) by losing an electron. Cr³⁺ has a half-filled t₂g set (t₂g³), which is very stable, and E° (Cr³⁺/Cr²⁺) = −0.41 V, so Cr²⁺ readily gives up an electron: a <b>reducing agent</b>.<br>Mn³⁺ (3d⁴) → Mn²⁺ (3d⁵) by gaining an electron, reaching the half-filled d⁵ configuration, and E° (Mn³⁺/Mn²⁺) = +1.51 V, so Mn³⁺ readily accepts an electron: an <b>oxidising agent</b>.']
        ],
        rules: [['Negative E° (M³⁺/M²⁺): M²⁺ is a reducing agent. Large positive: M³⁺ is an oxidising agent.', 'Cr²⁺ reducing (−0.41 V); Mn³⁺ (+1.51 V) and Co³⁺ (+1.81 V) oxidising.'], ['Irregular E° values usually trace back to d⁵, d¹⁰ or hydration.', 'Mn and Zn: stable ions; Ni: hydration enthalpy.']],
        hooks: [['“Copper is positive about acids”', 'Cu²⁺/Cu is the only positive value in the 3d series, so copper ignores dilute acids.'], ['Chromium gives, manganese takes', 'Cr²⁺ gives an electron (reducing); Mn³⁺ takes one (oxidising). Both are heading for a half-filled arrangement.']],
        mist: ['Saying copper is unreactive because it is a noble gas-like d¹⁰ metal. The reason is energetic: high atomisation enthalpy and IE not balanced by hydration enthalpy.', 'Mixing up the two tables: M²⁺/M decides reaction with acids; M³⁺/M²⁺ decides oxidising or reducing behaviour of the ions.', 'Saying Mn³⁺ is stable because it has more charge. It is unstable; Mn²⁺ (3d⁵) is the stable ion.'],
        board: 'Mostly 2-mark “give reasons” questions: why Cu does not liberate H₂, why Cr²⁺ is reducing and Mn³⁺ oxidising, why E° (Mn²⁺/Mn) is more negative than expected.',
        ask: ['1 mark: which 3d metal has a positive E° (M²⁺/M)?', '2 marks: Cr²⁺ is reducing while Mn³⁺ is oxidising. Why?', '2 marks: why does copper not liberate hydrogen from dilute acids?']
      },
      {
        id: 'mag', icon: '🧲', name: 'Magnetic properties and colour of ions', sec: '4.3.6 (magnetic properties), with colour of ions',
        idea: '<p>When a substance is placed in a magnetic field it is either pushed out of the field or pulled into it, depending on its electrons.</p><ul><li><b>Diamagnetic</b>: all electrons are paired. Weakly <b>repelled</b> by a magnetic field. Examples: Sc³⁺, Ti⁴⁺, Zn²⁺, Cu⁺ (d⁰ or d¹⁰).</li><li><b>Paramagnetic</b>: one or more <b>unpaired electrons</b>. <b>Attracted</b> into a magnetic field; the attraction disappears when the field is removed. Most transition metal compounds are paramagnetic.</li><li><b>Ferromagnetic</b>: a strong form of paramagnetism shown by Fe, Co, Ni (and some of their compounds). The unpaired spins of neighbouring atoms line up in domains, so the substance can be permanently magnetised.</li></ul><p>Each unpaired electron is a tiny magnet because of its spin. For the 3d ions the orbital contribution is largely quenched by the surroundings, so the moment comes almost entirely from spin. The <b>spin-only magnetic moment</b> is</p><p style="text-align:center">$\\mu = \\sqrt{n(n+2)}$ BM</p><p>where n is the number of unpaired electrons and BM is the Bohr magneton ($1\\,\\text{BM} = \\frac{eh}{4\\pi m_e} = 9.27\\times10^{-24}\\,\\text{J T}^{-1}$). To use it: write the ion’s d count (4s electrons removed first), fill five d boxes by Hund’s rule (one electron in each before pairing), count the unpaired electrons, substitute. For free ions: n = d count up to d⁵, and n = 10 − d count beyond d⁵. So Mn²⁺ and Fe³⁺ (d⁵, n = 5) have the largest moment, 5.92 BM.</p><p><b>Colour.</b> Most compounds of transition metals are coloured, in the solid and in solution. When ligands (for example water molecules) surround the metal ion, the five d orbitals are split into groups of slightly different energy. An electron can absorb visible light and jump to a higher d orbital: a <b>d-d transition</b>. The colour we see is the <b>complementary colour</b> of the light absorbed. Ti³⁺(aq), 3d¹, absorbs green light (about 500 nm) and looks purple.</p><ul><li>Ions with <b>d⁰</b> (Sc³⁺, Ti⁴⁺) or <b>d¹⁰</b> (Zn²⁺, Cu⁺, Cd²⁺) have no possible d-d transition and are <b>colourless</b>: zinc salts are white, copper(II) salts are blue.</li><li>Hydrated ions: Ti³⁺ purple, V³⁺ green, Cr³⁺ violet, Mn²⁺ pale pink, Fe²⁺ pale green, Fe³⁺ yellow, Co²⁺ pink, Ni²⁺ green, Cu²⁺ blue.</li><li>Intensely coloured MnO₄⁻ (purple) and Cr₂O₇²⁻ (orange) have d⁰ metals: their colour is not d-d but comes from <b>charge transfer</b>, an electron moving from oxygen to the metal when light is absorbed.</li></ul>',
        fig: FIG_MAG, cap: 'Spin-only magnetic moment for 0 to 5 unpaired electrons, with free 3d ions that have each number.',
        figs: [{ svg: FIG_COL, cap: 'Colours of some hydrated 3d ions. d⁰ and d¹⁰ ions are colourless.' }, { svg: FIG_DD, cap: 'In water the d orbitals of Ti³⁺ split into a lower t₂g set and a higher e_g set. Absorbing visible light promotes the single d electron: the solution shows the complementary colour, purple.' }],
        f: [
          ['Diamagnetic', 'All electrons paired; repelled by a magnetic field (d⁰, d¹⁰: Sc³⁺, Ti⁴⁺, Zn²⁺, Cu⁺)'],
          ['Paramagnetic', 'Unpaired electrons; attracted into a magnetic field'],
          ['Ferromagnetic', 'Fe, Co, Ni: spins aligned in domains; can be permanently magnetised'],
          ['Spin-only formula', '$\\mu = \\sqrt{n(n+2)}$ BM, n = number of unpaired electrons'],
          ['Values', 'n = 1: 1.73; n = 2: 2.83; n = 3: 3.87; n = 4: 4.90; n = 5: 5.92 BM'],
          ['Bohr magneton', '$1\\,\\text{BM} = \\frac{eh}{4\\pi m_e} = 9.27\\times10^{-24}\\,\\text{J T}^{-1}$'],
          ['Colour', 'From d-d transitions; observed colour is complementary to the absorbed light; d⁰ and d¹⁰ ions are colourless']
        ],
        der: [
          {
            kind: 'Derivation', h: 'Obtain the spin-only formula $\\mu = \\sqrt{n(n+2)}$ BM',
            steps: [
              'For an ion whose orbital contribution is quenched, the magnetic moment comes from the total spin quantum number S: $\\mu_s = g\\sqrt{S(S+1)}$ BM, where g is the gyromagnetic ratio.',
              'For a free electron $g = 2.0023$, taken as 2.',
              'Each unpaired electron has spin $s = \\frac{1}{2}$, so for n unpaired electrons $S = \\frac{n}{2}$.',
              'Substitute: $\\mu_s = 2\\sqrt{\\frac{n}{2}\\left(\\frac{n}{2}+1\\right)} = 2\\sqrt{\\frac{n(n+2)}{4}}$.',
              'Take the 4 out of the root as 2 and cancel: $\\mu_s = \\sqrt{n(n+2)}$ BM.'
            ],
            res: '$\\mu = \\sqrt{n(n+2)}$ BM; for example n = 3 gives $\\sqrt{15} = 3.87$ BM'
          }
        ],
        ex: [
          ['Calculate the spin-only magnetic moment of Fe²⁺ (Z = 26).', 'Fe: [Ar]3d⁶4s². Fe²⁺: remove the two 4s electrons: <b>[Ar]3d⁶</b>.<br>3d boxes: ↑↓ | ↑ | ↑ | ↑ | ↑, so <b>n = 4</b>.<br>$\\mu = \\sqrt{4(4+2)} = \\sqrt{24} = $ <b>4.90 BM</b>.'],
          ['An ion of the 3d series has a spin-only moment of 3.87 BM. How many unpaired electrons does it have? Name two such ions.', '$\\sqrt{n(n+2)} = 3.87$, so $n(n+2) = 15$, which gives <b>n = 3</b>.<br>Ions with three unpaired 3d electrons: Cr³⁺ (3d³), V²⁺ (3d³), Co²⁺ (3d⁷: ↑↓ ↑↓ ↑ ↑ ↑).'],
          ['Explain why Cu²⁺ salts are coloured and paramagnetic while Zn²⁺ salts are white and diamagnetic.', 'Cu²⁺ is 3d⁹: one unpaired electron, so it is paramagnetic ($\\mu = \\sqrt{3} = 1.73$ BM), and a d-d transition is possible, so it absorbs red-orange light and looks blue.<br>Zn²⁺ is 3d¹⁰: all electrons paired, so diamagnetic, and with a full d subshell no d-d transition is possible, so no visible light is absorbed and the salts are white.']
        ],
        rules: [['Unpaired electrons = d count up to 5, then 10 minus d count.', 'For free (gaseous) ions: d³ and d⁷ both give 3; d⁴ and d⁶ both give 4.'], ['d⁰ and d¹⁰: colourless and diamagnetic.', 'Except intense charge-transfer colours like MnO₄⁻ and Cr₂O₇²⁻, which are d⁰ but strongly coloured.']],
        hooks: [['Square root of 3, 8, 15, 24, 35', 'n(n + 2) for n = 1 to 5. Their roots: 1.73, 2.83, 3.87, 4.90, 5.92.'], ['“Para pulls, dia pushes”', 'Paramagnetic is pulled into a field; diamagnetic is pushed out.']],
        mist: ['Counting the d electrons of the atom instead of the ion (using 3d⁶4s² for Fe³⁺). Remove electrons first, 4s before 3d.', 'Using $\\sqrt{n(n+1)}$ or $n(n+2)$ without the root.', 'Saying the colour seen is the colour absorbed. The colour seen is the complementary colour.', 'Saying KMnO₄ is coloured because of d-d transitions. Mn(VII) is d⁰: the colour is due to charge transfer.'],
        board: 'Calculating μ for one or two ions is a regular 2 or 3-mark question, and a part of 5-mark answers on the general properties. One-mark questions ask which ion has the highest moment or which ion is colourless.',
        ask: ['1 mark: which ion has the highest magnetic moment (Mn²⁺)?', '2 marks: calculate the magnetic moment of Cu²⁺ and Fe³⁺', '3 marks: why are transition metal ions coloured? Why are Zn²⁺ salts white?'],
        lab: 'magsort'
      },
      {
        id: 'cat', icon: '⚙️', name: 'Catalytic property, alloys, interstitial compounds and complexes', sec: '4.3.7, 4.3.8, 4.3.9 and 4.3.10',
        idea: '<p><b>Catalytic property (4.3.7).</b> Many transition metals and their compounds are good catalysts, for two reasons:</p><ul><li>they have <b>energetically available d orbitals</b> that can accept electrons from reactant molecules or donate electrons to them, forming weak bonds with the reactants on their surface (adsorption). This raises the concentration of reactants at the surface and weakens their bonds, lowering the activation energy;</li><li>they show <b>variable oxidation states</b>, so they can form unstable intermediate compounds and be regenerated, giving a new path of lower activation energy.</li></ul><p>In the contact process V₂O₅ oxidises SO₂ and is itself reduced to VO₂, which air then reoxidises to V₂O₅. In the reaction between iodide and peroxodisulphate, Fe³⁺ oxidises I⁻ and the Fe²⁺ formed is oxidised back by S₂O₈²⁻.</p><p><b>Alloy formation (4.3.8).</b> An alloy is a homogeneous solid solution of two or more metals (or a metal and a non-metal). Transition metals form alloys easily with each other because their atomic radii are similar. <b>Hume-Rothery rule</b>: a substitutional solid solution forms when the atomic radii of the solute and solvent differ by <b>less than 15%</b>, and the metals have the same crystal structure and similar valence and electronegativity. Examples: ferrous alloys (stainless steel: Fe with Cr and Ni; chrome steel), gold–copper alloys (jewellery gold), brass (Cu + Zn), bronze (Cu + Sn), nichrome (Ni + Cr, heating coils).</p><p><b>Interstitial compounds (4.3.9).</b> Small atoms such as <b>H, C, N and B</b> fit into the holes (interstices) of the metal lattice, giving compounds like <b>TiC, Mn₄N, Fe₃H, ZrH₁.₉₂</b>. They are usually non-stoichiometric. Properties: hard (some carbides are as hard as diamond), very high melting points, conduct heat and electricity like the parent metal, chemically inert; the hydrides can be used as powerful reducing agents.</p><p><b>Formation of complexes (4.3.10).</b> Transition metal ions are <b>small, highly charged</b> and have <b>vacant low-energy d orbitals</b> that accept lone pairs from ligands, so they form many complexes: [Fe(CN)₆]⁴⁻, [Co(NH₃)₆]³⁺, [Cu(NH₃)₄]²⁺, Ni(CO)₄. Unit 5 studies these in detail.</p>',
        fig: FIG_INT, cap: 'In an interstitial compound small atoms (orange) sit in the holes between the metal atoms (blue).',
        f: [
          ['Why catalysts', 'Available d orbitals (adsorb reactants, form weak bonds) and variable oxidation states (unstable intermediates)'],
          ['Examples', 'V₂O₅ (contact process), Fe with Mo promoter (Haber process), finely divided Ni (hydrogenation of oils), Pt (oxidation of NH₃), TiCl₄ + Al(C₂H₅)₃ (Ziegler–Natta, polythene), MnO₂ (decomposition of KClO₃)'],
          ['Hume-Rothery rule', 'Substitutional alloy if atomic radii of the metals differ by less than 15%'],
          ['Common alloys', 'Stainless steel (Fe, Cr, Ni), brass (Cu, Zn), bronze (Cu, Sn), nichrome (Ni, Cr), gold–copper'],
          ['Interstitial compounds', 'H, C, N, B in lattice holes: TiC, Mn₄N, Fe₃H, ZrH₁.₉₂; hard, high melting, conducting, inert, non-stoichiometric'],
          ['Complex formation', 'Small, highly charged ions with vacant d orbitals: [Fe(CN)₆]⁴⁻, [Co(NH₃)₆]³⁺']
        ],
        rx: [
          ['2SO₂ + O₂ ⇌ 2SO₃', 'V₂O₅ catalyst, about 450 °C (contact process)'],
          ['V₂O₅ + SO₂ → 2VO₂ + SO₃;  4VO₂ + O₂ → 2V₂O₅', 'How V₂O₅ works: reduced by SO₂, reoxidised by air (variable oxidation state)'],
          ['N₂ + 3H₂ ⇌ 2NH₃', 'Finely divided iron with molybdenum as promoter, about 450 °C and 200 atm (Haber process)'],
          ['CH₂=CH₂ + H₂ → CH₃–CH₃', 'Finely divided nickel, heat (hydrogenation; also used to harden vegetable oils)'],
          ['2KClO₃ → 2KCl + 3O₂', 'MnO₂ catalyst, heat'],
          ['S₂O₈²⁻ + 2I⁻ → 2SO₄²⁻ + I₂', 'Catalysed by Fe³⁺: 2Fe³⁺ + 2I⁻ → 2Fe²⁺ + I₂, then 2Fe²⁺ + S₂O₈²⁻ → 2Fe³⁺ + 2SO₄²⁻']
        ],
        ex: [
          ['Explain with an example how variable oxidation states help a transition metal compound act as a catalyst.', 'In the contact process V₂O₅ (V = +5) oxidises SO₂ to SO₃ and is reduced to VO₂ (V = +4): V₂O₅ + SO₂ → 2VO₂ + SO₃. Oxygen then oxidises VO₂ back: 4VO₂ + O₂ → 2V₂O₅. The catalyst is regenerated, and the reaction follows this lower-energy path instead of the slow direct reaction 2SO₂ + O₂ → 2SO₃.'],
          ['The atomic radii of Cu and Zn are about 128 pm and 137 pm. Use the Hume-Rothery rule to say whether they can form a substitutional alloy.', 'Difference = 137 − 128 = 9 pm. As a percentage of the solvent (Cu) radius: 9 / 128 × 100 = <b>7.0%</b>, which is less than 15%. So copper and zinc can form a substitutional alloy: this is <b>brass</b>.']
        ],
        rules: [['Catalyst = d orbitals + variable valency.', 'Write both reasons in any “why are transition metals good catalysts” answer, with one example each.'], ['Interstitial compounds keep the metal’s character.', 'They still conduct and look metallic, but are harder and less ductile; they are neither typically ionic nor covalent.']],
        hooks: [['“Variety and vacancy”', 'Variable oxidation states and vacant d orbitals explain both catalysis and complex formation.'], ['Hume-Rothery: within 15', 'Atomic radii within 15% of each other can mix in an alloy.']],
        mist: ['Calling interstitial compounds ionic or stoichiometric. They are generally non-stoichiometric and keep metallic conductivity.', 'Writing the Hume-Rothery limit as 50% or 5%. It is 15%.', 'Giving iron as the catalyst of the contact process. It is V₂O₅; iron is for the Haber process.'],
        board: 'Two or three-mark “give reasons” questions: why transition metals are good catalysts, why they form alloys, what interstitial compounds are and their properties. One-mark questions on V₂O₅ or the Hume-Rothery rule.',
        ask: ['1 mark: catalyst in the contact process', '2 marks: what are interstitial compounds? Give two examples', '3 marks: why do transition metals act as catalysts? Give two examples', '2 marks: state the Hume-Rothery rule for alloys']
      },
      {
        id: 'dichrom', icon: '🟧', name: 'Oxides, oxoanions and potassium dichromate', sec: '4.4 (oxides and oxoanions of metals; potassium dichromate)',
        idea: '<p><b>Oxides and oxoanions.</b> Transition metals form oxides of the types MO, M₂O₃, MO₂, M₂O₅, MO₃ and M₂O₇. As the oxidation state of the metal rises, the oxide changes from <b>basic</b> through <b>amphoteric</b> to <b>acidic</b>: MnO (+2) is basic, MnO₂ (+4) amphoteric, Mn₂O₇ (+7) acidic; CrO (+2) basic, Cr₂O₃ (+3) amphoteric, CrO₃ (+6) acidic. The acidic oxides give oxoanions: Mn₂O₇ gives permanganic acid (HMnO₄) and the permanganate ion MnO₄⁻; CrO₃ gives chromic and dichromic acids and the chromate CrO₄²⁻ and dichromate Cr₂O₇²⁻ ions.</p><p><b>Potassium dichromate, K₂Cr₂O₇.</b> It is made from <b>chromite ore, FeCr₂O₄</b> (FeO·Cr₂O₃), in three chemical steps: roasting with sodium carbonate in air to sodium chromate, acidifying to sodium dichromate, and converting with potassium chloride (the step-by-step box below).</p><p><b>Physical properties:</b> <b>orange red crystals</b>, melting point 671 K; moderately soluble in cold water and freely soluble in hot water. Unlike sodium dichromate it is not deliquescent, so it can be weighed accurately and is used as a primary standard in volumetric analysis.</p><p><b>Chromate and dichromate.</b> Both contain Cr in the +6 state. In <b>alkaline</b> solution the yellow <b>chromate</b> ion predominates; in <b>acidic</b> solution the orange <b>dichromate</b> ion predominates: 2CrO₄²⁻ + 2H⁺ ⇌ Cr₂O₇²⁻ + H₂O. The chromate ion is <b>tetrahedral</b>. The dichromate ion is <b>two tetrahedra sharing one corner oxygen</b>: Cr–O–Cr angle about 126°, bridging Cr–O bonds about 179 pm and the six terminal Cr–O bonds about 163 pm.</p><p><b>Oxidising action.</b> In acid solution dichromate is a strong oxidising agent: <b>Cr₂O₇²⁻ + 14H⁺ + 6e⁻ → 2Cr³⁺ + 7H₂O</b> (E° = +1.33 V). The colour changes from <b>orange to green</b> (Cr³⁺). It oxidises Fe²⁺ to Fe³⁺, I⁻ to I₂, S²⁻ to S, SO₂ to SO₄²⁻, Sn²⁺ to Sn⁴⁺ and ethanol to acetic acid.</p><p><b>Chromyl chloride test</b> for chloride ions: a chloride heated with solid K₂Cr₂O₇ and concentrated H₂SO₄ gives orange red vapours of chromyl chloride, CrO₂Cl₂. Passed into NaOH they give yellow sodium chromate, which gives a yellow precipitate of lead chromate with lead acetate. Bromides and iodides do not give this test.</p><p><b>Uses:</b> oxidising agent in the laboratory and industry; volumetric estimation of ferrous salts and iodides; chrome tanning of leather; dyeing and printing (as a mordant).</p>',
        fig: FIG_CR, cap: 'Chromate is a tetrahedral ion. Dichromate is two CrO₄ tetrahedra sharing one oxygen; the Cr–O–Cr angle is about 126°. Charges are shown on one resonance form.',
        figs: [{ svg: FIG_K2CR, cap: 'Flow chart for the manufacture of potassium dichromate from chromite ore.' }],
        f: [
          ['Ore', 'Chromite, FeCr₂O₄ (FeO·Cr₂O₃)'],
          ['Oxides with rising oxidation state', 'Basic (MnO, CrO) → amphoteric (MnO₂, Cr₂O₃) → acidic (Mn₂O₇, CrO₃)'],
          ['K₂Cr₂O₇', 'Orange red crystals, m.p. 671 K; Cr in +6 (3d⁰); primary standard'],
          ['pH equilibrium', '2CrO₄²⁻ (yellow) + 2H⁺ ⇌ Cr₂O₇²⁻ (orange) + H₂O; alkali reverses it'],
          ['Structures', 'CrO₄²⁻ tetrahedral; Cr₂O₇²⁻ two tetrahedra sharing a corner O, Cr–O–Cr ≈ 126°'],
          ['Half-reaction in acid', 'Cr₂O₇²⁻ + 14H⁺ + 6e⁻ → 2Cr³⁺ + 7H₂O; orange → green; E° = +1.33 V'],
          ['Chromyl chloride', 'CrO₂Cl₂, orange red vapour; test for Cl⁻']
        ],
        rx: [
          ['4FeCr₂O₄ + 8Na₂CO₃ + 7O₂ → 8Na₂CrO₄ + 2Fe₂O₃ + 8CO₂', 'Roasting chromite with soda ash (and lime) in air, 900 to 1000 °C'],
          ['2Na₂CrO₄ + H₂SO₄ → Na₂Cr₂O₇ + Na₂SO₄ + H₂O', 'Acidification with concentrated sulphuric acid'],
          ['Na₂Cr₂O₇ + 2KCl → K₂Cr₂O₇ + 2NaCl', 'Double decomposition; K₂Cr₂O₇ crystallises on cooling'],
          ['2CrO₄²⁻ + 2H⁺ ⇌ Cr₂O₇²⁻ + H₂O', 'Yellow chromate in alkali, orange dichromate in acid'],
          ['K₂Cr₂O₇ + 2KOH → 2K₂CrO₄ + H₂O', 'Alkali converts dichromate to chromate'],
          ['4K₂Cr₂O₇ → 4K₂CrO₄ + 2Cr₂O₃ + 3O₂', 'Strong heating'],
          ['Cr₂O₇²⁻ + 6Fe²⁺ + 14H⁺ → 2Cr³⁺ + 6Fe³⁺ + 7H₂O', 'Acidified dichromate oxidises ferrous ion (estimation of iron)'],
          ['Cr₂O₇²⁻ + 6I⁻ + 14H⁺ → 2Cr³⁺ + 3I₂ + 7H₂O', 'Iodide to iodine'],
          ['Cr₂O₇²⁻ + 3S²⁻ + 14H⁺ → 2Cr³⁺ + 3S + 7H₂O', 'Sulphide to sulphur'],
          ['Cr₂O₇²⁻ + 3SO₂ + 2H⁺ → 2Cr³⁺ + 3SO₄²⁻ + H₂O', 'Sulphur dioxide to sulphate (green colour: test for SO₂)'],
          ['Cr₂O₇²⁻ + 3Sn²⁺ + 14H⁺ → 2Cr³⁺ + 3Sn⁴⁺ + 7H₂O', 'Stannous to stannic'],
          ['2K₂Cr₂O₇ + 8H₂SO₄ + 3CH₃CH₂OH → 2K₂SO₄ + 2Cr₂(SO₄)₃ + 3CH₃COOH + 11H₂O', 'Ethanol oxidised to acetic acid'],
          ['K₂Cr₂O₇ + 4NaCl + 6H₂SO₄ → 2CrO₂Cl₂ + 2KHSO₄ + 4NaHSO₄ + 3H₂O', 'Chromyl chloride test: orange red vapours, heat'],
          ['CrO₂Cl₂ + 4NaOH → Na₂CrO₄ + 2NaCl + 2H₂O;  Na₂CrO₄ + (CH₃COO)₂Pb → PbCrO₄ + 2CH₃COONa', 'Vapours in NaOH give yellow chromate; lead acetate gives a yellow precipitate of PbCrO₄']
        ],
        der: [
          {
            kind: 'Preparation', h: 'Preparation of potassium dichromate from chromite ore', fig: FIG_K2CR,
            steps: [
              '<b>Concentration.</b> Chromite ore, FeCr₂O₄, is powdered and concentrated by gravity separation.',
              '<b>Roasting to sodium chromate.</b> The concentrated ore is mixed with sodium carbonate and quick lime and roasted in a reverberatory furnace in a free supply of air at 900 to 1000 °C: 4FeCr₂O₄ + 8Na₂CO₃ + 7O₂ → 8Na₂CrO₄ + 2Fe₂O₃ + 8CO₂. Lime keeps the mass porous so that air can reach all of it and prevents it from fusing.',
              '<b>Leaching.</b> The roasted mass is extracted with water. Sodium chromate dissolves; insoluble ferric oxide is filtered off.',
              '<b>Conversion to sodium dichromate.</b> The yellow sodium chromate solution is acidified with concentrated sulphuric acid: 2Na₂CrO₄ + H₂SO₄ → Na₂Cr₂O₇ + Na₂SO₄ + H₂O. On concentrating, the less soluble sodium sulphate crystallises and is removed.',
              '<b>Conversion to potassium dichromate.</b> The hot concentrated sodium dichromate solution is treated with potassium chloride: Na₂Cr₂O₇ + 2KCl → K₂Cr₂O₇ + 2NaCl. Potassium dichromate is much less soluble than sodium dichromate in cold water, so on cooling it separates as orange red crystals, which are filtered off and recrystallised.'
            ],
            res: 'Chromite → (Na₂CO₃, air, 900 to 1000 °C) Na₂CrO₄ → (H₂SO₄) Na₂Cr₂O₇ → (KCl) K₂Cr₂O₇'
          },
          {
            h: 'Chromyl chloride test for a chloride',
            steps: [
              'Heat the salt (say NaCl) with solid potassium dichromate and concentrated sulphuric acid in a dry test tube.',
              'Orange red vapours of chromyl chloride are given off: K₂Cr₂O₇ + 4NaCl + 6H₂SO₄ → 2CrO₂Cl₂ + 2KHSO₄ + 4NaHSO₄ + 3H₂O.',
              'Pass the vapours into sodium hydroxide solution: a yellow solution of sodium chromate forms. CrO₂Cl₂ + 4NaOH → Na₂CrO₄ + 2NaCl + 2H₂O.',
              'Acidify with acetic acid and add lead acetate: a yellow precipitate of lead chromate confirms chloride. Na₂CrO₄ + (CH₃COO)₂Pb → PbCrO₄ + 2CH₃COONa.'
            ],
            res: 'Orange red vapours of CrO₂Cl₂, then yellow PbCrO₄: chloride present (bromide and iodide do not give this test)'
          }
        ],
        ex: [
          ['What happens when potassium dichromate solution is (i) made alkaline (ii) acidified again? Write the equations.', '(i) Orange dichromate turns to yellow chromate: Cr₂O₇²⁻ + 2OH⁻ → 2CrO₄²⁻ + H₂O.<br>(ii) Acid restores the orange colour: 2CrO₄²⁻ + 2H⁺ → Cr₂O₇²⁻ + H₂O. Chromium stays +6 throughout: this is an acid–base change, not a redox change.'],
          ['How many moles of acidified K₂Cr₂O₇ are needed to oxidise 1.2 mol of FeSO₄?', 'From Cr₂O₇²⁻ + 6Fe²⁺ + 14H⁺ → 2Cr³⁺ + 6Fe³⁺ + 7H₂O, 1 mol dichromate oxidises 6 mol Fe²⁺.<br>Moles of K₂Cr₂O₇ = 1.2 / 6 = <b>0.2 mol</b>. (Each Cr gains 3 electrons, so one dichromate takes 6 electrons, and each Fe²⁺ gives one.)']
        ],
        rules: [['Acid: orange dichromate; alkali: yellow chromate. Oxidation state of Cr stays +6.', 'This interconversion is not a redox reaction.'], ['Dichromate takes 6 electrons, ends as green Cr³⁺.', 'So the mole ratio is 1 : 6 with Fe²⁺, 1 : 3 with Sn²⁺, S²⁻ and SO₂.']],
        hooks: [['“Orange to green means dichromate has been seen”', 'Acidified dichromate turns green (Cr³⁺) when it oxidises something; used to detect SO₂ and alcohol.'], ['Chromite → chromate → dichromate', 'Roast with soda, acidify with H₂SO₄, swap Na for K with KCl.']],
        mist: ['Writing the roasting equation with the wrong coefficients. Learn it as 4, 8, 7 → 8, 2, 8.', 'Saying the chromate to dichromate change is oxidation. Both are Cr(VI).', 'Drawing dichromate as a Cr–Cr bonded ion. The two Cr atoms are joined through a shared oxygen.', 'Writing 7H⁺ in the dichromate half-reaction. It is 14H⁺ and 7H₂O.'],
        board: 'The preparation of K₂Cr₂O₇ from chromite with equations is a classic 5-mark answer (often with two or three oxidising reactions). The chromyl chloride test, the structures of chromate and dichromate, and the effect of pH appear as 2 and 3-mark questions.',
        ask: ['1 mark: the colour of chromyl chloride vapours', '2 marks: what is the effect of pH on dichromate solution?', '3 marks: draw the structures of chromate and dichromate ions', '5 marks: how is K₂Cr₂O₇ prepared from chromite ore? Give its action on KI and FeSO₄ in acid'],
        lab: 'redoxbal'
      },
      {
        id: 'perm', icon: '🟪', name: 'Potassium permanganate', sec: '4.4 (potassium permanganate)',
        idea: '<p><b>Preparation.</b> Potassium permanganate is made from the ore <b>pyrolusite, MnO₂</b>. The ore is fused with potassium hydroxide in the presence of air (or an oxidising agent such as KNO₃ or KClO₃) to give green <b>potassium manganate, K₂MnO₄</b>. The manganate is then oxidised to permanganate, chemically (by ozone or chlorine) or electrolytically (at the anode).</p><p><b>Physical properties:</b> <b>dark purple</b> (nearly black) crystals with a metallic lustre, melting point 513 K (it decomposes). It is sparingly soluble in cold water and fairly soluble in hot water, giving a deep purple solution.</p><p><b>Structures.</b> Both ions are <b>tetrahedral</b>. In the <b>permanganate ion</b>, MnO₄⁻, Mn is in the +7 state (3d⁰), described in the textbook as d³s hybridised, with π bonding between the d orbitals of Mn and p orbitals of oxygen. MnO₄⁻ is purple and <b>diamagnetic</b>. In the <b>manganate ion</b>, MnO₄²⁻, Mn is +6 (3d¹), with one unpaired electron: green and <b>paramagnetic</b>.</p><p><b>Chemical properties.</b></p><ul><li><b>Action of heat:</b> at 513 K it gives potassium manganate, manganese dioxide and oxygen: 2KMnO₄ → K₂MnO₄ + MnO₂ + O₂.</li><li><b>Action of cold concentrated H₂SO₄:</b> gives manganese heptoxide, Mn₂O₇, an unstable oily liquid that decomposes explosively to MnO₂ and O₂.</li><li><b>Oxidising property</b>, which depends on the medium:<ul><li>acid: MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O (E° = +1.51 V); purple to colourless; five electrons per Mn;</li><li>neutral or faintly alkaline: MnO₄⁻ + 2H₂O + 3e⁻ → MnO₂ + 4OH⁻; a brown precipitate of MnO₂; three electrons;</li><li>strongly alkaline: first MnO₄⁻ + e⁻ → MnO₄²⁻ (green), which is then reduced further to MnO₂.</li></ul></li></ul><p>In acid it oxidises Fe²⁺, I⁻, oxalate, S²⁻, NO₂⁻, SO₃²⁻ and ethanol. Hydrochloric acid is not used to acidify it, because KMnO₄ oxidises Cl⁻ to Cl₂; dilute sulphuric acid is used. In titrations KMnO₄ is its <b>own indicator</b>: the first excess drop gives a permanent pale pink colour. With oxalic acid the reaction is slow at first and is done at about 60 °C; the Mn²⁺ formed speeds it up (autocatalysis).</p><p><b>Baeyer’s reagent</b>: cold, dilute, alkaline KMnO₄. It oxidises alkenes to diols (glycols), and its purple colour disappears with a brown precipitate of MnO₂: a test for unsaturation.</p><p><b>Uses:</b> oxidising agent in the laboratory and industry; volumetric analysis (estimation of Fe²⁺, oxalates, H₂O₂); Baeyer’s reagent; disinfectant and germicide (dilute pink solution for washing vegetables and wounds); water treatment.</p>',
        fig: FIG_MN, cap: 'The manganate (green, Mn +6) and permanganate (purple, Mn +7) ions are both tetrahedral. Only manganate has an unpaired electron.',
        figs: [{ svg: FIG_KMN, cap: 'Flow chart for the manufacture of potassium permanganate from pyrolusite.' }],
        f: [
          ['Ore', 'Pyrolusite, MnO₂'],
          ['KMnO₄', 'Dark purple crystals, m.p. 513 K; Mn +7, 3d⁰, diamagnetic; tetrahedral MnO₄⁻'],
          ['K₂MnO₄', 'Green; Mn +6, 3d¹, paramagnetic; stable only in alkali'],
          ['Acid medium', 'MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O; E° = +1.51 V; purple to colourless'],
          ['Neutral or faintly alkaline', 'MnO₄⁻ + 2H₂O + 3e⁻ → MnO₂ + 4OH⁻; brown precipitate'],
          ['Equivalent mass of KMnO₄ (M = 158)', 'Acid: 158/5 = 31.6; neutral: 158/3 = 52.7'],
          ['Baeyer’s reagent', 'Cold dilute alkaline KMnO₄; alkenes → diols; test for unsaturation']
        ],
        rx: [
          ['2MnO₂ + 4KOH + O₂ → 2K₂MnO₄ + 2H₂O', 'Fusion of pyrolusite with KOH in air'],
          ['3MnO₂ + 6KOH + KClO₃ → 3K₂MnO₄ + KCl + 3H₂O', 'Fusion with an oxidising agent (KClO₃) instead of air'],
          ['2MnO₄²⁻ + Cl₂ → 2MnO₄⁻ + 2Cl⁻', 'Chemical oxidation of manganate by chlorine'],
          ['2MnO₄²⁻ + O₃ + H₂O → 2MnO₄⁻ + 2OH⁻ + O₂', 'Chemical oxidation of manganate by ozone'],
          ['Anode: 2MnO₄²⁻ → 2MnO₄⁻ + 2e⁻;  cathode: 2H⁺ + 2e⁻ → H₂', 'Electrolytic oxidation (in the alkaline cell the hydrogen comes from water)'],
          ['3MnO₄²⁻ + 4H⁺ → 2MnO₄⁻ + MnO₂ + 2H₂O', 'Manganate disproportionates in neutral or acid solution'],
          ['2KMnO₄ → K₂MnO₄ + MnO₂ + O₂', 'Action of heat, 513 K'],
          ['2KMnO₄ + 2H₂SO₄ → Mn₂O₇ + 2KHSO₄ + H₂O;  2Mn₂O₇ → 4MnO₂ + 3O₂', 'Cold concentrated H₂SO₄; Mn₂O₇ decomposes explosively'],
          ['2MnO₄⁻ + 10Fe²⁺ + 16H⁺ → 2Mn²⁺ + 10Fe³⁺ + 8H₂O', 'Acid medium: ferrous to ferric'],
          ['2MnO₄⁻ + 5C₂O₄²⁻ + 16H⁺ → 2Mn²⁺ + 10CO₂ + 8H₂O', 'Acid medium: oxalate to CO₂, warm (about 60 °C)'],
          ['2MnO₄⁻ + 10I⁻ + 16H⁺ → 2Mn²⁺ + 5I₂ + 8H₂O', 'Acid medium: iodide to iodine'],
          ['2MnO₄⁻ + 5NO₂⁻ + 6H⁺ → 2Mn²⁺ + 5NO₃⁻ + 3H₂O', 'Acid medium: nitrite to nitrate'],
          ['2MnO₄⁻ + 5SO₃²⁻ + 6H⁺ → 2Mn²⁺ + 5SO₄²⁻ + 3H₂O', 'Acid medium: sulphite to sulphate'],
          ['2KMnO₄ + 3H₂SO₄ + 5CH₃CH₂OH → K₂SO₄ + 2MnSO₄ + 5CH₃CHO + 8H₂O', 'Acid medium: ethanol to acetaldehyde'],
          ['2MnO₄⁻ + 3H₂S → 2MnO₂ + 3S + 2OH⁻ + 2H₂O', 'Neutral medium: hydrogen sulphide to sulphur'],
          ['8MnO₄⁻ + 3S₂O₃²⁻ + H₂O → 8MnO₂ + 6SO₄²⁻ + 2OH⁻', 'Neutral medium: thiosulphate to sulphate'],
          ['2MnO₄⁻ + I⁻ + H₂O → 2MnO₂ + IO₃⁻ + 2OH⁻', 'Neutral or faintly alkaline medium: iodide to iodate'],
          ['3CH₂=CH₂ + 2KMnO₄ + 4H₂O → 3HOCH₂CH₂OH + 2MnO₂ + 2KOH', 'Baeyer’s reagent (cold, dilute, alkaline): ethene to ethane-1,2-diol']
        ],
        der: [
          {
            kind: 'Preparation', h: 'Preparation of potassium permanganate from pyrolusite', fig: FIG_KMN,
            steps: [
              '<b>Fusion.</b> Finely powdered pyrolusite, MnO₂, is fused with potassium hydroxide in the presence of air (or with an oxidising agent such as KNO₃ or KClO₃). A green mass of potassium manganate forms: 2MnO₂ + 4KOH + O₂ → 2K₂MnO₄ + 2H₂O.',
              '<b>Extraction.</b> The green mass is extracted with water, giving a green solution of K₂MnO₄ (stable in the alkaline solution).',
              '<b>Chemical oxidation.</b> The manganate is oxidised to permanganate by ozone or chlorine: 2MnO₄²⁻ + O₃ + H₂O → 2MnO₄⁻ + 2OH⁻ + O₂, or 2MnO₄²⁻ + Cl₂ → 2MnO₄⁻ + 2Cl⁻.',
              '<b>Or electrolytic oxidation.</b> The alkaline manganate solution is electrolysed. At the anode manganate is oxidised to permanganate: 2MnO₄²⁻ → 2MnO₄⁻ + 2e⁻. At the cathode hydrogen is liberated: 2H⁺ + 2e⁻ → H₂ (in the alkaline solution, 2H₂O + 2e⁻ → H₂ + 2OH⁻).',
              '<b>Crystallisation.</b> The purple solution is filtered (to remove any MnO₂) and evaporated; dark purple crystals of KMnO₄ separate on cooling.'
            ],
            res: 'MnO₂ → (KOH, air, fuse) K₂MnO₄ (green) → (O₃, Cl₂ or anodic oxidation) KMnO₄ (purple)'
          }
        ],
        ex: [
          ['Why is KMnO₄ not acidified with HCl in titrations?', 'Acidified KMnO₄ is a stronger oxidising agent (E° = +1.51 V) than chlorine (E° Cl₂/Cl⁻ = +1.36 V), so it oxidises the chloride ions of HCl to Cl₂: 2MnO₄⁻ + 10Cl⁻ + 16H⁺ → 2Mn²⁺ + 5Cl₂ + 8H₂O. Part of the KMnO₄ would be used up by the acid, giving a wrong titre. Dilute H₂SO₄, which it cannot oxidise, is used instead.'],
          ['Write the oxidation state of Mn and the magnetic nature of KMnO₄ and K₂MnO₄.', 'KMnO₄: +1 + x + 4(−2) = 0 → x = <b>+7</b>, 3d⁰, no unpaired electrons: <b>diamagnetic</b>.<br>K₂MnO₄: 2 + x − 8 = 0 → x = <b>+6</b>, 3d¹, one unpaired electron: <b>paramagnetic</b> ($\\mu = \\sqrt{3} = 1.73$ BM).'],
          ['What volume of 0.02 M KMnO₄ is needed to oxidise 25 mL of 0.1 M FeSO₄ in acid solution?', 'Moles of Fe²⁺ = 0.1 × 25 = 2.5 mmol. From MnO₄⁻ + 5Fe²⁺ + 8H⁺ → Mn²⁺ + 5Fe³⁺ + 4H₂O, moles of MnO₄⁻ = 2.5 / 5 = 0.5 mmol.<br>Volume = 0.5 mmol / 0.02 mol L⁻¹ = <b>25 mL</b>.']
        ],
        rules: [['Count electrons by the product: Mn²⁺ (acid) 5, MnO₂ (neutral) 3, MnO₄²⁻ (strong alkali) 1.', 'This gives the equivalent mass (158/5, 158/3, 158/1) and the mole ratios.'], ['Never acidify permanganate with HCl.', 'Cl⁻ is oxidised to Cl₂. Use dilute H₂SO₄.']],
        hooks: [['“Fe, five; oxalate, two to five”', 'One MnO₄⁻ for five Fe²⁺; two MnO₄⁻ for five oxalate ions.'], ['Green manganate, purple permanganate', 'One more negative charge (manganate) means one d electron and a green colour; no d electron means purple.']],
        mist: ['Saying the purple colour of KMnO₄ comes from unpaired d electrons. Mn(VII) is d⁰ and diamagnetic; the colour is charge transfer.', 'Writing the acid half-reaction with 4H⁺. It is 8H⁺ and 4H₂O.', 'Saying Baeyer’s reagent is acidified KMnO₄. It is cold, dilute and alkaline.', 'Writing the heating products as KMnO₂ or K₂O. They are K₂MnO₄, MnO₂ and O₂.'],
        board: 'The preparation of KMnO₄ from pyrolusite (with both ways of oxidising manganate) is a regular 5-mark question, often with its reactions in acid medium. The structure of the permanganate ion, the action of heat and Baeyer’s reagent come as 2 and 3-mark questions.',
        ask: ['1 mark: the oxidation state of Mn in K₂MnO₄', '2 marks: what is Baeyer’s reagent? Give its use', '3 marks: write the reactions of acidified KMnO₄ with FeSO₄, oxalic acid and KI', '5 marks: describe the preparation of KMnO₄ from pyrolusite; draw the structure of the permanganate ion'],
        lab: 'titcalc'
      },
      {
        id: 'lanth', icon: '🌍', name: 'Lanthanoids and the lanthanoid contraction', sec: 'f-block elements: position, configuration, oxidation states and radii of the lanthanoids; lanthanoid contraction (after 4.4)',
        idea: '<p><b>Position.</b> The <b>lanthanoids</b> are the 14 elements from <b>cerium (Ce, Z = 58) to lutetium (Lu, Z = 71)</b> that follow lanthanum (La, 57). All of them belong to <b>group 3, period 6</b>, and would fit in the single place taken by La; they are written in a separate row below the table so that the table does not become too wide. Lanthanum itself is usually studied with them because it is so similar.</p><p><b>Electronic configuration.</b> The differentiating electron enters the <b>4f</b> subshell. General configuration: <b>[Xe]4f¹⁻¹⁴ 5d⁰⁻¹ 6s²</b>. The 4f and 5d levels are so close in energy that only some atoms keep a 5d electron: La [Xe]5d¹6s², Ce [Xe]4f¹5d¹6s², Gd [Xe]4f⁷5d¹6s² (half-filled 4f kept), Lu [Xe]4f¹⁴5d¹6s²; most others are [Xe]4fⁿ6s² (for example Eu 4f⁷6s², Yb 4f¹⁴6s²).</p><p><b>Oxidation states.</b> The common and most stable state of all lanthanoids is <b>+3</b> (losing the two 6s electrons and one 4f or 5d electron). Some show +2 or +4 when this gives an empty, half-filled or full 4f subshell:</p><ul><li><b>+2</b>: <b>Eu²⁺ (4f⁷)</b> and <b>Yb²⁺ (4f¹⁴)</b>; these are reducing, since they tend to go to +3.</li><li><b>+4</b>: <b>Ce⁴⁺ (4f⁰)</b> and <b>Tb⁴⁺ (4f⁷)</b>; Ce⁴⁺ is a good oxidising agent (it tends to return to +3).</li><li>Gd³⁺ (4f⁷) and Lu³⁺ (4f¹⁴) have extra stability.</li></ul><p><b>Atomic and ionic radii.</b> From La to Lu the atomic and ionic radii <b>decrease gradually</b> with increasing atomic number. This steady decrease is the <b>lanthanoid contraction</b>.</p><p><b>Cause.</b> Moving from one element to the next, the nuclear charge increases by one and one electron is added to the 4f subshell. The <b>4f orbitals are diffuse and shield the outer electrons very poorly</b>. So the effective nuclear charge felt by the outer (5s, 5p, 6s) electrons increases at every step, and the whole electron cloud is pulled closer to the nucleus. The decrease at each step is small, but over 14 elements it adds up.</p><p><b>Consequences.</b></p><ol><li><b>Basic character decreases from La(OH)₃ to Lu(OH)₃.</b> As the Ln³⁺ ion gets smaller, it polarises the hydroxide ion more, so the Ln–OH bond becomes more covalent and less ionic: La(OH)₃ is the most basic, Lu(OH)₃ the least.</li><li><b>Similarity among the lanthanoids.</b> Their radii differ only slightly, so their chemical properties are very similar. They occur together in nature (monazite sand) and are very hard to separate; ion-exchange methods are used.</li><li><b>Similar size of 4d and 5d elements.</b> The 5d elements, which come after the lanthanoids, are about the same size as the 4d elements above them, instead of larger: Zr 160 pm and Hf 159 pm; Nb and Ta, Mo and W are similar pairs. Zr and Hf occur together and are very difficult to separate.</li><li>Because of the small size, the 5d metals are denser and have higher ionisation enthalpies than expected, which is part of why Pt and Au are so unreactive.</li></ol><p><b>General properties.</b> Lanthanoids are silvery-white, fairly soft, reactive metals, much like calcium in reactivity. They tarnish in air, burn to Ln₂O₃, liberate hydrogen from water and dilute acids, and combine with halogens, nitrogen, sulphur and carbon on heating. Most Ln³⁺ ions are paramagnetic (except f⁰ and f¹⁴ ions); their colours, from f-f transitions, are pale. <b>Mischmetal</b>, about 95% lanthanoid metals with about 5% iron and traces of S, C, Ca and Al, is used in lighter flints and in alloys. Neodymium magnets (Nd₂Fe₁₄B) are used in mobile phones and electric vehicle motors.</p>',
        fig: FIG_LN, cap: 'Ionic radius of Ln³⁺ from La³⁺ to Lu³⁺: a steady fall of about 17 pm across the series. This is the lanthanoid contraction.',
        f: [
          ['Lanthanoids', '14 elements Ce (58) to Lu (71), after La (57); group 3, period 6; 4f series'],
          ['Configuration', '[Xe]4f¹⁻¹⁴ 5d⁰⁻¹ 6s²; e.g. Ce 4f¹5d¹6s², Eu 4f⁷6s², Gd 4f⁷5d¹6s², Yb 4f¹⁴6s², Lu 4f¹⁴5d¹6s²'],
          ['Oxidation states', 'Common +3; +2: Eu²⁺ (4f⁷), Yb²⁺ (4f¹⁴); +4: Ce⁴⁺ (4f⁰), Tb⁴⁺ (4f⁷)'],
          ['Lanthanoid contraction', 'Steady decrease in atomic and ionic radii from La to Lu'],
          ['Cause', 'Poor shielding by 4f electrons; effective nuclear charge on outer electrons rises'],
          ['Consequences', 'Basicity of Ln(OH)₃ falls La → Lu; lanthanoids very alike and hard to separate; 4d ≈ 5d sizes (Zr 160, Hf 159 pm)'],
          ['Mischmetal', '≈ 95% lanthanoids + ≈ 5% Fe + traces of S, C, Ca, Al; lighter flints']
        ],
        rx: [
          ['2Ln + 6H₂O → 2Ln(OH)₃ + 3H₂', 'Lanthanoids liberate hydrogen from water (slowly in cold, faster on heating)'],
          ['4Ln + 3O₂ → 2Ln₂O₃', 'Burn in oxygen'],
          ['2Ln + 3X₂ → 2LnX₃', 'With halogens, on heating'],
          ['2Ln + N₂ → 2LnN', 'With nitrogen, on heating'],
          ['Ln + 2C → LnC₂', 'With carbon at about 2773 K']
        ],
        der: [
          {
            h: 'Explain the cause of the lanthanoid contraction',
            steps: [
              'Along the series La → Lu the atomic number increases by one at each step, so the nuclear charge increases by +1.',
              'At each step the extra electron enters the 4f subshell, which lies inside the 5s, 5p and 6s electrons.',
              'Because of their diffuse shape, 4f orbitals shield the outer electrons from the nucleus very poorly, so the added electron does not cancel the added nuclear charge.',
              'The effective nuclear charge felt by the outer electrons therefore increases steadily, and the outer electron cloud is pulled closer to the nucleus.',
              'The shrinkage per element is small, but it accumulates over the 14 elements, giving a regular decrease in atomic and Ln³⁺ radii.'
            ],
            res: 'Imperfect (poor) shielding by 4f electrons + rising nuclear charge = steady decrease in size from La to Lu'
          }
        ],
        ex: [
          ['Write the electronic configurations of Eu²⁺, Ce⁴⁺ and Gd³⁺ and explain their stability. (Eu: [Xe]4f⁷6s², Ce: [Xe]4f¹5d¹6s², Gd: [Xe]4f⁷5d¹6s²)', 'Eu²⁺: remove the two 6s electrons: <b>[Xe]4f⁷</b>, half-filled.<br>Ce⁴⁺: remove 6s², 5d¹ and 4f¹: <b>[Xe]4f⁰</b>, empty f subshell (noble gas configuration).<br>Gd³⁺: remove 6s² and 5d¹: <b>[Xe]4f⁷</b>, half-filled.<br>Each has an empty or half-filled 4f subshell, which is extra stable; this is why Eu shows +2 and Ce shows +4 besides the usual +3.'],
          ['Why is La(OH)₃ more basic than Lu(OH)₃?', 'Because of the lanthanoid contraction, Lu³⁺ is much smaller than La³⁺. The smaller, more polarising Lu³⁺ ion pulls the electron cloud of OH⁻ towards itself, so the Lu–OH bond is more covalent and releases OH⁻ less readily. La(OH)₃, with the largest Ln³⁺ ion, is the most ionic and therefore the most basic.']
        ],
        rules: [['+3 is the lanthanoid state; +2 and +4 only to reach f⁰, f⁷ or f¹⁴.', 'Eu²⁺, Yb²⁺ (reducing); Ce⁴⁺, Tb⁴⁺ (oxidising).'], ['Smaller ion, more covalent hydroxide, less basic.', 'So basicity of Ln(OH)₃ falls from La to Lu.']],
        hooks: [['“Four-f is a poor fence”', '4f electrons are a poor shield, so the nucleus pulls everything in: lanthanoid contraction.'], ['Zr and Hf are twins', 'Lanthanoid contraction makes the 4d and 5d elements of a group almost the same size.']],
        mist: ['Saying the contraction is caused by the increase in nuclear charge alone. The point is that the 4f electrons shield poorly, so the increase is not cancelled.', 'Saying the basicity of Ln(OH)₃ increases from La to Lu. It decreases.', 'Giving +2 or +4 as the common oxidation state of the lanthanoids. It is +3.', 'Writing Lu as an actinoid or La as part of the 14 lanthanoids without comment. The 14 are Ce to Lu.'],
        board: 'Lanthanoid contraction, its cause and its consequences is one of the most frequently asked 3-mark questions of Volume 1, and a part of 5-mark answers. One-mark questions ask the cause, the common oxidation state or which hydroxide is most basic.',
        ask: ['1 mark: the most common oxidation state of lanthanoids', '2 marks: what is lanthanoid contraction?', '3 marks: write the cause and consequences of lanthanoid contraction', '3 marks: Eu²⁺ and Ce⁴⁺: explain their stability'],
        lab: 'lnsort'
      },
      {
        id: 'act', icon: '☢️', name: 'Actinoids, and lanthanoids compared with actinoids', sec: 'f-block elements: actinoids (configuration, oxidation states) and differences between lanthanoids and actinoids',
        idea: '<p><b>Actinoids</b> are the 14 elements from <b>thorium (Th, Z = 90) to lawrencium (Lr, Z = 103)</b>, following actinium (Ac, 89), in <b>group 3, period 7</b>. The differentiating electron enters the <b>5f</b> subshell. <b>All actinoids are radioactive</b>. Only thorium and uranium occur in nature in appreciable amounts (protactinium only in traces); the elements after uranium (Z &gt; 92), the <b>transuranium elements</b>, are made artificially by nuclear reactions, and many of the heavier ones have very short half-lives and have been studied only in tiny amounts.</p><p><b>Electronic configuration.</b> General: <b>[Rn]5f⁰⁻¹⁴ 6d⁰⁻² 7s²</b>. The 5f, 6d and 7s levels are very close in energy, so the configurations are not definite in the way the lanthanoid ones are; for example Th is [Rn]6d²7s², U is [Rn]5f³6d¹7s² and Pu is [Rn]5f⁶7s².</p><p><b>Oxidation states.</b> The common state is <b>+3</b>, but actinoids show a <b>much wider range</b> than lanthanoids, because the 5f, 6d and 7s electrons are all of similar energy and the 5f electrons are less tightly held. The elements of the first half show high states: Th +4, Pa +5, U up to +6, and <b>Np and Pu up to +7</b>. Am and Th show +2 in some compounds. Uranium forms the <b>uranyl ion, UO₂²⁺</b> (U +6), an oxo cation of a kind lanthanoids do not form.</p><p><b>Actinoid contraction.</b> The size decreases from Th to Lr, and the contraction from one element to the next is <b>greater</b> than in the lanthanoids, because 5f electrons shield even more poorly than 4f electrons.</p><p><b>Uses and a Tamil Nadu connection.</b> U-235 and Pu-239 are nuclear fuels. In a reactor, U-238 captures a neutron and, after two beta decays, becomes Pu-239. India’s three-stage nuclear programme plans to use its large thorium reserves (in the monazite sands of the Kerala, Tamil Nadu and Odisha coasts, which are also a source of lanthanoids); the fast breeder reactors at <b>Kalpakkam</b> near Chennai belong to its second stage.</p><p><b>Lanthanoids compared with actinoids</b> (the textbook’s points):</p><ul><li>Differentiating electron: <b>4f</b> in lanthanoids, <b>5f</b> in actinoids.</li><li>Binding energy of the f orbitals: <b>higher</b> for 4f, <b>lower</b> for 5f (5f electrons are more easily lost).</li><li>Tendency to form complexes: <b>weaker</b> in lanthanoids, <b>stronger</b> in actinoids.</li><li>Colour: the book describes most lanthanoid ions as colourless, while most actinoid ions are coloured (U³⁺ red, U⁴⁺ green, UO₂²⁺ yellow). Several Ln³⁺ ions are in fact pale coloured (Pr³⁺ green, Nd³⁺ lilac); write the comparison as the book does.</li><li>Oxo cations: <b>not formed</b> by lanthanoids; <b>formed</b> by actinoids (UO₂²⁺, NpO₂²⁺, PuO₂²⁺).</li><li>Oxidation states: lanthanoids mainly <b>+3</b>, with +2 and +4 in a few cases; actinoids <b>+3 to +7</b> (+4, +5, +6, +7 besides +3).</li><li>Radioactivity: lanthanoids are non-radioactive except promethium; <b>all actinoids are radioactive</b>.</li></ul>',
        f: [
          ['Actinoids', '14 elements Th (90) to Lr (103), after Ac (89); group 3, period 7; 5f series; all radioactive'],
          ['Configuration', '[Rn]5f⁰⁻¹⁴ 6d⁰⁻² 7s²; not definite because 5f, 6d, 7s are close in energy'],
          ['Oxidation states', 'Common +3; range up to +7 (Np, Pu); U +6 in UO₂²⁺; Th and Am also +2 in some compounds'],
          ['Transuranium elements', 'Z &gt; 92, made artificially'],
          ['Actinoid contraction', 'Size decreases Th → Lr; greater per step than lanthanoid contraction (5f shields worse)'],
          ['Key differences from lanthanoids', '5f vs 4f; wider oxidation states; oxo cations (UO₂²⁺); stronger complex formation; coloured ions; all radioactive']
        ],
        rx: [
          ['²³⁸U + ¹n → ²³⁹U;  ²³⁹U → ²³⁹Np + β⁻;  ²³⁹Np → ²³⁹Pu + β⁻', 'Breeding of plutonium from uranium-238 in a reactor (each step is a nuclear reaction, not a chemical one)']
        ],
        ex: [
          ['Why do actinoids show a wider range of oxidation states than lanthanoids?', 'In the actinoids the 5f, 6d and 7s orbitals are very close in energy, and the 5f electrons are less tightly bound (lower binding energy) than 4f electrons, because 5f orbitals extend further from the nucleus. So varying numbers of 5f, 6d and 7s electrons can take part in bonding, giving states from +3 up to +7 (Np, Pu). In the lanthanoids the 4f electrons are buried deep and held tightly, so they rarely take part, and +3 dominates.'],
          ['Give three differences between lanthanoids and actinoids.', '(1) The differentiating electron enters 4f in lanthanoids and 5f in actinoids. (2) Lanthanoids show mainly +3 (a few +2, +4); actinoids show +3 to +7. (3) Lanthanoids do not form oxo cations; actinoids do (UO₂²⁺, PuO₂²⁺). Others: actinoids form complexes more readily, most actinoid ions are coloured, and all actinoids are radioactive.']
        ],
        rules: [['Actinoids: more of everything.', 'More oxidation states, more complexes, more colour, more contraction per step, and all radioactive.'], ['Oxo cations are an actinoid signature.', 'UO₂²⁺ (uranyl), NpO₂²⁺, PuO₂²⁺: lanthanoids form none.']],
        hooks: [['“5f is far and free”', '5f electrons are further out and less tightly held, so actinoids use them in bonding: higher oxidation states.'], ['Th to Lr, 90 to 103', 'The actinoids, after Ac (89); lanthanoids are Ce to Lu, 58 to 71, after La (57).']],
        mist: ['Saying only the transuranium elements are radioactive. Every actinoid is radioactive.', 'Writing the actinoid configuration as [Xe]4f... The core is radon: [Rn]5fⁿ6d⁰⁻²7s².', 'Writing that lanthanoids form UO₂²⁺-type oxo cations.', 'Giving +7 as an oxidation state of uranium. Its highest is +6; Np and Pu reach +7.'],
        board: 'The comparison of lanthanoids and actinoids is a common 3-mark question (three or more differences). One-mark questions ask about the actinoid that shows +7, the transuranium elements or the core configuration.',
        ask: ['1 mark: which actinoids show the +7 state?', '2 marks: why do actinoids show variable oxidation states?', '3 marks: give three differences between lanthanoids and actinoids'],
        lab: 'lnsort'
      }
    ],
    sheet: [
      {
        h: 'Ions of the 3d series: configuration and spin-only moment', head: ['Ion', 'Configuration', 'Unpaired e⁻', 'μ (BM)'],
        rows: [
          ['Sc³⁺, Ti⁴⁺', '[Ar]3d⁰', '0', '0 (diamagnetic, colourless)'],
          ['Ti³⁺, V⁴⁺', '[Ar]3d¹', '1', '1.73'],
          ['V³⁺', '[Ar]3d²', '2', '2.83'],
          ['V²⁺, Cr³⁺, Mn⁴⁺', '[Ar]3d³', '3', '3.87'],
          ['Cr²⁺, Mn³⁺', '[Ar]3d⁴', '4', '4.90'],
          ['Mn²⁺, Fe³⁺', '[Ar]3d⁵', '5', '5.92 (largest)'],
          ['Fe²⁺, Co³⁺', '[Ar]3d⁶', '4', '4.90'],
          ['Co²⁺', '[Ar]3d⁷', '3', '3.87'],
          ['Ni²⁺', '[Ar]3d⁸', '2', '2.83'],
          ['Cu²⁺', '[Ar]3d⁹', '1', '1.73'],
          ['Cu⁺, Zn²⁺', '[Ar]3d¹⁰', '0', '0 (diamagnetic, colourless)']
        ],
        note: 'Free (gaseous) ions, filled by Hund’s rule. Spin-only formula $\\mu = \\sqrt{n(n+2)}$ BM.'
      },
      {
        h: 'Trends at a glance', head: ['Property', 'Trend', 'Main reason'],
        rows: [
          ['Atomic radius (3d)', 'Falls Sc → Cr, nearly constant to Ni, slight rise at Cu, Zn', 'Added 3d electrons shield the outer electrons'],
          ['4d vs 5d radius', 'Almost equal (Zr 160, Hf 159 pm)', 'Lanthanoid contraction'],
          ['Ionisation enthalpy', 'Between s and p block; rises slowly across', 'Shielding by 3d electrons'],
          ['Oxidation states', 'Rise to Mn (+2 to +7), then fall; Sc +3 only, Zn +2 only', 'Close (n − 1)d and ns energies'],
          ['E° (M²⁺/M)', 'Less negative across; Cu +0.34 V (only positive)', 'IE vs hydration enthalpy'],
          ['Magnetic moment', 'Largest for d⁵ (Mn²⁺, Fe³⁺)', 'Number of unpaired electrons'],
          ['Colour', 'Coloured except d⁰ and d¹⁰', 'd-d transitions'],
          ['Catalysis', 'V₂O₅, Fe, Ni, Pt, MnO₂, TiCl₄', 'Vacant d orbitals and variable oxidation states'],
          ['Alloys', 'Form readily (brass, bronze, steel)', 'Similar radii (Hume-Rothery, less than 15%)'],
          ['Interstitial compounds', 'TiC, Mn₄N, Fe₃H; hard, high melting', 'Small atoms in lattice holes']
        ]
      },
      {
        h: 'Electrode potentials (V)', head: ['Couple', 'Ti', 'V', 'Cr', 'Mn', 'Fe', 'Co', 'Ni', 'Cu', 'Zn'],
        rows: [
          ['M²⁺/M', '−1.63', '−1.18', '−0.90', '−1.18', '−0.44', '−0.28', '−0.25', '+0.34', '−0.76'],
          ['M³⁺/M²⁺', '−0.37', '−0.26', '−0.41', '+1.51', '+0.77', '+1.81', '–', '–', '–']
        ],
        note: 'M³⁺/M²⁺ values as printed in the textbook. Negative: M²⁺ reducing (Cr²⁺). Large positive: M³⁺ oxidising (Mn³⁺, Co³⁺).'
      },
      {
        h: 'Potassium dichromate: equations to write',
        rows: [
          ['Roasting', '4FeCr₂O₄ + 8Na₂CO₃ + 7O₂ → 8Na₂CrO₄ + 2Fe₂O₃ + 8CO₂ (900 to 1000 °C)'],
          ['Acidification', '2Na₂CrO₄ + H₂SO₄ → Na₂Cr₂O₇ + Na₂SO₄ + H₂O'],
          ['With KCl', 'Na₂Cr₂O₇ + 2KCl → K₂Cr₂O₇ + 2NaCl'],
          ['pH effect', '2CrO₄²⁻ (yellow) + 2H⁺ ⇌ Cr₂O₇²⁻ (orange) + H₂O'],
          ['Half-reaction', 'Cr₂O₇²⁻ + 14H⁺ + 6e⁻ → 2Cr³⁺ + 7H₂O'],
          ['With Fe²⁺', 'Cr₂O₇²⁻ + 6Fe²⁺ + 14H⁺ → 2Cr³⁺ + 6Fe³⁺ + 7H₂O'],
          ['With I⁻', 'Cr₂O₇²⁻ + 6I⁻ + 14H⁺ → 2Cr³⁺ + 3I₂ + 7H₂O'],
          ['Chromyl chloride', 'K₂Cr₂O₇ + 4NaCl + 6H₂SO₄ → 2CrO₂Cl₂ + 2KHSO₄ + 4NaHSO₄ + 3H₂O']
        ]
      },
      {
        h: 'Potassium permanganate: equations to write',
        rows: [
          ['Fusion', '2MnO₂ + 4KOH + O₂ → 2K₂MnO₄ + 2H₂O'],
          ['Oxidation of manganate', '2MnO₄²⁻ + Cl₂ → 2MnO₄⁻ + 2Cl⁻; or at the anode 2MnO₄²⁻ → 2MnO₄⁻ + 2e⁻'],
          ['Heat', '2KMnO₄ → K₂MnO₄ + MnO₂ + O₂ (513 K)'],
          ['Acid half-reaction', 'MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O'],
          ['Neutral half-reaction', 'MnO₄⁻ + 2H₂O + 3e⁻ → MnO₂ + 4OH⁻'],
          ['With Fe²⁺', '2MnO₄⁻ + 10Fe²⁺ + 16H⁺ → 2Mn²⁺ + 10Fe³⁺ + 8H₂O'],
          ['With oxalate', '2MnO₄⁻ + 5C₂O₄²⁻ + 16H⁺ → 2Mn²⁺ + 10CO₂ + 8H₂O'],
          ['Baeyer’s reagent', 'Alkene + cold dilute alkaline KMnO₄ → diol + MnO₂ (purple colour lost)']
        ]
      },
      {
        h: 'Lanthanoids and actinoids', head: ['Feature', 'Lanthanoids', 'Actinoids'],
        rows: [
          ['Elements', 'Ce (58) to Lu (71)', 'Th (90) to Lr (103)'],
          ['Differentiating electron', '4f', '5f'],
          ['Configuration', '[Xe]4f¹⁻¹⁴5d⁰⁻¹6s²', '[Rn]5f⁰⁻¹⁴6d⁰⁻²7s²'],
          ['Oxidation states', 'Mainly +3; +2 (Eu, Yb), +4 (Ce, Tb)', '+3 common; up to +7 (Np, Pu)'],
          ['Binding energy of f electrons', 'Higher', 'Lower'],
          ['Complex formation', 'Weaker', 'Stronger'],
          ['Oxo cations', 'Not formed', 'UO₂²⁺, NpO₂²⁺, PuO₂²⁺'],
          ['Colour (as in the textbook)', 'Mostly colourless', 'Mostly coloured'],
          ['Radioactivity', 'Only Pm', 'All']
        ]
      }
    ],
    labs: [
      {
        id: 'magcalc', icon: '🧲', title: 'Magnetic moment calculator', desc: 'Fresh ions every time: write the configuration, count the unpaired electrons and work out the spin-only moment; find the oxidation state of the metal in a compound first; or go back from μ to n.', type: 'calc',
        gens: [
          { name: 'Free ion: μ from the ion', gen: function (R) {
            var e = R.pick(IONS), z = ZOF[e[1]], at = S3D.filter(function (x) { return x[0] === e[1]; })[0], d = e[3], n = unpaired(d), mu = Math.sqrt(n * (n + 2));
            return { q: 'Calculate the spin-only magnetic moment of the free <b>' + e[0] + '</b> ion. (Z of ' + e[1] + ' = ' + z + ')', ans: +mu.toFixed(2), unit: 'BM', dp: 2, tol: 0.01,
              steps: e[1] + ' (Z = ' + z + '): [Ar]3d' + sup(at[2]) + '4s' + sup(at[3]) + '.<br>' + e[0] + ': remove ' + e[2] + ' electron' + (e[2] > 1 ? 's' : '') + ', the 4s electrons first: <b>[Ar]3d' + sup(d) + '</b>.<br>3d boxes (Hund’s rule): ' + boxes(d) + ', so <b>n = ' + n + '</b>.<br>' + (n === 0 ? 'No unpaired electrons: μ = 0, the ion is <b>diamagnetic</b>.' : '$\\mu = \\sqrt{n(n+2)} = \\sqrt{' + n + '\\times' + (n + 2) + '} = \\sqrt{' + n * (n + 2) + '}$ = <b>' + fx(mu, 2) + ' BM</b> (paramagnetic).') }; } },
          { name: 'From a compound', gen: function (R) {
            var C = R.pick([['K₂Cr₂O₇', 'Cr', 6, '2(+1) + 2x + 7(−2) = 0'], ['KMnO₄', 'Mn', 7, '+1 + x + 4(−2) = 0'], ['K₂MnO₄', 'Mn', 6, '2(+1) + x + 4(−2) = 0'], ['MnSO₄', 'Mn', 2, 'x + (−2) = 0 (sulphate is SO₄²⁻)'],
              ['FeCl₃', 'Fe', 3, 'x + 3(−1) = 0'], ['FeSO₄', 'Fe', 2, 'x + (−2) = 0'], ['CuSO₄', 'Cu', 2, 'x + (−2) = 0'], ['Cu₂O', 'Cu', 1, '2x + (−2) = 0'], ['TiCl₃', 'Ti', 3, 'x + 3(−1) = 0'],
              ['VCl₃', 'V', 3, 'x + 3(−1) = 0'], ['CrCl₃', 'Cr', 3, 'x + 3(−1) = 0'], ['CoCl₂', 'Co', 2, 'x + 2(−1) = 0'], ['NiCl₂', 'Ni', 2, 'x + 2(−1) = 0'], ['ZnSO₄', 'Zn', 2, 'x + (−2) = 0'],
              ['MnO₂', 'Mn', 4, 'x + 2(−2) = 0'], ['V₂O₅', 'V', 5, '2x + 5(−2) = 0'], ['CrO₃', 'Cr', 6, 'x + 3(−2) = 0'], ['TiO₂', 'Ti', 4, 'x + 2(−2) = 0']]);
            var at = S3D.filter(function (x) { return x[0] === C[1]; })[0], d = at[2] + at[3] - C[2], n = unpaired(d), mu = Math.sqrt(n * (n + 2));
            return { q: 'Find the oxidation state of ' + C[1] + ' in <b>' + C[0] + '</b>, then the spin-only magnetic moment of the metal ion (treat it as a free ion). (Z of ' + C[1] + ' = ' + at[1] + ')', ans: +mu.toFixed(2), unit: 'BM', dp: 2, tol: 0.01,
              steps: 'Oxidation state: ' + C[3] + ', so ' + C[1] + ' is <b>+' + C[2] + '</b>.<br>' + C[1] + ': [Ar]3d' + sup(at[2]) + '4s' + sup(at[3]) + ' has ' + (at[2] + at[3]) + ' electrons beyond [Ar]; removing ' + C[2] + ' leaves <b>3d' + sup(d) + '</b>.<br>3d boxes: ' + boxes(d) + ', so n = ' + n + '.<br>' + (n === 0 ? 'μ = <b>0</b>: diamagnetic.' + (C[0] === 'KMnO₄' || C[0] === 'K₂Cr₂O₇' || C[0] === 'CrO₃' ? ' (Its strong colour is due to charge transfer, not d-d transitions.)' : '') : '$\\mu = \\sqrt{' + n + '(' + n + '+2)} = \\sqrt{' + n * (n + 2) + '}$ = <b>' + fx(mu, 2) + ' BM</b>.') }; } },
          { name: 'From μ back to n', gen: function (R) {
            var n = R.int(1, 5), mu = Math.sqrt(n * (n + 2)), ex = { 1: 'Ti³⁺ or Cu²⁺', 2: 'V³⁺ or Ni²⁺', 3: 'Cr³⁺, V²⁺ or Co²⁺', 4: 'Cr²⁺, Mn³⁺ or Fe²⁺', 5: 'Mn²⁺ or Fe³⁺' };
            return { q: 'A 3d metal ion has a spin-only magnetic moment of <b>' + fx(mu, 2) + ' BM</b>. How many unpaired electrons does it have?', ans: n, unit: 'unpaired electrons', dp: 0, tol: 0.001,
              steps: '$\\sqrt{n(n+2)} = ' + fx(mu, 2) + '$, so $n(n+2) = ' + fx(mu, 2) + '^2 \\approx ' + n * (n + 2) + '$.<br>Try whole numbers: n = ' + n + ' gives ' + n + ' × ' + (n + 2) + ' = ' + n * (n + 2) + '. So <b>n = ' + n + '</b>.<br>Ions with ' + n + ' unpaired electrons: ' + ex[n] + '.' }; } }
        ]
      },
      {
        id: 'titcalc', icon: '🧪', title: 'Dichromate and permanganate stoichiometry', desc: 'Redox titration and mole problems with new numbers each time: KMnO₄ or K₂Cr₂O₇ against ferrous salts and oxalic acid, masses of oxidant, and equivalent masses.', type: 'calc',
        gens: [
          { name: 'KMnO₄ against Fe²⁺', gen: function (R) {
            var cf = R.pick([0.05, 0.1, 0.15, 0.2]), vf = R.pick([10, 20, 25, 50]), cm = R.pick([0.01, 0.02, 0.025, 0.05]), nf = cf * vf, nm = nf / 5, v = nm / cm;
            return { q: 'What volume of <b>' + cm + ' M KMnO₄</b> is needed to oxidise <b>' + vf + ' mL of ' + cf + ' M FeSO₄</b> in dilute sulphuric acid?', ans: +v.toFixed(2), unit: 'mL', dp: 2,
              steps: 'MnO₄⁻ + 5Fe²⁺ + 8H⁺ → Mn²⁺ + 5Fe³⁺ + 4H₂O: 1 mol MnO₄⁻ for 5 mol Fe²⁺.<br>Fe²⁺ = ' + cf + ' × ' + vf + ' = ' + fm(nf, 3) + ' mmol.<br>MnO₄⁻ = ' + fm(nf, 3) + ' / 5 = ' + fm(nm, 4) + ' mmol.<br>Volume = ' + fm(nm, 4) + ' / ' + cm + ' = <b>' + fx(v, 2) + ' mL</b>.' }; } },
          { name: 'K₂Cr₂O₇ against Fe²⁺', gen: function (R) {
            var cf = R.pick([0.06, 0.1, 0.12, 0.18, 0.24]), vf = R.pick([10, 20, 25, 50]), cd = R.pick([0.01, 0.02, 0.05]), nf = cf * vf, nd = nf / 6, v = nd / cd;
            return { q: 'What volume of <b>' + cd + ' M K₂Cr₂O₇</b> is needed to oxidise <b>' + vf + ' mL of ' + cf + ' M Fe²⁺</b> solution in acid?', ans: +v.toFixed(2), unit: 'mL', dp: 2,
              steps: 'Cr₂O₇²⁻ + 6Fe²⁺ + 14H⁺ → 2Cr³⁺ + 6Fe³⁺ + 7H₂O: 1 mol Cr₂O₇²⁻ for 6 mol Fe²⁺.<br>Fe²⁺ = ' + cf + ' × ' + vf + ' = ' + fm(nf, 3) + ' mmol.<br>Cr₂O₇²⁻ = ' + fm(nf, 3) + ' / 6 = ' + fm(nd, 4) + ' mmol.<br>Volume = ' + fm(nd, 4) + ' / ' + cd + ' = <b>' + fx(v, 2) + ' mL</b>.' }; } },
          { name: 'KMnO₄ against oxalic acid', gen: function (R) {
            var co = R.pick([0.05, 0.1, 0.125, 0.2]), vo = R.pick([10, 20, 25]), cm = R.pick([0.02, 0.025, 0.04, 0.05]), no = co * vo, nm = no * 2 / 5, v = nm / cm;
            return { q: '<b>' + vo + ' mL of ' + co + ' M oxalic acid</b> is titrated with <b>' + cm + ' M KMnO₄</b> in dilute H₂SO₄ at about 60 °C. Find the volume of KMnO₄ at the end point.', ans: +v.toFixed(2), unit: 'mL', dp: 2,
              steps: '2MnO₄⁻ + 5C₂O₄²⁻ + 16H⁺ → 2Mn²⁺ + 10CO₂ + 8H₂O: 2 mol MnO₄⁻ for 5 mol oxalate.<br>Oxalate = ' + co + ' × ' + vo + ' = ' + fm(no, 3) + ' mmol.<br>MnO₄⁻ = ' + fm(no, 3) + ' × 2/5 = ' + fm(nm, 4) + ' mmol.<br>Volume = ' + fm(nm, 4) + ' / ' + cm + ' = <b>' + fx(v, 2) + ' mL</b>. The end point is the first permanent pale pink.' }; } },
          { name: 'Mass of K₂Cr₂O₇ needed', gen: function (R) {
            var m = R.pick([2.78, 5.56, 8.34, 13.9, 27.8]), MF = 278, MD = 294.2, nf = m / MF, nd = nf / 6, md = nd * MD;
            return { q: 'Find the mass of K₂Cr₂O₇ needed to oxidise <b>' + m + ' g of FeSO₄·7H₂O</b> in acid solution. (Molar masses: FeSO₄·7H₂O = 278 g mol⁻¹, K₂Cr₂O₇ = 294.2 g mol⁻¹)', ans: +md.toFixed(3), unit: 'g', dp: 3,
              steps: 'Moles of Fe²⁺ = ' + m + ' / 278 = ' + fm(nf, 4) + ' mol.<br>Moles of K₂Cr₂O₇ = ' + fm(nf, 4) + ' / 6 = ' + fx(nd, 5) + ' mol (1 : 6 ratio).<br>Mass = ' + fx(nd, 5) + ' × 294.2 = <b>' + fx(md, 3) + ' g</b>.' }; } },
          { name: 'Equivalent mass of KMnO₄', gen: function (R) {
            var M = 158, k = R.int(0, 2), med = [['acid', 5, 'Mn²⁺', '+7 → +2'], ['neutral or faintly alkaline', 3, 'MnO₂', '+7 → +4'], ['strongly alkaline', 1, 'MnO₄²⁻ (manganate) only', '+7 → +6']][k];
            return { q: 'Find the equivalent mass of KMnO₄ (molar mass 158 g mol⁻¹) when it acts as an oxidising agent in <b>' + med[0] + '</b> medium.', ans: +(M / med[1]).toFixed(2), unit: 'g', dp: 2,
              steps: 'In ' + med[0] + ' medium MnO₄⁻ is reduced to ' + med[2] + ': Mn goes ' + med[3] + ', a gain of ' + med[1] + ' electron' + (med[1] > 1 ? 's' : '') + ' per formula unit.<br>Equivalent mass = molar mass / electrons gained = 158 / ' + med[1] + ' = <b>' + fx(M / med[1], 2) + ' g</b>.' }; } }
        ]
      },
      {
        id: 'redoxbal', icon: '⚖️', title: 'Balance the dichromate and permanganate equations', desc: 'Type the smallest whole-number coefficients. Ionic equations carry a “charge” row: total charge must be equal on both sides, just like each element.', type: 'balance',
        eqs: [
          { s: [['Cr₂O₇²⁻', { Cr: 2, O: 7, charge: -2 }], ['Fe²⁺', { Fe: 1, charge: 2 }], ['H⁺', { H: 1, charge: 1 }]], p: [['Cr³⁺', { Cr: 1, charge: 3 }], ['Fe³⁺', { Fe: 1, charge: 3 }], ['H₂O', { H: 2, O: 1 }]], ans: [1, 6, 14, 2, 6, 7], note: 'Each Cr gains 3 electrons (6 per dichromate); each Fe²⁺ loses 1.' },
          { s: [['Cr₂O₇²⁻', { Cr: 2, O: 7, charge: -2 }], ['I⁻', { I: 1, charge: -1 }], ['H⁺', { H: 1, charge: 1 }]], p: [['Cr³⁺', { Cr: 1, charge: 3 }], ['I₂', { I: 2 }], ['H₂O', { H: 2, O: 1 }]], ans: [1, 6, 14, 2, 3, 7], note: 'Six I⁻ give up six electrons to one dichromate.' },
          { s: [['Cr₂O₇²⁻', { Cr: 2, O: 7, charge: -2 }], ['SO₂', { S: 1, O: 2 }], ['H⁺', { H: 1, charge: 1 }]], p: [['Cr³⁺', { Cr: 1, charge: 3 }], ['SO₄²⁻', { S: 1, O: 4, charge: -2 }], ['H₂O', { H: 2, O: 1 }]], ans: [1, 3, 2, 2, 3, 1], note: 'Only 2H⁺ here: SO₂ supplies much of the oxygen. Green colour: the test for SO₂.' },
          { s: [['Cr₂O₇²⁻', { Cr: 2, O: 7, charge: -2 }], ['Sn²⁺', { Sn: 1, charge: 2 }], ['H⁺', { H: 1, charge: 1 }]], p: [['Cr³⁺', { Cr: 1, charge: 3 }], ['Sn⁴⁺', { Sn: 1, charge: 4 }], ['H₂O', { H: 2, O: 1 }]], ans: [1, 3, 14, 2, 3, 7], note: 'Each Sn²⁺ loses two electrons, so three are needed.' },
          { s: [['MnO₄⁻', { Mn: 1, O: 4, charge: -1 }], ['Fe²⁺', { Fe: 1, charge: 2 }], ['H⁺', { H: 1, charge: 1 }]], p: [['Mn²⁺', { Mn: 1, charge: 2 }], ['Fe³⁺', { Fe: 1, charge: 3 }], ['H₂O', { H: 2, O: 1 }]], ans: [1, 5, 8, 1, 5, 4], note: 'Five electrons per Mn in acid.' },
          { s: [['MnO₄⁻', { Mn: 1, O: 4, charge: -1 }], ['C₂O₄²⁻', { C: 2, O: 4, charge: -2 }], ['H⁺', { H: 1, charge: 1 }]], p: [['Mn²⁺', { Mn: 1, charge: 2 }], ['CO₂', { C: 1, O: 2 }], ['H₂O', { H: 2, O: 1 }]], ans: [2, 5, 16, 2, 10, 8], note: 'Each oxalate loses 2 electrons; ten electrons move in all.' },
          { s: [['MnO₄⁻', { Mn: 1, O: 4, charge: -1 }], ['NO₂⁻', { N: 1, O: 2, charge: -1 }], ['H⁺', { H: 1, charge: 1 }]], p: [['Mn²⁺', { Mn: 1, charge: 2 }], ['NO₃⁻', { N: 1, O: 3, charge: -1 }], ['H₂O', { H: 2, O: 1 }]], ans: [2, 5, 6, 2, 5, 3], note: 'Nitrite to nitrate: N goes from +3 to +5.' },
          { s: [['MnO₄⁻', { Mn: 1, O: 4, charge: -1 }], ['H₂S', { H: 2, S: 1 }]], p: [['MnO₂', { Mn: 1, O: 2 }], ['S', { S: 1 }], ['OH⁻', { O: 1, H: 1, charge: -1 }], ['H₂O', { H: 2, O: 1 }]], ans: [2, 3, 2, 3, 2, 2], note: 'Neutral medium: Mn goes only to +4 (MnO₂), three electrons each.' },
          { s: [['KMnO₄', { K: 1, Mn: 1, O: 4 }]], p: [['K₂MnO₄', { K: 2, Mn: 1, O: 4 }], ['MnO₂', { Mn: 1, O: 2 }], ['O₂', { O: 2 }]], ans: [2, 1, 1, 1], note: 'Action of heat at 513 K.' },
          { s: [['MnO₂', { Mn: 1, O: 2 }], ['KOH', { K: 1, O: 1, H: 1 }], ['O₂', { O: 2 }]], p: [['K₂MnO₄', { K: 2, Mn: 1, O: 4 }], ['H₂O', { H: 2, O: 1 }]], ans: [2, 4, 1, 2, 2], note: 'Fusion of pyrolusite with KOH in air.' },
          { s: [['FeCr₂O₄', { Fe: 1, Cr: 2, O: 4 }], ['Na₂CO₃', { Na: 2, C: 1, O: 3 }], ['O₂', { O: 2 }]], p: [['Na₂CrO₄', { Na: 2, Cr: 1, O: 4 }], ['Fe₂O₃', { Fe: 2, O: 3 }], ['CO₂', { C: 1, O: 2 }]], ans: [4, 8, 7, 8, 2, 8], note: 'Roasting of chromite, 900 to 1000 °C.' },
          { s: [['K₂Cr₂O₇', { K: 2, Cr: 2, O: 7 }], ['H₂SO₄', { H: 2, S: 1, O: 4 }], ['C₂H₅OH', { C: 2, H: 6, O: 1 }]], p: [['K₂SO₄', { K: 2, S: 1, O: 4 }], ['Cr₂(SO₄)₃', { Cr: 2, S: 3, O: 12 }], ['CH₃COOH', { C: 2, H: 4, O: 2 }], ['H₂O', { H: 2, O: 1 }]], ans: [2, 8, 3, 2, 2, 3, 11], note: 'Ethanol is oxidised to acetic acid.' }
        ]
      },
      {
        id: 'k2order', icon: '🏭', title: 'Order the steps: chromite to potassium dichromate', desc: 'Put the manufacturing steps of K₂Cr₂O₇ in the right order.', type: 'order',
        items: ['Concentrate chromite ore, FeCr₂O₄, by gravity separation', 'Roast with Na₂CO₃ and lime in air at 900 to 1000 °C to form Na₂CrO₄', 'Extract with water; filter off insoluble Fe₂O₃', 'Acidify the yellow solution with concentrated H₂SO₄ to form Na₂Cr₂O₇', 'Concentrate and remove the sodium sulphate that crystallises', 'Add KCl to the hot solution of Na₂Cr₂O₇', 'Cool: orange red crystals of K₂Cr₂O₇ separate'],
        done: 'Correct. In words: chromite → sodium chromate → sodium dichromate → potassium dichromate.'
      },
      {
        id: 'magsort', icon: '🧷', title: 'Diamagnetic or paramagnetic?', desc: 'Sort each ion or compound by whether it has unpaired electrons. Write the d count first.', type: 'sort',
        cats: ['Diamagnetic', 'Paramagnetic'],
        items: [
          ['Sc³⁺', 0, 'Sc³⁺ is 3d⁰: no unpaired electrons.'], ['Zn²⁺', 0, 'Zn²⁺ is 3d¹⁰: all paired.'], ['Cu⁺', 0, 'Cu⁺ is 3d¹⁰: all paired.'], ['Ti⁴⁺', 0, 'Ti⁴⁺ is 3d⁰.'],
          ['KMnO₄', 0, 'Mn(VII) is 3d⁰: diamagnetic, though deeply coloured (charge transfer).'], ['K₂Cr₂O₇', 0, 'Cr(VI) is 3d⁰: diamagnetic.'],
          ['Cu²⁺', 1, 'Cu²⁺ is 3d⁹: one unpaired electron, 1.73 BM.'], ['Fe³⁺', 1, 'Fe³⁺ is 3d⁵: five unpaired electrons, 5.92 BM.'], ['Mn²⁺', 1, 'Mn²⁺ is 3d⁵: five unpaired electrons.'],
          ['K₂MnO₄', 1, 'Mn(VI) is 3d¹: one unpaired electron.'], ['Ti³⁺', 1, 'Ti³⁺ is 3d¹: one unpaired electron.'], ['Ni²⁺', 1, 'Ni²⁺ is 3d⁸: two unpaired electrons, 2.83 BM.'],
          ['Cr³⁺', 1, 'Cr³⁺ is 3d³: three unpaired electrons, 3.87 BM.'], ['Cd²⁺', 0, 'Cd²⁺ is 4d¹⁰: all paired.']
        ]
      },
      {
        id: 'tesort', icon: '🗂️', title: 'Which kind of element?', desc: 'Sort each element: a transition element, a d-block element that is not a transition element, an inner transition element, or an s or p-block element.', type: 'sort',
        cats: ['Transition element', 'd-block, not transition', 'Inner transition (f-block)', 's or p-block'],
        items: [
          ['Fe', 0, 'Fe²⁺ (3d⁶) and Fe³⁺ (3d⁵) have incomplete d subshells.'], ['Cu', 0, 'The atom is 3d¹⁰4s¹, but Cu²⁺ is 3d⁹: incomplete.'], ['Sc', 0, 'Sc is 3d¹4s²: incomplete d in the atom.'], ['Pt', 0, 'Pt is 5d⁹6s¹; it is a transition element.'],
          ['Ag', 0, 'Ag is 4d¹⁰5s¹, but it forms compounds such as AgF₂ with an incomplete 4d subshell, so it is counted as a transition element.'],
          ['Zn', 1, 'Zn and Zn²⁺ are both 3d¹⁰: full d subshell.'], ['Hg', 1, 'Hg and Hg²⁺ are 5d¹⁰.'], ['Cd', 1, 'Cd and Cd²⁺ are 4d¹⁰.'],
          ['Ce', 2, 'Ce is the first lanthanoid: 4f¹5d¹6s².'], ['U', 2, 'Uranium is an actinoid (5f).'], ['Lu', 2, 'Lutetium is the last lanthanoid: 4f¹⁴5d¹6s².'], ['Th', 2, 'Thorium is the first actinoid.'],
          ['Ca', 3, 'Calcium is an s-block element (4s²).'], ['Al', 3, 'Aluminium is a p-block element (3s²3p¹).']
        ]
      },
      {
        id: 'lnsort', icon: '🔬', title: 'Lanthanoids or actinoids?', desc: 'Sort each statement: true of the lanthanoids only, the actinoids only, or both.', type: 'sort',
        cats: ['Lanthanoids', 'Actinoids', 'Both'],
        items: [
          ['The differentiating electron enters 4f', 0, 'Lanthanoids fill 4f; actinoids fill 5f.'], ['The differentiating electron enters 5f', 1, 'Actinoids are the 5f series.'],
          ['Every element of the series is radioactive', 1, 'All actinoids are radioactive; among the lanthanoids only promethium is.'], ['+3 is the common oxidation state', 2, '+3 is common to both series.'],
          ['Form oxo cations such as MO₂²⁺', 1, 'Actinoids form UO₂²⁺, NpO₂²⁺ and PuO₂²⁺; lanthanoids do not.'], ['Show oxidation states up to +7', 1, 'Np and Pu reach +7.'],
          ['Eu²⁺ and Yb²⁺ are stable +2 ions', 0, 'Eu²⁺ (4f⁷) and Yb²⁺ (4f¹⁴) belong to the lanthanoids.'], ['Ce⁴⁺ is a useful oxidising agent', 0, 'Cerium is a lanthanoid; Ce⁴⁺ is 4f⁰.'],
          ['Core configuration is [Xe]', 0, 'Lanthanoids: [Xe]4fⁿ...; actinoids have an [Rn] core.'], ['Core configuration is [Rn]', 1, 'Actinoids: [Rn]5fⁿ6d⁰⁻²7s².'],
          ['Size decreases steadily along the series', 2, 'Both show a contraction; the actinoid contraction is larger per step.'], ['Higher binding energy of the f electrons, weaker complex formation', 0, '4f electrons are held tightly and are well inside the atom.'],
          ['Includes the transuranium elements', 1, 'Elements after uranium (Z above 92) are actinoids made artificially.'], ['Used in mischmetal for lighter flints', 0, 'Mischmetal is mostly lanthanoid metals with a little iron.'],
          ['Paramagnetic ions with unpaired f electrons', 2, 'Ions with partly filled f subshells in both series are paramagnetic.']
        ]
      }
    ],
    quiz: [
      { t: 'MCQ', topic: 'pos', q: 'Which of the following is not regarded as a transition element?', o: ['Fe', 'Cu', 'Zn', 'Sc'], a: 2, why: 'Zn is 3d¹⁰4s² and its only common ion, Zn²⁺, is 3d¹⁰: the d subshell is full in both, so it does not meet the definition. Cu qualifies through Cu²⁺ (3d⁹).' },
      { t: 'MCQ', topic: 'config', q: 'The outer electronic configuration of chromium (Z = 24) is', o: ['3d⁴4s²', '3d⁵4s¹', '3d⁶4s⁰', '3d³4s³'], a: 1, why: 'One 4s electron moves into 3d to give a half-filled 3d⁵ subshell, which is extra stable: [Ar]3d⁵4s¹.' },
      { t: 'MCQ', topic: 'config', q: 'The electronic configuration of Fe³⁺ (Z of Fe = 26) is', o: ['[Ar]3d⁵', '[Ar]3d³4s²', '[Ar]3d⁶', '[Ar]3d⁴4s¹'], a: 0, why: 'Fe is [Ar]3d⁶4s². Remove the two 4s electrons first and then one 3d electron: [Ar]3d⁵.' },
      { t: 'MCQ', topic: 'ox', q: 'Which element of the first transition series shows the largest number of oxidation states?', o: ['Cr', 'Fe', 'Co', 'Mn'], a: 3, why: 'Manganese shows every state from +2 to +7, using all its 4s and 3d electrons.' },
      { t: 'MCQ', topic: 'mag', q: 'The spin-only magnetic moment of Mn²⁺ (Z of Mn = 25) is', o: ['2.83 BM', '3.87 BM', '4.90 BM', '5.92 BM'], a: 3, why: 'Mn²⁺ is 3d⁵ with five unpaired electrons: $\\mu = \\sqrt{5\\times7} = \\sqrt{35} = 5.92$ BM.' },
      { t: 'MCQ', topic: 'mag', q: 'Which of these ions is colourless in aqueous solution?', o: ['Ti³⁺', 'Cu²⁺', 'Sc³⁺', 'Ni²⁺'], a: 2, why: 'Sc³⁺ is 3d⁰: there is no d electron, so no d-d transition and no visible light absorbed.' },
      { t: 'MCQ', topic: 'emf', q: 'Which metal of the 3d series has a positive standard electrode potential for M²⁺/M?', o: ['Zn', 'Cu', 'Fe', 'Ni'], a: 1, why: 'E° (Cu²⁺/Cu) = +0.34 V. Its high enthalpy of atomisation and ionisation enthalpies are not balanced by the hydration enthalpy of Cu²⁺.' },
      { t: 'MCQ', topic: 'cat', q: 'The catalyst used in the contact process for sulphuric acid is', o: ['finely divided iron', 'V₂O₅', 'finely divided nickel', 'platinum gauze with Rh'], a: 1, why: 'V₂O₅ oxidises SO₂ to SO₃, is reduced to VO₂ and is reoxidised by air. Iron is used in the Haber process, nickel for hydrogenation, platinum for oxidising ammonia.' },
      { t: 'MCQ', topic: 'cat', q: 'According to the Hume-Rothery rule, two metals form a substitutional alloy when their atomic radii differ by less than', o: ['5%', '25%', '50%', '15%'], a: 3, why: 'The rule sets the limit at 15% of the radius of the solvent metal (with similar structure, valence and electronegativity).' },
      { t: 'MCQ', topic: 'cat', q: 'Which of the following is an interstitial compound?', o: ['TiC', 'NaCl', 'CaC₂', 'SiC'], a: 0, why: 'In TiC small carbon atoms occupy holes in the titanium lattice. CaC₂ is an ionic carbide, SiC a covalent network solid and NaCl an ionic compound.' },
      { t: 'MCQ', topic: 'dichrom', q: 'When acidified potassium dichromate acts as an oxidising agent, its colour changes from orange to', o: ['yellow', 'purple', 'green', 'colourless'], a: 2, why: 'Cr₂O₇²⁻ (orange, Cr +6) is reduced to Cr³⁺, which is green. Yellow would be chromate, formed by alkali with no change in oxidation state.' },
      { t: 'MCQ', topic: 'dichrom', q: 'The number of moles of acidified K₂Cr₂O₇ needed to oxidise one mole of ferrous sulphate is', o: ['1/6', '1/5', '6', '1/3'], a: 0, why: 'Cr₂O₇²⁻ + 6Fe²⁺ + 14H⁺ → 2Cr³⁺ + 6Fe³⁺ + 7H₂O: one dichromate takes six electrons, one from each Fe²⁺, so 1/6 mol per mole of Fe²⁺.' },
      { t: 'MCQ', topic: 'perm', q: 'When KMnO₄ acts as an oxidising agent in acid medium, the oxidation state of manganese changes by', o: ['3', '5', '1', '2'], a: 1, why: 'MnO₄⁻ (Mn +7) is reduced to Mn²⁺ (+2): a change of 5, matching MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O.' },
      { t: 'MCQ', topic: 'perm', q: 'Baeyer’s reagent is', o: ['acidified KMnO₄', 'hot concentrated KMnO₄', 'cold, dilute, alkaline KMnO₄', 'K₂MnO₄ in water'], a: 2, why: 'Cold, dilute alkaline KMnO₄ converts alkenes into diols; loss of its purple colour is a test for unsaturation.' },
      { t: 'MCQ', topic: 'perm', q: 'The products of heating potassium permanganate at 513 K are', o: ['K₂MnO₄, MnO₂ and O₂', 'K₂O, MnO and O₂', 'KMnO₂ and O₂', 'Mn₂O₇ and K₂O'], a: 0, why: '2KMnO₄ → K₂MnO₄ + MnO₂ + O₂.' },
      { t: 'MCQ', topic: 'lanth', q: 'The lanthanoid contraction is due to', o: ['poor shielding by 4f electrons', 'an increase in the number of shells', 'poor shielding by 5d electrons', 'a decrease in nuclear charge'], a: 0, why: 'Each added 4f electron shields the outer electrons poorly, so the steadily rising nuclear charge pulls the electron cloud inwards.' },
      { t: 'MCQ', topic: 'lanth', q: 'Which of these hydroxides is the most basic?', o: ['Lu(OH)₃', 'Gd(OH)₃', 'Yb(OH)₃', 'La(OH)₃'], a: 3, why: 'La³⁺ is the largest Ln³⁺ ion, so La–OH is the most ionic bond. Basicity falls from La(OH)₃ to Lu(OH)₃ because of the lanthanoid contraction.' },
      { t: 'MCQ', topic: 'lanth', q: 'The electronic configuration of Eu²⁺ (Eu: [Xe]4f⁷6s²) is', o: ['[Xe]4f⁶', '[Xe]4f⁷', '[Xe]4f⁷6s²', '[Xe]4f⁶5d¹'], a: 1, why: 'Removing the two 6s electrons leaves [Xe]4f⁷, a half-filled f subshell, which is why Eu shows a stable +2 state.' },
      { t: 'MCQ', topic: 'act', q: 'Which actinoid shows the +7 oxidation state?', o: ['Th', 'U', 'Np', 'Ac'], a: 2, why: 'Np and Pu reach +7. Uranium’s highest state is +6, thorium’s +4, and actinium shows only +3.' },
      { t: 'MCQ', topic: 'size', q: 'Which pair of elements has almost identical atomic radii?', o: ['Ti and Zr', 'Zr and Hf', 'Sc and Y', 'Cu and Ag'], a: 1, why: 'Zr (4d) is 160 pm and Hf (5d) is 159 pm: the lanthanoid contraction cancels the increase expected on going down the group.' },
      { t: 'AR', topic: 'mag', as: 'Zinc salts are white, while copper(II) salts are coloured.', re: 'Zn²⁺ has a completely filled 3d¹⁰ subshell, so no d-d transition is possible, while Cu²⁺ (3d⁹) can absorb visible light.', a: 0, why: 'Both are true and R explains A: colour comes from d-d transitions, which are impossible for d¹⁰ Zn²⁺.' },
      { t: 'AR', topic: 'cat', as: 'Interstitial compounds of transition metals have very high melting points.', re: 'Interstitial compounds are ionic compounds.', a: 2, why: 'A is true. R is false: interstitial compounds keep metallic bonding and conductivity; small atoms sit in the holes of the metal lattice. They are neither typical ionic nor typical covalent compounds.' },
      { t: 'AR', topic: 'perm', as: 'Potassium permanganate is used as a primary standard in volumetric analysis.', re: 'Potassium permanganate acts as its own indicator in redox titrations.', a: 3, why: 'A is false: KMnO₄ is not a primary standard (it is not obtained perfectly pure and slowly decomposes, forming MnO₂), so its solution is standardised against oxalic acid. R is true: the first excess drop gives a permanent pink colour.' },
      { t: 'AR', topic: 'ox', as: 'Mn²⁺ is more stable than Mn³⁺.', re: 'Manganese shows the largest number of oxidation states in the 3d series.', a: 1, why: 'Both are true, but R does not explain A. Mn²⁺ is more stable because it has the half-filled 3d⁵ configuration, while Mn³⁺ is 3d⁴.' },

      { t: 'SA', m: 2, topic: 'pos', q: 'Why are Zn, Cd and Hg not regarded as transition elements?', sol: '<p>A transition element has an incomplete d subshell in the atom or in one of its common ions.</p><p>Zn (3d¹⁰4s²), Cd (4d¹⁰5s²) and Hg (5d¹⁰6s²) have <b>completely filled d subshells</b> in the ground state, and their common ions Zn²⁺, Cd²⁺ and Hg²⁺ are also d¹⁰. So they do not satisfy the definition. They are placed and studied with the d-block because their properties continue those of the transition metals.</p>' },
      { t: 'SA', m: 2, topic: 'mag', q: 'Calculate the spin-only magnetic moment of Cr³⁺ (Z of Cr = 24).', sol: '<p>Cr: [Ar]3d⁵4s¹. Cr³⁺: remove the 4s electron and two 3d electrons: <b>[Ar]3d³</b>.</p><p>3d: ↑ | ↑ | ↑ | &nbsp; | &nbsp;, so n = 3.</p><p>$\\mu = \\sqrt{n(n+2)} = \\sqrt{3\\times5} = \\sqrt{15} = $ <b>3.87 BM</b>.</p>' },
      { t: 'SA', m: 2, topic: 'lanth', q: 'What is lanthanoid contraction? What is its cause?', sol: '<p>The steady decrease in atomic and ionic (Ln³⁺) radii of the lanthanoids with increasing atomic number, from La to Lu, is called <b>lanthanoid contraction</b>.</p><p><b>Cause:</b> at each step the nuclear charge increases by one and an electron enters the 4f subshell. The 4f electrons shield the outer electrons poorly, so the effective nuclear charge rises and the electron cloud is pulled closer to the nucleus.</p>' },
      { t: 'SA', m: 2, topic: 'cat', q: 'What are interstitial compounds? Give two examples.', sol: '<p>Compounds formed when small atoms such as H, C, N or B occupy the empty spaces (interstices) in the crystal lattice of a transition metal. They are usually non-stoichiometric, hard, high-melting, chemically inert and conduct electricity like the metal.</p><p>Examples: <b>TiC, Mn₄N, Fe₃H, ZrH₁.₉₂</b> (any two).</p>' },
      { t: 'SA', m: 2, topic: 'perm', q: 'What is Baeyer’s reagent? Write its reaction with ethene.', sol: '<p>Cold, dilute, alkaline potassium permanganate is called Baeyer’s reagent. It oxidises an alkene to a diol; its purple colour disappears and brown MnO₂ forms, so it is used to test for unsaturation.</p><p>3CH₂=CH₂ + 2KMnO₄ + 4H₂O → 3HOCH₂–CH₂OH + 2MnO₂ + 2KOH (ethane-1,2-diol).</p>' },
      { t: 'SA', m: 2, topic: 'emf', q: 'Cr²⁺ is a reducing agent, while Mn³⁺ is an oxidising agent, though both are d⁴. Explain.', sol: '<p>Cr²⁺ (3d⁴) loses an electron to become Cr³⁺ (3d³), which is more stable (half-filled t₂g level in water). E° (Cr³⁺/Cr²⁺) = −0.41 V, so Cr²⁺ readily gives electrons: a <b>reducing agent</b>.</p><p>Mn³⁺ (3d⁴) gains an electron to become Mn²⁺ (3d⁵), the stable half-filled configuration. E° (Mn³⁺/Mn²⁺) = +1.51 V, so Mn³⁺ readily accepts electrons: an <b>oxidising agent</b>.</p>' },
      { t: 'SA', m: 2, topic: 'dichrom', q: 'What is the effect of pH on a solution of potassium dichromate?', sol: '<p>Chromate and dichromate are in equilibrium, and the position depends on pH:</p><p>2CrO₄²⁻ (yellow) + 2H⁺ ⇌ Cr₂O₇²⁻ (orange) + H₂O</p><p>In <b>acid</b> (low pH) the orange dichromate ion predominates; in <b>alkali</b> (high pH) the yellow chromate ion predominates: Cr₂O₇²⁻ + 2OH⁻ → 2CrO₄²⁻ + H₂O. Chromium is +6 in both ions, so the change is not a redox reaction.</p>' },

      { t: 'SA', m: 3, topic: 'config', q: 'Explain why chromium and copper show anomalous electronic configurations.', sol: '<p>Expected: Cr [Ar]3d⁴4s², Cu [Ar]3d⁹4s². Actual: <b>Cr [Ar]3d⁵4s¹</b> and <b>Cu [Ar]3d¹⁰4s¹</b>.</p><ol><li>The 3d and 4s orbitals have very similar energies, so little energy is needed to move one electron from 4s to 3d.</li><li>A half-filled (d⁵) or completely filled (d¹⁰) subshell is extra stable: its electrons are symmetrically distributed.</li><li>Such a subshell also has the maximum exchange energy (the largest number of ways of exchanging parallel-spin electrons), which lowers its energy.</li></ol><p>So one 4s electron moves to 3d, giving the more stable 3d⁵ (Cr) and 3d¹⁰ (Cu) arrangements.</p>' },
      { t: 'SA', m: 3, topic: 'ie', q: 'The first four ionisation enthalpies (kJ mol⁻¹) of Ni are 737, 1753, 3395, 5297 and of Pt are 864, 1791, 2800, 4150. Compare the stability of (i) Ni(II) and Pt(II), (ii) Ni(IV) and Pt(IV).', sol: '<p>(i) Ni → Ni²⁺: 737 + 1753 = <b>2490 kJ mol⁻¹</b>. Pt → Pt²⁺: 864 + 1791 = <b>2655 kJ mol⁻¹</b>. Less energy is needed for Ni²⁺, so <b>Ni(II) compounds are more stable</b> than Pt(II) compounds.</p><p>(ii) Ni → Ni⁴⁺: 737 + 1753 + 3395 + 5297 = <b>11182 kJ mol⁻¹</b>. Pt → Pt⁴⁺: 864 + 1791 + 2800 + 4150 = <b>9605 kJ mol⁻¹</b>. Less energy is needed for Pt⁴⁺, so <b>Pt(IV) compounds are more stable</b> than Ni(IV) compounds (for example K₂[PtCl₆] is well known).</p>' },
      { t: 'SA', m: 3, topic: 'cat', q: 'Why do transition metals and their compounds act as catalysts? Give two examples.', sol: '<ol><li>They have <b>vacant d orbitals of suitable energy</b>, so they can adsorb reactant molecules on their surface by forming weak bonds, which brings the reactants together and weakens their bonds.</li><li>They show <b>variable oxidation states</b>, so they can form unstable intermediate compounds that break down to give products and regenerate the catalyst, providing a path of lower activation energy.</li></ol><p>Examples: V₂O₅ in the contact process (2SO₂ + O₂ ⇌ 2SO₃); finely divided Fe (with Mo) in the Haber process (N₂ + 3H₂ ⇌ 2NH₃); Ni in the hydrogenation of oils.</p>' },
      { t: 'SA', m: 3, topic: 'lanth', q: 'What are the consequences of lanthanoid contraction?', sol: '<ol><li><b>Basicity decreases</b> from La(OH)₃ to Lu(OH)₃: the smaller Ln³⁺ ions polarise OH⁻ more, so the Ln–OH bond becomes more covalent.</li><li><b>Similarity among lanthanoids</b>: their radii differ very little, so their properties are very similar; they occur together and are difficult to separate.</li><li><b>4d and 5d elements of a group have nearly the same radii</b> (Zr 160 pm, Hf 159 pm; Nb and Ta; Mo and W), so these pairs have very similar properties and are hard to separate.</li></ol><p>(Also: the 5d elements are denser and have higher ionisation enthalpies than expected.)</p>' },
      { t: 'SA', m: 3, topic: 'act', q: 'Give any three differences between lanthanoids and actinoids.', sol: '<table><tr><th>Lanthanoids</th><th>Actinoids</th></tr><tr><td>Differentiating electron enters 4f</td><td>Enters 5f</td></tr><tr><td>Mainly +3 (a few +2, +4)</td><td>+3 to +7 (Np, Pu reach +7)</td></tr><tr><td>Do not form oxo cations</td><td>Form oxo cations such as UO₂²⁺, PuO₂²⁺</td></tr><tr><td>Weaker tendency to form complexes; higher binding energy of 4f</td><td>Stronger tendency to form complexes; lower binding energy of 5f</td></tr><tr><td>Only promethium is radioactive</td><td>All are radioactive</td></tr></table><p>(Any three.)</p>' },
      { t: 'SA', m: 3, topic: 'dichrom', q: 'Describe the chromyl chloride test with equations.', sol: '<p>Heat the chloride (e.g. NaCl) with solid K₂Cr₂O₇ and concentrated H₂SO₄. <b>Orange red vapours</b> of chromyl chloride are evolved:</p><p>K₂Cr₂O₇ + 4NaCl + 6H₂SO₄ → 2CrO₂Cl₂ + 2KHSO₄ + 4NaHSO₄ + 3H₂O</p><p>Pass the vapours into NaOH: a yellow solution of sodium chromate forms: CrO₂Cl₂ + 4NaOH → Na₂CrO₄ + 2NaCl + 2H₂O.</p><p>Acidify with acetic acid and add lead acetate: a <b>yellow precipitate of lead chromate</b> confirms chloride: Na₂CrO₄ + (CH₃COO)₂Pb → PbCrO₄ + 2CH₃COONa.</p>' },
      { t: 'SA', m: 3, topic: 'perm', q: '20 mL of 0.05 M oxalic acid is titrated against 0.02 M KMnO₄ in dilute sulphuric acid. Write the ionic equation and find the volume of KMnO₄ used. Why is no separate indicator needed?', sol: '<p>2MnO₄⁻ + 5C₂O₄²⁻ + 16H⁺ → 2Mn²⁺ + 10CO₂ + 8H₂O</p><p>Oxalate = 0.05 × 20 = 1.0 mmol. MnO₄⁻ needed = 1.0 × 2/5 = 0.4 mmol. Volume = 0.4 / 0.02 = <b>20 mL</b>.</p><p>KMnO₄ is purple and its reduced form Mn²⁺ is almost colourless, so the first excess drop gives a permanent pale pink: KMnO₄ is a <b>self-indicator</b>.</p>' },

      { t: 'SA', m: 5, topic: 'dichrom', q: 'How is potassium dichromate prepared from chromite ore? Write its reactions with (i) potassium iodide and (ii) ferrous sulphate in acid medium, and draw the structure of the dichromate ion.', sol: '<p><b>Preparation</b> (ore: chromite, FeCr₂O₄):</p><ol><li>The concentrated ore is roasted with sodium carbonate and quick lime in air at 900 to 1000 °C: 4FeCr₂O₄ + 8Na₂CO₃ + 7O₂ → 8Na₂CrO₄ + 2Fe₂O₃ + 8CO₂. The mass is extracted with water; sodium chromate dissolves and Fe₂O₃ is filtered off.</li><li>The yellow solution is acidified with concentrated H₂SO₄: 2Na₂CrO₄ + H₂SO₄ → Na₂Cr₂O₇ + Na₂SO₄ + H₂O. Sodium sulphate crystallises on concentration and is removed.</li><li>The hot sodium dichromate solution is treated with KCl: Na₂Cr₂O₇ + 2KCl → K₂Cr₂O₇ + 2NaCl. On cooling, less soluble K₂Cr₂O₇ crystallises as orange red crystals.</li></ol><p><b>Reactions</b> (Cr₂O₇²⁻ + 14H⁺ + 6e⁻ → 2Cr³⁺ + 7H₂O):</p><p>(i) Cr₂O₇²⁻ + 6I⁻ + 14H⁺ → 2Cr³⁺ + 3I₂ + 7H₂O</p><p>(ii) Cr₂O₇²⁻ + 6Fe²⁺ + 14H⁺ → 2Cr³⁺ + 6Fe³⁺ + 7H₂O</p><p><b>Structure:</b> two tetrahedral CrO₄ units sharing one oxygen atom; Cr–O–Cr bond angle about 126°; six terminal Cr–O bonds (about 163 pm) and two bridging Cr–O bonds (about 179 pm). (Draw the figure from the topic.)</p>' },
      { t: 'SA', m: 5, topic: 'perm', q: 'Describe the preparation of potassium permanganate from pyrolusite. Draw the structure of the permanganate ion. What happens when KMnO₄ is (i) heated (ii) treated with acidified ferrous sulphate (iii) treated with acidified oxalic acid?', sol: '<p><b>Preparation</b> (ore: pyrolusite, MnO₂):</p><ol><li>Fusion of MnO₂ with KOH in air (or with KNO₃/KClO₃) gives green potassium manganate: 2MnO₂ + 4KOH + O₂ → 2K₂MnO₄ + 2H₂O.</li><li>The manganate is oxidised to permanganate, chemically: 2MnO₄²⁻ + Cl₂ → 2MnO₄⁻ + 2Cl⁻ (or with ozone: 2MnO₄²⁻ + O₃ + H₂O → 2MnO₄⁻ + 2OH⁻ + O₂), or electrolytically: at the anode 2MnO₄²⁻ → 2MnO₄⁻ + 2e⁻, at the cathode 2H⁺ + 2e⁻ → H₂.</li><li>The purple solution is evaporated to give dark purple crystals of KMnO₄.</li></ol><p><b>Structure:</b> MnO₄⁻ is tetrahedral, Mn +7 (3d⁰), with Mn–O π bonding; diamagnetic. (Draw Mn at the centre with four O atoms at the corners of a tetrahedron, one carrying the negative charge in one resonance form.)</p><p>(i) 2KMnO₄ → K₂MnO₄ + MnO₂ + O₂ (513 K)</p><p>(ii) 2MnO₄⁻ + 10Fe²⁺ + 16H⁺ → 2Mn²⁺ + 10Fe³⁺ + 8H₂O</p><p>(iii) 2MnO₄⁻ + 5C₂O₄²⁻ + 16H⁺ → 2Mn²⁺ + 10CO₂ + 8H₂O (warm, about 60 °C)</p>' },
      { t: 'SA', m: 5, topic: 'mag', q: 'Explain (i) why transition elements show variable oxidation states and (ii) their magnetic properties, giving the spin-only formula. Calculate the spin-only magnetic moments of Ti³⁺, Fe²⁺ and Mn²⁺ (Z: Ti 22, Fe 26, Mn 25).', sol: '<p><b>(i) Variable oxidation states.</b> The (n − 1)d and ns electrons have very similar energies, so different numbers of them can take part in bond formation. The number of states rises from Sc (+3 only) to Mn (+2 to +7) and then falls (Zn +2 only). Highest states occur in oxides and fluorides (MnO₄⁻, Cr₂O₇²⁻). Stability depends on configuration: Mn²⁺ (3d⁵) and Fe³⁺ (3d⁵) are stable.</p><p><b>(ii) Magnetic properties.</b> Substances with unpaired electrons are <b>paramagnetic</b> (attracted into a magnetic field); those with all electrons paired are <b>diamagnetic</b> (repelled). Fe, Co and Ni are ferromagnetic. Most transition metal ions are paramagnetic. Spin-only moment: $\\mu = \\sqrt{n(n+2)}$ BM, n = number of unpaired electrons.</p><p><b>Calculations:</b></p><ul><li>Ti³⁺: [Ar]3d¹, n = 1: $\\mu = \\sqrt{3} = 1.73$ BM</li><li>Fe²⁺: [Ar]3d⁶, n = 4: $\\mu = \\sqrt{24} = 4.90$ BM</li><li>Mn²⁺: [Ar]3d⁵, n = 5: $\\mu = \\sqrt{35} = 5.92$ BM</li></ul>' },
      { t: 'SA', m: 5, topic: 'lanth', q: 'Write an account of the lanthanoids: position, electronic configuration, oxidation states, and the cause and consequences of the lanthanoid contraction.', sol: '<p><b>Position:</b> the 14 elements Ce (58) to Lu (71), following La, in group 3, period 6; placed in a separate row below the periodic table. 4f series.</p><p><b>Configuration:</b> [Xe]4f¹⁻¹⁴5d⁰⁻¹6s² (e.g. Ce 4f¹5d¹6s², Eu 4f⁷6s², Gd 4f⁷5d¹6s², Lu 4f¹⁴5d¹6s²).</p><p><b>Oxidation states:</b> common +3. Also +2 for Eu²⁺ (4f⁷) and Yb²⁺ (4f¹⁴), and +4 for Ce⁴⁺ (4f⁰) and Tb⁴⁺ (4f⁷), when an empty, half-filled or full f subshell results.</p><p><b>Lanthanoid contraction:</b> the steady decrease in atomic and ionic radii from La to Lu. <b>Cause:</b> nuclear charge increases by one at each step while the added electron enters 4f; 4f electrons shield poorly, so the effective nuclear charge on the outer electrons increases and the atom shrinks.</p><p><b>Consequences:</b> (1) basicity of Ln(OH)₃ decreases from La(OH)₃ to Lu(OH)₃; (2) lanthanoids are very similar and hard to separate; (3) 4d and 5d elements of the same group have nearly equal radii (Zr 160 pm, Hf 159 pm), so pairs like Zr and Hf are very alike.</p>' }
    ],
    cards: [
      ['Transition element (definition)', 'Incomplete d subshell in the atom or in a common ion.'],
      ['Four d series', '3d Sc–Zn; 4d Y–Cd; 5d La, Hf–Hg; 6d Ac, Rf–Cn.'],
      ['Why Zn, Cd, Hg are not transition elements', 'd¹⁰ in the atom and in M²⁺.'],
      ['General configuration of d-block', '(n − 1)d¹⁻¹⁰ ns¹⁻², n = 4 to 7.'],
      ['Cr and Cu', 'Cr [Ar]3d⁵4s¹, Cu [Ar]3d¹⁰4s¹: half-filled and full d are extra stable.'],
      ['Forming 3d ions', 'Remove 4s electrons first: Fe²⁺ 3d⁶, Fe³⁺ 3d⁵.'],
      ['Radius across 3d series', 'Falls to about Cr, then nearly constant; slight rise at Cu, Zn.'],
      ['Ni(II) vs Pt(II), Ni(IV) vs Pt(IV)', 'IE sums: Ni²⁺ 2490, Pt²⁺ 2655; Ni⁴⁺ 11182, Pt⁴⁺ 9605 kJ mol⁻¹. Ni(II) and Pt(IV) are more stable.'],
      ['Most oxidation states in 3d', 'Mn: +2 to +7.'],
      ['Only positive E° (M²⁺/M) in 3d', 'Cu, +0.34 V: no H₂ from dilute acids.'],
      ['Cr²⁺ vs Mn³⁺', 'Cr²⁺ reducing (→ d³); Mn³⁺ oxidising (→ d⁵).'],
      ['Spin-only formula', '$\\mu = \\sqrt{n(n+2)}$ BM: 1.73, 2.83, 3.87, 4.90, 5.92 for n = 1 to 5.'],
      ['Why ions are coloured', 'd-d transitions; colour seen is complementary; d⁰ and d¹⁰ colourless.'],
      ['Why good catalysts', 'Vacant d orbitals and variable oxidation states. V₂O₅, Fe, Ni, Pt.'],
      ['Hume-Rothery rule', 'Radii differ by less than 15%: alloy forms.'],
      ['Interstitial compounds', 'TiC, Mn₄N, Fe₃H; hard, high melting, conducting, inert, non-stoichiometric.'],
      ['K₂Cr₂O₇ from chromite', 'Roast with Na₂CO₃ (Na₂CrO₄) → H₂SO₄ (Na₂Cr₂O₇) → KCl (K₂Cr₂O₇).'],
      ['Dichromate in acid', 'Cr₂O₇²⁻ + 14H⁺ + 6e⁻ → 2Cr³⁺ + 7H₂O; orange to green.'],
      ['Chromate/dichromate and pH', '2CrO₄²⁻ + 2H⁺ ⇌ Cr₂O₇²⁻ + H₂O; yellow in alkali, orange in acid.'],
      ['Chromyl chloride test', 'Cl⁻ + K₂Cr₂O₇ + conc. H₂SO₄ → orange red CrO₂Cl₂; then yellow PbCrO₄.'],
      ['KMnO₄ from pyrolusite', 'MnO₂ + KOH + air → K₂MnO₄ (green) → oxidise (Cl₂, O₃ or anode) → KMnO₄.'],
      ['Permanganate in acid / neutral', 'Acid: → Mn²⁺, 5e⁻. Neutral: → MnO₂, 3e⁻.'],
      ['KMnO₄ on heating', '2KMnO₄ → K₂MnO₄ + MnO₂ + O₂ (513 K).'],
      ['Baeyer’s reagent', 'Cold dilute alkaline KMnO₄; alkene → diol; test for unsaturation.'],
      ['Lanthanoid contraction: cause', 'Poor shielding by 4f electrons.'],
      ['Lanthanoid contraction: consequences', 'Ln(OH)₃ basicity falls; lanthanoids alike; Zr ≈ Hf.'],
      ['Stable +2 and +4 lanthanoid ions', 'Eu²⁺ (4f⁷), Yb²⁺ (4f¹⁴); Ce⁴⁺ (4f⁰), Tb⁴⁺ (4f⁷).'],
      ['Actinoids at a glance', 'Th to Lr; [Rn]5f⁰⁻¹⁴6d⁰⁻²7s²; +3 to +7; UO₂²⁺; all radioactive.']
    ],
    exam: {
      intro: 'Unit 4 carries a steady share of the Volume 1 marks. Expect one or two one-mark questions from it, a short answer or two (magnetic moment, a “give reason” on oxidation states or electrode potentials, lanthanoid contraction) and a 5-mark question on K₂Cr₂O₇ or KMnO₄. The equations are where marks are won or lost: learn them balanced, with conditions, and check charges.',
      steps: [
        'For every magnetic moment question write three lines: configuration of the ion (4s removed first), boxes with n, then $\\mu = \\sqrt{n(n+2)}$ with the number. Give the unit, BM.',
        'For “give reason” questions on oxidation states or E°, name the configuration (d⁵, d¹⁰, d³) that makes one ion stable, then quote the E° value if you know it.',
        'For the K₂Cr₂O₇ and KMnO₄ long answers, write the preparation as numbered steps, each with its balanced equation and condition, then the half-reaction, then the reactions asked.',
        'For lanthanoid contraction, give definition, cause and at least three consequences in separate numbered points.',
        'For the comparison of lanthanoids and actinoids, a two-column table with four or five rows earns full marks quickly.'
      ],
      present: [
        'Draw the chromate and dichromate ions (with 126° marked) and the permanganate ion neatly; label oxidation states.',
        'Write ionic equations with charges and check that both atoms and charges balance.',
        'Underline colour changes: orange to green (dichromate), purple to colourless (permanganate in acid), brown MnO₂ (neutral).',
        'In magnetic moment answers, box the final value with its unit.'
      ],
      traps: [
        'Writing Fe²⁺ as [Ar]3d⁴4s²: the 4s electrons leave first.',
        'Using 7H⁺ for dichromate or 4H⁺ for permanganate in the half-reactions (correct: 14H⁺ and 8H⁺).',
        'Calling the chromate to dichromate change a redox reaction.',
        'Saying KMnO₄ is coloured because of d-d transitions (it is d⁰: charge transfer).',
        'Saying basicity of Ln(OH)₃ increases from La to Lu.',
        'Acidifying KMnO₄ with HCl in a titration answer.'
      ],
      plan: [
        ['Day 1', 'Position, configurations with the Cr and Cu exceptions, radius and ionisation enthalpy (the Ni and Pt comparison). Sort lab: which kind of element.'],
        ['Day 2', 'Oxidation states, electrode potentials, magnetic moments and colour. Magnetic moment calculator and the dia/para sort until both are automatic.'],
        ['Day 3', 'Catalysis, alloys, interstitial compounds; then K₂Cr₂O₇ and KMnO₄: preparations, structures and equations. Balancing lab, ordering lab and the stoichiometry calculator.'],
        ['Day 4', 'Lanthanoids, contraction and its consequences, actinoids and the comparison table; lanthanoid sort lab; then all practice questions on paper and the memory cards.']
      ]
    }
  };
})();
