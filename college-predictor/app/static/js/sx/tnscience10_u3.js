/* Science Studio (TN Class 10), Unit 3 Thermal Physics: Tips and tricks and Infographic
   (drawn by static/js/studio_extras.js with the figure kit static/js/studio_figs.js; shapes in tools/studio_extras/check.js).
   Tamil Nadu State Board Science, Class 10, Unit 3. The Quick sheet for this unit is its own page (tnscience10_sheet).
   The textbook writes T = t + 273 and calls the number of moles mu, so PV = mu R T. The gas graphs are plotted from the laws themselves. */
(function () {
  var F = window.SX_FIG, C = F.C;
  function n(v) { return Math.round(v * 10) / 10; }
  function T(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 11, c: C.navy, b: 1 }, o || {})); }
  function S(x, y, t, o) { return F.lab(x, y, t, Object.assign({ s: 10, c: C.ink, b: 0 }, o || {})); }
  function M(x, y, t, o) { return F.mlab(x, y, t, o); }
  function molecules(cx, cy, r, k, c) { var s = '', i; for (i = 0; i < k; i++) { var a = i * 2.399, q = r * Math.sqrt((i + 0.5) / k); s += F.dot(cx + q * Math.cos(a), cy + q * Math.sin(a), c || C.navy, 2.2); } return s; }

  // ---- figures (each a function: call it where it is shown)
  function figScales() {
    var s = '', yT = [['100', 373, 24], ['0', 273, 60], ['−273', 0, 104]];
    s += F.rect(58, 14, 14, 92, { fill: '#ffffff', c: C.navy, w: 1.3, r: 7 }) + F.rect(124, 14, 14, 92, { fill: '#ffffff', c: C.navy, w: 1.3, r: 7 });
    s += F.rect(61, 60, 8, 44, { fill: C.bad, c: 'none' }) + F.rect(127, 60, 8, 44, { fill: C.bad, c: 'none' });
    yT.forEach(function (r) { s += F.line(52, r[2], 144, r[2], { c: C.mut, w: 1, dash: 1 }) + S(50, r[2], r[0] + ' °C', { a: 'end', b: 1, c: C.navy }) + S(146, r[2], r[1] + ' K', { a: 'start', b: 1, c: C.or }); });
    s += F.path('M52 82 l6 -4 l6 8 l6 -8 l6 4', { c: C.ink, w: 1.2 }) + F.path('M118 82 l6 -4 l6 8 l6 -8 l6 4', { c: C.ink, w: 1.2 }) +
      T(65, 6, 'Celsius', { s: 10 }) + T(131, 6, 'kelvin', { s: 10, c: C.or }) + S(98, 116, 'T = t + 273 (not to scale)', { c: C.ink, s: 9.5 });
    return F.svg(196, 122, s, 'Celsius and kelvin scales side by side: 100 degrees Celsius is 373 K, 0 degrees Celsius is 273 K and minus 273 degrees Celsius is 0 K, absolute zero');
  }
  function figHeat() {
    return F.svg(196, 100, F.rect(14, 26, 62, 44, { fill: '#ffd9d0', c: C.bad, w: 1.5, r: 4 }) + F.rect(120, 26, 62, 44, { fill: '#dde7fb', c: C.navy, w: 1.5, r: 4 }) +
      T(45, 42, 'hot', { c: C.bad }) + S(45, 57, '80 °C', { b: 1, c: C.bad }) + T(151, 42, 'cold') + S(151, 57, '20 °C', { b: 1, c: C.navy }) +
      F.arrow(80, 48, 116, 48, { c: C.or, w: 2.4, h: 8 }) + T(98, 34, 'heat', { c: C.or, s: 10 }) + S(98, 88, 'flows until temperatures are equal', { c: C.ink }),
      'heat flows from a hot body at 80 degrees Celsius to a cold body at 20 degrees Celsius until both reach the same temperature, thermal equilibrium');
  }
  function figRod() {
    return F.svg(196, 104, F.rect(18, 22, 120, 14, { fill: C.f2, c: C.navy, w: 1.3, r: 2 }) + F.rect(18, 62, 150, 14, { fill: '#ffd9bd', c: C.or, w: 1.3, r: 2 }) +
      F.line(18, 14, 18, 84, { c: C.ink, w: 2 }) + S(78, 12, 'L₀ at T', { b: 1, c: C.navy }) + S(78, 52, 'heated by ΔT', { b: 1, c: C.or }) +
      F.line(138, 36, 138, 84, { c: C.mut, w: 1, dash: 1 }) + F.arrow(138, 90, 168, 90, { c: C.mut, w: 1, h: 4, both: 1 }) + M(153, 99, 'ΔL', { s: 11 }) + S(22, 96, 'ΔL = αL₀ΔT', { a: 'start', b: 1, c: C.or }),
      'a rod of length L0 heated through delta T grows by delta L, equal to alpha times L0 times delta T (growth exaggerated)');
  }
  function figRails() {
    var s = F.rect(8, 40, 86, 10, { fill: '#9aa6bf', c: C.ink, w: 1.2 }) + F.rect(102, 40, 86, 10, { fill: '#9aa6bf', c: C.ink, w: 1.2 }), x;
    for (x = 16; x < 190; x += 22) s += F.rect(x, 52, 10, 8, { fill: '#c9a87a', c: C.amber, w: 1 });
    return F.svg(196, 96, s + F.arrow(98, 24, 98, 38, { c: C.or, w: 1.4, h: 5 }) + T(98, 14, 'small gap', { c: C.or, s: 10 }) + S(98, 76, 'room to expand in summer', { c: C.ink }),
      'two steel rails laid end to end with a small gap between them, so that they can expand on a hot day without bending');
  }
  function figFlask() {
    var s = F.path('M78 12 L78 54 Q46 62 46 88 Q46 112 90 112 Q134 112 134 88 Q134 62 102 54 L102 12', { c: C.navy, w: 1.6, fill: '#f2f6fd' }) +
      F.path('M50 76 Q46 92 52 100 Q64 110 90 110 Q116 110 128 100 Q134 92 130 76 Q120 64 102 58 L102 40 L78 40 L78 58 Q60 64 50 76 Z', { c: 'none', fill: '#cfe6fa' });
    s += F.line(72, 40, 108, 40, { c: C.navy, w: 1.6 }) + F.line(72, 48, 108, 48, { c: C.vio, w: 1.4, dash: 1 }) + F.line(72, 26, 108, 26, { c: C.or, w: 1.6 });
    s += S(114, 40, 'L₁ start', { a: 'start', b: 1, c: C.navy }) + S(114, 52, 'L₂ falls', { a: 'start', b: 1, c: C.vio }) + S(114, 24, 'L₃ rises', { a: 'start', b: 1, c: C.or });
    s += F.path('M76 120 Q82 114 86 120 Q90 112 96 120 Q100 114 104 120', { c: C.or, w: 1.4 }) + S(30, 120, 'heat', { b: 1, c: C.or });
    return F.svg(196, 126, s, 'a flask of liquid heated from below: the level first falls from L1 to L2 as the flask expands, then rises to L3 as the liquid expands. Real expansion is L2 to L3, apparent expansion is L1 to L3');
  }
  // Boyle: P = 2/V plotted on axes
  function figBoyle() {
    var pl = F.plot(function (v) { return v < 0.46 ? 99 : 2 / v; }, { x: [0, 4], y: [0, 4.4], bx: 30, by: 10, bw: 130, bh: 96, c: C.or });
    function X(v) { return 30 + v / 4 * 130; } function Y(p) { return 106 - p / 4.4 * 96; }
    return F.axes({ w: 172, h: 130, ox: 30, oy: 106, x: 'volume V', y: 'pressure P', label: 'Boyle\'s law graph: at constant temperature the pressure falls as the volume rises, P times V stays the same',
      extra: pl + F.dot(X(1), Y(2), C.navy, 3) + F.dot(X(2), Y(1), C.navy, 3) + F.line(X(1), Y(2), X(1), 106, { c: C.mut, w: 1, dash: 1 }) + F.line(X(2), Y(1), X(2), 106, { c: C.mut, w: 1, dash: 1 }) +
        S(X(1) + 6, Y(2) - 4, '(V, 2P)', { a: 'start', c: C.navy }) + S(X(2) + 6, Y(1) - 8, '(2V, P)', { a: 'start', c: C.navy }) + T(124, 26, 'PV = constant', { s: 10, c: C.or }) });
  }
  // Charles: V against t in degrees Celsius, 0.4 px per degree; the line meets V = 0 at -273
  function figCharles(big) {
    var w = big ? 230 : 196, k = big ? 0.46 : 0.4, x0 = 12, oy = 100, V0 = 54;
    function X(t) { return x0 + (t + 300) * k; } function Y(t) { return oy - V0 * (1 + t / 273); }
    var s = F.line(x0, oy, X(125), oy, { c: C.mut, w: 1.2 }) + '<path d="M' + n(X(125) + 2) + ' ' + oy + ' l-7 -3.5 v7 z" fill="' + C.mut + '"/>' + F.line(X(0), oy, X(0), 8, { c: C.mut, w: 1.2 }) +
      '<path d="M' + n(X(0)) + ' 6 l-3.5 7 h7 z" fill="' + C.mut + '"/>' + F.line(X(-273), oy, X(0), Y(0), { c: C.or, w: 1.6, dash: 1 }) + F.line(X(0), Y(0), X(110), Y(110), { c: C.or, w: 2.2 });
    s += F.dot(X(-273), oy, C.bad, 3.2) + S(X(-273) + 4, oy + 12, '−273 °C = 0 K', { a: 'start', b: 1, c: C.bad }) + S(X(0) + 4, oy + 12, '0', { a: 'start' }) + S(X(100), oy + 12, '100', { c: C.ink }) +
      F.line(X(100), oy - 3, X(100), oy + 3, { c: C.mut, w: 1 }) + S(X(0) - 6, 12, 'V', { a: 'end', b: 1, c: C.mut }) + S(X(125), oy - 10, 't (°C)', { a: 'end', b: 1, c: C.mut }) +
      T(X(-150), 30, 'V ∝ T', { c: C.or, s: 11 }) + S(X(-150), 44, 'at constant P', { c: C.ink });
    return F.svg(w, 122, s, 'Charles\'s law graph: at constant pressure the volume of a gas rises in a straight line with temperature; extended back, the line meets zero volume at minus 273 degrees Celsius, absolute zero');
  }
  function figBalloons() {
    return F.svg(196, 108, F.circ(52, 48, 22, { fill: '#ffe2cc', c: C.or, w: 1.4 }) + molecules(52, 48, 15, 5, C.navy) + F.line(52, 70, 52, 92, { c: C.mut, w: 1 }) +
      F.circ(138, 44, 27.7, { fill: '#ffe2cc', c: C.or, w: 1.4 }) + molecules(138, 44, 20, 10, C.navy) + F.line(138, 72, 138, 92, { c: C.mut, w: 1 }) +
      S(52, 100, 'n molecules') + S(138, 100, '2n molecules') + T(96, 10, 'V ∝ n (same P and T)', { c: C.or }),
      'Avogadro\'s law: at the same pressure and temperature, a balloon with twice as many molecules has twice the volume');
  }
  function figPiston() {
    var s = F.rect(40, 30, 110, 66, { fill: '#f2f6fd', c: C.navy, w: 1.6 }) + F.rect(40, 30, 8, 66, { fill: '#9aa6bf', c: C.ink, w: 1.2 }) + F.rect(4, 59, 36, 8, { fill: '#9aa6bf', c: C.ink, w: 1.2 }) + molecules(100, 63, 26, 12, C.navy);
    return F.svg(196, 112, s + T(100, 18, 'P, V, T of μ moles', { s: 10.5 }) + T(100, 106, 'PV = μRT', { c: C.or }) + S(172, 63, 'gas', { b: 1, c: C.navy }),
      'a gas of mu moles in a cylinder closed by a piston: its pressure, volume and absolute temperature obey P V equals mu R T');
  }

  window.SX = {
    studio: 'tnscience10', id: 'u3',

    tips: {
      title: 'Thermal Physics',
      tagline: 'Kelvin first, then the right law: every thermal sum is a straight swap of numbers.',
      about: { text: '<b>Temperature</b> tells how hot a body is, and <b>heat</b> is energy that flows from a higher to a lower temperature until they are equal. Heat makes solids, liquids and gases <b>expand</b>. For a gas, pressure, volume and temperature are tied by <b>Boyle\'s</b>, <b>Charles\'s</b> and <b>Avogadro\'s</b> laws, which join into the ideal gas equation $PV = \\mu RT$.', fig: figHeat() },
      example: { text: 'Find the pressure of $2$ moles of an ideal gas at $27$ °C in a $0.05$ m³ vessel. $T = 27 + 273 = 300$ K, so $P = \\dfrac{\\mu RT}{V} = \\dfrac{2 \\times 8.31 \\times 300}{0.05} = 99720$ Pa, about $1 \\times 10^{5}$ Pa (close to the pressure of the air).', fig: figPiston() },
      remember: ['A temperature in a gas law must be in kelvin: add 273', 'A rise of $50$ °C is a rise of $50$ K: no 273 for a difference', 'Coefficients of expansion have the unit K⁻¹; $R = 8.31$ J mol⁻¹ K⁻¹'],
      tips: [
        { icon: 'clock', col: 'navy', title: 'Kelvin: add 273', how: '$T = t + 273$. Absolute zero, $0$ K, is $-273$ °C, and no kelvin reading is negative. Write K, not °K. One degree Celsius and one kelvin are the same size step.', fig: figScales(),
          ex: ['$27$ °C $= 300$ K; $-73$ °C $= 200$ K', 'Heated from $20$ °C to $70$ °C: a rise of $50$ K'] },
        { icon: 'swap', col: 'or', title: 'Celsius and Fahrenheit', how: 'Use $F = \\dfrac{9}{5}C + 32$ and, going back, $C = \\dfrac{5}{9}(F - 32)$. The two scales read the same at $-40$.', fig: figHeat(),
          ex: ['Body temperature $37$ °C: $\\dfrac{9}{5} \\times 37 + 32 = 98.6$ °F', '$212$ °F: $\\dfrac{5}{9} \\times 180 = 100$ °C'] },
        { icon: 'ruler', col: 'ok', title: 'Expansion: ΔL = α L₀ ΔT', how: 'Multiply the coefficient by the <b>original</b> length and the rise in temperature. The same pattern gives $\\Delta A = \\alpha_A A_0 \\Delta T$ and $\\Delta V = \\alpha_V V_0 \\Delta T$.', fig: figRod(),
          ex: ['A $10$ m steel rail, $\\alpha_L = 1.2 \\times 10^{-5}$ K⁻¹, warms by $30$ K', '$\\Delta L = 10 \\times 1.2 \\times 10^{-5} \\times 30 = 3.6 \\times 10^{-3}$ m $= 3.6$ mm'] },
        { icon: 'search', col: 'vio', title: 'Finding α backwards', how: 'Turn the equation round: $\\alpha_L = \\dfrac{\\Delta L}{L_0 \\Delta T}$. Keep $\\Delta L$ and $L_0$ in the same unit, so they cancel.', fig: figRails(),
          ex: ['A $2$ m rod grows by $1.2$ mm when heated through $25$ K', '$\\alpha_L = \\dfrac{1.2 \\times 10^{-3}}{2 \\times 25} = 2.4 \\times 10^{-5}$ K⁻¹ (about that of aluminium)'] },
        { icon: 'flask', col: 'teal', title: 'Real = apparent + container', how: 'The flask is heated first, so the level falls before it rises. Real expansion of the liquid = apparent expansion + expansion of the container, so the real one is always larger.', fig: figFlask(),
          ex: ['Apparent rise $1.5$ cm³, flask expands $0.3$ cm³', 'Real expansion $= 1.5 + 0.3 = 1.8$ cm³'] },
        { icon: 'graph', col: 'amber', title: 'Boyle: P₁V₁ = P₂V₂', how: 'At constant temperature, halve the volume and the pressure doubles. The units only need to match on the two sides, so litres and kPa are fine here.', fig: figBoyle(),
          ex: ['$2$ L of air at $100$ kPa is squeezed to $0.5$ L', '$P_2 = \\dfrac{100 \\times 2}{0.5} = 400$ kPa'] },
        { icon: 'flame', col: 'or', title: 'Charles: V₁/T₁ = V₂/T₂ in kelvin', how: 'At constant pressure, volume goes as the <b>absolute</b> temperature. Change both temperatures to kelvin first, or the answer is wrong.', fig: figCharles(),
          ex: ['$300$ cm³ at $27$ °C is heated to $127$ °C at constant pressure', '$V_2 = 300 \\times \\dfrac{400}{300} = 400$ cm³ (not double, though $127$ is more than four times $27$)'] },
        { icon: 'atom', col: 'navy', title: 'Ideal gas: PV = μRT', how: 'Put $P$ in Pa, $V$ in m³ (1 L $= 10^{-3}$ m³) and $T$ in K. For $N$ molecules use $PV = NkT$; the two agree because $R = N_A k$.', fig: figBalloons(),
          ex: ['$1$ mole at $273$ K and $1.013 \\times 10^{5}$ Pa: $V = \\dfrac{8.31 \\times 273}{1.013 \\times 10^{5}} = 0.0224$ m³ $= 22.4$ L', '$N_A k = 6.023 \\times 10^{23} \\times 1.38 \\times 10^{-23} \\approx 8.31$'] }
      ],
      types: { title: 'How the unit is asked in the SSLC paper', items: [
        { name: '1 mark (Part I)', note: 'SI unit of temperature, absolute zero, direction of heat flow, value of $R$, which law keeps $T$ constant' },
        { name: '2 marks (Part II)', note: 'Define one kelvin, thermal equilibrium or a coefficient of expansion; state a gas law' },
        { name: '4 marks (Part III)', note: 'Linear, superficial and cubical expansion with equations; real and apparent expansion; short problems', fig: figFlask() },
        { name: '7 marks (Part IV)', note: 'Derive $PV = \\mu RT$ from the three gas laws; the flask experiment; gas law problems', fig: figCharles() }
      ] },
      checklist: ['Can you change between °C, K and °F without a slip?', 'Can you write the three expansion equations with their units?', 'Can you describe the flask experiment and tell real from apparent expansion?', 'Can you state Boyle\'s, Charles\'s and Avogadro\'s laws with what is kept constant?', 'Can you derive $PV = \\mu RT$ step by step?'],
      motto: 'Kelvin first, then the law that keeps the right thing constant.'
    },

    map: {
      title: 'Thermal Physics',
      theme: 'Heat raises temperature, size and pressure',
      big: 'Heat flows from a hotter body to a colder one until their temperatures are equal. The heat a body takes in makes it expand: solids a little, liquids more, gases most. For a fixed mass of gas the pressure, volume and absolute temperature are linked by three laws, which combine into the ideal gas equation.',
      hub: { name: 'From Charles\'s law to absolute zero', fig: figCharles(1), f: ['$T = t + 273$', '$\\dfrac{\\Delta L}{L_0} = \\alpha_L \\Delta T$', '$PV = \\mu RT$'] },
      nodes: [
        { name: 'Temperature and its scales', fig: figScales(), key: '$T = t + 273$', note: 'SI unit kelvin; absolute zero $0$ K $= -273$ °C.' },
        { name: 'Heat and thermal equilibrium', fig: figHeat(), key: 'Hot to cold', note: 'Stops when the temperatures are equal; unit joule.' },
        { name: 'Expansion of solids', fig: figRod(), key: '$\\Delta L = \\alpha_L L_0 \\Delta T$', note: 'Also $\\alpha_A$ for area and $\\alpha_V$ for volume, in K⁻¹.' },
        { name: 'Real and apparent expansion', fig: figFlask(), key: 'Real = apparent + container', note: 'The level falls first, then rises.' },
        { name: 'Boyle\'s law', fig: figBoyle(), key: '$PV$ = constant', note: 'Temperature fixed.' },
        { name: 'Charles\'s law', key: '$\\dfrac{V}{T}$ = constant', note: 'Pressure fixed; $T$ in kelvin.' },
        { name: 'Avogadro\'s law', fig: figBalloons(), key: '$\\dfrac{V}{n}$ = constant', note: 'Pressure and temperature fixed.' },
        { name: 'Ideal gas equation', key: '$PV = \\mu RT = NkT$', note: '$R = 8.31$ J mol⁻¹ K⁻¹, $k = 1.38 \\times 10^{-23}$ J K⁻¹.' }
      ],
      links: [[1, 0, 'heat in raises the'], [1, 2, 'heat in also makes a body expand:'], [2, 3, 'for a liquid in a flask we see'], [4, 7, 'combined together they give'], [5, 7, 'combined together they give'], [6, 7, 'combined together they give'], [5, 0, 'extended back, the line finds absolute zero on the']],
      flow: { title: 'How to solve a gas law problem', steps: ['Write what stays constant: T, P, or both', 'Change every temperature to kelvin', 'Pick the law: Boyle, Charles, Avogadro or $PV = \\mu RT$', 'Use SI units for $PV = \\mu RT$ (Pa, m³, K)', 'Solve and give the answer with its unit'] },
      numbers: [['$-273$ °C', 'absolute zero, $0$ K'], ['$8.31$ J mol⁻¹ K⁻¹', 'universal gas constant $R$'], ['$1.38 \\times 10^{-23}$ J K⁻¹', 'Boltzmann constant $k$'], ['$6.023 \\times 10^{23}$', 'Avogadro number'], ['$22.4$ L', 'one mole of gas at STP'], ['about $4.186$ J', 'one calorie']],
      connect: { before: ['Class 9: heat, temperature and change of state'], after: ['+1 Physics: heat, thermodynamics and the kinetic theory of gases'] }
    }
  };
})();
