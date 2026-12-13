/* Science Studio (TN Class 10), Unit 10 Types of Chemical Reactions: Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   Tamil Nadu State Board Science, Class 10, Unit 10, and the lesson page static/js/tnscience10_u10.js: combination, decomposition (thermal,
   electrolytic, photo), single and double displacement, combustion, exothermic and endothermic reactions, reversible reactions and
   chemical equilibrium, rate of reaction, ionic product of water and pH. Every equation is balanced. The pH scales are drawn to scale
   (one pH unit is the same length everywhere); the pH of the everyday liquids is approximate. The rate graph shows shape only.
   Every figure is a function. */
(function () {
  var F = window.SX_FIG, C = F.C;
  function n(v) { return Math.round(v * 10) / 10; }
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function N(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 10, c: C.ink }, o || {})); }
  var PC = { A: C.or, B: C.navy, C: C.ok, D: C.vio };
  function P(x, y, t) { return F.circ(x, y, 6.5, { fill: '#ffffff', c: PC[t], w: 1.5 }) + F.lab(x, y + 0.5, t, { s: 8.5, b: 1, c: PC[t] }); }
  // a row of particles: items are letters, '+' or '>' (an arrow); pairs written 'AB' sit touching
  function prow(x, y, items) {
    var s = '';
    items.forEach(function (it) {
      if (it === '+') { s += F.lab(x + 5, y, '+', { s: 11, b: 1, c: C.mut }); x += 12; }
      else if (it === '>') { s += F.arrow(x + 2, y, x + 20, y, { c: C.navy, h: 5, w: 1.4 }); x += 26; }
      else { for (var i = 0; i < it.length; i++) { s += P(x + 6.5 + i * 13, y, it[i]); } x += it.length * 13 + 3; }
    });
    return s;
  }
  var PHX = function (p) { return 20 + p * 200 / 14; };

  // ---- figures (each a function: call it where it is shown)
  function figFour() {
    var rows = [['combination', ['A', '+', 'B', '>', 'AB']], ['decomposition', ['AB', '>', 'A', '+', 'B']], ['single displacement', ['A', '+', 'BC', '>', 'AC', '+', 'B']], ['double displacement', ['AB', '+', 'CD', '>', 'AD', '+', 'CB']]];
    var s = '';
    rows.forEach(function (r, i) { var y = 4 + i * 36; s += N(8, y + 6, r[0], { a: 'start', b: 1, c: C.navy, s: 9.5 }) + prow(52, y + 22, r[1]); });
    return F.svg(240, 150, s, 'the four main types drawn as particles: in combination A and B join as AB; in decomposition AB breaks into A and B; in single displacement A takes the place of B in BC; in double displacement AB and CD swap partners to give AD and CB');
  }
  function flame(x, y) { return '<path d="M' + x + ' ' + y + ' C' + (x - 7) + ' ' + (y - 7) + ' ' + (x - 5) + ' ' + (y - 19) + ' ' + x + ' ' + (y - 28) + ' C' + (x + 5) + ' ' + (y - 19) + ' ' + (x + 7) + ' ' + (y - 7) + ' ' + x + ' ' + y + ' Z" fill="' + C.or2 + '" stroke="' + C.or + '" stroke-width="1.4"/>'; }
  function figDecomp3() {
    var s = flame(42, 44);
    s += F.rect(108, 22, 32, 18, { fill: C.f1, c: C.navy, w: 1.4, r: 2 }) + F.rect(140, 27, 4, 8, { fill: C.navy, c: C.navy, w: 1 }) + F.lab(117, 31, '−', { s: 11, b: 1, c: C.navy }) + F.lab(131, 31, '+', { s: 11, b: 1, c: C.bad });
    s += F.circ(210, 30, 9, { fill: C.or2, c: C.amber, w: 1.4 });
    var i; for (i = 0; i < 8; i++) { var a = i * Math.PI / 4; s += F.line(210 + 12 * Math.cos(a), 30 + 12 * Math.sin(a), 210 + 17 * Math.cos(a), 30 + 17 * Math.sin(a), { c: C.amber, w: 1.4 }); }
    s += T(42, 62, 'thermal', { s: 10.5 }) + T(126, 62, 'electrolytic', { s: 10.5 }) + T(210, 62, 'photo', { s: 10.5 }) +
      N(42, 78, 'heat', { s: 9.5, c: C.mut }) + N(126, 78, 'electric current', { s: 9.5, c: C.mut }) + N(210, 78, 'sunlight', { s: 9.5, c: C.mut }) +
      N(42, 96, 'CaCO₃ → CaO + CO₂', { s: 8.5 }) + N(126, 96, '2H₂O → 2H₂ + O₂', { s: 8.5 }) + N(210, 96, '2AgBr → 2Ag + Br₂', { s: 8.5 });
    return F.svg(252, 104, s, 'three kinds of decomposition by the energy used: thermal by heat, calcium carbonate to calcium oxide and carbon dioxide; electrolytic by electric current, water to hydrogen and oxygen; photo by sunlight, silver bromide to silver and bromine');
  }
  function figActivity() {
    var m = ['K', 'Na', 'Ca', 'Mg', 'Al', 'Zn', 'Fe', 'Pb', 'H', 'Cu', 'Hg', 'Ag', 'Au'], w = 18, x0 = 7, s = '';
    m.forEach(function (e, i) { s += F.rect(x0 + i * w, 34, w, 22, { fill: e === 'H' ? C.or2 : i < 8 ? C.f1 : '#f3ead8', c: C.paper, w: 1 }) + F.lab(x0 + i * w + w / 2, 45.5, e, { s: 9.5, b: 1, c: e === 'H' ? C.or : C.navy }); });
    s += F.rect(x0, 34, w * 13, 22, { c: C.navy, w: 1.2 }) + F.arrow(x0 + w * 13, 22, x0, 22, { c: C.or, h: 5, w: 1.3 }) + N(x0 + w * 6.5, 12, 'more reactive this way', { s: 9.5, c: C.or, b: 1 });
    s += F.path('M' + x0 + ' 62 v4 h' + (8 * w) + ' v-4', { c: C.ok, w: 1.2 }) + N(x0 + 4 * w, 76, 'give H₂ with dilute acids', { s: 9, c: C.ok }) +
      F.path('M' + (x0 + 9 * w) + ' 62 v4 h' + (4 * w) + ' v-4', { c: C.amber, w: 1.2 }) + N(x0 + 11 * w, 76, 'do not', { s: 9, c: C.amber }) +
      N(124, 94, 'a metal displaces any metal to its right', { s: 9.5, c: C.mut });
    return F.svg(248, 102, s, 'the activity series, most reactive first: K, Na, Ca, Mg, Al, Zn, Fe, Pb, H, Cu, Hg, Ag, Au; metals before hydrogen give hydrogen with dilute acids, copper, mercury, silver and gold do not; a metal displaces any metal to its right from a solution of its salt');
  }
  function figZnCu() {
    var s = F.beakerFrag(16, 30, 64, 60, { level: 0.75, fill: '#dde7fb' }) + F.rect(42, 14, 12, 66, { fill: '#9aa6bf', c: C.ink, w: 1.2 }) +
      F.beakerFrag(140, 30, 64, 60, { level: 0.75, fill: '#f2f6fd' }) + F.rect(166, 14, 12, 66, { fill: '#9aa6bf', c: C.ink, w: 1.2 }) +
      F.rect(164, 48, 4, 32, { fill: '#d9a066', c: '#d9a066', w: 0.8 }) + F.rect(176, 48, 4, 32, { fill: '#d9a066', c: '#d9a066', w: 0.8 }) +
      F.arrow(90, 56, 128, 56, { c: C.or }) + N(109, 44, 'time', { s: 9.5, c: C.or });
    s += N(48, 6, 'zinc rod', { s: 9.5, c: C.mut }) + T(48, 102, 'blue CuSO₄', { s: 10 }) + T(172, 102, 'colourless ZnSO₄', { s: 10 }) + N(172, 116, 'copper coats the zinc', { s: 9.5, c: C.amber });
    return F.svg(232, 122, s, 'a zinc rod in blue copper sulphate solution: with time the blue colour fades to colourless zinc sulphate and reddish brown copper coats the rod: Zn + CuSO4 gives ZnSO4 + Cu');
  }
  function tube(x, fill, ppt) {
    var s = '<path d="M' + x + ' 50 L' + x + ' 86 A10 10 0 0 0 ' + (x + 20) + ' 86 L' + (x + 20) + ' 50 Z" fill="' + fill + '"/>';
    var i; for (i = 0; i < 10; i++) s += F.circ(x + 4 + (i % 4) * 4 + (i > 7 ? 4 : 0), 92 - Math.floor(i / 4) * 4, 2, { fill: ppt, c: C.mut, w: 0.6 });
    return s + F.path('M' + x + ' 18 L' + x + ' 86 A10 10 0 0 0 ' + (x + 20) + ' 86 L' + (x + 20) + ' 18', { c: C.navy, w: 1.6 });
  }
  function figPpt() {
    var s = tube(40, '#f2f6fd', '#ffffff') + tube(140, '#f2f6fd', C.amber);
    s += T(50, 112, 'AgCl', { s: 10.5 }) + N(50, 126, 'white', { s: 9.5 }) + T(150, 112, 'PbI₂', { s: 10.5 }) + N(150, 126, 'yellow', { s: 9.5, c: C.amber }) +
      N(50, 8, 'AgNO₃ + KCl', { s: 9.5 }) + N(150, 8, 'Pb(NO₃)₂ + 2KI', { s: 9.5 });
    return F.svg(200, 132, s, 'two precipitation reactions: silver nitrate with potassium chloride gives a white precipitate of silver chloride; lead nitrate with potassium iodide gives a yellow precipitate of lead iodide');
  }
  function figBalance() {
    var s = N(110, 12, 'C₃H₈ + 5O₂ → 3CO₂ + 4H₂O', { b: 1, c: C.navy, s: 10.5 }) +
      F.grid(10, 26, [48, 70, 82], 18, [['atom', 'left', 'right'], ['C', '3', '3'], ['H', '8', '4 × 2 = 8'], ['O', '5 × 2 = 10', '3 × 2 + 4 = 10']], { s: 10 }) +
      N(110, 108, 'balance C, then H, then O', { s: 9.5, c: C.or, b: 1 });
    return F.svg(220, 116, s, 'balancing propane burning: 3 carbon atoms on each side, 8 hydrogen atoms on each side (4 times 2), and 10 oxygen atoms on each side (5 times 2 on the left, 3 times 2 plus 4 on the right); balance carbon, then hydrogen, then oxygen');
  }
  function thermo(x, hi) {
    var top = 14, bot = 78, lvl = hi ? 24 : 62;
    return F.rect(x - 4, top, 8, bot - top + 4, { fill: '#ffffff', c: C.navy, w: 1.3, r: 4 }) + F.rect(x - 2, lvl, 4, bot - lvl + 2, { fill: C.bad, c: C.bad, w: 0.5 }) + F.circ(x, bot + 8, 7, { fill: C.bad, c: C.navy, w: 1.3 });
  }
  function figThermo() {
    var s = thermo(36, true) + thermo(156, false);
    s += F.arrow(52, 50, 74, 40, { c: C.or, h: 5, w: 1.4 }) + F.arrow(52, 62, 74, 72, { c: C.or, h: 5, w: 1.4 }) + N(92, 56, 'heat out', { s: 9.5, c: C.or, b: 1 }) +
      F.arrow(194, 40, 172, 50, { c: C.blue, h: 5, w: 1.4 }) + F.arrow(194, 72, 172, 62, { c: C.blue, h: 5, w: 1.4 }) + N(217, 56, 'heat in', { s: 9.5, c: C.blue, b: 1 });
    s += T(60, 106, 'exothermic', { s: 10.5, c: C.or }) + N(60, 120, 'burning, CaO + H₂O', { s: 9 }) + T(180, 106, 'endothermic', { s: 10.5, c: C.blue }) + N(180, 120, 'heating CaCO₃', { s: 9 });
    return F.svg(240, 128, s, 'an exothermic reaction gives out heat and the temperature rises, as in burning or quicklime with water; an endothermic reaction takes in heat, as in heating calcium carbonate to decompose it');
  }
  function figRates() {
    var X = function (t) { return 30 + t * 1.8; }, Y = function (v) { return 116 - v; }, f = [], b = [], t;
    for (t = 0; t <= 100; t += 5) { f.push([X(t), Y(40 + 60 * Math.exp(-0.06 * t))]); b.push([X(t), Y(40 * (1 - Math.exp(-0.06 * t)))]); }
    var ex = F.curve(f, { c: C.or, w: 2 }) + F.curve(b, { c: C.navy, w: 2 }) + F.line(X(60), 14, X(60), 116, { c: C.mut, w: 1, dash: 1 }) +
      T(66, 30, 'forward', { s: 10, c: C.or }) + T(84, 104, 'backward', { s: 10 }) + N(176, 50, 'equilibrium:', { s: 9.5, b: 1, c: C.ok }) + N(176, 62, 'rates equal', { s: 9.5, c: C.ok });
    return F.axes({ w: 220, h: 140, ox: 30, oy: 116, x: 'time', y: 'rate', extra: ex,
      label: 'in a closed vessel the rate of the forward reaction falls and the rate of the backward reaction rises until they are equal; from then on the system is in chemical equilibrium and both reactions go on at the same rate' });
  }
  function figSurface() {
    var s = F.beakerFrag(20, 30, 70, 58, { level: 0.7 }) + F.rect(42, 64, 22, 18, { fill: '#ffffff', c: C.mut, w: 1.2 }) +
      F.beakerFrag(130, 30, 70, 58, { level: 0.7 }), i;
    for (i = 0; i < 14; i++) s += F.rect(138 + (i % 7) * 8, 76 - Math.floor(i / 7) * 6, 4, 4, { fill: '#ffffff', c: C.mut, w: 0.8 });
    for (i = 0; i < 2; i++) s += F.circ(52 + i * 6, 56 - i * 8, 2.2, { c: C.ok, w: 1 });
    for (i = 0; i < 9; i++) s += F.circ(142 + (i % 5) * 10, 64 - Math.floor(i / 5) * 9 - (i % 2) * 3, 2.2, { c: C.ok, w: 1 });
    s += T(55, 102, 'lump: slow', { s: 10 }) + T(165, 102, 'powder: fast', { s: 10, c: C.or }) + N(110, 12, 'same mass of CaCO₃ in dilute HCl', { s: 9.5, c: C.mut });
    return F.svg(220, 110, s, 'the same mass of calcium carbonate in dilute hydrochloric acid: a lump gives a few bubbles of carbon dioxide slowly, while the powder, with a larger surface area, gives bubbles fast');
  }
  function figLog() {
    var s = F.rect(PHX(0), 38, PHX(7) - PHX(0), 14, { fill: '#ffe3e3', c: 'none' }) + F.rect(PHX(7), 38, PHX(14) - PHX(7), 14, { fill: '#dde7fb', c: 'none' }) + F.rect(PHX(0), 38, 200, 14, { c: C.navy, w: 1.2 });
    [[0, '1'], [3, '10⁻³'], [7, '10⁻⁷'], [10, '10⁻¹⁰'], [14, '10⁻¹⁴']].forEach(function (p) { s += F.line(PHX(p[0]), 34, PHX(p[0]), 56, { c: C.navy, w: 1 }) + N(PHX(p[0]), 27, p[1], { s: 9.5 }) + N(PHX(p[0]), 64, String(p[0]), { s: 10, b: 1, c: C.or }); });
    s += N(120, 10, '[H⁺] in mol L⁻¹', { s: 9.5, c: C.mut }) + N(52, 82, 'acidic', { s: 9.5, b: 1, c: C.bad }) + N(120, 82, 'neutral', { s: 9.5, b: 1, c: C.ok }) + N(188, 82, 'basic', { s: 9.5, b: 1, c: C.blue }) +
      N(120, 96, 'pH = the power of ten without its minus sign', { s: 9.5, c: C.or });
    return F.svg(240, 104, s, 'the hydrogen ion concentration and the pH on one scale: 1 mol per litre is pH 0, 10 to the minus 3 is pH 3, 10 to the minus 7 is pH 7 (neutral), 10 to the minus 10 is pH 10 and 10 to the minus 14 is pH 14; below 7 is acidic and above 7 basic');
  }
  function figPH() {
    var s = '', i;
    for (i = 0; i < 14; i++) s += F.rect(PHX(i), 40, PHX(1) - PHX(0), 12, { fill: i < 7 ? '#ffe3e3' : '#dde7fb', c: C.paper, w: 0.6 });
    s += F.rect(PHX(0), 40, 200, 12, { c: C.navy, w: 1.2 }) + N(PHX(0), 60, '0', { s: 9 }) + N(PHX(7), 60, '7', { s: 9, b: 1 }) + N(PHX(14), 60, '14', { s: 9 });
    function mark(p, y, t, up, c) { return F.line(PHX(p), up ? y + 5 : 53, PHX(p), up ? 40 : y - 5, { c: c || C.mut, w: 1 }) + N(PHX(p), y, t, { s: 9, c: c || C.ink }); }
    s += mark(2, 12, 'gastric juice', true, C.bad) + mark(10.5, 12, 'milk of magnesia', true, C.blue) + mark(7, 26, 'pure water', true, C.ok) +
      mark(4.2, 74, 'tomato juice', false, C.bad) + mark(7.4, 74, 'blood', false, C.bad);
    s += N(PHX(3.5), 90, 'acidic', { s: 9.5, b: 1, c: C.bad }) + N(PHX(10.5), 90, 'basic', { s: 9.5, b: 1, c: C.blue });
    return F.svg(240, 98, s, 'the pH scale at 25 degrees from 0 to 14 with approximate values: gastric juice about 2, tomato juice about 4, pure water 7, blood about 7.4, milk of magnesia about 10.5');
  }

  window.SX = {
    studio: 'tnscience10', id: 'u10',

    tips: {
      title: 'Types of Chemical Reactions',
      tagline: 'Count what goes in and comes out, balance it, then ask how fast and how far.',
      about: { text: 'A <b>chemical reaction</b> turns reactants into new substances. This unit names a reaction from its equation (combination, decomposition, single and double displacement, combustion), sorts reactions as exothermic or endothermic and as reversible or irreversible, explains <b>chemical equilibrium</b> and the factors that change the <b>rate</b> of a reaction, and ends with the <b>ionic product of water</b> and the <b>pH scale</b>.', fig: figFour() },
      example: { text: 'Find the pH of a solution with $[\\text{OH}^{-}] = 1 \\times 10^{-4}$ M. $\\text{pOH} = -\\log_{10}(1 \\times 10^{-4}) = 4$, so $\\text{pH} = 14 - 4 = 10$. Check: $[\\text{H}^{+}] = 1 \\times 10^{-10}$ M and $[\\text{H}^{+}][\\text{OH}^{-}] = 1 \\times 10^{-14}$. The solution is basic.', fig: figLog() },
      remember: ['Combination: one product; decomposition: one reactant', 'A metal displaces only a metal to its right in the activity series', 'At equilibrium the rates are equal, not the amounts', '$K_{w} = 1 \\times 10^{-14}$ and pH + pOH = 14 at 25 °C'],
      tips: [
        { icon: 'search', col: 'navy', title: 'Count the boxes on each side', how: 'Many reactants and one product: combination. One reactant and many products: decomposition. An element meets a compound: single displacement. Two compounds swap partners: double displacement.', fig: figFour(),
          ex: ['CaO + H₂O → Ca(OH)₂: one product, so combination (quicklime to slaked lime, with heat)', 'NH₃ + HCl → NH₄Cl: two gases give one product, so combination'] },
        { icon: 'flame', col: 'or', title: 'Name the energy to name the decomposition', how: 'Heat gives thermal decomposition, an electric current electrolytic decomposition, and light photo decomposition. Most decompositions take in energy.', fig: figDecomp3(),
          ex: ['2KClO₃ → 2KCl + 3O₂ on heating: thermal', '2AgBr → 2Ag + Br₂ in sunlight: photo, used in black and white photography'] },
        { icon: 'layers', col: 'ok', title: 'Check the activity series first', how: 'Before you write a displacement, find both metals in the series. The one on the left wins. Only metals to the left of hydrogen give H₂ with dilute acids.', fig: figActivity(),
          ex: ['Zn + CuSO₄ → ZnSO₄ + Cu: the blue colour fades and copper is deposited', 'Cu + ZnSO₄: no reaction, because copper is to the right of zinc'] },
        { icon: 'swap', col: 'vio', title: 'Double displacement: swap and look for ↓ or water', how: 'Write the ions, swap the partners and check the products. An insoluble product is a precipitate (↓). An acid and a base give salt and water: neutralisation.', fig: figPpt(),
          ex: ['AgNO₃ + KCl → AgCl↓ + KNO₃: white precipitate', 'Pb(NO₃)₂ + 2KI → PbI₂↓ + 2KNO₃: yellow precipitate; NaOH + HCl → NaCl + H₂O'] },
        { icon: 'scale', col: 'teal', title: 'Balance a fuel: C, then H, then O', how: 'For a fuel burning in oxygen, match carbon with CO₂, then hydrogen with H₂O, and fix O₂ last, because oxygen is in both products. Count every atom at the end.', fig: figBalance(),
          ex: ['CH₄ + 2O₂ → CO₂ + 2H₂O: C 1 = 1, H 4 = 4, O 4 = 4', 'C₃H₈ + 5O₂ → 3CO₂ + 4H₂O: C 3, H 8, O 10 on each side'] },
        { icon: 'bolt', col: 'amber', title: 'Feel the heat: exo or endo', how: 'Heat given out (the mixture warms): exothermic. Heat taken in (heat must be supplied, or the mixture cools): endothermic. Every combustion is exothermic.', fig: figThermo(),
          ex: ['Exothermic: burning of LPG, respiration, CaO + H₂O → Ca(OH)₂', 'Endothermic: CaCO₃ → CaO + CO₂, which needs heat all the time'] },
        { icon: 'swap', col: 'navy', title: 'Equilibrium: rates equal, amounts steady', how: 'In a closed vessel a reversible reaction reaches a state where the forward and backward rates are equal. Both go on, so it is dynamic; the amounts stay constant but need not be equal.', fig: figRates(),
          ex: ['Homogeneous (one phase): H₂(g) + I₂(g) ⇌ 2HI(g)', 'Heterogeneous (more than one phase): CaCO₃(s) ⇌ CaO(s) + CO₂(g)'] },
        { icon: 'clock', col: 'or', title: 'Faster when particles meet more often', how: 'The rate goes up with concentration, temperature, surface area (powder), pressure (for gases) and a catalyst. It also depends on the nature of the reactants.', fig: figSurface(),
          ex: ['Powdered CaCO₃ reacts faster with dilute HCl than marble chips: CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂', 'Food keeps longer in a refrigerator: low temperature slows the reactions; MnO₂ speeds up the decomposition of KClO₃'] },
        { icon: 'drop', col: 'teal', title: 'pH: read the power of ten', how: 'If $[\\text{H}^{+}] = 1 \\times 10^{-n}$, then pH $= n$. For a base, find pOH from $[\\text{OH}^{-}]$ first, then pH $= 14 -$ pOH.', fig: figPH(),
          ex: ['0.001 M HCl: $[\\text{H}^{+}] = 1 \\times 10^{-3}$, so pH $= 3$ (acidic)', '$[\\text{OH}^{-}] = 1 \\times 10^{-5}$ M: pOH $= 5$, pH $= 14 - 5 = 9$ (basic)'] }
      ],
      types: { title: 'How the unit is asked in the SSLC paper', items: [
        { name: '1 mark (Part I)', note: 'The type of a given reaction, a heterogeneous equilibrium, what is equal at equilibrium, the pH of a neutral solution or the value of $K_{w}$' },
        { name: '2 marks (Part II)', note: 'Define combination, decomposition or equilibrium with an example; why powdered CaCO₃ reacts faster; a short pH sum' },
        { name: '4 marks (Part III)', note: 'The three kinds of decomposition, displacement with the zinc and copper sulphate observation, factors affecting the rate, importance of pH', fig: figZnCu() },
        { name: '7 marks (Part IV)', note: 'Types of reactions with balanced equations, or equilibrium and its characteristics, often joined with a pH problem', fig: figRates() }
      ] },
      checklist: ['Can you classify any equation as combination, decomposition, single or double displacement, or combustion?', 'Can you give thermal, electrolytic and photo decomposition with one equation each?', 'Can you use the activity series to say whether a displacement happens?', 'Can you balance a combustion equation and tell exothermic from endothermic?', 'Can you explain why chemical equilibrium is dynamic, and give homogeneous and heterogeneous examples?', 'Can you list the factors that change the rate, and find pH and pOH from a concentration?'],
      motto: 'Name it, balance it, then ask how fast and how far.'
    },

    map: {
      title: 'Types of Chemical Reactions',
      theme: 'Naming, balancing and timing reactions',
      big: 'Reactions are named by what happens to the reactants: they combine, break up, displace or exchange partners, or burn. Each one also gives out or takes in heat. A reversible reaction in a closed vessel settles into dynamic equilibrium, and the speed of any reaction depends on concentration, temperature, surface area, pressure and catalysts. Water itself ionises slightly, which gives the pH scale.',
      hub: { name: 'Reactants → products', fig: figFour(),
        f: ['A + B → AB; AB → A + B', 'A + BC → AC + B', 'AB + CD → AD + CB', '$K_{w} = [\\text{H}^{+}][\\text{OH}^{-}] = 1 \\times 10^{-14}$'] },
      nodes: [
        { name: 'Combination and decomposition', fig: figDecomp3(), key: 'One product, or one reactant', note: 'Decomposition by heat, electric current or light.' },
        { name: 'Single displacement', fig: figZnCu(), key: 'A more reactive element takes the place of a less reactive one', note: 'Zn + CuSO₄ → ZnSO₄ + Cu' },
        { name: 'Double displacement', fig: figPpt(), key: 'Two compounds exchange ions', note: 'Precipitation and neutralisation.' },
        { name: 'Combustion and heat', fig: figThermo(), key: 'Burning in oxygen gives heat and light', note: 'Exothermic gives out heat; endothermic takes it in.' },
        { name: 'Reversible reactions and equilibrium', fig: figRates(), key: 'Forward rate = backward rate', note: 'Dynamic; needs a closed system.' },
        { name: 'Rate of reaction', fig: figSurface(), key: 'Change in concentration per unit time', note: 'Concentration, temperature, surface area, pressure, catalyst.' },
        { name: 'Ionic product of water', fig: figLog(), key: '$[\\text{H}^{+}] = [\\text{OH}^{-}] = 1 \\times 10^{-7}$ M in pure water', note: '$\\text{pH} = -\\log_{10}[\\text{H}^{+}]$' },
        { name: 'pH in everyday life', fig: figPH(), key: 'Below 7 acidic, 7 neutral, above 7 basic', note: 'Blood 7.35 to 7.45; tooth decay below about 5.5.' }
      ],
      links: [[0, 1, 'the activity series decides'], [1, 2, 'an element swaps, then two compounds swap in'], [2, 7, 'acid + base → salt + water links to'], [3, 0, 'heat drives thermal decomposition, as in'], [4, 5, 'equilibrium is reached when two rates are equal, so see'], [6, 7, 'taking $-\\log_{10}$ gives'], [3, 5, 'temperature also changes the']],
      flow: { title: 'How to name a reaction', steps: ['Count the reactants and the products', 'One product: combination; one reactant: decomposition (name the energy)', 'An element and a compound: single displacement (check the activity series)', 'Two compounds swapping ions: double displacement (precipitate or water)', 'A fuel burning in oxygen: combustion, always exothermic', 'Balance it and count every atom'] },
      numbers: [['$1 \\times 10^{-14}$', '$K_{w}$ at 25 °C'], ['$1 \\times 10^{-7}$ M', '[H⁺] and [OH⁻] in pure water'], ['7', 'pH of pure water at 25 °C'], ['14', 'pH + pOH'], ['7.35 to 7.45', 'pH of human blood'], ['5.5', 'below this pH, tooth decay starts']],
      connect: { before: ['Unit 7: atoms and molecules (balancing)', 'Unit 9: solutions'], after: ['Unit 11: carbon and its compounds', 'Class 11 Chemistry: equilibrium'] }
    }
  };
})();
