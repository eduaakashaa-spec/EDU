/* Chemistry Studio (TN Class 12), Unit 7 Chemical Kinetics: Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   Scope: the Tamil Nadu State Board +2 Chemistry textbook, Volume 1, Unit 7, as on the lesson page static/js/tnchemistry12_u7.js.
   Agrees with tnchemistry12_sheet_u7.js and tnchemistry12_tips_u7.js. The first order decay curve and the rate bars are drawn to scale.
   Every figure is a function. Flat fills only. */
(function () {
  var F = window.SX_FIG, C = F.C;
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }

  // ---- figures (each a function: call it where it is shown)
  function figDecay() {
    var bx = 34, by = 14, bw = 196, bh = 110;
    function X(t) { return bx + t / 4 * bw; }
    function Y(a) { return by + bh - a * bh; }
    var s = F.plot(function (t) { return Math.pow(0.5, t); }, { x: [0, 4], y: [0, 1], bx: bx, by: by, bw: bw, bh: bh, c: C.or, w: 2.2 }), k, lab = ['½', '¼', '⅛'];
    for (k = 1; k <= 3; k++) {
      var a = Math.pow(0.5, k);
      s += F.line(X(k), Y(a), X(k), Y(0), { c: C.mut, w: 1, dash: 1 }) + F.line(bx, Y(a), X(k), Y(a), { c: C.mut, w: 1, dash: 1 }) + F.dot(X(k), Y(a), C.navy, 3) +
        T(X(k) + 8, Y(a) - 9, lab[k - 1], { a: 'start', s: 11, c: C.navy }) + T(X(k), Y(0) + 10, (k === 1 ? '' : k) + 't½', { s: 9.5, b: 0, c: C.ink });
    }
    s += F.dot(X(0), Y(1), C.navy, 3) + T(bx + 8, Y(1) - 2, '[A]₀', { a: 'start', s: 10.5 });
    return F.axes({ w: 240, h: 148, ox: bx, oy: by + bh, x: '', y: '[A]', label: 'first order decay drawn to scale: the concentration halves in every half-life, from [A]0 to a half, a quarter and an eighth', extra: s });
  }
  function figRate() {
    var s = F.curve([[34, 20], [70, 58], [110, 80], [160, 94], [184, 98]], { c: C.navy, w: 2 }) + F.curve([[34, 102], [70, 64], [110, 42], [160, 28], [184, 24]], { c: C.ok, w: 2 });
    s += F.line(48, 34, 104, 92, { c: C.or, w: 1.4 }) + F.dot(72, 59.7, C.or, 3) + T(112, 100, 'rate = −slope', { a: 'start', s: 9, c: C.or });
    s += T(190, 84, '[R]', { a: 'end', s: 10 }) + T(184, 14, '[P]', { a: 'end', s: 10, c: C.ok });
    return F.axes({ w: 200, h: 136, ox: 30, oy: 112, x: 'time', y: 'concentration', label: 'the reactant concentration falls and the product concentration rises with time; minus the slope of the tangent to the reactant curve gives the instantaneous rate', extra: s });
  }
  function figOrder() {
    var d = [['zero', 1], ['first', 2], ['second', 4]], s = '', k;
    for (k = 0; k < 3; k++) {
      var x = 30 + k * 52, h = d[k][1] * 16;
      s += F.rect(x, 106 - h, 30, h, { fill: k === 1 ? C.or : C.f3, c: 'none', w: 0 }) + T(x + 15, 98 - h, '×' + d[k][1], { s: 10.5, c: k === 1 ? C.or : C.navy }) + T(x + 15, 116, d[k][0], { s: 10, b: 0, c: C.ink });
    }
    s += F.line(20, 106, 184, 106, { c: C.mut, w: 1.2 }) + T(102, 12, 'double [A]: rate × 2ⁿ', { s: 10, b: 0, c: C.mut });
    return F.svg(196, 124, s, 'doubling the concentration of A multiplies the rate by 1 for zero order, 2 for first order and 4 for second order, drawn to scale');
  }
  function figLog() {
    return F.axes({ w: 206, h: 124, ox: 30, oy: 100, x: 't', y: 'log[A]', label: 'for a first order reaction log[A] against time is a straight line with slope minus k over 2.303',
      extra: F.line(30, 22, 170, 88, { c: C.or, w: 2.2 }) + T(100, 36, 'slope = −k/2.303', { a: 'start', s: 9.5, c: C.or }) + T(36, 14, 'log[A]₀', { a: 'start', s: 9.5, b: 0, c: C.ink }) });
  }
  function figZero() {
    return F.axes({ w: 190, h: 124, ox: 30, oy: 100, x: 't', y: '[A]', label: 'for a zero order reaction [A] against time is a straight line with slope minus k, reaching zero at a finite time',
      extra: F.line(30, 22, 150, 100, { c: C.or, w: 2.2 }) + T(104, 44, 'slope = −k', { a: 'start', s: 9.5, c: C.or }) + T(36, 14, '[A]₀', { a: 'start', s: 9.5, b: 0, c: C.ink }) });
  }
  function figArr() {
    return F.axes({ w: 190, h: 124, ox: 30, oy: 100, x: '1/T', y: 'ln k', label: 'Arrhenius plot: ln k against 1/T is a straight line with slope minus Ea over R and intercept ln A',
      extra: F.line(30, 20, 172, 90, { c: C.or, w: 2.2 }) + F.dot(30, 20, C.navy, 3) + T(38, 16, 'ln A', { a: 'start', s: 9.5, b: 0, c: C.ink }) + T(104, 38, 'slope = −Ea/R', { a: 'start', s: 9.5, c: C.or }) });
  }
  function figProfile() {
    var s = F.path('M16 82 L82 82 C116 82 118 16 140 16 C162 16 164 98 196 98 L250 98', { c: C.navy, w: 2 }) +
      F.path('M82 82 C112 82 118 48 140 48 C162 48 166 98 196 98', { c: C.ok, w: 2, dash: 1 });
    s += F.arrow(40, 82, 40, 18, { c: C.navy, w: 1.2, h: 4 }) + F.line(40, 16, 138, 16, { c: C.mut, w: 0.8, dash: 1 }) + T(36, 34, 'Ea', { a: 'end', s: 10 });
    s += F.arrow(64, 82, 64, 50, { c: C.ok, w: 1.2, h: 4 }) + F.line(64, 48, 138, 48, { c: C.mut, w: 0.8, dash: 1 }) + T(68, 40, 'Ea (cat.)', { a: 'start', s: 9, c: C.ok });
    s += F.line(150, 82, 226, 82, { c: C.mut, w: 0.8, dash: 1 }) + F.arrow(220, 82, 220, 98, { c: C.bad, w: 1.2, h: 4 }) + T(228, 93, 'ΔH', { a: 'start', s: 10, c: C.bad });
    s += T(18, 94, 'reactants', { a: 'start', s: 9, b: 0, c: C.ink }) + T(262, 112, 'products', { a: 'end', s: 9, b: 0, c: C.ink });
    return F.svg(268, 120, s, 'energy profile: the catalysed path has a lower hump, so a lower activation energy, while the reactants, the products and delta H stay the same');
  }

  window.SX = {
    studio: 'tnchemistry12', id: 'u7',
    map: {
      title: 'Chemical Kinetics',
      theme: 'Concentration, time and temperature set the rate',
      big: 'The rate of a reaction depends on concentration through the rate law, whose order is found by experiment. The integrated laws turn the rate law into concentration against time, and the half-life follows. Temperature changes the rate constant through the Arrhenius equation, and a catalyst raises it by lowering the activation energy without changing the yield.',
      hub: { name: 'First order decay', fig: figDecay(),
        f: ['$\\text{Rate} = k[A]^m[B]^n$', '$k = \\frac{2.303}{t}\\log\\frac{[A]_0}{[A]}$', '$t_{1/2} = \\frac{0.693}{k}$', '$k = Ae^{-E_a/RT}$'] },
      nodes: [
        { name: 'Rate of a reaction', fig: figRate(), key: '$\\text{Rate} = -\\frac{d[R]}{dt} = +\\frac{d[P]}{dt}$', note: 'Divide by the coefficient: for 2H₂O₂ → 2H₂O + O₂, rate $= -\\frac{1}{2}\\frac{d[\\text{H}_2\\text{O}_2]}{dt}$.' },
        { name: 'Rate law and order', fig: figOrder(), key: 'Unit of $k$: $(\\text{mol L}^{-1})^{1-n}\\,\\text{s}^{-1}$', note: 'm and n come from experiment, not from the coefficients.' },
        { name: 'Molecularity and the slow step', key: 'Slow: H₂O₂ + I⁻ → H₂O + IO⁻', note: 'Molecularity is 1, 2 or 3; the slow step sets the rate law, Rate = k[H₂O₂][I⁻].' },
        { name: 'Pseudo first order', key: 'CH₃COOCH₃ + H₂O → CH₃COOH + CH₃OH (H⁺)', note: 'Water, about 55.5 mol L⁻¹, hardly changes, so Rate = k′[ester].' },
        { name: 'First order and half-life', fig: figLog(), key: '$\\log[A] = \\log[A]_0 - \\frac{kt}{2.303}$', note: '1 g with t½ = 140 days: $\\frac{1}{16}$ g is left after 560 days.' },
        { name: 'Zero order', fig: figZero(), key: '$[A] = [A]_0 - kt$; $t_{1/2} = \\frac{[A]_0}{2k}$', note: 'Rate = k: the reactant is used up at a constant rate.' },
        { name: 'Arrhenius equation', fig: figArr(), key: '$\\log\\frac{k_2}{k_1} = \\frac{E_a}{2.303R}\\left(\\frac{T_2 - T_1}{T_1T_2}\\right)$', note: 'Rate doubles from 298 K to 308 K: Ea ≈ 52.9 kJ mol⁻¹.' },
        { name: 'Collisions and catalysts', fig: figProfile(), key: 'A catalyst lowers $E_a$; ΔH and K stay the same', note: 'Only collisions with energy ≥ Ea and the right orientation react.' }
      ],
      links: [[0, 1, 'rate measured at different concentrations gives'], [2, 1, 'the slow step explains'], [1, 3, 'one reactant in huge excess gives'], [1, 4, 'n = 1 integrates to'], [1, 5, 'n = 0 integrates to'], [4, 6, 'k measured at two temperatures gives'], [6, 7, 'Ea is the barrier pictured in']],
      flow: { title: 'How to solve a kinetics problem', steps: ['Find the order: from the unit of k, a rate table or equal half-lives', 'Pick the matching law: zero or first order', 'Write the data in one set of units (s or min; mol L⁻¹)', 'Substitute, keeping 2.303 with log and $t_{1/2} = \\frac{0.693}{k}$ for first order', 'For temperature use Arrhenius with T in K and R = 8.314 J K⁻¹ mol⁻¹'] },
      numbers: [['0.693', '$k\\,t_{1/2}$ for any first order reaction'], ['2.303', 'turns ln into log'], ['19.147', '2.303 × 8.314, used with log and Ea in J'], ['about 10 t½', 'for a first order reaction to be 99.9% complete'], ['about 55.5 mol L⁻¹', 'concentration of water in water'], ['about 2', 'rate rise for many reactions per 10 °C']],
      connect: { before: ['Class 11: chemical equilibrium and thermodynamics'], after: ['Unit 8: equilibrium constants in solution', 'Unit 10: catalysis and adsorption'] }
    }
  };
})();
