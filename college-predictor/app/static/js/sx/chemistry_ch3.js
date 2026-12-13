/* Chemistry Studio (Class 12), Chapter 3 Chemical Kinetics: Quick sheet, Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   Scope: CBSE 2025-26 and the rationalised NCERT chapter, as on the lesson page static/js/chemistry_ch3.js (integrated equations for zero and
   first order only; collision theory as an elementary idea). Constants: R = 8.314 J/(mol K), ln 2 = 0.693, 2.303 for log to ln. */
(function () {
  var F = window.SX_FIG, C = F.C;
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }

  // ---- figures (each a function, so every place gets its own copy)
  function fConcTime() {
    function px(t) { return 30 + t * 50; }
    function py(c) { return 100 - c * 90; }
    var r = Math.exp(-0.8);
    return F.axes({ w: 190, h: 124, ox: 30, oy: 100, x: 'time', y: 'concentration', label: 'reactant concentration falls and product concentration rises with time; the slope of the tangent gives the instantaneous rate',
      extra: F.plot(function (t) { return Math.exp(-t); }, { x: [0, 2.92], y: [0, 1], bx: 30, by: 10, bw: 146, bh: 90, c: C.navy }) + F.plot(function (t) { return 1 - Math.exp(-t); }, { x: [0, 2.92], y: [0, 1], bx: 30, by: 10, bw: 146, bh: 90, c: C.or }) +
        F.line(px(0.4), py(r + 0.4 * r), px(1.3), py(r - 0.5 * r), { c: C.bad, w: 1.4 }) + F.dot(px(0.8), py(r), C.bad, 3) +
        T(176, 72, 'reactant [R]', { a: 'end', s: 10 }) + T(176, 44, 'product [P]', { a: 'end', s: 10, c: C.or }) + T(90, 88, 'tangent', { a: 'end', s: 10, c: C.bad }) });
  }
  function fStoich() {
    var u = 26, s = T(100, 12, '2N₂O₅ → 4NO₂ + O₂', { s: 11.5 });
    [['N₂O₅ used', 2, C.navy], ['NO₂ formed', 4, C.or], ['O₂ formed', 1, C.teal]].forEach(function (r, i) {
      var y = 36 + i * 22; s += T(64, y, r[0], { a: 'end', s: 10, c: r[2] }) + F.arrow(70, y, 70 + r[1] * u, y, { c: r[2], w: 3, h: 7 }) + T(78 + r[1] * u, y, String(r[1]), { a: 'start', s: 11, c: r[2] });
    });
    return F.svg(200, 108, s + T(100, 100, 'rate = −½ d[N₂O₅]/dt', { s: 10, b: 0, c: C.ink }), 'for 2N2O5 giving 4NO2 and O2, the three concentrations change at rates in the ratio 2 to 4 to 1');
  }
  function fOrders() {
    var s = '';
    [[8, 'order 0', function (x) { return 0.5; }], [72, 'order 1', function (x) { return 0.85 * x; }], [136, 'order 2', function (x) { return 0.85 * x * x; }]].forEach(function (g) {
      var x0 = g[0];
      s += F.line(x0, 70, x0 + 54, 70, { c: C.mut, w: 1.1 }) + F.line(x0, 70, x0, 12, { c: C.mut, w: 1.1 }) +
        F.plot(g[2], { x: [0, 1], y: [0, 1], bx: x0, by: 12, bw: 52, bh: 58, c: C.or }) + T(x0 + 27, 84, g[1], { s: 10 });
    });
    return F.svg(200, 106, s + T(100, 99, 'rate (up) against [A] (across)', { s: 9.5, b: 0, c: C.ink }), 'rate against concentration: flat for zero order, a straight line for first order and a parabola for second order');
  }
  function fMech() {
    var s = F.rect(4, 10, 192, 22, { fill: '#ffe3e3', c: C.bad, w: 1.2, r: 5 }) +
      T(10, 21, 'H₂O₂ + I⁻ → H₂O + IO⁻', { a: 'start', s: 10.5, c: C.ink }) + T(188, 21, 'slow', { a: 'end', s: 10.5, c: C.bad }) +
      T(10, 48, 'H₂O₂ + IO⁻ → H₂O + I⁻ + O₂', { a: 'start', s: 9.5, c: C.ink }) + T(188, 48, 'fast', { a: 'end', s: 10.5, c: C.ok }) +
      F.line(10, 62, 190, 62, { c: C.mut, w: 1 }) + T(100, 78, 'rate = k[H₂O₂][I⁻]', { s: 11, c: C.or }) + T(100, 94, 'the slow step sets the rate', { s: 9.5, b: 0, c: C.ink });
    return F.svg(200, 102, s, 'the iodide-catalysed decomposition of hydrogen peroxide in two elementary steps; the slow first step decides the rate law');
  }
  function fUnits() {
    return F.svg(190, 100, F.grid(15, 6, [52, 110], 22, [['order', 'units of k'], ['0', 'mol L⁻¹ s⁻¹'], ['1', 's⁻¹'], ['2', 'L mol⁻¹ s⁻¹']], { s: 10.5 }),
      'a table of the units of the rate constant: zero order mol per litre per second, first order per second, second order litre per mol per second');
  }
  function fPseudo() {
    var s = F.beakerFrag(18, 18, 88, 92, { level: 0.75 }), i;
    for (i = 0; i < 22; i++) s += F.dot(26 + (i * 29) % 72, 46 + (i * 17) % 58, C.navy, 2.2);
    s += F.dot(44, 70, C.or, 4.5) + F.dot(80, 88, C.or, 4.5) + F.dot(62, 54, C.or, 4.5);
    s += T(116, 40, 'ester: few', { a: 'start', s: 10, c: C.or }) + T(116, 58, 'water: huge', { a: 'start', s: 10 }) + T(116, 72, 'excess', { a: 'start', s: 10 }) + T(116, 96, 'rate = k′[ester]', { a: 'start', s: 9.5, b: 0, c: C.ink });
    return F.svg(200, 120, s, 'hydrolysis of an ester in a large excess of water: the water concentration hardly changes, so the reaction behaves as first order');
  }
  function fZero() {
    return F.axes({ w: 190, h: 124, ox: 30, oy: 100, x: 'time', y: '[R]', label: 'zero order: concentration falls in a straight line with time, slope minus k',
      extra: F.line(30, 20, 150, 100, { c: C.or, w: 2.2 }) + F.dot(30, 20, C.navy, 3) + T(40, 14, '[R]₀', { a: 'start', s: 10.5 }) + T(104, 46, 'slope = −k', { a: 'start', s: 10, c: C.bad }) });
  }
  function fFirst() {
    return F.axes({ w: 190, h: 124, ox: 30, oy: 100, x: 'time', y: 'log [R]', label: 'first order: log of concentration falls in a straight line with time, slope minus k over 2.303',
      extra: F.line(30, 22, 176, 84, { c: C.or, w: 2.2 }) + F.dot(30, 22, C.navy, 3) + T(40, 14, 'log [R]₀', { a: 'start', s: 10.5 }) + T(86, 30, 'slope = −k/2.303', { a: 'start', s: 10, c: C.bad }) });
  }
  function fHalf() {
    var s = F.plot(function (t) { return Math.pow(2, -t); }, { x: [0, 3.65], y: [0, 1], bx: 30, by: 14, bw: 146, bh: 86, c: C.or }), k, yv;
    for (k = 1; k <= 3; k++) {
      yv = 100 - 86 * Math.pow(2, -k);
      s += F.line(30 + 40 * k, yv, 30 + 40 * k, 100, { c: C.mut, w: 1, dash: 1 }) + F.dot(30 + 40 * k, yv, C.navy, 3) + T(30 + 40 * k, 111, k === 1 ? 't½' : k + 't½', { s: 10 }) +
        T(36 + 40 * k, yv - 8, ['50%', '25%', '12.5%'][k - 1], { a: 'start', s: 10, c: C.navy });
    }
    return F.axes({ w: 190, h: 124, ox: 30, oy: 100, x: ' ', y: 'fraction left', label: 'first-order decay: half the reactant is left after one half-life, a quarter after two and an eighth after three', extra: s });
  }
  function fCollide() {
    function mol(x, y, rev) { return F.circ(x, y, 8, { fill: C.f2, c: C.navy, w: 1.3 }) + F.circ(x + (rev ? -13 : 13), y, 6, { fill: C.or2, c: C.or, w: 1.3 }); }
    var s = mol(22, 30) + F.arrow(44, 30, 58, 30, { c: C.mut, w: 1.3, h: 4 }) + mol(84, 30, 1) + F.arrow(116, 30, 102, 30, { c: C.mut, w: 1.3, h: 4 }) + T(128, 30, 'reacts', { a: 'start', s: 10.5, c: C.ok }) +
      mol(22, 80) + F.arrow(44, 80, 58, 80, { c: C.mut, w: 1.3, h: 4 }) + mol(70, 80) + F.arrow(108, 80, 94, 80, { c: C.mut, w: 1.3, h: 4 }) + T(128, 80, 'bounces off', { a: 'start', s: 10.5, c: C.bad }) +
      T(10, 52, 'right orientation, enough energy', { a: 'start', s: 9.5, b: 0, c: C.ink }) + T(10, 102, 'wrong orientation', { a: 'start', s: 9.5, b: 0, c: C.ink });
    return F.svg(200, 112, s, 'collision theory: molecules react only when they collide with enough energy and the right orientation');
  }
  function fProfile() {
    var s = F.path('M30 64 L48 64 C70 64 80 16 95 16 C110 16 120 84 142 84 L176 84', { c: C.navy, w: 2.2 }) + F.path('M48 64 C70 64 80 40 95 40 C110 40 120 84 142 84', { c: C.or, w: 2, dash: 1 }) +
      F.line(48, 64, 176, 64, { c: C.mut, w: 1, dash: 1 }) + F.line(40, 16, 92, 16, { c: C.mut, w: 1, dash: 1 }) +
      F.arrow(42, 62, 42, 18, { c: C.navy, w: 1.3, h: 4, both: 1 }) + F.arrow(95, 62, 95, 42, { c: C.or, w: 1.3, h: 4, both: 1 }) + F.arrow(166, 66, 166, 82, { c: C.bad, w: 1.3, h: 4, both: 1 }) +
      T(48, 36, 'Ea', { a: 'start', s: 11 }) + T(122, 36, 'catalyst', { a: 'start', s: 10, c: C.or }) + T(150, 74, 'ΔH', { a: 'end', s: 10.5, c: C.bad }) +
      T(95, 8, 'activated complex', { s: 9.5, b: 0, c: C.ink }) + T(60, 74, 'reactants', { s: 10 }) + T(160, 94, 'products', { s: 10 });
    return F.axes({ w: 190, h: 128, ox: 30, oy: 104, x: 'reaction coordinate', y: 'energy', label: 'energy profile: reactants climb over an energy barrier, the activation energy, to the activated complex and fall to products; a catalyst gives a lower barrier', extra: s });
  }
  function fArrh() {
    return F.axes({ w: 190, h: 124, ox: 30, oy: 100, x: '1/T', y: 'ln k', label: 'Arrhenius plot: ln k against 1 over T is a straight line with slope minus Ea over R and intercept ln A',
      extra: F.line(30, 24, 176, 90, { c: C.or, w: 2.2 }) + F.dot(30, 24, C.navy, 3) + T(40, 16, 'ln A', { a: 'start', s: 10.5 }) + T(96, 42, 'slope = −Ea/R', { a: 'start', s: 10, c: C.bad }) });
  }
  function fMB() {
    var o = { x: [0, 3], y: [0, 1], bx: 30, by: 12, bw: 146, bh: 88 };
    function mb(a) { return function (x) { return 3.7 * Math.pow(a, 1.5) * x * x * Math.exp(-1.6 * a * x * x); }; }
    var ex = 30 + 1.9 / 3 * 146;
    return F.axes({ w: 190, h: 124, ox: 30, oy: 100, x: 'kinetic energy', y: 'fraction', label: 'energy distribution of molecules at T and at T plus 10 K: at the higher temperature the area beyond the activation energy roughly doubles',
      extra: F.plot(mb(1), Object.assign({ c: C.navy }, o)) + F.plot(mb(0.62), Object.assign({ c: C.or, dash: 1 }, o)) + F.line(ex, 100, ex, 26, { c: C.bad, w: 1.3 }) +
        T(ex + 4, 22, 'Ea', { a: 'start', s: 10.5, c: C.bad }) + T(66, 16, 'T', { s: 10.5 }) + T(128, 44, 'T + 10 K', { a: 'start', s: 10, c: C.or }) });
  }

  window.SX = {
    studio: 'chemistry', id: 'ch3',

    sheet: {
      title: 'Chemical Kinetics',
      sub: 'Rate, rate law and order, molecularity, zero- and first-order integrated laws, half-life, collision theory and the Arrhenius equation, on one page.',
      parts: [
        { name: 'Rate and rate law', panels: [
          { name: 'Rate of a reaction', fig: fConcTime(), f: ['Average: $r = -\\dfrac{\\Delta[R]}{\\Delta t} = \\dfrac{\\Delta[P]}{\\Delta t}$', 'Instantaneous: $r = -\\dfrac{d[R]}{dt}$'],
            pts: ['Units mol $\\text{L}^{-1}\\text{s}^{-1}$; for gases atm $\\text{s}^{-1}$', 'Instantaneous rate is the slope of the tangent at that time'] },
          { name: 'Rate and stoichiometry', fig: fStoich(), f: ['$aA + bB \\rightarrow cC + dD$', '$r = -\\dfrac{1}{a}\\dfrac{d[A]}{dt} = \\dfrac{1}{c}\\dfrac{d[C]}{dt}$'],
            pts: ['Divide each rate of change by its coefficient so the rate is one number'] },
          { name: 'Rate law and order', fig: fOrders(), f: ['$r = k[A]^x[B]^y$', 'order $= x + y$'],
            pts: ['Found by experiment, not from the balanced equation', 'Order can be 0, a whole number or a fraction', 'Rate rises with concentration, temperature and a catalyst'] },
          { name: 'Units of $k$', fig: fUnits(), f: ['$k$: $(\\text{mol L}^{-1})^{1-n}\\,\\text{s}^{-1}$'],
            pts: ['Read the order straight from the units of $k$'] },
          { name: 'Molecularity and mechanism', fig: fMech(),
            pts: ['Molecularity: particles colliding in one elementary step; 1, 2 or rarely 3, never 0 or a fraction', 'Order applies to the overall reaction and is found by experiment', 'The slowest step is the rate-determining step'] },
          { name: 'Pseudo-first-order', fig: fPseudo(), f: ['$\\mathrm{CH_3COOC_2H_5 + H_2O \\xrightarrow{H^+} CH_3COOH + C_2H_5OH}$', '$r = k^{\\prime}[\\mathrm{CH_3COOC_2H_5}]$'],
            pts: ['Water is in large excess, so its concentration stays almost constant', 'Inversion of cane sugar in acid is another example'] }
        ] },
        { name: 'Integrated laws and temperature', panels: [
          { name: 'Zero order', fig: fZero(), f: ['$[R] = [R]_0 - kt$', '$t_{1/2} = \\dfrac{[R]_0}{2k}$'],
            pts: ['$\\mathrm{2NH_3 \\rightarrow N_2 + 3H_2}$ on hot Pt at high pressure', 'Half-life grows with the starting concentration'] },
          { name: 'First order', fig: fFirst(), f: ['$k = \\dfrac{2.303}{t}\\log\\dfrac{[R]_0}{[R]}$', '$\\ln[R] = \\ln[R]_0 - kt$'],
            pts: ['Gas phase $A(g) \\rightarrow B(g) + C(g)$: $k = \\dfrac{2.303}{t}\\log\\dfrac{p_i}{2p_i - p_t}$', 'Examples: $\\mathrm{N_2O_5}$ decomposition, radioactive decay'] },
          { name: 'Half-life', given: 'first order', fig: fHalf(), f: ['$t_{1/2} = \\dfrac{0.693}{k}$', 'after $n$ half-lives: $\\left(\\dfrac{1}{2}\\right)^n$ left'],
            pts: ['Does not depend on the starting concentration', '$t_{99\\%} = 2\\,t_{90\\%}$; $t_{75\\%} = 2\\,t_{1/2}$'] },
          { name: 'Collision theory', fig: fCollide(), f: ['$r = PZ_{AB}\\,e^{-E_a/RT}$'],
            pts: ['Effective collisions need energy at least the threshold and the right orientation', 'Formula is enrichment (CBSE asks no mathematical treatment): $Z_{AB}$ collision frequency, $P$ steric factor'] },
          { name: 'Activation energy and catalysts', fig: fProfile(), pts: ['$E_a$: extra energy to reach the activated complex', 'A catalyst gives a path of lower $E_a$', 'It does not change $\\Delta H$, $\\Delta G$ or $K$; it speeds both directions equally'] },
          { name: 'Arrhenius equation', fig: fArrh(), f: ['$k = A\\,e^{-E_a/RT}$', '$\\log\\dfrac{k_2}{k_1} = \\dfrac{E_a}{2.303R}\\left(\\dfrac{T_2 - T_1}{T_1T_2}\\right)$'],
            pts: ['$e^{-E_a/RT}$ is the fraction of molecules with energy at least $E_a$', 'A 10 K rise roughly doubles the rate of many reactions'] }
        ] }
      ],
      boxes: [
        { kind: 'trick', title: 'Quick tricks', items: ['Units of $k$ tell the order: $\\text{s}^{-1}$ is first order', 'First order: equal times remove equal fractions', 'Write the order from the slow step, not from the overall equation'] },
        { kind: 'mistake', title: 'Common mistakes', items: ['Taking the order from the coefficients of the overall equation', 'Mixing $\\log$ and $\\ln$: $\\ln x = 2.303\\log x$', 'Putting $E_a$ in kJ with $R = 8.314$ J: change to J first', 'Writing a molecularity of zero or one half'] },
        { kind: 'key', title: 'Values to know', items: ['$\\ln 2 = 0.693$', '$R = 8.314\\ \\text{J mol}^{-1}\\text{K}^{-1}$; $2.303R = 19.15$', 'Rate law units: rate in mol $\\text{L}^{-1}\\text{s}^{-1}$'] }
      ]
    },

    tips: {
      title: 'Chemical Kinetics',
      tagline: 'Order first, then pick the matching equation; temperature always goes through Arrhenius.',
      about: { text: 'Kinetics asks how fast a reaction goes. The <b>rate law</b> links the rate to concentrations through the rate constant $k$ and the order, which only experiment can give. Integrated laws turn the rate law into concentration against time, and the <b>Arrhenius equation</b> explains why a small rise in temperature or a catalyst speeds a reaction so much.', fig: fProfile() },
      example: { text: 'A first-order reaction has $k = 1.155 \\times 10^{-3}\\ \\text{s}^{-1}$. Its half-life is $t_{1/2} = \\dfrac{0.693}{1.155 \\times 10^{-3}} = 600$ s, that is 10 min, whatever the starting concentration.', fig: fHalf() },
      remember: ['Order and molecularity are different ideas', 'First order: $t_{1/2} = 0.693/k$, independent of $[R]_0$', 'In Arrhenius, $T$ in K and $E_a$ in J/mol'],
      tips: [
        { icon: 'scale', col: 'navy', title: 'Divide by the coefficient', how: 'The rate of the reaction is one number: divide each rate of change by its coefficient, with a minus sign for reactants.', fig: fStoich(),
          ex: ['$\\mathrm{2N_2O_5 \\rightarrow 4NO_2 + O_2}$; $-\\dfrac{d[\\mathrm{N_2O_5}]}{dt} = 0.02$ mol $\\text{L}^{-1}\\text{s}^{-1}$', '$\\dfrac{d[\\mathrm{NO_2}]}{dt} = 0.04$, $\\dfrac{d[\\mathrm{O_2}]}{dt} = 0.01$ mol $\\text{L}^{-1}\\text{s}^{-1}$'] },
        { icon: 'search', col: 'or', title: 'Order from initial rates', how: 'Pick two runs where only one concentration changes. If it changes $a$ times and the rate $b$ times, the order is $x$ with $a^x = b$.', fig: fOrders(),
          ex: ['$[A]$ doubled, rate $\\times 4$: order 2 in $A$', '$[B]$ doubled, rate unchanged: order 0 in $B$; $r = k[A]^2$'] },
        { icon: 'ruler', col: 'teal', title: 'Units reveal the order', how: 'Units of $k$ are $(\\text{mol L}^{-1})^{1-n}\\,\\text{s}^{-1}$. Match the power of mol/L to find $n$.', fig: fUnits(),
          ex: ['$k$ in L $\\text{mol}^{-1}\\text{s}^{-1}$: second order', '$k$ in mol $\\text{L}^{-1}\\text{s}^{-1}$: zero order'] },
        { icon: 'sigma', col: 'vio', title: 'First-order $k$ from a percentage', how: 'Only the ratio $[R]_0/[R]$ matters. If $x$% has reacted, the ratio is $\\dfrac{100}{100 - x}$.', fig: fFirst(),
          ex: ['60% decomposed in 30 min: $k = \\dfrac{2.303}{30}\\log\\dfrac{100}{40} = 0.0305\\ \\text{min}^{-1}$', '$t_{1/2} = \\dfrac{0.693}{0.0305} = 22.7$ min'] },
        { icon: 'clock', col: 'ok', title: 'Count half-lives', how: 'After $n$ half-lives the fraction left is $(1/2)^n$. 75% done is two half-lives; 87.5% done is three.', fig: fHalf(),
          ex: ['$k = 0.0693\\ \\text{min}^{-1}$: $t_{1/2} = 10$ min', '75% complete after $2 \\times 10 = 20$ min'] },
        { icon: 'target', col: 'amber', title: '$t_{99\\%}$ is twice $t_{90\\%}$', how: 'For first order, $t = \\dfrac{2.303}{k}\\log\\dfrac{100}{100 - x}$: the log is 2 for 99% and 1 for 90%.', fig: fFirst(),
          ex: ['$\\dfrac{t_{99\\%}}{t_{90\\%}} = \\dfrac{\\log 100}{\\log 10} = 2$'] },
        { icon: 'graph', col: 'navy', title: 'Zero order in one line', how: 'The concentration falls by $k$ every second, so $t_{1/2} = [R]_0/2k$ and the reaction is over at $t = [R]_0/k$.', fig: fZero(),
          ex: ['$[R]_0 = 0.8$ M, $k = 0.02$ mol $\\text{L}^{-1}\\text{s}^{-1}$', '$t_{1/2} = \\dfrac{0.8}{2 \\times 0.02} = 20$ s; complete at 40 s'] },
        { icon: 'flame', col: 'or', title: 'Two temperatures, one formula', how: 'Use $\\log\\dfrac{k_2}{k_1} = \\dfrac{E_a}{2.303R}\\cdot\\dfrac{T_2 - T_1}{T_1T_2}$ with $R = 8.314$ J. If the rate doubles, $\\log 2 = 0.301$.', fig: fMB(),
          ex: ['Rate doubles from 298 K to 308 K', '$E_a = 19.15 \\times \\dfrac{298 \\times 308}{10} \\times 0.301 = 5.29 \\times 10^{4}$ J $\\approx 52.9$ kJ/mol'] }
      ],
      types: { title: 'Plots that give $k$', items: [
        { name: 'Zero order', note: '$[R]$ against $t$: slope $-k$', fig: fZero() },
        { name: 'First order', note: '$\\log[R]$ against $t$: slope $-k/2.303$', fig: fFirst() },
        { name: 'Arrhenius', note: '$\\ln k$ against $1/T$: slope $-E_a/R$', fig: fArrh() }
      ] },
      checklist: ['Can you write the rate in terms of each reactant and product?', 'Can you find the order from initial-rate data and from the units of $k$?', 'Can you tell order from molecularity, with an example?', 'Can you derive the integrated equations and half-lives for zero and first order?', 'Can you explain a pseudo-first-order reaction?', 'Can you draw the energy profile with and without a catalyst?', 'Can you use the Arrhenius equation at two temperatures?'],
      motto: 'Find the order, then the equation picks itself.'
    },

    map: {
      title: 'Chemical Kinetics',
      theme: 'How fast reactions go, and why',
      big: 'Rate depends on concentration through the rate law, whose order only experiment can tell. Integrating the rate law gives concentration against time and the half-life. Behind it all, molecules must collide with enough energy, at least $E_a$, and the right orientation, which is why temperature and catalysts matter so much.',
      hub: { name: 'Energy barrier', fig: fProfile(), f: ['$r = k[A]^x[B]^y$', '$k = A\\,e^{-E_a/RT}$'] },
      nodes: [
        { name: 'Rate of reaction', fig: fConcTime(), key: '$r = -\\dfrac{d[R]}{dt}$', note: 'Average over an interval, instantaneous at a moment.' },
        { name: 'Rate law and order', fig: fOrders(), key: '$r = k[A]^x[B]^y$', note: 'Order from experiment, even fractional.' },
        { name: 'Molecularity and mechanism', fig: fMech(), key: 'slow step sets the rate', note: 'Only for elementary steps: 1, 2 or 3.' },
        { name: 'Zero order', key: '$t_{1/2} = [R]_0/2k$', note: 'Straight-line fall of $[R]$.' },
        { name: 'First order and half-life', fig: fHalf(), key: '$t_{1/2} = 0.693/k$', note: 'Same half-life at every concentration.' },
        { name: 'Collision theory', fig: fCollide(), key: '$r = PZ_{AB}e^{-E_a/RT}$', note: 'Energy and orientation both needed; the formula is enrichment.' },
        { name: 'Arrhenius equation', fig: fArrh(), key: '$k = Ae^{-E_a/RT}$', note: 'Small temperature rise, big rate rise.' },
        { name: 'Catalyst', key: 'lowers $E_a$', note: 'No change in $\\Delta H$ or equilibrium constant.' }
      ],
      links: [[0, 1, 'measured rates give'], [1, 2, 'explained by'], [1, 3, 'order 0 integrates to'], [1, 4, 'order 1 integrates to'], [5, 6, 'counting effective collisions gives'], [6, 7, 'a lower barrier is the job of a']],
      flow: { title: 'How to solve a kinetics problem', steps: ['Find the order from units of $k$, a plot or rate data', 'Pick the integrated equation for that order', 'Put in concentrations, or the fraction left', 'Solve for $k$, $t$ or $t_{1/2}$', 'For a new temperature use the two-point Arrhenius form'] },
      numbers: [['$0.693$', '$\\ln 2$, for $t_{1/2}$'], ['$2.303$', 'changes $\\log$ to $\\ln$'], ['$8.314$', '$R$ in J per mol per K'], ['about 2', 'rate rise for a 10 K rise'], ['12.5%', 'left after three half-lives'], ['$52.9$ kJ/mol', '$E_a$ if the rate doubles from 298 to 308 K']],
      connect: { before: ['Chemical equilibrium (Class 11)', 'Thermodynamics: enthalpy and Gibbs energy (Class 11)'], after: ['Chapter 4: transition metals as catalysts', 'Organic chapters: $S_N1$ and $S_N2$ rate laws'] }
    }
  };
})();
