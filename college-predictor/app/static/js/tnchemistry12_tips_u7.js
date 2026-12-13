/* Chemistry Studio (TN Class 12), Unit 7 Chemical Kinetics: tips and tricks page (drawn by renderTips in tnchemistry12_core.js). */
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
  function fpath(f, x0, x1, o) {
    var d = '', N = 60, i, x;
    for (i = 0; i <= N; i++) { x = x0 + (x1 - x0) * i / N; d += (i ? ' L' : 'M') + n(x) + ' ' + n(f(x)); }
    return F.path(d, o || { c: C.or, w: 2 });
  }
  function prof(x0, pts, x3, o) {
    var d = 'M' + n(x0) + ' ' + n(pts[0][1]) + ' H' + n(pts[0][0]), i, a, b, h;
    for (i = 1; i < pts.length; i++) { a = pts[i - 1]; b = pts[i]; h = (b[0] - a[0]) * 0.5;
      d += ' C' + n(a[0] + h) + ' ' + n(a[1]) + ' ' + n(b[0] - h) + ' ' + n(b[1]) + ' ' + n(b[0]) + ' ' + n(b[1]); }
    return F.path(d + ' H' + n(x3), o);
  }
  function vda(x, y1, y2, c) { return F.arrow(x, (y1 + y2) / 2, x, y1, { c: c, h: 5, w: 1.3 }) + F.arrow(x, (y1 + y2) / 2, x, y2, { c: c, h: 5, w: 1.3 }); }
  // small axes: origin (x0, y0), width w, height h
  function miniAx(x0, y0, w, h, xl, yl) {
    return F.arrow(x0, y0, x0 + w, y0, { c: C.mut, w: 1.2, h: 5 }) + F.arrow(x0, y0, x0, y0 - h, { c: C.mut, w: 1.2, h: 5 }) +
      (xl ? T(x0 + w - 2, y0 + 10, xl, { s: 10, a: 'end', c: C.mut }) : '') + (yl ? T(x0 + 4, y0 - h - 2, yl, { s: 10, a: 'start', c: C.mut }) : '');
  }

  // about: energy profile of one step
  var aboutFig = (function () {
    var s = F.line(44, 74, 156, 74, { c: C.f3, w: 1, dash: 1 }) + F.line(36, 22, 88, 22, { c: C.f3, w: 1, dash: 1 });
    s += prof(32, [[44, 74], [88, 22], [130, 96]], 158, { c: C.navy, w: 2 }) + F.dot(88, 22, C.or, 3.2);
    s += vda(40, 74, 23, C.or) + vda(150, 74, 96, C.ok);
    s += rt(45, 50, 'E_a', { s: 11.5, a: 'start', b: 1, c: C.or }) + T(146, 85, 'ΔH', { s: 11, a: 'end', b: 1, c: C.ok });
    s += T(100, 11, 'activated complex', { s: 10, b: 1, c: C.or });
    return F.axes({ w: 172, h: 132, ox: 30, oy: 110, x: 'reaction path', y: 'energy', extra: s, label: 'energy profile: reactants climb over the activation energy barrier through the activated complex to products' });
  })();

  // example: 40% of a first order reactant used up in 50 min
  var exFig = (function () {
    var oy = 106, k = 0.010218, X = function (t) { return 32 + t * 0.75; }, Y = function (p) { return oy - 2 - 0.84 * p; }, s = '';
    s += fpath(function (x) { return Y(100 * Math.exp(-k * (x - 32) / 0.75)); }, 32, 146, { c: C.navy, w: 2 });
    s += F.line(32, Y(60), X(50), Y(60), { c: C.f3, w: 1, dash: 1 }) + F.line(X(50), Y(60), X(50), oy, { c: C.f3, w: 1, dash: 1 }) + F.dot(X(50), Y(60), C.or, 3.2);
    s += T(X(50) + 6, Y(60) - 10, '60% left', { s: 10.5, a: 'start', b: 1, c: C.or }) + T(X(50), oy + 10, '50 min', { s: 10, c: C.ink });
    s += T(38, 14, '100%', { s: 10.5, a: 'start', b: 1, c: C.navy });
    return F.axes({ w: 160, h: 130, ox: 30, oy: oy, x: ' ', y: '% left', extra: s, label: 'a first order reactant falls from 100% to 60% in 50 minutes' });
  })();

  // tip 1: the unit of k gives the order
  var unitFig = (function () {
    var R = [['mol L⁻¹ s⁻¹', 'zero'], ['s⁻¹', 'first'], ['L mol⁻¹ s⁻¹', 'second']], s = '', i, y;
    for (i = 0; i < 3; i++) {
      y = 20 + i * 32;
      s += F.rect(6, y - 11, 92, 22, { fill: C.f1, c: C.f3, w: 1.2, r: 6 }) + T(52, y, R[i][0], { s: 11, b: 1, c: C.navy });
      s += F.arrow(102, y, 118, y, { c: C.or, h: 5 }) + T(122, y, R[i][1], { s: 11, a: 'start', b: 1, c: C.or });
    }
    s += T(85, 110, 'power of mol L⁻¹ = 1 − n', { s: 10, c: C.mut });
    return F.svg(170, 118, s, 'units of the rate constant for zero, first and second order reactions');
  })();

  // tip 2: double the concentration, the rate goes up 2 to the power n
  var dblFig = (function () {
    var h = [1, 2, 4, 8], s = T(66, 9, '[A] doubled: rate', { s: 10, c: C.mut }), i, x, top;
    for (i = 0; i < 4; i++) {
      x = 24 + i * 34; top = 104 - h[i] * 10;
      s += F.rect(x, top, 22, h[i] * 10, { fill: i === 2 ? C.or2 : C.f2, c: i === 2 ? C.or : C.navy, w: 1.2, r: 2 });
      s += T(x + 11, top - 8, '×' + h[i], { s: 11, b: 1, c: i === 2 ? C.or : C.navy }) + T(x + 11, 116, 'n = ' + i, { s: 10, c: C.ink });
    }
    s += F.line(16, 104, 156, 104, { c: C.mut, w: 1.2 });
    return F.svg(160, 124, s, 'when a concentration is doubled the rate is multiplied by 1, 2, 4 or 8 for order 0, 1, 2 or 3');
  })();

  // tip 3: halving in each half-life
  var halveFig = (function () {
    var v = [1, 0.5, 0.25, 0.125, 0.0625], top = ['1', '½', '¼', '⅛', '1/16'], bot = ['0', 't½', '2t½', '3t½', '4t½'], s = '', i, x, h;
    for (i = 0; i < 5; i++) {
      x = 12 + i * 29; h = v[i] * 76;
      s += F.rect(x, 100 - h, 20, h, { fill: i === 4 ? C.or2 : C.f2, c: i === 4 ? C.or : C.navy, w: 1.2, r: 2 });
      s += T(x + 10, 100 - h - 8, top[i], { s: 11, b: 1, c: i === 4 ? C.or : C.navy }) + T(x + 10, 112, bot[i], { s: 10, c: C.ink });
    }
    s += F.line(6, 100, 154, 100, { c: C.mut, w: 1.2 });
    return F.svg(160, 120, s, 'amount left after 0 to 4 half-lives: 1, a half, a quarter, an eighth, a sixteenth');
  })();

  // tip 5: which plot is straight
  var lineFig = (function () {
    var s = miniAx(14, 84, 62, 70, 't', '[A]') + miniAx(98, 84, 62, 70, 't', 'log[A]');
    s += F.line(16, 26, 66, 82, { c: C.teal, w: 2 }) + F.line(100, 26, 152, 70, { c: C.navy, w: 2 });
    s += T(45, 106, 'zero order', { s: 10.5, b: 1, c: C.teal }) + T(129, 106, 'first order', { s: 10.5, b: 1, c: C.navy });
    return F.svg(170, 114, s, 'zero order gives a straight line of [A] against time; first order gives a straight line of log[A] against time');
  })();

  // tip 6: energy distribution at two temperatures; the tail beyond Ea grows on heating
  var mbFig = (function () {
    var oy = 106, x0 = 32, sc = 118, Ea = 0.6, s = '';
    function f(E, a) { return Math.sqrt(E) * Math.exp(-E / a) / Math.pow(a, 1.5); }
    function Y(E, a) { return oy - f(E, a) * 22; }
    var d = 'M' + n(x0 + Ea * sc) + ' ' + oy, i, E;
    for (i = 0; i <= 30; i++) { E = Ea + (1 - Ea) * i / 30; d += ' L' + n(x0 + E * sc) + ' ' + n(Y(E, 0.2)); }
    s += '<path d="' + d + ' L' + n(x0 + sc) + ' ' + oy + ' Z" fill="' + C.or2 + '" stroke="none"/>';
    s += fpath(function (x) { return Y((x - x0) / sc, 0.12); }, x0, x0 + sc, { c: C.navy, w: 2 });
    s += fpath(function (x) { return Y((x - x0) / sc, 0.2); }, x0, x0 + sc, { c: C.or, w: 2 });
    s += F.line(x0 + Ea * sc, 18, x0 + Ea * sc, oy, { c: C.ink, w: 1.2, dash: 1 }) + rt(x0 + Ea * sc, 12, 'E_a', { s: 11, b: 1, c: C.ink });
    s += rt(52, 24, 'T_1', { s: 11, a: 'start', b: 1, c: C.navy }) + rt(58, 47, 'T_2 > T_1', { s: 10.5, a: 'start', b: 1, c: C.or });
    return F.axes({ w: 160, h: 130, ox: 30, oy: oy, x: 'energy', y: 'fraction', extra: s, label: 'energy distribution of molecules at two temperatures: at the higher temperature many more molecules have energy above Ea' });
  })();

  // tip 7: two-step mechanism, the slow step is the higher barrier
  var stepFig = (function () {
    var s = prof(32, [[42, 78], [62, 26], [86, 66], [108, 46], [132, 94]], 148, { c: C.navy, w: 2 });
    s += T(62, 16, 'slow', { s: 10.5, b: 1, c: C.or }) + T(108, 36, 'fast', { s: 10.5, b: 1, c: C.ok });
    s += T(86, 80, 'NO₃ + NO', { s: 10, b: 1, c: C.vio });
    return F.axes({ w: 160, h: 130, ox: 30, oy: 106, x: 'reaction path', y: 'energy', extra: s, label: 'two-step mechanism: the first step has the higher barrier and is slow; NO3 is the intermediate' });
  })();

  // types: four small figures
  var tZero = (function () {
    var s = miniAx(14, 70, 100, 62, 'time', '[A]') + F.line(16, 14, 96, 68, { c: C.teal, w: 2 });
    return F.svg(124, 90, s, 'zero order: concentration falls in a straight line');
  })();
  var tFirst = (function () {
    var s = miniAx(14, 70, 100, 62, 'time', '[A]') + fpath(function (x) { return 68 - 54 * Math.exp(-(x - 16) / 22); }, 16, 110, { c: C.navy, w: 2 });
    return F.svg(124, 90, s, 'first order: concentration falls exponentially');
  })();
  var tPseudo = (function () {
    var s = F.beakerFrag(30, 10, 64, 62, { level: 0.85 }), i, j, ester = { '1,2': 1, '3,0': 1, '2,4': 1 };
    for (i = 0; i < 4; i++) for (j = 0; j < 5; j++) s += ester[i + ',' + j] ? F.dot(38 + j * 12, 26 + i * 11, C.or, 3.4) : F.dot(38 + j * 12, 26 + i * 11, C.blue, 2);
    s += T(102, 30, 'ester', { s: 10, a: 'start', b: 1, c: C.or }) + T(102, 46, 'H₂O', { s: 10, a: 'start', b: 1, c: C.blue });
    return F.svg(130, 80, s, 'pseudo first order: a few ester molecules in a large excess of water');
  })();
  var tSecond = (function () {
    function mol(x, y, a, b, ca, cb) { return F.circ(x, y, 8, { fill: ca === C.or ? C.or2 : C.f2, c: ca, w: 1.2 }) + T(x, y + 0.5, a, { s: 10, b: 1, c: ca }) + F.circ(x + 15, y, 8, { fill: cb === C.or ? C.or2 : C.f2, c: cb, w: 1.2 }) + T(x + 15, y + 0.5, b, { s: 10, b: 1, c: cb }); }
    var s = mol(12, 24, 'H', 'I', C.navy, C.or) + mol(12, 52, 'H', 'I', C.navy, C.or) + F.arrow(44, 38, 64, 38, { c: C.mut, h: 5 }) + mol(80, 24, 'H', 'H', C.navy, C.navy) + mol(80, 52, 'I', 'I', C.or, C.or);
    s += T(60, 74, '2HI → H₂ + I₂', { s: 10, c: C.mut });
    return F.svg(124, 90, s, 'second order: two HI molecules collide to give hydrogen and iodine');
  })();

  window.TC12_TIPS = {
    id: 'u7',
    title: 'Chemical Kinetics',
    tagline: 'Find the order first; every formula follows from it',
    about: { text: 'Kinetics asks <b>how fast</b> a reaction goes and <b>by what path</b>. You meet the rate and its unit, the rate law and order, molecularity and the slow step, the zero and first order equations with their half-lives, and how temperature (Arrhenius) and a catalyst change k. Reactants must climb an energy barrier, Ea, to react.', fig: aboutFig },
    example: { text: 'A first order reaction is 40% complete in 50 min. Then 60% is left, so $k = \\frac{2.303}{50}\\log\\frac{100}{60} = \\frac{2.303\\times0.2218}{50} = 1.02\\times10^{-2}$ min⁻¹, and $t_{1/2} = \\frac{0.693}{k} = 67.8$ min.', fig: exFig },
    remember: ['Rate = k[A]ᵐ[B]ⁿ: the orders m and n come from experiment', 'First order: $k = \\frac{2.303}{t}\\log\\frac{[A]_0}{[A]}$ and $t_{1/2} = \\frac{0.693}{k}$', 'Arrhenius: $k = Ae^{-E_a/RT}$, with T in kelvin', 'A catalyst lowers Ea; ΔH does not change'],
    tips: [
      { icon: 'search', title: 'The unit of k tells you the order', how: 'For an order n reaction, k has the unit (mol L⁻¹)¹⁻ⁿ s⁻¹. Read the power of mol L⁻¹ in the given unit and solve 1 − n = that power.', fig: unitFig,
        ex: ['L mol⁻¹ s⁻¹ = (mol L⁻¹)⁻¹ s⁻¹: 1 − n = −1, so n = 2', 's⁻¹ = (mol L⁻¹)⁰ s⁻¹: 1 − n = 0, so n = 1', 'L² mol⁻² s⁻¹: 1 − n = −2, so n = 3'] },
      { icon: 'scale', title: 'Initial-rate tables: one change at a time', how: 'Pick two runs in which only one concentration changes. If it is multiplied by a and the rate by b, the order m in that reactant obeys aᵐ = b.', fig: dblFig,
        ex: ['Run 1: [A] = 0.1, [B] = 0.1, rate 2.0 × 10⁻³; run 2: [A] = 0.2, [B] = 0.1, rate 8.0 × 10⁻³; run 3: [A] = 0.1, [B] = 0.2, rate 4.0 × 10⁻³ mol L⁻¹ s⁻¹', 'Runs 1 and 2: [A] × 2, rate × 4: $2^m = 4$, m = 2. Runs 1 and 3: [B] × 2, rate × 2: n = 1', 'Rate = k[A]²[B]; $k = \\frac{2.0\\times10^{-3}}{(0.1)^2\\times0.1} = 2.0$ L² mol⁻² s⁻¹'] },
      { icon: 'clock', title: 'Count the half-lives', how: 'In a first order reaction every t½ halves what is left, whatever the starting amount. If the time is a whole number n of half-lives, the fraction left is (½)ⁿ: no logs needed.', fig: halveFig,
        ex: ['t½ = 140 days, time = 560 days: n = 560 ÷ 140 = 4', 'Left from 1 g = (½)⁴ = $\\frac{1}{16}$ g = 0.0625 g', '75% reacted means 25% = (½)² left: two half-lives'] },
      { icon: 'target', title: 'Completion times in half-lives', how: 'Dividing the first order equation by $t_{1/2} = \\frac{0.693}{k}$ gives $\\frac{t}{t_{1/2}} = \\frac{\\log([A]_0/[A])}{0.301}$. Learn the common answers and you can check any first order sum in seconds.',
        ex: ['50% done: 1 t½; 75%: 2 t½; 87.5%: 3 t½', '90% done: $\\frac{\\log 10}{0.301} = 3.32$ t½', '99.9% done: $\\frac{\\log 1000}{0.301} = 9.97$, about 10 t½'] },
      { icon: 'eye', title: 'Which line is straight? Which half-life?', how: 'Zero order gives a straight line of [A] against t; first order a straight line of log[A] against t. Equal successive half-lives mean first order; half-lives that grow with [A]₀ mean zero order.', fig: lineFig,
        ex: ['Half-lives 20, 20 and 20 min: first order', 'Doubling [A]₀ doubles t½: zero order, since $t_{1/2} = \\frac{[A]_0}{2k}$', 'Doubling [A]₀ leaves t½ unchanged: first order'] },
      { icon: 'flame', title: 'Arrhenius with two temperatures', how: 'Use the two-temperature form with T in kelvin. Keep 2.303R = 2.303 × 8.314 = 19.147 J K⁻¹ mol⁻¹ ready, and Ea comes out in J mol⁻¹. Heating works because the share of molecules above Ea grows sharply.', fig: mbFig,
        ex: ['Rate doubles from 298 K to 308 K: $\\log 2 = \\frac{E_a}{19.147}\\times\\frac{10}{298\\times308}$', '$E_a = \\frac{0.3010\\times19.147\\times298\\times308}{10}$', 'Ea = 52 900 J mol⁻¹ ≈ 52.9 kJ mol⁻¹'] },
      { icon: 'layers', col: 'vio', title: 'The slow step writes the rate law', how: 'Find the slow step of the mechanism and write its rate law straight from its equation. A reactant that enters only after the slow step does not appear: its order is zero.', fig: stepFig,
        ex: ['NO₂ + CO → NO + CO₂; slow step 2NO₂ → NO₃ + NO, fast step NO₃ + CO → NO₂ + CO₂', 'Rate = k[NO₂]²: second order in NO₂, zero order in CO', 'H₂O₂ + I⁻ → H₂O + IO⁻ (slow) gives Rate = k[H₂O₂][I⁻]'] }
    ],
    types: { title: 'Orders of reaction', items: [
      { name: 'Zero order', note: 'Rate = k; [A] falls in a straight line', fig: tZero },
      { name: 'First order', note: 'Rate = k[A]; constant half-life', fig: tFirst },
      { name: 'Pseudo first order', note: 'second order, one reactant in excess', fig: tPseudo },
      { name: 'Second order', note: 'Rate = k[A]² or k[A][B]', fig: tSecond }
    ] },
    checklist: ['Put a minus sign on reactants and divide by the coefficients in rate expressions', 'Know the unit of k for zero, first and second order', 'Practise the zero and first order derivations once more', 'Turn °C into K and kJ into J before an Arrhenius sum', 'Draw the energy profile with and without a catalyst', 'Learn two examples each of zero, first and pseudo first order reactions'],
    motto: 'Find the <b>order</b>, and every formula falls into place'
  };
})();
