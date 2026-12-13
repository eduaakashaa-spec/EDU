/* Chemistry Studio (Class 11), Chapter 7 Redox Reactions: Quick sheet, Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   Scope: the rationalised NCERT Class 11 chapter and CBSE 2025-26 Unit 7, as on the lesson page static/js/chemistry11_ch7.js.
   Every equation here was checked for atoms and charge; every oxidation number was worked from the formula. */
(function () {
  var F = window.SX_FIG, C = F.C, CU = '#d9a066', CUSO4 = '#d7e9fb', PINK = '#fbe3ef', PURPLE = '#6b4fd6';
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }

  // ---- figures (each a function, so every place gets its own copy)
  // zinc in copper sulphate solution
  function fZnCu() {
    var s = F.beakerFrag(30, 30, 90, 80, { level: 0.75, fill: CUSO4 }) + F.rect(68, 14, 14, 86, { fill: '#9aa6bf', c: C.ink, w: 1.2 }), k;
    for (k = 0; k < 6; k++) s += F.dot(66, 56 + k * 8, CU, 2.6) + F.dot(84, 60 + k * 8, CU, 2.6);
    s += F.arrow(86, 52, 104, 52, { c: C.or, w: 1.4, h: 5 }) + T(95, 43, '2e⁻', { s: 9.5, c: C.or });
    return F.svg(196, 124, s + T(75, 8, 'Zn', { s: 10.5 }) + T(160, 62, 'Cu²⁺(aq)', { s: 10 }) + T(160, 86, 'Cu forms', { s: 10, c: C.amber }) + T(98, 118, 'Zn → Zn²⁺ + 2e⁻', { s: 9.5, b: 0, c: C.ink }),
      'a zinc rod in copper sulphate solution: zinc gives electrons to copper ions and red-brown copper forms on the rod');
  }
  // oxidation number axis with the two directions
  function fOxRed() {
    var s = F.line(12, 52, 178, 52, { c: C.mut, w: 1.3 }), i;
    for (i = 0; i <= 8; i++) { var x = 20 + i * 18.75; s += F.line(x, 48, x, 56, { c: C.mut, w: 1 }) + F.lab(x, 65, i - 2 > 0 ? '+' + (i - 2) : i - 2 < 0 ? '−' + (2 - i) : '0', { s: 9, c: C.mut }); }
    s += F.arrow(30, 32, 160, 32, { c: C.or, w: 2, h: 7 }) + T(95, 18, 'oxidation: ON up, e⁻ lost', { s: 10, c: C.or });
    s += F.arrow(160, 80, 30, 80, { c: C.navy, w: 2, h: 7 }) + T(95, 94, 'reduction: ON down, e⁻ gained', { s: 10 });
    return F.svg(190, 104, s, 'an oxidation number line: moving up is oxidation and loss of electrons, moving down is reduction and gain of electrons');
  }
  function fHub() {
    var s = F.line(14, 75, 216, 75, { c: C.mut, w: 1.4 }), i;
    for (i = 0; i <= 8; i++) { var x = 25 + i * 22.5; s += F.line(x, 70, x, 80, { c: C.mut, w: 1 }) + F.lab(x, 89, i - 2 > 0 ? '+' + (i - 2) : i - 2 < 0 ? '−' + (2 - i) : '0', { s: 9.5, c: C.mut }); }
    s += T(115, 14, 'oxidation: ON rises, e⁻ lost', { s: 11, c: C.or }) + T(115, 30, 'the reducing agent is oxidised', { s: 10, b: 0, c: C.ink }) + F.arrow(30, 48, 200, 48, { c: C.or, w: 2.4, h: 8 });
    s += F.arrow(200, 106, 30, 106, { c: C.navy, w: 2.4, h: 8 }) + T(115, 122, 'reduction: ON falls, e⁻ gained', { s: 11 }) + T(115, 138, 'the oxidising agent is reduced', { s: 10, b: 0, c: C.ink });
    return F.svg(230, 150, s, 'the oxidation number line at the centre of the chapter: oxidation raises it, reduction lowers it, and the two always happen together');
  }
  // oxidation number from a formula, as tiles
  function fTile() {
    var s = '', el = [['K', '+1'], ['Mn', 'x'], ['O₄', '4(−2)']];
    el.forEach(function (e, i) { var x = 22 + i * 52; s += F.rect(x, 14, 44, 30, { fill: i === 1 ? C.or2 : C.f1, c: C.navy, w: 1.3, r: 4 }) + T(x + 22, 29, e[0], { s: 13 }) + T(x + 22, 58, e[1], { s: 10.5, c: i === 1 ? C.or : C.ink }); });
    return F.svg(190, 96, s + T(95, 82, '1 + x − 8 = 0, so x = +7', { s: 10.5, c: C.or }), 'oxidation number of manganese in KMnO4: plus 1 plus x plus 4 times minus 2 equals zero, so x is plus 7');
  }
  // the ladder of nitrogen oxidation states
  function fNladder() {
    var sp = [['NH₃', -3], ['N₂H₄', -2], ['NH₂OH', -1], ['N₂', 0], ['N₂O', 1], ['NO', 2], ['N₂O₃', 3], ['NO₂', 4], ['HNO₃', 5]], s = F.line(40, 10, 40, 120, { c: C.mut, w: 1.3 });
    sp.forEach(function (p) { var y = 115 - (p[1] + 3) * 12.5; s += F.dot(40, y, p[1] === 0 ? C.ok : C.navy, 2.8) + F.lab(32, y, p[1] > 0 ? '+' + p[1] : p[1] < 0 ? '−' + (-p[1]) : '0', { s: 9.5, c: C.mut, a: 'end' }) + F.lab(50, y, p[0], { s: 10, b: 1, c: C.navy, a: 'start' }); });
    s += F.arrow(132, 108, 132, 22, { c: C.or, w: 1.8, h: 6 }) + T(140, 64, 'oxidised', { s: 9.5, c: C.or, b: 0, a: 'start' });
    return F.svg(190, 126, s, 'nitrogen from minus 3 in ammonia to plus 5 in nitric acid: one element can show many oxidation numbers');
  }
  // tetrathionate: two S at +5, two at 0
  function fS4O6() {
    var S = [[30, 54], [74, 54], [116, 54], [160, 54]], s = '';
    s += F.bond(30, 54, 74, 54, 1, { gap: 8 }) + F.bond(74, 54, 116, 54, 1, { gap: 8 }) + F.bond(116, 54, 160, 54, 1, { gap: 8 });
    [[30, 22, 2], [30, 86, 2], [8, 54, 1], [160, 22, 2], [160, 86, 2], [182, 54, 1]].forEach(function (o) { s += F.bond(o[0] < 50 ? 30 : 160, 54, o[0], o[1], o[2], { gap: 8 }) + F.atom(o[0], o[1], 'O', { s: 12 }); });
    S.forEach(function (p) { s += F.atom(p[0], p[1], 'S', { c: C.amber }); });
    s += T(46, 40, '+5', { s: 10, c: C.or }) + T(74, 36, '0', { s: 10, c: C.ok }) + T(116, 36, '0', { s: 10, c: C.ok }) + T(144, 40, '+5', { s: 10, c: C.or });
    return F.svg(190, 112, s + T(95, 8, 'average +2.5', { s: 9.5, b: 0, c: C.mut }), 'the tetrathionate ion: the two outer sulfur atoms are plus 5, the two middle ones 0, an average of plus 2.5');
  }
  // CrO5: one oxide O and two peroxide groups
  function fCrO5() {
    var s = F.bond(95, 62, 95, 26, 2, { gap: 9 }) + F.bond(95, 62, 60, 44, 1, { gap: 9 }) + F.bond(95, 62, 60, 80, 1, { gap: 9 }) + F.bond(60, 44, 60, 80, 1, { gap: 8 }) +
      F.bond(95, 62, 130, 44, 1, { gap: 9 }) + F.bond(95, 62, 130, 80, 1, { gap: 9 }) + F.bond(130, 44, 130, 80, 1, { gap: 8 });
    s += F.atom(95, 62, 'Cr', { r: 10, c: C.vio }) + F.atom(95, 24, 'O', { s: 12 }) + F.atom(60, 44, 'O', { s: 12 }) + F.atom(60, 80, 'O', { s: 12 }) + F.atom(130, 44, 'O', { s: 12 }) + F.atom(130, 80, 'O', { s: 12 });
    s += T(116, 22, '−2', { s: 9.5, c: C.mut }) + T(40, 44, '−1', { s: 9.5, c: C.or }) + T(40, 80, '−1', { s: 9.5, c: C.or }) + T(150, 44, '−1', { s: 9.5, c: C.or }) + T(150, 80, '−1', { s: 9.5, c: C.or });
    return F.svg(190, 112, s + T(95, 104, 'Cr is +6, not +10', { s: 10, c: C.vio }), 'CrO5 has one oxide oxygen at minus 2 and two peroxide groups with oxygen at minus 1, so chromium is plus 6');
  }
  // four types of redox reaction
  function fTypes() {
    var cell = [['combination', 'A + B → AB', 'C + O₂ → CO₂', 52, 30], ['decomposition', 'AB → A + B', '2KClO₃ → 2KCl + 3O₂', 148, 30], ['displacement', 'A + BC → AC + B', 'Cl₂ + 2KI → 2KCl + I₂', 52, 88], ['disproportionation', 'X → X(up) + X(down)', '2H₂O₂ → 2H₂O + O₂', 148, 88]], s = '';
    s += F.line(100, 6, 100, 112, { c: C.f3, w: 1, dash: 1 }) + F.line(6, 59, 194, 59, { c: C.f3, w: 1, dash: 1 });
    cell.forEach(function (c, i) { s += T(c[3], c[4] - 15, c[0], { s: 9.5, c: [C.navy, C.teal, C.or, C.vio][i] }) + T(c[3], c[4], c[1], { s: 9.5, b: 0, c: C.ink }) + T(c[3], c[4] + 14, c[2], { s: 8.5, b: 0, c: C.mut }); });
    return F.svg(200, 118, s, 'the four types of redox reaction: combination, decomposition, displacement and disproportionation, each with an example');
  }
  // disproportionation of hydrogen peroxide
  function fDisp() {
    var s = F.dot(70, 56, C.navy, 4) + F.arrow(78, 52, 128, 28, { c: C.or, w: 1.8, h: 6 }) + F.arrow(78, 60, 128, 84, { c: C.navy, w: 1.8, h: 6 });
    s += T(38, 50, 'H₂O₂', { s: 11 }) + T(38, 66, '−1', { s: 10, c: C.mut }) + T(150, 22, 'O₂', { s: 11, c: C.or }) + T(150, 38, '0', { s: 10, c: C.mut }) + T(150, 82, 'H₂O', { s: 11 }) + T(150, 98, '−2', { s: 10, c: C.mut });
    s += T(88, 22, 'oxidised', { s: 9.5, c: C.or, b: 0 }) + T(88, 90, 'reduced', { s: 9.5, b: 0 });
    return F.svg(190, 120, s + T(95, 112, 'same element goes up and down', { s: 9.5, b: 0, c: C.mut }), 'hydrogen peroxide disproportionates: oxygen at minus 1 goes up to 0 in O2 and down to minus 2 in water');
  }
  // activity series of metals
  function fActivity() {
    var m = ['K', 'Na', 'Ca', 'Mg', 'Al', 'Zn', 'Fe', 'Pb', 'H', 'Cu', 'Ag', 'Au'], s = '';
    m.forEach(function (e, i) { s += F.lab(14 + i * 15.5, 40, e, { s: 10, b: 1, c: e === 'H' ? C.or : i < 8 ? C.navy : C.mut }); });
    s += F.arrow(170, 20, 24, 20, { c: C.ok, w: 1.6, h: 6 }) + T(97, 10, 'more reactive, stronger reducing agent', { s: 8.5, b: 0, c: C.ok });
    s += F.path('M8 52 V58 H122 V52', { c: C.navy, w: 1 }) + F.path('M150 52 V58 H190 V52', { c: C.mut, w: 1 }) + T(65, 68, 'displace H₂ from acids', { s: 9, b: 0, c: C.navy }) + T(170, 68, 'do not', { s: 9, b: 0, c: C.mut });
    return F.svg(196, 92, s + T(98, 84, 'each metal displaces those to its right', { s: 8.5, b: 0, c: C.ink }), 'the activity series: metals to the left of hydrogen displace it from dilute acids, and each metal displaces the ions of those to its right');
  }
  // halogen displacement order
  function fHalogen() {
    var h = ['F₂', 'Cl₂', 'Br₂', 'I₂'], s = '';
    h.forEach(function (e, i) { s += F.circ(30 + i * 44, 42, 15, { fill: ['#e9f6ee', '#e6f2d9', '#f6e3cf', '#ece4f7'][i], c: C.navy, w: 1.3 }) + T(30 + i * 44, 42, e, { s: 11 }); if (i < 3) s += T(52 + i * 44, 42, '>', { s: 11, c: C.mut }); });
    s += F.arrow(20, 72, 170, 72, { c: C.or, w: 1.6, h: 6 });
    return F.svg(196, 104, s + T(95, 86, 'oxidising power falls', { s: 9.5, b: 0, c: C.or }) + T(95, 100, 'Cl₂ + 2KI → 2KCl + I₂', { s: 9.5, b: 0, c: C.ink }), 'halogens in order of oxidising power, fluorine strongest: each displaces the halides below it');
  }
  // the oxidation-number method on the dichromate and sulphite reaction
  function fONbal() {
    var s = T(26, 56, 'Cr₂O₇²⁻', { s: 10.5 }) + T(56, 56, '+', { s: 10.5 }) + T(80, 56, '3SO₃²⁻', { s: 10.5 }) + F.arrow(104, 56, 122, 56, { c: C.navy, w: 1.4, h: 5 }) +
      T(140, 56, '2Cr³⁺', { s: 10.5 }) + T(162, 56, '+', { s: 10.5 }) + T(186, 56, '3SO₄²⁻', { s: 10.5 });
    s += F.path('M26 46 V32 H140 V46', { c: C.navy, w: 1.2 }) + T(83, 22, 'Cr +6 → +3: fall 3 × 2 = 6', { s: 9.5, c: C.navy, b: 0 });
    s += F.path('M80 66 V80 H186 V66', { c: C.or, w: 1.2 }) + T(133, 92, 'S +4 → +6: rise 2 × 3 = 6', { s: 9.5, c: C.or, b: 0 });
    return F.svg(210, 104, s, 'oxidation number method: chromium falls by 3 per atom, 6 per dichromate; sulfur rises by 2, so three sulphite ions are needed');
  }
  // half-reactions add, electrons cancel
  function fHalf() {
    var s = T(8, 22, 'oxidation', { s: 9.5, c: C.or, b: 0, a: 'start' }) + T(120, 22, 'Zn → Zn²⁺ + 2e⁻', { s: 11, c: C.or }) +
      T(8, 48, 'reduction', { s: 9.5, b: 0, a: 'start' }) + T(120, 48, 'Cu²⁺ + 2e⁻ → Cu', { s: 11 }) + F.line(66, 64, 174, 64, { c: C.ink, w: 1.2 }) +
      T(8, 82, 'overall', { s: 9.5, c: C.ok, b: 0, a: 'start' }) + T(120, 82, 'Zn + Cu²⁺ → Zn²⁺ + Cu', { s: 10, c: C.ok });
    return F.svg(190, 112, s + T(95, 104, 'electrons lost = electrons gained', { s: 9, b: 0, c: C.mut }), 'the oxidation and reduction half-reactions of zinc and copper ions add to the overall equation once the electrons are equal');
  }
  // the three fixes in acid and in base
  function fFixes() {
    return F.svg(196, 108, F.grid(2, 6, [60, 132], 24, [['step', 'what to add'], ['1. oxygen', 'H₂O where O is short'], ['2. hydrogen', 'H⁺ where H is short'], ['3. base only', 'OH⁻ to both sides (per H⁺)']], { s: 9 }),
      'balancing a half-reaction: oxygen with water, hydrogen with H plus ions, and in base add as many hydroxide ions as H plus ions to both sides');
  }
  // a permanganate titration
  function fBurette() {
    var s = F.rect(82, 6, 12, 62, { fill: '#fff', c: C.navy, w: 1.3 }) + F.rect(83, 7, 10, 34, { fill: PURPLE, c: 'none', w: 0 }) + F.path('M82 68 L86 80 L90 80 L94 68', { c: C.navy, w: 1.3, fill: '#fff' }) + F.line(88, 80, 88, 86, { c: PURPLE, w: 1.5 });
    s += F.poly([[84, 92], [92, 92], [92, 100], [116, 124], [60, 124], [84, 100]], { fill: '#fff', c: C.navy, w: 1.4 }) + F.poly([[72, 112], [104, 112], [116, 124], [60, 124]], { fill: PINK, c: 'none', w: 0 });
    return F.svg(190, 130, s + T(102, 24, 'KMnO₄', { s: 10.5, c: C.vio, a: 'start' }) + T(122, 112, 'Fe²⁺ in', { s: 9.5, b: 0, c: C.ink, a: 'start' }) + T(122, 124, 'dilute H₂SO₄', { s: 9.5, b: 0, c: C.ink, a: 'start' }) +
      T(8, 98, 'pale pink', { s: 9.5, c: '#c0508a', a: 'start' }) + T(8, 110, 'end point', { s: 9.5, b: 0, c: C.ink, a: 'start' }), 'potassium permanganate run from a burette into iron(II) in dilute sulphuric acid: the first lasting pale pink is the end point');
  }
  function fCell() { return F.cell({ an: 'Zn anode', cat: 'Cu cathode', e: 'V', extra: T(62, 104, 'Zn²⁺', { s: 10, b: 0, c: C.ink }) + T(139, 104, 'Cu²⁺', { s: 10, b: 0, c: C.ink }), label: 'a Daniell cell: zinc in zinc sulphate and copper in copper sulphate, joined by a wire and a salt bridge; electrons flow from zinc to copper' }); }
  // an equation tile for the types row
  function fEq(t, sub, label) { return F.svg(180, 56, T(90, 20, t, { s: 11 }) + T(90, 42, sub, { s: 9.5, b: 0, c: C.mut }), label); }

  window.SX = {
    studio: 'chemistry11', id: 'ch7',

    sheet: {
      title: 'Redox Reactions',
      sub: 'Oxidation and reduction, oxidation numbers, the four types of redox reaction, balancing by two methods, titrations and electrode processes, on one page.',
      parts: [
        { name: 'Oxidation, reduction and oxidation number', panels: [
          { name: 'The classical idea',
            pts: ['Oxidation: add oxygen or an electronegative element, or remove hydrogen or an electropositive element', 'Reduction: the reverse', '2Mg + O₂ → 2MgO (Mg oxidised); CuO + H₂ → Cu + H₂O (CuO reduced, H₂ oxidised)', 'Oxidation and reduction always happen together'] },
          { name: 'Redox as electron transfer', fig: fZnCu(), f: ['Oxidation: Zn → Zn²⁺ + 2e⁻', 'Reduction: Cu²⁺ + 2e⁻ → Cu'],
            pts: ['Oxidation is loss of electrons, reduction is gain (OIL RIG)', 'Oxidising agent accepts electrons; reducing agent gives them', 'Cu does not displace Zn: zinc gives up electrons more readily'] },
          { name: 'Oxidation number: the rules', fig: fTile(), f: ['Sum of ON $= 0$ (molecule) or $=$ charge (ion)'],
            pts: ['Free element: 0 (O₃, P₄, S₈ too)', 'F is always −1; group 1 is +1, group 2 is +2, Al is +3', 'H is +1, but −1 in metal hydrides (NaH, CaH₂)', 'O is −2, but −1 in peroxides, −½ in superoxides (KO₂), +2 in OF₂'] },
          { name: 'One element, many states', fig: fNladder(),
            pts: ['N runs from −3 (NH₃) to +5 (HNO₃)', 'Highest ON is usually the group valence electron count: Cl +7, S +6, Mn +7', 'Stock notation: FeO iron(II) oxide, Fe₂O₃ iron(III) oxide, MnO₂ manganese(IV) oxide'] },
          { name: 'Fractional oxidation numbers', fig: fS4O6(), f: ['S₄O₆²⁻: $4x - 12 = -2$, $x = +2.5$', 'Fe₃O₄: $3x - 8 = 0$, $x = +\\tfrac{8}{3}$'],
            pts: ['A fraction is an average over atoms in different places', 'Fe₃O₄ is FeO·Fe₂O₃: one Fe(II) and two Fe(III)'] },
          { name: 'Redox in terms of oxidation number', fig: fOxRed(),
            pts: ['Oxidation: ON increases; reduction: ON decreases', 'The oxidising agent is itself reduced; the reducing agent is itself oxidised', 'No change in any ON: not redox (AgNO₃ + NaCl, acid + base)'] }
        ] },
        { name: 'Types, balancing and uses', panels: [
          { name: 'Types of redox reaction', fig: fTypes(),
            pts: ['Combination: 3Mg + N₂ → Mg₃N₂', 'Decomposition: 2KClO₃ → 2KCl + 3O₂ (Cl +5 → −1)', 'Not every combination or decomposition is redox: CaCO₃ → CaO + CO₂ is not'] },
          { name: 'Disproportionation', fig: fDisp(), f: ['2H₂O₂ → 2H₂O + O₂', 'Cl₂ + 2OH⁻ → ClO⁻ + Cl⁻ + H₂O', 'P₄ + 3OH⁻ + 3H₂O → PH₃ + 3H₂PO₂⁻'],
            pts: ['One element in one state goes both up and down', 'Needs at least three oxidation states: so ClO₄⁻ (Cl at +7) and F₂ cannot'] },
          { name: 'Displacement reactions', fig: fActivity(), f: ['Zn + CuSO₄ → ZnSO₄ + Cu', '2Na + 2H₂O → 2NaOH + H₂', 'Cl₂ + 2KI → 2KCl + I₂'],
            pts: ['Metal displacement follows the activity series', 'Halogens: F₂ &gt; Cl₂ &gt; Br₂ &gt; I₂; F₂ even oxidises water to O₂'] },
          { name: 'Oxidation-number method', given: 'in acid', fig: fONbal(), f: ['Cr₂O₇²⁻ + 3SO₃²⁻ + 8H⁺ → 2Cr³⁺ + 3SO₄²⁻ + 4H₂O'],
            pts: ['Total rise in ON $=$ total fall', 'Balance the changing atoms, equalise the changes, then charge with H⁺ (acid) or OH⁻ (base), then H with H₂O'] },
          { name: 'Half-reaction method', fig: fHalf(), f: ['MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O', 'Cr₂O₇²⁻ + 14H⁺ + 6e⁻ → 2Cr³⁺ + 7H₂O', 'MnO₄⁻ + 2H₂O + 3e⁻ → MnO₂ + 4OH⁻ (base)'],
            pts: ['Balance each half: atoms, O with H₂O, H with H⁺, charge with e⁻', 'In base add OH⁻ to both sides for each H⁺', 'Equalise electrons, add, cancel'] },
          { name: 'Redox titrations', fig: fBurette(), f: ['MnO₄⁻ + 5Fe²⁺ + 8H⁺ → Mn²⁺ + 5Fe³⁺ + 4H₂O', '2MnO₄⁻ + 5C₂O₄²⁻ + 16H⁺ → 2Mn²⁺ + 10CO₂ + 8H₂O'],
            pts: ['KMnO₄ is its own indicator: first lasting pale pink', 'Acidify with dilute H₂SO₄, not HCl (MnO₄⁻ oxidises Cl⁻)', 'Dichromate needs an indicator (diphenylamine); iodine uses starch'] },
          { name: 'Redox and electrode processes', fig: fCell(),
            pts: ['Zn + Cu²⁺ split into two beakers drives a current: the Daniell cell', 'Oxidation at the zinc anode, reduction at the copper cathode; a salt bridge completes the circuit', 'Each beaker holds a redox couple, Zn²⁺/Zn and Cu²⁺/Cu; electrode potentials come in Class 12'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['OIL RIG: oxidation is loss, reduction is gain of electrons', 'A fractional ON is an average; an impossibly high one hides a peroxide (CrO₅: Cr +6)', 'Electrons taken: MnO₄⁻ 5 in acid, 3 in neutral or faintly basic solution; Cr₂O₇²⁻ 6'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Forgetting to multiply by the number of atoms (2x for Cr₂)', 'Using −2 for O in H₂O₂ or KO₂, or +1 for H in NaH', 'Calling the oxidising agent the substance that is oxidised', 'Adding OH⁻ to one side only in a basic medium', 'Taking the MnO₄⁻ to Fe²⁺ ratio as 1 : 1 (it is 1 : 5)'] },
        { kind: 'key', title: 'Values to know', items: ['Mn +7 in KMnO₄; Cr +6 in K₂Cr₂O₇', 'S +2.5 (average) in S₄O₆²⁻; Fe $+\\tfrac{8}{3}$ in Fe₃O₄', 'O: −2, −1 (peroxide), −½ (superoxide), +2 (OF₂)'] },
        { kind: 'tip', title: 'Exam focus', items: ['CBSE: oxidation numbers, types of redox reaction and balancing by both methods', 'JEE Main and NEET: oxidation numbers in tricky formulas, disproportionation and redox titration stoichiometry'] }
      ]
    },

    tips: {
      title: 'Redox Reactions',
      tagline: 'Track the oxidation numbers and every redox question becomes bookkeeping.',
      about: { text: 'In a redox reaction one substance loses electrons (it is <b>oxidised</b>) and another gains them (it is <b>reduced</b>). The <b>oxidation number</b> lets you follow this even in covalent compounds: it rises on oxidation and falls on reduction. Electrons lost always equal electrons gained, which is how redox equations are balanced and titrations are calculated.', fig: fZnCu() },
      example: { text: 'In Cr₂O₇²⁻ + 3SO₃²⁻ + 8H⁺ → 2Cr³⁺ + 3SO₄²⁻ + 4H₂O, Cr falls from +6 to +3 (6 electrons for two Cr atoms) and S rises from +4 to +6 (2 each, 6 for three). Dichromate is the oxidising agent and sulphite the reducing agent. Atoms and charge (0 on each side) both balance.', fig: fONbal() },
      remember: ['Oxidation number up: oxidised; down: reduced', 'The oxidising agent is the one that gets reduced', 'Check atoms and charge at the end of every balanced equation'],
      tips: [
        { icon: 'sigma', col: 'navy', title: 'Oxidation number in one line', how: 'Write each known value times its number of atoms, put $x$ for the unknown, and set the sum equal to the charge.', fig: fTile(),
          ex: ['Cr₂O₇²⁻: $2x + 7(-2) = -2$, so $x = +6$', 'NH₄⁺: $x + 4(+1) = +1$, so $x = -3$'] },
        { icon: 'split', col: 'or', title: 'A fraction means an average', how: 'If the formula gives a fraction, atoms of that element sit in different places. Draw the structure to get the real values.', fig: fS4O6(),
          ex: ['S₄O₆²⁻: average +2.5; really two S at +5 and two at 0', 'Fe₃O₄: average $+\\tfrac{8}{3}$; really one Fe(II) and two Fe(III)'] },
        { icon: 'search', col: 'vio', title: 'Too high? Look for a peroxide', how: 'An ON above the number of valence electrons is impossible. The formula hides O-O bonds with oxygen at −1.', fig: fCrO5(),
          ex: ['CrO₅: $x + (-2) + 4(-1) = 0$, so Cr is +6, not +10', 'H₂SO₅: one peroxide group, so S is +6, not +8'] },
        { icon: 'compass', col: 'teal', title: 'Name the agents from the arrows', how: 'Find whose ON goes up and whose goes down. The one that goes down is the oxidising agent; the one that goes up is the reducing agent.', fig: fOxRed(),
          ex: ['Zn + Cu²⁺ → Zn²⁺ + Cu: Zn 0 → +2 (reducing agent), Cu +2 → 0 (oxidising agent)', 'Cl₂ + 2KI → 2KCl + I₂: Cl₂ oxidises I⁻'] },
        { icon: 'swap', col: 'amber', title: 'Disproportionation needs a middle state', how: 'The element must be able to go both up and down. An element at its highest or lowest state cannot disproportionate.', fig: fDisp(),
          ex: ['Cold dilute alkali: Cl₂ + 2OH⁻ → ClO⁻ + Cl⁻ + H₂O (0 → +1 and −1)', 'ClO₄⁻ (Cl at +7) and F₂ (no positive state) cannot disproportionate'] },
        { icon: 'scale', col: 'ok', title: 'Up equals down', how: 'In the oxidation-number method multiply the change per atom by the number of atoms, make the total rise equal the total fall, then fix charge and hydrogen.', fig: fONbal(),
          ex: ['MnO₄⁻ + Fe²⁺ in acid: Mn falls 5, Fe rises 1, so take 5Fe²⁺', 'MnO₄⁻ + 5Fe²⁺ + 8H⁺ → Mn²⁺ + 5Fe³⁺ + 4H₂O'] },
        { icon: 'drop', col: 'navy', title: 'Basic medium: OH⁻ on both sides', how: 'Balance as if in acid, then add as many OH⁻ as there are H⁺ to both sides, turn H⁺ + OH⁻ into H₂O and cancel water.', fig: fFixes(),
          ex: ['MnO₄⁻ + I⁻ → MnO₂ + IO₃⁻ in base: Mn falls 3 (× 2), I rises 6', '2MnO₄⁻ + I⁻ + H₂O → 2MnO₂ + IO₃⁻ + 2OH⁻'] },
        { icon: 'flask', col: 'or', title: 'Titration: use the mole ratio', how: 'Take the ratio from the balanced equation, never 1 : 1. For permanganate and iron(II) in acid it is 1 : 5.', fig: fBurette(),
          ex: ['20.0 mL of 0.100 M Fe²⁺ $= 2.00 \\times 10^{-3}$ mol, so MnO₄⁻ $= 4.00 \\times 10^{-4}$ mol', 'Volume of 0.0200 M KMnO₄ $= \\dfrac{4.00 \\times 10^{-4}}{0.0200} = 0.0200$ L $= 20.0$ mL'] },
        { icon: 'bolt', col: 'teal', title: 'Displacement by the series', how: 'A metal displaces the ions of any metal to its right in the activity series; a halogen displaces the halides below it.', fig: fActivity(),
          ex: ['Zn + CuSO₄ gives Cu; Cu + ZnSO₄ gives nothing', 'Br₂ + 2I⁻ → 2Br⁻ + I₂, but I₂ + Br⁻ gives nothing'] }
      ],
      types: { title: 'The four types of redox reaction', items: [
        { name: 'Combination', note: 'at least one element joins', fig: fEq('3Mg + N₂ → Mg₃N₂', 'Mg 0 → +2, N 0 → −3', 'magnesium and nitrogen combine to form magnesium nitride') },
        { name: 'Decomposition', note: 'at least one element formed', fig: fEq('2KClO₃ → 2KCl + 3O₂', 'Cl +5 → −1, O −2 → 0', 'potassium chlorate decomposes to potassium chloride and oxygen') },
        { name: 'Displacement', note: 'metal or non-metal', fig: fEq('Zn + CuSO₄ → ZnSO₄ + Cu', 'Zn 0 → +2, Cu +2 → 0', 'zinc displaces copper from copper sulphate') },
        { name: 'Disproportionation', note: 'one element up and down', fig: fEq('2H₂O₂ → 2H₂O + O₂', 'O −1 → −2 and 0', 'hydrogen peroxide disproportionates into water and oxygen') }
      ] },
      checklist: ['Can you find the oxidation number of any atom in a formula, including the exceptions for O and H?', 'Can you explain fractional values from the structure?', 'Can you name the oxidising and reducing agents in a reaction?', 'Can you classify a reaction as combination, decomposition, displacement or disproportionation?', 'Can you balance an equation by both methods, in acid and in base?', 'Can you do a simple KMnO₄ titration calculation?'],
      motto: 'Electrons lost must equal electrons gained.'
    },

    map: {
      title: 'Redox Reactions',
      theme: 'Electrons lost equal electrons gained',
      big: 'Oxidation and reduction are two halves of one electron transfer. The oxidation number tracks it in any compound: it rises on oxidation and falls on reduction. Because the electrons lost equal those gained, the same idea classifies reactions, balances equations and fixes the mole ratio in a titration.',
      hub: { name: 'Oxidation number', fig: fHub(), f: ['Oxidation: ON rises, e⁻ lost', 'Reduction: ON falls, e⁻ gained', 'Total rise $=$ total fall'] },
      nodes: [
        { name: 'Classical idea', key: 'gain of O, loss of H', note: 'Widened to electronegative and electropositive elements.' },
        { name: 'Electron transfer', fig: fZnCu(), key: 'Zn + Cu²⁺ → Zn²⁺ + Cu', note: 'Oxidation is loss, reduction is gain.' },
        { name: 'Oxidation number rules', fig: fTile(), key: 'sum $=$ charge', note: 'F always −1; O and H have exceptions.' },
        { name: 'Fractional values', fig: fS4O6(), key: 'S₄O₆²⁻: +2.5', note: 'An average over different atoms.' },
        { name: 'Types of redox reaction', fig: fTypes(), key: 'four families', note: 'Combination, decomposition, displacement, disproportionation.' },
        { name: 'Oxidation-number method', fig: fONbal(), key: 'rise $=$ fall', note: 'Then H⁺ or OH⁻, then H₂O.' },
        { name: 'Half-reaction method', fig: fHalf(), key: 'electrons cancel', note: 'Each half balanced on its own.' },
        { name: 'Titrations and cells', fig: fBurette(), key: 'MnO₄⁻ : Fe²⁺ $= 1 : 5$', note: 'KMnO₄ is its own indicator.' }
      ],
      links: [[0, 1, 'is widened to'], [1, 2, 'in covalent compounds is tracked by'], [2, 3, 'averaged over atoms can give'], [2, 4, 'changes in ON sort reactions into'], [2, 5, 'equal rise and fall give'], [1, 6, 'split into two halves gives'], [6, 7, 'electron counts set the ratio in']],
      flow: { title: 'How to balance by half-reactions', steps: ['Split into oxidation and reduction halves', 'Balance atoms other than O and H', 'Balance O with H₂O, then H with H⁺ (in base, then add OH⁻ to both sides)', 'Balance charge with electrons and make the electrons equal', 'Add, cancel, and check atoms and charge'] },
      numbers: [['+7', 'Mn in KMnO₄'], ['+6', 'Cr in Cr₂O₇²⁻'], ['5', 'electrons taken by MnO₄⁻ in acid'], ['3', 'electrons taken by MnO₄⁻ in neutral or faintly basic solution'], ['6', 'electrons taken by Cr₂O₇²⁻'], ['−1', 'F in every compound']],
      connect: { before: ['Chapter 1: mole concept and molarity', 'Chapter 3: electronegativity and valence'], after: ['Class 12 Electrochemistry: cells and electrode potentials', 'Class 12 d- and f-block elements: KMnO₄ and K₂Cr₂O₇'] }
    }
  };
})();
