/* Chemistry Studio (TN Class 12), Unit 1 Metallurgy: tips and tricks page (drawn by renderTips in tnchemistry12_core.js). */
(function () {
  var F = window.TC12_FIG, C = F.C;
  function n(v) { return Math.round(v * 10) / 10; }
  function T(x, y, t, o) { return F.lab(x, y, t, o); }
  function box(x, y, w, h, fill, c, r) { return F.rect(x, y, w, h, { fill: fill || '#fff', c: c || C.navy, w: 1.3, r: r || 0 }); }

  // about: the four steps, top to bottom
  var ladder = (function () {
    var S = [['Concentrate', 'gangue out'], ['Convert', 'to the oxide'], ['Reduce', 'to the metal'], ['Refine', 'to pure metal']], s = '';
    S.forEach(function (t, i) {
      var y = 4 + i * 41;
      s += box(10, y, 110, 31, i === 3 ? C.or2 : C.f1, i === 3 ? C.or : C.navy, 8) + T(65, y + 10.5, t[0], { s: 11, b: 1, c: C.navy }) + T(65, y + 22.5, t[1], { s: 10, c: C.mut });
      if (i < 3) s += F.arrow(65, y + 32, 65, y + 40, { c: C.or, h: 5, w: 1.4 });
    });
    return F.svg(130, 162, s, 'the four steps of extraction from top to bottom: concentrate, convert, reduce, refine');
  })();

  // example: electrons in cyanide leaching
  var electrons = (function () {
    var s = '';
    s += box(4, 8, 50, 26, C.f1, C.navy, 6) + T(29, 21.5, '4 Au', { s: 12, b: 1, c: C.navy });
    s += box(80, 8, 50, 26, C.or2, C.or, 6) + T(105, 21.5, '4 Au⁺', { s: 12, b: 1, c: C.or });
    s += F.arrow(56, 21, 78, 21, { c: C.ink, h: 5, w: 1.3 });
    s += box(4, 92, 50, 26, C.f1, C.navy, 6) + T(29, 105.5, 'O₂', { s: 12, b: 1, c: C.navy });
    s += box(80, 92, 50, 26, C.ok2, C.ok, 6) + T(105, 105.5, '2 O²⁻', { s: 12, b: 1, c: C.ok });
    s += F.arrow(56, 105, 78, 105, { c: C.ink, h: 5, w: 1.3 });
    s += F.arrow(29, 36, 29, 90, { c: C.or, h: 6, w: 1.8 }) + T(36, 58, '4 e⁻', { s: 12, b: 1, a: 'start', c: C.or }) + T(36, 72, 'move', { s: 10, a: 'start', c: C.mut });
    s += T(105, 46, '1 e⁻ each', { s: 10, c: C.or }) + T(105, 82, '4 e⁻ per O₂', { s: 10, c: C.ok });
    return F.svg(136, 124, s, 'four gold atoms give four electrons to one oxygen molecule: four Au for each O2');
  })();

  // tip 1: ore type to method
  var chooser = (function () {
    var R = [['ZnS, PbS', 'froth flotation'], ['Fe₂O₃, SnO₂', 'gravity'], ['wolframite', 'magnetic'], ['Au, Ag, bauxite', 'leaching']], s = '';
    R.forEach(function (r, i) {
      var y = 6 + i * 30;
      s += box(4, y, 90, 22, '#fff', C.f3, 11) + T(49, y + 11.5, r[0], { s: 10, b: 1, c: C.ink });
      s += F.arrow(96, y + 11, 106, y + 11, { c: C.or, h: 5, w: 1.3 });
      s += box(108, y, 92, 22, C.f1, C.navy, 11) + T(154, y + 11.5, r[1], { s: 10, b: 1, c: C.navy });
    });
    return F.svg(204, 126, s, 'choosing a concentration method from the ore: sulphides by froth flotation, heavy oxides by gravity, wolframite by magnetic separation, gold, silver and bauxite by leaching');
  })();

  // tip 3: slopes from the gas count
  var slopes = (function () {
    var ox = 14, oy = 96, s = '';
    s += F.line(ox, oy, 104, oy, { c: C.mut, w: 1.2 }) + F.line(ox, oy, ox, 8, { c: C.mut, w: 1.2 });
    s += T(60, oy + 13, 'T', { s: 10, it: 1, c: C.mut }) + T(8, 52, 'ΔG°', { s: 10, c: C.mut, a: 'middle' }).replace('<text', '<text transform="rotate(-90 8 52)"');
    s += F.line(22, 74, 100, 30, { c: C.navy, w: 2.2 }) + T(106, 24, 'M → MO', { s: 10, b: 1, a: 'start', c: C.navy }) + T(106, 36, 'gas used: rises', { s: 10, a: 'start', c: C.navy });
    s += F.line(22, 60, 100, 60, { c: C.mut, w: 2.2 }) + T(106, 56, 'C → CO₂', { s: 10, b: 1, a: 'start', c: C.mut }) + T(106, 68, 'same: flat', { s: 10, a: 'start', c: C.mut });
    s += F.line(22, 46, 100, 88, { c: C.or, w: 2.2 }) + T(106, 84, 'C → CO', { s: 10, b: 1, a: 'start', c: C.or }) + T(106, 96, 'gas made: falls', { s: 10, a: 'start', c: C.or });
    return F.svg(190, 114, s, 'Ellingham slopes: metal to oxide rises, carbon to carbon dioxide is flat, carbon to carbon monoxide falls');
  })();

  // tip 4: the crossing point
  var crossing = (function () {
    var ox = 16, oy = 100, s = '', xc = 88, yc = 52;
    s += '<polygon points="' + xc + ',' + yc + ' 166,22 166,88" fill="' + C.ok2 + '"/>';
    s += F.line(ox, oy, 170, oy, { c: C.mut, w: 1.2 }) + F.line(ox, oy, ox, 8, { c: C.mut, w: 1.2 });
    s += F.line(20, 82, 166, 22, { c: C.ok, w: 2.2 }) + T(150, 14, 'Zn → ZnO', { s: 10, b: 1, c: C.ok });
    s += F.line(20, 18, 166, 88, { c: C.or, w: 2.2 }) + T(46, 14, 'C → CO', { s: 10, b: 1, c: C.or });
    s += F.line(xc, yc, xc, oy, { c: C.mut, w: 1, dash: 1 }) + '<circle cx="' + xc + '" cy="' + yc + '" r="3.4" fill="#fff" stroke="' + C.navy + '" stroke-width="1.6"/>';
    s += T(xc, oy + 12, '≈1200 K', { s: 10, b: 1, c: C.navy }) + T(140, 56, 'feasible', { s: 10, b: 1, c: C.ok });
    return F.svg(180, 118, s, 'the C to CO line crosses below the Zn to ZnO line at about 1200 K; above that, coke reduces zinc oxide');
  })();

  // tip 5: flux pairs
  var flux = (function () {
    var s = '';
    function row(y, g, gk, f, fk, slag) {
      return box(4, y, 56, 29, gk === 'acidic' ? C.or2 : C.f1, gk === 'acidic' ? C.or : C.navy, 6) + T(32, y + 9.5, g, { s: 11, b: 1, c: C.ink }) + T(32, y + 21.5, gk, { s: 10, c: C.mut }) +
        T(68, y + 14.5, '+', { s: 13, b: 1, c: C.ink }) +
        box(76, y, 56, 29, fk === 'acidic' ? C.or2 : C.f1, fk === 'acidic' ? C.or : C.navy, 6) + T(104, y + 9.5, f, { s: 11, b: 1, c: C.ink }) + T(104, y + 21.5, fk, { s: 10, c: C.mut }) +
        F.arrow(134, y + 14.5, 144, y + 14.5, { c: C.ink, h: 5, w: 1.2 }) + T(148, y + 15, slag, { s: 10.5, b: 1, a: 'start', c: C.ok });
    }
    s += T(32, 8, 'gangue', { s: 10, c: C.mut }) + T(104, 8, 'flux', { s: 10, c: C.mut }) + T(165, 8, 'slag', { s: 10, c: C.mut });
    s += row(16, 'SiO₂', 'acidic', 'CaO', 'basic', 'CaSiO₃') + row(58, 'FeO', 'basic', 'SiO₂', 'acidic', 'FeSiO₃');
    s += T(4, 100, 'iron: limestone flux', { s: 10, a: 'start', c: C.mut }) + T(4, 112, 'copper: silica flux', { s: 10, a: 'start', c: C.mut });
    return F.svg(196, 118, s, 'flux pairs: acidic silica with basic lime gives calcium silicate slag; basic ferrous oxide with acidic silica gives ferrous silicate slag');
  })();

  // tip 7: form cool, break hot
  var vapour = (function () {
    var s = '', base = 104, top = 14;
    function Y(t) { return base - (base - top) * Math.log(t / 300) / Math.log(2000 / 300); }
    function col(x, name, t1, t2, c) {
      var o = F.line(x, Y(t1), x, Y(t2), { c: c, w: 7 });
      o += '<circle cx="' + x + '" cy="' + n(Y(t1)) + '" r="5" fill="' + C.f1 + '" stroke="' + c + '" stroke-width="1.6"/><circle cx="' + x + '" cy="' + n(Y(t2)) + '" r="5" fill="' + C.or + '" stroke="' + c + '" stroke-width="1.6"/>';
      o += T(x + 9, Y(t1), t1 + ' K form', { s: 10, a: 'start', c: C.navy }) + T(x + 9, Y(t2), t2 + ' K break', { s: 10, b: 1, a: 'start', c: C.or });
      o += T(x, base + 12, name, { s: 10.5, b: 1, c: C.ink });
      return o;
    }
    s += col(22, 'Mond, Ni', 350, 460, C.navy) + col(108, 'van Arkel, Ti', 550, 1800, C.vio);
    return F.svg(186, 122, s, 'vapour phase refining: nickel carbonyl forms at 350 K and breaks at 460 K; titanium iodide forms at 550 K and breaks at 1800 K');
  })();

  // types: ways to reduce an oxide
  function mini(a, r, b, label) { return F.scheme([a, { a: '→', t: r }, b], { w: 128, h: 46, s: 12.5, label: label }); }

  window.TC12_TIPS = {
    id: 'u1',
    title: 'Metallurgy',
    tagline: 'Find the property, then the method',
    about: { text: 'Every metal goes through the same four steps: remove the gangue, turn the ore into an oxide, reduce the oxide, and purify the metal. At each step the method follows from one property of the ore or metal, and two principles (the Ellingham diagram and $\\Delta G^{\\circ} = -nFE^{\\circ}$) tell you which reduction will work.', fig: ladder },
    example: { text: 'Balance cyanide leaching by counting electrons. Each Au loses one electron; each O₂ gains four. So four Au go with one O₂, and each Au takes two CN⁻: 4Au + 8CN⁻ + O₂ + 2H₂O → 4[Au(CN)₂]⁻ + 4OH⁻. Check the charge: −8 on each side.', fig: electrons },
    remember: ['Sulphide ore: froth flotation, then roasting. Carbonate: calcination.', 'On the Ellingham diagram the lower line reduces the oxide above it.', '$\\Delta G^{\\circ} = -nFE^{\\circ}$: a positive $E^{\\circ}$ means feasible.', 'Refining: impure anode, pure cathode; volatile compounds form cool and break hot.'],
    tips: [
      { icon: 'search', col: 'navy', title: 'Read the ore, then pick the method', fig: chooser,
        how: 'Look at what the ore is before you choose. A sulphide floats in a froth, a heavy oxide settles in running water, a magnetic ore clings to the roller, and a metal that forms a soluble complex (or an amphoteric oxide) is leached.',
        ex: ['Galena, PbS: a sulphide, so froth flotation.', 'Tin stone with wolframite: wolframite is magnetic, so magnetic separation.', 'Bauxite: Al₂O₃ is amphoteric, so leaching with hot NaOH.'] },
      { icon: 'flame', col: 'or', title: 'Roast or calcine? Look at the anion',
        how: 'A sulphide has to take up oxygen to become an oxide, so it is <b>roasted</b> in excess air and gives SO₂. A carbonate or a hydrated ore only has to lose CO₂ or water, so it is <b>calcined</b> without air. The gas gives it away: SO₂ turns acidified K₂Cr₂O₇ green, CO₂ turns lime water milky.',
        ex: ['ZnS, a sulphide: 2ZnS + 3O₂ → 2ZnO + 2SO₂ (roasting).', 'Magnesite MgCO₃, a carbonate: MgCO₃ → MgO + CO₂ (calcination).', 'Limonite Fe₂O₃·3H₂O, hydrated: calcined, loses 3H₂O.'] },
      { icon: 'scale', col: 'vio', title: 'Ellingham slopes: count the gas', fig: slopes,
        how: 'The slope of each line is $-\\Delta S^{\\circ}$. Count the moles of gas on each side. Gas used up: $\\Delta S^{\\circ}$ is negative and the line rises. Gas made: the line falls. Same number: the line is flat. When the metal melts or boils, the line bends upward.',
        ex: ['2Zn + O₂ → 2ZnO: 1 mol gas → none; the line rises.', 'C + O₂ → CO₂: 1 → 1; almost flat.', '2C + O₂ → 2CO: 1 → 2; the line falls, so carbon gets better as it gets hotter.'] },
      { icon: 'target', col: 'ok', title: 'Find the crossing temperature', fig: crossing,
        how: 'A reduction becomes feasible where the reducing agent’s line drops below the metal’s line. Given $\\Delta H^{\\circ}$ and $\\Delta S^{\\circ}$ instead of a diagram, the crossing is at $T = \\frac{\\Delta H^{\\circ}}{\\Delta S^{\\circ}}$. Change kJ to J first.',
        ex: ['ZnO(s) + C(s) → Zn(g) + CO(g): ΔH° = +370 kJ mol⁻¹, ΔS° = +309 J K⁻¹ mol⁻¹', '$T = \\frac{370\\,000}{309} = 1197\\,\\text{K}$', 'So coke reduces ZnO above about 1200 K, just as the diagram shows.'] },
      { icon: 'swap', col: 'teal', title: 'Flux: opposites make slag', fig: flux,
        how: 'The flux is always the chemical opposite of the gangue, so that the two combine to a fusible slag. Acidic gangue (SiO₂) takes a basic flux (CaO from limestone); basic gangue (FeO) takes an acidic flux (SiO₂).',
        ex: ['Iron: CaCO₃ → CaO + CO₂, then CaO + SiO₂ → CaSiO₃.', 'Copper: FeO + SiO₂ → FeSiO₃.', 'The slag is lighter and floats on the molten metal.'] },
      { icon: 'bolt', col: 'amber', title: 'ΔG° from E° in one line',
        how: 'With F = 96500 C mol⁻¹, $\\Delta G^{\\circ}$ in kJ is just $-96.5 \\times n \\times E^{\\circ}$. A positive $E^{\\circ}$ always gives a negative $\\Delta G^{\\circ}$, so the reaction is feasible. Find $E^{\\circ}_{cell}$ as cathode minus anode first.',
        ex: ['Zn + Cu²⁺ → Zn²⁺ + Cu: $E^{\\circ} = 0.34 - (-0.76) = 1.10\\,\\text{V}$, n = 2', '$\\Delta G^{\\circ} = -96.5 \\times 2 \\times 1.10 = -212.3\\,\\text{kJ mol}^{-1}$', 'Negative, so zinc displaces copper from its solution.'] },
      { icon: 'layers', col: 'navy', title: 'Refining: one question, one method', fig: vapour,
        how: 'Ask what makes the metal different from its impurities. Low boiling point: distillation. Low melting point: liquation. Deposits from its salt solution: electrolysis. Needed ultra-pure: zone refining. Forms a volatile compound: vapour phase, formed cool and broken hot.',
        ex: ['Zinc (b.p. 1180 K): distillation. Tin (m.p. 505 K): liquation.', 'Nickel: Mond, Ni(CO)₄ forms at 350 K and breaks at 460 K.', 'Germanium for semiconductors: zone refining.'] }
    ],
    types: { title: 'Ways to reduce an oxide', items: [
      { name: 'Carbon (coke)', note: 'ZnO + C → Zn + CO', fig: mini('ZnO', 'C', 'Zn', 'zinc oxide reduced by carbon') },
      { name: 'Carbon monoxide', note: 'Fe₂O₃ + 3CO → 2Fe + 3CO₂', fig: mini('Fe₂O₃', 'CO', 'Fe', 'iron(III) oxide reduced by carbon monoxide') },
      { name: 'Aluminium', note: 'Cr₂O₃ + 2Al → 2Cr + Al₂O₃', fig: mini('Cr₂O₃', 'Al', 'Cr', 'chromium(III) oxide reduced by aluminium') },
      { name: 'Auto-reduction', note: 'HgS + O₂ → Hg + SO₂', fig: mini('HgS', 'O₂', 'Hg', 'cinnabar roasted straight to mercury') },
      { name: 'Electrolysis', note: 'Al₂O₃ in molten cryolite', fig: mini('Al₂O₃', 'e⁻', 'Al', 'alumina reduced by electrolysis') }
    ] },
    checklist: ['Write the name and formula of every ore in the table', 'Balance the cyanide, bauxite and copper equations with their conditions', 'Draw the Ellingham diagram with the C → CO, Fe → FeO and Al → Al₂O₃ lines', 'Learn the Mond and van Arkel temperatures in pairs', 'Draw and label the Hall–Héroult cell and the refining cell', 'Give one example for each refining method'],
    motto: 'Ore, oxide, metal, <b>pure</b>: four steps every time'
  };
})();
