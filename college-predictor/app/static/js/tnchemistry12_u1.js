/* Chemistry Studio (TN Class 12), Unit 1: Metallurgy (Volume 1). Data for tnchemistry12_core.js. */
(function () {
  'use strict';
  var SUP = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻' };
  function fm(x, d) { var p = Math.pow(10, d == null ? 2 : d), v = Math.round(x * p) / p; if (v === 0) v = 0; return String(v).replace('-', '−'); }
  function sup(n) { return String(n).split('').map(function (c) { return SUP[c] || c; }).join(''); }
  function sci(x, d) { if (x === 0) return '0'; var e = Math.floor(Math.log(Math.abs(x)) / Math.LN10), m = x / Math.pow(10, e); if (Math.abs(+m.toFixed(d == null ? 2 : d)) >= 10) { m /= 10; e += 1; } return e === 0 ? fm(m, d == null ? 2 : d) : fm(m, d == null ? 2 : d) + ' × 10' + sup(e); }
  function sgn(x, d) { return (x > 0 ? '+' : '') + fm(x, d); }
  var FARADAY = 96500;   /* the TN book rounds F to 96500 C mol⁻¹ */

  /* Approximate Ellingham lines, ΔG° in kJ per mole of O₂ against T in kelvin, built from standard ΔH° and ΔS° values
     (slope = −ΔS°, with the slope change where the metal melts or boils). Good to within a few tens of kJ: they show the shapes
     and the crossing points the way the textbook diagram does, not data for research. */
  var ELL = [
    { k: 'CO2C', lab: 'C → CO₂', eq: 'C + O₂ → CO₂', col: '#5A6278', g: function (T) { return -393.5 - 0.003 * T; } },
    { k: 'CO', lab: 'C → CO', eq: '2C + O₂ → 2CO', col: '#FF6B0A', g: function (T) { return -221 - 0.179 * T; } },
    { k: 'CO2', lab: 'CO → CO₂', eq: '2CO + O₂ → 2CO₂', col: '#C23A3A', g: function (T) { return -566 + 0.173 * T; } },
    { k: 'FeO', lab: 'Fe → FeO', eq: '2Fe + O₂ → 2FeO', col: '#0E3A8A', g: function (T) { return -544 + 0.138 * T; } },
    { k: 'ZnO', lab: 'Zn → ZnO', eq: '2Zn + O₂ → 2ZnO', col: '#1F8B5C', g: function (T) { return T <= 1180 ? -700.9 + 0.201 * T : -463.7 + 0.418 * (T - 1180); } },
    { k: 'Cr2O3', lab: 'Cr → Cr₂O₃', eq: '⁴⁄₃Cr + O₂ → ⅔Cr₂O₃', col: '#8A5A00', g: function (T) { return -759.8 + 0.183 * T; } },
    { k: 'Al2O3', lab: 'Al → Al₂O₃', eq: '⁴⁄₃Al + O₂ → ⅔Al₂O₃', col: '#071A44', g: function (T) { return T <= 933 ? -1117 + 0.209 * T : -922 + 0.224 * (T - 933); } }
  ];
  function ell(k) { return ELL.filter(function (l) { return l.k === k; })[0]; }
  function cross(a, b, lo, hi) {   /* temperature where two Ellingham lines meet, by bisection between lo and hi */
    var f = function (T) { return ell(a).g(T) - ell(b).g(T); }, x0 = lo, x1 = hi;
    if (f(x0) * f(x1) > 0) return null;
    for (var i = 0; i < 60; i++) { var m = (x0 + x1) / 2; if (f(x0) * f(m) <= 0) x1 = m; else x0 = m; }
    return (x0 + x1) / 2;
  }

  /* atomic masses and ore minerals for the ore calculator */
  var AM = { Fe: 55.85, O: 16.00, C: 12.01, S: 32.07, Zn: 65.38, Pb: 207.2, Cu: 63.55, Al: 26.98, Ag: 107.87, Hg: 200.59, Sn: 118.71 };
  var MINS = [
    { name: 'haematite', f: 'Fe₂O₃', metal: 'iron', M: 'Fe', n: 2, parts: [['Fe', 2], ['O', 3]] },
    { name: 'magnetite', f: 'Fe₃O₄', metal: 'iron', M: 'Fe', n: 3, parts: [['Fe', 3], ['O', 4]] },
    { name: 'siderite', f: 'FeCO₃', metal: 'iron', M: 'Fe', n: 1, parts: [['Fe', 1], ['C', 1], ['O', 3]] },
    { name: 'zinc blende', f: 'ZnS', metal: 'zinc', M: 'Zn', n: 1, parts: [['Zn', 1], ['S', 1]] },
    { name: 'calamine', f: 'ZnCO₃', metal: 'zinc', M: 'Zn', n: 1, parts: [['Zn', 1], ['C', 1], ['O', 3]] },
    { name: 'zincite', f: 'ZnO', metal: 'zinc', M: 'Zn', n: 1, parts: [['Zn', 1], ['O', 1]] },
    { name: 'galena', f: 'PbS', metal: 'lead', M: 'Pb', n: 1, parts: [['Pb', 1], ['S', 1]] },
    { name: 'copper glance', f: 'Cu₂S', metal: 'copper', M: 'Cu', n: 2, parts: [['Cu', 2], ['S', 1]] },
    { name: 'cuprite', f: 'Cu₂O', metal: 'copper', M: 'Cu', n: 2, parts: [['Cu', 2], ['O', 1]] },
    { name: 'copper pyrites', f: 'CuFeS₂', metal: 'copper', M: 'Cu', n: 1, parts: [['Cu', 1], ['Fe', 1], ['S', 2]] },
    { name: 'argentite', f: 'Ag₂S', metal: 'silver', M: 'Ag', n: 2, parts: [['Ag', 2], ['S', 1]] },
    { name: 'cinnabar', f: 'HgS', metal: 'mercury', M: 'Hg', n: 1, parts: [['Hg', 1], ['S', 1]] },
    { name: 'cassiterite (tin stone)', f: 'SnO₂', metal: 'tin', M: 'Sn', n: 1, parts: [['Sn', 1], ['O', 2]] },
    { name: 'alumina from bauxite', f: 'Al₂O₃', metal: 'aluminium', M: 'Al', n: 2, parts: [['Al', 2], ['O', 3]] }
  ];
  function molar(m) { return m.parts.reduce(function (a, p) { return a + AM[p[0]] * p[1]; }, 0); }
  function atomsText(m) { return m.parts.map(function (p) { return p[0] + ' = ' + fm(AM[p[0]], 2); }).join(', '); }

  /* drawing helpers (brand palette) */
  var INK = '#071A44', NAVY = '#0E3A8A', OR = '#FF6B0A', MUT = '#5A6278', GRN = '#1F8B5C', RED = '#C23A3A', LINE = '#E8DFC8';
  var F = 'font-family="Plus Jakarta Sans, sans-serif"';
  function r1(v) { return Math.round(v * 10) / 10; }
  function frame(w, h) { return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg" ' + F + ' font-size="12"><rect x="1" y="1" width="' + (w - 2) + '" height="' + (h - 2) + '" rx="12" fill="#FFFDF7" stroke="' + LINE + '"/>'; }
  function ln(x1, y1, x2, y2, c, w, dash) { return '<line x1="' + r1(x1) + '" y1="' + r1(y1) + '" x2="' + r1(x2) + '" y2="' + r1(y2) + '" stroke="' + (c || INK) + '" stroke-width="' + (w || 2) + '"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'; }
  function tx(x, y, s, o) { o = o || {}; return '<text x="' + r1(x) + '" y="' + r1(y) + '"' + (o.mid ? ' text-anchor="middle"' : o.end ? ' text-anchor="end"' : '') + (o.b ? ' font-weight="700"' : '') + (o.i ? ' font-style="italic"' : '') + ' fill="' + (o.c || INK) + '"' + (o.fs ? ' font-size="' + o.fs + '"' : '') + (o.rot ? ' transform="rotate(' + o.rot + ' ' + r1(x) + ' ' + r1(y) + ')"' : '') + '>' + s + '</text>'; }
  function head(x1, y1, x2, y2, c, h) { var a = Math.atan2(y2 - y1, x2 - x1); h = h || 8; return '<polygon points="' + r1(x2) + ',' + r1(y2) + ' ' + r1(x2 - h * Math.cos(a - 0.42)) + ',' + r1(y2 - h * Math.sin(a - 0.42)) + ' ' + r1(x2 - h * Math.cos(a + 0.42)) + ',' + r1(y2 - h * Math.sin(a + 0.42)) + '" fill="' + (c || INK) + '"/>'; }
  function arr(x1, y1, x2, y2, c, w) { return ln(x1, y1, x2, y2, c, w) + head(x1, y1, x2, y2, c); }
  function box(x, y, w, h, fill, stroke, rx) { return '<rect x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(w) + '" height="' + r1(h) + '" rx="' + (rx == null ? 8 : rx) + '" fill="' + (fill || '#fff') + '" stroke="' + (stroke || LINE) + '" stroke-width="1.5"/>'; }
  function poly(pts, fill, stroke, w) { return '<polygon points="' + pts.map(function (p) { return r1(p[0]) + ',' + r1(p[1]); }).join(' ') + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || INK) + '" stroke-width="' + (w || 2) + '"/>'; }
  function pl(pts, c, w, dash) { return '<polyline points="' + pts.map(function (p) { return r1(p[0]) + ',' + r1(p[1]); }).join(' ') + '" fill="none" stroke="' + (c || INK) + '" stroke-width="' + (w || 2) + '"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + ' stroke-linejoin="round"/>'; }
  function dot(x, y, r, c) { return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + (r || 3) + '" fill="' + (c || INK) + '"/>'; }
  function ring(x, y, r, c, fill) { return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r + '" fill="' + (fill || 'none') + '" stroke="' + (c || INK) + '" stroke-width="1.4"/>'; }

  /* 1. the steps of metallurgy as a flow chart */
  var FIG_FLOW = (function () {
    var s = frame(600, 300), cols = [
      [['Ore from', 'the mine'], ['crushed and', 'powdered']],
      [['1. Concen-', 'tration'], ['gravity', 'froth flotation', 'magnetic', 'leaching']],
      [['2. Conversion', 'to oxide'], ['roasting', '(sulphide ores)', 'calcination', '(carbonates)']],
      [['3. Reduction'], ['smelting, C, CO', 'H₂, Al, Mg, Ca', 'auto-reduction', 'electrolysis']],
      [['4. Refining'], ['distillation', 'liquation', 'electrolytic', 'zone refining', 'Mond, van Arkel']]
    ];
    s += tx(300, 28, 'From ore to pure metal: the four stages of extraction', { mid: 1, b: 1, c: NAVY, fs: 14 });
    cols.forEach(function (c, i) {
      var x = 14 + i * 116, w = 104;
      s += box(x, 50, w, 170, i === 0 ? '#F4F1E8' : '#fff', i === 0 ? LINE : NAVY);
      s += '<rect x="' + x + '" y="50" width="' + w + '" height="36" rx="8" fill="' + (i === 0 ? MUT : NAVY) + '"/>';
      c[0].forEach(function (t, j) { s += tx(x + w / 2, (c[0].length > 1 ? 65 : 72) + j * 14, t, { mid: 1, b: 1, c: '#fff', fs: 11 }); });
      c[1].forEach(function (t, j) { s += tx(x + w / 2, 108 + j * 19, t, { mid: 1, fs: 10.5, c: INK }); });
      if (i < 4) s += arr(x + w + 1, 135, x + 115, 135, OR, 2);
    });
    s += box(150, 238, 300, 44, '#FFF3EA', OR);
    s += tx(300, 256, 'Gangue is removed first; the metal is then freed', { mid: 1, fs: 11, c: INK });
    s += tx(300, 272, 'from its compound and finally purified.', { mid: 1, fs: 11, c: INK });
    return s + '</svg>';
  })();

  /* 2. froth flotation cell */
  var FIG_FROTH = (function () {
    var s = frame(600, 330);
    s += tx(300, 26, 'Froth flotation (sulphide ores such as galena, zinc blende)', { mid: 1, b: 1, c: NAVY, fs: 14 });
    /* tank */
    s += poly([[150, 70], [150, 290], [390, 290], [390, 70]], 'none', INK, 2.4);
    s += '<rect x="152" y="120" width="236" height="168" fill="#E6EEF9"/>';   /* water + ore pulp */
    s += '<rect x="152" y="86" width="236" height="34" fill="#FFF7E0"/>';   /* froth layer */
    for (var i = 0; i < 14; i++) { s += ring(162 + i * 16.5, 103 + (i % 2 ? 6 : -4), 7, MUT, '#FFFDF7'); }
    [[175, 100], [205, 108], [240, 98], [280, 106], [318, 99], [352, 107]].forEach(function (p) { s += dot(p[0], p[1], 3.2, INK); });
    /* stirrer */
    s += ln(270, 46, 270, 230, INK, 3) + poly([[240, 230], [300, 230], [292, 242], [248, 242]], MUT, INK, 1.5);
    s += tx(278, 56, 'rotating agitator', { fs: 11, c: MUT });
    /* air inlet */
    s += arr(70, 260, 178, 260, NAVY, 2.4) + tx(30, 252, 'compressed air', { fs: 11, c: NAVY, b: 1 });
    [[200, 240], [215, 210], [232, 180], [250, 152], [330, 200], [345, 165], [312, 140]].forEach(function (p) { s += ring(p[0], p[1], 4, NAVY); });
    /* gangue at bottom */
    for (var g = 0; g < 18; g++) s += '<rect x="' + (160 + g * 12.5) + '" y="' + (276 + (g % 3)) + '" width="7" height="6" fill="#B89A6A"/>';
    /* froth overflow */
    s += pl([[390, 88], [430, 88], [450, 120]], INK, 2) + arr(430, 100, 470, 140, OR, 2.2);
    s += tx(470, 160, 'froth with ore', { b: 1, c: OR, fs: 12 }) + tx(470, 176, 'particles is', { c: OR, fs: 11 }) + tx(470, 191, 'skimmed off', { c: OR, fs: 11 });
    /* labels */
    s += ln(388, 100, 410, 62, MUT, 1) + tx(412, 58, 'froth: ore + oil', { fs: 11, c: INK });
    s += ln(388, 200, 430, 225, MUT, 1) + tx(432, 230, 'water + pine oil', { fs: 11, c: INK }) + tx(432, 245, '+ xanthate (collector)', { fs: 11, c: INK });
    s += ln(160, 280, 110, 300, MUT, 1) + tx(20, 312, 'gangue, wetted by water, sinks', { fs: 11, c: INK });
    s += tx(20, 110, 'powdered ore', { fs: 11, c: INK }) + tx(20, 125, 'mixed with water', { fs: 11, c: INK }) + arr(100, 118, 150, 130, MUT, 1.4);
    return s + '</svg>';
  })();

  /* 3. magnetic separation */
  var FIG_MAG = (function () {
    var s = frame(600, 290);
    s += tx(300, 26, 'Magnetic separation (wolframite from tin stone)', { mid: 1, b: 1, c: NAVY, fs: 14 });
    /* hopper */
    s += poly([[80, 50], [160, 50], [130, 92], [110, 92]], '#F4F1E8', INK, 2) + tx(120, 44, 'powdered ore', { mid: 1, fs: 11 });
    [[105, 98], [118, 104], [128, 100], [112, 110]].forEach(function (p, i) { s += dot(p[0], p[1], 3, i % 2 ? '#B89A6A' : INK); });
    /* belt and rollers */
    s += '<circle cx="110" cy="140" r="24" fill="#fff" stroke="' + INK + '" stroke-width="2"/>' + tx(110, 144, 'roller', { mid: 1, fs: 10, c: MUT });
    s += '<circle cx="420" cy="140" r="30" fill="#E6EEF9" stroke="' + NAVY + '" stroke-width="2.5"/>' + tx(420, 137, 'magnetic', { mid: 1, fs: 10, c: NAVY, b: 1 }) + tx(420, 150, 'roller', { mid: 1, fs: 10, c: NAVY, b: 1 });
    s += ln(110, 116, 420, 110, INK, 2) + ln(110, 164, 420, 170, INK, 2);
    s += arr(220, 102, 300, 101, MUT, 1.4) + tx(260, 94, 'belt moves', { mid: 1, fs: 10, c: MUT });
    [150, 185, 230, 275, 330, 370].forEach(function (x, i) { s += dot(x, 116 - 6 * (x - 110) / 310 - 4, 3.2, i % 2 ? '#B89A6A' : INK); });
    /* falling streams */
    s += '<path d="M450 135 C 470 160, 470 190, 452 228" fill="none" stroke="' + INK + '" stroke-width="1.6" stroke-dasharray="4 3"/>';
    [[462, 165], [465, 190], [458, 212]].forEach(function (p) { s += dot(p[0], p[1], 3.2, INK); });
    s += '<path d="M452 116 C 510 120, 545 160, 560 228" fill="none" stroke="#B89A6A" stroke-width="1.6" stroke-dasharray="4 3"/>';
    [[510, 130], [535, 160], [552, 195]].forEach(function (p) { s += dot(p[0], p[1], 3.2, '#B89A6A'); });
    /* bins */
    s += poly([[420, 232], [420, 268], [482, 268], [482, 232]], '#fff', INK, 1.8) + poly([[520, 232], [520, 268], [585, 268], [585, 232]], '#fff', INK, 1.8);
    s += tx(451, 254, 'magnetic', { mid: 1, fs: 10, b: 1 }) + tx(552, 254, 'non-', { mid: 1, fs: 10, b: 1 }) + tx(552, 265, 'magnetic', { mid: 1, fs: 10, b: 1 });
    s += tx(40, 210, '● magnetic particles (wolframite, chromite)', { fs: 11, c: INK }) + tx(40, 230, '● non-magnetic particles (tin stone, silica)', { fs: 11, c: '#8A6A3A' });
    s += tx(40, 258, 'Magnetic particles cling to the magnetic roller and', { fs: 11, c: MUT }) + tx(40, 274, 'drop close to it; the rest are thrown farther.', { fs: 11, c: MUT });
    return s + '</svg>';
  })();

  /* 4. blast furnace for iron */
  var FIG_BLAST = (function () {
    var s = frame(600, 440);
    s += tx(300, 24, 'Smelting of iron in a blast furnace (temperatures approximate)', { mid: 1, b: 1, c: NAVY, fs: 13 });
    var L = [[150, 60], [130, 120], [110, 260], [120, 330], [130, 400]], Rr = [[250, 60], [270, 120], [290, 260], [280, 330], [270, 400]];
    s += '<polygon points="' + L.concat(Rr.slice().reverse()).map(function (p) { return p.join(','); }).join(' ') + '" fill="#FFF3EA" stroke="' + INK + '" stroke-width="3"/>';
    /* zone tints */
    s += '<polygon points="122,330 278,330 270,400 130,400" fill="#FFD9BF"/>';
    s += '<rect x="131" y="372" width="138" height="27" fill="#5A6278"/>' + tx(200, 390, 'molten iron', { mid: 1, fs: 11, b: 1, c: '#fff' });
    s += '<rect x="126" y="352" width="148" height="20" fill="#C9B98E"/>' + tx(200, 366, 'molten slag', { mid: 1, fs: 11, b: 1, c: INK });
    /* charge input */
    s += poly([[170, 40], [230, 40], [215, 58], [185, 58]], '#F4F1E8', INK, 1.6);
    s += arr(200, 34 - 2, 200, 70, OR, 2) + tx(310, 46, 'charge: haematite + coke', { fs: 11, b: 1, c: OR }) + tx(310, 61, '+ limestone, from the top', { fs: 11, c: OR });
    /* waste gas */
    s += ln(250, 75, 300, 75, INK, 2) + arr(300, 75, 330, 90, MUT, 1.6) + tx(334, 96, 'waste gases (CO, CO₂, N₂)', { fs: 11, c: MUT });
    /* tuyeres */
    s += arr(40, 318, 118, 318, RED, 3) + arr(360, 318, 282, 318, RED, 3) + tx(18, 306, 'hot air', { fs: 11, b: 1, c: RED }) + tx(338, 306, 'hot air', { fs: 11, b: 1, c: RED });
    /* taps */
    s += ln(274, 362, 330, 362, INK, 2) + tx(334, 366, 'slag out', { fs: 11, c: INK });
    s += ln(270, 388, 330, 388, INK, 2) + tx(334, 392, 'iron (pig iron) out', { fs: 11, c: INK });
    /* zone text inside (left) and reactions (right) */
    var Z = [
      [110, 'about 500–900 K', ['3Fe₂O₃ + CO → 2Fe₃O₄ + CO₂', 'Fe₃O₄ + CO → 3FeO + CO₂'], 'CO reduces Fe₂O₃'],
      [180, 'about 900–1500 K', ['CaCO₃ → CaO + CO₂', 'CaO + SiO₂ → CaSiO₃ (slag)', 'CO₂ + C → 2CO'], 'flux removes silica'],
      [262, 'about 1500–2000 K', ['FeO + C → Fe + CO', 'C + O₂ → CO₂ (near tuyeres)'], 'coke reduces FeO, iron melts']
    ];
    Z.forEach(function (z) {
      s += tx(200, z[0], z[1], { mid: 1, fs: 11, b: 1, c: NAVY });
      s += tx(200, z[0] + 15, z[3], { mid: 1, fs: 10, c: MUT });
      s += ln(292, z[0] - 4, 384, z[0] - 4, LINE, 1.2, '3 3');
      z[2].forEach(function (r, j) { s += tx(388, z[0] + j * 16, r, { fs: 11, c: INK }); });
    });
    s += ln(116, 145, 286, 145, LINE, 1.2, '4 3') + ln(112, 228, 290, 228, LINE, 1.2, '4 3');
    s += tx(20, 424, 'Iron ore + coke + limestone go in at the top; hot air enters through the tuyeres; slag floats on molten iron.', { fs: 10.5, c: MUT });
    return s + '</svg>';
  })();

  /* 5. the Ellingham diagram: approximate lines from ELL */
  var FIG_ELL = (function () {
    var W = 600, H = 470, x0 = 82, x1 = 500, y0 = 50, y1 = 400, T0 = 300, T1 = 2000, G0 = 0, G1 = -1100;
    var X = function (T) { return x0 + (T - T0) / (T1 - T0) * (x1 - x0); }, Y = function (g) { return y0 + (g - G0) / (G1 - G0) * (y1 - y0); };
    var s = frame(W, H);
    s += tx(300, 26, 'Ellingham diagram: ΔG° for forming oxides (per mole of O₂)', { mid: 1, b: 1, c: NAVY, fs: 13 });
    for (var g = 0; g >= -1000; g -= 200) { s += ln(x0, Y(g), x1, Y(g), '#EFE8D6', 1) + tx(x0 - 6, Y(g) + 4, String(g).replace('-', '−'), { end: 1, fs: 11, c: MUT }); }
    [500, 1000, 1500, 2000].forEach(function (T) { s += ln(X(T), y0, X(T), y1, '#EFE8D6', 1) + tx(X(T), y1 + 16, String(T), { mid: 1, fs: 11, c: MUT }); });
    s += ln(x0, y0, x0, y1, INK, 1.6) + ln(x0, y1, x1, y1, INK, 1.6);
    s += tx(291, y1 + 36, 'Temperature / K', { mid: 1, fs: 12, b: 1, c: INK });
    s += tx(26, 225, 'ΔG° / kJ per mol O₂', { mid: 1, fs: 12, b: 1, c: INK, rot: -90 });
    var show = ['CO2C', 'CO', 'CO2', 'FeO', 'ZnO', 'Al2O3'], lab = { CO2C: 'C → CO₂', CO: 'C → CO', CO2: 'CO → CO₂', FeO: 'Fe → FeO', ZnO: 'Zn → ZnO', Al2O3: 'Al → Al₂O₃' };
    var endT = { ZnO: 1900 }, dy = { CO2: -3, FeO: 6, ZnO: 0, CO2C: 0, CO: 0, Al2O3: 0 };
    show.forEach(function (k) {
      var L = ell(k), pts = [], Te = endT[k] || T1;
      for (var T = T0; T <= Te + 0.1; T += 25) pts.push([X(T), Y(L.g(T))]);
      s += pl(pts, L.col, k === 'CO' ? 3 : 2.4);
      s += tx(X(Te) + 6, Y(L.g(Te)) + 4 + dy[k], lab[k], { fs: 12, b: 1, c: L.col });
    });
    /* phase changes */
    s += dot(X(1180), Y(ell('ZnO').g(1180)), 3.5, GRN) + tx(X(1180) + 8, Y(ell('ZnO').g(1180)) + 16, 'Zn boils (1180 K)', { fs: 10, c: GRN });
    s += dot(X(933), Y(ell('Al2O3').g(933)), 3.5, INK) + tx(X(933) + 6, Y(ell('Al2O3').g(933)) + 16, 'Al melts (933 K)', { fs: 10, c: INK });
    /* key crossings */
    var tF = cross('CO', 'FeO', 700, 1400), tZ = cross('CO', 'ZnO', 900, 1600);
    s += '<circle cx="' + r1(X(tF)) + '" cy="' + r1(Y(ell('CO').g(tF))) + '" r="5.5" fill="none" stroke="' + OR + '" stroke-width="2"/>';
    s += '<circle cx="' + r1(X(tZ)) + '" cy="' + r1(Y(ell('CO').g(tZ))) + '" r="5.5" fill="none" stroke="' + OR + '" stroke-width="2"/>';
    s += ln(X(tF) - 3, Y(ell('CO').g(tF)) - 5, 200, 80, OR, 1) + tx(96, 74, 'about 1000 K: C starts to reduce FeO', { fs: 10.5, b: 1, c: OR });
    s += ln(X(tZ) + 2, Y(ell('CO').g(tZ)) + 6, 352, 240, OR, 1) + tx(340, 252, 'about 1200 K: C starts', { fs: 10.5, b: 1, c: OR }) + tx(340, 266, 'to reduce ZnO', { fs: 10.5, b: 1, c: OR });
    s += tx(x1 - 6, y1 - 10, 'lower line = more stable oxide', { end: 1, fs: 10.5, c: MUT });
    return s + '</svg>';
  })();

  /* 6. Hall–Héroult cell */
  var FIG_HALL = (function () {
    var s = frame(600, 360);
    s += tx(300, 26, 'Hall–Héroult cell for aluminium', { mid: 1, b: 1, c: NAVY, fs: 14 });
    /* steel tank lined with carbon */
    s += '<rect x="110" y="110" width="300" height="200" rx="6" fill="#5A6278"/>';
    s += '<rect x="122" y="110" width="276" height="188" rx="4" fill="#2B2F3A"/>';
    s += '<rect x="134" y="124" width="252" height="134" fill="#FFE2C8"/>';   /* electrolyte */
    s += '<rect x="134" y="258" width="252" height="28" fill="#C9D1DE"/>' + tx(260, 277, 'molten aluminium', { mid: 1, fs: 11, b: 1, c: INK });
    s += '<rect x="134" y="118" width="252" height="10" fill="#E8DFC8"/>';
    /* anodes */
    [175, 240, 305].forEach(function (x) {
      s += '<rect x="' + (x - 18) + '" y="72" width="36" height="128" fill="#3A3A3A" stroke="#111" stroke-width="1"/>';
      [[x - 22, 190], [x + 22, 180], [x - 22, 160], [x + 22, 150]].forEach(function (p) { s += ring(p[0], p[1], 3.5, MUT, '#fff'); });
    });
    s += ln(157, 66, 323, 66, INK, 3) + ln(240, 66, 240, 44, INK, 3) + tx(250, 50, '+', { b: 1, fs: 16, c: RED });
    s += tx(420, 62, 'carbon anodes (+),', { fs: 11, b: 1, c: INK }) + tx(420, 77, 'burnt away as CO₂', { fs: 11, c: INK }) + ln(418, 70, 330, 92, MUT, 1);
    s += tx(420, 150, 'electrolyte: Al₂O₃', { fs: 11, b: 1, c: INK }) + tx(420, 165, 'in molten cryolite', { fs: 11, c: INK }) + tx(420, 180, 'Na₃AlF₆ + CaCl₂', { fs: 11, c: INK }) + tx(420, 195, '(above 1270 K)', { fs: 11, c: MUT }) + ln(418, 160, 388, 175, MUT, 1);
    s += tx(420, 232, 'iron tank lined', { fs: 11, b: 1, c: INK }) + tx(420, 247, 'with carbon:', { fs: 11, c: INK }) + tx(420, 262, 'the cathode (−)', { fs: 11, b: 1, c: NAVY }) + ln(418, 245, 400, 240, MUT, 1);
    s += ln(110, 300, 80, 300, INK, 2.5) + ln(80, 300, 80, 330, INK, 2.5) + tx(66, 344, '−', { b: 1, fs: 18, c: NAVY });
    s += ln(386, 280, 430, 300, MUT, 1) + arr(410, 290, 470, 318, OR, 2.2) + tx(474, 324, 'Al tapped off', { fs: 11, b: 1, c: OR });
    s += tx(30, 96, 'crust of solid', { fs: 11, c: MUT }) + tx(30, 110, 'electrolyte', { fs: 11, c: MUT }) + ln(96, 106, 136, 122, MUT, 1);
    s += tx(170, 346, 'Cathode: Al³⁺ + 3e⁻ → Al', { mid: 1, fs: 11.5, b: 1, c: NAVY }) + tx(420, 346, 'Anode: C + 2O²⁻ → CO₂ + 4e⁻', { mid: 1, fs: 11.5, b: 1, c: NAVY });
    return s + '</svg>';
  })();

  /* 7. electrolytic refining of silver */
  var FIG_REF = (function () {
    var s = frame(600, 330);
    s += tx(300, 26, 'Electrolytic refining of silver', { mid: 1, b: 1, c: NAVY, fs: 14 });
    s += pl([[150, 80], [150, 280], [450, 280], [450, 80]], INK, 2.6);
    s += '<rect x="152" y="110" width="296" height="168" fill="#E6EEF9"/>';
    /* anode (impure) left, cathode (pure) right */
    s += '<rect x="196" y="70" width="34" height="160" fill="#9AA3B5" stroke="' + INK + '" stroke-width="1.4"/>';
    s += '<rect x="372" y="70" width="14" height="170" fill="#E8EBF2" stroke="' + INK + '" stroke-width="1.4"/>';
    /* anode mud */
    s += '<path d="M175 278 Q 213 258 252 278 Z" fill="#8A6A3A"/>';
    /* ions */
    [[260, 140], [295, 170], [325, 150], [280, 200], [335, 205]].forEach(function (p) { s += tx(p[0], p[1], 'Ag⁺', { mid: 1, fs: 11, b: 1, c: NAVY }); });
    s += arr(250, 185, 360, 185, OR, 1.8);
    /* battery */
    s += ln(213, 70, 213, 50, INK, 2) + ln(213, 50, 280, 50, INK, 2) + ln(280, 38, 280, 62, INK, 2) + ln(292, 44, 292, 56, INK, 4) + ln(292, 50, 379, 50, INK, 2) + ln(379, 50, 379, 70, INK, 2);
    s += tx(272, 42, '+', { b: 1, fs: 14, c: RED, end: 1 }) + tx(300, 42, '−', { b: 1, fs: 14, c: NAVY });
    s += tx(40, 96, 'anode (+):', { fs: 11, b: 1, c: INK }) + tx(40, 111, 'impure silver', { fs: 11, c: INK }) + ln(112, 106, 196, 120, MUT, 1);
    s += tx(468, 96, 'cathode (−):', { fs: 11, b: 1, c: INK }) + tx(468, 111, 'pure silver', { fs: 11, c: INK }) + ln(466, 106, 386, 120, MUT, 1);
    s += tx(468, 170, 'electrolyte:', { fs: 11, b: 1, c: INK }) + tx(468, 185, 'AgNO₃ solution', { fs: 11, c: INK }) + tx(468, 200, 'acidified with', { fs: 11, c: INK }) + tx(468, 215, 'HNO₃', { fs: 11, c: INK });
    s += tx(20, 236, 'anode mud', { fs: 11, b: 1, c: '#8A6A3A' }) + tx(20, 250, '(less electropositive', { fs: 10, c: '#8A6A3A' }) + tx(20, 263, 'metals, e.g. Au)', { fs: 10, c: '#8A6A3A' }) + ln(100, 258, 190, 272, MUT, 1);
    s += tx(170, 310, 'Anode: Ag → Ag⁺ + e⁻', { mid: 1, fs: 12, b: 1, c: NAVY }) + tx(420, 310, 'Cathode: Ag⁺ + e⁻ → Ag', { mid: 1, fs: 12, b: 1, c: NAVY });
    return s + '</svg>';
  })();

  /* 8. zone refining */
  var FIG_ZONE = (function () {
    var s = frame(600, 250);
    s += tx(300, 26, 'Zone refining of a germanium or silicon rod (inert gas)', { mid: 1, b: 1, c: NAVY, fs: 14 });
    s += '<rect x="40" y="80" width="520" height="60" rx="30" fill="none" stroke="' + MUT + '" stroke-width="1.5" stroke-dasharray="5 4"/>';
    s += '<rect x="60" y="96" width="480" height="28" fill="#D9E2F1" stroke="' + INK + '" stroke-width="1.4"/>';
    s += '<rect x="60" y="96" width="170" height="28" fill="#EEF4FF"/>';
    s += '<rect x="260" y="96" width="44" height="28" fill="#FF9F5A"/>';
    s += '<rect x="500" y="96" width="40" height="28" fill="#8C96AA"/>';
    /* heater ring */
    s += '<rect x="254" y="84" width="56" height="10" rx="3" fill="' + RED + '"/>' + '<rect x="254" y="126" width="56" height="10" rx="3" fill="' + RED + '"/>';
    s += arr(318, 160, 390, 160, OR, 2.4) + tx(354, 178, 'heater moves this way', { mid: 1, fs: 11, b: 1, c: OR });
    s += tx(282, 72, 'molten zone', { mid: 1, fs: 11, b: 1, c: RED }) + tx(282, 154, 'induction heater', { mid: 1, fs: 10, c: RED });
    s += tx(145, 72, 'purified, re-solidified metal', { mid: 1, fs: 11, b: 1, c: NAVY });
    s += tx(520, 72, 'impurities', { mid: 1, fs: 11, b: 1, c: INK }) + tx(520, 158, 'end cut off', { mid: 1, fs: 10, c: MUT });
    s += tx(40, 210, 'Impurities are more soluble in the melt than in the solid, so the molten zone carries them', { fs: 11, c: MUT });
    s += tx(40, 226, 'along to one end. Repeating the pass several times gives metal of very high purity.', { fs: 11, c: MUT });
    return s + '</svg>';
  })();

  /* 9. vapour phase refining: Mond and van Arkel side by side */
  var FIG_VAP = (function () {
    var s = frame(600, 300);
    s += tx(150, 26, 'Mond process (nickel)', { mid: 1, b: 1, c: NAVY, fs: 13 }) + tx(450, 26, 'van Arkel method (Ti, Zr)', { mid: 1, b: 1, c: NAVY, fs: 13 });
    s += ln(300, 40, 300, 285, LINE, 1.5);
    s += box(30, 50, 110, 70, '#F4F1E8', INK) + tx(85, 74, 'impure Ni', { mid: 1, fs: 11, b: 1 }) + tx(85, 90, '+ CO gas', { mid: 1, fs: 11 }) + tx(85, 108, 'about 350 K', { mid: 1, fs: 11, b: 1, c: OR });
    s += arr(140, 85, 168, 85, OR, 2) + box(170, 50, 110, 70, '#fff', NAVY) + tx(225, 74, 'Ni(CO)₄', { mid: 1, fs: 12, b: 1, c: NAVY }) + tx(225, 90, 'vapour', { mid: 1, fs: 11 }) + tx(225, 106, 'impurities left', { mid: 1, fs: 10, c: MUT });
    s += arr(225, 120, 225, 160, OR, 2) + box(150, 162, 130, 70, '#fff', NAVY) + tx(215, 186, 'heated to', { mid: 1, fs: 11 }) + tx(215, 202, 'about 460 K', { mid: 1, fs: 11, b: 1, c: OR }) + tx(215, 220, 'pure Ni deposits', { mid: 1, fs: 11, b: 1, c: GRN });
    s += pl([[150, 197], [85, 197], [85, 124]], MUT, 1.6, '4 3') + head(85, 160, 85, 124, MUT) + tx(30, 214, 'CO recycled', { fs: 10, c: MUT });
    s += tx(150, 258, 'Ni + 4CO → Ni(CO)₄ (350 K)', { mid: 1, fs: 11, c: INK }) + tx(150, 276, 'Ni(CO)₄ → Ni + 4CO (460 K)', { mid: 1, fs: 11, c: INK });
    /* van Arkel vessel */
    s += '<rect x="340" y="50" width="220" height="160" rx="26" fill="#F7F9FD" stroke="' + INK + '" stroke-width="2"/>';
    s += tx(450, 70, 'evacuated vessel', { mid: 1, fs: 10, c: MUT });
    s += pl([[430, 52], [430, 110], [440, 120], [450, 110], [460, 120], [470, 110], [470, 52]], RED, 2.4);
    s += tx(450, 140, 'tungsten filament', { mid: 1, fs: 11, b: 1, c: RED }) + tx(450, 155, 'about 1800 K: pure Ti deposits', { mid: 1, fs: 10.5, c: RED });
    s += '<rect x="360" y="175" width="180" height="26" rx="6" fill="#C9B98E"/>' + tx(450, 192, 'impure Ti + I₂ (about 550 K)', { mid: 1, fs: 10.5, b: 1, c: INK });
    s += tx(450, 240, 'Ti + 2I₂ → TiI₄ (vapour)', { mid: 1, fs: 11, c: INK }) + tx(450, 258, 'TiI₄ → Ti + 2I₂ (on hot filament)', { mid: 1, fs: 11, c: INK }) + tx(450, 276, 'iodine is used again', { mid: 1, fs: 10, c: MUT });
    return s + '</svg>';
  })();

  /* 10. cyanide and alkali leaching as two short flow lines */
  var FIG_LEACH = (function () {
    var s = frame(600, 250), row = function (y, title, steps, col) {
      var out = tx(20, y - 14, title, { b: 1, fs: 12.5, c: col }), w = 132, gap = 15;
      steps.forEach(function (st, i) {
        var x = 20 + i * (w + gap);
        out += box(x, y, w, 62, '#fff', col);
        st.forEach(function (t, j) { out += tx(x + w / 2, y + 20 + j * 15, t, { mid: 1, fs: 10.5, c: INK, b: j === 0 }); });
        if (i < steps.length - 1) out += arr(x + w + 1, y + 31, x + w + gap - 1, y + 31, OR, 1.8);
      });
      return out;
    };
    s += row(42, 'Cyanide leaching of gold (or silver)', [['Low-grade ore', 'finely powdered'], ['+ NaCN(aq)', '+ air (O₂)', 'Au → [Au(CN)₂]⁻'], ['Filter off the', 'gangue'], ['+ zinc dust', 'Au is displaced', 'as a solid']], NAVY);
    s += row(158, 'Alkali leaching of bauxite (Baeyer)', [['Bauxite', 'powdered'], ['+ hot conc. NaOH', 'under pressure', '→ Na[Al(OH)₄](aq)'], ['Filter off red', 'mud (Fe₂O₃, TiO₂)'], ['+ CO₂, then heat', 'Al₂O₃·3H₂O', '→ pure Al₂O₃']], GRN);
    return s + '</svg>';
  })();

  window.TC12 = {
    id: 'u1', name: 'TN Class 12 Chemistry',
    lead: 'Metallurgy opens Volume 1 and is one of the most scoring units of the paper. It follows a metal from the mine to the finished product: how ores are <b>concentrated</b>, <b>converted</b> to oxides, <b>reduced</b> to the crude metal and finally <b>refined</b>. Two ideas tie it together: the <b>Ellingham diagram</b> (which reducing agent works, and at what temperature) and the <b>electrochemical principle</b> (why aluminium needs electrolysis). Learn the reactions with their conditions, draw the four diagrams the paper likes (froth flotation, blast furnace, Ellingham, electrolytic refining), and practise the “role of” and “explain with an example” questions, which come every year.',
    path: [
      ['Ores and the four stages', 'Learn mineral, ore and gangue, the ore table (name and formula) and the four stages: concentration, conversion, reduction, refining. Practise the ore calculator for the percentage of metal.'],
      ['Concentration', 'Gravity separation, froth flotation (collector, frother, depressant) and magnetic separation, then the four kinds of leaching with their balanced equations. Draw the froth flotation cell once from memory. Sort ores in the concentration lab.'],
      ['Roasting, calcination and reduction', 'Tell roasting from calcination with equations, then learn smelting (iron and copper), reduction by carbon, hydrogen and metals, and auto-reduction. Balance the equations in the balance lab and put the copper extraction steps in order.'],
      ['Ellingham diagram', 'Draw the diagram with the C → CO, C → CO₂, CO → CO₂, Fe → FeO, Zn → ZnO and Al → Al₂O₃ lines, explain each slope from ΔS, and learn the applications and limitations. Move the temperature in the Ellingham explorer and work the ΔG calculator.'],
      ['Electrochemical principle', 'Learn ΔG° = −nFE°, the displacement examples and the Hall–Héroult cell with its electrode reactions and the role of cryolite.'],
      ['Refining and uses', 'Distillation, liquation, electrolytic refining, zone refining, Mond and van Arkel, each with one example and its condition. Then the uses of Al, Zn, Fe, Cu and Au. Finish with every practice question and the memory cards.']
    ],
    cold: [
      ['Ore and mineral', 'Every ore is a mineral, but only a mineral from which the metal can be extracted conveniently and economically is an ore. Bauxite is the ore of aluminium.'],
      ['Concentration methods', 'Gravity separation (haematite, tin stone), froth flotation (sulphides: galena, zinc blende), magnetic separation (wolframite from tin stone), leaching (gold and silver by NaCN, bauxite by NaOH).'],
      ['Roasting and calcination', 'Roasting: heat in excess air, sulphide → oxide + SO₂. Calcination: heat without air, carbonate or hydrated ore → oxide + CO₂ or H₂O.'],
      ['Ellingham diagram', 'A plot of ΔG° against T for forming oxides. A metal can reduce the oxide of any metal whose line lies above its own. C → CO slopes down, so carbon reduces FeO above about 1000 K.'],
      ['ΔG° = −nFE°', 'A positive E° gives a negative ΔG°, so the reduction is feasible. Al³⁺ is so hard to reduce that aluminium is made by electrolysis of alumina in molten cryolite (Hall–Héroult).'],
      ['Refining', 'Distillation (Zn, Hg), liquation (Sn, Pb, Bi), electrolytic (Ag, Cu), zone refining (Ge, Si, Ga), Mond (Ni, 350 K and 460 K), van Arkel (Ti, Zr, iodine, tungsten filament).']
    ],
    topics: [
      {
        id: 'occur', icon: '⛏️', name: 'Occurrence of metals: minerals, ores and gangue', sec: '1.1 and 1.1.1',
        idea: '<p><b>Metallurgy</b> is the science and technology of extracting metals from their ores and making them fit for use. Very few metals, such as gold and platinum, are unreactive enough to be found <b>free (native)</b>. Most occur <b>combined</b>, as oxides, sulphides, carbonates, halides and silicates. Aluminium is the most abundant metal in the earth’s crust (about 8% by mass), followed by iron.</p><p>A <b>mineral</b> is a naturally occurring substance obtained by mining that contains the metal, free or as a compound. An <b>ore</b> is a mineral from which the metal can be extracted <b>conveniently and economically</b>. So <b>all ores are minerals, but all minerals are not ores</b>. Aluminium is present in clays such as china clay, but these are not worked for the metal; bauxite is the ore of aluminium.</p><p>Ores are dug out mixed with earthy, rocky and siliceous material called <b>gangue</b>. Extraction is done in four stages (figure): <b>concentration</b> (removing gangue), <b>conversion</b> to the oxide, <b>reduction</b> to the crude metal, and <b>refining</b>. The method chosen at each stage depends on the kind of ore and on how reactive the metal is.</p><p>Learn the ore table in the formula sheet by name and formula: it gives sure one-mark answers (bauxite Al₂O₃·nH₂O, haematite Fe₂O₃, magnetite Fe₃O₄, zinc blende ZnS, calamine ZnCO₃, galena PbS, copper pyrites CuFeS₂, cinnabar HgS, argentite Ag₂S, tin stone SnO₂).</p>',
        fig: FIG_FLOW, cap: 'The four stages of extraction. Which method is used at each stage depends on the ore (oxide, sulphide or carbonate) and on the reactivity of the metal.',
        f: [
          ['Metallurgy', 'the science and technology of extracting metals from their ores and purifying them for use'],
          ['Mineral', 'a naturally occurring substance, obtained by mining, that contains the metal in the free state or as a compound'],
          ['Ore', 'a mineral with a high metal content from which the metal can be extracted conveniently and economically'],
          ['Gangue', 'the rocky, earthy and siliceous impurities that come out of the mine with the ore'],
          ['Native state', 'the metal occurs free: gold, platinum, and sometimes silver and copper'],
          ['Combined state', 'oxides (haematite Fe₂O₃), sulphides (galena PbS), carbonates (calamine ZnCO₃), halides (horn silver AgCl)'],
          ['Percentage of metal in a mineral', '$\\%\\,M = \\frac{\\text{mass of metal in one formula unit}}{\\text{molar mass of the mineral}}\\times 100$']
        ],
        ex: [
          ['Calculate the percentage of iron in haematite, Fe₂O₃ (Fe = 55.85, O = 16.00).', 'Molar mass of Fe₂O₃ = 2 × 55.85 + 3 × 16.00 = 111.70 + 48.00 = 159.70 g mol⁻¹.<br>Mass of iron in one mole = 111.70 g.<br>$\\%\\,\\text{Fe} = \\frac{111.70}{159.70}\\times100 = $ <b>69.94%</b>.'],
          ['Classify the following as oxide, sulphide or carbonate ores and name the metal: zinc blende, calamine, cuprite, galena, siderite.', 'Zinc blende ZnS: sulphide ore of zinc.<br>Calamine ZnCO₃: carbonate ore of zinc.<br>Cuprite Cu₂O: oxide ore of copper.<br>Galena PbS: sulphide ore of lead.<br>Siderite FeCO₃: carbonate ore of iron.<br>The type decides the next steps: sulphides are concentrated by froth flotation and roasted; carbonates are calcined.']
        ],
        rules: [['All ores are minerals; all minerals are not ores.', 'The deciding test is economic: the metal must be extractable conveniently and cheaply. Clay contains aluminium, but bauxite is the ore.'], ['Unreactive metals occur native; reactive ones occur combined.', 'Gold and platinum are found free. Sodium, magnesium and aluminium are never found free, because they react with air and water.']],
        hooks: [['Ore = mineral + money', 'An ore is a mineral that pays to extract.'], ['Sulphide, carbonate, oxide: “-ite” and “-ide” names tell you little', 'Learn the formula with the name: pyrites CuFeS₂, glance Cu₂S, cuprite Cu₂O, malachite CuCO₃·Cu(OH)₂.']],
        mist: ['Writing copper pyrites as CuS or Cu₂S. Copper pyrites (chalcopyrite) is CuFeS₂; Cu₂S is copper glance.', 'Calling iron pyrites (FeS₂) the ore of iron. It contains iron, but it is not used to make iron because of its high sulphur content; the iron ores are haematite, magnetite, siderite and limonite.', 'Saying a mineral is “an ore with impurities”. The impurities that come with the ore are the gangue; the mineral is the compound itself.'],
        board: 'Mostly one-mark questions (formula of an ore, matching an ore with its metal) and a 2-mark “distinguish between mineral and ore”. The four stages of extraction often open a longer answer.',
        ask: ['1 mark: the formula of bauxite or calamine', '2 marks: difference between minerals and ores', '2 marks: what is gangue? give the steps of extraction'],
        lab: 'orecalc'
      },
      {
        id: 'conc', icon: '🫧', name: 'Concentration: gravity separation, froth flotation and magnetic separation', sec: '1.2, 1.2.1, 1.2.2 and 1.2.4',
        idea: '<p>Removing the gangue to raise the concentration of the ore is called <b>concentration</b> (also dressing or benefaction). The method depends on a difference in some property between the ore and the gangue.</p><p><b>Gravity separation (hydraulic wash).</b> The powdered ore is washed in a rapid current of water. The heavier ore particles stay behind, and the lighter gangue is carried away. It suits ores that are much denser than the gangue: <b>native gold</b> and oxide ores such as <b>haematite</b> and <b>tin stone</b>.</p><p><b>Froth flotation.</b> Used mainly for <b>sulphide ores</b> (galena PbS, zinc blende ZnS, copper pyrites CuFeS₂). It works on <b>preferential wetting</b>: the ore particles are wetted by oil and the gangue by water. The powdered ore is mixed with water and</p><ul><li>a <b>frother</b> (pine oil or eucalyptus oil), which gives a stable froth when air is blown through;</li><li>a <b>collector</b> (a little sodium ethyl xanthate), which attaches to the ore particles and makes them water repellent, so they rise with the air bubbles into the froth;</li><li>a <b>depressant</b> (sodium cyanide or sodium carbonate), which stops an unwanted sulphide from floating. In galena containing ZnS, NaCN forms a layer of Na₂[Zn(CN)₄] on the ZnS particles, so only PbS floats.</li></ul><p>The froth carrying the ore is skimmed off and dried; the gangue sinks.</p><p><b>Magnetic separation.</b> Based on a difference in magnetic properties. The powdered ore falls on a belt running over a magnetic roller: magnetic particles cling to it and drop close by, non-magnetic ones are thrown farther. Examples: magnetic <b>wolframite</b> is separated from non-magnetic <b>tin stone</b>; magnetic ores such as <b>chromite</b> and pyrolusite are separated from siliceous gangue.</p>',
        fig: FIG_FROTH, cap: 'Froth flotation. The collector makes the sulphide particles water repellent, so they ride up with the air bubbles into the froth; the gangue, wetted by water, sinks.',
        figs: [{ svg: FIG_MAG, cap: 'Magnetic separation: magnetic particles (wolframite, chromite) cling to the magnetic roller and fall near it; non-magnetic particles (tin stone, silica) are thrown farther.' }],
        f: [
          ['Concentration', 'removal of gangue from the ore; also called ore dressing or benefaction'],
          ['Gravity separation', 'heavy ore settles, light gangue is washed away; for native gold, haematite, tin stone'],
          ['Froth flotation', 'for sulphide ores; ore particles wetted by oil, gangue by water'],
          ['Frother', 'pine oil or eucalyptus oil: makes a stable froth'],
          ['Collector', 'sodium ethyl xanthate: makes ore particles water repellent so they float'],
          ['Depressant', 'NaCN or Na₂CO₃: keeps an unwanted sulphide (ZnS in galena) from floating'],
          ['Magnetic separation', 'wolframite (magnetic) from tin stone (non-magnetic); chromite from siliceous gangue']
        ],
        rx: [
          ['ZnS + 4NaCN → Na₂[Zn(CN)₄] + Na₂S', 'Depressant action in froth flotation: a layer of the cyano complex forms on the surface of ZnS particles, so ZnS stays in the water while PbS floats']
        ],
        der: [
          {
            kind: 'Process', h: 'Concentration of a sulphide ore (galena) by froth flotation',
            steps: [
              'The ore is crushed and ground to a fine powder and mixed with water in a large tank to form a pulp.',
              'A frother (pine oil or eucalyptus oil) and a collector (sodium ethyl xanthate) are added. If the galena contains zinc blende, a depressant such as NaCN is also added.',
              'Compressed air is blown through the mixture while it is agitated. A froth forms on the surface.',
              'The collector makes the PbS particles water repellent, so they stick to the air bubbles and rise into the froth. The depressant forms a cyano complex layer on ZnS, which stays wetted and does not float.',
              'The gangue, wetted by water, sinks to the bottom. The froth is skimmed off, the ore particles are collected and dried.'
            ],
            res: 'Concentrated PbS is obtained from the froth; the siliceous gangue (and ZnS, if depressed) stays in the tank.'
          }
        ],
        ex: [
          ['Which method would you use to concentrate (i) zinc blende, (ii) tin stone containing wolframite, (iii) haematite? Give the property used.', '(i) Zinc blende, ZnS, is a sulphide: <b>froth flotation</b>, based on preferential wetting of the sulphide by oil.<br>(ii) Tin stone with wolframite: <b>magnetic separation</b>; wolframite is magnetic, tin stone is not.<br>(iii) Haematite, Fe₂O₃, is a heavy oxide ore: <b>gravity separation</b> (hydraulic wash), based on its higher density than the gangue.'],
          ['What is the role of sodium cyanide in froth flotation of an ore of galena that contains ZnS?', 'NaCN is a <b>depressant</b>. It forms a layer of the complex Na₂[Zn(CN)₄] on the ZnS particles, so ZnS is not made water repellent by the collector and does not rise with the froth. Only PbS floats, so the two sulphides are separated.']
        ],
        rules: [['Sulphide ore? Think froth flotation.', 'Oxide ores of high density (haematite, tin stone) and native gold are concentrated by gravity separation instead.'], ['Collector floats the ore; depressant sinks the unwanted sulphide.', 'Pine oil is the frother, not the collector. The xanthate is the collector.']],
        hooks: [['Pine makes Foam, Xanthate Catches, Cyanide Drowns', 'Frother pine oil, collector xanthate, depressant NaCN.'], ['Wolf meets tin at the magnet', 'Wolframite is pulled away from tin stone in magnetic separation.']],
        mist: ['Saying the gangue floats in froth flotation. The ore floats in the froth; the gangue sinks.', 'Calling pine oil the collector. Pine oil is the frothing agent; sodium ethyl xanthate is the collector.', 'Using froth flotation for haematite or bauxite. It is for sulphide ores.'],
        board: 'One-mark questions on which ore is concentrated by which method and on the roles of the frother, collector and depressant. A 2 or 3-mark “which type of ores can be concentrated by froth flotation? explain” and the role of NaCN appear often.',
        ask: ['1 mark: ore best concentrated by froth flotation', '1 mark: wolframite is separated from tin stone by ...', '2 marks: which ores are concentrated by froth flotation? two examples', '3 marks: explain froth flotation with a diagram'],
        lab: 'concsort'
      },
      {
        id: 'leach', icon: '🧪', name: 'Leaching: cyanide, ammonia, alkali and acid', sec: '1.2.3',
        idea: '<p><b>Leaching</b> is a chemical method of concentration. The ore is treated with a suitable reagent that <b>dissolves the metal compound</b> and leaves the gangue behind. The metal is then recovered from the solution, often by reduction with a more reactive metal. It is used for low-grade ores and for metals present in very small amounts.</p><p><b>1. Cyanide leaching (gold and silver).</b> The finely powdered ore is treated with dilute aqueous NaCN (or KCN) while air is blown in. Gold dissolves as the dicyanidoaurate(I) complex:</p><p>4Au + 8CN⁻ + O₂ + 2H₂O → 4[Au(CN)₂]⁻ + 4OH⁻</p><p>This is a <b>redox</b> reaction: gold is oxidised from 0 to +1 and oxygen is reduced from 0 to −2. The solution is filtered and treated with <b>zinc dust</b>, a more electropositive metal, which displaces gold: Zn + 2[Au(CN)₂]⁻ → [Zn(CN)₄]²⁻ + 2Au. Silver is leached and recovered in the same way.</p><p><b>2. Ammonia leaching.</b> Nickel, copper and cobalt in a crushed ore dissolve in aqueous ammonia (with air) as ammine complexes such as [Ni(NH₃)₆]²⁺, [Cu(NH₃)₄]²⁺ and [Co(NH₃)₅H₂O]³⁺, leaving the gangue (iron oxides, silica) behind.</p><p><b>3. Alkali leaching (bauxite).</b> Alumina is <b>amphoteric</b>. Powdered bauxite is digested with hot concentrated NaOH under pressure: Al₂O₃ dissolves as sodium aluminate, Na[Al(OH)₄], while iron oxide and titanium oxide stay undissolved as <b>red mud</b> and are filtered off. Carbon dioxide passed into the solution precipitates hydrated alumina, which is heated (about 1470 K) to give pure Al₂O₃ for the Hall–Héroult cell.</p><p><b>4. Acid leaching.</b> Sulphide ores such as ZnS dissolve in dilute H₂SO₄ in the presence of oxygen: the sulphide is oxidised to sulphur and the metal passes into solution as its sulphate.</p>',
        fig: FIG_LEACH, cap: 'Two leaching routes as flow lines: cyanide leaching of gold, and alkali (Baeyer) leaching of bauxite.',
        f: [
          ['Leaching', 'dissolving the metal compound out of the ore with a suitable reagent; the gangue is left undissolved'],
          ['Cyanide leaching', 'Au and Ag with dilute NaCN or KCN and air; gives [Au(CN)₂]⁻ or [Ag(CN)₂]⁻'],
          ['Recovery of gold', 'zinc dust displaces gold from [Au(CN)₂]⁻, because zinc is more electropositive'],
          ['Ammonia leaching', 'Ni, Cu, Co dissolve as [Ni(NH₃)₆]²⁺, [Cu(NH₃)₄]²⁺, [Co(NH₃)₅H₂O]³⁺'],
          ['Alkali leaching', 'bauxite + hot conc. NaOH → Na[Al(OH)₄]; Fe₂O₃ and TiO₂ left as red mud'],
          ['Acid leaching', 'ZnS + dil. H₂SO₄ + O₂ → ZnSO₄ + S'],
          ['Why alumina dissolves in alkali', 'Al₂O₃ is amphoteric; Fe₂O₃ is basic and does not dissolve']
        ],
        rx: [
          ['4Au(s) + 8CN⁻(aq) + O₂(g) + 2H₂O(l) → 4[Au(CN)₂]⁻(aq) + 4OH⁻(aq)', 'Cyanide leaching of gold; air (O₂) is the oxidising agent'],
          ['Zn(s) + 2[Au(CN)₂]⁻(aq) → [Zn(CN)₄]²⁻(aq) + 2Au(s)', 'Recovery of gold by displacement with zinc dust'],
          ['4Ag(s) + 8CN⁻(aq) + O₂(g) + 2H₂O(l) → 4[Ag(CN)₂]⁻(aq) + 4OH⁻(aq)', 'Cyanide leaching of silver; silver is recovered with zinc in the same way'],
          ['Al₂O₃(s) + 2NaOH(aq) + 3H₂O(l) → 2Na[Al(OH)₄](aq)', 'Alkali leaching of bauxite (hot conc. NaOH, under pressure)'],
          ['2Na[Al(OH)₄](aq) + 2CO₂(g) → Al₂O₃·3H₂O(s) + 2NaHCO₃(aq)', 'Precipitation of hydrated alumina by CO₂'],
          ['Al₂O₃·3H₂O(s) → Al₂O₃(s) + 3H₂O(g)', 'Heating the hydrated alumina (about 1470 K) gives pure alumina'],
          ['2ZnS(s) + 2H₂SO₄(aq) + O₂(g) → 2ZnSO₄(aq) + 2S(s) + 2H₂O(l)', 'Acid leaching of zinc blende']
        ],
        der: [
          {
            kind: 'Process', h: 'Extraction of gold by cyanide leaching',
            steps: [
              'The low-grade gold ore is crushed and finely powdered.',
              'It is treated with a dilute aqueous solution of NaCN while air is blown through. Gold is oxidised and dissolves as the soluble complex: 4Au + 8CN⁻ + O₂ + 2H₂O → 4[Au(CN)₂]⁻ + 4OH⁻.',
              'The solution is filtered to remove the undissolved gangue.',
              'Zinc dust is added to the filtrate. Zinc, being more electropositive, reduces the complex and gold separates as a solid: Zn + 2[Au(CN)₂]⁻ → [Zn(CN)₄]²⁻ + 2Au.',
              'The gold precipitate is filtered off, washed and fused; it is refined further if needed.'
            ],
            res: 'Gold is taken into solution as [Au(CN)₂]⁻ (oxidation) and recovered by zinc (reduction): leaching plus displacement.'
          },
          {
            kind: 'Process', h: 'Leaching of bauxite with sodium hydroxide (Baeyer method)',
            steps: [
              'Powdered bauxite (Al₂O₃·nH₂O with Fe₂O₃, TiO₂ and SiO₂ as impurities) is digested with hot concentrated NaOH solution under pressure.',
              'Amphoteric Al₂O₃ dissolves as sodium aluminate: Al₂O₃ + 2NaOH + 3H₂O → 2Na[Al(OH)₄]. Basic Fe₂O₃ and TiO₂ do not dissolve.',
              'The insoluble residue (red mud) is filtered off.',
              'CO₂ is passed into the filtrate. Hydrated alumina precipitates: 2Na[Al(OH)₄] + 2CO₂ → Al₂O₃·3H₂O + 2NaHCO₃.',
              'The precipitate is filtered, washed, dried and heated strongly (about 1470 K): Al₂O₃·3H₂O → Al₂O₃ + 3H₂O.'
            ],
            res: 'Pure alumina, ready for electrolysis in the Hall–Héroult process.'
          }
        ],
        ex: [
          ['(Evaluate yourself) Write the equation for the extraction of silver by leaching with sodium cyanide and show that it is a redox reaction.', '4Ag + 8NaCN + O₂ + 2H₂O → 4Na[Ag(CN)₂] + 4NaOH<br>Ionic form: 4Ag + 8CN⁻ + O₂ + 2H₂O → 4[Ag(CN)₂]⁻ + 4OH⁻.<br>Oxidation: Ag (0) → Ag (+1) in [Ag(CN)₂]⁻; silver loses electrons.<br>Reduction: O (0) in O₂ → O (−2) in OH⁻; oxygen gains electrons.<br>Silver is then recovered by zinc: Zn + 2[Ag(CN)₂]⁻ → [Zn(CN)₄]²⁻ + 2Ag, again a redox (displacement) reaction.'],
          ['Why is zinc used to recover gold from the cyanide solution, and why does the gold not stay in solution?', 'Zinc is more electropositive than gold (E° of Zn²⁺/Zn is −0.76 V; gold has a large positive E°). So zinc is oxidised and forms the stable [Zn(CN)₄]²⁻ complex, while the gold(I) complex is reduced to metallic gold, which separates as a solid. Zinc is also cheap and its complex stays in solution.']
        ],
        rules: [['Leaching dissolves the ore, not the gangue.', 'In every other method the ore is separated physically; in leaching it is taken into solution chemically and recovered later.'], ['Cyanide leaching needs air.', 'O₂ is the oxidising agent that turns Au into Au⁺; without it gold does not dissolve.']],
        hooks: [['Gold goes in with cyanide and comes out with zinc', 'Leach with NaCN and air, recover with zinc dust.'], ['Alumina is two-faced', 'Amphoteric Al₂O₃ dissolves in NaOH; basic Fe₂O₃ does not, so iron leaves as red mud.']],
        mist: ['Leaving O₂ and water out of the cyanide equation. Write 4Au + 8CN⁻ + O₂ + 2H₂O → 4[Au(CN)₂]⁻ + 4OH⁻ in full.', 'Writing the gold complex as [Au(CN)₄]⁻. Gold is +1 here and the complex is [Au(CN)₂]⁻.', 'Saying gold is leached with dilute NaCl solution. It is leached with dilute NaCN or KCN.'],
        board: 'A favourite: one-mark statement questions on cyanide leaching and zinc recovery, the redox “evaluate yourself” question on silver (2 or 3 marks), and the leaching of bauxite. Equations must be balanced.',
        ask: ['1 mark: silver is recovered from the cyanide solution by ...', '2 marks: what is leaching? give an example', '3 marks: explain cyanide leaching of gold with equations', '3 marks: leaching of bauxite'],
        lab: 'balance'
      },
      {
        id: 'convert', icon: '🔥', name: 'Conversion of ores into oxides: roasting and calcination', sec: '1.3 and 1.3.1',
        idea: '<p>After concentration, the ore is converted to the <b>oxide</b>, because oxides are easier to reduce than sulphides or carbonates (carbon cannot reduce a sulphide, and the free energy changes for oxides are well known from the Ellingham diagram).</p><p><b>Roasting</b>: the concentrated ore is heated in a <b>current of excess air (oxygen)</b> at a temperature below the melting point of the metal, usually in a reverberatory furnace. It is used for <b>sulphide ores</b>, which are oxidised to the oxide with loss of SO₂. Roasting also burns off impurities such as sulphur, arsenic and phosphorus as their volatile oxides. The SO₂ given off is not let into the air; it is used to make sulphuric acid.</p><p><b>Calcination</b>: the ore is heated strongly <b>in the absence (or a limited supply) of air</b>. It is used for <b>carbonate ores and hydrated oxides</b>. Carbonates lose CO₂, hydrated ores lose water of crystallisation, and volatile organic matter is driven off. The product is porous, which makes reduction easier.</p><p>Both are done below the melting point of the ore. The key difference is the air: roasting needs it (oxidation), calcination avoids it (decomposition).</p>',
        f: [
          ['Roasting', 'heating in excess air below the melting point; sulphide → oxide + SO₂'],
          ['Calcination', 'heating strongly without air; carbonate → oxide + CO₂, hydrated oxide → oxide + H₂O'],
          ['Why convert to the oxide?', 'sulphides and carbonates are hard to reduce directly; oxides are easily reduced by carbon or other reducing agents'],
          ['Impurities removed in roasting', 'S, As and P as volatile SO₂, As₂O₃ and P₄O₁₀'],
          ['Use of the SO₂', 'converted to sulphuric acid instead of polluting the air'],
          ['Calcined product', 'porous, so it is reduced more easily']
        ],
        rx: [
          ['2ZnS + 3O₂ → 2ZnO + 2SO₂↑', 'Roasting of zinc blende'],
          ['2PbS + 3O₂ → 2PbO + 2SO₂↑', 'Roasting of galena'],
          ['2Cu₂S + 3O₂ → 2Cu₂O + 2SO₂↑', 'Roasting of copper glance'],
          ['4As + 3O₂ → 2As₂O₃↑ ; S₈ + 8O₂ → 8SO₂↑ ; P₄ + 5O₂ → P₄O₁₀↑', 'Impurities burnt off as volatile oxides during roasting'],
          ['ZnCO₃ → ZnO + CO₂↑', 'Calcination of calamine'],
          ['CaCO₃ → CaO + CO₂↑', 'Calcination of limestone'],
          ['MgCO₃·CaCO₃ → MgO + CaO + 2CO₂↑', 'Calcination of dolomite'],
          ['Fe₂O₃·3H₂O → Fe₂O₃ + 3H₂O↑', 'Calcination of limonite (hydrated ore loses water)'],
          ['Al₂O₃·2H₂O → Al₂O₃ + 2H₂O↑', 'Calcination of hydrated alumina (bauxite)']
        ],
        ex: [
          ['(Evaluate yourself) Write the equation for the calcination of magnesite to magnesia.', 'Magnesite is MgCO₃; magnesia is MgO. Heating strongly in the absence of air:<br>MgCO₃ → MgO + CO₂↑'],
          ['A zinc ore gives off a colourless gas with a choking smell when heated in air; the gas turns acidified K₂Cr₂O₇ green. Another zinc ore gives a gas that turns lime water milky when heated without air. Identify the ores, the processes and write equations.', 'First ore: zinc blende, ZnS. Heating in air is <b>roasting</b>; the gas is SO₂ (it reduces dichromate to green Cr³⁺): 2ZnS + 3O₂ → 2ZnO + 2SO₂.<br>Second ore: calamine, ZnCO₃. Heating without air is <b>calcination</b>; the gas is CO₂ (lime water turns milky): ZnCO₃ → ZnO + CO₂.<br>Both give ZnO, which is then reduced with coke.']
        ],
        rules: [['Air in, sulphide out: roasting. No air, CO₂ or water out: calcination.', 'Calcination may use a limited supply of air, but no oxidation of the ore takes place.'], ['Both are done below the melting point.', 'Smelting is the step where the charge is heated above the melting point of the metal.']],
        hooks: [['Roast your Sulphides, Calcine your Carbonates', 'R with S (both have a hiss of SO₂), C with C.']],
        mist: ['Writing 2ZnS + 3O₂ → 2Zn + 2SO₃. Roasting gives the oxide and SO₂: 2ZnS + 3O₂ → 2ZnO + 2SO₂.', 'Calling the heating of ZnCO₃ roasting. A carbonate losing CO₂ without air is calcination.', 'Forgetting that roasting also removes S, As and P impurities as volatile oxides.'],
        board: 'A one-mark “which reaction represents calcination?” or “the gas evolved on roasting a sulphide ore is ...”, and a 2 or 3-mark “differentiate roasting and calcination with examples”. Write one balanced equation for each.',
        ask: ['1 mark: the gas evolved on roasting a sulphide ore', '1 mark: which reaction is calcination?', '3 marks: distinguish roasting and calcination with equations'],
        lab: 'balance'
      },
      {
        id: 'reduce', icon: '🏭', name: 'Reduction of metal oxides: smelting, carbon, hydrogen, metals and auto-reduction', sec: '1.3.2',
        idea: '<p>The oxide is reduced to the metal. The reducing agent must have a <b>greater affinity for oxygen</b> than the metal (the Ellingham diagram tells us which). Common reducing agents are carbon (coke), CO, hydrogen and reactive metals; for very reactive metals, electrolysis is used.</p><p><b>Smelting.</b> The roasted or calcined ore is mixed with a reducing agent and a <b>flux</b> and heated <b>above the melting point of the metal</b>. The flux combines with the gangue to form a fusible <b>slag</b>, which floats on the molten metal and is removed. An <b>acidic flux</b> (SiO₂) removes basic gangue such as FeO; a <b>basic flux</b> (CaO from limestone) removes acidic gangue such as SiO₂.</p><ul><li><b>Iron</b> (blast furnace, figure): Fe₂O₃ is reduced by CO; limestone decomposes to CaO, which removes silica as calcium silicate slag.</li><li><b>Copper</b>: the roasted copper pyrites is smelted with silica. FeO forms ferrous silicate slag, and a molten mixture of Cu₂S and FeS called <b>matte</b> collects below. In the converter, the remaining FeS is oxidised and slagged, and Cu₂S is partly oxidised to Cu₂O, which reacts with the rest of the Cu₂S to give copper. SO₂ escaping from the solidifying metal leaves blisters on it: <b>blister copper</b>.</li></ul><p><b>Reduction by carbon</b>: the oxide is heated with coke, usually in a blast furnace; this works for metals that do not form carbides with carbon at that temperature (ZnO → Zn). <b>Reduction by hydrogen</b>: used for oxides of less electropositive metals such as Ag₂O and for Fe₃O₄ and NiO; the metal is free of carbon. <b>Reduction by a metal</b>: a more reactive metal reduces the oxide; <b>aluminothermic reduction</b> (Goldschmidt’s thermite process) uses aluminium to reduce Cr₂O₃ or Fe₂O₃ with a large release of heat; Mg reduces TiO₂ and Ca reduces ThO₂.</p><p><b>Auto-reduction (self-reduction).</b> Some sulphide ores give the metal on simple roasting with no separate reducing agent: cinnabar (HgS) gives mercury, and in copper extraction Cu₂O reduces Cu₂S.</p>',
        fig: FIG_BLAST, cap: 'Blast furnace for iron. CO reduces the iron oxides in the cooler upper part; limestone forms the slag; coke reduces FeO in the hot lower part. Temperatures are approximate.',
        f: [
          ['Smelting', 'heating the ore with a reducing agent and a flux above the melting point of the metal; gangue leaves as slag'],
          ['Flux', 'a substance added to combine with gangue and form a fusible slag; acidic flux SiO₂, basic flux CaO (limestone)'],
          ['Slag', 'the fusible product of flux + gangue, e.g. CaSiO₃ (iron), FeSiO₃ (copper); it floats on the molten metal'],
          ['Matte', 'molten mixture of Cu₂S and FeS formed in copper smelting'],
          ['Blister copper', 'about 98% pure copper with blisters left by escaping SO₂'],
          ['Aluminothermic reduction', 'a metal oxide reduced by Al with a large release of heat: Cr₂O₃ + 2Al → 2Cr + Al₂O₃'],
          ['Auto-reduction', 'the ore reduces itself on roasting: HgS + O₂ → Hg + SO₂; Cu₂S + 2Cu₂O → 6Cu + SO₂']
        ],
        rx: [
          ['Fe₂O₃(s) + 3CO(g) → 2Fe(s) + 3CO₂(g)', 'Reduction of haematite by CO in the blast furnace'],
          ['CaCO₃ → CaO + CO₂ ; CaO(s) + SiO₂(s) → CaSiO₃(s)', 'Limestone as basic flux: silica leaves as calcium silicate slag'],
          ['2CuFeS₂(s) + O₂(g) → Cu₂S(l) + 2FeS(l) + SO₂(g)', 'Partial oxidation of copper pyrites in roasting and smelting'],
          ['2FeS(l) + 3O₂(g) → 2FeO(l) + 2SO₂(g) ; FeO(s) + SiO₂(s) → FeSiO₃(s)', 'Iron removed as ferrous silicate slag with silica as acidic flux'],
          ['2Cu₂S(l) + 3O₂(g) → 2Cu₂O(l) + 2SO₂(g)', 'Partial oxidation of Cu₂S in the converter'],
          ['2Cu₂O(l) + Cu₂S(l) → 6Cu(l) + SO₂(g)', 'Auto-reduction giving blister copper'],
          ['ZnO(s) + C(s) → Zn(g) + CO(g)', 'Reduction by coke above about 1200 K; zinc distils out as vapour'],
          ['Mn₃O₄(s) + 4C(s) → 3Mn(s) + 4CO(g)', 'Reduction by carbon'],
          ['Ag₂O(s) + H₂(g) → 2Ag(s) + H₂O(l) ; Fe₃O₄(s) + 4H₂(g) → 3Fe(s) + 4H₂O', 'Reduction by hydrogen'],
          ['2NiO(s) + CO(g) + H₂(g) → 2Ni(s) + CO₂(g) + H₂O', 'Reduction by water gas (CO + H₂)'],
          ['Cr₂O₃ + 2Al → 2Cr + Al₂O₃ ; Fe₂O₃ + 2Al → 2Fe + Al₂O₃', 'Aluminothermic (thermite) reduction; very exothermic'],
          ['TiO₂ + 2Mg → Ti + 2MgO ; ThO₂ + 2Ca → Th + 2CaO', 'Reduction by reactive metals (ThO₂ at about 1250 K)'],
          ['HgS(s) + O₂(g) → Hg(l) + SO₂(g)', 'Auto-reduction of cinnabar on roasting']
        ],
        der: [
          {
            kind: 'Process', h: 'Smelting of haematite in the blast furnace',
            fig: FIG_BLAST,
            steps: [
              'The charge (roasted haematite, coke and limestone) is fed in at the top; a blast of hot air is blown in through the tuyeres near the bottom.',
              'Near the tuyeres coke burns, raising the temperature to about 2000 K: C + O₂ → CO₂. Higher up, CO₂ meets more coke and forms CO: CO₂ + C → 2CO.',
              'In the cooler upper part (about 500–900 K), CO reduces the oxides: 3Fe₂O₃ + CO → 2Fe₃O₄ + CO₂; Fe₃O₄ + CO → 3FeO + CO₂ (overall Fe₂O₃ + 3CO → 2Fe + 3CO₂).',
              'In the middle (about 900–1500 K) limestone decomposes, CaCO₃ → CaO + CO₂, and the basic flux removes acidic silica: CaO + SiO₂ → CaSiO₃ (slag).',
              'In the hotter lower part, coke reduces the remaining FeO: FeO + C → Fe + CO. The iron melts and collects at the bottom, with the lighter molten slag floating on it; both are tapped off separately.'
            ],
            res: 'Pig iron (about 4% carbon) from the bottom, calcium silicate slag above it, and CO-rich waste gases from the top.'
          },
          {
            kind: 'Process', h: 'Extraction of copper from copper pyrites',
            steps: [
              'Concentration: the sulphide ore is concentrated by froth flotation.',
              'Roasting: the concentrate is heated in air; sulphur and arsenic impurities are removed as volatile oxides and the ore is partly oxidised: 2CuFeS₂ + O₂ → Cu₂S + 2FeS + SO₂.',
              'Smelting: the roasted ore is heated with silica (acidic flux). Iron sulphide is oxidised and removed as slag: 2FeS + 3O₂ → 2FeO + 2SO₂; FeO + SiO₂ → FeSiO₃. The molten Cu₂S with a little FeS (matte) collects at the bottom.',
              'Conversion: the matte is blown with air in a converter with silica. The remaining FeS is slagged, and Cu₂S is partly oxidised: 2Cu₂S + 3O₂ → 2Cu₂O + 2SO₂.',
              'Auto-reduction: Cu₂O reacts with the remaining Cu₂S: 2Cu₂O + Cu₂S → 6Cu + SO₂. As the copper solidifies, escaping SO₂ leaves blisters on the surface (blister copper).',
              'Refining: blister copper is purified by electrolytic refining.'
            ],
            res: 'Blister copper (about 98% pure), refined electrolytically to pure copper.'
          }
        ],
        ex: [
          ['What is the role of limestone in the extraction of iron from its oxide Fe₂O₃?', 'Limestone decomposes in the furnace to quicklime: CaCO₃ → CaO + CO₂. CaO is a <b>basic flux</b>: it combines with the acidic gangue silica to form a fusible slag, CaO + SiO₂ → CaSiO₃. The slag floats on the molten iron and is removed, so the gangue leaves the furnace.'],
          ['What is the role of silica in the extraction of copper?', 'Silica is an <b>acidic flux</b>. It removes the iron present in copper pyrites (as FeO, formed by oxidising FeS) as fusible ferrous silicate slag: FeO + SiO₂ → FeSiO₃. This leaves the copper as matte (Cu₂S with a little FeS).'],
          ['Why is aluminium, and not carbon, used to reduce Cr₂O₃?', 'Chromium forms carbides with carbon, and the Al₂O₃ line lies well below the Cr₂O₃ line in the Ellingham diagram, so ΔG° for Cr₂O₃ + 2Al → 2Cr + Al₂O₃ is large and negative. The reaction is so exothermic that the chromium is obtained molten, free of carbon.']
        ],
        rules: [['Acidic gangue needs a basic flux, and the reverse.', 'Silica (acidic) is removed by CaO in the iron furnace; FeO (basic) is removed by SiO₂ in copper extraction.'], ['Carbon reduction fails for metals that form carbides or have very stable oxides.', 'Al₂O₃, MgO and CaO cannot be reduced by carbon at practical temperatures; Al and Mg are made by electrolysis.']],
        hooks: [['Flux + gangue = slag', 'A slag is always a silicate in these examples: CaSiO₃ for iron, FeSiO₃ for copper.'], ['Matte is the middleman; blister is the result', 'Matte (Cu₂S + FeS) → converter → blister copper.']],
        mist: ['Calling limestone the reducing agent in the blast furnace. Limestone is the flux; coke and CO are the reducing agents.', 'Writing the auto-reduction as Cu₂S + Cu₂O → 2Cu + SO₂. The balanced equation is 2Cu₂O + Cu₂S → 6Cu + SO₂.', 'Saying slag sinks below the metal. Slag is lighter and floats on the molten metal.'],
        board: 'Very frequent: the role of limestone, silica or a flux (2 or 3 marks), “Al₂O₃ cannot be reduced by carbon” (1 mark), the copper extraction from copper pyrites (5 marks with equations) and auto-reduction.',
        ask: ['1 mark: the oxide that cannot be reduced by carbon', '2 marks: role of limestone in the extraction of iron', '3 marks: explain gangue and slag with examples', '5 marks: extraction of copper from copper pyrites'],
        lab: 'reducesort'
      },
      {
        id: 'thermo', icon: '📉', name: 'Thermodynamic principle and the Ellingham diagram', sec: '1.4, 1.4.1 and 1.4.2',
        idea: '<p>Whether a reducing agent can reduce a metal oxide at a given temperature is a question of <b>Gibbs free energy</b>. A reaction is feasible only if its free energy change is negative: $\\Delta G = \\Delta H - T\\Delta S \\lt 0$. The standard free energy change is related to the equilibrium constant by $\\Delta G^{\\circ} = -RT\\ln K$, so a large negative ΔG° means the reaction goes almost to completion.</p><p><b>Coupling.</b> The reduction MO → M + ½O₂ has a positive ΔG° on its own. It becomes feasible when it is coupled with the oxidation of the reducing agent (C → CO, or another metal → its oxide), provided the sum of the two ΔG° values is negative.</p><p><b>The Ellingham diagram</b> (H. J. T. Ellingham, 1944) is a plot of ΔG° against temperature for the formation of oxides, all written <b>per mole of O₂</b> so that they can be compared directly: $\\frac{4x}{y}\\text{M} + \\text{O}_2 \\to \\frac{2}{y}\\text{M}_x\\text{O}_y$. Since $\\Delta G^{\\circ} = \\Delta H^{\\circ} - T\\Delta S^{\\circ}$, each line has slope $-\\Delta S^{\\circ}$.</p><ul><li>Most metal oxide lines <b>slope upwards</b>: a gas (O₂) is used up, ΔS° is negative, so ΔG° becomes less negative as T rises. Oxides become <b>less stable at higher temperature</b>.</li><li>The <b>C → CO line slopes downwards</b>: 2C + O₂ → 2CO doubles the moles of gas, ΔS° is positive, so CO becomes more stable as T rises. This is why carbon is such a useful reducing agent at high temperature.</li><li>The C → CO₂ line is almost <b>horizontal</b> (one mole of gas gives one mole of gas, ΔS° ≈ 0); the CO → CO₂ line slopes upwards (three moles of gas give two).</li><li>A line <b>changes slope suddenly at a phase change</b> of the metal (melting, and especially boiling), because ΔS° changes there: Zn boils at 1180 K, Mg at 1363 K, Hg at 630 K.</li></ul><p><b>Reading the diagram.</b> A line that lies <b>lower</b> belongs to a <b>more stable</b> oxide. Any element can reduce the oxide of an element whose line lies <b>above</b> its own at that temperature, because the coupled reaction then has a negative ΔG°. The farther apart the two lines, the more feasible the reduction.</p>',
        fig: FIG_ELL, cap: 'Ellingham diagram drawn from approximate standard data (per mole of O₂). Where the C → CO line passes below a metal oxide line, carbon can reduce that oxide: FeO above about 1000 K, ZnO above about 1200 K. The Al₂O₃ line lies below all the others shown, so Al₂O₃ cannot be reduced by carbon at ordinary furnace temperatures.',
        f: [
          ['Gibbs equation', '$\\Delta G = \\Delta H - T\\Delta S$; a reaction is feasible when $\\Delta G \\lt 0$'],
          ['Free energy and equilibrium', '$\\Delta G^{\\circ} = -RT\\ln K$ $= -2.303\\,RT\\log K$'],
          ['Ellingham diagram', 'plot of ΔG° (per mole of O₂) against T for the formation of oxides'],
          ['Slope of a line', '$\\text{slope} = -\\Delta S^{\\circ}$: positive for metal → oxide (ΔS° negative), negative for C → CO (ΔS° positive)'],
          ['Feasibility temperature', 'for a reduction with ΔH° and ΔS° both positive, it becomes feasible above $T = \\frac{\\Delta H^{\\circ}}{\\Delta S^{\\circ}}$'],
          ['Rule of the diagram', 'an element reduces the oxide of any element whose line lies above its own at that temperature'],
          ['FeO and carbon', 'the C → CO and Fe → FeO lines cross at about 1000 K; above it coke reduces FeO'],
          ['Limitations', 'it shows only thermodynamic feasibility: nothing about the rate, nothing about side reactions, and it assumes equilibrium']
        ],
        rx: [
          ['2Fe(s) + O₂(g) → 2FeO(s), ΔG° = −350 kJ ; 2C(s) + O₂(g) → 2CO(g), ΔG° = −480 kJ (both at 1500 K)', 'The two Ellingham reactions used in the textbook example'],
          ['2FeO(s) + 2C(s) → 2Fe(l) + 2CO(g), ΔG° = −130 kJ', 'Coupled reaction at 1500 K: feasible; −65 kJ per mole of FeO'],
          ['Cr₂O₃ + 2Al → Al₂O₃ + 2Cr', 'Feasible: the Al₂O₃ line lies below the Cr₂O₃ line'],
          ['2Ag₂O → 4Ag + O₂ ; 2HgO → 2Hg + O₂', 'These oxide lines reach ΔG° = 0 at low temperatures (from standard data about 470 K for Ag₂O and about 730 K for HgO; the textbook quotes 600 K and 700 K), so the oxides decompose on simple heating without a reducing agent']
        ],
        der: [
          {
            kind: 'Derivation', h: 'Explain the slopes of the lines in the Ellingham diagram from ΔG° = ΔH° − TΔS°',
            fig: FIG_ELL,
            steps: [
              'For the formation of an oxide, $\\Delta G^{\\circ} = \\Delta H^{\\circ} - T\\Delta S^{\\circ}$. Over a range with no phase change, ΔH° and ΔS° are nearly constant, so ΔG° against T is a straight line of slope $-\\Delta S^{\\circ}$ and intercept ΔH°.',
              'Metal → oxide, e.g. 2Zn(s) + O₂(g) → 2ZnO(s): one mole of gas is consumed, so ΔS° is negative. The slope $-\\Delta S^{\\circ}$ is positive: the line rises, and the oxide becomes less stable as T increases.',
              'C → CO: 2C(s) + O₂(g) → 2CO(g). One mole of gas gives two moles, so ΔS° is positive. The slope is negative: the line falls, and CO becomes more stable as T increases.',
              'C → CO₂: C(s) + O₂(g) → CO₂(g). One mole of gas gives one mole, so ΔS° ≈ 0 and the line is almost horizontal.',
              'CO → CO₂: 2CO(g) + O₂(g) → 2CO₂(g). Three moles of gas give two, ΔS° is negative, and the line slopes upwards.',
              'When the metal melts or boils, the entropy of the reactant side rises, so ΔS° of oxide formation becomes more negative and the line bends upwards more steeply (Zn at 1180 K, Mg at 1363 K, Hg at 630 K).'
            ],
            res: 'Slope = −ΔS°: metal oxide lines and CO → CO₂ rise, C → CO falls, C → CO₂ is flat, and lines bend upward at phase changes.'
          },
          {
            kind: 'Derivation', h: 'Show by coupling that coke can reduce FeO at 1500 K (textbook example)',
            steps: [
              'From the Ellingham diagram at 1500 K: 2Fe(s) + O₂(g) → 2FeO(s), $\\Delta G_1 = -350\\,\\text{kJ mol}^{-1}$.',
              'At the same temperature: 2C(s) + O₂(g) → 2CO(g), $\\Delta G_2 = -480\\,\\text{kJ mol}^{-1}$.',
              'Reverse the first reaction: 2FeO(s) → 2Fe(s) + O₂(g), $-\\Delta G_1 = +350\\,\\text{kJ mol}^{-1}$. On its own it is not feasible.',
              'Add it to the second reaction; O₂ cancels: 2FeO(s) + 2C(s) → 2Fe(l) + 2CO(g), $\\Delta G_3 = \\Delta G_2 - \\Delta G_1 = -480 + 350 = -130\\,\\text{kJ mol}^{-1}$.',
              'ΔG₃ is negative, so the coupled reaction is feasible. Per mole of FeO, $\\frac{\\Delta G_3}{2} = -65\\,\\text{kJ mol}^{-1}$.'
            ],
            res: 'FeO + C → Fe + CO has ΔG° = −65 kJ per mole of FeO at 1500 K: carbon reduces FeO because its C → CO line lies below the Fe → FeO line there.'
          }
        ],
        ex: [
          ['Using the Ellingham diagram, (i) can coke reduce Fe₂O₃ at about 1200 K? (ii) Out of coke and CO, which is the better reducing agent for ZnO?', '(i) Yes. Above about 1000 K the C → CO line lies below the Fe → FeO line, so ΔG° for FeO + C → Fe + CO is negative at 1200 K. (The higher oxides Fe₂O₃ and Fe₃O₄ are reduced even more easily, by CO in the cooler part of the furnace.)<br>(ii) <b>Coke.</b> The C → CO line falls with temperature and crosses below the Zn → ZnO line at about 1200 K, so above this ZnO + C → Zn + CO is feasible. The CO → CO₂ line rises and lies above the Zn → ZnO line over the whole working range of the furnace (up to about 1500 K), so CO cannot reduce ZnO there.'],
          ['For ZnO(s) + C(s) → Zn(g) + CO(g), ΔH° ≈ +370 kJ mol⁻¹ and ΔS° ≈ +309 J K⁻¹ mol⁻¹. Above what temperature is the reduction feasible?', 'Feasible when $\\Delta G^{\\circ} = \\Delta H^{\\circ} - T\\Delta S^{\\circ} \\lt 0$, that is when $T \\gt \\frac{\\Delta H^{\\circ}}{\\Delta S^{\\circ}}$.<br>$T = \\frac{370\\,000\\,\\text{J mol}^{-1}}{309\\,\\text{J K}^{-1}\\text{mol}^{-1}} = 1197\\,\\text{K}$.<br>So the reduction is feasible above about <b>1200 K</b>, which matches the crossing of the C → CO and Zn → ZnO lines. (Convert kJ to J before dividing.)'],
          ['Using the Ellingham diagram, predict the conditions under which (i) aluminium might reduce magnesia, (ii) magnesium could reduce alumina.', 'Per mole of O₂, the Mg → MgO line lies below the Al → Al₂O₃ line at ordinary and moderate temperatures, so <b>magnesium can reduce alumina</b> there. After magnesium boils (1363 K) the MgO line becomes much steeper and crosses above the Al₂O₃ line at a high temperature (roughly 1600 to 1700 K; the exact value depends on the data used). Above that crossing <b>aluminium can reduce magnesia</b>. In practice neither is used to make these metals, which are obtained by electrolysis.']
        ],
        rules: [['Lower line, more stable oxide; lower element reduces the oxide above it.', 'Compare at the same temperature, and always per mole of O₂.'], ['Carbon gets better as the furnace gets hotter.', 'Only the C → CO line slopes down, so carbon can reduce more oxides at higher temperatures, but not Al₂O₃, MgO or CaO at practical temperatures.'], ['A feasible reaction may still be slow.', 'The diagram says nothing about rate; that is its main limitation.']],
        hooks: [['Gas used up, line goes up', 'Fewer gas molecules after the reaction means ΔS° negative and an upward slope.'], ['C to CO is the only one going down the slide', 'The downward C → CO line crosses metal oxide lines one by one as T rises.']],
        mist: ['Saying the C → CO₂ line is parallel to the free energy (ΔG°) axis. It is almost parallel to the temperature axis (horizontal).', 'Comparing lines at different temperatures, or for different amounts of O₂. Each line is per mole of O₂, and two lines are compared at the same T.', 'Concluding from the diagram that a reaction will be fast. The diagram gives feasibility, not rate.', 'Forgetting to change kJ to J (or J to kJ) in $T = \\frac{\\Delta H^{\\circ}}{\\Delta S^{\\circ}}$.'],
        board: 'Almost certain to appear. One-mark questions on what is plotted, the sign of the C → CO slope and which reduction is feasible; a 3-mark “limitations of the Ellingham diagram” or “applications”; and a 5-mark question with the diagram (reduce FeO by coke, ZnO by coke versus CO, Al and MgO).',
        ask: ['1 mark: Ellingham diagram is a plot of ...', '1 mark: which reduction is not feasible?', '3 marks: limitations of the Ellingham diagram', '5 marks: explain the Ellingham diagram and its applications'],
        lab: 'ellex'
      },
      {
        id: 'electro', icon: '⚡', name: 'Electrochemical principle and the extraction of aluminium', sec: '1.5 and 1.5.1',
        idea: '<p>Reduction of a metal ion is also a matter of free energy. For a redox reaction with cell emf E°, $\\Delta G^{\\circ} = -nFE^{\\circ}$, where n is the number of electrons transferred and F is the Faraday (96500 C mol⁻¹). If E° is <b>positive</b>, ΔG° is <b>negative</b> and the reaction is feasible.</p><p><b>Displacement (hydrometallurgy).</b> A more reactive metal (lower, more negative standard reduction potential) reduces the ion of a less reactive metal in solution: Cu + 2Ag⁺ → Cu²⁺ + 2Ag (E° = 0.80 − 0.34 = +0.46 V), Zn + Cu²⁺ → Zn²⁺ + Cu (E° = +1.10 V). Copper in leach solutions from low-grade ores is recovered this way with scrap iron, and gold and silver with zinc.</p><p><b>Electrolysis.</b> Very reactive metals such as Na, Mg and Al have large negative reduction potentials. No ordinary chemical reducing agent reduces their ions economically, and in aqueous solution water is reduced in preference. These metals are obtained by electrolysis of their <b>fused (molten)</b> compounds.</p><p><b>Hall–Héroult process.</b> Pure alumina (from leaching bauxite) is dissolved in molten <b>cryolite</b>, Na₃AlF₆ (about 20% alumina), with some CaCl₂, in an iron tank lined with carbon, which is the <b>cathode</b>. Carbon blocks dipping into the melt are the <b>anodes</b>. The cell works above about 1270 K. Pure alumina melts above 2300 K and conducts poorly; cryolite and CaCl₂ <b>lower the melting point</b> and <b>raise the conductivity</b>. Aluminium is set free at the cathode and sinks as a molten layer; oxygen formed at the anode burns the carbon anodes to CO and CO₂, so the anodes are replaced from time to time.</p>',
        fig: FIG_HALL, cap: 'Hall–Héroult cell: alumina in molten cryolite is electrolysed between carbon anodes and the carbon-lined tank (cathode). Molten aluminium collects at the bottom.',
        f: [
          ['Free energy and cell emf', '$\\Delta G^{\\circ} = -nFE^{\\circ}$; feasible when $E^{\\circ} \\gt 0$ (so $\\Delta G^{\\circ} \\lt 0$)'],
          ['Cell emf', '$E^{\\circ}_{cell} = E^{\\circ}_{cathode} - E^{\\circ}_{anode}$ (standard reduction potentials)'],
          ['Faraday constant', 'F = 96500 C mol⁻¹ (charge on one mole of electrons)'],
          ['Electrolyte for Al', 'about 20% Al₂O₃ in molten cryolite Na₃AlF₆, with CaCl₂; above about 1270 K'],
          ['Role of cryolite', 'lowers the melting point of alumina and increases the electrical conductivity of the melt'],
          ['Electrodes', 'cathode: iron tank lined with carbon; anode: carbon blocks, slowly burnt away'],
          ['Overall reaction', '2Al₂O₃ + 3C → 4Al + 3CO₂']
        ],
        rx: [
          ['Cu(s) + 2Ag⁺(aq) → Cu²⁺(aq) + 2Ag(s)', 'E° = +0.46 V, n = 2: feasible displacement'],
          ['Zn(s) + Cu²⁺(aq) → Zn²⁺(aq) + Cu(s)', 'E° = +1.10 V, n = 2: feasible displacement'],
          ['Fe(s) + Cu²⁺(aq) → Fe²⁺(aq) + Cu(s)', 'Recovering copper from leach solutions with scrap iron'],
          ['Al₂O₃ → 2Al³⁺ + 3O²⁻', 'Ions present in the molten electrolyte'],
          ['Cathode: Al³⁺(melt) + 3e⁻ → Al(l)', 'Reduction; molten aluminium collects at the bottom'],
          ['Anode: C(s) + O²⁻(melt) → CO(g) + 2e⁻ ; C(s) + 2O²⁻(melt) → CO₂(g) + 4e⁻', 'Oxidation; the carbon anodes are consumed'],
          ['4Al³⁺(melt) + 6O²⁻(melt) + 3C(s) → 4Al(l) + 3CO₂(g)', 'Overall cell reaction (2Al₂O₃ + 3C → 4Al + 3CO₂)']
        ],
        der: [
          {
            kind: 'Process', h: 'Electrometallurgy of aluminium: the Hall–Héroult process',
            fig: FIG_HALL,
            steps: [
              'Pure alumina is obtained from bauxite by leaching with NaOH and heating the precipitated hydrated alumina.',
              'Cell: an iron tank lined with carbon acts as the cathode; carbon blocks dipping into the electrolyte act as the anodes.',
              'Electrolyte: a solution of about 20% alumina in molten cryolite, Na₃AlF₆, with about 10% CaCl₂ to lower the melting point further. The cell runs above about 1270 K. In the melt, Al₂O₃ → 2Al³⁺ + 3O²⁻.',
              'At the cathode: Al³⁺ + 3e⁻ → Al. Molten aluminium is denser than the electrolyte, sinks to the bottom and is tapped off.',
              'At the anode: oxide ions are discharged and the oxygen reacts with the carbon: C + O²⁻ → CO + 2e⁻ and C + 2O²⁻ → CO₂ + 4e⁻. The anodes burn away and are replaced periodically.',
              'Overall: 4Al³⁺ + 6O²⁻ + 3C → 4Al + 3CO₂, that is 2Al₂O₃ + 3C → 4Al + 3CO₂.'
            ],
            res: 'Aluminium of about 99% purity at the cathode; CO and CO₂ at the carbon anodes.'
          }
        ],
        ex: [
          ['Calculate ΔG° for Zn + Cu²⁺ → Zn²⁺ + Cu. E°(Zn²⁺/Zn) = −0.76 V, E°(Cu²⁺/Cu) = +0.34 V, F = 96500 C mol⁻¹. Is the reaction feasible?', '$E^{\\circ}_{cell} = E^{\\circ}_{Cu^{2+}/Cu} - E^{\\circ}_{Zn^{2+}/Zn} = 0.34 - (-0.76) = 1.10\\,\\text{V}$, and n = 2.<br>$\\Delta G^{\\circ} = -nFE^{\\circ} = -2\\times96500\\times1.10 = -212\\,300\\,\\text{J mol}^{-1}$ = <b>−212.3 kJ mol⁻¹</b>.<br>ΔG° is negative, so zinc reduces Cu²⁺ spontaneously.'],
          ['Why can aluminium not be obtained by electrolysis of an aqueous solution of an aluminium salt, and why is cryolite used instead?', 'Al³⁺ has a very negative reduction potential (−1.66 V). In water, H₂O (or H⁺) is reduced at the cathode first, so hydrogen, not aluminium, is set free. Molten alumina has no water, but it melts above 2300 K and conducts poorly. Dissolving it in molten cryolite (with CaCl₂) lowers the working temperature to about 1270 K and makes the melt a good conductor, which saves energy.']
        ],
        rules: [['Positive E°, negative ΔG°, feasible.', 'n and F are always positive, so the sign of ΔG° is opposite to the sign of E°.'], ['Reactive metals come from molten salts, never from water.', 'Na, Mg, Ca and Al are made by electrolysis of fused compounds.']],
        hooks: [['Cryolite = Cool and Conducting', 'It lowers the melting point and raises the conductivity.'], ['The anode eats itself', 'Carbon anodes burn away to CO₂ and must be replaced.']],
        mist: ['Saying cryolite reduces alumina. Cryolite is a solvent that lowers the melting point; electricity does the reducing.', 'Making the tank the anode. The carbon-lined iron tank is the cathode; the carbon blocks are the anodes.', 'Dropping the minus sign in ΔG° = −nFE°, or forgetting to change J to kJ.'],
        board: 'Expect “explain the electrometallurgy of aluminium” (5 marks with diagram and electrode reactions), “role of cryolite” (1 or 2 marks) and a short note on the electrochemical principle with ΔG° = −nFE° (3 marks).',
        ask: ['1 mark: the metal extracted by the Hall–Héroult process', '2 marks: role of cryolite', '3 marks: electrochemical principles of metallurgy', '5 marks: electrometallurgy of aluminium'],
        lab: 'thermocalc'
      },
      {
        id: 'refine', icon: '🔋', name: 'Refining: distillation, liquation and electrolytic refining', sec: '1.6, 1.6.1, 1.6.2 and 1.6.3',
        idea: '<p>The crude metal still contains impurities: unreacted ore, other metals and non-metals. Removing them is <b>refining</b>. The method depends on the metal and its impurities.</p><p><b>Distillation.</b> For <b>low-boiling, volatile metals</b> such as <b>zinc</b> (boiling point 1180 K) and <b>mercury</b> (630 K). The impure metal is heated; the metal vaporises and is condensed separately, leaving the non-volatile impurities behind.</p><p><b>Liquation.</b> For <b>low-melting metals</b> such as <b>tin</b> (melting point 505 K; some printings of the textbook give 904 K, but the accepted value is 505 K), <b>lead</b> (600 K), <b>bismuth</b> (545 K) and mercury, whose impurities melt at much higher temperatures. The impure metal is heated on the upper end of a <b>sloping hearth</b> in the absence of air, just above its melting point. The pure molten metal flows down and the solid impurities are left behind.</p><p><b>Electrolytic refining.</b> The impure metal is made the <b>anode</b>, a thin strip of the pure metal the <b>cathode</b>, and a solution of a salt of the metal the electrolyte. On passing current, the metal dissolves from the anode as ions and is deposited, pure, on the cathode.</p><ul><li><b>Silver</b> (the textbook example): anode impure silver, cathode pure silver, electrolyte silver nitrate acidified with nitric acid. Anode: Ag → Ag⁺ + e⁻; cathode: Ag⁺ + e⁻ → Ag.</li><li><b>Copper</b>: anode impure (blister) copper, cathode pure copper, electrolyte CuSO₄ acidified with H₂SO₄.</li></ul><p>Impurities that are <b>less electropositive</b> than the metal (gold, platinum) do not dissolve; they fall below the anode as <b>anode mud</b>, which is a valuable source of these metals. More electropositive impurities dissolve but stay in solution, since their ions are harder to reduce.</p>',
        fig: FIG_REF, cap: 'Electrolytic refining of silver: silver dissolves from the impure anode and is deposited on the pure cathode; less electropositive impurities collect as anode mud.',
        f: [
          ['Refining', 'removing impurities from the crude metal'],
          ['Distillation', 'volatile metals: Zn (b.p. 1180 K), Hg (b.p. 630 K)'],
          ['Liquation', 'low-melting metals on a sloping hearth: Sn (m.p. 505 K), Pb (600 K), Bi (545 K)'],
          ['Electrolytic refining', 'anode: impure metal; cathode: pure metal; electrolyte: a salt of the metal'],
          ['Silver', 'electrolyte AgNO₃ acidified with HNO₃'],
          ['Copper', 'electrolyte CuSO₄ acidified with H₂SO₄; anode mud contains Ag, Au, Pt'],
          ['Anode mud', 'less electropositive impurities that do not dissolve and settle below the anode']
        ],
        rx: [
          ['Anode: Ag(s) → Ag⁺(aq) + e⁻', 'Electrolytic refining of silver: the impure anode dissolves'],
          ['Cathode: Ag⁺(aq) + e⁻ → Ag(s)', 'Pure silver is deposited on the cathode'],
          ['Anode: Cu(s) → Cu²⁺(aq) + 2e⁻ ; Cathode: Cu²⁺(aq) + 2e⁻ → Cu(s)', 'Electrolytic refining of copper in acidified CuSO₄']
        ],
        der: [
          {
            kind: 'Process', h: 'Electrolytic refining of silver',
            fig: FIG_REF,
            steps: [
              'Electrolytic cell: anode, rods of impure silver; cathode, a thin plate of pure silver; electrolyte, aqueous silver nitrate acidified with nitric acid.',
              'On passing a current, silver at the anode is oxidised and goes into solution: Ag → Ag⁺ + e⁻.',
              'An equal amount of Ag⁺ is reduced at the cathode and deposited as pure silver: Ag⁺ + e⁻ → Ag.',
              'More electropositive impurities (such as Cu) also dissolve but remain in solution.',
              'Less electropositive impurities (such as Au) do not dissolve; they settle at the bottom below the anode as anode mud.'
            ],
            res: 'The anode slowly dissolves, the cathode grows with pure silver, and the impurities are left in solution or in the anode mud.'
          }
        ],
        ex: [
          ['Explain the principle of electrolytic refining with an example.', '<b>Principle:</b> the impure metal is the anode and a strip of the pure metal the cathode in a solution of a salt of the metal. The metal goes into solution at the anode and is deposited pure at the cathode; impurities stay in solution or fall as anode mud.<br><b>Example, copper:</b> anode impure copper, cathode pure copper, electrolyte acidified CuSO₄.<br>Anode: Cu → Cu²⁺ + 2e⁻. Cathode: Cu²⁺ + 2e⁻ → Cu.<br>Ag, Au and Pt collect in the anode mud; Fe and Zn stay in solution.'],
          ['Which refining method would you use for (i) zinc, (ii) tin, (iii) copper? Give the property used.', '(i) Zinc: <b>distillation</b>, because it is volatile (b.p. 1180 K).<br>(ii) Tin: <b>liquation</b>, because it melts at a low temperature (505 K) while its impurities do not.<br>(iii) Copper: <b>electrolytic refining</b>, because pure copper can be deposited from CuSO₄ solution while impurities stay in solution or in the anode mud.']
        ],
        rules: [['Impure at the anode, pure at the cathode.', 'In electrolytic refining the anode always dissolves and the cathode grows.'], ['Distil the low boilers, liquate the low melters.', 'Zn and Hg are distilled; Sn, Pb and Bi are liquated.']],
        hooks: [['Anode mud is a gold mine', 'Less electropositive metals such as Au and Pt collect under the anode.']],
        mist: ['Making the impure metal the cathode. It is the anode; the pure metal is the cathode.', 'Saying all impurities go to the anode mud. Only the less electropositive ones do; more electropositive ones stay dissolved in the electrolyte.', 'Calling liquation a melting of impurities. In liquation the metal melts and flows away; the impurities stay solid.'],
        board: 'A 3-mark “explain the principle of electrolytic refining with an example” comes often, with a one-mark on the anode used in refining copper. Distillation and liquation appear as one-mark matches or as part of a 5-mark question on refining methods.',
        ask: ['1 mark: the anode in the electrolytic refining of copper', '1 mark: liquation is used for ...', '3 marks: principle of electrolytic refining with an example'],
        lab: 'refinesort'
      },
      {
        id: 'zonevap', icon: '💎', name: 'Zone refining and vapour phase refining (Mond and van Arkel)', sec: '1.6.4 and 1.6.5',
        idea: '<p><b>Zone refining</b> gives metals of <b>very high purity</b>, as needed for semiconductors. It works on the principle of <b>fractional crystallisation</b>: <b>impurities are more soluble in the molten metal than in the solid metal</b>. An impure rod of the metal is placed in a tube filled with an <b>inert gas</b> (to prevent oxidation). A ring-shaped (induction) heater melts a narrow zone of the rod and moves slowly along it. As the heater moves on, pure metal crystallises out behind it, while the impurities pass into the molten zone and travel with it to one end. The process is repeated several times, and the impure end is cut off. Used for <b>germanium, silicon and gallium</b>.</p><p><b>Vapour phase refining</b>. The metal is turned into a volatile compound that is collected and then decomposed to give the pure metal. Two conditions must be met: (i) the metal must form a <b>volatile compound</b> with a readily available reagent, and (ii) the compound must be <b>easily decomposed</b> back to the metal.</p><ul><li><b>Mond process (nickel).</b> Impure nickel is heated in a stream of carbon monoxide at about <b>350 K</b>; nickel forms volatile nickel tetracarbonyl, Ni(CO)₄, and the impurities are left as solids. The vapour is heated to about <b>460 K</b>, where it decomposes to pure nickel and CO, which is recycled.</li><li><b>van Arkel method (titanium, zirconium).</b> Impure titanium is heated with iodine in an evacuated vessel at about <b>550 K</b> to form volatile TiI₄. The vapour is passed over a <b>tungsten filament</b> heated electrically to about <b>1800 K</b>; TiI₄ decomposes and pure titanium deposits on the filament. The iodine is used again. Zirconium is refined the same way through ZrI₄. The method removes oxygen and nitrogen present as impurities, which other methods cannot.</li></ul>',
        fig: FIG_ZONE, cap: 'Zone refining: the moving heater melts a narrow zone; impurities, more soluble in the melt, are swept to one end, which is then cut off.',
        figs: [{ svg: FIG_VAP, cap: 'Vapour phase refining. Left: the Mond process for nickel (350 K to form Ni(CO)₄, 460 K to decompose it). Right: the van Arkel method for titanium and zirconium (iodide formed at about 550 K, decomposed on a tungsten filament at about 1800 K).' }],
        f: [
          ['Zone refining principle', 'impurities are more soluble in the melt than in the solid metal (fractional crystallisation)'],
          ['Zone refining is used for', 'Ge, Si and Ga for semiconductors; done in an inert atmosphere'],
          ['Vapour phase refining: conditions', 'the metal forms a volatile compound with an available reagent, and the compound decomposes easily'],
          ['Mond process', 'Ni + 4CO → Ni(CO)₄ at about 350 K; Ni(CO)₄ → Ni + 4CO at about 460 K'],
          ['van Arkel method', 'Ti + 2I₂ → TiI₄ at about 550 K; TiI₄ → Ti + 2I₂ on a tungsten filament at about 1800 K'],
          ['Also by van Arkel', 'zirconium, through volatile ZrI₄']
        ],
        rx: [
          ['Ni(s) + 4CO(g) → Ni(CO)₄(g)', 'Mond process, about 350 K: volatile nickel tetracarbonyl forms'],
          ['Ni(CO)₄(g) → Ni(s) + 4CO(g)', 'Mond process, about 460 K: pure nickel deposits, CO is reused'],
          ['Ti(s) + 2I₂(s) → TiI₄(g)', 'van Arkel method, about 550 K, in an evacuated vessel'],
          ['TiI₄(g) → Ti(s) + 2I₂(g)', 'van Arkel method, on a tungsten filament at about 1800 K'],
          ['Zr(s) + 2I₂(s) → ZrI₄(g) ; ZrI₄(g) → Zr(s) + 2I₂(g)', 'van Arkel refining of zirconium (decomposition on a hot tungsten filament)']
        ],
        der: [
          {
            kind: 'Process', h: 'Zone refining of germanium',
            fig: FIG_ZONE,
            steps: [
              'A rod of impure germanium is placed in a tube filled with an inert gas to prevent oxidation.',
              'A ring-shaped induction heater at one end melts a narrow zone of the rod.',
              'The heater is moved slowly along the rod. Behind it, pure germanium crystallises from the melt, because the impurities are more soluble in the melt than in the solid.',
              'The impurities therefore move along with the molten zone and collect at the far end of the rod.',
              'The pass is repeated several times in the same direction, and the impure end is cut off.'
            ],
            res: 'Germanium (or silicon, gallium) of very high purity for semiconductor devices.'
          },
          {
            kind: 'Process', h: 'Refining of nickel by the Mond process',
            fig: FIG_VAP,
            steps: [
              'Impure nickel is heated in a stream of carbon monoxide at about 350 K.',
              'Nickel combines with CO to form volatile nickel tetracarbonyl: Ni + 4CO → Ni(CO)₄. The impurities do not react and are left behind as solids.',
              'The Ni(CO)₄ vapour is led into another chamber and heated to about 460 K.',
              'The tetracarbonyl decomposes: Ni(CO)₄ → Ni + 4CO. Pure nickel deposits, and the CO is recycled.'
            ],
            res: 'Very pure nickel, obtained through the volatile, easily decomposed Ni(CO)₄.'
          },
          {
            kind: 'Process', h: 'Refining of titanium by the van Arkel method',
            steps: [
              'Impure titanium is heated with iodine in an evacuated vessel at about 550 K.',
              'Titanium forms volatile titanium tetraiodide, leaving the impurities behind: Ti + 2I₂ → TiI₄.',
              'The TiI₄ vapour is passed over (or meets) a tungsten filament heated electrically to about 1800 K.',
              'TiI₄ decomposes on the hot filament: TiI₄ → Ti + 2I₂. Pure titanium deposits on the filament.',
              'The iodine set free is used again to react with more impure titanium.'
            ],
            res: 'Very pure titanium on the tungsten filament; zirconium is refined in the same way through ZrI₄.'
          }
        ],
        ex: [
          ['Describe a method for refining nickel.', 'Nickel is refined by the <b>Mond process</b>. Impure nickel is heated in CO at about 350 K, forming volatile nickel tetracarbonyl, Ni + 4CO → Ni(CO)₄; the impurities are left behind. The vapour is heated to about 460 K, where it decomposes, Ni(CO)₄ → Ni + 4CO, giving pure nickel. The CO is reused.'],
          ['What is the role of iodine in the refining of zirconium? What are the basic requirements for vapour phase refining?', 'Iodine converts impure zirconium into volatile ZrI₄, which separates from the non-volatile impurities and is then decomposed on a hot tungsten filament to pure zirconium; the iodine is set free and reused.<br>Requirements: (i) the metal must form a volatile compound with an easily available reagent; (ii) the volatile compound must be easily decomposable, so that the metal is recovered.']
        ],
        rules: [['Zone refining is for the ultra-pure; vapour phase is for volatile compounds.', 'Ge, Si, Ga by zone refining; Ni by Mond; Ti and Zr by van Arkel.'], ['Lower temperature to form, higher temperature to break.', 'Ni(CO)₄ forms at 350 K and decomposes at 460 K; TiI₄ forms at 550 K and decomposes at 1800 K.']],
        hooks: [['Mond: Ni with CO, 350 in, 460 out', 'Form the carbonyl at 350 K, break it at 460 K.'], ['van Arkel: I for Titanium, W for the wire', 'Iodine makes TiI₄; the tungsten (W) filament decomposes it.']],
        mist: ['Swapping the two Mond temperatures. Formation at about 350 K, decomposition at about 460 K.', 'Saying zone refining works because impurities are more soluble in the solid. They are more soluble in the melt.', 'Writing Ni(CO)₆ or calling the tungsten filament a reactant. It is Ni(CO)₄, and the filament only provides the hot surface.'],
        board: 'Mond and van Arkel are one-mark favourites (which metal, which reagent, which temperature) and 3-mark “describe a method for refining nickel” or “explain zone refining with an example”. The basic requirements for vapour phase refining are a 2-mark question.',
        ask: ['1 mark: the Mond process is used to refine ...', '2 marks: basic requirements for vapour phase refining', '3 marks: zone refining with an example', '3 marks: role of iodine in refining zirconium'],
        lab: 'refinesort'
      },
      {
        id: 'apps', icon: '🏗️', name: 'Applications of Al, Zn, Fe, Cu and Au', sec: '1.7 (1.7.1 to 1.7.5)',
        idea: '<p>The textbook closes the unit with the uses of five metals. Learn two or three uses of each, with the property behind them.</p><p><b>Aluminium</b>: light, a good conductor of heat and electricity, and protected by a thin oxide layer. Used for cooking vessels, heat exchangers and heat sinks; foil for wrapping and food packaging; light, strong alloys with Cu, Mn, Mg and Si for aircraft and transport; chemical reactors, medical equipment, refrigeration units and gas pipelines (corrosion resistance); overhead power cables with a steel core for strength.</p><p><b>Zinc</b>: <b>galvanising</b> iron and steel to stop rusting (zinc is more electropositive than iron and corrodes first); die-castings for the automobile, electrical and hardware industries; zinc oxide in paints, rubber, cosmetics, pharmaceuticals, plastics, inks, batteries and textiles; zinc sulphide in luminous paints, fluorescent lights and X-ray screens; brass (Cu + Zn) for water valves and communication equipment.</p><p><b>Iron</b>: as steel, for bridges, electricity pylons, bicycle chains, cutting tools and rifle barrels; cast iron for pipes, valves, pumps and stoves; magnets from iron, its alloys and compounds; <b>stainless steel</b> (with Cr and Ni) for architecture, bearings, cutlery, surgical instruments and jewellery; nickel steel for cables, automobiles and aircraft parts; chrome steel for cutting tools and crushing machines. The <b>iron pillar in Delhi</b>, about 1600 years old, has hardly rusted, thanks to a thin protective layer (misawite) on its surface.</p><p><b>Copper</b>: one of the first metals used by people (bronze, Cu + Sn, gave the Bronze Age its name); coins and ornaments with gold and other metals; electrical wires, water pipes and electrical parts, because of its high conductivity and resistance to corrosion.</p><p><b>Gold</b>: coinage and as a monetary standard; jewellery, alloyed with copper for hardness; electroplating of watches, artificial joints, cheap jewellery, dental fillings and electrical connectors; gold nanoparticles to raise the efficiency of solar cells and as catalysts.</p>',
        f: [
          ['Aluminium', 'cooking vessels and heat sinks, foil and packaging, aircraft alloys, overhead cables with a steel core, chemical and medical equipment'],
          ['Zinc', 'galvanising iron, die-castings, ZnO in paints and rubber, ZnS in luminous paints and X-ray screens, brass'],
          ['Iron', 'steel structures and tools, cast iron pipes and stoves, magnets, stainless steel cutlery and surgical tools, nickel and chrome steels'],
          ['Copper', 'electrical wires and water pipes, coins and ornaments, bronze and brass'],
          ['Gold', 'coinage and monetary standard, jewellery (with Cu), electroplating, dental fillings, connectors, nanoparticles in solar cells and catalysis'],
          ['Galvanising', 'coating iron with zinc; zinc corrodes in preference to iron (sacrificial protection)']
        ],
        ex: [
          ['Copper conducts electricity better than aluminium, yet aluminium is used for overhead power lines. Why?', 'Aluminium is about one-third as dense as copper, so for the same resistance an aluminium conductor is much lighter and cheaper, and the pylons can be farther apart. Its oxide layer protects it from corrosion. A steel core is added to give the cable the strength it lacks.'],
          ['Why does a zinc coating protect iron even when the coating is scratched?', 'Zinc is more electropositive than iron (E° of Zn²⁺/Zn is −0.76 V, of Fe²⁺/Fe is −0.44 V). Where the iron is exposed, zinc is oxidised in preference to iron, so the iron stays protected until the zinc is used up. This is sacrificial protection, the basis of galvanising.']
        ],
        rules: [['Name the property with the use.', 'Light and corrosion-resistant (Al in aircraft), more electropositive than Fe (Zn in galvanising), highly conducting (Cu in wires), inert and lustrous (Au in jewellery and contacts).']],
        hooks: [['A-Z-F-C-G: Air, Zinc coat, Frame, Cable, Gift', 'Aluminium for aircraft, zinc for coating iron, iron for frames, copper for cables, gold for gifts and jewellery.']],
        mist: ['Saying gold is used pure in jewellery. Pure gold is too soft; it is alloyed with copper.', 'Saying zinc is used to galvanise copper. Galvanising is coating iron or steel with zinc.'],
        board: 'Usually a 2 or 3-mark “give the uses of zinc / aluminium / gold” and one-mark questions such as the metal used for galvanising. Write uses as short numbered points.',
        ask: ['1 mark: the metal used for galvanising iron', '2 marks: two uses of gold', '3 marks: uses of zinc']
      }
    ],
    sheet: [
      {
        h: 'Important ores', head: ['Metal', 'Ore', 'Formula'],
        rows: [
          ['Aluminium', 'Bauxite; diaspore', 'Al₂O₃·nH₂O; Al₂O₃·H₂O'],
          ['Iron', 'Haematite; magnetite; siderite; limonite', 'Fe₂O₃; Fe₃O₄; FeCO₃; Fe₂O₃·3H₂O'],
          ['Iron (not used for extraction)', 'Iron pyrites', 'FeS₂'],
          ['Copper', 'Copper pyrites; copper glance; cuprite', 'CuFeS₂; Cu₂S; Cu₂O'],
          ['Copper', 'Malachite; azurite', 'CuCO₃·Cu(OH)₂; 2CuCO₃·Cu(OH)₂'],
          ['Zinc', 'Zinc blende (sphalerite); calamine; zincite', 'ZnS; ZnCO₃; ZnO'],
          ['Lead', 'Galena; anglesite; cerussite', 'PbS; PbSO₄; PbCO₃'],
          ['Silver', 'Argentite (silver glance); horn silver', 'Ag₂S; AgCl'],
          ['Tin', 'Cassiterite (tin stone)', 'SnO₂'],
          ['Mercury', 'Cinnabar', 'HgS']
        ]
      },
      {
        h: 'Concentration and conversion', head: ['Method', 'Principle', 'Used for'],
        rows: [
          ['Gravity separation', 'heavy ore settles; light gangue is washed away', 'native gold, haematite, tin stone'],
          ['Froth flotation', 'ore wetted by oil (collector xanthate, frother pine oil), gangue by water', 'sulphides: galena, zinc blende, copper pyrites'],
          ['Magnetic separation', 'difference in magnetic property', 'wolframite from tin stone; chromite from silica'],
          ['Leaching', 'ore dissolves in a reagent, gangue does not', 'Au, Ag (NaCN); bauxite (NaOH); Ni, Cu, Co (NH₃); ZnS (H₂SO₄ + O₂)'],
          ['Roasting', 'heating in excess air below the m.p.', 'sulphide ores → oxide + SO₂'],
          ['Calcination', 'heating strongly without air', 'carbonates and hydrated oxides → oxide + CO₂ or H₂O']
        ]
      },
      {
        h: 'Reactions to know', head: ['Process', 'Equation'],
        rows: [
          ['Cyanide leaching', '4Au + 8CN⁻ + O₂ + 2H₂O → 4[Au(CN)₂]⁻ + 4OH⁻'],
          ['Recovery of gold', 'Zn + 2[Au(CN)₂]⁻ → [Zn(CN)₄]²⁻ + 2Au'],
          ['Alkali leaching of bauxite', 'Al₂O₃ + 2NaOH + 3H₂O → 2Na[Al(OH)₄]'],
          ['Precipitation of alumina', '2Na[Al(OH)₄] + 2CO₂ → Al₂O₃·3H₂O + 2NaHCO₃'],
          ['Acid leaching', '2ZnS + 2H₂SO₄ + O₂ → 2ZnSO₄ + 2S + 2H₂O'],
          ['Roasting', '2ZnS + 3O₂ → 2ZnO + 2SO₂'],
          ['Calcination', 'ZnCO₃ → ZnO + CO₂'],
          ['Blast furnace', 'Fe₂O₃ + 3CO → 2Fe + 3CO₂ ; CaO + SiO₂ → CaSiO₃'],
          ['Copper smelting', '2FeS + 3O₂ → 2FeO + 2SO₂ ; FeO + SiO₂ → FeSiO₃'],
          ['Copper converter', '2Cu₂S + 3O₂ → 2Cu₂O + 2SO₂ ; 2Cu₂O + Cu₂S → 6Cu + SO₂'],
          ['Aluminothermic', 'Cr₂O₃ + 2Al → 2Cr + Al₂O₃'],
          ['Auto-reduction', 'HgS + O₂ → Hg + SO₂'],
          ['Hall–Héroult', 'cathode Al³⁺ + 3e⁻ → Al; anode C + 2O²⁻ → CO₂ + 4e⁻; overall 2Al₂O₃ + 3C → 4Al + 3CO₂'],
          ['Mond', 'Ni + 4CO → Ni(CO)₄ (350 K); Ni(CO)₄ → Ni + 4CO (460 K)'],
          ['van Arkel', 'Ti + 2I₂ → TiI₄ (550 K); TiI₄ → Ti + 2I₂ (1800 K, W filament)']
        ]
      },
      {
        h: 'Thermodynamic and electrochemical principles', head: ['Idea', 'Formula or statement'],
        rows: [
          ['Gibbs equation', '$\\Delta G = \\Delta H - T\\Delta S$; feasible when $\\Delta G \\lt 0$'],
          ['Equilibrium', '$\\Delta G^{\\circ} = -RT\\ln K$'],
          ['Feasibility temperature', '$T = \\frac{\\Delta H^{\\circ}}{\\Delta S^{\\circ}}$ (above it, when both are positive)'],
          ['Slope of an Ellingham line', '$-\\Delta S^{\\circ}$: up for metal → oxide, down for C → CO, flat for C → CO₂'],
          ['Coupled reduction', 'ΔG°(MO + C → M + CO) = ½[ΔG°(C → CO) − ΔG°(M → MO)], per mole of O₂ lines'],
          ['Electrochemical principle', '$\\Delta G^{\\circ} = -nFE^{\\circ}$, F = 96500 C mol⁻¹'],
          ['Cell emf', '$E^{\\circ}_{cell} = E^{\\circ}_{cathode} - E^{\\circ}_{anode}$'],
          ['Key temperatures', 'C reduces FeO above about 1000 K and ZnO above about 1200 K']
        ]
      },
      {
        h: 'Refining at a glance', head: ['Method', 'Metals', 'Key point'],
        rows: [
          ['Distillation', 'Zn (b.p. 1180 K), Hg (630 K)', 'volatile metal distils, impurities stay'],
          ['Liquation', 'Sn (m.p. 505 K), Pb (600 K), Bi (545 K)', 'molten metal flows down a sloping hearth'],
          ['Electrolytic', 'Ag (AgNO₃ + HNO₃), Cu (CuSO₄ + H₂SO₄)', 'impure anode, pure cathode, anode mud'],
          ['Zone refining', 'Ge, Si, Ga', 'impurities more soluble in the melt; inert gas'],
          ['Mond', 'Ni', 'volatile Ni(CO)₄; 350 K and 460 K'],
          ['van Arkel', 'Ti, Zr', 'volatile iodide decomposed on a W filament']
        ],
        note: 'Ask yourself first: is the metal volatile (distil), low-melting (liquate), needed ultra-pure for electronics (zone), able to form a volatile compound (Mond, van Arkel), or deposited from its salt solution (electrolytic)?'
      }
    ],
    labs: [
      {
        id: 'balance', icon: '⚖️', title: 'Balance the metallurgy equations', desc: 'Type the coefficients for leaching, roasting, smelting, reduction and refining equations; the lab counts every atom on both sides.', type: 'balance',
        eqs: [
          { s: [['PbS', { Pb: 1, S: 1 }], ['O₂', { O: 2 }]], p: [['PbO', { Pb: 1, O: 1 }], ['SO₂', { S: 1, O: 2 }]], ans: [2, 3, 2, 2], note: 'Roasting of galena.' },
          { s: [['Fe₂O₃', { Fe: 2, O: 3 }], ['CO', { C: 1, O: 1 }]], p: [['Fe', { Fe: 1 }], ['CO₂', { C: 1, O: 2 }]], ans: [1, 3, 2, 3], note: 'Reduction of haematite in the blast furnace.' },
          { s: [['Au', { Au: 1 }], ['NaCN', { Na: 1, C: 1, N: 1 }], ['O₂', { O: 2 }], ['H₂O', { H: 2, O: 1 }]], p: [['Na[Au(CN)₂]', { Na: 1, Au: 1, C: 2, N: 2 }], ['NaOH', { Na: 1, O: 1, H: 1 }]], ans: [4, 8, 1, 2, 4, 4], note: 'Cyanide leaching of gold (molecular form).' },
          { s: [['Zn', { Zn: 1 }], ['Na[Au(CN)₂]', { Na: 1, Au: 1, C: 2, N: 2 }]], p: [['Na₂[Zn(CN)₄]', { Na: 2, Zn: 1, C: 4, N: 4 }], ['Au', { Au: 1 }]], ans: [1, 2, 1, 2], note: 'Gold displaced by zinc dust.' },
          { s: [['Al₂O₃', { Al: 2, O: 3 }], ['NaOH', { Na: 1, O: 1, H: 1 }], ['H₂O', { H: 2, O: 1 }]], p: [['Na[Al(OH)₄]', { Na: 1, Al: 1, O: 4, H: 4 }]], ans: [1, 2, 3, 2], note: 'Alkali leaching of bauxite.' },
          { s: [['Na[Al(OH)₄]', { Na: 1, Al: 1, O: 4, H: 4 }], ['CO₂', { C: 1, O: 2 }]], p: [['Al₂O₃·3H₂O', { Al: 2, O: 6, H: 6 }], ['NaHCO₃', { Na: 1, H: 1, C: 1, O: 3 }]], ans: [2, 2, 1, 2], note: 'Hydrated alumina precipitated by CO₂.' },
          { s: [['ZnS', { Zn: 1, S: 1 }], ['H₂SO₄', { H: 2, S: 1, O: 4 }], ['O₂', { O: 2 }]], p: [['ZnSO₄', { Zn: 1, S: 1, O: 4 }], ['S', { S: 1 }], ['H₂O', { H: 2, O: 1 }]], ans: [2, 2, 1, 2, 2, 2], note: 'Acid leaching of zinc blende.' },
          { s: [['CuFeS₂', { Cu: 1, Fe: 1, S: 2 }], ['O₂', { O: 2 }]], p: [['Cu₂S', { Cu: 2, S: 1 }], ['FeS', { Fe: 1, S: 1 }], ['SO₂', { S: 1, O: 2 }]], ans: [2, 1, 1, 2, 1], note: 'Partial oxidation of copper pyrites.' },
          { s: [['Cu₂O', { Cu: 2, O: 1 }], ['Cu₂S', { Cu: 2, S: 1 }]], p: [['Cu', { Cu: 1 }], ['SO₂', { S: 1, O: 2 }]], ans: [2, 1, 6, 1], note: 'Auto-reduction in the converter: blister copper.' },
          { s: [['Cr₂O₃', { Cr: 2, O: 3 }], ['Al', { Al: 1 }]], p: [['Cr', { Cr: 1 }], ['Al₂O₃', { Al: 2, O: 3 }]], ans: [1, 2, 2, 1], note: 'Aluminothermic reduction.' },
          { s: [['Fe₃O₄', { Fe: 3, O: 4 }], ['H₂', { H: 2 }]], p: [['Fe', { Fe: 1 }], ['H₂O', { H: 2, O: 1 }]], ans: [1, 4, 3, 4], note: 'Reduction by hydrogen.' },
          { s: [['Mn₃O₄', { Mn: 3, O: 4 }], ['C', { C: 1 }]], p: [['Mn', { Mn: 1 }], ['CO', { C: 1, O: 1 }]], ans: [1, 4, 3, 4], note: 'Reduction by carbon.' },
          { s: [['Al₂O₃', { Al: 2, O: 3 }], ['C', { C: 1 }]], p: [['Al', { Al: 1 }], ['CO₂', { C: 1, O: 2 }]], ans: [2, 3, 4, 3], note: 'Overall reaction of the Hall–Héroult cell.' },
          { s: [['Ni', { Ni: 1 }], ['CO', { C: 1, O: 1 }]], p: [['Ni(CO)₄', { Ni: 1, C: 4, O: 4 }]], ans: [1, 4, 1], note: 'Mond process, about 350 K.' },
          { s: [['Ag₂S', { Ag: 2, S: 1 }], ['NaCN', { Na: 1, C: 1, N: 1 }]], p: [['Na[Ag(CN)₂]', { Na: 1, Ag: 1, C: 2, N: 2 }], ['Na₂S', { Na: 2, S: 1 }]], ans: [1, 4, 2, 1], note: 'Leaching of argentite with sodium cyanide.' }
        ]
      },
      {
        id: 'thermocalc', icon: '🧮', title: 'ΔG calculator: feasibility of reduction', desc: 'Fresh numbers each time: the temperature above which a reduction becomes feasible, ΔG at a given temperature, coupled reductions read from Ellingham lines, and ΔG° = −nFE° for displacement reactions.', type: 'calc',
        gens: [
          { name: 'Feasibility temperature', gen: function (R) {
            var H = R.int(15, 40) * 10, S = R.int(12, 34) * 10, T = H * 1000 / S;
            return { q: 'For the reduction of a metal oxide by carbon, ΔH° = <b>+' + H + ' kJ mol⁻¹</b> and ΔS° = <b>+' + S + ' J K⁻¹ mol⁻¹</b>. Assuming both stay constant, find the temperature above which the reduction becomes feasible.', ans: T, unit: 'K', dp: 0, tol: 0.01,
              steps: 'The reaction is feasible when $\\Delta G^{\\circ} = \\Delta H^{\\circ} - T\\Delta S^{\\circ} \\lt 0$, that is when $T \\gt \\frac{\\Delta H^{\\circ}}{\\Delta S^{\\circ}}$.<br>Change ΔH° to joules: ' + H + ' kJ mol⁻¹ = ' + (H * 1000) + ' J mol⁻¹.<br>$T = \\frac{' + (H * 1000) + '}{' + S + '} = ' + fm(T, 1) + '\\,\\text{K}$<br>Above about <b>' + fm(T, 0) + ' K</b> the TΔS° term outweighs ΔH° and ΔG° becomes negative.' }; } },
          { name: 'ΔG at a temperature', gen: function (R) {
            var H = R.int(12, 45) * 10, S = R.int(10, 32) * 10, T = R.pick([600, 800, 1000, 1200, 1500, 1800]), G = H - T * S / 1000;
            return { q: 'A reduction has ΔH° = <b>+' + H + ' kJ mol⁻¹</b> and ΔS° = <b>+' + S + ' J K⁻¹ mol⁻¹</b>. Find ΔG° at <b>' + T + ' K</b> in kJ mol⁻¹ (type a minus sign if it is negative). Is the reduction feasible at this temperature?', ans: G, unit: 'kJ mol⁻¹', dp: 0, tol: 0.005,
              steps: '$\\Delta G^{\\circ} = \\Delta H^{\\circ} - T\\Delta S^{\\circ}$, with ΔS° in kJ: ' + S + ' J K⁻¹ mol⁻¹ = ' + fm(S / 1000, 3) + ' kJ K⁻¹ mol⁻¹.<br>$\\Delta G^{\\circ} = ' + H + ' - ' + T + '\\times' + fm(S / 1000, 3) + ' = ' + H + ' - ' + fm(T * S / 1000, 0) + '$<br>= <b>' + fm(G, 0) + ' kJ mol⁻¹</b>. ' + (G < 0 ? 'ΔG° is negative, so the reduction is feasible at ' + T + ' K.' : G > 0 ? 'ΔG° is positive, so the reduction is not feasible at ' + T + ' K; it needs a temperature above ' + fm(H * 1000 / S, 0) + ' K.' : 'ΔG° is zero: this is the temperature at which the reaction just becomes feasible.') }; } },
          { name: 'Coupled reduction (Ellingham)', gen: function (R) {
            var ox = R.pick([['FeO', 'Fe', 'FeO'], ['ZnO', 'Zn', 'ZnO']]), red = ox[0] === 'FeO' ? 'C' : R.pick(['C', 'CO']), T = R.pick(red === 'CO' ? [800, 1000, 1200, 1400] : [800, 1000, 1200, 1400, 1600]);
            var r5 = function (x) { return Math.round(x / 5) * 5; }, gM = r5(ell(ox[2]).g(T)), gR = r5(ell(red === 'C' ? 'CO' : 'CO2').g(T)), G = (gR - gM) / 2;
            var eqM = '2' + ox[1] + ' + O₂ → 2' + ox[0], eqR = red === 'C' ? '2C + O₂ → 2CO' : '2CO + O₂ → 2CO₂', net = ox[0] + ' + ' + red + ' → ' + ox[1] + ' + ' + (red === 'C' ? 'CO' : 'CO₂');
            return { q: 'Read from an Ellingham diagram at <b>' + T + ' K</b>: ' + eqM + ', ΔG° = <b>' + fm(gM, 0) + ' kJ mol⁻¹</b>; ' + eqR + ', ΔG° = <b>' + fm(gR, 0) + ' kJ mol⁻¹</b>. Find ΔG° for <b>' + net + '</b> in kJ per mole of ' + ox[0] + '. Is the reduction feasible?', ans: G, unit: 'kJ mol⁻¹', dp: 1, tol: 0.005,
              steps: 'Reverse the oxide formation: 2' + ox[0] + ' → 2' + ox[1] + ' + O₂, ΔG° = ' + sgn(-gM, 0) + ' kJ.<br>Add ' + eqR + ' (ΔG° = ' + fm(gR, 0) + ' kJ); O₂ cancels: 2' + ox[0] + ' + 2' + red + ' → 2' + ox[1] + ' + 2' + (red === 'C' ? 'CO' : 'CO₂') + ', ΔG° = ' + fm(gR, 0) + ' + (' + sgn(-gM, 0) + ') = ' + fm(gR - gM, 0) + ' kJ.<br>Per mole of ' + ox[0] + ': ' + fm(gR - gM, 0) + ' ÷ 2 = <b>' + fm(G, 1) + ' kJ mol⁻¹</b>.<br>' + (G < 0 ? 'Negative: the reduction is feasible at ' + T + ' K (the ' + (red === 'C' ? 'C → CO' : 'CO → CO₂') + ' line lies below the ' + ox[1] + ' → ' + ox[0] + ' line).' : G > 0 ? 'Positive: not feasible at ' + T + ' K (the ' + (red === 'C' ? 'C → CO' : 'CO → CO₂') + ' line lies above the ' + ox[1] + ' → ' + ox[0] + ' line).' : 'Zero: the two lines cross at this temperature.') }; } },
          { name: 'ΔG° = −nFE°', gen: function (R) {
            var c = R.pick([
              ['Zn + Cu²⁺ → Zn²⁺ + Cu', 2, 0.34, -0.76, 'Cu²⁺/Cu', 'Zn²⁺/Zn'], ['Fe + Cu²⁺ → Fe²⁺ + Cu', 2, 0.34, -0.44, 'Cu²⁺/Cu', 'Fe²⁺/Fe'],
              ['Cu + 2Ag⁺ → Cu²⁺ + 2Ag', 2, 0.80, 0.34, 'Ag⁺/Ag', 'Cu²⁺/Cu'], ['Zn + 2Ag⁺ → Zn²⁺ + 2Ag', 2, 0.80, -0.76, 'Ag⁺/Ag', 'Zn²⁺/Zn'],
              ['Zn + Fe²⁺ → Zn²⁺ + Fe', 2, -0.44, -0.76, 'Fe²⁺/Fe', 'Zn²⁺/Zn'], ['Mg + Zn²⁺ → Mg²⁺ + Zn', 2, -0.76, -2.37, 'Zn²⁺/Zn', 'Mg²⁺/Mg'],
              ['Ni + Cu²⁺ → Ni²⁺ + Cu', 2, 0.34, -0.25, 'Cu²⁺/Cu', 'Ni²⁺/Ni'], ['Fe + 2Ag⁺ → Fe²⁺ + 2Ag', 2, 0.80, -0.44, 'Ag⁺/Ag', 'Fe²⁺/Fe'],
              ['2Al + 3Cu²⁺ → 2Al³⁺ + 3Cu', 6, 0.34, -1.66, 'Cu²⁺/Cu', 'Al³⁺/Al'], ['Cu + Zn²⁺ → Cu²⁺ + Zn', 2, -0.76, 0.34, 'Zn²⁺/Zn', 'Cu²⁺/Cu'],
              ['Cu + Fe²⁺ → Cu²⁺ + Fe', 2, -0.44, 0.34, 'Fe²⁺/Fe', 'Cu²⁺/Cu'], ['2Ag + Cu²⁺ → 2Ag⁺ + Cu', 2, 0.34, 0.80, 'Cu²⁺/Cu', 'Ag⁺/Ag']
            ]);
            var E = Math.round((c[2] - c[3]) * 100) / 100, G = -c[1] * FARADAY * E / 1000;
            return { q: 'Find ΔG° in kJ mol⁻¹ for <b>' + c[0] + '</b> and say whether the reaction is feasible. Standard reduction potentials: E°(' + c[4] + ') = ' + fm(c[2], 2) + ' V, E°(' + c[5] + ') = ' + fm(c[3], 2) + ' V; F = 96500 C mol⁻¹.', ans: G, unit: 'kJ mol⁻¹', dp: 1, tol: 0.01,
              steps: 'The species reduced is the cathode couple, ' + c[4] + '; the metal oxidised is the anode couple, ' + c[5] + '.<br>$E^{\\circ}_{cell} = E^{\\circ}_{cathode} - E^{\\circ}_{anode}$ = ' + fm(c[2], 2) + ' − (' + fm(c[3], 2) + ') = ' + fm(E, 2) + ' V; electrons transferred n = ' + c[1] + '.<br>$\\Delta G^{\\circ} = -nFE^{\\circ}$ = −' + c[1] + ' × 96500 × ' + fm(E, 2) + ' = ' + fm(-c[1] * FARADAY * E, 0) + ' J mol⁻¹ = <b>' + fm(G, 1) + ' kJ mol⁻¹</b>.<br>' + (G < 0 ? 'E° is positive and ΔG° negative: the reaction is feasible.' : 'E° is negative and ΔG° positive: the reaction is not feasible; the reverse reaction takes place.') }; } }
        ]
      },
      {
        id: 'orecalc', icon: '⛏️', title: 'Ore calculator: how much metal?', desc: 'New numbers each time: the percentage of metal in an ore mineral, and the mass of metal in a load of ore of given purity.', type: 'calc',
        gens: [
          { name: 'Percentage of metal', gen: function (R) {
            var m = R.pick(MINS), mm = molar(m), pc = 100 * m.n * AM[m.M] / mm;
            return { q: 'Calculate the percentage by mass of ' + m.metal + ' in <b>' + m.name + ', ' + m.f + '</b>. (' + atomsText(m) + ')', ans: pc, unit: '%', dp: 2, tol: 0.005,
              steps: 'Molar mass of ' + m.f + ' = ' + m.parts.map(function (p) { return (p[1] > 1 ? p[1] + ' × ' : '') + fm(AM[p[0]], 2); }).join(' + ') + ' = ' + fm(mm, 2) + ' g mol⁻¹.<br>Mass of ' + m.metal + ' in one mole = ' + (m.n > 1 ? m.n + ' × ' : '') + fm(AM[m.M], 2) + ' = ' + fm(m.n * AM[m.M], 2) + ' g.<br>Percentage = ' + fm(m.n * AM[m.M], 2) + ' ÷ ' + fm(mm, 2) + ' × 100 = <b>' + fm(pc, 2) + '%</b>.' }; } },
          { name: 'Metal from a load of ore', gen: function (R) {
            var m = R.pick(MINS), t = R.pick([1, 2, 5, 10, 20, 50]), p = R.int(8, 18) * 5, mm = molar(m), frac = m.n * AM[m.M] / mm, kg = t * 1000 * p / 100 * frac;
            return { q: 'A load of <b>' + t + ' tonne' + (t > 1 ? 's' : '') + '</b> of ore contains <b>' + p + '%</b> of ' + m.name + ', ' + m.f + ', by mass; the rest is gangue. What is the maximum mass of ' + m.metal + ' (in kg) that can be extracted? (' + atomsText(m) + '; 1 tonne = 1000 kg)', ans: kg, unit: 'kg', dp: 1, tol: 0.01,
              steps: 'Mass of ' + m.f + ' = ' + p + '% of ' + (t * 1000) + ' kg = ' + fm(t * 1000 * p / 100, 1) + ' kg.<br>Fraction of ' + m.metal + ' in ' + m.f + ' = ' + fm(m.n * AM[m.M], 2) + ' ÷ ' + fm(mm, 2) + ' = ' + fm(frac, 4) + '.<br>Mass of ' + m.metal + ' = ' + fm(t * 1000 * p / 100, 1) + ' × ' + fm(frac, 4) + ' = <b>' + fm(kg, 1) + ' kg</b> (assuming complete extraction).' }; } }
        ]
      },
      {
        id: 'ellex', icon: '📉', title: 'Ellingham explorer', desc: 'Slide the temperature and read ΔG° for seven oxide lines, then see which reductions (by carbon, CO or aluminium) are feasible at that temperature.', type: 'custom',
        html: function (S) {
          if (S.T == null) S.T = 1200;
          return '<label class="oc-mono" style="font-size:12px;display:flex;flex-wrap:wrap;gap:6px 10px;align-items:center;margin:6px 0">Temperature T <input type="range" data-k="T" min="400" max="2000" step="50" value="' + S.T + '" style="flex:1;max-width:340px;min-width:160px"><b data-show="T">' + S.T + '</b> K</label>' +
            '<canvas id="u1ell" style="width:100%;height:300px;background:#fff;border:1px solid var(--line);border-radius:14px;display:block"></canvas>' +
            '<p class="oc-small" style="margin-top:6px">' + ELL.map(function (l) { return '<b style="color:' + l.col + '">━ ' + l.lab + '</b>'; }).join(' &nbsp; ') + '</p><div id="u1ellout" class="oc-out"></div>' +
            '<p class="oc-small">Lines are drawn from approximate standard data, per mole of O₂ (temperature across, ΔG° in kJ up the side). They show the shapes and crossings of the textbook diagram; read exact values from the book’s figure in the exam.</p>';
        },
        update: function (S, api) {
          var o = api.$('#u1ellout'); if (!o) return;
          var T = +S.T || 1200;
          api.plot('u1ell', { x: [300, 2000], y: [-1100, 0], fns: ELL.map(function (l) { return { f: l.g, col: l.col, w: l.k === 'CO' ? 3 : 2 }; }), segs: [{ x1: T, y1: -1100, x2: T, y2: 0, col: '#5A6278', dash: [5, 4] }], pts: ELL.map(function (l) { return { x: T, y: l.g(T), col: l.col, r: 4 }; }) });
          var cell = function (a, b) { return '<tr><td><b style="color:var(--navy)">' + a + '</b></td><td>' + b + '</td></tr>'; };
          var rows = ELL.map(function (l) { return cell(l.eq, fm(l.g(T), 0) + ' kJ per mol O₂'); }).join('');
          var feas = function (red, ox, rname, oname) { var d = ell(red).g(T) - ell(ox).g(T); return cell(rname + ' reduces ' + oname + '?', (d < 0 ? '<b style="color:#1F8B5C">Yes</b>' : '<b style="color:#C23A3A">No</b>') + ' (ΔG° ≈ ' + fm(d, 0) + ' kJ per mol O₂)'); };
          o.innerHTML = '<div class="oc-eq">T = ' + T + ' K</div><div class="oc-scroll"><table class="oc-tbl">' + rows + '</table></div>' +
            '<div class="oc-scroll" style="margin-top:8px"><table class="oc-tbl">' + feas('CO', 'FeO', 'Carbon (C → CO)', 'FeO') + feas('CO', 'ZnO', 'Carbon (C → CO)', 'ZnO') + feas('CO', 'Al2O3', 'Carbon (C → CO)', 'Al₂O₃') +
            feas('CO2', 'FeO', 'CO (CO → CO₂)', 'FeO') + feas('CO2', 'ZnO', 'CO (CO → CO₂)', 'ZnO') + feas('Al2O3', 'Cr2O3', 'Aluminium', 'Cr₂O₃') + feas('Al2O3', 'FeO', 'Aluminium', 'FeO') + '</table></div>' +
            '<p class="oc-small">A reduction is feasible when the reducing agent’s line lies below the oxide’s line, because the coupled ΔG° is then negative. Watch carbon take over from about ' + fm(cross('CO', 'FeO', 700, 1400), 0) + ' K for FeO and about ' + fm(cross('CO', 'ZnO', 900, 1600), 0) + ' K for ZnO, while it never reaches Al₂O₃. The CO → CO₂ and Fe → FeO lines are close and nearly parallel, so CO reduces FeO only just, and only at the lower temperatures; in the blast furnace CO mainly reduces Fe₂O₃ and Fe₃O₄, whose lines lie higher.</p>';
        }
      },
      {
        id: 'concsort', icon: '🫧', title: 'Which concentration method?', desc: 'Sort each ore or situation to the method used to concentrate it.', type: 'sort',
        cats: ['Gravity separation', 'Froth flotation', 'Magnetic separation', 'Leaching'],
        items: [
          ['Native gold particles in river sand', 0, 'Gold is far denser than sand, so a stream of water washes the sand away and leaves the gold.'],
          ['Haematite, Fe₂O₃, with light earthy gangue', 0, 'The textbook gives haematite as an oxide ore concentrated by hydraulic washing.'],
          ['Tin stone, SnO₂, with light siliceous gangue', 0, 'Tin stone is a heavy oxide ore: gravity separation.'],
          ['Galena, PbS', 1, 'A sulphide ore: wetted by oil with the help of the xanthate collector, it floats in the froth.'],
          ['Zinc blende, ZnS, with siliceous gangue', 1, 'Sulphide ores are concentrated by froth flotation.'],
          ['Copper pyrites, CuFeS₂', 1, 'A sulphide ore: froth flotation.'],
          ['Wolframite present as an impurity in tin stone', 2, 'Wolframite is magnetic and tin stone is not, so a magnetic separator parts them.'],
          ['Chromite from non-magnetic siliceous gangue', 2, 'Chromite is magnetic.'],
          ['Magnetite, Fe₃O₄, from non-magnetic gangue', 2, 'Magnetite is strongly magnetic.'],
          ['Low-grade gold ore treated with dilute NaCN and air', 3, 'Cyanide leaching: gold dissolves as [Au(CN)₂]⁻ and the gangue is left behind.'],
          ['Bauxite digested with hot concentrated NaOH', 3, 'Alkali leaching: amphoteric Al₂O₃ dissolves as Na[Al(OH)₄]; iron oxide stays as red mud.'],
          ['Nickel and cobalt ore treated with aqueous ammonia', 3, 'Ammonia leaching: the metals dissolve as ammine complexes.'],
          ['Zinc blende treated with dilute H₂SO₄ and oxygen', 3, 'Acid leaching: ZnS gives ZnSO₄ in solution and sulphur.']
        ]
      },
      {
        id: 'reducesort', icon: '🏭', title: 'Which way to the metal?', desc: 'Sort each reduction by the reducing agent or method that the textbook uses for it.', type: 'sort',
        cats: ['Carbon or CO', 'Hydrogen', 'A more reactive metal', 'Electrolysis', 'Auto-reduction'],
        items: [
          ['ZnO → Zn, above about 1200 K', 0, 'Coke reduces ZnO once the C → CO line falls below the ZnO line.'],
          ['Fe₂O₃ → Fe in the blast furnace', 0, 'CO (from coke) reduces haematite; coke itself reduces FeO lower down.'],
          ['Mn₃O₄ → Mn', 0, 'Mn₃O₄ + 4C → 3Mn + 4CO.'],
          ['Ag₂O → Ag', 1, 'Ag₂O + H₂ → 2Ag + H₂O: hydrogen reduces oxides of less electropositive metals.'],
          ['Fe₃O₄ → Fe, as written in the textbook with H₂', 1, 'Fe₃O₄ + 4H₂ → 3Fe + 4H₂O.'],
          ['Cr₂O₃ → Cr', 2, 'Aluminothermic reduction: Cr₂O₃ + 2Al → 2Cr + Al₂O₃.'],
          ['TiO₂ → Ti', 2, 'TiO₂ + 2Mg → Ti + 2MgO.'],
          ['ThO₂ → Th at about 1250 K', 2, 'ThO₂ + 2Ca → Th + 2CaO.'],
          ['Al₂O₃ → Al', 3, 'Al₂O₃ is too stable for chemical reducing agents: Hall–Héroult electrolysis.'],
          ['Molten NaCl → Na', 3, 'Sodium, a very reactive metal, is obtained by electrolysis of the fused chloride.'],
          ['HgS → Hg on roasting', 4, 'HgS + O₂ → Hg + SO₂: no separate reducing agent.'],
          ['Cu₂S + Cu₂O → Cu in the converter', 4, '2Cu₂O + Cu₂S → 6Cu + SO₂: self-reduction.']
        ]
      },
      {
        id: 'refinesort', icon: '🔋', title: 'Which refining method?', desc: 'Sort each metal to the refining method the textbook gives for it.', type: 'sort',
        cats: ['Distillation', 'Liquation', 'Electrolytic', 'Zone refining', 'Vapour phase'],
        items: [
          ['Zinc (b.p. 1180 K)', 0, 'A volatile metal: it is boiled off and condensed, leaving the impurities.'],
          ['Mercury (b.p. 630 K)', 0, 'Mercury is volatile and is purified by distillation.'],
          ['Tin (m.p. 505 K)', 1, 'Low-melting tin flows down the sloping hearth, leaving infusible impurities.'],
          ['Lead (m.p. 600 K)', 1, 'A low-melting metal: liquation.'],
          ['Bismuth (m.p. 545 K)', 1, 'A low-melting metal: liquation.'],
          ['Silver, with AgNO₃ and HNO₃ as electrolyte', 2, 'Impure silver anode, pure silver cathode.'],
          ['Blister copper', 2, 'Impure copper anode, pure copper cathode, acidified CuSO₄; Ag, Au and Pt fall as anode mud.'],
          ['Germanium for transistors', 3, 'Very high purity is needed; impurities are swept to one end by the molten zone.'],
          ['Silicon for semiconductor devices', 3, 'Zone refining gives silicon of very high purity.'],
          ['Gallium', 3, 'The textbook lists Ge, Si and Ga for zone refining.'],
          ['Nickel, with carbon monoxide', 4, 'Mond process: volatile Ni(CO)₄ at 350 K, decomposed at 460 K.'],
          ['Titanium, with iodine', 4, 'van Arkel method: volatile TiI₄ decomposed on a tungsten filament.'],
          ['Zirconium', 4, 'van Arkel method through volatile ZrI₄.']
        ]
      },
      {
        id: 'cuorder', icon: '🧩', title: 'Copper from copper pyrites, in order', desc: 'Put the steps of the extraction of copper in the order you would write them in a 5-mark answer.', type: 'order',
        items: [
          'Crush the copper pyrites and concentrate it by froth flotation.',
          'Roast the concentrate in air: S and As leave as volatile oxides, and 2CuFeS₂ + O₂ → Cu₂S + 2FeS + SO₂.',
          'Smelt with silica: FeS is oxidised to FeO, which leaves as ferrous silicate slag, FeO + SiO₂ → FeSiO₃.',
          'Collect the molten matte (Cu₂S with a little FeS) from the bottom of the furnace.',
          'Blow air through the matte in a converter: the remaining FeS is slagged and 2Cu₂S + 3O₂ → 2Cu₂O + 2SO₂.',
          'Auto-reduction: 2Cu₂O + Cu₂S → 6Cu + SO₂ gives blister copper.',
          'Refine the blister copper electrolytically: impure copper anode, pure copper cathode, acidified CuSO₄.'
        ],
        done: 'That is the full route: concentration, roasting, smelting, conversion, auto-reduction and electrolytic refining.'
      }
    ],
    quiz: [
      { t: 'MCQ', topic: 'occur', q: 'The composition of bauxite is', o: ['Al₂O₃·nH₂O', 'Na₃AlF₆', 'Al₂(SO₄)₃', 'KAl(SO₄)₂·12H₂O'], a: 0, why: 'Bauxite is hydrated aluminium oxide, Al₂O₃·nH₂O. Na₃AlF₆ is cryolite, the solvent in the Hall–Héroult cell.' },
      { t: 'MCQ', topic: 'occur', q: 'Which of the following is a carbonate ore of zinc?', o: ['Zinc blende', 'Zincite', 'Calamine', 'Cinnabar'], a: 2, why: 'Calamine is ZnCO₃. Zinc blende is ZnS, zincite is ZnO, and cinnabar (HgS) is an ore of mercury.' },
      { t: 'MCQ', topic: 'occur', q: 'The formula of copper pyrites is', o: ['Cu₂S', 'Cu₂O', 'CuCO₃·Cu(OH)₂', 'CuFeS₂'], a: 3, why: 'Copper pyrites (chalcopyrite) is CuFeS₂. Cu₂S is copper glance, Cu₂O is cuprite and CuCO₃·Cu(OH)₂ is malachite.' },
      { t: 'MCQ', topic: 'conc', q: 'Which one of the following ores is best concentrated by froth flotation?', o: ['Magnetite', 'Galena', 'Haematite', 'Cassiterite'], a: 1, why: 'Froth flotation suits sulphide ores; galena is PbS. The other three are oxide ores.' },
      { t: 'MCQ', topic: 'conc', q: 'Wolframite is separated from tin stone by', o: ['magnetic separation', 'froth flotation', 'liquation', 'leaching'], a: 0, why: 'Wolframite is magnetic and tin stone is not, so a magnetic separator removes it.' },
      { t: 'MCQ', topic: 'conc', q: 'In froth flotation, sodium ethyl xanthate is used as a', o: ['frother', 'depressant', 'collector', 'flux'], a: 2, why: 'The xanthate is the collector: it attaches to the sulphide particles and makes them water repellent. Pine oil is the frother; NaCN is a depressant.' },
      { t: 'MCQ', topic: 'conc', q: 'When galena containing ZnS is concentrated by froth flotation, NaCN is added to', o: ['make PbS float', 'stop ZnS from floating', 'act as a frother', 'dissolve the gangue'], a: 1, why: 'NaCN is a depressant: it forms a layer of Na₂[Zn(CN)₄] on ZnS, which then stays in the water while PbS floats.' },
      { t: 'MCQ', topic: 'leach', q: 'In the cyanide process, gold is recovered from the solution of [Au(CN)₂]⁻ by adding', o: ['copper', 'silver', 'iron oxide', 'zinc'], a: 3, why: 'Zinc is more electropositive and displaces gold: Zn + 2[Au(CN)₂]⁻ → [Zn(CN)₄]²⁻ + 2Au.' },
      { t: 'MCQ', topic: 'leach', q: 'The oxidation state of gold in the complex formed during cyanide leaching is', o: ['0', '+1', '+2', '+3'], a: 1, why: 'The complex is [Au(CN)₂]⁻: x + 2(−1) = −1, so x = +1.' },
      { t: 'MCQ', topic: 'leach', q: 'Bauxite is leached with', o: ['hot concentrated NaOH', 'dilute NaCN', 'aqueous ammonia', 'dilute HCl'], a: 0, why: 'Amphoteric Al₂O₃ dissolves in hot concentrated NaOH as Na[Al(OH)₄]; basic iron oxide is left as red mud.' },
      { t: 'MCQ', topic: 'convert', q: 'Which one of the following reactions represents calcination?', o: ['2Zn + O₂ → 2ZnO', '2ZnS + 3O₂ → 2ZnO + 2SO₂', 'MgCO₃ → MgO + CO₂', 'ZnO + C → Zn + CO'], a: 2, why: 'Calcination is heating a carbonate (or hydrated ore) without air so that it decomposes: MgCO₃ → MgO + CO₂. The second reaction is roasting; the last is reduction.' },
      { t: 'MCQ', topic: 'convert', q: 'Roasting of a sulphide ore gives a colourless gas A whose aqueous solution is acidic. A is', o: ['CO₂', 'H₂S', 'SO₃', 'SO₂'], a: 3, why: 'Roasting oxidises the sulphide to the oxide with loss of SO₂, a colourless, choking gas that dissolves in water to give acidic sulphurous acid.' },
      { t: 'MCQ', topic: 'reduce', q: 'The metal oxide which cannot be reduced to the metal by carbon is', o: ['PbO', 'ZnO', 'Al₂O₃', 'FeO'], a: 2, why: 'The Al₂O₃ line lies far below the C → CO line at practical temperatures, so carbon cannot reduce alumina; aluminium is made by electrolysis.' },
      { t: 'MCQ', topic: 'reduce', q: 'In the extraction of iron, limestone is added to', o: ['remove silica as slag', 'reduce Fe₂O₃', 'oxidise carbon', 'lower the melting point of iron'], a: 0, why: 'Limestone gives CaO, a basic flux, which combines with acidic silica: CaO + SiO₂ → CaSiO₃ (slag).' },
      { t: 'MCQ', topic: 'reduce', q: 'Blister copper gets its name because', o: ['it contains blisters of Cu₂S', 'SO₂ escapes as the copper solidifies', 'it is coated with slag', 'CO₂ is trapped in it'], a: 1, why: 'During auto-reduction (2Cu₂O + Cu₂S → 6Cu + SO₂), SO₂ escapes from the solidifying copper and leaves blisters on its surface.' },
      { t: 'MCQ', topic: 'reduce', q: 'Mercury is obtained from cinnabar by', o: ['electrolysis', 'aluminothermic reduction', 'reduction with hydrogen', 'auto-reduction on roasting'], a: 3, why: 'Roasting HgS gives the metal directly with no separate reducing agent: HgS + O₂ → Hg + SO₂.' },
      { t: 'MCQ', topic: 'thermo', q: 'The Ellingham diagram is a plot of', o: ['ΔS against T', 'ΔG° against T', 'ΔG° against 1/T', 'ΔH against T'], a: 1, why: 'It plots the standard free energy of formation of oxides (per mole of O₂) against temperature.' },
      { t: 'MCQ', topic: 'thermo', q: 'In the Ellingham diagram, the line for 2C + O₂ → 2CO has', o: ['a positive slope, because ΔS is negative', 'zero slope, because ΔS is zero', 'a negative slope, because ΔS is positive', 'a positive slope, because ΔH is negative'], a: 2, why: 'One mole of gas gives two, so ΔS° is positive and the slope (−ΔS°) is negative: CO becomes more stable as T rises.' },
      { t: 'MCQ', topic: 'thermo', q: 'Which of the following reductions is not thermodynamically feasible?', o: ['Cr₂O₃ + 2Al → Al₂O₃ + 2Cr', 'Al₂O₃ + 2Cr → Cr₂O₃ + 2Al', '3TiO₂ + 4Al → 2Al₂O₃ + 3Ti', 'Fe₂O₃ + 2Al → Al₂O₃ + 2Fe'], a: 1, why: 'Al₂O₃ is more stable than Cr₂O₃ (its line lies lower), so chromium cannot reduce alumina. The other three use aluminium to reduce a less stable oxide.' },
      { t: 'MCQ', topic: 'thermo', q: 'Which statement about the Ellingham diagram is not true?', o: ['The lines are nearly straight and change slope at a phase change.', 'The C → CO₂ line is almost parallel to the free energy axis.', 'The negative slope of the C → CO line shows that CO becomes more stable at higher temperature.', 'The positive slopes of metal oxide lines show that the oxides become less stable as temperature rises.'], a: 1, why: 'The C → CO₂ line is almost horizontal, that is, parallel to the temperature axis (ΔS° ≈ 0). The other statements are correct.' },
      { t: 'MCQ', topic: 'thermo', q: 'According to the Ellingham diagram, coke can reduce FeO only above about', o: ['500 K', '700 K', '1000 K', '2000 K'], a: 2, why: 'The C → CO and Fe → FeO lines cross at about 1000 K; above it the C → CO line lies lower and ΔG° for FeO + C → Fe + CO is negative.' },
      { t: 'MCQ', topic: 'electro', q: 'Which metal is extracted by the Hall–Héroult process?', o: ['Iron', 'Copper', 'Zinc', 'Aluminium'], a: 3, why: 'The Hall–Héroult process is the electrolysis of alumina dissolved in molten cryolite to give aluminium.' },
      { t: 'MCQ', topic: 'electro', q: 'In the electrolytic extraction of aluminium, cryolite is added to', o: ['lower the melting point and increase the conductivity of the electrolyte', 'reduce alumina to aluminium', 'remove silica as slag', 'protect the cathode from oxidation'], a: 0, why: 'Alumina melts above 2300 K and conducts poorly. Cryolite (with CaCl₂) lowers the working temperature to about 1270 K and makes the melt conduct well.' },
      { t: 'MCQ', topic: 'electro', q: 'For the reaction Cu + 2Ag⁺ → Cu²⁺ + 2Ag, E° = 0.46 V. ΔG° for the reaction is about (F = 96500 C mol⁻¹)', o: ['+88.8 kJ', '−44.4 kJ', '−88.8 kJ', '−177.6 kJ'], a: 2, why: 'n = 2: ΔG° = −nFE° = −2 × 96500 × 0.46 = −88780 J ≈ −88.8 kJ. It is negative, so copper reduces Ag⁺.' },
      { t: 'MCQ', topic: 'refine', q: 'In the electrolytic refining of copper, the anode is made of', o: ['pure copper', 'impure copper', 'a carbon rod', 'a platinum plate'], a: 1, why: 'The impure copper is the anode; it dissolves, and pure copper deposits on the cathode.' },
      { t: 'MCQ', topic: 'refine', q: 'Liquation is used to refine', o: ['tin', 'titanium', 'germanium', 'nickel'], a: 0, why: 'Liquation suits low-melting metals such as tin, lead and bismuth. Ti is refined by van Arkel, Ge by zone refining and Ni by Mond.' },
      { t: 'MCQ', topic: 'zonevap', q: 'The Mond process is used to refine', o: ['titanium', 'zirconium', 'germanium', 'nickel'], a: 3, why: 'Nickel forms volatile Ni(CO)₄ with CO at about 350 K, which decomposes to pure nickel at about 460 K.' },
      { t: 'MCQ', topic: 'zonevap', q: 'The incorrect statement among the following is', o: ['Nickel is refined by the Mond process.', 'Titanium is refined by the van Arkel method.', 'Zinc blende is concentrated by froth flotation.', 'In the metallurgy of gold, the metal is leached with dilute sodium chloride solution.'], a: 3, why: 'Gold is leached with dilute sodium (or potassium) cyanide solution and air, not sodium chloride. The other three statements are correct.' },
      { t: 'MCQ', topic: 'apps', q: 'Galvanising is the coating of iron with', o: ['zinc', 'tin', 'aluminium', 'copper'], a: 0, why: 'Iron or steel is coated with zinc, which corrodes in preference to iron and protects it.' },
      { t: 'AR', topic: 'thermo', as: 'Coke can reduce FeO to iron above about 1000 K.', re: 'Above about 1000 K, the C → CO line lies below the Fe → FeO line in the Ellingham diagram.', a: 0, why: 'Both are true, and R explains A: when the reducing agent’s line is lower, the coupled reaction FeO + C → Fe + CO has a negative ΔG°.' },
      { t: 'AR', topic: 'occur', as: 'Gold occurs in the native state.', re: 'Gold is alloyed with copper for use in jewellery.', a: 1, why: 'Both are true, but R does not explain A. Gold is found free because it is very unreactive; alloying with copper is about hardness.' },
      { t: 'AR', topic: 'reduce', as: 'Limestone is added to the charge in the blast furnace.', re: 'Limestone acts as the reducing agent for haematite.', a: 2, why: 'A is true, R is false. Limestone gives CaO, a flux that removes silica as slag; CO and coke are the reducing agents.' },
      { t: 'AR', topic: 'electro', as: 'Cryolite is used in the Hall–Héroult process to reduce alumina to aluminium.', re: 'A mixture of alumina and cryolite melts at a much lower temperature than pure alumina.', a: 3, why: 'A is false: cryolite does not reduce alumina; electrolysis does. R is true and is the real reason cryolite is used.' },
      { t: 'SA', m: 2, topic: 'occur', q: 'What is the difference between a mineral and an ore? Give an example.', sol: '<p>A mineral is a naturally occurring substance obtained by mining that contains the metal, free or combined. An ore is a mineral from which the metal can be extracted conveniently and economically.</p><p>All ores are minerals, but all minerals are not ores. Example: bauxite is the ore of aluminium, while clays such as china clay contain aluminium but are not used to extract it.</p>' },
      { t: 'SA', m: 2, topic: 'reduce', q: 'What is the role of limestone in the extraction of iron from its oxide Fe₂O₃?', sol: '<p>Limestone decomposes in the blast furnace: CaCO₃ → CaO + CO₂.</p><p>CaO is a basic flux: it combines with the acidic gangue silica to form a fusible slag, CaO + SiO₂ → CaSiO₃, which floats on the molten iron and is removed.</p>' },
      { t: 'SA', m: 2, topic: 'conc', q: 'Which type of ores can be concentrated by froth flotation? Give two examples.', sol: '<p>Sulphide ores, whose particles are preferentially wetted by oil (with a collector) while the gangue is wetted by water.</p><p>Examples: galena (PbS) and zinc blende (ZnS); copper pyrites (CuFeS₂) is another.</p>' },
      { t: 'SA', m: 2, topic: 'thermo', q: 'Out of coke and CO, which is the better reducing agent for ZnO? Why?', sol: '<p>Coke. In the Ellingham diagram the C → CO line slopes downwards and passes below the Zn → ZnO line at about 1200 K, so ZnO + C → Zn + CO has a negative ΔG° above that temperature.</p><p>The CO → CO₂ line slopes upwards and lies above the ZnO line at these temperatures, so CO cannot reduce ZnO.</p>' },
      { t: 'SA', m: 2, topic: 'zonevap', q: 'Give the basic requirements for vapour phase refining. Name one metal refined this way.', sol: '<p>(i) The metal must form a volatile compound with an easily available reagent. (ii) The volatile compound must decompose easily to give back the metal.</p><p>Example: nickel, refined by the Mond process through volatile Ni(CO)₄ (or titanium by the van Arkel method through TiI₄).</p>' },
      { t: 'SA', m: 2, topic: 'convert', q: 'Distinguish between roasting and calcination.', sol: '<p>Roasting: the ore is heated in excess air below its melting point; used for sulphide ores, which are oxidised, e.g. 2ZnS + 3O₂ → 2ZnO + 2SO₂.</p><p>Calcination: the ore is heated strongly in the absence of air; used for carbonate and hydrated ores, which decompose, e.g. ZnCO₃ → ZnO + CO₂.</p>' },
      { t: 'SA', m: 2, topic: 'electro', q: 'Calculate ΔG° for Zn + Cu²⁺ → Zn²⁺ + Cu, given E°(Zn²⁺/Zn) = −0.76 V and E°(Cu²⁺/Cu) = +0.34 V (F = 96500 C mol⁻¹). Is the reaction feasible?', sol: '<p>$E^{\\circ}_{cell} = 0.34 - (-0.76) = 1.10\\,\\text{V}$; n = 2.</p><p>$\\Delta G^{\\circ} = -nFE^{\\circ} = -2\\times96500\\times1.10 = -212\\,300\\,\\text{J}$ = −212.3 kJ mol⁻¹. Negative, so the reaction is feasible.</p>' },
      { t: 'SA', m: 3, topic: 'reduce', q: 'Describe the role of the following in the processes mentioned: (i) silica in the extraction of copper, (ii) cryolite in the extraction of aluminium, (iii) iodine in the refining of zirconium.', sol: '<ol><li><b>Silica</b> is an acidic flux. It removes iron (present as FeO after oxidising FeS) as ferrous silicate slag: FeO + SiO₂ → FeSiO₃, leaving copper as matte.</li><li><b>Cryolite</b> (Na₃AlF₆) dissolves alumina, lowers the melting point of the electrolyte (to about 1270 K with CaCl₂) and increases its electrical conductivity.</li><li><b>Iodine</b> converts impure zirconium into volatile ZrI₄, which separates from the impurities and decomposes on a hot tungsten filament into pure zirconium; the iodine is reused (van Arkel method).</li></ol>' },
      { t: 'SA', m: 3, topic: 'zonevap', q: 'Explain zone refining with an example.', sol: '<p><b>Principle:</b> fractional crystallisation; impurities are more soluble in the molten metal than in the solid metal.</p><p><b>Method:</b> a rod of impure germanium is placed in a tube with an inert gas. A ring-shaped induction heater melts a narrow zone of the rod and moves slowly along it. Pure germanium crystallises behind the heater, while the impurities pass into the molten zone and are carried to the far end. The pass is repeated several times and the impure end is cut off.</p><p><b>Use:</b> Ge, Si and Ga of very high purity for semiconductors.</p>' },
      { t: 'SA', m: 3, topic: 'refine', q: 'Explain the principle of electrolytic refining with an example.', sol: '<p><b>Principle:</b> the impure metal is made the anode and a thin strip of the pure metal the cathode, in a solution of a salt of the metal. On electrolysis the metal dissolves from the anode and is deposited pure on the cathode.</p><p><b>Example, silver:</b> anode impure silver, cathode pure silver, electrolyte AgNO₃ acidified with HNO₃. Anode: Ag → Ag⁺ + e⁻. Cathode: Ag⁺ + e⁻ → Ag.</p><p>Less electropositive impurities (such as gold) settle below the anode as anode mud; more electropositive ones stay in solution.</p>' },
      { t: 'SA', m: 3, topic: 'thermo', q: 'Give the limitations of the Ellingham diagram.', sol: '<ol><li>It is based only on thermodynamics: it tells whether a reduction is feasible, but nothing about the rate of the reaction (kinetics).</li><li>It gives no idea of other reactions that may take place, such as carbide formation.</li><li>The interpretation of ΔG° assumes that the reactants and products are in equilibrium, which is not always true in a furnace.</li></ol>' },
      { t: 'SA', m: 3, topic: 'leach', q: '(Evaluate yourself) Write the equation for the extraction of silver by leaching with sodium cyanide and show that it is a redox reaction. How is silver recovered?', sol: '<p>4Ag + 8NaCN + O₂ + 2H₂O → 4Na[Ag(CN)₂] + 4NaOH (ionic: 4Ag + 8CN⁻ + O₂ + 2H₂O → 4[Ag(CN)₂]⁻ + 4OH⁻).</p><p>Silver is oxidised from 0 to +1; oxygen is reduced from 0 to −2. Oxidation and reduction occur together, so it is a redox reaction.</p><p>Silver is recovered by adding zinc: Zn + 2[Ag(CN)₂]⁻ → [Zn(CN)₄]²⁻ + 2Ag.</p>' },
      { t: 'SA', m: 3, topic: 'apps', q: 'Give the uses of zinc.', sol: '<ol><li>Galvanising iron and steel to prevent rusting.</li><li>Die-castings for the automobile, electrical and hardware industries.</li><li>Zinc oxide in paints, rubber, cosmetics, pharmaceuticals, plastics, inks, batteries and textiles.</li><li>Zinc sulphide in luminous paints, fluorescent lights and X-ray screens.</li><li>Brass (an alloy of Cu and Zn) for water valves and communication equipment.</li></ol>' },
      { t: 'SA', m: 5, topic: 'thermo', q: '(a) What is an Ellingham diagram? Draw it for the formation of FeO, ZnO and Al₂O₃ and for the oxidation of carbon, and explain the slopes. (b) Using it, explain why coke can reduce FeO at 1500 K, and predict whether it can reduce Fe₂O₃ at about 1200 K.', sol: '<p>(a) An Ellingham diagram is a plot of the standard free energy change ΔG° for the formation of oxides (per mole of O₂) against temperature. (Draw the axes ΔG° against T, with the rising Fe → FeO, Zn → ZnO and Al → Al₂O₃ lines, the falling C → CO line, the nearly horizontal C → CO₂ line and the rising CO → CO₂ line.)</p><ul><li>Since $\\Delta G^{\\circ} = \\Delta H^{\\circ} - T\\Delta S^{\\circ}$, the slope of each line is $-\\Delta S^{\\circ}$.</li><li>Metal → oxide: O₂ gas is used up, ΔS° is negative, so the lines rise; oxides become less stable at high temperature. A line bends at a phase change (Zn boils at 1180 K).</li><li>2C + O₂ → 2CO: gas moles increase, ΔS° positive, the line falls. C + O₂ → CO₂: ΔS° ≈ 0, almost horizontal. 2CO + O₂ → 2CO₂: ΔS° negative, rises.</li></ul><p>(b) At 1500 K: 2Fe + O₂ → 2FeO, ΔG₁ = −350 kJ; 2C + O₂ → 2CO, ΔG₂ = −480 kJ. Reversing the first and adding: 2FeO + 2C → 2Fe + 2CO, ΔG₃ = −480 + 350 = −130 kJ, i.e. −65 kJ per mole of FeO. Negative, so coke reduces FeO.</p><p>At about 1200 K the C → CO line still lies below the Fe → FeO line (they cross near 1000 K), so yes, coke can reduce the iron oxide at 1200 K.</p>' },
      { t: 'SA', m: 5, topic: 'electro', q: 'Explain the electrometallurgy of aluminium (Hall–Héroult process) with a labelled diagram and the electrode reactions.', sol: '<p>(Draw an iron tank lined with carbon (cathode), carbon anodes dipping into the electrolyte, molten aluminium at the bottom and the tapping hole.)</p><ol><li><b>Raw material:</b> pure alumina, obtained by leaching bauxite with NaOH and heating the precipitated hydrated alumina.</li><li><b>Cell:</b> iron tank lined with carbon as the cathode; carbon blocks as the anodes.</li><li><b>Electrolyte:</b> about 20% alumina dissolved in molten cryolite, Na₃AlF₆, with about 10% CaCl₂, which lower the melting point and raise the conductivity. The cell works above about 1270 K. Al₂O₃ → 2Al³⁺ + 3O²⁻.</li><li><b>Cathode:</b> Al³⁺ + 3e⁻ → Al; molten aluminium sinks to the bottom and is tapped off.</li><li><b>Anode:</b> C + O²⁻ → CO + 2e⁻ and C + 2O²⁻ → CO₂ + 4e⁻. The carbon anodes are burnt away and replaced from time to time.</li><li><b>Overall:</b> 4Al³⁺ + 6O²⁻ + 3C → 4Al + 3CO₂ (2Al₂O₃ + 3C → 4Al + 3CO₂).</li></ol><p>Electrolysis is needed because Al₂O₃ is too stable to be reduced by carbon, and aqueous solutions give hydrogen instead of aluminium.</p>' },
      { t: 'SA', m: 5, topic: 'reduce', q: 'Explain the extraction of copper from copper pyrites, with equations.', sol: '<ol><li><b>Concentration</b> by froth flotation (sulphide ore).</li><li><b>Roasting</b> in air: As and S impurities leave as volatile oxides, and the ore is partly oxidised: 2CuFeS₂ + O₂ → Cu₂S + 2FeS + SO₂.</li><li><b>Smelting</b> with silica (acidic flux) in a furnace: 2FeS + 3O₂ → 2FeO + 2SO₂; FeO + SiO₂ → FeSiO₃ (slag). The molten Cu₂S with some FeS collects as <b>matte</b>.</li><li><b>Conversion</b> in a converter with air: the remaining FeS is slagged, and 2Cu₂S + 3O₂ → 2Cu₂O + 2SO₂.</li><li><b>Auto-reduction:</b> 2Cu₂O + Cu₂S → 6Cu + SO₂. SO₂ escaping from the solidifying metal gives <b>blister copper</b> (about 98% pure).</li><li><b>Refining</b>: electrolytic, with impure copper as anode, pure copper as cathode and acidified CuSO₄ as electrolyte.</li></ol>' },
      { t: 'SA', m: 5, topic: 'leach', q: '(a) Explain the leaching of bauxite with equations. (b) Describe the Mond process for refining nickel.', sol: '<p>(a) Powdered bauxite is digested with hot concentrated NaOH under pressure. Amphoteric alumina dissolves: Al₂O₃ + 2NaOH + 3H₂O → 2Na[Al(OH)₄]. Basic Fe₂O₃ and TiO₂ do not dissolve and are filtered off as red mud. CO₂ is passed into the filtrate, which precipitates hydrated alumina: 2Na[Al(OH)₄] + 2CO₂ → Al₂O₃·3H₂O + 2NaHCO₃. The precipitate is filtered, washed and heated (about 1470 K) to pure alumina: Al₂O₃·3H₂O → Al₂O₃ + 3H₂O.</p><p>(b) Impure nickel is heated in a stream of CO at about 350 K. Nickel forms volatile nickel tetracarbonyl, leaving the impurities behind: Ni + 4CO → Ni(CO)₄. The vapour is heated to about 460 K, where it decomposes: Ni(CO)₄ → Ni + 4CO. Pure nickel deposits and the CO is recycled. (The method works because Ni(CO)₄ is volatile and easily decomposed.)</p>' }
    ],
    cards: [
      ['Mineral vs ore', 'All ores are minerals; an ore is a mineral from which the metal is extracted conveniently and economically.'],
      ['Gangue', 'Rocky, earthy and siliceous impurities that come with the ore.'],
      ['Ore of aluminium', 'Bauxite, Al₂O₃·nH₂O.'],
      ['Copper pyrites', 'CuFeS₂ (chalcopyrite); copper glance is Cu₂S.'],
      ['Froth flotation reagents', 'Frother: pine oil. Collector: sodium ethyl xanthate. Depressant: NaCN or Na₂CO₃.'],
      ['Magnetic separation example', 'Wolframite (magnetic) from tin stone (non-magnetic).'],
      ['Cyanide leaching of gold', '4Au + 8CN⁻ + O₂ + 2H₂O → 4[Au(CN)₂]⁻ + 4OH⁻; gold recovered with zinc.'],
      ['Leaching of bauxite', 'Al₂O₃ + 2NaOH + 3H₂O → 2Na[Al(OH)₄]; red mud (Fe₂O₃) filtered off.'],
      ['Roasting', 'Heat in excess air, sulphide → oxide + SO₂: 2ZnS + 3O₂ → 2ZnO + 2SO₂.'],
      ['Calcination', 'Heat without air, carbonate → oxide + CO₂: ZnCO₃ → ZnO + CO₂.'],
      ['Flux and slag', 'Flux + gangue → slag: CaO + SiO₂ → CaSiO₃ (iron); FeO + SiO₂ → FeSiO₃ (copper).'],
      ['Matte and blister copper', 'Matte: Cu₂S + FeS. Blister copper: from 2Cu₂O + Cu₂S → 6Cu + SO₂.'],
      ['Aluminothermic reduction', 'Cr₂O₃ + 2Al → 2Cr + Al₂O₃, strongly exothermic.'],
      ['Auto-reduction', 'HgS + O₂ → Hg + SO₂: no separate reducing agent.'],
      ['Ellingham diagram', 'ΔG° (per mole O₂) against T for forming oxides; slope = −ΔS°.'],
      ['C → CO line', 'Slopes down (ΔS° positive); crosses Fe → FeO near 1000 K and Zn → ZnO near 1200 K.'],
      ['Ellingham limitations', 'Feasibility only: no rate, no side reactions, assumes equilibrium.'],
      ['Electrochemical principle', '$\\Delta G^{\\circ} = -nFE^{\\circ}$: positive E° means feasible.'],
      ['Hall–Héroult electrolyte', 'About 20% Al₂O₃ in molten cryolite with CaCl₂, above 1270 K.'],
      ['Hall–Héroult electrodes', 'Cathode: carbon-lined iron tank, Al³⁺ + 3e⁻ → Al. Anode: carbon, burnt to CO and CO₂.'],
      ['Distillation and liquation', 'Distil Zn, Hg (volatile). Liquate Sn, Pb, Bi (low melting).'],
      ['Electrolytic refining of silver', 'Anode impure Ag, cathode pure Ag, AgNO₃ + HNO₃; anode mud holds less electropositive metals.'],
      ['Zone refining', 'Impurities more soluble in the melt; for Ge, Si, Ga.'],
      ['Mond process', 'Ni + 4CO → Ni(CO)₄ at 350 K; decomposes at 460 K.'],
      ['van Arkel method', 'Ti + 2I₂ → TiI₄ at 550 K; decomposed on a tungsten filament at 1800 K. Also Zr.'],
      ['Galvanising', 'Coating iron with zinc; zinc corrodes first.']
    ],
    exam: {
      intro: 'Metallurgy is a reaction-heavy unit with predictable questions. Part I tests ore formulas, concentration methods, the Ellingham diagram and refining methods; Part II and III ask for roles (limestone, silica, cryolite, iodine, NaCN), differences (mineral and ore, roasting and calcination) and short explanations (zone refining, electrolytic refining, limitations of the Ellingham diagram); Part IV usually has the Ellingham diagram, the Hall–Héroult process or the extraction of copper.',
      steps: [
        'Learn the ore table and the four stages first; they decide which method is used for which ore in every later question.',
        'For every process, learn one balanced equation with its condition (reagent, temperature, flux). Check the balance by counting atoms, as in the balance lab.',
        'For the Ellingham diagram, be able to draw it in two minutes: axes ΔG° (per mole O₂) and T, rising metal oxide lines, the falling C → CO line, the flat C → CO₂ line, and the 1000 K crossing with FeO. Then explain slopes from ΔS°.',
        'For “role of” questions, name the role (flux, solvent, collector, depressant, volatile compound former) and add one equation.',
        'For refining, learn the metal, the method and the condition together: Mond 350 K and 460 K, van Arkel 550 K and 1800 K on a tungsten filament.',
        'Practise the ΔG = ΔH − TΔS and ΔG° = −nFE° calculations; watch the kJ and J conversion and the sign.'
      ],
      present: [
        'Draw and label the figure for every process question: froth flotation cell, blast furnace, Hall–Héroult cell, electrolytic refining cell, Ellingham diagram.',
        'Write equations on separate lines with conditions above or beside the arrow (350 K, hot conc. NaOH, silica flux).',
        'In 5-mark process answers, number the steps: concentration, roasting, smelting, conversion, refining.',
        'Underline the key term in each “role of” answer (basic flux, acidic flux, depressant, collector).'
      ],
      traps: [
        'Writing the gold complex as [Au(CN)₄]⁻ or leaving O₂ out of the cyanide equation.',
        'Calling pine oil the collector, or saying the gangue floats.',
        'Swapping roasting (air, sulphides) and calcination (no air, carbonates).',
        'Saying the C → CO₂ line is parallel to the ΔG° axis; it is parallel to the temperature axis.',
        'Making the tank the anode in the Hall–Héroult cell, or saying cryolite reduces alumina.',
        'Swapping the Mond temperatures (form at 350 K, decompose at 460 K).'
      ],
      plan: [
        ['Day 1', 'Ores, mineral and ore, gangue; concentration methods and leaching with equations; concentration sort lab and ore calculator.'],
        ['Day 2', 'Roasting, calcination, smelting of iron and copper, other reductions; balance lab and the copper ordering lab.'],
        ['Day 3', 'Ellingham diagram (draw it, slopes, applications, limitations), ΔG° = −nFE°, Hall–Héroult; Ellingham explorer and ΔG calculator.'],
        ['Day 4', 'Refining methods and uses of metals; refining sort lab; then every practice question on paper and the memory cards.']
      ]
    }
  };
})();
