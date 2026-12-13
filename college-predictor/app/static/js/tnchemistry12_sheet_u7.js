/* Chemistry Studio (TN Class 12), Unit 7 Chemical Kinetics: quick-reference sheet (drawn by renderInfo in tnchemistry12_core.js). */
(function () {
  var F = window.TC12_FIG, C = F.C;
  function n(v) { return Math.round(v * 10) / 10; }
  // label with real subscripts and superscripts: 'E_a', 'K_{sp}' (tspans). It is always drawn start-anchored (from an estimated width),
  // because a middle or end anchor does not treat the shifted tspans as one line in every renderer.
  function tw(t, s, b) {
    var w = 0, i, c;
    for (i = 0; i < t.length; i++) { c = t.charAt(i);
      w += /[ il.,:;'()|′!\[\]\/]/.test(c) ? 0.3 : /[mwMW]/.test(c) ? 0.86 : /[A-Z]/.test(c) ? 0.68 : /[ftrj]/.test(c) ? 0.38 : 0.57; }
    return w * s * (b ? 1.05 : 1);
  }
  function rt(x, y, t, o) {
    o = o || {};
    var s = o.s || 12, out = '', re = /([\^_])(\{[^}]*\}|.)/g, last = 0, off = 0, m, d, v, w = 0;
    function esc(z) { return String(z).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
    function plain(z) { if (!z) return ''; w += tw(z, s, o.b); if (off) { z = '<tspan dy="' + n(-off) + '">' + esc(z) + '</tspan>'; off = 0; return z; } return esc(z); }
    while ((m = re.exec(t))) {
      out += plain(t.slice(last, m.index));
      v = m[2].charAt(0) === '{' ? m[2].slice(1, -1) : m[2]; d = (m[1] === '^' ? -0.38 : 0.25) * s; w += tw(v, 0.74 * s, o.b);
      out += '<tspan dy="' + n(d - off) + '" font-size="' + n(0.74 * s) + '">' + esc(v) + '</tspan>'; off = d; last = re.lastIndex;
    }
    out += plain(t.slice(last));
    var a = o.a || 'middle', x0 = a === 'start' ? x : a === 'end' ? x - w : x - w / 2, p = {}, k;
    for (k in o) p[k] = o[k];
    p.a = 'start';
    return F.lab(x0, y, '@@', p).replace('@@', out);
  }
  function T(x, y, t, o) { return F.lab(x, y, t, o); }
  // a polyline from a function: x from x0 to x1 in px, y = f(x) in px
  function fpath(f, x0, x1, o) {
    var d = '', N = 60, i, x;
    for (i = 0; i <= N; i++) { x = x0 + (x1 - x0) * i / N; d += (i ? ' L' : 'M') + n(x) + ' ' + n(f(x)); }
    return F.path(d, o || { c: C.or, w: 2 });
  }
  // an energy profile through plateaus and turning points with horizontal tangents: pts = [[x, y], ...]; starts and ends flat
  function prof(x0, pts, x3, o) {
    var d = 'M' + n(x0) + ' ' + n(pts[0][1]) + ' H' + n(pts[0][0]), i, a, b, h;
    for (i = 1; i < pts.length; i++) { a = pts[i - 1]; b = pts[i]; h = (b[0] - a[0]) * 0.5;
      d += ' C' + n(a[0] + h) + ' ' + n(a[1]) + ' ' + n(b[0] - h) + ' ' + n(b[1]) + ' ' + n(b[0]) + ' ' + n(b[1]); }
    return F.path(d + ' H' + n(x3), o);
  }
  // vertical double arrow
  function vda(x, y1, y2, c) { return F.arrow(x, (y1 + y2) / 2, x, y1, { c: c, h: 5, w: 1.3 }) + F.arrow(x, (y1 + y2) / 2, x, y2, { c: c, h: 5, w: 1.3 }); }

  // 1. concentration against time: [R] falls, [P] rises; the tangent gives the instantaneous rate
  var rateFig = (function () {
    var ox = 30, oy = 106, R = function (x) { return oy - 2 - 86 * 0.92 * Math.exp(-(x - 32) / 40); }, P = function (x) { return oy - 2 - 86 * 0.92 * (1 - Math.exp(-(x - 32) / 40)); };
    var x0 = 92, y0 = R(x0), sl = (oy - 2 - y0) / 40, s = '';
    s += fpath(R, 32, 146, { c: C.navy, w: 2 }) + fpath(P, 32, 146, { c: C.ok, w: 2 });
    s += F.line(62, y0 - 30 * sl, 124, y0 + 32 * sl, { c: C.or, w: 1.6, dash: 1 }) + F.dot(x0, y0, C.or, 3);
    s += T(136, 22, '[P]', { s: 11, b: 1, c: C.ok }) + T(140, 90, '[R]', { s: 11, b: 1, c: C.navy });
    s += T(118, 66, 'slope = −rate', { s: 10, c: C.or, b: 1 });
    return F.axes({ w: 160, h: 130, ox: ox, oy: oy, x: 'time', y: 'conc.', extra: s, label: 'concentration of reactant falling and product rising with time; the tangent gives the instantaneous rate' });
  })();

  // 2. rate against [A] for zero, first and second order
  var orderFig = (function () {
    var ox = 30, oy = 106, s = '', a = function (x) { return (x - 32) / 108; };
    s += F.line(32, 82, 124, 82, { c: C.teal, w: 2 });
    s += fpath(function (x) { return oy - 60 * a(x); }, 32, 124, { c: C.navy, w: 2 });
    s += fpath(function (x) { return oy - 84 * a(x) * a(x); }, 32, 124, { c: C.or, w: 2 });
    s += T(128, 82, 'zero', { s: 10.5, a: 'start', b: 1, c: C.teal }) + T(128, 55, 'first', { s: 10.5, a: 'start', b: 1, c: C.navy }) + T(128, 43, 'second', { s: 10.5, a: 'start', b: 1, c: C.or });
    s += T(36, 16, 'double [A]: rate ×1, ×2, ×4', { s: 10, a: 'start', c: C.mut });
    return F.axes({ w: 170, h: 130, ox: ox, oy: oy, x: '[A]', y: 'rate', extra: s, label: 'rate against concentration for zero, first and second order reactions' });
  })();

  // 3. two-step mechanism: the higher barrier is the slow, rate-determining step
  var mechFig = (function () {
    var s = prof(32, [[42, 78], [62, 26], [86, 66], [108, 46], [132, 94]], 148, { c: C.navy, w: 2 });
    s += T(62, 16, 'slow', { s: 10.5, b: 1, c: C.or }) + T(108, 36, 'fast', { s: 10.5, b: 1, c: C.ok });
    s += T(86, 80, 'IO⁻', { s: 10.5, b: 1, c: C.vio }) + T(38, 68, 'R', { s: 11, b: 1 }) + T(141, 85, 'P', { s: 11, b: 1 });
    return F.axes({ w: 160, h: 130, ox: 30, oy: 106, x: 'reaction path', y: 'energy', extra: s, label: 'energy profile of a two-step mechanism: the first, higher barrier is the slow step; IO⁻ is the intermediate' });
  })();

  // 5. same mass as one lump or as a powder: more surface
  var surfFig = (function () {
    var s = F.rect(16, 26, 42, 42, { fill: C.f2, c: C.navy, w: 1.4, r: 3 }), i, j;
    for (i = 0; i < 3; i++) for (j = 0; j < 3; j++) s += F.rect(96 + j * 17, 22 + i * 17, 13, 13, { fill: C.or2, c: C.or, w: 1.2, r: 2 });
    s += F.arrow(66, 47, 88, 47, { c: C.mut, h: 6 });
    s += T(37, 84, 'lump', { s: 11, b: 1, c: C.navy }) + T(117, 84, 'powder', { s: 11, b: 1, c: C.or });
    s += T(80, 104, 'same mass, more surface,', { s: 10, c: C.mut }) + T(80, 118, 'faster reaction', { s: 10.5, b: 1, c: C.ink });
    return F.svg(160, 126, s, 'one lump and the same mass as a powder: the powder has more surface and reacts faster');
  })();

  // 6. first order: ln[A] against t is a straight line of slope −k
  var firstFig = (function () {
    var y = function (x) { return 26 + (x - 32) * 68 / 108; }, s = '';
    s += F.line(32, 26, 140, 94, { c: C.navy, w: 2 });
    s += F.path('M64 ' + n(y(64)) + ' H100 V' + n(y(100)), { c: C.or, w: 1.4, dash: 1 });
    s += T(104, 52, 'slope = −k', { s: 10.5, a: 'start', b: 1, c: C.or }) + T(38, 15, 'ln[A]₀', { s: 10.5, a: 'start', c: C.navy, b: 1 });
    return F.axes({ w: 160, h: 130, ox: 30, oy: 106, x: 'time', y: 'ln[A]', extra: s, label: 'first order: ln[A] against time is a straight line with slope minus k' });
  })();

  // 7. zero order: [A] falls in a straight line to zero
  var zeroFig = (function () {
    var y = function (x) { return 26 + (x - 32) * 80 / 92; }, s = '';
    s += F.line(32, 26, 124, 106, { c: C.teal, w: 2 });
    s += F.path('M56 ' + n(y(56)) + ' H88 V' + n(y(88)), { c: C.or, w: 1.4, dash: 1 });
    s += T(92, 44, 'slope = −k', { s: 10.5, a: 'start', b: 1, c: C.or }) + T(38, 15, '[A]₀', { s: 10.5, a: 'start', c: C.teal, b: 1 });
    s += T(128, 96, '[A]₀/k', { s: 10, a: 'start', c: C.mut });
    return F.axes({ w: 165, h: 130, ox: 30, oy: 106, x: 'time', y: '[A]', extra: s, label: 'zero order: [A] against time is a straight line with slope minus k' });
  })();

  // 8. half-lives: each t½ halves what is left
  var halfFig = (function () {
    var ox = 30, oy = 104, Th = 30, c = function (x) { return Math.pow(0.5, (x - 32) / Th); }, Y = function (x) { return oy - 2 - 82 * c(x); }, s = '', i, x, yy, fr = ['½', '¼', '⅛'];
    s += fpath(Y, 32, 146, { c: C.navy, w: 2 });
    for (i = 1; i <= 3; i++) {
      x = 32 + i * Th; yy = Y(x);
      s += F.line(32, yy, x, yy, { c: C.f3, w: 1, dash: 1 }) + F.line(x, yy, x, oy, { c: C.f3, w: 1, dash: 1 }) + F.dot(x, yy, C.or, 3);
      s += T(x + 7, yy - 8, fr[i - 1], { s: 11.5, b: 1, c: C.or, a: 'start' }) + T(x, oy + 10, (i > 1 ? i : '') + 't½', { s: 10, c: C.ink });
    }
    s += T(38, 14, '[A]₀', { s: 10.5, a: 'start', b: 1, c: C.navy });
    return F.axes({ w: 160, h: 130, ox: ox, oy: oy, x: ' ', y: '[A]', extra: s, label: 'first order decay: the concentration halves in every half-life' });
  })();

  // 9. orientation: side-on collision reacts, end-on bounces off
  var orientFig = (function () {
    function at(x, y, t, fill, c) { return F.circ(x, y, 8, { fill: fill, c: c, w: 1.2 }) + T(x, y + 0.5, t, { s: 10, b: 1, c: c }); }
    function A(x, y) { return at(x, y, 'A', C.f2, C.navy); }
    function B(x, y) { return at(x, y, 'B', C.or2, C.or); }
    var s = T(36, 9, 'side-on', { s: 10.5, b: 1, c: C.ok });
    s += A(22, 27) + A(22, 43) + B(50, 27) + B(50, 43);
    s += F.arrow(64, 35, 84, 35, { c: C.ok, h: 6 });
    s += A(96, 27) + B(112, 27) + A(96, 43) + B(112, 43);
    s += T(142, 35, 'reacts', { s: 10.5, b: 1, c: C.ok });
    s += T(36, 70, 'end-on', { s: 10.5, b: 1, c: C.bad });
    s += A(14, 90) + A(30, 90) + B(50, 90) + B(66, 90);
    s += F.arrow(76, 90, 94, 90, { c: C.mut, h: 6 }) + F.line(81, 84, 89, 96, { c: C.bad, w: 2 }) + F.line(89, 84, 81, 96, { c: C.bad, w: 2 });
    s += T(126, 90, 'no reaction', { s: 10, b: 1, c: C.bad });
    return F.svg(160, 108, s, 'collision orientation: A2 and B2 meeting side-on react to give 2AB; meeting end-on they bounce off');
  })();

  // 10. Arrhenius plot: ln k against 1/T, slope −Ea/R
  var arrFig = (function () {
    var y = function (x) { return 26 + (x - 32) * 68 / 108; }, s = '';
    s += F.line(32, 26, 140, 94, { c: C.or, w: 2 });
    s += F.path('M60 ' + n(y(60)) + ' H96 V' + n(y(96)), { c: C.navy, w: 1.4, dash: 1 });
    s += rt(100, 50, 'slope = −E_a/R', { s: 10.5, a: 'start', b: 1, c: C.navy }) + T(38, 15, 'ln A', { s: 10.5, a: 'start', c: C.or, b: 1 });
    return F.axes({ w: 172, h: 130, ox: 30, oy: 106, x: '1/T', y: 'ln k', extra: s, label: 'Arrhenius plot: ln k against 1/T is a straight line with slope minus Ea over R and intercept ln A' });
  })();

  // 11. energy profile with and without a catalyst
  var catFig = (function () {
    var s = F.line(46, 72, 156, 72, { c: C.f3, w: 1, dash: 1 }) + F.line(36, 18, 90, 18, { c: C.f3, w: 1, dash: 1 });
    s += prof(32, [[46, 72], [90, 18], [134, 96]], 158, { c: C.navy, w: 2 });
    s += prof(46, [[46, 72], [90, 46], [134, 96]], 134, { c: C.or, w: 2, dash: 1 });
    s += vda(40, 72, 19, C.navy) + vda(84, 72, 47, C.or) + vda(150, 72, 96, C.ok);
    s += rt(45, 46, 'E_a', { s: 11, a: 'start', b: 1, c: C.navy }) + rt(84, 83, 'E_a′', { s: 10.5, b: 1, c: C.or }) + T(146, 85, 'ΔH', { s: 11, a: 'end', b: 1, c: C.ok });
    s += F.line(110, 10, 122, 10, { c: C.or, w: 2, dash: 1 }) + T(125, 10, 'catalyst', { s: 10, a: 'start', c: C.or });
    return F.axes({ w: 172, h: 132, ox: 30, oy: 110, x: 'reaction path', y: 'energy', extra: s, label: 'energy profile: the catalysed path has a lower activation energy; ΔH is the same' });
  })();

  window.TC12_SHEET = {
    id: 'u7',
    title: 'Chemical Kinetics',
    sub: 'Rate and rate law, order and molecularity, zero and first order equations, half-life, collision theory, the Arrhenius equation and catalysts, on one page.',
    parts: [
      { name: 'Rate, order and mechanism', panels: [
        { name: 'Rate of a reaction', given: 'unit mol L⁻¹ s⁻¹', fig: rateFig,
          f: ['$\\text{Rate} = -\\frac{d[R]}{dt} = +\\frac{d[P]}{dt}$',
            'aA + bB → cC + dD: $-\\frac{1}{a}\\frac{d[A]}{dt} = -\\frac{1}{b}\\frac{d[B]}{dt} = \\frac{1}{c}\\frac{d[C]}{dt} = \\frac{1}{d}\\frac{d[D]}{dt}$'],
          pts: ['Average rate $= -\\frac{\\Delta[R]}{\\Delta t}$, the slope of a chord.', 'Instantaneous rate: minus the slope of the <b>tangent</b> at that time.', '2N₂O₅ → 4NO₂ + O₂: rate of formation of O₂ = ½ × rate of loss of N₂O₅.'] },
        { name: 'Rate law and order', fig: orderFig,
          f: ['$\\text{Rate} = k[A]^m[B]^n$; overall order $= m + n$', 'Unit of k for order n: (mol L⁻¹)¹⁻ⁿ s⁻¹', '2NO + O₂ → 2NO₂: Rate = k[NO]²[O₂], third order'],
          pts: ['m and n are found by <b>experiment</b>, not from the coefficients.', 'An order can be zero, a whole number or a fraction (CH₃CHO → CH₄ + CO is 3/2).', 'k is constant at a fixed temperature; the rate falls as reactants are used up.'] },
        { name: 'Molecularity and the slow step', given: 'I⁻ catalyst, IO⁻ intermediate', fig: mechFig,
          f: ['Step 1 (slow): H₂O₂ + I⁻ → H₂O + IO⁻', 'Step 2 (fast): H₂O₂ + IO⁻ → H₂O + I⁻ + O₂', 'Overall: 2H₂O₂ → 2H₂O + O₂; Rate = k[H₂O₂][I⁻]'],
          pts: ['Molecularity: number of species in one elementary step: 1, 2 or 3 only.', 'The slowest step is rate-determining and sets the rate law.', 'Order comes from experiment and may be zero or fractional; molecularity never.'] },
        { name: 'Pseudo first order', given: 'one reactant in large excess',
          f: ['CH₃COOCH₃ + H₂O → CH₃COOH + CH₃OH (H⁺ catalyst)', 'Rate = k[CH₃COOCH₃][H₂O] = k′[CH₃COOCH₃]', 'k′ = k[H₂O], unit s⁻¹'],
          pts: ['Water is in huge excess (about 55.5 mol L⁻¹), so [H₂O] hardly changes.', 'Inversion of cane sugar in water behaves the same way.', 'The order falls to one; the molecularity of the step does not change.'] },
        { name: 'Factors affecting the rate', fig: surfFig,
          f: ['CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂ (powder faster than chips)', 'Na₂S₂O₃ + 2HCl → 2NaCl + SO₂ + S + H₂O (disappearing cross: rate ∝ 1/t)'],
          pts: ['Nature and state: gas and solution reactions are faster than solid-solid ones.', 'Higher concentration: more collisions per second.', 'Surface area, temperature and a catalyst change how fast, never how much product.'] }
      ] },
      { name: 'Integrated laws, half-life and temperature', panels: [
        { name: 'First order reactions', given: 'k in s⁻¹', fig: firstFig,
          f: ['$k = \\frac{2.303}{t}\\log\\frac{[A]_0}{[A]}$; $[A] = [A]_0e^{-kt}$', 'With amounts: $k = \\frac{2.303}{t}\\log\\frac{a}{a - x}$', 'Gas phase A → B + C: $k = \\frac{2.303}{t}\\log\\frac{P_0}{2P_0 - P_t}$'],
          pts: ['ln[A] against t is a straight line of slope −k (log[A]: slope −k/2.303).', 'Examples: 2N₂O₅ → 4NO₂ + O₂, SO₂Cl₂ → SO₂ + Cl₂, radioactive decay.'] },
        { name: 'Zero order reactions', given: 'k in mol L⁻¹ s⁻¹', fig: zeroFig,
          f: ['$k = \\frac{[A]_0 - [A]}{t}$; $[A] = [A]_0 - kt$', '2N₂O → 2N₂ + O₂ (on hot platinum)', 'H₂ + Cl₂ → 2HCl (in sunlight)'],
          pts: ['Rate = k: the reactant is used up at a constant rate.', '[A] against t is a straight line of slope −k.', 'Iodination of acetone in acid is zero order in I₂.'] },
        { name: 'Half-life', fig: halfFig,
          f: ['First order: $t_{1/2} = \\frac{0.693}{k}$, independent of [A]₀', 'Zero order: $t_{1/2} = \\frac{[A]_0}{2k}$, proportional to [A]₀', 'Fraction left after n half-lives $= \\left(\\frac{1}{2}\\right)^n$'],
          pts: ['Equal successive half-lives mean first order.', '1 g with t½ = 140 days: after 560 days (4 half-lives), $\\frac{1}{16}$ g is left.'] },
        { name: 'Collision theory', given: 'k = pZe^(−Ea/RT)', fig: orientFig,
          f: ['Collision rate = Z[A₂][B₂]', 'Fraction with E ≥ Ea: $f = e^{-E_a/RT}$', '$k = pZe^{-E_a/RT}$'],
          pts: ['A collision works only with energy ≥ Ea <b>and</b> the right orientation.', 'p is the steric (orientation) factor, between 0 and 1.', 'Heating mainly raises f, not the number of collisions.'] },
        { name: 'Arrhenius equation', fig: arrFig,
          f: ['$k = Ae^{-E_a/RT}$; $\\log k = \\log A - \\frac{E_a}{2.303RT}$', '$\\log\\frac{k_2}{k_1} = \\frac{E_a}{2.303R}\\left(\\frac{T_2 - T_1}{T_1T_2}\\right)$'],
          pts: ['ln k against 1/T: slope −Ea/R, intercept ln A.', 'T in kelvin, R = 8.314 J K⁻¹ mol⁻¹, Ea in J mol⁻¹.', 'Many reactions roughly double in rate for a 10 °C rise.'] },
        { name: 'Catalyst and energy profile', fig: catFig,
          f: ['Ea(backward) = Ea(forward) − ΔH', '2KClO₃ → 2KCl + 3O₂ (heat, MnO₂ catalyst)', '2H₂O₂ → 2H₂O + O₂ (I⁻ or MnO₂ catalyst)'],
          pts: ['A catalyst gives a new path of lower Ea and is not used up.', 'ΔH, the equilibrium constant and the yield stay the same.', 'Mn²⁺ formed in the KMnO₄ and oxalic acid reaction speeds it up: autocatalysis.'] }
      ] }
    ],
    boxes: [
      { kind: 'key', title: 'Facts to know cold', items: ['Unit of k: zero order mol L⁻¹ s⁻¹; first order s⁻¹; second order L mol⁻¹ s⁻¹.', 'First order $t_{1/2} = \\frac{0.693}{k}$; zero order $t_{1/2} = \\frac{[A]_0}{2k}$.', '2.303 × 8.314 = 19.147; log 2 = 0.3010.', 'Molecularity is 1, 2 or 3; order can be zero, whole or fractional.', 'A catalyst lowers Ea; ΔH and K do not change.'] },
      { kind: 'trick', title: 'Tricks and shortcuts', items: ['Read the order from the unit of k: the power of mol L⁻¹ is 1 − n.', 'Double [A] and the rate is multiplied by 2ⁿ: ×1 zero, ×2 first, ×4 second, ×8 third order.', 'First order: 75% done in 2 t½, 87.5% in 3 t½, 99.9% in about 10 t½.', 'Straight line of [A] against t: zero order. Of log[A] against t: first order.'] },
      { kind: 'tip', title: 'Exam tips', items: ['The first order derivation is a regular 3 to 5 mark answer: write every step.', 'Write the formula, substitute with units, then give the answer with its unit.', 'In an initial-rate table, compare two runs in which only one concentration changes.', 'For a catalyst question, draw the energy profile with both paths.'] },
      { kind: 'mistake', title: 'Common mistakes', items: ['Taking the order from the coefficients of an overall reaction.', 'Using a − x as the amount reacted: if 40% has reacted, a − x = 60, not 40.', 'Using °C in the Arrhenius equation, or Ea in kJ with R in J.', 'Using $t_{1/2} = \\frac{0.693}{k}$ for a zero order reaction.', 'Saying a catalyst increases the yield or shifts the equilibrium.'] }
    ]
  };
})();
