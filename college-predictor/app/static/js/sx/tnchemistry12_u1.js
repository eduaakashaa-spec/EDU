/* Chemistry Studio (TN Class 12), Unit 1 Metallurgy: Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   Scope: the Tamil Nadu State Board +2 Chemistry textbook, Volume 1, Unit 1, as on the lesson page static/js/tnchemistry12_u1.js.
   The Quick sheet and Tips for this unit are tnchemistry12_sheet_u1.js and tnchemistry12_tips_u1.js; this map agrees with them.
   Ellingham lines use the same approximate fits as the lesson page (kJ per mole of O₂). Every figure is a function. Flat fills only. */
(function () {
  var F = window.SX_FIG, C = F.C, MELT = '#ffd9bd', GREY = '#9aa6bf';
  function n(v) { return Math.round(v * 10) / 10; }
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }

  // ---- figures (each a function: call it where it is shown)
  function figStages() {
    var s = F.rect(40, 4, 170, 22, { fill: MELT, c: C.navy, r: 3 }) + T(125, 15, 'Ore (mineral + gangue)', { s: 10.5 }), st = ['1 Concentration', '2 Conversion', '3 Reduction', '4 Refining'],
      pr = ['concentrated ore', 'metal oxide', 'crude metal', 'pure metal'], k, y;
    s += F.path('M125 26 L125 31 L62 31', { c: C.navy, w: 1.4 }) + F.arrow(62, 31, 62, 38, { c: C.navy, w: 1.4, h: 5 });
    for (k = 0; k < 4; k++) {
      y = 38 + k * 28;
      s += F.rect(8, y, 108, 20, { fill: C.f2, c: C.navy, r: 3 }) + T(62, y + 10, st[k], { s: 10.5 }) + F.arrow(118, y + 10, 140, y + 10, { c: C.or, w: 1.4, h: 5 }) + T(146, y + 10, pr[k], { a: 'start', c: C.or, s: 11 });
      if (k < 3) s += F.arrow(62, y + 20, 62, y + 28, { c: C.navy, w: 1.4, h: 5 });
    }
    return F.svg(256, 150, s, 'the four stages of extraction: the ore is concentrated, converted to the oxide, reduced to the crude metal and refined to the pure metal');
  }
  function figOres() {
    return F.svg(190, 112, F.ell(95, 58, 86, 50, C.f1) + T(95, 21, 'minerals') + F.ell(118, 66, 52, 30, C.or2, C.or) +
      T(118, 58, 'ores', { c: C.or }) + T(118, 74, 'Fe₂O₃, ZnS, PbS', { c: C.ink, s: 10, b: 0 }) + T(44, 60, 'FeS₂', { c: C.ink, s: 10.5, b: 0 }) + T(44, 74, 'not an ore', { c: C.mut, s: 9, b: 0 }),
      'every ore is a mineral, but not every mineral is an ore: iron pyrites FeS2 is a mineral of iron that is not used as an ore');
  }
  function figFroth() {
    var s = F.rect(30, 34, 112, 82, { fill: C.water, c: C.navy, w: 1.8 }), k;
    for (k = 0; k < 9; k++) s += F.circ(38 + k * 12.5, 42, 6, { fill: '#fff', c: C.f3, w: 1 });
    for (k = 0; k < 9; k++) s += F.circ(44 + k * 12.5, 52, 5, { fill: '#fff', c: C.f3, w: 1 });
    [[40, 43], [65, 41], [91, 44], [116, 42], [57, 52], [108, 51]].forEach(function (p) { s += F.dot(p[0], p[1], C.ink, 2.4); });
    [[44, 108], [60, 110], [78, 107], [100, 110], [118, 108], [132, 110], [70, 104], [124, 103]].forEach(function (p) { s += F.dot(p[0], p[1], GREY, 3.2); });
    s += F.line(86, 8, 86, 92, { c: C.ink, w: 2 }) + F.line(74, 92, 98, 92, { c: C.ink, w: 3 });
    s += F.arrow(4, 84, 30, 84, { c: C.navy, w: 1.4, h: 5 }) + T(12, 74, 'air', { s: 10 });
    s += F.arrow(144, 46, 156, 46, { c: C.or, w: 1.3, h: 5 }) + T(160, 40, 'froth', { a: 'start', s: 10, c: C.or }) + T(160, 52, 'with ore', { a: 'start', s: 10, c: C.or });
    s += F.arrow(144, 106, 156, 106, { c: C.mut, w: 1.3, h: 5 }) + T(160, 100, 'gangue', { a: 'start', s: 10, c: C.mut }) + T(160, 112, 'sinks', { a: 'start', s: 10, c: C.mut });
    s += T(93, 13, 'pine oil', { a: 'start', s: 10, b: 0, c: C.ink }) + T(93, 25, '+ xanthate', { a: 'start', s: 10, b: 0, c: C.ink });
    return F.svg(212, 124, s, 'froth flotation: air is blown through water with pine oil and a collector; the sulphide ore rises with the froth and the gangue sinks');
  }
  function figRoast() {
    function row(y, ore, cond, prod, gas, gc) {
      return F.block(6, y, 52, 22, ore) + F.arrow(62, y + 13, 126, y + 13, { c: C.or, w: 1.4, h: 5 }) + T(93, y + 3, cond, { s: 9.5, b: 0, c: C.mut }) +
        F.block(128, y, 44, 22, prod) + F.arrow(178, y + 18, 178, y + 2, { c: gc, w: 1.4, h: 5 }) + T(184, y + 10, gas, { a: 'start', s: 10.5, c: gc });
    }
    return F.svg(212, 96, T(6, 8, 'Roasting', { a: 'start', s: 10.5 }) + row(16, 'ZnS', 'excess air', 'ZnO', 'SO₂', C.bad) +
      T(6, 54, 'Calcination', { a: 'start', s: 10.5 }) + row(62, 'ZnCO₃', 'no air', 'ZnO', 'CO₂', C.navy),
      'roasting heats a sulphide ore in excess air and gives off sulphur dioxide; calcination heats a carbonate ore without air and gives off carbon dioxide; both give the oxide');
  }
  // the Ellingham lines of the lesson page, kJ per mole of O₂
  var ELL = {
    CO: function (t) { return -221 - 0.179 * t; },
    FeO: function (t) { return -544 + 0.138 * t; },
    ZnO: function (t) { return t <= 1180 ? -700.9 + 0.201 * t : -463.7 + 0.418 * (t - 1180); },
    Al: function (t) { return t <= 933 ? -1117 + 0.209 * t : -922 + 0.224 * (t - 933); }
  };
  function figEll() {
    var box = { x: [300, 1800], y: [-1150, -150], bx: 34, by: 10, bw: 160, bh: 112 };
    function px(t) { return box.bx + (t - 300) / 1500 * box.bw; }
    function py(g) { return box.by + box.bh - (g + 1150) / 1000 * box.bh; }
    function pl(f, c) { return F.plot(f, Object.assign({ c: c, w: 1.8 }, box)); }
    var tx = 1019;   // where 2C + O₂ → 2CO crosses 2Fe + O₂ → 2FeO on these lines
    return F.axes({ w: 200, h: 148, ox: 34, oy: 122, x: 'T (K)', y: 'ΔG° (per mol O₂)', label: 'Ellingham diagram: the lines for iron, zinc and aluminium oxides rise with temperature, the line for carbon to carbon monoxide falls and crosses the iron line near 1000 K',
      extra: pl(ELL.CO, C.or) + pl(ELL.FeO, C.navy) + pl(ELL.ZnO, C.ok) + pl(ELL.Al, C.ink) +
        F.line(px(tx), py(ELL.CO(tx)), px(tx), 122, { c: C.mut, w: 1, dash: 1 }) + F.dot(px(tx), py(ELL.CO(tx)), C.bad, 3.2) + T(px(tx) + 4, 114, '≈1000 K', { a: 'start', s: 9.5, c: C.bad }) +
        T(186, py(ELL.CO(1800)) + 10, 'C → CO', { a: 'end', s: 9.5, c: C.or }) + T(66, 33, 'Fe → FeO', { s: 9.5 }) +
        T(42, py(ELL.ZnO(300)) + 9, 'Zn → ZnO', { a: 'start', s: 9.5, c: C.ok }) + T(156, py(ELL.Al(1500)) + 12, 'Al → Al₂O₃', { s: 9.5, c: C.ink }) });
  }
  function figFurnace() {
    var s = F.poly([[66, 22], [104, 22], [122, 70], [114, 108], [56, 108], [48, 70]], { fill: C.f1 }) +
      F.rect(56, 108, 58, 18, { fill: MELT, c: C.navy, w: 1.6 }) + F.line(56, 117, 114, 117, { c: C.or, w: 1 });
    s += F.arrow(85, 4, 85, 20, { c: C.navy, w: 1.4, h: 5 }) + T(78, 6, 'ore, coke,', { a: 'end', s: 9.5, c: C.navy }) + T(78, 17, 'limestone', { a: 'end', s: 9.5, c: C.navy });
    s += F.arrow(104, 26, 124, 10, { c: C.mut, w: 1.3, h: 5 }) + T(128, 8, 'waste gases', { a: 'start', s: 9.5, c: C.mut, b: 0 });
    s += F.arrow(20, 100, 52, 100, { c: C.bad, w: 1.4, h: 5 }) + F.arrow(150, 100, 118, 100, { c: C.bad, w: 1.4, h: 5 }) + T(22, 90, 'hot air', { s: 9.5, c: C.bad }) + T(148, 90, 'hot air', { s: 9.5, c: C.bad });
    s += F.arrow(114, 112, 134, 112, { c: C.or, w: 1.3, h: 5 }) + T(138, 112, 'slag', { a: 'start', s: 10, c: C.or });
    s += F.arrow(56, 122, 36, 122, { c: C.ink, w: 1.3, h: 5 }) + T(32, 122, 'iron', { a: 'end', s: 10, c: C.ink });
    s += T(85, 48, 'Fe₂O₃ + CO', { s: 9, b: 0, c: C.ink }) + T(85, 60, '(upper zone)', { s: 8.5, b: 0, c: C.mut }) + T(85, 82, 'C + O₂', { s: 9.5, b: 0, c: C.ink }) + T(85, 95, '(hottest)', { s: 8.5, b: 0, c: C.mut });
    return F.svg(200, 132, s,
      'blast furnace: ore, coke and limestone go in at the top, hot air is blown in near the bottom, waste gases leave at the top, and slag floats on the molten iron at the bottom');
  }
  function figAl() {
    var s = F.rect(20, 36, 150, 80, { fill: '#5a6278', c: C.ink, w: 1.6, r: 3 }) + F.rect(28, 42, 134, 66, { fill: C.water, c: 'none', w: 0 }) +
      F.rect(28, 92, 134, 16, { fill: '#cfd6e4', c: 'none', w: 0 });
    [40, 78, 116].forEach(function (x) { s += F.rect(x, 18, 14, 46, { fill: '#3d3d3d', c: C.ink, w: 1 }) + F.line(x + 7, 8, x + 7, 18, { c: C.ink, w: 1.4 }); });
    s += F.line(47, 8, 123, 8, { c: C.ink, w: 1.4 }) + T(132, 8, '+', { s: 12, c: C.bad }) + T(136, 26, 'C anodes', { a: 'start', s: 9.5 });
    s += T(95, 78, 'Al₂O₃ in molten cryolite', { s: 9.5, c: C.ink }) + T(95, 100, 'molten Al', { s: 9.5, c: C.ink });
    s += T(95, 124, 'carbon lining: cathode (−)', { s: 9.5, c: C.navy });
    return F.svg(196, 132, s, 'electrolysis of alumina: carbon anodes dip into alumina dissolved in molten cryolite; aluminium collects on the carbon-lined cathode at the bottom');
  }
  function figRefine() {
    var s = F.beakerFrag(30, 30, 144, 84, { level: 0.78, fill: '#d6ecf6' });
    s += F.rect(46, 18, 16, 80, { fill: '#c98a4b', c: C.ink, w: 1.2 }) + F.rect(144, 18, 6, 80, { fill: '#e0a36b', c: C.ink, w: 1.2 });
    s += F.arrow(70, 60, 136, 60, { c: C.or, w: 1.5, h: 6 }) + T(103, 52, 'Cu²⁺', { s: 10.5, c: C.or });
    [[44, 108], [52, 110], [60, 108], [48, 104], [56, 104]].forEach(function (p) { s += F.dot(p[0], p[1], C.amber, 2.4); });
    s += T(54, 8, 'impure (+)', { s: 9.5 }) + T(147, 8, 'pure (−)', { s: 9.5 }) + T(103, 84, 'CuSO₄ + H₂SO₄', { s: 9.5, b: 0, c: C.ink });
    s += F.arrow(76, 124, 62, 112, { c: C.amber, w: 1.2, h: 4 }) + T(80, 125, 'anode mud', { a: 'start', s: 9.5, c: C.amber });
    return F.svg(200, 132, s, 'electrolytic refining of copper: the impure copper anode dissolves, copper ions move to the pure copper cathode, and Ag, Au and Pt fall as anode mud');
  }

  window.SX = {
    studio: 'tnchemistry12', id: 'u1',
    map: {
      title: 'Metallurgy',
      theme: 'From ore to pure metal in four stages',
      big: 'A metal is taken from its ore in four stages: the ore is concentrated, converted to the oxide, reduced to the crude metal and refined. Each method is chosen from a property of the ore or the metal, and two ideas decide the reduction: the Ellingham diagram ($\\Delta G^{\\circ}$ against $T$) and the electrochemical principle ($\\Delta G^{\\circ} = -nFE^{\\circ}$).',
      hub: { name: 'The four stages', fig: figStages(),
        f: ['$\\Delta G^{\\circ} = \\Delta H^{\\circ} - T\\Delta S^{\\circ}$', 'Reduction is feasible when $\\Delta G^{\\circ} \\lt 0$', '$\\Delta G^{\\circ} = -nFE^{\\circ}$'] },
      nodes: [
        { name: 'Minerals, ores and gangue', fig: figOres(), key: 'All ores are minerals; not all minerals are ores', note: 'Gangue is the earthy, rocky impurity; FeS₂ has too much sulphur to be an iron ore.' },
        { name: 'Concentration', fig: figFroth(), key: 'Froth flotation for sulphides', note: 'Pine oil froths, xanthate collects, NaCN depresses ZnS; gravity and magnetic separation too.' },
        { name: 'Leaching', key: '4Au + 8CN⁻ + O₂ + 2H₂O → 4[Au(CN)₂]⁻ + 4OH⁻', note: 'Zinc then displaces the gold; bauxite is leached with hot NaOH.' },
        { name: 'Roasting and calcination', fig: figRoast(), key: '2ZnS + 3O₂ → 2ZnO + 2SO₂', note: 'Sulphides are roasted in air; carbonates and hydrated ores are calcined.' },
        { name: 'Ellingham diagram', fig: figEll(), key: 'Slope $= -\\Delta S^{\\circ}$', note: 'The lower line reduces the oxide above it; coke reduces FeO above about 1000 K.' },
        { name: 'Smelting: iron', fig: figFurnace(), key: 'Fe₂O₃ + 3CO → 2Fe + 3CO₂', note: 'Limestone is the flux: CaO + SiO₂ → CaSiO₃, the slag.' },
        { name: 'Electrochemical principle', fig: figAl(), key: '2Al₂O₃ + 3C → 4Al + 3CO₂', note: 'No reducing agent is low enough for Al₂O₃, so it is electrolysed.' },
        { name: 'Refining', fig: figRefine(), key: 'Anode: Cu → Cu²⁺ + 2e⁻', note: 'Also distillation, liquation, zone refining, Mond (Ni) and van Arkel (Ti).' }
      ],
      links: [[0, 1, 'the gangue is removed by'], [1, 3, 'a sulphide concentrate is'], [2, 6, 'pure alumina from bauxite feeds'], [3, 4, 'which reducing agent works is read from'], [4, 5, 'coke below FeO above 1000 K gives'], [4, 6, 'no line below Al₂O₃ calls for'], [5, 7, 'the crude metal goes to'], [6, 7, 'the same electrolysis idea drives']],
      flow: { title: 'How to answer an extraction question', steps: ['Name the ore and write its formula', 'Choose the concentration method from a property: wetting, density, magnetism or a soluble complex', 'Roast a sulphide, calcine a carbonate or hydrated ore', 'Pick the reducing agent from the Ellingham diagram, or use electrolysis', 'Refine by the property that sets the metal apart, with its condition'] },
      numbers: [['about 1000 K', 'coke reduces FeO above this'], ['about 1200 K', 'coke reduces ZnO above this'], ['96500 C mol⁻¹', 'the Faraday, as the TN book rounds it'], ['about 98%', 'purity of blister copper'], ['350 K and 460 K', 'Ni(CO)₄ forms, then breaks down (Mond)'], ['about 8%', 'aluminium in the earth\'s crust, the most abundant metal']],
      connect: { before: ['Class 11: Gibbs free energy and redox reactions'], after: ['Unit 2: aluminium and its compounds', 'Unit 4: iron, copper and zinc as d-block metals', 'Unit 9: electrochemistry and $E^{\\circ}$'] }
    }
  };
})();
