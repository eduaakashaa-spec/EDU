/* Chemistry Studio (TN Class 12), Unit 3 p-Block Elements II: Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   Scope: the Tamil Nadu State Board +2 Chemistry textbook, Volume 1, Unit 3 (groups 15 to 18), as on the lesson page static/js/tnchemistry12_u3.js.
   Agrees with tnchemistry12_sheet_u3.js and tnchemistry12_tips_u3.js. Lone pairs on the central atom are orange dots, as on the Quick sheet.
   Every figure is a function. Flat fills only. */
(function () {
  var F = window.SX_FIG, C = F.C, BROWN = '#c98a4b';
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function A(x, y, t, o) { return F.atom(x, y, t, o); }
  // a lone pair: two orange dots centred at (x, y), side by side (or one above the other if v)
  function LP(x, y, v) { return v ? F.dot(x, y - 3, C.or, 2.3) + F.dot(x, y + 3, C.or, 2.3) : F.dot(x - 3, y, C.or, 2.3) + F.dot(x + 3, y, C.or, 2.3); }

  // ---- figures (each a function: call it where it is shown)
  function figProcesses() {
    function chain(y, parts, xs) {
      var s = '', k;
      for (k = 0; k < parts.length; k++) {
        if (parts[k] === '→' || parts[k] === '⇌') s += F.arrow(xs[k][0], y, xs[k][1], y, { c: C.or, w: 1.4, h: 5, eq: parts[k] === '⇌' });
        else s += T(xs[k], y, parts[k], { s: 11, c: C.ink });
      }
      return s;
    }
    var s = T(6, 18, 'Haber', { a: 'start', s: 10.5 }) + chain(18, ['N₂ + 3H₂', '⇌', '2NH₃'], [110, [142, 176], 200]) + T(160, 32, 'Fe, 750 K, 200 atm', { s: 9, b: 0, c: C.mut });
    s += T(6, 66, 'Ostwald', { a: 'start', s: 10.5 }) + chain(66, ['NH₃', '→', 'NO', '→', 'NO₂', '→', 'HNO₃'], [84, [98, 114], 126, [138, 154], 168, [182, 202], 224]) + T(160, 80, 'Pt gauze, about 1275 K', { s: 9, b: 0, c: C.mut });
    s += T(6, 114, 'Contact', { a: 'start', s: 10.5 }) + chain(114, ['SO₂', '→', 'SO₃', '→', 'H₂S₂O₇', '→', 'H₂SO₄'], [84, [98, 114], 126, [138, 152], 178, [203, 216], 236]) + T(160, 128, 'V₂O₅, 720 K, 2 bar', { s: 9, b: 0, c: C.mut });
    s += F.line(6, 44, 256, 44, { c: C.f2, w: 1 }) + F.line(6, 92, 256, 92, { c: C.f2, w: 1 });
    return F.svg(262, 138, s, 'three industrial processes: Haber makes ammonia, Ostwald oxidises ammonia to nitric acid, and the contact process makes sulphuric acid through oleum');
  }
  function figHydrides() {
    function pyr(cx, el, hs, ang) {
      var s = '', k;
      for (k = 0; k < 3; k++) s += F.bond(cx, 42, hs[k][0], hs[k][1], 1, { gap: 9 }) + A(hs[k][0], hs[k][1], 'H', { c: C.ink, s: 11 });
      return s + A(cx, 42, el) + LP(cx, 26) + T(cx, 108, ang, { s: 10.5, c: C.or });
    }
    return F.svg(200, 116, pyr(50, 'N', [[22, 80], [50, 92], [78, 80]], 'NH₃ 107°') + pyr(150, 'P', [[130, 84], [150, 92], [170, 84]], 'PH₃ 93.5°'),
      'ammonia and phosphine are both pyramidal with one lone pair; the bond angle falls from 107 degrees in NH3 to 93.5 degrees in PH3');
  }
  function figHNO3() {
    function tube(x, gas, gc, t1, t2) {
      return F.rect(x + 2, 18, 32, 30, { fill: gc, c: 'none', w: 0 }) + F.path('M' + (x + 2) + ' 60 L' + (x + 2) + ' 88 Q' + (x + 18) + ' 104 ' + (x + 34) + ' 88 L' + (x + 34) + ' 60 Z', { fill: '#cfe3f6', c: 'none' }) +
        F.path('M' + x + ' 14 L' + (x + 2) + ' 16 L' + (x + 2) + ' 88 Q' + (x + 18) + ' 104 ' + (x + 34) + ' 88 L' + (x + 34) + ' 16 L' + (x + 36) + ' 14', { c: C.navy, w: 1.6 }) +
        F.rect(x + 12, 72, 12, 8, { fill: BROWN, c: C.ink, w: 0.8 }) + T(x + 18, 34, gas, { s: 10, c: gc === '#fff' ? C.mut : C.ink }) + T(x + 18, 108, t1, { s: 9.5, b: 0, c: C.ink }) + T(x + 18, 120, t2, { s: 9.5, b: 0, c: C.mut });
    }
    return F.svg(200, 126, tube(30, 'NO₂', C.amber, 'Cu + conc.', 'brown gas') + tube(128, 'NO', '#fff', 'Cu + dilute', 'colourless'),
      'copper with concentrated nitric acid gives brown nitrogen dioxide; with dilute nitric acid it gives colourless nitric oxide');
  }
  function figH3PO3() {
    var P = [90, 58], s = '';
    s += F.bond(P[0], P[1], 90, 18, 2, { gap: 9 }) + A(90, 18, 'O', { c: C.bad });
    s += F.bond(P[0], P[1], 46, 58, 1, { gap: 9 }) + T(36, 58, 'HO', { s: 12, c: C.bad }) + F.bond(P[0], P[1], 134, 58, 1, { gap: 9 }) + T(146, 58, 'OH', { s: 12, c: C.bad });
    s += F.bond(P[0], P[1], 90, 96, 1, { gap: 9 }) + A(90, 98, 'H', { c: C.ink, s: 11 }) + A(P[0], P[1], 'P');
    s += T(164, 30, 'two P-OH:', { a: 'start', s: 9.5, c: C.or }) + T(164, 42, 'dibasic', { a: 'start', s: 9.5, c: C.or }) + T(108, 100, 'P-H: reducing', { a: 'start', s: 9.5, b: 0, c: C.ink });
    return F.svg(220, 112, s, 'phosphorous acid H3PO3: phosphorus carries one double-bonded oxygen, two OH groups and one hydrogen, so the acid is dibasic and a reducing agent');
  }
  function figPCl5() {
    var P = [84, 60], s = '';
    s += F.bond(P[0], P[1], 84, 12, 1, { gap: 9 }) + F.bond(P[0], P[1], 84, 108, 1, { gap: 9 }) + F.bond(P[0], P[1], 132, 62, 1, { gap: 9 });
    s += F.bond(P[0], P[1], 46, 78, 1, { wedge: 1, g1: 8, g2: 9 }) + F.bond(P[0], P[1], 50, 42, 1, { hash: 1, g1: 8, g2: 9 });
    [[84, 12], [84, 108], [132, 62], [46, 78], [50, 42]].forEach(function (p) { s += A(p[0], p[1], 'Cl', { c: C.ok, s: 11.5, r: 9 }); });
    s += A(P[0], P[1], 'P') + T(100, 12, 'axial', { a: 'start', s: 10, c: C.or }) + T(100, 108, 'axial', { a: 'start', s: 10, c: C.or }) + T(148, 62, 'equatorial', { a: 'start', s: 10 });
    return F.svg(214, 120, s, 'PCl5 is trigonal bipyramidal: three equatorial P-Cl bonds in a plane and two longer axial bonds above and below');
  }
  function figO3() {
    var s = F.bond(38, 82, 100, 44, 2, { gap: 10 }) + F.bond(100, 44, 162, 82, 1, { gap: 10 });
    s += A(38, 82, 'O', { c: C.bad }) + A(162, 82, 'O', { c: C.bad }) + A(100, 44, 'O', { c: C.bad }) + LP(100, 28);
    s += F.angle(100, 44, 22, 211.5, 328.5, '') + T(100, 82, '117°', { s: 10.5, c: C.or }) + T(100, 108, 'bent (one lone pair)', { s: 10, b: 0, c: C.ink });
    return F.svg(200, 116, s, 'ozone is a bent molecule with a bond angle of about 117 degrees; the central oxygen carries one lone pair');
  }
  function figClF3() {
    var Cl = [96, 60], s = '';
    [[96, 14], [96, 106], [146, 60]].forEach(function (p) { s += F.bond(Cl[0], Cl[1], p[0], p[1], 1, { gap: 9 }) + A(p[0], p[1], 'F', { c: C.ok, s: 12 }); });
    s += A(Cl[0], Cl[1], 'Cl', { r: 10 }) + LP(70, 46) + LP(70, 76);
    s += T(30, 40, 'lone', { s: 9.5, c: C.or }) + T(30, 52, 'pairs', { s: 9.5, c: C.or }) + T(168, 24, 'T-shaped', { s: 10.5 }) + T(168, 38, 'sp³d', { s: 10, b: 0, c: C.ink });
    return F.svg(210, 116, s, 'ClF3 is T-shaped: three bond pairs and two lone pairs round chlorine, with the lone pairs in equatorial positions');
  }
  function figXeF4() {
    var X = [90, 62], Fs = [[40, 72], [116, 90], [140, 52], [64, 34]], s = F.poly(Fs, { fill: C.f1, c: C.f3, w: 1, dash: 1 });
    Fs.forEach(function (p) { s += F.bond(X[0], X[1], p[0], p[1], 1, { gap: 9 }) + A(p[0], p[1], 'F', { c: C.ok, s: 12 }); });
    s += F.line(90, 22, 90, 52, { c: C.or, w: 1, dash: 1 }) + F.line(90, 72, 90, 102, { c: C.or, w: 1, dash: 1 }) + LP(90, 16) + LP(90, 108) + A(X[0], X[1], 'Xe', { r: 10 });
    s += T(158, 20, 'square planar', { s: 10 }) + T(158, 34, 'sp³d²', { s: 10, b: 0, c: C.ink }) + T(158, 98, '2 lone pairs', { s: 10, c: C.or });
    return F.svg(214, 118, s, 'XeF4 is square planar: four fluorine atoms in one plane round xenon, with one lone pair above and one below the plane');
  }

  window.SX = {
    studio: 'tnchemistry12', id: 'u3',
    map: {
      title: 'p-Block Elements II',
      theme: 'Industrial acids and lone-pair shapes',
      big: 'Groups 15 to 18 give the big industrial chemicals: ammonia, nitric acid and sulphuric acid, each made in an equilibrium step with a catalyst. Their compounds take shapes set by the lone pairs on the central atom, from pyramidal NH₃ to T-shaped ClF₃ and square planar XeF₄.',
      hub: { name: 'Three industrial processes', fig: figProcesses(),
        f: ['N₂ + 3H₂ ⇌ 2NH₃, ΔH = −92.4 kJ', '2SO₂ + O₂ ⇌ 2SO₃, ΔH = −196.6 kJ', 'Lone pairs on A = (valence electrons − bonds) ÷ 2'] },
      nodes: [
        { name: 'Nitrogen and ammonia', fig: figHydrides(), key: 'N≡N: 946 kJ mol⁻¹, so N₂ is inert', note: 'Bond angle and basicity: NH₃ &gt; PH₃ &gt; AsH₃ &gt; SbH₃ &gt; BiH₃.' },
        { name: 'Nitric acid', fig: figHNO3(), key: 'Cu + 4HNO₃ (conc.) → Cu(NO₃)₂ + 2NO₂ + 2H₂O', note: 'More dilute acid, deeper reduction: NO₂, then NO, then N₂O with zinc.' },
        { name: 'Oxoacids of phosphorus', fig: figH3PO3(), key: 'Basicity = number of P-OH', note: 'H₃PO₂ 1, H₃PO₃ 2, H₃PO₄ 3, H₄P₂O₇ 4; P-H bonds make a reducer.' },
        { name: 'PCl₃ and PCl₅', fig: figPCl5(), key: 'PCl₅ + H₂O → POCl₃ + 2HCl', note: 'PCl₅ is sp³d; solid PCl₅ is [PCl₄]⁺[PCl₆]⁻. PCl₃ is pyramidal.' },
        { name: 'Ozone and sulphur dioxide', fig: figO3(), key: 'O₃ + 2KI + H₂O → 2KOH + I₂ + O₂', note: 'SO₂ bleaches by reduction (temporary); moist Cl₂ by oxidation (permanent).' },
        { name: 'Halogens', key: 'Oxidising power: F₂ &gt; Cl₂ &gt; Br₂ &gt; I₂', note: 'Cold dilute NaOH gives OCl⁻, hot conc. NaOH gives ClO₃⁻; HF &lt; HCl &lt; HBr &lt; HI in acid strength.' },
        { name: 'Interhalogens', fig: figClF3(), key: 'ClF₃: sp³d, T-shaped', note: 'AX linear, AX₃ T-shaped, AX₅ square pyramidal, AX₇ pentagonal bipyramidal.' },
        { name: 'Xenon compounds', fig: figXeF4(), key: 'Xe + 2F₂ → XeF₄ (Ni, 400 °C)', note: 'XeF₂ linear, XeF₄ square planar, XeF₆ distorted octahedral.' }
      ],
      links: [[0, 1, 'Ostwald oxidises ammonia to'], [0, 3, 'no d orbitals on N, but P forms'], [3, 2, 'water turns the chlorides into'], [4, 5, 'SO₂ bleaches by reduction, Cl₂ by oxidation'], [5, 6, 'two different halogens join as'], [6, 7, 'the same lone-pair count shapes'], [0, 6, 'one lone pair in NH₃, two in']],
      flow: { title: 'How to find the shape of a p-block molecule', steps: ['Count the valence electrons of the central atom', 'Take away one for each bond to a halogen (two for a double bond to O)', 'Halve what is left: that is the number of lone pairs', 'Bond pairs + lone pairs gives the hybridisation', 'Place the lone pairs and name the shape the atoms make'] },
      numbers: [['946 kJ mol⁻¹', 'N≡N bond enthalpy'], ['750 K, 200 atm', 'Haber process, iron catalyst'], ['720 K, 2 bar', 'contact process, V₂O₅ catalyst'], ['about 1275 K', 'Ostwald: ammonia over Pt gauze'], ['107° and 93.5°', 'bond angles of NH₃ and PH₃'], ['1962', 'Bartlett makes the first xenon compound']],
      connect: { before: ['Class 11: VSEPR theory and hybridisation', 'Unit 2: groups 13 and 14'], after: ['Unit 5: NH₃ and halide ions as ligands', 'Unit 8: oxoacids and their strength'] }
    }
  };
})();
