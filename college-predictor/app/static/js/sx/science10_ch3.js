/* Science Studio (CBSE Class 10), Chapter 3 Metals and Non-metals: Quick sheet, Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   Scope: the rationalised NCERT chapter and the lesson page static/js/science10_ch3.js. Periodic classification, which the lesson page keeps
   as formative material, is not in the rationalised NCERT book and is left out here. Every equation is balanced; observations are NCERT's. */
(function () {
  var F = window.SX_FIG, C = F.C;
  var K = { cuso4: '#8fb8ee', feso4: '#cfeedd', cu: '#d9a066', fe: '#9aa6bf', rust: '#b5562a', red: '#e46a6a', blue: '#2a6be0', gold: '#f9c74f', mud: '#7a4a2a', oil: '#fff1d6' };
  var SERIES = ['K', 'Na', 'Ca', 'Mg', 'Al', 'Zn', 'Fe', 'Pb', 'H', 'Cu', 'Hg', 'Ag', 'Au'];
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function N(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 10, c: C.ink }, o || {})); }
  function r1(v) { return Math.round(v * 10) / 10; }
  function tube(x, y, w, h, o) {
    o = o || {}; var r = w / 2, by = y + h - r, ly = r1(y + h - h * (o.lv == null ? 0.55 : o.lv)), s = '';
    if (o.fill) s += '<path d="M' + x + ' ' + ly + ' L' + x + ' ' + by + ' A' + r + ' ' + r + ' 0 0 0 ' + (x + w) + ' ' + by + ' L' + (x + w) + ' ' + ly + ' Z" fill="' + o.fill + '"/>';
    return s + F.path('M' + (x - 2) + ' ' + y + ' L' + x + ' ' + (y + 2) + ' L' + x + ' ' + by + ' A' + r + ' ' + r + ' 0 0 0 ' + (x + w) + ' ' + by + ' L' + (x + w) + ' ' + (y + 2) + ' L' + (x + w + 2) + ' ' + y, { c: C.navy, w: 1.5 });
  }
  function bubbles(cx, y0, n) { var s = '', i; for (i = 0; i < n; i++) s += F.circ(cx + (i % 2 ? 3 : -3), y0 - i * 7, 2.2, { fill: '#ffffff', c: C.navy, w: 0.9 }); return s; }
  // the reactivity series as a ladder; o.br draws the extraction brackets, o.x the left of the boxes
  function ladder(o) {
    var x = o.x || 62, y0 = o.y || 12, dy = o.dy || 11.5, bw = 34, s = '';
    SERIES.forEach(function (m, i) {
      var y = y0 + i * dy, h = m === 'H';
      s += F.rect(x, y, bw, dy - 1.5, { fill: h ? '#ffffff' : (i < 5 ? C.or2 : i < 8 ? '#fff1d6' : C.f1), c: h ? C.mut : C.navy, w: 1, r: 2, dash: h }) + F.lab(x + bw / 2, y + (dy - 1.5) / 2 + 0.5, m, { s: 9, b: 1, c: h ? C.mut : C.navy });
    });
    var top = y0, bot = y0 + 13 * dy - 1.5;
    s += F.arrow(x - 10, bot, x - 10, top, { c: C.or, w: 1.6, h: 6 }) + N(x - 16, top + 5, 'more', { a: 'end', s: 9.5, b: 1, c: C.or }) + N(x - 16, top + 17, 'reactive', { a: 'end', s: 9.5, b: 1, c: C.or });
    if (o.br) {
      [[0, 4, 'electrolysis'], [5, 7, 'reduce with carbon'], [9, 10, 'heat ore in air'], [11, 12, 'found free']].forEach(function (g) {
        var a = y0 + g[0] * dy + 1, b = y0 + g[1] * dy + dy - 2.5, bx = x + bw + 6;
        s += F.path('M' + bx + ' ' + r1(a) + ' L' + (bx + 4) + ' ' + r1(a) + ' L' + (bx + 4) + ' ' + r1(b) + ' L' + bx + ' ' + r1(b), { c: C.mut, w: 1.1 }) + N(bx + 9, r1((a + b) / 2), g[2], { a: 'start', s: 9.5 });
      });
    } else {
      var hy = y0 + 8 * dy + (dy - 1.5) / 2;
      s += F.line(x + bw + 4, hy, x + bw + 14, hy, { c: C.mut, w: 1, dash: 1 }) + N(x + bw + 18, hy - 7, 'above H: give H₂', { a: 'start', s: 9 }) + N(x + bw + 18, hy + 6, 'with dilute acids', { a: 'start', s: 9 });
    }
    return s;
  }
  function figSeries(w, br) { return F.svg(w, 164, ladder({ x: 62, y: 12, dy: 11.5, br: br }), 'the reactivity series from potassium, the most reactive, through hydrogen to gold, the least reactive' + (br ? '; the top five are extracted by electrolysis, zinc, iron and lead by reduction with carbon, copper and mercury by heating the ore in air, and silver and gold are found free' : '')); }

  // ---- figures (each a function, so every place gets its own copy)
  function figProps() {
    var s = F.rect(14, 64, 70, 6, { fill: K.fe, c: C.ink, w: 1 }) + F.rect(36, 26, 26, 14, { fill: C.mut, c: C.ink, w: 1, r: 2 }) + F.line(62, 33, 84, 20, { c: K.mud, w: 3 }) + F.arrow(49, 44, 49, 58, { c: C.or, w: 1.3, h: 5 });
    s += F.path('M110 40 C110 22 150 22 150 40 C150 58 118 58 118 42 C118 30 142 30 142 42 C142 52 126 52 126 44', { c: K.cu, w: 2.4 }) + F.line(150, 40, 178, 40, { c: K.cu, w: 2.4 });
    s += N(49, 84, 'malleable: sheets') + N(144, 84, 'ductile: wires');
    return F.svg(196, 94, s, 'metals are malleable, so they can be beaten into thin sheets, and ductile, so they can be drawn into wires');
  }
  function figOxide() {
    var s = tube(36, 18, 22, 70, { fill: C.water, lv: 0.6 }) + F.rect(43, 26, 8, 30, { fill: K.blue, c: C.ink, w: 0.6 }) + tube(132, 18, 22, 70, { fill: C.water, lv: 0.6 }) + F.rect(139, 26, 8, 30, { fill: K.red, c: C.ink, w: 0.6 });
    s += T(47, 102, 'MgO in water', { s: 9.5 }) + N(47, 114, 'red litmus → blue') + T(143, 102, 'SO₂ in water', { s: 9.5, c: C.or }) + N(143, 114, 'blue litmus → red');
    return F.svg(196, 122, s, 'magnesium oxide in water turns red litmus blue, so metal oxides are basic; sulphur dioxide in water turns blue litmus red, so non-metal oxides are acidic');
  }
  function figWater() {
    return F.svg(196, 90, F.grid(6, 5, [70, 114], 16, [['reacts with', 'metals'], ['cold water', 'K, Na, Ca'], ['hot water', 'Mg'], ['steam only', 'Al, Zn, Fe'], ['no reaction', 'Pb, Cu, Ag, Au']], { s: 10 }), 'how metals react with water: potassium, sodium and calcium with cold water, magnesium with hot water, aluminium, zinc and iron with steam only, lead, copper, silver and gold not at all');
  }
  function figAcids() {
    var s = '';
    [['Mg', 4], ['Al', 3], ['Zn', 2], ['Fe', 1], ['Cu', 0]].forEach(function (m, i) {
      var x = 12 + i * 37; s += tube(x, 16, 18, 64, { fill: C.water, lv: 0.6 }) + F.rect(x + 5, 64, 8, 6, { fill: m[0] === 'Cu' ? K.cu : K.fe, c: C.ink, w: 0.7 }) + bubbles(x + 9, 58, m[1]) + T(x + 9, 94, m[0], { s: 10.5 });
    });
    return F.svg(196, 104, s, 'the same dilute hydrochloric acid with magnesium, aluminium, zinc, iron and copper: bubbling is fastest with magnesium and there is none with copper');
  }
  function figPractical() {
    return F.svg(200, 104, F.grid(5, 4, [40, 50, 50, 50], 16, [['', 'ZnSO₄', 'FeSO₄', 'CuSO₄'], ['Al', 'yes', 'yes', 'yes'], ['Zn', '', 'yes', 'yes'], ['Fe', 'no', '', 'yes'], ['Cu', 'no', 'no', '']], { s: 10 }) + N(100, 96, 'so Al > Zn > Fe > Cu', { b: 1, c: C.or }),
      'CBSE practical 3: aluminium displaces zinc, iron and copper; zinc displaces iron and copper; iron displaces only copper; copper displaces none, so aluminium is more reactive than zinc, then iron, then copper');
  }
  function shells(cx, cy, e, col, extra) {
    var s = F.circ(cx, cy, 5, { fill: col === C.or ? C.or2 : C.f2, c: col, w: 1.2 }), rs = [10, 17, 24];
    e.forEach(function (n, k) {
      s += F.circ(cx, cy, rs[k], { c: C.f3, w: 1 });
      for (var i = 0; i < n; i++) { var a = -Math.PI / 2 + i * 2 * Math.PI / (n === 2 ? 2 : 8); s += F.dot(cx + rs[k] * Math.cos(a), cy + rs[k] * Math.sin(a), col, 2.2); }
    });
    if (extra) { var a2 = -Math.PI / 2 + 7 * 2 * Math.PI / 8; s += F.circ(cx + 24 * Math.cos(a2), cy + 24 * Math.sin(a2), 2.4, { fill: '#ffffff', c: C.navy, w: 1.2 }); }
    return s;
  }
  function figIonic() {
    var s = shells(50, 48, [2, 8, 1], C.navy) + shells(158, 48, [2, 8, 7], C.ok, 1);
    s += F.curly(50, 23, 141, 31, { bow: -18, c: C.or }) + N(96, 8, 'one electron moves', { c: C.or, b: 1, s: 9.5 });
    s += T(50, 86, 'Na (2, 8, 1)', { s: 10 }) + T(158, 86, 'Cl (2, 8, 7)', { s: 10, c: C.ok }) + N(50, 100, '→ Na⁺ (2, 8)') + N(158, 100, '→ Cl⁻ (2, 8, 8)');
    return F.svg(208, 108, s, 'sodium (2, 8, 1) gives its one outer electron to chlorine (2, 8, 7); sodium becomes Na+ (2, 8) and chlorine becomes Cl- (2, 8, 8)');
  }
  function figZn() {
    var s = T(28, 22, 'ZnS', { s: 11 }) + T(28, 66, 'ZnCO₃', { s: 11 }) + T(120, 44, 'ZnO', { s: 11 }) + T(184, 44, 'Zn', { s: 11, c: C.or });
    s += F.arrow(50, 26, 100, 40, { c: C.navy, w: 1.4, h: 5 }) + F.arrow(54, 62, 100, 48, { c: C.navy, w: 1.4, h: 5 }) + F.arrow(140, 44, 170, 44, { c: C.or, w: 1.6, h: 6 });
    s += N(78, 18, 'roast', { s: 9.5 }) + N(80, 70, 'calcine', { s: 9.5 }) + N(155, 34, '+ C', { s: 9.5, b: 1 });
    return F.svg(200, 92, s + N(100, 86, 'roast sulphides, calcine carbonates'), 'zinc sulphide is roasted and zinc carbonate is calcined to give zinc oxide, which is reduced to zinc with carbon');
  }
  function figRefine() {
    var s = F.beakerFrag(30, 40, 140, 70, { fill: K.cuso4, level: 0.75 }) + F.rect(56, 30, 16, 66, { fill: '#c9925a', c: C.ink, w: 1 }) + F.rect(132, 30, 6, 66, { fill: K.cu, c: C.ink, w: 1 });
    s += '<ellipse cx="64" cy="104" rx="16" ry="3.5" fill="' + K.mud + '"/>' + F.path('M64 30 L64 20 L94 20', { c: C.ink, w: 1.2 }) + F.path('M106 20 L135 20 L135 30', { c: C.ink, w: 1.2 }) + F.cellSym(100, 20);
    s += F.arrow(78, 66, 124, 66, { c: C.or, w: 1.3, h: 5 }) + N(101, 58, 'Cu²⁺', { s: 9, b: 1, c: C.or });
    s += N(40, 124, 'impure anode') + N(152, 124, 'pure cathode') + N(100, 136, 'anode mud below the anode', { c: K.mud, b: 1, s: 9.5 });
    return F.svg(204, 144, s, 'electrolytic refining of copper: the impure copper anode dissolves, pure copper deposits on the thin cathode, and insoluble impurities settle below the anode as anode mud');
  }
  function figRustTest() {
    var s = tube(26, 18, 24, 84, { fill: C.water, lv: 0.4 }) + tube(88, 18, 24, 84, { fill: C.water, lv: 0.78 }) + F.rect(88, 29, 24, 8, { fill: K.oil, c: 'none', w: 0 }) + tube(150, 18, 24, 84, {});
    s += F.rect(26, 12, 24, 7, { fill: '#c9925a', c: C.ink, w: 1, r: 1 }) + F.rect(88, 12, 24, 7, { fill: '#c9925a', c: C.ink, w: 1, r: 1 }) + F.rect(150, 12, 24, 7, { fill: '#c9925a', c: C.ink, w: 1, r: 1 });
    [[37, 'r', 26], [99, '', 42], [161, '', 26]].forEach(function (n) { s += F.rect(n[0], n[2], 3, 76 - n[2], { fill: K.fe, c: C.ink, w: 0.6 }) + (n[1] ? '<ellipse cx="38.5" cy="60" rx="3" ry="5" fill="' + K.rust + '"/><ellipse cx="38.5" cy="42" rx="3" ry="4" fill="' + K.rust + '"/>' : ''); });
    s += '<path d="M151 86 L173 86 L173 90 A11 11 0 0 1 151 90 Z" fill="#ffffff" stroke="' + C.mut + '" stroke-width="0.7"/>' + F.dot(156, 84, C.f3, 2) + F.dot(163, 83, C.f3, 2) + F.dot(169, 84, C.f3, 2);
    s += T(38, 114, 'A', { s: 10.5 }) + T(100, 114, 'B', { s: 10.5 }) + T(162, 114, 'C', { s: 10.5 });
    s += N(38, 127, 'air + water', { s: 9.5 }) + N(100, 127, 'oil, no air', { s: 9.5 }) + N(162, 127, 'dry, no water', { s: 9.5 });
    s += N(38, 140, 'rusts', { b: 1, c: K.rust }) + N(100, 140, 'no rust', { b: 1, c: C.ok }) + N(162, 140, 'no rust', { b: 1, c: C.ok });
    return F.svg(200, 148, s, 'iron nails in three tubes: A in water open to air rusts; B in boiled distilled water under oil, so no air, does not rust; C over anhydrous calcium chloride, so no water, does not rust');
  }
  function figGold() {
    var cx = 60, cy = 48, r = 34, a = 2 * Math.PI * 2 / 24, x1 = cx + r * Math.sin(a), y1 = cy - r * Math.cos(a);
    var s = '<path d="M' + cx + ' ' + cy + ' L' + cx + ' ' + (cy - r) + ' A' + r + ' ' + r + ' 0 0 1 ' + r1(x1) + ' ' + r1(y1) + ' Z" fill="' + K.cu + '" stroke="' + C.navy + '" stroke-width="1.2"/>' +
      '<path d="M' + cx + ' ' + cy + ' L' + r1(x1) + ' ' + r1(y1) + ' A' + r + ' ' + r + ' 1 1 1 ' + cx + ' ' + (cy - r) + ' Z" fill="' + K.gold + '" stroke="' + C.navy + '" stroke-width="1.2"/>';
    s += T(150, 34, '22 parts gold', { s: 10, c: C.amber }) + T(150, 50, '2 parts Cu or Ag', { s: 10, c: K.mud }) + N(150, 70, '24 parts in all');
    return F.svg(206, 96, s + N(60, 90, '22 carat gold'), '22 carat gold is 22 parts gold and 2 parts copper or silver out of 24');
  }

  window.SX = {
    studio: 'science10', id: 'ch3',

    sheet: {
      title: 'Metals and Non-metals',
      sub: 'Properties, reactions with oxygen, water, acids and salts, the reactivity series, ionic compounds, extraction, refining, corrosion and alloys, on one page.',
      parts: [
        { name: 'Properties and reactions', panels: [
          { name: 'Physical properties', fig: figProps(),
            pts: ['Metals: lustrous, hard, malleable, ductile, sonorous, good conductors', 'Silver and copper conduct best; lead and mercury are poor conductors of heat', 'Gold is the most ductile: 1 g gives about 2 km of wire', 'Non-metals: dull, brittle, poor conductors; solids or gases'] },
          { name: 'Exceptions to remember',
            pts: ['Mercury is a liquid metal; bromine is a liquid non-metal', 'Na, K, Li are soft enough to cut with a knife; Ga and Cs melt on the palm', 'Iodine is a lustrous non-metal', 'Diamond (carbon) is the hardest natural substance; graphite conducts electricity'] },
          { name: 'With oxygen', fig: figOxide(), f: ['2Cu + O₂ → 2CuO (black)', '4Al + 3O₂ → 2Al₂O₃', 'Na₂O + H₂O → 2NaOH'],
            pts: ['Metal oxides are basic; Na₂O and K₂O dissolve to give alkalis', 'Na and K catch fire in air, so they are kept in kerosene', 'Mg burns with a dazzling white flame; Ag and Au do not react even when heated', 'Anodising thickens the protective oxide layer on aluminium'] },
          { name: 'Amphoteric oxides', f: ['Al₂O₃ + 6HCl → 2AlCl₃ + 3H₂O', 'Al₂O₃ + 2NaOH → 2NaAlO₂ + H₂O', 'ZnO + 2NaOH → Na₂ZnO₂ + H₂O'],
            pts: ['Al₂O₃ and ZnO react with both acids and bases to give salt and water', 'NaAlO₂ is sodium aluminate'] },
          { name: 'With water', fig: figWater(), f: ['2Na + 2H₂O → 2NaOH + H₂ + heat', 'Ca + 2H₂O → Ca(OH)₂ + H₂', 'Mg + 2H₂O → Mg(OH)₂ + H₂', '3Fe + 4H₂O → Fe₃O₄ + 4H₂'],
            pts: ['With Na and K the hydrogen catches fire', 'Ca and Mg float: hydrogen bubbles stick to them', '2Al + 3H₂O → Al₂O₃ + 3H₂ (steam)'] },
          { name: 'With dilute acids', fig: figAcids(), f: ['Mg + 2HCl → MgCl₂ + H₂'],
            pts: ['Rate of bubbling: Mg > Al > Zn > Fe; Cu does not react', 'Nitric acid oxidises the H₂ to water; only Mg and Mn give H₂ with very dilute HNO₃', 'Aqua regia: conc. HCl and conc. HNO₃ in the ratio 3 : 1; dissolves gold and platinum'] },
          { name: 'Displacement and the series', fig: figPractical(), f: ['Fe + CuSO₄ → FeSO₄ + Cu', 'Zn + FeSO₄ → ZnSO₄ + Fe', '2Al + 3CuSO₄ → Al₂(SO₄)₃ + 3Cu'],
            pts: ['K > Na > Ca > Mg > Al > Zn > Fe > Pb > H > Cu > Hg > Ag > Au', 'A metal displaces only metals below it', 'Metals above H give H₂ with dilute HCl'] }
        ] },
        { name: 'Bonding, extraction and corrosion', panels: [
          { name: 'Ionic bonds', fig: figIonic(), f: ['Na (2, 8, 1) → Na⁺ (2, 8) + e⁻', 'Cl (2, 8, 7) + e⁻ → Cl⁻ (2, 8, 8)', 'Mg (2, 8, 2) → Mg²⁺ (2, 8) + 2e⁻: MgCl₂'],
            pts: ['Metals lose electrons, non-metals gain them, to reach a noble gas configuration', 'The oppositely charged ions attract: an ionic (electrovalent) bond'] },
          { name: 'Ionic compounds',
            pts: ['Solid and hard but brittle', 'High melting and boiling points (NaCl melts at 1074 K)', 'Soluble in water, insoluble in kerosene and petrol', 'Conduct when molten or in solution, not as a solid: the ions must move'] },
          { name: 'Extraction by reactivity', fig: figSeries(214, 1), f: ['2HgS + 3O₂ → 2HgO + 2SO₂; 2HgO → 2Hg + O₂', '2Cu₂S + 3O₂ → 2Cu₂O + 2SO₂; 2Cu₂O + Cu₂S → 6Cu + SO₂'],
            pts: ['Ore: a mineral from which a metal is extracted profitably; gangue: its impurities', 'Na, Mg, Ca, Al: electrolysis of the molten chloride or oxide; Na at the cathode, Cl₂ at the anode'] },
          { name: 'Roasting, calcination, reduction', fig: figZn(), f: ['2ZnS + 3O₂ → 2ZnO + 2SO₂', 'ZnCO₃ → ZnO + CO₂', 'ZnO + C → Zn + CO', 'Fe₂O₃ + 2Al → 2Fe + Al₂O₃ + heat'],
            pts: ['Roasting: sulphide ore in excess air. Calcination: carbonate ore in limited air', 'Thermite reaction: molten iron joins railway tracks and cracked machine parts'] },
          { name: 'Electrolytic refining', fig: figRefine(),
            pts: ['Anode: impure metal. Cathode: thin strip of pure metal', 'Electrolyte: a salt solution of the metal (acidified CuSO₄ for copper)', 'Pure metal deposits on the cathode; impurities form anode mud'] },
          { name: 'Corrosion', fig: figRustTest(),
            pts: ['Silver turns black (silver sulphide); copper turns green (basic copper carbonate); iron gets brown flaky rust', 'Rusting needs both air and water', 'Prevent by painting, oiling, greasing, galvanising, chrome plating, anodising and alloying'] },
          { name: 'Alloys', fig: figGold(),
            pts: ['Steel: iron + a little carbon. Stainless steel: iron + nickel + chromium', 'Brass: Cu + Zn. Bronze: Cu + Sn. Solder: Pb + Sn. Amalgam: an alloy of mercury', 'Alloys conduct less and melt at lower temperatures than the pure metals'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['Higher in the series: reacts faster, displaces the ones below, needs a stronger method to extract', 'Roast sulphides, calcine carbonates', 'Galvanised iron is protected even if the zinc coat is broken'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Writing Fe₂O₃ for iron with steam: it is Fe₃O₄', 'Putting zinc above aluminium in the series', 'Saying NaCl conducts as a solid', 'Making the pure metal the anode in refining'] },
        { kind: 'key', title: 'Numbers to know', items: ['Aqua regia: HCl : HNO₃ = 3 : 1', 'NaCl melts at 1074 K', '22 carat gold: 22 parts gold, 2 parts Cu or Ag', 'Iron pillar near the Qutub Minar: more than 1600 years old'] }
      ]
    },

    tips: {
      title: 'Metals and Non-metals',
      tagline: 'Learn the reactivity series once and most of the chapter follows.',
      about: { text: 'Metals give away electrons and non-metals take them, so metals form basic oxides and positive ions while non-metals form acidic oxides and negative ions. How readily a metal gives electrons puts it in the <b>reactivity series</b>, and that one list tells you how it reacts with water and acids, which metals it can displace, and how it is extracted.', fig: figSeries(200, 0) },
      example: { text: 'Which pair gives a displacement reaction (NCERT exercise)? NaCl solution and copper, MgCl₂ solution and aluminium, FeSO₄ solution and silver, or AgNO₃ solution and copper? Only copper is above the metal in its partner salt in the last pair: Cu + 2AgNO₃ → Cu(NO₃)₂ + 2Ag. The solution turns blue and silver deposits on the copper.', fig: figPractical() },
      remember: ['K, Na, Ca, Mg, Al, Zn, Fe, Pb, H, Cu, Hg, Ag, Au', 'Metal oxides basic, non-metal oxides acidic, Al₂O₃ and ZnO amphoteric', 'Rusting needs both air and water'],
      tips: [
        { icon: 'layers', col: 'navy', title: 'A sentence for the series', how: 'Learn the order with a sentence whose words start like the metals: Please Send Cats, Monkeys And Zebras In Large Hired Cages Made Of Silver and Gold.', fig: figSeries(200, 0),
          ex: ['Please K, Send Na, Cats Ca, Monkeys Mg, And Al, Zebras Zn, In Fe, Large Pb', 'Hired H, Cages Cu, Made Hg, Silver Ag, Gold Au'] },
        { icon: 'swap', col: 'or', title: 'Displacement: look up', how: 'A free metal displaces another from its salt only if the free metal is higher in the series. Look for the free metal first.', fig: figPractical(),
          ex: ['Zn + CuSO₄ → ZnSO₄ + Cu: yes', 'Fe + ZnSO₄: no, iron is below zinc'] },
        { icon: 'drop', col: 'teal', title: 'Water ladder', how: 'Go down the series and the water must get hotter: cold water, then hot water, then steam, then no reaction at all.', fig: figWater(),
          ex: ['Mg: hot water gives Mg(OH)₂ + H₂', 'Fe: steam gives Fe₃O₄ + H₂, not Fe₂O₃'] },
        { icon: 'split', col: 'vio', title: 'Two-faced oxides', how: 'Aluminium and zinc oxides react with acids and with bases. With a base they give sodium aluminate or sodium zincate.',
          ex: ['Al₂O₃ + 2NaOH → 2NaAlO₂ + H₂O', 'ZnO + 2HCl → ZnCl₂ + H₂O'] },
        { icon: 'atom', col: 'ok', title: 'Dot and cross in three steps', how: 'Write each configuration, move the outer electrons of the metal to the non-metal until both have eight, then write the charges.', fig: figIonic(),
          ex: ['Mg (2, 8, 2) gives 1 electron to each of 2 Cl (2, 8, 7)', 'Mg²⁺ and 2Cl⁻: MgCl₂'] },
        { icon: 'flame', col: 'amber', title: 'Pick the extraction method', how: 'Top of the series: electrolysis. Middle: roast or calcine, then reduce with carbon. Low: heat the sulphide ore in air. Bottom: found free.', fig: figZn(),
          ex: ['Zinc from ZnCO₃: calcine, then ZnO + C → Zn + CO', 'Sodium: electrolysis of molten NaCl, Na at the cathode'] },
        { icon: 'battery', col: 'navy', title: 'Refining: impure is the anode', how: 'The impure metal dissolves at the anode and pure metal builds up on the cathode. Think: the anode gives, the cathode collects.', fig: figRefine(),
          ex: ['Copper: impure Cu anode, pure Cu cathode, acidified CuSO₄', 'Gold and silver impurities fall into the anode mud'] },
        { icon: 'check', col: 'or', title: 'Rust needs two things', how: 'Remove either air or water and iron does not rust. In the NCERT test only the nails with both air and water rust.', fig: figRustTest(),
          ex: ['Oil over boiled water: no air, no rust', 'Anhydrous CaCl₂: no moisture, no rust'] }
      ],
      types: { title: 'Common alloys', items: [
        { name: 'Stainless steel', note: 'Fe + Ni + Cr: does not rust' },
        { name: 'Brass', note: 'Cu + Zn' },
        { name: 'Bronze', note: 'Cu + Sn' },
        { name: 'Solder', note: 'Pb + Sn: low melting, joins wires' },
        { name: '22 carat gold', note: 'Au with Cu or Ag', fig: figGold() }
      ] },
      checklist: ['Can you write the reactivity series and use it to predict displacement?', 'Can you write equations for metals with oxygen, water, steam and dilute acid?', 'Can you draw the electron transfer in NaCl and MgCl₂?', 'Can you explain roasting, calcination, reduction and electrolytic refining with equations?', 'Can you describe the three-tube rusting experiment and five ways to prevent rusting?'],
      motto: 'Find the metal in the series, and the answer is half written.'
    },

    map: {
      title: 'Metals and Non-metals',
      theme: 'Reactivity decides how a metal behaves',
      big: 'Metals lose electrons and non-metals gain them. How easily a metal loses electrons fixes its place in the reactivity series, and that place decides how it reacts with oxygen, water and acids, which metals it displaces, the ionic compounds it forms, and how it is taken out of its ore.',
      hub: { name: 'The reactivity series', fig: figSeries(230, 1), f: ['K > Na > Ca > Mg > Al > Zn > Fe > Pb > H > Cu > Hg > Ag > Au', 'a metal displaces those below it'] },
      nodes: [
        { name: 'Physical properties', fig: figProps(), key: 'lustrous, malleable, ductile, conducting', note: 'Mercury, iodine, graphite and diamond are exceptions.' },
        { name: 'Oxides', fig: figOxide(), key: 'metal oxides basic, non-metal oxides acidic', note: 'Al₂O₃ and ZnO are amphoteric.' },
        { name: 'Water and acids', fig: figAcids(), key: 'metal + dilute acid → salt + H₂', note: 'Only metals above hydrogen do this.' },
        { name: 'Displacement', fig: figPractical(), key: 'Fe + CuSO₄ → FeSO₄ + Cu', note: 'CBSE practical 3: Al > Zn > Fe > Cu.' },
        { name: 'Ionic compounds', fig: figIonic(), key: 'Na⁺ (2, 8) and Cl⁻ (2, 8, 8)', note: 'High melting points; conduct when molten or dissolved.' },
        { name: 'Extraction', fig: figZn(), key: 'ZnO + C → Zn + CO', note: 'Electrolysis, carbon or heat alone, by position.' },
        { name: 'Refining', fig: figRefine(), key: 'impure anode, pure cathode', note: 'Impurities collect as anode mud.' },
        { name: 'Corrosion and alloys', fig: figRustTest(), key: 'rust needs air and water', note: 'Galvanising, painting and alloys protect iron.' }
      ],
      links: [[2, 3, 'the same order explains'], [1, 4, 'metal oxides are themselves'], [3, 5, 'reactive metals such as Al also reduce oxides in'], [5, 6, 'the impure metal then goes to'], [0, 7, 'mixing metals changes properties in'], [2, 7, 'slow reaction with air and water is']],
      flow: { title: 'How to answer a reactivity question', steps: ['Find each metal in the reactivity series', 'Higher metal: reacts faster and displaces the lower one', 'Below hydrogen: no H₂ from dilute acids', 'Write the balanced equation', 'Add what you see: colour change, deposit, bubbles'] },
      numbers: [['3 : 1', 'conc. HCl to conc. HNO₃ in aqua regia'], ['1074 K', 'melting point of NaCl'], ['2 km', 'wire from 1 g of gold'], ['22 : 2', 'gold to Cu or Ag in 22 carat gold'], ['1600 years', 'age of the iron pillar near the Qutub Minar']],
      connect: { before: ['Chapter 1: displacement and redox', 'Chapter 2: basic and acidic oxides'], after: ['Chapter 4: covalent bonding in carbon compounds'] }
    }
  };
})();
