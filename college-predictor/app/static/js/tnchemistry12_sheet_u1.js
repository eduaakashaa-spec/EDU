/* Chemistry Studio (TN Class 12), Unit 1 Metallurgy: quick-reference sheet (drawn by renderInfo in tnchemistry12_core.js). */
(function () {
  var F = window.TC12_FIG, C = F.C;
  function n(v) { return Math.round(v * 10) / 10; }
  function T(x, y, t, o) { return F.lab(x, y, t, o); }
  function box(x, y, w, h, fill, c, r) { return F.rect(x, y, w, h, { fill: fill || '#fff', c: c || C.navy, w: 1.3, r: r || 0 }); }
  function badge(x, y, k) { return '<circle cx="' + n(x) + '" cy="' + n(y) + '" r="7" fill="' + C.or + '"/>' + T(x, y + 0.5, String(k), { s: 10, b: 1, c: '#fff' }); }
  function bubble(x, y, r) { return '<circle cx="' + n(x) + '" cy="' + n(y) + '" r="' + r + '" fill="#ffffff" stroke="' + C.f3 + '" stroke-width="1"/>'; }

  // 1. the four stages of extraction
  var stages = (function () {
    var B = [[6, 24, 'Concentrate', 'remove gangue'], [102, 24, 'Convert', 'to the oxide'], [102, 88, 'Reduce', 'to crude metal'], [6, 88, 'Refine', 'to pure metal']], s = '';
    B.forEach(function (b, i) {
      s += box(b[0], b[1], 88, 36, i === 3 ? C.or2 : C.f1, i === 3 ? C.or : C.navy, 7);
      s += T(b[0] + 44, b[1] + 13, b[2], { s: 11, b: 1, c: C.navy }) + T(b[0] + 44, b[1] + 27, b[3], { s: 10, c: C.mut });
      s += badge(b[0] + 1, b[1] + 1, i + 1);
    });
    s += F.arrow(94, 42, 101, 42, { c: C.or, h: 6 }) + F.arrow(146, 61, 146, 87, { c: C.or, h: 6 }) + F.arrow(101, 106, 94, 106, { c: C.or, h: 6 });
    s += T(56, 9, 'mined ore + gangue', { s: 10, a: 'start', c: C.mut }) + F.arrow(50, 4, 50, 22, { c: C.mut, h: 5, w: 1.2 });
    return F.svg(196, 132, s, 'the four stages of extraction: concentration, conversion to the oxide, reduction and refining');
  })();

  // 2. froth flotation cell
  var froth = (function () {
    var s = '<rect x="12" y="44" width="92" height="76" fill="' + C.water + '"/>', i, j;
    for (j = 0; j < 2; j++) for (i = 0; i < 11; i++) s += bubble(17 + i * 8.2 + (j ? 4 : 0), 34 + j * 7, 4);
    [[25, 35], [42, 41], [58, 35], [75, 41], [91, 35], [34, 34]].forEach(function (p) { s += F.dot(p[0], p[1], C.ink, 1.9); });
    [[22, 115], [30, 113], [38, 116], [80, 115], [88, 113], [96, 116], [46, 114]].forEach(function (p) { s += F.dot(p[0], p[1], '#9a7650', 2.2); });
    s += F.path('M12 22 L12 120 L104 120 L104 22', { c: C.navy, w: 1.8 });
    s += F.line(58, 6, 58, 96, { c: C.mut, w: 2.6 }) + F.rect(46, 96, 24, 5, { fill: C.mut, c: C.mut, w: 1 });
    s += T(52, 10, 'air', { s: 10, b: 1, c: C.or, a: 'end' }) + F.arrow(64, 6, 64, 26, { c: C.or, h: 5, w: 1.3 });
    s += F.line(105, 37, 112, 37, { c: C.mut, w: 1 }) + T(114, 33, 'froth:', { s: 10, b: 1, a: 'start', c: C.navy }) + T(114, 45, 'ore floats', { s: 10, a: 'start', c: C.navy });
    s += F.line(105, 76, 112, 76, { c: C.mut, w: 1 }) + T(114, 72, 'pulp:', { s: 10, b: 1, a: 'start', c: C.ink }) + T(114, 84, 'water, oils', { s: 10, a: 'start', c: C.ink });
    s += F.line(105, 114, 112, 114, { c: C.mut, w: 1 }) + T(114, 110, 'gangue', { s: 10, b: 1, a: 'start', c: '#8a6440' }) + T(114, 122, 'sinks', { s: 10, a: 'start', c: '#8a6440' });
    return F.svg(166, 128, s, 'froth flotation: air is blown through the pulp, sulphide ore rises with the froth and the gangue sinks');
  })();

  // 3. magnetic separation
  var magnet = (function () {
    var s = '';
    s += F.line(18, 34, 96, 34, { c: C.ink, w: 1.6 }) + F.line(18, 58, 96, 58, { c: C.ink, w: 1.6 });
    s += F.circ(18, 46, 12, { fill: '#fff', c: C.ink, w: 1.6 }) + F.circ(96, 46, 12, { fill: C.or2, c: C.or, w: 1.8 }) + T(96, 46.5, 'N', { s: 11, b: 1, c: C.or });
    s += F.path('M30 6 L50 6 L44 22 L36 22 Z', { c: C.navy, w: 1.4, fill: C.f1 }) + T(56, 10, 'ore', { s: 10, b: 1, a: 'start', c: C.navy });
    [[40, 28], [52, 31], [64, 28], [76, 31]].forEach(function (p, i) { s += F.dot(p[0], p[1], i % 2 ? '#7a8597' : C.ink, 2.2); });
    // non-magnetic particles thrown off; magnetic ones cling and drop under the roller
    s += F.path('M108 40 Q132 46 140 98', { c: '#7a8597', w: 1.2, dash: 1 }) + F.path('M92 59 Q86 74 86 98', { c: C.ink, w: 1.2, dash: 1 });
    [[124, 48], [134, 66], [139, 84]].forEach(function (p) { s += F.dot(p[0], p[1], '#7a8597', 2.2); });
    [[89, 70], [86, 86]].forEach(function (p) { s += F.dot(p[0], p[1], C.ink, 2.2); });
    s += F.poly([[70, 112], [86, 100], [102, 112]], { fill: '#59617a', c: C.ink, w: 1.2 }) + F.poly([[124, 112], [140, 100], [156, 112]], { fill: '#c3cad8', c: C.mut, w: 1.2 });
    s += T(84, 123, 'wolframite', { s: 10, b: 1, c: C.ink }) + T(140, 135, 'tin stone', { s: 10, b: 1, c: C.mut });
    s += T(84, 135, 'magnetic', { s: 10, c: C.mut });
    return F.svg(164, 140, s, 'magnetic separation: wolframite clings to the magnetic roller and falls close to it, tin stone is thrown farther');
  })();

  // 4. cyanide leaching of gold, with oxidation states
  var leach = (function () {
    var s = '', R = [[6, 'gold in the ore', 'Au (0)'], [52, '[Au(CN)₂]⁻ (aq)', 'Au (+1)'], [98, 'pure gold', 'Au (0)']];
    R.forEach(function (r, i) {
      s += box(22, r[0], 92, 26, i === 1 ? C.or2 : C.f1, i === 1 ? C.or : C.navy, 6) + T(68, r[0] + 13.5, r[1], { s: 11, b: 1, c: C.navy });
      s += T(118, r[0] + 13.5, r[2], { s: 10, a: 'start', c: C.mut });
    });
    s += F.arrow(68, 33, 68, 51, { c: C.or, h: 6 }) + F.arrow(68, 79, 68, 97, { c: C.or, h: 6 });
    s += T(74, 42, 'NaCN + air (O₂)', { s: 10, a: 'start', c: C.ink }) + T(74, 88, 'zinc dust', { s: 10, a: 'start', c: C.ink });
    s += T(62, 42, 'oxidised', { s: 10, b: 1, a: 'end', c: C.or }) + T(62, 88, 'reduced', { s: 10, b: 1, a: 'end', c: C.ok });
    return F.svg(166, 130, s, 'cyanide leaching: gold is oxidised into the dicyanidoaurate complex and reduced back to gold by zinc');
  })();

  // 5. roasting and calcination side by side
  var roast = (function () {
    var s = '';
    function side(x, ore, gas, name, air, hot) {
      var c = x + 38, o = '';
      o += F.arrow(c, 50, c, 24, { c: C.mut, h: 6, w: 1.4 }) + T(c, 13, gas, { s: 12, b: 1, c: C.mut });
      o += box(x + 4, 52, 68, 30, hot, C.navy, 6) + T(c, 67.5, ore, { s: 12, b: 1, c: C.navy });
      o += T(c, 98, name, { s: 11, b: 1, c: C.navy }) + T(c, 112, air, { s: 10, c: air === 'no air' ? C.bad : C.ok });
      return o;
    }
    s += side(2, 'ZnS', 'SO₂', 'roasting', 'excess air', C.or2) + side(84, 'ZnCO₃', 'CO₂', 'calcination', 'no air', C.f1);
    s += F.line(83, 12, 83, 116, { c: C.f2, w: 1, dash: 1 });
    s += T(83, 126, 'both below the melting point', { s: 10, c: C.mut });
    return F.svg(166, 132, s, 'roasting heats a sulphide in excess air and gives SO2; calcination heats a carbonate without air and gives CO2');
  })();

  // 6. blast furnace with its zones
  var blast = (function () {
    var L = [[38, 20], [30, 44], [26, 94], [30, 110], [32, 130]], R = [[66, 20], [74, 44], [78, 94], [74, 110], [72, 130]], s = '';
    s += F.poly(L.concat(R.slice().reverse()), { fill: '#fff3ea', c: '#fff3ea', w: 0.1 });
    s += '<rect x="26" y="94" width="52" height="14" fill="#c9b98e"/>';
    s += '<polygon points="26,108 78,108 74,110 72,130 32,130 30,110" fill="#5b6785"/>';
    s += F.poly(L.concat(R.slice().reverse()), { fill: 'none', c: C.ink, w: 1.8 });
    s += '<rect x="0" y="94" width="25" height="40" fill="' + C.paper + '"/><rect x="79" y="94" width="20" height="40" fill="' + C.paper + '"/>';
    s += F.poly(L.concat(R.slice().reverse()), { fill: 'none', c: C.ink, w: 1.8 });
    s += T(52, 101.5, 'slag', { s: 10, b: 1, c: C.ink }) + T(52, 121, 'iron', { s: 10, b: 1, c: '#fff' });
    s += F.line(30, 48, 74, 48, { c: C.f3, w: 1, dash: 1 }) + F.line(27, 76, 77, 76, { c: C.f3, w: 1, dash: 1 });
    s += F.arrow(52, 2, 52, 18, { c: C.or, h: 5, w: 1.4 }) + T(58, 7, 'ore, coke, limestone', { s: 10, a: 'start', c: C.or });
    s += F.arrow(2, 90, 25, 90, { c: C.bad, h: 5, w: 1.6 }) + T(12, 82, 'air', { s: 10, b: 1, c: C.bad });
    var Z = [[30, '500–900 K', 'CO: Fe₂O₃ → FeO'], [60, '900–1500 K', 'CaO + SiO₂ → slag'], [88, '1500–2000 K', 'FeO + C → Fe']];
    Z.forEach(function (z) { s += T(84, z[0] - 6, z[1], { s: 10, b: 1, a: 'start', c: C.navy }) + T(84, z[0] + 7, z[2], { s: 10, a: 'start', c: C.ink }); });
    return F.svg(180, 134, s, 'blast furnace for iron: charge at the top, hot air at the tuyeres, three temperature zones, slag floating on molten iron');
  })();

  // 7. extraction of copper: pyrites to matte to blister copper
  var copper = (function () {
    var s = '', R = [[4, 'CuFeS₂'], [58, 'matte: Cu₂S + FeS'], [112, 'blister Cu (98%)']];
    R.forEach(function (r, i) { s += box(6, r[0], 112, 24, i === 2 ? C.or2 : C.f1, i === 2 ? C.or : C.navy, 6) + T(62, r[0] + 12.5, r[1], { s: 11, b: 1, c: C.navy }); });
    s += F.arrow(32, 29, 32, 57, { c: C.or, h: 6 }) + F.arrow(32, 83, 32, 111, { c: C.or, h: 6 });
    s += T(40, 38, 'roast, smelt', { s: 10, a: 'start', c: C.ink }) + T(40, 50, 'with SiO₂', { s: 10, a: 'start', c: C.ink });
    s += T(40, 92, 'converter,', { s: 10, a: 'start', c: C.ink }) + T(40, 104, 'blast of air', { s: 10, a: 'start', c: C.ink });
    s += F.arrow(112, 44, 132, 44, { c: C.mut, h: 5, w: 1.2 }) + T(136, 38, 'FeSiO₃', { s: 10, b: 1, a: 'start', c: C.mut }) + T(136, 50, 'slag', { s: 10, a: 'start', c: C.mut });
    s += F.arrow(112, 98, 132, 98, { c: C.mut, h: 5, w: 1.2 }) + T(136, 98, 'SO₂', { s: 10, b: 1, a: 'start', c: C.mut });
    return F.svg(180, 140, s, 'extraction of copper: copper pyrites to matte, iron removed as ferrous silicate slag, matte converted to blister copper');
  })();

  // 8. Ellingham diagram (lines from standard data, as in the unit)
  var elling = (function () {
    var ox = 36, oy = 118, x1 = 146, Tmax = 1800, gmin = -1160;
    function X(t) { return ox + (x1 - ox) * t / Tmax; }
    function Y(g) { return 10 + (oy - 10) * g / gmin; }
    var Ls = [
      { t: 'CO', c: C.or, g: function (t) { return -221 - 0.179 * t; } },
      { t: 'FeO', c: C.navy, g: function (t) { return -544 + 0.138 * t; } },
      { t: 'ZnO', c: C.ok, g: function (t) { return t <= 1180 ? -700.9 + 0.201 * t : -463.7 + 0.418 * (t - 1180); } },
      { t: 'Al₂O₃', c: C.vio, g: function (t) { return t <= 933 ? -1117 + 0.209 * t : -922 + 0.224 * (t - 933); } }
    ], s = '';
    s += F.line(ox, oy, x1 + 4, oy, { c: C.mut, w: 1.2 }) + F.line(ox, oy, ox, 8, { c: C.mut, w: 1.2 });
    s += T(ox - 4, Y(0), '0', { s: 10, a: 'end', c: C.mut });
    s += T(ox, oy + 13, '0', { s: 10, c: C.mut }) + T(x1 + 2, oy + 13, 'T / K', { s: 10, a: 'end', c: C.mut });
    s += '<text x="22" y="64" fill="' + C.mut + '" font-size="10" text-anchor="middle" transform="rotate(-90 22 64)">ΔG° (kJ per mol O₂)</text>';
    var off = { CO: 0, FeO: 3, ZnO: -3, 'Al₂O₃': 0 };
    Ls.forEach(function (l) {
      var d = '', k, t;
      for (k = 0; k <= 36; k++) { t = Tmax * k / 36; d += (k ? ' L' : 'M') + n(X(t)) + ' ' + n(Y(l.g(t))); }
      s += F.path(d, { c: l.c, w: 2 }) + T(x1 + 4, Y(l.g(Tmax)) + off[l.t], l.t, { s: 10, b: 1, a: 'start', c: l.c });
    });
    var tc = 1019, yc = Y(-221 - 0.179 * tc);
    s += F.line(X(tc), yc, X(tc), oy, { c: C.mut, w: 1, dash: 1 }) + '<circle cx="' + n(X(tc)) + '" cy="' + n(yc) + '" r="3.4" fill="#fff" stroke="' + C.or + '" stroke-width="1.6"/>';
    s += T(X(tc), oy + 13, '1000', { s: 10, b: 1, c: C.or });
    return F.svg(186, 136, s, 'Ellingham diagram: the C to CO line falls with temperature and crosses below the Fe to FeO line near 1000 K and the Zn to ZnO line near 1200 K; the Al2O3 line lies lowest');
  })();

  // 9. Hall-Heroult cell
  var hall = (function () {
    var s = '';
    s += F.rect(8, 40, 148, 84, { fill: '#5b6785', c: C.ink, w: 1.4, r: 4 });
    s += '<rect x="16" y="40" width="132" height="76" fill="#ffe7d1"/>';
    s += '<rect x="16" y="98" width="132" height="18" fill="#b9c2d3"/>';
    s += T(82, 107.5, 'molten Al', { s: 10, b: 1, c: C.navy });
    s += F.rect(24, 16, 22, 66, { fill: '#2e3445', c: C.ink, w: 1.2 }) + F.rect(118, 16, 22, 66, { fill: '#2e3445', c: C.ink, w: 1.2 });
    [[50, 72], [53, 62], [51, 52], [114, 70], [111, 60], [113, 50]].forEach(function (p) { s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="2.4" fill="#fff" stroke="' + C.mut + '" stroke-width=".9"/>'; });
    s += T(82, 8, 'carbon anodes (+)', { s: 10, b: 1, c: C.ink });
    s += T(82, 62, 'Al₂O₃ in', { s: 10, b: 1, c: C.or }) + T(82, 75, 'cryolite', { s: 10, b: 1, c: C.or });
    s += T(82, 133, 'carbon lining: cathode (−)', { s: 10, c: C.ink });
    return F.svg(164, 140, s, 'Hall-Heroult cell: carbon anodes dip into alumina dissolved in molten cryolite; molten aluminium collects on the carbon-lined cathode');
  })();

  // 10. electrolytic refining of copper
  var refine = (function () {
    var s = F.beakerFrag(18, 40, 120, 80, { level: 0.82, fill: '#d9ecff' });
    s += F.rect(36, 28, 14, 78, { fill: '#b86a3c', c: C.ink, w: 1.2 }) + F.rect(108, 28, 6, 78, { fill: '#d9a066', c: C.ink, w: 1.2 });
    s += F.path('M43 28 L43 14 L66 14', { c: C.ink, w: 1.3 }) + F.path('M86 14 L111 14 L111 28', { c: C.ink, w: 1.3 });
    s += F.line(70, 6, 70, 22, { c: C.ink, w: 1.6 }) + F.line(80, 10, 80, 18, { c: C.ink, w: 3 }) + F.line(66, 14, 70, 14, { c: C.ink, w: 1.3 }) + F.line(80, 14, 86, 14, { c: C.ink, w: 1.3 });
    s += T(31, 20, '+', { s: 13, b: 1, c: C.bad }) + T(122, 20, '−', { s: 13, b: 1, c: C.navy });
    s += F.arrow(54, 62, 104, 62, { c: C.or, h: 6 }) + T(79, 54, 'Cu²⁺', { s: 10, b: 1, c: C.or });
    s += T(79, 80, 'CuSO₄', { s: 10, c: C.navy }) + T(79, 92, '+ H₂SO₄', { s: 10, c: C.navy });
    [[34, 115], [40, 113], [46, 115], [52, 114], [38, 117], [49, 117]].forEach(function (p) { s += F.dot(p[0], p[1], '#8a6440', 1.8); });
    s += T(43, 130, 'impure Cu', { s: 10, b: 1, c: C.ink }) + T(116, 130, 'pure Cu', { s: 10, b: 1, c: C.ink });
    s += T(60, 112, 'mud', { s: 10, a: 'start', c: '#8a6440' });
    return F.svg(160, 136, s, 'electrolytic refining of copper: impure copper anode, pure copper cathode, copper ions move across, anode mud collects below the anode');
  })();

  // 11. zone refining
  var zone = (function () {
    var s = '', gid = F.uid();
    s += '<defs>' + F.lin(gid, [[0, '#dbe7fb'], [0.42, '#dbe7fb'], [0.47, '#ffb37a'], [0.58, '#ffb37a'], [0.63, '#e8eaf0'], [1, '#c3c8d4']]) + '</defs>';
    s += '<rect x="8" y="50" width="146" height="18" rx="4" fill="url(#' + gid + ')" stroke="' + C.navy + '" stroke-width="1.4"/>';
    s += F.rect(72, 42, 16, 6, { fill: C.bad, c: C.bad, w: 1 }) + F.rect(72, 70, 16, 6, { fill: C.bad, c: C.bad, w: 1 });
    [[132, 56], [140, 62], [147, 55], [136, 63], [145, 61]].forEach(function (p) { s += F.dot(p[0], p[1], C.ink, 1.7); });
    s += F.arrow(64, 28, 112, 28, { c: C.or, h: 6 }) + T(88, 16, 'heater moves', { s: 10, b: 1, c: C.or });
    s += T(36, 86, 'pure solid', { s: 10, b: 1, c: C.navy }) + T(80, 86, 'melt', { s: 10, b: 1, c: C.or }) + T(138, 86, 'impure', { s: 10, b: 1, c: C.ink }) + T(138, 98, 'end', { s: 10, b: 1, c: C.ink });
    s += T(80, 118, 'impurities stay in the melt', { s: 10, c: C.mut });
    return F.svg(162, 126, s, 'zone refining: a heater moves along the rod, the molten zone carries the impurities to one end');
  })();

  window.TC12_SHEET = {
    id: 'u1',
    title: 'Metallurgy',
    sub: 'From the mine to the pure metal: concentration, roasting and calcination, reduction, the Ellingham diagram, electrolysis and refining, with the reactions and conditions the board asks for.',
    parts: [
      {
        name: 'Ores, concentration and conversion',
        panels: [
          { name: 'Ores and the four stages', fig: stages,
            f: ['Al: bauxite Al₂O₃·nH₂O · Fe: haematite Fe₂O₃, magnetite Fe₃O₄, siderite FeCO₃', 'Cu: copper pyrites CuFeS₂, copper glance Cu₂S, cuprite Cu₂O', 'Zn: zinc blende ZnS, calamine ZnCO₃ · Pb: galena PbS', 'Ag: argentite Ag₂S · Hg: cinnabar HgS · Sn: tin stone SnO₂', '% Fe in Fe₂O₃ = 111.70 ÷ 159.70 × 100 = 69.94%'],
            pts: ['<b>Mineral</b>: a naturally occurring compound of the metal. <b>Ore</b>: a mineral from which the metal is extracted conveniently and economically. All ores are minerals, not all minerals are ores.', '<b>Gangue</b>: the earthy, rocky, siliceous impurities.', 'Sulphide ores go to froth flotation and roasting; carbonates and hydrated ores are calcined.', 'Iron pyrites FeS₂ is not used to make iron: too much sulphur.'] },
          { name: 'Froth flotation', given: 'sulphide ores', fig: froth,
            f: ['ZnS + 4NaCN → Na₂[Zn(CN)₄] + Na₂S (depressant)'],
            pts: ['Works on preferential wetting: the ore is wetted by oil and floats, the gangue is wetted by water and sinks.', 'Frother: pine oil. Collector: sodium ethyl xanthate. Depressant: NaCN.', 'In galena with ZnS, NaCN keeps ZnS down, so only PbS floats.'] },
          { name: 'Gravity and magnetic separation', fig: magnet,
            pts: ['<b>Gravity</b> (hydraulic wash): the heavy ore stays, the light gangue is washed away. For native gold, haematite and tin stone.', '<b>Magnetic</b>: wolframite (magnetic) is separated from tin stone (non-magnetic); chromite from siliceous gangue.', 'Choose by a difference in a property: density, magnetism or wetting.'] },
          { name: 'Leaching', given: 'the ore dissolves, the gangue does not', fig: leach,
            f: ['4Au + 8CN⁻ + O₂ + 2H₂O → 4[Au(CN)₂]⁻ + 4OH⁻', 'Zn + 2[Au(CN)₂]⁻ → [Zn(CN)₄]²⁻ + 2Au', 'Al₂O₃ + 2NaOH + 3H₂O → 2Na[Al(OH)₄] (hot, under pressure)', '2Na[Al(OH)₄] + 2CO₂ → Al₂O₃·3H₂O + 2NaHCO₃'],
            pts: ['Silver is leached and recovered with zinc in the same way.', 'Bauxite: Fe₂O₃ and TiO₂ stay behind as red mud. Ammonia leaching takes Ni, Cu, Co out as ammine complexes.', 'Acid leaching: 2ZnS + 2H₂SO₄ + O₂ → 2ZnSO₄ + 2S + 2H₂O.'] },
          { name: 'Roasting and calcination', given: 'ore to oxide', fig: roast,
            f: ['2ZnS + 3O₂ → 2ZnO + 2SO₂ (roasting)', '2PbS + 3O₂ → 2PbO + 2SO₂', 'ZnCO₃ → ZnO + CO₂ (calcination)', 'Fe₂O₃·3H₂O → Fe₂O₃ + 3H₂O'],
            pts: ['Roasting: excess air, sulphide ores; S, As and P are also burnt off as volatile oxides.', 'Calcination: no air (or a limited supply), carbonates and hydrated ores; the product is porous.'] }
        ]
      },
      {
        name: 'Reduction, principles and refining',
        panels: [
          { name: 'Reducing agents', given: 'oxide to metal',
            f: ['ZnO + C → Zn + CO (coke, above about 1200 K)', 'Cr₂O₃ + 2Al → 2Cr + Al₂O₃ (aluminothermic)', 'Ag₂O + H₂ → 2Ag + H₂O (hydrogen)', 'HgS + O₂ → Hg + SO₂ (auto-reduction)'],
            pts: ['<b>Smelting</b>: ore + reducing agent + flux, heated above the melting point of the metal; the gangue leaves as slag.', '<b>Flux</b>: acidic gangue (SiO₂) needs a basic flux (CaO); basic gangue (FeO) needs an acidic flux (SiO₂).'] },
          { name: 'Iron: the blast furnace', fig: blast,
            f: ['Fe₂O₃ + 3CO → 2Fe + 3CO₂', 'CaCO₃ → CaO + CO₂ ; CaO + SiO₂ → CaSiO₃', 'FeO + C → Fe + CO (hottest zone)'],
            pts: ['Coke is the fuel and, as C and CO, the reducing agent. Limestone is the basic flux.', 'The slag (CaSiO₃) is lighter and floats on the molten iron.'] },
          { name: 'Copper: matte to blister', fig: copper,
            f: ['2CuFeS₂ + O₂ → Cu₂S + 2FeS + SO₂', '2FeS + 3O₂ → 2FeO + 2SO₂ ; FeO + SiO₂ → FeSiO₃', '2Cu₂S + 3O₂ → 2Cu₂O + 2SO₂', '2Cu₂O + Cu₂S → 6Cu + SO₂ (auto-reduction)'],
            pts: ['Silica is the acidic flux: it removes iron as FeSiO₃ slag.', 'Blister copper is about 98% pure; escaping SO₂ leaves blisters.'] },
          { name: 'Ellingham diagram', given: 'thermodynamic principle', fig: elling,
            f: ['$\\Delta G^{\\circ} = \\Delta H^{\\circ} - T\\Delta S^{\\circ}$ ; slope $= -\\Delta S^{\\circ}$', 'Feasible above $T = \\frac{\\Delta H^{\\circ}}{\\Delta S^{\\circ}}$ (both positive)'],
            pts: ['An element reduces the oxide of any element whose line lies above its own (same T, per mole of O₂).', 'Only C → CO falls: coke reduces FeO above about 1000 K and ZnO above about 1200 K.', 'Limits: feasibility only, nothing about rate or other reactions; assumes equilibrium.'] },
          { name: 'Electrochemical principle: aluminium', fig: hall,
            f: ['$\\Delta G^{\\circ} = -nFE^{\\circ}$: feasible when $E^{\\circ} \\gt 0$', 'Cathode: Al³⁺ + 3e⁻ → Al', 'Anode: C + 2O²⁻ → CO₂ + 4e⁻', 'Overall: 2Al₂O₃ + 3C → 4Al + 3CO₂'],
            pts: ['About 20% Al₂O₃ in molten cryolite Na₃AlF₆ (with CaCl₂), above about 1270 K.', 'Cryolite lowers the melting point and raises the conductivity. The carbon anodes burn away.'] },
          { name: 'Electrolytic refining', fig: refine,
            f: ['Anode (impure): Cu → Cu²⁺ + 2e⁻', 'Cathode (pure): Cu²⁺ + 2e⁻ → Cu'],
            pts: ['Electrolyte: CuSO₄ with H₂SO₄ (silver: AgNO₃ with HNO₃).', 'Ag, Au, Pt fall as anode mud; Fe and Zn stay in solution.', 'Distillation: volatile Zn, Hg. Liquation: low-melting Sn, Pb, Bi.'] },
          { name: 'Zone and vapour phase refining', fig: zone,
            f: ['Ni + 4CO → Ni(CO)₄ (about 350 K)', 'Ni(CO)₄ → Ni + 4CO (about 460 K)', 'Ti + 2I₂ → TiI₄ (about 550 K)', 'TiI₄ → Ti + 2I₂ (tungsten filament, about 1800 K)'],
            pts: ['Zone refining: impurities are more soluble in the melt. For Ge, Si, Ga (semiconductors), in an inert gas.', 'Vapour phase needs a volatile compound that decomposes easily: Mond (Ni), van Arkel (Ti, Zr).'] }
        ]
      }
    ],
    boxes: [
      { kind: 'key', title: 'Facts to know cold', items: [
        'Frother pine oil, collector sodium ethyl xanthate, depressant NaCN.',
        'Coke reduces FeO above about 1000 K and ZnO above about 1200 K.',
        'Mond: Ni(CO)₄ forms at 350 K, breaks at 460 K. van Arkel: TiI₄ forms at 550 K, breaks at 1800 K.',
        'Cryolite lowers the melting point of alumina and makes the melt conduct.',
        'Uses: Al for aircraft and power cables, Zn for galvanising, Cu for wires, Au (with Cu) for jewellery.'] },
      { kind: 'trick', title: 'Memory tricks', items: [
        '<b>Pine Foams, Xanthate Catches, Cyanide Drowns</b>: frother, collector, depressant.',
        'Air in, SO₂ out: <b>roasting</b>. No air, CO₂ or water out: <b>calcination</b>.',
        '<b>Lower line wins</b>: on the Ellingham diagram the lower element reduces the oxide above it.',
        'Distil the low <b>boilers</b> (Zn, Hg); liquate the low <b>melters</b> (Sn, Pb, Bi).',
        '<b>Anode is eaten away</b>: impure metal at the anode, pure metal grows on the cathode.'] },
      { kind: 'tip', title: 'Exam tips', items: [
        'In a “role of” answer, name the job and give the equation: limestone is a flux, CaO + SiO₂ → CaSiO₃.',
        'Practise the four diagrams: froth flotation, blast furnace, Ellingham, electrolytic refining. Label every part.',
        'Write the temperature with every Mond, van Arkel and Ellingham answer; it carries a mark.',
        'In $\\Delta G^{\\circ} = -nFE^{\\circ}$ keep the minus sign and change J to kJ.'] },
      { kind: 'mistake', title: 'Common mistakes', items: [
        'Saying the gangue floats. The ore floats in the froth; the gangue sinks.',
        'Writing copper pyrites as Cu₂S. It is CuFeS₂; Cu₂S is copper glance.',
        'Calling limestone the reducing agent. It is the flux; coke and CO reduce.',
        'Making the impure metal the cathode. It is the anode.',
        'Writing [Au(CN)₄]⁻. Gold is +1 here: [Au(CN)₂]⁻.'] }
    ]
  };
})();
