/* Chemistry Studio (TN Class 12), Unit 2: p-Block Elements I, groups 13 and 14 (Volume 1). Data for tnchemistry12_core.js.
   Sections follow the Tamil Nadu textbook: 2.1 (general trends, 2.1.1 to 2.1.7), 2.2 (group 13, 2.2.1 to 2.2.9), 2.3 (group 14, 2.3.1 to 2.3.10). */
(function () {
  'use strict';

  /* ------------------------------------------------------------------ number helpers for the calculator labs */
  function fm(x, d) { var p = Math.pow(10, d == null ? 2 : d), v = Math.round(x * p) / p; if (v === 0) v = 0; return String(v).replace('-', '−'); }

  /* ------------------------------------------------------------------ drawing helpers (brand palette) */
  var INK = '#071A44', NAVY = '#0E3A8A', OR = '#FF6B0A', MUT = '#5A6278', GRN = '#1F8B5C', RED = '#C23A3A', HAIR = '#E8DFC8', PAPER = '#FFFDF7';
  var F = 'font-family="Plus Jakarta Sans, sans-serif"';
  function frame(w, h) { return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg" ' + F + ' font-size="12"><rect x="1" y="1" width="' + (w - 2) + '" height="' + (h - 2) + '" rx="12" fill="' + PAPER + '" stroke="' + HAIR + '"/>'; }
  function ln(x1, y1, x2, y2, c, w, dash) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + (c || INK) + '" stroke-width="' + (w || 2) + '"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + ' stroke-linecap="round"/>'; }
  function tx(x, y, s, o) { o = o || {}; return '<text x="' + x + '" y="' + y + '"' + (o.mid ? ' text-anchor="middle"' : '') + (o.end ? ' text-anchor="end"' : '') + (o.b ? ' font-weight="700"' : '') + ' fill="' + (o.c || INK) + '"' + (o.fs ? ' font-size="' + o.fs + '"' : '') + '>' + s + '</text>'; }
  /* an atom label on a paper-coloured pad, drawn after the bonds so that bond ends tuck under it */
  function at(x, y, s, c, fs) {
    var n = s.replace(/[₀-₉⁰-⁹⁺⁻]/g, '').length, w = Math.max(18, n * 9 + 6);
    return '<rect x="' + (x - w / 2) + '" y="' + (y - 10) + '" width="' + w + '" height="20" rx="9" fill="' + PAPER + '"/>' + tx(x, y + 5, s, { mid: 1, b: 1, c: c || INK, fs: fs || 14 });
  }
  function arr(x1, y1, x2, y2, c, w) {
    var a = Math.atan2(y2 - y1, x2 - x1), h = 8, p1 = (x2 - h * Math.cos(a - 0.45)).toFixed(1) + ',' + (y2 - h * Math.sin(a - 0.45)).toFixed(1), p2 = (x2 - h * Math.cos(a + 0.45)).toFixed(1) + ',' + (y2 - h * Math.sin(a + 0.45)).toFixed(1);
    return ln(x1, y1, x2, y2, c, w) + '<polygon points="' + x2 + ',' + y2 + ' ' + p1 + ' ' + p2 + '" fill="' + (c || INK) + '"/>';
  }
  /* two or three parallel lines for a double or triple bond between (x1, y1) and (x2, y2) */
  function bond(x1, y1, x2, y2, n, c) {
    var dx = x2 - x1, dy = y2 - y1, L = Math.sqrt(dx * dx + dy * dy), ox = -dy / L * 4, oy = dx / L * 4, s = '';
    if (n === 1) return ln(x1, y1, x2, y2, c, 2);
    if (n === 2) return ln(x1 + ox, y1 + oy, x2 + ox, y2 + oy, c, 2) + ln(x1 - ox, y1 - oy, x2 - ox, y2 - oy, c, 2);
    s += ln(x1, y1, x2, y2, c, 2) + ln(x1 + 1.5 * ox, y1 + 1.5 * oy, x2 + 1.5 * ox, y2 + 1.5 * oy, c, 2) + ln(x1 - 1.5 * ox, y1 - 1.5 * oy, x2 - 1.5 * ox, y2 - 1.5 * oy, c, 2);
    return s;
  }
  /* a lone pair: two dots centred at (x, y), side by side ('h') or one above the other ('v') */
  function lp(x, y, o) { var a = o === 'v' ? [[x, y - 3.5], [x, y + 3.5]] : [[x - 3.5, y], [x + 3.5, y]]; return a.map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="2" fill="' + INK + '"/>'; }).join(''); }
  /* a solid wedge from (x1, y1) (narrow end) to (x2, y2) (broad end) and a hashed wedge for a bond going back */
  function wedge(x1, y1, x2, y2, c) { var dx = x2 - x1, dy = y2 - y1, L = Math.sqrt(dx * dx + dy * dy), ox = -dy / L * 5, oy = dx / L * 5; return '<polygon points="' + x1 + ',' + y1 + ' ' + (x2 + ox).toFixed(1) + ',' + (y2 + oy).toFixed(1) + ' ' + (x2 - ox).toFixed(1) + ',' + (y2 - oy).toFixed(1) + '" fill="' + (c || INK) + '"/>'; }
  function hash(x1, y1, x2, y2, c) { var dx = x2 - x1, dy = y2 - y1, L = Math.sqrt(dx * dx + dy * dy), s = ''; for (var k = 1; k <= 7; k++) { var f = k / 7, cx = x1 + dx * f, cy = y1 + dy * f, hw = 5 * f, ox = -dy / L * hw, oy = dx / L * hw; s += ln((cx + ox).toFixed(1), (cy + oy).toFixed(1), (cx - ox).toFixed(1), (cy - oy).toFixed(1), c || INK, 1.4); } return s; }
  function r1(v) { return Math.round(v * 10) / 10; }

  /* 1. the p-block of groups 13 to 18: metals, metalloids and non-metals (as the TN book classifies them) */
  var FIG_PB = (function () {
    var s = frame(600, 350), G = [['13', 'Icosagens'], ['14', 'Tetragens'], ['15', 'Pnictogens'], ['16', 'Chalcogens'], ['17', 'Halogens'], ['18', 'Noble gases']];
    var E = [['B', 'Al', 'Ga', 'In', 'Tl'], ['C', 'Si', 'Ge', 'Sn', 'Pb'], ['N', 'P', 'As', 'Sb', 'Bi'], ['O', 'S', 'Se', 'Te', 'Po'], ['F', 'Cl', 'Br', 'I', 'At'], ['Ne', 'Ar', 'Kr', 'Xe', 'Rn']];
    var K = { B: 'x', Al: 'm', Ga: 'm', In: 'm', Tl: 'm', C: 'n', Si: 'x', Ge: 'x', Sn: 'm', Pb: 'm', N: 'n', P: 'n', As: 'x', Sb: 'x', Bi: 'm', O: 'n', S: 'n', Se: 'n', Te: 'x', Po: 'g', F: 'n', Cl: 'n', Br: 'n', I: 'n', At: 'g', Ne: 'n', Ar: 'n', Kr: 'n', Xe: 'n', Rn: 'n' };
    var FILL = { m: '#FFE3CF', x: '#DDF1E6', n: '#DDE6F6', g: '#EEEAE0' }, ST = { m: OR, x: GRN, n: NAVY, g: MUT };
    G.forEach(function (g, i) { var x = 126 + i * 80; s += tx(x, 30, 'Group ' + g[0], { mid: 1, b: 1, c: NAVY }) + tx(x, 47, g[1], { mid: 1, c: MUT, fs: 11 }); });
    for (var j = 0; j < 5; j++) s += tx(46, 84 + j * 42, 'Period ' + (j + 2), { mid: 1, c: MUT, fs: 11 });
    E.forEach(function (col, i) { col.forEach(function (el, j) { var x = 90 + i * 80, y = 58 + j * 42, k = K[el]; s += '<rect x="' + x + '" y="' + y + '" width="72" height="36" rx="7" fill="' + FILL[k] + '" stroke="' + ST[k] + '"/>' + tx(x + 36, y + 24, el, { mid: 1, b: 1, c: ST[k], fs: 14 }); }); });
    [['m', 'metal', 80], ['x', 'metalloid', 190], ['n', 'non-metal', 315], ['g', 'radioactive, not classed', 435]].forEach(function (L) {
      s += '<rect x="' + (L[2] - 8) + '" y="280" width="14" height="14" rx="3" fill="' + FILL[L[0]] + '" stroke="' + ST[L[0]] + '"/>' + tx(L[2] + 12, 292, L[1], { c: ST[L[0]], fs: 11 });
    });
    s += tx(300, 322, 'Down a group: atomic radius and metallic character increase.', { mid: 1, c: INK, fs: 12 });
    s += tx(300, 340, 'Across a period: ionisation enthalpy and electronegativity increase.', { mid: 1, c: INK, fs: 12 });
    return s + '</svg>';
  })();

  /* 2. the inert pair effect in group 13 */
  var FIG_INERT = (function () {
    var s = frame(600, 270);
    s += tx(150, 30, 'Valence shell of group 13: ns² np¹', { mid: 1, b: 1, c: NAVY, fs: 13 });
    s += '<rect x="80" y="50" width="46" height="40" rx="4" fill="#FFE3CF" stroke="' + OR + '"/>' + tx(103, 77, '↑↓', { mid: 1, b: 1, fs: 14 });
    for (var k = 0; k < 3; k++) s += '<rect x="' + (140 + k * 40) + '" y="50" width="40" height="40" fill="#DDE6F6" stroke="' + NAVY + '"/>';
    s += tx(160, 77, '↑', { mid: 1, b: 1, fs: 14 }) + tx(103, 108, 'ns', { mid: 1, c: OR, b: 1 }) + tx(200, 108, 'np', { mid: 1, c: NAVY, b: 1 });
    s += tx(150, 134, 'lose np¹ only: +1 state', { mid: 1, c: INK }) + tx(150, 154, 'lose ns² and np¹: +3 state', { mid: 1, c: INK });
    s += tx(150, 184, 'In heavy atoms the ns² pair is held', { mid: 1, c: MUT, fs: 11 }) + tx(150, 200, 'tightly (poor shielding by d and f', { mid: 1, c: MUT, fs: 11 }) + tx(150, 216, 'electrons) and stays out of bonding.', { mid: 1, c: MUT, fs: 11 });
    var el = ['Al', 'Ga', 'In', 'Tl'];
    s += tx(450, 30, 'More stable oxidation state', { mid: 1, b: 1, c: NAVY, fs: 13 });
    el.forEach(function (e, i) { var x = 330 + i * 62, h3 = [110, 90, 66, 34][i], h1 = [12, 34, 62, 104][i];
      s += tx(x + 20, 228, e, { mid: 1, b: 1, fs: 14 });
      s += '<rect x="' + (x + 2) + '" y="' + (210 - h3) + '" width="16" height="' + h3 + '" fill="' + NAVY + '"/>' + '<rect x="' + (x + 22) + '" y="' + (210 - h1) + '" width="16" height="' + h1 + '" fill="' + OR + '"/>';
    });
    s += ln(322, 210, 580, 210, MUT, 1.2);
    s += '<rect x="340" y="246" width="12" height="12" fill="' + NAVY + '"/>' + tx(358, 257, '+3', { b: 1, c: NAVY }) + '<rect x="400" y="246" width="12" height="12" fill="' + OR + '"/>' + tx(418, 257, '+1', { b: 1, c: OR }) + tx(450, 257, 'relative stability (sketch)', { c: MUT, fs: 11 });
    s += tx(150, 250, 'TlCl₃ → TlCl + Cl₂', { mid: 1, b: 1, c: RED });
    return s + '</svg>';
  })();

  /* 3. the tetraborate ion in borax, [B4O5(OH)4]2- */
  var FIG_BORAX = (function () {
    var s = frame(520, 330), Bt1 = [170, 165], Bt2 = [350, 165], Oc = [260, 165], Bu = [260, 75], Bd = [260, 255], O1 = [205, 112], O2 = [315, 112], O3 = [205, 218], O4 = [315, 218];
    var bonds = [[Bt1, Oc], [Oc, Bt2], [Bt1, O1], [O1, Bu], [Bu, O2], [O2, Bt2], [Bt1, O3], [O3, Bd], [Bd, O4], [O4, Bt2], [Bt1, [100, 165]], [Bt2, [420, 165]], [Bu, [260, 32]], [Bd, [260, 298]]];
    bonds.forEach(function (b) { s += ln(b[0][0], b[0][1], b[1][0], b[1][1], INK, 2); });
    [Oc, O1, O2, O3, O4].forEach(function (o) { s += at(o[0], o[1], 'O', RED); });
    s += at(Bt1[0], Bt1[1], 'B', OR) + at(Bt2[0], Bt2[1], 'B', OR) + at(Bu[0], Bu[1], 'B', NAVY) + at(Bd[0], Bd[1], 'B', NAVY);
    s += at(88, 165, 'HO', RED) + at(434, 165, 'OH', RED) + at(260, 26, 'OH', RED) + at(260, 304, 'OH', RED);
    s += tx(184, 152, '−', { b: 1, c: OR, fs: 14 }) + tx(364, 152, '−', { b: 1, c: OR, fs: 14 });
    s += tx(30, 240, 'orange B: 4 bonds,', { c: OR, fs: 11 }) + tx(30, 256, 'sp³, tetrahedral,', { c: OR, fs: 11 }) + tx(30, 272, 'carries the − charge', { c: OR, fs: 11 });
    s += tx(380, 60, 'blue B: 3 bonds,', { c: NAVY, fs: 11 }) + tx(380, 76, 'sp², trigonal planar', { c: NAVY, fs: 11 });
    s += tx(490, 300, '2−', { end: 1, b: 1, fs: 14 });
    return s + '</svg>';
  })();

  /* 4. one layer of boric acid: planar B(OH)3 units joined by O-H...O hydrogen bonds.
     Each O at angle a (measured from its own B) donates its H in the direction a - 60 degrees, so every O gives one H bond and takes one. */
  var FIG_BORIC = (function () {
    var s = frame(560, 410), R = 30, D = 116, C0 = [280, 200];
    var P = function (c, a, r) { return [c[0] + r * Math.cos(a * Math.PI / 180), c[1] - r * Math.sin(a * Math.PI / 180)]; };
    var mols = [{ c: C0, rot: 0, inner: [90, 210, 330] }];
    [[30, [270]], [150, [30]], [270, [150]]].forEach(function (d) { mols.push({ c: P(C0, d[0], D), rot: 180, inner: d[1] }); });
    var L = Math.sqrt(Math.pow(P(P(C0, 30, D), 150, R)[0] - P(C0, 90, R)[0], 2) + Math.pow(P(P(C0, 30, D), 150, R)[1] - P(C0, 90, R)[1], 2));
    var hb = '', oh = '', bo = '', at2 = '';
    mols.forEach(function (m) {
      [90, 210, 330].forEach(function (a0) {
        var a = (a0 + m.rot) % 360, O = P(m.c, a, R), full = m.inner.indexOf(a) > -1, H = P(O, a - 60, 0.3 * L), E = P(O, a - 60, full ? L - 9 : 0.62 * L);
        bo += ln(r1(m.c[0]), r1(m.c[1]), r1(O[0]), r1(O[1]), INK, 2.2);
        oh += ln(r1(O[0]), r1(O[1]), r1(H[0]), r1(H[1]), INK, 1.6);
        hb += ln(r1(H[0]), r1(H[1]), r1(E[0]), r1(E[1]), OR, 1.6, '4 4');
        at2 += '<circle cx="' + r1(O[0]) + '" cy="' + r1(O[1]) + '" r="8" fill="' + RED + '"/><circle cx="' + r1(H[0]) + '" cy="' + r1(H[1]) + '" r="5" fill="' + MUT + '"/>';
      });
      at2 += '<circle cx="' + r1(m.c[0]) + '" cy="' + r1(m.c[1]) + '" r="9" fill="' + NAVY + '"/>';
    });
    s += hb + bo + oh + at2;
    s += '<circle cx="30" cy="30" r="8" fill="' + NAVY + '"/>' + tx(44, 35, 'B (sp², planar BO₃ unit)', { fs: 11 }) + '<circle cx="230" cy="30" r="7" fill="' + RED + '"/>' + tx(243, 35, 'O', { fs: 11 }) + '<circle cx="280" cy="30" r="5" fill="' + MUT + '"/>' + tx(291, 35, 'H', { fs: 11 });
    s += ln(320, 30, 352, 30, OR, 1.6, '4 4') + tx(360, 35, 'hydrogen bond O–H···O', { fs: 11, c: OR });
    s += tx(280, 394, 'Layers stack on one another, held by weak forces, so boric acid is soft and flaky.', { mid: 1, c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  /* 5. diborane with its two three-centre two-electron (banana) bonds */
  var FIG_B2H6 = (function () {
    var s = frame(560, 330), B1 = [200, 170], B2 = [360, 170], Hb1 = [280, 104], Hb2 = [280, 236];
    s += '<path d="M200,170 Q280,30 360,170 Q280,118 200,170 Z" fill="#FFE3CF" stroke="' + OR + '" stroke-width="1.6"/>';
    s += '<path d="M200,170 Q280,310 360,170 Q280,222 200,170 Z" fill="#FFE3CF" stroke="' + OR + '" stroke-width="1.6"/>';
    s += ln(200, 170, 120, 110, INK, 2.2) + ln(200, 170, 120, 230, INK, 2.2) + ln(360, 170, 440, 110, INK, 2.2) + ln(360, 170, 440, 230, INK, 2.2);
    s += ln(200, 170, 360, 170, MUT, 1.2, '3 5');
    s += at(B1[0], B1[1], 'B', NAVY) + at(B2[0], B2[1], 'B', NAVY) + at(Hb1[0], Hb1[1], 'H', OR) + at(Hb2[0], Hb2[1], 'H', OR);
    s += at(112, 104, 'H') + at(112, 236, 'H') + at(448, 104, 'H') + at(448, 236, 'H');
    s += tx(280, 186, 'B···B 1.77 Å', { mid: 1, c: MUT, fs: 11 });
    s += tx(30, 60, 'terminal B–H: 1.19 Å', { c: INK, fs: 11 }) + tx(30, 76, 'normal 2c-2e bond', { c: INK, fs: 11 });
    s += tx(530, 60, 'bridging B–H: 1.33 Å', { end: 1, c: OR, fs: 11 }) + tx(530, 76, '3c-2e banana bond', { end: 1, c: OR, fs: 11 });
    s += tx(150, 175, '≈ 122°', { mid: 1, c: NAVY, fs: 11 }) + tx(530, 92, 'H–B–H in the bridge ≈ 97°', { end: 1, c: NAVY, fs: 11 });
    s += tx(280, 290, 'Terminal H atoms and both B atoms lie in one plane;', { mid: 1, c: MUT, fs: 11 }) + tx(280, 306, 'the two bridging H atoms lie above and below that plane.', { mid: 1, c: MUT, fs: 11 });
    s += tx(280, 24, 'Each B is sp³: 4 terminal bonds use 8 electrons, 2 bridges use 4 (12 in all)', { mid: 1, b: 1, c: NAVY, fs: 11 });
    return s + '</svg>';
  })();

  /* 6. boron trifluoride (planar, electron deficient) and the aluminium chloride dimer */
  var FIG_BF3 = (function () {
    var s = frame(600, 290), B = [140, 150], Fs = [[140, 80], [79, 185], [201, 185]];
    Fs.forEach(function (f) { s += ln(B[0], B[1], f[0], f[1], INK, 2.2); });
        s += at(B[0], B[1], 'B', NAVY); Fs.forEach(function (f) { s += at(f[0], f[1], 'F', GRN); });
    s += tx(170, 130, '120°', { c: NAVY, fs: 11 }) + tx(140, 236, 'BF₃: trigonal planar, B sp²', { mid: 1, b: 1, c: NAVY, fs: 12 }) + tx(140, 254, 'B has an empty 2p orbital, so it accepts', { mid: 1, c: MUT, fs: 11 }) + tx(140, 270, 'a lone pair: a Lewis acid', { mid: 1, c: MUT, fs: 11 });
    var A1 = [380, 140], A2 = [510, 140], Cb1 = [445, 80], Cb2 = [445, 200];
    s += ln(A1[0], A1[1], 335, 88, INK, 2.2) + ln(A1[0], A1[1], 335, 192, INK, 2.2) + ln(A2[0], A2[1], 555, 88, INK, 2.2) + ln(A2[0], A2[1], 555, 192, INK, 2.2);
    s += ln(A1[0], A1[1], Cb1[0], Cb1[1], INK, 2.2) + ln(A2[0], A2[1], Cb2[0], Cb2[1], INK, 2.2);
    s += arr(Cb1[0], Cb1[1], 500, 132, OR, 2.2) + arr(Cb2[0], Cb2[1], 390, 148, OR, 2.2);
    s += at(A1[0], A1[1], 'Al', NAVY) + at(A2[0], A2[1], 'Al', NAVY) + at(Cb1[0], Cb1[1], 'Cl', GRN) + at(Cb2[0], Cb2[1], 'Cl', GRN);
    s += at(330, 84, 'Cl', GRN) + at(330, 196, 'Cl', GRN) + at(560, 84, 'Cl', GRN) + at(560, 196, 'Cl', GRN);
    s += tx(445, 236, 'Al₂Cl₆ dimer: each Al sp³, tetrahedral', { mid: 1, b: 1, c: NAVY, fs: 12 }) + tx(445, 254, 'orange arrows: a bridging Cl gives a lone', { mid: 1, c: MUT, fs: 11 }) + tx(445, 270, 'pair to the second Al (coordinate bond)', { mid: 1, c: MUT, fs: 11 });
    s += tx(300, 30, 'Electron-deficient halides of group 13', { mid: 1, b: 1, c: INK, fs: 13 });
    return s + '</svg>';
  })();

  /* 7. graphite: a honeycomb sheet seen from above, and stacked layers seen from the side */
  var FIG_GRAPH = (function () {
    var s = frame(600, 300), r = 26, seen = {}, edges = '', dots = '';
    var hx = function (cx, cy) { var p = []; for (var k = 0; k < 6; k++) { var a = Math.PI / 6 + k * Math.PI / 3; p.push([r1(cx + r * Math.cos(a)), r1(cy + r * Math.sin(a))]); } return p; };
    var w = r * Math.sqrt(3), cents = [];
    [[0, 0], [1, 0], [2, 0], [0.5, 1], [1.5, 1], [2.5, 1], [0, 2], [1, 2], [2, 2]].forEach(function (c) { cents.push([70 + c[0] * w, 80 + c[1] * r * 1.5]); });
    cents.forEach(function (c) { var p = hx(c[0], c[1]); for (var k = 0; k < 6; k++) { var a = p[k], b = p[(k + 1) % 6], key = [a, b].map(String).sort().join('|'); if (!seen[key]) { seen[key] = 1; edges += ln(a[0], a[1], b[0], b[1], NAVY, 2); } var kk = String(a); if (!seen[kk]) { seen[kk] = 1; dots += '<circle cx="' + a[0] + '" cy="' + a[1] + '" r="3.2" fill="' + INK + '"/>'; } } });
    s += edges + dots;
    s += tx(130, 236, 'One layer (top view): hexagonal net', { mid: 1, b: 1, c: NAVY, fs: 12 }) + tx(130, 254, 'each C sp², 3 σ bonds, C–C 1.41 Å', { mid: 1, c: INK, fs: 11 }) + tx(130, 270, 'fourth electron: delocalised π', { mid: 1, c: INK, fs: 11 });
    var zig = function (y, off) { var p = []; for (var x = 330; x <= 560; x += 23) p.push(x + ',' + (y + ((((x - 330) / 23) + off) % 2 ? -6 : 6))); return '<polyline points="' + p.join(' ') + '" fill="none" stroke="' + NAVY + '" stroke-width="2"/>'; };
    s += zig(80, 0) + zig(140, 1) + zig(200, 0);
    s += arr(318, 110, 318, 84, OR, 1.5) + arr(318, 110, 318, 136, OR, 1.5) + tx(312, 114, '3.40 Å', { end: 1, c: OR, b: 1, fs: 11 });
    s += tx(445, 112, 'weak van der Waals forces', { mid: 1, c: MUT, fs: 11 }) + tx(445, 172, 'layers slide over each other', { mid: 1, c: MUT, fs: 11 });
    s += tx(445, 236, 'Side view: stacked layers', { mid: 1, b: 1, c: NAVY, fs: 12 }) + tx(445, 254, 'soft, slippery, conducts along the', { mid: 1, c: INK, fs: 11 }) + tx(445, 270, 'layers: used as a lubricant', { mid: 1, c: INK, fs: 11 });
    return s + '</svg>';
  })();

  /* 8. diamond: each carbon bonded tetrahedrally to four others */
  var FIG_DIAM = (function () {
    var s = frame(520, 260), C = [150, 130];
    s += ln(C[0], C[1], 150, 52, INK, 2.4) + ln(C[0], C[1], 82, 168, INK, 2.4) + wedge(C[0], C[1], 205, 186) + hash(C[0], C[1], 222, 118);
    s += at(C[0], C[1], 'C', NAVY) + at(150, 44, 'C') + at(76, 172, 'C') + at(210, 194, 'C') + at(232, 116, 'C');
    s += tx(118, 100, '109.5°', { end: 1, c: OR, b: 1, fs: 11 }) + tx(160, 82, '1.54 Å', { c: OR, fs: 11 });
    s += tx(380, 60, 'Diamond', { mid: 1, b: 1, c: NAVY, fs: 14 });
    ['each C is sp³ hybridised', 'four σ bonds, tetrahedral', 'one 3D network: hardest element', 'no free electrons: no conduction', 'wedge: towards you; hashed: away'].forEach(function (t, i) { s += tx(290, 92 + i * 22, t, { c: i === 4 ? MUT : INK, fs: 12 }); });
    s += tx(150, 236, 'Tetrahedral unit of the lattice', { mid: 1, c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  /* 9. carbon monoxide and carbon dioxide: canonical (resonance) structures with lone pairs */
  var FIG_COX = (function () {
    var s = frame(600, 280);
    s += tx(300, 28, 'Carbon monoxide (C–O 1.128 Å) and carbon dioxide (C–O 1.16 Å): both linear', { mid: 1, b: 1, c: NAVY, fs: 12 });
    /* CO: :C=O: (two lone pairs on O) and :C≡O: with formal charges */
    s += bond(90, 80, 150, 80, 2) + at(80, 80, 'C', INK) + at(160, 80, 'O', RED) + lp(64, 80, 'v') + lp(160, 64, 'h') + lp(176, 80, 'v');
    s += tx(220, 85, '↔', { mid: 1, b: 1, fs: 14 });
    s += bond(290, 80, 350, 80, 3) + at(280, 80, 'C', INK) + at(360, 80, 'O', RED) + lp(264, 80, 'v') + lp(376, 80, 'v') + tx(276, 64, '−', { b: 1, c: OR }) + tx(364, 64, '+', { b: 1, c: OR });
    s += tx(470, 76, 'major form: the triple bond,', { mid: 1, c: MUT, fs: 11 }) + tx(470, 92, 'one σ and two π bonds', { mid: 1, c: MUT, fs: 11 });
    /* CO2: O=C=O, and the two forms with C≡O */
    var y = 170;
    s += bond(70, y, 112, y, 2) + bond(128, y, 170, y, 2) + at(60, y, 'O', RED) + at(120, y, 'C', INK) + at(180, y, 'O', RED) + lp(60, y - 16, 'h') + lp(60, y + 16, 'h') + lp(180, y - 16, 'h') + lp(180, y + 16, 'h');
    s += tx(215, y + 5, '↔', { mid: 1, b: 1, fs: 14 });
    s += bond(260, y, 302, y, 1) + bond(318, y, 360, y, 3) + at(250, y, 'O', RED) + at(310, y, 'C', INK) + at(370, y, 'O', RED) + lp(234, y, 'v') + lp(250, y - 16, 'h') + lp(250, y + 16, 'h') + lp(386, y, 'v') + tx(246, y - 22, '−', { b: 1, c: OR }) + tx(378, y - 12, '+', { b: 1, c: OR });
    s += tx(405, y + 5, '↔', { mid: 1, b: 1, fs: 14 });
    s += bond(450, y, 492, y, 3) + bond(508, y, 550, y, 1) + at(440, y, 'O', RED) + at(500, y, 'C', INK) + at(560, y, 'O', RED) + lp(424, y, 'v') + lp(576, y, 'v') + lp(560, y - 16, 'h') + lp(560, y + 16, 'h') + tx(448, y - 12, '+', { b: 1, c: OR }) + tx(556, y - 22, '−', { b: 1, c: OR });
    s += tx(300, 230, 'In CO₂ carbon is sp hybridised and O–C–O is 180°; the two C–O bonds are equal', { mid: 1, c: INK, fs: 11 });
    s += tx(300, 248, '(1.16 Å), shorter than a normal C=O double bond, because of resonance.', { mid: 1, c: INK, fs: 11 });
    s += tx(300, 268, 'CO₂ has no dipole moment; CO has a very small one.', { mid: 1, c: MUT, fs: 11 });
    return s + '</svg>';
  })();

  /* 10. a linear silicone chain, end-blocked with trimethylsilyl groups */
  var FIG_SIL = (function () {
    var s = frame(600, 230), y = 110, xs = [80, 190, 300, 410, 520], ox = [135, 245, 355, 465];
    for (var i = 0; i < 4; i++) s += ln(xs[i], y, xs[i + 1], y, INK, 2);
    xs.forEach(function (x) { s += ln(x, y, x, y - 44, INK, 2) + ln(x, y, x, y + 44, INK, 2); });
    s += ln(80, y, 40, y, INK, 2) + ln(520, y, 560, y, INK, 2);
    xs.forEach(function (x, i) { s += at(x, y, 'Si', NAVY) + at(x, y - 50, 'CH₃', MUT, 12) + at(x, y + 50, 'CH₃', MUT, 12); });
    ox.forEach(function (x) { s += at(x, y, 'O', RED); });
    s += at(36, y, 'CH₃', MUT, 12) + at(566, y, 'CH₃', MUT, 12);
    s += '<path d="M278,52 L272,52 L272,170 L278,170" fill="none" stroke="' + OR + '" stroke-width="2"/><path d="M376,52 L382,52 L382,170 L376,170" fill="none" stroke="' + OR + '" stroke-width="2"/>' + tx(388, 176, 'n', { b: 1, c: OR, fs: 14 });
    s += tx(310, 196, 'repeating unit –[Si(CH₃)₂–O]– : the R₂SiO unit', { mid: 1, b: 1, c: OR, fs: 12 });
    s += tx(300, 218, 'Chain ends are blocked by (CH₃)₃Si– groups from (CH₃)₃SiCl', { mid: 1, c: MUT, fs: 11 });
    s += tx(300, 26, 'A linear silicone (polydimethylsiloxane): an Si–O–Si backbone with CH₃ side groups', { mid: 1, b: 1, c: NAVY, fs: 12 });
    return s + '</svg>';
  })();

  /* 11. silicate structure types, each SiO4 tetrahedron drawn from above as a triangle of basal O atoms with Si at the centre */
  var FIG_SILC = (function () {
    var s = frame(600, 400), A = 40, H = A * Math.sqrt(3) / 2;
    function tri(p) { var cx = (p[0][0] + p[1][0] + p[2][0]) / 3, cy = (p[0][1] + p[1][1] + p[2][1]) / 3; return '<polygon points="' + p.map(function (q) { return r1(q[0]) + ',' + r1(q[1]); }).join(' ') + '" fill="#DDE6F6" stroke="' + NAVY + '" stroke-width="1.8"/>' + '<circle cx="' + r1(cx) + '" cy="' + r1(cy) + '" r="4" fill="' + NAVY + '"/>'; }
    function oDots(p, shared) { return p.map(function (q, i) { return '<circle cx="' + r1(q[0]) + '" cy="' + r1(q[1]) + '" r="4.5" fill="' + (shared && shared.indexOf(i) > -1 ? OR : RED) + '"/>'; }).join(''); }
    function up(x, y) { return [[x, y], [x + A, y], [x + A / 2, y - H]]; }
    function dn(x, y) { return [[x, y], [x + A, y], [x + A / 2, y + H]]; }
    /* tetrahedron in perspective */
    var Si = [80, 110], T = [[80, 52], [42, 132], [118, 132], [94, 148]];
    s += ln(42, 132, 118, 132, MUT, 1.4, '4 3') + ln(80, 52, 42, 132, NAVY, 1.8) + ln(80, 52, 118, 132, NAVY, 1.8) + ln(80, 52, 94, 148, NAVY, 1.8) + ln(42, 132, 94, 148, NAVY, 1.8) + ln(118, 132, 94, 148, NAVY, 1.8);
    T.forEach(function (o) { s += ln(Si[0], Si[1], o[0], o[1], MUT, 1); });
    T.forEach(function (o) { s += '<circle cx="' + o[0] + '" cy="' + o[1] + '" r="6" fill="' + RED + '"/>'; });
    s += '<circle cx="80" cy="110" r="6" fill="' + NAVY + '"/>' + tx(80, 176, '[SiO₄]⁴⁻ unit', { mid: 1, b: 1, c: NAVY, fs: 12 }) + tx(80, 192, 'ortho: 0 shared', { mid: 1, c: MUT, fs: 11 });
    /* pyro: two tetrahedra sharing one corner */
    var p1 = up(170, 120), p2 = dn(210, 120);
    s += tri(p1) + tri(p2) + oDots(p1, [1]) + oDots(p2, [0]);
    s += tx(230, 176, '[Si₂O₇]⁶⁻ pyro', { mid: 1, b: 1, c: NAVY, fs: 12 }) + tx(230, 192, '1 corner shared', { mid: 1, c: MUT, fs: 11 });
    /* cyclic: three tetrahedra in a ring */
    var c0 = [400, 110], r0 = 20, V = [90, 210, 330].map(function (a) { return [c0[0] + r0 * Math.cos(a * Math.PI / 180), c0[1] - r0 * Math.sin(a * Math.PI / 180)]; });
    [[0, 1, 150], [1, 2, 270], [2, 0, 30]].forEach(function (k) { var o = [c0[0] + 2 * r0 * Math.cos(k[2] * Math.PI / 180), c0[1] - 2 * r0 * Math.sin(k[2] * Math.PI / 180)], p = [V[k[0]], V[k[1]], o]; s += tri(p) + oDots(p, [0, 1]); });
    s += tx(400, 176, '[Si₃O₉]⁶⁻ ring', { mid: 1, b: 1, c: NAVY, fs: 12 }) + tx(400, 192, '2 corners shared each', { mid: 1, c: MUT, fs: 11 });
    s += tx(530, 92, '(beryl has', { mid: 1, c: MUT, fs: 11 }) + tx(530, 108, 'a ring of six:', { mid: 1, c: MUT, fs: 11 }) + tx(530, 124, '[Si₆O₁₈]¹²⁻)', { mid: 1, c: MUT, fs: 11 });
    /* single chain */
    var y = 290, x0 = 40;
    for (var i = 0; i < 6; i++) { var p = i % 2 ? dn(x0 + i * A, y) : up(x0 + i * A, y); s += tri(p) + oDots(p, [0, 1]); }
    s += tx(40, 250, '…', { b: 1, fs: 14 }) + tx(290, 300, '…', { b: 1, fs: 14 });
    s += tx(170, 346, 'single chain (pyroxene): (SiO₃)ₙ²ⁿ⁻', { mid: 1, b: 1, c: NAVY, fs: 12 }) + tx(170, 362, '2 corners shared each', { mid: 1, c: MUT, fs: 11 });
    /* key */
    s += '<polygon points="350,250 380,250 365,224" fill="#DDE6F6" stroke="' + NAVY + '" stroke-width="1.8"/><circle cx="365" cy="241" r="4" fill="' + NAVY + '"/>' + tx(392, 238, 'one SiO₄ seen from above: Si at the', { fs: 11 }) + tx(392, 254, 'centre, fourth O on top of the Si', { fs: 11 });
    s += '<circle cx="358" cy="284" r="4.5" fill="' + RED + '"/>' + tx(370, 288, 'O not shared (carries −1)', { fs: 11 }) + '<circle cx="358" cy="306" r="4.5" fill="' + OR + '"/>' + tx(370, 310, 'O shared by two tetrahedra', { fs: 11 });
    s += tx(450, 346, 'More sharing: double chain, sheet,', { mid: 1, c: MUT, fs: 11 }) + tx(450, 362, 'then the 3D framework (SiO₂)ₙ of quartz', { mid: 1, c: MUT, fs: 11 });
    s += tx(300, 30, 'How SiO₄ tetrahedra link: the more corners shared, the lower the charge per Si', { mid: 1, b: 1, c: NAVY, fs: 12 });
    return s + '</svg>';
  })();

  window.TC12 = {
    id: 'u2', name: 'Class 12 Chemistry (TN)',
    lead: 'This unit opens the p-block. It starts with the trends that run through groups 13 to 18 (oxidation states, metallic nature, ionisation enthalpy, electronegativity), the odd behaviour of the first element of each group and the inert pair effect. Then it studies two groups closely. In group 13 you meet boron and its compounds: borax, boric acid, diborane with its banana bonds, boron trifluoride, plus aluminium chloride and the alums. In group 14 you meet catenation, the allotropes of carbon, the two oxides of carbon, silicon tetrachloride, silicones, silicates and zeolites. Almost every compound is examined the same way: preparation, properties (as balanced equations with conditions), structure and uses. Learn each compound as that four-part card, draw the structures until you can do them from memory, and the unit gives steady marks in every part of the paper.',
    path: [
      ['Trends first', 'Read the general trends (2.1.1 to 2.1.4) with the p-block chart open. Be able to say, for any element of groups 13 to 18, whether it is a metal, metalloid or non-metal, and why the ionisation enthalpy of Ga and Tl does not drop as expected.'],
      ['Anomalies and inert pair', 'Learn the three causes of anomalous behaviour, the boron and silicon diagonal likeness, the inert pair effect with Tl⁺, Pb²⁺ and Bi³⁺ examples, and the allotropes table.'],
      ['Boron and its compounds', 'Make a four-part card (preparation, properties, structure, uses) for boron, borax, boric acid and diborane. Draw the diborane structure with both banana bonds and all bond lengths until you can do it without looking.'],
      ['Halides and alums', 'BF₃ and AlCl₃ as Lewis acids, the Al₂Cl₆ dimer, and potash alum from alum stone with the effect of heat. Work the balance lab for every equation in group 13.'],
      ['Carbon and silicon', 'Catenation conditions, graphite, diamond, fullerene, nanotube and graphene; CO and CO₂ with their structures and the Fischer–Tropsch synthesis; SiCl₄ and silicones step by step.'],
      ['Silicates and zeolites', 'Learn the silicate classes by the number of corners each SiO₄ tetrahedron shares, with the anion formula and one example each. Use the silicate sorting lab and the formula calculator.'],
      ['Practise and revise', 'Write every practice question on paper (the 5-mark ones in full, with diagrams), then go through the memory cards and the reaction sheet the day before the test.']
    ],
    cold: [
      ['Inert pair effect', 'In heavy p-block elements the ns² electrons stay out of bonding, so the state two below the group valency becomes more stable down the group: Tl⁺ over Tl³⁺, Pb²⁺ over Pb⁴⁺, Bi³⁺ over Bi⁵⁺.'],
      ['Boric acid is a Lewis acid', 'B(OH)₃ is a weak monobasic acid. It does not give its own H⁺; it accepts OH⁻ from water: B(OH)₃ + 2H₂O ⇌ [B(OH)₄]⁻ + H₃O⁺.'],
      ['Structure of diborane', 'B₂H₆ has 12 valence electrons: four terminal 2c-2e B–H bonds (1.19 Å) and two bridging 3c-2e B–H–B banana bonds (1.33 Å). Each B is sp³; 4 electrons are in the banana bonds.'],
      ['Catenation', 'The ability to form chains of like atoms. It needs valency of at least two, a strong bond to itself comparable to bonds with other atoms, and kinetic inertness. Order: C ≫ Si > Ge ≈ Sn > Pb.'],
      ['Silicones', 'Polymers of R₂SiO units (like ketones R₂CO), made by hydrolysis and condensation of R₂SiCl₂ from RCl and Si (Cu, 570 K). Water repellent, heat stable, insulating, chemically inert.'],
      ['Silicate classes', 'By corners shared per SiO₄⁴⁻: ortho 0, pyro 1 (Si₂O₇⁶⁻), cyclic and chain 2 (SiO₃)ₙ²ⁿ⁻, double chain 2 and 3 (Si₄O₁₁)ₙ⁶ⁿ⁻, sheet 3 (Si₂O₅)ₙ²ⁿ⁻, 3D 4 (SiO₂)ₙ.']
    ],
    topics: [
      {
        id: 'trends', icon: '🧭', name: 'General trends in the p-block: configuration, oxidation states, metallic nature, ionisation enthalpy and electronegativity', sec: '2.1, 2.1.1 to 2.1.4',
        idea: '<p>The <b>p-block</b> holds groups 13 to 18. In these elements the last electron enters a <b>p orbital</b>, so the general outer configuration is <b>ns² np¹⁻⁶</b> (helium, 1s², is the one exception placed in group 18). Elements of a group have the same outer configuration and differ only in n, which is why a group shows smooth trends.</p><ul><li><b>Oxidation states.</b> The highest (group) oxidation state equals the number of valence electrons: +3 for group 13, +4 for group 14, +5 for group 15, and so on. Unlike s-block elements, many p-block elements also show <b>negative</b> states: halogens −1, chalcogens −2, pnictogens −3. Lower positive states, two units below the group state, become common down a group (the inert pair effect, next topic).</li><li><b>Metallic nature.</b> Metallic character depends on how easily an atom loses electrons, so it <b>increases down a group</b> as ionisation enthalpy falls. Metals sit at the lower left of the block and non-metals at the upper right, with a diagonal band of metalloids between them. In group 13, boron is a metalloid and the rest are metals; in group 14, carbon is a non-metal, Si and Ge are metalloids, Sn and Pb are metals.</li><li><b>Ionisation enthalpy</b> generally decreases down a group as the atoms grow. In group 13 it falls sharply from B to Al, but from Al to Tl it hardly changes (Ga is slightly higher than Al, Tl higher than In). The cause is the <b>poor shielding</b> of the valence electrons by the filled 3d (in Ga) and 4f and 5d (in Tl) electrons, which raises the effective nuclear charge. Group 14 behaves the same way. In groups 15 to 18 the trend is normal. Across a period, an element generally has a higher ionisation enthalpy than the element of the previous group (there are exceptions: O is lower than N and S lower than P, because the half-filled np³ subshell is extra stable).</li><li><b>Electronegativity</b> in group 13 falls from B to Al, rises slightly at Ga and then changes little; group 14 is similar. In the other groups it falls steadily down the group, following the atomic radius.</li></ul><p>The groups have family names: group 13 <b>icosagens</b> (boron forms B₁₂ icosahedra), group 14 <b>tetragens</b> (four valence electrons), group 15 <b>pnictogens</b>, group 16 <b>chalcogens</b> (ore formers), group 17 <b>halogens</b> (salt formers) and group 18 <b>noble gases</b>.</p>',
        fig: FIG_PB, cap: 'Groups 13 to 18 coloured as the TN book classifies them: metals at the lower left, non-metals at the upper right, and a diagonal band of metalloids between them.',
        f: [
          ['General outer configuration', 'ns² np¹⁻⁶; group 13 ns² np¹, group 14 ns² np², group 18 ns² np⁶ (He 1s²)'],
          ['Group oxidation state', 'equal to the number of valence electrons: group 13 +3, 14 +4, 15 +5, 16 +6, 17 +7'],
          ['Negative oxidation states', 'halogens −1, chalcogens −2, pnictogens −3 (C in CH₄ is −4)'],
          ['Metallic character', 'increases down a group and decreases across a period'],
          ['First ionisation enthalpy, group 13 (kJ mol⁻¹)', 'B 801, Al 577, Ga 579, In 558, Tl 589: almost flat after Al'],
          ['Cause of the irregular trend', 'poor shielding by d and f electrons raises the effective nuclear charge on the outer electrons'],
          ['Group names', 'icosagens (13), tetragens (14), pnictogens (15), chalcogens (16), halogens (17), noble gases (18)']
        ],
        ex: [
          ['Classify the elements of group 14 as metal, metalloid or non-metal and explain the trend.', 'C: non-metal; Si and Ge: metalloids; Sn and Pb: metals.<br>Down the group the atomic radius increases and the ionisation enthalpy falls, so the atoms lose electrons more easily: metallic character increases from C to Pb.'],
          ['The first ionisation enthalpy of gallium (579 kJ mol⁻¹) is slightly higher than that of aluminium (577 kJ mol⁻¹), although Ga is the larger atom. Explain.', 'Gallium has ten 3d electrons in its inner shell. d electrons shield the nucleus poorly, so the 4p electron of Ga feels a larger effective nuclear charge than expected. This cancels the effect of the larger size, and the ionisation enthalpy does not fall from Al to Ga.'],
          ['Give one example each of an icosagen, a tetragen, a pnictogen and a chalcogen (book-back type).', 'Icosagen: boron (group 13). Tetragen: carbon (group 14). Pnictogen: nitrogen (group 15). Chalcogen: oxygen (group 16). Any member of the right group is accepted.']
        ],
        rules: [['Down a group: bigger, more metallic, lower ionisation enthalpy.', 'Groups 13 and 14 break the ionisation enthalpy trend after the third period because of poor d and f shielding.'], ['Highest oxidation state = number of valence electrons.', 'Oxygen and fluorine do not reach their group state (fluorine shows only −1).']],
        hooks: [['“Bring Silly Germans And Some Tea”', 'B, Si, Ge, As, Sb, Te: the metalloid staircase across groups 13 to 16.'], ['Icosa-, tetra-, pnicto-, chalco-, halo-', '13, 14, 15, 16, 17 in order: “I Try Picking Chalk Hastily”.']],
        mist: ['Saying ionisation enthalpy decreases steadily from B to Tl. It drops sharply from B to Al and then stays almost constant, with small rises at Ga and Tl.', 'Calling boron a metal because it is in a “metal” group. Boron is the only metalloid of group 13; Al to Tl are metals.', 'Forgetting that p-block elements can show negative oxidation states, unlike s-block metals.'],
        board: 'Usually one-mark questions (which group element is a metalloid, the group configuration, a group name) and the 2-mark book-back question “write a note on the metallic character of p-block elements”.',
        ask: ['1 mark: the metalloid among B, Al, Ga, In', '1 mark: general outer configuration of group 14', '2 marks: metallic character of p-block elements', '2 marks: one example each of icosagen, tetragen, pnictogen, chalcogen'],
        lab: 'trendsort'
      },
      {
        id: 'anomal', icon: '🧩', name: 'Anomalous properties of the first elements (B, C, N, O, F)', sec: '2.1.5',
        idea: '<p>The first element of each p-block group differs sharply from the rest of its group. The TN book gives <b>three causes</b>:</p><ol><li><b>Small size</b> of the first member.</li><li><b>High ionisation enthalpy and high electronegativity.</b></li><li><b>No d orbitals</b> in the valence shell (n = 2 has only 2s and 2p), so the maximum covalency is 4.</li></ol><p><b>Boron (group 13).</b> Boron is a metalloid while the others are reactive metals. It forms only covalent compounds, has a very high melting point (2350 K), and its maximum covalency is 4 ([BF₄]⁻), while aluminium reaches 6 ([AlF₆]³⁻). Boron resembles <b>silicon</b>, its diagonal neighbour in group 14 (<b>diagonal relationship</b>): both are metalloids and semiconductors, both form acidic oxides (B₂O₃, SiO₂) that make glasses, both form covalent hydrides (boranes, silanes) that are hydrolysed easily, and their halides (except BF₃) are readily hydrolysed.</p><p><b>Carbon (group 14).</b> Carbon is a non-metal. Its small size lets its 2p orbitals overlap well side by side, so it alone forms stable <b>multiple bonds</b> with itself and other small atoms (C=C, C≡C, C=O, C≡N). This is why CO₂ is a small molecular gas while SiO₂ is a giant network solid. Carbon also shows the strongest <b>catenation</b> (C ≫ Si > Ge ≈ Sn > Pb), and its maximum covalency is 4, while Si can reach 6 ([SiF₆]²⁻).</p><p><b>Nitrogen, oxygen, fluorine.</b> Nitrogen forms multiple bonds (N≡N, C≡N, N=O) and is a diatomic gas, while the rest of group 15 are solids. Oxygen is a diatomic gas and, being very electronegative, forms hydrogen bonds (water is a liquid, H₂S a gas). Fluorine, the most electronegative element, shows only the −1 state (other halogens also show +1, +3, +5, +7), forms hydrogen bonds (HF), and is the strongest oxidising agent and most reactive halogen.</p>',
        f: [
          ['Three causes of anomaly', 'small size; high ionisation enthalpy and electronegativity; no d orbitals in the valence shell'],
          ['Maximum covalency', '4 for B and C (only 2s and 2p); 6 for Al and Si ([AlF₆]³⁻, [SiF₆]²⁻)'],
          ['Diagonal relationship', 'boron resembles silicon: metalloids, acidic oxides, easily hydrolysed hydrides and halides'],
          ['Multiple bonds', 'pπ–pπ bonds (C=C, C=O, N≡N, O=O) are strong only for the small second-period atoms'],
          ['Fluorine', 'only −1; most electronegative; strongest oxidising agent; HF is hydrogen bonded'],
          ['Example of covalency 6', 'AlF₃ + 3KF → K₃[AlF₆] (AlF₃ dissolves in HF only when KF is present)']
        ],
        rx: [
          ['AlF₃ + 3KF → K₃[AlF₆]', 'aluminium reaches covalency 6 (it has empty 3d orbitals); boron stops at [BF₄]⁻'],
          ['BF₃ + F⁻ → [BF₄]⁻', 'boron’s maximum covalency is 4'],
          ['SiF₄ + 2F⁻ → [SiF₆]²⁻', 'silicon expands to 6; carbon cannot form [CF₆]²⁻']
        ],
        ex: [
          ['Why is CO₂ a gas but SiO₂ a high-melting solid?', 'Carbon is small, so its 2p orbitals overlap well with those of oxygen and form two strong C=O double bonds: CO₂ is a discrete linear molecule held by weak forces, a gas.<br>Silicon is larger; its 3p–2p π overlap is poor, so instead each Si forms four single Si–O bonds to four O atoms, each O bridging two Si. The result is a giant three-dimensional network: a hard, high-melting solid.'],
          ['AlF₃ is insoluble in anhydrous HF but dissolves when KF is added. Explain (book-back type).', 'AlF₃ is a high-melting solid with a giant lattice, and HF alone (weakly ionised, hydrogen bonded) does not give enough free F⁻ to break it up. KF supplies F⁻ ions, which coordinate to Al (covalency 6) to form the soluble complex: AlF₃ + 3KF → K₃[AlF₆].'],
          ['State any three ways in which boron resembles silicon.', '(i) Both are metalloids and semiconductors. (ii) Both form acidic oxides, B₂O₃ and SiO₂, that dissolve in alkalis and form glasses. (iii) Both form covalent, volatile hydrides (B₂H₆, SiH₄) that are easily hydrolysed. (iv) Their chlorides BCl₃ and SiCl₄ are hydrolysed by water.']
        ],
        rules: [['First element: small, very electronegative, no d orbitals.', 'Every anomaly in the book can be traced to one of these three.'], ['Diagonal pairs: Li–Mg, Be–Al, B–Si.', 'Only B–Si belongs to this unit; the other two are Class 11 s-block topics.']],
        hooks: [['“Small, greedy, no d”', 'Small size, high electronegativity and ionisation enthalpy, no d orbitals: the three causes.'], ['Carbon builds, silicon bridges', 'Carbon makes C=O double bonds; silicon makes Si–O–Si bridges.']],
        mist: ['Saying boron forms [BF₆]³⁻. Boron has no d orbitals; its maximum covalency is 4.', 'Saying BF₃ is hydrolysed like the other boron halides with no qualification. BF₃ is only partly hydrolysed and the HF formed gives [BF₄]⁻ (fluoroboric acid).', 'Writing that fluorine shows +1, +3, +5, +7 like the other halogens. Fluorine shows only −1.'],
        board: 'A regular 3-mark (sometimes 2-mark) question: “Briefly explain the anomalous properties of the first element of the p-block” or “boron and silicon show a diagonal relationship: explain”. The AlF₃ + KF question appears among the one-markers.',
        ask: ['1 mark: AlF₃ dissolves in HF only with KF because it forms ...', '2 marks: give the reasons for anomalous behaviour', '3 marks: anomalous properties of the first element of p-block', '3 marks: diagonal relationship of B and Si'],
        lab: 'trendsort'
      },
      {
        id: 'inert', icon: '⚖️', name: 'Inert pair effect and allotropism in the p-block', sec: '2.1.6 and 2.1.7',
        idea: '<p><b>Inert pair effect.</b> The heavier post-transition elements of groups 13 to 16 prefer an oxidation state <b>two less than the group state</b>. The two ns electrons (the “inert pair”) tend not to take part in bonding.</p><ul><li>Group 13: Al³⁺ is far more stable than Al⁺, but <b>Tl⁺ is more stable than Tl³⁺</b>. Aluminium(III) chloride is stable, while thallium(III) chloride is very unstable and breaks down to thallium(I) chloride and chlorine: TlCl₃ → TlCl + Cl₂. Stability of the +1 state: Al &lt; Ga &lt; In &lt; Tl.</li><li>Group 14: Sn⁴⁺ is more stable than Sn²⁺ (so SnCl₂ is a reducing agent), but <b>Pb²⁺ is more stable than Pb⁴⁺</b> (so PbO₂ is a strong oxidising agent).</li><li>Group 15: Bi³⁺ is more stable than Bi⁵⁺; the same effect appears in group 16.</li></ul><p><b>Why.</b> In Ga, In, Tl, Sn and Pb the ns electrons are held tightly because the filled inner d and f subshells shield the nucleus poorly. The energy needed to remove (or unpair) the ns² electrons is then not repaid by the energy released in forming two extra bonds, so the lower state wins.</p><p><b>Allotropism.</b> Some elements exist in two or more different crystalline or molecular forms in the same physical state; these forms are <b>allotropes</b>. Carbon is the classic case: diamond and graphite are both solids made only of carbon atoms but with completely different structures and properties.</p>',
        fig: FIG_INERT, cap: 'Down group 13 the +3 state becomes less stable and the +1 state more stable (a qualitative sketch). For thallium the +1 state wins: TlCl₃ gives TlCl and Cl₂.',
        f: [
          ['Inert pair effect', 'reluctance of the ns² electrons of heavy p-block elements to take part in bonding'],
          ['Result', 'the oxidation state (group valency − 2) becomes more stable down the group'],
          ['Group 13', 'Tl⁺ more stable than Tl³⁺; stability of +1: Al &lt; Ga &lt; In &lt; Tl'],
          ['Group 14', 'Pb²⁺ more stable than Pb⁴⁺; Sn⁴⁺ more stable than Sn²⁺'],
          ['Allotropes', 'different crystalline or molecular forms of an element in the same physical state'],
          ['Allotropes of carbon (book table)', 'diamond, graphite, graphene, fullerenes, carbon nanotubes'],
          ['Other allotropes in the table', 'B: amorphous and crystalline forms; Si: amorphous and crystalline; Ge: α and β; Sn: grey, white, rhombic, sigma; P: white, red, scarlet, violet, black; O: O₂ and O₃; S: rhombic and monoclinic']
        ],
        rx: [
          ['TlCl₃ → TlCl + Cl₂', 'Tl(III) is unstable because of the inert pair effect; Tl is reduced to +1 and chloride is oxidised to Cl₂'],
          ['PbO₂ + 4HCl → PbCl₂ + Cl₂ + 2H₂O', 'Pb(IV) is a strong oxidising agent because Pb(II) is the stable state'],
          ['SnCl₂ + 2HgCl₂ → SnCl₄ + Hg₂Cl₂', 'Sn(II) is a reducing agent because Sn(IV) is the stable state for tin']
        ],
        ex: [
          ['Arrange Al, Ga, In and Tl in increasing order of the stability of the +1 oxidation state and give the reason.', 'Al &lt; Ga &lt; In &lt; Tl.<br>Down the group the inert pair effect grows: the ns² electrons are held more tightly (poor shielding by the inner d and f electrons), so the +1 state, which keeps the ns² pair, becomes more stable.'],
          ['PbO₂ is a strong oxidising agent while SnO₂ is not. Explain.', 'Because of the inert pair effect, +2 is the more stable state of lead. Pb(IV) in PbO₂ therefore readily takes electrons to become Pb(II): it is an oxidising agent. For tin, +4 is the more stable state, so Sn(IV) in SnO₂ has little tendency to be reduced.'],
          ['What are allotropes? Name any three allotropes of carbon.', 'Allotropes are different crystalline or molecular forms of the same element in the same physical state.<br>Carbon: diamond, graphite, fullerene (C₆₀); also graphene and carbon nanotubes.']
        ],
        rules: [['Heavy and in groups 13 to 16: expect group valency − 2.', 'Tl (+1), Pb (+2), Bi (+3), Po (+2) are the usual examples.'], ['Stable low state means the high state is an oxidant.', 'Tl³⁺, Pb⁴⁺ (PbO₂) and Bi⁵⁺ (NaBiO₃) are oxidising agents; Sn²⁺ is a reducing agent because tin prefers +4.']],
        hooks: [['“Lazy pair at the bottom”', 'The ns² pair becomes lazy (inert) for the heavy elements at the bottom of the group.'], ['Tl one, Pb two, Bi three', 'The stable states of the three heavy neighbours in period 6: +1, +2, +3.']],
        mist: ['Saying the +1 state of group 13 becomes less stable down the group. It becomes more stable; Tl⁺ is the stable thallium ion.', 'Calling TlCl₃ → TlCl + Cl₂ a disproportionation (the book’s word). Strictly, thallium is reduced and chlorine (a different element) is oxidised; disproportionation means one element going both up and down. Write the equation correctly either way.', 'Calling different physical states (ice, water, steam) allotropes. Allotropes are different structures in the same state.'],
        board: 'Inert pair effect is a favourite 2-mark (definition with an example) and appears in one-markers as an order of stability of +1 states. Allotropism with carbon as the example is a book-back 2 or 3 mark question.',
        ask: ['1 mark: increasing stability of +1 state among Al, Ga, In, Tl', '2 marks: what is inert pair effect? give an example', '2 marks: explain allotropism with carbon as example'],
        lab: 'trendsort'
      },
      {
        id: 'boron', icon: '🔷', name: 'Group 13: occurrence, physical properties and the chemistry of boron', sec: '2.2, 2.2.1 to 2.2.3',
        idea: '<p><b>Occurrence.</b> Boron occurs mainly as borates: <b>borax</b>, Na₂[B₄O₅(OH)₄]·8H₂O, and <b>kernite</b>, Na₂[B₄O₅(OH)₄]·2H₂O (colemanite, Ca₂B₆O₁₁·5H₂O, is another borate mineral). <b>Aluminium is the most abundant metal</b> in the earth’s crust; it occurs as oxides and in aluminosilicate rocks and is extracted from <b>bauxite</b>, Al₂O₃·2H₂O (Unit 1). Gallium, indium and thallium occur only in traces, mainly as sulphides.</p><p><b>Physical properties</b>: boron has a very high melting point (2350 K); aluminium melts at 933 K; <b>gallium melts at only 302.76 K</b> (about 30 °C, so it melts in the hand) yet boils at about 2673 K (the book’s table prints 2750 K; reference values are near 2673 K), so it stays liquid over a very wide range; density rises from 2.34 g cm⁻³ (B) to about 11.85 g cm⁻³ (Tl).</p><p><b>Chemistry of boron.</b> Boron is the only non-metal (metalloid) of the group and is fairly unreactive at room temperature, but reacts at high temperatures. Because of its small size, high ionisation enthalpy and electronegativity close to that of carbon and hydrogen, its compounds are covalent and many are <b>electron deficient</b> (only six electrons round boron in BX₃), which explains their unusual bonding and Lewis acidity.</p><ul><li><b>Borides.</b> Most metals except the alkali metals form borides MₓBᵧ (x up to 11, y up to 66 or more), by direct combination at high temperature or by reducing BCl₃ with a metal and hydrogen.</li><li><b>Hydrides.</b> Boron does not combine directly with hydrogen. Boranes are made indirectly; the simplest is diborane, B₂H₆, from BF₃ and sodium hydride at about 450 K (trap it at once to stop further pyrolysis).</li><li><b>Halides, nitride, oxide.</b> At high temperature boron combines with halogens (BX₃), burns in dinitrogen (boron nitride, BN) and in oxygen at about 900 K (B₂O₃).</li><li><b>Acids and alkalis.</b> Hydrohalic acids do not attack boron. Oxidising acids (conc. H₂SO₄, HNO₃) oxidise it to boric acid. Fused sodium hydroxide gives sodium borate and hydrogen.</li></ul><p><b>Uses.</b> Boron-10 absorbs neutrons, so boron compounds (metal borides, boron steel) are used in <b>control rods and protective shields</b> of nuclear reactors. Amorphous boron is a rocket fuel igniter. Boron is an essential micronutrient for plant cell walls. Boric acid and borax are used in eye drops, antiseptics and washing powders; boric oxide goes into Pyrex (borosilicate) glass.</p>',
        f: [
          ['Ores of boron', 'borax Na₂[B₄O₅(OH)₄]·8H₂O, kernite Na₂[B₄O₅(OH)₄]·2H₂O, colemanite Ca₂B₆O₁₁·5H₂O'],
          ['Ore of aluminium', 'bauxite Al₂O₃·2H₂O; aluminium is the most abundant metal in the crust'],
          ['Melting points (book)', 'B 2350 K, Al 933 K, Ga 302.76 K, In 429.5 K, Tl 577 K'],
          ['Electron deficiency', 'BX₃ has only six electrons round boron: it accepts a lone pair (Lewis acid)'],
          ['Boron with acids', 'no reaction with HCl; oxidised to H₃BO₃ by conc. H₂SO₄ or HNO₃'],
          ['Boron in reactors', 'boron-10 absorbs neutrons: control rods and shields (metal borides, boron steel)'],
          ['Duralumin (book-back)', 'an alloy of aluminium with copper, manganese and magnesium: light and strong, for aircraft bodies']
        ],
        rx: [
          ['Cr + nB → CrBₙ', 'direct combination at about 1500 K: a metal boride'],
          ['2BCl₃ + 2W + 3H₂ → 2WB + 6HCl', 'reduction of boron trichloride by a metal and hydrogen at about 1500 K'],
          ['2BF₃ + 6NaH → B₂H₆ + 6NaF', 'about 450 K; diborane is trapped at once to prevent pyrolysis'],
          ['2B + 3X₂ → 2BX₃', 'high temperature (X = F, Cl, Br, I)'],
          ['2B + N₂ → 2BN', 'boron burns in dinitrogen at high temperature: boron nitride'],
          ['4B + 3O₂ → 2B₂O₃', 'about 900 K'],
          ['2B + 3H₂SO₄ → 2H₃BO₃ + 3SO₂', 'hot concentrated sulphuric acid'],
          ['B + 3HNO₃ → H₃BO₃ + 3NO₂', 'concentrated nitric acid'],
          ['2B + 6NaOH → 2Na₃BO₃ + 3H₂', 'fused sodium hydroxide: sodium borate and hydrogen']
        ],
        ex: [
          ['Boron does not react with hydrochloric acid but dissolves in hot concentrated nitric acid. Explain with an equation.', 'Boron is a non-metal with a high ionisation enthalpy; it does not displace hydrogen from non-oxidising acids such as HCl.<br>Concentrated HNO₃ is an oxidising agent and oxidises boron to boric acid: B + 3HNO₃ → H₃BO₃ + 3NO₂.'],
          ['How is diborane prepared from boron trifluoride? Why is this route needed?', 'Boron does not combine directly with hydrogen, so its hydrides are made indirectly.<br>Gaseous BF₃ is treated with sodium hydride at about 450 K: 2BF₃ + 6NaH → B₂H₆ + 6NaF. The diborane is removed and trapped at once, so that it is not pyrolysed to higher boranes.'],
          ['Gallium melts at 302.76 K but boils at about 2673 K. What use follows from this?', 'Gallium is liquid from about 30 °C to about 2400 °C, one of the widest liquid ranges of any element. It is therefore used in high-temperature thermometers; it also melts in the hand, so it is a liquid metal at body temperature.']
        ],
        rules: [['Boron is the odd one: metalloid, covalent, electron deficient.', 'Aluminium and the rest form ionic or largely ionic compounds and are metals.'], ['Boron dissolves only in oxidising acids or fused alkali.', 'With fused NaOH it gives sodium borate and H₂, as aluminium does with alkali.']],
        hooks: [['“Borax, kernite: Na; colemanite: Ca”', 'The sodium borates and the calcium borate ore.'], ['Ga in your palm', 'Gallium melts at about 30 °C.']],
        mist: ['Saying boron reacts directly with hydrogen. It does not; boranes are made indirectly.', 'Calling boron-10 a “moderator”. Boron absorbs neutrons; it is used in control rods and shields. (A moderator slows neutrons without absorbing them.)', 'Writing aluminium as the most abundant element in the crust. It is the most abundant metal; oxygen and silicon are more abundant elements.'],
        board: 'One-markers on ores, the most abundant metal, duralumin and borides in nuclear reactors are common. The reaction of boron with acids and fused NaOH appears in the “complete the reactions” 2-mark and 3-mark questions.',
        ask: ['1 mark: the most abundant metal in the earth’s crust', '1 mark: compounds used as control rods and shields', '2 marks: complete B + NaOH →', '3 marks: write any three chemical properties of boron'],
        lab: 'rxbal'
      },
      {
        id: 'borax', icon: '🧂', name: 'Borax, Na₂B₄O₇·10H₂O', sec: '2.2.4',
        idea: '<p><b>Borax</b> is the sodium salt of tetraboric acid. It is usually written Na₂B₄O₇·10H₂O, but the crystal actually contains the tetranuclear ion <b>[B₄O₅(OH)₄]²⁻</b>, so a better formula is Na₂[B₄O₅(OH)₄]·8H₂O (the common <b>prismatic</b> form). Two other forms are <b>jeweller’s (octahedral) borax</b>, Na₂B₄O₇·5H₂O, and <b>borax glass</b>, anhydrous Na₂B₄O₇.</p><p><b>Preparation.</b> Borax is obtained from <b>colemanite</b> by boiling its powder with a solution of sodium carbonate. Calcium carbonate is filtered off; borax crystallises from the filtrate, and the sodium metaborate left in the mother liquor is turned into more borax by passing carbon dioxide.</p><p><b>Properties.</b></p><ul><li><b>Basic in water.</b> A hot aqueous solution of borax is alkaline, because borax is a salt of a weak acid and a strong base and is hydrolysed to boric acid and sodium hydroxide.</li><li><b>Action of heat: the borax bead.</b> On heating, borax swells as it loses its water of crystallisation, then fuses to a clear glass of sodium metaborate and boric anhydride, the transparent <b>borax bead</b>. The B₂O₃ in the bead combines with oxides of coloured metal ions to form coloured metaborates: this is the <b>borax bead test</b> for coloured cations (cobalt gives a blue bead, chromium green, nickel brown, manganese violet in the oxidising flame).</li><li><b>With acids.</b> Hydrochloric or sulphuric acid converts borax into sparingly soluble <b>boric acid</b>, which crystallises out on cooling.</li><li><b>With ammonium chloride</b> on heating it forms <b>boron nitride</b>.</li></ul><p><b>Uses.</b> Borax bead test for coloured metal ions; manufacture of optical and borosilicate glass, enamels and pottery glazes; as a <b>flux</b> in metallurgy (soldering and brazing: it dissolves metal oxide films); as a preservative.</p>',
        fig: FIG_BORAX, cap: 'The tetraborate ion [B₄O₅(OH)₄]²⁻ in borax: two tetrahedral BO₄ units (sp³ boron, each carrying one negative charge) and two trigonal BO₃ units (sp² boron), joined through five bridging oxygen atoms; each boron also carries one OH.',
        f: [
          ['Formula', 'Na₂B₄O₇·10H₂O, better written Na₂[B₄O₅(OH)₄]·8H₂O'],
          ['Three forms', 'prismatic Na₂B₄O₇·10H₂O; jeweller’s (octahedral) Na₂B₄O₇·5H₂O; borax glass Na₂B₄O₇'],
          ['Aqueous solution', 'alkaline (basic): salt of weak acid H₃BO₃ and strong base NaOH'],
          ['Borax bead', 'NaBO₂ + B₂O₃ glass; B₂O₃ forms coloured metaborates with metal oxides'],
          ['Bead colours (oxidising flame)', 'Co: blue; Cr: green; Ni: brown; Mn: violet'],
          ['Uses', 'bead test, glass, enamels and glazes, flux in metallurgy, preservative']
        ],
        rx: [
          ['Ca₂B₆O₁₁ + 2Na₂CO₃ → 2CaCO₃ + Na₂B₄O₇ + 2NaBO₂', 'colemanite boiled with sodium carbonate solution; CaCO₃ filtered off'],
          ['4NaBO₂ + CO₂ → Na₂B₄O₇ + Na₂CO₃', 'CO₂ passed through the mother liquor converts metaborate to borax'],
          ['Na₂B₄O₇ + 7H₂O → 4H₃BO₃ + 2NaOH', 'hydrolysis: the hot solution is alkaline'],
          ['Na₂B₄O₇·10H₂O → Na₂B₄O₇ + 10H₂O', 'heat: loss of water of crystallisation (the mass swells)'],
          ['Na₂B₄O₇ → 2NaBO₂ + B₂O₃', 'stronger heating: fuses to the transparent borax bead'],
          ['CoO + B₂O₃ → Co(BO₂)₂', 'bead test: blue cobalt metaborate'],
          ['Na₂B₄O₇ + 2HCl + 5H₂O → 2NaCl + 4H₃BO₃', 'boric acid crystallises out'],
          ['Na₂B₄O₇ + H₂SO₄ + 5H₂O → Na₂SO₄ + 4H₃BO₃', 'the usual preparation of boric acid'],
          ['Na₂B₄O₇ + 2NH₄Cl → 2NaCl + 2BN + B₂O₃ + 4H₂O', 'heat: boron nitride']
        ],
        der: [
          {
            kind: 'Preparation', h: 'Preparation of borax from colemanite',
            steps: [
              'Finely powdered colemanite, Ca₂B₆O₁₁, is boiled with a solution of sodium carbonate.',
              'Calcium carbonate is precipitated and borax and sodium metaborate stay in solution: Ca₂B₆O₁₁ + 2Na₂CO₃ → 2CaCO₃↓ + Na₂B₄O₇ + 2NaBO₂.',
              'The precipitate of CaCO₃ is filtered off. The filtrate is concentrated and cooled; crystals of borax, Na₂B₄O₇·10H₂O, separate.',
              'Carbon dioxide is passed through the mother liquor, converting the sodium metaborate into more borax: 4NaBO₂ + CO₂ → Na₂B₄O₇ + Na₂CO₃.',
              'The borax that crystallises is collected; the Na₂CO₃ formed can be reused for the next batch.'
            ],
            res: 'Colemanite + Na₂CO₃ gives borax (with NaBO₂, recovered as more borax by CO₂).'
          }
        ],
        ex: [
          ['Why is an aqueous solution of borax alkaline? Write the equation.', 'Borax is the salt of a weak acid (boric acid) and a strong base (NaOH). In water it is hydrolysed: Na₂B₄O₇ + 7H₂O → 4H₃BO₃ + 2NaOH. The NaOH is strongly ionised while H₃BO₃ is a very weak acid, so the solution is alkaline.'],
          ['Describe the borax bead test.', 'A loop of platinum wire is heated and dipped in borax, then heated again: borax loses water, swells and fuses to a clear glassy bead (Na₂B₄O₇ → 2NaBO₂ + B₂O₃).<br>The hot bead is touched to a trace of the salt and heated in the oxidising flame. The B₂O₃ combines with the metal oxide to give a coloured metaborate, e.g. CoO + B₂O₃ → Co(BO₂)₂ (blue). The colour identifies the metal ion.'],
          ['Calculate the mass of boric acid obtained from 38.12 g of borax decahydrate (Na₂B₄O₇·10H₂O, M = 381.2 g mol⁻¹; H₃BO₃, M = 61.8 g mol⁻¹), assuming complete conversion.', 'Moles of borax = 38.12 / 381.2 = 0.1000 mol.<br>Na₂B₄O₇ + H₂SO₄ + 5H₂O → Na₂SO₄ + 4H₃BO₃, so 1 mol borax gives 4 mol boric acid.<br>Boric acid = 0.4000 mol × 61.8 g mol⁻¹ = <b>24.72 g</b>.']
        ],
        rules: [['Borax + acid → boric acid; borax + heat → bead; borax + NH₄Cl → BN.', 'These three, plus hydrolysis, are the “properties” half of every borax answer.'], ['The bead is NaBO₂ + B₂O₃.', 'It is the B₂O₃ that reacts with the metal oxide to give the coloured metaborate.']],
        hooks: [['“Bead, base, boric, BN”', 'Four properties: bead on heating, basic solution, boric acid with acids, BN with NH₄Cl.'], ['Ten waters, eight in the crystal', 'Na₂B₄O₇·10H₂O = Na₂[B₄O₅(OH)₄]·8H₂O: two of the ten “waters” are really the four OH groups.']],
        mist: ['Writing borax solution as acidic or neutral. It is basic.', 'Balancing the sulphuric acid reaction with 2Na₂SO₄. Borax has two Na, so only one Na₂SO₄ forms.', 'Forgetting that 1 mol borax gives 4 mol boric acid in stoichiometry problems.'],
        board: 'Borax is a reliable 3 or 5-mark question: preparation from colemanite, action of heat, hydrolysis and uses. “Aqueous borax solution is ...” (basic) is a frequent one-marker, and the borax bead test is asked as a 2-mark.',
        ask: ['1 mark: aqueous borax solution is (basic)', '2 marks: list the uses of borax', '3 marks: what happens when borax is heated, and with HCl?', '5 marks: preparation and properties of borax'],
        lab: 'rxbal'
      },
      {
        id: 'boric', icon: '💧', name: 'Boric acid, H₃BO₃ or B(OH)₃', sec: '2.2.5',
        idea: '<p><b>Preparation.</b> Boric acid is obtained from borax and colemanite. Acidifying a hot concentrated solution of borax with sulphuric (or hydrochloric) acid gives boric acid, which crystallises on cooling because it is only sparingly soluble in cold water. Colemanite is treated with sulphur dioxide and water.</p><p><b>Properties.</b> Colourless, transparent, soft flaky crystals, soapy to touch.</p><ul><li><b>Acid nature.</b> Boric acid is a <b>very weak monobasic acid</b>. It is not a proton donor: the electron-deficient boron <b>accepts a hydroxide ion</b> from water, releasing a proton: B(OH)₃ + 2H₂O ⇌ [B(OH)₄]⁻ + H₃O⁺. It is therefore a <b>Lewis acid</b>. It is too weak to titrate sharply with NaOH alone; adding glycerol or mannitol forms a stable complex with [B(OH)₄]⁻ and lets boric acid be titrated as a stronger monobasic acid.</li><li><b>With NaOH.</b> In a 1:1 ratio it forms sodium metaborate; with NaOH and boric acid in the ratio 2:4 it forms sodium tetraborate (borax).</li><li><b>Action of heat.</b> At about 373 K it loses water to give <b>metaboric acid</b>, HBO₂; at about 413 K <b>tetraboric acid</b>, H₂B₄O₇; at red heat <b>boric anhydride</b>, B₂O₃, a glassy mass.</li><li><b>With ammonia.</b> Fusing boric acid with urea in an atmosphere of ammonia at 800 to 1200 K gives boron nitride.</li><li><b>With ethanol: the test for borate.</b> Boric acid (or any borate) heated with ethanol and concentrated H₂SO₄ forms <b>triethyl borate</b>, whose vapour burns with a <b>green-edged flame</b>. Trialkyl borates react with sodium hydride in tetrahydrofuran to give Na[BH(OR)₃], a powerful reducing agent.</li><li><b>BF₃ and borax.</b> With CaF₂ and concentrated H₂SO₄ it gives boron trifluoride; heated with soda ash it gives borax.</li></ul><p><b>Structure.</b> Boric acid has a <b>two-dimensional layer structure</b>. Each boron is sp² and forms a planar BO₃ unit; the B(OH)₃ molecules in a layer are joined by O–H···O hydrogen bonds, and the layers are held together by weak forces, which is why the crystals are soft and flaky.</p><p><b>Uses.</b> Pottery glazes, enamels and pigments; antiseptic and eye lotion (boric lotion); food preservative.</p>',
        fig: FIG_BORIC, cap: 'Part of one layer of boric acid. Each planar B(OH)₃ molecule is hydrogen bonded to three neighbours; every O–H gives one hydrogen bond and every O accepts one.',
        f: [
          ['Nature', 'very weak monobasic Lewis acid; accepts OH⁻ rather than giving H⁺'],
          ['Ionisation', 'B(OH)₃ + 2H₂O ⇌ [B(OH)₄]⁻ + H₃O⁺'],
          ['Heating sequence', '373 K: HBO₂ (metaboric); 413 K: H₂B₄O₇ (tetraboric); red heat: B₂O₃'],
          ['Test for borate', 'heat with C₂H₅OH and conc. H₂SO₄: triethyl borate burns with a green-edged flame'],
          ['Structure', 'planar BO₃ units (B sp²) in layers joined by hydrogen bonds'],
          ['Titration with NaOH', 'needs glycerol or mannitol, which makes boric acid behave as a stronger acid'],
          ['Uses', 'glazes, enamels, antiseptic, eye lotion, food preservative']
        ],
        rx: [
          ['Na₂B₄O₇ + H₂SO₄ + 5H₂O → Na₂SO₄ + 4H₃BO₃', 'from borax'],
          ['Ca₂B₆O₁₁ + 4SO₂ + 11H₂O → 2Ca(HSO₃)₂ + 6H₃BO₃', 'from colemanite with SO₂ and water'],
          ['NaOH + H₃BO₃ → NaBO₂ + 2H₂O', '1:1 ratio: sodium metaborate'],
          ['2NaOH + 4H₃BO₃ → Na₂B₄O₇ + 7H₂O', '2:4 ratio: sodium tetraborate (borax)'],
          ['H₃BO₃ → HBO₂ + H₂O', 'about 373 K: metaboric acid'],
          ['4HBO₂ → H₂B₄O₇ + H₂O', 'about 413 K: tetraboric acid'],
          ['H₂B₄O₇ → 2B₂O₃ + H₂O', 'red heat: boric anhydride, a glassy mass'],
          ['B(OH)₃ + NH₃ → BN + 3H₂O', 'fused with urea in an ammonia atmosphere, 800 to 1200 K'],
          ['H₃BO₃ + 3C₂H₅OH → B(OC₂H₅)₃ + 3H₂O', 'conc. H₂SO₄; triethyl borate burns with a green-edged flame'],
          ['3CaF₂ + 3H₂SO₄ + 2B(OH)₃ → 3CaSO₄ + 2BF₃ + 6H₂O', 'preparation of boron trifluoride'],
          ['Na₂CO₃ + 4H₃BO₃ → Na₂B₄O₇ + CO₂ + 6H₂O', 'heating with soda ash gives borax']
        ],
        der: [
          {
            kind: 'Preparation', h: 'Preparation of boric acid from borax',
            steps: [
              'Borax is dissolved in the minimum amount of hot water to give a hot, concentrated solution.',
              'Concentrated sulphuric acid (or hydrochloric acid) is added until the solution is acidic.',
              'The acid converts borax into boric acid: Na₂B₄O₇ + H₂SO₄ + 5H₂O → Na₂SO₄ + 4H₃BO₃.',
              'On cooling, boric acid, which is only sparingly soluble in cold water, separates as white flaky crystals. Na₂SO₄ stays in solution.',
              'The crystals are filtered, washed with a little cold water and dried.'
            ],
            res: 'Na₂B₄O₇ + H₂SO₄ + 5H₂O → Na₂SO₄ + 4H₃BO₃; boric acid crystallises on cooling.'
          }
        ],
        ex: [
          ['Boric acid has three OH groups but is monobasic. Explain.', 'Boron in B(OH)₃ has only six electrons and an empty p orbital. It does not release the H of its OH groups; instead it accepts one OH⁻ from a water molecule, freeing one proton: B(OH)₃ + 2H₂O ⇌ [B(OH)₄]⁻ + H₃O⁺. Only one H⁺ is produced per molecule, so the acid is monobasic, and it acts as a Lewis acid.'],
          ['How will you identify a borate radical? (book-back)', 'Heat the salt (or boric acid) with ethyl alcohol and concentrated sulphuric acid in a china dish and ignite the vapour. Triethyl borate is formed: H₃BO₃ + 3C₂H₅OH → B(OC₂H₅)₃ + 3H₂O. Its vapour burns with a green-edged flame, which confirms borate.'],
          ['How is boric acid converted into boron nitride? (book-back)', 'Boric acid is fused with urea in an atmosphere of ammonia at 800 to 1200 K: B(OH)₃ + NH₃ → BN + 3H₂O.'],
          ['What happens when H₂B₄O₇ is heated strongly (red heat)?', 'Tetraboric acid loses water to give boric anhydride, a glassy mass: H₂B₄O₇ → 2B₂O₃ + H₂O.']
        ],
        rules: [['Monobasic, weak, Lewis: three words for boric acid.', 'It is not tribasic in spite of three OH groups.'], ['Heat strips water in three steps.', 'H₃BO₃ → HBO₂ at 373 K; HBO₂ → H₂B₄O₇ at 413 K; H₂B₄O₇ → B₂O₃ at red heat.']],
        hooks: [['“Meta at 100, tetra at 140, anhydride when red”', '373 K ≈ 100 °C, 413 K = 140 °C, then red heat.'], ['Green-edged flame = borate', 'The ethyl borate test.']],
        mist: ['Calling boric acid tribasic or a strong acid (a PTA one-marker trap).', 'Writing B(OH)₃ → B³⁺ + 3OH⁻ or B(OH)₃ → 3H⁺ + BO₃³⁻. Boric acid accepts OH⁻; it releases one H⁺ via water.', 'Mixing up the heating products: metaboric acid (HBO₂) comes first, at 373 K, not boric anhydride.'],
        board: 'A steady 3 and 5-mark topic: preparation, action of heat, acid nature and the structure. The PTA and book-back one-markers ask why boric acid is an acid and what forms on heating at 373 K. “Identify the borate radical” is a regular 2-mark.',
        ask: ['1 mark: boric acid is an acid because it ...', '1 mark: product of heating boric acid at 373 K', '2 marks: test for borate radical', '3 marks: action of heat on boric acid', '5 marks: preparation, properties and structure of boric acid'],
        lab: 'heatorder'
      },
      {
        id: 'diborane', icon: '🍌', name: 'Diborane, B₂H₆, and its banana bonds', sec: '2.2.6',
        idea: '<p><b>Boranes</b> are the hydrides of boron (B₂H₆, B₄H₁₀, B₅H₉, B₁₀H₁₄ and so on); “B₃H₆” is not a borane. They are colourless, diamagnetic and of low thermal stability. <b>Diborane</b> is a gas at room temperature with a sweet smell; it is extremely toxic and very reactive.</p><p><b>Preparation.</b> (i) Industrially, a metal hydride reacts with boron trifluoride (with NaH at about 450 K). (ii) On a small scale, iodine reacts with sodium borohydride in diglyme. (iii) Lithium aluminium hydride reduces BF₃ in ether. (iv) Magnesium boride with HCl gives a mixture of volatile boranes, including tetraborane, which is converted to diborane.</p><p><b>Properties.</b></p><ul><li><b>Heat.</b> At higher temperatures it forms higher boranes and liberates hydrogen.</li><li><b>Water and alkali.</b> It is hydrolysed by water to boric acid and by alkali to metaborate, with hydrogen in both cases.</li><li><b>Air.</b> Pure diborane does not react with air or oxygen at room temperature, but impure samples catch fire, forming B₂O₃ with a very large release of heat (the book quotes ΔH ≈ −2165 kJ mol⁻¹).</li><li><b>Methanol</b> gives trimethyl borate.</li><li><b>Hydroboration.</b> In ether at room temperature, diborane adds to alkenes and alkynes to give organoboranes. Oxidising them with alkaline H₂O₂ gives alcohols with <b>anti-Markovnikov</b> orientation, so hydroboration is widely used in organic synthesis.</li><li><b>Ionic hydrides</b> (LiH, NaH) give borohydrides such as LiBH₄, powerful reducing agents.</li><li><b>Ammonia.</b> Excess ammonia at low temperature gives diborane diammoniate, [BH₂(NH₃)₂]⁺[BH₄]⁻; heating this in a closed vessel gives <b>borazine (borazole)</b>, B₃N₃H₆, “inorganic benzene”.</li></ul><p><b>Structure.</b> Diborane has only <b>12 valence electrons</b> (3 from each B, 1 from each H), not enough for eight ordinary two-electron B–H bonds (16 electrons needed). Two BH₂ units are joined by two <b>bridging hydrogen</b> atoms. The <b>four terminal B–H bonds</b> are normal two-centre two-electron (2c-2e) bonds, 1.19 Å long; they use 8 electrons. The <b>two bridging B–H–B bonds</b> are <b>three-centre two-electron (3c-2e)</b> bonds, each spreading one electron pair over B, H and B; they use the remaining 4 electrons and are longer (1.33 Å). Each boron is <b>sp³</b> hybridised; it uses two hybrid orbitals for the terminal H and two for the bridges. The bridge bonds are bent like a banana, so they are called <b>banana bonds</b> (tau bonds). The two B atoms and four terminal H atoms lie in one plane, and the two bridging H atoms lie above and below this plane.</p><p><b>Uses.</b> High-energy fuel for propellants; reducing agent in organic chemistry; fuel in welding torches.</p>',
        fig: FIG_B2H6, cap: 'Structure of diborane: four terminal 2c-2e B–H bonds (1.19 Å) and two 3c-2e B–H–B banana bonds (1.33 Å). Terminal H–B–H is about 122° and the bridging H–B–H about 97°; the B···B distance is 1.77 Å.',
        f: [
          ['Valence electrons in B₂H₆', '2 × 3 + 6 × 1 = 12'],
          ['Terminal bonds', 'four 2c-2e B–H bonds, 1.19 Å, using 8 electrons'],
          ['Bridging bonds', 'two 3c-2e B–H–B (banana) bonds, 1.33 Å, using 4 electrons'],
          ['Hybridisation', 'each B is sp³ (two hybrids to terminal H, two to the bridges)'],
          ['Angles and distance', 'terminal H–B–H ≈ 122°, bridging H–B–H ≈ 97°, B···B 1.77 Å'],
          ['Electrons in banana bonds', 'four (two per bridge)'],
          ['Hydroboration', 'addition of B–H across C=C in ether; then H₂O₂/OH⁻ gives anti-Markovnikov alcohols'],
          ['Uses', 'propellant fuel, reducing agent, welding torches']
        ],
        rx: [
          ['2BF₃ + 6NaH → B₂H₆ + 6NaF', 'industrial, about 450 K'],
          ['2NaBH₄ + I₂ → B₂H₆ + 2NaI + H₂', 'small scale, in diglyme'],
          ['4BF₃ + 3LiAlH₄ → 2B₂H₆ + 3LiF + 3AlF₃', 'in dry ether'],
          ['2Mg₃B₂ + 12HCl → 6MgCl₂ + B₄H₁₀ + H₂', 'magnesium boride gives a mixture of volatile boranes'],
          ['B₄H₁₀ + H₂ → 2B₂H₆', 'tetraborane converted to diborane'],
          ['2B₂H₆ → B₄H₁₀ + H₂', 'heating (about 373 K and above): higher boranes and hydrogen'],
          ['B₂H₆ + 6H₂O → 2H₃BO₃ + 6H₂', 'hydrolysis by water'],
          ['B₂H₆ + 2NaOH + 2H₂O → 2NaBO₂ + 6H₂', 'alkali: sodium metaborate'],
          ['B₂H₆ + 3O₂ → B₂O₃ + 3H₂O', 'impure diborane burns; very exothermic'],
          ['B₂H₆ + 6CH₃OH → 2B(OCH₃)₃ + 6H₂', 'trimethyl borate'],
          ['B₂H₆ + 6RCH=CHR → 2B(RCH–CH₂R)₃', 'hydroboration, ether, room temperature'],
          ['2LiH + B₂H₆ → 2LiBH₄', 'ether: lithium borohydride, a reducing agent'],
          ['B₂H₆ + 2NH₃ → [BH₂(NH₃)₂]⁺[BH₄]⁻', 'excess NH₃ at low temperature (about 153 K): diborane diammoniate'],
          ['3B₂H₆ + 6NH₃ → 2B₃N₃H₆ + 12H₂', 'heated in a closed vessel: borazine (inorganic benzene)']
        ],
        der: [
          {
            h: 'Explain the structure of diborane (the 5-mark answer)', fig: FIG_B2H6,
            steps: [
              'Count the electrons: each B gives 3 and each H gives 1, so B₂H₆ has 12 valence electrons. Eight normal B–H bonds would need 16, so diborane is electron deficient.',
              'Two BH₂ units are linked by two bridging hydrogen atoms; there are eight B–H bonds in all: four terminal and four bridging (two bridges, each B–H–B).',
              'Each boron is sp³ hybridised. Two sp³ hybrids of each B overlap with the 1s orbitals of two terminal H atoms: four normal 2c-2e B–H bonds, 1.19 Å, using 8 electrons.',
              'The remaining two sp³ hybrids of each B (one of them empty) overlap with the 1s orbital of a bridging H. One electron pair is spread over the three atoms B–H–B: a three-centre two-electron (3c-2e) bond. Two such bridges use the last 4 electrons; the bridging B–H distance is longer, 1.33 Å.',
              'The bridges are bent outwards like bananas, so they are called banana bonds. The two B atoms and four terminal H atoms lie in one plane; the two bridging H atoms lie above and below it. Terminal H–B–H ≈ 122°, bridging H–B–H ≈ 97°.'
            ],
            res: 'B₂H₆: 4 terminal 2c-2e bonds + 2 bridging 3c-2e banana bonds; B sp³; 12 electrons, 4 of them in the banana bonds.'
          }
        ],
        ex: [
          ['How many electrons are present in the banana bonds of diborane, and how many in all its bonds?', 'All bonds: 12 valence electrons. Terminal bonds: 4 × 2 = 8. Banana bonds: 2 bridges × 2 electrons = <b>4 electrons</b>.'],
          ['Complete: (a) B₂H₆ + NaOH + H₂O → (b) B₂H₆ + CH₃OH → (book-back)', '(a) B₂H₆ + 2NaOH + 2H₂O → 2NaBO₂ + 6H₂ (sodium metaborate).<br>(b) B₂H₆ + 6CH₃OH → 2B(OCH₃)₃ + 6H₂ (trimethyl borate).'],
          ['A is a hydride of the second-period alkali metal, B is a boron hydride, and A and B combine to give C, a reducing agent. Identify A, B and C.', 'A = LiH (lithium is the second-period alkali metal). B = B₂H₆. C = LiBH₄ (lithium borohydride): 2LiH + B₂H₆ → 2LiBH₄, a reducing agent used in organic chemistry.'],
          ['What volume of hydrogen at STP is formed when 2.76 g of diborane is completely hydrolysed? (B₂H₆ = 27.6 g mol⁻¹)', 'Moles of B₂H₆ = 2.76 / 27.6 = 0.100 mol.<br>B₂H₆ + 6H₂O → 2H₃BO₃ + 6H₂, so H₂ = 0.600 mol.<br>Volume = 0.600 × 22.4 = <b>13.44 L</b> at STP.']
        ],
        rules: [['12 electrons: 8 terminal + 4 bridge.', 'Any question on the number of electrons in banana bonds answers 4.'], ['Diborane + anything with OH gives a borate and H₂.', 'Water gives H₃BO₃, NaOH gives NaBO₂, methanol gives B(OCH₃)₃; each time 6H₂ per B₂H₆.']],
        hooks: [['“Two bananas hold two boxes”', 'Two banana bonds hold the two BH₂ units together.'], ['Borazine = inorganic benzene', '3B₂H₆ + 6NH₃ → 2B₃N₃H₆ + 12H₂.']],
        mist: ['Drawing the bridging hydrogens in the same plane as the terminal ones. The bridging H atoms are above and below the plane of the B atoms and terminal H atoms.', 'Saying each B is sp² because it is “BH₃-like”. In diborane each B is sp³.', 'Writing six banana bonds or four bridging hydrogens. There are two bridging H and two 3c-2e bonds.', 'Saying pure diborane bursts into flame in air at room temperature. The book says pure diborane does not react with air; impure samples do.'],
        board: 'The single most asked structure of the unit. “Describe the structure of diborane” comes as a 3-mark and as part of a 5-mark question; the banana-bond electron count and B₃H₆ (not a borane) come as one-markers; hydroboration and diborane with methanol or NaOH are 2-mark “complete the reaction” items.',
        ask: ['1 mark: electrons in the banana bonds of diborane (four)', '1 mark: which is not a borane', '2 marks: write a short note on hydroboration', '3 marks: describe the structure of diborane', '5 marks: preparation, properties and structure of diborane'],
        lab: 'rxbal'
      },
      {
        id: 'halides', icon: '🧪', name: 'Boron trifluoride and aluminium chloride: electron-deficient Lewis acids', sec: '2.2.7 and 2.2.8',
        idea: '<p><b>Boron trifluoride, BF₃.</b></p><ul><li><b>Preparation.</b> (i) Calcium fluoride (fluorspar) heated with boron trioxide and concentrated sulphuric acid. (ii) Boron trioxide, carbon and fluorine. (iii) Pure BF₃ in the laboratory by heating benzene diazonium tetrafluoroborate.</li><li><b>Structure.</b> A colourless gas. The molecule is <b>trigonal planar</b> (F–B–F 120°), with boron sp² hybridised and one <b>empty 2p orbital</b> at right angles to the plane. Boron has only six electrons round it, so BF₃ is <b>electron deficient</b>.</li><li><b>Lewis acid.</b> It accepts a lone pair to form coordinate bonds: with ammonia it gives the adduct F₃B←NH₃, with water F₃B←OH₂, with fluoride ion [BF₄]⁻ (boron becomes sp³, tetrahedral). (A lone pair on F also donates back into the empty 2p orbital of B, pπ–pπ back bonding, which is why BF₃ is a weaker Lewis acid than BCl₃ and BBr₃.)</li><li><b>Hydrolysis.</b> Water hydrolyses BF₃ to boric acid; the HF formed combines with more BF₃ (or with the boric acid) to give <b>fluoroboric acid</b>, H⁺[BF₄]⁻.</li><li><b>Uses.</b> To prepare HBF₄, a catalyst in organic chemistry; as a fluorinating reagent; as a Lewis acid catalyst (for example in Friedel–Crafts and polymerisation reactions).</li></ul><p><b>Aluminium chloride, AlCl₃.</b></p><ul><li><b>Preparation.</b> Aluminium metal or aluminium hydroxide with hydrochloric acid gives a solution; evaporation gives the <b>hydrated</b> salt, AlCl₃·6H₂O. The <b>anhydrous</b> chloride is made by heating alumina and coke in a stream of chlorine (<b>McAfee process</b>) or, on a large scale, by chlorinating aluminium at about 1000 K.</li><li><b>Properties.</b> Anhydrous AlCl₃ is a colourless, hygroscopic solid that fumes in moist air (HCl is given off). Its aqueous solution is acidic because of hydrolysis. With ammonium hydroxide it gives a white precipitate of Al(OH)₃; with <b>excess</b> NaOH the precipitate dissolves as sodium aluminate.</li><li><b>Lewis acid.</b> Aluminium in AlCl₃ has only six electrons, so AlCl₃ accepts electron pairs: it forms addition compounds with ammonia (AlCl₃·6NH₃), phosphine and carbonyl chloride, and takes Cl⁻ to form [AlCl₄]⁻. This is how it acts as the catalyst in <b>Friedel–Crafts</b> reactions.</li><li><b>Dimer.</b> In the vapour (at moderate temperatures) and in non-polar solvents it exists as <b>Al₂Cl₆</b>: each Al completes its octet by accepting a lone pair from a chlorine of the other AlCl₃ unit, so each Al is surrounded tetrahedrally by four Cl (sp³). At high temperatures the dimer splits into planar AlCl₃ molecules. (Unlike the B–H–B bridges of diborane, the Al–Cl–Al bridges are ordinary electron-pair bonds, one covalent and one coordinate.)</li><li><b>Uses.</b> Anhydrous AlCl₃ as a catalyst in Friedel–Crafts reactions; in cracking mineral oils to petrol; as a catalyst in making dyes, drugs and perfumes.</li></ul>',
        fig: FIG_BF3, cap: 'Left: BF₃ is trigonal planar with an empty 2p orbital on boron, so it accepts a lone pair. Right: aluminium chloride dimer, Al₂Cl₆: each bridging Cl uses a lone pair to complete the octet of the second Al.',
        f: [
          ['BF₃ shape', 'trigonal planar, B sp², F–B–F 120°'],
          ['Electron deficient', 'six electrons round B or Al in MX₃: acceptor of a lone pair (Lewis acid)'],
          ['Adducts', 'F₃B←NH₃, F₃B←OH₂, [BF₄]⁻ (tetrahedral, B sp³)'],
          ['Lewis acidity of boron halides', 'BF₃ &lt; BCl₃ &lt; BBr₃: back bonding is strongest in BF₃'],
          ['Fluoroboric acid', 'HBF₄ = H⁺ and [BF₄]⁻, formed when BF₃ is hydrolysed'],
          ['Anhydrous AlCl₃', 'McAfee process: Al₂O₃ + C + Cl₂; fumes in moist air'],
          ['Al₂Cl₆', 'dimer with two Cl bridges; each Al tetrahedral (sp³)'],
          ['Uses of AlCl₃', 'Friedel–Crafts catalyst, cracking of mineral oils, dyes, drugs and perfumes']
        ],
        rx: [
          ['B₂O₃ + 3CaF₂ + 3H₂SO₄ → 2BF₃ + 3CaSO₄ + 3H₂O', 'fluorspar, boron trioxide and conc. H₂SO₄, heat'],
          ['B₂O₃ + 3C + 3F₂ → 2BF₃ + 3CO', 'boron trioxide, carbon and fluorine'],
          ['C₆H₅N₂⁺BF₄⁻ → C₆H₅F + BF₃ + N₂', 'heating benzene diazonium tetrafluoroborate: pure BF₃'],
          ['BF₃ + NH₃ → F₃B←NH₃', 'Lewis acid–base adduct'],
          ['BF₃ + 3H₂O → H₃BO₃ + 3HF', 'hydrolysis'],
          ['H₃BO₃ + 4HF → H⁺[BF₄]⁻ + 3H₂O', 'the HF converts boric acid to fluoroboric acid (overall: 4BF₃ + 3H₂O → H₃BO₃ + 3HBF₄)'],
          ['2Al + 6HCl → 2AlCl₃ + 3H₂', 'gives hydrated AlCl₃·6H₂O on evaporation'],
          ['Al(OH)₃ + 3HCl → AlCl₃ + 3H₂O', 'from aluminium hydroxide'],
          ['Al₂O₃ + 3C + 3Cl₂ → 2AlCl₃ + 3CO', 'McAfee process: alumina and coke heated in chlorine'],
          ['2Al + 3Cl₂ → 2AlCl₃', 'chlorination of aluminium at about 1000 K'],
          ['AlCl₃ + 3H₂O → Al(OH)₃ + 3HCl', 'hydrolysis: solution acidic, fumes of HCl in moist air'],
          ['AlCl₃ + 3NH₄OH → Al(OH)₃ + 3NH₄Cl', 'white gelatinous precipitate'],
          ['AlCl₃ + 4NaOH → NaAlO₂ + 3NaCl + 2H₂O', 'excess NaOH: sodium aluminate'],
          ['C₆H₆ + CH₃Cl → C₆H₅CH₃ + HCl', 'Friedel–Crafts alkylation, anhydrous AlCl₃ catalyst']
        ],
        ex: [
          ['Show that aluminium chloride is a Lewis acid (book-back).', 'In AlCl₃ aluminium has only six electrons in its valence shell, so it can accept an electron pair.<br>(i) With ammonia it forms an adduct by accepting the lone pair of nitrogen: AlCl₃ + NH₃ → Cl₃Al←NH₃ (with excess, AlCl₃·6NH₃).<br>(ii) With chloride ion it forms [AlCl₄]⁻: AlCl₃ + Cl⁻ → [AlCl₄]⁻. In the Friedel–Crafts reaction it takes Cl⁻ from CH₃Cl, giving CH₃⁺ that attacks benzene.<br>An electron-pair acceptor is a Lewis acid.'],
          ['What is formed when BF₃ is hydrolysed? Which ions are present in the acid formed?', 'BF₃ + 3H₂O → H₃BO₃ + 3HF; the HF then reacts: H₃BO₃ + 4HF → H⁺[BF₄]⁻ + 3H₂O. The product is fluoroboric acid, which contains <b>H⁺ and [BF₄]⁻</b> ions.'],
          ['Why does anhydrous AlCl₃ fume in moist air?', 'It is hydrolysed by the water vapour in air: AlCl₃ + 3H₂O → Al(OH)₃ + 3HCl. The HCl gas forms fumes with moisture.']
        ],
        rules: [['MX₃ of group 13 = six electrons = Lewis acid.', 'BF₃ fills its octet by forming adducts; AlCl₃ by dimerising or forming [AlCl₄]⁻.'], ['Hydrated AlCl₃ is no use for Friedel–Crafts.', 'Only the anhydrous chloride is a Lewis acid catalyst; water destroys it.']],
        hooks: [['“BF₃ is short of two”', 'Six electrons round B: two short of an octet, so it grabs a lone pair.'], ['McAfee: alumina + coke + chlorine', 'Al₂O₃ + 3C + 3Cl₂ → 2AlCl₃ + 3CO.']],
        mist: ['Drawing BF₃ as pyramidal like NH₃. B has no lone pair: BF₃ is trigonal planar.', 'Saying the Al–Cl–Al bridges of Al₂Cl₆ are 3c-2e bonds like diborane. They are normal two-electron bonds (one of them coordinate).', 'Writing the McAfee product as CO₂ without balancing. With 3C, the balanced product is 3CO.'],
        board: '“Show that AlCl₃ is a Lewis acid” is a book-back 2 or 3-mark question; the ions in fluoroboric acid and BF₃ + H₂O are one-markers and “complete the reaction” items. Preparation of anhydrous AlCl₃ by the McAfee process is a 2-mark.',
        ask: ['1 mark: fluoroboric acid contains which ions', '2 marks: show that AlCl₃ is a Lewis acid', '2 marks: complete BF₃ + H₂O →', '3 marks: preparation and properties of aluminium chloride'],
        lab: 'cmpdsort'
      },
      {
        id: 'alums', icon: '💎', name: 'Alums: potash alum', sec: '2.2.9',
        idea: '<p>An <b>alum</b> is a <b>double salt</b>. The name was first used for potassium aluminium sulphate only; it now covers all double salts of the general formula <b>M′₂SO₄·M″₂(SO₄)₃·24H₂O</b>, where M′ is a univalent ion (Na⁺, K⁺, NH₄⁺, and so on) and M″ is a trivalent ion (Al³⁺, Cr³⁺, Fe³⁺). Examples: potash alum K₂SO₄·Al₂(SO₄)₃·24H₂O, sodium alum Na₂SO₄·Al₂(SO₄)₃·24H₂O, ammonium alum (NH₄)₂SO₄·Al₂(SO₄)₃·24H₂O, chrome alum K₂SO₄·Cr₂(SO₄)₃·24H₂O. Alums are generally more soluble in hot water than in cold, and in solution they show the properties of <b>all their constituent ions</b> (a double salt, unlike a complex salt, dissociates completely).</p><p><b>Preparation of potash alum.</b> The natural mineral <b>alum stone (alunite)</b>, K₂SO₄·Al₂(SO₄)₃·4Al(OH)₃, is treated with excess sulphuric acid, which converts the aluminium hydroxide into aluminium sulphate. A calculated quantity of potassium sulphate is added, the solution is crystallised, and the alum is purified by recrystallisation.</p><p><b>Properties of potash alum.</b></p><ul><li>A white crystalline solid, soluble in water and insoluble in alcohol.</li><li>Its aqueous solution is <b>acidic</b> because the aluminium sulphate in it is hydrolysed.</li><li><b>Action of heat.</b> It melts at 365 K. At about 475 K it loses its water of crystallisation and <b>swells up</b>; the swollen anhydrous mass is called <b>burnt alum</b>. At red heat it decomposes into potassium sulphate, alumina and sulphur trioxide.</li><li>With ammonium hydroxide it gives a white precipitate of aluminium hydroxide.</li></ul><p><b>Uses.</b> Purification of water (Al³⁺ coagulates the suspended, negatively charged clay particles, see Unit 10); water-proofing of textiles; dyeing (as a mordant), paper and leather tanning industries; as a <b>styptic</b> agent to stop bleeding from small cuts (it coagulates blood).</p>',
        f: [
          ['Alum', 'double salt M′₂SO₄·M″₂(SO₄)₃·24H₂O (M′ univalent, M″ trivalent)'],
          ['Potash alum', 'K₂SO₄·Al₂(SO₄)₃·24H₂O (also written KAl(SO₄)₂·12H₂O), M = 948 g mol⁻¹'],
          ['Other alums', 'sodium alum, ammonium alum, chrome alum K₂SO₄·Cr₂(SO₄)₃·24H₂O'],
          ['Source', 'alum stone (alunite) K₂SO₄·Al₂(SO₄)₃·4Al(OH)₃'],
          ['Burnt alum', 'anhydrous potash alum, formed at about 475 K as the crystals swell'],
          ['Solution', 'acidic: hydrolysis of Al³⁺'],
          ['Uses', 'water purification, waterproofing textiles, mordant in dyeing, paper, leather tanning, styptic']
        ],
        rx: [
          ['K₂SO₄·Al₂(SO₄)₃·4Al(OH)₃ + 6H₂SO₄ → K₂SO₄ + 3Al₂(SO₄)₃ + 12H₂O', 'alum stone with excess sulphuric acid'],
          ['K₂SO₄ + Al₂(SO₄)₃ + 24H₂O → K₂SO₄·Al₂(SO₄)₃·24H₂O', 'calculated K₂SO₄ added; crystallisation'],
          ['K₂SO₄·Al₂(SO₄)₃·24H₂O → K₂SO₄·Al₂(SO₄)₃ + 24H₂O', 'about 475 K: burnt alum (the crystals swell)'],
          ['K₂SO₄·Al₂(SO₄)₃ → K₂SO₄ + Al₂O₃ + 3SO₃', 'red heat'],
          ['K₂SO₄·Al₂(SO₄)₃·24H₂O + 6NH₄OH → K₂SO₄ + 3(NH₄)₂SO₄ + 2Al(OH)₃ + 24H₂O', 'white precipitate of Al(OH)₃']
        ],
        der: [
          {
            kind: 'Process', h: 'Preparation of potash alum from alum stone',
            steps: [
              'Alum stone (alunite), K₂SO₄·Al₂(SO₄)₃·4Al(OH)₃, is powdered and treated with excess sulphuric acid.',
              'The aluminium hydroxide is converted into aluminium sulphate: K₂SO₄·Al₂(SO₄)₃·4Al(OH)₃ + 6H₂SO₄ → K₂SO₄ + 3Al₂(SO₄)₃ + 12H₂O.',
              'The solution now has three Al₂(SO₄)₃ for each K₂SO₄. A calculated quantity of potassium sulphate is added so that K₂SO₄ and Al₂(SO₄)₃ are present in equal moles.',
              'The solution is concentrated and allowed to crystallise: K₂SO₄ + Al₂(SO₄)₃ + 24H₂O → K₂SO₄·Al₂(SO₄)₃·24H₂O.',
              'The crystals are purified by recrystallisation from hot water (alum is much more soluble hot than cold).'
            ],
            res: 'Alum stone + H₂SO₄, then K₂SO₄, then crystallisation gives potash alum K₂SO₄·Al₂(SO₄)₃·24H₂O.'
          }
        ],
        ex: [
          ['A is a double salt containing the alkali metal of the fourth period. On heating to about 500 K it swells and gives B. Identify A and B (book-back type).', 'The fourth-period alkali metal is potassium. A = potash alum, K₂SO₄·Al₂(SO₄)₃·24H₂O. On heating at about 475 to 500 K it loses its 24 molecules of water and swells: B = burnt alum, K₂SO₄·Al₂(SO₄)₃.'],
          ['Calculate the percentage of water of crystallisation in potash alum (K = 39, Al = 27, S = 32, O = 16, H = 1).', 'M = 2(39) + 2(27) + 4(32 + 64) + 24(18) = 78 + 54 + 384 + 432 = 948 g mol⁻¹.<br>Water = 432 g. % water = 432 / 948 × 100 = <b>45.57 %</b>.'],
          ['Why is an aqueous solution of potash alum acidic?', 'Alum contains aluminium sulphate, which is hydrolysed in water: Al³⁺ + 3H₂O ⇌ Al(OH)₃ + 3H⁺. The H⁺ ions make the solution acidic.']
        ],
        rules: [['Alums: two sulphates, one univalent and one trivalent, with 24 waters.', 'Lithium does not form an alum (Li⁺ is too small).'], ['Double salt, not complex.', 'A solution of alum gives the tests for K⁺, Al³⁺ and SO₄²⁻.']],
        hooks: [['“Burn it and it puffs”', 'Burnt alum: the crystals swell as the 24 waters leave at about 475 K.'], ['1 + 1 + 24', 'One K₂SO₄, one Al₂(SO₄)₃, twenty-four H₂O.']],
        mist: ['Writing 3Al(OH)₃ in the reaction of alum with NH₄OH. The alum formula holds only two Al, so 2Al(OH)₃ forms.', 'Calling alum a complex salt. It is a double salt that dissociates completely in water.', 'Saying the solution of alum is neutral or basic. It is acidic (hydrolysis of Al³⁺).'],
        board: 'Preparation of potash alum with equations, its properties and uses make a steady 3 or 5-mark question. The assertion-reason one-marker “aqueous potash alum is acidic: aluminium sulphate is hydrolysed” is a known item, and the A and B identification (burnt alum) is a book-back question.',
        ask: ['1 mark: assertion-reason on the acidity of alum solution', '2 marks: what are alums? give two examples', '3 marks: how is potash alum prepared?', '5 marks: preparation, properties and uses of potash alum'],
        lab: 'b13calc'
      },
      {
        id: 'catenation', icon: '⛓️', name: 'Group 14: occurrence, physical properties and catenation', sec: '2.3, 2.3.1 to 2.3.3',
        idea: '<p>Group 14 (the <b>carbon family</b> or tetragens): carbon, silicon, germanium, tin and lead, outer configuration <b>ns² np²</b>. Carbon is a non-metal, Si and Ge are metalloids, Sn and Pb are metals. The common oxidation states are +4 and +2; +2 becomes more stable down the group (inert pair effect), and carbon shows −4 in its hydrides (CH₄).</p><p><b>Occurrence.</b> Carbon occurs native as graphite (and diamond) and combined in coal, crude oil and carbonate rocks such as calcite (CaCO₃) and magnesite (MgCO₃). Silicon, the second most abundant element in the earth’s crust, occurs as silica (sand, quartz) and in silicate minerals and clays.</p><p><b>Physical properties</b>: carbon sublimes; melting points fall down the group (Si 1687 K, Ge 1211 K, Sn 505 K, Pb 601 K); density rises from about 2.3 g cm⁻³ (Si) to about 11.3 g cm⁻³ (Pb).</p><p><b>Catenation</b> is the ability of an element to form chains of its own atoms. The TN book lists the conditions:</p><ol><li>the element must have a valency of at least two;</li><li>it must be able to bond with atoms of its own kind;</li><li>the bond between like atoms (E–E) must be about as strong as its bonds with other atoms;</li><li>the catenated compounds should be kinetically inert towards other molecules.</li></ol><p>Carbon meets all four. The C–C bond is strong (about 348 kJ mol⁻¹, close to C–H and C–O), and carbon forms long chains, branched chains and rings with itself and with H, O, N, S and the halogens, which is why there are millions of organic compounds. Down the group the E–E bond becomes weaker as the atoms grow (poorer overlap), so catenation falls sharply: <b>C ≫ Si &gt; Ge ≈ Sn &gt; Pb</b>. Silicon forms only short Si–Si chains (silanes), and because the Si–O bond is much stronger than the Si–Si bond, silicon prefers Si–O–Si chains (silicates, silicones). Lead shows practically no catenation.</p>',
        f: [
          ['Configuration', 'ns² np²; C [He]2s²2p², Si [Ne]3s²3p², Pb [Xe]4f¹⁴5d¹⁰6s²6p²'],
          ['Nature', 'C non-metal; Si, Ge metalloids; Sn, Pb metals'],
          ['Oxidation states', '+4 and +2 (+2 more stable for Pb); −4 for C in CH₄'],
          ['Catenation', 'ability of an element to form chains of its own atoms'],
          ['Order of catenation', 'C ≫ Si &gt; Ge ≈ Sn &gt; Pb (Pb: practically none)'],
          ['Why carbon is best', 'small size, strong C–C bond comparable with its bonds to other atoms, kinetically inert compounds'],
          ['Silicon prefers Si–O', 'Si–O bond is much stronger than Si–Si: silicates and silicones, not long silanes']
        ],
        ex: [
          ['Define catenation. Explain why carbon shows catenation to the maximum extent (book-back).', 'Catenation is the ability of an element to form chains of its own atoms.<br>Carbon satisfies all the conditions: its valency is four (at least two), it bonds readily to itself, the C–C bond (about 348 kJ mol⁻¹) is as strong as its bonds with H, O and N, and its compounds are kinetically inert. Its small size gives good orbital overlap. So carbon forms long straight chains, branched chains and rings.'],
          ['Why does silicon show much less catenation than carbon?', 'Silicon is larger, so Si–Si overlap is poorer and the Si–Si bond is much weaker than C–C. The Si–O bond is far stronger than Si–Si, so silicon compounds prefer Si–O–Si linkages; silanes with Si–Si chains are few, short and very reactive.'],
          ['What is the oxidation state of carbon in its hydrides such as CH₄?', 'H is +1, so in CH₄ carbon is <b>−4</b>.']
        ],
        rules: [['Catenation falls as the E–E bond weakens down the group.', 'Bond strength, not just valency, decides chain length.'], ['Silicon chemistry is Si–O chemistry.', 'Quartz, silicates, silicones and zeolites are all built on Si–O–Si links.']],
        hooks: [['“Carbon chains, silicon oxygen”', 'Carbon links to itself; silicon links through oxygen.'], ['Four conditions: two, self, equal, inert', 'Valency two or more, bonds to itself, E–E as strong as E–X, kinetically inert.']],
        mist: ['Saying lead shows catenation like carbon. Lead shows practically none (a book-back one-marker).', 'Giving the order as C > Si > Ge > Sn > Pb with Ge clearly above Sn. The book gives Ge ≈ Sn.', 'Thinking silicon forms no Si–Si bonds at all. It forms short silane chains; they are just few and reactive.'],
        board: '“Define catenation and describe the catenation property of carbon” is a book-back 2 or 3-mark question; “which element does not show catenation” is a one-marker.',
        ask: ['1 mark: the group 14 element that does not show catenation', '1 mark: oxidation state of carbon in its hydrides', '2 marks: what is catenation? give the conditions', '3 marks: why does carbon show maximum catenation?'],
        lab: 'trendsort'
      },
      {
        id: 'allotropes', icon: '💠', name: 'Allotropes of carbon: graphite, diamond, fullerenes, nanotubes and graphene', sec: '2.3.4',
        idea: '<p>Graphite and diamond are the most common allotropes of carbon; graphene, fullerenes and carbon nanotubes are newer ones.</p><p><b>Graphite</b> is the <b>thermodynamically most stable</b> form of carbon at normal temperature and pressure. It is soft and conducts electricity. It is made of flat two-dimensional sheets; each sheet is a <b>hexagonal net of sp² carbon atoms</b>, each bonded to three others by σ bonds, with a C–C distance of <b>1.41 Å</b> (close to 1.40 Å in benzene). The fourth electron of each carbon is in an unhybridised p orbital; these form π bonds that are <b>delocalised over the whole sheet</b>, so graphite conducts electricity along the layers. The sheets are held together by weak van der Waals forces and are <b>3.40 Å</b> apart, so they slide over one another: graphite is used as a <b>lubricant</b>, alone or as graphite oil (and as electrodes and pencil “lead”).</p><p><b>Diamond</b> is very hard, the hardest element known. Each carbon is <b>sp³</b> hybridised and forms σ bonds to four other carbons arranged <b>tetrahedrally</b>, C–C <b>1.54 Å</b>. These tetrahedra extend through the whole crystal, a giant three-dimensional network. All four valence electrons are used in bonding, so there are <b>no free electrons</b> and diamond does not conduct electricity. Uses: sharpening hard tools, cutting glass, making bores and rock drilling (and as a gem, from its high refractive index).</p><p><b>Fullerenes</b> are cage-like molecules such as C₃₂, C₅₀, C₆₀, C₇₀ and C₇₆. <b>C₆₀, buckminsterfullerene</b> (“buckyball”), looks like a soccer ball: it has <b>20 six-membered rings and 12 five-membered rings</b>. Each carbon is sp² hybridised, forming three σ bonds and sharing in a delocalised π system, which gives the molecule aromatic character. It has two kinds of C–C bond: <b>1.44 Å</b> (single, where a pentagon meets a hexagon) and <b>1.38 Å</b> (double, where two hexagons meet).</p><p><b>Carbon nanotubes</b> are graphite-like sheets rolled into tubes, capped at the ends by half-fullerene structures. Along the axis they are stronger than steel and conduct electricity. Uses: nanoscale electronics, catalysis, polymers and medicine.</p><p><b>Graphene</b> is a single planar sheet of sp² carbon atoms packed in a honeycomb lattice, in effect one layer of graphite.</p>',
        fig: FIG_GRAPH, cap: 'Graphite: each layer is a hexagonal net of sp² carbon (C–C 1.41 Å); the layers, 3.40 Å apart, are held by weak van der Waals forces.',
        figs: [{ svg: FIG_DIAM, cap: 'Diamond: every carbon is sp³ and bonded tetrahedrally to four others (C–C 1.54 Å, 109.5°), building a rigid three-dimensional network.' }],
        f: [
          ['Graphite', 'sp², hexagonal layers, C–C 1.41 Å, layers 3.40 Å apart, conductor, lubricant'],
          ['Diamond', 'sp³, tetrahedral network, C–C 1.54 Å, hardest, insulator'],
          ['Most stable form of carbon', 'graphite (thermodynamically)'],
          ['C₆₀', '60 sp² carbons; 20 hexagons + 12 pentagons; C–C 1.44 Å and C=C 1.38 Å; aromatic character'],
          ['Bonds in C₆₀', '90 bonds: 60 single (pentagon edges) and 30 double (hexagon–hexagon edges)'],
          ['Carbon nanotubes', 'rolled graphite sheets with fullerene-like caps; stronger than steel along the axis; conduct'],
          ['Graphene', 'one layer of sp² carbon in a honeycomb lattice'],
          ['Not sp²', 'dry ice (solid CO₂): its carbon is sp']
        ],
        ex: [
          ['Graphite conducts electricity but diamond does not. Explain.', 'In graphite each carbon is sp² and uses only three electrons in σ bonds; the fourth electron is in a p orbital and the π electrons are delocalised over the whole layer, so they can move and carry current.<br>In diamond each carbon is sp³ and uses all four electrons in σ bonds; no electrons are free, so diamond is an insulator.'],
          ['Explain allotropy with reference to carbon (book-back).', 'Allotropes are different structural forms of an element in the same physical state. Carbon has several solid allotropes: diamond (sp³ tetrahedral 3D network, hard, insulator), graphite (sp² layers held by van der Waals forces, soft, conductor, the most stable form), fullerenes (C₆₀ cages of sp² carbon), carbon nanotubes (rolled sheets) and graphene (a single sheet). Same element, different bonding arrangement, very different properties.'],
          ['How many bonds, and how many of them double bonds, does C₆₀ have?', 'Each of the 60 carbons forms three bonds, and each bond is shared by two carbons: bonds = 60 × 3 / 2 = <b>90</b>. One electron from each carbon goes into a double bond: 60 / 2 = <b>30 double bonds</b> (between hexagons) and 60 single bonds.']
        ],
        rules: [['Count the σ bonds per carbon to get the hybridisation.', 'Three (graphite, graphene, C₆₀, nanotube): sp². Four (diamond): sp³.'], ['Hard and insulating vs soft and conducting.', 'Network of σ bonds only (diamond) vs layers with delocalised π electrons (graphite).']],
        hooks: [['“1.41, 3.40, 1.54”', 'Graphite C–C, graphite layer gap, diamond C–C (all in Å).'], ['Football C₆₀: 12 black, 20 white', '12 pentagons and 20 hexagons, like the patches of a soccer ball.']],
        mist: ['Saying diamond is the most stable form of carbon. Graphite is the thermodynamically most stable form; diamond is metastable.', 'Writing that C₆₀ carbons are sp³ or partly sp³. All are sp².', 'Giving the graphite layer distance as the C–C bond length. C–C in a layer is 1.41 Å; the gap between layers is 3.40 Å.'],
        board: 'Structures of graphite and diamond are a favourite 3-mark (sometimes paired as a 5-mark with fullerenes). One-markers ask the hybridisation of C₆₀, the most stable allotrope, the geometry in diamond and which substance is not sp² (dry ice).',
        ask: ['1 mark: hybridisation of carbon in C₆₀', '1 mark: thermodynamically most stable form of carbon', '2 marks: why graphite is a conductor', '3 marks: structure of graphite and diamond', '5 marks: allotropes of carbon with structures'],
        lab: 'trendsort'
      },
      {
        id: 'oxides', icon: '💨', name: 'Carbon monoxide and carbon dioxide', sec: '2.3.5 and 2.3.6',
        idea: '<p><b>Carbon monoxide, CO.</b></p><ul><li><b>Preparation.</b> Carbon burns in a limited supply of oxygen to CO. Industrially, air passed over hot coke gives <b>producer gas</b> (CO + N₂); steam over hot coke gives <b>water gas</b> (CO + H₂, equimolar). CO is separated from producer gas by passing it through a solution of copper(I) chloride under pressure (CuCl(CO)·2H₂O forms); lowering the pressure releases pure CO. In the laboratory, pure CO is made by warming <b>methanoic (formic) acid with concentrated H₂SO₄</b>, which acts as a dehydrating agent.</li><li><b>Properties.</b> Colourless, odourless, very poisonous gas, slightly soluble in water. It burns in air with a <b>blue flame</b> to CO₂. With chlorine in sunlight or over charcoal it forms <b>phosgene</b> (carbonyl chloride, COCl₂), a poisonous gas used to make isocyanates. It is a strong <b>reducing agent</b> (carbon goes from +2 to +4), reducing metal oxides such as Fe₂O₃ and ZnO to the metals.</li><li><b>With hydrogen.</b> At high temperature and pressure (ZnO–Cr₂O₃ catalyst) CO and H₂ (<b>synthesis gas</b>) give methanol. In the <b>oxo process</b>, ethene, CO and H₂ give propanal. In the <b>Fischer–Tropsch synthesis</b>, CO and H₂ over metal catalysts (Fe, Co) below 50 atm at 500 to 700 K give saturated and unsaturated hydrocarbons.</li><li><b>Metal carbonyls.</b> CO forms complexes with transition metals in the zero oxidation state, made by heating the metal with CO: [Ni(CO)₄], [Fe(CO)₅], [Cr(CO)₆] (Unit 5).</li><li><b>Toxicity.</b> CO binds to the iron of haemoglobin about 200 times more strongly than oxygen, forming carboxyhaemoglobin, so blood can no longer carry oxygen.</li><li><b>Structure.</b> Linear; three electron pairs are shared between C and O (one σ and two π bonds, bond order 3 in MO theory), C–O 1.128 Å. It is a resonance hybrid of :C=O: and ⁻:C≡O:⁺.</li><li><b>Uses.</b> Water gas and producer gas are industrial fuels; a reducing agent in metallurgy; a ligand in metal carbonyls; synthesis of methanol and hydrocarbons.</li></ul><p><b>Carbon dioxide, CO₂.</b> About 0.03 % of air; also combined as calcium and magnesium carbonates.</p><ul><li><b>Preparation.</b> Industrially by burning coke in excess air; as a by-product of the calcination of limestone (lime kilns); in the laboratory from a metal carbonate and dilute HCl.</li><li><b>Properties.</b> Colourless, non-flammable, heavier than air; critical temperature 31 °C, so it liquefies easily. Solid CO₂ (<b>dry ice</b>) sublimes at about −78 °C (195 K). It is very stable: at 3100 K only about 76 % decomposes to CO and O₂, and at still higher temperatures to carbon and oxygen. At high temperature it behaves as an <b>oxidising agent</b> towards strongly reducing metals: burning magnesium continues to burn in CO₂, leaving carbon. With hydrogen it sets up the <b>water gas equilibrium</b>. Its aqueous solution is weakly acidic (carbonic acid). It turns lime water milky; excess CO₂ makes it clear again.</li><li><b>Structure.</b> Linear, O–C–O 180°, carbon sp hybridised; both C–O bonds equal (1.16 Å), shorter than a C=O double bond, because of resonance. Besides the two C–O σ bonds, the π bonding is spread (delocalised) over all three atoms.</li><li><b>Uses.</b> Inert atmosphere for chemical processing; essential for photosynthesis; fire extinguishers and propellant gas; carbonated beverages and foam. It is also the main greenhouse gas from burning fuels.</li></ul>',
        fig: FIG_COX, cap: 'Canonical structures of CO and CO₂ with lone pairs and formal charges. Both molecules are linear; in CO₂ the carbon is sp hybridised.',
        f: [
          ['Lab preparation of CO', 'HCOOH with conc. H₂SO₄ (dehydrating agent)'],
          ['Producer gas', 'CO + N₂, from air over hot coke'],
          ['Water gas (synthesis gas)', 'CO + H₂ (equimolar), from steam over hot coke'],
          ['CO as reducing agent', 'C goes from +2 to +4: Fe₂O₃ + 3CO → 2Fe + 3CO₂'],
          ['Fischer–Tropsch', 'CO + H₂, metal catalyst (Fe, Co), below 50 atm, 500 to 700 K: hydrocarbons'],
          ['CO structure', 'linear, C≡O 1.128 Å, one σ + two π, resonance :C=O: ↔ ⁻:C≡O:⁺'],
          ['CO₂ structure', 'linear, sp carbon, C–O 1.16 Å, no dipole moment'],
          ['CO₂ facts', '0.03 % of air; critical temperature 31 °C; dry ice sublimes at −78 °C']
        ],
        rx: [
          ['2C + O₂ → 2CO', 'limited supply of oxygen'],
          ['2C + O₂ + 4N₂ → 2CO + 4N₂', 'air over hot coke: producer gas'],
          ['C + H₂O → CO + H₂', 'steam over coke at about 1273 K: water gas'],
          ['HCOOH → CO + H₂O', 'warm with conc. H₂SO₄: pure CO in the laboratory'],
          ['2CO + O₂ → 2CO₂', 'burns with a blue flame'],
          ['CO + Cl₂ → COCl₂', 'sunlight or charcoal: phosgene'],
          ['Fe₂O₃ + 3CO → 2Fe + 3CO₂', 'reducing action (blast furnace)'],
          ['CO + 2H₂ → CH₃OH', 'high temperature and pressure, ZnO–Cr₂O₃ catalyst'],
          ['CO + C₂H₄ + H₂ → CH₃CH₂CHO', 'oxo process: propanal'],
          ['nCO + (2n+1)H₂ → CₙH₂ₙ₊₂ + nH₂O', 'Fischer–Tropsch: alkanes'],
          ['nCO + 2nH₂ → CₙH₂ₙ + nH₂O', 'Fischer–Tropsch: alkenes'],
          ['Ni + 4CO → [Ni(CO)₄]', 'heat: nickel tetracarbonyl (also [Fe(CO)₅], [Cr(CO)₆])'],
          ['C + O₂ → CO₂', 'coke in excess air; ΔH = −394 kJ mol⁻¹'],
          ['CaCO₃ → CaO + CO₂', 'calcination of limestone (by-product)'],
          ['CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂', 'laboratory preparation'],
          ['2CO₂ ⇌ 2CO + O₂', 'about 76 % at 3100 K'],
          ['CO₂ + 2Mg → 2MgO + C', 'burning magnesium continues to burn in CO₂'],
          ['CO₂ + H₂ ⇌ CO + H₂O', 'water gas equilibrium'],
          ['CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻', 'weakly acidic solution'],
          ['Ca(OH)₂ + CO₂ → CaCO₃ + H₂O', 'lime water turns milky (test for CO₂)']
        ],
        ex: [
          ['Write a note on the Fischer–Tropsch synthesis (book-back).', 'A mixture of carbon monoxide and hydrogen is passed over a metal catalyst (iron or cobalt) at 500 to 700 K and a pressure below 50 atm. Saturated and unsaturated hydrocarbons are formed:<br>nCO + (2n+1)H₂ → CₙH₂ₙ₊₂ + nH₂O (alkanes)<br>nCO + 2nH₂ → CₙH₂ₙ + nH₂O (alkenes)<br>The process makes liquid fuels (synthetic petrol) from coal or natural gas via synthesis gas.'],
          ['Justify, with an example, that CO is a reducing agent (book-back).', 'In CO carbon is in the +2 state and is easily oxidised to +4 (CO₂). CO therefore removes oxygen from metal oxides: Fe₂O₃ + 3CO → 2Fe + 3CO₂ (blast furnace) and ZnO + CO → Zn + CO₂. It is oxidised while the metal oxide is reduced.'],
          ['Give the structures of CO and CO₂ (book-back).', 'CO: linear, C–O 1.128 Å; one σ and two π bonds; resonance hybrid of :C=O: and ⁻:C≡O:⁺.<br>CO₂: linear (180°), carbon sp hybridised, both C–O bonds 1.16 Å; resonance hybrid of O=C=O, ⁻O–C≡O⁺ and ⁺O≡C–O⁻; no dipole moment.'],
          ['Complete: HCOOH + H₂SO₄ → (book-back)', 'Concentrated H₂SO₄ removes water from formic acid: HCOOH → CO + H₂O (H₂SO₄ takes up the water). Carbon monoxide is formed.']
        ],
        rules: [['CO reduces, CO₂ is a finished product.', 'Carbon +2 can rise to +4; carbon +4 cannot be oxidised further.'], ['Water gas and producer gas are mixtures, not compounds.', 'Water gas: CO + H₂. Producer gas: CO + N₂.']],
        hooks: [['“Formic minus water = CO”', 'HCOOH − H₂O = CO.'], ['F-T makes fuels', 'Fischer–Tropsch: CO + H₂ to hydrocarbons, Fe or Co, 500 to 700 K, under 50 atm.']],
        mist: ['Writing CO + Fe₂O₃ → 2Fe + 3CO₂ (unbalanced). Three CO are needed: Fe₂O₃ + 3CO → 2Fe + 3CO₂.', 'Saying CO₂ supports no combustion at all. Burning magnesium keeps burning in CO₂ (CO₂ + 2Mg → 2MgO + C), so CO₂ extinguishers are not used on metal fires.', 'Calling CO₂ sp² or bent. CO₂ is linear with sp carbon.'],
        board: 'Fischer–Tropsch synthesis, the structures of CO and CO₂, and “CO is a reducing agent” are book-back 2 and 3-mark questions; the preparation and properties of CO make a 5-mark question. Dry ice (sp) appears in one-markers.',
        ask: ['1 mark: hybridisation of carbon in dry ice', '2 marks: note on Fischer–Tropsch synthesis', '2 marks: structures of CO and CO₂', '3 marks: CO as a reducing agent, with examples', '5 marks: preparation and properties of carbon monoxide'],
        lab: 'rxbal'
      },
      {
        id: 'silicones', icon: '🧴', name: 'Silicon tetrachloride and silicones', sec: '2.3.7 and 2.3.8',
        idea: '<p><b>Silicon tetrachloride, SiCl₄</b>, is a colourless fuming liquid that freezes at about −70 °C.</p><ul><li><b>Preparation.</b> In the laboratory, dry chlorine is passed over an intimate mixture of silica and carbon heated to 1675 K in a porcelain tube. Commercially, silicon reacts with hydrogen chloride gas above 600 K.</li><li><b>Hydrolysis.</b> In moist air SiCl₄ is hydrolysed to silicic acid (hydrated silica) and HCl, so it fumes. (Silicon has empty 3d orbitals that accept a lone pair from water; CCl₄, whose carbon has no d orbitals, is not hydrolysed.) In moist ether partial hydrolysis gives linear <b>perchlorosiloxanes</b>, Cl–(SiCl₂O)ₙSiCl₃ (n = 1 to 6).</li><li><b>Alcoholysis.</b> The chlorines are replaced by nucleophiles such as OH⁻ and OR⁻; with ethanol it gives <b>tetraethoxysilane</b>, Si(OC₂H₅)₄, a silicic ester.</li><li><b>Ammonolysis.</b> With ammonia it forms <b>chlorosilazanes</b> (compounds with Si–NH–Si links).</li><li><b>Uses.</b> Production of pure semiconducting silicon; starting material for silica gel, silicic esters, and binders for ceramic materials.</li></ul><p><b>Silicones (polysiloxanes)</b> are organosilicon polymers with the general empirical formula <b>R₂SiO</b>. They are called silicones because R₂SiO looks like a ketone, R₂CO. Their backbone is a chain of alternating silicon and oxygen atoms (–Si–O–Si–O–) with alkyl or aryl groups on silicon. Because of their great thermal stability they are called <b>high-temperature polymers</b>.</p><ul><li><b>Preparation.</b> Alkyl or aryl chloride vapour is passed over silicon at 570 K with copper as catalyst, giving dialkyl- (or diaryl-) dichlorosilanes R₂SiCl₂, with some RSiCl₃ and R₃SiCl (this is the direct, or Rochow, process). Hydrolysis replaces Cl by OH, and the silanols condense, losing water, to form Si–O–Si links. R₂SiCl₂ gives <b>linear</b> chains that grow from both ends (or <b>cyclic</b> silicones when the ends join); RSiCl₃, with three OH groups, gives <b>cross-linked</b> polymers; R₃SiCl, with only one OH, <b>blocks the chain ends</b> and controls the chain length.</li><li><b>Types.</b> Linear silicones (including silicone rubbers, in which chains are bridged by methylene or similar groups, and silicone resins, blended with organic resins such as acrylic esters), cyclic silicones and cross-linked silicones.</li><li><b>Properties.</b> The degree of cross-linking and the R groups decide the nature: lower silicones are oily liquids, long-chain ones waxy solids, cross-linked ones rubbery or resinous. All are <b>water repellent</b> (the organic groups surround the chain, making it alkane-like), are thermal and electrical insulators, are chemically inert, and silicone oils keep almost the same viscosity over a wide temperature range (they do not thicken in winter).</li><li><b>Uses.</b> Low-temperature lubricants, vacuum pumps and high-temperature oil baths; waterproofing clothes; electrical insulation in motors and appliances; additives to paints and enamels to make them resistant to high temperature, sunlight, dampness and chemicals.</li></ul>',
        fig: FIG_SIL, cap: 'A linear silicone: an Si–O–Si backbone with two methyl groups on each silicon. Trimethylsilyl groups from (CH₃)₃SiCl stop the chain at both ends.',
        f: [
          ['SiCl₄', 'colourless fuming liquid, freezes about −70 °C; hydrolysed by moist air'],
          ['Why SiCl₄ hydrolyses but CCl₄ does not', 'Si has empty 3d orbitals to accept a lone pair from water; C has none'],
          ['Silicone', 'polymer of R₂SiO units; Si–O–Si backbone; name from the ketone-like formula'],
          ['Starting material', 'R₂SiCl₂ from RCl + Si, Cu catalyst, 570 K'],
          ['Chain builder', 'R₂SiCl₂ (two OH after hydrolysis): linear or cyclic'],
          ['Cross-linker', 'RSiCl₃ (three OH): three-dimensional network'],
          ['Chain stopper', 'R₃SiCl (one OH): end-blocks the chain; not a monomer for high polymers'],
          ['Properties', 'water repellent, heat stable, insulating, chemically inert, viscosity nearly constant with temperature']
        ],
        rx: [
          ['SiO₂ + 2C + 2Cl₂ → SiCl₄ + 2CO', 'dry Cl₂ over silica and carbon at 1675 K (laboratory)'],
          ['Si + 4HCl → SiCl₄ + 2H₂', 'above 600 K (commercial)'],
          ['SiCl₄ + 4H₂O → Si(OH)₄ + 4HCl', 'hydrolysis in moist air: fumes'],
          ['SiCl₄ + 4C₂H₅OH → Si(OC₂H₅)₄ + 4HCl', 'alcoholysis: tetraethoxysilane'],
          ['2SiCl₄ + 3NH₃ → Cl₃Si–NH–SiCl₃ + 2NH₄Cl', 'ammonolysis: a chlorosilazane (an example of the Si–NH–Si link)'],
          ['2CH₃Cl + Si → (CH₃)₂SiCl₂', 'Cu catalyst, 570 K: dimethyldichlorosilane'],
          ['(CH₃)₂SiCl₂ + 2H₂O → (CH₃)₂Si(OH)₂ + 2HCl', 'hydrolysis to the silanediol'],
          ['n(CH₃)₂Si(OH)₂ → [–(CH₃)₂Si–O–]ₙ + nH₂O', 'condensation polymerisation: linear silicone'],
          ['(CH₃)₃SiCl + H₂O → (CH₃)₃SiOH + HCl', 'trimethylsilanol: blocks chain ends'],
          ['CH₃SiCl₃ + 3H₂O → CH₃Si(OH)₃ + 3HCl', 'the triol condenses in three directions: cross-linked silicone']
        ],
        der: [
          {
            kind: 'Preparation', h: 'Preparation of silicones',
            steps: [
              'Methyl chloride vapour is passed over heated silicon at 570 K with copper as catalyst: 2CH₃Cl + Si → (CH₃)₂SiCl₂ (with some CH₃SiCl₃ and (CH₃)₃SiCl, separated by fractional distillation).',
              'Dimethyldichlorosilane is hydrolysed: (CH₃)₂SiCl₂ + 2H₂O → (CH₃)₂Si(OH)₂ + 2HCl.',
              'The silanediol molecules condense, each pair of OH groups losing a water molecule to form an Si–O–Si link; the chain grows from both ends: n(CH₃)₂Si(OH)₂ → [–(CH₃)₂Si–O–]ₙ + nH₂O. If the two ends of a short chain join, a cyclic silicone forms.',
              'To control the chain length, (CH₃)₃SiCl is added. On hydrolysis it gives (CH₃)₃SiOH, which has only one OH and caps (blocks) the end of a chain.',
              'To get a cross-linked (three-dimensional) silicone, CH₃SiCl₃ is added. Its hydrolysis product CH₃Si(OH)₃ has three OH groups and links chains together.'
            ],
            res: 'R₂SiCl₂ → R₂Si(OH)₂ → –[R₂Si–O]ₙ–; R₃SiCl stops chains, RSiCl₃ cross-links them.'
          }
        ],
        ex: [
          ['Complete: (a) SiCl₄ + C₂H₅OH → (b) SiCl₄ + NH₃ → (book-back)', '(a) SiCl₄ + 4C₂H₅OH → Si(OC₂H₅)₄ + 4HCl: tetraethoxysilane (a silicic ester).<br>(b) Ammonia replaces chlorine and forms chlorosilazanes with Si–NH–Si links, for example 2SiCl₄ + 3NH₃ → Cl₃Si–NH–SiCl₃ + 2NH₄Cl.'],
          ['Which of these is not a monomer for a high-molecular-mass silicone: Me₃SiCl, PhSiCl₃, MeSiCl₃, Me₂SiCl₂? Why?', '<b>Me₃SiCl</b>. After hydrolysis it gives Me₃SiOH, which has only one OH group and can make only one Si–O–Si link. It stops a chain instead of extending it. (Me₂SiCl₂ gives chains; MeSiCl₃ and PhSiCl₃ give cross-links.)'],
          ['List the uses of silicones (book-back).', 'Low-temperature lubricants and oils for vacuum pumps and high-temperature baths; waterproofing of clothes; electrical insulators in motors and appliances; additives that make paints and enamels resistant to heat, sunlight, damp and chemicals.']
        ],
        rules: [['Number of Cl on silicon decides the role.', 'One Cl: chain stopper. Two Cl: chain. Three Cl: cross-link.'], ['Silicones are water repellent because of their R groups.', 'The organic groups face outwards and hide the polar Si–O backbone.']],
        hooks: [['“Silicone = silicon ketone”', 'R₂SiO looks like R₂CO, hence the name.'], ['1, 2, 3: stop, grow, net', 'R₃SiCl stops, R₂SiCl₂ grows, RSiCl₃ makes a network.']],
        mist: ['Writing silicones as containing Si–Si chains. The backbone is Si–O–Si.', 'Calling R₃SiCl a cross-linking agent. It is a chain stopper; RSiCl₃ cross-links.', 'Writing SiCl₄ + H₂O → SiO₂ only, without balancing. Write SiCl₄ + 4H₂O → Si(OH)₄ + 4HCl (silicic acid then loses water to hydrated silica).'],
        board: 'Silicones are among the most asked 3 and 5-mark items: preparation with equations, types, properties and uses. The book-back one-markers ask the repeating unit and the compound that is not a monomer (Me₃SiCl). SiCl₄ reactions come in “complete the reaction” 2-markers.',
        ask: ['1 mark: repeating unit of silicone', '1 mark: which is not a monomer for silicone', '2 marks: uses of silicones', '3 marks: complete SiCl₄ + C₂H₅OH and SiCl₄ + NH₃', '5 marks: what are silicones? how are they prepared? write their properties and uses'],
        lab: 'silorder'
      },
      {
        id: 'silicates', icon: '🪨', name: 'Silicates and zeolites', sec: '2.3.9 and 2.3.10',
        idea: '<p><b>Silicates</b> are minerals made of silicon and oxygen in which <b>[SiO₄]⁴⁻ tetrahedra</b> are the building units, linked in different patterns. About 95 % of the earth’s crust is silicate minerals and silica, and the glass and ceramic industries are based on silicate chemistry. In each unit, silicon (sp³) sits at the centre of a tetrahedron of four oxygen atoms. Silicates are classified by <b>how many corners (oxygen atoms) each tetrahedron shares</b> with its neighbours. Each unshared O carries a −1 charge; a shared O carries none, so <b>more sharing means a lower charge per silicon</b> (charge per Si = 4 − number of shared corners).</p><ol><li><b>Ortho (neso) silicates</b>: discrete [SiO₄]⁴⁻ units, no corner shared. Phenacite Be₂SiO₄ (Be²⁺ tetrahedral), olivine (Fe/Mg)₂SiO₄ (Fe²⁺ and Mg²⁺ octahedral). Also zircon ZrSiO₄.</li><li><b>Pyro (soro) silicates</b>: two tetrahedra share one corner, [Si₂O₇]⁶⁻. Thortveitite Sc₂Si₂O₇.</li><li><b>Cyclic (ring) silicates</b>: three or more tetrahedra each share two corners to form a ring, (SiO₃)ₙ²ⁿ⁻. Beryl Be₃Al₂(SiO₃)₆, a ring of six (Si₆O₁₈¹²⁻), an aluminosilicate in which Al is octahedrally surrounded by six O.</li><li><b>Inosilicates, single chain (pyroxenes)</b>: each tetrahedron shares two corners to form a long chain, (SiO₃)ₙ²ⁿ⁻. Spodumene LiAl(SiO₃)₂.</li><li><b>Inosilicates, double chain (amphiboles)</b>: two chains cross-linked; some tetrahedra share three corners and others two, (Si₄O₁₁)ₙ⁶ⁿ⁻. <b>Asbestos</b>: fibrous and non-combustible, once used for thermal insulation, brake linings, construction materials and filters, now restricted because it is <b>carcinogenic</b>.</li><li><b>Sheet (phyllo) silicates</b>: each tetrahedron shares three corners, giving two-dimensional sheets, (Si₂O₅)ₙ²ⁿ⁻. <b>Talc</b> and <b>mica</b>: the sheets are weakly bonded, so they cleave easily into thin flakes, like graphite.</li><li><b>Three-dimensional (tecto) silicates</b>: all four corners shared, a neutral framework (SiO₂)ₙ, as in <b>quartz</b>. When some Si⁴⁺ is replaced by Al³⁺ the framework becomes negative ([AlO₄]⁵⁻ units) and cations balance it: these <b>aluminosilicates</b> include <b>feldspar</b> and <b>zeolites</b>.</li></ol><p><b>Zeolites</b> are three-dimensional crystalline aluminosilicates: hydrated sodium aluminosilicates, Na₂O·Al₂O₃·xSiO₂·yH₂O (x = 2 to 10, y = 2 to 6). Si and Al are tetrahedrally linked through shared oxygens into a rigid, honeycomb-like framework with interconnected tunnels and cages that hold Na⁺ ions and water loosely. Water moves freely in and out without the framework changing. Since the pores and channels are almost uniform in size, a zeolite crystal acts as a <b>molecular sieve</b>, admitting molecules of a certain size only. Uses: <b>softening hard water</b> by ion exchange (Na⁺ in the zeolite is exchanged for Ca²⁺ and Mg²⁺; the spent zeolite is regenerated with brine), as molecular sieves to dry and separate gases, and as catalysts in the petrochemical industry (for example ZSM-5, which converts alcohols directly into petrol-range hydrocarbons).</p>',
        fig: FIG_SILC, cap: 'How SiO₄ tetrahedra link. Each triangle is one tetrahedron seen from above (Si at the centre, the fourth O above it). Orange O atoms are shared between two tetrahedra; red ones are not and carry a −1 charge each.',
        f: [
          ['Basic unit', '[SiO₄]⁴⁻ tetrahedron, Si sp³'],
          ['Ortho', '0 corners shared; [SiO₄]⁴⁻; phenacite Be₂SiO₄, olivine (Fe/Mg)₂SiO₄'],
          ['Pyro', '1 corner shared; [Si₂O₇]⁶⁻; thortveitite Sc₂Si₂O₇'],
          ['Cyclic', '2 corners shared; (SiO₃)ₙ²ⁿ⁻ ring; beryl Be₃Al₂(SiO₃)₆'],
          ['Single chain (pyroxene)', '2 corners shared; (SiO₃)ₙ²ⁿ⁻; spodumene LiAl(SiO₃)₂'],
          ['Double chain (amphibole)', '2 and 3 corners shared; (Si₄O₁₁)ₙ⁶ⁿ⁻; asbestos'],
          ['Sheet (phyllo)', '3 corners shared; (Si₂O₅)ₙ²ⁿ⁻; talc, mica'],
          ['3D (tecto)', '4 corners shared; (SiO₂)ₙ; quartz; with Al: feldspar, zeolites'],
          ['Charge per Si', '$4 - s$, where s is the number of corners each tetrahedron shares (in a double chain s averages 2.5, giving 1.5 per Si)'],
          ['Zeolite', 'Na₂O·Al₂O₃·xSiO₂·yH₂O; porous aluminosilicate; molecular sieve; water softener']
        ],
        rx: [
          ['Na₂Z + Ca²⁺ → CaZ + 2Na⁺', 'zeolite (Na₂Z) removes hardness from water by ion exchange'],
          ['CaZ + 2NaCl → Na₂Z + CaCl₂', 'regeneration of the exhausted zeolite with brine']
        ],
        ex: [
          ['Which statement is not correct? (a) beryl is a cyclic silicate (b) Mg₂SiO₄ is an orthosilicate (c) SiO₄⁴⁻ is the basic unit of silicates (d) feldspar is not an aluminosilicate.', '(d) is wrong. Feldspar is a three-dimensional silicate in which some Si is replaced by Al: it <b>is</b> an aluminosilicate. The other three statements are correct.'],
          ['Find the formula and charge of a cyclic silicate anion made of six SiO₄ tetrahedra.', 'In a ring each tetrahedron shares 2 corners, so each Si has 2 unshared O (−1 each) and 2 shared O (counted half each): O per Si = 2 + 2 × ½ = 3, charge per Si = 4 − 2 = −2.<br>Six units: Si₆O₁₈, charge 6 × (−2) = −12. Anion: <b>[Si₆O₁₈]¹²⁻</b> (as in beryl).'],
          ['Write a note on zeolites (book-back).', 'Zeolites are three-dimensional crystalline hydrated sodium aluminosilicates, Na₂O·Al₂O₃·xSiO₂·yH₂O (x = 2 to 10, y = 2 to 6). Si and Al tetrahedra share oxygens to form a rigid honeycomb framework of tunnels and cages holding Na⁺ ions and water loosely. Pore sizes are nearly uniform, so zeolites act as molecular sieves. They soften hard water by exchanging Na⁺ for Ca²⁺ and Mg²⁺, and are used as catalysts in the petrochemical industry (e.g. ZSM-5).']
        ],
        rules: [['Count shared corners: 0, 1, 2, 2 and 3, 3, 4.', 'Ortho, pyro, ring or chain, double chain, sheet, three-dimensional.'], ['Charge per Si = 4 − shared corners.', 'Quartz (4 shared) is neutral SiO₂; replacing Si by Al makes the framework negative (aluminosilicates).']],
        hooks: [['“Old Pirates Ride Ships Down Seas To Treasure”', 'Ortho, Pyro, Ring, Single chain, Double chain, Sheet, Three-dimensional.'], ['Talc and mica flake like graphite', 'Sheet silicates cleave between weakly held layers.']],
        mist: ['Writing the basic unit as [SiO₄]²⁻ or [SiO₃]²⁻. It is [SiO₄]⁴⁻.', 'Saying cyclic and single-chain silicates have different formulas. Both are (SiO₃)ₙ²ⁿ⁻; one is closed into a ring, the other is open.', 'Calling feldspar or zeolite a pure silicate. They are aluminosilicates.', 'Writing the zeolite formula with “NaO”. Sodium oxide is Na₂O.'],
        board: '“Explain the different types of silicates with examples” is a regular 5-mark question; one-markers ask the basic unit, which statement on silicates is wrong, and asbestos as a double-chain silicate. “Write a note on zeolites” is a book-back 2 or 3-mark question.',
        ask: ['1 mark: basic structural unit of silicates', '1 mark: incorrect statement on silicates', '2 marks: note on zeolites', '3 marks: classify silicates with one example each', '5 marks: explain the types of silicates with structures'],
        lab: 'silsort'
      }
    ],
    sheet: [
      {
        h: 'Group 13 reactions to know', head: ['Reaction', 'Condition or note'],
        rows: [
          ['2BF₃ + 6NaH → B₂H₆ + 6NaF', 'about 450 K: diborane'],
          ['2NaBH₄ + I₂ → B₂H₆ + 2NaI + H₂', 'laboratory preparation of diborane'],
          ['B₂H₆ + 6H₂O → 2H₃BO₃ + 6H₂', 'hydrolysis of diborane'],
          ['B₂H₆ + 3O₂ → B₂O₃ + 3H₂O', 'burns; ΔH = −2165 kJ mol⁻¹'],
          ['3B₂H₆ + 6NH₃ → 2B₃N₃H₆ + 12H₂', 'heat: borazine, inorganic benzene'],
          ['2LiH + B₂H₆ → 2LiBH₄', 'ether: lithium borohydride'],
          ['2B + 6NaOH → 2Na₃BO₃ + 3H₂', 'fused NaOH'],
          ['Ca₂B₆O₁₁ + 2Na₂CO₃ → 2CaCO₃ + Na₂B₄O₇ + 2NaBO₂', 'borax from colemanite'],
          ['Na₂B₄O₇ + 7H₂O → 4H₃BO₃ + 2NaOH', 'borax solution is alkaline'],
          ['Na₂B₄O₇ → 2NaBO₂ + B₂O₃', 'heat: borax bead'],
          ['Na₂B₄O₇ + 2HCl + 5H₂O → 2NaCl + 4H₃BO₃', 'boric acid from borax'],
          ['Na₂B₄O₇ + 2NH₄Cl → 2NaCl + 2BN + B₂O₃ + 4H₂O', 'heat: boron nitride'],
          ['B(OH)₃ + 2H₂O ⇌ [B(OH)₄]⁻ + H₃O⁺', 'boric acid is a monobasic Lewis acid'],
          ['H₃BO₃ + 3C₂H₅OH → B(OC₂H₅)₃ + 3H₂O', 'conc. H₂SO₄: ethyl borate, green-edged flame (borate test)'],
          ['H₃BO₃ → HBO₂ → H₂B₄O₇ → B₂O₃', '373 K, 413 K, red heat'],
          ['4BF₃ + 3H₂O → H₃BO₃ + 3HBF₄', 'hydrolysis of BF₃: fluoroboric acid'],
          ['Al₂O₃ + 3C + 3Cl₂ → 2AlCl₃ + 3CO', 'McAfee process: anhydrous AlCl₃'],
          ['AlCl₃ + 4NaOH → NaAlO₂ + 3NaCl + 2H₂O', 'excess NaOH: sodium aluminate'],
          ['K₂SO₄·Al₂(SO₄)₃·4Al(OH)₃ + 6H₂SO₄ → K₂SO₄ + 3Al₂(SO₄)₃ + 12H₂O', 'alum stone to aluminium sulphate; add K₂SO₄ and crystallise'],
          ['K₂SO₄·Al₂(SO₄)₃ → K₂SO₄ + Al₂O₃ + 3SO₃', 'red heat (burnt alum forms first, at about 475 K)']
        ]
      },
      {
        h: 'Group 14 reactions to know', head: ['Reaction', 'Condition or note'],
        rows: [
          ['HCOOH → CO + H₂O', 'conc. H₂SO₄: pure CO'],
          ['C + H₂O → CO + H₂', 'steam over hot coke: water gas'],
          ['Fe₂O₃ + 3CO → 2Fe + 3CO₂', 'CO as a reducing agent'],
          ['CO + Cl₂ → COCl₂', 'sunlight or charcoal: phosgene'],
          ['CO + 2H₂ → CH₃OH', 'ZnO–Cr₂O₃, high temperature and pressure'],
          ['nCO + (2n+1)H₂ → CₙH₂ₙ₊₂ + nH₂O', 'Fischer–Tropsch: Fe or Co, 500 to 700 K, below 50 atm'],
          ['Ni + 4CO → [Ni(CO)₄]', 'metal carbonyl'],
          ['CaCO₃ → CaO + CO₂', 'calcination of limestone'],
          ['CO₂ + 2Mg → 2MgO + C', 'burning magnesium continues to burn in CO₂'],
          ['Ca(OH)₂ + CO₂ → CaCO₃ + H₂O', 'lime water turns milky'],
          ['SiO₂ + 2C + 2Cl₂ → SiCl₄ + 2CO', '1675 K'],
          ['Si + 4HCl → SiCl₄ + 2H₂', 'above 600 K'],
          ['SiCl₄ + 4H₂O → Si(OH)₄ + 4HCl', 'hydrolysis: fumes in moist air'],
          ['SiCl₄ + 4C₂H₅OH → Si(OC₂H₅)₄ + 4HCl', 'tetraethoxysilane'],
          ['2CH₃Cl + Si → (CH₃)₂SiCl₂', 'Cu catalyst, 570 K: start of silicone making'],
          ['n(CH₃)₂Si(OH)₂ → [–(CH₃)₂Si–O–]ₙ + nH₂O', 'condensation: linear silicone'],
          ['Na₂Z + Ca²⁺ → CaZ + 2Na⁺', 'zeolite softens hard water']
        ]
      },
      {
        h: 'Structures and hybridisation', head: ['Species', 'Shape', 'Hybridisation', 'Key data'],
        rows: [
          ['BF₃', 'trigonal planar', 'sp²', 'F–B–F 120°; empty 2p on B'],
          ['[BF₄]⁻, [B(OH)₄]⁻', 'tetrahedral', 'sp³', 'formed when B accepts a pair'],
          ['B(OH)₃', 'planar BO₃ units in H-bonded layers', 'sp²', 'layers held by hydrogen bonds'],
          ['B₂H₆', 'two BH₂ units bridged by two H', 'sp³', 'B–Hₜ 1.19 Å, B–H bridge 1.33 Å, B–B 1.77 Å; 4 terminal 2c-2e, 2 banana 3c-2e'],
          ['Al₂Cl₆', 'two tetrahedra sharing an edge', 'sp³', 'two Al–Cl–Al bridges (normal 2e bonds)'],
          ['Graphite', 'flat hexagonal layers', 'sp²', 'C–C 1.41 Å, layers 3.40 Å apart'],
          ['Diamond', '3D tetrahedral network', 'sp³', 'C–C 1.54 Å, 109.5°'],
          ['C₆₀', 'soccer-ball cage', 'sp²', '20 hexagons, 12 pentagons; 1.44 Å and 1.38 Å'],
          ['CO', 'linear', 'sp (on C, as usually described)', 'C–O 1.128 Å; one σ, two π'],
          ['CO₂', 'linear', 'sp', 'C–O 1.16 Å; no dipole moment'],
          ['[SiO₄]⁴⁻', 'tetrahedral', 'sp³', 'building unit of all silicates']
        ]
      },
      {
        h: 'Silicate classes', head: ['Class', 'Corners shared per SiO₄', 'Anion', 'Example'],
        rows: [
          ['Ortho (neso)', '0', '[SiO₄]⁴⁻', 'phenacite Be₂SiO₄, olivine (Fe/Mg)₂SiO₄'],
          ['Pyro (soro)', '1', '[Si₂O₇]⁶⁻', 'thortveitite Sc₂Si₂O₇'],
          ['Cyclic (ring)', '2', '(SiO₃)ₙ²ⁿ⁻', 'beryl Be₃Al₂(SiO₃)₆'],
          ['Single chain (pyroxene)', '2', '(SiO₃)ₙ²ⁿ⁻', 'spodumene LiAl(SiO₃)₂'],
          ['Double chain (amphibole)', '2 and 3', '(Si₄O₁₁)ₙ⁶ⁿ⁻', 'asbestos'],
          ['Sheet (phyllo)', '3', '(Si₂O₅)ₙ²ⁿ⁻', 'talc, mica'],
          ['Three-dimensional (tecto)', '4', '(SiO₂)ₙ', 'quartz; with Al: feldspar, zeolites']
        ],
        note: 'Charge per silicon = 4 − (corners shared). Each unshared oxygen carries −1; a shared oxygen is counted half to each silicon.'
      },
      {
        h: 'Trends in groups 13 and 14', head: ['Property', 'Down the group', 'Why or exception'],
        rows: [
          ['Atomic radius', 'increases', 'new shell each period; Ga is slightly smaller than Al (poor d shielding)'],
          ['Metallic character', 'increases', 'B metalloid, Al to Tl metals; C non-metal, Si and Ge metalloids, Sn and Pb metals'],
          ['Ionisation enthalpy', 'generally decreases', 'not smooth: Ga and Tl are higher than expected (poor shielding by d and f electrons)'],
          ['Stability of the lower state (+1 in 13, +2 in 14)', 'increases', 'inert pair effect: Tl⁺, Pb²⁺ are the stable ions'],
          ['Catenation (group 14)', 'decreases', 'C ≫ Si > Ge ≈ Sn > Pb'],
          ['Melting point, group 14', 'falls from Si to Sn', 'Si 1687 K, Ge 1211 K, Sn 505 K, Pb 601 K; carbon sublimes']
        ]
      }
    ],
    labs: [
      {
        id: 'rxbal', icon: '⚖️', title: 'Balance the p-block equations', desc: 'Sixteen equations from boron, aluminium, carbon and silicon chemistry. Find the smallest whole-number coefficients; every one of them appears in this unit.', type: 'balance',
        eqs: [
          { s: [['B₂H₆', { B: 2, H: 6 }], ['H₂O', { H: 2, O: 1 }]], p: [['H₃BO₃', { H: 3, B: 1, O: 3 }], ['H₂', { H: 2 }]], ans: [1, 6, 2, 6], note: 'Hydrolysis of diborane.' },
          { s: [['B₂H₆', { B: 2, H: 6 }], ['O₂', { O: 2 }]], p: [['B₂O₃', { B: 2, O: 3 }], ['H₂O', { H: 2, O: 1 }]], ans: [1, 3, 1, 3], note: 'Diborane burns in oxygen.' },
          { s: [['NaBH₄', { Na: 1, B: 1, H: 4 }], ['I₂', { I: 2 }]], p: [['B₂H₆', { B: 2, H: 6 }], ['NaI', { Na: 1, I: 1 }], ['H₂', { H: 2 }]], ans: [2, 1, 1, 2, 1], note: 'Laboratory preparation of diborane.' },
          { s: [['BF₃', { B: 1, F: 3 }], ['NaH', { Na: 1, H: 1 }]], p: [['B₂H₆', { B: 2, H: 6 }], ['NaF', { Na: 1, F: 1 }]], ans: [2, 6, 1, 6], note: 'Industrial preparation of diborane at about 450 K.' },
          { s: [['B₂H₆', { B: 2, H: 6 }], ['NH₃', { N: 1, H: 3 }]], p: [['B₃N₃H₆', { B: 3, N: 3, H: 6 }], ['H₂', { H: 2 }]], ans: [3, 6, 2, 12], note: 'Borazine, inorganic benzene.' },
          { s: [['B', { B: 1 }], ['NaOH', { Na: 1, O: 1, H: 1 }]], p: [['Na₃BO₃', { Na: 3, B: 1, O: 3 }], ['H₂', { H: 2 }]], ans: [2, 6, 2, 3], note: 'Boron with fused sodium hydroxide.' },
          { s: [['Na₂B₄O₇', { Na: 2, B: 4, O: 7 }], ['HCl', { H: 1, Cl: 1 }], ['H₂O', { H: 2, O: 1 }]], p: [['NaCl', { Na: 1, Cl: 1 }], ['H₃BO₃', { H: 3, B: 1, O: 3 }]], ans: [1, 2, 5, 2, 4], note: 'Boric acid from borax.' },
          { s: [['Na₂B₄O₇', { Na: 2, B: 4, O: 7 }], ['NH₄Cl', { N: 1, H: 4, Cl: 1 }]], p: [['NaCl', { Na: 1, Cl: 1 }], ['BN', { B: 1, N: 1 }], ['B₂O₃', { B: 2, O: 3 }], ['H₂O', { H: 2, O: 1 }]], ans: [1, 2, 2, 2, 1, 4], note: 'Boron nitride from borax.' },
          { s: [['H₃BO₃', { H: 3, B: 1, O: 3 }], ['C₂H₅OH', { C: 2, H: 6, O: 1 }]], p: [['B(OC₂H₅)₃', { B: 1, O: 3, C: 6, H: 15 }], ['H₂O', { H: 2, O: 1 }]], ans: [1, 3, 1, 3], note: 'Ethyl borate: the test for borate.' },
          { s: [['BF₃', { B: 1, F: 3 }], ['H₂O', { H: 2, O: 1 }]], p: [['H₃BO₃', { H: 3, B: 1, O: 3 }], ['HBF₄', { H: 1, B: 1, F: 4 }]], ans: [4, 3, 1, 3], note: 'Hydrolysis of BF₃ gives fluoroboric acid.' },
          { s: [['Al₂O₃', { Al: 2, O: 3 }], ['C', { C: 1 }], ['Cl₂', { Cl: 2 }]], p: [['AlCl₃', { Al: 1, Cl: 3 }], ['CO', { C: 1, O: 1 }]], ans: [1, 3, 3, 2, 3], note: 'McAfee process.' },
          { s: [['K₂SO₄·Al₂(SO₄)₃·4Al(OH)₃', { K: 2, S: 4, Al: 6, O: 28, H: 12 }], ['H₂SO₄', { H: 2, S: 1, O: 4 }]], p: [['K₂SO₄', { K: 2, S: 1, O: 4 }], ['Al₂(SO₄)₃', { Al: 2, S: 3, O: 12 }], ['H₂O', { H: 2, O: 1 }]], ans: [1, 6, 1, 3, 12], note: 'Alum stone (alunite) with sulphuric acid, the first step to potash alum.' },
          { s: [['Fe₂O₃', { Fe: 2, O: 3 }], ['CO', { C: 1, O: 1 }]], p: [['Fe', { Fe: 1 }], ['CO₂', { C: 1, O: 2 }]], ans: [1, 3, 2, 3], note: 'CO as a reducing agent.' },
          { s: [['CO₂', { C: 1, O: 2 }], ['Mg', { Mg: 1 }]], p: [['MgO', { Mg: 1, O: 1 }], ['C', { C: 1 }]], ans: [1, 2, 2, 1], note: 'Magnesium burns in carbon dioxide.' },
          { s: [['SiO₂', { Si: 1, O: 2 }], ['C', { C: 1 }], ['Cl₂', { Cl: 2 }]], p: [['SiCl₄', { Si: 1, Cl: 4 }], ['CO', { C: 1, O: 1 }]], ans: [1, 2, 2, 1, 2], note: 'Silicon tetrachloride at 1675 K.' },
          { s: [['SiCl₄', { Si: 1, Cl: 4 }], ['H₂O', { H: 2, O: 1 }]], p: [['Si(OH)₄', { Si: 1, O: 4, H: 4 }], ['HCl', { H: 1, Cl: 1 }]], ans: [1, 4, 1, 4], note: 'SiCl₄ fumes in moist air.' }
        ]
      },
      {
        id: 'trendsort', icon: '🧭', title: 'Boron, carbon, inert pair or allotrope?', desc: 'Each statement describes the odd first element of a group, the heavy elements that show the inert pair effect, or one of the two classic forms of carbon. Sort them.', type: 'sort',
        cats: ['Boron (odd one of group 13)', 'Carbon (odd one of group 14)', 'Heavy elements: inert pair effect', 'Graphite', 'Diamond'],
        items: [
          ['The only metalloid in its group; all the others are metals', 0, 'Boron is a metalloid; Al, Ga, In and Tl are metals.'],
          ['Its oxide is acidic, while the oxides of the heavier members are amphoteric or basic', 0, 'B₂O₃ is acidic; Al₂O₃ and Ga₂O₃ are amphoteric, In and Tl oxides are basic.'],
          ['Shows a diagonal relationship with silicon', 0, 'Boron and silicon have similar charge-to-size ratios: both form acidic oxides and covalent, volatile hydrides.'],
          ['Forms only covalent compounds and has a maximum covalency of four', 0, 'Small size and high ionisation enthalpy prevent B³⁺ ions; no d orbitals limit it to four bonds, as in [BF₄]⁻.'],
          ['Forms pπ–pπ multiple bonds with itself and with oxygen and nitrogen', 1, 'Small size allows good sideways p overlap: C=C, C≡C, C=O, C≡N.'],
          ['Shows catenation to the greatest extent', 1, 'The C–C bond is strong and comparable with C–H and C–O bonds.'],
          ['Cannot expand its octet, so it forms no species like [SiF₆]²⁻', 1, 'Carbon has no 2d orbitals; silicon can use 3d orbitals.'],
          ['TlCl₃ decomposes on warming to TlCl and chlorine', 2, 'Tl⁺ is more stable than Tl³⁺: the 6s² pair stays out of bonding.'],
          ['PbO₂ is a strong oxidising agent', 2, 'Pb(IV) readily gains two electrons to become the more stable Pb(II).'],
          ['The +1 state becomes more stable in the order Al < Ga < In < Tl', 2, 'The inert pair effect grows down the group.'],
          ['Soft, slippery and used as a lubricant', 3, 'Layers held by weak van der Waals forces slide over one another.'],
          ['Conducts electricity along its layers', 3, 'π electrons are delocalised over each layer of sp² carbon.'],
          ['C–C distance 1.41 Å within flat layers 3.40 Å apart', 3, 'These are the graphite numbers; 1.54 Å belongs to diamond.'],
          ['The thermodynamically most stable form of carbon', 3, 'Graphite, not diamond, is the standard state of carbon.'],
          ['The hardest natural substance, used to cut glass and drill rock', 4, 'Every carbon is held by four strong σ bonds in all directions.'],
          ['Each carbon is sp³ and bonded tetrahedrally to four others, C–C 1.54 Å', 4, 'A rigid three-dimensional network.'],
          ['An electrical insulator', 4, 'All four valence electrons are used in σ bonds, so none are free to move.']
        ]
      },
      {
        id: 'cmpdsort', icon: '🧪', title: 'Which boron or aluminium compound?', desc: 'Match each property, reaction or use to borax, boric acid, diborane, boron trifluoride or aluminium chloride.', type: 'sort',
        cats: ['Borax', 'Boric acid', 'Diborane', 'BF₃', 'AlCl₃'],
        items: [
          ['Made from colemanite boiled with sodium carbonate solution', 0, 'Ca₂B₆O₁₁ + 2Na₂CO₃ → 2CaCO₃ + Na₂B₄O₇ + 2NaBO₂.'],
          ['Its aqueous solution is alkaline', 0, 'Hydrolysis: Na₂B₄O₇ + 7H₂O → 4H₃BO₃ + 2NaOH.'],
          ['Swells on heating and fuses to a glassy bead used to identify coloured metal ions', 0, 'The borax bead is NaBO₂ + B₂O₃; CoO gives a blue bead.'],
          ['A weak monobasic acid that accepts OH⁻ instead of giving H⁺', 1, 'B(OH)₃ + 2H₂O ⇌ [B(OH)₄]⁻ + H₃O⁺.'],
          ['Gives metaboric acid at about 373 K', 1, 'H₃BO₃ → HBO₂ + H₂O.'],
          ['Its planar molecules form layers held by hydrogen bonds, so it feels soapy and flaky', 1, 'BO₃ units linked by O–H···O hydrogen bonds in layers.'],
          ['Has two 3-centre 2-electron banana bonds', 2, 'Two B–H–B bridges, 1.33 Å, hold four electrons in all.'],
          ['Reacts with ammonia on heating to form borazine', 2, '3B₂H₆ + 6NH₃ → 2B₃N₃H₆ + 12H₂.'],
          ['Adds across C=C in ether in the hydroboration reaction', 2, 'Followed by H₂O₂ and OH⁻ it gives alcohols.'],
          ['A trigonal planar gas that forms the adduct F₃B←NH₃', 3, 'Boron has six electrons and an empty 2p orbital.'],
          ['Hydrolysed to boric acid and fluoroboric acid', 3, '4BF₃ + 3H₂O → H₃BO₃ + 3HBF₄.'],
          ['Prepared by heating benzene diazonium tetrafluoroborate', 3, 'C₆H₅N₂⁺BF₄⁻ → C₆H₅F + BF₃ + N₂.'],
          ['Made anhydrous by the McAfee process', 4, 'Al₂O₃ + 3C + 3Cl₂ → 2AlCl₃ + 3CO.'],
          ['Exists as a chlorine-bridged dimer in the vapour and in non-polar solvents', 4, 'Al₂Cl₆: each Al completes its octet with a lone pair from a bridging Cl.'],
          ['Catalyst for Friedel–Crafts reactions', 4, 'It takes Cl⁻ from an alkyl or acyl chloride to form [AlCl₄]⁻.']
        ]
      },
      {
        id: 'silsort', icon: '🪨', title: 'Sort the silicates', desc: 'Place each mineral, anion or description in its silicate class, using the number of corners each SiO₄ tetrahedron shares.', type: 'sort',
        cats: ['Ortho (0 shared)', 'Pyro (1 shared)', 'Cyclic or single chain (2 shared)', 'Double chain or sheet (2.5 or 3 shared)', '3D framework (4 shared)'],
        items: [
          ['Phenacite, Be₂SiO₄', 0, 'Discrete [SiO₄]⁴⁻ units: an orthosilicate.'],
          ['Olivine, (Fe/Mg)₂SiO₄', 0, 'Discrete [SiO₄]⁴⁻ units with Fe²⁺ and Mg²⁺ between them.'],
          ['Zircon, ZrSiO₄', 0, 'One Si, four O, charge −4 balanced by Zr⁴⁺.'],
          ['The anion [Si₂O₇]⁶⁻', 1, 'Two tetrahedra share one oxygen.'],
          ['Thortveitite, Sc₂Si₂O₇', 1, 'Contains the pyrosilicate anion [Si₂O₇]⁶⁻.'],
          ['Beryl, Be₃Al₂(SiO₃)₆', 2, 'A ring of six tetrahedra, [Si₆O₁₈]¹²⁻.'],
          ['Spodumene, LiAl(SiO₃)₂', 2, 'A single-chain silicate (pyroxene).'],
          ['The anion (SiO₃)ₙ²ⁿ⁻', 2, 'Each tetrahedron shares two corners, either in a ring or an open chain.'],
          ['Asbestos', 3, 'A double-chain silicate (amphibole), (Si₄O₁₁)ₙ⁶ⁿ⁻: shared corners average 2.5.'],
          ['Talc', 3, 'A sheet silicate, (Si₂O₅)ₙ²ⁿ⁻; the sheets slide, so talc is soft.'],
          ['Mica', 3, 'A sheet silicate that splits into thin flakes.'],
          ['The anion (Si₂O₅)ₙ²ⁿ⁻', 3, 'Each tetrahedron shares three corners.'],
          ['Quartz', 4, 'All four corners shared: neutral (SiO₂)ₙ.'],
          ['Feldspar', 4, 'A three-dimensional aluminosilicate.'],
          ['Zeolites', 4, 'Three-dimensional aluminosilicates with cages and channels.']
        ]
      },
      {
        id: 'b13calc', icon: '🧮', title: 'p-block stoichiometry calculator', desc: 'Fresh numbers every time: boric acid from borax, hydrogen from diborane, diborane from NaBH₄, percentage composition, CO₂ from limestone, SiCl₄ from silica, and the charge on a silicate anion.', type: 'calc',
        gens: [
          { name: 'Boric acid from borax', gen: function (R) {
            var m = R.pick([3.812, 7.624, 19.06, 38.12, 47.65, 57.18, 76.24, 95.3, 190.6]), n = m / 381.2, y = n * 4 * 61.8;
            return { q: 'How many grams of boric acid can be obtained from <b>' + m + ' g</b> of borax, Na₂B₄O₇·10H₂O, treated with hydrochloric acid? (Na = 23, B = 10.8, O = 16, H = 1)', ans: y, unit: 'g', dp: 2,
              steps: 'Na₂B₄O₇·10H₂O + 2HCl → 4H₃BO₃ + 2NaCl + 5H₂O: one mole of borax gives four moles of boric acid.<br>M(borax) = 46 + 43.2 + 112 + 180 = 381.2 g mol⁻¹; M(H₃BO₃) = 3 + 10.8 + 48 = 61.8 g mol⁻¹.<br>Moles of borax = ' + m + ' / 381.2 = ' + fm(n, 4) + ' mol.<br>Boric acid = 4 × ' + fm(n, 4) + ' × 61.8 = <b>' + fm(y, 2) + ' g</b>.' }; } },
          { name: 'Hydrogen from diborane', gen: function (R) {
            var m = R.pick([1.38, 2.76, 4.14, 5.52, 6.9, 13.8, 27.6]), n = m / 27.6, V = n * 6 * 22.4;
            return { q: 'What volume of hydrogen at STP is set free when <b>' + m + ' g</b> of diborane is completely hydrolysed? (B = 10.8, H = 1; molar volume 22.4 L)', ans: V, unit: 'L', dp: 2,
              steps: 'B₂H₆ + 6H₂O → 2H₃BO₃ + 6H₂: one mole of diborane gives six moles of hydrogen.<br>M(B₂H₆) = 21.6 + 6 = 27.6 g mol⁻¹. Moles = ' + m + ' / 27.6 = ' + fm(n, 3) + ' mol.<br>H₂ = 6 × ' + fm(n, 3) + ' = ' + fm(6 * n, 3) + ' mol; V = ' + fm(6 * n, 3) + ' × 22.4 = <b>' + fm(V, 2) + ' L</b>.' }; } },
          { name: 'Diborane from sodium borohydride', gen: function (R) {
            var m = R.pick([3.78, 7.56, 11.34, 15.12, 18.9, 37.8]), n = m / 37.8, y = n / 2 * 27.6;
            return { q: 'Sodium borohydride is oxidised by iodine: 2NaBH₄ + I₂ → B₂H₆ + 2NaI + H₂. What mass of diborane is obtained from <b>' + m + ' g</b> of NaBH₄? (Na = 23, B = 10.8, H = 1)', ans: y, unit: 'g', dp: 2,
              steps: 'M(NaBH₄) = 23 + 10.8 + 4 = 37.8 g mol⁻¹; M(B₂H₆) = 27.6 g mol⁻¹.<br>Moles of NaBH₄ = ' + m + ' / 37.8 = ' + fm(n, 3) + ' mol; two moles give one mole of B₂H₆, so B₂H₆ = ' + fm(n / 2, 3) + ' mol.<br>Mass = ' + fm(n / 2, 3) + ' × 27.6 = <b>' + fm(y, 2) + ' g</b>.' }; } },
          { name: 'Percentage composition', gen: function (R) {
            var c = R.pick([
              ['boron in borax decahydrate, Na₂B₄O₇·10H₂O', 'B', 43.2, 381.2, '4 × 10.8 = 43.2', '2(23) + 4(10.8) + 7(16) + 10(18) = 381.2'],
              ['water of crystallisation in borax, Na₂B₄O₇·10H₂O', 'H₂O', 180, 381.2, '10 × 18 = 180', '2(23) + 4(10.8) + 7(16) + 10(18) = 381.2'],
              ['boron in boric acid, H₃BO₃', 'B', 10.8, 61.8, '10.8', '3(1) + 10.8 + 3(16) = 61.8'],
              ['water of crystallisation in potash alum, K₂SO₄·Al₂(SO₄)₃·24H₂O', 'H₂O', 432, 948, '24 × 18 = 432', '2(39) + 2(27) + 4(96) + 24(18) = 948'],
              ['aluminium in potash alum, K₂SO₄·Al₂(SO₄)₃·24H₂O', 'Al', 54, 948, '2 × 27 = 54', '2(39) + 2(27) + 4(96) + 24(18) = 948'],
              ['silicon in silicon tetrachloride, SiCl₄', 'Si', 28, 170, '28', '28 + 4(35.5) = 170'],
              ['chlorine in aluminium chloride, AlCl₃', 'Cl', 106.5, 133.5, '3 × 35.5 = 106.5', '27 + 3(35.5) = 133.5'],
              ['boron in diborane, B₂H₆', 'B', 21.6, 27.6, '2 × 10.8 = 21.6', '2(10.8) + 6(1) = 27.6']
            ]), p = c[2] / c[3] * 100;
            return { q: 'Calculate the percentage of ' + c[0] + '. (H = 1, B = 10.8, O = 16, Na = 23, Al = 27, Si = 28, S = 32, Cl = 35.5, K = 39)', ans: p, unit: '%', dp: 2,
              steps: 'Molar mass = ' + c[5] + ' g mol⁻¹.<br>Mass of ' + c[1] + ' in one mole = ' + c[4] + ' g.<br>Percentage = ' + c[2] + ' / ' + c[3] + ' × 100 = <b>' + fm(p, 2) + ' %</b>.' }; } },
          { name: 'CO₂ from limestone', gen: function (R) {
            var m = R.pick([5, 10, 12.5, 20, 25, 40, 50, 75, 100]), k = R.int(0, 1), n = m / 100;
            if (k === 0) return { q: 'What volume of carbon dioxide at STP is obtained by heating <b>' + m + ' g</b> of pure calcium carbonate? (Ca = 40, C = 12, O = 16; molar volume 22.4 L)', ans: n * 22.4, unit: 'L', dp: 2,
              steps: 'CaCO₃ → CaO + CO₂. M(CaCO₃) = 40 + 12 + 48 = 100 g mol⁻¹.<br>Moles = ' + m + ' / 100 = ' + fm(n, 3) + ' mol, and the same number of moles of CO₂ forms.<br>V = ' + fm(n, 3) + ' × 22.4 = <b>' + fm(n * 22.4, 2) + ' L</b>.' };
            return { q: 'What mass of carbon dioxide is given off when <b>' + m + ' g</b> of pure calcium carbonate is treated with excess dilute HCl? (Ca = 40, C = 12, O = 16)', ans: n * 44, unit: 'g', dp: 2,
              steps: 'CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂. M(CaCO₃) = 100, M(CO₂) = 44 g mol⁻¹.<br>Moles = ' + m + ' / 100 = ' + fm(n, 3) + ' mol of CO₂.<br>Mass = ' + fm(n, 3) + ' × 44 = <b>' + fm(n * 44, 2) + ' g</b>.' }; } },
          { name: 'SiCl₄ from silica', gen: function (R) {
            var m = R.pick([3, 6, 12, 15, 30, 45, 60, 90, 120]), n = m / 60, y = n * 170;
            return { q: 'Silica is heated with carbon in a stream of chlorine: SiO₂ + 2C + 2Cl₂ → SiCl₄ + 2CO. What mass of SiCl₄ can be made from <b>' + m + ' g</b> of silica? (Si = 28, O = 16, Cl = 35.5)', ans: y, unit: 'g', dp: 2,
              steps: 'M(SiO₂) = 28 + 32 = 60 g mol⁻¹; M(SiCl₄) = 28 + 142 = 170 g mol⁻¹.<br>Moles of SiO₂ = ' + m + ' / 60 = ' + fm(n, 3) + ' mol, giving the same number of moles of SiCl₄.<br>Mass = ' + fm(n, 3) + ' × 170 = <b>' + fm(y, 2) + ' g</b>.' }; } },
          { name: 'Charge on a silicate anion', gen: function (R) {
            var k = R.int(0, 3), n, s, cls, ch, O;
            if (k === 0) { n = R.pick([3, 4, 6]); s = 2; cls = 'a <b>cyclic</b> silicate ring made of ' + n + ' tetrahedra'; }
            else if (k === 1) { n = R.pick([2, 4, 6, 8]); s = 3; cls = 'a portion of a <b>sheet</b> silicate containing ' + n + ' silicon atoms'; }
            else if (k === 2) { n = R.pick([4, 8, 12]); s = 2.5; cls = 'a <b>double-chain</b> silicate repeat containing ' + n + ' silicon atoms'; }
            else { n = 2; s = 1; cls = 'a <b>pyrosilicate</b> unit (two tetrahedra)'; }
            ch = n * (4 - s); O = n * (4 - s / 2);
            return { q: 'Find the magnitude of the negative charge on ' + cls + '.', ans: ch, unit: '', dp: 0, tol: 0.001, show: ch + ' (the anion is Si' + (n > 1 ? String(n).replace(/[0-9]/g, function (d) { return '₀₁₂₃₄₅₆₇₈₉'[d]; }) : '') + 'O' + String(O).replace(/[0-9]/g, function (d) { return '₀₁₂₃₄₅₆₇₈₉'[d]; }) + ', charge −' + ch + ')',
              steps: 'Each tetrahedron shares ' + s + ' corners' + (s === 2.5 ? ' on average (half the tetrahedra share 2 and half share 3)' : '') + '.<br>Charge per Si = 4 − ' + s + ' = ' + (4 - s) + '; oxygen per Si = 4 − ' + s + '/2 = ' + (4 - s / 2) + '.<br>For ' + n + ' Si: O = ' + n + ' × ' + (4 - s / 2) + ' = ' + O + ', charge = −(' + n + ' × ' + (4 - s) + ') = <b>−' + ch + '</b>.' }; } }
        ]
      },
      {
        id: 'silorder', icon: '🧩', title: 'Making a silicone, in order', desc: 'Put the steps for making a linear methyl silicone with controlled chain length in the order you would write them in a 5-mark answer.', type: 'order',
        items: [
          'Pass methyl chloride vapour over heated silicon at 570 K with copper as catalyst.',
          'Separate dimethyldichlorosilane, (CH₃)₂SiCl₂, from CH₃SiCl₃ and (CH₃)₃SiCl by fractional distillation.',
          'Hydrolyse (CH₃)₂SiCl₂ with water to dimethylsilanediol, (CH₃)₂Si(OH)₂, releasing HCl.',
          'Let the silanediol molecules condense: pairs of OH groups lose water and form Si–O–Si links.',
          'Add a little (CH₃)₃SiCl; its hydrolysis product (CH₃)₃SiOH caps the chain ends.',
          'Collect the linear silicone, –[(CH₃)₂Si–O]ₙ–, whose chain length depends on how much chain stopper was added.'
        ],
        done: 'That is the whole route: direct process, hydrolysis, condensation and chain stopping.'
      },
      {
        id: 'heatorder', icon: '🔥', title: 'Heating boric acid, step by step', desc: 'Put the products of heating boric acid in the order in which they form as the temperature rises.', type: 'order',
        items: [
          'Orthoboric acid, H₃BO₃ (white flaky crystals at room temperature)',
          'Metaboric acid, HBO₂ (at about 373 K)',
          'Tetraboric acid, H₂B₄O₇ (at about 413 K)',
          'Boric anhydride, B₂O₃ (at red heat, a glassy mass)'
        ],
        done: 'Right: H₃BO₃ → HBO₂ → H₂B₄O₇ → B₂O₃, losing water at every step.'
      }
    ],
    quiz: [
      { t: 'MCQ', topic: 'trends', q: 'Which of the following group 13 elements is a metalloid?', o: ['Aluminium', 'Boron', 'Thallium', 'Indium'], a: 1, why: 'Boron is the only metalloid of group 13; aluminium, gallium, indium and thallium are metals.' },
      { t: 'MCQ', topic: 'trends', q: 'The elements of group 13 are also called', o: ['tetragens', 'pnictogens', 'icosagens', 'chalcogens'], a: 2, why: 'Group 13 elements are icosagens (boron forms icosahedral B₁₂ clusters); group 14 are tetragens, 15 pnictogens, 16 chalcogens.' },
      { t: 'MCQ', topic: 'inert', q: 'The stability of the +1 oxidation state increases in the sequence', o: ['Al &lt; Ga &lt; In &lt; Tl', 'Tl &lt; In &lt; Ga &lt; Al', 'In &lt; Tl &lt; Ga &lt; Al', 'Ga &lt; In &lt; Al &lt; Tl'], a: 0, why: 'The inert pair effect grows down the group, so the +1 state is least stable for Al and most stable for Tl (book-back).' },
      { t: 'MCQ', topic: 'anomal', q: 'Boron shows a diagonal relationship with', o: ['aluminium', 'carbon', 'silicon', 'beryllium'], a: 2, why: 'Boron and silicon (period 3, group 14) have similar charge-to-radius ratios and electronegativities: both are metalloids with acidic oxides and covalent hydrides.' },
      { t: 'MCQ', topic: 'boron', q: 'Metal borides (and boron itself, as boron-10) are used in nuclear reactors as', o: ['moderators', 'control rods and shields', 'fuel', 'coolants'], a: 1, why: 'Boron-10 absorbs neutrons strongly, so borides are used in control rods and as shields.' },
      { t: 'MCQ', topic: 'boron', q: 'The most abundant metal in the earth’s crust is', o: ['iron', 'sodium', 'calcium', 'aluminium'], a: 3, why: 'Aluminium is the most abundant metal (and third most abundant element) in the earth’s crust.' },
      { t: 'MCQ', topic: 'boron', q: 'Duralumin is an alloy of', o: ['Al, Cu, Mn and Mg', 'Al, Zn and Sn', 'Al and Ni only', 'Cu, Zn and Ni'], a: 0, why: 'Duralumin is aluminium with copper, manganese and magnesium: light and strong, used in aircraft.' },
      { t: 'MCQ', topic: 'borax', q: 'An aqueous solution of borax is', o: ['neutral', 'acidic', 'basic', 'amphoteric'], a: 2, why: 'Borax is a salt of a weak acid and a strong base: Na₂B₄O₇ + 7H₂O → 4H₃BO₃ + 2NaOH, so the solution is basic.' },
      { t: 'MCQ', topic: 'boric', q: 'Boric acid is an acid because its molecule', o: ['contains a replaceable H⁺ ion', 'gives up a proton', 'accepts OH⁻ from water, releasing a proton', 'combines with a proton from a water molecule'], a: 2, why: 'B(OH)₃ is a Lewis acid: B(OH)₃ + 2H₂O ⇌ [B(OH)₄]⁻ + H₃O⁺.' },
      { t: 'MCQ', topic: 'boric', q: 'Boric acid heated at about 373 K gives', o: ['metaboric acid', 'tetraboric acid', 'boric anhydride', 'borax'], a: 0, why: 'H₃BO₃ → HBO₂ + H₂O at 373 K; tetraboric acid forms at 413 K and B₂O₃ at red heat.' },
      { t: 'MCQ', topic: 'diborane', q: 'The total number of electrons in the two banana bonds of diborane is', o: ['2', '4', '6', '12'], a: 1, why: 'Each B–H–B bridge is a 3-centre 2-electron bond; two bridges hold 4 electrons.' },
      { t: 'MCQ', topic: 'diborane', q: 'Which of the following is not a borane?', o: ['B₂H₆', 'B₄H₁₀', 'B₅H₉', 'B₃H₆'], a: 3, why: 'B₂H₆, B₄H₁₀ and B₅H₉ are known boranes; B₃H₆ is not.' },
      { t: 'MCQ', topic: 'halides', q: 'Fluoroboric acid contains', o: ['HF and BF₃ molecules', 'H⁺ and [BF₄]⁻ ions', 'H₃O⁺ and BF₃', 'H⁺ and F⁻ ions only'], a: 1, why: 'HBF₄ is a strong acid made of H⁺ (as H₃O⁺ in water) and the tetrahedral [BF₄]⁻ ion.' },
      { t: 'MCQ', topic: 'halides', q: 'AlF₃ is insoluble in HF but dissolves when KF is added, forming', o: ['AlH₃', 'K[AlF₄]', 'K₃[AlF₆]', 'KAlO₂'], a: 2, why: 'Fluoride ions complete the coordination of aluminium: AlF₃ + 3KF → K₃[AlF₆] (book-back).' },
      { t: 'MCQ', topic: 'alums', q: 'Burnt alum is', o: ['Al₂O₃', 'K₂SO₄·Al₂(SO₄)₃·24H₂O', 'Al₂(SO₄)₃·18H₂O', 'anhydrous K₂SO₄·Al₂(SO₄)₃'], a: 3, why: 'At about 475 K potash alum loses all 24 molecules of water and swells into a porous mass called burnt alum.' },
      { t: 'MCQ', topic: 'catenation', q: 'Which of these group 14 elements does not show catenation?', o: ['Si', 'Sn', 'Ge', 'Pb'], a: 3, why: 'The Pb–Pb bond is very weak, so lead shows practically no catenation (book-back).' },
      { t: 'MCQ', topic: 'catenation', q: 'The oxidation state of carbon in its hydrides such as CH₄ is', o: ['+4', '−4', '+2', '+3'], a: 1, why: 'H is +1, so in CH₄ carbon is −4.' },
      { t: 'MCQ', topic: 'allotropes', q: 'The hybridisation of carbon in C₆₀ is', o: ['sp', 'sp³', 'sp²', 'sp³d'], a: 2, why: 'Each carbon in buckminsterfullerene forms three σ bonds and shares in a delocalised π system: sp².' },
      { t: 'MCQ', topic: 'allotropes', q: 'Which of the following is not sp² hybridised?', o: ['graphite', 'graphene', 'fullerene', 'dry ice'], a: 3, why: 'Dry ice is solid CO₂, a linear molecule with sp carbon.' },
      { t: 'MCQ', topic: 'allotropes', q: 'The geometry around each carbon atom in diamond is', o: ['tetrahedral', 'trigonal planar', 'linear', 'octahedral'], a: 0, why: 'Each carbon is sp³ and bonded to four others at 109.5°.' },
      { t: 'MCQ', topic: 'allotropes', q: 'The thermodynamically most stable form of carbon is', o: ['diamond', 'graphite', 'fullerene', 'carbon nanotube'], a: 1, why: 'Graphite is the most stable allotrope at normal temperature and pressure.' },
      { t: 'MCQ', topic: 'oxides', q: 'Pure carbon monoxide is prepared in the laboratory by', o: ['warming formic acid with conc. H₂SO₄', 'treating CaCO₃ with dilute HCl', 'burning carbon in excess oxygen', 'passing CO₂ over burning magnesium'], a: 0, why: 'HCOOH → CO + H₂O; concentrated H₂SO₄ removes the water.' },
      { t: 'MCQ', topic: 'oxides', q: 'The Fischer–Tropsch synthesis converts', o: ['CO₂ and water into glucose', 'CO and H₂ into hydrocarbons', 'CO and Cl₂ into phosgene', 'CO and Ni into Ni(CO)₄'], a: 1, why: 'CO and H₂ over Fe or Co at 500 to 700 K and below 50 atm give alkanes and alkenes.' },
      { t: 'MCQ', topic: 'silicones', q: 'The repeating unit in a silicone is', o: ['SiO₂', '[SiO₄]⁴⁻', 'R₂SiO', 'R₂SiO₂'], a: 2, why: 'Silicones are polymers of R₂SiO units with an Si–O–Si backbone.' },
      { t: 'MCQ', topic: 'silicones', q: 'Which of these is not a monomer for a high-molecular-mass silicone polymer?', o: ['Me₃SiCl', 'PhSiCl₃', 'MeSiCl₃', 'Me₂SiCl₂'], a: 0, why: 'Me₃SiCl gives Me₃SiOH with only one OH group; it can only stop a chain, not extend it.' },
      { t: 'MCQ', topic: 'silicates', q: 'The basic structural unit of all silicates is', o: ['SiO₂', '[SiO₄]⁴⁻', '[SiO₃]²⁻', '[Si₂O₇]⁶⁻'], a: 1, why: 'Every silicate is built from [SiO₄]⁴⁻ tetrahedra linked in different ways.' },
      { t: 'MCQ', topic: 'silicates', q: 'Asbestos is an example of a', o: ['sheet silicate', 'cyclic silicate', 'orthosilicate', 'double-chain silicate'], a: 3, why: 'Asbestos is an amphibole, (Si₄O₁₁)ₙ⁶ⁿ⁻, with two linked chains: fibrous and non-combustible.' },
      { t: 'AR', topic: 'alums', as: 'An aqueous solution of potash alum is acidic.', re: 'Aluminium sulphate present in it is hydrolysed in water.', a: 0, why: 'Both are true and R explains A: Al³⁺ + 3H₂O ⇌ Al(OH)₃ + 3H⁺ makes the solution acidic.' },
      { t: 'AR', topic: 'boric', as: 'Boric acid is a strong tribasic acid.', re: 'Boric acid has three OH groups in its molecule.', a: 3, why: 'A is false: boric acid is a weak monobasic acid that accepts OH⁻. R is true: B(OH)₃ has three OH groups, but they do not ionise.' },
      { t: 'AR', topic: 'allotropes', as: 'Graphite is a good conductor of electricity.', re: 'Graphite is the thermodynamically most stable allotrope of carbon.', a: 1, why: 'Both are true, but stability does not explain conduction. Graphite conducts because its π electrons are delocalised over each layer.' },
      { t: 'AR', topic: 'silicones', as: 'SiCl₄ is readily hydrolysed by water but CCl₄ is not.', re: 'Silicon has vacant 3d orbitals that can accept a lone pair from water; carbon has no d orbitals.', a: 0, why: 'Both are true and R explains A: water attacks silicon through its empty 3d orbitals; carbon cannot expand beyond four bonds.' },
      { t: 'AR', topic: 'oxides', as: 'Carbon monoxide is a good reducing agent.', re: 'Carbon in CO is in its highest oxidation state, +4.', a: 2, why: 'A is true. R is false: carbon in CO is +2, which is why it can be oxidised to +4 (CO₂) while reducing metal oxides.' },
      { t: 'SA', m: 2, topic: 'inert', q: 'What is the inert pair effect? Give one example.', sol: '<p>In the heavier p-block elements the ns² electrons are reluctant to take part in bonding, because they are poorly shielded by the intervening d and f electrons and are held tightly by the nucleus. So the oxidation state two less than the group valency becomes more stable down the group.</p><p>Example: in group 13, Tl⁺ is more stable than Tl³⁺; TlCl₃ decomposes to TlCl and Cl₂. (Pb²⁺ over Pb⁴⁺ in group 14 is another.)</p>' },
      { t: 'SA', m: 2, topic: 'borax', q: 'Give any four uses of borax.', sol: '<ol><li>In the borax bead test to identify coloured metal ions.</li><li>In making optical and borosilicate (hard, heat-resistant) glass.</li><li>As a flux in soldering and brazing (it dissolves metal oxide films).</li><li>In making enamels and pottery glazes, and as a preservative.</li></ol>' },
      { t: 'SA', m: 2, topic: 'diborane', q: 'Write a short note on hydroboration.', sol: '<p>Diborane adds across the C=C double bond of an alkene in ether at room temperature to give a trialkylborane: B₂H₆ + 6RCH=CHR → 2B(RCH–CH₂R)₃. This addition of B–H across a multiple bond is called hydroboration.</p><p>Oxidation of the trialkylborane with H₂O₂ in alkali gives alcohols (anti-Markovnikov addition of water overall).</p>' },
      { t: 'SA', m: 2, topic: 'halides', q: 'Show that aluminium chloride is a Lewis acid.', sol: '<p>In AlCl₃, aluminium has only six electrons in its valence shell, so it can accept a pair of electrons.</p><p>With ammonia: AlCl₃ + NH₃ → Cl₃Al←NH₃. With chloride ion: AlCl₃ + Cl⁻ → [AlCl₄]⁻, which is how it catalyses Friedel–Crafts reactions. An electron-pair acceptor is a Lewis acid.</p>' },
      { t: 'SA', m: 2, topic: 'catenation', q: 'What is catenation? Give the conditions for an element to show catenation.', sol: '<p>Catenation is the ability of an element to form chains of its own atoms.</p><p>Conditions: (i) valency of at least two; (ii) ability to bond with itself; (iii) the bond with itself must be about as strong as its bonds with other atoms; (iv) kinetic inertness of the catenated compounds. Carbon meets all four best.</p>' },
      { t: 'SA', m: 2, topic: 'oxides', q: 'Write a short note on the Fischer–Tropsch synthesis.', sol: '<p>A mixture of CO and H₂ is passed over a metal catalyst (iron or cobalt) at 500 to 700 K and below 50 atm to give hydrocarbons:</p><p>nCO + (2n+1)H₂ → CₙH₂ₙ₊₂ + nH₂O (alkanes); nCO + 2nH₂ → CₙH₂ₙ + nH₂O (alkenes). It is used to make synthetic liquid fuels.</p>' },
      { t: 'SA', m: 2, topic: 'silicates', q: 'Write a note on zeolites.', sol: '<p>Zeolites are three-dimensional crystalline hydrated sodium aluminosilicates, Na₂O·Al₂O₃·xSiO₂·yH₂O (x = 2 to 10, y = 2 to 6), with a honeycomb framework of channels holding Na⁺ and water loosely.</p><p>Uses: molecular sieves (uniform pores), softening hard water by exchanging Na⁺ for Ca²⁺ and Mg²⁺, and as catalysts in the petrochemical industry (ZSM-5).</p>' },
      { t: 'SA', m: 3, topic: 'anomal', q: 'Describe the anomalous properties of boron.', sol: '<ol><li>Boron is a metalloid, while the other members of group 13 are metals.</li><li>It forms only covalent compounds: its small size and high ionisation enthalpy prevent the formation of B³⁺.</li><li>Its maximum covalency is four (no d orbitals), as in [BF₄]⁻; Al can reach six, as in [AlF₆]³⁻.</li><li>B₂O₃ is acidic, whereas Al₂O₃ is amphoteric.</li><li>Boron forms many stable covalent hydrides (boranes); the others form few or unstable hydrides.</li><li>It shows a diagonal relationship with silicon.</li></ol>' },
      { t: 'SA', m: 3, topic: 'diborane', q: 'Describe the structure of diborane.', sol: '<p>B₂H₆ has only 12 valence electrons, too few for eight ordinary bonds. Each boron is sp³ hybridised.</p><ol><li>Four terminal hydrogens lie in one plane with the two borons: four normal 2-centre 2-electron B–H bonds, 1.19 Å.</li><li>Two bridging hydrogens lie above and below this plane. Each forms a B–H–B bond in which one pair of electrons holds three atoms: a 3-centre 2-electron or <b>banana bond</b>, B–H 1.33 Å.</li><li>B–B distance 1.77 Å; H–B–H terminal angle about 122°, bridge angle about 97°. The four banana-bond electrons (two bonds) and eight terminal electrons make up the 12.</li></ol><p>(Draw the bridged structure with the two curved banana bonds.)</p>' },
      { t: 'SA', m: 3, topic: 'diborane', q: 'A is a hydride of the second-period alkali metal. B is a hydride of boron. A and B combine in ether to give C, a reducing agent. Identify A, B and C and write the equation.', sol: '<p>The second-period alkali metal is lithium, so A = lithium hydride, LiH. The common boron hydride is B = diborane, B₂H₆.</p><p>2LiH + B₂H₆ → 2LiBH₄ (in ether).</p><p>C = lithium borohydride, LiBH₄, a reducing agent used in organic chemistry.</p>' },
      { t: 'SA', m: 3, topic: 'allotropes', q: 'Compare the structures of graphite and diamond.', sol: '<ol><li>Graphite: each carbon is sp², bonded to three others in flat hexagonal layers, C–C 1.41 Å. Diamond: each carbon is sp³, bonded tetrahedrally to four others, C–C 1.54 Å, in a 3D network.</li><li>Graphite layers are 3.40 Å apart, held by weak van der Waals forces, so they slide: graphite is soft and a lubricant. Diamond has strong σ bonds in all directions: it is the hardest substance.</li><li>Graphite has delocalised π electrons in each layer and conducts electricity; diamond uses all four electrons in σ bonds and is an insulator.</li></ol>' },
      { t: 'SA', m: 3, topic: 'alums', q: 'How is potash alum prepared from alum stone? What happens when it is heated?', sol: '<p>Alum stone is treated with excess sulphuric acid: K₂SO₄·Al₂(SO₄)₃·4Al(OH)₃ + 6H₂SO₄ → K₂SO₄ + 3Al₂(SO₄)₃ + 12H₂O.</p><p>A calculated amount of K₂SO₄ is added and the solution crystallised: K₂SO₄ + Al₂(SO₄)₃ + 24H₂O → K₂SO₄·Al₂(SO₄)₃·24H₂O.</p><p>Heat: it melts at 365 K; at about 475 K it loses its water and swells into burnt alum; at red heat it decomposes: K₂SO₄·Al₂(SO₄)₃ → K₂SO₄ + Al₂O₃ + 3SO₃.</p>' },
      { t: 'SA', m: 3, topic: 'silicones', q: 'Complete the following and name the boron or silicon product: (a) SiCl₄ + C₂H₅OH → (b) B + NaOH (fused) → (c) H₂B₄O₇ heated strongly →', sol: '<p>(a) SiCl₄ + 4C₂H₅OH → Si(OC₂H₅)₄ + 4HCl: tetraethoxysilane.</p><p>(b) 2B + 6NaOH → 2Na₃BO₃ + 3H₂: sodium borate.</p><p>(c) H₂B₄O₇ → 2B₂O₃ + H₂O (red heat): boric anhydride, a glassy mass.</p>' },
      { t: 'SA', m: 5, topic: 'borax', q: 'How is borax prepared from colemanite? Write its action of heat, hydrolysis and reaction with hydrochloric acid, and give two uses.', sol: '<p><b>Preparation.</b> Finely powdered colemanite is boiled with sodium carbonate solution: Ca₂B₆O₁₁ + 2Na₂CO₃ → 2CaCO₃ + Na₂B₄O₇ + 2NaBO₂. CaCO₃ is filtered off and borax crystallises from the filtrate. CO₂ passed through the mother liquor converts the metaborate to more borax: 4NaBO₂ + CO₂ → Na₂B₄O₇ + Na₂CO₃.</p><p><b>Action of heat.</b> Na₂B₄O₇·10H₂O loses its water and swells; on stronger heating it fuses to a glassy bead: Na₂B₄O₇ → 2NaBO₂ + B₂O₃. The B₂O₃ forms coloured metaborates with metal oxides (borax bead test): CoO + B₂O₃ → Co(BO₂)₂ (blue).</p><p><b>Hydrolysis.</b> Na₂B₄O₇ + 7H₂O → 4H₃BO₃ + 2NaOH: the solution is alkaline.</p><p><b>With HCl.</b> Na₂B₄O₇ + 2HCl + 5H₂O → 2NaCl + 4H₃BO₃: boric acid crystallises.</p><p><b>Uses.</b> Borax bead test; borosilicate glass; flux in soldering and brazing; enamels and glazes.</p>' },
      { t: 'SA', m: 5, topic: 'oxides', q: 'Describe the preparation, properties and structure of carbon monoxide.', sol: '<p><b>Preparation.</b> (i) 2C + O₂ → 2CO (limited air). (ii) Laboratory: HCOOH → CO + H₂O with conc. H₂SO₄. (iii) Industrially as water gas, C + H₂O → CO + H₂, or producer gas (CO + N₂); CO is separated by absorbing it in CuCl solution under pressure.</p><p><b>Properties.</b> Colourless, odourless, poisonous (forms carboxyhaemoglobin). Burns with a blue flame: 2CO + O₂ → 2CO₂. Reducing agent: Fe₂O₃ + 3CO → 2Fe + 3CO₂. With chlorine: CO + Cl₂ → COCl₂ (phosgene). With hydrogen: CO + 2H₂ → CH₃OH; Fischer–Tropsch synthesis of hydrocarbons; oxo process. Forms metal carbonyls such as [Ni(CO)₄].</p><p><b>Structure.</b> Linear; one σ and two π bonds between C and O, C–O 1.128 Å; resonance hybrid of :C=O: and ⁻:C≡O:⁺.</p>' },
      { t: 'SA', m: 5, topic: 'silicones', q: 'What are silicones? How are they prepared? Give their properties and uses.', sol: '<p>Silicones are organosilicon polymers with the empirical formula R₂SiO, an Si–O–Si backbone with alkyl or aryl groups on silicon.</p><p><b>Preparation.</b> 2CH₃Cl + Si → (CH₃)₂SiCl₂ (Cu, 570 K). Hydrolysis: (CH₃)₂SiCl₂ + 2H₂O → (CH₃)₂Si(OH)₂ + 2HCl. Condensation: n(CH₃)₂Si(OH)₂ → [–(CH₃)₂Si–O–]ₙ + nH₂O. (CH₃)₃SiCl stops chains; CH₃SiCl₃ cross-links them.</p><p><b>Types.</b> Linear (oils, rubbers, resins), cyclic and cross-linked.</p><p><b>Properties.</b> Water repellent; thermally stable (high-temperature polymers); good electrical insulators; chemically inert; viscosity nearly independent of temperature.</p><p><b>Uses.</b> Low-temperature lubricants and vacuum pump oils; waterproofing fabrics; electrical insulation; heat- and weather-resistant paints and enamels.</p>' },
      { t: 'SA', m: 5, topic: 'silicates', q: 'Explain the different types of silicates with one example each.', sol: '<p>Silicates are built from [SiO₄]⁴⁻ tetrahedra; they are classified by the number of corners each tetrahedron shares.</p><ol><li><b>Ortho:</b> discrete [SiO₄]⁴⁻, none shared. Phenacite Be₂SiO₄, olivine.</li><li><b>Pyro:</b> two tetrahedra share one corner, [Si₂O₇]⁶⁻. Thortveitite Sc₂Si₂O₇.</li><li><b>Cyclic:</b> rings, each sharing two corners, (SiO₃)ₙ²ⁿ⁻. Beryl Be₃Al₂(SiO₃)₆.</li><li><b>Single chain (pyroxenes):</b> two corners shared in an open chain, (SiO₃)ₙ²ⁿ⁻. Spodumene LiAl(SiO₃)₂.</li><li><b>Double chain (amphiboles):</b> two chains linked, (Si₄O₁₁)ₙ⁶ⁿ⁻. Asbestos.</li><li><b>Sheet:</b> three corners shared, (Si₂O₅)ₙ²ⁿ⁻. Talc, mica.</li><li><b>Three-dimensional:</b> all four shared, (SiO₂)ₙ. Quartz; with Al replacing some Si, feldspar and zeolites.</li></ol><p>(Draw one tetrahedron, the pyro unit, a ring of three and a chain.)</p>' }
    ],
    cards: [
      ['Group 13 and 14 outer configuration', 'Group 13: ns² np¹ (icosagens). Group 14: ns² np² (tetragens).'],
      ['Inert pair effect', 'ns² pair stays out of bonding in heavy elements: Tl⁺, Pb²⁺, Bi³⁺ more stable than the group-valency state.'],
      ['Why Ga is smaller than Al', 'Poor shielding by the 3d electrons: the extra nuclear charge pulls the outer electrons in.'],
      ['Anomalous boron (three points)', 'Metalloid; only covalent compounds; maximum covalency 4; acidic B₂O₃; diagonal to Si.'],
      ['Borax formula', 'Na₂B₄O₇·10H₂O; anion [B₄O₅(OH)₄]²⁻; solution alkaline.'],
      ['Borax bead', 'Na₂B₄O₇ → 2NaBO₂ + B₂O₃; B₂O₃ + CoO gives blue Co(BO₂)₂.'],
      ['Boric acid as an acid', 'Weak monobasic Lewis acid: B(OH)₃ + 2H₂O ⇌ [B(OH)₄]⁻ + H₃O⁺.'],
      ['Heating boric acid', '373 K: HBO₂; 413 K: H₂B₄O₇; red heat: B₂O₃.'],
      ['Test for borate', 'Heat with ethanol and conc. H₂SO₄: ethyl borate burns with a green-edged flame.'],
      ['Diborane preparation', '2BF₃ + 6NaH → B₂H₆ + 6NaF (450 K); lab: 2NaBH₄ + I₂ → B₂H₆ + 2NaI + H₂.'],
      ['Diborane structure', '4 terminal B–H 1.19 Å (2c-2e) and 2 bridging B–H–B 1.33 Å (3c-2e, banana); B sp³; B–B 1.77 Å.'],
      ['Borazine', '3B₂H₆ + 6NH₃ → 2B₃N₃H₆ + 12H₂: inorganic benzene.'],
      ['BF₃', 'Trigonal planar, sp², electron deficient Lewis acid; F₃B←NH₃; hydrolysis gives HBF₄ (H⁺ and [BF₄]⁻).'],
      ['Anhydrous AlCl₃', 'McAfee: Al₂O₃ + 3C + 3Cl₂ → 2AlCl₃ + 3CO. Dimer Al₂Cl₆; Friedel–Crafts catalyst.'],
      ['Alum', 'M′₂SO₄·M″₂(SO₄)₃·24H₂O; potash alum M = 948; acidic solution; burnt alum at 475 K.'],
      ['Catenation order', 'C ≫ Si > Ge ≈ Sn > Pb; Pb shows practically none.'],
      ['Graphite numbers', 'sp²; C–C 1.41 Å; layers 3.40 Å apart; conducts; lubricant; most stable form.'],
      ['Diamond numbers', 'sp³; tetrahedral; C–C 1.54 Å; hardest; insulator.'],
      ['C₆₀', '20 hexagons + 12 pentagons; sp²; 1.44 Å single and 1.38 Å double bonds.'],
      ['Lab preparation of CO', 'HCOOH with conc. H₂SO₄: HCOOH → CO + H₂O.'],
      ['Fischer–Tropsch', 'CO + H₂ over Fe or Co, 500 to 700 K, below 50 atm: alkanes and alkenes.'],
      ['CO₂ facts', 'Linear, sp; 1.16 Å; critical temperature 31 °C; dry ice sublimes at −78 °C; Mg burns in it.'],
      ['SiCl₄ hydrolysis', 'SiCl₄ + 4H₂O → Si(OH)₄ + 4HCl; CCl₄ is not hydrolysed (no d orbitals on C).'],
      ['Silicone roles', 'R₃SiCl stops chains, R₂SiCl₂ builds chains, RSiCl₃ cross-links.'],
      ['Silicate anions', 'SiO₄⁴⁻, Si₂O₇⁶⁻, (SiO₃)ₙ²ⁿ⁻, (Si₄O₁₁)ₙ⁶ⁿ⁻, (Si₂O₅)ₙ²ⁿ⁻, (SiO₂)ₙ.'],
      ['Zeolite', 'Na₂O·Al₂O₃·xSiO₂·yH₂O; molecular sieve; Na₂Z + Ca²⁺ → CaZ + 2Na⁺ (softening).']
    ],
    exam: {
      intro: 'p-Block Elements I is a descriptive unit with a lot of reactions, but the paper asks it in a predictable way: a structure (diborane, graphite and diamond, CO and CO₂, silicates), a preparation-properties-uses answer (borax, boric acid, diborane, potash alum, silicones), and many one-markers on trends, hybridisation and names. Learn each compound as four parts and you can write any of these answers.',
      steps: [
        'Make a four-part card for every compound (preparation, properties, structure, uses) and learn the equations in the reaction sheet, balanced.',
        'Practise drawing diborane (with both banana bonds and all bond lengths), graphite, diamond, the BF₃ and Al₂Cl₆ shapes and the silicate units until you can draw each in under two minutes.',
        'For silicates, start from the rule: corners shared decide the class and the charge per silicon is 4 minus the corners shared. Every anion formula follows from this.',
        'For trend questions, give the trend and its reason together (for example, ionisation enthalpy of Ga is higher than expected because 3d electrons shield poorly).',
        'For “complete the reaction” and “identify A, B, C” questions, write the balanced equation and name every product.',
        'Do the balance lab and the stoichiometry calculator until you can get every equation right on the first try.'
      ],
      present: [
        'Write equations on their own lines with conditions over or beside the arrow (temperature, catalyst, concentrated or dilute).',
        'Label every structure: bond lengths, angles, hybridisation, and the 2c-2e or 3c-2e bonds in diborane.',
        'In 5-mark answers use short headings: Preparation, Properties, Structure, Uses.',
        'Underline the key word in reasons: “Lewis acid”, “inert pair”, “electron deficient”, “vacant d orbitals”.'
      ],
      traps: [
        'Calling boric acid a protonic or tribasic acid. It is a weak monobasic Lewis acid that accepts OH⁻.',
        'Saying diborane has two 2c-2e bridge bonds, or 6 electrons in the banana bonds. It has two 3c-2e bonds with 4 electrons in all.',
        'Writing the McAfee product as CO₂, or the reaction of alum with NH₄OH with 3Al(OH)₃. Balance: 3CO, and 2Al(OH)₃.',
        'Calling diamond the most stable allotrope, or CO₂ sp². Graphite is most stable; CO₂ carbon is sp.',
        'Treating R₃SiCl as a cross-linker. It is a chain stopper; RSiCl₃ cross-links.',
        'Writing the zeolite formula with NaO, or the basic silicate unit as [SiO₄]²⁻. Use Na₂O and [SiO₄]⁴⁻.'
      ],
      plan: [
        ['Day 1', 'General trends, anomalous boron and carbon, inert pair effect and allotropism; the trend sorting lab.'],
        ['Day 2', 'Boron, borax, boric acid and diborane with all equations and the diborane structure; the heating order and balance labs.'],
        ['Day 3', 'BF₃, AlCl₃ and alums; catenation, allotropes of carbon, CO and CO₂; the compound sorting lab and the calculator.'],
        ['Day 4', 'SiCl₄, silicones, silicates and zeolites with the silicate sorting and silicone order labs; then all practice questions and the memory cards.']
      ]
    }
  };
})();
