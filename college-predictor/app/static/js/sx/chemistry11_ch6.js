/* Chemistry Studio (Class 11), Chapter 6 Equilibrium: Quick sheet, Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   Scope: the rationalised NCERT Class 11 chapter and CBSE 2025-26 Unit 6, as on the lesson page static/js/chemistry11_ch6.js.
   Constants as on the lesson page: Kw = 1.0 × 10⁻¹⁴ at 298 K, R = 8.314 J K⁻¹ mol⁻¹ = 0.0831 L bar K⁻¹ mol⁻¹, Ka(CH₃COOH) = 1.8 × 10⁻⁵ (pKa 4.74),
   Kb(NH₃) = 1.8 × 10⁻⁵ (pKb 4.74), Ksp(AgCl) = 1.8 × 10⁻¹⁰. */
(function () {
  var F = window.SX_FIG, C = F.C;
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function M(x, y, t, o) { return F.mlab(x, y, t, o); }
  // a plot box shared by the graphs: x and y data ranges mapped onto (30, 10) to (180, 100)
  function box(fn, X, Y, o) { return F.plot(fn, Object.assign({ x: X, y: Y, bx: 30, by: 10, bw: 150, bh: 90 }, o || {})); }

  // ---- figures (each a function, so every place gets its own copy)
  // concentrations level off at equilibrium (not equal to each other)
  function fDyn() {
    return F.axes({ w: 190, h: 124, ox: 30, oy: 100, x: 'time', y: 'concentration', label: 'concentrations of reactants and products against time: both level off at equilibrium, though they are not equal',
      extra: box(function (x) { return 0.3 + 0.6 * Math.exp(-6 * x); }, [0, 1], [0, 1], { c: C.navy }) + box(function (x) { return 0.55 * (1 - Math.exp(-6 * x)); }, [0, 1], [0, 1], { c: C.or }) +
        F.line(126, 12, 126, 100, { c: C.mut, w: 1, dash: 1 }) + T(153, 18, 'equilibrium', { s: 10, c: C.mut }) + T(153, 40, 'products', { s: 10, c: C.or }) + T(153, 86, 'reactants', { s: 10 }) });
  }
  // rates meet and stay equal (the hub)
  function fRates(w, h) {
    w = w || 230; h = h || 150;
    var oy = h - 26, bx = 34, bw = w - 48, bh = oy - 14;
    function P(fn) { return F.plot(fn, { x: [0, 1], y: [0, 1], bx: bx, by: 14, bw: bw, bh: bh, c: arguments[1] }); }
    var xe = bx + 0.6 * bw;
    return F.axes({ w: w, h: h, ox: bx, oy: oy, x: 'time', y: 'rate', label: 'forward rate falls and backward rate rises until they are equal: dynamic equilibrium',
      extra: '<rect x="' + xe + '" y="14" width="' + (bx + bw - xe) + '" height="' + bh + '" fill="' + C.ok2 + '" opacity=".55"/>' +
        P(function (x) { return 0.45 + 0.5 * Math.exp(-9 * x); }, C.navy) + P(function (x) { return 0.45 * (1 - Math.exp(-9 * x)); }, C.or) +
        T(bx + 52, 22, 'forward rate', { s: 10.5 }) + T(bx + 52, oy - 10, 'backward rate', { s: 10.5, c: C.or }) +
        T((xe + bx + bw) / 2, 30, 'rf = rb', { s: 11, c: C.ok }) + T((xe + bx + bw) / 2, oy - 26, 'equilibrium', { s: 10, c: C.ok, b: 0 }) });
  }
  // what the size of K says
  function fKscale() {
    var s = F.rect(10, 34, 50, 18, { fill: '#fde3e3', c: 'none', w: 0 }) + F.rect(60, 34, 70, 18, { fill: '#fff1d6', c: 'none', w: 0 }) + F.rect(130, 34, 50, 18, { fill: C.ok2, c: 'none', w: 0 }) +
      F.rect(10, 34, 170, 18, { c: C.navy, w: 1.2 }) + F.line(60, 30, 60, 56, { c: C.navy, w: 1.2 }) + F.line(130, 30, 130, 56, { c: C.navy, w: 1.2 });
    return F.svg(190, 92, s + T(35, 20, 'K < 10⁻³', { s: 10 }) + T(95, 20, '10⁻³ to 10³', { s: 10 }) + T(155, 20, 'K > 10³', { s: 10 }) +
      T(35, 66, 'reactants', { s: 9.5, c: C.bad }) + T(95, 66, 'both', { s: 9.5, c: C.amber }) + T(155, 66, 'products', { s: 9.5, c: C.ok }) + T(95, 84, 'what the size of K tells you', { s: 9.5, b: 0, c: C.mut }),
      'a scale of K: below 10 to the minus 3 mostly reactants, between, appreciable amounts of both, above 10 cubed mostly products');
  }
  // heterogeneous: CaCO3 in a closed vessel
  function fHet() {
    var s = F.rect(14, 14, 106, 78, { c: C.navy, w: 1.6, r: 4 }) + F.rect(20, 72, 42, 18, { fill: '#e6e1d4', c: C.mut, w: 1 }) + F.rect(70, 76, 42, 14, { fill: '#f4f1ea', c: C.mut, w: 1 });
    [[30, 30], [52, 44], [76, 28], [100, 46], [40, 56], [88, 60], [64, 36]].forEach(function (p) { s += F.dot(p[0], p[1], C.or, 3.2); });
    return F.svg(190, 120, s + T(41, 104, 'CaCO₃(s)', { s: 9.5 }) + T(91, 104, 'CaO(s)', { s: 9.5 }) + T(156, 36, 'CO₂(g)', { s: 10, c: C.or }) +
      T(156, 64, 'Kp = p(CO₂)', { s: 9.5, b: 0, c: C.ink }), 'calcium carbonate and calcium oxide in a closed vessel with carbon dioxide gas: only the gas enters K');
  }
  // Q against K on a number line
  function fQK() {
    var s = F.line(12, 46, 178, 46, { c: C.mut, w: 1.4 }) + F.line(95, 36, 95, 56, { c: C.navy, w: 2.4 }) + T(95, 26, 'K', { s: 12 }) +
      F.dot(40, 46, C.or, 4) + T(40, 62, 'Q < K', { s: 10, c: C.or }) + F.arrow(48, 38, 84, 38, { c: C.or, w: 1.6, h: 6 }) + T(55, 26, 'forward', { s: 9.5, c: C.or, b: 0 }) +
      F.dot(150, 46, C.vio, 4) + T(150, 62, 'Q > K', { s: 10, c: C.vio }) + F.arrow(142, 38, 106, 38, { c: C.vio, w: 1.6, h: 6 }) + T(136, 26, 'backward', { s: 9.5, c: C.vio, b: 0 });
    return F.svg(190, 92, s + T(95, 82, 'the mixture moves until Q = K', { s: 9.5, b: 0, c: C.mut }), 'a number line with K in the middle: a mixture with Q below K goes forward, one with Q above K goes backward');
  }
  // adding a reactant: spike then partial readjustment
  function fAdd() {
    var r = F.path('M30 82 L92 82 L92 30 C110 52 130 64 178 66', { c: C.navy, w: 2 }), p = F.path('M30 60 L92 60 C110 52 130 46 178 44', { c: C.or, w: 2 });
    return F.axes({ w: 190, h: 124, ox: 30, oy: 100, x: 'time', y: 'concentration', label: 'a reactant is added to an equilibrium: its concentration jumps, then falls as more product forms, settling above its old value',
      extra: r + p + F.line(92, 12, 92, 100, { c: C.mut, w: 1, dash: 1 }) + T(124, 20, 'reactant added', { s: 9.5, c: C.bad }) + T(58, 92, 'reactant', { s: 10 }) + T(58, 50, 'product', { s: 10, c: C.or }) +
        T(150, 34, 'more product', { s: 9.5, c: C.or, b: 0 }) });
  }
  // temperature changes K
  function fTemp() {
    return F.axes({ w: 190, h: 124, ox: 30, oy: 100, x: 'temperature', y: 'K', label: 'K against temperature: it rises for an endothermic reaction and falls for an exothermic one',
      extra: box(function (x) { return 0.08 + 0.85 * x * x; }, [0, 1], [0, 1], { c: C.or }) + box(function (x) { return 0.9 - 0.75 * Math.sqrt(x); }, [0, 1], [0, 1], { c: C.navy }) +
        T(132, 22, 'ΔH > 0', { s: 10.5, c: C.or }) + T(150, 66, 'ΔH < 0', { s: 10.5 }) + T(74, 22, 'endothermic', { s: 9, c: C.or, b: 0 }) + T(110, 92, 'exothermic', { s: 9, b: 0 }) });
  }
  // pressure: squeeze, fewer gas moles
  function fPress() {
    var s = F.rect(20, 30, 60, 70, { c: C.navy, w: 1.6 }) + F.rect(21, 30, 58, 6, { fill: C.f2, c: C.navy, w: 1 }) + F.rect(110, 54, 60, 46, { c: C.navy, w: 1.6 }) + F.rect(111, 54, 58, 6, { fill: C.f2, c: C.navy, w: 1 }) +
      F.arrow(140, 22, 140, 48, { c: C.bad, w: 2, h: 6 }) + F.arrow(86, 66, 104, 66, { c: C.mut, w: 1.3, h: 5 });
    [[32, 50], [50, 46], [68, 52], [36, 70], [58, 66], [44, 88], [66, 86], [30, 90]].forEach(function (p) { s += F.dot(p[0], p[1], C.navy, 3.2); });
    [[124, 72], [146, 70], [160, 88], [132, 90]].forEach(function (p) { s += F.dot(p[0], p[1], C.or, 4); });
    return F.svg(190, 124, s + T(50, 112, '4 mol gas', { s: 10 }) + T(140, 112, '2 mol gas', { s: 10, c: C.or }) + T(50, 16, 'N₂ + 3H₂', { s: 10 }) + T(166, 30, 'squeeze', { s: 9.5, c: C.bad, b: 0 }),
      'squeezing the mixture N2 plus 3 H2 shifts it to 2 NH3, the side with fewer moles of gas');
  }
  // Bronsted-Lowry conjugate pairs
  function fConj() {
    var s = T(22, 52, 'HA', { s: 13 }) + T(46, 52, '+', { s: 13 }) + T(72, 52, 'H₂O', { s: 13 }) + F.arrow(92, 52, 114, 52, { c: C.navy, eq: 1 }) + T(134, 52, 'A⁻', { s: 13 }) + T(152, 52, '+', { s: 13 }) + T(174, 52, 'H₃O⁺', { s: 13 });
    s += F.path('M22 42 Q78 4 134 42', { c: C.or, w: 1.5 }) + T(78, 13, 'conjugate pair', { s: 9.5, c: C.or }) + F.path('M72 62 Q123 100 174 62', { c: C.teal, w: 1.5 }) + T(123, 92, 'conjugate pair', { s: 9.5, c: C.teal });
    return F.svg(196, 118, s + T(98, 110, 'acid gives H⁺, base takes H⁺', { s: 9.5, b: 0, c: C.mut }), 'HA plus water gives A minus plus hydronium: HA and A minus are one conjugate pair, water and hydronium the other');
  }
  // pH scale
  function fPH() {
    var cols = ['#c23a3a', '#cf4b33', '#d65f2c', '#d98a00', '#d9a400', '#c9b300', '#8fae2a', '#1a8f5a', '#168a76', '#0f8a8a', '#1f7bb0', '#2f6fd6', '#2655b8', '#1d469f', '#0E3A8A'], s = '', i;
    for (i = 0; i < 14; i++) s += F.rect(11 + i * 12, 40, 12, 18, { fill: cols[i], c: 'none', w: 0 });
    s += F.rect(11, 40, 168, 18, { c: C.ink, w: 1 }) + F.line(95, 34, 95, 64, { c: C.ink, w: 1.4 });
    s += T(11, 72, '0', { s: 10, c: C.mut }) + T(95, 72, '7', { s: 10, c: C.mut }) + T(179, 72, '14', { s: 10, c: C.mut });
    s += T(40, 26, 'acidic', { s: 10.5, c: C.bad }) + T(95, 22, 'neutral', { s: 10, c: C.ok }) + T(150, 26, 'basic', { s: 10.5 });
    return F.svg(190, 104, s + T(95, 92, 'pH = −log[H₃O⁺], at 298 K', { s: 10, b: 0, c: C.ink }), 'the pH scale from 0 to 14: below 7 acidic, 7 neutral, above 7 basic at 298 K');
  }
  // strong against weak acid: particles
  function fWeak() {
    var s = F.beakerFrag(14, 30, 70, 66, { level: 0.8 }) + F.beakerFrag(108, 30, 70, 66, { level: 0.8 });
    [[26, 50], [44, 60], [62, 48], [30, 76], [52, 84], [70, 72]].forEach(function (p, i) { s += F.lab(p[0], p[1], '+', { s: 12, b: 1, c: C.bad }) + F.lab(p[0] + 9, p[1] + 3, '−', { s: 12, b: 1, c: C.navy }); });
    [[122, 48], [146, 52], [164, 70], [126, 74], [150, 84]].forEach(function (p) { s += F.ell(p[0], p[1], 7, 4.5, C.f2, C.navy); });
    s += F.lab(160, 46, '+', { s: 12, b: 1, c: C.bad }) + F.lab(168, 50, '−', { s: 12, b: 1, c: C.navy });
    return F.svg(190, 124, s + T(49, 18, 'HCl', { s: 10.5 }) + T(143, 18, 'CH₃COOH', { s: 10.5 }) + T(49, 110, 'all ions', { s: 10, b: 0, c: C.ink }) + T(143, 110, 'mostly molecules', { s: 10, b: 0, c: C.ink }),
      'a strong acid such as HCl is fully ionised; a weak acid such as ethanoic acid stays mostly as molecules with only a few ions');
  }
  // salt hydrolysis table
  function fSalt() {
    return F.svg(196, 112, F.grid(3, 4, [44, 44, 40, 62], 20, [['acid', 'base', 'pH', 'example'], ['strong', 'strong', '= 7', 'NaCl'], ['strong', 'weak', '< 7', 'NH₄Cl'], ['weak', 'strong', '> 7', 'CH₃COONa'], ['weak', 'weak', 'depends', 'CH₃COONH₄']], { s: 9.5 }),
      'the parent acid and base decide the pH of a salt solution: strong and strong neutral, strong acid and weak base acidic, weak acid and strong base basic, weak and weak depends on pKa and pKb');
  }
  // titration curve of 25 mL 0.10 M CH3COOH with 0.10 M NaOH, solved from the charge balance
  function pHof(V) {
    var Ka = 1.8e-5, Kw = 1e-14, Ca = 2.5 / (25 + V), Na = 0.1 * V / (25 + V), lo = -14, hi = 0, k;
    for (k = 0; k < 60; k++) { var m = (lo + hi) / 2, h = Math.pow(10, m), f = h + Na - Kw / h - Ca * Ka / (Ka + h); if (f > 0) hi = m; else lo = m; }
    return -(lo + hi) / 2;
  }
  function fTitr() {
    var X = function (v) { return 30 + v / 50 * 150; }, Y = function (p) { return 100 - p / 14 * 90; };
    return F.axes({ w: 190, h: 124, ox: 30, oy: 100, x: 'mL of 0.10 M NaOH', y: 'pH', label: 'titration of 25 mL of 0.10 M ethanoic acid with 0.10 M sodium hydroxide: a flat buffer region with pH equal to pKa at the half-way point',
      extra: '<rect x="' + X(2.3) + '" y="10" width="' + (X(22.7) - X(2.3)) + '" height="90" fill="' + C.ok2 + '" opacity=".6"/>' +
        F.plot(pHof, { x: [0.05, 50], y: [0, 14], bx: X(0.05), by: 10, bw: X(50) - X(0.05), bh: 90, n: 200 }) +
        F.line(30, Y(4.74), X(12.5), Y(4.74), { c: C.mut, w: 1, dash: 1 }) + F.dot(X(12.5), Y(4.74), C.navy, 3.2) +
        T(74, 22, 'buffer region', { s: 9.5, c: C.ok }) + T(76, Y(4.74) + 12, 'pH = pKa', { s: 9.5 }) + T(18, Y(4.74), '4.74', { s: 8.5, c: C.mut, b: 0 }) + T(150, 46, 'excess OH⁻', { s: 9.5, c: C.or, b: 0 }) });
  }
  // a saturated solution of CaF2 over its solid
  function fKsp() {
    var s = F.beakerFrag(28, 22, 84, 86, { level: 0.82 }) + F.rect(36, 94, 68, 12, { fill: '#e6e1d4', c: C.mut, w: 1 });
    [[46, 46], [80, 56], [62, 76]].forEach(function (p) { s += F.circ(p[0], p[1], 5.5, { fill: C.f2, c: C.navy, w: 1.2 }); });
    [[60, 40], [94, 44], [44, 66], [98, 70], [78, 84], [50, 86]].forEach(function (p) { s += F.dot(p[0], p[1], C.or, 3); });
    return F.svg(190, 120, s + T(152, 34, 'Ca²⁺: s', { s: 10.5 }) + T(152, 54, 'F⁻: 2s', { s: 10.5, c: C.or }) + T(152, 80, 'Ksp = 4s³', { s: 10.5, c: C.bad }) + T(70, 114, 'solid CaF₂', { s: 9.5, b: 0, c: C.ink }),
      'a saturated solution of calcium fluoride over the solid: s mol per litre of calcium ions and 2s of fluoride ions, so Ksp is 4 s cubed');
  }
  // common-ion effect on AgCl, on a log scale
  function fCommon() {
    var Y = function (lg) { return 100 - (lg + 10) / 6 * 84; };
    return F.svg(190, 124, F.line(36, 100, 176, 100, { c: C.mut, w: 1.2 }) + F.line(36, 100, 36, 12, { c: C.mut, w: 1.2 }) +
      F.rect(58, Y(-4.87), 40, 100 - Y(-4.87), { fill: C.f2, c: C.navy, w: 1.2 }) + F.rect(122, Y(-8.74), 40, 100 - Y(-8.74), { fill: C.or2, c: C.or, w: 1.2 }) +
      T(78, Y(-4.87) - 9, '1.3 × 10⁻⁵', { s: 9.5 }) + T(142, Y(-8.74) - 9, '1.8 × 10⁻⁹', { s: 9.5, c: C.or }) + T(78, 112, 'in water', { s: 9.5, b: 0, c: C.ink }) + T(142, 112, 'in 0.10 M NaCl', { s: 9.5, b: 0, c: C.ink }) +
      T(30, 100, '10⁻¹⁰', { s: 8, b: 0, c: C.mut, a: 'end' }) + T(30, 16, '10⁻⁴', { s: 8, b: 0, c: C.mut, a: 'end' }),
      'solubility of silver chloride on a log scale: 1.3 times 10 to the minus 5 mol per litre in water, 1.8 times 10 to the minus 9 in 0.10 M sodium chloride');
  }
  // a salt solution with its pH (for the types row)
  function fSaltBeaker(name, pH, col) {
    return F.svg(120, 100, F.beakerFrag(30, 18, 60, 64, { level: 0.75, fill: col }) + T(60, 50, pH, { s: 12 }) + T(60, 94, name, { s: 10, b: 0, c: C.ink }), name + ' solution, ' + pH);
  }

  window.SX = {
    studio: 'chemistry11', id: 'ch6',

    sheet: {
      title: 'Equilibrium',
      sub: 'Dynamic equilibrium, $K_c$ and $K_p$, the reaction quotient, Le Chatelier’s principle, acids and bases, pH, weak electrolytes, hydrolysis, buffers and solubility product, on one page.',
      parts: [
        { name: 'Chemical equilibrium', panels: [
          { name: 'Dynamic equilibrium', given: 'closed system, constant $T$', fig: fDyn(), f: ['rate (forward) $=$ rate (backward)'],
            pts: ['Measurable properties stop changing, but both processes go on', 'Can be reached from either side', 'Physical examples: ice and water at 273 K, liquid and vapour in a closed flask, a saturated solution, $\\mathrm{CO_2}$ in soda water'] },
          { name: 'Law of chemical equilibrium', fig: fKscale(), f: ['$aA + bB \\rightleftharpoons cC + dD$', '$K_c = \\dfrac{[C]^c[D]^d}{[A]^a[B]^b}$', 'Reverse: $1/K_c$; equation $\\times n$: $K_c^{\\,n}$; add two equations: $K_1K_2$'],
            pts: ['Equilibrium concentrations in mol L⁻¹; leave out pure solids and pure liquids', '$K$ depends only on temperature, for a given equation', 'Unit $(\\text{mol L}^{-1})^{\\Delta n}$; none when $\\Delta n = 0$'] },
          { name: '$K_p$ and heterogeneous equilibria', fig: fHet(), f: ['$K_p = K_c(RT)^{\\Delta n}$', '$p = [\\text{gas}]RT,\\ \\ p_i = x_iP$'],
            pts: ['$\\Delta n$ counts gas moles only: products minus reactants', 'Use $R = 0.0831$ L bar K⁻¹ mol⁻¹ with $p$ in bar', 'CaCO₃(s) ⇌ CaO(s) + CO₂(g): $K_p = p_{\\mathrm{CO_2}}$'] },
          { name: 'Reaction quotient $Q$', fig: fQK(), f: ['$Q_c$: same form as $K_c$, with concentrations at this moment'],
            pts: ['$Q_c \\lt K_c$: net forward', '$Q_c \\gt K_c$: net backward', '$Q_c = K_c$: at equilibrium'] },
          { name: '$K$ and Gibbs energy', f: ['$\\Delta G = \\Delta G^\\circ + RT\\ln Q$', '$\\Delta G^\\circ = -RT\\ln K = -2.303\\,RT\\log K$'],
            pts: ['$\\Delta G^\\circ \\lt 0$ gives $K \\gt 1$; $\\Delta G^\\circ \\gt 0$ gives $K \\lt 1$', 'At equilibrium $\\Delta G = 0$, not $\\Delta G^\\circ$', 'Here $R = 8.314$ J K⁻¹ mol⁻¹'] },
          { name: 'Le Chatelier: concentration and pressure', fig: fAdd(),
            pts: ['A disturbed equilibrium shifts to partly undo the change', 'Add a reactant or remove a product: shifts forward, $K$ unchanged', 'Higher pressure (smaller volume) favours fewer gas moles; no effect if $\\Delta n_g = 0$'] },
          { name: 'Temperature, catalyst, inert gas', fig: fTemp(),
            pts: ['Only temperature changes $K$: up for $\\Delta H \\gt 0$, down for $\\Delta H \\lt 0$', 'A catalyst brings equilibrium sooner, at the same position', 'Inert gas at constant volume: no shift', 'Haber process: about 700 K, 200 atm, iron catalyst'] }
        ] },
        { name: 'Ionic equilibrium', panels: [
          { name: 'Acids and bases', fig: fConj(),
            pts: ['Arrhenius: gives H⁺ (as H₃O⁺) or OH⁻ in water', 'Brønsted-Lowry: proton donor and acceptor; a conjugate pair differs by one H⁺', 'Lewis: electron-pair acceptor (BF₃, AlCl₃, Co³⁺) and donor (NH₃, OH⁻)', 'Stronger acid, weaker conjugate base'] },
          { name: '$K_w$ and pH', given: '298 K', fig: fPH(), f: ['$K_w = [\\mathrm{H_3O^+}][\\mathrm{OH^-}] = 1.0 \\times 10^{-14}$', '$\\text{pH} = -\\log[\\mathrm{H_3O^+}]$', '$\\text{pH} + \\text{pOH} = 14$'],
            pts: ['$K_w$ rises with temperature: hot pure water has pH below 7 but is still neutral', 'One pH unit is a tenfold change in $[\\mathrm{H_3O^+}]$'] },
          { name: 'Weak acids and bases', fig: fWeak(), f: ['$K_a = \\dfrac{C\\alpha^2}{1 - \\alpha}$', '$\\alpha \\approx \\sqrt{K_a/C},\\ \\ [\\mathrm{H_3O^+}] \\approx \\sqrt{K_aC}$', '$K_a \\times K_b = K_w$, so $pK_a + pK_b = 14$'],
            pts: ['Shortcut valid when $\\alpha$ is under 5%; otherwise solve the quadratic', 'Dilution raises $\\alpha$ but lowers $[\\mathrm{H_3O^+}]$'] },
          { name: 'Polybasic acids and acid strength',
            pts: ['Protons leave one at a time: $K_{a1} \\gt K_{a2} \\gt K_{a3}$ (H₂CO₃, H₂S, H₃PO₄)', 'Down a group, bond strength wins: HF &lt; HCl &lt; HBr &lt; HI', 'Along a period, electronegativity wins: CH₄ &lt; NH₃ &lt; H₂O &lt; HF', 'Strong electrolytes ionise almost fully; weak ones only partly'] },
          { name: 'Common ion and hydrolysis of salts', fig: fSalt(), f: ['$K_h = K_w/K_a$', 'Weak acid, strong base: $\\text{pH} = 7 + \\tfrac{1}{2}(pK_a + \\log C)$', 'Weak base, strong acid: $\\text{pH} = 7 - \\tfrac{1}{2}(pK_b + \\log C)$', 'Weak acid, weak base: $\\text{pH} = 7 + \\tfrac{1}{2}(pK_a - pK_b)$'],
            pts: ['A common ion pushes a weak equilibrium back: CH₃COONa lowers the ionisation of CH₃COOH'] },
          { name: 'Buffer solutions', fig: fTitr(), f: ['$\\text{pH} = pK_a + \\log\\dfrac{[\\text{salt}]}{[\\text{acid}]}$', '$\\text{pOH} = pK_b + \\log\\dfrac{[\\text{salt}]}{[\\text{base}]}$'],
            pts: ['Acidic: CH₃COOH + CH₃COONa; basic: NH₃ + NH₄Cl', 'Best when the ratio is near 1, so pH ≈ $pK_a$', 'Moles can replace concentrations in the ratio'] },
          { name: 'Solubility product', fig: fKsp(), f: ['$K_{sp} = s^2$ (AgCl), $4s^3$ (CaF₂), $27s^4$ (Fe(OH)₃)', '$Q \\gt K_{sp}$: precipitate forms'],
            pts: ['Compare solubility through $s$ when the formula types differ', 'A common ion lowers $s$, not $K_{sp}$', 'Use concentrations after mixing'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['Flip the equation: invert $K$. Double it: square $K$. Add two: multiply', 'Half-way through a weak acid titration, pH $= pK_a$', '$s^2$, $4s^3$, $27s^4$ for salts giving 2, 3 and 4 ions'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Putting solids or pure liquids in $K$ or in $\\Delta n$', 'Using $R = 8.314$ with bar and mol L⁻¹', 'Saying a catalyst raises the yield, or that adding a reactant changes $K$', 'pH of $10^{-8}$ M HCl is about 6.98, not 8', 'Ranking solubility by $K_{sp}$ for different formula types'] },
        { kind: 'key', title: 'Values to know', items: ['$K_w = 1.0 \\times 10^{-14}$ at 298 K', '$R = 0.0831$ L bar K⁻¹ mol⁻¹ $= 8.314$ J K⁻¹ mol⁻¹', '$pK_a$ (CH₃COOH) $= 4.74$, $pK_b$ (NH₃) $= 4.74$', '$K_{sp}$ (AgCl) $= 1.8 \\times 10^{-10}$'] },
        { kind: 'tip', title: 'Exam focus', items: ['CBSE: Kc and Kp numericals, Le Chatelier, pH, buffers and solubility product', 'JEE Main and NEET: Kp from Kc, degree of dissociation, pH of weak acids, salts and buffers, Ksp with a common ion'] }
      ]
    },

    tips: {
      title: 'Equilibrium',
      tagline: 'Write K, compare Q, push back like Le Chatelier, and every ionic sum is a log away.',
      about: { text: 'In a closed system a reversible reaction settles where the forward and backward rates are equal. The <b>equilibrium constant</b> $K$ measures how far it goes, $Q$ tells you which way a mixture will move, and Le Chatelier’s principle predicts what a change does. The same ideas, applied to ions in water, give pH, weak acids and bases, buffers and solubility product.', fig: fDyn() },
      example: { text: 'At equilibrium in a 1.0 L flask for H₂ + I₂ ⇌ 2HI: $[\\mathrm{H_2}] = [\\mathrm{I_2}] = 0.22$ and $[\\mathrm{HI}] = 1.56$ mol L⁻¹. $K_c = \\dfrac{1.56^2}{0.22 \\times 0.22} = \\dfrac{2.434}{0.0484} = 50.3$, with no unit because $\\Delta n = 0$.', fig: fKscale() },
      remember: ['Use equilibrium concentrations in $K$, never the starting amounts', 'Only temperature changes $K$', 'pH $+$ pOH $= 14$ holds at 298 K only'],
      tips: [
        { icon: 'swap', col: 'navy', title: 'Combine K by the equation', how: 'Reverse the equation: $1/K$. Multiply it by $n$: $K^n$ (half means square root). Add two equations: multiply their constants.', fig: fKscale(),
          ex: ['N₂ + 3H₂ ⇌ 2NH₃, $K_c = 0.50$', '2NH₃ ⇌ N₂ + 3H₂: $1/0.50 = 2.0$; ½N₂ + 3/2 H₂ ⇌ NH₃: $\\sqrt{0.50} = 0.71$'] },
        { icon: 'plus', col: 'or', title: 'One RT for every extra gas mole', how: 'Find $\\Delta n$ from gases only, then $K_p = K_c(RT)^{\\Delta n}$ with $R = 0.0831$ and $T$ in K.', fig: fHet(),
          ex: ['N₂O₄ ⇌ 2NO₂, $K_c = 6.06 \\times 10^{-3}$ at 298 K, $\\Delta n = 1$', '$K_p = 6.06 \\times 10^{-3} \\times 0.0831 \\times 298 = 0.150$ bar'] },
        { icon: 'compass', col: 'teal', title: 'Q against K for direction', how: 'Put the present concentrations into the $K$ expression to get $Q$. The mixture moves to make $Q$ equal to $K$.', fig: fQK(),
          ex: ['$K_c = 49$ for H₂ + I₂ ⇌ 2HI; 1.0 L holds 0.50 mol H₂, 0.50 mol I₂, 1.0 mol HI', '$Q_c = \\dfrac{1.0^2}{0.50 \\times 0.50} = 4.0 \\lt 49$: goes forward'] },
        { icon: 'sigma', col: 'vio', title: 'ICE table with a square root', how: 'Write Initial, Change (in the ratio of the coefficients) and Equilibrium rows. If both sides are perfect squares, take the root before solving.', fig: fDyn(),
          ex: ['1.0 mol each of H₂ and I₂ in 1.0 L, $K_c = 49$', '$\\dfrac{(2x)^2}{(1.0 - x)^2} = 49 \\Rightarrow \\dfrac{2x}{1.0 - x} = 7$, $x = 0.778$; $[\\mathrm{HI}] = 1.56$ mol L⁻¹'] },
        { icon: 'loop', col: 'amber', title: 'Le Chatelier in three questions', how: 'Which side has fewer gas moles? Is the forward reaction exo- or endothermic? Is anything added or removed? A catalyst and an inert gas at constant volume do nothing to the position.', fig: fPress(),
          ex: ['2SO₂ + O₂ ⇌ 2SO₃, $\\Delta H \\lt 0$', 'More pressure: forward. Hotter: backward and $K$ falls. Catalyst: no shift'] },
        { icon: 'drop', col: 'ok', title: 'Weak acid: root of K times C', how: 'Use $[\\mathrm{H_3O^+}] = \\sqrt{K_aC}$, then check $\\alpha = x/C$ is under 5%. If not, solve $x^2 + K_ax - K_aC = 0$.', fig: fWeak(),
          ex: ['0.10 M CH₃COOH, $K_a = 1.8 \\times 10^{-5}$', '$x = \\sqrt{1.8 \\times 10^{-6}} = 1.34 \\times 10^{-3}$ M, $\\alpha = 1.3\\%$, pH $= 2.87$'] },
        { icon: 'layers', col: 'navy', title: 'Henderson in moles', how: 'React the added strong acid or base with the buffer first, update the moles, then use $\\text{pH} = pK_a + \\log(n_{\\text{salt}}/n_{\\text{acid}})$.', fig: fTitr(),
          ex: ['10 mmol CH₃COOH + 10 mmol CH₃COONa, add 1.0 mmol HCl', 'Salt 9.0, acid 11.0: pH $= 4.74 + \\log\\dfrac{9.0}{11.0} = 4.65$'] },
        { icon: 'target', col: 'or', title: 'Ksp: put the coefficients inside', how: 'For each ion write its concentration in terms of $s$, coefficient included, then multiply with the powers. With a common ion, use its concentration directly.', fig: fCommon(),
          ex: ['CaF₂, $K_{sp} = 5.3 \\times 10^{-9}$: $s(2s)^2 = 4s^3$, $s = 1.1 \\times 10^{-3}$ M', 'AgCl in 0.10 M NaCl: $s = \\dfrac{1.8 \\times 10^{-10}}{0.10} = 1.8 \\times 10^{-9}$ M'] },
        { icon: 'scale', col: 'teal', title: 'Salt pH: the strong parent decides', how: 'Name the acid and the base the salt came from. The stronger one sets the side of 7. Then use the hydrolysis formula.', fig: fSalt(),
          ex: ['0.10 M CH₃COONa, $pK_a = 4.74$', 'pH $= 7 + \\tfrac{1}{2}(4.74 + \\log 0.10) = 7 + \\tfrac{1}{2}(3.74) = 8.87$'] }
      ],
      types: { title: 'Three kinds of salt solution', items: [
        { name: 'NaCl', note: 'strong acid, strong base: pH 7', fig: fSaltBeaker('NaCl', 'pH 7', '#e3f4ea') },
        { name: 'NH₄Cl', note: 'NH₄⁺ gives H⁺ to water: acidic', fig: fSaltBeaker('NH₄Cl', 'pH < 7', '#fde3e3') },
        { name: 'CH₃COONa', note: 'CH₃COO⁻ takes H⁺ from water: basic', fig: fSaltBeaker('CH₃COONa', 'pH > 7', '#dbe7fb') }
      ] },
      checklist: ['Can you write $K_c$ and $K_p$ for homogeneous and heterogeneous reactions, with units?', 'Can you predict the direction from $Q$ and $K$?', 'Can you solve an ICE table and do the 5% check?', 'Can you apply Le Chatelier to the Haber process and to N₂O₄ ⇌ 2NO₂?', 'Can you find the pH of strong acids, weak acids, salts and buffers?', 'Can you relate $K_{sp}$ to $s$ and predict precipitation?'],
      motto: 'Products over reactants, and the system always pushes back.'
    },

    map: {
      title: 'Equilibrium',
      theme: 'Two opposing rates in balance',
      big: 'A reversible reaction in a closed system settles where the forward and backward rates are equal. $K$ fixes where that balance lies, $Q$ shows which way a mixture moves, and a disturbance is partly undone. Applied to ions in water, the same constant becomes $K_a$, $K_b$, $K_w$ and $K_{sp}$.',
      hub: { name: 'Dynamic equilibrium', fig: fRates(230, 150), f: ['rate (forward) $=$ rate (backward)', '$K_c = \\dfrac{[C]^c[D]^d}{[A]^a[B]^b}$', '$K_p = K_c(RT)^{\\Delta n}$'] },
      nodes: [
        { name: 'Equilibrium state', fig: fDyn(), key: 'properties constant', note: 'Closed system, constant temperature, reached from either side.' },
        { name: 'Equilibrium constant', fig: fHet(), key: '$K_p = K_c(RT)^{\\Delta n}$', note: 'Leave out pure solids and liquids; depends only on $T$.' },
        { name: 'Reaction quotient', fig: fQK(), key: '$Q \\lt K$: forward', note: 'Also $\\Delta G^\\circ = -RT\\ln K$.' },
        { name: 'Le Chatelier’s principle', fig: fAdd(), key: 'the system pushes back', note: 'Only temperature changes $K$.' },
        { name: 'Acids, bases and pH', fig: fPH(), key: '$K_w = 1.0 \\times 10^{-14}$', note: 'pH $+$ pOH $= 14$ at 298 K.' },
        { name: 'Weak electrolytes', fig: fWeak(), key: '$[\\mathrm{H_3O^+}] \\approx \\sqrt{K_aC}$', note: '$K_aK_b = K_w$; $\\alpha$ rises on dilution.' },
        { name: 'Hydrolysis and buffers', fig: fTitr(), key: '$\\text{pH} = pK_a + \\log\\dfrac{[\\text{salt}]}{[\\text{acid}]}$', note: 'The strong parent decides a salt’s pH.' },
        { name: 'Solubility product', fig: fKsp(), key: '$Q \\gt K_{sp}$: precipitate', note: 'A common ion lowers the solubility.' }
      ],
      links: [[0, 1, 'is measured by'], [1, 2, 'compared with Q gives the direction'], [2, 3, 'a change makes Q differ from K, so'], [1, 5, 'written for ionisation becomes Ka and Kb'], [4, 5, 'partial ionisation needs'], [5, 6, 'a weak acid with its salt makes'], [3, 7, 'a common ion pushes back'], [6, 7, 'pH controls which salts precipitate']],
      flow: { title: 'How to solve an equilibrium problem', steps: ['Write the balanced equation and the $K$ expression, leaving out solids and liquids', 'Change amounts to mol L⁻¹ (or partial pressures in bar)', 'Build an ICE table with one unknown $x$', 'Put it into $K$; drop $x$ only if it is under 5% of the start', 'Answer, check the units, and compare $Q$ with $K$ if asked about direction'] },
      numbers: [['$1.0 \\times 10^{-14}$', '$K_w$ at 298 K'], ['7', 'neutral pH at 298 K'], ['0.0831', '$R$ in L bar K⁻¹ mol⁻¹'], ['4.74', '$pK_a$ of ethanoic acid'], ['$1.8 \\times 10^{-10}$', '$K_{sp}$ of AgCl'], ['5%', 'limit for dropping $x$']],
      connect: { before: ['Chapter 1: mole concept and molarity', 'Chapter 5: Gibbs energy'], after: ['Class 12 Solutions and Electrochemistry (Nernst equation)', 'Class 12 Chemical Kinetics'] }
    }
  };
})();
